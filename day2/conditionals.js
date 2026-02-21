//DAY 2: CONDITIONALS
// Making deisions in code

// === BASIC IF ===
let age = 22;

if (age >= 18) {
    console.log("Yoy are an adult");
}

// === IF-ELSE ===
let temperature = 35;

if (temperature > 30) {
    console.log("its hot outside!");
} else {
    console.log("weathwer is pleasant");
}

// === IF-ELSE IF-ELSE (Multiple conditions) ===
let marks = 85;

if (marks >= 90) {
    console.log("Grade; A+");
} else if (marks >= 80) {
    console.log("Grade: A");
} else if (marks >= 70) {
    console.log("Grade: B");
} else if (marks >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: F - Need to study more");
}

console.log("\n=== UPSC ELIGIBILITY CHECKER ===");
let aspirantAge = 25;
let hasGraduated = true;

if (aspirantAge >= 21 && aspirantAge <= 32 && hasGraduated) {
    console.log("Eligible for UPSC");
} else {
    console.log("Not Elegible");
}