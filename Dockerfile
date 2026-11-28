FROM node:20-alpine AS build

WORKDIR /app/client

# Copy package manifests first so dependency installation is cached between source changes.
COPY client/package*.json ./
RUN npm ci

COPY client/ ./

ARG VITE_BASE_PATH=/
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
RUN npm run build

FROM nginx:alpine@sha256:7fc0fb4af7bf006aeb31aea88069976060f8f0a0a86b667126742cc17f4e31ae AS runtime

# Apply security fixes published for this Alpine release after the base image was built.
RUN apk update && apk upgrade --no-cache

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/client/dist/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
