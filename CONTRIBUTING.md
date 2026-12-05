# Contributing

## Reporting

Open an issue with environment, steps to reproduce, expected behavior, and
actual behavior. Do not include credentials or secrets.

## Pull requests

1. Branch from `test`; use `phase-<n>/<topic>` or a documented topic branch.
2. Keep one logical change per PR and one logical change per commit.
3. Use Conventional Commits.
4. Run `make verify` inside Docker before pushing.
5. Do not add AI co-author trailers or generated-by markers.

## Verification

Use the repository Make targets:

```bash
make build
make test
make verify
make down
```

Update API, deployment, or configuration documentation when behavior changes.
