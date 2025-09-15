alert(" For Calculate Your Grade,Please Enter Your Marks:");

// Taking input from User

let firstlanguage = parseInt(prompt("First Language:"));
let secondLanguage = parseInt(prompt("Second Language:"));
let maths = parseInt(prompt("Maths:"));
let science = parseInt(prompt("Science:"));
let social = parseInt(prompt("Social"));

// Total marks calculations

let totalMarks = firstlanguage + secondLanguage + maths + science + social;
document.write(`Your total marks are ${totalMarks}`);

//Average marks calculations
let averageMarks = totalMarks / 5;
document.write(`Your total average is ${averageMarks}`);

//Grade calculation

if (averageMarks < 50) {
  alert("Your Grade is F");
} else if (averageMarks >= 50 && averageMarks <= 59) {
  alert("Your Grade is D");
} else if (averageMarks >= 60 && averageMarks <= 69) {
  alert("Your Grade is C");
} else if (averageMarks >= 70 && averageMarks <= 79) {
  alert("Your Grade is B");
} else if (averageMarks >= 80 && averageMarks <= 89) {
  alert("Your Grade is A");
} else {
  alert("Your Grade is A+");
}
