import StudentCard from "./components/StudentCard";
import students from "./data/student";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>Student Profile Card Manager</h1>
        <p>Student Information Dashboard</p>
      </header>

      <main className="student-container">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))}
      </main>
    </div>
  );
}

export default App;