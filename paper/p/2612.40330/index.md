---
layout: paper-brief
nav_exclude: true
section: paper
title: "STARS*: Staged Agentic Robotic Disassembly System with a Self-Improving Frontier Model"
description: "STARS* has GPT-6.2 Astra write its own measuring notes for a real UR5e. On an unseen motherboard, millimeter-level approaches rose from 6 of 79 to 53 of 80, but RAM stayed at 6 of 20."
paper_id: "arxiv:2612.40330"
permalink: /paper/p/2612.40330/
comment_id: paper-2612.40330
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Chang Liu", "Sibo Tian", "Jiuzhou Lei", "Xiao Liang", "Minghui Zheng"]
affiliations: ["Texas A&M University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40330v1
aliases: ["STARS*", "STARS", "CALIPER", "Online STARS", "Offline+ STARS*"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40330v1
  - label: Project and videos
    url: https://stars-disassembly.github.io
summary: "STARS* has GPT-6.2 Astra write its own notes and routines for measuring distance with two RGB cameras, then uses them to bring a gripper within millimeters of the right pose on a motherboard it has not seen. On one unseen board the same model ended inside the tolerance in 53 of 80 approaches with the library and in 6 of 79 without it."
summary_ko: "STARS*는 GPT-6.2 Astra가 RGB 카메라 두 대로 거리를 재는 방법을 메모와 코드로 직접 써 두고, 처음 보는 메인보드에서 그리퍼를 부품 위 정확한 자세에 mm 단위로 맞추는 데 쓴다. 처음 보는 보드 한 장에서 같은 모델의 접근은 이 라이브러리가 있을 때 80회 중 53회, 없을 때 79회 중 6회 허용 범위 안에서 끝났다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.system, artifact.policy, system.rua, system.code-as-policy, agent.code-generation, agent.skill-library, agent.subgoal-planning, agent.self-verification, agent.tool-use, trainstage.training-free, goal.precision, goal.generalization]
featured_tags: [system.rua, agent.skill-library, goal.precision, armmodel.ur5e, metric.real-robot-success-rate]
conditions:
  - label: "Code-based skills · one teleoperated demonstration per component kind, tested from the boundary of the success region"
    source: "§§III-A–III-B, Eqs. 1–2, Fig. 2 and Algorithm 1 lines 1–3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.code-generation, agent.skill-library, action.policy-code, datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, exposure.one-shot, evalenv.real-robot, execution.open-loop, frame.robot-base-frame, object.tight-tolerance, task.pick-and-place, scenario.multi-stage]
  - label: "CALIPER · audited self-improvement on one source board with measured pose error as feedback"
    source: "§§III-C–III-D, Eq. 4, Fig. 2 and Algorithm 1 lines 4–15"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.skill-library, agent.code-generation, agent.self-verification, mechanism.iterative-refinement, evalenv.real-robot, evalenv.offline-replay, issue.data-leakage, probe.independent-judge, metric.pose-error]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.policy-input]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.reference-measurement]
  - label: "STARS* with frozen CALIPER · source board at a new placement and unseen boards A–E · 331 approaches on a real UR5e"
    source: "§§III-E and IV-A–IV-C, Table I, Figs. 3 and 5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur5e, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, modality.language, cameraview.multi-view, action.cartesian-delta, action.discrete-skill, frame.robot-base-frame, role.planner, role.executor, role.verifier, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, unseen.unseen-pose, unseen.unseen-layout, task.reaching, task.pick-and-place, object.tight-tolerance, metric.success-rate, metric.pose-error, metric.cycle-time, statistics.confidence-interval, goal.compute-efficiency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.policy-input]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.evaluation-only]
  - label: "Direct Control · same GPT-6.2 Astra, views, moves, three-decision limit and skill without CALIPER · board E, 79 approaches"
    source: "§§IV-A–IV-C, Table I, Figs. 4 and 5"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armmodel.ur5e, eefmodel.robotiq-2f-85, probe.matched-baseline, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.pose-error, metric.cycle-time, statistics.confidence-interval]
  - label: "Harness with π₀.₅ · first two STARS* decisions, then a VLA fine-tuned on source-board data of the last approach segment · six boards, 331 approaches"
    source: "§§IV-A–IV-C, Table I and Fig. 5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.real-robot, armmodel.ur5e, eefmodel.robotiq-2f-85, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, unseen.unseen-pose, metric.success-rate, metric.cycle-time]
  - label: "Stages of the library on board E · Online STARS and Offline+ STARS*, 80 approaches each"
    source: "§§IV-B–IV-C, Table I, Fig. 4 and Fig. 5c"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vlm, evalenv.real-robot, armmodel.ur5e, eefmodel.robotiq-2f-85, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.pose-error, metric.cycle-time, statistics.confidence-interval]
  - label: "Complete disassembly of one unseen board · key frames for every part"
    source: "Fig. 3 and §IV-C"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.qualitative-demo, scenario.long-horizon, scenario.multi-stage, task.pick-and-place, armmodel.ur5e, eefmodel.robotiq-2f-85]
