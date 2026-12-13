const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = 8080;

const routes = {
    '/':{file:'index.html',statusCode: 200},
    '/about':{file:'about.html',statusCode: 200},
    '/contact':{file:'contact-me.html',statusCode: 200}
}

const notFoundRoute = {file: '404.html',statusCode:404};

const server = http.createServer((req,res) => {

    const cleanurl = (req.url || '/').split('?')[0];
    const target = routes[cleanurl] || notFoundRoute;
    const filePath = path.join(__dirname,target.file);

    fs.readFile(filePath,(err,content) => {

        if(err){
            res.writeHead(500,{'Content-Type': 'text/plain; charset=utf-8'});
            res.end('Internal Server Error');
            return;
        }

        res.writeHead(target.statusCode,{'Content-Type': 'text/html; charset=utf-8'});
        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})