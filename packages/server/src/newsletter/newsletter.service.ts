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
