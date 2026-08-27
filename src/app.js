//server ko create karna
const express =require("express")
const { log } = require("node:console")


const app =express()
app.use (express.json())

const notes =[]
app.post("/notes",(req,res)=>{
    console.log(req.body);
    notes.push(req.body)
    res.status(201).json({
        message:"note created sucessfully"
    })
    
})


app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"notes fetched successfully",
        notes:notes
    })

})


app.delete("/notes/:index",(req ,res)=>{
   const index= req.params.index
   delete notes[index]
   res.status(200).json({
    message:"note deleted successfully"
   })

})


app.patch("/notes/:index",(req,res)=>{

    const index =req.params.index
    const discription =req.body.discription
    notes[index].discription=discription
    res.status(200).json({
        message:"note updated successfully"
    })
})

module.exports=app