// singleton
// object literal


const mySym = Symbol("$")


const jsUser = {
    name : "Tejas",
    age : 26,
    "full name" : "Tejas Dilip Talole",
    [mySym] : "mykey1",
    location: "Pune",
    email: "tejas@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}


// console.log(jsUser["name"]);
// console.log(jsUser["full name"]);


// console.log(jsUser["mySym"]);
// console.log(typeof(jsUser["mySym"]));   // string
// console.log(jsUser[mySym]);

// console.log(jsUser);



// jsUser.email = "tejas@chatgpt.com"
// Object.freeze(jsUser)
// jsUser.email = "tejas@google.com"

// console.log(jsUser);




jsUser.greeting = function() {
    console.log(`Hello I am User`);
}

jsUser.greetingTwo = function() {
    console.log(`Hello I am ${this.name}`);
    
}


console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());

