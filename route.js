const http = require('http');
const server = http.createServer((req, res) => {
    if (req.url === '/home') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Home Page!');
    }

    if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('404 - Page not found');
    }
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 
