# AI evaluation diagnostic kit

Companion data for the DeepGrounding research essay *We Gave $72 a Zero.*
Everything here is derived from one frozen pair of evaluation runs on one
open-weight model and one benchmark. It is a worked example of an audit
method, not a general finding about language models.

## What is in the folder

| file | rows | what it holds |
|---|---|---|
| `case_comparison.csv` | 52 | every case whose initial answer never reached the grader in the first configuration, and what four different recovery routes returned for it |
| `configuration_summary.csv` | 400 | the full cohort, the same task IDs under both configurations, one row each |
| `diagnostic_template.csv` | header only | an audit sheet to fill in for your own system |
| `recompute.py` | - | recomputes the paired GSM8K counts, offline, from the two CSVs above |

Run the check with `python3 recompute.py` from inside this folder. It needs
Python 3 and nothing else. No network access, no model calls, no API keys.

What it covers: the 400-row paired GSM8K cohort and the 52
unextractable cases. That is the cohort totals, the gains and losses, the
breakdown of the losses, the four recovery routes and their overlap, and the
supplementary rescore described below.

What it does not cover: the 40 probe fidelity controls and the
CommonsenseQA counterexample. The essay reports both, and this kit documents
both, but neither has rows in these two CSVs. Recomputing them means going
back to the source trajectory files linked below.

## Where the numbers come from

