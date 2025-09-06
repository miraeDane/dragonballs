"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Character = void 0;
var Character = /** @class */ (function () {
    function Character(characters) {
        this.characterCollection = [];
        this.characterCollection = characters;
    }
    Character.prototype.getAllCharacters = function () {
        return this.characterCollection;
    };
    Character.prototype.getCharacterInfo = function (characterName) {
        var characterInfo;
        this.characterCollection.forEach(function (index) {
            if (index.charFirstName === characterName)
                return characterInfo = index;
        });
        return characterInfo;
    };
    return Character;
}());
exports.Character = Character;
