const mongoose = require('mongoose');

const conndb = async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/mydb");
        console.log("Database connected succesfully");
    }catch(error){
        console.error("failed to connect with database");
    }
}

module.exports = conndb;