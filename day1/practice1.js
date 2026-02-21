// EXERCISE 1: Personal Information
// Create variables for:
// - Your name
// - Your age
// - Your city
// - Your goal (string describing your goal)
// Then print them all using template literals

// YOUR CODE HERE:
let name = "Rameez";
let age = 23;
let city = "baheri";
let goal = "devloper";

let greeting = `my name is ${name} i am ${age} year old live in ${city} i want to become a ${goal}`
console.log("\nPersonal Information");
console.log(greeting);

// EXERCISE 2: UPSC Preparation
// Create variables for:
// - Daily UPSC hours (number)
// - Daily coding hours (number)  
// - Total hours per day
// - Days per month (30)
// - Calculate total UPSC hours per month
// - Calculate total coding hours per month
// Print everything

// YOUR CODE HERE:
let a = 6;
let b = 5;
let c = 24;
let d = 30;
let e = a * d;
let f = b * d;
console.log("\nUPSC Preparation");
console.log("Daily UPSC hours = ", a);
console.log("Daily coding hours = ", b);
console.log("Total hours per day = ",c);
console.log("Days per month = ",d);
console.log("total UPSC hours per month = ",e);
console.log("total coding hours per month = ",f);

// EXERCISE 3: Salary Calculation
// - Your desired in-hand salary: 100000
// - Tax rate: 20% (0.20)
// - Calculate gross salary needed
//   Formula: gross = in-hand / (1 - tax_rate)
// - Print both values

// YOUR CODE HERE:

let z = 100000;
let tax = 0.20;
let salary = z / (1 - tax);
console.log("\nSalary Calculation");
console.log("Your desired in-hand salary: ",z);
console.log("gross salary = ", salary);

// EXERCISE 4: Time Calculation
// - Months to job: 12
// - Hours per day coding: 5
// - Days per month: 30
// - Calculate total coding hours needed
// - Print result

// YOUR CODE HERE:
let g = 12;
let h = 5;
let i = 30;
let j = g * h * i;
console.log("\nTime Calculation");
console.log("total coding hours needed = ", j);


