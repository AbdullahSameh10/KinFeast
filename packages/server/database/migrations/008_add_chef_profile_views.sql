BEGIN;

CREATE TABLE IF NOT EXISTS chef_profile_views (
  id BIGSERIAL PRIMARY KEY,
  chef_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  viewer_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  viewed_on DATE NOT NULL DEFAULT CURRENT_DATE,
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_chef_profile_views_daily
  ON chef_profile_views(chef_id, viewer_id, viewed_on)
  WHERE viewer_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_chef_profile_views_chef_time
  ON chef_profile_views(chef_id, viewed_at DESC);

COMMIT;
