class Emp {
    constructor(public name: string, public salary: number) {}
}

class Manager extends Emp {
    constructor(name: string, salary: number, public department: string) {
        super(name, salary);
    }
}

let manager = new Manager("Hari", 50000, "IT");
console.log(manager.name, manager.salary, manager.department);