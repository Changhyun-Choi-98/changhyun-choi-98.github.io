---
layout: paper-brief
nav_exclude: true
section: paper
title: "4DTac: Imagining Touch from Visual Geometry for Contact-Rich Manipulation"
description: "4DTac infers gripper contact from RGB and robot motion. On a UR5 without tactile sensors, flex-π plugged in a charger in 7 of 20 trials, up from 4."
paper_id: arxiv:2612.36281
permalink: /paper/p/2612.36281/
comment_id: paper-2612.36281
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: [Haoming Li, Yezhou Yang, Taha Shaheen, Xuechao Zhang, Tingyu Zhang, Heni Ben Amor, Yu Zhang, Xu Xie]
affiliations: [Arizona State University, Neural Motion Inc., Physical AI Stealth Startup]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.36281v1
aliases: [4DTac, flex-π + 4DTac, Code-as-Policies + 4DTac]
resource_links:
  - label: Project and videos
    url: https://haoming99.github.io/4DTac/
  - label: Code
    url: https://github.com/Haoming99/4DTac
  - label: Weights
    url: https://huggingface.co/Haoming99/4DTac
summary: "4DTac estimates where an object presses against each gripper pad from RGB and robot motion. With these maps and a tactile expert, flex-π went from 38 to 44 successes in 60 trials on a UR5 without tactile sensors, a difference that was not statistically significant."
summary_ko: "4DTac은 RGB 영상과 로봇의 움직임으로 물체가 양쪽 그리퍼 패드의 어디를 누르는지 추정한다. 촉각 센서가 없는 UR5에서 이 지도와 tactile expert를 추가하자 flex-π의 성공 횟수가 60회 중 38회에서 44회로 늘었지만 통계적으로 유의한 차이는 아니었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.3d-perception, contribution.method, contribution.model, artifact.policy, goal.success-improvement, goal.generalization, release.open-code, release.open-weights, release.training-code, release.evaluation-code, release.simulator-assets, release.demo-video]
featured_tags: [family.wam, signal.indentation-map, bench.univtac, transfer.sim-to-real, metric.real-robot-success-rate]
conditions:
  - label: "Stage 0 · virtual gel cameras on both pads, depth and synthetic shear from object meshes and poses"
    source: "§3.2, Eqs. 2–4, Fig. 2"
    tags: [methodrole.proposed-method, datasource.simulation-data, datasource.synthetic-data, collectionmethod.synthetic-generation, annotation.object-pose, annotation.pseudo-label, annotation.contact-label, dataunit.frame, morphology.two-finger, eef.parallel-gripper]
    sensors:
      - [modality.touch, site.finger-pad, granularity.per-finger, signal.indentation-map, signal.shear-map, origin.privileged, origin.derived, use.training-target, stage.training-only]
  - label: "UniVTAC · compare the geometric target against simulated GelSight on 12 episodes per task and calibrate the global shear scale"
    source: "§3.2, pp. 3–4"
    tags: [evalenv.simulation, bench.univtac, protocol.offline-evaluation, dataquality.calibration, dataquality.label-quality]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight, site.finger-pad, origin.simulated, use.reference-measurement, stage.offline-assessment]
  - label: "Stage 1 · a 1.9M renderer learns from geometric targets using fixed MoGe-3 and pad kinematics"
    source: "§3.3, Eqs. 5–6, Appendix A.1, Table 6"
    tags: [methodrole.proposed-method, role.state-estimator, mechanism.regression, backbone.mlp, fusion.concatenation, fusion.film, learning.supervised-learning, transfer.distillation, taskgen.state-estimation, objective.reconstruction, split.episode-split, modality.proprioception, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, stage.training-and-inference]
      - [modality.depth, origin.estimated, stage.training-and-inference]
      - [modality.touch, site.finger-pad, granularity.per-finger, signal.indentation-map, signal.shear-map, origin.derived, use.training-target, stage.training-only]
  - label: "Stage 2 · flex-π with the N0-TWAM tactile expert, joint prediction over nine frames and 32 actions"
    source: "§§3.1 and 3.4, Eqs. 1 and 7, Fig. 2, Appendix A.1"
    tags: [methodrole.proposed-method, family.wam, family.world-model, lineage.world-model, adapt.module-addition, adapt.input-extension, adapt.full-fine-tuning, trainstage.fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, mechanism.flow-matching, backbone.transformer, backbone.mixture-of-experts, objective.velocity-prediction, taskgen.video-prediction, taskgen.forecasting, inference.multi-step, execution.action-chunking, modality.language, repro.hyperparameters]
    sensors:
      - [modality.touch, site.finger-pad, granularity.per-finger, signal.indentation-map, signal.shear-map, origin.estimated, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Frozen DINOv3 features in the visual stream of flex-π"
    source: "§§3.1 and 3.4, Fig. 2"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder, adapt.frozen-backbone, modality.rgb]
  - label: "UniVTAC · flex-π + 4DTac across eight tasks, 82.8% mean over task rates, 786 valid trials"
    source: "Table 3, Appendix A.1.1, Tables 6–8"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, evalenv.simulation, bench.univtac, task.grasping, task.insertion, task.pick-and-place, taskgen.classification, execution.receding-horizon, execution.action-chunking, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds, statistics.paired-trials, statistics.significance-test, modality.proprioception, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input]
      - [modality.touch, site.finger-pad, granularity.per-finger, signal.indentation-map, signal.shear-map, origin.estimated, use.policy-input]
  - label: "UniVTAC · matched flex-π without the extra expert or maps, 78.8% mean over task rates, 780 valid trials"
    source: "§4.1, Table 3, Appendix A.1.1, Tables 7–8"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.univtac, ablation.without-touch, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.paired-trials]
  - label: "UniVTAC · simulated GelSight substituted for rendered touch with expert initialization held fixed, 80.6%"
    source: "§4.5, Tables 5 and 8"
    tags: [methodrole.ablation, family.wam, evalenv.simulation, bench.univtac, probe.controlled-ablation, ablation.with-touch, protocol.closed-loop-rollout, metric.success-rate, statistics.significance-test]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight, site.finger-pad, origin.simulated, use.policy-input]
  - label: "UniVTAC · current map withheld, future target withheld, shear removed or map routed through the video expert"
    source: "§4.5, Tables 5 and 8"
    tags: [methodrole.ablation, family.wam, evalenv.simulation, bench.univtac, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, statistics.significance-test]
  - label: "UniVTAC · frozen task programs supplied with ResNet-18 and ridge estimates, 97.4% mean"
    source: "Table 3, Appendix A.1.1, Tables 7 and 9"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, role.controller, action.policy-code, backbone.cnn, mechanism.regression, taskgen.state-estimation, modality.rgb, evalenv.simulation, bench.univtac, task.insertion, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials]
  - label: "UniVTAC · same programs with fixed contact defaults, 64.0% mean"
    source: "Tables 3 and 9"
    tags: [methodrole.baseline, system.code-as-policy, action.policy-code, ablation.without-touch, evalenv.simulation, bench.univtac, task.insertion, task.grasping, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials]
  - label: "LIBERO · virtual pads on Panda, 1,974 of 2,000 successes with flex-π + 4DTac"
    source: "§3.2, Table 1, Appendix A.1.2, Table 10"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, evalenv.simulation, sim.mujoco, bench.libero, armmodel.franka-panda, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.action-chunking, execution.receding-horizon, metric.success-rate]
    sensors:
      - [modality.touch, site.finger-pad, signal.indentation-map, signal.shear-map, origin.estimated, use.policy-input]
  - label: "LIBERO-Plus · flex-π + 4DTac under seven perturbations, 10,030 variants"
    source: "Table 2 and Appendix A.1.2"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, evalenv.simulation, exposure.zero-shot, robust.visual-shift, robust.object-perturbation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Phoenix-MWA · paired LIBERO-Plus comparison including the 2,496 contact-rich variants"
    source: "Appendix A.1.2, Tables 11–12"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.post-training, adapt.module-addition, adapt.input-extension, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, statistics.paired-trials, statistics.significance-test]
  - label: "Phoenix-MWA · separate post-training run evaluated on 8,000 LIBERO-Pro episodes"
    source: "Appendix A.1.3, Table 13"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, trainstage.post-training, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate, statistics.significance-test]
  - label: "UR5 CB3 digital twin · 2,500 successful scripted demonstrations with randomized layouts, 20 Hz"
    source: "Appendix A.2.1–A.2.3, Tables 14–17"
    tags: [methodrole.proposed-method, datasource.simulation-data, datasource.robot-demonstrations, sim.mujoco, collectionmethod.scripted-collection, resourcerole.fine-tuning-source, dataunit.trajectory, annotation.action-label, annotation.language-instruction, traincoverage.multi-task-training, armcount.single-arm, embodiment.fixed-base-arm, eefmodel.robotiq-2f-85, morphology.two-finger, task.insertion, task.pick-and-place, object.deformable-object, object.rigid-object, scenario.tabletop, modality.proprioception]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.data-collection]
  - label: "Real UR5 CB3 · flex-π + 4DTac on blocks, cups and charger, 44/60 using only color and robot state for contact"
    source: "Table 4, Appendix A.2.4, Table 18, Figs. 5 and 8–11"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, mechanism.flow-matching, transfer.sim-to-real, exposure.zero-shot, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, task.insertion, task.grasping, task.pick-and-place, object.deformable-object, object.rigid-object, action.cartesian-delta, action.gripper-command, control.position-control, execution.action-chunking, execution.receding-horizon, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, statistics.significance-test, metric.success-rate, metric.latency, metric.policy-frequency, modality.proprioception, modality.language, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.depth, origin.estimated, use.policy-input]
      - [modality.touch, site.finger-pad, granularity.per-finger, signal.indentation-map, signal.shear-map, origin.estimated, use.policy-input]
  - label: "Real UR5 CB3 · matched flex-π on blocks, cups and charger, 38/60"
    source: "§4.4, Table 4, Appendix A.2.4, Table 18"
    tags: [methodrole.baseline, family.wam, evalenv.real-robot, eefmodel.robotiq-2f-85, transfer.sim-to-real, exposure.zero-shot, task.insertion, task.pick-and-place, execution.asynchronous-inference, ablation.without-touch, ablation.data-matched, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
  - label: "Real UR5 CB3 · frozen Python controllers using estimated contact quantities and measured opening, 57/60"
    source: "Table 4, Appendix A.2.4, p. 18"
    tags: [methodrole.proposed-method, system.code-as-policy, agent.code-generation, role.controller, action.policy-code, evalenv.real-robot, eefmodel.robotiq-2f-85, task.insertion, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.controller-feedback]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.controller-feedback]
      - [modality.proprioception, origin.measured, use.controller-feedback]
  - label: "VTAM chip recordings · xArm6 with recorded GelSight Mini input"
    source: "§4.3, Fig. 3, Appendix A.1.4"
    tags: [methodrole.baseline, family.wam, evalenv.offline-replay, datasource.real-world-data, protocol.open-loop-prediction, ablation.frozen-policy, object.fragile-object, metric.pose-error]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, site.fingertip, signal.tactile-rgb, origin.measured, use.policy-input, stage.offline-assessment]
  - label: "VTAM chip recordings · gripper-driven synthetic imprint on one recorded empty-pad image"
    source: "§4.3, Fig. 3, Appendix A.1.4"
    tags: [methodrole.proposed-method, family.wam, evalenv.offline-replay, datasource.real-world-data, protocol.open-loop-prediction, ablation.frozen-policy, object.fragile-object, metric.pose-error]
    sensors:
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.derived, use.policy-input, stage.offline-assessment]
  - label: "VTAM chip recordings · repeat only the empty-pad image"
    source: "§4.3, Fig. 3"
    tags: [methodrole.ablation, family.wam, evalenv.offline-replay, protocol.open-loop-prediction, ablation.frozen-policy, object.fragile-object, metric.pose-error]
    sensors:
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.measured, use.policy-input, stage.offline-assessment]
figures:
  - image: /paper/p/2612.36281/images/fig2-stages.png
    alt:
      en: "A mesh supplies contact labels for a renderer. The trained renderer feeds a tactile expert alongside the video and action experts of flex-π."
      ko: "물체 mesh로 만든 접촉 지도로 renderer를 학습한 뒤 flex-π의 video·action expert와 함께 tactile expert를 학습하는 구조"
    caption:
      en: "Follow the pink path. The mesh supplies labels on the left. On the right the frozen renderer supplies both the current input and the future targets. The example frame comes from Pull-out Key."
      ko: "분홍색 경로를 따라가면 왼쪽에서는 mesh로 정답을 만들고 오른쪽에서는 고정한 renderer가 현재 입력과 미래의 예측 목표를 제공한다. 예시 영상은 Pull-out Key다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.36281v1#page=4
  - image: /paper/p/2612.36281/images/fig10-plug-canvas.webp
    alt:
      en: "Socket Plugging in the twin and on the UR5, with fixed and wrist camera views and two inferred contact maps at six points in the maneuver."
      ko: "충전기를 꽂는 여섯 시점의 고정 카메라·손목 카메라 영상과 양쪽 패드의 접촉 지도. 위는 digital twin, 아래는 실물 UR5다."
    caption:
      en: "Compare the two pad rows beneath each pair of camera views. Color shows estimated indentation and arrows show modeled shear. Both maps go black at release even though the charger remains in the outlet."
      ko: "각 카메라 영상 쌍 아래의 두 패드 지도를 보자. 색은 추정한 눌림 깊이, 화살표는 계산한 shear다. 충전기가 콘센트에 꽂혀 있어도 손을 놓으면 양쪽 지도가 검게 변한다."
    locator: "Fig. 10 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.36281v1#page=24
  - image: /paper/p/2612.36281/images/fig8-robot-trials.webp
    alt:
      en: "One successful flex-π + 4DTac trial and one failed flex-π trial for each of block stacking, cup stacking and socket plugging."
      ko: "블록 쌓기, 종이컵 포개기, 충전기 꽂기에서 각각 선정한 flex-π + 4DTac의 성공 사례와 flex-π의 실패 사례"
    caption:
      en: "Read the last two rows past the lift. Both grippers carry the charger. The dashed circle at 22.0 s marks a miss in the baseline run. Table 4 counts all trials."
      ko: "아래 두 줄에서 두 방법 모두 충전기를 들어 올린 뒤의 장면을 보자. 22.0초의 점선은 baseline에서 핀이 빗나간 위치다. 전체 시행 결과는 표 4에 있다."
    locator: "Fig. 8 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.36281v1#page=22
  - image: /paper/p/2612.36281/images/fig3-chip-replay.png
    alt:
      en: "Recorded and rendered chip impressions with open-loop errors for the gripper command, joints and tool position across 54 VTAM prediction steps."
      ko: "감자칩을 잡을 때의 실제·합성 촉각 영상과 VTAM이 54개 시점에 대해 예측한 그리퍼 명령, 관절, 도구 위치의 오차"
    caption:
      en: "Compare orange with green to isolate the added imprint. Blue uses the recorded GelSight sequence. The rightmost plot shows the remaining gap to blue in millimeters."
      ko: "주황색과 초록색의 차이는 접촉 자국을 그려 넣은 효과다. 파란색은 데이터에 기록된 실제 접촉을 사용한다. 오른쪽 그래프에서 두 조건의 위치 오차가 실제 촉각을 쓸 때보다 얼마나 큰지 mm 단위로 읽을 수 있다."
    locator: "Fig. 3 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.36281v1#page=8
