const tinderUser = Object()
// console.log(tinderUser);

tinderUser.id = "123abc"
tinderUser.name = "Bob"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser)); 
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty("isLogged"));






const regularUser = {
    email : "tejas@gmail.com",
    fullName : {
        userFullname : {
            firstName : "Tejas",
            lastName : "Talole"
        }

    }
}

// console.log(regularUser.fullName.userFullname.firstName);



obj1 = {1 : "a", 2 : "b"}
obj2 = {3 : "a", 4 : "b"}
obj5 = {5 : "a", 6 : "b"}

// console.log(Object.assign({}, obj1, obj2));

const obj3 = {...obj1, ...obj2, ...obj5};
// console.log(obj3);








const multipleUser = [
    {
        id : 1,
        name : "Tejas"
    },
    {
        id : 2,
        name : "Pancham"
    },
    {
        id : 3,
        name : "Prashant"
    },
    {
        id : 4,
        name : "Ram"
    }
]

// console.log(multipleUser[2]["name"]);








const course = {
    courseName : "js in hindi",
    price : "999",
    courseInstructor : "Tejas "
}


// const {courseInstructor} = course
// const {courseName} = course

// console.log(courseInstructor, courseName);
