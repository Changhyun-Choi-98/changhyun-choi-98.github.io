---
layout: paper-brief
nav_exclude: true
section: paper
title: "DexWLA: Scaling Embodied Foundation Models for Agentic Dexterous Manipulation"
description: "With all three cameras masked, DexWLA scored 97/100 on first grasp and identification. How does that compare with 75/100 retrievals when retries count?"
paper_id: arxiv:2612.35449
permalink: /paper/p/2612.35449/
comment_id: paper-2612.35449
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: [Sharpa, Shuai Chen, Yiming Chen, Yiyang Chen, Zhongxi Chen, Zhijie Deng, Xiaoyang Du, Haotian He, Xiao Huang, Jiachun Jin, Jiacheng Li, Yaping Li, Zhanhui Lin, Xiangcheng Liu, Zhihong Liu, Haonan Wang, Yiqing Wang, Xiaoqian Wu, Ziheng Xi, Xiao Xia, Wei Xiao, Congsheng Xu, Yi Yang, Mingzhe Ye, Wenchao Yue, Qi Zhang, Zhisheng Zheng, Jianbo Zhou, Zetong Zhou]
affiliations: [Sharpa Robotics, Shanghai Jiao Tong University]
venue: "arXiv preprint, 2026"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.35449v1"
aliases: [DexWLA, Agentic DexWLA, Dexterous World-Language-Action, Sharpa North, Sharpa W01]
resource_links:
  - {label: Project, url: "https://dexwla.github.io/"}
  - {label: "PDF · Sharpa Robotics & SJTU", url: "https://arxiv.org/pdf/2612.35449v1"}
  - {label: "Contributors by role", url: "https://arxiv.org/pdf/2612.35449v1#page=36"}
