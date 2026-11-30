class BankAccount{
    private balance : number=0;

    deposit(amount:number ): void{
        if(amount>0){
            this.balance+= amount;
        }
    }
    withdraw(amount:number):void{
        if(amount>0 && amount <=this.balance){
            this.balance -= amount;
        } else{
            console.log("Invalid withdrawal");
        }
    }
    displayBalance(): void{
        console.log("Balance:"+ this.balance);
    }
}
let account =new BankAccount();
account.deposit(1000);
account.withdraw(300);
account.displayBalance();