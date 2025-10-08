FROM node:10

WORKDIR /srv

ADD . /srv

RUN npm install

EXPOSE 3001

# CMD ["node", "--harmony", "--inspect=0.0.0.0:9229", "src/index.js"]
CMD ["node", "--harmony", "src/index.js"]