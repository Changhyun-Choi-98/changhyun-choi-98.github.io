---
layout: paper-brief
nav_exclude: true
section: paper
title: "Toward Long-Horizon Embodied Decision-Making with Multimodal Memory Management"
description: "Why do agents pick the wrong house in DunphyBench? MeMento records evidence for each requirement and raises Qwen3.8-27B accuracy from 66% to 72% across two runs."
paper_id: "arxiv:2608.01456"
permalink: /paper/p/2608.01456/
comment_id: "paper-2608.01456"
date: 2027-01-01
published_on: 2026-08-02
language: en
comments: true
authors: ["Bingxuan Li", "Rui Yang", "Cheng Qian", "Ruida Wang", "Jiateng Liu", "Jeonghwan Kim", "Kong Luyang", "Zhenhailong Wang", "Huan Zhang", "Manling Li", "Heng Ji", "Tong Zhang"]
affiliations: ["University of Illinois Urbana-Champaign", "Independent Researcher", "Northwestern University"]
venue: "arXiv preprint (cs.CV, cs.CL)"
paper_version: v2
paper_url: https://arxiv.org/abs/2608.01456v2
aliases: ["DunphyBench", "MeMento", "ProcTHOR", "Qwen3.8-27B", "DunphyBench: Toward Long-Horizon Embodied Decision-Making with Multimodal Memory Management"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2608.01456v2
  - label: Project
    url: https://dunphy-bench.github.io/
  - label: Code
    url: https://github.com/dunphy-bench/DunphyBench
  - label: Benchmark data
    url: https://huggingface.co/datasets/bx6d/dunphybench-eval
  - label: Agent traces
    url: https://huggingface.co/datasets/bx6d/dunphybench-agent-runs
summary: "In DunphyBench, two leading agents had a clue against the chosen house within their recent history in 76.9% of their mistakes on close matches. On a separate test across all difficulty levels, storing a judgment for each house and requirement gave frozen Qwen3.8-27B 72% accuracy against 66% for its best baseline."
summary_ko: "DunphyBench에서 상위 두 모델이 비슷한 집을 비교하다 틀린 사례 중 76.9%에서는 선택한 집을 탈락시킬 단서가 최근 기록 범위 안에 남아 있었다. 난도를 모두 합친 별도 비교에서 집마다 각 조건의 판단을 저장한 MeMento는 Qwen3.8-27B를 고정한 채 정확도 72%를 기록했고 가장 강한 baseline은 66%였다."
paper_format: benchmark
paper_tags: [domain.physical-ai, domain.computer-vision, domain.nlp, topic.embodied-ai, contribution.benchmark, contribution.dataset, contribution.method, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.dataset-release, scenario.long-horizon, object.partial-observability]
featured_tags: [contribution.benchmark, topic.embodied-ai, agent.episodic-memory, family.vlm, scenario.long-horizon]
conditions:
  - label: "DunphyBench · explicit and implicit requirements checked against ProcTHOR house features"
    source: "§§3–4, Fig. 2 and Appendix A.1–3"
    tags: [resourcerole.introduced, evalenv.simulation, datasource.simulation-data, collectionmethod.human-annotation, dataunit.scene, annotation.language-instruction, modality.language, protocol.automated-scoring]
  - label: "No recent history or tools · ten VLMs choose among 20 houses per session"
    source: "§§3–5, Table 2 and Appendix A.1, Fig. S15"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, modelname.qwen3-vl, evalenv.simulation, modality.language, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, statistics.confidence-interval]
    sensors:
      - [cameraview.egocentric, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Text and multimodal recency windows · compare 50 recent log entries with and without ten thumbnails"
    source: "§§5.1–5.3, Table 2, Appendix A.4 and Fig. S11"
    tags: [methodrole.baseline, family.vlm, agent.episodic-memory, modelname.qwen, modelname.qwen3-vl, evalenv.simulation, modality.language, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, statistics.paired-trials, statistics.confidence-interval]
    sensors:
      - [cameraview.egocentric, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Persistent sketchpad and observation retriever · gains over no tools for each memory setting"
    source: "§5.3, Fig. 4 and Appendix B, Fig. S12"
    tags: [methodrole.baseline, family.vlm, agent.tool-use, mechanism.retrieval, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, metric.task-score, statistics.confidence-interval]
  - label: "Human reference · three participants on a shared sample of 40 hard sessions without tools"
    source: "§5.2 and Table 2"
    tags: [evalenv.human-study, evalenv.simulation, modality.language, protocol.user-study, protocol.automated-scoring, metric.task-score]
  - label: "Trace analysis · when did evidence against a wrong hard-tier choice enter the window?"
    source: "§5.3, PDF p. 6 and Appendix A.2"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, probe.error-analysis, auditoutcome.failure-mode, metric.task-score]
  - label: "MeMento · Qwen3.8-27B reads selected frames, revisits draft judgments and acts on requirement tokens"
    source: "§§6–7.2, Fig. 6, Table 3 and Appendix A.5–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.adapter-tuning, adapt.module-addition, backbone.transformer, fusion.cross-attention, fusion.token-injection, acceleration.caching, agent.episodic-memory, learning.supervised-learning, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, split.scene-split, exposure.held-out, unseen.unseen-scene, modality.language, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.significance-test, statistics.confidence-interval, metric.task-score, metric.latency]
    sensors:
      - [cameraview.egocentric, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "MeMento · Qwen3-VL-8B as both reader and policy"
    source: "§7.2 and Table 4"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.episodic-memory, learning.supervised-learning, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score]
  - label: "MeMento · Gemma-4-26B-A4B as both reader and policy"
    source: "§7.2 and Table 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.episodic-memory, learning.supervised-learning, evalenv.simulation, protocol.closed-loop-rollout, metric.task-score]
  - label: "No-tool Qwen3.8-27B baselines · summaries, judgment records, whole log, retrieval, Recent-50 and no previous-house memory"
    source: "§7.1 and Table 3"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, adapt.frozen-backbone, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, metric.task-score]
  - label: "Ground-truth evidence states during exploration · Qwen3.8-27B, first run"
    source: "Table 3 and §7.2, Headroom"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, protocol.closed-loop-rollout, ablation.oracle-state, ablation.frozen-policy, metric.task-score]
  - label: "Fixed trajectories · oracle and learned memories can affect only the final choice"
    source: "§7.2, Headroom"
    tags: [methodrole.ablation, modelname.qwen, evalenv.offline-replay, protocol.offline-evaluation, dataunit.trajectory, ablation.oracle-state, ablation.data-matched, probe.controlled-ablation, metric.task-score]
  - label: "MeMento retrained with three seeds · balanced 104-session subset"
    source: "§7.2, Training is stable"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, evalenv.simulation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score]
  - label: "Alternative memory · LoRA text writer with the same supervision"
    source: "§7.3 and Fig. 7"
    tags: [methodrole.ablation, modelname.qwen, learning.supervised-learning, adapt.lora, evalenv.simulation, probe.controlled-ablation, metric.task-score]
  - label: "DunphyBench code, benchmark data and agent trajectories"
    source: "Author links on PDF p. 1 and Appendix A.1–2"
    tags: [release.open-code, release.open-data, dataunit.trajectory, repro.per-trial-results]
