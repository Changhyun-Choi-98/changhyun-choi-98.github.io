---
layout: paper-brief
nav_exclude: true
section: paper
title: "WAMology: What Matters in World Action Modeling"
description: "Does predicting video help a robot act? WAMology separates video loss from access to future features on RoboLab-120 and follows a failed grasp on a real Franka."
paper_id: "arxiv:2612.29375"
permalink: /paper/p/2612.29375/
comment_id: paper-2612.29375
date: '2026-12-18'
published_on: '2026-12-17'
language: en
comments: true
authors: ["Elie Aljalbout", "Moritz Reuss", "Alperen Degirmenci", "Jenai Xuning Yang", "Yashraj Narang", "Fabio Ramos"]
affiliations: ["NVIDIA Seattle Robotics Lab"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29375v1
aliases: ["WAMology", "WAMology-1", "WAMology-1-DINO", "Wan 2.1", "RynnBrain 1.1", "RoboLab-120", "MolmoSpaces"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29375v1
  - label: Project and paired robot trials
    url: https://research.nvidia.com/labs/srl/projects/wamology/
summary: "On RoboLab-120, training a robot to predict future video helped even when its action head could see only the current scene. Success rose from 2.6% to 13.9% with video supervision and to 38.4% when the action head could also read the predicted future."
summary_ko: "RoboLab-120에서는 action head가 현재 장면만 봐도 미래 영상을 예측하도록 함께 학습하면 success rate가 2.6%에서 13.9%로 올랐다. 예측 중인 미래의 특징까지 action head에 전달하면 38.4%에 이르렀다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.empirical-analysis, contribution.model, artifact.training-recipe, artifact.policy, family.wam, taskgen.video-prediction, goal.generalization, goal.compute-efficiency, goal.robustness]
featured_tags: [family.wam, contribution.empirical-analysis, datasetname.droid, probe.controlled-ablation, metric.real-robot-success-rate]
conditions:
  - label: "WAMology-1 · Wan 2.1 video backbone and MoT action expert trained on DROID"
    source: "§§3.1–3.3, 4.2, 5.6 and 6, Figs. 10, 17 and 20, Appendix C.3, Table 5"
    tags: [methodrole.proposed-method, modelscope.generalist-model, lineage.world-model, lineage.pretrained, system.end-to-end-policy, backbone.dit, mechanism.flow-matching, objective.velocity-prediction, fusion.cross-attention, learning.imitation-learning, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, traincoverage.multi-task-training, datasetname.droid, resourcerole.training-source, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, dataunit.video-clip, annotation.language-instruction, annotation.action-label, split.episode-split, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, use.training-target, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Frozen RynnBrain 1.1 features in the WAM · four VLM layers and a trainable projection"
    source: "§5.3, Fig. 7a and Table 3, pp. 12–14"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, fusion.cross-attention, modality.language, modality.rgb, evalenv.simulation, transfer.real-to-sim, exposure.zero-shot, unseen.unseen-object, unseen.unseen-instruction, metric.success-rate]
  - label: "RynnBrain VLA · fine-tune the VLM and action expert without video prediction"
    source: "§5.3, Fig. 7b and Table 3, pp. 13–14"
    tags: [methodrole.baseline, family.vla, adapt.full-fine-tuning, mechanism.flow-matching, fusion.cross-attention, evalenv.simulation, bench.libero-pro, bench.robodojo, metric.success-rate, statistics.multiple-seeds]
  - label: "RoboLab-120 · DROID-trained Intermediate models, 120 tabletop tasks and ten trials each"
    source: "§5.1, Fig. 25 and Table 14, Appendices B.1.5 and C.3, pp. 9–10, 32, 36, 40 and 55"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, datasetname.droid, evalenv.simulation, transfer.real-to-sim, exposure.zero-shot, unseen.unseen-task, scenario.tabletop, object.clutter, armcount.single-arm, modality.proprioception, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboLab-40 · execution horizon checks, unsupervised future slots and training checkpoints"
    source: "§5.1, Figs. 5, 26 and 29, Appendices C.3 and D.1, pp. 11, 36, 40–41 and 44"
    tags: [methodrole.ablation, datasetname.droid, evalenv.simulation, transfer.real-to-sim, exposure.zero-shot, execution.receding-horizon, execution.action-chunking, protocol.closed-loop-rollout, probe.controlled-ablation, probe.input-perturbation, statistics.multiple-seeds, metric.success-rate]
  - label: "LIBERO and perturbed variants · simulated Franka demonstrations and camera shifts"
    source: "§§4.2–4.3 and 5.1, Figs. 4, 20 and 25, Appendix C.1 and Table 5"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, datasource.simulation-data, datasource.robot-demonstrations, armcount.single-arm, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.input-perturbation, robust.visual-shift, robust.sensor-noise, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboDojo Verified · bimanual ARX-X5, 3,500 demonstrations and 2,100 cases on 42 tasks"
    source: "§4.3, Fig. 20, Appendix C.2, Tables 5 and 16, pp. 7, 33, 35, 48 and 56"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, datasource.simulation-data, datasource.robot-demonstrations, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, scenario.long-horizon, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "MoT transfer to RoboLab-120, MolmoSpaces and MolmoSpaces-CommonSense"
    source: "§6.1, Fig. 12 and Appendix C.3, pp. 18–19 and 36"
    tags: [methodrole.proposed-method, datasetname.droid, evalenv.simulation, transfer.real-to-sim, armcount.single-arm, exposure.zero-shot, unseen.unseen-scene, unseen.unseen-task, task.pick-and-place, task.grasping, object.occlusion, action.joint-position, action.gripper-command, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Wan DiT size, VAE compression and frozen visual targets · DROID to RoboLab-120"
    source: "§§5.4–5.5, Figs. 8–9 and 30, pp. 14–16 and 44"
    tags: [methodrole.ablation, evalenv.simulation, datasetname.droid, transfer.real-to-sim, exposure.zero-shot, probe.controlled-ablation, backbone.dit, modelname.dinov2, family.vision-encoder, metric.success-rate, statistics.multiple-seeds, statistics.confidence-interval]
  - label: "Frozen target probes · 4,500 held-out DROID windows and 1,452 simulated RoboLab windows"
    source: "Appendix D.7, Fig. 31 and Tables 18–20, pp. 43, 45 and 58–59"
    tags: [methodrole.ablation, protocol.offline-evaluation, datasetname.droid, exposure.held-out, taskgen.representation-probing, taskgen.state-estimation, mechanism.regression, metric.r2, modelname.dinov2, stage.offline-assessment]
  - label: "WAMology-1 MoT · real Franka, eight tasks with 20 starting scenes each, 15 actions per observation"
    source: "Fig. 3, §§4.4 and 6.2, Tables 4, 12 and 13, pp. 7–8, 20–21 and 53–54"
    tags: [methodrole.proposed-method, datasetname.droid, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, cameraview.multi-view, modality.language, modality.proprioception, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.receding-horizon, inference.multi-step, agent.replanning, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.insertion, task.tool-use, task.pouring, task.folding, object.clutter, object.deformable-object, object.granular-material, exposure.zero-shot, unseen.unseen-object, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.task-score, metric.latency, release.demo-video]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "WAMology-1 MoT without history · real Franka, 24 actions per observation"
    source: "§§4.4 and 6.2, Tables 4 and 13, pp. 8, 20–21 and 54"
    tags: [methodrole.ablation, evalenv.real-robot, armcount.single-arm, datasetname.droid, exposure.zero-shot, execution.receding-horizon, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.task-score, metric.latency]
  - label: "WAMology-1-DINO · real Franka, DROID training from a randomly initialized video transformer"
    source: "§6.2 and Table 4, pp. 20–21"
    tags: [methodrole.ablation, evalenv.real-robot, modelname.dinov2, datasetname.droid, exposure.zero-shot, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "DreamZero · public DROID checkpoint with history, 160 physical trials"
    source: "§4.4 and Table 4, pp. 7–8 and 21"
    tags: [methodrole.baseline, datasetname.droid, evalenv.real-robot, trainstage.fine-tuning, exposure.zero-shot, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Cosmos 3-Nano · public DROID checkpoint, 160 physical trials"
    source: "§4.4 and Table 4, pp. 7–8 and 21"
    tags: [methodrole.baseline, modelname.cosmos, datasetname.droid, evalenv.real-robot, trainstage.fine-tuning, exposure.zero-shot, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "π0.5 · public DROID checkpoint, 160 physical trials"
    source: "§4.4 and Table 4, pp. 7–8 and 21"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, datasetname.droid, evalenv.real-robot, trainstage.fine-tuning, exposure.zero-shot, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Compiled H100 serving · batch one, 60 timed calls after 60 warm-up calls"
    source: "§5.2, Appendix E.1 and Table 22, pp. 12, 46 and 60"
    tags: [methodrole.ablation, evalenv.software-benchmark, acceleration.compilation, inference.multi-step, metric.latency, metric.memory-footprint, metric.flops, goal.compute-efficiency]
figures:
  - image: /paper/p/2612.29375/images/franka-tasks.webp
    alt:
      en: "Eight starting scenes for a Franka arm, including a spatula next to a black pot at bottom left."
      ko: "Franka가 수행한 여덟 과제의 시작 장면. 왼쪽 아래에 검은 냄비와 주걱이 놓여 있다."
    caption:
      en: "Look at the two pots in the leftmost scene of the bottom row. Picking up the spatula earns partial credit. To succeed, the robot has to get the working end into the black pot and attempt to stir."
      ko: "아랫줄 맨 왼쪽 장면의 냄비 두 개를 보자. 주걱을 집으면 부분 점수를 받는다. 성공하려면 주걱 끝을 검은 냄비 안에 넣고 젓는 동작을 시도해야 한다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.29375v1#page=7
  - image: /paper/p/2612.29375/images/history-and-prediction.webp
    alt:
      en: "One or three clean context latents precede three future latents covering the next 36 action steps."
      ko: "Clean context latent 한 개 또는 세 개 뒤에 36개 action 구간을 덮는 future latent 세 개가 이어진다."
    caption:
      en: "Read the lower row from the first frame to the dashed line. The last observation in the second group of four is the current frame. Both rows predict the same twelve future views."
      ko: "아랫줄의 첫 frame부터 점선까지 따라가면 두 번째 네 장 묶음의 마지막이 현재 시점이다. 두 조건 모두 미래 영상 열두 장을 예측한다."
    locator: "Fig. 10 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.29375v1#page=17
  - image: /paper/p/2612.29375/images/frozen-vlm.webp
    alt:
      en: "Frozen RynnBrain features enter a video transformer on the left. On the right a fully trained VLM feeds an action expert directly."
      ko: "왼쪽에서는 고정한 RynnBrain의 특징이 video transformer로 들어간다. 오른쪽 VLA는 전체 VLM을 학습하고 그 특징을 action expert에 직접 전달한다."
    caption:
      en: "Trace the purple arrows in (a). Four layers supply visual and language features to alternating video blocks. In (b) the action expert gets the features at every block, and the model predicts only actions."
      ko: "(a)의 보라색 화살표를 보면 네 층에서 가져온 시각·언어 특징이 video block 두 개마다 들어간다. (b)는 매 block에서 action expert가 이 특징을 받아 action만 예측한다."
    locator: "Fig. 7 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.29375v1#page=13
  - image: /paper/p/2612.29375/images/coupling.webp
    alt:
      en: "Six ways of connecting action generation to a video model, including shared attention in MoT and a separate readout in Intermediate."
      ko: "MoT의 shared attention과 Intermediate의 별도 읽기 경로를 포함해 영상과 action을 연결하는 여섯 가지 구조."
    caption:
      en: "Compare (d) with (e). WAMology-1 uses MoT on the robot. Intermediate exposes a single connection to the action network, which lets the authors change what the network reads in the controlled study."
      ko: "(d)와 (e)를 비교하자. 실물에서 쓴 WAMology-1은 MoT다. 통제 실험에서는 action network가 영상 특징을 읽는 경로가 하나인 Intermediate를 써서 그 입력을 바꿨다."
    locator: "Fig. 6 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.29375v1#page=12
  - image: /paper/p/2612.29375/images/world-modeling.webp
    alt:
      en: "Five model variants evaluated on four LIBERO suites, RoboDojo, RoboLab-120 and MolmoSpaces. Each dot marks a training seed."
      ko: "모델 다섯 가지의 LIBERO 네 종류, RoboDojo, RoboLab-120, MolmoSpaces 결과. 점 하나가 training seed 하나다."
    caption:
      en: "In the RoboLab-120 panel, follow green, blue and brown. Blue and brown give the action head the same kind of input. Their gap measures what training on future video contributes under that restriction."
      ko: "RoboLab-120에서 초록색, 파란색, 갈색 순서로 보자. 파란색과 갈색은 action head가 받는 입력의 종류가 같다. 두 막대의 차이가 이 조건에서 미래 영상 학습이 기여한 크기다."
    locator: "Fig. 25 · PDF p. 40"
    source: https://arxiv.org/pdf/2612.29375v1#page=40
---

## At a Glance

- **Problem.** A robot that predicts video usually starts with pretrained weights, learns from future images and uses its predictions to select actions. A single success rate hides which step helped.
- **Contribution.** WAMology trains over 200 policies and studies six design choices across more than three million closed-loop trials, then tests a combined policy on a real Franka.
- **Novelty.** An extra pass over observed frames lets the action head ignore predictions while the video network keeps learning to make them.
- **Evidence.** On RoboLab-120, the action head reached 13.9% with this restriction, 2.6% after also dropping video supervision and 38.4% with full access.
- **Limitation.** The real robot that saw past frames also looked again sooner. Its 80.0% success rate measures both choices together.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### A dropped spatula

In two trials starting from the same arrangement, a Franka arm picked up a spatula and dropped it. One policy picked it up again and stirred the black pot. The other never recovered. What could the successful policy see when it planned its next move? And how much of its advantage came from getting a fresh image sooner? [The authors’ paired stirring example](https://research.nvidia.com/labs/srl/projects/wamology/#findings)

A **world action model** (WAM) predicts what the cameras will see and what the robot should do over the same interval. Past observations and predicted images have distinct roles here. Past frames could show the tool moving out of the gripper. Predictions describe what might happen next. To understand what either can contribute, follow one planning cycle of WAMology-1, the policy used in the successful trial.

The physical setup has two fixed cameras and one wrist camera. The DROID policy uses one exterior view and the wrist view, each 192 × 320 pixels. It places the two side by side in a 192 × 640 image. It also receives seven joint positions, the gripper state and a language instruction that stays fixed throughout the trial. The instruction asks for stirring even while the gripper is empty. [Fig. 3](https://arxiv.org/pdf/2612.29375v1#page=7) · [Fig. 20](https://arxiv.org/pdf/2612.29375v1#page=33) · [Appendix C.3](https://arxiv.org/pdf/2612.29375v1#page=36)

### What the robot remembers and predicts

With a full history available, the model takes the opening frame of the episode and eight observations spaced one second apart, ending at the present. A frozen video encoder compresses the opening frame by itself and each subsequent group of four into one latent frame, a grid of features. The last group covers three seconds ago through now. Together these nine images yield three observed latents, with 480 tokens each. The version using only the current image gets one latent. [§5.6](https://arxiv.org/pdf/2612.29375v1#page=17)

{% assign timeline = page.figures[1] %}{% include paper-figure.html figure=timeline lang="en" %}

For training, the authors take demonstrations from DROID after removing idle intervals and holding out 5% of episodes. Each example also supplies twelve later images at 0.2-second intervals. These become three future latents. The corresponding action chunk contains 36 commands at 15 Hz, covering the same 2.4 seconds. Every command gives seven target joint positions relative to the start of the chunk, plus a binary gripper command. All 36 targets share one joint reference, so adding the offsets cumulatively would change the motion. [Appendices C.3](https://arxiv.org/pdf/2612.29375v1#page=36) [and D.8](https://arxiv.org/pdf/2612.29375v1#page=46)

The training objective is **flow matching**. The model sees clean observations alongside mixtures of the future targets and Gaussian noise. It learns the velocity along the straight path between each clean target and noise. The video and action streams can use different noise levels. On DROID, the total loss adds the video velocity loss to 0.25 times the action velocity loss. Observed frames stay out of both losses. At inference, four Euler steps carry the future and action variables from noise toward clean predictions. The policy can use the resulting features without ever rendering a movie. [Eq. 1](https://arxiv.org/pdf/2612.29375v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.29375v1#page=48)

Where does the instruction about the black pot enter? In addition to Wan’s text conditioning, a frozen RynnBrain 1.1 vision-language model processes images and text. A learned projection combines features from four layers. Every second block of the pretrained Wan 2.1 video transformer can read them through a cross-attention branch whose output projection starts at zero. This lets training introduce the extra information gradually. [§5.3](https://arxiv.org/pdf/2612.29375v1#page=12)

{% assign vlm = page.figures[2] %}{% include paper-figure.html figure=vlm lang="en" %}

In this **Mixture of Transformers** (MoT), each of 15 action blocks shares attention with one of the 30 video blocks. Action tokens can read video tokens. The video expert cannot read action tokens. During denoising, a command can therefore depend on features of the predicted trajectory of the tool. The paper does not identify a particular token that detected the drop. [Fig. 17](https://arxiv.org/pdf/2612.29375v1#page=31)

### When a retry counts

With history, the arm executes the first 15 of 36 commands, discards the remaining 21 and requests a new plan from fresh observations. Without history it executes 24 before asking again. That gives the robot roughly 1.0 or 1.6 seconds of commanded motion between decisions, plus the time it spends waiting for inference. If the spatula falls during those commands, the next observation offers a chance to change the grasp. The authors report no separate failure detector that interrupts a chunk. [§§4.4–4.5](https://arxiv.org/pdf/2612.29375v1#page=8)

The evaluator gives partial credit for grasping the spatula and getting its working end inside the pot. A trial succeeds if the robot attempts a stirring motion with that end inside the black pot within 60 seconds. Dropping the tool leaves time for a second grasp. The recovered trial therefore meets the criterion even though the first grasp failed. In the paired example the authors used the history model at 45,000 training steps and the current-frame model at 60,000. That example shows a recovery, while the task totals below tell us how often each policy finished. [Task T5, Table 12](https://arxiv.org/pdf/2612.29375v1#page=53) · [Paired trial details](https://research.nvidia.com/labs/srl/projects/wamology/#clips)

## Findings

### How much does the video loss buy?

To separate the training objective from the action head’s access to predictions, the authors switch to the **Intermediate** architecture. The 1.3B video transformer runs 30 blocks. A separate 12-block action transformer reads the features after block 18. The action loss can update the video backbone up to that point, while the video loss also trains the later blocks. This single connection gives the authors a place to control what reaches the action head. [§5.1](https://arxiv.org/pdf/2612.29375v1#page=9) · [Fig. 18](https://arxiv.org/pdf/2612.29375v1#page=32)

{% assign coupling = page.figures[3] %}{% include paper-figure.html figure=coupling lang="en" %}

All five variants use the same frozen RynnBrain features. In the **No future conditioning** variant the video model still learns to predict future frames. A second pass through the same backbone processes only observed frames. The action head reads that pass during both training and execution. This leaves a way for video supervision to improve the shared features even though the action head cannot inspect the predicted future. [Table 14](https://arxiv.org/pdf/2612.29375v1#page=55)

The table gives absolute success rates averaged over three seeds. Each LIBERO policy trains on simulated demonstrations for 20,000 steps. Each RoboLab policy trains on real DROID demonstrations for 60,000 steps and transfers to simulated Franka tabletop tasks with exterior and wrist views. [Table 1](https://arxiv.org/pdf/2612.29375v1#page=6) · [Fig. 25](https://arxiv.org/pdf/2612.29375v1#page=40)

| Variant | Video pretraining | Video loss | Head reads future | LIBERO, 2,000 trials per seed | RoboLab-120, 1,200 trials per seed |
| --- | --- | --- | --- | --- | --- |
| Full WAM | Yes | Yes | Yes | 98.3% | 38.4% |
| No video pretraining | No | Yes | Yes | 97.1% | 17.8% |
| No future conditioning | Yes | Yes | No | 97.0% | 13.9% |
| No video loss | Yes | No | No | 95.4% | 2.6% |
| Action only | No | No | No | 93.6% | 3.3% |

Holding the action head to observed frames and keeping the pretrained weights isolates a drop from 13.9% to 2.6% when video supervision disappears. That is 11.3 percentage points on RoboLab-120. Comparing 38.4% with 2.6% changes two things at once. The other comparison, from 38.4% to 13.9%, removes access to future features throughout training and execution. Replacing those predictions with noise only at test time gives an intermediate 26.3%, suggesting that learning with this connection also changes the policy. [§5.1, future conditioning](https://arxiv.org/pdf/2612.29375v1#page=10)

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="en" %}

On standard LIBERO, the corresponding loss comparison costs just 1.6 points. Changing camera viewpoints can even reverse the preference for future features. On the camera subset of LIBERO-PRO, restricting the action head to observations beats Full WAM by 18.7 points. The authors attribute this reversal to unreliable predictions under unfamiliar views. The difference across benchmarks also involves different demonstrations, tasks and shifts in appearance, so data volume alone cannot explain it. [§5.1](https://arxiv.org/pdf/2612.29375v1#page=10)

### Which design choices survive a change of task?

The architecture sweep keeps future prediction in five designs. Their averages span 38.7–40.8%, giving equal weight to the LIBERO family, RoboDojo and RoboLab-120. RoboDojo contributes 2,100 simulated trials on 42 bimanual ARX-X5 tasks with a head camera and two wrist cameras. Serving costs separate the designs more clearly. At batch one on a compiled H100 server, the three designs with actions inside the video backbone take 148–156 ms per chunk versus 230 ms for MoT, measured without history or the extra vision-language model. [Table 2](https://arxiv.org/pdf/2612.29375v1#page=13) · [Appendix C.2](https://arxiv.org/pdf/2612.29375v1#page=35) · [Table 22](https://arxiv.org/pdf/2612.29375v1#page=60)

What the network sees matters in several different ways. Adding frozen RynnBrain features to MoT without history raises RoboLab-120 success from 32.0% to 42.8%, yet changes RoboDojo from 14.3% to 15.3%. In a separate experiment with history, training a 5B transformer from scratch with a less compressed visual encoder gives it 480 tokens per latent instead of 120 and raises success from 16.2% to 22.3% on RoboLab-120. Those scores use each seed’s best checkpoint on a 40-task subset. [Table 3 and Fig. 8](https://arxiv.org/pdf/2612.29375v1#page=14)

The prediction target also matters. At matched frame timing and spatial grid, a randomly initialized 5B Intermediate model that predicts frozen DINOv2 patch features reaches 31.5% versus 17.9% with video autoencoder features. On held-out images a linear model can recover the robot’s position more reliably from DINOv2 features across the real-to-sim shift. The smaller 1.3B experiment shows no clear RoboLab advantage across three seeds. [Fig. 9](https://arxiv.org/pdf/2612.29375v1#page=16) · [Appendices D.6–D.7](https://arxiv.org/pdf/2612.29375v1#page=43)

The combined WAMology-1 policy reaches 49.9% on RoboLab-120 in its best run at 50,000 steps. The three-seed mean at 60,000 steps is 45.4%. On MolmoSpaces, the authors report 53.6% as an unweighted mean over nine household tasks covering 8,915 simulated episodes. Figure 12 compares these results with published scores from other teams, including 46.2% for Praxis-1 on RoboLab-120. [Fig. 12](https://arxiv.org/pdf/2612.29375v1#page=19) · [Checkpoint details](https://research.nvidia.com/labs/srl/projects/wamology/#results)

### Back at the black pot

The authors ran each policy on the same 20 initial conditions per task, randomizing the order of the policies in advance. No policy received fine-tuning on the physical setup. All six ran synchronously on one GB300. The last column measures mean model time for one chunk across the 160 trials. [Table 4](https://arxiv.org/pdf/2612.29375v1#page=21)

| Real Franka policy | Stirring, out of 20 | Towel folding, out of 20 | Eight tasks, 160 trials | ms per chunk |
| --- | --- | --- | --- | --- |
| WAMology-1, history, 15 actions | 16 | 15 | 80.0% | 237 |
| WAMology-1, current frame, 24 actions | 2 | 20 | 60.6% | 238 |
| WAMology-1-DINO | 4 | 14 | 45.0% | 156 |
| DreamZero | 12 | 20 | 71.3% | 1,974 |
| Cosmos 3-Nano | 8 | 20 | 61.9% | 399 |
| π0.5 | 1 | 13 | 46.3% | 17 |

The two MoT policies completed 128 and 97 trials. Stirring alone accounts for 14 of the 31 additional successes. Their mean progress scores for stirring were 0.833 and 0.367, so even the policy that finished twice completed some earlier stages. On the towel task, which requires one half to cover at least 70% of the other within 120 seconds, the current-frame policy won all 20 trials. [Tables 12–13](https://arxiv.org/pdf/2612.29375v1#page=53)

Shortening execution can itself change success. On RoboLab-40 the authors tested 14 current-frame checkpoints at both lengths. All 14 did better with 24 actions than with 15, by 8.4 points on average. That result helps explain why the authors chose different lengths. It cannot tell us how often either robot would have recovered the spatula at the other length. [Appendix C.3](https://arxiv.org/pdf/2612.29375v1#page=36)

## Further Analysis

WAMology offers a useful control for policies trained on video. Keep the auxiliary task active and change which features the action head can read. A complementary experiment in [WM-Horizon varies when a fixed policy looks again](/paper/p/2612.24268/) using attention to observed and predicted frames.

**Proposed check.** Cross both histories with both execution lengths at matched training steps on the same stirring layouts, logging drops, successful re-grasps, cumulative waiting time and completion within 60 seconds to separate opportunities to retry from the ability to recover. [Real-robot protocol](https://arxiv.org/pdf/2612.29375v1#page=8)

### Related Papers

- [How Ψ₀.₁ steers a humanoid using a predicted camera view](/paper/p/2612.06431/)
- [How Cardea adjusts access to predicted video for each action chunk](/paper/p/2612.27229/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 미래 영상을 예측하는 robot policy는 보통 video pretraining을 거치고, 미래 영상을 맞히도록 학습하고, 그 예측을 보고 동작을 정한다. 최종 success rate만으로는 어느 단계가 도움이 됐는지 알기 어렵다.
- **기여.** WAMology는 policy 200개 이상을 학습해 300만 회가 넘는 closed-loop trial에서 여섯 가지 설계 선택을 비교하고, 그 결과를 조합한 policy를 실물 Franka에서 시험했다.
- **Novelty.** 관측한 frame만 따로 backbone에 한 번 더 통과시키면 영상 예측 학습을 유지하면서 action head가 예측 결과를 읽는 경로만 차단할 수 있다.
- **검증.** RoboLab-120에서 이 경로를 막으면 13.9%, 여기에 video loss까지 없애면 2.6%, 둘 다 유지하면 38.4%였다.
- **한계.** 과거 영상까지 본 실물 로봇은 다음 관측도 더 일찍 받았다. 80.0%는 두 선택이 함께 반영된 success rate다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 주걱을 떨어뜨린 뒤

같은 배치에서 시작한 두 번의 실물 실험에서 Franka 로봇 팔이 주걱을 집었다가 놓쳤다. 한쪽은 주걱을 다시 집어 검은 냄비를 저었다. 다른 쪽은 끝내 복구하지 못했다. 주걱을 다시 집은 policy는 다음 동작을 정하는 순간에 무엇을 볼 수 있었을까? 새 영상을 더 빨리 받은 덕분에 생긴 차이는 얼마나 될까? [저자들이 공개한 두 번의 젓기 실험](https://research.nvidia.com/labs/srl/projects/wamology/#findings)

**World action model(WAM)**은 같은 시간 구간에 카메라에 무엇이 보일지, 로봇이 어떻게 움직일지를 함께 예측한다. 과거 관측과 미래 예측은 여기서 서로 다른 역할을 맡는다. 과거 영상에는 주걱이 gripper에서 빠져나온 과정이 남을 수 있다. 예측 영상에는 이제부터 일어날 법한 일이 담긴다. 성공한 시도에서 쓴 WAMology-1이 한 번의 계획을 만드는 과정을 따라가 보자.

실물 장비에는 고정 외부 카메라 두 대와 손목 카메라 한 대가 있다. DROID policy에 넣는 영상은 외부 시점 하나와 손목 시점 하나다. 각각 192 × 320인 두 영상을 가로로 이어 192 × 640 크기로 만든다. 여기에 관절 일곱 개의 위치와 gripper 상태, 시행 내내 고정된 언어 지시가 들어간다. 주걱을 놓쳐 손이 비어도 지시는 여전히 검은 냄비를 저으라는 내용이다. [Fig. 3](https://arxiv.org/pdf/2612.29375v1#page=7) · [Fig. 20](https://arxiv.org/pdf/2612.29375v1#page=33) · [Appendix C.3](https://arxiv.org/pdf/2612.29375v1#page=36)

### 과거를 어디까지 보고 미래를 얼마나 길게 예측하나

관측이 충분히 쌓인 시점에는 episode의 첫 frame을 따로 두고, 7초 전부터 현재까지 1초 간격으로 여덟 장을 뽑는다. 가중치를 고정한 video encoder는 첫 장을 단독으로 처리하고 이후 네 장씩을 묶어 각각 특징을 격자 모양으로 압축한 latent frame 하나를 만든다. 마지막 묶음은 3초 전부터 지금까지다. 이렇게 아홉 장이 관측을 담은 latent 세 개가 되고, 각각 480개 token을 갖는다. 현재 영상만 쓰는 모델에는 latent 하나가 들어간다. [§5.6](https://arxiv.org/pdf/2612.29375v1#page=17)

{% assign timeline = page.figures[1] %}{% include paper-figure.html figure=timeline lang="ko" %}

학습에는 로봇이 움직이지 않는 구간을 걸러 낸 DROID 시연을 쓰고 episode의 5%는 검증용으로 남긴다. 학습 표본 하나에는 관측 시점 이후 0.2초 간격으로 뽑은 열두 장도 들어 있다. 이 열두 장이 future latent 세 개가 된다. 같은 2.4초를 덮는 action chunk에는 15 Hz로 기록한 명령 36개가 들어간다. 명령 하나는 chunk 시작 시점에 대한 관절 일곱 개의 상대 목표 위치와 이진 gripper 명령이다. 36개 목표의 기준점이 모두 같기 때문에 직전 명령에 변화량을 계속 더하면 궤적이 달라진다. [Appendix C.3](https://arxiv.org/pdf/2612.29375v1#page=36) · [Appendix D.8](https://arxiv.org/pdf/2612.29375v1#page=46)

학습 목표는 **flow matching**이다. 관측은 그대로 주고, 미래 영상 특징과 action에는 각각 Gaussian noise를 섞는다. 모델은 원래 목표와 noise를 잇는 직선 위에서 어느 방향으로 얼마나 이동해야 하는지 나타내는 velocity를 학습한다. 영상과 action에 섞는 noise의 비율은 서로 다를 수 있다. DROID에서는 영상의 velocity loss에 action의 velocity loss를 0.25배 해서 더한다. 관측 frame에는 두 loss를 모두 적용하지 않는다. Inference에서는 noise로 시작해 네 번의 Euler step으로 미래 영상 특징과 action을 함께 복원한다. 영상을 사람이 볼 수 있는 픽셀로 변환하는 과정은 생략한다. [Eq. 1](https://arxiv.org/pdf/2612.29375v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.29375v1#page=48)

검은 냄비를 고르라는 지시는 어디로 들어갈까? Wan 자체의 text conditioning에 더해 가중치를 고정한 vision-language model인 RynnBrain 1.1이 영상과 문장을 처리한다. 학습 가능한 projection이 네 층의 특징을 합친다. 사전학습한 Wan 2.1 video transformer의 두 block마다 cross-attention 경로가 이 특징을 읽는다. 이 경로의 출력 projection을 0으로 초기화해 학습이 진행되면서 새 정보가 점차 반영되게 했다. [§5.3](https://arxiv.org/pdf/2612.29375v1#page=12)

{% assign vlm = page.figures[2] %}{% include paper-figure.html figure=vlm lang="ko" %}

이 **Mixture of Transformers(MoT)** 구조에서 action block 15개는 각각 video block 30개 중 하나와 attention을 공유한다. Action token은 video token을 읽을 수 있다. 반대 방향은 막혀 있다. 따라서 denoising 도중에 주걱이 어떻게 움직일지 예측한 특징이 다음 명령에 영향을 줄 수 있다. 주걱을 놓쳤다고 판단한 특정 token을 저자들이 찾아낸 것은 아니다. [Fig. 17](https://arxiv.org/pdf/2612.29375v1#page=31)

### 주걱을 다시 집어도 성공할 수 있는 이유

과거 영상을 쓰는 로봇은 36개 명령 중 앞의 15개를 실행한 뒤 나머지 21개를 버리고 새 관측으로 다음 계획을 요청한다. 현재 영상만 쓰면 24개를 실행하고 다시 요청한다. 명령대로 움직이는 시간은 각각 약 1.0초와 1.6초이고 여기에 inference를 기다리는 시간이 더해진다. 이 구간에 주걱이 빠졌다면 다음 관측을 받은 뒤에 잡는 동작을 바꿀 기회가 생긴다. 실행 중간에 chunk를 끊는 별도의 실패 감지기는 논문에 보고되지 않았다. [§§4.4–4.5](https://arxiv.org/pdf/2612.29375v1#page=8)

채점자는 주걱을 잡고 주걱 끝을 냄비 안에 넣기까지의 단계에도 부분 점수를 준다. 60초 안에 주걱 끝이 검은 냄비 안에 있는 상태로 젓는 동작을 시도하면 성공이다. 주걱을 놓쳐도 시간이 남아 있으면 다시 잡을 수 있다. 앞서 본 복구 사례는 그래서 첫 grasp에 실패하고도 성공 조건을 충족했다. 저자들이 나란히 공개한 두 시도에서 과거 영상을 쓰는 모델은 45,000 step, 현재 영상만 쓰는 모델은 60,000 step 학습한 시점이다. 두 영상은 실제 복구 사례를 보여 준다. 각 모델이 얼마나 자주 끝까지 해냈는지는 아래 과제별 집계로 확인할 수 있다. [Table 12의 T5](https://arxiv.org/pdf/2612.29375v1#page=53) · [두 시행의 조건](https://research.nvidia.com/labs/srl/projects/wamology/#clips)

## 검증 결과

### Video loss만으로 얻는 이득은 얼마인가

영상 예측을 배우는 효과와 그 예측을 보고 동작을 정하는 효과를 구분하기 위해 저자들은 **Intermediate** 구조를 썼다. 1.3B video transformer는 30개 block을 전부 통과한다. 별도 12개 block으로 이루어진 action transformer는 video block 18 직후의 특징을 읽는다. Action loss는 그 지점까지 video backbone을 갱신할 수 있고 video loss는 그 이후의 block도 학습한다. 두 network를 잇는 경로가 하나라서 이 지점에서 action head가 받는 정보를 통제할 수 있다. [§5.1](https://arxiv.org/pdf/2612.29375v1#page=9) · [Fig. 18](https://arxiv.org/pdf/2612.29375v1#page=32)

{% assign coupling = page.figures[3] %}{% include paper-figure.html figure=coupling lang="ko" %}

다섯 가지 모델은 같은 frozen RynnBrain의 특징을 쓴다. **No future conditioning**에서도 video model은 미래 영상을 예측하는 법을 계속 배운다. 대신 같은 backbone에 관측 frame만 넣어 한 번 더 계산한다. 학습할 때도 실행할 때도 action head는 이 두 번째 계산 결과를 읽는다. 이제 action head가 미래 예측을 직접 볼 수 없어도 영상 예측 학습이 공유하는 특징을 개선할 여지가 남는다. [Table 14](https://arxiv.org/pdf/2612.29375v1#page=55)

아래는 세 seed의 절대 success rate 평균이다. LIBERO에서는 simulation 시연으로 20,000 step 학습한다. RoboLab에서는 실물 DROID 시연으로 60,000 step 학습한 모델을 외부와 손목 시점이 있는 가상 Franka의 탁상 과제에 추가 학습 없이 적용한다. [Table 1](https://arxiv.org/pdf/2612.29375v1#page=6) · [Fig. 25](https://arxiv.org/pdf/2612.29375v1#page=40)

| 모델 | Video pretraining | Video loss | Action head의 미래 참조 | LIBERO, seed당 2,000회 | RoboLab-120, seed당 1,200회 |
| --- | --- | --- | --- | --- | --- |
| Full WAM | 사용 | 사용 | 허용 | 98.3% | 38.4% |
| No video pretraining | 미사용 | 사용 | 허용 | 97.1% | 17.8% |
| No future conditioning | 사용 | 사용 | 차단 | 97.0% | 13.9% |
| No video loss | 사용 | 미사용 | 차단 | 95.4% | 2.6% |
| Action only | 미사용 | 미사용 | 차단 | 93.6% | 3.3% |

사전학습 가중치를 유지하고 action head가 관측한 frame만 읽도록 맞춘 두 조건에서 영상 예측 학습을 끄면 13.9%에서 2.6%로 떨어진다. RoboLab-120에서 11.3%p 차이다. 38.4%와 2.6%를 바로 비교하면 두 가지가 동시에 달라진다. 나머지 38.4%와 13.9%의 비교에서는 학습과 실행 전 과정에서 미래 특징에 대한 접근을 차단했다. 학습은 그대로 마치고 실행 시점에만 예측 결과를 noise로 바꾸면 중간인 26.3%가 나온다. 이 연결을 쓰며 배운 과정도 policy에 영향을 줬을 가능성이 있다. [§5.1의 future conditioning 실험](https://arxiv.org/pdf/2612.29375v1#page=10)

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="ko" %}

기본 LIBERO에서 같은 두 조건의 video loss 차이는 1.6%p에 그친다. 카메라 시점을 바꾸면 미래 특징을 쓰는 쪽이 오히려 불리할 때도 있다. LIBERO-PRO 중 카메라를 옮긴 조건에서는 관측만 읽는 action head가 Full WAM보다 18.7%p 앞섰다. 저자들은 낯선 시점에서 영상 예측의 신뢰도가 떨어진 탓으로 해석한다. Benchmark에 따라 시연의 종류와 과제, 시각적 변화도 다르므로 데이터의 양만으로 이 차이를 설명하기는 어렵다. [§5.1](https://arxiv.org/pdf/2612.29375v1#page=10)

### 과제가 바뀌어도 도움이 되는 설계는 무엇인가

영상과 action을 연결하는 방식을 비교한 실험에서 미래 예측을 유지한 구조 다섯 가지의 평균은 38.7~40.8%였다. LIBERO 계열, RoboDojo, RoboLab-120에 같은 가중치를 준 평균이다. RoboDojo에서는 머리와 양쪽 손목에 카메라가 있는 양팔 ARX-X5로 가상 과제 42개를 2,100회 평가했다. 구조별 차이는 inference 시간에서 더 뚜렷하다. 과거 영상과 추가 vision-language model을 빼고 H100 한 대에서 compile 후 batch 1로 재면, video backbone 안에서 action까지 처리하는 세 구조는 chunk당 148~156 ms, MoT는 230 ms가 걸렸다. [Table 2](https://arxiv.org/pdf/2612.29375v1#page=13) · [Appendix C.2](https://arxiv.org/pdf/2612.29375v1#page=35) · [Table 22](https://arxiv.org/pdf/2612.29375v1#page=60)

모델이 보는 정보를 바꾼 실험도 있다. 현재 영상만 쓰는 MoT에 frozen RynnBrain의 특징을 더하자 RoboLab-120은 32.0%에서 42.8%로 올랐고 RoboDojo는 14.3%에서 15.3%로 변했다. 과거 영상까지 넣은 별도 실험에서는 무작위로 초기화한 5B transformer를 학습할 때 영상의 공간 압축률을 낮췄다. Latent당 120개이던 token이 480개로 늘고 RoboLab-120은 16.2%에서 22.3%로 올랐다. 이 결과는 40개 과제의 부분집합에서 seed마다 가장 좋았던 checkpoint를 골라 평가한 값이다. [Table 3과 Fig. 8](https://arxiv.org/pdf/2612.29375v1#page=14)

어떤 특징을 예측하도록 학습하느냐도 영향을 준다. Frame 간격과 공간 격자를 맞춘 뒤 5B Intermediate의 video transformer를 처음부터 학습했다. 고정한 DINOv2의 patch 특징을 예측하게 하면 31.5%, video autoencoder의 특징을 예측하게 하면 17.9%였다. 학습에 쓰지 않은 영상에서 선형 모델로 로봇의 위치를 복원할 때도 실물에서 simulation으로 옮겨 가며 더 잘 유지된 쪽은 DINOv2였다. 더 작은 1.3B 실험에서는 세 seed를 비교했을 때 RoboLab의 이득이 뚜렷하지 않았다. [Fig. 9](https://arxiv.org/pdf/2612.29375v1#page=16) · [Appendices D.6–D.7](https://arxiv.org/pdf/2612.29375v1#page=43)

여러 설계를 합친 WAMology-1이 RoboLab-120에서 기록한 49.9%는 50,000 step의 최고 성적이다. 60,000 step에서 세 seed를 평균하면 45.4%다. MolmoSpaces의 53.6%는 가상 가정환경에서 총 8,915회 실행한 아홉 과제의 success rate를 같은 비중으로 평균한 값이다. Fig. 12에서 비교한 Praxis-1의 RoboLab-120 46.2% 등 다른 팀의 수치는 각 팀이 공개한 결과를 가져왔다. [Fig. 12](https://arxiv.org/pdf/2612.29375v1#page=19) · [Checkpoint 설명](https://research.nvidia.com/labs/srl/projects/wamology/#results)

### 다시 검은 냄비 앞에서

저자들은 각 과제에서 같은 초기 조건 20개를 모든 policy에 쓰고 각 조건에서 실행할 policy 순서를 미리 무작위로 정했다. 이 실물 환경의 데이터로 추가 학습한 policy는 없다. 여섯 모델 모두 GB300 한 대에서 동기식으로 실행했다. 마지막 열은 160회 시행에 걸쳐 측정한 chunk당 평균 inference 시간이다. [Table 4](https://arxiv.org/pdf/2612.29375v1#page=21)

| 실물 Franka policy | 젓기 성공, 20회 중 | 수건 접기 성공, 20회 중 | 여덟 과제 총 160회 | chunk당 ms |
| --- | --- | --- | --- | --- |
| WAMology-1, 과거 포함, 15개 실행 | 16 | 15 | 80.0% | 237 |
| WAMology-1, 현재만, 24개 실행 | 2 | 20 | 60.6% | 238 |
| WAMology-1-DINO | 4 | 14 | 45.0% | 156 |
| DreamZero | 12 | 20 | 71.3% | 1,974 |
| Cosmos 3-Nano | 8 | 20 | 61.9% | 399 |
| π0.5 | 1 | 13 | 46.3% | 17 |

두 MoT policy가 끝까지 성공한 횟수는 각각 128회와 97회다. 늘어난 31회 중 14회가 젓기에서 나왔다. 젓기의 평균 progress score는 각각 0.833과 0.367이다. 두 번만 성공한 쪽도 그 앞 단계까지는 일부 수행했다는 뜻이다. 120초 안에 수건의 한쪽 절반이 다른 절반의 70% 이상을 덮어야 하는 수건 접기에서는 현재 영상만 쓰는 쪽이 20번 모두 성공했다. [Tables 12–13](https://arxiv.org/pdf/2612.29375v1#page=53)

한 번에 실행하는 길이 자체가 성적을 바꿀 수 있다. 저자들은 RoboLab-40에서 현재 영상만 쓰는 checkpoint 14개를 두 실행 길이로 각각 시험했다. 14개 모두 15개씩 실행할 때보다 24개씩 실행할 때 성적이 좋았고, 차이는 평균 8.4%p였다. 두 모델의 실행 길이를 다르게 고른 이유를 짐작할 수 있는 근거다. 다만 실물에서 실행 길이를 서로 바꿨을 때 주걱을 다시 잡은 횟수까지 알려 주지는 않는다. [Appendix C.3](https://arxiv.org/pdf/2612.29375v1#page=36)

## 추가 분석

영상으로 학습하는 policy에서 WAMology의 통제 방법을 가져올 만하다. 보조 학습을 유지한 채 action head가 읽는 특징만 바꾸는 방식이다. 관측과 예측에 보내는 attention으로 [같은 policy가 다시 관측하는 시점을 바꾼 WM-Horizon 실험](/paper/p/2612.24268/)을 함께 보면 실행 길이도 따로 검증할 방법을 알 수 있다.

**확인 제안.** 학습 step과 젓기 초기 배치를 맞추고 과거 영상 유무와 실행 길이 두 가지를 교차해 주걱을 놓친 횟수, 다시 집은 횟수, 누적 대기 시간과 60초 내 성공 여부를 기록하면 재시도 기회가 늘었는지 복구 능력이 좋아졌는지 구분할 수 있다. [실물 평가 절차](https://arxiv.org/pdf/2612.29375v1#page=8)

### 관련 논문

- [Ψ₀.₁이 예측한 카메라 영상으로 휴머노이드의 이동을 제어하는 방법](/paper/p/2612.06431/)
- [Cardea가 동작 묶음마다 미래 영상의 활용량을 조절하는 방식](/paper/p/2612.27229/)
