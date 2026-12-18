---
layout: paper-brief
nav_exclude: true
section: paper
title: "CodeScaff: From Agent-Written Programs to Zero-Shot Mobile Bimanual Visuomotor Policies"
description: "CodeScaff turns imperfect robot programs into simulated recovery demonstrations. On six real mobile bimanual tasks, mean success rose from 37.2% to 70.6%."
paper_id: "arxiv:2612.16912"
permalink: /paper/p/2612.16912/
comment_id: paper-2612.16912
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Jinhe Tang", "Yuhao Wei", "Ruixiao Dai", "Yanan Zhou", "Weiming Zhi"]
affiliations: ["The University of Sydney"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16912v1
aliases: ["CodeScaff", "Graph-as-Policy scaffolds", "Camera-Aware RL Teacher"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16912v1
  - label: Project and videos
    url: https://123qwedsa123.github.io/CodeScaff/
  - label: Robot-agnostic code
    url: https://github.com/123qwedsa123/CodeScaff/tree/6285d8e3ac2f109185ea3438a999097ecb2e3a1a
summary: "A program that stalls after a slip can still show a reinforcement learning teacher how to reach the grasp. CodeScaff uses that teacher to label situations the camera-based student gets itself into, raising success from 37.2% to 70.6% across six tasks on a real mobile bimanual robot."
summary_ko: "미끄러진 물체를 다시 잡지 못하는 프로그램도 파지 직전까지 가는 방법은 가르쳐 줄 수 있다. CodeScaff는 이 시범으로 강화학습 교사를 훈련하고 카메라 기반 학생이 스스로 방문한 상태에도 교사의 행동을 붙여, 실물 이동형 양팔 로봇 6과제의 평균 성공률을 37.2%에서 70.6%로 높였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, contribution.method, artifact.policy, artifact.training-recipe, transfer.real-to-sim, transfer.sim-to-real, transfer.distillation, goal.success-improvement, goal.robustness, release.open-code, release.demo-video]
featured_tags: [system.code-as-policy, transfer.sim-to-real, embodiment.mobile-manipulator, execution.action-chunking, metric.real-robot-success-rate]
conditions:
  - label: "Real workspace reconstruction and dynamics calibration"
    source: "§III-A and Fig. 3, PDF pp. 2–3"
    tags: [transfer.real-to-sim, embodiment.mobile-manipulator, armcount.bimanual, datasource.real-world-data, dataquality.calibration, stage.data-collection]
    sensors:
      - [modality.rgb-d, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "GaP program demonstrations and exact-pose program baseline in simulation"
    source: "§III-B, Fig. 2a and Table 4, PDF pp. 2–3 and 7"
    tags: [methodrole.baseline, system.code-as-policy, agent.code-generation, agent.subgoal-planning, action.policy-code, origin.privileged, annotation.object-pose, collectionmethod.scripted-collection, dataunit.trajectory, datasource.simulation-data, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation]
  - label: "FlashSAC teacher with visibility-gated pose memory and full-state critics"
    source: "§III-C, Figs. 4 and 6 and Table 4, PDF pp. 3–4 and 7"
    tags: [methodrole.proposed-method, role.critic, learning.online-rl, learning.imitation-learning, origin.privileged, modality.proprioception, goal.contact-safety, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, embodiment.mobile-manipulator, armcount.bimanual, robust.force-perturbation, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Multiple program starts, unguided restarts, Q-filter and RL backbone comparisons"
    source: "§§IV-A–B and Tables 1–3, PDF pp. 6–7"
    tags: [methodrole.ablation, probe.controlled-ablation, learning.online-rl, evalenv.simulation, exposure.held-out, goal.sample-efficiency, metric.sample-count, metric.success-rate]
  - label: "Teacher gaze and restricted pose updates for BC students on Tool Hook and Microwave"
    source: "§IV-D, Table 5 and Fig. 8, PDF pp. 7–8"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, object.occlusion, object.partial-observability, learning.behavior-cloning, task.tool-use, exposure.held-out, metric.success-rate]
  - label: "RGB student with teacher corrections at student-visited simulated states"
    source: "§III-D and §IV-E, Fig. 2c and Table 6, PDF pp. 2, 5 and 8"
    tags: [methodrole.proposed-method, execution.action-chunking, execution.closed-loop, learning.imitation-learning, objective.action-regression, transfer.distillation, datasource.simulation-data, collectionmethod.policy-rollouts, annotation.action-label, modality.proprioception, cameraview.multi-view, protocol.closed-loop-rollout, evalenv.simulation, sim.mujoco, sim.isaac-sim, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Simulated BC and matched-BC comparisons on teacher trajectories"
    source: "§IV-E and Table 6 (lower block for matched BC), PDF p. 8"
    tags: [methodrole.baseline, learning.behavior-cloning, probe.matched-baseline, exposure.held-out, evalenv.simulation, protocol.closed-loop-rollout, execution.action-chunking, metric.success-rate]
  - label: "DAgger student on a physical mobile bimanual robot, six tasks"
    source: "§IV-F, Figs. 7b and 9, PDF pp. 7–8, 30 trials per method and task"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, embodiment.mobile-manipulator, armcount.bimanual, modality.proprioception, cameraview.multi-view, task.mobile-manipulation, task.tool-use, task.insertion, task.regrasping, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "BC student from successful teacher demonstrations on the same six physical tasks"
    source: "§IV-F and Fig. 9, PDF p. 8, 30 trials per method and task"
    tags: [methodrole.baseline, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, embodiment.mobile-manipulator, armcount.bimanual, learning.behavior-cloning, execution.action-chunking, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Portable student reference implementation"
    source: "Released codescaff/distill/policy.py at 6285d8e, VisualActionChunkPolicy"
    tags: [release.open-code, release.training-code, access.public-download, backbone.cnn, backbone.mlp, fusion.concatenation, objective.action-regression, execution.action-chunking]
figures:
  - image: /paper/p/2612.16912/images/codescaff-training-pipeline.webp
    alt:
      en: "A program supplies restart states and action prefixes to a teacher. A visual student branches a copy of the simulator to obtain teacher labels."
      ko: "프로그램이 restart state와 짧은 action sequence를 교사에 제공하고, 학생이 지나온 상태에서 별도의 simulator 분기로 교사 행동을 얻는 과정."
    caption:
      en: "Read across the three stages. A successful program run supplies a place to restart and a few actions to try. The middle panel separates the pose memory available to the actor from the full state available to the critic. The branch at right labels an observation the student actually reached."
      ko: "왼쪽의 성공 궤적에서 재시작할 상태와 바로 다음 행동을 얻는다. 가운데는 actor가 읽는 pose memory와 critic이 보는 전체 상태를 구별한다. 오른쪽 분기는 학생이 직접 도달한 관측에 대응하는 교사 행동을 만든다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/html/2612.16912v1#S1.F2
  - image: /paper/p/2612.16912/images/codescaff-pin-recovery.webp
    alt:
      en: "Pin Extract time series for the simulated program, the simulated teacher and the real student after the bar slips."
      ko: "막대가 미끄러진 Pin Extract에서 시뮬레이션의 프로그램과 교사, 실물 학생의 다음 동작을 비교한 세 줄의 연속 장면."
    caption:
      en: "Follow each row from left to right. The program times out after the bar slips. The simulated teacher and physical student grasp it again and separate the pin. The bottom row documents one hardware recovery."
      ko: "각 줄을 왼쪽부터 읽는다. 프로그램은 막대가 빠진 뒤 시간 초과로 끝난다. 시뮬레이션의 교사와 실물 학생은 막대를 다시 잡고 핀을 분리한다. 맨 아래는 실물에서 관찰한 복구 한 사례다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/html/2612.16912v1#S4.F7
  - image: /paper/p/2612.16912/images/codescaff-tool-visibility.webp
    alt:
      en: "Tool Hook views show a rack leaving the program camera frame and a camera-aware policy keeping rack and cube visible."
      ko: "Tool Hook에서 프로그램의 시야 밖으로 밀려난 선반과, camera-aware 교사가 선반과 큐브를 함께 보도록 유지한 장면."
    caption:
      en: "The blocks below the frames give the fraction of episodes with both rack and cube visible for at least 95% of transport. The program and camera-aware teacher contribute different numbers of episodes. Table 5 tests how readily students imitate the teacher."
      ko: "아래 막대는 운반 구간의 95% 이상에서 선반과 큐브가 함께 보인 에피소드의 비율이다. 프로그램과 camera-aware 교사의 에피소드 수가 다르다. 학생이 교사를 얼마나 잘 모방하는지는 Table 5에서 따로 평가한다."
    locator: "Fig. 8 · PDF p. 8"
    source: https://arxiv.org/html/2612.16912v1#S4.F8
  - image: /paper/p/2612.16912/images/codescaff-hardware-results.webp
    alt:
      en: "Success rates of the DAgger and BC students on six physical tasks, with 30 trials per task for each method."
      ko: "실물 여섯 과제에서 DAgger 학생과 BC 학생의 성공률. 과제·방법마다 30회씩 시행했다."
    caption:
      en: "Each pair uses matched starting poses on hardware. Blue shows the student trained on successful teacher trajectories. Teal adds labels from states reached by the student in simulation. The last pair averages the six tasks."
      ko: "실물에서 같은 초기 자세를 두 학생에 배정했다. 파란색은 교사의 성공 궤적으로 훈련한 학생이고, 청록색은 학생이 시뮬레이션에서 도달한 상태의 교사 행동까지 학습한 학생이다. 맨 아래는 여섯 과제의 평균이다."
    locator: "Fig. 9 · PDF p. 8"
    source: https://arxiv.org/html/2612.16912v1#S4.F9
---

## At a Glance

- **Problem.** A program can correctly plan to pull a pin, then stall when the bar slips. Successful program runs show an order of operations but provide little experience of recovering from a bad grasp.
- **Contribution.** CodeScaff turns those runs into starting points for reinforcement learning. A second policy learns the teacher’s actions from onboard RGB and robot state and can execute the task on a physical robot.
- **Novelty.** A critic decides which program actions the teacher should imitate. During distillation, the teacher sees the history of object poses observed along the student’s path and can label what to do at its next decision.
- **Evidence.** Across six real tasks with 30 trials per task and method, behavior cloning alone achieved 37.2% mean success. Adding corrective demonstrations collected in simulation raised the mean to 70.6%.
- **Limitation.** The team modeled the workspace, calibrated robot dynamics and trained policies for individual tasks. The hardware evaluation covers six of the ten tasks studied in simulation.

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="en" %}

## Mechanism

In **Pin Extract**, the robot needs to pull a pin out of a bar. Watch what happens when the gripper loses the bar in Fig. 7. The program approaches its target and the bar slips. It times out with the pin still in place. In a separate simulated run the reinforcement learning (RL) teacher picks up the displaced bar again and finishes the extraction. The bottom row shows the physical robot making the same kind of recovery with its visual student. Three controllers appear in this figure. How did useful experience pass from the first to the other two if the program itself failed here? [Fig. 7][recovery]

### What a successful program run leaves behind

The coding agent receives a task description, a success criterion and access to exact six-degree-of-freedom object poses in simulation. It uses Graph-as-Policy (GaP) to arrange control code into a graph of subgoals, runs it and revises the program after inspecting the outcome. The authors collect successful runs from different starting poses. They divide the space of initial positions and orientations into cells and favor a start when its cell has no success yet or it is sufficiently far from previous successful starts. One trajectory through a single arrangement would otherwise contribute all the examples of how to approach the object. [§III-B][scaffolds]

A successful grasp yields two reusable pieces of information. The first is a simulator state from which another episode can start with the object already held. The second is the sequence of actions that followed that state in the successful run. The teacher initially restarts close to task completion. As its **unguided** success improves, the restart point moves back toward the beginning of the trajectory. On eligible guided episodes the simulator executes a randomly chosen prefix of the recorded actions, then hands control to the teacher. A restart restores robot and object states and preserves object dimensions to maintain contact. The mass and friction may change, so applying the same commands can produce a new outcome. Both successful and failed transitions go into replay with the source of each action attached. [§§III-B–C][teacher]

The training reward arrives on task completion. Forbidden contact ends the episode with zero reward. A close approach to a forbidden pair reduces the weight of future rewards in the critic target, so an action that brings an arm close to the table can lose value before a collision. For each program action in replay, the FlashSAC teacher compares two choices in the same state. Its critics score the recorded action and the actor’s present mean action. Only a higher estimated return for the recorded action adds a mean squared imitation penalty across action components. If the teacher discovers a better way to hold the bar under changed friction, the RL objective can improve it without an imitation penalty pulling the actor back toward the script. [§III-C, Eqs. 3–7][teacher]

### Which observations can support the next action?

A simulator can supply the pose of a hidden pin. A student observing through cameras may have no evidence that it moved. CodeScaff checks camera fields of view and occlusion before updating the teacher actor’s estimate of each object. Visible poses receive noise and a slowly varying bias. A briefly hidden object retains its last observed pose until a fixed timeout clears that estimate. The critic can still evaluate actions against the full simulation state. A factor on the terminal success reward encourages the teacher to keep relevant objects in front of the head camera and avoid turning the head too far. Together these choices change both the information available to the actor and the camera views a demonstration leaves for the student. [§III-C][teacher]

The real platform carries two arms with grippers, a mobile base and a movable head. It supplies three RGB views, one from the head and one from each wrist, along with robot state. RGB-D images were used earlier to reconstruct the workspace. The team fits the simulated arms to measured joint trajectories, calibrates grippers, head and base, and uses MuJoCo Warp for dynamics and Isaac Sim for onboard rendering. To generate the initial behavior cloning (BC) dataset it replays successful teacher trajectories, varies camera orientations and wrist-camera positions, and augments brightness and contrast. The target for each observation is the next **L** teacher actions. In the portable code each camera has a CNN encoder and its features are concatenated with an embedding of normalized robot state. A multilayer head returns an L-by-action-dimension array. The reference implementation defaults to eight actions. The paper leaves the physical control rate and numerical chunk length for these trials unspecified. [§III-A][reconstruct] · [§III-D, Eqs. 9–10][student] · [Released student implementation][code-student]

### How the student learns from a slip

A BC student can arrive at a state that appears rarely along successful teacher trajectories. CodeScaff collects new examples by letting the student act in simulation. At a chunk boundary, the teacher inherits the pose memory accumulated by the student and labels a separate simulated continuation while the student executes its own actions. This detail matters if the bar has just moved out of view. Two trajectories can reach the same physical configuration after seeing the object in different places. Restoring the last pose observed along the actual approach gives the labeling teacher the history associated with that student observation. Its action chunk becomes a supervised target even if the student subsequently makes another mistake. [§III-D, Eq. 11][student] · [Fig. 2c][pipeline-figure]

The authors call this dataset aggregation procedure **DAgger**. After the initial 30,000 BC updates, each round adds labels from 3,072 student episodes, or 2,048 for Carry. They train on accumulated data starting each round from the original BC weights. Pin Extract uses two rounds. On hardware the student reads camera images and robot state to predict the next commands at each chunk decision. In the filmed example the disturbed bar is grasped again and the pin is extracted. This sequence establishes that a recovery was executed. The task-level comparison below measures how often the complete task succeeds across matched starts. [§IV-E and Table 6][correct] · [Fig. 7][recovery]

{% assign pin = page.figures[1] %}{% include paper-figure.html figure=pin lang="en" %}

## Evidence

The authors’ ten-task suite covers tool use, assembly, moving objects with both arms and manipulating articulated fixtures. It scores completion from the physical state of the scene. For example, Microwave requires the mug to remain inside the closed microwave with the gripper clear for at least half a second. The six real tasks use the corresponding simulated success criteria. Three evaluations involve different controllers and different numbers of trials. [Experimental setup, §IV][experiments] · [§IV-F][hardware]

| Evaluation | Same test conditions for the two methods | Mean task success |
| --- | --- | --- |
| Simulated teacher, Table 4 | Ten tasks, 1,024 held-out initial configurations per task and method, randomized physics | Exact-pose GaP 21.9%, learned teacher 95.9% |
| Simulated student, Table 6 | Ten tasks, 128 randomized and 64 nominal trials per task and method | BC 60.7%, DAgger 84.2% under randomization. With nominal physics, 63.9% and 86.9%. |
| Physical student, Fig. 9 | Six tasks, 30 trials per task and method from matched initial poses | BC 37.2% (67/180), DAgger 70.6% (127/180), counts reconstructed from the reported rates |

The script in Table 4 gets exact object poses even when those objects go out of view. The learned teacher still wins more often on every task under physical randomization. Its mean contact-violation rate is 3.0% against 26.3% for GaP. Which part of training contributes depends on the task. On Carry, removing the Q-filter increases the simulated steps to 80% unguided training success from 718 million to 1,001 million and reduces randomized test success from 91.6% to 89.1%. On Tool Hook, the version without the filter reaches the training threshold sooner (236 million versus 265 million) and finishes slightly below the full method on the randomized test (97.5% versus 97.9%). Both comparisons use the same teacher training budget within each task. [Table 2][ablate] · [Table 4][program-results]

Tool Hook also exposes a visual problem. The task requires pulling a cube out of a rack using a hook. At the head’s rotation limit, the rack can leave the image even as the program continues to receive its position. Table 5 compares BC students trained with the same demonstration counts and update counts. When their teacher both restricts pose updates to visible objects and receives the gaze reward, student success rises from 5.5% to 33.6% on Tool Hook and from 7.0% to 76.6% on Microwave. Each comparison uses the same 128 held-out randomized trials per task. Both changes were applied together, so this experiment measures their combined effect. [Table 5][visibility] · [Fig. 8][view-figure]

{% assign visibility = page.figures[2] %}{% include paper-figure.html figure=visibility lang="en" %}

A separate control asks whether simply collecting more successful teacher demonstrations would be enough. On the 128 randomized Tool Hook trials, Matched BC reached 49.2% and DAgger reached 65.6% with equal training updates and at least as many action labels available to Matched BC. For the 64 nominal trials the corresponding results were 39.1% and 71.9%. The extra teacher trajectories helped compared with ordinary BC, which reached 33.6% under randomization. Labeling states the student actually entered yielded another 16.4 percentage points over Matched BC. The same controlled comparison on Ring Hang produced 57.0% versus 85.2% under randomization. On these two tasks, choosing **where to ask the teacher** explains a difference that volume and update count alone cannot explain. [§IV-E and Table 6, lower block][correct]

On the physical robot, the BC and DAgger students both ran without further training. Pin Extract improved from 15/30 to 25/30, Tool Hook from 4/30 to 16/30, and Carry from 0/30 to 18/30. Carry requires moving a bar with both hands and fitting it into a slot. It was the largest hardware gain, and still failed in 12 of the 30 corrected-student trials. Ring Hang, Insert and Crate Flip account for the other three pairs in Fig. 9. The physical comparison includes ordinary BC and DAgger. The control matching the action-label budget was run in simulation. [Fig. 9][real-figure] · [§IV-F][hardware]

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="en" %}

## Further Analysis

A transferable design choice is to preserve the information history at a failed decision when collecting its correction. A camera-based policy can then learn an action conditioned on what it actually had a chance to see. [§III-D][student]

**Proposed check.** The authors count full-task success on hardware and show one Pin Extract recovery. Applying a matched, repeatable slip to both students and reporting re-grasps and completed extractions conditional on that slip would distinguish avoiding a failed grasp from recovering after it. [Fig. 7][recovery] · [Fig. 9][real-figure]

### Related Papers

- [How Code as DAgger simulates mistakes to collect recovery data](/paper/p/2612.10332/)
- [How RePract designs assembly recovery trials from scans](/paper/p/2612.18043/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 핀을 뽑는 순서를 올바르게 짠 프로그램도 그리퍼에서 막대가 미끄러지면 멈춘다. 성공한 실행만 여러 번 관찰해도, 잡기를 놓친 다음 어디로 손을 움직여야 할지는 알기 어렵다.
- **기여.** CodeScaff는 프로그램이 성공한 궤적의 중간부터 강화학습 교사를 훈련한다. 학생은 카메라 영상과 로봇 상태에서 이 교사의 행동을 예측하도록 학습한 뒤 실물 로봇에서 과제를 수행한다.
- **Novelty.** Critic이 프로그램의 행동과 현재 교사의 행동을 비교해 언제 프로그램을 모방할지 정한다. 학생을 가르칠 때는 학생이 지나오면서 마지막으로 본 물체 자세까지 교사에 넘겨, 그 시점의 관측에 맞는 다음 행동을 얻는다.
- **검증.** 실물 6과제를 각 방법으로 과제당 30회씩 시험했다. 성공한 교사 시범으로 behavior cloning만 한 학생의 평균 성공률은 37.2%였고, 학생이 시뮬레이션에서 방문한 상태에 교사의 행동까지 붙여 학습하자 70.6%가 됐다.
- **한계.** 저자들은 실제 작업 공간을 모델링하고 로봇 동역학을 보정한 뒤 과제별로 정책을 학습했다. 시뮬레이션에서 평가한 10과제 중 6개에 대해 실물 전이를 평가했다.

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="ko" %}

## 작동 원리

**Pin Extract**는 막대에 끼워진 핀을 뽑는 과제다. Fig. 7의 첫 줄을 보면 프로그램은 막대에 그리퍼를 가져가는 데까지 성공한다. 막대가 미끄러져 빠지자 핀이 여전히 꽂혀 있는 상태로 시간이 끝난다. 둘째 줄의 강화학습 교사는 시뮬레이션에서 위치가 달라진 막대를 다시 잡고 핀을 뽑는다. 셋째 줄에서는 영상으로 움직이는 학생이 실물 로봇에서 같은 종류의 복구를 실행한다. 정작 이 상황에서 멈췄던 프로그램이 어떻게 다음 두 정책을 가르치는 데 쓰였는지 알려면, 프로그램이 원래 성공한 실행에서 어떤 정보를 남겼는지부터 살펴봐야 한다. [Fig. 7][recovery]

### 성공한 프로그램 실행에서 무엇을 꺼내 쓰나

코딩 에이전트는 과제 설명과 성공 판정 기준을 받는다. 시뮬레이션에서는 물체의 3차원 위치와 회전을 포함한 정확한 6자유도 자세를 읽을 수 있다. 에이전트는 Graph-as-Policy(GaP)로 과제를 부분 목표로 나누고, 각 목표를 달성할 제어 코드를 그래프로 연결해 실행 결과에 따라 수정한다. 저자들은 여러 초기 자세에서 이 프로그램을 실행해 성공한 궤적을 모은다. 이때 물체의 최초 위치와 회전을 구간으로 나눠 아직 성공 궤적이 없는 칸, 또는 기존 성공 시작점에서 정규화한 거리가 충분히 먼 배치를 우선한다. 물체 하나를 같은 자리에서 잘 잡아도 조금 돌아간 물체에는 다른 접근 동작이 필요할 수 있기 때문이다. [§III-B][scaffolds]

성공한 파지 직후의 순간을 찍어 두면 두 가지가 생긴다. 하나는 로봇이 이미 물체를 쥔 채 다음 에피소드를 시작할 수 있는 **restart state**다. 다른 하나는 그 순간부터 실제로 성공까지 이어진 궤적의 다음 몇 개 행동이다. 교사는 처음에는 목표에 거의 다 도달한 상태에서 시작한다. 프로그램의 도움 없이 마지막 단계를 해결할 확률이 오르면 점차 더 앞선 시점으로 돌아가고, 결국 물체를 집기 전의 초기 배치에서 시작한다. 일부 에피소드에서는 저장해 둔 후속 행동 중 앞부분을 임의의 길이만큼 실행한 뒤 교사가 이어받는다. 그러면 물체를 처음부터 운반하는 법과 들어 올리는 법을 모두 알아내기 전에도 마지막 정렬을 연습할 수 있다. 재시작 때 로봇과 물체 상태를 복구하고 물체 치수를 보존해 기존 접촉을 유지한다. 질량이나 마찰은 달라질 수 있어 같은 명령이 다른 결과를 낳는다. 성공·실패와 무관하게 실제로 일어난 상태 변화와 행동의 출처를 replay buffer에 함께 남긴다. [§§III-B–C][teacher]

교사에게 주는 보상은 과제를 완료했을 때 발생한다. 팔이 탁자에 부딪치는 것처럼 금지된 접촉이 일어나면 보상 0으로 종료한다. 금지된 두 물체가 가까워지면 critic이 다음 보상을 현재로 환산하는 가중치도 줄어들어, 충돌하기 직전의 접근 동작까지 평가에 반영된다. 이제 FlashSAC의 actor는 현재 관측에서 행동을 제안하고 critic은 그 행동 이후 기대할 누적 보상을 추정한다. 프로그램이 실행했던 행동을 replay에서 꺼낼 때마다 critic은 같은 상태에서 그 행동과 현재 actor의 평균 행동을 평가한다. 프로그램 쪽 값이 더 큰 경우에만 두 행동 간 성분별 평균 제곱오차를 imitation loss로 더한다. 예를 들어 바뀐 마찰에서도 막대를 더 잘 잡는 행동을 발견하고 critic이 그 행동에 더 높은 값을 주면, 해당 샘플의 모방 손실은 0이 되고 강화학습 목적에 따라 행동을 개선할 수 있다. [§III-C, 식 3–7][teacher]

### 교사의 판단을 학생의 카메라로 설명할 수 있게 하기

가려진 물체가 옆으로 움직였다고 해 보자. 시뮬레이터의 전체 상태를 읽는 교사는 그 새 위치로 즉시 손을 보낼 수 있다. 그때의 영상만 본 학생에게는 방향을 짐작할 단서가 없다. CodeScaff는 각 물체가 실제로 카메라의 시야 안에 있는지, 다른 물체에 가려졌는지 검사한 뒤 교사 actor에 주는 자세를 갱신한다. 보이는 물체의 자세에는 잡음과 천천히 바뀌는 편향을 더한다. 잠깐 가려졌을 때는 마지막으로 본 자세를 쓰고, 정해진 시간 동안 계속 보이지 않으면 그 추정치를 버린다. 행동을 평가할 critic에는 전체 시뮬레이션 상태를 준다. 또한 과제 완료 보상에 시선 항을 곱해 머리를 좌우 끝까지 돌리지 않으면서 작업 물체를 보도록 유도한다. 학생이 실제로 볼 수 있는 단서와, 교사 시범에서 카메라에 찍힐 장면을 함께 바꾸는 설계다. [§III-C][teacher]

실물 로봇에는 이동 베이스, 그리퍼가 달린 두 팔, 움직이는 머리가 있다. 학생에게 들어가는 것은 머리의 RGB 영상 하나, 양쪽 손목의 RGB 영상 두 개, 그리고 로봇 자체 상태다. RGB-D 영상은 작업 공간을 재구성할 때 사용했다. 저자들은 실제 관절에 여러 속도의 명령을 주고 같은 명령에 대한 시뮬레이션 응답을 맞췄다. 머리와 그리퍼, 베이스도 실측으로 보정하고 MuJoCo Warp로 동역학을 계산하며 Isaac Sim으로 로봇에서 볼 영상을 렌더링했다. 초기 behavior cloning(BC) 데이터를 만들 때는 서로 다른 배치와 물리 조건에서 교사가 성공한 궤적을 다시 재생한다. 카메라 방향과 손목 카메라 위치를 조금씩 바꾸고, 학습 중에는 밝기와 대비도 바꾼다. 한 시점의 RGB와 로봇 상태에 교사가 뒤이어 실행한 **L개 행동 묶음(action chunk)**을 정답으로 붙인다. 공개된 범용 구현은 카메라마다 CNN을 두고 그 특징을 정규화한 로봇 상태의 임베딩과 연결한다. 다층 신경망의 출력은 L행, 행동 차원 수만큼의 열을 갖는 배열이다. 공개 코드의 기본 예측 길이는 8이다. 논문은 이 실물 시험의 실제 제어 주파수와 수치로 된 chunk 길이를 명시하지 않았다. [§III-A][reconstruct] · [§III-D, 식 9–10][student] · [공개 학생 구현][code-student]

### 놓친 막대를 다시 잡는 행동이 학습 데이터에 들어오는 과정

성공한 교사 장면들로만 학습한 학생은 혼자 과제를 수행하다 그 시범에서 좀처럼 나오지 않은 자세에 도달할 수 있다. CodeScaff는 현재 학생으로 시뮬레이션을 진행하며 새 데이터를 모은다. 학생이 새 action chunk를 예측하는 시점에 교사는 학생 경로에서 누적된 자세 기억을 넘겨받아 별도의 시뮬레이션 분기에서 다음 행동을 만들고, 학생은 자신의 행동을 계속 실행한다. 막대가 방금 시야에서 사라졌다면 현재 물리 상태만 복사하는 것으로는 교사의 입력을 정할 수 없다. 같은 배치라도 학생이 어느 방향에서 접근했는지에 따라 마지막으로 본 막대 위치가 다를 수 있다. 학생이 본 위치와 회전을 교사에 복원해야 그 관측 이력에 대응하는 행동을 얻는다. 교사가 만든 행동 묶음이 학생의 현재 관측에 대한 정답이 되므로 학생이 실제 경로에서 또 실수하더라도 해당 교정 예시는 남는다. [§III-D, 식 11][student] · [Fig. 2c][pipeline-figure]

이렇게 데이터를 누적하는 절차가 **DAgger**다. 먼저 BC로 30,000회 업데이트해 초기 학생을 얻는다. 이어지는 각 회차에서 학생이 시뮬레이션을 3,072에피소드씩 실행하며, Carry는 회차당 2,048에피소드를 쓴다. 새 교정 예시를 기존 시범·교정 데이터에 추가하고 매 회차의 학습은 최초 BC 가중치에서 시작한다. Pin Extract는 두 회차를 사용했다. 실물에서는 학생이 다음 행동 묶음을 정할 때마다 온보드 영상과 로봇 상태를 읽는다. Fig. 7에서 미끄러진 막대를 다시 잡고 핀을 분리하는 데까지 간 것이 그 실행의 끝이다. 이 장면에서 확인할 수 있는 것은 실제로 복구한 사례 하나다. 다양한 시작 자세에서 전체 과제를 몇 번이나 끝냈는지는 아래의 실물 비교가 답한다. [§IV-E와 Table 6][correct] · [Fig. 7][recovery]

{% assign pin = page.figures[1] %}{% include paper-figure.html figure=pin lang="ko" %}

## 검증 결과

저자들이 구성한 시뮬레이션 10과제는 도구 사용, 조립, 양손 운반, 서랍이나 문 같은 가동 구조물 조작을 다룬다. 성공은 장면의 물리 상태로 판정한다. 예를 들어 Microwave에서는 머그컵이 닫힌 전자레인지 안에 있고 그리퍼가 컵에서 떨어져 있는 상태가 0.5초 이상 지속되어야 한다. 실물에 옮긴 6과제에도 각각 시뮬레이션과 같은 성공 조건을 적용했다. 표를 읽을 때는 누가 조종했는지와 분모를 함께 봐야 한다. [§IV 실험 설정][experiments] · [§IV-F][hardware]

| 평가 | 두 방법이 공유한 조건 | 과제 평균 성공률 |
| --- | --- | --- |
| 시뮬레이션 교사, Table 4 | 10과제, 과제·방법당 같은 held-out 초기 배치 1,024개, 물리 파라미터 무작위화 | 정확한 물체 자세를 받는 GaP 21.9%, 학습한 교사 95.9% |
| 시뮬레이션 학생, Table 6 | 10과제, 과제·방법당 무작위화 시험 128회와 기준 물리 파라미터 시험 64회 | 무작위화에서 BC 60.7%, DAgger 84.2%. 기준 물리 조건에서는 각각 63.9%, 86.9%. |
| 실물 학생, Fig. 9 | 6과제, 과제·방법당 초기 자세를 맞춘 30회 | BC 37.2%(67/180), DAgger 70.6%(127/180). 성공 횟수는 그림의 과제별 비율에서 환산. |

Table 4에서 프로그램은 물체가 화면 밖으로 나가도 시뮬레이터의 정확한 자세를 받았다. 물리 파라미터를 무작위화하자 학습한 교사가 10과제 모두에서 프로그램보다 높은 성공률을 냈고, 평균 금지 접촉 비율도 GaP의 26.3%에서 교사의 3.0%로 낮아졌다. 어느 구성요소의 도움을 얼마나 받았는지는 과제별로 다르다. Carry에서 Q-filter를 빼면 도움 없이 훈련 성공률 80%에 처음 도달하는 데 걸린 시뮬레이션 스텝이 7억 1,800만에서 10억 100만으로 늘고, 무작위화 테스트 성공률은 91.6%에서 89.1%로 내려간다. Tool Hook에서는 필터를 뺀 쪽이 훈련 문턱에 먼저 도달했다(2억 3,600만 대 2억 6,500만 스텝). 최종 무작위화 테스트에서는 양쪽이 97.5%와 97.9%였다. 같은 과제 안에서는 학습 예산을 맞췄다. [Table 2][ablate] · [Table 4][program-results]

Tool Hook은 시야의 문제도 보여준다. 갈고리로 선반에서 큐브를 끌어내는 동안 프로그램이 머리를 회전 한계까지 돌리면 선반이 화면에서 벗어난다. Table 5에서는 과제별 시범 수와 학습 업데이트 수를 같게 두고, 각 교사를 모방한 BC 학생의 성능을 평가했다. 교사의 자세 갱신을 보이는 물체로 한정하고 시선 보상을 함께 주었을 때 Tool Hook 학생의 성공률은 5.5%에서 33.6%, Microwave 학생은 7.0%에서 76.6%로 올랐다. 과제마다 같은 무작위화 초기 배치 128개에서 시험했다. 두 처치를 한꺼번에 바꿨으므로 관측 제한과 시선 보상의 결합 효과를 읽을 수 있다. [Table 5][visibility] · [Fig. 8][view-figure]

{% assign visibility = page.figures[2] %}{% include paper-figure.html figure=visibility lang="ko" %}

그렇다면 성공한 교사 궤적을 더 많이 수집하기만 해도 학생의 실수를 보완할 수 있을까? Table 6의 **Matched BC**는 교사가 직접 다닌 경로에서 얻은 행동 라벨만 더 제공하는 대조군이다. 물리 파라미터를 무작위화한 Tool Hook 128회에서 업데이트 횟수를 같게 하고 Matched BC에 최소한 같은 수의 행동 라벨을 줬을 때, 성공률은 Matched BC 49.2%, DAgger 65.6%였다. 기준 물리 파라미터를 쓴 64회에서는 각각 39.1%와 71.9%였다. 무작위화 조건에서 일반 BC가 33.6%였으므로 교사의 경로를 더 수집하는 것 자체도 도움이 됐다. 거기서 학생이 실제로 도달한 상태에 교사의 정답을 붙이자 16.4%p를 더 얻었다. Ring Hang에서도 같은 비교에서 57.0%와 85.2%가 나왔다. 이 두 과제는 학습 횟수를 맞추고 대조군에 같거나 더 많은 라벨을 줘도 **어느 상태에서 교사에게 다음 행동을 물었는지**에 따라 결과가 달라진 사례다. [§IV-E와 Table 6 하단][correct]

실물에서는 두 학생을 추가 학습 없이 실행했다. Pin Extract는 30회 중 15회에서 25회, Tool Hook은 4회에서 16회, Carry는 0회에서 18회로 성공 횟수가 늘었다. 양손으로 막대를 운반해 슬롯에 맞춰 넣는 Carry는 실물에서 개선 폭이 가장 컸지만, 교정으로 훈련한 학생도 30회 중 12회는 과제를 끝내지 못했다. 나머지 세 쌍은 링을 걸고, 페그를 삽입하고, 상자를 뒤집는 Ring Hang, Insert, Crate Flip이다. 실물에서는 일반 BC와 DAgger 학생을 비교했다. 라벨 수를 통제해 교정 상태의 효과를 살핀 비교는 시뮬레이션에서 수행했다. [Fig. 9][real-figure] · [§IV-F][hardware]

{% assign real = page.figures[3] %}{% include paper-figure.html figure=real lang="ko" %}

## 추가 분석

다른 과제에도 가져갈 만한 설계는 실패한 결정에 정답을 붙일 때 그 직전까지 로봇이 관측한 이력도 보존하는 것이다. 그래야 영상 기반 정책이 실제로 볼 기회가 있었던 정보에 대응하는 행동을 배울 수 있다. [§III-D][student]

**확인 제안.** 저자들은 실물에서 전체 과제의 성공 횟수와 Pin Extract 복구 한 사례를 제시했다. 같은 시점에 같은 미끄러짐을 유도해 두 학생의 재파지와 추출 완료 횟수를 각각 집계하면, 애초에 잘못 잡는 빈도가 줄어든 효과와 이미 놓친 뒤의 복구 능력을 구분할 수 있다. [Fig. 7][recovery] · [실물 평가 조건][hardware]

[scaffolds]: https://arxiv.org/html/2612.16912v1#S3.SS2
[teacher]: https://arxiv.org/html/2612.16912v1#S3.SS3
[student]: https://arxiv.org/html/2612.16912v1#S3.SS4
[reconstruct]: https://arxiv.org/html/2612.16912v1#S3.SS1
[pipeline-figure]: https://arxiv.org/html/2612.16912v1#S1.F2
[experiments]: https://arxiv.org/html/2612.16912v1#S4
[program-results]: https://arxiv.org/html/2612.16912v1#S4.SS3.tab1
[ablate]: https://arxiv.org/html/2612.16912v1#S4.SS2.tab1
[correct]: https://arxiv.org/html/2612.16912v1#S4.SS5.tab1
[recovery]: https://arxiv.org/html/2612.16912v1#S4.F7
[visibility]: https://arxiv.org/html/2612.16912v1#S4.SS4.tab1
[view-figure]: https://arxiv.org/html/2612.16912v1#S4.F8
[hardware]: https://arxiv.org/html/2612.16912v1#S4.SS6
[real-figure]: https://arxiv.org/html/2612.16912v1#S4.F9
[code-student]: https://github.com/123qwedsa123/CodeScaff/blob/6285d8e3ac2f109185ea3438a999097ecb2e3a1a/codescaff/distill/policy.py#L83-L158

### 관련 논문

- [Code as DAgger가 실수를 모사해 복구 시연을 수집하는 과정](/paper/p/2612.10332/)
- [RePract가 스캔을 이용해 조립 실패 복구 연습을 설계하는 방법](/paper/p/2612.18043/)
