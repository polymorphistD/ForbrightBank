# ForbrightBank Onboarding Server

A Node.js/Express proxy server that receives onboarding requests, validates user data, and forwards them to a downstream ingestion service.

## Features

- ✅ Request validation (firstName, lastName, email)
- ✅ Email format validation
- ✅ Structured logging with Pino (file + console)
- ✅ Request ID tracking for debugging
- ✅ Health check endpoint
- ✅ Graceful shutdown handling
- ✅ Error handling and logging
- ✅ Request timeout protection

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with your configuration:
   ```
   PORT=3000
   INGEST_URL=https://your-downstream-service.com/endpoint
   LOG_LEVEL=info
   REQUEST_TIMEOUT_MS=8000
   ```

## Running the Server

```bash
npm start
```

Or directly:
```bash
node server.js
```

The server will start on the port specified in your `.env` file (default: 3000).

## API Endpoints

### POST /onboarding

Receives onboarding data and forwards it to the downstream service.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com"
}
```

**Success Response (201):**
```json
{
  "message": "Onboarding event forwarded",
  "downstreamStatus": 200,
  "downstreamOk": true
}
```

**Error Responses:**
- `400` - Missing or invalid fields
- `502` - Downstream service error

### GET /healthz

Health check endpoint for monitoring and load balancers.

**Response (200):**
```json
{
  "ok": true
}
```

## Logging

All logs are written to:
- Console (stdout)
- `logs/app.log` (file)

Logs are in JSON format (one entry per line) for easy parsing with log analysis tools.

### Viewing Logs

**Windows PowerShell:**
```powershell
Get-Content logs/app.log -Wait -Tail 50
```

**Linux/Mac:**
```bash
tail -f logs/app.log
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `INGEST_URL` | Downstream service URL | `https://httpbin.org/post` |
| `LOG_LEVEL` | Logging level (trace, debug, info, warn, error, fatal) | `info` |
| `REQUEST_TIMEOUT_MS` | Request timeout in milliseconds | `8000` |

## Project Structure

```
ForbrightBank/
├── server.js              # Main server entry point
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (not in git)
├── .gitignore             # Git ignore rules
├── README.md              # This file
├── config/                # Configuration module
│   └── index.js          # Environment config and validation
├── utils/                 # Utility modules
│   ├── logger.js         # Logger setup and initialization
│   └── errorHandlers.js  # Global error handlers and graceful shutdown
├── middleware/            # Express middleware
│   └── requestLogger.js  # Request ID and logging middleware
├── routes/                # API route handlers
│   ├── health.js         # Health check routes
│   └── onboarding.js     # Onboarding routes
├── services/              # Business logic layer
│   └── onboardingService.js  # Onboarding service logic
└── logs/                  # Log files (created at runtime)
    └── app.log
```

## Error Handling

The server handles:
- Uncaught exceptions
- Unhandled promise rejections
- Server listen errors (e.g., port already in use)
- Downstream service failures
- Request timeouts

All errors are logged with full stack traces for debugging.

## Graceful Shutdown

The server handles SIGTERM and SIGINT signals for graceful shutdown:
- Closes active connections
- Stops accepting new requests
- Exits cleanly

## License

ISC

