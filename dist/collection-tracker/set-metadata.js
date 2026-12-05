"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSetMetadata = exports.getSetInfo = exports.getSetCategory = exports.getSetLogo = void 0;
const fs = require("fs");
const path = require("path");
const getFeaturedSets = () => {
    try {
        return JSON.parse(fs.readFileSync(path.resolve(__dirname, '../api-data/featured-sets.json'), 'utf8'));
    }
    catch {
        return [];
    }
};
const getFeaturedSet = (setPrefix) => getFeaturedSets().find(featuredSet => featuredSet.sets.some(set => set.prefix === setPrefix));
const getSetLogo = (setPrefix) => {
    switch (setPrefix) {
        case 'PRD':
        case 'PRD 1st':
        case 'PRDDP':
        case 'PRDG':
        case 'PRDSD':
        case 'PRDP':
        case 'PRDEVP':
            return 'PRD.png';
        case 'ALC':
        case 'ALC 1st':
        case 'ALC Alter':
        case 'ALCSD':
            return 'ALC.png';
        case 'MRC':
        case 'MRC 1st':
        case 'MRC Alter':
        case 'ReC-SHD':
        case 'ReC-SLM':
            return 'MRC.png';
        case 'AMB':
        case 'AMB 1st':
        case 'AMB Alter':
        case 'AMBSD':
        case 'AMBDP':
            return 'AMB.png';
        case 'CBL':
        case 'CBL 1st':
        case 'CBLEVP':
        case 'CBLOS':
        case 'CBLP':
        case 'PD-HMO':
        case 'PD-SKY':
        case 'ReC-HMO':
        case 'ReC-SKY':
            return 'CBL.png';
        case 'DOA 1st':
        case 'DOA Alter':
        case 'DOASD':
        case 'DOAp':
        case 'DOApSP':
            return 'DOA.png';
        case 'DTR':
        case 'DTR 1st':
        case 'DTR Alter':
        case 'DTRSD':
            return 'DTR.png';
        case 'FTC':
        case 'FTCA':
            return 'FTC.png';
        case 'HVN':
        case 'HVN 1st':
        case 'ReC-HVF':
        case 'ReC-IDY':
            return 'HVN.png';
        case 'PTM':
        case 'PTM 1st':
        case 'PTMEVP':
        case 'PTM-LGS':
        case 'ReC-BRV':
            return 'PTM.png';
        case 'RDO':
        case 'RDO 1st':
        case 'RDOA':
        case 'RDOP':
        case 'RDOPD':
        case 'RDOEVP':
        case 'ReC-AUR':
            return 'RDO.png';
        case 'SLC':
            return 'SLC.png';
        default:
            return getFeaturedSet(setPrefix)?.image?.split('/').pop() ?? 'GA.png';
    }
};
exports.getSetLogo = getSetLogo;
const getSetCategory = (setPrefix) => {
    switch (setPrefix) {
        case 'PRD':
        case 'PRD 1st':
        case 'PRDDP':
        case 'PRDG':
        case 'PRDSD':
        case 'PRDP':
        case 'PRDEVP':
            return '.asphodel/paradise';
        case 'ALC':
        case 'ALC 1st':
        case 'ALC Alter':
        case 'ALCSD':
        case 'MRC':
        case 'MRC 1st':
        case 'MRC Alter':
        case 'ReC-SHD':
        case 'ReC-SLM':
            return 'Alchemical Revolution';
        case 'AMB':
        case 'AMB 1st':
        case 'AMB Alter':
        case 'AMBSD':
        case 'AMBDP':
        case 'HVN':
        case 'HVN 1st':
        case 'ReC-HVF':
        case 'ReC-IDY':
            return 'Mortal Ambition';
        case 'CBL':
        case 'CBL 1st':
        case 'CBLEVP':
        case 'CBLOS':
        case 'CBLP':
        case 'PD-HMO':
        case 'PD-SKY':
        case 'ReC-HMO':
        case 'ReC-SKY':
            return '.asphodel/cantabile';
        case 'DOA 1st':
        case 'DOA Alter':
        case 'DOASD':
        case 'DOAp':
        case 'DOApSP':
        case 'FTC':
        case 'FTCA':
            return 'Dawn of Ashes';
        case 'DTR':
        case 'DTR 1st':
        case 'DTR Alter':
        case 'DTRSD':
            return 'Distorted Reflections';
        case 'FTC':
        case 'FTCA':
            return 'Dawn of Ashes';
        case 'PTM':
        case 'PTM 1st':
        case 'PTM-LGS':
        case 'PTMEVP':
        case 'ReC-BRV':
            return 'Phantom Monarchs';
        case 'RDO':
        case 'RDO 1st':
        case 'RDOA':
        case 'RDOP':
        case 'RDOPD':
        case 'RDOEVP':
        case 'ReC-AUR':
            return 'Radiant Origins';
        case 'GSC':
        case 'EVP':
        case 'KSP':
        case 'P22':
        case 'P23':
        case 'P24':
        case 'P25':
        case 'P26':
        case 'SLC':
        case 'SP1':
        case 'SP2':
        case 'SP3':
        case 'SP4':
            return 'Promotional';
        case 'PP1':
            return 'Pantheon';
        case 'DEMO22':
        case 'DEMO23':
            return 'Demo decks';
        case 'SAMPLE':
        case 'DEMO22-SAMPLE':
            return 'Samples';
        default:
            return getFeaturedSet(setPrefix)?.name ?? 'Miscellaneous';
    }
};
exports.getSetCategory = getSetCategory;
var SetType;
(function (SetType) {
    SetType["Deck"] = "deck";
    SetType["Pantheon"] = "pantheon";
    SetType["Promo"] = "promo";
    SetType["Sample"] = "sample";
    SetType["Special"] = "special";
    SetType["Standard"] = "standard";
})(SetType || (SetType = {}));
const getSetInfo = (setPrefix) => {
    switch (setPrefix) {
        case 'AMB Alter':
            return {
                type: [SetType.Standard],
                year: 2024,
            };
        case 'HVN':
        case 'HVN 1st':
        case 'MRC Alter':
        case 'DTR':
        case 'DTR 1st':
        case 'PTM':
        case 'PTM 1st':
        case 'PTMLGS':
            return {
                type: [SetType.Standard],
                year: 2025,
            };
        case 'CBL':
        case 'CBL 1st':
        case 'CBLOS':
        case 'DTR Alter':
        case 'RDO':
        case 'RDO 1st':
        case 'RDOA':
            return {
                type: [SetType.Standard],
                year: 2026,
            };
        case 'CBLP':
        case 'RDOP':
        case 'RDOPD':
        case 'PP1':
        case 'PD-HMO':
        case 'PD-SKY':
            return {
                type: [SetType.Pantheon],
                year: 2026,
            };
        case 'DTRSD':
        case 'ReC-HVF':
        case 'ReC-IDY':
        case 'ReC-BRV':
            return {
                type: [SetType.Deck],
                year: 2025,
            };
        case 'ReC-AUR':
        case 'ReC-MST':
        case 'ReC-SKY':
            return {
                type: [SetType.Deck],
                year: 2026,
            };
        case 'ALC':
        case 'ALC 1st':
        case 'ALC Alter':
        case 'AMB':
        case 'AMB 1st':
        case 'MRC':
        case 'MRC 1st':
            return {
                type: [SetType.Standard],
                year: 2024,
            };
        case 'ALCSD':
        case 'AMBSD':
        case 'ReC-SHD':
        case 'ReC-SLM':
            return {
                type: [SetType.Deck],
                year: 2024,
            };
        case 'DEMO22':
            return {
                type: [SetType.Deck],
                year: 2022,
            };
        case 'DEMO22-SAMPLE':
            return {
                type: [SetType.Deck, SetType.Sample],
                year: 2022,
            };
        case 'DEMO23':
            return {
                type: [SetType.Deck],
                year: 2023,
            };
        case 'DOA 1st':
        case 'DOA Alter':
            return {
                type: [SetType.Standard],
                year: 2023,
            };
        case 'DOAp':
        case 'DOASD':
            return {
                type: [SetType.Standard],
                year: 2023,
            };
        case 'FTC':
        case 'FTCA':
            return {
                type: [SetType.Standard],
                year: 2023,
            };
        case 'GSC':
        case 'KS-Metal':
        case 'KSP':
            return {
                type: [SetType.Promo],
                year: 2023,
            };
        case 'SAMPLE':
            return {
                type: [SetType.Sample],
                year: 2021,
            };
        case 'EVP':
        case 'PRXY':
        case 'SP1':
            return {
                type: [SetType.Special],
                year: 2023,
            };
        case 'P22':
            return {
                type: [SetType.Promo],
                year: 2022,
            };
        case 'P23':
            return {
                type: [SetType.Promo],
                year: 2023,
            };
        case 'P24':
        case 'SLC':
            return {
                type: [SetType.Promo],
                year: 2024,
            };
        case 'P25':
        case 'PTMEVP':
            return {
                type: [SetType.Promo],
                year: 2025,
            };
        case 'P26':
        case 'CBLEVP':
        case 'RDOEVP':
        case 'PRDEVP':
            return {
                type: [SetType.Promo],
                year: 2026,
            };
        case 'SP2':
        case 'AMBDP':
            return {
                type: [SetType.Special],
                year: 2024,
            };
        case 'SP3':
            return {
                type: [SetType.Special],
                year: 2025,
            };
        case 'PRD':
        case 'PRD 1st':
        case 'PRDG':
            return {
                type: [SetType.Standard],
                year: 2026,
            };
        case 'PRDSD':
            return {
                type: [SetType.Deck],
                year: 2026,
            };
        case 'PRDP':
            return {
                type: [SetType.Pantheon],
                year: 2026,
            };
        case 'SP4':
        case 'PRDDP':
            return {
                type: [SetType.Special],
                year: 2024,
            };
        default:
            const set = getFeaturedSets().flatMap(featuredSet => featuredSet.sets).find(entry => entry.prefix === setPrefix);
            if (!set) {
                throw new Error(`No set info specified for ${setPrefix}`);
            }
            const date = new Date(set.release_date);
            const year = date.getFullYear();
            const name = set.name.toLowerCase();
            let type = SetType.Standard;
            if (name.includes('starter deck') || name.includes('demo') || name.includes('deck')) {
                type = SetType.Deck;
            }
            else if (name.includes('pantheon')) {
                type = SetType.Pantheon;
            }
            else if (name.includes('promo') || name.includes('event pack')) {
                type = SetType.Promo;
            }
            else if (name.includes('sample')) {
                type = SetType.Sample;
            }
            else if (name.includes('supporter') || name.includes('special')) {
                type = SetType.Special;
            }
            if (!Number.isFinite(year) || year < 2000) {
                throw new Error(`No valid release year specified for ${setPrefix}`);
            }
            return { type: [type], year };
    }
};
exports.getSetInfo = getSetInfo;
const getSetMetadata = (setPrefix) => {
    switch (setPrefix) {
        case 'DEMO22':
            return {
                journal: 'All of the cards in this set are from boxes handed out by local game stores.',
                linked: {
                    description: 'Sample decks printed on thicker card stock also exists.',
                    name: 'LGS Demo 2022 (SAMPLE)',
                    prefix: 'DEMO22-SAMPLE',
                }
            };
        case 'DEMO22-SAMPLE':
            return {
                journal: 'Printed on thicker card stock, these were from packs handed out at Summer 2022 conventions.',
                linked: {
                    description: 'Legal to play decks printed on regular card stock also exist.',
                    name: 'LGS Demo 2022',
                    prefix: 'DEMO22',
                }
            };
        case 'DOAp':
            return {
                journal: 'More than half of the cards in this set come from the Lorraine and Rai Prelude Starter Decks!',
            };
        case 'SAMPLE':
            return {
                journal: 'These sample cards were given out between November 2021 and June 2022. They are not legal for play.'
            };
        default:
            return;
    }
};
exports.getSetMetadata = getSetMetadata;
