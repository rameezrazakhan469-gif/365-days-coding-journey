// Solve these problems:
// EXERCISE 1: Even or Odd
// Create a variable 'number'
// If number is even, print "Even"
// If number is odd, print "Odd"
// Hint: Use % (modulo) - if number % 2 === 0, it's even

// YOUR CODE:
console.log("\nEXERCISE 1");
let number = 17;
if (number % 2 == 0) {
    console.log("number is even");
} else {
    console.log("number is odd");
}


// EXERCISE 2: UPSC Age Eligibility with Message
// Create variable 'aspirantAge'
// If age < 21, print "Too young, wait X years"
// If age > 32, print "Too old, age limit exceeded"
// If eligible, print "Eligible! Start preparing"

// YOUR CODE:
console.log("\nEXERCISE 2");
let aspirantAge = 19;
if (aspirantAge < 21) {
    console.log("too toung, wait x years");
} if (aspirantAge > 32) {
    console.log("too old, age limit exceeded");
} if (aspirantAge >= 21 && aspirantAge <= 32) {
    console.log("eligible! start preparing");
}


// EXERCISE 3: Salary Bracket
// Create variable 'salary'
// If salary < 30000: "Entry level"
// If salary >= 30000 and < 50000: "Junior level"
// If salary >= 50000 and < 100000: "Mid level"
// If salary >= 100000: "Senior level"

// YOUR CODE:
console.log("\nEXERCISE 3");
let salary = 75000;
if (salary < 30000) {
    console.log("entry level");
} if (salary >= 30000 && salary < 50000) {
    console.log("junior level");
} if (salary >= 50000 && salary < 100000) {
    console.log("Mid level");
} if (salary >= 100000) {
    console.log("senior level");
}


// EXERCISE 4: Study Hours Validator
// Create variables: upscHours, codingHours
// Total should be <= 14 (you need rest!)
// If total <= 14: "Good balance ✅"
// If total > 14: "Too much! Risk of burnout ⚠️"

// YOUR CODE:
console.log("\nEXERCISE 4");
let upscHours = 7;
let codingHours = 5;
let total = upscHours + codingHours;
if (total <= 14) {
    console.log("good balance");
} if (total > 14) {
    console.log("too much! risk of burnout");
}


// EXERCISE 5: Discount Calculator
// Create variable: purchaseAmount
// If amount >= 1000: 10% discount
// If amount >= 5000: 20% discount
// If amount >= 10000: 30% discount
// Calculate and print: original price, discount, final price

// YOUR CODE:
console.log("\nEXERCISE 5"); 
let purchaseAmount = 7500;
if (purchaseAmount >= 1000 && purchaseAmount < 4999) {
    console.log("original price: ", purchaseAmount);
    let discount = (purchaseAmount * 10) / 100 ;
    console.log("discount is: ", discount);
    let finalPrice = purchaseAmount - discount;
    console.log("final price: ",finalPrice );
}
 if (purchaseAmount >= 5000 && purchaseAmount < 9999) {
     console.log("original price: ", purchaseAmount);
    let discount = (purchaseAmount * 20) / 100 ;
    console.log("discount is: ", discount);
    let finalPrice = purchaseAmount - discount;
    console.log("final price: ",finalPrice );
}
if (purchaseAmount >= 10000 ) {
     console.log("original price: ", purchaseAmount);
    let discount = (purchaseAmount * 30) / 100 ;
    console.log("discount is: ", discount);
    let finalPrice = purchaseAmount - discount;
    console.log("final price: ",finalPrice );
}


// EXERCISE 6: Grade Calculator
// Create variable: marks
// Grades:
// 90-100: A+
// 80-89: A
// 70-79: B
// 60-69: C
// 50-59: D
// Below 50: F

// YOUR CODE:
console.log("\nEXERCISE 6");
let marks = 73;
if(marks >= 90 && marks <= 100) {
    console.log("A+");
} else if(marks >= 80 && marks <= 89) {
    console.log("A");
} else if(marks >= 70 && marks <= 79) {
    console.log("B");
} else if(marks >= 60 && marks <= 69) {
    console.log("C");
} else if(marks >= 50 && marks <= 59) {
    console.log("D");
} else if (marks < 50) {
    console.log("F");
}