figures:
  - image: /paper/p/2612.40330/images/stars-figure-1-overview.png
    alt:
      en: "A UR5e above a motherboard with side and wrist RGB views, the loop from the core Astra through a three-decision approach to a code-based skill, and the CALIPER library produced by a self-improvement loop."
      ko: "메인보드 위의 UR5e와 측면·손목 RGB 영상, core Astra에서 세 번의 결정으로 이루어진 접근을 거쳐 code-based skill로 이어지는 순환, self-improvement로 만든 CALIPER 라이브러리."
    caption:
      en: "Read the three panels from left to right. The circled numbers on the left are the three decisions that bring the open gripper to the start pose. In the middle, the core Astra hands each part to a new Astra, and the code-based skill then runs with no model calls. The right panel is the loop that wrote CALIPER before it was frozen."
      ko: "세 영역을 왼쪽부터 읽는다. 왼쪽의 동그라미 숫자는 열린 그리퍼를 start pose로 가져가는 세 번의 결정이다. 가운데에서는 core Astra가 부품마다 새 Astra에게 일을 넘기고, 이어서 code-based skill이 모델 호출 없이 실행된다. 오른쪽은 CALIPER를 쓰고 고정하기까지의 순환이다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/html/2612.40330v1#fig1
  - image: /paper/p/2612.40330/images/stars-figure-3-boards-and-fan.png
    alt:
      en: "Side-camera views of the source board and unseen boards A to E with parts outlined by kind, above key frames of one CPU fan removal: the core view, three approach decisions and the code-based skill."
      ko: "부품을 종류별로 표시한 source board와 처음 보는 보드 A–E의 측면 카메라 영상, 그 아래 CPU fan 하나를 떼는 장면의 core 시점·세 번의 접근 결정·code-based skill."
    caption:
      en: "Top: parts are outlined by kind, and dashed outlines mark parts under a mounted fan. Boards B and C have no fan, and C and D are rotated. Bottom: follow one CPU fan from the core Astra’s view through decisions 1 to 3 to the skill that lifts the fan and carries it away. The crop shows the first rows of the original figure."
      ko: "위: 부품을 종류별 색으로 표시했고 점선은 장착된 fan 아래에 있는 부품이다. 보드 B와 C에는 fan이 없고 C와 D는 돌려 놓았다. 아래: CPU fan 하나를 core Astra의 시점에서 결정 1–3을 거쳐 fan을 들어 옮기는 skill까지 따라간다. 원본 그림의 윗부분만 잘라 실었다."
    locator: "Fig. 3, top rows · PDF p. 5"
    source: https://arxiv.org/html/2612.40330v1#S3.F3
  - image: /paper/p/2612.40330/images/stars-figure-2-build.png
    alt:
      en: "A four-module diagram: demonstrations become code-based skills, the model practices on one source board, offline and online self-improvement alternate under audit, and a new Astra uses the frozen CALIPER to disassemble a board."
      ko: "네 모듈로 된 도식. 시연을 code-based skill로 바꾸고, source board 한 장에서 연습하고, 감사 아래 offline과 online self-improvement를 번갈아 하고, 새 Astra가 고정된 CALIPER로 보드를 분해한다."
    caption:
      en: "Follow the top chain from one demonstration per kind to the frozen CALIPER. In the second module the feedback is the measured pose error along x, y and z. In the third, offline revision and online practice alternate under a limit of three decisions, and Claude Fable 5.2 audits after each round."
      ko: "위쪽 줄을 따라 종류별 시연 한 번에서 고정된 CALIPER까지 읽는다. 둘째 모듈의 feedback은 x·y·z 축으로 측정한 pose error다. 셋째 모듈에서는 세 번의 결정 제한 아래 offline 수정과 online 연습이 번갈아 진행되고, 라운드마다 Claude Fable 5.2가 감사한다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/html/2612.40330v1#S0.F2
  - image: /paper/p/2612.40330/images/stars-figure-5-approach-results.png
    alt:
      en: "Three panels: mean distance to the start pose after each decision on board E, approach success rate on six boards, and time and tokens per successful task on board E."
      ko: "세 패널. 보드 E에서 결정마다 start pose까지의 평균 거리, 여섯 보드의 approach success rate, 보드 E에서 성공한 task당 시간과 token."
    caption:
      en: "(a) The vertical axis is logarithmic. After one decision STARS* is at 132 mm, where Direct Control is after two. (b) STARS* against the harness with π₀.₅ on each board. (c) Time and tokens per successful task on board E, with failed attempts included."
      ko: "(a) 세로축은 log 눈금이다. STARS*는 결정 한 번 뒤에 132 mm에 있고 Direct Control은 두 번 뒤에 그 거리에 온다. (b) 보드별 STARS*와 π₀.₅ harness. (c) 보드 E에서 성공한 task당 시간과 token으로, 실패한 시도의 몫이 포함된다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/html/2612.40330v1#S3.F5
  - image: /paper/p/2612.40330/images/stars-figure-4-precision.png
    alt:
      en: "Bar charts of the mean distance from the final gripper pose to the start pose on board E for five component kinds and all parts, under Direct Control, Online STARS, STARS* and Offline+ STARS*."
      ko: "보드 E에서 최종 그리퍼 pose와 start pose 사이의 평균 거리를 다섯 종류와 전체 부품에 대해 Direct Control, Online STARS, STARS*, Offline+ STARS* 순으로 그린 막대 그래프."
    caption:
      en: "Each group compares the four conditions for one component kind. RAM stays above 12 mm at every stage. For the CPU the two right bars are 2.7 mm and 3.1 mm while the passes in Table I are 3 and 7 of 10, so a smaller mean distance does not mean more approaches inside the box. Error bars are 95% confidence intervals."
      ko: "묶음 하나가 부품 종류 하나의 네 조건이다. RAM은 어느 단계에서도 12 mm를 넘는다. CPU의 오른쪽 두 막대는 2.7 mm와 3.1 mm인데 Table I의 통과 횟수는 10회 중 3회와 7회다. 평균 거리가 짧다고 상자 안에서 끝난 접근이 많은 것은 아니다. 오차 막대는 95% 신뢰구간이다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/html/2612.40330v1#S3.F4
---

## At a Glance

- **Problem.** A fixed removal motion succeeds only if the open gripper starts inside a small box around the right pose on the part. For a CPU fan the box allows ±1.0 mm on one axis, and the pose changes with every board and placement. Driving the arm directly from two RGB views, GPT-6.2 Astra ended 20.6 mm away on average on one unseen board.
- **Contribution.** STARS\* splits each removal in two. The model brings the gripper to that start pose in at most three decisions, then a waypoint program written from one teleoperated demonstration takes the part off and sorts it with no model call.
- **Novelty.** The model writes its own library, CALIPER, which holds notes and code for measuring distance with this robot’s uncalibrated cameras. While it practices on one board, its feedback is the measured pose error and how many decisions the approach took. A second model, Claude Fable 5.2, audits every round for leaked part positions and heights before the library is frozen.
- **Evidence.** On a real UR5e, approaches ended inside the box in 51 of 51 trials on the practice board at a new placement and in 181 of 280 on five unseen boards. On one unseen board the same model without the library succeeded in 6 of 79.
- **Limitation.** RAM modules stayed at 6 of 20 on that board. Success is scored against start poses that a person taught for every part, and every test uses the same arm, gripper and cameras.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Take the CPU fan on a motherboard the system has never seen. Removing it is the same sequence of contact motions on every board, so STARS\* stores that sequence as code. What changes from board to board is where the open gripper has to be when the code starts, the **start pose**. Getting there is called the **approach**, and it is left to a model, GPT-6.2 Astra with fixed weights at the xhigh level of reasoning effort. The model sees a fixed side RGB camera, an inclined wrist RGB camera and the measured pose of the gripper. It has no depth image, camera calibration, force sensing, goal pose or demonstration of the approach. [§III-A][problem] · [§IV-A][setup]

### The box the approach has to hit

For each of five component kinds (CPU fan, RAM module, connector, graphics card, CPU), an operator records one teleoperated demonstration on one part. It begins at the start pose and ends once the gripper lets the part go at the sorting place for its kind. The operator also defines a **success region**, the offsets from the start pose that the physical clearance around the part can tolerate. For the CPU fan the region is ±1.0 mm along the jaw opening (x), ±5.0 mm across it (y) and ±2.7 mm vertically (z). [§III-A][problem] · [Table I][table1]

The model turns the demonstration into a **code-based skill**. From the recorded gripper poses, gripper openings and RGB views it picks the frames to use as waypoints. Waypoints for the removal are defined relative to the start pose, so they follow the part. Waypoints for transport and release stay fixed in the robot base frame. The model then runs the skill on the robot, starting from poses at the edge of the success region, and edits the waypoints after seeing the views and outcome of each run. It stops when every run removes and sorts the part. From then on the skill runs without a model call, and an approach only has to end inside the box. [§III-B][skills] · [Fig. 2][fig2]

### Three decisions on an unseen board

