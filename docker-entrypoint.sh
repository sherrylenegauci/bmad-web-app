#!/bin/sh
set -e

# Run database migrations if DATABASE_URL is set
if [ -n "$DATABASE_URL" ] && [ "$SKIP_MIGRATIONS" != "true" ]; then
  echo "Running database migrations..."
  npx drizzle-kit migrate
  echo "Migrations complete."
fi

# Optionally seed the database
if [ "$SEED_DATABASE" = "true" ] && [ -n "$DATABASE_URL" ]; then
  echo "Seeding database..."
  npx tsx src/lib/db/seed.ts
  echo "Seeding complete."
fi

exec "$@"
