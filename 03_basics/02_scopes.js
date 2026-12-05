const a = 10
let b = 20
var c = 30

console.log(`OUTER c: ${c}`);


if(true) {
    const a = 11
    let b = 22
    var c = 33
    console.log(`INNER c: ${c}`);
    
}


console.log(a);
console.log(b);
console.log(c);



