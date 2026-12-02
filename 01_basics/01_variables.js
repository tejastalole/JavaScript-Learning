const accountId = 14562
let accountEmail = "tejas@gmail.com"
var accountPassword = "12345"
accountCity = "Pune"
let accountState;


// accountId = 7 not allowed

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

console.log(accountId);

accountEmail = "test@gmail.com"
accountPassword = "787887"
accountCity = "Mumbai"


console.table([accountEmail, accountPassword, accountCity, accountState])