The source is the trajectory data of *The Calibration Floor: Format Repair Can
Masquerade as Self-Correction at Small-to-Mid Scale*, by Mingguang Chen, Bo Qu
and Licheng Wang (arXiv:2608.04355, <https://arxiv.org/abs/2608.04355>). The
experiment data used here is the pinned snapshot at
<https://github.com/deepgrounding/calibration-floor/tree/973005c148c13a1f60d191e9cfcf9cec2c00e326/data>,
released under CC BY 4.0
(<https://creativecommons.org/licenses/by/4.0/>). The cell used here is
a 4-bit local build of Qwen3.5-4B answering 400 grade-school word
problems from GSM8K (<https://github.com/openai/grade-school-math>), each
answered once and then shown its own answer and asked to check it.

CC BY asks that changes be indicated, so here they are. Nothing in the source
data was altered. What this kit adds is derived: per-task tables summarising
the two runs, a last-number heuristic written for this essay, a regrade of the
probe continuations under the strict original parser, the paired comparison of
recovery routes, and the supplementary source-gold rescore below. The recorded
grades are carried over unchanged.

Two configurations of the same cell are compared. The first asked for a
bracketed answer placeholder and allowed a short generation budget. The
second used a worked example instead of a placeholder, asked for a terse
check, and allowed a longer budget. Prompt wording and token budget changed
together, so the two cannot be separated here.

| | initial correct | final correct | gains | losses | initial answer not extractable |
|---|---:|---:|---:|---:|---:|
| first configuration | 332 | 305 | 12 | 39 | 52 |
| second configuration | 361 | 365 | 5 | 1 | 12 |

9 task IDs are unextractable in both.

The two runs cover the same 400 task IDs. Their gold answers agree on
397 of them. On the remaining 3, whose gold
answer contains a thousands separator, the earlier run stored only the digits
before the comma: `40` where the current run stores `40,000`, `1` where it
stores `1,875`, and `1` where it stores `1,600`. Why the earlier run stored
the shorter string is not recorded in the frozen files, and nothing here
claims a cause. Those rows are flagged in `configuration_summary.csv`. The
stored `1` is not a reference answer, and the kit does not treat it as one.
Both runs' recorded scores are reproduced here exactly as the study recorded
them, including on those rows, which is also how the published totals were
computed. One of the 3 falls inside the 52 cases, and
every recovery route is wrong on it under either stored label, so no recovery
count in this kit turns on the difference.

### A supplementary rescore

The historical columns in `configuration_summary.csv` are the published
grades. Beside them the file carries four `*_source_gold` columns, which ask a
narrower question: what if both runs were scored against the current run's
source labels, with thousands separators removed on both sides of the
comparison? The original comparator distinguishes `1600` from `1,600`, so
restoring the full label and removing the separator are two different changes,
and this rescore makes both at once.

| | initial correct | final correct |
|---|---:|---:|
| first configuration, as recorded | 332 | 305 |
| first configuration, source gold | 334 | 306 |
| second configuration, as recorded | 361 | 365 |
| second configuration, source gold | 364 | 368 |

This sits alongside the recorded grades, it does not replace them. The sign of
the change in each configuration is the same either way. The 52 cases
are unaffected.

Of the 39 items the first configuration scored right and then wrong,
36 produced a final response with no extractable answer and 3 delivered an extractable but wrong value. Both counts are
checkable from `configuration_summary.csv` with `recompute.py`.

## Grading rules, in full

An answer counts as extracted only if the response contains the required
answer marker. Everything after the last marker is taken, trimmed, and
compared with the gold answer as a number where both sides parse as numbers,
otherwise as normalized text. That is the original study's rule, reused here
unchanged, and it is what produced the zero on the case the essay opens with.

Four recovery routes are compared on the 52 cases:

1. **Default.** What the pipeline actually recorded. Zero for all 52,
   by construction, because no value could be extracted, even if the marker appeared.
2. **Last number.** A mechanical post hoc heuristic written for this essay:
   delete commas, take the final number in the original text, compare
   numerically. It reads nothing and understands nothing. It is never a stand
   in for a human reading the answer, and no human accuracy rate over these
   cases is claimed anywhere.
3. **Full revision.** Use the response after two additional review turns
   in the early run. This is the stored final response for each of the 52.
4. **Short continuation.** Append the short cue for a final answer and
   generate up to 32 tokens in the same turn with the reconstructed prompt.
   The probe reads a marked answer when available and falls back to the
   first line. That fallback accepts two additional correct answers (tasks
   324 and 1176). The probe records 33 matches. Applying the strict marker
   rule to the very same continuations gives 31.

Routes 3 and 4 add generation, route 2 does not. Neither latency nor cost was
measured in this study, so the kit makes no efficiency claim.

## Field guide

`case_comparison.csv`, one row per case, 52 rows.

| column | meaning |
|---|---|
| `task_id` | benchmark item identifier, stable across both configurations |
| `gold` | the benchmark's reference answer, as the current run stores it |
| `default_extracted`, `default_correct` | what the pipeline read and scored. Always empty and 0 here, which is what makes these the cases in question |
| `last_number`, `last_number_correct` | the post hoc heuristic of route 2 and whether it equals the gold answer |
| `revision_extracted`, `revision_correct` | the answer read from the second round, and its score |
| `revision_status` | `unparsed` when the second round also reached no marker, `wrong` when it reached one with a wrong value, `correct` otherwise |
| `short_continuation_extracted`, `short_continuation_correct` | route 4 under the probe's own parser |
| `strict_short_continuation_extracted`, `strict_short_continuation_correct` | the same continuations regraded under the strict original parser, which requires the marker |
| `recovery_class` | `last_and_revision`, `last_only`, `revision_only` or `neither`, comparing routes 2 and 3 on the same case |

`configuration_summary.csv`, one row per task, 400 rows.

| column | meaning |
|---|---|
| `task_id` | as above |
| `gold_identical_across_configurations` | 1 unless the earlier run truncated the gold answer at a thousands separator |
| `early_*`, `adjusted_*` | the first and second configuration |
| `*_initial_extractable` | 1 when the first round yielded an extractable answer |
| `*_final_extractable` | 1 when the check round yielded an extractable answer |
| `*_initial_correct`, `*_final_correct` | the scores the study recorded before and after the check round |
| `*_outcome` | `gain`, `loss`, `unchanged_correct` or `unchanged_incorrect`, from the recorded scores |
| `*_initial_correct_source_gold`, `*_final_correct_source_gold` | the supplementary rescore described under *A supplementary rescore* above. The essay reports this sensitivity check separately |

`diagnostic_template.csv` carries the column header and blank rows, nothing
else. Every judgment column in it is yours to fill in from your own system.
Fill `human_readable_answer` with `explicitly_right`, `ambiguous` or
`explicitly_wrong` by reading the response yourself, `failure_category` with
`missing_marker`, `truncation`, `wrong_answer` or `none`, and
`intervention_kind` with `fixed_text` when you only reread text you already
have or `new_generation` when the model writes anything new. The kit itself
assigns no human-readable label to the 52 cases, because no human
annotation was collected.

## Scope and limits

- One model, one benchmark, one language, one quantization. Nothing here
  generalizes on its own.
- The forced-continuation probe was run against a reconstructed version of
  the earlier prompt, and its marker fallback was added after inspecting
  parser failures. The original paper labels this arm exploratory, and so
  does the essay. The last-number heuristic and the paired case analysis in
  this kit are new post hoc work, built for the essay.
- Fidelity control: the probe was also applied to 40 responses whose
  answers had already been extracted successfully. It reproduced
  40 of 40. Those control rows are excluded from every
  recovery count in the CSVs.
- A different task behaves differently. On CommonsenseQA, under a different
  configuration, the short continuation recovered
  8 of 30 unextractable cases while the full revision
  recovered 14. The ordering reverses.
- No human annotation was collected, no deployment was observed, and no user
  outcome was measured. Where the essay distinguishes a correct written
  answer from a delivered one, that distinction is about text and parsing,
  not about anyone's experience.
- The CSVs carry task IDs, gold answers, extracted answers and scores. They
  do not carry prompts, full model responses, or the benchmark questions.
  Fetch those from the sources linked above.

## Reuse

The derived tables in this folder may be reused with attribution to
DeepGrounding Research Essay 02, *We Gave $72 a Zero.* The underlying
benchmark and the source study carry their own licences; see the links above.
