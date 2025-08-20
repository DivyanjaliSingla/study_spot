const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const messageRoutes = require('./routes/messages');
const setupSocket = require('./socket'); // ✅ Move all socket logic here

// Other route imports
const classRoutes = require("./routes/classRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const googleMeetRoutes = require("./routes/googleMeetRoutes");
const settingsRoutes = require("./routes/settingRoutes");
const authRoutes = require("./routes/authRoutes");
const notesRoutes = require("./routes/notes");
const Course = require("./models/courseModel");
const Quiz = require("./models/Quiz");
const quizRoutes = require("./routes/quiz");

dotenv.config();
connectDB();

const app = express();
const port = 3000;
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors({ origin: 'http://localhost:5173' }));

// REST API Routes
app.use("/api/feedback", feedbackRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api", googleMeetRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/messages", messageRoutes); // ✅ Add this if not already present
app.use('/api/quiz', require('./routes/quiz'));

app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find(); 
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching courses', error: err });
  }
});


// Socket setup
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] }
});
setupSocket(io); // ✅ Use imported socket logic

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
