const mongoose = require('mongoose');

const userschema = new mongoose.Schema({
    name : String ,
    email : String ,
    password : String ,
    role : String
});

const slotschema = new mongoose.Schema({
    did : String , 
    date : String , 
    time : String , 
    status : {
        type : String ,
        enum : ["available" , "booked" , "completed" , "cancelled"]
    }
});

const apposchema = new mongoose.Schema({
    pid : String ,
    did : String , 
    slotid : String ,
    illness : String , 
    date : String ,
    time : String
})

const appmodel = mongoose.model('appointment' , apposchema);
const slotmodel = mongoose.model('slot' , slotschema);
const usermodel = mongoose.model('user' , userschema);

module.exports = {appmodel , slotmodel , usermodel};