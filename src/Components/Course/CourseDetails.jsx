import React from 'react';

import './CourseDetails.css';

const CourseDetails = ({ course, onBack }) => {
  return (
    <div className="course-details">
      <button onClick={onBack} className="back-button">⬅ Back to Courses</button>
      <h2 className="details-title">{course.title}</h2>
      <p className="details-description">{course.description}</p>
      <div className="video-list">
        {course.videos.map((video, index) => (
          <div key={index}>
            <h3>{video.title}</h3>
            <video controls className="details-video">
              <source src={video.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetails;