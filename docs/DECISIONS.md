# Decision log

The canonical record of why the project is the way it is: the reasoning and the rejected alternatives behind decisions that have closed. It guards against silently reopening a settled decision.

**Consult it before acting.** Before proposing a change, reopening a question or picking an approach, check here first. The path under consideration may already be a decided-and-recorded one, or an explicitly rejected one. If it is, follow the record, or make the case to revisit it.

**When a decision closes, record the verdict in both places.** Capture the what, the why and the rejected alternatives here (the cross-ticket index) and in the GitHub issue's `## Decision` section (the per-ticket record), keeping the two consistent. Put the full reasoning in the relevant `docs/` companion when the decision touches a documented area. The issue tracker stays the system of record for a single ticket's status.

## How to add an entry

Entries run oldest first, one per closed decision, so a new entry is appended to the end of the file. Keep it terse; the companion or the issue carries the depth.

Every entry heading is `## YYYY-MM-DD`, a space, and a short title. Leave exactly one blank line above each heading. The check (`decision-log` skill) fails on a heading dated earlier than the one before it, and on a heading that sits directly under the previous line.

```markdown
## YYYY-MM-DD <short decision title> (<#issue or area>)

**Decision.** <what was decided, in a sentence or two>

**Why.** <the reasoning that settled it>

**Rejected.** <the alternatives considered, and why each lost>

**Companion.** <link to the docs/ companion or the GitHub issue holding the full reasoning>
```

---

## 2026-12-26 The first release is for patients and visitors (#3)

**Decision.** The first release of the app serves patients and visitors to UAMS.

**Why.** They have the greatest need, and leaving staff out keeps staff-only places off the list.

**Rejected.** Staff and students first, and everyone at once: both bring in places the public cannot enter.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 iPhone and Android ship together (#3)

**Decision.** One Capacitor codebase is released on both platforms at the same time.

**Why.** The shell was proven on real phones of both kinds, so a second platform adds little work.

**Rejected.** One platform first, which leaves out part of the audience. The website only, which cannot scan a posted code inside the trip.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 The first area is the main Little Rock campus, outdoors (#3)

**Decision.** The first release covers outdoor routes and building entrances on the main Little Rock campus.

**Why.** Outdoor routes need only walkways and entrances, which can be collected now.

**Rejected.** A trial of one part of campus, which leaves most visitors without a route. Regional campuses, which each need their own data.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 The app has no sign-in (#3)

**Decision.** Nobody signs in.

**Why.** Nothing in the release needs an account, and having none simplifies privacy and store review.

**Rejected.** Optional sign-in for later staff extras, and required sign-in: neither serves a visitor.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 A trip starts from a list or a posted QR code (#3)

**Decision.** A visitor picks a starting place from a list or scans a posted code. The list always works.

**Why.** Neither way needs location access, and a code answers the question for someone who does not know the building.

**Rejected.** The list alone, which fails a visitor who is lost. Outdoor location as well, which asks for a permission and does not help indoors.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 Indoor routes follow the first release (#3)

**Decision.** Routes inside buildings come after the first release, one building at a time.

**Why.** They depend on floor plans, and the pilot of one building has not been done.

**Rejected.** One building in the first release, which would tie the release to that pilot. Leaving indoor routes out for good.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 The app is separate from UAMS Health for the trial (#3)

**Decision.** The app is published on its own.

**Why.** It can be tried without changing an app patients already rely on. Merging can be considered after the trial.

**Rejected.** A feature inside UAMS Health, which people already have but which has other owners.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 OpenStreetMap only checks the walkways (#3)

**Decision.** The web team draws the walkways, and OpenStreetMap is used only to check them. Entrance positions come from the UAMS campus drawing until the campus walk corrects them. No wider limit on using OpenStreetMap is decided here.

**Why.** A published database built from it has to be shared under its license. A check leaves UAMS data free of that duty.

**Rejected.** Using it as the starting data and accepting its terms. Not using it at all, which gives up a free check.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 Shuttles are stops and a link (#3)

**Decision.** The app lists shuttle stops and links to the shuttle tracker.

**Why.** Collected sources name two different tracking systems, so building on either one now is a risk.

**Rejected.** Live shuttle positions in the first release.

**Companion.** [#3](https://github.com/UAMS-Web/uams-wayfinding-app/issues/3)

## 2026-12-26 The app identifier is `edu.uams.wayfinding` (#4)

**Decision.** Both phone projects use `edu.uams.wayfinding`.

**Why.** It names UAMS and the app and nothing else. The stores do not allow it to change after the first submission.

**Rejected.** An identifier with the name of a vendor or a department, which can change while the app does not.

**Companion.** [#4](https://github.com/UAMS-Web/uams-wayfinding-app/issues/4)

## 2026-12-26 Placeholder icons until the artwork is approved (#4)

**Decision.** The icon and launch screen are plain placeholders with no UAMS logo.

**Why.** No one has yet been named to approve a UAMS app icon. The setup does not need to wait for that; store submission does.

**Rejected.** Using a logo from the website without approval.

**Companion.** [#13](https://github.com/UAMS-Web/uams-wayfinding-app/issues/13)

## 2026-12-26 Capacitor 8 and Node 22 (#4)

**Decision.** The app uses Capacitor 8.7.2, with every version in `package.json` exact. The oldest systems supported are iOS 15 and Android 7, with an Android web view of version 90 or later.

**Why.** Capacitor 9 needs Node 24, and the project's other tools and the shared engine run on Node 22.

**Rejected.** Capacitor 9 now, which would move every contributor to a newer Node for no feature the app uses.

**Companion.** [#4](https://github.com/UAMS-Web/uams-wayfinding-app/issues/4)
