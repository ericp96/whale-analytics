#!/bin/bash

SERVER="static-a"
ZONE="us-central1-a"

INSTRUMENT_ROOT="$(pwd)/instrument"
INSTRUMENT_FILE="${INSTRUMENT_ROOT}/dist/index.js"
INSTRUMENT_FILE_DEST="${SERVER}:/srv/static/instrument.js"

UI_ROOT="$(pwd)/ui"
UI_FILE="${UI_ROOT}/dist/index.js"
UI_FILE_DEST="${SERVER}:/srv/static/ui.js"

export NODE_ENV='production'
export COLLECTOR_URL='//collector-app.numanknows.com'

echo "Building Instrument"
npm run build --prefix $INSTRUMENT_ROOT

if [ -f $INSTRUMENT_FILE ]; then
   echo "Uploading instrument file: ${INSTRUMENT_FILE} to ${INSTRUMENT_FILE_DEST}"
   gcloud compute scp --zone=${ZONE} ${INSTRUMENT_FILE} ${INSTRUMENT_FILE_DEST} 
else
   echo "Built instrument does not exist: $INSTRUMENT_FILE does not exist."
fi

echo "Building UI"
npm run build --prefix $UI_ROOT

if [ -f $UI_FILE ]; then
   echo "Uploading ui file: ${UI_FILE} to ${UI_FILE_DEST}"
   gcloud compute scp --zone=us-central1-a ${UI_FILE} ${UI_FILE_DEST} 
else
   echo "Built ui does not exist: $UI_FILE does not exist."
fi