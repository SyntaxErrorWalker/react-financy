export const generateId = (): string =>
  Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);

export const todayISO = (): string => new Date().toISOString().slice(0, 10);
