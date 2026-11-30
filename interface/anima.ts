interface Anim {
    makeSound(): void;
}

class Dogg implements Anim{
    makeSound(): void {
        console.log("Woof");
    }
}

class Catt implements Anim {
    makeSound(): void {
        console.log("Meow");
    }
}

new Dogg().makeSound();
new Catt().makeSound();