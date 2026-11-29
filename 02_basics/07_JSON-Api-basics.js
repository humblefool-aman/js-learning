/*
    ==================================================
    JSON AND API BASICS
    ==================================================

    JSON = JavaScript Object Notation
    - A text format used to store and exchange data.
    - JSON works with JavaScript, but it is also used by many other languages.
    - JSON is different from a JavaScript object.

    API = Application Programming Interface
    - A way for one application to communicate with another application.
    - A web API usually sends and receives JSON over HTTP.

    DPI = dots per inch
    - This is a screen or print resolution unit.
    - DPI is unrelated to JSON and web APIs.
*/


console.log("=".repeat(60));
console.log("1. JSON DATA TYPES");
console.log("=".repeat(60));

/*
    Valid JSON value types:

    +----------------------+------------------------------+
    | JSON Type            | Example                      |
    +----------------------+------------------------------+
    | String               | "Aman"                       |
    | Number               | 25, 99.5                     |
    | Boolean              | true, false                  |
    | Object               | {"name": "Aman"}             |
    | Array                | ["HTML", "CSS", "JavaScript"]|
    | Null                 | null                         |
    +----------------------+------------------------------+

    JSON strings and property names MUST use double quotes.
*/

const jsonString =
    '{"name":"Aman","age":25,"isLoggedIn":true,"skills":["HTML","CSS","JavaScript"],"address":null}';

console.log("JSON string:", jsonString);
console.log("Type of JSON string:", typeof jsonString);


console.log("\n" + "=".repeat(60));
console.log("2. JSON VS JAVASCRIPT OBJECT");
console.log("=".repeat(60));

/*
    +--------------------------------+---------------------------+
    | JavaScript Object              | JSON                      |
    +--------------------------------+---------------------------+
    | Key quotes are optional        | Key quotes are required   |
    | Supports functions             | Does not support functions|
    | Supports undefined             | Does not support undefined|
    | Can use single/double quotes   | Uses double quotes        |
    | Used inside JavaScript code    | Used for data exchange    |
    +--------------------------------+---------------------------+
*/

// JavaScript object: can be used directly in JavaScript.
const javaScriptObject = {
    name: "Aman",
    age: 25,
    isLoggedIn: true
};

// JSON string: only text. It is not a JavaScript object yet.
const validJsonString =
    '{"name":"Aman","age":25,"isLoggedIn":true}';

console.log("JavaScript object:", javaScriptObject);
console.log("JSON text:", validJsonString);


console.log("\n" + "=".repeat(60));
console.log("3. JSON.parse() - JSON TEXT TO JAVASCRIPT OBJECT");
console.log("=".repeat(60));

const parsedUser = JSON.parse(validJsonString);

console.log("Parsed object:", parsedUser);
console.log("Name:", parsedUser.name);
console.log("Age:", parsedUser.age);
console.log("Type after parsing:", typeof parsedUser);

/*
    JSON.parse() is useful when:
    - An API sends data as a JSON string.
    - Data was saved as JSON text in localStorage.

    JSON.parse() throws an error if the JSON text is invalid.
*/

const invalidJson = '{"name":"Aman", age:25}';

try {
    JSON.parse(invalidJson);
} catch (error) {
    console.log("JSON parse error:", error.message);
}


console.log("\n" + "=".repeat(60));
console.log("4. JSON.stringify() - JAVASCRIPT OBJECT TO JSON TEXT");
console.log("=".repeat(60));

// JS Object
const course = {
    name: "JavaScript",
    level: "Beginner",
    price: 999,
    isFree: false,
    topics: ["Objects", "Arrays", "JSON", "API"]
};

const courseJson = JSON.stringify(course);

console.log("JavaScript object:", course);
console.log("JSON text:", courseJson);
console.log("Type after stringifying:", typeof courseJson);

/*
    JSON.stringify() is useful when:
    - Sending data to an API using a POST request.
    - Saving JavaScript data as JSON text.
*/


console.log("\n" + "=".repeat(60));
console.log("5. NESTED OBJECTS AND ARRAYS");
console.log("=".repeat(60));

const apiResponse = {
    status: "success",
    page: 1,
    data: [
        {
            id: 1,
            name: "Aman",
            skills: ["HTML", "CSS", "JavaScript"]
        },
        {
            id: 2,
            name: "Riya",
            skills: ["Java", "SQL"]
        }
    ]
};

console.log("First user:", apiResponse.data[0].name);
console.log("First skill:", apiResponse.data[0].skills[0]);

apiResponse.data.forEach((user, index) => {
    console.log(`User ${index + 1}: ${user.name}`);
});



/*
" API REQUEST AND RESPONSE BASICS "

    Request:  Data sent from the client to the server.
    Response: Data sent from the server back to the client.

    +------------+---------------------------------------------+
    | Method     | Purpose                                     |
    +------------+---------------------------------------------+
    | GET        | Read or fetch data                          |
    | POST       | Send/create new data                        |
    | PUT        | Replace existing data completely           |
    | PATCH      | Update only selected parts of existing data|
    | DELETE     | Remove data                                 |
    +------------+---------------------------------------------+

    fetch(url, options) sends an HTTP request.

    Important response parts:
    - response.ok: true for successful HTTP status codes.
    - response.status: numeric status such as 200 or 404.
    - response.json(): converts the JSON response body into a JavaScript object.
*/


/*
" COMMON HTTP STATUS CODES "

    +------------+-----------------------------+
    | Status     | Meaning                     |
    +------------+-----------------------------+
    | 200        | OK - request succeeded      |
    | 201        | Created - data was created  |
    | 400        | Bad Request - invalid input |
    | 401        | Unauthorized - login needed |
    | 404        | Not Found - resource missing|
    | 500        | Server Error                |
    +------------+-----------------------------+
*/

/*
" COMPLETE API DATA FLOW "

    JavaScript Object
           |
           | JSON.stringify()
           v
    JSON Text in POST request
           |
           v
    Server receives and processes request
           |
           v
    Server sends JSON response
           |
           | response.json() / JSON.parse()
           v
    JavaScript Object
*/

