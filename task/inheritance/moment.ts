class Vehiclee {
    move(): void {
        console.log("Vehicle is moving");
    }
}

class Carr extends Vehiclee {
    override move(): void {
        console.log("Car drives");
    }
}

class Bike extends Vehiclee {
    override move(): void {
        console.log("Bike rides");
    }
}

class Airplane extends Vehiclee {
    override move(): void {
        console.log("Airplane flies");
    }
}

new Carr().move();
new Bike().move();
new Airplane().move();