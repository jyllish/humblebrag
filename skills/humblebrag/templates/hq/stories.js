// Stories: the story library. A list of stories grouped by role with a tag filter, and a page for each story.
// Tags come in facets, in rainbow order; LORE's themes are the Strengths facet.
const HB_FACETS = [['company', 'Company', 'var(--hb-c1)'], ['industry', 'Industry', 'var(--hb-c2)'], ['role', 'Role', 'var(--hb-c3)'], ['stage', 'Stage', 'var(--hb-c4)'], ['tools', 'Tools', 'var(--hb-c5)'], ['theme', 'Theme', 'var(--hb-c6)'], ['strengths', 'Strengths', 'var(--color-fg-muted)']];
const HB_PARTS = [['situation', 'Situation'], ['task', 'Task'], ['action', 'Action'], ['result', 'Result']];
const HB_STRENGTH = {1: 'Sketchy: needs more detail', 2: 'Solid', 3: 'Strong'};
const HB_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
hbState.tags = new Set();
hbState.story = '';
window.hbYm = (s) => { const m = /^(\d{4})-(\d{2})/.exec(String(s || '')); return m ? `${HB_MON[Number(m[2]) - 1] || ''} ${m[1]}`.trim() : String(s || ''); };
window.hbBlob = (u) => typeof u === 'string' && /^\/_blob\/[A-Za-z0-9_-]+$/.test(u);
window.hbRoles = () => { const r = dash.data('lore_roles'); return r.status === 'ok' ? r.data.slice().sort((x, y) => (Number(x.order) || 99) - (Number(y.order) || 99)) : []; };
window.hbStoriesAll = () => { const s = dash.data('lore_stories'); return s.status === 'ok' ? s.data : []; };
// Every tag on a story as [facet, name]. Company comes from the role when the story doesn't name one.
window.hbStoryTags = (s, roles) => {
  let t = s.tags;
  if (typeof t === 'string') { try { t = JSON.parse(t); } catch (e) { t = {}; } }
  if (!t || typeof t !== 'object' || Array.isArray(t)) t = {};
  const r = roles.find((x) => x.id === s.role);
  const out = [], seen = new Set();
  for (const [f] of HB_FACETS) {
    let list = f === 'strengths' ? hbArr(s.themes) : f === 'tools' ? [...hbArr(t.tools), ...hbArr(t.tech)] : hbArr(t[f]);
    if (f === 'company' && !list.length && r && r.employer) list = [r.employer];
    for (const n of list) { const k = f + ':' + n; if (n && !seen.has(k)) { seen.add(k); out.push([f, String(n)]); } }
  }
  return out;
};
window.hbTagHtml = (f, n, extra) => {
  const fc = HB_FACETS.find((x) => x[0] === f) || HB_FACETS[6];
  return `<span class="hb-tag${extra || ''}" style="--hb-f: ${fc[2]}">${hbEsc(n)}</span>`;
};
// Within a facet any chosen tag matches; across facets, all must.
window.hbStoryMatch = (s, roles) => {
  if (!hbState.tags.size) return true;
  const have = new Set(hbStoryTags(s, roles).map(([f, n]) => f + ':' + n));
  const by = {};
  for (const k of hbState.tags) { const f = k.split(':')[0]; (by[f] = by[f] || []).push(k); }
  return Object.values(by).every((ks) => ks.some((k) => have.has(k)));
};

dash.draw('stories-sub', (el) => {
  el.hidden = !!hbState.story;
  const all = hbStoriesAll(), roles = hbRoles();
  const strong = all.filter((s) => Number(s.strength) >= 3).length;
  const covered = new Set(all.flatMap((s) => hbArr(s.themes))).size;
  el.innerHTML = hbCrew(hbEsc(all.length ? `${all.length} ${all.length === 1 ? 'story' : 'stories'} across ${roles.length} ${roles.length === 1 ? 'role' : 'roles'}, ${strong} strong. ${covered} of ${HB_THEMES.length} strengths covered.`
    : roles.length ? `${roles.length} roles, no stories yet. Ask LORE for a story session.` : 'Nothing yet. Share your CV with LORE to start.'));
});

