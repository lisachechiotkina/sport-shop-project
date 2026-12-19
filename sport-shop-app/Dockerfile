FROM node:22-alpine

WORKDIR /sport-shop-app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD npm start
