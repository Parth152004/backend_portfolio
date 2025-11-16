const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const dairyRouts = require('./Routs/dairyRouts');
const userRouts = require('./Routs/userRouts');
const core = require('cors');

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 5000;

app.use(core());
app.use(express.json());
app.use('/dairy', dairyRouts);
app.use('/user', userRouts);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});