figures:
  - image: /paper/p/2608.01456/images/house-tours.png
    alt:
      en: "A house tour with seven outcomes under each floor plan and an agent selecting the home with seven checks."
      ko: "집마다 평면도 아래에 조건 일곱 개의 충족 여부가 보이고 agent가 일곱 칸이 모두 채워진 집을 고른다."
    caption:
      en: "The second house shown has seven checks. The red crosses under its neighbors show why they lose. The agent gets first-person views and a minimap during a visit and must infer these outcomes."
      ko: "가운데 집은 일곱 칸을 모두 충족한다. 양옆 집이 탈락하는 이유는 빨간 칸에 나온다. Agent는 방문 중에 받은 1인칭 영상과 minimap으로 각 칸을 직접 판단해야 한다."
    locator: "Fig. 1, upper panel · PDF p. 1"
    source: https://arxiv.org/pdf/2608.01456v2#page=1
  - image: /paper/p/2608.01456/images/preference-tiers.png
    alt:
      en: "The sleep preference maps to a bedroom window count. A grid groups houses by how many predicates they satisfy."
      ko: "수면에 관한 선호를 침실 창 개수로 옮기고, 집마다 충족하는 조건 수를 세어 난도를 나누는 과정."
    caption:
      en: "Follow the arrow from the implicit statement to the bedroom window test. The grid below groups distractors into three tiers. Six checks would leave just one deciding difference, so that row is absent."
      ko: "Implicit 문장에서 침실 창 조건으로 이어지는 화살표를 따라가면 된다. 아래 표는 오답 후보를 세 난도로 나눈다. 여섯 칸을 충족하면 차이가 한 조건뿐이라 이런 집은 제외한다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2608.01456v2#page=4
  - image: /paper/p/2608.01456/images/memento.png
    alt:
      en: "A frame selector, frozen reader and judgment adapter produce seven memory tokens for each visited house."
      ko: "Frame selector와 frozen reader, judgment adapter를 거쳐 방문한 집마다 memory token 일곱 개가 만들어진다."
    caption:
      en: "Trace the log through the selector and reader to the seven colored slots. The top right holds past judgments. The map enters separately on the current-house path."
      ko: "기록이 selector와 reader를 거쳐 색으로 표시한 일곱 칸으로 바뀐다. 오른쪽 위에는 과거 판단을 보관하고 현재 집의 지도는 별도 경로로 policy에 넣는다."
    locator: "Fig. 6 · PDF p. 7"
    source: https://arxiv.org/pdf/2608.01456v2#page=7
  - image: /paper/p/2608.01456/images/memory-ablations.png
    alt:
      en: "Alternative memory designs with dark vertical ticks for MeMento in each evaluation batch."
      ko: "Memory 설계를 바꾼 조건의 정확도 막대와 같은 평가 묶음에서 측정한 MeMento의 세로선."
    caption:
      en: "Compare each bar to its own dark tick. MeMento scores 70.7% in the first two groups and 71.3% in the last. The number of generic tokens alone says little about what the policy can recover."
      ko: "각 막대는 같은 묶음의 짙은 세로선과 비교한다. MeMento 정확도는 위 두 묶음에서 70.7%, 마지막 묶음에서 71.3%다. 일반 token 수만으로는 policy가 무엇을 복원할지 알기 어렵다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2608.01456v2#page=8
---

## At a Glance

- **Problem.** After touring twenty houses, an agent may remember seeing a window yet forget which room or house it belonged to.
- **Contribution.** DunphyBench gives each customer seven requirements, one qualifying house and nineteen alternatives. The simulator can check every requirement.
- **Novelty.** The authors control how close the alternatives come to qualifying. Their MeMento baseline stores one evidence token per house and requirement, including a state for missing evidence.
- **Evidence.** With close alternatives, the best settings for Claude Opus 5.5 and GPT-6.1 Sol reached 60% and 56% accuracy. Three people scored 95% on a shared sample of those hard sessions.
- **Limitation.** Every request has a single correct interpretation for scoring and a perfect match. The test leaves open how to make a compromise when no home qualifies.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Which window would count?

