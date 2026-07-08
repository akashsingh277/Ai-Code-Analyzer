require('dotenv').config();

const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors');
const app = express();

app.use(cors())

// Parse JSON FIRST
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World');
});

// Then register routes
app.use('/ai', aiRoutes);

module.exports = app;