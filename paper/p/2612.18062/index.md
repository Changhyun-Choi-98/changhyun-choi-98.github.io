---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexGS: Learning Dynamic Dexterous Grasping via Large-Scale Reverse Trajectory Pre-Training"
description: "With DexGS pretraining and 25% of RealDex demonstrations, 7.83% of simulated grasps passed both hold and geometry tests versus 5.02% with full data from scratch."
paper_id: "arxiv:2612.18062"
permalink: /paper/p/2612.18062/
comment_id: paper-2612.18062
date: '2026-12-14'
published_on: '2026-12-11'
language: en
comments: true
authors: ["Fuqiang Zhao", "Wenjun Zhu", "Qian Liu"]
affiliations: ["Department of Computer Science and Technology, Dalian University of Technology"]
venue: "Accepted to IEEE Robotics and Automation Letters (2026), according to the authors"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18062v1
aliases: ["DexGS", "Reverse Trajectory Strategy", "RSPolicy", "MotionNet", "RealDex", "DexGraspNet"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.18062v1
  - label: Reverse policy code and checkpoint
    url: https://github.com/wmtlab/DexGS/tree/main/reverse-trajectory
  - label: DexGS trajectories
    url: https://huggingface.co/datasets/fffffq00/DexGS
summary: "DexGS turns simulated retreats from verified grasps into training data for approaching objects. With a quarter of the RealDex demonstrations, the pretrained model matched the full-data baseline on holding the object and raised the share that also passed the trajectory check from 5.02% to 7.83% in simulation."
summary_ko: "DexGS는 물체를 안정적으로 잡은 손이 물러나는 과정을 시뮬레이션하고, 그 순서를 뒤집어 접근 동작을 학습한다. 시뮬레이션에서 사전학습 후 RealDex 시연 25%를 쓴 모델은 전체 시연으로 처음부터 학습한 모델과 파지 유지율이 같았고, 접근 경로까지 검사하면 성공률이 5.02%에서 7.83%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.dataset, artifact.policy, artifact.dataset-release, artifact.training-recipe, goal.sample-efficiency]
featured_tags: [eefmodel.shadow-dexterous-hand, task.grasping, trainstage.pretraining, task.handover, armmodel.ur10e]
conditions:
  - label: "RSPolicy · two retreat targets from verified DexGraspNet grasps · contact penalties and joint limits"
    source: "§II-A–E, Fig. 2, Tables I–III, §III-A and Fig. 3"
    tags: [methodrole.proposed-method, backbone.mlp, learning.online-rl, evalenv.simulation, bench.maniskill3, sim.sapien, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, morphology.five-finger, task.reaching, task.grasping, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, metric.training-time, metric.success-rate, statistics.multiple-seeds, statistics.confidence-interval, goal.compute-efficiency]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, granularity.per-link, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "ForwardPolicy · same architecture, PPO settings and constraints, forward grasp reward"
    source: "§III-A, Fig. 3 and Table III"
    tags: [methodrole.baseline, backbone.mlp, learning.online-rl, evalenv.simulation, bench.maniskill3, sim.sapien, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, morphology.five-finger, task.reaching, task.grasping, exposure.held-out, unseen.unseen-object, metric.training-time, metric.success-rate, statistics.multiple-seeds, statistics.confidence-interval]
  - label: "DexGS release · 5,188,573 retained retreats · per-link force vectors follow the action"
    source: "§II-F, Fig. 2c, DexGS dataset card, metadata.json and filter_report.txt"
    tags: [resourcerole.introduced, resourcerole.training-source, datasource.synthetic-data, datasource.simulation-data, collectionmethod.synthetic-generation, collectionmethod.policy-rollouts, dataunit.trajectory, dataunit.episode, frame.object-frame, eefmodel.shadow-dexterous-hand, bench.maniskill3, sim.sapien, annotation.force-label, annotation.success-label, metric.sample-count, release.open-data, access.public-download]
    sensors:
      - [modality.force-torque, granularity.per-link, signal.3d-force, origin.simulated, stage.data-collection]
      - [modality.proprioception, origin.simulated, stage.data-collection]
  - label: "Public reverse-policy training recipe · MLP checkpoint, environment and replay tools"
    source: "Authors’ reverse-trajectory README, scripts/train.py and checkpoints/mlp_reverse_grasp"
    tags: [methodrole.proposed-method, backbone.mlp, release.open-code, release.training-code, release.open-weights, release.simulator-assets, access.public-download, repro.environment-spec, repro.hyperparameters, bench.maniskill3, sim.sapien, eefmodel.shadow-dexterous-hand]
  - label: "Object-relative wrist pose coverage · 4,000 samples each from DexGS and RealDex"
    source: "§III-B and Table IV, Shadow Hand datasets"
    tags: [protocol.offline-evaluation, eefmodel.shadow-dexterous-hand, dataquality.coverage, dataquality.diversity, frame.object-frame, dataunit.trajectory, metric.sample-count]
  - label: "GraspXL · 4,000 approach starts scored against a uniform reference"
    source: "§III-B and Table IV, Allegro Hand comparator"
    tags: [methodrole.baseline, protocol.offline-evaluation, eefmodel.allegro-hand, dataquality.coverage, dataquality.diversity, frame.object-frame, dataunit.trajectory, metric.sample-count]
  - label: "MotionNet from scratch · all RealDex demonstrations · target grasp supplied"
    source: "§III-C.1–2 and Table V, RealDex (Scratch)"
    tags: [methodrole.baseline, learning.imitation-learning, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.teleoperation, backbone.transformer, task.grasping, eefmodel.shadow-dexterous-hand, action.joint-position, action.cartesian-pose, evalenv.simulation, sim.sapien, resourcerole.training-source, resourcerole.evaluation-source, exposure.held-out, protocol.automated-scoring, metric.success-rate]
  - label: "Goal-conditioned MotionNet · 800 DexGS epochs then 25%, 50% or 100% of RealDex"
    source: "§III-C.1–2 and Table V, DexGS to RealDex"
    tags: [methodrole.proposed-method, family.action-model, backbone.transformer, adapt.architecture-reuse, learning.imitation-learning, trainstage.pretraining, trainstage.fine-tuning, datasource.synthetic-data, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.teleoperation, resourcerole.fine-tuning-source, dataquality.downstream-utility, task.grasping, eefmodel.shadow-dexterous-hand, action.joint-position, action.cartesian-pose, evalenv.simulation, sim.sapien, exposure.held-out, protocol.automated-scoring, metric.success-rate]
  - label: "Synthetic pretraining alone · RealDex test grasps without demonstration fine-tuning"
    source: "§III-C.2 and Table V, DexGS (Pre-train only)"
    tags: [methodrole.ablation, backbone.transformer, trainstage.pretraining, datasource.simulation-data, exposure.zero-shot, task.grasping, eefmodel.shadow-dexterous-hand, evalenv.simulation, sim.sapien, metric.success-rate]
  - label: "Nested pretraining sets of 100, 200 and 500 objects · 200,000 updates each"
    source: "§III-C.3 and Table VI"
    tags: [methodrole.ablation, probe.controlled-ablation, dataquality.data-scaling, trainstage.pretraining, trainstage.fine-tuning, task.grasping, eefmodel.shadow-dexterous-hand, evalenv.simulation, sim.sapien, metric.success-rate]
  - label: "Goal-free MotionNet CVAE · add a latent branch to the 100% checkpoint and retrain all parameters"
    source: "§III-D, pp. 6–7, combined DexGS and RealDex training"
    tags: [methodrole.proposed-method, family.action-model, backbone.transformer, lineage.pretrained, adapt.architecture-reuse, adapt.module-addition, adapt.full-fine-tuning, trainstage.co-training, datasource.synthetic-data, datasource.real-world-data, datasource.human-demonstrations, dataunit.trajectory, transfer.sim-to-real, inference.stochastic, inference.sampling]
  - label: "Real tabletop lifts · one validated approach from 128 candidates · six YCB objects"
    source: "§III-D, Eqs. 2–4 and Fig. 4"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur10e, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, morphology.five-finger, task.grasping, scenario.tabletop, transfer.sim-to-real, inference.sampling, action.cartesian-pose, action.joint-position, execution.action-chunking, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.point-cloud, origin.derived, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real handover · online generation without the simulation filter · moving and stationary objects"
    source: "§III-D, Eqs. 2–4 and Fig. 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur10e, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, morphology.five-finger, task.grasping, task.handover, transfer.sim-to-real, inference.sampling, action.cartesian-pose, action.joint-position, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.point-cloud, origin.derived, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real handover · terminal finger extrapolation only · E = 0, 4 or 8"
    source: "§III-D, Eqs. 2–4 and Horizon Ablation, 15 attempts per setting"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, armcount.single-arm, armmodel.ur10e, eefmodel.shadow-dexterous-hand, task.handover, task.grasping, action.joint-position, execution.open-loop, metric.success-rate]
    sensors:
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
figures:
  - image: /paper/p/2612.18062/images/dexgs-reverse-trajectory.webp
    alt:
      en: "A hand holding a yellow object, two retreat goals, the PPO observation and reward loop, and four paths through the filtering step."
      ko: "노란 물체를 쥔 손과 두 후퇴 목표, PPO의 관측과 보상, 필터링을 거치는 네 가지 경로."
    caption:
      en: "Start at the grasp in panel a. The nearby waypoint helps the fingers clear the object before the hand moves toward a point on the sphere. Each color in panel c follows a different path. Figure by Fuqiang Zhao and colleagues."
      ko: "a에서 물체를 쥔 자세가 출발점이다. 가까운 목표를 향해 손을 빼고 나면 구면 위의 점을 향해 이동한다. c에서 색깔마다 경로가 다르다. Fuqiang Zhao 외 저자들의 원문 그림."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.18062v1#page=2
  - image: /paper/p/2612.18062/images/dexgs-moving-mug.webp
    alt:
      en: "A person moves a dark mug by its handle as the Shadow Hand reaches around the body. Below, the robot grasps a curved object in three orientations."
      ko: "사람이 손잡이를 잡고 어두운 색의 컵을 옮기자 Shadow Hand가 컵 몸통을 감싼다. 아래에는 굽은 물체를 세 방향으로 잡은 모습이 보인다."
    caption:
      en: "Follow the green mug and red hand markers across the top row. The model updates the reach as the mug moves. The bottom row shows three orientations of another object. Figure by Fuqiang Zhao and colleagues."
      ko: "윗줄에서 컵의 초록색 점과 손의 빨간색 점을 따라가 보자. 컵의 위치가 바뀌는 동안 모델도 접근 경로를 갱신한다. 아랫줄은 다른 물체 하나를 세 방향으로 잡은 장면이다. Fuqiang Zhao 외 저자들의 원문 그림."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18062v1#page=7
  - image: /paper/p/2612.18062/images/dexgs-policy-comparison.webp
    alt:
      en: "Orange and purple learning curves over environment steps above three forward-policy grasps with joints circled in red."
      ko: "환경 스텝에 따른 주황색과 보라색 학습 곡선 아래에 정방향 policy의 파지 세 가지와 빨간 원으로 표시한 관절이 보인다."
    caption:
      en: "Orange tracks retreat success and purple tracks the forward task. The bands are smoothed bootstrap 95% intervals over five seeds. The red circles illustrate extreme finger postures that a success curve alone can hide. Figure by Fuqiang Zhao and colleagues."
      ko: "주황색은 후퇴, 보라색은 정방향 과제의 성공률이다. 음영은 seed 5개에서 구하고 평활화한 bootstrap 95% 신뢰구간이다. 빨간 원을 보면 성공률 곡선만으로는 알아보기 힘든 손가락 과신전이 보인다. Fuqiang Zhao 외 저자들의 원문 그림."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.18062v1#page=4
  - image: /paper/p/2612.18062/images/dexgs-tabletop-lifts.webp
    alt:
      en: "Three tabletop approaches shown in six frames each, with three more lifts to the right of the dashed line and success counts for all six objects."
      ko: "탁상 물체 세 개에 접근하는 여섯 프레임씩의 영상과 점선 오른쪽의 다른 세 물체 들기 결과, 물체별 성공 횟수."
    caption:
      en: "The dashed line separates different objects. Read each side from top to bottom for the six lift counts, 5, 4, 4 and 4, 3, 5 out of five. Each physical attempt executes one screened trajectory. Figure by Fuqiang Zhao and colleagues."
      ko: "점선 양쪽은 서로 다른 물체다. 위에서부터 왼쪽은 다섯 번 중 5·4·4회, 오른쪽은 4·3·5회 성공했다. 실물에서는 시도마다 검증을 거친 경로 하나를 실행했다. Fuqiang Zhao 외 저자들의 원문 그림."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18062v1#page=7
