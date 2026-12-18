---
layout: paper-brief
nav_exclude: true
section: paper
title: "Smoke Before Fire: Sequential VLA Failure Detection for Timely Robot-Use Agent Intervention"
description: "When should a robot interrupt a VLA? On 66 LIBERO-10 alarms, ReSET with DeepSeek rescued 20 failures and lost eight successes, six on a microwave door."
paper_id: arxiv:2612.24820
permalink: /paper/p/2612.24820/
comment_id: paper-2612.24820
date: 2026-12-16
last_modified_at: 2026-12-18
published_on: 2026-12-15
language: en
comments: true
authors: ["Guiyi Wu", "Zhuzi Cheng", "Siyuan Xu"]
affiliations: ["Zhejiang University", "The Chinese University of Hong Kong, Shenzhen"]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24820v1
aliases: ["ReSET", "Resetting Sequential Evidence Testing", "ReSET-RUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24820v1
summary: "ReSET checks a frozen VLA’s plan before execution and can call a robot-use agent once. Across 66 alarmed LIBERO-10 states, DeepSeek raised success from 14 to 26, but six of seven native successes on the microwave door task were lost."
summary_ko: "ReSET은 고정한 VLA의 계획을 실행 직전에 검사하고 첫 경보에서 한 번만 에이전트에 제어권을 넘긴다. LIBERO-10에서 경보가 울린 66건 중 DeepSeek을 쓰면 성공이 14회에서 26회로 늘었지만, 전자레인지 문을 닫는 과제에서는 원래 성공하던 7건 중 6건을 놓쳤다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.failure-detection, contribution.method, artifact.encoder, family.vla, role.verifier, goal.generalization]
featured_tags: [topic.failure-detection, system.rua, modelname.pi0-5, bench.libero, agent.failure-recovery]
conditions:
  - label: "ReSET · ordered final-denoising latents and a causal LSTM trained on episode outcomes"
    source: "§§3.1–3.4, Eqs. 1–9, Fig. 2 and Appendix C.1"
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, backbone.rnn, fusion.concatenation, role.router, execution.action-chunking, execution.receding-horizon, learning.supervised-learning, traincoverage.multi-task-training, collectionmethod.policy-rollouts, datasource.simulation-data, dataunit.episode, annotation.success-label, split.task-split, issue.shortcut-learning, issue.distribution-shift, repro.hyperparameters]
  - label: "Frozen π₀.₅ · 2,000 LIBERO-10 rollouts · ten tokens per plan and five steps between plans"
    source: "Tables 4 and 6, Appendix C"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero, protocol.offline-evaluation, execution.action-chunking, split.task-split, exposure.held-out, unseen.unseen-task, evalcoverage.multi-task-evaluation]
  - label: "Frozen π₀.₅ · 5,000 RoboTwin-50 rollouts · 32 tokens and 24 steps"
    source: "Tables 4 and 6, Appendix C"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, protocol.offline-evaluation, execution.action-chunking, split.task-split, exposure.held-out, unseen.unseen-task, evalcoverage.multi-task-evaluation]
  - label: "Frozen π₀.₅ · 500 VLABench-10 rollouts · ten tokens and five steps"
    source: "Tables 4 and 6, Appendix C"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.vlabench, protocol.offline-evaluation, execution.action-chunking, split.task-split, exposure.held-out, unseen.unseen-task, scenario.long-horizon, evalcoverage.multi-task-evaluation]
  - label: "Fast-WAM · 2,000 LIBERO-Plus and 4,000 LIBERO-10 rollouts · 32 tokens and ten steps"
    source: "Tables 4 and 6, Appendix F.3"
    tags: [methodrole.proposed-method, family.wam, adapt.frozen-backbone, evalenv.simulation, bench.libero, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, evalcoverage.multi-task-evaluation]
  - label: "Faster-WAM · 2,000 LIBERO-Plus rollouts · 32 tokens and ten steps"
    source: "Tables 4 and 6, Appendix F.3"
    tags: [methodrole.proposed-method, family.wam, adapt.frozen-backbone, evalenv.simulation, bench.libero, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, robust.visual-shift, evalcoverage.multi-task-evaluation]
  - label: "Fast-WAM · 5,000 RoboTwin-50 rollouts · 32 tokens and 24 steps"
    source: "Tables 4 and 6, Appendix E.3"
    tags: [methodrole.proposed-method, family.wam, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, evalcoverage.multi-task-evaluation]
  - label: "Hide-and-Seek · contrastive LSTM on pooled tokens · seven cohorts"
    source: "Appendix C.1 and Tables 1, 6–8"
    tags: [methodrole.baseline, backbone.rnn, objective.contrastive-learning, evalenv.simulation, bench.libero, bench.robotwin-2-0, bench.vlabench, protocol.offline-evaluation, unseen.unseen-task, probe.matched-baseline]
  - label: "SAFE-MLP and SAFE-LSTM · first token only · seven cohorts"
    source: "Appendices C.1–C.2, Tables 1 and 6, Fig. 10"
    tags: [methodrole.baseline, backbone.mlp, backbone.rnn, evalenv.simulation, bench.libero, bench.robotwin-2-0, bench.vlabench, protocol.offline-evaluation, unseen.unseen-task, issue.shortcut-learning]
  - label: "Step-BCE and cosine k-NN · pooled tokens · seven cohorts"
    source: "Appendix C.1 and Tables 1 and 6"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.robotwin-2-0, bench.vlabench, protocol.offline-evaluation, unseen.unseen-task]
  - label: "Threshold replay · same 35 outer folds, development calibration vs retrospective FPR matching"
    source: "Appendix D, Tables 7–10"
    tags: [methodrole.ablation, evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, probe.controlled-ablation, probe.matched-baseline, statistics.confidence-interval, statistics.significance-test, unseen.unseen-task]
  - label: "Loss terms on two cohorts and recurrence variants on three cohorts"
    source: "Figs. 6–7, Tables 5 and 12, Appendices C.3 and E.3"
    tags: [methodrole.ablation, evalenv.simulation, protocol.offline-evaluation, backbone.rnn, probe.controlled-ablation, ablation.data-matched, issue.shortcut-learning]
  - label: "Unassisted π₀.₅ · native branch of each verified LIBERO-10 pair · 780 steps"
    source: "§4.3, Table 3 and Fig. 1"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, evalenv.simulation, bench.libero, sim.mujoco, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "ReSET-RUA · first alarm in LIBERO-10 · Fast-RUA tools, external and wrist images, depth and pose"
    source: "Figs. 1 and 9, Algorithm 1, §4.3 and Appendix B.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, system.rua, agent.tool-use, agent.failure-recovery, agent.self-verification, agent.replanning, role.router, role.executor, evalenv.simulation, sim.mujoco, bench.libero, modality.language, cameraview.multi-view, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, probe.counterfactual-test, robust.recovery-trial, scenario.multi-stage, task.pick-and-place, object.articulated-object, topic.contact-rich-manipulation, metric.success-rate, goal.success-improvement]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.depth, origin.simulated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.planner-input]
  - label: "MiniMax-M4 · 50 verified LIBERO-10 first-alarm pairs on four tasks · 23 completions"
    source: "Table 3, Figs. 8–9 and §4.3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.rua, agent.failure-recovery, evalenv.simulation, sim.mujoco, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "DeepSeek · 66 verified LIBERO-10 first-alarm pairs on four tasks · 26 completions"
    source: "Table 3, Figs. 8–9 and §4.3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.rua, agent.failure-recovery, evalenv.simulation, sim.mujoco, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "ReSET monitor alone · throughput over 105,979 decisions on one A800"
    source: "§4.2, PDF p. 7"
    tags: [methodrole.proposed-method, metric.throughput, metric.memory-footprint, goal.compute-efficiency]
