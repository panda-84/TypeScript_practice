class Printer {
    print(): void {
        console.log("Printing document");
    }
}

class ColorPrinter extends Printer {
    override print(): void {
        console.log("Printing in color");
    }
}

class BlackAndWhitePrinter extends Printer {
    override print(): void {
        console.log("Printing in black and white");
    }
}

new ColorPrinter().print();
new BlackAndWhitePrinter().print();