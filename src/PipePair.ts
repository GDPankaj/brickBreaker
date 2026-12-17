import {Pipe} from "./Pipe"
export class PipePair{
    private pipe1: Pipe = null as unknown as Pipe;
    private pipe2: Pipe = null as unknown as Pipe;

    private gapBetweenPipes: number = 100;

    public async init(xPos : number){
        this.pipe1 = new Pipe();
        this.pipe2 = new Pipe();

        await this.pipe1.init();
        await this.pipe2.init();
        this.pipe2.rotateUpsideDown();
        this.pipe1.setPosition(xPos, 0);
        this.pipe2.setPosition(xPos, this.pipe1.getYPos() + this.pipe1.getSprite().height + this.gapBetweenPipes);
        this.updatePairPos();
        this.setHeightOfPipePair();
        this.updatePairPos();
    }

    public resetPair(xPos: number){
        this.pipe1.setPosition(xPos, 0);
        this.pipe2.setPosition(xPos, this.pipe1.getYPos() + this.pipe1.getSprite().height + this.gapBetweenPipes);
        this.updatePairPos();
        this.setHeightOfPipePair();
        //this.updatePairPos();
    }

    public setHeightOfPipePair(){
        const min = 50;
        const max = 150;
        const offset: number = Math.floor(Math.random() * (max - min + 1)) + min;

        this.pipe1.setPipeHeightLevel(offset);
        this.pipe2.setPipeHeightLevel(offset);
        
    }
    
    public updatePairPos(){
        this.pipe1.updatePosition();
        this.pipe2.updatePosition();
    }

    public getPipe1() : Pipe{
        return this.pipe1;
    }
    public getPipe2() : Pipe{
        return this.pipe2;
    }
}