const express = require("express");
const bookmodel = require("../model/book");
const router = express.Router();

//insert
router.post("/insert" , async (req,res) => {
    try {
        const book = await bookmodel.create(req.body);
        res.json({
            message:"book inserted",
            data : book
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
});

//update
router.post("/update/:id" , async (req,res) => {
    try{
        const book = await bookmodel.findByIdAndUpdate(req.params.id , req.body , {new : true});
        res.json({
            message : "updated",
            data : book
        })
    }catch(error){
        res.status(500).json({
            message : error.message
        });
    }
})

//delete
router.delete("/delete/:id" , async (req , res) => {
    try {
        await bookmodel.findByIdAndDelete(req.params.id);
        res.json({
            message : "deleted"
        })
    }catch(error){
        mesage : error.message
    }
})

//display
router.get("/display" , async (req,res) => {
    try {
        const book = await bookmodel.find();
        res.json(book);
    }catch(error){
        res.status(500).json({
            message : error.message
        });
    }
})

module.exports = router;
