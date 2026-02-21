// loan emi calculator
// afford a loan or not
console.log("========================");
console.log("EMI CALCULATOR");
console.log("========================");
 
let monthlySalary = 70000;
let city = "home";
let Job = "remote job";

console.log("Monthly Salary: ₹" + monthlySalary);
console.log("CITY: ", city);
console.log("Job: ", Job);
console.log("\n--- ANALYSIS ---\n")

//OTHER EXPENSE
let food = 5000;
let transport = Job ? 1000 : 3000;
let utilities = 2000;
let miscc = 3000;
let bill = 2000;
let gas = 2000;
let existingDebt = false;

let totalExpense = food + transport + utilities + miscc + bill + gas;
let savings = (monthlySalary * 70) / 100;
let left = monthlySalary - (savings + totalExpense);
let savingsPercentage = (savings / monthlySalary) * 100;

console.log("\nExpense Breakdown");
console.log("Food: ₹", + food);
console.log("Transport: ₹", + transport);
console.log("Utilities: ₹", + utilities);
console.log("miscc: ₹", + miscc);
console.log("---");
console.log("Total Expenses: ₹" + totalExpense);
console.log("savings: ₹", + savings);
console.log("savings %: ", savingsPercentage);
console.log("existing debt: ", existingDebt);
console.log("money left: ₹", + left);
console.log("\n--- VERDICT ---\n");

// BIKE emi calculations
let bikeCost = 300000;
let downPayment = 150000;
let P = 150000;
let R = (P * 9) / 100;
let N = 1;
let emi = (P + R)/N;

console.log(" bikecost: ₹" + bikeCost);
console.log("DOWN PAYMENT: ", downPayment);
console.log("loan aamount: ", P);
console.log("Interest: ", R);
console.log("Tenure: ", N);
console.log("\nEMI:", emi);
let emiMonthly = emi / 12;
console.log("emi per month: ₹" + emiMonthly);

//ANALYZE
if (emiMonthly > savings) {
    console.log("not afford loan");
} else if (emiMonthly > left) {
    console.log("not afford loan");
} else if (emiMonthly >= (40 * left) / 100 || emiMonthly <= (50 * left) / 100 ) {
    console.log("can afford a loan");
} else {
    console.log("Excellent to take a loan!");
}

// bike in how many months or years neede to take a bike
let monthsNeeded = bikeCost / left;
let yearsNeeded = monthsNeeded / 12;

console.log("\nBIKE loan PLAN:");
console.log("At current left money: " + yearsNeeded.toFixed(1) + "years needed");

if (yearsNeeded <= 3) {
    console.log("Achievable in your timeline!");
} else {
    console.log("! may needed higher salary or lower expense");
}

console.log("\n========================");