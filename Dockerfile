FROM node:26-bookworm-slim AS builder

WORKDIR /repo

COPY package.json ./

RUN npm install -g "$(node -p "require('./package.json').packageManager.split('+')[0]")"

COPY . .

RUN pnpm install --frozen-lockfile

FROM builder AS backend-build

RUN pnpm exec turbo run build --filter=@repo/backend

RUN pnpm --filter @repo/backend deploy --prod /deploy/backend

FROM node:26-bookworm-slim AS backend

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

COPY --from=backend-build --chown=node:node /deploy/backend/ ./

USER node

EXPOSE 4000

CMD ["node", "dist/server.js"]

FROM builder AS frontend-build

ARG NEXT_PUBLIC_APP_NAME="Customer Website"

ENV NEXT_PUBLIC_APP_NAME=$NEXT_PUBLIC_APP_NAME

RUN pnpm exec turbo run build --filter=@repo/frontend

FROM node:24-bookworm-slim AS frontend

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=frontend-build --chown=node:node /repo/apps/frontend/.next/standalone/ ./

COPY --from=frontend-build --chown=node:node /repo/apps/frontend/.next/static/ ./apps/frontend/.next/static/

USER node

EXPOSE 3000

CMD ["node", "apps/frontend/server.js"]