dash.draw('stories-filter', (el) => {
  el.replaceChildren();
  const all = hbStoriesAll(), roles = hbRoles();
  if (!all.length || hbState.story) { el.hidden = true; return; }
  el.hidden = false;
  const count = new Map();
  for (const s of all) for (const [f, n] of hbStoryTags(s, roles)) count.set(f + ':' + n, (count.get(f + ':' + n) || 0) + 1);
  const shown = all.filter((s) => hbStoryMatch(s, roles)).length;
  const head = document.createElement('div'); head.className = 'hb-fhead';
  head.innerHTML = `<b>Filter by tag</b><span class="hb-note">${hbState.tags.size ? `${shown} of ${all.length} stories` : `${count.size} tags`}</span>`;
  if (hbState.tags.size) { const c = document.createElement('button'); c.type = 'button'; c.className = 'hb-btn'; c.dataset.clear = '1'; c.textContent = 'Clear'; head.append(c); }
  el.append(head);
  for (const [f, label, colour] of HB_FACETS) {
    const names = f === 'strengths' ? HB_THEMES.slice() : [...count.keys()].filter((k) => k.startsWith(f + ':')).map((k) => k.slice(f.length + 1)).sort((a, b) => a.localeCompare(b));
    if (!names.length) continue;
    const row = document.createElement('div'); row.className = 'hb-frow';
    const lb = document.createElement('span'); lb.className = 'hb-flabel'; lb.textContent = label;
    const chips = document.createElement('div'); chips.className = 'hb-fchips';
    for (const n of names) {
      const k = f + ':' + n, c = count.get(k) || 0, on = hbState.tags.has(k);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'hb-tag hb-chip' + (c ? '' : ' hb-tag-none'); b.style.setProperty('--hb-f', colour);
      b.dataset.tag = k; b.setAttribute('aria-pressed', String(on)); b.disabled = !c && !on;
      b.title = c ? `${c} ${c === 1 ? 'story' : 'stories'}` : 'No stories show this yet';
      b.textContent = n; chips.append(b);
    }
    row.append(lb, chips); el.append(row);
  }
});

function hbStoryCard(s, r, roles) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'hb-scard'; b.dataset.open = s.id;
  const thumb = hbBlob(s.thumb) ? s.thumb : (hbArr(s.figures).find((x) => x && hbBlob(x.src)) || {}).src;
  if (thumb) { const im = document.createElement('img'); im.src = thumb; im.alt = ''; im.loading = 'lazy'; b.append(im); }
  const meta = document.createElement('span'); meta.className = 'hb-smeta';
  meta.textContent = [s.year, hbShare(s)].filter(Boolean).join(' · ');
  const str = document.createElement('span'); str.className = 'hb-fit'; str.textContent = hbStrength(s); str.title = HB_STRENGTH[Math.max(1, Math.min(3, Number(s.strength) || 1))];
  meta.append(' ', str);
  const t = document.createElement('span'); t.className = 'hb-stitle'; t.textContent = s.title || s.id;
  const d = document.createElement('span'); d.className = 'hb-sdesc'; d.textContent = s.headline || s.situation || '';
  const tags = document.createElement('span'); tags.className = 'hb-stags';
  tags.innerHTML = hbStoryTags(s, roles).filter(([f]) => f !== 'company').map(([f, n]) => hbTagHtml(f, n, ' hb-tag-sm')).join('');
  b.append(meta, t);
  if (d.textContent) b.append(d);
  b.append(tags);
  return b;
}

