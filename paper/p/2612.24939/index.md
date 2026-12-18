---
layout: paper-brief
nav_exclude: true
section: paper
title: "RehearseBot: Specification-Grounded Rehearsal in Physical Sandboxes for Agentic Manipulation"
description: "RehearseBot tests robot code in a reconstructed scene. Across eight simulated tasks, rehearsal cut executions per completed subtask by 27%. Which grasp checks held up?"
paper_id: "arxiv:2612.24939"
permalink: /paper/p/2612.24939/
comment_id: paper-2612.24939
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["Jixin Yan", "Simon Sinong Zhan", "Yiyan Peng", "Feishi Wang", "Changhe Chen", "Xiangyu Shi", "Philip Wang", "Ruohan Zhang", "Manling Li", "Qi Zhu"]
affiliations: ["Northwestern University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24939v1
aliases: ["RehearseBot"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24939v1
  - label: Project and demos
    url: https://rehearsebot.github.io/
summary: "RehearseBot tests robot code in a simulation built from camera observations. In 40 paired episodes across eight simulated tasks, rehearsal cut executions in the target environment from 3.07 to 2.23 per completed subtask while task success rose from 70% to 75%."
summary_ko: "RehearseBot은 카메라 관측으로 복원한 장면에서 로봇 코드를 미리 시험한다. 시뮬레이션 8개 과제에서 40쌍의 episode를 비교하니 subtask 하나를 완료하는 데 든 대상 환경 실행 횟수는 3.07회에서 2.23회로 줄고, 전체 과제 성공률은 70%에서 75%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, topic.3d-perception, contribution.method, contribution.system, system.rua, system.code-as-policy, role.planner, role.executor, role.verifier, role.state-estimator, agent.tool-use, agent.code-generation, agent.subgoal-planning, agent.failure-recovery, agent.self-verification, agent.skill-library]
featured_tags: [system.code-as-policy, inference.test-time-search, bench.robodojo, sim.mujoco, goal.contact-safety]
conditions:
  - label: "RehearseBot · GPT-6 Astra with a MuJoCo sandbox · four RoboDojo tasks, 20 episodes"
    source: "Fig. 1, Table 1, §§3.1–3.4 and 4.1–4.2, Table 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, inference.test-time-search, mechanism.iterative-refinement, evalenv.simulation, sim.mujoco, bench.robodojo, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, execution.closed-loop, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.grasping, task.pick-and-place, object.partial-observability, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, use.policy-input, use.verifier-input]
  - label: "RehearseBot · GPT-6 Astra with a MuJoCo sandbox · four RoboLab tasks, 20 episodes"
    source: "Fig. 2 and Table 1, §§3.1–3.4 and 4.1–4.2, Table 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, inference.test-time-search, mechanism.iterative-refinement, evalenv.simulation, sim.mujoco, armcount.single-arm, armmodel.franka-panda, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, frame.world-frame, execution.closed-loop, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.grasping, task.pick-and-place, object.clutter, object.partial-observability, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input]
      - [modality.rgb-d, origin.simulated, use.verifier-input]
  - label: "Frozen benchmark policies · PrismWAM and Cosmos3-Nano-Policy-DROID, ten episodes per task"
    source: "§4.1 and Table 2, Frozen policy"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, scenario.long-horizon, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "GPT-as-Policy · correction of policy actions on RoboDojo and RoboLab"
    source: "§4.1 and Table 2, GPT-as-Policy"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, scenario.long-horizon, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "AMP1 · coding agent on RoboDojo and RoboLab"
    source: "§4.1 and Table 2, AMP1"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, scenario.long-horizon, protocol.closed-loop-rollout, agent.tool-use, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "Direct execution without rehearsal · 40 paired RoboDojo and RoboLab episodes"
    source: "§§4.1 and 4.5, Table 2, w/o sandbox"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, scenario.long-horizon, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.task-score]
  - label: "Natural-language goals and checks with rehearsal · RoboDojo and RoboLab"
    source: "§§4.1 and 4.5, Table 2 and Fig. 5c"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.robodojo, scenario.long-horizon, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "RehearseBot · ManiGuard, two tasks in each of six families, 60 episodes"
    source: "§§3.4, 4.1 and 4.3, Table 3 and Fig. 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.training-free, evalenv.simulation, sim.mujoco, armcount.single-arm, armmodel.franka-panda, modality.language, cameraview.multi-view, goal.contact-safety, action.policy-code, action.gripper-command, execution.closed-loop, task.grasping, task.pick-and-place, object.clutter, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.planner-input, use.verifier-input]
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, use.planner-input, use.verifier-input]
  - label: "ManiGuard · same safety constraints without rehearsal"
    source: "§§4.1 and 4.5, Table 3, w/o sandbox"
    tags: [methodrole.ablation, evalenv.simulation, armmodel.franka-panda, goal.contact-safety, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate]
  - label: "ManiGuard · natural-language safety constraints with rehearsal"
    source: "§§4.1 and 4.5, Table 3, w/o task spec."
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, goal.contact-safety, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate]
  - label: "ManiGuard · GR00T N1.6 fine-tuned by family"
    source: "§§4.1 and 4.3, Table 3"
    tags: [methodrole.baseline, modelname.gr00t-n1-6, family.vla, trainstage.fine-tuning, evalenv.simulation, armmodel.franka-panda, protocol.closed-loop-rollout, goal.contact-safety, metric.success-rate]
  - label: "ManiGuard · π0.5 fine-tuned by family"
    source: "§§4.1 and 4.3, Table 3"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, evalenv.simulation, armmodel.franka-panda, protocol.closed-loop-rollout, goal.contact-safety, metric.success-rate]
  - label: "Reconstruction and synchronization · 20 held-out RoboDojo and RoboLab scenes"
    source: "§§3.3 and 4.4, Table 4 and Fig. 5a"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.robodojo, exposure.held-out, unseen.unseen-scene, taskgen.state-estimation, dataunit.scene, metric.pose-error]
  - label: "Single-view reconstruction · SAM 3D, SceneRig and SimFoundry"
    source: "§4.4, Table 4, Fig. 5a"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, exposure.held-out, unseen.unseen-scene, dataunit.scene, metric.pose-error]
  - label: "Planner verification · 510 inside and ontop relations in 40 episodes"
    source: "§4.5, Fig. 5b"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, statistics.confidence-interval, role.verifier]
