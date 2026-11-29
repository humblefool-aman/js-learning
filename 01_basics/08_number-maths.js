// Numbers - numeric type conatin integer, bigint and decimal numbers.

const score = 400;
console.log(score)
console.log(typeof score)

const balance = new Number(40) 
console.log(balance)
console.log(typeof balance)


console.log(score.toString())
console.log(balance.toString().length)

console.log(score.toFixed(2))   // no. of value after decimal

const num1 = 232.58389
console.log(num1.toPrecision(3));    // no of precise/significant digit

const num2 =  100000000;
console.log(num2.toLocaleString()); 


//---------------------------------------------------------------------------------
// Maths - defualt library with js
// JavaScript provides a built-in Math object that contains mathematical properties and methods.


console.log(Math);

console.log(Math.abs(-5))           // 5
console.log(Math.round(25.7))       // 26
console.log(Math.ceil(-5.6))        // -5
console.log(Math.ceil(5.2))         // 6
console.log(Math.floor(-5.66))      // -6
console.log(Math.floor(5.8))        // 5
console.log(Math.sqrt(49))          // 7
console.log(Math.pow(4,2))          // 16
console.log(Math.trunc(4.78))       // 4 - remove the decimal part

console.log(Math.min(3,8,4,1,7))    // return min
console.log(Math.max(3,8,4,1,7))    // return max

console.log(Math.random())          // provide a random value btw [0-1)
console.log(Math.random()*10)       // btw [0-10)
console.log(Math.floor(Math.random()*10)+1)   // btw [1-10]


const min = 10;
const max = 30;

// Formula to find any value between min and max value
console.log(Math.floor(Math.random() * (max-min+1)) + min)