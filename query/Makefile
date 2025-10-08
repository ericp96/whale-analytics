build-datagen:
	docker build -t nmt-datagen -f datagen.Dockerfile .

build-train:
	echo "=================================================="
	echo "This will take a while...."
	echo "=================================================="
	docker build -t nmt-train -f train.Dockerfile .

build-train-export:
	docker build -t nmt-train -f train-cached.Dockerfile .

build-serve:
	docker build -t nmt-serve -f serve.Dockerfile .

# build-serve-full: build-datagen, build-train, build-serve
# 	docker build -t nmt-serve -f serve.Dockerfile .

build-query:
	docker build -t nmt-query -f query.Dockerfile .

# build-query-full: build-datagen, build-query

serve:
	docker run -d -p 9000:9000 nmt-serve

query:
	docker run -d -p 5000:5000 \
		--mount=type=bind,source="$(shell pwd)/src/api",target="/srv/api" \
		--link competent_visvesvaraya:model-server \
		nmt-query

datagen:
	docker run \
		--mount=type=bind,source="$(shell pwd)/src/component",target="/srv/component" \
		--mount=type=bind,source="$(shell pwd)/train_data",target="/srv/t2t_data" \
		nmt-datagen
	gsutil -m cp -r ./train_data/* gs://query_model/data/

# vocab:
# 	mkdir ./source
# 	cp -r ./train/source* ./source/
# 	tar -czf source.tar.gz ./source
# 	gsutil cp source.tar.gz gs://query_model/
# 	gsutil acl ch -u AllUsers:R gs://query_model/source.tar.gz
# 	rm -r ./source ./source.tar.gz

push-datagen:
	docker tag nmt-datagen us.gcr.io/affable-enigma-188309/nmt-datagen
	docker push us.gcr.io/affable-enigma-188309/nmt-datagen

push-train:
	docker tag nmt-train us.gcr.io/affable-enigma-188309/nmt-train
	docker push us.gcr.io/affable-enigma-188309/nmt-train

push-serve: build-serve
	docker tag nmt-serve us.gcr.io/affable-enigma-188309/nmt-serve
	docker push us.gcr.io/affable-enigma-188309/nmt-serve

build-all: vocab build-datagen push-datagen build-train push-train build-serve build-query