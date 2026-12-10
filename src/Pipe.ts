import {Assets, Sprite} from "pixi.js";
import pipeImage from './assets/Pipe.png';

export class Pipe{
    private sprite : Sprite = null as unknown as Sprite;
    private position = { x: 0, y: 0 };

    public async init(){
        const tex = await Assets.load(pipeImage);
        this.sprite = new Sprite(tex);
        this.sprite.x = this.position.x;
        this.sprite.y = this.position.y;
    }
    public getSprite(): Sprite {
        return this.sprite;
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
}
