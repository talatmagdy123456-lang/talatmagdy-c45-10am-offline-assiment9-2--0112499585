import express from "express";
import {
    createNote,
    updateNote,
    replaceNote,
    updateAllTitles,
    deleteNote,
    paginateNotes
} from "../controllers/note.controller.js";

import { auth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", auth, createNote);
router.patch("/:noteId", auth, updateNote);
router.put("/replace/:noteId", auth, replaceNote);
router.patch("/all", auth, updateAllTitles);
router.delete("/:noteId", auth, deleteNote);
router.get("/paginate-sort", auth, paginateNotes);

export default router;  
