// utils/gradeUtils.js

// মার্ক থেকে পয়েন্ট হিসাব
export const markToPoint = (mark) => {
  if (mark >= 80) return 5;
  if (mark >= 70) return 4;
  if (mark >= 60) return 3.5;
  if (mark >= 50) return 3;
  if (mark >= 40) return 2;
  return 0;
};

// পয়েন্ট থেকে গ্রেড হিসাব
export const pointToGrade = (point) => {
  if (point >= 5) return "A+";
  if (point >= 4) return "A";
  if (point >= 3.5) return "A-";
  if (point >= 3) return "B";
  if (point >= 2) return "C";
  return "F";
};

// marks অ্যারে থেকে total, gpa, grade হিসাব
export const calculateResult = (marks) => {
  let total = 0;
  let points = 0;
  marks.forEach((m) => {
    total += m;
    points += markToPoint(m);
  });
  const gpa = marks.length > 0 ? (points / marks.length).toFixed(2) : "0.00";
  const grade = pointToGrade(Number(gpa));
  return { total, gpa, grade };
};

// ইংরেজি সংখ্যাকে বাংলা সংখ্যায় রূপান্তর
export const banglaNumber = (num) => {
  const eng = "0123456789";
  const bang = "০১২৩৪৫৬৭৮৯";
  return num.toString().split("").map((c) => {
    const index = eng.indexOf(c);
    return index !== -1 ? bang[index] : c;
  }).join("");
};
