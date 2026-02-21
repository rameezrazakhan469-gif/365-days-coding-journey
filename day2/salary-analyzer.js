// salary analyzer
// analyze if your salary meets your needs

console.log("========================");
console.log("SALARY ANALYZER");
console.log("========================");

//your details
let monthlySalary = 50000;
let city = "BANGLORE";
let hasRemoteJob = false;

console.log("Monthly Salary: ₹" + monthlySalary);
console.log("CITY: ", city);
console.log("Remote Job: ", hasRemoteJob);
console.log("\n--- ANALYSIS ---\n");

//city wise rent
let averageRent;
if (city == "Mumbai" || city == "Banglore") {
    averageRent = 15000;
} else if (city == "Delhi" || city == "Pune") {
    averageRent = 12000;
} else if (city == "Hyderabad" || city == "Chennai") {
    averageRent == 10000;
} else {
    averageRent = 8000;
}

console.log("Expected Rent: ", averageRent);

//other expense
let food = 5000;
let transport = hasRemoteJob ? 1000 : 3000;
let utilities = 2000;
let miscc = 3000;

let totalExpense = averageRent + food + transport + utilities + miscc;
let savings = monthlySalary - totalExpense;
let savingsPercentage = (savings / monthlySalary) * 100;

console.log("\nExpense Breakdown");
console.log("Rent: ₹" + averageRent);
console.log("Food: ₹", + food);
console.log("Transport: ₹", + transport);
console.log("Utilities: ₹", + utilities);
console.log("miscc: ₹", + miscc);
console.log("---");
console.log("Total Expenses: ₹" + totalExpense);
console.log("savings: ₹", + savings);
console.log("savings %: ", savingsPercentage);

console.log("\n--- VERDICT ---\n");

if (savings < 0) {
    console.log("* salary is not sufficient, you need at least ₹" + (totalExpense + 50000));
} else if (savingsPercentage < 20) {
    console.log("! low savings rate");
    console.log("try to save at least 20% (₹" + (totalExpense + 50000));
} else if (savingsPercentage >= 20 && savingsPercentage < 30) {
    console.log("Good savings rate");
} else {
    console.log("Excellent savings rate!");
}

// MBA savings calculations
let mbaCost = 2500000;
let monthsNeeded = mbaCost / savings;
let yearsNeeded = monthsNeeded / 12;

console.log("\nMBA SAVINGS PLAN:");
console.log("MBA cost: ₹" + mbaCost);//yersneeded decimal mein aata hai toh ussey bachne ka tareeka hai yeh
console.log("At current savings: " + yearsNeeded.toFixed(1) + "years needed");
// yearsNeeded.toFixed(1) yearsNeeded jo bhi number hai usko 1 decimal place tk round krke return karo
//yearsNeeded.toFixed(1) = 4.567, 4.6,  (iske andar digit likhte hai kahan tak round up karvana)
if (yearsNeeded <= 5) {
    console.log("Achievable in your timeline!");
} else {
    console.log("! may needed higher salary or lower expense");
}

console.log("\n========================");