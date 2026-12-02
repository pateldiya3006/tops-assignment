
// Fees Array
let fees = [1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];


// Task 1 - For Loop

console.log("For Loop");

for (let i = 0; i < fees.length; i++) {
    console.log("Month " + (i + 1) + " Fee:", fees[i]);

    if (fees[i] < 1500) {
        console.log("Low Fee");
    }
}


// Task 2 - While Loop

console.log("While Loop");

let yearlyDue = 16000;

while (yearlyDue > 0) {
    yearlyDue = Math.max(yearlyDue - 3000, 0);
    console.log("Remaining Fee:", yearlyDue);
}


// Task 3 - Do While Loop

console.log("Do While Loop");

let attempt = 0;
let successAttempt = 3;

do {
    attempt++;

    if (attempt === successAttempt) {
        console.log("Attempt " + attempt + ": paid");
    } else {
        console.log("Attempt " + attempt + ": failed");
    }

} while (attempt < 5 && attempt !== successAttempt);


// Test 2

console.log("Test 2");

attempt = 0;
successAttempt = 7;

do {
    attempt++;

    if (attempt === successAttempt) {
        console.log("Attempt " + attempt + ": paid");
    } else {
        console.log("Attempt " + attempt + ": failed");
    }

} while (attempt < 5 && attempt !== successAttempt);


// Task 4 - For...of Loop

console.log("For...of Loop");

for (let fee of fees) {
    if (fee < 1500) {
        continue;
    }

    console.log("Fee:", fee);
}


// forEach Loop

console.log("forEach Loop");

fees.forEach(function(fee) {
    if (fee < 1500) {
        return;
    }

    console.log("Fee:", fee);
});
