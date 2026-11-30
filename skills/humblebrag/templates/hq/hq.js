const HB_STATUSES = ['To apply', 'Unconfirmed', 'Applied', 'In progress', 'Not selected', 'Closed'];
const HB_THEMES = ['led', 'mentored', 'compromise', 'conflict', 'recovery', 'learned', 'influence', 'impact', 'initiative', 'customer', 'efficiency', 'quality', 'change', 'ambiguity', 'recognition'];
const HB_CREW = {HUMBLEBRAG: 1, LORE: 2, BARD: 3, SCOUT: 4, CHAMP: 5};
const HB_P = {
  HUMBLEBRAG: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  LORE: '<path d="M2 5.5c3.3-1.2 6.6-1 10 1 3.4-2 6.7-2.2 10-1v13c-3.3-1.2-6.6-1-10 1-3.4-2-6.7-2.2-10-1z"/><path d="M12 6.5v13"/>',
  BARD: '<path d="M20 3C11 4 6 10 5 20"/><path d="M20 3c-.5 7.5-5.5 12-12.5 13"/><path d="M9.5 12.5H15"/>',
  SCOUT: '<circle cx="6.5" cy="16" r="3.5"/><circle cx="17.5" cy="16" r="3.5"/><path d="M5 12.5 7 5h3l.5 7.5M19 12.5 17 5h-3l-.5 7.5M10 15.5h4"/>',
  CHAMP: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3.5 4M16 6h3a3 3 0 0 1-3.5 4"/><path d="M12 13v4M8.5 21h7M10 17h4"/>',
  you: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
  activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  todo: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  profile: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14 10h4M14 13.5h4"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  huddle: '<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-6v-2"/>',
  auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  stories: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/><path d="M7 12h6M7 16h4"/>',
  repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
};
window.hbSvg = (k) => HB_P[k] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HB_P[k]}</svg>` : '';
window.hbEsc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
// Every mention of a crew member gets its icon. Input must already be escaped.
window.hbCrew = (html) => String(html).replace(/\b(HUMBLEBRAG|LORE|BARD|SCOUT|CHAMP)\b(?! HQ)/g, (m) => `<span class="hb-crewname" style="--hb-h: var(--hb-c${HB_CREW[m]})"><span class="hb-ic">${hbSvg(m)}</span>${m}</span>`);
dash.draw('icon', (el) => { el.innerHTML = hbSvg(el.dataset.icon); });
dash.draw('crewtext', (el) => { el.innerHTML = hbCrew(hbEsc(el.dataset.crew || '')).replace(/\bYou\b/g, () => `<span class="hb-crewname" style="--hb-h: var(--color-fg)"><span class="hb-ic">${hbSvg('you')}</span>You</span>`); });
window.hbState = {q: '', status: '', sort: 'date', theme: ''};

dash.calc('summary', {
  title: 'Jobs by status',
  description: 'Number of jobs in each status, plus the total.',
  inputs: ['apps'],
  fn: (jobs) => [{metric: 'All', value: jobs.length}, ...HB_STATUSES.map((s) => ({metric: s, value: jobs.filter((j) => j.status === s).length}))],
});
dash.calc('lore_summary', {
  title: 'Stories at a glance',
  description: 'Roles, stories, strong stories and themes covered in the lore library.',
  inputs: ['lore_roles', 'lore_stories'],
  fn: (roles, stories) => {
    const themes = new Set();
    for (const s of stories) for (const t of (Array.isArray(s.themes) ? s.themes : [])) themes.add(t);
    return [{metric: 'Roles', value: roles.length}, {metric: 'Stories', value: stories.length}, {metric: 'Strong', value: stories.filter((s) => Number(s.strength) >= 3).length}, {metric: 'Themes', value: themes.size}];
  },
});

const hbParse = d3.utcParse('%Y-%m-%d');
const hbFmt = new Intl.DateTimeFormat(undefined, {day: 'numeric', month: 'short', timeZone: 'UTC'});
window.hbDate = (s) => { const d = s ? hbParse(s) : null; return d ? hbFmt.format(d) : ''; };
window.hbClass = (s) => ({'To apply': 'hb-s-muted', 'Unconfirmed': 'hb-s-warn', 'In progress': 'hb-s-ok', 'Not selected': 'hb-s-bad', 'Closed': 'hb-s-muted'})[s] || '';
window.hbLast = (r) => (r.last_update && r.last_update > (r.applied || '') ? r.last_update : (r.applied || r.last_update || r.found || ''));
window.hbFit = (r) => { const n = Math.max(0, Math.min(5, Math.round(Number(r.fit) || 0))); return n ? '●'.repeat(n) + '○'.repeat(5 - n) : '—'; };
window.hbSafeUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);
window.hbHost = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'Listing'; } };
const hbAt = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : new Intl.DateTimeFormat(undefined, {day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit'}).format(d); };

dash.draw('tile', (el) => {
  const s = dash.data('summary');
  const metric = decodeURIComponent(el.dataset.where.replace(/^metric=/, ''));
  const row = s.status === 'ok' && s.data ? s.data.find((r) => r.metric === metric) : null;
  el.textContent = row ? String(row.value) : '—';
  el.classList.toggle('hb-zero', !!row && row.value === 0);
});

window.hbFiltered = () => {
  const a = dash.data('apps');
  if (a.status !== 'ok') return [];
  const q = hbState.q.trim().toLowerCase();
  const low = (v) => String(v || '').toLowerCase();
  return a.data.filter((r) => (!hbState.status || r.status === hbState.status) && (!q || low(`${r.company} ${r.role} ${r.via}`).includes(q)))
    .sort((x, y) => hbState.sort === 'company' ? (d3.ascending(low(x.company), low(y.company)) || d3.descending(hbLast(x), hbLast(y)))
      : hbState.sort === 'fit' ? (d3.descending(Number(x.fit) || 0, Number(y.fit) || 0) || d3.descending(hbLast(x), hbLast(y)))
      : (d3.descending(hbLast(x), hbLast(y)) || d3.ascending(low(x.company), low(y.company))));
};

dash.draw('match', (el) => {
  const a = dash.data('apps');
  if (a.status !== 'ok') { el.textContent = '—'; return; }
  const n = hbFiltered().length, q = hbState.q.trim();
  el.classList.toggle('hb-hit', !!q && n > 0);
  el.innerHTML = !a.data.length ? hbCrew('No jobs yet. Ask SCOUT to find some.')
    : hbEsc(q ? (n ? `${n} match${n === 1 ? '' : 'es'} for "${q}": you may already have this one.` : `No jobs match "${q}".`) : `${n} of ${a.data.length} jobs${hbState.status ? `: ${hbState.status}` : ''}.`);
});

dash.draw('rows', (tb) => {
  tb.replaceChildren();
  const a = dash.data('apps');
  if (a.status !== 'ok') { if (a.status === 'error') { const td = tb.insertRow().insertCell(); td.colSpan = 8; td.textContent = 'Failed to load'; } return; }
  for (const r of hbFiltered()) {
    const tr = tb.insertRow();
    tr.dataset.key = encodeURIComponent(r.id);
    const c1 = tr.insertCell(); c1.className = 'hb-date'; c1.textContent = hbLast(r) ? hbDate(hbLast(r)) : '—';
    const c2 = tr.insertCell(); c2.className = 'hb-co'; c2.textContent = r.company || '';
    const c3 = tr.insertCell(); c3.textContent = r.role || '';
    if (r.location || r.work_type) { const s = document.createElement('div'); s.className = 'hb-note'; s.textContent = [r.location, r.work_type].filter(Boolean).join(' · '); c3.append(s); }
    const cf = tr.insertCell(); cf.className = 'hb-fit'; cf.textContent = hbFit(r); cf.title = r.fit ? `Fit ${r.fit} of 5` : 'Not scored yet';
    const c4 = tr.insertCell(); const pill = document.createElement('span'); pill.className = 'hb-pill ' + hbClass(r.status); pill.textContent = r.status || ''; c4.append(pill);
    const c5 = tr.insertCell(); c5.className = 'hb-nowrap'; c5.textContent = r.via || '—';
    const c6 = tr.insertCell(); c6.className = 'hb-note'; c6.textContent = [r.applied && hbLast(r) !== r.applied ? 'Applied ' + hbDate(r.applied) : '', r.note || ''].filter(Boolean).join(' · ');
    const c7 = tr.insertCell();
    if (hbSafeUrl(r.link)) { const l = document.createElement('a'); l.href = r.link; l.target = '_blank'; l.rel = 'noopener'; l.textContent = hbHost(r.link); c7.append(l); }
  }
});

const HB_RECENT_DAYS = 7;
window.hbRecent = () => {
  const a = dash.data('apps');
  if (a.status !== 'ok') return [];
  const latest = d3.max(a.data, (r) => hbLast(r));
  if (!latest) return [];
  const cutoff = d3.utcFormat('%Y-%m-%d')(d3.utcDay.offset(hbParse(latest), -(HB_RECENT_DAYS - 1)));
  return a.data.filter((r) => hbLast(r) >= cutoff).sort((x, y) => d3.descending(hbLast(x), hbLast(y)) || d3.descending(Number(x.id), Number(y.id)));
};
dash.draw('recent-sub', (el) => {
  const a = dash.data('apps');
  if (a.status !== 'ok') { el.textContent = '—'; return; }
  const n = hbRecent().length;
  el.textContent = n ? `${n} change${n === 1 ? '' : 's'} in the last ${HB_RECENT_DAYS} days.` : 'No activity yet.';
});
dash.draw('recent', (el) => {
  el.replaceChildren();
  const a = dash.data('apps');
  if (a.status !== 'ok') return;
  for (const r of hbRecent().slice(0, 20)) {
    const li = document.createElement('li');
    const d = document.createElement('span'); d.className = 'hb-date'; d.textContent = hbDate(hbLast(r));
    const main = document.createElement('span'); main.className = 'hb-recent-main';
    const pill = document.createElement('span'); pill.className = 'hb-pill ' + hbClass(r.status); pill.textContent = r.status === 'To apply' ? 'Found' : (r.status || '');
    const co = document.createElement('span'); co.className = 'hb-co'; co.textContent = r.company || '';
    const role = document.createElement('span'); role.textContent = r.role || '';
    main.append(pill, co, role); li.append(d, main);
    if (r.note) { const n = document.createElement('span'); n.className = 'hb-note hb-recent-note'; n.textContent = r.note; li.append(n); }
    el.append(li);
  }
});
dash.draw('todo', (el) => {
  el.replaceChildren();
  const a = dash.data('apps');
  if (a.status !== 'ok') return;
  const items = a.data.filter((r) => r.status === 'Unconfirmed' || /^(follow up|action:)/i.test(r.note || ''));
  for (const r of items) {
    const li = document.createElement('li');
    const b = document.createElement('b'); b.textContent = r.company || '';
    li.append(b, document.createTextNode(` — ${r.role || ''}: ${r.note || r.status}`));
    el.append(li);
  }
  if (!items.length) { const li = document.createElement('li'); li.textContent = 'Nothing waiting on you.'; el.append(li); }
});

// Lore
window.hbArr = (v) => Array.isArray(v) ? v : (typeof v === 'string' && v.trim() ? (() => { try { const p = JSON.parse(v); return Array.isArray(p) ? p : [v]; } catch (e) { return v.split(',').map((x) => x.trim()).filter(Boolean); } })() : []);
window.hbStrength = (s) => { const n = Math.max(1, Math.min(3, Number(s.strength) || 1)); return '●'.repeat(n) + '○'.repeat(3 - n); };
window.hbShare = (s) => ({public: 'Public', interview: 'Interviews only', private: 'Private'})[s.share] || 'Public';
dash.draw('lore-sub', (el) => {
  const s = dash.data('lore_summary');
  if (s.status !== 'ok' || !s.data) { el.textContent = '—'; return; }
  const v = (m) => (s.data.find((r) => r.metric === m) || {}).value || 0;
  el.innerHTML = hbCrew(hbEsc(v('Stories') ? `${v('Stories')} stories across ${v('Roles')} roles, ${v('Strong')} strong. ${v('Themes')} of ${HB_THEMES.length} themes covered.`
    : v('Roles') ? `${v('Roles')} roles, no stories yet. Ask LORE for a story session.` : 'Nothing yet. Share your CV with LORE to start.'));
});
dash.draw('lore-themes', (el) => {
  el.replaceChildren();
  const st = dash.data('lore_stories');
  if (st.status !== 'ok') return;
  const have = new Set();
  for (const s of st.data) for (const t of hbArr(s.themes)) have.add(t);
  for (const t of HB_THEMES) { const p = document.createElement('span'); p.className = 'hb-pill' + (have.has(t) ? ' hb-have' : ''); p.textContent = t; el.append(p); }
});
dash.draw('theme-sel', (sel) => {
  sel.replaceChildren(new Option('All themes', ''), ...HB_THEMES.map((t) => new Option(t, t)));
  sel.value = hbState.theme;
});
window.hbFacts = (rows) => {
  const dl = document.createElement('dl'); dl.className = 'hb-facts';
  for (const [k, v] of rows) { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd); }
  return dl;
};
// The full story, in the portfolio's format: chapters in STAR order, with captioned pictures.
const HB_PARTS = [['situation', 'Situation'], ['task', 'Task'], ['action', 'Action'], ['result', 'Result']];
window.hbLong = (s) => {
  const det = document.createElement('details');
  const sum = document.createElement('summary'); sum.textContent = 'The full story';
  const box = document.createElement('div'); box.className = 'hb-long';
  const ch = hbArr(s.chapters), figs = hbArr(s.figures).filter((f) => f && /^\/_blob\/[A-Za-z0-9_-]+$/.test(f.src || ''));
  for (const [k, label] of HB_PARTS) {
    const mine = ch.filter((x) => x && x.part === k), pics = figs.filter((f) => (f.part || 'result') === k);
    if (!mine.length && !pics.length) continue;
    const pt = document.createElement('p'); pt.className = 'hb-part'; pt.textContent = label; box.append(pt);
    for (const x of mine) {
      if (x.heading) { const h = document.createElement('h4'); h.textContent = x.heading; box.append(h); }
      for (const para of String(x.body || '').split(/\n\s*\n/)) { if (!para.trim()) continue; const p = document.createElement('p'); p.textContent = para.trim(); box.append(p); }
    }
    if (pics.length) {
      const g = document.createElement('div'); g.className = 'hb-figs';
      for (const f of pics) { const fig = document.createElement('figure'); const im = document.createElement('img'); im.src = f.src; im.alt = f.caption || ''; im.loading = 'lazy'; fig.append(im); if (f.caption) { const fc = document.createElement('figcaption'); fc.textContent = f.caption; fig.append(fc); } g.append(fig); }
      box.append(g);
    }
  }
  det.append(sum, box);
  return det;
};
dash.draw('lore', (el) => {
  el.replaceChildren();
  const ro = dash.data('lore_roles'), st = dash.data('lore_stories');
  if (ro.status !== 'ok' || st.status !== 'ok') { el.textContent = (ro.status === 'error' || st.status === 'error') ? 'Failed to load.' : '—'; return; }
  const roles = ro.data.slice().sort((x, y) => (Number(x.order) || 99) - (Number(y.order) || 99));
  const stories = st.data.filter((s) => !hbState.theme || hbArr(s.themes).includes(hbState.theme));
  const known = new Set(roles.map((r) => r.id));
  const groups = roles.map((r) => ({r, items: stories.filter((s) => s.role === r.id)}));
  const loose = stories.filter((s) => !known.has(s.role));
  if (loose.length) groups.push({r: {id: '_other', title: 'Other stories'}, items: loose});
  for (const {r, items} of groups) {
    if (hbState.theme && !items.length) continue;
    const sec = document.createElement('section'); sec.className = 'hb-role'; sec.id = 'role-' + r.id;
    const head = document.createElement('div'); head.className = 'hb-role-head';
    const h = document.createElement('h3'); h.textContent = [r.title, r.employer].filter(Boolean).join(', ');
    const when = document.createElement('span'); when.className = 'hb-note'; when.textContent = [r.start, r.end || (r.start ? 'now' : '')].filter(Boolean).join(' – ') + ` · ${items.length} stor${items.length === 1 ? 'y' : 'ies'}`;
    head.append(h, when); sec.append(head);
    if (r.summary) { const p = document.createElement('p'); p.className = 'hb-role-sum'; p.textContent = r.summary; sec.append(p); }
    const rf = [['Hired to', r.hired_to], ['Key wins', r.key_wins], ['Moved on', r.moved_on], ['Reported to', r.reported_to], ['Led', r.led], ['Worked with', r.worked_with]].filter(([, x]) => x);
    if (rf.length) { const det = document.createElement('details'); det.className = 'hb-role-more'; const sm = document.createElement('summary'); sm.className = 'hb-note'; sm.textContent = 'The role'; det.append(sm, hbFacts(rf)); sec.append(det); }
    const grid = document.createElement('div'); grid.className = 'hb-stories';
    for (const s of items) {
      const rich = hbArr(s.chapters).length > 0;
      const c = document.createElement('article'); c.className = 'hb-story' + (rich ? ' hb-story-rich' : ''); c.id = 'story-' + s.id;
      const t = document.createElement('b'); t.textContent = s.title || s.id;
      const meta = document.createElement('div'); meta.className = 'hb-tags';
      const str = document.createElement('span'); str.className = 'hb-fit'; str.textContent = hbStrength(s); str.title = 'Strength';
      const sh = document.createElement('span'); sh.className = 'hb-pill' + (s.share === 'private' ? ' hb-s-bad' : s.share === 'interview' ? ' hb-s-warn' : ''); sh.textContent = hbShare(s);
      meta.append(str, sh);
      for (const th of hbArr(s.themes)) { const p = document.createElement('span'); p.className = 'hb-pill hb-s-muted'; p.textContent = th; meta.append(p); }
      c.append(t);
      if (s.headline) { const p = document.createElement('p'); p.className = 'hb-headline'; p.textContent = s.headline; c.append(p); }
      c.append(meta);
      const sts = hbArr(s.stats).filter((x) => x && x.figure);
      const ms = hbArr(s.metrics);
      if (sts.length) {
        const row = document.createElement('div'); row.className = 'hb-stats';
        for (const x of sts) { const sp = document.createElement('span'); const f = document.createElement('b'); f.textContent = x.figure; sp.append(f, document.createTextNode(x.label || '')); row.append(sp); }
        c.append(row);
      } else if (ms.length) { const m = document.createElement('span'); m.className = 'hb-note'; m.textContent = ms.join(' · '); c.append(m); }
      const facts = [['Year', s.year], ['Product', s.product], ['Audience', hbArr(s.audience).join(', ')], ['Worked with', s.worked_with]].filter(([, x]) => x);
      if (facts.length) c.append(hbFacts(facts));
      const det = document.createElement('details');
      const sum = document.createElement('summary'); sum.textContent = rich ? 'At a glance' : 'The story';
      const dl = document.createElement('dl'); dl.className = 'hb-star';
      for (const [k, label] of [['situation', 'Situation'], ['task', 'Task'], ['action', 'Action'], ['result', 'Result']]) {
        if (!s[k]) continue;
        const dt = document.createElement('dt'); dt.textContent = label; const dd = document.createElement('dd'); dd.textContent = s[k]; dl.append(dt, dd);
      }
      const oq = hbArr(s.open_questions);
      if (oq.length) { const dt = document.createElement('dt'); dt.innerHTML = hbCrew('LORE still wants to know'); const dd = document.createElement('dd'); dd.textContent = oq.join(' '); dl.append(dt, dd); }
      det.append(sum, dl); c.append(det);
      if (rich) c.append(hbLong(s));
      const rel = hbArr(s.related).map((id) => st.data.find((x) => x.id === id)).filter(Boolean);
      if (rel.length) {
        const rw = document.createElement('div'); rw.className = 'hb-related';
        const lb = document.createElement('span'); lb.className = 'hb-note'; lb.textContent = 'Related:'; rw.append(lb);
        for (const x of rel) { const a = document.createElement('a'); a.href = '#story-' + x.id; a.textContent = x.title || x.id; rw.append(a); }
        c.append(rw);
      }
      grid.append(c);
    }
    if (!items.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.textContent = 'No stories yet.'; grid.append(p); }
    sec.append(grid); el.append(sec);
  }
  if (!el.childNodes.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.innerHTML = hbCrew(hbEsc(hbState.theme ? `No "${hbState.theme}" stories yet. Ask LORE for one.` : 'No roles yet. Share your CV with LORE to start.')); el.append(p); }
});
for (const sel of document.querySelectorAll('.hb-theme')) sel.addEventListener('change', () => { hbState.theme = sel.value; dash.draw('lore'); });

// Templates: base CV and cover letter, saved by BARD in data/hq/templates
const HB_TPL = [['cv', 'Base CV'], ['letter', 'Cover letter']];
window.hbIsWritten = (t) => !!(t && (t.company || t.job));
window.hbPaper = () => '<div class="hb-paper" aria-hidden="true"><i class="hb-pstripe"></i><i class="hb-ph"></i><i style="width:40%"></i><i style="margin-top:6px"></i><i></i><i style="width:80%"></i><i style="margin-top:6px"></i><i></i><i style="width:70%"></i></div>';
dash.draw('templates', (el) => {
  el.replaceChildren();
  const d = dash.data('hq_templates');
  if (d.status !== 'ok') { el.textContent = d.status === 'error' ? 'Failed to load.' : '—'; return; }
  const extra = d.data.filter((t) => !HB_TPL.some(([id]) => id === t.id) && !hbIsWritten(t)).sort((x, y) => (Number(x.order) || 99) - (Number(y.order) || 99));
  for (const t of [...HB_TPL.map(([id, title]) => d.data.find((x) => x.id === id) || {id, title, blank: true}), ...extra]) {
    const c = document.createElement('article'); c.className = 'hb-file' + (t.blank ? ' hb-blank' : '');
    c.innerHTML = hbPaper();
    const b = document.createElement('b'); b.textContent = t.title || t.id;
    const n = document.createElement('span'); n.className = 'hb-note';
    n.innerHTML = t.blank ? hbCrew('Not made yet.<br>BARD makes it after your story sessions.') : hbCrew(hbEsc([t.note, t.updated ? 'Updated ' + hbAt(t.updated) : '', t.by ? 'by ' + t.by : ''].filter(Boolean).join(' · ')));
    const row = document.createElement('div'); row.className = 'hb-row';
    for (const f of [t.pdf, t.docx].filter((f) => f && typeof f.url === 'string' && /^\/_blob\//.test(f.url))) {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'hb-btn';
      btn.innerHTML = `<span class="hb-ic">${hbSvg('down')}</span>`; btn.append(document.createTextNode((f.name || '').toLowerCase().endsWith('.docx') ? 'Word' : 'PDF'));
      btn.dataset.url = f.url; btn.dataset.name = f.name || 'document';
      row.append(btn);
    }
    if (hbSafeUrl(t.doc_url)) { const a = document.createElement('a'); a.className = 'hb-btn'; a.href = t.doc_url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open editable doc'; row.append(a); }
    c.append(b, n); if (row.childNodes.length) c.append(row);
    el.append(c);
  }
});
// Written for applications: letters and answers written for one job, kept in data/hq/templates with a company
const HB_KIND = {letter: 'Cover letter', answer: 'Answer', cv: 'Tailored CV', message: 'Message'};
hbState.copied = '';
dash.draw('written', (el) => {
  el.replaceChildren();
  const d = dash.data('hq_templates');
  if (d.status !== 'ok') { el.textContent = d.status === 'error' ? 'Failed to load.' : '—'; return; }
  const items = d.data.filter(hbIsWritten).sort((x, y) => String(y.updated || '').localeCompare(String(x.updated || '')));
  if (!items.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.innerHTML = hbCrew('Nothing yet. When BARD writes a cover letter or an answer for a job, a copy lands here.'); el.append(p); return; }
  const groups = new Map();
  for (const t of items) { const k = [t.company, t.role].filter(Boolean).join(' · ') || 'Other'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }
  for (const [k, list] of groups) {
    const g = document.createElement('section'); g.className = 'hb-wgroup';
    const h = document.createElement('h3'); h.textContent = k;
    const box = document.createElement('div'); box.className = 'hb-wlist';
    for (const t of list) {
      const c = document.createElement('article'); c.className = 'hb-wcard';
      const top = document.createElement('div'); top.className = 'hb-wtop';
      const b = document.createElement('b'); b.textContent = t.title || HB_KIND[t.kind] || 'Document';
      const n = document.createElement('span'); n.className = 'hb-note'; n.innerHTML = hbCrew(hbEsc([t.title ? HB_KIND[t.kind] : '', t.updated ? hbAt(t.updated) : '', t.by ? 'by ' + t.by : ''].filter(Boolean).join(' · ')));
      top.append(b, n); c.append(top);
      if (t.question) { const q = document.createElement('p'); q.className = 'hb-wq'; q.textContent = t.question; c.append(q); }
      const failed = hbState.copied === 'fail:' + t.id;
      if (t.text) {
        const det = document.createElement('details'); if (failed) det.open = true;
        const sm = document.createElement('summary'); sm.textContent = t.kind === 'answer' ? 'Show answer' : 'Show text';
        const p = document.createElement('p'); p.className = 'hb-wtext'; p.textContent = t.text;
        det.append(sm, p); c.append(det);
      }
      const row = document.createElement('div'); row.className = 'hb-row';
      if (t.text) { const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'hb-btn'; cp.dataset.copy = t.id; cp.textContent = hbState.copied === t.id ? 'Copied' : failed ? 'Select the text to copy it' : 'Copy'; row.append(cp); }
      for (const f of [t.pdf, t.docx].filter((f) => f && typeof f.url === 'string' && /^\/_blob\//.test(f.url))) {
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'hb-btn';
        btn.innerHTML = `<span class="hb-ic">${hbSvg('down')}</span>`; btn.append(document.createTextNode((f.name || '').toLowerCase().endsWith('.docx') ? 'Word' : 'PDF'));
        btn.dataset.url = f.url; btn.dataset.name = f.name || 'document';
        row.append(btn);
      }
      if (hbSafeUrl(t.doc_url)) { const a = document.createElement('a'); a.className = 'hb-btn'; a.href = t.doc_url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open editable doc'; row.append(a); }
      if (row.childNodes.length) c.append(row);
      box.append(c);
    }
    g.append(h, box); el.append(g);
  }
});
document.getElementById('templates').addEventListener('click', async (e) => {
  const cp = e.target.closest('button[data-copy]');
  if (cp) {
    const d = dash.data('hq_templates');
    const t = d.status === 'ok' ? d.data.find((x) => x.id === cp.dataset.copy) : null;
    if (!t) return;
    try { await navigator.clipboard.writeText(t.text || ''); hbState.copied = t.id; } catch (err) { hbState.copied = 'fail:' + t.id; }
    dash.draw('written');
    setTimeout(() => { if (hbState.copied === t.id) { hbState.copied = ''; dash.draw('written'); } }, 1500);
    return;
  }
  const btn = e.target.closest('button[data-url]');
  if (!btn) return;
  try {
    const downloads = await claude.use('downloads');
    const blob = await (await fetch(btn.dataset.url)).blob();
    if (!downloads) throw new Error('no downloads');
    await downloads.save({filename: btn.dataset.name, data: blob});
  } catch (err) { window.open(btn.dataset.url, '_blank', 'noopener'); }
});

// Sections (Profile and Huddle): simple markdown, [todo] items become tick-to-dismiss pips, aligned in one column
const HB_PATHS = {brief: 'data/brief/sections/', profile: 'data/profile/sections/'};
window.hbTodoBtn = (line, done, noClear) => `<select class="hb-st${done ? ' hb-st-done' : ''}" data-st="${line}" aria-label="Status"><option value="todo"${done ? '' : ' selected'}>To do</option><option value="done"${done ? ' selected' : ''}>Done</option>${noClear ? '' : '<option value="clear">Clear</option>'}</select>`;
window.hbInline = (s, line) => hbCrew(hbEsc(s))
  .replace(/\s*\[todo\]/gi, line === undefined ? ' <span class="hb-pip">To do</span>' : ' ' + hbTodoBtn(line))
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (m, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
window.hbMd = (src) => {
  const lines = String(src || '').replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push([i, lines[i]]); i++; }
      const body = rows.filter((r, k) => !(k === 1 && /^\s*\|?\s*:?-{2,}/.test(r[1])));
      const [head, ...rest] = body;
      const status = rest.some(([, r]) => /\[todo\]/i.test(r)) || /your answer/i.test(head[1]);
      const stCell = (n, r) => status ? `<td class="hb-stcol">${hbTodoBtn(n, !/\[todo\]/i.test(r))}</td><td class="hb-spcol"></td>` : '';
      out.push('<div class="hb-wrap"><table class="hb-table"><thead><tr>' + cells(head[1]).map((c) => `<th>${hbInline(c)}</th>`).join('') + (status ? '<th class="hb-stcol"></th><th class="hb-spcol"></th>' : '') + '</tr></thead><tbody>' +
        rest.map(([n, r]) => '<tr>' + cells(r).map((c) => `<td>${hbInline(c.replace(/\s*\[todo\]/gi, '') || (status ? '—' : ''))}</td>`).join('') + stCell(n, r) + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\s*[-*] /.test(l) || /^\s*\d+\. /.test(l)) {
      const ordered = /^\s*\d+\. /.test(l);
      const items = [];
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*[-*] /.test(lines[i]))) { items.push([i, lines[i].replace(/^\s*([-*]|\d+\.) /, '')]); i++; }
      out.push(`<${ordered ? 'ol' : 'ul'}>` + items.map(([n, t]) => `<li>${hbInline(t, n)}</li>`).join('') + `</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = [], start = i;
    while (i < lines.length && lines[i].trim() && !/^\s*(\||[-*] |\d+\. )/.test(lines[i])) { para.push(lines[i].trim()); i++; }
    const text = para.join(' ');
    out.push(`<p>${text.split(/(?<=[.!?])\s+(?=[A-Z"'(])/).map((x) => hbInline(x, para.length === 1 ? start : undefined)).join('<br>')}</p>`);
  }
  return out.join('');
};
window.hbSections = (id) => { const b = dash.data(id); return b.status === 'ok' ? b.data.slice().sort((x, y) => (Number(x.order) || 99) - (Number(y.order) || 99)) : []; };
window.hbSaveSection = async (source, id, body, status) => {
  const db = await claude.use('db');
  if (!db) throw new Error('no db');
  await db.doc(HB_PATHS[source] + id).update(Object.assign({body, updated: new Date().toISOString(), by: 'You'}, source === 'profile' ? {status: status || (/\[todo\]/i.test(body) ? 'todo' : 'done')} : {}));
};
window.hbEdit = (source, id) => {
  const s = hbSections(source).find((x) => x.id === id);
  for (const f of document.querySelectorAll(`.hb-form[data-for="${source}"]`)) {
    f.hidden = false;
    const sel = f.querySelector('.hb-fsel'); if (sel) sel.value = id;
    const ta = f.querySelector('.hb-ftext'); if (ta) { ta.value = s ? (s.body || '') : ''; ta.focus(); }
    for (const p of f.querySelectorAll('.hb-funsaved')) p.hidden = true;
    f.scrollIntoView({block: 'nearest'});
  }
};
// Which crew member uses each Profile section, and for what.
const HB_USES = {
  basics: [['BARD', 'Puts these on your CV and letters.'], ['SCOUT', 'Fills in the contact fields on application forms.']],
  look: [['BARD', 'Styles your CV, letters and templates with your colours and font.'], ['HUMBLEBRAG', 'Styles this HQ with them too.']],
  market: [['SCOUT', 'Searches these countries and job sites.'], ['BARD', 'Writes in your spelling and follows local CV conventions.'], ['CHAMP', 'Judges fit and pay against your market.']],
  targets: [['SCOUT', 'Looks for these roles and skips your dealbreakers.'], ['CHAMP', 'Ranks each job against what you want.'], ['BARD', 'Pitches you at the level you are aiming for.']],
  mail: [['SCOUT', 'Reads job alerts and replies, and keeps your jobs list current.']],
  voice: [['BARD', 'Writes so it sounds like you.'], ['CHAMP', 'Coaches your pitch in your own words.']],
  claims: [['BARD', 'Leaves confidential details and untrue assumptions out of everything it writes.'], ['LORE', 'Helps you talk about confidential work by its skills, not its details.']],
  answers: [['SCOUT', 'Uses these to fill in application forms.'], ['BARD', 'Uses them when a letter or answer needs them.']],
};
window.hbUses = (id) => { const u = HB_USES[id]; return u ? '<ul class="hb-uses">' + u.map(([c, t]) => `<li>${hbCrew(hbEsc(c))} ${hbEsc(t)}</li>`).join('') + '</ul>' : ''; };
function hbDrawSections(source, empty) {
  return (el) => {
    const b = dash.data(source);
    if (b.status !== 'ok') { el.textContent = b.status === 'error' ? 'Failed to load.' : '—'; return; }
    const secs = hbSections(source);
    if (!secs.length) { el.innerHTML = hbCrew(hbEsc(empty)); return; }
    el.innerHTML = secs.map((s) => {
      const st = source === 'profile' && s.status ? hbTodoBtn('all', s.status === 'done', true) : '';
      return `<section class="hb-sec" id="${source}-${hbEsc(s.id)}" data-sec="${hbEsc(s.id)}">
        <div class="hb-shead"><h3>${hbEsc(s.title || s.id)}</h3><span class="hb-stcell">${st}</span><button type="button" class="hb-btn" data-edit="${hbEsc(s.id)}">Edit</button></div>
        ${source === 'profile' ? hbUses(s.id) : ''}${source === 'profile' && s.id === 'look' ? hbBrandTiles() : ''}<div class="hb-md">${hbMd(s.body)}</div>
        ${s.updated ? `<p class="hb-note">${hbCrew(hbEsc(`Updated ${hbAt(s.updated)}${s.by ? ' by ' + s.by : ''}`))}</p>` : ''}
      </section>`;
    }).join('');
  };
}
dash.draw('brief', hbDrawSections('brief', 'Empty. Ask HUMBLEBRAG to set it up.'));
dash.draw('profile', hbDrawSections('profile', 'Empty. Ask HUMBLEBRAG to set it up.'));
for (const box of document.querySelectorAll('#profile-sections, #brief-sections')) {
  const source = box.id.startsWith('profile') ? 'profile' : 'brief';
  box.addEventListener('click', (e) => { const edit = e.target.closest('[data-edit]'); if (edit) hbEdit(source, edit.dataset.edit); });
  box.addEventListener('change', async (e) => {
    const col = e.target.closest('input[data-col]');
    if (col) { col.disabled = true; try { await hbSaveTheme(col.dataset.col, col.value); } catch (err) { col.disabled = false; } return; }
    const sel = e.target.closest('select[data-st]');
    if (!sel) return;
    const id = sel.closest('[data-sec]').dataset.sec;
    const s = hbSections(source).find((x) => x.id === id);
    if (!s) return;
    const lines = String(s.body || '').split('\n');
    const k = sel.dataset.st, v = sel.value;
    const strip = (l) => l.replace(/\s*\[todo\]/gi, '');
    const setRow = (l) => {
      if (v === 'done') return strip(l);
      const isRow = /^\s*\|/.test(l);
      if (v === 'clear') return isRow ? l.replace(/^(\s*\|[^|]*\|).*$/, '$1 [todo] |') : strip(l) + ' [todo]';
      if (/\[todo\]/i.test(l)) return l;
      return isRow ? l.replace(/\s*\|\s*$/, ' [todo] |') : l + ' [todo]';
    };
    const body = k === 'all' ? (v === 'done' ? lines.map(strip).join('\n') : s.body || '') : lines.map((l, n) => String(n) === k ? setRow(l) : l).join('\n');
    sel.disabled = true;
    try { await hbSaveSection(source, id, body, k === 'all' ? v : undefined); } catch (err) { sel.disabled = false; }
  });
}
function hbDrawSel(source) {
  return (sel) => {
    const v = sel.value, secs = hbSections(source);
    sel.replaceChildren(...secs.map((s) => new Option(s.title || s.id, s.id)));
    if (secs.some((s) => s.id === v)) sel.value = v;
  };
}
dash.draw('brief-sel', hbDrawSel('brief'));
dash.draw('profile-sel', hbDrawSel('profile'));
for (const f of document.querySelectorAll('.hb-form')) {
  const source = f.dataset.for;
  const sel = f.querySelector('.hb-fsel'), ta = f.querySelector('.hb-ftext');
  if (sel && ta) sel.addEventListener('change', () => { const s = hbSections(source).find((x) => x.id === sel.value); ta.value = s ? (s.body || '') : ''; });
  for (const c of f.querySelectorAll('.hb-fcancel')) c.addEventListener('click', () => { f.hidden = true; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!sel || !ta || !sel.value || !HB_PATHS[source]) return;
    let ok = true;
    try { await hbSaveSection(source, sel.value, ta.value); } catch (err) { ok = false; }
    for (const p of f.querySelectorAll('.hb-funsaved')) p.hidden = ok;
    if (ok) f.hidden = true;
  });
}

