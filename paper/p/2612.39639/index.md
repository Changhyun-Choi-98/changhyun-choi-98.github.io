---
layout: paper-brief
nav_exclude: true
section: paper
title: "TacSpace: Kinematic Hand-Cloud Querying with Spatial Tactile-Geometric Fusion for Contact-Rich Dexterous Manipulation"
description: "TacSpace pairs fingertip forces with nearby 3D geometry. Why did toaster task success rise from 18 to 24 in 30 trials when all three variants used touch?"
paper_id: arxiv:2612.39639
permalink: /paper/p/2612.39639/
comment_id: paper-2612.39639
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Xingting Li", "Yifan Han", "Yue Yuan", "Wei Hou", "Han Liu", "Congsheng Xu", "Chuqiao Lyu", "Shoujie Li", "Wenbo Ding"]
affiliations: ["Shenzhen Ubiquitous Data Enabling Key Lab, Shenzhen International Graduate School, Tsinghua University", "School of Artificial Intelligence, Shanghai Jiao Tong University", "Xspark AI", "School of Mechanical and Aerospace Engineering, Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39639v1
aliases: ["TacSpace"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.39639v1
  - label: Project and videos
    url: https://tacspace2026.github.io/
summary: "A five-finger hand inserted bread and pressed the toaster lever in 18 of 30 trials with global vision and touch, 21 with hand geometry added, and 24 with the full TacSpace policy. The final step lets the policy revisit individual contacts after it has read the instruction and the scene."
summary_ko: "다섯 손가락으로 식빵을 넣고 토스터 레버까지 누르는 데 성공한 횟수는 시각과 촉각을 각각 요약하면 30회 중 18회, 손의 3D 형상을 더하면 21회, TacSpace 전체를 쓰면 24회였다. 마지막 단계에서는 지시와 장면을 해석한 뒤 개별 접촉 지점의 정보를 다시 읽는다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.3d-perception, contribution.method, artifact.policy, goal.success-improvement, goal.precision, goal.robustness, release.demo-video]
featured_tags: [topic.dexterous-manipulation, signal.fingertip-3d-force, modality.point-cloud, fusion.cross-attention, metric.real-robot-success-rate]
conditions:
  - label: "UR5 and 12-DoF right XHand · 80 teleoperated demonstrations per task, 480 in total"
    source: "§IV-A, Fig. 4, p. 5"
    tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, annotation.language-instruction, annotation.action-label, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, morphology.five-finger, modality.proprioception]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.touch, site.fingertip, granularity.per-taxel, signal.3d-force, signal.normal-force, signal.shear-force, origin.measured, stage.data-collection]
  - label: "TacSpace · fine-tuned Uni3D and multimodal Transformer, new PointNeXt tactile encoder, local readout and action expert"
    source: "§III-A–C, Eqs. 1–6, Fig. 2 and §IV-A, pp. 3–5"
    tags: [methodrole.proposed-method, family.vla, family.tactile-encoder, family.multimodal-encoder, lineage.pretrained, lineage.vision-encoder, adapt.input-extension, adapt.module-addition, traincoverage.multi-task-training, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, backbone.transformer, backbone.mlp, fusion.late-fusion, fusion.gating, fusion.cross-attention, mechanism.flow-matching, objective.velocity-prediction, repro.hyperparameters, modality.language, modality.proprioception, frame.robot-base-frame, action.cartesian-delta, action.joint-position, inference.multi-step, inference.sampling]
    sensors: &observations
      - [modality.rgb-d, modality.point-cloud, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, granularity.per-taxel, signal.normal-force, signal.shear-force, signal.3d-force, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "TacSpace instruction pathway · fixed CLIP text encoder with a learned projection"
    source: "§III-B–C, pp. 4–5"
    tags: [methodrole.proposed-method, modality.language, lineage.pretrained, adapt.frozen-backbone]
  - label: "TacSpace · real UR5 and XHand · six nominal tasks, 30 trials each · mean 77.8%"
    source: "Table I, §IV-A–B and Figs. 4–6, pp. 5–7"
    tags: [methodrole.proposed-method, family.vla, system.end-to-end-policy, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, morphology.five-finger, modality.language, modality.proprioception, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.insertion, task.wiping, task.tool-use, task.pouring, object.occlusion, object.tight-tolerance, object.sustained-contact, execution.closed-loop, execution.action-chunking, execution.receding-horizon, exposure.in-distribution, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *observations
  - label: "DP3 · real UR5 and XHand · 80 demonstrations per task, separate training · mean 61.1%"
    source: "Table I and §IV-A–B, pp. 5–6"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, modality.point-cloud, mechanism.diffusion, traincoverage.single-task-training, exposure.in-distribution, protocol.closed-loop-rollout, metric.success-rate]
  - label: "3D-ViTac · real UR5 and XHand · globally pooled scene and taxel points, separate training · mean 64.4%"
    source: "Table I and §IV-A–B, pp. 5–7"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, modality.point-cloud, traincoverage.single-task-training, exposure.in-distribution, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-taxel, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "FP3 · real UR5 and XHand · vision-only baseline, shared checkpoint trained on 480 demonstrations · mean 62.2%"
    source: "Table I, §IV-A–B and §IV-D, pp. 5–6, 8"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, modality.point-cloud, ablation.vision-only, traincoverage.multi-task-training, trainstage.fine-tuning, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real ablations · taxels and global pooling without FK surface, 58.9% · FK surface with global pooling, 70.0%"
    source: "§IV-D, Table III, p. 8, nominal trial protocol pp. 5–6"
    tags: [methodrole.ablation, evalenv.real-robot, eef.dexterous-hand, probe.controlled-ablation, ablation.with-touch, ablation.compute-matched, ablation.data-matched, traincoverage.multi-task-training, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *observations
  - label: "TacSpace · real zero-shot changes to board height, liquid load, cup and illumination · 15 trials each, mean 65.0%"
    source: "§IV-C, Table II and Fig. 7, pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, exposure.zero-shot, exposure.out-of-distribution, task.wiping, task.pouring, task.tool-use, task.grasping, robust.visual-shift, robust.object-perturbation, goal.generalization, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *observations
  - label: "FP3 · same four real zero-shot variations · mean 41.7%"
    source: "§IV-C, Table II and Fig. 7, p. 7"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, modality.point-cloud, exposure.zero-shot, exposure.out-of-distribution, ablation.vision-only, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "TacSpace · 30 additional demonstrations per task, rank-16 LoRA · shifted slot 46.7%, different spray bottle 26.7% in 15 real trials each"
    source: "§IV-A, p. 5 and §IV-C, Table II and Fig. 7, p. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, exposure.few-shot, exposure.out-of-distribution, adapt.lora, transfer.few-shot-adaptation, task.insertion, task.tool-use, robust.object-perturbation, goal.generalization, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *observations
  - label: "FP3 · same real few-shot protocol · shifted slot 20.0%, different spray bottle 0.0%"
    source: "§IV-C, Table II and Fig. 7, p. 7"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, modality.point-cloud, exposure.few-shot, exposure.out-of-distribution, adapt.lora, transfer.few-shot-adaptation, task.insertion, task.tool-use, ablation.vision-only, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Offline · three variants, 60 unseen observations per task for finger-pad errors, separate spatial sensitivity maps"
    source: "§IV-E, Figs. 8–9, pp. 8–9"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, probe.error-analysis, probe.input-perturbation, exposure.held-out, metric.pose-error, statistics.standard-error]
  - label: "Offline · 240 unseen contact observations · proximal point masking and two-frame tactile zeroing"
    source: "§IV-E, Fig. 10, pp. 9–10"
    tags: [methodrole.ablation, evalenv.offline-replay, exposure.held-out, protocol.offline-evaluation, protocol.open-loop-prediction, probe.counterfactual-test, probe.input-perturbation, object.occlusion, ablation.sensor-dropout]
    sensors:
      - [modality.point-cloud, cameraview.external-camera, origin.measured, use.policy-input, stage.offline-assessment]
      - [modality.touch, site.fingertip, granularity.per-taxel, signal.3d-force, origin.measured, use.policy-input, stage.offline-assessment]
figures:
  - image: /paper/p/2612.39639/images/fig3-hand-cloud.webp
    alt:
      en: "Raw and augmented point clouds for six tasks and the visual and tactile views of a hand gripping a slice of bread."
      ko: "여섯 과제의 원래 point cloud와 손을 추가한 결과, 식빵을 잡은 손의 시각과 촉각 정보."
    caption:
      en: "Follow the two paths in (b). The blue hand supplies the same locations to both encoders. The camera sees the brown slice, and the purple points mark the fingertip arrays."
      ko: "(b)의 두 경로를 따라가면 파란색 손이 양쪽 encoder에 공통 위치를 제공한다. 갈색 빵은 카메라가 본 부분이고 보라색 점은 손끝의 센서 배열이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.39639v1#page=4
  - image: /paper/p/2612.39639/images/fig2-architecture.webp
    alt:
      en: "The scene and tactile encoders send global tokens to a Transformer and local tokens to a memory read by cross-attention."
      ko: "시각과 촉각 encoder가 global token은 Transformer에, local token은 cross-attention으로 읽을 memory에 보내는 구조."
    caption:
      en: "The upper arrow carries the base condition directly to the sum. The lower path reads the anchor tokens and adds a gated correction before the action expert predicts a velocity."
      ko: "위쪽 화살표는 기본 조건을 덧셈 지점까지 그대로 보낸다. 아래쪽 경로는 anchor token을 읽고 gate를 거쳐 보정값을 더한다. 그다음 action expert가 속도를 예측한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.39639v1#page=3
  - image: /paper/p/2612.39639/images/fig5-rollouts.webp
    alt:
      en: "Five stages of each real task on the UR5 and XHand, including bread insertion and lever actuation in the third row."
      ko: "UR5와 XHand가 수행한 여섯 과제의 다섯 단계. 셋째 줄에는 식빵을 넣고 레버를 누르는 과정이 보인다."
    caption:
      en: "Read across the third row. The slice reaches the slot in the fourth panel. The fifth panel shows the separate lever press required for credit."
      ko: "셋째 줄을 왼쪽부터 보면 네 번째 장면에서 빵이 슬롯에 들어간다. 성공으로 인정받으려면 다섯 번째 장면처럼 레버까지 눌러야 한다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.39639v1#page=6
  - image: /paper/p/2612.39639/images/fig10-masking.webp
    alt:
      en: "Hand surface displacement after scene masking, joint drift across masking levels and joint drift when tactile forces are zeroed."
      ko: "장면 일부를 가린 뒤 손 표면이 이동한 거리, 가린 비율에 따른 관절각 변화, 손끝 힘을 0으로 바꿨을 때의 관절각 변화."
    caption:
      en: "In (a) the two numbers give displacement in the base frame and after aligning wrists, in mm. In (c) points above the diagonal indicate greater joint drift from zeroing forces than from masking nearby scene points."
      ko: "(a)의 두 수는 베이스 좌표계에서 잰 이동 거리와 손목을 맞춘 뒤 잰 이동 거리다. 단위는 mm다. (c)의 대각선 위에서는 가까운 장면을 가릴 때보다 힘을 0으로 바꿀 때 관절각이 더 많이 변했다."
    locator: "Fig. 10 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.39639v1#page=10
---

## At a Glance

- **Problem.** As a hand carries bread over a toaster, the fingers can hide the slot. A force reading tells which part of a finger is loaded, but its location in the scene moves with the finger.
- **Contribution.** TacSpace uses joint measurements to place the hand surface and fingertip sensors in the same 3D scene, even where the camera loses sight of the fingers.
- **Novelty.** The policy keeps local scene and touch features at 128 shared locations. After reading the instruction, robot state and global observations, it queries these features to refine the next action chunk.
- **Evidence.** Across six real tasks with 30 trials each, mean success rose from 58.9% with global pooling to 70.0% with hand geometry and 77.8% with the final local readout.
- **Limitation.** All three variants use touch. The authors tested the effect of zeroing forces on predicted motion offline. The resulting change in real task success remains unknown.

{% assign geometry = page.figures[0] %}{% include paper-figure.html figure=geometry lang="en" %}

## Mechanism

### When the hand blocks the slot

In Toast Placing, a UR5 arm with a 12-DoF right XHand approaches a slice standing in a rack, grips it and carries it over the toaster. A finger bending toward a fixed camera can travel some distance in depth while barely moving in the image. A force reading on the far side of the slice could even project onto the visible side. Which part of the scene should the policy associate with that reading? [§I](https://arxiv.org/pdf/2612.39639v1#page=2) · [Fig. 5](https://arxiv.org/pdf/2612.39639v1#page=6)

TacSpace takes two observations 0.1 seconds apart. For each, **forward kinematics (FK)** uses the measured end-effector pose and 12 joint angles to place 512 samples of the hand surface in the robot base frame. Farthest point sampling starts from a fixed surface index and repeatedly adds the point farthest from the selected set. The resulting 128 locations, called anchors, give two encoders the same centers to inspect in that frame. FK supplies the locations of hidden fingers. The shape of the slot still has to come from visible scene points. [§III-A](https://arxiv.org/pdf/2612.39639v1#page=3)

| Input per observation | Measurements | What FK adds |
| --- | --- | --- |
| Scene, 4,128 × 6 | A fixed RealSense L515 records RGB-D at 30 Hz. Calibration maps depth into the base frame. Cropping and sampling retain 4,000 XYZ and RGB rows. | 128 anchor positions with a learned three-channel feature |
| Touch, 1,112 × 6 | Each of five fingertips has 120 sensing elements, or taxels. Each row pairs the taxel’s current XYZ from FK with one normal and two tangential force components. | All 512 surface positions with a separate learned three-channel feature |

As the grasp turns, the positions change in base coordinates while the force components stay in the sensor’s own axes. An extra source embedding distinguishes a sample on the hand model from a real taxel reporting zero load. [CAFT locates each reading relative to its fingertip](/paper/p/2612.36765/). TacSpace also needs to know where that fingertip is relative to the bread. [Eqs. 1–2](https://arxiv.org/pdf/2612.39639v1#page=3)

### Two ways for a contact to affect the next move

Uni3D builds 32-point patches around 384 camera points and all 128 hand anchors. A patch can include the fingertip and the visible edge of the bread. In the tactile branch, PointNeXt averages features from the nearest 16 taxels at each of 128 taxel centers and gathers hand features at the shared anchors. It interpolates coarser features from three neighbors and applies self-attention across hand and taxel tokens. A hand anchor can therefore carry evidence of load even when no sensor lies exactly at its center. [§III-A](https://arxiv.org/pdf/2612.39639v1#page=4)

**Global context.** Each encoder returns a summary token per observation. Add two robot state tokens encoding position, roll, pitch, yaw and hand angles, plus one instruction token from a frozen CLIP text encoder and a learned projection. An 18-layer Transformer processes these seven tokens of width 1,024 with modality and time embeddings. Averaging valid outputs gives the base condition c, which already contains touch. [Eq. 3](https://arxiv.org/pdf/2612.39639v1#page=4)

**Local readout.** For each anchor the policy also keeps the scene and tactile features separate. Across two frames that makes 512 tokens of width 256. Two tokens at one location in one frame share position and time encodings but carry different modality labels. A learned query plus a projection of c reads these tokens through two blocks of four-head cross-attention. The resulting correction g enters the action expert through **c + tanh(α) g**. The learned scalar α starts at zero and is shared across observations. The query can change which contacts matter as the hand moves from gripping bread to pressing the lever. [Eqs. 4–5](https://arxiv.org/pdf/2612.39639v1#page=4)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

### From demonstrations to a lever press

The authors recorded 80 demonstrations per task at 10 Hz with an HTC Vive tracker and a MANUS glove. They trained one policy on all 480 for 30 epochs with AdamW and batches of 128. The learning rate was 0.00001 for the pretrained Uni3D and multimodal Transformer and 0.0001 for the new tactile encoder, local readout and action expert. Each demonstration target A is a 16 × 18 action chunk, standardized channel by channel. Each action gives a six-dimensional pose offset from the end-effector pose at observation time, expressed in base coordinates, and 12 absolute hand joint targets. [§§III-C and IV-A](https://arxiv.org/pdf/2612.39639v1#page=5)

For **flow matching**, draw Gaussian noise ε and rescale a Beta(1.5, 1) sample to a time τ between 0.001 and 1. The expert sees (1 − τ)A + τε. Its 18-layer causal Transformer processes one token per action, using the refined condition and time to modulate layer normalization. The loss penalizes squared error against the velocity ε − A. Since τ = 1 means noise, inference integrates backward to zero in ten uniform Euler steps, keeping the condition fixed. [Eq. 6 and execution settings](https://arxiv.org/pdf/2612.39639v1#page=5)

The robot executes the first eight commands at 10 Hz before the policy reads a fresh pair of observations. That is 0.8 seconds of planned motion. If the bread catches on the rim during this interval, the next plan can use the latest readings. The paper describes no immediate replanning trigger and reports no specific rescue maneuver. The trial still fails if the slice goes in but the lever does not move far enough. Human intervention, dropping or tipping an object, timeout and protective stops also preclude success. [Evaluation, Fig. 5](https://arxiv.org/pdf/2612.39639v1#page=6) · [Failures, Fig. 6c](https://arxiv.org/pdf/2612.39639v1#page=7)

{% assign rollout = page.figures[2] %}{% include paper-figure.html figure=rollout lang="en" %}

## Evidence

### What do three more toaster successes tell us?

The authors reset the arm and hand to the same home pose for each task and used matched starting regions. Each cell below counts complete five-stage successes in **30 real trials** on the UR5 and XHand. I reconstructed counts from the reported percentages. DP3 and FP3 used vision without touch. Both 3D-ViTac and TacSpace used fingertip measurements. The former pools visual points and taxels into a single feature, losing direct access to separate contact sites. [Table I](https://arxiv.org/pdf/2612.39639v1#page=5) · [§IV-B](https://arxiv.org/pdf/2612.39639v1#page=6)

| Task | DP3 | 3D-ViTac | FP3 | TacSpace |
| --- | ---: | ---: | ---: | ---: |
| Board Wiping | 25 | 26 | 22 | 28 |
| Tea Pouring | 24 | 22 | 17 | 26 |
| Toast Placing | 20 | 18 | 21 | 24 |
| Cup Extraction | 20 | 23 | 22 | 26 |
| Water Dripping | 9 | 11 | 10 | 13 |
| Plant Watering | 12 | 16 | 20 | 23 |
| Mean success | 61.1% | 64.4% | 62.2% | 77.8% |

The authors report a 13.4 percentage point lead over 3D-ViTac using the displayed means. The counts give 140 versus 116 successes in 180 trials each. DP3 and 3D-ViTac trained separately on 80 demonstrations per task. FP3 and TacSpace each shared a checkpoint across all six. Even the leading policy completed only 13 water transfers in 30 attempts under a rule that also required reinserting the dropper into its tube. [§IV-A](https://arxiv.org/pdf/2612.39639v1#page=5) · [Scoring](https://arxiv.org/pdf/2612.39639v1#page=6)

[Table III](https://arxiv.org/pdf/2612.39639v1#page=8) holds the demonstrations, backbone, training budget and evaluation protocol fixed. The first variant still receives the position and force of each taxel before pooling. The middle variant adds hand geometry inside both encoders but still sends only global summaries to the conditioning network. Only the last variant lets the resulting condition query the local features again.

| Variant | Toast Placing | Water Dripping | Six tasks |
| --- | ---: | ---: | ---: |
| w/o Hand Query | 18/30 | 8/30 | 58.9% |
| w/ Hand Query | 21/30 | 12/30 | 70.0% |
| TacSpace | 24/30 | 13/30 | 77.8% |

On toast, each change adds three completions, or ten percentage points. The second gain measures local retrieval together with gated injection. The scores leave open how many failures occurred at the slot and how many at the lever. Across tasks, global touch without the hand surface even trails FP3 by 3.3 points. The strongest evidence here concerns how to use the measured forces.

### When the slot moves

For the shifted slot, the authors gave each policy **30 additional demonstrations**. TacSpace froze early geometric layers and applied rank-16 LoRA to upper encoder blocks, the local readout with its gate and the action expert. It completed 7/15 trials against FP3’s 3/15. With 30 examples of using a replacement spray bottle, the scores were 4/15 versus 0/15. The four zero-shot changes were a raised board, 100 instead of 300 mL in the pitcher, a different cup color and shape, and flashing lights during Water Dripping. Across those four, TacSpace completed 39/60 trials and FP3 25/60. [Table II and Fig. 7](https://arxiv.org/pdf/2612.39639v1#page=7) · [LoRA settings](https://arxiv.org/pdf/2612.39639v1#page=5)

### Does stability under occlusion imply that the policy uses touch?

In a separate offline test on 40 unseen contact observations per task, the authors removed the 80% of current scene points closest to the hand. For Toast Placing, the predicted hand surface at step eight shifted by 8.8, 5.9 and 3.1 mm respectively in the order above. Each distance is measured against that model’s own unperturbed prediction. In a separate comparison against **demonstrated** finger-pad positions over eight steps, TacSpace reduced mean error by 9.4–15.4% across tasks relative to w/o Hand Query, using 60 unseen observations per task. [§IV-E and Fig. 9](https://arxiv.org/pdf/2612.39639v1#page=9)

With all points restored, the authors zeroed forces in **both** frames. Across all 240 samples, TacSpace’s mean joint drift over eight steps was 1.78 times its drift under visual masking. The model reacts to touch even when relatively stable under occlusion. Neither perturbation tells us whether the resulting commands would complete the task. [Fig. 10](https://arxiv.org/pdf/2612.39639v1#page=10)

{% assign masking = page.figures[3] %}{% include paper-figure.html figure=masking lang="en" %}

## Further Analysis

I would keep the same spatial anchors when testing how much contact feedback helps a hand find the slot. The authors identify depth noise before contact and unmeasured palm contact as remaining sources of error. [§IV-B](https://arxiv.org/pdf/2612.39639v1#page=7)

**Proposed check.** Train a second policy on the same demonstrations with force channels masked throughout, preserving taxel positions, FK geometry and the local readout. From matched starts, score insertion and lever actuation separately to locate any gain from measured force.

### Related Papers

- [TacFRS revises commands within a chunk using fresh touch and tests a toaster press separately](/paper/p/2612.30045/).
- [4DTac estimates contact from RGB and gripper motion on a UR5 without tactile sensors](/paper/p/2612.36281/).

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 식빵을 토스터 위로 옮기면 손가락이 슬롯을 가린다. 힘을 측정한 지점은 손가락을 기준으로 고정돼 있어도 손가락을 구부릴 때마다 장면 속 위치가 바뀐다.
- **기여.** TacSpace는 관절 상태로 손 표면과 손끝 센서의 3D 위치를 계산한다. 카메라에서 손가락이 가려져도 어느 지점에서 힘을 쟀는지 알 수 있다.
- **Novelty.** 손 표면 128개 지점마다 시각과 촉각의 local feature를 보존한다. 지시, 로봇 상태, 전체 관측을 먼저 해석하고 이 지점들을 다시 조회해 다음 action chunk를 보정한다.
- **검증.** 실물 여섯 과제를 각각 30회 수행한 평균 success rate는 global pooling을 쓰면 58.9%, 손 형상을 더하면 70.0%, 마지막에 local feature까지 다시 읽으면 77.8%였다.
- **한계.** 세 모델 모두 촉각을 쓴다. 손끝 힘을 0으로 바꿨을 때는 offline에서 예측한 동작의 변화만 쟀다. 실물 성공률이 얼마나 달라질지는 알 수 없다.

{% assign geometry = page.figures[0] %}{% include paper-figure.html figure=geometry lang="ko" %}

## 작동 원리

### 손이 토스터 슬롯을 가릴 때

Toast Placing에서 UR5에 장착한 오른손 12자유도 XHand가 거치대에 세운 식빵 한 장에 다가간다. 손가락으로 빵을 잡아 토스터 위로 옮긴다. 이때 손가락이 고정 카메라 쪽으로 굽으면 실제 깊이가 꽤 바뀌어도 영상에서 같은 자리처럼 보일 수 있다. 빵 뒤에서 누르는 손끝을 영상에 투영하면 앞쪽 표면에 점이 찍힐 수도 있다. 손끝에서 측정한 힘을 장면의 어느 부분과 연결해야 할까? [§I](https://arxiv.org/pdf/2612.39639v1#page=2) · [Fig. 5](https://arxiv.org/pdf/2612.39639v1#page=6)

TacSpace는 0.1초 간격의 관측 두 개를 쓴다. **Forward kinematics(FK)**는 관절각을 이용해 각 부위의 위치를 구하는 계산이다. 각 시점에서 측정한 end-effector pose와 손 관절각 12개를 이용해 손 표면의 점 512개를 로봇 베이스 좌표계에 놓는다. 고정된 표면 인덱스 하나에서 출발해 지금까지 고른 점들로부터 가장 멀리 떨어진 점을 하나씩 더한다. 이 farthest point sampling으로 고른 128개 지점이 두 encoder가 같은 프레임에서 함께 쓰는 중심점인 **anchor**다. FK로 가려진 손가락의 위치를 알 수 있다. 슬롯의 형상은 여전히 카메라로 관측한 영역에 의존한다. [§III-A](https://arxiv.org/pdf/2612.39639v1#page=3)

| 시점당 입력 | 관측값 | FK로 추가하는 정보 |
| --- | --- | --- |
| Scene, 4,128 × 6 | 고정된 RealSense L515가 30 Hz로 RGB-D를 찍는다. 카메라 보정값으로 깊이를 베이스 좌표계에 옮긴 뒤 작업 영역 안에서 XYZ와 RGB를 담은 4,000개 점을 고른다. | Anchor 128개의 위치에 학습한 3채널 feature를 붙인다. |
| Touch, 1,112 × 6 | 손끝마다 힘을 감지하는 소자(taxel)가 120개씩 있다. 한 행에 FK로 구한 현재 taxel의 XYZ와 법선 방향 힘 하나, 접선 방향 힘 두 개를 넣는다. | 손 표면 512개 점 전체에 별도로 학습한 3채널 feature를 붙인다. |

손이 돌아가면 베이스 좌표계에서 각 점의 위치가 바뀐다. 힘의 세 성분은 측정한 센서의 축을 그대로 쓴다. 점이 어디서 왔는지 표시하는 source embedding이 있어 손 모델에서 만든 점과 실제로 힘이 0인 taxel을 구분할 수 있다. [CAFT는 각 손끝을 기준으로 측정 위치를 기록한다](/paper/p/2612.36765/). TacSpace에서는 그 손끝이 빵을 기준으로 어디에 있는지도 중요하다. [Eqs. 1–2](https://arxiv.org/pdf/2612.39639v1#page=3)

### 한 번의 접촉이 다음 동작에 반영되는 두 경로

시각 encoder인 Uni3D는 카메라에서 관측한 점 384개와 손의 anchor 128개를 중심으로 각각 점 32개짜리 patch를 만든다. 한 patch 안에 손끝과 카메라에 보이는 빵의 모서리가 함께 들어갈 수 있다. 촉각 쪽 PointNeXt는 taxel 중에서 중심 128개를 고르고 중심마다 가장 가까운 taxel 16개의 feature를 평균한다. 이와 별도로 공통 anchor에서 손 표면의 feature를 가져온다. 더 넓은 영역에서 얻은 feature는 가까운 세 점으로 보간한 뒤 손과 taxel의 token을 모아 self-attention을 적용한다. 이 과정을 거치면 중심에 센서가 없는 anchor에도 주변에서 측정한 힘의 정보가 담긴다. [§III-A](https://arxiv.org/pdf/2612.39639v1#page=4)

**전체 상황 파악.** 각 encoder가 시점마다 요약 token을 하나씩 출력해 두 프레임에서 네 개가 나온다. 로봇의 말단 위치와 roll, pitch, yaw, 손 관절각을 담은 상태 token 두 개를 더한다. 고정한 CLIP text encoder와 학습하는 projection을 거쳐 지시문도 token 하나가 된다. 너비 1,024의 token 일곱 개에 modality와 시점 정보를 더해 18층 Transformer에 넣고 유효한 출력을 평균한다. 이렇게 나온 기본 조건 c에는 이미 촉각 정보가 들어 있다. [Eq. 3](https://arxiv.org/pdf/2612.39639v1#page=4)

**필요한 지점 다시 읽기.** 각 anchor의 시각과 촉각 feature는 따로 보관한다. 두 시점을 합하면 너비 256의 token이 512개다. 한 시점의 같은 지점을 나타내는 두 token은 위치와 시점 정보를 공유하고 modality 표시는 다르다. 학습한 query에 c를 투영해 더한 뒤 4개 head를 가진 cross-attention block 두 개로 이 token들을 읽는다. 얻은 보정값 g를 **c + tanh(α) g** 형태로 action expert에 넘긴다. α는 0에서 학습을 시작해 모든 관측에 공유하는 scalar다. 빵을 잡는 단계에서 레버를 누르는 단계로 넘어갈 때 어느 지점을 중요하게 읽을지는 query에 따라 달라질 수 있다. [Eqs. 4–5](https://arxiv.org/pdf/2612.39639v1#page=4)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

### 시연에서 레버를 누르는 동작까지

저자들은 HTC Vive tracker와 MANUS glove로 원격 조작하며 각 과제의 시연 80개를 10 Hz로 기록했다. 여섯 과제의 시연 480개를 합쳐 policy 하나를 AdamW로 30 epoch 학습했다. Batch size는 128이고 사전 학습된 Uni3D와 multimodal Transformer에는 learning rate 0.00001을, 새로 초기화한 tactile encoder, local readout, action expert에는 0.0001을 적용했다. 시연에서 얻는 목표 A는 채널별로 표준화한 16 × 18 크기의 action chunk다. 각 action에는 관측 시점의 말단 pose에서 얼마나 움직일지 베이스 좌표계로 표현한 6차원 offset과 손 관절의 절대 목표각 12개가 들어간다. [§§III-C, IV-A](https://arxiv.org/pdf/2612.39639v1#page=5)

**Flow matching**에서는 Gaussian noise ε을 뽑고 Beta(1.5, 1)에서 뽑은 값을 0.001과 1 사이로 바꿔 시간 τ를 만든다. Action expert의 입력은 (1 − τ)A + τε이다. 18층 causal Transformer가 action 하나를 token 하나로 처리하고 시간과 앞서 보정한 조건에 따라 layer normalization을 조절한다. 예측한 속도와 목표 속도 ε − A 사이의 제곱 오차를 최소화한다. τ가 1일 때 출발점이 잡음이므로 inference에서는 조건을 고정한 채 τ를 1에서 0으로 줄이며 같은 간격으로 Euler 적분을 열 번 수행한다. [Eq. 6과 실행 설정](https://arxiv.org/pdf/2612.39639v1#page=5)

로봇은 앞의 여덟 명령을 10 Hz로 실행한 뒤 최신 관측 두 개로 계획을 다시 세운다. 이 0.8초 동안 빵이 슬롯 가장자리에 걸렸다면 다음 계획에서 최신 측정값을 쓸 수 있다. 논문에는 걸린 즉시 계획을 바꾸는 조건이나 특정 시도에서 빵을 다시 정렬해 성공한 과정이 나와 있지 않다. 빵이 슬롯에 들어가도 마지막에 레버를 충분히 누르지 못하면 실패다. 사람이 개입하거나 물체를 떨어뜨리거나 넘어뜨려도 성공으로 인정하지 않는다. 시간 초과와 보호 정지도 실패로 기록한다. [평가 기준과 Fig. 5](https://arxiv.org/pdf/2612.39639v1#page=6) · [실패 사례 Fig. 6c](https://arxiv.org/pdf/2612.39639v1#page=7)

{% assign rollout = page.figures[2] %}{% include paper-figure.html figure=rollout lang="ko" %}

## 검증 결과

### Local readout으로 늘어난 세 번의 성공은 무엇을 뜻할까?

저자들이 구성한 과제마다 로봇 팔과 손을 같은 초기 자세로 되돌리고 물체를 놓는 시작 영역을 맞췄다. 각 칸은 **실물 UR5와 XHand로 30회 시도**해 다섯 단계를 모두 마친 횟수다. 표에 보고된 백분율에서 필자가 역산했다. DP3와 FP3는 촉각 없이 시각을 사용했다. 3D-ViTac과 TacSpace는 모두 손끝 센서의 측정값을 받았다. 3D-ViTac은 장면의 점과 taxel을 하나의 feature로 요약해 이후에 개별 접촉 지점을 직접 조회하기 어렵다. [Table I](https://arxiv.org/pdf/2612.39639v1#page=5) · [§IV-B](https://arxiv.org/pdf/2612.39639v1#page=6)

| 과제 | DP3 | 3D-ViTac | FP3 | TacSpace |
| --- | ---: | ---: | ---: | ---: |
| Board Wiping | 25 | 26 | 22 | 28 |
| Tea Pouring | 24 | 22 | 17 | 26 |
| Toast Placing | 20 | 18 | 21 | 24 |
| Cup Extraction | 20 | 23 | 22 | 26 |
| Water Dripping | 9 | 11 | 10 | 13 |
| Plant Watering | 12 | 16 | 20 | 23 |
| 평균 success rate | 61.1% | 64.4% | 62.2% | 77.8% |

저자들이 보고한 3D-ViTac 대비 13.4%p 차이는 표에 표시한 평균끼리 뺀 값이다. 횟수로는 각 180회 중 TacSpace가 140회, 3D-ViTac이 116회다. DP3와 3D-ViTac은 과제마다 시연 80개로 따로 학습했다. FP3와 TacSpace는 각각 여섯 과제에 하나의 checkpoint를 공유했다. 모든 과제에서 앞선 TacSpace도 Water Dripping에서는 30회 중 13회에 그쳤다. 목표 용기에 물을 떨어뜨린 뒤 스포이트를 원래 튜브에 다시 꽂아야 성공한다. [§IV-A](https://arxiv.org/pdf/2612.39639v1#page=5) · [채점 기준](https://arxiv.org/pdf/2612.39639v1#page=6)

[Table III](https://arxiv.org/pdf/2612.39639v1#page=8)에서는 시연, backbone, 학습 예산, 평가 절차를 맞췄다. 첫 번째 모델도 pooling 전에 각 taxel의 위치와 힘을 받는다. 두 번째 모델은 양쪽 encoder에 손 형상을 더하되 조건을 만드는 네트워크에는 여전히 전체를 요약한 token만 보낸다. 마지막 모델에서야 이 조건으로 각 지점의 정보를 다시 조회할 수 있다.

| 구성 | Toast Placing | Water Dripping | 여섯 과제 평균 |
| --- | ---: | ---: | ---: |
| w/o Hand Query | 18/30 | 8/30 | 58.9% |
| w/ Hand Query | 21/30 | 12/30 | 70.0% |
| TacSpace | 24/30 | 13/30 | 77.8% |

식빵 과제에서는 구성을 바꿀 때마다 세 번씩 더 성공했다. 각각 10%p 차이다. 두 번째 비교에서는 local feature를 다시 읽고 gate를 통해 보정값을 더하는 두 과정이 함께 바뀌었다. 슬롯에 넣을 때 실패가 몇 건 줄었고 레버를 누를 때 몇 건 줄었는지까지는 알 수 없다. 손 표면 없이 촉각을 요약해 쓴 첫 모델은 여섯 과제 평균이 오히려 FP3보다 3.3%p 낮다. 이 실험에서 가장 분명하게 읽을 수 있는 결과는 이미 측정한 힘을 어떻게 활용하는지에 따른 차이다.

### 슬롯 위치가 바뀌면

슬롯을 옮긴 조건에서는 두 policy 모두 **시연 30개를 더 받아** 학습했다. TacSpace는 형상을 처리하는 초기 층을 고정하고 encoder 상위 block, gate를 포함한 local readout, action expert에 rank-16 LoRA를 적용했다. TacSpace는 15회 중 7회, FP3는 3회 성공했다. 분무기를 교체하고 시연 30개로 추가 학습했을 때는 각각 15회 중 4회와 0회였다. 추가 학습 없이 시험한 네 조건은 보드 높이 올리기, 주전자의 물을 300 mL에서 100 mL로 줄이기, 컵 색과 모양 바꾸기, Water Dripping 중 조명 깜빡이기다. 네 과제를 합쳐 TacSpace는 60회 중 39회, FP3는 25회 성공했다. [Table II와 Fig. 7](https://arxiv.org/pdf/2612.39639v1#page=7) · [LoRA 설정](https://arxiv.org/pdf/2612.39639v1#page=5)

### 장면을 가려도 예측이 비슷하면 촉각을 쓴다는 뜻일까?

별도의 offline 실험에서 과제별로 학습에 쓰지 않은 접촉 관측 40개를 골랐다. 현재 프레임의 장면 점 중 손 표면에 가까운 순서로 80%를 지웠다. 식빵 과제에서 여덟 번째 step에 예측한 손 표면의 위치는 위 표 순서대로 8.8, 5.9, 3.1 mm 달라졌다. 기준은 각 모델이 입력을 지우기 전에 예측한 자기 손의 위치다. 별도의 실험에서는 과제마다 처음 보는 관측 60개로 여덟 step 동안 예측한 손가락 패드 중심과 **시연의 패드 중심** 사이의 거리를 쟀다. TacSpace의 평균 오차는 w/o Hand Query보다 과제에 따라 9.4~15.4% 작았다. [§IV-E와 Fig. 9](https://arxiv.org/pdf/2612.39639v1#page=9)

다음에는 장면 점을 모두 복원하고 **두 프레임의 손끝 힘**만 0으로 바꿨다. 240개 표본 전체에서 TacSpace가 여덟 step 동안 예측한 관절각의 평균 변화량은 장면 점을 80% 지웠을 때의 1.78배였다. 장면 일부가 사라져도 예측이 비교적 일정했던 모델이 촉각의 변화에는 반응했다. 어느 조건에서도 바뀐 명령을 실제 로봇이 수행해 과제를 끝낼 수 있는지까지 확인하지는 않았다. [Fig. 10](https://arxiv.org/pdf/2612.39639v1#page=10)

{% assign masking = page.figures[3] %}{% include paper-figure.html figure=masking lang="ko" %}

## 추가 분석

필자는 손끝 힘이 슬롯 정렬에 얼마나 도움이 되는지 평가할 때 두 조건에서 손 표면의 anchor를 그대로 유지하겠다. 저자들은 접촉 전 깊이 측정 오차와 센서가 없는 손바닥의 접촉을 남은 실패 원인으로 꼽았다. [§IV-B](https://arxiv.org/pdf/2612.39639v1#page=7)

**확인 제안.** 같은 시연으로 taxel 위치, FK 형상과 local readout을 유지하고 학습과 실행 내내 힘 채널만 가린 policy를 하나 더 만든다. 물체의 시작 위치를 맞춘 뒤 식빵 삽입과 레버 작동을 따로 채점하면 실제 측정한 힘이 어느 단계에서 도움이 되는지 확인할 수 있다.

### 관련 논문

- [TacFRS는 chunk 실행 중 새 촉각으로 명령을 수정하고 토스터 누르기를 별도 과제로 평가한다](/paper/p/2612.30045/).
- [4DTac은 촉각 센서가 없는 UR5에서 RGB와 그리퍼 움직임으로 접촉을 추정한다](/paper/p/2612.36281/).
