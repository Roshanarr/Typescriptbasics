function add(a:string,b:string):string
function add(a:number,b:number):string
function add(a:any,b:any):any{
    return a+b
}
let resultsum=add("Hello","World")
console.log(resultsum)
let resultadd=add(10,15)
console.log(resultadd)


