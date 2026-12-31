const express = require('express');
const cors = require('cors');

const app = express();
const conndb = require('./config/db');
const customerroute = require('./routes/customerroute');

conndb();

app.use(express.json());
app.use(cors());

app.use('/api' , customerroute)

const PORT = 5000
app.listen(PORT , () => {
    console.log(`server run at http://localhost:${PORT}`);
})