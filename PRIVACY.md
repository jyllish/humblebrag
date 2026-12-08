# Privacy

HUMBLEBRAG is a set of instructions and templates that run inside your own Claude account. It has no server, no analytics and no account of its own. Its maker can't see who uses it or anything you put in it.

## What it keeps, and where

Everything it remembers goes in your **HUMBLEBRAG HQ**, a page in your own Claude account that's private to you unless you share it. You can read all of it there, and edit or delete it, or ask Claude to.

- **What you tell it and what's in your CV:** your work history, career stories, contact details, targets, how you like to write, and referees.
- **Your job search:** roles, applications, interviews, notes, and the documents and answers written for you.
- **Sensitive answers, only if you choose to store them:** salary, and voluntary survey questions such as age, gender, background or disability. Setup asks first, and you can skip every one.

It's told never to store passwords, government ID numbers, or bank or card details.

## What it connects to, only when you ask

- **Your email,** if you connect it, to spot confirmations, invitations and replies about your job search. If you turn it on, it can also mark those messages read or unread.
- **Job sites and application forms,** through a browser you can watch. What goes into a form goes to that employer or job site, under their privacy policy. Signing in, consent boxes and the final Submit are always yours.
- **Company research,** through ordinary web search.

To make PDFs, it runs a small script (`skills/humblebrag-bard/templates/build.py`) in your Claude session. If the session doesn't have what the script needs, Claude may download Playwright, Chromium and pypdf.

## How long it's kept

Until you delete it. Removing HUMBLEBRAG doesn't delete your HQ: delete that yourself from your artifacts. Any role profiles made for you are separate documents in your artifacts, and a personal layer is a skill in your settings. Your chats and artifacts are held by Anthropic under [its privacy policy](https://www.anthropic.com/legal/privacy).

## Who it's for

Adults looking for work. It isn't intended for anyone under 18.

## Questions

[Open an issue](https://github.com/jyllish/humblebrag/issues) (it's public, so leave out anything personal), or get in touch through [jyllian.net](https://jyllian.net).

*Last updated 9 December 2026.*
