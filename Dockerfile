# syntax=docker/dockerfile:1
# secops-panel: Static demo SecOps dashboard for AI startups (demo data only).
# Served by unprivileged nginx on port 8080 with a strict CSP. Base image
# pinned by digest; Dependabot keeps the pin current.
#   docker build --target test .        check the nginx config
#   docker build -t secops-panel .
#   docker run --rm -p 8080:8080 secops-panel   ->  http://localhost:8080
FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e AS runtime
LABEL org.opencontainers.image.title="secops-panel" \
      org.opencontainers.image.description="Static demo SecOps dashboard for AI startups (demo data only)" \
      org.opencontainers.image.source="https://github.com/criptografia-app/secops-panel" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.vendor="CRIPTOGRAFIA"
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html app.js styles.css /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
EXPOSE 8080

FROM runtime AS test
RUN nginx -t
