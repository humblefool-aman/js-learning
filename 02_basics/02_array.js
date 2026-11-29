
const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "batman", "flash"]

// pushing 1 arr into anohter using push() - array inside array
marvel_heros.push(dc_heros)
console.log(marvel_heros)

console.log("Index 1 : ", marvel_heros[1])
console.log("Index 3 : ", marvel_heros[3])

// it act as 2d array
console.log("Accesing inside element 3 at index 0 : ", marvel_heros[3][0])
console.log("Accesing inside element 3 at index 2 : ", marvel_heros[3][2])

// ------------------------------------------------------------------------------
console.log("\n-----------------------------------------------------")

const m_heros = ["thor", "ironman", "spiderman"]
const d_heros = ["superman", "batman", "flash"]

// Better ways - concat() : add element by element not whole array
a_heros = m_heros.concat(d_heros)
console.log("Merging using concat : ",a_heros)

// ---------------------------------------------------------------------------------
console.log("\n-----------------------------------------------------")

// Best ways - spread operator : can merge multiple arrays
all_new_heros = [...m_heros, ...d_heros]
console.log("Merging using spread : ",all_new_heros)

// ----------------------------------------------------------------------------------
console.log("\n-----------------------------------------------------")

// flat()
const another_array = [1,2,3,[4,5,6],7,[8,3,[1,4]]]
const real_another_array = another_array.flat(3)        // depth as parameter
console.log("Flatening the array : ", real_another_array)

/* ----------------------------------------------------------------------------------
    - Array.isArray() : checks whether a given value is an array or not.
    - Array.from() : creates a new array from an iterable or array-like object.
            ** Strings, Sets, Maps (produces arrays of entries), NodeLists, Array-like objects
    - Array.of() : creates a new array using the arguments passed to it.
 ----------------------------------------------------------------------------------*/
console.log("\n-----------------------------------------------------")

// sometime we get data in different format but we want it in array, how to do it :
console.log("Checking if data is array : ", Array.isArray("Rajesh"))
console.log("Convert string into array : ", Array.from("Rajesh"))
console.log("Convert set into array : ", Array.from(new Set([1, 2, 3, 4, 5])))

// it give empty array in case of object if not specified (key or values which one to convert into array)
console.log("Convert Object into array without specifying : ", Array.from({name : "Aman"}))

// ----------------------------------------------------------------------------------
console.log("\n-----------------------------------------------------")

let s1 = 100;
let s2 = 200;
let s3 = 300;

console.log("Convert multiple variable into array : ", Array.of(s1,s2,s3))
console.log("Convert different type of variable into array : ", Array.of(11,"xzy",true))