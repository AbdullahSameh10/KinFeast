BEGIN;

CREATE TABLE IF NOT EXISTS review_reports (
  id BIGSERIAL PRIMARY KEY,
  review_id BIGINT NOT NULL REFERENCES recipe_reviews(id) ON DELETE CASCADE,
  reporter_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reason VARCHAR(40) NOT NULL,
  note TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT review_reports_reason_check
    CHECK (reason IN ('spam', 'abuse', 'off-topic', 'other')),

  CONSTRAINT review_reports_status_check
    CHECK (status IN ('open', 'reviewed', 'dismissed')),

  CONSTRAINT review_reports_unique_reporter
    UNIQUE (review_id, reporter_id)
);

CREATE INDEX IF NOT EXISTS idx_review_reports_status
  ON review_reports(status, created_at DESC);

COMMIT;
