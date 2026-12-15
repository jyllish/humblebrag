# HUMBLEBRAG HQ: where everything lives

Each person has one **HUMBLEBRAG HQ**: a private Dashboard artifact in their own Claude account, titled "HUMBLEBRAG HQ". Every helper reads it before it works and keeps it current. Tabs: **Start here** (the crew and the journey, drawn), **Jobs** (every job in one list, newest change first. Status tiles filter it, several at once (Found plus Follow up is the to-do list; All jobs clears them); search and sort sit above it, with a count of changes in the last 7 days. Each job shows its date, status badge, company, title (linked to the listing) and fit dots, with the first line of its notes as a preview; the date or row opens the rest. The badge is a switcher that moves the job on), **Profile**, **Stories**, **Templates**, the **Huddle** and **What's new**. It has a light/dark toggle, and every crew name on it shows its icon.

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
| `data/hq/releases/<id>` | The What's new tab: release notes for each version of HUMBLEBRAG, `{version, date, title, summary, items}` | HUMBLEBRAG, from `templates/hq/releases.json`, at setup and after each update |
| `data/hq/templates/<id>` | The Templates tab: base CV and cover letter, and everything written for a job | BARD (and SCOUT for form answers) |
| `data/hq/state/progress`, `theme`, `view` | Setup progress, their colours, and which tab to show | Every helper (see **Show your work**) |
| `datasets/apps` → a CSV file | The jobs tracker | SCOUT (and anyone applying) |
| `files/index.html`, `files/hq.js`, `files/stories.js` | The page itself (markup and its scripts, in three files so each write stays small) | HUMBLEBRAG at setup only. Never change them otherwise. |

