const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/home') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Home Page!');
    }

    if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('About Page!');
    }

    // Thêm route cho 404
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Page not found');
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Route Server is running on http://localhost:${PORT}`);
});