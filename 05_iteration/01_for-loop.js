
/*
For loop :
    - Used when we know how many times we want to execute a block of code.
    - for (initialization; condition; update){}

*/


for(let index = 0; index < 5; index++ )
{
    const element = index+1;
    if(element == 3)
    {
        console.log(`${element} is best number !!`)
    }
    console.log(element)
}    


// Nested for loop
for(let i=1; i<=3; i++)
{
    console.log(`Outer loop value: ${i}`);
    for(let j=1; j<=10; j++)
    {
        console.log(i+'*'+j+' = '+ i*j);
    }
}

// for loop with array
let myArray = ["flash", "batman", "superman"]

for (let index = 0; index < myArray.length; index++) 
{
    const element = myArray[index];
    console.log(element);
    
}


//--------------------------------------------------------------------------------------

console.log("----------------------------------------------------------")
// break : immediately terminates a loop or switch statement.
for (let i = 1; i <= 5; i++) 
{
    if (i === 3) {
        break;
    }

    console.log(i);
}


console.log("----------------------------------------------------------")
// continue : skips the current iteration and moves to the next iteration.
for (let i = 1; i <= 5; i++) 
{
    if (i === 3) {
        continue;
    }

    console.log(i);
}



//--------------------------------------------------------------------------------------

// False : false, 0, -0, 0n, "", null, undefined, NaN
// True : "Hello", "0", "false", [], {}, 42, -1