"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PowerFactory = void 0;
var PowerFactory = /** @class */ (function () {
    function PowerFactory() {
        this.powersCollection = [];
        this.powersCollection = [
            { powerID: 1, powerName: 'Kamehameha', powerType: 'Basic' },
            { powerID: 2, powerName: 'Big Bang Attack', powerType: 'Basic' },
            { powerID: 3, powerName: 'Makankosappo', powerType: 'Concentration' },
            { powerID: 4, powerName: 'Genkidama', powerType: 'Accumulation' },
            { powerID: 5, powerName: 'Destructo disc', powerType: 'Alteration' },
            { powerID: 6, powerName: 'Tri-beam', powerType: 'Kiai' },
            { powerID: 7, powerName: 'Human Extinction Attack', powerType: 'Rapid-fire' },
            { powerID: 8, powerName: 'Ki Blast', powerType: 'Basic' },
            { powerID: 9, powerName: 'Final Blast', powerType: 'Kiai' },
            { powerID: 10, powerName: 'Eye Beam', powerType: 'Basic' },
            { powerID: 11, powerName: 'Levitation', powerType: 'Basic' },
            { powerID: 12, powerName: 'Death Ball', powerType: 'Concentration' },
        ];
    }
    PowerFactory.prototype.getAllPowers = function () {
        return this.powersCollection;
    };
    return PowerFactory;
}());
exports.PowerFactory = PowerFactory;