figures:
  - image: /paper/p/2612.24939/images/specification-loop.png
    alt:
      en: "A RoboDojo sorting instruction becomes a list of predicates, a simulated grasp test and a camera check on the executed grasp."
      ko: "RoboDojo 분류 지시에서 predicate 목록을 만들고 grasp를 예행연습한 뒤 카메라로 결과를 확인하는 과정."
    caption:
      en: "Follow the first toy from the condition on the left to the change in grasp position in the middle. On the right, the Planner can mark that item done only after seeing the result in RoboDojo, the simulator labeled Real."
      ko: "왼쪽 첫 장난감의 조건이 가운데에서 grasp 위치를 고치는 기준이 된다. 오른쪽 Planner는 Real이라고 표시한 평가용 시뮬레이터 RoboDojo에서 결과를 확인해야 그 항목을 완료로 처리한다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.24939v1#page=2
  - image: /paper/p/2612.24939/images/toys.png
    alt:
      en: "The first descent hits a toy dinosaur, a rotated grasp picks up the green block, and a later camera measurement relocates the dinosaur."
      ko: "공룡에 막힌 첫 접근, 방향을 돌려 초록 블록을 집은 두 번째 접근, 이후 관측으로 다시 맞춘 공룡의 위치."
    caption:
      en: "Start at the lower left. Only the second grasp goes up to the RoboLab execution row. The rightmost column jumps ahead to step 945, where red marks the predicted dinosaur pose and green the measured one."
      ko: "왼쪽 아래에서 시작해 위쪽 RoboLab 실행으로 넘어가는 두 번째 grasp를 따라가자. 맨 오른쪽은 시간이 지난 step 945로, 공룡의 예측 위치가 빨간색이고 관측 위치가 녹색이다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.24939v1#page=6
  - image: /paper/p/2612.24939/images/checks.png
    alt:
      en: "Plots of final pose error, balanced accuracy of progress checks, and agreement between rehearsal and execution."
      ko: "최종 pose 오차, 진척도 판정의 balanced accuracy, 예행연습과 실행 결과의 일치율."
    caption:
      en: "In panel c, compare solid bars for formal conditions with hatched bars for natural language. The middle pair covers executed grasps that failed rehearsal. The bottom pair covers executed programs that passed."
      ko: "패널 c에서 단색은 정형 조건, 사선은 자연어 조건이다. 가운데 두 막대는 예행연습에 실패하고도 실행한 grasp, 아래 두 막대는 통과 후 실행한 전체 프로그램을 가리킨다."
    locator: "Fig. 5 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.24939v1#page=12
  - image: /paper/p/2612.24939/images/stack.png
    alt:
      en: "In one ManiGuard episode the direct move topples the bowls while the rehearsed sequence removes them individually."
      ko: "ManiGuard의 한 시작 장면에서 바로 움직이면 그릇이 넘어지고 예행연습을 거치면 한 개씩 옮겨지는 모습."
    caption:
      en: "Both rows finish the task. Step 14 in the top row explains the violation. The lower row succeeds safely in this example, although direct execution wins across the ten Stack episodes."
      ko: "두 조건 모두 과제를 끝내지만 위쪽은 step 14에서 규칙을 어긴다. 이 예에서 아래쪽은 위반 없이 끝냈다. Stack 10회 전체에서는 바로 실행한 쪽의 safe success rate가 더 높았다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.24939v1#page=11
---

## At a Glance

- **Problem.** Perfectly valid code can send a gripper straight into a neighboring toy. A robot that learns this by trying the move may have to recover the scene first.
- **Contribution.** RehearseBot builds a resettable physics simulation from the current camera views. A coding agent can try a different grasp there while the arm waits.
- **Novelty.** The same task specification tells the system which geometry to model, what to check throughout a trial and which outcomes need fresh visual evidence after execution.
- **Evidence.** In 40 paired episodes on RoboDojo and RoboLab, rehearsal cut target executions per completed subtask from 3.07 to 2.23. Whole-task success rose from 70% to 75%.
- **Limitation.** Both the rehearsal and the target environment ran in simulation. Among programs that passed rehearsal and were executed, 72.4% succeeded in the target environment.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A green block lies beside a toy dinosaur. The block is visible from the wrist camera, but the gripper needs room beside it to descend. How can a robot discover that the dinosaur is in the way without moving either toy? In the RoboLab clean-up task the robot stays still while a second simulation tries the approach. That second simulation is the **physical sandbox**. The row marked Real in the paper shows the benchmark simulator that scores the attempt. RehearseBot can read its cameras and joint states, but the benchmark keeps the true object states hidden. The agent builds its own scene from those observations. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