summary: "A classifier reads DexWLA features from a blind grasp to decide whether to keep searching or lift the object out of the box. With three camera feeds masked, Sharpa North grasped and identified the target on the first attempt in 97/100 trials and retrieved it in 75/100, allowing retries."
summary_ko: "제어기는 DexWLA가 손끝의 접촉에서 얻은 정보로 물체의 종류를 판별해 상자 속을 더 탐색할지, 쥔 물체를 꺼낼지 정한다. 카메라 세 대의 입력을 가린 Sharpa North가 첫 시도에 목표물을 잡고 맞게 식별한 경우는 100회 중 97회였고, 재시도를 허용해 상자 밖까지 꺼낸 경우는 같은 100회 중 75회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.agentic-robotics, topic.representation-learning, topic.embodied-ai, contribution.model, contribution.method, contribution.system, artifact.policy, artifact.encoder, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model]
featured_tags: [eefmodel.sharpa-wave, family.vla, signal.deformation-field, agent.failure-recovery, mechanism.flow-matching]
conditions:
  - label: "DexWLA · human video and robot pretraining, joint attention and the 64-step action horizon"
    source: "Figs. 2, 4, 6, 7, 20, 22, Table 5, §§3.1–3.2 and Appendices C.1, C.3"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.action-model, family.world-model, adapt.module-addition, backbone.transformer, fusion.concatenation, fusion.token-injection, mechanism.autoregression, mechanism.flow-matching, mechanism.rectified-flow, objective.next-token-prediction, objective.velocity-prediction, objective.reconstruction, trainstage.pretraining, trainstage.co-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, learning.imitation-learning, transfer.cross-embodiment-transfer, datasource.human-video, datasource.robot-demonstrations, datasource.real-world-data, datasource.simulation-data, collectionmethod.teleoperation, cameraview.egocentric, modality.language, dataunit.trajectory, annotation.action-label, annotation.language-instruction, action.joint-position, action.cartesian-delta, frame.camera-frame, execution.action-chunking, execution.asynchronous-inference, inference.multi-step]
  - label: "Contact Encoder · pretraining on 900 hours of visuotactile recordings"
    source: "Fig. 21a, §3.3.1 and Eq. C.1"
    tags: [methodrole.proposed-method, family.tactile-encoder, family.multimodal-encoder, modelname.dinov2, adapt.frozen-backbone, fusion.cross-attention, fusion.film, trainstage.pretraining, objective.reconstruction, objective.forward-dynamics, dataunit.image-pair]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, stage.training-only]
      - [modality.rgb, cameraview.head-camera, stage.training-only]
      - [modality.rgb, cameraview.wrist-camera, stage.training-only]
      - [modality.force-torque, annotation.force-label, use.training-target, stage.training-only]
  - label: "North · frozen contact features, four future frame pairs and visual memory during mid-training"
    source: "§3.3, Fig. 21b, Eq. C.2, Fig. 22 and Appendix C.3"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.tactile-encoder, family.world-model, adapt.input-extension, adapt.module-addition, backbone.dit, fusion.cross-attention, fusion.token-injection, objective.velocity-prediction, objective.forward-dynamics, mechanism.flow-matching, alignment.time-synchronized, collectionmethod.teleoperation, datasource.robot-demonstrations, eefmodel.sharpa-wave, armcount.bimanual, traincoverage.multi-task-training, modality.language, execution.action-chunking]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, use.training-target, stage.training-only]
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
  - label: "North · blind retrieval · first grasp and identification 97/100, retrieval with retries 75/100"
    source: "§5.4.4, Fig. 15 and Appendix E.4"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.tactile-encoder, trainstage.fine-tuning, task.grasping, task.regrasping, taskgen.classification, backbone.mlp, object.partial-observability, object.deformable-object, object.rigid-object, modality.language, scenario.multi-stage, evalenv.real-robot, metric.success-rate, protocol.closed-loop-rollout, execution.closed-loop, agent.failure-recovery, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, frame.wrist-frame, origin.derived, use.policy-input, stage.training-and-inference]
  - label: "North · zero-shot after mid-training · 65/100 on ten tasks"
    source: "§5.4.1, Table 2 and Fig. 24"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, exposure.zero-shot, modality.language, task.grasping, task.button-pressing, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, embodiment.humanoid, embodiment.mobile-manipulator, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, cameraview.multi-view]
    sensors: &north
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.deformation-field, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, use.policy-input, stage.training-and-inference]
  - label: "North · six contact tasks · DexWLA 83/120"
    source: "§5.4.2, Fig. 13 and Appendix E.2"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.tactile-encoder, modality.language, mechanism.flow-matching, execution.action-chunking, execution.closed-loop, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, cameraview.multi-view, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, task.insertion, taskname.type-c-insertion, task.wiping, object.articulated-object, object.tight-tolerance, ablation.data-matched]
    sensors: *north
  - label: "North · six contact tasks · π₀.₅ 50.83% and GR00T N1.7 47.50%"
    source: "§5.4.2, Fig. 13 and Appendix E.2"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.gr00t-n1-7, family.vla, armcount.bimanual, eefmodel.sharpa-wave, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, task.insertion, taskname.type-c-insertion, task.wiping, object.tight-tolerance]
  - label: "North · six contact tasks · T-Rex 37.50% and FTP-1 35.00%"
    source: "§5.4.2, Fig. 13 and Appendix E.2"
    tags: [methodrole.baseline, modelname.t-rex, modelname.ftp-1, armcount.bimanual, eefmodel.sharpa-wave, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, task.insertion, taskname.type-c-insertion, task.wiping, object.tight-tolerance]
  - label: "North · Block Rearrangement and Toolbox Packing · 19/20 rearrangements, 18/50 tool placements"
    source: "§5.4.3, Fig. 14 and Appendix E.3"
    tags: [methodrole.proposed-method, family.vla, scenario.long-horizon, scenario.multi-stage, armcount.bimanual, eefmodel.sharpa-wave, task.handover, task.pick-and-place, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *north
  - label: "North · Wipe Bowl · 50 robot demonstrations with varying human video coverage"
    source: "Table 3, §5.4.5 and Appendix E.5"
    tags: [methodrole.proposed-method, eefmodel.sharpa-wave, armcount.bimanual, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, task.wiping, trainstage.post-training, datasource.human-video, datasource.robot-demonstrations, dataquality.data-scaling]
    sensors: *north
  - label: "Simulation · RoboCasa-DC Kitchen · 24 paired GR-1 and Panda tasks across human video scales"
    source: "§5.2 and Fig. 10c–d"
    tags: [methodrole.proposed-method, evalenv.simulation, metric.success-rate, protocol.closed-loop-rollout, datasource.human-video, trainstage.pretraining, trainstage.fine-tuning, dataquality.data-scaling, evalcoverage.multi-embodiment-evaluation, transfer.cross-embodiment-transfer, eef.dexterous-hand, eef.parallel-gripper]
  - label: "Simulation · Bench2Dex vision-only track · 3,542/5,200 stable successes"
    source: "§5.3.1 and Table 1"
    tags: [methodrole.proposed-method, bench.bench2dex, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, trainstage.fine-tuning, armcount.bimanual, modality.rgb, modality.language, modality.proprioception, cameraview.head-camera, cameraview.wrist-camera, cameraview.multi-view, evalcoverage.multi-task-evaluation]
  - label: "Simulation · RoboCasa-GR1 · 24 tabletop tasks, 1,200 episodes"
    source: "Table 1 and §5.3.2"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, traincoverage.multi-task-training, scenario.tabletop, armcount.bimanual, embodiment.humanoid, eef.dexterous-hand, task.pick-and-place, object.articulated-object, evalcoverage.multi-task-evaluation]
  - label: "Simulation · DexJoCo Rand-Obj · 1,385/1,650 successes"
    source: "Table 1 and §5.3.3"
    tags: [methodrole.proposed-method, bench.dexjoco, sim.mujoco, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, statistics.multiple-seeds, armcount.single-arm, armcount.bimanual, task.tool-use, task.assembly, evalcoverage.multi-task-evaluation]
  - label: "Simulation · MoMaInf Kitchen10 · D01 with two W01 hands · 595/1,000 successes"
    source: "§5.3.4, Fig. 11 and Appendix D"
    tags: [methodrole.proposed-method, sim.mujoco, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, modality.language, modality.rgb, modality.proprioception, cameraview.wrist-camera, cameraview.head-camera, armcount.bimanual, eefmodel.sharpa-wave, evalcoverage.multi-task-evaluation]
    sensors:
      - [signal.normal-force, origin.simulated, use.evaluation-only]
  - label: "Simulation · displaced sliding tiles · 116/126 completions with Agentic DexWLA"
    source: "§5.5.3, Fig. 18 and Appendix H"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, system.hierarchical-policy, family.vlm, role.critic, role.executor, role.planner, agent.failure-recovery, agent.subgoal-planning, agent.replanning, scenario.long-horizon, robust.recovery-trial, statistics.paired-trials, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.critic-input, use.policy-input]
  - label: "Simulation · displaced sliding tiles · Code as Policy 70/126"
    source: "§5.5.3 and Fig. 18"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, system.code-as-policy, agent.replanning, statistics.paired-trials, metric.success-rate]
  - label: "Offline · critic evaluation on 3,072 image pairs from 768 held-out puzzle layouts"
    source: "Appendix H"
    tags: [methodrole.proposed-method, role.critic, evalenv.offline-replay, protocol.offline-evaluation, taskgen.classification, dataunit.image-pair, exposure.held-out, unseen.unseen-layout]
  - label: "Offline · speech endpoint to intent on 448 playbacks"
    source: "§5.5.1, Fig. 16 and Table 7"
    tags: [methodrole.proposed-method, role.router, evalenv.offline-replay, protocol.offline-evaluation, modality.audio, metric.latency, statistics.confidence-interval]
  - label: "Hand following · wrist response after a palm reversal on 50 paths"
    source: "§5.5.2, Fig. 17, Appendix G and Table 8"
    tags: [methodrole.proposed-method, execution.closed-loop, metric.latency, statistics.paired-trials, task.handover, modality.rgb, modality.proprioception, goal.control-responsiveness]
  - label: "RTX 4090 · instruction-conditioned chunk generation without contact and memory encoders"
    source: "Fig. 19 and Appendix B.2"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, metric.latency, acceleration.caching, acceleration.compilation, inference.multi-step, goal.inference-acceleration]
