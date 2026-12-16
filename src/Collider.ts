export class Collider{

    private width:number = 0;
    private height:number = 0;

    private left: number = 0;
    private right: number = 0;
    private top: number = 0;
    private bottom: number = 0;

    public async init(x:number, y:number, width:number, height:number){
        this.width = width;
        this.height = height;
        this.left = x;
        this.right = x+width;
        this.bottom = y+height;
        this.top = y; 
    }

    public updateCollider(x:number, y:number){
        this.left = x;
        this.right = x+this.width;
        this.bottom = y+this.height;
        this.top = y;
    }

    public isCollisionWithOther(col:Collider) : Boolean{
        return this.left < col.right && this.right > col.left && this.top < col.bottom && this.bottom > col.top;
    }
}