# TaskFlow API

A REST API foundation built with raw Node.js to explore HTTP communication, server-side JavaScript, and API development.

## Features

- HTTP server using Node.js built-in `http` module
- Welcome endpoint
- Health check endpoint
- JSON responses and 404 error handling
- Fetch data from a public JSON API

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- HTTP
- Postman

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── evidence/
│       │   ├── 01-welcome-route.png
│       │   ├── 02-health-route.png
│       │   └── 03-404-route.png
│       ├── fetch-todos.js
│       └── week1-network.md
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

**Prerequisites:** Node.js and npm.

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd taskflow-api
```

Start the development server:

```bash
npm run dev
```

Start the server normally:

```bash
npm start
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Welcome message | 200 |
| GET | `/health` | Server health check | 200 |
| GET | Any other path | Route not found | 404 |

## Fetch Lab

Run the public API request script:

```bash
node week1/labs/fetch-todos.js
```

## Testing

Endpoints were tested using Postman. Request and response screenshots are available in the `evidence/` directory.

## Environment

| Tool | Version |
|---|---|
| Node.js | v26.15.0 |
| npm | 11.21.3 |
| Git | 2.56.0 |

**Project Status:** Week 01 — Foundation