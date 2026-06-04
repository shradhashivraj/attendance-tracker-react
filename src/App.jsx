import { useState } from "react";
import { useEffect } from "react";
import AttendanceChart from "./components/AttendanceChart";

function App() {

  const [subject, setSubject] = useState("");
  const [subjects, setSubjects] = useState(() => {

    const saved = localStorage.getItem("subjects");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = () => {

    if(subject.trim() === "") return;

    const newSubject = {
      id: Date.now(),
      name: subject,
      present: 0,
      total: 0
    };

    setSubjects([...subjects, newSubject]);
    setSubject("");
  };
  const markPresent = (id) => {

    const updated = subjects.map((sub) => {

      if(sub.id === id){

        return {
          ...sub,
          present: sub.present + 1,
          total: sub.total + 1
        };
      }

      return sub;
    });

    setSubjects(updated);
  };

  const markAbsent = (id) => {

    const updated = subjects.map((sub) => {

      if(sub.id === id){

        return {
          ...sub,
          total: sub.total + 1
        };
      }

      return sub;
    });

    setSubjects(updated);
  };

  return (
    <div>
      <h1>Attendance Tracker</h1>

      <input
        type="text"
        placeholder="Enter Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <button onClick={addSubject}>
        Add Subject
      </button>

      <ul>
      {subjects.map((sub) => (

        <li key={sub.id}>

          <h3>{sub.name}</h3>

          <button onClick={() => markPresent(sub.id)}>
            Present
          </button>

          <button onClick={() => markAbsent(sub.id)}>
            Absent
          </button>
          <p>
            {sub.present}/{sub.total}
          </p>


          <p>
              Attendance: {
                sub.total === 0
                  ? 0
                  : ((sub.present / sub.total) * 100).toFixed(2)
              }%
          </p>

        </li>

      ))}
    </ul>

    <AttendanceChart subjects={subjects} />

    </div>
  );
}

export default App;