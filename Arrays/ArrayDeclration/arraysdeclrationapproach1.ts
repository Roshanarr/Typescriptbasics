let names:String[]=["John","Smith","Peter","Scott"]
//to print values in the console
//console.log(names)
//for loop
for(let i=0;i<=names.length;i++){
    console.log(names[i])
}
//for in loop
for(let j in names){
    console.log(names[j])
}
//for in loop
for(let values of names){
    console.log(values)
}