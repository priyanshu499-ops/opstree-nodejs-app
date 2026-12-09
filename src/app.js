const http = require('node:http');
const { Calculator } = require('./calculator');

/**
 * Create the HTTP request handler server without binding a port.
 * @returns {http.Server}
 */
function createApp() {
  const calculator = new Calculator();

  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://localhost');
    res.setHeader('Content-Type', 'application/json');

    if (reqUrl.pathname === '/health') {
      res.writeHead(200);
      res.end(JSON.stringify({ status: 'UP' }));
      return;
    }

    const info = calculator.getAppInfo();
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Welcome to Opstree Node.js Accelerator App',
      status: info.status,
      version: info.version,
      node: process.version
    }));
  });
}

module.exports = { createApp };
