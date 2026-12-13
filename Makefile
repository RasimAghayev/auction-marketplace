.PHONY: up down test lint lint-fix stan audit verify build cs-fix

REGISTRY ?= local
TAG ?= latest
MONGODB_URI ?= mongodb://mongodb-test:27017

build:
	docker build --target dev -t $(REGISTRY)/auction-test-backend:$(TAG) -f infra/docker/php/Dockerfile backend
	docker build --target dev -t $(REGISTRY)/auction-test-frontend:$(TAG) -f infra/docker/frontend/Dockerfile frontend
	docker compose -f infra/compose.yaml build backend frontend

verify: build test

up:
	docker compose -f infra/compose.yaml up -d

down:
	docker compose -f infra/compose.yaml down

test:
	set "REGISTRY=$(REGISTRY)"&& set "TAG=$(TAG)"&& set "MONGODB_URI=$(MONGODB_URI)"&& docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend php artisan test --parallel
	set "REGISTRY=$(REGISTRY)"&& set "TAG=$(TAG)"&& set "MONGODB_URI=$(MONGODB_URI)"&& docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend npm run test:unit -- --run

lint:
	docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend ./vendor/bin/pint --test

lint-fix:
	docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend ./vendor/bin/pint --fix

cs-fix: lint-fix

stan:
	docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend ./vendor/bin/phpstan analyse

audit:
	docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend composer audit --locked
	docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend npm audit --audit-level=high