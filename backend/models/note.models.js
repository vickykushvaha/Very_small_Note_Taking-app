

import mongoose from "mongoose";

const noteSchema=new mongoose.Schema({
    createdBy:{
        type:String,
        required:true,
        trime:true

    },
    title:{
        type:String,
        required:true,
        trime:true
    },
    content:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});



const Note=mongoose.model('Note',noteSchema);

export default Note;


