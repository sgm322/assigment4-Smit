//Alerts
alert("Welcome to the page");
//variable for strings
var fname = "Ghulam Mustafa";
console.log(fname);
//variable for number
var age = 10;
console.log(50 + 51);
//legal variables
var firstName = "Syed";
console.log(firstName);
var age = "17";
console.log(age);
var smit_course = "Web and App development";
console.log(smit_course);
var $price = "2999";
console.log($price);
var user2 = "Paid";
console.log(user2);

//illegal variables : illegal variable names dont follow programing language rules
// var class ="3";
// console.log(class);
// var my-name = "Mustafa"
// console.log(my-name)
// var contact number = "032030340"
// console.log(contact number)
// var 2patient = "Checked"
// console.log(2patient)
// var for = "Queen"
// console.log(for)

//Math expression familiar
console.log(30 + 44);
console.log(20 - 22);
console.log(8 * 5);
console.log(16 / 4);
//Math expression unfamiliar
var num4 = 40;
if (num4 % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}
// post  increment
var num = 23;
var inc = ++num; // 6 (increment then use)
console.log(num); //6

var age = 10;
var dec = --age; // 9 (decrement then use)
console.log(age); //9

//pre  increment
var num2 = 5;
console.log(num2++); // 5(use than increment)
console.log(num2); // 6

var age2 = 30;
console.log(age2--); // 30 (use then decrement)
console.log(age2); // 29

//concatenating text strings
console.log("Syed" + " " + "Ghulam Mustafa");

//prompts
var color = prompt("What is your favoriate colour");
console.log(color);

//if statements
var num5 = 15;
if (num5 > 10) {
  console.log("Number is greater than 10");
}
// comparison operators : ==checks value only , ===check both type and value
console.log(5 == "5");
console.log(5 === "5");

//if else and else if
var mark = prompt("Enter Your Mark");
if (mark >= 80) {
  console.log("Your Grade is A1");
} else if (mark >= 70) {
  console.log("Your Grade is A");
} else if (mark >= 60) {
  console.log("Your Grade is B");
} else if (mark >= 50) {
  console.log("Your Grade is C");
} else {
  console.log("You are Failed");
}

// simple calculator
var number = parseFloat(prompt("Enter the first number"));
var number2 = parseFloat(prompt("Enter the second number"));
var operator = prompt("Enter an operator(+,-,*,/)");
var result;
switch (operator) {
  case "+":
    result = number + number2;
    break;
  case "-":
    result = number - number2;
    break;
  case "*":
    result = number * number2;
    break;
  case "/":
    result = number / number2;
}
alert("result");
