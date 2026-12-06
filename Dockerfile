# Bygger en image av Biljettkollen: liten basimage, bara det som behövs och inte som root.

# Steg 1: installera beroenden. Här finns npm och alla byggverktyg.
FROM node:24-alpine AS bygg
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Steg 2: den färdiga imagen. Hit kopieras bara det som behövs för att köra tjänsten.
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=bygg /app/node_modules ./node_modules
COPY package.json app.js server.js ./
USER node
EXPOSE 3000
CMD ["node", "server.js"]
