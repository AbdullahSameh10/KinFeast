BEGIN;

ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check
  CHECK (role IN ('user','chef','admin','employer'));

-- Hiring details for any account (chef or employer). Shown on job posts only.
CREATE TABLE IF NOT EXISTS employer_profiles (
  user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  org_name VARCHAR(150) NOT NULL,
  org_type VARCHAR(30) NOT NULL
    CHECK (org_type IN ('restaurant','cooking_channel','brand','other')),
  city VARCHAR(100),
  country VARCHAR(100),
  website VARCHAR(300),
  description TEXT,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS jobs (
  id BIGSERIAL PRIMARY KEY,
  employer_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(150) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  requirements TEXT,
  employment_type VARCHAR(20) NOT NULL
    CHECK (employment_type IN ('full_time','part_time','contract','freelance','internship')),
  location VARCHAR(150),
  is_remote BOOLEAN NOT NULL DEFAULT FALSE,
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency CHAR(3),
  status VARCHAR(10) NOT NULL DEFAULT 'open'
    CHECK (status IN ('draft','open','closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closes_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_jobs_status_created ON jobs(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_employer ON jobs(employer_id);

-- No CV upload: the chef's profile and published recipes are the CV.
CREATE TABLE IF NOT EXISTS job_applications (
  id BIGSERIAL PRIMARY KEY,
  job_id BIGINT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  chef_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cover_message TEXT NOT NULL,
  status VARCHAR(15) NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted','viewed','shortlisted','rejected','hired','withdrawn')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, chef_id)
);
CREATE INDEX IF NOT EXISTS idx_job_applications_job ON job_applications(job_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_applications_chef ON job_applications(chef_id);

COMMIT;
