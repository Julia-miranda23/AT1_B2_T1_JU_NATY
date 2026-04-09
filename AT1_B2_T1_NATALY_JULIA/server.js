const express = require('express');
const server = express();

server.listen(3000);

server.get('/', (req, res) => {
    res.sendFile('./JN/home.html', { root: __dirname });
});

server.get('/servicos', (req, res) => {
    res.sendFile('./JN/JULIA.html', { root: __dirname });
});

server.get('/sobre', (req, res) => {
    res.sendFile('./JN/NATALY.html', { root: __dirname });
});

server.use((req, res) => {
    res.status(404).sendFile('./JN/erro.html', { root: __dirname });
});