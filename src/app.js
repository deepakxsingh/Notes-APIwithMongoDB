import express from "express";
import mongoose from "mongoose";
import noteModel from "./models/notes.model.js"

const app = express();
app.use(express.json())

app.post("/notes" , async (req ,res)=>{
    const data =  req.body
   await noteModel.create({
        title : data.title ,
        description : data.description
    })
    res.status(201).json({
        message : "Note created successfully"
    })
})

app.get("/notes", async (req ,res)=>{

    const notes = await noteModel.find()
    res.status(200).json({
        message:"Note fetched successfully",
        notes : notes
    })
})

/*
  ####### to fetch one data from the database and if not found then it will return null

app.get("/notes", async (req ,res)=>{

    const notes = await noteModel.findOne({
        title : "test_title-2"
    })
    res.status(200).json({
        message:"Note fetched successfully",
        notes : notes
    })
})

find => [{} , {}] or []
findone => {} or null

*/

app.delete("/notes/:id" , async (req,res)=>{
    const id = req.params.id ;
    await noteModel.findOneAndDelete({
        _id : id
    })
    res.status(200).json({
        message : "Note deleted successfully"
    })
})

app.patch("/notes/:id" , async (req ,res)=>{
    const id = req.params.id ;

    await noteModel.findOneAndUpdate({
        _id : id
    } , {
        title : req.body.title,
        description : req.body.description
    })
    res.status(200).json({
        message : "Note updated successfully"
    })
})

export default app;