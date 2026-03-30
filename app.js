const express = require('express');
const studentRouters = require('./routes/studentRoutes');
const app = express();

app.use(express.json());
app.use('/students', studentRouters);

module.exports = app;