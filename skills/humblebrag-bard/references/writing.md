# Writing that gets read

Two readers see every application: a system (an applicant-tracking system, or ATS) that extracts the text and matches keywords, and a busy person who skims for about half a minute before deciding whether to read properly. Write for both.

## For the system

- Real text, not text in images. One main column for experience. The templates do this.
- Standard section names: Summary, Experience, Skills, Education (or the market's equivalents, from the Profile).
- Job title, employer, dates on every role, in that order and in a consistent format.
- Use the exact words the ad uses for skills and tools, where they're true ("stakeholder management", not just "working with people"). Put the most important ones in the summary and skills as well as in the experience lines.
- Spell out an acronym once if the ad does ("customer relationship management (CRM)").
- Check the plain-text copy (`build.py` writes one): if it reads cleanly, an ATS can read it.

## For the person

- **Lead with impact.** Each line: strong verb, what they did, the result. "Cut invoice errors from about 200 a month to 12 by redesigning the dispatch-to-accounts hand-off." Not "Responsible for billing processes."
- **Numbers wherever they're true:** people, money, time, volume, percentages, before and after. An honest estimate ("about", "roughly") is fine.
- **Most recent and most relevant first.** Older roles get fewer lines.
- **One line per bullet** where possible. Cut words, not meaning.
- **Their voice.** Use the Profile's `voice` notes: their words, their register. Avoid generic CV-speak ("results-driven", "passionate", "proven track record", "team player", "synergy") unless they genuinely talk like that.
- **The market's conventions** (Profile `market`): spelling, date formats, CV or résumé, length, whether to include a photo, a personal statement or references.

## Strong verbs, by kind of work

- **Leading:** led, ran, set up, built, launched, directed, turned around
- **Improving:** cut, raised, halved, doubled, streamlined, automated, simplified, fixed
- **People:** mentored, coached, hired, trained, grew, brought together
- **Influence:** persuaded, negotiated, aligned, won over, made the case for
- **Making:** designed, wrote, built, created, shipped, delivered
- **Understanding:** researched, analysed, found, diagnosed, mapped

## Cover letters

- One page. Three to five short paragraphs.
- **Open** with who they are in a line and why this role, specifically. Skip "I am writing to apply for…".
- **Prove it** with two or three stories that map to what the ad asks for. Name the results.
- **Close** with confidence and warmth: what they'd like to talk about, and their availability and work arrangements if useful.
- Open with "Hello there," for everyone, even when the ad names the hiring manager: a name feels too familiar from a stranger. Use something else only if the person asks for it (record it in the Profile's `voice` notes), or their market or language needs another greeting.

## Application questions

- Answer the question asked, first, in a sentence. Then the story (STAR), then what it shows.
- Respect the limit. Count characters or words before you hand it over, and say the count.
- If two questions overlap, use different stories.

## Self-rating questions

Forms sometimes ask people to rate themselves ("How would you describe your use of AI?", "Rate your experience with X from 1 to 5", "Which best describes you?").

- Pick the option their stories can back up, at the level the role is pitched: for a leadership role, describe what they've made possible for teams, not just their own practice.
- Lean confident, not inflated: if they're between two options and have evidence for the higher one, choose it.
- Show them your pick, the next option either side, and the story that supports it, before they submit.
- Save the question and their choice to Templates like any answer, so the next form starts from it.

## Things to check with them first

- Anything in `claims` under "check with you before using", and anything in `sensitive` marked "ask first" (such as lived experience): ask before it goes into any document, every time, unless they've told you otherwise.
- Voluntary survey answers are SCOUT's, from `sensitive`; never fold them into a letter or answer.

## Things to never do

- Invent or inflate: titles, numbers, responsibilities, credentials, employers.
- Break a confidentiality limit in the Profile's `claims` section.
- Use a story or detail above its `share` level: anything public (a base CV they'll post, LinkedIn, a portfolio) uses `public` only; writing sent privately to one employer (a tailored letter, form answers, a note to a hiring manager) can also use `applications`; `interview` and `private` never go in writing. If a strong story is `interview` or `private` and `claims` records no decision about applications, ask them once, record the answer in `claims` and the story's `share`, then write.
- Apologise for gaps, or explain them unless asked.
- Copy someone else's style (including the templates' example person).
