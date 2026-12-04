
const request = require('supertest');
const app = require('../app');

describe('Node.js Application Tests', () => {

    test('GET / should return status 200', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('Homepage should display welcome message', async () => {
        const response = await request(app).get('/');

        expect(response.text).toContain('Welcome to Node.js Project!');
    });

    test('Homepage should display deployment message', async () => {
        const response = await request(app).get('/');

        expect(response.text).toContain('Website Successfully Deployed!');
    });

});
