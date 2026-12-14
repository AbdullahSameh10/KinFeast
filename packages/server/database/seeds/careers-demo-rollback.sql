-- Removes everything careers-demo.sql added, and nothing else.
-- Deleting the two sample accounts cascades to their profile, jobs and application.
--
--   psql "$DATABASE_URL" -f database/seeds/careers-demo-rollback.sql

BEGIN;

DELETE FROM jobs WHERE slug LIKE 'sample-%';

DELETE FROM users WHERE email IN ('demo.employer@kinfeast.test', 'demo.chef@kinfeast.test');

COMMIT;
