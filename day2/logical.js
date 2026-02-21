// LOGICAL OPERATORS
// Combine multiple conditions

console.log("=== AND (&&) Operator ===");
console.log("Both condtition must be true");

// ex 1: UPSC eligibility
let age = 25;
let hasGraduation = true;
let hasCitizenship = true;

if (age >= 21 && hasGraduation && hasCitizenship) {
    console.log("Eligible for upsc");
} else {
    console.log("not elegible for upsc");
}

//ex2 Weekend check
let isRaining = true;
let hasUmbrella = false;

if(isRaining && hasUmbrella) {
    console.log("you will get wet! take umbrella");
} else {
    console.log(" good to go");
}

console.log("\n=== OR (||) OPERATOR ===");
console.log("At least ONE condition must be true\n");

// example 1: Holiday check
let isSaturday = false;
let isSunday = true;
let isNationalHoliday = false;

if (isSaturday || isSunday || isNationalHoliday) {
    console.log("its a holiday");
} else {
    console.log("working day");
}

// ex2: payment method
let hasCash = false;
let hasCard = true;
let hasUPI = true;

if (hasCash || hasCard || hasUPI ) {
     console.log("can make payment");
} else {
     console.log("no payment method available");
}

 console.log("\n=== NOT (!) OPERATOR ===");
 console.log("Reverses TRUE to FALSE and vice versa\n");

 let isLoggedIn = false;

 if (!isLoggedIn) {
    console.log("pls login first");
 } else {
    console.log("Welcome back!");
 }
 let hasInternet = true;

 if (!hasInternet) {
    console.log("no internet connection");
 } else {
    console.log("connected");
 }

 console.log("\n=== COMPLEX CONDITIONS ===");

 // Remote job criteria
 let knowsJavaScript = true;
 let knowsReact = false;
 let hasProjects = true;
 let yearsExpereince = 0;

 // must know javascript and (react or has projects)
 //AND (experience >= 1 or has projects)
if (knowsJavaScript && (knowsReact || hasProjects) &&  ((yearsExpereince >= 1) || hasProjects) ) {
    console.log("Eligible for remote job");
} else {
    console.log("keep studying more");
}


