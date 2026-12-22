# Базовый образ: Node.js 20 на маленьком Alpine Linux
FROM node:20-alpine
WORKDIR /app

# Сначала только описание зависимостей — этот слой кэшируется
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Потом код: он меняется чаще, кэш зависимостей сохраняется
COPY src ./src

ENV NODE_ENV=production PORT=3000
EXPOSE 3000

# Запуск не от root: пользователь node уже есть в образе
USER node

HEALTHCHECK --interval=15s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "src/server.js"]
