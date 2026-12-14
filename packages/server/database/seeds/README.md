# Seeds

Sample data used to look at a feature that has no real content yet. Nothing here
is applied automatically and nothing here belongs in production: these rows name
themselves as samples, and the demo accounts they create cannot be signed into.

Run one against a development database:

    psql "$DATABASE_URL" -f database/seeds/careers-demo.sql

Undo it:

    psql "$DATABASE_URL" -f database/seeds/careers-demo-rollback.sql

## careers-demo

Fills the careers and hiring pages so the flow can be walked through end to end:
one sample employer with an approved profile, two sample jobs, and one sample
application from a sample chef.

The accounts it creates (`demo.employer@kinfeast.test`, `demo.chef@kinfeast.test`)
store a password hash that is deliberately not a valid bcrypt hash, so no one can
sign in as them. They exist only so the jobs and the application have an owner.

Every row it writes carries "sample" in a visible field, and every job slug starts
with `sample-`, so nothing it creates can be mistaken for a real employer, a real
job or a real application.
