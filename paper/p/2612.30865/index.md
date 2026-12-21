---
layout: paper-brief
nav_exclude: true
section: paper
title: "Force-Aware Keypoint Policies: Visuo-Tactile Generalization for Tool-Use"
description: "With unfamiliar stiff tongs at extrapolated pick positions, FAKP completed about 83% of real robot trials versus 33% for tactile ACT without keypoints."
paper_id: arxiv:2612.30865
permalink: /paper/p/2612.30865/
comment_id: paper-2612.30865
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Yuka Ariki", "Tetsuya Narita"]
affiliations: ["Sony Group Corporation, Japan"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30865v1
aliases: ["FAKP", "Force-Aware Keypoint Policies"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30865v1
summary: "FAKP combines five visual landmarks with fingertip readings to anticipate how a grasp will develop. With the stiffest unseen tongs, it completed about 83% of trials at extrapolated pick positions, compared with about 33% for tactile ACT without the landmarks."
summary_ko: "FAKP는 영상의 keypoint 다섯 개와 손끝 촉각으로 물체를 집는 동안 접촉이 어떻게 달라질지 예측한다. 학습 때 보지 못한 가장 뻣뻣한 집게로 학습 범위 밖에서 물체를 집을 때, 전체 과정을 마친 비율은 keypoint 없이 촉각을 쓴 ACT가 약 33%, FAKP가 약 83%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.policy, learning.imitation-learning, goal.generalization, goal.success-improvement]
featured_tags: [task.tool-use, modelname.act, signal.fingertip-3d-force, fusion.cross-attention, metric.real-robot-success-rate]
conditions:
  - label: "Tong demonstrations · 18 runs with each of three tools and one extra trajectory with a different object"
    source: "§III-A–B, Table I and Fig. 6, pp. 3–4"
    tags: [datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, dataunit.trajectory, annotation.action-label, resourcerole.training-source, task.tool-use, task.pick-and-place, eef.parallel-gripper, armcount.single-arm, scenario.tabletop]
    sensors:
      - [modality.touch, site.fingertip, signal.pressure-map, origin.measured, stage.data-collection]
      - [modality.touch, site.fingertip, signal.3d-force, origin.estimated, stage.data-collection]
      - [modality.touch, site.fingertip, signal.normal-force, signal.shear-force, signal.slip, origin.derived, use.training-target, stage.data-collection]
  - label: "Five visual keypoints · DIFT transfers reference labels to demonstrations and initializes tracking for the U-Net"
    source: "§II-A and Fig. 3, p. 2, §III-A and Fig. 5, p. 3"
    tags: [methodrole.proposed-method, backbone.u-net, learning.supervised-learning, annotation.pseudo-label, collectionmethod.human-annotation, dataunit.frame, taskgen.state-estimation, object.occlusion]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.training-and-inference]
  - label: "FAKP · real robot using tongs across seen, interpolated and extrapolated pick positions · three trials per tool and pick-and-place pair"
    source: "§II-A–C, Eqs. 1–4, §III-A–D, Figs. 2, 5, 6, 8–10 and §IV-A, pp. 2–5"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, adapt.module-addition, backbone.transformer, family.action-model, family.tactile-encoder, fusion.cross-attention, fusion.token-injection, learning.behavior-cloning, objective.action-regression, objective.reconstruction, taskgen.forecasting, taskgen.force-estimation, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.closed-loop, evalenv.real-robot, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, task.tool-use, exposure.seen, exposure.held-out, exposure.zero-shot, exposure.out-of-distribution, unseen.unseen-layout, unseen.unseen-pose, unseen.unseen-object, metric.success-rate, ablation.with-touch, ablation.data-matched, cameraview.multi-view]
    sensors: &fakp
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, signal.normal-force, signal.shear-force, signal.slip, origin.derived, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Image · ACT with wrist image and proprioception for tong transfer"
    source: "§III-D and Fig. 8, p. 4, §IV-A, p. 5"
    tags: [methodrole.ablation, modelname.act, ablation.vision-only, ablation.without-touch, ablation.data-matched, evalenv.real-robot, task.tool-use, task.pick-and-place, eef.parallel-gripper, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &image
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Image+Tac · ACT with tactile history and a tactile prediction head, without keypoints"
    source: "§III-A, §III-D and Fig. 8, pp. 3–4, §IV-A, p. 5"
    tags: [methodrole.ablation, modelname.act, ablation.with-touch, ablation.data-matched, evalenv.real-robot, task.tool-use, task.pick-and-place, eef.parallel-gripper, execution.action-chunking, taskgen.forecasting, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &tactile
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, signal.normal-force, signal.shear-force, signal.slip, origin.derived, use.policy-input, use.training-target, stage.training-and-inference]
  - label: "Six tools · gauge measurement of full closure versus predicted grasp force at one familiar position, five trials each"
    source: "Table I and Fig. 4, p. 3, §IV-A, p. 5"
    tags: [methodrole.proposed-method, taskgen.force-estimation, evalenv.real-robot, task.tool-use, eef.parallel-gripper]
    sensors:
      - [origin.measured, use.reference-measurement, use.evaluation-only]
      - [modality.touch, site.fingertip, origin.estimated, use.policy-input]
  - label: "Test Tong 3 with unfamiliar objects · full FAKP, 80% completion"
    source: "§III-C, p. 4, §IV-B and Fig. 12, p. 5, Fig. 13, p. 6"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, evalenv.real-robot, eef.parallel-gripper, task.tool-use, task.pick-and-place, task.grasping, exposure.zero-shot, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate, ablation.with-touch]
    sensors: *fakp
  - label: "Test Tong 3 with unfamiliar objects · Image, 0% completion"
    source: "§III-D, p. 4, §IV-B, p. 5"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, eef.parallel-gripper, task.tool-use, task.pick-and-place, exposure.zero-shot, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate, ablation.vision-only, ablation.without-touch]
    sensors: *image
  - label: "Test Tong 3 · full tactile features with shear and slip, grasp force by object mass"
    source: "§IV-B and Fig. 13, pp. 5–6"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, evalenv.real-robot, task.tool-use, task.grasping, eef.parallel-gripper, ablation.with-touch, statistics.standard-deviation, unseen.unseen-object]
    sensors: *fakp
  - label: "Test Tong 3 · normal force alone, grasp force by object mass"
    source: "§IV-B and Fig. 13, pp. 5–6"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, task.tool-use, task.grasping, eef.parallel-gripper, probe.controlled-ablation, ablation.with-touch, statistics.standard-deviation, unseen.unseen-object]
    sensors:
      - [modality.touch, site.fingertip, signal.normal-force, origin.derived, use.policy-input, stage.training-and-inference]
  - label: "Diffusion Policy · vision baseline trained on the same 55 demonstrations, qualitative comparison"
    source: "§III-D, p. 4 and §IV-C, pp. 5–6"
    tags: [methodrole.baseline, modelname.diffusion-policy, mechanism.diffusion, evalenv.real-robot, ablation.data-matched, task.tool-use, task.pick-and-place, protocol.qualitative-demo]
  - label: "Feel the Force · keypoint tracking with touch, same 55 demonstrations, qualitative comparison"
    source: "§III-D, p. 4 and §IV-C, pp. 5–6"
    tags: [methodrole.baseline, evalenv.real-robot, ablation.data-matched, task.tool-use, task.pick-and-place, protocol.qualitative-demo]
    sensors:
      - [modality.touch, use.policy-input]
  - label: "Tweezers · FAKP with 18 task demonstrations, three position settings"
    source: "§III-E, p. 4 and §IV-D, Figs. 14–15, p. 6"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, evalenv.real-robot, task.grasping, task.pick-and-place, task.tool-use, metric.success-rate, protocol.closed-loop-rollout, exposure.seen, unseen.unseen-pose, collectionmethod.teleoperation, datasource.robot-demonstrations, ablation.with-touch]
    sensors: *fakp
  - label: "Tweezers · Image across three position settings"
    source: "§III-D–E, p. 4 and §IV-D, Fig. 14, p. 6"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, task.grasping, task.pick-and-place, task.tool-use, metric.success-rate, protocol.closed-loop-rollout, exposure.seen, unseen.unseen-pose, ablation.vision-only, ablation.without-touch]
    sensors: *image
  - label: "Tweezers · Image+Tac across three position settings"
    source: "§III-D–E, p. 4 and §IV-D, Fig. 14, p. 6"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, task.grasping, task.pick-and-place, task.tool-use, metric.success-rate, protocol.closed-loop-rollout, exposure.seen, unseen.unseen-pose, ablation.with-touch]
    sensors: *tactile
  - label: "Multi-finger hand · eight demonstrations, no wrist camera, qualitative rollout at an unseen pick position"
    source: "§III-E, p. 4, §IV-D and Fig. 16, p. 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.tool-use, task.pick-and-place, eef.dexterous-hand, topic.dexterous-manipulation, protocol.qualitative-demo, collectionmethod.teleoperation, datasource.robot-demonstrations, unseen.unseen-pose]
    sensors:
      - [modality.touch, site.fingertip, use.policy-input]
      - [modality.rgb, cameraview.external-camera]
  - label: "Two unfamiliar plates with tongs · qualitative transfer"
    source: "Figs. 7 and 11 and §IV-A, pp. 4–5"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.tool-use, task.pick-and-place, protocol.qualitative-demo, unseen.unseen-object]
    sensors: *fakp
