---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexTacMimic: Toward Long-Horizon Dexterous Manipulation via Touch World Modeling"
description: "DexTacMimic lifted a slippery tray in 45 of 50 simulated trials. Why did it still succeed 46 times with touch zeroed, against 37 for a model trained without it?"
paper_id: arxiv:2612.43260
permalink: /paper/p/2612.43260/
comment_id: paper-2612.43260
date: 2026-12-29
published_on: 2026-12-27
language: en
comments: true
authors: ["Yibiao Hu", "Haoyu Zhao", "Xudong Wang", "Weiguang Zhao", "Xun Xu", "Ziyi Ye", "Hong Han", "Zuxuan Wu", "Shuicheng Yan"]
affiliations: ["Xidian University", "National University of Singapore", "IAIC, A*STAR", "Fudan University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.43260v1
aliases: ["DexTacMimic", "DexTacMimic-V", "Hierarchical Touch World Model", "DexMimicGen", "TwoArmLiftTray"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.43260v1
  - label: Project
    url: https://hybdxxw.github.io/DexTacMimic/
  - label: Repository overview
    url: https://github.com/hybdxxw/DexTacMimic
summary: "On simulated LiftTray with reduced friction, DexTacMimic succeeded in 90% of trials against 74% for its counterpart trained without touch. Zeroing touch in the trained policy gave 92% on that test and cut success from 16% to 8% in a separate camera freeze test."
summary_ko: "마찰을 낮춘 LiftTray simulation에서 DexTacMimic의 success rate는 90%, 촉각 없이 따로 학습한 모델은 74%였다. 학습한 policy의 촉각 입력을 0으로 바꾸면 이 조건에서는 92%였고, 카메라를 멈춘 별도 실험에서는 16%에서 8%로 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, contribution.model, artifact.policy, artifact.encoder, goal.success-improvement, goal.robustness]
featured_tags: [family.world-model, armcount.bimanual, signal.shear-force, scenario.long-horizon, metric.simulation-success-rate]
conditions:
  - label: "DexTacMimic · three recurrent levels learn contact, stage and subgoal from simulated demonstrations"
    source: "Fig. 2, §§3.1–3.4, Eqs. 1–13 and §4.1, pp. 3–6"
    tags: [methodrole.proposed-method, family.world-model, family.vision-encoder, family.tactile-encoder, role.state-estimator, backbone.cnn, backbone.rnn, backbone.mlp, fusion.gating, objective.forward-dynamics, taskgen.state-estimation, learning.imitation-learning, learning.supervised-learning, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, alignment.time-synchronized, annotation.action-label, annotation.contact-label, annotation.force-label, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, sim.mujoco, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.training-target, stage.training-only]
      - [modality.proprioception, origin.simulated, use.training-target, stage.training-only]
      - [modality.touch, site.palm, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.training-target, stage.training-only]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.training-target, stage.training-only]
  - label: "DexTacMimic · six DexMimicGen tasks under nominal physics, reduced friction and camera freezes"
    source: "Fig. 2, §§3.1–3.4 and 4.1–4.3, Table 1, pp. 4–8"
    tags: [methodrole.proposed-method, learning.imitation-learning, learning.behavior-cloning, family.world-model, family.tactile-encoder, system.reactive-policy, backbone.cnn, backbone.rnn, backbone.mlp, fusion.gating, fusion.concatenation, fusion.film, objective.action-regression, mechanism.regression, inference.single-step, action.cartesian-delta, action.joint-position, execution.closed-loop, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, scenario.long-horizon, scenario.multi-stage, task.grasping, task.pick-and-place, task.handover, task.insertion, task.pouring, task.assembly, object.occlusion, object.partial-observability, evalenv.simulation, sim.mujoco, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, exposure.held-out, exposure.zero-shot, ablation.with-touch, ablation.data-matched, robust.visual-shift, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.palm, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "BC-RNN · recurrent behavioral cloning with and without camera freeze augmentation"
    source: "§4.1, Tables 1–3, pp. 6–7"
    tags: [methodrole.baseline, learning.behavior-cloning, backbone.rnn, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, ablation.without-touch, ablation.data-matched, probe.matched-baseline, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, statistics.paired-trials, robust.visual-shift, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DexTacMimic-V · retrain with the hierarchy and FiLM, removing both tactile encoders and their tactile loss"
    source: "§§3.4 and 4.1, Tables 1–3, pp. 6–7"
    tags: [methodrole.ablation, learning.behavior-cloning, family.world-model, backbone.rnn, fusion.film, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, ablation.vision-only, ablation.without-touch, ablation.data-matched, probe.controlled-ablation, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, statistics.paired-trials, robust.visual-shift, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DexTacMimic · synthetic occlusion training and slip recovery under camera freezes"
    source: "Eqs. 6–7 and 13, §§4.1–4.3, Tables 2–3, pp. 5–8"
    tags: [methodrole.proposed-method, family.world-model, role.state-estimator, objective.reconstruction, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, object.occlusion, object.partial-observability, robust.visual-shift, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.palm, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Zero Touch · standard checkpoint with all 12 pads zeroed throughout each rollout"
    source: "Table 4, §4.3, p. 8"
    tags: [methodrole.ablation, ablation.sensor-dropout, ablation.frozen-policy, probe.input-perturbation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.touch, site.palm, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Finger Permutation · standard checkpoint with five fingertip channels rotated within each hand"
    source: "Table 4, §4.3, p. 8"
    tags: [methodrole.ablation, ablation.shuffled-touch, ablation.frozen-policy, probe.input-perturbation, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.palm, signal.contact-binary, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.inference-only]
  - label: "LiftTray and DrawerCleanup · paired trajectories under reduced friction or frozen views"
    source: "Fig. 1, §4.4 and Table 5, pp. 1, 8, 10"
    tags: [methodrole.proposed-method, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, task.grasping, task.pick-and-place, task.insertion, object.sustained-contact, scenario.multi-stage, execution.closed-loop, evalenv.simulation, sim.mujoco, protocol.qualitative-demo, statistics.paired-trials, probe.error-analysis, metric.pose-error]
    sensors:
      - [modality.touch, site.palm, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.inference-only]
figures:
  - image: /paper/p/2612.43260/images/fig1-lifttray.png
    alt:
      en: "Two hands load a tray and lift it above traces of left and right forces and shear. The lower rows compare a dropped object and a completed lift."
      ko: "블록을 담은 쟁반을 양손으로 드는 장면, 양손의 force와 shear 곡선, 성공과 실패를 나란히 놓은 장면."
    caption:
      en: "Follow the blocks into the tray above the force traces. In panel a, check the contents of the tray in the last two rows. The lower right chart selects eight settings, so use Table 1 for the full six-task comparison."
      ko: "위에서는 force 곡선을 따라 블록이 쟁반에 들어가는 순서를 보고, a의 마지막 두 행에서는 들어 올릴 때 쟁반에 무엇이 남았는지 비교해 보자. 오른쪽 차트는 여덟 조건을 골라 그렸다. 여섯 task 전체는 Table 1에 있다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.43260v1#page=1
  - image: /paper/p/2612.43260/images/fig2-policy.png
    alt:
      en: "Three levels of the touch world model feed a visual belief and a context vector to a recurrent action policy."
      ko: "세 층의 touch world model에서 visual belief와 context가 recurrent action policy로 이어진다."
    caption:
      en: "Trace the solid arrows from the data buffer to the LSTM and the FiLM head. The dashed arrows show which parameters each loss updates. The snowflake on the visual encoder applies to the world model gradient."
      ko: "실선은 data buffer에서 LSTM과 FiLM head로 흐르는 정보를, 점선은 각 loss가 갱신하는 경로를 나타낸다. Visual encoder의 눈송이 표시는 world model 쪽 gradient를 차단한다는 뜻이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.43260v1#page=4
  - image: /paper/p/2612.43260/images/fig3-cases.png
    alt:
      en: "Matched starts for a can handover, a box lid and a coffee pod, with goal distances and normalized tactile forces below each sequence."
      ko: "같은 초기 상태에서 캔을 건네고 상자 뚜껑을 맞추고 커피 캡슐을 넣는 세 사례 아래에 목표까지의 거리와 정규화한 tactile force를 표시했다."
    caption:
      en: "In panel b the green distance curve reaches the dashed 2 cm target. The force traces belong to DexTacMimic alone. The time axis ends at its success, although the two other policies continue to step 400."
      ko: "b에서 초록색 거리 곡선이 점선으로 표시한 2 cm 기준에 도달한다. 아래 force 곡선은 DexTacMimic 한 모델의 기록이다. 시간축은 이 모델이 성공한 시점에서 끝나며 나머지 두 policy는 400 step까지 계속 실행된다."
    locator: "Fig. 3 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.43260v1#page=9
---

## At a Glance

- **Problem.** A robot can reproduce the wrist motion for lifting a tray even after losing one of the blocks it had to load.
- **Contribution.** DexTacMimic uses contact at both palms and ten fingertips to adjust the next command and estimate which part of a two-handed task the robot has reached.
- **Novelty.** Three recurrent layers learn how contact changes, whether the grasp holds and what should happen at the next stage. Their predictions guide a separate imitation policy.
- **Evidence.** At 55% of normal friction on simulated LiftTray, the policy trained with touch succeeded in 45 of 50 trials. Training the same hierarchy without touch yielded 37 successes.
- **Limitation.** Zeroing touch on the trained model gave 46 successes on that test. The gain over the separately trained model leaves open how much live feedback contributed.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When is it time to reach for the handles?

In LiftTray the robot must load two blocks, take the handles and raise the tray evenly. Look at the last frame in Figure 1. A crop around either wrist would make it hard to tell how many blocks survived the transfer. A useful clue came earlier, while a finger was pressing a block. The force pulling along its surface can rise relative to the squeeze before the block visibly moves. Can the robot carry that brief warning forward until it reaches for the handles? [Fig. 1](https://arxiv.org/pdf/2612.43260v1#page=1) · [§1](https://arxiv.org/pdf/2612.43260v1#page=2)

In MuJoCo, the authors pool external contacts over six regions per hand, one palm and five fingers. They exclude collisions within the hand. A region becomes active when its normal load exceeds 0.0001 N. Its four numbers are a contact flag, normal force, tangential force and a shear ratio. The two force channels use log(1 + force) normalized by log(51), with force in newtons capped at 50. To get the ratio, divide tangential force by normal force plus 0.5 N, cap the result at two and halve it. An inactive pad contributes four zeros. Three successive readings give a **3 × 12 × 4** history. [Eq. 1](https://arxiv.org/pdf/2612.43260v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

Suppose a fingertip holds a steady 4.5 N normal load while its tangential load rises from 1 to 3 N. The ratio rises from 0.1 to 0.3 while the contact flag stays at one. These illustrative values show what a contact switch would miss. The paper specifies no fixed threshold for tightening the grip.

### How a demonstration teaches three time scales

Each of three synchronized RGB views passes through a separate ResNet18 with GroupNorm and spatial softmax. Together the 76 × 76 crops yield 192 features. The robot also reports end-effector poses, arm joint positions, finger positions and velocities. A visibility flag and the age of the interruption tell the model when the views have stopped updating. It receives no object pose or mesh at inference. [§3.1](https://arxiv.org/pdf/2612.43260v1#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.43260v1#page=4)

The world model and policy each have their own tactile encoder. Within each, a bias-free network shares weights across pads. A gate scales the 144 features using robot state, visual context, visibility, interruption age and the fraction of active pads. A bias of −4 starts it nearly closed. At contact, the gate can give the same change in load different weight depending on the available view. [Eq. 2](https://arxiv.org/pdf/2612.43260v1#page=4)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

All three 256-unit gated recurrent units (GRUs) update on **every step**. Initial update-gate biases of 0, 0.5 and 1 encourage higher layers to retain more of their previous state. Training uses ten-step demonstration windows. [§3.2, Eqs. 3–6](https://arxiv.org/pdf/2612.43260v1#page=5) · [§§3.4–4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

1. **What did that command change?** L1 summarizes current sensations. During training a prediction head takes this summary, robot state, visual belief and demonstrated action. Smooth L1 scores errors in predicted changes in proprioception and visual features. Binary cross-entropy scores contact on every pad. Only pads active in the next frame contribute to force and shear regression. This prevents many empty frames during approach from rewarding constant zero predictions.
2. **Is the block still held?** L2 reads L1 history and predicts four stage probabilities plus grasp retention and slip. Cross-entropy supervises stage and binary losses supervise retention and slip, with fivefold weight on positive slip examples. During synthetic camera freezes, another head learns to correct stale visual features using clean features from the same crop as targets. The policy switches from the estimate back to live features when visibility resumes.
3. **Where should the hands be next?** L3 combines the L2 state and probabilities with proprioception and visual belief. It targets the next stage transition, clipped to 8–30 steps ahead. Smooth L1 supervises future hand poses at every step and future visual features at the end of each window. A separate 64-dimensional vector summarizes longer context.

### How the hands act and how the episode ends

A two-layer LSTM takes the selected visual features, proprioception and gated touch. The L1 state, L2 probabilities and both L3 outputs drive FiLM, scaling each LSTM feature by 1 + 0.25 tanh(γ) and adding 0.25β. Both γ and β start at zero, preserving the initial features. A linear layer emits one wrist displacement and finger joint targets per hand. The paper leaves the command frame, units and control frequency unspecified. After each command the simulator advances and the policy reads fresh observations. Even a subgoal 30 steps away guides just one command at a time. The paper specifies no explicit retry rule. [§3.3, Eqs. 7–9](https://arxiv.org/pdf/2612.43260v1#page=5)

Squared error against demonstrated actions trains the policy and its encoders, including the visual encoder on live views. Gradients stop where the hierarchy supplies context and visual estimates. Conversely, prediction losses train the hierarchy using detached visual features. Changing how the wrist responds to a slip thus leaves the learned contact dynamics untouched by the action loss. [Fig. 2](https://arxiv.org/pdf/2612.43260v1#page=4) · [Eqs. 10–13](https://arxiv.org/pdf/2612.43260v1#page=6)

One matched LiftTray example at reduced friction starts 42.2 cm from the goal. BC-RNN misses the second block and lifts a half-empty tray. DexTacMimic-V advances its stage estimate too soon and drops a block while aligning the handles. Both reach only stage 2 of 3 and time out at step 750 with errors of 27.2 and 35.6 cm respectively. The authors describe DexTacMimic securing both blocks as shear rises. It completes stage 3 at step 561 with 6.1 cm of error. Stage estimates agree with the simulator on 99.3% of steps for DexTacMimic and 46.0% for DexTacMimic-V. [§4.4](https://arxiv.org/pdf/2612.43260v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.43260v1#page=10)

## Evidence

### Which comparison tests live touch?

The simulation study uses six DexMimicGen tasks, LiftTray, BoxCleanup, DrawerCleanup, CanSortRandom, Pouring and Coffee. Each method faces the same 50 held-out starts per task and setting with two five-finger hands. The authors fix one training seed and use identical splits, a two-layer LSTM and 300,000 AdamW updates with batches of 16. Standard training uses normal physics and clean views. One test scales friction to 0.55×. A separate test freezes all three cameras for 50 steps starting at steps 45, 135 and 225, with ±2 pixels of jitter. [§4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

BC-RNN clones demonstrations from vision and proprioception. DexTacMimic-V keeps the three levels, gradient boundaries and FiLM while removing both tactile encoders and the tactile loss before training. The **last three columns** hold the full policy’s weights fixed. Live retains the simulator readings. Zero clamps every pad to zero throughout execution. Permutation rotates the five fingertip readings within each hand, preserving the total load. The counts below are calculated from the reported percentages. [Table 1](https://arxiv.org/pdf/2612.43260v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8)

| Simulation · successes out of 50 | BC-RNN | DexTacMimic-V | Live | Zero | Permutation |
| --- | ---: | ---: | ---: | ---: | ---: |
| LiftTray · low friction | 26 | 37 | 45 | 46 | 45 |
| LiftTray · frozen cameras | 6 | 6 | 8 | 4 | 5 |
| BoxCleanup · low friction | 26 | 26 | 29 | 21 | 31 |
| Coffee · low friction | 23 | 26 | 18 | 12 | 9 |
| Coffee · frozen cameras | 4 | 3 | 10 | 7 | 7 |

On slippery LiftTray, the full model beats DexTacMimic-V by eight successes, or 16 percentage points. Zeroing the trained policy’s tactile input gives one more success than keeping it live. The totals leave open which individual trials changed outcome. With frozen cameras, zeroing the same input costs four successes. Coffee makes the distinction especially clear. Under reduced friction the full model trails DexTacMimic-V by eight successes, yet removing touch from the full model costs another six. A policy can depend on a signal even when a separately trained alternative does better.

{% assign examples = page.figures[2] %}{% include paper-figure.html figure=examples lang="en" %}

In the BoxCleanup example, shear rises as the hands touch the lid at step 73. Both hands sustain pressure as the lid settles. At step 208 the error is 1.0 cm, inside the 2 cm criterion. BC-RNN and DexTacMimic-V end at 2.2 and 3.1 cm after 400 steps. Across the 50 starts, zeroing touch costs eight successes, yet rotating finger identities yields two more than live input. This example supports checking load and finger identity separately. [§4.4](https://arxiv.org/pdf/2612.43260v1#page=8) · [Fig. 3b](https://arxiv.org/pdf/2612.43260v1#page=9)

Averaged across all six tasks under reduced friction, Live, Zero and Permutation score 67.7%, 63.3% and 65.7%. With frozen cameras the means are 25.0%, 24.0% and 19.0%. The average loss from scrambling finger identity is largest when vision stalls. [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8)

### Which gap grows when the cameras freeze during training?

Each setting below pools 300 episodes per method. Overall averages all three settings equally. The augmented suite trains all three models with synthetic interruptions at a probability of 0.15. This activates supervision for the visual correction in the hierarchical models. [Tables 1–3](https://arxiv.org/pdf/2612.43260v1#page=7)

| Six-task success rate | BC-RNN | DexTacMimic-V | DexTacMimic |
| --- | ---: | ---: | ---: |
| Standard training · nominal | 71.0% | 72.7% | 72.3% |
| Standard training · low friction | 63.3% | 69.0% | 67.7% |
| Standard training · frozen cameras | 21.3% | 19.3% | 25.0% |
| Standard training · overall | 51.9% | 53.7% | 55.0% |
| Augmented · frozen cameras | 43.7% | 48.3% | 51.0% |
| Augmented · overall | 59.7% | 64.3% | 64.7% |

Under frozen cameras, augmentation raises the full model’s success rate by 26 percentage points. DexTacMimic-V gains 29 points. The gap between them shrinks from 5.7 to 2.7 points, even as their gap in stage accuracy grows from 2.4 to 5.2 points. The augmented full model reaches the late stage in 77.0% of episodes and finishes the task in 51.0%. Knowing where the hands are in the sequence still leaves the last operation to execute. [Table 3](https://arxiv.org/pdf/2612.43260v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.43260v1#page=8)

## Further Analysis

For LiftTray I would keep separate estimates of grip and task progress, then check how each changes as a block leaves the fingers.

**Limitation (my reading).** The fixed-weight interventions in [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8) affect both tactile pathways for the entire episode, so they cannot locate a correction in the immediate command or the accumulated stage estimate.

**Proposed check.** Restart from the same state just before a block slips, mask one tactile pathway at a time and record the first changed command, the predicted stage and how many blocks reach the lift.

### Related Papers

- [TacMimic uses contact forces to train a pen tracker that runs without live touch](/paper/p/2612.30622/)
- [TouchCompass carries a gear alignment correction into the next action chunk](/paper/p/2612.13532/)
- [RoboTouch compares a missing tactile stream with distorted fingertip images on the same bottle lift](/paper/p/2612.24575/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손목이 시범대로 움직여도 블록을 하나 놓친 채 쟁반부터 들어 올릴 수 있다.
- **기여.** DexTacMimic은 양손의 손바닥과 손끝 열 곳에서 감지한 접촉으로 다음 명령을 조정하고, 양손 작업이 어디까지 진행됐는지 추정한다.
- **Novelty.** 세 층의 recurrent model이 접촉의 변화, 물체를 계속 쥐고 있는지, 다음 단계에서 도달할 상태를 각각 예측한다. 별도의 imitation policy가 이 정보를 받아 손을 움직인다.
- **검증.** 마찰을 기본값의 55%로 낮춘 LiftTray simulation에서 촉각을 포함해 학습한 policy는 50회 중 45회, 같은 계층 구조를 촉각 없이 학습한 모델은 37회 성공했다.
- **한계.** 학습을 마친 모델의 촉각 입력을 0으로 고정해도 46회 성공했다. 두 모델의 학습 결과만으로는 실시간 피드백이 얼마나 기여했는지 알기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 언제 쟁반 손잡이로 손을 옮겨도 될까?

LiftTray에서 로봇은 블록 두 개를 쟁반에 담고 양쪽 손잡이를 잡아 수평으로 들어야 한다. Figure 1의 마지막 장면에서 손목 주변만 보면 블록이 몇 개나 남았는지 알기 어렵다. 단서는 손가락으로 블록을 누르던 앞 장면에 있다. 카메라에 블록의 움직임이 보이기 전에도 표면을 누르는 힘에 비해 표면을 따라 당기는 힘이 커질 수 있다. 이 짧은 변화를 손잡이로 손을 옮길 때까지 기억할 수 있을까? [Fig. 1](https://arxiv.org/pdf/2612.43260v1#page=1) · [§1](https://arxiv.org/pdf/2612.43260v1#page=2)

MuJoCo에서 외부 물체와의 접촉을 한 손마다 손바닥 한 곳과 손가락 다섯 곳으로 묶고 같은 손 안의 충돌은 제외한다. 표면을 수직으로 누르는 normal force가 0.0001 N을 넘으면 해당 영역에 접촉이 있다고 판정한다. 영역마다 접촉 여부, normal force, 표면에 나란한 tangential force, 두 힘의 비율인 shear ratio를 기록한다. 두 힘은 각각 50 N까지 제한한 뒤 log(1 + force)를 log(51)로 나눠 정규화한다. Shear ratio는 tangential force를 normal force에 0.5 N을 더한 값으로 나누고, 최대 2로 제한한 뒤 절반으로 줄인다. 접촉이 없으면 네 값 모두 0이다. 최근 세 시점을 쌓으면 **3 × 12 × 4** 크기의 tactile history가 된다. [Eq. 1](https://arxiv.org/pdf/2612.43260v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

한 손끝의 normal force가 4.5 N으로 일정한 동안 tangential force가 1 N에서 3 N으로 커진다고 가정해 보자. 접촉 여부는 계속 1이지만 shear ratio는 0.1에서 0.3으로 오른다. 접촉 유무만 보면 놓치는 변화를 설명하기 위한 예시다. 논문에는 비율이 얼마를 넘으면 손을 더 세게 쥐라는 고정 규칙이 없다.

### 같은 시범에서 세 층이 배우는 것

동기화한 카메라 세 대의 RGB 영상에 각각 별도의 ResNet18을 적용한다. GroupNorm과 spatial softmax를 거쳐 세 장의 76 × 76 crop에서 총 192차원의 feature를 얻는다. 양쪽 end-effector pose, 팔의 관절 위치, 손가락 관절 위치와 속도도 읽는다. 영상 갱신 여부를 나타내는 flag와 갱신이 멈춘 뒤 흐른 시간도 입력한다. Inference에 물체의 pose나 mesh는 쓰지 않는다. [§3.1](https://arxiv.org/pdf/2612.43260v1#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.43260v1#page=4)

World model과 policy는 각자의 tactile encoder를 쓴다. 각 encoder 안에서는 bias가 없는 같은 네트워크를 모든 접촉 영역에 적용한다. Gate는 로봇 상태, 시각 정보, 카메라 가시 여부와 중단 시간, 접촉한 영역의 비율을 보고 144차원 feature의 각 성분에 가중치를 준다. Bias를 −4로 초기화해 학습 초기에는 촉각의 영향이 작다. 블록에 닿은 뒤에는 똑같은 힘의 변화에도 시야 상태에 따라 다른 가중치를 줄 수 있다. [Eq. 2](https://arxiv.org/pdf/2612.43260v1#page=4)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

세 층의 GRU는 각각 256개 unit으로 구성되며 **매 step마다 모두 갱신된다**. Update gate의 bias를 아래층부터 0, 0.5, 1로 초기화해 위층일수록 이전 상태를 더 많이 유지한다. 시범에서 연속된 10 step을 잘라 학습한다. [§3.2, Eqs. 3–6](https://arxiv.org/pdf/2612.43260v1#page=5) · [§§3.4–4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

1. **방금 내린 명령으로 무엇이 달라졌나?** L1은 현재 감각을 요약한다. 학습할 때는 이 요약과 로봇 상태, 현재 장면의 추정값, 시범의 action을 prediction head에 넣는다. 다음 step까지 proprioception과 visual feature가 얼마나 달라질지 예측하고 그 오차에 Smooth L1을 적용한다. 접촉 여부에는 모든 영역에서 binary cross-entropy를 쓴다. 힘과 shear의 회귀 오차는 다음 시점에 실제로 접촉하는 영역에서만 계산한다. 손이 허공에 있는 시간이 길어서 힘을 계속 0으로 예측해도 평균 오차가 작아지는 문제를 피한다.
2. **아직 블록을 쥐고 있나?** L2는 L1의 출력을 누적해 네 단계의 확률과 물체를 계속 쥐고 있을 확률, 미끄러지기 시작했을 확률을 예측한다. 단계에는 cross-entropy, 나머지 두 항목에는 binary cross-entropy를 쓰고 드문 미끄러짐의 양성 표본에는 가중치를 5배 준다. 학습 중 인위적으로 영상을 멈추면 별도의 head가 같은 위치에서 자른 정상 영상의 feature를 목표로 삼아 멈춘 영상에 더할 보정값을 배운다. 실행 중에는 영상이 멈춘 동안 이 추정값을 쓰고 카메라가 돌아오면 실시간 feature를 다시 읽는다.
3. **다음 단계에서 두 손은 어디에 있어야 하나?** L3는 L2의 상태와 확률, proprioception과 시각 추정값을 합친다. 다음 단계로 넘어가는 시점을 목표로 하되 현재보다 8–30 step 뒤로 범위를 제한한다. 양손의 미래 pose는 학습 구간의 매 step에서, 미래 visual feature는 구간의 마지막 step에서 Smooth L1으로 학습한다. 별도의 64차원 벡터에는 더 긴 구간의 정보를 요약한다.

### 한 번에 내리는 명령과 성공 판정

두 층의 LSTM은 시야 상태에 따라 선택한 visual feature와 proprioception, policy의 gate를 통과한 촉각을 받는다. L1의 상태, L2의 확률, L3의 두 출력이 FiLM을 통해 LSTM의 각 feature에 곱할 값 1 + 0.25 tanh(γ)와 더할 값 0.25β를 정한다. γ와 β가 모두 0에서 출발해 처음에는 feature가 그대로 통과한다. 마지막 linear layer가 양손의 손목 변위와 손가락 관절 목표를 한 step 분량만 출력한다. 명령의 좌표계, 단위와 제어 주파수는 논문에 명시되지 않았다. Simulator가 명령을 적용하면 policy는 다음 명령을 내리기 전에 다시 관측한다. 최대 30 step 뒤의 subgoal도 이 한 번의 명령을 조절한다. 별도의 재시도 규칙은 명시하지 않았다. [§3.3, Eqs. 7–9](https://arxiv.org/pdf/2612.43260v1#page=5)

Action loss는 시범과 예측 명령의 차이를 제곱해 policy와 그 encoder를 갱신한다. 실시간 영상이 들어온 step에는 visual encoder까지 학습한다. 계층 모델이 시각 추정값과 context를 건네는 지점에서 gradient를 끊는다. 반대 방향에서도 예측 loss는 visual feature를 쓰되 그 encoder까지 거슬러 올라가지 않는다. 이로써 손목 명령의 오차가 접촉의 변화를 예측하는 모델까지 갱신하는 일을 막는다. [Fig. 2](https://arxiv.org/pdf/2612.43260v1#page=4) · [Eqs. 10–13](https://arxiv.org/pdf/2612.43260v1#page=6)

마찰을 낮춘 LiftTray의 한 사례에서 세 모델은 목표까지 42.2 cm 남은 같은 상태에서 출발했다. BC-RNN은 두 번째 블록을 놓친 채 블록 하나만 든 쟁반을 들어 올렸다. DexTacMimic-V는 다음 단계로 넘어갔다고 너무 일찍 판단하고 손잡이에 손을 맞추다 블록을 떨어뜨렸다. 둘 다 3단계 중 2단계에 그쳤고 750 step의 제한 시간을 소진했을 때 오차는 각각 27.2 cm와 35.6 cm였다. 저자들은 DexTacMimic이 shear가 커질 때 블록을 단단히 잡아 두 개를 모두 담았다고 설명한다. 561번째 step에 3단계를 마쳤을 때 오차는 6.1 cm였다. 단계 추정이 simulator의 실제 단계와 일치한 비율은 전체 step의 99.3%였고 DexTacMimic-V는 46.0%였다. [§4.4](https://arxiv.org/pdf/2612.43260v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.43260v1#page=10)

## 검증 결과

### 실시간 촉각의 기여를 보려면 어느 열을 비교해야 할까?

Simulation에서 평가한 DexMimicGen의 task는 LiftTray, BoxCleanup, DrawerCleanup, CanSortRandom, Pouring, Coffee다. 양손에 손가락이 다섯 개씩 달린 로봇으로 각 task와 조건마다 학습에서 제외한 같은 초기 상태 50개를 사용했다. Training seed는 하나로 고정했다. 데이터 분할, 두 층의 LSTM, batch size 16, AdamW로 30만 번 갱신하는 조건을 맞췄다. 기본 학습에서는 정상 영상과 기본 물리 설정을 쓴다. 한 실험에서는 마찰을 0.55배로 낮춘다. 별도의 실험에서는 45, 135, 225번째 step부터 각각 50 step 동안 카메라 세 대의 영상을 모두 멈추고 ±2 pixel의 jitter를 준다. [§4.1](https://arxiv.org/pdf/2612.43260v1#page=6)

BC-RNN은 영상과 proprioception으로 시범을 모방한다. DexTacMimic-V는 세 층의 계층 구조, gradient를 차단하는 지점과 FiLM을 유지한 채 tactile encoder 두 개와 tactile loss를 빼고 학습한다. 표의 **마지막 세 열**에서는 촉각을 포함해 학습한 같은 모델의 가중치를 고정한다. Live는 simulator가 계산한 값을 그대로 쓰고, Zero는 실행 내내 모든 영역의 값을 0으로 채운다. Permutation은 손마다 다섯 손끝의 값을 순환시켜 힘의 총합을 유지하면서 어느 손가락에 걸린 힘인지를 바꾼다. 성공 횟수는 필자가 논문의 백분율을 환산한 값이다. [Table 1](https://arxiv.org/pdf/2612.43260v1#page=7) · [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8)

| Simulation · 50회 중 성공 횟수 | BC-RNN | DexTacMimic-V | Live | Zero | Permutation |
| --- | ---: | ---: | ---: | ---: | ---: |
| LiftTray · 마찰 감소 | 26 | 37 | 45 | 46 | 45 |
| LiftTray · 카메라 정지 | 6 | 6 | 8 | 4 | 5 |
| BoxCleanup · 마찰 감소 | 26 | 26 | 29 | 21 | 31 |
| Coffee · 마찰 감소 | 23 | 26 | 18 | 12 | 9 |
| Coffee · 카메라 정지 | 4 | 3 | 10 | 7 | 7 |

마찰을 낮춘 LiftTray에서 촉각을 포함해 학습하면 DexTacMimic-V보다 8회 더 성공한다. Success rate로는 16%p 차이다. 학습을 마친 같은 모델의 촉각 입력을 0으로 고정하면 실시간 값을 쓸 때보다 한 번 더 성공한다. 합계만으로는 어떤 초기 상태에서 성공과 실패가 뒤바뀌었는지 알 수 없다. 카메라를 멈춘 LiftTray에서는 같은 방식으로 촉각을 끄자 성공 횟수가 네 번 줄었다. Coffee에서도 두 비교의 의미가 잘 드러난다. 마찰을 낮추면 촉각까지 학습한 모델이 DexTacMimic-V보다 여덟 번 덜 성공하지만, 그 모델에서 촉각을 끄면 여섯 번이 더 줄어든다. 따로 학습한 다른 모델이 더 잘해도 이 policy는 실행할 때 촉각에 의존할 수 있다.

{% assign examples = page.figures[2] %}{% include paper-figure.html figure=examples lang="ko" %}

BoxCleanup 사례에서 73번째 step에 손이 뚜껑에 닿자 shear가 커진다. 양손으로 계속 눌러 뚜껑을 맞추고 208번째 step에 오차가 1.0 cm까지 줄어 2 cm 기준을 통과한다. BC-RNN과 DexTacMimic-V는 400 step을 모두 쓴 뒤 오차가 각각 2.2 cm와 3.1 cm였다. 초기 상태 50개 전체에서 촉각을 끄면 성공 횟수가 여덟 번 줄지만 손가락 순서를 바꾸면 실시간 값을 그대로 쓸 때보다 두 번 늘어난다. 힘이 들어오는지와 그 힘이 어느 손가락에 걸렸는지를 나눠서 검사할 이유가 여기에 있다. [§4.4](https://arxiv.org/pdf/2612.43260v1#page=8) · [Fig. 3b](https://arxiv.org/pdf/2612.43260v1#page=9)

여섯 task 전체에서 마찰을 낮춘 경우의 평균 success rate는 Live, Zero, Permutation 순으로 67.7%, 63.3%, 65.7%다. 카메라를 멈추면 각각 25.0%, 24.0%, 19.0%다. 손가락 순서를 섞었을 때 평균이 가장 많이 떨어진 조건은 카메라 정지였다. [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8)

### 카메라가 멈추는 상황을 학습하면 어느 쪽 격차가 커질까?

아래 표에서 각 평가 조건은 모델마다 300개 episode를 합친 값이고, 전체 평균은 세 조건을 같은 비중으로 계산한다. Augmentation을 적용할 때는 세 모델 모두 학습 중 0.15의 확률로 영상을 인위적으로 중단한다. 이때 계층 모델은 멈춘 영상의 feature를 보정하는 방법도 학습한다. [Tables 1–3](https://arxiv.org/pdf/2612.43260v1#page=7)

| 여섯 task 평균 success rate | BC-RNN | DexTacMimic-V | DexTacMimic |
| --- | ---: | ---: | ---: |
| 기본 학습 · 정상 조건 | 71.0% | 72.7% | 72.3% |
| 기본 학습 · 마찰 감소 | 63.3% | 69.0% | 67.7% |
| 기본 학습 · 카메라 정지 | 21.3% | 19.3% | 25.0% |
| 기본 학습 · 전체 평균 | 51.9% | 53.7% | 55.0% |
| Augmentation · 카메라 정지 | 43.7% | 48.3% | 51.0% |
| Augmentation · 전체 평균 | 59.7% | 64.3% | 64.7% |

카메라를 멈춘 평가에서 augmentation을 적용하면 DexTacMimic의 success rate가 26%p 오른다. DexTacMimic-V는 29%p 오른다. 두 모델의 격차는 5.7%p에서 2.7%p로 줄지만, 단계 추정 정확도 차이는 2.4%p에서 5.2%p로 커진다. Augmentation을 적용한 DexTacMimic이 마지막 단계에 도달한 비율은 77.0%, task를 끝까지 완수한 비율은 51.0%다. 손이 어느 단계에 와 있는지 잘 추정해도 마지막 동작까지 성공해야 한다. [Table 3](https://arxiv.org/pdf/2612.43260v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.43260v1#page=8)

## 추가 분석

필자는 LiftTray에서 블록을 계속 쥐고 있는지와 작업이 어디까지 진행됐는지를 따로 추정하고, 블록이 손에서 빠지는 순간 두 추정값이 어떻게 변하는지 살펴보겠다.

**한계(필자의 판단).** [Table 4](https://arxiv.org/pdf/2612.43260v1#page=8)는 가중치를 고정하고 두 촉각 경로의 입력을 실행 내내 함께 바꾼다. 이 결과만으로는 즉각적인 명령 보정과 누적된 단계 추정 중 어디에서 차이가 났는지 구분하기 어렵다.

**확인 제안.** 블록이 미끄러지기 직전의 같은 상태에서 다시 시작해 촉각 경로를 하나씩 가리고, 처음 달라진 명령과 그때 추정한 단계, 쟁반을 들 때 남은 블록 수를 기록해 보자.

### 관련 논문

- [TacMimic이 접촉력으로 펜 추적을 학습하고 실행 중에는 촉각 없이 펜을 돌리는 방법](/paper/p/2612.30622/)
- [TouchCompass가 기어 정렬을 보정한 정보를 다음 action chunk에 반영하는 방식](/paper/p/2612.13532/)
- [RoboTouch가 같은 병 들기에서 촉각 입력이 끊긴 경우와 손끝 영상이 왜곡된 경우를 비교한 실험](/paper/p/2612.24575/)
