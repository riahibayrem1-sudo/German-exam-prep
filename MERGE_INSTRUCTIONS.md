# MERGE_INSTRUCTIONS.md

This document provides step-by-step guidance for merging new features (plugins) into the main host application. It covers database migration, code integration, and testing procedures to ensure a smooth and stable merge.

## 1. Database Backup

**ALWAYS create a database backup before performing any migrations or merges.** This allows for easy rollback in case of issues.

For SQLite (development):
```bash
cp prisma/dev.db prisma/dev.db.backup_$(date +%Y%m%d%H%M%S)
```

For PostgreSQL (production - example, adjust connection details):
```bash
pg_dump -h <host> -p <port> -U <user> -d <database_name> > backup_$(date +%Y%m%d%H%M%S).sql
```

## 2. Plugin Integration Steps

Follow these steps to integrate a new plugin:

### 2.1 Copy Plugin Files

Copy the entire plugin directory from `/src/features/<feature-name>/` provided by the plugin agent into the host's `/src/features/` directory.

Example:
```bash
cp -r /path/to/plugin/src/features/my-new-feature /home/ubuntu/German-exam-prep/src/features/
```

### 2.2 Merge Prisma Models (if applicable)

If the plugin includes a `prisma/schema.prisma.block` file, you need to merge its models into the host's `schema.prisma`.

1.  **Append the plugin's model block:**
    Copy the content of `src/features/<feature-name>/prisma/schema.prisma.block` and append it to the end of `/prisma/schema.prisma` in the host application.

2.  **Run the merge script:**
    ```bash
    pnpm merge:prisma
    ```
    This script assists in resolving potential conflicts and ensuring proper formatting.

3.  **Run Prisma Migrations:**
    After merging models, apply the database migrations. If the plugin provided a `prisma/migrations/` stub, ensure its contents are considered.
    ```bash
    pnpm prisma migrate dev
    ```
    Follow the prompts to name the migration and apply it.

### 2.3 Integrate Seed Data (if applicable)

If the plugin provides a `src/features/<feature-name>/scripts/seed.ts` file, you should integrate its seeding logic into the host's main `src/scripts/seed.ts` file.

1.  **Import the plugin's seed function:** Add an import statement to `src/scripts/seed.ts`.
2.  **Call the plugin's seed function:** Invoke the imported function within the main `seed.ts` execution flow.

To run seeds:
```bash
pnpm seed
```

### 2.4 Update Environment Variables (if applicable)

Check the plugin's `MERGE_INSTRUCTIONS.md` for any required `.env` keys specific to the feature. Add these to the host's `.env.example` and your local `.env` file.

### 2.5 Import Main Component (if applicable)

If the plugin needs to be mounted in a specific host slot (e.g., dashboard menu, main content area), import its main component into the relevant host file.

Example snippet (adjust path and component name):
```typescript
// src/app/(dashboard)/page.tsx or similar
import { MyFeatureMainComponent } from '@/features/my-new-feature/components/MyFeatureMainComponent';

// ... inside your component render
<FeatureMount featureName="my-new-feature" component={MyFeatureMainComponent} />
```

## 3. Testing After Merge

After integrating the plugin, run the following tests to ensure everything is functioning correctly:

*   **Local Boot:** Ensure the app boots locally with `pnpm dev`.
*   **Feature Validation:** Run `pnpm validate:features` to ensure the plugin's manifest is valid.
*   **Unit Tests:** `pnpm test` (specifically unit tests related to feature-registry and manifest validation).
*   **Integration Tests:** `pnpm test` (integration tests, e.g., task filtering).
*   **Contract Tests:** `pnpm test` (contract tests against plugin's openapi.json).
*   **E2E Smoke Test:** Navigate to the plugin's demo page (`/features/<feature-name>/demo`) and perform the smoke test action (e.g., generate audio + download).

## 4. CI Secrets Required

Check the plugin's `MERGE_INSTRUCTIONS.md` for any CI secrets required (e.g., API keys for external services used by the plugin). These need to be configured in your GitHub Actions environment secrets.

## 5. Rollback Steps

In case of issues during the merge:

1.  **Revert Code Changes:** Use Git to revert the code changes related to the plugin integration.
    ```bash
    git revert <commit-hash>
    ```
    Or, if changes are not yet committed, discard them:
    ```bash
    git restore .
    ```
2.  **Restore Database:** Restore the database from the backup created in Step 1.
    For SQLite:
    ```bash
    cp prisma/dev.db.backup_<timestamp> prisma/dev.db
    ```
    For PostgreSQL:
    ```bash
    psql -h <host> -p <port> -U <user> -d <database_name> < backup_<timestamp>.sql
    ```
3.  **Re-run Migrations (if necessary):** If database schema was altered, you might need to re-run migrations to get back to a consistent state.

## 6. Contact for Support

For any issues or questions during the merge process, ping `@main-site-agent` in the pull request body.

