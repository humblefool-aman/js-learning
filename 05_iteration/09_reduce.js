/*

    reduce() – Reduce an array to a single value
    The reduce() method executes a callback function on every element and accumulates the result into a single value.

    It is commonly used for:
        - Calculating the sum of numbers.
        - Calculating averages.
        - Finding the maximum or minimum.
        - Counting occurrences.
        - Grouping data.

    Syntax :
            array.reduce((accumulator, currentValue) => {
                return accumulator + currentValue;
            }, initialValue);

    | Parameter      | Meaning                                      |
    |---------------|----------------------------------------------|
    | accumulator   | Stores the accumulated result                |
    | currentValue  | Current element being processed              |
    | initialValue  | Starting value of the accumulator             |

*/


const arr1 = [1,2,3,4,5];

const ini_value = 0;
const sum1 = arr1.reduce(
    (acc, curr) => {
        return acc + curr;
    }, ini_value
);

console.log(sum1)

/*
How reduce works internally:

    Reduce execution:
    accumulator <= ini_value = 0

    Accumulator  0  +  Current  1  =  New result  1
    Accumulator  1  +  Current  2  =  New result  3
    Accumulator  3  +  Current  3  =  New result  6
    Accumulator  6  +  Current  4  =  New result  10
    Accumulator  10 +  Current  5  =  New result  15

    Final result: 15

*/

//--------------------------------------------------------------------------------

// Implicit return
const arr2 = [1,2,3,4,5,6,7];

const sum2 = arr2.reduce((acc, curr) => (acc + curr), 0)

console.log(sum2)


//---------------------------------------------------------------------------------

// reduce with objects
const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, curr) => (acc + curr.price), 0)
console.log(priceToPay)


//---------------------------------------------------------------------------------------
// Chaining filter(), map(), and reduce()
//--------------------------------------------------------------------------------------

const products = [
    { name: "Laptop", price: 500 },
    { name: "Mouse", price: 50 },
    { name: "Keyboard", price: 150 },
    { name: "Monitor", price: 300 }
];

const totalPrice = products
                    .filter((product) => product.price > 100)
                    .map((product) => product.price)
                    .reduce((acc, curr) => acc + curr, 0);

console.log(totalPrice);

// Output: 950






/*
--------------------------------------------------------------------------------------------
Differnce between filter(), map(), reduce()
--------------------------------------------------------------------------------------------

| Feature                  | filter()             | map()              | reduce()           |
|--------------------------|----------------------|--------------------|--------------------|
| Purpose                  | Filter elements      | Transform elements | Accumulate values  |
| Returns                  | New array            | New array          | Any value          |
| Number of elements       | 0 to original length | Same as original   | Usually one result |
| Callback returns         | Boolean condition    | Transformed value  | Accumulated value  |

*/