class Shap {
    calculateArea(): number {
        return 0;
    }
}

class Circl extends Shap {
    constructor(public radius: number) {
        super();
    }

    override calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangl extends Shap {
    constructor(public length: number, public width: number) {
        super();
    }

    override calculateArea(): number {
        return this.length * this.width;
    }
}

console.log(new Circl(7).calculateArea().toFixed(2));
console.log(new Rectangl(10, 5).calculateArea());