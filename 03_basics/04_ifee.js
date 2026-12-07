// Immediately Invoked Function Expressions (IIFE)


(function chai() {
    // named IFEE
    console.log(`DB CONNECTED`);
})();


(() => {
    // withoutname IFEE
    console.log(`DB CONNECTED TWO`);
})();


((name) => {
    console.log(`DB CONNECTED ${name}`);
    
})("Tejas")


