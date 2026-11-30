class Payment {
    pay(): void {
        console.log("Making payment");
    }
}

class CashPayment extends Payment {
    override pay(): void {
        console.log("Paid using cash");
    }
}

class CardPayment extends Payment {
    override pay(): void {
        console.log("Paid using card");
    }
}

class OnlinePayment extends Payment {
    override pay(): void {
        console.log("Paid online");
    }
}

new CashPayment().pay();
new CardPayment().pay();
new OnlinePayment().pay();