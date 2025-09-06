import { ICharacter } from './ICharacter';

export class Character {
    private characterCollection: Array<ICharacter> = [];

    constructor(characters: Array<ICharacter>){
        this.characterCollection = characters;
    }

    getAllCharacters(){
        return this.characterCollection;
    }

    getCharacterInfo(characterName: string): ICharacter{
        let characterInfo;
        this.characterCollection.forEach(index => {
             if(index.charFirstName === characterName)
                return characterInfo = index;
        });

        return characterInfo;
    }

}

