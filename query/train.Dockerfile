FROM us.gcr.io/affable-enigma-188309/nmt-datagen
# FROM nmt-datagen

FROM python:3 

WORKDIR /srv

RUN pip install tensor2tensor tensorflow

ENV PROBLEM translate_query
ENV MODEL transformer
ENV HPARAMS transformer_base

ENV DATA_DIR /srv/t2t_data
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/

RUN mkdir -p $DATA_DIR $TRAIN_DIR

ADD ./src/component /srv/component

COPY --from=0 /srv/t2t_data /srv/t2t_data

RUN t2t-trainer \
    --data_dir=$DATA_DIR \
    --problem=$PROBLEM \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --output_dir=$TRAIN_DIR \
    --t2t_usr_dir=$COMPONENT_DIR \
    --train_steps=10000 \
    --eval_steps=1000 \
    --local_eval_frequency=1000 \
    --eval_early_stopping_steps=1000 \
    --eval_early_stopping_metric_delta=0.01 \
    --eval_early_stopping_metric=loss \
    --hparams='batch_size=2048'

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