---
layout: paper-brief
nav_exclude: true
section: paper
title: "EquiKey: Object-Centric SE(3)-Equivariant Keypose Guidance for One-Shot VLA Adaptation"
description: "EquiKey predicts object-relative keyposes from one demonstration for a frozen π0.5-based VLA. Ten held-out RoboTwin 2.0 tasks reached 77.1% versus 50.6% for LoRA."
paper_id: "arxiv:2612.40587"
permalink: /paper/p/2612.40587/
comment_id: paper-2612.40587
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Zhian Su", "Wei Yu", "Yicheng Ma", "Xidan Zhang", "Weijie Kong", "Huixu Dong"]
affiliations: ["Zhejiang University", "The University of Hong Kong", "Torch Kernel Co., Ltd."]
venue: "ICLR 2027 (per the paper header and arXiv comment)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40587v1
aliases: ["EquiKey", "EquiKey-VLA", "EquiKeyVLA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40587v1
  - label: Project
    url: https://ycsh15151.github.io/EquiKey-Page/
  - label: Code
    url: https://github.com/ycsh15151/EquiKey/tree/17f471e64694a05d3447ff217cb371a01b230385
  - label: EquiKey task predictors
    url: https://huggingface.co/ycsh15151/EquiKey/tree/362f9ef6564eda78d892c408a7555d47d1766648
  - label: EquiKey-VLA weights
    url: https://huggingface.co/ycsh15151/EquiKey-VLA/tree/dac478abcbd4d9cf4521e488c6bb4b6a527d15ca
summary: "EquiKey learns from one demonstration where the gripper should be relative to each object, using a small SE(3)-equivariant network, and writes those keyposes into the prompt of a frozen π0.5-based VLA. On 10 held-out RoboTwin 2.0 tasks it reached 77.1% success in clean scenes, against 50.6% for LoRA trained on the same demonstration."
summary_ko: "EquiKey는 demonstration 한 편에서 그리퍼가 각 물체를 기준으로 어디에 있어야 하는지를 작은 SE(3)-equivariant network로 학습하고, 이 keypose를 freeze한 π0.5 기반 VLA의 prompt에 적어 실행한다. 학습에서 제외한 RoboTwin 2.0 10개 task의 clean 장면 success rate는 77.1%였고, 같은 demonstration으로 학습한 LoRA는 50.6%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.3d-perception, contribution.method, artifact.policy, artifact.training-recipe, system.hierarchical-policy, agent.subgoal-planning, learning.imitation-learning, goal.sample-efficiency, goal.generalization, goal.success-improvement]
featured_tags: [exposure.one-shot, adapt.frozen-backbone, lineage.pi0-5-based, modality.point-cloud, bench.robotwin-2-0]
conditions:
  - label: "Keypose labels · Qwen3.5-VL-27B marks key moments, the acting arm and an object name in each demonstration video"
    source: "§3.1, Eqs. 1–3, Appendix A"
    tags: [methodrole.frozen-tool, family.vlm, modelname.qwen-vl, annotation.pseudo-label, datasource.robot-demonstrations, dataunit.episode, modality.language]
  - label: "Key-moment labels against human labels · 30 demonstration videos from the 10 held-out tasks · F1 92.6%"
    source: "Appendix G, VLM Annotation Accuracy"
    tags: [dataquality.annotation-agreement, collectionmethod.human-annotation, annotation.pseudo-label, protocol.offline-evaluation]
  - label: "Object masks · SAM3 segments each stage’s object in the first image from its name"
    source: "§3.1, Eq. 4; Appendix B.3; Appendix E, Task Split"
    tags: [methodrole.frozen-tool, annotation.segmentation-mask, annotation.pseudo-label, modality.language]
  - label: "EquiKey predictor · SE(3)-Transformer score model and vector-neuron pose model · one demonstration, 1.21–2.13M parameters, 1.3–1.6 h on one RTX 4070"
    source: "§3.2, Eqs. 5–6, Appendix B, Fig. 3 and Fig. 5"
    tags: [methodrole.proposed-method, backbone.equivariant-network, backbone.gnn, mechanism.regression, learning.supervised-learning, traincoverage.single-task-training, modality.point-cloud, modality.rgb-d, metric.training-time, repro.hyperparameters]
  - label: "Equivariance statements · rigid transform of a reconstructed point cloud under correspondence-preserving sampling"
    source: "Appendix C, including ‘Equivariance in practice’"
    tags: [methodrole.proposed-method, protocol.theoretical-proof]
  - label: "EquiKey-VLA · π0.5 fine-tuned on 40 RoboTwin 2.0 tasks with the active keypose written into the prompt"
    source: "§3.3, Eqs. 7–8, Appendix D, Table 4, Appendix E (VLA Pretraining Details)"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.full-fine-tuning, adapt.input-extension, fusion.token-injection, backbone.transformer, mechanism.flow-matching, trainstage.fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, datasource.simulation-data, datasource.robot-demonstrations, execution.action-chunking, action.cartesian-pose, action.gripper-command, modality.language, modality.proprioception, cameraview.multi-view, repro.hyperparameters]
  - label: "RoboTwin 2.0 · 10 held-out tasks, one demonstration each · EquiKey with frozen EquiKey-VLA · 77.1% Easy, 76.9% Hard over 100 rollouts per task"
    source: "§3.4, §4.1, Table 1, Appendix E, Tables 5–6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, backbone.equivariant-network, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, transfer.few-shot-adaptation, transfer.cross-task-transfer, evalenv.simulation, bench.robotwin-2-0, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, task.pick-and-place, exposure.one-shot, exposure.held-out, exposure.out-of-distribution, split.task-split, unseen.unseen-task, heldfrom.fine-tuning-holdout, robust.visual-shift, object.clutter, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.action-chunking, metric.success-rate]
    sensors: &sim
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input, stage.training-and-inference]
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboTwin 2.0 · π0.5 trained on the 40 tasks plus one demonstration of each held-out task · 34.6% Easy, 32.3% Hard"
    source: "§4.1, Table 1, Appendix E, Table 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, adapt.full-fine-tuning, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · π0 on the same mixed training set · 27.1% Easy, 24.4% Hard"
    source: "§4.1, Table 1, Appendix E, Table 6"
    tags: [methodrole.baseline, modelname.pi0, family.vla, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · X-VLA on the same mixed training set · 30.3% Easy, 29.2% Hard"
    source: "§4.1, Table 1, Appendix E, Table 6"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, traincoverage.multi-task-training, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · π0.5 with LoRA (467M), FLA (4.7M) or FTM (4K) trained 1,000 steps on the same single demonstration · best 50.6% Easy, 43.3% Hard"
    source: "§4.1, Table 1, Appendix E (One-Shot Adaptation Baselines), Table 5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, adapt.lora, adapt.adapter-tuning, trainstage.fine-tuning, traincoverage.single-task-training, transfer.few-shot-adaptation, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, exposure.one-shot, unseen.unseen-task, probe.matched-baseline, ablation.data-matched, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 ablation · Point Transformer predictor with the same demonstration, augmentation, frozen VLA and clock · 42.1% Easy, 40.8% Hard"
    source: "§4.3, Table 3, Appendix E.1, Table 9"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, ablation.data-matched, backbone.transformer, evalenv.simulation, bench.robotwin-2-0, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "RoboTwin 2.0 keypose accuracy · 10 held-out tasks × 5 object configurations · 1.48 / 2.21 cm and 3.31° / 4.64°"
    source: "Appendix E.1, Fig. 7"
    tags: [methodrole.proposed-method, backbone.equivariant-network, evalenv.simulation, bench.robotwin-2-0, protocol.open-loop-prediction, metric.pose-error, exposure.one-shot, unseen.unseen-pose]
  - label: "RoboTwin 2.0 ablation · keyposes from annotated expert demonstrations instead of predictions · 85.7% Easy, 84.1% Hard"
    source: "§4.3, Table 3, Table 8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.oracle-state, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 ablation · keypose through the action expert, through both paths, or without modality dropout"
    source: "§4.3, Table 3, Table 8, Appendix D"
    tags: [methodrole.ablation, probe.controlled-ablation, fusion.film, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 ablation · switch keyposes within 2 cm of the target, or interpolate between keyposes without the VLA"
    source: "§4.3, Table 3, Appendix E.1, Table 9"
    tags: [methodrole.ablation, probe.controlled-ablation, execution.open-loop, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 robustness · keypose timestamps jittered by δ = 0.01–0.03 · 70.7% Easy, 70.3% Hard at δ = 0.03"
    source: "Appendix G, Table 11"
    tags: [methodrole.proposed-method, probe.input-perturbation, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 robustness · three different single demonstrations on three tasks · standard deviation 0.58–2.08 points"
    source: "Appendix G, Table 12"
    tags: [methodrole.proposed-method, statistics.standard-deviation, exposure.one-shot, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real UR5 · three tasks with one demonstration each · EquiKey with frozen EquiKey-VLA · 73.3% over 20 rollouts per task"
    source: "§4.2, Table 2, Appendix F, Table 10, Fig. 4 and Fig. 8"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, backbone.equivariant-network, family.vla, lineage.foundation-vla, adapt.frozen-backbone, transfer.few-shot-adaptation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, task.pick-and-place, task.pouring, object.articulated-object, exposure.one-shot, exposure.out-of-distribution, split.task-split, unseen.unseen-task, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.action-chunking, control.position-control, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, collectionmethod.teleoperation, datasource.real-world-data, datasource.robot-demonstrations, metric.success-rate]
    sensors: &real
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input, stage.training-and-inference]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real UR5 · three tasks with 50 demonstrations each · objects inside and outside the demonstrated area · EquiKey 90.0% and 66.7% over 10 rollouts per task and area"
    source: "§4.2, Table 2, Appendix F, Table 10"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, backbone.equivariant-network, family.vla, lineage.foundation-vla, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *real
  - label: "Real UR5 · π0, π0.5 and X-VLA trained on the pooled data of all six tasks, and π0.5 with LoRA, FLA or FTM · best 18.3% on the one-demonstration tasks"
    source: "§4.2, Table 2, Table 10"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.pi0, family.vla, adapt.lora, evalenv.real-robot, armcount.single-arm, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Public release · code at commit 17f471e, clean and randomized predictors for the ten tasks, EquiKey-VLA checkpoint at step 40,000"
    source: "Reproducibility Statement; GitHub ycsh15151/EquiKey and Hugging Face ycsh15151/EquiKey and ycsh15151/EquiKey-VLA, checked 2026-12-25"
    tags: [release.open-code, release.open-weights, release.training-code, release.evaluation-code, access.public-download, repro.evaluation-script, repro.hyperparameters]
figures:
  - image: /paper/p/2612.40587/images/equikey-framework.png
    alt:
      en: "Three stacked panels: a demonstration video turned into four timed keyposes and an object mask, a π0.5-based VLA whose prompt gains keypose tokens, and a frozen VLA receiving keyposes from the trainable EquiKey predictor."
      ko: "세 단으로 된 구조도. Demonstration 영상에서 시각이 붙은 keypose 네 개와 물체 mask를 만들고, π0.5 기반 VLA의 prompt에 keypose token을 더하며, 학습하는 EquiKey predictor가 freeze한 VLA에 keypose를 넘긴다."
    caption:
      en: "Read top to bottom. The top panel turns one video into timed keyposes k0–k3 and a SAM3 mask. The middle panel draws both ways of feeding a keypose that the paper tests: as prompt tokens beside the robot state, and through an MLP added to the denoising-time embedding. The reported model uses the prompt tokens only. In the bottom panel the flame marks the part trained for a new task and the snowflake the part kept frozen."
      ko: "위에서 아래로 읽는다. 위 단은 영상 한 편에서 시각이 붙은 keypose k0–k3와 SAM3 mask를 만든다. 가운데 단에는 논문이 시험한 두 가지 keypose 입력 경로가 함께 그려져 있다. 하나는 robot state 옆에 붙는 prompt token이고, 다른 하나는 denoising time embedding에 더하는 MLP다. 최종 모델은 prompt token만 쓴다. 아래 단의 불꽃은 새 task에서 학습하는 부분, 눈송이는 freeze한 부분이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.40587v1#S3.F2
  - image: /paper/p/2612.40587/images/equikey-move-stapler-pad-stages.png
    alt:
      en: "Move Stapler Pad scene as a point cloud with two rows: stage 0 scores the stapler and places keyposes k0 and k1 above it, stage 1 scores the pad and places keyposes k2 and k3 above it."
      ko: "Move Stapler Pad 장면의 point cloud와 두 행. Stage 0은 stapler에 높은 score를 주고 그 위에 keypose k0·k1을, stage 1은 pad에 높은 score를 주고 그 위에 keypose k2·k3를 둔다."
    caption:
      en: "The initial scene is on the left, and each row to its right is one stage. Reading a row from left to right: the stage and its object, the score over the whole scene (red is high), the points cropped around the scored object, and the predicted keyposes. The grasp poses k0 and k1 come from the stapler crop, the placement poses k2 and k3 from the pad crop."
      ko: "맨 왼쪽은 처음 장면이고, 그 오른쪽의 행 하나가 stage 하나다. 각 행은 왼쪽부터 stage와 그에 묶인 물체, 장면 전체의 score(붉을수록 높다), score가 높은 물체 주변만 잘라낸 point cloud, 예측한 keypose 순이다. 집는 자세 k0·k1은 stapler crop에서, 놓는 자세 k2·k3는 pad crop에서 나온다."
    locator: "Fig. 9 · PDF p. 29"
    source: https://arxiv.org/html/2612.40587v1#A8.F9
  - image: /paper/p/2612.40587/images/equikey-pipeline-equivariance.png
    alt:
      en: "Panel A: a coloured point cloud goes through the global score model to a score field, and the cropped cup goes through the local pose model to keyposes. Panel B: applying a rigid transform to the cloud gives the same transform of the predicted keyposes."
      ko: "A: 색 있는 point cloud가 global score model을 거쳐 score field가 되고, 잘라낸 컵이 local pose model을 거쳐 keypose가 된다. B: point cloud에 강체 변환을 적용하면 예측한 keypose도 같은 변환을 따른다."
    caption:
      en: "Panel A is the two-step prediction: score the scene for the queried stage, crop around the high scores, then regress keyposes from the crop. Panel B states the property the layers are built for. Transforming the point cloud by G and then predicting gives the same keyposes as predicting first and then applying G."
      ko: "A는 두 단계 예측이다. 지정한 stage에 대해 장면의 score를 매기고, score가 높은 곳 주변을 잘라낸 뒤, 그 crop에서 keypose를 회귀한다. B는 layer를 이렇게 구성해 얻으려는 성질이다. Point cloud를 G로 변환한 뒤 예측한 keypose는, 먼저 예측한 keypose에 G를 적용한 것과 같다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/html/2612.40587v1#S3.F3
  - image: /paper/p/2612.40587/images/equikey-keypose-error.png
    alt:
      en: "Box plots of keypose translation error in centimetres and rotation error in degrees for the Easy and Hard settings, with means of 1.48 and 2.21 cm and 3.31 and 4.64 degrees."
      ko: "Easy와 Hard 설정에서 keypose의 위치 오차(cm)와 회전 오차(도)를 그린 box plot. 평균은 1.48·2.21 cm와 3.31·4.64도다."
    caption:
      en: "Errors of EquiKey’s predicted keyposes on the 10 held-out tasks, five object configurations each. Diamonds are means. Compare the whiskers with the means: in Hard scenes the upper whiskers reach nearly 6 cm and 15°. The paper reports the Point Transformer predictor’s means (8.7 / 11.6 cm, 28.3° / 34.1°) in text only."
      ko: "제외한 10개 task에서 물체 배치 다섯 가지씩으로 잰 EquiKey의 keypose 오차다. 마름모가 평균이다. 평균과 함께 수염의 끝을 봐야 한다. Hard 장면에서는 위쪽 수염이 6 cm와 15° 가까이까지 올라간다. Point Transformer predictor의 평균(8.7 / 11.6 cm, 28.3° / 34.1°)은 논문 본문에 숫자로만 나온다."
    locator: "Fig. 7 · PDF p. 26"
    source: https://arxiv.org/html/2612.40587v1#A5.F7
  - image: /paper/p/2612.40587/images/equikey-real-robot-setup.png
    alt:
      en: "A UR5 arm with a wrist camera and a gripper labelled GL1 next to a fixed third camera, a table divided into an ID area and an OOD area, and photos of six tasks: Hanging Cup, Open Box, PnP Banana, PnP Doll, PnP Drawer and Pour Water."
      ko: "손목 카메라와 GL1이라고 표시된 그리퍼를 단 UR5 팔, 고정된 세 번째 카메라, ID 영역과 OOD 영역으로 나뉜 탁자, 그리고 Hanging Cup·Open Box·PnP Banana·PnP Doll·PnP Drawer·Pour Water 여섯 task의 사진."
    caption:
      en: "Left: the UR5 with its wrist camera and the fixed third camera. Every demonstration was collected with objects in the ID area. The OOD area is the part of the table used for the held-out placements. Right: the tasks in the top row have 50 demonstrations each and those in the bottom row have one."
      ko: "왼쪽은 손목 카메라를 단 UR5와 고정된 세 번째 카메라다. 모든 demonstration은 물체를 ID 영역에 두고 수집했다. OOD 영역은 demonstration에 없던 위치를 시험하는 탁자 구역이다. 오른쪽 윗줄 task는 demonstration이 50편씩, 아랫줄 task는 한 편씩이다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/html/2612.40587v1#S4.F4
---

## At a Glance

- **Problem.** A VLA trained on many tasks can recognize the objects in a new task and still put its gripper in the wrong place. Fine-tuning it on one demonstration shows it a single arrangement of those objects.
- **Contribution.** EquiKey trains a predictor of 1.21–2.13M parameters on that one demonstration. The predictor returns a short sequence of gripper poses, each tied to an object in the scene. A VLA trained beforehand to read such poses executes them with its weights frozen.
- **Novelty.** The predictor is built from SE(3)-equivariant layers. When an object is moved or turned, the predicted pose moves and turns with it, so one demonstration covers placements it never showed.
- **Evidence.** On 10 held-out RoboTwin 2.0 tasks, success was 77.1% in clean scenes and 76.9% in randomized ones, against 50.6% and 43.3% for LoRA on π0.5 with the same demonstration (100 rollouts per task and setting). Replacing the equivariant layers with Point Transformer blocks lowered it to 42.1% and 40.8%.
- **Limitation.** The poses are predicted once from the first frame and handed to the VLA on a fixed clock. Nothing is re-predicted if the scene changes or the robot falls behind.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Take Move Stapler Pad, one of 10 RoboTwin 2.0 tasks that the VLA never saw in training. The robot has to pick up a stapler and set it down on a pad, and it gets one demonstration of how. Two things must come out of that demonstration: where the gripper should be relative to the stapler when it grasps, and where it should be relative to the pad when it lets go. Both answers have to hold when the stapler and the pad sit somewhere else on the table. EquiKey stores them in a small network, the keypose predictor, and leaves the motion between those poses to EquiKey-VLA, a policy that already knows how to move the arms. [Framework, §3][s3]

| Part | Trained on | When it runs |
| --- | --- | --- |
| Qwen3.5-VL-27B and SAM3 | Nothing. Both are used as released. | Beforehand, to label demonstrations. In randomized scenes SAM3 also runs once per episode. |
| EquiKey score and pose models | The one demonstration of the new task | Once, on the first RGB-D frame of an episode |
| EquiKey-VLA | 40 other tasks, starting from π0.5. Frozen afterwards. | At every query during the episode |

### One demonstration becomes four keyposes

Qwen3.5-VL-27B watches the demonstration video and marks the moments where the motion changes character, such as a grasp or a release. For each moment it writes a time between 0 and 1, the acting arm (left, right or both) and the name of the object involved. At least two moments are required, and the task-completion state is always among them. The gripper pose recorded at each time becomes a keypose, a full position and orientation in SE(3). Against human labels on 30 videos, the moments had an F1 of 92.6%, and the arm and object labels were 95.7% and 92.8% correct. [§3.1][s31] · [Prompt, Appendix A][appA] · [Label accuracy, Appendix G][appG]

Consecutive keyposes that name the same object form a stage. Move Stapler Pad has two stages. Keyposes k0 and k1 belong to the stapler and describe the grasp. Keyposes k2 and k3 belong to the pad and describe the placement. The configuration released for this task puts the four times at 0.30, 0.47, 0.73 and 1.00 of the episode. [Fig. 9][fig9] · [Released timestamps][code-timestamps]

{% assign stages = page.figures[1] %}{% include paper-figure.html figure=stages lang="en" %}

### What the predictor learns, and why one demonstration is enough

The predictor works in two steps, each built so that its output follows the object. [§3.2][s32]

**The score model finds the object.** The first RGB-D frame is lifted into a coloured point cloud, voxelized at 1 cm and linked into a graph with a 6 cm radius. An SE(3)-Transformer with four attention blocks outputs one scalar per point for each stage. The network is equivariant and a scalar has no direction, so a point keeps its score when the whole cloud is moved or turned. The training target is a soft mask of the stage’s object, which SAM3 segments in the first image from the object name, and training runs for 5,000 epochs. At deployment the weighted mean of the high-scoring points becomes the centre c of the stage. [§3.1, Eq. 4][s31] · [Appendix B.1][appB1]

**The pose model reads the object’s shape.** It takes 512 points around c, subtracts c and divides by 0.12 m. Colour is not used. Every feature channel is a 3D vector (a vector neuron), so rotating the input rotates the features. Each point is linked to its 8 nearest neighbours and encoded into 128 vector channels, which are pooled into 32 regions that exchange information through three attention blocks. The attention weights come from lengths and inner products, which rotation leaves unchanged, while the messages stay vectors. For each keypose a head outputs an offset from c, which gives the position, and two vectors, which are orthonormalized into a rotation. [Appendix B.2][appB2]

The loss compares each predicted keypose with the demonstrated one in position, rotation and offset from c, and adds a term for the relative transform between consecutive keyposes of a stage. The pose model trains for 10,000 epochs with the score model frozen, on augmented copies of the one scene: random rotations about the vertical axis, jittered crop centres, dropped points, partial occlusion, removed patches and coordinate noise. Both steps together take 1.3–1.6 hours per task on one RTX 4070. [Appendix B.3][appB3]

This structure is what lets one demonstration go a long way. The demonstration fixes the grasp relative to the shape of the stapler. If the points of the stapler arrive turned by, say, 40° (an illustrative number), every vector feature turns by 40° and so does the predicted grasp, while c carries the shift in position. Appendix C proves this for a rigid transform applied to an already reconstructed point cloud, assuming that voxelization, neighbour search and sampling pick corresponding points. The authors note that a real change of viewpoint alters which surfaces are visible, so on camera data the guarantee is approximate. [Appendix C][appC]

{% assign predictor = page.figures[2] %}{% include paper-figure.html figure=predictor lang="en" %}

### How the frozen VLA reads a keypose

EquiKey-VLA starts from π0.5. State, action and keypose share one 20-D format: for each arm an absolute end-effector position (3 numbers), a 6D rotation (6) and a gripper value (1). The keypose shown to the policy is the current state with the pose of the acting arm replaced by the prediction. The other arm and both gripper values are copied from the current observation, so a keypose says where the acting arm should go and leaves opening and closing the gripper to the policy. [§3.3][s33]

The keypose enters through the text prompt. Alongside three 224 × 224 images, π0.5 already reads the robot state as discretized numbers in its prompt, and EquiKey-VLA adds one field, giving `Task: …, State: …, Keypose: …; Action:`. Each dimension is normalized by its 1% and 99% quantiles and written as one of 256 bins. The action expert then generates a 30-step action chunk by flow matching, as in π0.5. [Appendix D][appD]

To make the policy use the new field, the authors fine-tune the whole of π0.5 (VLM backbone and action expert) on 40 RoboTwin 2.0 tasks for 40,001 steps. In the released training code, the keypose attached to a training step is the next keypose of the same demonstration. The keypose field is omitted in 10% of training samples, and independently the images and instruction are blanked in 10%. No demonstration of the 10 held-out tasks is used, and afterwards the VLA is frozen. [VLA pretraining details, Appendix E][appE] · [Keypose selection in the training code][code-train-kf]

This interface has to be trained into the policy. [InteractVLA takes the other route: it leaves a flow-based VLA untouched and pulls its action chunk toward a target pose with a gradient at inference](/paper/p/2611.22584/).

### One episode of Move Stapler Pad

1. **Step 0 is the only prediction.** The first RGB-D frame becomes a point cloud. The score model places a centre on the stapler for stage 0 and on the pad for stage 1. The pose model returns k0 and k1 from the stapler crop and k2 and k3 from the pad crop. EquiKey does not run again in this episode. [§3.4][s34]
2. **A clock picks the active keypose.** Progress is the step count divided by the average length of the demonstrations of the task, capped at 1. The active keypose is the first one whose time has not yet passed. The released values for this task are an average length of 154 steps and times of 0.30, 0.47, 0.73 and 1.00, so the target changes to k1 at about step 46, to k2 at about step 72 and to k3 at about step 112 (my calculation). [Eq. 9][s34] · [Released episode length][code-length]
3. **The VLA produces the motion in between.** At each query it receives the latest images, the robot state, the instruction and the active keypose, and returns 30 actions. The released RoboTwin evaluator executes the first 20 and then queries the VLA again, so a change of keypose takes effect at the next query. [Eq. 10][s34] · [Evaluator loop][code-eval]
4. **The episode ends** when the simulator reports success or the step limit is reached.

Nothing in this loop checks whether a keypose was reached. Suppose the stapler slips out of the gripper at step 60 (a hypothetical case, not one from the paper). The VLA sees the slip in its next images, but at step 72 the keypose in the prompt still moves on to the pad pose k2, and the grasp poses are not given again. A wrongly predicted keypose is not corrected either, because the point cloud is read only once. This is why the authors call the guidance semi-open-loop. The paper and the released code differ in one detail: the paper keeps the last keypose active after the final time has passed, while the released inference code passes no keypose once the last scheduled step is over. [Limitations, §5][s5] · [Keypose selection in the released code][code-schedule]

## Evidence

Two environments are tested. RoboTwin 2.0 is a simulated benchmark of 50 tasks for a two-arm robot. The authors pick 40 tasks at random to train the VLAs and hold out 10. Each held-out task comes with one demonstration and is evaluated over 100 rollouts in each of two settings: Easy, with no change of lighting, background or table height, and Hard, with strong variation in all three and clutter on the table. On a real UR5, three tasks have 50 demonstrations each and three have one. The numbers below are success rates, written Easy / Hard for simulation. [§4.1][s41] · [§4.2][s42]

| Setting and trials | What is compared | Result |
| --- | --- | --- |
| RoboTwin 2.0 simulation · 10 held-out tasks · 100 rollouts per task, Easy / Hard | π0.5 adapted for 1,000 steps on the one demonstration with LoRA (467M trainable parameters), FTM (4K) or FLA (4.7M), against EquiKey with the VLA frozen | LoRA 50.6% / 43.3%, FTM 43.2% / 40.7%, FLA 36.6% / 41.8%, **EquiKey 77.1% / 76.9%**. The margin over LoRA is 26.5 / 33.6 points. [Table 1][table1] · [Table 5][table5] |
| Same tasks and rollouts | π0, π0.5 and X-VLA, each trained on the 40 tasks plus one demonstration of every held-out task | 27.1% / 24.4%, 34.6% / 32.3% and 30.3% / 29.2%. [Table 1][table1] · [Table 6][table67] |
| Same tasks and rollouts · predictor | Equivariant layers replaced by Point Transformer blocks, with the same demonstration, labels, augmentation, frozen VLA and clock | **42.1% / 40.8%**. Mean keypose error grows from 1.48 / 2.21 cm and 3.31° / 4.64° to 8.7 / 11.6 cm and 28.3° / 34.1°. [Table 3][table3] · [Appendix E.1][appE1] |
| Same tasks and rollouts · keypose source | Keyposes taken from annotated expert demonstrations in place of predictions (the Oracle row of the paper) | 85.7% / 84.1%. [Table 3][table3] |
| Same tasks and rollouts · interface | Keypose fed through the action expert only, through both paths, or through the prompt without dropout in training | 59.7% / 61.4%, 73.8% / 75.4% and 72.7% / 71.1%. [Table 3][table3] · [Table 8][table8] |
| Same tasks and rollouts · execution | Keyposes switched when the acting arm is within 2 cm of the target instead of by the clock, or keyposes interpolated with no VLA | 61.3% / 59.0% and 55.6% / 53.5%. [Table 3][table3] · [Table 9][table9] |
| Move Stapler Pad alone · 100 rollouts, Easy / Hard | The same variants on the task traced above | EquiKey 62% / 57%, LoRA 12% / 6%, π0.5 5% / 3%, Oracle 98% / 93%, Point Transformer 21% / 14%, 2 cm rule 54% / 52%, interpolation 19% / 0%. [Table 5][table5] · [Table 6][table67] · [Table 8][table8] · [Table 9][table9] |
| Real UR5 · three tasks with one demonstration each · 20 rollouts per task | π0, π0.5, X-VLA, FLA, FTM and LoRA against EquiKey | 10.0%, 11.7%, 3.3%, 15.0%, 15.0%, 18.3% and **73.3%**. That is 11/60 for LoRA and 44/60 for EquiKey (my calculation). [Table 2][table2] · [Table 10][table10] |
| Real UR5 · three tasks with 50 demonstrations each · 10 rollouts per task inside the demonstrated area and 10 outside | The same seven methods | Inside: π0.5 and LoRA 93.3%, EquiKey 90.0%. Outside: FTM and LoRA 13.3%, **EquiKey 66.7%**. [Table 2][table2] |

The first row gives every one-shot method the same demonstration, but it still compares whole systems. EquiKey-VLA was fine-tuned on the 40 training tasks with keyposes in its prompt, the predictor reads a depth image that the baselines do not use, and its labels come from Qwen3.5-VL and SAM3. The paper also does not say whether the π0.5 checkpoint that the adapters start from had first been trained on the 40 tasks. FTM changes only 4K parameters and still reaches 43.2%, which suggests that it had (my reading). On Click Bell and Shake Bottle Horizontally all three adapters already score 91% or higher, so the margin comes from the other 8 tasks. [Baselines, Appendix E][appE] · [Table 5][table5]

The predictor row is the cleanest test of the central idea, because nothing but the layers inside the predictor differs. Changing only the layers moved the mean keypose error from 1.48 cm to 8.7 cm in Easy scenes and the success rate from 77.1% to 42.1%. That is 7.5 points above the π0.5 trained without keyposes, and 8.5 points in Hard scenes (my calculation). A keypose that is 9–12 cm and about 30° off helps little. [Appendix E.1][appE1]

{% assign errors = page.figures[3] %}{% include paper-figure.html figure=errors lang="en" %}

The Oracle row divides the remaining failures. With keyposes read from annotated expert demonstrations, success is 85.7% / 84.1%. Prediction error therefore costs 8.6 / 7.2 points on average (my calculation), and about 15% of rollouts fail even with keyposes taken from an expert. The split differs by task. On Move Stapler Pad the Oracle reaches 98% / 93% against 62% / 57%, so nearly all of the remaining failures there trace back to the predicted keyposes. On Place Cans Plasticbox the Oracle scores 44% / 41%, below the 61% / 95% obtained with predicted keyposes. The authors describe the Oracle as a reference rather than a strict upper bound, and on this task it is not one. [§4.3][s43] · [Table 8][table8]

The execution row shows what the clock and the VLA each contribute. Switching on the 2 cm rule instead of time costs 15.8 / 17.9 points (my calculation), and the paper does not analyse why. Interpolating straight through the keyposes without the VLA scores 19% / 0% on Move Stapler Pad, yet comes close to the full system on Pick Dual Bottles (87% / 91% against 86% / 97%). The clock itself leaves little slack. Shifting each keypose time at random by at most ±0.015 of the episode lowers the average to 70.7% / 70.3%. That shift is about 2 of the 154 steps of Move Stapler Pad (my calculation). The authors read the result as robust. The choice of demonstration matters less: across three demonstrations on each of three tasks, the standard deviation of success was 0.58 to 2.08 points. [Table 9][table9] · [Table 11][table11] · [Table 12][table12]

{% assign rig = page.figures[4] %}{% include paper-figure.html figure=rig lang="en" %}

The real robot is a 6-DoF UR5 with a parallel-jaw gripper and two RealSense L515 cameras, one fixed and one on the wrist. Demonstrations were teleoperated with a SpaceMouse. At test time the policy sends Cartesian end-effector position targets at 15 Hz in chunks of 30, and the point cloud from the fixed camera is moved into the robot base frame by hand-eye calibration. Inside the demonstrated area EquiKey does not help: 90.0% against 93.3% for π0.5 and LoRA. The gain appears when objects are placed outside that area (66.7% against 13.3%) and on the three one-demonstration tasks (73.3% against 18.3%). Each cell rests on 10 or 20 rollouts per task, and the paper gives no intervals. It also does not say what data trained the EquiKey-VLA used on the UR5, or how the predictors of the three 50-demonstration tasks were trained. [Appendix F][appF] · [Table 10][table10]

## Further Analysis

The single demonstration is asked to teach very little: where the gripper should be relative to one object at a handful of moments. EquiKey puts that into a network of 1.21–2.13M parameters whose layers already encode how a pose moves with an object, and reuses a policy trained on other tasks for everything else.

The released files add detail that the paper leaves out. In randomized scenes the paper runs SAM3 once before prediction. In the released code the SAM3 mask then takes the place of the learned score values, and each task has separate clean and randomized predictors, the latter with text prompts such as blue stapler and blue rectangular pad. If the Hard results were produced this way, the 76.9% measures the pose model on top of SAM3 localization (my reading). The randomized file for Move Stapler Pad also sets yaw angles that pick among symmetric candidates of the two pad keyposes, a step the paper does not describe. The release has no script that trains a predictor from a demonstration (checked 2026-12-25). [SAM3 in randomized scenes, Appendix E][appE] · [Score replacement in the code][code-sam3] · [Randomized deployment file][hf-rand] · [Candidate selection by yaw][code-orbit] · [Repository][repo]

The clock assumes that a new episode unfolds at the demonstrated pace, and no test moves an object or delays the robot in the middle of an episode. [DIG faces the same question with one human video and learns which moment of the video matches the progress of the robot, rather than reading it off the frame count](/paper/p/2612.39232/).

**Limitation (authors).** Keyposes are predicted once from the initial observation, which makes the high-level guidance semi-open-loop and unable to adapt to substantial scene changes. Sparse keyposes may not suffice for highly dynamic, deformable or contact-rich tasks. The VLA itself is not SE(3)-equivariant, and the evaluation is limited in scale. [§5][s5]

**Limitation (my reading).** Because the main table compares whole systems, the 26.5-point margin over LoRA cannot be assigned to equivariance alone, and the predictor ablation is the only evidence for that part. The row labelled w/o Keypose repeats the π0.5 baseline task by task, so the paper does not show how the EquiKey-VLA weights behave with the keypose field left empty, nor how they perform on their own 40 training tasks. [Table 8][table8] · [Table 7][table67]

**Proposed check.** Rerun Move Stapler Pad with the released checkpoints while moving the pad after the stapler has been lifted. Compare the one-time prediction with a variant that runs EquiKey again on a fresh RGB-D frame at each keypose switch, under the same seeds and 100 rollouts. The gap would show how much of the semi-open-loop limit comes from stale keyposes, and whether the predictor still finds the pad when the arm hides part of the scene.

### Related Papers

- [How CTP conditions a frozen policy on one demonstration of fingertip contact, and how π₀.₅ fine-tuned on that single reference compares](/paper/p/2610.18848/)
- [How FAKP encodes approach and transfer as vectors between tracked keypoints, so the plan stays the same when the whole arrangement slides](/paper/p/2612.30865/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 여러 task로 학습한 VLA는 새 task의 물체를 알아보고도 그리퍼를 엉뚱한 자리에 가져갈 수 있다. Demonstration 한 편으로 fine-tuning하면 모델은 물체가 놓인 배치를 하나만 보게 된다.
- **기여.** EquiKey는 그 demonstration 한 편으로 parameter 1.21–2.13M개의 predictor를 학습한다. Predictor는 장면 속 물체에 묶인 그리퍼 pose 몇 개를 순서대로 내놓는다. 이런 pose를 읽도록 미리 학습해 둔 VLA가 weight를 freeze한 채 그 pose를 실행한다.
- **Novelty.** Predictor를 SE(3)-equivariant layer로 구성했다. 물체를 옮기거나 돌리면 예측한 pose도 똑같이 옮겨지고 돌아간다. 그래서 demonstration에 없던 배치에도 demonstration 한 편이 통한다.
- **검증.** 학습에서 제외한 RoboTwin 2.0 10개 task에서 success rate는 clean 장면 77.1%, randomized 장면 76.9%였다. 같은 demonstration으로 π0.5에 LoRA를 학습한 baseline은 50.6%와 43.3%였다(task와 설정마다 rollout 100회). Equivariant layer를 Point Transformer block으로 바꾸면 42.1%와 40.8%로 내려갔다.
- **한계.** Keypose는 첫 frame에서 한 번만 예측하고 정해진 시간표에 따라 VLA에 넘긴다. 장면이 바뀌거나 로봇이 늦어져도 다시 예측하지 않는다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

RoboTwin 2.0의 Move Stapler Pad를 예로 들자. VLA가 학습 때 보지 못한 10개 task 중 하나다. 로봇은 stapler를 집어 pad 위에 올려놓아야 하고, 그 방법을 보여주는 demonstration은 한 편뿐이다. 이 한 편에서 알아내야 할 것은 두 가지다. 집을 때 그리퍼가 stapler를 기준으로 어디에 있어야 하는지, 놓을 때 pad를 기준으로 어디에 있어야 하는지다. Stapler와 pad가 탁자의 다른 자리에 놓여도 두 답이 그대로 통해야 한다. EquiKey는 이 답을 keypose predictor라는 작은 network에 담고, 그 pose 사이를 잇는 움직임은 팔을 움직이는 법을 이미 익힌 policy인 EquiKey-VLA에 맡긴다. [전체 구조, §3][s3]

| 구성요소 | 학습 자료 | 실행 시점 |
| --- | --- | --- |
| Qwen3.5-VL-27B와 SAM3 | 없음. 공개된 모델을 그대로 쓴다. | 사전에 demonstration에 label을 달 때. Randomized 장면에서는 SAM3를 episode마다 한 번 더 실행한다. |
| EquiKey score model과 pose model | 새 task의 demonstration 한 편 | Episode의 첫 RGB-D frame에서 한 번 |
| EquiKey-VLA | 다른 40개 task. π0.5에서 출발하고 학습 뒤 freeze한다. | Episode 동안 호출될 때마다 |

### Demonstration 한 편이 keypose 네 개가 되는 과정

Qwen3.5-VL-27B가 demonstration 영상을 보고 움직임의 성격이 바뀌는 순간을 고른다. 물체를 잡는 순간이나 놓는 순간 같은 지점이다. 순간마다 0과 1 사이의 시각, 움직이는 팔(왼팔, 오른팔, 양팔), 관련된 물체의 이름을 적는다. 순간은 두 개 이상이어야 하고 task 완료 상태가 반드시 포함된다. 각 시각에 기록된 그리퍼의 pose가 keypose가 된다. Keypose는 위치와 방향을 모두 담은 SE(3) pose다. 영상 30편을 사람이 단 label과 비교했을 때 순간의 F1은 92.6%였고, 팔 label과 물체 label의 정확도는 95.7%와 92.8%였다. [§3.1][s31] · [Prompt, Appendix A][appA] · [Label 정확도, Appendix G][appG]

같은 물체를 가리키는 연속된 keypose는 하나의 stage가 된다. Move Stapler Pad에는 stage가 둘 있다. k0와 k1은 stapler에 묶인 keypose로 집는 자세를 나타낸다. k2와 k3는 pad에 묶인 keypose로 놓는 자세를 나타낸다. 이 task의 공개 설정에서 네 시각은 episode의 0.30, 0.47, 0.73, 1.00이다. [Fig. 9][fig9] · [공개된 시각 설정][code-timestamps]

{% assign stages = page.figures[1] %}{% include paper-figure.html figure=stages lang="ko" %}

### Predictor가 배우는 것, 그리고 demonstration 한 편으로 충분한 이유

Predictor는 두 단계로 동작하고, 두 단계 모두 출력이 물체를 따라 움직이도록 만들었다. [§3.2][s32]

**Score model은 물체를 찾는다.** 첫 RGB-D frame을 색 있는 point cloud로 바꾼 뒤 1 cm 간격의 voxel로 줄이고 6 cm 반경 안의 점들을 graph로 잇는다. Attention block 네 개로 된 SE(3)-Transformer가 stage마다 점별 scalar 하나를 낸다. Network가 equivariant이고 scalar에는 방향이 없으므로, cloud 전체를 옮기거나 돌려도 각 점의 score는 그대로다. 학습 target은 그 stage 물체의 soft mask로, SAM3가 물체 이름을 받아 첫 영상에서 분할한 것이다. 학습은 5,000 epoch 진행한다. 실행할 때는 score가 높은 점들의 가중 평균이 그 stage의 중심 c가 된다. [§3.1, Eq. 4][s31] · [Appendix B.1][appB1]

**Pose model은 물체의 형상을 읽는다.** c 주변의 점 512개를 받아 c를 빼고 0.12 m로 나눈다. 색은 쓰지 않는다. 모든 feature channel이 3차원 vector(vector neuron)여서 입력을 돌리면 feature도 같이 돈다. 각 점을 가장 가까운 점 8개와 잇고 vector channel 128개로 encoding한 뒤 region 32개로 모은다. Region들은 attention block 세 개를 거치며 정보를 주고받는다. Attention weight는 회전해도 변하지 않는 길이와 내적으로 계산하고, 주고받는 message는 vector로 남는다. Head는 keypose마다 c에서의 offset 하나와 vector 두 개를 낸다. Offset이 위치를 정하고, 두 vector를 직교화해 회전을 만든다. [Appendix B.2][appB2]

Loss는 예측한 keypose와 demonstration의 keypose를 위치, 회전, c 기준 offset에서 비교하고, 같은 stage의 연속된 keypose 사이의 상대 변환을 맞추는 항을 더한다. Pose model은 score model을 freeze한 채 10,000 epoch 학습한다. 학습 자료는 한 장면을 augmentation한 것이다. 수직축 둘레의 무작위 회전, crop 중심 흔들기, 점 제거, 부분 가림, 국소 영역 제거, 좌표 noise를 쓴다. 두 단계를 합쳐 RTX 4070 한 장에서 task당 1.3–1.6시간이 걸린다. [Appendix B.3][appB3]

이 구조 덕분에 demonstration 한 편으로 넓은 범위를 다룰 수 있다. Demonstration은 stapler의 형상을 기준으로 집는 자세를 정해 준다. 새 장면에서 stapler의 점들이 예를 들어 40° 돌아간 채 들어오면(설명을 위한 숫자다) 모든 vector feature가 40° 돌고 예측한 집는 자세도 같이 돈다. 위치가 옮겨진 만큼은 c가 반영한다. Appendix C는 이미 복원한 point cloud에 강체 변환을 적용하는 경우에 대해 이 성질을 증명한다. Voxel화, 이웃 탐색, sampling이 변환 전후에 서로 대응하는 점을 고른다는 가정이 붙는다. 저자들은 실제로 시점이 바뀌면 보이는 면이 달라지므로 카메라 자료에서는 이 보장이 근사적이라고 밝힌다. [Appendix C][appC]

{% assign predictor = page.figures[2] %}{% include paper-figure.html figure=predictor lang="ko" %}

### Freeze한 VLA는 keypose를 어떻게 읽는가

EquiKey-VLA는 π0.5에서 출발한다. State, action, keypose는 같은 20차원 형식을 쓴다. 팔마다 절대 end-effector 위치(숫자 3개), 6D 회전 표현(6개), gripper 값(1개)이 들어간다. Policy에 보여주는 keypose는 현재 state에서 움직이는 팔의 pose만 예측값으로 바꾼 것이다. 다른 팔과 두 gripper 값은 현재 관측에서 그대로 가져온다. 따라서 keypose는 움직이는 팔이 갈 곳만 알려주고, gripper를 여닫는 판단은 policy에 남긴다. [§3.3][s33]

Keypose는 text prompt로 들어간다. π0.5는 원래 224 × 224 영상 세 장과 함께 robot state를 이산화한 숫자로 prompt에서 읽는다. EquiKey-VLA는 여기에 항목 하나를 더해 `Task: …, State: …, Keypose: …; Action:` 형태로 만든다. 각 차원은 1%와 99% quantile로 정규화한 뒤 256개 bin 중 하나로 적는다. 그다음은 π0.5와 같아서, action expert가 flow matching으로 30 step짜리 action chunk를 만든다. [Appendix D][appD]

Policy가 새 항목을 쓰게 하려고 저자들은 π0.5 전체(VLM backbone과 action expert)를 RoboTwin 2.0의 40개 task로 40,001 step fine-tuning했다. 공개된 학습 코드에서 각 학습 step에 붙는 keypose는 같은 demonstration에서 그다음에 오는 keypose다. 학습 sample의 10%에서는 keypose 항목을 빼고, 이와 독립적으로 10%에서는 영상과 instruction을 비운다. 제외한 10개 task의 demonstration은 쓰지 않으며, 학습이 끝나면 VLA를 freeze한다. [VLA 사전학습 세부, Appendix E][appE] · [학습 코드의 keypose 선택][code-train-kf]

이 방식은 keypose를 읽는 법을 policy에 미리 학습시켜야 한다. [InteractVLA는 반대의 길을 택해, flow 기반 VLA를 그대로 두고 inference 때 gradient로 action chunk를 목표 pose 쪽으로 끌어당긴다](/paper/p/2611.22584/).

### Move Stapler Pad의 한 episode

1. **Step 0에 한 번만 예측한다.** 첫 RGB-D frame을 point cloud로 바꾼다. Score model이 stage 0에서는 stapler 위에, stage 1에서는 pad 위에 중심을 잡는다. Pose model은 stapler crop에서 k0와 k1을, pad crop에서 k2와 k3를 낸다. 이 episode에서 EquiKey는 다시 실행되지 않는다. [§3.4][s34]
2. **시간표가 현재 keypose를 고른다.** 진행도는 현재 step 수를 그 task demonstration의 평균 길이로 나눈 값이고 1을 넘지 않는다. 시각이 아직 지나지 않은 keypose 가운데 첫 번째가 현재 keypose다. 이 task의 공개 설정값은 평균 길이 154 step, 시각 0.30, 0.47, 0.73, 1.00이다. 따라서 목표는 약 46 step에서 k1으로, 약 72 step에서 k2로, 약 112 step에서 k3로 바뀐다(필자의 계산). [Eq. 9][s34] · [공개된 평균 길이][code-length]
3. **VLA가 그 사이의 움직임을 만든다.** VLA는 호출될 때마다 최신 영상, robot state, instruction, 현재 keypose를 받아 action 30개를 낸다. 공개된 RoboTwin 평가 코드는 앞의 20개를 실행한 뒤 VLA를 다시 호출한다. 그래서 keypose가 바뀌면 다음 호출부터 반영된다. [Eq. 10][s34] · [평가 loop][code-eval]
4. **Episode는** simulator가 성공을 판정하거나 step 한도에 이르면 끝난다.

이 loop에는 keypose에 도달했는지 확인하는 단계가 없다. 예를 들어 60 step에서 stapler가 그리퍼에서 빠졌다고 하자(논문에 나온 사례가 아니라 설명을 위한 가정이다). VLA는 다음 영상에서 이를 보지만, 72 step이 되면 prompt의 keypose는 그대로 pad 쪽 k2로 넘어가고 집는 자세는 다시 주어지지 않는다. Point cloud를 한 번만 읽으므로 잘못 예측한 keypose도 고쳐지지 않는다. 저자들이 이 방식을 semi-open-loop라고 부르는 이유다. 논문과 공개 코드가 다른 점도 하나 있다. 논문은 마지막 시각이 지난 뒤에도 마지막 keypose를 유지한다고 쓰지만, 공개된 inference 코드는 마지막 예정 step이 지나면 keypose를 넘기지 않는다. [한계, §5][s5] · [공개 코드의 keypose 선택][code-schedule]

## 검증 결과

실험 환경은 둘이다. RoboTwin 2.0은 양팔 로봇이 수행하는 50개 task의 simulation benchmark다. 저자들은 40개 task를 무작위로 골라 VLA 학습에 쓰고 10개를 제외했다. 제외한 task마다 demonstration 한 편을 주고 두 설정에서 각각 rollout 100회로 평가했다. Easy 설정은 조명, 배경, 탁자 높이를 바꾸지 않고, Hard 설정은 세 가지를 크게 바꾸고 탁자에 다른 물체를 늘어놓는다. 실물 UR5 실험에서는 세 task에 demonstration을 50편씩, 나머지 세 task에 한 편씩 썼다. 아래 수치는 success rate이고 simulation은 Easy / Hard 순으로 적는다. [§4.1][s41] · [§4.2][s42]

| 환경과 시행 수 | 비교 대상 | 결과 |
| --- | --- | --- |
| RoboTwin 2.0 simulation · 제외한 10개 task · task당 rollout 100회, Easy / Hard | Demonstration 한 편으로 π0.5를 1,000 step 적응시킨 LoRA(학습 parameter 467M), FTM(4K), FLA(4.7M)와 VLA를 freeze한 EquiKey | LoRA 50.6% / 43.3%, FTM 43.2% / 40.7%, FLA 36.6% / 41.8%, **EquiKey 77.1% / 76.9%**. LoRA와의 차이는 26.5 / 33.6 point다. [Table 1][table1] · [Table 5][table5] |
| 같은 task와 rollout | 40개 task에 제외한 task의 demonstration을 한 편씩 더해 학습한 π0, π0.5, X-VLA | 27.1% / 24.4%, 34.6% / 32.3%, 30.3% / 29.2%. [Table 1][table1] · [Table 6][table67] |
| 같은 task와 rollout · predictor | Equivariant layer를 Point Transformer block으로 교체. Demonstration, label, augmentation, freeze한 VLA, 시간표는 그대로 | **42.1% / 40.8%**. 평균 keypose 오차는 1.48 / 2.21 cm와 3.31° / 4.64°에서 8.7 / 11.6 cm와 28.3° / 34.1°로 커진다. [Table 3][table3] · [Appendix E.1][appE1] |
| 같은 task와 rollout · keypose의 출처 | 예측 대신 label을 단 expert demonstration에서 가져온 keypose(논문의 Oracle 행) | 85.7% / 84.1%. [Table 3][table3] |
| 같은 task와 rollout · 입력 경로 | Keypose를 action expert로만 넣은 경우, 두 경로로 함께 넣은 경우, prompt로 넣되 학습 때 dropout을 뺀 경우 | 59.7% / 61.4%, 73.8% / 75.4%, 72.7% / 71.1%. [Table 3][table3] · [Table 8][table8] |
| 같은 task와 rollout · 실행 방식 | 시간표 대신 움직이는 팔이 목표 2 cm 안에 들어오면 keypose를 넘기는 경우, VLA 없이 keypose 사이를 보간해 실행하는 경우 | 61.3% / 59.0%, 55.6% / 53.5%. [Table 3][table3] · [Table 9][table9] |
| Move Stapler Pad만 · rollout 100회, Easy / Hard | 위에서 따라간 task의 같은 조건들 | EquiKey 62% / 57%, LoRA 12% / 6%, π0.5 5% / 3%, Oracle 98% / 93%, Point Transformer 21% / 14%, 2 cm 규칙 54% / 52%, 보간 19% / 0%. [Table 5][table5] · [Table 6][table67] · [Table 8][table8] · [Table 9][table9] |
| 실물 UR5 · demonstration이 한 편인 세 task · task당 rollout 20회 | π0, π0.5, X-VLA, FLA, FTM, LoRA와 EquiKey | 10.0%, 11.7%, 3.3%, 15.0%, 15.0%, 18.3%, **73.3%**. LoRA는 11/60, EquiKey는 44/60이다(필자의 계산). [Table 2][table2] · [Table 10][table10] |
| 실물 UR5 · demonstration이 50편인 세 task · demonstration 영역 안에서 task당 rollout 10회, 밖에서 10회 | 같은 일곱 방법 | 안: π0.5와 LoRA 93.3%, EquiKey 90.0%. 밖: FTM과 LoRA 13.3%, **EquiKey 66.7%**. [Table 2][table2] |

첫 행은 모든 one-shot 방법에 같은 demonstration을 주지만, 여전히 시스템 전체끼리의 비교다. EquiKey-VLA는 prompt에 keypose를 넣은 채 40개 task로 fine-tuning했고, predictor는 baseline이 쓰지 않는 depth 영상을 읽으며, 그 label은 Qwen3.5-VL과 SAM3가 만든다. 논문은 adapter들이 출발하는 π0.5 checkpoint를 먼저 40개 task로 학습했는지도 밝히지 않는다. FTM은 parameter 4K개만 바꾸는데도 43.2%에 이르므로 먼저 학습한 checkpoint였을 가능성이 높다(필자의 판단). Click Bell과 Shake Bottle Horizontally에서는 세 adapter 모두 이미 91% 이상이어서, 차이는 나머지 8개 task에서 나온다. [Baseline, Appendix E][appE] · [Table 5][table5]

Predictor 행이 핵심 아이디어를 가장 깨끗하게 시험한다. Predictor 안의 layer 말고는 달라진 것이 없기 때문이다. 층만 바꾸자 Easy 장면의 평균 keypose 오차가 1.48 cm에서 8.7 cm로 커졌고 success rate는 77.1%에서 42.1%로 내려갔다. Keypose 없이 학습한 π0.5보다 7.5 point 높은 값이고, Hard 장면에서는 8.5 point 높다(필자의 계산). 9–12 cm, 약 30° 어긋난 keypose는 거의 도움이 되지 않는다. [Appendix E.1][appE1]

{% assign errors = page.figures[3] %}{% include paper-figure.html figure=errors lang="ko" %}

Oracle 행은 남은 실패를 둘로 나눈다. Label을 단 expert demonstration에서 keypose를 가져오면 success rate는 85.7% / 84.1%다. 따라서 예측 오차로 잃는 몫은 평균 8.6 / 7.2 point이고(필자의 계산), expert에게서 가져온 keypose를 써도 rollout의 약 15%는 실패한다. 이 비율은 task마다 다르다. Move Stapler Pad에서 Oracle은 98% / 93%, 예측 keypose는 62% / 57%여서, 이 task에서 남은 실패는 거의 모두 예측한 keypose에서 나온다. Place Cans Plasticbox에서는 Oracle이 44% / 41%로, 예측 keypose의 61% / 95%보다 낮다. 저자들은 Oracle을 엄밀한 상한이 아니라 참고값이라고 설명하는데, 이 task에서는 실제로 상한이 아니다. [§4.3][s43] · [Table 8][table8]

실행 방식 행은 시간표와 VLA가 각각 무엇을 더하는지 보여준다. 시간 대신 2 cm 규칙으로 keypose를 넘기면 15.8 / 17.9 point가 내려가는데(필자의 계산), 논문은 그 이유를 분석하지 않는다. VLA 없이 keypose 사이를 곧장 보간하면 Move Stapler Pad에서는 19% / 0%지만, Pick Dual Bottles에서는 87% / 91%로 전체 시스템의 86% / 97%에 가깝다. 시간표에는 여유가 거의 없다. 각 keypose의 시각을 episode의 ±0.015 이내에서 무작위로 옮기면 평균이 70.7% / 70.3%로 내려간다. 이 폭은 Move Stapler Pad의 154 step 가운데 약 2 step이다(필자의 계산). 저자들은 이 결과를 robust하다고 해석한다. 어떤 demonstration을 고르느냐의 영향은 그보다 작다. 세 task에서 demonstration을 세 편씩 바꿔 학습했을 때 success rate의 표준편차는 0.58–2.08 point였다. [Table 9][table9] · [Table 11][table11] · [Table 12][table12]

{% assign rig = page.figures[4] %}{% include paper-figure.html figure=rig lang="ko" %}

실물 로봇은 평행 그리퍼를 단 6자유도 UR5이고 RealSense L515 카메라 두 대를 쓴다. 한 대는 고정되어 있고 한 대는 손목에 달려 있다. Demonstration은 SpaceMouse로 원격 조종해 모았다. 실행할 때 policy는 Cartesian end-effector 위치 목표를 15 Hz로, 30개짜리 chunk 단위로 보낸다. 고정 카메라에서 만든 point cloud는 hand-eye calibration으로 robot base frame으로 옮긴다. Demonstration 영역 안에서는 EquiKey의 이득이 없다. EquiKey가 90.0%, π0.5와 LoRA가 93.3%다. 이득은 물체를 그 영역 밖에 둘 때(66.7% 대 13.3%)와 demonstration이 한 편인 세 task(73.3% 대 18.3%)에서 나타난다. 각 칸의 근거는 task당 rollout 10회 또는 20회이고 논문은 신뢰구간을 주지 않는다. UR5에 쓴 EquiKey-VLA를 어떤 자료로 학습했는지, demonstration이 50편인 세 task의 predictor를 어떻게 학습했는지도 밝히지 않는다. [Appendix F][appF] · [Table 10][table10]

## 추가 분석

Demonstration 한 편이 가르쳐야 하는 것은 아주 적다. 몇몇 순간에 그리퍼가 한 물체를 기준으로 어디에 있어야 하는지뿐이다. EquiKey는 이를 parameter 1.21–2.13M개의 network에 담는데, 이 network의 layer에는 pose가 물체를 따라 움직인다는 구조가 이미 들어 있다. 나머지는 다른 task로 학습한 policy를 그대로 쓴다.

공개된 파일에는 논문에 없는 세부가 있다. Randomized 장면에서 논문은 예측 전에 SAM3를 한 번 실행한다. 공개 코드에서는 이때 SAM3 mask가 학습한 score 값을 대신한다. Predictor도 task마다 clean용과 randomized용이 따로 있고, randomized용에는 blue stapler, blue rectangular pad 같은 text prompt가 붙어 있다. Hard 결과를 이 방식으로 얻었다면 76.9%는 SAM3가 물체 위치를 잡아 준 상태에서 pose model을 잰 값이다(필자의 판단). Move Stapler Pad의 randomized용 파일에는 pad 쪽 keypose 두 개의 대칭 후보 가운데 하나를 고르는 yaw 각도도 적혀 있는데, 논문에는 이 단계에 대한 설명이 없다. Demonstration에서 predictor를 학습하는 script는 공개 자료에 없다(2026-12-25 확인). [Randomized 장면의 SAM3, Appendix E][appE] · [코드에서 score를 대체하는 부분][code-sam3] · [Randomized용 설정 파일][hf-rand] · [Yaw로 후보를 고르는 코드][code-orbit] · [저장소][repo]

시간표는 새 episode가 demonstration과 같은 속도로 진행된다고 가정한다. Episode 도중에 물체를 옮기거나 로봇을 늦추는 시험은 없다. [DIG는 사람 영상 한 편을 두고 같은 문제를 다루는데, frame 수로 정하는 대신 영상의 어느 순간이 로봇의 진행 상황에 해당하는지를 학습한다](/paper/p/2612.39232/).

**한계(저자).** Keypose를 첫 관측에서 한 번만 예측하므로 상위 guidance가 semi-open-loop이고, 장면이 크게 바뀌면 대응하지 못한다. 듬성듬성한 keypose만으로는 매우 동적인 task, 변형되는 물체, contact-rich task에 부족할 수 있다. VLA 자체는 SE(3)-equivariant가 아니고 평가 규모도 제한적이다. [§5][s5]

**한계(필자의 판단).** 주 결과표는 시스템 전체끼리의 비교이므로 LoRA와의 26.5 point 차이를 equivariance만의 효과로 볼 수는 없다. 그 부분의 근거는 predictor ablation 하나뿐이다. 논문의 w/o Keypose 행은 task별 수치가 π0.5 baseline과 같다. 그러므로 EquiKey-VLA의 weight에서 keypose 항목을 비우면 어떻게 되는지, 자신이 학습한 40개 task에서는 얼마나 성공하는지를 논문에서는 알 수 없다. [Table 8][table8] · [Table 7][table67]

**확인 제안.** 공개된 checkpoint로 Move Stapler Pad를 다시 실행하면서 stapler를 들어 올린 뒤에 pad를 옮긴다. 지금처럼 한 번만 예측하는 방식과, keypose가 바뀔 때마다 새 RGB-D frame으로 EquiKey를 다시 실행하는 방식을 같은 seed와 rollout 100회로 비교한다. 두 방식의 차이에서 semi-open-loop 한계 가운데 낡은 keypose가 차지하는 몫을 알 수 있다. 팔이 장면 일부를 가릴 때 predictor가 여전히 pad를 찾는지도 함께 드러난다.

### 관련 논문

- [CTP가 demonstration 한 편의 fingertip 접촉 기록으로 freeze한 policy를 조건화하는 방법과, 그 한 편으로 fine-tuning한 π₀.₅와의 비교](/paper/p/2610.18848/)
- [FAKP가 접근과 이동을 추적한 keypoint 사이의 vector로 표현해, 배치 전체가 옮겨져도 계획이 그대로 유지되게 하는 방법](/paper/p/2612.30865/)

[s3]: https://arxiv.org/html/2612.40587v1#S3
[s31]: https://arxiv.org/html/2612.40587v1#S3.SS1
[s32]: https://arxiv.org/html/2612.40587v1#S3.SS2
[s33]: https://arxiv.org/html/2612.40587v1#S3.SS3
[s34]: https://arxiv.org/html/2612.40587v1#S3.SS4
[s41]: https://arxiv.org/html/2612.40587v1#S4.SS1
[s42]: https://arxiv.org/html/2612.40587v1#S4.SS2
[s43]: https://arxiv.org/html/2612.40587v1#S4.SS3
[s5]: https://arxiv.org/html/2612.40587v1#S5
[appA]: https://arxiv.org/html/2612.40587v1#A1
[appB1]: https://arxiv.org/html/2612.40587v1#A2.SS1
[appB2]: https://arxiv.org/html/2612.40587v1#A2.SS2
[appB3]: https://arxiv.org/html/2612.40587v1#A2.SS3
[appC]: https://arxiv.org/html/2612.40587v1#A3
[appD]: https://arxiv.org/html/2612.40587v1#A4
[appE]: https://arxiv.org/html/2612.40587v1#A5
[appE1]: https://arxiv.org/html/2612.40587v1#A5.SS1
[appF]: https://arxiv.org/html/2612.40587v1#A6
[appG]: https://arxiv.org/html/2612.40587v1#A7
[fig9]: https://arxiv.org/html/2612.40587v1#A8.F9
[table1]: https://arxiv.org/html/2612.40587v1#S4.T1
[table2]: https://arxiv.org/html/2612.40587v1#S4.T2
[table3]: https://arxiv.org/html/2612.40587v1#S4.T3
[table5]: https://arxiv.org/html/2612.40587v1#A5.T5
[table67]: https://arxiv.org/html/2612.40587v1#A5.T7
[table8]: https://arxiv.org/html/2612.40587v1#A5.T8
[table9]: https://arxiv.org/html/2612.40587v1#A5.T9
[table10]: https://arxiv.org/html/2612.40587v1#A6.T10
[table11]: https://arxiv.org/html/2612.40587v1#A7.T11
[table12]: https://arxiv.org/html/2612.40587v1#A7.T12
[repo]: https://github.com/ycsh15151/EquiKey/tree/17f471e64694a05d3447ff217cb371a01b230385
[code-timestamps]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/config/dataset/robotwin/keypose_timestamps.json#L5
[code-length]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/config/dataset/robotwin/episode_mean_length.json#L5
[code-schedule]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/src/EquiKey/process/equikey_vla_infer.py#L340-L398
[code-eval]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/src/EquiKey/process/robotwin_evaluator.py#L473-L491
[code-train-kf]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/src/EquiKey/model/equikeyvla/processing_equikeyvla.py#L337-L360
[code-sam3]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/src/EquiKey/model/equikey/modeling_equikey.py#L540-L545
[code-orbit]: https://github.com/ycsh15151/EquiKey/blob/17f471e64694a05d3447ff217cb371a01b230385/src/EquiKey/model/equikey/pipeline_equikey.py#L184-L202
[hf-rand]: https://huggingface.co/ycsh15151/EquiKey/blob/362f9ef6564eda78d892c408a7555d47d1766648/randomized/move_stapler_pad/deploy.yaml
