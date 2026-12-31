---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoGeTA: A Hierarchical Real-to-Sim-to-Real Agentic AI Framework for General-Purpose Robotic Tasks"
description: "RoGeTA handed room navigation to a map-based controller. Three policies went from 0/10 to 10/10 in a simulated banana pickup. What changed at the washer?"
paper_id: "arxiv:2612.47917"
permalink: /paper/p/2612.47917/
comment_id: "paper-2612.47917"
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Dooyeol Koh", "Yeong Sang Park", "Jieyeon Woo", "Yerin Kim", "Sungho Jung", "Chang-Hyun Kim", "Byungtae Ahn", "Jae-Won Im", "Jeong-Jung Kim"]
affiliations: ["Department of AI Machinery, Research Institute of AI Robotics, Korea Institute of Machinery and Materials (KIMM)"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.47917v1
aliases: ["RoGeTA", "Robot General Task AI"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.47917v1
summary: "Three policies each picked up a banana in 10 of 10 simulated trials when RoGeTA handled the trip to the washer and left the final base adjustment and grasp to the policy. Each failed all ten trials when it also had to drive across the room."
summary_ko: "RoGeTA가 지도에 따라 세탁기까지 이동하고 각 policy가 마지막 베이스 정렬과 파지를 맡자 세 모델 모두 시뮬레이션에서 세탁기 위 바나나를 열 번 중 열 번 집었다. 방을 가로지르는 이동까지 같은 policy에 맡긴 조건에서는 세 모델 모두 열 번씩 실패했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.system, artifact.taxonomy, goal.success-improvement, goal.sample-efficiency]
featured_tags: [task.mobile-manipulation, system.hierarchical-policy, agent.skill-library, transfer.real-to-sim, armcount.bimanual]
conditions:
  - label: "Physical Living Lab · table clearing, sorting recyclables and fetch-and-deliver · aggregate success above 90%"
    source: "§§III-E and IV-A, IV-C, Figs. 8–10, 12–13, Table II, Algorithm 1 and Listing 1, PDF pp. 6–10, 12"
    tags: [methodrole.proposed-method, system.rua, system.hierarchical-policy, system.task-and-motion-planning, family.llm, family.vlm, modelname.qwen, role.planner, role.executor, role.verifier, agent.tool-use, agent.skill-library, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, evalenv.real-robot, embodiment.mobile-manipulator, armmodel.xarm-7, armcount.bimanual, eef.parallel-gripper, modality.language, cameraview.multi-view, action.discrete-skill, execution.closed-loop, task.mobile-manipulation, task.pick-and-place, task.grasping, scenario.multi-stage, scenario.long-horizon, object.clutter, object.occlusion, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, use.verifier-input, stage.inference-only]
      - [granularity.end-effector, origin.measured, use.verifier-input, stage.inference-only]
  - label: "Living Lab · open-vocabulary detection of moved items, unseen instances and substituted categories"
    source: "§§III-E, IV-C and V-B, PDF pp. 6, 9–10"
    tags: [methodrole.proposed-method, evalenv.real-robot, topic.3d-perception, family.vlm, role.state-estimator, exposure.zero-shot, unseen.unseen-object, unseen.unseen-pose, cameraview.multi-view]
    sensors:
      - [modality.rgb-d, origin.measured, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, stage.inference-only]
  - label: "Task Extraction · 19-DoF upper body · VR teleoperation for ten tabletop skills"
    source: "§III-B, Figs. 3a and 4, PDF p. 4"
    tags: [embodiment.humanoid, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, task.handover, task.wiping, task.pouring, task.pick-and-place, collectionmethod.teleoperation, datasource.robot-demonstrations, datasource.real-world-data, dataunit.trajectory, alignment.time-synchronized, cameraview.multi-view]
    sensors:
      - [cameraview.head-camera, origin.measured, stage.data-collection]
      - [origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
      - [granularity.end-effector, origin.measured, stage.data-collection]
  - label: "Task Extraction · handheld stereo grippers · bedding, double doors and appliances"
    source: "§III-B and Fig. 3b, PDF p. 4"
    tags: [eef.parallel-gripper, collectionmethod.instrumented-rig, datasource.real-world-data, datasource.human-demonstrations, object.deformable-object, object.articulated-object, cameraview.multi-view]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [origin.measured, stage.data-collection]
  - label: "Scene Virtualization · articulated Living Lab twin and 83 assets from two additional sites"
    source: "§III-C, Figs. 5–7, PDF pp. 4–6"
    tags: [transfer.real-to-sim, object.articulated-object, dataunit.scene, datasource.simulation-data, collectionmethod.synthetic-generation, cameraview.multi-view]
    sensors:
      - [modality.point-cloud, stage.data-collection]
      - [cameraview.head-camera, origin.simulated, stage.data-collection]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
  - label: "Skill training design · demonstration amplification, imitation and sim-and-real co-training"
    source: "§III-D, Eqs. 2 and 4, PDF pp. 5–6. Stage ablations remain future work in §V-C, p. 10."
    tags: [methodrole.proposed-method, learning.imitation-learning, learning.supervised-learning, transfer.sim-to-real, trainstage.co-training, datasource.simulation-data, datasource.real-world-data, datasource.synthetic-data, collectionmethod.synthetic-generation, annotation.action-label, dataunit.trajectory]
  - label: "Living Lab twin · banana pickup · π0.5 · end-to-end"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    tags: [methodrole.baseline, system.end-to-end-policy, family.vla, modelname.pi0-5, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · banana pickup · π0.5 · RoGeTA navigation plus learned alignment and grasp"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vla, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · banana pickup · GR00T N1.7 · end-to-end"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    tags: [methodrole.baseline, system.end-to-end-policy, family.vla, modelname.gr00t-n1-7, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · banana pickup · GR00T N1.7 · RoGeTA navigation plus learned alignment and grasp"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.vla, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · banana pickup · DiT with DINOv3 and CLIP · end-to-end"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    tags: [methodrole.baseline, system.end-to-end-policy, backbone.dit, mechanism.diffusion, family.vision-encoder, modelname.dinov3, adapt.frozen-backbone, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · banana pickup · DiT with DINOv3 and CLIP · RoGeTA navigation plus learned alignment and grasp"
    source: "§IV-B, Fig. 11 and Table III, PDF pp. 8–9"
    tags: [methodrole.proposed-method, system.hierarchical-policy, backbone.dit, mechanism.diffusion, family.vision-encoder, modelname.dinov3, adapt.frozen-backbone, evalenv.simulation, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.action-chunking, execution.receding-horizon, execution.closed-loop, datasource.simulation-data, traincoverage.multi-task-training, dataunit.episode, split.episode-split, ablation.data-matched, protocol.closed-loop-rollout, evalcoverage.single-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Living Lab twin · frozen DINOv3 image features for the hierarchical DiT policy"
    source: "§IV-B, PDF pp. 8–9"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, evalenv.simulation, task.mobile-manipulation, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.47917/images/fig8-execution.png
    alt:
      en: "The RoGeTA planner sends a candidate plan to a physical harness, a dispatcher and a skill library. A monitor returns the state of the scene."
      ko: "RoGeTA의 planner에서 physical harness와 skill library로 계획이 전달되고 monitor가 장면과 진행 상태를 다시 보내는 구조"
    caption:
      en: "Follow the two blue arrows between planning and execution. A plan goes right for a feasibility check. Observations return to the planner if a step needs reconsideration."
      ko: "가운데 파란 화살표 두 개를 보자. 오른쪽으로 보낸 계획은 실행 가능성 검사를 거치고, 단계를 다시 판단할 때는 왼쪽으로 돌아온 관측을 쓴다."
    locator: "Fig. 8"
    source: https://arxiv.org/pdf/2612.47917v1#page=7
  - image: /paper/p/2612.47917/images/fig13-skill-plans.png
    alt:
      en: "Two rows of skill calls show a can and bottle going to separate bins and a banana traveling from the washer to the user."
      ko: "캔과 병을 다른 통에 넣는 계획과 세탁기 위 바나나를 가져오는 계획을 skill 호출 순서로 그린 두 행"
    caption:
      en: "Read the second row from left to right. The first move targets the washer. Only after detection does the arm approach the banana. The dashed lines point to checks that can trigger recovery."
      ko: "둘째 줄 첫 이동의 목적지는 세탁기다. 바나나를 인식한 뒤에야 팔이 바나나로 접근한다. 아래 점선은 실패하면 recovery를 부를 수 있는 검사로 이어진다."
    locator: "Fig. 13"
    source: https://arxiv.org/pdf/2612.47917v1#page=10
  - image: /paper/p/2612.47917/images/fig11-banana.png
    alt:
      en: "End-to-end failures appear above a sequence showing navigation and local alignment followed by the right wrist view for each of three successful policies."
      ko: "위에는 end-to-end 실행의 실패 장면, 아래에는 이동과 근거리 정렬에 이어 세 policy가 파지에 성공한 오른쪽 손목 영상"
    caption:
      en: "Compare the upper middle wrist view with panel 3b. Both show a banana. Only the lower image shows GR00T N1.7 closing around it after the navigation handoff."
      ko: "위쪽 가운데 손목 영상과 아래 3b를 비교하면 양쪽 모두 바나나가 보인다. 이동을 분리한 아래쪽에서 GR00T N1.7이 바나나를 잡았다."
    locator: "Fig. 11"
    source: https://arxiv.org/pdf/2612.47917v1#page=9
  - image: /paper/p/2612.47917/images/fig12-living-lab.png
    alt:
      en: "Six photographs show the mobile robot picking up a can, sorting it and returning from the washer with a banana."
      ko: "이동 로봇이 캔을 집어 분리수거한 뒤 세탁기에서 바나나를 들고 돌아오는 실물 사진 여섯 장"
    caption:
      en: "Panel e corresponds to the pickup tested in simulation. Panel f shows the extra trip back with the banana still in the gripper."
      ko: "시뮬레이션에서 채점한 파지는 e에 해당한다. 실물에서는 f처럼 바나나를 그리퍼에 쥔 채 돌아오는 과정이 더 필요하다."
    locator: "Fig. 12"
    source: https://arxiv.org/pdf/2612.47917v1#page=10
---

## At a Glance

- **Problem.** A robot can cross a room, see a banana in its wrist camera and still fail to pick it up. Training one policy to drive and grasp makes it hard to tell where control broke down.
- **Contribution.** RoGeTA uses a map to get close to the washer. A learned policy can still move the base as it lines up the gripper with the fruit.
- **Novelty.** A planner combines conventional and learned skills. A separate program checks whether the robot can execute the plan, then monitors contact, expected state changes and visual progress.
- **Evidence.** In the Living Lab simulation, each of three policies went from 0/10 to 10/10 pickups when conventional navigation took over the trip across the room.
- **Limitation.** The physical robot relied on a map prepared in advance. The authors report over 90% success across several tasks without giving trial counts or a physical comparison against end-to-end control.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### The map gets the robot to the washer

The robot has just put an aluminum can in the recycling bin. Its next job is to bring someone the yellow banana on the washing machine. Suppose the banana has shifted toward the far edge of the appliance. Which part of the plan should change? The destination for the trip across the room stays the same. The arm needs a fresh target. That distinction explains the order of the calls in the second row of Figure 13. [§IV-C, p. 9](https://arxiv.org/pdf/2612.47917v1#page=9) · [Figs. 12–13, p. 10](https://arxiv.org/pdf/2612.47917v1#page=10)

RoGeTA maintains a semantic map, a record of where named fixtures such as the table, bins and washer stand. A second record says what each hand holds. In the illustrative sorting plan, the left hand picks up a can and the right a bottle. Each hand has to release its item into the appropriate bin before it can pick up another. The photos of the physical run show the can sequence. The two-item plan illustrates why a single flag saying the robot is holding something would leave the planner short of information. [Figs. 12–13](https://arxiv.org/pdf/2612.47917v1#page=10) · [Appendix A, Listing 1](https://arxiv.org/pdf/2612.47917v1#page=12)

The central manager gives a language or vision-language model the instruction, available skills, map, current hand assignments and stored preferences. The model proposes calls to those skills. A separate program called the physical harness checks the proposal against the robot's state, reach and gripper opening. It can insert a missing trip to a fixture, select a free arm or adjust clearance. If a required skill is missing or the object is too wide, the robot can return `CANNOT_EXECUTE` with a reason before moving. [§III-A](https://arxiv.org/pdf/2612.47917v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.47917v1#page=6) · [Fig. 9 and Algorithm 1](https://arxiv.org/pdf/2612.47917v1#page=8)

{% assign plan = page.figures[1] %}
{% include paper-figure.html figure=plan lang="en" %}

### The wrist still needs a target

In the fetch plan, `move_base(washing_machine)` brings the cameras close enough to inspect the top surface. The map locates the washer, and the robot uses a fresh color image and aligned depth to locate the banana in three dimensions. The vision-language model recognizes the target in the color image. The corresponding depth supplies the missing distance. That is the job of `detect(banana)`. A person could move the banana while leaving the map perfectly accurate. [§III-E, p. 6](https://arxiv.org/pdf/2612.47917v1#page=6) · [Fig. 13](https://arxiv.org/pdf/2612.47917v1#page=10)

The detected pose gives `move(banana, approach)` a reference for positioning the gripper with clearance. The arm has to reach that approach pose. In [MobileRUA's toolbox episode, the first chosen point was 0.715 m from the shoulder against a 0.700 m limit](/paper/p/2612.14377/). That agent changed posture and selected a new point. RoGeTA specifies a reach check and gives the harness authority to modify the plan. It leaves the numerical reach margin for the washer unspecified. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7)

The next call is `pick(banana)`. A close look at the skill definitions explains the verb. The library also contains `grasp`, which closes the jaws and leaves the object in place, useful for a handle that the arm will pull. To start a pick, the robot needs an empty gripper and a detected object. It must then close the jaws and lift the object. Once the pick succeeds, `move_init()` brings the arms back to their home configuration and `move_base(user)` carries the banana back. Figure 13 ends there. The paper gives no separate test of release into a human hand. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7) · [Fig. 13](https://arxiv.org/pdf/2612.47917v1#page=10)

### What happens if the fruit slips?

Imagine the gripper closes and the banana stays on the washer as the arm rises. A command to close has gone through, yet the expected result of the pick is missing. After each dispatched step, a monitor considers gripper contact feedback, the state the skill was supposed to produce and a visual assessment of progress. The paper reports slips and partial occlusions on hardware. This example applies its recovery rule to the banana, without assuming a slip occurred in the photographed run. [§III-E](https://arxiv.org/pdf/2612.47917v1#page=6) · [§IV-C](https://arxiv.org/pdf/2612.47917v1#page=9)

When the monitor flags failure, the robot can locate the object again, release or regrasp it and retry the current step. Each step starts with a fresh counter. If failures persist past the retry limit, the planner receives the failure along with the command, map and memory. The replacement plan goes back through the same feasibility check before the robot moves again. Algorithm 1 specifies this order but leaves the retry limit and the rule for resolving disagreement among the three signals unspecified. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7) · [Algorithm 1, lines 5–14](https://arxiv.org/pdf/2612.47917v1#page=8)

### How a learned skill enters the library

The team built an 88 m² Living Lab with a kitchen, living room and bedroom, then recreated the rooms and appliances in simulation. Door hinges and drawer slides have joint limits and damping. The team can vary lighting, surface textures, object poses, mass and friction. A task proposed from the simulated scene can be checked for a traversable route, arm reach, collision clearance and a feasible grasp before training. The 20 activities drawn from BEHAVIOR guide what to collect. The banana study below tests one task in this particular home. [§III-B](https://arxiv.org/pdf/2612.47917v1#page=3) · [§III-C and Figs. 5–6](https://arxiv.org/pdf/2612.47917v1#page=5)

For a local skill, the authors describe cutting simulated demonstrations into motion segments relative to each object. They replay the segments at new poses and keep successful trajectories. In imitation learning, each observation and goal comes with an action from the demonstration. Training reduces the discrepancy between the predicted action and that example. The resulting policy can produce a short sequence of actions in one call. After validation it joins the library with conditions for starting and a description of what should change. The planner can then reuse that skill in a longer sequence. [§III-D, Eq. 2](https://arxiv.org/pdf/2612.47917v1#page=5) · [Table II](https://arxiv.org/pdf/2612.47917v1#page=7)

Equation 4 weights the imitation loss on simulated demonstrations by α and the loss on real demonstrations by 1 − α. The framework also allows reinforcement learning with access to simulator information such as exact contacts. The authors leave controlled comparisons of those stages for future work. [Eqs. 3–4](https://arxiv.org/pdf/2612.47917v1#page=6)

The real collection devices include a 19-degree-of-freedom upper body operated in VR and handheld stereo grippers. Transferring the former's joint motions to the mobile robot requires adapting them to a different arm geometry. [Fig. 3](https://arxiv.org/pdf/2612.47917v1#page=4) · [§V-B–C](https://arxiv.org/pdf/2612.47917v1#page=10)

## Operating Conditions

### Three zeros hide two kinds of failure

In the digital twin, the robot starts in the living area and must reach the washing machine and pick up the banana on top. The authors collected 138 training episodes across tasks, including 66 for this pickup, and set aside 35 validation episodes. They evaluated each backbone ten times per control regime. The demonstration set and the interface stayed the same. In the end-to-end condition, one learned policy drove across the room and attempted the grasp. In RoGeTA, a conventional navigation controller drove to the vicinity of the washer. The learned policy took over there to align the base and grasp the banana. [§IV-B, pp. 8–9](https://arxiv.org/pdf/2612.47917v1#page=8)

Each policy receives three 120 × 212 RGB images from the base and two wrists, the task instruction, base pose, arm poses and joint angles, and gripper state. It predicts 40 steps of planar base velocities and yaw rate, arm poses and gripper commands. The robot executes ten steps, reads the scene and its own state again, and predicts another 40. This leaves the learned policy free to reposition the base during the final approach even when conventional navigation handled the long drive. The simulation input list specifies RGB. Depth enters the physical detection routine described above. [§IV-B](https://arxiv.org/pdf/2612.47917v1#page=8)

| Living Lab simulation · banana pickup | End-to-end success | RoGeTA success | Mean steps with RoGeTA |
| --- | ---: | ---: | ---: |
| π0.5 | 0/10 | 10/10 | 289 |
| GR00T N1.7 | 0/10 | 10/10 | 237 |
| DiT with DINOv3 and CLIP | 0/10 | 10/10 | 206 |

Each row gains 100 percentage points on these trials. In the top row of Figure 11, π0.5 stalls short of the washer and the compact Diffusion Transformer (DiT) stalls near the start. The authors attribute both failures to accumulating navigation error. GR00T N1.7 reached the washer and saw the banana in its wrist camera, but the open gripper hovered above it. The authors suspect a conflict between the coarse motions of driving and the fine corrections needed at the wrist. The images document the stall. Testing that explanation would require varying the two demands separately. [Fig. 11 and Table III](https://arxiv.org/pdf/2612.47917v1#page=9)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="en" %}

This distinction matters when comparing mobile manipulation benchmarks. In [Continual RUA, the simulator supplies an idealized pick or place within 1.5 m](/paper/p/2612.31068/). That setting helps measure how efficiently a robot can find objects across a series of requests. Here the controller can get the robot close enough for a clear wrist view and still lose the entire trial at the grasp. The paper gives no separate count of successful arrivals for each policy. [§IV-B](https://arxiv.org/pdf/2612.47917v1#page=9)

With conventional navigation in both conditions, DiT needed an average of 206 steps and GR00T N1.7 needed 237. DiT uses frozen DINOv3 visual features and CLIP language embeddings. It took 31 fewer steps on average than GR00T N1.7 and 83 fewer than π0.5, reductions of 13.1% and 28.7% respectively. The table supplies no completion times in seconds and no successful end-to-end runs to time. Its step counts can distinguish trajectories even when all three hierarchical policies have the same success rate. [Table III](https://arxiv.org/pdf/2612.47917v1#page=9)

### On hardware the robot has to come back

The physical platform carries two seven-joint UFACTORY xArm 7 arms with parallel-jaw grippers on an omnidirectional base. Intel RealSense D435 cameras supply color and depth from base and wrist viewpoints. The authors run local models from families including Gemma and Qwen on an RTX 5080 Mobile GPU for planning, recognition and progress checks. In Figure 12 the robot has already sorted the can when it sets off for the washer. It must keep the banana in its grip on the return trip. [§IV-A](https://arxiv.org/pdf/2612.47917v1#page=7) · [Fig. 10](https://arxiv.org/pdf/2612.47917v1#page=8) · [Fig. 12](https://arxiv.org/pdf/2612.47917v1#page=10)

{% assign lab = page.figures[3] %}
{% include paper-figure.html figure=lab lang="en" %}

The authors report over 90% success across table clearing, recycling and fetch-and-deliver in their own Living Lab. The physical result pools tasks, with no breakdown by task, number of trials, first-attempt successes or recoveries. A successful delivery could include a corrected grasp. The report therefore leaves open both the chance of a clean first pick and how many deliveries the navigation handoff added on hardware. [§IV-C](https://arxiv.org/pdf/2612.47917v1#page=9)

## Further Analysis

For a mobile robot I would record the base pose and wrist view at the instant navigation hands control to the learned skill. Those observations could help distinguish failures to bring the target within reach from failures to close the fingers once it is there. [Fig. 11](https://arxiv.org/pdf/2612.47917v1#page=9)

**Limitation (authors).** A major furniture move can invalidate the map even when the robot can still recognize individual objects from nearby. [§V-B](https://arxiv.org/pdf/2612.47917v1#page=10)

**Proposed check.** Replay the same set of arrival poses in the twin with the same grasp policy, allow local base adjustments in one condition and lock the base in the other, then compare first-attempt lifts at each starting offset.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 방을 가로질러 손목 영상에 바나나가 보이는 곳까지 가도 그리퍼를 닫지 못하면 파지에 실패한다. 이동부터 파지까지 한 policy에 맡기면 어느 단계부터 고쳐야 할지 판단하기 어렵다.
- **기여.** RoGeTA는 지도를 따라 세탁기 근처까지 이동한다. 바나나에 그리퍼를 맞출 때는 학습한 policy가 베이스까지 조금씩 움직일 수 있다.
- **Novelty.** Planner가 기존 로봇 제어 기술과 학습한 skill을 조합하면 별도 프로그램이 실행 가능성을 검사한다. 동작 후에는 그리퍼 접촉, 기대한 상태 변화, 영상에 보이는 진행 상황을 함께 확인한다.
- **검증.** Living Lab 시뮬레이션에서 방을 가로지르는 구간을 기존 navigation에 맡기자 세 policy의 바나나 파지 성공 횟수가 각각 0/10에서 10/10으로 늘었다.
- **한계.** 실물 로봇은 미리 만든 지도를 썼다. 저자는 여러 과제에서 성공률 90% 초과를 보고했으나 시행 횟수와 실물 end-to-end 대조 결과는 제시하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 지도를 따라 세탁기로 간다

로봇이 방금 알루미늄 캔을 분리수거함에 넣었다. 다음 할 일은 세탁기 위에 놓인 노란 바나나를 사용자에게 가져다주는 것이다. 그사이 누가 바나나를 세탁기 뒤쪽 가장자리로 밀어 두었다고 해보자. 계획의 어느 부분을 바꿔야 할까? 방을 가로질러 찾아갈 곳은 그대로다. 팔을 어디로 뻗을지는 새로 정해야 한다. Figure 13의 둘째 줄에서 로봇이 먼저 세탁기로 이동한 뒤 바나나의 위치를 찾는 이유다. [§IV-C, 9쪽](https://arxiv.org/pdf/2612.47917v1#page=9) · [Figs. 12–13, 10쪽](https://arxiv.org/pdf/2612.47917v1#page=10)

RoGeTA의 semantic map은 테이블, 분리수거함, 세탁기처럼 이름이 붙은 설비가 어디에 있는지 기록한 지도다. 양손이 각각 무엇을 들고 있는지는 별도로 기록한다. 예를 들어 분리수거 계획에서는 왼손으로 캔을, 오른손으로 병을 집는다. 같은 손으로 다른 물건을 집으려면 먼저 들고 있던 물건을 알맞은 통에 놓아야 한다. 실물 사진에서 따라갈 수 있는 것은 캔을 분리수거하는 과정이다. 캔과 병을 함께 다루는 예시 계획을 보면, 로봇이 물건을 들고 있는지만 기록할 경우 어느 손에 어떤 일을 시킬 수 있는지 알기 어렵다. [Figs. 12–13](https://arxiv.org/pdf/2612.47917v1#page=10) · [부록 A, Listing 1](https://arxiv.org/pdf/2612.47917v1#page=12)

중앙 관리자는 사용자의 지시와 호출 가능한 skill 목록, 지도, 현재 양손에 든 물건, 저장해 둔 선호 정보를 언어 모델 또는 시각·언어 모델(VLM)에 전달한다. 모델은 목록에서 어떤 skill을 어떤 순서로 호출할지 제안한다. 저자가 physical harness라고 부르는 프로그램은 현재 로봇의 자세, 팔이 닿는 범위, 그리퍼가 벌어지는 폭을 기준으로 계획을 검사한다. 빠뜨린 이동 단계를 넣거나 빈손을 배정하고 팔이 지나갈 여유 공간도 조정한다. 필요한 skill이 없거나 물체가 너무 넓으면 움직이기 전에 이유와 함께 `CANNOT_EXECUTE`를 반환할 수 있다. [§III-A](https://arxiv.org/pdf/2612.47917v1#page=3) · [§III-E](https://arxiv.org/pdf/2612.47917v1#page=6) · [Fig. 9와 Algorithm 1](https://arxiv.org/pdf/2612.47917v1#page=8)

{% assign plan = page.figures[1] %}
{% include paper-figure.html figure=plan lang="ko" %}

### 바나나까지의 거리는 현장에서 구한다

바나나를 가져오는 계획의 첫 번째 호출은 `move_base(washing_machine)`이다. 세탁기 윗면을 카메라로 살필 수 있을 만큼 가까이 이동한다. 지도에서 세탁기 위치를 찾았다면 이제 새로 찍은 컬러 영상과 그 영상에 정렬한 depth로 바나나의 3차원 위치를 구한다. VLM이 컬러 영상에서 목표물을 알아보고 해당 영역의 depth가 카메라로부터의 거리를 알려 준다. 이 과정이 `detect(banana)`다. 누군가 바나나만 옮겨도 세탁기 위치를 기록한 지도는 여전히 정확할 수 있다. [§III-E, 6쪽](https://arxiv.org/pdf/2612.47917v1#page=6) · [Fig. 13](https://arxiv.org/pdf/2612.47917v1#page=10)

이렇게 얻은 바나나의 위치와 자세를 기준으로 `move(banana, approach)`가 그리퍼를 여유 공간이 있는 접근 위치로 옮긴다. 그 자세까지 팔이 닿아야 한다. [MobileRUA에서 처음 선택한 공구함 손잡이 근처의 점은 어깨에서 0.715 m 떨어져 허용 거리 0.700 m를 넘었다](/paper/p/2612.14377/). 그 에이전트는 자세를 바꾸고 새 점을 골랐다. RoGeTA에서도 목표에 팔이 닿는지 검사하고 harness가 계획을 고칠 수 있다. 세탁기 앞에서 구체적으로 얼마만큼의 여유를 뒀는지는 원문에 없다. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7)

다음은 `pick(banana)`다. Skill 목록에는 물건을 쥐는 동작이 둘 있다. `grasp`는 그리퍼를 닫고 물체를 그 자리에 둔다. 서랍 손잡이를 쥐고 나서 당길 때 쓰기 좋다. `pick`은 빈 그리퍼와 미리 인식한 대상이 필요하고, 물체를 쥔 다음 들어 올리기까지 한다. 바나나를 집는 데 성공하면 `move_init()`으로 팔을 기본 자세에 돌려놓고 `move_base(user)`로 바나나를 사용자에게 가져간다. Figure 13의 계획은 여기서 끝난다. 사람이 손으로 넘겨받을 때 로봇이 적절히 놓았는지를 따로 채점한 결과는 없다. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7) · [Fig. 13](https://arxiv.org/pdf/2612.47917v1#page=10)

### 바나나가 미끄러지면 어느 단계로 돌아갈까

그리퍼를 닫고 팔을 올렸는데 바나나가 세탁기 위에 그대로 남았다고 해보자. 닫으라는 명령은 실행했어도 pick이 만들어야 할 결과가 빠졌다. RoGeTA의 monitor는 각 단계를 실행한 뒤 그리퍼의 접촉 신호, 동작이 끝나면 성립해야 할 조건인 postcondition, VLM이 영상에서 판단한 진행 상황을 함께 본다. 저자는 실물 평가 중 파지한 물체가 미끄러지거나 일부가 가려진 경우를 보고했다. 여기서는 복구 절차를 설명하기 위해 그중 미끄러짐을 바나나에 적용했다. 사진 속 실행에서 실제로 미끄러졌는지는 알 수 없다. [§III-E](https://arxiv.org/pdf/2612.47917v1#page=6) · [§IV-C](https://arxiv.org/pdf/2612.47917v1#page=9)

Monitor가 실패를 알리면 로봇은 물체를 다시 찾거나 그리퍼를 풀고 다시 쥔 뒤 현재 단계를 재시도할 수 있다. 재시도 횟수는 단계가 바뀔 때마다 처음부터 센다. 한도를 넘겨도 실패가 이어지면 planner가 원래 지시와 지도, 기억에 실패 정보를 더해 새 계획을 만든다. 이 계획도 움직이기 전에 처음과 같은 실행 가능성 검사를 거친다. Algorithm 1에서 이 순서를 확인할 수 있다. 재시도 한도를 몇 회로 정했는지, 세 신호의 판단이 다르면 어떻게 결론을 내리는지는 명시하지 않았다. [Table II](https://arxiv.org/pdf/2612.47917v1#page=7) · [Algorithm 1, 5–14행](https://arxiv.org/pdf/2612.47917v1#page=8)

### 학습한 동작은 어떻게 skill 목록에 들어갈까

연구팀은 부엌과 거실, 침실을 갖춘 88 m² 크기의 Living Lab을 만들고 방과 가전제품을 시뮬레이션에 재현했다. 문을 여닫는 회전 관절과 서랍이 미끄러지는 직선 관절에는 움직일 수 있는 범위와 감쇠를 설정했다. 조명과 표면 질감, 물체의 위치와 자세, 질량과 마찰도 바꿀 수 있다. 가상 장면을 보고 모델이 과제를 제안하면 학습에 들어가기 전에 베이스가 지나갈 길이 있는지, 팔이 닿는지, 주변에 부딪히지 않고 물체를 쥘 수 있는지 검사한다. BEHAVIOR를 참고해 고른 일상 과제 20개는 무엇을 수집할지 정하는 기준이다. 아래 바나나 실험에서 비교한 과제는 이 주거 공간에서 수행하는 한 가지다. [§III-B](https://arxiv.org/pdf/2612.47917v1#page=3) · [§III-C와 Figs. 5–6](https://arxiv.org/pdf/2612.47917v1#page=5)

근거리 동작을 학습할 때는 가상 환경에서 얻은 시연을 물체별로 나누고, 각 동작 구간을 해당 물체에 대한 상대적인 움직임으로 표현한다. 물체의 초기 자세를 바꿔 가며 그 움직임을 재생한 뒤 성공한 trajectory를 남긴다. 모방학습에서는 각 시점의 관측과 목표를 입력하고 그때 시연자가 한 행동을 정답으로 쓴다. Policy의 예측과 시연 행동 사이의 오차가 줄도록 학습한다. 한 번의 호출로 짧은 행동 시퀀스를 예측하는 방식도 쓸 수 있다. 검증을 마친 skill에 시작 조건과 실행 후 성립해야 할 조건을 붙여 목록에 넣으면 planner가 더 긴 작업에서도 이 동작을 꺼내 쓸 수 있다. [§III-D, 식 2](https://arxiv.org/pdf/2612.47917v1#page=5) · [Table II](https://arxiv.org/pdf/2612.47917v1#page=7)

가상 시연과 실물 시연을 함께 쓸 때는 모방학습 loss를 따로 계산한다. 식 4에서 가상 시연의 loss에 α, 실물 시연의 loss에 1 − α를 곱해 더한다. 시뮬레이터에서 정확히 알 수 있는 접촉 상태 등을 활용한 강화학습도 선택할 수 있다. 저자는 이 단계들을 하나씩 바꿔 비교하는 실험을 후속 과제로 남겼다. [식 3–4](https://arxiv.org/pdf/2612.47917v1#page=6)

실물 시연을 수집하는 장비는 두 종류다. 하나는 VR로 원격 조작하는 19자유도 상체 로봇이고, 다른 하나는 사람이 손에 들고 움직이는 그리퍼에 스테레오 카메라를 단 장치다. 상체 로봇에서 기록한 관절 움직임을 이동 로봇에 쓰려면 두 로봇의 팔 구조 차이도 보정해야 한다. [Fig. 3](https://arxiv.org/pdf/2612.47917v1#page=4) · [§V-B–C](https://arxiv.org/pdf/2612.47917v1#page=10)

## 실험 조건과 결과

### 같은 0/10이라도 멈춘 곳이 다르다

Living Lab의 digital twin에서 로봇은 거실에서 출발해 세탁기까지 이동하고 그 위의 바나나를 집어야 한다. 여러 과제를 섞은 학습용 138개 episode 가운데 66개가 이 과제였고, 검증용으로 35개를 별도로 뒀다. 연구팀은 각 backbone을 제어 방식별로 열 번씩 평가했다. 시연 데이터와 policy의 입출력 형식은 같았다. End-to-end 조건에서는 학습한 policy 하나가 방을 가로질러 이동하고 파지까지 시도했다. RoGeTA에서는 기존 navigation으로 세탁기 근처까지 이동했다. 학습한 policy는 그 지점부터 베이스를 정렬하고 바나나를 집었다. [§IV-B, 8–9쪽](https://arxiv.org/pdf/2612.47917v1#page=8)

입력 영상 세 장은 베이스와 양쪽 손목에서 얻은 120 × 212 해상도의 RGB다. 여기에 자연어 지시, 베이스의 위치와 방향, 두 팔의 pose와 관절각, 그리퍼 상태가 들어간다. Policy는 베이스의 평면 이동 속도와 회전 속도, 팔의 pose와 그리퍼 명령을 40스텝 앞까지 예측한다. 앞의 10스텝을 실행한 시점에 영상과 로봇 상태를 다시 읽고 다음 40스텝을 예측한다. 이처럼 출력에 베이스 속도가 포함되므로 기존 navigation이 끝난 뒤에도 팔을 뻗으면서 베이스를 움직일 수 있다. 시뮬레이션 policy의 입력 목록에는 RGB가 명시돼 있다. 앞에서 살핀 depth는 실물 로봇이 목표물 위치를 구할 때 쓰인다. [§IV-B](https://arxiv.org/pdf/2612.47917v1#page=8)

| Living Lab 시뮬레이션 · 바나나 집기 | End-to-end 성공 | RoGeTA 성공 | RoGeTA 평균 스텝 수 |
| --- | ---: | ---: | ---: |
| π0.5 | 0/10 | 10/10 | 289 |
| GR00T N1.7 | 0/10 | 10/10 | 237 |
| DINOv3와 CLIP을 쓴 DiT | 0/10 | 10/10 | 206 |

이번 실험에서 세 모델의 성공률은 각각 100%p 올랐다. Figure 11의 윗줄을 보면 π0.5는 세탁기에 도달하기 전에 멈추고, 소형 Diffusion Transformer(DiT)는 출발 지점 부근에서 멈춘다. 저자는 두 사례에서 이동 중 위치 오차가 쌓였다고 해석한다. GR00T N1.7은 세탁기에 도착해 손목 카메라로 바나나를 보고도 그리퍼를 벌린 채 그 위에서 머물렀다. 저자는 방을 가로지르는 큰 움직임과 손목을 미세하게 조정하는 움직임을 함께 배워야 했던 점을 원인으로 추정한다. 그림으로 확인되는 것은 멈춘 장면이다. 원인을 검증하려면 두 종류의 동작이 필요한 정도를 따로 바꿔 봐야 한다. [Fig. 11과 Table III](https://arxiv.org/pdf/2612.47917v1#page=9)

{% assign comparison = page.figures[2] %}
{% include paper-figure.html figure=comparison lang="ko" %}

다른 mobile manipulation 실험과 비교할 때도 어디까지 해야 성공인지 살펴볼 필요가 있다. [Continual RUA에서는 1.5 m 이내로 접근하면 시뮬레이터가 물건을 집고 놓는 동작을 이상적으로 처리한다](/paper/p/2612.31068/). 여러 요청이 이어질 때 얼마나 효율적으로 물건을 찾는지 평가하기 좋은 조건이다. 여기서는 손목 카메라에 바나나가 또렷이 보이는 곳까지 가고도 파지 한 단계 때문에 전체 시도가 실패할 수 있다. 각 policy가 세탁기 앞까지 도달한 횟수는 따로 공개하지 않았다. [§IV-B](https://arxiv.org/pdf/2612.47917v1#page=9)

두 모델 모두 기존 navigation으로 이동했을 때 DiT는 평균 206스텝, GR00T N1.7은 평균 237스텝이 걸렸다. DiT는 가중치를 고정한 DINOv3의 시각 특징과 CLIP의 언어 embedding을 썼다. 평균으로 보면 GR00T N1.7보다 31스텝, π0.5보다 83스텝 적게 썼다. 각각 13.1%, 28.7% 줄어든 셈이다. 표에는 초 단위 완료 시간이 없고 end-to-end 조건은 성공한 시행이 없어 완료까지 걸린 스텝 수도 비어 있다. 세 모델 모두 성공률이 같은 계층 제어 조건에서 동작 길이에 차이가 있었다는 점을 읽을 수 있다. [Table III](https://arxiv.org/pdf/2612.47917v1#page=9)

### 실물에서는 바나나를 들고 돌아와야 한다

실물 로봇은 전방위로 움직이는 베이스에 7자유도 UFACTORY xArm 7 두 대를 얹고 각 팔 끝에 평행 그리퍼를 달았다. 베이스와 손목에 단 Intel RealSense D435 카메라에서 컬러 영상과 depth를 얻는다. 저자는 계획 수립, 물체 인식, 진행 상황 확인에 Gemma와 Qwen 계열 등의 로컬 모델을 RTX 5080 Mobile GPU에서 실행했다. Figure 12에서 세탁기로 출발하는 시점에는 이미 캔을 분리수거한 뒤다. 로봇이 바나나를 집으면 돌아오는 동안에도 그리퍼에서 놓치지 않아야 한다. [§IV-A](https://arxiv.org/pdf/2612.47917v1#page=7) · [Fig. 10](https://arxiv.org/pdf/2612.47917v1#page=8) · [Fig. 12](https://arxiv.org/pdf/2612.47917v1#page=10)

{% assign lab = page.figures[3] %}
{% include paper-figure.html figure=lab lang="ko" %}

연구팀은 자체 Living Lab에서 테이블 정리, 분리수거, 물건을 가져와 전달하는 과제를 통틀어 90%를 초과하는 성공률을 보고했다. 과제별 성적, 시행 횟수, 첫 시도 성공 건수와 복구 건수는 제시하지 않았다. 바나나를 한 번 놓쳤다가 다시 집어 전달해도 최종적으로는 성공할 수 있다. 이 수치만으로 첫 시도에 집을 확률이나 이동을 분리한 덕에 실물에서 몇 건을 더 전달했는지는 알 수 없다. [§IV-C](https://arxiv.org/pdf/2612.47917v1#page=9)

## 추가 분석

필자라면 이동 로봇의 제어권이 navigation에서 학습한 skill로 넘어가는 순간에 베이스 자세와 손목 영상을 함께 기록하겠다. 이 기록을 보면 팔이 닿는 곳까지 접근하는 데 실패한 경우와 닿는 곳까지 가서도 그리퍼를 닫지 못한 경우를 구분하는 데 도움이 된다. [Fig. 11](https://arxiv.org/pdf/2612.47917v1#page=9)

**한계(저자).** 가까이에서 개별 물건을 알아볼 수 있어도 가구 배치가 크게 바뀌면 기존 지도를 계속 쓰기 어렵다. [§V-B](https://arxiv.org/pdf/2612.47917v1#page=10)

**확인 제안.** Digital twin에서 같은 도착 자세와 파지 policy를 놓고 베이스를 조금 더 움직일 수 있을 때와 고정했을 때의 첫 시도 성공률을 도착 위치 오차별로 비교해 보자.
