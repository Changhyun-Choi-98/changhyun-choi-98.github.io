---
layout: paper-brief
nav_exclude: true
section: paper
title: "DextraVerse: A Unified Platform for Tactile-Rich Bimanual Dexterous Manipulation"
description: "Which fingertip signals help a robot grasp? DextraVerse compares force and deformation in simulation and traces 261 assisted demos to 5 successes in 20 real trials."
paper_id: arxiv:2612.25982
permalink: /paper/p/2612.25982/
comment_id: paper-2612.25982
date: 2026-12-17
last_modified_at: 2026-12-18
published_on: 2026-12-16
language: en
comments: true
authors: ["Xiangyu Chen", "Chuhao Zhou", "Jiaxiao Shi", "Yuxuan Hu", "Yue Yang", "Jianfei Yang"]
affiliations: ["MARS Lab, Nanyang Technological University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.25982v1
aliases: ["DextraVerse", "Dexmate Vega", "SharpaWave", "Open-X-Tactile", "SpaceMouse", "Repository Retrieval Maps"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.25982v1
  - label: Project and videos
    url: https://ntumars.github.io/DextraVerse/
  - label: Open-X-Tactile data
    url: https://huggingface.co/datasets/ntumars/DextraVerse_OXT
summary: "DextraVerse reports higher mean scores with fingertip force magnitude and direction than without touch on six simulated tasks. On a real robot, a policy trained on 261 demonstrations collected with the help of learned hand skills placed the cube in the basket in 5 of 20 trials."
summary_ko: "DextraVerse의 시뮬레이션 과제 6개에서 손끝 힘의 크기와 방향을 함께 쓰면 촉각을 뺐을 때보다 평균 점수가 높았다. 실물에서는 학습된 파지 기술로 시연 수집을 도왔고, 시연 261개로 훈련한 policy가 20회 중 5회 큐브를 바구니에 넣었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.system, contribution.benchmark, contribution.dataset, contribution.empirical-analysis, artifact.benchmark-suite, artifact.dataset-release, artifact.controller, artifact.policy, release.open-data, release.demo-video]
featured_tags: [eefmodel.sharpa-wave, signal.fingertip-3d-force, collectionmethod.teleoperation, envframework.isaac-lab, modelname.diffusion-policy]
conditions:
  - label: "Real Vega · one operator steers the wrist and calls simulated RL skills to grasp and release the cube"
    source: "Fig. 2, §§3.2, 4.2.1, Table 5 and project System page"
    tags: [evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.pick-and-place, task.grasping, transfer.sim-to-real, learning.online-rl, agent.skill-library, action.cartesian-delta, action.discrete-skill, action.joint-position, control.impedance-control, collectionmethod.teleoperation, datasource.robot-demonstrations, datasource.real-world-data, dataunit.episode, annotation.action-label, metric.throughput, metric.cycle-time, metric.sample-count]
  - label: "Real cube archive · 261 episodes with SharpaWave force in each fingertip frame and single-channel deformation"
    source: "§§3.2, 4.2.1 and Open-X-Tactile README_real_robot.md, Arrays and Conventions"
    tags: [armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, collectionmethod.teleoperation, task.pick-and-place, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, dataunit.frame, modality.proprioception, cameraview.multi-view, frame.robot-base-frame, dataquality.missingness, resourcerole.introduced, access.public-download]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.3d-force, signal.deformation-field, origin.measured, stage.data-collection]
  - label: "Real cube-to-basket · Diffusion Policy trained on 261 demonstrations · 10 randomized placements on each side"
    source: "Fig. 3d, §4.2.1, pp. 9–10 and Open-X-Tactile README_real_robot.md"
    tags: [evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.pick-and-place, learning.imitation-learning, modelname.diffusion-policy, mechanism.diffusion, action.joint-position, protocol.closed-loop-rollout, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.training-source, metric.success-rate, dataquality.downstream-utility]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.fingertip, granularity.per-finger, signal.3d-force, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Isaac Lab · VR fingers and Vive wrist · 30 demonstrations per IL task in the paper"
    source: "§§3.2, 3.3.1, 4.1 and Fig. 3a–c"
    tags: [evalenv.simulation, envframework.isaac-lab, collectionmethod.teleoperation, collectionmethod.motion-capture, action.joint-position, annotation.action-label, learning.imitation-learning, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, task.pick-and-place, task.handover, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.training-source, dataunit.trajectory, metric.sample-count]
  - label: "Open-X-Tactile · 100 episodes per simulated task in the release · PhysX world-frame forces and synthetic maps"
    source: "Project Dataset page and README_simulation.md, Modalities and conventions"
    tags: [sim.physx, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, resourcerole.introduced, dataunit.episode, datasource.simulation-data, modality.proprioception, cameraview.multi-view, access.public-download]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, frame.world-frame, origin.simulated, stage.data-collection]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.deformation-field, origin.simulated, stage.data-collection]
  - label: "Simulated IL · flow matching without touch (T0) on hammer placement, frame handover and cube stacking"
    source: "Fig. 3a–c, Table 2 and §4.1.1"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, armcount.bimanual, learning.imitation-learning, mechanism.flow-matching, methodrole.baseline, ablation.without-touch, task.pick-and-place, task.handover, statistics.multiple-seeds, repro.seeds, metric.success-rate]
  - label: "Simulated IL · flow matching with fingertip force magnitude (T1)"
    source: "Table 2 and §4.1.1"
    tags: [evalenv.simulation, envframework.isaac-lab, learning.imitation-learning, mechanism.flow-matching, methodrole.ablation, probe.controlled-ablation, ablation.with-touch, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated IL · flow matching with magnitude and direction (T2)"
    source: "Table 2 and §4.1.1"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, armcount.bimanual, task.pick-and-place, task.handover, learning.imitation-learning, mechanism.flow-matching, methodrole.ablation, probe.controlled-ablation, ablation.with-touch, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated IL · flow matching with deformation maps alone (T3) or with force magnitude (T4)"
    source: "Table 2 and §4.1.1"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, armcount.bimanual, task.pick-and-place, task.handover, learning.imitation-learning, mechanism.flow-matching, backbone.cnn, fusion.concatenation, methodrole.ablation, probe.controlled-ablation, ablation.with-touch, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.deformation-field, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated IL · flow matching with maps, magnitude and direction (T5)"
    source: "Table 2 and §4.1.1"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, armcount.bimanual, task.pick-and-place, task.handover, learning.imitation-learning, mechanism.flow-matching, backbone.cnn, fusion.concatenation, methodrole.ablation, probe.controlled-ablation, ablation.with-touch, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.deformation-field, signal.3d-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated RL · no-touch baseline T0 · cube hold, in-hand rotation, rod lift and tool use"
    source: "§4.1.2 and Tables 2–4"
    tags: [evalenv.simulation, envframework.isaac-lab, learning.online-rl, methodrole.baseline, ablation.without-touch, task.grasping, task.in-hand-rotation, task.tool-use, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, statistics.multiple-seeds, repro.hyperparameters]
  - label: "Simulated RL · force magnitude and direction (T2) · PPO cube hold and rotation, asymmetric PPO rod lift and tool use"
    source: "§4.1.2, Tables 2–4 and Fig. 4"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, learning.online-rl, methodrole.ablation, ablation.with-touch, probe.controlled-ablation, task.grasping, task.in-hand-rotation, task.tool-use, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, statistics.multiple-seeds, metric.memory-footprint]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated RL · maps alone (T3) or with magnitude (T4) · task metrics and training stability"
    source: "§4.1.2, Tables 2–4 and Fig. 4"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, learning.online-rl, methodrole.ablation, ablation.with-touch, probe.controlled-ablation, task.grasping, task.in-hand-rotation, task.tool-use, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, statistics.multiple-seeds, metric.memory-footprint]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.deformation-field, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated RL · all tactile inputs (T5) · asymmetric PPO bimanual rod lifting and two-stage tool use"
    source: "§4.1.2, Tables 2–4 and Fig. 4"
    tags: [evalenv.simulation, envframework.isaac-lab, armcount.bimanual, eef.dexterous-hand, learning.online-rl, methodrole.ablation, ablation.with-touch, probe.controlled-ablation, task.tool-use, scenario.multi-stage, protocol.closed-loop-rollout, metric.task-score, metric.memory-footprint, statistics.multiple-seeds]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, signal.deformation-field, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated RL · magnitude alone (T1) · cube hold, rotation, rod lift and tool use"
    source: "Tables 2–4 and §4.1.2"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, learning.online-rl, methodrole.ablation, ablation.with-touch, probe.controlled-ablation, task.grasping, task.in-hand-rotation, task.tool-use, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, statistics.multiple-seeds]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Simulated cube grasp · PPO baseline with contact shaping · 256 evaluation episodes"
    source: "§4.2.2, Fig. 5a and Table 6"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, morphology.five-finger, learning.online-rl, methodrole.baseline, task.grasping, metric.success-rate, metric.task-score, repro.seeds]
  - label: "Simulated cube grasp · add a five-finger contact reward during PPO training · 256 evaluation episodes"
    source: "§4.2.2, Fig. 5b and Table 6"
    tags: [evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, morphology.five-finger, learning.online-rl, methodrole.ablation, probe.controlled-ablation, task.grasping, metric.success-rate, metric.task-score, repro.seeds]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, stage.training-only]
  - label: "Simulated IL algorithm comparison · Diffusion Policy, flow matching and ACT on the same three tasks"
    source: "§4.3 and Table 7"
    tags: [evalenv.simulation, envframework.isaac-lab, methodrole.baseline, learning.imitation-learning, modelname.diffusion-policy, modelname.act, mechanism.diffusion, mechanism.flow-matching, task.pick-and-place, task.handover, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "Repository search without maps · seven models and eight read-only tasks"
    source: "§4.4 and Table 8"
    tags: [evalenv.software-benchmark, methodrole.baseline, family.llm, taskgen.retrieval, protocol.automated-scoring, metric.success-rate, metric.latency]
  - label: "Repository Retrieval Maps · same code, prompts and budgets · 168 runs"
    source: "§§3.4, 4.4 and Table 8"
    tags: [evalenv.software-benchmark, methodrole.proposed-method, family.llm, taskgen.retrieval, probe.matched-baseline, protocol.automated-scoring, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.25982/images/shared-control.png
    alt:
      en: "Wrist and hand commands enter a shared control interface. Observations and demonstrations feed controllers and training."
      ko: "손목과 손 명령이 공통 제어부로 들어가고 로봇 관측과 시연 기록이 제어와 학습으로 이어지는 구조."
    caption:
      en: "Start with the lower dashed arrow. A learned grasp skill returns to the control interface and helps produce demonstrations. Follow the upper arrow to see where the policy trained on those demonstrations runs."
      ko: "아래쪽 점선을 따라가면 학습한 파지 기술이 제어부로 돌아와 시연 수집을 돕는다. 이 시연으로 훈련한 policy가 어디에서 실행되는지는 위쪽 점선으로 확인할 수 있다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.25982v1#page=4
  - image: /paper/p/2612.25982/images/task-suite.png
    alt:
      en: "Simulated hammer placement, frame handover and stacking beside the real cube task, with four simulated RL skills below."
      ko: "시뮬레이션의 망치 옮기기, 나무틀 넘기기, 큐브 쌓기와 실물 큐브 과제 아래에 RL 과제 4개가 있다."
    caption:
      en: "Only panel (d) shows the real cube-to-basket test. The cube in (c) must land on another cube, and the one in (e) only has to be held under the prescribed conditions."
      ko: "실물에서 큐브를 바구니에 넣는 과제는 (d)다. (c)는 다른 큐브 위에 내려놓고, (e)는 정해진 조건을 만족하며 쥐고 있어야 한다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.25982v1#page=6
  - image: /paper/p/2612.25982/images/training-returns.png
    alt:
      en: "Training rewards for four simulated skills under six choices of fingertip input. The green curve peaks early in tool use."
      ko: "촉각 입력 6종에 따른 시뮬레이션 과제 4개의 학습 보상 곡선. 도구 사용의 초록 선이 학습 도중 정점에 이른다."
    caption:
      en: "Panel (d) spans five billion steps. The green T5 reward falls late while the gold T3 curve climbs. Table 4 separately measures how many goals the robot reaches with the saved policies."
      ko: "(d)의 가로축은 50억 step까지 이어진다. 후반에 초록색 T5의 보상이 떨어지고 금색 T3는 오른다. 저장한 policy가 달성한 목표 수는 Table 4에서 따로 측정했다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.25982v1#page=8
  - image: /paper/p/2612.25982/images/contact-reward.png
    alt:
      en: "Two simulated grasps of a blue cube, with two fingers clear of the cube on the left and a more enclosing grasp on the right."
      ko: "파란 큐브를 잡은 두 손의 예시. 왼쪽은 두 손가락이 떨어져 있고 오른쪽은 큐브를 감싼다."
    caption:
      en: "Look at the fingers below the cube. These two snapshots illustrate the change in posture. To count participation, the authors check force over the whole successful episode."
      ko: "큐브 아래쪽 손가락을 보면 자세 차이가 보인다. 각 손가락이 실제로 참여했는지는 성공한 episode 전체에서 힘을 확인해 집계했다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.25982v1#page=10
---

## At a Glance

- **Problem.** A human can steer a wrist toward a cube. Recording what all 22 joints of the hand should do next usually takes another input device.
- **Contribution.** DextraVerse lets a person steer the wrist and call a learned grasp. The robot can then learn the whole pick-and-place task from those recordings.
- **Novelty.** The wrist and fingers have separate command sources. Both produce joint targets, so the same recorder and execution interface can also serve policies trained with six different fingertip inputs.
- **Evidence.** Force magnitude and direction improved the mean score over no touch on all six single-stage tasks in simulation. In a separate real test, the policy put the cube in the basket in 5 of 20 trials.
- **Limitation.** The real test lacks a policy trained without touch. In simulation, even the ranking of tactile inputs for tool use changes with the training checkpoint.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Who closes the fingers around the purple cube?

Watch the hand on its way to the orange basket in panel (d) below. The person running this demonstration has two decisions to make. Where should the wrist go? When should the fingers close or open? The operator can make both decisions while a controller learned in simulation supplies the motion of each finger. This division of labor is how DextraVerse connects reinforcement learning (RL), which trains skills through rewards, to imitation learning (IL), which learns actions from demonstrations. [§§3.1–3.2](https://arxiv.org/pdf/2612.25982v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

1. **Approach.** Each side of the Dexmate Vega has a seven-joint arm and a 22-joint SharpaWave hand. Together they account for 58 degrees of freedom. A SpaceMouse sends small changes to the desired wrist position and orientation. Inverse kinematics finds arm joint targets that put the wrist there. The operator can adjust the approach in increments of about 5 mm. [§3.2.1](https://arxiv.org/pdf/2612.25982v1#page=4) · [Table 5 and §4.2.1](https://arxiv.org/pdf/2612.25982v1#page=9)
2. **Grasp and carry.** A voice command triggers the grasp skill. The skill supplies finger targets while the operator keeps steering the wrist. Over the basket, another voice command triggers release. The platform can also take finger targets from a glove. In that configuration the operator can adjust fingers individually. [§§3.2.2–3.3](https://arxiv.org/pdf/2612.25982v1#page=5) · [Real collection](https://arxiv.org/pdf/2612.25982v1#page=10)
3. **Record.** The recorder pairs the commanded joint targets with observations. The measured joint angles tell us where the fingers actually stopped against the cube. The targets tell us what the controller asked them to do. The platform checks robot, action and sensor compatibility before merging trajectories. It can also record a human arm correction alongside the policy command while the RL skill keeps control of the fingers. [§3.2.2](https://arxiv.org/pdf/2612.25982v1#page=5)

The [system measurements](https://ntumars.github.io/DextraVerse/system/) help explain why that distinction matters. Separate processes send arm targets at 100 Hz and hand targets in impedance mode at a nominal 200 Hz. The authors measured 160–181 Hz delivery to the hands and 26–30 tactile frames per second per hand. Several commands can go out between fresh observations of contact. The paper leaves the deployed policy’s observation window, replanning interval and response to a missed grasp unspecified.

### What the next policy learns from a demonstration

After practice, one operator collected about 75 demonstrations per hour. A demonstration lasted 24.8 seconds on average. Restaging the scene and returning the robot home brought a full cycle to about 47 seconds. The authors retained 261 of 264 episodes for training. Table 5 ranks four device combinations qualitatively. A speed advantage over the glove setup would require timing both setups under comparable conditions. [§4.2.1, pp. 9–10](https://arxiv.org/pdf/2612.25982v1#page=9)

The [released cube recordings](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_real_robot.md) put that 98.9% retention figure in context. Among the 261 episodes, 140 use the left hand, 116 use the right, three involve both hands and two never achieve a grasp. Most of the time, one hand contributes idle tactile channels. Three recordings also have gaps of one to six seconds. The archive averages about 19.5 frames per second. Its timestamps reveal which adjacent rows are actually seconds apart.

The authors trained a Diffusion Policy to generate joint commands from observations in those 261 demonstrations. Its tactile inputs were force magnitude and direction. In a new test, the authors randomized the cube position ten times on each side. The learned policy completed five of the twenty placements. The count covers the task through release into the basket. The paper does not break down the other fifteen trials by approach, grasp, transport or release. [Fig. 2](https://arxiv.org/pdf/2612.25982v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

### How much of a fingertip reading reaches the policy?

A real cube frame includes head and wrist RGB images, joint angles and wrist poses. Each hand also yields five 24 × 24 deformation maps and a 5 × 3 array of contact forces in newtons. Each row of that array uses the local axes of a different fingertip. The [simulation release](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_simulation.md) stores PhysX forces of the same shape in world coordinates. Turn a finger while holding a world force constant and its local components can change. A comparison of directions across the two archives therefore needs a common coordinate frame. [Real data conventions](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_real_robot.md)

The Isaac Lab model preserves the geometry and kinematics of the physical robot. The simulator approximates deformation from contact geometry. For each fingertip at each step, the policy can receive a scalar magnitude, three direction components and 576 spatial values. Two contacts can exert the same net force while loading different parts of a fingertip. A map can distinguish those cases. Whether the policy can use that distinction depends in part on how the map enters the network. [§4.1](https://arxiv.org/pdf/2612.25982v1#page=7)

The paper tests three choices without maps and repeats them with a map added. T0 has no touch, T1 gets magnitude and T2 gets magnitude plus direction. Their counterparts are T3, T4 and T5. For IL a ResNet compresses each map into features that the policy receives concatenated with its other inputs. Comparing T2 to T5 asks what this extra pathway contributes when the policy already has force information. [§4.1.1](https://arxiv.org/pdf/2612.25982v1#page=7)

## Operating Conditions

The physical test gives one operating point. The Vega robot used Diffusion Policy with force magnitude and direction from the SharpaWave fingertips and achieved 5/20 (25%) on the authors’ cube-to-basket task. To estimate the effect of switching those inputs on, we have to turn to the authors’ simulated tasks, where they trained a separate baseline without touch. [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10) · [§4.1](https://arxiv.org/pdf/2612.25982v1#page=7)

### Which inputs work best for the hammer and the stack?

For each simulated IL task the authors collected 30 demonstrations with VR hand tracking and a Vive wrist tracker. The [public dataset](https://ntumars.github.io/DextraVerse/dataset/) now lists 100 episodes per simulated task. The experiment in Table 2 uses the smaller count. Every input configuration trains a flow-matching policy for 1,000 epochs. The values below are mean success percentages across seeds 42, 123 and 456. The authors give no per-seed evaluation trial count for IL. [Table 2](https://arxiv.org/pdf/2612.25982v1#page=6) · [§4.1.1](https://arxiv.org/pdf/2612.25982v1#page=7)

| Isaac Lab task | T0 no touch | T2 magnitude and direction | T3 map | T5 all |
| --- | ---: | ---: | ---: | ---: |
| Put a hammer in a basket | 36.7 | 42.2 | **52.2** | 17.8 |
| Pass a wooden frame between hands | 16.7 | **18.9** | 7.8 | 10.0 |
| Stack a red cube on a blue one | 1.1 | 2.2 | 0.0 | **11.1** |

On the hammer, a map alone gains 15.5 percentage points over T0. Adding the same type of map when force and direction are already available costs 24.4 points relative to T2. On the stack, adding a map to T2 gains 8.9 points. The authors flag the map encoder and fusion method as open questions. Even the apparent consistency of T2 needs context. On the hammer its 5.5-point lead over T0 comes with a standard deviation of 18.4 points for T2 and 3.3 for T0. [Table 2](https://arxiv.org/pdf/2612.25982v1#page=6) · [Authors’ results](https://ntumars.github.io/DextraVerse/policy/)

A separate algorithm comparison puts Diffusion Policy at 67.8% on the hammer and ACT at 42.2%. On stacking, ACT leads at 4.4% and Diffusion Policy reaches 2.2%. Changing the learning algorithm answers a different question from adding a tactile channel to the same flow-matching policy. [Table 7](https://arxiv.org/pdf/2612.25982v1#page=11)

### What counts as holding a cube?

The authors train these RL skills with proximal policy optimization (PPO) or its asymmetric variant. The RL runs keep task settings, rewards and curricula fixed within a task. Input dimensions and encoder capacity can change. Each single-stage skill trains for 300 million steps. The authors evaluate 256 environments over 600 steps and keep the higher task score from two checkpoints per run, the one with the best training reward and the final one. The following means cover three seeds. [§4.1.2](https://arxiv.org/pdf/2612.25982v1#page=7) · [Tables 2](https://arxiv.org/pdf/2612.25982v1#page=6) and [3](https://arxiv.org/pdf/2612.25982v1#page=8)

| Isaac Lab task | Denominator and criterion | T0 | T2 | T5 |
| --- | --- | ---: | ---: | ---: |
| PPO cube grasp | Environment steps at ≥90% of target height and below a speed threshold | 71.7% | **92.9%** | 91.1% |
| PPO in-hand rotation | Episodes reaching 10 radians of net rotation without a drop | 89.5% | 93.6% | **93.8%** |
| Asymmetric PPO rod lift | Environment steps satisfying the two-hand lift criterion | 40.5% | 68.4% | **77.7%** |

A robot that lifts early and holds still can earn many qualifying steps from one grasp. The 92.9% cube figure therefore cannot predict the chance of placing a real cube in a basket. For rod lifting, T5 also had the narrowest observed range, 72.8–80.8%. In the authors’ RTX 5090 measurements across single-stage tasks, maps increased peak memory by 13–33% over T0. Force inputs alone changed it by at most about 1%. [§4.1.2](https://arxiv.org/pdf/2612.25982v1#page=8)

### Would you deploy the last tool-use checkpoint?

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="en" %}

The simulated tool task trains asymmetric PPO for five billion steps in 6,144 parallel environments. First the robot has to lift the object. Then it tries to reach successive goals. The second score counts consecutive goals achieved, so it can exceed one. Here the authors report both checkpoints separately. Table 4 averages over evaluation seeds. The three training runs in Figure 4 provide a separate check on stability. [Fig. 4 and Table 3](https://arxiv.org/pdf/2612.25982v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.25982v1#page=9)

| Fingertip input | Lift at best reward → final | Consecutive goals at best reward → final |
| --- | ---: | ---: |
| T0 no touch | 70% → 69% | 0.50 → 0.61 |
| T1 magnitude | 67% → 54% | 0.60 → 0.41 |
| T2 magnitude and direction | 73% → **71%** | 0.22 → 0.29 |
| T3 map | 71% → 69% | 1.09 → **0.94** |
| T4 map and magnitude | 72% → 66% | 0.95 → 0.46 |
| T5 all three | **77%** → 55% | **2.50** → 0.48 |

At the checkpoint with the highest training reward, T5 reached 2.50 consecutive goals on average and T0 reached 0.50. At the end of training T5 trailed T0 by 0.13 goals, while T3 led with 0.94. T2 had the strongest final lift rate of all six configurations and the lowest final goal count. A policy selected for getting the tool off the table can struggle with the rest of the task.

The authors call a run a collapse if its smoothed return over the last 200 million steps averages less than 35% of its peak. Two of three T5 runs collapsed, falling below half the peak without recovering above it at around 3.58 and 3.95 billion steps. T3 retained 89–91% of its peak in all three runs. These traces show why the choice of checkpoint matters. The comparison leaves the cause of the instability open. [Definition](https://arxiv.org/pdf/2612.25982v1#page=7) · [Training traces](https://arxiv.org/pdf/2612.25982v1#page=8)

### What changes when touch defines the reward?

{% assign reward = page.figures[3] %}
{% include paper-figure.html figure=reward lang="en" %}

A separate PPO experiment adds a reward for simultaneous contact by the thumb and all four fingers to an existing contact-based reward. Both policies train for 640 million steps with seed 42. At the final checkpoint, holding the cube for at least ten steps counts as success. The baseline succeeds in 204/256 episodes and the policy with the added reward in 216/256, a gain of 4.7 percentage points. [§4.2.2 and Table 6](https://arxiv.org/pdf/2612.25982v1#page=10)

Now restrict the denominator to successful episodes. Did every finger except the thumb exceed 0.05 N at least once? The count rises from 75/204 to 204/216. A finger can cross the threshold after another has already lost contact. The 94.4% figure tells us how often all four participated at some point. Simultaneous five-finger contact was the training incentive.

### Can a coding agent find the relevant implementation?

The authors provide Repository Retrieval Maps that point from packages to implementations and tests. On eight read-only repository tasks, seven models made three attempts each per condition. With identical code and prompts, correct answers rose from 146/168 to 161/168 with the maps. Inspection calls fell by 51.3% on average across models. These scores concern finding code and tracing dependencies. [§4.4](https://arxiv.org/pdf/2612.25982v1#page=11) · [Table 8](https://arxiv.org/pdf/2612.25982v1#page=12)

## Further Analysis

I would reuse the separation of wrist and finger control to collect demonstrations once, then test which contact signals help at each stage. [UViP’s sensor masking experiment](/paper/p/2612.23979/) shows how a frozen teacher can score the same demonstrated action with and without touch, a way to locate useful moments within a trajectory. [UViP, Fig. 2](https://arxiv.org/pdf/2612.23979v1#page=2)

**Limitation (my reading).** Five successful real placements establish that the collection and deployment steps work together, but the contribution of fingertip force remains unknown without a matched baseline. [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

**Proposed check.** Train two Diffusion Policies on the same demonstrations with and without force, fix the checkpoint rule in advance, and test paired placements on both sides while scoring grasp, transport and release separately.

### Related Papers

- [How FTP-1 maps different tactile sensors onto a common hand](/paper/p/2606.13102/)
- [How T-Rex uses fingertip feedback to revise a motion in progress](/paper/p/2606.17055/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람이 큐브를 향해 로봇 손목을 움직일 수 있어도 손 관절 22개가 다음 순간 어떻게 움직여야 하는지 기록하려면 보통 별도의 입력 장치가 필요하다.
- **기여.** DextraVerse에서는 사람이 손목을 움직이며 학습된 파지 기술을 호출한다. 로봇은 그 기록으로 큐브를 집어 바구니에 넣는 전체 동작을 배운다.
- **Novelty.** 손목과 손가락에 따로 명령을 내리되 양쪽 모두 관절 목표값으로 변환한다. 손끝 입력을 여섯 가지로 바꿔 학습한 policy도 같은 기록·실행 인터페이스를 쓴다.
- **검증.** 시뮬레이션 단일 단계 과제 6개에서 힘의 크기와 방향을 함께 쓰면 촉각을 뺀 조건보다 평균 점수가 높았다. 별도의 실물 평가에서 큐브를 바구니에 넣은 횟수는 20회 중 5회였다.
- **한계.** 실물에서는 촉각 없이 학습한 policy와 비교하지 않았다. 시뮬레이션 도구 사용에서는 어느 시점의 모델을 택하느냐에 따라 촉각 입력별 순위가 바뀌었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 보라색 큐브를 쥘 때 손가락은 누가 오므릴까

아래 그림 (d)에서 로봇 손이 주황색 바구니로 가는 과정을 따라가 보자. 시연하는 사람은 손목을 어느 위치로 보낼지, 언제 손을 쥐고 펼지 결정한다. 손가락 하나하나의 움직임은 시뮬레이션에서 학습한 controller에 맡긴다. 이렇게 역할을 나누면 보상을 받으며 기술을 익히는 강화학습(RL)과 시연에서 행동을 배우는 모방학습(IL)을 연결할 수 있다. [§§3.1–3.2](https://arxiv.org/pdf/2612.25982v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

1. **큐브에 접근한다.** Dexmate Vega 양쪽에는 각각 관절 7개짜리 팔과 관절 22개짜리 SharpaWave 손이 달려 있다. 양팔과 손을 합해 총 58자유도다. 사람이 SpaceMouse를 움직이면 손목의 목표 위치와 방향을 얼마나 바꿀지 명령이 들어간다. 역기구학으로 이 자세를 만들 팔 관절의 목표값을 구한다. 사람이 접근 위치를 약 5 mm 단위로 조정할 수 있다. [§3.2.1](https://arxiv.org/pdf/2612.25982v1#page=4) · [Table 5와 §4.2.1](https://arxiv.org/pdf/2612.25982v1#page=9)
2. **쥐고 옮긴다.** 사람이 음성 명령으로 파지 기술을 호출한다. 손가락 목표값은 RL로 학습한 기술이 정하고 사람은 계속 손목을 움직인다. 바구니 위에 도착하면 다시 음성으로 손을 펴게 한다. 손가락을 하나씩 직접 조정하려면 이 경로에 데이터 장갑을 연결할 수도 있다. [§§3.2.2–3.3](https://arxiv.org/pdf/2612.25982v1#page=5) · [실물 시연 수집](https://arxiv.org/pdf/2612.25982v1#page=10)
3. **관측과 명령을 짝지어 기록한다.** 큐브에 닿아 손가락이 실제로 어디에서 멈췄는지는 측정한 관절각에 담긴다. Controller가 어디까지 오므리라고 했는지는 관절 목표값에 남는다. 여러 시연을 합칠 때는 로봇 구성과 행동·센서 설정이 호환되는지 확인한다. RL이 손을 제어하는 중에 사람이 팔의 움직임만 고치면 원래 policy의 명령과 사람이 수정한 경로를 함께 저장할 수도 있다. [§3.2.2](https://arxiv.org/pdf/2612.25982v1#page=5)

[저자들이 측정한 제어 주기](https://ntumars.github.io/DextraVerse/system/)를 보면 기록 시점도 중요하다. 별도 프로세스가 팔에는 100 Hz, 임피던스 모드로 움직이는 손에는 목표 200 Hz로 관절 명령을 보낸다. 손에 실제로 전달된 명령은 초당 160~181회였고 새 촉각 관측은 손마다 초당 26~30회였다. 접촉 상태를 새로 읽기 전에 여러 명령이 나갈 수 있다. 실물 policy가 과거 관측을 얼마나 길게 보고 몇 번의 명령마다 다시 계획하는지, 파지에 실패하면 어떻게 대응하는지는 논문에 명시되지 않았다.

### 시연으로 학습한 policy는 큐브를 몇 번 옮겼나

연습을 마친 한 사람이 한 시간에 시연을 약 75개 모았다. 큐브를 옮기는 시연 자체는 평균 24.8초였고, 장면을 다시 준비하고 로봇이 자동으로 제자리로 돌아오는 시간까지 합치면 한 주기에 약 47초가 걸렸다. 수집한 264개 중 261개를 학습에 남겼다. Table 5는 장치 조합 네 가지를 저자들이 정성적으로 평가한 순위다. 장갑보다 얼마나 빠른지 알려면 두 장치를 같은 조건에서 시간까지 재며 비교해야 한다. [§4.2.1, pp. 9–10](https://arxiv.org/pdf/2612.25982v1#page=9)

[공개된 큐브 데이터 명세](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_real_robot.md)를 보면 98.9%라는 채택률의 뜻이 더 분명해진다. 261개 중 왼손만 쓴 시연이 140개, 오른손만 쓴 시연이 116개, 양손을 쓴 시연은 3개다. 나머지 2개에서는 큐브를 한 번도 잡지 못했다. 대부분의 시연에서는 한쪽 손의 촉각 채널에 접촉이 없다. 평균 기록률은 약 19.5 Hz이며 시연 3개에는 1~6초씩 기록이 끊긴 구간도 있다. 연속한 두 행 사이에 몇 초가 흘렀는지는 timestamp로 확인할 수 있다.

저자들은 시연 261개의 관측으로부터 관절 명령을 생성하도록 Diffusion Policy를 학습했다. 이때 촉각 입력으로 쓴 것은 힘의 크기와 방향이다. 새 평가에서는 큐브를 왼쪽과 오른쪽에 각각 열 번씩 무작위로 배치했다. 학습한 policy는 스무 번 중 다섯 번 큐브를 바구니에 넣었다. 이 횟수는 바구니 안에 내려놓는 단계까지 포함한다. 나머지 열다섯 번 중 접근, 파지, 운반, 놓기에서 각각 몇 번 실패했는지는 공개하지 않았다. [Fig. 2](https://arxiv.org/pdf/2612.25982v1#page=4) · [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

### 손끝에서 기록한 값 중 무엇이 policy에 들어갈까

실물 큐브 시연의 한 frame에는 머리와 손목의 RGB 영상, 관절각, 손목 자세가 들어 있다. 손 하나마다 24 × 24 변형 지도 다섯 장과 접촉력을 뉴턴 단위로 기록한 5 × 3 배열도 있다. 배열의 각 행은 해당 손끝 센서의 좌표축을 기준으로 쓴다. [시뮬레이션 공개 자료](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_simulation.md)에서는 같은 크기의 배열에 PhysX가 계산한 힘을 월드 좌표계로 저장한다. 공간에서 힘의 방향이 그대로여도 손가락을 돌리면 손끝 기준 성분이 달라질 수 있다. 두 자료에서 힘의 방향을 비교하려면 먼저 좌표계를 맞춰야 한다. [실물 데이터의 좌표계](https://huggingface.co/datasets/ntumars/DextraVerse_OXT/blob/main/README_real_robot.md)

Isaac Lab에서는 실물 로봇의 기하 구조와 운동학을 그대로 모델링했다. 손끝 표면이 얼마나 변형되는지는 접촉면의 기하 정보로 근사한다. 각 시점에 손끝마다 힘의 크기 한 값, 방향 세 성분, 변형 지도의 공간값 576개를 policy에 보낼 수 있다. 손끝 전체에 걸리는 힘이 같아도 어느 부분이 눌렸는지는 다를 수 있다. 변형 지도는 이 차이를 담을 수 있고, policy가 이 정보를 활용할 수 있을지는 지도를 어떻게 처리해 전달하는지에도 달려 있다. [§4.1](https://arxiv.org/pdf/2612.25982v1#page=7)

저자들은 지도가 없는 세 조건에 각각 지도를 더해 여섯 조건을 만들었다. T0은 촉각 없이, T1은 힘의 크기만, T2는 크기와 방향을 함께 쓴다. 여기에 지도를 더하면 차례로 T3, T4, T5가 된다. IL에서는 ResNet으로 지도에서 특징을 추출하고 다른 입력과 이어 붙여 policy에 전달한다. 따라서 T2와 T5를 비교하면 힘 정보가 이미 있을 때 이 경로를 더한 효과를 볼 수 있다. [§4.1.1](https://arxiv.org/pdf/2612.25982v1#page=7)

## 실행 조건과 결과

실물 평가는 저자들이 구성한 큐브 옮기기 과제에서 한 조건의 성능을 보여준다. Vega 로봇에서 SharpaWave 손끝 힘의 크기와 방향을 입력받은 Diffusion Policy의 success rate는 5/20(25%)였다. 이 입력을 추가한 효과를 비교하려면 촉각을 뺀 baseline도 따로 학습한 시뮬레이션 과제를 봐야 한다. [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10) · [§4.1](https://arxiv.org/pdf/2612.25982v1#page=7)

### 망치를 옮길 때와 큐브를 쌓을 때 어떤 입력이 유리했나

시뮬레이션 IL 실험에서 저자들은 손가락은 VR로, 손목은 Vive Tracker로 추적해 과제당 시연을 30개씩 모았다. 현재 [공개 데이터셋](https://ntumars.github.io/DextraVerse/dataset/)에는 시뮬레이션 과제마다 100개가 있지만 Table 2의 실험에 쓴 수는 30개다. 입력 조합마다 flow matching policy를 1,000 epoch 학습했다. 아래 수치는 seed 42, 123, 456에서 측정한 평균 success rate(%)다. IL의 seed별 평가 횟수는 명시하지 않았다. [Table 2](https://arxiv.org/pdf/2612.25982v1#page=6) · [§4.1.1](https://arxiv.org/pdf/2612.25982v1#page=7)

| Isaac Lab 과제 | T0 촉각 없음 | T2 힘의 크기와 방향 | T3 지도 | T5 전부 |
| --- | ---: | ---: | ---: | ---: |
| 망치를 바구니에 넣기 | 36.7 | 42.2 | **52.2** | 17.8 |
| 나무틀을 다른 손으로 넘기기 | 16.7 | **18.9** | 7.8 | 10.0 |
| 파란 큐브 위에 빨간 큐브 쌓기 | 1.1 | 2.2 | 0.0 | **11.1** |

망치를 옮길 때는 지도만 넣어도 T0보다 15.5%p 높다. 힘의 크기와 방향을 이미 쓰는 T2에 같은 종류의 지도를 추가하면 오히려 24.4%p 떨어진다. 큐브를 쌓을 때는 T2에 지도를 추가한 효과가 +8.9%p다. 저자들은 지도 encoder와 다른 신호를 결합하는 방법을 더 연구할 필요가 있다고 본다. T2가 일관되게 앞선다는 해석에도 주의가 필요하다. 망치 과제에서 T2의 평균은 T0보다 5.5%p 높지만 표준편차는 T2가 18.4%p, T0이 3.3%p다. [Table 2](https://arxiv.org/pdf/2612.25982v1#page=6) · [저자의 결과표](https://ntumars.github.io/DextraVerse/policy/)

학습 알고리즘을 바꾼 별도 실험에서 망치 옮기기는 Diffusion Policy가 67.8%, ACT가 42.2%였다. 큐브 쌓기에서는 ACT가 4.4%로 가장 높았고 Diffusion Policy는 2.2%였다. 이 비교는 같은 flow matching policy에 촉각 채널을 추가하는 실험과 다른 질문에 답한다. [Table 7](https://arxiv.org/pdf/2612.25982v1#page=11)

### 큐브를 쥐고 있다는 판정은 몇 번 받나

이 과제들은 보상을 높이는 방향으로 policy를 조금씩 갱신하는 PPO(proximal policy optimization)나 그 변형인 asymmetric PPO로 학습한다. 같은 과제 안에서 환경 설정, 보상, 학습 난도를 조절하는 curriculum을 고정했다. 입력 차원과 encoder 용량은 달라질 수 있다. 단일 단계 과제는 각각 3억 step을 학습했다. 평가에서는 환경 256개를 600 step씩 실행했다. 학습 보상이 가장 높았을 때와 학습을 마쳤을 때의 checkpoint를 따로 평가해 실행별로 과제 점수가 더 높은 쪽을 택했다. 아래는 세 seed의 평균이다. [§4.1.2](https://arxiv.org/pdf/2612.25982v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.25982v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.25982v1#page=8)

| Isaac Lab 과제 | 집계 단위와 판정 기준 | T0 | T2 | T5 |
| --- | --- | ---: | ---: | ---: |
| PPO 큐브 파지 | 전체 환경의 step 중 목표 높이 90% 이상이면서 속도 상한 미만 | 71.7% | **92.9%** | 91.1% |
| PPO 손안 회전 | 물체를 떨어뜨리지 않고 순회전량 10 rad에 도달한 episode 비율 | 89.5% | 93.6% | **93.8%** |
| Asymmetric PPO 막대 들기 | 전체 환경의 step 중 양손 들기 조건을 만족한 비율 | 40.5% | 68.4% | **77.7%** |

큐브를 일찍 들어 올리고 가만히 유지하면 한 번 쥔 것만으로도 여러 step이 집계된다. 그래서 큐브 파지 92.9%로는 실물에서 큐브를 바구니에 넣을 확률을 알 수 없다. 양손으로 막대를 드는 과제에서는 T5의 관측 범위가 72.8~80.8%로 가장 좁았다. 저자들이 RTX 5090에서 측정한 단일 단계 과제의 최대 메모리 사용량은 지도를 쓰면 T0보다 13~33% 늘었다. 힘 정보만 쓸 때 변동 폭은 최대 약 1%였다. [§4.1.2](https://arxiv.org/pdf/2612.25982v1#page=8)

### 도구 사용에서는 마지막 checkpoint를 배포해도 될까

{% assign curves = page.figures[2] %}
{% include paper-figure.html figure=curves lang="ko" %}

시뮬레이션에서 도구 사용은 환경 6,144개를 병렬로 돌려 asymmetric PPO로 50억 step 학습했다. 먼저 물체를 들어야 한다. 그다음 여러 목표에 차례로 도달해야 한다. 두 번째 점수는 연속해서 달성한 목표 수이므로 1보다 클 수 있다. 이번에는 두 checkpoint의 결과를 따로 공개했다. Table 4는 평가 seed에 걸친 평균을 제시하고 Figure 4의 학습 곡선은 별도로 세 번의 학습이 얼마나 안정적이었는지 보여준다. [Fig. 4와 Table 3](https://arxiv.org/pdf/2612.25982v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.25982v1#page=9)

| 손끝 입력 | 들기 성공률, 최고 보상 시점 → 마지막 | 연속 목표 달성 수, 최고 보상 시점 → 마지막 |
| --- | ---: | ---: |
| T0 촉각 없음 | 70% → 69% | 0.50 → 0.61 |
| T1 힘의 크기 | 67% → 54% | 0.60 → 0.41 |
| T2 힘의 크기와 방향 | 73% → **71%** | 0.22 → 0.29 |
| T3 지도 | 71% → 69% | 1.09 → **0.94** |
| T4 지도와 힘의 크기 | 72% → 66% | 0.95 → 0.46 |
| T5 전부 | **77%** → 55% | **2.50** → 0.48 |

학습 보상이 가장 높았던 checkpoint에서 연속으로 달성한 목표는 평균 T5가 2.50개, T0이 0.50개였다. 학습이 끝났을 때는 T5가 T0보다 0.13개 뒤졌고 T3가 0.94개로 가장 앞섰다. T2는 여섯 조건 중 마지막 들기 성공률이 가장 높으면서 연속 목표 달성 수는 가장 낮았다. 도구를 탁자에서 잘 들어 올리는 기준으로 policy를 고르면 이후 단계에서 어려움을 겪을 수 있다.

저자들은 마지막 2억 step 동안 평활화한 누적 보상의 평균이 최고치의 35%에도 못 미치면 학습이 무너졌다고 판정했다. T5를 세 번 학습한 결과 두 번이 여기에 해당했다. 두 경우 모두 최고치의 절반 아래로 떨어진 뒤 그 수준을 회복하지 못했으며, 하락 시점은 각각 약 35.8억 step과 39.5억 step이었다. T3는 세 번 모두 최고치의 89~91%를 유지했다. 이 곡선은 어느 시점에 평가하느냐가 중요한 이유를 보여준다. 학습을 불안정하게 만든 원인은 이 비교만으로 분리할 수 없다. [판정 기준](https://arxiv.org/pdf/2612.25982v1#page=7) · [학습 곡선 분석](https://arxiv.org/pdf/2612.25982v1#page=8)

### 촉각을 보상 설계에 쓰면 무엇이 달라질까

{% assign reward = page.figures[3] %}
{% include paper-figure.html figure=reward lang="ko" %}

별도 PPO 실험에서는 접촉 관련 보상이 이미 있는 조건에 엄지와 나머지 네 손가락이 동시에 닿을 때 주는 보상을 추가했다. 두 policy 모두 seed 42로 6억 4천만 step을 학습했다. 마지막 checkpoint에서 큐브를 10 step 이상 쥐고 있으면 성공으로 셌다. 기존 조건은 256회 중 204회, 보상을 추가한 조건은 256회 중 216회 성공해 4.7%p 올랐다. [§4.2.2와 Table 6](https://arxiv.org/pdf/2612.25982v1#page=10)

이번에는 성공한 episode만 분모로 삼는다. 엄지를 뺀 네 손가락이 각각 한 번이라도 0.05 N을 넘었는지 세면 75/204에서 204/216으로 높아진다. 한 손가락이 이미 떨어진 뒤 다른 손가락이 기준을 넘어도 된다. 94.4%는 네 손가락이 모두 한 번씩이라도 참여한 비율이다. 다섯 손가락이 동시에 닿도록 유도한 것은 학습 때의 보상이다.

### 코딩 에이전트가 관련 구현을 찾는 데도 도움이 될까

저자들은 패키지별 구현과 테스트 위치를 알려주는 문서인 Repository Retrieval Maps도 제공했다. 코딩 모델 7개가 읽기 전용 저장소 탐색 과제 8개를 조건별로 세 번씩 풀었다. 코드와 프롬프트가 같을 때 문서를 제공하자 정답은 146/168에서 161/168로 늘었고, 탐색 호출 수는 모델별 감소율을 평균해 51.3% 줄었다. 이 점수는 코드 위치를 찾고 모듈 간 의존성을 추적하는 능력을 평가한 결과다. [§4.4](https://arxiv.org/pdf/2612.25982v1#page=11) · [Table 8](https://arxiv.org/pdf/2612.25982v1#page=12)

## 추가 분석

필자라면 손목과 손가락을 분리해 제어하는 구성을 활용해 시연을 한 번 모은 후, 단계마다 어떤 접촉 신호가 도움이 되는지 살펴보겠다. [UViP의 센서 마스킹 실험](/paper/p/2612.23979/)처럼 고정한 teacher가 같은 시연 동작을 예측할 때 촉각을 가리기 전후의 오차를 비교하면 한 궤적 안에서도 촉각이 유용한 시점을 찾을 수 있다. [UViP Fig. 2](https://arxiv.org/pdf/2612.23979v1#page=2)

**한계(필자의 판단).** 실물에서 다섯 번 성공한 결과는 시연 수집부터 배포까지 연결할 수 있음을 보여주지만, 같은 조건에서 비교할 기준이 없어 손끝 힘이 얼마나 기여했는지는 알 수 없다. [§4.2.1](https://arxiv.org/pdf/2612.25982v1#page=10)

**확인 제안.** 같은 시연으로 힘 입력 유무만 바꿔 Diffusion Policy 두 개를 학습하고, checkpoint 선택 기준을 미리 정한 뒤 좌우에서 같은 큐브 배치를 짝지어 파지·운반·놓기의 성공을 따로 집계한다.

### 관련 논문

- [FTP-1이 서로 다른 촉각 센서를 공통 손 영역에 대응시키는 원리](/paper/p/2606.13102/)
- [T-Rex가 손끝 피드백으로 실행 중인 동작을 수정하는 방법](/paper/p/2606.17055/)
