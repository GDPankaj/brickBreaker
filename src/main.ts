import {Application, Color,} from "pixi.js";
import { Bird } from "./Bird";

const app = new Application();
const color = new Color("#00ccff");
let gameOver = false;
await app.init({
    width: 320,
    height: 240,
    backgroundColor: color
});
const bird = new Bird();
await bird.init();
bird.setPosition(app.screen.width / 2, app.screen.height / 2);

app.stage.addChild(bird.getSprite());
//app.stage.addChild(text);
app.ticker.add(() => {
    if (!gameOver) {
        bird.updatePosition();
        if(bird.isDead) {
            gameOver = true;
        }
    }
});
window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !gameOver) {
        bird.jump();
    }
});
document.body.appendChild(app.canvas);