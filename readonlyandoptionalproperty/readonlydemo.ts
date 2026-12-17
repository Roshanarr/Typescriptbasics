class Student{
    //read only 
    readonly StudentId:number
    name:string
    //optional
    email?:string
    //schoolname:string

    constructor(sid:number,sname:string,email?:String){
        this.StudentId=sid
        this.name=sname
        this.email=email
    }

    display():void{
        console.log("StudentId:",this.StudentId)
        console.log("StudentName:",this.name)
        if(this.email){
            console.log("Email",this.email)
        }
        /*else{
            console.log("Email not provided ")
        }*/

    }
}

let s1=new Student(101,"John")
let s2= new Student(102,"Bob","bob@gmail.com")

s1.display()
s2.display()