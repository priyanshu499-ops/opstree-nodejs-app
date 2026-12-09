# Opstree Node.js Accelerator Application

A lightweight Node.js 20 HTTP application configured for the **Trinetra Jenkins CI/CD Pipeline**.

## Features
- **Node.js 20 HTTP API** with `/health` and `/` JSON endpoints
- **Vitest** automated test suite with V8 coverage (`text`, `lcov`, `html`) and JUnit XML reporting
- **Dockerfile** based on `node:20-alpine` running as non-root `node` user

## Local Commands
```bash
npm install
npm run build
npm test
npm start
```
