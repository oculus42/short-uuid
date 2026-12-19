# Changesets

This directory is managed by [Changesets](https://github.com/changesets/changesets).

## Typical workflow

1. Add a release note entry for your change:

   ```sh
   npm run changeset
   ```

2. When preparing a release, update versions and `CHANGELOG.md`:

   ```sh
   npm run version-packages
   ```

3. Publish packages:

   ```sh
   npm run release
   ```
