---
layout: paper-brief
nav_exclude: true
section: paper
title: "ForceDuplex: Full-Duplex Force-Aware Robot Agents that Listen, Feel and Revise While Acting"
description: "ForceDuplex revoked commands in a median 4 ms in MuJoCo. Why did one equally fast controller fail all 48 jammed insertions while the full system recovered all 48?"
paper_id: arxiv:2612.36391
permalink: /paper/p/2612.36391/
comment_id: paper-2612.36391
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Wangyu Sun", "Shuai Li", "Yuhua Zheng", "Naimeng Cang", "Suoquan Wu", "Yihong Zhao"]
affiliations: ["Hangzhou Institute for Advanced Study, University of Chinese Academy of Sciences"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36391v1
aliases: ["ForceDuplex", "HICS", "MiniCPM-o 4.5"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.36391v1
summary: "ForceDuplex can cancel a motion as soon as the instruction changes and ask for a fresh view if contact blocks progress. In MuJoCo, both the simple admittance controller and the full system revoked commands in a median 4 ms, but only the full system recovered the 48 jammed insertions."
summary_ko: "ForceDuplex는 지시가 바뀌면 실행 중인 명령을 취소하고, 삽입 중에 부품이 걸리면 물러나서 구멍 위치를 다시 확인한다. MuJoCo에서 단순 admittance 제어와 전체 시스템 모두 명령 철회 시간의 중앙값은 4 ms였지만, 걸린 부품을 다시 끼우는 시험에서는 각각 48회 중 0회와 48회에 성공했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.failure-detection, topic.robot-learning, contribution.system, contribution.method, artifact.controller, artifact.policy, system.rua, system.hierarchical-policy, role.controller, role.executor, agent.replanning, agent.failure-recovery, goal.control-responsiveness, goal.robustness, goal.generalization]
featured_tags: [system.rua, execution.asynchronous-inference, control.hybrid-force-position-control, agent.failure-recovery, signal.measured-wrist-6d-wrench]
conditions:
  - label: "MuJoCo · V6.3 ForceDuplex with pointer, HICS and contact certificates · 432 paired trials"
    source: "§§III–VII, §VIII.A, Table I and Fig. 2, PDF pp. 2–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, object.occlusion, exposure.held-out, unseen.unseen-object, scenario.tabletop, modality.language, action.cartesian-pose, action.cartesian-delta, action.gripper-command, action.discrete-skill, control.admittance-control, control.hybrid-force-position-control, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.recovery-trial, robust.object-perturbation, metric.success-rate, metric.latency, metric.peak-force, metric.recovery-rate, statistics.paired-trials, statistics.confidence-interval]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.rgb-d, site.wrist, cameraview.wrist-camera, origin.simulated, use.planner-input]
  - label: "MuJoCo · V5.2 fixed state machine · same 432 inputs"
    source: "§VIII.A, Table I and Fig. 2, fixed row"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency, metric.peak-force]
  - label: "MuJoCo · V6.0 SceneDSL half duplex · 96 edits in 432 trials"
    source: "§VIII.A, Table I and Fig. 2, SceneDSL half row"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, modality.language, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency, metric.peak-force]
  - label: "MuJoCo · V6.0 SceneDSL full duplex · same scene language and 432 inputs"
    source: "§VIII.A, Table I and Fig. 2, SceneDSL full row"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, modality.language, execution.asynchronous-inference, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency, metric.peak-force]
  - label: "MuJoCo · V6.1 pointer with free 6D motion · 432 trials"
    source: "§VIII.A, Table I and Fig. 2, free 6D row"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, action.cartesian-pose, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency, metric.peak-force]
  - label: "MuJoCo · V6.1 pointer with simple admittance · 432 trials"
    source: "§VIII.A, Table I and Fig. 2, admittance row"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, task.pick-and-place, task.insertion, control.admittance-control, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency, metric.peak-force]
  - label: "MuJoCo · three-seed stress tests with occlusion, force drift, edits and link jitter"
    source: "§VIII.A, Stress, PDF p. 4"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, probe.stress-test, object.occlusion, robust.latency-shift, robust.calibration-drift, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Live MuJoCo · carrying, wiping and insertion with a frozen MiniCPM-o 4.5"
    source: "Fig. 1, §§III–VII and §VIII.C, PDF pp. 2–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, mechanism.autoregression, acceleration.caching, fusion.token-injection, evalenv.simulation, sim.mujoco, modality.language, modality.audio, cameraview.multi-view, task.pick-and-place, task.wiping, task.insertion, object.sustained-contact, scenario.tabletop, control.hybrid-force-position-control, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, metric.latency, metric.pose-error, metric.cycle-time, statistics.standard-error]
    sensors:
      - [modality.force-torque, signal.6d-wrench, signal.normal-force, origin.simulated, use.policy-input, use.controller-feedback]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
  - label: "Pointer training · recorded image pairs with programmatic contact conditions"
    source: "§VI, §VIII.B and §IX, PDF pp. 3–6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, fusion.gating, fusion.cross-attention, backbone.cnn, modality.language, dataunit.image-pair, dataunit.scene, cameraview.multi-view, annotation.action-label, learning.supervised-learning, metric.memory-footprint]
  - label: "Offline · temporal gate with dot product or cross-attention on 552 scenes"
    source: "§VI, Table II and §VIII.B, PDF pp. 3–4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, family.action-model, fusion.gating, fusion.cross-attention, modality.language, evalenv.offline-replay, protocol.offline-evaluation, ablation.with-force-torque, exposure.zero-shot, unseen.unseen-object, unseen.unseen-instruction, statistics.multiple-seeds, metric.latency]
    sensors:
      - [modality.force-torque, signal.6d-wrench, use.policy-input, stage.offline-assessment]
      - [modality.proprioception, use.policy-input, stage.offline-assessment]
  - label: "Offline · force as text or image overlay proxy with dot product"
    source: "Table II, Text wrench and Overlay proxy, PDF p. 4"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, ablation.with-force-torque, exposure.zero-shot, unseen.unseen-object, unseen.unseen-instruction, statistics.multiple-seeds]
  - label: "Offline · dot product without force on the same paired scenes"
    source: "Table II and §VIII.B, No force row, PDF p. 4"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, ablation.without-force-torque, exposure.zero-shot, unseen.unseen-object, unseen.unseen-instruction, statistics.multiple-seeds]
  - label: "Physical UR5 · supervised pick-and-place with Robotiq 2F, two RGB-D cameras and 125 Hz RTDE"
    source: "§III, §VIII.D and §IX, PDF pp. 2–3 and 5–6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, eef.adaptive-gripper, morphology.two-finger, modality.language, cameraview.multi-view, task.grasping, task.pick-and-place, exposure.held-out, unseen.unseen-object, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.asynchronous-inference, protocol.qualitative-demo, metric.latency]
    sensors:
      - [modality.force-torque, signal.6d-wrench, site.wrist, origin.measured, use.policy-input, use.controller-feedback]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input]
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input]
figures:
  - image: /paper/p/2612.36391/images/forceduplex-wipe.jpg
    alt:
      en: "Four MuJoCo views of a block in transit, a wiping tool moving right and then left, and a peg above an offset hole."
      ko: "블록을 옮기는 장면, 오른쪽과 왼쪽으로 표면을 닦는 두 장면, 구멍 위에서 삽입을 준비하는 장면을 담은 MuJoCo 화면."
    caption:
      en: "Read the target in the top right panel first. The tool should move right at 4 N. The lower left panel shows a leftward stroke at a 2 N target, with the force trace beneath the scene."
      ko: "오른쪽 위 화면에서 처음 목표는 4 N으로 누르면서 오른쪽으로 닦는 것이다. 왼쪽 아래에서는 방향이 왼쪽으로, 목표가 2 N으로 바뀌었다. 장면 아래 곡선은 측정한 힘이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.36391v1#page=2
  - image: /paper/p/2612.36391/images/forceduplex-ablation.png
    alt:
      en: "Overall completion and paired gains for six MuJoCo configurations, with a heat map of nine tasks and columns for delay and peak force."
      ko: "MuJoCo 여섯 구성의 전체 성공률과 차이, 아홉 과제별 성공률을 표시한 heatmap, 응답 시간과 peak force를 나란히 보여 주는 표."
    caption:
      en: "In B, compare the two SceneDSL rows across the three columns from Hidden shift to Edit contact. Then follow the bottom two rows from Jam retry to the force columns in D."
      ko: "B에서는 SceneDSL 두 행의 Hidden shift부터 Edit contact까지 세 열을 비교한다. 이어서 아래 두 행의 Jam retry 결과와 D의 같은 두 행에 적힌 peak force를 함께 본다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.36391v1#page=5
