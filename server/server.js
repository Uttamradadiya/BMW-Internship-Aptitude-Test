const express = require('express');
const cors = require('cors');
const routes = require('./routes/dataRoutes');
require('dotenv').config();
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASS:", process.env.DB_PASS === '' ? '[empty]' : process.env.DB_PASS);


const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/data', routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));