const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const dir = fs.realpathSync.native(__dirname);
http.createServer((request, response) => {
  const file = path.join(dir, path.normalize(decodeURIComponent(new URL(request.url, "http://app").pathname)));
  if (!file.startsWith(dir + path.sep) || !file.endsWith(".html") || !fs.existsSync(file)) { response.writeHead(file === path.join(dir, path.sep) ? 200 : 404); response.end(); return; }
  response.writeHead(200, { "content-type": "text/html" }); response.end(fs.readFileSync(file));
}).listen(47363, "127.0.0.1");
