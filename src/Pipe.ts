import {Assets, Sprite} from "pixi.js";
import pipeImage from './assets/Pipe.png';
import { Collider } from "./Collider";

export class Pipe{
    private sprite : Sprite = null as unknown as Sprite;
    private position = { x: 0, y: 0 };
    private leftMovementSpeed : number = 0;
    public collider : Collider = null as unknown as Collider;
    
    public async init(){
        const tex = await Assets.load(pipeImage);
        this.sprite = new Sprite(tex);
        this.sprite.texture.source.scaleMode = "nearest";
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;
        
        this.collider = new Collider();
        this.collider.init(this.sprite.x, this.sprite.y , this.sprite.width, this.sprite.height);
    }

    public setPosition(x: number, y: number) {
        this.position.x = x;
        this.position.y = y;
        this.updatePosition();
    }
    public getXPos(): number{
        return this.position.x;
    }
    public getYPos(): number{
        return this.position.y;
    }

    public setPipeHeightLevel(heightOffset : number){
        this.position.y -= heightOffset;
        this.updatePosition();
    }
    public updatePosition(){
        this.position.x -= this.leftMovementSpeed;
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;
        this.collider.updateCollider(this.sprite.x, this.sprite.y);
    }

    public startGame() {
        this.leftMovementSpeed = 2;
        //this.isDead = false;
    }

    public getSprite(): Sprite {
        return this.sprite;
    }

    public getLeftBound() : number{
        return this.position.x;
    }
    public getRightBound() : number{
        return this.position.x + this.sprite.width;
    }
    public getTopBound() : number{
        return this.position.y;
    }
    public getBottomBound() : number{
        return this.position.y + this.sprite.width;
    }
    public rotateUpsideDown(){
        this.sprite.anchor.set(0.5, 0.5);
        this.sprite.rotation = Math.PI;
        this.sprite.anchor.set(1, 1);
    }
}
