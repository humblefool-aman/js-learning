// for...of loop
// for...of → Iterates over values.
// Used to iterate over iterable objects such as arrays, strings, maps, and sets.

console.log("----------------------------------------------------")
//----------------------------------------------------------------------------------

// array
const arr = [1,2,3,4,5]

for(const i of arr)
{
    console.log(i);
}

console.log("----------------------------------------------------")
//----------------------------------------------------------------------------------

// strings
const greeting = "Hello World !"

for(const i of greeting)
{
    console.log(`Each char is ${i}`)
}

console.log("----------------------------------------------------")
//----------------------------------------------------------------------------------

// maps - unique values + ordered
const map = new Map();
map.set('In', "India")
map.set('US', "United States")
map.set('Fr', "France")

console.log(map)

// simple way
for(const key of map)
{
    console.log("Key is : ", key[0])
    console.log("Value is : ", key[1])
}

// by destructuring
for(const [key, value] of map)
{
    console.log(key+ " :- "+ value)
}

console.log("----------------------------------------------------")
//----------------------------------------------------------------------------------

// object
const myObj = {
    name : "aman",
    age : "32",
    email : "aman@google.com"
}

/* Cannot iterate object by this way : 
        for (const [key, value] of myObject) 
        {
            console.log(key, ':-', value);    
        }
*/