---
layout: paper-brief
nav_exclude: true
section: paper
title: "Visual State-Attention Stagnation for Detecting and Escaping VLA Failures"
description: "VSAS detects stalls in a robot policy’s visual features and attention. Amplifying small visual changes raised GR00T N1.7 success from 49% to 65.6% on a real UR10e."
paper_id: "arxiv:2612.16143"
permalink: /paper/p/2612.16143/
comment_id: paper-2612.16143
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Hyeonbeom Choi", "Daechul Ahn", "Taewook Kang", "Jonghyun Choi"]
affiliations: ["Seoul National University"]
venue: "arXiv preprint (cs.RO, cs.CV, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16143v1
aliases: ["VSAS", "Visual State-Attention Stagnation", "AVS", "Amplified Visual State"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16143v1
  - label: Project and rollout videos
    url: https://hyeonbeomchoi.github.io/projects/vsas/
summary: "VSAS detects persistent stalls by tracking both a VLA’s visual features and where its action queries attend. Using that signal to amplify small changes in the visual features raised GR00T N1.7 task success from 49.0% to 65.6% on a real UR10e."
summary_ko: "VSAS는 VLA의 시각 특징과 action query가 주의를 기울이는 위치를 함께 추적해 실행이 정체하는 구간을 감지한다. 이 신호로 작은 시각 변화를 증폭하자 실물 UR10e에서 GR00T N1.7의 과제 성공률이 49.0%에서 65.6%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, family.vla, agent.failure-recovery, trainstage.training-free, goal.success-improvement, release.demo-video]
featured_tags: [topic.failure-detection, agent.failure-recovery, trainstage.training-free, armmodel.ur10e, bench.libero]
conditions:
  - label: "π0.5 · VSAS detection and AVS steering on LIBERO-ID, including the moka-pot fork"
    source: "Tables 1, 3 and 14, Fig. 5, §§13.1–13.2 and 17.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, evalenv.simulation, bench.libero, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, execution.action-chunking]
  - label: "GR00T N1.7 · VSAS and AVS on the four LIBERO-ID suites"
    source: "Tables 1, 3, 14 and 15, §§13.1–13.2"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, backbone.dit, evalenv.simulation, bench.libero, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "π0-FAST · read greedy action-token attention for VSAS and steer before decoding"
    source: "Tables 1, 3 and 14, §13.1"
    base_model: modelname.pi0-fast
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.autoregression, inference.deterministic, evalenv.simulation, bench.libero, execution.action-chunking, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "SmolVLA · VSAS and AVS on LIBERO-ID, including the plate-pushing rollout"
    source: "Tables 1, 3 and 14, Fig. 4 and §17.1"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, evalenv.simulation, bench.libero, execution.action-chunking, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Unsteered LIBERO-ID policies · task completion before visual amplification"
    source: "Table 3, base rows, and §11"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.gr00t-n1-7, modelname.pi0-fast, family.vla, evalenv.simulation, bench.libero, exposure.in-distribution, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
  - label: "π0.5 · VSAS failure detection on RoboCasa365 Atomic-Seen"
    source: "Table 2, §§11–12.1 and Table 14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, evalenv.simulation, bench.robocasa365, protocol.offline-evaluation, collectionmethod.policy-rollouts, statistics.multiple-seeds]
  - label: "GR00T N1.5 · VSAS failure detection on RoboCasa365 Atomic-Seen"
    source: "Table 2, §§11–12.1 and Table 14"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, evalenv.simulation, bench.robocasa365, protocol.offline-evaluation, collectionmethod.policy-rollouts, statistics.multiple-seeds]
  - label: "SAFE-MLP / SAFE-LSTM · train failure classifiers on other tasks and score the held-out fold"
    source: "Tables 1–2 and §10.7"
    tags: [methodrole.baseline, evalenv.simulation, protocol.offline-evaluation, learning.supervised-learning, split.task-split, exposure.held-out]
  - label: "LIBERO-ID · score components, history, and always-on amplification ablations"
    source: "Table 6, §5.3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Plus Long · AVS steering under seven perturbation families"
    source: "Table 19, §14"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, bench.libero, exposure.out-of-distribution, scenario.long-horizon, robust.visual-shift, robust.sensor-noise, probe.input-perturbation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "UR10e · post-trained GR00T N1.7 without steering on four tabletop tasks"
    source: "Table 4, §13.6 and Fig. 6"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, trainstage.post-training, evalenv.real-robot, scenario.tabletop, armmodel.ur10e, armcount.single-arm, embodiment.fixed-base-arm, eefmodel.robotiq-2f-85, eef.adaptive-gripper, morphology.two-finger, modality.proprioception, modality.language, cameraview.multi-view, execution.receding-horizon, action.cartesian-delta, action.gripper-command, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "UR10e · AVS on the same GR00T N1.7 with matched initial object configurations"
    source: "Table 4, §§5.1 and 13.6 and Fig. 6"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, evalenv.real-robot, scenario.tabletop, armmodel.ur10e, armcount.single-arm, embodiment.fixed-base-arm, eefmodel.robotiq-2f-85, eef.adaptive-gripper, morphology.two-finger, modality.proprioception, modality.language, cameraview.multi-view, execution.action-chunking, execution.receding-horizon, execution.closed-loop, action.cartesian-delta, action.gripper-command, task.grasping, task.pick-and-place, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Recorded LIBERO-ID decisions · π0.5 observation-to-actions time on one H100"
    source: "Table 16 and §13.3"
    tags: [evalenv.offline-replay, bench.libero, modelname.pi0-5, protocol.offline-evaluation, metric.latency]