Deployment begins with a **core Astra** that keeps one continuous session for the whole board. Looking at the board from the home pose, it expands the given order of component kinds into a parts list with a sentence for each part, then turns the gripper to line up with the board. For each part it hands over to a **new Astra** that has no memory of the practice. The new model is given the task description for the kind, the frozen CALIPER, the parts list, a record of what has already been removed, and a clearance height that is above every part. The height is redrawn at random on every trial, so it carries no depth information. A decision is one of three things: a move of the gripper along the base axes, a call to a CALIPER routine, or a declaration that the start pose has been reached. [§III-E][deploy] · [Algorithm 1, lines 16–20][alg1]

1. **Decision 1 travels to a point above the fan.** The model picks a feature on the part and finds the same point in both the side view and the wrist view. CALIPER tells it how to turn that match into a lateral move. The gripper ends above the feature, no lower than the clearance height. Averaged over all parts of unseen board E, this decision cut the distance to the start pose from 343 mm to 132 mm. [§III-E][deploy] · [Fig. 5a][fig5]
2. **Decision 2 is a descent that doubles as a measurement.** The gripper goes straight down and stops near the part, at a pose where the wrist view can still read the feature. The robot state reports how far the gripper actually moved, and the wrist view shows how far the feature moved in the image. The board E average after this decision was 53.7 mm. [§III-E][deploy] · [Fig. 5a][fig5]
3. **Decision 3 turns the measurement into the final move.** Comparing how far the feature moved in the wrist view with the measured travel of the gripper gives the remaining distance. The model uses that distance to center the fingertip pads and lower the open gripper to the start pose. On board E the final distance averaged 5.9 mm over all parts and 2.0 mm for the CPU fan, and all 10 fan approaches ended inside the box. [§III-E][deploy] · [Fig. 4][fig4] · [Table I][table1]

{% assign fan = page.figures[1] %}{% include paper-figure.html figure=fan lang="en" %}

The paper does not print the routine behind decision 3. The geometry is simple for an ideal camera that looks along its direction of travel. If a point moves from 60 to 150 pixels away from the center of expansion during a 150 mm descent, the image has grown 2.5 times, the camera is 2.5 times closer, and 150 × 60 / (150 − 60) = 100 mm remain to the point. These numbers are my own illustration. The real wrist camera is inclined and has no calibration, so CALIPER stores facts the model found from its own motion, such as the point in the image that the view expands around as the gripper descends, and where the open fingertip pads sit relative to a feature once the gripper is at the start pose. [§III-C][caliper]

### How the notes were written

CALIPER lives outside the model as two kinds of text, notes written in words and routines written in code. The notes cover the robot, its cameras and the component kinds. The routines calculate moves. A short section is shared, and each component kind has a section of its own. The same model wrote all of it on one **source board** in three stages. [§III-C][caliper] · [Fig. 2][fig2]

**Exploration.** With no task assigned, the model moves the arm and relates each measured displacement to the change it produces in the RGB views. It also writes the task description for each component kind from those views.

**Online practice.** The model practices approaches on the source board, fitted in turn with different CPU fans and graphics cards, which keeps its precision from depending on a single part. After each approach it first judges the result from its own views. It is then told its measured pose error and how many decisions it used, and nothing else, and it revises its notes and routines. This stage has no limit on decisions. Its product is the initial CALIPER. [§III-D][rsi]

**Offline updates under the limit.** Each approach is now limited to three decisions, a number the authors chose to reduce time and token cost. To compress the longer approaches learned online, the model revises the section of each kind from many recorded trials at once. It verifies a revision by replay. A new Astra is given the revised library together with the views and robot state recorded in a past trial, and the pose its decisions would have reached is checked against the reference start pose. The revision survives only if replay gets no worse on earlier trials and improves on new ones. The new ones include the one third of trials that is withheld from every offline update. Practice on the robot then resumes under the limit, and the following offline update checks that the online edits did not undo earlier gains. The rounds end when the offline result for the whole library shows improvement on new trials with no decline on earlier ones, and the model completes its online tests. [§III-D][rsi] · [Algorithm 1, lines 4–15][alg1]

{% assign build = page.figures[2] %}{% include paper-figure.html figure=build lang="en" %}

A written criterion restricts CALIPER to knowledge that transfers. Part coordinates, the heights of parts and start poses, and records of individual trials may not appear in it. Claude Fable 5.2 checks the library, and the way each version was produced, against this criterion after every online and offline round. A human operator freezes the library once the final check is done. The paper does not report how many revisions the audit rejected, and the text of the library is not published. For comparison, [the RUA-Arena benchmark has its evaluator freeze the code, skills, prompts and memory that an agent built during practice](/paper/p/2612.37516/), all in simulation. Here the separation rests on a second model’s reading of the library and a person’s final freeze. [§III-C][caliper] · [§III-D][rsi]

### After the third decision

The skill starts from the pose where the third decision ended. It runs its waypoints with no model call and no force sensing, carries the fan to the sorting place for fans and releases it. The core Astra then inspects the views of the result and moves on to the next part on its list. In the disassembly shown in Fig. 3 the fan goes first and the CPU, which sits under it, goes last. The paper describes no retry after a failed approach, and the trials ran without intervention. An approach counts as a success when the measured offset of the gripper from a reference start pose falls inside the success region, with the bounds relaxed by 0.5 mm. An operator teaches that reference pose for each part on each board. [§III-E][deploy] · [§III-A][problem] · [Fig. 3][fig3]

By contrast, [Contact Harness keeps a VLM in the loop during contact, requesting wrist force and tactile readings between short contact actions](/paper/p/2611.29377/). The STARS\* authors cite that work as the real-robot harness that relies on real-time force feedback. [§II][related]

## Evidence

Everything was measured on one physical setup, a UR5e arm with a Robotiq 2F-85 gripper and extended fingers plus the two RGB cameras, with no simulation. The task suite is the authors’ own, with the source board used for practice and five unseen motherboards, A to E. The source board is tested at a new placement. Boards A to D are placed at random, C and D are also rotated by a random angle, and all four carry parts that the source board does not have. Board E carries eight parts. Each part is approached 10 times with no human intervention. The arm starts from one of three randomly chosen initial poses, and the same three are used for every part. Time and tokens are reported per successful task and include what failed attempts consumed. [§IV-A][setup] · [§IV-B][protocol]

| Boards (real UR5e, authors’ own suite) | Comparison | Approaches ending inside the success region | Time and tokens per successful task |
| --- | --- | --- | --- |
| Source board at a new placement, 5 parts | STARS\* vs. harness with π₀.₅ | **51/51** vs. 9/51 | 1.4 min and 151k vs. 5.0 min and 546k |
| Unseen boards A–D, 20 parts | STARS\* vs. harness with π₀.₅ | **128/200** vs. 6/200 | 3.3 min and 249k vs. 39.5 min and 3.38M |
| Unseen board E, 8 parts | Direct Control vs. STARS\*: the same model without and with CALIPER | 6/79 (7.6%) vs. **53/80 (66.2%)** | 32.5 min and 473k vs. 1.8 min and 238k |
| Unseen board E, 8 parts | Harness with π₀.₅: a fine-tuned VLA replaces the third decision | 3/80 (3.8%) | 18.6 min and 2.68M |
| Unseen board E, 8 parts | Stages of the library: Online STARS → STARS\* → Offline+ STARS\* | 42/80 → 53/80 → 60/80 | 3.4 → 1.8 → 1.8 min. 296k → 238k → 216k |

