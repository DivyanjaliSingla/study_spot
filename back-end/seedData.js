
const mongoose = require('mongoose');
const dotenv = require("dotenv");
const DB_URL = process.env.DB_URL || "mongodb://localhost:27017/edu-platform"; 
const Course = require('./models/courseModel'); 
dotenv.config();
const courseData = [
  {
    title: "React Basics",
    description: "Learn the fundamentals of React.",
    imageUrl: "https://www.altoseduhub.com/media/img/courses/Benefits-of-ReactJS.jpg",
    videos: [
      { title: "Intro to React", videoUrl: "http://example.com/videos/react-intro.mp4" },
      { title: "JSX and Components", videoUrl: "http://example.com/videos/react-jsx.mp4" },
      { title: "JSX and Components", videoUrl: "http://example.com/videos/react-jsx.mp4" }
    ]
  },
  {
    title: "Node.js Masterclass",
    description: "Become a Node.js expert.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-FzxPVzuUHXcni94SIQiwLNJksB6_HNoPgA&s",
    videos: [
      { title: "Node Basics", videoUrl: "http://example.com/videos/node-basics.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" }
    ]
  },
  {
    title: "MongoDB",
    description: "What is MongoDB?",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3TqStfKDtmGzs404YG7_j5xSMReY1kSmVeg&s",
    videos: [
      { title: "MongoDB basics", videoUrl: "http://example.com/videos/node-basics.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" }
    ]
  },
  {
    title: "Full Stack",
    description: "Full Stack Web development",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ftgptPpHpBFCA3xycRX_oeOrJPrN9GhOLQ&s",
    videos: [
      { title: "Web development", videoUrl: "http://example.com/videos/node-basics.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" }
    ]
  },
  {
    title: "Online Marketing",
    description: "What is marketing",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnj7L6BlfMzhjzg9szk7WYT2fZ_8e8UWX-hw&s",
    videos: [
      { title: "Marketing", videoUrl: "http://example.com/videos/node-basics.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" }
    ]
  },
  {
    title: "C++ Tutorials",
    description: "C++ full course",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9OU7TwIPJH9ar5VtbKKmKQ3K82_hzN3jzXA&s",
    videos: [
      { title: "C++", videoUrl: "http://example.com/videos/node-basics.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" },
      { title: "Express Framework", videoUrl: "http://example.com/videos/express.mp4" }
    ]
  }
];

mongoose.connect(DB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    Course.insertMany(courseData)
      .then(() => {
        console.log('Data inserted successfully');
        mongoose.disconnect();
      })
      .catch((err) => {
        console.error('Error inserting data:', err);
        mongoose.disconnect();
      });
  })
  .catch((err) => {
    console.log('Error connecting to MongoDB:', err);
  });