const express = require('express');
const router = express.Router();
const Memo = require('../models/Memo');

// Create
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const memo = new Memo({ title, content });
    await memo.save();
    res.status(201).json(memo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  try {
    const memos = await Memo.find().sort({ createdAt: -1 });
    res.json(memos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update (toggle pinned or edit)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const memo = await Memo.findByIdAndUpdate(id, updates, { new: true });
    if(!memo) return res.status(404).json({ error: 'Memo not found' });
    res.json(memo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const memo = await Memo.findByIdAndDelete(id);
    if(!memo) return res.status(404).json({ error: 'Memo not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