function hbStoryList(el) {
  const roles = hbRoles(), all = hbStoriesAll();
  const stories = all.filter((s) => hbStoryMatch(s, roles));
  const known = new Set(roles.map((r) => r.id));
  const groups = roles.map((r) => ({r, items: stories.filter((s) => s.role === r.id)}));
  const loose = stories.filter((s) => !known.has(s.role));
  if (loose.length) groups.push({r: {id: '_other', title: 'Other stories'}, items: loose});
  for (const {r, items} of groups) {
    if (hbState.tags.size && !items.length) continue;
    const sec = document.createElement('section'); sec.className = 'hb-sgroup'; sec.id = 'role-' + r.id;
    const head = document.createElement('header'); head.className = 'hb-sghead';
    const mark = document.createElement('span'); mark.className = 'hb-mark'; mark.setAttribute('aria-hidden', 'true'); mark.textContent = (r.employer || r.title || '?').trim()[0] || '?';
    const who = document.createElement('div');
    const h = document.createElement('h3'); h.textContent = r.employer || r.title || '';
    const sub = document.createElement('span'); sub.className = 'hb-note';
    sub.textContent = [r.employer ? r.title : '', [hbYm(r.start), r.end ? hbYm(r.end) : (r.start ? 'now' : '')].filter(Boolean).join(' – ')].filter(Boolean).join(' · ');
    who.append(h, sub);
    const n = document.createElement('span'); n.className = 'hb-note hb-sgcount'; n.textContent = `${items.length} ${items.length === 1 ? 'story' : 'stories'}`;
    head.append(mark, who, n); sec.append(head);
    if (r.summary) { const p = document.createElement('p'); p.className = 'hb-sgsum'; p.textContent = r.summary; sec.append(p); }
    const rf = [['Hired to', r.hired_to], ['Key wins', r.key_wins], ['Moved on', r.moved_on], ['Reported to', r.reported_to], ['Led', r.led], ['Worked with', r.worked_with]].filter(([, x]) => x);
    if (rf.length) {
      const det = document.createElement('details'); det.className = 'hb-rolemore';
      const sm = document.createElement('summary'); sm.textContent = 'About the role';
      det.append(sm, hbFacts(rf)); sec.append(det);
    }
    const grid = document.createElement('div'); grid.className = 'hb-scards';
    for (const s of items) grid.append(hbStoryCard(s, r, roles));
    if (!items.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.innerHTML = hbCrew('No stories yet. Ask LORE for a story session about this role.'); grid.append(p); }
    sec.append(grid); el.append(sec);
  }
  if (!el.childNodes.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.innerHTML = hbCrew(hbEsc(hbState.tags.size ? 'No stories match those tags. Clear one, or ask LORE for a story that would.' : 'No roles yet. Share your CV with LORE to start.')); el.append(p); }
}

window.hbFacts = (rows) => {
  const dl = document.createElement('dl'); dl.className = 'hb-facts';
  for (const [k, v] of rows) { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd); }
  return dl;
};
function hbFigures(list) {
  const g = document.createElement('div'); g.className = 'hb-figs';
  for (const f of list) {
    const fig = document.createElement('figure'); const im = document.createElement('img'); im.src = f.src; im.alt = f.caption || ''; im.loading = 'lazy'; fig.append(im);
    if (f.caption) { const fc = document.createElement('figcaption'); fc.textContent = f.caption; fig.append(fc); }
    g.append(fig);
  }
  return g;
}
function hbParas(box, text) {
  for (const para of String(text || '').split(/\n\s*\n/)) {
    const t = para.trim(); if (!t) continue;
    if (/^• /m.test(t)) { const ul = document.createElement('ul'); for (const li of t.split('\n')) { const x = li.replace(/^•\s*/, '').trim(); if (x) { const i = document.createElement('li'); i.textContent = x; ul.append(i); } } box.append(ul); }
    else { const p = document.createElement('p'); p.textContent = t; box.append(p); }
  }
}

