# HUMBLEBRAG

**An AI crew for your job search.**

*Helps Unassuming, Modest Builders Lay out Experience, Brilliantly Reaching And Getting hired.*

![HUMBLEBRAG HQ: the crew, the setup journey and the loop you repeat for every role](docs/images/hq-start.png)

Looking for work is hard in ways that have little to do with talent. It's hard to be objective about your own skills, good people tend to undersell themselves, and sifting listings can take hours a day with nothing to show for it.

HUMBLEBRAG is a set of five Claude skills that take on the busywork and put a champion in your corner. It gets to know your career, finds roles that fit, writes applications in your own voice, and keeps track of every thread, so you can give your attention to the conversations that matter.

## Meet the crew

| Helper | What it does |
| --- | --- |
| **HUMBLEBRAG** | Your guide. Sets things up and suggests what's next. |
| **LORE** · *Library Of Real Experience* | Interviews you about your work and turns it into strong stories, in STAR format. |
| **BARD** · *Builds Applications from Real Deeds* | Writes your CV, cover letters and form answers from those stories, in your voice. |
| **SCOUT** · *Searches, Collects Openings, Updates Tracker* | Finds roles, keeps your jobs list current from your inbox and job sites, and helps fill in forms. |
| **CHAMP** · *Coaching, Hype, Advice, Matching, Prep* | Ranks how well each role fits, coaches your pitch, and preps you for interviews. |

They share one private page in your own Claude account, your **HUMBLEBRAG HQ**: your jobs, stories, profile, documents, and the Huddle, shared notes every chat reads first. So you never have to repeat yourself.

## What a day looks like

In the morning, SCOUT checks your inbox and job sites for news and new roles (on request, or on a schedule you set). You spend twenty minutes on the shortlist, pick the best and apply, with BARD tailoring each application and SCOUT filling in the form (the final Submit is always yours). When someone wants to talk, CHAMP and BARD brief you on the company, the people and what to ask.

| Jobs | Stories |
| --- | --- |
| ![Jobs: every role in one list, with status tiles, fit dots and the next action for each](docs/images/hq-jobs.png) | ![A story page: situation, task, action and result, tagged by strength, industry, role and tools](docs/images/hq-story.png) |
| Every role in one list, each with its status, fit and what to do next. | Your work as STAR stories, tagged so the right one is easy to find. |

*Screenshots are from a demo HQ: Avery, their jobs and their stories are made up.*

## Get started

In Claude, on the web or in the desktop app:

1. Open **Customize → Plugins**, then **Add → Add marketplace → Add from a repository**.
2. Enter `jyllish/humblebrag`, and turn on **Sync automatically** if you see it, so updates arrive by themselves.
3. Find **HUMBLEBRAG** in the list and select **Add**.
4. Open a new chat and say **"Start HUMBLEBRAG"**. Setup starts from your CV and takes about 15 minutes; story sessions come after, over as many chats as you like.

You'll need a paid Claude plan (the HQ is a Claude dashboard, which Free doesn't include) with **Code execution and file creation** turned on. The Claude desktop app lets SCOUT search job sites and fill in forms in a browser; everything else works on the web too.

**Already using HUMBLEBRAG from the ZIPs?** Add the plugin, then remove the five old skills in **Customize → Skills**. Your HQ and everything in it stays.

Stuck, or can't add a marketplace? [HOW-TO.md](HOW-TO.md) has the details and another way in.

## Things to try

- *"Start HUMBLEBRAG. Here's my CV."*
- *"LORE, let's do a story session about my last job."*
- *"SCOUT, find me some roles that fit."*
- *"BARD, write a cover letter for this job ad."*
- *"CHAMP, help me prep for my interview on Thursday."*

## What it believes

- **Your stories are the core.** Every CV, letter and answer is built from your own experience, and nothing is invented.
- **A champion, honestly.** The crew helps you own your work and reach for stretch roles, and is straight with you about the gaps. See [the principles](shared/principles.md).
- **Yours, and private.** The skills hold nothing about you. Everything lives in your own HQ, and no field, country or job market is assumed: setup asks.
- **Nothing behind your back.** There's no server and no tracking. It reads your email only if you connect it, never sends a message without your yes, and leaves the final Submit to you. [What it keeps, and where](PRIVACY.md).
- **Efficient, not more.** Apply where you fit, and keep every thread in view, rather than applying for everything.

## For developers

<details>
<summary>Repo layout, building and the document builder</summary>

| Path | What |
| --- | --- |
| `skills/humblebrag/` | Front door and setup. `templates/hq/` holds the HQ page and its starting data. |
| `skills/humblebrag-lore/` | LORE, with the story prompt bank and voice and confidence notes. |
| `skills/humblebrag-bard/` | BARD, with writing guidance and `templates/build.py` (CV and letter PDFs from JSON). |
| `skills/humblebrag-scout/` | SCOUT, with finding, mail and form-filling guidance. |
| `skills/humblebrag-champ/` | CHAMP, with fit scoring and interview prep. |
| `shared/` | Guides every helper reads. Edit them here, never the copies in each skill's `references/`. |
| `.claude-plugin/` | Makes this repo a Claude plugin, and a marketplace that lists it. |
| `tools/package.py` | Copies `shared/` into every skill, checks everything, and builds the ZIPs into `dist/`. |
| `RELEASING.md` | How a new version goes out. |

**After any change**

```
python3 tools/package.py
claude plugin validate --strict .
```

**In Claude Code:** `claude plugin marketplace add jyllish/humblebrag`, then `claude plugin install humblebrag@jyllish-humblebrag`.

**Personal rules** go in a small skill of your own that sits on top of the crew (HUMBLEBRAG helps you make one from `skills/humblebrag/templates/personal-layer/`), never in the crew's skills, so updating HUMBLEBRAG never wipes them out.

**Try the document builder** (needs Python 3 and Playwright with Chromium):

```
cd skills/humblebrag-bard/templates
python3 build.py both example-letter.json /tmp/out/application.pdf --cv example-cv.json --theme example-theme.json
```

</details>

## Status

Early days: in use by its maker and a few friends.

## Feedback

I'm very keen to hear feedback on any part of the system— the experience of using it, the HQ, the writing, the architecture, how the skills are split up and how they share context. What worked, what confused you, what you'd do differently. [Open an issue](https://github.com/jyllish/humblebrag/issues), or get in touch through [jyllian.net](https://jyllian.net).

Designed by [Jyllian Thibodeau](https://jyllian.net), built with Claude Code. Licence: MIT (see [LICENSE](LICENSE)).
