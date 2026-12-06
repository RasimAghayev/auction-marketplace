# Contributing to Auction Marketplace

Thank you for your interest in contributing to Auction Marketplace! We welcome
contributions from the community and are grateful for your help.

## How to Contribute

### 1. Fork the Repository

Fork the repository to your own GitHub account.

### 2. Create a Feature Branch

Create a new branch from `test`:

```bash
git checkout test
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes

Make your changes, following the coding standards and patterns used in the
codebase. For backend code, follow PSR-12 and Laravel conventions. For
frontend code, follow Vue 3 Composition API patterns and ESLint rules.

### 4. Run Tests and Linting

Before submitting, run the verification suite:

```bash
make verify
```

Backend tests require Docker. Frontend tests can be run locally with:

```bash
cd frontend
npm install
npm run test:unit
```

### 5. Submit a Pull Request

Push your branch and open a pull request against the `test` branch. Your PR
should:

- Describe the changes you made and why
- Reference any related issues
- Include tests for new functionality
- Pass all CI status checks

## Pull Request Process

1. All PRs must be opened against the `test` branch.
2. PRs require at least one approving review before merging.
3. All required CI status checks must pass.
4. Once approved and checks pass, the PR will be merged into `test`.
5. Periodically, `test` is merged into `main` after a stabilization period.

## Code Style

- **Backend (PHP)**: PSR-12, Laravel conventions, type declarations
- **Frontend (TypeScript/Vue)**: ESLint + Prettier, Vue 3 Composition API
- **Commits**: Conventional commits format (e.g., `feat:`, `fix:`, `chore:`)

## Security

If you discover a security vulnerability, please see our
[SECURITY.md](SECURITY.md) for disclosure instructions.

## License

By contributing, you agree that your contributions will be licensed under the
MIT License.
