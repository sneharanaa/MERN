const express = require("express");
const cors = require("cors");

const conndb = require("./config/db");
const bookroute = require("./routes/bookroute");

const app = express();
const PORT = 5000;

conndb();

app.use(cors());
app.use(express.json());

app.get("/" , async () =>  {
    console.log("testing route");
})

app.use("/book" , bookroute);

app.listen(PORT , async () => {
    console.log(`server running at http://localhost:${PORT}`)
})
