const express=require("express");
const noteModel = require("./models/nodes.models.js")


const app= express();
app.use(express.json())

app.post("/note", async(req,res)=>{
    const data =req.body//   {title:"", description:""}
    await noteModel.create({
        title:data.title,
        description:data.description
    })
    res.status(201).json({
        message:"note created"
    })
})


app.get("/note",async(req, res)=>{
    
})
module.exports= app
