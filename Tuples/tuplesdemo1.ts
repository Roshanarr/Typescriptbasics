let person: [string, number] = ["John", 101];
console.log(person[0]); // Output: John
console.log(person[1]); // Output: 101

//for loop
for (let i = 0; i < person.length; i++) {
    console.log(person[i])
}

for(let  key in   person){
    console.log(key)
}
//for of loop
for(let values of   person){
    console.log(values)
}