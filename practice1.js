
const student = {
  sname: "Atik",
  marks: [85,70,90,75],

  showClassResult() 
  {
    if (countPassedSubjects(this.marks) == this.marks.length) {
      return this.sname + " passed";
    } else {
      return this.sname + " failed";
    }
  }
};

student.marks.push(45);


function calculateTotal(marks) {
  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }

  return total;
}


function calculateAverage(marks) {
  let total = calculateTotal(marks);
  let average = total / marks.length;

  return average;
}


function calculateGrade(average) {
  if (average >= 90) {
    return "A+";
  } else if (average >= 85) {
    return "A";
  } else if (average >= 80) {
    return "B+";
  } else if (average >= 75) {
    return "B";
  } else if (average >= 70) {
    return "C+";
   }else if (average >= 65) {
    return "C"; 
  } else if (average >= 60) {
    return "D+";}
  else if (average >= 50) {
    return "D";}
  else {
    return "F";
  }
}


function findHighestMark(marks) {
  let highest = marks[0];

  for (let i = 1; i < marks.length; i++) {
    if (marks[i] > highest) {
      highest = marks[i];
    }
  }

  return highest;
}


function countPassedSubjects(marks) {
  let count = 0;

  for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 50) {
      count++;
    }
  }

  return count;
}


const total = calculateTotal(student.marks);
const average = calculateAverage(student.marks);
const grade = calculateGrade(average);
const highest = findHighestMark(student.marks);
const passed = countPassedSubjects(student.marks);


console.log("Student Name:", student.sname);
console.log("Marks:", student.marks);
console.log("Total Marks:", total);
console.log("Average Marks:", average);
console.log("Grade:", grade);
console.log("Result:", student.showClassResult());
console.log("Highest Mark:", highest);
console.log("Passed Subjects:", passed);