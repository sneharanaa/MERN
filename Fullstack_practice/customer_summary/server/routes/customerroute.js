const express = require('express');
const custmodel = require('../models/customer');

const router = express.Router();

router.post('/insert' , async (req,res) => {
    try{
        const cust = await custmodel.create(req.body);
        res.json({
            message : "data inserted",
            data : cust
        });
    }catch(error){
        res.status(500).json({
            message : "not inserted"
        });
    }
});

router.get('/display' , async (req,res) => {
    try{
        const cust = await custmodel.find();
        res.json(cust);
    }catch(error){
        res.status(500).json({
            message : "failed to fetch dataj"
        })
    }
});

router.post('/update/:id' , async (req ,res) => {
    try {
        const cust = await custmodel.findByIdAndUpdate(req.params.id , req.body , {new : true});
         if (!cust) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }
        res.json({
            message : "data updated" ,
            data : cust
        });
    }catch(error){
        res.status(500).json({
            message : "failed to update"
        });
    }
});

router.delete('/delete/:id' , async (req,res) => {
    try{
        await custmodel.findByIdAndDelete(req.params.id);
        res.json({
            message : "data deleted"
        });
    }catch(error){
        res.status(500).json({
            message : "failed to delete data"
        });
    }
});

//to calculate bill
router.get('/bill/:id' , async (req,res) => {
    try{
        const cust = await custmodel.findById(req.params.id);
        res.json({
            message : "get data" ,
            data : cust
        });
    }catch(error){
        res.status(500).json({
            message : "failed to get data"
        });
    }
});

//last summary calculation 5th
router.get('/summary' , async (req,res) => {
    try{
        const cust = await custmodel.find();
        res.json(cust);
    }catch(error){
        res.status(500).json({
            message : "failed to get summary data"
        });
    }
})

module.exports = router;
