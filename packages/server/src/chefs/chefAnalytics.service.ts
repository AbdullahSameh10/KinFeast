import pool from "../config/database.js";

const DAYS = 30;

export const recordChefProfileView = async (
  chefId: string,
  viewerId: string | null,
) => {
  if (viewerId && viewerId === chefId) return null;

  const result = await pool.query(
    `
      INSERT INTO chef_profile_views (chef_id, viewer_id)
      VALUES ($1, $2)
      ON CONFLICT (chef_id, viewer_id, viewed_on)
        WHERE viewer_id IS NOT NULL
      DO NOTHING
      RETURNING id
    `,
    [chefId, viewerId],
  );

  return result.rows[0] ?? null;
};

export const getChefIdByUsername = async (username: string) => {
  const result = await pool.query(
    `
      SELECT id
      FROM users
      WHERE username = $1
        AND role = 'chef'
    `,
    [username],
  );

  return result.rows[0]?.id ?? null;
};

export const getChefAnalytics = async (chefId: string) => {
  const totals = await pool.query(
    `
      SELECT
        (SELECT COUNT(*)::int FROM follows WHERE following_id = $1) AS followers,
        (SELECT COUNT(*)::int FROM chef_profile_views WHERE chef_id = $1) AS profile_views,
        (SELECT COUNT(*)::int FROM chef_profile_views
           WHERE chef_id = $1 AND viewed_at >= NOW() - INTERVAL '30 days') AS profile_views_30d,
        (SELECT COUNT(*)::int FROM recipes WHERE author_id = $1) AS recipes_total,
        (SELECT COUNT(*)::int FROM recipes
           WHERE author_id = $1 AND status = 'published') AS recipes_published,
        (SELECT COUNT(*)::int FROM recipes
           WHERE author_id = $1 AND status = 'pending') AS recipes_pending,
        (SELECT COUNT(*)::int FROM recipe_likes l
           JOIN recipes r ON r.id = l.recipe_id
          WHERE r.author_id = $1) AS likes,
        (SELECT COUNT(*)::int FROM recipe_views v
           JOIN recipes r ON r.id = v.recipe_id
          WHERE r.author_id = $1) AS views,
        (SELECT COUNT(*)::int FROM recipe_reviews rv
           JOIN recipes r ON r.id = rv.recipe_id
          WHERE r.author_id = $1) AS reviews,
        (SELECT ROUND(AVG(rv.rating)::numeric, 2) FROM recipe_reviews rv
           JOIN recipes r ON r.id = rv.recipe_id
          WHERE r.author_id = $1) AS average_rating
    `,
    [chefId],
  );

  const recipes = await pool.query(
    `
      SELECT
        r.id,
        r.title,
        r.slug,
        r.status,
        r.recipe_image,
        r.created_at,
        COALESCE(l.like_count, 0)::int AS likes,
        COALESCE(v.view_count, 0)::int AS views,
        COALESCE(rv.review_count, 0)::int AS reviews,
        rv.average_rating
      FROM recipes r
      LEFT JOIN (
        SELECT recipe_id, COUNT(*) AS like_count
        FROM recipe_likes
        GROUP BY recipe_id
      ) l ON l.recipe_id = r.id
      LEFT JOIN (
        SELECT recipe_id, COUNT(*) AS view_count
        FROM recipe_views
        GROUP BY recipe_id
      ) v ON v.recipe_id = r.id
      LEFT JOIN (
        SELECT recipe_id, COUNT(*) AS review_count, ROUND(AVG(rating)::numeric, 2) AS average_rating
        FROM recipe_reviews
        GROUP BY recipe_id
      ) rv ON rv.recipe_id = r.id
      WHERE r.author_id = $1
      ORDER BY COALESCE(v.view_count, 0) DESC, r.created_at DESC
      LIMIT 50
    `,
    [chefId],
  );

  const viewsByDay = await pool.query(
    `
      SELECT
        TO_CHAR(series.day::date, 'YYYY-MM-DD') AS day,
        COALESCE(counts.total, 0)::int AS total
      FROM generate_series(
        CURRENT_DATE - ($2::int - 1),
        CURRENT_DATE,
        INTERVAL '1 day'
      ) AS series(day)
      LEFT JOIN (
        SELECT DATE_TRUNC('day', v.viewed_at)::date AS view_day, COUNT(*) AS total
        FROM recipe_views v
        JOIN recipes r ON r.id = v.recipe_id
        WHERE r.author_id = $1
          AND v.viewed_at >= CURRENT_DATE - ($2::int - 1)
        GROUP BY 1
      ) counts ON counts.view_day = series.day::date
      ORDER BY series.day
    `,
    [chefId, DAYS],
  );

  const profileViewsByDay = await pool.query(
    `
      SELECT
        TO_CHAR(series.day::date, 'YYYY-MM-DD') AS day,
        COALESCE(counts.total, 0)::int AS total
      FROM generate_series(
        CURRENT_DATE - ($2::int - 1),
        CURRENT_DATE,
        INTERVAL '1 day'
      ) AS series(day)
      LEFT JOIN (
        SELECT DATE_TRUNC('day', viewed_at)::date AS view_day, COUNT(*) AS total
        FROM chef_profile_views
        WHERE chef_id = $1
          AND viewed_at >= CURRENT_DATE - ($2::int - 1)
        GROUP BY 1
      ) counts ON counts.view_day = series.day::date
      ORDER BY series.day
    `,
    [chefId, DAYS],
  );

  const followersByDay = await pool.query(
    `
      SELECT
        TO_CHAR(series.day::date, 'YYYY-MM-DD') AS day,
        COALESCE(counts.total, 0)::int AS total
      FROM generate_series(
        CURRENT_DATE - ($2::int - 1),
        CURRENT_DATE,
        INTERVAL '1 day'
      ) AS series(day)
      LEFT JOIN (
        SELECT DATE_TRUNC('day', created_at)::date AS view_day, COUNT(*) AS total
        FROM follows
        WHERE following_id = $1
          AND created_at >= CURRENT_DATE - ($2::int - 1)
        GROUP BY 1
      ) counts ON counts.view_day = series.day::date
      ORDER BY series.day
    `,
    [chefId, DAYS],
  );

  return {
    totals: totals.rows[0],
    recipes: recipes.rows,
    viewsByDay: viewsByDay.rows,
    profileViewsByDay: profileViewsByDay.rows,
    followersByDay: followersByDay.rows,
    days: DAYS,
  };
};
