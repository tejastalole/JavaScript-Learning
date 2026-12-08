// Immediately Invoked Function Expressions (IIFE)


(function chai() {
    // named IIFE
    console.log(`DB CONNECTED`);
})();


(() => {
    // withoutname IIFE
    console.log(`DB CONNECTED TWO`);
})();


((name) => {
    console.log(`DB CONNECTED ${name}`);
    
})("Tejas")


