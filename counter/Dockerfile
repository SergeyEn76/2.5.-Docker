FROM node:22.18-alpine

WORKDIR /app

ARG NODE_ENV=production
COPY ./package*.json .
RUN npm install
COPY ./app .

CMD ["npm", "run", "start"]