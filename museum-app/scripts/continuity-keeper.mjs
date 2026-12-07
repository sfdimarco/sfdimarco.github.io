const keeperTimeout = 20_000;

export function createContinuityKeeper(now = Date.now, timeout = keeperTimeout) {
  let owner = null;
  let expires = 0;
  let paused = false;
  let frame = null;

  function owns(id) {
    return Boolean(id && id === owner && now() < expires);
  }

  return {
    owns,
    renew(id, isPaused) {
      if (!/^[a-f\d-]{36}$/i.test(id ?? '')) return false;
      if (now() < expires && id !== owner) return false;
      if (!owns(id)) frame = null;
      owner = id;
      expires = now() + timeout;
      paused = isPaused;
      return true;
    },
    setFrame(id, value) {
      if (!owns(id)) return false;
      frame = value;
      return true;
    },
    release(id) {
      if (owns(id)) expires = 0;
    },
    status() {
      if (now() >= expires) return { activity: 'offline', frame: null };
      return { activity: paused ? 'paused' : 'running', frame };
    },
  };
}
