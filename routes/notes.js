
const express = require("express");
const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

// Create note
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content required"
      });
    }

    const result = await getDB().collection("notes").insertOne({
      title,
      content,
      userId: req.user.id,
      createdAt: new Date()
    });

    res.status(201).json({
      message: "Note created successfully",
      id: result.insertedId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get notes
router.get("/", async (req, res) => {
  const notes = await getDB().collection("notes")
    .find({ userId: req.user.id }).toArray();

  res.json(notes);
});

// Update note
router.put("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const result = await getDB().collection("notes").updateOne(
      {
        _id: new ObjectId(req.params.id),
        userId: req.user.id
      },
      { $set: { title: req.body.title, content: req.body.content } }
    );

    res.json({ message: result.matchedCount ? "Note updated" : "Note not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete note
router.delete("/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const result = await getDB().collection("notes").deleteOne({
      _id: new ObjectId(req.params.id),
      userId: req.user.id
    });

    res.json({ message: result.deletedCount ? "Note deleted" : "Note not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
