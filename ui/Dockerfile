FROM node:9

WORKDIR /srv

ADD src ./src
ADD .babelrc ./.babelrc
ADD package*.json ./
ADD webpack.*.js ./

ENV NODE_ENV=development

RUN npm i

#EXPOSE 3000

CMD ["npm", "start"]
