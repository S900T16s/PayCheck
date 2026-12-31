// Speicher von PayCheck: alle Daten liegen nur in diesem Browser (localStorage).
// Schlüssel sind Pfade wie "data/users/me/lists/days/2026-12-01", Werte einfache JSON-Objekte.
(() => {
  const KEY = 'paycheck-v1', PREV = 'paycheck-prev', BACK = 'paycheck-backup', DIRTY = 'paycheck-changed', LATER = 'paycheck-later', DAY = 864e5, ROOT = 'data/users/me';
  const LISTS = ['days', 'months', 'slips', 'acc'];
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } };
  const num = k => { try { return +localStorage.getItem(k) || 0 } catch { return 0 } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k) } catch {} };
  let all = read(KEY), before = [0, 0];
  // Zeitpunkt der ersten Änderung seit der letzten Sicherung (0 = alles gesichert)
  if (Object.keys(all).length && !num(DIRTY) && !num(BACK)) put(DIRTY, Date.now());
  const subs = new Set();
  const tell = () => subs.forEach(f => f());
  const save = next => { localStorage.setItem(KEY, JSON.stringify(next)); all = next; if (!num(DIRTY)) put(DIRTY, Date.now()); tell() };
  const snap = (id, d) => ({ id, exists: d !== undefined, data: () => d, metadata: { fromCache: false } });
  const watch = f => { subs.add(f); queueMicrotask(f); return () => subs.delete(f) };
  const db = {
    doc: p => ({
      set: async d => save({ ...all, [p]: d }),
      delete: async () => { const n = { ...all }; delete n[p]; save(n) },
      onSnapshot: next => watch(() => next(snap(p.split('/').pop(), all[p]))),
    }),
    collection: p => ({
      onSnapshot: next => watch(() => next({
        docs: Object.keys(all).filter(k => k.startsWith(p + '/')).map(k => snap(k.slice(p.length + 1), all[k])),
        metadata: { fromCache: false },
      })),
    }),
  };
  addEventListener('storage', e => { if (e.key === KEY) { all = read(KEY); tell() } });
  navigator.storage?.persist?.().catch(() => {});

  const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  window.store = {
    use: async n => n === 'db' ? db : { id: async () => 'me' },
    count: () => Object.keys(all).length,
    lastBackup: () => num(BACK),
    // Erinnern: etwas geändert, seit 7 Tagen keine Sicherung, und nicht in den letzten 24 Stunden auf „Später“ getippt
    due: () => Object.keys(all).length > 0 && num(DIRTY) > 0 && Date.now() - (num(BACK) || num(DIRTY)) >= 7 * DAY && Date.now() - num(LATER) >= DAY,
    later: () => put(LATER, Date.now()),
    export() {
      const out = { app: 'paycheck', version: 1, date: new Date().toISOString(), settings: all[ROOT + '/settings'] || null };
      for (const l of LISTS) {
        out[l] = {};
        for (const k in all) if (k.startsWith(`${ROOT}/lists/${l}/`)) out[l][k.split('/').pop()] = all[k];
      }
      return JSON.stringify(out);
    },
    markBackup() { put(BACK, Date.now()); put(DIRTY, 0); put(LATER, 0) },
    import(text) {
      const x = JSON.parse(text);
      if (!isObj(x) || x.app !== 'paycheck') throw Error('format');
      const n = {};
      if (isObj(x.settings)) n[ROOT + '/settings'] = x.settings;
      for (const l of LISTS) for (const [id, d] of Object.entries(x[l] || {}))
        if (/^\d{4}-\d\d(-\d\d)?$/.test(id) && isObj(d)) n[`${ROOT}/lists/${l}/${id}`] = d;
      if (!Object.keys(n).length) throw Error('leer');
      localStorage.setItem(PREV, JSON.stringify(all));
      before = [num(BACK), num(DIRTY)];
      save(n);
      put(BACK, Math.min(Date.parse(x.date) || Date.now(), Date.now())); put(DIRTY, 0);
    },
    clear() { localStorage.setItem(PREV, JSON.stringify(all)); before = [num(BACK), num(DIRTY)]; save({}); put(BACK, 0); put(DIRTY, 0) },
    undo() { save(read(PREV)); put(BACK, before[0]); put(DIRTY, before[1]) },
  };
})();
