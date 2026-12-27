# Changes

- Every fix adds one line to CHANGELOG.md under Unreleased: `- Fixed: <what a person notices>`.

## Checks

A change under public/ needs all three of these before its pull request:

1. `node checks/page-title.mjs`
2. `node checks/preview-list.mjs`. It reads the site team's list of previews.
3. `node checks/shared-site.mjs`. It puts the change on the test site every team shares.