In Figure 2, someone says they sleep poorly in a room that feels cut off from daylight. The benchmark authors translate that preference into a test on a house in ProcTHOR, a collection of simulated homes. Does the bedroom have at least one window? That test is a *predicate*, a rule that returns true or false from the simulator’s record of the house. Seeing a kitchen window would settle the separate explicit example in the same figure. It would leave the sleep requirement open. [Fig. 2](https://arxiv.org/pdf/2608.01456v2#page=4)

This distinction matters before a tour even begins. The authors select a target home and write seven requirements it meets. One concerns light and windows. The other six cover room types and counts, area and dimensions, presence of an object, object counts, connections between rooms and finishes. A person checks each statement. In the explicit track the sentence states the constraint. In the implicit track the agent has to infer it. The two tracks use separate targets and distractors, so a difference in scores across tracks also reflects different homes. [§§3–4.2](https://arxiv.org/pdf/2608.01456v2#page=3)

{% assign tiers = page.figures[1] %}{% include paper-figure.html figure=tiers lang="en" %}

The authors apply all seven predicates to other houses and group them by how many they pass. Easy distractors meet zero or one requirement, medium ones meet two or three and hard ones meet four or five. They leave out homes that meet six to avoid making a single disputed predicate the entire difference. Each stored problem contains the target and three pools of nineteen alternatives. One session draws on just one pool. That keeps the target and preferences fixed as the competition gets closer. A house meeting five requirements earns zero credit on the primary decision metric if the agent submits it. The supplement measures partial satisfaction separately. [§§4.2–4.3](https://arxiv.org/pdf/2608.01456v2#page=4) · [Appendix A.1–2](https://arxiv.org/pdf/2608.01456v2#page=12)

### From a doorway to a submitted house

Consider how the sleep example would play out under the published rules. The paper supplies the preference and the scoring rule. The sequence below illustrates the decisions they imply.

Each step brings a first-person view, a minimap of the current house, the requirements and the remaining budget. The minimap tells the agent where the bedroom is but leaves the window check to the first-person view. The agent can move or turn to inspect it, switch houses or submit a house. It also writes an observation at each step. If it turns away at the doorway with only the room label in its notes, a later reader knows where the bedroom was and still has no evidence of a window. [§3](https://arxiv.org/pdf/2608.01456v2#page=3)

MeMento makes that gap explicit when the agent leaves. The design assigns a different meaning to each of four possible evidence states. Here is how those states apply to the sleep example and to a structural check from Figure 6. [§6.2](https://arxiv.org/pdf/2608.01456v2#page=7)

| State | What the visit establishes | Consequence for comparison |
| --- | --- | --- |
| Unchecked | The bedroom has yet to be inspected for a window. | This house still needs a check. |
| Confirmed | A view shows a window in the bedroom. | There is positive evidence for this requirement. |
| Doubtful | The view suggests a windowless room, but the viewing angle may mislead. | The house loses standing and a fresh look can change the judgment. |
| Excluded | The map shows two bedrooms when at least three are required, and the agent records the count. | A structural fact contradicts the requirement. |

The judgment can change on a return visit. When the agent enters another house, its policy can compare earlier judgments with what it sees now and decide whether that return is worthwhile. It has at most 60 steps per house and 1,200 overall. If the budget runs out, the simulator submits the current house. Otherwise the agent can submit its choice earlier. The scorer checks the submitted identity against the unique home that satisfies all seven predicates. Even a correct bedroom observation leaves six other conditions to check. Figure 1 illustrates the scoring step. The first house shown fails conditions five and seven. The next passes all seven and is the one selected. [§§4.3–5.2](https://arxiv.org/pdf/2608.01456v2#page=4) · [§6.3](https://arxiv.org/pdf/2608.01456v2#page=7)

### How does the next house get that judgment?

{% assign memory = page.figures[2] %}{% include paper-figure.html figure=memory lang="en" %}

**Select.** The system rewrites requirements as visual search keywords. Their embeddings adjust learned queries that attend to the steps in the visit. Each step combines a first-person image with observation and action text. The selector keeps the four highest-scoring steps and the final step. Only the acting policy sees the minimap image. For a fact such as the bedroom count to reach memory from that map, the policy has to write it down. [Fig. 6 and §6.1](https://arxiv.org/pdf/2608.01456v2#page=7)

**Read.** A frozen vision-language model reads the requirements, key frames and up to 60 steps of the house log. It drafts a judgment at each requirement cue, then reads the cues again with all drafts present. This lets the judgment about one room take the others into account. For Qwen3.8-27B the reader passes on representations from layers 16, 32, 48 and 64 at each cue along with four centered scores from the draft. Both passes reuse the same cached evidence prefix. [Appendix A.5](https://arxiv.org/pdf/2608.01456v2#page=12)

**Store and use.** A two-layer Transformer adapter reads across the seven slots. It adds a calibration offset to each state score, applies softmax and uses the resulting four probabilities to weight the frozen input embeddings of the four state words. A slot can therefore express uncertainty in one token. The word excluded supplies an embedding that the policy reads, without a separate rule that removes the house from its choices. The policy gets a labeled row of seven tokens per previous house alongside the current view, map and ten recent steps in the current house. New steps on a return visit refresh the cached row. [SKIM keeps selected images and action feedback available to verify a bowl placement](/paper/p/2612.39037/). MeMento asks its reader to decide what those images establish before passing evidence on. [§§6.2–6.4](https://arxiv.org/pdf/2608.01456v2#page=7)

The authors train the selector and adapter using 744 sessions collected by the backbone’s own agents with recent text or multimodal history, reserving 70 for validation. Training houses are disjoint from test houses and each training tier has nine distractors. The simulator supplies evidence labels for the adapter’s cross-entropy loss. For calibration, they split the training data into folds and use predictions for each fold from a model trained without that fold. The policy and reader stay frozen throughout. At test time the learned memory uses only the agent’s own observations. The reported two-pass read takes about 0.8 seconds for a house the agent leaves. [Appendix A.5–6](https://arxiv.org/pdf/2608.01456v2#page=12)

## What the Benchmark Reveals

### What does 60% measure?

Twenty-five explicit and 25 implicit problems each run at three difficulty levels. Ten models try all twelve combinations of three histories and four tool settings. An agent can have no recent log, the last 50 steps in text, or that text plus ten recent thumbnails. It can work unaided, keep a persistent sketchpad, search observation records or use both tools. That yields 18,000 sessions from 50 independent problems. For confidence intervals the authors resample problems within each track 4,000 times, keeping each problem’s tiers and configurations together. [§5.1](https://arxiv.org/pdf/2608.01456v2#page=4) · [Appendix A.6](https://arxiv.org/pdf/2608.01456v2#page=13)

| DunphyBench in ProcTHOR | Choices included | Decision accuracy |
| --- | --- | --- |
| Claude Opus 5.5, hard | 50 sessions at its best setting, 600 across all settings | 60.0% best, 50.0% pooled |
| GPT-6.1 Sol, hard | Same denominators | 56.0% best, 45.2% pooled |
| Three people, hard, no tools | Same 20 problems per track for each person, 120 choices | 95.0% overall, 180 steps on average |
| GPT-6.1 Sol, all tiers, no tools | 150 sessions per history, all 20 houses visited every time | 28.0% without history, 80.7% with text, 81.3% with thumbnails and text |

The human group used the same interface and step limits on a random subset of 40 distinct problems. The last row asks a different question. Visiting every house still left room for a gain of 52.7 percentage points with text history. Visits alone tell us little about how carefully the agent inspected each home. The fraction of GPT sessions hitting the step limit also fell from 64% to 4% with text, so the decisions took place under different time pressure. [§5.2](https://arxiv.org/pdf/2608.01456v2#page=4) · [Table 2](https://arxiv.org/pdf/2608.01456v2#page=5) · [Fig. S15](https://arxiv.org/pdf/2608.01456v2#page=19)

### Did the evidence disappear?

For each wrong choice on the hard tier under a recent history window, the authors look up the requirements violated by the chosen home. The authors count the error as *in-window* if the agent observed a clue against even one of those requirements within the window. For a visual requirement the simulator marks when the relevant object, finish or window first became visible. That test establishes an opportunity to see a clue. A text note might omit the clue entirely, and a visible window might be assigned to the wrong room. [§5.3](https://arxiv.org/pdf/2608.01456v2#page=6)

Of 376 wrong choices by the two API models in this analysis, 76.9% had such evidence within the window and only 3.5% had lost it from the window. Across all ten models those shares were 59.6% and 11.7%, with 28.7% never seeing the clue. A longer history can directly recover only evidence once observed. In a separate Qwen3.8-27B sweep, increasing history from 75 to 200 steps raised prompt cost from 6,457 to 11,448 tokens per turn for accuracy of 65.3% and 66.8%. No adjacent increase above 75 steps survived Holm correction. [Fig. 5](https://arxiv.org/pdf/2608.01456v2#page=6) · [Table S12](https://arxiv.org/pdf/2608.01456v2#page=24)

### Does a better record change the tour?

The memory comparison holds the Qwen3.8-27B policy, house order, step limits and absence of tools fixed. It changes the memory of houses already left. The second run repeats training and evaluation. These are **all-tier** accuracies, so comparing 72% here to 60% on hard sessions would change both the model and the test. [§7.1](https://arxiv.org/pdf/2608.01456v2#page=7) · [Table 3 and §7.2](https://arxiv.org/pdf/2608.01456v2#page=8)

| Memory of previous houses | Run 1 | Run 2 |
| --- | ---: | ---: |
| None | 42.0% | 43.3% |
| Recent 50 text steps | 59.3% | 59.3% |
| Text summary per house | 66.7% | 64.0% |
| Text judgment per requirement | 64.7% | 67.3% |
| MeMento | 71.3% | 72.7% |
| Simulator evidence states in the same token format | 96.0% | Unreported |

MeMento averaged 72.0%. The best baseline by two-run mean was the text judgment record at 66.0%. The six-point difference describes the observed means. After correcting for multiple comparisons, the authors report a significant gain over the 50-step text window in both runs. They do not report that result against the text judgment record. There is also a reporting conflict in v2. Sections 7.1 and 7.2 say Table 3 uses all 150 sessions and reserve a balanced subset of 104 for a three-seed check. The Table 3 caption says 104 instances. I retain the printed rates without inferring exact counts. [Table 3 and training stability discussion](https://arxiv.org/pdf/2608.01456v2#page=8)

When the authors replay fixed trajectories, the memory can change only the final choice. With the same observations, text judgments score 60.7%, MeMento 67.3% and simulator judgments 83.3%. With free exploration, the oracle reaches 96.0%. The authors suggest that these accurate judgments can also guide later visits. The 12.7-point gap is consistent with an exploration benefit. The replay cannot tell us which additional view the agent would have requested or how often that view would have settled a doubtful judgment. [§7.2, Headroom](https://arxiv.org/pdf/2608.01456v2#page=8)

{% assign alternatives = page.figures[3] %}{% include paper-figure.html figure=alternatives lang="en" %}

The authors also replace the seven indexed slots with eight general summary tokens or 128 generic soft tokens. Accuracy falls to 44.0% and 28.7% respectively against 70.7% for MeMento in that comparison. A LoRA text writer with the same supervision reaches 64.7%. These alternatives suggest that what each token represents matters. They change the way the memory is written as well as its size, so the bars cannot establish an optimal token count. [Fig. 7 and §7.3](https://arxiv.org/pdf/2608.01456v2#page=8)

## Further Analysis

The design worth carrying over is a separate entry for each unresolved question. A missing view calls for another look, while a reliable structural contradiction can save the rest of a visit.

**Limitation (my reading).** Because a hidden predicate fixes the meaning of daylight, the agent can win without checking whether a bedroom with one small window actually suits the customer. [Fig. 2](https://arxiv.org/pdf/2608.01456v2#page=4)

**Proposed check.** Replay the same tours with the unchecked and doubtful states merged, then repeat the comparison with free exploration and measure both correct choices and repeat bedroom visits to see whether preserving the distinction steers inspection.

### Related Papers

- [DrillMem reopens raw video when key frames cannot establish whether the robot poured twice.](/paper/p/2612.06747/)
- [MemAP uses a failed action in an identical context to block that action, while less direct evidence changes only its ranking.](/paper/p/2612.38570/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 집 스무 채를 둘러보고 나면 창을 봤다는 사실은 기억해도 어느 집의 어느 방에서 봤는지 혼동하기 쉽다.
- **기여.** DunphyBench에서는 사용자가 내건 일곱 조건을 모두 충족하는 집 한 채를 나머지 열아홉 채와 구별해야 한다. Simulator가 조건별 정답을 판정한다.
- **Novelty.** 오답 후보가 정답에 얼마나 가까운지 조절한다. 저자들이 제안한 MeMento는 근거를 확보하지 못한 경우까지 포함해 집마다 조건별 판단을 token 하나씩 남긴다.
- **검증.** 비슷한 집끼리 비교할 때 Claude Opus 5.5와 GPT-6.1 Sol이 각각 가장 잘한 설정에서 정확도는 60%, 56%였다. 참가자 세 명은 이 난도의 문제 일부를 공통으로 풀어 95%를 기록했다.
- **한계.** 채점할 때는 선호마다 한 가지 해석을 쓰고 모든 조건을 만족하는 집이 반드시 있다. 완벽한 집이 없을 때 무엇을 양보해야 할지는 이 평가로 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 어느 방의 창을 확인해야 할까?

Figure 2에 나오는 사용자는 한낮의 빛이 닿지 않는 듯한 방에서는 잠을 잘 자지 못한다고 말한다. 저자들은 이 선호를 가상 주택 모음인 ProcTHOR의 집마다 검사할 수 있는 질문으로 바꾼다. 침실에 창이 하나 이상 있는가? 이렇게 simulator가 보관한 집의 속성으로 참과 거짓을 판정하는 규칙을 predicate라고 부른다. 같은 그림에 따로 나온 명시적 요구는 주방에 창이 있어야 한다는 것이다. 주방 창을 발견했다면 후자는 확인한 셈이지만, 침실에서 잠을 잘 수 있을지는 여전히 모른다. [Fig. 2](https://arxiv.org/pdf/2608.01456v2#page=4)

문제를 만들 때 저자들은 먼저 정답으로 삼을 집을 정하고 그 집이 만족하는 요구사항 일곱 개를 쓴다. 창과 채광이 한 범주다. 나머지 여섯 범주는 방 종류와 개수, 크기와 면적, 특정 물건의 유무, 물건 개수, 방 사이 연결 관계, 마감재다. 각 문장은 사람이 확인한다. Explicit track에서는 문장이 조건을 직접 알려 주고, implicit track에서는 agent가 생활 습관이나 취향을 보고 조건을 추론한다. 두 track은 정답인 집도 오답 후보도 각자 따로 뽑는다. 두 점수의 차이에는 문장 해석과 함께 집이 달라진 영향도 들어간다. [§§3–4.2](https://arxiv.org/pdf/2608.01456v2#page=3)

{% assign tiers = page.figures[1] %}{% include paper-figure.html figure=tiers lang="ko" %}

이어서 다른 집에도 같은 일곱 규칙을 적용한다. 오답 후보인 distractor가 충족하는 조건이 0~1개면 easy, 2~3개면 medium, 4~5개면 hard로 묶는다. 여섯 개를 충족하는 집은 단 한 조건에 대한 해석이 엇갈려 승패가 갈릴 수 있어 제외한다. 저장된 문제 하나에는 정답 한 채와 난도별로 열아홉 채씩 세 묶음이 있다. 한 번의 session에는 이 중 한 묶음만 정답과 함께 제시한다. 이렇게 하면 사용자 요구와 정답은 고정하고 경쟁 상대가 얼마나 비슷한지만 바꿀 수 있다. 다섯 조건을 맞춘 집을 제출해도 기본 평가에서는 오답이다. 일부 조건을 얼마나 충족했는지는 부록에서 따로 잰다. [§§4.2–4.3](https://arxiv.org/pdf/2608.01456v2#page=4) · [Appendix A.1–2](https://arxiv.org/pdf/2608.01456v2#page=12)

### 방문 앞에서 집을 선택할 때까지

수면에 관한 문장과 채점 규칙은 논문에 실려 있다. 아래는 그 규칙을 적용해 어떤 판단을 거치게 되는지 설명하기 위해 구성한 예시다.

Agent는 매 step마다 1인칭 영상, 현재 집의 minimap, 요구사항과 남은 step 수를 받는다. 침실의 위치는 minimap에 표시되지만 창이 있는지는 1인칭 영상으로 확인해야 한다. Agent는 앞으로 움직이거나 몸을 돌려 시야를 바꿀 수 있고, 다른 집으로 넘어가거나 최종 선택을 제출할 수도 있다. 매 step에 자신이 본 내용도 적는다. 문 앞에서 방 이름만 기록하고 돌아서면 나중에 그 기록을 읽어도 침실 위치만 알 수 있고 창에 관한 근거는 얻을 수 없다. [§3](https://arxiv.org/pdf/2608.01456v2#page=3)

MeMento는 한 집에서 나갈 때 이렇게 근거가 비어 있는 경우를 따로 표시한다. 각 조건의 근거를 네 가지 상태로 나눠 보관한다. 수면 예시와 Figure 6의 방 개수 조건을 적용하면 상태마다 다음 판단이 어떻게 달라지는지 볼 수 있다. [§6.2](https://arxiv.org/pdf/2608.01456v2#page=7)

| 상태 | 이번 방문에서 얻은 근거 | 집을 비교할 때의 의미 |
| --- | --- | --- |
| Unchecked | 침실에 창이 있는지 아직 살피지 못했다. | 추가 확인이 필요하다. |
| Confirmed | 침실 안에서 창이 보였다. | 이 조건을 충족한다는 근거가 생겼다. |
| Doubtful | 창이 없는 방처럼 보이지만 시야 각도 때문에 잘못 봤을 수 있다. | 일단 순위를 낮추고, 다른 각도에서 다시 보면 판단을 바꿀 수 있다. |
| Excluded | 침실이 세 개 이상이어야 하는데 지도에서 두 개로 확인하고 그 수를 기록했다. | 집의 구조에 관한 사실이 요구와 충돌한다. |

다른 집에 들어간 policy는 이전 집에서 내린 판단과 지금 눈에 보이는 장면을 비교해 돌아가 볼 가치가 있는지 고른다. 한 집에서 쓸 수 있는 step은 최대 60회, 한 session 전체에서는 1,200회다. 이 한도를 다 쓰면 simulator가 그때 머물고 있는 집을 제출한다. 그 전에 원하는 집을 직접 제출해도 된다. 채점기는 제출된 집의 ID가 일곱 규칙을 모두 통과한 유일한 집과 일치하는지 확인한다. 침실 창을 정확히 확인했더라도 나머지 여섯 조건이 남는 이유다. Figure 1 위쪽의 채점 예시에서 첫 번째 집은 다섯 번째와 일곱 번째 조건을 위반한다. 그다음 집은 일곱 조건을 모두 충족해 최종 선택을 받는다. [§§4.3–5.2](https://arxiv.org/pdf/2608.01456v2#page=4) · [§6.3](https://arxiv.org/pdf/2608.01456v2#page=7)

### 다음 집으로 판단을 어떻게 넘길까?

{% assign memory = page.figures[2] %}{% include paper-figure.html figure=memory lang="ko" %}

**장면 선택.** 먼저 요구사항을 영상에서 찾을 만한 검색어로 바꾼다. 이 단어들의 embedding으로 학습된 query를 조정해 방문 기록의 각 step에 cross-attention을 적용한다. Step마다 1인칭 이미지와 관측·행동에 관한 텍스트를 함께 사용한다. Selector는 점수가 높은 네 step과 방문 마지막 step의 화면을 남긴다. Minimap 이미지는 행동을 고르는 policy만 본다. 침실이 몇 개인지처럼 지도에서 확인한 사실이 기억에 남으려면 policy가 직접 기록해야 한다. [Fig. 6과 §6.1](https://arxiv.org/pdf/2608.01456v2#page=7)

**조건별 판단.** 가중치를 고정한 vision-language model이 요구사항과 고른 장면, 그 집에서 남긴 최대 60 step의 기록을 읽는다. 조건별로 표시해 둔 자리에서 먼저 판단의 초안을 만든다. 두 번째로 읽을 때는 다른 조건의 초안까지 모두 보인다. 한 방에 대한 판단에 다른 조건에서 얻은 정보를 반영할 수 있다. Qwen3.8-27B에서는 각 자리의 16·32·48·64번째 layer 표현과 초안의 네 상태별 logit에서 평균을 뺀 값을 다음 단계에 넘긴다. 두 번 읽을 때 공통으로 쓰는 앞부분의 계산 결과는 KV cache로 재사용한다. [Appendix A.5](https://arxiv.org/pdf/2608.01456v2#page=12)

**기록과 사용.** 두 층으로 된 Transformer adapter가 일곱 자리를 함께 읽는다. 상태별 점수에 보정값을 더하고 softmax를 적용하면 네 확률이 나온다. 각 상태의 이름을 나타내는 단어에는 frozen model의 입력 embedding이 있다. 이 네 벡터를 확률로 가중합하면 어느 한 상태를 확신하지 못할 때도 token 하나에 불확실성을 담을 수 있다. Excluded 역시 policy가 읽는 embedding이다. 이 상태가 나오면 별도의 규칙으로 후보를 강제 삭제하는 절차는 원문에 없다. Policy에는 이전 집마다 일곱 token을 한 줄로 정리해 집·조건 이름과 함께 넘긴다. 여기에 현재 집의 화면과 지도, 최근 10 step의 기록을 그대로 붙인다. 예전에 본 집으로 돌아가 관측이 더 쌓이면 해당 줄을 갱신한다. [SKIM이 그릇을 제대로 놓았는지 확인하기 위해 영상과 행동 결과를 선별해 보여 주는 방식](/paper/p/2612.39037/)과 비교하면 MeMento에서는 그 장면으로 어떤 조건을 판단할 수 있는지 reader가 먼저 정리한다. [§§6.2–6.4](https://arxiv.org/pdf/2608.01456v2#page=7)

Selector와 adapter를 학습할 때는 같은 backbone을 쓰는 agent가 최근 50 step의 텍스트 또는 multimodal 기록을 보며 수집한 744개 session 중 70개를 검증용으로 남겨 둔다. 학습용 집은 시험용 집과 겹치지 않으며 난도별 오답 후보는 아홉 채다. Adapter의 cross-entropy loss에 쓰는 상태 정답은 simulator가 제공한다. 보정값은 학습 자료를 여러 묶음으로 나눠 각 묶음을 학습에서 뺀 모델로 해당 묶음을 예측한 결과로 정한다. Policy와 reader의 가중치는 학습부터 평가까지 고정한다. 평가 때는 agent가 직접 얻은 관측만으로 기억을 만든다. 집 한 채를 떠날 때 기록을 두 번 읽는 데 저자 측정으로 약 0.8초가 걸렸다. [Appendix A.5–6](https://arxiv.org/pdf/2608.01456v2#page=12)

## 벤치마크에서 드러난 차이

### 정확도 60%는 어떤 선택을 센 값일까?

Explicit 25문제와 implicit 25문제를 각각 세 난도에서 푼다. 모델 열 개가 기억 방식 세 가지와 도구 설정 네 가지를 조합한 열두 조건을 모두 시험한다. 최근 기록을 주지 않거나, 직전 50 step의 텍스트를 주거나, 그 텍스트에 최근 화면 열 장의 축소 이미지를 덧붙인다. 도구는 사용하지 않거나, 내용이 계속 보존되는 메모장인 sketchpad만 쓰거나, 관측 기록을 검색하는 retriever만 쓰거나, 둘 다 쓴다. 총 18,000개 session의 바탕이 되는 독립 문제는 50개다. 신뢰구간을 구할 때는 track별로 문제를 4,000번 재표집하고 같은 문제의 난도와 설정별 결과를 한 묶음으로 유지한다. [§5.1](https://arxiv.org/pdf/2608.01456v2#page=4) · [Appendix A.6](https://arxiv.org/pdf/2608.01456v2#page=13)

| ProcTHOR의 DunphyBench | 집계 범위 | 선택 정확도 |
| --- | --- | --- |
| Claude Opus 5.5, hard | 최고 설정 50회, 전체 설정 600회 | 최고 60.0%, 전체 50.0% |
| GPT-6.1 Sol, hard | 최고 설정 50회, 전체 설정 600회 | 최고 56.0%, 전체 45.2% |
| 참가자 세 명, hard, 도구 없음 | 한 사람당 track별로 같은 20문제, 총 120회 선택 | 전체 95.0%, 평균 180 step |
| GPT-6.1 Sol, 전체 난도, 도구 없음 | 기억 방식별 150회, 매번 스무 채 모두 방문 | 기록 없음 28.0%, 텍스트 80.7%, 텍스트와 이미지 81.3% |

사람은 같은 인터페이스와 step 한도에서 무작위로 뽑은 서로 다른 문제 40개를 공통으로 풀었다. 마지막 행에서는 방문한 집의 수를 보면 무엇을 알 수 있는지 살펴볼 수 있다. GPT는 모든 집에 가 봤는데도 텍스트를 제공하자 정확도가 52.7%p 높아졌다. 단순 방문 여부로는 집마다 얼마나 꼼꼼히 살폈는지 알기 어렵다. 전체 step 한도에 도달한 비율도 텍스트를 주자 64%에서 4%로 낮아졌다. 마지막에 선택을 서둘러야 했던 빈도까지 달라진 셈이다. [§5.2](https://arxiv.org/pdf/2608.01456v2#page=4) · [Table 2](https://arxiv.org/pdf/2608.01456v2#page=5) · [Fig. S15](https://arxiv.org/pdf/2608.01456v2#page=19)

### 단서가 기록에서 사라졌을까?

저자들은 최근 이력을 제공한 hard 조건의 오답을 모아 잘못 고른 집이 어떤 요구를 위반했는지 확인했다. 그중 한 조건이라도 반증할 단서를 제출 직전 기록 범위 안에서 관측했다면 그 오답을 in-window로 센다. 시각적으로 확인할 조건은 simulator가 해당 물건이나 마감재, 창이 처음 보인 시점을 표시한다. 이 기준으로 알 수 있는 것은 단서를 볼 기회가 있었다는 데까지다. 텍스트 기록을 작성하며 단서를 통째로 빠뜨렸을 수도 있고 눈앞의 창을 다른 방에 속한 것으로 잘못 판단했을 수도 있다. [§5.3](https://arxiv.org/pdf/2608.01456v2#page=6)

두 API 모델이 틀린 376건 중 76.9%는 그 단서가 최근 기록 범위 안에 있었고, 이미 그 범위를 벗어난 경우는 3.5%였다. 열 모델 전체에서는 각각 59.6%, 11.7%였고 처음부터 단서를 보지 못한 경우가 28.7%였다. 기록 길이를 늘려 직접 되살릴 수 있는 것은 과거에 관측한 근거뿐이다. 별도의 Qwen3.8-27B 실험에서 기록을 75 step에서 200 step으로 늘리자 한 번의 prompt에 쓰는 token은 6,457개에서 11,448개로 늘었고 정확도는 65.3%에서 66.8%가 됐다. 75 step 이후 길이를 한 단계씩 늘린 인접 조건 사이에 Holm 보정을 거쳐도 유의한 차이는 없었다. [Fig. 5](https://arxiv.org/pdf/2608.01456v2#page=6) · [Table S12](https://arxiv.org/pdf/2608.01456v2#page=24)

### 판단을 잘 기록하면 둘러보는 과정도 달라질까?

MeMento 비교에서는 Qwen3.8-27B policy와 집의 순서, step 한도를 고정하고 도구를 사용하지 않았다. 이미 떠난 집에 대한 기억 방식만 바꿨다. 두 번째 실행에서는 학습부터 평가까지 반복했다. 이 표는 **세 난도를 합친 정확도**다. 여기서 나온 72%를 앞서 hard에서 기록한 60%와 바로 비교하면 모델도 시험 범위도 달라진다. [§7.1](https://arxiv.org/pdf/2608.01456v2#page=7) · [Table 3과 §7.2](https://arxiv.org/pdf/2608.01456v2#page=8)

| 떠난 집의 기억 방식 | 1차 실행 | 2차 실행 |
| --- | ---: | ---: |
| 이전 집 기록 없음 | 42.0% | 43.3% |
| 최근 50 step의 텍스트 | 59.3% | 59.3% |
| 집별 텍스트 요약 | 66.7% | 64.0% |
| 조건별 판단을 텍스트로 기록 | 64.7% | 67.3% |
| MeMento | 71.3% | 72.7% |
| Simulator가 판정한 상태를 같은 token 형식으로 제공 | 96.0% | 보고되지 않음 |

두 실행의 평균은 MeMento가 72.0%였고 baseline 중 평균이 가장 높은 조건별 텍스트 기록은 66.0%였다. 6%p는 관측한 평균끼리의 차이다. 저자가 다중 비교를 보정한 뒤 두 실행에서 모두 유의한 개선을 보고한 상대는 최근 50 step의 텍스트다. 조건별 텍스트 기록을 상대로는 그런 결과를 보고하지 않았다. 또 v2의 표본 수 표기가 서로 다르다. §7.1과 §7.2 본문은 Table 3에서 전체 150개 session을 사용하고 시드 세 개로 반복하는 별도 실험에 104개를 골라 썼다고 한다. 정작 Table 3 캡션에는 104개 instance라고 적혀 있다. 여기서는 표의 비율을 인용하고 정답 건수로 환산하지 않았다. [Table 3과 학습 안정성 분석](https://arxiv.org/pdf/2608.01456v2#page=8)

이미 기록한 탐색 경로를 고정하면 기억 방식이 바꿀 수 있는 것은 마지막 선택뿐이다. 같은 관측을 보고 조건별 텍스트 기록으로 고르면 60.7%, MeMento는 67.3%, simulator가 상태 정답을 제공하는 oracle은 83.3%였다. 탐색 도중에도 oracle을 쓰는 simulation에서는 정확도가 96.0%였다. 저자들은 정확한 판단을 일찍 얻으면 다음 방문을 계획할 때도 유리하다고 해석한다. 두 결과의 12.7%p 차이는 이 해석과 부합한다. 다만 고정된 기록만으로는 agent가 어느 장면을 더 보러 갔을지, 그 장면으로 의심스러운 판단을 얼마나 자주 바로잡았을지 알 수 없다. [§7.2, Headroom](https://arxiv.org/pdf/2608.01456v2#page=8)

{% assign alternatives = page.figures[3] %}{% include paper-figure.html figure=alternatives lang="ko" %}

저자들은 일곱 조건에 각각 배정한 자리를 일반 요약 token 여덟 개 또는 용도를 지정하지 않은 soft token 128개로 바꿔 봤다. 해당 비교에서 MeMento는 70.7%, 나머지 두 방식은 각각 44.0%와 28.7%였다. 같은 supervision을 받은 LoRA 기반 텍스트 작성기는 64.7%였다. 각 token에 무엇을 담게 하는지가 중요하다는 해석을 뒷받침한다. 다만 token 수와 기억을 작성하는 방식이 함께 달라져 이 막대들만 보고 적절한 token 개수를 정하기는 어렵다. [Fig. 7과 §7.3](https://arxiv.org/pdf/2608.01456v2#page=8)

## 추가 분석

다른 과제에도 가져갈 만한 설계는 아직 풀지 못한 질문마다 판단을 따로 기록하는 것이다. 필요한 장면이 빠졌다면 다시 살펴볼 이유가 생기고, 확실한 구조적 모순을 찾았다면 그 집을 더 둘러보는 비용을 아낄 수 있다.

**한계(필자의 판단).** 채광의 의미를 미리 정한 predicate로 채점하므로 작은 창 하나가 있는 침실이 실제로 사용자에게 적합한지 확인하지 않아도 정답을 맞힐 수 있다. [Fig. 2](https://arxiv.org/pdf/2608.01456v2#page=4)

**확인 제안.** Unchecked와 doubtful을 합친 조건을 만들어 동일한 탐색 기록에서 먼저 비교한 뒤 자유롭게 탐색할 때도 선택 정확도와 침실 재방문 횟수를 함께 재면 두 상태의 구분이 추가 확인을 유도하는지 살펴볼 수 있다.

### 관련 논문

- [DrillMem은 key frame만으로 소스를 두 번 부었는지 판단할 수 없을 때 원본 영상을 다시 연다.](/paper/p/2612.06747/)
- [MemAP는 동일한 맥락에서 실패했던 행동을 후보에서 제외하고, 연관성이 낮은 과거 근거는 순위에만 반영한다.](/paper/p/2612.38570/)
