// Date

let myDate = new Date()

console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toLocaleString());
console.log(typeof(myDate));



let myCreatedDate = new Date(2001, 2, 7)
console.log(myCreatedDate.toDateString());




let anotherCreatedDate = new Date("04-07-2001")
console.log(anotherCreatedDate.toDateString());

console.log(anotherCreatedDate.getTime());





let myTimeStamp = Date.now()
console.log(myTimeStamp);

console.log(myTimeStamp / 1000);
console.log(Math.floor(myTimeStamp / 1000));





let newDate = new Date()
console.log(newDate.getDay());
console.log(newDate.getMonth());
console.log(newDate.getFullYear());



formatDate = newDate.toLocaleDateString("default", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
})

console.log(formatDate);












