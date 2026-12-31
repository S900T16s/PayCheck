// Speicher von PayCheck: alle Daten liegen nur in diesem Browser (localStorage).
// Schlüssel sind Pfade wie "data/users/me/lists/days/2026-12-01", Werte einfache JSON-Objekte.
(() => {
  const KEY = 'paycheck-v1', PREV = 'paycheck-prev', BACK = 'paycheck-backup', ROOT = 'data/users/me';
  const LISTS = ['days', 'months', 'slips', 'acc'];
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } };
  let all = read(KEY);
  const subs = new Set();
  const tell = () => subs.forEach(f => f());
  const save = next => { localStorage.setItem(KEY, JSON.stringify(next)); all = next; tell() };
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
    lastBackup: () => { try { return +localStorage.getItem(BACK) || 0 } catch { return 0 } },
    export() {
      const out = { app: 'paycheck', version: 1, date: new Date().toISOString(), settings: all[ROOT + '/settings'] || null };
      for (const l of LISTS) {
        out[l] = {};
        for (const k in all) if (k.startsWith(`${ROOT}/lists/${l}/`)) out[l][k.split('/').pop()] = all[k];
      }
      return JSON.stringify(out);
    },
    markBackup() { try { localStorage.setItem(BACK, Date.now()) } catch {} },
    import(text) {
      const x = JSON.parse(text);
      if (!isObj(x) || x.app !== 'paycheck') throw Error('format');
      const n = {};
      if (isObj(x.settings)) n[ROOT + '/settings'] = x.settings;
      for (const l of LISTS) for (const [id, d] of Object.entries(x[l] || {}))
        if (/^\d{4}-\d\d(-\d\d)?$/.test(id) && isObj(d)) n[`${ROOT}/lists/${l}/${id}`] = d;
      if (!Object.keys(n).length) throw Error('leer');
      localStorage.setItem(PREV, JSON.stringify(all));
      save(n);
    },
    clear() { localStorage.setItem(PREV, JSON.stringify(all)); save({}) },
    undo() { save(read(PREV)) },
  };
})();
