import { birthYear } from './config.js';

export const stageData = [
  { label: '난이도 1단계', start: birthYear, end: 1927, turns: 3 },
  { label: '난이도 2단계', start: 1928, end: 1936, turns: 2 },
  { label: '난이도 3단계', start: 1937, end: 1945 }
];

export function difficultyAt(year, liberated = false) {
  if (liberated) return undefined;
  return stageData.find(stage => stage.start <= year && year <= stage.end);
}
