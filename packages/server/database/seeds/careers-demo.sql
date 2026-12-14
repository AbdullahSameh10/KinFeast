-- Sample data for the careers and hiring pages.
--
-- NOT FOR PRODUCTION. Every row here names itself as a sample, and the accounts
-- it creates cannot be signed into (their password hash is not a valid bcrypt
-- hash). Remove it again with careers-demo-rollback.sql.
--
--   psql "$DATABASE_URL" -f database/seeds/careers-demo.sql

BEGIN;

-- Two accounts that exist only to own the sample rows below.
INSERT INTO users (email, name, password_hash, role, country)
VALUES
  ('demo.employer@kinfeast.test', 'Sample Employer', 'demo-account-cannot-sign-in', 'employer', 'EG'),
  ('demo.chef@kinfeast.test', 'Sample Chef', 'demo-account-cannot-sign-in', 'chef', 'EG')
ON CONFLICT (email) DO NOTHING;

-- An approved employer profile, so its jobs can be posted and shown.
INSERT INTO employer_profiles (user_id, org_name, org_type, city, country, description, approved)
SELECT id, 'Sample Kitchen (demo)', 'restaurant', 'Alexandria', 'Egypt',
       'Sample employer created by the demo seed so the hiring flow can be walked through. Not a real business.',
       TRUE
FROM users WHERE email = 'demo.employer@kinfeast.test'
ON CONFLICT (user_id) DO NOTHING;

-- Two open jobs, both obviously samples.
INSERT INTO jobs (employer_id, title, slug, description, requirements, employment_type, location, is_remote, salary_min, salary_max, salary_currency, status)
SELECT u.id, 'Sample: Line Cook', 'sample-line-cook',
       'Sample job used to show how a posting looks on the careers page. Not a real vacancy.',
       'Sample requirements: two years in a professional kitchen, a love of fresh ingredients.',
       'full_time', 'Alexandria, Egypt', FALSE, 12000, 18000, 'EGP', 'open'
FROM users u WHERE u.email = 'demo.employer@kinfeast.test'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO jobs (employer_id, title, slug, description, requirements, employment_type, location, is_remote, salary_min, salary_max, salary_currency, status)
SELECT u.id, 'Sample: Recipe Video Editor', 'sample-recipe-video-editor',
       'Sample remote job used to show how a remote posting looks. Not a real vacancy.',
       'Sample requirements: comfortable editing short-form cooking video.',
       'contract', NULL, TRUE, NULL, NULL, NULL, 'open'
FROM users u WHERE u.email = 'demo.employer@kinfeast.test'
ON CONFLICT (slug) DO NOTHING;

-- One application, so the employer side has something in its inbox.
INSERT INTO job_applications (job_id, chef_id, cover_message, status)
SELECT j.id, c.id,
       'Sample application created by the demo seed so the applicant view has a row. Not a real application.',
       'submitted'
FROM jobs j, users c
WHERE j.slug = 'sample-line-cook' AND c.email = 'demo.chef@kinfeast.test'
ON CONFLICT (job_id, chef_id) DO NOTHING;

COMMIT;
