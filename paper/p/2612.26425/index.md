---
layout: paper-brief
nav_exclude: true
section: paper
title: "Correlation Is Not Agreement: Rethinking World Models as Robot Policy Evaluators"
description: "TwinTrial tests world models against 419 Franka trials. Ego-100k ranked three policies correctly in replay yet missed 186 of the robot’s 278 successes."
paper_id: "arxiv:2612.26425"
permalink: /paper/p/2612.26425/
comment_id: paper-2612.26425
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: [Qin Zhao, Haobo Li, Yanhong Zeng, Xinyang Wang, Zeyu Lou, Yujun Shen, Bo Dai]
affiliations: [Zhejiang University, Ant Group, Shanghai Jiao Tong University, Nanjing University, The University of Hong Kong]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26425v1
aliases: ["TwinTrial", "Ego-100k", "Ego-20k", "Ctrl-World", "RoboArena"]
resource_links:
  - label: PDF and supplement
    url: https://arxiv.org/pdf/2612.26425v1
summary: "In TwinTrial, Ego-100k replayed measured Franka motion and ranked three policies correctly, yet it missed 186 of 278 real successes. A laptop that stays open in an otherwise clear video shows why even a confident judge can miss the error."
summary_ko: "TwinTrial에서 Ego-100k는 Franka의 실측 동작을 재생해 세 policy의 순위를 맞혔지만 실물 성공 278건 중 186건을 놓쳤다. 실물에서 닫힌 노트북이 선명한 생성 영상에서는 계속 열려 있는 사례로 judge가 오판을 확신하는 이유를 살펴본다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.audit, contribution.benchmark, contribution.empirical-analysis, contribution.model, artifact.evaluation-protocol, family.world-model, audittarget.evaluator-audit, audittarget.metric-audit, issue.metric-validity]
featured_tags: [audittarget.evaluator-audit, family.world-model, statistics.paired-trials, armmodel.franka-research-3, datasetname.droid]
conditions:
  - label: "TwinTrial · 419 real Franka trials with three released DROID policies on seven tasks"
    source: "§§3.1, 4.1, S3–S4, Tables S2–S3, Fig. S1"
    tags: [evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, embodiment.fixed-base-arm, datasetname.droid, family.vla, modelname.pi0, modelname.pi0-fast, modelname.pi0-5, modality.language, cameraview.multi-view, action.joint-velocity, action.gripper-command, execution.receding-horizon, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, collectionmethod.policy-rollouts, collectionmethod.human-annotation, protocol.manual-rating, annotation.success-label, annotation.language-instruction, dataunit.episode, scenario.tabletop, object.rigid-object, object.articulated-object, object.deformable-object, task.folding, task.grasping, task.pick-and-place, evalcoverage.multi-task-evaluation, metric.success-rate, metric.sample-count, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Four real resets per fixed layout · pairwise agreement within 30 seconds"
    source: "Table 3, §S4, Tables S2 and S6"
    tags: [evalenv.real-robot, armmodel.franka-research-3, protocol.closed-loop-rollout, alignment.paired, statistics.paired-trials, statistics.confidence-interval, probe.matched-baseline]
  - label: "Ego-100k · Wan2.2-TI2V-5B with egocentric human motion followed by 100k DROID updates"
    source: "§§3.2, 4.1, S2–S3, Fig. 2, Tables 2 and S1"
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.pretraining, trainstage.post-training, trainstage.fine-tuning, adapt.input-extension, adapt.module-addition, backbone.dit, backbone.mlp, mechanism.flow-matching, mechanism.autoregression, objective.forward-dynamics, fusion.concatenation, fusion.cross-attention, fusion.token-injection, taskgen.video-prediction, datasource.human-video, datasource.robot-demonstrations, datasetname.droid, resourcerole.training-source, dataunit.video-clip, cameraview.egocentric, cameraview.multi-view, frame.robot-base-frame, frame.camera-frame, split.episode-split, inference.multi-step, inference.sampling, repro.hyperparameters]
  - label: "Real video · blinded GPT-6.1-sol task verdicts against operator labels"
    source: "§§4.1 and S5, Tables 3 and S2, Listing S1"
    tags: [evalenv.offline-replay, family.vlm, role.verifier, protocol.automated-scoring, protocol.offline-evaluation, dataquality.annotation-agreement, annotation.success-label, probe.independent-judge, probe.error-analysis, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input, stage.offline-assessment]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input, stage.offline-assessment]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "Ego-100k · open-loop replay with measured robot states for all 419 trials"
    source: "§§3.3 and 4.2, Figs. 1, 3 and S2, Tables 3, S5, S6 and S10"
    tags: [methodrole.proposed-method, evalenv.offline-replay, armmodel.franka-research-3, execution.open-loop, protocol.open-loop-prediction, protocol.offline-evaluation, protocol.automated-scoring, frame.robot-base-frame, taskgen.video-prediction, origin.privileged, modality.proprioception, cameraview.multi-view, alignment.paired, statistics.paired-trials, statistics.confidence-interval, probe.error-analysis, auditoutcome.failure-mode, metric.success-rate]
  - label: "Ctrl-World · released checkpoint, native sampler and measured states in replay"
    source: "§4.1, Tables 3, 5 and 6, §S3"
    tags: [methodrole.baseline, evalenv.offline-replay, armmodel.franka-research-3, protocol.open-loop-prediction, protocol.automated-scoring, protocol.offline-evaluation, taskgen.video-prediction, cameraview.multi-view, statistics.paired-trials, statistics.confidence-interval]
  - label: "Ego-100k · three DROID policies replan from generated frames every eight commands"
    source: "Fig. 2c, §§3.3, 4.1, S3–S4, Tables 3 and 5"
    tags: [methodrole.proposed-method, evalenv.simulation, armmodel.franka-research-3, family.vla, modelname.pi0, modelname.pi0-fast, modelname.pi0-5, datasetname.droid, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.receding-horizon, action.joint-velocity, action.gripper-command, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, alignment.paired, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.estimated, use.policy-input]
  - label: "Ctrl-World · closed loop with the same dynamics adapter and 30-second horizon"
    source: "§§3.3 and S3, Tables 3, 5 and 6"
    tags: [methodrole.baseline, evalenv.simulation, armmodel.franka-research-3, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, probe.matched-baseline]
  - label: "Wan-init, Ego-20k, Ego-100k and added RoboArena rollouts · paired replay differences"
    source: "Tables 2, 3 and 6, §§4.3 and S3"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.open-loop-prediction, protocol.automated-scoring, probe.controlled-ablation, datasetname.droid, datasource.human-video, datasource.robot-demonstrations, collectionmethod.policy-rollouts, statistics.paired-trials, statistics.confidence-interval]
  - label: "Same training variants · 30-second closed-loop differences"
    source: "§4.3, Tables 3, 5 and 6"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, datasetname.droid, statistics.paired-trials, statistics.confidence-interval]
  - label: "Blinded human review · Ego-20k and Ctrl-World videos from both protocols"
    source: "§S6, Table S4"
    tags: [evalenv.human-study, protocol.manual-rating, collectionmethod.human-annotation, dataquality.annotation-agreement, probe.independent-judge, statistics.confidence-interval, dataunit.video-clip]
  - label: "RoboArena · open-loop replay of 119 episodes from six policies at other sites"
    source: "Table 4, §§S1 and S4, Table S8"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, protocol.automated-scoring, modelname.pi0-fast, modelname.paligemma, cameraview.multi-view, datasource.real-world-data, collectionmethod.policy-rollouts, dataunit.episode, resourcerole.evaluation-source, statistics.paired-trials, statistics.confidence-interval, issue.distribution-shift]
  - label: "Selective evaluation · judge confidence, video validity and task-held-out combination"
    source: "§§4.4 and S9, Fig. 6, Table S11"
    tags: [protocol.offline-evaluation, protocol.automated-scoring, family.vlm, probe.error-analysis, split.task-split, exposure.held-out, unseen.unseen-task, dataquality.coverage, auditoutcome.sensitivity]
  - label: "DROID subsets and context noise · fidelity checks on held-out videos and pilot rollouts"
    source: "§§S10–S11, Fig. S3, Tables S12–S13"
    tags: [methodrole.ablation, evalenv.offline-replay, datasetname.droid, taskgen.video-prediction, probe.controlled-ablation, protocol.open-loop-prediction, statistics.multiple-seeds, exposure.held-out, statistics.confidence-interval]
  - label: "GR-1 and AgiBot · Ego-init versus DreamDojo on video fidelity only"
    source: "§S12, Fig. S4, Table S14"
    tags: [evalenv.offline-replay, protocol.open-loop-prediction, exposure.held-out, evalcoverage.multi-embodiment-evaluation, transfer.cross-embodiment-transfer, taskgen.video-prediction]
