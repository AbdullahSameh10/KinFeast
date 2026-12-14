import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

import pool from "../config/database.js";

/** Every key starts with this, which is how the API tells a key from a site token. */
export const KEY_PREFIX = "kf_live_";

/** How much of a key is kept in clear: enough to recognise it, useless to a thief. */
export const KEY_PREFIX_LENGTH = 16;

/** Active keys one account may hold at a time. */
export const MAX_KEYS_PER_USER = 10;

export const MAX_KEY_NAME_LENGTH = 60;

/** The free plan: 1000 fetches a day per key, then a 24 hour wait. */
export const FREE_PLAN_DAILY_LIMIT = 1000;

/**
 * Paid plans are not sold yet, so only the free plan is defined. When a plan
 * is added, its daily limit goes here; an unknown plan falls back to free so a
 * bad row can never hand out unlimited access.
 */
const PLAN_DAILY_LIMITS: Record<string, number> = {
  free: FREE_PLAN_DAILY_LIMIT,
};

export const dailyLimitForPlan = (plan: string): number =>
  PLAN_DAILY_LIMITS[plan] ?? FREE_PLAN_DAILY_LIMIT;

export interface ApiKeyRow {
  id: string;
  user_id: string;
  name: string;
  key_prefix: string;
  key_hash: string;
  plan: string;
  scopes: string[];
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
}

export interface ApiKeySummary {
  id: string;
  name: string;
  key_prefix: string;
  plan: string;
  scopes: string[];
  last_used_at: string | null;
  revoked_at: string | null;
  created_at: string;
  used_today: number;
  daily_limit: number;
  remaining_today: number;
  total_requests: number;
}

export interface KeyAllowance {
  allowed: boolean;
  used: number;
  limit: number;
  plan: string;
  resetsAt: string;
}

const hashKey = (key: string): string =>
  createHash("sha256").update(key).digest("hex");

const visiblePrefix = (key: string): string => key.slice(0, KEY_PREFIX_LENGTH);

/** Next midnight UTC: the moment the daily counter starts again. */
const nextResetAt = (): string => {
  const reset = new Date();

  reset.setUTCHours(24, 0, 0, 0);

  return reset.toISOString();
};

export const createApiKey = async (
  userId: string,
  name: string,
): Promise<{ key: string; apiKey: ApiKeySummary }> => {
  const key = `${KEY_PREFIX}${randomBytes(24).toString("base64url")}`;

  const result = await pool.query(
    `
      INSERT INTO api_keys (user_id, name, key_prefix, key_hash)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, key_prefix, plan, scopes, last_used_at, revoked_at, created_at
    `,
    [userId, name, visiblePrefix(key), hashKey(key)],
  );

  const row = result.rows[0] as Omit<
    ApiKeySummary,
    "used_today" | "daily_limit" | "remaining_today" | "total_requests"
  >;

  return {
    key,
    apiKey: {
      ...row,
      used_today: 0,
      daily_limit: dailyLimitForPlan(row.plan),
      remaining_today: dailyLimitForPlan(row.plan),
      total_requests: 0,
    },
  };
};

const isoDate = (value: unknown): string | null => {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;

  return null;
};

const toSummary = (row: Record<string, unknown>): ApiKeySummary => {
  const plan = String(row.plan ?? "free");
  const limit = dailyLimitForPlan(plan);
  const usedToday = Number(row.used_today ?? 0);

  return {
    id: String(row.id),
    name: String(row.name),
    key_prefix: String(row.key_prefix),
    plan,
    scopes: (row.scopes as string[]) ?? ["read"],
    last_used_at: isoDate(row.last_used_at),
    revoked_at: isoDate(row.revoked_at),
    created_at: isoDate(row.created_at) ?? new Date().toISOString(),
    used_today: usedToday,
    daily_limit: limit,
    remaining_today: Math.max(0, limit - usedToday),
    total_requests: Number(row.total_requests ?? 0),
  };
};

export const listApiKeys = async (userId: string): Promise<ApiKeySummary[]> => {
  const result = await pool.query(
    `
      SELECT
        k.id,
        k.name,
        k.key_prefix,
        k.plan,
        k.scopes,
        k.last_used_at,
        k.revoked_at,
        k.created_at,
        COALESCE(today.request_count, 0) AS used_today,
        COALESCE(all_time.total_count, 0) AS total_requests
      FROM api_keys k
      LEFT JOIN api_key_usage today
        ON today.api_key_id = k.id
        AND today.day = CURRENT_DATE
      LEFT JOIN (
        SELECT api_key_id, SUM(request_count) AS total_count
        FROM api_key_usage
        GROUP BY api_key_id
      ) all_time
        ON all_time.api_key_id = k.id
      WHERE k.user_id = $1
      ORDER BY k.created_at DESC
    `,
    [userId],
  );

  return result.rows.map(toSummary);
};

