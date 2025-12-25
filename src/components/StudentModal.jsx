import React, { useState, useEffect } from "react";

const StudentModal = ({
  isOpen,
  onClose,
  subjects,
  student,
  addStudent,
  editStudent,
}) => {
  const [form, setForm] = useState({ name: "", marks: [] });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name,
        marks: student.marks || subjects.map(() => ""),
      });
    } else {
      setForm({ name: "", marks: subjects.map(() => "") });
    }
  }, [student, subjects]);

  const handleMarkChange = (index, value) => {
    const updated = [...form.marks];
    updated[index] = value === "" ? "" : Number(value);
    setForm({ ...form, marks: updated });
  };

  const handleSubmit = async () => {
    if (!form.name) {
      const nameInput = document.getElementById("student-name");
      nameInput.classList.add("input-error");
      setTimeout(() => nameInput.classList.remove("input-error"), 2000);
      return;
    }
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 500));
    student ? editStudent(form) : addStudent(form);
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/30 overflow-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 opacity-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-t-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
          <div className="relative z-10 flex items-center gap-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">
              {student ? "শিক্ষার্থীর তথ্য সম্পাদনা" : "নতুন শিক্ষার্থী যোগ করুন"}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Name */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-gray-700 flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                শিক্ষার্থীর নাম
              </span>
            </label>
            <input
              id="student-name"
              type="text"
              placeholder="শিক্ষার্থীর পূর্ণ নাম লিখুন"
              className="input input-bordered w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* Marks */}
          <div className="divider">বিষয়ভিত্তিক নম্বর</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {subjects.map((s, i) => (
              <div key={i} className="form-control">
                <label className="label">
                  <span className="label-text text-gray-700">{s.name}</span>
                  <span className="label-text-alt text-gray-500">নম্বর</span>
                </label>
                <input
                  type="number"
                  placeholder="০"
                  min="0"
                  max="100"
                  className="input input-bordered w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  value={form.marks[i] || ""}
                  onChange={(e) => handleMarkChange(i, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 rounded-b-2xl flex flex-col sm:flex-row justify-end sm:justify-between gap-3">
          <button
            onClick={onClose}
            className="btn bg-white hover:bg-gray-100 text-gray-700 border-gray-300 shadow-sm w-full sm:w-auto"
            disabled={isSubmitting}
          >
            বাতিল
          </button>
          <button
            onClick={handleSubmit}
            className={`btn bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white border-none shadow-md w-full sm:w-auto ${
              isSubmitting ? "loading" : ""
            }`}
            disabled={isSubmitting}
          >
            {student ? "আপডেট করুন" : "যোগ করুন"}
          </button>
        </div>

      </div>

      <style jsx>{`
        .input-error {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default StudentModal;
