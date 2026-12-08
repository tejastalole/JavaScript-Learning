const myNums = [1, 2, 3, 4]

// const myTotal = myNums.reduce( function (acc, currval){
//     console.log(`acc : ${acc}, curval : ${currval}`);
    
//     return acc + currval
// }, 0)


// const myTotal1 = myNums.reduce( (acc, curval) => acc + curval ,0)

// console.log(myTotal1);



const shoppingCart = [
    {
        itemname : "Data Science Course",
        price : 9999
    },
    {
        itemname : "Full Stack Course",
        price : 4999
    },
    {
        itemname : "Data Analytics Course",
        price : 7999
    },
    {
        itemname : "Cloud Enginnering Course",
        price : 4999
    },
    {
        itemname : "Web Developement Course",
        price : 8999
    },
   
]

const totalShoppingCart = shoppingCart.reduce( (acc, item) => (acc + item.price), 0)
console.log(totalShoppingCart);



