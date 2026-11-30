class Product {
    private stock: number = 0;

    addStock(quantity: number): void {
        if (quantity > 0) {
            this.stock += quantity;
        }
    }

    sellProduct(quantity: number): void {
        if (quantity > 0 && quantity <= this.stock) {
            this.stock -= quantity;
        } else {
            console.log("Not enough stock");
        }
    }

    displayStock(): void {
        console.log("Stock: " + this.stock);
    }
}

let product = new Product();
product.addStock(20);
product.sellProduct(5);
product.displayStock();