// Tabs, filters and light/dark mode
window.hbShowTab = (id, link) => {
  if (!['start', 'jobs', 'recent', 'todo', 'profile', 'lore', 'templates', 'brief'].includes(id)) return;
  for (const p of document.querySelectorAll('[role=tabpanel]')) p.hidden = p.id !== id;
  for (const t of document.querySelectorAll('#tiles')) t.hidden = id !== 'jobs';
  for (const t of document.querySelectorAll('.hb-tab')) { const on = t.dataset.tab === id; t.classList.toggle('hb-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; }
  if (link) dash.setLink(id);
};
window.hbSetStatus = (status) => {
  hbState.status = status;
  for (const t of document.querySelectorAll('.hb-tile')) { const on = (t.dataset.status || '') === status; t.classList.toggle('hb-active', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  for (const b of document.querySelectorAll('.hb-clear')) b.hidden = !status;
  hbShowTab('jobs', true); dash.draw('rows'); dash.draw('match');
};
for (const t of document.querySelectorAll('.hb-tile')) t.addEventListener('click', () => { const s = t.dataset.status || ''; hbSetStatus(s && s === hbState.status ? '' : s); });
for (const b of document.querySelectorAll('.hb-clear')) b.addEventListener('click', () => hbSetStatus(''));
for (const sel of document.querySelectorAll('.hb-sort')) sel.addEventListener('change', () => { hbState.sort = sel.value; dash.draw('rows'); dash.draw('match'); });
for (const inp of document.querySelectorAll('.hb-search')) inp.addEventListener('input', () => { hbState.q = inp.value; dash.draw('rows'); dash.draw('match'); });
const hbTabs = Array.from(document.querySelectorAll('.hb-tab'));
hbTabs.forEach((t, i) => {
  t.tabIndex = t.classList.contains('hb-on') ? 0 : -1;
  t.addEventListener('click', () => hbShowTab(t.dataset.tab, true));
  t.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = hbTabs[(i + d + hbTabs.length) % hbTabs.length];
    next.focus(); hbShowTab(next.dataset.tab, true);
  });
});
const HB_MODES = ['auto', 'light', 'dark'];
let hbMode = 'auto';
try { const m = localStorage.getItem('hb-mode'); if (HB_MODES.includes(m)) hbMode = m; } catch (e) {}
window.hbSetMode = (m) => {
  hbMode = m;
  try { localStorage.setItem('hb-mode', m); } catch (e) {}
  dash.draw('theme'); dash.draw('modeicon'); dash.draw('modelabel');
};
dash.draw('modeicon', (el) => { el.innerHTML = hbSvg(hbMode); });
dash.draw('modelabel', (el) => { el.textContent = hbMode[0].toUpperCase() + hbMode.slice(1); });
document.getElementById('mode').addEventListener('click', () => hbSetMode(HB_MODES[(HB_MODES.indexOf(hbMode) + 1) % 3]));

// HQ state: palette and font (from the Profile's Branding section), progress, and which tab to show
const hbCanvas = document.createElement('canvas').getContext('2d');
window.hbToHex = (t) => {
  t = String(t || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(t)) return t.toLowerCase();
  if (!t || !(window.CSS && CSS.supports && CSS.supports('color', t)) || !hbCanvas) return null;
  hbCanvas.fillStyle = '#000'; hbCanvas.fillStyle = t;
  const v = hbCanvas.fillStyle;
  return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : null;
};
window.hbStateDoc = (id) => { const d = dash.data('hq_state'); return d.status === 'ok' ? (d.data.find((x) => x.id === id) || null) : null; };
window.hbLookRow = (re) => {
  const look = hbSections('profile').find((x) => x.id === 'look');
  const row = look ? String(look.body || '').split('\n').find((l) => re.test(l)) : undefined;
  return row === undefined ? '' : row.replace(/^\s*\|[^|]*\|/, '').replace(/\|\s*$/, '').replace(/\(.*?\)|\[todo\]/gi, '').trim();
};
const HB_DEF = {colours: ['#e0464b', '#ea6a12', '#c99a00', '#2f9e63', '#1a86e6', '#8a4cc4'], bg_light: '#f7f7fb', bg_dark: '#131219'};
window.hbTheme = () => hbStateDoc('theme') || {};
window.hbThemeColours = () => {
  const t = hbTheme();
  const cs = Array.isArray(t.colours) ? t.colours.map(hbToHex).filter(Boolean) : [];
  return cs.length ? cs.slice(0, 6) : hbLookRow(/^\s*\|\s*colou?rs \(/i).split(/[,;]+/).map(hbToHex).filter(Boolean).slice(0, 6);
};
window.hbBg = (k) => hbToHex(hbTheme()['bg_' + k]) || hbToHex(hbLookRow(k === 'light' ? /^\s*\|\s*light background/i : /^\s*\|\s*dark background/i).split(/[,;]/)[0]);
window.hbThemeFont = () => {
  const raw = hbLookRow(/^\s*\|\s*fonts?\b/i) || hbTheme().font || '';
  const name = String(raw).split(/[,;]/)[0].replace(/[^A-Za-z0-9 \-]/g, '').trim();
  return name && !/^(any|default|none|no preference)$/i.test(name) ? name : '';
};
window.hbSaveTheme = async (key, value) => {
  const db = await claude.use('db');
  if (!db) throw new Error('no db');
  const t = hbTheme();
  const cs = (Array.isArray(t.colours) && t.colours.length ? t.colours : HB_DEF.colours).slice(0, 6);
  const patch = /^c\d$/.test(key) ? {colours: cs.map((c, i) => i === Number(key.slice(1)) ? value : c)} : {['bg_' + key]: value};
  await db.doc('data/hq/state/theme').update(patch);
};
window.hbBrandTiles = () => {
  const chosen = hbThemeColours();
  const cs = chosen.length ? chosen : HB_DEF.colours;
  const tile = (key, c, label) => `<label class="hb-swatch"><span style="background:${hbEsc(c)}"></span>${hbEsc(label || c)}<input type="color" value="${hbEsc(c)}" data-col="${key}" aria-label="Change ${hbEsc(label || 'colour')}"></label>`;
  const bl = hbBg('light') || HB_DEF.bg_light, bd = hbBg('dark') || HB_DEF.bg_dark;
  return `<div class="hb-brand"><div class="hb-brand-g"><b>Brand colours</b><div class="hb-swatches">${cs.map((c, i) => tile('c' + i, c)).join('')}</div></div>`
    + `<div class="hb-brand-g"><b>Background colours</b><div class="hb-swatches">${tile('light', bl, 'Light ' + bl)}${tile('dark', bd, 'Dark ' + bd)}</div></div></div>`
    + '<p class="hb-note" style="margin:0 0 var(--cds-gap-sm)">Click a colour to change it.<br>The light background is also your CV paper.</p>';
};
window.hbSwatches = () => hbBrandTiles();
let hbFontsDone = '';
window.hbLoadFonts = () => {
  const files = Array.isArray(hbTheme().font_files) ? hbTheme().font_files : [];
  const name = hbThemeFont().replace(/"/g, '');
  const key = name + JSON.stringify(files);
  if (!name || !files.length || key === hbFontsDone) return;
  hbFontsDone = key;
  let st = document.getElementById('hb-fontface');
  if (!st) { st = document.createElement('style'); st.id = 'hb-fontface'; document.head.append(st); }
  st.textContent = files.filter((f) => f && /^\/_blob\/[A-Za-z0-9_-]+$/.test(f.url)).map((f) => `@font-face { font-family: "${name}"; src: url("${f.url}"); font-weight: ${Number(f.weight) || 400}; font-style: ${f.style === 'italic' ? 'italic' : 'normal'}; font-display: swap; }`).join('\n');
};
const HB_STEPS = ['install', 'cv', 'profile', 'timeline', 'stories', 'documents'];
const HB_TRACK = [['install', 'Install the crew', 'You'], ['cv', 'Share your CV', 'HUMBLEBRAG'], ['profile', 'Set up your profile', 'HUMBLEBRAG'], ['timeline', 'Map your timeline', 'LORE'], ['stories', 'Tell your stories', 'LORE'], ['documents', 'Make your base CV', 'BARD']];
window.hbProgress = () => { const p = hbStateDoc('progress'); return (p && p.steps && typeof p.steps === 'object') ? p.steps : {install: 'done', cv: 'current'}; };
dash.draw('next', (el) => {
  const p = hbStateDoc('progress');
  el.innerHTML = hbCrew(hbEsc((p && p.next) || 'Say "Start HUMBLEBRAG" in a chat and share your CV.'));
});
dash.draw('track', (el) => {
  const steps = hbProgress();
  el.replaceChildren();
  for (const [k, label, who] of HB_TRACK) {
    const st = steps[k] || 'todo';
    const li = document.createElement('li');
    li.className = 'hb-step' + (st === 'done' ? ' hb-done' : st === 'current' ? ' hb-current' : '');
    li.dataset.step = k;
    const t = document.createElement('span'); t.className = 'hb-stext';
    const b = document.createElement('b'); b.textContent = label;
    const w = document.createElement('span'); w.className = 'hb-who'; w.innerHTML = hbCrew(hbEsc(who)).replace(/\bYou\b/g, () => `<span class="hb-crewname" style="--hb-h: var(--color-fg)"><span class="hb-ic">${hbSvg('you')}</span>You</span>`);
    t.append(b, w);
    if (st === 'current') { const h = document.createElement('span'); h.className = 'hb-here'; h.textContent = 'You are here'; t.append(h); }
    li.append(t); el.append(li);
  }
});
let hbViewAt = null, hbLanded = false;
const HB_MODE_CSS = {
  light: (bg) => `--color-bg: ${bg}; --color-panel: color-mix(in srgb, ${bg} 45%, #ffffff); --color-fg: #1c1a28; --color-fg-muted: #5e5b70; --color-border-line: #e3e2ec; --color-ok: #2f9e63; --color-bad: #e0464b; --color-warn: #b88a00; color-scheme: light;`,
  dark: (bg) => `--color-bg: ${bg}; --color-panel: color-mix(in srgb, ${bg} 92%, #ffffff); --color-fg: #ecebf4; --color-fg-muted: #a4a1b8; --color-border-line: #2d2b3b; --color-ok: #4cc483; --color-bad: #ff6b6f; --color-warn: #f0c03a; color-scheme: dark;`,
};
// The theme is drawn as a small stylesheet, so nothing outside a drawing is written.
dash.draw('theme', (el) => {
  const cs = hbThemeColours();
  const v = [];
  if (cs.length) {
    for (let i = 0; i < 6; i++) v.push(`--hb-c${i + 1}: ${cs[i % cs.length]};`);
    v.push(`--hb-stripe: linear-gradient(90deg, ${(cs.length > 1 ? cs : [cs[0], cs[0]]).join(', ')});`);
  }
  const bl = hbBg('light'), bd = hbBg('dark');
  if (bl) v.push(`--hb-bg-light: ${bl};`);
  const font = hbThemeFont();
  if (font) v.push(`--hb-font: "${font}", var(--font-anthropic-sans), system-ui, sans-serif; --hb-display: "${font}", var(--font-anthropic-sans), system-ui, sans-serif;`);
  const m = hbMode !== 'auto' ? hbMode : ((bl || bd) ? (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : '');
  const mode = m ? `#hq { ${HB_MODE_CSS[m](m === 'light' ? (bl || HB_DEF.bg_light) : (bd || HB_DEF.bg_dark))} background: var(--color-bg); padding: var(--cds-pad-lg); border-radius: var(--cds-radius); }` : '';
  el.textContent = `#hq { ${v.join(' ')} }\n${mode}`;
});
dash.onData(() => {
  hbLoadFonts();
  if (dash.data('hq_state').status !== 'ok') return;
  const view = hbStateDoc('view');
  if (view && view.tab && view.at && view.at !== hbViewAt) {
    const fresh = hbViewAt !== null || (Date.now() - new Date(view.at).getTime() < 10 * 60 * 1000);
    hbViewAt = view.at;
    if (fresh) { hbShowTab(view.tab, false); hbLanded = true; return; }
  }
  if (!hbLanded) {
    hbLanded = true;
    if (location.hash) { hbShowTab(location.hash.slice(1), false); return; }
    const steps = hbProgress();
    if (HB_STEPS.every((k) => steps[k] === 'done')) hbShowTab('jobs', false);
  }
});
