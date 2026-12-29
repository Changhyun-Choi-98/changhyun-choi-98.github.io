---
layout: paper-brief
nav_exclude: true
section: paper
title: "Code2World2Action: Code-Guided World Action Models"
description: "On RoboTwin, Coding-WAM replaced human videos with simulated robot demonstrations. Success rose 20 points on the scale task but fell 8 on cup placement."
paper_id: "arxiv:2612.42338"
permalink: /paper/p/2612.42338/
comment_id: "paper-2612.42338"
date: 2026-12-29
published_on: 2026-12-25
language: en
comments: true
authors: ["Wenrui Bao", "Xinxin Liu", "Bin Ren", "Yunhao Ge", "Yuzhang Shang"]
affiliations: ["University of Central Florida", "EPFL", "Dream Labs"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CL)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42338v1
aliases: ["Code2World2Action", "Coding-WAM", "ImagineKit", "Zero-WAM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42338v1
  - label: Project
    url: https://bwr-hhh.github.io/Coding-WAM/
  - label: Code
    url: https://github.com/BWR-hhh/Coding-WAM
summary: "Coding-WAM shows a robot a simulation of itself completing the task in its current surroundings. Across seven held-out RoboTwin tasks, mean success rose from 54.57% with human videos to 61.64% with these simulated references."
summary_ko: "Coding-WAM은 현재 물체 배치에서 로봇이 직접 task를 마치는 과정을 simulation으로 만들어 실행 중에 참고하게 한다. RoboTwin에서 학습에 쓰지 않은 7개 task의 평균 success rate는 사람 시연 영상을 쓸 때 54.57%, 이 방식으로 만든 영상을 쓸 때 61.64%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.3d-perception, contribution.method, artifact.policy, artifact.toolkit, family.wam, system.task-and-motion-planning, agent.code-generation, agent.skill-library, agent.self-verification, goal.generalization]
featured_tags: [family.wam, agent.code-generation, sim.mujoco, bench.robotwin-2-0, evalenv.real-robot]
conditions:
  - label: "ImagineKit · Claude Opus 5.5 programs a MuJoCo twin before a RoboTwin rollout"
    source: "§§3.1–3.2 and 4.1, Fig. 2, Algorithm 1, Appendix A"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, role.planner, role.verifier, agent.tool-use, agent.replanning, inference.test-time-search, evalenv.simulation, sim.mujoco, bench.robotwin-2-0, modality.language, modality.point-cloud, modality.proprioception, frame.robot-base-frame, action.discrete-skill, object.rigid-object, object.articulated-object, robust.object-perturbation, protocol.automated-scoring]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input]
  - label: "Coding-WAM · Zero-WAM fine-tuned on hindsight renders from 4,109 RoboTwin episodes"
    source: "§§3.1 and 3.3, Eqs. 3–5, §4.1, Fig. 6, Appendix B"
    tags: [methodrole.proposed-method, lineage.world-model, family.action-model, role.executor, mechanism.flow-matching, backbone.dit, backbone.transformer, fusion.token-injection, taskgen.video-prediction, objective.velocity-prediction, learning.imitation-learning, trainstage.fine-tuning, traincoverage.multi-task-training, bench.robotwin-2-0, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, dataunit.episode, dataunit.video-clip, alignment.paired, annotation.action-label, resourcerole.fine-tuning-source]
  - label: "Coding-WAM · scene-specific twin reference on seven held-out RoboTwin tasks, 1,400 rollouts"
    source: "§§3.3 and 4.1–4.3, Table 1, Fig. 3, Appendix B"
    tags: [methodrole.proposed-method, role.executor, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, cameraview.multi-view, inference.sampling, inference.stochastic, acceleration.caching, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, task.pick-and-place, task.grasping, scenario.tabletop, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, heldfrom.fine-tuning-holdout, statistics.multiple-seeds, statistics.standard-error, ablation.data-matched, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Zero-WAM† · human references and matched robot episodes, 1,400 rollouts"
    source: "Table 1, §§4.1–4.2, Appendix B"
    tags: [methodrole.baseline, probe.matched-baseline, ablation.data-matched, trainstage.fine-tuning, datasource.human-video, datasource.robot-demonstrations, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, split.task-split, exposure.held-out, unseen.unseen-task, statistics.multiple-seeds, statistics.standard-error, metric.success-rate]
  - label: "Human and twin references exchanged across tasks · action loss on 70 demonstrations"
    source: "§4.3 and Table 2"
    tags: [methodrole.ablation, evalenv.offline-replay, bench.robotwin-2-0, protocol.offline-evaluation, probe.input-perturbation, probe.controlled-ablation, datasource.robot-demonstrations, exposure.held-out, unseen.unseen-task]
  - label: "Twin-trained executor · agent plan, expert replay or shortened plan, 70 episodes per reference"
    source: "§4.3 and Table 3"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, probe.controlled-ablation, protocol.closed-loop-rollout, execution.closed-loop, statistics.multiple-seeds, exposure.held-out, unseen.unseen-task, metric.success-rate]
  - label: "Agent time to produce a twin video · 35 separate RoboTwin scenes without executor evaluation"
    source: "§4.3 and Appendix B, Table 5"
    tags: [methodrole.proposed-method, role.planner, evalenv.simulation, sim.mujoco, bench.robotwin-2-0, dataunit.scene, statistics.multiple-seeds, unseen.unseen-task, metric.latency]
  - label: "AgileX Piper · 216 teleoperated red and silver can placements with hindsight renders"
    source: "§4.4, Fig. 4, Table 4 and Appendix C, Fig. 7"
    tags: [methodrole.proposed-method, lineage.world-model, trainstage.fine-tuning, learning.imitation-learning, mechanism.flow-matching, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, collectionmethod.teleoperation, alignment.paired, resourcerole.fine-tuning-source, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, action.joint-position, action.gripper-command]
  - label: "AgileX Piper · twin construction from one front RGB frame and estimated depth"
    source: "§4.4, Appendices A and C, pp. 15–17"
    tags: [methodrole.proposed-method, role.planner, family.llm, lineage.llm, sim.mujoco, transfer.real-to-sim, modality.language, frame.robot-base-frame, object.rigid-object, armcount.single-arm]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.planner-input, stage.training-and-inference]
      - [modality.depth, cameraview.external-camera, origin.estimated, use.planner-input, stage.training-and-inference]
  - label: "AgileX Piper · 30 physical trials placing a taller blue can in new layouts"
    source: "§4.4, Figs. 4–5, Table 4, Appendix C"
    tags: [methodrole.proposed-method, role.executor, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, cameraview.multi-view, inference.multi-step, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, protocol.manual-rating, task.pick-and-place, task.grasping, scenario.tabletop, object.rigid-object, transfer.sim-to-real, unseen.unseen-object, unseen.unseen-layout, heldfrom.fine-tuning-holdout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.42338/images/coding-wam-architecture.png
    alt:
      en: "A program checks a three-block stack in a physics twin. A video and an action Transformer guide the robot through the same stages."
      ko: "세 블록을 쌓는 프로그램을 physics twin에서 검사하고 video Transformer와 action Transformer가 같은 순서로 로봇을 움직이는 구조."
    caption:
      en: "Follow the green arrow from the physics checks to the reference video. The orange row supplies fresh observations as the robot moves. The dashed box on the left shows how training examples are made from recorded actions."
      ko: "녹색 화살표를 따라가면 물리 검사를 통과한 실행이 reference video가 된다. 로봇이 움직이는 동안 주황색 줄의 관측은 계속 바뀐다. 왼쪽 점선 안은 기록된 action으로 학습용 영상을 만드는 과정이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.42338v1#page=4
  - image: /paper/p/2612.42338/images/piper-cameras-and-layouts.png
    alt:
      en: "Front and wrist cameras on the Piper setup and starting and ending views of the red, silver and blue cans."
      ko: "Piper의 정면·손목 카메라와 빨간색, 은색, 파란색 캔이 놓인 장면의 시작과 끝."
    caption:
      en: "In the training examples the basket sits to the left of the plate. Look at panel f to see their positions reversed. The arm must also handle a taller can."
      ko: "학습 예시에서 바구니는 접시 왼쪽에 있다. 패널 f에서는 두 물체의 위치가 바뀌고 로봇이 옮길 캔의 높이도 달라진다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.42338v1#page=8
  - image: /paper/p/2612.42338/images/blue-can-placements.png
    alt:
      en: "Simulated and physical views of the Piper placing a blue can in a bowl, on a plate and in a basket."
      ko: "Piper가 파란 캔을 그릇 안, 접시 위, 바구니 안으로 옮기는 simulation과 실물 실행 장면."
    caption:
      en: "In trial 3 the blue can starts on the white plate. Compare the green and orange rows at pickup, transport and release. The authors aligned the frames by stage, so a column can represent different elapsed times."
      ko: "세 번째 trial에서 파란 캔은 흰 접시 위에서 출발한다. 녹색과 주황색 줄에서 캔을 잡고 옮기고 놓는 순서를 비교해 보자. 저자들이 단계를 기준으로 맞춰 놓아 같은 열이라도 경과 시간은 다를 수 있다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.42338v1#page=9
  - image: /paper/p/2612.42338/images/robotwin-stapler-cup.png
    alt:
      en: "RoboTwin rollouts for a stapler and a cup paired with simplified renders of the gripper and objects."
      ko: "스테이플러와 컵을 옮기는 RoboTwin rollout을 gripper와 물체를 단순하게 표현한 twin video와 짝지은 모습."
    caption:
      en: "The stapler becomes a blue box and the coaster becomes a disc. Both illustrated rollouts reach the target, yet the two tasks show opposite changes in average success across the full evaluation."
      ko: "스테이플러는 파란 상자로, 컵 받침은 원판으로 표현했다. 두 예시 모두 목표에 도달하지만 전체 평가에서 두 task의 평균 success rate는 서로 반대 방향으로 움직였다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.42338v1#page=7
---

## At a Glance

- **Problem.** A human demonstration shows where a person carried an object. The robot still has to find a path its gripper can take among the objects on its own table.
- **Contribution.** Coding-WAM lets a coding agent try the task in a simulation of that table before the arm moves. The robot gets a video of the simulated solution.
- **Novelty.** Only the video stream of the world action model (WAM) reads this reference. The action stream works from the robot’s history and the model’s predicted next view.
- **Evidence.** On seven unseen RoboTwin 2.0 tasks, switching from human to simulated references raised mean success by 7.07 percentage points after matched fine-tuning. A physical Piper placed a new blue can correctly in 24 of 30 trials.
- **Limitation.** The robot sees fresh camera images between action chunks. The reference stays as it was before the first move, even if an object shifts.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

The blue can is already on the white plate. The instruction asks for the yellow basket. In the demonstrations pictured in Figure 4, reaching the basket from the plate means moving left. In the third trial in Figure 5, the operator has exchanged their positions. Following the old direction would carry the can away from the target. A second can, familiar from training, is within reach. How does the robot know which can to pick up and which way to go when the model controlling its joints never reads the instruction? [Fig. 4](https://arxiv.org/pdf/2612.42338v1#page=8) · [Fig. 5 and §4.4](https://arxiv.org/pdf/2612.42338v1#page=9)

{% assign setup = page.figures[1] %}{% include paper-figure.html figure=setup lang="en" %}

### Build a scene where a grasp can fail

An AgileX Piper with six arm joints and a parallel gripper faces the table. Two Intel RealSense D435i cameras provide color images, one from a fixed front view and one from the wrist. The general algorithm asks for a head RGB-D frame. On this robot, a monocular model estimates depth from the first front RGB image and calibration aligns it to the table. The system also uses nominal can dimensions. The blue can is 15.7 cm tall, compared with 12.2 cm for the red and silver cans. The new can was absent from the demonstrations, but its size is available when building the scene. [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=16)

The authors call the resulting simulation a **physics twin**. Their ImagineKit software projects the depth pixels into the robot base frame. It finds the table plane, renders the robot at its initial joint positions to mask the arm, then groups the remaining points across connected regions bounded by depth edges. Each object gets a simple shape, a bottom center, an orientation about the vertical axis, dimensions and a color. A cylinder can stand in for a can. A container needs an interior if the test is whether the can comes to rest inside it. MuJoCo runs the robot and these objects with virtual cameras at the calibrated poses. [Eq. 1](https://arxiv.org/pdf/2612.42338v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.42338v1#page=15)

A fresh Claude Opus 5.5 session in Claude Code gets the instruction, a numbered view of the objects, their descriptions and the toolkit. For Piper it also gets a guide to the workstation, starter code and five example programs. The authors constrain the simulated joints to the ranges seen in the demonstrations and have the arm return to the same raised finishing pose. The agent can then write a short program in three parts. Here is how the rules apply to the basket example. The paper shows the resulting frames and leaves the exact sequence of revisions for this trial unspecified. [§4.1](https://arxiv.org/pdf/2612.42338v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=17)

| Function | Decision for the basket | What can invalidate it |
| --- | --- | --- |
| EDIT | Identify the blue can and basket by properties and location. Repair a split object or a missing cavity using the observed geometry. | A change in dimensions needs support from depth data. Making room just to fit the gripper is disallowed. |
| PLAN | Call the pick and place skills. Inverse kinematics finds candidate grasps and the solver checks the paths. | A path can hit the table or a neighbor. Contact alone holds the can, so it can also slip after pickup. |
| CHECK | Test the final relation between the can and the basket after release. | A can that passes over the rim and falls outside can fail the final check. The runner also checks for unintended contacts. |

The runner returns measured values, the first skill error and a log of grasps and clearances. An unreachable pose calls for a different approach. A missed placement calls for checking where the can settled. Only if the numbers fail to explain the problem does the agent inspect rendered keyframes. It has no access to the true object positions or the success signal of the environment in which the WAM will act. It may fix a mistaken reconstruction, but the instruction still determines what counts as success. [Appendix A](https://arxiv.org/pdf/2612.42338v1#page=15)

The agent can revise the program for up to ten runs. Each run has six replays with random planar translations and rotations of the movable objects, with standard deviations of 5 mm and 3°. All nominal checks and a majority of the replays must pass. Figure 2 shows six passes for a block stack. Algorithm 1 allows a majority and gives no separate fallback for exhausting all ten runs. [Algorithm 1](https://arxiv.org/pdf/2612.42338v1#page=5) · [Verification details](https://arxiv.org/pdf/2612.42338v1#page=15)

### What gets from the simulator to the arm?

In [RehearseBot’s example of a toy blocking a grasp](/paper/p/2612.24939/), the agent releases the revised program to the target simulator. Coding-WAM transfers the result visually. It renders the accepted run at 20 Hz from the virtual front view and samples 61 frames across its duration. The clip preserves which way the can travels and the relative timing of pickup and release. A fast and a slow run both occupy 61 frames. The actuator commands come from a separate model. [§§3.2–3.3](https://arxiv.org/pdf/2612.42338v1#page=5) · [Rendering](https://arxiv.org/pdf/2612.42338v1#page=15)

That model starts from Zero-WAM, a causal video and action model built from the Wan2.2-TI2V-5B video diffusion Transformer. Its variational autoencoder compresses both the reference and the robot’s own camera images into tokens. The model caches the clean reference tokens at the start of the sequence. Two streams with separate parameters share attention over the sequence. Only the video stream can attend to the reference. It predicts the next block of robot video from the reference and the history of observations and actions. The action stream receives that prediction alongside the robot’s history. The direction from plate to basket reaches the action stream through the predicted view of the robot moving the can. [Eq. 3](https://arxiv.org/pdf/2612.42338v1#page=4)

For training, even a perfectly successful agent plan could show a different grasp from the one in a recorded demonstration. Pairing it with the recorded joint targets would teach conflicting motions. The authors replay each demonstration’s actions in a twin of its own scene. This gives a **hindsight twin video** aligned with the recorded motion. They fine-tune Zero-WAM for 6,480 steps on 216 such Piper pairs recorded by teleoperation at 30 Hz. Both streams learn through flow matching, predicting the velocities that move noisy video latents and actions toward the corresponding demonstration chunks. Language stays off during training and execution. [§3.3](https://arxiv.org/pdf/2612.42338v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=16)

At inference, the video stream predicts a velocity with the reference and one without it. It adds five times the difference between those predictions to the unconditioned velocity. This is classifier-free guidance with scale 5. Piper uses ten denoising steps for video and twenty for actions. Each action specifies six absolute joint targets and the gripper opening. A sliding quadratic fit smooths the six joint commands over nine steps. [Eq. 5](https://arxiv.org/pdf/2612.42338v1#page=5) · [Execution](https://arxiv.org/pdf/2612.42338v1#page=17)

The first inference returns 12 actions at 30 Hz, enough for 0.4 seconds of motion. Each later call returns 24, enough for 0.8 seconds. The arm executes the entire chunk before the model uses a fresh observation to predict another one. It holds its pose during computation. The reference still shows the original plate and basket positions throughout the trial. In the illustrated run the gripper lifts the blue can off the plate, carries it right, releases it into the basket and retreats. The operator stops the arm and checks where the blue can rests. That last observation determines success. [Fig. 5](https://arxiv.org/pdf/2612.42338v1#page=9) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=17)

{% assign placements = page.figures[2] %}{% include paper-figure.html figure=placements lang="en" %}

## Evidence

### Which comparison gives the 7.07 points?

The last two columns of Table 1 start from the same Zero-WAM checkpoint. Each model trains for 16,080 steps on the same 42 RoboTwin 2.0 tasks. The first half uses 2,009 released episodes whose twin replays passed a check. At step 8,040 both runs add 2,100 scripted demonstrations, 50 per task, bringing the total to 4,109. Zero-WAM† gets a human clip for the task. Coding-WAM gets each demonstration’s own hindsight render. The two models therefore reach evaluation with separately trained weights. The 46.95% for the earlier Zero-WAM in column three comes from a different evaluation protocol. [Table 1 and §4.1](https://arxiv.org/pdf/2612.42338v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=15)

For each held-out task, the authors choose 20 scene seeds the scripted expert can solve. The simulated two-arm robot gets ten attempts per seed with fresh sampling noise, giving 200 rollouts per task and 1,400 per condition. Both models use their final checkpoint and guidance scale 5. The human reference stays the same across the 20 scenes of a task. It runs for 61 frames on five tasks and 73 on the microwave and block stack. The agent makes one twin video per scene and reuses it across the ten attempts. The 200 attempts therefore sample just 20 layouts. [Protocol](https://arxiv.org/pdf/2612.42338v1#page=6) · [Reference allocation](https://arxiv.org/pdf/2612.42338v1#page=16)

| RoboTwin 2.0 simulation · [Table 1](https://arxiv.org/pdf/2612.42338v1#page=6) | Zero-WAM† with human video | Coding-WAM with twin video | Change in percentage points |
| --- | ---: | ---: | ---: |
| Place object on scale | 39.0% | 59.0% | +20.0 |
| Stamp seal | 70.5% | 82.5% | +12.0 |
| Open microwave | 37.5% | 50.5% | +13.0 |
| Move stapler to pad | 85.5% | 91.5% | +6.0 |
| Place bread in basket | 47.5% | 54.0% | +6.5 |
| Place empty cup | 92.5% | 84.5% | −8.0 |
| Stack blocks three | 9.5% | 9.5% | 0.0 |
| Mean ± standard error | 54.57 ± 1.78% | 61.64 ± 1.44% | +7.07 |

Five tasks improve. The paper computes standard errors over scene seeds and combines them assuming independent tasks. Figure 3 illustrates a useful disagreement between a single rollout and the average. The gripper moves a cup onto a textured coaster even though the twin shows a plain disc. Across 200 trials the human condition still achieves 16 more successes on this task, calculated from Table 1. The successful stack drawn in Figure 2 is rarer still. Both models manage it in only 19 of 200 trials. A plan that works in the twin leaves the executor responsible for every physical contact. [§§4.2–4.3](https://arxiv.org/pdf/2612.42338v1#page=7)

{% assign paired = page.figures[3] %}{% include paper-figure.html figure=paired lang="en" %}

### Does the model actually use the video?

Training loss alone gives little reason to favor either reference. During the last 1,000 fine-tuning steps, mean action loss in units of 10⁻³ is 5.06 for the twin run and 5.00 for the human run. Video losses are 0.182 and 0.183. Two models can fit their training data this closely and still differ in how much they use a reference to choose an action in a new scene. [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=15) · [Fig. 6](https://arxiv.org/pdf/2612.42338v1#page=16)

The authors take 70 held-out RoboTwin demonstrations and score each twice offline. Within each model they keep the recorded actions fixed and replace the correct reference with one from another task. For the twin-trained model, action loss rises from 4.64 to 5.47 in units of 10⁻³, an 18.0% increase. The correct clip gives lower loss in 53 of 70 cases. For the human-trained model the corresponding values are 5.40 to 5.48, a 1.5% rise, with 40 of 70 favoring the correct clip. The 18% measures sensitivity to the wrong task in recorded data. A robot could still miss the cup after correctly identifying it. [Table 2](https://arxiv.org/pdf/2612.42338v1#page=8)

Notice where the two losses separate. With the wrong video the models end up at nearly identical values, 5.47 and 5.48. With the correct video a larger gap opens up. The authors attribute this to the alignment of robot, viewpoint and scene. In the basket example, a gripper moving right from the plate is informative because the plate and basket occupy corresponding locations in the reference and the camera image. The loss comparison alone cannot tell how much each kind of alignment contributes. [§4.3 and Table 2](https://arxiv.org/pdf/2612.42338v1#page=8)

A separate rollout test holds the twin-trained model fixed across seven tasks and ten seeds per task, one attempt each. It succeeds 41 times with agent references, 40 with replays of the scripted expert’s solution and 37 with the agent’s return motion cut off. The expert replay gives access to a solution normally unavailable at test time. Its one-trial deficit gives little evidence that the change from expert replays in training to agent plans at test is costly here. These 70 rollouts per reference answer a different question from the 70 recorded demonstrations. [Table 3](https://arxiv.org/pdf/2612.42338v1#page=8)

The agent can also misunderstand the goal. On 35 separate scenes used to measure preparation time, the first video for one bread task moved only one of two pieces. The authors regenerated it and counted the new session in the timing table. Median preparation took 1.7 minutes. These clips were never evaluated by the executor. Checking that a program meets its own conditions still leaves someone to check whether those conditions cover the whole instruction. [Table 5 and Appendix B](https://arxiv.org/pdf/2612.42338v1#page=16)

### What did 24 physical successes require?

For every Piper trial the operator changed the layout, left all three containers and a familiar can on the table, and requested one destination. The blue can could start on the table, on the plate or in the bowl. Each trial received a newly generated reference. The authors report no human-video control on this arm. [§4.4](https://arxiv.org/pdf/2612.42338v1#page=8) · [Protocol](https://arxiv.org/pdf/2612.42338v1#page=17)

| Piper · front and wrist RGB · [Table 4](https://arxiv.org/pdf/2612.42338v1#page=9) | Red or silver demonstrations | Blue can successes | Median agent time | Median motion on successes |
| --- | ---: | ---: | ---: | ---: |
| Bowl | 80 | 9/10 | 66 s | 11.6 s |
| Plate | 56 | 8/10 | 72 s | 11.6 s |
| Basket | 80 | 7/10 | 95 s | 11.6 s |
| All targets | 216 | 24/30 | 75 s | 11.6 s |

The robot never lifted the familiar can or carried the blue one to a different container. Six trials still missed the final resting condition. The paper gives no breakdown of those six failures. Agent time ranged from 59 to 176 seconds over all trials. Motion time ranged from 10 to 14 seconds on successes. Each inference also took a median 2.2 seconds on one RTX PRO 6000 while the arm held still. Adding the two table medians would omit those pauses and mix different sets of trials. [Table 4](https://arxiv.org/pdf/2612.42338v1#page=9) · [Execution](https://arxiv.org/pdf/2612.42338v1#page=17)

## Further Analysis

I would keep the distinction between the reference that specifies where the can belongs and the camera observations that tell the robot where it is now.

**Limitation (authors).** The reference stays fixed during motion, so a moved basket can leave the policy following an outdated plan. [§5](https://arxiv.org/pdf/2612.42338v1#page=10)

**Limitation (my assessment).** The human and twin references differ in viewpoint, embodiment, layout specificity and physical verification, so Table 1 cannot assign the gain to verification alone. [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=16)

**Proposed check.** To measure the value of matching the layout, keep the executor fixed and compare each scene’s verified clip with a verified clip for the same task from another seed, recording target choices and final success.

### Related Papers

- [How WorldRUA asks for another wrist view when a planned insertion leaves too little clearance](/paper/p/2612.38306/)
- [How WM-Horizon chooses how much of an action chunk to execute before observing again](/paper/p/2612.24268/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 사람이 물체를 어디로 옮겼는지 영상으로 봐도 로봇은 자기 테이블 위의 물체 사이로 gripper가 지나갈 경로를 찾아야 한다.
- **기여.** Coding-WAM의 coding agent는 팔이 움직이기 전에 현재 장면을 simulation으로 만들어 task를 먼저 수행한다. 로봇은 그 과정을 담은 영상을 받아 실행에 참고한다.
- **Novelty.** World action model(WAM)에서 이 영상을 직접 읽는 부분은 video stream이다. Action stream은 로봇의 관측·행동 이력과 다음 장면의 예측을 받아 명령을 만든다.
- **검증.** RoboTwin 2.0의 미학습 task 7개에서 로봇 시연과 학습량을 맞춰 fine-tuning했을 때, simulation 영상으로 바꾸자 평균 success rate가 7.07%p 올랐다. 실물 Piper는 새로운 파란 캔을 30회 중 24회 지정한 위치에 놓았다.
- **한계.** 로봇은 action chunk 사이에 카메라 영상을 새로 읽는다. 물체가 움직여도 첫 동작 전에 만든 reference video는 그대로 유지된다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

파란 캔은 이미 흰 접시 위에 있다. 지시는 캔을 노란 바구니에 넣으라는 것이다. Fig. 4의 학습 예시에서 접시를 출발점으로 삼으면 왼쪽으로 가야 바구니가 나온다. 그런데 Fig. 5의 세 번째 trial에서는 실험자가 접시와 바구니의 위치를 바꿨다. 예전 방향으로 움직이면 목표에서 멀어진다. 팔이 닿는 곳에는 학습 때 본 캔도 하나 더 있다. 관절 명령을 만드는 모델은 지시문을 읽지 않는다. 어떤 캔을 잡아 어느 방향으로 갈지 이 모델에 어떻게 알려줄 수 있을까? [Fig. 4](https://arxiv.org/pdf/2612.42338v1#page=8) · [Fig. 5와 §4.4](https://arxiv.org/pdf/2612.42338v1#page=9)

{% assign setup = page.figures[1] %}{% include paper-figure.html figure=setup lang="ko" %}

### 캔을 잡다가 놓칠 수도 있는 장면 만들기

테이블 앞에는 관절 6개와 parallel gripper를 단 AgileX Piper 한 대가 있다. 정면에 고정한 카메라와 손목 카메라는 모두 Intel RealSense D435i다. 두 카메라에서 쓰는 신호는 RGB뿐이다. 일반 알고리즘은 head camera에서 RGB-D 한 장을 받는데, 실물에서는 첫 정면 RGB 한 장으로 monocular depth model이 깊이를 추정하고 카메라 보정값으로 테이블 평면에 맞춘다. 캔 종류별 규격도 사용한다. 빨간색과 은색 캔의 높이는 12.2 cm, 파란 캔은 15.7 cm다. 파란 캔은 시연에 등장한 적이 없어도 장면을 구성할 때 그 크기를 알고 있다. [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=16)

저자들은 이렇게 복원한 물리 시뮬레이션을 **physics twin**이라고 부른다. 저자들이 만든 ImagineKit은 각 픽셀의 깊이를 로봇 베이스 좌표계의 3차원 점으로 변환한다. 테이블 평면을 찾고 초기 관절값으로 로봇을 그려 팔에 해당하는 영역을 가린다. 남은 점 중 깊이가 급변하는 경계를 기준으로 서로 이어진 부분을 묶는다. 물체마다 단순한 형상과 밑면 중심, 수직축 주위의 회전각, 크기, 색을 기록한다. 캔은 원기둥으로 나타낼 수 있다. 바구니 안에 캔이 놓였는지 판별하려면 내부에 빈 공간이 있어야 한다. MuJoCo에 이 물체들과 로봇을 넣고 보정한 위치와 방향에 가상 카메라를 둔다. [Eq. 1](https://arxiv.org/pdf/2612.42338v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.42338v1#page=15)

Claude Code에서 매번 새로 시작하는 Claude Opus 5.5 세션은 지시문과 물체별 번호를 표시한 이미지, 물체 목록과 도구를 받는다. Piper에서는 작업대 안내와 시작 코드, 예제 프로그램 5개도 준다. 저자들은 가상 관절의 가동 범위를 시연에서 관찰한 범위로 제한하고 캔을 놓은 뒤에는 시연 마지막처럼 팔을 위로 올리게 했다. 이 조건에서 agent가 작성하는 짧은 프로그램은 세 함수로 나뉜다. 아래는 바구니 사례에 각 함수의 규칙을 적용한 설명이다. 논문에는 이 trial의 결과 이미지가 실려 있고 구체적으로 코드를 몇 번, 어떻게 수정했는지는 나와 있지 않다. [§4.1](https://arxiv.org/pdf/2612.42338v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=17)

| 함수 | 바구니 사례에서 하는 일 | 문제가 되는 조건 |
| --- | --- | --- |
| EDIT | 속성과 위치로 파란 캔과 바구니를 고른다. 물체가 둘로 쪼개졌거나 내부가 막혀 있으면 관측한 형상에 맞게 고친다. | 크기를 바꾸려면 깊이 정보가 뒷받침해야 한다. gripper가 들어갈 자리를 만들려고 임의로 넓힐 수 없다. |
| PLAN | pick과 place를 호출한다. inverse kinematics로 가능한 grasp 후보를 찾고 경로를 검사한다. | 테이블이나 다른 물체와 부딪힐 수 있다. 캔을 잡고 있는 힘은 접촉에서만 생기므로 들어 올린 뒤 미끄러질 수도 있다. |
| CHECK | 캔을 놓은 뒤 바구니와 캔의 최종 위치 관계를 검사한다. | 캔이 바구니 위를 통과해도 밖으로 굴러 나가면 실패할 수 있다. 실행기는 의도하지 않은 접촉도 검사한다. |

실행기는 조건마다 측정한 값과 처음 실패한 skill의 오류, 선택한 grasp와 주변 여유 공간을 돌려준다. 목표 자세에 도달할 수 없다면 접근 방향을 바꿔 볼 수 있다. 놓는 데 실패했다면 캔이 어디에 멈췄는지부터 확인할 수 있다. 이 수치만으로 실패 원인이 드러나지 않을 때만 agent가 가상 장면의 주요 이미지를 살펴본다. 나중에 WAM이 동작할 환경에서 물체의 실제 위치를 가져오거나 성공 판정 신호를 미리 읽을 수는 없다. 잘못 복원한 장면은 고칠 수 있지만 통과하기 쉽게 지시의 성공 조건을 완화해서도 안 된다. [Appendix A](https://arxiv.org/pdf/2612.42338v1#page=15)

Agent는 프로그램을 고쳐 가며 최대 10회 실행할 수 있다. 매번 움직일 수 있는 각 물체의 평면 위치와 회전각을 무작위로 바꿔 6회씩 다시 실행한다. 표준편차는 각각 5 mm와 3°다. 원래 장면의 검사를 모두 통과하고 변형한 장면에서도 과반이 성공해야 한다. Fig. 2의 블록 쌓기 예시는 여섯 번 모두 통과했다. Algorithm 1의 일반 기준은 과반이며 10회를 다 쓰고도 기준에 못 미칠 때의 별도 대응은 명시하지 않았다. [Algorithm 1](https://arxiv.org/pdf/2612.42338v1#page=5) · [물리 검증 절차](https://arxiv.org/pdf/2612.42338v1#page=15)

### 가상 장면에서 실제 팔로 무엇을 넘기나

[RehearseBot에서 장난감이 grasp 경로를 가로막은 사례](/paper/p/2612.24939/)에서는 agent가 고친 프로그램을 평가용 simulator에 전달한다. Coding-WAM에서는 동작 결과가 영상으로 전달된다. 가상 정면 카메라에서 검사를 통과한 실행을 20 Hz로 렌더링한 뒤 전체 구간에서 61개 frame을 균일하게 뽑는다. 그러면 캔을 어느 쪽으로 옮기는지, 전체 동작 중 어느 시점에 잡고 놓는지가 남는다. 빨리 끝난 실행과 오래 걸린 실행 모두 61개 frame을 차지한다. 관절에 보낼 명령은 별도의 모델이 만든다. [§§3.2–3.3](https://arxiv.org/pdf/2612.42338v1#page=5) · [렌더링 설정](https://arxiv.org/pdf/2612.42338v1#page=15)

이 모델의 출발점인 Zero-WAM은 Wan2.2-TI2V-5B video diffusion Transformer를 바탕으로 과거 관측과 action에서 다음 영상과 action을 예측한다. 같은 variational autoencoder가 reference video와 로봇 카메라 이미지를 각각 token으로 압축한다. 모델은 reference token에 잡음을 더하지 않고 시퀀스 맨 앞에 두어 재사용한다. 별도 파라미터를 가진 두 stream이 한 시퀀스의 attention을 공유한다. 이때 reference를 직접 참조할 수 있는 쪽은 video stream뿐이다. 이 stream이 reference와 로봇의 관측·행동 이력으로 다음 구간의 로봇 영상을 예측한다. Action stream은 그 예측과 로봇의 이력을 받는다. 접시에서 바구니로 향하는 방향은 로봇이 캔을 옮기는 다음 장면의 예측을 통해 action stream에 전달된다. [Eq. 3](https://arxiv.org/pdf/2612.42338v1#page=4)

학습 데이터를 만들 때는 agent가 task를 완벽히 수행해도 기록된 시연과 다른 자세로 캔을 잡을 수 있다. 이 영상에 시연의 관절 명령을 짝지으면 영상과 학습 목표가 서로 다른 동작을 가리킨다. 그래서 저자들은 시연마다 해당 장면의 twin에서 시연의 action을 그대로 재생한다. 이렇게 기록된 동작에 맞춰 만든 영상을 **hindsight twin video**라고 한다. Piper에서는 사람이 30 Hz로 원격 조작해 기록한 시연 216개를 각 영상과 짝지어 Zero-WAM을 6,480 step 동안 fine-tuning했다. 두 stream은 모두 flow matching으로 학습한다. 잡음을 섞은 영상 latent와 action이 시연의 해당 구간으로 향하도록 각각의 속도를 예측하는 방식이다. 학습과 실행 모두 WAM의 언어 입력은 꺼 둔다. [§3.3](https://arxiv.org/pdf/2612.42338v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=16)

Inference 때 video stream은 reference를 준 경우와 뺀 경우의 속도를 각각 예측한다. 앞의 예측에서 뒤의 예측을 뺀 차이에 5를 곱해 reference가 없을 때의 예측에 더한다. 이것이 scale 5의 classifier-free guidance다. Piper는 영상에 10번, action에 20번의 denoising step을 쓴다. 각 action은 관절 6개의 절대 목표 위치와 gripper 개방 폭을 지정한다. 여섯 관절에 보낼 명령은 9개 step씩 구간을 옮겨 가며 이차식으로 근사해 부드럽게 만든다. [Eq. 5](https://arxiv.org/pdf/2612.42338v1#page=5) · [실행 설정](https://arxiv.org/pdf/2612.42338v1#page=17)

첫 inference에서 30 Hz 명령 12개가 나오므로 팔이 움직이는 시간은 0.4초다. 다음부터는 24개씩 받아 0.8초 동안 움직인다. 팔이 한 chunk의 명령을 모두 실행한 뒤에야 모델은 새 관측을 반영해 다음 chunk를 예측한다. 계산하는 동안 팔은 자세를 유지한다. 처음 만든 reference에는 실행 내내 원래의 접시와 바구니 위치가 남아 있다. 그림의 로봇은 파란 캔을 접시에서 들어 올려 오른쪽으로 옮기고 바구니 안에서 놓은 뒤 물러난다. 실험자가 팔을 정지시키고 파란 캔이 최종적으로 어디에 놓였는지 확인해 성공 여부를 판정한다. [Fig. 5](https://arxiv.org/pdf/2612.42338v1#page=9) · [Appendix C](https://arxiv.org/pdf/2612.42338v1#page=17)

{% assign placements = page.figures[2] %}{% include paper-figure.html figure=placements lang="ko" %}

## 검증 결과

### 7.07%p 차이는 어느 비교에서 나왔나

Table 1의 마지막 두 열은 같은 Zero-WAM checkpoint에서 시작한다. 두 모델은 같은 RoboTwin 2.0 task 42개로 각각 16,080 step을 학습한다. 전반부에는 twin에서 다시 실행해 검사를 통과한 공개 시연 2,009개를 쓴다. 8,040 step에서 두 모델 모두 scripted expert가 새로 만든 시연을 task마다 50개씩 총 2,100개 추가해 4,109개로 늘린다. Zero-WAM†에는 같은 task의 사람 영상을, Coding-WAM에는 해당 시연을 재생한 hindsight twin video를 짝지어 준다. 따라서 평가에 들어가는 두 모델의 가중치는 각자 다른 영상으로 학습한 결과다. 세 번째 열에 적힌 기존 Zero-WAM의 46.95%는 평가 절차가 다른 선행 연구의 수치다. [Table 1과 §4.1](https://arxiv.org/pdf/2612.42338v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=15)

학습에서 빼 둔 task마다 scripted expert가 풀 수 있는 장면의 seed를 20개 고른다. 양팔 로봇이 각 장면에서 sampling noise를 바꿔 가며 10회씩 시도한다. 따라서 task마다 200회, 조건마다 총 1,400회의 rollout이 나온다. 두 모델 모두 각 학습의 마지막 checkpoint와 guidance scale 5를 사용한다. 사람 영상은 같은 task의 20개 장면에서 모두 같다. 영상 길이는 5개 task에서 61개 frame, 전자레인지 열기와 블록 쌓기에서 73개 frame이다. Agent는 장면마다 twin video를 하나씩 만들고 그 장면의 10회 시도에서 재사용한다. 결국 200회 시도가 다루는 배치는 20개다. [평가 절차](https://arxiv.org/pdf/2612.42338v1#page=6) · [영상 배정](https://arxiv.org/pdf/2612.42338v1#page=16)

| RoboTwin 2.0 simulation · [Table 1](https://arxiv.org/pdf/2612.42338v1#page=6) | 사람 영상으로 학습한 Zero-WAM† | Twin video로 학습한 Coding-WAM | 변화량 |
| --- | ---: | ---: | ---: |
| 저울에 물체 올리기 | 39.0% | 59.0% | +20.0%p |
| 도장 찍기 | 70.5% | 82.5% | +12.0%p |
| 전자레인지 열기 | 37.5% | 50.5% | +13.0%p |
| 스테이플러를 패드로 옮기기 | 85.5% | 91.5% | +6.0%p |
| 바구니에 빵 넣기 | 47.5% | 54.0% | +6.5%p |
| 빈 컵을 받침에 놓기 | 92.5% | 84.5% | −8.0%p |
| 블록 세 개 쌓기 | 9.5% | 9.5% | 0.0%p |
| 평균 success rate ± 표준오차 | 54.57 ± 1.78% | 61.64 ± 1.44% | +7.07%p |

7개 중 5개 task에서 success rate가 올랐다. 저자들은 장면 seed 사이의 표준오차를 구한 뒤 각 task가 독립이라고 가정해 평균의 표준오차를 계산했다. 한 번의 rollout과 전체 평균 사이에 어떤 차이가 있는지는 Fig. 3에서 드러난다. Twin이 단순한 원판으로 그린 컵 받침에 실제로는 질감이 있어도 그림 속 gripper는 컵을 그 위에 올려놓는다. 그런데 Table 1에서 200회 기준으로 환산하면 이 task에서는 사람 영상을 쓴 모델이 16회 더 성공했다. Fig. 2에 그려진 블록 쌓기 성공은 더 드문 사례다. 두 모델 모두 200회 중 19회만 성공했다. Twin에서 계획이 성공해도 매 순간 물체에 맞춰 접촉을 만들어 내는 일은 실행 모델에 남는다. [§§4.2–4.3](https://arxiv.org/pdf/2612.42338v1#page=7)

{% assign paired = page.figures[3] %}{% include paper-figure.html figure=paired lang="ko" %}

### 모델은 영상을 얼마나 활용할까

학습 중의 loss만 보면 어느 영상을 쓸지 결정하기 어렵다. 마지막 1,000 step의 평균 action loss는 10⁻³ 단위로 twin video를 썼을 때 5.06, 사람 영상을 썼을 때 5.00이다. Video loss는 각각 0.182와 0.183이다. 학습 데이터에 두 모델이 이처럼 비슷하게 들어맞아도 새 장면에서 다음 동작을 선택할 때 영상을 얼마나 참고하는지는 다를 수 있다. [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=15) · [Fig. 6](https://arxiv.org/pdf/2612.42338v1#page=16)

저자들은 학습에 쓰지 않은 RoboTwin 시연 70개를 가져와 각각 두 번씩 offline으로 채점했다. 모델마다 기록된 action을 고정하고 올바른 reference를 다른 task의 영상으로 교체했다. Twin video로 학습한 모델의 action loss는 10⁻³ 단위로 4.64에서 5.47로 18.0% 증가했다. 올바른 영상에서 loss가 더 낮은 시연은 70개 중 53개였다. 사람 영상으로 학습한 모델은 5.40에서 5.48로 1.5% 증가했고 70개 중 40개에서 올바른 영상의 loss가 더 낮았다. 여기서 18%가 나타내는 것은 기록된 데이터에서 다른 task의 영상에 모델이 얼마나 민감하게 반응하는지다. 옮길 컵을 정확히 알아봐도 막상 컵을 잡을 때는 놓칠 수 있다. [Table 2](https://arxiv.org/pdf/2612.42338v1#page=8)

두 모델의 차이가 어디서 벌어지는지도 볼 만하다. 엉뚱한 영상을 주면 두 모델의 loss는 5.47과 5.48로 거의 같아진다. 올바른 영상을 줬을 때 차이가 벌어진다. 저자들은 영상 속 로봇과 시점, 장면이 현재 관측과 잘 맞기 때문이라고 해석한다. 앞의 바구니 사례에서도 영상 속 gripper가 접시에서 오른쪽으로 향하는 모습이 단서가 되는 이유는 두 영상에서 접시와 바구니의 위치가 서로 대응하기 때문이다. 어느 요소가 얼마나 기여했는지까지 이 비교로 가려낼 수는 없다. [§4.3과 Table 2](https://arxiv.org/pdf/2612.42338v1#page=8)

별도의 rollout 실험에서는 twin video로 학습한 모델을 고정하고 7개 task에 각각 10개 seed를 써서 조건별로 한 번씩 실행했다. Agent가 만든 영상으로 41회, scripted expert가 해당 장면을 푼 동작을 다시 보여 주면 40회, agent의 영상에서 팔이 원위치로 돌아오는 부분을 자르면 37회 성공했다. Expert의 해답은 일반적인 실행 시점에는 구할 수 없는 참조 자료다. 이 해답을 줬을 때 한 번 덜 성공했다는 결과만 보면 학습 때 시연을 재생하다가 실행 때 agent가 만든 영상으로 바꾼 탓에 큰 손실이 생겼다고 보기는 어렵다. 여기서 조건마다 직접 실행한 70회와 앞서 action loss를 계산한 시연 70개는 서로 다른 질문에 답한다. [Table 3](https://arxiv.org/pdf/2612.42338v1#page=8)

Agent가 목표를 잘못 이해한 사례도 있다. 영상 준비 시간을 재기 위해 따로 고른 35개 장면 중 빵을 옮기는 한 장면의 첫 영상에서는 빵 두 개 중 하나만 옮겼다. 저자들은 영상을 다시 생성하고 새 세션을 시간 집계에 넣었다. 준비 시간의 중앙값은 1.7분이었다. 이 영상들로 실행 모델을 평가하지는 않았다. 프로그램이 스스로 정의한 조건을 통과한 뒤에도 그 조건이 지시 전체를 담았는지 확인할 일이 남는다. [Table 5와 Appendix B](https://arxiv.org/pdf/2612.42338v1#page=16)

### 실물에서 24회 성공하기까지

매 trial마다 실험자가 배치를 바꿨다. 그릇, 접시, 바구니 세 개와 학습 때 본 캔 하나를 항상 테이블에 두고 파란 캔의 목적지를 지정했다. 파란 캔은 테이블 위, 접시 위, 그릇 안에서 출발할 수 있었다. 매번 새 reference를 만들었다. 이 팔에서 사람 영상을 쓴 대조군 결과는 보고되지 않았다. [§4.4](https://arxiv.org/pdf/2612.42338v1#page=8) · [실험 절차](https://arxiv.org/pdf/2612.42338v1#page=17)

| Piper · 정면·손목 RGB · [Table 4](https://arxiv.org/pdf/2612.42338v1#page=9) | 빨간색·은색 캔 시연 | 파란 캔 성공 횟수 | Agent 준비 시간 중앙값 | 성공한 동작 시간 중앙값 |
| --- | ---: | ---: | ---: | ---: |
| 그릇 | 80 | 9/10 | 66초 | 11.6초 |
| 접시 | 56 | 8/10 | 72초 | 11.6초 |
| 바구니 | 80 | 7/10 | 95초 | 11.6초 |
| 전체 | 216 | 24/30 | 75초 | 11.6초 |

로봇이 익숙한 캔을 집어 올리거나 파란 캔을 엉뚱한 용기로 옮긴 적은 한 번도 없었다. 그래도 마지막에 캔이 목표 위치에 남아 있어야 한다는 조건을 여섯 번 충족하지 못했다. 논문은 여섯 번의 실패 원인을 세분하지 않았다. Agent 준비 시간은 전체 trial에서 59–176초, 팔의 동작 시간은 성공한 trial에서 10–14초였다. 팔이 멈춰 기다리는 inference 한 번에도 RTX PRO 6000 한 장에서 중앙값 2.2초가 걸렸다. 표의 중앙값 둘을 더하면 이 정지 시간이 빠지고 서로 다른 시도 집합에서 얻은 통계를 섞게 된다. [Table 4](https://arxiv.org/pdf/2612.42338v1#page=9) · [실행 설정](https://arxiv.org/pdf/2612.42338v1#page=17)

## 추가 분석

필자는 이 설계에서 캔이 어디로 가야 하는지를 보여 주는 reference와 지금 어디에 있는지를 알려 주는 카메라 관측을 분리한 방식을 가져오고 싶다.

**한계(저자).** 실행 중 reference가 고정돼 있어 바구니가 움직이면 policy가 이전 배치를 기준으로 짠 계획을 계속 따를 수 있다. [§5](https://arxiv.org/pdf/2612.42338v1#page=10)

**한계(필자의 판단).** 사람 영상과 twin video는 시점, 동작 주체, 현재 배치와의 일치 여부, 물리 검증 여부가 함께 달라져 Table 1의 차이에서 물리 검증의 기여만 분리하기 어렵다. [Appendix B](https://arxiv.org/pdf/2612.42338v1#page=16)

**확인 제안.** 배치 일치의 효과를 보려면 실행 모델을 고정한 채 해당 장면에서 검증한 영상과 같은 task의 다른 seed에서 검증한 영상을 번갈아 주고 목표 선택과 최종 성공 여부를 각각 기록할 수 있다.

### 관련 논문

- [WorldRUA가 삽입 경로의 여유 공간이 부족할 때 손목 카메라로 다시 확인하는 방법](/paper/p/2612.38306/)
- [WM-Horizon이 다시 관측하기 전까지 action chunk를 얼마나 실행할지 정하는 방법](/paper/p/2612.24268/)
