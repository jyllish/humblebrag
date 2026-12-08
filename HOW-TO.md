# HUMBLEBRAG: how to set it up and use it

*Helps Unassuming, Modest Builders Lay out Experience, Brilliantly Reaching And Getting hired.*

HUMBLEBRAG is a set of five Claude skills that help you run a job search: tell your career stories well, find roles that fit, write strong applications in your own voice, and walk into interviews prepared. It's built to be your champion. Most people undersell themselves; HUMBLEBRAG helps you say true things about your work, confidently.

## The helpers

| Helper | What it does |
| --- | --- |
| **HUMBLEBRAG** | The front door. Sets things up, knows where you're at, suggests the next step. |
| **LORE** (Library Of Real Experience) | Interviews you about your past roles and keeps your stories in your story library. |
| **BARD** (Builds Applications from Real Deeds) | Writes your CVs, cover letters and application answers from your stories, in your voice. |
| **SCOUT** (Searches, Collects Openings, Updates Tracker) | Finds roles, keeps your jobs tracker, helps fill in applications. |
| **CHAMP** (Coaching, Hype, Advice, Matching, Prep) | Ranks how well roles fit, coaches your pitch, preps you for interviews. |

Everything personal (your profile, your stories, your jobs) lives in one private page in your own Claude account, called your **HUMBLEBRAG HQ**. The skills themselves contain nothing about you.

If you'd like the crew to work a particular way just for you (a sign-off you always use, a quirk of a site you apply through), HUMBLEBRAG will offer to put it in **your own layer**: a small skill of your own that sits on top of the crew. When HUMBLEBRAG updates, your layer stays as it is.

## What you need

- A paid Claude plan. Your HQ is a Claude dashboard, which the Free plan doesn't include, and a job search uses a decent number of messages.
- **Code execution and file creation** turned on (Settings → Capabilities). Skills and artifacts both need it.
- The **Claude desktop app** if you want SCOUT to search job sites in a browser or fill in application forms. Everything else works on the web too.
- Optional: the **Gmail connector**, so SCOUT can spot confirmations, interview invites and rejections. You can use another inbox, or just tell SCOUT what's happened.

## Install

1. In Claude, open **Customize → Plugins**.
2. Choose **Add → Add marketplace → Add from a repository**, and enter `jyllish/humblebrag`.
3. Turn on **Sync automatically** if you see it. That's what brings you new versions.
4. Find **HUMBLEBRAG** in the list and select **Add**. All five helpers come together.

**Moving from the ZIPs?** Once the plugin is in, remove the five old HUMBLEBRAG skills in **Customize → Skills**, so you don't have two of everything. Keep your own layer if you made one. Your HQ isn't touched.

**Can't add a marketplace?** Download `humblebrag-plugin.zip` from the [latest release](https://github.com/jyllish/humblebrag/releases/latest), then **Customize → Plugins → Add → Upload plugin**. This copy won't update itself, so you'd upload the new file each time.

