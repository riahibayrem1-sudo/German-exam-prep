# Pull Request Template

## PR Title

Brief, descriptive title (e.g., `feat: Add new vocabulary trainer plugin` or `fix: Resolve audio playback issue in shadowing feature`)

## Description

Describe the changes in this pull request. What problem does it solve? What new functionality does it add? Provide context and details.

## Type of Change

- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update
- [ ] Chore (maintenance, build process, etc.)

## Checklist

Before submitting this pull request, please ensure the following:

- [ ] I have read and followed the `MERGE_INSTRUCTIONS.md`.
- [ ] My code follows the project's coding style guidelines.
- [ ] I have performed a self-review of my own code.
- [ ] I have commented my code, particularly in hard-to-understand areas.
- [ ] I have made corresponding changes to the documentation.
- [ ] My changes generate no new warnings.
- [ ] I have added tests that prove my fix is effective or that my feature works.
- [ ] New and existing unit tests pass locally with my changes.
- [ ] I have run `pnpm validate:features` and it passes.
- [ ] I have run `pnpm prisma migrate dev` (if schema changes were made) and documented the migration.
- [ ] I have updated `openapi.json` (if API changes were made).
- [ ] I have tested the demo page of my feature (if applicable) and it works as expected.

## Contact

@main-site-agent

## Manifest Details (for new features/plugins)

*   **`manifest.hostVersionRange`**: `^1.0.0` (or specific range)
*   **Host Capabilities Required**: (e.g., `tts`, `asr`, `download`, `storage`)

## Example cURL Commands (for API changes)

```bash
# Example for a new API endpoint
curl -X POST \\
  http://localhost:3000/api/features/my-new-feature/some-endpoint \\
  -H 'Content-Type: application/json' \\
  -d '{"key": "value"}'
```

## Example Commit Messages

*   `feat(my-feature): Implement initial vocabulary quiz functionality`
*   `fix(shadowing): Correct audio synchronization issue`
*   `docs(merge): Update Prisma migration instructions`

## PR Title Template

`<type>(<scope>): <subject>`

*   `type`: feat, fix, docs, chore, style, refactor, test, perf, ci, build, revert
*   `scope`: Optional, e.g., `vocabulary`, `shadowing`, `auth`, `prisma`
*   `subject`: Concise description of the change


