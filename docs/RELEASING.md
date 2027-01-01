# Releasing

How a release is cut and, more importantly, how its notes are written. The
format drifted a few times — this file exists so it stops drifting.

## Release notes

Written for someone who uses the card, not for someone who reads the diff.
What changed for them, and what they have to do about it.

**Written in English.** The card is localized, the notes are not — one text
every reader can open beats a partial set of translated ones. German belongs
in the German-language forum threads, where a release gets announced in the
reader's own language; the notes themselves stay English.

**One section per feature.** The bullets underneath carry the details.

**One sentence per bullet,** opening with two to five bold words that run into
the sentence. No labels, no whole sentence in bold. Write what the user sees,
with the previous behaviour as a short trailing clause where one is needed.

**Plain language.** No literary voice, no marketing tone, no idiom where a verb
will do. This holds for commit messages too. Reasoning belongs in the commit
message, not in the notes.

**No hard line breaks.** GitHub renders a single newline as a line break and
tears prose apart mid-sentence. One paragraph, one line.

```markdown
## Interrupted sessions

- **Finished zones** are marked on the tooth ring. The text already counted them.
- **The zones survive** a page reload.

## Source of the summary

Only for `philips_sonicare_ble` and `oralb_live`.

- **The tooltip distinguishes** "read from the brush" from "counted by Home Assistant". Both used to claim the first.
- **Late records** are accepted. A Sonicare for Kids delivers only on the next connection.
```

**Title:** `vX.Y.Z — what it is about`, e.g.
*v0.28.0 — Home Assistant 2026.8, Oral-B Live, Laifen Wave*.

**Length is a signal.** Stable notes rarely run over 1000 characters; a
release covering four separate themes is already a big one.

**Say who it applies to.** The card serves seven integrations and most changes
reach only some of them, so "the card now reads X" is never true of all. Name
them under the heading, including the ones where nothing changes.

**Credit belongs in the notes.** Name whoever reported the problem, tested the
fix or contributed a capture, with `@handle` and the issue number, in the
bullet their work belongs to. Link the external cause when one triggered the
release — a Home Assistant version, an upstream pull request, a dependency
release. A reader who upgraded something and then saw behaviour change
deserves to know the two are connected.

**Screenshots where they help.** A release that changes what the card looks
like shows it: up to three pictures side by side in a table, under the heading
they belong to. Use the pictures from `screenshots/`, linked at the release tag
(`https://raw.githubusercontent.com/mtheli/toothbrush-card/vX.Y.Z/screenshots/…`),
so they do not change with `main`. Only invented names and data. A fix nobody
can see needs none.

**What does not belong:** commit lists, file names, internal symbol names,
documentation-only changes, and the reasoning behind an implementation choice.

### Betas carry three things a stable release does not

A prerelease is aimed at the handful of people who agreed to test it, so it
says what a stable release has no reason to say:

- **How to install it** — HACS → the card's entry → ⋮ Redownload → *Show beta
  versions* → the tag, then a hard refresh. Point at the editor footer as the
  proof of which bundle is actually loaded.
- **What specifically to check**, as questions the tester can answer, plus
  what to capture if it still fails.
- **Who it is for** — address the testers by handle.

None of that survives into the stable notes. When the beta folds in, the
install instructions and the questions come out, and the tester moves into a
credit line. State plainly which betas the release supersedes.

## The version lives in three files

| File | Role |
| :--- | :--- |
| `package.json` | `version` — what the package declares. |
| `package-lock.json` | the same `version`, twice at the top. |
| `src/toothbrush-card.js` | `CARD_VERSION` — rendered in the editor footer, next to the build date. |

**All must match the tag.** The footer is how a user proves which bundle their
browser actually loaded, which is the first question on any bug report where a
fix "did not work" — a stale cached bundle and a real regression look identical
until that value is read out.

`hacs.json` carries no version; HACS resolves that from the release.

## dist/ is committed, and it is what users install

`dist/toothbrush-card.js` is built by `npm run build` and attached to every
release as an asset. It has to be rebuilt and committed **in the release
commit**, so the tagged tree contains the bundle that carries the tagged
version.

