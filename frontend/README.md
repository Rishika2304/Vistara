# Vistara Frontend

Frontend for **Vistara: AI Career Prep Assistant (Resume Analyzer & Mock Interview Platform)** — GLA University Final Year Project.

## Quick Start

1. Open this folder in VS Code.
2. Open the integrated terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Connecting to Spring Boot + MySQL Backend

In `.env`:
- `VITE_USE_MOCK=true` uses realistic local demo data so every feature works standalone.
- Switch to `VITE_USE_MOCK=false` and set `VITE_API_BASE_URL=http://localhost:8080/api` once the Spring Boot REST endpoints are running.
