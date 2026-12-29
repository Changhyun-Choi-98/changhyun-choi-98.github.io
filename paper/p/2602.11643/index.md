---
layout: paper-brief
nav_exclude: true
section: paper
title: "ViTaS: Visual Tactile Soft Fusion Contrastive Learning for Visuomotor Learning"
description: "ViTaS moved bottles between fridge shelves in 19 of 25 trials versus 10 for a three-camera policy. What can the comparison tell us about touch?"
paper_id: arxiv:2602.11643
permalink: /paper/p/2602.11643/
comment_id: paper-2602.11643
date: 2026-12-29
published_on: 2026-02-12
language: en
comments: true
authors: ["Yufeng Tian", "Shuiqi Cheng", "Tianming Wei", "Tianxing Zhou", "Yuanhang Zhang", "Zixian Liu", "Qianwei Han", "Zhecheng Yuan", "Huazhe Xu"]
affiliations: ["Shanghai Qi Zhi Institute", "Harbin Institute of Technology", "Tsinghua University", "The University of Hong Kong", "Carnegie Mellon University"]
venue: "ICRA 2026 (as listed by the authors)"
paper_version: v2
paper_url: https://arxiv.org/abs/2602.11643v2
aliases: ["ViTaS", "Soft Fusion Contrastive Learning", "3D-ViTaC", "Galaxea-R1", "Fridge Pick Place", "Table Pick Place"]
resource_links:
  - label: "PDF v2 (2026-12-27)"
    url: https://arxiv.org/pdf/2602.11643v2
  - label: Project
    url: https://skyrainwind.github.io/ViTaS/index.html
  - label: Code
    url: https://github.com/SkyRainWind/ViTaS
