const express = require('express');
const cors = require('cors');

const conndb = require('./config/db');
const hospitalroute = require('./route/hospitalroute');

conndb();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/hospital' , hospitalroute)

const PORT = 5000
app.listen(PORT ,() => {
    console.log(`server run at http://localhost:${PORT}`);
})