figures:
  - image: /paper/p/2612.16143/images/vsas-alarm-and-avs.png
    alt:
      en: "Diagram of visual tokens, action attention, a cumulative alarm, and amplification of the visual residual"
      ko: "시각 token과 action attention의 변화를 받아 누적 경보와 visual residual 증폭으로 나누는 구조"
    caption:
      en: "The two branches use different quantities. The detector accumulates scores to raise an alarm. AVS uses the preceding decision’s score to scale the residual passed to the frozen policy."
      ko: "위쪽 경보는 여러 decision의 점수를 누적한다. 아래쪽 AVS는 직전 decision 점수로 현재 visual residual을 얼마나 키워 고정된 policy에 보낼지 정한다."
    locator: "Fig. 2 · p. 3"
    source: "https://arxiv.org/pdf/2612.16143v1#page=3"
  - image: /paper/p/2612.16143/images/vsas-moka-pot-attention.png
    alt:
      en: "Two simulated rollouts fork beside a moka pot, with feature-change and action-attention overlays at step 430"
      ko: "모카포트 옆에서 갈라진 두 simulation rollout과 step 430에서의 feature 변화 및 action attention"
    caption:
      en: "Read across each row from step 430. The first overlay shows large additions to the visual tokens. The next shows where the action queries attend. The lower row grasps the pot by step 465."
      ko: "각 행을 step 430부터 오른쪽으로 읽는다. 첫 overlay는 시각 token에 크게 더해진 값을, 옆의 overlay는 action query의 attention을 나타낸다. 아래 행은 step 465에 포트를 잡는다."
    locator: "Fig. 5 · p. 8"
    source: "https://arxiv.org/pdf/2612.16143v1#page=8"
  - image: /paper/p/2612.16143/images/vsas-real-robot-tasks.png
    alt:
      en: "UR10e moving a lemon, gathering fruit, stacking cubes, and hanging tape from either peg"
      ko: "레몬 옮기기, 과일 담기, 블록 쌓기, 위·아래 걸이에 테이프 걸기를 수행하는 UR10e"
    caption:
      en: "The five rows illustrate four real tasks. The last two show alternative target pegs for HangTape. Both targets contribute to its single 24-trial result per condition in Table 4."
      ko: "다섯 행은 실물 과제 네 개를 보여준다. 마지막 두 행은 HangTape의 서로 다른 목표 걸이다. Table 4는 두 걸이를 합쳐 조건당 24회로 집계한다."
    locator: "Fig. 6 · p. 22"
    source: "https://arxiv.org/pdf/2612.16143v1#page=22"
---

## At a Glance

- **Problem.** A blocked gripper can keep sending a VLA nearly the same view until its action budget runs out. A short pause can also be part of a successful grasp.
- **Contribution.** Visual State-Attention Stagnation (VSAS) measures persistent repetition inside a policy. Amplified Visual State (AVS) uses what the camera still sees changing to steer the next action.
- **Novelty.** Two changes must both be unusually small compared with successful execution. The previous score controls a correction to the current visual tokens, so the policy can act and update its score in one forward pass.
- **Evidence.** With 24 trials per task per condition on four real tasks, a fixed GR00T N1.7 improved from 49.0% to 65.6% success with AVS. In simulation the detector reached 98.8–99.4% AUROC across four LIBERO-ID policies.
- **Limitation.** Successful episodes also accumulated substantial stagnation under severe camera blur. An alarm signals risk, while recovery must be assessed by whether the robot completes its instruction.

{% assign display_figure = page.figures[0] %}{% include paper-figure.html figure=display_figure lang="en" %}

## Mechanism

