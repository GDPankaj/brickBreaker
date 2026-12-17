import {Application, BitmapText, Color, Container} from "pixi.js";
import { Bird } from "./Bird";
import {PipePair} from "./PipePair"

const app = new Application();
const gameWorld = new Container();
const GAME_WIDTH = 320;
const GAME_HEIGHT = 240;
const color = new Color("#00ccff");
let gameStarted = false;
let gameOver = false;
await app.init({
    width: 800,
    height: 600,
    antialias: true,
    backgroundColor: color
});
//const pipe = new Pipe();
var firstPipePairIndex: number = 0;
var lastPipePairIndex: number = 0;
const pipePairs : PipePair[] = [];
for(let i = 0; i <5 ; i ++){
    const pipePair = new PipePair();
    pipePairs.push(pipePair);
}
lastPipePairIndex = pipePairs.length - 1;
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
gameStartText.x = GAME_WIDTH / 2 - gameStartText.width / 2;
gameStartText.y = GAME_HEIGHT / 2 - gameStartText.height / 2;
gameOverText.x = GAME_WIDTH / 2 - gameOverText.width / 2;
gameOverText.y = GAME_HEIGHT / 2 - gameOverText.height / 2;
//await pipe.init();
//await pipePair1.init(GAME_WIDTH + 10);

for(let i = 0; i < pipePairs.length; i++){
    await pipePairs[i].init(GAME_WIDTH + 10 + 26 + i * 120) //26 is pipe width forget to cache it
}
await bird.init();
bird.setPosition(GAME_WIDTH / 2, GAME_HEIGHT / 2);
//pipe.setPosition(GAME_WIDTH / 2, -pipe.getSprite().height/2);
//app.stage.addChild(gameStartText);
gameWorld.addChild(gameStartText);
//app.stage.addChild(gameOverText);
gameWorld.addChild(gameOverText);
gameOverText.visible = false;
//app.stage.addChild(bird.getSprite());
gameWorld.addChild(bird.getSprite());

//app.stage.addChild(pipe.getSprite());
//app.stage.addChild(pipePair1.getPipe1().getSprite());
//app.stage.addChild(pipePair1.getPipe2().getSprite());
//app.stage.addChild(text);
for(let i =0 ; i<pipePairs.length; i++){
    //app.stage.addChild(pipePairs[i].getPipe1().getSprite())
    //app.stage.addChild(pipePairs[i].getPipe2().getSprite())

    gameWorld.addChild(pipePairs[i].getPipe1().getSprite())
    gameWorld.addChild(pipePairs[i].getPipe2().getSprite())
}
gameWorld.scale.set(2.5);
app.stage.addChild(gameWorld);
app.ticker.add(() => {
    if(gameStarted) {
    if (!gameOver) {
        bird.updatePosition();
        
        for(let i =0; i<pipePairs.length; i++){
            pipePairs[i].updatePairPos();
        }
        if(pipePairs[firstPipePairIndex].getPipe1().getRightBound() < 0){
            pipePairs[firstPipePairIndex].resetPair(pipePairs[lastPipePairIndex].getPipe1().getXPos() + 26 + 120)
            lastPipePairIndex = firstPipePairIndex;
            firstPipePairIndex += 1;
            if(firstPipePairIndex >= pipePairs.length){
                firstPipePairIndex = 0;
            }
        }
        for(let i =0; i<pipePairs.length; i++){
            if(bird.collider.isCollisionWithOther(pipePairs[i].getPipe1().collider)){
                bird.isDead = true;
            }
            else if(bird.collider.isCollisionWithOther(pipePairs[i].getPipe2().collider)){
                bird.isDead = true;
            }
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
        for(let i =0; i<pipePairs.length; i++){
            pipePairs[i].getPipe1().startGame();
            pipePairs[i].getPipe2().startGame();
        }
        gameStartText.visible = false;
    }
    if (e.code === "Space" && gameStarted && !gameOver) {
        bird.jump();
    }
    if(e.code === "Space" && gameOver) {
        // Restart the game
        gameOver = false;
        gameStarted = true;
        firstPipePairIndex = 0;
        lastPipePairIndex = pipePairs.length - 1;
        bird.setPosition(GAME_WIDTH / 2, GAME_HEIGHT / 2);
        bird.startGame();
        for(let i =0; i<pipePairs.length; i++){
            pipePairs[i].resetPair(GAME_WIDTH + 10 + 26 + i * 120) //26 is pipe width forget to cache it
        }

        gameOverText.visible = false;
    }
});
document.body.appendChild(app.canvas);