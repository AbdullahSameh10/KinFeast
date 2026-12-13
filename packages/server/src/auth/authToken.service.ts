import crypto from "node:crypto";
import pool from "../config/database.js";

export type AuthTokenPurpose = "password_reset" | "email_verification";

const hashToken = (token: string): string =>
  crypto.createHash("sha256").update(token).digest("hex");

export const createAuthToken = async (
  userId: string,
  purpose: AuthTokenPurpose,
  ttlMinutes: number,
): Promise<string> => {
  // One live token per purpose: asking again replaces the previous link.
  await pool.query(
    `
      UPDATE auth_tokens
      SET used_at = NOW()
      WHERE user_id = $1
        AND purpose = $2
        AND used_at IS NULL
    `,
    [userId, purpose],
  );

  const rawToken = crypto.randomBytes(32).toString("base64url");

  await pool.query(
    `
      INSERT INTO auth_tokens (
        user_id,
        purpose,
        token_hash,
        expires_at
      )
      VALUES ($1, $2, $3, NOW() + ($4::text || ' minutes')::interval)
    `,
    [userId, purpose, hashToken(rawToken), String(ttlMinutes)],
  );

  return rawToken;
};

export const consumeAuthToken = async (
  rawToken: string,
  purpose: AuthTokenPurpose,
): Promise<string | null> => {
  const result = await pool.query(
    `
      UPDATE auth_tokens
      SET used_at = NOW()
      WHERE token_hash = $1
        AND purpose = $2
        AND used_at IS NULL
        AND expires_at > NOW()
      RETURNING user_id
    `,
    [hashToken(rawToken), purpose],
  );

  return result.rows[0]?.user_id ? String(result.rows[0].user_id) : null;
};

export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        email_verified_at
      FROM users
      WHERE email = $1
    `,
    [email.trim().toLowerCase()],
  );

  return result.rows[0] ?? null;
};

export const setUserPassword = async (
  userId: string,
  passwordHash: string,
): Promise<void> => {
  await pool.query(`UPDATE users SET password_hash = $1 WHERE id = $2`, [
    passwordHash,
    userId,
  ]);
};

export const markEmailVerified = async (userId: string): Promise<void> => {
  await pool.query(
    `UPDATE users SET email_verified_at = COALESCE(email_verified_at, NOW()) WHERE id = $1`,
    [userId],
  );
};

export const isEmailVerified = async (userId: string): Promise<boolean> => {
  const result = await pool.query(
    `SELECT email_verified_at FROM users WHERE id = $1`,
    [userId],
  );

  return Boolean(result.rows[0]?.email_verified_at);
};
