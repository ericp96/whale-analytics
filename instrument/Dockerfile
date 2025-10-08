FROM node:10-alpine

WORKDIR /srv

ADD ./src /srv/src
ADD package.json /srv/package.json
ADD webpack.* /srv/
ADD .babelrc /srv/.babelrc

# RUN apk update
# RUN apk add yarn

# RUN yarn

EXPOSE 3000

# CMD ["npm", "run", "start"]
ENTRYPOINT ["npx", "webpack-dev-server", "--open", "--config webpack.dev.js"]
