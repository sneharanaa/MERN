const mongoose = require('mongoose');

const custschema = mongoose.Schema({
    name : {
        type : String ,
        required : true
    } , 
    city : {
        type : String ,
        required : true
    } ,
    connectionType : {
        type : String ,
        required : true
    } ,
    units : {
        type : Number ,
        required : true
    } ,
    previousUnit : {
        type : Number ,
        required : true
    },
    fixedCharge : {
        type : Number ,
        required : true
    }

});

module.exports = mongoose.model('customer' , custschema);