Every document you write gets `updated` (UTC ISO time) and `by` (your helper's name, e.g. "LORE").

### Profile sections

Each is `{title, order, body, status, locked, updated, by}`, where `status` is `todo` (not done or not confirmed yet: the page shows a To do pip) or `done` (confirmed with them). Sections start as tables of fields with `[todo]` answers, so people can fill the Profile in themselves; keep the table and replace each `[todo]` with the answer. Keep answers short. An answer with several parts is a bulleted list: start the cell with "• " and separate the items with " • " (the page draws them as bullets). Each fact lives in one section only: the person's own facts and decisions belong in the Profile; how forms, job sites and mail generally work belongs in the helpers' instructions, not here. Each row and section has a status menu (To do, Done, Clear) the person can use themselves; the page keeps `status` in step. Inside a body, put `[todo]` after any single item still to confirm; the page shows it as a pip, so don't write "(to confirm)" in words. Sections are with `body` in simple markdown (see the Huddle rules below). The page shows under each section heading which helper uses it and for what, so don't write that into the body. Section ids:

- `basics`: name as it should appear, legal name if forms need it and it differs, LinkedIn URL (ask for it if the CV doesn't include it), preferred name, pronouns if they want them shown, email, phone (and the format forms accept), city or region, a postal address for forms (optional), links (LinkedIn, portfolio, GitHub).
- `market`: their field or profession, country or countries they're applying in, job sites they use, where to search on each (locations, remote), the applied-jobs lists SCOUT can check, language and spelling (for example British, American or Australian English), date format, currency, how to describe their work rights, and any local application conventions they mention (photo or no photo, CV or résumé, page length).
- `targets`: role titles, adjacent titles worth a look (the same work under other names), the search terms SCOUT uses, kinds of role that aren't them even with a matching title, seniority, industries they want and won't work in (and any they won't work in but want flagged when seen), which they'd rather have when one company has two roles that fit, employers or agencies where two applications are fine, company size or stage, work type (remote, hybrid, on-site, with their limits), locations and commute limits, contract or permanent, salary expectations (optional), dealbreakers.
- `mail`: how SCOUT hears about updates: `gmail` (connected), `other` (what, and how: for webmail, its address and folder), or `manual` (they tell SCOUT); whether they want the read/unread rule; and how SCOUT runs (on request by default, or a scheduled task they asked for).
- `look` (titled **Branding**): the HQ draws their **brand colours** (up to six) and **background colours** (light and dark) as tiles they can click to change; those live in `data/hq/state/theme`, not in the text. The section's table holds their **Font** and styles they'd never want. The light background is also the paper colour for their CV and letter.
- `positioning` (titled **How to position you**): how the crew pitches them. A headline; how they work (two or three points); strengths to lead with; how to frame their experience for different kinds of role (an agency, a technical role, a sector they're moving into); how to turn gaps into strengths; and ideas or lines they use, in their own words. It grows: HUMBLEBRAG starts it from the CV, LORE adds to it from stories, CHAMP and BARD from applications and interviews. Add what they tell you or approve; never invent a claim.
- `voice`: LORE's notes on how they sound: phrases they use, tone, sentence length, words to avoid, how they talk about themselves, sign-offs, confidence notes (see principles).
- `claims`: corrections they've made about what isn't true of them, topics to check with them before using in any application, and confidentiality limits by employer (unreleased projects, NDA work, client names, internal tools, results), e.g. "No client names from Acme", "Can mention the 40% result in interviews only".
- `answers`: standard form answers: work rights, notice period or availability, willingness to relocate, salary as they'd like it written on forms (optional), education, certifications, whether they've worked for an employer before (answer from their CV), how to answer declarations and background-check questions (always truthfully), and referees (name, relationship, how to reach them; ask the referee before listing them).
- `sensitive` (titled **Sensitive answers**, `locked`): optional answers to voluntary survey questions (age band, gender and pronouns, ethnic or cultural background, Indigenous identity where forms ask, disability or health, sexual orientation, caring responsibilities) and lived experience they might draw on. A three-column table: field, answer, and **when to use it** ("fill in", "only when the employer invites it", "ask me each time", "Prefer not to say"). Lived experience defaults to "Ask first, every time". Only HUMBLEBRAG sets this up, in a chat, with their explicit choice for each; nothing goes here because they mentioned it in passing.
- `documents` (titled **Your documents and tools**, `locked`): the CV and generic cover letter to send, each with a link SCOUT can fetch (if they set one up), the file, and its version date; their portfolio or website; files never to send; where their files live; the **document tool** (default "BARD's builder"; theirs if they have their own, with how to run it); and where their CV wording is edited (default "BARD's copy, in Templates").
- `mail` is `locked` too.

`locked` sections are set up and changed in a chat (HUMBLEBRAG explains each choice and records their answers); the page shows them read-only. Every other section the person can also edit themselves.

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
- `share`, from most to least open:
  - `public`: fine anywhere, including things other people can see without applying (a base CV they post, LinkedIn, a portfolio).
  - `applications`: fine in writing sent privately to one employer (a tailored letter, form answers, a note to a hiring manager), but not posted anywhere. The grey area: details an employer hasn't made public but the person has decided they're happy to share with a prospective employer.
  - `interview`: fine to say, not to write down.
  - `private`: for their own reference only.
  
  Only the person decides which level a detail sits at. When a story's details have limits (NDA, unreleased work, results, client or tool names), ask them directly, detail by detail if needed: "Can this go in applications you send to an employer, or only be said in interviews?" Record the decision in the Profile's `claims` section, by employer, and set each story's `share` to match. Don't decide for them, and don't widen a level later without asking again.
- `strength`: 1 (sketchy: needs more detail), 2 (solid), 3 (strong: clear action, result and a number).
- `open_questions`: what LORE still wants to ask. It comes back to these.
- Optional, for a story told at length (from a portfolio, say): `headline` (one line), `year`, `product`, `audience` (list), `worked_with`, `stats` (`[{figure, label}]`, shown as big numbers), `chapters` (`[{part: situation|task|action|result, heading, body}]`, paragraphs split by a blank line; the story then shows full width with "The full story"), `figures` (`[{src: "/_blob/…", caption, part}]`, uploaded to the HQ), `related` (story ids) and `source`.

### Huddle sections

`data/brief/sections/<id>`, each `{title, order, body, updated, by}`. The Huddle holds only what has no other home: every fact has one place in the HQ, and the Huddle points to it rather than repeating it.

- `how` (1): how the Huddle works, and where everything else lives.
- `now` (2): this week: what's coming up, what's waiting on whom, what's back-burnered. One short line per job, naming it ("Novo Nordisk (job 229): interview about Mon 7 Dec"); the detail is in the job's notes.
- `chats` (3): the chats they're using and what each does.
- `log` (4): the change log, newest first, one short line per change naming the job or section. The page shows it collapsed.

Where things live instead (one home each, so nothing is read or written twice or falls out of sync):

| What | Its home |
| --- | --- |
| A job's status, next steps, people, context doc and history | That job's row in the tracker (its note's Action, Follow up, Clarify, Notes and Timeline lines) |
| Standing decisions: pay, location, office days, recruiters, what not to claim, how to present them | Profile (`targets`, `claims`, `positioning`, `voice`) |
| Documents, files and tools | Profile `documents`, and the Templates tab |
| Setup progress and the next step | `data/hq/state/progress` (drawn on Start here) |

Rules for the Huddle:

- Read `now` and `chats` before any work, then the job rows and Profile sections the task needs. The HQ wins over anything stale in your chat history. If it conflicts with what the person just told you, they win, and you update it.
- When something lasting changes, update its home first (the job's note, the Profile), then `now` if it changes the week, then one `log` row: date, who, what changed, in a line.
- When a job closes (Closed or Not selected), make sure anything about it in the Huddle is in its notes, then remove it from `now` and its row from `chats`.
- Remove `log` rows older than two weeks whenever you add one.
- Change a section in place (str_replace, pinned to the version you read; on a conflict, read again and redo). It should read as the current picture, not a diary.
- `body` is simple markdown: blank lines between paragraphs, `- ` bullets, `1.` lists, `**bold**`, `[text](https://...)` links, and pipe tables with a `| --- |` row under the header. Nothing else renders.
- No passwords, codes or other secrets, ever.
- Older HQs may still have `journey`, `decisions`, `roles` and `docs` sections. When you find them, move what's in them to their homes (above), check nothing is lost, then delete them, in one save.

### The jobs tracker

A CSV file attached to the `apps` dataset. Columns, in this order:

`id,found,applied,company,role,location,work_type,via,status,last_update,fit,note,link,due`

- `id`: a whole number, never reused.
- `found`, `applied`, `last_update`: `YYYY-MM-DD`, the date the event happened (an email's date, a site's date), never the date you noticed it.
- `role`: the job title only. `via`: how they applied (a job site, the company's careers page, a recruiter's name).
- `status`: only one of these six:
  - **Found**: found, not applied for yet. It stays Found until they apply (Applied) or decide against it (Closed). Older HQs called this "To apply"; treat the two as the same and write Found.
  - **Follow up**: the job can't move on until they do something, and no other status says so: most often they may have applied but there's no confirmation, or a follow-up has come due (see **Follow-ups** below). Always has an Action line saying what. Older HQs called this "Unconfirmed" or "Your move"; treat them as the same and write Follow up.
  - **Applied**: in, nothing heard back.
  - **In progress**: the employer has done something (viewed, replied, assessment, interview). Put the step and its date first in the Timeline ("3 Dec: interview booked"). If they have to act, add an Action line.
  - **Not selected**: the employer said no. Timeline: who said so, and when.
  - **Closed**: they withdrew, decided not to apply, or the role closed. Timeline: the reason first ("3 Dec: not applying, commute").
- `fit`: 1–5 from CHAMP's rubric (SCOUT gives a first score when it finds a role). Empty if not scored. The page draws it as dots: never write the score in words ("fit 4", "4 of 5") in the note.
- `note`: everything else, as labelled lines in this order, one per line (a newline between them; the CSV quotes the field). The page shows each as a bullet under the job and hides any that are missing, so leave a line out rather than writing "none" or "not stated":
  - `Action: …` the one thing they need to do next, starting with a verb ("Prepare for the 5 Dec interview", "Confirm whether you applied"). Only while they have something to do, and always on a Follow up job. It's always the first line; the page shows it first and highlighted, gives the job the Follow up badge, and puts it on To do. Remove it once done.
  - `Outcome: …` only on Not selected and Closed jobs, in place of an Action: how it ended, in a few words ("rejection email", "not applying, commute"). Without it, the page shows the latest Timeline step.
  - `Follow up: …` what they're waiting on and will chase when the follow-up date comes: a reply, a decision, a date someone promised (straight under the Action, so it's seen). Don't write the due date here: it lives in `due`, and the page shows it in this line's label ("Follow up by 12 Dec").
  - `Clarify: …` questions to ask or things to check if the conversation moves on (the client's name, the salary band, office days). These are passive: they never put a job in Follow up or on To do.

    Keep the three apart: something they need to do now is an **Action**; a chase tied to the `due` date is **Follow up**; a question for when the chance comes is **Clarify**. Only the first two put a job in Follow up.
  - `Role: …` what the role is, in a sentence
  - `Fit: …` why it fits and the main trade-off, in a sentence (the dots show the score)
  - `People: …` who's involved, each with their role ("Karen Palmer (Talent Acquisition Partner); Ben Pisaturo (co-founder)")
  - `Logistics: …` office days or remote, location and commute, salary or rate, contract or permanent, closing date
  - `Docs: …` the job's context doc first, then any other documents and links, each as a named link: `[Context doc](https://…) (what's in it)`, `[The ad](https://…)`. Files on their computer as a path. Never a bare address.
    Whenever any helper makes or finds a document for a job (working notes, a draft for an assignment, a spec page, an interview transcript, a saved file), add it to that job's Docs line in the same turn, with a few words on what's in it. The document holds the detail; the note only points to it, so HQ stays clean and every chat can find it.
  - `Notes: …` anything else worth keeping. When a context doc covers something in depth, keep only the essentials here and let the doc hold the rest.
  - `Timeline: …` dated steps, newest first, separated by semicolons ("3 Dec: interview booked; 1 Dec: applied, tailored letter; 30 Nov: found")

  Follow up, Clarify, People, Docs, Notes and Timeline show as sub-bullets: separate their items with "; " (the page never splits inside brackets, and splits Timeline only where the next item starts with a date). Keep Role, Fit and Logistics to a sentence or two.

  When a note mentions another job, give its number and name, never a bare number: "job 199 (TheDriveGroup: Senior Product Manager)", or inside brackets "(job 199: TheDriveGroup, Senior Product Manager)". Leave out any bracketed extras in the company or role name.

  When you change a row, keep the other helpers' and the person's lines, and add rather than rewrite. A note written before this format is fine as it is; restructure it when you next change that row. Every Found job shows an Action prompting them to apply or close it (the page adds one if the note has none). A status badge's label and outline are always the same colour, wherever it appears: Found in SCOUT's colour, Follow up in BARD's, Applied in the text colour, In progress in CHAMP's, and Not selected and Closed muted.

**Follow-ups.** `due` (`YYYY-MM-DD`, usually empty) is the day to follow up. When it comes, the page shows the job as **Follow up**, whatever its status, with an Action line made from the first Follow up item, and keeps its stage underneath, so a reply or a snooze puts it back. It's a real status change as far as the person sees it (badge, tiles and filter); leave the CSV status as the stage, and don't copy the page's Action line into the note.

- **Only for people.** The person can set a follow-up on any job themselves, on the page or by asking. You set `due` only when a person is involved: a personal email or message to or from a recruiter, hiring manager or referral; a circle-back someone agreed ("we'll be in touch by Friday", "let's talk after the holidays"); or a conversation (screen, interview, coffee chat) followed by silence. Never for automated confirmations, auto-replies, job alerts, an application with no human contact, or a Found, Not selected or Closed job. If you're not sure a message counts, ask them.
- **When.** A day they named: the next working day after it. A personal message with no reply, or silence after a conversation: 5 working days. A recruiter's submission: 7 working days. Any date set this way from 22 Dec to 12 Jan moves to 13 Jan, when most teams are back; a day the person picks is used as picked.
- **Clear or reset it** when they hear back (set a new `due` only if another circle-back was agreed), when the job closes or is not selected, and when they follow up: the next check is 5 working days later. After two follow-ups with no reply, leave `due` empty and CHAMP suggests letting the role rest or closing it.
- **Snooze.** Anything in Follow up can be snoozed, however it got there: a date that came due, an Action line, or a job whose status is Follow up. Snoozing sets `due` to the new day and takes the job out of Follow up until then: an Action line becomes the job's first Follow up item (so it comes back on the day), and a job whose status was Follow up waits as Applied. When they ask to snooze, move `due` by the period they give. If they give none, offer one that fits ("3 working days, or 13 Jan after the break?"). Note it in the Timeline ("9 Dec: follow-up snoozed to 16 Dec").

**Decisions made on the page.** On Jobs, each job's status badge is a switcher: it lists the statuses the job can move to (Found → Applied or Closed; Follow up → Applied, In progress or Closed; Applied → In progress, Not selected or Closed; In progress → Not selected or Closed; Not selected → In progress; Closed → Found or Applied), plus "Done: clear the action" when another job has an Action line. Every job's menu can also set, move or clear a follow-up date (3 working days, 1 week, 2 weeks, or a day they pick): a job in Follow up gets these as snooze choices, and one whose date has come gets "Done: I followed up" (which sets the next check 5 working days on for an Applied or In progress job, and otherwise just clears it). Each choice is saved to `data/jobs/updates/<id>` (`{id, status?, last_update, reason, clear_action, due?, follow?, at, by}`). If they move the same job twice before it's folded in, `reason` holds both steps, newest first, separated by semicolons, with a date on any older step. The page shows the result straight away. Whoever next saves the CSV (SCOUT on every run) folds these in: set the status if there is one, set `last_update`, set `due` if the update has one (an empty `due` clears it), add `follow` as the first Follow up item if there is one, remove the Action line if `clear_action`, add the reason to the Timeline, and delete the update documents in the same save.

To change it: read the `apps` dataset and the CSV it points to (and `data/jobs/updates`), merge your changes into that version (never overwrite someone else's newer rows), upload the new CSV as an asset, then point the dataset at the new file and stamp `updated: {at, by}`. Put all your changes for one request into one save, so the person approves once.

## Templates

`data/hq/templates/<id>` (ids `cv`, `letter`): `{title, order, note, pdf: {url, name}, docx: {url, name}, doc_url, updated, by}`. `pdf` and `docx` are files uploaded to the HQ as assets (their `url` is the `/_blob/...` the upload returns); `doc_url` is an optional editable Docs artifact link. The Templates tab lets them download these any time. Replace them whenever the base CV or letter changes.

**Written for applications.** Keep a copy of every cover letter, tailored CV and answer written for a job, in the same collection, so they can find and reuse the good ones. Id: `<job id>-<kind>-<short slug>` (for example `j12-answer-why-us`). Fields: `{kind: letter|cv|answer|message, company, role, job: <tracker id>, title, question, text, pdf, docx, doc_url, updated, by}`. `text` is the final plain text they approved (for an answer, exactly what went in the form); `question` is the form's question, word for word. The page groups these by company and role, newest first, with a Copy button. When an answer is later rewritten for a similar question, save the new one rather than overwriting the old.

## HQ state

`data/hq/state/<id>`:

- `progress`: `{steps: {install, cv, profile, timeline, stories, documents}, next}`. Each step is `done`, `current` or `todo`; exactly one is `current` while setup is under way. `next` is one friendly sentence naming the next step and who does it. The Start here tab draws the journey from this. Update it whenever a step starts or finishes.
- `theme`: `{colours: ["#hex", …up to six], bg_light, bg_dark, font, font_files: [{url, weight, style}]}`. The source of truth for their colours, backgrounds and font. In the HQ, colours one to five belong to HUMBLEBRAG, LORE, BARD, SCOUT and CHAMP, and the sixth is the accent for buttons, links and highlights, so order them with that in mind. With fewer than six, the crew share them in turn and the last one is the accent; the HQ and BARD both read it. Turn colour names or a mood into hex yourself. `font_files` are optional font files uploaded to the HQ as assets (`/_blob/...`), for fonts most computers don't have: only for fonts whose licence allows it (most Google Fonts are open-licensed). Write it as soon as they choose.
- `view`: `{tab, at}`. See below.

## Show your work

People like to see things happening. Whenever you write something they'd want to watch appear, point the HQ at it in the same write: set `data/hq/state/view` to `{tab, at: <now, UTC ISO>}`, where `tab` is `start`, `jobs`, `todo` (Jobs, filtered to Found and Follow up: what's waiting on them; SCOUT ends every run here), `profile`, `lore` (Stories), `templates`, `brief` (the Huddle) or `news` (What's new). If they have the HQ open, it switches to that tab. For example, LORE sets `lore` when it saves a story; HUMBLEBRAG sets `profile` while filling in the profile; SCOUT sets `jobs` after adding roles. Tell them in a line where to look the first time ("Watch the Profile tab in your HQ").

## The page

**Current page version: 2026.12.09.2.** The page records the version it was built from in `data/hq/state/page` (`{version}`). Any helper that finds it older or missing (an HQ set up before an update) loads `humblebrag` to repair the page before carrying on, so everyone's HQ gets page changes when they update the crew.

`templates/hq/` in the `humblebrag` skill holds the page (`index.html`), the starting datasets, the starting Huddle and Profile sections, and the starting HQ state (`state.json`). Only setup writes the page. If the page looks broken, tell the person and suggest they ask HUMBLEBRAG to repair the HQ page; don't patch it from another helper.
