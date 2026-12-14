-- Cookbooks: user-made collections of saved recipes.
-- A collection belongs to one user. Private by default; a public collection
-- gets a shareable page at /collections/:id for anyone with the link.

BEGIN;

CREATE TABLE IF NOT EXISTS collections (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(60) NOT NULL,
  description VARCHAR(280),
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_collections_user_name
  ON collections(user_id, LOWER(name));

CREATE INDEX IF NOT EXISTS idx_collections_user
  ON collections(user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS collection_recipes (
  collection_id BIGINT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  recipe_id BIGINT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (collection_id, recipe_id)
);

CREATE INDEX IF NOT EXISTS idx_collection_recipes_recipe
  ON collection_recipes(recipe_id);

COMMIT;
