-- Reports from users about a recipe: spam, offensive content, copyright,
-- wrong information. One open report per user per recipe; an admin closes it.

BEGIN;

CREATE TABLE IF NOT EXISTS recipe_reports (
  id BIGSERIAL PRIMARY KEY,
  recipe_id BIGINT NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason VARCHAR(40) NOT NULL,
  details VARCHAR(600),
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  reviewed_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_recipe_reports_status
  ON recipe_reports(status, created_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_recipe_reports_open_unique
  ON recipe_reports(recipe_id, user_id)
  WHERE status = 'open';

COMMIT;
