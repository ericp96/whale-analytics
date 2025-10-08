# FROM us.gcr.io/affable-enigma-188309/nmt-datagen
FROM nmt-datagen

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
ADD ./scripts /srv/scripts
ADD ./credentials.json /srv/credentials.json

COPY --from=0 /srv/t2t_data /srv/t2t_data

RUN curl "https://dl.google.com/dl/cloudsdk/channels/rapid/downloads/google-cloud-sdk-207.0.0-linux-x86_64.tar.gz" \
    --output "/srv/gcloud-sdk.tar.gz"
RUN tar xvfz gcloud-sdk.tar.gz
# RUN mv ./google-cloud-sdk /bin/google-cloud-sdk
RUN /srv/google-cloud-sdk/install.sh
ENV PATH="/srv/google-cloud-sdk/bin:${PATH}"


# RUN export CLOUD_SDK_REPO="cloud-sdk-$(lsb_release -c -s)" && \
#     echo "deb http://packages.cloud.google.com/apt $CLOUD_SDK_REPO main" | tee -a /etc/apt/sources.list.d/google-cloud-sdk.list && \
#     curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key add - && \
#     apt-get update -y && apt-get install google-cloud-sdk -y