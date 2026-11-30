class Person {
    private age: number = 0;

    setAge(age: number): void {
        if (age >= 1 && age <= 100) {
            this.age = age;
        } else {
            console.log("Invalid age");
        }
    }

    getAge(): number {
        return this.age;
    }
}

let person = new Person();
person.setAge(21);
console.log(person.getAge());