/*
    ==================================================
    OBJECT DESTRUCTURING
    ==================================================

    Destructuring allows us to extract values from an object
    and store them in variables using a shorter syntax.

    Without destructuring:
        const name = course.name;
        const price = course.price;

    With destructuring:
        const { name, price } = course;
*/


console.log("=".repeat(50));
console.log("1. BASIC OBJECT DESTRUCTURING");
console.log("=".repeat(50));

const course = {
    courseName: "JavaScript",
    price: 999,
    courseInstructor: "Aman"
};

// Extract properties with the same names as the object keys.
const { courseName, price, courseInstructor } = course;

console.log("Course name:", courseName);
console.log("Price:", price);
console.log("Instructor:", courseInstructor);

//------------------------------------------------------------------------------------

console.log("\n" + "=".repeat(50));
console.log("2. RENAMING A DESTRUCTURED PROPERTY");
console.log("=".repeat(50));

/*
    Syntax:
        const { propertyName: newVariableName } = object;

    The original property name is used on the left side.
    The new variable name is used on the right side.
*/

const {courseName: name,price: coursePrice,courseInstructor: instructor} = course;

console.log("Course name:", name);
console.log("Course price:", coursePrice);
console.log("Instructor:", instructor);

//------------------------------------------------------------------------------------

console.log("\n" + "=".repeat(50));
console.log("3. DEFAULT VALUES");
console.log("=".repeat(50));

/*
    A default value is used when a property:
    - Does not exist.
    - Has the value undefined.
*/

const student = {
    name: "Riya",
    age: 20
};

const {
    name: studentName,
    age,
    city = "Not specified",
    course: studentCourse = "Not enrolled"
} = student;

console.log("Student name:", studentName);
console.log("Age:", age);
console.log("City:", city);
console.log("Course:", studentCourse);

//------------------------------------------------------------------------------------

console.log("\n" + "=".repeat(50));
console.log("4. DESTRUCTURING INSIDE A FUNCTION");
console.log("=".repeat(50));

/*
    Object destructuring can be used directly in a function parameter.
    It makes it clear which properties the function expects.
*/

function displayBook({ title, author, price: bookPrice }) {
    console.log(`Title: ${title}`);
    console.log(`Author: ${author}`);
    console.log(`Price: ${bookPrice}`);
}

const book = {
    title: "JavaScript Basics",
    author: "Aman",
    price: 499
};

displayBook(book);

//------------------------------------------------------------------------------------

console.log("\n" + "=".repeat(50));
console.log("5. NESTED OBJECT DESTRUCTURING");
console.log("=".repeat(50));

const user = {
    id: 101,
    fullName: {
        firstName: "Aman",
        lastName: "Negi"
    },
    address: {
        city: "Kotdwara",
        state: "Uttarakhand"
    }
};

// Extract nested values by matching each nested object structure.
const {
    id,
    fullName: { firstName, lastName },
    address: { city: userCity, state }
} = user;

console.log("User ID:", id);
console.log("Full name:", firstName, lastName);
console.log("City:", userCity);
console.log("State:", state);

//------------------------------------------------------------------------------------

console.log("\n" + "=".repeat(50));
console.log("6. REST OPERATOR");
console.log("=".repeat(50));

/*
    The rest operator (...) collects the remaining properties
    that were not destructured into a new object.
*/

const mobile = {
    brand: "Samsung",
    model: "Galaxy",
    price: 25000,
    color: "Black"
};

const { brand, model, ...mobileDetails } = mobile;

console.log("Brand:", brand);
console.log("Model:", model);
console.log("Remaining details:", mobileDetails);


/*
    {}  = Object destructuring
    []  = Array destructuring
    :   = Rename a property
    =   = Set a default value
    ... = Collect remaining properties or values
*/
