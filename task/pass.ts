class PasswordManager {
    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    checkPassword(input: string): boolean {
        return input === this.password;
    }
}

let p1 = new PasswordManager("abc123");
console.log(p1.checkPassword("abc123"));
console.log(p1.checkPassword("wrong"));