// Create a new array, filter with even numbers and multiply that with 3 and summ them
var marks = [2,3,5,6,12,45,9,7,62,44]
console.log(marks);

//console.log(marks.filter(num=>num%2==0).map(mul=>mul*3).reduce((summ, val)=>summ+val,0))

/*var even_marks = marks.filter(num=>num%2==0)
console.log(even_marks);

var mul_marks = even_marks.map(num=>num*3)
console.log(mul_marks)

var summ_marks = mul_marks.reduce((summ, val)=>summ+val, 0)
console.log(summ_marks);*/

//Sorting in Array

//Strings

// let arr = ["babana","sai","laddu","apple"]
// console.log(arr.sort())
// console.log(arr.reverse())

// console.log(marks.sort((a,b)=>a-b))
// console.log(marks.sort((a,b)=>b-a))

// function add(a,b){
//     return a+b
// }

// let summ = add(5,8)
// console.log(summ)

// let summ1 = function(a,b){
//     return a+b
// }

// console.log(summ1(4,8))

// let summ2 = (a,b)=>a+b
// console.log(summ2(7,8))




// String Methods

// let day = "Satdaurday"

// console.log(day.length)
// console.log(day.slice(2,5))
// console.log(day[2])
// console.log(day.split("r"))

// let d1 = "25"
// let d2 = "14"
// console.log(parseInt(d1) - parseInt(d2))      // parseInt() ---> convert String num into Integer 

// console.log(day.indexOf("day"))

// let str = "sundaymondaytuesdaywednesdaythursdayfridaysaturday"

// let count = 0
// let val = str.indexOf("day")
// while(val!=-1){
//     count++
//     val = str.indexOf("day",val+1)
// }
// console.log(count)


//Object: it is collection of properties

let person = {
    firstname: "Sai",
    secondname: "Krishna",
    age: 24,
    pincode: 560048,
    fullname: function(){
        return this.firstname+this.secondname
    }
}

// console.log(person.firstname)
// console.log(person["secondname"])
// person.gender = "Male"
// console.log(person)
// delete person.gender
// console.log(person)
// console.log("gender" in person)

console.log(person.fullname());

for(let key in person){
    console.log(key,":", person[key])
}