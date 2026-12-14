const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (_req, res) => {
    res.status(200).json({ message: 'OK' });
});

app.get('/', (_req, res) => {
    res.status(200).json({ 
        service: "api-demo",
        message: 'Microserver DEMO',
    });
});

app.listen(port, () => {
    console.log(`Server API Demo is running on port ${port}`);
});