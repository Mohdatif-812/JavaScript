// singleton
// object.create


// object literals
const mysym = Symbol("key1")

const JsUser = {
    name : "Atif",
    age : 12,
    [mysym] : "key1",
    location : "jaipur",
    email : "atif@google.com",
    isLoggedIn : false,
    lastLoggedIn : ["monday","saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// // console.log(JsUser.mysym)
// console.log(typeof JsUser[mysym])

// JsUser.email = "Atif@chatgpt.com"
// Object.freeze(JsUser)

// console.log(JsUser.email)

JsUser.greeting = function(){
    console.log("HelloUser");
}

JsUser.greetingTwo = function(){
    console.log(`Hello js user, ${this.name}`);
}

// console.log(typeof JsUser.greeting)
console.log(JsUser.greeting())

console.log(JsUser.greetingTwo())

