const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// GET all notes for a user
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.query.userId });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// In your Express backend (notes.controller.js or routes/notes.js)
router.get('/notes', async (req, res) => {
    const { userId } = req.query;
    try {
      const notes = await Note.find({ userId }); // filter by userId
      res.json(notes);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch notes' });
    }
  });
  
// POST a new note
router.post('/', async (req, res) => {
  try {
    const newNote = new Note(req.body);
    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a note
router.delete('/:id', async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH (update) a note
router.patch('/:id', async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;