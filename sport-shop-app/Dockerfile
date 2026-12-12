FROM node:18.18-alpine

WORKDIR /sport-shop-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start