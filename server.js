const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify({
    ujumbe: "SIMBA AI SERVER IPO HAI!"
  }));
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("SIMBA AI imeanza kwenye port " + PORT);
});
