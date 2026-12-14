-- Account deletion is a request, not an instant wipe: the account is closed to
-- sign-in and the row is kept, so a mistake can still be undone by an admin.
-- Nothing is removed from the database by the user's own request.

BEGIN;

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS deletion_requested_at TIMESTAMPTZ;

COMMIT;
