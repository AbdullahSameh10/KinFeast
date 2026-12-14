import pool from "../config/database.js";

export const MAX_COLLECTIONS = 50;
export const MAX_COLLECTION_NAME = 60;
export const MAX_COLLECTION_RECIPES = 200;

export interface CollectionInput {
  name?: unknown;
  description?: unknown;
  isPublic?: unknown;
}

const cleanName = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/\s+/g, " ");
  if (name.length < 1 || name.length > MAX_COLLECTION_NAME) return null;
  return name;
};

const cleanDescription = (value: unknown): string | null | undefined => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length === 0 ? null : text.slice(0, 280);
};

export const listCollections = async (userId: string) => {
  const result = await pool.query(
    `
      SELECT
        c.id,
        c.name,
        c.description,
        c.is_public,
        c.created_at,
        c.updated_at,
        COUNT(cr.recipe_id)::int AS recipe_count,
        cover.title AS cover_title,
        cover.recipe_image AS cover_image
      FROM collections c
      LEFT JOIN collection_recipes cr ON cr.collection_id = c.id
      LEFT JOIN LATERAL (
        SELECT r.title, r.recipe_image
        FROM collection_recipes cr2
        JOIN recipes r ON r.id = cr2.recipe_id
        WHERE cr2.collection_id = c.id
        ORDER BY cr2.added_at DESC
        LIMIT 1
      ) cover ON TRUE
      WHERE c.user_id = $1
      GROUP BY c.id, cover.title, cover.recipe_image
      ORDER BY c.updated_at DESC
    `,
    [userId],
  );

  return result.rows;
};

export const getCollectionForUser = async (
  userId: string,
  collectionId: string,
) => {
  const result = await pool.query(
    `
      SELECT id, user_id, name, description, is_public, created_at, updated_at
      FROM collections
      WHERE id = $1
        AND user_id = $2
    `,
    [collectionId, userId],
  );

  return result.rows[0] ?? null;
};

export const getCollectionRecipes = async (collectionId: string) => {
  const result = await pool.query(
    `
      SELECT
        r.id,
        r.title,
        r.slug,
        r.recipe_image,
        r.cooking_time,
        r.difficulty,
        cr.added_at
      FROM collection_recipes cr
      JOIN recipes r ON r.id = cr.recipe_id
      WHERE cr.collection_id = $1
        AND r.status = 'published'
      ORDER BY cr.added_at DESC
    `,
    [collectionId],
  );

  return result.rows;
};

export const getPublicCollection = async (collectionId: string) => {
  const result = await pool.query(
    `
      SELECT
        c.id,
        c.name,
        c.description,
        c.created_at,
        u.name AS owner_name,
        u.username AS owner_username,
        u.profile_image AS owner_image
      FROM collections c
      JOIN users u ON u.id = c.user_id
      WHERE c.id = $1
        AND c.is_public = TRUE
    `,
    [collectionId],
  );

  return result.rows[0] ?? null;
};

export const countCollections = async (userId: string) => {
  const result = await pool.query(
    `SELECT COUNT(*)::int AS total FROM collections WHERE user_id = $1`,
    [userId],
  );

  return result.rows[0]?.total ?? 0;
};

export const createCollection = async (userId: string, input: CollectionInput) => {
  const name = cleanName(input.name);

  if (!name) throw new Error("COLLECTION_NAME_INVALID");

  if ((await countCollections(userId)) >= MAX_COLLECTIONS) {
    throw new Error("COLLECTION_LIMIT_REACHED");
  }

  const description = cleanDescription(input.description) ?? null;

  try {
    const result = await pool.query(
      `
        INSERT INTO collections (user_id, name, description)
        VALUES ($1, $2, $3)
        RETURNING id, name, description, is_public, created_at, updated_at
      `,
      [userId, name, description],
    );

    return { ...result.rows[0], recipe_count: 0, cover_image: null, cover_title: null };
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("idx_collections_user_name")
    ) {
      throw new Error("COLLECTION_NAME_TAKEN");
    }

    throw error;
  }
};