figures:
  - image: /paper/p/2612.30865/images/fig2.jpg
    alt:
      en: "Top and wrist cameras, tactile sensors and robot state feed two prediction heads and a Transformer for tool use."
      ko: "상부와 손목 카메라, 촉각 센서, 로봇 상태가 두 prediction head와 Transformer로 이어지는 FAKP 구조."
    caption:
      en: "Follow the five points from the overhead image into cross-attention. The two blue prediction boxes show the signals the policy learns to anticipate from demonstrations."
      ko: "상부 영상의 점 다섯 개가 cross-attention으로 들어가는 경로를 따라가 보자. 하늘색 영역의 두 상자는 시연에서 학습해 실행 중에 예측할 신호를 가리킨다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.30865v1#page=2
  - image: /paper/p/2612.30865/images/fig12.jpg
    alt:
      en: "Four sequences show Test Tong 3 moving unfamiliar objects including a doughnut onto a white plate."
      ko: "Test Tong 3로 도넛 등 처음 보는 물체 네 가지를 흰 접시에 옮기는 장면."
    caption:
      en: "Read the third row from left to right. The tips close on the doughnut, carry it and open above the plate. Scoring continues beyond this last frame."
      ko: "셋째 줄을 왼쪽부터 보면 집게 끝이 도넛을 집어 옮기고 접시 위에서 벌어진다. 마지막 사진 뒤에도 채점할 단계가 하나 남아 있다."
    locator: "Fig. 12"
    source: https://arxiv.org/pdf/2612.30865v1#page=5
  - image: /paper/p/2612.30865/images/fig3.jpg
    alt:
      en: "Red marks identify two tong tips, two points on the object and one on the plate across changes in tools and backgrounds."
      ko: "집게와 배경이 바뀐 장면마다 두 집게 끝, 물체의 두 점, 접시의 한 점을 빨간색으로 표시한 그림."
    caption:
      en: "Compare the top left reference with the doughnut at bottom center. DIFT carries over the roles of the points even as the shape of the object changes."
      ko: "왼쪽 위 기준 영상과 가운데 열 맨 아래 도넛을 비교해 보자. 물체의 모양이 달라져도 DIFT는 같은 역할을 하는 점을 찾는다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.30865v1#page=2
  - image: /paper/p/2612.30865/images/fig8.jpg
    alt:
      en: "Success rates for three ACT variants at familiar, interpolated and extrapolated positions using one training tool and three held-out tools."
      ko: "학습 집게 한 개와 미학습 집게 세 개에서 위치 조건별로 ACT 세 모델의 success rate를 비교한 막대그래프."
    caption:
      en: "Find Test Tong 3 at the right of each panel. Orange and green meet in the middle panel and separate at extrapolated positions on the right."
      ko: "각 패널 맨 오른쪽이 Test Tong 3다. 가운데 패널에서는 주황색과 초록색 막대가 같은 높이지만 오른쪽 외삽 조건에서는 차이가 벌어진다."
    locator: "Fig. 8"
    source: https://arxiv.org/pdf/2612.30865v1#page=4
  - image: /paper/p/2612.30865/images/fig4.jpg
    alt:
      en: "Photographs of six tools and predicted grasp force plotted against the force required to close each tool."
      ko: "집게 여섯 개의 사진과 각 집게를 닫는 데 필요한 힘에 따른 파지력 예측값."
    caption:
      en: "The blue ③ marks Test 3. Table I defines the horizontal scale as full closing force in kgf. The vertical axis shows predicted grasp force in newtons at one familiar position."
      ko: "파란색 ③이 Test 3다. Table I에 따르면 가로축은 집게가 완전히 닫힐 때의 힘(kgf)이다. 세로축은 학습 위치 한 곳에서 예측한 파지력(N)이다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.30865v1#page=3
  - image: /paper/p/2612.30865/images/fig13.jpg
    alt:
      en: "Mean grasp force and standard deviation for Test Tong 3 with normal force alone or with additional shear and slip features."
      ko: "Test Tong 3에서 normal force만 쓰거나 shear와 slip을 더한 두 모델의 물체별 평균 파지력과 표준편차."
    caption:
      en: "At 40 g the red point sits roughly 1 N below the green one. At 50 g the difference reaches about 4 N. The magenta triangle applies to the 24 g training object."
      ko: "40 g에서 빨간 점은 초록 점보다 약 1 N 낮고 50 g에서는 차이가 약 4 N이다. 자홍색 삼각형은 24 g 학습 물체에 대한 기준값이다."
    locator: "Fig. 13"
    source: https://arxiv.org/pdf/2612.30865v1#page=6