All rows are from [Table I][table1]. Over the five unseen boards STARS\* succeeded in 181 of 280 approaches (64.6%) and the harness with π₀.₅ in 9 of 280 (3.2%). Table I lists 11 trials for the CPU on the source board and 19 for Direct Control on the graphics cards of board E, without explanation. [§IV-C][results]

**The board E pair is the controlled comparison.** Direct Control keeps the model, views, robot state, moves, task descriptions, decision limit and skill, and removes only the library. The gap opens at the first decision. After one decision STARS\* is 132 mm from the start pose on average, which is where Direct Control is after two, and the final distances are 5.9 mm and 20.6 mm. Direct Control’s last decision still takes it from 132 mm to 20.6 mm, so the limit cuts it off while it is still closing in. The paper has no Direct Control run with more decisions. The result therefore shows what the library adds under a limit of three decisions (my reading). [Fig. 5a][fig5] · [Fig. 4][fig4]

{% assign approach = page.figures[3] %}{% include paper-figure.html figure=approach lang="en" %}

**The π₀.₅ rows test a different substitution.** That baseline keeps the first two STARS\* decisions and replaces only the third with π₀.₅, a VLA fine-tuned on source-board data of the last approach segment. On the source board it succeeded 9 times in 51, all on RAM and the graphics card. Those are the two kinds with the most room on their tightest axis, 4 mm and 8 mm in total (my reading of Table I). The paper does not state how much data the VLA was fine-tuned on. These rows show that this policy missed millimeter-sized boxes. They do not bound what a VLA could do with more data. [§IV-A][setup] · [§IV-C][results]

**Stage by stage, the gains are uneven across kinds.** Online STARS uses the initial library from online practice alone, STARS\* the frozen library, and Offline+ STARS\* a library that was revised offline once more, using the test trials recorded on boards A to D. The three stages run under the same three-decision limit, and board E is the only board that Offline+ has not learned from. The next table combines the counts of Table I with the mean final distances of Fig. 4 for board E. [§IV-B][protocol]

| Kind (parts on board E) | Success region x / y / z (mm) | Direct Control | Online STARS | STARS\* | Offline+ STARS\* |
| --- | --- | --- | --- | --- | --- |
| CPU fan (1) | ±1.0 / ±5.0 / ±2.7 | 0/10 · 10.4 mm | 5/10 · 3.6 mm | 10/10 · 2.0 mm | 10/10 · 3.0 mm |
| RAM (2, not on the source board) | ±2.0 / ±31.0 / −5 to 11 | 3/20 · 22.1 mm | 3/20 · 18.5 mm | 6/20 · 12.8 mm | 6/20 · 15.3 mm |
| Connector (2, not on the source board) | ±1.5 / ±4.0 / ±4.0, or −4 to 6 for larger connectors | 1/20 · 15.6 mm | 14/20 · 5.9 mm | 17/20 · 4.6 mm | 17/20 · 4.0 mm |
| Graphics card (2) | ±7.0 / ±4.0 / ±6.0 | 2/19 · 22.1 mm | 20/20 · 5.3 mm | 17/20 · 3.9 mm | 20/20 · 2.9 mm |
| CPU (1) | −2.5 to 0.2 / ±1.5 / ±1.5 | 0/10 · 35.0 mm | 0/10 · 7.2 mm | 3/10 · 2.7 mm | 7/10 · 3.1 mm |
| All parts (8) | – | 6/79 · 20.6 mm | 42/80 · 8.8 mm | 53/80 · 5.9 mm | 60/80 · 6.3 mm |

Each cell gives successful approaches out of trials, then how far the final gripper pose was from the start pose on average. [Table I][table1] · [Fig. 4][fig4]

RAM has the widest tolerance of any kind on one axis (±31 mm in y), yet the authors find it the most difficult kind to reach. On board E it passed 6 of 20 with the frozen library and 6 of 20 (30%) again after the further offline updates. It passed 16 of 50 on boards A to D, which makes 22 of 70 over the five unseen boards (my calculation). The authors’ explanation is that the last decision depends on a close-up wrist view in which a RAM module is hard to make out. The paper has no breakdown by axis or by decision that would test this explanation (my reading). [§IV-C][results]

Mean distance and success do not move together. For the CPU the frozen library ends 2.7 mm away on average and passes 3 of 10, while the Offline+ library ends 3.1 mm away and passes 7 of 10. Over all parts the mean distance rises from 5.9 mm to 6.3 mm while the passes rise from 53 to 60. Success is tested on each axis separately, and the CPU box is one-sided along x (−2.5 to 0.2 mm), so the direction of an error matters as much as its size (my reading). The graphics card dips between stages, at 20/20, 17/20 and 20/20. [Table I][table1] · [Fig. 4][fig4]

{% assign precision = page.figures[4] %}{% include paper-figure.html figure=precision lang="en" %}

**What 50% fewer tokens means.** Tokens are reported per successful task with failed attempts included. If that figure is total tokens divided by successes, Direct Control spent about 36k tokens per attempt (473k × 6/79) and STARS\* about 158k (238k × 53/80) (my calculation). One attempt with the library costs about 4.4 times more tokens. The saving per success comes from succeeding about 8.7 times as often. The paper gives no breakdown of where the tokens go. [Table I][table1] · [Fig. 5c][fig5]

**What the unseen boards add.** On every unseen board STARS\* ended more than half of its approaches inside the region (41/50, 26/50, 29/50, 32/50 and 53/80), and boards C and D were rotated. Parts absent from the source board were reached too, for example the connectors on boards A and B (7/10 and 4/10) and the graphics card on board C (7/10). The CPU fan, whose box is the narrowest on a single axis, succeeded in all 30 approaches on the three unseen boards that have one (my calculation). According to the authors, every successful approach was followed by a skill run that removed and sorted the part. Fig. 3 shows one complete disassembly of an unseen board, and the paper gives no count of boards completed from start to finish. [§IV-C][results] · [Fig. 3][fig3]

## Further Analysis

The design worth reusing is the division of labor. The motion that repeats is fixed in code after one demonstration. The part that varies becomes a measuring procedure that the model writes for its own cameras, keeps only when replays on earlier and held-out trials support it, and has audited for memorized positions. The board E pair shows that the precision comes from this library, since the same model passes 6 of 79 approaches without it and 53 of 80 with it. [Table I][table1]

**Limitation (authors).** The authors name thin, visually indistinct parts such as RAM as the main open problem. Shortening the approach to one decision and extending the system to other end-of-life products are left to future work. [§V][conclusion]

