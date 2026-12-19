FROM node:26-alpine AS build

WORKDIR /app/client

# Copy package manifests first so dependency installation is cached between source changes.
COPY client/package*.json ./
RUN npm ci

COPY client/ ./

ARG VITE_BASE_PATH=/
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
RUN npm run build

FROM nginx:alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8 AS runtime

# Apply security fixes published for this Alpine release after the base image was built.
RUN apk update && apk upgrade --no-cache

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/client/dist/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
