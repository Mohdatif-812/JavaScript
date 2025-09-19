// console.log(2 > 1);



console.log(null > 0)
console.log(null == 0)
console.log(null >= 0)
console.log(null < 0)

// ===
console.log("2" === 2);





//****************Memory in Js****************/
// stack(Primitive), heap(Non-Primitive)

let myYoutubeNAME = "KhanAtif"

let anotherName = myYoutubeNAME

console.log(anotherName)

let userOne = {
    email:"user@gmailcom",
    upi:"user@ybl"
}

let userTwo = userOne

userTwo.email = "atif@google.com"


console.log(userOne)
console.log(userTwo)