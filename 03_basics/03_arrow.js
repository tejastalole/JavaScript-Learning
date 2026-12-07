const user  = {
    username : "Tejas",
    price : 199,

    welcomeMessage : function() {
        console.log(`${this.username} welcome to website`);
        // console.log(this);
        
    }
}

// user.welcomeMessage()
// user.username = "Bob"
// user.welcomeMessage()


// console.log(this);




// function one() {
//     let username = "Tejas"
//     console.log(this.username);
// } 

// one()



// const chai = () => {
//     let username = "Tejas"
//     console.log(this);
// }

// chai()



// let add = (num1, num2) => {
//     return num1 + num2
// }
// console.log(add(5, 6));


// let add = (num1, num2) => (num1 + num2)
// console.log(add(6, 7));


// let add = (num1, num2) => num1 + num2
// console.log(add(8, 9));



let name = () => ({username : "Tejas"})
console.log(name());













