const express = require("express");
const Feedback = require("../models/Feedback");
const router = express.Router();

router.post("/new", async (req, res) => {
  try {
    const { name, image, rating, comment, date } = req.body;
    const newFeedback = new Feedback({ name, image, rating, comment, date });
    await newFeedback.save();
    res.status(201).json({ success: true, message: "Feedback submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await Feedback.find({});
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Feedback.findByIdAndDelete(id);
    res.json({ success: true, message: "Feedback deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

module.exports = router;
