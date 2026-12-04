const name = "Tejas"
const repoCount = 82

// Bad Approach
// console.log(name + repoCount + "Value");

// Good Approach

console.log(`name is ${name} and repo count is ${repoCount}`);


const gameName = new String("tejas-tt-com")

console.log(gameName[0]);

console.log(gameName.__proto__);

console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf("o"));
console.log(gameName.substring(1, 4));
console.log(gameName.slice(-10, -3));
console.log(gameName.replace("tt", "t2"));



const anotherGameName = "   Tetris   "

console.log(anotherGameName);
console.log(anotherGameName.trim());




const url = "https://tejas.com/tejas%20talole"

console.log(url.includes("tejas"));
console.log(url.replace("%20", "-"));




const fullName = "Tejas Dilip Talole"

const splitFullName = fullName.split(" ");
console.log(splitFullName[2]);














