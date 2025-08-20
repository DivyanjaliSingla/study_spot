import React from 'react';
import './CourseList.css'; 

const CourseList = ({ courses, onCourseClick }) => {
  return (
    <div className="course-list">
      {courses.map((course, index) => (
        <div key={index} className="course-card" onClick={() => onCourseClick(course)}>
       
          <img src={course.imageUrl} alt={course.title} className="course-image" />
          
          <h2 className="course-title">{course.title}</h2>
          <p className="course-description">{course.description}</p>
        </div>
      ))}
    </div>
  );
};

export default CourseList;