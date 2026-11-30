interface Shap {
    calculateArea(): number;
}

class Rectangle implements Shap {
    constructor(public length: number, public width: number) {}

    calculateArea(): number {
        return this.length * this.width;
    }
}

let rectangle = new Rectangle(10, 5);
console.log(rectangle.calculateArea());