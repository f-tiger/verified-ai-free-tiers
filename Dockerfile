FROM node:22-alpine
WORKDIR /app
COPY package.json server.json limits.json mcp-stdio.mjs ./
ENV NODE_ENV=production
ENTRYPOINT ["node", "mcp-stdio.mjs"]
