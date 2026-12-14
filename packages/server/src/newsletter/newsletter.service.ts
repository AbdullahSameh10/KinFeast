import pool from "../config/database.js";

export interface NewsletterSubscriptionInput {
  email: string;
  source?: string;
}

export const subscribeToNewsletter = async (
  input: NewsletterSubscriptionInput,
) => {
  const email = input.email.trim().toLowerCase();
  const source = input.source?.trim() || "footer";

  const inserted = await pool.query(
    `
      INSERT INTO newsletter_subscribers (email, source)
      VALUES ($1, $2)
      ON CONFLICT (email) DO NOTHING
      RETURNING id, created_at
    `,
    [email, source],
  );

  if (inserted.rows.length > 0) {
    return { alreadySubscribed: false };
  }

  // Already on the list: a repeat submit is not an error, and it must not
  // look like a fresh subscription either.
  return { alreadySubscribed: true };
};

export const listNewsletterSubscribers = async (limit = 200) => {
  const [rows, stats] = await Promise.all([
    pool.query(
      `
        SELECT id, email, source, created_at
        FROM newsletter_subscribers
        ORDER BY created_at DESC
        LIMIT $1
      `,
      [Math.min(Math.max(Number(limit) || 200, 1), 500)],
    ),
    pool.query(
      `
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last_7_days,
          COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days')::int AS last_30_days
        FROM newsletter_subscribers
      `,
    ),
  ]);

  return {
    subscribers: rows.rows,
    total: stats.rows[0]?.total ?? 0,
    last7Days: stats.rows[0]?.last_7_days ?? 0,
    last30Days: stats.rows[0]?.last_30_days ?? 0,
  };
};
