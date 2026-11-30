interface User {
    username: string;
    email: string;
    displayDetails(): void;
}

class Admin implements User {
    constructor(
        public username: string,
        public email: string,
        public role: string
    ) {}

    displayDetails(): void {
        console.log("Username: " + this.username);
        console.log("Email: " + this.email);
        console.log("Role: " + this.role);
    }
}

let admin = new Admin("admin1", "admin@example.com", "Administrator");
admin.displayDetails();