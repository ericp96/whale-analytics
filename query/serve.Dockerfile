# FROM us.gcr.io/affable-enigma-188309/nmt-train
FROM nmt-train

RUN t2t-exporter \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --problem=$PROBLEM \
    --data_dir=$DATA_DIR \
    --t2t_usr_dir=$COMPONENT_DIR \
    --output_dir=$TRAIN_DIR

FROM bitnami/tensorflow-serving

WORKDIR /srv

RUN apt-get update && apt-get install -y python-pip python-dev
RUN pip install -U pip
RUN pip install scipy numpy tensor2tensor

ENV PROBLEM translate_query
ENV MODEL transformer
ENV SERVABLE_NAME query
ENV HPARAMS transformer_base

ENV TMP_DIR /tmp/t2t_datagen
ENV DATA_DIR /srv/t2t_data
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/

COPY --from=0 /srv/t2t_train/translate_query/transformer-transformer_base/export/Servo /srv/t2t_train/translate_query/transformer-transformer_base/export/Servo

ENV EXP_DIR /srv/t2t_export

ADD ./src/component /srv/component

CMD tensorflow_model_server \
    --port=9000 \
    --model_name=$SERVABLE_NAME \
    --model_base_path="${TRAIN_DIR}/export/Servo"