BEGIN;

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS country VARCHAR(2);

ALTER TABLE recipe_views
  ADD COLUMN IF NOT EXISTS country VARCHAR(2);

ALTER TABLE chef_profile_views
  ADD COLUMN IF NOT EXISTS country VARCHAR(2);

CREATE INDEX IF NOT EXISTS idx_recipe_views_country
  ON recipe_views(recipe_id, country);

CREATE INDEX IF NOT EXISTS idx_chef_profile_views_country
  ON chef_profile_views(chef_id, country);

COMMIT;
