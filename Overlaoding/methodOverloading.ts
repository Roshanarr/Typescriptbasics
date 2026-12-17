class Calculator1
{
    //method
    add(a:number,b:number):number
     add(a:number,b:number,c:number):number

     add(a:number,b:number,c?:number):number{
        if(c!==undefined){
            return a+b+c
        }
        return a+b
     }
}
let cal1= new Calculator1()
console.log(cal1.add(10,20))
console.log(cal1.add(10,20,30))