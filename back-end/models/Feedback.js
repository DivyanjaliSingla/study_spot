const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  name: String,
  image: {
    type: String,
    default:
      "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp",
    set: (v) =>
      v === ""
        ? "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp"
        : v,
  },
  rating: Number,
  comment: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

const Feedback = mongoose.model("Feedback", commentSchema);

module.exports = Feedback;
