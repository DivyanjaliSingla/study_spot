import React from 'react';

const ClassCard = ({ classData, onEnroll }) => {
  return (
    <div className="class-card" style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px" }}>
      <h3>{classData.title}</h3>
      <p>{classData.description}</p>
      <p><strong>Meeting Time:</strong> {new Date(classData.meetingTime).toLocaleString()}</p>
      <button onClick={() => onEnroll(classData)}>Enroll</button>
    </div>
  );
};

export default ClassCard;
