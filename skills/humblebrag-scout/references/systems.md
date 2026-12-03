# Application systems: how they work and where they stick

Much of SCOUT's value is getting past the sticky parts of application sites, so the person spends their energy on the words, not the plumbing. This file is a field guide. It grows: when you hit a new quirk, work around it, tell the person in one line, and add it to the Huddle's `log` ("SCOUT: Workday at Acme needs …") so whoever maintains HUMBLEBRAG can add it here.

## Techniques that work almost everywhere

- **Read the page as text first** (the page's text or accessibility tree), not by screenshot. Find each field's label, whether it's required, and any character limit.
- **Plain inputs in modern (React-style) forms:** setting `.value` alone doesn't stick. Use the element's native value setter, then fire `input`, `change` and `blur` events.
- **Forms that ignore that** (Workday, Oracle, some others): focus the field and type, or for each character dispatch `keydown`, `document.execCommand('insertText', false, ch)` and `keyup`, then blur.
- **Dropdowns, comboboxes and autocompletes:** usually need real typing (focus, type a few letters, wait), then a click on the matching option. Some show no options until you type. Location autocompletes often lack small towns: pick the region or state, or the nearest broad option, and tell them.
- **Attaching files:** if the Profile's `documents` section has a link for the file and that link allows it, fetch it in the page, make a `File`, and set it on the file input with a `DataTransfer`, then fire `change`. Many sites block this (cross-origin rules), and some show the file name but don't register it; if the form won't validate, front the tab and tell them the exact file to attach.
- **Character limits:** count before you paste, and say the count.
- **"Autofill from CV/résumé":** if there's a separate place to attach the CV, skip autofill and fill the fields yourself (parsers invent jobs, scramble dates and pull in old content). If autofill is the only way to attach it, use it with the right CV, then check and correct every parsed entry against their roles in the HQ.
- **Tabs:** one application per tab. Never navigate away from a tab they might be submitting in.
- **Opt-ins:** untick marketing, job-alert and "follow this company" boxes that are ticked by default, unless they want them.
- **Saved profiles carry over.** Many systems keep a profile per employer (or per system) and reuse last time's answers and attachments. Check every carried-over answer and file, especially the cover letter: it's often the one from their last application there.

## Systems

- **Workday** (many large employers): a separate account for each employer's Workday site. Typing needs the per-character method above. Résumé parsing is unreliable: check every role and date. "Use my last application" (when offered) is quickest for a second role at the same employer. Multi-page; "Save and continue" between pages.
- **SAP SuccessFactors** (many governments, banks, large companies): an account per employer site. The profile (work history, education, attachments) carries across applications there, so check parsed jobs for invented or misdated entries. The cover letter attached stays the last one used: swap it for each role. Some public-sector sites ask which department you work in even if you don't: look for "Not applicable", or choose "Other" and say you're not an employee. Fields of study often come from fixed lists; if theirs isn't there, leave it blank and tell them.
- **Oracle Recruiting Cloud** (banks, telcos): saved profile per employer; typing needs the per-character method; long multi-step forms.
- **PageUp** (universities, public sector, many in Australia and the UK): starts with an email and an agreement to a privacy statement (theirs to accept), then an account. Free-text "additional questions" often have no stated limit: keep answers to about 250–400 words. Often asks for referees with contact details.
- **Ashby, Greenhouse, Lever** (startups and scale-ups): single-page forms, usually simple. Ashby pages often block scripted file attachment: have them attach it.
- **Manatal and smaller systems:** may show an attached file that never registers, or not validate at all. If a form won't submit after a real attempt in two browsers, record it in the tracker note and move on; offer to retry another day or find another route (an email to the hiring manager, a referral).
- **LinkedIn Easy Apply:** short, from their LinkedIn profile. The résumé list shows previously uploaded files, re-dated when used, so confirm which file is selected. Always untick "Follow [company]" on the review page. There's no cover letter, so offer a short note to the hiring manager instead. LinkedIn rate-limits bursts of requests: pace searches and applications.
- **SEEK Quick Apply** (Australia, New Zealand): uses their SEEK profile; choose the right CV, and write a short tailored cover letter in the box. Screening questions come from the employer.
- **Recruiter forms:** sometimes carry another role's questions. Say so in one line, then answer from the ad. Follow `references/recruiters.md`.