figures:
  - image: /paper/p/2612.24820/images/moka-pot.png
    alt:
      en: "A pending action chunk reaches ReSET. Below, two continuations of the same moka pot scene diverge at step 270."
      ko: "ReSET이 실행 직전 action chunk를 검사한다. 아래에는 270 step의 모카포트 장면에서 갈라진 두 실행이 보인다."
    caption:
      en: "Read the bottom row from the middle outward. On the left, the pot stays on the counter. On the right, the gripper lifts it onto the stove. The upper curve illustrates the alarm rule."
      ko: "맨 아래 중앙에서 양쪽으로 따라간다. 왼쪽은 모카포트가 조리대에 남고, 오른쪽은 그리퍼가 들어 올려 화구 위에 놓는다. 위쪽 곡선은 경보 규칙을 설명하는 예시다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.24820v1#page=3
  - image: /paper/p/2612.24820/images/reset.png
    alt:
      en: "Three views of the projected plan feed a causal LSTM. A running score feeds training, threshold calibration and online testing."
      ko: "계획에서 뽑은 세 벡터가 causal LSTM에 들어가고, 누적 점수가 학습과 문턱값 보정 및 실행 중 판정에 쓰인다."
    caption:
      en: "Follow the arrows out of the blue box. Training subtracts log t. At execution the blue curve crosses the fixed dashed line using the unadjusted score."
      ko: "파란 상자에서 나가는 화살표를 따라가면 학습 때는 log t를 뺀다. 실행할 때는 파란 곡선이 원래 점수로 고정된 점선을 넘는지 본다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.24820v1#page=4
  - image: /paper/p/2612.24820/images/alarm-traces.png
    alt:
      en: "Four recorded episodes scored by ReSET, Hide-and-Seek and SAFE-MLP. A star marks the brief crossing on a successful run in row D."
      ko: "녹화한 네 episode를 ReSET, Hide-and-Seek, SAFE-MLP로 평가한 곡선. D행 별표는 성공 도중 잠시 문턱을 넘은 시점이다."
    caption:
      en: "Follow each row across detectors. The dashed lines are thresholds and the symbols mark first alarms. The remaining trace comes from the uninterrupted rollout. Only the middle column uses a logarithmic axis."
      ko: "같은 행에서 점선 문턱과 첫 경보 기호를 가로로 비교한다. 경보 뒤의 곡선은 개입 없이 끝까지 실행한 기록이다. 가운데 열만 세로축이 로그 눈금이다."
    locator: "Fig. 12 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.24820v1#page=21
  - image: /paper/p/2612.24820/images/tasks.png
    alt:
      en: "For both agents success rises on the basket task and falls when the gripper must close a microwave door."
      ko: "두 에이전트 모두 바구니 과제에서 성공률이 오르고 전자레인지 문을 닫는 과제에서 떨어진다."
    caption:
      en: "Compare each colored marker to its own open circle. The two agents have different sets of verified pairs. The overlapping markers on the moka pot row conceal two rescues and two losses with DeepSeek."
      ko: "색이 있는 점과 같은 줄의 빈 원을 비교한다. 에이전트마다 검증한 쌍이 다르다. 모카포트 행에서 DeepSeek의 두 점은 겹치지만, 성공으로 바뀐 2건과 실패로 바뀐 2건이 있었다."
    locator: "Fig. 9 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.24820v1#page=8
---

## At a Glance

- **Problem.** A robot that takes longer to succeed can look increasingly likely to fail if its monitor keeps adding small positive risks.
- **Contribution.** ReSET (Resetting Sequential Evidence Testing) checks each new plan from a frozen vision-language-action policy (VLA) before the robot moves. The first alarm gives a robot-use agent (RUA) one chance to intervene.
- **Novelty.** The monitor keeps the order of future actions, measures changes from two earlier plans and lets later evidence reduce a running score. It learns from one outcome per episode.
- **Evidence.** In LIBERO-10 simulation, DeepSeek intervention turned 20 failures into successes and eight successes into failures across 66 paired alarm states. Success rose from 21.2% to 39.4%.
- **Limitation.** Six of the eight losses came from closing a microwave door. The experiment measures the effect of intervening once an alarm has fired, leaving the gain over all starts unknown.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A moka pot and two continuations of step 270

