// Day 1: VARIABLES
// Understanding how to store data 

//=== NUMBERS ===
let age = 22;
let height = 6.2;
let weight = 82;

console.log("Age:", age);
console.log("Height:", height);
console.log("Weight:", weight);

// === STRINGS (text) ===
let name = "Rameez Raza Khan";
let city = "Baheri";
let college = "Invertis University";

console.log("\nPersonal info");
console.log("Name:", name);
console.log("City:", city);
console.log("College:", college);

//=== BOOLEANS (true/false) ===
let isLearning = true;
let hasJob = false;
let wantsRemoteJob = true;

console.log("\nStatus");
console.log("Am I learning?", isLearning);
console.log("Do I have a job?", hasJob);
console.log("Do I want remote job?", wantsRemoteJob);

// === DOING MATH WITH VARIABLES ===
let salary = 0;
let targetSalary = 100000;
let difference = targetSalary - salary;

console.log("\nFinancial Goal");
console.log("Current Salary:", salary);
console.log("Target Salary:", targetSalary);
console.log("Gap:", difference);

// === STRING COMBINING ===  (string variable ke andar likha hua text hai text data store)
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName; // " " yeh space add kiya hai first aur last name ke beech. 

console.log("\nName Example");
console.log("First:", firstName);
console.log("Last:", lastName);
console.log("Full:", fullName);

// === TEMPLATE LITERALS (modern way)  (`,${}) Variables aur string ko ek saath use karna hai toh
let greeting = `Hello, my name is ${fullName} and I am ${age} years old.`;
console.log("\nGreeting:"); // template literal variable ke andar likha jata hai phir us variable ko print karaya jaata hai
console.log(greeting); // here, greeting variable hai

// === CHANGING VARIABLE VALUE ===
let month = 1;
console.log("\nMonth Tracking:");
console.log("Starting Month:", month);

month = 2; // let nhi ? change ke time nhi lgta only jb naya bna rhe ho tb
console.log("After 1 month:", month);

month = month + 1; // add 1 to current value let change ke time nhi lagta aise hi change ho jata hai
console.log("After another month:", month);

// === CONST (cannot change) ===
const MONTHS_IN_YEAR = 12; // const let ki jagah jab variable ki value change na karna ho toh
const HOURS_PER_DAY = 24;

console.log("\nConstants");
console.log("Months in year:", MONTHS_IN_YEAR);
console.log("Hours per day:", HOURS_PER_DAY);






