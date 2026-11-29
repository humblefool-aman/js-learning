//----------------------------------------------------------------------------------------
// Passing different data type as arguments
//----------------------------------------------------------------------------------------

// Passing Object as Argument

const user = {
    username : "Aman",
    age: 24
}

function a1(anyobject){
    console.log(`Username is ${anyobject.username} & age is ${anyobject.age}`)
}

// Passing object
a1(user)

// Passing object values directly in argument
a1({
    username : "sam",
    age : 32
})


console.log("\n-----------------------------------------------------------------")
//------------------------------------------------------------------------------------------
// Passing array as Argument

const oldArr = [3,4,6,8]

function returnSecondValue(getarr){
    return getarr[1];
}

console.log("Value placed at Second Postion in oldArr: ", returnSecondValue(oldArr))
console.log("Value placed at Second Postion in newArr: ", returnSecondValue([1,5,4,0]))


console.log("\n-----------------------------------------------------------------")
//------------------------------------------------------------------------------------------
// Passing Multiple Arguments Using Rest Parameters

function add(...numbers) {
    console.log(numbers);
}

add(10, 20, 30, 40, 50);


console.log("\n-----------------------------------------------------------------")
//------------------------------------------------------------------------------------------
// What Happens When We Pass More or Fewer Arguments?

// Passing fewer Arguments
function add(a, b) {
    console.log(a+b);
}
add(10);


// Passing More Arguments - The extra arguments are not assigned to named parameters.
function add(a, b) {
    console.log(a, b);
}
add(10, 20, 30, 40);
