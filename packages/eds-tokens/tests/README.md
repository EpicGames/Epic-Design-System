# Token Snapshot Tests

These tests ensure that design token values don't change accidentally. Snapshot tests capture the entire token structure and compare it on every test run.

## What Gets Tested

- Low-density token JSON values
- High-density token JSON values
- Primitive tokens metadata
- Semantic tokens metadata
- CSS variable output (both densities)

## Running Tests

```bash
# Run snapshot tests
pnpm test

# Update snapshots after intentional token changes
pnpm test:update
```

## When Snapshots Fail

If snapshot tests fail, it means token values have changed. This could happen for two reasons:

### 1. Unintentional Change (Error)

If you didn't intend to change tokens:
- Review your changes to the token source files
- Revert any unintended modifications
- Re-run the tests

### 2. Intentional Change (Expected)

If you intentionally modified tokens:
- Review the diff carefully to ensure only expected tokens changed
- Update the snapshots: `pnpm test:update`
- Commit both the source changes AND the updated snapshot files
- Document the changes in your PR description

## CI Integration

Token snapshot tests run automatically on every push via the `eds-react-tests.yml` workflow. PRs cannot be merged if snapshot tests fail.

## Snapshot Files

Snapshots are stored in `tests/__snapshots__/`. These files should be committed to git and reviewed during code review.
