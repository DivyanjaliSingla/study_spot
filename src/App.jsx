import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

import Layout from "./Components/Layout";
import Home from "./Components/Pages/Home";
import About1 from "./Components/Routes/About1";
import Courses1 from "./Components/Routes/Courses1";
import Team1 from "./Components/Routes/Team1";
import Testimonial1 from "./Components/Routes/Testimonial1";
import Contact1 from "./Components/Routes/Contact1";
import ErrorPage from "./Components/Pages/ErrorPage";
import Test from "./Components/Pages/Test";
import JavaQuiz from "./Components/Quiz/JavaQuiz";
import FullstackQuiz from "./Components/Quiz/FullstackQuiz";
import JavascriptQuiz from "./Components/Quiz/JavascriptQuiz";
import ReactQuiz from "./Components/Quiz/ReactQuiz";
import Profile from "./Components/Pages/Profile";
import FeedbackAll from "./Components/Pages/FeedbackAll";
import OnlineClassesPage from "./Components/Pages/OnlineClassesPage";
import VideoChatRoom from "./Components/Pages/VideoChatRoom";
import FocusModePage from "./Components/FocusModePage";
import SettingsPage from "./Components/SettingsPage";
import ShowBook from "./Components/Ebook/ShowBook";
import BotpressChatbot from "./Components/Ebook/BotpressChatbot";
import CourseList from "./Components/Course/CourseList";
import CourseDetails from "./Components/Course/CourseDetails";
import Login from "./Components/Login";
import Signup from "./Components/Signup"; // ✅ Use this signup component
import NotesPanel from "./Components/NotesPanel"; // ✅ Import NotesPanel component
import ChatBox from "./Components/ChatBox"; // ✅ Import ChatBox component
import UploadQuiz from "./Components/Pages/UploadQuiz"; // ✅ Import UploadQuiz component
function App() {
  const { loginWithRedirect } = useAuth0();

  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/courses')
      .then(response => response.json())
      .then(data => setCourses(data))
      .catch(error => console.error('Error fetching courses:', error));
  }, []);

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="focus" element={<FocusModePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="about" element={<About1 />} />
            <Route path="courses" element={<Courses1 />} />
            <Route path="team" element={<Team1 />} />
            <Route path="testimonial" element={<Testimonial1 />} />
            <Route path="contact" element={<Contact1 />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} /> 
            <Route path="profile" element={<Profile />} />
            <Route path="test" element={<Test />} />
            <Route path="test/java" element={<JavaQuiz />} />
            <Route path="test/fullstack" element={<FullstackQuiz />} />
            <Route path="test/javascript" element={<JavascriptQuiz />} />
            <Route path="test/react" element={<ReactQuiz />} />
            <Route path="library" element={<ShowBook />} />
            <Route path="feedback" element={<FeedbackAll />} />
            <Route path="online-classes" element={<OnlineClassesPage />} />
            <Route path="generate-quiz" element={<UploadQuiz />} />
            <Route path="meeting/:room" element={<VideoChatRoom />} />
            <Route
  path="chat"
  element={
    <ChatBox
      currentUser={{ _id: "user1id", name: "Student" }}
      targetUser={{ _id: "user2id", name: "Teacher" }}
    />
  }
/>


<Route path="notes" element={<NotesPanel/>} />

            <Route
              path="browse-courses"
              element={
                selectedCourse ? (
                  <CourseDetails course={selectedCourse} onBack={handleBack} />
                ) : (
                  <CourseList courses={courses} onCourseClick={handleCourseClick} />
                )
              }
            />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>

      <BotpressChatbot />
    </>
  );
}

function SignInRedirect() {
  const { loginWithRedirect } = useAuth0();
  useEffect(() => {
    loginWithRedirect();
  }, [loginWithRedirect]);
  return null;
}

export default App;
