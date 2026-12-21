---
layout: paper-brief
nav_exclude: true
section: paper
title: "ManiCycle: Closing the Loop on Policy Self-Improvement with Weight Editing"
description: "ManiCycle edited an ACT gripper output after a missed release. Cup handovers rose from 2 to 10 of 13 paired starts. Why test on hardware after replay?"
paper_id: arxiv:2612.30834
permalink: /paper/p/2612.30834/
comment_id: paper-2612.30834
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Guangqi Jiang", "Guanxing Qu", "Ningyue Wang", "Mengyu Chen", "Jia Jia", "Huazhe Xu", "Xueyan Zou"]
affiliations: ["Tsinghua University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30834v1
aliases: ["ManiCycle", "Weight-Space Programming", "WSP", "Agent-guided DAgger", "Action Chunking with Transformers"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30834v1
  - label: Project and paired replays
    url: https://manicycle.github.io/
summary: "When an xArm gripper held on to a cup during handover, ManiCycle edited the policy that commanded it. The edited policy completed 10 of 13 handovers, up from 2 on the same starts."
summary_ko: "두 xArm이 컵을 주고받을 때 먼저 잡은 쪽이 손잡이를 놓지 않자 ManiCycle은 그 gripper에 명령을 내리는 policy의 가중치를 고쳤다. 같은 13개 시작 조건에서 컵을 넘겨 안정적으로 내려놓은 횟수가 2회에서 10회로 늘었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, contribution.system, artifact.policy, artifact.training-recipe, goal.success-improvement, release.demo-video]
featured_tags: [topic.agentic-robotics, modelname.act, task.handover, bench.libero, metric.real-robot-success-rate]
conditions:
  - label: "Coding agent · build and test the task and reset programs in a digital twin"
    source: "Fig. 1a, §III-A, pp. 3–4"
    tags: [methodrole.proposed-method, family.llm, system.code-as-policy, agent.code-generation, agent.tool-use, role.planner, role.verifier, transfer.real-to-sim, evalenv.simulation, action.policy-code, task.handover, armcount.bimanual, scenario.tabletop]
  - label: "Physical xArm · adapt the scripted teacher and collect verified demonstrations"
    source: "Fig. 1a–c, §§III-A–C, Eq. 1, §V-a, Appendix B"
    tags: [methodrole.proposed-method, system.code-as-policy, role.state-estimator, role.verifier, evalenv.real-robot, frame.world-frame, frame.camera-frame, frame.object-frame, task.grasping, task.handover, task.pick-and-place, collectionmethod.scripted-collection, collectionmethod.autonomous-collection, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, alignment.time-synchronized, dataquality.coverage, annotation.action-label, annotation.success-label, resourcerole.training-source, protocol.automated-scoring]
    sensors:
      - [modality.rgb-d, origin.measured, use.planner-input, stage.data-collection]
  - label: "Hardware ACT · fit 64-step absolute joint and gripper targets on verified episodes"
    source: "§III-B, Eqs. 1–2, p. 4"
    base_model: modelname.act
    tags: [methodrole.proposed-method, adapt.architecture-reuse, family.action-model, backbone.transformer, learning.imitation-learning, learning.behavior-cloning, mechanism.regression, objective.action-regression, objective.reconstruction, action.joint-position, action.gripper-command, execution.action-chunking, split.episode-split, datasource.robot-demonstrations, datasource.real-world-data, dataunit.episode]
  - label: "ACT deployment and weight edits · compare action predictions on recorded inputs"
    source: "§§III-C–D, Eq. 4, pp. 4–5"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, agent.self-verification, probe.error-analysis, action.gripper-command, dataunit.trajectory]
  - label: "LIBERO · two rounds of task-specific ACT updates on development starts, 372 held-out tests"
    source: "§IV, Table II, Figs. 3–4 and 8–12, Appendix A"
    base_model: modelname.act
    tags: [methodrole.proposed-method, learning.imitation-learning, trainstage.fine-tuning, agent.failure-recovery, collectionmethod.policy-rollouts, datasource.simulation-data, evalenv.simulation, bench.libero, execution.closed-loop, exposure.held-out, evalcoverage.multi-task-evaluation, task.grasping, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO · initial ACT and ACT with extra random-start demonstrations"
    source: "Table II, §IV-C, 372 common starts"
    tags: [methodrole.baseline, modelname.act, learning.imitation-learning, datasource.robot-demonstrations, evalenv.simulation, bench.libero, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO · CaP-X programs across three rounds and RATs with reusable skills"
    source: "Table II and §§IV-A–B"
    tags: [methodrole.baseline, system.code-as-policy, action.policy-code, agent.code-generation, evalenv.simulation, bench.libero, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
  - label: "Physical xArm · initial ACT before editing, 13 paired starts per task"
    source: "§V-a and Fig. 7a"
    tags: [methodrole.baseline, modelname.act, learning.imitation-learning, evalenv.real-robot, task.handover, task.pick-and-place, execution.action-chunking, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Two xArms · edit ACT for cup handover and stable placement on 13 matched starts"
    source: "Fig. 2a, §§III-B–D, Figs. 5a, 6 and 7a, §V-a"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, task.grasping, task.handover, scenario.multi-stage, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Two xArms · fine-tune for handover with verified scripted takeovers"
    source: "§III-D-a, Eq. 3 and §V-a, pp. 6–7. No separate success rate in Fig. 7"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, task.handover, trainstage.fine-tuning, learning.imitation-learning, resourcerole.fine-tuning-source, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.scripted-collection]
  - label: "Single xArm · edit ACT to place a bowl on a plate, 13 matched starts"
    source: "Fig. 2b, §III-B, Figs. 5b and 7a, §V-a"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, task.grasping, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Physical LeRobot SO-101 · initial ACT at 20, 40 or 60 demonstrations"
    source: "§III-B, §V-b and Fig. 7"
    tags: [methodrole.baseline, modelname.act, evalenv.real-robot, armcount.single-arm, task.grasping, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical LeRobot SO-101 · edit the 20- and 40-demo policies, 85-second limit"
    source: "§III-B, §V-b, Figs. 5c, 6 and 7, separate batches of 13 trials"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, task.grasping, task.insertion, scenario.multi-stage, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.temporal-ensembling, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.policy-frequency]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Physical LeRobot SO-101 · fine-tune on nine original demos and edit the 60-demo policy, 90-second limit"
    source: "§III-B, §V-b and Fig. 7, separate batches of 13 trials"
    base_model: modelname.act
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, task.grasping, task.insertion, trainstage.fine-tuning, datasource.robot-demonstrations, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.temporal-ensembling, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.30834/images/manicycle-overview.png
    alt:
      en: "A coding agent connects simulation checks, verified teacher demonstrations, ACT deployment and two ways of updating ACT."
      ko: "Coding agent가 simulation 검사, teacher 시연 수집, ACT 실행, 두 가지 policy 수정 방식을 연결한다."
    caption:
      en: "Start at the lower right with a failed rollout. Follow the orange path to an edited action head or the blue path back through the demonstration pool. Both return to the same verifier. The unattended setup shown here is the xArm workflow."
      ko: "오른쪽 아래에서 실패한 rollout을 따라가 보자. 주황색 경로는 action head를 직접 고치고 파란색 경로는 시연을 더해 다시 학습한다. 같은 verifier가 결과를 판정한다. 그림의 무인 운용 범위는 xArm 실험에 해당한다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.30834v1#page=1
  - image: /paper/p/2612.30834/images/cup-and-bowl.png
    alt:
      en: "Two xArms grasp and release a cup on the left. On the right one arm releases a bowl over a plate."
      ko: "왼쪽은 두 xArm이 컵을 잡고 넘기는 장면이고 오른쪽은 한 팔이 접시 위에 그릇을 놓는 장면이다."
    caption:
      en: "Compare the bottom pair in panel a. In both images the receiving gripper has reached the cup. Check whether the fingers on the other handle open. The matrices in the middle are schematic."
      ko: "패널 a의 아래 두 장에서 받는 쪽은 모두 컵에 닿았다. 반대편 손잡이를 쥔 손가락이 벌어지는지 비교해 보자. 가운데 행렬은 개념도다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.30834v1#page=3
  - image: /paper/p/2612.30834/images/libero-paired-rollouts.png
    alt:
      en: "Paired LIBERO trials show a pan above a burner, a bowl crossing a tray rim and a stove knob at two different angles."
      ko: "LIBERO의 같은 시작 조건에서 팬을 내리는 동작, 그릇이 쟁반 턱을 넘는 동작, 다이얼을 돌린 각도를 비교한다."
    caption:
      en: "Read the step number above each pair against the first success below it. The stove images in panel c are from step 432. The updated policy first passes the test three steps later."
      ko: "각 쌍 위의 촬영 step과 아래의 최초 성공 step을 비교해 보자. 패널 c의 다이얼 사진은 432 step에서 찍었다. 수정된 policy가 성공 조건을 처음 만족한 것은 세 step 뒤다."
    locator: "Fig. 12 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.30834v1#page=15
  - image: /paper/p/2612.30834/images/hardware-success.png
    alt:
      en: "Blue and orange bars compare initial and updated ACT for complete handovers, bowl placements and coin insertions, with coin grasp rates on the right."
      ko: "파란색은 초기 ACT, 주황색은 수정 후 ACT다. 왼쪽은 컵 전달과 그릇 놓기, 동전 삽입 완료율이고 오른쪽은 동전 파지 성공률이다."
    caption:
      en: "Compare Coin 20 across the two panels. The edited policy grasped eight coins and deposited five in 13 trials. The number below each pair counts training demonstrations. Each bar represents 13 trials."
      ko: "두 패널의 Coin 20을 비교하면 수정한 policy가 13회 중 8회 동전을 잡고 5회 삽입했다. 가로축의 숫자는 학습에 쓴 시연 수다. 막대 하나마다 13회씩 시험했다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.30834v1#page=7
---

## At a Glance

- **Problem.** A failed handover can mean the robot approached the wrong place or that it held the right handle too long. A single failure label gives little guidance on what to change.
- **Contribution.** ManiCycle has a coding agent build a teacher, collect verified demonstrations and train a local robot policy. Between trials the agent inspects failures and tests changes.
- **Novelty.** The agent can ask the teacher for a new example or directly edit the weights that produce a suspect command. It checks the edit on saved observations before trying it on the robot.
- **Evidence.** On two physical xArms, editing raised complete cup handovers from 2 to 10 on 13 paired starts. Across 372 held-out LIBERO starts, two rounds of updates raised success from 64.52% to 84.68%.
- **Limitation.** Both kinds of update contribute to the LIBERO result. The hardware protocol also varies by task. Coin insertion used separate batches, and the best result combined fine-tuning with a weight edit.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### When both grippers have a good grip

At 37 seconds in the authors’ example, the two xArms hold opposite handles of a cup. At 47 seconds the first arm has handed over the load. At 64.8 seconds the second has set the cup down. Those timestamps describe one successful run. They also show why the right gripper command depends on the stage of the task. Opening the first gripper too early could drop the cup. Keeping it closed through the transfer prevents the other arm from carrying the cup away. [Fig. 5a, p. 6](https://arxiv.org/pdf/2612.30834v1#page=6)

The initial policy sometimes kept that gripper closed. To understand how the agent located the problem, start with what it had before the first failure. It had a program that could already perform the transfer on some starts, a record of what that program had commanded and an independent way to tell when the task was complete. [§§III-A–D, pp. 3–4](https://arxiv.org/pdf/2612.30834v1#page=3)

### What the teacher can see

A task specifies a goal, a distribution of starting conditions, a test of completion and a condition the scene must meet after reset. The agent writes separate programs to perform the task and to restore the scene. The first program becomes the **teacher** that supplies demonstrations. It builds a digital twin of the workstation and samples trajectories for both arms across several layouts, checking their clearance from each other and the table. On the robot, the controller also checks for collisions with the cameras and the arm itself. The agent tests one motion segment at a time. If reaching toward an object blocks the camera, it can move an intermediate waypoint and retest the approach. [§III-A, pp. 3–4](https://arxiv.org/pdf/2612.30834v1#page=3)

When a mesh with physical dimensions is available, FoundationPose uses RGB-D, an object mask and the mesh to find the object pose in camera coordinates. The teacher then transforms that pose into workstation coordinates using the camera calibration. A grasp defined relative to a handle can now move with the cup. The reference workflow requires more than 20% success on predefined starts and a passing reset check before batch collection. That threshold allows a teacher that still fails quite often. [§III-A, p. 4](https://arxiv.org/pdf/2612.30834v1#page=4)

Each attempt has to pass two more tests to become a demonstration. For handover, the receiving gripper must take the cup and place it stably. The recording must also pass quality checks. The system keeps interrupted attempts, failed trials and resets in the history so the agent can inspect them later. Only verified task trajectories supply the initial action targets. This distinction matters for a handover. A reset that takes the cup back could otherwise teach the opposite motion. [Eqs. 1–2 and §III-C](https://arxiv.org/pdf/2612.30834v1#page=4)

### How the robot learns when to let go

The student is **Action Chunking with Transformers (ACT)**. It reads RGB images, measured joint positions and gripper openings. For the cup it gets one external view and a view from each wrist. For the bowl it gets an overhead image and the active wrist image. The teacher uses object poses to create demonstrations. The published ACT input list contains neither those poses nor tactile readings. [§III-B, p. 4](https://arxiv.org/pdf/2612.30834v1#page=4)

Each forward pass predicts 64 successive sets of absolute joint and gripper targets. The hardware output has shape 64 × 16 for the two arms, 64 × 8 for the single arm placing a bowl and 64 × 6 for the SO-101 picking up a coin. The authors group training and validation data by episode or collection session and compute normalization statistics on the training split. [§III-B](https://arxiv.org/pdf/2612.30834v1#page=4)

The action reconstruction loss compares each normalized prediction with the corresponding demonstration. At each step it sums the absolute errors over the target coordinates and multiplies by a weight chosen for that position in the chunk. It adds those terms across all valid steps and divides by the action dimension times the sum of valid weights. If the episode ends just after the cup lands, the authors truncate or mask the remaining targets so the first actions of the next episode cannot enter the loss. The same rule applies at gaps in the recording. [Eq. 2, p. 4](https://arxiv.org/pdf/2612.30834v1#page=4)

Before deployment, recorded inputs must produce matching commands in the training and robot software, including conversion back to physical targets. During a trial the local controller runs the policy on live observations. The SO-101 uses one RGB view and proprioception. At 10 Hz it averages up to 40 predictions for the current step from overlapping chunks. The paper leaves the xArm observation interval and the number of steps executed before a fresh prediction unspecified. The coding agent reviews the run between attempts. [§III, p. 3](https://arxiv.org/pdf/2612.30834v1#page=3) · [§§III-B–C](https://arxiv.org/pdf/2612.30834v1#page=4)

### Which part of a missed release can an edit fix?

The log pairs observations with proposed commands, commands actually sent, the measured start and the outcome. The agent compares a failure with nearby successes and looks for the first visible difference. Figure 2a shows two places to look. In the top pair the original gripper stops short of the handle. In the bottom pair both arms have reached the cup, but the giving gripper stays closed. The agent traced the missed release to the ACT output for the giving gripper and used successful teacher commands as a reference for the edit. [Fig. 2a](https://arxiv.org/pdf/2612.30834v1#page=3) · [§III-D](https://arxiv.org/pdf/2612.30834v1#page=4)

{% assign transfer = page.figures[1] %}{% include paper-figure.html figure=transfer lang="en" %}

The **action head** converts a decoder feature vector h into a set of normalized targets. For an edit to output row j and its bias, the change on the same h is Δwⱼᵀh + Δbⱼ. A bias change shifts that command by the same amount every time. A row change can have different effects when h encodes lifting and when it encodes transfer. This gives the agent a testable question for **weight-space programming (WSP)**. Can it change the release command while preserving the earlier grasp? The figure sketches a row and bias. The paper gives no numerical edit that would reproduce the result. [Fig. 1d](https://arxiv.org/pdf/2612.30834v1#page=1) · [Eq. 4](https://arxiv.org/pdf/2612.30834v1#page=4)

The agent reloads the edited checkpoint and replays the stored inputs to check how the command changed. Whatever the new command, the recording still shows the original cup motion. Once the giving gripper opens on the robot, the next camera image and gripper reading can change. In the subsequent physical trial the giving gripper released the cup to the receiver. The verifier still required stable placement before counting a success. The reset program then used the measured final state to restore the scene, and a separate check tested whether the next start was valid. [§§III-C–D, pp. 4–5](https://arxiv.org/pdf/2612.30834v1#page=4)

### When another demonstration is useful

A missed handle at an unfamiliar cup pose can call for a different intervention. The agent can restore the state and relevant history near the first deviation, where possible, and let the teacher take over. On hardware it can also recreate the measured starting condition and run the teacher again. This is the **DAgger** idea of asking for supervision where the learner actually gets into difficulty. Verified new successes join the original demonstrations. A copy of the parent checkpoint trains on the enlarged set. The original stays available for comparison. If the discrepancy comes from sensing or command execution, the agent can repair that interface or keep the parent. [§III-D, Eq. 3](https://arxiv.org/pdf/2612.30834v1#page=4)

The agent can also try both changes from the same parent or combine them. On a single task the interventions can appear in different rounds. On LIBERO L37 the initial policy closed the fingers beside a bowl rim. After targeted fine-tuning, the R2 policy lifted the bowl from the microwave on start 91 and first satisfied the task at step 429. Figure 4a then shows a weight edit between R2 and R3 improving the pinch. These examples describe two stages of development. They do not establish that one rollout received both corrections. [Fig. 8b](https://arxiv.org/pdf/2612.30834v1#page=11) · [Fig. 4a](https://arxiv.org/pdf/2612.30834v1#page=5)

## Evidence

### What changed on the same 372 simulated starts?

The authors chose 15 LIBERO-90 tasks and two LIBERO-Spatial tasks. They diagnosed failures and selected checkpoints on development starts, then froze each selected policy before evaluation. All methods faced the same 372 test starts. A run passed if the simulator’s task-specific test became true within 600 control steps, or 30 seconds at 20 Hz. The overall rate pools starts across tasks, giving more weight to tasks with more starts. [§IV-A and Table II](https://arxiv.org/pdf/2612.30834v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.30834v1#page=11)

| LIBERO method | What changed | Success on 372 starts |
| --- | --- | --- |
| ACT, R1 | Initial demonstrations | 240/372 · 64.52% |
| ACT+Rand | Extra demonstrations from random starts | 276/372 · 74.19% |
| ManiCycle, R2 | One round of updates | 296/372 · 79.57% |
| ManiCycle, R3 | Second round with per-task selection | 315/372 · 84.68% |
| CaP-X, R1 → R2 → R3 | Revise the control program | 13.98% → 40.86% → 58.87% |
| RATs | Revise the initial program using a skill library | 37.63% |

For the second update the agent tried candidates against each task’s R2 parent on development starts. For each candidate it subtracted the number of lost successes from the number of recovered failures. It chose the largest positive net gain and retained the parent when none improved. Eight of the 17 tasks adopted a new checkpoint. On the held-out starts, R3 recovered 22 failures and lost three earlier successes, a net gain of 19 out of 372 or 5.11 percentage points. The first update had gained 56. Counting reversals explains how a new checkpoint can have a higher success rate and still lose a previously reliable motion. [Eq. 5](https://arxiv.org/pdf/2612.30834v1#page=5) · [§IV-C](https://arxiv.org/pdf/2612.30834v1#page=6)

Adding random demonstrations alone gained 36 successes over R1. R3 gained a further 39 over ACT+Rand, or 10.48 percentage points using the counts before rounding. The ACT+Rand count follows from its rate and denominator. The authors report the three ManiCycle counts on their project page. Table II compares whole update procedures. It gives no matched budget for extra trajectories or candidate trials that would isolate the value of selecting demonstrations or directly editing weights. [Table II](https://arxiv.org/pdf/2612.30834v1#page=5) · [Authors’ counts](https://manicycle.github.io/#results)

### Why a successful example can coexist with a lower task score

For L39, turning off a stove, the dial angles at step 432 on start 69339334 were 0.229 radians for R1 and 0.005 for R3. After targeted fine-tuning, R3 first met the task condition at step 435. R1 never did within 600 steps. Across all L39 starts, however, ACT+Rand led R3 by 70% to 60%. This was the only task where random augmentation led. A different baseline won on L49, where the robot had to put a tomato sauce can into a basket. CaP R3 solved all 20 starts and ManiCycle R3 solved 13. [Fig. 12c](https://arxiv.org/pdf/2612.30834v1#page=15) · [Fig. 9b](https://arxiv.org/pdf/2612.30834v1#page=12) · [§IV-B–C](https://arxiv.org/pdf/2612.30834v1#page=6)

{% assign libero = page.figures[2] %}{% include paper-figure.html figure=libero lang="en" %}

The pass condition matters too. On L21 the edited policy lowered the pan onto the burner and passed at step 595, yet both policies knocked over the moka pot. In a supplementary S08 example the bowl placement condition first held at step 501, held intermittently through 508 and was false at 600. This start was outside Table II. Initial ACT already passed every S08 start in the main comparison. [Fig. 12a](https://arxiv.org/pdf/2612.30834v1#page=15) · [Supplementary starts](https://arxiv.org/pdf/2612.30834v1#page=16)

### How often did the physical robots finish?

The authors checked the measured starts before pairing xArm trials. On the SO-101, each policy got its own batch of 13 trials and the authors verified deposits on video. For these three tasks designed by the authors, the table counts full completions. Gains in percentage points (pp) use counts before rounding. [§V, pp. 6–7](https://arxiv.org/pdf/2612.30834v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7) · [Coin trials](https://manicycle.github.io/#run-recording)

| Robot and task | Update and protocol | Initial ACT → updated | Gain |
| --- | --- | --- | --- |
| Two xArms, cup transfer and placement | WSP, paired | 2/13 → 10/13 | 61.54 pp |
| Single xArm, bowl on plate | WSP, paired | 9/13 → 11/13 | 15.38 pp |
| SO-101, coin, 20 demos | WSP, 85 s | 0/13 → 5/13 | 38.46 pp |
| SO-101, coin, 40 demos | WSP, 85 s | 7/13 → 12/13 | 38.46 pp |
| SO-101, coin, 60 demos | Fine-tuning and WSP, 90 s | 12/13 → 13/13 | 7.69 pp |

{% assign hardware = page.figures[3] %}{% include paper-figure.html figure=hardware lang="en" %}

With 20 demonstrations the edited policy grasped the coin in eight trials and deposited it in five. A post hoc score awarding half for lifting and half for insertion gives (8 + 5) / 26 = 50%. Full success was 38.5%. With 40 demonstrations the policy grasped all 13 coins and lost one after lift-off. An operator recovered and replaced the dropped coin after the next two successful insertions. For the 60-demo policy the agent fine-tuned on nine of the original demonstrations and edited the action head. That group also had five extra seconds. [§V-b and Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7)

The authors base the unattended-operation entry in Table I on the two configured xArm tasks. They also tested teacher takeovers for handover, but Figure 7 gives no separate handover rate for that branch. The increase from 15.4% to 76.9% compares the initial policy with the edited one. It leaves open which repair would have worked best given the same time on the robot. [Table I](https://arxiv.org/pdf/2612.30834v1#page=2) · [§V-a](https://arxiv.org/pdf/2612.30834v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.30834v1#page=16)

## Further Analysis

For release errors, a useful design choice is to predict which command should change on a saved observation and then track both recovered and lost starts after the robot moves. [Eqs. 4–5](https://arxiv.org/pdf/2612.30834v1#page=4)

**Limitation (my reading).** The handover result combines different ways the edited policy could have succeeded, including reaching the handle and releasing it, so the eight additional completions cannot all be attributed to release timing. [Fig. 2a](https://arxiv.org/pdf/2612.30834v1#page=3) · [Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7)

**Proposed check.** From the same ACT checkpoint, give a gripper-only edit and a teacher-correction run equal robot time, then test both on fresh paired starts and record handle contact, release after the receiver takes hold and stable placement separately.

### Related Papers

- [ENPIRE fixes reset and scoring before searching for a better policy](/paper/briefs/enpire/). Compare how a person helps define the verifier with the checks ManiCycle runs before collecting demonstrations.
- [Cléo asks the teacher to correct a student in simulation](/paper/p/2612.07934/). Compare where the correction is collected when a real cup appears outside the expected range.
- [WISP writes a hand policy from the task and hand model](/paper/p/2612.29333/). Its first network precedes the first attempt. ManiCycle starts editing after ACT has learned from demonstrations.
- [WorldEdit tests a joint remapping against recorded motion](/paper/p/2612.21440/). Its world model predicts subsequent states, while ManiCycle checks the command on a fixed observation.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 컵을 넘기는 데 실패해도 손잡이까지 제대로 접근하지 못했을 때와 손잡이를 잡고도 놓지 않았을 때는 고칠 동작이 다르다. 성공과 실패만 기록하면 이 차이를 알기 어렵다.
- **기여.** ManiCycle의 coding agent는 시연을 만드는 프로그램을 짜고, 검증한 시연으로 로봇에서 실행할 policy를 학습한다. 매 시행이 끝나면 실패 과정을 살펴보고 수정안을 시험한다.
- **Novelty.** 실패한 조건에서 시연을 더 받을 수도 있고, 문제가 생긴 명령을 출력하는 가중치를 직접 고칠 수도 있다. 가중치를 바꾸면 저장해 둔 관측을 다시 입력해 예상대로 명령이 달라졌는지 먼저 확인한다.
- **검증.** 실물 xArm 두 대가 같은 13개 시작 조건에서 컵을 넘기고 내려놓는 데 성공한 횟수가 2회에서 10회로 늘었다. 별도로 LIBERO의 평가용 시작 조건 372개에서는 두 차례 수정 후 success rate가 64.52%에서 84.68%로 올랐다.
- **한계.** LIBERO 결과에는 두 가지 수정 방식이 모두 들어 있다. 실물에서도 과제에 따라 평가 조건이 다르다. 동전 삽입은 policy마다 따로 13회씩 시험했고 최고 성적에는 fine-tuning과 가중치 수정을 함께 썼다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 두 팔이 모두 컵을 잘 잡았는데 왜 실패할까

저자들이 공개한 성공 사례에서 37초가 되면 두 xArm이 컵 양쪽에 달린 손잡이를 하나씩 쥐고 있다. 47초에는 먼저 잡았던 팔이 컵을 넘겼고, 64.8초에는 받은 팔이 컵을 내려놓았다. 이 시간은 성공한 한 번의 실행을 따라가며 잰 값이다. 같은 gripper라도 지금 어느 단계에 있느냐에 따라 내려야 할 명령이 달라진다. 먼저 잡은 쪽이 너무 일찍 열리면 컵을 떨어뜨릴 수 있다. 반대로 컵을 넘길 때까지 계속 닫혀 있으면 다른 팔이 컵을 가져갈 수 없다. [Fig. 5a, 6쪽](https://arxiv.org/pdf/2612.30834v1#page=6)

초기 policy에서는 실제로 컵을 넘길 때 먼저 잡은 쪽이 손잡이를 놓지 않는 일이 생겼다. Agent는 어떻게 원인을 찾았을까? 첫 실패를 관찰하기 전부터 세 가지 단서가 있었다. 일부 시작 조건에서 이미 컵을 넘길 수 있는 프로그램이 있었고, 이 프로그램이 성공했을 때 어떤 명령을 내렸는지 기록이 남아 있었다. 과제를 끝냈는지 독립적으로 판정하는 절차도 있었다. [§§III-A–D, 3–4쪽](https://arxiv.org/pdf/2612.30834v1#page=3)

### Teacher는 손잡이의 위치를 어떻게 알까

과제를 정의할 때는 목표, 시작 조건의 분포, 성공 판정 기준, reset 후 장면이 만족해야 할 조건을 정한다. Agent는 과제를 수행하는 프로그램과 장면을 원상태로 되돌리는 프로그램을 따로 작성한다. 그중 과제를 수행하면서 시연을 만드는 프로그램을 **teacher**라고 부른다. 작업대와 물체의 형상을 simulation에 옮긴 **digital twin**에서 물체 배치를 바꿔 가며 양팔의 경로를 따라가 본다. 두 팔이 서로 얼마나 가까워지는지, 탁자와 간격이 충분한지 검사한다. 실물에서는 controller가 카메라와의 충돌이나 로봇 자체의 간섭도 확인한다. 동작은 한 구간씩 시험한다. 손잡이로 접근하는 동안 팔이 카메라를 가린다면 중간 경유점을 바꿔 그 구간만 다시 시험할 수 있다. [§III-A, 3–4쪽](https://arxiv.org/pdf/2612.30834v1#page=3)

실제 크기를 아는 물체의 3D mesh가 있으면 FoundationPose가 RGB-D 영상, 물체 영역을 표시한 mask, mesh를 이용해 카메라 좌표계에서 물체의 위치와 자세를 구한다. Teacher는 카메라 보정값을 이용해 이 위치와 자세를 작업대 좌표계로 옮긴다. 손잡이를 기준으로 잡을 위치를 지정해 두면 컵이 움직였을 때 목표 위치도 그만큼 따라간다. 논문이 제시한 절차에서는 미리 정한 시작 조건에서 teacher의 success rate가 20%를 넘고 reset 검사도 통과하면 시연을 모으기 시작한다. 이 시점에는 teacher도 꽤 자주 실패할 수 있다. [§III-A, 4쪽](https://arxiv.org/pdf/2612.30834v1#page=4)

그래서 매번 실행이 끝날 때마다 두 가지를 더 확인한다. 컵을 전달하는 과제라면 받는 쪽이 컵을 넘겨받아 안정적으로 내려놓아야 한다. 기록 품질 검사도 통과해야 한다. 도중에 중단된 시도와 실패 기록, reset 과정은 나중에 원인을 살펴볼 수 있도록 이력에 보관한다. 초기 학습에 쓸 목표 동작은 두 검사를 통과한 시연에서만 가져온다. 컵을 원위치로 되돌리는 reset까지 섞이면 방금 넘긴 컵을 반대로 가져오는 동작도 학습할 수 있기 때문이다. [식 1–2와 §III-C](https://arxiv.org/pdf/2612.30834v1#page=4)

### 어느 순간에 놓아야 하는지 ACT가 배우는 과정

시연을 보고 동작을 배우는 모델은 **Action Chunking with Transformers(ACT)**다. RGB 영상, 측정한 관절 위치, gripper가 벌어진 정도를 입력받는다. 컵을 넘길 때는 외부 카메라 한 대와 양쪽 손목 카메라에서 영상을 받는다. 한 팔로 그릇을 옮길 때는 위에서 내려다보는 카메라와 동작하는 팔의 손목 카메라를 쓴다. Teacher가 시연을 만들 때 쓴 물체 위치·자세나 촉각값은 논문에 제시된 ACT 입력에 포함되지 않는다. [§III-B, 4쪽](https://arxiv.org/pdf/2612.30834v1#page=4)

ACT는 앞으로 64 step 동안 관절과 gripper가 도달해야 할 절대 위치를 예측한다. 이 묶음이 **action chunk**다. 실물에서 출력의 크기는 양팔로 컵을 넘길 때 64 × 16, 한 팔로 그릇을 놓을 때 64 × 8, SO-101이 동전을 집어 투입구에 넣을 때 64 × 6이다. 학습용과 검증용 자료는 episode나 수집 세션 단위로 나누고 정규화에 쓸 통계는 학습 자료에서 구한다. [§III-B](https://arxiv.org/pdf/2612.30834v1#page=4)

논문의 action reconstruction loss는 정규화한 예측값과 시연에 기록된 목표값의 차이를 줄인다. 먼저 시점마다 모든 출력 좌표의 절대 오차를 더한다. 이 합에 chunk 안의 순서에 따라 정한 가중치를 곱해 유효한 시점 전체에 대해 더한다. 마지막으로 출력 차원 수와 유효한 가중치 합을 곱한 값으로 나눈다. 예컨대 컵을 내려놓은 직후 episode가 끝나 64 step을 다 채울 수 없다면, 다음 episode의 첫 동작이 학습 목표로 섞이지 않도록 남은 구간을 자르거나 mask로 제외한다. 기록이 끊긴 곳도 마찬가지다. [식 2, 4쪽](https://arxiv.org/pdf/2612.30834v1#page=4)

실물에 올리기 전에는 같은 기록을 학습 코드와 로봇 실행 코드에 각각 입력한다. 정규화한 값을 실제 목표 위치로 환산하고 chunk를 실행하는 과정까지 거쳐 같은 명령이 나오는지 확인한다. 시행 중에는 로봇의 controller가 실시간 관측을 받아 policy를 실행한다. SO-101은 RGB 영상 한 장과 로봇 자체의 상태를 입력받는다. 10 Hz로 동작하면서 이전에 예측한 chunk 중 현재 시점에 해당하는 값들을 최대 40개까지 모아 평균한다. xArm에서 관측을 다시 읽는 주기와 한 번 예측한 뒤 몇 step을 실행하는지는 논문에 명시되지 않았다. Coding agent가 실행 과정을 검토하는 시점은 한 시행이 끝나고 다음 시행에 들어가기 전이다. [§III, 3쪽](https://arxiv.org/pdf/2612.30834v1#page=3) · [§§III-B–C](https://arxiv.org/pdf/2612.30834v1#page=4)

### 컵을 놓지 않았을 때 가중치의 어느 부분을 고칠까

시행 기록에는 관측, policy가 제안한 명령, 실제로 보낸 명령, 측정한 시작 상태, 최종 결과가 함께 남는다. Agent는 비슷한 조건에서 성공한 기록과 실패한 기록을 나란히 놓고 처음 차이가 드러나는 시점을 찾는다. Fig. 2a 위쪽을 보면 원래 gripper가 손잡이에 닿기도 전에 멈춘다. 아래쪽에서는 두 팔 모두 컵에 도달했지만 먼저 잡은 쪽이 손잡이를 놓지 않는다. Agent는 컵을 넘겨주는 쪽 gripper의 명령을 결정하는 ACT 출력을 찾고, teacher가 성공했을 때 내린 명령을 수정의 기준으로 삼았다. [Fig. 2a](https://arxiv.org/pdf/2612.30834v1#page=3) · [§III-D](https://arxiv.org/pdf/2612.30834v1#page=4)

{% assign transfer = page.figures[1] %}{% include paper-figure.html figure=transfer lang="ko" %}

ACT의 **action head**는 decoder가 만든 특징 벡터 h를 받아 정규화된 목표값으로 바꾼다. 출력 j에 해당하는 가중치 행과 bias만 바꾸면 같은 h에서 출력의 변화량은 Δwⱼᵀh + Δbⱼ다. Bias를 고치면 어느 시점에나 같은 값만큼 명령이 바뀐다. 반면 가중치 행을 고치면 컵을 들어 올릴 때와 넘길 때 h가 다른 만큼 명령도 서로 다르게 바뀔 수 있다. 이처럼 가중치를 직접 편집하는 **weight-space programming(WSP)**을 적용할 때는 한 가지를 구체적으로 확인할 수 있다. 앞에서 손잡이를 쥐는 동작을 유지하면서 넘기는 순간의 명령만 원하는 방향으로 바꿀 수 있을까? 그림에는 행과 bias가 표시돼 있지만, 저자들은 같은 수정을 재현할 가중치 변화량을 숫자로 공개하지 않았다. [Fig. 1d](https://arxiv.org/pdf/2612.30834v1#page=1) · [식 4](https://arxiv.org/pdf/2612.30834v1#page=4)

Agent는 수정한 checkpoint를 다시 불러와 저장한 관측을 순서대로 입력하고 명령이 어떻게 바뀌는지 확인한다. 여기서 어떤 명령을 새로 예측해도 녹화 영상 속 컵은 이전과 똑같이 움직인다. 반면 실제 로봇이 gripper를 열면 다음에 들어오는 카메라 영상과 gripper 측정값부터 달라질 수 있다. 수정 후 실물 시행에서는 컵을 먼저 잡은 gripper가 열려 반대편으로 컵이 넘어갔다. 성공 여부를 판정하는 verifier는 컵을 안정적으로 내려놓은 것까지 확인해야 성공으로 셌다. 그다음 reset 프로그램은 마지막으로 측정한 상태에서 출발해 장면을 되돌렸다. 다음 시행의 시작 조건을 만족하는지도 별도로 검사했다. [§§III-C–D, 4–5쪽](https://arxiv.org/pdf/2612.30834v1#page=4)

### 시연을 한 번 더 받는 편이 나을 때

처음 보는 자세로 놓인 컵에서 손잡이를 놓쳤다면 다른 방법도 있다. 실패가 처음 드러난 시점의 상태와 그전 이력을 복원할 수 있다면 그 지점부터 teacher가 이어받는다. 실물에서는 실패했을 때 측정한 시작 상태를 다시 만들고 teacher로 처음부터 시도할 수도 있다. 학습 중인 policy가 직접 도달해 어려움을 겪은 조건에 맞춰 시연을 요청한다는 점이 **DAgger**에서 가져온 발상이다. 새 시연 중 성공과 기록 품질 검사를 통과한 것만 기존 시연에 더한다. 원래 checkpoint는 비교를 위해 남겨 두고 복사본을 늘어난 자료로 fine-tuning한다. 원인이 센서나 명령 전달 과정에 있다면 해당 인터페이스를 고칠 수도 있고, 기존 policy를 그대로 쓸 수도 있다. [§III-D, 식 3](https://arxiv.org/pdf/2612.30834v1#page=4)

같은 checkpoint에서 두 방법을 각각 시험하거나 둘을 함께 적용할 수도 있다. 한 과제에서도 수정 단계마다 다른 방법을 쓸 수 있다. LIBERO L37에서는 초기 policy가 그릇 가장자리를 비껴서 손가락을 닫았다. 실패 조건에 맞춘 시연으로 추가 학습한 R2는 시작 조건 91에서 전자레인지 위의 그릇을 들어 올렸고 429번째 step에 처음 성공했다. 이어 Fig. 4a에는 R2에서 R3로 갈 때 가중치를 고쳐 그릇 가장자리를 양쪽에서 집게 된 모습이 나온다. 두 그림은 같은 과제를 개선해 간 서로 다른 단계를 보여 준다. 한 시행에 두 수정이 모두 적용됐다고 판단할 근거는 없다. [Fig. 8b](https://arxiv.org/pdf/2612.30834v1#page=11) · [Fig. 4a](https://arxiv.org/pdf/2612.30834v1#page=5)

## 검증 결과

### Simulation에서 시작 조건 372개를 고정하면 무엇이 달라질까

저자들은 LIBERO-90에서 15개, LIBERO-Spatial에서 2개 과제를 골랐다. 실패 원인을 찾고 checkpoint를 선택하는 데는 개발용 시작 조건을 따로 썼다. 선택을 마친 policy는 가중치를 고정하고 모든 방법에 공통인 372개 시작 조건에서 평가했다. 600 control step 안에 simulator가 정한 과제별 성공 조건을 한 번이라도 만족하면 성공이다. 제어 주파수가 20 Hz이므로 30초에 해당한다. 전체 success rate는 모든 시작 조건의 결과를 합쳐 계산했다. 따라서 시작 조건이 많은 과제일수록 전체 결과에 더 큰 영향을 준다. [§IV-A와 Table II](https://arxiv.org/pdf/2612.30834v1#page=5) · [부록 A](https://arxiv.org/pdf/2612.30834v1#page=11)

| LIBERO 비교 대상 | 바꾼 부분 | 시작 조건 372개에서의 성공 |
| --- | --- | --- |
| ACT, R1 | 초기 시연으로 학습 | 240/372 · 64.52% |
| ACT+Rand | 무작위 시작 조건의 시연 추가 | 276/372 · 74.19% |
| ManiCycle, R2 | 한 차례 수정 | 296/372 · 79.57% |
| ManiCycle, R3 | 두 번째 수정 후 과제별로 선택 | 315/372 · 84.68% |
| CaP-X, R1 → R2 → R3 | 제어 프로그램 수정 | 13.98% → 40.86% → 58.87% |
| RATs | 저장한 skill을 꺼내 초기 프로그램 수정 | 37.63% |

두 번째 수정에서는 과제마다 R2를 기준으로 개발용 시작 조건에서 후보들을 시험했다. 새로 성공한 횟수에서 기존 성공을 잃은 횟수를 뺀 뒤 순증가가 가장 큰 후보를 골랐다. 이 값이 양수인 후보가 없으면 R2를 유지했다. 17개 과제 중 8개에서 새 checkpoint를 채택했다. 별도로 남겨 둔 평가용 시작 조건에서는 R3가 기존 실패 22건을 성공으로 바꾸고 기존 성공 3건을 잃었다. 순증가는 372건 중 19건으로 5.11%p다. 첫 번째 수정 때는 순증가가 56건이었다. 이처럼 양방향으로 바뀐 횟수를 세면 전체 success rate가 올라도 어느 정도의 기존 성공을 잃었는지 알 수 있다. [식 5](https://arxiv.org/pdf/2612.30834v1#page=5) · [§IV-C](https://arxiv.org/pdf/2612.30834v1#page=6)

무작위 시연만 추가해도 R1보다 성공이 36건 늘었다. R3의 성공 횟수는 ACT+Rand보다 39건 많았다. 반올림하기 전의 횟수로 계산하면 10.48%p 차이다. ACT+Rand의 성공 횟수는 표에 나온 비율과 분모로 환산했고, ManiCycle 세 단계의 횟수는 저자들이 프로젝트에 공개했다. Table II는 수정 절차 전체를 비교한다. 방법마다 추가로 수집한 시연 수나 후보를 시험한 횟수를 맞춘 대조가 없어서, 어떤 시연을 고를지 판단한 효과와 가중치를 직접 고친 효과를 각각 떼어 내기 어렵다. [Table II](https://arxiv.org/pdf/2612.30834v1#page=5) · [저자가 공개한 성공 횟수](https://manicycle.github.io/#results)

### 성공 영상이 있어도 과제 전체에서 뒤질 수 있는 이유

다이얼을 돌려 불을 끄는 L39를 보자. 시작 조건 69339334에서 432번째 step의 다이얼 각도는 R1이 0.229 rad, R3가 0.005 rad였다. 실패 조건에 맞춰 추가 학습한 R3는 435번째 step에 처음 성공했다. R1은 600 step 안에 한 번도 성공하지 못했다. 그런데 L39의 모든 시작 조건을 합치면 ACT+Rand가 70%, R3가 60%다. 무작위로 시연을 추가한 쪽이 앞선 유일한 과제다. 토마토소스 캔을 바구니에 넣는 L49에서는 또 다른 방법이 앞섰다. CaP R3는 20건 모두 성공했고 ManiCycle R3는 13건 성공했다. [Fig. 12c](https://arxiv.org/pdf/2612.30834v1#page=15) · [Fig. 9b](https://arxiv.org/pdf/2612.30834v1#page=12) · [§IV-B–C](https://arxiv.org/pdf/2612.30834v1#page=6)

{% assign libero = page.figures[2] %}{% include paper-figure.html figure=libero lang="ko" %}

성공 판정의 범위도 살펴볼 필요가 있다. L21에서 수정한 policy는 팬을 화구 위로 내려 595번째 step에 성공했지만 두 policy 모두 옆의 모카포트를 넘어뜨렸다. 보충 사례 S08에서는 501번째 step에 처음으로 그릇을 접시에 놓았다는 판정이 나왔고 508번째까지 간헐적으로 같은 판정이 나왔다. 600번째에는 이미 성공 조건을 벗어났다. 이 사례는 Table II 밖의 시작 조건에서 가져왔다. 본 평가의 S08에서는 초기 ACT부터 모든 시작 조건에서 성공했다. [Fig. 12a](https://arxiv.org/pdf/2612.30834v1#page=15) · [Fig. 13b와 보충 사례 설명](https://arxiv.org/pdf/2612.30834v1#page=16)

### 실물 로봇은 몇 번이나 끝까지 해냈을까

xArm에서는 실측한 시작 상태를 확인해 수정 전후의 시행을 짝지었다. SO-101에서는 policy마다 별도로 13회씩 시험하고 동전이 들어갔는지 영상으로 판정했다. 아래 표는 저자들이 설계한 세 과제를 끝까지 마친 횟수다. 변화량은 반올림 전의 횟수로 계산했다. [§V, 6–7쪽](https://arxiv.org/pdf/2612.30834v1#page=6) · [Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7) · [동전 삽입 기록](https://manicycle.github.io/#run-recording)

| 로봇과 과제 | 수정 방식과 시험 조건 | 초기 ACT → 수정 후 | 증가폭 |
| --- | --- | --- | --- |
| xArm 양팔로 컵 전달 후 내려놓기 | WSP, 같은 시작 조건 | 2/13 → 10/13 | 61.54%p |
| xArm 한 팔로 그릇을 접시에 놓기 | WSP, 같은 시작 조건 | 9/13 → 11/13 | 15.38%p |
| SO-101 동전 삽입, 시연 20개 | WSP, 85초 | 0/13 → 5/13 | 38.46%p |
| SO-101 동전 삽입, 시연 40개 | WSP, 85초 | 7/13 → 12/13 | 38.46%p |
| SO-101 동전 삽입, 시연 60개 | Fine-tuning과 WSP, 90초 | 12/13 → 13/13 | 7.69%p |

{% assign hardware = page.figures[3] %}{% include paper-figure.html figure=hardware lang="ko" %}

시연 20개로 학습한 뒤 가중치를 고쳤을 때 동전을 잡은 횟수는 8회, 넣은 횟수는 5회다. 저자들이 사후에 계산한 점수는 들어 올리면 절반, 넣으면 나머지 절반을 준다. 따라서 평균은 (8 + 5) / 26 = 50%이고 끝까지 성공한 비율은 38.5%다. 시연 40개 조건에서는 13회 모두 잡았지만 한 번은 들어 올린 뒤 동전이 미끄러졌다. 이후 두 번의 삽입이 성공한 다음 사람이 떨어진 동전을 회수해 다시 놓았다. 시연 60개 조건에서는 기존 시연 중 9개로 fine-tuning한 다음 action head를 수정했다. 제한 시간도 이 조건에서 5초 늘어났다. [§V-b와 Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7)

저자들이 Table I에서 무인 운용이 가능하다고 분류한 근거는 설정을 마친 xArm의 두 과제다. 컵 전달에서는 teacher가 중간에 이어받아 시연을 만드는 방식도 시험했지만 Fig. 7에 이 방식만의 성공률은 따로 없다. 15.4%에서 76.9%로 오른 수치는 초기 policy와 가중치를 고친 policy를 비교한 결과다. 같은 로봇 사용 시간을 주었을 때 어느 수정 방법이 더 나았을지는 아직 알 수 없다. [Table I](https://arxiv.org/pdf/2612.30834v1#page=2) · [§V-a](https://arxiv.org/pdf/2612.30834v1#page=6) · [부록 B](https://arxiv.org/pdf/2612.30834v1#page=16)

## 추가 분석

물체를 제때 놓지 못하는 문제를 다룰 때는 저장한 관측에서 어느 명령이 어떻게 바뀌어야 하는지 먼저 정하고, 실제로 로봇을 움직인 뒤에는 새로 성공한 조건과 기존 성공을 잃은 조건을 함께 세는 설계를 가져올 수 있다. [식 4–5](https://arxiv.org/pdf/2612.30834v1#page=4)

**한계(필자의 판단).** 컵 전달에서는 손잡이까지 접근하는 동작과 손잡이를 놓는 동작이 모두 달라졌을 수 있어, 늘어난 성공 8건 전부를 놓는 시점의 변화로 설명하기 어렵다. [Fig. 2a](https://arxiv.org/pdf/2612.30834v1#page=3) · [Fig. 7](https://arxiv.org/pdf/2612.30834v1#page=7)

**확인 제안.** 같은 ACT checkpoint에서 출발해 gripper 출력만 고치는 방법과 teacher 시연을 추가하는 방법에 같은 로봇 사용 시간을 주고, 새로운 시작 조건을 짝지어 손잡이에 닿았는지, 상대가 잡은 뒤 놓았는지, 안정적으로 내려놓았는지를 각각 기록해 보자.

### 관련 논문

- [ENPIRE는 reset과 판정 규칙을 정한 뒤 policy를 개선한다.](/paper/briefs/enpire/) 사람이 verifier를 정할 때 관여하는 과정과 ManiCycle이 시연 수집 전에 거치는 검사를 비교할 수 있다.
- [Cléo에서는 simulation 안에서 teacher가 학생의 동작을 고친다.](/paper/p/2612.07934/) 실물 컵이 예상 범위 밖에 놓였을 때 어느 환경에서 수정용 시연을 얻는지 살펴볼 수 있다.
- [WISP는 과제와 손의 기구학 모델을 보고 첫 policy를 작성한다.](/paper/p/2612.29333/) 첫 시행 전에 신경망을 만드는 WISP와 시연으로 학습한 ACT에서 수정을 시작하는 ManiCycle의 출발점이 다르다.
- [WorldEdit는 기록한 움직임을 이용해 관절 순서를 검증한다.](/paper/p/2612.21440/) WorldEdit의 world model은 뒤에 이어질 상태를 예측하고, ManiCycle은 관측을 고정한 채 명령의 변화를 검사한다.
