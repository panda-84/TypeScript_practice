interface EmployeeDetails {
    id: number;
    name: string;
    salary: number;
}

class Empl implements EmployeeDetails {
    constructor(
        public id: number,
        public name: string,
        public salary: number
    ) {}
}

let e1 = new Empl(1, "Ram", 30000);
console.log(e1);