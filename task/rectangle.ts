class Rectangle {
    private length: number = 0;
    private width: number = 0;

    setDimensions(length: number, width: number): void {
        this.length = length;
        this.width = width;
    }

    calculateArea(): number {
        return this.length * this.width;
    }
}

let r1 = new Rectangle();
r1.setDimensions(10, 5);
console.log("Area: " + r1.calculateArea());