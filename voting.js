let personAge = 20;
let isRegistered = true;

if (personAge >= 18 && isRegistered) {
    console.log("You may vote.");
} 
else if (personAge >= 18 && !isRegistered) {
    console.log("You are old enough but not registered.");
} 
else {
    console.log("You are not old enough to vote.");
}
