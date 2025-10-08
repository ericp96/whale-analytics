FROM python:3 

WORKDIR /srv

RUN pip install tensor2tensor tensorflow Flask

ENV PROBLEM translate_query
ENV MODEL transformer
ENV HPARAMS transformer_base

ENV TMP_DIR /tmp/t2t_datagen
ENV DATA_DIR /srv/t2t_data
ENV TRAIN_DIR /srv/t2t_train/$PROBLEM/$MODEL-$HPARAMS
ENV COMPONENT_DIR /srv/component/


RUN mkdir -p $TMP_DIR $DATA_DIR $TRAIN_DIR

ADD ./src/api /srv/api
ADD ./src/component /srv/component

# ADD ./scripts/start-tensorboard.sh /srv/start-tensorboard.sh
# RUN chmod +x /srv/start-tensorboard.sh
# RUN /srv/start-tensorboard.sh &

RUN t2t-datagen \
    --data_dir=$DATA_DIR \
    --tmp_dir=$TMP_DIR \
    --problem=$PROBLEM \
    --t2t_usr_dir=$COMPONENT_DIR

RUN t2t-trainer \
    --data_dir=$DATA_DIR \
    --problem=$PROBLEM \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --output_dir=$TRAIN_DIR \
    --t2t_usr_dir=$COMPONENT_DIR \
    --train_steps=5000 \
    --eval_steps=200 \
    --hparams='batch_size=4096'
    # --hparams='batch_size=1024'

RUN t2t-exporter \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --problem=$PROBLEM \
    --data_dir=$DATA_DIR \
    --t2t_usr_dir=$COMPONENT_DIR a\
    --output_dir=$TRAIN_DIR

# ENV FLASK_APP "/srv/api/app.py"

# CMD ["flask", "run", "--host=0.0.0.0"]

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