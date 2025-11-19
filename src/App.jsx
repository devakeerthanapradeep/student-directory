import React from "react";
import StudentCard from "./components/StudentCard";

/* Sample data: 4 active >=, 3 alumni */
const activeStudents = [
  {
    name: "Aisha Khan",
    rollNumber: "FS101",
    course: "Full Stack Development",
    email: "aisha.khan@example.com",
    skills: ["JavaScript", "React", "HTML", "CSS"],
    isActive: true,
  },
  {
    name: "Rohit Sharma",
    rollNumber: "FS102",
    course: "Full Stack Development",
    email: "rohit.sharma@example.com",
    skills: ["Node.js", "Express", "MongoDB", "JavaScript"],
    isActive: true,
  },
  {
    name: "Meera Patel",
    rollNumber: "FS103",
    course: "Full Stack Development",
    email: "meera.patel@example.com",
    skills: ["React", "TypeScript", "CSS"],
    isActive: true,
  },
  {
    name: "Dev Pradeep",
    rollNumber: "FS104",
    course: "Full Stack Development",
    email: "dev.pradeep@example.com",
    skills: ["JavaScript", "React", "Node.js"],
    isActive: true,
  },
];

const alumni = [
  {
    name: "Priya Nair",
    rollNumber: "FS090",
    course: "Full Stack Development",
    email: "priya.nair@example.com",
    skills: ["HTML", "CSS", "Bootstrap"],
    isActive: false,
  },
  {
    name: "Sandeep Rao",
    rollNumber: "FS091",
    course: "Full Stack Development",
    email: "sandeep.rao@example.com",
    skills: ["JavaScript", "jQuery"],
    isActive: false,
  },
  {
    name: "Lina George",
    rollNumber: "FS092",
    course: "Full Stack Development",
    email: "lina.george@example.com",
    skills: ["React", "Redux"],
    isActive: false,
  },
];

// Utility: compute stats
function computeStats(allStudents) {
  const total = allStudents.length;
  const activeCount = allStudents.filter(s => s.isActive).length;
  const alumniCount = total - activeCount;

  // most common skill
  const freq = {};
  allStudents.forEach(s =>
    s.skills.forEach(skill => {
      const key = skill.trim().toLowerCase();
      freq[key] = (freq[key] || 0) + 1;
    })
  );
  let mostCommon = null;
  let max = 0;
  for (const [skill, count] of Object.entries(freq)) {
    if (count > max) {
      max = count;
      mostCommon = skill;
    }
  }

  return {
    total,
    activeCount,
    alumniCount,
    mostCommon: mostCommon ? mostCommon.charAt(0).toUpperCase() + mostCommon.slice(1) : "N/A",
  };
}

export default function App() {
  const allStudents = [...activeStudents, ...alumni];
  const stats = computeStats(allStudents);
  const currentYear = new Date().getFullYear();

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <p>Total students: <strong>{stats.total}</strong></p>
        <p>Active: <strong>{stats.activeCount}</strong> | Alumni: <strong>{stats.alumniCount}</strong></p>
        <p>Most common skill: <strong>{stats.mostCommon}</strong></p>
      </section>

      <section className="group">
        <h2>Active Students</h2>
        <div className="cards">
          {activeStudents.map((student) => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <section className="group">
        <h2>Alumni</h2>
        <div className="cards">
          {alumni.map((student) => (
            <StudentCard key={student.rollNumber} {...student} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>Yenepoya | Full Stack Web Development</p>
        <p>Contact: directory@yenepoya.edu</p>
        <p>© {currentYear} Student Portal</p>
      </footer>
    </div>
  );
}
