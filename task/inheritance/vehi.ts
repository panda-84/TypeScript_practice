class Vehicle {
    constructor(public brand: string, public speed: number) {}
}

class Car extends Vehicle {
    constructor(brand: string, speed: number, public numberOfDoors: number) {
        super(brand, speed);
    }
}

let car = new Car("Toyota", 120, 4);
console.log(car.brand, car.speed, car.numberOfDoors);