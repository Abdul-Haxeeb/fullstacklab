# Build the React frontend and NestJS backend in one reproducible image.
FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run build

# Keep development dependencies out of the runtime image.
FROM node:22-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/backend/dist ./backend/dist
COPY --from=build /app/backend/database.sql ./backend/database.sql

EXPOSE 3000
CMD ["node", "backend/dist/main.js"]
