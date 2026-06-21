const http = require("http");

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = "localhost";

/**
 * Creates an HTTP server that responds with JSON.
 */
function createServer(options = {}) {
  const port = options.port || DEFAULT_PORT;
  const host = options.host || DEFAULT_HOST;

  const routes = {};

  const server = http.createServer((req, res) => {
    const handler = routes[`${req.method} ${req.url}`];
    if (handler) {
      handler(req, res);
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not Found" }));
    }
  });

  return {
    server,
    port,
    host,

    addRoute(method, path, handler) {
      routes[`${method.toUpperCase()} ${path}`] = handler;
      return this;
    },

    start(callback) {
      return server.listen(port, host, callback);
    },

    stop(callback) {
      return server.close(callback);
    },
  };
}

/**
 * Sends a JSON response with the given status code.
 */
function jsonResponse(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

/**
 * Parses the JSON body of an incoming request.
 */
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(body.length > 0 ? JSON.parse(body) : {});
      } catch (err) {
        reject(new SyntaxError("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

module.exports = { createServer, jsonResponse, parseBody, DEFAULT_PORT, DEFAULT_HOST };
