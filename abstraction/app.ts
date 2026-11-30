abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
        console.log("Appliance turned off");
    }
}

class Fan extends Appliance {
    operate(): void {
        console.log("Fan is spinning");
    }
}

class WashingMachine extends Appliance {
    operate(): void {
        console.log("Washing clothes");
    }
}

new Fan().operate();
new Fan().turnOff();
new WashingMachine().operate();