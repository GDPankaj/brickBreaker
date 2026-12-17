import {Assets, Sprite} from "pixi.js";
import birdImage from './assets/Bird.png';
import { Collider } from "./Collider";

export class Bird {

    private sprite: Sprite = null as unknown as Sprite;
    private position = { x: 0, y: 0 };
    private velocity = { x: 0, y: 0 };
    private gravity = 0.5;
    public isDead = false;
    public collider : Collider = null as unknown as Collider;
    public async init(){
        const tex = await Assets.load(birdImage);
        this.sprite = new Sprite(tex);
        this.sprite._texture.source.scaleMode = "nearest";
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;
        this.gravity = 0;

        this.collider = new Collider();
        this.collider.init(this.sprite.x, this.sprite.y , this.sprite.width, this.sprite.height);
    }

    public updatePosition(){
        this.velocity.y += this.gravity;
        if(this.velocity.y > 4){
            this.velocity.y = 4;
        }
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;

        if(this.position.y + this.sprite.height > 240){
            this.isDead = true;
        }
        this.collider.updateCollider(this.sprite.x, this.sprite.y);
    }
    public startGame() {
        this.gravity = 0.5;
        this.isDead = false;
    }
    public setPosition(x: number, y: number) {
        this.position.x = x;
        this.position.y = y;
        this.updatePosition();
    }

    public getLeftBound() : Number{
        return this.position.x;
    }
    public getRightBound() : Number{
        return this.position.x + this.sprite.width;
    }
    public getTopBound() : Number{
        return this.position.y;
    }
    public getBottomBound() : Number{
        return this.position.y + this.sprite.width;
    }

    public getSprite(): Sprite {
        return this.sprite;
    }
    public jump() {
        this.velocity.y = -5;
    }
}