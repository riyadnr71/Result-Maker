import React from "react";
import { banglaNumber, calculateResult } from "../utils/gradeUtils";


export const StudentTable = ({ students, subjects, onEdit, onDelete, printView }) => {
  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>ক্রঃ</th>
            <th>পরিক্ষার্থীর নাম</th>
            {subjects.map((s, i) => (
              <th key={i}>{s.name}</th>
            ))}
            <th>মোট</th>
            <th>জিপিএ</th>
            <th>গ্রেড</th>
            {!printView && <th>ক্রিয়া</th>}
          </tr>
        </thead>
        <tbody>
          {students.map((st, i) => {
            const { total, gpa, grade } = calculateResult(st.marks);
            return (
              <tr key={i}>
                <td>{banglaNumber(i + 1)}</td>
                <td>{st.name}</td>
                {subjects.map((_, si) => (
                  <td key={si}>{st.marks[si] !== undefined ? banglaNumber(st.marks[si]) : ""}</td>
                ))}
                <td>{banglaNumber(total)}</td>
                <td>{banglaNumber(gpa)}</td>
                <td>{grade}</td>
                {!printView && (
                  <td className="flex gap-1">
                    <button className="btn btn-sm btn-info" onClick={() => onEdit(st)}>সম্পাদনা</button>
                    <button className="btn btn-sm btn-error" onClick={() => onDelete(st)}>মুছুন</button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
