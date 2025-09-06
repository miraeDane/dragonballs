"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Power = void 0;
var Power = /** @class */ (function () {
    function Power(powers) {
        this.powersCollection = [];
        this.powersCollection = powers;
    }
    Power.prototype.getPowerInfo = function (powerID) {
        var powerInfo;
        this.powersCollection.forEach(function (index) {
            if (index.powerID === powerID)
                powerInfo = index;
        });
        return powerInfo;
    };
    return Power;
}());
exports.Power = Power;