function hbStoryPage(el, s) {
  const roles = hbRoles(), all = hbStoriesAll(), r = roles.find((x) => x.id === s.role) || {};
  const list = all.filter((x) => hbStoryMatch(x, roles));
  const order = roles.flatMap((ro) => list.filter((x) => x.role === ro.id)).concat(list.filter((x) => !roles.some((ro) => ro.id === x.role)));
  const at = order.findIndex((x) => x.id === s.id);
  const page = document.createElement('article'); page.className = 'hb-page';
  const nav = document.createElement('nav'); nav.className = 'hb-crumbs'; nav.setAttribute('aria-label', 'Breadcrumb');
  nav.innerHTML = `<button type="button" class="hb-link" data-back="1">← All stories</button><span aria-hidden="true">/</span><span>${hbEsc(r.employer || r.title || 'Other stories')}</span>`;
  page.append(nav);
  const head = document.createElement('header'); head.className = 'hb-phead';
  const kick = document.createElement('p'); kick.className = 'hb-kicker'; kick.textContent = [r.employer, r.title, s.year].filter(Boolean).join(' · ');
  const h = document.createElement('h2'); h.className = 'hb-ptitle'; h.textContent = s.title || s.id;
  head.append(kick, h);
  if (s.headline) { const p = document.createElement('p'); p.className = 'hb-plede'; p.textContent = s.headline; head.append(p); }
  page.append(head);

  const body = document.createElement('div'); body.className = 'hb-pbody';
  const main = document.createElement('div'); main.className = 'hb-pmain';
  const glance = HB_PARTS.filter(([k]) => s[k]);
  if (glance.length) {
    const sec = document.createElement('section'); sec.className = 'hb-glance';
    const h3 = document.createElement('h3'); h3.className = 'hb-psh'; h3.textContent = 'At a glance';
    const dl = document.createElement('dl');
    for (const [k, label] of glance) { const d = document.createElement('div'); const dt = document.createElement('dt'); dt.textContent = label; const dd = document.createElement('dd'); dd.textContent = s[k]; d.append(dt, dd); dl.append(d); }
    sec.append(h3, dl); main.append(sec);
  }
  const sts = hbArr(s.stats).filter((x) => x && x.figure);
  if (sts.length) {
    const row = document.createElement('div'); row.className = 'hb-stats';
    for (const x of sts) { const sp = document.createElement('span'); const f = document.createElement('b'); f.textContent = x.figure; sp.append(f, document.createTextNode(x.label || '')); row.append(sp); }
    main.append(row);
  } else if (hbArr(s.metrics).length) { const p = document.createElement('p'); p.className = 'hb-note'; p.textContent = hbArr(s.metrics).join(' · '); main.append(p); }
  const ch = hbArr(s.chapters), figs = hbArr(s.figures).filter((f) => f && hbBlob(f.src));
  for (const [k, label] of HB_PARTS) {
    const mine = ch.filter((x) => x && x.part === k), pics = figs.filter((f) => (f.part || 'result') === k);
    if (!mine.length && !pics.length) continue;
    const sec = document.createElement('section'); sec.className = 'hb-psec';
    const pt = document.createElement('p'); pt.className = 'hb-part'; pt.textContent = label; sec.append(pt);
    for (const x of mine) {
      if (x.heading) { const hh = document.createElement(Number(x.level) === 3 ? 'h5' : 'h4'); hh.textContent = x.heading; sec.append(hh); }
      hbParas(sec, x.body);
    }
    if (pics.length) sec.append(hbFigures(pics));
    main.append(sec);
  }
  const oq = hbArr(s.open_questions);
  if (oq.length) { const p = document.createElement('p'); p.className = 'hb-next'; p.innerHTML = `<b>${hbCrew('LORE still wants to know')}</b><span>${hbEsc(oq.join(' '))}</span>`; main.append(p); }

  const rail = document.createElement('aside'); rail.className = 'hb-prail';
  const facts = [['Role', r.title], ['Year', s.year], ['Product', s.product], ['Audience', hbArr(s.audience).join(', ')], ['Worked with', s.worked_with]].filter(([, x]) => x);
  if (facts.length) rail.append(hbFacts(facts));
  const tags = hbStoryTags(s, roles);
  for (const [f, label] of HB_FACETS) {
    const mine = tags.filter(([ff]) => ff === f); if (!mine.length) continue;
    const g = document.createElement('div'); g.className = 'hb-rtags';
    g.innerHTML = `<span class="hb-flabel">${label}</span><span class="hb-stags">${mine.map(([ff, n]) => hbTagHtml(ff, n, ' hb-tag-sm')).join('')}</span>`;
    rail.append(g);
  }
  const words = [...hbArr(s.skills), ...hbArr(s.keywords)];
  if (words.length) { const p = document.createElement('p'); p.className = 'hb-note'; p.textContent = 'For CVs: ' + words.join(', '); rail.append(p); }
  const use = document.createElement('p'); use.className = 'hb-note';
  use.innerHTML = hbCrew(hbEsc([`${HB_STRENGTH[Math.max(1, Math.min(3, Number(s.strength) || 1))]} story`, hbShare(s), s.updated ? `updated ${hbAt(s.updated)}${s.by ? ' by ' + s.by : ''}` : ''].filter(Boolean).join(' · ')));
  rail.append(use);
  const rel = hbArr(s.related).map((id) => all.find((x) => x.id === id)).filter(Boolean);
  if (rel.length) {
    const g = document.createElement('div'); g.className = 'hb-rrel';
    const lb = document.createElement('span'); lb.className = 'hb-flabel'; lb.textContent = 'Related'; g.append(lb);
    for (const x of rel) { const b = document.createElement('button'); b.type = 'button'; b.className = 'hb-link'; b.dataset.open = x.id; b.textContent = x.title || x.id; g.append(b); }
    rail.append(g);
  }
  body.append(main, rail); page.append(body);

  const pn = document.createElement('nav'); pn.className = 'hb-pnext'; pn.setAttribute('aria-label', 'More stories');
  const prev = order[at - 1], next = order[at + 1];
  pn.innerHTML = (prev ? `<button type="button" class="hb-link" data-open="${hbEsc(prev.id)}">← ${hbEsc(prev.title || prev.id)}</button>` : '<span></span>')
    + (next ? `<button type="button" class="hb-link" data-open="${hbEsc(next.id)}">${hbEsc(next.title || next.id)} →</button>` : '');
  page.append(pn);
  el.append(page);
}

