const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


const newArr = myNums.filter( (item) => ( item > 4) )
// console.log(newArr);


const newArr1 = myNums.filter( (item) => {
     return item > 4
})
// console.log(newArr1);



const myNums1 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
const newNums = []

myNums1.forEach( (item) => {
    if (item > 40) {
         newNums.push(item)
    }
})

// console.log(newNums);



const books = [
    {
        title: "The Alchemist",
        genre: "Fiction",
        publish: 1988,
        edition: 1
    },
    {
        title: "Atomic Habits",
        genre: "Self-Help",
        publish: 2018,
        edition: 2
    },
    {
        title: "Rich Dad Poor Dad",
        genre: "Finance",
        publish: 1997,
        edition: 3
    },
    {
        title: "The Psychology of Money",
        genre: "Finance",
        publish: 2020,
        edition: 1
    },
    {
        title: "Ikigai",
        genre: "Self-Help",
        publish: 2016,
        edition: 2
    },
    {
        title: "Wings of Fire",
        genre: "Autobiography",
        publish: 1999,
        edition: 4
    },
    {
        title: "The Great Gatsby",
        genre: "Classic Fiction",
        publish: 1925,
        edition: 1
    },
    {
        title: "Harry Potter",
        genre: "Fantasy",
        publish: 1997,
        edition: 5
    },
    {
        title: "Think and Grow Rich",
        genre: "Personal Development",
        publish: 1937,
        edition: 3
    },
    {
        title: "Deep Work",
        genre: "Productivity",
        publish: 2016,
        edition: 1
    }
];


const userBook = books.filter( (bk)  => bk.genre === "Finance")
// console.log(userBook);


const userPublish = books.filter( (bk) => {return bk.publish > 2000} )
// console.log(userPublish);


const userFavBook = books.filter( (bk) => bk.genre === "Finance" && bk.publish === 2020 )
console.log(userFavBook);



















