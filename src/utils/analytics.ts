type EventData = { category: string; action: string; label?: string | undefined };

const queue: Array<{ type: 'page' | 'event'; payload: any }> = [];

export function trackPageView(path: string) {
  queue.push({ type: 'page', payload: { path, ts: Date.now() } });
}

export function trackEvent(category: string, action: string, label?: string) {
  const data: EventData = { category, action, label };
  queue.push({ type: 'event', payload: { ...data, ts: Date.now() } });
}

export function trackObjectView(objectId: string) {
  trackEvent('object', 'view', objectId);
}

export function trackAudioPlay(objectId: string, language: string) {
  trackEvent('audio', `play-${language}`, objectId);
}

export function getQueuedAnalytics() {
  return [...queue];
}
