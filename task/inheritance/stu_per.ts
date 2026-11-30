class Per {
    constructor(public name: string, public age: number) {}
}

class Stu extends Per {
    constructor(name: string, age: number, public studentId: number) {
        super(name, age);
    }
}

let s = new Stu("Ram", 20, 101);
console.log(s.name, s.age, s.studentId);