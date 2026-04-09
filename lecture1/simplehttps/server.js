const http = require('http');

//create the server
const server = http.createServer((req,res) => {
    if (req.url === '/'){
        res.statusCode = 200;
        res.setHeader('Content-Type','text/plain');
        res.end('Welcome to the Home Page!');
    } else if (req.url === '/about') {
        res.statusCode = 200;
        res.setHeader('Content-Type','text/plain');
        res.end('This is the About Page!');
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type','text/plain');
        res.end('404 Not Found');
    }
});

//set the server to listen on port 3000
server.listen(3000,'127.0.0.1', () => {
    console.log('Server is running at http://127.0.0.1:3000/');
}   
);