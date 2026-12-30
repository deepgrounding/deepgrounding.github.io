#!/usr/bin/env python3
"""Recompute the paired GSM8K counts, offline, from the two CSVs in this
folder. No network, no model calls, no other inputs.

    python3 recompute.py

Scope: the 400-row paired GSM8K cohort in configuration_summary.csv and the
52 unextractable cases in case_comparison.csv. That covers the cohort totals,
the gains and losses, the loss breakdown, the four recovery routes and their
overlap, and the supplementary source-gold rescore.

Out of scope, because these two CSVs do not carry the rows: the 40 probe
fidelity controls and the CommonsenseQA counterexample. Both are reported in
the essay and in README.md, and both have to be recomputed from the source
trajectory files linked in README.md.

Exit code 0 means every count inside that scope was reproduced.
"""

import csv
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(name):
    with (HERE / name).open(encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def main():
    cases = read("case_comparison.csv")
    paired = read("configuration_summary.csv")
    ok = True

    def check(label, got, want):
        nonlocal ok
        mark = "ok " if got == want else "BAD"
        if got != want:
            ok = False
        print("{} {:38s} {:>4} (expected {})".format(mark, label, got, want))

    # --- the paired cohort
    check("paired rows", len(paired), 400)
    check("task IDs unique", len(set(r["task_id"] for r in paired)), 400)
    # 397 agree. On 3 the earlier run stored only the digits before the
    # thousands separator. See README.md.
    check(
        "golds identical across configurations",
        sum(int(r["gold_identical_across_configurations"]) for r in paired),
        397,
    )

    for cfg, want in (
        ("early", dict(missing=52, before=332, after=305, gains=12, losses=39)),
        ("adjusted", dict(missing=12, before=361, after=365, gains=5, losses=1)),
    ):
        check(
            cfg + ": initial answer not extractable",
            sum(1 for r in paired if r[cfg + "_initial_extractable"] == "0"),
            want["missing"],
        )
        check(
            cfg + ": initial correct",
            sum(int(r[cfg + "_initial_correct"]) for r in paired),
            want["before"],
        )
        check(
            cfg + ": final correct",
            sum(int(r[cfg + "_final_correct"]) for r in paired),
            want["after"],
        )
        check(
            cfg + ": gains",
            sum(1 for r in paired if r[cfg + "_outcome"] == "gain"),
            want["gains"],
        )
        check(
            cfg + ": losses",
            sum(1 for r in paired if r[cfg + "_outcome"] == "loss"),
            want["losses"],
        )

    # --- what the 39 early losses actually look like
    early_losses = [r for r in paired if r["early_outcome"] == "loss"]
    check("early losses", len(early_losses), 39)
    check(
        "losses: second answer not extractable",
        sum(1 for r in early_losses if r["early_final_extractable"] == "0"),
        36,
    )
    check(
        "losses: second answer extracted, wrong",
        sum(
            1
            for r in early_losses
            if r["early_final_extractable"] == "1" and r["early_final_correct"] == "0"
        ),
        3,
    )

    # --- supplementary rescore: the current run's source labels, thousands
    # separators removed on both sides. Reported beside the historical grades
    # above, not as a correction of them.
    for cfg, want in (("early", (334, 306)), ("adjusted", (364, 368))):
        check(
            cfg + ": initial correct, source gold",
            sum(int(r[cfg + "_initial_correct_source_gold"]) for r in paired),
            want[0],
        )
        check(
            cfg + ": final correct, source gold",
            sum(int(r[cfg + "_final_correct_source_gold"]) for r in paired),
            want[1],
        )

    # --- the 52 cases
    check("review only initially unparsed (replay)",
          sum(int(r["early_initial_correct"] if int(r["early_initial_extractable"])
                  else r["early_final_correct"]) for r in paired), 342)
    check("cases", len(cases), 52)
    check(
        "common to both configurations",
        len(
            set(r["task_id"] for r in cases)
            & set(r["task_id"] for r in paired if r["adjusted_initial_extractable"] == "0")
        ),
        9,
    )
    check("default score", sum(int(r["default_correct"]) for r in cases), 0)
    check("last number correct", sum(int(r["last_number_correct"]) for r in cases), 10)
    check("full revision correct", sum(int(r["revision_correct"]) for r in cases), 10)
    check(
        "revision still unparsed",
        sum(1 for r in cases if r["revision_status"] == "unparsed"),
        41,
    )
    check(
        "revision parsed but wrong",
        sum(1 for r in cases if r["revision_status"] == "wrong"),
        1,
    )
    check(
        "short continuation, probe parser",
        sum(int(r["short_continuation_correct"]) for r in cases),
        33,
    )
    check(
        "short continuation, strict parser",
        sum(int(r["strict_short_continuation_correct"]) for r in cases),
        31,
    )
    for klass, want in (
        ("last_and_revision", 4),
        ("last_only", 6),
        ("revision_only", 6),
        ("neither", 36),
    ):
        check("overlap: " + klass, sum(1 for r in cases if r["recovery_class"] == klass), want)

    print(
        "\n"
        + (
            "every count in scope reproduced (paired GSM8K cohort and the 52 "
            "cases; probe controls and CommonsenseQA are not in these CSVs)"
            if ok
            else "MISMATCH -- see BAD rows above"
        )
    )
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
