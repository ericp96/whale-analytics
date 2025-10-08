#!/bin/bash

docker-compose -f docker-compose.network.yml -f docker-compose.prod.yml -f docker-compose.yml build
docker-compose -f docker-compose.network.yml -f docker-compose.prod.yml -f docker-compose.yml push

# GOOGLE_APPLICATION_CREDENTIALS=~/Downloads/compute-engine-credentials.json docker-machine create \
#     --driver=google \
#     --google-machine-type=n1-standard-1	\
#     --google-project=affable-enigma-188309 \
#     pastuer2

eval $(GOOGLE_APPLICATION_CREDENTIALS=./scripts/compute-engine-credentials.json docker-machine env pastuer2)

docker-compose -f docker-compose.network.prod.yml -f docker-compose.prod.yml pull
docker-compose -f docker-compose.network.prod.yml -f docker-compose.prod.yml up -d

eval $(docker-machine env -u)