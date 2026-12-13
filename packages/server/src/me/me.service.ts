import pool from "../config/database.js";

export const getMyFavorites = async (userId: string) => {
  const result = await pool.query(
    `
      SELECT
        r.id,
        r.author_id,
        u.name AS author_name,
        r.slug,
        r.cuisine_id,
        r.category_id,
        c.name AS cuisine_name,
        rc.name AS category_name,
        r.title,
        r.description,
        r.instructions,
        r.cooking_time,
        r.difficulty,
        r.recipe_image,
        r.created_at,
        r.status,
        f.created_at AS favorited_at
      FROM favorites f
      JOIN recipes r
        ON r.id = f.recipe_id
      JOIN users u
        ON u.id = r.author_id
      LEFT JOIN cuisines c
        ON c.id = r.cuisine_id
      JOIN recipe_categories rc
        ON rc.id = r.category_id
      WHERE f.user_id = $1
        AND r.status = 'published'
      ORDER BY f.created_at DESC
    `,
    [userId],
  );

  return result.rows;
};

export const getMyReviews = async (userId: string) => {
  const result = await pool.query(
    `
      SELECT
        rr.id,
        rr.recipe_id,
        rr.rating,
        rr.comment,
        rr.created_at,
        rr.updated_at,
        r.title AS recipe_title,
        r.slug AS recipe_slug,
        r.recipe_image,
        r.status AS recipe_status
      FROM recipe_reviews rr
      JOIN recipes r
        ON r.id = rr.recipe_id
      WHERE rr.user_id = $1
      ORDER BY rr.created_at DESC
    `,
    [userId],
  );

  return result.rows;
};

export const getMyFollowing = async (userId: string) => {
  const result = await pool.query(
    `
      SELECT
        u.id,
        u.username,
        u.name,
        u.bio,
        u.profile_image,
        f.created_at AS followed_at,
        (
          SELECT COUNT(*)::int
          FROM recipes r
          WHERE r.author_id = u.id
            AND r.status = 'published'
        ) AS recipe_count
      FROM follows f
      JOIN users u
        ON u.id = f.following_id
      WHERE f.follower_id = $1
      ORDER BY f.created_at DESC
    `,
    [userId],
  );

  return result.rows;
};
