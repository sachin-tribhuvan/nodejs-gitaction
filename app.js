
const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to Node.js Project!</h1>
        <h2>GitHub Actions + DockerHub + AWS EC2..,,
        . </h2>
        <h3>Website Successfully Deployed!</h3>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