(Menus move around; if these names don't match, tell Claude what you see and ask for help.)

## Updates

With **Sync automatically** on, there's nothing to do. To get the latest straight away, open the marketplace in **Customize → Plugins** and choose **Check for updates**. Next time you say "Start HUMBLEBRAG", it brings your HQ up to date and shows you what's new.

## Start

Open a new chat and say:

> Start HUMBLEBRAG

HUMBLEBRAG will create your HQ, then ask for your current CV (or your LinkedIn profile saved as a PDF: on your profile, **More → Save to PDF**), so it can fill in most of your profile for you. Then it walks you through the rest: where you live and want to work, what kinds of roles, how you'd like to hear about updates, and the colours you'd like on your CV. It takes about 15 minutes, and you can skip anything and come back to it. If you'd rather save time, you can fill in the **Profile** tab of your HQ yourself (each section has fields marked To do), and HUMBLEBRAG will just check your answers.

## The journey

### Once: getting set up

1. **Install** (above).
2. **Hand over your CV** and **set up with HUMBLEBRAG:** your HQ and profile, mostly filled in from your CV.
3. **Timeline:** LORE builds it from your CV and spots anything it'd like to ask about.
4. **Story sessions with LORE:** about 15–20 minutes each, one role at a time, most recent first. LORE asks about projects you led, problems you solved, people you helped, things you learned, and draws out the detail (what you did, and what changed because of it). Aim for three or more stories for each of your last two or three roles. You can always add more.
5. **Base documents with BARD:** a CV and cover letter you're happy with, in your colours and your voice.

### Then, on repeat

1. **SCOUT finds roles** on the job sites you use, gives each a quick fit score, and adds them to your tracker.
2. **CHAMP ranks them**, and tells you where you're strong and how to handle any gaps. Expect to be encouraged toward roles you might not have gone for.
3. **BARD tailors** your CV, letter and answers for each role.
4. **You apply.** SCOUT can fill in the form in the browser, but signing in, consent boxes and the final Submit are always yours.
5. **Interviews:** CHAMP makes a prep doc for the role, rehearses with you, and debriefs afterwards. LORE saves any new stories.

You can ask SCOUT to search on a schedule ("search for new roles every weekday morning").

## Things to say

- "Start HUMBLEBRAG" or "What should I do next?"
- "LORE, let's do a story session about my time at <employer>."
- "BARD, make my base CV and cover letter."
- "SCOUT, find me some roles." / "SCOUT, I applied to <role> at <company> today." / "SCOUT, <company> invited me to an interview."
- "CHAMP, which of these should I go for first?" / "CHAMP, help me prep for my interview with <company>."
- "I'm feeling flat about this." (CHAMP is good at this too.)

## Your HQ

Ask HUMBLEBRAG for the link, or find "HUMBLEBRAG HQ" in your artifacts. Keep it open beside your chat: it switches to whatever the crew is working on, so you can watch your profile and stories fill in. It takes on the colours you choose for your CV. Tabs:

- **Start here:** the crew and your journey, drawn, with "You are here" on your current step.
- **Activity** and **To do:** what's changed, and what's waiting on you.
- **Jobs:** every role found and applied for. Search here before you apply, so you never apply twice.
- **Profile:** what HUMBLEBRAG knows about you, and which of the crew uses each part. Edit anything.
- **Stories:** your stories, by role, with tags you can filter by (including your strengths). Open one to read it as a page.
- **Templates:** your base CV and cover letter to download, plus every letter and answer written for a job, ready to copy and reuse.
- **Huddle:** the shared notes that keep every HUMBLEBRAG chat in sync, including chats you start for a single job. Every chat reads it first, so you can start a new one any time without repeating yourself.

## Using several chats

You can do everything in one chat, but long job searches go better with a few: one for story sessions, one for finding and applying, and one for each role that gets to interview. They all share the HQ, so nothing gets lost. When a role gets a callback, SCOUT gives you a message to paste into a new chat for it.

## Privacy

- Your HQ is private to you unless you share it.
- Salary, demographic questions and anything sensitive are optional. HUMBLEBRAG asks once, and stores only what you choose.
- There's no server and no tracking: nobody else, including HUMBLEBRAG's maker, can see your HQ. The full details are at github.com/jyllish/humblebrag/blob/main/PRIVACY.md.
- HUMBLEBRAG never stores passwords, ID numbers or bank details, never submits an application, and never sends a message for you without your yes.

## Tips

- **Be specific with LORE.** Numbers, names of tools, how big the team was, what it was like before and after. Rough estimates are fine.
- **Say "I".** You can credit the team and still be clear about your part.
- **Edit BARD's drafts.** It learns your voice from what you change.
- **Apply for stretch roles.** Job ads are wish lists.

## Feedback

HUMBLEBRAG is new, and its maker, Jyllian, is very keen to hear feedback on any part of it— the experience, the HQ, the writing or the architecture. Open an issue at github.com/jyllish/humblebrag/issues, or get in touch through jyllian.net.
