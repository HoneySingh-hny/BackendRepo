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
    const notes=await noteModel.find()// find always returns an arry
    // also has a findOne({ title:"title of the note to be searched"}) 
    // returs an object
    //  if not in the data base then return null
    // find can also search for a note but if note found it returs an empty arry
    //find always retur an arry 
    res.status(200).json({
        message:"notes feyched successfully",
        note:notes
    })
})

app.delete("/note/:id",async (req, res )=>{
    const id = req.params.id
    await noteModel.findOneAndDelete({
         _id:id    
    })
    res.status(200).json({
        message:"Note deleated successfully"
    })

})
app.patch("/note/:id",async(req, res)=>{
    const id =req.params.id
    const description = req.body.description
    await noteModel.findOneAndUpdate({_id:id},{description:description})
    res.status(200).json({
        message: "note updated sucessfully"
    })
})
module.exports= app
