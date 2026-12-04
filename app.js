
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to Node.js Project!</h1>
        <h2>GitHub Actions + DockerHub + AWS EC2 + testing + eslint.</h2>
        <h3>Website Successfully Deployed!</h3>
    `);
});

module.exports = app;
