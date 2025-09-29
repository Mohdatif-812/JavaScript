// var c = 300  used globally
let a = 300


if (true) {
    let a = 30
    const b = 40
    var c = 60
}

// console.log(a)
// console.log(b);
// console.log(c);


function one(){
    const username = "Atif"

    function two(){
        const website = "youtube"
        console.log(username)
    }
    // console.log(website)

     two()
    
}

one()





function addone(num){
    return num +1
}

console.log(addone(5))

// addtwo(5)
const addtwo = function(num2){
    return num2 + 2
}

console.log(addtwo(5))