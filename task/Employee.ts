class Employee{
private name: string;
private salary: number =0;

constructor(name: string){
    this.name=name;
}

setSalary(salary:number):void{
    if(salary>=0){
        this.salary= salary;
    }
}
getSalary():number{
    return this.salary;
}
}

let e1=new Employee("bibek");
e1.setSalary(200000);
console.log(e1.getSalary());
