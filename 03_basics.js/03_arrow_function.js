const user = {
    username : "atif",
    price : 999,

    welcomeMessage : function(){
        console.log(`${this.username}, welcome to the website`)
        console.log(this);
        
    }
}

// user.welcomeMessage()
// user.username = "sammy"
// user.welcomeMessage()

// console.log(this);

// function one(){
//     let username = "atif"
//     console.log(this.username);
// }

// one()

// const chai = function(){
//     let useranme = "atif"
//     console.log(this.username)
// }

// chai()

// const chai = () => {
//     let useranme = "atif"
//     console.log(this)
// }

// chai()

// const addTwo = (num1,num2) => {
//     return num1 + num2
// }
// console.log(addTwo(5,9))

// Implicit return (agar he 1 hi line me retun karna h )
const addTwo = (num1,num2) => (num1 + num2)

console.log(addTwo(5,9))



