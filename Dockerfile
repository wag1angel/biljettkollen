# Bygger en image av Biljettkollen.
FROM node:18
WORKDIR /app
COPY . .
RUN npm ci --omit=dev
EXPOSE 3000
CMD ["node", "server.js"]
