
// fetch (url) : built-in JavaScript function used to make HTTP requests to APIs.

/*
    - fetch() returns a Promise.
    - If the request succeeds, the Promise resolves with a Response object.
    - If the request fails due to network issues, the Promise rejects.
    - response.json() also returns a Promise because parsing the response body is asynchronous.
*/

async function getAllUsers1() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        const data = await response.json();
        console.log(data);

    } catch (error) {
        console.log("E: ", error);
    }
}

getAllUsers1();


// ---------------------------------------------------------------------------------------

// Promise Chaining
fetch('https://api.github.com/users/hiteshchoudhary')
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => console.log(error));


// =======================================================================================
// ASYNC/AWAIT VS PROMISE CHAINING
// =======================================================================================

/*
    +------------------------+--------------------------------+--------------------------------+
    | Aspect                 | Async/Await                    | Promise Chaining               |
    +------------------------+--------------------------------+--------------------------------+
    | Syntax                 | Uses async and await           | Uses .then()                   |
    | Error handling         | Commonly uses try...catch      | Commonly uses .catch()         |
    | Code structure         | Reads like sequential code     | Connects steps in a chain      |
    | Complex workflows      | Often easier to follow         | Can become harder to follow    |
    | Simple transformations | Also works well                | Often concise and direct       |
    | Foundation             | Built on Promises              | Uses Promises directly         |
    +------------------------+--------------------------------+--------------------------------+

    Both approaches handle asynchronous operations using Promises and can express
    equivalent workflows. Neither makes asynchronous work synchronous.
*/


// --------------------------------------------------------------------------------------------

// Better way : response.ok
// 

async function getAllUsers2() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getAllUsers2();