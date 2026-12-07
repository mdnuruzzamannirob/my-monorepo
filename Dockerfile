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
