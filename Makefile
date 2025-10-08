build:
	docker-compose \
		-f docker-compose.network.yml \
		-f docker-compose.yml \
		build

restart:
	docker-compose \
		-f docker-compose.network.yml \
		-f docker-compose.yml \
		restart

up:
	docker-compose \
		-f docker-compose.network.yml \
		-f docker-compose.yml \
		up -d

down:
	docker-compose \
		-f docker-compose.network.yml \
		-f docker-compose.yml \
		down

logs:
	docker-compose logs -f

prod-build:
	docker-compose \
		-f docker-compose.network.prod.yml \
		-f docker-compose.prod.yml \
		build

prod-up:
	docker-compose \
		-f docker-compose.network.prod.yml \
		-f docker-compose.prod.yml \
		up -d

prod-down:
	docker-compose \
		-f docker-compose.network.prod.yml \
		-f docker-compose.prod.yml \
		down

deploy-scripts:
	./scripts/deploy-static.sh
