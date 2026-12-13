# Contributing to Auction Marketplace

Thank you for your interest in contributing to Auction Marketplace! This document provides guidelines for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

This project adheres to the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to security@auction-marketplace.example.com.

## Getting Started

### Prerequisites

- Docker 24+
- Docker Compose 2+
- Git
- Make (optional, for convenience commands)

### Local Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/auction-marketplace.git
   cd auction-marketplace
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start infrastructure services**
   ```bash
   docker compose -f infra/compose.yaml up -d mongodb redis
   ```

4. **Install backend dependencies**
   ```bash
   docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend composer install --no-interaction
   ```

5. **Run migrations and seeders**
   ```bash
   docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend php artisan migrate --seed
   ```

6. **Install frontend dependencies**
   ```bash
   docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend npm install
   ```

7. **Build frontend assets**
   ```bash
   docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend npm run build:prod
   ```

8. **Start all services**
   ```bash
   docker compose -f infra/compose.yaml up -d --build
   ```

9. **Access the application**
   - Frontend: http://localhost
   - API: http://localhost/api
   - Reverb WebSocket: ws://localhost:8081

## Development Workflow

### Branch Naming

- Feature branches: `feat/short-description`
- Bug fixes: `fix/short-description`
- Chores: `chore/short-description`
- Documentation: `docs/short-description`
- Refactoring: `refactor/short-description`

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): short description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `build`

### Making Changes

1. Create a feature branch from `test` branch
2. Make your changes
3. Run tests and linting: `make verify` (or `make test` + `make lint`)
4. Commit your changes with descriptive messages
5. Push to your fork
6. Open a Pull Request to the `test` branch

## Coding Standards

### Backend (PHP/Laravel)

- PHP 8.5+ syntax
- Follow PSR-12 coding standard
- Use Laravel Pint for formatting: `./vendor/bin/pint`
- Static analysis with PHPStan: `./vendor/bin/phpstan analyse`
- Type hints and return types required
- Use strict typing: `declare(strict_types=1);`

### Frontend (Vue/TypeScript)

- Vue 3 Composition API with `<script setup>`
- TypeScript strict mode enabled
- ESLint for linting: `npm run lint`
- Prettier for formatting: `npm run format`
- Type checking: `npm run type-check`

### Docker

- Multi-stage builds for production
- Use specific version tags (not `latest`)
- Minimize layers and image size
- Security scanning with Trivy/GitLab SAST

## Testing

### Backend Tests

```bash
# Run all tests
docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend php artisan test

# Run with coverage
docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend php artisan test --coverage

# Run specific test suite
docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend php artisan test tests/Feature
```

### Frontend Tests

```bash
# Unit tests
docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend npm run test:unit

# E2E tests
docker compose -f infra/compose.yaml --profile e2e-test run --rm test-e2e

# API tests
docker compose -f infra/compose.yaml --profile api-test run --rm test-api
```

### All Tests

```bash
# Using Make
make test

# Or run individually as shown above
```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features or bug fixes
3. **Ensure CI passes** - all checks must be green
4. **Request review** from maintainers
5. **Address feedback** promptly
6. **Squash commits** if requested before merge

### PR Requirements

- [ ] Tests pass (backend + frontend)
- [ ] Linting passes (Pint + ESLint)
- [ ] Static analysis passes (PHPStan)
- [ ] No security vulnerabilities introduced
- [ ] Documentation updated if needed
- [ ] Changelog entry added (for significant changes)

### Merge Strategy

- PRs are merged to `test` branch first
- `test` branch is promoted to `main` after validation
- Use squash merge for clean history

## Reporting Issues

### Bug Reports

Use the bug report template and include:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Docker version, etc.)
- Screenshots/logs if applicable

### Feature Requests

Use the feature request template and include:
- Clear description of the feature
- Use cases and motivation
- Proposed implementation (if any)
- Alternatives considered

### Security Issues

**Do not create public issues for security vulnerabilities.**
Report security issues privately to security@auction-marketplace.example.com

## Architecture Overview

### Backend Structure

```
backend/
├── app/
│   ├── Http/Controllers/Api/V1/    # API controllers
│   ├── Models/                     # Eloquent models
│   ├── Modules/                    # Domain modules (DDD)
│   ├── Services/                   # Business logic services
│   ├── Repositories/               # Data access layer
│   ├── Events/Listeners/           # Event-driven architecture
│   ├── Jobs/                       # Queue jobs
│   ├── Policies/                   # Authorization policies
│   └── DTOs/Enums/Traits/Rules/    # Supporting classes
├── config/                         # Configuration files
├── database/                       # Migrations, seeders, factories
├── routes/                         # Route definitions
└── tests/                          # Test suites
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/                 # Reusable UI components
│   ├── views/                      # Page components
│   ├── layouts/                    # Layout wrappers
│   ├── stores/                     # Pinia state management
│   ├── router/                     # Vue Router configuration
│   ├── services/                   # API services
│   ├── composables/                # Vue composables
│   ├── types/                      # TypeScript types
│   └── utils/                      # Utility functions
└── tests/                          # Unit and E2E tests
```

## Docker Compose Profiles

- `core` - Production services (mongodb, redis, backend, frontend, nginx, reverb, queue-worker, scheduler)
- `backend-test` - Backend test runner with test MongoDB
- `frontend-test` - Frontend test runner
- `testing` - All test profiles
- `monitoring` - Prometheus, Grafana, Loki, Promtail
- `debug` - Mongo Express, Redis Commander
- `workers` - Additional queue workers

## Release Process

1. Changes merged to `test` branch
2. CI validates on `test` branch
3. `test` branch promoted to `main` via PR
4. GitHub Actions creates release and publishes Docker images
5. Changelog updated automatically

## Questions?

- Check existing [issues](https://github.com/RasimAghayev/auction-marketplace/issues)
- Start a [discussion](https://github.com/RasimAghayev/auction-marketplace/discussions)
- Contact maintainers

Thank you for contributing! 🎉