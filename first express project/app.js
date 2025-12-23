const express = require('express');
const app = express();
const PORT = 8000;
app.use(express.json());
// connection to db
require('./config/connection')();
app.use('/api/v1/',require('./routes/rout'));
app.listen(PORT,() => {console.log(`success http://localhost:${PORT}`)});