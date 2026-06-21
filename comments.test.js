const http = require("http");
const { createServer, jsonResponse, parseBody, DEFAULT_PORT, DEFAULT_HOST } = require("./comments");

describe("createServer", () => {
  let app;

  afterEach((done) => {
    if (app && app.server.listening) {
      app.stop(done);
    } else {
      done();
    }
  });

  it("uses default port and host when no options provided", () => {
    app = createServer();
    expect(app.port).toBe(DEFAULT_PORT);
    expect(app.host).toBe(DEFAULT_HOST);
  });

  it("accepts custom port and host", () => {
    app = createServer({ port: 4000, host: "0.0.0.0" });
    expect(app.port).toBe(4000);
    expect(app.host).toBe("0.0.0.0");
  });

  it("starts and responds to registered routes", (done) => {
    app = createServer({ port: 0 });
    app.addRoute("GET", "/hello", (req, res) => {
      jsonResponse(res, 200, { message: "hello" });
    });

    app.server.listen(0, "127.0.0.1", () => {
      const { port } = app.server.address();
      http.get(`http://127.0.0.1:${port}/hello`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(res.statusCode).toBe(200);
          expect(JSON.parse(body)).toEqual({ message: "hello" });
          done();
        });
      });
    });
  });

  it("returns 404 for unregistered routes", (done) => {
    app = createServer({ port: 0 });
    app.server.listen(0, "127.0.0.1", () => {
      const { port } = app.server.address();
      http.get(`http://127.0.0.1:${port}/nonexistent`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(res.statusCode).toBe(404);
          expect(JSON.parse(body)).toEqual({ error: "Not Found" });
          done();
        });
      });
    });
  });

  it("addRoute returns the app for chaining", () => {
    app = createServer();
    const result = app.addRoute("GET", "/a", () => {});
    expect(result).toBe(app);
  });

  it("start method binds to the configured port and host", (done) => {
    app = createServer({ port: 0, host: "127.0.0.1" });
    app.addRoute("GET", "/ping", (req, res) => {
      jsonResponse(res, 200, { pong: true });
    });

    app.start(() => {
      const { port } = app.server.address();
      http.get(`http://127.0.0.1:${port}/ping`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(JSON.parse(body)).toEqual({ pong: true });
          done();
        });
      });
    });
  });
});

describe("jsonResponse", () => {
  it("writes JSON with the correct status code and content type", (done) => {
    const server = http.createServer((req, res) => {
      jsonResponse(res, 201, { created: true });
    });

    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      http.get(`http://127.0.0.1:${port}/`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(res.statusCode).toBe(201);
          expect(res.headers["content-type"]).toBe("application/json");
          expect(JSON.parse(body)).toEqual({ created: true });
          server.close(done);
        });
      });
    });
  });
});

describe("parseBody", () => {
  let server;

  afterEach((done) => {
    if (server && server.listening) {
      server.close(done);
    } else {
      done();
    }
  });

  it("parses a valid JSON body", (done) => {
    server = http.createServer(async (req, res) => {
      const data = await parseBody(req);
      jsonResponse(res, 200, data);
    });

    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      const payload = JSON.stringify({ key: "value" });
      const options = {
        hostname: "127.0.0.1",
        port,
        path: "/",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      };

      const req = http.request(options, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(JSON.parse(body)).toEqual({ key: "value" });
          done();
        });
      });
      req.write(payload);
      req.end();
    });
  });

  it("returns empty object for empty body", (done) => {
    server = http.createServer(async (req, res) => {
      const data = await parseBody(req);
      jsonResponse(res, 200, data);
    });

    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      http.get(`http://127.0.0.1:${port}/`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(JSON.parse(body)).toEqual({});
          done();
        });
      });
    });
  });

  it("rejects with SyntaxError for invalid JSON", (done) => {
    server = http.createServer(async (req, res) => {
      try {
        await parseBody(req);
        jsonResponse(res, 200, { ok: true });
      } catch (err) {
        jsonResponse(res, 400, { error: err.message });
      }
    });

    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      const options = {
        hostname: "127.0.0.1",
        port,
        path: "/",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": 11,
        },
      };

      const req = http.request(options, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          expect(res.statusCode).toBe(400);
          expect(JSON.parse(body).error).toBe("Invalid JSON body");
          done();
        });
      });
      req.write("not-valid{}");
      req.end();
    });
  });
});

describe("constants", () => {
  it("exports DEFAULT_PORT as 3000", () => {
    expect(DEFAULT_PORT).toBe(3000);
  });

  it("exports DEFAULT_HOST as localhost", () => {
    expect(DEFAULT_HOST).toBe("localhost");
  });
});
