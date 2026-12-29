---
layout: paper-brief
nav_exclude: true
section: paper
title: "Feel2Improve: Understanding RL Refinement of Visuotactile Diffusion Policies"
description: "Feel2Improve compares two ways to read one GelSight sensor. For real ball sorting, the force field gave 26 successes in 30 trials and the image gave 18."
paper_id: arxiv:2612.42851
permalink: /paper/p/2612.42851/
comment_id: paper-2612.42851
date: 2026-12-29
published_on: 2026-12-26
language: en
comments: true
authors: ["Temitope Ibrahim Amosa", "Md Rakibul Islam Prince", "Quan Khanh Luu", "Yu She"]
affiliations: ["Purdue University", "University of Nebraska–Lincoln"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42851v1
aliases: ["Feel2Improve", "TacRGB", "TacFF", "ManiFeel", "TacSL", "DPPO", "IDQL", "Seeed Studio reBot Arm B601-RS"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42851v1
summary: "Tactile images outperformed force fields when a simulated gripper had to pick out a golf ball. A real robot sorting two balls into bowls succeeded in 18 of 30 trials with the GelSight Mini image and 26 of 30 with the force field estimated from that same sensor."
summary_ko: "Simulation에서 골프공을 골라낼 때는 tactile image가 유리했다. 실물 로봇이 공 두 개를 각각 정해진 그릇에 넣는 실험에서는 같은 GelSight Mini에서 얻은 tactile image를 쓰면 30회 중 18회, 추정한 force field를 쓰면 26회 성공했다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.empirical-analysis, contribution.benchmark, artifact.policy, artifact.evaluation-protocol, goal.success-improvement, evalcoverage.multi-task-evaluation]
featured_tags: [modelname.diffusion-policy, learning.online-rl, learning.offline-rl, sensormodel.gelsight-mini, signal.shear-force]
conditions:
  - label: "ManiFeel · behavior cloning separately for each task and sensing configuration · iteration 0"
    source: "§§III-C–D, III-G, Fig. 1 and Table I, Init."
    tags: [methodrole.baseline, modelname.diffusion-policy, mechanism.diffusion, objective.noise-prediction, backbone.mlp, backbone.cnn, fusion.concatenation, learning.imitation-learning, learning.behavior-cloning, trainstage.pretraining, traincoverage.single-task-training, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, annotation.action-label, evalenv.simulation, metric.success-rate]
  - label: "DPPO · original observations, image, force field or both · denoiser and encoders updated from simulated rollouts"
    source: "§§III-C–E, III-G, Eqs. 3–4 and Fig. 1"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, learning.online-rl, trainstage.fine-tuning, mechanism.diffusion, backbone.mlp, backbone.cnn, inference.multi-step, inference.sampling, inference.stochastic, fusion.concatenation, traincoverage.single-task-training, collectionmethod.policy-rollouts, datasource.simulation-data, annotation.success-label, execution.action-chunking, execution.receding-horizon, evalenv.simulation, protocol.closed-loop-rollout, repro.hyperparameters]
  - label: "TacSL · DPPO · V · USB, plug, bulb and nut–bolt · 4 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.vision-only, ablation.without-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, taskname.nut-assembly, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacRGB · USB, plug, bulb and nut–bolt · 4 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, taskname.nut-assembly, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacFF · USB, plug, bulb and nut–bolt · 4 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, taskname.nut-assembly, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.normal-force, signal.shear-force, signal.shear-map, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacRGB+TacFF · USB, plug and bulb · 3 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.input-extension, fusion.concatenation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.normal-force, signal.shear-force, signal.shear-map, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V · dim ball sorting, object search and peg reorientation · 3 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.vision-only, ablation.without-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.grasping, task.insertion, object.occlusion, object.partial-observability, scenario.in-hand, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacRGB · dim ball sorting, object search and peg reorientation · 3 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.grasping, task.insertion, object.occlusion, object.partial-observability, scenario.in-hand, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacFF · dim ball sorting, object search and peg reorientation · 3 tasks"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.grasping, task.insertion, object.occlusion, object.partial-observability, scenario.in-hand, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.normal-force, signal.shear-force, signal.shear-map, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · DPPO · V+TacRGB+TacFF · dim ball sorting · 1 task"
    source: "§§III-B–C, III-E, III-G, Fig. 3 and Table I, Final"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.input-extension, fusion.concatenation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.online-rl, trainstage.fine-tuning, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.grasping, object.rigid-object, object.partial-observability, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.normal-force, signal.shear-force, signal.shear-map, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · IDQL critic learning on 100 demonstrations plus policy rollouts · 16 candidate chunks"
    source: "§§III-D, III-F–G and Fig. 1"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.frozen-backbone, role.critic, learning.offline-rl, mechanism.diffusion, inference.multi-step, inference.sampling, inference.reranking, traincoverage.single-task-training, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.teleoperation, collectionmethod.policy-rollouts, evalenv.simulation, repro.hyperparameters]
  - label: "TacSL · IDQL · V · plug, gear and USB insertion, bulb installation · 3 seeds"
    source: "§§III-B–C, III-F, IV-D and Fig. 5"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.vision-only, ablation.without-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · IDQL · V+TacRGB · plug, gear and USB insertion, bulb installation · 3 seeds"
    source: "§§III-B–C, III-F, IV-D and Fig. 5"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · IDQL · V+TacFF · plug, gear and USB insertion, bulb installation · 3 seeds"
    source: "§§III-B–C, III-F, IV-D and Fig. 5"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, datasource.simulation-data, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, signal.normal-force, signal.shear-force, signal.shear-map, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "reBot Arm B601-RS · IDQL · V · gear assembly, USB insertion and ball sorting · 38/90"
    source: "§IV-E, Table II and Fig. 6, 30 trials per task"
    tags: [methodrole.baseline, modelname.diffusion-policy, ablation.vision-only, ablation.without-touch, evalenv.real-robot, datasource.real-world-data, collectionmethod.teleoperation, datasource.robot-demonstrations, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, task.grasping, task.pick-and-place, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "reBot Arm B601-RS · IDQL · V+TacRGB · gear assembly, USB insertion and ball sorting · 55/90"
    source: "§IV-E, Table II and Fig. 6, 30 trials per task"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.real-robot, datasource.real-world-data, collectionmethod.teleoperation, datasource.robot-demonstrations, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, task.grasping, task.pick-and-place, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "reBot Arm B601-RS · IDQL · V+TacFF · gear assembly, USB insertion and ball sorting · 69/90"
    source: "§IV-E, Table II and Fig. 6, 30 trials per task"
    tags: [methodrole.ablation, modelname.diffusion-policy, probe.controlled-ablation, ablation.with-touch, evalenv.real-robot, datasource.real-world-data, collectionmethod.teleoperation, datasource.robot-demonstrations, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, task.grasping, task.pick-and-place, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.normal-force, signal.shear-force, signal.shear-map, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "reBot Arm B601-RS · IDQL · V+TacRGB+TacFF · gear assembly, USB insertion and ball sorting · 85/90"
    source: "§IV-E, Table II and Fig. 6, 30 trials per task"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.input-extension, fusion.concatenation, ablation.with-touch, evalenv.real-robot, datasource.real-world-data, collectionmethod.teleoperation, datasource.robot-demonstrations, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, learning.offline-rl, inference.sampling, inference.reranking, modality.proprioception, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.assembly, task.insertion, task.grasping, task.pick-and-place, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.normal-force, signal.shear-force, signal.shear-map, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "TacSL · parallel environment count and wrist image resolution on peg-in-hole"
    source: "§IV-C and Fig. 4"
    tags: [methodrole.ablation, modelname.diffusion-policy, learning.online-rl, probe.controlled-ablation, evalenv.simulation, armmodel.franka-panda, task.insertion, taskname.peg-in-hole, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Observation inclusion and the best attainable return"
    source: "§III-A, Proposition 1"
    tags: [protocol.theoretical-proof, object.partial-observability]
figures:
  - image: /paper/p/2612.42851/images/fig1-refinement.png
    alt:
      en: "Two tactile representations of one contact enter a diffusion policy alongside the camera and end-effector pose. The training diagram branches into DPPO and IDQL."
      ko: "같은 접촉에서 얻은 두 tactile representation이 camera image, end-effector pose와 함께 diffusion policy에 들어가고 이후 DPPO와 IDQL로 나뉘는 구조."
    caption:
      en: "Follow the fork marked OR. DPPO uses rewards from new attempts to update the generator. IDQL learns from fixed data and weights the candidates the generator supplies."
      ko: "OR 표시에서 두 경로가 갈린다. DPPO는 새 시도에서 얻은 reward로 generator를 갱신한다. IDQL은 고정된 data로 학습하고 generator가 만든 후보에 가중치를 준다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.42851v1#page=3
  - image: /paper/p/2612.42851/images/fig6-hardware.jpg
    alt:
      en: "A reBot arm seats a gear, inserts a USB plug and sorts two balls into yellow and blue bowls."
      ko: "reBot arm이 기어를 끼우고 USB plug를 삽입하고 공 두 개를 노란 그릇과 파란 그릇에 나눠 담는 실물 실험."
    caption:
      en: "In the bottom row, one ball remains on the holder in c2. The gripper reaches the blue bowl in c3. Scoring covers both placements in the same trial."
      ko: "아래 줄 c2에서는 받침대에 공이 하나 남아 있다. c3에서 gripper가 파란 그릇으로 이동한다. 두 번의 배치를 합쳐 한 trial로 채점한다."
    locator: "Fig. 6 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.42851v1#page=7
  - image: /paper/p/2612.42851/images/fig3-dppo.png
    alt:
      en: "Seven simulated tasks plotted by online training iteration and success rate for the camera baseline and tactile variants."
      ko: "Simulation 7개 task에서 online training iteration에 따른 camera baseline과 tactile policy의 success rate."
    caption:
      en: "Compare green (TacRGB) with red (TacFF) on ball sorting and bulb installation. The dashed fusion curve appears on four tasks. The red object search run ends at iteration 427."
      ko: "Ball sorting과 bulb installation에서 초록색 TacRGB와 빨간색 TacFF의 높이를 비교해 보자. Fusion을 나타내는 파선은 4개 task에만 있다. Object search의 빨간 곡선은 iteration 427에서 끝난다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.42851v1#page=5
---

## At a Glance

- **Problem.** A camera can guide the long approach to a socket. What if the few moments when the plug catches on the rim matter little to the imitation loss but decide the outcome?
- **Contribution.** Feel2Improve asks which information from one tactile sensor helps a diffusion policy complete a task after reinforcement learning (RL).
- **Novelty.** The authors compare the gel image, a spatial force field and both together. They test two independent ways of improving an imitation policy, changing how it generates movements or how it chooses among them.
- **Evidence.** In real ball sorting the force field led the image by eight successes in 30 trials per policy. In simulated ball sorting the image led by 44 percentage points.
- **Limitation.** The physical robot learned from recorded demonstrations. Only the simulator let policies learn from new attempts online.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### What still has to happen after the first ball lands?

In frame c2 the gripper is at the yellow bowl. One white ball remains on the holder. A robot that chose the right bowl for the first ball can still fail if the second lies on the table when time expires. The real robot has 60 seconds to put **both balls** in their assigned bowls, one for the golf ball and one for the table-tennis ball. The clock covers the whole trial. [Fig. 6](https://arxiv.org/pdf/2612.42851v1#page=7) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="en" %}

The six-axis Seeed Studio reBot Arm B601-RS carries a parallel gripper. A wrist-mounted Intel RealSense supplies a 96 × 96 RGB image. Every policy also gets the seven values describing the end-effector pose. The authors call this pair **V**, even in columns labeled “Vision.” The extra evidence comes from a single GelSight Mini on one finger. [§III-A](https://arxiv.org/pdf/2612.42851v1#page=2) · [Hardware setup](https://arxiv.org/pdf/2612.42851v1#page=6)

**TacRGB** shows the imprint in the gel as a 96 × 96 color image. A golf ball can leave a cluster of small, regularly spaced marks. **TacFF** describes how the contact loads the gel. The authors track markers with optical flow and resample the estimated field onto a 10 × 14 grid. Each cell holds one normal and two shear components, for 420 values in total. A grip that presses the two balls into similar round patches can still produce different loads. The fused policy receives both descriptions of that grip. [§III-C](https://arxiv.org/pdf/2612.42851v1#page=2) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

### How a grip changes the next movement

The authors train a separate policy for each task and input combination. On hardware they use 50 teleoperated demonstrations per combination per task to train the behavior policy and its critics. Separate ResNet-18 encoders process the camera image and the tactile image. The force field has its own encoder when present. The network concatenates the resulting features with the pose. [§§III-C–D](https://arxiv.org/pdf/2612.42851v1#page=2) · [Fig. 1](https://arxiv.org/pdf/2612.42851v1#page=3) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

During behavior cloning the authors add noise to a demonstrated sequence of end-effector commands, called an action chunk. A seven-layer network takes the noisy chunk, the noise step and the observation features and learns to predict the added noise. At execution it starts with Gaussian noise and runs 100 denoising steps to generate a chunk of 16 commands. Repeating that process under the same observation gives the robot several possible continuations. [Eq. 3](https://arxiv.org/pdf/2612.42851v1#page=2) · [Settings](https://arxiv.org/pdf/2612.42851v1#page=4)

The offline route, Implicit Diffusion Q-Learning (IDQL), keeps that generator as its source of proposals. The critic Q learns from the reward and the estimated value at the next observation. It predicts the return associated with taking a particular action. A second function V estimates how promising the current situation is across actions in the data. Its expectile loss at 0.7 gives more weight to cases where Q exceeds V than to equally large errors in the other direction. Here V denotes a value function, distinct from the sensor label in the tables. [§III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [§III-G](https://arxiv.org/pdf/2612.42851v1#page=4)

At each decision IDQL draws 16 candidate chunks and uses weights derived from Q minus V to select one. The low-level controller executes the first eight commands of that chunk. The next decision uses a fresh observation, so a new imprint as the fingers close on the remaining ball can change the next set of proposals. The paper gives no force threshold or explicit ball classifier. If all 16 proposals miss the holder, weighting alone cannot supply a good reach at that decision. [Fig. 1 and §III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [Execution horizon](https://arxiv.org/pdf/2612.42851v1#page=4)

### What changes when the robot can try again during training?

The online experiment starts independently from imitation on ManiFeel demonstrations. In Isaac Gym, TacSL renders the image and force field from the same simulated contact on the left finger of a Franka Panda parallel gripper. Insertion and screwing use a wrist view. Ball sorting uses a front view in dim light and asks the robot to pick out the golf ball. [§§III-B–D](https://arxiv.org/pdf/2612.42851v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.42851v1#page=3)

Diffusion Policy Policy Optimization (DPPO) collects attempts in 100 parallel environments. Solving the task earns one, with zero elsewhere. A learned value function helps estimate how much better or worse each decision turned out than expected. DPPO treats a denoising transition as a decision whose probability can change. It applies the clipped PPO objective to the last five of the 100 transitions and updates the observation encoders alongside the denoiser. Here success can make a movement more likely to be generated on a later attempt. The physical arm uses IDQL with its own demonstration data. No DPPO weights or rollouts pass into IDQL. [Eq. 4](https://arxiv.org/pdf/2612.42851v1#page=3) · [Settings](https://arxiv.org/pdf/2612.42851v1#page=4) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

## Findings

### Why did the stronger tactile input change?

On the physical arm the authors randomized starting poses over 30 trials for every task and policy. Gear assembly starts with the third gear in hand and requires seating it on the shaft between two gears. USB insertion starts with the plug in hand and requires full insertion. Both share the 60-second deadline with ball sorting. Every column keeps wrist RGB and pose. [Table II](https://arxiv.org/pdf/2612.42851v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.42851v1#page=7)

| Real reBot · IDQL successes | V | V + TacRGB | V + TacFF | V + both |
| --- | ---: | ---: | ---: | ---: |
| Gear assembly, 30 trials | 12 | 16 | 20 | 27 |
| USB insertion, 30 trials | 15 | 21 | 23 | 29 |
| Ball sorting, 30 trials | 11 | 18 | 26 | 29 |
| All 90 trials | 38 (42%) | 55 (61%) | 69 (77%) | 85 (94%) |

In ball sorting the image gave 18 successful trials (60%) and the force field gave 26 (87%). The authors report p = 0.039 for a two-sided Fisher exact test. Adding the image to the force field took the count from 26 to 29 (97%), with p = 0.35. The three extra successes leave considerable uncertainty about the gain from fusion over the stronger single input. The same comparison yielded p = 0.057 on gear assembly and 0.052 on USB. Against V, fusion won on all three tasks with p below 0.001 on each. [§IV-E and Table II](https://arxiv.org/pdf/2612.42851v1#page=6)

In simulated ball sorting, online success went from 58% to 98% with TacRGB and from 43% to 54% with TacFF. The authors point to rigid simulated balls whose surfaces differ. A light grip gives similar coarse force fields, while the golf ball leaves dimples in the image. On the robot the hollow table-tennis ball is lighter and gives way more easily. These differences could show up in the marker motion even when the 96 × 96 image barely resolves the dimples. [§IV-B](https://arxiv.org/pdf/2612.42851v1#page=4) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

The simulated offline study omitted ball sorting, and the physical study used only offline training. The camera view, required placements and refinement algorithm all changed along with the balls. That leaves the authors’ physical explanation plausible but untested in isolation. The count of 29 successes also leaves open how often the robot chose the wrong bowl. [ForceLab’s separate score for the first destination reached](/paper/p/2612.28978/) illustrates how to investigate that distinction.

### When does a small imitation gap matter?

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="en" %}

Each online evaluation used 50 randomized episodes. The first value below is the imitation policy at iteration zero. Final success averages the last 10% of training iterations. The authors trained one seed per configuration and treated tasks as the replicates for comparisons. [§III-G](https://arxiv.org/pdf/2612.42851v1#page=4) · [Table I](https://arxiv.org/pdf/2612.42851v1#page=5)

| Simulated Panda · DPPO success (%) | V | V + TacRGB | V + TacFF | V + both |
| --- | ---: | ---: | ---: | ---: |
| USB insertion | 52 → 89 | 53 → 93 | 57 → 99 | 60 → 96 |
| Plug insertion | 49 → 84 | 52 → 89 | 58 → 94 | 69 → 96 |
| Bulb installation | 22 → 82 | 32 → 95 | 42 → 99 | 57 → 99 |
| Ball sorting | 36 → 45 | 58 → 98 | 43 → 54 | 61 → 97 |
| Mean of these four tasks | 40 → 75 | 48 → 94 | 50 → 87 | 62 → 97 |
| Mean of all seven tasks | 40 → 70 | 53 → 91 | 48 → 82 | Unavailable |

On USB the image led V by just one point before refinement and four points afterward. The force field opened a ten-point final gap, yet V reached 80% first. Its 15-iteration moving average crossed that mark at iteration 56 against 89 for TacFF. On plug insertion the order reversed, with TacFF crossing at 48 and V at 205. A test that stops at the first crossing would favor a different input on USB. [Table I](https://arxiv.org/pdf/2612.42851v1#page=5)

Nut–bolt assembly, object search and peg reorientation enter only the seven-task mean. Compare fusion’s 97% with the image’s 94% on the four shared tasks. Both single tactile inputs beat V on every task, with mean gains of 20.6 points for TacRGB and 11.8 for TacFF. TacFF led TacRGB four times, but the image had the larger average. Its 44-point lead on ball sorting alone outweighs several small losses. The authors’ paired 95% bootstrap interval for the mean difference spans −2.6 to +22.9 points. [§IV-A](https://arxiv.org/pdf/2612.42851v1#page=4)

The authors offer one reason the gap can grow. An approach fills much of a demonstration, so predicting it well can drive down imitation loss. A brief jam at the socket may then decide the entire reward. Online exploration can supply examples of those rare states. Because the authors retrain each configuration, the scores alone cannot tell us when a particular policy used touch to correct a jam. [§V-A](https://arxiv.org/pdf/2612.42851v1#page=6)

### Can the critic help without new attempts?

For offline simulation the authors used 100 demonstrations plus policy rollouts as fixed data. Across three seeds, mean success on plug, gear and USB insertion was 39% for V, 71% with TacRGB and 69% with TacFF. On plug alone the image led the field 76% to 63%, reversing their online order. On bulb installation, with up to 1,200 steps, the field reached 77 ± 1% versus 54.7 ± 2.3% for the image and 27 ± 8% for V, with standard deviations across seeds. [§III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [§IV-D](https://arxiv.org/pdf/2612.42851v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.42851v1#page=6)

These comparisons hold the offline procedure fixed and change the observation. They leave open how much the critic added over sampling from each behavior policy alone. The online runs also spent a different interaction budget, so their higher scores on shared tasks cannot isolate the choice of algorithm.

## Further Analysis

For a gripper that must distinguish objects by touch, I would test which property survives the conversion from gel image to force field before committing to a second encoder.

**Limitation (my reading).** [Table II](https://arxiv.org/pdf/2612.42851v1#page=6) pairs mass, compliance and texture in just two objects, so a policy that succeeds by sensing weight alone could look equally good.

**Proposed check.** Hold the robot, camera, training budget and scoring fixed, vary mass independently of the surface pattern at matched compliance, and record the first bowl chosen as well as successful placement of both balls.

### Related Papers

- [UViP masks touch during a ManiFeel ball-sorting demonstration to measure when it helps predict a movement.](/paper/p/2612.23979/)
- [The Teachable Robot learns separate stopping rules for socket search and full seating from USB-A demonstrations.](/paper/p/2612.30564/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라만 봐도 소켓에 다가가는 긴 동작은 잘 따라 할 수 있다. 그 사이에 잠깐 일어나는 접촉이 삽입의 성패를 가른다면, 낮은 imitation loss만 보고 촉각의 가치를 판단하기 어렵다.
- **기여.** Feel2Improve는 하나의 tactile sensor에서 얻은 정보 중 무엇이 reinforcement learning(RL)을 거친 diffusion policy의 task 성공에 도움이 되는지 살핀다.
- **Novelty.** 젤을 찍은 영상, 위치별 힘을 나타내는 force field, 두 표현을 함께 쓴 조건을 비교한다. 시연으로 배운 동작을 생성하는 과정과 여러 동작 중 하나를 고르는 과정을 따로 개선해 본다.
- **검증.** 실물 공 분류에서는 policy별 30회 중 force field를 쓴 쪽이 8회 더 성공했다. Simulation의 공 분류에서는 tactile image를 쓴 쪽이 44%p 앞섰다.
- **한계.** 실물 로봇은 기록된 시연으로 학습했다. 로봇이 새로 시도한 결과를 학습에 반영하는 online RL은 simulation에서만 시험했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 첫 번째 공을 넣고 나면 무엇이 남을까?

그림의 c2에서 gripper는 노란 그릇 위에 있고 받침대에는 흰 공 하나가 남아 있다. 첫 번째 공을 알맞은 그릇에 넣었더라도 두 번째 공을 탁자에 떨어뜨린 채 시간이 끝나면 이 시도는 실패다. 실물 공 분류의 성공 조건은 골프공과 탁구공을 **둘 다** 각자 정해진 그릇에 넣는 것이다. 두 번의 배치를 합쳐 60초가 주어진다. [Fig. 6](https://arxiv.org/pdf/2612.42851v1#page=7) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="ko" %}

실험에 쓴 6축 Seeed Studio reBot Arm B601-RS에는 parallel gripper가 달려 있다. 손목에 단 Intel RealSense가 96 × 96 RGB image를 제공한다. 모든 policy가 여기에 end-effector pose를 나타내는 값 7개를 함께 받는다. 저자가 표에서 Vision 또는 V라고 줄여 쓴 조건에도 이 pose가 들어간다. 나머지 조건에서 추가하는 정보는 gripper 한쪽 손가락에 단 GelSight Mini 하나에서 나온다. [§III-A](https://arxiv.org/pdf/2612.42851v1#page=2) · [실물 구성](https://arxiv.org/pdf/2612.42851v1#page=6)

TacRGB는 공이 젤을 누른 자국을 96 × 96 컬러 영상으로 보여 준다. 골프공의 오목한 무늬가 젤에 찍히면 그 패턴이 영상에도 남을 수 있다. TacFF는 같은 접촉에서 젤의 어느 부위에 어떤 방향으로 힘이 걸리는지를 나타낸다. 저자는 optical flow로 젤 위 마커의 움직임을 추적해 force field를 추정하고 10 × 14 격자에 맞춰 다시 샘플링했다. 한 칸에 normal force 한 성분과 shear force 두 성분이 들어가므로 총 420개 값이다. 두 공이 모두 둥근 자국을 남겨도 누르거나 옆으로 당기는 힘은 다를 수 있다. Fusion 조건은 한 번의 접촉에서 얻은 두 표현을 함께 받는다. [§III-C](https://arxiv.org/pdf/2612.42851v1#page=2) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

### 공을 쥐었을 때 얻은 정보가 다음 동작에 어떻게 반영될까?

저자는 task와 입력 조합마다 policy를 따로 학습했다. 실물에서는 task와 입력 조합별로 원격 조작 시연 50개를 썼다. 이 시연으로 동작을 제안하는 behavior policy와 그 가치를 평가하는 critic을 학습했다. 카메라 영상과 tactile image는 각각 별도의 ResNet-18을 통과한다. Force field를 쓰는 조건에서는 전용 encoder가 이 격자를 읽는다. 각 encoder가 뽑은 feature와 pose를 이어 붙이면 동작을 생성할 때 쓸 관측이 완성된다. [§§III-C–D](https://arxiv.org/pdf/2612.42851v1#page=2) · [Fig. 1](https://arxiv.org/pdf/2612.42851v1#page=3) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

시연을 모방하는 behavior cloning 단계에서는 end-effector에 내릴 연속 명령을 한 묶음으로 잘라 noise를 더한다. 이 명령 묶음이 action chunk다. 7개 층으로 된 신경망은 noise가 섞인 chunk, 현재 noise 단계, 관측 feature를 받아 얼마만큼의 noise를 더했는지 예측하도록 학습한다. 실행할 때는 Gaussian noise에서 출발해 denoising을 100번 거쳐 명령 16개가 담긴 chunk를 만든다. 같은 장면에서도 초기 noise를 바꿔 이 과정을 반복하면 움직임 후보가 여러 개 나온다. [Eq. 3](https://arxiv.org/pdf/2612.42851v1#page=2) · [학습 설정](https://arxiv.org/pdf/2612.42851v1#page=4)

Offline RL에 쓴 Implicit Diffusion Q-Learning(IDQL)은 이 생성기를 그대로 두고 후보를 고르는 법을 배운다. Critic Q는 지금 그 동작을 택했을 때 앞으로 받을 reward의 합을 추정한다. 학습 기준은 실제 reward와 다음 관측의 추정 가치다. 다른 함수 V는 데이터에 있는 여러 동작을 바탕으로 현재 상황 자체의 가치를 추정한다. Expectile을 0.7로 둬서 오차의 크기가 같아도 V가 Q보다 낮을 때 더 큰 가중치를 준다. 이 문단의 V는 value function이고, 실험 표의 V는 카메라와 pose를 묶은 입력이다. [§III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [§III-G](https://arxiv.org/pdf/2612.42851v1#page=4)

매번 IDQL은 후보 chunk 16개를 뽑고 Q에서 V를 뺀 값으로 가중치를 구해 그중 하나를 선택한다. Low-level controller가 선택된 chunk의 앞쪽 명령 8개를 실행한 뒤 policy가 관측을 새로 읽는다. 받침대에 남은 공을 쥐면서 젤에 새로 생긴 자국이 다음 후보를 만드는 데 반영될 수 있는 시점이다. 논문에는 공을 구분하는 힘의 임곗값이나 별도의 공 분류기가 명시돼 있지 않다. 가령 후보 16개가 모두 받침대를 빗나간다면 그 시점에는 가중치를 어떻게 바꿔도 공을 향한 정확한 동작을 골라낼 수 없다. [Fig. 1과 §III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [실행 길이](https://arxiv.org/pdf/2612.42851v1#page=4)

### 학습 도중 로봇이 직접 시도해 보면 무엇이 바뀔까?

Online 실험은 ManiFeel 시연으로 모방 학습한 policy에서 독립적으로 시작한다. Isaac Gym 안에서 TacSL이 Franka Panda의 parallel gripper 왼쪽 손가락에 생긴 같은 접촉으로부터 tactile image와 force field를 생성한다. 부품을 삽입하거나 돌려 끼울 때는 손목 카메라를 쓴다. 공 분류에서는 조명이 어두운 상태에서 정면 카메라를 보며 탁구공과 비슷하게 생긴 골프공을 골라 집어야 한다. [§§III-B–D](https://arxiv.org/pdf/2612.42851v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.42851v1#page=3)

Diffusion Policy Policy Optimization(DPPO)은 병렬 환경 100개에서 시도한 결과를 모은다. Task를 달성하는 순간의 reward가 1이고 나머지는 0이다. 학습한 value function으로 예측한 값에 비해 실제 결과가 얼마나 좋거나 나빴는지를 추정한다. DPPO는 denoising 한 단계에서 다음 단계로 넘어가는 과정도 선택 확률을 바꿀 수 있는 하나의 결정으로 본다. 100번의 denoising 중 마지막 5단계에만 확률비의 변화를 제한하는 PPO objective를 적용하고 관측 encoder와 denoiser를 함께 갱신한다. 성공 경험이 쌓이면 이후에 특정 동작을 생성할 확률 자체가 달라질 수 있다. 실물에서는 별도로 모은 시연으로 IDQL을 학습했다. 이때 DPPO의 가중치나 rollout은 쓰지 않았다. [Eq. 4](https://arxiv.org/pdf/2612.42851v1#page=3) · [학습 설정](https://arxiv.org/pdf/2612.42851v1#page=4) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

## 실험 결과

### 공 분류에서 두 촉각 입력의 순위가 왜 바뀌었을까?

실물 실험은 시작 pose를 무작위로 바꿔 task와 policy마다 30회씩 진행했다. Gear assembly에서는 세 번째 기어를 쥔 채 시작해 이미 놓인 두 기어 사이의 축에 끼워야 한다. USB insertion에서는 들고 있던 plug를 소켓 끝까지 넣어야 한다. 두 task 모두 공 분류와 같은 60초 제한을 둔다. 아래 표의 모든 열에 손목 RGB와 pose가 들어간다. [Table II](https://arxiv.org/pdf/2612.42851v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.42851v1#page=7)

| 실물 reBot · IDQL 성공 횟수 | V | V + TacRGB | V + TacFF | V + 두 표현 |
| --- | ---: | ---: | ---: | ---: |
| Gear assembly 30회 | 12 | 16 | 20 | 27 |
| USB insertion 30회 | 15 | 21 | 23 | 29 |
| Ball sorting 30회 | 11 | 18 | 26 | 29 |
| 전체 90회 | 38 (42%) | 55 (61%) | 69 (77%) | 85 (94%) |

공 두 개를 모두 알맞게 넣은 횟수는 TacRGB 18회(60%), TacFF 26회(87%)였다. 저자가 보고한 양측 Fisher exact test의 p값은 0.039다. TacFF에 영상을 더하면 26회에서 29회(97%)로 늘지만 이때는 p = 0.35다. 세 번 더 성공했다는 관찰만으로 더 좋은 단일 입력에 fusion이 얼마나 보탬이 되는지 정밀하게 추정하기는 어렵다. 이 비교에서 gear assembly는 p = 0.057, USB insertion은 p = 0.052였다. 비교 대상을 V로 바꾸면 세 task 모두 fusion이 앞섰고 각 p값은 0.001 미만이었다. [§IV-E와 Table II](https://arxiv.org/pdf/2612.42851v1#page=6)

Simulation의 공 분류에서는 online RL을 거치면서 TacRGB의 success rate가 58%에서 98%로, TacFF의 success rate가 43%에서 54%로 올랐다. 저자의 설명에 따르면 두 공을 모두 강체로 모델링했기 때문에 둘을 구분하는 주된 단서가 표면 무늬였다. 살짝 쥐었을 때 성긴 격자에 나타나는 힘의 분포는 비슷해도 골프공의 오목한 자국은 영상에서 구별할 수 있다. 실물에서는 속이 빈 탁구공이 골프공보다 가볍고 더 쉽게 눌린다. 영상을 96 × 96으로 줄여 무늬가 흐릿해져도 마커의 움직임에는 이 차이가 남을 수 있다는 해석이다. [§IV-B](https://arxiv.org/pdf/2612.42851v1#page=4) · [§IV-E](https://arxiv.org/pdf/2612.42851v1#page=6)

Simulation의 offline 실험에는 공 분류가 빠졌고 실물에서는 offline 학습만 했다. 공의 물성과 함께 카메라 시점, 공을 옮겨야 하는 조건, 학습 알고리즘도 바뀌었다. 따라서 저자의 설명을 검증하려면 물성만 바꾼 비교가 더 필요하다. 또한 29회 성공은 전체 동작을 끝낸 횟수다. 실패가 목적지를 고르는 단계에서 생겼는지는 이 수치만으로 알 수 없다. [ForceLab이 물체가 처음 도착한 구역을 별도로 채점하는 방식](/paper/p/2612.28978/)을 참고하면 두 문제를 나눠 볼 수 있다.

### 모방 학습에서 작았던 차이가 언제 중요해질까?

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="ko" %}

Online 학습 도중 한 번 평가할 때마다 무작위 조건에서 50개 episode를 실행했다. 아래 표에서 화살표 왼쪽은 모방 학습 직후인 iteration 0의 success rate다. 오른쪽은 전체 학습 iteration 중 마지막 10% 구간의 평균이다. 저자는 각 구성을 seed 하나로 학습했다. 통계 분석에서 반복 표본으로 삼은 단위는 서로 다른 task다. [§III-G](https://arxiv.org/pdf/2612.42851v1#page=4) · [Table I](https://arxiv.org/pdf/2612.42851v1#page=5)

| Simulation Panda · DPPO success rate (%) | V | V + TacRGB | V + TacFF | V + 두 표현 |
| --- | ---: | ---: | ---: | ---: |
| USB insertion | 52 → 89 | 53 → 93 | 57 → 99 | 60 → 96 |
| Plug insertion | 49 → 84 | 52 → 89 | 58 → 94 | 69 → 96 |
| Bulb installation | 22 → 82 | 32 → 95 | 42 → 99 | 57 → 99 |
| Ball sorting | 36 → 45 | 58 → 98 | 43 → 54 | 61 → 97 |
| 위 4개 task 평균 | 40 → 75 | 48 → 94 | 50 → 87 | 62 → 97 |
| 전체 7개 task 평균 | 40 → 70 | 53 → 91 | 48 → 82 | 미평가 |

USB에서는 TacRGB가 V보다 앞선 폭이 모방 학습 직후 1%p에서 최종 4%p로 늘었다. TacFF는 마지막에 V를 10%p 앞섰지만 80%에 먼저 도달한 쪽은 V였다. 15개 iteration의 이동평균이 처음 80%에 도달한 시점은 V가 56회차, TacFF가 89회차다. 반면 plug insertion에서는 TacFF가 48회차, V가 205회차에 도달했다. USB 실험을 첫 80% 도달 시점에서 중단한다면 최종 성능을 기준으로 고를 때와 다른 입력을 택하게 된다. [Table I](https://arxiv.org/pdf/2612.42851v1#page=5)

Nut–bolt assembly, object search, peg reorientation은 7개 task 평균에만 들어간다. Fusion의 97%와 비교할 TacRGB 수치는 공통 4개 task의 94%다. 단일 촉각 입력 두 종류가 각각 7개 task 모두에서 V를 앞섰다. 평균 차이는 TacRGB가 20.6%p, TacFF가 11.8%p였다. 둘끼리 비교하면 TacFF가 4번 이겼는데도 평균은 TacRGB가 높다. 공 분류 한 곳에서 벌어진 44%p 차이가 다른 여러 task에서 조금씩 뒤진 폭을 상쇄한다. 같은 task에서 두 입력의 차이를 구하고 bootstrap으로 평균 차이를 추정하면 95% 신뢰구간이 −2.6~+22.9%p로 0을 포함한다. [§IV-A](https://arxiv.org/pdf/2612.42851v1#page=4)

저자는 촉각의 이점이 뒤늦게 커지는 이유로 시연에서 각 동작이 차지하는 시간을 든다. 긴 접근 동작만 잘 예측해도 imitation loss는 크게 줄 수 있다. 반면 소켓 입구에 잠깐 걸리는 순간이 전체 reward를 결정할 수 있다. 직접 시도해 보면 시연에 드문 이런 상황의 데이터를 더 얻는다. 다만 입력 조합마다 새로 학습해 비교했으므로 특정 policy가 언제 촉각을 써서 걸린 부분을 풀었는지까지 이 점수로 알 수는 없다. [§V-A](https://arxiv.org/pdf/2612.42851v1#page=6)

### 새로 시도하지 않아도 critic이 도움이 될까?

Simulation의 offline 실험에는 시연 100개와 policy rollout을 합친 고정 데이터를 썼다. Seed 3개로 평가한 plug, gear, USB insertion의 평균 success rate는 V 39%, TacRGB 71%, TacFF 69%였다. Plug만 보면 TacRGB가 76%, TacFF가 63%로 online 때와 순서가 바뀐다. 최대 1,200 step 동안 전구를 돌려 끼우는 bulb installation에서는 TacFF 77 ± 1%, TacRGB 54.7 ± 2.3%, V 27 ± 8%였다. ± 뒤는 seed 간 표준편차다. [§III-F](https://arxiv.org/pdf/2612.42851v1#page=3) · [§IV-D](https://arxiv.org/pdf/2612.42851v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.42851v1#page=6)

이 비교는 offline 학습 절차를 고정하고 관측을 바꾼다. 같은 behavior policy가 뽑은 후보를 critic 없이 실행했을 때보다 얼마나 더 성공하는지는 남은 질문이다. 또 두 학습 방식에 허용된 환경 상호작용 횟수가 다르다. 양쪽이 함께 평가한 task에서 online 성적이 더 높았다는 결과로 알고리즘 선택의 효과만 분리하기는 어렵다.

## 추가 분석

촉각으로 물체를 구별해야 한다면 두 번째 encoder를 추가하기 전에 젤의 영상을 force field로 바꿨을 때 어떤 물성 차이를 여전히 구분할 수 있는지부터 확인하겠다.

**한계(필자의 판단).** [Table II](https://arxiv.org/pdf/2612.42851v1#page=6)의 공 두 개는 질량, 눌리는 정도, 표면 무늬가 함께 달라서 무게에만 의존하는 policy도 좋은 점수를 받을 수 있다.

**확인 제안.** 로봇, 카메라, 학습량, 채점 기준과 공이 눌리는 정도를 고정하고 질량과 무늬를 독립적으로 바꾼 뒤, 처음 고른 그릇과 두 공을 모두 옮긴 결과를 따로 기록해 보자.

### 관련 논문

- [UViP가 ManiFeel 공 분류 시연에서 촉각을 가려 동작 예측에 도움이 되는 시점을 찾는 방법](/paper/p/2612.23979/)
- [The Teachable Robot이 USB-A 시연에서 소켓 탐색과 삽입 완료의 종료 조건을 따로 학습하는 방법](/paper/p/2612.30564/)
