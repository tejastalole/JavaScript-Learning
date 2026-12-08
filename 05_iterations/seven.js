const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums = myNumbers.map( (nums) => nums + 10)
// console.log(newNums);



// const newNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const updatedNums = []

// newNumbers.forEach( (num) => {
//     updatedNums.push(num + 10)
// })
// console.log(updatedNums);




numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const updatedArr = numArr.map( (nums) => nums + 5).map( (nums) => nums * 2 ).filter( (nums) => nums >= 20 )
console.log(updatedArr);

