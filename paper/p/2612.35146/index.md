---
layout: paper-brief
nav_exclude: true
section: paper
title: "Datum: A Simple yet Surprisingly Strong Baseline for Native Robot-Use Agents"
description: "Can robot RL teach a missing skill? Datum-4B went from 8 to 16 stove successes in 20 LIBERO trials with knob demos and stayed at zero without them."
paper_id: arxiv:2612.35146
permalink: /paper/p/2612.35146/
comment_id: paper-2612.35146
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Chubin Zhang", "Zhibin Wang", "He Zhu", "Xingrui Yu", "Yikai Zhao", "Yuhan Chen", "Bo An", "Lingkai Kong"]
affiliations: ["The University of Hong Kong", "Nanyang Technological University", "Peking University", "A*STAR, Singapore", "Sun Yat-sen University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.35146v1"
aliases: ["Datum", "Datum-4B", "Datum-4B-SFT", "Datum-4B-SFT+RL", "Native Robot-Use Agents"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.35146v1"
  - label: "Project"
    url: "https://bennidict23.github.io/Datum-4B/"
  - label: "Code"
    url: "https://github.com/bennidict23/Datum-4B"
  - label: "SFT weights"
    url: "https://huggingface.co/benni23/Datum-4B-SFT"
  - label: "RL weights"
    url: "https://huggingface.co/benni23/Datum-4B-RL"
summary: "Datum teaches a 4B model how to move a gripper using calculations and commands from simulator scripts. It reached 74.3% on LIBERO with supervised training and 80.6% after online RL, but removing knob demonstrations left it unable to turn on the stove in 20 held-out trials."
summary_ko: "Datum은 시뮬레이터에서 계산한 이동 거리와 명령을 짝지어 4B 모델에 그리퍼 조작을 가르친다. LIBERO 성공률은 지도학습 후 74.3%에서 온라인 RL 후 80.6%로 올랐지만, 손잡이 돌리는 시연을 뺀 모델은 별도 평가 20회에서 한 번도 스토브를 켜지 못했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.training-recipe, artifact.policy, family.vlm, system.rua, agent.failure-recovery, goal.compute-efficiency, goal.generalization, goal.robustness, release.open-code, release.training-code, release.open-weights, repro.hyperparameters]
featured_tags: [system.rua, collectionmethod.scripted-collection, learning.online-rl, bench.libero, transfer.sim-to-real]
conditions:
  - label: "Datum · six scripted skills and recovery targets on 2,543 simulated LIBERO layouts"
    source: "§§3.2–3.4, Fig. 3, Appendix B.1–B.4 and Table 7, PDF pp. 4–5 and 15–17"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, dataunit.trajectory, annotation.action-label, annotation.language-instruction, resourcerole.fine-tuning-source, agent.failure-recovery, task.grasping, task.regrasping, task.pick-and-place, object.articulated-object, scenario.tabletop, scenario.multi-stage, action.cartesian-pose, action.cartesian-delta, action.gripper-command, frame.robot-base-frame]
    sensors:
      - [origin.privileged, origin.simulated, stage.data-collection, use.training-target]
  - label: "Datum-4B-SFT · LoRA on Qwen3.5-4B with scripted targets and general QA replay"
    source: "§§3.1–3.5 and 4.1, Figs. 2–3, Tables 2, 7 and 10, Appendix C.1, PDF pp. 4–6 and 16–19"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, trainstage.fine-tuning, learning.supervised-learning, learning.imitation-learning, adapt.lora, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, execution.closed-loop, inference.sampling, evalenv.simulation, bench.libero, armcount.single-arm, morphology.two-finger, scenario.tabletop, scenario.long-horizon, task.pick-and-place, evalcoverage.multi-task-evaluation, exposure.seen, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Datum-4B-SFT+RL · 40 full-parameter GRPO updates with binary reward on standard LIBERO starts"
    source: "§§4.1–4.2, Fig. 7a, Appendix C.1 and Tables 8 and 10, PDF pp. 6, 9 and 18–19"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, adapt.full-fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.closed-loop, inference.sampling, evalenv.simulation, bench.libero, armcount.single-arm, scenario.multi-stage, scenario.long-horizon, evalcoverage.multi-task-evaluation, exposure.seen, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Qwen3.5-4B before SFT · eight attempts per state under the PEAR protocol"
    source: "Appendix A.1, PDF p. 14"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.simulation, bench.libero, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, metric.success-rate]
  - label: "PEAR-27B · published LIBERO-only checkpoint and estimated training cost"
    source: "Table 2, Appendix C.2–C.3 and Table 10, PDF pp. 6 and 18–19"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, system.rua, trainstage.post-training, learning.online-rl, evalenv.simulation, bench.libero, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "π0.5 · published LIBERO fine-tuning reference"
    source: "§4.1, Table 2 and Table 10, PDF pp. 6 and 19"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Continued SFT on existing or new data versus ten online RL updates at the same additional GPU budget"
    source: "Appendix C.2, Table 9, PDF p. 18"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.compute-matched, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "Fixed versus varied arm encodings · shifted origin, reversed finger commands and new thresholds"
    source: "§4.3, Fig. 6, Table 12 and Fig. 10, PDF pp. 8–9 and 21"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, bench.libero, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, issue.prompt-sensitivity, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Injected versus naturally occurring errors · matched training counts and 550 paired disturbance trials"
    source: "§4.3, Table 4 and Appendix E.2, PDF pp. 9 and 22"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, agent.failure-recovery, robust.object-perturbation, robust.recovery-trial, evalenv.simulation, bench.libero, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Pro changed goals, wording, layouts and appearance · 448 perturbed trials"
    source: "Fig. 4 and Table 11, PDF pp. 7 and 19"
    tags: [evalenv.simulation, bench.libero-pro, exposure.out-of-distribution, unseen.unseen-layout, unseen.unseen-task, unseen.unseen-instruction, robust.visual-shift, robust.object-perturbation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Plus · 112 matched trials for each of seven perturbations"
    source: "Fig. 4, Table 11 and Fig. 9, PDF pp. 7 and 19"
    tags: [evalenv.simulation, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, statistics.paired-trials, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Withholding all knob-turning examples · 20 RL updates on 30 starts per task, 20 reserved"
    source: "§4.4, Fig. 7b–c and Table 13, PDF pp. 9–10 and 22"
    tags: [methodrole.ablation, probe.example-removal, probe.controlled-ablation, learning.online-rl, evalenv.simulation, bench.libero, exposure.held-out, unseen.unseen-layout, object.articulated-object, scenario.multi-stage, statistics.paired-trials, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Datum SFT and SFT+RL · zero-shot physical pick-and-place and color matching on a different arm"
    source: "§4.2, Fig. 5 and Appendix D.3, PDF pp. 7 and 20"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, transfer.sim-to-real, transfer.cross-embodiment-transfer, evalenv.real-robot, armcount.single-arm, morphology.two-finger, task.pick-and-place, scenario.tabletop, modality.language, action.gripper-command, execution.closed-loop, exposure.zero-shot, unseen.unseen-robot, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Pretrained Qwen3.5-4B · same physical camera calibration and pick-and-place interface"
    source: "Fig. 5 and Appendix D.3, PDF pp. 7 and 20"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.real-robot, armcount.single-arm, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "General QA replay · four offline benchmarks and quarter-budget ablation"
    source: "Tables 3 and 5, Appendices D.4 and E.3, PDF pp. 8–9, 20 and 22"
    tags: [methodrole.ablation, evalenv.software-benchmark, probe.controlled-ablation, protocol.offline-evaluation, modality.language]
figures:
  - image: /paper/p/2612.35146/images/pudding-box-targets.png
    alt:
      en: "A pudding box approach in two frames of reference and the correction after an empty grasp."
      ko: "푸딩 상자에 다가가는 동작을 두 좌표계로 나타낸 예와 빈손으로 닫힌 그리퍼를 다시 여는 동작."
    caption:
      en: "Compare the x and y fields in a and b. Rotating the axes changes the numbers while the gripper follows the same path. In c the state changes, so the script now requests a 5 cm lift with the fingers opening."
      ko: "a와 b에서 같은 경로를 서로 다른 좌표축으로 나타낸 x, y 값을 비교해 보자. c는 실제로 파지에 실패한 상태라 손가락을 벌리며 5cm 올라간다."
    locator: "Fig. 3 · PDF p. 5"
    source: "https://arxiv.org/pdf/2612.35146v1#page=5"
  - image: /paper/p/2612.35146/images/knob-demonstrations.png
    alt:
      en: "LIBERO suite scores and stove results with and without demonstrations of turning a knob."
      ko: "LIBERO별 성공률과 손잡이 시연을 넣거나 뺐을 때 스토브 및 나머지 과제의 성공률."
    caption:
      en: "Panel a uses 40 updates. Panels b and c use 20 updates on a separate split. Compare the two zeros for the stove in b with the nearly equal final bars for the other 38 tasks in c."
      ko: "a는 RL 40회, b와 c는 학습용 배치를 따로 나눈 실험의 RL 20회 결과다. b에서 시연을 뺀 모델은 두 막대가 모두 0%다. c에서 다른 38개 과제의 최종 성공률은 두 모델이 거의 같다."
    locator: "Fig. 7 · PDF p. 9"
    source: "https://arxiv.org/pdf/2612.35146v1#page=9"
  - image: /paper/p/2612.35146/images/real-pick-and-place.png
    alt:
      en: "Real gripper transferring a bowl and matching a yellow block to a basket, alongside success counts for three models."
      ko: "실물 그리퍼가 그릇을 옮기고 노란 블록을 같은 색 바구니에 넣는 장면과 모델별 성공 횟수."
    caption:
      en: "Both image sequences show SFT. The lower sequence supplies the block color. The last row counts trials in which the robot had to discover the only matching pair."
      ko: "두 장면 모두 SFT 모델로 촬영했다. 아래 사진에서는 지시문이 블록의 색을 알려 준다. 표 마지막 행은 색을 알려 주지 않고 유일한 짝을 찾게 한 조건이다."
    locator: "Fig. 5 · PDF p. 7"
    source: "https://arxiv.org/pdf/2612.35146v1#page=7"
---

## At a Glance

- **Problem.** With a reward only for completing the task, the pretrained 4B model produced four successes in 1,952 attempts. The trainer could not assemble even one update.
- **Contribution.** Datum uses simulator measurements to write a reason and a robot command for each step, without human demonstrations or a larger teacher.
- **Novelty.** The script describes one motion in different coordinate frames and generates corrections from states reached after deliberate mistakes.
- **Evidence.** On 2,000 simulated LIBERO episodes, supervised fine-tuning reached 74.3% against PEAR-27B’s reported 74.4%. Another 40 online RL updates raised Datum to 80.6%.
- **Limitation.** On a different physical arm, both trained versions placed the requested object in a basket in 15 of 20 trials. The largest simulation gains came on longer tasks that the hardware study did not test.

{% assign targets = page.figures[0] %}
{% include paper-figure.html figure=targets lang="en" %}

## Mechanism

### Where should the gripper stop?

A chocolate pudding box sits on a table. The robot must put it in a basket. Its fingers are open, 8 cm apart. The box is 5.8 cm from the midpoint between the fingers along the x axis. Moving that distance would leave the gripper 4 cm short of the intended grasp point. The script can make this distinction because it reads object poses from the simulator. The model will have to estimate the same offset from the images and its own state. [Appendix B.4](https://arxiv.org/pdf/2612.35146v1#page=17)

The script computes the displacement to the grasp point as (9.8, −1.6, −23.3) cm. For the approach it wants 12 cm of clearance, so it asks for a descent of only 11.3 cm. It fills a template with the measurements and the reason for stopping there, then writes one JSON command. The arm fields specify (9.8, −1.6, −11.3) cm and zero change in roll, pitch and yaw. A gripper width command of zero leaves the fingers open at their current separation. The controller executes the move. A fresh view can now guide the descent. [§§3.1–3.2](https://arxiv.org/pdf/2612.35146v1#page=4)

Consider the same images with the command axes rotated 90 degrees around z. The original positive x direction now points along negative y, and positive y points along positive x. The horizontal command becomes (−1.6, −9.8) cm. The vertical command stays at −11.3 cm. The script updates the frame description, reported gripper pose, explanation and command together. It can also shift the origin, rename fields, use degrees or request absolute targets. Throughout training, distances stay in centimeters and the gripper signs keep their meanings. [Fig. 3b](https://arxiv.org/pdf/2612.35146v1#page=5) · [Appendix B.2](https://arxiv.org/pdf/2612.35146v1#page=16)

### What survives a missed grasp?

Now the simulator actually changes. The fingers close 3 cm off target and the simulator reports no contact with the box. The script discards the faulty command and pairs the next observation with a correction that reopens the fingers and raises the gripper 5 cm. It then continues without further disturbances. The correction enters the training set only if the script can realign, pick up the pudding box and deposit it in the basket. This test establishes that the script can finish from the disturbed state. The trained model still has to recognize the empty grasp on its own. [§3.4](https://arxiv.org/pdf/2612.35146v1#page=5) · [Full commands](https://arxiv.org/pdf/2612.35146v1#page=17)

At each decision, Qwen3.5-4B receives the current external and wrist images, gripper pose and finger separation, the task and the control rules. Object locations and contact flags stay with the data generator. After each command the model gets another observation, without the earlier dialogue. To recover, it must recognize what went wrong from what it can see now. [PEAR retains earlier images and commands](/paper/p/2611.18562/), while [Phycoder can send several waypoints and retain a short execution record](/paper/p/2612.15470/). [Fig. 2](https://arxiv.org/pdf/2612.35146v1#page=4) · [Appendix C.3](https://arxiv.org/pdf/2612.35146v1#page=18)

### How do the labels change the model?

Six scripted skills cover the 40 LIBERO tasks across 2,543 layouts. The authors reject a proposed layout if every object has a same-class neighbor within 2 cm in a single evaluation layout of that scene. They sample 98,832 robot records from 69,177 distinct examples, balancing the four suites. Another 42,357 records replay the pretrained model’s own answers to general questions. These answers preserve its earlier behavior, including possible errors, since the authors do not filter for correctness. [Appendix B and Table 7](https://arxiv.org/pdf/2612.35146v1#page=16)

Supervised fine-tuning (SFT) puts loss on both the scripted explanation and command for robot examples, and on the original response for replay. Rank-64 LoRA adapters in the vision encoder and language model learn for 13,383 steps with a global batch of 16. The authors merge the adapters before online reinforcement learning (RL), then update all parameters. The learning rate drops from 0.00005 to 0.000001. [§3.5](https://arxiv.org/pdf/2612.35146v1#page=5) · [Appendix C.1](https://arxiv.org/pdf/2612.35146v1#page=18)

Group relative policy optimization compares eight attempts from one initial state. A completed task earns one, a failure zero. If the robot grasps the box but drops it outside the basket, its reward equals that of a missed grasp. Eight failures give zero relative advantage to every attempt. Before SFT, only four of 244 groups mixed successes and failures, far short of the original 128 required. Even lowering the target to 16 and removing the history failed to produce an update within the SFT budget. After SFT, the trainer collects 16 mixed groups for each update and reinforces successful attempts relative to their peers. [Appendix A.1](https://arxiv.org/pdf/2612.35146v1#page=14) · [Appendix C.1](https://arxiv.org/pdf/2612.35146v1#page=18)

## Evidence

### Can RL supply a missing skill?

The main run samples RL starts from the same 2,000 states used for evaluation. A separate experiment reserves 20 of the 50 starts per task and trains on the remaining 30. One agent loses all 5,157 knob-turning records during SFT. Both agents can still practice all 40 tasks, including both stove tasks, for 20 RL updates. The table counts completions on the reserved starts before and after those updates. [§4.4](https://arxiv.org/pdf/2612.35146v1#page=10) · [Table 13](https://arxiv.org/pdf/2612.35146v1#page=22)

| Simulated LIBERO task | Trials | With knob examples | Without knob examples |
| --- | ---: | ---: | ---: |
| Turn on the stove | 20 | 8 → 16 | 0 → 0 |
| Turn it on and place the pot | 20 | 10 → 20 | 0 → 0 |
| Other 38 tasks | 760 | 577 → 606 | 580 → 605 |
| All tasks | 800 | 595 → 642 | 580 → 605 |

The authors chose the stove-only task as the primary test in advance because it isolates one skill. In the longer task, the remaining pot demonstrations begin with the stove already on, which could encourage skipping the knob. On the stove-only task, the agent that saw knob demonstrations improved from 8 to 16 successes in 20 trials, while the other stayed at zero. The agent without knob demonstrations still gained 25 successes on the other 38 tasks. Its overall improvement gives no evidence that it learned to turn the knob within this budget. [Appendix F](https://arxiv.org/pdf/2612.35146v1#page=22)

{% assign knob = page.figures[1] %}
{% include paper-figure.html figure=knob lang="en" %}

### How much does the extra training buy?

For the main simulated Franka evaluation, each of the Spatial, Object, Goal and LIBERO-10 suites contributes ten tasks and 500 episodes. SFT solves 1,485 of 2,000 and the preselected 40-update checkpoint solves 1,612, a gain of 6.3 percentage points in the reported rates. LIBERO-10 rises from 42.4% to 55.4%, the largest increase. The same comparison on LIBERO-Pro depends on what changed. Swapping objects improves from 67.9% to 74.1%, while changing the goal drops from 65.2% to 61.6%, each over 112 trials. The authors report one training run per model. [Tables 10–11](https://arxiv.org/pdf/2612.35146v1#page=19)

The 37.5 H100-equivalent GPU-hours for replay generation and SFT exclude script development and about 415 CPU core-hours for demonstrations. The authors allocate 225 of PEAR’s 340 updates to LIBERO at equal cost per update, estimating 33,000 GPU-hours. That assumption gives the 880-fold ratio. A closer comparison gives each branch another 20.7 GPU-hours starting at Datum-4B-SFT. Ten RL updates solve 1,555 episodes against 1,529 for continued SFT on the original data and 1,505 on fresh data. The full 40-update path costs 130.1 cumulative GPU-hours and lacks a matched SFT run. [Table 2](https://arxiv.org/pdf/2612.35146v1#page=6) · [Tables 8–9](https://arxiv.org/pdf/2612.35146v1#page=18)

### Which changes survive a new control rule?

With physical trajectories, replay, adapters and schedule fixed, varying the arm encoding improves standard performance only from 585 to 595 successes in 800 trials. Reverse the open and close signs at test time, describe the change, and the fixed and varied agents solve 1 and 94 of 100 trials respectively. Neither saw reversed signs during training. Requiring magnitudes of at least five with the original signs defeats the varied SFT agent on all 100 trials. Adding a seven-step example with −5 for closing, zero for holding and +5 for release restores 91 successes. Reassigning two familiar values and generating unfamiliar values present different challenges. [Fig. 6](https://arxiv.org/pdf/2612.35146v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.35146v1#page=21)

Both recovery variants saw naturally occurring errors. At fixed data and update counts, adding induced errors yielded 32 more successes in 784 LIBERO-Plus episodes. Across 550 paired starts with and without a disturbance, success fell 2.2 points for Datum and 4.4 for the control. The authors leave open how much recovery explains the broader gain. [Table 4](https://arxiv.org/pdf/2612.35146v1#page=9) · [Appendix E.2](https://arxiv.org/pdf/2612.35146v1#page=22)

### What transferred to hardware?

The authors aligned wrist images with the simulated view, expressed measured gripper poses in LIBERO coordinates and translated commands for a different physical arm. Appendix D.3 leaves the arm model unspecified. With fixed calibration and no further training, the base model placed the named object in the basket 0/20 times and each Datum variant 15/20. For color matching, each trained agent scored 5/5 when the instruction named the yellow block and 5/5 when it named the yellow basket. Given four blocks and two baskets without a color cue, they had 40 steps to find the only matching pair and place the yellow block. SFT scored 2/10 and SFT+RL 4/10, counting one interrupted RL trial as a failure. [Fig. 5](https://arxiv.org/pdf/2612.35146v1#page=7) · [Appendix D.3](https://arxiv.org/pdf/2612.35146v1#page=20)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

A useful diagnostic before spending more on online RL is to count mixed-outcome groups per skill. The stove result shows how an improving task average can conceal a skill with no observed successes, and the authors tested this omission for only one skill. [§6](https://arxiv.org/pdf/2612.35146v1#page=10)

**Proposed check.** Withhold knob demonstrations again and compare full-task starts starts just before knob contact using [PEAR-Go’s approach to restoring intermediate simulator states](/paper/p/2612.29072/). Match the interaction budget and measure both mixed groups and success from the original held-out starts.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 과제를 끝내야 보상을 받는 설정에서 학습 전 4B 모델은 1,952번 시도해 4번 성공했다. 첫 번째 정책 업데이트에 필요한 사례도 모이지 않았다.
- **기여.** Datum은 시뮬레이터에서 읽은 값으로 매 동작의 이유와 명령을 함께 작성한다. 사람의 시연이나 더 큰 교사 모델이 필요 없다.
- **Novelty.** 같은 움직임을 여러 좌표계로 표현하고, 일부러 실수하게 만든 뒤 그 상태에서 다시 성공할 수 있는 교정 동작을 학습시킨다.
- **검증.** 시뮬레이션 LIBERO 2,000회에서 지도학습만 한 Datum의 성공률은 74.3%로 PEAR-27B의 보고값 74.4%와 비슷했다. 온라인 RL을 40회 더 적용하자 80.6%로 올랐다.
- **한계.** 다른 구조의 실물 로봇 팔로 지정한 물체를 바구니에 넣을 때는 두 학습 모델 모두 20회 중 15회 성공했다. 시뮬레이션에서 가장 크게 개선된 긴 과제는 실물에서 평가하지 않았다.

{% assign targets = page.figures[0] %}
{% include paper-figure.html figure=targets lang="ko" %}

## 작동 원리

### 그리퍼를 어디까지 내려야 할까?

탁자 위 초콜릿 푸딩 상자를 바구니에 담아야 한다. 그리퍼의 두 손가락은 8cm 벌어져 있다. 그 사이의 중점에서 상자까지 x축 방향 거리는 5.8cm다. 이 거리만큼 움직이면 실제로 잡아야 할 지점에는 4cm 못 미친다. 시연을 만드는 스크립트는 시뮬레이터에서 물체의 위치와 자세를 읽어 상자의 기준점과 파지점을 구분할 수 있다. 실제로 명령을 내리는 모델은 카메라 영상과 로봇 자체 상태로 이 거리를 추정해야 한다. [부록 B.4](https://arxiv.org/pdf/2612.35146v1#page=17)

스크립트가 계산한 파지점까지의 변위는 (9.8, −1.6, −23.3)cm다. 첫 접근에서는 파지점 위로 12cm를 남겨 두고 멈춘다. 그리퍼가 현재 파지점보다 23.3cm 높으므로 11.3cm만 내려가면 된다. 스크립트는 이 측정값과 멈추려는 높이를 접근 단계의 설명문에 채우고, 이어서 JSON 명령 하나를 쓴다. 팔의 이동량은 (9.8, −1.6, −11.3)cm이고 roll, pitch, yaw의 변화량은 모두 0이다. 그리퍼의 width 값 0은 현재 간격을 유지하라는 뜻이므로 손가락은 열린 상태다. 제어기가 이동을 끝내면 새 영상에서 아래로 더 내려갈 위치를 확인할 수 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.35146v1#page=4)

이번에는 영상을 그대로 두고 명령에 쓰는 좌표축을 z축 주위로 90도 돌려 보자. 원래의 +x 방향은 새 좌표계의 −y가 되고 원래의 +y 방향은 새 +x가 된다. 같은 위치에 도달하려면 수평 이동량을 (−1.6, −9.8)cm로 써야 한다. 수직 이동량은 −11.3cm 그대로다. 스크립트는 좌표계에 대한 지시문, 모델에 보여 주는 그리퍼 자세, 변환 과정의 설명과 최종 명령을 한꺼번에 바꾼다. 원점을 옮기거나 필드 이름을 바꾸고 각도를 도 단위로 쓰거나 절대 목표 위치를 요구할 수도 있다. 이때도 거리 단위는 cm로 통일하고 그리퍼를 열고 닫는 부호는 학습 내내 고정한다. [그림 3b](https://arxiv.org/pdf/2612.35146v1#page=5) · [부록 B.2](https://arxiv.org/pdf/2612.35146v1#page=16)

### 빈손으로 닫혔을 때 학습에 남는 동작

두 번째 증강에서는 시뮬레이터 안에서 실제로 실수를 일으킨다. 목표에서 3cm 빗나간 곳에서 손가락을 닫자 시뮬레이터가 상자와 접촉하지 않았다고 알려 준다. 스크립트는 실수를 일으킨 명령을 버리고 그다음 관측에 손가락을 다시 벌리며 그리퍼를 5cm 올리는 교정 명령을 짝짓는다. 이어서 더는 교란을 주지 않고 스크립트를 계속 실행한다. 위치를 다시 맞추고 푸딩 상자를 집어 바구니에 넣는 데 성공해야 앞의 교정 예시를 학습 데이터에 남긴다. 이렇게 검증한 것은 스크립트가 그 상태에서 과제를 끝낼 수 있다는 사실이다. 학습한 모델은 손에 아무것도 없다는 판단부터 직접 내려야 한다. [§3.4](https://arxiv.org/pdf/2612.35146v1#page=5) · [전체 명령 예시](https://arxiv.org/pdf/2612.35146v1#page=17)

Qwen3.5-4B가 매번 받는 입력은 현재 외부 카메라와 손목 카메라 영상, 그리퍼 자세, 손가락 간격, 과제 지시와 명령 규칙이다. 물체의 정답 위치와 접촉 여부는 시연을 만들 때만 쓴다. 모델은 명령 하나를 실행한 뒤 다시 관측하고 다음 명령을 쓴다. 이전 대화 이력이 빠지므로 현재 관측만으로 실패를 알아차리고 바로잡아야 한다. [PEAR는 이전 영상과 명령을 대화에 유지하고](/paper/p/2611.18562/), [Phycoder는 한 번에 여러 waypoint를 지정하고 짧은 실행 기록을 남긴다](/paper/p/2612.15470/). [그림 2](https://arxiv.org/pdf/2612.35146v1#page=4) · [부록 C.3](https://arxiv.org/pdf/2612.35146v1#page=18)

### 설명과 명령이 학습으로 이어지는 과정

저자들은 여섯 가지 조작 기술을 스크립트로 작성해 2,543개 배치에서 LIBERO 40개 과제의 시연을 만들었다. 평가용 배치와 너무 닮은 후보는 걸러 냈다. 한 후보의 물체마다 같은 장면의 평가용 배치에서 종류가 같은 가장 가까운 물체를 찾는다. 어느 한 평가용 배치와 비교했을 때 모든 물체의 거리가 2cm 미만이면 그 후보를 제외한다. 이렇게 얻은 서로 다른 로봇 예시 69,177개에서 네 평가 묶음의 비중이 같도록 98,832개 학습 항목을 뽑았다. 나머지 42,357개는 사전학습 모델이 일반 질문에 스스로 답한 내용을 다시 학습하는 replay다. 기존 응답 방식을 보존하려는 목적이라 정답 여부로 거르지 않아 틀린 답도 들어갈 수 있다. [부록 B와 표 7](https://arxiv.org/pdf/2612.35146v1#page=16)

지도 미세조정(SFT)에서는 로봇 예시의 설명과 최종 명령 양쪽에 loss를 적용하고, replay에서는 기존 모델의 응답에 loss를 적용한다. 시각 인코더와 언어 모델에 각각 rank 64인 LoRA 어댑터를 붙여 전체 배치 크기 16으로 13,383스텝 학습한다. 온라인 강화학습(RL)에 들어갈 때는 어댑터를 기존 가중치에 합치고 모든 파라미터를 갱신한다. 학습률은 0.00005에서 0.000001로 낮춘다. [§3.5](https://arxiv.org/pdf/2612.35146v1#page=5) · [부록 C.1](https://arxiv.org/pdf/2612.35146v1#page=18)

강화학습에 쓴 GRPO는 같은 초기 상태에서 시작한 여덟 번의 시도를 한 그룹으로 비교한다. 과제를 끝내면 보상 1, 실패하면 0이다. 상자를 집었어도 바구니 밖에 떨어뜨리면 처음부터 빈손으로 닫았을 때와 보상이 같다. 여덟 번이 전부 실패하면 그룹 평균과 각 시도의 보상이 같아 상대적으로 더 강화할 시도가 없다. SFT 전에는 244개 그룹 중 성공과 실패가 섞인 그룹이 4개뿐이었다. 첫 업데이트에 필요한 128개에 크게 못 미쳤다. 기준을 16개로 낮추고 이전 이력을 빼도 SFT에 쓴 계산 예산 안에서는 한 번도 갱신하지 못했다. SFT 이후에는 매번 두 결과가 섞인 그룹 16개를 모아 같은 출발점에서 실패한 시도에 비해 성공한 시도의 확률을 높인다. [부록 A.1](https://arxiv.org/pdf/2612.35146v1#page=14) · [부록 C.1](https://arxiv.org/pdf/2612.35146v1#page=18)

## 검증 결과

### 시연에서 빠진 조작을 RL이 가르칠 수 있을까?

본 실험은 평가에 쓰는 초기 상태 2,000개에서 RL 시작 상태를 뽑았다. 별도 실험에서는 과제별 초기 상태 50개 중 20개를 평가용으로 남겨 두고 나머지 30개만 RL에 썼다. 모델 하나의 SFT 데이터에서 손잡이를 돌리는 예시 5,157개를 모두 뺐다. 이후 두 모델 모두 스토브 관련 두 과제를 포함해 전체 40개 과제를 연습할 수 있도록 하고 RL 업데이트를 20회씩 진행했다. 표의 화살표는 따로 남겨 둔 같은 초기 상태에서 RL 전후에 각각 몇 번 성공했는지 보여 준다. [§4.4](https://arxiv.org/pdf/2612.35146v1#page=10) · [표 13](https://arxiv.org/pdf/2612.35146v1#page=22)

| LIBERO 시뮬레이션 과제 | 평가 횟수 | 손잡이 시연 포함 | 손잡이 시연 제외 |
| --- | ---: | ---: | ---: |
| 스토브 켜기 | 20 | 8 → 16 | 0 → 0 |
| 스토브를 켜고 냄비 놓기 | 20 | 10 → 20 | 0 → 0 |
| 나머지 38개 과제 | 760 | 577 → 606 | 580 → 605 |
| 전체 | 800 | 595 → 642 | 580 → 605 |

저자들은 실험 전에 스토브만 켜는 과제를 주된 판단 기준으로 정했다. 냄비까지 놓는 과제에서는 손잡이 시연을 빼고 남은 냄비 놓기 예시가 스토브가 이미 켜진 상태에서 시작한다. 이를 보고 첫 단계를 건너뛸 가능성이 있다. 스토브만 켜는 과제에서 손잡이 시연을 본 모델의 성공 횟수는 20회 중 8회에서 16회로 늘었고, 시연을 뺀 모델은 계속 0회였다. 그런데도 후자는 나머지 38개 과제에서 25번 더 성공했다. 전체 성공 횟수는 늘었지만 이 예산 안에서 손잡이 돌리기를 새로 익혔다는 증거는 없다. [부록 F](https://arxiv.org/pdf/2612.35146v1#page=22)

{% assign knob = page.figures[1] %}
{% include paper-figure.html figure=knob lang="ko" %}

### 같은 예산을 더 썼을 때 얼마나 나아졌나?

시뮬레이션 Franka로 수행한 본 실험에서는 Spatial, Object, Goal, LIBERO-10 네 묶음마다 과제 10개를 50회씩, 총 500회 평가했다. SFT 직후에는 2,000회 중 1,485회, 미리 최종 시점으로 정한 RL 40회 뒤에는 1,612회 성공했다. 논문에 표시된 성공률 기준으로 6.3%p 올랐다. 여러 동작을 이어야 하는 LIBERO-10에서 42.4%에서 55.4%로 가장 크게 올랐다. LIBERO-Pro에서는 무엇을 바꾸느냐에 따라 방향이 갈렸다. 두 물체의 위치를 맞바꾼 조건에서는 67.9%에서 74.1%로 올랐지만 목표를 바꾼 조건에서는 65.2%에서 61.6%로 떨어졌다. 두 조건 모두 112회씩 평가했고 모델별 학습은 한 번씩 진행했다. [표 10–11](https://arxiv.org/pdf/2612.35146v1#page=19)

Replay 응답 생성과 SFT에 든 37.5 H100 환산 GPU시간에는 스크립트 개발과 시연 생성에 든 약 415 CPU 코어시간이 빠져 있다. 저자들은 PEAR의 총 340회 업데이트에서 매번 같은 비용이 든다고 가정하고 LIBERO 구간 225회에 약 33,000 GPU시간을 배분했다. 약 880배라는 차이는 이 추정에 달려 있다. 추가 예산을 직접 맞춘 실험에서는 같은 SFT 모델에서 출발해 각각 20.7 GPU시간을 더 썼다. RL을 10회 적용하면 2,000회 중 1,555회, 원래 데이터로 SFT를 계속하면 1,529회, 새 데이터로 SFT를 계속하면 1,505회 성공했다. RL 40회까지의 누적 비용은 130.1 GPU시간이며 이 예산에 맞춘 SFT 대조군은 없다. [표 2](https://arxiv.org/pdf/2612.35146v1#page=6) · [표 8–9](https://arxiv.org/pdf/2612.35146v1#page=18)

### 새 명령 규칙까지 따라갈 수 있을까?

물리적 궤적, replay, 어댑터 조건과 학습 일정을 같게 두고 팔의 움직임을 표현하는 방식만 다양하게 바꾸자 표준 평가에서 성공 횟수는 800회 중 585회에서 595회로 소폭 늘었다. 평가할 때만 그리퍼 개폐 부호를 뒤집고 지시문에 명시하자 고정 표현 모델은 100회 중 1회, 여러 표현으로 학습한 모델은 94회 성공했다. 두 모델 모두 학습 중에는 부호를 뒤집은 적이 없다. 반면 부호는 원래대로 두고 절댓값이 5 이상이어야 열고 닫게 하자 여러 표현으로 학습한 SFT 모델도 100회 모두 실패했다. −5로 닫고 0으로 유지한 뒤 +5로 놓는 7단계 예시를 덧붙이자 91회 성공했다. 익숙한 두 값의 역할을 맞바꾸는 일과 낯선 크기의 값을 직접 생성하는 일에서 차이가 드러났다. [그림 6](https://arxiv.org/pdf/2612.35146v1#page=8) · [표 12](https://arxiv.org/pdf/2612.35146v1#page=21)

복구 실험에서는 두 모델 모두 자연스럽게 발생한 실수를 바로잡는 예시를 봤다. 학습 예시 수와 업데이트 수를 고정하고 의도적으로 유발한 실수의 교정 예시도 넣은 쪽이 LIBERO-Plus 784회 중 32회 더 성공했다. 같은 상태에서 교란을 줄 때와 주지 않을 때를 550쌍 비교하면 교란으로 인한 성공률 하락은 Datum에서 2.2%p, 대조군에서 4.4%p였다. 저자들은 LIBERO-Plus 개선분 중 얼마를 복구 능력으로 설명할 수 있는지는 미결로 남겼다. [표 4](https://arxiv.org/pdf/2612.35146v1#page=9) · [부록 E.2](https://arxiv.org/pdf/2612.35146v1#page=22)

### 실물 팔로 옮겼을 때

저자들은 손목 영상을 시뮬레이션 시점에 맞게 보정하고 측정한 그리퍼 자세를 LIBERO 좌표계로 표현한 뒤 명령을 다른 구조의 실물 팔에 맞게 변환했다. 부록 D.3에는 실물 팔의 기종이 명시되지 않았다. 같은 보정값으로 추가 학습 없이 지정한 물체를 집어 바구니에 넣게 하자 기존 모델은 20회 모두 실패했고 두 Datum 모델은 각각 15회 성공했다. 색을 맞추는 과제에서 두 모델 모두 노란 블록을 지정하면 5회 중 5회, 노란 바구니를 지정해도 5회 중 5회 성공했다. 색을 알려 주지 않으면 블록 네 개와 바구니 두 개에서 유일하게 색이 같은 짝을 찾아 40단계 안에 노란 블록을 노란 바구니에 넣어야 했다. SFT는 10회 중 2회, SFT+RL은 10회 중 4회 성공했다. 도중에 중단된 RL 모델의 시도 한 번은 실패로 집계했다. [그림 5](https://arxiv.org/pdf/2612.35146v1#page=7) · [부록 D.3](https://arxiv.org/pdf/2612.35146v1#page=20)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

온라인 RL 예산을 늘리기 전에 조작별로 성공과 실패가 섞인 그룹이 얼마나 생기는지 세어 볼 만하다. 전체 과제 성적이 좋아져도 성공 사례가 없는 조작이 남을 수 있으며, 저자들이 시연을 통째로 뺀 실험은 손잡이 돌리기 한 종류에 한정된다. [§6](https://arxiv.org/pdf/2612.35146v1#page=10)

**확인 제안.** 손잡이 시연을 뺀 채 처음부터 연습하는 조건과 [PEAR-Go처럼 중간 상태를 복원해](/paper/p/2612.29072/) 손잡이에 접촉하기 직전부터 연습하는 조건을 두자. 상호작용 예산을 맞추고 성공과 실패가 섞인 그룹 수와 평가용 초기 상태에서의 성공률을 함께 비교해 보자.
