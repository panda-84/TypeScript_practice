interface Paym {
    pay(amount: number): void;
}

class CashPay implements Paym {
    pay(amount: number): void {
        console.log("Cash paid: " + amount);
    }
}

class CardPay implements Paym {
    pay(amount: number): void {
        console.log("Card paid: " + amount);
    }
}

new CashPay().pay(500);
new CardPay().pay(1000);