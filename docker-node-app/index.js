const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const query = url.parse(req.url, true).query;

  res.writeHead(200, { 'Content-Type': 'text/html' });

  if (query.a && query.b) {
    const a = parseFloat(query.a);
    const b = parseFloat(query.b);

    if (!isNaN(a) && !isNaN(b)) {
      const sum = a + b;
      res.end(`<h1>Sum of ${a} + ${b} = ${sum}</h1>`);
    } else {
      res.end(`<h1>Please enter valid numbers.</h1>`);
    }
  } else {
    res.end(`
      <h2>Add Two Numbers</h2>
      <form method="GET">
        <input type="number" name="a" placeholder="Enter first number" required />
        <input type="number" name="b" placeholder="Enter second number" required />
        <button type="submit">Add</button>
      </form>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
