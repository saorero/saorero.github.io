# syntax=docker/dockerfile:1.7
# ---- Stage 1: build the static site -------------------------------------------
FROM node:26-alpine3.24@sha256:dd6f241b9c59c6b93629e3b597f4581a834bce342b9834a68cd6cb264abe113f AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG SITE_URL=https://saorero.github.io
ARG PUBLIC_WEB3FORMS_KEY=
ENV SITE_URL=$SITE_URL PUBLIC_WEB3FORMS_KEY=$PUBLIC_WEB3FORMS_KEY
RUN npm run build

# ---- Stage 2: serve it with nginx, as a non-root user ---------------------------
# Official image (rebuilt promptly for security fixes), plus any newer Alpine patches.
FROM nginx:1.30.9-alpine3.24@sha256:83cc137be6094da4a311e2882a048eb15d463ff06250f4c05dd611d27468bdce
LABEL org.opencontainers.image.title="shidmer-portfolio" \
      org.opencontainers.image.description="Personal portfolio of Shidmer Akeyo, platform engineer" \
      org.opencontainers.image.source="https://github.com/saorero/saorero.github.io" \
      org.opencontainers.image.licenses="MIT"
RUN apk upgrade --no-cache \
 && sed -i -e '/^user /d' -e 's#^pid .*#pid /tmp/nginx.pid;#' /etc/nginx/nginx.conf \
 && rm -rf /usr/share/nginx/html/*
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html
USER 101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
