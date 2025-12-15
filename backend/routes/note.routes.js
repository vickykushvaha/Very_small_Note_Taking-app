import { Router } from "express"
import { createNote, deleteNote, getAllNotes, updateNote } from "../controllers/note.controllers.js";



const router=Router();

router.post('/create_note',createNote);
router.get('/all_note',getAllNotes);
router.put('/update_note/:id',updateNote);
router.delete('/delete_note/:id',deleteNote)

export default router;

