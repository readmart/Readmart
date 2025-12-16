# Database Cleanup Plan

## Audit
Lists duplicate reviews by user-book pairs and stale payments older than 30 days.

## Backup
For dev SQLite: `npm run db:backup:sqlite` creates `prisma/backups/dev-<timestamp>.db` with SHA256 checksum.

## Cleanup
Endpoint `POST /api/admin/db-clean` with `{ "execute": true }` removes duplicates and stale payments in a transaction.
Dry-run: call with `{ "execute": false }` to preview counts.

## Verification
Endpoint `GET /api/admin/db-audit` returns counts and cleanup candidates.

## Notes
Production Postgres backups and cleanup should be executed via managed tooling and scheduled jobs.
