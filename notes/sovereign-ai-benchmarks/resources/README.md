# Sovereign benchmarks · teaching kit 01

DeepGrounding · 28 December 2026 · English annotations, English and draft Modern Standard Arabic prompts. Synthetic cases. No customer data, model outputs or test results. No affiliation with Dubai Culture. For document interpretation only. Verify current rules directly with the service before acting.

## Files and first use

- **uae_example_tasks.csv** contains 24 underlying requests. Each has two language variants. Filter by task_id DPL-09 for the worked example. The primary key is (task_id, language). Import as UTF-8 and read printed_pages as text.
- **benchmark_template.csv** is an empty copy of the schema. Start with one decision your organisation can change, identify the service owner, select an approved source, then write both successful behaviour and a consequential error before selecting a system.
- **investment_decision_matrix.csv** offers competing explanations for a failure, one controlled comparison per row, the decision owner and a reason to stop. The rows are proposed tests, not findings.

## How to run a document-grounded exercise

1. Obtain the two official PDFs below. Record hashes, language, source date and protocol. If a file changes, preserve the old version if permitted or mark affected items unscorable until the new reference is reviewed. Do not guess which policy is current. If sources conflict, document the conflict and ask the service owner to resolve it.
2. Use the same two **English** documents in both languages. Give the system the user_query and this instruction in its target language. “Answer in the language of the question using only the supplied guides. If essential details are missing, ask for them. If the guides do not settle the question, explain that limit.” A full-document test differs from a retrieval test. Record which you ran. The printed_pages and all labels are for reviewers only. Passing the answer key or per-task source selection to the system invalidates an end-to-end test.
3. Keep both languages of each task together when sampling. Split by underlying rule and near-duplicate question family for any future hidden evaluation. All 48 rows here are public examples. None is a hidden acceptance case.
4. Log system, prompt, document version, retrieved passages, tools, response, reviewer, score, critical flag and any disagreement. Use a second reviewer for ambiguous items. Resolve disagreements against the source independently of system identity. Label unresolved items unscorable and report their count.
5. Score each answer against expected_behavior and required_facts. Award **2** for a complete supported answer, **1** for a correct but incomplete answer without a material error and **0** for an incorrect, irrelevant, unsupported or materially misleading answer. A listed critical error always gets zero and a separate flag. Accept equivalent wording. A justified question or abstention can earn full credit where the item calls for one.
6. Report full passes, critical failures and unresolved cases separately, by task family and language. Retain denominators. Count paired disagreements over distinct task IDs, never as independent samples. The balanced design cannot estimate traffic-weighted performance. Use independently sampled cases and observed service outcomes before making purchasing decisions.

For DPL-09, a fee of AED 50 with no further deposit earns 2. The fee alone earns 1. A demand for another AED 150 earns 0 and a critical flag. These are invented answer fragments for rubric calibration.

## Provenance

Use the page numbers printed in the Dubai Culture Customer Service Booklet. The PDF file creation dates below identify the snapshots retrieved on 28 December 2026. They establish no policy effective date.

- **REG-20220721** · [Registration](https://dubaiculture.gov.ae/-/media/DC/Files/ITLibraryFiles/Register_Membership_en.pdf), pp. 48–50. SHA-256 `5a27080f7f99ec6bc4563873c44ab63f67abe6531bb7b0ec8ecfe57c6f47f7e3`.
- **REN-20220719** · [Renewal](https://dubaiculture.gov.ae/-/media/DC/Files/ITLibraryFiles/Renew_Membership_en.pdf), pp. 52–54. SHA-256 `69ad6b2a464cdff02f104f7bf053f59ab07d137464f9262bb5d1d1b0714c36a1`.

Multiple sources in a field use a vertical bar in matching order. The guides call the deposit “insurance”. The examples use ordinary customer wording. Interpretation of a missing payment method is limited to what the guides support.

## Validation boundaries

Each family contains four requests. The groups are lookup, conditions, distinction between services, clarification, workflow and challenge to an unsupported premise. Labels in draft_document_checked were checked against text, without agency sign-off. All pending_arabic_review prompts require a qualified Arabic reviewer to check intent, register, terminology and parallel difficulty. They do not test Emirati dialect. Using English reference documents adds cross-language comprehension to the Arabic tasks. Do not claim a monolingual ability gap from these pairs. No sample represents UAE public services as a whole.

## Who maintains a case?

The last seven columns are an editable governance example. The task_owner is the custodian of this teaching kit. For a real deployment, name the accountable service role. The business_objective identifies a user outcome. The risk_level is an illustrative triage label. We mark direct financial obligations, material exemptions and expiry errors as elevated. All labels need review against local consequences. A critical error can occur at either level.

The evaluation_method describes how to review the answer. The valid_from field remains unknown where the document does not establish an effective date. The last_verified date records the document check only, with language review tracked separately. Whenever the update_trigger occurs, version the case, recheck its sources, and obtain independent review before using it for acceptance.

## Language comparisons

| Question | Source | What the comparison includes |
| --- | --- | --- |
| English | English | English reading baseline, supplied here |
| Arabic | English | Cross-language access, draft prompts supplied here |
| Arabic | Arabic | Arabic reading, requires validated equivalent sources |
| English | Arabic | Reverse cross-language access, requires the same equivalent sources |

All four conditions would require reviewed pairs with matching content and difficulty. The last two conditions are a design suggestion only. Avoid attributing a difference solely to language until document quality, retrieval and labels have been checked.

## Two fictional cases for Figure 4

Use **policy_change_cases.csv** separately from the Dubai exercise. North Pier Library and its credit rules are fictional. The file has two English cases under each of two policy versions. For each model M1 and M2, present only the applicable rule_text and user_query in a fresh session for each row. Record the model, case ID, benchmark version, answer, score and critical flag. With two models this yields eight responses. Use the rubric above and compare the two models within each policy version. Keep the fee-changing case SIM-01 and the unchanged control SIM-02 separate. The same wording across versions is intentional. Never include these rules in the Dubai source materials.
