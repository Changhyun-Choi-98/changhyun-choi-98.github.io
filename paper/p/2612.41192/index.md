---
layout: paper-brief
nav_exclude: true
section: paper
title: "One-shot contact-rich manipulation via keypoint-anchored retargeting"
description: "A VLM names two endpoint marks and geometry solves the 6-DoF map from one demonstration. Why did a 205 vs 136 lead over MOKA become 120 vs 115 on Gemma-3?"
paper_id: arxiv:2612.41192
permalink: /paper/p/2612.41192/
comment_id: paper-2612.41192
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Xinjian Deng", "Jianhua Liu", "Haozhe Wang", "Huishi Huang", "Hao Gong", "Marcelo H. Ang Jr."]
affiliations: ["Beijing Institute of Technology", "National University of Singapore"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41192v1
aliases: ["ALK", "Axis-Lateral Keypoint", "keypoint-anchored retargeting"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41192v1
  - label: Code
    url: https://github.com/ThoughtToTorque/alk-retarget-anon
summary: "ALK moves one demonstration to a new scene by having a VLM name the two marks at the ends of the object's axis and solving the 6-DoF transform in closed form. In simulation it completed 205 of 300 rollouts with Qwen3-VL-32B against 136 for a MOKA reimplementation, and the lead vanished with Gemma-3-27B-IT (120 against 115)."
summary_ko: "ALK는 VLM에게 물체 축 양 끝의 표식 두 개만 고르게 하고 6-DoF 변환은 closed-form으로 풀어, 시연 하나를 새 장면으로 옮긴다. Simulation에서 Qwen3-VL-32B로 300회 중 205회(MOKA 재구현 136회) 성공했지만, Gemma-3-27B-IT로 바꾸자 차이가 사라졌다(120회 대 115회)."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, topic.robot-manipulation, topic.contact-rich-manipulation, topic.3d-perception, contribution.method, contribution.empirical-analysis, family.vlm, trainstage.training-free, exposure.one-shot, object.rigid-object, goal.precision, goal.sample-efficiency, goal.interpretability, release.open-code, release.evaluation-code]
featured_tags: [exposure.one-shot, trainstage.training-free, family.vlm, topic.contact-rich-manipulation, control.admittance-control]
conditions:
  - label: "ALK with ground-truth discrete answers (ours_full) · robosuite 1.4.1 on MuJoCo · 5 tasks × 60 paired seeds · 243/300"
    source: "§§3, 5.1–5.2, Tables 1–2, Fig. 4"
    tags: [methodrole.proposed-method, trainstage.training-free, exposure.one-shot, inference.deterministic, taskgen.state-estimation, ablation.oracle-state, evalenv.simulation, sim.mujoco, envframework.robosuite, control.operational-space-control, execution.open-loop, scenario.tabletop, task.grasping, task.pouring, object.rigid-object, object.articulated-object, unseen.unseen-pose, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.significance-test, statistics.confidence-interval, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "ALK with Qwen3-VL-32B-Instruct naming the endpoint pair (ours_vlm) · same 5 tasks × 60 paired seeds · 205/300"
    source: "§§5.7–5.7.1, Tables 7–9, Fig. 9"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, probe.oracle-removal, evalenv.simulation, sim.mujoco, envframework.robosuite, control.operational-space-control, execution.open-loop, task.grasping, task.pouring, object.articulated-object, object.occlusion, unseen.unseen-pose, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "MOKA reimplementation (moka_real) · same Qwen3-VL-32B, scenes, seeds, executor and success checkers · 136/300"
    source: "§5.7.1, Table 9"
    tags: [methodrole.baseline, family.vlm, modelname.qwen3-vl, probe.matched-baseline, probe.error-analysis, evalenv.simulation, sim.mujoco, envframework.robosuite, execution.open-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "ReKep reimplementation (rekep_real) · VLM-written constraints over DINOv2 keypoints, one solve per rollout · 69/300"
    source: "§5.7.2, Table 10"
    tags: [methodrole.baseline, family.vlm, modelname.qwen3-vl, modelname.dinov2, agent.code-generation, probe.matched-baseline, probe.error-analysis, auditoutcome.failure-mode, evalenv.simulation, sim.mujoco, envframework.robosuite, execution.open-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Second model family · ALK with Gemma-3-27B-IT, every prompt, scene, seed, executor and checker frozen · 120/300"
    source: "§5.8, Tables 11–12"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.one-shot, probe.re-evaluation, auditoutcome.sensitivity, auditoutcome.negative-result, evalenv.simulation, sim.mujoco, envframework.robosuite, execution.open-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Second model family · MOKA 115/300 and ReKep 75/300 reimplementations with Gemma-3-27B-IT"
    source: "§5.8, Table 11"
    tags: [methodrole.baseline, family.vlm, probe.re-evaluation, probe.matched-baseline, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Offline endpoint-pair check against the best constant answer · 5 tasks × 60 scenes per model, no rollout"
    source: "§5.8, Table 12"
    tags: [methodrole.frozen-tool, family.vlm, modelname.qwen3-vl, taskgen.classification, protocol.offline-evaluation, probe.error-analysis, evalenv.simulation]
  - label: "Coordinate-interface ablation (coord_vlm) · same Qwen3-VL-32B asked for a pixel instead of an index · 5/120 against 95/120"
    source: "§5.7, Table 8, Fig. 9"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vlm, modelname.qwen3-vl, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Geometry-only ICP (icp, icp_centroid) and a position-only anchor with perfect marks (moka_oracle) · 160, 159 and 167 of 300"
    source: "§5.2, Table 2, Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, envframework.robosuite, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, statistics.confidence-interval, metric.success-rate, metric.pose-error]
  - label: "Upper bounds given ground-truth correspondences (gt_corr_procrustes, kp_fps4, kp_random4) · 263, 255 and 240 of 300"
    source: "§§5.1–5.2, 5.4, Tables 2 and 4"
    tags: [methodrole.baseline, ablation.oracle-state, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.pose-error]
  - label: "Conditioning-adaptive registration on pour · ±90° about the keypoint axis when the ratio is below 0.40 · 33/60 to 57/60"
    source: "§§3.7, 5.3, Table 3, Fig. 5"
    tags: [methodrole.proposed-method, probe.controlled-ablation, ablation.oracle-state, task.pouring, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.pose-error]
  - label: "Sensor-noise study · depth noise 0–6 mm crossed with mask erosion 0–4 px · 30 paired seeds, 7,200 rollouts"
    source: "§5.5, Table 6, Fig. 7"
    tags: [methodrole.ablation, probe.input-perturbation, probe.controlled-ablation, robust.sensor-noise, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Discrete-error injection · target-side answers corrupted at rates 0 to 1.0 · 5 tasks × 40 paired seeds per rate"
    source: "§§4.1, 5.6, Fig. 8"
    tags: [methodrole.proposed-method, probe.counterfactual-test, probe.error-analysis, ablation.oracle-state, evalenv.simulation, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.pose-error]
  - label: "Real UR3 · OnRobot RG2 gripper · RealSense L515 RGB-D · wrist F/T under admittance control · GPT-5.2 answers · 5 tasks × 10 rollouts · 34/50"
    source: "§§3.9, 6.1–6.2, Table 13, Figs. 11–12"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, access.api-access, trainstage.training-free, exposure.one-shot, datasource.robot-demonstrations, collectionmethod.kinesthetic-teaching, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, control.admittance-control, action.cartesian-twist, frame.robot-base-frame, scenario.tabletop, task.grasping, task.pouring, object.articulated-object, unseen.unseen-pose, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.measured, use.planner-input, stage.inference-only]
      - [site.wrist, modality.force-torque, signal.6d-wrench, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Real UR3 ablations · without registration (mean 0.46) and without compliance under position tracking (mean 0.62)"
    source: "§6.2, Table 13"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.without-force-torque, control.position-control, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real UR3 Mask+ICP baseline under pure position tracking · mean 0.40"
    source: "§§6.1–6.2, Table 13"
    tags: [methodrole.baseline, control.position-control, issue.baseline-fairness, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Cross-category transfer in simulation · one nut's demonstration on the other nut's scenes · 47/60 against 57/60 within category"
    source: "§5.9"
    tags: [methodrole.proposed-method, probe.stress-test, unseen.unseen-category, ablation.oracle-state, evalenv.simulation, protocol.closed-loop-rollout, statistics.significance-test, metric.success-rate, metric.pose-error]
  - label: "Cross-object stress test on the UR3 · drink-bottle demonstration retargeted to a bolt scene · 3/10"
    source: "§6.2.3"
    tags: [methodrole.proposed-method, probe.stress-test, unseen.unseen-category, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Released simulation study · runs headless without GPU, API key or dataset download · per-rollout records and prompts promised on acceptance"
    source: "Data availability; repository README at commit c1d3750"
    tags: [release.open-code, release.evaluation-code, release.simulator-assets, repro.seeds, repro.evaluation-script, repro.environment-spec, access.public-download, access.on-request]
figures:
  - image: /paper/p/2612.41192/images/alk-pipeline-overview.png
    alt:
      en: "Pipeline diagram with demonstration and target photos of a bolt, their SAM masks, a blue panel of numbered marks chosen by the VLM, and a grey band showing four keypoints, alignment, registration and execution."
      ko: "볼트의 시연·목표 장면 사진과 SAM mask, VLM이 번호 표식을 고르는 파란 패널, keypoint 네 개와 정렬·registration·실행을 보여 주는 회색 띠로 이루어진 pipeline 그림."
    caption:
      en: "Read from left to right. The blue panel is everything the VLM decides, here endpoint indices 4, 3 on the demonstration and 1, 2 on the target, plus two grasp regions. The photos number their markers from 0. The grey band is computed from the masked point cloud. In this bolt-loosening run the Chamfer distance falls from 10.7 mm at the closed-form pose to 7.3 mm after registration."
      ko: "왼쪽에서 오른쪽으로 읽는다. 파란 패널이 VLM이 정하는 전부로, 여기서는 시연의 끝점 번호 4·3, 목표 장면의 1·2와 grasp 영역 두 개다. 사진 속 표식은 0부터 번호를 매겼다. 회색 띠는 mask로 잘라 낸 point cloud에서 계산한다. 이 볼트 풀기 실행에서 Chamfer distance는 closed-form pose의 10.7 mm에서 registration 뒤 7.3 mm로 줄었다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.41192v1#page=4
  - image: /paper/p/2612.41192/images/alk-vlm-interfaces.png
    alt:
      en: "Three simulated views given to the VLM: a round nut with eight numbered marks, a cabinet door partly hidden by the robot arm with marks near its corners, and a table scene where a predicted pixel lies far from the nut."
      ko: "VLM에 준 simulation 영상 세 장. 번호 표식 여덟 개가 찍힌 둥근 너트, 로봇 팔에 일부 가려진 캐비닛 문과 모서리 근처의 표식, 예측한 픽셀이 너트에서 멀리 떨어진 탁자 장면."
    caption:
      en: "Blue marks the simulator's reference and red marks the answer of Qwen3-VL-32B. (a) On nut-loosen the model picks the same two marks in the opposite order, which the transform-based score accepts. (b) On box-open, with the arm in front of the door, it picks marks one corner off. (c) Asked for a pixel instead of an index under the original prompt, its reply lands 208 px from the grasp point."
      ko: "파란색은 simulator의 기준 답, 빨간색은 Qwen3-VL-32B의 답이다. (a) nut-loosen에서 모델은 같은 두 표식을 반대 순서로 골랐고, 변환으로 채점하면 정답이다. (b) box-open에서는 팔이 문을 가린 상태에서 모서리 하나씩 어긋난 표식을 골랐다. (c) 처음 prompt로 번호 대신 픽셀을 묻자 답이 grasp 점에서 208 px 떨어졌다."
    locator: "Fig. 9"
    source: https://arxiv.org/pdf/2612.41192v1#page=19
  - image: /paper/p/2612.41192/images/alk-sim-tasks-candidates.png
    alt:
      en: "Top row shows five simulated tasks with arrows for the required motion. Bottom row shows the camera crop for each task with the object mask outlined in blue and eight numbered candidate points."
      ko: "윗줄은 simulation 과제 다섯 개와 필요한 동작을 나타낸 화살표. 아랫줄은 과제별 카메라 영상을 확대한 것으로, 파란 선으로 두른 물체 mask와 번호가 붙은 후보 점 여덟 개가 보인다."
    caption:
      en: "The top row shows the motion each task requires. The bottom row is what perception receives for target seed 1000, with the eight numbered candidates the VLM chooses between. In a 256 × 256 render the masks range from 279 pixels for the can to 9,316 for the door."
      ko: "윗줄은 과제마다 필요한 동작이다. 아랫줄은 목표 장면 seed 1000에서 perception이 받는 영상이고, 번호가 붙은 여덟 점이 VLM이 고르는 후보다. 256 × 256 render에서 mask 크기는 캔 279픽셀부터 문 9,316픽셀까지 다르다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.41192v1#page=10
  - image: /paper/p/2612.41192/images/alk-adaptive-registration-pour.png
    alt:
      en: "Left panel: conditioning ratio of the demonstration keypoints for five tasks with a threshold line at 0.40 and pour alone below it. Right panel: scatter of initial against final rotation error on 60 pour seeds."
      ko: "왼쪽은 다섯 과제의 시연 keypoint conditioning ratio와 0.40 기준선으로, pour만 기준선 아래에 있다. 오른쪽은 pour seed 60개의 초기 회전 오차와 최종 회전 오차 산점도."
    caption:
      en: "(a) Pour alone falls below the 0.40 threshold, so the wider search runs on that task alone. (b) Each point is one pour seed. Grey points stay near the diagonal because fixed bounds cannot move a poor first estimate far. Orange points are the 24 seeds that the wider search turns from failure into success."
      ko: "(a) pour만 기준 0.40 아래여서 넓힌 탐색은 이 과제에서만 실행된다. (b) 점 하나가 pour seed 하나다. 고정 범위로는 나쁜 첫 추정을 멀리 옮길 수 없어서 회색 점은 대각선 근처에 머문다. 주황색 점은 넓힌 탐색으로 실패에서 성공으로 바뀐 seed 24개다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.41192v1#page=14
  - image: /paper/p/2612.41192/images/alk-ur3-rollouts.png
    alt:
      en: "Photo grid of five tasks on a UR3 arm in three stages each, approach, contact and completed action, for rim grasp, pour, carton opening, bottle-cap twisting and bolt loosening."
      ko: "UR3 팔의 다섯 과제를 approach, contact, 동작 완료의 세 단계로 찍은 사진 격자. 위에서부터 rim grasp, pour, carton opening, bottle-cap twisting, bolt loosening."
    caption:
      en: "One rollout per task on the UR3, in the authors' order of increasing precision demand. The grey line under each task name is the full pipeline's count out of ten rollouts: 8, 7, 7, 6 and 6."
      ko: "UR3에서 과제마다 rollout 하나를 보여 준다. 저자들이 요구 정밀도가 높아지는 순서로 배열했다. 과제 이름 아래 회색 글씨는 전체 pipeline이 10회 중 성공한 횟수로, 위에서부터 8, 7, 7, 6, 6회다."
    locator: "Fig. 12"
    source: https://arxiv.org/pdf/2612.41192v1#page=25
---

## At a Glance

- **Problem.** On a short-batch line a fixture is rebuilt every few days. The parts move by centimeters, the skill stays the same, and an engineer re-teaches the waypoints. A trained policy needs data that such a line never collects.
- **Contribution.** The pipeline takes one demonstration and trains nothing. A vision-language model (VLM) picks from numbered points drawn on the object, and geometry computes the rigid transform that carries the demonstrated tool poses into the new scene.
- **Novelty.** Choosing among marks comes from MOKA. The new part is the question. The model names the two marks at the ends of the object's axis, and those two indices are enough to solve a full 6-DoF pose in closed form.
- **Evidence.** In simulation with Qwen3-VL-32B the pipeline completed 205 of 300 rollouts. Reimplementations of MOKA and ReKep completed 136 and 69 on the same scenes. On a UR3 it completed 34 of 50 rollouts across five tasks.
- **Limitation.** With Gemma-3-27B-IT answering the same prompts, the lead over MOKA shrank to 120 against 115. The hardware study has ten rollouts per task and no VLM baseline.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Take the benchmark task the authors call nut-loosen. A round nut with a small handle tab sits on a peg. The robot has to grasp the handle and lift the nut at least 5 cm. The demonstration was recorded with the nut in one pose, and in the target scene the nut has a new position and yaw. The pipeline looks for a single rigid transform, `T_map`, that moves every demonstrated tool pose to where it belongs on the moved nut. Aligning the two point clouds is the easy half. A ring looks nearly the same after many rotations, so a purely geometric fit can settle on a pose that puts the handle on the wrong side. Which part of the nut corresponds to which is the only thing the model is asked. [§3.1][s31] · [§5.1][s51] · [Table 1][t1]

### What the model sees and answers

Each scene contributes one RGB-D image. In simulation this is a 256 × 256 render from a fixed camera, and the simulator's instance mask stands in for the GroundingDINO and SAM segmentation used on the robot. The pipeline clusters the pixel coordinates of the masked pixels that have valid depth into eight groups with k-means, using a fixed seed. Each group becomes one candidate, located at the 3D mean of its pixels. The candidates are drawn on a zoomed crop as numbered rings. Panel (a) below is the image for this task. [§3.3][s33] · [Fig. 9][fig9]

{% assign interfaces = page.figures[1] %}{% include paper-figure.html figure=interfaces lang="en" %}

The pipeline has five discrete variables. Two are the indices of the marks at the two ends of the object's main axis. One is a bit that says whether the two sides of that axis must be swapped to match the demonstration. Two more pick a coarse and a fine grasp region out of five each. With eight candidates that gives 8 × 7 × 2 × 5 × 5 = 2,800 admissible combinations. Everything else in the pipeline is a deterministic function of the chosen combination and the geometry. [§3.2][s32]

The released code for the four-task classification study shows how the question is worded. A fixed template tells the model it is looking at numbered candidate points and asks for a JSON object with 1-based indices. A fixed description per task says which physical features are the ends. For nut-loosen, `phi1` is the marker nearest the tip of the handle tab and `phi2` is the marker farthest from the handle, across the hole. The description ends with an instruction to always answer `phi3 = 0`. A reply that fails validation is sent back once with the error. The authors say the complete prompt and query records will follow on acceptance. [§3.5][s35] · [Prompt template][code-template] · [Task descriptions][code-prompts] · [Data availability][data]

The swap bit is fixed because the prompt shows a single target image, and that bit compares the target with a demonstration the model never sees. Pinning it to 0 is correct as long as the camera does not mirror the view between the two captures. The demonstration image is queried the same way, once per task, and a person checks that answer offline. One demonstration therefore also means one hand-written task description and one human check. [§3.5][s35] · [§5.7][s57]

Marker numbers carry no meaning across images. In the repository's sample run of this task (seed 1000, with the simulator's answers standing in for the model), the endpoints are markers 2 and 5 in the demonstration and markers 1 and 5 in the target. The log prints them 0-based. [Quickstart log][code-quickstart]

### From two indices to a rigid map

The two chosen candidates become keypoints `c1` and `c2`. The line through them in the image splits the mask into two sides, and the 3D mean of each side gives two more keypoints, `c3` and `c4`. If one side is empty the pipeline reports a perception failure. The authors call the four points Axis-Lateral Keypoints (ALK). The first two fix the direction of the axis and which end is which. The other two fix the rotation about that axis. Three ordered points that are not on one line already determine a pose, and the fourth makes the solution less sensitive to noise. [§3.4][s34] · [§4.2][s42]

With the same four points labeled in both scenes, the transform has a closed form. The orthogonal Procrustes (Kabsch) solution takes the rotation from a singular value decomposition of the 3 × 3 cross-covariance of the point pairs and the translation from their centroids. No learned feature or object model is involved. In the sample run this first estimate is 12.19° and 9.47 mm from the simulator's true transform. [§3.6][s36] · [Quickstart log][code-quickstart]

A bounded registration then refines it. The objective is the symmetric Chamfer distance between the mapped demonstration cloud and the target cloud, each subsampled to at most 2,000 points. The search may move at most ±15° about each rotation axis in 5° steps and ±20 mm along each translation axis in 10 mm steps. That grid holds 42,875 poses, but the solver runs a greedy coordinate descent over the six parameters for two passes, about 61 Chamfer evaluations. It never leaves the box and never accepts a worse pose. In the sample run the error falls to 4.88° and 4.72 mm, and the Chamfer distance from 5.23 mm to 4.28 mm. [§3.6][s36] · [Quickstart log][code-quickstart]

The bound is what keeps the answer meaningful. On a nearly symmetric object, two poses half a turn apart have almost the same Chamfer distance, so an unbounded fit can slide from one to the other. Here the model's answer selects the neighborhood and the refinement can only polish inside it. Given the same inputs the pipeline returns the same transform bit for bit. [§3.2][s32]

### Execution, and where it breaks

The grasp variables choose a region of the object, and the grasp point is the point of that region nearest to the mapped demonstration grasp. The offset, 2.02 mm in the sample run, shifts every waypoint. A paired ablation found no evidence that this correction helps (243 against 241 of 300 rollouts), so the authors leave it out of the recommended simulated configuration and keep it on the robot. The robot pipeline picks the grasp point by a different rule, the mean of the ten points nearest the center of the chosen region, and the two rules were not compared. [§3.8][s38] · [§5.2][s52]

A demonstration is three synchronized RGB-D keyframes with tool-center-point poses, for approach, pre-grasp and post-action. The keypoints are extracted at the pre-grasp frame and `T_map` moves all three poses. In simulation robosuite's operational-space controller executes them. The sample run takes 306 control steps and the nut is lifted. Vision is not consulted again after the transform is computed. [§3.9][s39] · [§5.1][s51] · [Quickstart log][code-quickstart]

On the UR3 the same waypoints run under admittance control. The commanded twist is the sum of a tracking term, proportional to the pose error, and the velocity of a virtual mass and damper pushed by the wrench measured at the wrist. There is no stiffness term, and the reference is re-anchored at each waypoint. The released settings use a 125 Hz loop, translational virtual masses of 3.0, 3.0 and 2.0 kg with damping of 50 N·s/m, and a waypoint tolerance of 2 mm and 0.02 rad held for 0.5 s. [§3.9][s39] · [Controller settings][code-control]

Four branches lead away from the successful run.

**A reply in the other order.** On nut-loosen the index that Qwen3-VL-32B gave as the first endpoint matched the simulator's reference in 1 of 30 scenes, because the reference numbers the two ends the other way round. Scored by the transform the answer induces, 26 of 30 were correct, and 27 of 30 rollouts succeeded against 28 with reference answers. [Table 7][t7] · [Table 8][t8]

**A wrong pair.** The closed-form pose then lands in a different neighborhood and the bounded search cannot leave it. The authors corrupted target-side answers at set rates. On the three tasks without symmetry, uncorrupted runs had a 90th-percentile rotation error of at most 8.4°, and corrupted runs had medians of 163–177°. Only 52 of 371 corrupted rollouts still succeeded, and none of 69 on box-open. [§5.6][s56]

**An object that looks the same after a half turn.** The pour vessel is an elongated box. A single target image does not show which end matches the demonstration's first endpoint, so with a real model the transform comes out flipped by 180° on about half the seeds. [§3.5][s35] · [§5.7.1][s571]

**A slender object.** When the four keypoints are close to one line, the rotation about the axis is poorly determined and the first estimate can be off by more than 15°. A later extension computes the ratio (σ2 + σ3)/σ1 from the singular values of the demonstration's centered keypoints. Below 0.40 it widens the search about the keypoint axis to ±90°, in 15° coarse steps followed by the usual refinement. This stage was added after the robot study and is tested in simulation alone. [§3.7][s37]

The pipeline can also check its own scope before it moves. Two lengths come directly from the four keypoints, the distance between the endpoints and the distance of the lateral points from the axis. Among six benchmark objects the three symmetric ones had the smallest lateral distances, with medians of 1.13–1.20 cm against 2.06–12.90 cm for the rest, so a 1.5 cm check separates them. [§4.2][s42] · [§5.9][s59]

## Evidence

The benchmark has five tasks in robosuite 1.4.1 on MuJoCo, built as geometric analogues of the hardware tasks. They are nut-loosen, cap-twist (turn a square nut 45° in place), rim-grasp (lift a can by its rim), box-open (swing a cabinet door) and pour (tilt an elongated vessel 75°). Success is read from the simulator's object state after the rollout. Pour also checks orientation, so a vessel lifted the wrong way round fails. Every method runs on the same 60 target scenes per task, and comparisons use exact McNemar tests with Holm correction. The simulated scenes use ground-truth masks and no admittance controller, so they say nothing about SAM errors or compliance. [§5.1][s51] · [Table 1][t1]

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="en" %}

| Setting and sample | Comparison and what stays fixed | Result |
| --- | --- | --- |
| Simulation, 5 tasks × 60 paired seeds, ground-truth discrete answers | ALK (`ours_full`) against dense ICP and against a position-only anchor with perfect marks (`moka_oracle`) | **243/300** against 160/300 and 167/300. Two baselines given ground-truth correspondences reach 263/300 and 255/300. [Table 2][t2] |
| Simulation, same seeds, Qwen3-VL-32B-Instruct answers | ALK (`ours_vlm`), MOKA reimplementation (`moka_real`) and ReKep reimplementation (`rekep_real`) with the same model, scenes, executor and success checkers | **205/300**, 136/300 and 69/300. Against MOKA the discordant pairs split 107 to 38 (p = 8.6 × 10⁻⁹). [Table 9][t9] · [Table 10][t10] |
| Simulation, same seeds, Gemma-3-27B-IT answers | The same three arms with every prompt, scene, seed, executor and checker frozen | **120/300**, 115/300 and 75/300. ALK against MOKA gives p = 0.66. [Table 11][t11] |
| Offline queries, 5 tasks × 60 scenes per model, no rollout | Share of scenes where the model names the correct unordered endpoint pair, against the best constant answer of 0.09 | Qwen **108/300 = 0.36**, above the constant on all five tasks. Gemma **35/300 = 0.12**, at or below it on two of five. [Table 12][t12] |
| Simulation, pour, 60 paired seeds, ground-truth answers | Fixed ±15° bound against a bound widened to ±90° about the keypoint axis | **33/60 → 57/60**, with 24 seeds gained and none lost (p = 1.2 × 10⁻⁷). The other four tasks are bit-identical. [Table 3][t3] |
| Real UR3 with RG2 gripper, L515 RGB-D camera and wrist F/T sensor, 5 tasks × 10 rollouts, GPT-5.2 answers | Full pipeline, no registration, no compliance, and Mask+ICP under position tracking | Mean success **0.68** (34/50), 0.46, 0.62 and 0.40. [Table 13][t13] |

**Ground-truth answers isolate the geometry.** Dense ICP reaches 160 of 300. On the two nut tasks it converges to the wrong rotation of a nearly symmetric ring and succeeds on 14–20 of 60 seeds. A mark anchor with perfect pixel marks reaches 167 of 300 and collapses to 6 of 60 on cap-twist, because a point gives a position and no rotation. ALK is not the best geometric stack in the table. Two baselines that receive ground-truth correspondences score 263 and 255, and the authors state that they place third. Their claim is narrower. A few countable answers can supply the correspondences those baselines get for free. [§5.2][s52] · [Table 2][t2]

**With Qwen3-VL-32B the lead comes from orientation.** The MOKA reimplementation follows the published design, with contour marks, a grasp mark and a function mark, and no registration. The table below gives the per-task counts. Two diagnostics explain the gap. MOKA's mark choice matched the reference in 62 of 300 scenes, at or below the best constant answer on four of five tasks. The direction it derives from two marks had a median yaw error of 45–162°, against 3.7–5.7° for ALK on the three well-conditioned tasks. The authors document fifteen adaptations of MOKA to the simulator and say most of them favor MOKA. [§5.7.1][s571] · [Table 9][t9]

| Task (60 paired seeds each) | ALK, Qwen3-VL-32B | ALK, Gemma-3-27B | MOKA, Qwen3-VL-32B | MOKA, Gemma-3-27B |
| --- | --- | --- | --- | --- |
| nut-loosen | 50/60 | 29/60 | 34/60 | 35/60 |
| cap-twist | 48/60 | 13/60 | 4/60 | 5/60 |
| rim-grasp | 58/60 | 55/60 | 58/60 | 53/60 |
| pour | 17/60 | 16/60 | 30/60 | 21/60 |
| box-open | 32/60 | 7/60 | 10/60 | 1/60 |
| Pooled | 205/300 | 120/300 | 136/300 | 115/300 |

**ReKep fails at writing the correspondences.** In the ReKep reimplementation the model writes constraint functions over keypoints proposed from DINOv2 features, and ReKep's own optimizer solves them once per rollout. Of 600 authoring queries, 598 produced runnable programs. Of the 231 failed rollouts, 169 had constraints that exclude the true pose. Only 19–59% of the keypoint pairs the model declared across the two images were correct, typically because it assumed that the same index means the same point in both. With ground-truth correspondences the same constraint structure reaches 208 of 300. The single solve is a concession to the paired protocol, since the published ReKep re-solves during execution. [§5.7.2][s572] · [Table 10][t10]

**Asking for coordinates fails outright.** On four tasks with 30 scenes each, the same Qwen model asked for a pixel instead of an index completed 5 of 120 rollouts, against 95 for index selection. Its median error was 31 px. [§5.7][s57] · [Table 8][t8]

**The model swap sets the scope of the claim.** For Gemma-3-27B-IT the authors froze every prompt, scene, seed, executor setting and success checker and changed the model alone. ALK fell from 205 to 120 rollouts, losing 99 scenes and gaining 14 (p = 6.1 × 10⁻¹⁷). MOKA moved from 136 to 115 and ReKep from 69 to 75. The offline numbers show why. Qwen named the correct endpoint pair in 108 of 300 scenes, four times the best constant answer. Gemma did so in 35, 1.3 times that constant, and was no better than it on nut-loosen and box-open. The mapping stage accounts for 177 of ALK's 180 failures with Gemma, and the median rotation error on cap-twist rose from 4° to 142°. MOKA changed less because its position-only mapping barely uses the answer, which the authors decline to call robustness. The 23-point lead therefore belongs to the pairing of this question with Qwen. The interface alone does not produce it. [§5.8][s58] · [Table 11][t11] · [Table 12][t12]

**What transfers is the check.** Endpoint-pair accuracy and its margin over the best constant answer take about 60 queries per task and need no simulator or robot. In this study that measurement separated the two models before any rollout. [§5.8][s58]

{% assign pour = page.figures[3] %}{% include paper-figure.html figure=pour lang="en" %}

**Pour separates two failures.** With ground-truth answers and fixed bounds, pour succeeds on 33 of 60 seeds. The 24 seeds that the wider search rescues started with a median rotation error of 57.9°, outside the ±15° box, and ended at 22.7°. Success rises to 57 of 60 while the other four tasks stay identical. With Qwen's answers the same change gives 206 of 300 against 205. The wider search repairs a poor first estimate within ±90°. It does not repair a half-turn flip caused by naming the ends in the wrong order, which is why MOKA wins pour 30 to 17. The 0.40 threshold was calibrated on the same five objects it is tested on. [§5.3][s53] · [Table 3][t3] · [§5.7.1][s571]

**The robot study is a pilot.** The platform is a UR3 arm with an OnRobot RG2 parallel-jaw gripper, an Intel RealSense L515 RGB-D camera and a six-axis force/torque sensor at the wrist. Keypoints are expressed in the robot base frame through a fixed hand-eye calibration. GroundingDINO and SAM produce the mask. When text grounding cannot isolate the object, as with a bolt head flush with a plate, the VLM also picks one of 60 SAM proposals. GPT-5.2 answers the questions through its public API, so these rates cannot be read against the simulated ones. Each of five tasks was run ten times with random object placement and fixed registration bounds, and outcomes were scored at execution time from one camera view. [§3.3][s33] · [§6.1][s61] · [§6.3][s63]

{% assign robot = page.figures[4] %}{% include paper-figure.html figure=robot lang="en" %}

The full pipeline succeeded 8, 7, 7, 6 and 6 times on rim grasp, pour, carton opening, bottle-cap twisting and bolt loosening. Of the 16 failures, the authors attribute 5 to a wrong discrete answer, 8 to residual misalignment, mostly on the cap and bolt, and 3 to slip or jamming during contact. Removing registration lowered mean success from 0.68 to 0.46. Removing compliance lowered it to 0.62, a difference of three rollouts. The Mask+ICP baseline scored 0.40, but it ran under position tracking while the full system ran under admittance control. The authors therefore treat the ordering as a pilot observation. A demonstration on a drink bottle retargeted to a bolt scene succeeded 3 times in 10. [§6.2][s62] · [Table 13][t13] · [§6.3][s63]

## Further Analysis

The paper targets a narrow problem. One rigid object has moved, there is no data to train on, and the tool has to arrive within millimeters. The design worth carrying to other work is how the question for the model was chosen. Its answer is a pair of integers that can be counted, corrupted on purpose and compared with a constant guess, and everything after the answer is deterministic. That structure let the authors trace their loss with Gemma to the answer instead of the geometry. [§4.1][s41] · [§7][s7]

Two published neighbors make different choices. [VSAP](/paper/p/2612.36946/) also starts from one demonstration per task and trains nothing, but its fixed controller measures image features again every 50 ms. ALK looks once and leaves the remaining error to the force loop. [DOPER](/paper/p/2611.32846/) trains a network per object from a known model so that every keypoint has an identity before the pose is solved, and swapped identities change its rotation too. ALK has no object model and asks a VLM for the identity of two points.

**Limitation (authors).** The wider search for slender objects was validated in simulation alone, with a threshold calibrated on the five objects it was tested on. The half-turn ambiguity on two-fold symmetric objects is unresolved by design. The simulator has no admittance controller, so the evidence for compliance is a three-rollout difference on hardware. The demonstration-side answer is a single point of failure that a person verifies. [Limitations, §7][limits] · [§6.3][s63]

**Limitation (my reading).** The endpoint question is not generic. The released task descriptions tell the model which physical features count as the two ends, and the setup notes say prompts and decoding parameters were selected on non-evaluation scenes before being frozen. Gemma then received those prompts unchanged. The tie in Table 11 therefore measures one wording on a second model. It cannot separate a model that fails to ground the question from one that needs different wording or marker rendering. The paper also reports no endpoint-pair accuracy for GPT-5.2 on the robot scenes, so its own pre-deployment check is not shown for the model used on hardware. [Task descriptions][code-prompts] · [VLM setup notes][code-vlm] · [§6.1][s61]

**Proposed check.** Repeat the prompt-selection phase separately for Gemma on the same non-evaluation scenes, then rerun the offline endpoint-pair measurement on the 5 × 60 scenes against the best constant answer. If accuracy stays near 0.12, the grounding explanation stands. If it approaches the 0.36 measured for Qwen, the tie reflects prompt transfer and the paired rollouts are worth repeating.

### Related Papers

- [How Dataset as Policy reuses demonstrated cap-twisting motions without training, placing them with stereo vision and checking the contact by touch](/paper/p/2612.14378/)
- [How Contact Trajectory Prompting turns one demonstration into a contact prompt that a trained policy queries with live fingertip wrench](/paper/p/2610.18848/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 소량 생산 라인에서는 며칠마다 fixture를 다시 짠다. 부품 위치는 몇 cm씩 달라지지만 작업은 같아서, 엔지니어가 waypoint를 다시 가르치는 데 시간이 든다. Policy를 학습할 데이터는 이런 라인에 쌓이지 않는다.
- **기여.** 시연 하나만 쓰고 아무것도 학습하지 않는다. Vision-language model(VLM)은 물체 위에 번호를 붙여 그린 점 가운데 몇 개를 고르고, 시연의 tool pose를 새 장면으로 옮기는 강체 변환은 기하 계산으로 구한다.
- **Novelty.** 표식 가운데서 고르게 하는 방식은 MOKA에서 왔다. 새로운 것은 질문이다. 모델이 물체 축의 양 끝에 있는 표식 두 개를 말하면, 그 번호 두 개만으로 6-DoF pose 전체를 closed-form으로 풀 수 있다.
- **검증.** Simulation에서 Qwen3-VL-32B를 쓰면 rollout 300회 중 205회 성공했다. 같은 장면에서 MOKA와 ReKep 재구현은 136회와 69회였다. 실물 UR3에서는 다섯 과제 50회 중 34회 성공했다.
- **한계.** 같은 prompt에 Gemma-3-27B-IT가 답하게 하자 MOKA와의 차이가 120회 대 115회로 줄었다. 실물 실험은 과제당 10회이고 VLM baseline이 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

저자들이 nut-loosen이라고 부르는 benchmark 과제를 따라가 보자. 작은 손잡이 돌기가 달린 둥근 너트가 peg에 끼워져 있다. 로봇은 손잡이를 잡고 너트를 5 cm 이상 들어 올려야 한다. 시연은 너트가 한 자세로 놓였을 때 기록했고, 목표 장면에서는 너트의 위치와 yaw가 달라져 있다. Pipeline이 찾는 것은 강체 변환 `T_map` 하나다. 이 변환을 시연의 tool pose마다 적용하면 옮겨진 너트에 맞는 pose가 나와야 한다. 두 point cloud를 겹치는 일은 쉬운 절반이다. 고리 모양은 여러 각도로 돌려도 거의 똑같아 보이므로, 기하만으로 맞추면 손잡이가 반대편에 놓인 pose에 수렴할 수 있다. 너트의 어느 부분이 어느 부분에 대응하는지가 모델에게 묻는 유일한 내용이다. [§3.1][s31] · [§5.1][s51] · [Table 1][t1]

### 모델이 보는 것과 답하는 것

장면마다 RGB-D 영상 한 장을 쓴다. Simulation에서는 고정 카메라의 256 × 256 render이고, 실물에서 쓰는 GroundingDINO와 SAM의 segmentation 대신 simulator의 instance mask를 쓴다. Pipeline은 mask 안에서 depth가 유효한 픽셀의 좌표를 고정 seed의 k-means로 여덟 묶음으로 나눈다. 묶음마다 픽셀의 3D 평균 위치에 후보 하나가 생긴다. 후보는 확대한 영상 위에 번호가 붙은 고리로 그려진다. 아래 그림의 (a)가 이 과제의 영상이다. [§3.3][s33] · [Fig. 9][fig9]

{% assign interfaces = page.figures[1] %}{% include paper-figure.html figure=interfaces lang="ko" %}

이산 변수는 다섯 개다. 둘은 물체 주축의 양 끝에 있는 표식의 번호다. 하나는 시연과 맞추려면 축의 양쪽 측면을 맞바꿔야 하는지를 나타내는 bit다. 나머지 둘은 각각 다섯 개 가운데 coarse grasp 영역과 fine grasp 영역을 고른다. 후보가 여덟 개이므로 허용되는 조합은 8 × 7 × 2 × 5 × 5 = 2,800가지다. Pipeline의 나머지는 모두 고른 조합과 기하에서 결정론적으로 정해진다. [§3.2][s32]

네 과제의 분류 실험에 쓴 공개 코드에서 질문의 실제 문구를 볼 수 있다. 고정 template은 모델에게 번호가 붙은 후보 점을 보고 있다고 알리고 1부터 세는 번호를 담은 JSON을 요구한다. 과제마다 고정된 설명이 어떤 부위가 양 끝인지 정한다. nut-loosen에서 `phi1`은 손잡이 돌기 끝에 가장 가까운 표식, `phi2`는 구멍 건너편에서 손잡이와 가장 먼 표식이다. 설명은 항상 `phi3 = 0`으로 답하라는 지시로 끝난다. 형식 검사를 통과하지 못한 답은 오류 내용과 함께 한 번 다시 묻는다. 저자들은 전체 prompt와 질의 기록을 게재 확정 후 공개하겠다고 밝혔다. [§3.5][s35] · [Prompt template][code-template] · [과제별 설명][code-prompts] · [Data availability][data]

Swap bit를 고정하는 이유는 prompt가 목표 장면 영상 한 장만 보여 주기 때문이다. 이 bit는 목표 장면을 모델이 보지 못한 시연과 비교해야 정할 수 있다. 두 촬영 사이에 카메라가 영상을 좌우로 뒤집지 않는 한 0이 옳다. 시연 영상에도 같은 방식으로 과제당 한 번 질문하고, 그 답은 사람이 사전에 확인한다. 따라서 시연 하나에는 사람이 쓴 과제 설명 하나와 사람의 확인 한 번이 함께 들어 있다. [§3.5][s35] · [§5.7][s57]

표식 번호의 의미는 영상이 바뀌면 이어지지 않는다. 저장소의 예시 실행(이 과제의 seed 1000, 모델 대신 simulator의 정답 사용)에서 끝점은 시연에서 2번과 5번, 목표 장면에서 1번과 5번 표식이다. 로그에는 0부터 센 번호로 찍힌다. [Quickstart 로그][code-quickstart]

### 번호 두 개에서 강체 변환까지

고른 두 후보가 keypoint `c1`, `c2`가 된다. 영상에서 두 점을 지나는 직선이 mask를 양쪽으로 나누고, 각 쪽 픽셀의 3D 평균이 나머지 두 keypoint `c3`, `c4`가 된다. 한쪽이 비면 pipeline은 perception 실패로 보고한다. 저자들은 이 네 점을 Axis-Lateral Keypoint(ALK)라고 부른다. 앞의 두 점은 축의 방향과 어느 쪽이 어느 끝인지를 정한다. 뒤의 두 점은 축 둘레의 회전을 정한다. 한 직선 위에 있지 않고 순서가 정해진 세 점이면 pose가 결정되며, 네 번째 점은 해가 noise에 덜 민감해지게 한다. [§3.4][s34] · [§4.2][s42]

두 장면에서 같은 네 점에 같은 이름이 붙으면 변환은 closed-form으로 나온다. Orthogonal Procrustes(Kabsch) 해는 점 쌍의 3 × 3 cross-covariance를 singular value decomposition해 회전을 얻고, 두 중심을 맞춰 이동을 얻는다. 학습된 feature나 물체 모델은 쓰지 않는다. 예시 실행에서 이 첫 추정은 simulator의 실제 변환과 12.19°, 9.47 mm 차이가 났다. [§3.6][s36] · [Quickstart 로그][code-quickstart]

다음으로 bounded registration이 이 추정을 다듬는다. 목적 함수는 변환한 시연 cloud와 목표 cloud 사이의 symmetric Chamfer distance이고, 각 cloud는 최대 2,000점으로 줄여 쓴다. 탐색은 회전축마다 ±15°를 5° 간격으로, 이동축마다 ±20 mm를 10 mm 간격으로만 움직일 수 있다. 이 격자에는 pose가 42,875개 있지만, solver는 여섯 parameter에 대해 greedy coordinate descent를 두 번 돌며 Chamfer를 61번쯤 계산한다. 탐색은 이 범위를 벗어나지 않고 더 나쁜 pose를 받아들이지 않는다. 예시 실행에서 오차는 4.88°, 4.72 mm로, Chamfer distance는 5.23 mm에서 4.28 mm로 줄었다. [§3.6][s36] · [Quickstart 로그][code-quickstart]

이 범위 제한이 답의 의미를 지킨다. 거의 대칭인 물체에서는 반 바퀴 떨어진 두 pose의 Chamfer distance가 거의 같아서, 제한 없는 정합은 한쪽에서 다른 쪽으로 넘어갈 수 있다. 여기서는 모델의 답이 탐색할 근방을 고르고 registration은 그 안에서만 다듬는다. 입력이 같으면 pipeline은 bit 단위까지 같은 변환을 낸다. [§3.2][s32]

### 실행, 그리고 어긋나는 지점

Grasp 변수가 물체의 한 영역을 고르고, 그 영역에서 변환된 시연 grasp 위치에 가장 가까운 점이 grasp 점이 된다. 두 위치의 차이(예시 실행에서 2.02 mm)만큼 모든 waypoint를 옮긴다. 같은 seed로 비교한 ablation에서는 이 보정이 도움이 된다는 증거가 없었다(rollout 300회 중 243회 대 241회). 그래서 저자들은 권장 simulation 구성에서 이 보정을 빼고 실물 pipeline에는 남겨 두었다. 실물 pipeline은 grasp 점을 다른 규칙으로 정한다. 고른 영역의 중심에 가장 가까운 점 10개의 평균을 쓰며, 두 규칙을 비교한 실험은 없다. [§3.8][s38] · [§5.2][s52]

시연은 시간을 맞춘 RGB-D keyframe 세 장과 각 시점의 tool center point pose로 이루어진다. 세 시점은 approach, pre-grasp, post-action이다. Keypoint는 pre-grasp 장면에서 뽑고, `T_map`이 세 pose를 모두 옮긴다. Simulation에서는 robosuite의 operational-space controller가 이를 실행한다. 예시 실행은 control step 306번이 걸렸고 너트가 들렸다. 변환을 계산한 뒤에는 영상을 다시 보지 않는다. [§3.9][s39] · [§5.1][s51] · [Quickstart 로그][code-quickstart]

UR3에서는 같은 waypoint를 admittance control로 실행한다. 명령 twist는 pose 오차에 비례하는 tracking 항과, 손목에서 측정한 wrench가 미는 가상 mass-damper의 속도를 더한 값이다. Stiffness 항은 없고 기준 pose는 waypoint마다 다시 잡는다. 공개된 설정은 125 Hz loop, 병진 방향 가상 질량 3.0·3.0·2.0 kg과 damping 50 N·s/m이며, 오차가 2 mm와 0.02 rad 아래로 0.5초 유지되면 waypoint에 도달했다고 본다. [§3.9][s39] · [제어기 설정][code-control]

성공한 실행에서 벗어나는 갈래는 네 가지다.

**순서가 반대인 답.** nut-loosen에서 Qwen3-VL-32B가 첫 끝점으로 답한 번호는 30개 장면 중 1개에서만 simulator의 기준 답과 같았다. 기준 답이 두 끝에 번호를 반대로 매기기 때문이다. 답이 만드는 변환으로 채점하면 30개 중 26개가 맞았고, rollout은 30회 중 27회 성공했다. 기준 답을 쓰면 28회였다. [Table 7][t7] · [Table 8][t8]

**틀린 쌍.** 이때는 closed-form pose가 다른 근방에 놓이고 bounded 탐색은 거기서 나올 수 없다. 저자들은 목표 장면 쪽 답을 정해진 비율로 일부러 망가뜨렸다. 대칭이 없는 세 과제에서 정상 실행의 회전 오차는 90번째 백분위수가 8.4° 이하였고, 망가뜨린 실행의 중앙값은 163–177°였다. 망가뜨린 rollout 371회 중 52회만 성공했고, box-open에서는 69회 중 한 번도 성공하지 못했다. [§5.6][s56]

**반 바퀴 돌려도 같아 보이는 물체.** Pour의 용기는 길쭉한 상자다. 목표 영상 한 장으로는 어느 끝이 시연의 첫 끝점에 해당하는지 알 수 없어서, 실제 모델을 쓰면 seed의 절반가량에서 변환이 180° 뒤집힌다. [§3.5][s35] · [§5.7.1][s571]

**가늘고 긴 물체.** 네 keypoint가 거의 한 직선에 놓이면 축 둘레의 회전이 잘 정해지지 않아, 첫 추정이 15° 넘게 틀릴 수 있다. 나중에 추가된 확장은 시연 keypoint를 중심에 맞춘 뒤 singular value로 (σ2 + σ3)/σ1을 계산한다. 이 값이 0.40보다 작으면 keypoint 축 둘레의 탐색을 ±90°로 넓혀 15° 간격으로 훑고, 이어서 기본 registration을 실행한다. 이 단계는 실물 실험 뒤에 추가되어 simulation에서만 검증했다. [§3.7][s37]

Pipeline은 움직이기 전에 자신의 적용 범위도 점검할 수 있다. 두 끝점 사이의 거리와, 측면 점이 축에서 떨어진 거리는 keypoint 네 개에서 바로 나온다. Benchmark의 여섯 물체 가운데 대칭인 세 물체의 측면 거리가 가장 작았다. 중앙값이 1.13–1.20 cm였고 나머지는 2.06–12.90 cm였으므로, 1.5 cm 기준이면 둘을 가를 수 있다. [§4.2][s42] · [§5.9][s59]

## 검증 결과

Benchmark는 MuJoCo 기반 robosuite 1.4.1의 다섯 과제이고, 실물 과제와 기하가 닮도록 만들었다. nut-loosen, cap-twist(사각 너트를 제자리에서 45° 돌리기), rim-grasp(캔의 rim을 잡아 들기), box-open(캐비닛 문 열기), pour(길쭉한 용기를 75° 기울이기)다. 성공 여부는 rollout이 끝난 뒤 simulator의 물체 상태로 판정한다. Pour는 방향도 확인하므로 용기를 거꾸로 돌려 들면 실패다. 모든 방법은 과제당 같은 목표 장면 60개에서 실행하고, 비교에는 exact McNemar test와 Holm 보정을 쓴다. Simulation 장면은 ground-truth mask를 쓰고 admittance controller가 없으므로, SAM의 오류나 compliance에 대해서는 아무것도 말해 주지 않는다. [§5.1][s51] · [Table 1][t1]

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="ko" %}

| 환경과 표본 | 비교 조건과 고정한 것 | 결과 |
| --- | --- | --- |
| Simulation, 5과제 × paired seed 60개, 이산 변수에 ground-truth 답 사용 | ALK(`ours_full`)와 dense ICP, 완벽한 표식을 받은 위치 전용 anchor(`moka_oracle`) | **243/300** 대 160/300, 167/300. Ground-truth correspondence를 받은 두 baseline은 263/300과 255/300이다. [Table 2][t2] |
| Simulation, 같은 seed, Qwen3-VL-32B-Instruct가 답함 | ALK(`ours_vlm`), MOKA 재구현(`moka_real`), ReKep 재구현(`rekep_real`). 모델, 장면, 실행기, 성공 판정이 같다 | **205/300**, 136/300, 69/300. MOKA와 결과가 갈린 쌍은 107 대 38이다(p = 8.6 × 10⁻⁹). [Table 9][t9] · [Table 10][t10] |
| Simulation, 같은 seed, Gemma-3-27B-IT가 답함 | 같은 세 방법. Prompt, 장면, seed, 실행기, 판정을 모두 고정 | **120/300**, 115/300, 75/300. ALK와 MOKA의 비교는 p = 0.66이다. [Table 11][t11] |
| Offline 질의, 모델당 5과제 × 60장면, rollout 없음 | 모델이 순서와 무관하게 올바른 끝점 쌍을 말한 장면의 비율. 가장 좋은 상수 답 0.09와 비교 | Qwen **108/300 = 0.36**, 다섯 과제 모두 상수 답보다 높다. Gemma **35/300 = 0.12**, 다섯 중 두 과제에서 상수 답 이하다. [Table 12][t12] |
| Simulation, pour, paired seed 60개, ground-truth 답 사용 | 고정 범위 ±15°와 keypoint 축 둘레를 ±90°로 넓힌 범위 | **33/60 → 57/60**. Seed 24개를 얻고 잃은 것은 없다(p = 1.2 × 10⁻⁷). 나머지 네 과제는 bit 단위까지 같다. [Table 3][t3] |
| 실물 UR3, RG2 gripper, L515 RGB-D 카메라, 손목 F/T 센서, 5과제 × 10회, GPT-5.2가 답함 | 전체 pipeline, registration 제거, compliance 제거, position tracking으로 실행한 Mask+ICP | 평균 성공률 **0.68**(34/50), 0.46, 0.62, 0.40. [Table 13][t13] |

**Ground-truth 답을 쓰면 기하만 비교할 수 있다.** Dense ICP는 300회 중 160회에 그친다. 두 너트 과제에서는 거의 대칭인 고리의 틀린 회전으로 수렴해 60개 seed 중 14–20개만 성공한다. 픽셀 표식이 완벽한 anchor는 300회 중 167회이고 cap-twist에서는 60회 중 6회로 무너진다. 점 하나는 위치만 주고 회전은 주지 않기 때문이다. ALK가 이 표에서 가장 좋은 기하 방법인 것은 아니다. Ground-truth correspondence를 받는 두 baseline이 263회와 255회를 기록했고, 저자들은 자신들이 3위라고 적었다. 저자들의 주장은 그보다 좁다. 셀 수 있는 답 몇 개로, 그 baseline들이 그냥 받는 correspondence를 얻을 수 있다는 것이다. [§5.2][s52] · [Table 2][t2]

**Qwen3-VL-32B에서는 방향 추정이 차이를 만든다.** MOKA 재구현은 발표된 설계를 따른다. Contour 표식, grasp 표식, function 표식을 쓰고 registration은 없다. 과제별 횟수는 아래 표에 있다. 두 가지 진단이 이 차이를 설명한다. MOKA의 표식 선택은 300개 장면 중 62개에서 기준과 같았고, 다섯 과제 중 넷에서 가장 좋은 상수 답 이하였다. 표식 두 개로 만든 방향의 yaw 오차 중앙값은 45–162°였고, ALK는 conditioning이 좋은 세 과제에서 3.7–5.7°였다. 저자들은 MOKA를 simulator에 맞추며 바꾼 열다섯 가지를 기록했고, 대부분 MOKA에 유리하다고 적었다. [§5.7.1][s571] · [Table 9][t9]

| 과제(각 paired seed 60개) | ALK, Qwen3-VL-32B | ALK, Gemma-3-27B | MOKA, Qwen3-VL-32B | MOKA, Gemma-3-27B |
| --- | --- | --- | --- | --- |
| nut-loosen | 50/60 | 29/60 | 34/60 | 35/60 |
| cap-twist | 48/60 | 13/60 | 4/60 | 5/60 |
| rim-grasp | 58/60 | 55/60 | 58/60 | 53/60 |
| pour | 17/60 | 16/60 | 30/60 | 21/60 |
| box-open | 32/60 | 7/60 | 10/60 | 1/60 |
| 합계 | 205/300 | 120/300 | 136/300 | 115/300 |

**ReKep은 correspondence를 쓰는 단계에서 실패한다.** ReKep 재구현에서는 모델이 DINOv2 feature로 제안된 keypoint에 대한 constraint 함수를 작성하고, ReKep의 optimizer가 rollout마다 한 번 푼다. 작성 질의 600건 중 598건에서 실행 가능한 프로그램이 나왔다. 실패한 rollout 231회 중 169회는 constraint가 실제 pose를 배제했다. 모델이 두 영상 사이에서 짝지은 keypoint 쌍은 19–59%만 옳았다. 같은 번호가 두 영상에서 같은 점을 뜻한다고 가정한 것이 전형적인 오류였다. Ground-truth correspondence를 주면 같은 constraint 구조가 300회 중 208회에 이른다. 한 번만 푸는 것은 paired protocol에 맞춘 조건이며, 발표된 ReKep은 실행 중에 다시 푼다. [§5.7.2][s572] · [Table 10][t10]

**좌표를 물으면 거의 전부 실패한다.** 네 과제, 과제당 30개 장면에서 같은 Qwen 모델에게 번호 대신 픽셀을 묻자 rollout 120회 중 5회만 성공했다. 번호 선택은 95회였다. 픽셀 오차의 중앙값은 31 px였다. [§5.7][s57] · [Table 8][t8]

**모델 교체가 주장의 범위를 정한다.** 저자들은 prompt, 장면, seed, 실행기 설정, 성공 판정을 모두 고정하고 모델만 Gemma-3-27B-IT로 바꿨다. ALK는 205회에서 120회로 떨어졌다. 99개 장면을 잃고 14개를 얻었다(p = 6.1 × 10⁻¹⁷). MOKA는 136회에서 115회로, ReKep은 69회에서 75회로 움직였다. Offline 수치가 이유를 보여 준다. Qwen은 300개 장면 중 108개에서 올바른 끝점 쌍을 말했고, 이는 가장 좋은 상수 답의 4배다. Gemma는 35개로 상수 답의 1.3배였고, nut-loosen과 box-open에서는 상수 답보다 낫지 않았다. Gemma를 쓴 ALK의 실패 180회 중 177회가 mapping 단계에서 나왔고, cap-twist의 회전 오차 중앙값은 4°에서 142°로 커졌다. MOKA가 덜 변한 것은 위치만 쓰는 mapping이 답을 거의 사용하지 않기 때문이며, 저자들은 이를 robustness라고 부르지 않는다. 따라서 23%p의 우위는 이 질문과 Qwen의 조합에서 나온 결과다. Interface만으로는 생기지 않는다. [§5.8][s58] · [Table 11][t11] · [Table 12][t12]

**다른 환경으로 옮길 수 있는 것은 이 점검이다.** 끝점 쌍 정확도와 가장 좋은 상수 답 대비 여유는 과제당 질의 60개 정도로 잴 수 있고 simulator나 로봇이 필요 없다. 이 연구에서는 rollout을 한 번도 돌리기 전에 이 측정으로 두 모델이 갈렸다. [§5.8][s58]

{% assign pour = page.figures[3] %}{% include paper-figure.html figure=pour lang="ko" %}

**Pour는 두 가지 실패를 구분해 보여 준다.** Ground-truth 답과 고정 범위에서 pour는 60개 seed 중 33개만 성공한다. 넓힌 탐색이 구한 seed 24개는 초기 회전 오차의 중앙값이 57.9°로 ±15° 범위 밖이었고, 탐색 뒤 22.7°가 됐다. 성공은 60개 중 57개로 늘고 나머지 네 과제는 그대로다. Qwen의 답을 쓰면 같은 변경이 300회 중 206회 대 205회를 낸다. 넓힌 탐색은 ±90° 안의 나쁜 첫 추정을 고친다. 양 끝을 반대 순서로 말해 생긴 반 바퀴 뒤집힘은 고치지 못하며, MOKA가 pour에서 30 대 17로 앞서는 이유가 이것이다. 기준 0.40은 시험에 쓴 바로 그 다섯 물체로 정했다. [§5.3][s53] · [Table 3][t3] · [§5.7.1][s571]

**실물 실험은 pilot이다.** 장비는 UR3 팔, OnRobot RG2 parallel-jaw gripper, Intel RealSense L515 RGB-D 카메라, 손목의 6축 force/torque 센서다. Keypoint는 고정된 hand-eye calibration을 거쳐 robot base frame으로 표현한다. Mask는 GroundingDINO와 SAM이 만든다. 볼트 머리가 판과 같은 높이로 박힌 경우처럼 text grounding으로 물체를 분리하지 못하면, VLM이 SAM proposal 60개 가운데 하나를 고르는 일도 맡는다. 질문에는 GPT-5.2가 공개 API로 답하므로 이 성공률을 simulation 수치와 견줄 수 없다. 다섯 과제를 각각 10회, 물체를 임의로 놓고 고정 registration 범위로 실행했으며, 결과는 실행 당시 카메라 시점 하나에서 판정했다. [§3.3][s33] · [§6.1][s61] · [§6.3][s63]

{% assign robot = page.figures[4] %}{% include paper-figure.html figure=robot lang="ko" %}

전체 pipeline은 rim grasp, pour, carton opening, bottle-cap twisting, bolt loosening에서 각각 8, 7, 7, 6, 6회 성공했다. 실패 16회 가운데 저자들은 5회를 틀린 이산 답, 8회를 남은 정렬 오차(주로 병뚜껑과 볼트), 3회를 접촉 중의 미끄러짐이나 걸림으로 분류했다. Registration을 빼면 평균 성공률이 0.68에서 0.46으로 내려갔다. Compliance를 빼면 0.62로, rollout 세 번 차이다. Mask+ICP baseline은 0.40이었지만, 전체 시스템이 admittance control로 실행된 것과 달리 position tracking으로 실행됐다. 그래서 저자들은 이 순위를 pilot 관찰로만 다룬다. 음료수 병 시연을 볼트 장면으로 옮긴 시험은 10회 중 3회 성공했다. [§6.2][s62] · [Table 13][t13] · [§6.3][s63]

## 추가 분석

이 논문이 겨냥한 문제는 좁다. 강체 하나가 옮겨졌고, 학습할 데이터가 없으며, 도구는 mm 단위로 맞게 도착해야 한다. 다른 연구로 가져갈 만한 설계는 모델에게 던질 질문을 고른 방식이다. 답은 정수 한 쌍이어서 셀 수 있고, 일부러 망가뜨릴 수 있고, 상수 답과 비교할 수 있다. 답 이후의 단계는 모두 결정론적이다. 이 구조 덕분에 저자들은 Gemma에서 진 원인을 기하가 아닌 답에서 찾을 수 있었다. [§4.1][s41] · [§7][s7]

이미 공개된 두 연구는 다른 선택을 했다. [VSAP](/paper/p/2612.36946/)도 과제당 시연 하나에서 출발하고 학습하지 않지만, 고정된 controller가 50 ms마다 image feature를 다시 측정한다. ALK는 한 번만 보고 남은 오차는 force loop에 맡긴다. [DOPER](/paper/p/2611.32846/)는 알려진 물체 모델로 물체마다 network를 학습해 keypoint마다 identity를 붙인 뒤 pose를 풀고, identity가 뒤바뀌면 그쪽도 회전이 달라진다. ALK는 물체 모델 없이 두 점의 identity를 VLM에게 묻는다.

**한계(저자).** 가늘고 긴 물체를 위한 넓힌 탐색은 simulation에서만 검증했고, 기준값은 시험에 쓴 다섯 물체로 정했다. 2회 대칭 물체의 반 바퀴 모호성은 설계상 풀리지 않는다. Simulator에는 admittance controller가 없어서 compliance의 근거는 실물에서의 rollout 세 번 차이뿐이다. 시연 쪽 답은 틀리면 전체가 무너지는 단일 지점이고 사람이 확인한다. [Limitations, §7][limits] · [§6.3][s63]

**한계(필자의 판단).** 끝점 질문은 범용 문구가 아니다. 공개된 과제 설명은 어떤 부위가 양 끝인지 모델에게 알려 주고, 설정 문서에는 prompt와 decoding parameter를 평가에 쓰지 않는 장면에서 고른 뒤 고정했다고 적혀 있다. Gemma는 그 prompt를 그대로 받았다. 따라서 Table 11의 동률은 한 가지 문구를 두 번째 모델에 적용한 결과다. 모델이 질문을 grounding하지 못한 경우와, 다른 문구나 표식 표시가 필요한 경우를 가르지 못한다. 또 논문은 실물 장면에서 GPT-5.2의 끝점 쌍 정확도를 보고하지 않는다. 논문이 권하는 사전 점검이 실물에 쓴 모델에는 제시되지 않은 셈이다. [과제별 설명][code-prompts] · [VLM 설정 문서][code-vlm] · [§6.1][s61]

**확인 제안.** 평가에 쓰지 않는 같은 장면에서 Gemma용 prompt 선택 단계를 따로 반복한 뒤, 5 × 60 장면에서 끝점 쌍 정확도를 가장 좋은 상수 답과 다시 비교한다. 정확도가 0.12 근처에 머물면 grounding 설명이 유지된다. Qwen에서 측정된 0.36에 가까워지면 동률은 prompt 이식의 결과이므로 paired rollout을 다시 돌려 볼 만하다.

[s31]: https://arxiv.org/html/2612.41192v1#S3.SS1
[s32]: https://arxiv.org/html/2612.41192v1#S3.SS2
[s33]: https://arxiv.org/html/2612.41192v1#S3.SS3
[s34]: https://arxiv.org/html/2612.41192v1#S3.SS4
[s35]: https://arxiv.org/html/2612.41192v1#S3.SS5
[s36]: https://arxiv.org/html/2612.41192v1#S3.SS6
[s37]: https://arxiv.org/html/2612.41192v1#S3.SS7
[s38]: https://arxiv.org/html/2612.41192v1#S3.SS8
[s39]: https://arxiv.org/html/2612.41192v1#S3.SS9
[s41]: https://arxiv.org/html/2612.41192v1#S4.SS1
[s42]: https://arxiv.org/html/2612.41192v1#S4.SS2
[s51]: https://arxiv.org/html/2612.41192v1#S5.SS1
[s52]: https://arxiv.org/html/2612.41192v1#S5.SS2
[s53]: https://arxiv.org/html/2612.41192v1#S5.SS3
[s56]: https://arxiv.org/html/2612.41192v1#S5.SS6
[s57]: https://arxiv.org/html/2612.41192v1#S5.SS7
[s571]: https://arxiv.org/html/2612.41192v1#S5.SS7.SSS1
[s572]: https://arxiv.org/html/2612.41192v1#S5.SS7.SSS2
[s58]: https://arxiv.org/html/2612.41192v1#S5.SS8
[s59]: https://arxiv.org/html/2612.41192v1#S5.SS9
[s61]: https://arxiv.org/html/2612.41192v1#S6.SS1
[s62]: https://arxiv.org/html/2612.41192v1#S6.SS2
[s63]: https://arxiv.org/html/2612.41192v1#S6.SS3
[s7]: https://arxiv.org/html/2612.41192v1#S7
[limits]: https://arxiv.org/html/2612.41192v1#S7.SS0.SSS0.Px6
[data]: https://arxiv.org/html/2612.41192v1#Sx3
[fig9]: https://arxiv.org/html/2612.41192v1#S5.F9
[t1]: https://arxiv.org/html/2612.41192v1#S5.T1
[t2]: https://arxiv.org/html/2612.41192v1#S5.T2
[t3]: https://arxiv.org/html/2612.41192v1#S5.T3
[t7]: https://arxiv.org/html/2612.41192v1#S5.T7
[t8]: https://arxiv.org/html/2612.41192v1#S5.T8
[t9]: https://arxiv.org/html/2612.41192v1#S5.T9
[t10]: https://arxiv.org/html/2612.41192v1#S5.T10
[t11]: https://arxiv.org/html/2612.41192v1#S5.T11
[t12]: https://arxiv.org/html/2612.41192v1#S5.T12
[t13]: https://arxiv.org/html/2612.41192v1#S6.T13
[code-template]: https://github.com/ThoughtToTorque/alk-retarget-anon/blob/c1d37506038ed914f5588e1865b3c02f5762e8ac/alkbench/discrete.py#L182-L194
[code-prompts]: https://github.com/ThoughtToTorque/alk-retarget-anon/blob/c1d37506038ed914f5588e1865b3c02f5762e8ac/pipeline/campaign_d.py#L84-L115
[code-quickstart]: https://github.com/ThoughtToTorque/alk-retarget-anon/blob/c1d37506038ed914f5588e1865b3c02f5762e8ac/README.md#quickstart
[code-control]: https://github.com/ThoughtToTorque/alk-retarget-anon/blob/c1d37506038ed914f5588e1865b3c02f5762e8ac/docs/REAL_ROBOT_CONTROL.md
[code-vlm]: https://github.com/ThoughtToTorque/alk-retarget-anon/blob/c1d37506038ed914f5588e1865b3c02f5762e8ac/docs/VLM_SETUP.md#cost-discipline

### 관련 논문

- [Dataset as Policy가 시연의 뚜껑 돌리기 동작을 학습 없이 재사용하면서 stereo vision으로 배치하고 touch로 접촉을 확인하는 방법](/paper/p/2612.14378/)
- [Contact Trajectory Prompting이 시연 하나를 contact prompt로 바꾸고 학습된 policy가 실행 중 fingertip wrench로 이를 조회하는 방법](/paper/p/2610.18848/)
