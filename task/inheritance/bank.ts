class Account {
    constructor(public accountHolder: string) {}
}

class SavingsAccount extends Account {
    constructor(accountHolder: string, public interestRate: number) {
        super(accountHolder);
    }
}

class CurrentAccount extends Account {
    constructor(accountHolder: string, public overdraftLimit: number) {
        super(accountHolder);
    }
}

let savings = new SavingsAccount("Ram", 5);
let current = new CurrentAccount("Hari", 10000);

console.log(savings.accountHolder, savings.interestRate);
console.log(current.accountHolder, current.overdraftLimit);