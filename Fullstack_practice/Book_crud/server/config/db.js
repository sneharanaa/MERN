const mongoose = require("mongoose");

const conndb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/bookdb");
        console.log("database connected");
    } catch(error){
        console.error("fail to connect");
    }
}

module.exports = conndb;