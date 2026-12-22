import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);

    return res.end(
      JSON.stringify({
        message: "Welcome to the  TaskFlow API",
        status: "running"
      })
    );
  }

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);

    return res.end(
      JSON.stringify({
        status: "ok"
      })
    );
  }

  res.writeHead(404);

  return res.end(
    JSON.stringify({
      message: "Route not found"
    })
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:$${PORT}s`);
});