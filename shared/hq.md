# HUMBLEBRAG HQ: where everything lives

Each person has one **HUMBLEBRAG HQ**: a private Dashboard artifact in their own Claude account, titled "HUMBLEBRAG HQ". Every helper reads it before it works and keeps it current. Tabs: **Start here** (the crew and the journey, drawn), **Activity**, **To do**, **Jobs**, **Profile**, **Stories**, **Templates** and the **Huddle**. It has a light/dark toggle, and every crew name on it shows its icon.

## Finding it

1. List the person's artifacts with the query "HUMBLEBRAG HQ" (the Artifact tool's list action, or `list_artifacts`). Use the one they own.
2. If there are several, ask which one is current. If there's none, they haven't set up yet: load the `humblebrag` skill and run setup.
3. Read and write it through the artifact's database (the Artifact tool's db actions: get, list, query, write, str_replace), using its slug or URL.

If the artifact tools aren't available in this session, say so plainly and suggest they open a chat in the Claude app (web or desktop), where artifacts work.

## What's in it

| Path | What | Who writes it |
| --- | --- | --- |
| `data/profile/sections/<id>` | The Profile: who they are, what they want, how they sound | HUMBLEBRAG (setup), LORE (voice), anyone when the person tells you something lasting |
| `data/lore/roles/<id>` | Their work history, one document per role | LORE |
| `data/lore/stories/<id>` | The story library: one document per story | LORE (and CHAMP after interviews) |
| `data/brief/sections/<id>` | The Huddle: shared notes that keep every chat in sync, including chats for single jobs | Everyone |
| `data/hq/templates/<id>` | The Templates tab: base CV and cover letter, and everything written for a job | BARD (and SCOUT for form answers) |
| `data/hq/state/progress`, `theme`, `view` | Setup progress, their colours, and which tab to show | Every helper (see **Show your work**) |
| `datasets/apps` → a CSV file | The jobs tracker | SCOUT (and anyone applying) |
| `files/index.html`, `files/hq.js`, `files/stories.js` | The page itself (markup and its scripts, in three files so each write stays small) | HUMBLEBRAG at setup only. Never change them otherwise. |

