// 공식 샘플의 이벤트 등록 → 초기화 → 로딩 → 시작 순서를 유지한다.
export async function bootOnestore(sdk, game) {
  let paused = false;
  let silent;
  const applyState = () => game.pause(paused, silent);
  if (sdk) {
    sdk.on('pause', () => {
      paused = true;
      applyState();
    });
    sdk.on('resume', (event = {}) => {
      paused = false;
      if (typeof event.ringerSilent === 'boolean') silent = event.ringerSilent;
      applyState();
    });
    sdk.on('exit', () => game.save());
    sdk.onBackPressed(() => game.back());
  }

  let supported = false;
  if (sdk) {
    try {
      const info = await sdk.initializeAsync();
      if (info.err) {
        game.configure({});
      } else {
        supported = true;
        game.configure(info);
        if (silent === undefined) silent = info.ringerSilent;
      }
    } catch (error) {
      console.warn('원스토어 초기화 실패', error.reason, error.message);
      game.configure({});
    }
  } else {
    game.configure({});
  }
  await game.load(progress => {
    if (supported) sdk.setLoadingProgress(progress);
  });
  if (supported) {
    try {
      await sdk.startGameAsync();
    } catch (error) {
      console.warn('원스토어 게임 시작 실패', error.reason, error.message);
      game.configure({});
    }
  }
  // 로딩 중 도착한 이벤트도 게임 모듈이 준비된 뒤 반영한다.
  applyState();
  game.start();
}
