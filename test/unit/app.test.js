const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createApp } = require('../../src/index');

function request(server, path) {
    const { port } = server.address();

    return new Promise((resolve, reject) => {
        const req = http.get({ hostname: '127.0.0.1', port, path }, (res) => {
            const chunks = [];
            res.on('data', (chunk) => chunks.push(chunk));
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    body: JSON.parse(Buffer.concat(chunks).toString('utf8')),
                });
            });
        });
        req.on('error', reject);
    });
}

describe('api-demo', () => {
    let server;

    before(async () => {
        server = createApp().listen(0, '127.0.0.1');
        await new Promise((resolve) => server.once('listening', resolve));
    });

    after(async () => {
        await new Promise((resolve, reject) => {
            server.close((error) => (error ? reject(error) : resolve()));
        });
    });

    it('GET /health responde 200 y OK', async () => {
        const response = await request(server, '/health');

        assert.equal(response.status, 200);
        assert.deepEqual(response.body, { message: 'OK' });
    });

    it('GET / responde 200 con la identidad del servicio', async () => {
        const response = await request(server, '/');

        assert.equal(response.status, 200);
        assert.deepEqual(response.body, {
            service: 'api-demo',
            message: 'Microserver DEMO',
        });
    });
});
