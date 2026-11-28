FROM node:20-alpine AS build

WORKDIR /app/client

# Copy package manifests first so dependency installation is cached between source changes.
COPY client/package*.json ./
RUN npm ci

COPY client/ ./

ARG VITE_BASE_PATH=/
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
RUN npm run build

FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/client/dist/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
