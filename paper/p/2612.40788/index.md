---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexTrust: Learning Dexterous Manipulation from Noisy Hand-Object Estimates in Monocular Videos"
description: "DexTrust learns a dexterous grasp from one monocular video in 31.5 minutes. Does its DexYCB lead survive when baselines share the hand and the reference?"
paper_id: arxiv:2612.40788
permalink: /paper/p/2612.40788/
comment_id: paper-2612.40788
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Haoxuan Xu", "Yinghao Liu", "Chengfeng Zhao", "Haoran Xu", "Yao Sun", "Liang Pan", "Yuan Liu"]
affiliations: ["The Hong Kong University of Science and Technology", "Harbin Institute of Technology, Shenzhen", "ACE Robotics"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40788v1
aliases: ["DexTrust"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40788v1
  - label: Project and videos
    url: https://haoxuanxu1024.github.io/DexTrust/
summary: "DexTrust rewards a simulated hand for closing the gap to the object until its fingertips press on it, then for moving the object along the smoothed motion estimated from the video. From single-view estimates a Wuji hand completed 37 of 45 DexYCB sequences, against 28 without the reward switch."
summary_ko: "DexTrust는 simulation의 fingertip이 물체를 누르기 전에는 손과 물체 사이의 거리를 줄이는 것을, 누른 뒤에는 영상에서 추정한 물체의 움직임을 smoothing한 방향으로 물체를 옮기는 것을 보상한다. 단일 시점 추정값만으로 Wuji hand가 DexYCB 45개 sequence 중 37개를 성공했고, reward 전환을 빼면 28개였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, contribution.method, contribution.empirical-analysis, artifact.policy, artifact.training-recipe, modelscope.specialist-model, datasource.human-video, goal.robustness, goal.compute-efficiency, goal.success-improvement, release.demo-video]
featured_tags: [datasource.human-video, learning.online-rl, topic.tactile-sensing, eefmodel.wuji-hand, goal.robustness]
conditions:
  - label: "DexTrust · one residual PPO policy per video · reward switched by a simulated fingertip-force gate"
    source: "§§3.1–3.4, Fig. 2, Eqs. 1–8, Appendix A, Tables 5–6"
    tags: [methodrole.proposed-method, learning.online-rl, backbone.mlp, role.critic, role.state-estimator, traincoverage.single-task-training, datasource.human-video, dataunit.video-clip, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, eef.dexterous-hand, action.joint-position, action.cartesian-pose, control.position-control, execution.closed-loop, object.rigid-object, repro.hyperparameters, repro.environment-spec]
    sensors:
      - [site.fingertip, modality.touch, granularity.per-finger, origin.simulated, use.policy-input, use.training-target, stage.training-and-inference]
      - [site.fingertip, modality.touch, signal.contact-binary, origin.simulated, origin.derived, use.training-target, use.controller-feedback, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [modality.rgb, origin.estimated, use.policy-input, use.training-target, stage.training-and-inference]
      - [origin.simulated, origin.privileged, use.critic-input, stage.training-only]
  - label: "DexYCB 45 and TACO 30 · single-view references · DexTrust on Inspire, Wuji and XHand"
    source: "§§4.1–4.2, Table 1, Fig. 3, Appendices A.5, B and C.1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, task.grasping, task.tool-use, object.rigid-object, datasource.human-video, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.training-time]
  - label: "XHand baselines on the same sequences and estimated references · ConTrack, DexMachina, SPIDER"
    source: "Table 1, Appendix C.2"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, task.grasping, task.tool-use, protocol.closed-loop-rollout, metric.success-rate]
  - label: "REGRIND on Wuji · 300 PPO iterations · estimated references"
    source: "Table 1, Appendix C.2"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, eef.dexterous-hand, eefmodel.wuji-hand, task.grasping, task.tool-use, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate]
  - label: "Rows without a matched hand and reference · CHORD on Sharpa, ViViDex on Adroit, C2Dex video pipeline on Inspire (quoted)"
    source: "Table 1, Appendix C.2"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, task.grasping, task.tool-use, metric.success-rate]
  - label: "Component ablation · 45 DexYCB tasks on Wuji · one run per task under the same budget"
    source: "§4.4, Table 3, Appendix E.2.1, Fig. 10"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.compute-matched, evalenv.simulation, sim.isaac-sim, eefmodel.wuji-hand, task.grasping, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "ACE-Data-0 view sweep · hand reference from eight views to one, OptiTrack object · DexTrust on Wuji"
    source: "§4.3, Table 2, Appendices B.2 and D, Tables 7–9"
    tags: [methodrole.proposed-method, evalenv.simulation, eefmodel.wuji-hand, morphology.five-finger, task.grasping, task.tool-use, collectionmethod.motion-capture, cameraview.multi-view, probe.stress-test, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.estimated, use.policy-input, use.training-target]
      - [origin.measured, annotation.object-pose, use.training-target, use.reference-measurement, stage.data-collection]
  - label: "REGRIND reproduction · same ACE-Data-0 tasks, views and 300-iteration budget"
    source: "Table 2, Appendix D, Table 8"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, eefmodel.wuji-hand, task.grasping, task.tool-use, probe.matched-baseline, probe.stress-test, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Offline reference-error analysis · 42 DexYCB sequences aligned at ground-truth contact"
    source: "Eq. 2, §4.3, Fig. 5, Appendix E.1, Figs. 7–9"
    tags: [protocol.offline-evaluation, probe.error-analysis, metric.pose-error, annotation.object-pose, annotation.contact-label, datasource.human-video, dataunit.video-clip]
  - label: "Success by reference-error tercile · 45 Wuji tasks grouped by hand rigid error or finger residual"
    source: "§4.3, Fig. 5(a)"
    tags: [methodrole.proposed-method, evalenv.simulation, eefmodel.wuji-hand, probe.error-analysis, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · Tianji arm with a first-generation Wuji Hand · 10 everyday tasks × 10 trials, no baseline"
    source: "§4.5, Table 4, Fig. 4, Appendix F, Table 10, Fig. 11"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armcount.single-arm, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, task.grasping, task.pick-and-place, task.tool-use, task.pouring, object.rigid-object, object.deformable-object, scenario.tabletop, scenario.multi-stage, datasource.human-video, dataunit.video-clip, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.estimated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [site.fingertip, modality.touch, granularity.per-finger, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.40788/images/dextrust-fig1-trust-and-errors.png
    alt:
      en: "Video frames of a hand grasping a box with estimated and true poses, bars showing which reference terms the reward trusts before and after contact, two bar charts of reference error, and three robot hands holding objects."
      ko: "상자를 쥐는 영상 frame과 추정·GT pose, contact 전후에 reward가 신뢰하는 reference 항목을 나타낸 막대, reference error 막대 그래프 두 개, 물체를 쥔 세 종류의 robot hand."
    caption:
      en: "In (a), the bars at the bottom show the switch: wrist tracking is thick before the contact gate and object motion after it. In (b), 8× averages ten time bins, while +83% compares two selected bins. Averaged over all bins before and after contact, the finger error is 33.3 and 40.1 mm."
      ko: "(a)의 맨 아래 막대가 전환을 보여 준다. Contact gate 전에는 wrist tracking이, 후에는 object motion이 굵다. (b)의 8×는 time bin 10개의 평균이고, +83%는 고른 두 bin을 비교한 값이다. Contact 전후의 모든 bin을 평균하면 finger error는 33.3 mm와 40.1 mm다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40788v1#page=1
  - image: /paper/p/2612.40788/images/dextrust-fig2-overview.png
    alt:
      en: "Pipeline from a monocular video through HaMeR and MegaPose to a retargeted robot reference, three method components drawn before and after contact, and a simulation loop with the residual policy and a contact gate fed by fingertip forces."
      ko: "단안 영상에서 HaMeR와 MegaPose를 거쳐 retarget한 robot reference를 만드는 과정, contact 전후로 나눠 그린 세 구성요소, residual policy와 fingertip force를 받는 contact gate가 있는 simulation loop."
    caption:
      en: "Solid arrows run at every control step and dashed arrows only during training. At the bottom, fingertip forces from the simulator feed the contact gate, which switches the three rows in the middle. The policy’s scaled residual is added to the reference after the bias has shifted it."
      ko: "실선은 매 control step, 점선은 학습할 때만 쓰는 경로다. 아래쪽에서 simulator의 fingertip force가 contact gate로 들어가고, gate가 가운데 세 행을 전환한다. Policy의 residual은 scale을 곱한 뒤, bias로 옮긴 reference에 더해진다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40788v1#page=3
  - image: /paper/p/2612.40788/images/dextrust-fig5-reference-errors.png
    alt:
      en: "Four panels: task success at low, medium and high reference error for hand and fingers, hand offset along and across the viewing ray over time from contact, and object linear and angular speed with per-frame and smoothed errors."
      ko: "네 개의 panel. Hand와 finger의 reference error 수준별 task success, contact 시점 기준 viewing ray 방향과 수직 방향의 hand offset, object의 linear speed와 angular speed 및 frame별·smoothing 후 error."
    caption:
      en: "In (a), the hatched finger bars fall from 100% to 73.3%, while the plain hand bars are lowest in the low-error third. In (b), the solid along-ray offset shrinks near contact and grows again during the carry. In (d), the per-frame error is comparable to the true angular speed, and the smoothed trend error stays below the per-frame error."
      ko: "(a)에서 빗금 친 finger 막대는 100%에서 73.3%로 내려가지만, hand 막대는 error가 가장 작은 묶음에서 가장 낮다. (b)의 실선인 ray 방향 offset은 contact 부근에서 줄었다가 물체를 옮기는 동안 다시 커진다. (d)에서 frame별 error는 실제 angular speed와 비슷한 크기이고, smoothing한 trend error는 frame별 error보다 낮다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40788v1#page=8
  - image: /paper/p/2612.40788/images/dextrust-fig4-real-world.png
    alt:
      en: "Six real-world tasks, each with three frames of the robot execution, the estimated hand and object reference, and the human demonstration."
      ko: "실제 로봇 task 여섯 개. Task마다 로봇 실행, 추정한 hand와 object reference, 사람의 demonstration을 세 frame씩 보여 준다."
    caption:
      en: "Each panel stacks the robot run, the reference estimated from the video and the human demonstration. The reference holds one hand and one object. Several photos also show a second robot hand placed like the demonstrator’s other hand, which the paper does not discuss."
      ko: "각 panel은 위에서부터 로봇 실행, 영상에서 추정한 reference, 사람의 demonstration이다. Reference에는 손 하나와 물체 하나만 있다. 몇몇 사진에는 시연자의 다른 손과 같은 자리에 두 번째 robot hand도 보이는데, 논문은 이 손을 설명하지 않는다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.40788v1#page=7
---

## At a Glance

- **Problem.** Hand poses estimated from one camera sit a few centimetres off in depth, and the estimated object rotation gets worse after contact. A policy rewarded for tracking that reference chases the wrong targets.
- **Contribution.** DexTrust trains one residual policy per video and changes what the reward follows when the robot’s own fingertips press on the object. A wrist correction and restarts from near-contact states help the hand get there.
- **Novelty.** Simulated fingertip force on the robot triggers the switch, where earlier trackers took contact targets from the reference geometry. A Kalman filter moves the slow wrist offset into the action base so that the bounded residual need not hold it.
- **Evidence.** From single-view estimates, a simulated XHand completed 36 of 45 DexYCB sequences against 12 for ConTrack on the same hand. On a Wuji hand, removing the reward switch cut 37 of 45 to 28.
- **Limitation.** Each ablation variant was trained once per task, the strongest trajectory-input baseline ran on a different hand, and the ten real-robot tasks have no baseline.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A person reaches for a kettle, closes a hand around the handle, lifts it and moves it. The clip lasts three seconds, 90 samples at 30 Hz, and comes from ACE-Data-0, which was recorded with eight calibrated cameras and an OptiTrack motion-capture system. The authors rebuild the hand from a single camera and retarget it to a simulated right Wuji hand. Against the hand triangulated from all eight views, the single-view wrist is off by 81.1 mm RMS and the retargeted fingertips by 86.4 mm. The kettle’s own trajectory comes from OptiTrack here, so the hand reference is the only noisy part. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.40788v1#page=14) · [Table 9](https://arxiv.org/pdf/2612.40788v1#page=15)

Tracking that wrist exactly would hold the robot hand about eight centimetres from the eight-view estimate. The paper does not log this clip step by step. The walk-through below applies its equations and parameter tables to the kettle and marks the numbers that are my own arithmetic.

### What is wrong with a single-view reference?

Outside ACE-Data-0, everything comes from one RGB video. HaMeR estimates the hand pose, MegaPose estimates the object pose from a known CAD model, and the hand is retargeted to the robot. The reference holds a wrist pose, finger joint angles and an object pose for every frame. [§3.1](https://arxiv.org/pdf/2612.40788v1#page=3)

Where ground truth exists, the authors split the error offline. The rigid transform that maps the true hand keypoints onto the reference ones is the **common-mode error**: the whole hand is shifted or rotated and keeps its shape. The residue on the finger joints and the same rigid fit on the object form the **differential-mode error**. [Eq. 2](https://arxiv.org/pdf/2612.40788v1#page=4)

On 42 DexYCB sequences with ground-truth contact, the median hand offset along the camera’s viewing ray is 3.7 cm before contact and 4.0 cm after it, against 0.6 cm and 0.3 cm across the ray. After contact it fluctuates by only 0.6 cm within half a second. The object’s median rotation error rises from 3.5° before contact to 6.4° after it, in 37 of the 42 sequences. Its per-frame angular velocity error reaches 0.93 rad/s while the object itself turns at 0.77 rad/s. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.40788v1#page=8)

So the hand error is large, slow and mostly along one axis, which a wrist correction can absorb, while the object’s frame-to-frame motion is too noisy to track directly. [Contact CO. corrects the tracked object pose with the contact points of the occluding hand](/paper/p/2612.31204/). DexTrust leaves the estimate as it is and lowers how much the reward depends on it (the comparison is mine).

### What does the policy read and move?

{% assign overview = page.figures[1] %}{% include paper-figure.html figure=overview lang="en" %}

| Part | Reads | Writes | Runs |
| --- | --- | --- | --- |
| Actor, an MLP with hidden layers 1024, 512, 256 and 128 | Proprioception, the reference and fingertip contact forces | A residual for wrist translation, wrist rotation and every finger joint | Every control step at 30 Hz |
| Critic, an MLP of the same size | The simulated object pose, which the actor never receives | A value estimate for PPO | Training only |
| Contact gate | The force between each fingertip and the object | One bit that stays on once set | Every step |
| Bias filter | Fingertip positions and the reference object before contact, the wrist offset after it | A slow wrist position and rotation bias | Every step |

A PD controller tracks `target = reference ⊕ bias ⊕ scale × residual`, where ⊕ adds positions and joint angles and composes rotations. The bias starts at zero on the first reference frame. The actor never sees the simulated object pose, so fingertip force is its most direct signal of where the object really is (my reading). [Eq. 1](https://arxiv.org/pdf/2612.40788v1#page=3) · [Appendix A.1](https://arxiv.org/pdf/2612.40788v1#page=12)

The scales bound the residual, with Δt = 1/30 s. Wrist translation gets 6Δt m along the viewing ray, the unit vector from the camera centre to the reference wrist, and Δt m across it. That is 20 cm against about 3.3 cm per unit of policy output (my calculation). Wrist rotation gets 3.2Δt rad and each finger joint 2.0 × 3.2Δt rad. The same values serve the Wuji hand with 20 finger joints, the XHand with 12 and the Inspire hand with 6 actuated joints. [Eq. 7](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13) · [Appendix A.5](https://arxiv.org/pdf/2612.40788v1#page=12)

### What happens before any finger presses?

At the first frame of the kettle clip the gate is closed and the bias is zero.

**The reward reads the simulated scene.** It takes the thumb and the two other fingertips closest to the object. For each of those two it keeps the larger of that finger’s distance to the object surface and the thumb’s, then averages the two values. The result is small only when the thumb and two more fingers are all near the surface. The reward penalises this distance relative to the object radius with weight 1.5 and pays for every step that shortens it, with weight 1.0 per 0.02 m. Wrist tracking of the reference stays on at a weight of 0.05, and every object tracking term is multiplied by zero. [Eq. 5](https://arxiv.org/pdf/2612.40788v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.40788v1#page=13)

**The bias filter pulls the wrist toward the object.** With nothing constraining the hand, the filter measures the gap between the centroid of the five simulated fingertips and a spherical shell of radius 3.5 cm around the reference object position, used only within 25 cm. For the kettle that position comes from OptiTrack, and in the monocular experiments from MegaPose. The measurement-noise variance is ten times larger than after contact, which keeps the Kalman gain near 0.01. With a decay of 0.95 per step, a constant gap moves the bias by at most about a fifth of its length (my calculation). Read this way, the approach is mostly the residual’s job, and the 20 cm range along the ray is what lets it cover a depth error. [§3.3](https://arxiv.org/pdf/2612.40788v1#page=5) · [Appendix A.4](https://arxiv.org/pdf/2612.40788v1#page=12)

### What opens the gate, and what changes?

The simulator reports the contact force between each fingertip and the object, counted only when the fingertip is within 3.5 cm of the object surface. The gate opens at the first step where the thumb force and the second-largest force among the other four fingers both reach 0.5 N. A thumb resting on the handle is not enough, and neither are two fingers without the thumb. Once open, the gate stays open for the rest of the episode. [Eq. 3](https://arxiv.org/pdf/2612.40788v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13)

Each tracking term has a fixed weight and a trust value that the gate switches.

| Tracking term and weight | Trust before contact | Trust after contact |
| --- | --- | --- |
| Wrist position, 0.05 | 1 | 0.1 |
| Wrist rotation, 0.05 | 1 | 0.1 |
| Object position, 1.5 | 0 | 0.1 |
| Object linear velocity, 1.0 | 0 | 1 |
| Object angular velocity, 1.0 | 0 | 0.8 |

Velocity targets are finite differences of the reference object trajectory after smoothing with a centred temporal window, whose length the paper does not give. A new stage reward pays for each step the simulated object moves along the smoothed reference direction and for each step it rises, then for accumulated displacement and lift. It penalises dropping the object, losing contact and failing to retain the pose. [Eq. 6](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.40788v1#page=13) · [Appendix A.2](https://arxiv.org/pdf/2612.40788v1#page=12)

No term at either stage tracks the reference finger joints, which enter only as the base of the action. The fingers are shaped by the finger residual and by a contact reward of weight 0.35 on fingertip pressure. Because the gate latches, a hand that later lets go keeps the after-contact reward and pays the contact-loss and drop penalties (my reading of Eq. 3 and Table 5). [§3.2](https://arxiv.org/pdf/2612.40788v1#page=4)

The filter switches its measurement at the same moment. With the grasp constraining the hand, it reads the offset between the simulated wrist and the reference wrist, and its gain approaches 0.06. A wrist held 2 cm from the reference would settle the bias near 1.1 cm and leave the residual to supply the rest (my calculation). [Eq. 8](https://arxiv.org/pdf/2612.40788v1#page=5)

### Where do training episodes start?

A hand that reaches the kettle can still fail to form a stable grasp, and every failure repeats the approach. Each of the 6,144 parallel environments therefore keeps one state from its own rollouts. The state must have the gate closed, fingertip forces below 0.5 N, the nearest fingertip 0.008 to 0.10 m from the surface and the object still at rest. The environment keeps the qualifying state closest to the object, together with the bias at that moment. An episode starts there with probability 0.5, annealed linearly to zero between iterations 100 and 240, and otherwise from the first reference frame. Reference frames are not used as start states because a noisy reference often makes them infeasible. [§3.4](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13)

### How is the kettle clip trained and scored?

Training uses PPO with 6,144 environments, 24 control steps per environment per iteration and 300 iterations, about 44 million control steps (my calculation). The policy runs at 30 Hz in Isaac Lab 2.3 on Isaac Sim 5.1. Simulation parameters stay fixed throughout training, and the paper describes no randomisation. The reported cost is 31.5 minutes per task on one RTX 4090. [§4.1](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix A.1](https://arxiv.org/pdf/2612.40788v1#page=12) · [Fig. 3](https://arxiv.org/pdf/2612.40788v1#page=6)

For the kettle, the final checkpoint runs 128 evaluation replicas from the first frame. A replica succeeds if the kettle stays within 10 mm and 1.00 rad of the OptiTrack target. With the single-view hand reference DexTrust succeeds in 89.8% of replicas, and with the eight-view reference in 99.2%. The authors’ reproduction of REGRIND, a retargeting-guided reinforcement-learning recipe, scores 0% and 99.2% on the same two references. The paper does not say what differs between the 128 replicas. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.40788v1#page=14)

## Evidence

DexYCB holds single-hand grasps of household objects, and TACO holds tool use with more complex object motion. The authors take the 45 and 30 sequences used by C2Dex, estimate every reference from one camera view and train one policy per sequence and hand. Each policy is evaluated once from the first frame. A sequence succeeds when the trajectory error of the simulated object against the ground-truth object trajectory is at most 0.10 m and 1.00 rad, so every percentage in the main table is a count out of 45 or 30. [§4.1](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix C.1](https://arxiv.org/pdf/2612.40788v1#page=13)

| Setting and sample | What is compared | Result |
| --- | --- | --- |
| Simulation, DexYCB 45 and TACO 30, single-view references, XHand | DexTrust against three trajectory-input baselines on the same hand | DexYCB **36/45** against ConTrack 12, DexMachina 10 and SPIDER 10. TACO **13/30** against 7, 3 and 4. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Same sequences, Wuji hand | DexTrust against REGRIND at 300 PPO iterations | DexYCB **37/45** against 2. TACO **14/30** against 1. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix C.2](https://arxiv.org/pdf/2612.40788v1#page=14) |
| Same sequences, Inspire and Sharpa | DexTrust and the C2Dex video pipeline on Inspire, the latter quoted from the C2Dex paper. CHORD on Sharpa | Inspire 37/45 and 15/30 against 26/45 and 8/30. CHORD 20/45 and 7/30 from estimates, 36/45 and 13/30 from ground truth. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Simulation, 45 DexYCB tasks, Wuji hand, same budget | One component removed at a time | Full 37/45. No reward switch 28, no viewing-ray range 29, no bias estimate 29, no replay 35. [Table 3](https://arxiv.org/pdf/2612.40788v1#page=7) |
| Simulation, ACE-Data-0 knife, bottle and kettle, Wuji hand, 128 replicas per entry | Hand reference from eight views down to one, OptiTrack object. DexTrust against a REGRIND reproduction | Three-task mean **99.7% → 80.5%** against 99.0% → 0%. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Training time per task, one RTX 4090 | Per-task RL methods | DexTrust 31.5 min. CHORD 1.44 h, ViViDex 2.97 h, ConTrack 5.1 h, REGRIND 6.3 h, DexMachina 8.9 h. [Fig. 3](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Real robot, Tianji arm with a first-generation Wuji Hand, 10 author-defined tasks × 10 trials | No baseline | **76/100**. Nine of ten on four tasks, five of ten on Stack Blocks and Cut Tofu. [Table 4](https://arxiv.org/pdf/2612.40788v1#page=7) |

**Which rows hold the hand fixed?** Table 1 mixes five hands, and the appendix states that cross-hand results do not isolate the effect of the learning method. Rows that share both the hand and the supplied references exist for two hands. On XHand, three baselines trail DexTrust by 24 to 26 of 45 DexYCB sequences. On Wuji the only baseline is REGRIND, run for the same 300 PPO iterations, and the paper does not say whether the 6.3 hours that Fig. 3 reports for REGRIND belong to that run. On Inspire, the C2Dex row shares the hand and the sequences, but its 26 of 45 is quoted from the C2Dex paper and rests on that pipeline’s own reconstruction, so the reference changes along with the learner. CHORD, the strongest baseline that is given trajectories, ran on a Sharpa hand that DexTrust never uses. The appendix does not list which baseline rows the authors reproduced. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix C.2](https://arxiv.org/pdf/2612.40788v1#page=14)

**What does reference noise cost?** Five baselines keep one hand across the ground-truth and estimated rows, and each loses 12 to 19 DexYCB sequences when the estimate replaces the ground truth, for example ConTrack 31 → 12 and CHORD 36 → 20. DexTrust has no ground-truth row, so the table cannot show what noise costs DexTrust itself. Its 36 to 37 DexYCB successes from estimates match or exceed every ground-truth row, while on TACO it completes only 13 to 15 of 30 sequences. SPIDER, a sampling-based optimiser without training, falls from 22 to 10. [MorphMPC compared a contact-planning controller with SPIDER on demonstrations taken from curated hand–object datasets](/paper/p/2612.07741/), and this table shows the same baseline fed a single-view estimate. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6)

**How much does each component carry?** Each variant is trained once per task under the same 300-iteration budget. Removing the reward switch, the viewing-ray range or the bias estimate costs 8 or 9 of 45 sequences. Removing replay costs 2. Changing the hand under the full method already moves the count by 1 and no seeds are reported, so a gap of 2 may sit inside run-to-run variation (my reading). A second analysis counts how many of 42 tasks reach a sustained 5 cm lift within 2.20 s: 34 for the full method, 27 or 28 for the first three removals and 33 without replay. The authors state that these curves do not measure training convergence, and the paper has no learning curves, so the idea that replay speeds up convergence rests on one budget. [Table 3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Appendix E.2.1](https://arxiv.org/pdf/2612.40788v1#page=16)

**What does the view sweep vary?** Only the hand reference. The object reference and the scoring target come from OptiTrack in every column, so the sweep measures tolerance to hand error with a clean object. Within that scope the contrast is large. On the three-task mean, REGRIND reaches 99.0% with eight views under the same budget and 0% with one. Yet the success of DexTrust does not follow the measured hand error. On the kettle, the single-view reference with an 81.1 mm wrist error yields 89.8%, and the five-view reference with 4.5 mm yields 74.2%. On a teacup task in the appendix, success is 28.9% with four views against 75.0% with one, and the authors write that the wrist and fingertip errors do not account for the drop. Those errors are measured against the eight-view triangulation, which is not independent ground truth. Across the seven ACE tasks, single-view success ranges from 57.0% to 100%. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) · [Appendix B.2](https://arxiv.org/pdf/2612.40788v1#page=13) · [Tables 8–9](https://arxiv.org/pdf/2612.40788v1#page=15)

{% assign errors = page.figures[2] %}{% include paper-figure.html figure=errors lang="en" %}

**Does success depend on which error is large?** The authors sort the 45 Wuji tasks into thirds by mean hand rigid error and, separately, by finger residual. Success is 80.0% in the third with the largest hand error. By finger residual it is 100% in the lowest third and 73.3% in each of the other two. That fits a design that corrects hand placement at the wrist and does not enforce noisy finger poses. The authors call it an association across tasks, not a controlled noise sweep. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.40788v1#page=8)

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="en" %}

**What does the hardware test show?** For each of ten everyday tasks the authors record one demonstration with a GoPro at 30 fps, build the reference with the same estimators, train in simulation and transfer the policy to a Tianji arm with a first-generation Wuji Hand. The deployed policy observes proprioception, the reference trajectory and fingertip contact forces, and it succeeds in 76 of 100 trials. A trial counts only when every listed action is completed. Cut Tofu, for example, requires at least two separate pieces and the knife back on the table. There is no baseline on hardware, and the paper does not describe how fingertip force is measured on the physical hand, how objects were placed across trials or who judged them. [§4.5](https://arxiv.org/pdf/2612.40788v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.40788v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.40788v1#page=17)

## Further Analysis

DexTrust treats a video-derived reference as several signals of unequal reliability and lets the robot’s own touch decide when the reward changes which of them it follows. The part worth reusing is the division of labour: a slow, low-dimensional error such as a wrist offset along the camera ray goes into the action base through a filter, and fast, noisy quantities such as per-frame object rotation and finger shape stay out of the tracking reward. The same-hand rows and the ablation support the reward switch and the wrist correction at the scale of 45 sequences. They do not show how the benefit changes with the size of each error.

**Limitation (authors).** The appendix states that cross-hand rows do not isolate the learning method and that the offset statistics do not establish a constant, removable offset in every sequence. The main text calls the error-level grouping an association across tasks. [Appendix C.2](https://arxiv.org/pdf/2612.40788v1#page=14) · [Appendix E.1](https://arxiv.org/pdf/2612.40788v1#page=15) · [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7)

**Limitation (my reading).** No result carries seeds or intervals, and DexTrust was never run on ground-truth trajectories. The ACE sweep keeps the object clean, the method assumes a CAD model of the object, and the hardware study has no baseline. The project page links a GitHub repository that held only the page files when checked on 2026-12-25. [Project page](https://haoxuanxu1024.github.io/DexTrust/) · [Repository](https://github.com/HaoxuanXU1024/DexTrust)

**Proposed check.** Start from the ground-truth DexYCB trajectories and inject errors of known size: a wrist offset along the viewing ray, a finger-joint perturbation and an object rotation jitter. Train the full method and each ablation on one hand with several seeds, and plot success against error size. That would replace the association in Fig. 5(a) with a controlled curve and show where the 0.5 N gate and the 20 cm ray range stop being enough.

### Related Papers

- [How ConAct learns contact intensity from human video and executes it without measuring fingertip force](/paper/p/2612.09925/)
- [How TacMimic uses simulated contact forces in training only and spins a pen on a Wuji Hand 2 without tactile input](/paper/p/2612.30622/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라 한 대의 영상에서 추정한 hand pose는 깊이 방향으로 수 cm 어긋나고, object rotation 추정은 contact 이후에 더 나빠진다. 이 reference를 그대로 따라가도록 reward를 주면 policy는 틀린 목표를 좇는다.
- **기여.** DexTrust는 영상 하나당 residual policy 하나를 학습하면서, 로봇 자신의 fingertip이 물체를 누르는 순간 reward가 따르는 대상을 바꾼다. Wrist 보정과 contact 직전 상태에서의 재시작이 물체에 닿기까지의 과정을 돕는다.
- **Novelty.** 전환 시점을 로봇의 simulated fingertip force로 정한다. 기존 tracking 방법은 contact target을 reference의 geometry에서 가져왔다. 느린 wrist offset은 Kalman filter가 action base로 옮겨, 범위가 제한된 residual이 떠안지 않게 한다.
- **검증.** 단일 시점 추정값만으로 simulation의 XHand가 DexYCB 45개 sequence 중 36개를 성공했고, 같은 손의 ConTrack은 12개였다. Wuji hand에서 reward 전환을 빼면 37개가 28개로 줄었다.
- **한계.** Ablation의 각 조건은 task당 한 번만 학습했고, trajectory를 입력으로 받는 baseline 중 가장 강한 것은 다른 손에서 평가됐으며, 실제 로봇의 10개 task에는 baseline이 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

사람이 kettle 쪽으로 손을 뻗어 손잡이를 쥐고, 들어 올려 옮긴다. 이 clip은 3초, 30 Hz로 90 sample이며, 보정된 카메라 8대와 OptiTrack motion capture로 기록한 ACE-Data-0에 들어 있다. 저자들은 카메라 한 대의 영상만으로 손을 복원해 simulation의 오른손 Wuji hand에 retarget했다. 8대 전부로 triangulation한 손과 비교하면 단일 시점의 wrist는 RMS 81.1 mm, retarget한 fingertip은 86.4 mm 어긋난다. 여기서 kettle의 trajectory는 OptiTrack에서 가져오므로 noise가 있는 것은 hand reference뿐이다. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.40788v1#page=14) · [Table 9](https://arxiv.org/pdf/2612.40788v1#page=15)

이 wrist를 정확히 따라가면 로봇 손은 8-view 추정에서 약 8 cm 떨어진 곳에 머문다. 논문은 이 clip의 step별 기록을 싣지 않았다. 아래 설명은 논문의 수식과 parameter 표를 kettle clip에 적용한 것이고, 필자가 계산한 값은 따로 표시한다.

### 단일 시점 reference는 어디가 틀리는가?

ACE-Data-0 밖의 실험에서는 모든 것을 RGB 영상 하나에서 얻는다. HaMeR가 hand pose를, MegaPose가 주어진 CAD model로 object pose를 추정하고, 손은 로봇 손으로 retarget한다. Reference는 frame마다 wrist pose, finger joint 각도, object pose를 담는다. [§3.1](https://arxiv.org/pdf/2612.40788v1#page=3)

GT가 있는 자료에서 저자들은 이 error를 offline으로 나눠 본다. 실제 hand keypoint를 reference의 keypoint로 옮기는 rigid transform이 **common-mode error**다. 손 전체가 모양을 유지한 채 밀리거나 돌아간 오차다. Finger joint에 남는 나머지와, 물체에 같은 rigid fit을 해서 얻는 오차가 **differential-mode error**다. [Eq. 2](https://arxiv.org/pdf/2612.40788v1#page=4)

GT contact가 있는 DexYCB 42개 sequence에서, 카메라 viewing ray 방향의 hand offset 중앙값은 contact 전 3.7 cm, 후 4.0 cm였다. Ray에 수직인 방향은 0.6 cm와 0.3 cm다. Contact 이후 이 offset은 0.5초 안에서 0.6 cm밖에 흔들리지 않는다. Object rotation error의 중앙값은 contact 전 3.5°에서 후 6.4°로 커지고, 42개 중 37개 sequence에서 증가한다. Frame별 angular velocity error는 0.93 rad/s까지 올라가는데 물체의 실제 angular speed는 0.77 rad/s다. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.40788v1#page=8)

정리하면 hand error는 크지만 느리고 주로 한 축에 몰려 있어 wrist에서 보정할 수 있고, 물체의 frame 간 움직임은 noise가 커서 그대로 따라가기 어렵다. [Contact CO.는 물체를 가린 손의 contact point로 object pose 추적을 바로잡는다](/paper/p/2612.31204/). DexTrust는 추정값은 그대로 두고 reward가 그 값에 의존하는 정도를 낮춘다(이 비교는 필자의 것이다).

### Policy는 무엇을 읽고 무엇을 움직이는가?

{% assign overview = page.figures[1] %}{% include paper-figure.html figure=overview lang="ko" %}

| 구성요소 | 입력 | 출력 | 실행 시점 |
| --- | --- | --- | --- |
| Actor, hidden layer가 1024, 512, 256, 128인 MLP | Proprioception, reference, fingertip contact force | Wrist translation, wrist rotation, 모든 finger joint의 residual | 매 control step, 30 Hz |
| Critic, 같은 크기의 MLP | Actor에는 주지 않는 simulated object pose | PPO의 value 추정 | 학습할 때만 |
| Contact gate | 각 fingertip과 물체 사이의 force | 한 번 켜지면 유지되는 1 bit | 매 step |
| Bias filter | Contact 전에는 fingertip 위치와 reference object, 후에는 wrist offset | 느리게 변하는 wrist position과 rotation의 bias | 매 step |

PD controller는 `target = reference ⊕ bias ⊕ scale × residual`을 추종한다. ⊕는 position과 joint 각도는 더하고 rotation은 합성한다는 뜻이다. Bias는 첫 reference frame에서 0으로 시작한다. Actor는 simulated object pose를 받지 않으므로, 물체가 실제로 어디 있는지를 가장 직접 알려 주는 신호는 fingertip force다(필자의 판단). [Eq. 1](https://arxiv.org/pdf/2612.40788v1#page=3) · [부록 A.1](https://arxiv.org/pdf/2612.40788v1#page=12)

Scale이 residual의 범위를 정한다. Δt는 1/30 s다. Wrist translation은 viewing ray 방향으로 6Δt m, 그에 수직인 방향으로 Δt m다. Viewing ray는 카메라 중심에서 reference wrist를 향하는 단위 벡터다. Policy 출력 1당 20 cm와 약 3.3 cm에 해당한다(필자의 계산). Wrist rotation은 3.2Δt rad, finger joint는 2.0 × 3.2Δt rad다. Finger joint가 20개인 Wuji hand, 12개인 XHand, 구동 joint가 6개인 Inspire hand에 같은 값을 쓴다. [Eq. 7](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13) · [부록 A.5](https://arxiv.org/pdf/2612.40788v1#page=12)

### 손가락이 닿기 전에는 무슨 일이 일어나는가?

Kettle clip의 첫 frame에서 gate는 닫혀 있고 bias는 0이다.

**Reward는 simulation 안의 장면을 읽는다.** 엄지와, 나머지 중 물체에 가장 가까운 fingertip 두 개를 고른다. 그 두 손가락 각각에 대해 자신의 물체 표면까지 거리와 엄지의 거리 중 큰 값을 취해 평균한다. 그래서 엄지와 다른 두 손가락이 모두 표면 가까이 있어야 값이 작아진다. Reward는 이 거리를 object radius에 대한 비율로 바꿔 weight 1.5의 penalty를 주고, 거리가 줄어든 step에는 0.02 m당 weight 1.0으로 보상한다. Reference wrist의 tracking은 weight 0.05로 남고, 물체에 관한 tracking 항에는 모두 0이 곱해진다. [Eq. 5](https://arxiv.org/pdf/2612.40788v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.40788v1#page=13)

**Bias filter가 wrist를 물체 쪽으로 끌어당긴다.** 손을 구속하는 것이 아직 없으므로, filter는 simulation의 fingertip 다섯 개의 centroid와, reference object position을 중심으로 한 반지름 3.5 cm의 구 껍질 사이 간격을 측정값으로 쓴다. Centroid가 25 cm 안에 있을 때만 쓴다. 이 위치는 kettle clip에서는 OptiTrack 값이고, 단안 영상 실험에서는 MegaPose의 추정값이다. Measurement noise의 variance가 contact 이후보다 10배 커서 Kalman gain이 0.01 근처에 머문다. Step당 decay가 0.95이므로 간격이 일정하게 유지돼도 bias는 그 길이의 5분의 1 정도까지만 움직인다(필자의 계산). 이렇게 보면 접근은 대부분 residual의 몫이고, ray 방향 20 cm의 범위가 깊이 오차를 메우게 해 준다. [§3.3](https://arxiv.org/pdf/2612.40788v1#page=5) · [부록 A.4](https://arxiv.org/pdf/2612.40788v1#page=12)

### Gate는 무엇으로 열리고, 열리면 무엇이 바뀌는가?

Simulator는 각 fingertip과 물체 사이의 contact force를 알려 준다. Fingertip이 물체 표면에서 3.5 cm 안에 있을 때만 센다. 엄지의 force와, 나머지 네 손가락 중 두 번째로 큰 force가 모두 0.5 N에 이르는 첫 step에 gate가 열린다. 엄지만 손잡이에 닿아서는 열리지 않고, 엄지 없이 두 손가락만 눌러도 열리지 않는다. 한 번 열린 gate는 episode가 끝날 때까지 열려 있다. [Eq. 3](https://arxiv.org/pdf/2612.40788v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13)

각 tracking 항에는 고정된 weight와, gate가 바꾸는 trust 값이 있다.

| Tracking 항과 weight | Contact 전 trust | Contact 후 trust |
| --- | --- | --- |
| Wrist position, 0.05 | 1 | 0.1 |
| Wrist rotation, 0.05 | 1 | 0.1 |
| Object position, 1.5 | 0 | 0.1 |
| Object linear velocity, 1.0 | 0 | 1 |
| Object angular velocity, 1.0 | 0 | 0.8 |

Velocity target은 reference object trajectory를 가운데 정렬한 temporal window로 smoothing한 뒤 구한 finite difference다. Window의 길이는 논문에 없다. 새 stage reward는 simulated object가 smoothing한 reference 방향으로 움직인 만큼, 그리고 위로 올라간 만큼 매 step 보상하고, 누적 이동과 누적 상승도 보상한다. 물체를 떨어뜨리거나 contact를 잃거나 pose를 유지하지 못하면 penalty를 준다. [Eq. 6](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.40788v1#page=13) · [부록 A.2](https://arxiv.org/pdf/2612.40788v1#page=12)

어느 단계에도 reference의 finger joint를 따라가게 하는 항은 없다. Finger joint는 action의 base로만 들어간다. 손가락의 모양은 finger residual과, fingertip이 물체를 누르는 압력에 주는 weight 0.35의 contact reward가 만든다. Gate는 한 번 열리면 닫히지 않으므로, 나중에 물체를 놓친 손은 contact 이후의 reward를 그대로 받으면서 contact loss와 drop penalty를 받는다(Eq. 3과 Table 5에 대한 필자의 판단). [§3.2](https://arxiv.org/pdf/2612.40788v1#page=4)

같은 순간 filter의 측정값도 바뀐다. Grasp가 손을 구속하므로 filter는 simulated wrist와 reference wrist 사이의 offset을 읽고, gain은 0.06에 가까워진다. Wrist가 reference에서 2 cm 떨어진 채 유지되면 bias는 약 1.1 cm로 수렴하고 나머지를 residual이 맡는다(필자의 계산). [Eq. 8](https://arxiv.org/pdf/2612.40788v1#page=5)

### 학습 episode는 어디서 시작하는가?

Kettle에 닿은 손도 안정된 grasp를 만들지 못할 수 있고, 실패할 때마다 접근을 처음부터 반복해야 한다. 그래서 6,144개의 병렬 environment가 각자 자신의 rollout에서 상태 하나를 보관한다. Gate가 닫혀 있고, fingertip force가 0.5 N 미만이며, 가장 가까운 fingertip이 표면에서 0.008~0.10 m에 있고, 물체가 아직 정지해 있는 상태여야 한다. Environment는 그중 물체에 가장 가까운 상태를 그 시점의 bias와 함께 남긴다. Episode는 확률 0.5로 보관한 상태에서, 나머지는 첫 reference frame에서 시작하며, 이 확률은 iteration 100에서 240 사이에 0까지 선형으로 줄인다. Reference frame을 시작 상태로 쓰지 않는 이유는, noise가 있는 reference에서는 그 상태가 실현 불가능한 경우가 많기 때문이다. [§3.4](https://arxiv.org/pdf/2612.40788v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.40788v1#page=13)

### Kettle clip은 어떻게 학습하고 채점하는가?

학습은 PPO로 한다. Environment 6,144개, iteration당 environment마다 24 control step, 300 iteration이므로 모두 약 4,400만 control step이다(필자의 계산). Policy는 Isaac Sim 5.1 위의 Isaac Lab 2.3에서 30 Hz로 돈다. Simulation parameter는 학습 내내 고정이며 randomization에 대한 설명은 없다. 보고된 학습 시간은 RTX 4090 한 장에서 task당 31.5분이다. [§4.1](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 A.1](https://arxiv.org/pdf/2612.40788v1#page=12) · [Fig. 3](https://arxiv.org/pdf/2612.40788v1#page=6)

Kettle clip은 마지막 checkpoint로 첫 frame부터 evaluation replica 128개를 돌린다. Kettle이 OptiTrack target에서 10 mm와 1.00 rad 안에 머물면 성공이다. 단일 시점 hand reference에서 DexTrust는 replica의 89.8%가 성공했고, 8-view reference에서는 99.2%였다. Retarget한 reference를 길잡이로 삼는 RL 방법인 REGRIND를 저자들이 재현한 결과는 같은 두 reference에서 0%와 99.2%다. 128개 replica 사이에 무엇이 다른지는 논문에 없다. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 D](https://arxiv.org/pdf/2612.40788v1#page=14)

## 검증 결과

DexYCB는 한 손으로 생활용품을 쥐는 동작을, TACO는 물체의 움직임이 더 복잡한 도구 사용을 담고 있다. 저자들은 C2Dex가 쓴 45개와 30개 sequence를 가져와, 모든 reference를 카메라 한 대의 영상에서 추정하고 sequence와 손마다 policy를 하나씩 학습했다. 각 policy는 첫 frame에서 한 번 평가한다. Simulated object의 trajectory error가 GT object trajectory 대비 0.10 m와 1.00 rad 이하면 성공이므로, 주 결과표의 모든 백분율은 45개 또는 30개 중 몇 개인지를 뜻한다. [§4.1](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 C.1](https://arxiv.org/pdf/2612.40788v1#page=13)

| 환경과 표본 | 비교 조건 | 결과 |
| --- | --- | --- |
| Simulation, DexYCB 45개와 TACO 30개, 단일 시점 reference, XHand | DexTrust와, 같은 손에서 trajectory를 입력으로 받는 baseline 세 개 | DexYCB **36/45**, ConTrack 12, DexMachina 10, SPIDER 10. TACO **13/30**, 같은 순서로 7, 3, 4. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) |
| 같은 sequence, Wuji hand | DexTrust와 300 PPO iteration의 REGRIND | DexYCB **37/45** 대 2. TACO **14/30** 대 1. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 C.2](https://arxiv.org/pdf/2612.40788v1#page=14) |
| 같은 sequence, Inspire와 Sharpa | Inspire의 DexTrust와 C2Dex 영상 pipeline, 후자의 수치는 C2Dex 논문에서 인용. Sharpa의 CHORD | Inspire 37/45와 15/30 대 26/45와 8/30. CHORD는 추정 reference에서 20/45와 7/30, GT에서 36/45와 13/30. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Simulation, DexYCB 45개 task, Wuji hand, 같은 예산 | 구성요소를 하나씩 제거 | 전체 37/45. Reward 전환 제거 28, viewing-ray 범위 제거 29, bias 추정 제거 29, replay 제거 35. [Table 3](https://arxiv.org/pdf/2612.40788v1#page=7) |
| Simulation, ACE-Data-0의 knife, bottle, kettle, Wuji hand, 항목당 replica 128개 | Hand reference를 8-view에서 1-view까지 변경, object는 OptiTrack. DexTrust와 재현한 REGRIND | 세 task 평균 **99.7% → 80.5%** 대 99.0% → 0%. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Task당 학습 시간, RTX 4090 한 장 | Task별로 학습하는 RL 방법 | DexTrust 31.5분. CHORD 1.44시간, ViViDex 2.97시간, ConTrack 5.1시간, REGRIND 6.3시간, DexMachina 8.9시간. [Fig. 3](https://arxiv.org/pdf/2612.40788v1#page=6) |
| Real robot, Tianji arm과 1세대 Wuji Hand, 저자 자체 task 10개 × 10 trial | Baseline 없음 | **76/100**. 네 task에서 10회 중 9회, Stack Blocks와 Cut Tofu는 10회 중 5회. [Table 4](https://arxiv.org/pdf/2612.40788v1#page=7) |

**어느 행이 손을 고정한 비교인가?** Table 1에는 다섯 가지 손이 섞여 있고, 부록은 손이 다른 결과로는 learning method의 효과를 분리할 수 없다고 적는다. 손과 입력 reference가 모두 같은 비교는 두 가지 손에 있다. XHand에서는 baseline 세 개가 DexTrust보다 DexYCB 45개 중 24~26개 뒤진다. Wuji의 baseline은 같은 300 PPO iteration으로 학습한 REGRIND 하나이고, Fig. 3이 REGRIND에 대해 보고한 6.3시간이 이 실행의 시간인지는 논문에 없다. Inspire에서는 C2Dex 행이 손과 sequence를 공유하지만, 45개 중 26개라는 값은 C2Dex 논문에서 인용한 것이고 그 pipeline 자체의 reconstruction에서 나온 것이어서 learner와 함께 reference도 달라진다. Trajectory를 입력으로 받는 baseline 중 가장 강한 CHORD는 DexTrust가 쓰지 않은 Sharpa hand에서 평가됐다. 부록은 저자들이 어느 baseline 행을 직접 재현했는지 밝히지 않는다. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 C.2](https://arxiv.org/pdf/2612.40788v1#page=14)

**Reference noise는 얼마를 깎는가?** GT 행과 추정 행에서 손이 같은 baseline은 다섯 개이고, GT를 추정값으로 바꾸면 각각 DexYCB에서 12~19개 sequence를 잃는다. 예를 들어 ConTrack은 31 → 12, CHORD는 36 → 20이다. DexTrust에는 GT 행이 없어서 noise가 DexTrust 자신에게서 얼마를 깎는지는 이 표로 알 수 없다. 추정값에서 얻은 DexYCB 36~37개는 모든 GT 행과 같거나 그보다 많지만, TACO에서는 30개 중 13~15개만 성공한다. 학습 없이 sampling으로 최적화하는 SPIDER는 22에서 10으로 떨어진다. [MorphMPC는 선별된 hand–object dataset의 demonstration에서 contact를 계획하는 controller를 SPIDER와 비교했고](/paper/p/2612.07741/), 이 표는 같은 baseline에 단일 시점 추정값을 넣었을 때의 결과를 보여 준다. [Table 1](https://arxiv.org/pdf/2612.40788v1#page=6)

**각 구성요소는 얼마를 기여하는가?** 각 조건은 같은 300 iteration 예산으로 task당 한 번 학습했다. Reward 전환, viewing-ray 범위, bias 추정 중 하나를 빼면 45개 중 8~9개를 잃는다. Replay를 빼면 2개를 잃는다. 전체 방법에서 손만 바꿔도 성공 수가 1개 달라지고 seed는 보고되지 않았으므로, 2개 차이는 실행 간 변동 안에 있을 수 있다(필자의 판단). 두 번째 분석은 42개 task 중 2.20초 안에 5 cm 이상 들어 올린 상태를 유지한 task 수를 센다. 전체 방법 34개, 앞의 세 가지 제거 조건 27~28개, replay 제거 33개다. 저자들은 이 곡선이 training convergence를 측정하지 않는다고 적었고 논문에는 learning curve가 없으므로, replay가 수렴을 앞당긴다는 설명은 하나의 학습 예산에서 얻은 결과에 기대고 있다. [Table 3](https://arxiv.org/pdf/2612.40788v1#page=7) · [부록 E.2.1](https://arxiv.org/pdf/2612.40788v1#page=16)

**View 수를 바꾸는 실험은 무엇을 바꾸는가?** Hand reference만 바꾼다. Object reference와 채점 target은 모든 열에서 OptiTrack 값이므로, 이 실험은 물체가 정확할 때 hand error를 얼마나 견디는지를 잰다. 그 범위 안에서는 대비가 크다. 세 task 평균으로 REGRIND는 같은 예산에서 8-view일 때 99.0%에 이르지만 1-view일 때는 0%다. 그런데 DexTrust의 성공률은 측정된 hand error를 따라가지 않는다. Kettle에서 wrist error가 81.1 mm인 1-view reference는 89.8%이고, 4.5 mm인 5-view reference는 74.2%다. 부록의 teacup task에서는 4-view가 28.9%, 1-view가 75.0%이고, 저자들은 wrist와 fingertip error로는 이 하락을 설명할 수 없다고 적었다. 이 error는 8-view triangulation을 기준으로 잰 값이어서 독립적인 GT가 아니다. ACE task 일곱 개에서 1-view 성공률은 57.0%부터 100%까지 퍼져 있다. [Table 2](https://arxiv.org/pdf/2612.40788v1#page=6) · [부록 B.2](https://arxiv.org/pdf/2612.40788v1#page=13) · [Table 8–9](https://arxiv.org/pdf/2612.40788v1#page=15)

{% assign errors = page.figures[2] %}{% include paper-figure.html figure=errors lang="ko" %}

**어떤 error가 큰지에 따라 성공이 달라지는가?** 저자들은 Wuji의 45개 task를 평균 hand rigid error 기준으로 세 묶음으로 나누고, finger residual 기준으로도 따로 나눴다. Hand error가 가장 큰 묶음의 성공률은 80.0%다. Finger residual 기준으로는 가장 낮은 묶음이 100%, 나머지 두 묶음이 각각 73.3%다. 손의 위치는 wrist에서 보정하고 noise가 있는 finger pose는 강제하지 않는다는 설계와 맞는 결과다. 저자들은 이것이 통제된 noise sweep이 아니라 task 간의 연관이라고 적었다. [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.40788v1#page=8)

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="ko" %}

**Hardware 실험은 무엇을 보여 주는가?** 저자들은 일상 task 열 개마다 GoPro로 30 fps demonstration 하나를 찍고, 같은 추정기로 reference를 만들어 simulation에서 학습한 뒤 policy를 Tianji arm과 1세대 Wuji Hand로 옮겼다. 배포된 policy는 proprioception, reference trajectory, fingertip contact force를 관측하며 100 trial 중 76회 성공했다. 정해진 동작을 모두 마쳐야 성공으로 센다. 예를 들어 Cut Tofu는 두부가 두 조각 이상으로 나뉘고 칼이 탁자에 다시 놓여야 한다. Hardware에는 baseline이 없고, 실물 손에서 fingertip force를 어떻게 측정하는지, trial마다 물체를 어떻게 놓았는지, 누가 성공을 판정했는지는 논문에 없다. [§4.5](https://arxiv.org/pdf/2612.40788v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.40788v1#page=7) · [부록 F](https://arxiv.org/pdf/2612.40788v1#page=17)

## 추가 분석

DexTrust는 영상에서 얻은 reference를 신뢰도가 서로 다른 여러 신호의 묶음으로 보고, reward가 그중 무엇을 따를지를 로봇 자신의 touch로 바꾼다. 다른 연구로 가져갈 부분은 역할 분담이다. 카메라 ray 방향의 wrist offset처럼 느리고 차원이 낮은 오차는 filter를 거쳐 action base에 넣고, frame별 object rotation이나 finger 모양처럼 빠르고 noise가 큰 양은 tracking reward에서 뺀다. 손을 고정한 행과 ablation은 45개 sequence 규모에서 reward 전환과 wrist 보정을 뒷받침한다. 각 error의 크기에 따라 이득이 어떻게 달라지는지는 보여 주지 않는다.

**한계(저자).** 부록은 손이 다른 행으로는 learning method를 분리할 수 없고, offset 통계가 모든 sequence에 일정하고 제거 가능한 offset이 있음을 입증하지는 않는다고 적는다. 본문은 error 수준별 묶음을 task 간의 연관이라고 부른다. [부록 C.2](https://arxiv.org/pdf/2612.40788v1#page=14) · [부록 E.1](https://arxiv.org/pdf/2612.40788v1#page=15) · [§4.3](https://arxiv.org/pdf/2612.40788v1#page=7)

**한계(필자의 판단).** 어떤 결과에도 seed나 구간이 없고, DexTrust를 GT trajectory로 돌린 결과가 없다. ACE 실험은 물체를 정확하게 둔 채 진행됐고, 방법은 물체의 CAD model을 전제하며, hardware 실험에는 baseline이 없다. Project page가 연결한 GitHub repository에는 2026-12-25에 확인했을 때 page 파일만 있었다. [Project page](https://haoxuanxu1024.github.io/DexTrust/) · [Repository](https://github.com/HaoxuanXU1024/DexTrust)

**확인 제안.** DexYCB의 GT trajectory에서 출발해 크기를 아는 오차를 넣는다. Viewing ray 방향의 wrist offset, finger joint의 perturbation, object rotation의 jitter다. 전체 방법과 각 ablation을 한 손에서 여러 seed로 학습하고 error 크기에 대한 성공률을 그린다. 그러면 Fig. 5(a)의 연관을 통제된 곡선으로 바꿀 수 있고, 0.5 N gate와 20 cm의 ray 범위가 어디서부터 부족해지는지도 볼 수 있다.

### 관련 논문

- [ConAct가 사람 영상에서 contact intensity를 배우고 fingertip force를 재지 않은 채 실행하는 방법](/paper/p/2612.09925/)
- [TacMimic이 simulated contact force를 학습에만 쓰고 tactile 입력 없이 Wuji Hand 2로 펜을 돌리는 방법](/paper/p/2612.30622/)