summary: "ViTaS lets similar images tell a robot which contacts belong together, then lets similar contacts teach the image encoder. On a real refrigerator task, Diffusion Policy with a head camera and gripper touch succeeded 19 times in 25 attempts, versus 10 with three cameras."
summary_ko: "ViTaS는 비슷한 영상에서 함께 묶을 접촉을 찾고, 반대로 비슷한 접촉을 이용해 image encoder를 학습한다. 실물 냉장고에서 병을 옮길 때 head camera와 gripper의 tactile map을 받는 Diffusion Policy는 25회 중 19회, 카메라 세 대를 쓰는 baseline은 10회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, artifact.encoder, goal.success-improvement, goal.generalization, goal.robustness, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, release.open-code, release.training-code]
featured_tags: [topic.tactile-sensing, topic.representation-learning, objective.contrastive-learning, modelname.diffusion-policy, evalenv.real-robot]
conditions:
  - label: "ViTaS · alternating top-10 positives and conditional reconstruction of the current image"
    source: "§§III-A–B, Fig. 2 and Eqs. 1–8"
    tags: [methodrole.proposed-method, family.vision-encoder, family.tactile-encoder, family.multimodal-encoder, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, learning.self-supervised-learning, alignment.paired, dataunit.trajectory, dataunit.frame]
  - label: "Galaxea-R1 · 100 real expert trajectories per task via Meta Quest 3"
    source: "§IV-C.1–2, Fig. 5"
    tags: [embodiment.humanoid, armcount.bimanual, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, resourcerole.training-source, collectionmethod.teleoperation, annotation.action-label]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, stage.data-collection]
      - [modality.touch, signal.tacmap, granularity.per-taxel, origin.measured, stage.data-collection]
  - label: "R1 · DP with ViTaS · Table Pick Place (one / three types) 44 / 36%, Fridge Pick Place 76%, 25 trials each"
    source: "Fig. 4, Fig. 5, §§IV-A.4, IV-C and Table IV"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, adapt.input-extension, learning.imitation-learning, mechanism.diffusion, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.real-robot, embodiment.humanoid, task.pick-and-place, task.grasping, object.occlusion, metric.success-rate, ablation.with-touch]
    sensors: &r1_vitas
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, signal.tacmap, granularity.per-taxel, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "R1 · three-camera DP · Table Pick Place (one / three types) 36 / 24%, Fridge Pick Place 40%, 25 trials each"
    source: "Fig. 5, §IV-C and Table IV"
    tags: [methodrole.baseline, modelname.diffusion-policy, learning.imitation-learning, mechanism.diffusion, backbone.cnn, evalenv.real-robot, embodiment.humanoid, task.pick-and-place, task.grasping, cameraview.multi-view, metric.success-rate, ablation.vision-only, ablation.without-touch]
    sensors: &r1_dp
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "R1 · DP with ViTaS · Dual Arm Clean with one piece of litter · 30% in 10 trials"
    source: "Figs. 1, 4–5, §IV-C and Table IV"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, adapt.input-extension, learning.imitation-learning, mechanism.diffusion, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, task.tool-use, scenario.tabletop, metric.success-rate, ablation.with-touch]
    sensors: *r1_vitas
  - label: "R1 · three-camera DP · Dual Arm Clean with one piece of litter · 20% in 10 trials"
    source: "Figs. 1, 5, §IV-C and Table IV"
    tags: [methodrole.baseline, modelname.diffusion-policy, learning.imitation-learning, mechanism.diffusion, backbone.cnn, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, task.tool-use, scenario.tabletop, cameraview.multi-view, metric.success-rate, ablation.vision-only, ablation.without-touch]
    sensors: *r1_dp
  - label: "Simulated DP with ViTaS · Box Stack 53.3%, Assembly 56.3% · 50 demonstrations per task, three seeds"
    source: "Fig. 3f, §§IV-A.2, IV-A.4, IV-B.1 and Table II"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, adapt.input-extension, learning.imitation-learning, mechanism.diffusion, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.simulation, eef.parallel-gripper, task.assembly, metric.success-rate, statistics.multiple-seeds, datasource.simulation-data, datasource.robot-demonstrations]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, granularity.per-taxel, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated DP with ViTaS · Wiping with built-in tactile module · 71.7% · 50 demonstrations, three seeds"
    source: "Fig. 3f, §§IV-A.2, IV-A.4, IV-B.1 and Table II"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, adapt.input-extension, learning.imitation-learning, mechanism.diffusion, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.simulation, task.wiping, metric.success-rate, statistics.multiple-seeds, datasource.simulation-data, datasource.robot-demonstrations]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated three-camera CNN DP · Box Stack / Wiping / Assembly · 29.7 / 57.0 / 28.0%"
    source: "§§IV-A.4, IV-B.1 and Table II"
    tags: [methodrole.baseline, modelname.diffusion-policy, learning.imitation-learning, mechanism.diffusion, backbone.cnn, evalenv.simulation, task.assembly, task.wiping, metric.success-rate, statistics.multiple-seeds, ablation.vision-only, ablation.without-touch, datasource.simulation-data, datasource.robot-demonstrations]
    sensors: &sim_views
      - [cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated three-camera Transformer DP · Box Stack / Wiping / Assembly · 30.3 / 45.0 / 25.0%"
    source: "§§IV-A.4, IV-B.1 and Table II"
    tags: [methodrole.baseline, modelname.diffusion-policy, learning.imitation-learning, mechanism.diffusion, backbone.transformer, evalenv.simulation, task.assembly, task.wiping, metric.success-rate, statistics.multiple-seeds, ablation.vision-only, ablation.without-touch, datasource.simulation-data, datasource.robot-demonstrations]
    sensors: *sim_views
  - label: "Gymnasium · PPO with ViTaS · Egg, Block and Pen Rotate · fixed versus random pen targets"
    source: "Fig. 3a, §§IV-A–B and Tables I, III"
    tags: [methodrole.proposed-method, learning.online-rl, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.simulation, envframework.gymnasium, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, metric.success-rate, statistics.multiple-seeds]
    sensors: &sim_hand
      - [modality.touch, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Gymnasium · MViTaC, ConViTaC and M3L · Pen Rotate with fixed and random targets"
    source: "Fig. 3a, §§IV-A–B and Table III"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, envframework.gymnasium, eef.dexterous-hand, scenario.in-hand, task.in-hand-rotation, metric.success-rate, statistics.multiple-seeds]
    sensors: *sim_hand
  - label: "PPO with ViTaS · robosuite Door and Lift · altered Lift shapes in training and testing"
    source: "Figs. 2, 3b, §§IV-A–B and Table I"
    tags: [methodrole.proposed-method, learning.online-rl, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.simulation, envframework.robosuite, task.grasping, eef.parallel-gripper, object.articulated-object, metric.success-rate, statistics.multiple-seeds, robust.object-perturbation]
    sensors: &sim_gripper
      - [modality.touch, granularity.per-taxel, signal.normal-force, signal.shear-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "PPO with ViTaS · simulated Insertion · 98.2% and 89.2% with noise"
    source: "Fig. 3c, §§IV-A–B and Table I"
    tags: [methodrole.proposed-method, learning.online-rl, backbone.cnn, fusion.concatenation, objective.contrastive-learning, objective.reconstruction, evalenv.simulation, task.insertion, eef.parallel-gripper, metric.success-rate, statistics.multiple-seeds, robust.sensor-noise]
    sensors: *sim_gripper
  - label: "PPO with ViTaS · Mobile Catch · 64.9% success with padded finger and palm sensors"
    source: "Fig. 3d, §§IV-A–B and Table I"
    tags: [methodrole.proposed-method, learning.online-rl, evalenv.simulation, eef.dexterous-hand, metric.success-rate, statistics.multiple-seeds]
    sensors: &sim_padded
      - [modality.touch, site.finger-link, granularity.per-link, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.palm, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "PPO with ViTaS · Block Spin · 70.5 training reward with padded finger and palm sensors"
    source: "Fig. 3e, §§IV-A–B and Table I"
    tags: [methodrole.proposed-method, learning.online-rl, evalenv.simulation, eef.dexterous-hand, metric.task-score, statistics.multiple-seeds]
    sensors: *sim_padded
  - label: "Simulated Insertion, Block Rotate and Egg Rotate · zeroed tactile input · three-task mean 60.0%"
    source: "§IV-D and Table V, TA"
    tags: [methodrole.ablation, evalenv.simulation, learning.online-rl, task.insertion, task.in-hand-rotation, metric.success-rate, probe.controlled-ablation, ablation.without-touch, ablation.vision-only]
  - label: "Simulated Insertion, Block Rotate and Egg Rotate · one encoder, omitted losses, temporal neighbors and K sweep"
    source: "§IV-D and Table V"
    tags: [methodrole.ablation, evalenv.simulation, learning.online-rl, task.insertion, task.in-hand-rotation, metric.success-rate, probe.controlled-ablation, ablation.with-touch]
    sensors: *sim_hand
  - label: "Simulated Block Rotate and Egg Rotate · varying contrastive and CVAE loss weights"
    source: "§IV-D and Table VI"
    tags: [methodrole.ablation, evalenv.simulation, envframework.gymnasium, learning.online-rl, task.in-hand-rotation, eef.dexterous-hand, metric.success-rate, objective.contrastive-learning, objective.reconstruction, probe.controlled-ablation]
    sensors: *sim_hand
  - label: "Simulated Egg Rotate · ViTaS and M3L reconstruction examples with noise, masking and gradient blocking"
    source: "§IV-E, Fig. 6"
    tags: [evalenv.simulation, protocol.qualitative-demo, task.in-hand-rotation, objective.reconstruction, robust.sensor-noise, probe.input-perturbation, object.occlusion]
figures:
  - image: /paper/p/2602.11643/images/figure-1.jpeg
    alt:
      en: "Simulated manipulation on the left and three sequences on the right showing a robot moving a bottle in a fridge, placing a bottle on a coaster and sweeping a table."
      ko: "왼쪽은 simulation task다. 오른쪽은 냉장고에서 병 옮기기, 받침에 병 놓기, 탁자 쓸기를 차례로 보여 준다."
    caption:
      en: "Follow the middle row on the right. The fingers close around a transparent bottle and the bottle travels over the coaster. In the last frame the gripper has withdrawn."
      ko: "오른쪽 가운데 줄을 따라가면 gripper가 투명한 병을 잡아 받침 위로 옮긴다. 마지막 frame에는 병을 놓고 물러난 모습이 보인다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2602.11643v2#page=1
  - image: /paper/p/2602.11643/images/figure-5.jpeg
    alt:
      en: "Galaxea-R1 with A1 arms, G1 grippers, a head camera and two wrist cameras, alongside two head views with 3D-ViTaC maps."
      ko: "Galaxea-R1의 A1 arm, G1 gripper와 카메라 배치, head camera 영상 두 장과 3D-ViTaC map이 나란히 있다."
    caption:
      en: "Compare the yellow boxes on the right. A narrow bright band appears on contact. The two wrist cameras on the left supply the three-camera baseline."
      ko: "오른쪽 노란 상자 안에서 접촉할 때 좁은 띠가 밝아진다. 왼쪽의 wrist camera 두 대는 카메라 세 대를 쓰는 baseline에 영상을 보낸다."
    locator: Fig. 5
    source: https://arxiv.org/pdf/2602.11643v2#page=5
  - image: /paper/p/2602.11643/images/figure-2.jpeg
    alt:
      en: "Separate encoders feed a PPO policy and a conditional variational autoencoder. An inset shows vision and touch taking turns selecting positives."
      ko: "두 encoder가 PPO policy와 conditional variational autoencoder로 feature를 보낸다. 오른쪽 위에는 vision과 touch가 번갈아 positive를 고르는 과정이 있다."
    caption:
      en: "In the blue box, follow the dashed arrows along one row, then read the corresponding positions in the other row. The pink box shows the training target for reconstruction, the current frame."
      ko: "파란 상자에서 한 줄의 점선을 따라 이웃을 찾고, 다른 줄의 같은 위치에서 positive를 읽는다. 분홍 상자에는 reconstruction target인 현재 frame이 보인다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2602.11643v2#page=3
  - image: /paper/p/2602.11643/images/figure-4.jpeg
    alt:
      en: "A tactile stack and an image stack pass through two CNNs. Their concatenated features condition Diffusion Policy as it denoises an action sample."
      ko: "Tactile stack과 image stack이 각자 CNN을 거친다. Diffusion Policy는 두 feature를 연결한 값을 조건으로 action의 noise를 제거한다."
    caption:
      en: "Read the right edge from bottom to top. Diffusion Policy starts with noisy actions and uses the combined observation at each denoising step. The image decoder stays on the training side."
      ko: "오른쪽을 아래에서 위로 읽는다. Diffusion Policy는 noise에서 출발해 각 denoising step마다 두 관측을 합친 feature를 받는다. Image decoder는 학습에서만 쓴다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2602.11643v2#page=4
  - image: /paper/p/2602.11643/images/figure-6.png
    alt:
      en: "Reconstructions of a simulated hand holding an egg under increasing observation noise, separate corruption of each input and a mask over the contact."
      ko: "손안에서 달걀을 돌리는 simulation에서 noise를 늘리거나 입력별로 다르게 주거나 접촉 부위를 가린 뒤 복원한 영상이다."
    caption:
      en: "Compare the egg in the palm across row (b). In row (c), the gray mask hides the contact region, and the last two columns block one training signal at a time from reaching the observation encoders."
      ko: "(b)에서 손안의 달걀이 얼마나 보이는지 비교한다. (c)는 회색으로 접촉 부위를 가린 뒤 마지막 두 열에서 각각 한 종류의 gradient가 관측 encoder에 도달하는 경로를 끊었다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2602.11643v2#page=7
---

## At a Glance

- **Problem.** A robot can hold a bottle the same way in several frames. A contrastive loss that accepts only simultaneous pairs can push those similar contacts apart.
- **Contribution.** ViTaS trains two encoders to recognize which visual scenes and contact patterns recur together. Their combined features guide either a reinforcement learning agent or a policy trained on demonstrations.
- **Novelty.** One sensor picks ten neighbors to supervise the other encoder. The roles alternate. A second training objective asks the combined features to help reconstruct the current camera frame.
- **Evidence.** On Galaxea-R1, a head camera and gripper touch yielded 19 successful fridge transfers in 25 trials, against 10 with three cameras. On a tabletop with one bottle type, the counts were 11 and 9.
- **Limitation.** The real robot comparison changes both wrist camera access and representation learning along with touch. The tests that vary the neighbor rule come from simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What the gripper knows about the bottle

The middle sequence in Figure 1 starts with a clear bottle standing to the left of a patterned coaster. The gripper closes, carries the bottle over the disk and withdraws. The bottle stays on the coaster. Imagine stopping the sequence just as the gripper reaches the bottle. A slight movement can take the fingers from hovering beside it to pressing on it. The head camera may see much the same patch of arm in both frames. Later, while the bottle travels across the table, the background can change even as the contact stays almost the same. These two situations make elapsed time a poor guide to which contacts belong together. [Figure 1](https://arxiv.org/pdf/2602.11643v2#page=1) · [Motivation in §II](https://arxiv.org/pdf/2602.11643v2#page=2)

The Galaxea-R1 humanoid carries A1 arms and G1 grippers. ViTaS reads RGB from its Zed 2 head camera and a 16 × 16 grid from a gripper-mounted 3D-ViTaC sensor. Each cell supplies one scalar. Figure 5 shows a separate tabletop example with a can. Compare the dark map before contact against the narrow bright stripe while the gripper touches the can. The stripe localizes a change at the gripper surface. The head view shows where the coaster lies relative to the object. The paper provides these snapshots and the bottle sequence separately, without a synchronized trace of the bottle trial. [§IV-C.1–2 and Fig. 5](https://arxiv.org/pdf/2602.11643v2#page=5)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="en" %}

### Which encoder chooses the examples?

An expert teleoperates the robot with a Meta Quest 3. The authors collect 100 trajectories per real task. At time i, the image and tactile map have the same index. Separate convolutional networks turn them into two vectors. A **positive** is an example the loss rewards the network for grouping with the current observation. Consider how a second moment j in a grasp could become one. The following example illustrates the equations. The authors do not publish the actual neighbor indices for this sequence. [Data collection, §IV-C.2](https://arxiv.org/pdf/2602.11643v2#page=5) · [§III-A](https://arxiv.org/pdf/2602.11643v2#page=2)

1. **Find neighbors by sight.** Hold the image encoder fixed for this contrastive update. Rank candidate images by the cosine similarity of their features to the features at i. Keep the ten highest scoring indices. If the image at j makes the list, its paired tactile map becomes a positive for the tactile map at i.
2. **Score the matches by touch.** Take the dot product of the tactile vector at i with each candidate tactile vector, divide by temperature τ and exponentiate. Sum those scores over the selected indices and divide by the sum over all candidates. Minimize the negative logarithm of this fraction. The tactile encoder gets credit when the selected maps collectively account for more of the total score. The images supply the indices, while both vectors in each dot product come from touch.
3. **Reverse the roles.** Now rank tactile maps by cosine similarity and carry their indices back to the image sequence. Two views of the bottle against different backgrounds can now enter the same positive set if their contacts are similar. The contrastive update goes to the image encoder. A binary mask selects one direction for a block of steps and flips for the next block. [Eq. 1](https://arxiv.org/pdf/2602.11643v2#page=2) · [Eqs. 2–5 and Fig. 2](https://arxiv.org/pdf/2602.11643v2#page=3)

The word *soft* here refers to admitting several matches. The top ten are positives and the remaining candidates are negatives. That leaves a real risk at first contact. Two nearly identical views can pair a loaded gripper with an empty one. The opposite direction lets the pattern on the gripper influence which images are grouped together. It provides no guarantee that every selected pair represents the same grasp.

{% assign training = page.figures[2] %}
{% include paper-figure.html figure=training lang="en" %}

### From a training image to a movement

The second objective uses both vectors at once. ViTaS concatenates them and projects the result into a condition for a conditional variational autoencoder (CVAE). Its encoder sees the current image and the projected condition and produces a distribution over a latent variable. Its decoder takes a sample from that distribution and the same condition to reconstruct the current image. Training penalizes squared image error and the KL divergence of the latent distribution from a standard Gaussian. This branch trains the projector, the CVAE and both observation encoders together. The alternating freeze described above applies to the contrastive update. [§III-B, Eqs. 6–8](https://arxiv.org/pdf/2602.11643v2#page=3)

The policy, contrastive and CVAE losses enter the total loss with weights of 1, 1 and 0.1 respectively. The policy term comes from Proximal Policy Optimization (PPO) on the simulated reinforcement learning tasks. For the bottle, the authors replace the usual observation encoder in Diffusion Policy (DP) with the ViTaS encoders and train on demonstrated actions for 1,000 epochs. The tactile CNN accepts the real single-channel map in place of the simulated gripper’s 32 × 32 × 3 input. [Fig. 4 and §IV-A.4](https://arxiv.org/pdf/2602.11643v2#page=4) · [§IV-C.3](https://arxiv.org/pdf/2602.11643v2#page=6) · [Table VI](https://arxiv.org/pdf/2602.11643v2#page=7)

{% assign policy = page.figures[3] %}
{% include paper-figure.html figure=policy lang="en" %}

At execution, the two encoders pass their concatenated features directly to the action network. Diffusion Policy uses those features to denoise a sequence of actions. The robot can act without retrieving training neighbors or decoding an image. A fresh policy call can reflect the transition from no contact to contact through the updated map. The paper leaves the observation history length, action coordinates and units, prediction horizon and number of commands before the next observation unspecified. It gives the task goal of moving the bottle onto the coaster, without a placement tolerance, timeout or retry rule. The last frame shows the endpoint of one example. The repeated trials below measure how often the robot completed the task. [§IV-A.4](https://arxiv.org/pdf/2602.11643v2#page=4) · [§IV-C](https://arxiv.org/pdf/2602.11643v2#page=5)

## Evidence

### How much of the real robot gain comes from the fridge?

Both R1 policies trained on real demonstrations for 1,000 epochs. The baseline used a CNN trained from scratch with RGB from the head and two RealSense D435i wrist cameras. ViTaS used head RGB and gripper touch. The authors shifted the target slightly on successive pick-and-place trials. Cleaning used a single piece of litter per trial. The counts below follow from the reported percentages and repetition counts. [Setup, Fig. 5](https://arxiv.org/pdf/2602.11643v2#page=5) · [§IV-C.3–5 and Table IV](https://arxiv.org/pdf/2602.11643v2#page=6)

| Real Galaxea-R1 task | Three-camera DP | DP with ViTaS | Change in percentage points |
| --- | ---: | ---: | ---: |
| Sweep litter into the bin | 2/10 (20%) | 3/10 (30%) | +10 |
| Place on coaster, one type | 9/25 (36%) | 11/25 (44%) | +8 |
| Place on coaster, three types | 6/25 (24%) | 9/25 (36%) | +12 |
| Move a bottle from fridge level three to level two | 10/25 (40%) | 19/25 (76%) | +36 |

Adding two more container types reduced tabletop success by eight points for ViTaS and twelve for DP. With 25 trials per condition, the difference between those drops amounts to one completion. The refrigerator accounts for nine of the fifteen additional successes across all four conditions. Giving each column of Table IV equal weight yields the paper’s 30.0% and 46.5%, a gap of 16.5 points. Pooling trials instead gives 27/85 and 42/85, or 31.8% and 49.4% by my calculation. Pooling gives less weight to the shorter cleaning test.

The authors suggest that touch helps when an arm blocks the head camera. The nine extra fridge transfers reflect changes in both the sensor inputs and the way the encoders were trained. Table IV reports no breakdown by visibility or by the stage where the bottle was lost. An improvement during pickup and one during release would look identical in this table. [WiTac’s comparison of two ways to feed wrist features to a policy](/paper/p/2611.21057/) illustrates a useful control here. It keeps wrist images available and varies where their features meet touch.

### Holding the task fixed and changing the positive set

The clearest test of the neighbor rule comes from three simulated PPO tasks. The authors repeat each experiment five times. Insertion uses simulated normal and shear readings on a parallel gripper. The two Gymnasium rotation tasks use a dexterous hand with built-in tactile sensing. The table gives success rates from the ablation runs, whose full-model numbers differ slightly from the main runs in Table I. The authors do not give episode counts per repeat. [§IV-A.2](https://arxiv.org/pdf/2602.11643v2#page=4) · [Table V](https://arxiv.org/pdf/2602.11643v2#page=6) · [Temporal positives, §IV-D](https://arxiv.org/pdf/2602.11643v2#page=7)

| Simulation · positive selection or input change | Insertion | Block Rotate | Egg Rotate |
| --- | ---: | ---: | ---: |
| Tactile input zeroed | 88.1% | 67.7% | 24.3% |
| Nearby frames in time | 75.2% | 79.5% | 57.7% |
| K = 1, same time only | 83.3% | 88.0% | 65.2% |
| K = 10, ViTaS | 99.2% | 92.7% | 85.3% |
| K = 20 | 85.1% | 77.9% | 41.2% |
| K = 50 | 78.7% | 70.1% | 3.6% |

On Egg Rotate, widening the positive set from one match to ten raised success by 20.1 percentage points. Widening it to fifty drove success below the result with touch removed. A larger positive set might admit incompatible contacts. Testing that explanation would require inspecting the selected pairs. On Insertion, the same-time and temporal variants both scored below the zeroed-input control. Simply making contact data available did little to ensure the policy could use it.

The full model averaged 92.4% over these tasks. The single shared encoder reached 27.8%. Removing the two auxiliary losses one at a time yielded 54.8% and 63.2%. The introductory key in §IV-D and the later explanation list the removed modules in opposite orders for columns S and C. Both columns show a drop, but that wording makes it risky to rank the two losses by their individual effects. [Table V and its column definitions](https://arxiv.org/pdf/2602.11643v2#page=6)

### What transfers to a harder target?

The simulation suite comprises nine PPO tasks and three imitation tasks, plus variations on the PPO tasks. The main PPO runs use three million training steps per seed, averaged over five seeds. In simulated Pen Rotate, changing from a fixed target to a randomized angle took ViTaS from 99.2% to 78.4%, MViTaC from 77.1% to 47.5% and ConViTaC from 79.6% to 51.3%. The ViTaS lead over MViTaC grows from 22.1 to 30.9 points as both methods lose accuracy. Ordinary Lift gives a counterexample, with MViTaC at 97.9% and ViTaS at 97.5%. The modified Lift shapes appear in training and testing. The authors score Block Spin by training reward, so Table I mixes units in its overall average. [Fig. 3 and §IV-A.1](https://arxiv.org/pdf/2602.11643v2#page=4) · [Tables I and III](https://arxiv.org/pdf/2602.11643v2#page=5)

The separate simulation experiment with DP uses 50 expert demonstrations per task, 1,000 epochs and three seeds. Success for three-camera CNN DP versus ViTaS was 29.7% versus 53.3% on Box Stack, 57.0% versus 71.7% on Wiping and 28.0% versus 56.3% on Assembly. As on the R1, these comparisons change the number of cameras. The paper gives no rollout count per seed. [Table II](https://arxiv.org/pdf/2602.11643v2#page=5)

{% assign reconstruction = page.figures[4] %}
{% include paper-figure.html figure=reconstruction lang="en" %}

Figure 6 tests the trained representation separately. The authors sample a Gaussian latent and reconstruct an Egg Rotate frame conditioned on the observations. At noise level 0.5 the egg is easier to locate when one input stays clean than when both are corrupted. For the masked view they block gradients from one objective at a time to the observation encoders while keeping the CVAE encoder and decoder trainable. This explains why even the column labeled “w/o. CVAE” contains a reconstructed image. The figure shows what the features preserve. Measuring how often a hand finishes a turn under occlusion requires a rollout test, such as [ViTacDex’s comparison with and without a visible interaction](/paper/p/2612.12760/). [§IV-E and Fig. 6](https://arxiv.org/pdf/2602.11643v2#page=7)

## Further Analysis

On another robot, I would use recurring contact patterns to group views of the same grasp and inspect the matches just as the fingers close.

**Limitation (my reading).** The largest hardware gain occurs in the fridge, while the evidence for choosing ten neighbors comes from simulated insertion and rotation. [Tables IV–V](https://arxiv.org/pdf/2602.11643v2#page=6)

**Proposed check.** Train two R1 policies on the same demonstrations with head RGB, gripper touch and the same reconstruction loss, changing only K from one to ten. On matched shelf layouts, record whether the arm blocks the bottle and score pickup, retention and final placement separately.

### Related Papers

- [How UViP masks touch to measure its value for a particular demonstrated movement](/paper/p/2612.23979/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 병을 쥔 채 옮기면 서로 다른 시점에도 비슷한 접촉이 기록된다. 같은 시점의 영상과 접촉만 짝짓는 contrastive loss는 이처럼 비슷한 접촉도 서로 멀어지게 만들 수 있다.
- **기여.** ViTaS는 장면과 접촉이 어떤 조합으로 되풀이되는지 두 encoder가 학습하게 한다. 두 feature를 합쳐 reinforcement learning과 imitation learning에 모두 쓴다.
- **Novelty.** 한쪽 센서로 이웃 열 개를 골라 다른 쪽 encoder를 학습시키고 두 역할을 번갈아 바꾼다. 두 feature를 함께 써서 현재 영상을 복원하는 학습 목표도 둔다.
- **검증.** 실물 Galaxea-R1이 냉장고에서 병을 옮길 때 head camera와 gripper의 tactile map을 쓴 ViTaS는 25회 중 19회, 카메라 세 대를 쓴 baseline은 10회 성공했다. 탁자에서 병 한 종류를 옮길 때는 각각 11회와 9회였다.
- **한계.** 실물 비교에서 촉각을 넣으면서 wrist camera 두 대를 빼고 representation 학습 방식도 바꿨다. 이웃을 고르는 규칙만 달리한 실험은 simulation에서 했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 병을 쥐는 순간에 gripper가 아는 것

Figure 1 오른쪽 가운데 줄을 보면 투명한 병이 무늬가 있는 받침 왼쪽에 서 있다. Gripper가 병을 잡아 받침 위로 옮기고 물러나자 병만 받침에 남는다. 병에 막 닿으려는 순간에 영상을 멈춰 보자. 손가락이 병 옆에 떠 있다가 표면을 누르기까지 이동 거리는 짧다. 그사이 head camera에는 병을 가린 팔이 거의 같은 모습으로 찍힐 수 있다. 반대로 일단 병을 쥐고 탁자 위를 가로지르면 손가락이 닿은 모양은 거의 그대로여도 배경은 크게 바뀐다. 두 접촉을 한데 묶어도 좋을지 판단할 때 시간 간격만 쓰기 어려운 이유다. [Fig. 1](https://arxiv.org/pdf/2602.11643v2#page=1) · [§II의 문제 설정](https://arxiv.org/pdf/2602.11643v2#page=2)

Galaxea-R1은 A1 arm 두 개와 G1 gripper를 장착한 humanoid다. ViTaS는 머리에 단 Zed 2의 RGB와 gripper에 붙인 3D-ViTaC의 16 × 16 tactile map을 받는다. 각 칸에는 값이 하나씩 들어온다. Figure 5는 탁자 위의 캔을 잡는 별도 예다. Gripper가 캔에 닿자 어둡던 tactile map에 가늘고 밝은 띠가 생긴다. 이 띠를 보고 gripper 표면 어디에 변화가 생겼는지 알 수 있다. 받침이 물체에서 어느 쪽에 있는지는 head camera가 보여 준다. 논문에는 두 장면이 따로 실려 있어 Figure 1의 병을 든 바로 그 순간에 어떤 센서값이 나왔는지까지 추적할 수는 없다. [§IV-C.1–2와 Fig. 5](https://arxiv.org/pdf/2602.11643v2#page=5)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="ko" %}

### 어느 encoder가 학습할 예시를 고르는가

저자들은 Meta Quest 3로 로봇을 원격 조작해 실물 task마다 전문가 시연 100개를 모았다. 하나의 trajectory에서 시점 i의 영상과 tactile map은 인덱스 i를 공유한다. 두 관측을 각각 전용 CNN에 통과시키면 벡터가 하나씩 나온다. 여기서 positive는 현재 관측과 가깝게 묶을수록 loss가 작아지는 학습 예시다. 병을 쥐고 있는 다른 시점 j가 어떻게 positive가 되는지 원문의 식을 따라가 보자. 아래는 계산 방식을 설명하는 예다. 저자들은 이 장면에서 실제로 선택된 이웃의 인덱스를 공개하지 않았다. [시연 수집, §IV-C.2](https://arxiv.org/pdf/2602.11643v2#page=5) · [§III-A](https://arxiv.org/pdf/2602.11643v2#page=2)

1. **영상에서 이웃을 고른다.** 이번 contrastive update에서는 image encoder를 고정한다. 시점 i의 영상 feature와 각 후보의 영상 feature 사이의 cosine similarity를 계산해 높은 순서로 인덱스 열 개를 남긴다. 시점 j의 영상이 이 목록에 들면 그때 함께 기록한 tactile map이 시점 i의 tactile map에 대한 positive가 된다.
2. **접촉끼리 얼마나 가까운지 계산한다.** 시점 i의 tactile vector를 각 후보의 tactile vector와 내적하고 temperature τ로 나눈 뒤 지수함수를 적용한다. 선택된 인덱스들의 점수 합을 전체 후보의 점수 합으로 나눈다. 이 비율에 로그를 취하고 부호를 뒤집은 값이 최소화할 loss다. 선택된 tactile map들이 전체 점수에서 차지하는 비중이 커질수록 tactile encoder가 받는 loss가 줄어든다. 인덱스를 결정한 쪽은 영상이고, 내적에 들어간 두 벡터는 모두 촉각에서 왔다.
3. **두 역할을 바꾼다.** 이번에는 tactile feature의 cosine similarity로 이웃을 정하고 해당 인덱스의 영상을 찾는다. 병 뒤로 보이는 배경이 달라도 쥔 모양이 비슷하면 두 영상이 같은 positive 집합에 들 수 있다. 이때 contrastive update를 받는 쪽은 image encoder다. Binary mask는 일정 구간 동안 한 방향을 선택하고 다음 구간에 반대쪽으로 바뀐다. [식 1](https://arxiv.org/pdf/2602.11643v2#page=2) · [식 2–5와 Fig. 2](https://arxiv.org/pdf/2602.11643v2#page=3)

이름에 들어간 soft는 맞는 짝을 여러 개 허용한다는 뜻이다. 상위 열 개는 positive로, 나머지 후보는 negative로 나눈다. 이때 병에 처음 닿는 구간이 문제가 될 수 있다. 거의 똑같아 보이는 두 영상에서 한쪽 gripper는 병을 누르고 다른 쪽은 비어 있을 수도 있다. 방향을 바꾸면 gripper의 접촉 패턴이 어떤 영상을 묶을지 결정하는 데도 쓰인다. 그래도 선택된 모든 쌍이 같은 방식으로 병을 잡았다는 보장은 없다.

{% assign training = page.figures[2] %}
{% include paper-figure.html figure=training lang="ko" %}

### 학습에 쓰인 영상이 로봇 동작으로 이어지는 과정

두 번째 학습 목표에서는 두 벡터를 한꺼번에 쓴다. ViTaS는 벡터를 이어 붙인 뒤 projector를 거쳐 conditional variational autoencoder(CVAE)의 조건을 만든다. CVAE encoder는 현재 영상과 이 조건을 받아 latent variable의 분포를 구한다. Decoder는 그 분포에서 뽑은 표본과 같은 조건을 이용해 현재 영상을 복원한다. 복원한 영상과 실제 영상 사이의 제곱 오차, latent 분포와 표준 정규분포 사이의 KL divergence를 함께 줄인다. 이 경로에서는 projector와 CVAE, 관측을 읽는 두 encoder를 함께 학습한다. 앞에서 한쪽 encoder를 번갈아 고정한다는 설명은 contrastive update에 해당한다. [§III-B와 식 6–8](https://arxiv.org/pdf/2602.11643v2#page=3)

전체 loss를 계산할 때 policy loss와 contrastive loss, CVAE loss에 차례로 1, 1, 0.1의 가중치를 준다. Simulation에서 reinforcement learning을 할 때는 Proximal Policy Optimization(PPO)이 policy loss를 제공한다. 실물에서 병을 옮길 때는 Diffusion Policy(DP)의 기본 관측 encoder를 ViTaS의 두 encoder로 교체하고 전문가가 시연한 action으로 1,000 epoch 동안 학습한다. 이때 tactile CNN이 받는 입력 크기도 simulation의 gripper에 쓰던 32 × 32 × 3에서 실물 센서의 16 × 16 × 1로 바꾼다. [Fig. 4와 §IV-A.4](https://arxiv.org/pdf/2602.11643v2#page=4) · [§IV-C.3](https://arxiv.org/pdf/2602.11643v2#page=6) · [Table VI](https://arxiv.org/pdf/2602.11643v2#page=7)

{% assign policy = page.figures[3] %}
{% include paper-figure.html figure=policy lang="ko" %}

실행할 때는 두 encoder의 출력을 이어 붙여 action network로 바로 보낸다. Diffusion Policy는 이 feature를 조건으로 action sequence에서 단계적으로 noise를 제거한다. 학습 중의 이웃 검색과 영상 복원은 여기서 빠진다. 다음에 policy를 호출할 때 새 tactile map을 읽으면 병 옆에 떠 있던 손가락이 표면을 누르기 시작했다는 변화가 입력에 반영될 수 있다. 논문에는 과거 관측을 몇 장 쌓는지, action의 좌표계와 단위가 무엇인지, 몇 step을 예측하고 그중 몇 개를 실행한 뒤 다시 관측하는지가 명시되지 않았다. 과제의 목표는 병을 받침에 옮겨 놓는 것이다. 위치 허용 오차나 시간 제한, 실패 후 재시도 규칙은 제시하지 않는다. 사진에서 한 사례의 마지막 상태를 확인했다면, 같은 일을 얼마나 자주 끝냈는지는 반복 평가에서 볼 수 있다. [§IV-A.4](https://arxiv.org/pdf/2602.11643v2#page=4) · [§IV-C](https://arxiv.org/pdf/2602.11643v2#page=5)

## 검증 결과

### 실물에서 늘어난 성공 횟수 중 몇 회가 냉장고에서 나왔나

R1의 두 policy는 모두 실물 시연으로 1,000 epoch 동안 학습했다. Baseline은 처음부터 학습한 CNN에 head camera와 양 손목의 RealSense D435i 두 대에서 얻은 RGB를 넣었다. ViTaS는 head camera의 RGB와 gripper의 tactile map을 썼다. 물체를 옮기는 task는 매번 목표 위치를 조금씩 바꿨고, 청소할 때는 쓰레기를 한 개만 놓았다. 아래 성공 횟수는 저자들이 보고한 success rate와 반복 횟수로 환산했다. [실험 장치와 Fig. 5](https://arxiv.org/pdf/2602.11643v2#page=5) · [§IV-C.3–5와 Table IV](https://arxiv.org/pdf/2602.11643v2#page=6)

| 실물 Galaxea-R1 과제 | 카메라 세 대를 쓰는 DP | ViTaS를 쓰는 DP | Success rate 차이 |
| --- | ---: | ---: | ---: |
| 쓰레기를 쓸어 쓰레기통에 넣기 | 2/10 (20%) | 3/10 (30%) | +10%p |
| 받침에 놓기, 한 종류 | 9/25 (36%) | 11/25 (44%) | +8%p |
| 받침에 놓기, 세 종류 | 6/25 (24%) | 9/25 (36%) | +12%p |
| 냉장고 3단에서 2단으로 병 옮기기 | 10/25 (40%) | 19/25 (76%) | +36%p |

탁자 위에 놓을 용기가 한 종류에서 세 종류로 늘자 success rate는 ViTaS에서 8%p, DP에서 12%p 낮아졌다. 각 조건을 25회 반복했으므로 두 하락폭 사이의 차이는 성공 한 번에 해당한다. 네 조건에서 늘어난 성공 15회 가운데 9회가 냉장고에서 나왔다. Table IV처럼 네 열에 같은 가중치를 주면 평균은 30.0%와 46.5%로 16.5%p 차이가 난다. 모든 시행을 합치면 27/85와 42/85로 각각 31.8%와 49.4%다(필자의 계산). 이렇게 계산하면 시도 횟수가 적은 청소의 비중이 줄어든다.

저자들은 로봇 팔이 head camera의 시야를 가릴 때 촉각이 도움이 된다고 해석한다. 냉장고에서 성공이 9회 늘어난 비교에는 센서 입력과 encoder 학습 방식의 변화가 함께 들어 있다. Table IV는 시야가 얼마나 가렸는지, 병을 어느 단계에서 놓쳤는지에 따라 결과를 나눠 보여 주지 않는다. 처음 집는 동작이 개선돼도, 마지막에 놓는 동작이 개선돼도 이 표에서는 같은 성공 한 번으로 집계된다. 이때 참고할 수 있는 대조가 [WiTac에서 wrist feature를 두 경로로 전달해 본 실험](/paper/p/2611.21057/)이다. 두 조건 모두 wrist camera 영상을 쓰면서 tactile feature와 만나는 위치를 바꿨다.

### 같은 과제에서 positive를 고르는 규칙을 바꾸면

이웃 선택 규칙은 simulation의 PPO 과제 세 개에서 비교할 수 있다. 각 실험을 다섯 번 반복했다. Insertion에서는 parallel gripper 표면의 normal force와 shear force를 모사했고, Gymnasium의 회전 과제 두 개에서는 dexterous hand에 내장된 tactile sensor를 썼다. 아래 수치는 ablation 실험의 success rate다. 모든 구성 요소를 켠 경우에도 Table I의 본 실험과 수치가 조금씩 달라서 Table V 안에서 비교했다. 반복 한 번에 평가한 episode 수는 명시하지 않았다. [§IV-A.2](https://arxiv.org/pdf/2602.11643v2#page=4) · [Table V](https://arxiv.org/pdf/2602.11643v2#page=6) · [§IV-D의 시간 기준 비교](https://arxiv.org/pdf/2602.11643v2#page=7)

| Simulation의 입력 또는 positive 선택 규칙 | Insertion | Block Rotate | Egg Rotate |
| --- | ---: | ---: | ---: |
| 촉각 입력을 0으로 채움 | 88.1% | 67.7% | 24.3% |
| 시간상 앞뒤로 가까운 frame | 75.2% | 79.5% | 57.7% |
| K = 1, 같은 시점만 선택 | 83.3% | 88.0% | 65.2% |
| K = 10, ViTaS | 99.2% | 92.7% | 85.3% |
| K = 20 | 85.1% | 77.9% | 41.2% |
| K = 50 | 78.7% | 70.1% | 3.6% |

Egg Rotate에서 positive를 하나에서 열 개로 늘리자 success rate가 20.1%p 올랐다. 50개까지 늘리면 촉각을 뺀 조건보다도 낮아졌다. 이웃을 늘리면서 함께 묶기 어려운 접촉까지 포함했을 수 있다. 이 해석을 검증하려면 실제로 선택된 쌍을 확인해야 한다. Insertion에서는 같은 시점만 고르는 조건도, 시간상 앞뒤로 가까운 frame을 고르는 조건도 촉각을 0으로 채운 경우보다 낮았다. 접촉 데이터를 받을 수 있어도 어떤 예시를 묶어 학습하느냐에 따라 이득을 잃을 수 있다.

세 과제에서 ViTaS의 평균은 92.4%였고 두 관측을 하나의 encoder로 처리하면 27.8%였다. 두 보조 loss를 하나씩 뺀 경우의 평균은 54.8%와 63.2%다. §IV-D 첫 문단이 S와 C 열에 대응시키는 모듈 순서가 뒤의 세부 설명에서는 뒤바뀐다. 두 조건 모두 성능이 떨어진 사실은 확인할 수 있지만 이 설명만으로 어느 loss를 빼는 쪽이 더 불리한지 판단하기는 어렵다. [Table V와 열 설명](https://arxiv.org/pdf/2602.11643v2#page=6)

### 목표를 더 어렵게 바꿔도 차이가 남는가

Simulation에서는 기본 과제를 PPO 아홉 개와 imitation learning 세 개로 나누고 일부 PPO 과제에 변형을 더했다. PPO 본 실험은 seed 다섯 개로 각각 300만 step을 학습한 뒤 결과를 집계했다. Simulation의 Pen Rotate에서 고정한 목표 각도를 무작위로 바꿔 보니 ViTaS는 99.2%에서 78.4%로, MViTaC은 77.1%에서 47.5%로, ConViTaC은 79.6%에서 51.3%로 내려갔다. ViTaS와 MViTaC 모두 성공이 줄어든 가운데 두 방법의 격차는 22.1%p에서 30.9%p로 커졌다. 기본 Lift에서는 MViTaC이 97.9%, ViTaS가 97.5%로 순서가 바뀐다. 물체 모양을 바꾼 Lift의 경우 학습과 평가 양쪽에서 바뀐 모양을 썼다. Block Spin은 학습 중 reward로 채점하므로 Table I의 전체 평균에는 서로 다른 단위가 섞인다. [Fig. 3과 §IV-A.1](https://arxiv.org/pdf/2602.11643v2#page=4) · [Tables I, III](https://arxiv.org/pdf/2602.11643v2#page=5)

DP를 사용한 별도 simulation에서는 task마다 전문가 시연 50개를 모아 1,000 epoch 동안 학습하고 seed 세 개로 반복했다. 카메라 세 대를 쓰는 CNN 기반 DP와 ViTaS의 success rate는 Box Stack에서 29.7%와 53.3%, Wiping에서 57.0%와 71.7%, Assembly에서 28.0%와 56.3%였다. 실물에서처럼 여기서도 카메라 구성이 바뀐다. Seed당 rollout 횟수는 보고하지 않았다. [Table II](https://arxiv.org/pdf/2602.11643v2#page=5)

{% assign reconstruction = page.figures[4] %}
{% include paper-figure.html figure=reconstruction lang="ko" %}

Figure 6에서는 학습된 representation을 따로 검사한다. 정규분포에서 latent variable을 뽑고 관측을 조건으로 주어 Egg Rotate의 한 장면을 복원한다. Noise level이 0.5일 때 두 입력이 모두 손상된 경우보다 한쪽 입력을 온전히 남긴 경우에 손안의 달걀 위치를 알아보기 쉽다. 접촉 부위를 가린 실험에서는 관측 encoder에 도달하는 gradient를 학습 목표별로 하나씩 끊되 CVAE의 encoder와 decoder는 계속 학습했다. 그래서 ‘w/o. CVAE’로 표시한 열에도 복원 영상이 있다. 이 그림은 feature에 어떤 정보가 남았는지 보여 준다. 가림이 생겨도 손이 실제로 회전을 몇 번 끝내는지 알려면 [ViTacDex에서 손과 물체가 맞닿은 장면을 보이거나 가린 비교](/paper/p/2612.12760/)처럼 rollout에서 평가해야 한다. [§IV-E와 Fig. 6](https://arxiv.org/pdf/2602.11643v2#page=7)

## 추가 분석

다른 로봇에 적용한다면 반복되는 접촉 패턴을 이용해 같은 grasp를 여러 각도에서 찍은 영상을 묶고 손가락이 막 닫힐 때 어떤 쌍이 골라지는지 살펴보고 싶다.

**한계(필자의 판단).** 실물에서 가장 큰 차이가 난 과제는 냉장고에서 병 옮기기였고, 이웃을 열 개로 정한 근거는 simulation의 삽입과 회전 과제에서 나왔다. [Tables IV–V](https://arxiv.org/pdf/2602.11643v2#page=6)

**확인 제안.** R1의 시연과 head RGB, gripper의 tactile map, reconstruction loss를 고정하고 K만 1과 10으로 달리한 두 policy를 학습한다. 같은 선반 배치에서 팔이 병을 가리는지 기록하고 처음 집기, 이동 중 파지 유지, 목표 칸에 놓기를 나눠 채점하면 어느 동작에서 차이가 나는지 알 수 있다.

### 관련 논문

- [UViP가 특정 시연 동작에서 촉각을 가려 그 가치를 측정하는 방법](/paper/p/2612.23979/)
