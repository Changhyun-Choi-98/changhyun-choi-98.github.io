---
layout: paper-brief
nav_exclude: true
section: paper
title: "Human-to-Robot Transfer via Bridging Representation and Action Space in VLAs"
description: "How does H2RB teach OpenArm to open an air fryer from human video? A 62.7 progress score includes nine completions in 30 opening and closing trials."
paper_id: arxiv:2611.04391
permalink: /paper/p/2611.04391/
comment_id: paper-2611.04391
date: 2026-12-19
published_on: 2026-11-03
language: en
comments: true
authors: [Junhyeong Park, Wook Jung, Taeyoung Kim, Huiwon Jang, Jinwoo Shin]
affiliations: [KAIST, RLWRLD]
venue: "CoRL 2026 Workshop on Scaling H2R · Oral"
paper_version: v1
paper_url: https://arxiv.org/abs/2611.04391v1
aliases: [H2RB, Human-to-Robot Bridge]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2611.04391v1
  - label: Project and rollouts
    url: https://junhyeong-park.me/h2rb/
  - label: Code
    url: https://github.com/jun-brro/h2rb-code
summary: "OpenArm learned to open and close an air fryer from human examples alongside robot pick-and-place data. H2RB reached the handle in all 30 trials and completed nine, scoring 62.7 out of 100 for progress."
summary_ko: "H2RB는 사람이 에어프라이어를 여닫는 시연과 로봇의 pick-and-place 시연을 함께 학습했다. OpenArm은 30회 모두 손잡이까지 도달했고 그중 9회 동작을 끝까지 완수해 진행 점수 100점 만점에 62.7점을 받았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.representation-learning, contribution.method, artifact.policy, artifact.training-recipe, family.vla, learning.imitation-learning, transfer.cross-embodiment-transfer, goal.generalization, goal.sample-efficiency, release.open-code, release.training-code, release.demo-video, repro.hyperparameters]
featured_tags: [family.vla, transfer.cross-embodiment-transfer, datasource.human-demonstrations, eef.dexterous-hand, metric.task-score]
conditions:
  - label: "OpenArm · unpaired HaWoR human videos and robot wrist-hand trajectories · 15D canonical actions"
    source: "§2.2, Appendix A.1, Appendix B.1, Table 7"
    tags: [datasource.real-world-data, datasource.human-video, datasource.human-demonstrations, datasource.robot-demonstrations, traincoverage.multi-embodiment-training, alignment.unpaired, alignment.cross-embodiment, dataunit.episode, dataunit.trajectory, annotation.action-label, annotation.language-instruction, action.cartesian-pose, action.joint-position, frame.camera-frame, stage.data-collection]
  - label: "Shared temporal VAE · decoupled human and robot decoders · 16 × 64 latent actions"
    source: "Fig. 2a, §2.2, Appendix A.2, Eqs. A.1–A.4, Tables 4–5"
    tags: [methodrole.proposed-method, backbone.transformer, objective.reconstruction, trainstage.co-training, execution.action-chunking, alignment.unpaired, traincoverage.multi-domain-training, split.episode-split, action.cartesian-pose, action.joint-position, stage.training-only]
  - label: "RLDX-1-IMG · OpenArm task fine-tuning · frozen VLM, hand geometry adapter and latent action expert"
    source: "§§2.2–2.3, Appendix A.3, Eqs. A.5–A.7, Tables 4–6"
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vlm, adapt.frozen-backbone, adapt.module-addition, fusion.residual-adapter, backbone.mlp, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, learning.behavior-cloning, trainstage.co-training, trainstage.fine-tuning, traincoverage.multi-task-training, frame.wrist-frame, modality.language, modality.proprioception, execution.action-chunking]
    sensors:
      - [modality.rgb, cameraview.egocentric, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.derived, use.training-target, stage.training-only]
  - label: "OpenArm right arm · Inspire RH56F1 · Box, Ball and Towel pick-and-place · 60 ID and 30 OOD trials"
    source: "Tables 1, 7, 9–12, Fig. 10, Appendix B"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, armcount.single-arm, eef.dexterous-hand, morphology.five-finger, task.pick-and-place, task.grasping, scenario.tabletop, object.deformable-object, object.rigid-object, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-layout, protocol.closed-loop-rollout, action.cartesian-pose, action.joint-position, frame.camera-frame, modality.language, execution.action-chunking, inference.multi-step, inference.sampling, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.derived, use.policy-input, stage.training-and-inference]
  - label: "OpenArm right arm · Inspire RH56F1 · air-fryer opening and closing · 15 trials each"
    source: "Tables 2, 7, 9–11, Fig. 11, Appendices A.3 and B"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, armcount.single-arm, eef.dexterous-hand, morphology.five-finger, task.grasping, object.articulated-object, scenario.tabletop, scenario.multi-stage, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, action.cartesian-pose, action.joint-position, frame.camera-frame, modality.language, execution.action-chunking, inference.multi-step, inference.sampling, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.derived, use.policy-input, stage.training-and-inference]
  - label: "OpenArm · RLDX-1-IMG human-only and source-robot-only baselines"
    source: "Tables 1, 2, 7–8"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, armcount.single-arm, trainstage.fine-tuning, task.pick-and-place, metric.task-score]
  - label: "OpenArm · vanilla co-training, HaWoR and Ego-Pi shared action · matched policy fine-tuning"
    source: "Tables 1, 2, 8 and 11"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, armcount.single-arm, trainstage.co-training, probe.matched-baseline, ablation.data-matched, task.pick-and-place, metric.task-score]
  - label: "OpenArm · physical actions with geometry, tokenizer and cross-domain regularization ablations"
    source: "Table 3a, Table 12, Appendix A.5"
    tags: [methodrole.ablation, evalenv.real-robot, probe.controlled-ablation, fusion.residual-adapter, metric.task-score, task.pick-and-place]
  - label: "OpenArm object transfer · frozen latent policy with robot or human inference decoder"
    source: "Appendix C.3, Table 13"
    tags: [methodrole.ablation, evalenv.real-robot, probe.controlled-ablation, ablation.frozen-policy, task.pick-and-place, metric.task-score]
  - label: "OpenArm air fryer · separately trained robot-supervised speed reference · 100 target demonstrations"
    source: "Table 3b, Appendix C.4"
    tags: [methodrole.baseline, evalenv.real-robot, datasource.robot-demonstrations, collectionmethod.teleoperation, metric.task-score]
  - label: "H2RB + Inst. · instruction renewal before every action-expert block on OpenArm"
    source: "§3.4, Fig. 7, Appendix A.4"
    tags: [methodrole.ablation, evalenv.real-robot, modality.language, fusion.concatenation, fusion.token-injection, metric.task-score]
  - label: "Human-robot heterogeneous training · EgoDex, ALLEX and OpenArm · 14,548 episodes before OpenArm adaptation"
    source: "Appendices D.1–D.3, Tables 14–16, Table 11"
    tags: [methodrole.proposed-method, trainstage.co-training, trainstage.fine-tuning, traincoverage.multi-embodiment-training, datasource.human-demonstrations, datasource.robot-demonstrations, modality.rgb, cameraview.egocentric, execution.action-chunking, evalenv.real-robot, eef.dexterous-hand, metric.task-score, metric.success-rate]
  - label: "RB-Y1 · robot-only or mixed heterogeneous training without geometry · 50 parcels per policy"
    source: "Fig. 5, Appendix D.4"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, eef.dexterous-hand, trainstage.fine-tuning, datasource.robot-demonstrations, metric.success-rate]
  - label: "RB-Y1 · geometry in heterogeneous training · robot-only parcel fine-tuning without tokenizer · 10 objects × 5 trials"
    source: "Figs. 4–5 and 12, Appendix D.4"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, eefmodel.wuji-hand-2, eef.dexterous-hand, morphology.five-finger, datasource.robot-demonstrations, trainstage.fine-tuning, scenario.multi-stage, evalcoverage.single-task-evaluation, object.rigid-object, object.deformable-object, action.cartesian-pose, action.joint-position, frame.robot-base-frame, execution.action-chunking, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.multi-view, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2611.04391/images/two-interfaces.webp
    alt:
      en: "A shared action encoder fans out to two decoders. A separate branch predicts hand geometry from vision-language tokens while the action expert predicts latents."
      ko: "공통 action encoder와 두 decoder, vision-language token으로 손 형상을 예측하는 경로, latent를 예측하는 action expert."
    caption:
      en: "Read left to right in training order. First learn to reconstruct motion from either source. Then freeze that encoder and use its outputs as action targets. Only the training readout pools the visual tokens."
      ko: "왼쪽부터 학습 순서대로 읽는다. 먼저 두 출처의 동작을 복원하는 법을 학습한다. 이어서 encoder를 고정하고 그 출력을 action target으로 쓴다. 시각 token을 평균하는 곳은 학습용 readout뿐이다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2611.04391v1#page=3
  - image: /paper/p/2611.04391/images/transfers.webp
    alt:
      en: "Human examples and successful OpenArm sequences for a box, ball, towel, and an air fryer opening and closing."
      ko: "상자, 공, 수건을 옮기고 에어프라이어를 여닫는 사람의 예시와 OpenArm의 성공 장면."
    caption:
      en: "Follow the last two rows from the handle to the moving drawer. These are selected successes. The training set does not pair the human frame on the left with the robot frames on the right."
      ko: "맨 아래 두 행에서 손잡이로 접근한 뒤 서랍을 움직이는 과정을 본다. 성공 예시를 골라 나란히 보여 준 그림이다. 학습할 때 왼쪽 사람 프레임과 오른쪽 로봇 프레임을 짝짓지는 않는다."
    locator: "Fig. 11 · PDF p. 21"
    source: https://arxiv.org/pdf/2611.04391v1#page=21
  - image: /paper/p/2611.04391/images/placements.webp
    alt:
      en: "OpenArm with an Inspire hand beside the object placement map. Four interior quadrants sit inside an outer red region."
      ko: "Inspire Hand를 장착한 OpenArm과 물체 초기 위치를 뽑은 안쪽 네 구역, 그 주변의 빨간 영역."
    caption:
      en: "For each object the authors sample five starts in each inner quadrant and ten in the outer region. The air-fryer trials vary the opening instead."
      ko: "물체마다 안쪽 네 구역에서 각각 5회, 바깥쪽에서 10회 시작한다. 에어프라이어 실험에서는 처음에 서랍이 열린 정도를 바꾼다."
    locator: "Fig. 10 · PDF p. 19"
    source: https://arxiv.org/pdf/2611.04391v1#page=19
  - image: /paper/p/2611.04391/images/failures.webp
    alt:
      en: "Four failure sequences with red boxes marking missed grasps, misplaced reaches and a pick-and-place motion at an air fryer."
      ko: "Grasp 실패, 위치가 어긋난 접근, 에어프라이어 앞에서의 pick-and-place를 빨간 상자로 표시한 네 가지 실패 장면."
    caption:
      en: "Compare the lower panels. In (c) the hand reaches the box with the wrong grasp pose. In (d) the policy brings a familiar picking motion to a handle that needs pulling."
      ko: "아래 두 칸을 비교한다. (c)에서는 손이 상자에 도달해도 grasp pose가 맞지 않는다. (d)에서는 손잡이를 당겨야 하는데 익숙한 집기 동작이 나온다."
    locator: "Fig. 8 · PDF p. 7"
    source: https://arxiv.org/pdf/2611.04391v1#page=7
