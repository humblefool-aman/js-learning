// Date - represent a moment in time (from 1jan, 1970)

let myDate = new Date()
console.log(typeof myDate)      // type of Date - Object


// display complete Date object
console.log(myDate)

// convert into readable string containing date, time, and timezone.
console.log(myDate.toString())

// Returns only the date portion in a readable format.
console.log(myDate.toDateString())

// Converts the date into ISO 8601 format
console.log(myDate.toISOString())

// Returns the date in JSON-compatible ISO format.
console.log(myDate.toJSON())

// Returns the date according to the specified or default locale.
console.log(myDate.toLocaleDateString())

// Returns both date and time according to the specified locale.
console.log(myDate.toLocaleString())

// Returns only the time according to the specified locale.
console.log(myDate.toLocaleTimeString())

// Returns the time along with timezone information.
console.log(myDate.toTimeString())

// -------------------------------------------------------------------------------------
// Different ways to create Date

let myCreatedDate = new Date(2026,0,19)
console.log(myCreatedDate.toDateString())

let myCreatedDate1 = new Date(2026,11,23,5,23)
console.log(myCreatedDate1.toLocaleString())

let myCreatedDate2 = new Date("2026-01-23")
console.log(myCreatedDate2.toLocaleDateString())

//---------------------------------------------------------------------------------------

let myTimeStamp = Date.now()
console.log(myTimeStamp)

console.log(myCreatedDate2.getTime())           // in ms

// convert to seconds - used for comparision
console.log(Math.floor(myCreatedDate2.getTime()/1000))

//------------------------------------------------------------------------------------------

let newDate = new Date()
console.log(newDate)
console.log(newDate.getMonth()+1)           //bcz it start with 0
console.log(newDate.getDay())
console.log(newDate.getHours())

console.log(
    newDate.toLocaleString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    })
);