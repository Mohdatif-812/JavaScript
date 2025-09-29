 function sayMyName(){
    console.log("A")
    console.log("t")
    console.log("i")
    console.log("f")
 }

 sayMyName()

function addtwonum(num1,num2){
   return num1 + num2
} 

const result = addtwonum(3,7)
// console.log(result);


function loginusermessage(username){
   if(!username){
      console.log("please enter a username")
      return 
   }
   return `${username} just loggedin`
}

const result2 = loginusermessage()
// console.log(result2);

function calculatecartprice(...cart1){
   return cart1
}

// console.log(calculatecartprice(2,"shoes","pen"))


const user = {
   username:"atif",
   price:199
}

function handledobject(anyobject){
   return `Username is ${anyobject.username} and price ${anyobject.price}`
}

console.log(handledobject(user))