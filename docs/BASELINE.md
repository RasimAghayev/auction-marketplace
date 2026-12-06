# Auction Marketplace Baseline

## Verification

- Verification command: `make verify`
- Verification mode: Docker Compose via GNU Make
- Environment: Windows host, Docker Desktop
- Result: implemented, not fully verified

## Docker Build

- Backend and frontend production images built successfully.
- Test backend and frontend Docker images built successfully.

## Test Suite

The backend test suite reached execution and reported:

- 75 failed
- 90 risky
- 4 passed
- 324 assertions

The failures are pre-existing business/test baseline issues and require a
follow-up bug loop. This phase does not report the repository test suite as
green.

## Known Test Fixes

- Test MongoDB URI is routed to the auth-free `mongodb-test` Compose service.
- Test bootstrap and Pest configuration use environment values rather than
  hardcoded credentials.

## Not Green

Do not merge the repository until:

1. Backend test failures are reproduced and fixed.
2. Frontend tests and full Docker verification pass.
3. PHPStan, Pint, and dependency audit findings are resolved or documented.
