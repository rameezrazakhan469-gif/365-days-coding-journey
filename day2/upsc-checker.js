// upsc eligibility checker
// a real tool to check upsc eligibility

console.log("========================");
console.log("UPSC Eligibility Checker");
console.log("========================");

// candidate details
let candidateName = "Rahul Sharma";
let candidateAge = 21;
let hasGraduation = true;
let hasCitizenship = true;
let NoOfAttempts = 2;
let category = "General";

console.log("Candidate Name:", candidateName);
console.log("Age:", candidateAge);
console.log("Graduation:", hasGraduation);
console.log("Citizenship:", hasCitizenship);
console.log("Number of Attempts:", NoOfAttempts);
console.log("Category:", category);
console.log("\n--- CHECKING ELIGIBILITY ---\n");

// AGE LIMITS BY CATEGORY
let minAge = 21;
let maxAge;
if (category == "General") {
    maxAge = 32;
} else if (category == "OBC") {
    maxAge = 35;
} else if (category == "sc/st") {
    maxAge = 37;
} else {
    maxAge = 32; // default to general category limits
}
console.log("Age Limit for " + category + ": " + minAge + " to " + maxAge);

// attempts limits by category
let maxAttempts;
if (category == "General") {
    maxAttempts = 6;
} else if (category == "OBC") {
    maxAttempts = 9;
} else if (category == "SC/ST") {
    maxAttempts = 999; 
} else {
    maxAttempts = 6;
}
console.log("Attempt limit for " + category + ": " + (maxAttempts == 999 ? "Unlimited" : maxAttempts));
// maxAttempts == 999 ? "Unlimited" : maxAttempts
// yeh ternary operator hai
//condition ? agar sahi hai toh yeh : agar galat hai toh yeh

// check all conditions 
let isEligible = true;
let reasons = [];// ye ek array (list) bna rha hai
//Array mtlb ek dabba jisme multiple cheezein rakh skte ho 
// Toh [] ka matlab hota hai empty list
// yaani abhi reasons ke andar kuch bhi nhi hai

if (!hasCitizenship) {
    isEligible = false;
    reasons.push("* must be indian citizen");// push ka matlab hota hai list ke andar ek item add krna
} // push = list ke andar daal do

if (!hasGraduation) {
    isEligible = false;
    reasons.push("* must have graduation degree");
} 

if (candidateAge < minAge) {
    isEligible = false; 
    let yearsToWait = minAge - candidateAge;
    reasons.push("* too young, wait " + yearsToWait + "years");
}

if (candidateAge > maxAge) {
    isEligible = false;
    reasons.push("* Age limit exceeded by " + yearsOver + " years");
}

if (NoOfAttempts >= maxAttempts) {
    isEligible = false;
    reasons.push("* attempt limit exceeded");
}

// final result
if (isEligible) {
    console.log("Congratulations! You are eligible for UPSC.");
    console.log("\nYou can appear for exam.");
    console.log("Attempts left: ", maxAttempts - NoOfAttempts);
} else {
    console.log("Sorry, you are not eligible for UPSC due to following reasons:");
    console.log("Reasons:");// for loop bta rha hai ki reasons ke andar jo aayega
    for (let i = 0; i < reasons.length; i++) {
        console.log(reasons[i]);
    } // i = 0 counting zero se start hogi
    // i < reasons.length jab tak list khatm na ho
} // reasons.length = list ke andar kitne items hai, yani kitne reasons hai
  // console.log(reasons[i]) yeh har ek item ko ek ek karke print karega
// code keh rha hai ki not eligible likho phir reason ki lists mein jitne reasons hai unko print karo
console.log("=========================");