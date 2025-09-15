alert(" For Calculate Your Grade,Please Enter Your Marks:");
// variables declaration

let firstlanguage;
let secondLanguage;
let maths;
let science;
let social;
let totalMarks;

// Taking input from User
function takingInputs() {
  firstlanguage = parseInt(prompt("First Language:"));
  secondLanguage = parseInt(prompt("Second Language:"));
  maths = parseInt(prompt("Maths:"));
  science = parseInt(prompt("Science:"));
  social = parseInt(prompt("Social"));
}

// calling input function

takingInputs();

// confirm marks from user

let isConfirmed = confirm("Do you want to proceed :");
if (isConfirmed) {
  totalMarks = firstlanguage + secondLanguage + maths + science + social;
  document.write(`Your total marks are ${totalMarks}`);
} else {
  takingInputs();
  totalMarks = firstlanguage + secondLanguage + maths + science + social;
  document.write(`Your total marks are ${totalMarks}`);
}

//Average marks calculations
let averageMarks = totalMarks / 5;
alert(`Your total average is ${averageMarks}`);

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
