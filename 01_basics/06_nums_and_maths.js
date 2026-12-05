const score = 400
console.log(score);


const balance = new Number(100)
console.log(balance);


console.log(balance.toString().length);
console.log(balance.toFixed(2));


const otherNumber = 123.8765
console.log(otherNumber.toPrecision(4));


const hundreads = 1000000
console.log(hundreads.toLocaleString("en-IN"));


// ++++++++++++++++++++++ Maths ++++++++++++++++++++++

console.log(Math);
console.log(Math.abs(-4));
console.log(Math.ceil(7.6));
console.log(Math.floor(6.4));
console.log(Math.max(13, 25, 78, 56, 11));
console.log(Math.min(34, 23, 56, 24, 64));


console.log(Math.random());
console.log((Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10 + 1));



const min = 1
const max = 10

console.log(Math.floor(Math.random() * (max - min + 1) + min));












