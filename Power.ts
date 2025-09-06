import { IPower } from './IPower';

export class Power {
    private powersCollection: Array<IPower> = [];

    constructor(powers: Array<IPower>){
         this.powersCollection = powers; 
    }

    getPowerInfo(powerID: number): IPower{
        let powerInfo: IPower;
        this.powersCollection.forEach(index => {
              if(index.powerID === powerID)
                powerInfo = index;
        });

        return powerInfo;
    }
}