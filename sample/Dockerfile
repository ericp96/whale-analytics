FROM node:9

WORKDIR /srv
ADD . /srv
ENV NODE_ENV=production

# RUN chmod +x ./setup.sh
# RUN sh ./setup.sh

RUN npm install

EXPOSE 3000
CMD ["node", "--harmony", "./index.js"]
