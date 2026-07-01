FROM node:22-alpine AS deps
RUN npm install -g pnpm@10.5.2
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/shared/package.json ./apps/shared/

RUN pnpm i --frozen-lockfile --ignore-scripts

FROM oven/bun:1.3.14-slim AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/backend/package.json ./apps/backend/package.json
COPY --from=deps /app/apps/shared/package.json ./apps/shared/package.json
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json ./
COPY apps/shared ./apps/shared
COPY apps/backend ./apps/backend

ENV NODE_ENV=production
RUN cd ./apps/backend && bun build:prod

FROM oven/bun:1.3.14-alpine AS init
WORKDIR /app

COPY --from=builder /app/apps/backend/dist/scripts/init.js ./init.js
COPY --from=builder /app/apps/backend/drizzle ./drizzle

CMD ["bun", "init.js"]

FROM oven/bun:1.3.14-alpine AS runner
WORKDIR /app

COPY --from=builder /app/apps/backend/dist/src/index.js ./index.js

ENV PORT=3000
EXPOSE 3000

CMD ["bun", "index.js"]
