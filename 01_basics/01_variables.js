const accountId = 1286863
let accountEmail = "khan@parking.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;
 
// accountId = 57997 //not allowed
accountEmail = "khan@google.com"
accountPassword = "121122"
accountCity = "Bangalore"

console.log(accountId);

/*
Prefer not to use var beacuse of issue in block of acope and functional scope
*/

console.table([accountId, accountEmail, accountCity, accountPassword, accountState])

