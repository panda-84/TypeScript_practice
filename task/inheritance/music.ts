class Instrument {
    play(): void {
        console.log("Playing instrument");
    }
}

class Guitar extends Instrument {
    override play(): void {
        console.log("Guitar is playing");
    }
}

class Piano extends Instrument {
    override play(): void {
        console.log("Piano is playing");
    }
}

class Drum extends Instrument {
    override play(): void {
        console.log("Drum is playing");
    }
}

new Guitar().play();
new Piano().play();
new Drum().play();