---

## At a Glance

- **Problem.** A database can tell a robot exactly how to hold a mug while leaving every motion up to that grasp unspecified. A policy searching for both the approach and the final pose can learn to bend fingers against their limits.
- **Contribution.** DexGS supplies about five million approaches for a Shadow Hand across 5,355 objects. The authors test how many real demonstrations a trajectory model still needs after pretraining on a subset.
- **Novelty.** A reinforcement learning policy starts in a verified grasp, withdraws past a nearby waypoint and opens the hand in free space. Reading the surviving poses in reverse gives different approaches with the same endpoint.
- **Evidence.** Given the target grasp in simulation, pretraining followed by 25% of RealDex raised six-direction safe success from 5.02% to 7.83% against training from scratch on all demonstrations. Both held the object 36.20% of the time.
- **Limitation.** The physical robot used a separately adapted model trained with all the demonstrations, a known object mesh and an extra finger-closing command. The 25% result comes from simulation.

{% assign synthesis = page.figures[0] %}
{% include paper-figure.html figure=synthesis lang="en" %}

## Mechanism

### How to turn one grasp into four approaches

Imagine sliding an open hand around the body of a mug. Even with a good final pose, a finger can catch the rim on the way in. A static grasp dataset tells us where that finger ends up. In a complementary use of the same source, [FIRMGrasp checks how well DexGraspNet grasps tolerate lower friction](/paper/p/2607.25049/). DexGS takes the final pose as given and asks how the fingers could get there. [Fig. 1 and §I](https://arxiv.org/pdf/2612.18062v1#page=1)

The Reverse Trajectory Strategy (RTS) starts the simulator with the hand already wrapped around the object. A nearby waypoint lies 10–40 cm from the hand base along the approach axis, with up to 45° of angular variation. Moving toward it lets the fingers clear the local shape. The next waypoint lies on a sphere of radius 1 m around the object. Choosing both points afresh on each of four rollouts lets a single grasp produce several ways to arrive. In the forward direction, the first part of a retreat becomes the delicate last part of closing in. [§II-A](https://arxiv.org/pdf/2612.18062v1#page=2)

**What the retreat policy learns.** RSPolicy controls a floating Shadow Hand in ManiSkill3 with SAPIEN physics. Its 279 inputs include the 24 joint positions, velocities, forces and action values, the hand base and goal, directions and distances to the object, and normalized forces for 23 links and 60 self-collision pairs. PPO updates a four-layer MLP with hidden widths 512, 512, 256 and 256 using 1,024 parallel environments. The paper specifies ReLU. The [released training example](https://github.com/wmtlab/DexGS/tree/main/reverse-trajectory) uses a residual network with LayerNorm and ELU, a distinction worth keeping when reproducing the learning curve. [Table II and §II-E](https://arxiv.org/pdf/2612.18062v1#page=3)

Why would the hand release the object before pulling away? When the simulator detects collision forces, Equation 1 switches off the bonuses for distance, direction, reaching and opening. Force penalties remain active. Once the mean distance from hand contact points to the object reaches 10 cm, progress toward the active waypoint can earn reward. Reaching the first waypoint switches the target to the second. [Equation 1 and Table I](https://arxiv.org/pdf/2612.18062v1#page=3)

For training success the open hand must stay still within 2 cm of the second target for ten consecutive steps. Contact above 10 N or a joint speed above 10 rad/s ends an episode early. A violation or timeout earns −1, with a horizon of 200 steps. The subsequent dataset filter checks the **first** target and force limit, drops frames beyond 1 m and removes extreme sequence lengths. Each retained rollout counts once, even if it contains many possible training windows. [§II-B](https://arxiv.org/pdf/2612.18062v1#page=3) · [§II-F](https://arxiv.org/pdf/2612.18062v1#page=4)

### Which end of the file is the grasp?

The paper rounds the source to 1.32 million grasps, or 5.28 million rollouts. The released dataset card lists 1,315,112 grasps and 5,260,448 rollouts. The [release report](https://huggingface.co/datasets/fffffq00/DexGS/blob/main/filter_report.txt) counts 5,188,573 trajectories after trimming idle tails and retaining lengths of 54–200 steps. The first row of each episode is the verified grasp. For an episode with L actions, take the L pre-action poses, append the separately stored terminal pose, then reverse the L + 1 states together. The authors also suggest trimming the distant part beyond 0.8 m before reversal to avoid residual wrist rotation. [HDF5 layout and reading example](https://huggingface.co/datasets/fffffq00/DexGS)

| Recorded quantity | Shape per step | Interpretation |
| --- | --- | --- |
| `root_pose` | 7 | Position and a scalar-first quaternion in the object frame, before the action |
| `qpos` | 24 | Joint angles in the released URDF order at that same instant |
| `force_on_obj`, `force_self_collision` | 23 × 3 and 60 × 3 | Simulated force vectors in newtons following the action |

These timings matter if a reader wants force supervision. A stored force describes what happened **after** a retreat command. Reversing a pose sequence gives an approach path, but the load produced by closing along that path remains unmeasured. The [collection metadata](https://huggingface.co/datasets/fffffq00/DexGS/blob/main/metadata.json) gives 20 Hz control and 100 Hz physics for this simulation.

### Following the mug as the person moves it

In the top row of Figure 5, a person holds the handle and moves the mug underneath the open hand. For the training comparison in Table V, MotionNet would receive a desired final grasp. Here the robot has to choose where to put its fingers while tracking the mug. The authors start from the MotionNet checkpoint fine-tuned on **100% of RealDex**, remove the target-grasp input and turn the model into a goal-free conditional variational autoencoder (CVAE). [§III-D](https://arxiv.org/pdf/2612.18062v1#page=6)

The model keeps the PointNet object encoder, separate state encoding, Transformer decoder and action head. During training, a new encoder reads future approach frames and predicts a latent distribution. A KL loss regularizes this posterior toward the standard normal distribution used for sampling at inference. All parameters are updated on about 250,000 synthetic trajectories combined with the full RealDex training data. The paper leaves the exact prediction chunk length, latent width and KL weight unspecified. The public MLP checkpoint runs the retreat policy. [§III-D, continued](https://arxiv.org/pdf/2612.18062v1#page=7) · [Released checkpoint](https://github.com/wmtlab/DexGS/tree/main/reverse-trajectory/checkpoints/mlp_reverse_grasp)

{% assign handover = page.figures[1] %}
{% include paper-figure.html figure=handover lang="en" %}

A single camera sees only part of the mug. FoundationPose estimates its 6D pose at about 6 Hz, letting the system align the known YCB mesh and sample a complete point cloud, including the hidden side. At each handover step the generator uses the current object state, hand proprioception and a latent sample to predict hand-base poses and joint angles. Frame-by-frame inverse kinematics converts each base pose into joint targets for the six-axis UR10e. The arm and 24-DoF Shadow Hand receive commands at 5 Hz. The next observation can redirect the reach as the mug moves. [§III-D and Fig. 5](https://arxiv.org/pdf/2612.18062v1#page=7)

How does the robot tell when to stop reaching? Training sequences repeat their final frame across the last prediction chunk, so the model learns to predict almost constant angles near the grasp without a stop label. When joint-angle variance in the current chunk falls below 0.0001, the controller holds the arm still and uses the last five increments of the previous chunk to close the fingers further. Looking back matters because the current prediction already contains very little motion. [Equations 2–4](https://arxiv.org/pdf/2612.18062v1#page=6)

For each joint, the controller averages the absolute increments and takes the direction from a vote over their signs. For illustration, increments of +2, +1, +1, −1 and 0 milliradians give a mean magnitude of 1 and a positive vote. With extrapolation horizon E = 8, the target is 8 milliradians beyond the **measured** angle, clipped to the joint limits and reached by interpolation. The hand can now press inward even if the learned motion ended at light contact. This final adjustment runs open loop, so a slip cannot trigger a correction through touch. The paper gives no retry rule or separate score for the pictured mug.

## Evidence

### What improved in the synthesis policy?

On a single RTX 4090 the authors report 5.3 hours of training for RSPolicy and 12.4 hours for ForwardPolicy, which was still unstable. On unseen RealDex objects the share of generated trajectories passing the validity filter rose from 68.1% to 89.2%. Among retained sequences, the average fraction of joints within 5% of a limit per frame fell from 67.9% to 23.3%. Architecture, PPO settings and safety constraints matched. ForwardPolicy used a forward reaching reward, so the comparison includes both the change of direction and the two-waypoint reward design. [Fig. 3 and Table III](https://arxiv.org/pdf/2612.18062v1#page=4) · [§III-A](https://arxiv.org/pdf/2612.18062v1#page=5)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="en" %}

The authors also compare 4,000 starts per dataset in the object frame. The proportion with another sample within 5° is 17.8% in DexGS and 73.4% in RealDex. Both use the Shadow Hand. GraspXL uses the Allegro Hand and comes closer to uniform coverage of approach directions, yet leaves larger gaps in wrist rotation. A hand can approach from the same direction with its palm turned several ways. Sampling both measures catches that distinction. [Table IV](https://arxiv.org/pdf/2612.18062v1#page=5)

### Why 36.20% appears twice

Table V fixes the goal-conditioned MotionNet architecture. Pretraining uses about 250,000 trajectories from 200 randomly selected objects for 800 epochs. RealDex contains 4,971 demonstrations across 52 objects. Fine-tuning and the scratch baseline each run for 1,000 epochs with batch size 640 and the same optimizer settings. The smaller demonstration sets give fewer batches per epoch, and pretraining itself costs extra updates. [§III-C.1](https://arxiv.org/pdf/2612.18062v1#page=5)

Each simulation starts at the held-out demonstration’s initial hand-base pose with all 24 joints open. The demonstration supplies its final grasp as the goal. SAPIEN checks whether the predicted grasp holds the object against gravity in all six directions (Succ6). A second test examines every frame of each successful trajectory. If the hand penetrates the object mesh by 1 cm or more even once, the grasp still counts toward raw success (SR) but fails the geometric test. Safe success (SSR) is the share of **all** trials passing both tests. The authors give percentages without a test rollout count. [Metrics](https://arxiv.org/pdf/2612.18062v1#page=5) · [Table V](https://arxiv.org/pdf/2612.18062v1#page=6)

| RealDex test in SAPIEN · Succ6 | Hold (SR) | Geometry pass among holds | Both (SSR) |
| --- | ---: | ---: | ---: |
| Scratch, all demonstrations | 36.20% | 13.86% | 5.02% |
| DexGS alone | 47.40% | 15.50% | 7.35% |
| DexGS then 25% | 36.20% | 21.64% | 7.83% |
| DexGS then 50% | 38.80% | 27.83% | 10.80% |
| DexGS then 100% | 36.60% | 34.83% | 12.75% |

Both the 25% model and the full-data scratch baseline held the object in 36.20% of trials, but the share of those holds passing the geometry check rose from 13.86% to 21.64%. Multiplying each conditional percentage by 0.362 gives 5.02% and 7.83% after rounding, a gap of **2.81 percentage points** in Table V. Synthetic training alone produces the most holds. Fine-tuning with all demonstrations produces the most holds with a clean approach under this threshold. The ranking depends on what counts as a usable grasp.

[Table VI](https://arxiv.org/pdf/2612.18062v1#page=6) asks whether more object shapes help under a fixed budget of 200,000 pretraining updates. Expanding nested sets from 100 to 200 to 500 objects, then using all demonstrations, gives Succ6 SSR of 9.8%, 10.7% and 10.9%. The middle run sees about 515 epochs of synthetic data. That explains why the 200-object row answers a different question from the 800-epoch run above.

### Which trajectories reached the real robot?

| UR10e and Shadow Hand · object pose from one camera | What changed before execution | Physical results |
| --- | --- | --- |
| [Tabletop lift, Fig. 4](https://arxiv.org/pdf/2612.18062v1#page=7) | Screen 128 sampled paths in SAPIEN for collisions and kinematic feasibility, execute one | Six objects × five attempts, 25/30 stable lifts (83.3%, Wilson 95% CI 66.4–92.7%) |
| [Handover, Fig. 5](https://arxiv.org/pdf/2612.18062v1#page=7) | Regenerate online in free space without the simulation screen | Nine objects × twelve attempts, 82/108 successful handovers (75.9%, Wilson 95% CI 67.1–83.0%) |
| [Handover horizon ablation](https://arxiv.org/pdf/2612.18062v1#page=7) | Vary only the final extrapolation, E = 0, 4 or 8 | Five objects × three attempts per condition, 2/15, 6/15 and 11/15 |

{% assign lifts = page.figures[3] %}
{% include paper-figure.html figure=lifts lang="en" %}

Each object in the main handover test had three moving attempts and nine static ones. Only 27 of the 108 attempts involved tracking motion. The pooled rate cannot tell us how often a moving mug was caught. In the separate horizon test the authors attribute the low score at zero to objects slipping after light contact. They capped E at eight to limit excessive force. The ablation measures the contribution of extra closure to this setup. No corresponding hardware trial varies the demonstration fraction. [§III-D and §IV](https://arxiv.org/pdf/2612.18062v1#page=7)

## Further Analysis

The useful idea in DexGS is to reuse a verified endpoint while varying how the fingers reach it. The same separation suggests evaluating the path into contact and the ability to support a load independently.

In a separate MuJoCo test of one phone grasp from the released data, I reduced the fingertip error from 3.44 mm to 0.01 mm and lost contact at the middle link of the thumb. A cross-section in my Work Log shows [why the phone slipped as the fingertips moved closer to their targets](/work-log/dexgs-last-frame/).

**Limitation (authors).** Near-contact deceleration and compliance remain open problems, and the controller still needs a known mesh and open-loop finger extrapolation. [§IV](https://arxiv.org/pdf/2612.18062v1#page=7)

**Proposed check.** With the same approach up to the plateau, compare no extra motion, E = 8 and a tactile force stop, recording stable lifts, slip and peak force per finger to see what the additional closure costs.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 컵을 안정적으로 잡은 손의 자세를 알아도, 손가락이 컵 가장자리에 걸리지 않게 다가가는 경로는 따로 찾아야 한다. 접근 경로와 최종 자세를 한꺼번에 탐색하면 손가락 관절을 한계까지 꺾는 동작도 나온다.
- **기여.** DexGS는 물체 5,355개에 Shadow Hand가 접근하는 궤적 약 500만 개를 제공한다. 저자들은 이 중 일부로 사전학습한 모델에 실제 시연이 얼마나 더 필요한지 확인했다.
- **Novelty.** 이미 파지가 검증된 자세에서 출발해 가까운 목표를 지나 물체에서 손을 빼고, 멀리서 손을 펴도록 강화학습한다. 걸러낸 궤적을 거꾸로 읽으면 여러 경로로 접근해 같은 파지로 끝나는 시연이 생긴다.
- **검증.** 시뮬레이션에서 최종 파지를 지정하고 여섯 방향으로 물체를 유지하는지 보니, RealDex 시연 전체로 처음부터 학습한 모델과 사전학습 후 25%만 쓴 모델의 유지율은 모두 36.20%였다. 접근 경로의 관통 깊이까지 검사한 성공률은 5.02%에서 7.83%로 올랐다.
- **한계.** 실물 로봇은 전체 시연을 사용한 모델을 별도로 개조해 학습했다. 물체의 3D mesh를 미리 알아야 하며, 파지 직후 손가락을 더 닫는 명령도 필요했다.

{% assign synthesis = page.figures[0] %}
{% include paper-figure.html figure=synthesis lang="ko" %}

## 작동 원리

### 하나의 파지에서 네 가지 접근 경로를 얻는 법

손을 벌려 컵 몸통을 감싸려는데 손가락 한 개가 컵 입구에 걸린다고 해 보자. 정적 파지 데이터는 이 손가락이 마지막에 어디에 있어야 하는지 알려 준다. 같은 DexGraspNet 자료를 쓴 [FIRMGrasp는 마찰이 작아져도 그 자세로 물체를 지탱할 수 있는지 평가한다](/paper/p/2607.25049/). DexGS는 최종 자세를 고정한 다음, 손가락이 어떤 경로를 거쳐 그 위치에 도달할 수 있는지 묻는다. [Fig. 1과 §I](https://arxiv.org/pdf/2612.18062v1#page=1)

저자들이 제안한 Reverse Trajectory Strategy(RTS)는 시뮬레이터에서 손이 물체를 쥔 상태로 시작한다. 첫 번째 목표는 손의 기준점인 hand base에서 접근 축을 따라 10~40 cm 떨어진 곳에 둔다. 매번 같은 직선을 따라가지 않도록 방향은 최대 45°까지 바꾼다. 일단 가까운 목표 쪽으로 움직이며 물체에서 손을 빼면, 다음에는 물체를 중심으로 반지름 1 m인 구면 위의 지점을 향한다. 파지 하나마다 두 목표를 새로 뽑아 네 번 실행한다. 시간 순서를 뒤집었을 때 손을 빼기 시작한 첫 몇 프레임이 가장 까다로운 마지막 접근 동작이 된다. [§II-A](https://arxiv.org/pdf/2612.18062v1#page=2)

**손을 빼는 policy가 배우는 것.** ManiSkill3에서 SAPIEN으로 접촉을 계산하고 팔에 고정하지 않은 Shadow Hand를 움직인다. RSPolicy는 24개 관절의 위치·속도·힘과 입력 action, 손의 기준 자세와 목표, 물체까지의 방향·거리, 손의 링크 23개가 물체에 가한 힘과 링크 60쌍의 자기충돌 힘을 정규화한 값 등을 받는다. 관측은 총 279차원이다. 1,024개 환경을 병렬로 돌리며 PPO로 은닉층 너비가 512, 512, 256, 256인 MLP를 학습한다. 논문에는 활성화 함수가 ReLU로 적혀 있다. [저자들이 공개한 학습 명령 예시](https://github.com/wmtlab/DexGS/tree/main/reverse-trajectory)에는 residual 연결, LayerNorm과 ELU가 들어가므로 학습 곡선을 재현할 때 이 설정 차이를 확인해야 한다. [Table II와 §II-E](https://arxiv.org/pdf/2612.18062v1#page=3)

손가락이 물체에 걸려 있을 때 손목만 목표 쪽으로 당겨도 보상을 받는다면 어떤 일이 생길까? 식 1에서는 충돌력이 감지되는 동안 물체와의 거리, 손바닥 방향, 목표 도달, 손 펴기에 대한 보상을 모두 끈다. 힘에 대한 페널티는 계속 남는다. 손의 접촉점과 물체 사이의 평균 거리가 10 cm에 이르면 현재 목표에 가까워지는 동작에도 보상을 준다. 첫 번째 지점에 도달하면 보상을 계산할 목표가 두 번째 지점으로 바뀐다. [식 1과 Table I](https://arxiv.org/pdf/2612.18062v1#page=3)

학습 중 성공하려면 두 번째 목표에서 2 cm 이내에 손을 편 채로 연속 10스텝 동안 정지해 있어야 한다. 접촉력이 10 N을 넘거나 어느 관절이든 각속도가 10 rad/s를 넘으면 즉시 종료한다. 제약을 어기거나 200스텝 안에 마치지 못하면 −1점을 받는다. 학습을 마친 뒤 데이터를 걸러낼 때는 **첫 번째** 목표에 도달했는지와 힘 제한을 확인한다. 손이 물체에서 1 m 넘게 떨어진 프레임은 잘라내고 지나치게 길거나 짧은 궤적도 뺀다. 하나의 rollout에서 학습 구간을 여러 개 잘라낼 수 있어도, 데이터셋 규모를 셀 때는 궤적 한 개로 친다. [§II-B](https://arxiv.org/pdf/2612.18062v1#page=3) · [§II-F](https://arxiv.org/pdf/2612.18062v1#page=4)

### 파일의 어느 쪽 끝이 파지 자세일까?

논문에서는 파지 수를 약 132만 개로 잡고 여기에 4를 곱해 총 528만 회로 적었다. 공개 데이터 설명에 나온 정확한 수는 파지 1,315,112개와 rollout 5,260,448회다. [공개 데이터의 필터링 기록](https://huggingface.co/datasets/fffffq00/DexGS/blob/main/filter_report.txt)을 보면 손이 멈춰 있는 끝부분을 줄이고 길이가 54~200스텝인 궤적 5,188,573개를 남겼다. 각각의 첫 행에 검증된 파지 자세가 들어 있다. 한 episode에서 action을 L번 실행했다면 실행 직전 자세 L개에 별도 저장한 마지막 자세를 붙인다. 이렇게 만든 L + 1개 상태의 순서를 손바닥과 관절에 대해 함께 뒤집는다. 저자들은 멀리서 손목이 제자리 회전하는 구간을 줄이기 위해 0.8 m를 넘어서는 뒷부분을 자른 뒤 뒤집는 방법도 권한다. [HDF5 구조와 읽기 예제](https://huggingface.co/datasets/fffffq00/DexGS)

| 저장 항목 | 스텝당 크기 | 물리적 의미 |
| --- | --- | --- |
| `root_pose` | 7 | action 직전 물체 좌표계에서 본 위치와 회전 quaternion. 실수부 w가 먼저 온다 |
| `qpos` | 24 | 같은 시점의 관절 각도. 공개 URDF의 관절 순서를 따른다 |
| `force_on_obj`, `force_self_collision` | 23 × 3과 60 × 3 | action을 실행한 뒤 시뮬레이터가 계산한 힘 벡터. 단위는 N이다 |

힘까지 학습 신호로 쓰려면 이 시점 차이가 중요하다. 파일에 들어 있는 힘은 손을 빼라는 명령을 **실행한 뒤** 생긴 힘이다. 자세의 순서를 바꾸면 접근 경로는 얻을 수 있지만 그 경로를 따라 손을 닫았을 때 생길 하중은 여전히 모른다. [수집 설정](https://huggingface.co/datasets/fffffq00/DexGS/blob/main/metadata.json)에서 시뮬레이션 제어 주파수는 20 Hz, 물리 계산 주파수는 100 Hz다.

### 사람이 옮기는 컵을 따라가다 손을 닫는 순간

Fig. 5 윗줄에서 사람은 손잡이를 쥐고 컵을 로봇 손 아래로 옮긴다. Table V의 학습 비교에서는 MotionNet에 최종 파지 자세를 알려 준다. 이 장면에서는 로봇이 컵을 따라가며 손가락을 어디에 놓을지도 정해야 한다. 저자들은 **RealDex 100%로 미세조정한 MotionNet**에서 목표 파지 입력을 제거한 다음, 현재 상태가 주어졌을 때 여러 미래 동작을 생성할 수 있는 conditional variational autoencoder(CVAE)로 바꿨다. 저자들이 goal-free라고 부르는 모델이다. [§III-D](https://arxiv.org/pdf/2612.18062v1#page=6)

물체를 인코딩하는 PointNet, 상태를 분리해 처리하는 부분, Transformer decoder와 action head를 그대로 가져온다. 학습 중에는 새로 붙인 encoder가 앞으로 이어질 접근 프레임을 읽고 잠재변수의 분포를 예측한다. KL loss는 이 분포가 추론 때 샘플을 뽑을 표준정규분포에 가까워지도록 한다. 합성 궤적 약 25만 개와 RealDex 학습 데이터 전체를 합쳐 모든 파라미터를 업데이트한다. 한 번에 예측하는 동작 묶음인 chunk의 길이, 잠재변수 차원과 KL 가중치는 논문에 명시되지 않았다. 공개된 MLP 체크포인트는 손을 빼는 RSPolicy용이다. [§III-D 뒷부분](https://arxiv.org/pdf/2612.18062v1#page=7) · [공개 체크포인트](https://github.com/wmtlab/DexGS/tree/main/reverse-trajectory/checkpoints/mlp_reverse_grasp)

{% assign handover = page.figures[1] %}
{% include paper-figure.html figure=handover lang="ko" %}

카메라 한 대로는 컵 뒷면을 볼 수 없다. FoundationPose가 약 6 Hz로 컵의 6D pose를 추정하면, 그 자세에 맞춰 미리 준비한 YCB mesh를 놓고 가려진 뒷면까지 포함한 point cloud를 샘플링한다. 인계 중에는 매 스텝 현재 물체 상태와 손의 고유감각 정보, 잠재변수 샘플로 hand base의 자세와 관절 각도를 예측한다. 프레임마다 역기구학을 풀어 hand base 자세를 6자유도 UR10e 팔의 관절 목표로 바꾼다. 팔과 24자유도 Shadow Hand에는 5 Hz로 명령을 보낸다. 컵이 이동하면 다음 관측에서 접근 방향을 다시 조정할 수 있다. [§III-D와 Fig. 5](https://arxiv.org/pdf/2612.18062v1#page=7)

로봇은 언제 팔을 멈춰야 할까? 학습할 때 각 궤적의 마지막 chunk를 맨 끝 프레임으로 반복해서 채운다. 덕분에 멈춤 라벨 없이도 파지에 도달하면 거의 일정한 각도를 예측하도록 배운다. 현재 chunk의 관절 각도 분산이 0.0001보다 작아지면 제어기는 팔을 고정하고 직전 chunk의 마지막 다섯 증분으로 손가락을 더 닫는다. 이미 움직임이 거의 사라진 현재 예측에서는 어느 쪽으로 얼마나 닫고 있었는지 알아내기 어렵기 때문이다. [식 2~4](https://arxiv.org/pdf/2612.18062v1#page=6)

관절마다 각도 증분의 절댓값을 평균해 크기를 정하고 부호의 다수결로 방향을 정한다. 계산 예로 한 관절의 증분이 +2, +1, +1, −1, 0 밀리라디안이면 평균 크기는 1이고 양의 방향이 우세하다. 외삽 길이 E가 8이므로 현재 **실측 각도**에 8 밀리라디안을 더한 다음 관절 한계 안으로 제한하고 그 지점까지 보간한다. 학습한 동작이 표면에 살짝 닿은 상태로 끝나도 이 과정에서 손가락이 안쪽으로 더 힘을 가할 수 있다. 마지막 보정은 open loop라서 미끄러짐을 촉각으로 감지해 다시 조절하지 않는다. 사진 속 컵만의 성공률과 재시도 규칙은 보고되지 않았다.

## 검증 결과

### 후퇴를 학습할 때 달라진 것

RTX 4090 한 장에서 RSPolicy의 학습 시간은 5.3시간이었다. ForwardPolicy는 12.4시간을 학습해도 안정적으로 수렴하지 않았다. 학습 때 보지 못한 RealDex 물체에서 유효한 궤적으로 남은 비율은 68.1%에서 89.2%로 높아졌다. 남은 궤적에서도 매 프레임 관절 한계의 5% 이내에 있는 관절의 비율을 평균하니 67.9%에서 23.3%로 낮아졌다. 네트워크 구조와 PPO 설정, 안전 제약은 같았다. ForwardPolicy는 물체에 다가가는 과제의 보상을 쓰므로, 이 차이에는 진행 방향과 두 목표를 쓰는 보상 설계의 효과가 함께 들어 있다. [Fig. 3과 Table III](https://arxiv.org/pdf/2612.18062v1#page=4) · [§III-A](https://arxiv.org/pdf/2612.18062v1#page=5)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="ko" %}

시작 자세가 얼마나 다양한지도 물체 좌표계에서 데이터셋마다 4,000개씩 뽑아 비교했다. 5° 이내에 다른 샘플이 있는 비율은 같은 Shadow Hand를 쓴 DexGS에서 17.8%, RealDex에서 73.4%였다. Allegro Hand를 쓴 GraspXL은 접근 방향만 보면 균일분포에 더 가깝지만 손목 회전에는 빈 구간이 더 크다. 물체를 향해 같은 방향에서 다가가더라도 손바닥은 여러 방향으로 돌릴 수 있다. 두 지표를 따로 보면 이 차이가 드러난다. [Table IV](https://arxiv.org/pdf/2612.18062v1#page=5)

### 36.20%가 두 번 나오는 이유

Table V는 목표 파지 자세를 받는 MotionNet의 구조를 고정한다. 사전학습에는 무작위로 뽑은 물체 200개의 합성 궤적 약 25만 개를 쓰고 800 epoch을 학습한다. RealDex에는 물체 52개에 대한 시연 4,971개가 있다. 미세조정과 처음부터 학습하는 baseline 모두 같은 optimizer 설정에 batch size 640으로 1,000 epoch을 학습한다. 시연이 적으면 한 epoch의 batch 수도 줄어들고, 사전학습에는 별도의 업데이트가 들어간다. [§III-C.1](https://arxiv.org/pdf/2612.18062v1#page=5)

평가할 시연의 첫 프레임에서 hand base 자세를 가져오고 24개 관절은 모두 편 상태에서 출발한다. 시연 마지막의 파지가 목표다. 먼저 SAPIEN에서 중력을 여섯 방향으로 걸었을 때 모두 물체를 유지하는지 본다(Succ6). 그다음 성공한 궤적의 모든 프레임을 검사한다. 손이 물체 mesh를 단 한 프레임이라도 1 cm 이상 파고들면 파지 유지 성공률(SR)에는 들어가지만 기하 조건을 통과하지 못한다. Safe success rate(SSR)는 **전체** 시도 중 두 검사를 모두 통과한 비율이다. 원문에는 평가 rollout 수가 따로 제시되지 않았다. [평가 기준](https://arxiv.org/pdf/2612.18062v1#page=5) · [Table V](https://arxiv.org/pdf/2612.18062v1#page=6)

| SAPIEN에서 RealDex 평가 · Succ6 | 파지 유지(SR) | 유지 성공 중 기하 조건 통과 | 두 조건 모두 통과(SSR) |
| --- | ---: | ---: | ---: |
| 전체 시연으로 처음부터 학습 | 36.20% | 13.86% | 5.02% |
| DexGS로 사전학습만 수행 | 47.40% | 15.50% | 7.35% |
| DexGS 이후 시연 25% | 36.20% | 21.64% | 7.83% |
| DexGS 이후 시연 50% | 38.80% | 27.83% | 10.80% |
| DexGS 이후 시연 100% | 36.60% | 34.83% | 12.75% |

시연 25%로 미세조정한 모델과 전체 시연으로 처음부터 학습한 모델의 파지 유지율은 36.20%로 같지만, 유지에 성공한 궤적 중 기하 조건까지 통과한 비율은 13.86%에서 21.64%로 올랐다. 두 비율에 각각 0.362를 곱해 소수점 둘째 자리까지 반올림하면 5.02%와 7.83%가 된다. Table V의 SSR 차이는 **2.81%p**다. 단순히 물체를 가장 자주 유지한 모델은 합성 데이터로만 학습한 모델이다. 접근 중 관통 깊이까지 제한하면 시연 전체로 미세조정한 모델의 성공률이 가장 높다. 어떤 파지를 실제로 쓸 만하다고 볼지에 따라 순서가 달라진다.

[Table VI](https://arxiv.org/pdf/2612.18062v1#page=6)에서는 사전학습 업데이트를 20만 번으로 고정하고 물체 종류를 늘렸다. 앞의 물체를 포함해 100개, 200개, 500개로 늘린 뒤 각각 시연 전체로 미세조정하자 Succ6 SSR은 9.8%, 10.7%, 10.9%였다. 여기서 물체 200개 조건은 합성 데이터를 약 515 epoch만 본다. 같은 물체 수라도 앞서 800 epoch을 학습한 Table V와는 비교하려는 조건이 다르다.

### 실제 로봇에는 어떤 경로를 보냈나?

| UR10e와 Shadow Hand · 단일 카메라로 물체 자세 추정 후 mesh 정렬 | 실행 전에 한 일 | 실물 결과 |
| --- | --- | --- |
| [탁상에서 들기, Fig. 4](https://arxiv.org/pdf/2612.18062v1#page=7) | 후보 128개의 충돌과 운동학적 실행 가능성을 SAPIEN에서 검사하고 하나를 실행 | 물체 6개를 각 5회 시도해 25/30회 안정적으로 들기 성공(83.3%, Wilson 95% 신뢰구간 66.4–92.7%) |
| [사람에게서 물체 받기, Fig. 5](https://arxiv.org/pdf/2612.18062v1#page=7) | 공중에서 건네므로 시뮬레이션 필터 없이 매 스텝 새로 생성 | 물체 9개를 각 12회 시도해 82/108회 인계 성공(75.9%, Wilson 95% 신뢰구간 67.1–83.0%) |
| [인계 중 외삽 길이 실험](https://arxiv.org/pdf/2612.18062v1#page=7) | 마지막 손가락 외삽 길이 E만 0, 4, 8로 변경 | 조건마다 물체 5개를 각 3회 시도해 2/15회, 6/15회, 11/15회 성공 |

{% assign lifts = page.figures[3] %}
{% include paper-figure.html figure=lifts lang="ko" %}

인계 본실험에서 물체마다 3번은 움직이는 물체를 따라갔고 9번은 정지한 자세에서 받았다. 전체 108회 가운데 움직임을 추적한 것은 27회다. 합산 성공률로는 움직이는 컵을 얼마나 잘 받았는지 알 수 없다. 외삽 길이 실험에서 저자들은 E가 0일 때 표면에 살짝 닿기만 해 물체가 미끄러졌다고 해석하고, 과도한 힘을 피하려고 E의 상한을 8로 잡았다. 이 실험으로는 손가락을 더 닫는 보정이 실물 성능에 기여한 정도를 알 수 있다. 실물에서 시연의 비중만 바꾼 비교는 없다. [§III-D와 §IV](https://arxiv.org/pdf/2612.18062v1#page=7)

## 추가 분석

DexGS에서 가져올 만한 설계는 검증한 파지 자세를 재사용하면서 손가락이 그곳까지 다가가는 경로를 다양하게 만드는 것이다. 평가에서도 접촉까지의 경로와 접촉 후 하중을 버티는 능력을 나눠 보면 실패가 어느 단계에서 생겼는지 알기 쉽다.

공개 데이터에서 휴대전화 모형을 쥐는 자세 하나를 골라 MuJoCo에서 따로 시험해 보니, 손끝 오차를 3.44 mm에서 0.01 mm로 줄였을 때 오히려 엄지 중간 마디가 모형에서 떨어졌다. [손끝이 목표에 더 가까워졌는데도 휴대전화가 미끄러진 이유](/work-log/dexgs-last-frame/)를 Work Log에 접촉 부위의 단면 그림과 함께 정리했다.

**한계(저자).** 접촉 직전의 감속과 힘에 맞춰 유연하게 반응하는 동작은 여전히 과제이며, 현재 제어기는 알려진 mesh와 손가락의 open-loop 외삽에 의존한다. [§IV](https://arxiv.org/pdf/2612.18062v1#page=7)

**확인 제안.** 관절 각도 예측이 일정해질 때까지 같은 경로를 쓴 뒤, 그대로 멈출 때와 E = 8로 더 닫을 때, 촉각으로 힘을 읽어 멈출 때의 들기 성공률·미끄러짐·손가락별 최대 힘을 비교해 보자.
