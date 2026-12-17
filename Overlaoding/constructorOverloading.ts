class Calculator{
    constructor()//default constructot
    constructor(a:number,b:number)//parametreised constructor 

    constructor(a?:number,b?:number){
        if(a!==undefined && b!==undefined){
            console.log(a+b)
        }
        else{
            console.log("default contcrutor")
        }
    }
}
let s5=new Calculator(10,20)
let s6=new Calculator()