export const countActiveApiKeys = async (userId: string): Promise<number> => {
  const result = await pool.query(
    `
      SELECT COUNT(*)::int AS count
      FROM api_keys
      WHERE user_id = $1
        AND revoked_at IS NULL
    `,
    [userId],
  );

  return result.rows[0]?.count ?? 0;
};

export const revokeApiKey = async (
  userId: string,
  keyId: string,
): Promise<boolean> => {
  const result = await pool.query(
    `
      UPDATE api_keys
      SET revoked_at = NOW()
      WHERE id = $1
        AND user_id = $2
        AND revoked_at IS NULL
      RETURNING id
    `,
    [keyId, userId],
  );

  return result.rows.length > 0;
};

/**
 * Finds the key a raw token belongs to. Keys are looked up by their visible
 * prefix and then compared by hash, so a wrong key costs one indexed read and
 * never reveals whether the rest of it was close.
 */
export const findApiKey = async (rawKey: string): Promise<ApiKeyRow | null> => {
  if (!rawKey.startsWith(KEY_PREFIX)) return null;

  const result = await pool.query(
    `
      SELECT id, user_id, name, key_prefix, key_hash, plan, scopes,
             last_used_at, revoked_at, created_at
      FROM api_keys
      WHERE key_prefix = $1
    `,
    [visiblePrefix(rawKey)],
  );

  const incoming = Buffer.from(hashKey(rawKey), "hex");

  for (const row of result.rows as ApiKeyRow[]) {
    const stored = Buffer.from(row.key_hash, "hex");

    if (stored.length === incoming.length && timingSafeEqual(stored, incoming)) {
      return row;
    }
  }

  return null;
};

/**
 * Counts one request against the key's daily allowance. The count is written
 * before the response so a burst cannot slip past the limit.
 */
export const consumeKeyAllowance = async (
  apiKeyId: string,
  plan: string,
): Promise<KeyAllowance> => {
  const limit = dailyLimitForPlan(plan);

  const result = await pool.query(
    `
      INSERT INTO api_key_usage (api_key_id, day, request_count)
      VALUES ($1, CURRENT_DATE, 1)
      ON CONFLICT (api_key_id, day)
      DO UPDATE SET
        request_count = api_key_usage.request_count + 1,
        updated_at = NOW()
      RETURNING request_count
    `,
    [apiKeyId],
  );

  await pool.query(
    `
      UPDATE api_keys
      SET last_used_at = NOW()
      WHERE id = $1
    `,
    [apiKeyId],
  );

  const used = result.rows[0]?.request_count ?? limit + 1;

  return {
    allowed: used <= limit,
    used,
    limit,
    plan,
    resetsAt: nextResetAt(),
  };
};

export interface AdminApiKeyRow extends ApiKeySummary {
  user_id: string;
  owner_name: string;
  owner_email: string;
  owner_role: string;
}

export const listAllApiKeys = async (): Promise<AdminApiKeyRow[]> => {
  const result = await pool.query(
    `
      SELECT
        k.id,
        k.user_id,
        k.name,
        k.key_prefix,
        k.plan,
        k.scopes,
        k.last_used_at,
        k.revoked_at,
        k.created_at,
        u.name AS owner_name,
        u.email AS owner_email,
        u.role AS owner_role,
        COALESCE(today.request_count, 0) AS used_today,
        COALESCE(all_time.total_count, 0) AS total_requests
      FROM api_keys k
      JOIN users u ON u.id = k.user_id
      LEFT JOIN api_key_usage today
        ON today.api_key_id = k.id
        AND today.day = CURRENT_DATE
      LEFT JOIN (
        SELECT api_key_id, SUM(request_count) AS total_count
        FROM api_key_usage
        GROUP BY api_key_id
      ) all_time
        ON all_time.api_key_id = k.id
      ORDER BY k.created_at DESC
      LIMIT 200
    `,
  );

  return result.rows.map((row) => ({
    ...toSummary(row),
    user_id: String(row.user_id),
    owner_name: String(row.owner_name ?? ""),
    owner_email: String(row.owner_email ?? ""),
    owner_role: String(row.owner_role ?? "user"),
  }));
};
