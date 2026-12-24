---
layout: paper-brief
nav_exclude: true
section: paper
title: "NUDGE: Efficient Structured Action Correction for Vision-Language-Action Models under Latency"
description: "With roughly one second of delay, NUDGE helped ALOHA2 put a banana in a box in 21 of 30 trials, up from 16. The arm also registered higher joint jerk."
paper_id: arxiv:2612.38437
permalink: /paper/p/2612.38437/
comment_id: paper-2612.38437
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Youngjin Hong", "Tian Xie", "Mingen Li", "Hantao Ye", "Ross Worobel", "Houjian Yu", "Yang Zhao", "Changhyun Choi"]
affiliations: ["University of Minnesota, Department of Electrical and Computer Engineering", "University of Minnesota, Department of Computer Science and Engineering"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38437v1
aliases: ["NUDGE", "NUDGE+", "Nominal Action Updates for Delays between Generation and Execution", "SmolVLA", "ALOHA2", "A2C2", "Real-Time Chunking"]
resource_links:
  - label: "PDF"
    url: https://arxiv.org/pdf/2612.38437v1
  - label: "Project"
    url: https://hongyoungjin.github.io/nudge_website/
summary: "NUDGE checks a delayed command against the robot’s current state before each move. With about a second of delay, ALOHA2 lifted a banana 22 times in 30 trials and placed it in a box 21 times, up from 16 for both steps with uncorrected execution."
summary_ko: "NUDGE는 늦게 도착한 명령을 매번 실행 직전의 로봇 상태에 맞춰 고친다. 약 1초 지연에서 ALOHA2는 30번 중 바나나를 22번 들어 올리고 21번 상자에 넣었다. 보정 없이 실행했을 때는 각각 16번이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.controller, family.vla, execution.asynchronous-inference, execution.action-chunking, goal.control-responsiveness, goal.compute-efficiency, goal.robustness]
featured_tags: [execution.asynchronous-inference, execution.action-chunking, bench.libero, robust.latency-shift, metric.real-robot-success-rate]
conditions:
  - label: "NUDGE · frozen π₀.₅ outputs aligned with 1,693 LIBERO demonstrations"
    source: "§III-A–D, Eqs. 1–8, pp. 2–4, §IV-A, p. 5, Appendix I-A–C, p. 10"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, role.controller, mechanism.regression, backbone.mlp, fusion.concatenation, learning.imitation-learning, learning.supervised-learning, objective.action-regression, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, alignment.paired, annotation.action-label, split.episode-split, bench.libero, repro.hyperparameters]
  - label: "NUDGE+ · filtered delayed rollouts with current-observation π₀.₅ targets"
    source: "§III-E–G, Fig. 3, pp. 4–5, Appendix I-C–D, p. 10"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, role.controller, backbone.mlp, learning.supervised-learning, objective.action-regression, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, annotation.pseudo-label, dataunit.trajectory, split.episode-split, issue.distribution-shift, bench.libero, repro.hyperparameters]
  - label: "NUDGE and NUDGE+ · 40 LIBERO tasks at 20 Hz · 400 episodes per delay"
    source: "Fig. 1, p. 1, Eq. 5, p. 3, Table I, Fig. 4, pp. 5–6, Appendix I-A, p. 10, Tables IV–V, p. 12"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, role.controller, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, task.grasping, action.gripper-command, frame.world-frame, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, metric.policy-frequency, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.controller-feedback, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.training-and-inference]
  - label: "Naive scheduler and RTC with committed actions · 40 LIBERO tasks"
    source: "§IV-A–C, Table I, pp. 5–6, Tables IV–V, p. 12"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, trainstage.training-free, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.paired-trials, statistics.confidence-interval]
  - label: "A2C2 · transformer with π₀.₅ features and task ID, separate image encoder disabled"
    source: "§IV-A, Table I, p. 5, Appendix I-C, p. 10, Table IV, p. 12"
    tags: [methodrole.baseline, modelname.pi0-5, backbone.transformer, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.confidence-interval]
  - label: "Spatial · fixed NUDGE variants with and without RTC at unseen delays of 20, 22 and 24 steps"
    source: "§IV-E–F, Fig. 5, pp. 6–7, Tables V–VI, pp. 12–13"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero, execution.closed-loop, protocol.closed-loop-rollout, exposure.out-of-distribution, robust.latency-shift, probe.stress-test, metric.success-rate, statistics.paired-trials, statistics.significance-test, statistics.confidence-interval]
  - label: "Spatial · Naive, A2C2 and RTC at unseen delays of 20, 22 and 24 steps"
    source: "§IV-E, Fig. 5, p. 6, Table VI, p. 13"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.confidence-interval]
  - label: "Spatial · independent or bursty changes in delay · 100 episodes per profile and corrector"
    source: "§IV-G, p. 7, Appendix III-A, p. 11, Table VII, p. 13"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.paired-trials, statistics.confidence-interval]
  - label: "NUDGE+ · direct prediction and target loss only on matched rollout data"
    source: "Appendix III-B, Fig. 9 and Tables VIII–IX, pp. 12–14"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, probe.controlled-ablation, ablation.data-matched, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
  - label: "Spatial · separate deviation-weight sweep with demonstration or rollout targets"
    source: "Appendix III-C, Fig. 10, p. 13"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, probe.controlled-ablation, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, statistics.paired-trials]
  - label: "CPU profiling · NUDGE+ with prepared inputs on one or four Xeon cores"
    source: "§IV-D, p. 6, Appendix II-D and Table III, p. 11"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, backbone.mlp, metric.latency, metric.memory-footprint]
  - label: "CPU profiling · A2C2 with prepared inputs on the same Xeon"
    source: "§IV-D, p. 6, Appendix II-D and Table III, p. 11"
    tags: [methodrole.baseline, evalenv.software-benchmark, backbone.transformer, metric.latency, metric.memory-footprint]
  - label: "ALOHA2 · SmolVLA and joint-space NUDGE trained with a shared 72/8 demonstration split"
    source: "§IV-I, p. 7, Appendix I-E, pp. 10–11"
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, learning.imitation-learning, objective.action-regression, datasource.real-world-data, datasource.robot-demonstrations, split.episode-split, action.joint-position, action.gripper-command, task.pick-and-place, task.insertion, traincoverage.single-task-training]
  - label: "ALOHA2 · joint-space NUDGE+ trained from 157 delayed SmolVLA rollouts"
    source: "§IV-I, p. 7, Appendix I-E, pp. 10–11"
    tags: [methodrole.proposed-method, adapt.frozen-backbone, adapt.module-addition, learning.supervised-learning, objective.action-regression, datasource.real-world-data, collectionmethod.policy-rollouts, split.episode-split, action.joint-position, action.gripper-command, task.pick-and-place, task.insertion]
  - label: "Physical ALOHA2 · left-arm banana pickup and insertion · SmolVLA with NUDGE or NUDGE+"
    source: "§IV-I, Table II and Figs. 6–8, pp. 7–8, Appendix II, p. 11"
    tags: [methodrole.proposed-method, role.controller, evalenv.real-robot, armcount.bimanual, morphology.two-finger, evalcoverage.single-task-evaluation, task.grasping, task.pick-and-place, task.insertion, scenario.tabletop, scenario.multi-stage, action.joint-position, action.gripper-command, modality.language, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, metric.latency, statistics.confidence-interval, statistics.standard-error]
    sensors:
      - [cameraview.multi-view, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.training-and-inference]
  - label: "Physical ALOHA2 · uncorrected SmolVLA, RTC and A2C2 under natural and scheduled latency"
    source: "§IV-I, Table II and Figs. 7–8, pp. 7–8"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, morphology.two-finger, evalcoverage.single-task-evaluation, task.grasping, task.pick-and-place, task.insertion, scenario.tabletop, action.joint-position, action.gripper-command, modality.language, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, metric.latency, statistics.confidence-interval, statistics.standard-error]
    sensors:
      - [cameraview.multi-view, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.38437/images/fig2-corrector.png
    alt:
      en: "A frozen VLA predicts a sequence. NUDGE combines the highlighted command with new feedback. Two training paths feed the same correction head."
      ko: "고정된 VLA가 예측한 명령 중 노란 칸 하나를 새 관측으로 고치는 NUDGE와 같은 구조의 보정기를 학습하는 두 경로."
    caption:
      en: "Follow the yellow cell from (a) into (b). It supplies both a feature and the command to transform. The dashed paths in (c) supply targets during training."
      ko: "(a)의 노란 칸에서 (b)로 내려가는 화살표를 보자. 같은 명령이 보정기의 입력으로도, 변환할 원래 값으로도 쓰인다. (c)의 점선은 학습 때 target을 공급하는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.38437v1#page=3
  - image: /paper/p/2612.38437/images/fig7-pickup.png
    alt:
      en: "At two banana positions the uncorrected gripper rises empty. The corrected gripper lifts the banana in both examples."
      ko: "바나나를 놓은 두 위치에서 보정 없이 닫은 gripper는 빈 채로 올라가고, NUDGE를 쓴 gripper는 바나나를 들어 올린다."
    caption:
      en: "Compare Closure with Lift in the same row. The two placements are 9 cm on either side of center at −30° yaw. Both controllers wait 25 steps to switch chunks."
      ko: "같은 행에서 Closure와 Lift를 이어서 보면 바나나가 따라 올라오는지 보인다. 두 행은 중심에서 각각 좌우로 9 cm 떨어진 위치로 yaw는 −30°다. 두 방식 모두 25 step 후에 chunk를 바꾼다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.38437v1#page=8
  - image: /paper/p/2612.38437/images/fig1-bottle.png
    alt:
      en: "Two LIBERO bottle grasps at 0.6 seconds of delay and a time trace of the translation correction peaking at 3.4 mm."
      ko: "0.6초 지연에서 LIBERO의 두 병 파지 경로와 translation 명령의 보정량이 최대 3.4 mm에 이르는 시계열."
    caption:
      en: "The black dot marks the first gripper command. The shaded interval ends at closure. Arrows show corrections every third step at 20× scale, and the faint bottle marks its starting pose."
      ko: "검은 점은 첫 gripper 명령, 음영의 끝은 gripper가 닫힌 시점이다. 화살표는 세 step마다 보정량을 20배 확대해 그렸다. 반투명한 병은 처음 놓였던 자리다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.38437v1#page=1
  - image: /paper/p/2612.38437/images/fig5-rtc.png
    alt:
      en: "LIBERO Spatial success and action jerk at three unseen delays for five standalone methods and two combinations with RTC."
      ko: "학습 범위 밖 지연 세 가지에서 단독 방식 다섯 개와 RTC 조합 두 개의 LIBERO Spatial success rate와 action jerk."
    caption:
      en: "Compare the hatched bars against purple RTC on both axes. Dark blue gives the lowest jerk and light blue the most successes. Each method covers 300 episodes. Whiskers show 95% Wilson intervals."
      ko: "빗금 친 막대 둘을 보라색 RTC와 비교하자. 짙은 파란색 조합은 jerk가 가장 작고 옅은 파란색 조합은 성공 횟수가 가장 많다. 방법당 300회이며 오차 막대는 95% Wilson 구간이다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.38437v1#page=6
  - image: /paper/p/2612.38437/images/fig9-ablation.png
    alt:
      en: "Success of NUDGE+, direct action prediction and the target-only loss across five delays on all 40 LIBERO tasks."
      ko: "LIBERO 40개 task에서 지연을 다섯 단계로 바꾸며 비교한 NUDGE+, 명령 직접 예측, target loss만 쓴 모델의 success rate."
    caption:
      en: "At 16 steps the circle and square nearly coincide, while the triangle falls well below both. Each point covers 400 episodes. The vertical axis starts at 50%."
      ko: "16 step에서는 원과 사각형이 거의 겹치고 삼각형은 두 점보다 한참 아래에 있다. 점 하나에 400회가 들어가며 세로축은 50%에서 시작한다."
    locator: "Fig. 9 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.38437v1#page=13
---

## At a Glance

- **Problem.** A robot can keep moving while a vision-language-action model (VLA) computes. By the time a new grasp command arrives, the fingers may have moved farther than the model expected.
- **Contribution.** NUDGE checks each command against fresh feedback while leaving the VLA frozen. NUDGE+ learns the same operation on trajectories collected under delay.
- **Novelty.** A small network starts by passing commands through unchanged. It learns bounded gains, offsets and, in simulation, a planar rotation. The loss penalizes departures from the original command.
- **Evidence.** With about a second of delay on a physical ALOHA2, NUDGE raised banana insertion success from 16/30 to 21/30. In LIBERO at 0.6 and 0.8 s, NUDGE (0.56M parameters) achieved 645/800 successes against 642/800 for A2C2 (21.58M).
- **Limitation.** The physical study covers one task. NUDGE had the highest measured joint jerk in both timing regimes, despite smoother commands than A2C2 in simulation.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Which of 50 commands reaches the banana?

A banana lies 9 cm to one side of a mark, turned −30°. In Figure 7 the gripper rises empty on the left and lifts the banana on the right. Both controllers use the same SmolVLA checkpoint and switch predictions after 25 steps. What changes at closure? [§IV-I](https://arxiv.org/pdf/2612.38437v1#page=7) · [Fig. 7](https://arxiv.org/pdf/2612.38437v1#page=8)

1. **Predict.** The bimanual ALOHA2 uses its left arm for this task. SmolVLA reads the high and low camera views, a language instruction and joint positions. It predicts an **action chunk** of 50 rows, each with six joint targets and a gripper command per arm. Adding each arm offset to the joint position at observation time gives an absolute target. The gripper targets are already absolute.
2. **Switch.** The robot waits motionless for the first chunk, then plays it uncorrected from row zero. Starting each chunk triggers the next inference. After 25 steps, both controllers skip the elapsed rows 0–24 of the incoming chunk. They start at row 25 even if the arm has advanced farther than expected.
3. **Measure again.** Naive execution sends the selected target unchanged. NUDGE reads the current joint position s and sends **s + g × (a − s) + b** for target a. The gain g scales the distance left to travel. If the joint has reached its target, only bias b can move that target. A separate head predicts 14 gains and 14 biases from fresh measurements each step, with a log-gain scale of 0.4 and bias limits of 0.08 rad for arms and 0.12 in gripper coordinates. [Eq. 17](https://arxiv.org/pdf/2612.38437v1#page=10) · [Appendices I-E and II-A](https://arxiv.org/pdf/2612.38437v1#page=11)

{% assign pickup = page.figures[1] %}{% include paper-figure.html figure=pickup lang="en" %}

Lifting earns a pickup. Full success requires placing the banana inside the box, a step the photos omit. Across all 30 scheduled trials, NUDGE lifted the banana 22 times and completed 21 insertions. The uncorrected robot lifted the banana 16 times and placed it in the box every time. NUDGE reached transport six more times and failed once after pickup. [Table II and Fig. 6](https://arxiv.org/pdf/2612.38437v1#page=7) · [Scoring](https://arxiv.org/pdf/2612.38437v1#page=11)

### What does the corrector see between predictions?

In **LIBERO simulation**, frozen π₀.₅ predicts 50 commands. After a delay of d steps and u commands from that chunk, the next row is d + u. The planned execution length e is 10 for d up to 8 and d thereafter. For the bottle grasp below, 0.6 s at 20 Hz gives d = e = 12, so a new chunk supplies rows 12–23. [Eqs. 2–5](https://arxiv.org/pdf/2612.38437v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.38437v1#page=5)

| Input to the correction head | Values | What changes at each 50 ms step |
| --- | ---: | --- |
| Robot state | 8 | End-effector position, axis-angle orientation and two gripper joint positions |
| Selected command | 7 | Translation, axis-angle rotation along world axes and gripper command |
| Local plan | 70 | Five successive differences on each side of the selected row, padded with zeros at the edges |
| Execution history | 35 | Five commands actually sent, including previous corrections |
| External RGB camera | 1,536 | Current 16 × 16 image and its difference from the previous frame |
| Timing | 2 | Progress u/e and delay d/16, even beyond the training range |

The 1,658 inputs contain no language or hidden VLA features. An MLP with three 256-unit hidden layers, SiLU and 5% dropout predicts 15 values through tanh. Zero initialization of its final layer gives unit gains, zero offsets and zero rotation. For each gain output r the multiplier is exp(0.7r). The head scales x and y separately, rotates the pair by up to 0.5 rad, then adds offsets. Separate gains govern descent and lift, three more scale rotation, and the gripper gets only an offset. The seven offsets are bounded by 0.25 for translation, 0.20 for rotation and 0.35 for grip in the original policy output coordinates. Feature standardization applies only to the MLP inputs. [Eqs. 6–7](https://arxiv.org/pdf/2612.38437v1#page=4) · [Appendix I](https://arxiv.org/pdf/2612.38437v1#page=10)

{% assign bottle = page.figures[2] %}{% include paper-figure.html figure=bottle lang="en" %}

From the same start, Naive misses the bottle and NUDGE grasps it. The 3.4 mm peak measures the change in commanded translation. Actual wrist displacement remains unknown. [Fig. 1](https://arxiv.org/pdf/2612.38437v1#page=1)

### Who supplies the right command?

**NUDGE** runs the frozen VLA offline on demonstration frame t. For row d + u it takes the image, state and expert action from frame t + d + u. Demonstrations lack a history of corrected commands. A random weight drawn uniformly from zero to one per inference mixes preceding expert and stale commands to approximate that history. This produces 2,885,660 pairs from 1,693 demonstrations. [Eq. 8](https://arxiv.org/pdf/2612.38437v1#page=4) · [Counts](https://arxiv.org/pdf/2612.38437v1#page=10)

**NUDGE+** lets the uncorrected policy drift during delayed rollouts. For each retained state it queries the frozen policy offline again and uses the first action from that fresh observation as the target. To exclude unreliable labels, it compares the hand with every recorded end-effector position from successful runs of the same task at d = 4. After 12 steps, the filter looks for three consecutive positions beyond 3.5 cm from the nearest reference or three more than 1.5 cm below the minimum height. It cuts the trajectory from the start of that sequence. A failed run can still teach the approach. Excluding the initial chunk leaves 163,213 retained samples from 1,305 rollouts. [Eqs. 9–10](https://arxiv.org/pdf/2612.38437v1#page=4) · [Appendix I-C–D](https://arxiv.org/pdf/2612.38437v1#page=10)

Both heads minimize two equally weighted mean squared errors, one against the target and one against the original command. Translation, rotation and gripper components have weights 2, 1 and 0.25 in both terms. Squared log gains, offsets and angle carry weight 0.01, and squared tanh outputs carry 0.001. With the first two terms alone, moving halfway from command to target would minimize the loss for an unconstrained single sample. The other terms further favor small changes. [Eq. 11](https://arxiv.org/pdf/2612.38437v1#page=4) · [Eqs. 12–13 and settings](https://arxiv.org/pdf/2612.38437v1#page=5)

## Evidence

### When does a small head suffice?

In simulation, the authors emulate delay with older observations and match initial states and seeds. Each of 40 tasks has ten episodes per delay. The A2C2 corrector trains on the same demonstrations as NUDGE and receives π₀.₅ features and a task ID with its own image encoder disabled. Real-time chunking (RTC) guides generation using actions already committed for execution. [§IV-A and Table I](https://arxiv.org/pdf/2612.38437v1#page=5)

| LIBERO at 0.6 and 0.8 s combined | Successes / 800 | Success rate | Action jerk |
| --- | ---: | ---: | ---: |
| Naive | 616 | 77.00% | 0.285 |
| A2C2 | 642 | 80.25% | 0.271 |
| NUDGE | 645 | 80.63% | 0.236 |
| NUDGE+ | 660 | 82.50% | 0.266 |
| RTC | 678 | 84.75% | 0.189 |

NUDGE gained 3.63 percentage points over Naive. RTC led on success and had the lowest action jerk. The Holm-adjusted p-value was 0.040 over paired episodes and 0.099 when grouping by task. Against A2C2 the task-bootstrap 95% interval ranged from −2.9 to +3.5 points. The clearer advantage is cost. On one Xeon core, median FP32 inference with prepared inputs took 0.281 ms for the 0.56M-parameter NUDGE+ head and 30.257 ms for the 21.58M-parameter A2C2 head. These timings exclude the VLA. [Table III](https://arxiv.org/pdf/2612.38437v1#page=11) · [Tables IV–V](https://arxiv.org/pdf/2612.38437v1#page=12)

At unseen delays of 1.0, 1.1 and 1.2 s on Spatial alone, NUDGE solved 189/300 episodes against 190 for Naive. NUDGE+ solved 224 (74.7%), five points above RTC’s 209 (69.7%, adjusted p = 0.19). NUDGE+ also differs from NUDGE in sample weighting, targets and training budget. Combining RTC with NUDGE+ without retraining gave 230/300, while adding NUDGE to RTC lowered action jerk from 0.208 to 0.176 and reduced successes to 203. [§IV-E–F](https://arxiv.org/pdf/2612.38437v1#page=6) · [Table VI](https://arxiv.org/pdf/2612.38437v1#page=13)

{% assign composition = page.figures[3] %}{% include paper-figure.html figure=composition lang="en" %}

### What accounts for 90 lost successes?

For NUDGE+ the authors matched rollout samples, split, sample weights, seed and 160 training epochs. Keeping the transform but removing all five penalties cut success from 660 to 570 out of 800 at d = 12 and 16. That 11.25-point loss (adjusted p < 0.001) measures the combined penalties. Directly predicting seven unrestricted command components gave 640/800 (−2.5 points, p = 0.12) and raised action jerk from 0.266 to 1.321. That comparison also removes the skip connection, bounds, identity initialization and parameter penalties, so it cannot isolate planar rotation. [Appendix III-B](https://arxiv.org/pdf/2612.38437v1#page=12) · [Table VIII](https://arxiv.org/pdf/2612.38437v1#page=14)

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="en" %}

A separate experiment varies only the weight on deviation from the original command. Raising it from zero to one took success from 59% to 74% with Spatial rollout supervision and from 60.5% to 63.5% with all-suite demonstrations. Each head faced 200 paired episodes at d = 20 and 24 with different seeds from the main study. [Fig. 10](https://arxiv.org/pdf/2612.38437v1#page=13)

### What changes on the physical arm?

SmolVLA and NUDGE shared 72 training and eight held-out demonstrations. NUDGE+ used 157 delayed rollouts. Five positions, three yaw angles and two repeats gave 30 attempts per method and schedule. At natural latency the next query starts after 25 commands and the arm continues until it arrives. At scheduled delay it starts immediately. The nominal 25 steps at 30 Hz take 0.83 s. Measured means ranged from 0.906 to 1.192 s across methods. [Table II](https://arxiv.org/pdf/2612.38437v1#page=7) · [Training split](https://arxiv.org/pdf/2612.38437v1#page=11)

| ALOHA2 insertions / 30 | Naive | RTC | A2C2 | NUDGE | NUDGE+ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Natural, 6–14 steps | 21 | 22 | 20 | 24 | 22 |
| Scheduled, 25 steps | 16 | 17 | 18 | 21 | 23 |

NUDGE gained 10.0 and 16.7 points over Naive, with overlapping 95% intervals. At 25 steps NUDGE spent about 40% as long as A2C2 on each correction. Yet NUDGE had the highest physical jerk, 9.84 rad/s³ versus 8.69 for Naive and 4.89 for RTC in this regime. Simulation averages the norms of third differences across seven command components. Hardware uses the RMS jerk from differentiating six smoothed left-arm joint velocities twice over the first ten seconds or until earlier termination. [Fig. 8](https://arxiv.org/pdf/2612.38437v1#page=8) · [Appendix II-C](https://arxiv.org/pdf/2612.38437v1#page=11)

## Further Analysis

I would keep NUDGE’s separation of command selection and correction, then score each manipulation stage separately as in the banana trials.

**Limitation (my reading).** At 25 steps the mean time from observation receipt to chunk start was 1,007 ms for NUDGE and 906 ms for Naive. [Table II](https://arxiv.org/pdf/2612.38437v1#page=7)

**Proposed check.** Match the wall-clock delay and control rate across placements, then compare continuous correction with correction only through closure on pickups, insertions and jerk before and after lift.

### Related Papers

- [How wrist motion determines whether to skip a stalled gripper’s first recovery move in LIBERO](/paper/p/2611.35684/)
- [How Sys0.5 keeps a LEAP Hand moving after the last joint target runs out](/paper/p/2612.19876/)
- [How the SO101 energy study schedules a ten-step head start for the next π₀.₅ prediction](/paper/p/2612.12567/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language-action model(VLA)이 다음 동작을 계산하는 동안 로봇은 계속 움직인다. 잡으라는 명령이 도착했을 때 손가락이 예상보다 물체에 더 가까워졌을 수 있다.
- **기여.** NUDGE는 VLA를 고정하고 각 명령을 실행하기 직전에 새 관측으로 보정한다. NUDGE+는 지연을 겪은 로봇의 궤적에서 같은 보정 방식을 학습한다.
- **Novelty.** 처음에는 원래 명령을 그대로 통과시키고, 정해진 범위 안에서 gain과 bias를 학습한다. 시뮬레이션에서는 평면 회전도 허용한다. 원래 명령에서 멀어지면 loss가 커진다.
- **검증.** 약 1초 지연에서 실물 ALOHA2가 바나나를 상자에 넣은 횟수는 16/30에서 21/30으로 늘었다. LIBERO의 0.6초와 0.8초 지연을 합친 800회에서 NUDGE(0.56M)는 645회, A2C2(21.58M)는 642회 성공했다.
- **한계.** 실물 task는 하나다. 시뮬레이션에서 NUDGE의 명령은 A2C2보다 매끄러웠지만, 실제 관절에서 측정한 jerk는 두 지연 조건 모두 NUDGE가 가장 컸다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 바나나를 잡을 때 50개 명령 중 어디부터 쓸까?

중심에서 9 cm 떨어진 자리에 바나나를 −30°로 돌려 놓았다. 그림 7 왼쪽에서 gripper는 빈 채로 올라오고, 오른쪽에서는 바나나가 따라 올라온다. 둘 다 같은 SmolVLA checkpoint를 쓰고 25 step 뒤에 새 예측으로 넘어간다. 닫는 순간 무엇이 달라질까? [§IV-I](https://arxiv.org/pdf/2612.38437v1#page=7) · [그림 7](https://arxiv.org/pdf/2612.38437v1#page=8)

1. **명령을 예측한다.** 양팔 로봇 ALOHA2의 왼팔을 쓴다. SmolVLA는 높이가 다른 두 카메라의 영상과 언어 지시, 관절 위치로 명령 50개를 한 번에 예측한다. 이 묶음이 **action chunk**다. 한 행은 팔마다 관절 여섯 개와 gripper의 목표를 담는다. 관절은 관측 당시 위치에 예측한 offset을 더해 절대 목표값을 구한다. Gripper는 처음부터 절대 위치를 쓴다.
2. **새 chunk로 넘어간다.** 로봇은 멈춰서 첫 chunk를 기다렸다가 0번부터 보정 없이 실행한다. 각 chunk를 시작할 때 다음 inference도 시작한다. 25 step이 지나면 두 방식 모두 새 chunk에서 이미 시간이 지난 0~24번을 건너뛴다. 팔이 예상보다 더 움직였더라도 25번부터 쓴다.
3. **실행 직전에 관절을 다시 읽는다.** Naive는 고른 목표값 a를 그대로 보낸다. NUDGE는 현재 관절 위치 s를 읽고 **s + g × (a − s) + b**를 보낸다. Gain g는 목표까지 남은 거리를 조절한다. 이미 도착했다면 bias b로만 목표를 옮길 수 있다. 실물용 head는 매번 새 관측으로 gain과 bias를 14개씩 낸다. Log gain 범위는 ±0.4, bias는 팔이 ±0.08 rad, gripper가 자체 좌표로 ±0.12다. [식 17](https://arxiv.org/pdf/2612.38437v1#page=10) · [부록 I-E, II-A](https://arxiv.org/pdf/2612.38437v1#page=11)

{% assign pickup = page.figures[1] %}{% include paper-figure.html figure=pickup lang="ko" %}

바나나가 들리면 pickup으로 센다. 상자에 넣어야 최종 성공인데 사진은 들어 올릴 때까지만 보여 준다. 지연을 25 step으로 고정한 30회 전체에서 NUDGE는 바나나를 22번 들어 올리고 21번 상자에 넣었다. Naive는 16번 들어 올려 모두 상자에 넣었다. NUDGE는 운반 단계에 여섯 번 더 진입했다. 들어 올린 뒤 실패한 건 전체 22회 중 한 번이었다. [표 II와 그림 6](https://arxiv.org/pdf/2612.38437v1#page=7) · [채점 기준](https://arxiv.org/pdf/2612.38437v1#page=11)

### 두 예측 사이에 보정기는 무엇을 볼까?

**LIBERO 시뮬레이션**에서는 고정된 π₀.₅가 명령 50개를 예측한다. 지연이 d step이고 새 chunk에서 이미 u개를 실행했다면 다음은 d + u번이다. 한 chunk에서 실행할 명령 수 e는 d가 8 이하면 10, 더 크면 d다. 아래 병을 잡는 예는 20 Hz에서 0.6초 지연이니 d = e = 12로 12~23번을 쓴다. [식 2–5](https://arxiv.org/pdf/2612.38437v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.38437v1#page=5)

| 보정기 입력 | 차원 | 50 ms마다 확인하는 값 |
| --- | ---: | --- |
| 로봇 상태 | 8 | End effector의 위치와 axis-angle 자세, gripper 관절 두 개의 위치 |
| 선택한 명령 | 7 | 이동량, world frame의 각 축에 대한 axis-angle 회전, gripper 명령 |
| 주변 명령의 변화 | 70 | 선택한 행 앞뒤로 다섯 개씩 이웃한 명령의 차이. Chunk 범위를 벗어나면 0 |
| 실행 이력 | 35 | 앞서 보정한 값까지 포함해 실제로 보낸 최근 명령 다섯 개 |
| 외부 RGB 카메라 | 1,536 | 현재 16 × 16 영상과 직전 영상 대비 차이 |
| 시점 | 2 | 실행 진도 u/e와 지연 d/16. 학습 범위를 벗어나도 분모 16은 유지 |

1,658개 입력값에 언어 지시나 VLA의 hidden feature는 없다. MLP는 폭 256의 은닉층 세 개에 SiLU와 dropout 5%를 쓰고 tanh로 15개 값을 낸다. 마지막 층을 0으로 초기화하면 모든 gain은 1, bias와 회전각은 0이라 원래 명령이 그대로 나간다. Gain에 해당하는 출력 r은 exp(0.7r)로 바꿔 곱한다. x와 y의 크기를 따로 조절한 뒤 평면에서 최대 0.5 rad 돌리고 bias를 더한다. 내려갈 때와 올라올 때의 gain은 따로 둔다. 회전 명령에는 축별 gain 세 개를 쓰고 gripper에는 bias만 더한다. Bias 일곱 개의 절댓값은 원래 명령의 좌표계에서 이동 0.25, 회전 0.20, gripper 0.35로 제한한다. 표준화는 MLP 입력에만 적용한다. [식 6–7](https://arxiv.org/pdf/2612.38437v1#page=4) · [부록 I](https://arxiv.org/pdf/2612.38437v1#page=10)

{% assign bottle = page.figures[2] %}{% include paper-figure.html figure=bottle lang="ko" %}

같은 상태에서 Naive는 병을 놓치고 NUDGE는 잡았다. 최대 3.4 mm는 이동 명령을 바꾼 양이다. 실제 손목 변위는 그래프에서 알 수 없다. [그림 1](https://arxiv.org/pdf/2612.38437v1#page=1)

### 보정할 때 정답은 어디서 오나?

**NUDGE**는 시연의 시점 t에서 고정 VLA를 오프라인으로 실행한다. 예측 중 d + u번 명령에 짝지을 영상과 상태, 전문가 명령은 나중 시점인 t + d + u에서 가져온다. 시연에는 보정한 명령의 이력이 없다. 그래서 inference마다 0과 1 사이에서 가중치를 균일하게 하나 뽑고, 직전의 전문가 명령과 과거 예측을 그 비율로 섞어 이력을 만든다. 시연 1,693개에서 이렇게 2,885,660쌍을 얻었다. [식 8](https://arxiv.org/pdf/2612.38437v1#page=4) · [표본 수](https://arxiv.org/pdf/2612.38437v1#page=10)

**NUDGE+**는 보정 없이 지연을 겪는 policy를 실행해 시연에서 벗어난 상태도 수집한다. 남겨 둔 각 시점의 관측으로 고정 policy를 오프라인에서 다시 불러 첫 명령을 target으로 삼는다. 이때 성공 경로에서 너무 멀어지면 새 예측도 믿기 어렵다. 같은 task에서 d = 4로 성공한 궤적의 end effector 위치를 기준점으로 모은다. 12 step 뒤부터 가장 가까운 기준점과의 거리가 3.5 cm를 넘거나 최저 기준점보다 1.5 cm 넘게 낮은지 본다. 어느 한 조건이 세 번 이어지면 첫 위반부터 뒤를 잘라낸다. 실패한 궤적에서도 접근 과정은 배울 수 있다. 보정하지 않는 첫 chunk까지 제외하니 rollout 1,305개에서 163,213개 표본이 남았다. [식 9–10](https://arxiv.org/pdf/2612.38437v1#page=4) · [부록 I-C–D](https://arxiv.org/pdf/2612.38437v1#page=10)

두 head 모두 보정한 명령과 target 사이의 MSE, 보정한 명령과 원래 명령 사이의 MSE를 같은 비중으로 줄인다. 양쪽 모두 이동, 회전, gripper에 각각 2, 1, 0.25의 가중치를 준다. Log gain, bias, 평면 회전각의 제곱에는 0.01, tanh 출력의 제곱에는 0.001을 곱해 더한다. 앞의 두 항만 두고 한 표본의 출력을 자유롭게 고른다면 원래 명령과 target의 중간에서 loss가 가장 작다. 나머지 항은 변환 자체를 작게 유지하도록 한다. [식 11](https://arxiv.org/pdf/2612.38437v1#page=4) · [식 12–13과 설정](https://arxiv.org/pdf/2612.38437v1#page=5)

## 검증 결과

### 작은 head로도 충분한 조건은?

시뮬레이션에서는 과거 관측을 써서 지연을 만들고 초기 상태와 seed를 맞췄다. 40개 task를 지연별로 열 번씩 시도했다. A2C2 보정기는 NUDGE와 같은 시연으로 학습하되 자체 image encoder를 끄고 π₀.₅의 feature와 task ID를 받았다. Real-time chunking(RTC)은 이미 실행하기로 정한 명령을 반영해 다음 chunk를 생성한다. [§IV-A와 표 I](https://arxiv.org/pdf/2612.38437v1#page=5)

| LIBERO 0.6초와 0.8초 합산 | 성공 횟수 / 800 | Success rate | Action jerk |
| --- | ---: | ---: | ---: |
| Naive | 616 | 77.00% | 0.285 |
| A2C2 | 642 | 80.25% | 0.271 |
| NUDGE | 645 | 80.63% | 0.236 |
| NUDGE+ | 660 | 82.50% | 0.266 |
| RTC | 678 | 84.75% | 0.189 |

NUDGE는 Naive보다 3.63%p 높았다. RTC가 가장 많이 성공했고 action jerk도 가장 작았다. Holm 보정 후 짝지은 episode 단위로는 p = 0.040, task별로 묶으면 p = 0.099다. A2C2와의 차이는 task 단위 bootstrap 95% 구간이 −2.9~+3.5%p였다. 계산 비용에서 차이가 더 분명하다. 입력을 준비해 두고 Xeon 코어 하나에서 FP32로 잰 inference 시간 중앙값은 0.56M parameter의 NUDGE+ head가 0.281 ms, 21.58M의 A2C2가 30.257 ms였다. VLA 실행 시간은 제외했다. [표 III](https://arxiv.org/pdf/2612.38437v1#page=11) · [표 IV–V](https://arxiv.org/pdf/2612.38437v1#page=12)

Spatial만 놓고 학습 범위 밖인 1.0초, 1.1초, 1.2초 지연을 합치면 300회 중 NUDGE가 189회, Naive가 190회 성공했다. NUDGE+는 224회(74.7%)로 RTC의 209회(69.7%)보다 5%p 높았다(보정 p = 0.19). NUDGE와 NUDGE+는 학습 표본의 가중치와 target, 학습량도 다르다. 재학습 없이 RTC에 NUDGE+를 더하면 230회 성공했다. RTC에 NUDGE를 더하자 action jerk는 0.208에서 0.176으로 줄고 성공 횟수도 203회로 줄었다. [§IV-E–F](https://arxiv.org/pdf/2612.38437v1#page=6) · [표 VI](https://arxiv.org/pdf/2612.38437v1#page=13)

{% assign composition = page.figures[3] %}{% include paper-figure.html figure=composition lang="ko" %}

### 성공 횟수가 90회 줄었을 때 무엇을 뺐나?

NUDGE+의 rollout 표본과 분할, 표본 가중치, seed를 맞추고 160 epoch씩 학습했다. 변환 구조를 유지하고 다섯 가지 penalty를 모두 빼자 d = 12와 16에서 800회 중 성공 횟수가 660회에서 570회로 줄었다. 이 11.25%p 차이(보정 p < 0.001)는 다섯 항을 합친 효과다. 명령의 일곱 성분을 제한 없이 직접 예측하면 640/800(−2.5%p, p = 0.12)이고 action jerk는 0.266에서 1.321로 커졌다. 이때는 원래 명령이 지나가는 skip connection, 출력 범위 제한, 초기의 항등 변환과 parameter penalty도 함께 빠져 평면 회전만의 기여를 가려낼 수 없다. [부록 III-B](https://arxiv.org/pdf/2612.38437v1#page=12) · [표 VIII](https://arxiv.org/pdf/2612.38437v1#page=14)

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="ko" %}

원래 명령과의 차이에 매기는 deviation penalty만 바꾼 실험은 따로 있다. 그 가중치를 0에서 1로 올리자 Spatial rollout으로 학습한 경우 success rate가 59%에서 74%로, 전체 suite 시연으로 학습한 경우 60.5%에서 63.5%로 올랐다. 본 실험과 다른 seed로 d = 20과 24에서 head마다 200회씩 짝지어 평가했다. [그림 10](https://arxiv.org/pdf/2612.38437v1#page=13)

### 실제 팔에서는 무엇이 달라졌나?

SmolVLA와 NUDGE는 같은 시연 72개로 학습하고 8개를 따로 뒀다. NUDGE+는 지연을 준 rollout 157개를 썼다. 위치 다섯 곳과 yaw 세 가지의 조합마다 두 번씩 시도해 방법과 지연 조건마다 30회다. 자연 지연에서는 명령 25개를 보낸 뒤 다음 예측을 요청하고 응답이 올 때까지 기존 chunk를 실행한다. 반면 25 step 고정 조건에서는 시작과 동시에 요청한다. 30 Hz 기준 25 step은 0.83초지만, 방법별 실측 평균은 0.906~1.192초였다. [표 II](https://arxiv.org/pdf/2612.38437v1#page=7) · [학습 자료 분할](https://arxiv.org/pdf/2612.38437v1#page=11)

| 실물 ALOHA2에서 상자에 넣은 횟수 / 30 | Naive | RTC | A2C2 | NUDGE | NUDGE+ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 자연 지연, 6~14 step | 21 | 22 | 20 | 24 | 22 |
| 고정 지연, 25 step | 16 | 17 | 18 | 21 | 23 |

두 조건에서 NUDGE가 Naive보다 각각 10.0%p, 16.7%p 높았고 95% 신뢰구간은 겹쳤다. 25 step 조건에서 NUDGE의 보정 시간은 A2C2의 약 40%였다. 그런데 실제 관절 jerk는 NUDGE가 9.84 rad/s³로 가장 컸고 Naive는 8.69, RTC는 4.89였다. 시뮬레이션에서는 명령 일곱 성분의 3차 차분 크기를 평균 낸다. 실물에서는 처음 10초간 수집한 왼팔 여섯 관절의 속도를 평활화하고 두 번 미분해 jerk의 RMS를 구한다. 더 일찍 끝나면 종료 시점까지만 쓴다. [그림 8](https://arxiv.org/pdf/2612.38437v1#page=8) · [부록 II-C](https://arxiv.org/pdf/2612.38437v1#page=11)

## 추가 분석

필자는 명령을 고르는 단계와 보정하는 단계를 분리한 설계를 택하겠다. 바나나 실험처럼 각 동작의 성공을 따로 세면 어디서 이득을 얻었는지 보인다.

**한계(필자의 판단).** 같은 25 step에서도 관측 후 chunk를 시작하기까지 NUDGE는 평균 1,007 ms, Naive는 906 ms가 걸렸다. [표 II](https://arxiv.org/pdf/2612.38437v1#page=7)

**확인 제안.** 위치별로 실제 지연과 제어 주기를 맞추고 계속 보정할 때와 gripper가 닫힐 때까지만 보정할 때의 pickup 횟수, 최종 성공 횟수와 들어 올리기 전후의 jerk를 비교해 보자.

### 관련 논문

- [LIBERO에서 손목 움직임으로 걸린 gripper의 첫 탈출 동작을 건너뛸지 정하는 방법](/paper/p/2611.35684/)
- [마지막 관절 목표가 소진된 뒤에도 Sys0.5가 LEAP Hand를 움직이는 방법](/paper/p/2612.19876/)
- [SO101의 에너지 실험에서 다음 π₀.₅ 예측을 10 step 앞당겨 요청하는 방식](/paper/p/2612.12567/)
