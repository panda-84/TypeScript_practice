abstract class Game {
    abstract start(): void;
}

class FootballGame extends Game {
    start(): void {
        console.log("Football game started");
    }
}

class CricketGame extends Game {
    start(): void {
        console.log("Cricket game started");
    }
}

new FootballGame().start();
new CricketGame().start();