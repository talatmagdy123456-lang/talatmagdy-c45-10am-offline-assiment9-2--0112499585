import { Note } from "../models/note.model.js";


// 1️⃣ Create Note
export const createNote = async (req, res) => {

    const note = await Note.create({
        ...req.body,
        userId: req.userId
    });

    res.json({ message: "Created", note });
};


// 2️⃣ Update Note (owner only)
export const updateNote = async (req, res) => {

    const note = await Note.findOneAndUpdate(
        { _id: req.params.noteId, userId: req.userId },
        req.body,
        { new: true }
    );

    res.json({ note });
};


// 3️⃣ Replace Note
export const replaceNote = async (req, res) => {

    const note = await Note.findOneAndReplace(
        { _id: req.params.noteId, userId: req.userId },
        { ...req.body, userId: req.userId },
        { new: true }
    );

    res.json({ note });
};


// 4️⃣ Update all titles
export const updateAllTitles = async (req, res) => {

    await Note.updateMany(
        { userId: req.userId },
        { title: req.body.title }
    );

    res.json({ message: "All titles updated" });
};


// 5️⃣ Delete note
export const deleteNote = async (req, res) => {

    const note = await Note.findOneAndDelete({
        _id: req.params.noteId,
        userId: req.userId
    });

    res.json({ note });
};


// 6️⃣ Pagination + sort
export const paginateNotes = async (req, res) => {

    const { page = 1, limit = 3 } = req.query;

    const notes = await Note.find({ userId: req.userId })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

    res.json({ notes });
};
