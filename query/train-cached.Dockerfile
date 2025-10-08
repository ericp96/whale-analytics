FROM us.gcr.io/affable-enigma-188309/nmt-datagen
# FROM nmt-datagen

FROM python:3 

WORKDIR /srv

RUN pip install tensor2tensor tensorflow

ENV PROBLEM translate_query
ENV MODEL transformer
ENV HPARAMS transformer_base

ENV TMP_DIR /tmp/t2t_datagen
ENV DATA_DIR /srv/t2t_data
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/


RUN mkdir -p $TMP_DIR $DATA_DIR $TRAIN_DIR

ADD ./src/component /srv/component

COPY --from=0 /srv/t2t_data /srv/t2t_data

# ADD ./model_data /srv/t2t_train

# ENTRYPOINT t2t-exporter \
#     --model=$MODEL \
#     --hparams_set=$HPARAMS \
#     --problem=$PROBLEM \
#     --data_dir=$DATA_DIR \
#     --t2t_usr_dir=$COMPONENT_DIR \
#     --output_dir=$TRAIN_DIR

RUN t2t-exporter \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --problem=$PROBLEM \
    --data_dir=$DATA_DIR \
    --t2t_usr_dir=$COMPONENT_DIR \
    --output_dir=$TRAIN_DIR
