class Person{
    fname:string
    contactNumber:string

    //constructor
constructor(fname:string,contactNumber:string){
    this.fname=fname
    this.contactNumber=contactNumber
}
}
let person1= new Person("Rosh","123456789")
console.log(person1)
console.log(person1.fname)
console.log(person1.contactNumber)
