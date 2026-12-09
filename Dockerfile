FROM node:22-alpine
WORKDIR /app
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION NODE_ENV=production PORT=3000
COPY server.js .
EXPOSE 3000
USER node
CMD ["node", "server.js"]
