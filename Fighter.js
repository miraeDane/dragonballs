"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Fighter = void 0;
var Fighter = /** @class */ (function () {
    function Fighter(fighterInfo, powerList) {
        var lastName = (typeof fighterInfo.charLastName === "undefined") ? '' : ' ' + fighterInfo.charLastName;
        //    let lastName = fighterInfo.charLastName ??  ' '+fighterInfo.charLastName ?? '';
        var powers = [];
        powerList.forEach(function (index) {
            powers.push(index.powerName);
        });
        this.fighterProfile = {
            fighterName: fighterInfo.charFirstName + lastName,
            fighterPowerLevel: fighterInfo.charPowerLevel,
            fighterRace: fighterInfo.charRace,
            fighterHome: fighterInfo.charHomePlanet,
            fighterAbilities: powers
        };
    }
    Fighter.prototype.getFighterProfile = function () {
        return this.fighterProfile;
    };
    return Fighter;
}());
exports.Fighter = Fighter;
