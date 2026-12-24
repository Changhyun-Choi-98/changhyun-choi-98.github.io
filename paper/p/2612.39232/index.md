---
layout: paper-brief
nav_exclude: true
section: paper
title: "Learning to Dynamically Ground Human Demonstrations for In-Context Robot Learning"
description: "DIG selects four moments from one human video. On eight held-out HIT-Bench tasks, the real Franka reached 65.6% success versus 35.0% for adapted T-OSVI."
paper_id: arxiv:2612.39232
permalink: /paper/p/2612.39232/
comment_id: paper-2612.39232
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: [Qi Shao, Guangyan Chen, Pengyu Shen, Zichen Zhou, Xiaofan Li, Mingyu Zhang, Yi Yang, Yufeng Yue]
affiliations: [Beijing Institute of Technology, X SQUARE ROBOT]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39232v1
aliases: [DIG, Dynamic In-Context Grounding, HIT-Bench, Human-to-Robot In-Context Transfer Benchmark, HIT-Data, Emu3, UniVLA, T-OSVI]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2612.39232v1"}
  - {label: Project, url: "https://ducksq-bit.github.io/DIG-website/"}
  - {label: Code, url: "https://github.com/DuckSQ-BIT/DIG"}
  - {label: Model, url: "https://huggingface.co/Duck2151/DIG-Model"}
  - {label: HIT-Data, url: "https://huggingface.co/datasets/Duck2151/HIT-Data"}
