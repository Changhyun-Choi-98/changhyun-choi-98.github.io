---
layout: paper-brief
nav_exclude: true
section: paper
title: "TRACE: Tracking Intra- and Inter-Chunk Evolution via Action-to-Action Attention for VLA Failure Detection"
description: "TRACE tracks attention across robot action chunks to detect failures. With π₀ it reached 0.975 AUC on unseen LIBERO-10 tasks. Recovery remains untested."
paper_id: arxiv:2612.06941
permalink: /paper/p/2612.06941/
comment_id: paper-2612.06941
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Mingxiang Shen, Tianhao Lyu, Yutong Fu, Yuting Chen, Qingchen Li, Guanglei Ding, Jiajia Chen, Yijia Zhang, Guanghui He, Ningyi Xu]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06941v1
aliases: [TRACE, "Tracking Intra- and Inter-Chunk Evolution"]
resource_links: []
summary: "TRACE reads the action-to-action attention that a frozen flow-matching VLA already computes at each replanning step, encodes it with a small CNN and a causal Transformer, and raises a failure alarm when a smoothed score stays above a threshold. On held-out LIBERO-10 tasks its episode AUC was .975 with π₀ and .964 with π₀.₅ against .838 and .897 for the strongest reproduced baseline, at 0.28 ms per replan, but no experiment acts on the alarm."
summary_ko: "TRACE는 frozen flow-matching VLA가 replanning step마다 이미 계산하는 action-to-action attention을 작은 CNN과 causal Transformer로 읽고, smoothing한 score가 threshold 위에 머물면 failure alarm을 낸다. LIBERO-10 held-out task에서 episode AUC는 π₀ .975, π₀.₅ .964로 재현한 최강 baseline(.838, .897)보다 높았고 replan당 0.28 ms가 더 들었지만, alarm으로 실행에 개입한 실험은 없다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, family.vla, role.verifier, goal.compute-efficiency, goal.generalization]
featured_tags: [topic.failure-detection, bench.libero, modelname.pi0-5, unseen.unseen-task, metric.latency]
conditions:
  - label: "TRACE detector · layer-12 action-to-action attention of a frozen flow-matching VLA · CNN and causal Transformer · rollout outcome labels"
    source: "Section 4, Algorithm 1 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, family.vla, mechanism.flow-matching, adapt.frozen-backbone, backbone.cnn, backbone.transformer, learning.supervised-learning, annotation.success-label, collectionmethod.policy-rollouts, dataunit.episode, execution.action-chunking, execution.receding-horizon, repro.hyperparameters]
  - label: "LIBERO-10 simulation · π₀ · tasks 0, 3, 9 held out · TRACE unseen AUC .975"
    source: "Table 1 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, modelname.pi0, evalenv.simulation, bench.libero, datasource.simulation-data, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds]
  - label: "LIBERO-10 simulation · π₀.₅ · tasks 0, 3, 9 held out · TRACE unseen AUC .964 · rule chosen for TWA at FPR ≤ 15%"
    source: "Table 1 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, modelname.pi0-5, evalenv.simulation, bench.libero, datasource.simulation-data, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds]
  - label: "LIBERO-10 simulation · RhinoVLA with a Qwen3-VL backbone · TRACE unseen AUC .966"
    source: "Table 4"
    tags: [methodrole.proposed-method, role.verifier, modelname.qwen3-vl, evalenv.simulation, bench.libero, datasource.simulation-data, protocol.offline-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds]
  - label: "LIBERO-10 simulation · SAFE-LSTM, TDQC and FIPER · bACC-selected rules · TDQC LSTM-TD0 unseen AUC .838 (π₀) and .897 (π₀.₅)"
    source: "Tables 1 and 4, Appendix A"
    tags: [methodrole.baseline, role.verifier, evalenv.simulation, bench.libero, protocol.offline-evaluation, unseen.unseen-task, backbone.rnn, backbone.mlp, statistics.multiple-seeds]
  - label: "LIBERO-10 simulation · training-free Mahalanobis and cosine k-NN embedding baselines"
    source: "Tables 1 and 4"
    tags: [methodrole.baseline, role.verifier, trainstage.training-free, evalenv.simulation, bench.libero, protocol.offline-evaluation, unseen.unseen-task]
  - label: "LIBERO-10 simulation · π₀.₅ · TRACE trained on 500 rollouts · 200 paired test rollouts · AUC .982"
    source: "Table 2, Table 10 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, modelname.pi0-5, evalenv.simulation, bench.libero, exposure.seen, statistics.paired-trials]
  - label: "LIBERO-10 simulation · Robometer-4B-LIBERO external reward model · same 200 rollouts · AUC .968"
    source: "Table 2, Table 10 and Appendix A"
    tags: [methodrole.baseline, role.reward-model, family.vlm, evalenv.simulation, bench.libero, exposure.seen, statistics.paired-trials]
  - label: "Four LIBERO suites · π₀.₅ · one detector trained on all seen tasks · unseen AUC .825 to 1.000"
    source: "Table 3 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, modelname.pi0-5, evalenv.simulation, bench.libero, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, unseen.unseen-task, statistics.multiple-seeds]
  - label: "Real robot · AgiBot manipulator · authors' fine-tuned π₀.₅ · 30 held-out recorded trajectories with 9 failures · TRACE AUC .995"
    source: "Table 5 and Appendix A"
    tags: [methodrole.proposed-method, role.verifier, modelname.pi0-5, evalenv.real-robot, datasource.real-world-data, protocol.offline-evaluation, task.pick-and-place, statistics.multiple-seeds]
  - label: "Real robot · AgiBot · policy weights: π₀.₅ fine-tuned by the authors, kept fixed for detection"
    source: "Section 5.1 and Appendix A"
    tags: [modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.real-robot, datasource.real-world-data]
  - label: "Real robot · AgiBot · SAFE (MLP), TDQC, FIPER, Mahalanobis and cosine k-NN · best AUC .944"
    source: "Table 5"
    tags: [methodrole.baseline, role.verifier, evalenv.real-robot, protocol.offline-evaluation, task.pick-and-place]
  - label: "Length-controlled re-scoring · rollouts truncated to the shortest per-task length · TRACE vs SAFE-MLP"
    source: "Table 11 and Table 16"
    tags: [issue.shortcut-learning, probe.re-evaluation, evalenv.simulation, bench.libero, unseen.unseen-task]
  - label: "Five alternative LIBERO-10 held-out task triples · π₀ and π₀.₅ · all detectors"
    source: "Appendix D, Tables 14 and 15"
    tags: [evalenv.simulation, bench.libero, split.task-split, unseen.unseen-task, statistics.multiple-seeds, probe.re-evaluation]
  - label: "Ablations · hidden state vs attention, CNN vs 21 map statistics, layers 6, 12 and 17, progress head"
    source: "Tables 6–9 and 13"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, statistics.standard-deviation]
  - label: "Label refinement · early-frame loss weighting and one-round EM onset labels · no AUC gain"
    source: "Appendix A"
    tags: [methodrole.ablation, annotation.pseudo-label, dataquality.label-quality, auditoutcome.negative-result]
  - label: "Overhead · RTX 5090 · 0.28 ms per replan, 21 MiB, 25.1 Hz vs 25.2 Hz action rate"
    source: "Section 5.5, Fig. 4, Fig. 6 and Appendix A"
    tags: [methodrole.proposed-method, metric.latency, metric.memory-footprint, metric.policy-frequency, goal.compute-efficiency]
