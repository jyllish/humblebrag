# Releasing HUMBLEBRAG

This repo is the plugin. People who added it as a marketplace get whatever is on `main`, so **only push `main` when it's ready for them**. The directory listing, once there is one, follows the `release` branch.

## Every release

1. **See what changed** since the last tag: `git log <last tag>..main --oneline`.
2. **Plugin version:** raise `version` in `.claude-plugin/plugin.json`, every time, or Claude Code won't offer the update. Small fixes 1.0.1, new features 1.1.0, big changes 2.0.0.
3. **Page version:** only if a page file changed (`index.html`, `hq.js`, `stories.js`). Bump it in `hq.js` (`HB_PAGE_VERSION`) and `shared/hq.md`.
4. **Release notes:** add an entry at the top of `skills/humblebrag/templates/hq/releases.json`, in plain words for the people who use it. Jyllian approves the wording.
5. **Build and check:** `python3 tools/package.py`, then `claude plugin validate --strict .`
6. **Demo:** if the page changed, bring Avery's HQ up to date, and retake the README screenshots if they look different.
7. **Commit and tag:** commit everything, including the copied guides, then `git tag v<plugin version>`.
8. **Push, with Jyllian's yes:** `main`, the tag, then move `release` to the tag (`git push origin v<plugin version>^{commit}:refs/heads/release`).
9. **GitHub Release** for the tag, with `humblebrag-bundle.zip` and `humblebrag-plugin.zip` attached.
10. **Check it arrives:** on an account with the marketplace added, choose **Check for updates**, then start a new chat and say "Start HUMBLEBRAG".

## First release only

- Test the plugin on an account that has never had HUMBLEBRAG: upload `dist/humblebrag-plugin.zip`, then run setup through to a working HQ.
- After pushing, add the marketplace on that account too, and note whether **Sync automatically** is on by default.
- **Icon:** `.claude-plugin/icon.png` is the HQ mark at rest, in the default colours. The directory may only take it the first time the plugin is saved or submitted there, so check you're happy with it first.
- **Directory policy 1G** restricts using uploaded files and building profiles from conversations. Similar job-search plugins are already listed (Job Search by Develop21 builds a profile from a resume and career chat), so submit as normal. In the data handling answers, say plainly that HUMBLEBRAG stores personal data, only in the user's own Claude account.
