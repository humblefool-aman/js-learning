
// loop in object : for...in loop
// for...in → Iterates over keys.

const myObj = {
    js : "javascript",
    cpp : "c++",
    rb : "ruby",
    java : "java"
}

for(const key in myObj)
{
    console.log(`${key} shortcut is for : ${myObj[key]}`)
}

//--------------------------------------------------------------------------------

// Checking for...in loop for arrays

const lang = ["js", "rb", "py", "c++", "java"]

for(const key in lang)
{
    console.log(key + " :- " + lang[key])
}


//--------------------------------------------------------------------------------

// Checking for...in loop for maps

// Cannot iterate in maps as they are not iterable
const map = new Map();
map.set('In', "India")
map.set('US', "United States")
map.set('Fr', "France")

/*
for(const key in map)
{
    console.log("Key is : ", key)
}
*/