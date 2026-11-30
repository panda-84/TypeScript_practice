abstract class Employee {
    abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
    calculateSalary(): number {
        return 40000;
    }
}

class PartTimeEmployee extends Employee {
    calculateSalary(): number {
        return 15000;
    }
}

console.log(new FullTimeEmployee().calculateSalary());
console.log(new PartTimeEmployee().calculateSalary());