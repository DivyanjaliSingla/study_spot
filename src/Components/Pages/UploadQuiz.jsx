// UploadQuiz.jsx
import { useState } from 'react';
import axios from 'axios';
import './UploadQuiz.css';


function UploadQuiz() {
  const [file, setFile] = useState(null);
  const [questions, setQuestions] = useState([]);

  const onFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file.");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:8000/generate-quiz", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setQuestions(res.data.questions);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to generate quiz.");
    }
  };

 return (
    <div className="upload-quiz-container">
      <h1>Upload Your Quiz File</h1>
      <input type="file" onChange={onFileChange} />
      <button onClick={handleUpload}>Generate Quiz</button>

      <h2>Generated Questions:</h2>
      <ul>
        {questions.map((q, idx) => (
          <li key={idx}>{q}</li>
        ))}
      </ul>
    </div>
  );
}

export default UploadQuiz;
