---
layout: paper-brief
nav_exclude: true
section: paper
title: "Code as Policies via Geometry-Conditioned Branching and Evolution"
description: "LOGIC tests which end of a tool to grasp before refining robot code. In simulated Hockey, success rose from 28% with tuned CaP to 76%, then fell to 53% with pose noise."
paper_id: arxiv:2612.30258
permalink: /paper/p/2612.30258/
comment_id: paper-2612.30258
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Yuanlin Duan", "Wensen Mao", "He Zhu"]
affiliations: ["Rutgers University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30258v1
aliases: ["LOGIC", "Geometry-Conditioned Branching"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30258v1
  - label: Hockey policy code in Appendix I.6
    url: https://arxiv.org/pdf/2612.30258v1#page=35
summary: "LOGIC generates robot programs for competing interpretations of a tool’s geometry, tunes each in simulation and revises the most promising ones after failures. Across 18 RLBench tasks, mean success rose from 27% with numerically tuned Code as Policies to 65% before revision and 71% after it."
summary_ko: "LOGIC은 도구를 잡는 방향에 관한 가설마다 제어 코드를 만들고 시뮬레이션에서 수치를 조정한 뒤, 유망한 코드의 실패 사례를 보고 수정한다. RLBench 18개 과제의 평균 success rate는 수치를 최적화한 Code as Policies가 27%, LOGIC은 코드 수정 전 65%, 수정 후 71%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.optimization, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.controller, goal.success-improvement, goal.interpretability]
featured_tags: [system.code-as-policy, agent.code-generation, task.tool-use, bench.rlbench, modality.rgb-d]
conditions:
  - label: "LOGIC · synthesis, per-program Optuna TPE and revision from a failed rollout"
    source: "§§3–4, Fig. 2, Algorithm 1, Appendices F.4 and H–I"
    tags: [methodrole.proposed-method, system.code-as-policy, family.llm, lineage.llm, agent.code-generation, agent.subgoal-planning, role.planner, mechanism.iterative-refinement, modality.language, action.policy-code, trainstage.training-free, datasource.simulation-data, collectionmethod.policy-rollouts, annotation.success-label, metric.sample-count, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, use.critic-input]
  - label: "LOGIC · RLBench state input · 18 tasks including Hockey · 71% mean"
    source: "§§3.1, 5.1–5.2, Table 1, Appendices D.1, F.1 and I.6"
    tags: [methodrole.proposed-method, system.code-as-policy, evalenv.simulation, bench.rlbench, armmodel.franka-panda, armcount.single-arm, embodiment.fixed-base-arm, modality.proprioception, action.cartesian-pose, action.gripper-command, frame.world-frame, frame.object-frame, execution.closed-loop, task.grasping, task.tool-use, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-pose, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [annotation.object-pose, origin.simulated, origin.privileged, use.policy-input]
  - label: "RLBench state · CaP, AlphaEvolve, EOH and MLES with constant extraction and TPE"
    source: "§5.1, Tables 1 and 13, Appendix F.1"
    tags: [methodrole.baseline, family.llm, system.code-as-policy, agent.code-generation, evalenv.simulation, bench.rlbench, armmodel.franka-panda, action.cartesian-pose, action.gripper-command, probe.matched-baseline, exposure.held-out, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "LOGIC · robosuite state · Door, Lift and NutAssemblyRound"
    source: "Appendix F.3, Table 11, revision trace in F.6"
    tags: [methodrole.proposed-method, system.code-as-policy, evalenv.simulation, sim.mujoco, envframework.robosuite, action.cartesian-pose, action.gripper-command, control.operational-space-control, execution.closed-loop, task.grasping, task.assembly, taskname.nut-assembly, object.articulated-object, probe.error-analysis, exposure.held-out, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "robosuite state · CaP, AlphaEvolve, EOH and MLES"
    source: "Appendix F.3, Table 11"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, sim.mujoco, envframework.robosuite, control.operational-space-control, taskname.nut-assembly, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "LOGIC · CaP-X perception without the grasp network · 20 simulated tasks"
    source: "§5.3, Table 2, Fig. 5 and Appendix E.1–E.3"
    tags: [methodrole.proposed-method, system.code-as-policy, topic.3d-perception, evalenv.simulation, bench.rlbench, bench.libero, envframework.robosuite, frame.world-frame, frame.robot-base-frame, modality.proprioception, action.cartesian-pose, action.gripper-command, object.articulated-object, task.button-pressing, task.pick-and-place, exposure.held-out, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, modality.point-cloud, origin.simulated, use.policy-input]
  - label: "RGB-D · CaP with TPE and CaP-Agent0 with 10 rounds, 100 rounds or 10 rounds plus TPE"
    source: "Tables 2 and 8, Appendix E.3"
    tags: [methodrole.baseline, family.llm, system.code-as-policy, agent.code-generation, evalenv.simulation, bench.rlbench, bench.libero, envframework.robosuite, task.pick-and-place, action.policy-code, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate, metric.sample-count]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "OpenVLA and π0.5 · released LIBERO checkpoints across the 20-task perception suite"
    source: "Table 2, Appendix E.3, pp. 24–25"
    tags: [methodrole.baseline, family.vla, modelname.openvla, modelname.pi0-5, evalenv.simulation, bench.rlbench, bench.libero, envframework.robosuite, task.pick-and-place, exposure.held-out, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Six state and three RGB-D tasks · remove branching, parameter identification or evolution"
    source: "§5.4, Table 3 and Appendix D.3"
    tags: [methodrole.ablation, system.code-as-policy, evalenv.simulation, bench.rlbench, bench.libero, envframework.robosuite, probe.controlled-ablation, task.tool-use, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RLBench Hockey, OpenDrawer and BlockPyramid · observation noise and object dropout"
    source: "Appendix E.4, Table 9"
    tags: [methodrole.ablation, evalenv.simulation, bench.rlbench, probe.input-perturbation, robust.sensor-noise, task.tool-use, exposure.held-out, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "RLBench state · GPT-5.4 selects one interpretation before optimization"
    source: "Appendix F.2, Table 10"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.rlbench, probe.matched-baseline, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [cameraview.multi-view, origin.simulated, use.verifier-input]
figures:
  - image: /paper/p/2612.30258/images/logic-search.png
    alt:
      en: "Five stages from possible stick axes through candidate programs and parameter optimization to a revision based on a failed rollout."
      ko: "스틱의 축 후보에서 프로그램 생성과 parameter 최적화를 거쳐 실패한 rollout을 보고 수정하는 다섯 단계."
    caption:
      en: "Start at the lower left. Each axis gets a plan and its own parameters below the pool of programs. Follow the top arrow back from a failed execution to see where a new motion can enter the search."
      ko: "왼쪽 아래 축 후보에서 출발해 아래쪽의 계획과 parameter를 따라가면 프로그램 후보가 생긴다. 맨 위 실패 장면에서 왼쪽 화살표를 따라가면 새 동작을 추가할 수 있는 수정 단계가 나온다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.30258v1#page=4
  - image: /paper/p/2612.30258/images/stick-axes.png
    alt:
      en: "World and stick frames on the left and failed and successful gripper alignments on the right."
      ko: "왼쪽은 world frame과 스틱의 local frame, 오른쪽은 파지에 실패한 자세와 성공한 자세."
    caption:
      en: "Compare the blue +z arrows on the right. The gripper orientation changes with the assumed direction of the stick head, even with the same observed stick pose."
      ko: "오른쪽 위아래의 파란 +z 화살표를 비교해 보자. 관측한 스틱 pose가 같아도 헤드 방향을 어떻게 해석했느냐에 따라 gripper 자세가 달라진다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.30258v1#page=2
  - image: /paper/p/2612.30258/images/microwave.png
    alt:
      en: "A microwave mask and depth estimate feed hypotheses about handle side and door motion. Rollouts score each program."
      ko: "전자레인지 mask와 depth에서 중심을 구하고 손잡이 위치와 문 열림 방향을 조합해 rollout으로 채점하는 과정."
    caption:
      en: "Compare the handle side and the opening direction separately at lower left. A nonzero score on the right can preserve a branch that found the handle but guessed the wrong motion."
      ko: "왼쪽 아래 가설마다 손잡이가 있는 쪽과 문을 여는 방향을 나누어 보자. 손잡이를 잘 찾고도 여는 방향을 틀린 후보가 오른쪽에서 0보다 높은 점수를 받고 살아남을 수 있다."
    locator: "Fig. 5 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.30258v1#page=22
  - image: /paper/p/2612.30258/images/reset-time.png
    alt:
      en: "Success rates for five methods on Hockey, BlockPyramid and OpenDrawer against resets and elapsed time."
      ko: "Hockey, BlockPyramid, OpenDrawer에서 다섯 방법의 reset 횟수 및 경과 시간에 따른 success rate."
    caption:
      en: "Read down each column. The upper axis counts resets in thousands. The lower axis ends at ten hours, well before the reported average completion time for full LOGIC."
      ko: "같은 열에서 위아래를 비교하자. 위는 천 회 단위의 reset 횟수다. 아래는 10시간까지만 그려서 LOGIC 전체 탐색에 걸린 평균 시간보다 짧다."
    locator: "Fig. 4 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.30258v1#page=19
---

## At a Glance

- **Problem.** A simulator can give a robot the exact pose of a hockey stick and still leave it guessing which end to grasp.
- **Contribution.** LOGIC turns each plausible interpretation into robot control programs and tests them on randomized scenes. The selected Python program can act without calling a language model for each move.
- **Novelty.** The model plans under each geometric assumption to find distances worth tuning. A failed rollout can prompt a change of assumption, a new parameter or a different sequence of moves.
- **Evidence.** On 18 simulated RLBench tasks, LOGIC averaged 71% success against 27% for Code as Policies with the same program and rollout budgets. On nine ablation tasks, replacing geometric branches with repeated program sampling cut the mean from 82% to 46%.
- **Limitation.** The tests cover rigid objects in simulation. The RGB-D pipeline discards unreliable orientation estimates, leaving precision tool alignment unresolved.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Which way does the stick point?

A robot must pick up a stick and use its head to push a ball into a goal. Imagine moving the intended grasp 5 cm farther down the handle. If the program has the ends reversed, that correction brings the gripper 5 cm closer to the head. Before searching over distances, LOGIC gives each possible reading of the stick its own set of programs.

The simulator supplies the stick’s center of mass `p` as three world coordinates and its orientation `q` as a quaternion in `x, y, z, w` order. The rotation `R(q)` converts a local vector to the world frame. What the program still needs is a local unit vector `v` pointing toward the head. Suppose a branch chooses local +z. Then `u = R(q)v` points toward the head in world coordinates. A grasp on the handle side is `p − d_handle u` and the estimated head is `p + d_head u`. Changing +z to −z reverses both displacements. A distance error can spoil just one of them. [§2 and Fig. 1](https://arxiv.org/pdf/2612.30258v1#page=2)

{% assign stick = page.figures[1] %}{% include paper-figure.html figure=stick lang="en" %}

### How a hypothesis becomes a controller

The first prompt asks the language model to name the missing relation, such as the direction of the head, before assigning any axis. The next prompt asks for candidate assignments. For multiple unknowns, LOGIC takes their Cartesian product so each branch specifies a complete interpretation. A cabinet may require both a front direction for the approach and a sliding direction for the door. The model supplies the choices, so the search can miss a useful one. [§4.1](https://arxiv.org/pdf/2612.30258v1#page=5) · [Prompts I.1–I.2](https://arxiv.org/pdf/2612.30258v1#page=31)

Under the +z assumption the model plans how to approach, grasp, lift and strike. It considers how each motion could fail. Grasping at the center could leave too little usable shaft, so the plan calls for a displacement toward −z. This is **anticipatory planning**. It identifies a quantity to optimize before the code exists. The program generator then writes a Python `Policy` function and a `policy_info` dictionary with starting values and search ranges. A numerical optimizer can now vary the grasp offset without having to infer which literal in the program controls it. [§4.2](https://arxiv.org/pdf/2612.30258v1#page=5) · [Prompts I.3–I.4](https://arxiv.org/pdf/2612.30258v1#page=32)

The generated function can query the scene and call `env.step`. Each call sends eight numbers, comprising a world-frame target position, an orientation quaternion and a gripper command between −1 and +1. The Hockey listing uses +1 to open and −1 to close. The simulator’s controller handles the joint motion. A task-level routine such as `grasp(stick)` would make the very choice being tested, so the interface leaves that calculation to the program. The example generation prompt allows 50 calls and requires an immediate return whenever the environment signals `done`. [§3.1](https://arxiv.org/pdf/2612.30258v1#page=3) · [Appendix I.4](https://arxiv.org/pdf/2612.30258v1#page=33)

For RLBench, GPT-5-mini writes six programs per hypothesis. Optuna’s Tree-structured Parzen Estimator (TPE) searches the bounded parameters of each program separately. A trial runs one setting on 20 optimization episodes. The fraction that meet the task goal guides the next proposals, with a budget of 100 trials per program. LOGIC ranks the resulting combinations of geometry, code and parameters by success. It needs a simulator to provide those outcomes. There are no task demonstrations or policy weights to fit. [§4.4](https://arxiv.org/pdf/2612.30258v1#page=6) · [Table 15](https://arxiv.org/pdf/2612.30258v1#page=30)

The best five eligible programs enter refinement. For a candidate that still fails, the model receives the original generation prompt, current code, success rate and final image of a failed run. It can propose two revisions, which go through numerical search again. This cycle runs for five rounds. In Hockey, a collision during approach motivated two new variables for moving sideways and backing away along the handle. Neither move could be explored by tuning a program that exposed only vertical clearance. [§4.5](https://arxiv.org/pdf/2612.30258v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.30258v1#page=17) · [Table 12](https://arxiv.org/pdf/2612.30258v1#page=27)

### Following the published Hockey program through one push

The appendix gives a complete example. Its coordinates reveal a small difference from the introductory equation. The program estimates the handle end by going back one head offset from the center and then moves inward by the grasp offset. With the listed values, the nominal grasp lies about 12.2 cm from the center toward the handle, calculated as 18.7 minus 6.5 cm. The gripper points down with its x axis along the horizontal projection of the shaft. It descends with the sideways and backward adjustments, closes and lifts. [Listing 1, lines 111–186](https://arxiv.org/pdf/2612.30258v1#page=37) · [Parameter values](https://arxiv.org/pdf/2612.30258v1#page=41)

A small slip can leave the stick at a different angle inside the jaws. After lifting, the program reads the stick pose again and finds which gripper axis has the largest absolute dot product with the shaft direction. It keeps the sign of that alignment. It projects the ball-to-goal vector onto the table and turns the gripper in place. For an x or y match, the selected axis follows that horizontal push direction with the recorded sign. The z case falls back to aligning x with the push. [Lines 188–241](https://arxiv.org/pdf/2612.30258v1#page=38)

After the turn, the program reads the stick pose once more and projects the vector from the gripper to the estimated head onto the chosen gripper axis. That distance tells it how far to set the gripper back so the head starts one ball radius plus 1 cm behind the ball. The head position still depends on the assumed axis and tuned length. A fresh pose can compensate for some slip while leaving a wrong head estimate intact. [Lines 243–284](https://arxiv.org/pdf/2612.30258v1#page=39)

The program fixes the push direction before the first push step. After each nonterminal step, the program reads the ball and goal positions and stops pushing when their horizontal separation falls below 6 cm. It also stops after at most 15 push steps. If the environment is still running, the robot retracts and opens the gripper. Crossing the 6 cm threshold only ends the push loop. The environment determines task success. [Lines 286–316](https://arxiv.org/pdf/2612.30258v1#page=40) · [Goal criterion, Eq. 1](https://arxiv.org/pdf/2612.30258v1#page=4)

The optimized values deserve a second look. The listing gives `ball_radius` a negative value. The function clamps it to at least 0.005 m, making the effective radius 5 mm in this example. It also clamps a negative back offset to zero. TPE rewards task success, so these values can function as useful control settings even when their names suggest physical measurements. [Input bounds](https://arxiv.org/pdf/2612.30258v1#page=37) · [Listing 1, lines 322–336](https://arxiv.org/pdf/2612.30258v1#page=41)

### Why a microwave can open under the wrong assumption

With RGB-D input, a SAM3 mask selects depth pixels. Camera calibration maps them to a point cloud in the robot base frame. Open3D fits an oriented bounding box. Its center approximates the object location, but the visible surfaces can bias that center and a change of view can flip the fitted axes. LOGIC discards the orientation. It now proposes handle locations along world +y or −y and pairs each with possible opening motions. Here +y points to the robot’s left. [Appendix E.1](https://arxiv.org/pdf/2612.30258v1#page=22)

{% assign door = page.figures[2] %}{% include paper-figure.html figure=door lang="en" %}

One candidate reaches the handle and tries to lift it. The gripper sometimes pulls outward in the process and accidentally opens the door. That gives the branch a chance to survive selection. In the authors’ example, the failed frame and code suggest replacing the upward move with a sweep around the hinge. The revision keeps the approach and lets TPE vary hinge displacement and sweep radius. The new waypoints aim to maintain contact as the door turns. Further rollouts decide whether that change helps. [Appendix E.2](https://arxiv.org/pdf/2612.30258v1#page=23)

## Evidence

### What did 172,000 rollouts buy?

The state experiments use GPT-5-mini and the same low-level command interface throughout. Even the Code as Policies (CaP) baseline gets numerical search. The authors extract constants from its code with regular expressions and tune them with TPE. All rankings and revisions use the optimization set. The final program and its parameters are frozen before 50 fresh randomized starts per task for each of five seeds. Table 1 reports means and standard deviations over seeds, then averages task means. [§5.1](https://arxiv.org/pdf/2612.30258v1#page=7) · [Appendix F.1](https://arxiv.org/pdf/2612.30258v1#page=25)

| Simulated state input · success rate | CaP | AlphaEvolve | EOH | MLES | LOGIC |
| --- | --- | --- | --- | --- | --- |
| RLBench · 7-DoF Franka Panda · 18 tasks · [Table 1](https://arxiv.org/pdf/2612.30258v1#page=8) | 27% | 34% | 31% | 30% | 71% |
| RLBench · Hockey only · [Table 1](https://arxiv.org/pdf/2612.30258v1#page=8) | 28 ± 15% | 24 ± 8% | 20 ± 2% | 24 ± 13% | 76 ± 19% |
| robosuite · MuJoCo with operational space control · 3 tasks · [Table 11](https://arxiv.org/pdf/2612.30258v1#page=27) | 41% | 57% | 70% | 57% | 87% |

The 44-percentage-point gap over CaP on RLBench comes at the same average budget of 86 programs and 172,000 rollouts per task. Initial search uses 36 programs and 72,000 rollouts for 65% success. Refinement adds 50 programs and 100,000 rollouts for six more points overall and 14 in Hockey, from 62% to 76%. It also raises mean search time from about 10 to 58 hours on the authors’ eight-A100 server. CaP takes about 10 hours. More rollouts accompany the revisions, so the six points cannot be assigned to visual feedback alone. [Tables 12–13](https://arxiv.org/pdf/2612.30258v1#page=27) · [Table 14](https://arxiv.org/pdf/2612.30258v1#page=29)

{% assign efficiency = page.figures[3] %}{% include paper-figure.html figure=efficiency lang="en" %}

### Would simply sampling more programs work?

In the nine-task test, six tasks use simulator states and three use RGB-D. The authors remove one component at a time. [Table 3](https://arxiv.org/pdf/2612.30258v1#page=10) · [Appendix D.3](https://arxiv.org/pdf/2612.30258v1#page=20)

| Search rule | Nine-task mean | Hockey | OpenDrawer |
| --- | --- | --- | --- |
| Full LOGIC | 82% | 76% | 90% |
| Stop before evolution | 75% | 62% | 88% |
| Extract constants after writing code | 66% | 25% | 77% |
| Sample fresh programs without geometric branches | 46% | 36% | 53% |

Each unbranched sample still gets a new plan and its own parameters. The authors keep the total search budget, per-program TPE settings and visual refinement fixed. The 36-percentage-point loss therefore measures the value of organizing search around geometric alternatives beyond the diversity supplied by repeated planning. In Hockey the larger loss comes from changing when the program exposes its parameters. Keeping branches and tuning extracted constants gives 25% against 76% with parameters chosen in planning, a 51-point gap. The ranking of the two interventions reverses on this task.

A second control lets GPT-5.4 inspect a program per hypothesis, its score and three camera views after each substage. Pursuing just the selected interpretation with the same optimization and evolution budget gives 18% in Hockey against 76% with branching. This tests when to commit. The winning program could still be succeeding with a partially mistaken assumption, as the microwave illustrates. [Appendix F.2, Table 10](https://arxiv.org/pdf/2612.30258v1#page=26)

### How far does the result travel?

In robosuite, a grasp at the center of a ring nut can close on air. LOGIC scores 70% on NutAssemblyRound against 38% for EOH. In a separate test, the authors deliberately omit the correct handle axis from the initial set. A revision changes local +z to +x and adds a grasp check, retry and new offsets. Held-out success moves from 48% to 72%. Several changes occur together, so this trace shows that recovery is possible without isolating the effect of the axis correction. [Appendix F.3](https://arxiv.org/pdf/2612.30258v1#page=26) · [Appendix F.6](https://arxiv.org/pdf/2612.30258v1#page=28)

The RGB-D suite uses 7 RLBench, 2 robosuite and 11 LIBERO tasks, with 50 held-out episodes per task. The code methods share perception tools and a control interface derived from CaP-X with its grasp network removed. CaP averages 58%. CaP-Agent0 can revise its code during an episode using execution output and descriptions of visual changes. The table pairs its scores with approximate per-task search costs. Environment steps count high-level interactions. [Table 2](https://arxiv.org/pdf/2612.30258v1#page=9) · [Table 8](https://arxiv.org/pdf/2612.30258v1#page=24)

| Simulated RGB-D suite | Mean success | Environment steps | LLM requests |
| --- | --- | --- | --- |
| CaP-Agent0 · 10 feedback rounds | 44% | 0.25 million | 560 |
| CaP-Agent0 · 100 rounds | 62% | 2.5 million | 5,600 |
| CaP-Agent0 · 10 rounds plus TPE | 68% | 2.7 million | 560 |
| LOGIC | 86% | 2.7 million | 29 |

At similar interaction counts, LOGIC gains 18 points over the TPE variant while making fewer model calls. The difference depends on the task. For the LIBERO microwave the scores are 97% and 46%, but for closing the RLBench laptop lid they are 56% and 75%. OpenVLA and π0.5 average 27% and 37% using existing LIBERO checkpoints. Their training coverage and interfaces differ from the task-specific program search. [Appendix E.3](https://arxiv.org/pdf/2612.30258v1#page=24)

Hockey is absent from that suite. The authors separately rerun search with simulator poses corrupted by position and rotation noise (standard deviations of 1 cm and 5°) and a 5% chance of dropping each object. Physics stays fixed. Over five seeds with 50 held-out episodes each, Hockey falls from 76% to 53% for LOGIC and from 28% to 3% for CaP. The robot still gets orientation when detection succeeds. A method that estimates only a center faces a different problem. [Appendix E.4, Table 9](https://arxiv.org/pdf/2612.30258v1#page=25)

## Further Analysis

For a tool task, I would keep the assumed axis, each tunable distance and the observed effect of the motion beside the code. A success score can rank controllers even when a fitted “radius” says little about the object’s size.

**Limitation (authors).** Physical transfer, severe occlusion and feedback from contact forces remain open questions. [Appendix C](https://arxiv.org/pdf/2612.30258v1#page=17)

**Proposed check.** On paired Hockey layouts, give an extra 100,000 rollouts either to tuning the original programs or to evolution and record grasp success and head-to-ball error separately to locate the benefit of revision.

### Related Papers

- [AGenCode logs the stage where a new grasp planner fails](/paper/p/2612.20951/) and uses that evidence to find a wrist singularity even when the overall score favors the old planner.
- [SCALPEL checks the state passed to the next action](/paper/p/2612.23648/) to decide when a local edit needs more replay, a different way to spend a robot program’s verification budget.
- [RePract selects simulated recovery states from measured assembly errors](/paper/p/2612.18043/). Here the choice is which failure to practice before changing the controller.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이터가 하키 스틱의 정확한 pose를 알려줘도 로봇은 어느 끝을 잡아야 할지 모를 수 있다.
- **기여.** LOGIC은 가능한 해석마다 로봇 제어 프로그램을 만들어 물체 배치를 바꿔가며 시험한다. 한 번 고른 Python 프로그램은 동작마다 언어 모델을 부르지 않고 실행할 수 있다.
- **Novelty.** 기하 가설별로 실행 계획을 세우며 최적화할 거리를 찾는다. 실패한 rollout을 보고 가설을 고치거나 parameter를 추가하고 동작 순서도 바꿀 수 있다.
- **검증.** RLBench 시뮬레이션 18개 과제에서 프로그램 수와 rollout 수를 맞춘 Code as Policies의 평균 success rate는 27%, LOGIC은 71%였다. 별도 9개 과제에서 기하 가설별 분기를 프로그램 반복 생성으로 바꾸자 82%에서 46%로 떨어졌다.
- **한계.** 실험은 강체를 다룬 시뮬레이션에 한정된다. RGB-D에서 추정한 방향은 불안정해 버리기 때문에 도구를 정밀하게 정렬하는 문제는 남아 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 스틱의 어느 끝이 헤드일까?

로봇이 하키 스틱을 집어 헤드로 공을 밀어 골대에 넣어야 한다. 손잡이 쪽으로 5cm 더 옮겨 잡으라는 보정을 생각해 보자. 프로그램이 스틱의 양 끝을 반대로 알고 있으면 이 보정으로 헤드에 5cm 더 가까워진다. LOGIC은 거리를 조정하기 전에 스틱의 방향을 해석하는 방법마다 별도의 프로그램 후보를 만든다.

시뮬레이터는 스틱의 질량중심 `p`를 world frame의 좌표 세 개로, 자세 `q`를 `x, y, z, w` 순서의 quaternion으로 준다. 회전 행렬 `R(q)`는 스틱에 붙인 local frame의 벡터를 world frame으로 옮긴다. 이때 필요한 것이 스틱의 어느 방향이 헤드인지 알려주는 local frame의 단위벡터 `v`다. 한 후보에서 local +z를 택했다고 하자. 그러면 `u = R(q)v`가 world frame에서 헤드를 가리킨다. 손잡이 쪽 파지점은 `p − d_handle u`, 헤드의 추정 위치는 `p + d_head u`다. +z를 −z로 바꾸면 두 변위의 방향이 모두 뒤집힌다. 거리 하나를 잘못 추정하면 둘 중 한 점만 어긋날 수도 있다. [§2와 Fig. 1](https://arxiv.org/pdf/2612.30258v1#page=2)

{% assign stick = page.figures[1] %}{% include paper-figure.html figure=stick lang="ko" %}

### 가설 하나가 제어 코드가 되기까지

첫 prompt에서 언어 모델은 아직 어느 축인지 정하지 않은 채 ‘헤드가 있는 방향’처럼 실행에 필요한 관계부터 적는다. 다음 prompt에서 가능한 방향을 나열한다. 모르는 관계가 여럿이면 각 후보 집합의 Cartesian product를 구한다. 가령 미닫이 수납장에 접근하려면 앞면이 향하는 방향을, 문을 밀려면 문이 미끄러질 방향을 알아야 한다. 두 관계에서 각각 하나씩 고른 조합이 탐색의 한 갈래가 된다. 모델이 처음부터 쓸 만한 방향을 빠뜨릴 수도 있다. [§4.1](https://arxiv.org/pdf/2612.30258v1#page=5) · [Prompts I.1–I.2](https://arxiv.org/pdf/2612.30258v1#page=31)

+z 가설을 택한 모델은 어떻게 접근하고 잡고 들어 올려 공을 칠지 계획하면서 각 동작이 실패할 이유를 따져 본다. 질량중심을 잡으면 스틱을 쓸 수 있는 길이가 짧아질 수 있으니 −z 쪽으로 얼마간 이동해 잡도록 계획한다. 저자들이 **anticipatory planning**이라 부르는 이 과정에서 코드를 쓰기 전에 조정할 물리량이 드러난다. 이어서 코드 생성 단계가 Python의 `Policy` 함수와 초기값 및 탐색 범위를 담은 `policy_info` 사전을 만든다. 이제 수치 최적화 과정에서 프로그램에 적힌 수많은 숫자 중 어느 것이 파지점을 정하는지 따로 추론할 필요 없이 그 변수를 조정할 수 있다. [§4.2](https://arxiv.org/pdf/2612.30258v1#page=5) · [Prompts I.3–I.4](https://arxiv.org/pdf/2612.30258v1#page=32)

생성한 함수는 장면을 읽고 `env.step`을 호출할 수 있다. 한 번에 보내는 값은 world frame의 말단 목표 위치 세 개, 자세 quaternion 네 개, −1에서 +1 사이의 gripper 명령 한 개다. Hockey 코드에서는 +1이면 열고 −1이면 닫는다. 시뮬레이터의 controller가 목표를 관절 동작으로 바꾼다. `grasp(stick)` 같은 함수를 미리 제공하면 평가할 파지점 선택을 함수 내부에서 대신 해 버릴 수 있다. 그래서 프로그램이 좌표 계산을 직접 맡는다. 예제 prompt는 전체 과제에 최대 50번의 호출을 허용하고 환경에서 `done`을 받으면 즉시 반환하도록 지시한다. [§3.1](https://arxiv.org/pdf/2612.30258v1#page=3) · [부록 I.4](https://arxiv.org/pdf/2612.30258v1#page=33)

RLBench에서 GPT-5-mini는 가설마다 프로그램 여섯 개를 쓴다. Optuna의 Tree-structured Parzen Estimator(TPE)는 프로그램별로 지정된 범위 안에서 parameter를 탐색한다. 한 trial에서는 수치 한 조합을 최적화용 episode 20개에 적용한다. 그중 과제 목표를 달성한 비율을 보고 다음에 시도할 조합을 고른다. 프로그램당 예산은 100 trial이다. LOGIC은 기하 가설, 코드, 최적화한 수치가 한데 작동했을 때의 success rate로 순위를 정한다. 이 점수를 얻으려면 시뮬레이터에서 반복 실행해야 한다. 과제 시연을 쓰거나 policy의 신경망 가중치를 학습하는 과정은 없다. [§4.4](https://arxiv.org/pdf/2612.30258v1#page=6) · [Table 15](https://arxiv.org/pdf/2612.30258v1#page=30)

수정 대상은 기준을 통과한 상위 다섯 프로그램이다. 아직 실패가 있는 후보에 대해 모델은 처음 코드를 만들 때 쓴 prompt, 현재 코드, success rate, 실패한 실행의 마지막 이미지를 받는다. 후보마다 수정안 두 개를 만들고 다시 수치를 최적화한다. 이 과정을 다섯 라운드 반복한다. Hockey에서는 접근 중 충돌을 피하려고 옆으로 비킬 거리와 손잡이를 따라 뒤로 물러설 거리를 새로 추가했다. 접근 높이만 조정할 수 있게 만든 프로그램에서는 아무리 수치를 바꾸어도 이 두 이동을 시험할 수 없다. [§4.5](https://arxiv.org/pdf/2612.30258v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.30258v1#page=17) · [Table 12](https://arxiv.org/pdf/2612.30258v1#page=27)

### 부록의 Hockey 코드로 첫 파지부터 공을 밀 때까지 따라가기

부록의 전체 예제 코드는 앞선 식과 파지 거리를 표현하는 방식이 조금 다르다. 질량중심에서 헤드까지의 거리만큼 반대로 이동해 손잡이 끝을 추정하고, 거기서 다시 안으로 들어온 지점을 잡는다. 수록된 값을 대입하면 기본 파지점은 중심에서 손잡이 쪽으로 약 12.2cm다. 헤드까지의 18.7cm에서 안으로 들어온 6.5cm를 뺀 값이다. Gripper는 아래를 향하고 gripper의 x축은 스틱을 수평면에 투영한 방향을 따른다. 옆쪽과 뒤쪽으로 비킬 거리를 반영한 채 아래로 내려가 손가락을 닫고 들어 올린다. [Listing 1의 111–186행](https://arxiv.org/pdf/2612.30258v1#page=37) · [Parameter 값](https://arxiv.org/pdf/2612.30258v1#page=41)

파지 중 조금만 미끄러져도 손가락 사이에 놓인 스틱의 각도가 바뀐다. 프로그램은 스틱을 들어 올린 뒤 pose를 다시 읽고 스틱의 긴 방향과 내적의 절댓값이 가장 큰 gripper 축을 찾는다. 내적의 부호도 보존한다. 공에서 골대로 향하는 벡터를 수평면에 투영하고 gripper를 제자리에서 회전한다. 선택된 축이 x나 y면 저장한 부호를 반영해 그 축을 공을 밀 방향에 맞춘다. z축을 골랐다면 x축을 미는 방향에 맞추는 예외 처리를 쓴다. [188–241행](https://arxiv.org/pdf/2612.30258v1#page=38)

회전이 끝나면 프로그램은 스틱의 pose를 한 번 더 읽고 gripper에서 추정한 헤드까지의 벡터를 선택한 gripper 축에 투영한다. 이 거리로 gripper를 얼마나 뒤에 놓아야 헤드가 공 중심에서 공의 반지름보다 1cm 더 뒤에 올지 계산한다. 헤드의 위치는 여전히 가정한 방향과 최적화한 길이에 의존한다. 자세를 다시 읽어 미끄러진 양을 일부 보상해도 처음부터 잘못 짚은 헤드 위치까지 바로잡기는 어렵다. [243–284행](https://arxiv.org/pdf/2612.30258v1#page=39)

일단 공을 밀기 시작하면 방향을 고정한다. 각 step에서 환경이 종료되지 않았으면 공과 골대의 위치를 다시 읽고 두 점 사이의 수평 거리가 6cm 미만이면 밀기를 멈춘다. 공이 골대까지 가지 않아도 최대 15번만 민다. 환경이 계속 실행 중이면 위로 물러나서 gripper를 연다. 6cm 기준은 미는 동작의 반복을 끝내는 조건이다. 과제의 성공 여부는 환경이 판정한다. [286–316행](https://arxiv.org/pdf/2612.30258v1#page=40) · [목표 달성 조건, Eq. 1](https://arxiv.org/pdf/2612.30258v1#page=4)

최적화한 값 중 `ball_radius`는 음수다. 함수 안에서 최솟값을 0.005m로 제한하기 때문에 예제에서 실제 계산에 쓰인 반지름은 5mm다. 뒤로 물러설 거리 역시 음수를 받아 0으로 제한한다. TPE의 목표가 과제 성공률인 만큼, 물리량 이름을 붙인 변수라도 실제로는 동작을 조정하기 좋은 값이 선택될 수 있다. [입력값 제한](https://arxiv.org/pdf/2612.30258v1#page=37) · [Listing 1의 322–336행](https://arxiv.org/pdf/2612.30258v1#page=41)

### 잘못된 가설로도 전자레인지 문을 열 수 있는 이유

RGB-D 입력에서는 SAM3의 mask로 depth 픽셀을 골라낸다. 카메라 보정값으로 이를 로봇 베이스 좌표계의 point cloud로 옮기고 Open3D로 oriented bounding box를 맞춘다. 상자의 중심은 물체의 위치를 가늠하는 데 쓸 수 있지만 보이는 표면에 따라 실제 질량중심과 차이가 생기고 시점에 따라 축이 뒤집히기도 한다. LOGIC은 여기서 추정한 자세를 버린다. 대신 손잡이가 world frame의 +y나 −y 쪽에 있다고 가정하고 각각 문을 여는 동작 후보와 짝짓는다. 이때 +y는 로봇의 왼쪽이다. [부록 E.1](https://arxiv.org/pdf/2612.30258v1#page=22)

{% assign door = page.figures[2] %}{% include paper-figure.html figure=door lang="ko" %}

한 후보는 손잡이까지 잘 찾아가서 위로 들어 올리려 한다. 이때 gripper가 우연히 바깥쪽으로 당기는 힘도 가하면 문이 열린다. 간혹 성공하기 때문에 수정할 후보로 살아남을 수 있다. 저자들의 예시에서 실패한 장면과 코드를 함께 보면 수직으로 드는 동작을 경첩 둘레로 당기는 동작으로 바꿀 근거가 생긴다. 접근하는 부분은 살리고 경첩 위치의 변위와 회전 반경을 TPE가 조정하게 한다. 새로 계산한 경유점을 따라가면 문이 돌아가는 동안 손잡이와의 접촉을 유지할 수 있을지 다음 rollout에서 확인한다. [부록 E.2](https://arxiv.org/pdf/2612.30258v1#page=23)

## 검증 결과

### 과제당 17만 2천 번 실행해서 얻은 차이

시뮬레이터가 물체 상태를 제공하는 비교에서는 모두 GPT-5-mini와 같은 저수준 제어 명령을 쓴다. 비교군인 Code as Policies(CaP)에도 수치 탐색을 적용했다. 정규식으로 코드의 상수를 추출해 TPE로 조정했다. 순위 결정과 수정에는 최적화용 초기 조건만 쓴다. 마지막에 프로그램과 parameter를 고정하고 과제마다 seed 5개에서 각각 무작위로 새로 배치한 환경 50개로 평가했다. Table 1은 seed 간 평균과 표준편차를 구하고 과제별 평균을 다시 평균한다. [§5.1](https://arxiv.org/pdf/2612.30258v1#page=7) · [부록 F.1](https://arxiv.org/pdf/2612.30258v1#page=25)

| 시뮬레이터 상태 입력 · success rate | CaP | AlphaEvolve | EOH | MLES | LOGIC |
| --- | --- | --- | --- | --- | --- |
| RLBench · 7자유도 Franka Panda · 18개 과제 · [Table 1](https://arxiv.org/pdf/2612.30258v1#page=8) | 27% | 34% | 31% | 30% | 71% |
| RLBench · Hockey 한 과제 · [Table 1](https://arxiv.org/pdf/2612.30258v1#page=8) | 28 ± 15% | 24 ± 8% | 20 ± 2% | 24 ± 13% | 76 ± 19% |
| robosuite · MuJoCo와 operational space control · 3개 과제 · [Table 11](https://arxiv.org/pdf/2612.30258v1#page=27) | 41% | 57% | 70% | 57% | 87% |

RLBench에서 CaP와 44%p 차이가 난 조건은 과제당 평균 프로그램 86개, rollout 17만 2천 회를 양쪽에 똑같이 배정한 경우다. LOGIC은 초기에 프로그램 36개를 7만 2천 회 실행해서 평균 65%에 도달했다. 이후 프로그램 50개를 더 만들어 10만 회 실행하면서 전체 평균은 6%p, Hockey는 62%에서 76%로 14%p 올랐다. 저자들의 A100 8장 서버에서 평균 탐색 시간도 약 10시간에서 58시간으로 늘었다. CaP는 약 10시간이 걸렸다. 프로그램을 수정하면서 실행 횟수도 늘었기 때문에 평균 6%p를 전부 시각 피드백의 효과로 해석하기는 어렵다. [Tables 12–13](https://arxiv.org/pdf/2612.30258v1#page=27) · [Table 14](https://arxiv.org/pdf/2612.30258v1#page=29)

{% assign efficiency = page.figures[3] %}{% include paper-figure.html figure=efficiency lang="ko" %}

### 코드 후보를 여러 번 새로 뽑아도 같은 효과가 날까?

별도 실험의 아홉 과제 가운데 여섯 개는 시뮬레이터가 제공한 상태를, 세 개는 RGB-D를 쓴다. 저자들은 구성 요소를 하나씩 제외했다. [Table 3](https://arxiv.org/pdf/2612.30258v1#page=10) · [부록 D.3](https://arxiv.org/pdf/2612.30258v1#page=20)

| 탐색 방식 | 9개 과제 평균 | Hockey | OpenDrawer |
| --- | --- | --- | --- |
| LOGIC 전체 | 82% | 76% | 90% |
| 코드 수정 전 종료 | 75% | 62% | 88% |
| 코드를 작성한 뒤 상수 추출 | 66% | 25% | 77% |
| 기하 가설로 분기하지 않고 프로그램 반복 생성 | 46% | 36% | 53% |

분기를 없앤 조건에서도 프로그램을 뽑을 때마다 새로 계획을 세우고 조정할 변수를 고른다. 전체 탐색 예산과 프로그램당 TPE 설정, 시각 피드백을 이용한 수정 단계는 그대로 유지했다. 따라서 평균 36%p 하락은 매번 새로 계획하면서 얻는 다양성에 더해 기하 가설별로 탐색을 나누는 일이 얼마나 효과적이었는지 보여준다. Hockey에서 더 큰 차이를 만든 것은 조정할 변수를 정하는 시점이었다. 분기를 유지하고 코드에서 상수를 뽑아 최적화하면 25%, 계획할 때 변수를 고르면 76%로 51%p 차이가 났다. 이 과제에서는 두 절차의 영향이 평균에서 보인 순서와 뒤바뀐다.

다른 비교에서는 GPT-5.4에 가설마다 프로그램 하나와 점수, 동작 단계별 카메라 세 대가 찍은 이미지를 보여줬다. 모델이 고른 해석 하나에 같은 최적화 및 수정 예산을 쓰면 Hockey에서 18%, 여러 갈래를 유지하면 76%였다. 이 실험은 언제 한 해석으로 좁히는 편이 유리한지 보여준다. 전자레인지 예시에서 보듯 일부 가정이 틀린 프로그램도 과제에는 성공할 수 있다. [부록 F.2, Table 10](https://arxiv.org/pdf/2612.30258v1#page=26)

### 결과를 어디까지 옮겨 해석할 수 있을까?

robosuite에서 고리 모양 너트의 정중앙을 잡으려 하면 빈 구멍에서 손가락을 닫을 수 있다. NutAssemblyRound에서 LOGIC은 70%, EOH는 38%였다. 별도 실험에서 저자들은 처음 가설 집합에서 올바른 손잡이 방향을 일부러 뺐다. 코드 수정 과정에서 local +z를 +x로 바꾸면서 파지 확인, 재시도, 새로운 offset도 함께 넣었다. 따로 떼어 둔 평가 환경에서 48%가 72%로 올랐다. 처음 빠뜨린 방향을 복구할 수 있음을 보여준 사례다. 여러 조건이 한꺼번에 바뀌어 축만 고친 효과는 알 수 없다. [부록 F.3](https://arxiv.org/pdf/2612.30258v1#page=26) · [부록 F.6](https://arxiv.org/pdf/2612.30258v1#page=28)

RGB-D 평가는 RLBench 7개, robosuite 2개, LIBERO 11개 과제에서 과제당 별도 episode 50개를 사용했다. 코드를 생성하는 방법들은 CaP-X에서 파지 자세를 구하는 네트워크를 뺀 인식 도구와 제어 인터페이스를 공유한다. CaP의 평균은 58%다. CaP-Agent0는 episode 도중 실행 출력과 화면이 어떻게 바뀌었는지 설명하는 문장을 보고 코드를 고칠 수 있다. 아래 표는 success rate와 과제당 대략적인 비용을 함께 보여준다. 환경 step은 상위 수준에서 환경과 상호작용한 횟수다. [Table 2](https://arxiv.org/pdf/2612.30258v1#page=9) · [Table 8](https://arxiv.org/pdf/2612.30258v1#page=24)

| 시뮬레이션 RGB-D 평가 | 평균 success rate | 환경 step | LLM 요청 |
| --- | --- | --- | --- |
| CaP-Agent0 · 피드백 10회 | 44% | 25만 | 560회 |
| CaP-Agent0 · 피드백 100회 | 62% | 250만 | 5,600회 |
| CaP-Agent0 · 피드백 10회와 TPE | 68% | 270만 | 560회 |
| LOGIC | 86% | 270만 | 29회 |

환경과 상호작용한 횟수가 비슷한 조건에서 LOGIC은 TPE를 적용한 CaP-Agent0보다 모델 호출이 적으면서 평균 18%p 높았다. 과제에 따라 차이의 방향도 바뀐다. LIBERO 전자레인지 열기에서는 두 방법이 각각 97%와 46%지만 RLBench 노트북 덮개 닫기에서는 56%와 75%다. 공개된 LIBERO checkpoint를 그대로 쓴 OpenVLA와 π0.5의 평균은 각각 27%와 37%였다. 이 모델들이 학습한 과제의 범위와 입력 및 제어 방식은 과제별로 프로그램을 탐색하는 조건과 다르다. [부록 E.3](https://arxiv.org/pdf/2612.30258v1#page=24)

이 RGB-D 평가에는 Hockey가 없다. 저자들은 별도 실험에서 시뮬레이터가 제공한 위치와 자세에 표준편차 1cm와 5°의 잡음을 더하고 물체마다 5% 확률로 관측에서 누락시킨 뒤 탐색부터 다시 수행했다. 시뮬레이터의 물리 조건은 유지했다. 5개 seed마다 50회씩 평가한 Hockey에서 LOGIC은 76%에서 53%, CaP는 28%에서 3%로 떨어졌다. 이 실험에서는 물체를 검출하면 방향 정보도 여전히 받는다. 중심만 추정할 수 있는 상황에서는 방향 자체를 어떻게 얻을지가 남는다. [부록 E.4, Table 9](https://arxiv.org/pdf/2612.30258v1#page=25)

## 추가 분석

필자라면 도구를 쓰는 과제에서 코드 옆에 가정한 축과 조정할 거리, 실제 관측된 동작 결과를 함께 남기겠다. 프로그램의 순위를 정하는 데 성공률이 유용해도 그렇게 정한 ‘반지름’에서 물체의 크기를 알아내기는 어렵다.

**한계(저자).** 실물 로봇으로의 전이, 심한 가림, 접촉력 피드백을 이용한 제어는 후속 검증이 필요하다. [부록 C](https://arxiv.org/pdf/2612.30258v1#page=17)

**확인 제안.** 같은 Hockey 초기 배치에서 추가 rollout 10만 회를 기존 프로그램의 수치 최적화에 쓰는 조건과 코드 수정에 쓰는 조건으로 나누고, 파지 성공률과 헤드에서 공까지의 위치 오차를 따로 기록해 수정의 이득이 어느 단계에서 생기는지 확인할 수 있다.

### 관련 논문

- [AGenCode는 새 파지 계획이 실패한 단계를 기록한다](/paper/p/2612.20951/). 전체 점수로는 이전 계획이 앞섰지만 실패 기록에서 손목의 특이점을 찾아 고칠 수 있었다.
- [SCALPEL은 다음 동작이 넘겨받을 상태를 검사한다](/paper/p/2612.23648/). 코드를 일부 수정한 뒤 어디까지 다시 실행할지 정하는 방식으로 검증 비용을 줄인다.
- [RePract는 실제로 측정한 조립 오차를 바탕으로 시뮬레이션에서 복구를 연습할 상태를 고른다](/paper/p/2612.18043/). 제어 코드를 고치기 전에 어떤 실패를 연습할지 선택하는 방법을 살펴볼 수 있다.