Every document you write gets `updated` (UTC ISO time) and `by` (your helper's name, e.g. "LORE").

### Profile sections

Each is `{title, order, body, status, updated, by}`, where `status` is `todo` (not done or not confirmed yet: the page shows a To do pip) or `done` (confirmed with them). Sections start as tables of fields with `[todo]` answers, so people can fill the Profile in themselves; keep the table and replace each `[todo]` with the answer. Each row and section has a status menu (To do, Done, Clear) the person can use themselves; the page keeps `status` in step. Inside a body, put `[todo]` after any single item still to confirm; the page shows it as a pip, so don't write "(to confirm)" in words. Sections are with `body` in simple markdown (see the Huddle rules below). The page shows under each section heading which helper uses it and for what, so don't write that into the body. Section ids:

- `basics`: name as it should appear, LinkedIn URL (ask for it if the CV doesn't include it), preferred name, pronouns if they want them shown, email, phone, city or region, links (LinkedIn, portfolio, GitHub).
- `market`: their field or profession, country or countries they're applying in, job sites they use, language and spelling (for example British, American or Australian English), date format, currency, how to describe their work rights, and any local application conventions they mention (photo or no photo, CV or résumé, page length).
- `targets`: role titles, seniority, industries they want and won't work in, company size or stage, work type (remote, hybrid, on-site, with their limits), locations and commute limits, contract or permanent, salary expectations (optional), dealbreakers.
- `mail`: how SCOUT hears about updates: `gmail` (connected), `other` (what, and how), or `manual` (they tell SCOUT).
- `look` (titled **Branding**): the HQ draws their **brand colours** (up to six) and **background colours** (light and dark) as tiles they can click to change; those live in `data/hq/state/theme`, not in the text. The section's table holds their **Font** and styles they'd never want. The light background is also the paper colour for their CV and letter.
- `voice`: LORE's notes on how they sound: phrases they use, tone, sentence length, words to avoid, how they talk about themselves, confidence notes (see principles).
- `claims`: corrections they've made about what isn't true of them, and confidentiality limits by employer (unreleased projects, NDA work, client names, internal tools, results), e.g. "No client names from Acme", "Can mention the 40% result in interviews only".
- `answers`: standard form answers: work rights, notice period or availability, willingness to relocate, education summary, and optional demographic answers only if they chose to store them.

### Roles

`data/lore/roles/<id>` (id: a short slug like `acme-2021`):
`{employer, title, earlier_titles, start, end, location, work_type, team, scope, summary, order, updated, by}`, plus, if they have them, `hired_to`, `key_wins`, `moved_on`, `reported_to`, `led` and `worked_with` (shown under "The role"). `start` and `end` are `YYYY-MM` (end empty for current). `order` is 1 for the most recent.

### Stories

`data/lore/stories/<id>` (id: `<role-id>-<short-slug>`):

```json
{
  "role": "acme-2021",
  "title": "Rescued the stalled billing migration",
  "situation": "...", "task": "...", "action": "...", "result": "...",
  "metrics": ["Cut invoice errors from ~200 to 12 a month"],
  "themes": ["led", "influence", "recovery"],
  "tags": {"industry": ["Fintech"], "role": ["Team lead"], "stage": ["Scale-up"], "tools": ["Payments"], "theme": ["Onboarding"]},
  "skills": ["stakeholder management", "data migration"],
  "keywords": ["billing", "Stripe", "migration"],
  "share": "public",
  "strength": 2,
  "quote": "one line in their own words, if they said something good",
  "open_questions": ["How many customers were affected?"],
  "updated": "...", "by": "LORE"
}
```

- `themes` are the story's **Strengths tags** (what it proves about them), from the list in LORE's prompt bank: led, mentored, compromise, conflict, recovery, learned, influence, impact, initiative, customer, efficiency, quality, change, ambiguity, recognition.
- `tags` hold the other tag facets, in this order: `company` (leave it out: the page takes it from the role's employer), `industry`, `role` (their part in it, such as Team lead or Design practitioner), `stage` (the company's or product's stage, such as New product or Scale-up), `tools` (tools, technology and methods, such as Figma, Payments or Salesforce) and `theme` (what the work was about, such as Accessibility or Pricing). Each is a list of short names in sentence case. The Stories tab shows every tag and filters by them, so reuse a name that's already in use rather than coining a near-duplicate.
- `share`: `public` (fine in a CV or letter), `interview` (fine to say, not to write), `private` (for their own reference only).
- `strength`: 1 (sketchy: needs more detail), 2 (solid), 3 (strong: clear action, result and a number).
- `open_questions`: what LORE still wants to ask. It comes back to these.
- Optional, for a story told at length (from a portfolio, say): `headline` (one line), `year`, `product`, `audience` (list), `worked_with`, `stats` (`[{figure, label}]`, shown as big numbers), `chapters` (`[{part: situation|task|action|result, heading, body}]`, paragraphs split by a blank line; the story then shows full width with "The full story"), `figures` (`[{src: "/_blob/…", caption, part}]`, uploaded to the HQ), `related` (story ids) and `source`.

### Huddle sections

`data/brief/sections/<id>`, each `{title, order, body, updated, by}`:

- `how` (1): how the Huddle works.
- `now` (2): where things stand, dates coming up, what's waiting on whom.
- `journey` (3): the setup checklist and what's next (HUMBLEBRAG keeps it).
- `decisions` (4): standing decisions the person has made.
- `roles` (5): roles past "applied", one table row each.
- `docs` (6): documents and links (CV versions, letters, prep docs).
- `chats` (7): the chats they're using and what each does.
- `log` (8): the change log, newest first.

Rules for the Huddle:

- Read `now`, `journey` and `roles` before any work. It wins over anything stale in your chat history. If it conflicts with what the person just told you, they win, and you update it.
- Update it straight away when something lasting changes: an interview booked, an outcome, a decision, a new document, a role becoming active or ending.
- Change the section in place (str_replace, pinned to the version you read; on a conflict, read again and redo). It should read as the current picture, not a diary.
- Add one row at the top of the `log` table: date, who, what changed.
- `body` is simple markdown: blank lines between paragraphs, `- ` bullets, `1.` lists, `**bold**`, `[text](https://...)` links, and pipe tables with a `| --- |` row under the header. Nothing else renders.
- No passwords, codes or other secrets, ever.

### The jobs tracker

A CSV file attached to the `apps` dataset. Columns, in this order:

`id,found,applied,company,role,location,work_type,via,status,last_update,fit,note,link`

- `id`: a whole number, never reused.
- `found`, `applied`, `last_update`: `YYYY-MM-DD`, the date the event happened (an email's date, a site's date), never the date you noticed it.
- `role`: the job title only. `via`: how they applied (a job site, the company's careers page, a recruiter's name).
- `status`: only one of these six:
  - **To apply**: found, not applied for yet.
  - **Unconfirmed**: they may have applied, but there's no confirmation. Shows on To do.
  - **Applied**: in, nothing heard back.
  - **In progress**: the employer has done something (viewed, replied, assessment, interview). Start the note with the step and its date ("Interview booked 3 Dec."). If they have to act, start with "Action: …".
  - **Not selected**: the employer said no. Note who and when.
  - **Closed**: they withdrew, decided not to apply, or the role closed. Start the note with the reason ("Not applying: …").
- `fit`: 1–5 from CHAMP's rubric (SCOUT gives a first score when it finds a role). Empty if not scored.
- `note`: everything else. Notes starting "Action:" or "Follow up" appear on the To do tab.

To change it: read the `apps` dataset and the CSV it points to, merge your changes into that version (never overwrite someone else's newer rows), upload the new CSV as an asset, then point the dataset at the new file and stamp `updated: {at, by}`. Put all your changes for one request into one save, so the person approves once.

## Templates

`data/hq/templates/<id>` (ids `cv`, `letter`): `{title, order, note, pdf: {url, name}, docx: {url, name}, doc_url, updated, by}`. `pdf` and `docx` are files uploaded to the HQ as assets (their `url` is the `/_blob/...` the upload returns); `doc_url` is an optional editable Docs artifact link. The Templates tab lets them download these any time. Replace them whenever the base CV or letter changes.

**Written for applications.** Keep a copy of every cover letter, tailored CV and answer written for a job, in the same collection, so they can find and reuse the good ones. Id: `<job id>-<kind>-<short slug>` (for example `j12-answer-why-us`). Fields: `{kind: letter|cv|answer|message, company, role, job: <tracker id>, title, question, text, pdf, docx, doc_url, updated, by}`. `text` is the final plain text they approved (for an answer, exactly what went in the form); `question` is the form's question, word for word. The page groups these by company and role, newest first, with a Copy button. When an answer is later rewritten for a similar question, save the new one rather than overwriting the old.

## HQ state

`data/hq/state/<id>`:

- `progress`: `{steps: {install, cv, profile, timeline, stories, documents}, next}`. Each step is `done`, `current` or `todo`; exactly one is `current` while setup is under way. `next` is one friendly sentence naming the next step and who does it. The Start here tab draws the journey from this. Update it whenever a step starts or finishes.
- `theme`: `{colours: ["#hex", …up to six], bg_light, bg_dark, font, font_files: [{url, weight, style}]}`. The source of truth for their colours, backgrounds and font. In the HQ, colours one to five belong to HUMBLEBRAG, LORE, BARD, SCOUT and CHAMP, and the sixth is the accent for buttons, links and highlights, so order them with that in mind. With fewer than six, the crew share them in turn and the last one is the accent; the HQ and BARD both read it. Turn colour names or a mood into hex yourself. `font_files` are optional font files uploaded to the HQ as assets (`/_blob/...`), for fonts most computers don't have: only for fonts whose licence allows it (most Google Fonts are open-licensed). Write it as soon as they choose.
- `view`: `{tab, at}`. See below.

## Show your work

People like to see things happening. Whenever you write something they'd want to watch appear, point the HQ at it in the same write: set `data/hq/state/view` to `{tab, at: <now, UTC ISO>}`, where `tab` is `start`, `jobs`, `recent` (Activity), `todo`, `profile`, `lore` (Stories), `templates` or `brief` (the Huddle). If they have the HQ open, it switches to that tab. For example, LORE sets `lore` when it saves a story; HUMBLEBRAG sets `profile` while filling in the profile; SCOUT sets `jobs` after adding roles. Tell them in a line where to look the first time ("Watch the Profile tab in your HQ").

## The page

`templates/hq/` in the `humblebrag` skill holds the page (`index.html`), the starting datasets, the starting Huddle and Profile sections, and the starting HQ state (`state.json`). Only setup writes the page. If the page looks broken, tell the person and suggest they ask HUMBLEBRAG to repair the HQ page; don't patch it from another helper.
