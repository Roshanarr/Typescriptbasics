class Student1{
    //read only 
    readonly StudentId:number
    name:string
    //optional
    email?:string
    static schoolname:string="Greenwood"

    constructor(sid:number,sname:string,email?:String){
        this.StudentId=sid
        this.name=sname
        this.email=email
    }
    //static method
    static changeSchoolname(newName:string):void{
        Student1.schoolname=newName
    }

    displayinfo():void{
        console.log("StudentId:",this.StudentId)
        console.log("StudentName:",this.name)
        if(this.email){
            console.log("Email",this.email)
        }
        else{
            console.log("Email not provided ")
        }
        console.log("School Name",Student1.schoolname)

    }
}

let s3=new Student1(101,"John")
let s4= new Student1(102,"Bob","bob@gmail.com")


s3.displayinfo()
s4.displayinfo()


Student1.changeSchoolname("balwin")
console.log("displaying new schoolname")

s3.displayinfo()
s4.displayinfo()