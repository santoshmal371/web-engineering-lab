const students = [
    { name: "Ali", score: 85 },
    { name: "Sara", score: 92 },
    { name: "Ahmed", score: 67 },
    { name: "Fatima", score: 78 },
    { name: "Usman", score: 45 }
];

const total = students.reduce((sum, student) => sum + student.score, 0);
const average = total / students.length;

const highest = students.reduce((best, student) =>
    student.score > best.score ? student : best
);

const lowest = students.reduce((worst, student) =>
    student.score < worst.score ? student : worst
);

const passed = students.filter(student => student.score >= 50);
const passRate = (passed.length / students.length) * 100;

const sortedNames = [...students]
    .sort((a, b) => b.score - a.score)
    .map(student => student.name);

console.log("Class Average:", average.toFixed(2));
console.log("Highest Scorer:", highest.name, "-", highest.score);
console.log("Lowest Scorer:", lowest.name, "-", lowest.score);
console.log("Pass Rate:", passRate + "%");
console.log("Names High → Low:", sortedNames.join(", "));
