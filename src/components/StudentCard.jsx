import React from "react";

export default function StudentCard({ name, rollNumber, course, email, skills = [], isActive }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{name}</h3>
        <span className={`status ${isActive ? "active" : "inactive"}`}>
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="card-body">
        <p><strong>Roll:</strong> {rollNumber}</p>
        <p><strong>Course:</strong> {course}</p>
        <p className="email"><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>

        <div className="skills">
          {skills.map((skill, idx) => (
            <span className="skill" key={`${rollNumber}-skill-${idx}`}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
