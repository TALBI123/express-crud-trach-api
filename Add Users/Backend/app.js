const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
app.use(express.json());
app.use(cors());
// connection to db
require("./config/connectionDb")();
//routes
const PORT = process.env.PORT;
app.use('/api/v1/',require('./routes/user'));
app.listen(PORT, () => {
  console.log(`listen To the PORT : ${PORT}\nhttp://localhost:${PORT}`);
});