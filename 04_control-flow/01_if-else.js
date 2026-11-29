// If

const age = 25

if(age >= 18){
    console.log("Eligible to Vote !!")
}

// Comparision : ==, < , <=, >, >=, !=, ===

if(2=="2"){
    console.log("Executed !!")
}


// if-else

if (age >= 18) {
console.log("You can vote");
} else {
    console.log("You cannot vote");
}


// if-else-if-else

const marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} 
else if (marks >= 75) {
    console.log("Grade B");
} 
else if (marks >= 50) {
    console.log("Grade C");
} 
else {
    console.log("Fail");
}


// Nested If

const age1 = 22;
const hasLicense = true;

if (age1 >= 18) {
    if (hasLicense) {
        console.log("You can drive");
    } else {
        console.log("You need a driving license");
    }
} else {
    console.log("You are underage");
}


/* --------------------------------------------------------------------------------------
Logical Operators
        - && : AND (both condition to be true)
        - || : OR (any one of the condition true)
        - !  : 
--------------------------------------------------------------------------------------*/

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}
