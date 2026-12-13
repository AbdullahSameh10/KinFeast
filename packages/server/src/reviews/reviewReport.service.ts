import pool from "../config/database.js";

const REASONS = ["spam", "abuse", "off-topic", "other"] as const;

export type ReviewReportReason = (typeof REASONS)[number];

export const isReviewReportReason = (
  value: string,
): value is ReviewReportReason =>
  (REASONS as readonly string[]).includes(value);

const STATUSES = ["open", "reviewed", "dismissed"] as const;

export type ReviewReportStatus = (typeof STATUSES)[number];

export const isReviewReportStatus = (
  value: string,
): value is ReviewReportStatus =>
  (STATUSES as readonly string[]).includes(value);

export const reportReview = async (
  reviewId: string,
  reporterId: string,
  reason: ReviewReportReason,
  note: string | null,
) => {
  const review = await pool.query(
    `
      SELECT id, user_id
      FROM recipe_reviews
      WHERE id = $1
    `,
    [reviewId],
  );

  if (review.rows.length === 0) {
    throw new Error("REVIEW_NOT_FOUND");
  }

  if (String(review.rows[0].user_id) === String(reporterId)) {
    throw new Error("CANNOT_REPORT_OWN_REVIEW");
  }

  const result = await pool.query(
    `
      INSERT INTO review_reports (review_id, reporter_id, reason, note)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (review_id, reporter_id) DO NOTHING
      RETURNING id, status, created_at
    `,
    [reviewId, reporterId, reason, note],
  );

  return result.rows[0] ?? null;
};

export const getReviewReports = async (status?: string) => {
  const filter = status && isReviewReportStatus(status) ? status : null;

  const reports = await pool.query(
    `
      SELECT
        rr.id,
        rr.reason,
        rr.note,
        rr.status,
        rr.created_at,
        r.id AS review_id,
        r.rating,
        r.comment,
        r.user_id AS review_author_id,
        author.name AS review_author_name,
        recipe.id AS recipe_id,
        recipe.title AS recipe_title,
        recipe.slug AS recipe_slug,
        reporter.name AS reporter_name,
        reporter.email AS reporter_email
      FROM review_reports rr
      JOIN recipe_reviews r ON r.id = rr.review_id
      JOIN users author ON author.id = r.user_id
      JOIN recipes recipe ON recipe.id = r.recipe_id
      JOIN users reporter ON reporter.id = rr.reporter_id
      WHERE ($1::text IS NULL OR rr.status = $1)
      ORDER BY rr.created_at DESC
      LIMIT 200
    `,
    [filter],
  );

  const counts = await pool.query(
    `
      SELECT status, COUNT(*)::int AS count
      FROM review_reports
      GROUP BY status
    `,
  );

  return { reports: reports.rows, counts: counts.rows };
};

export const updateReviewReportStatus = async (
  id: string,
  status: ReviewReportStatus,
) => {
  const result = await pool.query(
    `
      UPDATE review_reports
      SET status = $2
      WHERE id = $1
      RETURNING id, status
    `,
    [id, status],
  );

  return result.rows[0] ?? null;
};