figures:
  - image: /paper/p/2612.06941/images/trace-architecture.png
    alt:
      en: "Three panels: a frozen VLA action expert with one highlighted layer whose action-to-action attention map is passed on, a failure detector with a CNN per map and a causal Transformer over the map sequence, and progress and failure heads with a threshold-crossing alarm."
      ko: "세 패널: 한 layer가 강조된 frozen VLA action expert와 그 layer의 action-to-action attention map, map마다 CNN을 적용하고 map sequence에 causal Transformer를 쓰는 failure detector, progress head와 failure head, threshold를 넘을 때 울리는 alarm."
    caption:
      en: "Read left to right. Only the selected layer's attention leaves the frozen policy. The CNN turns each map into e_t, the causal Transformer turns e_1 … e_t into u_t, and the failure score must stay above τ to raise the alarm. The progress head is an auxiliary output."
      ko: "왼쪽에서 오른쪽으로 읽는다. Frozen policy에서 나오는 것은 선택한 layer의 attention뿐이다. CNN이 map마다 e_t를 만들고, causal Transformer가 e_1 … e_t에서 u_t를 만든다. Failure score가 τ 위에 머물러야 alarm이 울린다. Progress head는 보조 출력이다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.06941v1#page=4"
  - image: /paper/p/2612.06941/images/trace-attention-drift.png
    alt:
      en: "Simulator frames and layer-12 attention maps at four replanning steps of a successful LIBERO rollout (steps 160–240) and of a failing one (steps 440–500), with blue dots on each map."
      ko: "성공한 LIBERO rollout(step 160–240)과 실패한 rollout(step 440–500)의 네 replanning step에서 찍은 simulator 화면과 layer-12 attention map, 각 map 위의 파란 점."
    caption:
      en: "Rows are query actions and columns key actions, with the current step at the upper left. Follow the blue mass centers. In the green successful rollout they move toward the upper-left corner from step to step; in the red failing rollout they stay in almost the same places while the bright bands spread. The two rows come from different tasks."
      ko: "행은 query action, 열은 key action이고 왼쪽 위가 현재 step이다. 파란 질량 중심을 따라가면 된다. 초록색 성공 rollout에서는 step마다 왼쪽 위로 이동하고, 빨간색 실패 rollout에서는 밝은 띠가 퍼지는 동안 거의 같은 자리에 머문다. 두 줄은 서로 다른 task다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.06941v1#page=3"
  - image: /paper/p/2612.06941/images/trace-online-alarm.png
    alt:
      en: "Frames and score curves for a successful LIBERO-10 rollout that ends at step 175 and a failing one that runs past step 500: progress, failure score, its moving average, the threshold τ = 0.98 and a red alarm line near step 270 in the failing rollout."
      ko: "step 175에 끝나는 성공 LIBERO-10 rollout과 step 500을 넘겨 계속되는 실패 rollout의 frame과 score 곡선: progress, failure score와 그 moving average, threshold τ = 0.98, 실패 rollout의 step 270 부근 빨간 alarm 선."
    caption:
      en: "Compare the red failure score with the dotted τ = 0.98 line. In the success it drops early and stays low while progress (green) rises. In the failure it starts high and reaches the line, and the alarm (red vertical line) fires near step 270, about 110 steps after progress stopped rising. The rollout continues after the alarm."
      ko: "빨간 failure score와 점선 τ = 0.98을 비교하면 된다. 성공 rollout에서는 score가 일찍 떨어져 낮게 유지되고 progress(초록)가 오른다. 실패 rollout에서는 score가 높게 시작해 점선에 닿고, progress가 더 오르지 않은 지 약 110 step 뒤인 step 270 부근에서 alarm(빨간 세로선)이 울린다. Alarm 뒤에도 rollout은 계속된다."
    locator: "Fig. 9"
    source: "https://arxiv.org/pdf/2612.06941v1#page=16"
---

## At a Glance

- **Problem.** Detectors that read policy internals, such as SAFE and TDQC, pool each action chunk into one hidden-state vector and lose how the future actions inside a chunk depend on one another. External judges cost much more time: in the authors' measurements the Robometer reward model added 109.0 ms per replanning step, and FIPER, which samples four extra action chunks, added 818.3 ms.
- **Contribution.** TRACE is an online failure detector for a frozen flow-matching VLA. At every replanning step it outputs the probability that the current rollout will end in failure, using only attention that the policy computes anyway.
- **Novelty.** The input is the action-to-action block of one action-expert layer (8 heads × 80 × 80), averaged over the 10 denoising steps. A small CNN summarizes the structure within the chunk, and a causal Transformer tracks how it changes across chunks. An exponential moving average and a k-consecutive threshold rule turn the score into an alarm.
- **Evidence.** On LIBERO-10 with tasks 0, 3 and 9 held out, unseen-task AUC / bACC / TWA was .975 / .904 / .674 with π₀ and .964 / .864 / .616 with π₀.₅. TDQC LSTM-TD0, the strongest reproduced baseline, reached .838 / .738 / .592 and .897 / .840 / .678. On 30 recorded real AgiBot trajectories with 9 failures, AUC was .995 against .944. The detector adds 0.28 ms per replan.
- **Limitation.** Every result scores alarms on rollouts that ran to the end, and no experiment stops or recovers the robot after an alarm. For π₀.₅, TRACE's alarm rule was tuned for TWA while the baselines' rules maximized bACC. Truncating rollouts to the shortest per-task length lowered unseen AUC to .598–.779.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

