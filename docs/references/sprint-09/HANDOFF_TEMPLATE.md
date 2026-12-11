# Research handoff

Copy this file into the Living Terrain Research Institute. Fill it there. A real packet stays in that workspace. This blank, and synthetic examples, are the only copies that belong in the repository.

The submission id never changes. A revision adds a block. It does not rewrite an earlier decision.

```text
Submission id:
Current revision:
Revision date:
Status of this revision:   draft | in-review | withheld | approved | declined
```

## Revision history

Append a row. Leave earlier rows as they were.

```text
| Revision | Date | What changed | Decision | Exact wording approved | Decided by |
| 1 |  |  |  |  |  |
```

## Origin

The program is a filing label in the Research Institute. It is not a Territory or a Thread.

```text
Research program:
Question:

Workspace record:
  Dossier, Charter, Register, or Briefing — name and date only.
  Do not paste the private text.
```

## Claims

Repeat this block for each claim. One epistemic classification per claim.

```text
Claim id:
Epistemic classification:
  observation | established evidence | interpretation | hypothesis | personal reflection

Statement:

Scope:
  What the claim covers, and the case or text it is limited to.

Limitations:

Contradictions:
  Other claim ids, including a claim in another instrument.
  Name that instrument. Do not restate its evidence in this instrument's language.

Competing explanations:

Evidence assessment:
  How strong the cited material is for this statement, and what a reader still cannot conclude.

Proposed public wording:
  The exact sentence that could be published. Leave blank for a personal reflection
  or when this revision is withheld.
```

A personal reflection records that a line exists and was withheld. The line itself is not written here.

### Sources

One row per source that this claim actually uses.

```text
| Source id | Citation | Locator | Provenance | Supports | Does not support |
|  |  |  | primary | secondary | personal |  |  |
```

Provenance `personal` means the source stays in the Research Institute. Describe it only as "personal, withheld."

## Destination

One destination for this revision. Living Body is not available.

```text
Destination:
  Observatory journal | The Text | Celestial Terrain | Evolutionary Spiral |
  Atlas | Shelves or Writing | none

That destination's own evidence word:
  The Text category, celestial kind, or Spiral kind. Leave blank if the destination is none.

Existing identifiers:
  Canonical object id, Thread id, Territory id, instrument claim id, essay slug,
  or Text passage slug. Only ids that already exist. Write "none" when there are none.
```

## Canonical relationship

Wording and a canonical bond are separate approvals. Approving a sentence does not create a bond.

```text
Requires separate approval:   yes | no

Proposed bond, if yes:
  From:
  Relation type:   RELATES_TO | SOURCED_FROM | EVIDENCE_FOR | QUESTIONS | HAS_CHAMBER | APPEARS_IN | SUPERSEDES
  To:
  Rationale:

Bond decision:   not requested | pending | approved | declined
```

`pending` and `declined` leave `CANONICAL_RELATIONS` untouched.

## Editorial decision

This block belongs to the current revision. When the understanding changes, start a new revision and keep this block in the history.

```text
Decision:          draft | in-review | withheld | approved | declined
Exact wording approved:
  Copy the approved sentence, or write "none".
Approved claim ids:
Decided by:
Date:
Notes for the next revision:
```
