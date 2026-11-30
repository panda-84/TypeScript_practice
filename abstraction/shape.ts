abstract class Shape {
    abstract calculateArea(): number;
}

class Circle extends Shape {
    constructor(public radius: number) {
        super();
    }

    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

let circle = new Circle(7);
console.log(circle.calculateArea().toFixed(2));