TRACE is trained after the policy and never changes it. It needs three things: rollouts of the same policy labeled by outcome, a hook that records attention inside the action expert, and calibration rollouts for choosing the alarm rule. [Section 4](https://arxiv.org/pdf/2612.06941v1#page=3)

**The monitored policy.** A flow-matching VLA receives camera observations, robot state and a language instruction. Starting from Gaussian noise, it runs 10 Euler steps of a learned velocity field to produce a chunk of 80 future actions. An 18-layer Transformer action expert with 8 attention heads computes the velocity. The robot executes the first 5 actions, and the policy is then called again on a new observation, so replanning happens every 5 environment steps. The paper lists these constants once for its experiments and does not say whether they differ for RhinoVLA. The camera setup, action dimension and origin of the LIBERO checkpoints are not specified in the paper. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

**The signal.** In each self-attention layer, the sub-block whose queries and keys are both action tokens forms an 80 × 80 map per head. Entry (i, j) shows how strongly the action planned for step t+i attends to the action planned for step t+j. Row and column 0 always denote the current step, so an action pair that keeps its coupling moves toward the upper-left corner as execution advances. In Fig. 2, the mass center of layer 12 moves steadily toward that corner in a successful rollout. In a failing rollout it stalls, wanders or slips back while the attention mass spreads. This is a qualitative observation from example rollouts (Fig. 2 and Appendix C). [Section 3](https://arxiv.org/pdf/2612.06941v1#page=3)

{% assign drift = page.figures[1] %}
{% include paper-figure.html figure=drift lang="en" %}

**One replanning step.** Steps 1 and 2 happen inside the policy call, and steps 3 to 6 are TRACE. [Algorithm 1](https://arxiv.org/pdf/2612.06941v1#page=4)

| Step | Input | Output | Details |
| --- | --- | --- | --- |
| 1. Policy forward pass | Observation and instruction | 80-action chunk; layer-12 attention (zero-indexed, of 18) at each of 10 denoising steps | One pass, no extra policy query |
| 2. Map preparation | Recorded attention | z_t, 8 × 80 × 80 | Mean over denoising steps, crop the action block, normalize each head with training-set statistics |
| 3. Intra-chunk CNN | z_t | e_t, 192-D | 3 strided convolution blocks |
| 4. Inter-chunk causal Transformer | e_1 … e_t | u_t | 3 layers with RoPE, attends only to steps 1 … t |
| 5. Two heads | u_t | Failure probability p_fail ∈ [0, 1], progress ρ̂ | Separate MLPs on the shared trunk |
| 6. Alarm rule | p_fail, previous smoothed score, counter | Alarm or none | See below |

Kernel sizes, channel counts, the Transformer width and number of heads, and the MLP sizes are not specified in the paper. The whole detector has 542,562 parameters (0.015% of the policy) and uses 21 MiB of GPU memory. [Section 5.5](https://arxiv.org/pdf/2612.06941v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

**Alarm rule.** The smoothed score is sₜ = α·p_fail + (1 − α)·sₜ₋₁, starting from the first raw score. A counter increases while sₜ > τ and resets otherwise, and the alarm fires when the counter reaches k. Larger τ and k and smaller α make the alarm later and rarer. The rule (τ, k, α) is chosen on calibration rollouts, by default over twelve thresholds from 0.30 to 0.98, k ∈ {1, 2, 3} and α ∈ {1.0, 0.5, 0.3}, by maximizing bACC. The failure probability approaches 0.99 on failing rollouts and sits near a median of 0.35 on successful ones, so useful thresholds are high. The score scale also shifted between training seeds, so each seed is calibrated separately. [Section 4.2](https://arxiv.org/pdf/2612.06941v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10)

**Training.** Only the detector is trained. Every replanning step of a successful rollout gets failure label 0, and every step of a failed rollout gets 1, including early steps before anything has gone wrong. A rollout fails when the task predicate is not satisfied before the timeout. The loss is L_fail + 1 · L_prog + 0.5 · L_mono. L_fail is binary cross-entropy weighted inversely to class frequency. L_prog is a Huber loss with the normalized timestep t/T as the target for ρ̂, applied to successful rollouts only. L_mono = Σₜ max(0, ρ̂ₜ₋₁ − ρ̂ₜ) penalizes decreasing progress. The authors argue that RoPE's relative positions keep the progress head from simply counting steps, but no experiment isolates this. Optimizer, learning rate and batch size are not specified in the paper. [Section 4.3](https://arxiv.org/pdf/2612.06941v1#page=4)

**Training data.** On LIBERO-10, rollouts of the seven seen tasks (1, 2, 4–8) are split 3:1 into training and validation sets, and the three unseen tasks (0, 3, 9) are used only for testing. The paper gives neither the number of training rollouts per policy nor whether failures are the policy's own or induced. For the comparison with Robometer, TRACE trains for 35 epochs on 500 π₀.₅ rollouts (50 per task: 391 successes, 109 failures). On the real robot, 90 recorded trajectories form the training set. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

**Choosing the layer.** The layer is picked by inspecting the maps, with help from a label-free score S(ℓ). Over successful rollouts, it tracks the mass center and the weighted position of the three strongest attention peaks across replanning steps. For each, it multiplies how consistently the point moves toward the upper left (the negated Spearman correlation of its coordinates with time) by how far it moves. Layer 12 scored .790, layer 6 .408 and layer 17 .403. Detectors retrained on these layers reached unseen AUC .787, .643 and .572. The paper does not name the policy or protocol of this ablation, and its layer-12 value is lower than in Table 1. [Section 5.6](https://arxiv.org/pdf/2612.06941v1#page=6) · [Table 8](https://arxiv.org/pdf/2612.06941v1#page=7)

**Following one rollout.** Fig. 9 shows a successful and a failing LIBERO-10 rollout scored by the two-head detector with τ = 0.98. The failing rollout also appears in Fig. 5, which uses (τ, k, α) = (0.98, 3, 0.3). The paper names neither the task nor the policy. Every 5 environment steps the policy produces a new chunk and TRACE receives one new map. In the failing rollout, the failure probability is about 0.77 at step 10 and about 0.97 by step 150. With α = 0.3, the smoothed score follows with a lag. After it has stayed above 0.98 for three consecutive replans, the alarm fires at roughly step 270. The progress estimate rises to about 0.6 by step 160 and then stays flat, which the authors read as a stall. The rollout continues after the alarm to about step 530, and Algorithm 1 only labels the alarm "monitor or halt". In the successful rollout, the failure probability starts near 0.55, falls below 0.2 by step 20 and stays low, while progress climbs to about 0.8 when the task finishes at step 175. These approximate values are read from the plots. [Fig. 5](https://arxiv.org/pdf/2612.06941v1#page=7) · [Fig. 9](https://arxiv.org/pdf/2612.06941v1#page=16)

{% assign trace = page.figures[2] %}
{% include paper-figure.html figure=trace lang="en" %}

**Run-time cost.** On an RTX 5090, TRACE adds 0.28 ms per replan: 0.05 ms to prepare the map and 0.23 ms for detector inference. With five actions per replan, the policy executed actions at 25.1 Hz with TRACE and 25.2 Hz alone. The paper does not say whether this was measured in simulation or on the robot. [Section 5.5](https://arxiv.org/pdf/2612.06941v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

## Evidence

All detectors score the same recorded rollouts at every replan, using only current and past steps, so the policy behaves identically across detectors. Three metrics are reported. **AUC** is the episode-level ROC-AUC of each rollout's maximum score and does not depend on the alarm rule. **bACC** is ½(TPR + TNR) under the deployed rule. **TWA**, taken from FIPER, is ½ × [(sum of 1 − tᵢ/T over detected failures) / (number of failed rollouts) + (successful rollouts without an alarm) / (number of successful rollouts)], where tᵢ is the first alarm time and T the evaluation horizon. A missed failure scores zero, and an alarm near the end scores almost nothing. Rules for all methods are chosen on seen-task validation rollouts and applied unchanged to unseen tasks. [Section 5.2](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

The comparison detectors are SAFE, TDQC (MLP-TD0 and LSTM-TD0), training-free Mahalanobis and cosine k-NN, FIPER and Robometer. SAFE is its LSTM variant in simulation (the official one-layer 256-D LSTM, 1,000 epochs, three seeds) and an MLP reproduction on the robot. SAFE and TDQC read the hidden state at the last denoising step, whereas SAFE's official configuration averages all denoising steps. FIPER combines a random-network-distillation score trained on successful rollouts with the entropy of B = 5 sampled action chunks. Robometer-4B-LIBERO, a released reward model with 4.45B parameters fine-tuned on all LIBERO suites, alarms with a 12-step correlation window, threshold −0.3 and k = 1. Hide-and-Seek has no public code, so its published π₀ numbers are quoted rather than reproduced. [Section 5.1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10)

| Setting | Policy | Rollouts and split | Seeds |
| --- | --- | --- | --- |
| **Simulation · LIBERO-10, main split** | π₀, π₀.₅, RhinoVLA | Seen tasks 1, 2, 4–8 split 3:1 into training and validation. Unseen tasks 0, 3, 9 for testing. | 3 training seeds |
| **Simulation · LIBERO-10, Robometer pairing** | π₀.₅ | All ten tasks seen. Train 500 (391 success, 109 failure), calibrate 50 (42, 8), test 200 (170, 30). | Not stated |
| **Simulation · four LIBERO suites** | π₀.₅ | One detector on the seen tasks of LIBERO-10, goal, object and spatial, with the same held-out task IDs. | 3 training seeds |
| **Real robot · AgiBot manipulator** | π₀.₅ fine-tuned by the authors | Pick-and-place of black, red and white objects, six command variants. 120 trajectories from 6 sessions. Train 90, test 30 (21 success, 9 failure), split by session. | Mean over seeds, std ≤ .090 |

Appendix A gives seen-validation and unseen-test counts without naming the policy: 223 rollouts with about 110 failures and 315 rollouts with 33 failures. Their AUCs match the π₀.₅ rows of Table 1. The robot's model, arm and gripper configuration, cameras and control rate are not specified in the paper. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

| Setting | TRACE (AUC / bACC / TWA) | Strongest comparison | Source |
| --- | --- | --- | --- |
| LIBERO-10 · π₀ · unseen | **.975 / .904 / .674** | TDQC LSTM-TD0 .838 / .738 / .592 | [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) |
| LIBERO-10 · π₀.₅ · unseen | **.964 / .864 / .616** | TDQC LSTM-TD0 .897 / .840 / .678 | [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) |
| LIBERO-10 · RhinoVLA · unseen | .966 / .859 / .629 | FIPER AUC .971. Cosine k-NN bACC .900 | [Table 4](https://arxiv.org/pdf/2612.06941v1#page=6) |
| LIBERO-10 · π₀.₅ · Robometer pairing | **.982 / .935 / .705**. Median alarm at .505 of the horizon | Robometer .968 / .895 / .651, median .549 | [Table 2](https://arxiv.org/pdf/2612.06941v1#page=5) |
| Four suites · π₀.₅ · unseen AUC | LIBERO-10 .987, goal .825, object .938, spatial 1.000 | No baseline | [Table 3](https://arxiv.org/pdf/2612.06941v1#page=6) |
| AgiBot · 30 test trajectories | **.995 / .988 / .688** | TDQC MLP-TD0 .944 / .837 / .634. SAFE (MLP) .939 / .841 / .549 | [Table 5](https://arxiv.org/pdf/2612.06941v1#page=6) |
| LIBERO-10 · truncated to the shortest per-task length · unseen AUC | π₀ .643, π₀.₅ .598, RhinoVLA .779 | SAFE-MLP .593, .702, .748 | [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9) |
| Added time per replan · RTX 5090 | 0.28 ms. Action rate 25.1 Hz vs 25.2 Hz without a detector | Robometer 109.0 ms. FIPER 818.3 ms | [Fig. 4](https://arxiv.org/pdf/2612.06941v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.06941v1#page=9) |

On seen tasks, TRACE reached .992 / .965 / .821 with π₀ and .990 / .934 / .699 with π₀.₅, while Mahalanobis had the highest seen TWA (.836 and .713). Hide-and-Seek's quoted π₀ unseen bACC and TWA are .892 and .705. The bACC and TWA of the four-suite row use each suite's best rule; with rules calibrated on seen-task validation, goal fell to .644 / .468. In the Robometer pairing, TRACE's true positives, false positives, true negatives and false negatives were 27, 5, 165 and 3, against 26, 13, 157 and 4. Over five further held-out task triples, three seeds each, TRACE had the highest unseen AUC in 3 of 5 π₀ splits and all 5 π₀.₅ splits, leaving out SAFE-MLP. [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10) · [Table 10](https://arxiv.org/pdf/2612.06941v1#page=9) · [Tables 14–15](https://arxiv.org/pdf/2612.06941v1#page=14)

SAFE-MLP is set aside because failed LIBERO rollouts run to the step cap while successful ones end early, so its accumulated score separates rollouts by length. On full-length π₀ and RhinoVLA rollouts it reached AUC 1.000 with TWA near .5. The truncated row above removes this cue for both detectors. [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9)

**Ablations.** With the last-layer hidden state (width 1024) in the same causal Transformer, unseen AUC across the five alternative splits was .923 (π₀) and .853 (π₀.₅), against .964 and .980 with attention maps and .890 and .649 for SAFE. Replacing the CNN with 21 hand-made map statistics lowered π₀ unseen AUC from .975 to .922. On 500 new LIBERO-10 rollouts (389 successes, 111 failures) under one shared rule (0.88, 4, 0.5), the progress head moved AUC from .989 to .990, bACC from .933 to .944 and FPR from 8.0% to 6.7%. In the three-seed seen/unseen run, however, the failure-only model had higher unseen AUC (.976 vs .964) and lower FPR (2.0% vs 7.9%). Up-weighting the failure loss on early frames and refining labels with a one-round EM estimate of failure onset both lowered AUC; the refined labels gave .973 against .993. [Tables 6–7](https://arxiv.org/pdf/2612.06941v1#page=6) · [Table 9](https://arxiv.org/pdf/2612.06941v1#page=7) · [Table 13](https://arxiv.org/pdf/2612.06941v1#page=11)

## Further Analysis

TRACE targets runtime failure detection for chunked flow-matching policies, where internal detectors were cheap but pooled away the structure inside each chunk. The reusable idea is to read a relation map that the policy already computes and score its sequence causally; Table 6 tests this choice against hidden states under the same temporal model.

**Author-stated limitation.** The paper does not study recovery. Algorithm 1 only marks the alarm "monitor or halt", so no experiment shows whether stopping at the alarm raises success or prevents damage.

**Limitation (my reading).** In the π₀.₅ rows of Table 1, TRACE's rule maximized TWA subject to FPR ≤ 15% on a finer grid, while the baselines used the bACC-maximizing rule. Under the bACC-maximizing rule, TRACE's TWA is .624 seen and .610 unseen, below TDQC LSTM-TD0's .694 and .678; AUC does not depend on the rule. Correct alarms in the Robometer pairing came at a median of .505 of the horizon, and length-controlled AUC fell to .598–.779, so much of the separation on LIBERO arrives after the fastest successes have already finished. [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10) · [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9)

**Proposed check.** On the unseen LIBERO-10 tasks, let each detector halt the policy at its alarm, with every method's rule calibrated by the same criterion. Report the success rate, the fraction of would-be successes that were halted, and the steps saved on failures.

### Related Papers

- [How VSAS finds stalls in visual features and attention](/paper/p/2612.16143/)
- [What Glancer counts as a missed failure or a false alarm](/paper/p/2612.24607/)
- [How APE tracks objects and fingers to catch failed actions](/paper/p/2612.13848/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** SAFE, TDQC처럼 policy 내부를 읽는 detector는 action chunk마다 hidden state를 vector 하나로 pooling해서, chunk 안의 미래 action들이 서로 어떻게 의존하는지를 잃는다. 외부 judge는 시간이 훨씬 많이 든다. 저자들의 측정에서 Robometer reward model은 replanning step당 109.0 ms를, action chunk를 네 번 더 sampling하는 FIPER는 818.3 ms를 더했다.
- **기여.** TRACE는 frozen flow-matching VLA를 위한 online failure detector다. Replanning step마다 현재 rollout이 결국 실패할 확률을 내며, policy가 어차피 계산하는 attention만 사용한다.
- **Novelty.** Input은 action expert 한 layer의 action-to-action block(8 head × 80 × 80)을 denoising step 10개에 걸쳐 평균한 것이다. 작은 CNN이 chunk 내부 구조를 요약하고, causal Transformer가 chunk 사이의 변화를 추적한다. Exponential moving average와 k회 연속 threshold 초과 규칙이 score를 alarm으로 바꾼다.
- **검증.** Task 0, 3, 9를 held-out으로 둔 LIBERO-10에서 unseen task의 AUC / bACC / TWA는 π₀ .975 / .904 / .674, π₀.₅ .964 / .864 / .616이었다. 재현한 baseline 중 가장 강한 TDQC LSTM-TD0는 각각 .838 / .738 / .592와 .897 / .840 / .678이었다. 실제 AgiBot에서 기록한 trajectory 30개(실패 9개)에서는 AUC .995로 .944보다 높았다. Detector가 더하는 시간은 replan당 0.28 ms다.
- **한계.** 모든 결과는 끝까지 실행된 rollout에서 alarm을 채점한 값이며, alarm 뒤 로봇을 멈추거나 recovery하는 실험은 없다. π₀.₅에서 TRACE의 alarm 규칙은 TWA 기준으로, baseline의 규칙은 bACC 최대화 기준으로 골랐다. Rollout을 task별 최단 길이로 자르면 unseen AUC가 .598–.779로 내려갔다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

TRACE는 policy를 학습한 뒤에 따로 학습하며 policy를 바꾸지 않는다. 필요한 것은 세 가지다. 결과(성공·실패)가 붙은 같은 policy의 rollout, action expert 내부 attention을 기록하는 hook, alarm 규칙을 고를 calibration rollout이다. [Section 4](https://arxiv.org/pdf/2612.06941v1#page=3)

**감시 대상 policy.** Flow-matching VLA는 camera observation, robot state, language instruction을 받는다. Gaussian noise에서 시작해 학습된 velocity field로 Euler step을 10번 진행하고, 미래 action 80개로 이뤄진 chunk를 만든다. Velocity는 attention head 8개를 가진 18-layer Transformer action expert가 계산한다. 로봇은 앞의 action 5개를 실행한 뒤 새 observation으로 policy를 다시 호출하므로, replanning은 environment step 5번마다 일어난다. 논문은 이 상수를 실험 전체에 대해 한 번만 제시하며, RhinoVLA에서 달라지는지는 밝히지 않았다. Camera 구성, action 차원, LIBERO checkpoint의 출처도 논문에 명시되지 않았다. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

**신호.** 각 self-attention layer에서 query와 key가 모두 action token인 부분은 head마다 80 × 80 map이 된다. (i, j) 값은 t+i step에 계획된 action이 t+j step에 계획된 action을 얼마나 강하게 attend하는지를 나타낸다. 0번 행과 열은 언제나 현재 step이므로, 결합이 유지되는 action 쌍은 실행이 진행될수록 왼쪽 위로 이동한다. Fig. 2에서 layer 12의 질량 중심은 성공 rollout에서 왼쪽 위로 꾸준히 이동한다. 실패 rollout에서는 멈추거나 헤매거나 뒤로 밀리고, attention 질량이 퍼진다. 이는 예시 rollout에서 본 정성적 관찰이다(Fig. 2, Appendix C). [Section 3](https://arxiv.org/pdf/2612.06941v1#page=3)

{% assign drift = page.figures[1] %}
{% include paper-figure.html figure=drift lang="ko" %}

**Replanning step 하나의 처리.** 1–2단계는 policy 호출 안에서, 3–6단계는 TRACE에서 일어난다. [Algorithm 1](https://arxiv.org/pdf/2612.06941v1#page=4)

| 단계 | Input | Output | 세부 |
| --- | --- | --- | --- |
| 1. Policy forward pass | Observation과 instruction | 80-action chunk, denoising step 10개 각각의 layer-12 attention(0부터 센 번호, 전체 18개) | Forward pass 한 번, 추가 policy 호출 없음 |
| 2. Map 준비 | 기록한 attention | z_t, 8 × 80 × 80 | Denoising step 평균, action block crop, training set 통계로 head별 normalization |
| 3. Intra-chunk CNN | z_t | e_t, 192차원 | Strided convolution block 3개 |
| 4. Inter-chunk causal Transformer | e_1 … e_t | u_t | RoPE를 쓰는 3 layer, step 1 … t만 attend |
| 5. Head 두 개 | u_t | Failure probability p_fail ∈ [0, 1], progress ρ̂ | 공유 trunk 위의 별도 MLP |
| 6. Alarm 규칙 | p_fail, 직전 smoothed score, counter | Alarm 여부 | 아래 참고 |

Kernel 크기, channel 수, Transformer width와 head 수, MLP 크기는 논문에 명시되지 않았다. Detector 전체는 parameter 542,562개(policy의 0.015%)이고 GPU memory 21 MiB를 쓴다. [Section 5.5](https://arxiv.org/pdf/2612.06941v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

**Alarm 규칙.** Smoothed score는 sₜ = α·p_fail + (1 − α)·sₜ₋₁이고, 첫 raw score에서 시작한다. sₜ > τ인 동안 counter가 1씩 늘고 아니면 0으로 돌아가며, counter가 k에 이르면 alarm이 울린다. τ와 k가 클수록, α가 작을수록 alarm은 늦고 드물어진다. 규칙 (τ, k, α)는 calibration rollout에서 고른다. 기본 grid는 0.30–0.98의 threshold 12개, k ∈ {1, 2, 3}, α ∈ {1.0, 0.5, 0.3}이고 bACC를 최대화하는 조합을 택한다. Failure probability는 실패 rollout에서 0.99 가까이 오르고 성공 rollout에서는 중앙값 0.35 부근에 머물러서, 쓸 만한 threshold는 높은 쪽에 있다. Score scale도 training seed마다 달라 seed별로 따로 calibration한다. [Section 4.2](https://arxiv.org/pdf/2612.06941v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10)

**학습.** 학습하는 것은 detector뿐이다. 성공 rollout의 모든 replanning step에는 failure label 0을, 실패 rollout의 모든 step에는 1을 붙인다. 아직 아무 문제가 없던 초반 step도 1이다. Rollout은 timeout 전에 task predicate를 만족하지 못하면 실패다. Loss는 L_fail + 1 · L_prog + 0.5 · L_mono다. L_fail은 class 빈도의 역수로 가중한 binary cross-entropy다. L_prog는 성공 rollout에만 적용하며, normalized timestep t/T를 ρ̂의 target으로 삼는 Huber loss다. L_mono = Σₜ max(0, ρ̂ₜ₋₁ − ρ̂ₜ)는 progress가 줄어들면 penalty를 준다. 저자들은 RoPE의 상대 위치 때문에 progress head가 step 수를 세는 지름길을 쓰기 어렵다고 설명하지만, 이를 따로 검증한 실험은 없다. Optimizer, learning rate, batch size는 논문에 명시되지 않았다. [Section 4.3](https://arxiv.org/pdf/2612.06941v1#page=4)

**학습 데이터.** LIBERO-10에서는 seen task 7개(1, 2, 4–8)의 rollout을 3:1로 training set과 validation set으로 나누고, unseen task 3개(0, 3, 9)는 test에만 쓴다. Policy별 training rollout 수와, 실패가 policy 자체의 실패인지 인위적으로 유도한 것인지는 논문에 명시되지 않았다. Robometer와 비교할 때 TRACE는 π₀.₅ rollout 500개(task당 50개, 성공 391·실패 109)로 35 epoch 학습했다. 실제 로봇에서는 기록한 trajectory 90개가 training set이다. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

**Layer 선택.** Layer는 map을 직접 보고 고르며, label이 필요 없는 점수 S(ℓ)로 보조한다. 성공 rollout에서 replanning step에 따른 질량 중심과, 가장 강한 attention peak 3개의 가중 위치를 추적한다. 각 점이 왼쪽 위로 얼마나 일관되게 움직이는지(좌표와 시간의 Spearman 상관을 음수로 바꾼 값)와 얼마나 멀리 움직이는지를 곱한다. Layer 12는 .790, layer 6은 .408, layer 17은 .403이었다. 각 layer로 다시 학습한 detector의 unseen AUC는 .787, .643, .572였다. 논문은 이 ablation의 policy와 protocol을 밝히지 않았고, layer 12 값은 Table 1보다 낮다. [Section 5.6](https://arxiv.org/pdf/2612.06941v1#page=6) · [Table 8](https://arxiv.org/pdf/2612.06941v1#page=7)

**Rollout 하나 따라가기.** Fig. 9는 two-head detector가 τ = 0.98로 채점한 LIBERO-10 성공 rollout과 실패 rollout이다. 실패 rollout은 Fig. 5에도 나오며, Fig. 5는 (τ, k, α) = (0.98, 3, 0.3)을 쓴다. 논문은 task와 policy를 밝히지 않았다. Environment step 5번마다 policy가 새 chunk를 내고 TRACE는 새 map 하나를 받는다. 실패 rollout에서 failure probability는 step 10에 약 0.77, step 150에는 약 0.97이다. α = 0.3이므로 smoothed score는 조금 늦게 따라간다. 이 값이 세 번 연속 0.98 위에 머문 뒤, 약 step 270에서 alarm이 울린다. Progress 추정은 step 160 무렵 약 0.6까지 오른 뒤 평평해지는데, 저자들은 이를 stall로 해석한다. Alarm 뒤에도 rollout은 약 step 530까지 계속되며, Algorithm 1은 alarm 지점에 "monitor or halt"라고만 적는다. 성공 rollout에서 failure probability는 0.55 부근에서 시작해 step 20에 0.2 아래로 떨어지고 낮게 유지된다. 그동안 progress는 task가 끝나는 step 175에 약 0.8까지 오른다. 이 근삿값은 그래프에서 읽었다. [Fig. 5](https://arxiv.org/pdf/2612.06941v1#page=7) · [Fig. 9](https://arxiv.org/pdf/2612.06941v1#page=16)

{% assign trace = page.figures[2] %}
{% include paper-figure.html figure=trace lang="ko" %}

**실행 비용.** RTX 5090에서 TRACE는 replan당 0.28 ms를 더한다. Map 준비에 0.05 ms, detector inference에 0.23 ms다. Replan당 action 5개를 실행할 때 policy의 action 실행 속도는 TRACE를 붙여 25.1 Hz, policy만으로 25.2 Hz였다. 이 측정이 simulation인지 real robot인지는 논문에 명시되지 않았다. [Section 5.5](https://arxiv.org/pdf/2612.06941v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=9)

## 검증 결과

모든 detector는 같은 기록 rollout을 replan마다 현재와 과거 step만으로 채점한다. 따라서 detector가 달라도 policy의 동작은 같다. Metric은 세 가지다. **AUC**는 rollout마다 최대 score를 취해 계산한 episode 단위 ROC-AUC로, alarm 규칙과 무관하다. **bACC**는 실제로 쓰는 규칙에서의 ½(TPR + TNR)이다. FIPER에서 가져온 **TWA**는 ½ × [(감지한 실패 rollout마다 1 − tᵢ/T를 더한 값) / (실패 rollout 수) + (alarm 없이 끝난 성공 rollout 수) / (성공 rollout 수)]이며, tᵢ는 첫 alarm 시각, T는 evaluation horizon이다. 놓친 실패는 0점이고, 끝 무렵에 울린 alarm은 점수가 거의 없다. 모든 방법의 규칙은 seen task의 validation rollout에서 골라 unseen task에 그대로 적용한다. [Section 5.2](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

비교 detector는 SAFE, TDQC(MLP-TD0, LSTM-TD0), 학습이 필요 없는 Mahalanobis와 cosine k-NN, FIPER, Robometer다. SAFE는 simulation에서 LSTM 변형(공식 1-layer 256차원 LSTM, 1,000 epoch, seed 3개)이고, real robot에서는 MLP reproduction이다. SAFE와 TDQC는 마지막 denoising step의 hidden state를 읽는데, SAFE의 공식 설정은 모든 denoising step을 평균한다. FIPER는 성공 rollout만으로 학습한 random network distillation score와, sampling한 action chunk 5개(B = 5)의 entropy를 결합한다. 공개된 Robometer-4B-LIBERO는 parameter 4.45B인 reward model로 LIBERO 전 suite로 fine-tuning됐으며, 12-step correlation window, threshold −0.3, k = 1로 alarm을 낸다. Hide-and-Seek은 code가 공개되지 않아 논문에 보고된 π₀ 수치를 재현 없이 인용했다. [Section 5.1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10)

| 실험 | Policy | Rollout과 split | Seed |
| --- | --- | --- | --- |
| **Simulation · LIBERO-10 주 split** | π₀, π₀.₅, RhinoVLA | Seen task 1, 2, 4–8을 3:1로 training과 validation으로 나눈다. Unseen task 0, 3, 9는 test에 쓴다. | Training seed 3개 |
| **Simulation · LIBERO-10, Robometer paired 비교** | π₀.₅ | 10개 task 모두 seen. Training 500개(성공 391, 실패 109), calibration 50개(42, 8), test 200개(170, 30). | 명시되지 않음 |
| **Simulation · LIBERO suite 4개** | π₀.₅ | LIBERO-10, goal, object, spatial의 seen task로 detector 하나를 학습하고, held-out task 번호는 같다. | Training seed 3개 |
| **Real robot · AgiBot manipulator** | 저자들이 fine-tuning한 π₀.₅ | 검정·빨강·흰색 물체 pick-and-place, 명령 변형 6종. Session 6개에서 trajectory 120개. Training 90개, test 30개(성공 21, 실패 9), session 단위 split. | 여러 seed 평균, 표준편차 ≤ .090 |

Appendix A는 policy를 밝히지 않은 채 seen validation과 unseen test의 수를 제시한다. 각각 rollout 223개(실패 약 110개)와 315개(실패 33개)이며, AUC가 Table 1의 π₀.₅ 행과 일치한다. 로봇 모델, 팔과 gripper 구성, camera, control rate는 논문에 명시되지 않았다. [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=8)

| 실험 | TRACE (AUC / bACC / TWA) | 가장 강한 비교 대상 | 원문 |
| --- | --- | --- | --- |
| LIBERO-10 · π₀ · unseen | **.975 / .904 / .674** | TDQC LSTM-TD0 .838 / .738 / .592 | [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) |
| LIBERO-10 · π₀.₅ · unseen | **.964 / .864 / .616** | TDQC LSTM-TD0 .897 / .840 / .678 | [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) |
| LIBERO-10 · RhinoVLA · unseen | .966 / .859 / .629 | FIPER AUC .971. Cosine k-NN bACC .900 | [Table 4](https://arxiv.org/pdf/2612.06941v1#page=6) |
| LIBERO-10 · π₀.₅ · Robometer paired 비교 | **.982 / .935 / .705**. Alarm 위치 중앙값은 horizon의 .505 | Robometer .968 / .895 / .651, 중앙값 .549 | [Table 2](https://arxiv.org/pdf/2612.06941v1#page=5) |
| Suite 4개 · π₀.₅ · unseen AUC | LIBERO-10 .987, goal .825, object .938, spatial 1.000 | Baseline 없음 | [Table 3](https://arxiv.org/pdf/2612.06941v1#page=6) |
| AgiBot · test trajectory 30개 | **.995 / .988 / .688** | TDQC MLP-TD0 .944 / .837 / .634. SAFE (MLP) .939 / .841 / .549 | [Table 5](https://arxiv.org/pdf/2612.06941v1#page=6) |
| LIBERO-10 · task별 최단 길이로 자름 · unseen AUC | π₀ .643, π₀.₅ .598, RhinoVLA .779 | SAFE-MLP .593, .702, .748 | [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9) |
| Replan당 추가 시간 · RTX 5090 | 0.28 ms. Action 실행 속도 25.1 Hz, detector 없이 25.2 Hz | Robometer 109.0 ms. FIPER 818.3 ms | [Fig. 4](https://arxiv.org/pdf/2612.06941v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.06941v1#page=9) |

Seen task에서 TRACE는 π₀ .992 / .965 / .821, π₀.₅ .990 / .934 / .699였고, seen TWA는 Mahalanobis가 가장 높았다(.836, .713). 인용한 Hide-and-Seek의 π₀ unseen bACC와 TWA는 .892와 .705다. Suite 4개 행의 bACC와 TWA는 suite마다 가장 좋은 규칙에서의 값이며, seen task validation으로 규칙을 고르면 goal이 .644 / .468로 떨어졌다. Robometer와의 paired 비교에서 TRACE의 true positive, false positive, true negative, false negative는 27, 5, 165, 3이었고 Robometer는 26, 13, 157, 4였다. Held-out task 조합 5개를 더 만들어 각각 seed 3개로 평가하면, SAFE-MLP를 제외할 때 TRACE의 unseen AUC는 π₀ split 5개 중 3개, π₀.₅ split 5개 모두에서 가장 높았다. [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10) · [Table 10](https://arxiv.org/pdf/2612.06941v1#page=9) · [Tables 14–15](https://arxiv.org/pdf/2612.06941v1#page=14)

SAFE-MLP를 따로 다루는 이유는 LIBERO의 실패 rollout이 step cap까지 가고 성공 rollout은 일찍 끝나서, 누적 score가 길이만으로 rollout을 가를 수 있기 때문이다. 전체 길이의 π₀와 RhinoVLA rollout에서 SAFE-MLP는 AUC 1.000을 냈지만 TWA는 .5 부근이었다. 위 표의 자른 행은 두 detector 모두에서 이 단서를 없앤 결과다. [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9)

**Ablation.** 같은 causal Transformer에 마지막 layer의 hidden state(width 1024)를 넣으면, 추가 split 5개의 unseen AUC는 π₀ .923, π₀.₅ .853이었다. Attention map을 쓰면 .964와 .980, SAFE는 .890과 .649였다. CNN을 hand-crafted map 통계 21개로 바꾸면 π₀ unseen AUC가 .975에서 .922로 내려갔다. 새 LIBERO-10 rollout 500개(성공 389, 실패 111)에 같은 규칙 (0.88, 4, 0.5)를 적용했을 때, progress head를 더하면 AUC는 .989에서 .990, bACC는 .933에서 .944, FPR은 8.0%에서 6.7%로 바뀌었다. 그러나 seed 3개의 seen/unseen 실험에서는 failure-only 모델의 unseen AUC가 더 높고(.976 대 .964) FPR이 더 낮았다(2.0% 대 7.9%). 초반 frame의 failure loss 가중치를 높이는 방법과, 한 번의 EM으로 failure onset을 추정해 label을 고치는 방법은 모두 AUC를 낮췄다. Label을 고친 경우 .973으로 원래 .993보다 낮았다. [Tables 6–7](https://arxiv.org/pdf/2612.06941v1#page=6) · [Table 9](https://arxiv.org/pdf/2612.06941v1#page=7) · [Table 13](https://arxiv.org/pdf/2612.06941v1#page=11)

## 추가 분석

TRACE가 겨냥한 문제는 chunk 단위 flow-matching policy의 runtime failure detection이다. 기존 내부 신호 detector는 가볍지만 chunk 안의 구조를 pooling으로 버렸다. 가져갈 아이디어는 policy가 이미 계산하는 관계 map을 읽고 그 sequence를 causal하게 채점하는 설계이며, Table 6은 같은 temporal model에서 이 선택을 hidden state와 비교한다.

**저자가 밝힌 한계.** 논문은 recovery를 다루지 않는다. Algorithm 1은 alarm 지점에 "monitor or halt"라고만 적어서, alarm에서 멈췄을 때 success rate가 오르거나 손상을 막는지는 어떤 실험도 보여 주지 않는다.

**한계(필자의 판단).** Table 1의 π₀.₅ 행에서 TRACE의 규칙은 더 촘촘한 grid에서 FPR ≤ 15% 조건으로 TWA를 최대화해 골랐고, baseline은 bACC를 최대화하는 규칙을 썼다. bACC 최대화 규칙에서 TRACE의 TWA는 seen .624, unseen .610으로 TDQC LSTM-TD0의 .694, .678보다 낮다. AUC는 규칙과 무관하다. Robometer와의 paired 비교에서 true positive alarm의 위치 중앙값은 horizon의 .505였고, 길이를 통제하면 AUC가 .598–.779로 떨어졌다. 따라서 LIBERO에서 성공과 실패가 갈리는 상당 부분은 가장 빠른 성공 rollout이 이미 끝난 뒤에 나타난다. [Table 1](https://arxiv.org/pdf/2612.06941v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.06941v1#page=10) · [Table 11](https://arxiv.org/pdf/2612.06941v1#page=9)

**확인 제안.** LIBERO-10 unseen task에서 각 detector가 alarm 시점에 policy를 멈추게 하고, 모든 방법의 규칙을 같은 기준으로 calibration한다. Success rate, 성공했을 rollout 중 멈춘 비율, 실패 rollout에서 아낀 step 수를 보고한다.

### 관련 논문

- [VSAS가 시각 특징과 주의 패턴으로 동작 정체를 찾는 방법](/paper/p/2612.16143/)
- [Glancer의 실패 감지에서 누락과 오경보가 발생한 조건](/paper/p/2612.24607/)
- [APE가 물체와 손가락 움직임을 추적해 실패를 감지하는 방법](/paper/p/2612.13848/)
