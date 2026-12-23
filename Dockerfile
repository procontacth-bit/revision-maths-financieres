FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY hyperlift.cjs ./
COPY dist/ ./dist/
USER node
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 CMD ["node", "hyperlift.cjs", "--healthcheck"]
CMD ["node", "hyperlift.cjs"]
