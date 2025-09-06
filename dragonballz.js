"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//import { IPower } from './IPower';
//import { IFighterProfile } from './IFighterProfile'; 
var CharacterFactory_1 = require("./CharacterFactory");
var PowerFactory_1 = require("./PowerFactory");
var Character_1 = require("./Character");
var Fighter_1 = require("./Fighter");
var Power_1 = require("./Power");
var dbzCharsCollection = new CharacterFactory_1.CharacterFactory();
var dbzChars = new Character_1.Character(dbzCharsCollection.getAllCharacters());
var powersCollection = new PowerFactory_1.PowerFactory();
var dbzPowers = new Power_1.Power(powersCollection.getAllPowers());
var goku = dbzChars.getCharacterInfo('Goku');
//console.log(goku);
var powers = [
    dbzPowers.getPowerInfo(1),
    dbzPowers.getPowerInfo(4),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
];
var fighter = new Fighter_1.Fighter(goku, powers);
var fighterProfile = fighter.getFighterProfile();
console.log('==== Fighter Profile ====');
console.log('Fighter Name       : ' + fighterProfile.fighterName);
console.log('Fighter Race       : ' + fighterProfile.fighterRace);
console.log('Fighter Home World : ' + fighterProfile.fighterHome);
console.log('Fighter Power Level: ' + fighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
fighterProfile.fighterAbilities.forEach(function (index) {
    console.log('\t > ' + index);
});
var trunks = dbzChars.getCharacterInfo('Trunks');
//console.log(goku);
var trunkspowers = [
    dbzPowers.getPowerInfo(1),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
];
var trunksfighter = new Fighter_1.Fighter(trunks, trunkspowers);
var trunksfighterProfile = trunksfighter.getFighterProfile();
console.log('\n==== Fighter Profile ====');
console.log('Fighter Name       : ' + trunksfighterProfile.fighterName);
console.log('Fighter Race       : ' + trunksfighterProfile.fighterRace);
console.log('Fighter Home World : ' + trunksfighterProfile.fighterHome);
console.log('Fighter Power Level: ' + trunksfighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
trunksfighterProfile.fighterAbilities.forEach(function (index) {
    console.log('\t > ' + index);
});
var picollo = dbzChars.getCharacterInfo('Piccolo');
//console.log(picollo);
var picopowers = [
    dbzPowers.getPowerInfo(3),
    dbzPowers.getPowerInfo(8),
    dbzPowers.getPowerInfo(11)
];
var picofighter = new Fighter_1.Fighter(picollo, picopowers);
var picofighterProfile = picofighter.getFighterProfile();
console.log('\n==== Fighter Profile ====');
console.log('Fighter Name       : ' + picofighterProfile.fighterName);
console.log('Fighter Race       : ' + picofighterProfile.fighterRace);
console.log('Fighter Home World : ' + picofighterProfile.fighterHome);
console.log('Fighter Power Level: ' + picofighterProfile.fighterPowerLevel.toLocaleString('en'));
console.log('Abilities: ');
picofighterProfile.fighterAbilities.forEach(function (index) {
    console.log('\t > ' + index);
});
