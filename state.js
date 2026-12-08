import { birthYear, initialSuniTrust, initialLife, initialHousehold } from './config.js';

export function newHousehold() {
  return { ...initialHousehold };
}

export function newLife(name = '') {
  return {
    name, year: birthYear, liberated: false, ...initialLife, household: newHousehold(),
    relationships: { suni: { trust: initialSuniTrust, promisedWork: false, promisedGuarantee: false } },
    records: [], death: ''
  };
}

export function record(life, text) {
  life.records.push({ year: life.year, text });
}
