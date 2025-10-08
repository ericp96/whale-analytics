# FROM nmt-datagen
FROM us.gcr.io/affable-enigma-188309/nmt-datagen

FROM python:2

WORKDIR /srv

RUN apt-get update && apt-get install gcc -y

RUN pip install cython

RUN pip install tensor2tensor \
    tensorflow \
    tensorflow-serving-api \
    google-api-python-client \
    grpcio \
    Flask

ENV TMP_DIR /tmp/t2t_datagen
ENV DATA_DIR /srv/t2t_data
ENV PROBLEM translate_query
ENV HPARAMS transformer_base
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/

ADD ./src/api /srv/api
ADD ./src/component /srv/component

COPY --from=0 /srv/t2t_data /srv/t2t_data

ENV FLASK_APP "/srv/api/app.py"

ENV SERVER "model-server:9000"
ENV SERVABLE_NAME query

ENTRYPOINT ["flask", "run", "--host=0.0.0.0"]

# DECODE_FILE=$DATA_DIR/decode_this.txt
# echo "What is my average sale?" >> $DECODE_FILE

# BEAM_SIZE=4
# ALPHA=0.6

# t2t-decoder \
#     --data_dir=$DATA_DIR \
#     --problem=$PROBLEM \
#     --model=$MODEL \
#     --hparams_set=$HPARAMS \
#     --output_dir=$TRAIN_DIR \
#     --decode_hparams="beam_size=$BEAM_SIZE,alpha=$ALPHA" \
#     --decode_from_file=$DECODE_FILE \
#     --decode_to_file=translation.txt \
#     --t2t_usr_dir=$COMPONENT_DIR 