In LIBERO-10 task 2, trial 25, the arm has to turn on the stove and put a moka pot on it. At simulator step 270, the pot is still on the counter. The policy has already computed its next moves. If the robot executes them first and checks for trouble afterward, the agent will face a different scene. So the authors save the state here and ask what happens if the robot goes ahead and what happens if it pauses to ask for help. [Fig. 1](https://arxiv.org/pdf/2612.24820v1#page=3)

A simulator step and a policy decision count different events. Frozen π₀.₅ takes the task instruction and camera views, plans ten actions, executes the first five if cleared, then observes the scene again. The first decision happens before any motion. After 54 such intervals, the robot has taken 270 steps and is on decision 55. ReSET gets one update per decision, while the pending action chunk is still waiting. [§3.1](https://arxiv.org/pdf/2612.24820v1#page=3) · [Table 4](https://arxiv.org/pdf/2612.24820v1#page=15)

### How a change of plan becomes evidence

At the final denoising step, the policy produces a vector of 1,024 numbers for each future action. These internal vectors retain the order in which the robot plans to act. A hook into the policy must expose them to ReSET. A log of gripper positions alone would lack this input. [TRACE reads attention between action tokens](/paper/p/2612.06941/) and scores uninterrupted runs. ReSET reads the token vectors themselves and also tests what happens when an alarm changes who acts. The papers do not compare the two detectors head to head.

For the moka pot, the following calculation runs once per ten-token plan. When the horizon H increases to 32 tokens, the LSTM receives 24H = 768 numbers and has 8H = 256 hidden units. [Eqs. 2–5](https://arxiv.org/pdf/2612.24820v1#page=3) · [Appendix C.1](https://arxiv.org/pdf/2612.24820v1#page=14)

| Operation | Input and output for this trial |
| --- | --- |
| Normalize and project | Standardize the 10 × 1,024 matrix with statistics from the first 12 decisions of training runs. Apply the same linear map to each row to get 10 × 8. |
| Preserve the order | Lay the rows end to end to get an 80-dimensional plan vector hₜ. Cache the first vector and the most recent one. |
| Compare plans | Concatenate hₜ, hₜ − h₁ and hₜ − hₜ₋₁. Both differences start at zero. At decision 55 the references are decisions 1 and 54. |
| Update memory | A single-layer causal LSTM with 80 hidden units receives 240 numbers and its cached state. A linear readout gives uₜ. The increment ℓₜ = 2 tanh(uₜ) lies between −2 and 2. |

These differences reveal changes on two timescales. A slow drift can leave successive plans almost identical while the accumulated displacement from the first plan grows large. A sudden return to the first plan can do the reverse. Both changes reach the LSTM directly. The paper gives the decision time for this trial but no numerical sequence of increments or diagnosis of a particular grasp error. [Appendix F.2](https://arxiv.org/pdf/2612.24820v1#page=24)

ReSET starts the Shiryaev–Roberts statistic at R₀ = 0 and updates it as Rₜ = (1 + Rₜ₋₁) exp(ℓₜ). The added one lets a new sequence of evidence start at every decision. Multiplication also scales all the evidence carried in. For an illustrative calculation, two increments of −1 reduce the contribution of the old state to about 14% of its previous value. New terms still enter, and the LSTM keeps its memory. In code, start S at minus infinity and compute `S = logaddexp(0, S) + ℓ` to track log R without exponentiating a large score. [Proposition A.1](https://arxiv.org/pdf/2612.24820v1#page=11) · [Eq. 12](https://arxiv.org/pdf/2612.24820v1#page=12)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="en" %}

### Why the training score changes at execution

Imagine every increment is zero. R then equals the number of decisions, so a detector trained on its final value could learn that long runs tend to fail. In the recorded π₀.₅ LIBERO-10 data, median duration is 53 decisions on successes and 104 on failures. Training subtracts log t from Sₜ to form qₜ. In this example q stays at zero for either duration. [Appendix A.3](https://arxiv.org/pdf/2612.24820v1#page=13) · [Table 4](https://arxiv.org/pdf/2612.24820v1#page=15)

Only the monitor learns. Class-balanced binary cross-entropy pushes the final q up for a failure and down for a success. Each earlier increment affects every sequence ending at the last decision that contains it. With neutral increments, the sensitivity of the final q to decision s is s/T for a run of length T. A late rise can therefore explain a failure without assigning every early action a failure target. [Proposition A.3](https://arxiv.org/pdf/2612.24820v1#page=12)

Two penalties each get weight 0.1. At each decision, take the mean of exp(ℓ) over successful runs still active, then square the positive part of its logarithm. Average this over decisions to discourage sustained growth on normal runs. Separately, average softplus(q) over each successful run and then over runs, so an early spike still costs something even if the final score is low. The authors train for 300 epochs with AdamW, learning rate 0.0005, weight decay 0.1 and balanced batches of 64. These penalties provide no guaranteed false alarm rate on new tasks. [Eqs. 6–8](https://arxiv.org/pdf/2612.24820v1#page=4) · [Remark A.4](https://arxiv.org/pdf/2612.24820v1#page=13) · [Training details](https://arxiv.org/pdf/2612.24820v1#page=14)

At execution, testing q against a constant h would require R to exceed t exp(h). Later changes would require more evidence. ReSET tests S directly, passing the plan when S ≤ h and flagging the first S > h. To set h, the authors divide development tasks into eight groups and score each group with a monitor trained on the other seven. Each successful run supplies its peak S. Each task with successes gets equal total weight, split among those runs. The default rule takes a finite-sample corrected 80th percentile and raises it to zero if negative. This keeps the boundary away from the compressed scores near −1.855 that repeated increments near −2 produce. For each test split, the authors then train one monitor on all its development tasks and hold the threshold fixed during each run. [Eq. 9](https://arxiv.org/pdf/2612.24820v1#page=4) · [Appendix B.1](https://arxiv.org/pdf/2612.24820v1#page=13)

### What the agent can do with the first alarm

At decision 55 the score first exceeds the threshold, so the intervention branch discards the pending chunk before the arm moves. The agent receives three earlier pairs of external and wrist images, the current high-resolution pair, end-effector pose, gripper opening, instruction and step budgets. It can return `continue_vla` without moving if the scene looks sound. Otherwise it can use the Fast-RUA tools to locate an object with SAM3 and depth, map a pixel to a world point and issue motion and gripper commands through a Python sandbox. After each action it checks new images and the execution report. It has no access to hidden simulator state. [Algorithm 1](https://arxiv.org/pdf/2612.24820v1#page=4) · [Appendix B.2](https://arxiv.org/pdf/2612.24820v1#page=14)

In the intervention branch of trial 25, the gripper makes contact at step 367, lifts the pot at 381 and places it on the stove at 424. The simulator declares success. From the same initial alarm state, unassisted π₀.₅ is still short of the goal at 424 and fails by the common limit of 780 steps. If an intervention ends with the task incomplete, whether the agent declined to move, corrected part of the scene or ran out of allotted actions, π₀.₅ replans from the current scene for the remaining steps. No second takeover is allowed. [Fig. 1](https://arxiv.org/pdf/2612.24820v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.24820v1#page=7)

## Evidence

### How much of the run was left at the first alarm?

The detection study replays 20,500 simulated rollouts from 150 task–policy pairs. LIBERO-Plus contributes 2,000 each for Fast-WAM and Faster-WAM. LIBERO-10 adds 2,000 for π₀.₅ and 4,000 for Fast-WAM. RoboTwin-50 contributes 5,000 each for π₀.₅ and Fast-WAM, and VLABench-10 contributes 500 for π₀.₅. Each of five outer folds sets aside 20% of tasks for testing, outside training and threshold selection. The authors pool predictions within each benchmark–policy combination, then give these seven cohorts equal weight. [Table 4 and Eq. 18](https://arxiv.org/pdf/2612.24820v1#page=15)

An alarm on a successful run counts against the detector even if the score soon drops. The false positive rate (FPR) is the fraction of successful runs with any alarm. On a failed run the detector earns the fraction of decisions left at the first alarm, with zero credit for a miss or a final-decision alarm. Average this credit over all failures to obtain C. Time-weighted accuracy (TWA) gives equal weight to C and the fraction of successes left undisturbed, 1 − FPR.

In the failed RoboTwin example below, ReSET alarms at decision 8 of 17 and earns 9/17. SAFE-MLP earns 4/17 at decision 13. Hide-and-Seek earns 16/17 by firing at decision 1. In the successful LIBERO-10 example in row D, only ReSET makes a mistake, briefly crossing at decision 13 of 20. What the robot would have done after an intervention cannot be read from these curves. [Appendix E.1](https://arxiv.org/pdf/2612.24820v1#page=21)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="en" %}

### Why the false alarm ranking reverses

SAFE-MLP adds positive risks from the first token. Among the 14,528 successes, its mean FPR climbs from 8.6% in the shortest quarter of each cohort to 67.2% in the longest. Default ReSET still alarms on 27.2% in that longest quarter. Removing the training length correction on Faster-WAM LIBERO-Plus cuts FPR from 17.6% to 4.9%, but delays the average true alarm from decision 14.9 to 32.4 and reduces TWA from 79.5% to 72.3%. [Fig. 10 and Table 5](https://arxiv.org/pdf/2612.24820v1#page=16)

Hide-and-Seek uses a contrastive LSTM on averaged tokens. The authors replay each detector’s fixed scores from all 35 outer folds and change how the threshold is calibrated. The default Hide-and-Seek boundary varies with time. Matching the fixed rule gives it a floor of 0.5 in probability space, corresponding to zero on the ReSET log scale. [Tables 7–8](https://arxiv.org/pdf/2612.24820v1#page=18)

| Offline replay across seven cohorts | FPR | Credit C | TWA |
| --- | ---: | ---: | ---: |
| ReSET · fixed threshold with floor | 12.69% | 51.81% | 69.56% |
| Hide-and-Seek · default time-varying band | 37.27% | 58.03% | 60.38% |
| Hide-and-Seek · fixed threshold with floor | 4.79% | 34.87% | 65.04% |

With the default rules, ReSET wins on how often it leaves successes alone, even though Hide-and-Seek earns more credit on failures. With the same calibration rule, Hide-and-Seek raises fewer false alarms but detects only 9.91% of failures by decision 12 against 27.76% for ReSET. ReSET now gains 16.94 percentage points in failure credit and gives up 7.90 points in specificity. Halving the difference gives the remaining 4.52-point TWA advantage.

A second comparison uses test outcomes to match the *observed* FPR retrospectively. At 10% FPR the TWA gap shrinks to 0.54 points, with a 95% task-cluster bootstrap interval from −1.05 to +3.52. The intervals against Hide-and-Seek include zero at all four targets from 5% to 20%. That analysis requires labels unavailable when the robot decides. [Table 9](https://arxiv.org/pdf/2612.24820v1#page=19) · [Table 10](https://arxiv.org/pdf/2612.24820v1#page=20)

A separate test helps isolate the update rule. On 7,500 simulated rollouts from three cohorts the authors keep the ordered inputs, LSTM, bounded increments and training budget fixed. At a retrospectively matched 10% FPR, TWA is 69.18% for ReSET, 65.59% for Page CUSUM, which clips the updated score at zero, and 69.11% when the clipping happens *before* adding the signed increment. Allowing a negative score recovers most of the gap with a simpler update. [Appendix E.3](https://arxiv.org/pdf/2612.24820v1#page=22) · [Table 12](https://arxiv.org/pdf/2612.24820v1#page=23)

### Who finished the task, and which outcomes changed?

The closed-loop experiment uses four LIBERO-10 tasks. The two branches of a pair start from the same MuJoCo state at the first alarm. Each has a limit of 780 steps counted from the start of the episode. The native branch continues π₀.₅. The other can call the agent once. The table counts final successes and separates the two directions in which a result can change. The percentage-point differences follow the rounding in the paper. [Table 3](https://arxiv.org/pdf/2612.24820v1#page=7) · [§4.3 and Fig. 8](https://arxiv.org/pdf/2612.24820v1#page=8)

| Simulated intervention | Native → assisted | Saved / lost | Success rate change |
| --- | ---: | ---: | ---: |
| MiniMax-M4 · all verified pairs | 10/50 → 23/50 | 19 / 6 | +26.0 pp |
| DeepSeek · all verified pairs | 14/66 → 26/66 | 20 / 8 | +18.2 pp |
| DeepSeek · cheese and sauce into basket | 0/18 → 13/18 | 13 / 0 | +72.2 pp |
| DeepSeek · mug and pudding | 2/16 → 7/16 | 5 / 0 | +31.2 pp |
| DeepSeek · moka pot | 5/14 → 5/14 | 2 / 2 | 0.0 pp |
| DeepSeek · mug in microwave and close door | 7/18 → 1/18 | 0 / 6 | −33.3 pp |

DeepSeek’s 26 successes admit two different breakdowns. Twenty native failures became successes and six native successes survived. Separately, the agent itself finished 20 tasks and π₀.₅ finished six after control returned. The equal counts do not tell us which rescued trials needed a handback. MiniMax-M4 finished 18 directly and π₀.₅ finished five more. The verified sets differ in size, so each gain measures how an agent performed relative to its own native branch.

{% assign tasks = page.figures[3] %}
{% include paper-figure.html figure=tasks lang="en" %}

The moka pot example shows how one rescue works. In the DeepSeek subset for that task, two rescues exactly offset two losses. On the door task both agents lost successes, including three of four native successes with MiniMax-M4. The authors attribute the losses to coarse motion primitives disturbing the fine contact needed to push the door shut after inserting the mug. The study reports no physical robot trials or timestamps for the onset of a physical fault. [§4.3 and Conclusion](https://arxiv.org/pdf/2612.24820v1#page=8)

The authors timed the monitor alone at 0.147 seconds for 105,979 decisions on one A800. The time between the alarm and a corrective motion also depends on the agent, its tools and the robot. That delay remains unmeasured here. [§4.2](https://arxiv.org/pdf/2612.24820v1#page=7)

## Further Analysis

ReSET gives a robot a specific moment to reconsider its next move, and the paired branches make the cost of interrupting a viable plan measurable.

**Limitation (my reading).** Since [Table 3](https://arxiv.org/pdf/2612.24820v1#page=7) starts at ReSET alarms, it cannot tell us whether choosing this trigger improves success over a different trigger across all starts.

**Proposed check.** Run the same agent with ReSET and Hide-and-Seek on matched initial scenes, set both thresholds on development tasks, and count gains and losses across every start, including silent episodes, with door closing reported separately.

### Related Papers

- [How Tripwire interrupts motion when a person intervenes](/paper/p/2611.27182/)
- [How FMSA detects moments that need human intervention](/paper/p/2612.26338/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 매 순간 작은 양의 위험도를 더해 가면 결국 성공할 동작도 오래 걸린다는 이유로 경보가 울릴 수 있다.
- **기여.** ReSET(Resetting Sequential Evidence Testing)은 가중치를 고정한 vision-language-action policy(VLA)의 새 계획을 실행 직전에 검사한다. 첫 경보가 울리면 robot-use agent(RUA)에 한 번 개입할 기회를 준다.
- **Novelty.** 앞으로 할 동작의 순서를 보존한 채 두 시점의 계획과 비교하고, 이후에 정상적인 신호가 들어오면 누적 점수를 낮출 수 있다. 학습에 필요한 정답은 episode당 최종 성패 하나다.
- **검증.** LIBERO-10 시뮬레이션에서 경보가 울린 66개 상태를 각각 두 갈래로 실행했다. DeepSeek이 개입하면 실패 20건이 성공으로, 성공 8건이 실패로 바뀌어 성공률이 21.2%에서 39.4%로 올랐다.
- **한계.** 놓친 성공 8건 중 6건이 전자레인지 문을 닫는 과제에서 나왔다. 경보가 울린 경우에만 개입 효과를 측정해 전체 시도에서의 개선 폭은 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 270 step을 마친 뒤 모카포트는 어디로 갔나

LIBERO-10의 2번 과제, 25번째 시도에서 로봇 팔은 레인지를 켜고 그 위에 모카포트를 올려야 한다. 시뮬레이터에서 270 step이 지났을 때 모카포트는 여전히 조리대에 있다. Policy는 이미 다음 동작을 계산했다. 그 동작을 실행한 뒤 문제를 확인하면 에이전트가 넘겨받는 장면부터 달라질 수 있다. 저자들은 이 시점의 상태를 저장해 그대로 진행한 경우와 실행을 보류하고 도움을 요청한 경우를 각각 끝까지 지켜봤다. [그림 1](https://arxiv.org/pdf/2612.24820v1#page=3)

시뮬레이터의 step 수와 policy가 계획을 세운 횟수를 구분해야 한다. π₀.₅는 지시문과 카메라 영상을 받아 앞으로 할 동작 열 개를 한 묶음으로 계획한다. 이 action chunk가 검사를 통과하면 앞의 다섯 동작을 실행하고 장면을 다시 관측한다. 첫 판단은 로봇이 움직이기 전이다. 이 과정을 54번 거치면 270 step이 지나고 이제 55번째로 계획을 세운다. ReSET은 새 계획이 나올 때마다 그중 한 동작도 실행하기 전에 점수를 한 번 갱신한다. [§3.1](https://arxiv.org/pdf/2612.24820v1#page=3) · [표 4](https://arxiv.org/pdf/2612.24820v1#page=15)

### 계획이 달라졌다는 사실을 어떻게 읽나

마지막 denoising step에서 policy는 앞으로 할 동작 하나마다 1,024차원 벡터를 만든다. 이 내부 벡터에는 어느 동작을 먼저 실행할지 순서가 있다. ReSET을 붙이려면 policy에서 이 벡터들을 꺼낼 수 있어야 한다. 그리퍼의 위치만 저장한 로그로는 입력이 부족하다. 비슷한 문제를 다룬 [TRACE는 action token 사이의 attention을 읽고](/paper/p/2612.06941/) 끝까지 실행한 기록에 경보를 표시한다. ReSET은 token 벡터 자체를 읽고 경보가 울렸을 때 실행 주체를 바꾸는 실험도 했다. 두 연구 사이에 직접 성능 비교는 없다.

모카포트 사례에서는 token 열 개로 이뤄진 계획마다 아래 계산을 한 번 한다. Policy와 과제에 따라 한 계획에 담긴 token 수 H가 32개인 실험도 있다. 이때 LSTM은 24H = 768개 값을 입력받고 8H = 256차원 hidden state를 유지한다. [식 2–5](https://arxiv.org/pdf/2612.24820v1#page=3) · [부록 C.1](https://arxiv.org/pdf/2612.24820v1#page=14)

| 연산 | 모카포트 사례의 입력과 출력 |
| --- | --- |
| 정규화와 차원 축소 | 학습용 실행 기록의 첫 12회 판단에서 구한 평균과 표준편차로 10 × 1,024 행렬을 표준화한다. 각 행에 같은 선형 변환을 적용해 10 × 8 행렬을 얻는다. |
| 순서 보존 | 행을 순서대로 이어 붙여 80차원 계획 벡터 hₜ를 만든다. 최초 벡터와 가장 최근 벡터를 기억한다. |
| 계획 비교 | hₜ, hₜ − h₁, hₜ − hₜ₋₁을 이어 붙인다. 첫 판단에서는 두 차이가 모두 0이다. 55번째에는 최초 계획과 54번째 계획을 각각 기준으로 삼는다. |
| 기억 갱신 | 1층 causal LSTM이 240개 값과 직전까지 기억한 상태를 받아 80차원 hidden state를 갱신한다. 선형 층을 거친 값 uₜ로부터 −2와 2 사이의 증분 ℓₜ = 2 tanh(uₜ)를 계산한다. |

비교 기준을 두 개 두는 이유는 변화를 보는 시간 폭이 다르기 때문이다. 계획이 조금씩 밀리면 이웃한 두 계획은 거의 같아도 처음 계획과는 멀어질 수 있다. 반대로 갑자기 처음 계획 근처로 돌아오면 직전 계획과 차이가 커진다. LSTM은 두 차이를 모두 직접 받는다. 저자들은 모카포트 사례의 경보 시점을 밝혔지만 매 시점의 증분 수치나 어떤 파지 오류가 경보의 원인이었는지는 제시하지 않았다. [부록 F.2](https://arxiv.org/pdf/2612.24820v1#page=24)

ReSET은 Shiryaev–Roberts 통계량을 R₀ = 0에서 시작해 Rₜ = (1 + Rₜ₋₁) exp(ℓₜ)로 갱신한다. 매번 더하는 1 덕분에 어느 시점부터든 새로운 이상 징후가 누적될 수 있다. 뒤에 곱하는 항은 이전에 쌓인 증거의 영향도 바꾼다. 예를 들어 증분이 두 번 연달아 −1이면 두 번의 갱신 전부터 쌓여 있던 값의 기여분은 약 14%만 남는다. 그사이 더해진 항은 따로 남고 LSTM의 기억도 유지된다. 구현할 때는 S를 음의 무한대로 초기화하고 `S = logaddexp(0, S) + ℓ`로 log R을 갱신하면 큰 점수에 직접 지수함수를 적용할 필요가 없다. [명제 A.1](https://arxiv.org/pdf/2612.24820v1#page=11) · [식 12](https://arxiv.org/pdf/2612.24820v1#page=12)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="ko" %}

### 학습할 때와 실행할 때 왜 다른 점수를 쓰나

모든 증분이 0이라고 가정해 보자. R은 지금까지 판단한 횟수와 정확히 같아진다. 이 값을 마지막에 그대로 채점하면 감지기는 오래 걸릴수록 실패하기 쉽다는 단서만 익힐 수 있다. 실제 LIBERO-10의 π₀.₅ 기록에서 성공할 때의 판단 횟수 중앙값은 53회, 실패할 때는 104회다. 학습 중에는 Sₜ에서 log t를 뺀 qₜ를 쓴다. 앞의 예에서는 53회든 104회든 q가 0으로 유지된다. [부록 A.3](https://arxiv.org/pdf/2612.24820v1#page=13) · [표 4](https://arxiv.org/pdf/2612.24820v1#page=15)

학습하는 부분은 감지기뿐이다. 성공과 실패에 같은 비중을 주는 binary cross-entropy loss로 실패한 episode의 마지막 q는 높이고 성공한 episode의 마지막 q는 낮춘다. 마지막 판단에서 거꾸로 한 시점씩 늘려 가며 구간을 잡으면 각 증분은 자신을 포함한 모든 구간을 통해 마지막 점수에 영향을 준다. 전체 판단 횟수가 T이고 증분이 모두 0이면 s번째 증분에 대한 마지막 q의 미분값은 s/T다. 따라서 실패한 시도의 초반 동작에 일일이 실패 정답을 붙이지 않아도 후반에 치솟은 증거가 최종 실패를 설명할 수 있다. [명제 A.3](https://arxiv.org/pdf/2612.24820v1#page=12)

두 가지 규제항의 가중치는 각각 0.1이다. 첫째, 각 시점까지 계속 진행 중이던 성공 사례들에서 exp(ℓ)의 평균을 구한다. 평균에 로그를 취하고 양수인 부분만 제곱한 뒤 여러 시점에 걸쳐 평균하면 정상 실행에서 점수가 계속 불어나는 것을 억제할 수 있다. 둘째, 성공 사례마다 softplus(q)를 시간에 따라 평균한 뒤 사례 간 평균을 낸다. 덕분에 끝에 점수가 낮아져도 중간에 한 번 치솟으면 loss가 커진다. 저자들은 성공과 실패 수를 맞춰 batch당 64개씩 넣고 AdamW로 300 epoch 학습했다. Learning rate는 0.0005, weight decay는 0.1이다. 두 규제항만으로 새 과제의 오경보율이 보장되지는 않는다. [식 6–8](https://arxiv.org/pdf/2612.24820v1#page=4) · [비고 A.4](https://arxiv.org/pdf/2612.24820v1#page=13) · [학습 설정](https://arxiv.org/pdf/2612.24820v1#page=14)

실행할 때도 q를 고정 문턱값 h와 비교하면 R이 t exp(h)를 넘어야 경보가 울린다. 뒤늦게 시작된 이상 징후일수록 더 높은 문턱을 넘어야 하는 셈이다. 그래서 ReSET은 실행 중 S를 h와 직접 비교한다. S ≤ h이면 계획을 통과시키고 처음으로 S > h가 될 때 경보를 낸다. 저자들은 개발용 과제를 여덟 그룹으로 나누고 각 그룹의 실행 기록을 나머지 일곱 그룹으로 학습한 감지기로 채점한다. 성공한 각 실행에서 S의 최댓값을 뽑는다. 성공 사례가 있는 과제에 같은 비중을 주고, 각 과제의 가중치를 그 안에서 성공한 횟수로 나눠 개별 사례에 배분한다. 기본 규칙에서는 표본 수를 보정한 80백분위수를 구해 음수이면 0으로 올린다. 증분이 계속 −2 근처에 있을 때 점수가 −1.855 부근에 몰리므로 이 좁은 범위에 문턱값이 놓이는 것을 피한다. 마지막에는 개발용 과제 전체로 감지기 하나를 학습하고 앞서 정한 문턱값을 평가 내내 유지한다. [식 9](https://arxiv.org/pdf/2612.24820v1#page=4) · [부록 B.1](https://arxiv.org/pdf/2612.24820v1#page=13)

### 첫 경보에서 에이전트가 넘겨받는 것

55번째 판단에서 점수가 처음 문턱값을 넘자 개입을 허용한 실험에서는 팔이 움직이기 전에 대기 중인 action chunk를 폐기한다. 에이전트에는 이전 세 시점의 외부·손목 카메라 영상 쌍과 현재의 고해상도 영상 한 쌍, 말단의 위치와 자세, 그리퍼가 벌어진 간격, 지시문과 동작 한도가 주어진다. 진행 상황이 정상으로 보이면 한 번도 움직이지 않고 `continue_vla`를 반환할 수 있다. 수정이 필요하면 Fast-RUA 도구에서 SAM3와 depth를 이용해 물체를 찾고, 픽셀을 공간 좌표로 바꿔 Python 실행 환경에서 이동과 그리퍼 동작을 명령한다. 매번 새 영상과 실행 결과를 확인한다. 에이전트가 시뮬레이터 내부의 정답 상태를 직접 읽을 수는 없다. [알고리즘 1](https://arxiv.org/pdf/2612.24820v1#page=4) · [부록 B.2](https://arxiv.org/pdf/2612.24820v1#page=14)

25번째 시도에서 에이전트가 개입한 쪽의 그리퍼는 367 step에 모카포트와 접촉하고 381 step에 들어 올린 뒤 424 step에 레인지 위에 놓았다. 이때 시뮬레이터가 성공으로 판정했다. 경보가 울린 똑같은 상태에서 π₀.₅만 계속 실행한 쪽은 424 step에도, 한도인 780 step에도 과제를 끝내지 못했다. 개입이 끝나도 과제가 남았다면 그때의 장면에서 π₀.₅가 다시 계획한다. 에이전트가 곧바로 제어권을 돌려주거나, 일부만 수정하거나, 개입에 할당된 동작을 다 쓴 경우 모두 남은 step만 사용할 수 있다. 두 번째 개입 기회는 없다. [그림 1](https://arxiv.org/pdf/2612.24820v1#page=3) · [§4.3](https://arxiv.org/pdf/2612.24820v1#page=7)

## 검증 결과

### 첫 경보가 울렸을 때 실행 과정이 얼마나 남았나

감지 실험에서는 과제와 policy를 짝지은 150개 조합에서 수집한 시뮬레이션 rollout 20,500건을 재생한다. LIBERO-Plus에서 Fast-WAM과 Faster-WAM이 각 2,000건이다. LIBERO-10은 π₀.₅가 2,000건, Fast-WAM이 4,000건이다. RoboTwin-50은 π₀.₅와 Fast-WAM이 각 5,000건이고 VLABench-10은 π₀.₅가 500건이다. 바깥쪽 5-fold 교차 검증에서 매번 과제의 20%를 평가용으로 남겨 학습과 문턱값 결정에서 제외한다. 각 benchmark와 policy 조합에서 다섯 fold의 예측을 모아 지표를 계산한 뒤 일곱 실험군에 같은 비중을 주고 평균을 낸다. [표 4와 식 18](https://arxiv.org/pdf/2612.24820v1#page=15)

성공한 실행에서 한 번이라도 경보를 냈으면 곧바로 점수가 떨어져도 오경보다. 성공한 실행 중 이런 경우의 비율이 오경보율(FPR)이다. 실패한 실행에서는 첫 경보가 울렸을 때 남아 있는 판단 횟수의 비율만큼 점수를 준다. 놓치거나 마지막 판단에야 경보를 내면 0점이다. 이 점수를 실패한 실행 전체에서 평균한 값을 C라고 한다. 시간 가중 정확도(TWA)는 C와 성공한 실행을 방해하지 않은 비율인 1 − FPR을 절반씩 반영한다.

아래 그림 B행의 RoboTwin 실패 사례에서 ReSET은 17번 중 8번째 판단에서 경보를 내 9/17점을 얻는다. SAFE-MLP는 13번째에 경보를 내 4/17점, Hide-and-Seek은 첫 판단부터 경보를 내 16/17점이다. 반면 D행은 성공한 LIBERO-10 사례다. 여기서는 ReSET만 20번 중 13번째 판단에서 잠시 문턱을 넘어 오경보를 냈다. 이 곡선만으로는 당시 제어권을 넘겼을 때 로봇이 어떻게 움직였을지 알 수 없다. [부록 E.1](https://arxiv.org/pdf/2612.24820v1#page=21)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="ko" %}

### 문턱값을 정하는 규칙을 맞추면 왜 오경보율 순위가 뒤집히나

SAFE-MLP는 각 계획의 첫 token에서 구한 양의 위험도를 더해 간다. 성공한 실행 14,528건을 실험군마다 소요 시간에 따라 넷으로 나누면 가장 짧은 25%에서 평균 FPR은 8.6%인데 가장 긴 25%에서는 67.2%에 달한다. ReSET의 기본 설정도 가장 긴 집단에서는 27.2%에 경보를 냈다. LIBERO-Plus에서 Faster-WAM을 감시할 때 학습 중 길이 보정을 빼 보니 FPR은 17.6%에서 4.9%로 낮아졌다. 하지만 실패를 잡아낸 시점이 평균 14.9번째 판단에서 32.4번째로 늦어져 TWA가 79.5%에서 72.3%로 떨어졌다. [그림 10과 표 5](https://arxiv.org/pdf/2612.24820v1#page=16)

Hide-and-Seek은 한 계획 안의 token을 평균해 contrastive learning으로 학습한 LSTM에 넣는다. 저자들은 일곱 실험군의 바깥쪽 fold 총 35개에서 감지기별 점수를 고정하고 문턱값을 정하는 방식만 바꿔 다시 평가했다. Hide-and-Seek의 기본 문턱값은 시간에 따라 변한다. ReSET과 같은 보정 규칙을 적용할 때는 문턱값의 하한을 ReSET에서는 로그 점수 0으로, Hide-and-Seek에서는 확률 0.5로 둔다. [표 7–8](https://arxiv.org/pdf/2612.24820v1#page=18)

| 시뮬레이션 기록 재생 · 일곱 실험군 평균 | FPR | 실패 감지 점수 C | TWA |
| --- | ---: | ---: | ---: |
| ReSET · 하한을 둔 고정 문턱 | 12.69% | 51.81% | 69.56% |
| Hide-and-Seek · 시간에 따라 달라지는 기본 문턱 | 37.27% | 58.03% | 60.38% |
| Hide-and-Seek · 하한을 둔 고정 문턱 | 4.79% | 34.87% | 65.04% |

각각의 기본 규칙을 쓰면 Hide-and-Seek이 실패 감지에서 더 높은 점수를 받지만 ReSET이 성공할 실행을 덜 방해해 종합 점수에서 앞선다. 같은 보정 규칙을 쓰면 Hide-and-Seek의 오경보가 더 적지만 12번째 판단까지 잡아낸 실패는 전체 실패의 9.91%에 그치고 ReSET은 27.76%다. 이제 ReSET은 실패 감지 점수에서 16.94%p 앞서고 성공한 실행을 그대로 둔 비율에서는 7.90%p 뒤진다. 두 수의 차이를 절반으로 나누면 TWA에서 앞선 4.52%p가 나온다.

다른 비교에서는 평가 결과를 확인한 뒤 실제로 관측된 FPR을 맞췄다. FPR 10%에서 TWA 차이는 0.54%p로 줄고, 과제 단위로 다시 뽑는 bootstrap의 95% 신뢰구간은 −1.05에서 +3.52%p다. Hide-and-Seek과 비교한 5%부터 20%까지 네 지점의 신뢰구간 모두 0을 포함한다. 로봇이 판단하는 시점에는 아직 어느 시도가 성공할지 몰라 이 방식으로 오경보율을 맞출 수 없다. [표 9](https://arxiv.org/pdf/2612.24820v1#page=19) · [표 10](https://arxiv.org/pdf/2612.24820v1#page=20)

누적 점수를 갱신하는 방식만 따로 살핀 실험도 있다. 세 실험군의 시뮬레이션 rollout 7,500건에서 순서를 보존한 입력, LSTM, 증분의 범위와 학습량을 고정했다. 실제 FPR을 사후에 10%로 맞췄을 때 TWA는 ReSET이 69.18%, 갱신한 점수가 음수면 0으로 바꾸는 Page CUSUM이 65.59%다. 그런데 직전 점수만 0 이상으로 만든 뒤 부호가 있는 증분을 더하면 69.11%가 된다. 간단한 갱신식으로도 새 점수가 음수가 될 수 있게 하면 차이가 대부분 사라진다. [부록 E.3](https://arxiv.org/pdf/2612.24820v1#page=22) · [표 12](https://arxiv.org/pdf/2612.24820v1#page=23)

### 누가 끝냈고 어떤 시도의 성패가 바뀌었나

폐루프 실험은 LIBERO-10의 네 과제에서 진행했다. 한 쌍의 실행은 첫 경보가 울린 동일한 MuJoCo 상태에서 출발하고 episode 전체에 780 step이라는 같은 한도를 적용한다. 한쪽에서는 π₀.₅가 계속 실행하고 다른 쪽에서는 에이전트가 한 번 개입할 수 있다. 아래 표는 최종 성공 횟수와 함께 성패가 어느 방향으로 바뀌었는지 보여 준다. 성공률 차이는 저자들이 반올림해 보고한 값을 따랐다. [표 3](https://arxiv.org/pdf/2612.24820v1#page=7) · [§4.3과 그림 8](https://arxiv.org/pdf/2612.24820v1#page=8)

| 시뮬레이션 개입 조건 | π₀.₅ 단독 → 개입 허용 | 실패→성공 / 성공→실패 | 성공률 변화 |
| --- | ---: | ---: | ---: |
| MiniMax-M4 · 검증한 전체 쌍 | 10/50 → 23/50 | 19 / 6 | +26.0%p |
| DeepSeek · 검증한 전체 쌍 | 14/66 → 26/66 | 20 / 8 | +18.2%p |
| DeepSeek · 치즈와 소스를 바구니에 넣기 | 0/18 → 13/18 | 13 / 0 | +72.2%p |
| DeepSeek · 머그와 푸딩 놓기 | 2/16 → 7/16 | 5 / 0 | +31.2%p |
| DeepSeek · 모카포트 올리기 | 5/14 → 5/14 | 2 / 2 | 0.0%p |
| DeepSeek · 전자레인지에 머그를 넣고 문 닫기 | 7/18 → 1/18 | 0 / 6 | −33.3%p |

DeepSeek 조건에서 성공한 26건은 두 가지 기준으로 나눌 수 있다. 원래 실패하던 20건을 성공으로 바꿨고 원래 성공하던 6건을 지켰다. 한편 과제를 끝낸 주체로 보면 에이전트가 직접 마친 것이 20건, 제어권을 돌려받은 π₀.₅가 마친 것이 6건이다. 두 집계의 숫자가 같아도 구해 낸 시도 중 어느 것이 제어권을 돌려준 뒤에야 성공했는지는 알 수 없다. MiniMax-M4에서는 직접 18건을 끝내고 π₀.₅가 5건을 더 마쳤다. 검증한 사례 수가 서로 다르므로 각 에이전트의 개선 폭은 해당 사례에 짝지은 π₀.₅ 단독 실행을 기준으로 읽어야 한다.

{% assign tasks = page.figures[3] %}
{% include paper-figure.html figure=tasks lang="ko" %}

앞서 본 모카포트 사례는 한 번의 개입으로 어떻게 성공할 수 있는지 보여 준다. 이 과제의 DeepSeek 조건에서는 2건을 구해 낸 만큼 2건을 잃었다. 문을 닫는 과제는 두 에이전트 모두 원래 성공하던 시도를 놓쳤다. MiniMax-M4도 기존 성공 4건 중 3건을 놓쳤다. 저자들은 머그를 넣고 문을 밀어 닫을 때 정교한 접촉이 필요한데 에이전트가 쓸 수 있는 거친 동작 단위가 이를 흐트러뜨렸다고 해석한다. 실물 로봇 실험이나 물리적 문제가 실제로 시작된 시각을 기록한 정답은 없다. [§4.3과 결론](https://arxiv.org/pdf/2612.24820v1#page=8)

저자들이 A800 한 대에서 105,979회의 판단을 처리하는 데 0.147초가 걸렸다고 밝힌 부분은 감지기만 측정한 결과다. 경보부터 수정 동작까지는 에이전트와 도구, 로봇에서 걸리는 시간이 더해진다. 이 전체 지연 시간은 보고하지 않았다. [§4.2](https://arxiv.org/pdf/2612.24820v1#page=7)

## 추가 분석

ReSET은 로봇이 다음 동작을 재검토할 시점을 정하고, 그때의 상태에서 두 경로를 실행해 그대로 두면 성공할 계획에 개입한 비용까지 잴 수 있게 한다.

**한계(필자의 판단).** [표 3](https://arxiv.org/pdf/2612.24820v1#page=7)은 ReSET이 경보를 낸 상태에서 시작하므로 전체 시도에서 다른 감지기를 쓸 때보다 성공률이 높아지는지 알 수 없다.

**확인 제안.** 개발용 과제에서 ReSET과 Hide-and-Seek의 문턱값을 정한 뒤 같은 에이전트와 같은 초기 장면에서 각각 실행해, 경보가 없었던 시도까지 포함한 전체에서 얻고 잃은 성공 건수를 세고 문 닫기 결과를 별도로 보고하면 된다.

### 관련 논문

- [Tripwire가 사람의 개입에 맞춰 로봇 동작을 멈추는 방식](/paper/p/2611.27182/)
- [FMSA가 사람의 개입이 필요한 순간을 감지하는 방법](/paper/p/2612.26338/)
