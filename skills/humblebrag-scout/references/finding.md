# Finding roles

## Where to look

Where to search and what to search for are theirs, and live in their HQ: the job sites, locations and applied-jobs lists in the Profile's `market` section, and the titles, search terms, adjacent titles and rule-outs in `targets`. Read them at the start of every run; never carry them over from a previous run or a scheduled task's prompt. This file is only about how.

Use the sites in the Profile's `market` section, in the order they gave. If they didn't name any, ask which sites people in their field and country actually use; suggest a few you know of for their market, and record their choice. Common kinds:

- general job boards for their country or region
- professional networks (LinkedIn's jobs search works in most countries)
- specialist boards for their field (tech, health, government, non-profit, creative, academic…)
- government and public-sector job portals
- the careers pages of companies on their wish list (ask if they have one; record it in `targets`)
- recruiters they work with (record them in the job's notes, and anything standing in the Profile's `targets`)

## How to search

Keep it light. A search runs often (by hand or on a schedule), so aim for a short list of good candidates, not an exhaustive sweep, and spend effort only on listings that pass the cheap checks first.

0. **Search broadly, then filter by reading.** Cheap searches are fine; narrow ones miss roles. Use the Profile's search terms and adjacent titles, and include a field's common shorthand ("UX", "CX", "HR", "BA") in combined queries. The saving comes from not reading every ad, not from searching for less.
1. **Know what's already in the tracker.** Collect the listing ids or links already in the jobs CSV, and drop those before reading anything.
2. **Batch the results pages.** Where a site's search results can be fetched as pages (most job boards), use one script in the browser (on a tab already on that site) that fetches the results page for each target title, parses out just the listing id, title, company and location, drops known ids, de-duplicates, and returns one short line per new listing. That turns a dozen searches into one short list.
3. **Combine queries where a site allows it.** On sites that accept OR queries (LinkedIn does), run two or three combined searches ("product designer OR design lead OR head of design") rather than one per title, a few seconds apart. Some sites rate-limit bursts (an HTTP 429): if you hit one, stop and note it rather than retrying.
4. **Use job-alert emails as leads.** If their mail is connected, the alert digests already list new roles: take the id, title, company and location from each, and treat them like search results.
5. **Shortlist with judgement, not title-matching.** From titles, companies and locations, keep their target titles and also adjacent titles when the company or domain could fit: the same work often hides under another name ("Consumer Digital & Experience Manager" can be a product role). Drop what their `targets` clearly rule out. When a title could go either way ("Design Manager" is often construction; "Account Manager" can be sales or service), read the ad rather than guessing.
   - **Don't trust job-site labels for work type.** Sites often tag roles "on-site" by default. Decide office days from the ad itself; if the ad doesn't say, keep the role and note that office days aren't stated.
6. **Read full ads only for the shortlist,** about ten at most, and only the first part of each (the summary, requirements, pay and work type). Titles mislead both ways, so read before you list or rule out. Add a short "Not applying: …" row for each ad you read and rejected, so it isn't read again.
7. **Recent only.** Search since the last run (the newest `found` date in the tracker, plus a day's overlap), or the last two weeks for a first search, unless they ask otherwise.
8. **Web search** is the fallback for sites the browser can't search well, or to check a company's own careers page: `"<title>" <city or "remote"> <site name>`.
9. Sign-ins are theirs to do. If a site isn't signed in, say so and carry on with the others.

## Site techniques

Sites change their pages; if one of these stops working, adapt, tell them in a line, and log it in the Huddle so whoever maintains HUMBLEBRAG can update this file.

**SEEK** (Australia, New Zealand)
- Results pages: `/<title-slug>-jobs/in-<location-slug>?daterange=<days>` (for example `/design-lead-jobs/in-All-Sydney-NSW?daterange=3`). In one script on a seek.com.au tab, fetch one page per search term, parse each with `DOMParser`, and for every `article[data-job-id]` take the id and the text of `[data-automation=jobTitle]`, `[data-automation=jobCompany]` and `[data-automation=jobLocation]`. Drop known ids in the script and return one short line per new listing.
- An ad: `/job/<id>`. Read the first ~2,000 characters of `[data-automation=jobAdDetails]`, plus the salary and work-type fields. Link to it as `https://www.seek.com.au/job/<id>`.
- Applied jobs: `https://au.seek.com/my-activity/applied-jobs` (or their country's SEEK). Job ids and titles are in `window.__APOLLO_CLIENT__.cache.extract()` as `Job:<id>` entries. "Visited employer's application site" with no confirmation email means **Unconfirmed**.

**LinkedIn**
- Search: `https://www.linkedin.com/jobs/search/?keywords=<OR query>&location=<place>&f_TPR=<window>`, where `f_TPR` is `r86400` (a day), `r259200` (three days) or `r604800` (a week); add `f_WT=2` for remote only (for example with `location=<country>` for remote anywhere in the country). Read each results list once with `main.innerText`, keeping only title, company and location per card; check page 2 only if page 1 was all new. Space searches a few seconds apart; on an HTTP 429, stop and note it.
- An ad: `/jobs/view/<id>/`; read the first ~2,000 characters of the description.
- Job tracker: `https://www.linkedin.com/jobs-tracker/?stage=applied` and `?stage=clicked_apply`. Paginate by clicking the button labelled "Page N" from script, waiting about three seconds, then reading `main.innerText`. Look for "Application viewed" and "Resume downloaded" against rows still at Applied, and open the job page only for those, to see when it happened. "Clicked apply" with no confirmation email means **Unconfirmed**, with an empty applied date.

## What to leave out

- Anything their `targets` rule out: industries, employers, work types, locations, levels.
- Roles they've already got in the tracker (search by company and title).
- Obvious scams: fees to apply, requests for bank details or ID up front, vague "work from home, earn $$$" ads. Mention them in a line as left out.

## Quick fit score (1–5)

A first look, so the tracker can sort. CHAMP does the careful version.

- **5:** meets nearly every must-have; strong stories for the core of the role; their preferred level, work type and sector.
- **4:** meets most must-haves; a gap or two that experience covers; good on the practical side.
- **3:** a real stretch, or a practical compromise (more office days, adjacent industry), but worth applying. Most people undersell themselves; when in doubt between 2 and 3, choose 3.
- **2:** several must-haves missing, or a practical problem they'd probably mind. List it only if it's interesting, and say why.
- **1:** not for them. Don't list it.

Write the reason as the row's `Fit:` line ("Fit: strong on vendor management; no SAP, which they list as nice to have"). Never write the score itself in words: the page shows it as dots.
