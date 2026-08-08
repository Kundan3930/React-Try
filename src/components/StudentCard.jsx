import { useState } from "react";

function StudentCard({ student }) {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="student-card">
      <img
        src={student.image}
        alt={student.name}
        className="profile-image"
      />

      <h2>{student.name}</h2>

      <p className="roll-number">
        Roll No: {student.rollNumber}
      </p>

      {showDetails && (
        <div className="student-details">
          <p>
            <strong>Course:</strong> {student.course}
          </p>

          <div>
            <strong>Skills:</strong>

            <div className="skills">
              {student.skills.map((skill, index) => (
                <span key={index} className="skill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <button onClick={toggleDetails}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>
    </div>
  );
}

export default StudentCard;