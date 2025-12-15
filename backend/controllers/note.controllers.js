
import Note from "../models/note.models.js";

export const createNote=async(req,res)=>{
    console.log('note taking controller working');
    

    try{
        const { title , content,createdBy}= req.body;
       
        

        if(!title || !content ||!createdBy){
            return res.status(400).json({message:"all fileds are required"})
        };

      

        const newNote=await Note.create({
            title:title,
            content:content,
           createdBy:createdBy
        })

        await newNote.save();
        return res.status(200).json({message:"note create sucessfull", note:newNote})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
    
}



export const getAllNotes=async (req,res)=>{

    try{
       

        const notes=await Note.find().sort({createdAt:-1});
         if(notes){
            return res.status(200).json({message:"note found",notes});
        }
        if(!notes){
            return res.status(400).json({message:"no any notes avilable here , please create first note"});

        }
       

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}





export const updateNote=async(req,res)=>{
    try{
        const {content,title}=req.body;
        // const {id}=req.params;
        
        const updateNote=await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!updateNote){
            return res.status(200).json({message:"notes not updated"})
        }
        return res.status(200).json(updateNote)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}



export const deleteNote=async(req,res)=>{
    try{
         
        const {id}=req.params;

       
        const deleteNote=await Note.findByIdAndDelete(id);
        if(!deleteNote){
            return res.status(400).json({message:"notes not found"})
        }

        return res.status(200).json({message:"notes deleted sucessfull"})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}