"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rarity = exports.getRarityCodeFromRarityId = void 0;
const getRarityCodeFromRarityId = (rarityId) => {
    if (rarityId < 1 || rarityId > 9) {
        throw new Error(`Unhandled rarity ID: ${rarityId}`);
    }
    const rarityArr = [
        'C', // 1
        'U', // 2
        'R', // 3
        'SR', // 4
        'UR', // 5
        'PR', // 6
        'CSR', // 7
        'CUR', // 8
        'CPR', // 9
    ];
    return rarityArr[rarityId - 1];
};
exports.getRarityCodeFromRarityId = getRarityCodeFromRarityId;
var Rarity;
(function (Rarity) {
    Rarity["C"] = "Common";
    Rarity["U"] = "Uncommon";
    Rarity["R"] = "Rare";
    Rarity["SR"] = "Super Rare";
    Rarity["UR"] = "Ultra Rare";
    Rarity["PR"] = "Promotional Rare";
    Rarity["CSR"] = "Collector Super Rare";
    Rarity["CUR"] = "Collector Ultra Rare";
    Rarity["CPR"] = "Collector Promo Rare";
})(Rarity || (exports.Rarity = Rarity = {}));