---

## At a Glance

- **Problem.** A robot trained to pick up a box may try to lift an air-fryer handle when the task calls for pulling it. Human and robot commands can share coordinates while the policy reads the two hands differently.
- **Contribution.** H2RB adapts a robot-pretrained VLA using unpaired demonstrations. Humans supply the opening and closing motions. The robot demonstrations for this experiment cover pick-and-place.
- **Novelty.** Current wrist and fingertip geometry supervises the visual representation. A separate temporal encoder maps future actions into a shared space, with two decoders preserving how each source moves.
- **Evidence.** On OpenArm, weighted object-transfer score rose from 8.0 with vanilla co-training to 51.8. On opening and closing it rose from 0.0 to 62.7. The shared wrist–hand baseline scored 27.2 and 0.0.
- **Limitation.** OpenArm earns partial credit. Full completion reached 11 of 90 object trials and 9 of 30 skill trials. Each condition used one trained policy.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What does the robot know about this handle?

In the fourth row of Figure 11, a hand reaches toward the front of an air fryer, closes around the handle and pulls the drawer outward. Look at what the policy could have learned from a robot doing that particular motion. In this experiment there are **zero robot demonstrations of opening or closing** in task-specific training. The robot side supplies 100 pick-and-place episodes each for a box, a ball and a towel. The human side supplies 50 openings and 50 closings. The two groups were recorded in the same environment without matching individual frames or trajectories. All policies start with robot experience in RLDX-1-IMG. Even “human-only” describes the adaptation set. [§3.1](https://arxiv.org/pdf/2611.04391v1#page=4) · [Training split, Table 7](https://arxiv.org/pdf/2611.04391v1#page=17)

The authors use the right arm of a bimanual OpenArm with an Inspire RH56F1 hand. A head-mounted ZED 2i supplies the right RGB image at 1280 × 720. At a policy call the robot supplies one current frame, an instruction and 15 state values. Forward kinematics places the wrist in a fixed camera frame. The state includes three wrist coordinates, six numbers representing rotation and six hand joint angles. The policy receives no tactile measurements. [Hardware and observations, Appendix B](https://arxiv.org/pdf/2611.04391v1#page=17)

{% assign actions = page.figures[1] %}
{% include paper-figure.html figure=actions lang="en" %}

### The same demonstration answers two questions

Take a human frame just before the fingers close. HaWoR reconstructs the wrist and hand motion. Preprocessing converts the wrist to the robot convention and retargets the hand articulation. Now the frame can teach where the fingers are **now**, and the sequence after it can teach what commands should **follow**. Robot recordings supply the equivalent quantities through observed configurations and recorded commands. [§2.2](https://arxiv.org/pdf/2611.04391v1#page=2) · [Table 4](https://arxiv.org/pdf/2611.04391v1#page=13)

| Quantity for one hand | Shape | Role |
| --- | --- | --- |
| Current geometry | 24 | Wrist position and rotation (3 + 6) plus five fingertip positions relative to the wrist (5 × 3). A readout learns this during training. |
| Physical action chunk | 16 × 15 | Each command contains a wrist pose and six hand coordinates. At 20 Hz the chunk covers 0.8 s of commands. |
| Latent target | 16 × 64 | One vector per command, computed by the frozen action encoder. The action expert predicts motion in this space. |

The 15 fingertip coordinates inside the **geometry** target are five 3D points. The **action** has 15 values for the entire wrist and hand together. A finger can stay near the handle in the wrist frame while the wrist moves away from the air fryer. Keeping both pieces makes that pull distinguishable from simply closing the hand.

### First learn a vocabulary of motions

For each action coordinate, take the minimum and maximum across both training sources, map the interval to [−1, 1] and clip. The policy state has its own bounds, using the lower of the source first percentiles and the higher of their 99th percentiles. A window near the end of an episode repeats its final action to fill 16 positions. The repeated positions still count in reconstruction. [Appendices A.1–A.2](https://arxiv.org/pdf/2611.04391v1#page=13) · [Public data contract](https://github.com/jun-brro/h2rb-code/blob/main/docs/data_contract.md)

A shared encoder projects each action to width 256, adds sinusoidal time positions and applies four bidirectional Transformer blocks with four heads each. It sees only the actions. A projection yields 64 posterior means per time step, and a second head predicts log variance clipped to [−8, 8]. Training samples a latent using these two quantities. The source of the example chooses which decoder reconstructs the commands. The human branch begins as a copy of the randomly initialized robot branch. Each has its own four temporal blocks and its own output layer, so they can learn different timing throughout the sequence. [Architecture and Eq. 2.1](https://arxiv.org/pdf/2611.04391v1#page=3) · [Appendix A.2](https://arxiv.org/pdf/2611.04391v1#page=14)

The tokenizer minimizes `Lrec + 10⁻⁶ LKL + 0.03 (Lcent + Lvar + 0.004 Lcov)`. Reconstruction averages absolute error across commands. KL sums over the 64 latent coordinates and averages over examples and time. To compute the centroid term, collect the fifth latent vector of every human window in a batch and average them. Do the same for robot windows and penalize the squared distance between the means. Repeat for all 16 positions, requiring at least two examples per source at each valid position. Position five can be a reach in one example and a pull in another. This is a distribution constraint with no claim of phase correspondence.

The variance term penalizes a within-source standard deviation below 1.75 and the covariance term penalizes off-diagonal correlations through squared covariances. Together they discourage matching two clouds by collapsing them onto a point. The authors train separate tokenizers for object and skill transfer for 100,000 updates each, with batches of 512 sampled in proportion to window counts.

**Afterward, they freeze both decoders and the encoder and cache the posterior means as policy targets.** This leaves the policy with a stable target for each window. [Eqs. A.1–A.4](https://arxiv.org/pdf/2611.04391v1#page=14) · [Sampling](https://arxiv.org/pdf/2611.04391v1#page=16)

### Then connect the camera to that motion

The frozen vision-language model turns the frame and instruction into 64 conditioning tokens. A shared residual MLP with a 256-wide SiLU bottleneck adds a correction to each token. Its output projection starts at zero. A training-only linear readout takes the mean of the adapted tokens and predicts the 24 current geometry values. Masked Smooth L1 averages over valid coordinates per example, then over examples with valid labels. The action expert receives **all 64 adapted tokens** and the current state. Pooling occurs only on the auxiliary path. [§2.3](https://arxiv.org/pdf/2611.04391v1#page=3) · [Eq. A.5](https://arxiv.org/pdf/2611.04391v1#page=15)

For a cached target `Z` and standard Gaussian noise `ε`, draw `u` from Beta(1.5, 1) and set `τ = 0.999 (1 − u)`. At `(1 − τ) ε + τ Z` the correct flow velocity is `Z − ε`. The action expert learns that direction by mean squared error over 16 × 64 entries. The combined loss adds 0.2 times the geometry loss. Policy fine-tuning updates the action predictor, adapter and readout while keeping the vision encoder, language model, cognition-token parameters and tokenizer fixed. The 30,000 AdamW updates use batch size 64 and equal domain weights. The separate tokenizer budget comes on top. [Tables 5–6 and Eqs. A.6–A.7](https://arxiv.org/pdf/2611.04391v1#page=15)

### Why the human decoder can drive a robot

At the air fryer, the robot supplies its own observation. Four explicit Euler steps carry Gaussian noise through the learned field to a latent chunk.

**The frozen human decoder produces 16 commands already expressed in robot-compatible wrist and hand coordinates.** Its name identifies the training source. Clipping and reversing the common normalization recovers the physical targets. A second human-to-robot transform would move them out of the agreed frame. Mink inverse kinematics with DAQP starts from observed joints and respects model joint limits for the wrist targets. Six hand commands go directly to the hand. The geometry readout drops out. [Eq. 2.3](https://arxiv.org/pdf/2611.04391v1#page=4) · [Deployment, Appendix A.3](https://arxiv.org/pdf/2611.04391v1#page=16)

Each new policy call reads the latest frame and state. The authors give the 20 Hz rollout rate and 16-command horizon but leave the number executed before that call unspecified. They also give no automatic retry or timeout rule. For scoring, a hand that only reaches the handle earns 0.3, a full grasp 0.6, a half-open drawer 0.8 and completion 1.0. A failure before reaching earns zero. Only the furthest milestone counts. The pictured opening earns 1.0. All scheduled trials remain in the evaluation. [Tables 9–10](https://arxiv.org/pdf/2611.04391v1#page=18) · [Appendix B.4](https://arxiv.org/pdf/2611.04391v1#page=19)

## Evidence

### Reconstructing 62.7 points from 30 attempts

The authors randomized the initial opening and ran 15 Open and 15 Close trials per policy. Table 11 gives cumulative percentages. Converting them back to counts, all 30 reached, 20 grasped, 10 moved at least halfway and nine finished. Subtract adjacent counts to recover mutually exclusive outcomes.

**Ten trials ended after reaching, ten after grasping and one halfway through the motion. Nine went all the way.** Thus `100 × (10 × 0.3 + 10 × 0.6 + 1 × 0.8 + 9 × 1.0) / 30 = 62.7` after rounding. The full success rate is 30.0%. These counts are my reconstruction from the reported thresholds. [Rubric, Table 9](https://arxiv.org/pdf/2611.04391v1#page=18) · [Cumulative outcomes, Table 11](https://arxiv.org/pdf/2611.04391v1#page=20)

The object experiment changes the split. The robot supplies 208 pick-and-place episodes on bottles, cups, dolls and snacks. Humans supply 100 episodes each on boxes, balls and towels. The robot already knows the skill. Now the question is whether it can apply it to these targets. Each object gets 20 starts in the training placement region and ten outside, with orientation randomized. Pooling the 90 trials gives the in-distribution score twice the weight of the shifted score. Each experiment also includes a separate 20-trial source task, Doll for object transfer and Box for skill transfer. [Table 7](https://arxiv.org/pdf/2611.04391v1#page=17) · [Counts and aggregation, Table 10 and Appendix B.4](https://arxiv.org/pdf/2611.04391v1#page=19)

{% assign placement = page.figures[2] %}
{% include paper-figure.html figure=placement lang="en" %}

| Real OpenArm · authors’ tasks | Vanilla co-training | Ego-Pi shared action | H2RB | Source |
| --- | --- | --- | --- | --- |
| Box, ball, towel · 90 trials · score / 100 | 8.0 | 27.2 | 51.8 | [Table 1](https://arxiv.org/pdf/2611.04391v1#page=5) |
| Same objects · outer 30 only · score / 100 | 6.0 | 21.3 | 45.3 | [Table 1](https://arxiv.org/pdf/2611.04391v1#page=5) |
| Air fryer · Open / Close · 15 each · score / 100 | 0.0 / 0.0 | 0.0 / 0.0 | 50.7 / 74.7 | [Table 2](https://arxiv.org/pdf/2611.04391v1#page=5) |
| Full completion · objects, then skills | Counts unreported | 2/90, 0/30 | 11/90, 9/30 | [Table 11](https://arxiv.org/pdf/2611.04391v1#page=20) |

Against Ego-Pi the completion gains are 10.0 percentage points for objects and 30.0 for skills. The familiar Box task still scores 70.5 for Ego-Pi and 81.0 for H2RB. Vanilla co-training keeps separate action interfaces and uses the robot ID at inference. HaWoR shares wrist and fingertip actions and scores 10.7 on objects and zero on skills. Human-only adaptation scores 29.1 and 29.0, so the zero on new skills is specific to the compared co-training baselines. [Tables 1–2](https://arxiv.org/pdf/2611.04391v1#page=5) · [Baseline definitions, Table 8](https://arxiv.org/pdf/2611.04391v1#page=18)

{% assign failures = page.figures[3] %}
{% include paper-figure.html figure=failures lang="en" %}

### Which change gets the drawer moving?

With physical wrist–hand actions fixed, adding geometry supervision takes the object score from 27.2 to 34.7 and the shifted subset from 21.3 to 32.0. Skill score remains zero. Adding the tokenizer without cross-domain regularization raises object and skill scores to 43.3 and 49.7. Enabling the regularizer gives 51.8 and 62.7. The distance between the two latent means divided by pooled per-coordinate spread drops from 3.81 to 1.53. Means can move closer even if individual grasps remain mismatched. [Table 3a](https://arxiv.org/pdf/2611.04391v1#page=7) · [Gap definition](https://arxiv.org/pdf/2611.04391v1#page=16) · [Table 12](https://arxiv.org/pdf/2611.04391v1#page=20)

**Only the object-transfer comparison holds the latent policy fixed and swaps the decoder at inference.** Over 30 trials per object the robot decoder scores 32.7 on average and the human decoder 51.8. The ball accounts for the largest difference, 16.0 → 49.0. The authors keep the human decoder across targets. The speed experiment trains a separate robot-supervised reference from 50 Open and 50 Close robot demonstrations. Over successful trials, consecutive predicted wrist positions at 20 Hz give 2.52 cm/s for that reference and 7.36 cm/s for human transfer, including pauses. Their progress scores are 65.3 and 62.7. Training data and policies differ here, so speed cannot be attributed to the decoder alone. [Decoder swap, Table 13](https://arxiv.org/pdf/2611.04391v1#page=20) · [Speed, Appendix C.4](https://arxiv.org/pdf/2611.04391v1#page=21)

### Additional training, renewed instructions and a second robot

Heterogeneous training (HT) adds 200,000 updates on 14,548 episodes, including EgoDex, OpenArm and ALLEX. The top four language layers and cognition tokens now update too. After the same downstream fine-tuning, object and skill scores reach 57.2 and 81.7, with 19/90 and 17/30 full completions. A separate variant restores instruction features before every action-expert block. It takes the skill score from 62.7 to 83.3 in its own experiment. The paper reports no combined score for the two changes. [Tables 14–16](https://arxiv.org/pdf/2611.04391v1#page=22) · [Table 11](https://arxiv.org/pdf/2611.04391v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2611.04391v1#page=6) · [Appendix A.4](https://arxiv.org/pdf/2611.04391v1#page=16)

| Real RB-Y1 · authors’ parcel task | Downstream training and success rule | Binary outcome |
| --- | --- | --- |
| Two 7-DoF arms, two 20-DoF Wuji Hand 2 hands, head-mounted ZED Mini stereo RGB | Same 726,752 robot frames, 30,000 updates, no latent tokenizer. Deliver the parcel onto the conveyor with its label up. | Robot-only HT 32/50, human–robot HT 36/50, same mixed HT with geometry 39/50. [Fig. 5](https://arxiv.org/pdf/2611.04391v1#page=6) · [Appendix D.4](https://arxiv.org/pdf/2611.04391v1#page=23) |

Both 256 × 256 views and a 58D state support 16-step absolute actions in the robot base frame at a 30 Hz data rate. The test randomizes ten parcels five times each. The clean geometry comparison is 72% → 78%, three extra completions or six percentage points. The [public implementation](https://github.com/jun-brro/h2rb-code) provides the tokenizer and policy training code. The authors exclude their in-house demonstrations, calibration, normalization statistics and trained weights.

## Further Analysis

I would reuse the separation between current hand geometry and future commands, then track the transitions from reaching to grasping and from grasping to moving the drawer. The ten attempts that ended at the handle before a grasp are where I would inspect hand pose first.

**Limitation (my reading).** With one policy per condition and an object-only decoder swap, the results leave open whether the human decoder helps a sustained pull across training runs. [Appendix B.4](https://arxiv.org/pdf/2611.04391v1#page=19) · [Table 13](https://arxiv.org/pdf/2611.04391v1#page=20)

**Proposed check.** At matched initial drawer openings, run both decoders on each of several frozen skill policies and report full completions and wrist speed together, including failed attempts.

### Related Papers

- [ConAct uses predicted contact intensity to change fingertip targets and IK weights](/paper/p/2612.09925/). H2RB uses fingertip positions to supervise features during training and sends hand joint commands directly at execution.
- [Atom-0.5 learns visual dynamics from human video](/paper/p/2612.15177/) and action prediction from labeled robot trajectories. H2RB reconstructs human motions so the human examples themselves can supply action targets.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 상자를 집을 줄 아는 로봇이 에어프라이어 손잡이 앞에서도 당기는 대신 집어 올리려 할 수 있다. 사람과 로봇의 명령을 같은 좌표계로 옮겨도 policy가 양쪽 손을 다르게 해석할 수 있다.
- **기여.** H2RB는 로봇 데이터로 사전학습한 VLA를 서로 짝지어 놓지 않은 시연으로 추가 학습한다. 여닫는 동작은 사람에게서, pick-and-place는 로봇에게서 배운다.
- **Novelty.** 현재 손목과 손끝의 위치 관계로 시각 표현을 학습한다. 별도의 temporal encoder가 미래 동작을 공통 latent로 바꾸고 두 decoder가 출처별 움직임을 복원한다.
- **검증.** OpenArm의 object transfer 진행 점수는 기본 co-training의 8.0에서 51.8로, 여닫기 점수는 0.0에서 62.7로 올랐다. 손목과 손의 물리 좌표를 공유한 baseline은 각각 27.2와 0.0이었다.
- **한계.** OpenArm에서는 부분 점수를 준다. 끝까지 성공한 횟수는 물체 옮기기 90회 중 11회, 여닫기 30회 중 9회다. 각 조건에서 학습한 policy는 한 개씩이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 로봇은 이 손잡이에 관해 무엇을 배웠을까

Figure 11의 네 번째 행에서 손이 에어프라이어 앞으로 다가가 손잡이를 감싼 다음 서랍을 앞으로 당긴다. 이 동작을 로봇 시연에서 얼마나 봤는지부터 확인해 보자. 이 실험의 task별 학습 데이터에서 **로봇이 에어프라이어를 열거나 닫은 시연은 0개**다. 로봇은 상자, 공, 수건을 옮기는 시연을 각각 100개씩 제공했다. 사람은 열기 50개와 닫기 50개를 시연했다. 같은 환경에서 촬영했지만 프레임이나 궤적을 일대일로 대응시키지 않았다. 모든 policy는 이미 로봇 데이터로 학습한 RLDX-1-IMG에서 출발한다. Human-only라는 이름도 이번 추가 학습에 쓴 데이터의 범위를 뜻한다. [§3.1](https://arxiv.org/pdf/2611.04391v1#page=4) · [학습 데이터, Table 7](https://arxiv.org/pdf/2611.04391v1#page=17)

실험에는 양팔 OpenArm의 오른팔과 오른쪽 Inspire RH56F1 손을 쓴다. 머리에 단 ZED 2i의 오른쪽 카메라에서 1280 × 720 RGB 영상 한 장을 받고 지시문과 현재 상태 15개 값을 함께 policy에 준다. Forward kinematics로 손목 pose를 고정된 카메라 좌표계에 표현한다. 상태는 손목 위치 3개, 회전을 나타내는 값 6개, 손 관절각 6개다. 촉각 측정값은 입력에 없다. [장비와 관측, 부록 B](https://arxiv.org/pdf/2611.04391v1#page=17)

{% assign actions = page.figures[1] %}
{% include paper-figure.html figure=actions lang="ko" %}

### 하나의 시연에서 현재 손 모양과 앞으로 할 동작을 나눈다

사람이 손잡이를 쥐기 직전의 프레임을 골라 보자. HaWoR로 손목과 손가락의 움직임을 복원한다. 전처리에서 손목을 로봇 좌표계로 변환하고 손가락 움직임을 로봇 손에 맞게 retargeting한다. 이제 이 프레임에서는 **지금** 손끝이 어디 있는지 배울 수 있고, 여기서 시작하는 시퀀스에서는 **다음에** 어떤 명령을 내릴지 배울 수 있다. 로봇 시연에서는 관측한 손 상태와 기록된 명령이 각각 같은 역할을 한다. [§2.2](https://arxiv.org/pdf/2611.04391v1#page=2) · [Table 4](https://arxiv.org/pdf/2611.04391v1#page=13)

| 한 손 기준 | 크기 | 용도 |
| --- | --- | --- |
| 현재 geometry | 24 | 손목 위치와 회전(3 + 6), 손목 기준 다섯 손끝의 위치(5 × 3)를 합친다. 학습할 때 readout이 맞힐 값이다. |
| 물리적인 action chunk | 16 × 15 | 각 명령은 손목 pose와 손 관절 좌표 6개다. 20 Hz에서 명령 16개는 0.8초 분량이다. |
| Latent target | 16 × 64 | 고정한 action encoder가 명령마다 벡터를 하나씩 만든다. Action expert가 이 공간에서 움직임을 예측한다. |

**Geometry**에서 손끝을 나타내는 값 15개는 3D 점 다섯 개다. **Action**의 15개는 손목과 손 전체에 대한 명령이다. 예를 들어 서랍을 당길 때 손목에서 본 손끝은 거의 그대로인 채 손목만 에어프라이어에서 멀어질 수 있다. 두 정보를 함께 남겨야 제자리에서 손가락만 오므리는 동작과 이 동작을 구분할 수 있다.

### 먼저 동작 시퀀스를 복원하는 법을 학습한다

각 action 좌표마다 두 출처의 학습 데이터에서 최솟값과 최댓값을 구한다. 이 구간을 [−1, 1]로 옮기고 범위 밖의 값은 잘라 낸다. Policy의 상태값에는 별도의 범위를 쓴다. 두 출처 중 더 낮은 1백분위수와 더 높은 99백분위수를 양 끝으로 잡는다. Episode 끝에 걸친 구간은 마지막 명령을 반복해 16칸을 채우며, 반복한 위치도 복원 오차에 포함한다. [부록 A.1–A.2](https://arxiv.org/pdf/2611.04391v1#page=13) · [공개 코드의 데이터 형식](https://github.com/jun-brro/h2rb-code/blob/main/docs/data_contract.md)

공통 encoder는 각 action을 256차원으로 올린 뒤 시간 순서를 나타내는 sinusoidal embedding을 더한다. 이어서 attention head가 네 개인 양방향 Transformer block 네 개를 통과시킨다. Encoder 입력은 동작뿐이다. 각 시점에서 posterior mean 64개를 만들고 별도 head가 예측한 log variance는 [−8, 8]로 제한한다. 두 값으로 latent를 샘플링하고, 시연 출처에 해당하는 decoder로 명령을 복원한다. 무작위 초기화 직후 robot decoder를 복사해 human decoder를 만든다. 이후 두 경로는 각각 독립된 temporal block 네 개와 출력층을 학습하므로 시퀀스 전체에 걸쳐 움직이는 속도와 시점이 달라질 수 있다. [구조와 식 2.1](https://arxiv.org/pdf/2611.04391v1#page=3) · [부록 A.2](https://arxiv.org/pdf/2611.04391v1#page=14)

Tokenizer가 최소화하는 값은 `Lrec + 10⁻⁶ LKL + 0.03 (Lcent + Lvar + 0.004 Lcov)`다. 복원 항은 명령의 절대 오차를 평균한다. KL은 latent 64차원에 대해 합하고 예시와 시간에 대해 평균한다. Centroid 항은 batch 안의 사람 동작 구간마다 다섯 번째 latent를 뽑아 평균한다고 생각하면 쉽다. 로봇 구간도 같은 방식으로 평균을 내고 두 평균 사이의 거리 제곱을 줄인다. 각 출처에 예시가 최소 두 개씩 있는 위치에서 이 계산을 16칸에 걸쳐 반복한다. 다섯 번째 칸에서 누군가는 손을 뻗고 다른 누군가는 이미 당기고 있을 수 있다. 이 항은 같은 동작 단계라는 가정 없이 분포에 제약을 건다.

Variance 항은 각 출처 안에서 표준편차가 1.75보다 작아지면 비용을 주고 covariance 항은 공분산 행렬의 대각선 밖 원소들의 제곱을 줄인다. 두 분포를 일치시키려고 모든 점을 한곳으로 모으는 해를 억제한다. 물체 전이용과 동작 전이용 tokenizer를 따로 두고 각각 10만 번 갱신한다. Batch 크기는 512이고 각 출처의 학습 구간 수에 비례해 표본을 뽑는다.

**이후 encoder와 두 decoder를 고정하고 posterior mean을 미리 계산해 policy의 target으로 저장한다.** 이제 같은 구간을 학습할 때마다 같은 target을 쓴다. [식 A.1–A.4](https://arxiv.org/pdf/2611.04391v1#page=14) · [샘플링 방식](https://arxiv.org/pdf/2611.04391v1#page=16)

### 카메라로 본 장면을 동작과 연결한다

고정된 vision-language model은 영상과 지시문을 conditioning token 64개로 바꾼다. 공통 residual MLP는 폭 256의 SiLU bottleneck을 거쳐 각 token에 보정량을 더한다. 출력 projection을 0으로 초기화해 처음에는 원래 표현을 보존한다. 학습 때만 쓰는 linear readout은 보정된 token을 평균해 현재 손의 geometry 24개 값을 예측한다. Masked Smooth L1은 예시마다 유효한 좌표에 대해 평균하고 다시 label이 있는 예시끼리 평균한다. Action expert에는 **보정된 token 64개 전부**와 현재 상태를 준다. Token을 평균하는 곳은 보조 학습 경로뿐이다. [§2.3](https://arxiv.org/pdf/2611.04391v1#page=3) · [식 A.5](https://arxiv.org/pdf/2611.04391v1#page=15)

저장해 둔 target을 `Z`, 표준 Gaussian noise를 `ε`라 하자. Beta(1.5, 1)에서 `u`를 뽑고 `τ = 0.999 (1 − u)`로 정한다. `(1 − τ) ε + τ Z`에서 따라가야 할 flow의 속도는 `Z − ε`다. Action expert는 16 × 64개 원소의 평균 제곱 오차로 이 방향을 학습한다. 여기에 geometry loss의 0.2배를 더한다. Policy fine-tuning에서는 action 예측부, adapter, readout을 갱신하고 vision encoder, language model, cognition token의 파라미터와 tokenizer를 고정한다. 두 출처에 같은 가중치를 두고 batch 64로 AdamW를 3만 번 갱신한다. 앞에서 tokenizer를 학습한 비용은 별도다. [Tables 5–6과 식 A.6–A.7](https://arxiv.org/pdf/2611.04391v1#page=15)

### Human decoder로 로봇을 움직일 수 있는 이유

에어프라이어 앞에서는 로봇이 직접 장면을 관측한다. Gaussian noise에서 시작해 학습한 속도장을 따라 explicit Euler 방식으로 네 번 적분하면 latent chunk가 나온다.

**고정된 human decoder가 내놓는 16개 명령은 이미 로봇이 쓸 수 있는 손목과 손의 좌표로 표현돼 있다.** 이름은 학습 데이터의 출처를 뜻한다. 정규화 범위 안으로 자른 다음 공통 변환을 역으로 적용하면 물리적인 목표값을 얻는다. 사람에서 로봇으로 좌표 변환을 한 번 더 적용하면 오히려 기준 좌표계에서 벗어난다. Mink의 inverse kinematics는 관측한 관절 상태에서 시작해 DAQP로 관절 제한을 지키며 손목 목표를 팔 명령으로 바꾼다. 손 관절 명령 여섯 개는 그대로 손에 보낸다. Geometry readout은 실행에서 빠진다. [식 2.3](https://arxiv.org/pdf/2611.04391v1#page=4) · [실행, 부록 A.3](https://arxiv.org/pdf/2611.04391v1#page=16)

다음 policy 호출 시에는 그때의 프레임과 상태를 다시 읽는다. 논문에 명시된 값은 rollout 20 Hz와 예측 길이 16개다. 그중 몇 개를 실행하고 다시 호출하는지, 자동 재시도나 시간 초과 규칙이 있는지는 밝히지 않았다. 손잡이까지 가면 0.3, 온전히 잡으면 0.6, 절반 열면 0.8, 다 열면 1.0을 준다. 도달하기 전에 실패하면 0이다. 도달한 가장 높은 단계 하나만 인정한다. 그림의 성공한 열기 동작은 1.0이다. 평가에 예정된 모든 시도가 점수에 들어간다. [Tables 9–10](https://arxiv.org/pdf/2611.04391v1#page=18) · [부록 B.4](https://arxiv.org/pdf/2611.04391v1#page=19)

## 검증 결과

### 30회의 시도에서 62.7점이 나온 과정

에어프라이어가 처음에 열린 정도를 무작위로 바꿔 policy마다 열기 15회, 닫기 15회를 실행했다. Table 11의 누적 도달률을 횟수로 환산하면 30회 모두 손잡이에 도달했고, 20회는 잡았고, 10회는 적어도 절반까지 움직였고, 9회는 끝까지 완수했다. 인접한 단계의 횟수를 빼면 서로 겹치지 않는 결과가 나온다.

**도달에서 멈춘 경우가 10회, 잡기에서 멈춘 경우가 10회, 절반까지 움직인 경우가 1회, 완수가 9회다.** 따라서 `100 × (10 × 0.3 + 10 × 0.6 + 1 × 0.8 + 9 × 1.0) / 30`을 반올림하면 62.7점이다. 완전 성공률은 30.0%다. 단계별 횟수는 논문에 보고된 비율을 바탕으로 필자가 계산했다. [채점표, Table 9](https://arxiv.org/pdf/2611.04391v1#page=18) · [누적 결과, Table 11](https://arxiv.org/pdf/2611.04391v1#page=20)

물체 전이 실험에서는 학습 데이터 구성이 달라진다. 로봇은 병, 컵, 인형, 과자를 옮기는 시연 208개를 제공한다. 사람은 상자, 공, 수건을 옮기는 시연을 각각 100개씩 제공한다. 로봇이 이미 아는 동작을 이 물체들에도 적용할 수 있는지를 본다. 물체마다 사람의 시연을 수집한 영역 안에서 20회, 바깥에서 10회 시작하며 방향은 무작위로 바꾼다. 총 90회를 합치면 영역 안의 점수가 바깥쪽 점수보다 두 배의 가중치를 받는다. 별도로 원래 로봇이 하던 task도 20회씩 확인한다. 물체 전이에서는 인형, 동작 전이에서는 상자를 옮긴다. [학습 조건, Table 7](https://arxiv.org/pdf/2611.04391v1#page=17) · [횟수와 집계, Table 10과 부록 B.4](https://arxiv.org/pdf/2611.04391v1#page=19)

{% assign placement = page.figures[2] %}
{% include paper-figure.html figure=placement lang="ko" %}

| 실물 OpenArm · 저자 자체 task | 기본 co-training | Ego-Pi shared action | H2RB | 출처 |
| --- | --- | --- | --- | --- |
| 상자, 공, 수건 · 90회 · 100점 만점 | 8.0 | 27.2 | 51.8 | [Table 1](https://arxiv.org/pdf/2611.04391v1#page=5) |
| 같은 물체 · 바깥쪽 30회만 · 100점 만점 | 6.0 | 21.3 | 45.3 | [Table 1](https://arxiv.org/pdf/2611.04391v1#page=5) |
| 에어프라이어 · 열기 / 닫기 각 15회 · 100점 만점 | 0.0 / 0.0 | 0.0 / 0.0 | 50.7 / 74.7 | [Table 2](https://arxiv.org/pdf/2611.04391v1#page=5) |
| 완전 성공 · 물체, 동작 순 | 횟수 미보고 | 2/90, 0/30 | 11/90, 9/30 | [Table 11](https://arxiv.org/pdf/2611.04391v1#page=20) |

Ego-Pi와 비교한 완전 성공률 차이는 물체에서 10.0%p, 동작에서 30.0%p다. 익숙한 상자를 옮기는 점수는 Ego-Pi 70.5, H2RB 81.0이다. 기본 co-training은 출처별 action interface를 유지하고 추론할 때 로봇 ID를 쓴다. 손목과 손끝을 공통 action으로 둔 HaWoR의 점수는 물체 10.7, 동작 0이다. 사람 시연만으로 추가 학습한 모델은 각각 29.1과 29.0을 받았다. 따라서 새로운 동작에서 0점이라는 결과는 여기서 비교한 co-training baseline들에 해당한다. [Tables 1–2](https://arxiv.org/pdf/2611.04391v1#page=5) · [Baseline 정의, Table 8](https://arxiv.org/pdf/2611.04391v1#page=18)

{% assign failures = page.figures[3] %}
{% include paper-figure.html figure=failures lang="ko" %}

### 무엇을 바꿨을 때 서랍이 움직이기 시작했을까

손목과 손의 물리 좌표를 그대로 예측하면서 geometry supervision을 추가하면 물체 점수는 27.2에서 34.7로, 바깥 영역 점수는 21.3에서 32.0으로 오른다. 동작 점수는 여전히 0이다. 여기에 cross-domain regularization을 끈 tokenizer를 붙이면 물체 43.3, 동작 49.7이 된다. Regularization까지 켜면 각각 51.8과 62.7이다. 두 latent 분포의 평균 사이 거리를 두 출처에서 구한 좌표별 분산의 평균 제곱근으로 나눈 값은 3.81에서 1.53으로 작아진다. 분포의 중심이 가까워져도 개별 grasp가 서로 맞는다는 보장은 없다. [Table 3a](https://arxiv.org/pdf/2611.04391v1#page=7) · [거리 정의](https://arxiv.org/pdf/2611.04391v1#page=16) · [Table 12](https://arxiv.org/pdf/2611.04391v1#page=20)

**Latent policy를 고정하고 추론 시 decoder만 교체한 실험은 물체 전이에서만 했다.** 물체마다 30회씩 실행한 평균은 robot decoder가 32.7점, human decoder가 51.8점이다. 공에서 16.0 → 49.0으로 차이가 가장 컸다. 저자들은 모든 대상에 같은 human decoder를 썼다. 손목 속도를 비교할 때는 로봇이 직접 열고 닫은 시연을 50개씩 따로 수집해 비교용 policy를 새로 학습했다. 성공한 시도에서 정지 구간을 포함해 20 Hz로 예측한 손목 위치가 연속한 두 시점 사이에 얼마나 달라지는지로 속도를 구했다. 로봇 시연으로 학습한 쪽은 2.52 cm/s, 사람에게서 전이한 쪽은 7.36 cm/s였다. 진행 점수는 각각 65.3과 62.7이다. 이때는 학습 데이터와 policy가 모두 달라 속도 차이를 decoder 하나의 효과로 돌릴 수 없다. [Decoder 교체, Table 13](https://arxiv.org/pdf/2611.04391v1#page=20) · [속도, 부록 C.4](https://arxiv.org/pdf/2611.04391v1#page=21)

### 추가 학습과 지시문 반복 입력, 그리고 다른 로봇

Heterogeneous training(HT)은 EgoDex, OpenArm, ALLEX 등을 포함한 14,548개 episode로 20만 번 더 학습하는 조건이다. 이때는 language model 상위 네 층과 cognition token도 갱신한다. 이후 같은 방식으로 fine-tuning하면 물체 57.2점, 동작 81.7점이며 완전 성공은 각각 19/90회와 17/30회다. 별도 실험에서는 action expert의 각 block 앞에서 지시문 feature를 처음 값으로 복원한다. 이 경우 동작 점수가 62.7에서 83.3으로 오른다. 두 변경을 합친 결과는 보고하지 않았다. [Tables 14–16](https://arxiv.org/pdf/2611.04391v1#page=22) · [Table 11](https://arxiv.org/pdf/2611.04391v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2611.04391v1#page=6) · [부록 A.4](https://arxiv.org/pdf/2611.04391v1#page=16)

| 실물 RB-Y1 · 저자 자체 택배 처리 task | 후속 학습과 성공 조건 | 이진 성공 횟수 |
| --- | --- | --- |
| 7-DoF 팔 두 개, 20-DoF Wuji Hand 2 두 개, 머리의 ZED Mini stereo RGB | 같은 로봇 데이터 726,752프레임으로 tokenizer 없이 3만 번 갱신한다. 송장이 위를 향한 채 택배를 컨베이어에 올려야 성공한다. | 로봇만 쓴 HT 32/50, 사람과 로봇을 섞은 HT 36/50, 같은 혼합 HT에 geometry를 더하면 39/50이다. [Fig. 5](https://arxiv.org/pdf/2611.04391v1#page=6) · [부록 D.4](https://arxiv.org/pdf/2611.04391v1#page=23) |

256 × 256 영상 두 장과 58차원 상태를 받아 로봇 base 좌표계의 절대 명령 16개를 예측한다. 데이터는 30 Hz로 기록했다. 택배 10종을 각 5회씩 방향을 바꿔 평가했다. Geometry의 효과를 보려면 같은 혼합 데이터에서 72% → 78%를 비교해야 한다. 3회 더 성공해 6%p 오른 결과다. [공개 구현](https://github.com/jun-brro/h2rb-code)은 tokenizer와 policy 학습 코드를 제공한다. 자체 수집한 시연, 카메라 보정값, 정규화 통계와 학습한 가중치는 공개본에서 빠져 있다.

## 추가 분석

필자라면 현재 손의 geometry와 미래 명령을 분리해 학습하는 설계를 가져오고, 손잡이에 도달한 뒤 잡기까지와 잡은 뒤 서랍을 움직이기까지의 전환을 따로 기록하겠다. 도달까지 하고 잡지 못한 10회에서 먼저 손의 자세를 살펴볼 수 있다.

**한계(필자의 판단).** 조건마다 policy가 하나이고 decoder 교체도 물체 옮기기에서만 확인했으므로, 여러 번 학습해도 human decoder가 손잡이를 계속 당기는 데 유리한지는 아직 알 수 없다. [부록 B.4](https://arxiv.org/pdf/2611.04391v1#page=19) · [Table 13](https://arxiv.org/pdf/2611.04391v1#page=20)

**확인 제안.** 서로 다른 seed로 학습한 여닫기 policy를 각각 고정하고 서랍의 초기 열림 정도를 맞춰 두 decoder를 비교한 뒤, 완전 성공 횟수와 실패한 시도까지 포함한 손목 속도를 함께 보고할 수 있다.

### 관련 논문

- [ConAct는 예측한 접촉 강도로 손끝 목표와 IK 가중치를 바꾼다.](/paper/p/2612.09925/) H2RB는 학습 중 손끝 위치로 feature를 지도하고 실행 때 손 관절 명령을 바로 보낸다.
- [Atom-0.5는 사람 영상에서 시각적 변화를 배우고](/paper/p/2612.15177/) action label이 있는 로봇 궤적으로 명령 예측을 학습한다. H2RB는 사람 동작을 복원해 사람 시연 자체에서도 action target을 얻는다.
