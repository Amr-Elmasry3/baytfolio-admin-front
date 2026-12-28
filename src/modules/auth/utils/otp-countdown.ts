type CountdownStore = {
  getSnapshot: () => number;
  subscribe: (listener: () => void) => () => void;
  restart: () => void;
};

// Ticking seconds-remaining store anchored to when the OTP was sent,
// so the resend countdown survives re-renders and matches sentAt.
export function createCountdownStore(
  initialSeconds: number,
  sentAt: number | null,
): CountdownStore {
  let startedAt = sentAt;
  let timer: ReturnType<typeof window.setInterval> | undefined;
  const listeners = new Set<() => void>();

  function getSnapshot() {
    if (startedAt === null) return 0;
    const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
    return Math.max(0, initialSeconds - elapsedSeconds);
  }

  function stopTimer() {
    if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  }

  function ensureTimer() {
    if (timer === undefined && getSnapshot() > 0) {
      timer = window.setInterval(notify, 1000);
    }
  }

  function notify() {
    listeners.forEach((listener) => listener());
    if (getSnapshot() === 0) stopTimer();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    ensureTimer();
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) stopTimer();
    };
  }

  function restart() {
    startedAt = Date.now();
    ensureTimer();
    notify();
  }

  return { getSnapshot, subscribe, restart };
}

export function formatCountdown(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}
