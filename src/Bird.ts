import {Assets, Sprite} from "pixi.js";
import birdImage from './assets/Bird.png';

export class Bird {

    private sprite: Sprite = null as unknown as Sprite;
    private position = { x: 0, y: 0 };
    private velocity = { x: 0, y: 0 };
    private gravity = 0.5;
    public isDead = false;
    public async init(){
        const tex = await Assets.load(birdImage);
        this.sprite = new Sprite(tex);
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;
    }

    public updatePosition(){
        this.velocity.y += this.gravity;
        if(this.velocity.y > 2){
            this.velocity.y = 2;
        }
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;

        if(this.position.y + this.sprite.height > 240){
            this.isDead = true;
        }
    }

    public setPosition(x: number, y: number) {
        this.position.x = x;
        this.position.y = y;
        this.updatePosition();
    }

    public getSprite(): Sprite {
        return this.sprite;
    }
    public jump() {
        this.velocity.y = -5;
    }
}