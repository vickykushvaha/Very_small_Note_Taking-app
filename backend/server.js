import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import createNoteRouter from './routes/note.routes.js'
 import cors from 'cors'
 
const app=express(); 
dotenv.config();
const port=process.env.PORT || 9001;

// most be use
app.use(express.json())
app.use(cors())

////////////////////////////////////////////////
app.use('/api/v1/note',createNoteRouter);



// /////////////////////////////////////////////////////////////
const start=async()=>{
    const connectToDb=await mongoose.connect(process.env.MONGO_URL);
    console.log('connect to dataBase sucessfully');


    app.listen(port,()=>{
        console.log(`app is listen on port ${port}`);
        
    })
    
}
start();