figures:
  - image: /paper/p/2612.26425/images/protocol.webp
    alt:
      en: "TwinTrial branches from one laptop scene into a physical trial, a replay of measured motion and a closed-loop simulation."
      ko: "TwinTrial이 한 노트북 장면에서 실물 실행, 실측 동작의 replay, closed-loop simulation으로 나뉜다."
    caption:
      en: "Follow the two orange paths. The middle row receives the recorded robot states. In the bottom row the policy acts on generated views. Both show an open laptop where the top row shows a closed one."
      ko: "주황색으로 표시한 가운데 줄에는 로봇이 기록한 state를 준다. 맨 아래 줄에서는 policy가 생성된 영상을 보고 움직인다. 맨 위 실물 영상에서 닫힌 노트북이 두 경로 모두에서 열려 있다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.26425v1#page=5
  - image: /paper/p/2612.26425/images/laptop-pen.webp
    alt:
      en: "Real and generated frames of a laptop lid and a pen at the start, two thirds of the way through each trial and at the end."
      ko: "노트북과 펜의 실물·생성 영상을 각 trial의 시작, 3분의 2 지점, 종료 시점에 맞춰 나란히 놓았다."
    caption:
      en: "Compare the keyboard in the left panel and the pen on the right. The generated clips both earn 5/5 for visibility of the outcome. The real lid closes and the real pen reaches the cup, yet neither event appears in replay."
      ko: "왼쪽은 키보드, 오른쪽은 펜을 따라가 보자. 두 생성 영상 모두 결과를 판독하기에 충분해 5/5를 받았다. 실제로 뚜껑이 닫히고 펜이 컵에 들어간 순간이 replay에는 빠졌다."
    locator: "Fig. S2 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.26425v1#page=17
  - image: /paper/p/2612.26425/images/memory.webp
    alt:
      en: "Human and robot motion slots, a three-view video transformer and a feedback loop for the next policy query."
      ko: "사람과 로봇의 동작을 담는 slot, 세 시점의 video transformer, 다음 policy 호출로 이어지는 feedback 경로."
    caption:
      en: "In panel c, use the row marked E = 8. The next window keeps the original anchor A and the first two generated latents, Y1 and Y2. The policy gets a new observation before the last four predicted frames would execute."
      ko: "패널 c의 E = 8 행에서 다음 구간으로 넘어가는 것은 최초 영상의 A와 생성된 Y1, Y2다. 예측한 마지막 네 프레임에 이르기 전에 policy가 새 관측을 받는다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.26425v1#page=4
  - image: /paper/p/2612.26425/images/ranking.webp
    alt:
      en: "A block missing from a plate in replay, rank correlation over different groups and a breakdown of errors over all trials."
      ko: "Replay에서 접시 안의 블록이 빠진 예시와 집계 단위별 순위 상관, 전체 trial의 오판 구성."
    caption:
      en: "The blue line starts at perfect agreement over three policy averages. In panel c, dark orange counts missed successes as a share of all 419 trials. Dividing the same misses by real successes gives the larger false-failure rate."
      ko: "파란 선은 policy 세 개의 평균 순위가 일치하는 지점에서 출발한다. 패널 c의 진한 주황색은 놓친 성공을 전체 419회로 나눈 비율이다. 같은 건수를 실물 성공 수로 나누면 더 큰 false-failure rate가 나온다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.26425v1#page=1
  - image: /paper/p/2612.26425/images/retention.webp
    alt:
      en: "Agreement as the retained fraction falls from 100% to 50% for two evaluators in replay and closed loop."
      ko: "두 평가기의 replay 및 closed loop에서 남기는 비율을 100%에서 50%까지 줄였을 때의 일치율."
    caption:
      en: "Read left to right as fewer trials remain. Compare the red confidence curves at 70% in the first two panels, then check which real successes and failures survived in Table S11."
      ko: "오른쪽으로 갈수록 남기는 trial이 적어진다. 왼쪽 두 패널에서 빨간 confidence 곡선의 70% 지점을 비교하고 Table S11에서 실물 성공과 실패가 각각 얼마나 남았는지 확인할 수 있다."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.26425v1#page=8
