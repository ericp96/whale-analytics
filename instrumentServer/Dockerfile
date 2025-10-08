FROM node:9

WORKDIR /srv

ADD . /srv/src

COPY package.json /srv/package.json

# RUN apk add --update openssl
# RUN wget -O /srv/browscap.ini https://browscap.org/stream?q=BrowsCapINI

RUN npm install

EXPOSE 3000

CMD ["npm", "run", "start"]