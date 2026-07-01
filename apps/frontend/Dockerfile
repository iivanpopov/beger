FROM node:22-alpine AS deps
RUN npm install -g pnpm@10.5.2
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/shared/package.json ./apps/shared/

RUN pnpm i --frozen-lockfile --ignore-scripts

FROM deps AS builder

COPY tsconfig.json ./
COPY apps/shared ./apps/shared
COPY apps/frontend ./apps/frontend

ENV VITE_PUBLIC_BASE_URL=/api

RUN cd ./apps/frontend && pnpm build

FROM caddy:2-alpine AS runner
WORKDIR /app

COPY --from=builder /app/apps/frontend/dist /usr/share/caddy
COPY apps/frontend/Caddyfile /etc/caddy/Caddyfile

EXPOSE 80
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile"]
