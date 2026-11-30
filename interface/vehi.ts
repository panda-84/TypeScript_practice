interface Vehic {
    brand: string;
    speed: number;
    start(): void;
}

class Ca implements Vehic {
    constructor(public brand: string, public speed: number) {}

    start(): void {
        console.log(this.brand + " car started");
    }
}

let ca = new Ca("Toyota", 120);
car.start();