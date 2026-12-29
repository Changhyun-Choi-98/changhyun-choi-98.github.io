---
layout: paper-brief
nav_exclude: true
section: paper
title: "SimFoundry: Closed-Loop Simulation Generation with Embodied Program Validation"
description: "SimFoundry checked bimanual robot programs before simulation. Review took 3.13 minutes per task, yet total time fell from 17.44 to 15.12 minutes."
paper_id: arxiv:2612.44077
permalink: /paper/p/2612.44077/
comment_id: paper-2612.44077
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Wei Liu", "Jiaqi Cheng", "Zhaoren Zhou", "Shangze Li", "Chuancheng Shi"]
affiliations: ["Faculty of Information Science and Computing, University of Macau", "Trustworthy and General Artificial Intelligence Lab, Westlake University", "School of Artificial Intelligence, Tianjin University of Science and Technology", "NExT++ Research Centre, National University of Singapore"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44077v1
aliases: ["SimFoundry", "Embodied Program Validation", "Generator–Reviewer–Executor", "Place Bread Basket"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.44077v1
summary: "SimFoundry checked code before each simulation and used failed runs to revise the same program. Across 52 bimanual tasks, mean refinement time fell from 17.44 to 15.12 minutes and task success rose from 64% to 73% against RoboTwin 2.0."
summary_ko: "SimFoundry는 simulation 전에 코드를 검토하고 실행이 실패하면 원인을 찾아 같은 프로그램을 고쳤다. 양팔을 쓰는 52개 task에서 RoboTwin 2.0과 비교해 평균 수정 시간은 17.44분에서 15.12분으로 줄고 task success rate는 64%에서 73%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, topic.failure-detection, topic.3d-perception, topic.embodied-ai, contribution.method, contribution.system, goal.success-improvement, goal.compute-efficiency]
featured_tags: [agent.code-generation, bench.robotwin-2-0, armcount.bimanual, role.verifier, transfer.sim-to-real]
conditions:
  - label: "Hyper3D · RGB reconstruction of OmniObject3D and OmniObject3D-V2 assets"
    source: "§3.2, §D.3 and Tables 12–13, PDF pp. 3, 14–15"
    tags: [methodrole.proposed-method, modality.rgb, objective.reconstruction, protocol.offline-evaluation, datasource.real-world-data, resourcerole.evaluation-source, transfer.real-to-sim]
  - label: "Eight alternative reconstruction backbones · same images, surface sampling and rendering"
    source: "§D.3 and Tables 12–13, PDF pp. 14–15"
    tags: [methodrole.baseline, modality.rgb, objective.reconstruction, protocol.offline-evaluation, datasource.real-world-data, resourcerole.evaluation-source]
  - label: "PointNet++ with attention · contact position and three orientations from annotated point clouds"
    source: "§3.2, Fig. 6, Eqs. 16–23 and Tables 8–9, PDF pp. 3, 11–13"
    tags: [methodrole.proposed-method, backbone.mlp, learning.supervised-learning, mechanism.regression, modality.point-cloud, annotation.contact-label, protocol.offline-evaluation, repro.hyperparameters]
  - label: "PointNet with two decoders and PointNet++ with max pooling · same semantic targets and training schedule"
    source: "Appendix C, Fig. 7 and Tables 8–9, PDF pp. 11–13"
    tags: [methodrole.ablation, probe.controlled-ablation, backbone.mlp, learning.supervised-learning, modality.point-cloud, annotation.contact-label, protocol.offline-evaluation]
  - label: "Frozen GPT-5.6 · synthesize and revise play_once for the 52-task extension of RoboTwin 2.0"
    source: "§§3.3–4.2, Table 1, Listing 1, Table 10 and Appendix F, PDF pp. 3–4, 8, 14–16"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, adapt.frozen-backbone, system.code-as-policy, system.task-and-motion-planning, agent.code-generation, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, mechanism.iterative-refinement, modality.language, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, task.grasping, task.pick-and-place, task.handover, task.button-pressing, scenario.multi-stage, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time, repro.environment-spec, repro.hyperparameters]
  - label: "Frozen RoboBrain2.5 · review before simulation and diagnose failed executions with simulator states and images"
    source: "Table 2, §A.1, Table 6, Listings 2–3, Algorithm 1 and Table 10, PDF pp. 5, 7–9, 11, 14. Model size differs between §4.1 and Table 10."
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.verifier, role.critic, agent.failure-recovery, mechanism.iterative-refinement, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.rgb, origin.simulated, use.critic-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.critic-input, stage.inference-only]
      - [origin.privileged, use.critic-input, stage.inference-only]
  - label: "RoboTwin 2.0 expert code generation · task completion and elapsed time across 52 tasks"
    source: "Tables 1, 3–4 and §H.1, PDF pp. 4–5, 17"
    tags: [methodrole.baseline, agent.code-generation, action.policy-code, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, task.grasping, task.pick-and-place, task.button-pressing, task.handover, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
  - label: "Execution feedback alone · directly simulate each version"
    source: "Table 2 and §H.1, PDF pp. 5, 17"
    tags: [methodrole.ablation, probe.controlled-ablation, agent.code-generation, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, metric.success-rate]
  - label: "Reviewer feedback alone · simulator still verifies the result"
    source: "Table 2 and §H.1, PDF pp. 5, 17"
    tags: [methodrole.ablation, probe.controlled-ablation, role.verifier, agent.code-generation, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, metric.success-rate]
  - label: "Validated demonstration generation · grasp adaptation, clutter and lighting changes"
    source: "§3.4, Fig. 3 and §4.3, PDF pp. 3–5"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, task.grasping, task.pick-and-place, task.button-pressing, object.clutter, object.sustained-contact, robust.visual-shift, protocol.qualitative-demo, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, collectionmethod.synthetic-generation, dataunit.trajectory, annotation.language-instruction, annotation.action-label]
  - label: "SimFoundry · ten tasks each on simulated Aloha-AgileX, Piper, Franka, UR5 and ARX-X5"
    source: "Fig. 4, Table 15 and §G.1, PDF pp. 5, 16–17"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, task.button-pressing, task.pick-and-place, task.handover, metric.success-rate]
  - label: "RoboTwin 2.0 · same ten tasks and five simulated embodiments"
    source: "Fig. 4 and Table 15, PDF pp. 5, 16"
    tags: [methodrole.baseline, evalenv.simulation, sim.sapien, bench.robotwin-2-0, armcount.bimanual, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, task.button-pressing, task.pick-and-place, task.handover, metric.success-rate]
  - label: "Galbot G1 · π0.5 for Clean Desktop and Sweep Floor Garbage with 2,000 simulated demonstrations"
    source: "§4.1, Table 5 and §H.4, PDF pp. 4, 6, 18"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.real-robot, transfer.sim-to-real, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.training-source, dataquality.downstream-utility, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Galbot G1 · π0.5 on the same cleaning tasks with 2,000 simulated and 100 real demonstrations"
    source: "§4.1, Table 5 and §H.4, PDF pp. 4, 6, 18"
    tags: [methodrole.proposed-method, modelname.pi0-5, family.vla, evalenv.real-robot, transfer.sim-to-real, datasource.simulation-data, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.training-source, dataquality.downstream-utility, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Galbot G1 · π0.5 on the same cleaning tasks with 100 or 500 real demonstrations"
    source: "§4.1, Table 5 and §H.4, PDF pp. 4, 6, 18"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.training-source, dataquality.downstream-utility, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.44077/images/simfoundry-2-program-validation.png
    alt:
      en: "The SimFoundry diagram connects RGB asset preparation to two loops for reviewing and running a program, then to trajectory collection."
      ko: "RGB로 만든 asset이 프로그램 검토와 실행을 거쳐 trajectory 수집에 쓰이는 SimFoundry 구조도."
    caption:
      en: "Follow the two return arrows. The shorter path lets the Generator edit code before a simulator call. On the longer path a failed run supplies a diagnosis and frames for the next review."
      ko: "되돌아가는 두 화살표를 따라가 보자. 짧은 경로에서는 Generator가 simulation 전에 코드를 고친다. 긴 경로에서는 실패한 실행의 진단과 영상이 다음 수정과 검토에 쓰인다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.44077v1#page=2
  - image: /paper/p/2612.44077/images/simfoundry-6-axes.png
    alt:
      en: "Contact points and three colored directions on a can, a drawer, a toothbrush and a spatula."
      ko: "캔, 서랍, 칫솔, 뒤집개 위에 표시한 contact point와 세 가지 방향."
    caption:
      en: "On the drawer, the green approach axis points toward the purple contact point. The blue axis runs along the handle and the red one indicates the direction of travel."
      ko: "서랍을 보면 초록색 approach axis가 보라색 contact point를 향한다. 파란색은 손잡이를 따라 나란히 뻗고 빨간색은 서랍이 열리는 방향을 나타낸다."
    locator: "Fig. 6 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.44077v1#page=11
  - image: /paper/p/2612.44077/images/simfoundry-3-alarm-bowl.png
    alt:
      en: "Simulated grippers hold down an alarm button, put three colored blocks in a row and stack bowls in four scenes."
      ko: "Simulation에서 gripper로 알람 버튼을 누르고, 세 가지 색의 블록을 정렬하고, 네 장면에서 그릇을 쌓는 모습."
    caption:
      en: "Compare the alarm close-ups at 0.8 and 2.3 seconds. The gripper lines up, then holds the button down through the last frame. The four bowl scenes below illustrate changes in clutter."
      ko: "알람 확대 화면에서 0.8초와 2.3초를 비교하면 gripper가 위치를 맞춘 뒤 마지막 frame까지 버튼을 누른다. 아래의 그릇 쌓기 네 장면은 주변 물체 배치를 바꾼 예다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.44077v1#page=4
  - image: /paper/p/2612.44077/images/simfoundry-4-embodiments.png
    alt:
      en: "RoboTwin 2.0 and SimFoundry execution success rates on Aloha-AgileX, Piper, Franka, UR5 and ARX-X5 in simulation."
      ko: "Simulation에서 Aloha-AgileX, Piper, Franka, UR5, ARX-X5로 비교한 RoboTwin 2.0과 SimFoundry의 execution success rate."
    caption:
      en: "Each pair of bars covers ten tasks on one robot configuration. Piper and ARX-X5 have the largest gains at 23 percentage points each. The rightmost pair averages all five configurations."
      ko: "막대 한 쌍은 한 로봇 구성에서 평가한 10개 task의 평균이다. Piper와 ARX-X5에서 각각 23%p로 차이가 가장 컸다. 맨 오른쪽은 다섯 구성의 평균이다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.44077v1#page=5
---

## At a Glance

- **Problem.** A simulator can spend a whole run revealing that a gripper was set to open too little. It can also expose a bad release height that looked reasonable in code.
- **Contribution.** SimFoundry builds objects from RGB images, writes a manipulation program and collects demonstrations from the runs that pass a fixed task test.
- **Novelty.** A Reviewer can send code back before the robot moves. After a failed run the next review can use images from that failure to check the proposed repair.
- **Evidence.** Across 52 simulated bimanual tasks, task success averaged 73% with SimFoundry and 64% with RoboTwin 2.0. Mean simulator calls fell from 3.11 to 2.23.
- **Limitation.** Both systems had up to five simulator calls. The number of model calls could differ, and the hardware study tested a separately trained policy on two cleaning tasks.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What counts as putting bread in a basket?

A gripper reaches the basket, releases the bread and pulls away. Has it succeeded? In Place Bread Basket the benchmark can put one or two pieces of bread on the table. At the end, every piece must lie within the basket’s accepted region. The absolute difference from the basket position must be less than 0.05 on each of the world x and y axes, and the bread must sit above a height threshold specific to the basket. Both grippers must finish open. A robot can place one piece perfectly and still fail because it left the second on the table. [Appendix F.1, Eq. 25](https://arxiv.org/pdf/2612.44077v1#page=15)

The benchmark chooses the objects and their starting poses. It also defines the final test, called the **completion predicate**. SimFoundry writes the Python routine `play_once()` between those two steps. Its Generator gets the instruction, object descriptions, robot configuration, predicate, API documentation and a code template. It has no access to the existing solution. It can choose an arm, ask for the pose of an object and call grasp and placement routines. It cannot move a starting position, relax the test or change the physics to rescue a failed attempt. [Listing 1](https://arxiv.org/pdf/2612.44077v1#page=8) · [Tables 16–17](https://arxiv.org/pdf/2612.44077v1#page=16)

### How a point on an object becomes a target

To place bread, the program asks for the basket’s **functional point**, a pose on the object chosen for the intended interaction. The API converts it to world coordinates. A pose has seven entries, `[x, y, z, qw, qx, qy, qz]`, with positive x to the right, y forward and z up. If the basket moves, the program can query the same point to get the new target. For grasping, a separate query supplies candidate contact poses. [Listing 1](https://arxiv.org/pdf/2612.44077v1#page=8) · [Appendix F.1](https://arxiv.org/pdf/2612.44077v1#page=15)

{% assign axes = page.figures[1] %}
{% include paper-figure.html figure=axes lang="en" %}

The drawer illustrates why coordinates alone leave a choice open. The fingers can approach the handle from the front and then pull back along a different direction. SimFoundry builds a textured mesh from RGB observations with Hyper3D, normalizes scale and adds collision geometry and physical properties. It also converts the mesh into a point cloud. The object keeps its own number N of points, each with six features. The paper leaves the six channels unspecified. [Table 8](https://arxiv.org/pdf/2612.44077v1#page=13) · [§3.2](https://arxiv.org/pdf/2612.44077v1#page=3) · [Fig. 6](https://arxiv.org/pdf/2612.44077v1#page=11)

PointNet++ encodes that N × 6 array into a sequence of 256-dimensional features. The decoder prepends a learned token, applies one self-attention layer and passes the updated token through an MLP with widths 256, 512, 256 and 15. Three outputs locate a contact. The other twelve form three quaternions for the functional, approach and lateral axes. Each quaternion is normalized and converted to a rotation that turns a reference direction into the predicted axis. The asset record also contains part information and interaction constraints supplied separately. [Eqs. 1–3](https://arxiv.org/pdf/2612.44077v1#page=3) · [Eqs. 16–19](https://arxiv.org/pdf/2612.44077v1#page=12)

This predictor learns from annotated point clouds. The loss sums the squared differences from all 15 targets and divides by 15 times the batch size. With the same split, output head and 400 epochs of AdamW training, replacing max pooling with attention on PointNet++ reduced mean contact position error from 0.02777 to 0.02232 and raised mean axis cosine similarity from 0.9124 to 0.9732. Those tests measure the geometry supplied to the code writer. A separate execution test must establish whether the fingers actually hold the object. [Eq. 20](https://arxiv.org/pdf/2612.44077v1#page=12) · [Tables 8–9](https://arxiv.org/pdf/2612.44077v1#page=13)

### Why the gripper worked on the first run

The Generator uses frozen GPT-5.6. A frozen RoboBrain2.5 model receives separate instructions as Reviewer and Executor. The exact checkpoint is unclear in v1. Section 4.1 says 8B, while Appendix D.1 and Table 10 say 7B. In this loop, feedback changes the program and its history. The model weights stay fixed. [§4.1](https://arxiv.org/pdf/2612.44077v1#page=4) · [Appendix D.1](https://arxiv.org/pdf/2612.44077v1#page=13) · [Table 10](https://arxiv.org/pdf/2612.44077v1#page=14)

At first the Reviewer has no failure images. It reads the draft against the interfaces and the robot’s constraints. Are the arm identifiers valid? Is the grasp followed by a lift before transport? A rejection identifies the offending code, explains the problem and suggests an edit. The Generator writes the revision. A score of exactly 0.6 fails, and even a higher score fails if a critical issue remains. Five rejections in one round of preparation end the trial as a failure. The rejected drafts consume no simulator calls. [Listings 1–2](https://arxiv.org/pdf/2612.44077v1#page=8) · [Algorithm 1](https://arxiv.org/pdf/2612.44077v1#page=11)

In the bread example, the Reviewer flagged an invalid gripper setting before the first run. The corrected gripper picked up the bread but released it from too high above the basket. The Executor’s job is to locate the first step where the expected and observed states diverge. An explicit failure event supplies an RGB frame, preceding joint states and logs. With no event, the Executor gets the whole video. Object motion, contacts, gripper states and the predicate result help distinguish losing a grasp en route from opening at the wrong pose. The paper reports the height diagnosis without specifying which video input this run used. [Table 4](https://arxiv.org/pdf/2612.44077v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.44077v1#page=8) · [Listing 3](https://arxiv.org/pdf/2612.44077v1#page=9)

The Generator lowered the release pose after the first run. During the next review, the images still showed the earlier failed release. They stay fixed through any internal edits, so the Reviewer can check whether the change addresses the failure. Only a new execution can show where the bread lands. The second run passed. Under the same initialization, robot, instruction, interfaces, planner and predicate, RoboTwin 2.0 failed to open the gripper wide enough on run one, tried an invalid release pose on run two and hit the rim on run three. A centered vertical descent worked on run four. [§4.5](https://arxiv.org/pdf/2612.44077v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.44077v1#page=11) · [Appendix F.2](https://arxiv.org/pdf/2612.44077v1#page=16)

### What the validated program does on a new layout

The final routine chooses an arm by the sign of the bread’s world x coordinate for one piece. It handles two pieces on the same side in sequence. On opposite sides the arms grasp and lift together, then stagger the placements. The left arm withdraws as the right places the second piece. These are branches of the final routine. Table 4 does not identify the layout in its two-run example. [Appendix F.1](https://arxiv.org/pdf/2612.44077v1#page=15)

For each new episode, appearance, lighting, workspace, nearby objects and wording can change. The system keeps grasp candidates within reach and free of collisions, then chooses the one with the lowest planning cost. An empty set means planning failed. The motion backend handles inverse kinematics and uses a rapidly exploring random tree (RRT) to plan paths. Control runs at 50 Hz and episode length varies. Only physically feasible runs that pass the predicate contribute observations, states, actions, instructions and scene settings to the demonstration data. [§3.4, Eq. 12](https://arxiv.org/pdf/2612.44077v1#page=3) · [Tables 10–11](https://arxiv.org/pdf/2612.44077v1#page=14)

## Evidence

### How much does a review buy within five simulator calls?

The authors added Clean Desktop and Sweep Floor Garbage to RoboTwin 2.0’s 50 tasks and ran ten trials per task in SAPIEN. For the feedback comparison they held reconstruction, semantic prediction, grasp adaptation and planning settings fixed. Every variant ran code in simulation to check the outcome. In the review-only condition the Generator received no diagnosis from that execution. In the execution-only condition each draft went straight to the simulator. [§4.1](https://arxiv.org/pdf/2612.44077v1#page=4) · [Appendix H.1](https://arxiv.org/pdf/2612.44077v1#page=17)

Affordance success rate (ASR) measures how often a generated program realizes the intended interaction. ASR@5 credits a trial once if any of up to five sequential attempts succeeds. A single program evolves across those attempts. CR-Iter counts each simulator call once, including a failed call. The trial ends on success, exhaustion of the internal review limit or the fifth unsuccessful execution. Both ways of running out of attempts count as failures. [Table 2](https://arxiv.org/pdf/2612.44077v1#page=5) · [Eqs. 26–27](https://arxiv.org/pdf/2612.44077v1#page=17)

| Feedback for revising the program | ASR | ASR@5 | Mean simulator calls |
| --- | ---: | ---: | ---: |
| Execution alone (E) | 66.3% | 72.9% | 3.11 |
| Review alone (R) | 69.7% | 76.1% | 2.87 |
| Multimodal review and execution (MR + E) | 75.2% | 82.6% | 2.22 |

Adding review to execution feedback raised ASR@5 by 9.7 percentage points. The shared limit of five simulator calls still allows up to 25 extra reviews. Appendix H describes a text-only Reviewer with multimodal execution diagnosis (B4) and a Reviewer that also sees previous failure images (B5). Table 2 gives no separate B4 score. The gain therefore covers the entire added review process. The value of showing those images to the Reviewer remains open. [Appendix H.1](https://arxiv.org/pdf/2612.44077v1#page=17) · [Appendix H.4](https://arxiv.org/pdf/2612.44077v1#page=18)

### Where the time went

The full pipeline comparison counts completed episodes against the task predicate. In Table 1 the mean success rate rose from 64% to 73%, with gains on 46 of 52 tasks. Mean simulator calls went from 3.11 to 2.23 in this table. The bread task rose from 74% to 82% as calls fell from 3.20 to 2.00. Place Empty Cup went the other way, from 82% to 80% with calls rising from 2.40 to 2.70. The paper gives ten runs per task, yet some task rates such as 74% cannot come from ten binary outcomes alone. It leaves the underlying episode counts unclear. [Table 1 and §4.2](https://arxiv.org/pdf/2612.44077v1#page=4)

Table 3 includes the cost of reading and revising drafts. Per task, simulation saved 2.00 minutes and diagnosis saved 1.69. Those two savings already cover the 3.13 minutes spent on review. Generation and revision saved a further 1.77 minutes. The authors report 17.44 minutes overall for RoboTwin 2.0 and 15.12 for SimFoundry, a 13.3% reduction. These are elapsed times for producing and checking a program. The 50 Hz controller operates inside a run. [Table 3](https://arxiv.org/pdf/2612.44077v1#page=5) · [§4.5](https://arxiv.org/pdf/2612.44077v1#page=6)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="en" %}

### Two button tasks account for 61 extra successes

Consider the alarm clock in the top row. The gripper must stay on the button after making contact. On the simulated Aloha configuration, Click Alarmclock went from 3/10 to 10/10. On that same robot, Place Bread Basket stayed at 6/10. This is a separate ten-task study, with ten runs per task on each of five robot configurations. Each uses its own kinematics and grasp settings. [Fig. 3](https://arxiv.org/pdf/2612.44077v1#page=4) · [Appendix E.2](https://arxiv.org/pdf/2612.44077v1#page=15) · [Table 15](https://arxiv.org/pdf/2612.44077v1#page=16)

{% assign robots = page.figures[3] %}
{% include paper-figure.html figure=robots lang="en" %}

I multiplied each task–robot proportion in Table 15 by ten and summed the successes. The last row recovers the reported 55.2% and 76.2% in [Fig. 4](https://arxiv.org/pdf/2612.44077v1#page=5).

| Simulated tasks across five robots | RoboTwin 2.0 | SimFoundry | Extra successes |
| --- | ---: | ---: | ---: |
| Click Alarmclock and Click Bell | 29/100 | 90/100 | 61 |
| Other eight tasks | 247/400 | 291/400 | 44 |
| All ten tasks | 276/500 | 381/500 | 105 |

The two button tasks account for 12.2 of the 21 percentage points across all 500 runs. Even without them, the difference is 11 points over the remaining 400 runs. The task mix matters. This experiment compares two complete pipelines, including robot-specific grasp choices, so it cannot isolate the Reviewer or establish transfer to a robot whose configuration is unknown. [Table 15](https://arxiv.org/pdf/2612.44077v1#page=16) · [Appendix G.1](https://arxiv.org/pdf/2612.44077v1#page=17)

### Which policy ran on the real robot?

The authors trained π0.5 on demonstrations and tested it on Galbot G1 for Clean Desktop and Sweep Floor Garbage. Table 5 gives ten physical trials per training condition without splitting them by task or identifying the sensor inputs for each policy. [Table 5](https://arxiv.org/pdf/2612.44077v1#page=6) · [Appendix H.4](https://arxiv.org/pdf/2612.44077v1#page=18)

| Simulated demonstrations | Real demonstrations | Galbot G1 successes |
| ---: | ---: | ---: |
| 0 | 100 | 6/10 |
| 2,000 | 0 | 8/10 |
| 2,000 | 100 | 10/10 |
| 0 | 500 | 10/10 |

The mixed policy matched the success count of the policy trained on 500 real demonstrations while using 400 fewer physical demonstrations. It also saw 2,100 demonstrations in total. Ten successes in each group leave room for different underlying success rates, and the larger training set makes it hard to assign a replacement value to one simulated trajectory.

## Further Analysis

For a robot program that misses a placement, I would keep the pre-run objection, the first observed divergence and the final object positions together so the next edit can be checked against the original failure.

**Limitation (authors).** The framework relies on a supplied simulator interface, planner and completion test. Its limits on review and execution guarantee that the process stops even when edits fail to improve the program. [Appendix G](https://arxiv.org/pdf/2612.44077v1#page=17)

**Proposed check.** Give the B4 and B5 Reviewers the same failed bread placements, code, diagnosis and model-call budget, vary only access to the old frames and measure how often the next run fixes the release without hitting the rim.

### Related Papers

- [LOGIC branches over possible tool directions before it tunes the grasp](/paper/p/2612.30258/). Compare its search over competing programs with SimFoundry’s revisions to a single routine.
- [Agentic Data Curation traces the student’s first missed grasp back to the teacher’s program](/paper/p/2612.06252/). It shows why a successful demonstration can still be hard to imitate.
- [LitchiCore asks how to model flow after a dispenser lever is released](/paper/p/2612.40699/). It considers when to change the simulated physics itself, which SimFoundry holds fixed.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper를 너무 좁게 벌리도록 설정한 오류도 코드를 실행하고 나서야 발견할 때가 있다. 반대로 코드만 보면 적절해 보였던 높이에서 빵을 놓아도 바구니에 담는 데 실패할 수 있다.
- **기여.** SimFoundry는 RGB 이미지로 물체를 복원하고 조작 프로그램을 작성한 뒤, 미리 정한 성공 조건을 통과한 실행에서 demonstration을 수집한다.
- **Novelty.** Reviewer는 로봇이 움직이기 전에 수정을 요청할 수 있다. 실행이 실패하면 이전 실패 장면을 보면서 다음 코드가 그 원인을 해결했는지 검토한다.
- **검증.** 양팔을 쓰는 simulation task 52개에서 RoboTwin 2.0과 SimFoundry의 평균 task success rate는 각각 64%와 73%였다. 평균 simulator 호출은 3.11회에서 2.23회로 줄었다.
- **한계.** 두 방법 모두 simulator 호출을 최대 5회로 제한했지만 모델 호출 수는 달라질 수 있다. 실물에서는 별도로 학습한 policy로 청소 task 두 개를 시험했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 무엇을 확인해야 빵을 바구니에 넣었다고 할 수 있을까?

Gripper가 바구니 위에 도착해 빵을 놓고 물러났다. 이 장면만 보고 성공이라고 할 수 있을까? Place Bread Basket에서는 benchmark가 빵을 한 개 또는 두 개 꺼내 놓는다. 실행이 끝날 때 모든 빵이 바구니 안의 허용 영역에 있어야 한다. 빵과 바구니의 위치를 world frame에서 비교해 x축과 y축 각각에서 차이의 절댓값이 0.05보다 작아야 하고, 빵의 높이는 바구니마다 정해진 기준보다 높아야 한다. 양쪽 gripper도 모두 열려 있어야 한다. 빵 하나를 아무리 정확히 놓아도 두 번째 빵이 작업대에 남아 있으면 실패다. [부록 F.1, 식 25](https://arxiv.org/pdf/2612.44077v1#page=15)

물체 종류와 초기 pose를 정하는 일도, 마지막 상태로 성공 여부를 판정하는 일도 benchmark가 맡는다. 이때 쓰는 판정 규칙을 **completion predicate**라고 한다. 두 단계 사이에서 로봇을 움직이는 Python 함수 `play_once()`를 SimFoundry가 작성한다. Generator는 지시문, 물체 설명, 로봇 구성, 성공 조건, API 문서와 코드 양식을 받는다. 기존 정답 코드는 보지 않는다. 어느 팔을 쓸지 고르고 물체의 pose를 조회해 잡거나 내려놓는 함수를 호출할 수 있다. 물체의 시작 위치를 옮기거나 성공 기준을 완화하거나 물리 법칙을 바꾸는 식으로 실패를 피할 수는 없다. [Listing 1](https://arxiv.org/pdf/2612.44077v1#page=8) · [표 16–17](https://arxiv.org/pdf/2612.44077v1#page=16)

### 물체 위의 한 점이 어떻게 동작 목표가 되는가

빵을 내려놓을 때 프로그램은 바구니의 **functional point**를 요청한다. 물체를 어떻게 쓸지에 맞춰 미리 정해 둔 위치와 방향이다. API가 이 pose를 world frame으로 변환해 준다. pose는 `[x, y, z, qw, qx, qy, qz]`의 일곱 값으로 표현하고 양의 x는 오른쪽, y는 앞쪽, z는 위쪽을 가리킨다. 바구니를 옮겨도 프로그램은 같은 지점에 빵을 놓으라는 명령을 그대로 쓸 수 있다. 물체를 잡을 때는 별도의 API로 접촉할 수 있는 pose 후보들을 조회한다. [Listing 1](https://arxiv.org/pdf/2612.44077v1#page=8) · [부록 F.1](https://arxiv.org/pdf/2612.44077v1#page=15)

{% assign axes = page.figures[1] %}
{% include paper-figure.html figure=axes lang="ko" %}

그림 오른쪽 위의 서랍을 보면 손잡이 위치를 알아도 더 정해야 할 것이 있다. 손잡이 앞으로 다가가는 방향과 잡아서 당기는 방향은 다르다. SimFoundry는 Hyper3D로 RGB 관측에서 표면 무늬가 있는 mesh를 복원하고 크기를 정규화한 뒤 충돌 계산에 쓸 형상과 물성을 추가한다. 같은 mesh를 point cloud로도 변환한다. 물체마다 변환 직후의 점 개수 N을 그대로 쓰고 점 하나를 feature 여섯 개로 표현한다. 논문에는 여섯 채널의 개별 의미가 명시되어 있지 않다. [표 8](https://arxiv.org/pdf/2612.44077v1#page=13) · [§3.2](https://arxiv.org/pdf/2612.44077v1#page=3) · [그림 6](https://arxiv.org/pdf/2612.44077v1#page=11)

PointNet++가 이 N × 6 배열에서 256차원 feature의 열을 만든다. Decoder는 그 맨 앞에 학습 가능한 token을 붙이고 self-attention을 한 번 적용한다. 갱신된 첫 token을 256, 512, 256, 15차원 순으로 이어지는 MLP에 넣는다. 출력 세 값은 contact point의 좌표다. 남은 열두 값은 functional, approach, lateral axis의 방향을 정하는 quaternion 세 개다. 각 quaternion을 정규화하고 회전 행렬로 바꿔 기준 방향에 적용하면 해당 축이 나온다. 물체의 부위와 상호작용 제약에 관한 정보는 asset을 준비하면서 따로 채운다. [식 1–3](https://arxiv.org/pdf/2612.44077v1#page=3) · [식 16–19](https://arxiv.org/pdf/2612.44077v1#page=12)

이 예측기는 정답이 달린 point cloud로 학습한다. Loss는 15개 출력 각각과 정답의 차이를 제곱해 모두 더하고, 15와 batch size를 곱한 값으로 나눈다. 같은 데이터 분할과 출력층을 쓰고 AdamW로 400 epoch씩 학습했을 때, PointNet++에서 max pooling을 attention으로 바꾸면 평균 contact point 오차가 0.02777에서 0.02232로 줄었다. 예측 축과 정답 축 사이의 평균 cosine similarity는 0.9124에서 0.9732로 올랐다. 이 비교가 측정한 것은 코드를 쓸 때 참조하는 기하 정보의 정확도다. 그 지점에서 물체를 잡아 계속 들고 있을 수 있는지는 실제로 실행해 판정해야 한다. [식 20](https://arxiv.org/pdf/2612.44077v1#page=12) · [표 8–9](https://arxiv.org/pdf/2612.44077v1#page=13)

### 첫 실행에서 빵을 잡을 수 있었던 이유

Generator는 가중치를 고정한 GPT-5.6이다. Reviewer와 Executor는 가중치를 고정한 RoboBrain2.5에 역할별로 다른 지시를 준다. 정확한 checkpoint는 v1에서 확인하기 어렵다. 본문 §4.1에는 8B, 부록 D.1과 표 10에는 7B로 적혀 있다. 이 과정에서 feedback을 받을 때마다 바뀌는 것은 프로그램과 수정 이력이다. 모델 가중치는 유지한다. [§4.1](https://arxiv.org/pdf/2612.44077v1#page=4) · [부록 D.1](https://arxiv.org/pdf/2612.44077v1#page=13) · [표 10](https://arxiv.org/pdf/2612.44077v1#page=14)

처음에는 Reviewer가 볼 실패 영상이 없다. API와 로봇의 제약을 기준으로 초안을 읽으면서 좌우 팔을 올바르게 지정했는지, 물체를 잡은 뒤 옮기기 전에 들어 올렸는지 살핀다. 수정을 요청할 때는 문제가 생긴 코드 위치와 이유, 고칠 방법을 돌려준다. 다음 코드를 쓰는 쪽은 Generator다. 점수가 정확히 0.6이면 통과하지 못하고, 0.6을 넘어도 중대한 결함이 하나라도 남으면 탈락한다. 한 번의 실행을 준비하는 동안 다섯 번 모두 반려되면 그 trial은 실패로 끝난다. 반려된 초안은 simulator 호출 횟수를 쓰지 않는다. [Listing 1–2](https://arxiv.org/pdf/2612.44077v1#page=8) · [알고리즘 1](https://arxiv.org/pdf/2612.44077v1#page=11)

빵 사례에서는 첫 실행 전에 Reviewer가 잘못된 gripper 설정을 발견했다. 설정을 고친 뒤에는 빵을 잡았지만 바구니 위 너무 높은 곳에서 놓았다. 여기서 Executor는 예상한 상태와 관측한 상태가 처음 어긋난 단계를 찾는다. Simulator가 실패 이벤트를 내보내면 그때의 RGB frame과 직전 관절 상태 이력, 실행 로그를 받는다. 이벤트가 없으면 실행 영상 전체를 본다. 물체의 이동과 접촉 기록, gripper 상태, 성공 판정을 함께 보면 옮기다 놓친 경우와 잘못된 위치에서 손을 편 경우를 구별할 수 있다. 논문에는 빵을 놓는 높이가 문제였다고만 적혀 있고 이 실행에서 어떤 영상 입력을 썼는지는 나오지 않는다. [표 4](https://arxiv.org/pdf/2612.44077v1#page=5) · [표 6](https://arxiv.org/pdf/2612.44077v1#page=8) · [Listing 3](https://arxiv.org/pdf/2612.44077v1#page=9)

첫 실행이 끝난 뒤 Generator는 빵을 놓는 높이를 낮췄다. 다음 검토에서 Reviewer가 본 영상에는 여전히 앞선 실행에서 빵을 너무 높이 놓던 장면이 담겨 있다. 내부에서 코드를 몇 번 고쳐도 그 영상은 고정된다. Reviewer는 수정이 실패 원인을 겨냥했는지 확인할 수 있고, 빵이 실제로 어디에 떨어질지는 다음에 실행해야 알 수 있다. 두 번째 실행은 성공했다. 초기 상태, 로봇, 지시문, API, planner와 성공 조건을 맞춘 RoboTwin 2.0은 첫 실행에서 gripper를 충분히 벌리지 못했다. 두 번째에는 잘못된 위치에서 빵을 놓았고 세 번째에는 내려가다 바구니 테두리에 부딪혔다. 네 번째에 중심을 맞추고 수직으로 내려가서야 성공했다. [§4.5](https://arxiv.org/pdf/2612.44077v1#page=6) · [알고리즘 1](https://arxiv.org/pdf/2612.44077v1#page=11) · [부록 F.2](https://arxiv.org/pdf/2612.44077v1#page=16)

### 빵의 개수와 배치가 바뀌면

최종 프로그램은 빵이 하나일 때 world frame에서 빵의 x좌표 부호를 보고 팔을 고른다. 빵 두 개가 한쪽에 몰렸으면 차례대로 옮긴다. 양쪽에 나뉘어 있으면 동시에 잡아 들어 올린 뒤 놓는 순서를 나눈다. 오른팔로 두 번째 빵을 놓을 때 왼팔을 뒤로 뺀다. 이 분기들은 검증을 마친 프로그램의 동작이다. 표 4에서 두 번 만에 성공한 사례의 구체적인 배치는 공개하지 않았다. [부록 F.1](https://arxiv.org/pdf/2612.44077v1#page=15)

새 episode마다 외관, 조명, 작업 공간, 주변 물체와 지시문의 표현을 바꿀 수 있다. 후보 중 로봇이 닿을 수 있고 충돌도 없는 grasp만 남긴 뒤 경로 계획 비용이 가장 작은 것을 고른다. 남는 후보가 없으면 계획 실패다. 기존 시스템이 로봇의 역기구학을 풀고 RRT로 경로를 계획한다. 제어 주파수는 50 Hz이고 episode 길이는 장면과 task에 따라 달라진다. 물리적으로 실행 가능하고 성공 조건을 통과한 경우에만 관측, 상태, action, 지시문과 환경 설정을 demonstration으로 남긴다. [§3.4, 식 12](https://arxiv.org/pdf/2612.44077v1#page=3) · [표 10–11](https://arxiv.org/pdf/2612.44077v1#page=14)

## 검증 결과

### Simulator 호출을 다섯 번으로 제한해도 검토가 유리할까?

저자들은 RoboTwin 2.0의 50개 task에 Clean Desktop과 Sweep Floor Garbage를 추가하고 SAPIEN에서 task당 10회씩 평가했다. Feedback을 비교할 때는 물체 복원, 조작에 필요한 정보 예측, 로봇에 따른 grasp 조정, 경로 계획 설정을 고정했다. 세 조건 모두 simulator로 코드를 실행해 결과를 확인했다. 검토 결과만 쓰는 조건에서는 실행 뒤의 진단을 Generator에게 전달하지 않았다. 실행 결과만 쓰는 조건에서는 초안이 나올 때마다 곧장 simulator를 호출했다. [§4.1](https://arxiv.org/pdf/2612.44077v1#page=4) · [부록 H.1](https://arxiv.org/pdf/2612.44077v1#page=17)

Affordance success rate(ASR)는 생성한 프로그램이 의도한 상호작용을 구현한 비율이다. ASR@5는 코드 하나를 순차적으로 고쳐 가며 최대 다섯 번 시도해 한 번이라도 성공하면 해당 trial을 성공으로 센다. CR-Iter는 실패한 호출까지 포함해 simulator를 부른 횟수다. 성공하거나, 한 실행을 준비하던 중 내부 검토 기회를 다 쓰거나, 다섯 번째 실행도 실패하면 종료한다. 검토와 실행 중 어느 쪽이든 한도에 걸려 종료하면 실패로 집계한다. [표 2](https://arxiv.org/pdf/2612.44077v1#page=5) · [식 26–27](https://arxiv.org/pdf/2612.44077v1#page=17)

| 프로그램 수정에 쓴 feedback | ASR | ASR@5 | 평균 simulator 호출 |
| --- | ---: | ---: | ---: |
| 실행 결과만 사용(E) | 66.3% | 72.9% | 3.11회 |
| 검토 결과만 사용(R) | 69.7% | 76.1% | 2.87회 |
| Multimodal 검토와 실행 결과를 함께 사용(MR + E) | 75.2% | 82.6% | 2.22회 |

실행 결과에 사전 검토를 더하자 ASR@5가 9.7%p 올랐다. Simulator 호출 상한은 다섯 번으로 같아도 검토는 최대 25번까지 더 할 수 있다. 부록 H는 실행 진단에 영상과 상태를 함께 쓰되 Reviewer는 글만 읽는 조건(B4)과 Reviewer도 이전 실패 영상을 보는 조건(B5)을 설명한다. 표 2에는 B4의 점수가 따로 없다. 따라서 9.7%p는 검토 절차를 통째로 추가한 차이다. Reviewer에게 영상을 보여 주는 것만으로 얻는 이득은 아직 알기 어렵다. [부록 H.1](https://arxiv.org/pdf/2612.44077v1#page=17) · [부록 H.4](https://arxiv.org/pdf/2612.44077v1#page=18)

### 검토에 든 시간은 어디서 만회했을까?

전체 시스템 비교에서는 episode가 끝났을 때 task의 성공 조건을 충족했는지 센다. 표 1의 평균 success rate는 64%에서 73%로 올랐고 52개 중 46개 task에서 개선됐다. 이 표에서 평균 simulator 호출은 3.11회에서 2.23회로 줄었다. 빵을 바구니에 넣을 때는 success rate가 74%에서 82%로 오르면서 호출은 3.20회에서 2.00회로 줄었다. Place Empty Cup에서는 반대로 82%에서 80%로 떨어지고 호출은 2.40회에서 2.70회로 늘었다. 논문은 task당 10회 실행했다고 쓰지만 성공과 실패를 열 번만 세면 74%가 나올 수 없다. 각 비율의 분모가 되는 episode 수는 명확하지 않다. [표 1과 §4.2](https://arxiv.org/pdf/2612.44077v1#page=4)

표 3은 초안을 읽고 고치는 시간도 포함한다. Task 하나당 simulation에서 2.00분, 실패 진단에서 1.69분을 아꼈다. 두 단계에서 절약한 시간만 합해도 검토에 들인 3.13분을 넘어선다. 코드 생성과 수정에서도 1.77분을 더 아꼈다. 저자들이 보고한 총 소요 시간은 RoboTwin 2.0이 17.44분, SimFoundry가 15.12분으로 13.3% 줄었다. 프로그램을 만들고 검증하는 데 걸린 시간이다. 앞서 본 50 Hz는 한 번의 실행 안에서 로봇을 제어하는 주파수다. [표 3](https://arxiv.org/pdf/2612.44077v1#page=5) · [§4.5](https://arxiv.org/pdf/2612.44077v1#page=6)

{% assign tasks = page.figures[2] %}
{% include paper-figure.html figure=tasks lang="ko" %}

### 늘어난 성공 중 61건은 두 버튼 과제에서 나왔다

위 그림의 첫 줄에서 gripper는 알람 버튼에 닿은 뒤에도 계속 눌러야 한다. Simulation의 Aloha에서 Click Alarmclock은 3/10에서 10/10으로 올랐다. 같은 로봇에서 Place Bread Basket은 양쪽 모두 6/10이었다. 이 결과는 별도로 고른 10개 task를 로봇 구성 다섯 가지에서 각각 10회씩 실행한 비교다. 로봇에 맞춰 기구학과 grasp 설정을 바꿨다. [그림 3](https://arxiv.org/pdf/2612.44077v1#page=4) · [부록 E.2](https://arxiv.org/pdf/2612.44077v1#page=15) · [표 15](https://arxiv.org/pdf/2612.44077v1#page=16)

{% assign robots = page.figures[3] %}
{% include paper-figure.html figure=robots lang="ko" %}

필자가 표 15에서 각 task와 로봇 조합의 성공 비율에 10을 곱한 뒤 성공 건수를 더했다. 마지막 줄을 비율로 바꾸면 [그림 4](https://arxiv.org/pdf/2612.44077v1#page=5)의 55.2%와 76.2%가 나온다.

| 다섯 로봇 구성에서 실행한 simulation task | RoboTwin 2.0 | SimFoundry | 늘어난 성공 |
| --- | ---: | ---: | ---: |
| Click Alarmclock과 Click Bell | 29/100 | 90/100 | 61건 |
| 나머지 여덟 개 | 247/400 | 291/400 | 44건 |
| 전체 열 개 | 276/500 | 381/500 | 105건 |

전체 500회에서 생긴 21%p 차이 중 12.2%p가 두 버튼 과제에서 나왔다. 두 과제를 빼고 남은 400회만 보아도 11%p 차이가 난다. 어떤 task를 얼마나 포함하느냐에 따라 평균 개선 폭이 달라진다. 이 비교에는 로봇에 따른 grasp 선택까지 포함한 전체 시스템이 들어갔다. Reviewer만의 기여나 로봇 구성을 모르는 상태에서의 전이 성능까지 알 수는 없다. [표 15](https://arxiv.org/pdf/2612.44077v1#page=16) · [부록 G.1](https://arxiv.org/pdf/2612.44077v1#page=17)

### 실물에서 움직인 policy는 무엇인가?

저자들은 demonstration으로 π0.5를 학습해 Galbot G1에서 Clean Desktop과 Sweep Floor Garbage를 시험했다. 표 5는 학습 조건당 실물 10회의 결과를 보고한다. Task별 횟수와 각 policy에 들어간 센서 신호는 따로 밝히지 않았다. [표 5](https://arxiv.org/pdf/2612.44077v1#page=6) · [부록 H.4](https://arxiv.org/pdf/2612.44077v1#page=18)

| Simulation demonstration | 실물 demonstration | Galbot G1 성공 횟수 |
| ---: | ---: | ---: |
| 0 | 100 | 6/10 |
| 2,000 | 0 | 8/10 |
| 2,000 | 100 | 10/10 |
| 0 | 500 | 10/10 |

두 종류의 데이터를 섞은 policy는 실물 demonstration을 400개 덜 쓰고도 실물 500개만 쓴 policy와 같은 성공 횟수를 기록했다. 다만 혼합 조건은 전체 demonstration이 2,100개다. 열 번씩 모두 성공해도 실제 성공 확률은 다를 수 있고, 학습량까지 함께 늘어 simulation trajectory 한 개가 실물 시연을 얼마나 대체하는지는 판단하기 어렵다.

## 추가 분석

배치에 실패한 로봇 프로그램을 고친다면 실행 전에 지적한 문제, 예상과 관측이 처음 어긋난 단계, 물체가 마지막에 놓인 위치를 함께 남겨 다음 수정이 그 실패를 해결했는지 확인하고 싶다.

**한계(저자).** Simulator API와 planner, 성공 조건을 미리 제공해야 한다. 검토와 실행 횟수를 제한하므로 프로그램이 개선되지 않아도 절차는 종료된다. [부록 G](https://arxiv.org/pdf/2612.44077v1#page=17)

**확인 제안.** B4와 B5에서 실패한 빵 놓기 사례와 코드, 진단, 모델 호출 한도를 모두 맞추고 Reviewer가 이전 영상을 볼 수 있는지만 바꿔 다음 실행에서 테두리에 부딪히지 않고 빵을 제대로 놓은 비율을 비교해 보자.

### 관련 논문

- [LOGIC은 도구 방향에 관한 가설마다 프로그램을 나눠 작성한 뒤 잡는 위치를 조정한다.](/paper/p/2612.30258/) 여러 후보를 탐색하는 방식과 SimFoundry가 프로그램 하나를 고쳐 가는 방식을 비교할 수 있다.
- [Agentic Data Curation은 학습한 policy가 처음 물체를 놓친 지점을 시연 프로그램까지 거슬러 올라가 찾는다.](/paper/p/2612.06252/) 성공한 시연도 따라 하기 어려운 이유를 보여 준다.
- [LitchiCore는 레버를 놓은 뒤에도 내용물이 흘러나오는 현상을 simulator에 어떻게 반영할지 묻는다.](/paper/p/2612.40699/) SimFoundry가 고정해 둔 물리 모델 자체를 언제 고쳐야 하는지 다룬다.
