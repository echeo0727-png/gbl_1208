import { birthYear, initialSuniTrust, initialLife, initialHousehold } from './config.js';
import { newPersonalState } from './personalState.js';

export function newHousehold() {
  return { ...initialHousehold };
}

export function newLife(name = '') {
  return {
    name, year: birthYear, liberated: false, ...initialLife, household: newHousehold(),
    occupation: '집안일', residence: '고향 초가', livingWith: '부모와 동생들',
    personal: newPersonalState(),
    relationships: { suni: { trust: initialSuniTrust, promisedWork: false, promisedGuarantee: false } },
    records: [], seen: [], currentStep: '', scheduledFollowUp: '', death: ''
  };
}

export function record(life, text, event, choice) {
  life.records.push(event ? { year: life.year, event, choice, text } : { year: life.year, text });
}