---

## At a Glance

- **Problem.** A user asks the robot to press more gently and then reverse direction while the model is still interpreting the first request. Which parts of that request should the arm keep?
- **Contribution.** ForceDuplex lets a person change a goal during motion. The contact controller can also interrupt an insertion and request another look at the fixture.
- **Novelty.** A new instruction invalidates old commands. A short edit changes selected fields of the goal, leaving the controller free to maintain contact between updates.
- **Evidence.** On 432 paired MuJoCo trials, the same scene language gave 38.9% completion in half duplex and 72.5% in full duplex. Adding a learned action selector and a hybrid contact solver with recovery brought the complete system to 90.0%.
- **Limitation.** The physical UR5 demonstration covered supervised pick-and-place. The authors tested repeated interruptions and jam recovery in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Two requests in one wiping stroke

In the MuJoCo demonstration, a tool is wiping a cyan panel to the right with a target load of 4 N. The operator asks to halve the pressure. As the first part of the answer appears, the operator asks the robot to wipe back. If the second request replaced the whole goal, the return stroke could start at the old load. If the arm waited for two complete answers, it could keep moving in the wrong direction. [Fig. 1](https://arxiv.org/pdf/2612.36391v1#page=2)

The authors use **full duplex** to mean that the agent can take new input while it is generating an answer and while the robot is moving. The vision-language model (VLM) needs tens to hundreds of milliseconds for a response. Cameras update every 25–40 ms. One local process, the station, has sole authority to command the arm every 8 ms. It also reports pose, grip, the compensated six-axis force and torque reading, and the contact solver's status. The controller can keep regulating the load between camera frames. [§III](https://arxiv.org/pdf/2612.36391v1#page=2) · [Station feedback](https://arxiv.org/pdf/2612.36391v1#page=3)

A comparison with [FORCA's 100 Hz wrist-force loop for wiping a moving vase](/paper/p/2610.31841/) helps separate two kinds of change. In FORCA, code adjusts the arm to maintain contact during a trial and the coding agent revises the code between trials. Here the operator can change the desired contact force during that very stroke.

### How the second request keeps the first change

The frozen MiniCPM-o 4.5 model accepts text or speech transcribed on the device. During grounding, the step that connects words to things in the scene, the decoder can accept a new utterance, image or contact summary after token 1, 7 or 12. It continues decoding in the active attention cache. Each interpretation records a revision number, the command version it read, the last completed control tick and the evidence it consulted. A higher revision takes priority even if an older result arrives later. The grounding and policy caches are separate. [§IV](https://arxiv.org/pdf/2612.36391v1#page=3)

The model writes a small change to the current goal, called a **patch**. Each patch has one to four operations. Equation 1 first checks which fields survive a change of object or reference frame. Next it applies the requested edit using the evidence saved for that request. Finally it reconciles the result with physical facts measured up to the recorded tick. Changing direction retains the region and the load. Changing objects clears the load and contact axes. Redirecting a block already in the gripper preserves the measured grasp and updates the remaining path. [§V, Eq. 1](https://arxiv.org/pdf/2612.36391v1#page=3)

The wipe has two independent targets. Motion follows the tangent to the panel, and force acts along the surface normal. Halving the load changes the second target from 4 N to 2 N. Reversing the stroke changes the first target and leaves the revised load in place. The two edits can therefore coexist in a single goal.

| Control tick in the simulated wipe | What happened |
| --- | --- |
| 652 | The operator submitted the request to halve the load. |
| After the first field appeared | The second request entered the same unfinished decoding. The paper gives no separate tick for this input. |
| 682 | The tool reversed direction. |
| 686 onward | The controller maintained the combined goal of moving back at 2 N. |

The tool reversed four control ticks before both changes took effect together. The authors report 162 and 271 ms from submission to adoption for the two requests and a minimum measured load of 2.01 N during the transition. Those times describe changes to the goal. The authors time the withdrawal of an old command separately. [§VIII.C, two utterances](https://arxiv.org/pdf/2612.36391v1#page=5)

A user can also refer to a past sensation. For a panel divided into seven regions, the operation `Q min` looks up the lowest mean load recorded for that object and locates the corresponding region in the current scene. The selected region averaged 1.84 N with a standard error of 0.066 N. After a direction-only edit the tool ended 4.89 mm from that region's center. Mirroring the stored statistics flipped the choice, evidence that the spatial decision followed the force history. [§V](https://arxiv.org/pdf/2612.36391v1#page=3) · [§VIII.C](https://arxiv.org/pdf/2612.36391v1#page=5)

### Which command can the arm still execute?

Each utterance advances a version counter. The station rejects proposals with an older version. The system cancels pending inference tickets and changes the session key for model memory. Continuing the conversation in the grounding cache gives an old command no authority to move the arm. [LiveRUA's monitor holds the gripper closed while the planner revises a chess move](/paper/p/2612.34811/). ForceDuplex records the grasp in the goal and separately checks the validity of each motion proposal. [§§III–IV](https://arxiv.org/pdf/2612.36391v1#page=3)

A proposal specifies the version, action identity, mode, 6D target, grip, speed and a time limit called a **lease**. Its clock starts when the camera exposed the image behind the proposal. Inference and transmission use up part of that allowance. The hardware lease lasts 500 ms. Renewal requires a newer observation, so a controller running for another 8 ms cannot keep an old observation alive. [StreamRUA rechecks the position of a queued grasp target at dispatch](/paper/p/2612.26902/). ForceDuplex checks whether the intent is current and the evidence is fresh enough. [§III](https://arxiv.org/pdf/2612.36391v1#page=2) · [§VIII.D](https://arxiv.org/pdf/2612.36391v1#page=5)

### How a new view changes the available actions

At the start of a scene the VLM uses side and wrist views to identify the objects. Wrist RGB-D supplies depth for computing 3D positions. The system estimates a principal axis for each object and builds a list of actions tied to locations such as a grasp point or the entrance to a hole. Each row encodes the object name, action description and geometry in 400 numbers. With 6 to 28 rows per scene, the learned **pointer** can select a row for a newly named object using the same scoring rule. [§VI](https://arxiv.org/pdf/2612.36391v1#page=3)

The pointer combines the backbone state, language features, robot state and the last 64 six-axis wrench samples into a 384-dimensional query. Temporal convolutions with dilation rates 1, 4 and 16 read the force history at different spacings. A learned gate scales the force features. One scoring rule divides the bilinear product of the query and each row by the square root of 384. The other uses masked cross-attention over the candidates. The chosen action gets a pose correction bounded by ±3 mm and ±30 mrad, plus probabilities of handing over control and aborting. The head has 0.57–0.65 million trainable parameters. Training pairs recorded views with contact conditions set by a program. The paper leaves the full training loss and the reference frame for the residual unspecified. [§VI](https://arxiv.org/pdf/2612.36391v1#page=3) · [§VIII.B](https://arxiv.org/pdf/2612.36391v1#page=4)

For insertion, control passes from free motion to the hybrid contact solver, HICS, over 40 ms. This starts when the tool comes within 15 mm and 5° of the target or feels a reaction above 2 N earlier than expected. It starts from measured pose, velocity and zeroed wrench. At 125 Hz, admittance control lets the tool yield under load. HICS assigns directions to force or position control and enforces planar collision constraints and an energy bound. [§VII](https://arxiv.org/pdf/2612.36391v1#page=3)

If resistance persists and the peg stops advancing, pushing harder could keep it wedged against the rim. The same recovery starts if the solver reports an infeasible step or a state limit. The station revokes the proposal, brakes, retreats 15 mm and sends a message that contact blocked progress. This event changes the command version while keeping the insertion goal. The agent looks at the fixture again, rebuilds the candidate list around the newly observed entrance and tries to insert again. The authors leave the stall duration and retry limit unspecified. [§VII, return path](https://arxiv.org/pdf/2612.36391v1#page=3)

## Operating Conditions

### Where did the extra completions come from?

The authors gave six configurations the same 432 MuJoCo inputs. Each of nine task groups contributed 48 trials, including failures and timeouts. A hidden shift means the target moved under occlusion. The two instruction groups introduce edits in free space and during contact. The table below uses the reported completion rates. I reconstructed the counts from the 48 trials per column in Fig. 2B. [Table I](https://arxiv.org/pdf/2612.36391v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.36391v1#page=5)

| MuJoCo configuration | Completed out of 432 | Median time to revoke, 96 edits | Jams recovered out of 48 |
| --- | --- | --- | --- |
| Fixed state machine | 88 (20.4%) | 6 ms | 0 |
| SceneDSL half duplex | 168 (38.9%) | 2,422 ms | 0 |
| SceneDSL full duplex | 313 (72.5%) | 4 ms | 0 |
| Pointer with free 6D motion | 214 (49.5%) | 4 ms | 0 |
| Pointer with simple admittance | 213 (49.3%) | 4 ms | 0 |
| Pointer with HICS and recovery | 389 (90.0%) | 4 ms | 48 |

{% assign ablation = page.figures[1] %}{% include paper-figure.html figure=ablation lang="en" %}

The two SceneDSL rows hold the scene language fixed. Full duplex gained 145 completions, or 33.6 percentage points. Hidden shifts, edits in free space and edits during contact each went from zero to 48 successes. Together they account for 144 of the 145 extra completions. The remaining gain was one ordinary pick-and-place, from 41 to 42. Both versions still failed every jam. [Fig. 2B](https://arxiv.org/pdf/2612.36391v1#page=5)

In full duplex the station revoked the previous command within 500 ms on all 96 edits. In half duplex it met that deadline on none of them. Revocation measures simulated time until the old command reaches zero. For edits in contact, the authors separately report median delays of 3 ms to revoke and 15 ms to brake. The time to the first millimeter of motion uses the host clock and barely changed between the two SceneDSL rows, from 72.7 to 72.8 ms. Missed events count as infinite delays. The 4 ms figure says little about when the arm comes to rest or when it adopts a new goal. [Table I notes and §VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4)

### What can two equally fast controllers do after a jam?

The admittance and HICS configurations both revoked commands in a median 4 ms, yet jam recovery went from 0/48 to 48/48. Gentle placement rose from 5/48 to 44/48 and larger-offset insertion from 35/48 to 48/48. Across all groups the gain was 40.7 points, with a 95% paired interval of 37.7–43.8 points from 10,000 stratified cluster bootstrap samples. HICS and the recovery messages changed together. The experiment estimates their combined effect. [§VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4)

For each trial, the authors kept the largest force magnitude sampled at 1 ms intervals, including overload stops. Both configurations had the same 95th percentile of 11.96 N and maximum of 25.26 N. The reported reduction in the 95th percentile uses free 6D motion at 15.41 N as the baseline. With simple admittance as the baseline, completion improved while both peak-force statistics stayed the same. [Fig. 2D](https://arxiv.org/pdf/2612.36391v1#page=5)

### Choosing a row and finishing the task

In the offline test, identical images can call for continuing, handing over control or retracting. A model without force tops out at 40% on these paired inputs. The test covers 552 scenes, with 12 object names and six instruction templates held out. Table II averages exact action selection over three seeds. [Table II and §VIII.B](https://arxiv.org/pdf/2612.36391v1#page=4)

| Offline force input and selection rule | Accuracy on held-out inputs | Handover F1 |
| --- | --- | --- |
| No force, dot product | 40.00% | 0.000 |
| Wrench as text, dot product | 96.80% | 0.987 |
| Overlay proxy, dot product | 98.02% | 0.997 |
| Temporal gate, dot product | 97.31% | 0.999 |
| Temporal gate, cross-attention | 97.78% | 0.998 |

The overlay proxy leads on held-out accuracy. The temporal gate with a dot product leads on handover F1. With cross-attention, 151 of 184 errors confused phases for the same object. Including the backbone, the 95th percentile for that model was 57.98 ms on one RTX 4090. In the separate MuJoCo test of picking up named geometric objects held out from pointer training, the full system completed just 14/48 trials (29.2%). That test also requires grounding, reaching, gripping and placing. The paper gives no breakdown assigning the failures to those steps. [Tables I–II](https://arxiv.org/pdf/2612.36391v1#page=4)

### What actually ran on the UR5?

In a separate simulation stress test of 17,280 episodes across three seeds, 80–150 ms of link jitter hurt every configuration. The authors recorded 1,020 watchdog stops as renewals failed to arrive. In the live MuJoCo demonstration the control period had a median of 8 ms over 5,181 ticks, yet only nine of eleven inputs took effect within 300 ms. Regular control ticks can coexist with late instructions. [§VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4) · [§VIII.C](https://arxiv.org/pdf/2612.36391v1#page=5)

On the physical UR5, one computer ran inference on the RTX 4090. The second read the side and wrist RGB-D cameras and wrist force/torque sensor, and ran the 125 Hz RTDE loop. Under supervision the robot took a Chinese instruction, located an unfamiliar object and black platform from both views, confirmed the grasp with its Robotiq 2F gripper and lowered the object onto the platform using contact feedback. The authors report a completed demonstration. Repeated hardware trials with interruptions or jammed insertions remain open. [§VIII.D](https://arxiv.org/pdf/2612.36391v1#page=5) · [§IX](https://arxiv.org/pdf/2612.36391v1#page=6)

## Further Analysis

For a robot that can get stuck, I would keep the distinction between canceling the current motion and abandoning the task. A blocked insertion needs new evidence about the hole while the goal stays valid. [§VII](https://arxiv.org/pdf/2612.36391v1#page=3)

**Limitation (my reading).** The 48 recoveries leave the value of looking again unresolved because the controller and retry procedure changed together. [Fig. 2B](https://arxiv.org/pdf/2612.36391v1#page=5)

**Proposed check.** Keep HICS, the 15 mm retreat and the retry budget fixed, then compare reusing the previous entrance estimate with rebuilding it from a fresh view on the same jammed fixtures and count successful reinsertions.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇에게 힘을 줄여 달라고 한 직후, 모델이 첫 지시를 해석하는 사이에 방향도 바꿔 달라고 하면 앞선 지시 중 무엇을 남겨야 할까?
- **기여.** ForceDuplex에서는 사람이 로봇의 동작 도중 목표를 바꿀 수 있다. 삽입 중에 부품이 걸리면 접촉을 제어하는 쪽에서도 동작을 중단하고 구멍 위치를 다시 확인해 달라고 요청할 수 있다.
- **핵심 설계.** 새 지시가 들어오면 이전 명령의 효력이 사라진다. 모델은 목표에서 필요한 항목만 고치고, 그사이 접촉은 로컬 controller가 계속 조절한다.
- **검증.** MuJoCo의 같은 432회 시험에서 장면을 표현하는 언어를 고정했을 때 성공률은 half duplex 38.9%, full duplex 72.5%였다. 학습한 행동 선택 모듈과 접촉 제어·복구 절차를 갖춘 전체 시스템은 90.0%를 기록했다.
- **한계.** 실물 UR5에서는 사람의 감독 아래 물체를 집어 옮겼다. 지시 변경과 삽입 중 걸림을 반복해서 시험한 환경은 시뮬레이션이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 한 번 닦는 사이에 지시가 두 번 바뀐다

MuJoCo 시연에서 로봇은 청록색 판을 오른쪽으로 닦고 있다. 표면을 누르는 힘의 목표값은 4 N이다. 사람이 “누르는 힘을 절반으로 줄여 줘”라고 한다. 모델이 답의 첫 부분을 내놓자마자 “다시 반대로 닦아 줘”라는 지시가 이어진다. 두 번째 지시로 목표 전체를 덮어쓰면 되돌아올 때 다시 4 N으로 누를 수 있다. 반대로 두 답이 모두 완성되기를 기다리면 그동안 원치 않는 방향으로 계속 밀고 갈 수 있다. [Fig. 1](https://arxiv.org/pdf/2612.36391v1#page=2)

저자들이 말하는 **full duplex**는 모델이 응답을 생성하는 중에도, 로봇이 움직이는 중에도 새 입력을 받아들일 수 있다는 뜻이다. Vision-language model(VLM)이 답을 만드는 데는 수십에서 수백 ms가 걸린다. 카메라는 25–40 ms마다 새 영상을 보낸다. 로컬에서 팔에 명령을 쓸 수 있는 프로세스는 저자들이 station이라고 부르는 하나뿐이다. Station은 8 ms마다 팔을 제어하면서 pose, gripper 상태, 보정한 6축 힘·토크 신호인 wrench, 접촉을 계산하는 solver의 상태를 돌려준다. 따라서 카메라 영상 한 장과 다음 장 사이에도 누르는 힘을 여러 차례 조절할 수 있다. [§III](https://arxiv.org/pdf/2612.36391v1#page=2) · [Station feedback](https://arxiv.org/pdf/2612.36391v1#page=3)

[FORCA가 손목 힘을 100 Hz로 읽어 움직이는 꽃병을 닦는 과정](/paper/p/2610.31841/)과 비교하면 무엇을 언제 바꾸는지가 드러난다. FORCA는 시행 중에 코드가 팔을 조절해 접촉을 유지하고, 시행이 끝나면 coding agent가 코드를 고친다. ForceDuplex의 닦기 사례에서는 팔이 한쪽 끝에 도달하기 전에 사람이 목표 접촉력 자체를 바꿀 수 있다.

### 방향을 바꿔도 앞서 줄인 힘은 어떻게 유지할까

가중치를 고정한 MiniCPM-o 4.5는 텍스트나 기기에서 음성 인식으로 변환한 문장을 받는다. 문장의 단어를 장면 속 대상과 연결하는 과정이 grounding이다. 이때 decoder는 첫 번째, 일곱 번째, 열두 번째 token을 출력한 직후에 새 발화나 영상, 접촉 상태 요약을 끼워 넣고 같은 attention cache에서 생성을 이어 갈 수 있다. 각 해석에는 수정 순서를 나타내는 번호와 해석 당시의 명령 버전, 완료된 마지막 제어 주기 번호인 tick, 참조한 근거가 함께 기록된다. 이전 응답이 뒤늦게 도착해도 수정 번호가 큰 쪽이 우선이다. Grounding에 쓰는 cache와 policy의 cache는 따로 관리한다. [§IV](https://arxiv.org/pdf/2612.36391v1#page=3)

모델이 써 주는 것은 현재 목표에서 바꿀 항목을 담은 **patch**다. 한 번에 한 가지에서 네 가지까지 바꿀 수 있다. 식 1에 따르면 먼저 대상 물체나 기준 좌표계가 달라질 때 기존 목표의 어느 항목을 유지할지 정한다. 다음으로 해당 요청을 받았을 때 저장한 근거를 이용해 지시를 반영한다. 마지막으로 그때까지 실제로 측정한 상태와 새 목표를 맞춘다. 닦는 방향만 바꾸면 영역과 하중은 유지된다. 대상 물체를 바꾸면 기존 하중과 접촉 축을 지운다. 이미 집어 든 블록의 목적지를 바꿀 때는 측정으로 확인한 파지 상태를 유지하고 남은 경로를 다시 만든다. [§V, 식 1](https://arxiv.org/pdf/2612.36391v1#page=3)

판을 닦을 때는 두 방향에 서로 다른 목표를 줄 수 있다. 도구가 움직이는 방향은 표면의 접선 방향이고, 누르는 힘이 작용하는 방향은 표면에 수직인 법선 방향이다. 힘을 절반으로 줄이라는 요청은 법선 방향의 목표를 4 N에서 2 N으로 바꾼다. 되돌아오라는 요청은 접선 방향을 반대로 돌리면서 이미 바꾼 하중을 남긴다. 따라서 두 요청을 하나의 목표에 함께 반영할 수 있다.

| MuJoCo에서 판을 닦는 시점 | 관측과 목표의 변화 |
| --- | --- |
| Tick 652 | 사람이 누르는 힘을 절반으로 줄여 달라고 요청했다. |
| 첫 번째 응답의 첫 항목이 나오자마자 | 끝나지 않은 응답에 방향 전환 요청을 넣었다. 이 입력의 정확한 tick은 논문에 없다. |
| Tick 682 | 도구가 움직이는 방향이 바뀌었다. |
| Tick 686부터 | 반대 방향으로 움직이면서 2 N으로 누르는 목표를 유지했다. |

도구가 먼저 방향을 바꿨고 네 번의 제어 주기가 더 지난 뒤부터 두 변경을 모두 반영한 목표가 유지됐다. 저자들이 보고한 두 요청의 입력부터 반영까지 걸린 시간은 각각 162 ms와 271 ms다. 전환 구간에 실제로 측정한 하중의 최솟값은 2.01 N이었다. 여기서 잰 시간은 새 지시를 반영하기까지의 지연이다. 이전 명령의 효력을 없애는 데 걸린 시간은 별도로 측정한다. [§VIII.C, 한 응답에 들어온 두 발화](https://arxiv.org/pdf/2612.36391v1#page=5)

과거에 느낀 힘으로 위치를 지정할 수도 있다. 판을 일곱 영역으로 나눈 실험에서 `Q min`이라는 연산은 해당 물체의 기록에서 평균 하중이 가장 작았던 영역을 찾아 현재 장면의 좌표에 대응시킨다. 선택된 영역의 평균은 1.84 N, 표준오차는 0.066 N이었다. 이어 방향만 바꾸라고 했을 때도 같은 영역을 유지했고, 도구는 그 중심에서 4.89 mm 떨어진 곳에서 동작을 마쳤다. 저장한 통계를 좌우로 뒤집자 선택도 뒤바뀌었다. 어느 곳으로 갈지를 정하는 데 힘의 이력이 실제로 쓰였다는 근거다. [§V](https://arxiv.org/pdf/2612.36391v1#page=3) · [§VIII.C](https://arxiv.org/pdf/2612.36391v1#page=5)

### 팔은 아직 어떤 명령을 실행해도 될까

사람이 새로 말할 때마다 명령 버전이 올라간다. Station은 이전 버전의 동작 제안을 거부하고, 시스템은 아직 끝나지 않은 추론 요청을 취소한다. 모델의 기억을 구분하는 세션 키도 바뀐다. Grounding 중에는 대화의 맥락을 이어 가면서도 이전 명령이 뒤늦게 팔에 전달되는 일을 막을 수 있다. [LiveRUA는 장기 수를 무를 때 monitor가 개입해 새 계획을 세우는 동안 gripper 폭을 유지한다.](/paper/p/2612.34811/) ForceDuplex는 파지 상태를 목표에 남겨 두고 각 동작의 유효성을 별도로 검사한다. [§§III–IV](https://arxiv.org/pdf/2612.36391v1#page=3)

동작 제안에는 버전, 동작 ID, 제어 모드, 6D 목표, gripper 명령, 속도와 함께 **lease**라는 유효기간이 붙는다. 기준 시각은 제안의 근거가 된 영상을 카메라가 촬영한 순간이다. 추론과 전송에 쓴 만큼 실행에 쓸 수 있는 시간이 줄어든다. 실물에서는 이 기간이 500 ms다. 갱신하려면 더 최근의 관측을 제출해야 하므로 controller가 한 주기 더 돌았다는 이유로 기존 명령을 8 ms 더 쓸 수는 없다. [StreamRUA는 대기하던 파지 동작을 실행하기 직전에 대상의 위치를 다시 확인한다.](/paper/p/2612.26902/) ForceDuplex가 검사하는 두 가지는 지금도 같은 의도로 내린 명령인지, 그 근거로 삼은 관측이 아직 유효한지다. [§III](https://arxiv.org/pdf/2612.36391v1#page=2) · [§VIII.D](https://arxiv.org/pdf/2612.36391v1#page=5)

### 구멍을 다시 보면 행동 후보도 달라진다

장면을 처음 볼 때 VLM은 측면과 손목 영상을 함께 보고 물체를 식별한다. 손목 RGB-D 카메라가 측정한 깊이로 3차원 위치를 구한다. 시스템은 물체마다 주축을 추정하고 파지점이나 삽입구처럼 위치를 지정할 수 있는 곳에 동작을 연결해 후보 표를 만든다. 표의 각 행은 물체 이름, 동작 설명, 기하 정보를 400차원으로 표현한다. 장면마다 후보 수는 6개에서 28개까지 달라진다. 학습한 **pointer**는 이 표의 행마다 점수를 매겨 하나를 고르므로 처음 보는 이름의 물체에도 같은 선택 규칙을 적용할 수 있다. [§VI](https://arxiv.org/pdf/2612.36391v1#page=3)

Pointer는 backbone의 상태, 언어 특징, 로봇 자체 상태, 최근 64개의 6D wrench 표본을 합쳐 384차원 query를 만든다. 힘의 이력은 dilation을 1, 4, 16으로 둔 temporal convolution으로 서로 다른 시간 간격에서 읽고 학습한 gate로 반영할 크기를 조절한다. 저자들은 query와 각 후보로 계산한 bilinear score를 384의 제곱근으로 나누는 방식과 후보에 masked cross-attention을 적용하는 방식을 비교했다. 선택한 동작에 대해서는 이동 ±3 mm, 회전 ±30 mrad 범위의 자세 보정량과 제어권을 넘길 확률, 동작을 중단할 확률도 출력한다. Head에서 학습하는 파라미터는 57만–65만 개다. 학습 자료는 두 카메라로 기록한 영상에 프로그램으로 접촉 조건을 부여해 만들었다. 학습에 쓴 전체 loss와 자세 보정량의 기준 좌표계는 논문에 명시되지 않았다. [§VI](https://arxiv.org/pdf/2612.36391v1#page=3) · [§VIII.B](https://arxiv.org/pdf/2612.36391v1#page=4)

삽입할 때는 자유 공간에서 쓰던 제어기에서 접촉을 담당하는 hybrid solver인 HICS로 40 ms에 걸쳐 제어권을 넘긴다. 목표와의 위치·방향 차이가 각각 15 mm와 5° 안에 들어오거나 예상보다 일찍 2 N을 넘는 반력이 감지되면 전환을 시작한다. 측정한 자세와 속도, 영점을 맞춘 wrench를 초기값으로 쓴다. HICS는 125 Hz로 동작하며 외력에 따라 도구의 움직임을 조절하는 admittance 제어를 사용한다. 방향별로 힘을 맞출지 위치를 맞출지 나누고 평면으로 표현한 충돌 제약과 에너지 상한을 적용한다. [§VII](https://arxiv.org/pdf/2612.36391v1#page=3)

구멍 가장자리에 핀이 걸리면 계속 힘을 줘도 삽입 축을 따라 전진하지 못한다. 이렇게 저항이 지속되면서 진행이 멎거나, solver가 제약을 만족하는 해를 찾지 못하거나 상태 한계에 도달하면 복구 절차에 들어간다. Station은 명령을 철회하고 제동한 뒤 15 mm 물러나 접촉 때문에 더 진행할 수 없다는 메시지를 모델에 보낸다. 이때 명령 버전은 바뀌어도 핀을 꽂는다는 목표는 남는다. Agent는 고정구를 다시 관측해 새로 확인한 삽입구를 기준으로 후보 표를 만들고 다시 진입한다. 얼마 동안 전진하지 못해야 걸림으로 판정하는지, 재시도를 몇 번까지 허용하는지는 명시되지 않았다. [§VII, 접촉 상태를 모델에 돌려주는 절차](https://arxiv.org/pdf/2612.36391v1#page=3)

## 실행 조건과 결과

### 추가로 성공한 시행은 어디서 나왔을까

저자들이 만든 MuJoCo 과제 아홉 종류를 각각 48회씩, 여섯 구성에 똑같은 입력으로 시험했다. 각 구성의 432회에는 실패와 시간 초과도 포함된다. Hidden shift는 가려진 사이에 목표 물체를 밀어 위치를 바꾸는 과제다. 지시를 바꾸는 과제는 팔이 자유 공간을 지나는 도중과 물체에 접촉한 도중으로 나뉜다. 아래 표의 성공률은 원문 값이며, 성공 횟수는 필자가 Fig. 2B의 각 열을 48회 기준으로 환산해 합산했다. [Table I](https://arxiv.org/pdf/2612.36391v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.36391v1#page=5)

| MuJoCo 구성 | 432회 중 성공 | 명령 철회 시간 중앙값 (96회) | 걸림 48회 중 복구 |
| --- | --- | --- | --- |
| 고정된 상태 기계 | 88회 (20.4%) | 6 ms | 0회 |
| SceneDSL half duplex | 168회 (38.9%) | 2,422 ms | 0회 |
| SceneDSL full duplex | 313회 (72.5%) | 4 ms | 0회 |
| Pointer와 자유 공간 6D 제어 | 214회 (49.5%) | 4 ms | 0회 |
| Pointer와 단순 admittance 제어 | 213회 (49.3%) | 4 ms | 0회 |
| Pointer와 HICS 및 복구 절차 | 389회 (90.0%) | 4 ms | 48회 |

{% assign ablation = page.figures[1] %}{% include paper-figure.html figure=ablation lang="ko" %}

SceneDSL 두 행은 장면을 표현하는 언어가 같다. Full duplex에서 성공한 시행이 145회 늘면서 성공률이 33.6%p 올랐다. 가려진 목표의 위치 변경, 자유 공간에서의 지시 변경, 접촉 중의 지시 변경은 각각 성공 횟수가 0회에서 48회로 늘었다. 추가로 성공한 145회 중 144회가 이 세 과제에서 나왔다. 나머지 한 번은 일반적인 집어 옮기기 과제에서 성공이 41회에서 42회로 늘어난 결과다. 삽입 중 걸림은 두 구성 모두 한 번도 해결하지 못했다. [Fig. 2B](https://arxiv.org/pdf/2612.36391v1#page=5)

지시를 바꾼 뒤 500 ms 안에 기존 명령을 철회한 횟수는 full duplex가 96회 중 96회, half duplex가 0회다. 철회 시간은 기존 명령값이 0이 될 때까지 시뮬레이션에서 흐른 시간이다. 접촉 도중 지시를 바꾼 경우에 한해 저자들은 입력부터 명령 철회까지 중앙값 3 ms, 제동까지 15 ms를 따로 보고한다. 반면 팔이 처음 1 mm 움직일 때까지의 시간은 호스트 컴퓨터의 시계로 쟀고, SceneDSL 두 구성에서 각각 72.7 ms와 72.8 ms로 비슷했다. 측정하려던 사건이 발생하지 않은 경우는 지연을 무한대로 처리했다. 따라서 4 ms라는 수치로 팔이 완전히 멈추는 시점이나 새 목표를 받아들이는 시점을 알 수는 없다. [Table I 주석과 §VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4)

### 명령을 똑같이 빨리 철회한 두 제어기는 걸림을 어떻게 처리했을까

단순 admittance 제어와 HICS 모두 명령 철회 시간의 중앙값은 4 ms였지만 걸림 복구는 0/48에서 48/48로 늘었다. 부드럽게 내려놓기에서는 성공 횟수가 5/48에서 44/48로, 삽입구 위치 오차가 큰 조건에서는 35/48에서 48/48로 올랐다. 전체 성공률 차이는 40.7%p다. 과제별로 짝을 유지한 채 cluster bootstrap으로 1만 번 다시 표본을 뽑아 구한 차이의 95% 신뢰구간은 37.7–43.8%p였다. 이 비교에서는 HICS와 복구에 쓰는 메시지가 함께 바뀌므로 두 요소를 함께 적용한 효과를 볼 수 있다. [§VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4)

저자들은 1 ms 간격으로 힘의 크기를 읽어 시행별 최댓값을 기록했다. 과부하로 멈춘 시행도 포함했다. 위 두 구성에서 이 peak force의 95백분위수는 11.96 N, 최댓값은 25.26 N으로 두 통계가 모두 일치했다. 논문에서 95백분위수가 낮아졌다는 비교의 기준은 15.41 N을 기록한 자유 공간 6D 제어다. 단순 admittance 제어에 비해 성공한 횟수는 늘어났어도 보고된 두 peak force 통계는 그대로였다. [Fig. 2D](https://arxiv.org/pdf/2612.36391v1#page=5)

### 행동 하나를 고르는 일과 과제를 끝내는 일

Offline 평가에서는 같은 영상이라도 접촉 상태에 따라 그대로 전진하거나, 접촉 제어로 넘기거나, 물러나야 한다. 이런 입력을 짝지어 놓았기 때문에 힘을 빼면 이 평가에서 가능한 정답률의 상한이 40%다. 552개 장면을 사용했고 물체 이름 12개와 지시문 형식 6개는 학습에서 제외했다. Table II의 정답률은 장면별로 정확한 행동 ID를 고른 비율을 세 seed에서 평균한 값이다. [Table II와 §VIII.B](https://arxiv.org/pdf/2612.36391v1#page=4)

| Offline 힘 입력과 후보 선택 방식 | 학습에서 제외한 조건의 정답률 | 제어권 전환 F1 |
| --- | --- | --- |
| 힘 입력 없이 내적 | 40.00% | 0.000 |
| Wrench를 텍스트로 주고 내적 | 96.80% | 0.987 |
| Overlay proxy와 내적 | 98.02% | 0.997 |
| Temporal gate와 내적 | 97.31% | 0.999 |
| Temporal gate와 cross-attention | 97.78% | 0.998 |

처음 보는 이름과 표현에서 정답률은 overlay proxy가 가장 높았다. 제어권 전환 F1은 temporal gate와 내적을 함께 쓴 조건에서 가장 높았다. Cross-attention을 쓴 조건에서는 오류 184건 중 151건이 같은 물체를 다루는 과정에서 동작 단계를 혼동한 경우였다. RTX 4090 한 장에서 backbone까지 포함해 걸린 시간의 95백분위수는 57.98 ms였다. 이와 별개로 MuJoCo에서 pointer 학습 때 제외한 이름의 기하학적 모형을 집어 옮기는 과제에서는 전체 시스템이 48회 중 14회(29.2%)만 성공했다. 여기서는 대상 식별부터 접근, 파지, 내려놓기까지 모두 마쳐야 한다. 어느 단계에서 몇 번 실패했는지는 논문에 나오지 않는다. [Tables I–II](https://arxiv.org/pdf/2612.36391v1#page=4)

### 실물 UR5에서 확인한 범위

세 seed로 총 17,280회 진행한 별도의 시뮬레이션 부하 시험에서는 통신 지연이 80–150 ms 사이에서 흔들리면 모든 구성의 성능이 떨어졌다. 명령 갱신이 제때 도착하지 않는 동안 watchdog에 의한 정지가 1,020회 기록됐다. 실시간 MuJoCo 시연에서 5,181개 tick의 제어 주기 중앙값은 8 ms였어도 300 ms 안에 처음 반영된 입력은 11건 중 9건이었다. 로컬 제어 주기가 일정해도 새 지시는 늦게 반영될 수 있다. [§VIII.A](https://arxiv.org/pdf/2612.36391v1#page=4) · [§VIII.C](https://arxiv.org/pdf/2612.36391v1#page=5)

실물 UR5에서는 한 컴퓨터가 RTX 4090으로 추론을 담당하고, 다른 컴퓨터가 측면과 손목의 RGB-D 카메라 및 손목 6축 힘·토크 센서를 읽어 125 Hz로 RTDE 제어 루프를 돌렸다. 사람의 감독 아래 로봇은 중국어 지시를 받아 학습에서 보지 못한 물체와 검은색 받침대를 두 카메라 영상으로 찾았다. Robotiq 2F gripper로 물체를 잡았는지 확인한 뒤 접촉 신호를 이용해 받침대에 내려놓았다. 저자들이 보고한 것은 이 과정을 끝까지 수행한 시연이다. 실물에서 지시를 여러 차례 바꾸거나 부품이 걸렸을 때 복구를 반복 시험하는 일은 후속 과제로 남아 있다. [§VIII.D](https://arxiv.org/pdf/2612.36391v1#page=5) · [§IX](https://arxiv.org/pdf/2612.36391v1#page=6)

## 추가 분석

걸림이 생길 수 있는 로봇에 가져갈 설계는 지금 실행하는 동작을 취소할지와 과제 자체를 포기할지를 따로 판단하는 구조다. 핀이 걸려도 삽입 목표는 여전히 유효하고, 구멍 위치를 판단할 근거만 새로 필요할 수 있다. [§VII](https://arxiv.org/pdf/2612.36391v1#page=3)

**한계(필자의 판단).** 48회 모두 복구한 구성에서는 controller와 재시도 절차가 함께 바뀌어서 구멍을 다시 관측한 효과만 분리하기 어렵다. [Fig. 2B](https://arxiv.org/pdf/2612.36391v1#page=5)

**확인 제안.** HICS와 15 mm 후퇴 거리, 허용하는 재시도 횟수를 고정하고 같은 걸림 조건에서 기존 삽입구 추정치를 그대로 쓸 때와 새 영상으로 다시 구할 때의 재삽입 성공 횟수를 비교해 볼 수 있다.
