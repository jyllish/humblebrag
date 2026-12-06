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

<table>
<tr>
<td width="50%"><img src="docs/images/hq-jobs.png" alt="Jobs: every role in one list, with status tiles, fit dots and the next action for each"></td>
<td width="50%"><img src="docs/images/hq-story.png" alt="A story page: situation, task, action and result, tagged by strength, industry, role and tools"></td>
</tr>
<tr>
<td><b>Jobs.</b> Every role in one list, each with its status, fit and what to do next.</td>
<td><b>Stories.</b> Your work as STAR stories, tagged so the right one is easy to find.</td>
</tr>
</table>

*Screenshots are from a demo HQ: Avery, their jobs and their stories are made up.*

## Get started

1. **Download** `humblebrag-bundle.zip` from the [latest release](https://github.com/jyllish/humblebrag/releases/latest).
2. **Drop it into a new Claude chat** and say *"Help me install these and start HUMBLEBRAG"*. Claude walks you through installing the five skills.
3. **Open a new chat and say "Start HUMBLEBRAG"**. Setup starts from your CV and takes about an hour in all, over as many chats as you like.

You'll need a paid Claude plan with **Code execution and file creation** turned on. The Claude desktop app lets SCOUT search job sites and fill in forms in a browser; everything else works on the web too. [HOW-TO.md](HOW-TO.md) has the details.

## What it believes

- **Your stories are the core.** Every CV, letter and answer is built from your own experience, and nothing is invented.
- **A champion, honestly.** The crew helps you own your work and reach for stretch roles, and is straight with you about the gaps. See [the principles](shared/principles.md).
- **Yours, and private.** The skills hold nothing about you. Everything lives in your own HQ, and no field, country or job market is assumed: setup asks.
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
| `shared/` | `principles.md` and `hq.md`: copied into every skill when packaged. Edit them here. |
| `tools/package.py` | Builds one uploadable ZIP per skill, plus the bundle, into `dist/`. |

**Build the ZIPs**

```
python3 tools/package.py
```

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
