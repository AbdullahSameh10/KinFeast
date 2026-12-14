-- In-app notifications.
-- One row per thing that happened to a user: a new review on their recipe, a
-- new follower, a recipe approved or rejected, or a job application moving to
-- another status. The row keeps the ids it needs to build a link, and a small
-- metadata bag with the names as they were at the time, so an old notification
-- still reads correctly after a recipe is renamed or deleted.

BEGIN;

CREATE TABLE IF NOT EXISTS notifications (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(40) NOT NULL,
  actor_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  recipe_id BIGINT REFERENCES recipes(id) ON DELETE CASCADE,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_created
  ON notifications(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_user_unread
  ON notifications(user_id)
  WHERE read_at IS NULL;

COMMIT;
