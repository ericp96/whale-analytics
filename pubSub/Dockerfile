FROM node:9

WORKDIR /srv

ADD . /srv/src
COPY package.json /srv/package.json

RUN npm install

EXPOSE 3000

CMD ["node", "--harmony", "src/index.js"]