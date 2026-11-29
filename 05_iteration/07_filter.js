/*

    Filter() - filter element from an array
    The filter() method creates a new array containing only those elements that satisfy a given condition.
        - Returns a new array.
        - Does not modify the original array.
        - Returns all elements for which the condition is true.

    Important: filter() returns elements, not just true or false.
*/


// filter array
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
});

console.log(evenNumbers); 



// filter object
const users = [
    { name: "Aman", age: 22, gender : "M" },
    { name: "Rahul", age: 17, gender : "M" },
    { name: "John", age: 25, gender : "F" },
    { name: "Sam", age: 15, gender : "F" }
];

// implicit return
let adults = users.filter((id) => (id.age >= 18))
console.log(adults);

// explicit return
adults = users.filter((id) => {
    return id.age>=18 && id.gender==='F'
})
console.log(adults);