summary: "DIG predicts which moment in a human video matches the robot at the end of its next action chunk. With one video and a task description, a Franka arm completed 65.6% of trials on eight held-out tasks, up from 35.0% for adapted T-OSVI."
summary_ko: "DIG는 로봇이 다음 action chunk를 마쳤을 때 사람 시연의 어느 장면에 해당할지 예측한다. 시연 영상 한 편과 과제 설명을 준 실물 Franka 실험에서 학습에서 제외한 8개 과제의 success rate는 DIG 65.6%, 수정한 T-OSVI 35.0%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, contribution.dataset, contribution.benchmark, artifact.policy, artifact.dataset-release, artifact.benchmark-suite, learning.imitation-learning, transfer.cross-embodiment-transfer, goal.generalization, goal.success-improvement, release.open-code, release.open-data, release.open-weights, release.evaluation-code, repro.hyperparameters]
featured_tags: [family.vla, exposure.one-shot, datasource.human-video, unseen.unseen-task, evalenv.real-robot]
conditions:
  - label: "Human videos · two Orbbec Femto Bolt cameras · 6,388 demonstrations, 72 objects and 136 tasks"
    source: "§3.1, Appendix C, Appendix Fig. 1"
    tags: [resourcerole.training-source, datasource.real-world-data, datasource.human-video, datasource.human-demonstrations, dataunit.video-clip, cameraview.multi-view, stage.data-collection]
  - label: "Retargeting and progress alignment · mapped grasp geometry and tracked object poses"
    source: "§3.1, Eqs. 1–3, Appendix C"
    tags: [methodrole.proposed-method, alignment.paired, alignment.cross-embodiment, dataunit.trajectory, modality.point-cloud, annotation.object-pose, action.cartesian-pose, frame.world-frame, frame.object-frame, eef.parallel-gripper, task.grasping, stage.data-collection]
  - label: "Gaussian rendering for physical deployment · 191,621 human–robot pairs with shared progress labels"
    source: "§3.1, Eq. 4, Fig. 2a, Appendix C"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.synthetic-data, datasource.human-video, collectionmethod.synthetic-generation, alignment.paired, alignment.cross-embodiment, dataunit.episode, annotation.action-label, dataquality.diversity]
  - label: "robosuite training data · 69,585 simulation pairs from the same human video collection"
    source: "§3.3, Fig. 2c"
    tags: [resourcerole.introduced, resourcerole.training-source, envframework.robosuite, datasource.simulation-data, datasource.human-video, collectionmethod.synthetic-generation, alignment.paired, alignment.cross-embodiment, dataunit.episode]
  - label: "DIG · UniVLA initialization, 32-layer Emu3, future tokens and a four-sample reference index"
    source: "§3.2, Eqs. 5–7, Appendix E.1"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, backbone.transformer, mechanism.autoregression, mechanism.retrieval, objective.next-token-prediction, fusion.concatenation, trainstage.fine-tuning, learning.supervised-learning, traincoverage.multi-task-training, modality.language, modality.proprioception, datasource.human-video, cameraview.multi-view]
  - label: "DIG · frozen pretrained visual tokenizer for the human demonstration and robot images"
    source: "§3.2, Appendices D and E.1"
    tags: [methodrole.frozen-tool, family.vision-encoder, cameraview.multi-view, stage.training-and-inference]
  - label: "DIG · 16-layer diffusion action expert predicts clean chunks from noisy actions"
    source: "§3.2, Eqs. 7–8, Appendix E.1"
    tags: [methodrole.proposed-method, family.action-model, backbone.dit, mechanism.diffusion, objective.action-regression, execution.action-chunking, inference.sampling, modality.proprioception]
  - label: "HIT-Bench · physical Franka Emika · DIG on six seen tasks, 79.2% success"
    source: "§§3.2–4.1, Fig. 3, Table 2, Appendix E"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, scenario.short-horizon, task.pick-and-place, task.wiping, task.pouring, evalcoverage.multi-task-evaluation, exposure.one-shot, exposure.seen, protocol.closed-loop-rollout, execution.action-chunking, datasource.human-video, modality.language, cameraview.multi-view, metric.success-rate]
    sensors: &franka
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, use.policy-input, stage.inference-only]
  - label: "HIT-Bench · physical Franka Emika · DIG on eight held-out tasks, 65.6% success"
    source: "§§3.2–4.1, Fig. 3, Table 2, Appendix E.2 and Appendix Table 2"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, scenario.short-horizon, task.pick-and-place, task.wiping, task.pouring, task.tool-use, evalcoverage.multi-task-evaluation, exposure.one-shot, exposure.held-out, split.task-split, unseen.unseen-task, unseen.unseen-combination, unseen.unseen-object, protocol.closed-loop-rollout, execution.action-chunking, datasource.human-video, modality.language, cameraview.multi-view, metric.success-rate]
    sensors: *franka
  - label: "HIT-Bench · robosuite · DIG on six seen tasks, 83.3% success"
    source: "§§3.2–4.1, Table 1, Appendix E"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, envframework.robosuite, scenario.tabletop, scenario.short-horizon, task.pick-and-place, task.wiping, task.pouring, evalcoverage.multi-task-evaluation, exposure.one-shot, exposure.seen, protocol.closed-loop-rollout, execution.action-chunking, datasource.human-video, modality.language, cameraview.multi-view, metric.success-rate]
    sensors: &sim
      - [cameraview.multi-view, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "HIT-Bench · robosuite · DIG on eight held-out tasks, 66.3% success"
    source: "§§3.2–4.1, Table 1, Appendix E.2 and Appendix Table 2"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, envframework.robosuite, scenario.tabletop, scenario.short-horizon, task.pick-and-place, task.wiping, task.pouring, task.tool-use, evalcoverage.multi-task-evaluation, exposure.one-shot, exposure.held-out, split.task-split, unseen.unseen-task, unseen.unseen-combination, unseen.unseen-object, protocol.closed-loop-rollout, execution.action-chunking, datasource.human-video, modality.language, cameraview.multi-view, metric.success-rate]
    sensors: *sim
  - label: "HIT-Bench · physical Franka · T-OSVI†, original sampling with replacement visual and action modules"
    source: "§4.1, Table 2"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, datasource.human-video, exposure.one-shot, evalcoverage.multi-task-evaluation, split.task-split, metric.success-rate]
  - label: "HIT-Bench · robosuite · T-OSVI†, original sampling with replacement visual and action modules"
    source: "§4.1, Table 1"
    tags: [methodrole.baseline, evalenv.simulation, envframework.robosuite, datasource.human-video, exposure.one-shot, evalcoverage.multi-task-evaluation, split.task-split, metric.success-rate]
  - label: "HIT-Bench · physical Franka · OpenVLA, OpenVLA-OFT and UniVLA"
    source: "§4.1, Table 2"
    tags: [methodrole.baseline, evalenv.real-robot, family.vla, modelname.openvla, evalcoverage.multi-task-evaluation, split.task-split, metric.success-rate]
  - label: "HIT-Bench · robosuite · OpenVLA, OpenVLA-OFT and UniVLA"
    source: "§4.1, Table 1"
    tags: [methodrole.baseline, evalenv.simulation, envframework.robosuite, family.vla, modelname.openvla, evalcoverage.multi-task-evaluation, split.task-split, metric.success-rate]
  - label: "Shovel into basket · SpaceMouse teleoperation versus generated data, 100 to 1,500 demonstrations"
    source: "§§4.2–4.3, Fig. 4"
    tags: [evalenv.real-robot, task.pick-and-place, collectionmethod.teleoperation, collectionmethod.synthetic-generation, datasource.robot-demonstrations, datasource.synthetic-data, dataquality.data-scaling, exposure.seen, evalcoverage.single-task-evaluation, robust.visual-shift, metric.success-rate, metric.throughput, metric.sample-count]
  - label: "Reference ablation · eight held-out tasks · no video, global samples, timestamps or learned windows"
    source: "§4.4, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-task, metric.success-rate]
  - label: "Reference attention · five episodes per held-out task and method"
    source: "Appendix D, Eq. 1 and Appendix Fig. 2"
    tags: [methodrole.ablation, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-task, goal.interpretability]
