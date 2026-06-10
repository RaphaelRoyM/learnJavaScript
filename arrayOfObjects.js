const students = [
  {
    id: 1,
    name: "Alice",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-10-14", status: "Absent" }
    ]
  },
  {
    id: 2,
    name: "Bob",
    attendance: [
      { date: "2026-10-13", status: "Absent" },
      { date: "2026-10-14", status: "Present" }
    ]
  },
  {
    id: 3,
    name: "Charlie",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-11-14", status: "Present" }
    ]
  },
  {
    id: 4,
    name: "David",
    attendance: [
      { date: "2026-10-13", status: "Absent" },
      { date: "2026-10-14", status: "Absent" }
    ]
  },
  {
    id: 5,
    name: "Emma",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-10-14", status: "Absent" }
    ]
  },
  {
    id: 6,
    name: "Frank",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-10-14", status: "Present" }
    ]
  },
  {
    id: 7,
    name: "Grace",
    attendance: [
      { date: "2026-10-13", status: "Absent" },
      { date: "2026-10-14", status: "Present" },
      { date: "2025-12-14", status: "Present" },
      { date: "2025-18-14", status: "Present" },
      { date: "2025-10-14", status: "Present" },
      { date: "2025-09-14", status: "Present" }
    ]
  },
  {
    id: 8,
    name: "Henry",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-10-14", status: "Absent" }
    ]
  },
  {
    id: 9,
    name: "Isabella",
    attendance: [
      { date: "2026-10-13", status: "Absent" },
      { date: "2026-10-14", status: "Present" }
    ]
  },
  {
    id: 10,
    name: "Jack",
    attendance: [
      { date: "2026-10-13", status: "Present" },
      { date: "2026-10-14", status: "Present" }
    ]
  }
];

let summary = {};
const result = calculateAttendanceSummary(students);
console.log(JSON.stringify(result));

// Function to get attendance summary for each month
function calculateAttendanceSummary(students) {

  students.forEach(student => {
    summary[student.id] = {
      name: student.name,
      summary: {}
    };

    student.attendance.forEach(record => {
      const [year, month] = record.date.split("-");
      const monthKey = `${year}-${month}`;

      if (!summary[student.id].summary[monthKey]) {
        summary[student.id].summary[monthKey] = {
          present: 0,
          absent: 0
        };
      }

      if (record.status === "Present") {
        summary[student.id].summary[monthKey].present += 1;
      }
      else {
        summary[student.id].summary[monthKey].absent += 1;
      }
    });

  });
  return summary;
}