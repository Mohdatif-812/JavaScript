/// Array

// const myArr = [1,3,6,"atif",true]
// const myHeroes = new Array("Loki","Grafan","Thor")

// console.log(myArr[0])
// console.log(myArr.length)

// myArr.push(8)
// myArr.pop()
// console.log(myArr)

// console.log(myArr.includes("atif"));
// console.log(myArr.indexOf(6))


// console.log("A", myArr)

// const myNewArr = myArr.slice(1,4)

// console.log(myNewArr)
// console.log("B", myArr)

// const myNewArr2 = myArr.splice(1,4)
// console.log(myNewArr2)
// console.log("C",myArr)

const my_Heros = ["thor", "iron","loki"]
const my_dc = ["super","flash","spider"]

// my_Heros.push(my_dc)

// console.log(myHeros)

const all_Heros = my_Heros.concat(my_dc)
console.log(all_Heros)

const all_new_heros = [...all_Heros, ...my_Heros]
console.log(all_new_heros)