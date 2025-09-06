"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharacterFactory = void 0;
var CharacterFactory = /** @class */ (function () {
    function CharacterFactory() {
        this.characterCollection = [];
        this.characterCollection = [
            { charFirstName: 'Goku', charLastName: 'Son', charAlias: 'Kakarot', charGender: 'M', charPowerLevel: 150000000, charRace: 'Saiyan', charHomePlanet: 'Saiya' },
            { charFirstName: 'Vegeta', charGender: 'M', charPowerLevel: 25000000, charRace: 'Saiyan', charHomePlanet: 'Saiya' },
            { charFirstName: 'Gohan', charLastName: 'Son', charGender: 'M', charPowerLevel: 200000, charRace: 'Saiyan/Human', charHomePlanet: 'Earth' },
            { charFirstName: 'Piccolo', charGender: 'M', charPowerLevel: 10400000, charRace: 'Namekan', charHomePlanet: 'Namek' },
            { charFirstName: 'Frieza', charGender: 'M', charPowerLevel: 40000000000, charRace: 'Frieza', charHomePlanet: 'unknown' },
            { charFirstName: 'Trunks', charGender: 'M', charPowerLevel: 10000000, charRace: 'Saiyan/Human', charHomePlanet: 'Earth' },
            { charFirstName: 'Android 18', charGender: 'F', charPowerLevel: 15000000, charRace: 'Android', charHomePlanet: 'Earth' },
            { charFirstName: 'Gotenks', charGender: 'M', charPowerLevel: 400000000, charRace: 'Fusion', charHomePlanet: 'Earth' },
            { charFirstName: 'Gogeta', charGender: 'M', charPowerLevel: 135250000000, charRace: 'Fusion', charHomePlanet: 'Earth' },
            { charFirstName: 'Vegito', charGender: 'M', charPowerLevel: 300000000000, charRace: 'Fusion', charHomePlanet: 'Earth' },
            { charFirstName: 'Buu', charGender: 'M', charPowerLevel: 150005000000, charRace: 'Alien', charHomePlanet: 'unknown' },
            { charFirstName: 'Cell', charGender: 'M', charPowerLevel: 80000000000, charRace: 'Fusion', charHomePlanet: 'Earth' },
            { charFirstName: 'Android-17', charGender: 'M', charPowerLevel: 500000000, charRace: 'Android', charHomePlanet: 'Earth' },
        ];
    }
    CharacterFactory.prototype.getAllCharacters = function () {
        return this.characterCollection;
    };
    return CharacterFactory;
}());
exports.CharacterFactory = CharacterFactory;
