class Food {
    constructor(public name: string, public price: number) {}
}

class Pizza extends Food {
    constructor(name: string, price: number, public size: string) {
        super(name, price);
    }
}

let pizza = new Pizza("Cheese Pizza", 500, "Large");
console.log(pizza.name, pizza.price, pizza.size);