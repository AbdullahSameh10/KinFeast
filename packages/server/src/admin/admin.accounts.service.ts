import pool from "../config/database.js";

/**
 * Accounts whose owner asked for deletion. They cannot sign in; the row is kept
 * so support can restore it, until an admin finishes the deletion for good.
 */
export const listClosedAccounts = async () => {
  const result = await pool.query(
    `
      SELECT
        u.id,
        u.name,
        u.email,
        u.role,
        u.deletion_requested_at,
        u.created_at,
        (SELECT COUNT(*)::int FROM recipes r WHERE r.author_id = u.id) AS recipe_count,
        (SELECT COUNT(*)::int FROM recipe_reviews rr WHERE rr.user_id = u.id) AS review_count,
        (SELECT COUNT(*)::int FROM collections c WHERE c.user_id = u.id) AS collection_count
      FROM users u
      WHERE u.deletion_requested_at IS NOT NULL
      ORDER BY u.deletion_requested_at DESC
    `,
  );

  return result.rows;
};

export const restoreClosedAccount = async (userId: string) => {
  const result = await pool.query(
    `
      UPDATE users
      SET deletion_requested_at = NULL
      WHERE id = $1
        AND deletion_requested_at IS NOT NULL
      RETURNING id, name, email
    `,
    [userId],
  );

  if (result.rows.length === 0) throw new Error("ACCOUNT_NOT_CLOSED");

  return result.rows[0];
};

export const finishAccountDeletion = async (userId: string) => {
  const account = await pool.query(
    `SELECT id, role, deletion_requested_at FROM users WHERE id = $1`,
    [userId],
  );

  if (account.rows.length === 0) throw new Error("ACCOUNT_NOT_FOUND");
  if (account.rows[0].role === "admin") throw new Error("ADMIN_CANNOT_DELETE");
  if (!account.rows[0].deletion_requested_at) {
    throw new Error("ACCOUNT_NOT_CLOSED");
  }

  // Everything the account owns hangs off users.id with ON DELETE CASCADE, so
  // one delete removes the account and its rows together.
  await pool.query(`DELETE FROM users WHERE id = $1`, [userId]);

  return { id: userId };
};
