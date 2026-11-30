class Student{
    private name:string;
    private age: number;

    constructor(name:string, age: number){
        this.name =name;
        this.age =age;
    }
    displayDetail():void{
        console.log("Name:"+this.name);
        console.log("Age:"+this.age);
    }
}
let s1= new Student("bibek", 20);
s1.displayDetail();