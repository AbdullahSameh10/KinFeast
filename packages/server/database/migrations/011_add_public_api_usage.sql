BEGIN;

CREATE TABLE IF NOT EXISTS public_api_usage (
  ip VARCHAR(64) NOT NULL,
  day DATE NOT NULL DEFAULT CURRENT_DATE,
  request_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (ip, day)
);

CREATE INDEX IF NOT EXISTS idx_public_api_usage_day
  ON public_api_usage(day);

COMMIT;
