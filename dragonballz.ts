import { ICharacter } from './ICharacter';
//import { IPower } from './IPower';
//import { IFighterProfile } from './IFighterProfile'; 
import { CharacterFactory } from './CharacterFactory';
import { PowerFactory } from './PowerFactory';

import { Character } from './Character';
import { Fighter } from './Fighter';
import { Power } from './Power';

let dbzCharsCollection = new CharacterFactory();
let dbzChars = new Character(dbzCharsCollection.getAllCharacters());

let powersCollection = new PowerFactory();
let dbzPowers = new Power(powersCollection.getAllPowers());

let goku: ICharacter = dbzChars.getCharacterInfo('Goku');
//console.log(goku);
let powers = [
    dbzPowers.getPowerInfo(1),
    dbzPowers.getPowerInfo(4),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
]

let fighter = new Fighter(goku,powers);

let fighterProfile = fighter.getFighterProfile();

console.log('==== Fighter Profile ====');
console.log('Fighter Name       : '+fighterProfile.fighterName);
console.log('Fighter Race       : '+fighterProfile.fighterRace);
console.log('Fighter Home World : '+fighterProfile.fighterHome);
console.log('Fighter Power Level: '+fighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
fighterProfile.fighterAbilities.forEach(index => {
    console.log('\t > '+index);
});

let trunks = dbzChars.getCharacterInfo('Trunks');
//console.log(goku);
let trunkspowers = [
    dbzPowers.getPowerInfo(1),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
]

let trunksfighter = new Fighter(trunks,trunkspowers);

let trunksfighterProfile = trunksfighter.getFighterProfile();

console.log('\n==== Fighter Profile ====');
console.log('Fighter Name       : '+trunksfighterProfile.fighterName);
console.log('Fighter Race       : '+trunksfighterProfile.fighterRace);
console.log('Fighter Home World : '+trunksfighterProfile.fighterHome);
console.log('Fighter Power Level: '+trunksfighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
trunksfighterProfile.fighterAbilities.forEach(index => {
    console.log('\t > '+index);
});

let picollo = dbzChars.getCharacterInfo('Piccolo');
//console.log(picollo);
let picopowers = [
    dbzPowers.getPowerInfo(3),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
]

let picofighter = new Fighter(picollo,picopowers);

let picofighterProfile = picofighter.getFighterProfile();

console.log('\n==== Fighter Profile ====');
console.log('Fighter Name       : '+picofighterProfile.fighterName);
console.log('Fighter Race       : '+picofighterProfile.fighterRace);
console.log('Fighter Home World : '+picofighterProfile.fighterHome);
console.log('Fighter Power Level: '+picofighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
picofighterProfile.fighterAbilities.forEach(index => {
    console.log('\t > '+index);
});