In a LIBERO-Long task, π0.5 must put two moka pots on a stove. By step 430 the gripper is beside a pot, making small movements. The stove occupies a prominent part of the view, and the action queries still give it substantial attention. The policy keeps issuing actions, yet the pot stays where it is. To see what could change this decision, the researchers saved the simulator state and the monitor’s two running averages. They resumed from that history with steering enabled and supplied the same flow-matching noise at each decision as in the original run. The two branches therefore begin with the same evidence about the gripper and the same randomness for generating actions. [Fig. 5 and §5.4](https://arxiv.org/pdf/2612.16143v1#page=8) · [§17.1](https://arxiv.org/pdf/2612.16143v1#page=24)

The first signal records what the policy can see. On LIBERO, π0.5 produces 256 SigLIP tokens for each of two camera images. Each of the 512 tokens is a feature vector at an image location. The second signal records how action queries distribute their attention over these locations. At the last of ten denoising steps, the authors average the attention weights across heads, ten predicted action positions and 18 joint self-attention layers. They retain the image-token entries and normalize them to sum to one. A policy can keep seeing the same objects while reallocating attention between them. Simultaneously tracking the features and the distribution preserves this distinction. For an autoregressive policy such as π0-FAST, the analogous queries are the positions that predict action tokens during greedy decoding. [§3.1](https://arxiv.org/pdf/2612.16143v1#page=3) · [Table 14 and §13.1](https://arxiv.org/pdf/2612.16143v1#page=19)

Each signal has an exponential moving average (EMA) from earlier decisions. For the feature vectors the monitor computes cosine distance to the preceding average at the same token position, then takes the mean across positions. For attention it uses total variation, half the sum of absolute differences between the two normalized distributions. In the π0.5 LIBERO setting, an EMA coefficient of 0.9 gives a history of roughly ten decisions. Even if the gripper pauses for one decision, the average can still carry the evidence of its recent approach. To compare the distances, the method looks up each in its own empirical distribution from successful rollouts. Each factor is the fraction of calibration decisions with a larger change. Multiplying the factors makes the score high when *both* current changes are small. If attention has already shifted to a new object, that factor can lower the score even while the scene looks stationary. [Eqs. 2–5 and Fig. 3](https://arxiv.org/pdf/2612.16143v1#page=4)

The detector and the steering method use that score on different schedules. The detector standardizes it against the mean and standard deviation on successful calibration data. It adds the standardized score minus a slack of 0.25 to a running total with a floor at zero. Repeated high scores build evidence. Several normal decisions can drain evidence left by a short pause. In the simulation protocol, the threshold is the 46th smallest of the peak totals in 50 successful calibration episodes. The first crossing raises an alarm, targeting a 10% false-alarm rate on comparable successes. This calculation needs access to internal policy signals and examples of successful execution. It has no failure-label training objective. [Eq. 6 and §3.2](https://arxiv.org/pdf/2612.16143v1#page=4) · [§12.1](https://arxiv.org/pdf/2612.16143v1#page=16)

AVS can influence the next action before an alarm is raised. It takes the current raw visual tokens, subtracts their preceding EMA, and adds a scaled copy of that difference back to the current tokens. With π0.5 on LIBERO-ID the gain equals the previous decision’s score. In the general rule the gain is a constant times that score raised to a positive exponent. Using the previous score matters because the current attention only exists once the current action has been computed. The frozen policy consumes the modified tokens, returns the action chunk, and exposes its attention in the same pass. The monitor updates its visual history with the **raw** tokens and its attention history with the attention produced by the **steered** pass. A change in that attention lowers the next gain. The first two decisions carry zero gain. Thereafter, π0.5 executes the first five of ten predicted steps, observes again, and repeats until task success or the horizon. [Eq. 9](https://arxiv.org/pdf/2612.16143v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.16143v1#page=19)

At the moka-pot fork, amplification shifts attention from the stove toward the gripper and pot, and the steered branch grasps the pot by step 465. It completes the instruction at step 495. The baseline is still beside the pot at step 465 and reaches the 520-step limit. The figure’s feature overlay marks the 15% of third-person image tokens receiving the largest added-vector norms. The attention overlay instead shows where action queries assign weight, omitting background locations that have consistently high weight in both branches. Together they locate a small change that reached the action generator and show what the robot did afterward. The images illustrate one controlled branch. The rates across repeated tasks come from separate experiments. [Fig. 5](https://arxiv.org/pdf/2612.16143v1#page=8) · [§17.1](https://arxiv.org/pdf/2612.16143v1#page=24)

{% assign display_figure = page.figures[1] %}{% include paper-figure.html figure=display_figure lang="en" %}

## Evidence

The detection experiment asks whether a monitor can recognize episodes that ultimately fail. All monitors use the same cumulative scoring protocol. The authors pool three seeds per policy, with 6,000 rollouts across the four LIBERO-ID suites and 2,700 across 18 RoboCasa365 Atomic-Seen tasks. They repeat the calibration draw 20 times and evaluate on episodes outside each draw. On LIBERO-ID the four VSAS AUROCs range from 98.8% to 99.4%. On RoboCasa365, where the original policies succeed in fewer than half their trials, π0.5 reaches 95.5% AUROC and GR00T N1.5 reaches 87.4%. The corresponding SAFE-MLP values are 77.6% and 77.0%. At a nominal 10% false-alarm level VSAS detects 85.0% and 61.6% of failures respectively. Timing matters separately. With SmolVLA on LIBERO-ID, TIDE achieves 76.0% on the timestep-wise metric that rewards early warnings, compared with 71.4% for VSAS. [Tables 1–2](https://arxiv.org/pdf/2612.16143v1#page=5) · [§§11–12](https://arxiv.org/pdf/2612.16143v1#page=15)

To test steering, the researchers run the policies again and count completed instructions. On the four standard LIBERO suites, π0.5 goes from 96.7% to 98.4% average success. GR00T N1.7 moves from 94.5% to 96.6%, π0-FAST from 90.6% to 92.4%, and SmolVLA from 80.6% to 82.1%. The Long suite provides the most room to improve for each policy. For example, GR00T N1.7 rises from 87.9% to 92.3% there. Holding the in-distribution calibration fixed, the authors also evaluate 2,519 perturbed Long-suite variants over three seeds. The average across these variants changes from 79.1% to 81.1% for π0.5 and from 66.6% to 68.0% for GR00T N1.7. Those trials vary the scene, robot start, language or visual conditions and retain a 520-step horizon. [Table 3](https://arxiv.org/pdf/2612.16143v1#page=6) · [Table 19](https://arxiv.org/pdf/2612.16143v1#page=22)

Does any amplification help? Table 6 keeps the π0.5 policy and its LIBERO-ID tasks fixed and changes the gate. Always amplifying the residual drops success to 84.9%, compared with 96.7% for the base policy and 98.4% for the full gate. A gate based on visual features alone yields 96.5%. Attention alone yields 97.8%. Comparing the two signals with the immediately preceding decision in place of their moving averages gives 97.2%. The always-on result identifies a cost of disturbing decisions that were already making progress. The feature-only result explains why a camera view that changes little is insufficient to decide when steering will help. The aggregate experiment also demands a stronger outcome than a lower stagnation score. The robot must finish the task. [Table 6 and §5.3](https://arxiv.org/pdf/2612.16143v1#page=7)

The real robot is a six-axis UR10e with a Robotiq 2F-85 gripper. GR00T N1.7 receives a language instruction, absolute joint positions and two 224 × 224 RGB images from third-person and wrist RealSense D455 cameras. Its 16-step chunk contains relative end-effector pose changes and binary gripper commands. The controller executes eight steps at 30 Hz before the next decision. The authors post-trained the base policy on 24 demonstrations per task, then used 25 successful unsteered rollouts for AVS calibration. The real steering test used 12 matched initial configurations per task and two trials per configuration in each condition. HangTape combines six starting tape positions with two possible target pegs. Each task has a time limit equal to three times its longest demonstration. [§13.6](https://arxiv.org/pdf/2612.16143v1#page=20) · [Calibration and time limit](https://arxiv.org/pdf/2612.16143v1#page=21)

| Real task on GR00T N1.7 | Base success | With AVS |
| --- | ---: | ---: |
| Put the lemon on the plate | 19/24 (79.2%) | 23/24 (95.8%) |
| Put the orange and banana in the basket | 4/24 (16.7%) | 8/24 (33.3%) |
| Stack the red cube on the green cube | 10/24 (41.7%) | 16/24 (66.7%) |
| Hang the tape on the instructed peg | 14/24 (58.3%) | 16/24 (66.7%) |

The real GR00T N1.7 completed 47 of 96 attempts without steering and 63 of 96 with AVS, counting 24 attempts per task in each condition. The counts follow from the reported percentages and the trial denominator. Table 4 gives 49.0% and 65.6% as its rounded averages. StackCube accounts for six of the 16 additional completions, while PlaceFruits remains the most difficult task even after its success count doubles. The matched initial configurations support comparing completion under the two settings. To say how often a specific alarm led to recovery would require a per-rollout breakdown linking the alarms, the intervention and the final outcome. [Table 4](https://arxiv.org/pdf/2612.16143v1#page=6) · [§13.6](https://arxiv.org/pdf/2612.16143v1#page=20)

{% assign display_figure = page.figures[2] %}{% include paper-figure.html figure=display_figure lang="en" %}

## Further Analysis

The most transferable part of AVS is how it uses the policy’s response to set the *next* correction. Across 1,000 recorded LIBERO-ID decisions replayed on one H100, the median time from observation input to action output was 49.3 ms for π0.5 alone and 50.7 ms with monitoring and steering. [Algorithm 1](https://arxiv.org/pdf/2612.16143v1#page=19) · [Table 16](https://arxiv.org/pdf/2612.16143v1#page=20)

**Limitation (authors).** With strong blur on the external camera, even successful π0.5 episodes spent 75.9% of their decisions above the study’s stagnation-score cutoff, compared with 91.3% for failures. [Table 5](https://arxiv.org/pdf/2612.16143v1#page=7) · [§15](https://arxiv.org/pdf/2612.16143v1#page=21)

**Proposed check.** Under each blur level, measure how many successful runs raise an alarm and how much time remains to intervene at the first crossing in failed runs.

### Related Papers

- [How TRACE reads action attention to detect robot failure](/paper/p/2612.06941/)
- [What Glancer counts as a missed failure or a false alarm](/paper/p/2612.24607/)
- [How APE tracks objects and fingers to catch failed actions](/paper/p/2612.13848/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 걸린 gripper가 같은 자세에서 action을 반복하면 VLA는 거의 같은 영상을 보다가 실행 시간을 소진한다. 성공하는 파지 도중에도 잠시 움직임이 줄어들 수 있다.
- **기여.** Visual State-Attention Stagnation(VSAS)은 policy 내부에서 반복이 이어지는 정도를 측정한다. Amplified Visual State(AVS)는 그 와중에도 카메라에 남은 작은 변화를 키워 다음 action에 반영한다.
- **핵심 설계.** 성공 rollout에 비해 시각 특징과 action attention의 변화가 모두 작아야 높은 점수가 나온다. 직전 점수로 현재 시각 token을 보정하므로 한 번의 forward pass에서 행동 생성과 점수 갱신을 마친다.
- **검증.** 실물 네 과제에서 조건별로 과제당 24회씩 평가했을 때 고정한 GR00T N1.7의 평균 성공률은 49.0%에서 65.6%로 올랐다. 별도의 simulation 감지 평가에서 VSAS의 LIBERO-ID AUROC는 네 policy에 걸쳐 98.8~99.4%였다.
- **한계.** 외부 카메라 영상을 강하게 흐리면 결국 성공한 episode에도 정체 점수가 높은 구간이 길게 나타났다. 경보는 실패 위험을 알려주며, 복구 여부는 실제 과제 완료로 확인해야 한다.

{% assign display_figure = page.figures[0] %}{% include paper-figure.html figure=display_figure lang="ko" %}

## 작동 원리

LIBERO-Long에서 π0.5가 모카포트 두 개를 스토브 위에 올리는 과제를 보자. Step 430에서 gripper는 포트 곁에 있고 팔이 미세하게 움직인다. 화면 속 스토브는 여전히 눈에 잘 띄고, action을 만드는 query의 attention도 스토브에 상당히 남아 있다. 팔에 계속 명령을 보내는데도 포트의 위치는 거의 달라지지 않는다. 저자들은 이 시점의 simulator 상태와 monitor가 유지하던 두 이동평균을 복원해 같은 실행에서 두 갈래를 만들었다. 한쪽에 AVS를 적용하고 각 decision에서 flow matching에 넣는 noise까지 원래 실행과 맞췄다. 다른 초기 배치에서 우연히 쉬운 파지가 나온 가능성을 줄이고, 같은 시각적 단서를 받은 policy에 어떤 개입이 들어갔는지 시간순으로 비교할 수 있다. [Fig. 5와 §5.4](https://arxiv.org/pdf/2612.16143v1#page=8) · [§17.1](https://arxiv.org/pdf/2612.16143v1#page=24)

먼저 policy에서 두 종류의 값을 꺼낸다. 하나는 vision encoder가 본 장면을 표현한 visual state다. LIBERO의 π0.5는 두 카메라에서 각각 SigLIP token 256개를 얻는다. 총 512개 token 각각이 이미지 한 위치의 feature vector다. 다른 하나는 현재 action query가 그 위치들에 배분한 attention이다. 열 번의 denoising 중 마지막 단계에서, 예측하는 열 개 action 위치와 head, 18개 joint self-attention layer에 걸쳐 가중치를 평균한다. 여기서 이미지 위치만 남기고 합이 1이 되도록 정규화하면 어느 위치에 얼마의 가중치를 주는지 나타내는 분포가 생긴다. 물체들이 제자리에 있어도 policy는 스토브에서 gripper로 attention을 옮길 수 있다. 두 양을 따로 유지하는 이유다. π0-FAST처럼 autoregressive decoding을 하는 policy에서는 다음 action token을 예측하는 위치가 시각 token에 주는 attention을 같은 용도로 읽는다. [§3.1](https://arxiv.org/pdf/2612.16143v1#page=3) · [Table 14와 §13.1](https://arxiv.org/pdf/2612.16143v1#page=19)

두 신호의 변화량을 측정할 때 기준점은 직전까지의 지수이동평균(EMA)이다. Visual state에서는 동일 위치의 현재 token과 이전 EMA vector 사이의 cosine distance를 구하고 전체 token에 걸쳐 평균한다. Attention에서는 정규화된 현재 분포와 이전 EMA 분포의 위치별 차이에 절댓값을 씌워 합한 뒤 절반을 취한다. 이 값이 한 위치에서 다른 위치로 옮겨간 가중치의 양을 나타내는 total variation distance다. LIBERO-ID의 π0.5에서 EMA 계수 0.9는 대략 열 번의 decision에 해당하는 이력을 반영한다. 포트에 접근한 직후 한 번 멈췄어도 과거 이동의 흔적은 평균에 남아 있다. 각 변화량에는 단위가 달라서 성공 rollout에서 수집한 두 경험적 분포를 따로 사용한다. 각 분포에서 지금보다 크게 변한 decision의 비율을 구한 뒤 둘을 곱한다. 장면이 정지해 있어도 attention이 이동하면 두 번째 비율이 작아져 정체 점수를 낮춘다. [Eqs. 2–5와 Fig. 3](https://arxiv.org/pdf/2612.16143v1#page=4)

실패 경보와 시각 증폭은 이 점수를 서로 다른 시점에 쓴다. 먼저 경보를 보면, 성공 calibration 자료에서 구한 평균과 표준편차로 점수를 표준화한다. 매 decision마다 표준화 점수에서 여유값 0.25를 뺀 수치를 누적값에 더하되, 누적값이 0 아래로 내려가면 0으로 둔다. 잠시 멈췄다가 다시 진행하는 동안에는 앞서 쌓인 값이 줄고, 정체한 decision이 이어지면 값이 계속 쌓인다. Simulation에서는 성공 calibration episode 50개의 누적 최댓값을 정렬해 작은 쪽에서 46번째를 경보 임계값으로 삼는다. 이 값을 처음 넘은 시점이 경보 시각이다. 같은 분포의 성공 시행에 대한 목표 오경보율은 10%이며, 실패 label로 분류기를 학습하는 과정은 없다. 실행하려면 policy 내부의 두 신호와 정상 동작의 기준을 줄 성공 사례에 접근할 수 있어야 한다. [Eq. 6과 §3.2](https://arxiv.org/pdf/2612.16143v1#page=4) · [§12.1](https://arxiv.org/pdf/2612.16143v1#page=16)

AVS 개입은 누적값이 경보 임계값에 도달하기 전에도 일어날 수 있다. 현재 raw visual token에서 이전 시각 EMA를 뺀 잔차를 구하고, 이 잔차에 gain을 곱해 현재 token에 더한다. 직전 정체 점수의 양의 거듭제곱에 계수를 곱한 값이 gain이며, LIBERO-ID의 π0.5 설정에서는 gain이 직전 점수와 같다. 현재 attention은 이번 action을 계산해야 생기기 때문에 직전 점수를 쓰면 추가 forward pass가 필요 없다. 수정된 token은 학습을 마친 policy의 나머지 부분으로 들어가 action chunk와 attention을 함께 만든다. 시각 EMA에는 **증폭 전 token**을, attention EMA에는 **증폭한 token으로 action을 만들 때 나온 attention**을 넣는다. 따라서 이번 개입으로 attention이 포트 쪽으로 옮겨갔다면 새 점수가 낮아지고 다음번 개입도 약해진다. 처음 두 decision의 gain은 0이다. 이후 π0.5는 열 스텝을 예측해 앞의 다섯 스텝만 실행하고, 새로운 관측을 받아 다시 계산한다. 과제를 달성하거나 허용된 스텝을 다 쓰면 rollout이 끝난다. [Eq. 9](https://arxiv.org/pdf/2612.16143v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.16143v1#page=19)

모카포트 사례에서 AVS를 켜자 attention이 스토브에서 gripper와 포트 쪽으로 옮겨갔고, 이 분기는 step 465에 포트를 잡았다. 이 rollout은 step 495에 과제를 완료했다. 같은 시점에 baseline의 팔은 여전히 포트 곁의 비슷한 자세에 있고, 결국 520스텝 제한에 걸렸다. Fig. 5의 왼쪽 열에서 색을 입힌 곳은 외부 카메라의 시각 token 중 더해진 vector의 크기가 상위 15%인 위치다. 오른쪽 열은 action query가 어느 위치에 가중치를 주었는지 나타내며, 양쪽 분기에서 내내 attention이 높은 배경 위치는 시각화에서 제외했다. 두 열을 이어 읽으면 움직임이 작던 gripper 주변의 특징이 증폭된 위치와, 그때 action 생성에 쓰인 가중치가 옮겨간 위치를 구별할 수 있다. 여기서 관찰한 한 쌍의 궤적을 여러 과제에 걸쳐 평가한 정량 결과가 아래에 이어진다. [Fig. 5](https://arxiv.org/pdf/2612.16143v1#page=8) · [§17.1](https://arxiv.org/pdf/2612.16143v1#page=24)

{% assign display_figure = page.figures[1] %}{% include paper-figure.html figure=display_figure lang="ko" %}

## 검증 결과

감지 실험의 질문은 나중에 실패로 끝난 episode를 진행 중에 얼마나 잘 가려냈느냐다. 비교 대상 monitor에 같은 누적 점수 평가법을 적용했다. LIBERO-ID에서는 네 suite를 합쳐 policy마다 세 seed에서 6,000 rollout을, RoboCasa365 Atomic-Seen에서는 18개 과제에서 policy마다 2,700 rollout을 모았다. Calibration 표본을 스무 번 다시 뽑고 매번 그 표본을 제외한 episode에서 평가했다. LIBERO-ID 네 policy의 VSAS AUROC는 98.8~99.4%다. 원래 성공률이 절반에 못 미치는 RoboCasa365에서 π0.5의 AUROC는 95.5%, GR00T N1.5는 87.4%였고, 학습형 비교군 SAFE-MLP는 각각 77.6%, 77.0%였다. 오경보 목표를 10%로 정했을 때 VSAS가 찾아낸 실제 실패의 비율은 π0.5에서 85.0%, GR00T N1.5에서 61.6%다. 경보를 얼마나 일찍 울리는지까지 반영하면 순위가 바뀌는 경우가 있다. LIBERO-ID의 SmolVLA에서는 timestep-wise accuracy가 TIDE 76.0%, VSAS 71.4%였다. [Tables 1–2](https://arxiv.org/pdf/2612.16143v1#page=5) · [§§11–12](https://arxiv.org/pdf/2612.16143v1#page=15)

Steering 실험에서는 policy를 다시 실행해 지시를 끝까지 완수한 횟수를 센다. 표준 LIBERO 네 suite의 평균 성공률은 π0.5에서 96.7%에서 98.4%로, GR00T N1.7에서 94.5%에서 96.6%로 올랐다. π0-FAST는 90.6%에서 92.4%, SmolVLA는 80.6%에서 82.1%가 됐다. 네 모델 모두 원래 여유가 가장 컸던 Long suite에서 증가폭도 가장 컸다. 예를 들면 GR00T N1.7은 Long에서 87.9%에서 92.3%가 된다. 분포 이동을 평가하는 LIBERO-Plus Long은 장면 배치, 로봇 초기 상태, 지시 문구, 시각 조건 등을 바꾼 2,519개 변형을 세 seed로 실행한다. 원래 LIBERO에서 맞춘 calibration을 유지하고 520스텝 안에 끝냈는지 비교한 평균은 π0.5가 79.1%에서 81.1%, GR00T N1.7이 66.6%에서 68.0%였다. RoboCasa365의 감지 평가에 사용한 GR00T는 N1.5이므로 세대별 수치는 해당 benchmark 안에서 읽어야 한다. [Table 3](https://arxiv.org/pdf/2612.16143v1#page=6) · [Table 19](https://arxiv.org/pdf/2612.16143v1#page=22)

스스로 멈춰 있는 시간을 줄이려면 언제나 시각 변화를 크게 만들면 될까? Table 6은 π0.5와 LIBERO-ID 과제를 고정하고 증폭을 조절하는 gate를 바꿨다. 언제나 같은 세기로 잔차를 증폭했을 때 성공률은 84.9%로 떨어졌다. 원래 policy는 96.7%, 두 신호로 gain을 조절한 전체 방법은 98.4%였다. 시각 특징의 정체만으로 gate를 열면 96.5%, attention만 사용하면 97.8%였고, 두 신호를 사용하되 EMA 대신 바로 전 decision과 비교하면 97.2%였다. 상시 개입의 저하는 원래 잘 진행하고 있던 decision까지 바꾸는 비용을 보여준다. 장면이 잠시 고정됐더라도 policy가 다른 물체에 attention을 옮기고 있다면, 이미 적절한 action을 만들어 내는 중일 수 있다. 이 가능성을 gate에 반영한 구성에서 가장 많은 과제를 끝냈다. [Table 6과 §5.3](https://arxiv.org/pdf/2612.16143v1#page=7)

실물은 6축 UR10e 팔과 Robotiq 2F-85 gripper다. GR00T N1.7의 입력은 과제 지시, 관절의 절대 위치, 외부 및 손목에 단 RealSense D455 두 대의 224 × 224 RGB 영상이다. Policy는 end effector의 상대 pose 변화와 이진 gripper 명령을 16스텝씩 예측한다. 앞의 여덟 스텝을 30 Hz로 실행한 뒤 다음 decision을 내린다. 저자들은 네 과제 각각 시연 24개로 base policy를 post-training했고, AVS를 적용하지 않은 별도의 성공 rollout 25개로 변화량 분포를 맞췄다. 실물 steering 평가에서는 과제마다 동일한 초기 배치 12개를 사용하고 각 조건에서 배치당 두 번씩 실행했다. HangTape는 초기 테이프 위치 여섯 개와 위·아래 목표 걸이 두 개를 조합해 12개를 만들었다. 각 과제의 제한 시간은 그 과제의 시연 중 가장 길었던 시간의 세 배다. 따라서 평가의 분모에 들어가는 24회와 시연 횟수, calibration에 쓴 성공 횟수는 서로 다른 표본이다. [§13.6](https://arxiv.org/pdf/2612.16143v1#page=20) · [실물 calibration과 제한 시간](https://arxiv.org/pdf/2612.16143v1#page=21)

| 실물 GR00T N1.7 과제 | 기본 성공 횟수 | AVS 적용 |
| --- | ---: | ---: |
| 레몬을 접시에 올리기 | 19/24 (79.2%) | 23/24 (95.8%) |
| 오렌지와 바나나를 바구니에 넣기 | 4/24 (16.7%) | 8/24 (33.3%) |
| 초록 블록 위에 빨간 블록 쌓기 | 10/24 (41.7%) | 16/24 (66.7%) |
| 지시한 걸이에 테이프 걸기 | 14/24 (58.3%) | 16/24 (66.7%) |

실물 GR00T N1.7은 조건별로 과제당 24회씩 실행해 기본 설정에서 96회 중 47회, AVS를 켰을 때 96회 중 63회에 성공했다. 횟수는 원문의 과제별 백분율과 시행 수에서 환산했다. Table 4에 실린 반올림 평균은 49.0%와 65.6%다. 추가로 완료한 16건 중 여섯 건이 StackCube에서 나왔다. PlaceFruits에서는 성공한 횟수가 네 번에서 여덟 번으로 늘었지만 여전히 세 번 중 한 번만 성공해 네 과제 중 가장 어려웠다. 같은 초기 배치로 시험했으므로 두 조건의 완료 성과를 비교할 수 있다. 특정 경보가 실제로 몇 번의 복구로 이어졌는지 알려면 개별 시행에서 경보 시점, 개입, 마지막 성공 여부를 함께 기록한 자료가 필요하다. [Table 4](https://arxiv.org/pdf/2612.16143v1#page=6) · [§13.6](https://arxiv.org/pdf/2612.16143v1#page=20)

{% assign display_figure = page.figures[2] %}{% include paper-figure.html figure=display_figure lang="ko" %}

## 추가 분석

다른 policy에 가져갈 만한 설계는 이번 개입에 대한 policy의 반응으로 **다음** 개입의 세기를 정하는 방식이다. 저자들이 H100 한 장에서 기록된 LIBERO-ID decision 1,000개를 재생해 관측 입력부터 action 반환까지 잰 지연 중앙값은 π0.5 단독 49.3 ms, 감지와 steering을 추가했을 때 50.7 ms였다. [Algorithm 1](https://arxiv.org/pdf/2612.16143v1#page=19) · [Table 16](https://arxiv.org/pdf/2612.16143v1#page=20)

**한계(저자).** 외부 카메라를 강하게 흐리면 π0.5의 성공 episode에서도 연구가 정한 정체 점수 기준을 넘는 decision 비율이 75.9%에 이르며, 실패 episode의 값은 91.3%다. [Table 5](https://arxiv.org/pdf/2612.16143v1#page=7) · [§15](https://arxiv.org/pdf/2612.16143v1#page=21)

**확인 제안.** 영상을 흐리게 한 정도별로 성공 시행 중 실제 경보가 울린 비율과, 실패 시행에서 첫 경보 뒤 개입할 수 있었던 시간을 측정하면 위 차이의 운영상 의미를 확인할 수 있다.

### 관련 논문

- [TRACE가 행동 생성 중의 주의 패턴으로 실패를 감지하는 원리](/paper/p/2612.06941/)
- [Glancer의 실패 감지에서 누락과 오경보가 발생한 조건](/paper/p/2612.24607/)
- [APE가 물체와 손가락 움직임을 추적해 실패를 감지하는 방법](/paper/p/2612.13848/)