figures:
  - image: /paper/p/2612.39232/images/dig.png
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.39232v1#page=4"
    alt:
      en: "A person and a robot grasp a shovel at different times. A predicted reference position moves the video window for the next action chunk."
      ko: "사람과 로봇이 서로 다른 시점에 삽을 잡는다. 예측한 reference 위치가 다음 action chunk에 쓸 영상 구간을 정한다."
    caption:
      en: "Follow the grasp markers in (a) to the dashed arrow in (b). Training aligns the grasps, then the model learns where to look next in the human video."
      ko: "(a)의 두 grasp 표시와 (b)의 파란 점선 화살표를 따라가 보자. 학습 데이터를 만들 때 두 시연의 grasp를 맞추고, 모델은 다음에 볼 사람 시연의 위치를 배운다."
  - image: /paper/p/2612.39232/images/hit-bench.png
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.39232v1#page=6"
    alt:
      en: "Top and side views of a Franka arm next to six green training tasks and eight red held-out tasks."
      ko: "상단과 측면 카메라를 둔 Franka arm 옆에 학습에 포함한 6개 과제와 제외한 8개 과제가 보인다."
    caption:
      en: "Compare the green shovel task with the red push task. The bottom-right label repeats Wipe plate, which §4.1 and both results tables identify as wiping a tray."
      ko: "초록색의 삽 옮기기와 빨간색의 밀기를 비교하자. 오른쪽 아래에는 Wipe plate가 중복 표기됐으나 §4.1과 두 결과표는 이 과제를 쟁반 닦기로 구분한다."
  - image: /paper/p/2612.39232/images/reference.png
    locator: "Appendix Fig. 2"
    source: "https://arxiv.org/pdf/2612.39232v1#page=14"
    alt:
      en: "Three bars show attention to reference tokens. A diagram links the human and robot grasps across two timelines."
      ko: "세 막대는 reference token에 할당한 attention을 나타낸다. 오른쪽은 사람과 로봇의 서로 다른 시간축에서 grasp를 연결한다."
    caption:
      en: "The diagonal arrows in (b) connect matching events at different times. The bars in (a) measure the share of attention going to the video, separate from task success."
      ko: "(b)의 사선은 시점이 달라도 같은 사건인 장면끼리 잇는다. (a)의 막대가 나타내는 값은 시연에 쓴 attention 비중이다. 과제 성공 여부는 별도로 측정한다."
---

## At a Glance

- **Problem.** The human may already be carrying the shovel while the robot is still reaching for it. Matching frame numbers can put the wrong action in view.
- **Contribution.** Dynamic In-Context Grounding (DIG) uses one human video and a task description to guide a robot with fixed weights at test time.
- **Novelty.** Training aligns the two grasps and teaches the policy to predict which of four video samples will match the robot after its next action chunk.
- **Evidence.** On eight held-out tasks, a physical Franka achieved 65.6% success with DIG and 35.0% with adapted T-OSVI, over 160 trials per method.
- **Limitation.** The alignment assumes one grasp phase. Repeated grasping and recovery after a drop remain open questions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When has the robot caught up to the person?

