class Device {
    turnOn(): void {
        console.log("Device is turned on");
    }
}

class Laptop extends Device {}
class Mobil extends Device {}

new Laptop().turnOn();
new Mobil().turnOn();