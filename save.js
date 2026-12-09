let key;
let life;

export function setPlayer(playerId) {
  key = playerId ? 'life-book:v1:' + playerId : null;
}

export function trackLife(current) {
  life = current;
}

export function saveProgress() {
  if (!key || !life || life.debugStage) return;
  try {
    localStorage.setItem(key, JSON.stringify({ version: 1, life }));
  } catch (error) {
    console.warn('진행 상태를 저장하지 못했습니다.', error);
  }
}

export function loadProgress() {
  if (!key) return null;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === 1 && saved.life?.household && saved.life?.personal
      && saved.life?.relationships?.suni && Array.isArray(saved.life.seen)
      && Array.isArray(saved.life.records) && Number.isFinite(saved.life.year)) return saved.life;
  } catch (error) {
    console.warn('진행 상태를 불러오지 못했습니다.', error);
  }
  return null;
}
