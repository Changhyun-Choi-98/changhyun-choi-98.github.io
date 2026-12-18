---
layout: paper-brief
nav_exclude: true
section: paper
title: "Grounding Dexterous World Action Models in Physical Representations"
description: "Sage-DexMan links video to joint commands through 3D motion and hand kinematics. It uncapped bottles in 20/20 trials but finished micropipetting in just 2/20."
paper_id: "arxiv:2612.24998"
permalink: /paper/p/2612.24998/
comment_id: "paper-2612.24998"
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["Chaojian Shi", "Xulan Qiu", "Hangxu Liu", "Kaipeng Fang", "Xuekun Jiang", "Jinghao Yan", "Jiafei Cao", "Zhaoyang Lyu", "Jiarong Xu", "Yunsong Zhou"]
affiliations: ["Shanghai Artificial Intelligence Laboratory", "Fudan University", "East China Normal University", "University of Electronic Science and Technology of China"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24998v1
aliases: ["Sage-DexMan", "Physical Chain Consistency Learning"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24998v1
summary: "Sage-DexMan trains a world action model to make its predicted video, 3D surface motion, finger positions and joint commands agree. Against Cosmos 3, mean success rose from 45.8% to 62.5% across six physical tasks, yet both policies completed only two of twenty micropipetting trials."
summary_ko: "Sage-DexMan은 예측한 영상, 손과 물체 표면의 3D 움직임, 손가락 위치, 관절 명령이 서로 일치하도록 world action model을 학습한다. 실물 여섯 과제의 평균 성공률은 Cosmos 3의 45.8%에서 62.5%로 올랐지만, 마이크로피펫으로 물을 옮기는 과제는 두 모델 모두 20회 중 2회만 끝까지 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.representation-learning, topic.3d-perception, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, goal.success-improvement]
featured_tags: [family.wam, topic.dexterous-manipulation, eefmodel.wuji-hand, bench.bench2dex, modality.point-cloud]
conditions:
  - label: "Sage-DexMan · Cosmos3-Edge-DROID 4B with two new geometric branches"
    source: "§§3.1–3.4, Fig. 2, Eqs. 2–11, §4.1 and §§B.1–B.4"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, family.wam, family.world-model, lineage.world-model, trainstage.post-training, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, taskgen.video-prediction, taskgen.forecasting, learning.imitation-learning, learning.supervised-learning, inference.sampling, inference.multi-step, frame.camera-frame, repro.hyperparameters, repro.seeds]
  - label: "Sage-DexMan · Sonata point encoder and per-query decoder"
    source: "§3.2, §B.1, Eq. S1 and Table S1"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, trainstage.fine-tuning, backbone.transformer, modality.point-cloud, frame.camera-frame]
  - label: "Frozen Wan VAE · decode predicted video crops for the photometric loss"
    source: "§3.4, Eq. 8 and §§B.1, B.3.2"
    tags: [methodrole.frozen-tool, modality.rgb, taskgen.video-prediction]
  - label: "Bench2Dex · 94 training and six validation episodes per task, depth from Isaac Sim replay"
    source: "§§A.1, A.3–A.5 and B.4"
    tags: [bench.bench2dex, sim.isaac-sim, datasource.simulation-data, datasource.robot-demonstrations, dataunit.episode, split.episode-split, annotation.action-label, annotation.segmentation-mask, alignment.time-synchronized, frame.camera-frame, resourcerole.fine-tuning-source]
    sensors:
      - [cameraview.external-camera, modality.depth, origin.simulated, use.training-target, stage.training-only]
      - [modality.proprioception, origin.simulated, use.training-target, stage.training-only]
  - label: "Physical demonstrations · offline tracking, stereo depth and forward kinematics"
    source: "§4.1 and §§A.2–A.5, B.4"
    tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, annotation.action-label, annotation.segmentation-mask, alignment.asynchronous-streams, frame.camera-frame, resourcerole.fine-tuning-source]
    sensors:
      - [modality.point-cloud, cameraview.head-camera, origin.derived, use.training-target, stage.training-only]
      - [modality.proprioception, origin.measured, use.training-target, stage.training-only]
  - label: "Sage-DexMan · Bench2Dex, one policy across 22 tasks, 200 rollouts per task"
    source: "§§4.1–4.2, Tables 1 and S5, §§A.1, B.4 and C.1"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.co-training, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, evalenv.simulation, bench.bench2dex, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, morphology.five-finger, eefmodel.wuji-hand, eefmodel.shadow-dexterous-hand, cameraview.multi-view, modality.language, frame.camera-frame, action.joint-position, control.position-control, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, robust.object-perturbation, robust.visual-shift, scenario.multi-stage, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.depth, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, cameraview.external-camera, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Sage-DexMan · one Tianji arm and Wuji hand, sandwich assembly and dropper transfer"
    source: "§4.1, Table 2 T1–T2, §§A.2, A.4, B.4, C.2 and Table S4"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.real-robot, armcount.single-arm, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, cameraview.multi-view, modality.language, frame.camera-frame, control.position-control, action.joint-position, execution.action-chunking, execution.asynchronous-inference, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.assembly, task.tool-use, task.pick-and-place, scenario.tabletop, scenario.multi-stage, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.depth, cameraview.head-camera, origin.estimated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, cameraview.head-camera, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Sage-DexMan · two Tianji arms with Wuji hands, micropipetting, cutting, bottle and pen tasks"
    source: "§4.1, Table 2 T3–T6, §§A.2, A.4, B.4, C.2 and Table S4"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, cameraview.multi-view, modality.language, frame.camera-frame, control.position-control, action.joint-position, execution.action-chunking, execution.asynchronous-inference, execution.receding-horizon, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.handover, task.tool-use, scenario.tabletop, scenario.multi-stage, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.depth, cameraview.head-camera, origin.estimated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, cameraview.head-camera, origin.derived, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Cosmos 3 · video and action baseline across 22 Bench2Dex tasks"
    source: "Table 1, §C.3.1, Tables S3 and S5"
    tags: [methodrole.baseline, modelname.cosmos, family.wam, trainstage.fine-tuning, evalenv.simulation, bench.bench2dex, morphology.five-finger, eef.dexterous-hand, modality.rgb, modality.language, modality.proprioception, action.joint-position, execution.action-chunking, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.task-score]
  - label: "Cosmos 3 · 30k updates per physical task, 32 joint commands"
    source: "Table 2, §C.3.1 and Table S4"
    tags: [methodrole.baseline, modelname.cosmos, family.wam, trainstage.fine-tuning, evalenv.real-robot, eefmodel.wuji-hand, morphology.five-finger, modality.rgb, modality.language, modality.proprioception, action.joint-position, execution.action-chunking, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.task-score]
  - label: "π0.5 · 20-action chunks on Bench2Dex"
    source: "Table 1, §C.3.1 and Table S3"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, adapt.full-fine-tuning, evalenv.simulation, bench.bench2dex, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "π0.5 · six physical tasks"
    source: "Table 2, §C.3.1 and Table S4"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, adapt.full-fine-tuning, evalenv.real-robot, eefmodel.wuji-hand, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Fast-WAM and LingBot-VA · pretrained comparisons on Bench2Dex"
    source: "Table 1, §C.3.1 and Table S3"
    tags: [methodrole.baseline, family.wam, trainstage.fine-tuning, evalenv.simulation, bench.bench2dex, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Fast-WAM and LingBot-VA · six physical tasks"
    source: "Table 2, §C.3.1 and Table S4"
    tags: [methodrole.baseline, family.wam, trainstage.fine-tuning, evalenv.real-robot, eefmodel.wuji-hand, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Cosmos 3 adaptations of BridgeWAM, InternW0-Δ, mimic-video and OpenWAM"
    source: "Table 1, §C.3.2 and Table S3b"
    tags: [methodrole.baseline, modelname.cosmos, family.wam, adapt.architecture-reuse, evalenv.simulation, bench.bench2dex, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.task-score]
  - label: "Wuji simulation · Condiment Box Loading and Ball Box Loading at 30k updates"
    source: "§4.3, Fig. 7, §B.4, §D.2 and Fig. S3"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.bench2dex, eefmodel.wuji-hand, morphology.five-finger, metric.success-rate, metric.task-score, ablation.data-matched, protocol.closed-loop-rollout, repro.seeds]
figures:
  - image: /paper/p/2612.24998/images/joint-prediction.png
    alt:
      en: "Video, point flow, hand topology and action tokens enter joint attention and feed four separate decoders."
      ko: "영상과 point flow, hand topology, action의 token이 joint attention을 거쳐 네 decoder로 나뉘는 구조."
    caption:
      en: "Trace the orange and purple paths into the shared transformer. Their locations come from the image grid below. The three losses at right compare pairs of predictions during training."
      ko: "주황색과 보라색 경로를 따라가면 두 종류의 3D 정보가 같은 transformer에 들어간다. 아래쪽은 영상에서 위치를 정하는 법을, 오른쪽은 학습할 때 두 예측씩 짝지어 비교하는 세 가지 loss를 보여 준다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.24998v1#page=4
  - image: /paper/p/2612.24998/images/micropipetting.png
    alt:
      en: "Seven stages from retrieving a micropipette and handing it over to replacing the tube and ejecting the tip."
      ko: "마이크로피펫을 꺼내 반대편 손에 넘기는 장면부터 튜브를 꽂고 팁을 분리하기까지의 일곱 단계."
    caption:
      en: "Read the authors’ scoring procedure from left to right. Dispensing occupies stage five. The tube must go back in its rack and the tip must come off for full credit."
      ko: "왼쪽부터 실물 평가의 채점 순서다. 물을 분주하면 5단계까지 진행한 셈이다. 튜브를 거치대에 돌려놓고 팁을 분리해야 과제가 끝난다."
    locator: "Fig. S1 · T3 · PDF p. 26"
    source: https://arxiv.org/pdf/2612.24998v1#page=26
  - image: /paper/p/2612.24998/images/consistency.png
    alt:
      en: "Three residuals compare track colors, local motion and hand points reconstructed by forward kinematics."
      ko: "궤적을 따라 읽은 색, 손 주변의 움직임, forward kinematics로 계산한 손의 위치를 비교하는 세 가지 오차."
    caption:
      en: "On the right, the dashed hand follows from predicted joint commands. Its distance from the solid hand supplies a gradient even when the camera loses a finger."
      ko: "오른쪽 점선은 예측한 관절 명령으로 계산한 손의 위치다. 손가락이 카메라에 가려져도 실선으로 그린 hand topology 예측과의 차이로 두 출력을 학습할 수 있다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.24998v1#page=8
  - image: /paper/p/2612.24998/images/wuji-ablation.png
    alt:
      en: "Four ablations on two simulated Wuji tasks vary geometric outputs, attention, positional encoding and consistency losses."
      ko: "Wuji 손을 쓴 시뮬레이션 두 과제에서 기하 정보, attention, 위치 인코딩, consistency loss를 바꾼 결과."
    caption:
      en: "The last bars in (a) become the first rows in (d). Read upright numbers for success and italics for stage completion. On Task B the third row of (d) exceeds the purple bar for success."
      ko: "(a)의 마지막 막대가 (d)의 첫 행과 같은 조건이다. 바로 선 숫자는 성공률, 기울인 숫자는 단계 완료율이다. Task B에서는 (d) 셋째 행의 성공률이 보라색 막대보다 높다."
    locator: "Fig. 7 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.24998v1#page=12
---

## At a Glance

- **Problem.** A generated video can show a pipette reaching a tube even when the proposed joint commands would put the fingers somewhere else.
- **Contribution.** Sage-DexMan predicts how visible surfaces move and how each hand articulates, alongside the video and actions.
- **Novelty.** Three training losses ask whether the predicted motion follows the image, whether the fingers move with nearby surfaces, and whether the commands produce the predicted finger positions.
- **Evidence.** Against Cosmos 3, mean success rose from 47.6% to 53.2% on 22 simulated Bench2Dex tasks and from 45.8% to 62.5% on six physical tasks.
- **Limitation.** Both policies finished micropipetting in 2 of 20 trials. The cameras and joint encoders provide no direct measurement of contact force.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What counts as transferring water?

The left hand lifts a micropipette from its stand and passes it to the right. The right hand must catch it in a grip that leaves a finger able to operate the plunger. A camera can see the tool between the hands while the fingers wrap around its far side. Two grasps can look similar from that angle and leave very different distances between finger and plunger. This is the ambiguity a world action model (WAM) faces when it predicts a video of the next few seconds together with the commands to produce those movements. [§1](https://arxiv.org/pdf/2612.24998v1#page=2) · [§C.2](https://arxiv.org/pdf/2612.24998v1#page=25)

Follow the seven stages of the authors’ physical task T3. After pickup and handover, the right hand lowers the tip into a beaker and actuates the plunger to draw water. The left retrieves a tube from the rack. The two arms must bring its opening and the tip together so that the right hand can dispense. Two operations remain after the water reaches the tube. The left hand must return the tube to the rack and the right hand must eject the tip. The photographs specify the evaluation procedure. The authors provide aggregate scores without identifying where each failed attempt stopped. [Fig. S1 and scoring rules](https://arxiv.org/pdf/2612.24998v1#page=26)

{% assign pipette = page.figures[1] %}{% include paper-figure.html figure=pipette lang="en" %}

### Two ways to locate the same finger

Each Tianji arm has seven degrees of freedom and carries a 20-DoF Wuji hand. The policy receives RGB from a head-mounted RealSense D435 and two wrist cameras, the current joint state and an instruction. Two geometric inputs share the optical frame of the head camera. They answer different questions when a finger disappears behind the pipette. [§4.1](https://arxiv.org/pdf/2612.24998v1#page=9)

**Which surfaces are visible?** Fast-FoundationStereo estimates disparity from the head camera’s infrared pair. Calibration turns this into depth and places the closest surface at each corresponding RGB pixel. Hand and object masks select the foreground. Online segmentation starts from four observations spaced half a second apart, then propagates the masks forward. Each new cloud uses a single available stereo pair and its associated RGB frame. Farthest point sampling picks 512 points across the scene and up to 256 within 5 cm of each hand’s landmarks. Unused local slots go back to the global pool, keeping 1,024 queries. [§A.2](https://arxiv.org/pdf/2612.24998v1#page=19) · [§A.5](https://arxiv.org/pdf/2612.24998v1#page=20) · [§B.4](https://arxiv.org/pdf/2612.24998v1#page=24)

**Where does the joint state put the finger?** Forward kinematics (FK) uses the link geometry and joint axes in the robot’s URDF to compute a palm point, joints 2–4 of each finger and each fingertip. These 21 landmarks per hand form the hand topology. On hardware the model retains both hands, or 42 points, even on the single-arm tasks. The latest stereo frame can predate the prediction request. The sampler therefore uses FK at the stereo timestamp to find nearby surfaces, while the topology branch starts from the joint states at the beginning of the prediction window. [§A.4](https://arxiv.org/pdf/2612.24998v1#page=20)

For training, CoTracker3 follows visible surfaces through the recorded RGB frames at 30 Hz. Depth lifts each track into 3D. The model learns the displacement from its starting position at each of 32 future steps. A lost track is masked and keeps its identity. A newly visible patch cannot silently take its place. Future measured joint states supply separate FK targets even through occlusion. The tracker and the temporal filtering of object surfaces supply offline labels. At deployment the policy has to predict the future from the current inputs. [§§A.3–A.4](https://arxiv.org/pdf/2612.24998v1#page=20)

### How four predictions constrain each other

The [Cosmos 3 overview in Korean](/paper/briefs/cosmos3/) explains how the underlying generator treats robot actions as a modality alongside video. Sage-DexMan starts from Cosmos3-Edge-DROID 4B. A pretrained Sonata encoder groups surface points on a 2 cm voxel grid into clusters. Each hand landmark keeps its own identity. Each cluster or landmark gives the transformer one clean token for current geometry and eight noisy tokens for future motion. Each motion token covers four steps, matching one video latent frame. The resulting sequences describe the same 32-step interval. [§§3.2–3.3](https://arxiv.org/pdf/2612.24998v1#page=6)

The model projects a landmark onto the video grid, accounting for camera layout, cropping and resizing. A cluster uses its members’ mean image coordinates. Those positions stay anchored to the current image as the time index advances. Rotary position encoding gives the geometry and corresponding video patch a common spatial reference. Actions carry time alone. All four streams attend to one another. A point transformer recovers motion for individual surface queries from cluster outputs and local features. A separate MLP decodes each hand landmark. The authors fine-tune Cosmos and Sonata, train the new projections and heads from scratch and freeze the Wan video autoencoder. [Fig. 4](https://arxiv.org/pdf/2612.24998v1#page=7) · [§§B.1–B.2 and Table S1](https://arxiv.org/pdf/2612.24998v1#page=21)

Training uses flow matching. For each target x, draw independent Gaussian noise ε and use a shared noise level σ across the four targets. Interpolate as (1 − σ)x + σε and train the model to predict the velocity x − ε by squared error. The video and action losses each get weight 10, the surface and hand losses weight 1 each. Current observations stay clean. When 0 < σ < 0.5, three additional terms with unit weights compare clean estimates from the same denoising step. Each averages a robust Charbonnier penalty over valid comparisons. [Eqs. 1–2](https://arxiv.org/pdf/2612.24998v1#page=5) · [§§B.3–B.4](https://arxiv.org/pdf/2612.24998v1#page=22)

{% assign consistency = page.figures[2] %}{% include paper-figure.html figure=consistency lang="en" %}

1. **Video and point flow.** Project a predicted 3D track into consecutive decoded images and compare the colors sampled at its two locations. Both projections must be valid and in frame. Gradients pass through the frozen decoder. To limit memory, this term uses crops from 25% of eligible samples, capped at one example per GPU per step.
2. **Point flow and topology.** At the start of each four-step block, collect valid tracks within 4.5 cm of a landmark. Compare its displacement over the block with the neighbors’ Gaussian-weighted displacement, using a 1.5 cm scale. A sum of unnormalized weights at or below 0.5 gives insufficient support. The weights stay fixed while gradients change both motion predictions.
3. **Topology and commands.** Undo action normalization, run differentiable FK on the predicted joint targets and compare the resulting camera-frame landmark displacements with the topology prediction. The error updates both branches. This direction lets a proposed thumb command be checked against the thumb trajectory without solving for a unique joint configuration from a fingertip position. [Eqs. 8–11](https://arxiv.org/pdf/2612.24998v1#page=8) · [§§B.3.1–B.3.3](https://arxiv.org/pdf/2612.24998v1#page=23)

### When the next command arrives

On T3, three denoising steps produce all four predictions. Only the 32 sets of 54 joint-position targets go to the controller at 15 Hz. The client requests another chunk every 16 steps, about 1.07 seconds apart, using the latest observations while the old queue continues to run. When the new chunk arrives, the client skips expired commands and preserves the next command already in the queue. It blends the remaining overlap, increasing the new weight from zero to one as 3α² − 2α³ over normalized overlap time α. This makes the switch depend on inference latency. An RTX 5090 runs the policy and a separate A800 prepares geometry. [§4.1](https://arxiv.org/pdf/2612.24998v1#page=10) · [§B.4](https://arxiv.org/pdf/2612.24998v1#page=24)

The physical evaluator scores stages independently. Repeating a stage action more than five times without completing it fails that stage. Consider an illustrative trial that completes the first six operations but leaves the tip attached. It earns six stage credits and zero full-task successes. The distinction matters because the paper reports both full-task success rate (SR) and the fraction of stages credited across trials, called latched stage completion rate (LSCR). [Eq. S11](https://arxiv.org/pdf/2612.24998v1#page=25) · [§C.2](https://arxiv.org/pdf/2612.24998v1#page=26)

## Evidence

### How far did the hands get?

Cosmos 3 offers the closest comparison. Both models use the same pretrained backbone, demonstrations, task instructions, joint targets and 32-step horizon. Sage-DexMan adds geometric observations, prediction branches and losses together. The physical policies train separately on approximately 100 teleoperated demonstrations per task. Sandwich assembly and dropper transfer use one arm and 27 commands per step. Micropipetting, paper cutting, bottle uncapping and uncapping a pen to draw a triangle use both arms and 54 commands per step. [Table S2 and task definitions](https://arxiv.org/pdf/2612.24998v1#page=25)

Both use 30,000 updates and 20 evaluation trials per task in the collection setting. The authors fine-tune π₀.₅, Fast-WAM and LingBot-VA for 50,000 updates each on the physical data. [§C.3](https://arxiv.org/pdf/2612.24998v1#page=27) · [Table S4](https://arxiv.org/pdf/2612.24998v1#page=28)

| Setting and sample per policy | Cosmos 3 → Sage-DexMan, SR | LSCR | Source |
| --- | --- | --- | --- |
| Physical Tianji and Wuji, head and wrist views, six tasks × 20 trials | 45.8% → 62.5% (+16.7 points) | 66.4% → 86.5% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| Same robot, T3 micropipetting | 2/20 → 2/20 (0 points) | 40.4% → 57.9% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| Same robot, T5 bottle uncapping | 10/20 → 20/20 (+50 points) | 58.0% → 100% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| Bench2Dex simulation, overhead and wrist views, 22 tasks × 200 rollouts | 47.6% → 53.2% (+5.6 points) | 68.9% → 73.5% | [Table 1](https://arxiv.org/pdf/2612.24998v1#page=10) |

On T5 the left hand steadies the bottle as the right turns the cap three times, lifts it clear and drops it into a bucket. LingBot-VA also finished 20/20 here. On T3, the reported 17.5-point gain in LSCR leaves the number of successful trials unchanged. We cannot tell which stage improved from that mean. [§C.2](https://arxiv.org/pdf/2612.24998v1#page=25) · [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11)

**A check on the denominator.** Section C.2 applies Eq. S11 to independently scored physical stages. Counting one binary outcome for each of seven stages in 20 trials gives 140 entries. The two nearest counts to the reported Cosmos 3 value yield 56/140 = 40.0% and 57/140 ≈ 40.7%. I retain the published 40.4% because the aggregate alone cannot resolve that discrepancy. [Eq. S11](https://arxiv.org/pdf/2612.24998v1#page=25) · [Physical scoring](https://arxiv.org/pdf/2612.24998v1#page=26)

### Which part of the model helped?

Bench2Dex uses one policy trained for 120,000 updates across 22 tasks. Each supplies 94 training and six validation demonstrations. Isaac Sim replay provides depth aligned to overhead RGB. After four UniPC denoising steps, the policy executes all 32 absolute joint-position commands in radians at 20 Hz. Each task has 50 trials in each of four conditions covering the reference scene, pose and height changes, visual and camera changes, and both together. Success requires the final condition to persist, by default for half a second. A rollout times out at 1.5 times the expert duration. Stage credit persists once the predicate and prerequisites hold. [§A.1](https://arxiv.org/pdf/2612.24998v1#page=19) · [§C.1](https://arxiv.org/pdf/2612.24998v1#page=24)

The average conceals reversals. With the Wuji hand, Ball Box Loading improved from 78.5% to 97.5%, while Condiment Box Loading fell from 80.5% to 74.5%. To isolate design choices, the authors trained separate models for those two tasks and evaluated the 30,000-update checkpoints at seed 42, again with 200 rollouts per task. Figure 7 labels Condiment Box A and Ball Box B. Its scores belong to that smaller experiment. [Table 1](https://arxiv.org/pdf/2612.24998v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.24998v1#page=12)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="en" %}

On B, with all consistency losses off, video and actions alone scored 52.0%. Adding point flow alone gave 64.5%, topology alone 66.0%, and both 71.5%. Keeping both but allowing only time coordinates for the geometric tokens gave 57.5%. Thus the effect of telling the model where a point sits in the image is measurable before imposing any physical loss. On A that same positional change left success at 71.0%. [Fig. 7a–c](https://arxiv.org/pdf/2612.24998v1#page=12)

Panel d keeps both geometric branches, unrestricted attention and the visual coordinates fixed. Adding all three losses raised success from 71.0% to 80.5% on A and from 71.5% to 76.5% on B. On Ball Box Loading, removing only the kinematic loss cut success from 76.5% to 60.5%, while removing only the local motion loss raised it to 80.5%. Kinematics also produced the largest drop when removed on A. This supports checking proposed commands against the predicted hand configuration. The value of tying a finger to nearby surface motion depends on the task. [Fig. 7d](https://arxiv.org/pdf/2612.24998v1#page=12) · [§4.3, Q4](https://arxiv.org/pdf/2612.24998v1#page=13)

## Further Analysis

For a handover, the most reusable design is a second prediction of finger positions that can be checked against joint commands even while the tool hides a finger. The Wuji ablations show why I would test that constraint separately from the assumption that nearby surfaces move together. [Fig. 7d](https://arxiv.org/pdf/2612.24998v1#page=12)

**Limitation (authors).** The policy lacks tactile input and explicit observation history, and noisy depth and segmentation latency can affect the geometry available at execution. [§5](https://arxiv.org/pdf/2612.24998v1#page=13)

**Proposed check.** Following the [live and masked touch comparison in TouchWAM](/paper/p/2612.09653/), test a touch-trained variant with fingertip input enabled or masked on the same pipette setups, recording successful handovers, successful aspirations and full completions separately.

### Related Papers

- [How MorphMPC transfers contacts to hands with fewer fingers](/paper/p/2612.07741/)
- [How HanToken compresses finger trajectories for two hands](/paper/p/2612.12561/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 생성한 영상에서는 피펫 끝이 튜브 안에 들어가도, 모델이 내놓은 관절 명령을 실행하면 손가락이 다른 위치에 놓일 수 있다.
- **기여.** Sage-DexMan은 영상과 action을 생성하면서 눈에 보이는 표면이 어디로 움직이고 각 손의 손가락이 어떻게 구부러질지도 예측한다.
- **핵심 설계.** 3D 궤적을 따라 영상의 색이 유지되는지, 손가락과 주변 표면이 함께 움직이는지, 관절 명령대로 움직이면 예측한 손 모양이 나오는지를 세 가지 loss로 학습한다.
- **검증.** Cosmos 3 대비 평균 성공률은 Bench2Dex 시뮬레이션 22개 과제에서 47.6%에서 53.2%로, 실물 여섯 과제에서 45.8%에서 62.5%로 올랐다.
- **한계.** 마이크로피펫 과제는 두 모델 모두 20회 중 2회만 성공했다. 카메라와 관절 센서만으로는 손끝에 작용하는 접촉력을 직접 측정할 수 없다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 물을 옮기면 언제 성공으로 인정할까?

왼손이 거치대에서 마이크로피펫을 꺼내 오른손으로 건넨다. 오른손은 피펫이 떨어지지 않게 잡으면서도 손가락 하나로 물을 빨아들이는 플런저를 누를 수 있어야 한다. 피펫을 뒤쪽에서 감싼 손가락은 카메라에서 가려지기 쉽다. 영상에서는 비슷하게 잡은 것처럼 보여도 손가락 끝과 플런저 사이의 거리가 다를 수 있다. 앞으로 몇 초 동안의 영상과 그 장면을 만들 관절 명령을 함께 예측하는 world action model(WAM)이 풀어야 하는 문제다. [§1](https://arxiv.org/pdf/2612.24998v1#page=2) · [§C.2](https://arxiv.org/pdf/2612.24998v1#page=25)

저자들이 실물 과제 T3를 채점하는 일곱 단계를 따라가 보자. 피펫을 꺼내고 넘기는 두 단계를 마치면 오른손이 팁을 비커에 담그고 플런저를 조작해 물을 빨아들인다. 왼손은 거치대에서 물을 받을 튜브를 꺼낸다. 양손이 튜브 입구와 피펫 끝을 맞춘 뒤 오른손이 물을 분주하면 5단계까지 진행한 셈이다. 물이 튜브에 들어간 뒤에도 두 가지 동작이 남는다. 왼손은 튜브를 거치대에 돌려놓고 오른손은 피펫 팁을 분리해야 한다. 아래 사진은 채점 절차를 보여 준다. 논문에 실린 집계 결과로는 각 시도가 어느 단계에서 멈췄는지 알 수 없다. [Fig. S1과 채점 기준](https://arxiv.org/pdf/2612.24998v1#page=26)

{% assign pipette = page.figures[1] %}{% include paper-figure.html figure=pipette lang="ko" %}

### 같은 손가락의 위치를 두 가지 방법으로 구한다

7자유도 Tianji 팔 두 대에 각각 20자유도 Wuji 손을 달았다. Policy는 머리에 달린 RealSense D435와 양쪽 손목 카메라의 RGB, 현재 관절 상태, 언어 지시를 받는다. 여기에 머리 카메라의 광학 좌표계로 표현한 두 가지 3D 정보를 더한다. 손가락이 피펫 뒤로 들어가면 각 정보로 알 수 있는 내용이 달라진다. [§4.1](https://arxiv.org/pdf/2612.24998v1#page=9)

**지금 카메라에 보이는 표면은 어디인가?** Fast-FoundationStereo가 머리 카메라의 좌우 적외선 영상에서 시차를 추정한다. 카메라 보정값으로 시차를 깊이로 바꾸고, RGB 영상의 같은 픽셀로 투영되는 표면 중 가장 가까운 것을 남긴다. 손과 물체의 mask로 배경을 걸러 낸다. 실시간 segmentation은 0.5초 간격으로 받은 초기 영상 네 장에서 시작해 새 영상이 들어올 때마다 mask를 다음 장으로 전파한다. 각 point cloud를 만들 때는 직전에 확보한 한 쌍의 적외선 영상과 그에 대응하는 RGB만 쓴다. [§A.2](https://arxiv.org/pdf/2612.24998v1#page=19) · [§B.4](https://arxiv.org/pdf/2612.24998v1#page=24)

이미 고른 점들에서 멀리 떨어진 점을 차례로 추가하는 farthest point sampling으로 장면 전체에서 512개를 뽑는다. 이어서 각 손의 기준점에서 5 cm 이내에 있는 점을 손마다 최대 256개씩 더 고른다. 한쪽 손 주변에 점이 부족하면 남는 수만큼 장면 전체에서 추가로 뽑아 총 1,024개를 맞춘다. 손과 피펫이 닿을 법한 좁은 영역에 표본을 더 배정하는 방식이다. [§A.5](https://arxiv.org/pdf/2612.24998v1#page=20)

**관절 상태로 계산하면 손가락은 어디에 있는가?** 로봇의 URDF에 적힌 링크의 형상과 관절축을 따라 현재 관절각을 손의 각 지점 위치로 변환한다. 이를 forward kinematics(FK, 순기구학)라고 한다. Wuji 손 한쪽에서 손바닥 기준점 하나와 다섯 손가락 각각의 2~4번 관절 및 손끝을 합하면 21개다. 이 점들의 배치가 hand topology다. 실물에서는 팔 하나를 쓰는 과제에서도 양쪽 손의 42개 점을 모두 유지한다. [§A.4](https://arxiv.org/pdf/2612.24998v1#page=20)

깊이를 구할 수 있는 최신 적외선 영상이 예측을 요청한 시점보다 조금 앞서 촬영됐을 수도 있다. 그사이 손이 이미 움직였다면 지금 손 위치를 기준으로 점을 고를 때 피펫 주변을 놓치기 쉽다. 따라서 손 주변의 표면을 고를 때는 적외선 영상을 찍은 시각의 관절값으로 FK를 계산한다. 반면 앞으로 손이 어떻게 움직일지 예측하는 hand topology 쪽은 예측 구간이 시작될 때 측정한 관절값에서 출발한다. [§§A.3–A.4](https://arxiv.org/pdf/2612.24998v1#page=20)

학습할 때는 CoTracker3가 30 Hz로 녹화한 RGB 영상에서 보이는 표면을 추적한다. 각 점에 깊이를 적용하면 3D 궤적을 얻는다. 모델이 맞힐 값은 앞으로 32개 시점 각각에서 시작점에 비해 얼마나 움직였는지다. 추적하던 점을 놓치면 해당 구간의 감독 신호를 가리고 점의 ID는 그대로 둔다. 새로 보이는 점이 이전 점의 궤적을 이어받는 일은 없다. 가려진 손가락의 위치는 시연 중 기록한 미래 관절값으로 FK를 계산해 계속 감독할 수 있다. CoTracker3와 여러 시점의 물체 표면을 이용한 보정은 오프라인 학습 표적을 만들 때 쓴다. 실물 실행에서는 현재 입력으로 미래를 예측해야 한다. [§§A.3–A.4](https://arxiv.org/pdf/2612.24998v1#page=20)

### 네 예측이 서로 맞도록 학습하는 방법

[Cosmos 3의 생성 구조](/paper/briefs/cosmos3/)를 보면 기존 모델이 로봇의 action도 영상처럼 하나의 modality로 다루는 방식을 알 수 있다. Sage-DexMan은 Cosmos3-Edge-DROID 4B에서 출발한다. 사전 학습한 Sonata encoder가 표면의 점들을 한 변이 2 cm인 voxel로 나눈 뒤 가까운 점을 cluster로 묶는다. 손의 기준점은 하나씩 따로 다룬다. Cluster 하나 또는 기준점 하나마다 현재 위치와 형태를 담은 깨끗한 token 한 개와 미래 움직임에 노이즈를 섞은 token 여덟 개가 생긴다. 움직임 token 한 개가 네 스텝을 묶어 영상의 latent frame 한 장과 대응하므로 전체 예측 구간은 32스텝이다. [§§3.2–3.3](https://arxiv.org/pdf/2612.24998v1#page=6)

각 손의 기준점을 영상에 투영할 때는 여러 카메라 영상을 붙인 위치, 잘라 낸 영역, 크기 변환까지 반영한다. Cluster는 구성원들을 투영한 위치의 평균을 쓴다. 미래 시점으로 갈수록 시간 좌표가 바뀌어도 영상 안의 기준 위치는 현재 관측에 고정한다. 이렇게 정한 좌표에 rotary position encoding을 적용하면 손끝 token과 같은 곳을 담은 영상 patch가 위치 정보를 공유한다. Action에는 시간 좌표만 준다. 네 종류의 token은 서로 자유롭게 attention을 주고받는다. [Fig. 4](https://arxiv.org/pdf/2612.24998v1#page=7)

출력 쪽에서는 point transformer가 cluster 단위의 결과에 각 점의 세부 특징을 결합해 표면의 점마다 움직임을 복원한다. 손의 각 기준점은 별도 MLP가 해석한다. 저자들은 Cosmos와 Sonata를 fine-tuning하고 새로 추가한 projection과 prediction head는 처음부터 학습한다. 영상을 압축하고 복원하는 Wan VAE의 가중치는 고정한다. [§§B.1–B.2와 Table S1](https://arxiv.org/pdf/2612.24998v1#page=21)

학습에는 flow matching을 쓴다. 각 정답 x에 더할 가우시안 노이즈 ε은 각각 독립적으로 뽑고 네 종류의 정답에 같은 노이즈 비율 σ를 적용한다. 입력을 (1 − σ)x + σε로 섞은 뒤 모델이 예측하는 속도와 목표 속도 x − ε의 제곱 오차를 줄인다. 영상과 action의 loss에는 각각 가중치 10을, 표면과 손의 움직임에는 각각 1을 준다. 현재 관측에는 노이즈를 넣지 않는다. 0 < σ < 0.5이면 같은 denoising 스텝에서 추정한 깨끗한 출력끼리 비교하는 항을 세 개 더한다. 각 항의 가중치는 1이며 유효한 비교 대상에 한해 큰 오차의 영향을 줄이는 Charbonnier penalty를 평균한다. [식 1–2](https://arxiv.org/pdf/2612.24998v1#page=5) · [§§B.3–B.4](https://arxiv.org/pdf/2612.24998v1#page=22)

{% assign consistency = page.figures[2] %}{% include paper-figure.html figure=consistency lang="ko" %}

1. **영상과 point flow.** 예측한 3D 궤적을 복원된 연속 두 프레임에 투영해 해당 위치의 색을 비교한다. 두 시점 모두 유효하고 화면 안에 들어와야 한다. 가중치를 고정한 decoder를 통해서도 영상 latent로 gradient가 흐른다. 메모리를 아끼기 위해 조건을 만족하는 표본의 25%에서 필요한 영역만 잘라 쓰고 GPU마다 한 스텝에 최대 한 표본만 처리한다.
2. **Point flow와 hand topology.** 네 스텝으로 묶인 구간이 시작될 때 각 손 기준점에서 4.5 cm 이내에 있는 유효한 궤적을 모은다. 거리 척도 1.5 cm인 가우시안 가중치로 이웃의 변위를 평균하고 같은 구간에서 해당 기준점의 변위와 비교한다. 정규화 전 가중치 합이 0.5 이하면 주변 근거가 부족하다고 보고 제외한다. 가중치는 고정하고 두 움직임 예측에 모두 gradient를 전달한다.
3. **Hand topology와 관절 명령.** 예측한 action을 정규화하기 전 단위로 되돌리고 미분 가능한 FK를 적용한다. 카메라 좌표계에서 계산한 기준점 변위가 hand topology 예측과 얼마나 다른지에 따라 두 출력을 모두 갱신한다. 손끝 위치에서 가능한 관절각을 하나로 정하기 어려워도, 예측한 엄지 관절 명령이 모델이 그린 엄지 궤적과 맞는지는 이 방향으로 계산할 수 있다. [식 8–11](https://arxiv.org/pdf/2612.24998v1#page=8) · [§§B.3.1–B.3.3](https://arxiv.org/pdf/2612.24998v1#page=23)

### 다음 명령이 도착하면 어떻게 이어서 움직일까?

실물 T3에서는 세 번의 denoising으로 네 출력을 함께 생성한다. 제어기로 보내는 값은 54차원 관절 위치 목표 32개다. 15 Hz로 기존 명령을 계속 실행하면서 16스텝마다, 약 1.07초에 한 번씩 최신 관측으로 다음 action chunk를 요청한다. 새로 받은 명령 중 실행 시각이 이미 지난 것은 건너뛰고, 기존 대기열에서 바로 다음에 실행할 명령은 그대로 둔다. 두 예측이 아직 겹치는 구간에서는 시간을 0부터 1까지의 α로 나타내고 새 명령의 비중을 3α² − 2α³에 따라 늘린다. 따라서 실제로 두 예측을 섞는 구간의 길이는 inference 지연에 따라 달라진다. RTX 5090이 policy를 실행하고 별도 A800이 기하 정보를 준비한다. [§4.1](https://arxiv.org/pdf/2612.24998v1#page=10) · [§B.4](https://arxiv.org/pdf/2612.24998v1#page=24)

실물에서는 단계를 독립적으로 채점한다. 같은 단계의 동작을 다섯 번 넘게 반복해도 끝내지 못하면 해당 단계는 실패다. 설명을 위해 앞의 여섯 단계를 모두 마쳤지만 팁이 붙은 채로 끝난 시도를 가정하자. 단계 여섯 개는 인정받지만 과제 전체의 성공 횟수는 늘지 않는다. 논문은 과제를 끝까지 성공한 비율인 success rate(SR)와 전체 시도에서 인정받은 단계의 비율인 latched stage completion rate(LSCR)를 함께 보고한다. [식 S11](https://arxiv.org/pdf/2612.24998v1#page=25) · [§C.2](https://arxiv.org/pdf/2612.24998v1#page=26)

## 검증 결과

### 두 손은 과제의 어디까지 진행했나?

가장 가까운 비교 대상은 Cosmos 3다. 두 모델은 사전 학습한 backbone, 시연, 과제 지시, 관절 목표, 32스텝 예측 길이가 같다. Sage-DexMan에서는 기하 관측과 그 움직임을 예측하는 모듈, 출력 간 일치 여부를 평가하는 loss가 함께 추가된다. 실물에서는 과제당 원격 조작 시연 약 100개로 각 policy를 따로 학습했다. 샌드위치 만들기와 스포이트로 물 옮기기는 한 팔만 쓰므로 한 스텝에 27개 관절을 제어한다. 마이크로피펫 조작, 종이 자르기, 병뚜껑 열기, 펜 뚜껑을 벗겨 삼각형 그리기는 양팔 54개 관절을 제어한다. [Table S2와 과제별 절차](https://arxiv.org/pdf/2612.24998v1#page=25)

두 모델 모두 3만 번 업데이트하고 시연을 수집한 환경에서 과제당 20회 평가했다. 실물 데이터로 π₀.₅, Fast-WAM, LingBot-VA를 fine-tuning할 때는 각각 5만 번 업데이트했다. [§C.3](https://arxiv.org/pdf/2612.24998v1#page=27) · [Table S4](https://arxiv.org/pdf/2612.24998v1#page=28)

| 환경과 모델별 평가 횟수 | Cosmos 3 → Sage-DexMan의 SR | LSCR | 근거 |
| --- | --- | --- | --- |
| 실물 Tianji와 Wuji 손, 머리·손목 카메라, 6과제 × 20회 | 45.8% → 62.5% (+16.7%p) | 66.4% → 86.5% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| 같은 로봇, T3 마이크로피펫 | 2/20 → 2/20 (0%p) | 40.4% → 57.9% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| 같은 로봇, T5 병뚜껑 열기 | 10/20 → 20/20 (+50%p) | 58.0% → 100% | [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11) |
| Bench2Dex 시뮬레이션, 상부·손목 카메라, 22과제 × 200회 | 47.6% → 53.2% (+5.6%p) | 68.9% → 73.5% | [Table 1](https://arxiv.org/pdf/2612.24998v1#page=10) |

T5에서는 왼손으로 병을 고정하고 오른손으로 뚜껑을 세 바퀴 돌린 다음 들어 올려 옆의 통에 넣는다. 이 과제에서는 LingBot-VA도 20회 모두 성공했다. 한편 T3에서는 LSCR이 17.5%p 올랐어도 전체 성공 횟수는 같았다. 어느 단계의 성공이 늘었는지는 평균만으로 알 수 없다. [§C.2](https://arxiv.org/pdf/2612.24998v1#page=25) · [Table 2](https://arxiv.org/pdf/2612.24998v1#page=11)

**분모 확인(필자의 계산).** 부록 C.2에서는 실물에서도 각 단계를 독립적으로 채점해 식 S11을 적용한다고 설명한다. 20회에 걸쳐 일곱 단계의 성공 여부를 한 번씩 기록하면 총 140건이다. Cosmos 3의 보고값에 가장 가까운 두 경우는 56/140 = 40.0%와 57/140 ≈ 40.7%다. 공개된 집계 결과만으로는 차이의 원인을 확인할 수 없어 위 표에는 논문의 40.4%를 그대로 실었다. [식 S11](https://arxiv.org/pdf/2612.24998v1#page=25) · [실물 채점 방식](https://arxiv.org/pdf/2612.24998v1#page=26)

### 어떤 설계가 성공률을 높였나?

Bench2Dex에서는 22개 과제를 하나의 policy로 묶어 12만 번 업데이트한다. 각 과제의 시연 중 94개는 학습에, 6개는 검증에 쓴다. Isaac Sim에서 장면과 로봇 움직임을 재생해 상부 RGB에 맞춘 깊이를 얻는다. UniPC로 네 번 denoising한 뒤 라디안 단위의 절대 관절 위치 명령 32개를 20 Hz로 모두 실행한다. 기준 장면, 물체 배치와 테이블 높이 변경, 외관과 카메라 변경, 두 변화를 결합한 장면에서 각각 50회 평가한다. 마지막 성공 조건을 기본 0.5초 동안 유지해야 성공이며, 전문가가 걸린 시간의 1.5배가 지나면 시도를 종료한다. 각 단계의 조건과 선행 조건을 충족해 얻은 점수는 그 뒤에도 유지된다. [§A.1](https://arxiv.org/pdf/2612.24998v1#page=19) · [§C.1](https://arxiv.org/pdf/2612.24998v1#page=24)

평균 뒤에는 반대 방향의 변화도 있다. 같은 Wuji 손으로 공을 상자에 담는 Ball Box Loading에서는 성공률이 78.5%에서 97.5%로 올랐지만, 양념통을 담는 Condiment Box Loading에서는 80.5%에서 74.5%로 떨어졌다. 저자들은 각 설계의 효과를 따로 보기 위해 이 두 과제에서 모델을 개별 학습했다. 학습 seed는 42로 고정하고 3만 번 업데이트한 checkpoint를 과제당 200회 평가했다. Fig. 7에서 Task A는 양념통, Task B는 공을 담는 과제다. 이 그림의 수치에는 앞서 본 22개 과제 공동 학습과 다른 학습 조건이 적용된다. [Table 1](https://arxiv.org/pdf/2612.24998v1#page=10) · [§4.3](https://arxiv.org/pdf/2612.24998v1#page=12)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="ko" %}

Task B에서 consistency loss를 모두 끄고 영상과 action만 예측할 때 성공률은 52.0%였다. 여기에 point flow만 더하면 64.5%, hand topology만 더하면 66.0%, 둘 다 더하면 71.5%였다. 두 출력을 모두 유지하되 기하 token에 시간 좌표만 주면 57.5%였다. 두 종류의 움직임이 영상의 어디에 해당하는지 알려 주는 효과가 물리적 제약을 걸기 전부터 나타난 것이다. Task A에서는 같은 방식으로 위치 정보를 바꿔도 성공률이 71.0%로 같았다. [Fig. 7a–c](https://arxiv.org/pdf/2612.24998v1#page=12)

Fig. 7d에서는 두 종류의 기하 예측, 모든 modality가 서로 정보를 교환하는 attention, 영상에 맞춘 위치 좌표를 고정한다. 세 가지 loss를 모두 더하면 성공률이 A에서 71.0%에서 80.5%로, B에서 71.5%에서 76.5%로 오른다. 공을 상자에 담는 과제에서 기구학 일치 항만 빼면 성공률이 76.5%에서 60.5%로 떨어졌고, 주변 표면과 손의 움직임을 맞추는 항만 빼면 80.5%로 올랐다. A에서도 기구학 일치 항을 뺐을 때 성공률 하락 폭이 가장 컸다. 관절 명령과 예측한 손 모양이 맞는지 확인하는 설계는 두 과제에서 지지를 얻었다. 손가락과 가까운 표면이 함께 움직이도록 유도하는 효과는 과제에 따라 달랐다. [Fig. 7d](https://arxiv.org/pdf/2612.24998v1#page=12) · [§4.3, Q4](https://arxiv.org/pdf/2612.24998v1#page=13)

## 추가 분석

도구를 다른 손으로 넘길 때 가장 유용해 보이는 설계는 도구 뒤에 가린 손가락도 위치를 별도로 예측해 관절 명령과 대조하는 것이다. Wuji 손의 결과를 보면 이 제약과 주변 표면이 손가락을 따라 움직인다는 가정의 효과를 따로 검증할 필요가 있다. [Fig. 7d](https://arxiv.org/pdf/2612.24998v1#page=12)

**한계(저자).** 현재 policy는 촉각 입력과 명시적인 관측 이력을 쓰지 않으며, 깊이 오차와 segmentation 지연은 실행 시점의 기하 정보에 영향을 줄 수 있다. [§5](https://arxiv.org/pdf/2612.24998v1#page=13)

**확인 제안.** [TouchWAM의 촉각 입력 비교 실험](/paper/p/2612.09653/)처럼 촉각을 포함해 학습한 모델에서 같은 피펫 배치를 두고 손끝 입력을 제공하거나 가려 보면서, 피펫을 넘겨받은 횟수와 물 흡입에 성공한 횟수, 전체 성공 횟수를 따로 기록해 볼 수 있다.

### 관련 논문

- [MorphMPC가 손가락 수가 다른 손에 접촉 동작을 옮기는 방식](/paper/p/2612.07741/)
- [HanToken이 양손의 손가락 궤적을 압축하는 방법](/paper/p/2612.12561/)
