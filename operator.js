let age = 16;
let hasTicket = true;
let isChaperoned = true;
let isVIP = false;

if (isVIP) {
    console.log("VIP access granted.");
}
else if (age >= 18 && hasTicket) {
    console.log("You may enter the concert.");
}
else if (age < 18 && hasTicket && isChaperoned) {
    console.log("You may enter with a chaperone.");
}
else {
    console.log("Entry denied.");
}

