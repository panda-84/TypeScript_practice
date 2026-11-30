abstract class Account {
    abstract calculateInterest(amount: number): number;
}

class SavingsAccount extends Account {
    calculateInterest(amount: number): number {
        return amount * 0.05;
    }
}

class FixedDepositAccount extends Account {
    calculateInterest(amount: number): number {
        return amount * 0.08;
    }
}

console.log(new SavingsAccount().calculateInterest(10000));
console.log(new FixedDepositAccount().calculateInterest(10000));