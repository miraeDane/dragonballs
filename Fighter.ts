import { ICharacter } from './ICharacter';
import { IPower } from './IPower';

import { IFighterProfile } from './IFighterProfile';

export class Fighter{
    private fighterProfile: IFighterProfile;
    
    constructor(fighterInfo: ICharacter, powerList: Array<IPower>){
       let lastName = (typeof fighterInfo.charLastName === "undefined") ? '' : ' '+fighterInfo.charLastName;
    //    let lastName = fighterInfo.charLastName ??  ' '+fighterInfo.charLastName ?? '';
       let powers: Array<string> = [];
       
       powerList.forEach(index => {
            powers.push(index.powerName);
       });

       this.fighterProfile = {
           fighterName: fighterInfo.charFirstName+lastName,
           fighterPowerLevel: fighterInfo.charPowerLevel,
           fighterRace: fighterInfo.charRace,
           fighterHome: fighterInfo.charHomePlanet,
           fighterAbilities: powers 
       };           
    }

    getFighterProfile(): IFighterProfile{
         return this.fighterProfile;
    }



}