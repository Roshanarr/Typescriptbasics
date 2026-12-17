let user={
    name:"Roshan",
    age:34,
    isActive:true,
    marks:[75,85,90],
    greet:function(){
        console.log("Hello Roshan")
    },
    address:{
        line1:"c123",
        apartName:"ragh",
        city:"Bengaluru",
        pincode:560038
    }

}
//accessing values in object
console.log(user.name)
//accessing marks array
console.log(user.marks)
console.log(user.marks[0])
//to print function greet
user.greet()
//to access nesting of objects
console.log(user.address.line1)
//traversing of objects
for(let key in user){
    console.log([key])
}
//to print key along with value
/*for(let key in user){
    console.log(key,'=',user[key])
}
    */