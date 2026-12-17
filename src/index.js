const express = require('express');

function createApp() {
    const app = express();

    app.get('/health', (_req, res) => {
        res.status(200).json({ message: 'OK' });
    });

    app.get('/', (_req, res) => {
        res.status(200).json({
            service: "api-demo",
            message: 'Microserver DEMO',
        });
    });

    return app;
}

if (require.main === module) {
    const port = process.env.PORT || 3000;
    const app = createApp();

    app.listen(port, () => {
        console.log(`Server API Demo is running on port ${port}`);
    });
}

module.exports = { createApp };
