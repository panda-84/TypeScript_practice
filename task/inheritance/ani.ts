class Ani {
    makeSound(): void {
        console.log("Animal makes a sound");
    }
}

class Dogg extends Ani {
    override makeSound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Ani{
    override makeSound(): void {
        console.log("Cat meows");
    }
}

new Dogg().makeSound();
new Cat().makeSound();