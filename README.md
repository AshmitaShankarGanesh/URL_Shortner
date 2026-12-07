# Shortlet URL shortener

A React and Vite frontend for the existing Spring Boot URL shortener. The backend remains unchanged.

## Requirements

- Node.js 20.19+ or 22.12+
- Java 17+
- MySQL with the `url_shortner` database
- The Spring Boot backend running at `http://localhost:6060`

## Run locally

1. Set the database password as an environment variable in the same PowerShell window you will use to start the backend:

   ```powershell
   $env:DB_PASSWORD = "your-local-database-password"
   ```

   The password is read from the environment and should not be committed to Git.
2. Start the Spring Boot application on port `6060`:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

3. In a separate PowerShell window, from this project directory, install frontend dependencies:

   ```sh
   npm install
   ```

4. Start the frontend:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Vite proxies frontend API requests to `http://localhost:6060`; no backend CORS changes are needed. URL creation sends the original URL as a raw `text/plain` request body to `POST /short`. Short links are opened directly in a new browser tab so the backend can issue its redirect.

## Build

```sh
npm run build
```

Recent URLs are stored in this browser's local storage. This history is specific to the browser and device and is not database-wide analytics.
