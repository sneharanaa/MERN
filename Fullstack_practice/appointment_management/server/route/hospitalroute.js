const express = require('express');
const {usermodel,slotmodel ,appmodel } = require('../models/allschema');

const router = express.Router();

router.post('/userregister' , async (req,res) => {
    try{
        const user = await usermodel.create(req.body);
        res.json({
            message : "user registered",
            data : user
        })
    }catch(error){
        res.status(500).json({
            message : "failed to register"
        })
    }
});

router.post('/userlogin' , async (req,res) => {
    try{
        const user = await usermodel.findOne(req.body);
        res.json({
            message : "user logged in" ,
            data : user
        });
    }catch(error){
        res.status(500).json({
            message : "failed to login"
        });
    }
});

router.post('/addslot' , async (req,res) => {
    try {
        const slot = await slotmodel.create(req.body);
        res.json({
            message : "slot added" ,
            data : slot
        })
    }catch(error) {
        res.status(500).json({
            message : "failed to add slot"
        })
    }
});

router.get('/viewslot' , async (req,res) => {
    try{
        const slot = await slotmodel.find();
        res.json({
            message : "slots get",
            data : slot
        })
    }catch(error){
        res.status(500).json({
            message : "failed to get slots"
        })
    }
});

module.exports = router;