# FROM alpine
FROM node:22.0.0-alpine as node
WORKDIR /app
COPY . .
# Install Angular CLI globally
RUN yarn global add @angular/cli

# Install dependencies using Yarn
RUN yarn install

# Build the Angular app
RUN ng build

FROM nginx:stable-alpine3.17
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=node /app/dist/asdcs-angular /usr/share/nginx/html
