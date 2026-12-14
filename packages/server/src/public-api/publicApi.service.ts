import pool from "../config/database.js";

export const DAILY_LIMIT = 100;

export interface UsageResult {
  allowed: boolean;
  used: number;
  limit: number;
}

/**
 * Counts one request against the caller's daily allowance. The count is
 * written before the response so a burst cannot slip past the limit.
 */
export const consumeDailyAllowance = async (
  ip: string,
): Promise<UsageResult> => {
  const result = await pool.query(
    `
      INSERT INTO public_api_usage (ip, day, request_count)
      VALUES ($1, CURRENT_DATE, 1)
      ON CONFLICT (ip, day)
      DO UPDATE SET
        request_count = public_api_usage.request_count + 1,
        updated_at = NOW()
      RETURNING request_count
    `,
    [ip],
  );

  const used = result.rows[0]?.request_count ?? DAILY_LIMIT + 1;

  return {
    allowed: used <= DAILY_LIMIT,
    used,
    limit: DAILY_LIMIT,
  };
};

export const listPublicRecipes = async (options: {
  page: number;
  limit: number;
  category?: string;
  search?: string;
}) => {
  const offset = (options.page - 1) * options.limit;

  const result = await pool.query(
    `
      SELECT
        r.id,
        r.title,
        r.slug,
        r.description,
        r.cooking_time,
        r.difficulty,
        r.recipe_image,
        r.created_at,
        c.name AS category,
        c.slug AS category_slug,
        u.name AS chef_name,
        u.username AS chef_username
      FROM recipes r
      JOIN users u ON u.id = r.author_id
      LEFT JOIN recipe_categories c ON c.id = r.category_id
      WHERE r.status = 'published'
        AND ($1::text IS NULL OR c.slug = $1)
        AND ($2::text IS NULL OR r.title ILIKE '%' || $2 || '%')
      ORDER BY r.created_at DESC
      LIMIT $3 OFFSET $4
    `,
    [
      options.category?.trim() || null,
      options.search?.trim() || null,
      options.limit,
      offset,
    ],
  );

  const total = await pool.query(
    `
      SELECT COUNT(*)::int AS count
      FROM recipes r
      LEFT JOIN recipe_categories c ON c.id = r.category_id
      WHERE r.status = 'published'
        AND ($1::text IS NULL OR c.slug = $1)
        AND ($2::text IS NULL OR r.title ILIKE '%' || $2 || '%')
    `,
    [options.category?.trim() || null, options.search?.trim() || null],
  );

  return {
    recipes: result.rows,
    total: total.rows[0]?.count ?? 0,
    page: options.page,
    limit: options.limit,
  };
};

export const getPublicRecipe = async (slug: string) => {
  const result = await pool.query(
    `
      SELECT
        r.id,
        r.title,
        r.slug,
        r.description,
        r.instructions,
        r.cooking_time,
        r.difficulty,
        r.recipe_image,
        r.created_at,
        c.name AS category,
        c.slug AS category_slug,
        u.name AS chef_name,
        u.username AS chef_username
      FROM recipes r
      JOIN users u ON u.id = r.author_id
      LEFT JOIN recipe_categories c ON c.id = r.category_id
      WHERE r.slug = $1
        AND r.status = 'published'
    `,
    [slug],
  );

  return result.rows[0] ?? null;
};

export const listPublicCategories = async () => {
  const result = await pool.query(
    `
      SELECT
        c.id,
        c.name,
        c.slug,
        COUNT(r.id) FILTER (WHERE r.status = 'published')::int AS published_recipes
      FROM recipe_categories c
      LEFT JOIN recipes r ON r.category_id = c.id
      GROUP BY c.id, c.name, c.slug
      ORDER BY published_recipes DESC, c.name
    `,
  );

  return result.rows;
};

export const listPublicChefs = async (limit: number) => {
  const result = await pool.query(
    `
      SELECT
        u.username,
        u.name,
        u.bio,
        u.profile_image,
        COUNT(r.id) FILTER (WHERE r.status = 'published')::int AS published_recipes
      FROM users u
      JOIN recipes r ON r.author_id = u.id AND r.status = 'published'
      WHERE u.role = 'chef'
        AND u.username IS NOT NULL
      GROUP BY u.id, u.username, u.name, u.bio, u.profile_image
      ORDER BY published_recipes DESC, u.name
      LIMIT $1
    `,
    [limit],
  );

  return result.rows;
};

export const getPublicChef = async (username: string) => {
  const chef = await pool.query(
    `
      SELECT
        u.username,
        u.name,
        u.bio,
        u.profile_image,
        u.title,
        u.location
      FROM users u
      WHERE u.username = $1
        AND u.role = 'chef'
    `,
    [username],
  );

  if (chef.rows.length === 0) return null;

  const recipes = await pool.query(
    `
      SELECT
        r.title,
        r.slug,
        r.description,
        r.cooking_time,
        r.difficulty,
        r.recipe_image,
        r.created_at
      FROM recipes r
      WHERE r.author_id = (SELECT id FROM users WHERE username = $1)
        AND r.status = 'published'
      ORDER BY r.created_at DESC
      LIMIT 50
    `,
    [username],
  );

  return { ...chef.rows[0], recipes: recipes.rows };
};