---

## At a Glance

- **Problem.** The object hides the part of the gripper pressing against it. Even before occlusion, a pad spans only about 6.4 pixels in the UniVTAC head camera.
- **Contribution.** 4DTac estimates a contact map for each pad from camera images and robot kinematics. A policy can use those maps on a gripper with no tactile hardware.
- **Novelty.** Simulator geometry teaches a small renderer to draw the maps. A tactile expert in flex-π learns to predict how the rendered contact will change as the robot moves.
- **Evidence.** Mean success rose from **78.8% to 82.8%** on eight simulated UniVTAC tasks. On three physical UR5 tasks, flex-π succeeded in **38/60** trials and flex-π + 4DTac in **44/60**. [Tables 3–4](https://arxiv.org/pdf/2612.36281v1#page=7)
- **Limitation.** The real-robot difference was statistically inconclusive. Both shear channels come from the same indentation geometry, which leaves friction and the onset of slip unresolved.

{% assign stages = page.figures[0] %}
{% include paper-figure.html figure=stages lang="en" %}

## Mechanism

### What does a black map mean after the robot lets go?

A charger lies on its side. A UR5 must pick it up, turn the prongs downward, seat them in a power strip and let go. In the real trial below, both maps are black on approach at 7.4 s. A colored patch appears on each at 9.0 s, persists through transport at 15.6 s and is still there at insertion at 23.2 s. Both maps go black at 24.0 s. The patches track contact between the fingers and the charger. Whether the prongs made it into the outlet is a separate question. [Fig. 10](https://arxiv.org/pdf/2612.36281v1#page=24)

{% assign plug = page.figures[1] %}
{% include paper-figure.html figure=plug lang="en" %}

### How a simulated grasp becomes a training target

The authors reproduced the UR5 CB3, its Robotiq 2F-85 gripper and both camera views in MuJoCo 3.17.0. A script with access to exact object poses lifted the charger 12 cm, turned it and aligned it 20 mm above the outlet. It kept 1,000 of 1,040 attempts. The rejected examples missed the sockets. Together with 1,000 cup and 500 block demonstrations, these successes supplied both variants of flex-π with the same 2,500 training episodes. Only layouts varied. The team matched camera geometry to the real cell and collected no physical demonstrations. [Appendix A.2](https://arxiv.org/pdf/2612.36281v1#page=16) · [Tables 16–17](https://arxiv.org/pdf/2612.36281v1#page=18)

**Stage 0.** Put a virtual camera inside each pad. Transform the object and fixture meshes into that pad’s coordinates and rasterize their surfaces at 240 × 320. For a surface at depth z in millimeters, penetration is the positive part of 34 − z. Divide by 8, clamp to the unit interval and multiply by how directly the surface faces the pad. Rescale to [−1, 1] to obtain the depth channel d. At a face-on pixel, for example, z = 30 mm gives 4 mm of penetration and d = 0. An empty pixel has d = −1. [§3.2, Eqs. 2–3](https://arxiv.org/pdf/2612.36281v1#page=3)

As the gel compresses, the model assumes that material spreads sideways. It solves a Poisson equation with penetration as the source and zero potential along the edge. The two components of the potential gradient, multiplied by a global gain, give the shear arrows. The authors fitted that gain once to the mean shear magnitude of a simulated UniVTAC sensor. After downsampling, each pad contributes a 3 × 128 × 128 tile. The two tiles occupy the upper half of a 256 × 256 canvas, with the lower half filled with −1. [Eq. 4](https://arxiv.org/pdf/2612.36281v1#page=3)

**Stage 1.** A renderer with 1.9 million parameters learns to reproduce this target without access to meshes at execution. Frozen MoGe-3 estimates a 3D point per pixel from each RGB view. Transform points and normals into each pad frame. For each of 14 × 14 cells, store the mean position, mean unit normal and fraction of valid points. That gives 392 seven-value tokens per view across the two pads. Eight learned queries per view summarize the geometry. [§3.3](https://arxiv.org/pdf/2612.36281v1#page=4)

The renderer combines the current summary, its change since the first frame and an 18-value vector containing both pad poses and the history of finger separation. That history includes the running minimum and maximum and how far the fingers have reopened from the minimum. Closing speed was a misleading shortcut. A model trained on scripted motion could associate a pause with pressing, even in free space. [Appendix A.1](https://arxiv.org/pdf/2612.36281v1#page=13)

For each pad the network mixes 64 learned three-channel patterns at 32 × 32, upsamples fourfold and refines the result using the fused features. The loss averages absolute depth errors separately inside and outside contact so that empty pixels cannot dominate. It adds twice the shear error and half each of the Sobel edge error and the error in mean depth over the pad. The authors train for 20,000 steps. [Eqs. 5–6](https://arxiv.org/pdf/2612.36281v1#page=4)

How much does the renderer learn beyond a typical grasp? On UniVTAC it trains on 720 demonstrations and holds out 80. On those held-out episodes, it cuts absolute depth error on contact pixels by 57.8% relative to always returning the mean map for the task. [Renderer accuracy](https://arxiv.org/pdf/2612.36281v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.36281v1#page=13)

### What flex-π sees on its next call

**Stage 2.** The next step trains flex-π, a world action model that predicts both actions and their observable consequences. The renderer stays frozen and supplies both the current tactile input and the future targets. A training clip pairs 32 actions with nine frames sampled four steps apart. The frozen Wan2.2 video encoder compresses nine canvases into three latent frames. A patch embedding turns each into 64 tokens. The first latent frame stays clean as context. The model learns to recover the other two alongside future RGB, DINOv3 features, 3D pointmaps and the action chunk. [§3.4](https://arxiv.org/pdf/2612.36281v1#page=5)

The new 1.03-billion-parameter tactile expert starts from N0-TWAM, whose pretraining included real touch. It shares attention with the video and action experts. All three experts update for 5,000 steps while the encoders stay fixed. Flow matching draws a point between noise and a clean target and penalizes squared error in the predicted velocity toward that target. The target velocity is the clean sample minus the noise. Each of the five streams has unit loss weight. [Eq. 1](https://arxiv.org/pdf/2612.36281v1#page=3) · [Eq. 7](https://arxiv.org/pdf/2612.36281v1#page=5) · [Training schedule](https://arxiv.org/pdf/2612.36281v1#page=13)

On the UR5, two RealSense D435if cameras supply color only, one from the wrist and one from a fixed viewpoint. At each policy call, the renderer combines fresh geometry from the two views with pad poses from forward kinematics and the opening history. Given the instruction and observations, four flow steps produce 32 actions. Each commands a change in the pose of the pinch point over 50 ms plus a gripper opening fraction. A normalized unit of translation or rotation corresponds to 5 cm or 0.5 radians. [Appendix A.2.4](https://arxiv.org/pdf/2612.36281v1#page=17)

Two RTX 4090s split policy inference and depth estimation. Inference took 723 ms at the median and 735 ms at the 95th percentile. While the next chunk is computed, the arm keeps executing the current one. The robot issues commands at 20 Hz and tracks them at 125 Hz, but refreshes the contact estimate only about 1.4 times per second. The median number of actions executed before the next chunk takes over is 14. [Table 18](https://arxiv.org/pdf/2612.36281v1#page=18)

A separate rule stops the final push if the hand trails the plan by more than 2 mm. A protective stop ends the trial without a retry. Within the 80-second budget, the operator must see the charger seated and stable for three seconds after release. In the failed flex-π example, the prongs miss and opening the gripper drops the charger onto the table. An empty pad is compatible with either outcome. [Scoring](https://arxiv.org/pdf/2612.36281v1#page=17) · [Fig. 8](https://arxiv.org/pdf/2612.36281v1#page=22)

## Evidence

### Where did the six extra successes come from?

Each method faced the same 20 held-out layouts per task. The two learned policies started from the same flex-π LIBERO checkpoint. The authors report a two-sided Fisher exact test on the pooled counts, **p = 0.33**. The gains below describe these runs. [Table 4](https://arxiv.org/pdf/2612.36281v1#page=7) · [Trial protocol](https://arxiv.org/pdf/2612.36281v1#page=17)

| Real UR5, no tactile sensor | flex-π | flex-π + 4DTac | Change |
| --- | --- | --- | --- |
| Stack two wooden cubes | 19/20 | 20/20 | +5 percentage points |
| Nest three paper cups | 15/20 | 17/20 | +10 points |
| Plug in the charger | 4/20 | 7/20 | +15 points |
| All three tasks | 38/60 (63.3%) | 44/60 (73.3%) | +10 points |

{% assign robot = page.figures[2] %}
{% include paper-figure.html figure=robot lang="en" %}

### Can the extra expert explain the UniVTAC result?

The authors used 800 successful demonstrations to train one checkpoint per method across eight simulated tasks. The two policies executed four actions per chunk before replanning. They ran 100 new seeds per task and excluded environment failures or terminations before the first policy command. Giving each task equal weight yields **78.8% for flex-π and 82.8% with 4DTac**. Pooling all valid episodes instead gives 612/780 and 649/786. [Table 3](https://arxiv.org/pdf/2612.36281v1#page=7) · [Appendix A.1.1](https://arxiv.org/pdf/2612.36281v1#page=13)

On seeds valid for both runs, 52 episodes succeeded only with 4DTac and 21 only with the baseline. The exact paired McNemar test gives p = 0.0004. Put Bottle in Shelf alone accounts for 24 wins and six losses as its success rate rises from 11.1% to 30.0%. Grasp Classify goes the other way, from 98.8% to 94.3%. [Tables 7–8](https://arxiv.org/pdf/2612.36281v1#page=14)

The four-point gain includes both the maps and an extra pretrained expert. The authors then changed the source of touch while keeping the expert architecture and initial weights the same. Simulated GelSight gave 80.6% and direct image prediction gave 80.5%. Neither difference from 82.8% reached significance (p = 0.11 and 0.063). Removing the current map but retaining the forecast gave 80.4% (uncorrected p = 0.035). Keeping the input but dropping the forecast gave 81.2% (p = 0.15), and zeroing shear gave 82.0% (p = 0.45). Each variant was trained once. The evidence for the full change is stronger than for forecasting or shear alone. [Table 5](https://arxiv.org/pdf/2612.36281v1#page=8)

There is a second issue when comparing published scores. N0-TWAM reported 84.5% with a simulated sensor and separate models per task. Its released multi-task model reached 74.1% under this paper’s protocol. On four tasks, including Insert HDMI, all runs by the 4DTac team used a grasp threshold of 27.9 mm in place of the released 27.5 mm. [Table 3](https://arxiv.org/pdf/2612.36281v1#page=7) · [Evaluation details](https://arxiv.org/pdf/2612.36281v1#page=13)

### Which other experiments use the same map?

| Setting | What changed and what happened |
| --- | --- |
| Simulation · LIBERO and LIBERO-Plus | flex-π + 4DTac solved 1,974/2,000 episodes (98.7%) and scored 92.3% on 10,030 perturbed variants. The published flex-π results of 98.5% and 88.6% come from separate runs. Image noise bypassed the renderer’s MoGe-3 input. [Tables 1–2](https://arxiv.org/pdf/2612.36281v1#page=6) · [Protocol](https://arxiv.org/pdf/2612.36281v1#page=14) |
| Simulation · Phoenix-MWA on LIBERO-Plus | Both runs omit the instruction-contrastive loss and share weight interpolation. Adding 4DTac gained 0.34 points overall (p = 0.069) and 1.52 points on a predefined 2,496-variant contact subset (p = 0.0014). [Table 12](https://arxiv.org/pdf/2612.36281v1#page=15) |
| Simulation · Code-as-Policies on UniVTAC | The same programs received fixed defaults or inferred quantities. Mean success on common valid seeds rose from 64.0% to 97.4%. Insert HDMI went from 2/100 to 87/100. Insert Tube stayed at 100% because its controller already corrects errors. [Table 9](https://arxiv.org/pdf/2612.36281v1#page=14) |
| Real UR5 · Code-as-Policies | Frozen Python controllers read camera estimates and measured gripper opening. They succeeded in 57/60 trials. The authors ran no fixed-default control on hardware. [Table 4](https://arxiv.org/pdf/2612.36281v1#page=7) · [Controllers](https://arxiv.org/pdf/2612.36281v1#page=18) |

In [Code as Policies, a program calls perception functions during execution](/paper/p/2209.07753/). Here the authors freeze one program per task before evaluation. On UniVTAC a frozen ResNet-18 and ridge regressions fitted to simulator labels estimate quantities such as the plug’s offset inside the gripper. The program uses that number directly. The 33.4-point gain measures the value of these estimates for fixed code. This path bypasses the canvas renderer. [Appendix A.1.1](https://arxiv.org/pdf/2612.36281v1#page=14)

### Offline replay with a real tactile sensor

VTAM had learned to place a potato chip on a plate with an xArm6 and a fingertip GelSight Mini. On chunks from its training set, the authors swapped recorded touch for a repeated empty-pad frame or that same frame with a synthetic chip impression. The imprint follows gripper closure, with onset determined partly from the **next ten commands**. Over a 54-step prediction at 30 Hz, the synthetic condition generally tracked the real-input errors more closely, with a visible gap in tool position. This tests a substitution on recorded sequences. There is no closed-loop chip success rate. [§4.3](https://arxiv.org/pdf/2612.36281v1#page=6) · [Appendix A.1.4](https://arxiv.org/pdf/2612.36281v1#page=15)

{% assign replay = page.figures[3] %}
{% include paper-figure.html figure=replay lang="en" %}

## Further Analysis

For an occluded grasp, a useful design choice is to train the policy on the same imperfect estimates it will see during execution. The gap between a plausible imprint and a correctly seated plug makes the final release test essential.

**Limitation (authors).** No run keeps the N0-TWAM expert while withholding all touch information. [§5](https://arxiv.org/pdf/2612.36281v1#page=8)

**Proposed check.** Train that expert with a constant canvas and with the normal renderer across matched training seeds, then compare paired shelf-placement outcomes to isolate the contribution of the changing signal.

### Related Papers

- [How ExTra estimates external torque from motion and motor current on a UR5e](/paper/p/2612.24864/)
- [How RoboTouch changes the timing and content of simulated UniVTAC fingertip images](/paper/p/2612.24575/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그리퍼가 물체를 잡는 순간 정작 손가락이 물체에 닿는 면은 가려진다. UniVTAC의 정면 카메라에서는 가려지기 전에도 패드 폭이 약 6.4픽셀에 불과하다.
- **기여.** 4DTac은 카메라 영상과 로봇의 기구학 정보로 양쪽 패드의 접촉 지도를 추정한다. 그리퍼에 촉각 센서가 없어도 policy가 이 지도를 읽을 수 있다.
- **Novelty.** 시뮬레이터의 기하 정보로 작은 renderer에 접촉 지도를 그리는 법을 가르친다. flex-π에 추가한 tactile expert는 로봇이 움직이면 이 지도가 어떻게 바뀔지 예측한다.
- **검증.** UniVTAC 시뮬레이션 8개 과제에서 평균 success rate가 **78.8%에서 82.8%**로 올랐다. 실물 UR5의 세 과제에서 flex-π는 **38/60회**, flex-π + 4DTac은 **44/60회** 성공했다. [표 3–4](https://arxiv.org/pdf/2612.36281v1#page=7)
- **한계.** 실물에서의 차이는 통계적으로 유의하지 않았다. 두 방향의 shear를 모두 같은 눌림 깊이에서 계산하므로 마찰이나 미끄러짐이 시작되는 순간을 알아내기 어렵다.

{% assign stages = page.figures[0] %}
{% include paper-figure.html figure=stages lang="ko" %}

## 작동 원리

### 손을 놓자 접촉 지도가 검게 변했다면 충전기가 꽂힌 걸까?

UR5가 옆으로 누운 충전기를 집어 핀이 아래를 향하도록 돌리고 멀티탭에 꽂은 뒤 손을 놓아야 한다. 아래 그림의 실물 시행을 따라가 보자. 접근 중인 7.4초에는 양쪽 지도가 검다. 9.0초에 양쪽에 색이 나타나고 충전기를 옮기는 15.6초와 삽입하는 23.2초까지 자국이 남는다. 24.0초에는 다시 양쪽 모두 검게 변한다. 이 자국은 손가락과 충전기 사이의 접촉을 나타낸다. 충전기의 핀이 콘센트 구멍에 들어갔는지는 따로 확인해야 한다. [그림 10](https://arxiv.org/pdf/2612.36281v1#page=24)

{% assign plug = page.figures[1] %}
{% include paper-figure.html figure=plug lang="ko" %}

### 시뮬레이션에서 물체를 잡는 장면으로 정답을 만드는 법

저자들은 MuJoCo 3.17.0에 UR5 CB3와 Robotiq 2F-85 그리퍼, 카메라 두 대의 시점을 재현했다. 물체의 정확한 pose를 아는 스크립트가 충전기를 12 cm 들어 올리고 방향을 돌려 콘센트 위 20 mm 지점에서 핀을 정렬한다. 1,040번 시도해 성공한 1,000회만 남겼다. 탈락한 시연은 핀이 구멍을 빗나간 경우다. 여기에 종이컵 시연 1,000회와 블록 시연 500회를 합쳐 두 flex-π 모델 모두 같은 2,500개 에피소드로 학습했다. 카메라 위치와 시야를 실물에 맞추고 물체 배치만 바꿨다. 실물 로봇으로 수집한 시연은 없다. [부록 A.2](https://arxiv.org/pdf/2612.36281v1#page=16) · [표 16–17](https://arxiv.org/pdf/2612.36281v1#page=18)

**Stage 0.** 양쪽 패드 안에 가상 카메라를 하나씩 둔다. 물체와 고정 장치의 mesh를 각 패드 좌표계로 옮긴 뒤 표면을 240 × 320 해상도로 투영한다. 표면까지의 깊이가 z mm라면 34에서 z를 뺀 값과 0 중 큰 쪽을 눌림 깊이로 쓴다. 이를 8로 나눠 0과 1 사이로 제한하고 표면이 패드를 정면으로 마주 보는 정도를 곱한다. 마지막으로 범위를 [−1, 1]로 옮긴 값이 깊이 채널 d다. 예를 들어 패드와 정면으로 마주 보는 픽셀에서 z가 30 mm라면 4 mm 눌렸으므로 d는 0이다. 접촉이 없는 픽셀은 d가 −1이다. [§3.2, 식 2–3](https://arxiv.org/pdf/2612.36281v1#page=3)

젤이 눌리면 그만큼 옆으로 퍼진다고 가정한다. 눌림 깊이를 소스 항으로 두고 가장자리에서 퍼텐셜이 0이 되도록 푸아송 방정식을 푼다. 그 퍼텐셜을 가로와 세로로 미분한 값에 공통 계수를 곱한 결과가 그림의 shear 화살표다. 저자들은 UniVTAC에서 모사한 센서의 평균 shear 크기에 맞춰 이 계수를 한 번 보정했다. 해상도를 낮추면 패드 하나당 3 × 128 × 128 크기의 지도가 나온다. 이 두 장을 256 × 256 크기의 한 이미지 상단에 나란히 놓고 아래쪽 절반은 −1로 채운다. 논문에서는 이 이미지를 canvas라고 부른다. [식 4](https://arxiv.org/pdf/2612.36281v1#page=3)

**Stage 1.** 실행 중에는 물체의 정확한 mesh를 알 수 없다. 파라미터 190만 개의 renderer가 실물에서도 얻을 수 있는 정보로 앞의 정답을 재현하도록 학습한다. 가중치를 고정한 MoGe-3가 두 RGB 영상의 픽셀마다 3차원 점을 추정한다. 점과 표면 법선을 각 패드 좌표계로 옮긴 다음 14 × 14 격자의 각 칸에 평균 위치, 단위 법선의 평균, 유효한 점의 비율을 담는다. 두 패드를 합치면 한 시점의 카메라 한 대에서 값 7개씩을 담은 토큰 392개가 나온다. 카메라별로 학습 가능한 query 8개가 이를 요약한다. [§3.3](https://arxiv.org/pdf/2612.36281v1#page=4)

Renderer는 현재 요약값과 첫 프레임 대비 변화량에 양쪽 패드의 pose와 손가락 간격 이력을 담은 18차원 벡터를 결합한다. 이력에는 지금까지 가장 좁았을 때와 넓었을 때의 간격, 가장 좁았을 때보다 지금 얼마나 더 벌어졌는지가 들어간다. 닫히는 속도는 뺐다. 스크립트로 만든 시연에서 손이 멈추는 시점과 물체를 누르는 시점이 자주 겹쳐 이 속도를 쓰면 허공에서 잠시 멈출 때도 접촉했다고 추정할 수 있기 때문이다. [부록 A.1](https://arxiv.org/pdf/2612.36281v1#page=13)

Renderer가 학습하는 32 × 32 크기의 3채널 패턴 64개를 패드별로 섞고 가로세로를 네 배로 키운 뒤 앞서 결합한 특징으로 세부 모양을 보정한다. Loss에서 깊이의 절대 오차는 접촉 영역과 그 밖의 영역에서 각각 평균을 내 더한다. 빈 픽셀이 많아도 접촉 자국을 놓친 오차가 묻히지 않게 한다. 여기에 shear 오차의 두 배, Sobel 필터로 구한 경계 오차와 패드 전체의 평균 깊이 오차를 각각 절반씩 더한다. 이 loss로 renderer를 20,000 step 동안 학습한다. [식 5–6](https://arxiv.org/pdf/2612.36281v1#page=4)

과제마다 대개 비슷한 모양으로 물체를 잡는다면 평균 지도만 내보내도 충분하지 않을까? UniVTAC에서 renderer를 시연 720개로 학습한 뒤 남겨 둔 80개에 적용했다. 항상 해당 과제의 평균 지도를 내보낼 때와 비교하면 접촉한 픽셀에서 깊이의 평균 절대 오차가 57.8% 줄었다. [Renderer 정확도](https://arxiv.org/pdf/2612.36281v1#page=5) · [표 6](https://arxiv.org/pdf/2612.36281v1#page=13)

### 다음번 flex-π 호출 때 갱신하는 정보

**Stage 2.** 이제 로봇의 동작과 그에 따른 관측 변화를 함께 예측하는 world action model인 flex-π를 학습한다. Renderer는 고정하고 그 추정값을 현재의 촉각 입력과 미래의 예측 목표 양쪽에 쓴다. 학습용 clip 하나에는 action 32개와 네 step 간격으로 뽑은 영상 9장이 들어간다. 고정한 Wan2.2 영상 encoder가 canvas 9장을 latent frame 3개로 압축한다. Patch embedding으로 각 프레임을 토큰 64개로 바꾼다. 첫 프레임은 잡음을 섞지 않고 현재 맥락으로 둔다. 나머지 두 프레임은 미래의 RGB 영상, DINOv3 특징, 3차원 pointmap 및 action chunk와 함께 복원하도록 학습한다. [§3.4](https://arxiv.org/pdf/2612.36281v1#page=5)

파라미터 10억 3천만 개의 tactile expert는 실제 촉각 데이터로도 사전학습한 N0-TWAM의 가중치로 초기화한다. 이 모듈은 video expert 및 action expert와 attention을 공유한다. Encoder는 고정하고 세 expert는 모두 5,000 step 동안 업데이트한다. Flow matching은 잡음에서 원래 데이터로 이어지는 직선 위의 한 점을 뽑아 그 지점에서 예측한 속도의 제곱 오차를 줄인다. 속도의 정답은 원래 데이터에서 잡음을 뺀 값이다. 다섯 신호의 loss에는 모두 가중치 1을 준다. [식 1](https://arxiv.org/pdf/2612.36281v1#page=3) · [식 7](https://arxiv.org/pdf/2612.36281v1#page=5) · [학습 설정](https://arxiv.org/pdf/2612.36281v1#page=13)

실물 UR5에서는 손목의 RealSense D435if와 외부에 고정한 같은 기종의 카메라에서 컬러 영상만 가져온다. Policy를 호출할 때마다 renderer는 두 영상에서 새로 구한 기하 정보에 순기구학으로 계산한 패드 pose와 그리퍼 개방 이력을 결합한다. 모델은 지시문과 관측을 받아 flow matching 네 step으로 action 32개를 만든다. Action 하나는 50 ms 동안 두 손가락 사이 기준점의 위치와 방향을 얼마나 바꿀지, 그리퍼를 어느 비율로 벌릴지 지정한다. 정규화한 명령값 1은 이동에서 5 cm, 회전에서 0.5 rad에 해당한다. [부록 A.2.4](https://arxiv.org/pdf/2612.36281v1#page=17)

RTX 4090 두 장이 policy와 깊이 추정을 나눠 맡았다. 추론 시간의 중앙값은 723 ms, 95백분위수는 735 ms였다. 다음 chunk를 계산하는 동안에도 팔은 현재 chunk의 동작을 계속 실행한다. 로봇은 20 Hz로 명령을 내리고 125 Hz로 관절을 제어하지만 접촉 추정값은 초당 약 1.4회만 갱신한다. 새 chunk로 바뀌기 전까지 실행한 action 수의 중앙값은 14개였다. [표 18](https://arxiv.org/pdf/2612.36281v1#page=18)

마지막에 충전기를 밀어 넣을 때는 손이 계획보다 2 mm 넘게 뒤처지면 별도 규칙으로 밀기를 멈춘다. 로봇이 보호 정지하면 재시도 없이 시행을 종료한다. 제한 시간은 80초다. 사람이 현장에서 충전기가 꽂혔고 손을 뗀 뒤에도 3초간 안정적으로 유지되는지 확인해야 성공이다. flex-π의 실패 사례에서는 핀이 빗나간 채 그리퍼가 열려 충전기가 탁자 위로 떨어졌다. 성공해도, 이렇게 실패해도 패드에 남는 접촉은 없다. [채점 절차](https://arxiv.org/pdf/2612.36281v1#page=17) · [그림 8](https://arxiv.org/pdf/2612.36281v1#page=22)

## 검증 결과

### 실물에서 늘어난 성공 여섯 번은 어느 과제에서 나왔나?

과제마다 학습 때 보지 않은 배치 20개를 모든 방법에 똑같이 적용했다. 두 학습 policy의 출발점은 같은 flex-π LIBERO checkpoint다. 저자들이 세 과제의 성공 횟수를 합쳐 양측 Fisher 정확 검정을 적용한 결과는 **p = 0.33**이었다. 아래의 개선 폭은 이번 시행에서 관측한 수치다. [표 4](https://arxiv.org/pdf/2612.36281v1#page=7) · [평가 절차](https://arxiv.org/pdf/2612.36281v1#page=17)

| 실물 UR5, 촉각 센서 없음 | flex-π | flex-π + 4DTac | 차이 |
| --- | --- | --- | --- |
| 나무 블록 두 개 쌓기 | 19/20 | 20/20 | +5%p |
| 종이컵 세 개 포개기 | 15/20 | 17/20 | +10%p |
| 충전기 꽂기 | 4/20 | 7/20 | +15%p |
| 세 과제 합계 | 38/60 (63.3%) | 44/60 (73.3%) | +10%p |

{% assign robot = page.figures[2] %}
{% include paper-figure.html figure=robot lang="ko" %}

### UniVTAC에서는 expert를 하나 더 넣은 효과를 분리할 수 있을까?

시뮬레이션 과제 8개에서 성공한 시연 800개를 모아 방법마다 모든 과제를 수행하는 checkpoint를 하나씩 학습했다. 두 policy 모두 한 chunk에서 action 네 개를 실행한 뒤 다시 계획했다. 과제당 새 seed 100개로 평가하되 첫 policy 명령을 내리기도 전에 환경 오류가 났거나 종료된 에피소드는 제외했다. 과제별 success rate의 단순 평균은 **flex-π 78.8%, 4DTac 추가 시 82.8%**다. 유효한 에피소드를 과제 구분 없이 합치면 각각 612/780회와 649/786회다. [표 3](https://arxiv.org/pdf/2612.36281v1#page=7) · [부록 A.1.1](https://arxiv.org/pdf/2612.36281v1#page=13)

양쪽 모두 유효한 seed에서 4DTac을 추가한 모델만 성공한 경우는 52회, baseline만 성공한 경우는 21회였다. 대응 표본에 대한 McNemar 정확 검정에서 p = 0.0004다. 그중 병을 선반에 넣는 Put Bottle in Shelf에서만 각각 24회와 6회로 갈렸고 success rate가 11.1%에서 30.0%로 올랐다. 반대로 Grasp Classify는 98.8%에서 94.3%로 떨어졌다. [표 7–8](https://arxiv.org/pdf/2612.36281v1#page=14)

4%p의 개선에는 접촉 지도를 추가한 효과와 사전학습한 expert를 늘린 효과가 함께 들어 있다. 저자들은 expert의 구조와 초기 가중치를 같게 두고 촉각 신호의 출처를 바꿔 다시 학습했다. 모사한 GelSight 신호를 쓰면 80.6%, 영상에서 직접 예측하면 80.5%였다. 두 조건 모두 82.8%와의 차이가 통계적으로 유의하지 않았다(각각 p = 0.11, 0.063). 현재 지도를 입력에서 빼고 미래 예측만 남기면 80.4%(보정 전 p = 0.035), 현재 입력을 남기고 미래 예측을 빼면 81.2%(p = 0.15), shear를 0으로 만들면 82.0%(p = 0.45)였다. 각 조건에서 학습은 한 번만 했다. 전체 구성을 바꿨을 때의 개선에 비해 미래 예측이나 shear 각각의 효과를 뒷받침하는 근거는 약하다. [표 5](https://arxiv.org/pdf/2612.36281v1#page=8)

다른 논문의 점수와 비교할 때는 평가 조건을 한 번 더 확인해야 한다. N0-TWAM이 모사한 센서에서 84.5%를 기록했을 때는 과제마다 별도 모델을 학습했다. 4DTac 저자들이 공개된 N0-TWAM의 multi-task 모델을 이 논문의 조건에서 다시 평가한 결과는 74.1%였다. 저자들은 Insert HDMI 등 네 과제의 파지 임곗값을 공개 설정의 27.5 mm에서 27.9 mm로 바꿔 직접 평가한 모든 방법에 적용했다. [표 3](https://arxiv.org/pdf/2612.36281v1#page=7) · [평가 세부 설정](https://arxiv.org/pdf/2612.36281v1#page=13)

### 다른 실험도 같은 접촉 지도를 썼을까?

| 평가 환경 | 바꾼 조건과 결과 |
| --- | --- |
| 시뮬레이션 · LIBERO와 LIBERO-Plus | flex-π + 4DTac은 2,000회 중 1,974회(98.7%) 성공했고 10,030개 변형 조건에서는 92.3%를 기록했다. flex-π의 98.5%와 88.6%는 별도 시행을 보고한 기존 논문에서 가져왔다. 영상에 추가한 잡음은 renderer 쪽 MoGe-3 입력에는 적용되지 않았다. [표 1–2](https://arxiv.org/pdf/2612.36281v1#page=6) · [평가 조건](https://arxiv.org/pdf/2612.36281v1#page=14) |
| 시뮬레이션 · LIBERO-Plus의 Phoenix-MWA | 양쪽에서 지시문 대조 학습 loss를 빼고 가중치 보간 조건을 맞췄다. 4DTac을 추가하면 전체에서는 +0.34%p(p = 0.069), 미리 정한 접촉 중심 과제 2,496개에서는 +1.52%p(p = 0.0014)였다. [표 12](https://arxiv.org/pdf/2612.36281v1#page=15) |
| 시뮬레이션 · UniVTAC의 Code-as-Policies | 같은 프로그램에 고정 기본값과 추정값을 각각 줬다. 공통 유효 seed에서 평균이 64.0%에서 97.4%로 올랐다. Insert HDMI는 2/100회에서 87/100회로 늘었다. Insert Tube는 제어기가 스스로 오차를 보정해 두 조건 모두 100%였다. [표 9](https://arxiv.org/pdf/2612.36281v1#page=14) |
| 실물 UR5 · Code-as-Policies | 미리 작성해 고정한 Python 제어기가 카메라에서 추정한 값과 실측한 그리퍼 간격을 읽어 57/60회 성공했다. 실물에서는 고정 기본값을 넣은 대조군을 실행하지 않았다. [표 4](https://arxiv.org/pdf/2612.36281v1#page=7) · [제어기](https://arxiv.org/pdf/2612.36281v1#page=18) |

[Code as Policies에서는 프로그램이 실행 중에 인식 함수를 호출한다](/paper/p/2209.07753/). 이 논문에서는 평가 전에 과제별 프로그램을 하나씩 작성해 고정했다. UniVTAC에서는 고정한 ResNet-18과 시뮬레이터의 정답으로 학습한 ridge regression으로 그리퍼 안에서 플러그가 얼마나 치우쳤는지 등을 추정한다. 프로그램은 그 숫자를 바로 읽을 수 있다. 여기서 33.4%p의 개선은 고정한 코드에 이들 추정값을 제공한 효과다. 이 경로에서는 canvas를 만드는 renderer를 거치지 않는다. [부록 A.1.1](https://arxiv.org/pdf/2612.36281v1#page=14)

### 실제 촉각 센서로 수집한 기록을 이용한 오프라인 평가

VTAM은 xArm6와 손끝의 GelSight Mini로 감자칩을 접시에 올리는 동작을 학습했다. 저자들은 학습 데이터에서 꺼낸 chunk로 입력을 바꿔 가며 예측 오차를 비교했다. 실제 촉각 영상을 쓰는 경우, 비어 있는 패드 영상 한 장만 반복하는 경우, 그 위에 감자칩 자국을 그려 넣는 경우다. 그리퍼를 닫는 정도에 맞춰 자국을 만들고 접촉 시작 시점을 정할 때는 **이후 명령 10개**까지 참조한다. 30 Hz로 54 step 앞까지 예측할 때 합성 자국을 넣으면 빈 패드만 보여줄 때보다 대체로 실제 입력을 썼을 때의 오차에 가까워졌다. 다만 도구 위치에서는 차이가 남았다. 실물에서 감자칩을 옮기는 closed-loop success rate는 보고하지 않았다. [§4.3](https://arxiv.org/pdf/2612.36281v1#page=6) · [부록 A.1.4](https://arxiv.org/pdf/2612.36281v1#page=15)

{% assign replay = page.figures[3] %}
{% include paper-figure.html figure=replay lang="ko" %}

## 추가 분석

물체에 가려지는 접촉면을 다룰 때는 실행 중에 마주칠 추정 오차를 policy 학습 때부터 그대로 보여주는 설계를 참고할 만하다. 그럴듯한 손가락 접촉 자국이 있어도 충전기 핀은 빗나갈 수 있으므로 손을 놓은 뒤의 결과를 따로 확인해야 한다.

**한계(저자).** N0-TWAM expert는 그대로 두고 촉각 정보를 모두 없앤 실험이 없다. [§5](https://arxiv.org/pdf/2612.36281v1#page=8)

**확인 제안.** 같은 expert에 고정된 canvas를 주는 조건과 기존 renderer의 출력을 주는 조건을 여러 학습 seed에서 짝지어 훈련한 뒤, 같은 선반 배치에서 병을 넣는 결과를 비교하면 시간에 따라 변하는 신호의 기여를 가늠할 수 있다.

### 관련 논문

- [ExTra가 UR5e의 관절 운동과 모터 전류로 외부 토크를 추정하는 방법](/paper/p/2612.24864/)
- [RoboTouch가 UniVTAC의 가상 손끝 영상에서 전달 시점과 영상 내용을 바꾸는 실험](/paper/p/2612.24575/)
