---
layout: paper-brief
nav_exclude: true
section: paper
title: "OpenLAM: A Latent Action Foundation Model for World Modeling and Robot Control"
description: "How does OpenLAM teach π0.5 from video? On YAM, test tube insertion rose from 5 to 16 successes in 20 trials, while plug insertion stayed at 17."
paper_id: arxiv:2612.49308
permalink: /paper/p/2612.49308/
comment_id: paper-2612.49308
date: '2027-01-01'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Zuojin Tang", "Yunchuan Peng", "Jingzhou You", "Zeyu Guo", "Yechi Liu", "Renwen Cui", "Siyi Lang", "Feifan Luo", "Haisen He", "Tiancai Jiao", "Yifan Bai", "Xizhou Bu", "Bin Liu", "De Ma", "Zhengqin Lai", "Xinpan Meng", "Haoyun Liu", "Zihao Liu", "Songlin Dong", "De Cheng", "Zhijie Kang", "Hanqi Zhang", "Chunsen Huang", "Gangcheng Zhang", "Xinyuan Chang", "Zhiheng Ma", "Gang Pan"]
affiliations: ["Primotion", "Zhejiang University", "Xidian University", "Xi’an Jiaotong University", "Institute of Automation, Chinese Academy of Sciences", "Shenzhen University of Advanced Technology", "Northwestern Polytechnical University", "Southern University of Science and Technology", "Fudan University", "Zhongguancun Academy", "Harbin Institute of Technology", "Nanjing University"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49308v1
aliases: ["OpenLAM", "OpenLAM-14B", "OpenWAM + OpenLAM", "π0.5 + OpenLAM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49308v1
  - label: Project
    url: https://primotion-ai.github.io/OpenLAM/
  - label: Code
    url: https://github.com/primotion-ai/OpenLAM
summary: "OpenLAM learns how a scene changes from pairs of video frames and teaches π0.5 to predict that change alongside robot commands. Across six physical tasks on YAM and Piper, π0.5 went from 65 to 94 successes in 120 trials, with a tie on plug insertion."
summary_ko: "OpenLAM은 영상 두 프레임에서 장면의 변화를 학습하고 π0.5가 로봇 명령과 함께 그 변화를 예측하도록 가르친다. YAM과 Piper의 실물 여섯 과제에서 π0.5의 성공 횟수는 120회 중 65회에서 94회로 늘었고, 플러그 삽입에서는 두 정책이 동률이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, domain.computer-vision, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, topic.dexterous-manipulation, contribution.method, contribution.model, contribution.empirical-analysis, artifact.encoder, artifact.training-recipe, modelscope.foundation-model, family.action-model, backbone.transformer, goal.generalization, goal.success-improvement, release.open-code, repro.hyperparameters]
featured_tags: [objective.inverse-dynamics, family.world-model, family.wam, lineage.pi0-5-based, metric.real-robot-success-rate]
conditions:
  - label: "OpenLAM · 72 million unlabeled RGB pairs from 11 sources · four sizes trained on identical pairs"
    source: "§§2.1, 3 and 5.2.2, Table 1, Fig. 3, Tables 19–23, App. A.3"
    tags: [methodrole.proposed-method, family.vision-encoder, trainstage.pretraining, learning.self-supervised-learning, objective.inverse-dynamics, objective.reconstruction, dataunit.image-pair, resourcerole.training-source, datasource.human-video, datasource.robot-demonstrations, datasource.real-world-data, datasource.simulation-data, datasetname.droid, traincoverage.multi-embodiment-training, traincoverage.multi-domain-training, dataquality.data-scaling, ablation.data-matched]
    sensors:
      - [modality.rgb, stage.training-only, use.training-target]
  - label: "LARYBench · four normalized action regressions and two composite classifications on frozen encoders"
    source: "§5.2, Figs. 8–10, Tables 4–5, App. A.1–A.2"
    tags: [methodrole.proposed-method, adapt.frozen-backbone, evalenv.offline-replay, protocol.offline-evaluation, taskgen.classification, taskgen.representation-probing, mechanism.regression, objective.action-regression, bench.calvin, bench.vlabench, annotation.action-label, evalcoverage.multi-task-evaluation]
  - label: "Wan2.2-TI2V-5B · OpenLAM conditioning and command prediction on RT-1 and nuScenes"
    source: "§§2.2, 4.1, 5.3.1–2, Fig. 4, Tables 2 and 7–8, App. A.4 and B.1"
    tags: [methodrole.proposed-method, family.world-model, lineage.world-model, trainstage.fine-tuning, adapt.full-fine-tuning, adapt.module-addition, backbone.dit, mechanism.flow-matching, fusion.cross-attention, objective.velocity-prediction, taskgen.video-prediction, inference.multi-step, datasetname.open-x-embodiment, datasource.robot-demonstrations, dataunit.video-clip, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, exposure.held-out]
  - label: "Wan masked control · zeros for video inputs with identical motion targets and native commands"
    source: "Tables 7–8, App. A.4, Table 25"
    tags: [methodrole.ablation, family.world-model, probe.controlled-ablation, probe.matched-baseline, taskgen.video-prediction, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "Cross-scene generation · 160 paired input interventions and 96 MIND source–target pairs"
    source: "§§5.3.3–4, Tables 9–10 and 29"
    tags: [methodrole.proposed-method, family.world-model, taskgen.video-prediction, transfer.cross-embodiment-transfer, evalenv.offline-replay, protocol.offline-evaluation, probe.input-perturbation, metric.pose-error, statistics.paired-trials]
  - label: "OpenWAM with OpenLAM · LIBERO, LIBERO-Plus, LIBERO-Pro and Modified LIBERO-OOD · two views"
    source: "§§4.2 and 5.4.1–2, Tables 11–13, 26 and 30, App. B.2.1"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, trainstage.fine-tuning, adapt.module-addition, mechanism.flow-matching, objective.velocity-prediction, evalenv.simulation, bench.libero, bench.libero-pro, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-combination, robust.visual-shift, robust.sensor-noise, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "Local OpenWAM baseline · same 800 LIBERO-Pro trials and 4,500 Modified LIBERO-OOD resets"
    source: "Table 13, App. B.2.1 and B.2.3"
    tags: [methodrole.baseline, family.wam, bench.libero-pro, bench.libero, evalenv.simulation, probe.matched-baseline, statistics.paired-trials, exposure.out-of-distribution, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "OpenWAM with OpenLAM · RoboTwin 2.0 Clean2Random · 50 bimanual tasks in two conditions"
    source: "Table 14, App. B.2.2, Tables 26 and 30"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, trainstage.fine-tuning, adapt.module-addition, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.out-of-distribution, unseen.unseen-instruction, robust.visual-shift, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "OpenWAM with OpenLAM · Interactive VLABench · five evaluation tracks"
    source: "Table 15, App. B.2.2, Tables 26 and 30"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, trainstage.fine-tuning, adapt.module-addition, evalenv.simulation, bench.vlabench, unseen.unseen-category, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Published OpenWAM-α scores · LIBERO, LIBERO-Plus, RoboTwin 2.0 and Interactive VLABench"
    source: "Tables 11–12 and 14–15, App. B.2.3"
    tags: [methodrole.baseline, family.wam, bench.libero, bench.robotwin-2-0, bench.vlabench, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "YAM · π0.5 with OpenLAM · handoff and plug insertion, test tube insertion, carton folding and pen capping"
    source: "§§4.3 and 5.5, Figs. 6 and 17–20, Table 27, App. B.3"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, mechanism.flow-matching, objective.velocity-prediction, learning.imitation-learning, evalenv.real-robot, armcount.bimanual, action.gripper-command, task.grasping, task.handover, task.insertion, task.folding, scenario.tabletop, scenario.multi-stage, exposure.in-distribution, exposure.out-of-distribution, robust.visual-shift, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "YAM · π0.5 teacher scaling and independent versus shared target projections"
    source: "§§5.2.2 and 5.7.2, Tables 3 and 18, Fig. 24"
    tags: [methodrole.ablation, family.vla, modelname.pi0-5, probe.controlled-ablation, ablation.data-matched, evalenv.real-robot, task.insertion, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Piper · π0.5 with OpenLAM · duck sorting and block stacking"
    source: "Figs. 17–20, Table 27, App. B.3"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, mechanism.flow-matching, evalenv.real-robot, task.pick-and-place, action.gripper-command, robust.visual-shift, exposure.out-of-distribution, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "Physical π0.5 baseline · identical demonstrations within task · YAM and Piper"
    source: "Figs. 17–20, App. B.3"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.real-robot, task.insertion, task.handover, task.pick-and-place, robust.visual-shift, exposure.out-of-distribution, ablation.data-matched, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo-X · OpenWAM with OpenLAM · six tasks across seven simulated hands"
    source: "§§4.4 and 5.6, Fig. 7, Tables 16 and 28, App. B.2.2"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, trainstage.fine-tuning, adapt.module-addition, mechanism.flow-matching, evalenv.simulation, eef.dexterous-hand, eefmodel.allegro-hand, eefmodel.leap-hand, eefmodel.wuji-hand, eefmodel.sharpa-wave, action.joint-position, armcount.bimanual, traincoverage.multi-embodiment-training, evalcoverage.multi-embodiment-evaluation, execution.closed-loop, execution.receding-horizon, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DexJoCo-X · OpenWAM baseline across the same seven hands"
    source: "Table 16, App. B.2.2"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, eef.dexterous-hand, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexJoCo-X · OpenWAM with six latent branch configurations"
    source: "Table 17, Fig. 23, App. B.2.2"
    tags: [methodrole.ablation, family.wam, evalenv.simulation, eef.dexterous-hand, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Wuji hardware · OpenWAM with OpenLAM · tube return, plug insertion, mug hanging and milk tea packing"
    source: "§§4.4 and 5.6, Figs. 21–22, Table 28, App. B.3"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, trainstage.fine-tuning, adapt.module-addition, evalenv.real-robot, eef.dexterous-hand, eefmodel.wuji-hand, action.joint-position, action.cartesian-pose, task.insertion, task.grasping, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Wuji hardware · OpenWAM with mutual attention · four tasks"
    source: "Fig. 22, App. B.3"
    tags: [methodrole.baseline, family.wam, evalenv.real-robot, eef.dexterous-hand, eefmodel.wuji-hand, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "H20 offline replay · model latency with and without joint latent prediction for YAM, LIBERO and DexJoCo-X"
    source: "App. C, Table 31"
    tags: [methodrole.ablation, family.vla, family.wam, modelname.pi0-5, evalenv.offline-replay, protocol.offline-evaluation, execution.action-chunking, metric.latency]
figures:
  - image: /paper/p/2612.49308/images/figure-3.png
    alt:
      en: "An encoder reads two frames and a decoder combines sampled latent actions with patches from the first frame."
      ko: "Encoder가 두 프레임을 읽고 decoder가 첫 프레임의 patch와 표본으로 뽑은 latent action을 결합하는 구조."
    caption:
      en: "Follow the blue arrow along the bottom. The first frame reaches the decoder directly. The purple path carries the information that helps it reconstruct the later frame."
      ko: "아래 파란 화살표를 따라가면 첫 프레임이 decoder로 바로 들어간다. 보라색 경로에는 뒤 프레임을 복원하는 데 필요한 정보가 실린다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.49308v1#page=6
  - image: /paper/p/2612.49308/images/figure-18.png
    alt:
      en: "Six series of photographs showing what the grippers do on YAM and Piper."
      ko: "YAM과 Piper의 gripper가 실물 여섯 과제를 수행하는 연속 사진."
    caption:
      en: "Follow the bottom row from the overhead view of the handoff to the right wrist view of the socket. Compare it with the tube and rack at the top. The final views show what the gripper must leave in place."
      ko: "맨 아래 줄에서 플러그를 건네는 overhead view를 보고 오른쪽 wrist view에서 콘센트를 찾는다. 맨 위 시험관과 rack도 마지막 장면에서 gripper가 물체를 어디에 남겨야 하는지 확인할 수 있다."
    locator: "Fig. 18"
    source: https://arxiv.org/pdf/2612.49308v1#page=32
  - image: /paper/p/2612.49308/images/figure-6.png
    alt:
      en: "Three views of a plug feed the frozen OpenLAM teacher above and the π0.5 policy below."
      ko: "플러그가 보이는 세 카메라의 영상이 위쪽의 고정된 OpenLAM teacher와 아래쪽 π0.5 policy로 들어가는 경로."
    caption:
      en: "The upper path has adjacent frames for each camera. In the lower path the action expert learns two predictions. The purple output goes to the robot, and the green tokens inform each update of that output."
      ko: "위쪽 경로는 카메라마다 연속 두 프레임을 읽는다. 아래쪽 action expert는 두 가지 예측을 배운다. 보라색 출력이 로봇으로 가고, 초록색 token은 그 출력을 갱신할 때 쓰인다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.49308v1#page=12
  - image: /paper/p/2612.49308/images/figure-24.png
    alt:
      en: "One shared projection on the left and separate overhead, right wrist and left wrist projections on the right."
      ko: "왼쪽의 shared projection 하나와 오른쪽의 overhead, 오른 손목, 왼 손목별 independent projection 세 개."
    caption:
      en: "Count the maps labeled G. These maps compress the teacher targets. Both designs keep separate input and output heads for the three views."
      ko: "G로 표시한 선형 변환의 개수를 비교한다. 여기서 달라지는 부분은 teacher target을 압축하는 방식이다. 두 설계 모두 세 카메라의 입력과 출력 head는 따로 둔다."
    locator: "Fig. 24"
    source: https://arxiv.org/pdf/2612.49308v1#page=36
  - image: /paper/p/2612.49308/images/figure-20.png
    alt:
      en: "Paired success rates for tube insertion, plug insertion and duck sorting in standard and changed scenes."
      ko: "시험관 삽입, 플러그 삽입, 오리 분류의 기본 장면과 변경 장면별 success rate."
    caption:
      en: "The three center pairs all show the same plug task. The standard surface gives a tie. The triangular pattern and the cat print open gaps of 15 and 45 percentage points."
      ko: "가운데 세 쌍은 모두 같은 플러그 과제다. 기본 작업대에서는 동률이다. 삼각형 무늬와 고양이 무늬에서 각각 15%p와 45%p의 차이가 난다."
    locator: "Fig. 20"
    source: https://arxiv.org/pdf/2612.49308v1#page=33
---

## At a Glance

- **Problem.** A person and a robot can move a cup along the same path using completely different grasps. Most human videos lack the motor commands that a robot policy learns to predict.
- **Contribution.** OpenLAM learns motion from 72 million pairs of RGB frames without command labels. One frozen encoder then supplies motion examples for a video generator and training targets for two kinds of robot policy.
- **Novelty.** To reconstruct the second frame, a decoder gets the first frame and seven learned vectors. During policy training, each camera gets a prediction target derived from those vectors for every action step.
- **Evidence.** On a physical YAM robot, π0.5 went from 5 to 16 successful tube insertions in 20 trials. Both policies seated the plug in 17 of 20 trials.
- **Limitation.** Both insertion tasks helped select the configuration. On the other four physical gripper tasks, π0.5 went from 43 to 61 successes in 80 trials.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What does each camera see during a handoff?

The plug starts on the table, across from the socket. One gripper on the YAM robot picks it up, passes it to the other gripper, and lets go. The receiving gripper takes the plug to the socket. Look at the bottom row below. The overhead camera shows both arms coming together. In the last pair of images the right wrist camera moves with the gripper, bringing the socket up close. The same movement can change almost the whole wrist image while occupying a small part of the overhead image. [Fig. 18](https://arxiv.org/pdf/2612.49308v1#page=32) · [§5.7.2](https://arxiv.org/pdf/2612.49308v1#page=36)

{% assign grippers = page.figures[1] %}{% include paper-figure.html figure=grippers lang="en" %}

A demonstration records what each camera saw after each command. At the instant of handoff a policy can see only what has happened so far. OpenLAM puts the later view to work twice. A teacher learns a compact description of how each image changed. A policy then practices predicting those descriptions for the motion it is about to attempt. That second step still uses demonstrations with robot commands. [§§3–4](https://arxiv.org/pdf/2612.49308v1#page=8)

### How two frames produce a fixed label

The teacher learns from 21,968.19 hours of recordings. Human activity, real robots, simulation and interactive video supply 60.85%, 21.13%, 15.46% and 2.56% of the sampled pairs. A pair comes from one camera in one recording. Pretraining targets a gap of 0.4 seconds, four frames at 10 Hz or twelve at 30 Hz. Synchronized cameras yield separate pairs while contributing only once to the recorded hours. [Table 1](https://arxiv.org/pdf/2612.49308v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.49308v1#page=57)

OpenLAM is a conditional variational autoencoder. Each 224 × 224 image yields 256 patches of 14 × 14 pixels. Seven learned action tokens precede the patches in each frame. Spatial attention mixes information within a frame. Causal temporal attention lets the later frame read the earlier one. Two linear heads read the seven later action tokens and produce a mean and log variance for each of seven 1,024-dimensional vectors, called slots. No slot has an assigned object, finger or camera. [§3.1](https://arxiv.org/pdf/2612.49308v1#page=7) · [Table 20](https://arxiv.org/pdf/2612.49308v1#page=50)

For each slot, the encoder scales Gaussian noise by the posterior standard deviation and adds the mean. The decoder combines these samples with the first frame’s patches and predicts the second frame’s pixels. Training minimizes RGB mean squared error plus the mean KL divergence of the slot distributions from a standard Gaussian, weighted by 0.0002. The penalty limits what the samples can carry. Camera motion can still help reconstruction, so a low pixel error alone says little about control. [Eqs. 1–4](https://arxiv.org/pdf/2612.49308v1#page=7) · [Eqs. 5–7](https://arxiv.org/pdf/2612.49308v1#page=8)

After pretraining, the authors discard the decoder and freeze the encoder. They run it offline on adjacent demonstration frames at each action step. The seven posterior means, flattened in order, give one reproducible 7,168-dimensional label for each view. This is where the sampling rule changes from the fixed time gap of pretraining to the transitions the controller must learn. [Eq. 18](https://arxiv.org/pdf/2612.49308v1#page=11)

### How the robot acts before the next image exists

{% assign expert = page.figures[2] %}{% include paper-figure.html figure=expert lang="en" %}

For a full YAM training window, the overhead camera and the two wrist cameras supply 150 motion labels for 50 commands. Each camera has its own learned linear map from 7,168 to 2,048 coordinates. The policy trains those maps alongside the action expert, the part of π0.5 that predicts the command sequence. The vision-language model encodes each current view separately. Visual tokens, the instruction to insert the plug and a discretized robot state form the context. [Fig. 6](https://arxiv.org/pdf/2612.49308v1#page=12) · [Table 27](https://arxiv.org/pdf/2612.49308v1#page=53)

The expert processes the 150 motion tokens followed by 50 command tokens. Both groups read the context. A command token can read motion tokens from every valid step and camera. The attention mask blocks motion tokens from reading the commands, and the context can read only itself. This closes a shortcut during training in which a noisy copy of the recorded command could help the expert predict its visual effect. [§4.3](https://arxiv.org/pdf/2612.49308v1#page=13)

Both predictions use flow matching. For a projected target z, the expert sees (1 − τ)z + τε and predicts the velocity ε − z. The motion and command tokens share a noise level τ and receive independent Gaussian noise ε. Each view’s loss averages squared velocity errors over features and steps, with invalid steps contributing zero. In the selected configuration the total loss adds 0.1 times the sum of the three view losses to the velocity loss on the command tokens. [Eqs. 22–24](https://arxiv.org/pdf/2612.49308v1#page=13)

At deployment, both sets of tokens start as independent noise. Each update of the plug trajectory can use the current motion predictions as the expert denoises both sequences together. Only robot commands go to the controller. The teacher and target projections stay offline. The policy diagram lists no tactile input. YAM uses a gripper target in [0, 1], while Piper uses [0, 0.1] metres. The paper specifies 50 predicted commands and leaves the number executed before each new YAM observation unspecified. [§4.3](https://arxiv.org/pdf/2612.49308v1#page=13) · [Table 27](https://arxiv.org/pdf/2612.49308v1#page=53)

The evaluator counts a plug insertion only if both pins seat in the socket after the handoff. A perfect transfer followed by one unseated pin would score zero. The protocol gives one binary outcome per trial, so the reported failures cannot be assigned to a particular stage. For the tube in the top row, the gripper grasps the cap, aligns the tube with the rack and releases it. The tube has to stay in the rack. [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

### What changes when the output is a video?

For motion transfer the source demonstration is available at inference. Wan2.2 starts with a new target image. OpenLAM encodes 16 transitions of a 17-frame source clip. For each slot, four successive vectors are concatenated to match one time position in the video autoencoder. Four temporal groups and seven slots give 28 context tokens. They replace text as the keys and values in cross-attention. A trainable video transformer denoises the future over 50 Euler steps with the first image fixed. In the RT-1 to RoboTurk example, the generated gripper approaches the cloth in a different scene. [Eqs. 8–11](https://arxiv.org/pdf/2612.49308v1#page=9) · [Eq. 17](https://arxiv.org/pdf/2612.49308v1#page=10) · [Fig. 15](https://arxiv.org/pdf/2612.49308v1#page=24)

To predict video from commands, a separate encoder maps recorded controls into the same format. During training it supplies the input 20% of the time when commands are available. The chosen input is independently dropped with probability 0.1. A training-only head still predicts the teacher’s motion labels, using smooth L1 error and a cosine penalty. Its loss has weight 0.05 alongside the video velocity loss. This separation makes it possible to remove motion inputs while keeping motion supervision. [Eqs. 12–16](https://arxiv.org/pdf/2612.49308v1#page=10) · [Appendix A.4](https://arxiv.org/pdf/2612.49308v1#page=51)

## Evidence

### Why choose a setting that ties on plugs?

Both policies trained on the same demonstrations per task for 3,000 updates on YAM and 6,000 on Piper. The authors used two YAM tasks to select the target projection and the weight λ of the motion loss. Here are the counts implied by the percentages in [Table 18](https://arxiv.org/pdf/2612.49308v1#page=36), with 20 physical trials per cell. [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

{% assign projection = page.figures[3] %}{% include paper-figure.html figure=projection lang="en" %}

| π0.5 setting | λ | Tube | Plug | Mean success |
| --- | ---: | ---: | ---: | ---: |
| B0 · original | — | 5/20 | 17/20 | 55.0% |
| B1 · shared | 0.1 | 8/20 | 18/20 | 65.0% |
| B2 · independent | 0.1 | 16/20 | 17/20 | 82.5% |
| B3 · shared | 0.5 | 15/20 | 9/20 | 60.0% |
| B4 · independent | 0.5 | 8/20 | 13/20 | 52.5% |
| B5 · shared | 1.0 | 16/20 | 14/20 | 75.0% |
| B6 · independent | 1.0 | 18/20 | 10/20 | 70.0% |

At a loss weight of 0.1, separate projections gained eight tube successes and lost one plug success relative to a shared projection. Both variants kept the input and output heads specific to each view. Using three target maps added 29.4 million parameters. At both higher weights the shared map won on average. Raising the weight from B2 to B6 produced two more successful tube insertions and seven fewer successful plug insertions. Only B2 reached at least 80% on both tasks, and it had the highest mean. [Fig. 24 and Table 18](https://arxiv.org/pdf/2612.49308v1#page=36)

How much of the advantage remains outside those two tasks? In 20 standard trials each, YAM box folding rose from 16 to 20 successes and pen capping with placement from 4 to 10. Piper matched all three ducks to their bases in 12 versus 13 trials and built a stable three-block stack in 11 versus 18. That gives 43/80 versus 61/80, a gain of 22.5 percentage points. Including the two selection tasks gives 65/120 versus 94/120, a gain of 24.2 points before rounding the individual rates. The 1,000-second limit including retries applies to Piper. [Fig. 17](https://arxiv.org/pdf/2612.49308v1#page=31) · [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

{% assign scenes = page.figures[4] %}{% include paper-figure.html figure=scenes lang="en" %}

On the triangular surface, plug success went from 8 to 11 out of 20. On the cat print it went from 5 to 14. Averaging those surfaces first gives 32.5% versus 62.5% for the plug task. Tube insertion under changed lighting and surface scored 50% versus 75%, and ducks on green checks scored 0% versus 20%. Giving each task equal weight produces the reported 27.5% versus 52.5%. Initial poses and friction could vary too, so the images alone cannot explain the difference. [Figs. 19–20](https://arxiv.org/pdf/2612.49308v1#page=32)

### Which teacher would an offline test pick?

At 50,000 updates on the same ordered pairs, 3B had the lowest mean normalized action MSE on four LARYBench regressions (0.3131). The 7B model led the two classification probes at 66.66% mean Top-1. The 14B model scored 0.3186 and 66.60%. Each frozen teacher then supervised π0.5 on four YAM tasks with 20 trials each. In order of size, 1B, 3B, 7B and 14B yielded 67.50%, 62.50%, 63.75% and 78.75% success. The 14B lead over 1B grew from 6.25 points at 10,000 updates to 11.25 at 50,000 even as their offline gaps narrowed. The authors selected 14B after seeing those robot results. [Table 3](https://arxiv.org/pdf/2612.49308v1#page=19) · [Tables 22–23](https://arxiv.org/pdf/2612.49308v1#page=51)

### What does the same teacher add elsewhere?

In OpenWAM, a world action model, video tokens read video, motion tokens read video and motion, and commands can read all three streams. With three cameras the video branch sees nine tiled frames at steps 0, 4, …, 32. Motion supervision covers all 32 transitions separately in each view, giving 96 targets. The model adds 0.1 times the mean velocity loss over valid pairs to its video and action losses. At inference it jointly predicts all three streams and executes only commands. [Fig. 5](https://arxiv.org/pdf/2612.49308v1#page=11) · [Eq. 21](https://arxiv.org/pdf/2612.49308v1#page=12)

| Setting and denominator per model | Comparison | Result |
| --- | --- | --- |
| Offline Wan, same first frames and recorded controls, 40 RT-1 clips × 16 future frames | Video-derived motion inputs zeroed in training → intact, same teacher targets | PSNR 19.08 → 19.40 dB. On 40 nuScenes clips the gain was 0.03 dB. [Table 7](https://arxiv.org/pdf/2612.49308v1#page=23) |
| Offline MIND, 96 source and target pairs assembled by the authors | O2LaF → Wan with OpenLAM at 500 updates | Translation NRMSE fell from 0.521 to 0.353. Relative rotation error rose from 1.580° to 2.205°. [Table 10](https://arxiv.org/pdf/2612.49308v1#page=27) |
| Simulation, Modified LIBERO-OOD, two cameras, 4,500 matched resets | Local OpenWAM → OpenWAM with OpenLAM | Success 15.8% → 20.5% (+4.7 points). Goal gained 16 points, Spatial lost 3.6. [Table 13](https://arxiv.org/pdf/2612.49308v1#page=29) |
| Simulation, DexJoCo-X, front and available wrist views, seven hands × six tasks × 20 trials | OpenWAM → OpenWAM with OpenLAM | Mean success 70.95% → 71.67% (+0.72 points). Three tasks improved. [Table 16](https://arxiv.org/pdf/2612.49308v1#page=33) |
| Physical Wuji hands, three camera slots, four tasks × 20 trials | Same starting weights and 5,000 updates with each OpenWAM design | Success 32/80 → 48/80 (+20 points), including 2/20 → 9/20 on plug insertion. [Fig. 22](https://arxiv.org/pdf/2612.49308v1#page=34) |

The simulator executes 10 of 32 commands before a fresh observation on LIBERO and eight on DexJoCo-X. The seven simulated hand designs share an 82-coordinate interface with unused finger slots masked. Physical Wuji executes all 32 and uses 58 active coordinates, an absolute wrist pose and 20 finger angles per hand. Its comparison changes both supervision and attention. With the motion labels held fixed on DexJoCo-X, full mutual attention scored 66.79% against 71.67% for the directional mask at equal branch width and loss weight. The physical gain therefore cannot be assigned to the labels alone. [§4.4](https://arxiv.org/pdf/2612.49308v1#page=14) · [Tables 28 and 30](https://arxiv.org/pdf/2612.49308v1#page=53) · [Appendix B.2](https://arxiv.org/pdf/2612.49308v1#page=54) · [Table 17](https://arxiv.org/pdf/2612.49308v1#page=35)

## Further Analysis

A policy can learn from unlabeled motion by letting command tokens read the predicted visual effects of an action while keeping the teacher offline. The authors point out that similar motions can still serve different goals. [§7](https://arxiv.org/pdf/2612.49308v1#page=39)

**Limitation (my reading).** Joint prediction added 11.88 ms per 50-command chunk on one H20, from 68.95 to 80.83 ms on average across 120 calls per policy replaying YAM pen observations, excluding transfers and robot execution. [Table 31](https://arxiv.org/pdf/2612.49308v1#page=56)

**Proposed check.** On fresh insertion tasks, keep the three projections, attention mask, training budget and inference cost fixed and shuffle the motion labels between demonstrations within each camera to test whether matching the motion to the command matters.

### Related Papers

- [ORIGIN-0 learns a latent action by reconstructing recorded commands and predicting the next latent state without a pixel loss.](/paper/p/2612.40796/)
- [A controlled WAM and VLA comparison removes the future video loss while keeping the WAM’s inference computation fixed.](/paper/p/2612.41454/)
- [Sage-DexMan checks predicted Wuji finger positions against 3D surface motion and joint commands.](/paper/p/2612.24998/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 사람과 로봇이 컵을 서로 다르게 잡고도 같은 경로로 옮길 수 있다. 사람의 영상에는 대개 로봇 policy가 예측해야 할 구동 명령이 없다.
- **기여.** OpenLAM은 명령 label 없이 RGB frame 7,200만 쌍으로 움직임을 학습한다. 고정한 encoder 하나가 영상 생성에는 움직임의 예시를, 두 종류의 로봇 policy에는 학습 target을 제공한다.
- **Novelty.** Decoder는 첫 frame과 학습한 벡터 일곱 개로 다음 frame을 복원한다. Policy를 학습할 때는 매 action step마다 각 카메라에서 얻은 일곱 벡터로 예측 target을 만든다.
- **검증.** 실물 YAM에서 π0.5의 시험관 삽입 성공 횟수는 20회 중 5회에서 16회로 늘었다. 플러그는 두 policy 모두 20회 중 17회 꽂았다.
- **한계.** 두 삽입 과제는 설정을 고르는 데도 쓰였다. 나머지 실물 gripper 네 과제의 성공 횟수는 80회 중 43회에서 61회로 늘었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 플러그를 건넬 때 카메라마다 무엇이 보일까?

작업대 위 플러그와 콘센트가 서로 떨어져 있다. YAM의 한쪽 gripper가 플러그를 집어 반대쪽 gripper에 건넨 뒤 놓는다. 건네받은 쪽은 플러그를 콘센트까지 옮긴다. 그림의 마지막 줄을 보면 위에서 내려다보는 overhead camera에 두 팔이 만나는 모습이 잡힌다. 마지막 두 장에서는 오른쪽 wrist camera가 gripper와 함께 움직이면서 콘센트가 눈앞까지 다가온다. 한 번의 동작으로 손목 영상은 거의 전체가 바뀌어도 위에서 본 영상은 작은 영역만 달라질 수 있다. [Fig. 18](https://arxiv.org/pdf/2612.49308v1#page=32) · [§5.7.2](https://arxiv.org/pdf/2612.49308v1#page=36)

{% assign grippers = page.figures[1] %}{% include paper-figure.html figure=grippers lang="ko" %}

시연에는 명령을 내린 뒤 각 카메라에 무엇이 보였는지도 남는다. 실제로 플러그를 넘기는 순간 policy가 관측할 수 있는 범위는 현재까지다. OpenLAM은 시연에 남은 다음 장면을 두 번 활용한다. 먼저 teacher가 영상마다 무엇이 어떻게 바뀌었는지 짧은 벡터로 표현하는 법을 배운다. 그다음 policy가 자신이 곧 할 동작에 대해 그 벡터를 예측하는 연습을 한다. 두 번째 단계에서는 여전히 로봇 명령이 기록된 시연을 사용한다. [§§3–4](https://arxiv.org/pdf/2612.49308v1#page=8)

### 두 frame에서 매번 같은 label을 얻는 과정

Teacher 학습에 쓴 영상의 길이는 21,968.19시간이다. 표본으로 뽑은 frame 쌍에서 사람 활동, 실물 로봇, simulation, 상호작용 영상의 비중은 각각 60.85%, 21.13%, 15.46%, 2.56%다. 같은 영상의 같은 카메라에서 두 frame을 뽑는다. Pretraining에서는 0.4초 간격을 목표로 삼아 10 Hz 영상에서는 네 칸, 30 Hz에서는 열두 칸 뒤를 본다. 동기화한 카메라가 여럿이면 각각 별개의 쌍으로 세되 촬영 시간은 한 번만 합산한다. [Table 1](https://arxiv.org/pdf/2612.49308v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.49308v1#page=57)

OpenLAM은 조건이 주어졌을 때 영상을 복원하는 conditional variational autoencoder다. 224 × 224 이미지를 14 × 14 pixel 단위로 자르면 patch가 256개 나온다. 두 frame 각각의 patch 앞에 학습 가능한 action token 일곱 개를 붙인다. Spatial attention은 한 frame 안에서 정보를 섞고, causal temporal attention은 뒤 frame이 앞 frame을 읽게 한다. 두 linear head가 뒤 frame의 action token 일곱 개를 읽어 1,024차원 벡터 일곱 개의 평균과 로그 분산을 구한다. 이 벡터 하나를 slot이라 부른다. 특정 물체나 손가락, 카메라를 어느 slot이 담당할지 미리 정해 두지 않는다. [§3.1](https://arxiv.org/pdf/2612.49308v1#page=7) · [Table 20](https://arxiv.org/pdf/2612.49308v1#page=50)

각 slot에서 Gaussian noise에 posterior의 표준편차를 곱하고 평균을 더해 표본을 뽑는다. Decoder는 이 표본과 첫 frame의 patch를 함께 받아 뒤 frame의 pixel을 예측한다. RGB 평균제곱오차에 각 slot의 분포가 표준정규분포에서 얼마나 벗어났는지 재는 KL divergence의 평균을 0.0002배 해서 더한다. 이 항이 표본에 담을 수 있는 정보량을 제한한다. 카메라 자체의 움직임도 복원에 도움이 되므로 pixel 오차만 보고 제어에 필요한 정보를 배웠다고 판단하기는 어렵다. [Eqs. 1–4](https://arxiv.org/pdf/2612.49308v1#page=7) · [Eqs. 5–7](https://arxiv.org/pdf/2612.49308v1#page=8)

Pretraining을 마치면 decoder를 버리고 encoder를 고정한다. 시연의 매 action step에서 연속한 두 frame을 미리 읽어 둔다. 일곱 slot의 posterior 평균을 순서대로 펼치면 같은 장면 쌍에 대해 매번 같은 7,168차원 label을 카메라별로 얻는다. 이때부터는 pretraining의 고정 시간 간격을 벗어나 실제 controller가 배울 동작 한 단계의 전후를 짝짓는다. [Eq. 18](https://arxiv.org/pdf/2612.49308v1#page=11)

### 다음 장면을 보기 전에 명령을 내리는 방법

{% assign expert = page.figures[2] %}{% include paper-figure.html figure=expert lang="ko" %}

YAM의 학습 구간 하나가 온전히 채워지면 명령 50개에 대해 위쪽 카메라와 양쪽 손목 카메라에서 움직임 label 150개를 얻는다. 카메라마다 7,168차원을 2,048차원으로 줄이는 선형 변환을 따로 둔다. 이 변환은 π0.5에서 명령 시퀀스를 예측하는 부분인 action expert와 함께 학습한다. Vision-language model은 현재 카메라 영상을 하나씩 따로 인코딩한다. 그 결과인 visual token에 플러그를 꽂으라는 지시와 이산화한 로봇 상태를 합쳐 context를 만든다. [Fig. 6](https://arxiv.org/pdf/2612.49308v1#page=12) · [Table 27](https://arxiv.org/pdf/2612.49308v1#page=53)

Action expert는 움직임 token 150개 뒤에 명령 token 50개를 붙여 처리한다. 두 그룹 모두 context를 읽는다. 명령 token은 유효한 모든 시점과 카메라의 움직임 token을 읽을 수 있다. 반대 방향은 attention mask로 막고 context는 자기 안에서만 정보를 주고받는다. 학습 중에 움직임을 예측하는 쪽이 noise가 섞인 시연 명령을 미리 읽고 영상 변화를 맞히는 길을 차단하는 셈이다. [§4.3](https://arxiv.org/pdf/2612.49308v1#page=13)

두 예측 모두 flow matching으로 학습한다. 차원을 줄인 target을 z라고 하면 expert는 (1 − τ)z + τε를 입력받아 속도 ε − z를 맞힌다. 움직임과 명령 token에 같은 noise 수준 τ를 적용하되 Gaussian noise ε는 각각 독립적으로 뽑는다. 카메라별 loss는 속도 오차의 제곱을 feature 차원과 전체 step에 걸쳐 평균하며 유효하지 않은 step의 오차는 0으로 둔다. 저자들이 선택한 설정에서는 명령 token의 velocity loss에 세 카메라의 loss 합을 0.1배 해서 더한 값이 전체 loss다. [Eqs. 22–24](https://arxiv.org/pdf/2612.49308v1#page=13)

실행할 때는 두 token 그룹을 각각 독립적인 noise로 초기화한다. Expert가 두 시퀀스의 noise를 함께 걷어 내는 동안 플러그를 옮길 명령을 갱신할 때마다 그 시점의 움직임 예측을 참고한다. Controller에는 로봇 명령만 보낸다. Teacher와 target projection은 실행 단계에서 빠진다. Policy 도식에 촉각 입력은 제시되지 않는다. YAM의 gripper target 범위는 [0, 1]이고 Piper는 [0, 0.1] m다. 논문은 YAM에서 한 번에 명령 50개를 예측한다고 밝히며, 그중 몇 개를 실행한 뒤 새 관측을 받는지는 명시하지 않는다. [§4.3](https://arxiv.org/pdf/2612.49308v1#page=13) · [Table 27](https://arxiv.org/pdf/2612.49308v1#page=53)

평가자는 플러그를 건넨 뒤 두 핀이 모두 콘센트에 꽂혀야 성공으로 센다. 예를 들어 플러그를 완벽하게 넘겨도 핀이 하나만 들어가면 0점이다. 한 번의 시도에 성공 또는 실패 하나만 기록하므로 실패가 어느 단계에 몰렸는지는 알 수 없다. 그림 맨 윗줄의 시험관은 뚜껑을 잡아 rack 위에 정렬한 다음 놓는다. 놓은 뒤에도 시험관이 rack에 남아 있어야 성공이다. [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

### 출력이 영상이면 무엇이 달라질까?

다른 장면에 동작을 옮기는 motion transfer에서는 inference 때도 참고할 시연이 있다. Wan2.2는 새로운 대상 장면의 첫 이미지로 시작한다. OpenLAM이 원본 시연의 17개 frame에서 16번의 변화를 인코딩한다. Video autoencoder의 시간축 한 칸에 맞춰 각 slot에서 연속한 네 벡터를 잇는다. 네 시간 구간에 slot이 일곱 개씩이므로 context token은 28개다. 이들이 cross-attention에서 텍스트가 맡던 key와 value 역할을 한다. 학습한 video transformer는 첫 이미지를 고정한 채 Euler 50 step으로 미래 장면의 noise를 제거한다. RT-1의 동작을 RoboTurk로 옮긴 예시에서는 새로운 배경에서 gripper가 천으로 다가가는 영상이 생성된다. [Eqs. 8–11](https://arxiv.org/pdf/2612.49308v1#page=9) · [Eq. 17](https://arxiv.org/pdf/2612.49308v1#page=10) · [Fig. 15](https://arxiv.org/pdf/2612.49308v1#page=24)

명령을 주고 영상을 예측할 때는 별도 encoder가 기록된 제어 신호를 같은 형식으로 바꾼다. 학습 시 명령이 있는 표본에서는 20% 확률로 이 경로를 택한다. 선택한 입력은 독립적으로 0.1의 확률로 가린다. 그때도 학습 전용 head는 smooth L1 오차와 cosine penalty로 teacher의 움직임 label을 예측한다. Video velocity loss에 이 보조 loss를 0.05배 해서 더한다. 입력과 정답을 분리한 덕분에 움직임을 맞히라는 학습 신호는 남겨 두고, 입력에서만 움직임을 지우는 비교가 가능하다. [Eqs. 12–16](https://arxiv.org/pdf/2612.49308v1#page=10) · [Appendix A.4](https://arxiv.org/pdf/2612.49308v1#page=51)

## 검증 결과

### 플러그에서 동률인 설정을 고른 이유

두 policy는 과제마다 같은 시연으로 YAM에서 3,000회, Piper에서 6,000회씩 업데이트했다. 저자들은 YAM의 두 과제로 target projection과 움직임 loss의 가중치 λ를 골랐다. 아래는 [Table 18](https://arxiv.org/pdf/2612.49308v1#page=36)의 백분율을 각 칸의 실물 시도 20회로 환산한 값이다. [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

{% assign projection = page.figures[3] %}{% include paper-figure.html figure=projection lang="ko" %}

| π0.5 설정 | λ | 시험관 | 플러그 | 평균 성공률 |
| --- | ---: | ---: | ---: | ---: |
| B0 · 원래 policy | — | 5/20 | 17/20 | 55.0% |
| B1 · 공유 | 0.1 | 8/20 | 18/20 | 65.0% |
| B2 · 독립 | 0.1 | 16/20 | 17/20 | 82.5% |
| B3 · 공유 | 0.5 | 15/20 | 9/20 | 60.0% |
| B4 · 독립 | 0.5 | 8/20 | 13/20 | 52.5% |
| B5 · 공유 | 1.0 | 16/20 | 14/20 | 75.0% |
| B6 · 독립 | 1.0 | 18/20 | 10/20 | 70.0% |

Loss 가중치가 0.1일 때 카메라별로 projection을 분리하면 공유할 때보다 시험관은 여덟 번 더 성공하고 플러그는 한 번 덜 성공했다. 두 설정 모두 입력과 출력 head는 원래부터 카메라별로 따로 두었다. Target을 변환하는 행렬을 세 개로 늘리면서 parameter가 2,940만 개 늘었다. 더 높은 두 가중치에서는 공유한 쪽의 평균이 높다. B2에서 B6로 가중치를 높이면 시험관 성공은 두 번 늘고 플러그 성공은 일곱 번 줄어든다. 두 과제 모두 80% 이상인 설정은 B2뿐이고 평균도 가장 높다. [Fig. 24와 Table 18](https://arxiv.org/pdf/2612.49308v1#page=36)

설정 선택에 쓴 두 과제를 빼면 이득이 얼마나 남을까? 기본 장면에서 과제별로 20회씩 시도했을 때 YAM의 상자 접기는 성공 16회에서 20회로, 펜 뚜껑을 끼워 꽂는 과제는 4회에서 10회로 늘었다. Piper가 오리 세 개를 모두 받침대에 맞춘 횟수는 12회와 13회, 블록 세 개를 안정적으로 쌓은 횟수는 11회와 18회였다. 합하면 80회 중 43회와 61회로 22.5%p 차이다. 두 삽입 과제까지 포함하면 120회 중 65회와 94회다. 개별 성공률을 반올림하기 전에 차이를 구하면 24.2%p다. 재시도를 포함한 1,000초 제한은 Piper에 적용된다. [Fig. 17](https://arxiv.org/pdf/2612.49308v1#page=31) · [Appendix B.3](https://arxiv.org/pdf/2612.49308v1#page=56)

{% assign scenes = page.figures[4] %}{% include paper-figure.html figure=scenes lang="ko" %}

삼각형 무늬 작업대에서 플러그 삽입은 20회 중 8회에서 11회로, 고양이 무늬에서는 5회에서 14회로 늘었다. 이 두 조건을 먼저 평균하면 플러그 과제는 32.5%와 62.5%다. 조명과 작업대를 모두 바꾼 시험관은 50%와 75%, 초록 체크무늬 위의 오리 분류는 0%와 20%였다. 이제 세 과제를 같은 비중으로 평균해야 논문의 27.5%와 52.5%가 나온다. 초기 자세와 마찰도 달라질 수 있어 영상 변화만으로 차이를 설명하기는 어렵다. [Figs. 19–20](https://arxiv.org/pdf/2612.49308v1#page=32)

### Offline 평가만 보면 어떤 teacher를 고르게 될까?

같은 순서로 frame 쌍을 받아 5만 회 업데이트했을 때 LARYBench의 네 회귀 과제에서 정규화한 action의 평균 MSE가 가장 낮은 모델은 3B였다(0.3131). 두 분류 과제의 평균 Top-1은 7B가 66.66%로 가장 높았다. 14B는 각각 0.3186과 66.60%였다. 고정한 teacher마다 π0.5를 학습시켜 실물 YAM 네 과제를 각각 20회 평가했다. 1B, 3B, 7B, 14B 순서로 성공률이 67.50%, 62.50%, 63.75%, 78.75%였다. 1B와 14B의 offline 격차가 좁혀지는 동안 14B가 실물에서 앞선 폭은 1만 회 시점 6.25%p에서 5만 회 시점 11.25%p로 커졌다. 저자들은 이 실물 결과까지 보고 14B를 선택했다. [Table 3](https://arxiv.org/pdf/2612.49308v1#page=19) · [Tables 22–23](https://arxiv.org/pdf/2612.49308v1#page=51)

### 같은 teacher가 다른 모델에도 도움이 될까?

World action model인 OpenWAM에서는 video token이 영상 정보를, 움직임 token이 영상과 움직임 정보를, 명령 token이 세 종류 모두를 읽는다. 카메라 세 대를 쓰면 video branch는 세 영상을 한 화면에 붙여 0, 4, …, 32 step의 아홉 장을 본다. 움직임은 32번의 변화를 카메라별로 모두 지도하므로 target이 96개다. 유효한 쌍의 속도 loss를 평균해 0.1배 한 후 영상과 명령 loss에 더한다. 실행할 때는 세 종류를 함께 예측하고 명령만 실행한다. [Fig. 5](https://arxiv.org/pdf/2612.49308v1#page=11) · [Eq. 21](https://arxiv.org/pdf/2612.49308v1#page=12)

| 환경과 모델별 표본 | 비교 조건 | 결과 |
| --- | --- | --- |
| Offline Wan, 같은 첫 frame과 기록된 명령, RT-1 영상 40개 × 미래 16 frame | Teacher target을 유지한 채 영상에서 얻은 학습용 움직임 입력을 0으로 가림 → 그대로 제공 | PSNR 19.08 → 19.40 dB. nuScenes 영상 40개에서는 0.03 dB 올랐다. [Table 7](https://arxiv.org/pdf/2612.49308v1#page=23) |
| Offline MIND, 저자들이 구성한 원본과 대상 96쌍 | O2LaF → OpenLAM을 적용해 500회 학습한 Wan | 이동 NRMSE는 0.521에서 0.353으로 줄고 상대 회전 오차는 1.580°에서 2.205°로 늘었다. [Table 10](https://arxiv.org/pdf/2612.49308v1#page=27) |
| Simulation, Modified LIBERO-OOD, 카메라 2대, 동일 초기 상태 4,500개 | 저자들이 직접 평가한 OpenWAM → OpenLAM 추가 | 성공률 15.8% → 20.5%(+4.7%p). Goal은 16%p 오르고 Spatial은 3.6%p 내렸다. [Table 13](https://arxiv.org/pdf/2612.49308v1#page=29) |
| Simulation, DexJoCo-X, 정면과 사용 가능한 손목 영상, 손 7종 × 6과제 × 20회 | OpenWAM → OpenLAM 추가 | 평균 성공률 70.95% → 71.67%(+0.72%p). 세 과제가 개선됐다. [Table 16](https://arxiv.org/pdf/2612.49308v1#page=33) |
| 실물 Wuji hand, 카메라 입력용 slot 3개, 4과제 × 20회 | 같은 가중치에서 시작해 두 OpenWAM 설정 각각 5,000회 학습 | 성공 32/80 → 48/80(+20%p). 플러그는 2/20에서 9/20으로 늘었다. [Fig. 22](https://arxiv.org/pdf/2612.49308v1#page=34) |

명령 32개를 예측한 뒤 LIBERO에서는 10개, DexJoCo-X에서는 8개를 실행하고 새 관측을 읽는다. Simulation의 손 일곱 종류는 82개 좌표를 공통으로 쓰고 손가락에서 쓰지 않는 자리는 가린다. 실물 Wuji는 32개를 모두 실행하며 각 손의 절대 손목 자세와 손가락 관절각 20개를 합쳐 두 손에 58개 좌표를 쓴다. 이 실물 실험에서는 학습 신호와 attention이 함께 바뀐다. DexJoCo-X에서 움직임 label과 branch 폭, loss 가중치를 고정하고 모든 정보가 양방향으로 흐르게 하면 66.79%, 방향을 제한하면 71.67%였다. 실물에서 얻은 이득을 label만의 효과로 해석할 수 없는 이유다. [§4.4](https://arxiv.org/pdf/2612.49308v1#page=14) · [Tables 28과 30](https://arxiv.org/pdf/2612.49308v1#page=53) · [Appendix B.2](https://arxiv.org/pdf/2612.49308v1#page=54) · [Table 17](https://arxiv.org/pdf/2612.49308v1#page=35)

## 추가 분석

명령 기록이 없는 영상에서 가져올 만한 설계는 teacher를 offline에서만 쓰면서 명령을 예측하는 쪽이 영상 변화의 예측값을 읽게 한 것이다. 저자들은 비슷한 움직임도 서로 다른 목적을 가질 수 있다는 한계를 짚는다. [§7](https://arxiv.org/pdf/2612.49308v1#page=39)

**한계(필자의 판단).** H20 한 장에서 YAM의 펜 과제 관측을 재생해 policy별로 120회 호출한 결과, 전송과 로봇 실행 시간을 빼도 공동 예측으로 명령 50개당 평균 추론 시간이 68.95 ms에서 80.83 ms로 11.88 ms 늘었다. [Table 31](https://arxiv.org/pdf/2612.49308v1#page=56)

**확인 제안.** 새로운 삽입 과제에서 projection 세 개, attention mask, 학습량과 추론 비용을 고정하고 카메라별로 다른 시연의 움직임 label을 섞어 학습하면 실제 명령과 움직임의 대응이 얼마나 중요한지 확인할 수 있다.

### 관련 논문

- [ORIGIN-0는 pixel loss 없이 기록된 명령을 복원하고 다음 latent state를 예측하며 latent action을 학습한다.](/paper/p/2612.40796/)
- [WAM과 VLA의 통제 비교에서는 WAM의 추론 계산을 고정하고 미래 영상 loss를 제거한다.](/paper/p/2612.41454/)
- [Sage-DexMan은 Wuji 손가락의 예측 위치를 3D 표면 움직임 및 관절 명령과 대조한다.](/paper/p/2612.24998/)
