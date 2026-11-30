class Employeee {
    calculateSalary(): number {
        return 0;
    }
}

class FullTimeEmployee extends Employeee {
    constructor(public monthlySalary: number) {
        super();
    }

    override calculateSalary(): number {
        return this.monthlySalary;
    }
}

class PartTimeEmployee extends Employeee {
    constructor(public hours: number, public hourlyRate: number) {
        super();
    }

    override calculateSalary(): number {
        return this.hours * this.hourlyRate;
    }
}

console.log(new FullTimeEmployee(40000).calculateSalary());
console.log(new PartTimeEmployee(80, 200).calculateSalary());