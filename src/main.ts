import {Application, BitmapText, Color,} from "pixi.js";
import { Bird } from "./Bird";
import {Pipe} from "./Pipe";
import {PipePair} from "./PipePair"

const app = new Application();
const color = new Color("#00ccff");
let gameStarted = false;
let gameOver = false;
await app.init({
    width: 320,
    height: 240,
    backgroundColor: color
});
//const pipe = new Pipe();
const pipePair1 = new PipePair();
const bird = new Bird();
const gameStartText = new BitmapText("Press Space to Start", {
    fontFamily: "Arial",
    fontSize: 24,
    fill: 0xffffff,
    align: "center"
});
const gameOverText = new BitmapText("Game Over! \n Press Space to Restart", {
    fontFamily: "Arial",
    fontSize: 24,
    fill: 0xff0000,
    align: "center"
});
gameStartText.x = app.screen.width / 2 - gameStartText.width / 2;
gameStartText.y = app.screen.height / 2 - gameStartText.height / 2;
gameOverText.x = app.screen.width / 2 - gameOverText.width / 2;
gameOverText.y = app.screen.height / 2 - gameOverText.height / 2;
//await pipe.init();
await pipePair1.init(app.screen.width + 10);
await bird.init();
bird.setPosition(app.screen.width / 2, app.screen.height / 2);
//pipe.setPosition(app.screen.width / 2, -pipe.getSprite().height/2);
app.stage.addChild(gameStartText);
app.stage.addChild(gameOverText);
gameOverText.visible = false;
app.stage.addChild(bird.getSprite());
//app.stage.addChild(pipe.getSprite());
app.stage.addChild(pipePair1.getPipe1().getSprite());
app.stage.addChild(pipePair1.getPipe2().getSprite());
//app.stage.addChild(text);
app.ticker.add(() => {
    if(gameStarted) {
    if (!gameOver) {
        bird.updatePosition();
        pipePair1.updatePairPos();

        if(bird.collider.isCollisionWithOther(pipePair1.getPipe1().collider)){
            bird.isDead = true;
        }
        else if(bird.collider.isCollisionWithOther(pipePair1.getPipe2().collider)){
            bird.isDead = true;
        }
        if(bird.isDead) {
            gameOver = true;
            gameOverText.visible = true;
        }
    }
}
});
window.addEventListener("keydown", (e) => {
    if(e.code === "Space" && !gameStarted) {
        // Restart the game
        gameStarted = true;
        gameOver = false;
        bird.startGame();
        gameStartText.visible = false;
    }
    if (e.code === "Space" && gameStarted && !gameOver) {
        bird.jump();
    }
    if(e.code === "Space" && gameOver) {
        // Restart the game
        gameOver = false;
        gameStarted = true;
        bird.setPosition(app.screen.width / 2, app.screen.height / 2);
        bird.startGame();
        gameOverText.visible = false;
    }
});
document.body.appendChild(app.canvas);