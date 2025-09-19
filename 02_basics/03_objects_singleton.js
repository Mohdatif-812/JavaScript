const tinderUser = new Object()
// const tinderUser = {}

tinderUser.id = "123acb"
tinderUser.name = "Atif"
tinderUser.isLoggedIn = true

// console.log(tinder

const regularUser = {
    email:"kan@123",
    fullName:{
        firstName:"Atif",
        lastName:"khan"
    }
}    

// console.log(regularUser.fullName.firstName)

const obj1 = {1: "atif", 2: "khan"}
const obj2 = {3:"Mohd", 4:"Khan"}

const obj3 = Object.assign({}, obj1, obj2 )
// console.log(obj3)

const obj4 = {...obj1, ...obj2, ...regularUser}
// console.log(obj4)

// console.log(tinderUser.hasOwnProperty("isLoggedIn"))

const course ={
    courseName :"js in hindi",
    courseFee :"999",
    courseInstructor:"Hitesh"

}

console.log(course.courseName)

const {courseInstructor: instructor} = course /* when we print a value multiple time then we will use this */
console.log(instructor)

 