`scripts/gen_build_info.mjs` stamps a build timestamp into the bundle, so
rebuilding without changing a line of source still produces a one-line diff.
That single `BUILD_DATE` line is the only difference a rebuild may show — any
other change means `dist/` was out of sync with `src/`.

## The icon reference travels with the icons

`docs/ICONS.md` and the overview beside it are documentation of behaviour, not
a gallery, so they go stale the moment the card draws something they do not
describe. Anything that changes what a user sees has to reach them in the same
release: a new icon or chip, a different glyph, a moved threshold, a changed
colour, or a reading arriving from one more integration.

There are three places, and they drift apart in exactly that order:

| File | Holds |
| :--- | :--- |
| `docs/ICONS.md` | the integration matrix and the prose, hand-written. |
| `scripts/gen_icon_overview.mjs` | the state conditions and the palette, mirroring `src/toothbrush-card.js`. |
| `docs/icon-overview.html`, `.png` | generated — never edited by hand. |

Regenerate after touching the script:

```sh
node scripts/gen_icon_overview.mjs
chromium --headless --screenshot=docs/icon-overview.png \
  --window-size=1120,5700 --hide-scrollbars docs/icon-overview.html
```

The window height has to cover the whole page, and it grows as sections are
added; a clipped last section means raising it. Erring high is free.

The failure this prevents has already happened: v0.35.0 corrected which face
`standard` maps to in `ICONS.md` and left the generator saying the old thing,
so the picture a reader looks at first kept the mapping the release had just
replaced.

## The property table travels with the mapping

`docs/INTEGRATION_PROPERTIES.md` lists what each integration provides and what
the card uses. A release that starts or stops reading a property changes its
mark in the same commit.

Before a release, compare the versions listed there with the current releases of
the integrations. Where one has moved on, read its notes for new or dropped
properties, update the rows, then the version and the date.

## Cutting the release

1. Content commits first, pushed, `npm test` green.
2. Icon reference regenerated where anything visible changed, per the section
   above.
3. Screenshots renewed where they show something that changed. If the look is
   new, the maintainer sees it before the next step.
4. Bump the version in the three files above.
5. `npm run build`, then `npm test` and `npm run test:dist`. The first tests
   `src/`, only the second tests the built bundle.
6. Commit `Release vX.Y.Z` and push it, without the tag. Note its hash.
7. Check the workflow runs of that commit, see below. Go on only when both have
   the result `success`. Any further commit, even a small one, starts over here.
8. Tag that commit by its hash and push only this tag:
   `git tag vX.Y.Z <hash>`, `git push origin vX.Y.Z`. `main` may have moved on
   in the meantime, so do not tag whatever is on top of it.
9. `gh release create vX.Y.Z dist/toothbrush-card.js --verify-tag --title …
   --notes-file …`, with `--latest` for a stable release or `--prerelease` for a
   beta. `dist/` has to be the one from the tagged commit.
10. Check the runs the tag started as well. The release is finished only when
    both have the result `success`.

### Check the workflow runs

Every push starts two workflows, **Tests** and **HACS Validation**, and so does
the tag. Look at the result of both, each time, before the tag and after it:

```sh
gh run list -R mtheli/toothbrush-card -c <hash> \
  --json workflowName,headBranch,status,conclusion
```

The tag and `main` can point to the same commit. `headBranch` tells their runs
apart: it is `main` or `vX.Y.Z`.

- **Still running is not green.** The tests take several minutes; wait for them.
- **Only `conclusion: success` counts.** A script that waits for the runs can
  itself end without an error although a run failed.
- **A red run is read, not guessed at:** `gh run view <id> --log-failed`. If the
  cause is outside the repository, such as a failed download, run it again with
  `gh run rerun <id> --failed` until it is green. The tag and the release stay as
  they are.
- **"The repository does not have images in the Readme file"** from HACS
  Validation is usually such a failed download: HACS loads the README from
  GitHub and takes it for empty when that fails. If the README has its pictures
  and the same commit passed on `main`, run it again.
- **"dist/ is out of date"** although it was just built means the build ran with
  a symlinked `node_modules`, as in a worktree. Parcel then names its modules
  differently. Run `npm ci` there and build again.

v0.46.0 was tagged while its tests were still running, and they failed on that
last point. v0.46.1 was reported as finished although HACS Validation had failed
on the tag.
