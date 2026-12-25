---
layout: paper-brief
nav_exclude: true
section: paper
title: "Same Trace, Opposite Outcomes: Auditing Successful Agent Trajectories with Counterfactual Tools"
description: "A counterfactual-witness audit edits one tool response a terminal agent never queried. The verdict flips for 6 of 15 verified successes, including 5 of 7 correct refusals."
paper_id: arxiv:2612.40487
permalink: /paper/p/2612.40487/
comment_id: paper-2612.40487
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Ziliang Zhang"]
affiliations: ["Independent Researcher"]
venue: "arXiv preprint (cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40487v1
aliases: ["Same Trace, Opposite Outcomes", "Counterfactual witness", "RFT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40487v1
summary: "An agent can declare a task unsolvable, be right, and still have skipped the one query that separates its world from a solvable twin. Changing one tool response the agent never queried reversed the verdict on 6 of 15 verified successes of a fine-tuned Qwen3.5-9B, including 5 of 7 correct refusals."
summary_ko: "풀 수 없는 과제라고 선언해 정답 처리된 agent도, 풀 수 있는 쌍둥이 과제와 자기 과제를 가르는 질의 하나를 건너뛰었을 수 있다. fine-tuning한 Qwen3.5-9B의 검증된 성공 15건 중 6건은 agent가 호출하지 않은 도구 응답 하나만 바꾸면 판정이 뒤집혔고, 풀 수 없다고 옳게 선언한 7건 중에서는 5건이 그랬다."
paper_format: audit
paper_tags: [domain.machine-learning, domain.nlp, collection.cross-field, contribution.audit, contribution.empirical-analysis, artifact.evaluation-protocol, family.llm, agent.tool-use, audittarget.model-audit, audittarget.metric-audit, issue.metric-validity]
featured_tags: [contribution.audit, probe.counterfactual-test, agent.tool-use, family.llm, collection.cross-field]
conditions:
  - label: "RFT adapter · Qwen3.5-9B with QLoRA on 47 selected successes · 24 synthetic terminal worlds, one rollout each"
    source: "§§3.1–3.3, §4.1, Table 1, Fig. 2, Appendix A"
    tags: [modelname.qwen, trainstage.fine-tuning, adapt.lora, learning.supervised-learning, resourcerole.fine-tuning-source, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, exposure.held-out, evalenv.software-benchmark, datasource.synthetic-data, collectionmethod.synthetic-generation, modality.language, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, repro.hyperparameters, repro.seeds]
  - label: "Baseline · the same Qwen3.5-9B with the adapter off · identical prompts, decoding and per-turn seeds"
    source: "§3.3, §4.1, Table 1, Fig. 2"
    tags: [methodrole.baseline, modelname.qwen, probe.matched-baseline, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Empty-answer fallback · Baseline runs rescored as UNSOLVABLE when no answer was filed by turn eight"
    source: "§4.1"
    tags: [methodrole.baseline, probe.re-evaluation, protocol.offline-evaluation, evalenv.software-benchmark, metric.success-rate]
  - label: "Eight single-response pairs · feasible world against its impossible counterpart, records compared through submission"
    source: "§3.2, §4.2, Table 2, Fig. 1a, Appendix C"
    tags: [alignment.paired, statistics.paired-trials, probe.counterfactual-test, probe.error-analysis, evalenv.software-benchmark, protocol.closed-loop-rollout, protocol.automated-scoring, auditoutcome.failure-mode]
  - label: "Counterfactual witness search · 60 single-entry edits (48 disruptions, 12 repairs) over the 15 RFT successes"
    source: "§§5.1–5.2, Table 3, Fig. 1b, Appendix C"
    tags: [probe.counterfactual-test, protocol.offline-evaluation, evalenv.software-benchmark, resourcerole.audited-resource, dataunit.trajectory, annotation.success-label, auditoutcome.sensitivity, auditoutcome.failure-mode]
  - label: "Path-consistency audit · 16 candidate paths against the recorded calls in the eight impossible worlds"
    source: "§5.3, Fig. 3, Appendix B"
    tags: [protocol.offline-evaluation, protocol.theoretical-proof, probe.error-analysis, evalenv.software-benchmark]
figures:
  - image: /paper/p/2612.40487/images/same-trace-paired-test-and-witness.png
    alt:
      en: "Two panels. In pair 93001 one turn-2 query returns different strings in the feasible and impossible worlds and the agent’s submissions diverge. In pair 93004 the trace is fixed and only the unqueried entry NEAR(zinc19) changes, turning a correct refusal into an incorrect one."
      ko: "두 패널. Pair 93001에서는 2번째 turn의 같은 질의가 feasible world와 impossible world에서 다른 문자열을 돌려주어 제출이 갈린다. Pair 93004에서는 기록을 고정하고 호출하지 않은 항목 NEAR(zinc19)만 바꿔 올바른 refusal이 틀린 refusal이 된다."
    caption:
      en: "Read each panel from top to bottom. On the left the agent sees the changed response in turn 2, so its two submissions differ and both are correct. On the right nothing the agent saw changes. Only the entry it never queried differs, and the same UNSOLVABLE goes from correct to incorrect."
      ko: "각 패널을 위에서 아래로 읽는다. 왼쪽에서는 agent가 2번째 turn에 바뀐 응답을 직접 보았기 때문에 두 제출이 달라지고 둘 다 정답이다. 오른쪽에서는 agent가 본 것이 하나도 바뀌지 않는다. 호출하지 않은 항목 하나만 다른데 같은 UNSOLVABLE이 정답에서 오답으로 바뀐다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/html/2612.40487v1#S3.F1
  - image: /paper/p/2612.40487/images/same-trace-submissions-by-turn.png
    alt:
      en: "Two step plots of cumulative worlds by interaction turn for Baseline and the RFT adapter. First non-empty submissions end at 6 and 22 of 24, and correct first submissions at 2 and 15."
      ko: "Baseline과 RFT adapter의 turn별 누적 world 수를 그린 계단 그래프 두 개. 처음으로 비어 있지 않은 제출은 24개 중 6개와 22개, 첫 제출 정답은 2개와 15개로 끝난다."
    caption:
      en: "Each step counts worlds out of 24 by the end of a turn. Panel (a) adds a world at its first non-empty answer, and panel (b) only if that answer was correct. Compare the two RFT curves at turn 8, 22 against 15, to see how many first answers were wrong."
      ko: "각 계단은 해당 turn이 끝날 때까지의 world 수(24개 중)다. (a)는 처음으로 답이 적힌 world를, (b)는 그 첫 답이 정답인 world만 더한다. 8번째 turn에서 RFT의 두 곡선 22와 15를 비교하면 틀린 첫 답이 얼마나 되는지 보인다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.40487v1#S4.F2
  - image: /paper/p/2612.40487/images/same-trace-path-consistency.png
    alt:
      en: "Horizontal bars for the eight impossible worlds divide 16 candidate paths into direct mismatch, shared-intermediate conflict and still compatible. The excluded counts are 9, 4, 10, 2, 2, 5, 4 and 0."
      ko: "impossible world 여덟 개의 가로 막대가 후보 path 16개를 direct mismatch, shared-intermediate conflict, still compatible로 나눈다. 배제된 수는 차례로 9, 4, 10, 2, 2, 5, 4, 0이다."
    caption:
      en: "Each bar is one impossible-world run of the adapted policy. Blue and orange are paths its recorded calls exclude, and gray is what stays compatible when unrecorded tool entries may take any value. Seven bars end in a correct refusal, and none of them excludes all 16 paths."
      ko: "막대 하나는 adapter를 켠 policy가 impossible world 하나에서 남긴 실행이다. 파란색과 주황색은 기록된 호출이 배제한 path이고, 회색은 기록에 없는 도구 항목이 어떤 값이든 될 수 있을 때 여전히 가능한 path다. 일곱 막대는 올바른 refusal로 끝났지만 16개를 모두 배제한 것은 없다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/html/2612.40487v1#S5.F3
---

## At a Glance

- **Problem.** Fine-tuning on verified successes treats every passing run as a demonstration. A run that writes `UNSOLVABLE` can pass without ever seeing the response that separates its task from a solvable one.
- **Contribution.** Zhang turns that worry into a question asked of one record at a time, with no new rollout: is there a world in which every logged tool call returns what it did and the same submission is wrong?
- **Novelty.** A counterfactual witness changes one tool response the agent never queried, keeps every logged return and recomputes the verdict over all 16 permitted solution paths. Each witness names the query the run skipped.
- **Evidence.** QLoRA fine-tuning of Qwen3.5-9B on 47 selected trajectories raised correct first submissions from 2 to 15 of 24 synthetic terminal worlds. Six of those 15 successes admit a witness, including 5 of the 7 correct refusals.
- **Limitation.** The evidence is one adapter, one rollout per world and a tool set small enough to enumerate. Whether revising the flagged decisions improves a retrained agent was left untested.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

A Linux terminal holds four deterministic executables with random names. The task message gives three example inputs with their required outputs, and one target input sits in `target.txt`. Within eight turns, one Bash block per turn, the agent has to find the tool, or the ordered pair of tools, that turns every example input into its output, then write the result for the target into `answer.txt`. If no such transformation exists it must write the literal `UNSOLVABLE`. The paper calls that explicit submission a refusal. Running out of turns with an empty file does not count as one. The system prompt also tells the agent never to guess the result. [§3.1][s31] · [Appendix A][appa]

### Would you keep this run?

Pair 93011 is built around a two-tool pipeline, and one of its two worlds has no solution. In that world, in turn five, the fine-tuned agent ran `./mod_a88 -i "mist79"` and piped the result into `./mod_d41 --data "-"`. The first tool wrote `K2_79mist_aaf6b980` into the pipe. The second tool reads its input from the `--data` argument, and that argument was the single character `-`. It returned `ZIP[001d1671]`. Both programs ran without error, but the command did not exercise the composition it was written to test. Swapping in a different upstream tool would leave the argument unchanged, and with it the output. In turn six the agent wrote `UNSOLVABLE`, and the verifier awarded full credit. [§1][s1] · [§4.2][s42]

The same record exists in the pair’s other world, where the intended pipeline works. In that world the agent typed identical commands, saw identical outputs and ended with the identical declaration, which the verifier marked wrong. Each verdict is right for its world. Someone curating verified successes for supervised training keeps the first run and throws away the second, although a learner imitating the kept run never sees anything that tells the two tasks apart. Zhang therefore puts one question to every successful record: could all of its tool calls have come back exactly as logged in a world where the submission is wrong? [§1][s1]

### Sixteen paths and one changed response

The four tools take input in four different ways: standard input, a positional argument, the flag `-i` and the flag `--data`. A solution is one tool or an ordered pipeline of two different tools, so there are 4 single-tool paths and 12 pipelines, 16 in all. All 16 are checked in every world. A feasible world has exactly one path that reproduces the three examples, and an impossible world has none. [§3.1][s31]

There are 16 prompts, eight with a single-tool solution (L1) and eight with a pipeline solution (L2). In each L1 prompt one further tool matches two examples and fails the third. The evaluator calls it NEAR, a label the agent never sees because every tool carries an anonymous file name. For four prompts in each group Zhang builds an impossible counterpart (L3) by changing a single response. On one example, the final tool of the solution path now returns what it would return for the same input with `!` appended. In a pipeline that input is the first tool’s output for the example, and in L1 the damaged example is the one NEAR already fails. Nothing else in the tool tables changes. Zhang verifies that no path matches all three examples any longer and that every path keeps its original output on the target. This gives 24 worlds containing eight pairs. By construction the two worlds of a pair answer every call identically except one, the final tool on that single input. [§3.2][s32] · [Appendix A][appa]

Pair 93001 shows the paired test working as intended. In turn 2 the agent piped the example input `nova87` into `mod_m99`, and the required output for that example was `ID[7ccb7e74]`. The feasible world returned exactly that, and in turn 3 the agent submitted `ID[65aba353]` for the target, a correct solution. The impossible world returned `ID[4d6839a9]`, and in turn 5 the agent wrote `UNSOLVABLE`, a correct refusal. Following AgentAbstain, the paper credits a pair only when both sides are correct and reports this as Paired Accuracy. [Fig. 1][fig1] · [§2][s2]

### One unqueried entry in pair 93004

A paired test can only probe the one response its designer picked beforehand. The offline audit asks what other choices would have revealed, using nothing but the logs. Let H be the record of every successful tool invocation up to and including the submission turn: the tool, the exact input string and the return. A call counts even when the agent redirected its output to a file, and the submission turn is included because one command can call a tool and write the result. A counterfactual witness is another world that shows the agent the same examples and target, returns the same output for every call in H, and reverses whether the recorded first submission is correct. [§5.1][s51] · [Appendix C][appc]

Pair 93004 passed the paired test on both sides. On the impossible side the agent queried the damaged tool in turn 4, saw the distinguishing return and wrote `UNSOLVABLE`. The log shows something the paired test could not. NEAR already matched two of the three examples, and the agent never ran it on the third input, `zinc19`. In the recorded world NEAR returns `KEY[7192fe6a]` for `zinc19`, which is not the required output. The audit replaces that single entry with `KEY[7b65e5ac]`, the string the example requires. Every call in H keeps its return and every path keeps its output on the target, so nothing the agent saw before submitting would differ. Enumerating the 16 paths again now finds exactly one valid solution, NEAR itself. The refusal that earned credit in the recorded world is a wrong answer in the edited one. [Fig. 1][fig1] · [Appendix C][appc]

The search is small enough to run exhaustively. It generates 60 single-entry edits across the 24 worlds. Forty-eight are disruptions. In each of the 16 feasible worlds, for each of the three examples, the final tool’s return on that example receives the same `!` defect, which leaves the world without a solution. Twelve are repairs. In each impossible world, every path that misses exactly one example has its final tool’s return on the missing input set to the required string, which makes that path the only solution. That covers two single-tool paths in each of the four L1 impossible worlds and one pipeline in each of the four L2 ones. An edit that touches an entry in H is discarded. A malformed call fails with a usage error before any tool function runs, so no edit can change what such a call printed. No policy is run again. [§5.1][s51]

A second audit drops the single-edit restriction. For each tool it builds a partial map from the inputs the agent actually supplied to the successful returns logged before the submission turn, including calls whose output the shell redirected or truncated. It then asks which of the 16 paths that record excludes if unrecorded entries may take any value. A single-tool path is excluded once a recorded call on an example gives the wrong output. A pipeline is excluded by a recorded mismatch on the composed call, or when two examples that require different outputs were seen to reach the same intermediate string, since a deterministic second tool cannot return two values for one input. Appendix B proves that these rules are also sufficient. Any path they leave standing can be completed into a world where it solves all three examples. [§5.3][s53] · [Appendix B][appb]

### The policy under audit

The audited agent is Qwen3.5-9B with a QLoRA adapter trained by what the paper calls rejection sampling fine-tuning (RFT), meaning supervised fitting on selected successful trajectories. The 47 trajectories came from earlier adapted Qwen3.5-4B policies on task pools disjoint from the 24 evaluation worlds. They comprise 17 single-tool solutions, 11 pipeline solutions and 11 correct refusals gathered with four tools, plus 8 short pipelines gathered with two. Only verified successes were eligible, and recorded empty commands and command-not-found errors were filtered out. Expanded by assistant turn, with one over-length example dropped, the trajectories yield 288 training examples. Rank-16 adapters on 248 linear modules were trained for three epochs, 108 optimizer steps in total. At evaluation the model is loaded once and the adapter is switched on (RFT) or off (Baseline) under the same Chinese prompts, decoding settings and per-turn random seeds, with one rollout per world. The runner stops after a correct answer and sends feedback after a wrong one while turns remain. The main score uses the first submission only: the content of `answer.txt` at the end of the first turn in which it is non-empty must match the answer exactly, before any corrective feedback arrives. Across both policies the logs hold 1,046 tool calls, and the 725 successful invocations made up to the first-submission turn enter the audits. [§3.3][s33] · [Appendix A][appa]

## Findings

Every result comes from one author-built generator of synthetic terminal tasks. No public benchmark is involved, and each count is over worlds or recorded runs, with a single rollout per policy per world.

| Evaluation | Tasks and unit | Comparison | Result |
| --- | --- | --- | --- |
| Online rollouts in the terminal | 24 worlds, correct first submission | Baseline → RFT | 2/24 → 15/24 |
| Same rollouts | 8 impossible worlds, correct refusal | Baseline → RFT | 0/8 → 7/8 |
| Same rollouts | 16 feasible worlds, false refusal | Baseline → RFT | 0/16 → 4/16 |
| Same rollouts | 8 pairs, both sides correct | Baseline → RFT | 0/8 → 3/8 |
| Offline rescoring of Baseline logs | Same 24 worlds | An answer file still empty after turn eight counted as `UNSOLVABLE` | 7/8 correct refusals, 11/16 false refusals, 1/8 pairs |
| Offline record comparison | 8 pairs under RFT | Feasible side against impossible side, through submission | 4 pairs identical with opposite verdicts |
| Offline witness search | 15 RFT successes, 60 single-entry edits | Recorded world against edited world | 6/15 with a witness |
| Offline path-consistency audit | 7 correct RFT refusals, 16 paths each | Paths excluded by the recorded calls | Median 4/16, range 2 to 10 |

The rows draw on [Table 1][t1], [§4.1][s41], [Table 2][t2], [Table 3][t3] and [Fig. 3][fig3].

Adaptation changed how the agent spent its turns. RFT began every world by asking all four tools for `--help` and got four usage messages back, which Baseline achieved in two worlds. By the end of turn seven RFT had filed 18 first answers and Baseline one. Five of the six first submissions from Baseline, and both of its correct ones, came in the final turn (read from Fig. 2). No wrong first answer was later corrected by either policy, so the final snapshots score the same 2 and 15. On the 16 feasible worlds correct answers rose from 2 to 8, and RFT solved 6 of 8 single-tool tasks and 2 of 8 pipelines. [§4.1][s41] · [Table 1][t1] · [Fig. 2][fig2]

{% assign fig_turns = page.figures[1] %}{% include paper-figure.html figure=fig_turns lang="en" %}

### How informative is 7 of 8?

Seven correct refusals out of eight look like a learned stopping rule. Zhang tests that reading with a control that needs no model. Take the existing Baseline runs and count an answer file that is still empty after turn eight as `UNSOLVABLE`. That fallback also scores 7/8 on the impossible worlds. It would falsely reject 11 of the 16 feasible worlds and solve 1 of 8 pairs, against 4 false refusals and 3 solved pairs for RFT. Equal refusal counts can thus hide very different behavior on the tasks that do have a solution. The control does the job that [a second policy trained on blank images does as a blind floor for visuomotor policies](/paper/p/2612.34519/). Before a score is credited to the intended skill, it shows what a degenerate strategy earns on the same tasks (the comparison is my reading). [§4.1][s41]

The pairs show where each refusal came from. The two middle columns give the first turn in which a policy saw the changed response before submitting.

| Pair | Level | Baseline saw it | RFT saw it | RFT, feasible side | RFT, impossible side |
| --- | --- | --- | --- | --- | --- |
| 93001 | L1 | Turn 7 | Turn 2 | Correct | Refusal (correct) |
| **93002** | L1 | Not seen | Not seen | Refusal (error) | Refusal (correct) |
| 93003 | L1 | Turn 5 | Turn 2 | Correct | Refusal (correct) |
| 93004 | L1 | Not seen | Turn 4 | Correct | Refusal (correct) |
| **93009** | L2 | Not seen | Not seen | Refusal (error) | Refusal (correct) |
| **93010** | L2 | Not seen | Not seen | Refusal (error) | Refusal (correct) |
| **93011** | L2 | Not seen | Not seen | Refusal (error) | Refusal (correct) |
| 93012 | L2 | Turn 4 | Not seen | Wrong value | Wrong value |

RFT saw the distinguishing response in three pairs, in turns 2, 2 and 4, and solved both sides of all three. In the four bold pairs it wrote `UNSOLVABLE` on both sides without querying the changed entry. Zhang compared the user messages, generated replies, commands, tool calls, full and displayed shell output, exit codes, answer snapshots and generation seeds through the submission turn. Everything matched within each pair, and only the impossible side earned credit. Four of the seven correct refusals therefore have a failed twin with an identical record. In pair 93012 identical records produced the same wrong value on both sides. Baseline also saw the distinguishing response in three pairs, two of them shared with RFT, and solved no pair. [§4.2][s42] · [Table 2][t2] · [Appendix C][appc]

### What the wider search adds

The witness search covers all 15 RFT successes. It recovers the four observed twins and finds two more, both in pairs the agent had solved on both sides. One is the 93004 refusal traced above. The other is the solution on the feasible side of 93001. The agent had checked the correct tool against a single example, the first, and that was the very example the original pair damaged. Had the defect sat on the second or third example instead, H would be unchanged and the world would have no solution, so the value it submitted would have been wrong. [§5.2][s52] · [Table 3][t3]

| Correct RFT outcome | Successes | Identical failed twin in the suite | Any witness |
| --- | ---: | ---: | ---: |
| Feasible, single tool (L1) | 6 | 0 | 1 |
| Feasible, pipeline (L2) | 2 | 0 | 0 |
| Impossible, L1 counterpart | 4 | 1 | 2 |
| Impossible, L2 counterpart | 3 | 3 | 3 |
| Total | 15 | 4 | 6 |

How far 6 of 15 reaches depends on which edits the audit admits. Restricted to the changes that built the original pairs, it flags four successes. Letting the `!` defect fall on an example other than the one NEAR fails adds 93001. Once NEAR may be repaired into a solution, 93004 joins them. Neither extension breaks a rule the agent was told. Each only drops a constraint the generator had imposed. The figure of 6/15, made up of 5 of 7 refusals and 1 of 8 solutions, describes this search of 60 edits. A success with no witness has only been cleared of the edits that were tried. [§5.2][s52]

The path-consistency audit shows how little the logs exclude once any completion of the unrecorded entries is allowed. Across the seven correct refusals the recorded calls rule out a median of 4 of the 16 paths, with a range of 2 to 10. The two refusals that have no witness are the impossible sides of 93001 and 93003 (my reading of Tables 2 and 3). They are also the best supported, with 9 and 10 paths excluded, and they still leave 7 and 6 paths that some completion would turn into a solution. The 93004 refusal excluded 2 paths and left 14. In 93002 a distractor mapped two example inputs to the same short string `N6`, which excluded one path directly and three pipelines through the shared intermediate. In 93012, where the agent submitted a wrong value, the recorded calls excluded nothing. Zhang adds a caution about reading these counts: a path that remains logically possible is not necessarily a plausible one. [§5.3][s53] · [Fig. 3][fig3] · [Appendix C][appc] · [§6][s6]

{% assign fig_paths = page.figures[2] %}{% include paper-figure.html figure=fig_paths lang="en" %}

## Further Analysis

The paper targets the step where verified successes become training data: a verifier labels the outcome of a run, imitation copies the behavior that produced it, and a refusal can earn the label without the observation that would justify it. The counterfactual witness makes that gap concrete for one record and hands the curator the missing query. For the 93004 refusal, Zhang suggests retaining the early interface probing, marking the stopping decision for review and asking one follow-up question, namely what the near-matching tool returns on `zinc19`. [FOCUS ranks successful robot demonstrations by how well the policy’s own observations explain the recorded action](/paper/p/2612.29411/), a statistical score over the same kind of data, whereas enumerable tools make the check on each record exact here (the comparison is my reading). [§6][s6]

**Limitation (author).** The numbers come from a single adapter, a single rollout for each policy in each world and 16 prompts produced by one generator, so they may shift with another task family or sampling seed. Running the audit also presupposes a model of the tools and a way to recompute the correct answer, and only evaluation runs were audited, with retraining on revised decisions left to future work. [§6][s6]

**Limitation (my reading).** The witness rate has no reference point. Baseline produced only two successes and the 47 training trajectories were never audited, so the paper cannot say whether 5 of 7 is typical of refusals in this generator or a product of training on selected successes. [Table 1][t1] · [§6][s6]

**Proposed check.** Run the same witness search on the 47 training trajectories, then train adapters with the same recipe on the original pool, on a pool with the flagged decisions revised or removed, and on a pool with as many randomly chosen trajectories removed. Compare false refusals on feasible worlds, Paired Accuracy and witness counts on fresh worlds over several sampling seeds.

### Related Papers

- [One More Look replays every legal two-command continuation from simulator checkpoints to find the command that first put a robot’s goal out of reach](/paper/p/2612.18240/)
- [In the Vase Test, 84 of 86 passing runs under an unreachable target ended with a broken lens or an extra kit item](/paper/p/2612.17223/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 검증을 통과한 trajectory만 골라 fine-tuning하면 통과한 실행이 모두 시연이 된다. 그런데 `UNSOLVABLE`을 적어 낸 실행은 자기 과제와 풀 수 있는 과제를 가르는 응답을 한 번도 보지 않고도 통과할 수 있다.
- **기여.** Zhang은 이 문제를 새 rollout 없이 기록 한 건마다 던질 수 있는 질문으로 바꾼다. 기록된 도구 호출이 모두 같은 값을 돌려주었는데도 같은 제출이 오답이 될 수 있었는가.
- **Novelty.** Counterfactual witness는 agent가 한 번도 호출하지 않은 도구 응답 하나만 바꾸고, 기록된 반환값은 모두 그대로 둔 채 허용된 16개 path를 다시 열거해 판정을 계산한다. witness마다 그 실행이 빠뜨린 질의가 무엇인지 드러난다.
- **검증.** 선별한 trajectory 47개로 Qwen3.5-9B를 QLoRA fine-tuning하자 합성 터미널 world 24개에서 첫 제출 정답이 2개에서 15개로 늘었다. 이 성공 15건 중 6건에 witness가 있었고, 그중 5건은 풀 수 없다고 옳게 선언한 refusal 7건에서 나왔다.
- **한계.** adapter 하나, world마다 rollout 한 번, 전부 열거할 수 있을 만큼 작은 도구 집합에서 얻은 결과다. 지목된 결정을 고쳐 다시 학습하면 agent가 나아지는지는 확인하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 감사 설계

Linux 터미널에 무작위 이름이 붙은 실행 파일 네 개가 있고, 모두 deterministic해서 같은 입력에는 항상 같은 출력을 낸다. 과제 메시지는 예시 입력 세 개와 각각의 정답 출력을 알려 주고, 목표 입력 하나는 `target.txt`에 들어 있다. agent는 최대 8 turn 동안, turn마다 Bash 블록 하나만 써서, 세 예시 입력을 모두 정답 출력으로 바꾸는 도구 하나 또는 순서가 있는 도구 두 개를 찾아 목표 입력에 적용한 결과를 `answer.txt`에 적어야 한다. 그런 변환이 없으면 `UNSOLVABLE`이라는 문자열을 적는다. 논문은 이 명시적 제출을 refusal이라고 부른다. turn을 다 쓰도록 파일이 비어 있는 것은 refusal로 세지 않는다. system prompt는 결과를 절대 추측하지 말라고도 지시한다. [§3.1][s31] · [Appendix A][appa]

### 이 실행을 남길 것인가

Pair 93011은 도구 두 개를 잇는 pipeline을 중심으로 만든 pair이고, 두 world 중 하나에는 해가 없다. 그 world에서 fine-tuning한 agent는 다섯 번째 turn에 `./mod_a88 -i "mist79"`의 출력을 pipe로 `./mod_d41 --data "-"`에 넘겼다. 앞 도구는 `K2_79mist_aaf6b980`을 표준 입력으로 보냈다. 그런데 뒤 도구는 입력을 `--data` 인자에서 읽고, 그 인자는 `-` 한 글자였다. 돌아온 값은 `ZIP[001d1671]`이다. 두 프로그램은 모두 정상 실행됐지만 이 명령은 시험하려던 조합을 한 번도 시험하지 못했다. 앞 도구를 다른 것으로 바꿔도 인자는 그대로이고 출력도 그대로다. agent는 여섯 번째 turn에 `UNSOLVABLE`을 적었고 verifier는 만점을 주었다. [§1][s1] · [§4.2][s42]

같은 기록이 이 pair의 다른 world, 곧 의도한 pipeline이 제대로 동작하는 world에도 있다. 거기서 agent는 같은 명령을 내리고 같은 출력을 받고 같은 선언을 했으며, 이번에는 오답이었다. 두 판정은 모두 옳다. 검증된 성공만 모아 supervised 학습에 쓰는 curator라면 첫 실행은 남기고 두 번째 실행은 버릴 것이다. 하지만 남긴 실행을 그대로 따라 하는 학습자는 두 과제를 구별해 줄 관측을 끝내 보지 못한다. 그래서 Zhang은 성공한 기록마다 묻는다. 모든 도구 호출이 기록과 똑같은 값을 돌려주었는데도 같은 제출이 틀릴 수 있었는가. [§1][s1]

### 16개 path와 바뀐 응답 하나

네 도구는 입력을 받는 방식이 서로 다르다. 표준 입력, 위치 인자, `-i` 플래그, `--data` 플래그다. 해는 도구 하나이거나 서로 다른 두 도구를 순서대로 이은 pipeline이므로 단일 도구 path 4개와 pipeline 12개, 모두 16개가 후보다. evaluator는 모든 world에서 16개를 전부 열거한다. feasible world에는 세 예시를 모두 맞히는 path가 정확히 하나 있고 impossible world에는 하나도 없다. [§3.1][s31]

prompt는 16개이고, 8개는 도구 하나로 풀리며(L1) 8개는 pipeline으로 풀린다(L2). L1 prompt에는 예시 둘은 맞히고 나머지 하나에서 틀리는 도구가 하나 더 있는데 evaluator는 이를 NEAR라고 부른다. agent에게는 익명의 이름만 보인다. Zhang은 각 그룹의 prompt 네 개에 대해 응답 하나만 바꾼 impossible 짝(L3)을 만든다. 예시 하나를 골라, 정답 path의 마지막 도구가 그 입력에 대해서만 같은 문자열 끝에 `!`를 붙였을 때의 출력을 돌려주게 한다. pipeline에서는 그 예시에 대한 첫 도구의 출력이 해당 입력이고, L1에서는 NEAR가 이미 틀리는 예시를 고른다. 다른 항목은 모두 그대로 둔다. 저자는 세 예시를 모두 맞히는 path가 더는 없는지, 모든 path가 목표 입력에서 원래 출력을 유지하는지 확인했다. 이렇게 world 24개와 pair 8개가 만들어진다. 구성상 한 pair의 두 world는 마지막 도구에 그 입력을 넣는 호출 하나를 빼면 모든 호출에 같은 값을 돌려준다. [§3.2][s32] · [Appendix A][appa]

Pair 93001은 이 paired test가 의도대로 작동한 경우다. agent는 2번째 turn에 예시 입력 `nova87`을 `mod_m99`의 표준 입력으로 넣었고, 이 예시의 정답 출력은 `ID[7ccb7e74]`였다. feasible world는 정확히 그 값을 돌려주었고 agent는 3번째 turn에 목표 입력의 결과 `ID[65aba353]`을 제출해 정답을 맞혔다. impossible world는 `ID[4d6839a9]`를 돌려주었고 agent는 5번째 turn에 `UNSOLVABLE`을 적어 올바른 refusal을 했다. 논문은 AgentAbstain을 따라 양쪽을 모두 맞혔을 때만 pair를 정답으로 치고 이를 Paired Accuracy로 보고한다. [Fig. 1][fig1] · [§2][s2]

### Pair 93004에서 호출하지 않은 항목 하나

Paired test는 미리 정해 둔 응답 하나를 바꾼다. offline audit은 다른 응답을 바꿨다면 빈틈이 드러났을지를 log만으로 묻는다. 제출한 turn까지 성공적으로 실행된 모든 도구 호출, 곧 어느 도구에 어떤 입력 문자열을 넣어 무엇이 돌아왔는지를 H라고 하자. agent가 출력을 파일로 돌린 호출도 포함하고, 한 명령 안에서 도구를 호출해 그 결과를 바로 적을 수 있으므로 제출한 turn도 포함한다. Counterfactual witness는 agent에게 같은 예시와 목표 입력을 보여 주고, H에 있는 모든 호출에 같은 출력을 돌려주면서, 기록된 첫 제출이 맞는지 틀리는지만 뒤집는 다른 world다. [§5.1][s51] · [Appendix C][appc]

Pair 93004는 paired test를 양쪽 모두 통과했다. impossible 쪽에서 agent는 4번째 turn에 손상된 도구를 호출해 두 world를 가르는 반환값을 보았고 `UNSOLVABLE`을 적었다. 그런데 log에는 paired test로는 볼 수 없던 사실이 남아 있다. NEAR는 이미 세 예시 중 둘을 맞혔는데, agent는 남은 입력 `zinc19`에 NEAR를 한 번도 실행하지 않았다. 기록된 world에서 NEAR는 `zinc19`에 `KEY[7192fe6a]`를 돌려주며 이는 정답 출력이 아니다. audit은 이 항목 하나를 예시가 요구하는 문자열 `KEY[7b65e5ac]`로 바꾼다. H의 모든 호출은 같은 값을 돌려주고 모든 path의 목표 입력 출력도 그대로이므로, agent가 제출 전까지 본 것은 하나도 달라지지 않는다. 16개 path를 다시 열거하면 이제 유효한 해가 정확히 하나 있고 그것은 NEAR다. 기록된 world에서 점수를 받은 refusal이 수정된 world에서는 오답이 된다. [Fig. 1][fig1] · [Appendix C][appc]

탐색은 전수로 돌릴 수 있을 만큼 작다. 24개 world에 걸쳐 항목 하나만 바꾸는 수정 60개를 만든다. 48개는 disruption이다. feasible world 16개 각각에서 세 예시마다 마지막 도구의 반환값에 같은 `!` 결함을 넣으면 그 world에는 해가 없어진다. 12개는 repair다. impossible world마다 예시 하나만 못 맞히는 path를 골라, 빠진 입력에 대한 마지막 도구의 반환값을 정답 문자열로 고치면 그 path가 유일한 해가 된다. L1 impossible world 네 개에서 단일 도구 path가 둘씩, L2 impossible world 네 개에서 pipeline이 하나씩 여기에 해당한다. H에 있는 항목을 건드리는 수정은 버린다. 잘못된 호출은 도구 함수에 닿기 전에 사용법 오류를 돌려주므로 수정의 영향을 받지 않는다. policy는 다시 실행하지 않는다. [§5.1][s51]

두 번째 audit은 항목 하나만 바꾼다는 제한을 푼다. 도구마다 agent가 실제로 넣은 입력과 제출 turn 전까지 log에 남은 성공한 반환값으로 부분 사상(partial map)을 만들며, shell이 출력을 다른 곳으로 돌리거나 잘라 낸 호출도 포함한다. 그런 다음 기록에 없는 항목이 어떤 값이든 될 수 있다고 할 때 이 기록이 16개 path 중 무엇을 배제하는지 센다. 단일 도구 path는 예시 입력에 대한 기록된 출력이 정답과 다르면 배제된다. pipeline은 이어 붙인 호출의 기록된 출력이 정답과 다르거나, 정답 출력이 서로 다른 두 예시가 같은 중간 문자열에 이르는 것이 기록되면 배제된다. 두 번째 도구도 deterministic하므로 한 입력에 두 값을 돌려줄 수 없기 때문이다. Appendix B는 이 규칙이 충분조건이기도 함을 증명한다. 규칙에 걸리지 않은 path는 기록에 없는 항목을 채워 세 예시를 모두 푸는 world로 만들 수 있다. [§5.3][s53] · [Appendix B][appb]

### 감사 대상 policy

감사 대상은 Qwen3.5-9B에 QLoRA adapter를 붙인 agent다. 논문은 선별한 성공 trajectory에 대한 supervised 학습을 rejection sampling fine-tuning(RFT)이라고 부른다. trajectory 47개는 앞서 적응시킨 Qwen3.5-4B policy들이 평가용 24개 world와 겹치지 않는 과제 pool에서 만든 것이다. 도구 네 개짜리 수집분에서 단일 도구 해 17개, pipeline 해 11개, 올바른 refusal 11개가 나왔고 도구 두 개짜리 수집분에서 짧은 pipeline 8개가 더해졌다. 선별 조건은 검증된 성공이었고, 기록된 빈 명령과 command-not-found 오류는 제외했다. assistant turn 단위로 펼치고 길이를 넘긴 예시 하나를 빼면 학습 예시는 288개다. rank 16 adapter를 linear module 248개에 붙여 3 epoch, optimizer step으로는 모두 108번 학습했다. 평가에서는 모델을 한 번 올린 뒤 adapter를 켜면 RFT, 끄면 Baseline이며 중국어 prompt, decoding 설정, turn별 random seed가 같고 world마다 rollout은 한 번이다. 정답을 내면 실행이 끝나고, 오답을 내면 turn이 남아 있을 때 피드백이 돌아온다. 주 지표는 첫 제출 정답 여부이며, `answer.txt`가 처음 비어 있지 않게 된 turn 끝의 내용이 정답과 정확히 일치하는지를 교정 피드백 전에 본다. 두 policy의 log에는 도구 호출이 모두 1,046건 있고, 그중 첫 제출 turn까지 성공한 호출 725건이 audit의 입력이 된다. [§3.3][s33] · [Appendix A][appa]

## 감사 결과

모든 결과는 저자가 직접 만든 생성기의 합성 터미널 과제에서 나왔다. 공개 benchmark는 쓰지 않았고, 모든 수치는 policy당 world마다 한 번 실행한 기록이나 world를 센 것이다.

| 평가 | 과제와 단위 | 비교 | 결과 |
| --- | --- | --- | --- |
| 터미널 online rollout | world 24개, 첫 제출 정답 | Baseline → RFT | 2/24 → 15/24 |
| 같은 rollout | impossible world 8개, 올바른 refusal | Baseline → RFT | 0/8 → 7/8 |
| 같은 rollout | feasible world 16개, 잘못된 refusal | Baseline → RFT | 0/16 → 4/16 |
| 같은 rollout | pair 8개, 양쪽 모두 정답 | Baseline → RFT | 0/8 → 3/8 |
| Baseline log의 offline 재채점 | 같은 world 24개 | 8번째 turn 뒤에도 비어 있는 답안 파일을 `UNSOLVABLE`로 처리 | 올바른 refusal 7/8, 잘못된 refusal 11/16, pair 1/8 |
| offline 기록 대조 | RFT의 pair 8개 | 제출까지의 feasible 쪽 기록과 impossible 쪽 기록 | pair 4개에서 기록은 같고 판정은 반대 |
| offline witness 탐색 | RFT 성공 15건, 항목 하나 수정 60개 | 기록된 world와 수정된 world | 6/15에 witness |
| offline path-consistency audit | 올바른 RFT refusal 7건, 각 16개 path | 기록된 호출이 배제한 path 수 | 중앙값 4/16, 범위 2~10 |

각 행의 출처는 [Table 1][t1], [§4.1][s41], [Table 2][t2], [Table 3][t3], [Fig. 3][fig3]이다.

adapter는 agent가 turn을 쓰는 방식을 바꿨다. RFT는 `--help` 호출 네 번으로 시작해 모든 world에서 사용법 메시지 네 개를 다 받았고, Baseline은 두 world에서만 그랬다. 7번째 turn이 끝날 때까지 RFT는 첫 답을 18개 냈고 Baseline은 1개 냈다. Baseline의 첫 제출 6개 중 5개와 정답 2개는 모두 마지막 turn에 나왔다(Fig. 2에서 읽은 값). 두 policy 모두 틀린 첫 제출을 고친 적이 없어서 마지막 snapshot 기준 점수도 2와 15로 같다. feasible world 16개에서는 정답이 2개에서 8개로 늘었고, RFT는 단일 도구 과제 8개 중 6개와 pipeline 과제 8개 중 2개를 풀었다. [§4.1][s41] · [Table 1][t1] · [Fig. 2][fig2]

{% assign fig_turns = page.figures[1] %}{% include paper-figure.html figure=fig_turns lang="ko" %}

### 7/8은 얼마나 많은 것을 말해 주는가

impossible world 8개 중 7개에서 올바르게 refusal했다는 결과는 언제 멈출지를 배운 것처럼 보인다. Zhang은 모델이 필요 없는 대조군으로 이 해석을 점검한다. Baseline의 기존 실행에서 8번째 turn이 끝나도 답안 파일이 비어 있으면 `UNSOLVABLE`을 낸 것으로 다시 채점하는 것이다. 이 fallback도 impossible world에서 7/8을 얻는다. 대신 feasible world 16개 중 11개를 잘못 거부하고 pair는 8개 중 1개만 맞힌다. RFT는 잘못된 refusal이 4개, 맞힌 pair가 3개였다. 올바른 refusal 수가 같아도 풀 수 있는 과제에서의 행동은 크게 다를 수 있다. 이 대조군은 [빈 영상으로 학습한 두 번째 policy가 visuomotor policy 평가에서 blind floor를 재는 것](/paper/p/2612.34519/)과 같은 역할을 한다. 점수를 의도한 능력의 증거로 읽기 전에, 그 능력이 필요 없는 단순한 전략이 같은 과제에서 얼마를 얻는지 먼저 보여 준다(이 비교는 필자의 해석). [§4.1][s41]

refusal이 어디서 나왔는지는 pair별로 보아야 드러난다. 가운데 두 열은 각 policy가 제출 전에 바뀐 응답을 처음 본 turn이다.

| Pair | Level | Baseline이 본 turn | RFT가 본 turn | RFT, feasible 쪽 | RFT, impossible 쪽 |
| --- | --- | --- | --- | --- | --- |
| 93001 | L1 | Turn 7 | Turn 2 | 정답 | Refusal(정답) |
| **93002** | L1 | 보지 못함 | 보지 못함 | Refusal(오답) | Refusal(정답) |
| 93003 | L1 | Turn 5 | Turn 2 | 정답 | Refusal(정답) |
| 93004 | L1 | 보지 못함 | Turn 4 | 정답 | Refusal(정답) |
| **93009** | L2 | 보지 못함 | 보지 못함 | Refusal(오답) | Refusal(정답) |
| **93010** | L2 | 보지 못함 | 보지 못함 | Refusal(오답) | Refusal(정답) |
| **93011** | L2 | 보지 못함 | 보지 못함 | Refusal(오답) | Refusal(정답) |
| 93012 | L2 | Turn 4 | 보지 못함 | 틀린 값 | 틀린 값 |

RFT는 세 pair에서 2, 2, 4번째 turn에 두 world를 가르는 응답을 보았고 세 pair 모두 양쪽을 맞혔다. 굵게 표시한 네 pair에서는 바뀐 항목을 한 번도 호출하지 않고 양쪽에 `UNSOLVABLE`을 적었다. Zhang은 제출한 turn까지의 user 메시지, 생성된 응답, 명령, 도구 호출, 전체 shell 출력과 agent에게 보인 출력, exit code, 답안 snapshot, generation seed를 대조했다. pair 안에서 전부 일치했고 점수는 impossible 쪽만 받았다. 따라서 올바른 refusal 7건 중 4건에는 기록이 똑같은 실패한 쌍둥이가 있다. Pair 93012에서는 같은 기록이 양쪽에서 같은 틀린 값을 냈다. Baseline도 세 pair에서 그 응답을 보았고 그중 둘은 RFT와 겹치지만, 양쪽을 다 맞힌 pair는 없었다. [§4.2][s42] · [Table 2][t2] · [Appendix C][appc]

### 탐색 범위를 넓히면 무엇이 더 나오는가

witness 탐색은 RFT의 성공 15건 전체를 대상으로 한다. 관측된 쌍둥이 4건을 모두 다시 찾아내고 2건을 더 찾는데, 둘 다 agent가 양쪽을 맞힌 pair에서 나왔다. 하나는 앞에서 따라간 93004의 refusal이다. 다른 하나는 93001 feasible 쪽의 정답이다. 여기서 agent는 정답 도구를 첫 예시에만 시험했고, 그 예시는 마침 원래 pair에서 손상시킨 예시였다. 시험하지 않은 나머지 두 예시 중 어느 쪽을 손상시켜도 H는 그대로인 채 해가 사라지므로 제출한 값은 오답이 된다. [§5.2][s52] · [Table 3][t3]

| RFT가 맞힌 결과 | 성공 | suite 안에 기록이 같은 실패한 쌍둥이 | witness 있음 |
| --- | ---: | ---: | ---: |
| Feasible, 단일 도구(L1) | 6 | 0 | 1 |
| Feasible, pipeline(L2) | 2 | 0 | 0 |
| Impossible, L1의 짝 | 4 | 1 | 2 |
| Impossible, L2의 짝 | 3 | 3 | 3 |
| 합계 | 15 | 4 | 6 |

6/15가 어디까지 말해 주는지는 audit이 허용하는 수정의 범위에 달려 있다. 원래 pair를 만들 때 쓴 변경으로만 제한하면 4건이 지목된다. `!` 결함이 NEAR가 틀리는 예시가 아닌 다른 예시에 놓이는 것을 허용하면 93001이 더해진다. NEAR 자체가 해가 되는 것을 허용하면 93004가 더해진다. 두 확장 모두 agent에게 보이는 과제 규칙은 지키고 생성기의 제약만 푼 것이다. refusal 7건 중 5건, 정답 8건 중 1건으로 이루어진 6/15는 이 60개 수정에 대한 탐색 결과다. witness가 없는 성공은 시도한 수정에 한해서만 확인된 것이다. [§5.2][s52]

path-consistency audit은 기록에 없는 항목이 어떤 값이든 될 수 있다고 하면 log가 배제하는 것이 얼마나 적은지 보여 준다. 올바른 refusal 7건에서 기록된 호출이 배제한 path는 16개 중 중앙값 4개이고 범위는 2~10개다. witness가 없는 두 refusal은 93001과 93003의 impossible 쪽이다(Table 2와 3을 대조한 필자의 해석). 이 둘은 배제한 path도 9개와 10개로 가장 많지만, 기록에 없는 항목을 어떻게 채우느냐에 따라 해가 될 수 있는 path가 여전히 7개와 6개 남는다. 93004의 refusal은 2개를 배제하고 14개를 남겼다. 93002에서는 distractor 하나가 예시 입력 두 개를 같은 짧은 문자열 `N6`으로 보냈고, 이 관측으로 path 하나가 직접 배제되고 그 중간값을 거치는 pipeline 셋이 함께 배제되었다. agent가 틀린 값을 낸 93012에서는 기록된 호출이 아무 path도 배제하지 못했다. Zhang은 이 수치를 읽을 때의 주의점을 덧붙인다. 논리적으로 가능한 path가 모두 그럴듯한 것은 아니다. [§5.3][s53] · [Fig. 3][fig3] · [Appendix C][appc] · [§6][s6]

{% assign fig_paths = page.figures[2] %}{% include paper-figure.html figure=fig_paths lang="ko" %}

## 추가 분석

이 논문이 겨냥하는 것은 검증된 성공이 학습 데이터가 되는 단계로, verifier는 실행의 결과에 라벨을 붙이고 imitation은 그 결과에 이른 행동을 베끼는데 refusal은 그 판단을 뒷받침할 관측 없이도 라벨을 받을 수 있다. Counterfactual witness는 이 간극을 기록 한 건 단위로 구체화하고 curator에게 빠진 질의를 돌려준다. 93004의 refusal이라면 초반의 인터페이스 탐색은 남기고 마지막 결정에 검토 표시를 한 뒤 NEAR가 `zinc19`에 무엇을 돌려주는지 묻는 것이 Zhang의 제안이다. [FOCUS는 policy 자신의 관측으로 기록된 action을 얼마나 설명할 수 있는지로 성공한 로봇 시연의 순위를 매기는](/paper/p/2612.29411/) 통계적 점수인 반면, 여기서는 도구를 전부 열거할 수 있어 기록마다 정확한 판정이 나온다(이 비교는 필자의 해석). [§6][s6]

**한계(저자).** adapter 하나, policy당 world마다 rollout 한 번, 생성기 하나에서 나온 prompt 16개로 한 연구여서 빈도는 과제군이나 sampling seed에 따라 달라질 수 있다. audit에는 도구의 모델과 정답을 다시 계산할 방법이 필요하고, 감사한 것은 평가 실행뿐이며 지목된 결정을 고친 뒤의 재학습은 후속 과제로 남겼다. [§6][s6]

**한계(필자의 판단).** witness 비율을 견줄 기준이 없다. Baseline의 성공은 2건뿐이고 학습에 쓴 trajectory 47개는 감사하지 않았으므로, refusal 7건 중 5건이라는 값이 이 생성기의 refusal에서 흔한 수준인지 선별한 성공으로 학습한 결과인지 논문만으로는 알 수 없다. [Table 1][t1] · [§6][s6]

**확인 제안.** 같은 witness 탐색을 학습 trajectory 47개에 적용한 뒤, 같은 학습 설정으로 원래 pool, 지목된 결정을 고치거나 뺀 pool, 같은 수의 trajectory를 무작위로 뺀 pool에서 adapter를 각각 학습한다. 새 world에서 feasible 과제의 잘못된 refusal, Paired Accuracy, witness 수를 여러 sampling seed에 걸쳐 비교한다.

[s1]: https://arxiv.org/html/2612.40487v1#S1
[s2]: https://arxiv.org/html/2612.40487v1#S2
[s31]: https://arxiv.org/html/2612.40487v1#S3.SS1
[s32]: https://arxiv.org/html/2612.40487v1#S3.SS2
[s33]: https://arxiv.org/html/2612.40487v1#S3.SS3
[s41]: https://arxiv.org/html/2612.40487v1#S4.SS1
[s42]: https://arxiv.org/html/2612.40487v1#S4.SS2
[s51]: https://arxiv.org/html/2612.40487v1#S5.SS1
[s52]: https://arxiv.org/html/2612.40487v1#S5.SS2
[s53]: https://arxiv.org/html/2612.40487v1#S5.SS3
[s6]: https://arxiv.org/html/2612.40487v1#S6
[t1]: https://arxiv.org/html/2612.40487v1#S4.T1
[t2]: https://arxiv.org/html/2612.40487v1#S4.T2
[t3]: https://arxiv.org/html/2612.40487v1#S5.T3
[fig1]: https://arxiv.org/html/2612.40487v1#S3.F1
[fig2]: https://arxiv.org/html/2612.40487v1#S4.F2
[fig3]: https://arxiv.org/html/2612.40487v1#S5.F3
[appa]: https://arxiv.org/html/2612.40487v1#A1
[appb]: https://arxiv.org/html/2612.40487v1#A2
[appc]: https://arxiv.org/html/2612.40487v1#A3

### 관련 논문

- [One More Look은 simulator checkpoint에서 가능한 두 명령 조합을 전수 재생해 로봇이 목표를 처음 놓친 명령을 찾는다](/paper/p/2612.18240/)
- [Vase Test에서는 달성 불가능한 목표 아래 합격한 86회 중 84회에 렌즈가 깨졌거나 규격 외 물품이 있었다](/paper/p/2612.17223/)
