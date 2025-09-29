// const coding = ["js","c","ruby","cpp"]

// const values = coding.forEach((item) => {
//     console.log(item);
    

// })

// console.log(values);  return undefined 

// const num = [1,2,3,4,5,6,7,8,9,]
// const newNums = num.filter((num) =>  num > 4)
// console.log(newNums)

// const num1 = [1,2,3,4,5,6,7,8,9,]
// const newNums1 = num1.filter((num) =>  {return num > 4})
// console.log(newNums1)

// const myNumbers = [1,2,3,4,5,6,7,8]

// const newNums = myNumbers.map( (num) => {return num + 10 })
// console.log(newNums)


const myNums = [1,2,3,4]

const myTotal = myNums.reduce(function (acc,currval){
    console.log(`acc: ${acc} and currval: ${currval}`);
    
    return acc + currval 
}, 0)

console.log(myTotal)