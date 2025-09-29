// for of, for in, for each

// ["", "", ""]
// [{}, {}, {}]

const myArray = [1, 2, 3, 4]
for (const element of myArray) {
    console.log(element);

}

// Maps
const map = new Map()
map.set("IN", "India")
map.set("USA", "United States Of America")

// console.log(map);

for (const key of map) {
    console.log(key)
}

const myObject = {
    js: "javascript",
    cpp:"C++",
    rb:"Ruby",
    swift:"swift by apple"
}

// for (const key in myObject) {
//     console.log(myObject[key])
// // }

//for each loop

const coding = ["js","c","ruby","cpp"]

coding.forEach(function (item){
    //   console.log(item)
} )

coding.forEach( (item) =>{
   console.log(item)
})

coding.forEach((item, index, arr) => {
     console.log(item, index, arr)
})