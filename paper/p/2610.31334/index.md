---
layout: paper-brief
nav_exclude: true
section: paper
title: "GelSlim 5.0: Unifying Vision and Touch with a Single Fingertip Camera"
description: "On 12 known objects, pairing GelSlim 5.0’s two exposures cut depth MSE by 61.2% relative to touch alone. How much did touch add to vision for pose?"
paper_id: "arxiv:2610.31334"
permalink: /paper/p/2610.31334/
comment_id: paper-2610.31334
date: 2026-12-14
last_modified_at: 2026-12-18
published_on: 2026-10-22
language: en
comments: true
authors: ["Xiangdong Wang", "I-Hsuan Huang", "Xiaohao Xu", "Xili Yi", "Nima Fazeli", "Xiaonan Huang"]
affiliations: ["University of Michigan, Ann Arbor"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2610.31334v2
aliases: ["GelSlim 5.0", "VisTacFusion", "GelSlim 5"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2610.31334v2
  - label: Project
    url: https://gelslim5.github.io/geslim5_website/
summary: "GelSlim 5.0 switches UV illumination to see a nearly stationary contact in two ways through one fingertip camera. On 12 known objects, adding touch to vision reduced contact depth MSE by 93.7% and mean angular error by 6.1% within the same recording sessions."
summary_ko: "GelSlim 5.0은 접촉을 거의 고정한 채 UV 조명을 전환해 손끝 카메라 한 대로 시각 영상과 촉각 영상을 차례로 얻는다. 학습 때와 같은 세션에서 수집한 물체 12종의 검증 표본에서 시각에 촉각을 더하자 접촉 깊이 MSE는 93.7%, 평균 각도 오차는 6.1% 줄었다."
paper_format: system
paper_tags: [domain.robotics, domain.computer-vision, domain.machine-learning, topic.tactile-sensing, topic.robot-learning, topic.3d-perception, contribution.hardware, contribution.system, contribution.method, contribution.model, artifact.sensor]
featured_tags: [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, fusion.cross-attention, taskgen.state-estimation]
conditions:
  - label: "GelSlim 5.0 · KUKA LBR Med R820 records two successive images and end-effector pose at each of about 400 contacts per object"
    source: "§III, Figs. 2 and 4, §V-A, pp. 3–5"
    tags: [methodrole.proposed-method, embodiment.fixed-base-arm, armcount.single-arm, datasource.real-world-data, dataunit.contact-event, dataunit.image-pair, alignment.paired, annotation.object-pose, dataquality.calibration]
    sensors:
      - [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, modality.touch, signal.tactile-rgb, modality.rgb, origin.measured, stage.data-collection]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "Reference labels · compute contact depth from calibrated pose and object geometry, then estimate normals by finite differences"
    source: "§V-A, Data and geometric references, p. 5"
    tags: [datasource.real-world-data, annotation.object-pose, learning.supervised-learning, dataquality.calibration]
    sensors:
      - [site.fingertip, signal.indentation-map, origin.derived, use.training-target, stage.training-only]
  - label: "Training augmentation · Blender renders the 12 objects and a U-Net with a PatchGAN discriminator synthesizes tactile images from depth"
    source: "§V-A, p. 5, Fig. 6, p. 7"
    tags: [datasource.simulation-data, datasource.synthetic-data, collectionmethod.synthetic-generation, backbone.u-net, taskgen.image-generation, trainstage.co-training, dataunit.image-pair, alignment.paired]
    sensors:
      - [modality.rgb, site.fingertip, origin.simulated, stage.training-only]
      - [modality.touch, signal.tactile-rgb, site.fingertip, origin.simulated, stage.training-only]
  - label: "VisTacFusion · frozen SITR-B/16 and MAE-L/16, 16 visual bottleneck tokens, spatial tactile features and planar pose queries"
    source: "§IV-A–E, Eqs. 1–8, Fig. 3, pp. 3–4, §V-A, p. 5"
    tags: [methodrole.proposed-method, modelscope.specialist-model, family.tactile-encoder, family.vision-encoder, role.state-estimator, lineage.vision-encoder, adapt.frozen-backbone, adapt.module-addition, backbone.transformer, backbone.mlp, backbone.cnn, fusion.cross-attention, fusion.gating, mechanism.regression, objective.reconstruction, learning.supervised-learning, trainstage.co-training, traincoverage.multi-task-training, datasource.real-world-data, datasource.simulation-data, taskgen.state-estimation, repro.hyperparameters]
    sensors:
      - [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, modality.touch, signal.tactile-rgb, modality.rgb, origin.measured, stage.training-and-inference]
  - label: "Paired inference · real validation contacts from the same sessions and 12 known objects · depth-selected and angle-selected checkpoints"
    source: "§V-A–B, Table II(c), Fig. 7, pp. 5–6 and 8"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, dataunit.image-pair, alignment.paired, taskgen.state-estimation, role.state-estimator, exposure.seen, ablation.with-touch, evalcoverage.multi-task-evaluation, metric.pose-error, goal.precision]
    sensors: &paired
      - [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, modality.rgb, modality.touch, signal.tactile-rgb, origin.measured, stage.offline-assessment]
  - label: "VisTacFusion · visual frame only, learned mask queries and MAE geometry features"
    source: "§IV-E, Table II(a), Fig. 7, pp. 4–5 and 8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.vision-only, ablation.without-touch, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, taskgen.state-estimation, metric.pose-error]
    sensors: &vis
      - [sensormodel.gelslim, site.fingertip, modality.rgb, origin.measured, stage.offline-assessment]
  - label: "VisTacFusion · tactile frame only, fusion cross-attention and visual conditioning skipped"
    source: "§IV-E, Table II(b), Fig. 7, pp. 4–5 and 8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.with-touch, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, taskgen.state-estimation, metric.pose-error]
    sensors: &tac
      - [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, modality.touch, signal.tactile-rgb, origin.measured, stage.offline-assessment]
  - label: "Dedicated visual estimators · single frozen encoder with pose and geometry heads"
    source: "§V-A–B, Table II(a), unmarked rows, pp. 5–6"
    tags: [methodrole.baseline, adapt.frozen-backbone, family.vision-encoder, ablation.vision-only, evalenv.offline-replay, protocol.offline-evaluation, taskgen.state-estimation, metric.pose-error]
    sensors: *vis
  - label: "Dedicated tactile estimators · single frozen encoder with pose and geometry heads"
    source: "§V-A–B, Table II(b), unmarked rows, pp. 5–6"
    tags: [methodrole.baseline, adapt.frozen-backbone, ablation.with-touch, evalenv.offline-replay, protocol.offline-evaluation, taskgen.state-estimation, metric.pose-error]
    sensors: *tac
  - label: "TVL and Sparsh-X replace SITR while MAE and the downstream architecture stay fixed"
    source: "§V-A–B, Table II(c), pp. 5–6"
    tags: [methodrole.baseline, probe.controlled-ablation, adapt.frozen-backbone, family.tactile-encoder, family.vision-encoder, evalenv.offline-replay, protocol.offline-evaluation, taskgen.state-estimation, metric.pose-error]
    sensors: *paired
  - label: "Symmetric MBT · four bottleneck tokens, same SITR and MAE encoders and prediction heads"
    source: "§V-C, Table III, p. 6"
    tags: [methodrole.baseline, backbone.transformer, family.tactile-encoder, family.vision-encoder, adapt.frozen-backbone, evalenv.offline-replay, protocol.offline-evaluation, taskgen.state-estimation, metric.pose-error]
    sensors: *paired
  - label: "Training choices scored on real paired inputs · encoder pairs, visual conditioning, modality dropout and real-to-synthetic ratio"
    source: "§V-C, Figs. 5 and 6, pp. 6–7"
    tags: [methodrole.ablation, ablation.sensor-dropout, trainstage.co-training, datasource.real-world-data, datasource.simulation-data, evalenv.offline-replay, protocol.offline-evaluation, taskgen.state-estimation, metric.pose-error]
    sensors: *paired
  - label: "Physical endurance · spherical indenter, over 45,000 normal presses at 20 N"
    source: "§V-A, Sensor observations and endurance, pp. 4–5"
    tags: [evalenv.physical-test-rig, embodiment.test-rig, probe.stress-test]
    sensors:
      - [sensormodel.gelslim, sensor.optical-tactile, site.fingertip, modality.touch, stage.offline-assessment]
figures:
  - image: /paper/p/2610.31334/images/gelslim-uv-switch.png
    alt:
      en: "Exploded GelSlim 5.0 fingertip with the UV-responsive contact layer, clear elastomer, LED ring, lens, camera and driver, beside the two lighting states."
      ko: "UV에 반응하는 접촉막, 투명 탄성체, LED 링, 렌즈, 카메라와 구동 회로를 분해한 모습과 두 조명 상태."
    caption:
      en: "In (b) and (c), follow the same contact layer from UV on at the top to UV off below. The lens stays fixed while the camera changes what it can see through the film."
      ko: "(b)와 (c)에서 위는 UV를 켰을 때, 아래는 껐을 때다. 렌즈를 움직이지 않고도 같은 막을 통해 카메라에 보이는 모습이 달라진다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2610.31334v2#page=3
  - image: /paper/p/2610.31334/images/vistacfusion.png
    alt:
      en: "VisTacFusion routes four spatial maps from SITR to a DPT decoder and passes the final query tokens to a pose head."
      ko: "SITR의 공간 feature map 네 개는 DPT decoder로, 마지막 query token은 pose head로 보내는 VisTacFusion 구조."
    caption:
      en: "Follow the dotted arrow up from B₄. The geometry decoder can use the visual summary while keeping all four tactile maps. The yellow pose head at right has its own readout."
      ko: "B₄에서 위로 향하는 점선을 따라가면 촉각 feature map 네 개가 시각 정보를 받는 경로가 보인다. 오른쪽 노란색 pose head는 별도로 자세를 읽는다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2610.31334v2#page=4
  - image: /paper/p/2610.31334/images/contact-predictions.jpg
    alt:
      en: "Four real contacts shaped like a V, a corner, a Y and a rod, with simulated and real images, geometric references and three sets of depth and normal predictions."
      ko: "V자, 모서리, Y자, 막대의 합성·실측 영상과 기준 형상, 세 입력 조건에서 예측한 접촉 깊이와 표면 법선."
    caption:
      en: "Start at Real input. On the bottom row, compare the uneven Tac-only ridge with the straighter ridge under Both. The depth color scale is shared within a row. Sim input is for visual comparison."
      ko: "Real input에서 시작해 맨 아래 줄의 Tac-only에서 굴곡이 생긴 띠가 Both에서 얼마나 곧아지는지 비교해 보자. 같은 행에서만 깊이 색상 범위가 같다. Sim input은 대조용이다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2610.31334v2#page=8
  - image: /paper/p/2610.31334/images/encoder-dropout.png
    alt:
      en: "Two heat maps compare encoder pairs. The remaining panels vary the probability of using visual context and the mixture of training inputs."
      ko: "두 heatmap은 encoder 조합을, 뒤의 두 그래프는 시각 정보를 주입할 확률과 학습 입력의 구성 비율을 비교한다."
    caption:
      en: "In (d), left means lower depth error and down means lower angular error. The star marks 70% paired, 25% touch and 5% vision. None means that both frames were always present during training."
      ko: "(d)에서 왼쪽일수록 깊이 오차가, 아래로 갈수록 각도 오차가 작다. 별은 두 입력 70%, 촉각만 25%, 시각만 5%다. None은 학습 때 항상 두 영상을 넣은 조건이다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2610.31334v2#page=7
---

## At a Glance

- **Problem.** A hand can hide the contact from an external camera. A close-up of the imprint can show a sharp edge yet leave several object orientations plausible.
- **Contribution.** GelSlim 5.0 records a view through the skin and an image of the contact with the same fingertip camera. VisTacFusion estimates planar object pose, contact depth and surface normals.
- **Novelty.** UV illumination switches the appearance of one continuous film. The estimator shares a compact visual summary between pose queries and a decoder that keeps the spatial layout of touch.
- **Evidence.** On real validation images of 12 known objects, pairing the frames cut depth MSE from 0.0170 to 0.0066 mm² relative to touch alone. Mean angular error fell from 2.350° to 0.652°. Vision alone already reached 0.694°.
- **Limitation.** The two exposures require nearly stationary contact. The pose estimator receives the object ID, and the validation images come from the same recording sessions as the training images.

{% assign sensor = page.figures[0] %}
{% include paper-figure.html figure=sensor lang="en" %}

## System Design

Look at the rod in the last row of [Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8). A faint diagonal line crosses the image seen through the skin. In the tactile image, the same line separates two strongly colored regions. Where does the rod touch the fingertip, and how does the depth of the imprint vary along its length? A single number for the angle of the rod would leave the second question open. GelSlim 5.0 keeps the measurements needed to ask both.

### Two exposures at one contact

The authors retained the GelSlim 4.0 body design and changed the front of the finger. A 5 mm clear silicone base supports a continuous outer film made with UV-reactive ink. The object touches this film directly. A Raspberry Pi camera looks out through the circular sensing area, nominally 30 mm across. With the UV LEDs off, the camera sees the object through the film. With UV on, variations in brightness and shading reveal the local imprint. A driver coordinates the switch and the exposures. The authors use “UV-responsive” to describe this observed effect. They did not separately measure transmission, reflection and light emitted under UV. [Table I and §III](https://arxiv.org/pdf/2610.31334v2#page=2) · [Fig. 2 and acquisition protocol](https://arxiv.org/pdf/2610.31334v2#page=3)

The experiment holds the contact approximately still for the pair. Even the image called **proximity** can therefore show an object already touching the film. Fixing the camera and lens eliminates the need to determine the pose of one camera relative to another. Refraction, film deformation and motion between exposures can still move an edge across pixels. VisTacFusion uses attention to associate features across the two images, leaving room for that displacement. [§§III–IV](https://arxiv.org/pdf/2610.31334v2#page=3)

To see why the camera position matters, consider [SeeingTouch’s gripper display](/paper/p/2612.06044/). A separate tactile sensor measures deformation and the robot’s cameras see an LED pattern rendered from it. In GelSlim 5.0 the fingertip camera itself records how the membrane looks under each lighting condition.

### A pose for the rod and a depth at every pixel

Each image is cropped to the central 81.6% of its width and height and resized to 224 × 224. Each image goes to its own frozen encoder, which returns 196 patch tokens and a summary token called CLS. SITR-B/16 reads touch using 18 fixed calibration references. The model discards the calibration tokens before prediction. MAE-L/16 reads vision. A separate linear projection for each stream gives each token 768 components, and the 197 visual tokens serve as a fixed memory for this pair. [§IV-B](https://arxiv.org/pdf/2610.31334v2#page=3) · [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5)

**Planar pose.** The tactile patches initialize 196 spatial queries and the CLS token initializes a pose query. Each query receives the known object’s identity. A query is a vector that selects which features to read using attention. In each of four layers, 16 bottleneck tokens read from visual memory. The queries then read that summary and exchange information through self-attention. Both the summary and the queries carry their updated values into the next layer. The final pose token and the mean of the spatial tokens form a 1,536-component vector. A three-layer MLP returns a normalized cosine–sine pair for rotation and two translations in the sensor frame. [§IV-C, Eqs. 2–6](https://arxiv.org/pdf/2610.31334v2#page=3)

**Contact shape.** Averaging the patches would discard the location of the rod’s edge. The decoder takes spatial features directly from SITR blocks 3, 6, 9 and 12. Each map queries the last visual summary, B₄, and adds the result through its own learned scalar gate. The gates start at zero, so training starts with the tactile maps intact. A DPT decoder combines four scales into a 112 × 112 feature map. Two convolutional heads then predict depth and a three-component surface normal at every pixel of the 224 × 224 grid. The decoder can use visual information without waiting for a predicted pose. [§IV-D, Eq. 7](https://arxiv.org/pdf/2610.31334v2#page=4)

{% assign fusion = page.figures[1] %}
{% include paper-figure.html figure=fusion lang="en" %}

### Replay the same rod with one exposure missing

The downstream modules train together. Depth and normals each use full-image mean squared error. The rotation loss is one minus the cosine of the angular difference, so angles on either side of a full turn can be close. Translation uses mean absolute error across two normalized coordinates. Four learned uncertainty weights balance these objectives. Training draws paired, tactile-only and visual-only inputs with probabilities of 70%, 25% and 5%. When vision is available, a separate switch lets the geometry path read visual context 75% of the time during training and every time at inference. [§IV-E, Eq. 8](https://arxiv.org/pdf/2610.31334v2#page=4) · [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5)

With only the visual frame, learned mask queries stand in for the tactile queries and intermediate MAE maps supply the spatial features. The predicted ridge breaks off partway along the rod. With touch alone, the model skips the two fusion cross-attention updates and the visual contribution to the geometry maps. The ridge now extends across the image but undulates. With both frames, the four tactile maps receive visual context and the predicted ridge follows the straight reference more closely. All three predictions use the real exposures available in that mode and the same depth-selected checkpoint. The two images at far left illustrate the data generator. The authors rendered the visual view at the recorded pose and synthesized the tactile image from reference depth. The figure gives no separate error value for this rod. [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8)

{% assign predictions = page.figures[2] %}
{% include paper-figure.html figure=predictions lang="en" %}

## Operating Conditions

### What the reference ridge measures

A KUKA LBR Med R820 arm collected about 400 contacts per object for 12 objects. Each record contains the two exposures and the end-effector pose. Calibration with a reference object relates object pose to the sensor frame. The authors use that pose and the known shape to compute the depth map, then take finite differences to get surface normals. This explains the straight reference ridge in the rod example. It represents the geometry expected from the aligned object. Direct measurement of the deformed membrane remains an open check. [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5) · [§VI-B](https://arxiv.org/pdf/2610.31334v2#page=7)

Each session contributed every tenth sample to validation. The team used those samples for model selection as well as reporting, so the scores describe other contacts with familiar objects in familiar sessions. The authors selected one checkpoint by depth MSE for geometry and another by mean angular error for pose. They made both selections with paired inputs, then kept each checkpoint fixed across all three input modes. A row thus combines two selections. A comparison down a single column holds the selected weights fixed. [Table II and selection protocol](https://arxiv.org/pdf/2610.31334v2#page=5)

| VisTacFusion on recorded contacts | Depth MSE (mm²) | Normal MSE | Mean angle error | Translation L1 |
| --- | ---: | ---: | ---: | ---: |
| Vision, UV off | 0.1055 | 0.0388 | 0.694° | 0.0058 |
| Touch, UV on | 0.0170 | 0.0128 | 2.350° | 0.0137 |
| Both exposures | 0.0066 | 0.0074 | 0.652° | 0.0053 |

Depth and normal MSE include every pixel, even the background around the rod. Normal MSE averages all three components as well. The angle is the inverse cosine of the clipped dot product between predicted and reference rotation vectors, averaged in degrees. Translation L1 averages the two coordinate errors after scaling by half the object’s target size. A value of 0.0053 therefore has no fixed conversion to millimetres across the objects. [§V-A, metrics](https://arxiv.org/pdf/2610.31334v2#page=5)

Adding vision to touch reduces angular error by 72.3%. Starting from vision instead, touch reduces it by 6.1%. The same two comparisons give depth MSE reductions of 61.2% and 93.7%. The V and corner rows help explain the large second number. Vision misses much of each contact outline, and touch restores the boundaries. Full-image averages alone cannot say how accurate the estimate is inside the narrow region that bears the load. [§§V-B–C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8)

### Which part of the gain survives a different comparison?

Changing the input to a trained estimator tests how much the other exposure helps. Training a dedicated estimator gives a different baseline. With only touch, a dedicated SITR model reaches 0.0156 mm² against VisTacFusion’s 0.0170 mm². With both exposures, replacing SITR with Sparsh-X while keeping MAE and the downstream architecture gives 0.0107 mm² and 0.655°. For those paired models, the gap in depth is much more pronounced than the 0.003° difference in angle. [Table II](https://arxiv.org/pdf/2610.31334v2#page=5)

[Table III](https://arxiv.org/pdf/2610.31334v2#page=6) keeps SITR, MAE and the prediction heads fixed and changes how the two streams exchange information. With both frames, symmetric MBT gives lower depth and normal MSE (0.0062 mm² and 0.0071). VisTacFusion gives lower angular error (0.652° versus 0.747°) and translation L1 (0.0053 versus 0.0054). The symmetric model uses four bottleneck tokens and 83.0 million trainable parameters, while VisTacFusion uses sixteen tokens and 92.5 million trainable parameters. These numbers compare two complete designs. Isolating the effect of the direction of attention would require matching the token and parameter budgets.

### Training and hardware checks

In a separate sweep, keeping both frames throughout training gave 0.0058 mm² and 0.675° with paired inputs at evaluation. Allowing missing frames in the selected 70/25/5 mixture gave 0.0065 mm² and 0.644°. Depth and angle favor different mixtures. These runs in Fig. 5(d) always receive both frames at evaluation. Table II tests what happens when a frame is absent at inference. [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 5](https://arxiv.org/pdf/2610.31334v2#page=7)

{% assign ablations = page.figures[3] %}
{% include paper-figure.html figure=ablations lang="en" %}

Blender rendered the same 12 shapes, including visual images, depth and normals. A U-Net trained with a PatchGAN discriminator on real training pairs generated tactile images from rendered depth with random scaling of up to ±15%. At a real-to-synthetic ratio of 1 to 1.27, depth MSE on real paired inputs was 0.0066 mm² and angular error was 0.652°, against 0.0079 mm² and 0.720° for real data alone. Mixed runs trained for 150 epochs and real-only runs for 100, with dataset size also affecting the number of updates. That leaves extra optimization as another possible contributor. [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5) · [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 6](https://arxiv.org/pdf/2610.31334v2#page=7)

A separate endurance test used a spherical indenter for more than 45,000 normal presses at 20 N. The film continued to switch imaging states, and the authors saw no cracks or delamination. Sliding wear, contamination and optical drift remain unquantified. The arm supplied data for offline perception, and the study reports no closed-loop manipulation trials. [§V-A, endurance](https://arxiv.org/pdf/2610.31334v2#page=4)

## Further Analysis

The rod example suggests a useful design choice for local contact estimation. Keep a spatial path from the tactile encoder to the output, and let a compact view of the object modify the map where useful.

**Limitation (my reading).** The two exposures share a viewpoint but can record different contact patches during motion, a risk the stationary protocol leaves unresolved. [§III](https://arxiv.org/pdf/2610.31334v2#page=3)

**Proposed check.** Move the same rod at controlled speeds, vary the delay between exposures and compare paired and tactile-only depth error over the contact region against a time-aligned membrane measurement.

### Related Papers

- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)
- [How Explicit Contact Fields align sensors in physical coordinates](/paper/p/2612.09141/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 외부 카메라에서는 손이 접촉 부위를 가리기 쉽다. 반대로 손끝에서 눌린 자국만 확대해 보면 모서리가 선명해도 물체 전체가 어느 방향을 향하는지 판단하기 어려울 수 있다.
- **기여.** GelSlim 5.0은 손끝 카메라 한 대로 막 너머의 물체와 막에 생긴 접촉 자국을 차례로 찍는다. VisTacFusion은 이 영상에서 물체의 평면 자세와 접촉 깊이, 표면 법선을 추정한다.
- **Novelty.** 접촉면 전체를 덮는 막의 광학적 특성이 UV 조명에 따라 달라진다. 모델은 물체의 시각 정보를 요약해 자세를 구하는 경로와 촉각의 공간 구조를 보존하는 경로에 함께 전달한다.
- **검증.** 알려진 물체 12종의 실측 검증 영상에서 촉각만 쓸 때와 두 영상을 함께 쓸 때의 깊이 MSE는 각각 0.0170, 0.0066 mm²였다. 평균 각도 오차는 2.350°에서 0.652°로 줄었다. 시각만으로도 각도 오차는 0.694°였다.
- **한계.** 두 장을 찍는 동안 접촉을 거의 고정해야 한다. 자세를 추정할 때 물체 ID를 알려 주며, 학습과 검증에 같은 세션에서 수집한 영상을 쓴다.

{% assign sensor = page.figures[0] %}
{% include paper-figure.html figure=sensor lang="ko" %}

## 시스템 설계

[Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8) 맨 아래 줄의 막대(Rod)를 보자. 막을 통해 물체를 찍은 사진에는 대각선으로 희미한 선이 보인다. 촉각 영상에서는 같은 자리에 있는 선을 경계로 색이 뚜렷하게 갈린다. 막대는 손끝의 어느 부분과 닿았을까? 막대를 따라가면서 눌린 깊이는 어떻게 달라질까? 막대가 기울어진 각도를 정확히 알아도 두 번째 질문은 남는다. GelSlim 5.0은 두 질문에 답할 수 있도록 한 번의 접촉에서 두 가지 영상을 얻는다.

### 접촉을 유지한 채 조명을 바꿔 찍는다

저자들은 GelSlim 4.0의 본체 설계를 유지하면서 손끝의 접촉면과 조명을 바꿨다. 두께 5 mm의 투명한 실리콘 위에 UV 반응 잉크를 섞은 얇은 막을 빈틈없이 입혔다. 물체가 직접 닿는 곳이 이 막이다. 안쪽의 Raspberry Pi 카메라는 지름 30 mm의 원형 감지 영역을 바라본다. UV LED를 끄면 막 너머의 물체가 보인다. UV를 켜면 접촉 부위의 밝기와 음영이 달라져 눌린 자국이 드러난다. 구동 회로가 조명을 바꾸는 시점과 촬영 시점을 맞춘다. 저자들이 말하는 UV 반응은 이렇게 관찰한 영상 변화를 뜻한다. 빛의 투과와 반사, UV에 의한 발광이 각각 어느 정도 기여하는지는 따로 측정하지 않았다. [Table I과 §III](https://arxiv.org/pdf/2610.31334v2#page=2) · [Fig. 2와 촬영 절차](https://arxiv.org/pdf/2610.31334v2#page=3)

실험에서는 두 장을 찍는 동안 접촉을 거의 그대로 유지한다. 그래서 논문에서 **proximity**라고 부르는 영상에도 이미 막에 닿은 물체가 보일 수 있다. 카메라와 렌즈가 하나씩이므로 서로 다른 카메라의 상대 위치와 방향을 구하는 외부 보정은 생략할 수 있다. 그래도 빛이 굴절되거나 막이 변형되거나 두 촬영 사이에 물체가 움직이면 같은 모서리가 다른 픽셀에 맺힐 수 있다. VisTacFusion은 두 영상의 feature를 attention으로 연결해 이런 위치 차이를 허용한다. [§§III–IV](https://arxiv.org/pdf/2610.31334v2#page=3)

촉각을 카메라로 읽는 설계라도 카메라를 어디에 두느냐에 따라 입력의 의미가 달라진다. [SeeingTouch의 그리퍼 디스플레이](/paper/p/2612.06044/)에서는 별도 촉각 센서로 변형을 측정한 뒤 그 값을 LED 패턴으로 표시해 로봇 카메라에 보여 준다. GelSlim 5.0에서는 조명이 바뀔 때마다 손끝 카메라가 막의 모습을 직접 기록한다.

### 막대 전체의 자세와 픽셀마다 다른 깊이를 함께 구한다

두 영상 모두 가로와 세로의 중앙 81.6%를 잘라 224 × 224로 맞춘다. 가중치를 고정한 두 encoder는 각각 영상을 196개 patch token과 전체 정보를 요약하는 CLS token 하나로 바꾼다. 촉각을 읽는 SITR-B/16에는 미리 정한 보정용 참조 입력 18개도 들어간다. 보정에 쓰인 token은 이후 예측 단계로 넘기지 않는다. 시각 영상은 MAE-L/16이 읽는다. 두 경로에 각각 선형 변환을 적용해 token의 차원을 768로 맞춘 뒤, 시각 쪽 token 197개는 이 영상 쌍을 처리하는 동안 값이 고정된 memory로 둔다. [§IV-B](https://arxiv.org/pdf/2610.31334v2#page=3) · [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5)

**평면 자세.** 촉각 patch에서 위치별 query 196개를, CLS token에서 자세를 읽을 query 하나를 초기화한다. 여기서 query는 attention으로 어떤 정보를 읽을지 정하는 벡터다. 각 query에는 어느 물체를 누르고 있는지 알려 주는 ID embedding을 더한다. 네 개 층에서 다음 과정을 반복한다. 먼저 bottleneck token 16개가 시각 memory를 읽어 물체의 모습을 요약한다. 촉각에서 출발한 query들이 그 요약을 읽고, 이어서 self-attention으로 서로 정보를 주고받는다. 갱신된 요약과 query를 모두 다음 층에 넘긴다. 마지막 층에서 자세 token과 위치별 token의 평균을 이어 붙이면 1,536차원 벡터가 된다. 3층 MLP의 출력 중 두 성분은 길이를 1로 맞춰 회전각의 cosine과 sine으로 쓰고, 나머지 두 성분은 센서 좌표계의 평면 내 이동량으로 쓴다. [§IV-C, 식 2–6](https://arxiv.org/pdf/2610.31334v2#page=3)

**접촉 형상.** 막대 가장자리의 위치를 보존하려면 patch를 평균 내기 전의 정보가 필요하다. 그래서 형상을 복원하는 decoder는 SITR의 3·6·9·12번째 block에서 공간 feature map을 직접 받는다. 각 map이 마지막 시각 요약 B₄를 읽고, 그 결과에 map마다 따로 학습한 계수를 곱해 원래 feature에 더한다. 이 계수인 gate의 초기값이 0이라서 학습을 시작할 때는 촉각 feature가 그대로 통과한다. DPT decoder는 네 가지 해상도의 정보를 112 × 112 크기로 합친다. 이어 두 convolutional head가 224 × 224 격자의 픽셀마다 깊이 한 값과 표면 법선의 세 성분을 예측한다. 이 덕분에 물체 자세의 예측값을 기다리지 않고도 형상 복원에 시각 정보를 쓸 수 있다. [§IV-D, 식 7](https://arxiv.org/pdf/2610.31334v2#page=4)

{% assign fusion = page.figures[1] %}
{% include paper-figure.html figure=fusion lang="ko" %}

### 같은 막대에서 영상 한 장씩을 빼고 다시 추정하면

두 encoder 뒤의 모듈은 함께 학습한다. 깊이와 법선에는 각각 영상 전체의 평균제곱오차(MSE)를 쓴다. 회전 loss는 1에서 각도 차이의 cosine을 뺀 값이다. 덕분에 한 바퀴의 시작과 끝에 걸쳐 있는 두 각도도 가깝다고 평가할 수 있다. 평면 이동에는 정규화한 두 좌표의 절대 오차를 평균한 L1을 쓴다. 각 과제의 불확실성을 나타내는 가중치 네 개도 함께 학습한다. 학습 중 두 영상을 모두 줄 확률은 70%, 촉각만 줄 확률은 25%, 시각만 줄 확률은 5%다. 시각 영상이 들어온 경우에도 형상 경로가 시각 요약을 읽을지는 별도로 정한다. 학습 때는 75% 확률로 읽고, inference 때는 시각 영상이 있으면 항상 읽는다. [§IV-E, 식 8](https://arxiv.org/pdf/2610.31334v2#page=4) · [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5)

시각 영상만 주면 학습한 mask query가 촉각 query 자리를 채우고, MAE 중간층이 공간 feature를 공급한다. 이때 막대가 눌린 자리를 나타내는 띠는 중간에서 끊긴다. 촉각 영상만 주면 두 경로를 잇는 cross-attention 갱신 두 번을 건너뛰고 형상 경로에도 시각 정보를 더하지 않는다. 띠가 영상 끝까지 이어지지만 중간중간 굴곡이 생긴다. 두 영상을 함께 주면 촉각 feature map 네 개가 시각 요약을 받아, 예측한 띠가 기준 형상의 직선에 더 가깝게 이어진다. 세 예측 모두 깊이 오차를 기준으로 고른 동일한 checkpoint에 각 조건에서 허용한 실제 영상을 넣어 얻었다. 맨 왼쪽 Sim input은 같은 상황을 합성하면 어떻게 보이는지 대조하는 용도다. 기록한 자세에서 시각 영상을 렌더링하고 기준 깊이에서 촉각 영상을 합성했다. 막대 한 사례의 오차 수치는 따로 제시하지 않았다. [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8)

{% assign predictions = page.figures[2] %}
{% include paper-figure.html figure=predictions lang="ko" %}

## 실행 조건과 결과

### 막대의 기준 깊이는 어디서 왔나

저자들은 KUKA LBR Med R820 로봇 팔로 물체 12종을 각각 약 400회 접촉했다. 한 번 접촉할 때마다 두 조명 상태의 영상과 로봇 말단 자세를 기록했다. 기준 물체로 보정하면 물체의 자세를 센서 좌표계에 맞출 수 있다. 이렇게 맞춘 자세와 이미 알고 있는 물체의 형상으로 깊이 지도를 계산하고, 인접한 깊이 값의 차이로 표면 법선을 구했다. 앞에서 본 막대의 기준 깊이에 직선이 나타난 이유도 여기에 있다. 물체를 해당 자세에 놓았을 때 기하학적으로 예상하는 형상이다. 실제로 눌린 막의 모양을 별도로 측정해 대조하는 일은 후속 과제로 남았다. [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5) · [§VI-B](https://arxiv.org/pdf/2610.31334v2#page=7)

각 실측 세션에서 10번째, 20번째처럼 열 개마다 한 개씩 표본을 떼어 검증에 썼다. 성능을 보고한 검증 표본으로 모델도 골랐으므로, 평가 범위는 학습에 등장한 물체를 같은 세션에서 다르게 접촉한 경우다. 형상은 깊이 MSE, 자세는 평균 각도 오차를 기준으로 checkpoint를 따로 골랐다. 두 번 모두 두 영상을 함께 넣은 결과로 선택한 뒤, 선택한 checkpoint마다 입력을 세 가지로 바꾸면서 가중치를 고정했다. 따라서 표의 한 행에는 두 checkpoint의 점수가 섞여 있다. 같은 열을 세로로 읽으면 가중치를 고정한 채 입력을 바꾼 효과를 비교할 수 있다. [Table II와 모델 선택 절차](https://arxiv.org/pdf/2610.31334v2#page=5)

| 실측 영상으로 평가한 VisTacFusion | 깊이 MSE (mm²) | 법선 MSE | 평균 각도 오차 | 이동 L1 |
| --- | ---: | ---: | ---: | ---: |
| 시각만, UV 끔 | 0.1055 | 0.0388 | 0.694° | 0.0058 |
| 촉각만, UV 켬 | 0.0170 | 0.0128 | 2.350° | 0.0137 |
| 두 영상 함께 | 0.0066 | 0.0074 | 0.652° | 0.0053 |

깊이와 법선의 MSE에는 막대가 닿지 않은 배경 픽셀까지 들어간다. 법선은 벡터의 세 성분에 대해서도 평균을 낸다. 각도 오차는 예측 회전 벡터와 기준 회전 벡터를 내적한 뒤 값이 역코사인의 정의역을 벗어나지 않게 제한하고, 역코사인으로 구한 각도를 도 단위로 평균한다. 이동 L1은 각 좌표 오차를 물체별 기준 크기의 절반으로 나눠 정규화한 뒤 두 축에 걸쳐 평균한다. 그래서 0.0053을 모든 물체에 공통인 하나의 mm 값으로 환산할 수 없다. [§V-A, 평가 지표](https://arxiv.org/pdf/2610.31334v2#page=5)

촉각에 시각을 더하면 평균 각도 오차가 72.3% 줄어든다. 출발점을 시각으로 바꾸면 촉각을 더한 효과는 6.1%다. 같은 순서로 깊이 MSE의 감소 폭을 계산하면 61.2%와 93.7%다. 두 번째 감소 폭이 큰 이유를 짐작하려면 V자와 모서리 사례를 보면 된다. 시각만 넣을 때는 접촉 윤곽의 상당 부분이 사라지고 촉각을 더하면 경계가 다시 드러난다. 다만 영상 전체에서 평균한 수치만으로는 실제 하중이 걸리는 좁은 영역 안에서 깊이가 얼마나 정확한지 알기 어렵다. [§§V-B–C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2610.31334v2#page=8)

### 비교 대상을 바꾸면 어디까지 결론이 유지될까

학습한 모델에서 입력 한 장을 빼는 실험으로는 다른 한 장이 얼마나 기여하는지 볼 수 있다. 한 종류의 입력만 쓰도록 따로 학습한 모델까지 포함하면 기준이 달라진다. 촉각만으로 깊이를 추정할 때 전용 SITR 모델의 MSE는 0.0156 mm²로 VisTacFusion의 0.0170 mm²보다 낮다. 두 영상을 모두 쓰고 MAE와 이후 구조를 고정한 채 SITR을 Sparsh-X로 교체한 경우에는 깊이 MSE 0.0107 mm², 각도 오차 0.655°였다. 이 두 모델 사이에서는 0.003°에 그친 각도 차이보다 깊이에서 차이가 두드러진다. [Table II](https://arxiv.org/pdf/2610.31334v2#page=5)

[Table III](https://arxiv.org/pdf/2610.31334v2#page=6)에서는 SITR과 MAE, 예측 head를 고정하고 두 영상의 정보를 주고받는 방식을 바꿨다. 두 영상을 넣으면 대칭형 MBT의 깊이 MSE(0.0062 mm²)와 법선 MSE(0.0071)가 더 낮다. 반면 각도 오차는 VisTacFusion이 0.652°, MBT가 0.747°이고 이동 L1도 각각 0.0053과 0.0054로 VisTacFusion 쪽이 더 낮다. 대칭형 MBT는 bottleneck token 4개와 학습 가능한 파라미터 8,300만 개를 쓰고, VisTacFusion은 token 16개와 학습 가능한 파라미터 9,250만 개를 쓴다. 두 설계의 전체 성능을 비교한 결과다. Attention의 방향만 바꾼 효과를 분리하려면 token 수와 파라미터 수도 맞춰야 한다.

### 학습 조건과 센서 내구성

별도의 실험에서 학습 내내 두 영상을 넣고 평가 때도 두 영상을 주면 깊이 MSE는 0.0058 mm², 각도 오차는 0.675°였다. 학습 입력을 앞의 70/25/5 비율로 섞으면 0.0065 mm²와 0.644°였다. 깊이와 각도 중 무엇을 우선하느냐에 따라 유리한 학습 조건이 달라진다. Fig. 5(d)의 두 조건은 평가할 때 항상 두 영상을 넣는다. 실행 시 영상 한 장이 빠졌을 때의 성능은 Table II에서 확인할 수 있다. [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 5](https://arxiv.org/pdf/2610.31334v2#page=7)

{% assign ablations = page.figures[3] %}
{% include paper-figure.html figure=ablations lang="ko" %}

합성 데이터에는 같은 12개 물체의 시각 영상과 깊이, 법선을 Blender로 렌더링해 썼다. 실측 학습 쌍으로만 U-Net과 PatchGAN 판별기를 학습한 뒤, 렌더링한 깊이의 배율을 ±15% 범위에서 무작위로 바꿔 U-Net으로 촉각 영상을 만들었다. 실측과 합성을 1 대 1.27로 섞어 학습하고 실제 영상 쌍에서 평가했을 때 깊이 MSE는 0.0066 mm², 각도 오차는 0.652°였다. 실측만으로 학습하면 0.0079 mm²와 0.720°였다. 섞은 조건에서는 150 epoch, 실측만 쓴 조건에서는 100 epoch를 학습했고 데이터 크기에 따라서도 업데이트 횟수가 달라졌다. 모델을 더 많이 업데이트한 효과도 결과에 섞였을 수 있다. [§V-A](https://arxiv.org/pdf/2610.31334v2#page=5) · [§V-C](https://arxiv.org/pdf/2610.31334v2#page=6) · [Fig. 6](https://arxiv.org/pdf/2610.31334v2#page=7)

별도 내구성 시험에서는 구형 압자로 접촉면을 수직 방향으로 20 N씩 45,000회 넘게 눌렀다. 저자들에 따르면 접촉막에 균열이나 층간 박리가 보이지 않았고 조명에 따른 영상 전환도 유지됐다. 미끄러질 때의 마모, 오염, 광학적 drift는 정량화하지 않았다. 로봇 팔의 역할은 오프라인 인식 평가에 쓸 데이터를 모으는 것이었고, 이 추정값으로 로봇을 제어하는 폐루프 조작 실험은 보고하지 않았다. [§V-A, 내구성 시험](https://arxiv.org/pdf/2610.31334v2#page=4)

## 추가 분석

막대 사례에서 접촉 형상 추정에 가져올 만한 설계는 촉각 encoder에서 출력까지 위치 정보를 유지하는 경로다. 그 경로에 물체의 전체 모습을 요약한 정보를 더하면 국소적인 형상 판단을 보완할 수 있다.

**한계(필자의 판단).** 같은 위치에서 두 영상을 찍더라도 물체가 움직이면 서로 다른 접촉 부위가 찍힐 수 있어, 접촉을 고정한 이번 실험만으로는 동작 중의 오차를 알기 어렵다. [§III](https://arxiv.org/pdf/2610.31334v2#page=3)

**확인 제안.** 같은 막대를 일정한 속도로 움직이면서 두 촬영 사이의 시간을 바꾸고, 촬영 시각에 맞춰 따로 측정한 막의 변형을 기준으로 접촉 영역 안에서 촉각 단독과 두 입력의 깊이 오차를 비교해 보자.

### 관련 논문

- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
- [Explicit Contact Fields가 물리 좌표에서 센서 간 차이를 줄이는 방법](/paper/p/2612.09141/)