figures:
  - image: "/paper/p/2612.35449/images/fig15-blind-retrieval.png"
    alt:
      en: "Masked camera views, fingertip deformation and separate scores for identifying and retrieving five objects"
      ko: "카메라를 가린 상태에서 측정한 손끝 변형과 다섯 물체의 첫 파지·식별 및 최종 인출 결과"
    caption:
      en: "In (c) the requested object stays fixed as the next command changes. In (d) each pair of bars scores the same 20 trials. The external photographs are for the reader."
      ko: "(c)에서 요청한 물체는 그대로 두고 다음 지시만 바꾼다. (d)의 막대 두 개는 같은 20회에 매긴 점수다. 외부에서 찍은 사진은 독자에게 동작을 보여 주기 위한 것이다."
    locator: "Fig. 15"
    source: "https://arxiv.org/pdf/2612.35449v1#page=24"
  - image: "/paper/p/2612.35449/images/fig28-regrasp.png"
    alt:
      en: "Two nearby probes and the fingertip force trace during two releases and a final lift"
      ko: "가까운 두 위치의 탐색과 두 번 내려놓은 뒤 마지막으로 꺼낼 때의 손끝 힘 변화"
    caption:
      en: "Compare wrist height and little-finger deformation in (b). The two amber bands in (c) mark deliberate releases in a separate recording."
      ko: "(b)에서 손목 높이와 새끼손가락 변형을 비교해 보자. (c)의 주황색 띠 둘은 별도 기록에서 의도적으로 물체를 놓은 시점이다."
    locator: "Fig. 28"
    source: "https://arxiv.org/pdf/2612.35449v1#page=49"
  - image: "/paper/p/2612.35449/images/fig7-policy.png"
    alt:
      en: "DexWLA backbone and Action Expert below the auxiliary prediction branches"
      ko: "보조 예측 모듈 아래에 나란히 배치된 DexWLA의 VLM backbone과 Action Expert"
    caption:
      en: "Follow the bottom row up to the Action Expert. The modules inside the dashed box supervise training. The action path on the right runs at inference."
      ko: "아래 입력에서 Action Expert로 올라가는 경로를 따라가면 된다. 점선 안은 학습을 돕고, 오른쪽의 action 생성 경로는 실행할 때도 쓰인다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.35449v1#page=9"
  - image: "/paper/p/2612.35449/images/fig21-contact.png"
    alt:
      en: "Contact Encoder pretraining objectives and a Contact Expert predicting future representations"
      ko: "Contact Encoder의 pretraining 목표와 미래 표현을 예측하는 Contact Expert"
    caption:
      en: "Panel (a) trains the feature extractor. In (b) it is frozen and supplies both current tokens and targets for learning to anticipate contact."
      ko: "(a)에서 특징을 추출할 encoder를 학습한다. (b)에서는 이 encoder를 고정하고 현재 token과 미래 접촉을 학습할 target을 모두 얻는다."
    locator: "Fig. 21"
    source: "https://arxiv.org/pdf/2612.35449v1#page=39"
  - image: "/paper/p/2612.35449/images/fig13-contact-tasks.png"
    alt:
      en: "Five policies on six North tasks, battery insertion by pose and task group means"
      ko: "North의 여섯 과제에서 비교한 다섯 policy와 배터리 위치별 성적 및 과제군별 평균"
    caption:
      en: "Panel (c) separates four tabletop and articulated tasks from the two connector tasks. Compare each group before reading the pooled mean on the right."
      ko: "(c)는 탁상·관절 물체 조작 네 과제와 커넥터 두 과제를 나눠 보여 준다. 오른쪽 전체 평균을 보기 전에 두 과제군 안에서 각각 비교할 수 있다."
    locator: "Fig. 13"
    source: "https://arxiv.org/pdf/2612.35449v1#page=22"
---

## At a Glance

- **Problem.** A robot reaching into a box must react when a fingertip touches an object. Deciding whether that object satisfies the request takes a different kind of judgment.
- **Contribution.** A controller can change the instruction while one DexWLA policy keeps generating arm and finger commands from fresh observations.
- **Novelty.** During training, the policy learns to anticipate how contact will change over four future intervals. At inference, its action generator keeps the learned queries and drops the network that predicts future contact.
- **Evidence.** With the cameras masked, Sharpa North grasped and correctly identified the target on its first attempt in 97/100 trials. It lifted the target clear of the box in 75/100 trials with retries allowed.
- **Limitation.** The two scores leave the causes of failed retrievals unresolved. On a separate six-task hardware test, DexWLA completed 70/80 tabletop and articulated tasks and 13/40 connector reinsertions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A tennis ball in hand when the request is for a block

