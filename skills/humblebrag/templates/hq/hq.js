const HB_OLD = {'To apply': 'Found', 'Unconfirmed': 'Follow up', 'Your move': 'Follow up'};
const HB_STATUSES = ['Found', 'Follow up', 'Applied', 'In progress', 'Not selected', 'Closed'];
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
  news: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  open: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  act: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12.5 8.5 16 12l-3.5 3.5"/>',
  later: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6"/><path d="M12 16.8v.2"/>',
};
window.hbSvg = (k) => HB_P[k] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HB_P[k]}</svg>` : '';
window.hbEsc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
// Every mention of a crew member gets its icon. Input must already be escaped.
window.hbCrew = (html) => String(html).replace(/\b(HUMBLEBRAG|LORE|BARD|SCOUT|CHAMP)\b(?! HQ)/g, (m) => `<span class="hb-crewname" style="--hb-h: var(--hb-c${HB_CREW[m]})"><span class="hb-ic">${hbSvg(m)}</span>${m}</span>`);
dash.draw('icon', (el) => { el.innerHTML = hbSvg(el.dataset.icon); });
dash.draw('crewtext', (el) => { el.innerHTML = hbCrew(hbEsc(el.dataset.crew || '')).replace(/\bYou\b/g, () => `<span class="hb-crewname" style="--hb-h: var(--color-fg)"><span class="hb-ic">${hbSvg('you')}</span>You</span>`); });
window.hbState = {q: '', status: '', sort: 'date', theme: '', sel: new Set()};
window.HB_PAGE_VERSION = '2026.12.09.2';
// Jobs, with any decisions made on this page (data/jobs/updates) laid over the CSV until SCOUT folds them in.
window.hbJobs = () => {
  const a0 = dash.data('apps');
  if (a0.status !== 'ok') return a0;
  // Older names: "To apply" is now Found, and "Unconfirmed" (later "Your move") is now Follow up.
  const a = Object.assign({}, a0, {data: a0.data.map((r) => HB_OLD[r.status] ? Object.assign({}, r, {status: HB_OLD[r.status]}) : r)});
  const u = dash.data('job_updates');
  if (!u || u.status !== 'ok' || !u.data.length) return Object.assign({}, a, {data: a.data.map(hbDue)});
  const m = new Map(u.data.map((x) => [String(x.id), x]));
  return Object.assign({}, a, {data: a.data.map((r) => { const x = m.get(String(r.id)); return hbDue(x ? hbApplyUpdate(r, x) : r); })});
};
// Follow-ups: the hidden `due` column holds the day to follow up (YYYY-MM-DD). When it comes, the job, whatever its status,
// becomes Follow up, with its stage kept underneath (r.stage), so a snooze or a reply puts it back.
window.hbToday = () => d3.timeFormat('%Y-%m-%d')(new Date());
// Dates in the end-of-year break (22 Dec to 12 Jan) move to 13 Jan, when most teams are back.
window.hbHoliday = (s) => { const md = s.slice(5); return md >= '12-22' ? `${Number(s.slice(0, 4)) + 1}-01-13` : md <= '01-12' ? `${s.slice(0, 4)}-01-13` : s; };
window.hbAddWork = (n, from) => { const d = from ? new Date(from + 'T12:00:00') : new Date(); let k = 0; while (k < n) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w && w < 6) k++; } return hbHoliday(d3.timeFormat('%Y-%m-%d')(d)); };
window.hbAddDays = (n, from) => { const d = from ? new Date(from + 'T12:00:00') : new Date(); d.setDate(d.getDate() + n); return hbHoliday(d3.timeFormat('%Y-%m-%d')(d)); };
window.hbDue = (r) => {
  if (!r.due || r.status === 'Follow up' || r.due > hbToday()) return r;
  const note = String(r.note || ''), f = (note.match(/^\s*follow up\s*:\s*(.*)$/im) || [])[1] || '';
  const what = f.split(/;\s+/)[0].replace(/[.;]\s*$/, '');
  const act = /^\s*action\s*:/im.test(note) ? note : ['Action: Follow up' + (what ? ': ' + what : ' on this one'), note].filter(Boolean).join('\n');
  return Object.assign({}, r, {status: 'Follow up', stage: r.status, note: act});
};

dash.calc('summary', {
  title: 'Jobs by status',
  description: 'Number of jobs in each status, plus the total.',
  inputs: ['apps', 'job_updates'],
  fn: (jobs, ups) => { const m = new Map((ups || []).map((x) => [String(x.id), x.status])); const st = (j) => { const s = m.get(String(j.id)) || j.status; return HB_OLD[s] || s; }; return [{metric: 'All', value: jobs.length}, ...HB_STATUSES.map((s) => ({metric: s, value: jobs.filter((j) => st(j) === s).length}))]; },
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
// Status colours: Found is SCOUT's, Follow up is BARD's, In progress is CHAMP's, Applied is the text colour, and Not selected and Closed are muted.
window.hbClass = (s) => ({'Found': 'hb-s-found', 'Follow up': 'hb-s-follow', 'Applied': 'hb-s-applied', 'In progress': 'hb-s-prog', 'Not selected': 'hb-s-muted', 'Closed': 'hb-s-muted'})[s] || '';
window.hbLast = (r) => (r.last_update && r.last_update > (r.applied || '') ? r.last_update : (r.applied || r.last_update || r.found || ''));
window.hbFit = (r) => { const n = Math.max(0, Math.min(5, Math.round(Number(r.fit) || 0))); return n ? '●'.repeat(n) + '○'.repeat(5 - n) : '—'; };
window.hbObj = (v) => { if (typeof v !== 'string') return v; try { return JSON.parse(v); } catch (e) { return null; } };
window.hbSafeUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);
window.hbHost = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'Listing'; } };
const hbAt = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : new Intl.DateTimeFormat(undefined, {day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit'}).format(d); };
// A line at the top of each tab saying who to ask next; it doubles as the empty state.
const HB_GUIDE = {start: 'Use the chat and ask HUMBLEBRAG how to begin or continue your journey.', jobs: 'Use the chat to ask SCOUT to search for new roles, or BARD to help with an application.', profile: 'Use the chat to tell HUMBLEBRAG about who you are and what you\'re looking for, to find the best roles.', lore: 'Use the chat to tell LORE a story about something you\'re proud of, to add a new story to your library.', templates: 'Use the chat to ask BARD to tune your documents for the next application.'};
dash.draw('guide', (el) => {
  const page = el.dataset.page, s = hbProgress();
  const t = page === 'jobs' && (s.profile !== 'done' || s.stories !== 'done') ? 'Use the chat to tell HUMBLEBRAG about who you are and LORE about your proudest work first, so SCOUT knows what to look for.' : HB_GUIDE[page] || '';
  el.innerHTML = hbCrew(hbEsc(t));
});
// Shared with stories.js, which runs as its own script.
window.HB_THEMES = HB_THEMES; window.hbAt = hbAt;

// A tile counts the jobs with that status or that badge (a job with an action counts under Follow up too).
window.hbTileHit = (r, s) => r.status === s || hbBadge(r) === s;
dash.draw('tile', (el) => {
  const a = hbJobs();
  const metric = decodeURIComponent(el.dataset.where.replace(/^metric=/, ''));
  const n = a.status !== 'ok' ? null : metric === 'All' ? a.data.length : a.data.filter((r) => hbTileHit(r, metric)).length;
  el.textContent = n === null ? '—' : String(n);
  el.classList.toggle('hb-zero', n === 0);
});

window.hbFiltered = () => {
  const a = hbJobs();
  if (a.status !== 'ok') return [];
  const q = hbState.q.trim().toLowerCase();
  const low = (v) => String(v || '').toLowerCase();
  return a.data.filter((r) => (!hbState.sel.size || [...hbState.sel].some((s) => hbTileHit(r, s))) && (!q || low(`${r.company} ${r.role} ${r.via}`).includes(q)))
    .sort((x, y) => hbState.sort === 'company' ? (d3.ascending(low(x.company), low(y.company)) || d3.descending(hbLast(x), hbLast(y)))
      : hbState.sort === 'fit' ? (d3.descending(Number(x.fit) || 0, Number(y.fit) || 0) || d3.descending(hbLast(x), hbLast(y)))
      : (d3.descending(hbLast(x), hbLast(y)) || d3.ascending(low(x.company), low(y.company))));
};

dash.draw('match', (el) => {
  const a = hbJobs();
  if (a.status !== 'ok') { el.textContent = '—'; return; }
  const n = hbFiltered().length, q = hbState.q.trim();
  el.classList.toggle('hb-hit', !!q && n > 0);
  el.innerHTML = !a.data.length ? hbCrew('No jobs yet. Ask SCOUT to find some.')
    : hbEsc(q ? (n ? `${n} match${n === 1 ? '' : 'es'} for "${q}": you may already have this one.` : `No jobs match "${q}".`) : `${n} of ${a.data.length} jobs${hbState.status ? `: ${hbState.status}` : ''}. ${hbRecent().length} change${hbRecent().length === 1 ? '' : 's'} in the last ${HB_RECENT_DAYS} days.`);
});


const HB_RECENT_DAYS = 7;
// Jobs: one list for everything. Tiles filter it (several at once; All jobs clears them); each job opens to show its notes.
dash.draw('joblist', (ul) => {
  ul.replaceChildren();
  const a = hbJobs();
  if (a.status !== 'ok') { if (a.status === 'error') ul.textContent = 'Failed to load'; return; }
  for (const r of hbFiltered()) ul.append(hbItem(r));
});
window.hbRecent = () => {
  const a = hbJobs();
  if (a.status !== 'ok') return [];
  const latest = d3.max(a.data, (r) => hbLast(r));
  if (!latest) return [];
  const cutoff = d3.utcFormat('%Y-%m-%d')(d3.utcDay.offset(hbParse(latest), -(HB_RECENT_DAYS - 1)));
  return a.data.filter((r) => hbLast(r) >= cutoff).sort((x, y) => d3.descending(hbLast(x), hbLast(y)) || d3.descending(Number(x.id), Number(y.id)));
};
// A job's title links to its listing; Found jobs get two icon buttons: apply (open the listing) and close (not applying).
window.hbTitle = (r) => {
  if (hbSafeUrl(r.link)) { const a = document.createElement('a'); a.className = 'hb-jtitle'; a.href = r.link; a.target = '_blank'; a.rel = 'noopener'; a.title = 'Open the listing'; a.textContent = r.role || 'Listing'; return a; }
  const s = document.createElement('span'); s.className = 'hb-jtitle'; s.textContent = r.role || ''; return s;
};
window.hbFitDots = (r) => { const f = document.createElement('span'); f.className = 'hb-fit'; f.textContent = Number(r.fit) ? hbFit(r) : ''; f.title = Number(r.fit) ? `Fit ${r.fit} of 5` : 'Not scored yet'; return f; };
// Does this job need them? Found and Follow up jobs, and any note with an Action line (or an older note that starts "Follow up:").
window.hbNeeds = (r) => {
  if (r.status === 'Closed' || r.status === 'Not selected') return false;
  const note = String(r.note || '');
  return r.status === 'Found' || r.status === 'Follow up' || /^\s*action\s*:/im.test(note) || (!note.includes('\n') && /^follow up:/i.test(note));
};
// A decision made on the page, laid over the job until SCOUT folds it in: a new status, the to-do cleared, and a step added to the Timeline.
window.hbApplyUpdate = (r, x) => {
  let note = String(r.note || '');
  if (x.clear_action) note = note.includes('\n') ? note.split('\n').filter((l) => !/^\s*action\s*:/i.test(l)).join('\n') : note.replace(/^\s*(action|follow up)\s*:[^.]*\.?\s*/i, '');
  if (x.follow) note = /^\s*follow up\s*:/im.test(note) ? note.replace(/^(\s*follow up\s*:\s*)/im, `$1${x.follow}; `) : ['Follow up: ' + x.follow, note].filter(Boolean).join('\n');
  if (x.reason) { const step = `${hbDate(x.last_update) || x.last_update}: ${x.reason}`; note = /^\s*timeline\s*:/im.test(note) ? note.replace(/^(\s*timeline\s*:\s*)/im, `$1${step}; `) : [note, 'Timeline: ' + step].filter(Boolean).join('\n'); }
  return Object.assign({}, r, {status: x.status || r.status, last_update: x.last_update || r.last_update, note, due: x.due !== undefined ? x.due : r.due});
};
// Mentions of another job ("job 199") get its name, unless the note already gives it in brackets.
window.hbRefs = (text) => String(text).replace(/\bjob (\d+)\b(?!\s*[(:])/gi, (m, id) => { const a = dash.data('apps'); const j = a.status === 'ok' ? a.data.find((x) => String(x.id) === id) : null; return j ? `${m} (${[j.company, j.role].filter(Boolean).join(': ')})` : m; });
// One item, shared by Activity and To do: To do is Activity filtered to what needs them. The date opens and closes the notes; the badge switches the status.
hbState.open = (() => { try { return new Set(JSON.parse(localStorage.getItem('hb-open') || '[]')); } catch (e) { return new Set(); } })();
window.hbItem = (r) => {
  const li = document.createElement('li');
  if (r.status === 'Not selected' || r.status === 'Closed') li.classList.add('hb-done');
  const nl = hbNoteList(r); nl.classList.add('hb-recent-note');
  const has = nl.childNodes.length > 0, shut = has && !hbState.open.has(String(r.id));
  const d = document.createElement(has ? 'button' : 'span'); d.className = 'hb-date' + (has ? ' hb-tog' : '');
  if (has) { d.type = 'button'; d.dataset.tog = r.id; d.setAttribute('aria-expanded', String(!shut)); d.title = shut ? 'Show notes' : 'Hide notes'; d.innerHTML = hbSvg('chev'); }
  d.append(hbDate(hbLast(r)) || '—');
  if (shut) li.classList.add('hb-shut');
  const main = document.createElement('span'); main.className = 'hb-recent-main';
  const co = document.createElement('span'); co.className = 'hb-co'; co.textContent = r.company || ''; co.title = r.company || '';
  const tt = hbTitle(r); tt.title = (r.role || '') + (r.via ? ` (via ${r.via})` : '');
  const right = document.createElement('span'); right.className = 'hb-right'; right.append(hbFitDots(r));
  main.append(hbStatus(r), co, tt, right); li.append(d, main);
  if (has) { const pv = document.createElement('div'); pv.className = 'hb-preview ' + nl.firstChild.className; const f0 = nl.firstChild, i0 = f0.querySelector(':scope > .hb-n-i'), b0 = f0.querySelector(':scope > b'); if (i0) pv.append(i0.cloneNode(true)); if (b0) pv.append(b0.cloneNode(true), ' '); pv.append(f0.dataset.flat || f0.textContent); li.append(pv, nl); }
  return li;
};
// The badge: Found, Follow up (anything else that needs them), or the status. Its label and outline are always the same colour.
window.hbBadge = (r) => r.status === 'Found' ? 'Found' : hbNeeds(r) ? 'Follow up' : (r.status || '');
// Status switcher: the badge opens a menu of the statuses the job can move to. A move is saved as a page decision and added to the Timeline.
const HB_NEXT = {'Found': ['Applied', 'Closed'], 'Follow up': ['Applied', 'In progress', 'Not selected', 'Closed'], 'Applied': ['Follow up', 'In progress', 'Not selected', 'Closed'], 'In progress': ['Not selected', 'Closed'], 'Not selected': ['In progress'], 'Closed': ['Found', 'Applied']};
const hbWhy = (from, to) => to === 'Closed' ? (from === 'Found' ? 'not applying' : from === 'Follow up' ? "didn't apply" : 'withdrew') : to === 'Applied' ? 'applied' : to === 'Not selected' ? 'not selected' : to === 'Found' ? 'reopened' : 'moved to ' + to;
window.hbStatus = (r) => {
  const label = hbBadge(r);
  const wrap = document.createElement('span'); wrap.className = 'hb-sw';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'hb-pill hb-stat hb-swbtn ' + hbClass(label); b.dataset.swjob = r.id;
  b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false'); b.title = 'Change status';
  const t = document.createElement('span'); t.textContent = label; b.append(t); b.insertAdjacentHTML('beforeend', hbSvg('chev'));
  wrap.append(b); return wrap;
};
const hbJob = (id) => { const a = hbJobs(); return a.status === 'ok' ? a.data.find((x) => String(x.id) === String(id)) : null; };
// One decision per job until SCOUT folds it in: a second move on the same job keeps the first in its reason, so the Timeline has both.
window.hbSaveMove = async (id, spec) => {
  const db = await claude.use('db');
  if (!db) throw new Error('no db');
  const today = d3.timeFormat('%Y-%m-%d')(new Date());
  const u = dash.data('job_updates'); const old = u && u.status === 'ok' ? u.data.find((x) => String(x.id) === String(id)) : null;
  let reason = spec.reason + ' (on HQ)';
  if (old && old.reason && !old.reason.startsWith(reason)) reason += '; ' + (old.last_update && old.last_update !== today ? (hbDate(old.last_update) || old.last_update) + ': ' : '') + old.reason;
  const doc = {id: String(id), last_update: today, reason, clear_action: !!(spec.clear_action || (old && old.clear_action)), at: new Date().toISOString(), by: 'You'};
  const status = spec.status || (old && old.status); if (status) doc.status = status;
  const due = spec.due !== undefined ? spec.due : old ? old.due : undefined; if (due !== undefined) doc.due = due;
  const follow = spec.follow || (old && old.follow); if (follow) doc.follow = follow;
  await db.doc('data/jobs/updates/' + id).set(doc);
};
// The menu floats above the page, so no card clips it, and stays with its badge when the lists redraw.
hbState.menu = null;
const hbCloseMenus = () => { document.querySelectorAll('.hb-menu').forEach((m) => m.remove()); document.querySelectorAll('.hb-swbtn[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false')); hbState.menu = null; };
window.hbPlaceMenu = () => {
  const m = document.querySelector('.hb-menu'), s = hbState.menu; if (!m || !s) return;
  const b = [...document.querySelectorAll('.hb-swbtn')].find((x) => x.dataset.swjob === s.job);
  if (!b || !b.getClientRects().length) { hbCloseMenus(); return; }
  b.setAttribute('aria-expanded', 'true');
  const r = b.getBoundingClientRect(), h = m.offsetHeight, w = m.offsetWidth;
  const up = r.bottom + 4 + h > window.innerHeight && r.top - 4 - h >= 0;
  const x = Math.max(4, Math.min(r.left, window.innerWidth - w - 4)), y = up ? r.top - 4 - h : r.bottom + 4;
  m.style.left = x + 'px'; m.style.top = y + 'px';
  // If something above the menu shifts what fixed means, correct by what actually happened.
  const g = m.getBoundingClientRect(); if (Math.abs(g.left - x) > 1 || Math.abs(g.top - y) > 1) { m.style.left = (2 * x - g.left) + 'px'; m.style.top = (2 * y - g.top) + 'px'; }
};
window.addEventListener('scroll', () => window.hbPlaceMenu(), true);
window.addEventListener('resize', () => window.hbPlaceMenu());
const hbOpenMenu = (b) => {
  const r = hbJob(b.dataset.swjob); if (!r) return;
  const m = document.createElement('div'); m.className = 'hb-menu'; m.setAttribute('role', 'menu'); m.dataset.job = r.id;
  const h = document.createElement('div'); h.className = 'hb-mhead'; h.textContent = 'Move to'; m.append(h);
  for (const s of (HB_NEXT[hbBadge(r) === 'Follow up' ? 'Follow up' : r.status] || HB_STATUSES).filter((x) => x !== r.status)) { const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.dataset.swto = s; const p = document.createElement('span'); p.className = 'hb-pill hb-stat ' + hbClass(s); p.textContent = s; i.append(p); m.append(i); }
  if (r.status !== 'Found' && r.status !== 'Follow up' && /^\s*action\s*:/im.test(String(r.note || ''))) {
    m.append(document.createElement('hr'));
    const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.dataset.swdone = '1'; i.innerHTML = hbSvg('tick'); i.append('Done: clear the action'); m.append(i);
  }
  if (r.stage) { const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.dataset.swfu = '1'; i.innerHTML = hbSvg('tick'); i.append('Done: I followed up'); m.append(document.createElement('hr'), i); }
  // Follow-up dates, for any job: snooze anything in Follow up (however it got there), move a date that's set, or set one.
  const fu = hbBadge(r) === 'Follow up';
  {
    m.append(document.createElement('hr'));
    const sh = document.createElement('div'); sh.className = 'hb-mhead'; sh.textContent = fu ? 'Snooze for' : r.due ? `Follow up due ${hbDate(r.due)}. Move to` : 'Follow up in'; m.append(sh);
    for (const [label, v] of [['3 working days', 'w3'], ['1 week', 'd7'], ['2 weeks', 'd14']]) { const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.dataset.snooze = v; i.textContent = label; m.append(i); }
    const row = document.createElement('div'); row.className = 'hb-snzrow';
    const inp = document.createElement('input'); inp.type = 'date'; inp.className = 'hb-snzdate'; inp.min = hbToday(); if (r.due && r.due >= hbToday()) inp.value = r.due; inp.setAttribute('aria-label', 'Snooze until');
    const go = document.createElement('button'); go.type = 'button'; go.dataset.snooze = 'date'; go.textContent = fu ? 'Until this day' : 'On this day';
    row.append(inp, go); m.append(row);
    if (r.due && !r.stage) { const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.dataset.snooze = 'none'; i.textContent = 'No follow-up'; m.append(i); }
  }
  (document.querySelector('.hb') || document.body).append(m);
  const list = b.closest('[data-draw]');
  hbState.menu = {job: String(b.dataset.swjob), list: list ? list.dataset.draw : ''};
  window.hbPlaceMenu();
  const first = m.querySelector('button'); if (first) first.focus({preventScroll: true});
};
// Caught on the way down (capture), before the Dashboard's own handling of clicks on its lists can swallow them.
window.addEventListener('click', async (e) => {
  const tile = e.target.closest('.hb-tile');
  if (tile) { e.stopPropagation(); hbSetStatus(tile.dataset.status || ''); return; }
  const pick = e.target.closest('.hb-menu button');
  if (pick) {
    e.stopPropagation(); e.preventDefault();
    const m = pick.closest('.hb-menu'), r = hbJob(m.dataset.job); if (!r) return;
    const to = pick.dataset.swto, sz = pick.dataset.snooze;
    let spec;
    if (sz === 'none') spec = {reason: 'follow-up cleared', due: ''};
    else if (sz) {
      // A day they pick is used as picked; the quick choices count on from a follow-up date that's still ahead, or from today.
      const base = r.due && r.due > hbToday() ? r.due : '';
      const due = sz === 'date' ? (m.querySelector('.hb-snzdate').value || '') : sz[0] === 'w' ? hbAddWork(Number(sz.slice(1)), base) : hbAddDays(Number(sz.slice(1)), base);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) { const d = m.querySelector('.hb-snzdate'); if (d) d.focus(); return; }
      // A snoozed job leaves Follow up until the day: its Action becomes the thing to follow up, and a job in Follow up itself waits as Applied.
      // Setting a date on a job that isn't in Follow up leaves its Action where it is.
      const fu = hbBadge(r) === 'Follow up', verb = fu ? 'snoozed to' : r.due ? 'moved to' : 'set for';
      const act = r.stage || !fu ? '' : ((String(r.note || '').match(/^\s*action\s*:\s*(.*)$/im) || [])[1] || '').trim();
      spec = {reason: `follow-up ${verb} ${hbDate(due)}`, due, clear_action: !!act, follow: act || undefined, status: r.status === 'Follow up' && !r.stage ? 'Applied' : undefined};
    } else if (pick.dataset.swfu) {
      // Two chases with no reply is enough: after the second, no more reminders, and CHAMP suggests letting it rest.
      // A reminder on a job that isn't Applied or In progress is a one-off: done means done.
      const again = /followed up/i.test(String(r.note || ''));
      spec = !['Applied', 'In progress'].includes(r.stage) ? {reason: 'followed up', clear_action: true, due: ''} : again ? {reason: 'followed up again; no more reminders', clear_action: true, due: ''} : {reason: 'followed up', clear_action: true, due: hbAddWork(5)};
    } else spec = to ? {status: to, reason: hbWhy(r.stage || r.status, to), clear_action: !['In progress', 'Follow up'].includes(to), due: r.due && (r.stage || ['Closed', 'Not selected'].includes(to)) ? '' : undefined} : {reason: 'action done', clear_action: true};
    m.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    try { await hbSaveMove(r.id, spec); hbCloseMenus(); }
    catch (err) { m.querySelectorAll('button').forEach((x) => { x.disabled = false; }); m.querySelector('.hb-mhead').textContent = 'Not saved. Try again in a moment.'; }
    return;
  }
  // Inside the menu, let fields (the snooze date) get their own clicks, so the date picker opens.
  if (e.target.closest('.hb-menu')) { if (!e.target.closest('input, label')) e.stopPropagation(); return; }
  const b = e.target.closest('.hb-swbtn');
  const was = b && b.getAttribute('aria-expanded') === 'true';
  hbCloseMenus();
  if (b) { e.stopPropagation(); e.preventDefault(); if (!was) hbOpenMenu(b); return; }
  // Open or close an item's notes: the date button, or a click on the row itself (not its links, buttons or notes).
  let tg = e.target.closest('button[data-tog]');
  if (!tg) { const li = e.target.closest('.hb-recent > li'); if (li && !e.target.closest('a, button, .hb-recent-note') && !String(window.getSelection() || '')) tg = li.querySelector('button[data-tog]'); }
  if (!tg) return;
  e.stopPropagation(); e.preventDefault();
  const li = tg.closest('li'), id = String(tg.dataset.tog), shut = !li.classList.contains('hb-shut');
  li.classList.toggle('hb-shut', shut); tg.setAttribute('aria-expanded', String(!shut)); tg.title = shut ? 'Show notes' : 'Hide notes';
  if (shut) hbState.open.delete(id); else hbState.open.add(id);
  try { localStorage.setItem('hb-open', JSON.stringify([...hbState.open].slice(-500))); } catch (err) { /* remembered for this visit only */ }
  // If the list was rebuilt under the click, draw it again from the saved state.
  if (!li.isConnected) dash.draw('joblist');
}, true);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const m = document.querySelector('.hb-menu'); if (!m) return;
  const b = document.querySelector('.hb-swbtn[aria-expanded="true"]'); hbCloseMenus(); if (b) b.focus();
});
// Notes: one labelled line per part (see hq.md), shown as bullets: what's next first (Action, or how it ended), then Follow up, Clarify, Role, Fit, People, Logistics, Docs, Notes and Timeline; parts with nothing to say are hidden. Follow up, Clarify, People, Docs, Notes and Timeline split into sub-bullets at "; " (Timeline only before a date). [Name](https://…) shows as a named link. Older notes without labels show as written.
const HB_NOTE_PARTS = [['follow', 'Follow up'], ['clarify', 'Clarify'], ['role', 'Role'], ['fit', 'Fit'], ['people', 'People'], ['logistics', 'Logistics'], ['docs', 'Docs'], ['other', 'Notes'], ['timeline', 'Timeline']];
const HB_NOTE_SPLIT = new Set(['follow', 'clarify', 'people', 'docs', 'other', 'timeline']);
// Split at "; ", but never inside brackets; Timeline only where the next step starts with a date.
const hbSplit = (s, key) => {
  const out = []; let d = 0, cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(' || c === '[') d++; else if ((c === ')' || c === ']') && d) d--;
    if (c === ';' && !d && s[i + 1] === ' ' && (key !== 'timeline' || /^\s+(?:about\s+)?\d{1,2} [A-Z][a-z]{2}\b/.test(s.slice(i + 1)))) { out.push(cur); cur = ''; continue; }
    cur += c;
  }
  out.push(cur); return out.map((x) => x.trim()).filter(Boolean);
};
const HB_NOTE_RE = /^\s*(action|outcome|follow up|clarify|role|fit|people|logistics|docs|notes|timeline)\s*:\s*/i;
// Text with job names added and links made clickable: [Name](https://…) shows the name; a bare address shows as "link".
window.hbRich = (text) => {
  const f = document.createDocumentFragment(), s = hbRefs(text), re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s)]*[^\s).,;])/g;
  let i = 0, m;
  while ((m = re.exec(s))) { if (m.index > i) f.append(s.slice(i, m.index)); const a = document.createElement('a'); a.href = m[2] || m[3]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = m[1] || 'link'; f.append(a); i = m.index + m[0].length; }
  if (i < s.length) f.append(s.slice(i));
  return f;
};
const hbFlat = (t) => String(t).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '$1').replace(/https?:\/\/\S+/g, 'link');
window.hbNote = (note) => {
  const out = {legacy: ''};
  for (const l of String(note || '').split(/\n+/).map((x) => x.trim()).filter(Boolean)) {
    const m = l.match(HB_NOTE_RE);
    if (!m) { out.legacy = [out.legacy, l].filter(Boolean).join(' '); continue; }
    const k = m[1].toLowerCase(), key = k === 'follow up' ? 'follow' : k === 'notes' ? 'other' : k;
    out[key] = [out[key], l.slice(m[0].length)].filter(Boolean).join(' ');
  }
  return out;
};
window.hbNoteList = (r) => {
  const n = hbNote(r.note), ul = document.createElement('ul'); ul.className = 'hb-nlist';
  // Location and work type belong under Logistics.
  const loc = [r.location, r.work_type].filter(Boolean);
  if (loc.length && !loc.some((v) => String(n.logistics || '').toLowerCase().includes(String(v).toLowerCase()))) n.logistics = [loc.join(' · '), n.logistics].filter(Boolean).join('. ');
  const add = (label, text, key) => {
    const li = document.createElement('li'); li.dataset.flat = hbFlat(hbRefs(text));
    const b = document.createElement('b'); b.textContent = label; li.append(b);
    const parts = HB_NOTE_SPLIT.has(key) ? hbSplit(String(text), key) : [String(text)];
    if (parts.length > 1) { const sub = document.createElement('ul'); for (const p of parts) { const s = document.createElement('li'); s.append(hbRich(p.replace(/[;.]$/, ''))); sub.append(s); } li.append(sub); }
    else li.append(' ', hbRich(parts[0] || ''));
    ul.append(li);
  };
  // The lines that ask something of the person, now or later (Action, Follow up, Clarify), get an icon in place of the bullet.
  const ico = (k) => { const li = ul.lastChild, s = document.createElement('span'); li.classList.add('hb-n-ico', 'hb-n-' + k); s.className = 'hb-ic hb-n-i'; s.innerHTML = hbSvg(k); li.prepend(s); };
  // The top line says what happens next, in the job's status colour: an Action, or for a finished job, how it ended (an Outcome line, or the latest Timeline step).
  const tone = 'hb-n-action ' + hbClass(hbBadge(r));
  if (r.status === 'Found' && !n.action) n.action = "Apply, or close it if it isn't for you.";
  if (r.status === 'Not selected' || r.status === 'Closed') {
    const m = String(n.legacy || '').match(/^(not selected|not applying|withdrawn|role closed|closed)\s*:\s*(.*)$/i);
    if (m && !n.outcome) { n.outcome = m[2] || m[1]; n.legacy = ''; }
    const t = n.outcome || String(n.timeline || '').split(';')[0].trim();
    if (t) { add(r.status, t); ul.lastChild.className = tone; ul.lastChild.querySelector('b').remove(); }
  } else if (n.action) { add('Action', n.action); ul.lastChild.className = tone; ico('act'); }
  if (r.due && !n.follow && ['Applied', 'In progress'].includes(r.stage || r.status)) n.follow = 'Check in';
  for (const [k, label] of HB_NOTE_PARTS) if (n[k]) { add(k === 'follow' && r.due ? `Follow up by ${hbDate(r.due)}` : label, n[k], k); if (k === 'follow' || k === 'clarify') ico(k === 'follow' ? 'later' : 'ask'); }
  if (n.legacy) { const li = document.createElement('li'); li.append(hbRich(n.legacy)); ul.append(li); }
  return ul;
};
// The verb for a to-do: the Action sentence's first word when it is one, else worked out from what it says.
const HB_VERBS = ['apply', 'retry', 'check', 'confirm', 'reply', 'send', 'prepare', 'prep', 'book', 'call', 'email', 'follow', 'submit', 'sign', 'finish', 'complete', 'update', 'chase', 'accept', 'decline', 'attend', 'join', 'review', 'schedule', 'upload', 'read', 'write', 'choose', 'decide', 'thank'];
window.hbAct = (r) => {
  const note = String(r.note || '');
  if (r.status === 'Found' && !/^\s*action\s*:/im.test(note)) return 'Found';
  if (/^follow up:/i.test(note)) return 'Follow up';
  const t = note.replace(/^action:\s*/i, '').trim();
  const w = (t.match(/^[A-Za-z]+/) || [''])[0].toLowerCase();
  if (/^action:/i.test(note) && HB_VERBS.includes(w)) return w === 'prep' ? 'Prepare' : w === 'follow' ? 'Follow up' : w[0].toUpperCase() + w.slice(1);
  if (r.status === 'Unconfirmed' && !/^action:/i.test(note)) return 'Confirm';
  const rules = [[/\b(retry|try (?:it |the \w+ )?again)\b/i, 'Retry'], [/\b(interview|call|chat|meet|panel|screen)/i, 'Prepare'], [/\b(reply|respond)/i, 'Reply'], [/\b(assessment|take-home)/i, 'Complete'], [/\b(check|confirm)/i, 'Check'], [/\b(form|apply|submit)/i, 'Apply'], [/\b(send|email|message)/i, 'Send']];
  for (const [re, v] of rules) if (re.test(t)) return v;
  return 'Do';
};

// Lore
window.hbArr = (v) => Array.isArray(v) ? v : (typeof v === 'string' && v.trim() ? (() => { try { const p = JSON.parse(v); return Array.isArray(p) ? p : [v]; } catch (e) { return v.split(',').map((x) => x.trim()).filter(Boolean); } })() : []);
window.hbStrength = (s) => { const n = Math.max(1, Math.min(3, Number(s.strength) || 1)); return '●'.repeat(n) + '○'.repeat(3 - n); };
window.hbShare = (s) => ({public: 'Public', applications: 'Applications only', interview: 'Interviews only', private: 'Private'})[s.share] || 'Public';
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
    const pages = hbPages(t);
    if (pages.length) { const v = document.createElement('button'); v.type = 'button'; v.className = 'hb-thumb'; v.dataset.view = t.id; v.setAttribute('aria-label', 'View ' + (t.title || t.id)); const im = document.createElement('img'); im.src = pages[0]; im.alt = ''; v.append(im); c.append(v); }
    else c.innerHTML = hbPaper();
    const b = document.createElement('b'); b.textContent = t.title || t.id;
    const n = document.createElement('span'); n.className = 'hb-note';
    n.innerHTML = t.blank ? hbCrew('Not made yet.<br>BARD makes it after your story sessions.') : hbCrew(hbEsc([t.note, t.updated ? 'Updated ' + hbAt(t.updated) : '', t.by ? 'by ' + t.by : ''].filter(Boolean).join(' · ')));
    const row = hbActions(t, !t.blank && (pages.length || t.text));
    c.append(b, n); if (row.childNodes.length) c.append(row);
    el.append(c);
  }
});
// Shared by base documents and written ones.
window.hbPages = (t) => hbArr(t.pages).map((p) => typeof p === 'string' ? p : p && p.src).filter((u) => typeof u === 'string' && /^\/_blob\/[A-Za-z0-9_-]+$/.test(u));
window.hbFiles = (t) => [hbObj(t.pdf), hbObj(t.docx)].filter((f) => f && typeof f.url === 'string' && /^\/_blob\//.test(f.url));
window.hbActions = (t, view) => {
  const row = document.createElement('div'); row.className = 'hb-row';
  if (view) { const v = document.createElement('button'); v.type = 'button'; v.className = 'hb-btn'; v.dataset.view = t.id; v.textContent = 'View'; row.append(v); }
  const failed = hbState.copied === 'fail:' + t.id;
  if (t.text) { const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'hb-btn'; cp.dataset.copy = t.id; cp.textContent = hbState.copied === t.id ? 'Copied' : failed ? 'Open View to copy' : 'Copy'; row.append(cp); }
  for (const f of hbFiles(t)) {
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'hb-btn';
    btn.innerHTML = `<span class="hb-ic">${hbSvg('down')}</span>`; btn.append(document.createTextNode((f.name || '').toLowerCase().endsWith('.docx') ? 'Word' : 'PDF'));
    btn.dataset.url = f.url; btn.dataset.name = f.name || 'document';
    row.append(btn);
  }
  if (hbSafeUrl(t.doc_url)) { const a = document.createElement('a'); a.className = 'hb-btn'; a.href = t.doc_url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open editable doc'; row.append(a); }
  return row;
};
window.hbOpenViewer = (t) => {
  const d = document.querySelector('#templates dialog.hb-viewer');
  if (!d || !t) return;
  d.replaceChildren();
  const head = document.createElement('div'); head.className = 'hb-vhead';
  const h = document.createElement('b'); h.textContent = t.title || [HB_KIND[t.kind], t.company].filter(Boolean).join(' · ') || t.id;
  const x = document.createElement('button'); x.type = 'button'; x.className = 'hb-btn'; x.dataset.close = '1'; x.textContent = 'Close';
  head.append(h, hbActions(t, false), x); d.append(head);
  if (t.company) { const s = document.createElement('p'); s.className = 'hb-note'; s.textContent = [t.role, t.job ? 'job ' + t.job : ''].filter(Boolean).join(' · '); d.append(s); }
  const pages = hbPages(t);
  if (pages.length) for (const u of pages) { const im = document.createElement('img'); im.src = u; im.alt = 'Page'; im.className = 'hb-vpage'; d.append(im); }
  else if (t.text) { const p = document.createElement('div'); p.className = 'hb-vtext'; p.textContent = t.text; d.append(p); }
  d.showModal();
};
// Written for applications: letters and answers written for one job, kept in data/hq/templates with a company
const HB_KIND = {letter: 'Cover letter', answer: 'Answer', cv: 'Tailored CV', message: 'Message'};
hbState.copied = '';
dash.draw('written', (el) => {
  el.replaceChildren();
  const d = dash.data('hq_templates');
  if (d.status !== 'ok') { el.textContent = d.status === 'error' ? 'Failed to load.' : '—'; return; }
  const all = d.data.filter(hbIsWritten).sort((x, y) => String(y.updated || '').localeCompare(String(x.updated || '')));
  if (!all.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.innerHTML = hbCrew('Nothing yet. When BARD writes a cover letter or an answer for a job, a copy lands here.'); el.append(p); return; }
  const q = String(hbState.wq || '').trim().toLowerCase();
  const items = q ? all.filter((t) => [t.company, t.role, t.title, HB_KIND[t.kind], t.question, t.text].join(' ').toLowerCase().includes(q)) : all;
  const m = document.createElement('p'); m.className = 'hb-note'; m.textContent = q ? `${items.length} of ${all.length} match "${hbState.wq.trim()}".` : `${all.length} documents.`; el.append(m);
  const grid = document.createElement('div'); grid.className = 'hb-wgrid';
  for (const t of items) {
    const c = document.createElement('article'); c.className = 'hb-wtile';
    const k = document.createElement('span'); k.className = 'hb-pill hb-s-muted'; k.textContent = t.title || HB_KIND[t.kind] || 'Document';
    const co = document.createElement('b'); co.textContent = t.company || 'Other';
    const ro = document.createElement('span'); ro.className = 'hb-wrole'; ro.textContent = t.role || '';
    const n = document.createElement('span'); n.className = 'hb-note'; n.innerHTML = hbCrew(hbEsc([t.updated ? hbDate(String(t.updated).slice(0, 10)) : '', t.by ? 'by ' + t.by : ''].filter(Boolean).join(' · ')));
    c.append(k, co, ro, n, hbActions(t, !!(t.text || hbPages(t).length)));
    grid.append(c);
  }
  el.append(grid);
});
document.getElementById('templates').addEventListener('click', async (e) => {
  if (e.target.closest('[data-close]')) { const d = e.target.closest('dialog'); if (d) d.close(); return; }
  const vw = e.target.closest('[data-view]');
  if (vw) { const d = dash.data('hq_templates'); hbOpenViewer(d.status === 'ok' ? d.data.find((x) => x.id === vw.dataset.view) : null); return; }
  const cp = e.target.closest('button[data-copy]');
  if (cp) {
    const d = dash.data('hq_templates');
    const t = d.status === 'ok' ? d.data.find((x) => x.id === cp.dataset.copy) : null;
    if (!t) return;
    try { await navigator.clipboard.writeText(t.text || ''); hbState.copied = t.id; } catch (err) { hbState.copied = 'fail:' + t.id; }
    dash.draw('written'); dash.draw('templates');
    setTimeout(() => { if (hbState.copied === t.id) { hbState.copied = ''; dash.draw('written'); dash.draw('templates'); } }, 1500);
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
// A table cell that starts with "• " is a bulleted list, its items separated by " • ".
window.hbCell = (c) => /^•\s/.test(c) ? '<ul class="hb-clist">' + c.replace(/^•\s+/, '').split(/\s+•\s+/).map((x) => `<li>${hbInline(x)}</li>`).join('') + '</ul>' : hbInline(c);
window.hbMd = (src, ro) => {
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
      const status = !ro && (rest.some(([, r]) => /\[todo\]/i.test(r)) || /your answer/i.test(head[1]));
      const stCell = (n, r) => status ? `<td class="hb-stcol">${hbTodoBtn(n, !/\[todo\]/i.test(r))}</td><td class="hb-spcol"></td>` : '';
      out.push('<div class="hb-wrap"><table class="hb-table"><thead><tr>' + cells(head[1]).map((c) => `<th>${hbInline(c)}</th>`).join('') + (status ? '<th class="hb-stcol"></th><th class="hb-spcol"></th>' : '') + '</tr></thead><tbody>' +
        rest.map(([n, r]) => '<tr>' + cells(r).map((c) => `<td>${hbCell(c.replace(/\s*\[todo\]/gi, '') || (status ? '—' : ''))}</td>`).join('') + stCell(n, r) + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\s*[-*] /.test(l) || /^\s*\d+\. /.test(l)) {
      const ordered = /^\s*\d+\. /.test(l);
      const items = [];
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*[-*] /.test(lines[i]))) { items.push([i, lines[i].replace(/^\s*([-*]|\d+\.) /, '')]); i++; }
      out.push(`<${ordered ? 'ol' : 'ul'}>` + items.map(([n, t]) => `<li>${hbInline(t, ro ? undefined : n)}</li>`).join('') + `</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = [], start = i;
    while (i < lines.length && lines[i].trim() && !/^\s*(\||[-*] |\d+\. )/.test(lines[i])) { para.push(lines[i].trim()); i++; }
    const text = para.join(' ');
    out.push(`<p>${text.split(/(?<=[.!?])\s+(?=[A-Z"'(])/).map((x) => hbInline(x, !ro && para.length === 1 ? start : undefined)).join('<br>')}</p>`);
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
  positioning: [['BARD', 'Pitches you this way in every CV, letter and answer.'], ['CHAMP', 'Builds your pitch and interview answers from it.'], ['LORE', 'Adds to it as you tell your stories.']],
  sensitive: [['SCOUT', 'Answers voluntary survey questions on forms, the way you chose.'], ['BARD', 'Asks you before drawing on anything marked ask first.']],
  documents: [['SCOUT', 'Attaches these to application forms, and warns you if a file is out of date.'], ['BARD', 'Makes and updates your documents with the tool named here.']],
};
window.hbUses = (id) => { const u = HB_USES[id]; return u ? '<ul class="hb-uses">' + u.map(([c, t]) => `<li>${hbCrew(hbEsc(c))} ${hbEsc(t)}</li>`).join('') + '</ul>' : ''; };
function hbDrawSections(source, empty) {
  return (el) => {
    const b = dash.data(source);
    if (b.status !== 'ok') { el.textContent = b.status === 'error' ? 'Failed to load.' : '—'; return; }
    const secs = hbSections(source);
    if (!secs.length) { el.innerHTML = hbCrew(hbEsc(empty)); return; }
    el.innerHTML = secs.map((s) => {
      const st = source === 'profile' && s.status && !s.locked ? hbTodoBtn('all', s.status === 'done', true) : '';
      return `<section class="hb-sec" id="${source}-${hbEsc(s.id)}" data-sec="${hbEsc(s.id)}">
        <div class="hb-shead"><h3>${hbEsc(s.title || s.id)}</h3><span class="hb-stcell">${st}</span>${s.locked ? '<span class="hb-note">Set up in a chat</span>' : `<button type="button" class="hb-btn" data-edit="${hbEsc(s.id)}">Edit</button>`}</div>
        ${source === 'profile' ? hbUses(s.id) : ''}${source === 'profile' && s.id === 'look' ? hbBrandTiles() : ''}${source === 'brief' && s.id === 'log' ? `<details class="hb-logdet"><summary>Show recent changes</summary><div class="hb-md">${hbMd(s.body, s.locked)}</div></details>` : `<div class="hb-md">${hbMd(s.body, s.locked)}</div>`}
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
    sel.replaceChildren(...secs.filter((s) => !s.locked).map((s) => new Option(s.title || s.id, s.id)));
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

// What's new: release notes, written by HUMBLEBRAG to data/hq/releases when the crew is installed or updated
window.hbReleases = () => { const d = dash.data('hq_releases'); return d.status === 'ok' ? d.data.slice().sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')) || String(y.version || '').localeCompare(String(x.version || ''), undefined, {numeric: true})) : []; };
dash.draw('whatsnew', (el) => {
  const r = hbReleases()[0];
  if (!r) { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = hbCrew(hbEsc(`What's new, ${hbDate(r.date)}: ${r.title || 'HUMBLEBRAG has been updated'}. `)) + '<button type="button" data-news="1">See what\'s new</button>';
});
dash.draw('news', (el) => {
  el.replaceChildren();
  const rs = hbReleases();
  if (!rs.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.textContent = 'Nothing yet. Release notes appear here when HUMBLEBRAG is updated.'; el.append(p); return; }
  for (const r of rs) {
    const s = document.createElement('section'); s.className = 'hb-rel';
    const h = document.createElement('h3'); h.innerHTML = hbCrew(hbEsc(r.title || 'Update'));
    const m = document.createElement('p'); m.className = 'hb-note'; m.textContent = [hbDate(r.date), r.version ? 'version ' + r.version : ''].filter(Boolean).join(' · ');
    s.append(h, m);
    if (r.summary) { const p = document.createElement('p'); p.innerHTML = hbCrew(hbEsc(r.summary)); s.append(p); }
    const items = hbArr(r.items);
    if (items.length) { const ul = document.createElement('ul'); for (const it of items) { const li = document.createElement('li'); li.innerHTML = hbInline(String(it)); ul.append(li); } s.append(ul); }
    el.append(s);
  }
});
document.getElementById('start').addEventListener('click', (e) => { if (e.target.closest('[data-news]')) hbShowTab('news', true); });

// Tabs, filters and light/dark mode
window.hbShowTab = (id, link) => {
  // Activity and To do are now views of Jobs: To do is Found plus Follow up.
  if (id === 'todo') { hbState.sel = new Set(['Found']); return hbSetStatus('Follow up'); }
  if (id === 'recent') id = 'jobs';
  if (!['start', 'jobs', 'recent', 'todo', 'profile', 'lore', 'templates', 'brief', 'news'].includes(id)) return;
  for (const p of document.querySelectorAll('[role=tabpanel]')) p.hidden = p.id !== id;
  for (const t of document.querySelectorAll('#tiles')) t.hidden = id !== 'jobs';
  for (const t of document.querySelectorAll('.hb-tab')) { const on = t.dataset.tab === id; t.classList.toggle('hb-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; }
  if (link) dash.setLink(id);
};
// Tiles toggle; All jobs (or Clear filter) clears them.
window.hbSetStatus = (status) => {
  if (!status) hbState.sel.clear(); else if (hbState.sel.has(status)) hbState.sel.delete(status); else hbState.sel.add(status);
  hbState.status = [...hbState.sel].join(', ');
  for (const t of document.querySelectorAll('.hb-tile')) { const s = t.dataset.status || '', on = s ? hbState.sel.has(s) : !hbState.sel.size; t.classList.toggle('hb-active', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  for (const b of document.querySelectorAll('.hb-clear')) b.hidden = !hbState.sel.size;
  hbShowTab('jobs', true); dash.draw('joblist'); dash.draw('match');
};
// Tile clicks are handled with the other job controls, in the capture listener above.
for (const b of document.querySelectorAll('.hb-clear')) b.addEventListener('click', () => hbSetStatus(''));
for (const sel of document.querySelectorAll('.hb-sort')) sel.addEventListener('change', () => { hbState.sort = sel.value; dash.draw('joblist'); dash.draw('match'); });
for (const inp of document.querySelectorAll('.hb-wsearch')) inp.addEventListener('input', () => { hbState.wq = inp.value; dash.draw('written'); });
for (const inp of document.querySelectorAll('.hb-search')) inp.addEventListener('input', () => { hbState.q = inp.value; dash.draw('joblist'); dash.draw('match'); });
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
  const cs = hbArr(t.colours).map(hbToHex).filter(Boolean);
  return cs.length ? cs.slice(0, 6) : hbLookRow(/^\s*\|\s*colou?rs \(/i).split(/[,;]+/).map(hbToHex).filter(Boolean).slice(0, 6);
};
// Colours one to five are the crew's, the sixth is the accent. With fewer than six, the crew share them in turn and the accent is the last one.
const HB_SLOT = ['HUMBLEBRAG', 'LORE', 'BARD', 'SCOUT', 'CHAMP', 'Accent'];
window.hbSix = (cs) => cs.length ? [0, 1, 2, 3, 4].map((i) => cs[i % cs.length]).concat(cs[cs.length - 1]) : [];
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
  const cs = hbSix((hbArr(t.colours).length ? hbArr(t.colours) : HB_DEF.colours).slice(0, 6));
  const patch = /^c\d$/.test(key) ? {colours: cs.map((c, i) => i === Number(key.slice(1)) ? value : c)} : {['bg_' + key]: value};
  await db.doc('data/hq/state/theme').update(patch);
};
window.hbBrandTiles = () => {
  const chosen = hbThemeColours();
  const cs = chosen.length ? chosen : HB_DEF.colours;
  const tile = (key, c, label) => `<label class="hb-swatch"><span style="background:${hbEsc(c)}"></span><em>${hbEsc(label)}</em><code>${hbEsc(c)}</code><input type="color" value="${hbEsc(c)}" data-col="${key}" aria-label="Change ${hbEsc(label)} colour"></label>`;
  const bl = hbBg('light') || HB_DEF.bg_light, bd = hbBg('dark') || HB_DEF.bg_dark;
  return `<div class="hb-brand"><div class="hb-brand-g"><b>Brand colours</b><div class="hb-swatches">${hbSix(cs).map((c, i) => tile('c' + i, c, HB_SLOT[i])).join('')}</div></div>`
    + `<div class="hb-brand-g"><b>Background colours</b><div class="hb-swatches">${tile('light', bl, 'Light')}${tile('dark', bd, 'Dark')}</div></div></div>`
    + '<p class="hb-note" style="margin:0 0 var(--cds-gap-sm)">Click a colour to change it.<br>The first five belong to the crew, and the last is the accent for buttons, links and highlights.<br>The light background is also your CV paper.</p>';
};
window.hbSwatches = () => hbBrandTiles();
let hbFontsDone = '';
window.hbLoadFonts = () => {
  const files = hbArr(hbTheme().font_files).map(hbObj).filter(Boolean);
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
window.hbProgress = () => { const p = hbStateDoc('progress'); const s = p ? hbObj(p.steps) : null; return (s && typeof s === 'object') ? s : {install: 'done', cv: 'current'}; };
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
    hbSix(cs).forEach((c, i) => v.push(`--hb-c${i + 1}: ${c};`));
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
// Page decisions (data/jobs/updates) change what the job lists show, so redraw them whenever any data arrives.
dash.onData(() => { for (const k of ['joblist', 'match']) dash.draw(k); if (window.hbPlaceMenu) window.hbPlaceMenu(); });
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
    const steps = hbProgress();
    if (HB_STEPS.every((k) => steps[k] === 'done')) hbShowTab('jobs', false);
  }
});
