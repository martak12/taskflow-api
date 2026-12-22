# Week 01 - Network Investigation

## 1. HTTP
HTTP is a protocol that allows clients and servers
to communicate through requests and responses.

## 2. Client
A client sends a request to the server.
Examples: Chrome and Postman.

## 3. Server
A server receives requests, processes them,
and sends responses back to the client.

## 4. Localhost
Localhost refers to the local computer.

## 5. Port
A port identifies a network service.
The TaskFlow server runs on port 3000.

## 6. Routes

- GET / : Returns a welcome message.
- GET /health : Returns the server status.
- Other routes : Returns a 404 response.

## 7. HTTP Status Codes

- 200: Request successful.
- 404: Route not found.

## 8. JSON
JSON is a data format used to exchange
information between clients and servers.

## 9. Fetch Investigation
The fetch script sends a request to a public API
and converts the returned JSON into JavaScript data.

The script successfully retrieved 200 tasks.