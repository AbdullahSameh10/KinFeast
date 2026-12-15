import pool from "../config/database.js";

export const REPORT_REASONS = [
  "spam",
  "offensive",
  "copyright",
  "wrong_information",
  "other",
] as const;

export const REPORT_STATUSES = ["open", "resolved", "dismissed"] as const;

export const createRecipeReport = async (
  userId: string,
  recipeId: string,
  reason: unknown,
  details: unknown,
) => {
  if (typeof reason !== "string" || !REPORT_REASONS.includes(reason as never)) {
    throw new Error("REPORT_REASON_INVALID");
  }

  const recent = await pool.query(
    `
      SELECT COUNT(*)::int AS total
      FROM recipe_reports
      WHERE user_id = $1
        AND created_at > NOW() - INTERVAL '24 hours'
    `,
    [userId],
  );

  if ((recent.rows[0]?.total ?? 0) >= 10) {
    throw new Error("REPORT_LIMIT_REACHED");
  }

  const recipe = await pool.query(
    `SELECT id FROM recipes WHERE id = $1 AND status = 'published'`,
    [recipeId],
  );

  if (recipe.rows.length === 0) throw new Error("RECIPE_NOT_FOUND");

  const note =
    typeof details === "string" && details.trim().length > 0
      ? details.trim().slice(0, 600)
      : null;

  try {
    const result = await pool.query(
      `
        INSERT INTO recipe_reports (recipe_id, user_id, reason, details)
        VALUES ($1, $2, $3, $4)
        RETURNING id, status, created_at
      `,
      [recipeId, userId, reason, note],
    );

    return result.rows[0];
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("idx_recipe_reports_open_unique")
    ) {
      throw new Error("REPORT_ALREADY_OPEN");
    }

    throw error;
  }
};

export const listRecipeReports = async (status = "open") => {
  const result = await pool.query(
    `
      SELECT
        rr.id,
        rr.reason,
        rr.details,
        rr.status,
        rr.created_at,
        rr.reviewed_at,
        r.id AS recipe_id,
        r.title AS recipe_title,
        r.slug AS recipe_slug,
        r.status AS recipe_status,
        u.name AS reporter_name,
        u.email AS reporter_email
      FROM recipe_reports rr
      JOIN recipes r ON r.id = rr.recipe_id
      JOIN users u ON u.id = rr.user_id
      WHERE ($1::text IS NULL OR rr.status = $1)
      ORDER BY rr.created_at DESC
      LIMIT 200
    `,
    [status === "all" ? null : status],
  );

  const counts = await pool.query(
    `
      SELECT status, COUNT(*)::int AS total
      FROM recipe_reports
      GROUP BY status
    `,
  );

  return { reports: result.rows, counts: counts.rows };
};

export const setRecipeReportStatus = async (
  adminId: string,
  reportId: string,
  status: unknown,
) => {
  if (
    typeof status !== "string" ||
    !REPORT_STATUSES.includes(status as never) ||
    status === "open"
  ) {
    throw new Error("REPORT_STATUS_INVALID");
  }

  const result = await pool.query(
    `
      UPDATE recipe_reports
      SET status = $3, reviewed_by = $2, reviewed_at = NOW()
      WHERE id = $1
      RETURNING id, status
    `,
    [reportId, adminId, status],
  );

  if (result.rows.length === 0) throw new Error("REPORT_NOT_FOUND");

  return result.rows[0];
};