---

## At a Glance

- **Problem.** Two pairs of tongs can line up equally well with an object and still require very different squeezes to lift it.
- **Contribution.** Force-Aware Keypoint Policies (FAKP) uses five visual landmarks and the contact between fingers and handles to transfer a pick-and-place skill to unfamiliar tongs.
- **Novelty.** Two heads predict how the scene geometry and fingertip signals will evolve over 18 steps. An Action Chunking Transformer (ACT) uses both predictions to generate motion.
- **Evidence.** With the stiffest held-out tongs at extrapolated pick positions, the real robot completed about 83% of trials with FAKP and 33% with tactile ACT without keypoints.
- **Limitation.** Each tool and position pair received three trials with a single training seed. An occluded tip can corrupt the geometry even when the tactile sensors work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Picking up a doughnut with an unfamiliar pair of tongs

Follow the third row of Figure 12. The robot brings two black tips around a chocolate doughnut, lifts it over a white plate and opens the tongs. The object weighs 40 g. The gripper holds Test Tong 3, a tool the policy has never used in training. The sensors sit inside the robot's fingertips, one contact away from the doughnut. How much of what the fingers feel comes from bending the tongs themselves? [Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5) · [Fig. 13](https://arxiv.org/pdf/2612.30865v1#page=6)

The authors measured how much force it took to close each tool fully. The three training tools required 0.32, 0.35 and 0.90 kgf. Test 3 takes 1.50 kgf even though its length of 22 cm and opening of 14 cm both fall within the training ranges. The robot can encounter familiar dimensions and an unfamiliar resistance in the same reach. The gauge readings describe the tools for the experiment. The policy has to infer the interaction from its cameras and fingers. [Table I and §III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

{% assign rollout = page.figures[1] %}
{% include paper-figure.html figure=rollout lang="en" %}

### Locating the tips when the object changes

An operator marks both tong tips, two points across the object and one point on the plate in a single overhead reference image. DIFT uses features from an image diffusion model to find corresponding points in new views. A fixed Azure Kinect supplies RGB alone. The wrist-mounted GoPro provides a separate fisheye view for ACT. This division gives the robot a stable frame for measuring distances across the table and a moving view of the grasp. [Figs. 2–3 and §II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [Fig. 5](https://arxiv.org/pdf/2612.30865v1#page=3)

DIFT needs several seconds per image. During training the authors transfer the five labels to demonstration frames, center a Gaussian target on each point and train a small U-Net with weighted binary cross-entropy. Its five output maps assign a score to each candidate pixel for each landmark. At deployment DIFT initializes the first frame once. The U-Net processes each subsequent frame at the 10 Hz control rate.

If the gripper hides one tip and its heatmap peak drops below threshold, the tracker keeps the last position of that tip. Consider what happens if the gripper is still moving. One endpoint of the estimated pair may now lag behind the other. A confident peak on the doughnut can also pass the threshold and pull the estimated midpoint toward the object too early. The authors saw confusion between tools and objects most often far outside the training region. They report no numerical confidence threshold. [§II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

{% assign points = page.figures[2] %}
{% include paper-figure.html figure=points lang="en" %}

A homography maps the five image points onto the table plane. Call the midpoint of the tips M, the center of the doughnut O and the marked plate point P. The vector `O − M` describes the approach. The vector `P − O` describes the transfer. Slide the entire arrangement to the left and both vectors stay the same. Swap the plate and doughnut and the second vector reverses. That distinction matters because the test includes layouts with the plate and object exchanged. [§II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [Fig. 6 and §III-C](https://arxiv.org/pdf/2612.30865v1#page=4)

The representation includes both vectors, their lengths and unit directions, and a vector spanning the object. The paper specifies 13 values per frame. Counting the listed components as planar quantities gives 12, with five per displacement and two for the diameter. The exact packing of all 13 entries remains unclear.

### Learning to anticipate contact

Each fingertip has a 12 × 12 pressure array under a 4 × 4 grid of elastic domes. The sensor estimates three force components from the deformation of each dome. Preprocessing separates normal force across the contact from shear along it and extracts signs of sliding and twisting. As Test 3 closes, the robot can relate a change in tangential load at the handles to the approach of the tips. The paper leaves the final tactile feature dimension, `d_f`, unspecified. [§III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

| Stage | Input | Output or supervision |
| --- | --- | --- |
| History | 18 frames at 10 Hz, covering 1.8 s | Geometry of shape 18 × 13 and tactile features of shape 18 × d_f |
| Cross-attention | Separate encoders map both histories into a shared space | Two heads predict 18 steps of geometry and fingertip features from the combined representation |
| Training | Recorded features covering the current state and near future | Squared error for each head against its own demonstration sequence |
| ACT | Wrist image, proprioception, both histories and both predictions as encoder tokens | Decoder queries generate 100 steps of end-effector pose and gripper commands |

The force head learns to predict what the fingertips will register as the gripper holds the tool. Its targets come from the demonstration sensors. The paper provides no direct force labels at the tips touching the doughnut. The distinction matters when a stiff handle can load the fingers even before the tool makes contact with the object. [§II-B, Eqs. 1–3](https://arxiv.org/pdf/2612.30865v1#page=2) · [§II-C, Eq. 4](https://arxiv.org/pdf/2612.30865v1#page=3)

ACT minimizes the absolute error between predicted and demonstrated action chunks. Its conditional variational autoencoder also pays a β-weighted KL penalty for moving the latent posterior away from a standard normal prior. The overall objective is `L_ACT + w₁ L_force + w₂ L_K`. The prediction heads therefore receive feedback about their own errors even when the action sequence is close to the demonstration. The paper does not specify the three weights. [EvoTac-VLA uses future embeddings from frozen visual and tactile encoders](/paper/p/2612.09116/). Here the targets have a direct interpretation in terms of table geometry and contact at the fingers.

### When does the trial end?

At execution the robot updates the tracking and tactile histories as new observations arrive. The two heads supply estimates of how contact and relative positions will change. ACT uses these estimates to guide a seven-axis arm and a one-axis parallel gripper with Cartesian pose and gripper commands at 10 Hz. A 100-step chunk spans ten seconds at this rate. The authors leave open how many steps execute before ACT predicts another chunk and how overlapping predictions are combined. [Fig. 2](https://arxiv.org/pdf/2612.30865v1#page=2) · [§§II-C and III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

The final photo in the doughnut sequence shows the object on the plate. The robot still has to return the tongs to their designated location for the trial to count as a success. The score includes picking up the tool, grasping the object, carrying it, releasing it onto the plate and returning the tool. Dropping the doughnut in transit or failing that last return earns the same zero. The four frames cannot establish the score of this individual trial. [§III-C](https://arxiv.org/pdf/2612.30865v1#page=4) · [Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5)

## Evidence

### Where does the geometry help?

The authors collected 18 SpaceMouse demonstrations per training tool with one object, then added one trajectory with another object. All three ACT variants used the same 55 trajectories, chunk size, training steps and optimizer settings. A single training seed limits what the experiment can say about retraining. The authors tested each tool at each evaluated pick-and-place pair three times on the physical robot. Interpolation puts new picks between familiar locations. Extrapolation includes picks beyond the training region and swapped layouts. [§II-C](https://arxiv.org/pdf/2612.30865v1#page=3) · [§III-B–D and Fig. 6](https://arxiv.org/pdf/2612.30865v1#page=4)

Image uses wrist vision and proprioception. Image+Tac already has both the tactile history and a head that predicts tactile features. FAKP adds the overhead keypoints, cross-attention with touch and a geometry prediction head. The comparison with Image+Tac measures the benefit of this combination. It leaves open how much each part contributes on its own.

{% assign positions = page.figures[3] %}
{% include paper-figure.html figure=positions lang="en" %}

| Real robot · complete sequence | Image | Image+Tac | FAKP |
| --- | ---: | ---: | ---: |
| Train 1 · seen | 85% | 95% | 100% |
| Test 3 · interpolated | 25% | 100% | 100% |
| Test 1 · extrapolated | 17% | 33% | 100% |
| Test 2 · extrapolated | 0% | 17% | 67% |
| Test 3 · extrapolated | 0% | 33% | 83% |

These are approximate readings from [Fig. 8](https://arxiv.org/pdf/2612.30865v1#page=4). Each bar summarizes a position setting. The three repeats apply to an individual pair of positions, so the bars cannot all be read as counts out of three. On Test 3 the two tactile policies tie at interpolated positions and separate by about 50 percentage points at extrapolated positions. The stiffer tool alone cannot explain the gap. Test 2 also shows a large gain despite requiring just 0.35 kgf to close, exactly the value of Train 2. [Table I](https://arxiv.org/pdf/2612.30865v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.30865v1#page=5)

### What changes with the tool and what changes with the object?

{% assign tools = page.figures[4] %}
{% include paper-figure.html figure=tools lang="en" %}

First, does the prediction reflect differences between tools? Figure 4 pairs the gauge measurement with predicted grasp force averaged over five trials per tool at one familiar position. The axis labeled “Compliance” records closing force in kgf, with larger values indicating stiffer tongs. Test 3 sits highest at about 5.4 N of predicted grasp force. Across six tools the broad trend is upward, but the order among the three easiest to close varies. This plot supplies evidence of sensitivity to the tool. Establishing the accuracy of the force at the object would require another measurement. [Table I and Fig. 4](https://arxiv.org/pdf/2612.30865v1#page=3)

Second, can the robot carry unfamiliar objects with Test 3? In a separate test where shape and mass both vary, the authors report 0% completion with Image and 80% with FAKP, an 80 percentage point difference. They give no total trial count for that aggregate and no Image+Tac rate. The 80% refers to changing the objects. The roughly 83% above refers to changing where the robot picks. [§IV-B and Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5)

{% assign forces = page.figures[5] %}
{% include paper-figure.html figure=forces lang="en" %}

Third, how hard does the robot squeeze? For the 40 g doughnut, the mean grasp force falls from approximately 11 N with normal force alone to 10 N when shear and slip are included. For the 50 g object it falls from about 14.3 to 10.3 N. The 24 g training object has a reference near 8.2 N, compared with means of 12.5 and 8.8 N respectively. The error bars show standard deviations. A reference for one object gives no minimum safe force for another. The figure also leaves the completion rate of the normal-force-only variant open. [Fig. 13](https://arxiv.org/pdf/2612.30865v1#page=6)

The distinction between task completion and grip strength also appears in [UViP’s simulated Gentle trials, where success improved alongside stronger grasps](/paper/p/2612.23979/). A separate [MuJoCo study measures how often a slip reflex saves a grasp without crushing the object](/paper/p/2612.25707/). Both comparisons suggest a useful addition here, a record of force and object condition for each completed transfer.

### How far did the authors extend the task?

The tweezers experiment uses 18 separate demonstrations with smaller targets. At extrapolated positions the bars read about 0% for Image, 67% for Image+Tac and 83% for FAKP. The paper gives no separate total per bar. The eight demonstrations for the multi-finger hand support a qualitative example with an eight-dimensional hand action, sensors on thumb, index and middle fingertips and no wrist camera. The two replacement plates also appear in qualitative rollouts. [§III-E](https://arxiv.org/pdf/2612.30865v1#page=4) · [Fig. 11](https://arxiv.org/pdf/2612.30865v1#page=5) · [§IV-D and Figs. 14–16](https://arxiv.org/pdf/2612.30865v1#page=6)

The authors say Diffusion Policy and Feel the Force rarely finished unfamiliar settings after training on the same 55 trajectories. They attribute some difficulty to the small dataset and occlusion during keypoint tracking. They give no numerical comparison for either baseline. The three ACT variants provide the clearest quantitative evidence. [§IV-C](https://arxiv.org/pdf/2612.30865v1#page=5) · [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

## Further Analysis

For transferring a tool skill, I would keep the separate predictions of where the tips will move and what the fingers will feel so that errors in each can be inspected during closure.

**Limitation (authors).** The tongs sat at different depths in the gripper across sessions, changing how far the tips moved for a given opening. [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

**Proposed check.** With the same keypoints and tactile histories, compare full FAKP against a version that predicts contact during training but withholds that prediction from ACT. At matched grip depths and pick positions, record drops, peak force and complete returns across several seeds to measure what passing the forecast to ACT contributes.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 두 집게의 끝을 물체 양옆에 똑같이 맞춰도 물체를 들어 올리는 데 필요한 힘은 다를 수 있다.
- **기여.** Force-Aware Keypoint Policies(FAKP)는 영상의 점 다섯 개와 손끝에서 집게 손잡이를 쥘 때의 감각을 이용해 처음 쓰는 집게로 물체를 옮긴다.
- **Novelty.** 두 prediction head가 18스텝 동안 상대 위치와 손끝 신호가 어떻게 바뀔지 예측한다. Action Chunking Transformer(ACT)는 두 예측을 모두 받아 동작을 만든다.
- **검증.** 가장 뻣뻣한 미학습 집게로 학습 범위 밖에서 물체를 집었을 때, 실물 로봇이 전 과정을 마친 비율은 FAKP가 약 83%, keypoint 없이 촉각을 쓰는 ACT가 약 33%였다.
- **한계.** 학습 seed는 하나이고 집게와 위치 조합마다 세 번씩 시험했다. 촉각 센서가 정상적으로 작동해도 집게 끝이 가리면 상대 위치가 틀어질 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 처음 쓰는 집게로 도넛 옮기기

Fig. 12의 셋째 줄을 따라가 보자. 로봇이 검은 집게 끝을 초콜릿 도넛 양옆에 대고, 도넛을 들어 흰 접시 위로 옮긴 뒤 집게를 벌린다. 도넛의 질량은 40 g이다. Gripper가 쥔 Test Tong 3는 학습 때 한 번도 써 보지 않은 집게다. 센서는 로봇 손끝 안쪽에 있어서 센서와 도넛 사이에 집게가 하나 더 끼어 있다. 손끝에 느껴지는 힘 중 집게 자체를 휘게 만드는 데 쓰이는 몫은 얼마나 될까? [Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5) · [Fig. 13](https://arxiv.org/pdf/2612.30865v1#page=6)

저자들은 집게가 완전히 닫힐 때까지 누르는 데 필요한 힘을 force gauge로 쟀다. 학습에 쓴 세 집게는 각각 0.32, 0.35, 0.90 kgf가 필요했다. Test 3는 길이 22 cm와 벌어진 폭 14 cm가 모두 학습 범위 안에 들어오는데도 끝까지 닫으려면 1.50 kgf가 든다. 생김새가 익숙한 도구를 집어도 막상 쥐었을 때의 저항은 처음 겪을 수 있다. 저자들은 이 계측값으로 실험에 쓴 집게의 특성을 설명한다. 실행 중 policy가 상대 위치와 접촉을 판단할 단서는 카메라와 손끝에서 온다. [Table I 및 §III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

{% assign rollout = page.figures[1] %}
{% include paper-figure.html figure=rollout lang="ko" %}

### 물체가 바뀌어도 집게 끝을 찾는 법

사람이 위에서 찍은 기준 영상 한 장에 집게 끝 두 곳, 물체 양쪽 두 곳, 접시 한 곳을 표시한다. DIFT는 이미지 diffusion model이 추출한 특징으로 새 장면에서 각각에 대응하는 점을 찾는다. 테이블 위에 고정한 Azure Kinect에서는 RGB만 쓴다. 손목에 단 GoPro는 별도로 어안 영상을 ACT에 보낸다. 상부 카메라를 기준으로 테이블 위 거리를 일관되게 재면서 손목을 따라 움직이는 시점에서도 쥐는 과정을 볼 수 있는 구성이다. [Figs. 2–3 및 §II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [Fig. 5](https://arxiv.org/pdf/2612.30865v1#page=3)

DIFT는 영상 한 장을 처리하는 데 수 초가 걸린다. 저자들은 먼저 시연 영상에 다섯 점의 위치를 옮겨 표시하고, 각 점을 중심으로 Gaussian 분포 모양의 정답 지도를 만든다. 이를 목표로 작은 U-Net을 weighted binary cross-entropy로 학습한다. 출력 heatmap 다섯 장에는 각 픽셀이 해당 점의 위치일 가능성을 나타내는 점수가 담긴다. 실제 실행에서는 첫 프레임에서만 DIFT로 위치를 잡는다. 그다음부터는 U-Net이 10 Hz 제어 주기에 맞춰 매 프레임 점을 추적한다.

Gripper가 집게 끝 하나를 가려 해당 heatmap의 최댓값이 임계값 아래로 떨어지면 추적기는 그 끝의 마지막 위치를 유지한다. 그동안 gripper는 계속 움직인다고 해 보자. 두 끝 중 한쪽의 추정 위치만 뒤처질 수 있다. 반대로 도넛 위의 잘못된 위치에 높은 점수가 찍히면 임계값을 통과하면서 집게 끝의 중점이 실제보다 일찍 물체 쪽으로 다가간 것처럼 보인다. 저자들은 학습 영역에서 멀리 떨어진 곳에서 집게 끝과 물체를 혼동하는 현상을 가장 자주 관찰했다. 임계값은 수치로 밝히지 않았다. [§II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

{% assign points = page.figures[2] %}
{% include paper-figure.html figure=points lang="ko" %}

다섯 점의 영상 좌표를 homography로 테이블 평면에 옮긴다. 두 집게 끝의 중점을 M, 도넛 중심을 O, 접시에 표시한 점을 P라고 하자. `O − M`은 집게가 도넛에 접근할 방향과 거리를, `P − O`는 도넛을 접시 쪽으로 옮길 방향과 거리를 나타낸다. 셋을 한꺼번에 왼쪽으로 밀어도 두 벡터는 그대로다. 도넛과 접시의 위치를 서로 바꾸면 두 번째 벡터의 방향이 뒤집힌다. 실제 평가에 물체와 접시를 맞바꾼 배치가 들어 있어 이 차이가 중요하다. [§II-A](https://arxiv.org/pdf/2612.30865v1#page=2) · [Fig. 6 및 §III-C](https://arxiv.org/pdf/2612.30865v1#page=4)

저자들은 이 두 벡터와 각각의 길이, 단위 방향 벡터, 물체의 지름을 나타내는 벡터를 입력에 넣는다. 논문에 기재된 차원은 프레임당 13이다. 나열된 항목을 평면 좌표로 세면 변위 하나당 5개씩에 지름 벡터 2개를 더해 12개다. 원문만으로는 13개 성분의 정확한 구성을 확정하기 어렵다.

### 손끝에 어떤 힘이 걸릴지 학습하는 과정

손끝마다 12 × 12 배열의 압력 센서 위에 탄성 반구가 4 × 4로 놓여 있다. 센서는 반구가 변형된 정도에서 반구별 3축 힘을 추정한다. 전처리 단계에서는 접촉면에 수직인 normal force와 접촉면을 따라 작용하는 shear force를 구분하고, 나란히 밀리거나 돌아가며 미끄러지는 translational slip과 rotational slip의 특징을 뽑는다. Test 3를 닫는 동안 집게 끝이 도넛에 다가가는 움직임과 손잡이가 손끝을 접선 방향으로 미는 힘의 변화를 함께 읽을 수 있다. 최종 촉각 특징의 차원 `d_f`는 원문에서 수치로 밝히지 않았다. [§III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

| 단계 | 입력 | 출력 또는 supervision |
| --- | --- | --- |
| 관측 이력 | 10 Hz로 18프레임, 1.8초 분량 | 18 × 13 상대 위치 특징과 18 × d_f 촉각 특징 |
| Cross-attention | 두 encoder가 각 이력을 공통 특징 공간에 옮김 | 결합한 표현에서 두 head가 18스텝의 상대 위치와 손끝 특징을 예측 |
| 학습 | 현재 상태와 가까운 미래를 포함해 시연 중 기록한 특징 | 각 head의 예측과 대응하는 시연 시퀀스 사이의 제곱 오차 |
| ACT | 손목 영상, proprioception, 두 관측 이력과 두 예측을 encoder token으로 입력 | Decoder query로 100스텝의 말단 자세와 gripper 명령 생성 |

Force head는 gripper가 집게를 쥐는 동안 로봇 손끝 센서에 어떤 신호가 나타날지 예측하도록 배운다. 정답은 시연 때 기록한 센서 신호다. 도넛에 닿는 집게 끝의 힘을 직접 잰 label은 제공하지 않는다. 뻣뻣한 집게라면 끝이 도넛에 닿기 전에도 손잡이를 누르는 손끝에 이미 힘이 걸릴 수 있다. 예측한 힘을 해석할 때 센서 위치를 먼저 짚어야 하는 이유다. [§II-B, 식 1–3](https://arxiv.org/pdf/2612.30865v1#page=2) · [§II-C, 식 4](https://arxiv.org/pdf/2612.30865v1#page=3)

ACT는 예측한 action chunk와 시연의 행동 묶음 사이 절대 오차를 줄인다. Conditional variational autoencoder(CVAE)의 잠재변수 사후분포가 표준정규분포에서 멀어질수록 β를 곱한 KL 항도 커진다. 전체 loss는 `L_ACT + w₁ L_force + w₂ L_K`다. 행동을 시연에 가깝게 만들어도 접촉이나 상대 위치를 잘못 예측했다면 두 head는 각자 그 오차를 줄이도록 학습한다. 세 가중치의 수치는 원문에 없다. [EvoTac-VLA는 고정한 영상·촉각 encoder에서 미래 embedding을 얻어 정답으로 쓴다](/paper/p/2612.09116/). FAKP의 예측 목표는 테이블 위 상대 위치와 손끝 접촉으로 직접 해석할 수 있다.

### 도넛을 내려놓으면 성공일까

실행 중에는 새 관측이 들어올 때마다 점 추적 결과와 촉각 이력을 갱신한다. 두 head가 여기서 접촉과 상대 위치의 변화를 예측하면 ACT가 그 값을 받아 7자유도 팔과 1자유도 평행 gripper를 움직인다. 10 Hz로 내보내는 명령은 Cartesian 좌표계의 말단 자세와 gripper 명령이다. 이 주기에서 100스텝은 10초 분량이다. 실제로 몇 스텝을 실행한 뒤 ACT가 다음 chunk를 예측하는지, 겹치는 구간의 예측을 어떻게 합치는지는 원문에 명시되지 않았다. [Fig. 2](https://arxiv.org/pdf/2612.30865v1#page=2) · [§§II-C, III-A](https://arxiv.org/pdf/2612.30865v1#page=3)

도넛이 접시에 놓인 장면이 마지막 사진이다. 로봇이 집게를 지정된 자리에 돌려놓아야 비로소 시행 한 번을 성공으로 센다. 채점 대상은 도구를 집고, 그 도구로 물체를 잡고, 옮기고, 접시에 내려놓고, 도구를 반환하는 다섯 단계다. 도중에 도넛을 떨어뜨려도 마지막 반환에 실패해도 똑같이 0점이다. 따라서 사진 네 장만으로는 이 시행의 최종 점수를 확정할 수 없다. [§III-C](https://arxiv.org/pdf/2612.30865v1#page=4) · [Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5)

## 검증 결과

### 상대 위치 정보는 언제 효과가 컸나

저자들은 한 물체를 두고 학습 집게마다 SpaceMouse로 시연을 18개씩 수집한 뒤 다른 물체를 옮기는 시연 하나를 더했다. ACT 세 모델에 같은 시연 55개를 주고 chunk 크기, 학습 스텝 수, optimizer 설정을 맞췄다. 학습 seed가 하나라 다시 학습해도 같은 결과가 나올지는 알기 어렵다. 저자들이 설계한 실물 시험에서는 집게 하나와 물체를 집고 놓는 위치 한 쌍을 조합할 때마다 세 번씩 실행했다. 보간 조건에서는 학습 위치 사이의 새로운 지점에서 물체를 집는다. 외삽 조건에는 학습 영역 밖의 지점과 접시와 물체의 자리를 바꾼 배치가 들어간다. [§II-C](https://arxiv.org/pdf/2612.30865v1#page=3) · [§III-B–D 및 Fig. 6](https://arxiv.org/pdf/2612.30865v1#page=4)

Image는 손목 영상과 proprioception을 쓴다. Image+Tac에는 이미 촉각 이력과 촉각 특징을 예측하는 head가 모두 있다. FAKP는 여기에 상부 영상의 keypoint, 촉각과의 cross-attention, 상대 위치를 예측하는 head를 더한다. 따라서 Image+Tac과의 비교로 확인할 수 있는 것은 이 구성을 함께 추가한 효과다. 각 요소가 따로 얼마나 기여했는지는 남아 있다.

{% assign positions = page.figures[3] %}
{% include paper-figure.html figure=positions lang="ko" %}

| 실물 로봇 · 전 과정 success rate | Image | Image+Tac | FAKP |
| --- | ---: | ---: | ---: |
| Train 1 · 학습 위치 | 85% | 95% | 100% |
| Test 3 · 보간 | 25% | 100% | 100% |
| Test 1 · 외삽 | 17% | 33% | 100% |
| Test 2 · 외삽 | 0% | 17% | 67% |
| Test 3 · 외삽 | 0% | 33% | 83% |

표의 값은 [Fig. 8](https://arxiv.org/pdf/2612.30865v1#page=4)의 막대 높이에서 읽은 근삿값이다. 각 막대는 위치 조건을 묶어 보여준다. 세 번이라는 반복 횟수는 개별 위치 쌍에 적용되므로 모든 막대의 분모를 3으로 둘 수는 없다. Test 3에서 촉각을 쓰는 두 policy는 보간 위치에서 동률이지만 외삽 위치에서는 약 50%p 차이가 난다. 집게가 뻣뻣하다는 사실만으로는 격차를 설명하기 어렵다. 닫는 데 드는 힘이 Train 2와 정확히 같은 0.35 kgf인 Test 2에서도 큰 격차가 나타난다. [Table I](https://arxiv.org/pdf/2612.30865v1#page=3) · [§IV-A](https://arxiv.org/pdf/2612.30865v1#page=5)

### 집게를 바꿀 때와 물체를 바꿀 때 무엇을 측정했나

{% assign tools = page.figures[4] %}
{% include paper-figure.html figure=tools lang="ko" %}

먼저 예측값이 도구 사이의 차이를 반영하는지 보자. Fig. 4는 force gauge 계측값과 학습 위치 한 곳에서 집게마다 다섯 번씩 얻은 파지력 예측값의 평균을 짝지었다. 가로축에는 ‘Compliance’라고 적혀 있지만 Table I에서 정의한 값은 집게가 완전히 닫힐 때 필요한 힘(kgf)이다. 값이 클수록 더 뻣뻣하다. Test 3의 파지력 예측값이 약 5.4 N으로 가장 높다. 여섯 집게를 전체적으로 보면 우상향하지만 쉽게 닫히는 세 집게 사이에서는 순서가 달라진다. 도구에 따라 예측값이 달라진다는 근거다. 물체에 전달한 힘을 얼마나 정확히 맞혔는지 보려면 그 힘을 별도로 재야 한다. [Table I 및 Fig. 4](https://arxiv.org/pdf/2612.30865v1#page=3)

다음은 Test 3로 새로운 물체도 옮길 수 있는지다. 모양과 질량을 함께 바꾼 별도 시험에서 저자들이 보고한 success rate는 Image 0%, FAKP 80%로 80%p 차이다. 이 집계의 총시행 수와 Image+Tac의 성공률은 제시하지 않았다. 여기서 80%는 물체를 바꾼 결과다. 앞서 본 약 83%는 물체를 집는 위치를 바꾼 결과다. [§IV-B 및 Fig. 12](https://arxiv.org/pdf/2612.30865v1#page=5)

{% assign forces = page.figures[5] %}
{% include paper-figure.html figure=forces lang="ko" %}

마지막으로 로봇이 얼마나 세게 쥐었는지 보자. 40 g 도넛에서 평균 파지력은 normal force만 쓸 때 약 11 N이었고, shear와 slip을 함께 넣으면 약 10 N이었다. 50 g 물체에서는 약 14.3 N에서 10.3 N으로 줄었다. 24 g 학습 물체의 기준값은 약 8.2 N이고 두 모델의 평균은 각각 12.5 N과 8.8 N이었다. 오차 막대는 표준편차다. 한 물체에 대한 기준값만으로 다른 물체를 안전하게 들 수 있는 최소 힘을 정하기는 어렵다. Normal force만 쓴 모델의 전 과정 성공률도 이 그림에서는 알 수 없다. [Fig. 13](https://arxiv.org/pdf/2612.30865v1#page=6)

성공률과 파지력을 함께 봐야 할 이유는 [UViP의 시뮬레이션에서 Gentle 지시를 줬을 때 성공률과 파지력이 함께 증가한 결과](/paper/p/2612.23979/)에서도 드러난다. [MuJoCo에서 slip에 대응하는 반사 제어를 평가한 연구](/paper/p/2612.25707/)는 추가로 힘을 가했을 때 물체를 찌그러뜨리지 않고 파지를 살린 비율을 따로 셌다. 이 사례들을 참고하면 도넛을 옮기는 실험에서도 각 시행의 성공 여부와 파지력, 옮긴 뒤 물체의 상태를 함께 기록할 수 있다.

### 핀셋과 다지 손으로 어디까지 확인했나

핀셋 실험에서는 더 작은 물체를 옮기는 시연 18개를 별도로 수집했다. 외삽 위치의 막대를 읽으면 Image 약 0%, Image+Tac 약 67%, FAKP 약 83%다. 막대별 총시행 수는 따로 적혀 있지 않다. 다지 손은 시연 8개를 썼고 손의 행동 공간은 8차원이다. 손목 카메라 없이 엄지·검지·중지 끝에 센서를 달았다. 다지 손의 새 위치 시험과 접시 두 종류를 바꾼 시험은 동작 장면으로 제시했다. [§III-E](https://arxiv.org/pdf/2612.30865v1#page=4) · [Fig. 11](https://arxiv.org/pdf/2612.30865v1#page=5) · [§IV-D 및 Figs. 14–16](https://arxiv.org/pdf/2612.30865v1#page=6)

저자들은 같은 시연 55개로 학습한 Diffusion Policy와 Feel the Force가 낯선 조건에서 전 과정을 마치는 일이 드물었다고 보고한다. 학습 데이터가 적고 keypoint를 추적할 때 도구와 물체가 자주 가린다는 점을 원인으로 짚었다. 외부 baseline 두 개의 정량 결과는 제시하지 않았다. 수치로 성능 차이를 판단할 근거가 가장 분명한 비교는 ACT 세 모델이다. [§IV-C](https://arxiv.org/pdf/2612.30865v1#page=5) · [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

## 추가 분석

도구를 바꿔 쓰는 기술을 학습할 때 필자는 집게가 닫히는 동안 어느 예측부터 빗나가는지 확인할 수 있도록 집게 끝의 움직임과 손끝 감각을 따로 예측하는 설계를 채택하겠다.

**한계(저자).** 실험 세션마다 집게가 gripper 안에 물린 깊이가 달라져서 같은 폭으로 gripper를 벌려도 집게 끝이 움직이는 거리가 달라졌다. [§IV-E](https://arxiv.org/pdf/2612.30865v1#page=6)

**확인 제안.** Keypoint와 촉각 이력은 동일하게 제공하고 학습 중 접촉 예측은 유지하되, ACT에 그 예측값을 전달하지 않는 모델과 전체 FAKP를 비교해 보자. 집게가 물린 깊이와 물체 위치를 맞춘 뒤 여러 seed에서 물체를 떨어뜨린 횟수와 최대 힘, 도구 반환까지 마친 비율을 기록하면 예측값을 ACT에 주는 효과를 따로 측정할 수 있다.