export const updateCollection = async (
  userId: string,
  collectionId: string,
  input: CollectionInput,
) => {
  const existing = await getCollectionForUser(userId, collectionId);

  if (!existing) throw new Error("COLLECTION_NOT_FOUND");

  const sets: string[] = [];
  const values: unknown[] = [];

  if (input.name !== undefined) {
    const name = cleanName(input.name);

    if (!name) throw new Error("COLLECTION_NAME_INVALID");

    values.push(name);
    sets.push(`name = $${values.length}`);
  }

  const description = cleanDescription(input.description);

  if (description !== undefined) {
    values.push(description);
    sets.push(`description = $${values.length}`);
  }

  if (typeof input.isPublic === "boolean") {
    values.push(input.isPublic);
    sets.push(`is_public = $${values.length}`);
  }

  if (sets.length === 0) return existing;

  values.push(collectionId, userId);

  try {
    const result = await pool.query(
      `
        UPDATE collections
        SET ${sets.join(", ")}, updated_at = NOW()
        WHERE id = $${values.length - 1}
          AND user_id = $${values.length}
        RETURNING id, name, description, is_public, created_at, updated_at
      `,
      values,
    );

    return result.rows[0];
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("idx_collections_user_name")
    ) {
      throw new Error("COLLECTION_NAME_TAKEN");
    }

    throw error;
  }
};

export const deleteCollection = async (userId: string, collectionId: string) => {
  const result = await pool.query(
    `DELETE FROM collections WHERE id = $1 AND user_id = $2 RETURNING id`,
    [collectionId, userId],
  );

  return result.rows[0] ?? null;
};

export const addRecipeToCollection = async (
  userId: string,
  collectionId: string,
  recipeId: string,
) => {
  const collection = await getCollectionForUser(userId, collectionId);

  if (!collection) throw new Error("COLLECTION_NOT_FOUND");

  const recipe = await pool.query(
    `SELECT id FROM recipes WHERE id = $1 AND status = 'published'`,
    [recipeId],
  );

  if (recipe.rows.length === 0) throw new Error("RECIPE_NOT_FOUND");

  const count = await pool.query(
    `SELECT COUNT(*)::int AS total FROM collection_recipes WHERE collection_id = $1`,
    [collectionId],
  );

  if ((count.rows[0]?.total ?? 0) >= MAX_COLLECTION_RECIPES) {
    throw new Error("COLLECTION_FULL");
  }

  const result = await pool.query(
    `
      INSERT INTO collection_recipes (collection_id, recipe_id)
      VALUES ($1, $2)
      ON CONFLICT (collection_id, recipe_id) DO NOTHING
      RETURNING collection_id, recipe_id, added_at
    `,
    [collectionId, recipeId],
  );

  await pool.query(`UPDATE collections SET updated_at = NOW() WHERE id = $1`, [
    collectionId,
  ]);

  return result.rows[0] ?? { collection_id: collectionId, recipe_id: recipeId };
};

export const removeRecipeFromCollection = async (
  userId: string,
  collectionId: string,
  recipeId: string,
) => {
  const collection = await getCollectionForUser(userId, collectionId);

  if (!collection) throw new Error("COLLECTION_NOT_FOUND");

  const result = await pool.query(
    `
      DELETE FROM collection_recipes
      WHERE collection_id = $1
        AND recipe_id = $2
      RETURNING recipe_id
    `,
    [collectionId, recipeId],
  );

  await pool.query(`UPDATE collections SET updated_at = NOW() WHERE id = $1`, [
    collectionId,
  ]);

  return result.rows[0] ?? null;
};

export const listCollectionMemberships = async (
  userId: string,
  recipeId: string,
) => {
  const result = await pool.query(
    `
      SELECT c.id, c.name
      FROM collections c
      JOIN collection_recipes cr ON cr.collection_id = c.id
      WHERE c.user_id = $1
        AND cr.recipe_id = $2
      ORDER BY c.name ASC
    `,
    [userId, recipeId],
  );

  return result.rows;
};
