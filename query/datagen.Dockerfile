# For use as standalone to create training data from comparison text files
FROM python:3 

WORKDIR /srv

RUN pip install tensor2tensor tensorflow psycopg2

ADD ./src/component /srv/component

ENV PROBLEM translate_query
ENV MODEL transformer
ENV HPARAMS transformer_base

ENV TMP_DIR /tmp/t2t_datagen
ENV DATA_DIR /srv/t2t_data
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/

RUN mkdir -p $TMP_DIR $DATA_DIR $TRAIN_DIR

RUN t2t-datagen \
    --data_dir=$DATA_DIR \
    --tmp_dir=$TMP_DIR \
    --problem=$PROBLEM \
    --t2t_usr_dir=$COMPONENT_DIR

# ENTRYPOINT t2t-datagen \
#     --data_dir=$DATA_DIR \
#     --tmp_dir=$TMP_DIR \
#     --problem=$PROBLEM \
#     --t2t_usr_dir=$COMPONENT_DIR