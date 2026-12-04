// Primitive

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt


const score = 100
const scoreValue = 100.3


const isLoggedIn = false
const outsideTemp = null
let userEmail

const id = Symbol("234")
const anotherId = Symbol("234")

console.log(typeof(id));
console.log(typeof(anotherId));

console.log(id === anotherId);


// const bigNumber = 87636689324698324234n




// Reference (Non primitive)

// Array, Objects, Functions


const heros = ["shaktiman", "naagraj", "doga"]
console.log(heros);


let myObj = {
    name : "Tejas",
    age : 26,
}
console.log(myObj);


const myFunction = function() {
    console.log("Hello World");
}

console.log(typeof(heros));
console.log(typeof(myFunction));




// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Stack (Primitive) - gives copy
// Heap (Non-Primitive) - gives reference


let youtbeChannel = "MrBeast"

let anotherYtChannel = youtbeChannel
anotherYtChannel = "PewDiwPie"

console.log(youtbeChannel);
console.log(anotherYtChannel);






let userOne = {
    email : "MrBeast@google.com",
    upi : "mrbeast@ybl"
}

let userTwo = userOne
userTwo.email = "indianhacker@google.com"

console.log(userOne.email);
console.log(userTwo.email);


