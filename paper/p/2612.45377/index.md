---
layout: paper-brief
nav_exclude: true
section: paper
title: "PodeRUA: Pointing and Coding Turn Small VLMs into Robot-Use Agents"
description: "How does PodeRUA stack blocks with a 2B model? On a real Franka it built 19 towers in 30 trials. A separate simulation tests the effect of 3D offsets."
paper_id: arxiv:2612.45377
permalink: /paper/p/2612.45377/
comment_id: paper-2612.45377
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Chongyu Fan", "Gaowen Liu", "Ramana Rao Kompella", "Sijia Liu"]
affiliations: ["Michigan State University", "Cisco", "IBM Research"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.45377v1"
aliases: ["PodeRUA", "PodeRUA-2B", "RynnBrain1.1-2B"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.45377v1"
  - label: "Project"
    url: "https://chongyu-fan.netlify.app/posts/poderua/"
summary: "PodeRUA uses a 2B model to point at a visible surface and write the 3D offset that takes a gripper to its target. On a physical Franka, it built a three-block tower in 19 of 30 trials, compared with 13 for π₀.₅."
summary_ko: "PodeRUA의 2B 모델은 영상에서 물체의 표면을 짚고 그 지점에서 gripper의 목표까지 얼마나 이동할지 3D offset으로 코드에 적는다. 실물 Franka로 블록 세 개를 쌓는 실험에서 30회 중 PodeRUA는 19회, π₀.₅는 13회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.3d-perception, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, system.rua, system.code-as-policy, family.vlm, agent.tool-use, agent.code-generation, agent.failure-recovery, goal.inference-acceleration, goal.generalization, goal.precision, repro.hyperparameters]
featured_tags: [system.rua, system.code-as-policy, acceleration.speculative-decoding, bench.robodojo, armmodel.franka-research-3]
conditions:
  - label: "Offline simulator code engines · contact targets and injected grasp failures"
    source: "§§4.1–4.3, Figs. 4, A2, A5–A6, PDF pp. 7–9, 21–22, 27–28"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.robodojo, datasource.simulation-data, datasource.synthetic-data, collectionmethod.scripted-collection, resourcerole.fine-tuning-source, dataunit.trajectory, annotation.action-label, annotation.language-instruction, action.policy-code, task.grasping, task.regrasping, task.pick-and-place, robust.recovery-trial, frame.world-frame]
    sensors:
      - [origin.privileged, origin.simulated, stage.data-collection, use.training-target]
      - [modality.depth, origin.simulated, stage.data-collection, use.training-target]
  - label: "PodeRUA-2B · one RynnBrain1.1-2B LoRA per simulation benchmark"
    source: "§§3.1–3.2 and 6.1, Tables 2–3 and A1, PDF pp. 4–6, 10, 18"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, learning.supervised-learning, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, mechanism.autoregression, modality.language, action.policy-code, frame.world-frame, bench.libero, bench.robodojo]
  - label: "PodeRUA-2B · LIBERO and position and task perturbations on LIBERO-PRO"
    source: "§§3.1–3.2 and 6.1–6.2, Tables 3, 5 and A1, Figs. A1–A2, PDF pp. 5–6, 10–11, 18, 21–22"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, evalenv.simulation, bench.libero, bench.libero-pro, armcount.single-arm, scenario.tabletop, scenario.long-horizon, modality.language, cameraview.multi-view, task.grasping, task.pick-and-place, action.policy-code, action.cartesian-pose, action.cartesian-delta, action.gripper-command, frame.world-frame, inference.deterministic, execution.closed-loop, protocol.closed-loop-rollout, robust.object-perturbation, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.external-camera, modality.depth, origin.simulated, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.depth, origin.simulated, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "π₀.₅ official and RLinf checkpoints · LIBERO and all four LIBERO-PRO suites"
    source: "§6.1 and Table 5, PDF pp. 10–11"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, system.end-to-end-policy, evalenv.simulation, bench.libero, bench.libero-pro, evalcoverage.multi-task-evaluation, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "PEAR · LIBERO and three LIBERO-PRO suites without Long"
    source: "Table 5, PDF p. 11"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "PodeRUA-2B · RoboDojo, 42 bimanual tasks over five dimensions"
    source: "Fig. 3, Table 6, §§3.1–3.2 and 6.1–6.2, Appendix A, PDF pp. 4–7, 10–12, 18"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, cameraview.multi-view, task.grasping, task.pick-and-place, scenario.multi-stage, scenario.long-horizon, action.policy-code, action.cartesian-pose, action.cartesian-delta, action.gripper-command, frame.world-frame, inference.deterministic, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.head-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.head-camera, modality.depth, origin.simulated, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.depth, origin.simulated, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "π₀.₅ · bimanual RoboDojo comparison"
    source: "Table 6, PDF p. 11"
    tags: [methodrole.baseline, family.vla, system.end-to-end-policy, modelname.pi0-5, evalenv.simulation, bench.robodojo, armcount.bimanual, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "ResWAM · bimanual RoboDojo comparison including Precision"
    source: "Table 6, PDF p. 11"
    tags: [methodrole.baseline, family.wam, system.end-to-end-policy, evalenv.simulation, bench.robodojo, armcount.bimanual, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo · zero offset targets, normal trajectories replacing recovery, or removal of previous cells"
    source: "§6.3 and Fig. 9, PDF pp. 12–13"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robodojo, armcount.bimanual, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "PodeRUA-2B · batch-one vLLM replay on a single RTX A6000"
    source: "§5, Table 4, Fig. 5, PDF pp. 9–10"
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.offline-replay, protocol.offline-evaluation, inference.deterministic, acceleration.quantization, acceleration.speculative-decoding, mechanism.autoregression, metric.latency]
  - label: "LIBERO-PRO · 4,000 episodes per decoding configuration"
    source: "§5, Table 4 and Fig. 5, PDF pp. 9–10"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, inference.deterministic, probe.controlled-ablation, acceleration.quantization, acceleration.speculative-decoding, metric.success-rate]
  - label: "PodeRUA-2B · physical grasp, release and drawer targets from teleoperation, new RynnBrain1.1-2B LoRA"
    source: "Appendix D, PDF p. 29"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, learning.supervised-learning, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.contact-event, resourcerole.fine-tuning-source, armcount.single-arm, armmodel.franka-research-3, eefmodel.franka-hand, action.policy-code, annotation.action-label]
    sensors:
      - [modality.proprioception, reference.tcp, origin.measured, stage.data-collection, use.training-target]
  - label: "PodeRUA-2B · Franka Research 3, Open, Put and Stack, 30 trials each"
    source: "Table 7, Figs. 7–8 and Appendix D, PDF pp. 12–13 and 29–31"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eefmodel.franka-hand, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.articulated-object, modality.language, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.cartesian-delta, action.gripper-command, frame.world-frame, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [cameraview.external-camera, modality.depth, origin.estimated, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "π₀.₅ · same three physical tasks on Franka Research 3"
    source: "Table 7, PDF p. 12"
    tags: [methodrole.baseline, family.vla, system.end-to-end-policy, modelname.pi0-5, evalenv.real-robot, armcount.single-arm, armmodel.franka-research-3, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "GR00T-N1.6 · same three physical tasks on Franka Research 3"
    source: "Table 7, PDF p. 12"
    tags: [methodrole.baseline, family.vla, system.end-to-end-policy, modelname.gr00t-n1-6, evalenv.real-robot, armcount.single-arm, armmodel.franka-research-3, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Fast-WAM and LaWAM · same three physical tasks on Franka Research 3"
    source: "Table 7, PDF p. 12"
    tags: [methodrole.baseline, family.wam, system.end-to-end-policy, evalenv.real-robot, armcount.single-arm, armmodel.franka-research-3, task.pick-and-place, scenario.tabletop, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: "/paper/p/2612.45377/images/poderua-contact-points.png"
    alt:
      en: "A cup, a toy on a conveyor and two points on a block illustrate grasp position and yaw."
      ko: "컵 안쪽의 grasp 지점, 벨트 위 장난감이 도달할 지점, 블록의 yaw를 정하는 두 점"
    caption:
      en: "Follow the green arrows from the visible surface to the grasp. The cup calls for a downward offset, the moving toy for a lead along the belt. The two points on the block fix its orientation."
      ko: "초록색 화살표를 따라가면 컵은 표면보다 아래쪽에, 장난감은 벨트가 움직이는 방향으로 앞쪽에 grasp 지점이 있다. 블록은 두 점을 이은 선으로 방향을 구한다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.45377v1#page=6"
  - image: "/paper/p/2612.45377/images/poderua-stack.png"
    alt:
      en: "Right camera frames and six Python cells from a physical Franka stacking three blocks."
      ko: "실물 Franka가 블록 세 개를 쌓는 오른쪽 카메라 영상과 여섯 개의 Python cell"
    caption:
      en: "Read down each column. In the bottom row the orange pixel coordinates change between placements. The green offset added to the new surface point stays the same."
      ko: "각 열을 위에서 아래로 읽는다. 맨 아래 두 cell에서 주황색 픽셀 좌표는 바뀌고, 새로 구한 표면점에 더하는 초록색 offset은 같다."
    locator: "Fig. 8"
    source: "https://arxiv.org/pdf/2612.45377v1#page=13"
  - image: "/paper/p/2612.45377/images/poderua-recovery.png"
    alt:
      en: "A four-turn LIBERO training example shows a missed black bowl grasp and a second wrist observation."
      ko: "검은 그릇을 놓친 뒤 wrist camera로 위치를 다시 찾는 LIBERO 학습 사례의 네 turn"
    caption:
      en: "The red turn remains in the context. Its failed grasp contributes no loss. The next wrist frame supplies a new pixel and a new offset for the retry."
      ko: "빨간 turn을 문맥에 남기고 해당 turn의 loss를 제외한다. 다음 wrist 영상에서는 새 픽셀과 새 offset을 써서 다시 잡는다."
    locator: "Fig. A2"
    source: "https://arxiv.org/pdf/2612.45377v1#page=22"
  - image: "/paper/p/2612.45377/images/poderua-decoding.png"
    alt:
      en: "A 16-token draft for a wrist-camera query and a Python cell colored by token source."
      ko: "wrist camera 좌표를 담은 16개 token 초안과 생성 출처를 색으로 표시한 Python cell"
    caption:
      en: "The model accepts six draft tokens before replacing the 4 in 224 with a 6. Compare the example cell at 10.1 tokens per pass with the reported mean of 8.6."
      ko: "모델은 초안의 여섯 token을 받아들이고 224의 끝자리 4를 6으로 바꾼다. 이 cell은 한 번에 10.1 token, 전체 평균은 8.6 token이다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.45377v1#page=10"
---

## At a Glance

- **Problem.** A depth camera can locate the top of a cup. The gripper may need to close 3.5 cm below that point. A robot still needs a way to learn that distance.
- **Contribution.** PodeRUA-2B writes short Python programs that point at pixels and specify how far to move from the visible surface. Nine robot functions handle geometry, motion and state without an external object detector.
- **Novelty.** Simulator scripts write training examples with contact coordinates and recovery attempts. At inference, templates predict recurring code and the model checks several tokens at once.
- **Evidence.** On a physical Franka, PodeRUA averaged 84.4% success across three tasks against 70.0% for π₀.₅, with 30 trials per task. Stacking accounted for six of the thirteen additional successes.
- **Limitation.** Stacking still failed in 11 of 30 trials. The authors tested removal of the 3D offset in simulation and measured the 0.22 seconds per turn by replaying model inputs.

{% assign contact = page.figures[0] %}
{% include paper-figure.html figure=contact lang="en" %}

## Mechanism

### How can two identical offsets build a taller tower?

Three blocks lie on the table. Leave one in place and stack the other two on it. The second placement has to end a block higher than the first. Yet the two placement programs in [the physical Stack trial](https://arxiv.org/pdf/2612.45377v1#page=13) contain exactly the same three numbers for the offset. The difference lies in when the robot measures the top of the tower.

Each turn starts with the instruction, current RGB images, earlier Python cells and the state reported after each cell. The vision-language model writes one new cell, which can contain several motions and conditional checks. Its **harness** is the software that runs the code. A state manager keeps the variables and reports the tool center point (TCP), gripper opening, whether the fingers appear to hold something, and whether the episode has ended. A vision solver converts pixels to 3D points. A controller moves the arm and gripper. The next model call gets fresh images after the cell executes. [§3 and Table 2](https://arxiv.org/pdf/2612.45377v1#page=5)

On the Franka Research 3 with a Franka Hand, two ZED 2i stereo cameras look in from the sides. Each sends its rectified left image at 640 × 360 to the model. A wrist camera adds a 320 × 180 view. The solver estimates depth by matching the two images within each side camera's stereo pair. The wrist view supplies RGB alone. In the simulations, both global and wrist cameras provide 448 × 448 images with depth, so a cell can also measure distance from the wrist. [Hardware, Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29) · [Simulation, Table A1](https://arxiv.org/pdf/2612.45377v1#page=18)

**Turns 0 and 1.** The model points to pixel (255, 246) in the right camera. A single ray near an edge could hit the table. The depth routine checks a 9 × 9 window, discards invalid readings and compares the 80th and 20th percentiles. If the spread exceeds 1.5 cm, it takes the nearer 20th percentile. Otherwise it takes the median. Given depth d, the solver scales the camera ray through that pixel by d and transforms the result into the world frame using the camera calibration. This is **deprojection**. [Eq. 1](https://arxiv.org/pdf/2612.45377v1#page=5) · [Eq. 10](https://arxiv.org/pdf/2612.45377v1#page=20)

The code adds (−12.8, +6.5, +2.7) mm to that surface point and saves the result as `block`. Two more pixels, (278, 251) and (232, 249), give two world points. The code uses the angle of their connecting line in the horizontal plane to turn the gripper across the block. With parallel fingers, a 180° turn gives an equivalent grasp. The controller solves inverse kinematics within joint limits to position the open fingers 10 cm above the target. In the next cell they descend to `block`, close and lift 10 cm. The reported `holding` flag is true. Under a close command the test asks whether the measured opening exceeds a minimum width. [Fig. 8, left column](https://arxiv.org/pdf/2612.45377v1#page=13) · [§3.1](https://arxiv.org/pdf/2612.45377v1#page=4)

**Turn 2.** The new target is the upper face of the stationary block at (309, 270). The cell adds (−10.6, +5.6, +31.2) mm to the reconstructed point and names the result `base`. The arm goes 10 cm above this target, descends to 3 cm above it, opens and rises 8 cm. Two numbers in the cell determine the release height. The offset contributes 31.2 mm in world z and the final motion adds another 30 mm. Their sum puts the commanded TCP 61.2 mm above the measured surface. [Fig. 8, Turn 2](https://arxiv.org/pdf/2612.45377v1#page=13)

**Turns 3 to 5.** The model locates the remaining block at (231, 301), estimates its yaw, approaches, grasps and lifts. The second lift also returns a positive holding flag. The last cell measures the top of the two-block stack at pixel (306, 254). It overwrites the old base position with the new measurement plus the same offset. The arm now opens 61.2 mm above the higher surface, retracts 8 cm and calls `robo.done()`. The call ends the episode. The final frame shows the tower. [Fig. 8, right column](https://arxiv.org/pdf/2612.45377v1#page=13)

{% assign stack = page.figures[1] %}
{% include paper-figure.html figure=stack lang="en" %}

### Where do the numbers in the training code come from?

The authors group tasks by interaction and write a Python program for each group. For stacking, this program reads the simulated blocks' poses and dimensions to find a visible surface point and the intended contact point. It projects the former to the nearest pixel, reads depth there and deprojects it again. A projection outside the image margin or a reconstruction too far from the original point sends the program to another camera. For a usable view, the target offset equals the intended contact point minus the point recovered from the pixel. This subtraction accounts for rounding and depth error in the training example. Adding the offset back during execution recovers the intended contact if the pixel, depth and offset agree. [Eqs. 3–4 and Fig. 4](https://arxiv.org/pdf/2612.45377v1#page=8) · [Appendix A.3](https://arxiv.org/pdf/2612.45377v1#page=19)

The script fills the numbers into a cell, runs it and saves the images and feedback. Only episodes passing the simulator's success check survive. A successful episode can still include a missed grasp. In a LIBERO example, the gripper approaches a black bowl from 12 cm above it. The wrist camera locates the bowl at (225, 278). Just before the fingers close, the simulator raises the gripper 3 cm, shifts it sideways by a distance drawn uniformly from 3.5 to 5.5 cm and lowers it. The written cell stays unchanged. After the lift, an empty grasp sends the open fingers back to the approach height. [§4.3](https://arxiv.org/pdf/2612.45377v1#page=9) · [Appendix B](https://arxiv.org/pdf/2612.45377v1#page=21)

The next wrist image puts the bowl at (226, 273). The replacement cell changes the vertical offset from 16.4 to 17.7 mm, closes and lifts 16 cm. With the bowl held, the final cell uses the global view to find the plate, releases the bowl, retracts and ends the episode. During supervised fine-tuning the failed turn and its feedback stay visible to the model. Masking that turn removes its contribution to the loss while keeping the subsequent correction as a target. [Fig. A2](https://arxiv.org/pdf/2612.45377v1#page=22) · [§6.1](https://arxiv.org/pdf/2612.45377v1#page=10)

{% assign recovery = page.figures[2] %}
{% include paper-figure.html figure=recovery lang="en" %}

[Datum trains a correction from the current observation](/paper/p/2612.35146/) after dropping the faulty command. PodeRUA can also read the failed cell. Both approaches depend on recognizing a miss. In [SEEK's coin experiment, a test lift revealed whether the coin moved](/paper/p/2611.33915/). That extra observation can distinguish a coin carried by the fingers from an obstruction that happens to leave the same opening.

The training targets are Python cells, including the numbers written into them. The authors train low-rank adapters (LoRA) on RynnBrain1.1-2B to generate these cells. They specify which turn to mask and give no separate loss for coordinates. Each simulation benchmark gets its own adapter trained for 20 epochs with rank 64, scale parameter α = 128, dropout 0.05 and batch size 32. The physical tasks share a new rank-64 adapter trained for 500 steps with 32 examples per step. Both use a learning rate of 0.0003 with cosine decay. For the physical labels the authors project the recorded TCP at grasps, releases and drawer contacts in teleoperated demonstrations, align the projection to the object indicated by the base model and compute the offset from the reconstructed surface. [§6.1](https://arxiv.org/pdf/2612.45377v1#page=10) · [Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29)

## Evidence

### Which decisions mattered to task success?

In simulated RoboDojo the authors average success rates across Generalization, Precision, Long-Horizon, Memory and Open. The 42 bimanual tasks give PodeRUA 30.08% success and 35.81 out of 100 for partial progress. The corresponding π₀.₅ results are 6.91% and 11.41. ResWAM narrowly leads PodeRUA on Precision alone, 14.75% to 14.50%. The paper lists the task count and five dimensions without giving per-task trial counts in the results table. [Table 6](https://arxiv.org/pdf/2612.45377v1#page=11)

| RoboDojo training or context change | Mean success | Drop from full model |
| --- | ---: | ---: |
| Full PodeRUA-2B | 30.08% | — |
| Set the 3D offset target to zero in every training cell | 11.58% | 18.50 points |
| Remove earlier cells from training and test context, retain state feedback | 16.83% | 13.25 points |
| Replace recovery trajectories with normal ones, keeping the count fixed | 23.83% | 6.25 points |

Zeroing the offset produced the largest drop across the five dimensions. A correct pixel can still send the fingers to the top of the cup when they should close below the rim. Removing prior cells had its greatest effect on Memory, where success fell from 52.67% to 23.33%. State feedback recorded the gripper position and width but could not supply a color or slot location written in a past cell. The recovery comparison controls the number of trajectories. A retry adds turns, so equality in trajectory count need not imply equality in supervised tokens. [§6.3](https://arxiv.org/pdf/2612.45377v1#page=12) · [Fig. 9](https://arxiv.org/pdf/2612.45377v1#page=13)

LIBERO has four suites of ten tasks each. The original simulation favors the RLinf checkpoint of π₀.₅ over PodeRUA, 95.3% to 90.2%. LIBERO-PRO averages position and task perturbations within each suite. Across all four, PodeRUA reaches 58.7% and the same checkpoint 50.0%, an 8.7 percentage point advantage. On Long alone that checkpoint still leads 31.5% to 29.5%. The official π₀.₅ checkpoint reaches only 10.8% across all four. PEAR reports three suites, so its 65.9% compares with PodeRUA's 68.4% when both exclude Long. [Table 5](https://arxiv.org/pdf/2612.45377v1#page=11)

### What happened on the physical arm?

The authors ran three tabletop tasks under human supervision. The controller sent Cartesian targets at 20 Hz within a fixed workspace, capped speed at 8 cm/s and stopped if the arm stalled or ended more than 2 cm short. The counts below follow from the rounded percentages and 30 trials per task in [Table 7](https://arxiv.org/pdf/2612.45377v1#page=12). [Controller, Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29) · [Impact Statement](https://arxiv.org/pdf/2612.45377v1#page=14)

| Franka Research 3 task | π₀.₅ | PodeRUA-2B | Additional successes |
| --- | ---: | ---: | ---: |
| Open the top drawer, insert the red eraser and close it | 24/30 | 28/30 | 4 |
| Put the cucumber on the plate | 26/30 | 29/30 | 3 |
| Stack the three blocks | 13/30 | 19/30 | 6 |
| All three tasks | 63/90 (70.0%) | 76/90 (84.4%) | 13 |

Stack showed the largest gain, from 43.3% to 63.3%, and the most remaining failures. The physical comparison changes the entire policy. It cannot tell us how many of the six extra towers came from measuring the top again, predicting the offset or another difference between the systems. The 18.50-point removal result comes from simulated bimanual tasks. [Table 7 and §6.3](https://arxiv.org/pdf/2612.45377v1#page=12)

### What gets faster when the code repeats?

A cream cheese pickup in LIBERO-PRO illustrates **speculative decoding**. The CPU drafts up to 16 tokens using template rules followed by frequent continuations from a table of training sequences. One GPU pass checks the draft against the model's greedy choices. In the example, the first six tokens agree. The table suggests 224 for the horizontal pixel. The model picks 226, so the decoder keeps the matching prefix, writes 6 and discards the rest of the draft. Once the pixel is known, the depth query can repeat both coordinates. The system produces 8.6 tokens per pass on average. [Fig. 5](https://arxiv.org/pdf/2612.45377v1#page=10)

{% assign decoding = page.figures[3] %}
{% include paper-figure.html figure=decoding lang="en" %}

[SpecRUA prepares visual queries while the arm moves](/paper/p/2612.14929/). PodeRUA drafts text within one call. On one RTX A6000 with vLLM, batch size one and greedy decoding, the authors replayed turns to measure latency. They evaluated success separately on 4,000 simulated LIBERO-PRO episodes per setting. Each row adds one change to the previous configuration. [Table 4](https://arxiv.org/pdf/2612.45377v1#page=9) · [§5](https://arxiv.org/pdf/2612.45377v1#page=10)

| Cumulative configuration | Replay time per turn | LIBERO-PRO success |
| --- | ---: | ---: |
| 16-bit weights | 1.17 s | 58.5% |
| Reduce output vocabulary from 248,320 to 32,842 tokens | 0.96 s | 58.6% |
| Quantize most language model linear weights to 8 bits | 0.66 s | 58.4% |
| Verify template and sequence drafts | 0.22 s | 58.3% |

The vision encoder, output layer and activations stay at 16 bits. Draft verification preserves the greedy choices of the model doing the check. Changing the vocabulary and numerical precision can change those choices. The four rates span 0.3 percentage points. The 58.7% in Table 5 belongs to the main comparison and the paper gives no reconciliation of the two tables. [§5](https://arxiv.org/pdf/2612.45377v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.45377v1#page=11)

On successful LIBERO episodes, PodeRUA averages 3.0 calls at 0.216 s each and π₀.₅ averages 26.7 calls at 0.155 s each. One Python cell can execute several movements, so the slower individual call still yields less total model time, about 0.6 s versus 4.1 s. Those figures exclude the time spent moving the arm and describe only successful episodes. [Fig. 1c](https://arxiv.org/pdf/2612.45377v1#page=2) · [Fig. 6](https://arxiv.org/pdf/2612.45377v1#page=10)

## Further Analysis

The stacking example suggests a practical way to inspect a missed placement. Record the surface measurement, the offset and the final TCP command separately so a stale height can be distinguished from an incorrect release distance. [Fig. 8](https://arxiv.org/pdf/2612.45377v1#page=13)

**Limitation (my assessment).** Figure 8 and Table 7 show one successful example and aggregate results, leaving the failure stage of the eleven unsuccessful trials unresolved. [Table 7](https://arxiv.org/pdf/2612.45377v1#page=12)

**Proposed check.** In matched simulated layouts, hold the first placement, offset and approach fixed, then compare a fresh surface measurement with the previous height plus the nominal block thickness, recording vertical error at release and tower completion.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Depth camera로 컵의 윗면을 찾아도 손가락은 그보다 3.5 cm 아래에서 닫아야 할 수 있다. 로봇이 이 거리를 어떻게 익힐지가 남는다.
- **기여.** PodeRUA-2B는 영상에서 픽셀을 짚고 눈에 보이는 표면에서 얼마나 더 움직일지 짧은 Python 코드로 쓴다. 아홉 가지 로봇 함수가 외부 object detector 없이 좌표 계산, 동작, 상태 관리를 맡는다.
- **Novelty.** 시뮬레이터에서 script가 접촉 좌표와 실패 후 재시도를 담은 학습 예시를 만든다. Inference에서는 template으로 반복될 코드를 미리 쓰고 모델이 여러 token을 한 번에 검사한다.
- **검증.** 실물 Franka에서 세 과제를 각각 30회씩 시도했을 때 평균 success rate는 PodeRUA 84.4%, π₀.₅ 70.0%였다. 추가로 성공한 13건 중 6건이 블록 쌓기에서 나왔다.
- **한계.** 블록 쌓기는 30회 중 11회 실패했다. 저자들은 3D offset을 제거하는 실험은 시뮬레이션에서 진행했고, 한 turn당 0.22초라는 수치는 저장한 모델 입력을 재생해 측정했다.

{% assign contact = page.figures[0] %}
{% include paper-figure.html figure=contact lang="ko" %}

## 작동 원리

### 같은 offset으로 어떻게 한 층 더 높이 쌓을까?

테이블에 블록이 세 개 있다. 하나를 그대로 두고 나머지 두 개를 그 위에 차례로 올리려면 두 번째 블록을 놓을 때 손이 블록 한 개 높이만큼 더 올라가야 한다. 그런데 [실물 Stack 실험](https://arxiv.org/pdf/2612.45377v1#page=13)에서 블록을 놓는 두 코드에 적힌 offset의 세 성분은 모두 같다. 차이는 로봇이 탑의 윗면을 언제 측정하는지에 있다.

매 turn마다 vision-language model은 지시문, 지금의 RGB 영상, 앞에서 실행한 Python cell과 각 cell이 끝났을 때의 상태를 받는다. 모델은 동작이나 조건문을 여러 개 담을 수 있는 코드 한 덩어리, 즉 cell 하나를 쓴다. 이 코드를 실제로 실행하는 소프트웨어를 **harness**라고 부른다. 그 안에서 state manager가 변수를 보존하고, 손의 기준점인 tool center point(TCP)의 위치, gripper가 벌어진 폭, 물체를 잡고 있는지, episode가 끝났는지를 돌려준다. Vision solver는 픽셀을 3D 좌표로 바꾸고 controller는 팔과 gripper를 움직인다. 한 cell의 실행이 끝나면 다음 모델 호출에 새 영상이 들어간다. [§3과 Table 2](https://arxiv.org/pdf/2612.45377v1#page=5)

실물 장비는 Franka Research 3 한 팔과 Franka Hand다. 양옆에서 ZED 2i stereo camera 두 대가 테이블을 내려다본다. 각 카메라의 좌우 영상을 정렬한 뒤 왼쪽 영상만 640 × 360 해상도로 모델에 보낸다. Wrist camera가 320 × 180 영상 한 장을 보탠다. Solver는 각 측면 카메라에서 얻은 좌우 영상의 대응점을 찾아 depth를 추정한다. 실물의 wrist camera에서는 RGB만 들어온다. 시뮬레이션에서는 global camera와 wrist camera 양쪽 모두 448 × 448 영상과 depth를 제공하므로 손목에서도 거리를 잴 수 있다. [실물 장비, Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29) · [시뮬레이션, Table A1](https://arxiv.org/pdf/2612.45377v1#page=18)

**Turn 0과 1.** 모델이 오른쪽 카메라 영상의 (255, 246)을 짚는다. 물체 가장자리에서 픽셀 하나만 읽으면 카메라에서 뻗은 광선이 테이블에 닿을 수 있다. 그래서 주변 9 × 9 영역에서 유효 범위를 벗어난 depth를 빼고 80번째와 20번째 백분위수의 차이를 본다. 차이가 1.5 cm를 넘으면 카메라에 가까운 쪽인 20번째 백분위수를 택하고, 그 외에는 중앙값을 쓴다. 이렇게 정한 depth를 d라 하면, 픽셀을 통과하는 광선 위에서 깊이가 d인 점을 찾고 카메라 보정값으로 그 점을 world frame에 옮긴다. 이 과정이 **deprojection**이다. [Eq. 1](https://arxiv.org/pdf/2612.45377v1#page=5) · [Eq. 10](https://arxiv.org/pdf/2612.45377v1#page=20)

코드는 이 표면점에 (−12.8, +6.5, +2.7) mm를 더해 `block`에 저장한다. (278, 251)과 (232, 249) 두 픽셀도 각각 3D 점으로 바꾼다. 두 점을 이은 직선이 수평면에서 이루는 각도를 구해 gripper가 블록을 가로질러 잡도록 회전각인 yaw를 정한다. 양쪽 손가락은 180도 돌려도 같은 방향으로 물체를 집을 수 있다. Controller는 관절 가동 범위 안에서 inverse kinematics를 풀어 손가락을 벌린 채 목표점 10 cm 위로 이동한다. 다음 cell에서 `block`까지 내려가 손가락을 닫고 10 cm 들어 올린다. 이때 `holding`이 참으로 돌아온다. 닫으라는 명령을 보낸 상태에서 실제 벌어진 폭이 기준 최솟값보다 크면 물체가 끼어 있다고 보는 규칙이다. [Fig. 8 왼쪽 열](https://arxiv.org/pdf/2612.45377v1#page=13) · [§3.1](https://arxiv.org/pdf/2612.45377v1#page=4)

**Turn 2.** 이번 목표는 (309, 270)에 보이는 바닥 블록 윗면이다. 새로 복원한 표면점에 (−10.6, +5.6, +31.2) mm를 더한 값을 `base`로 둔다. 팔은 이 목표점의 10 cm 위로 갔다가 3 cm 위까지 내려와 손가락을 열고 8 cm 올라온다. 블록을 놓는 높이에는 코드의 두 숫자가 관여한다. Offset이 world frame의 z 방향으로 31.2 mm를 더하고, 마지막 이동 명령이 다시 30 mm를 더한다. 두 값을 합하면 손가락을 열 때 TCP에 지시한 높이는 측정한 윗면보다 61.2 mm 위다. [Fig. 8의 Turn 2](https://arxiv.org/pdf/2612.45377v1#page=13)

**Turn 3부터 5까지.** 모델은 남은 블록을 (231, 301)에서 찾아 yaw를 구하고 다가가서 집어 든다. 두 번째로 들어 올렸을 때도 물체가 잡혔다는 상태가 돌아온다. 마지막 cell은 두 층이 된 탑의 윗면을 픽셀 (306, 254)에서 다시 측정한다. 새로 측정한 점에 같은 offset을 더해 앞서 저장했던 기준점 좌표를 갱신한다. 팔은 이제 더 높아진 윗면의 61.2 mm 위에서 손가락을 열고 8 cm 물러난 다음 `robo.done()`을 호출한다. 이 호출로 episode가 끝나며 마지막 영상에는 세 층이 된 탑이 보인다. [Fig. 8 오른쪽 열](https://arxiv.org/pdf/2612.45377v1#page=13)

{% assign stack = page.figures[1] %}
{% include paper-figure.html figure=stack lang="ko" %}

### 학습 코드에 들어가는 숫자는 어디서 얻을까?

저자들은 물체를 다루는 방식이 비슷한 과제를 묶어 각 그룹에 Python 프로그램을 하나씩 썼다. 블록 쌓기에서는 이 프로그램이 시뮬레이터에서 블록의 자세와 크기를 읽고 카메라에 보일 표면점과 목표 접촉점을 구한다. 표면점을 영상에 투영해 가장 가까운 픽셀로 반올림하고 그곳의 depth를 읽어 다시 3D 점으로 복원한다. 영상 가장자리의 허용 범위를 벗어나거나 복원한 점이 원래 점에서 너무 멀면 다른 카메라를 시도한다. 사용할 영상이 정해지면 목표 접촉점에서 픽셀로부터 복원한 점을 빼서 offset의 정답을 만든다. 이 차이에는 반올림과 depth 측정에서 생긴 오차까지 들어간다. 실행할 때 픽셀과 depth, offset이 학습 예시와 같다면 두 항을 더해서 원하는 접촉점으로 돌아갈 수 있다. [Eqs. 3–4와 Fig. 4](https://arxiv.org/pdf/2612.45377v1#page=8) · [Appendix A.3](https://arxiv.org/pdf/2612.45377v1#page=19)

프로그램이 숫자를 채운 cell을 실행하면서 영상과 상태를 기록한다. 시뮬레이터의 최종 성공 판정을 통과한 episode만 남기는데, 중간에 물체를 놓친 경우도 여기에 들어갈 수 있다. LIBERO에서 검은 그릇을 집는 예를 보자. Gripper가 그릇 위 12 cm까지 다가가면 wrist camera로 그릇을 (225, 278)에서 찾는다. 손가락이 닫히기 직전에 시뮬레이터가 gripper를 3 cm 올리고 3.5~5.5 cm 사이에서 균등하게 뽑은 거리만큼 옆으로 옮겼다가 내린다. Cell에 적힌 명령은 그대로 둔다. 들어 올린 뒤 손가락 사이가 비어 있으면 손을 펴고 처음 접근한 높이로 돌아간다. [§4.3](https://arxiv.org/pdf/2612.45377v1#page=9) · [Appendix B](https://arxiv.org/pdf/2612.45377v1#page=21)

다음 wrist 영상에서 그릇의 위치는 (226, 273)이다. 재시도하는 cell은 수직 offset을 16.4 mm에서 17.7 mm로 바꾸고 손가락을 닫은 뒤 16 cm 들어 올린다. 그릇이 잡히자 마지막 cell은 global camera로 접시를 찾아 그릇을 놓고 물러난 후 episode를 끝낸다. Supervised fine-tuning을 할 때 실패한 turn과 그 결과로 받은 상태를 모델이 볼 수 있게 문맥에 남겨 둔다. 이 turn에는 mask를 씌워 loss 계산에서 빼고, 실패 뒤에 이어진 수정 동작은 학습 목표에 넣는다. [Fig. A2](https://arxiv.org/pdf/2612.45377v1#page=22) · [§6.1](https://arxiv.org/pdf/2612.45377v1#page=10)

{% assign recovery = page.figures[2] %}
{% include paper-figure.html figure=recovery lang="ko" %}

[Datum은 잘못된 명령을 빼고 현재 관측에서 수정 동작을 예측한다](/paper/p/2612.35146/). PodeRUA는 실패했던 cell도 읽을 수 있다. 두 방법 모두 실패를 알아차리는 과정이 중요하다. [SEEK의 동전 실험에서는 살짝 들어 올려 동전이 따라오는지 확인했다](/paper/p/2611.33915/). 이렇게 한 번 더 관찰하면 손가락이 같은 폭으로 벌어져 있어도 동전이 따라오는지, 다른 곳에 걸려서 손가락이 닫히지 않았는지 구별할 단서가 생긴다.

학습 목표는 숫자가 들어 있는 Python cell이다. 저자들은 RynnBrain1.1-2B에 작은 가중치 행렬을 추가해 조정하는 LoRA로 이런 cell을 생성하도록 학습시킨다. 원문에는 어느 turn에 mask를 씌우는지 나와 있고 좌표에 별도의 loss를 주는 식은 없다. 시뮬레이션 benchmark마다 독립된 adapter를 rank 64, α = 128, dropout 0.05, batch size 32로 20 epoch 학습한다. 실물 세 과제는 rank 64의 새 adapter 하나를 공유하며 한 step에 32개씩 500 step 학습한다. 양쪽 모두 learning rate를 0.0003으로 설정하고 cosine decay를 쓴다. 실물 정답을 만들 때는 원격 조작 시연에서 물체를 잡거나 놓을 때, 서랍에 닿을 때의 TCP를 영상에 투영한다. 투영 위치를 기본 모델이 가리킨 물체에 맞추고 복원한 표면점과 실제 TCP의 차이로 offset을 구한다. [§6.1](https://arxiv.org/pdf/2612.45377v1#page=10) · [Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29)

## 검증 결과

### 어떤 판단이 과제 성공에 가장 큰 차이를 만들었을까?

RoboDojo 시뮬레이션에서 저자들은 Generalization, Precision, Long-Horizon, Memory, Open 다섯 영역의 success rate를 평균했다. 양팔로 수행하는 과제 42개에서 PodeRUA의 평균 success rate는 30.08%, 중간 진척도에 부분 점수를 주는 score는 100점 만점에 35.81점이다. π₀.₅는 각각 6.91%와 11.41점이었다. Precision만 보면 ResWAM이 14.75%로 PodeRUA의 14.50%보다 조금 앞섰다. 원문은 과제 수와 다섯 영역을 제시하되 결과표에 과제별 시행 횟수를 따로 적지 않았다. [Table 6](https://arxiv.org/pdf/2612.45377v1#page=11)

| RoboDojo에서 바꾼 학습 조건 또는 문맥 | 평균 success rate | 전체 모델 대비 하락 폭 |
| --- | ---: | ---: |
| 전체 PodeRUA-2B | 30.08% | — |
| 모든 학습 cell의 3D offset 정답을 0으로 설정 | 11.58% | 18.50%p |
| 학습과 평가에서 이전 cell을 지우고 상태는 유지 | 16.83% | 13.25%p |
| 실패 후 재시도한 trajectory를 같은 수의 정상 사례로 대체 | 23.83% | 6.25%p |

다섯 영역의 평균이 가장 크게 떨어진 조건은 offset을 0으로 둔 경우였다. 픽셀을 정확히 찾아도 컵 가장자리 아래에서 닫혀야 할 손가락이 컵 윗면에 머물 수 있다. 앞선 cell을 지웠을 때 가장 크게 영향을 받은 영역은 Memory로, 52.67%에서 23.33%로 떨어졌다. Gripper의 위치와 벌어진 폭을 알려 주는 상태만으로는 과거 cell에 저장한 색이나 슬롯 위치를 알기 어렵다. 실패 후 재시도한 사례를 뺀 비교에서는 trajectory 수를 맞췄다. 재시도를 하면 turn이 추가되므로 학습에 쓰인 token 수까지 같다고 보기는 어렵다. [§6.3](https://arxiv.org/pdf/2612.45377v1#page=12) · [Fig. 9](https://arxiv.org/pdf/2612.45377v1#page=13)

LIBERO는 과제 10개씩 네 묶음으로 구성된다. 원래 시뮬레이션에서는 π₀.₅의 RLinf checkpoint가 95.3%로 PodeRUA의 90.2%보다 높았다. LIBERO-PRO에서는 각 묶음에서 물체 위치를 바꾼 경우와 과제를 바꾼 경우를 평균한다. 네 묶음을 모두 포함하면 PodeRUA 58.7%, 같은 checkpoint 50.0%로 PodeRUA가 8.7%p 앞선다. Long만 보면 여전히 RLinf가 31.5%로 PodeRUA의 29.5%보다 높다. π₀.₅ 공식 checkpoint를 쓰면 네 묶음 평균은 10.8%까지 내려간다. PEAR는 세 묶음만 보고했으므로 65.9%를 비교할 대상은 PodeRUA에서도 Long을 뺀 68.4%다. [Table 5](https://arxiv.org/pdf/2612.45377v1#page=11)

### 실물에서는 어느 과제에서 차이가 벌어졌을까?

저자들은 사람이 지켜보는 가운데 테이블 위에서 세 과제를 진행했다. 정해진 작업 공간 안에서 controller가 20 Hz로 Cartesian 목표를 보내고 속도를 8 cm/s로 제한했다. 팔이 움직이지 않거나 이동이 끝났을 때 목표에 2 cm 넘게 못 미치면 정지시켰다. 아래 횟수는 [Table 7](https://arxiv.org/pdf/2612.45377v1#page=12)의 반올림한 success rate와 과제당 30회라는 조건에서 필자가 환산했다. [Controller, Appendix D](https://arxiv.org/pdf/2612.45377v1#page=29) · [Impact Statement](https://arxiv.org/pdf/2612.45377v1#page=14)

| Franka Research 3 과제 | π₀.₅ | PodeRUA-2B | 추가 성공 횟수 |
| --- | ---: | ---: | ---: |
| 위쪽 서랍을 열고 빨간 지우개를 넣은 뒤 닫기 | 24/30 | 28/30 | 4 |
| 오이를 접시에 놓기 | 26/30 | 29/30 | 3 |
| 블록 세 개 쌓기 | 13/30 | 19/30 | 6 |
| 세 과제 합계 | 63/90 (70.0%) | 76/90 (84.4%) | 13 |

Stack은 43.3%에서 63.3%로 가장 큰 차이를 보이면서도 실패가 가장 많이 남은 과제다. 실물 비교에서는 policy 전체가 달라진다. 탑을 여섯 번 더 쌓은 데 윗면을 다시 측정한 효과, offset을 예측한 효과, 그 밖의 두 시스템 차이가 각각 얼마나 기여했는지 이 표로는 알 수 없다. 앞서 본 18.50%p의 하락 폭은 양팔 시뮬레이션에서 측정한 값이다. [Table 7과 §6.3](https://arxiv.org/pdf/2612.45377v1#page=12)

### 코드가 반복되면 어디서 시간을 아낄 수 있을까?

LIBERO-PRO에서 크림치즈를 집는 예로 **speculative decoding**을 따라가 보자. CPU가 template 규칙으로 다음에 올 문자를 채우고, 학습 데이터에서 자주 이어진 token을 표에서 찾아 최대 16개까지 초안을 만든다. GPU에서 모델을 한 번 실행해 이 초안이 모델의 greedy 선택과 어디까지 일치하는지 확인한다. 예시에서 처음 여섯 token은 일치한다. 표는 가로 픽셀 좌표로 224를 제안했는데 모델이 고른 값은 226이다. Decoder는 일치한 부분을 남기고 끝자리에 6을 쓴 뒤 나머지 초안을 버린다. 픽셀이 정해지면 depth를 읽는 함수에 두 좌표를 그대로 반복해 넣을 수 있다. 이런 방식으로 모델을 한 번 실행할 때 평균 8.6 token을 얻는다. [Fig. 5](https://arxiv.org/pdf/2612.45377v1#page=10)

{% assign decoding = page.figures[3] %}
{% include paper-figure.html figure=decoding lang="ko" %}

[SpecRUA는 팔이 움직이는 동안 다음 영상에서 무엇을 찾을지 미리 정한다](/paper/p/2612.14929/). PodeRUA가 미리 쓰는 대상은 한 모델 호출 안의 텍스트다. 저자들은 RTX A6000 한 장에서 vLLM, batch size 1, greedy decoding으로 저장된 입력을 재생해 latency를 쟀다. Success rate는 설정마다 LIBERO-PRO 시뮬레이션 4,000 episode로 따로 평가했다. 아래 표의 각 행은 바로 위 조건에 변경 한 가지씩을 더한다. [Table 4](https://arxiv.org/pdf/2612.45377v1#page=9) · [§5](https://arxiv.org/pdf/2612.45377v1#page=10)

| 누적 적용한 설정 | 재생 시 turn당 시간 | LIBERO-PRO success rate |
| --- | ---: | ---: |
| 16-bit 가중치 | 1.17초 | 58.5% |
| 출력 어휘를 248,320개에서 32,842개로 축소 | 0.96초 | 58.6% |
| 언어 모델의 linear layer 대부분에서 가중치를 8-bit로 양자화 | 0.66초 | 58.4% |
| Template과 학습 데이터에서 가져온 초안 검증 | 0.22초 | 58.3% |

Vision encoder, 출력층, activation은 16-bit를 유지한다. 초안 검증은 검증에 쓰는 모델의 greedy 선택을 보존한다. 어휘와 수치 정밀도를 바꾸면 그 선택 자체는 달라질 수 있다. 네 조건의 success rate 최댓값과 최솟값 차이는 0.3%p다. Table 5의 58.7%는 주 실험에서 보고한 수치이며 논문은 두 표 사이에 값이 달라진 이유를 설명하지 않는다. [§5](https://arxiv.org/pdf/2612.45377v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.45377v1#page=11)

성공한 LIBERO episode에서 PodeRUA는 한 번에 0.216초씩 평균 3.0회, π₀.₅는 0.155초씩 평균 26.7회 모델을 호출했다. Python cell 하나로 여러 번 움직일 수 있어서 호출 한 번은 더 오래 걸려도 전체 모델 실행 시간은 약 0.6초 대 4.1초로 줄었다. 이 수치는 성공한 episode에서 모델이 계산한 시간으로, 팔이 움직이는 시간은 빠져 있다. [Fig. 1c](https://arxiv.org/pdf/2612.45377v1#page=2) · [Fig. 6](https://arxiv.org/pdf/2612.45377v1#page=10)

## 추가 분석

Stack 사례에서 가져올 만한 방법은 물체를 놓는 동작을 분석할 때 표면 측정값, offset, 마지막 TCP 명령을 따로 기록하는 것이다. 그러면 이전 높이를 그대로 쓴 경우와 물체를 놓을 거리를 잘못 정한 경우를 구분할 수 있다. [Fig. 8](https://arxiv.org/pdf/2612.45377v1#page=13)

**한계(필자의 판단).** Fig. 8의 성공 사례 하나와 Table 7의 집계 결과로는 실패한 열한 번이 어느 단계에서 막혔는지 알 수 없다. [Table 7](https://arxiv.org/pdf/2612.45377v1#page=12)

**확인 제안.** 같은 시뮬레이션 배치에서 첫 번째 블록을 놓은 상태와 offset, 접근 경로를 고정하고, 윗면을 다시 측정할 때와 이전 높이에 블록의 규격상 두께를 더할 때를 비교해 손가락이 열리는 순간의 높이 오차와 탑 완성 여부를 기록해 보자.
