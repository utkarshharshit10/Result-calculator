// Student name and marks out of 100
let studentName = "Alex";
let subject1 = 85;
let subject2 = 78;
let subject3 = 92;

// Calculate total and percentage
let total = subject1 + subject2 + subject3;
let percentage = total / 3;

// Find the grade
let grade;

if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

// Display the result
console.log("Student name: " + studentName);
console.log("Total marks: " + total + " out of 300");
console.log("Percentage: " + percentage.toFixed(2) + "%");
console.log("Grade: " + grade);

// Check scholarship eligibility
if (
  percentage > 80 &&
  subject1 > 60 &&
  subject2 > 60 &&
  subject3 > 60
) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// Print even numbers from 1 to 20 and calculate their sum
let evenSum = 0;
let evenNumbers = "";

for (let number = 1; number <= 20; number++) {
  if (number % 2 === 0) {
    console.log(number);
    evenNumbers += number + " ";
    evenSum = evenSum + number;
  }
}

console.log("Even numbers: " + evenNumbers);
console.log("Sum of even numbers: " + evenSum);