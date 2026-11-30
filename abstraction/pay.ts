abstract class Payment {
    abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Cash payment: " + amount);
    }
}

class CardPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Card payment: " + amount);
    }
}

new CashPayment().processPayment(500);
new CardPayment().processPayment(1000);