The request in Figure 15 is to fetch the large hard block. Five objects share the box, and their positions change between trials. Sharpa North has two 7-DoF arms, each carrying a 22-DoF Sharpa Wave W01 with an optical tactile sensor in each fingertip. Normally it sees the left image from its stereo head camera and an image from each wrist. For this task all three inputs are fixed arrays of zeros throughout fine-tuning and inference. The robot still measures its joints, computes poses by forward kinematics and feels how the ten fingertips deform. [Fig. 12](https://arxiv.org/pdf/2612.35449v1#page=20) · [Appendix E.4](https://arxiv.org/pdf/2612.35449v1#page=47)

1. **Probe.** Contact tells the hand when to withdraw and try a new location. A brush against a surface costs no grasp attempt. In a separate test, two probes only 7.9 mm apart reached minimum wrist heights within 0.43 mm of each other. The little finger deformed by up to 1.05 mm on one probe and less than 0.001 mm on the other. Wrist height alone would make these touches look similar. [Fig. 28b](https://arxiv.org/pdf/2612.35449v1#page=49)
2. **Lift a little and identify.** The robot raises the object off the floor of the box, keeping it below the rim. A small multilayer perceptron (MLP) reads DexWLA encoder features and predicts the identity of the object in hand. Training gives the classifier the identity of the object actually held. The shared motor policy learns from demonstrations segmented into reaching, exploration, grasping and retrieval, each labeled with an action and the requested object. This distinction makes a mismatch observable. [§5.4.4](https://arxiv.org/pdf/2612.35449v1#page=24) · [Training labels](https://arxiv.org/pdf/2612.35449v1#page=47)
3. **Keep the goal and change the instruction.** If the classifier predicts a tennis ball, the controller tells the same policy to put it back and search again for the large hard block. A match triggers the instruction to lift it out. The next movement depends on the new instruction and current sensory state. Success requires the requested object to clear the rim while held. The authors give no numerical retry limit in the scoring rule. [Fig. 15c](https://arxiv.org/pdf/2612.35449v1#page=24) · [Evaluation](https://arxiv.org/pdf/2612.35449v1#page=47)

The force trace in Figure 28c shows why a release can be useful. At about 39 seconds the hand releases a small soft block. At about 55 seconds it releases a tennis ball. The sum of the five fingertip force magnitudes falls almost to zero both times. On the next grasp it stays elevated as the large hard block leaves the box. The authors collected this trace separately from the 100 scored trials. It illustrates how a retry can work and gives no frequency for that behavior. [Appendix E.4](https://arxiv.org/pdf/2612.35449v1#page=47) · [Fig. 28c](https://arxiv.org/pdf/2612.35449v1#page=49)

{% assign regrasp = page.figures[1] %}{% include paper-figure.html figure=regrasp lang="en" %}

### How one policy learns to follow both instructions

In the general agent system a vision-language model (VLM) interprets requests. A critic compares progress with the goal and can prompt a correction. The system can mark the object and destination on a fresh head-camera image. The blind task above uses the MLP and language to select the next instruction. Both interfaces depend on a policy that can act on a short instruction such as releasing an object, even when the overall task remains unfinished. [Figs. 8–9](https://arxiv.org/pdf/2612.35449v1#page=14)

Inside DexWLA, Qwen3-VL-4B encodes the prompt, up to three 256 × 256 views and 64 visual memory tokens. A separate 0.60B-parameter Action Expert shares attention with it at each of 36 layers. In a normal visual rollout the memory encoder reads the cached history and adds the current head view once per action chunk. The action stream can read the instruction but cannot see the training reply that describes what comes next. [Fig. 7](https://arxiv.org/pdf/2612.35449v1#page=9) · [Appendix C.3](https://arxiv.org/pdf/2612.35449v1#page=40)

{% assign policy = page.figures[2] %}{% include paper-figure.html figure=policy lang="en" %}

**Learning from human hands.** The authors reconstruct hand motion and fit W01 joints to the five fingertip positions after aligning the palms. They also teach a tokenizer that twisting a bottle cap resembles turning a jar lid more closely than lifting the bottle. A cross-entropy loss aligns similarities between human and robot motion codes with similarities between their action captions. The robot codes act as fixed anchors for this loss. The trained tokenizer then supplies distributions over motion codes, and 16 queries in the Action Expert learn to match them by minimizing KL divergence. The share of sampled action windows drawn from robots rises from 10% to 75% during pretraining. [Fig. 4](https://arxiv.org/pdf/2612.35449v1#page=6) · [§3.2](https://arxiv.org/pdf/2612.35449v1#page=10) · [Fig. 20 and Appendix C.1](https://arxiv.org/pdf/2612.35449v1#page=38)

**Encoding present contact.** [WiTac compresses eight tactile frames into one token per finger](/paper/p/2611.21057/). DexWLA takes a pair of observations separated by eight frames at 30 Hz, about 267 ms apart. Frozen DeformAE features describe the fingertips. In the full visual configuration, DINOv2 supplies head and wrist features and DPFlow encodes motion in the head view. Poses of fingers relative to wrists and wrists relative to the head camera scale and shift features through FiLM. Two self-attention and two cross-attention layers produce 20 tokens of width 768. On 900 hours of recordings, the encoder learns to reconstruct head optical flow, deformation and masked wrist features, predict changes in force given the action and maintain variation across samples. The loss weights in that order are 1, 1, 0.5, 1 and 0.02. [Eq. C.1](https://arxiv.org/pdf/2612.35449v1#page=40)

**Learning future contact.** During mid-training on about 1,033 hours of North demonstrations before augmentation, the frozen encoder supplies the current contact tokens and encodes four later frame pairs into a target F of shape 4 × 20 × 768. At each layer a Contact Expert reads the states of 32 learned contact queries. Given the current contact and a target mixed with noise ε as (1 − τ)F + τε, it learns the velocity ε − F by squared error over valid targets, with loss weight 0.3. This teaches the queries to carry information about how contact evolves. Another 64 queries learn from a frozen 3D model of hand and scene motion. At deployment the action tokens still read both sets of queries, while the auxiliary prediction networks are removed. [§3.3](https://arxiv.org/pdf/2612.35449v1#page=12) · [Eq. C.2](https://arxiv.org/pdf/2612.35449v1#page=40)

{% assign contact = page.figures[3] %}{% include paper-figure.html figure=contact lang="en" %}

**Generating motion.** A chunk contains 64 steps at 60 Hz, about 1.07 seconds of targets. A common 120-dimensional layout masks unsupported channels. Wrist displacement and rotation use the starting head-camera frame, finger joint changes use the starting angles, and fingertip displacements use the palm frame. For demonstrated actions A, flow matching trains the velocity ε − A on interpolations between A and Gaussian noise ε. The policy caches the input and 133 context tokens, then updates only the 64 action tokens in ten Euler steps from noise to motion. On half the mid-training samples, the first 6–12 commands are clean and loss applies only to the remainder, preparing the model for asynchronous execution. The paper reports 25 Hz policy inference on North and leaves the exact number of commands executed between observations in the blind test unspecified. [Action frames](https://arxiv.org/pdf/2612.35449v1#page=6) · [Fig. 22 and Table 5](https://arxiv.org/pdf/2612.35449v1#page=41) · [North inference](https://arxiv.org/pdf/2612.35449v1#page=3)

## Evidence

### Two scores for the same 100 requests

Every object served as the target 20 times. The first score requires a correct grasp of the target and a correct identification on the first attempt. The second allows the robot to release an incorrect object and try again. The 75 successful retrievals come from all 100 trials, including any successful retries, so dividing 75 by 97 would give the wrong denominator. The 22-count difference cannot tell us how many objects slipped. The paper gives no trial-level cross-tabulation of the two outcomes. [Fig. 15d](https://arxiv.org/pdf/2612.35449v1#page=24) · [Appendix E.4](https://arxiv.org/pdf/2612.35449v1#page=47)

The small soft ball makes the distinction visible. The robot grasped and identified it on the first try 18/20 times, yet retrieved it in just 9/20 trials. For the large hard block the counts were 20/20 and 18/20. The MLP's 91.5% validation accuracy measures classification on a separate set. It gives no estimate of the chance that a grasp survives the lift. [§5.4.4](https://arxiv.org/pdf/2612.35449v1#page=24)

### What the matched North trials control

For six contact tasks, all five policies used the same 1,774 demonstrations across tasks, with 201–459 per task. Each task had its own fine-tuning run, a fixed 98/2 train/validation split within each session, 30 epochs and a global batch size of 256. The physical setup and success criteria matched across policies for 20 trials per task. The counts below follow from the per-task rates. [§5.4.2](https://arxiv.org/pdf/2612.35449v1#page=20) · [Fig. 13](https://arxiv.org/pdf/2612.35449v1#page=22) · [Appendix E.2](https://arxiv.org/pdf/2612.35449v1#page=44)

| North policy | Battery, bowl, cap, cabinet | USB and Type-C | All six |
| --- | ---: | ---: | ---: |
| DexWLA | 70/80 | 13/40 | 83/120 (69.17%) |
| π₀.₅ | 58/80 | 3/40 | 61/120 (50.83%) |
| GR00T N1.7 | 53/80 | 4/40 | 57/120 (47.50%) |
| T-Rex | 44/80 | 1/40 | 45/120 (37.50%) |
| FTP-1 | 42/80 | 0/40 | 42/120 (35.00%) |

The 35 percentage point lead over FTP-1 comes from the four tasks in the first column. Across all six, the closest policy was π₀.₅, with 22 fewer successes in 120 trials, a gap of about 18.3 points calculated from counts. On the connectors GR00T N1.7 was the strongest baseline. DexWLA completed 7/20 USB and 6/20 Type-C reinsertions, leaving 27 failures in 40 attempts even with a 22.5-point lead over GR00T.

{% assign tasks = page.figures[4] %}{% include paper-figure.html figure=tasks lang="en" %}

The comparison changes entire policies. [T-Rex refreshes touch during a chunk](/paper/p/2606.17055/), and [FTP-1 aligns different sensors by hand region](/paper/p/2606.13102/). The original methods address different questions about touch. Matching target demonstrations leaves the training history, sensor processing and action generator free to differ. The ranking alone cannot assign a gain to the contact prediction loss.

### Where more human video helped

On 24 matched RoboCasa-DC Kitchen tasks in simulation, increasing egocentric pretraining from zero to 32,000 hours raised GR-1 success from 30.2% to 42.3% and Panda success from 28.1% to 33.2%. The reported factor of 2.4 compares the gains of 12.1 and 5.1 points. The authors suggest that a dexterous hand can reuse more of the coordinated finger motion in human videos. The two embodiments also differ beyond their hands. [Fig. 10c–d](https://arxiv.org/pdf/2612.35449v1#page=17)

On the physical Wipe Bowl task, all conditions used the same 50 robot demonstrations. Adding the full human video set raised success on bowls seen in teleoperation from 15/20 to 18/20 and on bowls seen only in human footage from 11/20 to 16/20. Here the authors define novelty relative to the robot demonstrations. At full scale the available data ratio was 1:10, while the training sampler drew robot and human examples equally in every mixed condition. [Table 3](https://arxiv.org/pdf/2612.35449v1#page=25) · [Appendix E.5](https://arxiv.org/pdf/2612.35449v1#page=47)

| Setting | Evaluation unit and result |
| --- | --- |
| Real North, no task-specific fine-tuning | One checkpoint on ten tasks, 65/100. The requested hand was correct on 10/10 grasps. Pulling out a tissue succeeded once in ten trials. [Table 2](https://arxiv.org/pdf/2612.35449v1#page=21) |
| Real North, history and sequence tests | Block Rearrangement reached 19/20 versus 8/20 for π₀.₅. In ten five-tool episodes DexWLA transferred 27/50 tools and placed 18/50. Each tool counted separately. [Fig. 14](https://arxiv.org/pdf/2612.35449v1#page=23) |
| Simulation, fine-tuned policies | Bench2Dex vision-only yielded 3,542/5,200 stable successes. RoboCasa-GR1 reached 85.1% across 1,200 episodes. DexJoCo Rand-Obj yielded 1,385/1,650. [Table 1](https://arxiv.org/pdf/2612.35449v1#page=18) |
| Simulation, MoMaInf Kitchen10 | A D01 with W01 hands used head and wrist RGB, proprioception and language. After 300 demonstrations per task, DexWLA reached 595/1,000 on held-out seeds versus 549/1,000 for SageVLA-A2. [Fig. 11](https://arxiv.org/pdf/2612.35449v1#page=19) |

### Recovery and the time it takes to react

On a simulated sliding puzzle, a push after move two can leave a tile blocking the next slide even though it still occupies the same grid cell. Code as Policy replans from the grid. The critic sees before and after images and can ask DexWLA to push the tile back or finish the slide. Across 42 layouts with three push distances apiece, both solved 68 pairs, DexWLA alone solved 48, the baseline alone solved two and both failed eight. This yields 116/126 versus 70/126. The separate offline critic score of 3,024/3,072 measures image-pair decisions. [Fig. 18](https://arxiv.org/pdf/2612.35449v1#page=27) · [Appendix H and Fig. 34](https://arxiv.org/pdf/2612.35449v1#page=53)

Three clocks matter here. An RTX 4090 took a median 41.0 ms per chunk after optimization, down from 173.5 ms at batch one with ten Euler steps. That test omitted both the memory and contact encoders. Across 448 speech playbacks, the mean from speech ending to an intent decision was 146.6 ms. In the hand-following test, the clock started when the recipient's palm slowed to reverse and stopped at the first frame of a sustained 3 mm displacement in the new direction. The wrist had to stay at least that far along for 0.1 seconds. DexWLA's median was 1.08 seconds, with 41/50 responses by two seconds. The three VLM localization pipelines recorded zero by five seconds on those same paths. [Fig. 19](https://arxiv.org/pdf/2612.35449v1#page=38) · [Tables 7–8](https://arxiv.org/pdf/2612.35449v1#page=52)

## Further Analysis

For retrieval, the most useful design is the decision below the rim, where the robot can still put an object back and reuse its search policy.

**Limitation (my reading).** The separate force trace shows two intentional releases, but the aggregate results leave open when the robot lost control of a correctly identified object. [Scoring and separate contact recordings, Appendix E.4](https://arxiv.org/pdf/2612.35449v1#page=47)

**Proposed check.** For each trial, log the first held object, the predicted label, each commanded release and the moment the target clears the rim, then compare first-grasp retention and recovery after a mismatch separately for each object.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 상자에 손을 넣은 로봇은 손끝이 물체에 닿자마자 움직임을 조절해야 한다. 지금 쥔 물체가 사용자가 요청한 것인지도 판단해야 한다.
- **기여.** 제어기가 상황에 따라 지시를 바꾸면 하나의 DexWLA policy가 새로 관측한 정보로 팔과 손가락 명령을 계속 만든다.
- **Novelty.** 학습 중에는 앞으로 네 구간에 걸쳐 접촉이 어떻게 변할지 예측한다. 실행할 때는 학습한 query를 action 생성에 쓰고 미래 접촉을 예측하던 네트워크는 떼어 낸다.
- **검증.** 카메라 입력을 가린 Sharpa North가 첫 시도에 목표물을 잡고 정확히 식별한 경우는 100회 중 97회였다. 재시도를 허용해 상자 밖까지 꺼낸 경우는 같은 100회 중 75회였다.
- **한계.** 두 점수만으로는 인출에 실패한 원인을 알 수 없다. 실물 로봇으로 여섯 과제를 평가한 별도 실험에서는 탁상·관절 물체 조작 80회 중 70회, 커넥터 재삽입 40회 중 13회 성공했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 블록을 꺼내 달랬는데 손에는 테니스공이 있다면

Fig. 15의 요청은 크고 단단한 블록을 꺼내 달라는 것이다. 상자에는 물체 다섯 개가 들어 있고 시행마다 위치가 달라진다. Sharpa North의 두 팔은 각각 7자유도이고 팔마다 22자유도 Sharpa Wave W01이 달려 있다. 다섯 손가락 끝에 하나씩 광학식 tactile sensor가 있다. 평소에는 머리의 stereo camera 왼쪽 영상과 두 손목 영상을 본다. 이 과제에서는 fine-tuning부터 inference까지 세 영상 모두 원래 크기를 유지한 채 값을 0으로 고정한다. 로봇은 계속 관절각을 측정하고 순기구학으로 자세를 구하며 열 손가락 끝에서 일어나는 변형을 읽는다. [Fig. 12](https://arxiv.org/pdf/2612.35449v1#page=20) · [부록 E.4](https://arxiv.org/pdf/2612.35449v1#page=47)

1. **더듬으며 탐색한다.** 손끝에 접촉이 감지되면 손을 언제 빼고 다른 위치를 짚을지 정할 수 있다. 표면을 스쳐 보는 동작은 파지 시도 횟수에서 뺀다. 별도 실험에서 7.9 mm 떨어진 두 곳을 짚었을 때 손목이 가장 낮게 내려간 높이는 0.43 mm밖에 차이 나지 않았다. 그런데 새끼손가락의 최대 변형은 한쪽에서 1.05 mm, 다른 쪽에서 0.001 mm 미만이었다. 손목 높이만 보면 두 접촉을 구별하기 어렵다. [Fig. 28b](https://arxiv.org/pdf/2612.35449v1#page=49)
2. **조금 들어 올려 식별한다.** 물체를 상자 바닥에서 떼되 가장자리 아래에 둔다. 작은 다층 퍼셉트론(MLP)이 DexWLA encoder의 특징을 받아 손에 든 물체의 종류를 예측한다. 이 분류기를 학습할 때 정답은 실제로 쥔 물체다. 공통 동작 policy는 손을 뻗고, 탐색하고, 잡고, 꺼내는 구간으로 나눈 시연에서 각 동작과 요청한 물체가 적힌 지시를 배운다. 이처럼 두 학습 목표를 구분해 두면 원하는 물체와 실제로 잡은 물체가 다른 상황을 판별할 수 있다. [§5.4.4](https://arxiv.org/pdf/2612.35449v1#page=24) · [학습용 정답 구성](https://arxiv.org/pdf/2612.35449v1#page=47)
3. **목표는 유지하고 지시를 바꾼다.** 분류기가 테니스공으로 판정하면 제어기는 같은 policy에 공을 내려놓고 크고 단단한 블록을 다시 찾으라고 지시한다. 목표물과 일치하면 꺼내라는 지시를 보낸다. 다음 동작은 바뀐 지시와 현재 감각 정보에 따라 달라진다. 요청한 물체를 쥔 채 상자 가장자리 위로 완전히 들어 올려야 인출에 성공한다. 저자는 채점 규칙에 재시도 횟수의 상한을 따로 적지 않았다. [Fig. 15c](https://arxiv.org/pdf/2612.35449v1#page=24) · [평가 규칙](https://arxiv.org/pdf/2612.35449v1#page=47)

Fig. 28c의 힘 기록을 보면 물체를 놓는 동작이 왜 필요한지 알 수 있다. 약 39초에 작고 말랑한 블록을 놓고 약 55초에 테니스공을 놓는다. 두 번 모두 다섯 손끝에서 읽은 힘의 크기를 더한 값이 거의 0까지 떨어진다. 다음 파지에서는 크고 단단한 블록이 상자 밖으로 나올 때까지 그 값이 높게 유지된다. 저자는 채점 대상 100회와 별도로 이 사례를 기록했다. 재시도가 어떻게 이어지는지는 알 수 있어도 이런 동작이 몇 번 나왔는지는 알 수 없다. [부록 E.4](https://arxiv.org/pdf/2612.35449v1#page=47) · [Fig. 28c](https://arxiv.org/pdf/2612.35449v1#page=49)

{% assign regrasp = page.figures[1] %}{% include paper-figure.html figure=regrasp lang="ko" %}

### 한 policy가 두 지시를 모두 따르는 법

일반적인 에이전트 구성에서는 vision-language model(VLM)이 요청을 해석한다. 실행 결과가 목표에 부합하는지 확인하는 critic이 보정을 요청할 수도 있다. 이때 시스템은 머리 카메라의 최신 영상에 물체와 목적지를 표시할 수 있다. 앞의 상자 실험에서는 MLP의 판정에 따라 다음 지시를 언어로 전달했다. 어느 쪽이든 전체 과제가 끝나기 전에도 손에 든 물체를 놓으라는 짧은 지시를 바로 수행할 수 있는 policy가 필요하다. [Figs. 8–9](https://arxiv.org/pdf/2612.35449v1#page=14)

DexWLA 내부에서 Qwen3-VL-4B는 지시, 최대 세 장의 256 × 256 영상, 과거 시각 정보를 담은 memory token 64개를 처리한다. 별도의 6억 파라미터 Action Expert와 36개 층마다 attention을 공유한다. 일반적인 시각 기반 실행에서 memory encoder는 한 번에 예측하는 명령 묶음인 action chunk마다 한 번씩 과거의 캐시를 읽고 현재 머리 영상을 추가한다. Action Expert가 지시는 읽을 수 있어도 다음 동작을 서술한 학습용 정답은 보지 못하게 attention mask를 씌운다. [Fig. 7](https://arxiv.org/pdf/2612.35449v1#page=9) · [부록 C.3](https://arxiv.org/pdf/2612.35449v1#page=40)

{% assign policy = page.figures[2] %}{% include paper-figure.html figure=policy lang="ko" %}

**사람의 손동작에서 배우기.** 영상에서 손동작을 복원하고 손바닥을 정렬한 뒤 손끝 다섯 곳의 위치가 맞도록 W01의 관절각을 최적화한다. 또 사람이 병뚜껑을 비트는 동작은 같은 병을 들어 올리는 동작보다 다른 용기의 뚜껑을 돌리는 동작과 더 가깝다는 관계를 tokenizer에 가르친다. 사람 영상과 로봇 영상의 동작 코드 사이 유사도 분포가 두 동작을 설명한 문장 사이 유사도 분포를 따르도록 cross-entropy loss를 준다. 이 loss를 계산할 때는 로봇 쪽 코드를 기준으로 고정한다. 학습이 끝난 tokenizer가 동작 코드의 확률 분포를 주면 Action Expert의 query 16개가 KL divergence를 줄이며 이 분포를 따라간다. Pretraining 중에는 로봇에서 뽑은 동작 구간의 비율을 10%에서 75%로 높인다. [Fig. 4](https://arxiv.org/pdf/2612.35449v1#page=6) · [§3.2](https://arxiv.org/pdf/2612.35449v1#page=10) · [Fig. 20 및 부록 C.1](https://arxiv.org/pdf/2612.35449v1#page=38)

**현재 접촉 표현하기.** [WiTac은 촉각 8프레임을 손가락당 token 하나로 압축한다](/paper/p/2611.21057/). DexWLA가 읽는 것은 30 Hz에서 8프레임, 약 267 ms 떨어진 두 시점의 관측이다. 고정한 DeformAE가 손끝 변형의 특징을 뽑는다. 시각 입력을 모두 쓰는 조건에서는 DINOv2가 머리와 손목 영상의 특징을, DPFlow가 머리 영상에서 움직임의 특징을 뽑는다. 각 손목 기준의 손끝 자세와 머리 카메라 기준의 손목 자세를 사용해 FiLM으로 특징의 크기와 편향을 조절한다. Self-attention 두 층과 cross-attention 두 층을 거치면 768차원 token 20개가 나온다. 900시간의 기록으로 encoder를 학습할 때 머리 영상의 optical flow, 촉각 변형, 가린 손목 영상의 특징을 복원하고, 동작에 따른 힘의 변화도 예측한다. 표본 간 특징의 분산이 지나치게 작아지는 것을 막는 항까지 포함해 loss 가중치는 순서대로 1, 1, 0.5, 1, 0.02다. [식 C.1](https://arxiv.org/pdf/2612.35449v1#page=40)

**미래 접촉에서 배우기.** 증강 전 약 1,033시간인 North 시연으로 mid-training을 할 때는 encoder를 고정한다. 여기서 현재 접촉 token을 얻고 이후 네 쌍의 프레임도 같은 encoder에 통과시켜 4 × 20 × 768 크기의 정답 F를 만든다. Contact Expert는 각 층에서 학습 가능한 contact query 32개의 상태를 읽는다. 입력은 현재 접촉 정보와 정답 F에 잡음 ε를 섞은 값 (1 − τ)F + τε다. 이 둘을 받아 속도 ε − F를 예측한다. 유효한 정답에 대해서만 제곱 오차를 구하고 가중치 0.3을 준다. 이 과정에서 query에 접촉 변화에 관한 정보가 담긴다. 별도 query 64개는 손과 장면의 움직임을 다루는 고정된 3D 모델에서 배운다. 배포 시 보조 예측 네트워크를 떼어 내도 action token은 두 종류의 query를 계속 읽는다. [§3.3](https://arxiv.org/pdf/2612.35449v1#page=12) · [식 C.2](https://arxiv.org/pdf/2612.35449v1#page=40)

{% assign contact = page.figures[3] %}{% include paper-figure.html figure=contact lang="ko" %}

**동작 생성하기.** 한 chunk는 60 Hz로 64단계, 약 1.07초 동안의 목표를 담는다. 공통 120차원 표현에서 각 로봇이 지원하지 않는 채널에는 mask를 씌운다. 손목의 이동과 회전은 시작 시점의 머리 카메라 좌표계에서 나타내고, 손가락 관절각은 시작 각도에 대한 변화량으로, 손끝 변위는 손바닥 좌표계에서 나타낸다. Flow matching은 시연 동작 A와 가우시안 잡음 ε 사이의 보간값에서 속도 ε − A를 예측하도록 학습한다. 실행할 때는 입력과 문맥 token 133개를 캐시에 저장하고 action token 64개만 열 번의 Euler step으로 잡음에서 동작으로 바꾼다. 비동기 실행에 대비해 mid-training 표본의 절반에서는 처음 6~12개 명령에 잡음을 넣지 않고 나머지 구간에만 loss를 준다. 논문은 North에서 policy inference가 25 Hz라고 보고했다. 상자 실험에서 다음 관측을 읽기 전까지 명령을 몇 개씩 실행했는지는 따로 밝히지 않았다. [동작 좌표계](https://arxiv.org/pdf/2612.35449v1#page=6) · [Fig. 22 및 Table 5](https://arxiv.org/pdf/2612.35449v1#page=41) · [North 실행 주기](https://arxiv.org/pdf/2612.35449v1#page=3)

## 검증 결과

### 같은 요청 100회에 매긴 점수 두 가지

물체 다섯 개를 각각 20회씩 요청했다. 첫 번째 점수를 얻으려면 첫 파지에서 요청한 물체를 잡고 그 종류도 맞혀야 한다. 두 번째 점수를 매길 때는 다른 물체를 놓고 재시도할 수 있다. 인출 성공 75회는 재시도 끝에 성공한 경우까지 포함해 전체 100회에서 센 값이므로 분모를 97로 두면 안 된다. 두 집계의 차이인 22회를 물체가 미끄러진 횟수로 해석할 수도 없다. 두 결과를 시행별로 교차 집계한 표가 없기 때문이다. [Fig. 15d](https://arxiv.org/pdf/2612.35449v1#page=24) · [부록 E.4](https://arxiv.org/pdf/2612.35449v1#page=47)

작고 말랑한 공에서 이 차이가 두드러진다. 첫 시도에 잡고 식별한 경우는 20회 중 18회였지만 실제로 꺼낸 경우는 20회 중 9회였다. 크고 단단한 블록에서는 각각 20회 중 20회와 18회였다. MLP의 validation accuracy 91.5%는 별도 검증 세트에서 물체 종류를 맞힌 비율이다. 이 값으로 들어 올리는 동안 파지를 유지할 확률을 추정할 수는 없다. [§5.4.4](https://arxiv.org/pdf/2612.35449v1#page=24)

### 실물 North에서 다섯 policy의 어떤 조건을 맞췄나

접촉 과제 여섯 개에서 다섯 policy 모두 같은 시연 1,774개를 썼다. 과제마다 201~459개였다. 과제별로 따로 fine-tuning했고 수집 세션별 학습·검증 분할을 98 대 2로 고정했다. 모두 global batch size 256으로 30 epoch 학습했다. 같은 실물 환경에서 같은 성공 기준을 적용해 과제마다 20회씩 평가했다. 아래 횟수는 과제별 성공률로 계산했다. [§5.4.2](https://arxiv.org/pdf/2612.35449v1#page=20) · [Fig. 13](https://arxiv.org/pdf/2612.35449v1#page=22) · [부록 E.2](https://arxiv.org/pdf/2612.35449v1#page=44)

| North의 policy | 배터리·그릇·병뚜껑·수납장 | USB와 Type-C | 여섯 과제 전체 |
| --- | ---: | ---: | ---: |
| DexWLA | 70/80 | 13/40 | 83/120 (69.17%) |
| π₀.₅ | 58/80 | 3/40 | 61/120 (50.83%) |
| GR00T N1.7 | 53/80 | 4/40 | 57/120 (47.50%) |
| T-Rex | 44/80 | 1/40 | 45/120 (37.50%) |
| FTP-1 | 42/80 | 0/40 | 42/120 (35.00%) |

FTP-1과의 35%p 차이는 표의 첫 번째 과제군 네 개에서 나온다. 여섯 과제를 합치면 가장 가까운 policy는 π₀.₅다. 120회 중 성공 횟수가 22회 차이이므로 약 18.3%p다(필자의 계산). 커넥터에 한정하면 가장 강한 비교군은 GR00T N1.7이다. DexWLA가 USB 20회 중 7회, Type-C 20회 중 6회 성공했다. GR00T보다 22.5%p 높아도 40회 중 27회는 여전히 실패했다.

{% assign tasks = page.figures[4] %}{% include paper-figure.html figure=tasks lang="ko" %}

여기서 비교 단위는 policy 전체다. [T-Rex는 chunk를 실행하는 도중 새로 읽은 촉각으로 동작을 고친다](/paper/p/2606.17055/). [FTP-1은 센서가 달라도 손의 같은 영역에 대응하도록 신호를 정렬한다](/paper/p/2606.13102/). 두 방법은 각각 촉각을 언제 반영할지, 서로 다른 센서의 신호를 어떻게 함께 학습할지 다룬다. 목표 과제의 시연을 맞춰도 사전학습 이력과 센서 처리 방식, 동작을 생성하는 모델이 함께 달라진다. 이 순위로 접촉 예측 loss 하나가 기여한 양을 가려낼 수는 없다.

### 사람 영상을 늘렸을 때의 효과

시뮬레이션 RoboCasa-DC Kitchen의 같은 24개 과제에서 사람 시점 영상 pretraining을 0시간에서 32,000시간으로 늘렸다. GR-1은 30.2%에서 42.3%로, Panda는 28.1%에서 33.2%로 올랐다. 저자가 말한 2.4배는 두 상승 폭 12.1%p와 5.1%p의 비율이다. 사람 영상에서 여러 손가락이 협응하는 동작을 다지 핸드가 더 잘 활용했을 수 있다는 것이 저자의 해석이다. 두 로봇은 손 외의 부분에도 차이가 있다. [Fig. 10c–d](https://arxiv.org/pdf/2612.35449v1#page=17)

실물 Wipe Bowl에서는 로봇 시연 50개를 고정했다. 사람 영상을 전부 추가하자 원격조작 시연에 등장한 그릇의 성공 횟수는 20회 중 15회에서 18회로, 사람 영상에만 등장한 그릇은 20회 중 11회에서 16회로 늘었다. 여기서 처음 보는 그릇이라는 말은 원격조작 시연을 기준으로 한다. 전체 데이터를 쓸 때 확보한 로봇·사람 데이터의 양은 1 대 10이지만, 두 자료를 섞은 모든 조건에서 학습 표본은 1 대 1로 뽑았다. [Table 3](https://arxiv.org/pdf/2612.35449v1#page=25) · [부록 E.5](https://arxiv.org/pdf/2612.35449v1#page=47)

| 환경 | 평가 단위와 결과 |
| --- | --- |
| 실물 North, 과제별 fine-tuning 없음 | checkpoint 하나로 열 과제 100회 중 65회 성공했다. 지시한 손으로 잡기는 10회 모두 성공했고 휴지 한 장 뽑기는 10회 중 1회 성공했다. [Table 2](https://arxiv.org/pdf/2612.35449v1#page=21) |
| 실물 North, 과거 관측과 연속 작업 | Block Rearrangement에서 DexWLA는 19/20, π₀.₅는 8/20이었다. 공구 다섯 개를 정리하는 과제를 열 번 진행한 결과 공구를 다른 손으로 옮긴 횟수는 27/50, 공구함에 넣은 횟수는 18/50이었다. 공구별로 따로 채점했다. [Fig. 14](https://arxiv.org/pdf/2612.35449v1#page=23) |
| 시뮬레이션, fine-tuning한 policy | Bench2Dex의 vision-only 부문에서 안정적으로 성공한 경우는 3,542/5,200이었다. RoboCasa-GR1은 1,200회에서 85.1%, DexJoCo Rand-Obj는 1,385/1,650이었다. [Table 1](https://arxiv.org/pdf/2612.35449v1#page=18) |
| 시뮬레이션, MoMaInf Kitchen10 | W01을 양손에 단 D01이 머리·손목 RGB 영상과 관절 상태, 언어 지시를 받았다. 과제당 시연 300개를 학습하고 학습에서 제외한 seed로 평가했을 때 DexWLA는 595/1,000, SageVLA-A2는 549/1,000이었다. [Fig. 11](https://arxiv.org/pdf/2612.35449v1#page=19) |

### 실패를 복구하는 방식과 반응에 걸린 시간

시뮬레이션 슬라이딩 퍼즐에서 두 번째 수를 둔 뒤 타일을 살짝 밀면 격자상으로는 여전히 같은 칸에 있으면서도 다음 타일의 이동을 가로막을 수 있다. Code as Policy는 격자를 읽고 다시 계획한다. Critic은 밀기 전후 영상을 보고 DexWLA에 타일을 원래 칸으로 돌리거나 밀다 만 동작을 마치도록 요청할 수 있다. 42개 배치마다 세 거리로 밀었다. 양쪽 다 푼 경우 68회, DexWLA만 푼 경우 48회, 비교군만 푼 경우 2회, 모두 실패한 경우 8회다. 합치면 116/126과 70/126이다. 별도 오프라인 실험에서 critic이 기록한 3,024/3,072는 영상 쌍별 판정에 매긴 점수다. [Fig. 18](https://arxiv.org/pdf/2612.35449v1#page=27) · [부록 H 및 Fig. 34](https://arxiv.org/pdf/2612.35449v1#page=53)

반응 시간은 측정 구간에 따라 세 가지로 나뉜다. RTX 4090에서 batch 1, Euler step 10회로 chunk 하나를 만들 때 중앙값은 최적화 전 173.5 ms에서 41.0 ms로 줄었다. 이 측정에서는 memory encoder와 contact encoder를 모두 뺐다. 음성 448회 재생에서는 발화가 끝나고 의도를 판정하기까지 평균 146.6 ms가 걸렸다. 손을 따라가는 실험에서는 상대의 손바닥이 방향을 바꾸려고 감속하기 시작한 시점부터 로봇 손목이 새 방향으로 3 mm 이동한 첫 시점까지 쟀다. 이때 변위가 기준 이상인 상태를 0.1초간 유지해야 반응으로 인정했다. DexWLA의 중앙값은 1.08초였고 50회 중 41회가 2초 안에 반응했다. VLM으로 손바닥 위치를 구하는 비교군 세 개는 같은 경로에서 5초 안에 반응한 경우가 없었다. [Fig. 19](https://arxiv.org/pdf/2612.35449v1#page=38) · [Tables 7–8](https://arxiv.org/pdf/2612.35449v1#page=52)

## 추가 분석

인출 과제에서 가져올 만한 설계는 손이 아직 상자 가장자리 아래에 있을 때 물체를 식별해, 잘못 잡았다면 바로 내려놓고 같은 탐색 policy를 다시 쓰는 것이다.

**한계(필자의 판단).** 별도 기록에는 의도적으로 놓는 동작이 두 번 보이지만, 집계 결과만으로는 정답을 맞힌 뒤 언제부터 파지가 불안정해졌는지 알 수 없다. [Figs. 15, 28의 평가 구분](https://arxiv.org/pdf/2612.35449v1#page=47)

**확인 제안.** 시행마다 처음 쥔 물체, 분류 결과, 놓으라는 지시가 발생한 시점, 목표물이 가장자리를 넘은 시점을 기록한 뒤 첫 파지 유지율과 오답 후 복구율을 물체별로 나눠 비교해 볼 수 있다.