A hand picks up a purple shovel and puts it in a basket. In the paired robot sequence, the gripper reaches the handle later. Even the delay changes over the course of the movement. In the authors’ illustration the robot grasps later and finishes earlier. A constant offset would fix one event and misalign the other. [Appendix Fig. 2b](https://arxiv.org/pdf/2612.39232v1#page=14)

DIG needs examples in which it knows what a robot should do and where that movement ends in the human video. The authors record human demonstrations with two Orbbec Femto Bolt cameras. HaMeR estimates 21 hand keypoints in 3D. TRELLIS reconstructs a mesh of the object, and FoundationPose tracks its position and orientation. These estimates place the hand and shovel in the same coordinates. [Appendix C and Fig. 1](https://arxiv.org/pdf/2612.39232v1#page=12)

The midpoint between thumb and index fingertips gives a first guess at the grasp center. For each nearby pose of a parallel gripper, count shovel points between the jaws and inside the gripper body. A candidate needs enough points between the jaws and zero collisions with the body. More enclosed points win, with a preference for smaller changes in orientation for similar counts. The approach is smoothed toward this pose. Assuming the shovel stays rigidly in the grasp, multiplying its tracked world pose by the fixed gripper pose in shovel coordinates gives the gripper’s world trajectory. [§3.1, Eqs. 1–2](https://arxiv.org/pdf/2612.39232v1#page=3)

**The distance used to measure progress changes at grasp.** Before the grasp, measure the shortest distance from gripper to shovel, using the mapped gripper for the person too. Once the grasp is established, measure from shovel to basket. Both sequences map to a common reference for this task. The mapping must preserve order, keep the two phases separate and match the reference grasp exactly. Among those mappings, choose the one minimizing summed squared differences in distance. A frame mapped to zero-based reference index i gets progress (i + 1) / N, where N is the reference length. [Eq. 3](https://arxiv.org/pdf/2612.39232v1#page=4)

This alignment survives changes in appearance. The authors move 3D Gaussians for the shovel and robot links using object poses and robot forward kinematics. Rendering again with new cameras, textures or colors preserves the motion and labels. The source collection spans 6,388 videos, 72 objects and 136 tasks. It yields 191,621 rendered pairs for physical deployment and a separate 69,585 pairs through simulator execution and rendering. The task split determines which examples enter training. [Fig. 2 and Eq. 4](https://arxiv.org/pdf/2612.39232v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.39232v1#page=5)

### How four samples teach the next lookup

An action chunk contains h commands starting at robot frame t. For both t and t + h, find the human frame closest in progress. Put these two anchors side by side at a random position in a four-sample window. Fill the remaining positions at random intervals, clip to the video boundaries and perturb the current anchor without changing the order. The position of the second anchor is the training target. Varying the placement and gaps prevents a constant slot or stride from reliably giving the answer. [§3.2, Eq. 5](https://arxiv.org/pdf/2612.39232v1#page=5)

For example, suppose the four samples come from frames 12, 18, 25 and 35. If the gripper starts to close at the stage shown in frame 18 and holds the shovel by the stage in frame 25, the target is slot 2, counting from zero. These frame numbers illustrate the rule. The paper gives no frame log for an individual rollout.

| Training step | What the policy learns |
| --- | --- |
| Encode the inputs | A frozen visual tokenizer encodes the window and two robot camera views with a target budget of 112 × 112 pixels per image. A 32-layer Emu3 backbone initialized from UniVLA reads those tokens, a discretized eight-dimensional robot state and an instruction omitted half the time in training. |
| Predict visual tokens and the index | Copy the current image tokens into the future slots. The targets are the actual future observation tokens followed by the window index. Weighted token cross-entropy gives visual tokens weight 1 and the index weight 3. |
| Predict the commands | Concatenate hidden states from layers 11, 22 and 32 and project them linearly. A 16-layer diffusion transformer attends to current and future visual features, instruction features and a projected state token. Given (1 − τ)ε + τA for Gaussian noise ε and a demonstrated chunk A, it predicts the clean h × 8 array A. |

The action loss averages squared error over all 8h entries. The backbone and action expert jointly minimize the token loss plus five times the action loss for 600,000 AdamW steps at batch size 16. The paper leaves the numerical horizon h, command units and control frequency unspecified. [Eqs. 6–8](https://arxiv.org/pdf/2612.39232v1#page=5) · [Appendix E.1](https://arxiv.org/pdf/2612.39232v1#page=13)

### What happens after the gripper closes?

At test time DIG starts with four evenly spaced samples near the beginning of the video. Each call produces an index and generates actions from Gaussian noise using the fused features. The robot can act without decoding future images. In the illustrative window above, predicting slot 2 points back to frame 25 of the original video. **After executing the chunk, DIG recenters the next window around that frame and adjusts for the video boundaries.** The next call reads fresh robot images and state alongside the updated window. [§3.2](https://arxiv.org/pdf/2612.39232v1#page=5)

If the jaws close on empty space, the new images can show the miss. The predicted index alone cannot confirm a grasp. The paper gives no separate retry rule, timeout or threshold for judging final placement. For the actual shovel-to-basket task, called Pick shovel in Table 2, the physical robot succeeded in 18 of 20 DIG trials versus 16 of 20 with adapted T-OSVI, a ten-point gain. The table leaves the two DIG failures unexplained. [§4.1](https://arxiv.org/pdf/2612.39232v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7)

## Evidence

### Which tasks were new?

The shovel task is one of six evaluation tasks drawn from the 128 training tasks. HIT-Bench excludes all data for eight other tasks from training. Only pushing a plastic starfish with a rack introduces an unseen action category. Three tasks involve new object instances. Four, including pouring from a gray bowl onto a plate, combine familiar actions and objects in new ways. [Appendix E.2, Table 2](https://arxiv.org/pdf/2612.39232v1#page=14)

{% assign setup = page.figures[1] %}
{% include paper-figure.html figure=setup lang="en" %}

The authors match task definitions and object identities across settings. Each method gets 20 trials per task per setting. All use generated data for training or fine-tuning. The strongest baseline across the four task averages, T-OSVI†, retains the original video sampling strategy and replaces its visual and action prediction modules. The other baselines are OpenVLA, OpenVLA-OFT and UniVLA. The counts below are my reconstruction from the individual success rates. [§4.1](https://arxiv.org/pdf/2612.39232v1#page=6)

| HIT-Bench setting | T-OSVI† | DIG | Gain in percentage points |
| --- | ---: | ---: | ---: |
| Real Franka Emika · top and side cameras · seen [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7) | 75/120 (62.5%) | 95/120 (79.2%) | 16.7 |
| Real Franka Emika · held out [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7) | 56/160 (35.0%) | 105/160 (65.6%) | 30.6 |
| robosuite · seen [Table 1](https://arxiv.org/pdf/2612.39232v1#page=6) | 83/120 (69.2%) | 100/120 (83.3%) | 14.1 |
| robosuite · held out [Table 1](https://arxiv.org/pdf/2612.39232v1#page=6) | 72/160 (45.0%) | 106/160 (66.3%) | 21.3 |

These differences use the displayed percentages. On the physical Push task, DIG recorded 10/20 successes and every baseline recorded zero. In simulated bowl-to-plate pouring, T-OSVI† led DIG by 14/20 to 11/20. The rankings change even within the held-out split.

### Does any four-frame window help?

[Table 3 and §4.4](https://arxiv.org/pdf/2612.39232v1#page=8) compare selection rules. The DIG row matches Table 1 on every task. This section gives no separate hardware result or trial count, so the rates below stay separate from the physical comparison.

| Reference available to the policy | Push | Pour onto plate | Eight-task mean |
| --- | ---: | ---: | ---: |
| No video | 0% | 40% | 34.4% |
| One random sample per quarter during training | 0% | 80% | 41.2% |
| Four consecutive frames starting at the robot frame number | 0% | 5% | 28.7% |
| DIG with a learned local window | 55% | 55% | 66.3% |

The timestamp rule trails even the policy without video by 5.7 points overall. All three video conditions use four temporal samples. The timestamp variant also removes progress alignment and the loss for predicting the next reference index. The 37.6-point gap therefore measures the combined change. Global sampling beats DIG by 25 points on pouring. Only DIG succeeds on Push.

{% assign attention = page.figures[2] %}
{% include paper-figure.html figure=attention lang="en" %}

In a separate analysis of five episodes per held-out task per model, the authors measure final-layer attention from observation positions to video tokens. Averaging first within episodes and then equally across episodes gives 32.61% for timestamps, 37.91% for global sampling and 54.69% for DIG. More attention still leaves open whether the model selected the right stage. [Appendix D](https://arxiv.org/pdf/2612.39232v1#page=13)

### How much time does generation save?

On shovel placement, two A800 GPUs with four processes each averaged 3.7 seconds per demonstration versus 50.3 for SpaceMouse teleoperation. At 200 examples the generated data yielded 45% success versus 95% for teleoperation. Scaling generation to 1,500 raised success to 90%. The visual robustness test also compares 1,500 generated with 200 manual examples, so sample count changes alongside appearance diversity. [Fig. 4](https://arxiv.org/pdf/2612.39232v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.39232v1#page=8)

## Further Analysis

I would log the selected frame beside the next camera image to catch cases where the video has advanced to carrying the shovel while the gripper is still empty.

**Limitation (authors).** The tested tasks mainly have a single grasp phase, leaving repeated grasps outside the evaluation. [Appendix B](https://arxiv.org/pdf/2612.39232v1#page=12)

**Proposed check.** With one frozen DIG policy and identical shovel placements, insert a pause before the human grasp and compare learned versus timestamp selection on premature transitions to carrying and final placement success.

### Related Papers

- [H2RB trains separate action decoders on unpaired human and robot demonstrations](/paper/p/2611.04391/). DIG constructs explicit frame correspondences.
- [Contact Trajectory Prompting caches a demonstration and queries it with live fingertip measurements](/paper/p/2610.18848/). DIG updates which video frames the policy sees.
- [PIVOT scores simulated outcomes against a reference before selecting an action](/paper/p/2612.36440/). DIG predicts the reference position while generating the chunk.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 사람이 이미 삽을 옮길 때 로봇은 손잡이에 다가가는 중일 수 있다. 같은 번호의 frame을 보여 주면 로봇은 아직 시작할 수 없는 동작을 보게 된다.
- **기여.** Dynamic In-Context Grounding(DIG)은 평가 때 가중치를 고정한 채 사람 시연 영상 한 편과 과제 설명으로 로봇을 제어한다.
- **Novelty.** 사람과 로봇이 물체를 잡는 시점을 맞춘 뒤, 다음 action chunk를 마친 로봇이 영상 속 네 장면 중 어디에 해당할지 예측하도록 학습한다.
- **검증.** 학습에서 제외한 8개 과제를 방법마다 160회씩 실물 Franka로 평가했다. 성공률은 DIG 65.6%, 수정한 T-OSVI 35.0%였다.
- **한계.** 한 번 잡는 동작을 기준으로 두 시연을 정렬한다. 여러 번 잡는 과제나 물체를 떨어뜨린 뒤 복구하는 경우는 검증이 남아 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 로봇이 사람을 따라잡은 시점은 어떻게 알까?

사람은 보라색 삽을 집어 바구니에 넣는다. 짝을 이룬 로봇 영상에서는 gripper가 손잡이를 잡는 시점이 더 늦다. 그런데 두 동작의 시간 차이는 도중에 바뀐다. 저자들이 그린 예에서 로봇은 더 늦게 잡고도 더 일찍 마친다. 영상 전체를 일정한 시간만큼 밀어서 잡는 시점을 맞추면 삽을 내려놓는 시점은 어긋난다. [부록 Fig. 2b](https://arxiv.org/pdf/2612.39232v1#page=14)

DIG를 학습시키려면 로봇이 할 동작과 그 동작이 끝나는 순간에 해당하는 사람 영상의 장면을 함께 알아야 한다. 저자들은 두 대의 Orbbec Femto Bolt로 사람 시연을 촬영했다. HaMeR로 손의 3D keypoint 21개를 구한다. TRELLIS로 물체의 mesh를 복원하고 FoundationPose로 물체의 위치와 방향을 추적한다. 이렇게 손과 삽의 움직임을 같은 좌표계에 놓을 수 있다. [부록 C와 Fig. 1](https://arxiv.org/pdf/2612.39232v1#page=12)

엄지와 검지 끝의 중점을 처음 잡을 위치로 둔다. 주변에 여러 parallel gripper 자세를 놓고 두 손가락 사이에 들어온 삽의 점과 gripper 몸체 안으로 침범한 점을 각각 센다. 손가락 사이의 점이 기준보다 많고 몸체와 충돌한 점이 하나도 없는 후보를 남긴다. 삽의 점을 더 많이 감싼 후보를 선호하고, 개수가 비슷하면 처음 방향에서 덜 돌아간 자세를 택한다. 이 자세로 부드럽게 접근하도록 경로를 다듬는다. 잡은 뒤에는 삽이 미끄러지지 않는다고 가정한다. 그러면 추적한 삽의 world pose에 삽 좌표계에서 고정된 gripper pose를 곱해 gripper가 따라갈 궤적을 얻는다. [§3.1, 식 1–2](https://arxiv.org/pdf/2612.39232v1#page=3)

**삽을 잡는 순간부터 진행도를 재는 거리가 바뀐다.** 잡기 전에는 gripper와 삽 사이의 최단거리를 잰다. 사람 손에도 앞에서 구한 gripper 형상을 적용한다. 잡은 뒤에는 삽과 바구니 사이의 거리를 잰다. 사람과 로봇의 두 시연을 각각 이 과제의 공통 기준 영상에 맞춘다. 순서를 거스르거나 잡기 전후를 섞어서는 안 되고, 잡는 순간은 기준 영상의 grasp frame에 정확히 대응해야 한다. 이 조건을 만족하는 대응 중 거리 차이의 제곱합이 가장 작은 것을 택한다. 길이가 N인 기준 영상에서 0부터 센 i번 frame에 대응하면 진행도는 (i + 1) / N이다. [식 3](https://arxiv.org/pdf/2612.39232v1#page=4)

이제 시각 조건을 바꿔도 같은 정답을 쓸 수 있다. 저자들은 물체 pose와 로봇의 forward kinematics에 따라 삽과 로봇 각 link를 구성하는 3D Gaussian을 움직인다. 카메라 위치, 표면 무늬, 색을 바꿔 다시 렌더링해도 궤적과 진행도는 그대로다. 물체 72개와 과제 136개를 담은 사람 영상 6,388편에서 실물 배포용으로 렌더링한 191,621쌍을 만들었다. 별도로 시뮬레이터에서 실행하고 렌더링해 69,585쌍을 얻었다. 이 중 학습에 포함할 데이터는 과제별로 나눈다. [Fig. 2와 식 4](https://arxiv.org/pdf/2612.39232v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.39232v1#page=5)

### 네 장면으로 다음에 볼 위치를 가르치는 법

Action chunk는 로봇의 t번째 frame에서 시작하는 명령 h개를 한 묶음으로 예측한 것이다. 시작 상태 t와 명령을 다 수행한 직후의 상태 t + h 각각에 대해 진행도가 가장 가까운 사람 영상의 frame을 찾는다. 이렇게 찾은 두 장면을 기준점으로 잡고, 네 장면을 담을 window 안에서 임의의 위치에 연달아 넣는다. 앞뒤 빈칸은 무작위 시간 간격으로 채우되 영상 경계를 벗어나면 끝에 맞춘다. 순서를 유지하면서 현재 상태에 해당하는 장면도 조금씩 옮긴다. **두 번째 기준점이 들어간 칸이 예측할 정답이다.** 두 장면의 위치와 주변 간격을 바꿔야 항상 같은 칸을 고르거나 일정한 시간만 더하는 식으로 답을 맞히기 어렵다. [§3.2, 식 5](https://arxiv.org/pdf/2612.39232v1#page=5)

예를 들어 원본의 12, 18, 25, 35번 frame을 골랐다고 하자. 18번 장면에 해당하는 단계에서 gripper를 닫기 시작했고 25번 장면에 해당하는 단계까지 가면 삽을 잡고 있다. 이때 정답은 0부터 센 2번 칸이다. 번호는 원리를 설명하기 위한 예시다. 논문에는 개별 실행에서 실제로 선택한 frame 기록이 없다.

| 학습 단계 | Policy가 입력받고 예측하는 값 |
| --- | --- |
| 입력 구성 | 가중치를 고정한 visual tokenizer가 시연 구간과 두 방향에서 촬영한 로봇 카메라 영상을 처리한다. 이미지당 목표 픽셀 수는 112 × 112다. UniVLA에서 초기화한 32층 Emu3 backbone이 영상 token과 이산화한 8차원 로봇 상태, 지시문을 읽는다. 학습 때 지시문은 50% 확률로 생략한다. |
| 미래 장면과 index 예측 | 미래 장면을 예측할 자리에 현재 영상의 token을 복사해 넣는다. 정답으로 실제 미래 관측의 token을 주고, 그 뒤에는 window 안의 정답 칸 번호를 준다. Token cross-entropy에서 영상 token의 가중치는 1, 칸 번호의 가중치는 3이다. |
| 명령 예측 | 11·22·32층의 hidden state를 이어 붙여 선형 변환한다. 16층 diffusion transformer가 현재와 미래 장면의 시각 특징, 지시문 특징과 변환한 상태 token을 참조한다. Gaussian noise ε와 시연 명령 묶음 A를 섞은 (1 − τ)ε + τA를 받아 잡음이 없는 h × 8 크기의 A를 예측한다. |

Action loss는 전체 8h개 원소에서 제곱 오차를 평균한 값이다. Token loss에 action loss의 5배를 더해 backbone과 action expert를 함께 학습한다. AdamW로 batch size 16에서 60만 번 업데이트했다. 원문에는 실제 h 값과 명령의 물리 단위, 제어 주파수가 명시되지 않았다. [식 6–8](https://arxiv.org/pdf/2612.39232v1#page=5) · [부록 E.1](https://arxiv.org/pdf/2612.39232v1#page=13)

### Gripper를 닫은 뒤 어느 장면을 다시 볼까?

평가를 시작할 때는 영상 앞부분에서 일정한 간격으로 네 장면을 뽑는다. Policy를 호출할 때마다 칸 번호를 예측하고, 앞서 합친 특징을 조건으로 Gaussian noise에서 명령을 생성한다. 미래 장면을 실제 이미지로 복원하는 과정은 생략한다. 앞의 예에서 2번 칸을 예측했다면 원본 영상의 25번 frame을 가리킨다. **명령 묶음을 실행한 뒤 이 frame을 중심으로 다음 구간을 잡고 영상 양 끝에서 범위를 조정한다.** 다음 호출에서는 새로 관측한 로봇 영상과 상태를 갱신한 시연 구간과 함께 읽는다. [§3.2](https://arxiv.org/pdf/2612.39232v1#page=5)

만약 삽을 잡지 못하고 gripper만 닫혔다면 새 영상에서 그 차이가 보일 수 있다. 예측한 칸 번호만으로는 잡았는지 확인할 수 없다. 저자들은 별도의 재시도 규칙이나 시간 제한, 바구니 안에 넣었다고 판정하는 수치 기준을 공개하지 않았다. Table 2에 Pick shovel로 표시된 이 과제에서 실물 로봇은 DIG로 20회 중 18회, 수정한 T-OSVI로 20회 중 16회 성공했다. 차이는 10%p다. DIG가 실패한 두 번의 원인은 표에서 알 수 없다. [§4.1](https://arxiv.org/pdf/2612.39232v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7)

## 검증 결과

### 어떤 점이 새로운 과제였나?

삽을 넣는 과제는 학습 과제 128개 가운데 평가에도 쓴 6개에 속한다. HIT-Bench는 이와 별개로 8개 과제의 데이터를 학습에서 모두 뺐다. 이 중 동작의 종류 자체가 새로운 것은 플라스틱 도구로 불가사리를 미는 과제 하나다. 3개는 익숙한 동작을 처음 보는 물체에 적용한다. 회색 그릇에서 접시로 소스를 붓는 과제를 포함한 4개는 각각 익숙한 동작과 물체를 새롭게 조합했다. [부록 E.2, Table 2](https://arxiv.org/pdf/2612.39232v1#page=14)

{% assign setup = page.figures[1] %}
{% include paper-figure.html figure=setup lang="ko" %}

저자들은 두 환경에서 과제 정의와 대상 물체를 맞췄다. 환경마다 각 방법을 과제당 20회 평가했고, 모든 모델은 생성한 데이터로 학습하거나 fine-tuning했다. 네 가지 집계에서 비교군 중 성공률이 가장 높았던 T-OSVI†는 원래 시연 영상에서 장면을 뽑는 방식을 유지하고 시각 처리와 행동 예측 모듈을 교체한 버전이다. 다른 비교군은 OpenVLA, OpenVLA-OFT, UniVLA다. 아래 성공 횟수는 필자가 과제별 성공률에서 환산했다. [§4.1](https://arxiv.org/pdf/2612.39232v1#page=6)

| HIT-Bench 실험 조건 | T-OSVI† | DIG | 차이 |
| --- | ---: | ---: | ---: |
| 실물 Franka Emika · 상단과 측면 카메라 · 학습 과제 [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7) | 75/120 (62.5%) | 95/120 (79.2%) | 16.7%p |
| 실물 Franka Emika · 미학습 과제 [Table 2](https://arxiv.org/pdf/2612.39232v1#page=7) | 56/160 (35.0%) | 105/160 (65.6%) | 30.6%p |
| robosuite · 학습 과제 [Table 1](https://arxiv.org/pdf/2612.39232v1#page=6) | 83/120 (69.2%) | 100/120 (83.3%) | 14.1%p |
| robosuite · 미학습 과제 [Table 1](https://arxiv.org/pdf/2612.39232v1#page=6) | 72/160 (45.0%) | 106/160 (66.3%) | 21.3%p |

차이는 표에 표시된 성공률 기준이다. 실물 불가사리 밀기는 DIG가 20회 중 10회 성공했고 다른 방법은 모두 0회였다. 시뮬레이션에서 그릇의 소스를 접시에 붓는 과제는 T-OSVI†가 20회 중 14회, DIG가 11회 성공했다. 같은 미학습 과제 안에서도 순위가 바뀐다.

### 네 장면을 보여 주면 항상 도움이 될까?

[Table 3과 §4.4](https://arxiv.org/pdf/2612.39232v1#page=8)는 시연에서 장면을 고르는 방식을 비교한다. DIG 행은 시뮬레이션 결과인 Table 1과 모든 과제에서 일치한다. 이 절은 별도 실물 결과나 평가 횟수를 명시하지 않아 앞의 실물 비교와 구분했다.

| Policy에 제공한 시연 | 불가사리 밀기 | 접시에 붓기 | 8개 과제 평균 |
| --- | ---: | ---: | ---: |
| 영상 없음 | 0% | 40% | 34.4% |
| 학습 때 영상 전체를 4등분해 구간마다 무작위로 한 장 | 0% | 80% | 41.2% |
| 로봇의 현재 frame 번호부터 연속 네 장 | 0% | 5% | 28.7% |
| DIG가 예측한 위치에 맞춰 고른 네 장 | 55% | 55% | 66.3% |

시간 기준으로 고른 경우에는 영상을 빼고 실행했을 때보다 평균이 5.7%p 낮다. 영상을 쓰는 세 조건 모두 네 장면씩 본다. 시간 기준 방식은 진행도 정렬과 다음에 볼 칸을 예측하는 학습 목표도 함께 뺐다. 따라서 DIG와의 37.6%p 차이는 여러 변경을 합친 효과다. 접시에 붓기는 영상 전체에서 뽑는 방식이 DIG보다 25%p 높았고, 불가사리 밀기에서는 DIG만 성공했다.

{% assign attention = page.figures[2] %}
{% include paper-figure.html figure=attention lang="ko" %}

별도 분석에서는 모델마다 미학습 과제당 5개 episode를 실행해 마지막 층에서 관측 위치가 시연 token에 할당한 attention 비중을 쟀다. 각 episode 안에서 먼저 평균을 구한 뒤 episode마다 같은 비중을 줬다. 시간 기준 32.61%, 영상 전체에서 뽑는 방식 37.91%, DIG 54.69%였다. 시연에 attention을 더 많이 썼다는 사실만으로 올바른 단계를 골랐는지 알 수는 없다. [부록 D](https://arxiv.org/pdf/2612.39232v1#page=13)

### 시연을 생성하면 얼마나 절약할까?

삽 옮기기에서 A800 GPU 두 대로 각각 네 프로세스를 돌리면 시연 한 건에 평균 3.7초, SpaceMouse로 직접 원격 조작하면 50.3초가 걸렸다. 200건씩 학습했을 때 성공률은 생성 데이터 45%, 원격 조작 데이터 95%였다. 생성 데이터를 1,500건으로 늘리면 90%까지 올랐다. 시각 조건을 바꾼 강건성 실험도 생성 1,500건과 원격 조작 200건을 비교해 장면의 다양성과 데이터 수가 함께 달라진다. [Fig. 4](https://arxiv.org/pdf/2612.39232v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.39232v1#page=8)

## 추가 분석

필자라면 선택한 사람 영상의 장면과 다음 로봇 관측을 나란히 기록해, gripper는 비어 있는데 시연만 삽을 옮기는 단계로 넘어간 경우를 찾겠다.

**한계(저자).** 주로 한 번 잡는 과제를 평가했고 여러 번 다시 잡는 상황은 실험 범위에서 빠졌다. [부록 B](https://arxiv.org/pdf/2612.39232v1#page=12)

**확인 제안.** DIG의 가중치와 삽의 시작 위치를 고정하고 사람이 잡기 직전에 영상에 잠시 멈추는 구간을 넣어, 학습한 방식과 시간 기준 방식에서 너무 일찍 운반 단계로 넘어간 횟수와 최종 배치 성공률을 비교한다.

### 관련 논문

- [H2RB는 짝짓지 않은 사람과 로봇의 시연으로 별도 action decoder를 학습한다](/paper/p/2611.04391/). DIG는 두 영상의 frame 사이에 명시적인 대응을 만든다.
- [Contact Trajectory Prompting은 시연을 한 번 저장한 뒤 실시간 fingertip 신호로 조회한다](/paper/p/2610.18848/). DIG는 policy에 보여 줄 영상 구간을 갱신한다.
- [PIVOT은 시뮬레이션 결과를 기준 시연과 대조해 행동을 고른다](/paper/p/2612.36440/). DIG는 명령을 생성하면서 기준 영상에서의 위치를 예측한다.
