.PHONY: up down test lint lint-fix stan audit verify build cs-fix

build:
	docker compose -f infra/compose.yaml build

verify: build test lint stan audit

up:
	docker compose -f infra/compose.yaml up -d

down:
	docker compose -f infra/compose.yaml down

test:
	docker compose -f infra/compose.yaml --profile backend-test run --rm test-backend
	docker compose -f infra/compose.yaml --profile frontend-test run --rm test-frontend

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