dash.draw('stories', (el) => {
  el.replaceChildren();
  const ro = dash.data('lore_roles'), st = dash.data('lore_stories');
  if (ro.status !== 'ok' || st.status !== 'ok') { el.textContent = (ro.status === 'error' || st.status === 'error') ? 'Failed to load.' : '—'; return; }
  const s = hbState.story && st.data.find((x) => x.id === hbState.story);
  if (s) hbStoryPage(el, s); else hbStoryList(el);
});

const hbStoriesBox = document.getElementById('lore');
hbStoriesBox.addEventListener('click', (e) => {
  const tag = e.target.closest('[data-tag]'), open = e.target.closest('[data-open]'), back = e.target.closest('[data-back]'), clear = e.target.closest('[data-clear]');
  if (tag) { const k = tag.dataset.tag; if (hbState.tags.has(k)) hbState.tags.delete(k); else hbState.tags.add(k); dash.draw('stories-filter'); dash.draw('stories'); return; }
  if (clear) { hbState.tags.clear(); dash.draw('stories-filter'); dash.draw('stories'); return; }
  if (open || back) {
    hbState.story = open ? open.dataset.open : '';
    dash.draw('stories-sub'); dash.draw('stories-filter'); dash.draw('stories');
    hbStoriesBox.scrollIntoView({block: 'start'});
  }
});
