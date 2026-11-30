interface Device {
    brand: string;
    model: string;
    turnOn(): void;
}

class Laptop implements Device {
    constructor(public brand: string, public model: string) {}

    turnOn(): void {
        console.log(this.brand + " laptop turned on");
    }
}

class Mobile implements Device {
    constructor(public brand: string, public model: string) {}

    turnOn(): void {
        console.log(this.brand + " mobile turned on");
    }
}

new Laptop("Dell", "Inspiron").turnOn();
new Mobile("Samsung", "Galaxy").turnOn();