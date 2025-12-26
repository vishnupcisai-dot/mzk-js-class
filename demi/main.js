export class cycleShope {
    constructor(ownerName, cycleName, modelyrs, color){
        this.ownerName = ownerName;
        this.cycleName = cycleName;
        this.modelyrs = modelyrs;
        this.color = color;
    }
    modelyrsNew(){
        const date = new Date();
        return date.getFullYear() - this.modelyrs;
    }
}


