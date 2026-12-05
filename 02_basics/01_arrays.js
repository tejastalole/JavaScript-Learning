// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeros = ["spiderman", "shaktiman", "batman"]



const myArr2 = new Array(1, 2, 3, 4)
console.log(myArr2[1]);



// array methods

const newArray = [10, 20, 30, 40]
newArray.push(70);
console.log(newArray);

newArray.pop()
console.log(newArray);

newArray.unshift(99)
console.log(newArray);

newArray.shift()
console.log(newArray);

let presentValue = newArray.includes(33)
console.log(presentValue);

let positionValue = newArray.indexOf(30)
console.log(positionValue);






const joinArray = newArray.join()

console.log(newArray);
console.log(typeof(newArray));

console.log(joinArray);
console.log(typeof(joinArray));








const originalArray = [11, 22, 33, 44, 55, 66, 77]

// slice  : slice will gives the sub array but does not change the original array      
// splice : splice will gives the sub array but it change the original array          

console.log(`before slice : ${originalArray}`);
const sliceArray = originalArray.slice(1, 4)   // return index 0 include to 4 exclude
console.log(sliceArray);
console.log(`after slice : ${originalArray}`);


console.log("--------------------------------------");


console.log(`before splice : ${originalArray}`);
const spliceArray = originalArray.splice(2, 4)  // return 4 elements from index 2
console.log(spliceArray);
console.log(`after splice : ${originalArray}`);

