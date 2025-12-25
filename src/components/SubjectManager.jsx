import React from "react";

const predefinedSubjects = [
  "বাংলা",
  "ইংরেজি",
  "গণিত",
  "বিজ্ঞান",
  "সমাজ বিজ্ঞান",
  "ইতিহাস",
  "ভূগোল",
  "ধর্ম",
  "শারীরিক শিক্ষা",
  "কম্পিউটার"
];

const SubjectManager = ({ subjects, setSubjects }) => {
  const handleChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = field === "fullMark" ? Number(value) : value;
    setSubjects(updated);
  };

  const addSubject = () =>
    setSubjects([...subjects, { name: predefinedSubjects[0], fullMark: 100 }]);

  const removeSubject = (index) => setSubjects(subjects.filter((_, i) => i !== index));

  return (
    <div className="card bg-base-100 shadow p-4 mb-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Subjects</h2>
        <button onClick={addSubject} className="btn btn-sm btn-primary">
          + Add Subject
        </button>
      </div>

      {subjects.map((subject, index) => (
        <div key={index} className="grid grid-cols-12 gap-3 mb-2 items-center">
          <select
            className="input col-span-6 input-bordered"
            value={subject.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
          >
            {predefinedSubjects.map((s, i) => (
              <option key={i} value={s}>
                {s}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Full Mark"
            className="input col-span-4 input-bordered"
            value={subject.fullMark}
            onChange={(e) => handleChange(index, "fullMark", e.target.value)}
          />

          <button
            onClick={() => removeSubject(index)}
            className="btn btn-sm btn-error col-span-2"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default SubjectManager;
