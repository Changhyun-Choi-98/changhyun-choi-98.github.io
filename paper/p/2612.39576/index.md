---
layout: paper-brief
nav_exclude: true
section: paper
title: "PrintTac: Reproducible Tactile Fingertips for Scalable Robot Learning"
description: "PrintTac helped a Franka wipe a whiteboard in 9 of 10 trials versus 0 of 10 without touch. Both policies saw just one camera frame and live robot state."
paper_id: "arxiv:2612.39576"
permalink: /paper/p/2612.39576/
comment_id: "paper-2612.39576"
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Haoran Qin", "Yunzhi Wu", "Minghui Lin", "Shu Wang", "Anpei Chen"]
affiliations: ["Westlake University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39576v1
aliases: ["PrintTac", "PrintTac UMI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.39576v1
  - label: Project and hardware guide
    url: https://peppasaur.github.io/PrintTac/
  - label: Code
    url: https://github.com/Inception3D/PrintTac
summary: "With the camera view frozen at the first frame, a robot wiped a whiteboard in 9 of 10 trials with PrintTac feedback and none without it. The robot used a different pair of magnetic fingertips from the handheld gripper that recorded the demonstrations."
summary_ko: "첫 카메라 화면을 고정하고 로봇 상태를 계속 갱신하는 조건에서 보드 닦기는 PrintTac 촉각을 쓰면 10번 중 9번, 쓰지 않으면 0번 성공했다. 시연을 기록한 휴대용 그리퍼와 로봇에는 따로 제작한 자기식 손끝을 달았다."
paper_format: system
paper_tags: [domain.robotics, topic.tactile-sensing, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.hardware, contribution.system, artifact.sensor, release.open-code, release.demo-video]
featured_tags: [sensor.magnetic, unseen.unseen-sensor-unit, modelname.diffusion-policy, task.wiping, metric.real-robot-success-rate]
conditions:
  - label: "Handheld UMI · two PrintTac fingers, iPhone RGB and ARKit at 60 Hz, ArUco tracking, magnetic measurements resampled from 200 Hz to camera time"
    source: "§§III–IV, Figs. 1 and 4, pp. 1, 3–4"
    tags: [eef.parallel-gripper, morphology.two-finger, datasource.real-world-data, datasource.human-demonstrations, resourcerole.training-source, dataunit.trajectory, alignment.time-synchronized, dataquality.calibration, annotation.action-label]
    sensors:
      - [modality.touch, sensor.magnetic, site.fingertip, granularity.per-finger, origin.measured, stage.data-collection]
      - [modality.rgb, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.derived, stage.data-collection]
  - label: "Force estimation · held-out loads on the training fingertip A, 0–25 N · normal MAE 0.345 N, shear MAE 0.196 N"
    source: "§VI-A, Figs. 5–6, pp. 5–6, upper plots"
    tags: [evalenv.physical-test-rig, embodiment.test-rig, taskgen.force-estimation, backbone.mlp, mechanism.regression, learning.supervised-learning, collectionmethod.instrumented-rig, annotation.force-label, exposure.held-out, goal.precision]
    sensors: &force_channels
      - [modality.touch, sensor.magnetic, site.fingertip, origin.measured, stage.training-and-inference]
      - [site.fingertip, signal.normal-force, signal.shear-force, origin.estimated]
      - [modality.force-torque, site.wrist, signal.normal-force, signal.shear-force, origin.measured, use.reference-measurement, use.training-target]
  - label: "Force estimation · model trained on A applied unchanged to separately printed B · normal MAE 0.705 N, shear MAE 0.202 N"
    source: "§VI-A, Figs. 5–6, pp. 5–6, lower plots"
    tags: [evalenv.physical-test-rig, embodiment.test-rig, taskgen.force-estimation, backbone.mlp, mechanism.regression, learning.supervised-learning, collectionmethod.instrumented-rig, annotation.force-label, split.sensor-unit-split, exposure.zero-shot, unseen.unseen-sensor-unit, dataquality.transfer-evaluation, goal.generalization]
    sensors: *force_channels
  - label: "Franka Research 3 · Plug insertion · socket position perturbed · 65 demonstrations · RGB and state · 4/10"
    source: "§V, §VI-B.1 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.without-touch, ablation.vision-only, task.insertion, object.tight-tolerance, object.occlusion, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: &baseline
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
  - label: "Franka Research 3 · Plug insertion · socket position perturbed · 65 demonstrations · RGB, state and PrintTac on new units · 9/10"
    source: "§V, §VI-B.1 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, ablation.with-touch, unseen.unseen-sensor-unit, split.sensor-unit-split, exposure.zero-shot, goal.generalization, goal.success-improvement, task.insertion, object.tight-tolerance, object.occlusion, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: &touch_policy
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.magnetic, site.fingertip, granularity.per-finger, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Franka Research 3 · Chip picking · brittle potato chips · 63 demonstrations · RGB and state · 2/10"
    source: "§V, §VI-B.2 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.without-touch, ablation.vision-only, task.grasping, object.fragile-object, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *baseline
  - label: "Franka Research 3 · Chip picking · brittle potato chips · 63 demonstrations · RGB, state and PrintTac on new units · 10/10"
    source: "§V, §VI-B.2 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, ablation.with-touch, unseen.unseen-sensor-unit, split.sensor-unit-split, exposure.zero-shot, goal.generalization, goal.success-improvement, task.grasping, object.fragile-object, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *touch_policy
  - label: "Franka Research 3 · Wiping · horizontal demonstrations, test tilt up to 15° · 68 demonstrations · RGB and state · 3/10"
    source: "§V, §VI-B.3 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.without-touch, ablation.vision-only, task.wiping, task.tool-use, object.sustained-contact, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *baseline
  - label: "Franka Research 3 · Wiping · horizontal demonstrations, test tilt up to 15° · 68 demonstrations · RGB, state and PrintTac on new units · 9/10"
    source: "§V, §VI-B.3 and §VI-C, Fig. 7 and Table I, pp. 4–8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, ablation.with-touch, unseen.unseen-sensor-unit, split.sensor-unit-split, exposure.zero-shot, goal.generalization, goal.success-improvement, task.wiping, task.tool-use, object.sustained-contact, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *touch_policy
  - label: "Franka Research 3 · Wiping · variable heights, initial RGB frame held fixed · 39 demonstrations · RGB and state · 0/10"
    source: "§V, §VI-B.4 and §VI-C, Fig. 8 and Table I, pp. 4–8"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.without-touch, ablation.vision-only, task.wiping, task.tool-use, object.sustained-contact, object.partial-observability, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *baseline
  - label: "Franka Research 3 · Wiping · variable heights, initial RGB frame held fixed · 39 demonstrations · RGB, state and PrintTac on new units · 9/10"
    source: "§V, §VI-B.4 and §VI-C, Fig. 8 and Table I, pp. 4–8"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, ablation.with-touch, unseen.unseen-sensor-unit, split.sensor-unit-split, exposure.zero-shot, goal.generalization, goal.success-improvement, task.wiping, task.tool-use, object.sustained-contact, object.partial-observability, learning.imitation-learning, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.concatenation, fusion.film, action.cartesian-delta, frame.end-effector-frame, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, probe.matched-baseline, ablation.data-matched, metric.success-rate]
    sensors: *touch_policy
figures:
  - image: /paper/p/2612.39576/images/fig1-fingertips-and-umi.jpg
    alt:
      en: "The iPhone gripper, the components of a PrintTac finger and the robot handling a plug, a chip and an eraser."
      ko: "iPhone을 단 휴대용 그리퍼와 PrintTac 부품, 플러그와 감자칩, 지우개를 다루는 로봇."
    caption:
      en: "Find the orange springs on the handheld gripper at left and the robot at right. The black tip shown above the electronics in the middle can be replaced separately."
      ko: "왼쪽 시연 장치와 오른쪽 로봇에서 주황색 스프링이 어디에 달렸는지 보자. 가운데 전자 부품 위의 검은 팁은 따로 교체할 수 있다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.39576v1#page=1
  - image: /paper/p/2612.39576/images/fig4-diffusion-policy.png
    alt:
      en: "Wrist RGB, fingertip measurements and robot state pass to Diffusion Policy for execution on a robot."
      ko: "손목 RGB 영상, 손끝 측정값, 로봇 상태가 Diffusion Policy로 들어가 로봇 동작을 만드는 과정."
    caption:
      en: "The two choices in blue control which images the policy sees. In the first-frame experiment the orange tactile stream and the green state stream still update."
      ko: "파란색 상자의 두 선택지가 policy가 볼 영상을 정한다. 첫 영상만 쓸 때도 주황색 촉각과 초록색 로봇 상태는 계속 갱신된다."
    locator: "Fig. 4 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.39576v1#page=4
  - image: /paper/p/2612.39576/images/fig8-first-frame-wiping.jpg
    alt:
      en: "The initial wrist image and external views of the approach and wipe, above four traces of magnetic change over time."
      ko: "첫 손목 영상, 하강과 닦기 동작을 밖에서 본 모습, 시간에 따른 네 개의 자기장 변화 곡선."
    caption:
      en: "Only the image at far left reaches the policy. Just before 4 s, near the gray dashed line, the orange trace drops and the blue trace begins to rise as the eraser meets the board."
      ko: "맨 왼쪽 영상만 policy에 들어간다. 지우개가 보드에 닿는 4초 직전, 회색 점선 부근에서 주황색 곡선이 내려가고 파란색 곡선이 올라가기 시작한다."
    locator: "Fig. 8 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.39576v1#page=7
  - image: /paper/p/2612.39576/images/fig6-force-transfer.jpg
    alt:
      en: "Applied force versus estimation error for normal and shear loads, with same-unit tests above and transfer tests below."
      ko: "법선력과 전단력에 따른 추정 오차. 위는 학습에 쓴 손끝, 아래는 새로 제작한 손끝의 결과."
    caption:
      en: "Compare the MAE labels from top to bottom within each column. The vertical error scales differ between the two normal-force plots at left."
      ko: "각 열에서 위아래의 MAE를 비교하자. 왼쪽 법선력 그래프 두 개는 세로축의 오차 눈금이 다르다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.39576v1#page=6
  - image: /paper/p/2612.39576/images/fig7-contact-phases.jpg
    alt:
      en: "Plug insertion, chip picking and tilted wiping shown alongside magnetic changes as each task progresses."
      ko: "플러그 삽입, 감자칩 집기, 기울어진 보드 닦기의 각 단계와 자기장 변화."
    caption:
      en: "The red dashed lines separate phases. Each curve sums three field components for one of four selected magnetometers. The policy keeps the components separate."
      ko: "빨간 점선이 동작 단계를 나눈다. 곡선 하나는 저자들이 고른 자력계 네 개 중 하나의 3축 성분을 더한 값이다. Policy에는 각 성분이 따로 들어간다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.39576v1#page=7
---

## At a Glance

- **Problem.** A demonstration gripper and a robot can use identical fingertip designs yet produce different readings when an eraser touches a board.
- **Contribution.** PrintTac pairs a handheld recorder with separately built robot fingertips. A policy trained on the handheld data runs on the robot without retraining.
- **Novelty.** A printed spring lets a plate carrying magnets move above five magnetometers. The part that touches the object can change independently of this assembly.
- **Evidence.** With the first camera frame held fixed and robot state updated, adding PrintTac raised wiping success from 0/10 to 9/10. Both policies trained on 39 demonstrations at varying board heights.
- **Limitation.** The force estimator transferred more accurately for shear than for normal load. Long-term drift and durability remain open. [Fig. 6](https://arxiv.org/pdf/2612.39576v1#page=6) · [Table I and §VII](https://arxiv.org/pdf/2612.39576v1#page=8)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### When should the eraser stop descending?

An eraser hangs above a line on a whiteboard. The robot gets one wrist image while the eraser is still in the air. That image can help locate the work area. It will look exactly the same to the policy when the felt first touches the board and when the arm has pushed too far. Stopping high leaves ink behind. Pushing too hard can trip the arm’s joint torque limits. What changes in time for the arm to turn a downward approach into a sideways stroke? [§VI-B.3–4, pp. 6–7](https://arxiv.org/pdf/2612.39576v1#page=6)

The relevant contact occurs a short distance from the sensors. The fingers are already gripping the eraser when its bottom touches the board. A change in the load transmitted through the eraser moves the contact plates on the fingers. A person demonstrated the movement with one pair of sensors, and a different pair must pick up that change on the robot. This is why fabrication and the choice of signal for the policy belong in the same experiment. [Fig. 1](https://arxiv.org/pdf/2612.39576v1#page=1) · [Fig. 8](https://arxiv.org/pdf/2612.39576v1#page=7)

### What moves inside a finger

Mixing, casting and curing an elastomer by hand introduces variation. The authors instead print each spring assembly in one piece from the same CAD model with fixed settings. They chose PETG for its elastic recovery after observing hysteresis in TPU and creep in PLA under repeated loading. Two semicircular springs attach to the chassis at their centers. Wave-shaped beams let the rigid plate move under load and spring back. Neodymium magnets on the back of that plate move together relative to five stationary Hall sensors, each measuring the magnetic field along three axes. The plate can translate and rotate in six degrees of freedom. The board reads 15 field components per finger. Getting a force in newtons requires a separate estimation step. [§III-A, p. 3](https://arxiv.org/pdf/2612.39576v1#page=3)

A flat, high-friction pad helps hold an eraser. A sharp tip can reach a small object. The operator can swap the outer tip in under a minute while leaving the magnetic assembly in place. The authors quote under US$35 for the sensor hardware and under five minutes for assembly after printing. Changing this contact surface and building a second complete sensing unit are two different operations. The transfer experiments test the latter. [Fig. 1](https://arxiv.org/pdf/2612.39576v1#page=1) · [Fig. 3](https://arxiv.org/pdf/2612.39576v1#page=4)

### How a handheld stroke becomes a training example

The handheld Universal Manipulation Interface (UMI) combines a parallel gripper, two PrintTac fingers and an iPhone. An ESP32 sends magnetic samples over the phone’s Wi-Fi hotspot at 200 Hz. The phone timestamps the packets and linearly interpolates the measurements to the 60 Hz camera times. ARKit estimates the tool trajectory at 60 Hz. A second camera tracks ArUco markers on the finger links to recover the opening width. Now a video frame, a finger reading and the motion that follows it can be associated in time. [§IV, pp. 3–4](https://arxiv.org/pdf/2612.39576v1#page=4)

The phone records without a tethered workstation. A computer later prepares the training data. To relate the phone’s motion to the robot tool, the authors move the flange-mounted phone through a calibration trajectory and match ARKit poses to robot forward kinematics. They report a mean translation residual below 2 mm and rotational drift below 0.5°. That hand–eye calibration still matters even when a new fingertip needs no individual force calibration. [§IV-B](https://arxiv.org/pdf/2612.39576v1#page=4)

For every demonstration and every rollout, the team subtracts each magnetic channel’s first reading from all subsequent readings in that episode. This makes the initial grip on the eraser the reference for the wipe. A constant offset cancels in the subtraction. A difference in how much two sensors respond to the same added load can remain. The policy takes two consecutive sets of these differences, normalized with training statistics, directly alongside the robot state, including gripper width. [§V-A](https://arxiv.org/pdf/2612.39576v1#page=4)

{% assign policy = page.figures[1] %}{% include paper-figure.html figure=policy lang="en" %}

### How the next stroke changes

Normally a ResNet-18 encodes the two latest wrist images. In this experiment the visual input stays at the initial image. The policy concatenates visual features, touch and proprioception into one vector. Feature-wise linear modulation (FiLM) uses that vector to scale and shift intermediate features in a one-dimensional U-Net. Diffusion Policy learns to denoise sequences of demonstrated actions conditioned on these observations. It needs neither force labels for the demonstrations nor a separate tactile encoder. [Fig. 4 and §V-A](https://arxiv.org/pdf/2612.39576v1#page=4)

Each predicted waypoint specifies a pose relative to the current tool frame and an absolute gripper opening on a scale of zero to one. The robot executes the first k of n predicted steps, then reads fresh sensor and state values before predicting again. The paper leaves k, n and the control frequency unspecified. The 200 Hz rate describes magnetic data collection. It cannot tell us how quickly the arm revises an action. [§V-B, p. 5](https://arxiv.org/pdf/2612.39576v1#page=5)

In the illustrated trial the eraser descends until the magnetic traces separate sharply. Just before the four-second mark in Figure 8, the orange trace falls as the blue trace rises. The arm stops descending and begins sweeping across the board while adjusting the pressure. The authors describe this transition in the rollout and give no programmed force threshold for switching modes. The evaluator counts a success only if the eraser removes more than 90% of the visible markings within 45 seconds. Touching down at the right moment is just the first part of that test. [Fig. 8 and §VI-B.4](https://arxiv.org/pdf/2612.39576v1#page=7) · [§VI-C](https://arxiv.org/pdf/2612.39576v1#page=8)

{% assign wipe = page.figures[2] %}{% include paper-figure.html figure=wipe lang="en" %}

## Operating Conditions

### How much does the force estimate change on a second unit?

A bench experiment isolates the magnetic response. Pressing supplies normal load and friction supplies shear over a 0–25 N range. The authors fit a small multilayer perceptron (MLP) on fingertip A using a wrist force/torque sensor for supervision. They compare its predictions with reference measurements on new loading trajectories from A, then on independently built B. The weights stay fixed and B receives no recalibration. The wrist instrument supplies the reference during evaluation and is unnecessary for prediction. [§VI-A and Fig. 5](https://arxiv.org/pdf/2612.39576v1#page=5)

| Load | Mean absolute error on A | On B | Increase |
| --- | --- | --- | --- |
| Normal | 0.345 N | 0.705 N | 0.360 N |
| Shear | 0.196 N | 0.202 N | 0.006 N |

The normal-force error more than doubles, even though the increase amounts to just 1.44% of the 25 N range. The shear-force error barely changes. Both observations matter for wiping, where the eraser presses into the board and slides across it. The policy uses the magnetic changes directly, so these errors describe a separate estimator. They give no bound on the pressure the robot applied while wiping. [Fig. 6](https://arxiv.org/pdf/2612.39576v1#page=6)

{% assign force = page.figures[3] %}{% include paper-figure.html figure=force lang="en" %}

### What the robot trials isolate

For each row of the authors’ task suite, two policies shared the demonstrations, backbone and number of training epochs. Both had the same visual input and updated proprioception. Only one also received PrintTac readings. Each ran ten trials on a Franka Research 3 with a Robotiq 2F-85 gripper under matched scenes and starting poses. The robot used separately fabricated fingertips throughout evaluation. All trials had the same 45-second deadline. [§VI-C, pp. 7–8](https://arxiv.org/pdf/2612.39576v1#page=7) · [Table I](https://arxiv.org/pdf/2612.39576v1#page=8)

| Task and demonstrations | Success criterion | Without touch | With touch | Gain |
| --- | --- | --- | --- | --- |
| Plug insertion · 65 | More than 80% of insertion length | 4/10 | 9/10 | 50 pp |
| Potato chip picking · 63 | Lift the chip to the designated location | 2/10 | 10/10 | 80 pp |
| Wiping with live RGB · 68 | Remove over 90% of markings | 3/10 | 9/10 | 60 pp |
| Wiping with initial RGB · 39 | Same removal criterion | 0/10 | 9/10 | 90 pp |

The authors call the last row “Tactile-Only Wiping.” Both policies still receive the initial image and live robot state throughout the trial. Adding touch yielded nine more successes. Reading down the last two rows answers a different question. The live-camera policy learned on horizontal boards and faced tilts up to 15°. The fixed-image experiment used a separate set of demonstrations at varying heights. Equal scores of 9/10 therefore leave the value of live images under identical training conditions unresolved. [§VI-B.3](https://arxiv.org/pdf/2612.39576v1#page=6) · [§VI-B.4](https://arxiv.org/pdf/2612.39576v1#page=7)

The other tasks show why the timing of contact matters. A pre-grasped plug slides along the socket face until the prongs drop into place. Vertical resistance briefly falls before the arm must press through the shutter. The fingers obscure the socket, and the baseline sometimes jams against the casing. With a brittle chip, the first sharp contact signal accompanies a halt in finger closure and the start of the lift. Closing too little risks a drop and closing too far breaks the chip. The traces illustrate individual transitions. Table I scores the completed tasks. [§VI-B.1–2](https://arxiv.org/pdf/2612.39576v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.39576v1#page=7)

{% assign phases = page.figures[4] %}{% include paper-figure.html figure=phases lang="en" %}

## Further Analysis

When reusing a sensor with a replaceable tip and a printed spring assembly, I would keep both tests in the protocol because force error and task completion answer different questions. The authors leave long-term drift, wear and magnetic interference open. [§VII](https://arxiv.org/pdf/2612.39576v1#page=8)

**Limitation (my reading).** Table I establishes that a policy trained on one set of fingertips can work on another, but lacks a same-unit rollout score for estimating how much the swap itself changes success. [Table I](https://arxiv.org/pdf/2612.39576v1#page=8)

**Proposed check.** Run the same frozen wiping policy at matched board heights with the original fingertips and several replacements, keeping first-frame subtraction fixed and recording contact timing and ink removal for each pair.

### Related Papers

- [How CIVI renders estimated joint torques into images for an xArm wiping task that requires complete removal of the marks](/paper/p/2612.13510/)
- [How a magnetic whisker uses one field component to classify fabric during a fixed sliding motion](/paper/p/2612.07406/)
- [How Explicit Contact Fields uses labeled presses to align different sensor designs in a common coordinate system](/paper/p/2612.09141/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시연용 그리퍼와 로봇에 같은 설계로 만든 손끝을 달아도 지우개가 보드에 닿는 순간 두 센서의 출력은 다를 수 있다.
- **기여.** 휴대용 그리퍼로 시연을 모아 policy를 학습했다. 따로 제작한 PrintTac을 로봇에 달고 재학습 없이 실행했다.
- **Novelty.** 3D 프린터로 만든 스프링이 휘면서 자석이 달린 판이 자력계 다섯 개 위에서 움직인다. 물체에 닿는 팁은 이 구조를 그대로 둔 채 바꿀 수 있다.
- **검증.** 보드 높이를 바꿔 가며 모은 시연 39개로 학습했다. 첫 RGB 영상을 고정하고 로봇 상태를 계속 갱신했을 때, PrintTac 입력을 추가하면 보드 닦기 성공 횟수가 0/10에서 9/10으로 늘었다.
- **한계.** 새 손끝으로 옮겼을 때 법선력 추정 오차가 전단력보다 더 크게 늘었다. 장기 drift와 내구성도 아직 확인할 과제다. [Fig. 6](https://arxiv.org/pdf/2612.39576v1#page=6) · [Table I과 §VII](https://arxiv.org/pdf/2612.39576v1#page=8)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 지우개를 어디까지 내려야 할까

로봇이 화이트보드에 그어진 선 위에서 지우개를 들고 있다. 손목 카메라가 이때 찍은 사진 한 장이 로봇이 볼 수 있는 영상의 전부다. 지울 자리가 대략 어디인지는 알 수 있다. 하지만 지우개 밑면이 막 보드에 닿았을 때도, 팔이 이미 너무 깊이 눌렀을 때도 policy가 보는 영상은 같다. 공중에서 멈추면 잉크가 남고, 지나치게 누르면 로봇의 관절 토크가 안전 한계에 걸릴 수 있다. 아래로 내리던 팔을 어느 순간 옆으로 움직여야 할까? [§VI-B.3–4, 6–7쪽](https://arxiv.org/pdf/2612.39576v1#page=6)

보드에 직접 닿는 곳은 지우개 밑면이다. 손가락은 이미 지우개 양옆을 잡고 있다. 밑면이 보드에 닿으면 지우개를 통해 손가락으로 전달되는 하중이 달라지고, 이때 손끝의 접촉판이 움직인다. 사람이 시연할 때 이 움직임을 기록한 손끝 한 쌍과 로봇이 쓸 한 쌍은 따로 제작했다. 한쪽에서 배운 접촉 단서를 다른 쪽에서도 읽을 수 있어야 한다. 이 때문에 손끝을 만드는 방식과 policy에 넣을 신호를 함께 살펴볼 필요가 있다. [Fig. 1](https://arxiv.org/pdf/2612.39576v1#page=1) · [Fig. 8](https://arxiv.org/pdf/2612.39576v1#page=7)

### 손끝에서 실제로 움직이는 부품

고무처럼 휘는 소재를 손으로 섞어 틀에 붓고 굳히면 제작할 때마다 편차가 생길 수 있다. 저자들은 같은 CAD 모델과 출력 설정으로 스프링을 한 번에 출력한다. TPU는 하중을 가할 때와 뺄 때의 반응이 달랐고 PLA는 반복 하중을 받으면 변형이 남아, 원래 모양을 빨리 회복하는 PETG를 골랐다. 반원형 스프링 두 개의 중심을 그리퍼 몸체에 고정하고, 바깥쪽에 물결 모양으로 휘는 부분을 둔다. 하중이 걸리면 이 부분이 휘며 단단한 접촉판이 움직이고, 힘을 빼면 제자리로 돌아온다. 판 뒤에 붙인 네오디뮴 자석들도 함께 움직인다. 그 아래 고정된 Hall sensor 다섯 개는 각자 세 축의 자기장을 측정한다. [§III-A, 3쪽](https://arxiv.org/pdf/2612.39576v1#page=3)

접촉판은 세 축을 따라 움직이고 각 축을 중심으로 회전할 수 있다. 논문에서 말하는 6자유도는 이 움직임을 가리킨다. 센서가 읽는 값은 손가락 하나당 자기장 성분 15개다. 이 값에서 뉴턴 단위의 힘을 얻으려면 별도의 추정 과정이 필요하다. 지우개를 잡을 때는 마찰이 큰 평평한 패드가 유리하고 작은 물체를 집을 때는 뾰족한 팁이 유리하다. 자석과 자력계는 두고 나사로 고정한 팁만 교체하는 데는 1분이 채 걸리지 않는다. [§III-A](https://arxiv.org/pdf/2612.39576v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.39576v1#page=4)

저자들이 제시한 센서 하드웨어 비용은 35달러 미만이다. 부품 출력을 마친 뒤 조립에는 5분도 걸리지 않는다. 마모된 팁 하나를 갈 때는 원래 쓰던 센서가 그대로 남는다. 이 논문의 전이 실험에서는 측정부까지 따로 만든 두 손끝 사이에서 같은 모델을 쓸 수 있는지 확인했다. [Fig. 1](https://arxiv.org/pdf/2612.39576v1#page=1) · [§VI-A](https://arxiv.org/pdf/2612.39576v1#page=5)

### 사람이 한 번 닦은 동작을 학습 데이터로 만드는 과정

시연에 쓰는 휴대용 장치인 UMI(Universal Manipulation Interface)는 평행 그리퍼에 PrintTac 두 개와 iPhone을 단 구조다. ESP32가 200 Hz로 측정한 자기장 데이터를 iPhone의 Wi-Fi 핫스폿으로 보낸다. 휴대전화는 들어온 패킷에 시각을 기록하고, 카메라가 60 Hz로 촬영한 시점에 맞춰 자기장 값을 선형 보간한다. ARKit은 60 Hz로 그리퍼의 위치와 자세를 추적한다. 두 번째 카메라로는 손가락 링크에 부착한 ArUco 마커를 추적해 그리퍼가 얼마나 벌어졌는지 구한다. 이제 한 영상 프레임을 기준으로 그때 손끝이 느낀 변화와 그 뒤에 이어진 동작을 짝지을 수 있다. [§IV, 3–4쪽](https://arxiv.org/pdf/2612.39576v1#page=4)

시연을 녹화하는 동안에는 컴퓨터를 연결할 필요가 없다. 휴대전화에 보관한 기록을 나중에 컴퓨터로 옮겨 학습용 데이터로 정리한다. 이때 휴대전화가 관측한 움직임을 로봇의 도구 좌표계에 맞추는 과정이 필요하다. 저자들은 휴대전화를 로봇 플랜지에 고정하고 여러 자세로 움직이면서 ARKit의 추정값과 로봇의 순기구학으로 구한 자세를 대응시켰다. 이 hand–eye calibration의 평균 위치 잔차는 2 mm 미만, 회전 drift는 0.5° 미만이었다. 새 손끝마다 힘을 다시 보정할 필요가 없어도 카메라와 도구 사이의 좌표 변환은 이렇게 구한다. [§IV-B](https://arxiv.org/pdf/2612.39576v1#page=4)

자기장에도 기준점을 잡는다. 학습용 시연과 평가용 rollout 모두 매번 첫 프레임에서 읽은 값을 채널별로 저장하고, 이후 각 시점의 값에서 뺀다. 지우개를 잡고 공중에서 시작했다면 처음 쥐고 있을 때의 자기장이 그 시행의 기준이 된다. 이렇게 빼면 센서마다 일정하게 더해지는 offset은 사라진다. 그래도 같은 하중에 한 센서가 다른 센서보다 더 민감하게 반응한다면 그 차이는 남을 수 있다. 연속 두 시점의 자기장 변화량을 학습 데이터의 통계로 정규화한 뒤, 그리퍼가 벌어진 폭을 포함한 현재 로봇 상태와 함께 policy에 넣는다. [§V-A](https://arxiv.org/pdf/2612.39576v1#page=4)

{% assign policy = page.figures[1] %}{% include paper-figure.html figure=policy lang="ko" %}

### 손끝 변화가 다음 동작에 반영되는 시점

평소에는 ResNet-18이 최근 손목 영상 두 장에서 특징을 뽑는다. 이 실험에서는 첫 영상 한 장만 계속 쓴다. 영상 특징과 촉각, 로봇이 스스로 측정한 상태인 proprioception을 이어 붙여 하나의 벡터를 만든다. 이 벡터에 따라 1차원 U-Net의 중간 특징을 채널별로 얼마나 키우거나 줄이고, 어떤 값을 더할지 정하는 방식이 FiLM이다. Diffusion Policy는 이 관측을 조건으로 삼아 시연에서 얻은 일련의 동작에 섞인 노이즈를 제거하는 법을 학습한다. 시연마다 힘의 정답을 붙이거나 별도의 촉각 encoder를 거치지 않는다. [Fig. 4와 §V-A](https://arxiv.org/pdf/2612.39576v1#page=4)

Policy가 예측하는 각 waypoint는 현재 도구를 기준으로 한 상대 위치와 자세, 그리고 0에서 1 사이의 절대값으로 나타낸 그리퍼 개방 폭으로 구성된다. 로봇은 앞으로의 동작 n개를 예측해 두고 처음 k개를 실행한 뒤, 새로 읽은 센서값과 상태를 반영해 다시 예측한다. 논문은 k와 n의 실제 값이나 제어 주파수를 제시하지 않는다. 자기장을 200 Hz로 수집한다는 사실만으로는 팔이 동작을 얼마나 빨리 수정할 수 있는지 알 수 없다. [§V-B, 5쪽](https://arxiv.org/pdf/2612.39576v1#page=5)

Fig. 8에서 지우개를 내리는 동안 자기장 곡선들이 서로 다른 방향으로 갈라지는 순간이 있다. 가로축의 4초 눈금 직전에 주황색 곡선이 떨어지고 파란색 곡선이 올라간다. 이때 팔은 하강을 멈추고 보드를 누르는 힘을 조절하면서 옆으로 닦기 시작한다. 저자들은 실제로 관찰한 이 전환을 설명하면서 힘이 몇 N을 넘으면 동작을 바꾼다는 식의 규칙은 제시하지 않는다. 성공하려면 45초 안에 눈에 보이는 자국의 90%를 초과해 지워야 한다. 보드에 닿는 시점을 잘 잡아도 이후에 제대로 문지르지 못해 잉크가 많이 남으면 실패다. [Fig. 8과 §VI-B.4](https://arxiv.org/pdf/2612.39576v1#page=7) · [§VI-C](https://arxiv.org/pdf/2612.39576v1#page=8)

{% assign wipe = page.figures[2] %}{% include paper-figure.html figure=wipe lang="ko" %}

## 실험 조건과 결과

### 손끝을 새로 만들면 힘 추정 오차는 얼마나 변할까

힘 추정 실험에서는 접촉판을 수직으로 눌러 법선력을 가했다. 표면을 따라 작용하는 전단력은 마찰로 만들었다. 하중 범위는 0–25 N이다. 먼저 손끝 A의 자기장 측정값을 입력으로, 손목 힘·토크 센서가 잰 힘을 정답으로 삼아 작은 다층 퍼셉트론(MLP)을 학습했다. 학습에 쓰지 않은 하중 궤적을 A에 가해 오차를 구한 뒤, 따로 제작한 손끝 B로 바꿔 같은 모델을 평가했다. 가중치는 고정했고 B에 맞춰 다시 보정하지 않았다. 손목 센서는 평가할 때도 오차를 계산할 기준값을 제공하며, MLP가 힘을 예측할 때는 없어도 된다. [§VI-A와 Fig. 5](https://arxiv.org/pdf/2612.39576v1#page=5)

| 하중 방향 | A의 평균 절대 오차(MAE) | B의 MAE | 증가량 |
| --- | --- | --- | --- |
| 법선력 | 0.345 N | 0.705 N | 0.360 N |
| 전단력 | 0.196 N | 0.202 N | 0.006 N |

법선력 오차 증가량은 전체 하중 범위 25 N을 기준으로 보면 1.44%에 그친다. 반면 A에서의 오차를 기준으로 보면 B의 오차는 두 배를 넘는다. 전단력 오차는 거의 달라지지 않았다. 지우개를 눌러 보드에 밀착하는 동작과 표면을 따라 미끄러뜨리는 동작이 모두 필요한 만큼 두 방향을 따로 볼 이유가 있다. 다만 실제 policy는 자기장 변화량을 직접 읽는다. 이 표는 별도로 학습한 힘 추정기의 오차를 보여 주므로 로봇이 보드를 누른 힘이 목표에서 얼마나 벗어났는지는 알 수 없다. [Fig. 6](https://arxiv.org/pdf/2612.39576v1#page=6)

{% assign force = page.figures[3] %}{% include paper-figure.html figure=force lang="ko" %}

### 실물 로봇 비교에서 고정한 조건

저자들은 아래 각 과제에서 시연 데이터, backbone, 학습 epoch 수를 맞춰 두 policy를 학습했다. 같은 영상 입력을 쓰고 양쪽 모두 proprioception을 계속 갱신했다. 한쪽에만 PrintTac 측정값을 추가했다. Franka Research 3 팔과 Robotiq 2F-85 그리퍼에 시연 수집용과 별개로 만든 손끝을 달고, 장면과 로봇 초기 자세를 맞춰 policy마다 10번씩 평가했다. 제한 시간은 모두 45초였다. [§VI-C, 7–8쪽](https://arxiv.org/pdf/2612.39576v1#page=7) · [Table I](https://arxiv.org/pdf/2612.39576v1#page=8)

| 과제와 시연 수 | 성공 기준 | 촉각 없음 | 촉각 추가 | 성공률 차이 |
| --- | --- | --- | --- | --- |
| 플러그 삽입 · 65개 | 삽입 길이의 80% 초과 | 4/10 | 9/10 | 50%p |
| 감자칩 집기 · 63개 | 칩을 집어 지정 위치까지 들어 올림 | 2/10 | 10/10 | 80%p |
| 실시간 RGB로 닦기 · 68개 | 자국의 90% 초과 제거 | 3/10 | 9/10 | 60%p |
| 첫 RGB로만 닦기 · 39개 | 위와 같은 기준 | 0/10 | 9/10 | 90%p |

저자들이 마지막 행에 붙인 이름은 ‘Tactile-Only Wiping’이다. 이 실험에서도 양쪽 모두 첫 영상 한 장과 계속 갱신되는 로봇 상태를 받는다. 여기에 촉각을 추가했을 때 아홉 번 더 성공했다. 아래 두 행을 세로로 비교할 때는 해석이 달라진다. 실시간 영상을 쓴 policy는 수평 보드에서 모은 시연으로 학습하고 최대 15° 기울인 보드에서 평가했다. 첫 영상을 고정한 실험에는 보드 높이를 달리해 따로 모은 시연을 썼다. 두 조건 모두 9/10을 기록했어도 같은 시연으로 학습할 때 실시간 영상이 얼마나 도움이 될지는 알 수 없다. [§VI-B.3](https://arxiv.org/pdf/2612.39576v1#page=6) · [§VI-B.4](https://arxiv.org/pdf/2612.39576v1#page=7)

다른 두 과제에서도 접촉 시점마다 로봇이 해야 할 일이 달라진다. 이미 쥔 플러그를 콘센트 표면에서 밀다가 핀이 구멍에 들어가면 수직 방향의 저항이 잠시 줄어든다. 이어서 안쪽 차단판을 밀어 넣으려면 다시 아래로 힘을 줘야 한다. 손가락이 구멍을 가려 촉각이 없는 baseline은 플러그가 외장에 걸린 채 멈추기도 했다. 반면 감자칩을 집을 때는 처음으로 신호가 급변하는 시점에 손가락을 더 오므리지 않고 들어 올린다. 일찍 멈추면 놓치고 너무 닫으면 감자칩이 부서진다. Fig. 7의 곡선은 각 동작에서 이 전환이 어떻게 나타나는지 보여 준다. Table I의 채점 대상은 전환 이후까지 포함한 과제 전체다. [§VI-B.1–2](https://arxiv.org/pdf/2612.39576v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.39576v1#page=7)

{% assign phases = page.figures[4] %}{% include paper-figure.html figure=phases lang="ko" %}

## 추가 분석

교체용 팁과 출력한 스프링을 분리한 이런 센서를 다시 쓸 때는 힘 추정 오차와 과제 성공률이 각각 다른 질문에 답하므로 두 평가를 함께 해 볼 만하다. 저자들은 장기 drift와 내구성, 자기장 간섭을 후속 과제로 남겼다. [§VII](https://arxiv.org/pdf/2612.39576v1#page=8)

**한계(필자의 판단).** 시연을 모은 손끝으로 학습한 policy가 다른 손끝에서도 동작했다는 근거는 있지만, Table I에는 시연에 썼던 손끝을 그대로 달고 실행한 성공률이 없어 교체로 인한 성능 변화를 계산하기 어렵다. [Table I](https://arxiv.org/pdf/2612.39576v1#page=8)

**확인 제안.** 보드 높이를 맞추고 policy와 첫 프레임 차감 방식을 고정한 뒤, 시연용 손끝과 새로 제작한 여러 쌍을 차례로 달아 접촉 시점과 잉크 제거율을 비교해 볼 수 있다.

### 관련 논문

- [CIVI가 자국을 전부 지워야 하는 xArm 보드 닦기에서 추정 관절 토크를 영상에 반영한 방법](/paper/p/2612.13510/)
- [정해진 경로로 직물을 훑으며 자기장 한 축만으로 재질을 분류하는 섬모형 센서](/paper/p/2612.07406/)
- [Explicit Contact Fields가 접촉 위치 라벨로 서로 다른 센서의 측정값을 공통 좌표계에 맞추는 방법](/paper/p/2612.09141/)
