// COMPARISONS OPERATORS
// Used to compare values

let x = 10;
let y = 5;
let z = 10;

console.log("=== COMPARISON OPRERATORS ===\n");

// Greatewr than
console.log("x > Y:", x > y);
console.log("y > x:", y > x);  

// less than
console.log("x < y:", x < y);
console.log("y < x:", y < x);

//Greater than or equal
console.log("x >= z:", x >= z);

// less than or equal
console.log("y <= x:", y <= x);

// equal to (use === not ===)
console.log("x == z:", x ==z);
console.log("x == y:", x == y);

// not equaql to
console.log("x != y:", x != y);

console.log("\n=== REAL EXAMPLES ===");

// Salary check
let currentSalary = 40000;
let targetSalary = 100000;

if (currentSalary >= targetSalary) {
    console.log("Goal achieved!");
} else {
    let gap = targetSalary - currentSalary;
    console.log("Need ₹" + gap + " more");
}

// Age check
let myAge = 22;
let minimumAge = 21;
let maximumAge = 32;

if (myAge >= minimumAge && myAge <= maximumAge) {
    console.log("age is in valid range");
} else {
    console.log("Age is out of range");
}

// Study hours check
let hoursStudied = 4;
let requiredHours = 5;

if (hoursStudied < requiredHours) {
    let pending = requiredHours - hoursStudied;
    console.log("Study " + pending + " more hours today");
} else {
    console.log("Daily target acheive!");
}
