import type { Request } from "express";

import pool from "../config/database.js";

export const normalizeCountry = (value: unknown): string | null => {
  if (typeof value !== "string") return null;

  const code = value.trim().toUpperCase();

  return /^[A-Z]{2}$/.test(code) ? code : null;
};

/**
 * Country of the visitor, from the edge network when the request carries it.
 * Never invents a value: unknown stays null.
 */
export const countryFromRequest = (req: Request): string | null => {
  const header = req.headers["x-vercel-ip-country"];
  const raw = Array.isArray(header) ? header[0] : header;

  return normalizeCountry(raw);
};

export const getProfileCountry = async (
  userId: string,
): Promise<string | null> => {
  const result = await pool.query(
    `
      SELECT country
      FROM users
      WHERE id = $1
    `,
    [userId],
  );

  return normalizeCountry(result.rows[0]?.country);
};

export const resolveViewerCountry = async (
  req: Request,
  userId: string | null,
): Promise<string | null> => {
  if (userId) {
    const profileCountry = await getProfileCountry(userId);

    if (profileCountry) return profileCountry;
  }

  return countryFromRequest(req);
};
