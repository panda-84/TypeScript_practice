class Notificatio {
    send(): void {
        console.log("Sending notification");
    }
}

class EmailNotification extends Notificatio {
    override send(): void {
        console.log("Sending email");
    }
}

class SMSNotification extends Notificatio {
    override send(): void {
        console.log("Sending SMS");
    }
}

new EmailNotification().send();
new SMSNotification().send();