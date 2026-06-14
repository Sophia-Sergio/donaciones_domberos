.PHONY: build up down setup specs logs console sh restart

build:
	docker compose build

up:
	docker compose up

down:
	docker compose down

setup: build
	docker compose run --rm web bin/rails db:create db:migrate db:seed
	docker compose run --rm web bin/rails db:create RAILS_ENV=test
	docker compose run --rm web bin/rails db:migrate RAILS_ENV=test

specs:
	docker compose run --rm web bundle exec rspec

logs:
	docker compose logs -f

console:
	docker compose run --rm web bin/rails console

sh:
	docker compose run --rm web bash

restart:
	docker compose restart
