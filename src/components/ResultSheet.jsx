import React, { useState } from "react";
import HeaderInfo from "./HeaderInfo";
import SubjectManager from "./SubjectManager";
import StudentModal from "./StudentModal";
import { StudentTable } from "./StudentTable";


const predefinedExams = [
  "মধ্যবর্তী পরীক্ষা ২০২৫",
  "বার্ষিক পরীক্ষা ২০২৫",
  "মৌখিক পরীক্ষা ২০২৫",
  "প্রকল্প মূল্যায়ন ২০২৫"
];

const ResultSheet = () => {
  const [header, setHeader] = useState({ school: "", className: "", section: "", logo: "" });
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editStudentData, setEditStudentData] = useState(null);
  const [examName, setExamName] = useState(predefinedExams[0]);

  const addStudent = (student) => setStudents([...students, student]);
  const editStudent = (updatedStudent) =>
    setStudents(students.map((s) => (s === editStudentData ? updatedStudent : s)));
  const deleteStudent = (student) => setStudents(students.filter((s) => s !== student));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Print CSS */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #result-table, #result-table * { visibility: visible; }
          #result-table { position: absolute; top: 0; left: 0; width: 100%; padding: 20px; font-family: sans-serif; }
          .btn, .exam-select-container { display: none !important; }
          table { width: 100%; border-collapse: collapse; font-size: 12pt; }
          th, td { border: 1px solid black; padding: 8px; text-align: center; }
          th { background-color: #f0f0f0; -webkit-print-color-adjust: exact; }
          tr:nth-child(21) { page-break-before: always; }
          .exam-name { text-align: center; font-size: 18pt; font-weight: bold; margin-bottom: 15px; }
        }
      `}</style>

      {/* Header */}
      <HeaderInfo header={header} setHeader={setHeader} />

      {/* Exam Name Dropdown */}
      <div className="flex justify-center mb-4 print:hidden exam-select-container">
        <select
          value={examName}
          onChange={(e) => setExamName(e.target.value)}
          className="input input-bordered w-full max-w-md"
        >
          {predefinedExams.map((exam, i) => (
            <option key={i} value={exam}>{exam}</option>
          ))}
        </select>
      </div>

      {/* Subjects */}
      <SubjectManager subjects={subjects} setSubjects={setSubjects} />

      {/* Buttons */}
      <div className="flex gap-2 justify-center mb-4 print:hidden">
        <button
          className="btn btn-primary"
          onClick={() => { setEditStudentData(null); setModalOpen(true); }}
        >
          + ছাত্র/ছাত্রী যোগ করুন
        </button>
        <button className="btn btn-success" onClick={() => window.print()}>
          ফলাফল মুদ্রণ করুন
        </button>
      </div>

      {/* Result Table */}
      <div id="result-table">
        {/* Header for Print */}
        <div className="print-header flex items-center mb-2">
          {/* Logo Left */}
          {header.logo && (
            <img
              src={header.logo}
              alt="Logo"
              style={{ width: "120px", height: "120px", objectFit: "contain", marginRight: "16px" }}
            />
          )}
          {/* Header Text Center */}
         <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
  <h1 style={{ fontSize: "30pt", margin: 0 }}>
    {header.school}
  </h1>

  <h2 style={{ fontSize: "15pt", margin: 0 }}>
    শ্রেণি : {header.className}
  </h2>

  {header.section && (
    <div style={{ fontSize: "13pt", marginTop: "2px" }}>
      শাখা : {header.section}
    </div>
  )}

  <div style={{ fontSize: "13pt", fontWeight: "bold", marginTop: "8px" }}>
    {examName}
  </div>
</div>
        </div>

        <hr />

        {/* Students Table */}
        <StudentTable
          students={students}
          subjects={subjects}
          onEdit={(student) => { setEditStudentData(student); setModalOpen(true); }}
          onDelete={deleteStudent}
          printView={true}
        />
      </div>

      {/* Student Modal */}
      <StudentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subjects={subjects}
        student={editStudentData}
        addStudent={addStudent}
        editStudent={editStudent}
      />
    </div>
  );
};

export default ResultSheet;