**Limitation (my reading).** Transfer is shown across boards and not across robots. CALIPER records facts about this wrist camera and these fingertip pads, and every test uses the same arm, gripper and cameras. Table I has ten trials per part on each board, which suggests one placement per board. Both practice and scoring depend on pose errors measured against poses that a person taught. [§IV-B][protocol] · [§III-A][problem]

**Proposed check.** Split the per-decision distances of Fig. 5a by component kind and by axis, using the board E trials already recorded. If the RAM error appears only in the last decision and along x, where RAM allows ±2.0 mm, the authors’ wrist-view explanation holds. If RAM is already far off after the second decision, that view cannot be the whole explanation.

### Related Papers

- [PARIS has a student policy learn from short corrections by Astra that the robot actually executes during training, then completes the last millimeters of an insertion with Astra disabled](/paper/p/2612.34830/)
- [VSAP has an agent design a visual-servoing controller offline from RGB-D views and camera transforms, and the fixed controller corrects the motion at every new image](/paper/p/2612.36946/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 정해진 분리 동작은 열린 그리퍼가 부품 위 정확한 자세 주변의 작은 상자 안에서 출발해야 성공한다. CPU fan에서 이 상자는 한 축으로 ±1.0 mm만 허용하고, 출발 자세는 보드와 놓인 위치마다 달라진다. GPT-6.2 Astra가 RGB 두 시점만 보고 팔을 직접 움직이면 처음 보는 보드 한 장에서 평균 20.6 mm 떨어진 곳에서 끝났다.
- **기여.** STARS\*는 부품 하나의 분리를 둘로 나눈다. 모델이 최대 세 번의 결정으로 그리퍼를 그 출발 자세(start pose)에 가져가고, 원격조종 시연 한 번에서 만든 waypoint 프로그램이 모델 호출 없이 부품을 떼어 분류한다.
- **Novelty.** 모델이 자기 라이브러리 CALIPER를 직접 쓴다. Calibration이 없는 이 로봇의 카메라로 거리를 재는 방법을 메모와 코드로 적은 것이다. 보드 한 장에서 연습하며 받는 feedback은 측정된 pose error와 사용한 결정 수다. 두 번째 모델 Claude Fable 5.2가 라운드마다 부품의 위치나 높이가 새어 들어갔는지 감사한 뒤에 라이브러리를 고정한다.
- **검증.** 실물 UR5e에서 접근이 상자 안에서 끝난 횟수는 연습한 보드를 새 위치에 놓았을 때 51회 중 51회, 처음 보는 보드 다섯 장에서 280회 중 181회였다. 처음 보는 보드 한 장에서 같은 모델이 라이브러리 없이 성공한 것은 79회 중 6회였다.
- **한계.** 그 보드에서 RAM은 20회 중 6회에 머물렀다. 성공 여부는 사람이 부품마다 가르친 start pose를 기준으로 채점했고, 모든 시험은 같은 팔·그리퍼·카메라에서 이루어졌다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

처음 보는 메인보드에 CPU fan이 달려 있다고 하자. Fan을 떼는 접촉 동작의 순서는 어느 보드에서나 같으므로 STARS\*는 이 순서를 코드로 저장한다. 보드마다 달라지는 것은 그 코드가 시작될 때 열린 그리퍼가 있어야 할 자세, 곧 **start pose**다. 거기까지 가는 과정을 **접근(approach)**이라 하고, 이 부분을 모델에 맡긴다. 모델은 가중치를 고정한 GPT-6.2 Astra이고 reasoning effort는 xhigh다. 모델이 보는 것은 고정된 측면 RGB 카메라, 기울여 단 손목 RGB 카메라, 측정된 그리퍼 pose다. Depth 영상, 카메라 calibration, force sensing, 목표 pose, 접근 시연은 주어지지 않는다. [§III-A][problem] · [§IV-A][setup]

### 접근이 맞혀야 하는 상자

부품 종류는 CPU fan, RAM, connector, graphics card, CPU 다섯 가지다. 운영자는 종류마다 부품 하나를 골라, start pose에서 출발해 그 종류의 분류 위치에 내려놓기까지를 원격조종으로 한 번 시연한다. 운영자는 **success region**도 정한다. Start pose 주변에서 부품이 허용하는 물리적 여유를 보고 정한 범위다. CPU fan은 그리퍼가 벌어지는 방향(x)으로 ±1.0 mm, 이를 가로지르는 방향(y)으로 ±5.0 mm, 수직 방향(z)으로 ±2.7 mm다. [§III-A][problem] · [Table I][table1]

모델은 이 시연을 **code-based skill**로 바꾼다. 기록된 그리퍼 pose, 그리퍼 벌어짐, RGB 영상을 읽고 waypoint로 쓸 프레임을 고른다. 부품을 떼는 구간의 waypoint는 start pose에 묶여 있어 부품을 따라 옮겨진다. 운반과 내려놓기의 waypoint는 robot base frame에 고정된다. 그다음 모델은 success region의 경계에 있는 pose에서 skill을 로봇으로 시험하고, 매 시험의 영상과 결과를 보며 waypoint를 고친다. 모든 시험에서 부품을 떼어 분류할 때까지 반복한다. 이후 skill은 모델 호출 없이 실행되고, 접근은 상자 안 어디에서든 끝나기만 하면 된다. [§III-B][skills] · [Fig. 2][fig2]

### 처음 보는 보드에서의 세 번의 결정

실행은 **core Astra**가 시작한다. 보드 한 장을 분해하는 동안 하나의 세션을 유지하는 모델이다. Home pose에서 찍은 영상을 보고, 정해진 종류 순서를 부품마다 한 문장인 목록으로 풀어 쓰고, 그리퍼를 돌려 보드 방향에 맞춘다. 부품마다 연습의 기억이 없는 **새 Astra**에게 일을 넘긴다. 새 Astra가 받는 것은 해당 종류의 task description, 고정된 CALIPER, 부품 목록, 이미 떼어낸 부품의 기록, 그리고 모든 부품보다 높은 clearance height다. 이 높이는 시도마다 무작위로 뽑으므로 깊이 정보를 알려 주지 않는다. 결정 한 번은 그리퍼를 base 축 방향으로 움직이라는 명령이거나, CALIPER의 루틴 호출이거나, start pose에 도달했다는 선언이다. [§III-E][deploy] · [Algorithm 1, 16–20행][alg1]

1. **첫 번째 결정은 fan 위쪽의 한 지점으로 이동한다.** 모델은 부품의 특징점 하나를 측면 영상과 손목 영상에서 서로 대응시킨다. 이렇게 맞춘 점에서 수평 이동량을 구하는 방법은 CALIPER에 적혀 있다. 그리퍼는 그 특징점 위로 이동하고 clearance height 이상을 유지한다. 처음 보는 보드 E의 모든 부품 평균으로 보면, 이 결정으로 start pose까지의 거리가 343 mm에서 132 mm로 줄었다. [§III-E][deploy] · [Fig. 5a][fig5]
2. **두 번째 결정은 하강이면서 측정이다.** 그리퍼는 수직으로 내려가, 손목 영상에서 특징점을 여전히 읽을 수 있는 부품 가까운 자세에서 멈춘다. 그리퍼가 실제로 얼마나 움직였는지는 robot state가 알려 주고, 특징점이 영상에서 얼마나 움직였는지는 손목 영상이 보여 준다. 이 결정 뒤 보드 E의 평균 거리는 53.7 mm였다. [§III-E][deploy] · [Fig. 5a][fig5]
3. **세 번째 결정은 그 측정을 마지막 이동으로 바꾼다.** 손목 영상에서 특징점이 움직인 양을 측정된 그리퍼 이동량과 비교하면 남은 거리가 나온다. 모델은 이 값으로 손가락 끝 패드를 가운데에 맞추고 열린 그리퍼를 start pose까지 내린다. 보드 E에서 최종 거리는 모든 부품 평균 5.9 mm, CPU fan 평균 2.0 mm였고, fan 접근 10회는 모두 상자 안에서 끝났다. [§III-E][deploy] · [Fig. 4][fig4] · [Table I][table1]

{% assign fan = page.figures[1] %}{% include paper-figure.html figure=fan lang="ko" %}

원문은 세 번째 결정에 쓰이는 루틴을 싣지 않았다. 진행 방향을 똑바로 바라보는 이상적인 카메라라면 원리는 간단하다. 150 mm 내려가는 동안 어떤 점이 영상의 확대 중심에서 60 픽셀이던 거리가 150 픽셀이 됐다면, 영상이 2.5배 커졌으니 카메라는 2.5배 가까워졌고 그 점까지 150 × 60 / (150 − 60) = 100 mm가 남았다. 이 숫자는 필자가 만든 예시다. 실제 손목 카메라는 기울어져 있고 calibration도 없다. 그래서 CALIPER에는 모델이 자기 움직임에서 찾아낸 사실이 적혀 있다. 그리퍼가 내려갈 때 영상이 어느 점을 중심으로 커지는지, start pose에서 열린 손가락 끝 패드가 특징점에 대해 어디에 놓이는지가 그 예다. [§III-C][caliper]

### 메모는 어떻게 쓰였나

CALIPER는 모델 밖에 보관하는 글로 된 메모(notes)와 코드로 된 루틴(routines)이다. 짧은 공통 부분과 종류별 부분으로 이루어진다. 메모는 로봇, 카메라, 부품 종류를 설명하고 루틴은 이동량을 계산한다. 전부 같은 모델이 **source board** 한 장에서 세 단계에 걸쳐 썼다. [§III-C][caliper] · [Fig. 2][fig2]

**탐색.** 과제 없이 팔을 움직이며, 측정된 팔의 이동량과 RGB 영상의 변화를 연결한다. 이 영상에서 종류별 task description도 쓴다.

**Online 연습.** Source board에 서로 다른 CPU fan과 graphics card를 바꿔 달며 접근을 연습한다. 정밀도가 특정 부품 하나에 의존하지 않게 하려는 것이다. 접근이 끝나면 모델은 먼저 자기 영상으로 결과를 평가한다. 그다음 측정된 pose error와 사용한 결정 수를 받는다. Feedback은 이 둘뿐이다. 모델은 이를 보고 메모와 루틴을 고친다. 이 단계에는 결정 수 제한이 없고, 결과물이 초기 CALIPER다. [§III-D][rsi]

**제한 아래의 offline 갱신.** 이제 접근 한 번은 세 번의 결정으로 제한된다. 저자들이 시간과 token 비용을 줄이려고 정한 수다. Online에서 익힌 긴 접근을 이 제한 안으로 줄이기 위해, 모델은 기록된 여러 시도를 한꺼번에 보고 종류별 부분을 고친다. 고친 내용은 replay로 검증한다. 수정된 라이브러리를 받은 새 Astra가 한 시도의 기록된 영상과 robot state를 보고 결정을 내리고, 그 결정대로라면 도달했을 pose를 기준 start pose와 비교한다. Replay 결과가 이전 시도에서는 나빠지지 않고 새 시도에서는 좋아져야 수정을 채택한다. 새 시도에는 모든 offline 갱신에서 제외해 둔 3분의 1이 포함된다. 그 뒤 모델은 같은 제한 아래에서 다시 로봇으로 연습하고, 다음 offline 갱신은 online에서 고친 내용 때문에 이전 성능이 떨어지지 않았는지 확인한다. 라운드는 라이브러리 전체의 offline 결과가 새 시도에서 좋아지고 이전 시도에서 나빠지지 않으며, 모델이 online 시험을 마칠 때까지 반복된다. [§III-D][rsi] · [Algorithm 1, 4–15행][alg1]

{% assign build = page.figures[2] %}{% include paper-figure.html figure=build lang="ko" %}

글로 적힌 기준 하나가 CALIPER에 담을 내용을 다른 보드로 옮겨 쓸 수 있는 지식으로 제한한다. 부품의 좌표, 부품이나 start pose의 높이, 개별 시도의 기록은 넣을 수 없다. Online과 offline 라운드가 끝날 때마다 Claude Fable 5.2가 라이브러리와 그것이 만들어진 과정을 이 기준에 비추어 감사하고, 마지막 확인 뒤에 사람이 라이브러리를 고정한다. 감사에서 수정이 몇 건 반려됐는지는 보고되지 않았고 라이브러리의 본문도 공개되지 않았다. 비교하자면 [RUA-Arena benchmark에서는 평가기가 agent가 연습 중 만든 코드·skill·prompt·memory를 고정한다](/paper/p/2612.37516/). 그쪽은 모두 simulation이다. 여기서는 두 번째 모델이 라이브러리를 읽고 사람이 마지막에 고정하는 절차가 그 구분을 맡는다. [§III-C][caliper] · [§III-D][rsi]

### 세 번째 결정 이후

Skill은 세 번째 결정이 끝난 자세에서 출발한다. 모델 호출도 force sensing도 없이 waypoint를 차례로 실행해 fan을 fan 분류 위치로 옮겨 내려놓는다. Core Astra는 결과 영상을 확인하고 목록의 다음 부품으로 넘어간다. Fig. 3의 분해에서는 fan이 가장 먼저, 그 아래에 있는 CPU가 가장 나중에 나온다. 접근이 실패했을 때의 재시도는 원문에 설명되어 있지 않고, 시험은 사람의 개입 없이 진행됐다. 접근의 성공은 기준 start pose로부터 측정한 그리퍼의 offset이 success region 안에 들어오는지로 판정하며, 이때 경계를 0.5 mm 넓혀 준다. 기준 start pose는 운영자가 보드마다 부품마다 가르친 것이다. [§III-E][deploy] · [§III-A][problem] · [Fig. 3][fig3]

반면 [Contact Harness는 접촉 중에도 VLM이 개입해 짧은 접촉 동작 사이에 손목 force와 tactile 값을 요청한다](/paper/p/2611.29377/). STARS\* 저자들은 이 연구를 실시간 force feedback에 의존하는 실물 harness로 인용한다. [§II][related]

## 검증 결과

모든 결과는 하나의 실물 장치에서 측정했다. UR5e 팔에 손가락을 연장한 Robotiq 2F-85 그리퍼를 달고 RGB 카메라 두 대를 썼으며 simulation은 쓰지 않았다. Task suite는 저자들이 직접 구성한 것으로, 연습에 쓴 source board와 처음 보는 메인보드 다섯 장(A–E)이다. Source board는 새 위치에 놓고 시험했다. 보드 A–D는 무작위 위치에 놓았고 C와 D는 무작위 각도로 돌려 놓았으며, 네 장 모두 source board에 없는 부품을 갖고 있다. 보드 E에는 부품이 여덟 개 있다. 부품마다 사람의 개입 없이 10회 접근했고, 무작위로 정한 세 가지 초기 팔 자세를 모든 부품에 똑같이 썼다. 시간과 token은 성공한 task 하나당 값이며 실패한 시도에 쓴 양도 포함한다. [§IV-A][setup] · [§IV-B][protocol]

| 보드 (실물 UR5e, 저자 자체 suite) | 비교 조건 | Success region 안에서 끝난 접근 | 성공한 task당 시간과 token |
| --- | --- | --- | --- |
| Source board를 새 위치에, 부품 5개 | STARS\*와 π₀.₅ harness | **51/51** 대 9/51 | 1.4분·151k 대 5.0분·546k |
| 처음 보는 보드 A–D, 부품 20개 | STARS\*와 π₀.₅ harness | **128/200** 대 6/200 | 3.3분·249k 대 39.5분·3.38M |
| 처음 보는 보드 E, 부품 8개 | Direct Control과 STARS\*. 같은 모델에 CALIPER가 없을 때와 있을 때 | 6/79(7.6%) 대 **53/80(66.2%)** | 32.5분·473k 대 1.8분·238k |
| 처음 보는 보드 E, 부품 8개 | π₀.₅ harness. Fine-tuning한 VLA가 세 번째 결정을 대신함 | 3/80(3.8%) | 18.6분·2.68M |
| 처음 보는 보드 E, 부품 8개 | 라이브러리의 단계. Online STARS → STARS\* → Offline+ STARS\* | 42/80 → 53/80 → 60/80 | 3.4 → 1.8 → 1.8분. 296k → 238k → 216k |

모든 행은 [Table I][table1]에서 가져왔다. 처음 보는 보드 다섯 장 전체로는 STARS\*가 280회 중 181회(64.6%), π₀.₅ harness가 280회 중 9회(3.2%) 성공했다. Table I에는 source board의 CPU가 11회, 보드 E의 graphics card에 대한 Direct Control이 19회로 적혀 있고 이유는 설명되어 있지 않다. [§IV-C][results]

**보드 E의 한 쌍이 통제된 비교다.** Direct Control은 모델, 영상, robot state, 이동 명령, task description, 결정 수 제한, skill을 그대로 두고 라이브러리만 뺀다. 차이는 첫 결정에서 벌어진다. STARS\*는 결정 한 번 뒤에 start pose에서 평균 132 mm 떨어져 있는데, Direct Control은 두 번 뒤에야 그 거리에 온다. 최종 거리는 5.9 mm와 20.6 mm다. Direct Control은 마지막 결정에서도 132 mm에서 20.6 mm로 줄어드는 중이었으므로, 아직 좁혀 가는 도중에 제한에 걸린 셈이다. 원문에는 결정 수를 늘린 Direct Control 실험이 없다. 따라서 이 결과는 세 번의 결정이라는 제한 아래에서 라이브러리가 더한 몫을 보여 준다(필자의 판단). [Fig. 5a][fig5] · [Fig. 4][fig4]

{% assign approach = page.figures[3] %}{% include paper-figure.html figure=approach lang="ko" %}

**π₀.₅ 행은 다른 것을 바꾼 실험이다.** 이 baseline은 STARS\*의 앞의 두 결정을 그대로 쓰고 세 번째만 π₀.₅로 바꾼다. 접근의 마지막 구간에 대한 source board 데이터로 fine-tuning한 VLA다. Source board에서 51회 중 9회 성공했는데 모두 RAM과 graphics card였다. 가장 좁은 축의 허용 폭이 각각 4 mm와 8 mm로, 다섯 종류 가운데 여유가 가장 큰 두 종류다(Table I에 대한 필자의 판단). VLA를 얼마나 많은 데이터로 fine-tuning했는지는 원문에 없다. 이 행들은 이 policy가 mm 크기의 상자를 맞히지 못했다는 것을 보여 준다. 데이터를 더 준 VLA가 어디까지 할 수 있는지는 정해 주지 않는다. [§IV-A][setup] · [§IV-C][results]

**단계별 향상은 종류마다 고르지 않다.** Online STARS는 online 연습만으로 만든 초기 라이브러리를, STARS\*는 고정된 라이브러리를, Offline+ STARS\*는 보드 A–D의 시험 기록으로 offline 갱신을 더한 라이브러리를 쓴다. 세 조건 모두 세 번의 결정 제한 아래에서 시험했고, Offline+가 배우지 않은 보드는 E뿐이다. 아래 표는 보드 E에 대해 Table I의 횟수와 Fig. 4의 평균 최종 거리를 합친 것이다. [§IV-B][protocol]

| 종류 (보드 E의 부품 수) | Success region x / y / z (mm) | Direct Control | Online STARS | STARS\* | Offline+ STARS\* |
| --- | --- | --- | --- | --- | --- |
| CPU fan (1) | ±1.0 / ±5.0 / ±2.7 | 0/10 · 10.4 mm | 5/10 · 3.6 mm | 10/10 · 2.0 mm | 10/10 · 3.0 mm |
| RAM (2, source board에 없는 부품) | ±2.0 / ±31.0 / −5부터 11 | 3/20 · 22.1 mm | 3/20 · 18.5 mm | 6/20 · 12.8 mm | 6/20 · 15.3 mm |
| Connector (2, source board에 없는 부품) | ±1.5 / ±4.0 / ±4.0, 큰 connector는 −4부터 6 | 1/20 · 15.6 mm | 14/20 · 5.9 mm | 17/20 · 4.6 mm | 17/20 · 4.0 mm |
| Graphics card (2) | ±7.0 / ±4.0 / ±6.0 | 2/19 · 22.1 mm | 20/20 · 5.3 mm | 17/20 · 3.9 mm | 20/20 · 2.9 mm |
| CPU (1) | −2.5부터 0.2 / ±1.5 / ±1.5 | 0/10 · 35.0 mm | 0/10 · 7.2 mm | 3/10 · 2.7 mm | 7/10 · 3.1 mm |
| 전체 (8) | – | 6/79 · 20.6 mm | 42/80 · 8.8 mm | 53/80 · 5.9 mm | 60/80 · 6.3 mm |

각 칸은 성공한 접근 수/시도 수와, 최종 그리퍼 pose에서 start pose까지의 평균 거리다. [Table I][table1] · [Fig. 4][fig4]

RAM은 한 축의 허용 범위가 다섯 종류 가운데 가장 넓은데도(y로 ±31 mm) 저자들이 가장 도달하기 어렵다고 본 종류다. 보드 E에서 고정된 라이브러리로 20회 중 6회였고, offline 갱신을 더한 뒤에도 20회 중 6회(30%)였다. 보드 A–D에서는 50회 중 16회였으므로 처음 보는 보드 다섯 장 전체로는 70회 중 22회다(필자의 계산). 저자들은 마지막 결정이 부품 가까이에서 본 손목 영상에 의존하는데 거기서 RAM을 구별하기 어렵다고 설명한다. 이 설명을 확인할 수 있는 축별·결정별 분석은 원문에 없다(필자의 판단). [§IV-C][results]

평균 거리와 성공 횟수는 같은 방향으로 움직이지 않는다. CPU에서 고정된 라이브러리는 평균 2.7 mm 떨어진 곳에서 끝나고 10회 중 3회 통과했는데, Offline+ 라이브러리는 평균 3.1 mm에서 끝나고 10회 중 7회 통과했다. 전체 부품으로 보아도 평균 거리는 5.9 mm에서 6.3 mm로 늘었는데 통과 횟수는 53회에서 60회로 늘었다. 성공은 축마다 따로 판정하고, CPU의 상자는 x 방향으로 한쪽에 치우쳐 있다(−2.5부터 0.2 mm). 오차의 크기만큼 방향도 중요하다는 뜻이다(필자의 판단). Graphics card는 중간 단계에서 내려갔다가 돌아온다(20/20, 17/20, 20/20). [Table I][table1] · [Fig. 4][fig4]

{% assign precision = page.figures[4] %}{% include paper-figure.html figure=precision lang="ko" %}

**Token 50% 절감이 뜻하는 것.** Token은 성공한 task 하나당 값이고 실패한 시도의 몫을 포함한다. 이 값이 전체 token을 성공 횟수로 나눈 것이라면, 시도 한 번에 Direct Control은 약 36k(473k × 6/79), STARS\*는 약 158k(238k × 53/80)를 썼다(필자의 계산). 라이브러리를 쓰는 시도 한 번은 token이 약 4.4배 더 든다. 성공당 절감은 약 8.7배 더 자주 성공하는 데서 나온다. Token이 어디에 쓰였는지의 내역은 원문에 없다. [Table I][table1] · [Fig. 5c][fig5]

**처음 보는 보드들이 더해 주는 것.** STARS\*는 처음 보는 보드 각각에서 접근의 절반 넘게 성공했다(41/50, 26/50, 29/50, 32/50, 53/80). 돌려 놓은 보드 C와 D도 포함된다. Source board에 없는 부품에도 도달했다. 보드 A와 B의 connector(7/10, 4/10), 보드 C의 graphics card(7/10)가 그 예다. 한 축의 허용 범위가 가장 좁은 CPU fan은 fan이 있는 처음 보는 보드 세 장에서 30회 모두 성공했다(필자의 계산). 저자들은 접근이 성공한 뒤에는 code-based skill이 매번 부품을 떼어 분류했다고 보고한다. 보드 한 장을 끝까지 분해한 사례는 Fig. 3에 하나 실려 있고, 처음부터 끝까지 분해를 마친 보드 수는 보고되지 않았다. [§IV-C][results] · [Fig. 3][fig3]

## 추가 분석

가져갈 만한 설계는 역할을 나눈 방식이다. 반복되는 동작은 시연 한 번으로 코드에 고정한다. 달라지는 부분은 모델이 자기 카메라에 맞춰 쓴 측정 절차로 바꾸고, 이전 시도와 제외해 둔 시도의 replay가 뒷받침하는 수정만 남기며, 위치를 외운 내용이 없는지 감사한다. 보드 E의 한 쌍은 정밀도가 이 라이브러리에서 나온다는 것을 보여 준다. 같은 모델이 라이브러리 없이는 79회 중 6회, 있으면 80회 중 53회 통과했기 때문이다. [Table I][table1]

**한계(저자).** RAM처럼 얇고 영상에서 구별하기 어려운 부품이 가장 큰 미해결 문제다. 접근을 결정 한 번으로 줄이는 것과 다른 폐제품으로 확장하는 것은 후속 연구로 남겼다. [§V][conclusion]

**한계(필자의 판단).** 전이는 보드 사이에서 확인됐고 로봇 사이에서는 확인되지 않았다. CALIPER에는 이 손목 카메라와 이 손가락 끝 패드에 대한 사실이 적혀 있고, 모든 시험이 같은 팔·그리퍼·카메라를 썼다. Table I은 보드마다 부품당 10회이므로 보드 한 장은 한 위치에서만 시험된 것으로 보인다. 연습과 채점 모두 사람이 가르친 pose를 기준으로 측정한 pose error에 의존한다. [§IV-B][protocol] · [§III-A][problem]

**확인 제안.** 이미 기록된 보드 E 시도를 써서 Fig. 5a의 결정별 거리를 부품 종류와 축별로 나누어 본다. RAM의 오차가 마지막 결정에서만, 그것도 허용 범위가 ±2.0 mm인 x 방향에서 나타난다면 손목 영상에 대한 저자들의 설명이 맞다. 두 번째 결정 뒤에 이미 크게 벗어나 있다면 그 설명만으로는 부족하다.

[problem]: https://arxiv.org/html/2612.40330v1#S3.SS1
[skills]: https://arxiv.org/html/2612.40330v1#S3.SS2
[caliper]: https://arxiv.org/html/2612.40330v1#S3.SS3
[rsi]: https://arxiv.org/html/2612.40330v1#S3.SS4
[deploy]: https://arxiv.org/html/2612.40330v1#S3.SS5
[alg1]: https://arxiv.org/html/2612.40330v1#alg1
[related]: https://arxiv.org/html/2612.40330v1#S2
[setup]: https://arxiv.org/html/2612.40330v1#S4.SS1
[protocol]: https://arxiv.org/html/2612.40330v1#S4.SS2
[results]: https://arxiv.org/html/2612.40330v1#S4.SS3
[conclusion]: https://arxiv.org/html/2612.40330v1#S5
[table1]: https://arxiv.org/html/2612.40330v1#S3.T1
[fig2]: https://arxiv.org/html/2612.40330v1#S0.F2
[fig3]: https://arxiv.org/html/2612.40330v1#S3.F3
[fig4]: https://arxiv.org/html/2612.40330v1#S3.F4
[fig5]: https://arxiv.org/html/2612.40330v1#S3.F5

### 관련 논문

- [PARIS는 학습 중 로봇이 실제로 실행한 교사 Astra의 짧은 교정으로 학생 policy를 가르치고, 삽입의 마지막 몇 mm는 Astra 없이 끝낸다](/paper/p/2612.34830/)
- [VSAP에서는 agent가 RGB-D 영상과 camera transform으로 visual servoing 제어기를 미리 설계하고, 고정된 제어기가 새 영상마다 동작을 고친다](/paper/p/2612.36946/)
