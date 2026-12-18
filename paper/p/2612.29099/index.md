---
layout: paper-brief
nav_exclude: true
section: paper
title: "HERON-WorldRUA-Preview: Agentic Robots That Understand Their World Instead of Memorizing Tasks"
description: "WorldRUA checks the path of a grasped object before moving. On RoboDojo-Sim, hints lifted mean success to 74.44% while part mating fell from 40.8% to 37.5%."
paper_id: arxiv:2612.29099
permalink: /paper/p/2612.29099/
comment_id: paper-2612.29099
date: '2026-12-18'
published_on: '2026-12-17'
language: en
comments: true
authors: ["Baorui Ma", "Qihao Sun", "Jiahui Yang", "Zhiqiang Wang", "Zheyuan Jiang", "Chen Yu"]
affiliations: ["ScalaBot"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29099v1
aliases: ["WorldRUA", "HERON-WorldRUA-Preview", "RoboDojo-Sim", "RoboVoLo", "GPT-6-Astra"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29099v1
summary: "WorldRUA tracks where a pen sits in the gripper, checks its path before the arm moves and stops if the pen slips. In the authors’ RoboDojo simulations, hints raised mean success from 71.74% to 74.44% while success on tasks that fit parts together fell from 40.8% to 37.5%."
summary_ko: "WorldRUA는 gripper 안에서 펜이 어디에 물렸는지 추적해 팔을 움직이기 전에 펜이 지날 경로를 검사하고, 옮기다 펜을 놓치면 팔을 멈춘다. 저자들의 RoboDojo 시뮬레이션에서 힌트를 추가하자 평균 성공률은 71.74%에서 74.44%로 올랐지만 부품을 끼워 맞추는 과제에서는 40.8%에서 37.5%로 낮아졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.failure-detection, topic.3d-perception, contribution.method, contribution.system, contribution.audit, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, agent.replanning, agent.failure-recovery, agent.self-verification, goal.precision, goal.generalization, goal.contact-safety]
featured_tags: [system.rua, agent.failure-recovery, bench.robodojo, transfer.cross-embodiment-transfer, metric.simulation-success-rate]
conditions:
  - label: "WorldRUA · frozen GPT-6-Astra · RoboDojo-Sim, 42 tasks with instruction and success criterion, no hints"
    source: "§§4.1–4.3 and 5–5.3, Figs. 4–5a, Tables 1 and 3. RoboDojo §3.1 for the bimanual platform."
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, role.planner, role.verifier, role.state-estimator, role.controller, evalenv.simulation, bench.robodojo, embodiment.fixed-base-arm, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, frame.end-effector-frame, execution.closed-loop, execution.event-triggered-control, task.grasping, task.regrasping, task.insertion, task.assembly, object.tight-tolerance, object.clutter, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, unseen.unseen-object, statistics.multiple-seeds, repro.seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, signal.slip, origin.derived, use.verifier-input, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "WorldRUA · frozen GPT-6-Astra · same RoboDojo-Sim criterion on all 42 tasks, up to five qualitative hints on 34 non-Open tasks"
    source: "§4.3 and §5 implementation, pp. 6–7, Tables 1 and 3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, mechanism.retrieval, evalenv.simulation, bench.robodojo, embodiment.fixed-base-arm, armcount.bimanual, modality.language, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, frame.end-effector-frame, execution.closed-loop, execution.event-triggered-control, task.grasping, task.insertion, task.assembly, object.tight-tolerance, object.clutter, scenario.multi-stage, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, unseen.unseen-object, statistics.multiple-seeds, repro.seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, signal.slip, origin.derived, use.verifier-input, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "RoboDojo-Sim · Q0-Preview with task cards and the same embodiment model as WorldRUA"
    source: "§§3.1, 3.3 and 5, Tables 1 and 3"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo-Sim · RoboProbe with the same frozen GPT-6-Astra"
    source: "Table 1 and §5.1, RoboProbe [38] §3"
    tags: [methodrole.baseline, family.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.rgb, modality.proprioception, action.cartesian-pose, action.gripper-command, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo-Sim · hint-free ablations removing in-hand state, trajectory checks, or wrist sensing and reflexes together"
    source: "§5.3, Table 3, 30 non-mating and 12 part-mating tasks"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, task.assembly, task.insertion, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo-Sim · inspection of per-task files and scores on 12 randomized twins"
    source: "§3.1, Fig. 1"
    tags: [audittarget.model-audit, resourcerole.audited-resource, evalenv.simulation, bench.robodojo, protocol.offline-evaluation, unseen.unseen-object, issue.distribution-shift, auditoutcome.performance-gap, metric.success-rate]
  - label: "RoboDojo-Sim · offline grading of 160 failed episodes from four released agents"
    source: "§§3.2–3.3, Figs. 2c and 3"
    tags: [audittarget.model-audit, resourcerole.audited-resource, datasource.simulation-data, dataunit.episode, collectionmethod.policy-rollouts, bench.robodojo, protocol.offline-evaluation, probe.error-analysis, auditoutcome.failure-mode]
  - label: "WorldRUA · RoboVoLo simulation · 126 unseen tasks, single Franka Panda as described by WorldRUA, task text layer disabled"
    source: "§5 implementation and §5.2, Fig. 5b, Table 2. VoLo [5] Appendix E for the simulator."
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.isaac-sim, sim.physx, envframework.isaac-lab, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, modality.language, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, frame.end-effector-frame, execution.closed-loop, execution.event-triggered-control, task.grasping, task.regrasping, task.pick-and-place, scenario.tabletop, scenario.multi-stage, object.clutter, transfer.cross-embodiment-transfer, transfer.cross-task-transfer, exposure.zero-shot, unseen.unseen-task, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, signal.slip, origin.derived, use.verifier-input, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "RoboVoLo · original VoLoAgent Full reference, three seeded trials per task on simulated Franka Research 3"
    source: "WorldRUA Table 2. VoLo [5] §5.1, Table 2 and Appendix E, pp. 6, 9 and 24–26."
    tags: [methodrole.baseline, family.vlm, family.vla, evalenv.simulation, sim.isaac-sim, sim.physx, envframework.isaac-lab, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eefmodel.robotiq-2f-85, eef.parallel-gripper, morphology.two-finger, action.joint-position, action.gripper-command, protocol.closed-loop-rollout, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.29099/images/figure-4.png
    alt:
      en: "WorldRUA tests upright and tilted approaches to a toaster, then checks the finger gap and resistance."
      ko: "WorldRUA가 빵을 세우거나 기울여 토스터에 접근하는 경로를 검사하고 손가락 간격과 저항을 확인한다."
    caption:
      en: "Follow the bread from the hand model H into the center panel. The toaster is an allowed target, yet link 6 would hit it. Tilting the grasp makes the approach feasible. The 24 dry runs use zero control steps, and the accepted motion takes 66."
      ko: "아래 H에 담긴 빵이 가운데 경로 검사에 어떻게 쓰이는지 보자. 토스터를 접촉 대상으로 지정해도 6번 link가 부딪히는 경로는 막는다. 빵을 기울이자 통과했다. 24번의 dry run에는 제어 step이 들지 않았고 통과한 동작은 66 step이 걸렸다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.29099v1#page=6
  - image: /paper/p/2612.29099/images/figure-5.png
    alt:
      en: "Two arms trade roles after a pen slips. A single arm releases and re-centers a can in a bowl."
      ko: "펜을 놓친 두 팔이 역할을 바꾸는 장면과 한 팔이 과일 그릇에서 캔의 중앙을 다시 잡는 장면."
    caption:
      en: "Orange boxes mark paths rejected before motion. Green boxes show checks on executed motions. In the top row, the 1.9 mm gap is a prediction and the empty hand is an observation. In the bottom row, compare the two grasp widths before the lift."
      ko: "주황색 칸은 실행 전에 거부한 경로, 녹색 칸은 동작 후 확인한 상태다. 위에서 두 팔의 간격 1.9 mm는 예측값이고 빈손은 관측 결과다. 아래에서는 캔을 들어 올리기 전 두 번의 grasp에서 손가락 간격을 비교해 보자."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.29099v1#page=7
  - image: /paper/p/2612.29099/images/figure-2.png
    alt:
      en: "Task difficulty versus demonstration length, success by mating requirement and failure categories in recorded rollouts."
      ko: "시범 길이에 따른 과제 난도, 부품 결합 여부별 성공률, 실패한 rollout의 원인 분포."
    caption:
      en: "Panel b compares five agents and 17 learned policies across task groups. Panel c switches to 160 failed rollouts from four agents. The orange 84% describes that failure sample."
      ko: "가운데는 에이전트 5종과 학습한 policy 17종의 과제군별 비교다. 오른쪽은 에이전트 4종의 실패 기록 160건으로 모집단이 바뀐다. 주황색 84%는 이 실패 표본에서 나온 값이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.29099v1#page=4
---

## At a Glance

- **Problem.** A wrist can reach its goal while the pen in its grasp hits the rim of a holder. A command to close the fingers says little about whether the pen is still there.
- **Contribution.** WorldRUA gives a code-writing agent and its motion controller a shared description of the robot, the scene and the objects in its hands. The agent rebuilds the scene on each attempt.
- **Novelty.** The controller checks the path of the arm and its payload before moving. During a move it can interrupt the plan using finger spacing measured in wrist images and errors in joint tracking.
- **Evidence.** On RoboDojo-Sim, the authors report 71.74% mean success with the instruction and success criterion. Adding qualitative hints where allowed raised the mean to 74.44%. Q0-Preview scored 68.87%.
- **Limitation.** Both benchmarks run in simulation. Hints gave lower success on the 12 tasks that require fitting parts together, and the system still struggles with hidden features in narrow openings.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When does a pen become part of the arm?

In the RoboDojo task `fill_pen_holder`, one hand must hold a cup while the other puts the pens in one at a time. The robot must then set the filled cup back on the table. Each grasp changes the geometry of the next move. A pen on the table is an obstacle or a target. A pen in the gripper extends the reach of the moving arm. A pen already in the cup can obstruct the next insertion. All three can be the very same pen at different moments. [RoboDojo task definition](https://arxiv.org/pdf/2607.04434v1#page=39) · [WorldRUA, Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7)

At each reasoning turn a frozen GPT-6-Astra receives the instruction, any permitted task text, calibrated head and wrist RGB views and joint state. It writes Python that can call perception tools and request a target end-effector pose and a gripper action. The program runs in a workspace that lasts for the episode. The model gets no depth map or simulator object coordinates. No robot demonstrations, practice runs or weight updates are required for this procedure. What changes as the program runs is a set of measurements that both the code and the motion controller can read. [§§4.1–4.2](https://arxiv.org/pdf/2612.29099v1#page=5)

| State | What it stores | What it decides in this task |
| --- | --- | --- |
| B, robot frame | Camera calibration, support planes, joint limits and link geometry approximated with 72 spheres per arm in Fig. 4 | Can the two arms reach their respective goals without hitting each other or the table? |
| G, world frame | Named oriented boxes or upright cylinders with center, dimensions and yaw | Where is the holder? Which pen would an approaching link pass? |
| H, one frame per gripper | Dimensions and offset of the held object relative to the hand | Where will the tip of a pen go as the wrist turns? |

Consider two grasps of the same pen, one near the tip and the other near the cap. At the same wrist pose, the tip ends up at a different height. Keeping the offset in H lets the code calculate the wrist pose needed to bring that tip to the opening. It also lets the checker sweep the volume of the pen along the entire path. At reset, B stays fixed for that robot. G and H start empty. [Eq. 1](https://arxiv.org/pdf/2612.29099v1#page=5)

### From pixels to a motion the controller can refuse

To register the holder, the program projects the segmented region along calibrated camera rays onto a supporting plane. It can match a feature between views and triangulate its position. Two rays that miss each other by too much suggest a bad match. The system filters those matches and projects proposed finger positions back onto the images so the model can see an offset before approaching. The episode trace begins with `scene.add('holder')`, which gives the cup a location in G. [§4.2, Write](https://arxiv.org/pdf/2612.29099v1#page=5)

The first close in the trace leaves a gap of only 0.8 mm. The wrist view shows an empty grasp. The controller discards the remaining queued motions and the agent tries again. The paper gives that gap as a reading from this attempt. It does not specify a universal threshold for pens. Once both grasps succeed, H records a pen in one hand and the holder in the other. A command echo would have looked much the same for the failed and successful closes. The agent distinguishes them by comparing the visible fingers against calibrated silhouettes. [Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7) · [§4.2, Correct](https://arxiv.org/pdf/2612.29099v1#page=6)

Before sending a candidate motion, `robot.check(a)` checks inverse kinematics, joint limits, the other arm, support surfaces and the remaining step budget. The arm and the held box must stay at least 3 mm from objects outside the declared target. Declaring the holder as a contact target lets the fingers and the pen enter it. The arm links farther up the chain must still clear it. Right after release, a hand already within the margin may retreat if it does not get any closer. [Validation rules](https://arxiv.org/pdf/2612.29099v1#page=5) · [Retraction exception](https://arxiv.org/pdf/2612.29099v1#page=6)

In one proposed insertion the arms would pass just 1.9 mm apart. In another, link 8 would come within 2 mm of a pen already inserted. The checker refuses both paths. It can return the cause, the link and object involved and up to three reachable grasp orientations. The model can change its approach, switch arms or reorder a subgoal. Each rejected proposal consumes zero simulator control steps. Computing and revising the path still takes time. [Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7)

### A pen falls after a path passes the check

The checker assumes the pen will stay where the grasp put it. During transport, two consecutive wrist checks find the fingers empty and the controller stops the arm. The model locates the fallen pen again, registers its new position in G and assigns the next pickup to the opposite hand. The hands exchange roles, the remaining pens go into the holder and the robot sets it down. That final placement completes the task. Simply resuming the old path would move an empty hand toward the cup. [Fig. 5a and its episode record](https://arxiv.org/pdf/2612.29099v1#page=7)

Other interruptions act at different points. If the arm arrives more than 5 mm or 5° away from the requested pose, the controller cancels closure. On a slow contact move it stops when the difference between commanded and measured joint motion indicates resistance. A confirmed release returns the held object from H to G at its new pose. A slip or early stop invalidates stale estimates and triggers a fresh RGB measurement. The paper gives no universal force threshold for this joint error. [§4.2, Correct](https://arxiv.org/pdf/2612.29099v1#page=6)

{% assign recovery = page.figures[1] %}{% include paper-figure.html figure=recovery lang="en" %}

### What can the next attempt reuse?

WorldRUA clears its scene and grasp records when the episode ends. For comparison, [SEEK’s coin-grasp example](/paper/p/2611.33915/) shows how an agent can keep a revised test for a good grasp and apply it on the next attempt. WorldRUA keeps the same generic checks across tasks and measures the geometry afresh. The authors do allow some information specific to a task. A text lookup keyed by the instruction can supply the goal, partial credit, failure conditions and step limit. A separate layer may suggest an order of operations, a grasp mode or a failure to watch for. A static check forbids numbers, dimensions, angles, coordinates and identifiers in those hints. [§4.3](https://arxiv.org/pdf/2612.29099v1#page=6)

## Evidence

### What was going wrong in earlier agents?

The authors examined task files and recorded failures from other systems. On 12 variants with new objects and clutter, GO-3 Nano lost 32.0 percentage points and PyRUA-Lean with task programs lost 8.0. Q0-Preview, whose cards the authors classified as completion criteria and verbal strategy, showed no drop. The agents differ in many ways, so these observations motivate a test of how much execution detail to store. [Fig. 1](https://arxiv.org/pdf/2612.29099v1#page=3)

In a separate review of 160 failed episodes across four agents, the authors attributed 84% to physical execution. A visible error appeared in 95 episodes. The agent reacted in 61, with a median delay of 40 control steps. These counts explain why it matters who can stop the arm while a command is running. They cannot tell us how often WorldRUA itself recovers from a slip. [Figs. 2–3](https://arxiv.org/pdf/2612.29099v1#page=4)

{% assign audit = page.figures[2] %}{% include paper-figure.html figure=audit lang="en" %}

### Two comparisons on the same bimanual benchmark

RoboDojo-Sim uses [two ARX X5 arms](https://arxiv.org/pdf/2607.04434v1#page=5). Its 42 tasks cover Generalization (12), Precision (8), Long-Horizon (8), Memory (6) and Open (8). Each Generalization task also has a randomized twin, giving 54 configurations. The authors report 2,100 episodes with seeds 0, 1 and 2 in the official containers. Table 1 marks the two WorldRUA rows as local author evaluations alongside published leaderboard results. The authors kept the official checkers, step limits and scoring rules. [Protocol](https://arxiv.org/pdf/2612.29099v1#page=6) · [Table 1 and implementation](https://arxiv.org/pdf/2612.29099v1#page=7)

| RoboDojo-Sim system | Task information or interface | Mean success | Progress score |
| --- | --- | ---: | ---: |
| RoboProbe | Direct GPT-6-Astra pose requests | 22.48% | 28.97 |
| Q0-Preview | Task cards with verbal strategy | 68.87% | 74.20 |
| WorldRUA without hints | Instruction and success criterion for all 42 tasks | 71.74% | 77.34 |
| WorldRUA with hints | Same criteria, up to five hints on 34 tasks outside Open | 74.44% | 79.56 |

The [RoboProbe insertion trace](/paper/p/2609.24170/) shows that its geometric planner can already reject a target without moving. WorldRUA adds a check against measured objects and the grasped shape, among other changes. The two systems share the frozen model. WorldRUA without hints scores 49.26 percentage points higher. That gap covers all the changes to perception, motion commands and error correction. [Q0-Preview, the baseline linked by the authors](https://github.com/XPolicyLab/XPolicyLab/tree/main/policy/Q0_Preview), shares the kinematic interface and B with WorldRUA. The gap to the version without hints is 2.87 points. The task text also differs in that comparison. The [WorldRUA preprint](https://arxiv.org/abs/2612.29099v1) describes its own code release as future work. [§5.1](https://arxiv.org/pdf/2612.29099v1#page=8)

### Which changes help two parts fit?

For the ablations in [Table 3](https://arxiv.org/pdf/2612.29099v1#page=8), start with WorldRUA without hints. Read across the first two columns to compare tasks grouped by whether parts have to fit together. The final column averages the five benchmark dimensions with equal weights. For example, the mean of 58.10, 62.85, 64.24, 98.15 and 75.35 is 71.74% after rounding. Multiplying that average by 2,100 would give a misleading success count.

| RoboDojo-Sim variant | Other 30 tasks | 12 part-mating tasks | Five-dimension mean |
| --- | ---: | ---: | ---: |
| Q0-Preview | 80.0% | 33.5% | 68.87% |
| WorldRUA without hints | 82.3% | 40.8% | 71.74% |
| Remove H | 80.6% | 34.7% | 69.18% |
| Skip dry runs | 77.9% | 35.4% | 67.31% |
| Remove wrist sensing and reflexes together | 74.8% | 31.2% | 63.68% |
| Keep all components and add hints where allowed | 86.7% | 37.5% | 74.44% |

Removing the in-hand state costs 6.1 percentage points on part mating and 1.7 points elsewhere. The pen example suggests a reason. The same wrist target can place two differently grasped pens on opposite sides of the rim. Skipping path checks costs 4.43 points overall. The authors report 9,566 dry runs and 711 blocked collisions. Several rejections can occur on the same approach, so those counts cannot be converted into episodes saved.

The largest mean loss, 8.06 points, comes from removing wrist sensing and the reflexes together. That comparison cannot separate the value of detecting a slip from the value of interrupting motion. [§5.3](https://arxiv.org/pdf/2612.29099v1#page=8)

Adding hints raised success on the other 30 tasks by 4.4 percentage points and lowered it by 3.3 points on the 12 part-mating tasks. Even Precision improved from 62.85% to 68.40% while part mating declined. Precision is one benchmark dimension and part mating is a separate grouping by contact requirement. Open stayed at 75.35% in both runs and received no hints. The results support using hints for some multi-stage tasks. The table gives no per-hint evidence for what went wrong on an individual insertion. [Table 1](https://arxiv.org/pdf/2612.29099v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.29099v1#page=8)

### What transfers to one arm?

On RoboVoLo the authors replaced B and disabled both the criterion and the hints. In the fruit-bowl episode the robot must work out that a drink can belongs with the other cans. A candidate approach brings a finger within 1 mm of an orange and is rejected. The revised grasp leaves a 78.7 mm gap and the can sits off center. The robot releases it before lifting, grasps it centrally at 70.9 mm, checks the placement path and sets the can upright on the tray. The two widths describe this can and these two grasps. [Fig. 5b](https://arxiv.org/pdf/2612.29099v1#page=7)

[Table 2](https://arxiv.org/pdf/2612.29099v1#page=8) reports 89.7% success over 126 unseen tasks for WorldRUA and 41.8% for full VoLoAgent. Both are simulation results. WorldRUA names a Franka Panda and reports [126 episodes](https://arxiv.org/pdf/2612.29099v1#page=7). The original VoLo paper specifies a [Franka Research 3 with a Robotiq 2F-85](https://arxiv.org/pdf/2606.07723v1#page=6), [three seeded trials per task](https://arxiv.org/pdf/2606.07723v1#page=26) and [41.80% overall](https://arxiv.org/pdf/2606.07723v1#page=9). The reports leave the exact robot configuration and pairing of starting scenes across the two rows unresolved. The transfer result shows what the authors achieved with the task text layer off. It leaves open how large the gap would be under a paired rerun.

## Further Analysis

The design I would reuse is the ability to give an object two roles in the checker, first as a shape carried by the hand and later as an obstacle to the next grasp.

**Limitation (authors).** A box fitted to RGB can hide a bevel inside a socket, and joint tracking error gives a coarse indication of resistance during blind insertions with less than a millimeter of clearance. [§5.3](https://arxiv.org/pdf/2612.29099v1#page=8)

**Proposed check.** With the same initial grasps and wrist measurements, compare immediate stopping against reporting the same slip at the next model turn. The distance the hand travels after losing the pen and the fraction of successful pickups after a drop would show what earlier intervention adds.

### Related Papers

- [How InteractVLA previews a target pose before execution](/paper/p/2611.22584/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 손목이 목표 위치에 정확히 도착해도 쥐고 있는 펜 끝은 펜꽂이 가장자리에 걸릴 수 있다. 손가락을 닫으라는 명령만으로는 아직 펜을 쥐고 있는지 알기 어렵다.
- **기여.** 코드를 쓰는 에이전트와 동작을 실행하는 제어기가 로봇과 주변 물체, 양손에 쥔 물체의 위치와 크기를 공유한다. 매 시도마다 눈앞의 장면을 새로 측정한다.
- **핵심 설계.** 제어기는 팔과 손에 든 물체가 지날 경로를 미리 검사한다. 동작을 시작한 뒤에도 손목 영상에서 잰 손가락 간격과 관절 추종 오차를 근거로 동작을 중단할 수 있다.
- **검증.** 저자들이 RoboDojo-Sim에서 지시문과 성공 조건을 주고 평가한 평균 성공률은 71.74%였다. 허용된 과제에 힌트를 추가하면 74.44%로 올랐다. 비교군 Q0-Preview는 68.87%였다.
- **한계.** 두 benchmark 모두 시뮬레이션에서 평가했다. 부품을 끼워 맞추는 12개 과제에서는 힌트를 주자 성공률이 낮아졌고, 입구가 좁아 안쪽 형상이 가려지는 삽입 작업은 여전히 어려웠다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 펜은 언제부터 팔의 일부가 될까?

RoboDojo의 `fill_pen_holder`에서는 한 손으로 펜꽂이를 들고 다른 손으로 펜을 하나씩 넣어야 한다. 다 넣은 뒤 펜꽂이를 탁자에 내려놓아야 과제가 끝난다. 이때 펜 하나가 다음 동작에 미치는 영향은 매번 달라진다. 탁자에 누워 있을 때는 집을 대상이거나 피해야 할 장애물이다. 손에 쥐면 팔을 움직일 때 펜 끝까지 함께 움직인다. 펜꽂이에 먼저 꽂아 둔 뒤에는 다음 펜을 넣으러 오는 팔에 걸릴 수 있다. [RoboDojo 과제 정의](https://arxiv.org/pdf/2607.04434v1#page=39) · [WorldRUA Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7)

동작을 계획할 때마다 weight를 고정한 GPT-6-Astra가 지시문, 해당 과제에서 허용한 추가 설명, 보정된 머리·손목 카메라의 RGB 영상, 관절 상태를 읽는다. 모델은 Python으로 인식 도구를 호출하고 end-effector의 목표 pose와 gripper 동작을 지정한다. 코드를 실행할 작업 공간은 한 episode 동안 유지된다. 모델은 depth map이나 시뮬레이터가 알고 있는 물체의 실제 좌표를 받지 않는다. 로봇 시범으로 학습하거나 해당 과제를 미리 연습할 필요도 없다. 코드 실행 중 계속 바뀌는 정보는 코드와 제어기 양쪽에서 읽고 쓸 수 있는 측정값이다. [§§4.1–4.2](https://arxiv.org/pdf/2612.29099v1#page=5)

| 상태와 좌표계 | 저장하는 정보 | 펜을 꽂을 때 필요한 판단 |
| --- | --- | --- |
| B, 로봇 기준 | 카메라 보정값, 탁자 등 지지면, 관절 한계, 팔 하나당 구 72개로 근사한 link 형상(Fig. 4) | 두 팔이 서로 부딪히거나 탁자에 닿지 않고 목표에 도달할 수 있을까? |
| G, world frame | 이름을 붙인 3D bounding box나 똑바로 선 원기둥의 중심, 크기, 수평 회전각(yaw) | 펜꽂이는 어디 있고, 팔을 뻗을 때 어느 펜을 스쳐 지날까? |
| H, 각 gripper 기준 | 잡은 물체의 크기와 손을 기준으로 물체가 얼마나 떨어져 있는지 나타내는 offset | 손목을 돌리면 펜 끝은 어디로 움직일까? |

같은 펜을 한 번은 펜촉 가까이, 한 번은 뚜껑 가까이 잡았다고 하자. 두 번 모두 손목을 같은 자세로 같은 위치에 가져가면 펜촉의 높이는 달라진다. H에 offset을 남겨 두면 펜 끝이 입구에 오려면 손목이 어디에 있어야 하는지 거꾸로 계산할 수 있다. 경로를 검사할 때도 출발부터 도착까지 펜 전체가 지나가는 공간을 따질 수 있다. 같은 로봇으로 새 episode를 시작하면 B는 유지하고 G와 H는 비운다. [식 1](https://arxiv.org/pdf/2612.29099v1#page=5)

### 카메라에 보인 펜꽂이가 어떻게 경로 검사에 쓰이나?

먼저 영상에서 펜꽂이 영역을 분리한다. 카메라 보정값으로 이 영역에 해당하는 광선을 구하고 탁자 같은 지지면에 투영한다. 같은 특징점이 두 시점에서 보이면 두 광선이 만나는 위치를 삼각측량해 3차원 좌표를 얻는다. 두 광선이 서로 멀리 비껴 가는 점은 잘못 대응시켰을 가능성이 있어 걸러 낸다. 접근하기 전에 손가락이 놓일 위치를 카메라 영상에 다시 그려 보면 물체 중심에서 얼마나 벗어났는지도 알 수 있다. Fig. 5a에서 `scene.add('holder')`를 호출해 G에 펜꽂이를 등록하는 데 이런 측정값을 쓴다. [§4.2, Write](https://arxiv.org/pdf/2612.29099v1#page=5)

실행 기록에서 처음 손가락을 닫았을 때 간격은 0.8 mm까지 좁아졌다. 손목 영상에서 손에 잡힌 것이 없다고 판정했다. 제어기는 대기 중이던 후속 동작을 취소하고 에이전트는 다시 잡기를 시도한다. 여기서 0.8 mm는 이 시행에서 관측한 값이다. 논문은 모든 펜에 공통으로 적용할 판정 기준을 제시하지 않는다. 두 손 모두 물체를 잡고 나면 H에 한쪽은 펜, 반대쪽은 펜꽂이가 들어간다. 성공했을 때도 실패했을 때도 보낸 명령은 똑같이 ‘닫기’다. 에이전트는 보정 과정에서 얻은 손가락 윤곽과 현재 손목 영상 속 윤곽을 대조해 두 결과를 구별한다. [Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7) · [§4.2, Correct](https://arxiv.org/pdf/2612.29099v1#page=6)

다음 동작을 실행하기 전에 `robot.check(a)`로 역기구학 해가 있는지, 관절 한계는 지키는지, 반대쪽 팔이나 지지면과 간섭하는지, 남은 제어 step으로 끝낼 수 있는지 확인한다. 팔과 손에 든 물체의 bounding box는 접촉 대상으로 지정하지 않은 물체로부터 최소 3 mm 떨어져야 한다. 펜꽂이를 접촉 대상으로 지정하면 손가락과 펜은 그 안으로 들어가도 된다. 손가락보다 몸통 쪽에 있는 팔의 link는 펜꽂이와도 간격을 지켜야 한다. 물체를 막 놓아 손이 이미 3 mm 안쪽에 있다면 거리가 더 좁아지지 않는 경로로 빠져나올 수 있다. [경로 검사 규칙](https://arxiv.org/pdf/2612.29099v1#page=5) · [손을 뺄 때의 예외](https://arxiv.org/pdf/2612.29099v1#page=6)

실제로 한 후보 경로에서는 양팔 사이가 1.9 mm까지 좁아질 것으로 예상됐다. 다른 경로에서는 8번 link가 먼저 꽂아 둔 펜에 2 mm까지 접근할 예정이었다. 제어기는 두 경로를 모두 거부했다. 어떤 link와 물체가 걸렸는지, 실패 원인은 무엇인지에 더해 도달할 수 있는 grasp 방향을 최대 세 개까지 돌려줄 수 있다. 모델은 접근 자세를 바꾸거나 팔을 바꿔 쓰거나 작업 순서를 조정할 수 있다. 이렇게 로봇을 움직이기 전에 경로를 검사하는 절차를 저자들은 dry run이라고 부른다. 거부된 후보는 시뮬레이터의 제어 step을 하나도 쓰지 않는다. 경로를 계산하고 수정하는 데 걸리는 시간은 따로 든다. [Fig. 5a](https://arxiv.org/pdf/2612.29099v1#page=7)

### 검사를 통과한 뒤 펜을 떨어뜨리면

경로를 검사할 때는 손안에서 펜의 위치가 그대로 유지된다고 가정한다. 그런데 펜을 옮기는 도중 손목 영상에서 두 번 연속으로 빈손이 확인되자 제어기가 팔을 멈췄다. 모델은 떨어진 펜의 위치를 다시 측정해 G에 등록하고 반대쪽 손으로 펜을 집기로 했다. 양손의 역할을 맞바꾼 뒤 남은 펜을 모두 넣고 펜꽂이를 내려놓아 과제를 마쳤다. 기존 경로를 그대로 이어 갔다면 빈손만 펜꽂이 쪽으로 움직였을 것이다. [Fig. 5a와 실행 기록](https://arxiv.org/pdf/2612.29099v1#page=7)

동작을 취소하는 다른 조건도 있다. 팔이 도착했을 때 목표와의 위치 오차가 5 mm를 넘거나 각도 오차가 5°를 넘으면 gripper 닫기를 취소한다. 접촉을 예상하고 천천히 전진하는 동안에는 관절이 명령을 얼마나 따라오는지 보다가 저항이 감지되면 멈춘다. 의도한 대로 물체를 놓았다고 확인하면 H에서 꺼내 내려놓은 위치에 맞춰 G에 등록한다. 물체가 미끄러지거나 예정보다 일찍 멈추면 더 이상 믿을 수 없는 기록을 무효화하고 RGB로 다시 측정한다. 논문은 이 관절 오차를 힘 단위로 환산한 공통 임곗값을 제시하지 않는다. [§4.2, Correct](https://arxiv.org/pdf/2612.29099v1#page=6)

{% assign recovery = page.figures[1] %}{% include paper-figure.html figure=recovery lang="ko" %}

### 다음 시도까지 남는 정보는 무엇일까?

WorldRUA는 episode가 끝나면 장면과 파지 기록을 지운다. 같은 문제를 다룬 [SEEK의 동전 집기 사례](/paper/p/2611.33915/)에서는 에이전트가 파지 성공을 판정하는 코드를 고쳐 다음 시도에도 사용한다. WorldRUA는 과제 전반에 공통 검사 규칙을 적용하고 물체의 위치와 크기를 매번 새로 잰다. 다만 과제별 설명은 일부 허용한다. 지시문에 맞는 문서를 찾아 목표, 부분 점수를 주는 조건, 실패 조건, step 한도를 제공할 수 있다. 별도로 작업 순서나 잡는 방법, 주의할 실패 유형에 관한 힌트도 줄 수 있다. 힌트에 숫자, 치수, 각도, 좌표, 식별자가 들어가면 정적 검사에서 걸러 낸다. [§4.3](https://arxiv.org/pdf/2612.29099v1#page=6)

## 검증 결과

### 기존 에이전트는 어디서 실패했나?

저자들은 다른 시스템이 과제별로 저장해 둔 파일과 실행 기록을 분석했다. 물체와 주변 배치를 바꾼 12개 변형 과제에서 GO-3 Nano의 성공률은 32.0%p, 과제별 프로그램을 쓰는 PyRUA-Lean은 8.0%p 낮아졌다. Q0-Preview의 성공률은 그대로였다. 저자들이 Q0-Preview의 과제 카드를 분석해 보니 성공 조건과 글로 설명한 전략만 들어 있었다. 시스템마다 다른 점이 많으므로 이 관찰만으로 저장 방식의 효과를 분리할 수는 없다. 다만 실행에 쓰는 수치를 얼마나 미리 저장해 둘지 따져 볼 이유는 된다. [Fig. 1](https://arxiv.org/pdf/2612.29099v1#page=3)

저자들은 에이전트 4종의 실패 기록 160건을 별도로 검토해 84%가 물리 동작을 실행하는 단계에서 실패한 것으로 분류했다. 영상에서 오류가 뚜렷이 보인 경우는 95건이었고, 에이전트가 반응한 경우는 61건이었다. 오류가 보인 뒤 반응하기까지 걸린 제어 step 수의 중앙값은 40이었다. 한 동작이 끝나기 전에 누가 팔을 멈출 수 있느냐가 중요한 이유다. 이 집계로 WorldRUA가 펜을 떨어뜨린 뒤 얼마나 자주 복구하는지는 알 수 없다. [Figs. 2–3](https://arxiv.org/pdf/2612.29099v1#page=4)

{% assign audit = page.figures[2] %}{% include paper-figure.html figure=audit lang="ko" %}

### 같은 양팔 benchmark에서 무엇을 맞춰 비교했나?

RoboDojo-Sim은 [ARX X5 두 대](https://arxiv.org/pdf/2607.04434v1#page=5)를 쓴다. 42개 과제는 Generalization 12개, Precision 8개, Long-Horizon 8개, Memory 6개, Open 8개로 나뉜다. Generalization의 각 과제에는 물체 등을 바꾼 변형이 하나씩 더 있어 총 54가지 설정이 된다. 저자들은 공식 컨테이너에서 seed 0, 1, 2로 2,100개 episode를 평가했다고 보고한다. 공식 판정기와 step 한도, 채점 규칙을 그대로 썼다. Table 1에서는 공개 리더보드의 비교군과 저자들이 직접 실행한 WorldRUA 두 조건을 구분해 표시했다. [평가 방법](https://arxiv.org/pdf/2612.29099v1#page=6) · [Table 1과 구현 조건](https://arxiv.org/pdf/2612.29099v1#page=7)

| RoboDojo-Sim 시스템 | 과제 정보 또는 제어 방식 | 평균 성공률 | 진행 점수 |
| --- | --- | ---: | ---: |
| RoboProbe | GPT-6-Astra가 목표 pose를 직접 요청 | 22.48% | 28.97 |
| Q0-Preview | 전략을 글로 설명한 과제 카드 | 68.87% | 74.20 |
| WorldRUA, 힌트 제외 | 42개 과제 모두 지시문과 성공 조건 제공 | 71.74% | 77.34 |
| WorldRUA, 힌트 추가 | 같은 성공 조건에 Open을 뺀 34개 과제만 힌트 최대 5개 추가 | 74.44% | 79.56 |

[RoboProbe의 튜브 삽입 사례](/paper/p/2609.24170/)를 보면 기존의 기하 planner도 로봇을 움직이지 않고 도달하기 어려운 목표를 거부할 수 있었다. WorldRUA는 여기에 직접 측정한 주변 물체와 손에 든 물체의 형상까지 경로 검사에 쓰는 등 여러 부분을 바꿨다. 두 시스템은 같은 모델의 weight를 고정해 사용했다. 힌트를 뺀 WorldRUA와의 49.26%p 차이에는 관측부터 명령, 오류 수정까지 달라진 부분이 모두 반영돼 있다. WorldRUA는 [비교군 Q0-Preview](https://github.com/XPolicyLab/XPolicyLab/tree/main/policy/Q0_Preview)와 기구학 인터페이스 및 B를 공유한다. 힌트를 뺀 WorldRUA가 2.87%p 높았지만 두 시스템이 받은 과제 설명에도 차이가 있다. 위 저장소는 Q0-Preview의 구현이고 [WorldRUA 논문](https://arxiv.org/abs/2612.29099v1)에는 자체 코드를 추후 공개할 예정이라고 적혀 있다. [§5.1](https://arxiv.org/pdf/2612.29099v1#page=8)

### 부품을 끼워 맞출 때 어떤 변화가 도움이 됐나?

[Table 3](https://arxiv.org/pdf/2612.29099v1#page=8)의 ablation은 힌트를 뺀 WorldRUA가 기준이다. 앞의 두 수치 열은 부품을 끼워 맞춰야 하는지에 따라 42개 과제를 다시 나눈 결과다. 마지막 열에서는 benchmark의 다섯 평가 항목에 같은 가중치를 준다. 예를 들어 58.10, 62.85, 64.24, 98.15, 75.35를 평균한 뒤 반올림하면 71.74%다. 여기에 2,100을 곱해 성공한 episode 수를 역산하면 안 된다.

| RoboDojo-Sim 비교 조건 | 나머지 30개 과제 | 부품 결합 12개 과제 | 다섯 항목 평균 |
| --- | ---: | ---: | ---: |
| Q0-Preview | 80.0% | 33.5% | 68.87% |
| WorldRUA, 힌트 제외 | 82.3% | 40.8% | 71.74% |
| H 제거 | 80.6% | 34.7% | 69.18% |
| dry run 생략 | 77.9% | 35.4% | 67.31% |
| 손목 영상 기반 판정과 반사 동작을 함께 제거 | 74.8% | 31.2% | 63.68% |
| 구성 요소를 모두 유지하고 허용된 과제에 힌트 추가 | 86.7% | 37.5% | 74.44% |

손안에서 물체가 어디에 물렸는지를 나타내는 H를 빼면 성공률이 부품 결합에서 6.1%p, 나머지 과제에서 1.7%p 낮아졌다. 펜을 어느 지점에서 잡았느냐에 따라 손목을 같은 위치로 보내도 펜 끝이 입구 안쪽으로 들어가거나 바깥쪽에 걸리는 상황을 떠올리면 차이를 이해하기 쉽다. 경로 검사를 생략하면 전체 평균이 4.43%p 낮아졌다. 저자들은 dry run 9,566번으로 충돌 711건을 막았다고 보고했다. 한 번 접근할 때도 여러 후보를 거부할 수 있으므로 이를 성공으로 바꾼 episode 수로 해석할 수는 없다.

손목 영상으로 파지 상태를 확인하는 기능과 즉시 동작을 중단하는 반사 동작을 함께 빼자 전체 평균이 8.06%p 낮아져 가장 큰 차이를 보였다. 이 비교로는 미끄러짐을 감지한 효과와 팔을 즉시 멈춘 효과를 분리할 수 없다. [§5.3](https://arxiv.org/pdf/2612.29099v1#page=8)

힌트를 추가하자 나머지 30개 과제에서는 성공률이 4.4%p 올랐고 부품을 끼워 맞추는 12개 과제에서는 3.3%p 낮아졌다. 부품 결합 성적이 낮아졌는데도 Precision은 62.85%에서 68.40%로 올랐다. Precision은 benchmark의 다섯 평가 항목 중 하나이고, 부품 결합 여부는 과제를 접촉 방식에 따라 다시 나눈 기준이다. 두 조건 모두 힌트가 없었던 Open은 75.35%로 같았다. 여러 단계가 필요한 일부 과제에서 힌트가 도움이 된다는 해석은 가능하다. 특정 삽입 시도에서 어떤 힌트가 문제를 일으켰는지까지 보여 주는 자료는 표에 없다. [Table 1](https://arxiv.org/pdf/2612.29099v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.29099v1#page=8)

### 한 팔로 바꿔도 같은 방식으로 동작할까?

RoboVoLo에서는 B를 교체하고 성공 조건 설명과 힌트를 모두 껐다. 과일 그릇 사례에서 로봇은 음료 캔이 다른 캔들과 함께 있어야 한다는 점부터 알아내야 한다. 처음 제안한 경로는 손가락이 오렌지에 1 mm까지 다가가 거부됐다. 경로를 바꿔 캔을 잡아 보니 손가락 간격이 78.7 mm였고 중심에서 벗어나 있었다. 로봇은 들어 올리기 전에 캔을 놓고 중앙을 다시 잡았다. 이번에는 간격이 70.9 mm였다. 이어서 캔을 내려놓을 경로가 검사를 통과하자 쟁반 위에 다른 캔들과 나란히 세웠다. 두 간격은 이 캔을 두 번 잡았을 때 얻은 측정값이다. [Fig. 5b](https://arxiv.org/pdf/2612.29099v1#page=7)

[Table 2](https://arxiv.org/pdf/2612.29099v1#page=8)에서 처음 보는 126개 과제의 성공률은 WorldRUA 89.7%, VoLoAgent 전체 구성 41.8%다. 둘 다 시뮬레이션 결과다. WorldRUA 논문은 로봇을 Franka Panda로 적었고 [126개 episode](https://arxiv.org/pdf/2612.29099v1#page=7)를 평가했다고 밝혔다. 원래 VoLo 논문은 [Franka Research 3와 Robotiq 2F-85](https://arxiv.org/pdf/2606.07723v1#page=6)를 사용해 [과제별로 seed를 달리한 세 번의 시행](https://arxiv.org/pdf/2606.07723v1#page=26)에서 [전체 성공률 41.80%](https://arxiv.org/pdf/2606.07723v1#page=9)를 보고했다. 두 논문만으로는 시뮬레이터에서 로봇 설정과 시작 장면을 서로 어떻게 맞췄는지 확인할 수 없다. 저자들이 과제별 추가 설명을 끄고 어느 정도까지 수행했는지는 알 수 있지만, 같은 초기 조건에서 두 시스템을 짝지어 다시 실행했을 때도 이만큼 차이가 날지는 남은 질문이다.

## 추가 분석

필자라면 펜을 쥔 동안에는 팔과 함께 움직이는 물체로, 놓은 뒤에는 다음 경로에서 피해야 할 장애물로 다루는 검사 규칙을 다른 시스템에도 적용해 보겠다.

**한계(저자).** RGB로 추정한 상자만으로는 구멍 안쪽을 비스듬히 깎아 낸 형상을 놓칠 수 있고, 틈이 1 mm보다 좁고 안이 보이지 않는 삽입 작업에서는 관절 추종 오차로 저항을 세밀하게 읽기 어렵다. [§5.3](https://arxiv.org/pdf/2612.29099v1#page=8)

**확인 제안.** 초기 grasp와 손목 영상 판정 방식은 같게 두고, 펜을 놓치자마자 멈추는 조건과 다음 모델 호출 때 같은 감지 결과를 알리는 조건을 비교해 볼 수 있다. 펜을 놓친 뒤 손이 더 이동한 거리와 다시 집는 데 성공한 비율을 함께 재면 일찍 개입한 효과를 알 수 있다.

### 관련 논문

- [InteractVLA가 실행 전 목표 자세를 영상에 투영하는 방법](/paper/p/2611.22584/)