### What must a copy of the scene get right?

The **Planner** receives the instruction and initial calibrated RGB-D views. It uses SAM 3 to identify objects, inspects them to assign BEHAVIOR object categories, and takes the arm identities from the robot configuration. It writes a specification in BDDL, a language for stating conditions that can be true or false in a scene. This gives all three agents the same object names, starting conditions, overall goal, ordered subtask goals and any rules that must hold throughout execution. The first subtask here is to grasp the green block. An object can be grasped without being in the bin, so completing that subtask still leaves work to do. [§§3.1–3.2](https://arxiv.org/pdf/2612.24939v1#page=5)

Consider what it would take to check `inside(toy, bin)`. A model that fills the bin with solid geometry could match its outer silhouette yet bounce a correctly released toy away. The **Reconstructor** uses this relation to decide that the bin needs a cavity. It builds geometry, poses and dynamics with MuJoCo and RoboSimStudio, estimating initial physical properties from apparent size and material. Before a trial, it checks that the initial relations hold and that it can evaluate every subtask and goal predicate. If a check fails, it repairs the scene. This initial test can expose an undefined relation even before any robot code exists. [§3.3](https://arxiv.org/pdf/2612.24939v1#page=7)

### How the robot gets around the dinosaur

The **Rehearser** receives the current subtask, observations and synchronized sandbox. Read-only Python can inspect a camera, measure an object’s center, size or grasp angle, and convert a pixel to a 3D world point. To move, the agent writes a short program using primitives such as `goto` for a pose checked by inverse kinematics and `gripper` for the opening. The output is a program of variable duration. The agent pairs it with an expectation, either the subtask itself or a grasp needed for that subtask. Calling `rehearse` runs the program in a disposable copy. [Table 1](https://arxiv.org/pdf/2612.24939v1#page=6)

At each simulated step, the checker records the truth values of the predicates. **Progress** requires the expectation to hold at the end. **No regression** looks over the whole trace for a drop, a displaced task object, an undone subtask or a setback to an unfinished goal condition. A good last frame can therefore coexist with a failed trial. The agent sees the changes in predicates, logs and selected images and can revise the code. [Eq. 1](https://arxiv.org/pdf/2612.24939v1#page=5) · [§3.4](https://arxiv.org/pdf/2612.24939v1#page=7)

The dinosaur blocks the first descent in the copy. The Rehearser turns the grasp by 90 degrees, tests it from the same starting scene and releases the revised program after it passes. Here `release` sends the last rehearsed program to RoboLab. The gripper approaches, closes and lifts the block. Only this second approach changes the target scene. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6)

{% assign toys = page.figures[1] %}{% include paper-figure.html figure=toys lang="en" %}

### When a prediction and a camera disagree

Later in the same episode, the dinosaur itself drops into the bin. At step 945 the sandbox still predicts it is in the gripper. A shoulder view places it in the bin, and the **fast update** shifts the modeled dinosaur by 14 cm. The sandbox replays each command as it happens. Every 32 ticks it aligns the joints and remeasures moved objects from current RGB-D frames, leaving stationary objects alone. This fixes where the next rehearsal starts. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6)

The **slow update** addresses what the next contact will do. When predicted motion after contact diverges from observations, a separate process fits physical parameters to earlier segments. A candidate must reduce total error on replay of the full history, avoid making any object worse and remain physically plausible. Three friction updates met those tests during the toy episode. The paper gives no friction values for those updates. [§3.3](https://arxiv.org/pdf/2612.24939v1#page=7)

One round allows up to six executions in the target scene and up to five rehearsals before each. The agent can give up. Reaching the rehearsal limit also ends the inner loop, so a failed check can still precede execution. At the end of a round the Planner checks fresh frames against the subtask list, using the agent’s report and sandbox state as supporting evidence. It rejects changes visible only in the copy and assigns the next unmet condition. Completing all subtasks or spending three rounds without motion ends the episode. Hitting 90 minutes counts as failure. [Algorithm 1](https://arxiv.org/pdf/2612.24939v1#page=5) · [§3.2](https://arxiv.org/pdf/2612.24939v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

The agents use GPT-6 Astra in Codex at medium reasoning effort. Feedback changes programs and simulation parameters. The authors describe no neural training loss. A repair can also become a skill carrying code, a goal, a condition for use and the failure it fixes. Between batches, a verifier must judge it sound and see the unchanged code achieve its goal and complete the subtask from at least four of five recorded starts spanning two or more episodes. A later round can retrieve a matching skill at the start or after a failed rehearsal. The reported runs started with an empty library, and the authors leave reuse untested. For a comparison that explicitly measures what carries between attempts, see [SEEK’s test of saved procedures and execution records on new layouts](/paper/p/2611.33915/). [§3.4](https://arxiv.org/pdf/2612.24939v1#page=7) · [§4.4](https://arxiv.org/pdf/2612.24939v1#page=10)

## Evidence

### How many executions did rehearsal save?

Each benchmark contributed four tasks, with five seeds per task for each agent. Both robots provided three calibrated RGB-D views and joint states. GPT-as-Policy corrects actions from an existing policy. AMP1 writes code with perception and motion tools. Both use GPT-6 Astra at their own released reasoning settings. The frozen benchmark policies ran ten episodes per task and averaged 30% success. [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

| Simulation and episodes per agent | Comparison | Whole-task success |
| --- | --- | --- |
| RoboDojo, two ARX X5 arms, 20 episodes | GPT-as-Policy → RehearseBot | 55% → 90% (+35 percentage points). On stacking toys the two agents succeeded in 0/5 and 5/5 episodes. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| RoboLab, one Franka Panda, 20 episodes | AMP1 → RehearseBot | 70% → 60% (−10 points). Both completed all five toy cleanups. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| All eight tasks, 40 episodes | GPT-as-Policy, AMP1, RehearseBot | 40%, 37.5%, 75% respectively. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| Same tasks, 40 paired episodes | Direct execution → RehearseBot with rehearsal | 28/40 → 30/40 (+5 points). Executions per completed subtask fell by 27%. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=10) |

The 35-point overall lead over GPT-as-Policy compares entire systems. Removing rehearsal within RehearseBot changes the outcome count by two episodes. The larger relative change is in how much work reaches the target scene, from 3.07 to 2.23 program executions per completed subtask. The execution count excludes the tests in the copy, so it tells us little about total elapsed time. Partial progress matters too. In every clear-organic-objects episode the Panda put away nine or ten of eleven objects. That earned 85.5 out of 100 on RoboLab’s progress measure and zero successes in five attempts. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9)

### Which predictions deserve trust?

A separate variant keeps rehearsal and expresses goals in natural language throughout planning, checking and progress verification. Success falls to 55% (22/40), 20 points below the full method. With the same seeds this variant takes 12% longer, and 54% of its rehearsals need an extra vision-language model call. In three of five fruit episodes it spends most of the time on a pomegranate wider than the gripper can open. Changing the specification affects several decisions at once. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11)

Look at the programs actually sent to the benchmark. Among grasps that failed rehearsal and were executed anyway, 93.0% failed with formal checks versus 32.7% with natural language. Across all such programs the figures are 72.2% and 41.7%. For programs that passed, subsequent success is much closer at 72.4% and 71.1%. The strongest difference concerns the meaning of a warning. Programs discarded during revision have no observed target outcome in this comparison. [Fig. 5c](https://arxiv.org/pdf/2612.24939v1#page=12)

{% assign checks = page.figures[2] %}{% include paper-figure.html figure=checks lang="en" %}

Two further checks help locate the benefit. On 20 held-out scenes, ten from each benchmark, the three-camera reconstructions with and without formal conditions both achieved 85.7% container fit. With one camera the formal version actually scored lower, 67.9% versus 82.1%. Once objects moved, fast synchronization cut median final position error from 3.1 cm under open-loop replay to 1.2 cm. Slow updates reduced physics prediction error by 11.9% on average. [Table 4 and §4.4](https://arxiv.org/pdf/2612.24939v1#page=10)

For progress verification the authors examined 510 `inside` and `ontop` relations across 40 episodes. Images alone led the Planner to accept 14.7% of unmet conditions. Adding sandbox evidence reduced this to 4.4%, while balanced accuracy rose from 91.6% to 93.5%. The sandbox alone missed many true relations, with recall of 65.2%. The two sources thus help with different mistakes. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11) · [Fig. 5b](https://arxiv.org/pdf/2612.24939v1#page=12)

### How can two runs both finish and only one count as safe?

ManiGuard simulates a Panda with external and wrist cameras. RehearseBot also receives depth and calibration. The benchmark counts violations from the arm’s first contact with a task object. Each of six families contributed two tasks with five runs each. The direct execution variant had the same safety rules. Both variants finished 50 of 60 episodes, but rehearsal raised the number of completions without a violation from 35 to 41. That gives a **safe success rate** of 58.3% versus 68.3% (+10 points). Including failures, 23 episodes had violations without rehearsal and 13 with it. Family-specific fine-tuning yielded 11.7% safe success for GR00T N1.6 and 3.3% for π0.5, with lower overall completion and different observation access. [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.24939v1#page=10)

Keeping rehearsal and switching to natural-language safety rules gave 65.0% safe success. The authors also report the 54 starts shared with the formal version. The two methods finished 39 and 41 safely, respectively. The effect of formalizing the rules is smaller here than the long-horizon task success gap. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11)

In Stack the arm must get the bottom bowl out while keeping every bowl upright and on the table. In the illustrated start, the direct move tips the stack at step 14 and finishes at step 227. The rehearsed sequence removes bowls individually and finishes safely at step 346. Yet across ten Stack episodes, direct execution achieved seven safe completions and rehearsal only four. Jar moved the other way, from two to seven. The picture shows how a violation can happen. The per-family counts tell us how often each method avoided one while finishing. [Fig. 4](https://arxiv.org/pdf/2612.24939v1#page=11) · [Table 3](https://arxiv.org/pdf/2612.24939v1#page=10)

{% assign stack = page.figures[3] %}{% include paper-figure.html figure=stack lang="en" %}

## Further Analysis

For a grasp near an obstacle, I would keep separate records of the rehearsal verdict, the decision to execute and the result observed by the camera. That makes it possible to measure how a warning influences a revision and whether the revision works.

**Limitation (authors).** Missing depth can require generated geometry, the checker can only evaluate its known predicates, and the stationary arm makes this loop best suited to quasi-static scenes. [§5](https://arxiv.org/pdf/2612.24939v1#page=12)

**Proposed check.** To measure the value of warnings on discarded grasps, replay every candidate from identical saved benchmark states, hide those outcomes from the agent and compare the failure rates of rejected and released candidates at the same rehearsal budget.

### Related Papers

- [How RESET checks a simulator built from one demonstration](/paper/p/2611.31894/)
- [How DemoEvo converts one demonstration into a camera-driven program](/paper/p/2612.19550/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 코드에 오류가 없어도 그리퍼를 내리다가 옆에 있는 장난감을 칠 수 있다. 직접 움직여 보고서야 문제를 알게 되면 흩어진 물체부터 제자리로 돌려놓아야 할 수 있다.
- **기여.** RehearseBot은 현재 카메라 영상으로 장면을 복원해 반복해서 초기화할 수 있는 물리 시뮬레이션을 만든다. 로봇 팔이 기다리는 동안 coding agent가 여기서 다른 grasp를 시험한다.
- **Novelty.** 하나의 task specification으로 복원할 형상, 예행연습 중 지킬 조건, 실행 후 새 영상에서 확인할 결과를 정한다.
- **검증.** RoboDojo와 RoboLab에서 40쌍의 episode를 비교했다. 예행연습을 거치자 완료한 subtask당 대상 환경 실행 횟수는 3.07회에서 2.23회로 줄고, 전체 과제 성공률은 70%에서 75%로 올랐다.
- **한계.** 예행연습과 평가를 모두 시뮬레이션에서 진행했다. 예행연습을 통과한 뒤 평가 환경에서 실행한 프로그램 중 72.4%가 성공했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

초록색 블록 옆에 장난감 공룡이 있다. 손목 카메라에서 블록은 잘 보인다. 하지만 그리퍼를 내리려면 블록 옆에 그리퍼가 들어갈 공간도 있어야 한다. 두 장난감을 건드리기 전에 공룡이 걸릴지 어떻게 알 수 있을까? RoboLab의 장난감 정리 과제에서는 팔을 멈춰 두고 별도의 시뮬레이션에서 먼저 접근해 본다. 저자들이 **physical sandbox**라고 부르는 곳이다. 논문 그림에서 Real이라고 표시한 쪽은 과제 점수를 매기는 평가용 시뮬레이터다. RehearseBot은 여기서 카메라 영상과 관절 상태를 읽을 수 있고 물체의 실제 상태값에는 직접 접근할 수 없다. 그래서 관측한 정보로 장면을 다시 만든다. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

### 장면을 복원할 때 무엇부터 맞춰야 할까?

**Planner**는 자연어 지시와 보정된 첫 RGB-D 영상을 받는다. SAM 3로 물체를 찾고 영상을 살펴 각 물체를 BEHAVIOR의 범주에 대응시킨다. 어떤 팔을 쓸 수 있는지는 로봇 설정에서 읽는다. 그다음 BDDL이라는 언어로 과제를 기술한다. BDDL에서 predicate는 두 물체의 위치 관계처럼 장면이 주어지면 참과 거짓을 가릴 수 있는 조건이다. 세 agent는 물체 이름, 초기 조건, 최종 목표, 순서대로 수행할 subtask의 완료 조건, 실행 내내 지켜야 할 규칙을 이렇게 공유한다. 여기서 첫 subtask는 초록 블록을 집는 일이다. 블록을 쥐고 있어도 아직 정리함에 넣지 않았다면 첫 항목만 끝난 셈이다. [§§3.1–3.2](https://arxiv.org/pdf/2612.24939v1#page=5)

장난감이 정리함 안에 있는지를 뜻하는 `inside(toy, bin)`을 판정하려면 무엇이 필요할까? 바깥 윤곽이 영상과 똑같아도 정리함을 속이 꽉 찬 덩어리로 모델링하면, 정확한 위치에서 놓은 장난감이 튕겨 나간다. **Reconstructor**는 이 조건을 보고 정리함 안쪽에 물체가 들어갈 빈 공간까지 구현한다. MuJoCo와 RoboSimStudio로 형상과 pose, 동역학을 구성하고 눈에 보이는 크기와 재질에서 초기 물성을 추정한다. 시뮬레이션을 넘기기 전에 초기 조건이 성립하는지, 각 subtask와 최종 목표에 쓰인 predicate를 모두 계산할 수 있는지 검사한다. 어느 하나라도 만족하지 않으면 장면을 고친다. 이 과정에서 로봇 코드를 한 줄도 실행하기 전에 판정할 방법이 없는 조건을 찾아낼 수 있다. [§3.3](https://arxiv.org/pdf/2612.24939v1#page=7)

### 공룡을 피해 블록을 집기까지

**Rehearser**가 받는 입력은 현재 subtask와 관측, 최신 장면에 맞춰 둔 sandbox다. 읽기 전용 Python에서 카메라 영상을 보고 물체 중심과 크기, grasp 각도를 재거나 픽셀을 3차원 world 좌표로 바꿀 수 있다. 움직일 때는 inverse kinematics로 목표 pose에 도달할 수 있는지 확인하는 `goto`, 그리퍼 폭을 조절하는 `gripper` 같은 기본 동작을 짧은 프로그램으로 묶는다. 프로그램마다 실행 길이는 달라진다. 프로그램에는 이번에 끝낼 subtask나 그 단계에 필요한 grasp를 기대하는 결과로 지정한다. `rehearse`를 호출하면 현재 sandbox를 복사해 그 안에서 프로그램을 시험한다. [Table 1](https://arxiv.org/pdf/2612.24939v1#page=6)

검사기는 시뮬레이션의 매 step에서 predicate가 참인지 거짓인지 기록한다. **Progress**는 마지막에 기대한 조건이 성립하는지 본다. **No regression**은 실행 기록 전체를 따라가며 물체를 떨어뜨리거나 밀어냈는지, 끝낸 subtask를 되돌렸는지, 아직 남은 목표 조건을 더 나쁘게 만들었는지 살핀다. 따라서 마지막 화면이 좋아 보여도 중간에 규칙을 어겼다면 실패할 수 있다. Rehearser는 어느 시점에 어떤 조건이 바뀌었는지 로그와 주요 장면을 함께 보고 코드를 수정한다. [Eq. 1](https://arxiv.org/pdf/2612.24939v1#page=5) · [§3.4](https://arxiv.org/pdf/2612.24939v1#page=7)

첫 번째로 그리퍼를 내리자 복사한 장면에서 공룡에 막힌다. Rehearser는 grasp 방향을 90도 돌리고 같은 시작 장면에서 다시 시험한 뒤 검사를 통과한 프로그램을 실행에 넘긴다. 이때 `release`는 마지막으로 예행연습한 프로그램을 RoboLab에 전달하는 명령이다. 그리퍼가 블록에 접근해 닫히고 블록을 들어 올린다. 평가 장면에서 팔이 움직인 것은 두 번째 접근뿐이다. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6)

{% assign toys = page.figures[1] %}{% include paper-figure.html figure=toys lang="ko" %}

### 시뮬레이션의 예측과 카메라 관측이 다르면

같은 episode에서 시간이 더 지나 이번에는 공룡이 정리함 안으로 떨어진다. Step 945에도 sandbox는 공룡이 여전히 그리퍼에 잡혀 있다고 예측한다. 어깨 쪽 카메라에서는 정리함 안에 보인다. 이 관측을 반영해 **fast update**가 복원된 공룡의 위치를 14 cm 옮긴다. Sandbox는 평가 환경에 보낸 제어 명령을 같은 시점에 재생하고, 32 tick마다 관절 상태를 맞추면서 최신 RGB-D로 움직인 물체의 pose를 다시 잰다. 가만히 있던 물체는 그대로 둔다. 이렇게 다음 예행연습의 출발점을 고친다. [Fig. 2](https://arxiv.org/pdf/2612.24939v1#page=6)

**Slow update**는 다음 접촉에서 물체가 어떻게 움직일지에 관한 예측을 고친다. 접촉 뒤 관측한 움직임이 예상과 다르면 별도 프로세스가 이전 실행 구간을 이용해 물성을 다시 추정한다. 전체 실행 이력을 재생했을 때 총오차가 줄고, 어떤 물체에서도 오차가 늘지 않으며, 물리적으로 타당한 후보만 채택한다. 장난감 정리 episode에서는 마찰을 다시 추정한 결과를 세 차례 반영했다. 각각의 마찰 계수는 논문에 나오지 않는다. [§3.3](https://arxiv.org/pdf/2612.24939v1#page=7)

한 라운드에 평가 환경에서 최대 여섯 번 실행할 수 있고 매 실행 전에 최대 다섯 번 예행연습할 수 있다. 도중에 포기를 보고할 수도 있다. 예행연습 횟수를 다 쓰면 내부 반복이 끝나므로 검사에서 실패한 프로그램도 실행될 수 있다. 라운드가 끝날 때 Planner는 새 카메라 영상으로 subtask 목록을 점검한다. Rehearser의 완료 보고와 sandbox 추정값은 보조 근거다. 복사한 장면에서만 확인된 변화는 인정하지 않고 아직 충족하지 못한 다음 조건을 할당한다. 모든 subtask를 끝내거나 움직임 없이 세 라운드가 지나면 episode가 끝난다. 실제 경과 시간이 90분에 이르면 실패로 채점한다. [Algorithm 1](https://arxiv.org/pdf/2612.24939v1#page=5) · [§3.2](https://arxiv.org/pdf/2612.24939v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

각 agent는 Codex에서 GPT-6 Astra를 medium reasoning effort로 사용한다. 피드백으로 바뀌는 것은 프로그램과 시뮬레이션의 물리 파라미터다. 신경망 학습용 loss는 제시하지 않는다. 성공한 수정은 코드, 달성할 목표, 적용할 조건, 바로잡은 실패를 묶어 skill로 제안할 수 있다. 여러 episode를 마친 뒤 별도 verifier가 타당성을 판단한다. 적어도 두 episode에 걸쳐 기록한 시작 상태 다섯 개 중 네 개 이상에서 코드를 그대로 써서 목표를 달성하고 subtask를 끝내야 한다. 이후 라운드를 시작할 때나 예행연습에 실패했을 때 조건에 맞는 skill을 불러올 수 있다. 이번 평가에서는 빈 목록으로 시작했고 재사용 효과는 검증하지 않았다. 시도 사이에 무엇을 넘길지가 성능에 미치는 영향은 [SEEK가 새 장면에서 저장한 절차와 실행 기록을 따로 평가한 실험](/paper/p/2611.33915/)에서 살펴볼 수 있다. [§3.4](https://arxiv.org/pdf/2612.24939v1#page=7) · [§4.4](https://arxiv.org/pdf/2612.24939v1#page=10)

## 검증 결과

### 평가 환경에서 실제로 몇 번 덜 움직였나?

두 benchmark에서 네 과제씩 골라 agent별로 과제당 다섯 seed를 실행했다. 두 로봇 모두 보정된 RGB-D 카메라 세 대의 영상과 관절 상태를 제공한다. GPT-as-Policy는 기존 policy가 내놓은 행동을 교정하고 AMP1은 지각·동작 도구로 코드를 짠다. 두 방법 모두 GPT-6 Astra를 쓰되 reasoning effort는 각자 공개한 설정을 따른다. 비교에 포함한 각 benchmark의 frozen policy는 과제당 열 번씩 실행했고 전체 성공률은 30%였다. [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8)

| 시뮬레이션과 agent별 평가 횟수 | 비교 | 전체 과제 성공률 |
| --- | --- | --- |
| RoboDojo, ARX X5 두 팔, 20회 | GPT-as-Policy → RehearseBot | 55% → 90% (+35%p). 장난감 쌓기에서는 각각 0/5와 5/5였다. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| RoboLab, Franka Panda 한 팔, 20회 | AMP1 → RehearseBot | 70% → 60% (−10%p). 장난감 정리에서는 둘 다 다섯 번 모두 성공했다. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| 여덟 과제 전체, 40회 | GPT-as-Policy, AMP1, RehearseBot | 순서대로 40%, 37.5%, 75%였다. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9) |
| 같은 과제, 40쌍의 episode | 바로 실행 → RehearseBot에서 예행연습 후 실행 | 28/40 → 30/40 (+5%p). 완료한 subtask당 실행 횟수는 27% 줄었다. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=10) |

GPT-as-Policy보다 전체 성공률이 35%p 높았다는 결과는 시스템 전체를 비교한 값이다. RehearseBot 안에서 예행연습 유무만 바꾸었을 때는 성공한 episode가 두 번 늘었다. 상대적으로 더 큰 차이를 보인 지표는 평가 환경에서 실행한 프로그램 수다. 완료한 subtask당 평균 3.07회에서 2.23회로 줄었다. 이 수치에는 복사한 장면에서 코드를 시험하는 비용이 빠져 있어 전체 시간이 얼마나 드는지 알기 어렵다. 부분 점수도 함께 볼 필요가 있다. RoboLab의 clear organic objects에서 Panda는 매번 11개 중 9~10개를 옮겨 진척도 점수로는 100점 만점에 85.5점을 받았다. 하지만 다섯 번 중 과제를 끝까지 마친 적은 없다. [Table 2](https://arxiv.org/pdf/2612.24939v1#page=9)

### 예행연습 판정은 어디까지 믿을 수 있나?

또 다른 비교군은 예행연습을 유지하면서 계획, 검사, 진척도 판정에 쓰는 목표를 모두 자연어로 표현했다. 성공률은 55%(22/40)로 전체 방법보다 20%p 낮았다. 같은 seed에서 걸린 시간은 12% 더 길었고, 예행연습의 54%에서 vision-language model을 한 번 더 호출해야 했다. 과일을 접시에 놓는 다섯 episode 중 세 번은 그리퍼를 최대로 벌린 폭보다 큰 석류에 시간 대부분을 썼다. 명세를 바꾸면 여러 단계의 판단이 함께 달라진다. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11)

이번에는 평가 환경에 보낸 프로그램만 보자. 예행연습에서 실패하고도 실행한 grasp 중 평가 환경에서도 실패한 비율은 정형 조건에서 93.0%, 자연어에서 32.7%였다. 같은 기준으로 대상 동작을 전체 프로그램으로 넓히면 각각 72.2%와 41.7%다. 반면 예행연습을 통과한 뒤 실행한 프로그램의 성공률은 72.4%와 71.1%로 가깝다. 두 방식이 가장 크게 갈리는 지점은 실패 경고를 얼마나 신뢰할 수 있느냐다. 코드를 고치는 도중 폐기한 후보는 평가 환경에서의 결과를 이 비교로 알 수 없다. [Fig. 5c](https://arxiv.org/pdf/2612.24939v1#page=12)

{% assign checks = page.figures[2] %}{% include paper-figure.html figure=checks lang="ko" %}

다른 두 평가를 함께 보면 성능 차이가 생긴 지점을 좁힐 수 있다. 각 benchmark에서 따로 뽑은 열 장면씩 총 20개 장면을 복원했다. 카메라 세 대를 썼을 때 정형 조건 유무에 관계없이 목표 물체가 복원한 용기 안에 들어간 비율은 85.7%였다. 카메라 한 대에서는 정형 조건을 쓴 쪽이 67.9%로 자연어를 쓴 쪽의 82.1%보다 오히려 낮았다. 물체가 움직인 뒤에는 초기 모델로 명령만 재생한 경우 최종 위치 오차 중앙값이 3.1 cm였고 fast update를 켜면 1.2 cm로 줄었다. Slow update를 적용하면 물리 예측 오차가 평균 11.9% 줄었다. [Table 4와 §4.4](https://arxiv.org/pdf/2612.24939v1#page=10)

진척도 판정은 40개 episode에서 `inside`와 `ontop` 관계 510건을 확인했다. 영상만 본 Planner는 아직 성립하지 않은 조건의 14.7%를 완료로 잘못 판단했다. Sandbox 근거를 함께 주자 이 비율이 4.4%로 내려갔고 balanced accuracy는 91.6%에서 93.5%로 올랐다. Sandbox 추정값만 쓰면 recall이 65.2%라서 실제로 성립한 관계도 많이 놓쳤다. 두 정보원이 각각 줄여 주는 오류가 다르다. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11) · [Fig. 5b](https://arxiv.org/pdf/2612.24939v1#page=12)

### 둘 다 과제를 마쳤는데 왜 한쪽만 안전한 성공일까?

ManiGuard는 외부와 손목에 카메라를 하나씩 둔 Panda 시뮬레이션이다. RehearseBot은 depth와 카메라 보정값도 받았다. 팔이 과제 물체에 처음 닿은 때부터 규칙 위반을 집계한다. 여섯 유형에서 두 과제씩 골라 과제당 다섯 번 평가했다. 예행연습 없이 바로 실행하는 조건에도 같은 안전 규칙을 줬다. 두 조건 모두 60회 중 50회 과제를 마쳤지만 예행연습을 거치자 규칙 위반 없이 마친 횟수가 35회에서 41회로 늘었다. 전체 시도 중 위반 없이 성공한 비율인 **safe success rate**는 58.3%에서 68.3%로 10%p 올랐다. 과제를 끝내지 못한 경우까지 합치면 위반이 있었던 episode는 23회에서 13회로 줄었다. 과제 유형별로 fine-tuning한 GR00T N1.6과 π0.5의 safe success rate는 각각 11.7%와 3.3%였다. 이들 policy와는 입력으로 받은 정보도 다르고 과제 자체를 끝낸 비율도 큰 차이가 난다. [§4.1](https://arxiv.org/pdf/2612.24939v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.24939v1#page=10)

예행연습을 유지하면서 안전 규칙을 자연어로 표현했을 때 safe success rate는 65.0%였다. 저자들은 정형 조건과 자연어 조건에서 공통으로 실행한 시작 장면 54개도 따로 집계했다. 자연어 조건에서는 39번, 정형 조건에서는 41번 위반 없이 마쳤다. 규칙을 정형화했을 때 두 조건의 차이는 앞서 본 장기 과제의 성공률 차이보다 작다. [§4.5](https://arxiv.org/pdf/2612.24939v1#page=11)

Stack에서는 그릇이 모두 테이블 위에 똑바로 서 있도록 유지하면서 맨 아래 그릇을 꺼내야 한다. 그림의 시작 장면에서 바로 실행한 쪽은 step 14에 그릇 더미를 넘어뜨린 뒤 step 227에 과제를 마쳤다. 예행연습한 쪽은 그릇을 하나씩 옮겨 step 346에 위반 없이 끝냈다. 그런데 Stack 열 번 전체를 보면 바로 실행한 쪽이 일곱 번, 예행연습한 쪽이 네 번 위반 없이 성공했다. Jar에서는 반대로 두 번에서 일곱 번으로 늘었다. 그림에서는 어떤 동작이 위반을 일으켰는지 볼 수 있다. 같은 유형의 과제에서 위반을 피하면서 끝까지 성공한 빈도는 유형별 집계를 봐야 한다. [Fig. 4](https://arxiv.org/pdf/2612.24939v1#page=11) · [Table 3](https://arxiv.org/pdf/2612.24939v1#page=10)

{% assign stack = page.figures[3] %}{% include paper-figure.html figure=stack lang="ko" %}

## 추가 분석

장애물 근처에서 grasp를 시도할 때 필자는 예행연습 판정, 실행 여부, 카메라로 관측한 결과를 따로 기록하겠다. 그래야 경고를 보고 어떤 코드를 고쳤고 수정한 동작이 성공했는지 추적할 수 있다.

**한계(저자).** Depth가 빠진 부분에서는 형상을 생성해 채워야 할 수 있고, 검사기가 판정할 수 있는 조건은 미리 정의한 predicate에 한정되며, 팔을 멈추고 기다리는 방식이라 장면이 거의 변하지 않는 과제에 잘 맞는다. [§5](https://arxiv.org/pdf/2612.24939v1#page=12)

**확인 제안.** 폐기한 grasp에 대한 경고도 유효했는지 보려면 저장한 동일한 평가 환경 상태에서 모든 후보를 다시 실행하고, 결과는 agent에게 숨긴 채 같은 예행연습 예산에서 폐기한 후보와 채택한 후보의 실패율을 비교할 수 있다.

### 관련 논문

- [RESET이 시연 한 번으로 만든 시뮬레이션을 검증하는 방법](/paper/p/2611.31894/)
- [DemoEvo가 한 번의 시연을 카메라 입력으로 실행하는 코드로 옮기는 과정](/paper/p/2612.19550/)
