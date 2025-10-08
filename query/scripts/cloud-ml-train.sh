#!/bin/bash

COMPONENT_DIR="./src/component/"
DATA_DIR="gs://query_model/data/"
OUTPUT_DIR="gs://query_model/output/"
PROBLEM="translate_query"
MODEL="transformer"
HPARAMS="transformer_base"

echo "============================="
echo "USING VARIABLES:"

echo "COMPONENT_DIR: ${COMPONENT_DIR}"
echo "DATA_DIR: ${DATA_DIR}"
echo "OUTPUT_DIR: ${OUTPUT_DIR}"
echo "PROBLEM: ${PROBLEM}"
echo "MODEL: ${MODEL}"
echo "HPARAMS: ${HPARAMS}"

echo "============================="

# MAKE SURE YOU INCLUDE GOOGLE CREDENTIALS
# MAKE SURE YOU HAVE A DEFAULT COMPUTE REGION SPECIFIED

GOOGLE_APPLICATION_CREDENTIALS=./credentials.json t2t-trainer \
    --data_dir=$DATA_DIR \
    --output_dir=$OUTPUT_DIR \
    --problem=$PROBLEM \
    --model=$MODEL \
    --hparams_set=$HPARAMS \
    --t2t_usr_dir=$COMPONENT_DIR \
    --train_steps=10000 \
    --eval_steps=1000 \
    --local_eval_frequency=1000 \
    --eval_early_stopping_steps=1000 \
    --eval_early_stopping_metric_delta=0.01 \
    --eval_early_stopping_metric=loss \
    --cloud_mlengine \
    --cloud_mlengine_master_type='standard_gpu'
    # \
    # --cloud_mlengine_parameter_type='n1-standard-2'
    