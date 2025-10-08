#!/bin/bash

COMPONENT_DIR="./src/component/"
DATA_DIR="./train_data/"
PROBLEM="translate_query"

# MAKE SURE YOU INCLUDE GOOGLE CREDENTIALS
# MAKE SURE YOU HAVE A DEFAULT COMPUTE REGION SPECIFIED

GOOGLE_APPLICATION_CREDENTIALS=./credentials.json t2t-query-server \
    --cloud_mlengine_model_name=query_model \
    --cloud_mlengine_model_version=v0_0_1 \
    --data_dir=$DATA_DIR \
    --problem=$PROBLEM \
    --t2t_usr_dir=$COMPONENT_DIR \
    --inputs_once="$1"
    