let mydate = new Date()
console.log(mydate)

// console.log(mydate.toString())
// console.log(mydate.toISOString)
console.log(mydate.toDateString())
console.log(mydate.toLocaleString())

// let myCreatedDate = new Date("2023-01-14")
// console.log(myCreatedDate)
// console.log(myCreatedDate.toDateString())
// console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()
console.log(Math.floor(myTimeStamp/1000))