---

## At a Glance

- **Problem.** A world model can put policies in the right order even when its videos omit the contact that completed a task.
- **Contribution.** TwinTrial starts a replay and a closed-loop simulation from each of 419 physical trials. It checks the verdict on each generated video against the corresponding robot outcome.
- **Novelty.** Feeding the generator measured robot states first lets the authors test what goes missing before a policy ever has to act on generated frames.
- **Evidence.** In replay, Ego-100k ranked all three policies correctly but agreed with the robot on only 53.9% of trials. The same judge reached 97.1% on real footage.
- **Limitation.** The same policy can take a different path in closed loop. Even pairs of real attempts from manually reset scenes agreed only 71.4% of the time under the 30-second rule.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### The keyboard that should have disappeared

Look at the laptop two thirds of the way through the attempt in Fig. S2a. On the real table, π0.5 has already closed it. In the replay, the keyboard is still visible. By the last frame the gripper has moved over the machine in both videos. Did the evaluator miss a successful motion, or did it correctly read a video in which that motion had no effect? TwinTrial keeps the evidence for those questions separate. [Fig. S2a](https://arxiv.org/pdf/2612.26425v1#page=17)

The authors run a seven-joint Franka Research 3 with a gripper in a DROID setup. Two external cameras and a wrist camera record the trial. The policy sees the first external view and the wrist view, along with proprioception and the instruction. An operator marks the result on site and checks it against the recording. For the laptop, the lid must meet the base with at most a hairline gap. A visible wedge can earn 75% progress. It still fails the binary test, as does a lid that springs back up on release. [§4.1](https://arxiv.org/pdf/2612.26425v1#page=5) · [§S4](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table S3](https://arxiv.org/pdf/2612.26425v1#page=16)

The replay starts with the first real frame from each camera and the initial robot state. Ego-100k then gets the measured motion for the duration of the attempt. The measured gripper opening can reveal that the fingers closed on empty space. The angle of the laptop lid has no slot in the input. Given the gripper motion and the visual history, the generator has to produce the consequence of contact in all three views. The policy has no opportunity to revise that motion in response to a generated frame. [§3.3](https://arxiv.org/pdf/2612.26425v1#page=4) · [Table S1](https://arxiv.org/pdf/2612.26425v1#page=13)

After the rollout, GPT-6.1-sol sees the three views side by side at about two frames per second. It receives the task and the operator’s criteria, with near misses refined using real videos only. The source, policy and true label are hidden. To award success at any point in the trial, the judge must find a moment when every condition is visible and check the closest near miss. Its success score must reach 0.5 for a positive verdict. A separate query rates how clearly the outcome can be judged, from 1 to 5. Even videos scoring 2 or below stay in the main comparison. [§3.1](https://arxiv.org/pdf/2612.26425v1#page=3) · [§S5](https://arxiv.org/pdf/2612.26425v1#page=14) · [Listings S1–S2](https://arxiv.org/pdf/2612.26425v1#page=24)

In the replay, the first external camera shows a raised lid and an exposed keyboard. The judge finds no moment of closure and gives success a score of 0.00. The video gets 5/5 for validity because the open lid is easy to see. Pairing this verdict with the physical success turns it into a false failure. The same thing happens to π0-FAST in the other panel. In reality the pen ends up in the cup. In replay it never leaves the table. [Fig. S2](https://arxiv.org/pdf/2612.26425v1#page=17)

{% assign examples = page.figures[1] %}{% include paper-figure.html figure=examples lang="en" %}

### What changes when the policy sees the open lid?

To understand how this mistake can persist, consider how Ego-100k learns the link between movement and video. The authors start with Wan2.2-TI2V-5B and train on 2.23 million first-person human clips using flow matching for 40,000 steps. They then train on DROID for 100,000 steps. Each frame has 128 values and 128 masks. A zero mask marks an unobserved quantity so it can be distinguished from a measured zero. Human wrists use the first camera frame as a reference. DROID supplies the end-effector pose in robot coordinates and the gripper opening, with camera motion masked. This lets the same action encoder work without camera extrinsics. [Fig. 2](https://arxiv.org/pdf/2612.26425v1#page=4) · [§§S2–S3](https://arxiv.org/pdf/2612.26425v1#page=13)

Four consecutive motion vectors condition each compressed video frame, or latent. Two small networks add that information to the video tokens and to the transformer’s normalization layers. The three views attend to one another. The model keeps the initial image as an anchor, two memory latents and a representation of the current image. At the beginning, the anchor fills both memory slots. During robot training the authors sometimes add noise to the history and compute the loss only on the three future latents, which cover 12 frames. [§S3](https://arxiv.org/pdf/2612.26425v1#page=13)

In closed loop, the measured future states disappear. The policy issues a chunk of 10 or 15 commands. An adapter from Ctrl-World takes the current seven joint positions and the first ten joint-velocity commands, repeating the tenth to fill 15 inputs. It retains ten predicted joint states and holds the last one for the remaining video frames. Forward kinematics supplies the end-effector poses. The gripper follows a thresholded command, so a simulated grasp lacks the measured opening that could reveal an obstruction. [§S3, dynamics model](https://arxiv.org/pdf/2612.26425v1#page=14)

Only eight steps advance the rollout. The first two future latents become memory, and the last executed frame is decoded and encoded again as the current image. The policy now sees the new external and wrist images and the predicted state. If the lid still looks open, its next command can change. After 57 policy calls the simulation ends at 450 frames, or 30 seconds at a nominal 15 Hz. The authors compare its verdict with what the robot achieved in its first 30 seconds. The robot actually executes about 378 commands in that time. The two paths share a start and a scoring window, while their actions and command budgets can differ. [Fig. 2c](https://arxiv.org/pdf/2612.26425v1#page=4) · [§§S3–S4](https://arxiv.org/pdf/2612.26425v1#page=14)

{% assign memory = page.figures[2] %}{% include paper-figure.html figure=memory lang="en" %}

## Findings

### Three averages can hide 186 missed successes

The seven tasks include folding and moving a towel, closing the laptop, extracting a tissue, putting a pen in a cup, placing a block in a plate and stacking it on a cylinder. For each task, each policy gets 16 free arrangements and four attempts from a photographed layout reset by hand. One free laptop trial is missing for π0.5. On hardware, π0.5 succeeds in 128/139 trials, π0-FAST in 97/140 and π0 in 53/140. Ego-100k preserves all three pairwise orderings in replay, giving Kendall’s τ of 1.00. Rank the 21 task and policy combinations separately and τ falls to 0.61. The estimated success rates average 43 percentage points below the real rates across those cells. [Table S2](https://arxiv.org/pdf/2612.26425v1#page=15) · [Table S5](https://arxiv.org/pdf/2612.26425v1#page=18) · [Table 3](https://arxiv.org/pdf/2612.26425v1#page=6)

Each model generates one video per start and setting. The table counts a **miss** among real successes and a **false success** among real failures. Agreement uses all 419 starts. The robot succeeded 278 times over full trials and 247 times within 30 seconds. For the laptop alone those counts are 38 and 31 out of 59. [Tables 3–4](https://arxiv.org/pdf/2612.26425v1#page=6) · [Tables S2](https://arxiv.org/pdf/2612.26425v1#page=15) and [S10](https://arxiv.org/pdf/2612.26425v1#page=19)

| Franka, seven tasks | Agreement | Misses / real successes | False success rate |
| --- | ---: | ---: | ---: |
| Judge on real video, full trial | 97.1% | 5/278 | 5.0% |
| Recorded motion, Ctrl-World | 60.9% | 152/278 | 8.5% |
| Recorded motion, Ego-100k | 53.9% | 186/278 | 5.0% |
| Closed loop, Ctrl-World | 49.6% | 172/247 | 22.7% |
| Closed loop, Ego-100k | 52.3% | 175/247 | 14.5% |

Here is my reconstruction of the Ego-100k replay row. The 186 misses account for 44.4% of all 419 trials and 66.9% of the 278 successes. Seven of the 141 real failures were called successes. That leaves 92 correctly recognized successes and 134 correctly recognized failures, or 226/419 matches. The judge on real footage also accepts seven failures but misses only five successes. The gap in agreement comes from the extra misses. [Fig. 1c](https://arxiv.org/pdf/2612.26425v1#page=1) · [§S5](https://arxiv.org/pdf/2612.26425v1#page=14)

{% assign ranking = page.figures[3] %}{% include paper-figure.html figure=ranking lang="en" %}

For closed loop, the four real resets give six pairs per task and policy. Agreement within those pairs is 71.4% with a 95% interval of 55.6–86.5%. That is a reference for repeatability under these resets. The robot can still follow a different trajectory each time. In the separate RoboArena replay, Ego-100k reaches 93.3% agreement. Of the 119 episodes from six policies, 107 are failures. Always predicting failure would already score 89.9% by my calculation. Ego-100k misses four of the twelve successes. [§S4](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table S6](https://arxiv.org/pdf/2612.26425v1#page=18)

### Which improvements survive feedback?

The authors keep the DROID split, architecture and sampling settings fixed among their own variants. At 20,000 robot updates, Ego-20k with human-video pretraining gains 8.4 percentage points of replay agreement over Wan-init, which skips that stage. Continuing that run to 100,000 adds 6.2 points. In closed loop the latter gain is just 1.0 point, with a paired 95% bootstrap interval from −3.3 to +5.3 points. What clearly changes is the fraction of invalid videos, from 35.3% to 14.3%. A clearer view of a wrong outcome still earns a wrong verdict. The paired difference between Ego-100k and Ctrl-World in closed loop also has a wide interval, +2.6 points [−2.4, +8.1]. The authors resampled initial conditions and trained each model once. [Tables 5–6](https://arxiv.org/pdf/2612.26425v1#page=7) · [§S1, bootstrap procedure](https://arxiv.org/pdf/2612.26425v1#page=13)

A second control resumes the same run at 15,000 steps and replaces a quarter of each batch for the last 5,000 updates with real policy rollouts from other sites. Evaluation sessions are held out. Against Ego-20k, agreement gains 3.4 points on RoboArena replay, changes by +0.5 points on the authors’ replay and falls by 3.8 points in their closed loop. The added data came from RoboArena sites. The authors’ robot was outside that collection. [§S3](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.26425v1#page=7) · [Table S8](https://arxiv.org/pdf/2612.26425v1#page=19)

### Can the judge spot its own mistakes?

For the laptop replay, a success score of zero gives maximum confidence. Confidence is twice the distance of the score from 0.5, so certain failure and certain success tie. The authors sort each model’s 419 replays by this value and recompute agreement on the top 70%. [§S9](https://arxiv.org/pdf/2612.26425v1#page=17)

For Ego-100k, agreement rises from 53.9% to 59.9%, but the filter retains only 65% of real successes and 79% of real failures. For Ctrl-World, agreement rises from 60.9% to 68.4% while the filter retains 71% of successes and 69% of failures. The same rule changes the mix of outcomes much more for Ego-100k. A higher score on the retained clips gives little assurance that the missing laptop closures have been recovered. [Fig. 6](https://arxiv.org/pdf/2612.26425v1#page=8) · [Table S11](https://arxiv.org/pdf/2612.26425v1#page=20)

{% assign retention = page.figures[4] %}{% include paper-figure.html figure=retention lang="en" %}

Could a strict judge be responsible? Blind reviewers assessed 128 generated videos from Ego-20k and Ctrl-World across both settings. Four lacked a usable label. After weighting the remaining sample by the frequency of each verdict and outcome combination, reviewers confirmed that 81.2% of apparent false failures showed no successful completion. Replacing the judge with human labels lowered the pooled false-failure rate from 68.6% to 56.1%. This check did not include Ego-100k. [§S6 and Table S4](https://arxiv.org/pdf/2612.26425v1#page=16)

The unit of judgment matters here. In [RobotArena∞ 360’s comparison of two simulated attempts](/paper/p/2612.15479/), a program reads simulator state and tries to recover the human preference between them. TwinTrial asks whether the outcome visible in one generated video matches a specific physical attempt. A program could grade the open lid perfectly and still disagree with the robot. [TwinTrial, Fig. 3](https://arxiv.org/pdf/2612.26425v1#page=5)

## Further Analysis

I would keep TwinTrial’s real-video control beside every replay result. It gives a team investigating a missed closure a way to check the grading rule before changing the generator.

**Limitation (authors).** The shared adapter approximates gripper opening from the command, so closed-loop errors can arise before video generation. [§S3](https://arxiv.org/pdf/2612.26425v1#page=14)

**Proposed check.** Have blind reviewers mark the first visible closure in Ego-100k replays and their paired real recordings, then count missing closures separately from visible ones the judge rejected.

### Related Papers

- [How DRIVE bounds the cost of choosing the wrong policy](/paper/p/2612.13815/)
- [How PhAIL accounts for task difficulty and unequal trial counts](/paper/p/2612.16633/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** World model이 과제의 성패를 가르는 접촉 장면을 영상에서 빠뜨려도 policy의 평균 순위는 맞힐 수 있다.
- **기여.** TwinTrial은 실물 실험 419회 각각의 시작 장면에서 replay와 closed-loop simulation을 진행하고, 생성 영상의 판정을 해당 실물 결과와 대조한다.
- **Novelty.** 먼저 로봇에서 측정한 state를 생성기에 넣어 보면, policy가 생성 영상을 보고 행동을 바꾸기 전부터 어떤 사건이 사라지는지 확인할 수 있다.
- **검증.** Ego-100k는 replay에서 세 policy의 순위를 맞혔으나 실물과 개별 판정이 일치한 비율은 53.9%였다. 같은 judge가 실물 영상을 채점했을 때는 97.1%였다.
- **한계.** Closed loop에서 policy는 실물과 다른 경로를 택할 수 있다. 사람이 같은 배치를 복원한 실물 실험끼리도 30초 이내 성공 여부가 일치한 비율은 71.4%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 사라졌어야 할 키보드

Fig. S2a에서 노트북 닫기 시도가 3분의 2쯤 진행된 순간을 보자. 실제 탁자 위에서는 π0.5가 이미 뚜껑을 닫았다. 같은 동작을 재생한 영상에는 아직 키보드가 보인다. 마지막 프레임에 이르면 두 영상 모두에서 gripper가 노트북 위로 이동해 있다. 채점기가 성공 장면을 놓쳤을까? 아니면 영상 속에서는 뚜껑이 끝내 닫히지 않아 그 장면을 제대로 읽고도 실패 판정을 내렸을까? TwinTrial은 이 두 질문에 답할 근거를 따로 모은다. [Fig. S2a](https://arxiv.org/pdf/2612.26425v1#page=17)

저자들은 DROID 구성에 맞춰 7축 Franka Research 3 한 팔과 gripper를 썼다. 외부 카메라 두 대와 손목 카메라 한 대가 실행 과정을 촬영한다. Policy에는 첫 번째 외부 시점과 손목 영상, 로봇 자체의 상태를 나타내는 proprioception, 언어 지시문이 들어간다. 현장 운영자는 결과를 기록하고 영상을 다시 대조한다. 노트북은 뚜껑과 본체 사이에 실금 정도의 틈만 남을 만큼 닫혀야 한다. 쐐기 모양의 틈이 남으면 progress는 75%까지 인정한다. 이때도 최종 성패는 실패다. 손을 떼자마자 뚜껑이 다시 열리는 경우도 마찬가지다. [§4.1](https://arxiv.org/pdf/2612.26425v1#page=5) · [§S4](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table S3](https://arxiv.org/pdf/2612.26425v1#page=16)

Open-loop replay는 카메라별 첫 실물 프레임과 로봇의 초기 state에서 출발한다. 이후 시도가 끝날 때까지 Ego-100k에는 실제로 측정한 로봇 동작을 넣는다. 예를 들어 gripper가 빈 공간에서 끝까지 닫힌 사실은 실측한 개방 폭에 남을 수 있다. 그런데 입력 벡터에는 노트북 뚜껑의 각도를 담는 자리가 없다. 물체가 접촉 후 어떻게 변하는지는 생성기가 gripper 움직임과 앞선 영상을 바탕으로 세 시점에서 모두 그려야 한다. 이 경로에서는 policy가 중간에 생성 영상을 보고 행동을 바꿀 기회가 없다. [§3.3](https://arxiv.org/pdf/2612.26425v1#page=4) · [Table S1](https://arxiv.org/pdf/2612.26425v1#page=13)

Rollout이 끝나면 채점기인 GPT-6.1-sol이 초당 약 두 번씩, 같은 시각의 세 영상을 가로로 붙인 화면을 본다. 저자들은 운영자가 사용한 성공 기준에 실물 영상만 보며 다듬은 near miss 사례를 덧붙인다. Near miss는 성공에 가까워 보여도 조건 일부가 빠진 경우다. 시도 중 어느 시점이든 성공 조건을 달성하면 인정한다. Judge는 영상의 출처와 policy, 정답을 모르는 상태에서 모든 조건이 보인 시각을 찾고 가장 비슷한 near miss와 대조한다. 성공 점수가 0.5 이상이면 성공으로 판정한다. 별도 질의에서는 영상만 보고 결과를 얼마나 분명히 판단할 수 있는지 1~5점으로 평가한다. 이 점수인 validity가 2 이하인 영상도 주된 일치율 계산에 포함한다. [§3.1](https://arxiv.org/pdf/2612.26425v1#page=3) · [§S5](https://arxiv.org/pdf/2612.26425v1#page=14) · [Listings S1–S2](https://arxiv.org/pdf/2612.26425v1#page=24)

Replay의 첫 번째 외부 카메라에는 세워진 뚜껑과 드러난 키보드가 보인다. Judge는 뚜껑이 닫힌 순간을 찾지 못해 성공 점수를 0.00으로 매긴다. 뚜껑이 열려 있다는 사실은 또렷하게 보여서 영상의 validity는 5/5다. 이 판정을 실물 성공과 짝지으면 성공을 실패로 잘못 센 false failure가 된다. 오른쪽의 π0-FAST 사례도 같다. 실제로는 펜이 컵에 들어갔는데 replay에서 펜은 탁자 위를 떠나지 않는다. [Fig. S2](https://arxiv.org/pdf/2612.26425v1#page=17)

{% assign examples = page.figures[1] %}{% include paper-figure.html figure=examples lang="ko" %}

### Policy도 열린 뚜껑을 보게 되면 무엇이 달라질까?

이 오류가 다음 행동까지 이어지는 과정을 이해하려면 Ego-100k가 움직임과 영상을 어떻게 연결하는지부터 볼 필요가 있다. 저자들은 Wan2.2-TI2V-5B에서 시작해 사람이 1인칭으로 촬영한 영상 223만 개로 4만 step 동안 flow matching을 학습하고 DROID에서 10만 step을 더 학습했다. 프레임마다 값 128개에 관측 여부를 나타내는 mask 128개를 붙인다. Mask가 0이면 관측하지 못한 값이므로 실제로 측정한 0과 구분할 수 있다. 사람의 손목 위치와 자세는 첫 프레임의 카메라를 기준으로 쓴다. DROID에서는 로봇 기준 좌표계로 나타낸 end-effector pose와 gripper 개방 폭을 쓰고 카메라 움직임은 가린다. 이렇게 하면 카메라 외부 파라미터 없이도 같은 action encoder를 쓸 수 있다. [Fig. 2](https://arxiv.org/pdf/2612.26425v1#page=4) · [§§S2–S3](https://arxiv.org/pdf/2612.26425v1#page=13)

연속된 동작 벡터 네 개가 영상 네 프레임을 압축한 latent 하나에 대응한다. 두 개의 작은 신경망이 각각 video token과 transformer의 정규화 층에 동작 정보를 더한다. 세 시점의 token은 attention으로 서로를 참조한다. 생성기는 최초 영상인 anchor, 직전 구간을 기억하는 latent 두 개, 현재 영상의 표현을 유지한다. 첫 구간에서는 기억할 과거가 없어 두 자리 모두 anchor로 채운다. 로봇 영상 학습 중에는 과거 정보에 확률적으로 노이즈를 섞고 미래 12프레임에 해당하는 latent 세 개에만 loss를 계산한다. [§S3](https://arxiv.org/pdf/2612.26425v1#page=13)

Closed loop로 넘어가면 앞으로 로봇이 어떤 상태가 될지 알려 주는 실측값이 사라진다. Policy는 명령 10개 또는 15개를 한 묶음으로 내보낸다. Ctrl-World에서 가져온 adapter는 현재 관절 위치 7개와 앞의 관절 속도 명령 10개를 받는다. 열 번째 명령을 반복해 입력 15칸을 채운 뒤 예측한 관절 상태 중 10개만 남기고, 영상의 나머지 프레임에는 열 번째 상태를 유지한다. Forward kinematics로 관절 위치를 end-effector pose로 바꾼다. Gripper는 명령을 임곗값에 따라 열거나 닫는다. 물체가 끼어 완전히 닫히지 않았다는 단서를 줄 수 있는 실측 개방 폭은 여기서 얻을 수 없다. [§S3, dynamics model](https://arxiv.org/pdf/2612.26425v1#page=14)

실제로 rollout을 진행하는 구간은 앞의 8 step이다. 첫 두 미래 latent가 다음 구간의 기억이 되고, 마지막으로 실행한 프레임은 영상으로 복원한 뒤 현재 관측으로 다시 인코딩한다. Policy가 새 외부 영상과 손목 영상, 예측한 로봇 상태를 읽는 시점이 여기다. 뚜껑이 아직 열려 보이면 다음 명령이 달라질 수 있다. Policy를 57번 호출하고 450프레임에서 simulation을 끝낸다. 명목상 15 Hz로 환산하면 30초다. 이 영상의 판정을 실물 로봇이 첫 30초 안에 과제를 마쳤는지와 대조한다. 그동안 실물 로봇이 실행한 명령은 약 378개다. 두 경로는 출발 장면과 채점 시간을 맞추지만 실제 명령 수와 행동은 달라질 수 있다. [Fig. 2c](https://arxiv.org/pdf/2612.26425v1#page=4) · [§§S3–S4](https://arxiv.org/pdf/2612.26425v1#page=14)

{% assign memory = page.figures[2] %}{% include paper-figure.html figure=memory lang="ko" %}

## 평가 결과

### 세 policy의 평균 순위에서 보이지 않는 성공 186건

일곱 과제는 수건 접기와 옮기기, 노트북 닫기, 휴지 한 장 뽑기, 펜을 컵에 넣기, 블록을 접시에 놓기와 원기둥 위에 쌓기다. Policy마다 과제별로 자유롭게 배치한 16회와 사진을 보고 손으로 같은 배치를 복원한 4회를 진행했다. π0.5의 노트북 자유 배치 한 건이 빠져 총 419회다. 실물에서 π0.5는 128/139회, π0-FAST는 97/140회, π0는 53/140회 성공했다. Ego-100k의 replay 결과에서 세 policy를 두 개씩 짝지어 비교하면 세 쌍 모두 실물과 순서가 같다. 그래서 순위 상관계수인 Kendall의 τ가 1.00이다. 반면 과제와 policy의 조합 21개를 각각 순위에 올리면 τ는 0.61로 내려간다. 이 21개 조합에서 예측한 success rate는 실측값보다 평균 43%p 낮았다. [Table S2](https://arxiv.org/pdf/2612.26425v1#page=15) · [Table S5](https://arxiv.org/pdf/2612.26425v1#page=18) · [Table 3](https://arxiv.org/pdf/2612.26425v1#page=6)

모델마다 각 시작 장면에서 평가 조건별로 영상을 한 번씩 생성했다. 표에서 **놓친 성공**은 실물 성공 중 실패 판정을 받은 건수다. **False success rate**는 실물 실패 중 성공 판정을 받은 비율이다. 일치율의 분모는 전체 419회다. 실물에서 시도가 끝날 때까지 성공한 경우는 278회, 첫 30초 안에 성공한 경우는 247회다. 노트북만 떼어 놓고 봐도 59회 중 각각 38회와 31회로 차이가 난다. [Tables 3–4](https://arxiv.org/pdf/2612.26425v1#page=6) · [Table S2](https://arxiv.org/pdf/2612.26425v1#page=15) · [Table S10](https://arxiv.org/pdf/2612.26425v1#page=19)

| Franka 일곱 과제 | 일치율 | 놓친 성공 / 실물 성공 | False success rate |
| --- | ---: | ---: | ---: |
| 실물 전체 영상 채점 | 97.1% | 5/278 | 5.0% |
| 실측 동작 replay, Ctrl-World | 60.9% | 152/278 | 8.5% |
| 실측 동작 replay, Ego-100k | 53.9% | 186/278 | 5.0% |
| Closed loop, Ctrl-World | 49.6% | 172/247 | 22.7% |
| Closed loop, Ego-100k | 52.3% | 175/247 | 14.5% |

필자가 Ego-100k의 replay 행을 원문 수치로 다시 계산해 봤다. 놓친 186건은 419회 전체의 44.4%이고 성공 278건의 66.9%다. 실물 실패 141건 중 성공 판정을 받은 것은 7건이다. 성공을 맞힌 92건과 실패를 맞힌 134건을 합하면 419회 중 226회가 일치한다. 같은 judge가 실물 영상을 볼 때도 실패를 성공으로 센 건수는 7건이었지만 놓친 성공은 5건에 그쳤다. 일치율 차이는 놓친 성공이 늘어난 데서 생겼다. [Fig. 1c](https://arxiv.org/pdf/2612.26425v1#page=1) · [§S5](https://arxiv.org/pdf/2612.26425v1#page=14)

{% assign ranking = page.figures[3] %}{% include paper-figure.html figure=ranking lang="ko" %}

Closed loop의 참고값을 구할 때는 과제와 policy가 같은 실물 고정 배치 4회를 두 개씩 묶어 여섯 쌍을 만든다. 이때 판정 일치율은 71.4%이고 95% 구간은 55.6~86.5%다. 이렇게 장면을 복원해도 로봇은 매번 다른 궤적을 택할 수 있으므로 해당 조건에서의 반복성을 보여 주는 값이다. 별도의 RoboArena replay에서 Ego-100k의 일치율은 93.3%까지 올라간다. 그런데 여섯 policy에서 뽑은 119회 중 107회가 실패다. 필자의 계산으로 매번 실패라고 답해도 89.9%가 일치한다. Ego-100k는 성공 12건 중 4건을 놓쳤다. [§S4](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table S6](https://arxiv.org/pdf/2612.26425v1#page=18)

### 영상이 안정되면 폐루프의 판정도 나아질까?

저자들은 직접 학습한 모델들의 DROID 데이터 분할, 구조, sampling 설정을 맞췄다. 로봇 데이터로 2만 step을 학습할 때 기본 Wan-init에서 출발한 경우보다 사람 영상으로 먼저 학습한 Ego-20k의 replay 일치율이 8.4%p 높았다. 같은 학습을 10만 step까지 이어 가면 6.2%p가 더 오른다. 이 두 번째 변화가 closed loop에서 만든 차이는 1.0%p였고 paired bootstrap 95% 구간은 −3.3~+5.3%p다. 뚜렷하게 달라진 것은 판독이 어려운 영상의 비율로 35.3%에서 14.3%로 줄었다. 실제와 다른 결과를 더 또렷하게 보여 줘도 판정은 계속 틀릴 수 있다. Closed loop에서 Ego-100k와 Ctrl-World의 일치율 차이도 +2.6%p에 95% 구간이 −2.4~+8.1%p로 넓다. 각 모델은 한 번씩 학습했고 구간은 초기 조건을 다시 뽑아 계산했다. [Tables 5–6](https://arxiv.org/pdf/2612.26425v1#page=7) · [§S1의 bootstrap 방법](https://arxiv.org/pdf/2612.26425v1#page=13)

다른 비교에서는 같은 1만 5천 step checkpoint를 불러와 마지막 5천 step 동안 각 batch의 4분의 1을 다른 장소의 실물 policy rollout으로 교체했다. 평가 세션은 제외했다. Ego-20k 대비 RoboArena replay 일치율은 3.4%p 올랐지만 저자들의 로봇에서는 replay가 +0.5%p, closed loop가 −3.8%p였다. 새로 섞은 데이터는 RoboArena의 실험 장소들에서 나왔다. 저자들이 직접 쓴 로봇의 실험 장소는 이 수집 범위에 들어 있지 않았다. [§S3](https://arxiv.org/pdf/2612.26425v1#page=14) · [Table 6](https://arxiv.org/pdf/2612.26425v1#page=7) · [Table S8](https://arxiv.org/pdf/2612.26425v1#page=19)

### Judge가 확신한 판정만 남기면 어떨까?

앞서 노트북 replay에서 성공 점수는 0이므로 judge의 확신은 최대다. Confidence는 성공 점수가 0.5에서 떨어진 거리의 두 배다. 실패를 확신해도 성공을 확신할 때와 같은 점수를 받는다. 저자들은 모델별로 419개 replay를 이 값으로 정렬하고 상위 70%를 남겨 일치율을 다시 계산했다. [§S9](https://arxiv.org/pdf/2612.26425v1#page=17)

Ego-100k의 일치율은 53.9%에서 59.9%로 올랐지만 실물 성공은 65%, 실패는 79%가 남았다. Ctrl-World의 일치율은 60.9%에서 68.4%로 올랐고 성공은 71%, 실패는 69%가 남았다. 같은 규칙으로 걸러도 Ego-100k에서 성공과 실패의 구성비가 훨씬 크게 달라진다. 남은 영상의 점수가 높아졌다는 사실만으로 노트북이 닫힌 순간을 다시 포착하게 됐다고 판단하기는 어렵다. [Fig. 6](https://arxiv.org/pdf/2612.26425v1#page=8) · [Table S11](https://arxiv.org/pdf/2612.26425v1#page=20)

{% assign retention = page.figures[4] %}{% include paper-figure.html figure=retention lang="ko" %}

Judge가 지나치게 엄격해서 생긴 오류는 얼마나 될까? 사람 평가자가 Ego-20k와 Ctrl-World의 replay와 closed loop에서 생성한 영상 128개를 기존 판정과 실물 정답을 모른 채 검토했다. 유효한 판독을 얻지 못한 4개를 제외하고 판정과 실물 결과의 조합별 빈도에 맞춰 가중치를 적용했다. False failure 중 81.2%는 사람이 봐도 영상 속에서 과제를 마치지 못한 사례였다. 네 조건을 합쳐 judge 판정을 사람 판정으로 교체하면 실물 성공을 놓친 비율이 68.6%에서 56.1%로 낮아졌다. 이 검증에는 Ego-100k가 포함되지 않았다. [§S6 및 Table S4](https://arxiv.org/pdf/2612.26425v1#page=16)

다른 채점 방식과 비교할 때도 무엇이 정답 한 건인지 살펴볼 필요가 있다. [RobotArena∞ 360에서 가상 로봇의 두 시도를 비교한 실험](/paper/p/2612.15479/)에서는 프로그램이 simulator state를 읽고 사람이 어느 시도를 더 낫다고 봤는지 맞힌다. TwinTrial은 생성 영상 한 건에서 보이는 성패가 그에 대응하는 실물 실행 결과와 같은지 묻는다. 채점 프로그램이 영상 속 열린 뚜껑을 정확히 알아봐도 실물과의 불일치는 남는다. [TwinTrial, Fig. 3](https://arxiv.org/pdf/2612.26425v1#page=5)

## 추가 분석

필자라면 TwinTrial처럼 replay 결과 옆에 같은 judge로 실물 영상을 채점한 결과를 남기겠다. 뚜껑이 닫힌 순간을 놓쳤을 때 생성기를 고치기에 앞서 채점 규칙부터 점검할 수 있다.

**한계(저자).** 모든 모델이 공유하는 adapter가 gripper 개방 폭을 명령에서 근사하므로 closed loop에서는 영상 생성 전에도 오류가 생길 수 있다. [§S3](https://arxiv.org/pdf/2612.26425v1#page=14)

**확인 제안.** Ego-100k의 replay와 그에 대응하는 실물 영상의 출처를 가리고 사람에게 뚜껑이 처음 닫힌 시각을 표시하게 하면, 생성 영상에 뚜껑이 닫히는 장면이 빠진 경우와 장면이 보이는데도 judge가 실패로 판정한 경우를 따로 셀 수 있다.

### 관련 논문

- [DRIVE가 정책 선택에 따른 성능 손실의 상한을 구하는 방법](/paper/p/2612.13815/)
- [PhAIL이 과제 난이도와 시행 횟수 차이를 반영하는 방법](/paper/p/2612.16633/)
