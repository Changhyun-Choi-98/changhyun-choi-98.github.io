---
layout: paper-brief
nav_exclude: true
section: paper
title: "STeP: Signal Temporal Logic for Precise Specifications for Action Generation with Vision Language Models"
description: "STeP uses Signal Temporal Logic to guide robot motion. On 49 LIBERO-Constrained cases, safe success reached 80% versus 20% with a VLM-written control cost."
paper_id: arxiv:2607.18580
permalink: /paper/p/2607.18580/
comment_id: paper-2607.18580
date: 2026-12-23
published_on: 2026-07-20
language: en
comments: true
authors: ["Kasra Torshizi", "Anukriti Singh", "Sidharth Mathur", "Khuzema Habib", "Leo Du", "Pratap Tokekar"]
affiliations: ["Department of Computer Science, University of Maryland, College Park"]
venue: "arXiv preprint (cs.RO)"
paper_version: v3
paper_url: https://arxiv.org/abs/2607.18580v3
aliases: ["STeP", "Signal Temporal Logic", "STL", "LIBERO-Constrained", "UR3e"]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2607.18580v3"}
  - {label: Project, url: "https://raaslab.org/projects/STeP/"}
  - {label: Code, url: "https://github.com/raaslab/STeP"}
summary: "On 49 simulated manipulation cases, STeP completed the task and met every constraint 80% of the time, up from 20% with a VLM-written control cost. When a bottle blocked a drawer, the record of where progress stopped helped the robot plan a way to close it."
summary_ko: "시뮬레이션 49개 사례에서 과제를 끝내고 제약도 모두 지킨 safe success rate는 VLM이 제어 비용을 직접 썼을 때 20%, STeP에서 80%였다. 케첩병에 서랍이 걸렸을 때는 서랍이 어디서 멈췄는지 보여 주는 기록이 새 계획을 세울 단서가 됐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.control-theory, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.benchmark, artifact.benchmark-suite, artifact.controller, goal.precision, goal.robustness]
featured_tags: [system.task-and-motion-planning, control.mpc, agent.replanning, bench.libero, evalenv.real-robot]
conditions:
  - label: "System 2 · GPT-5.4 generates one STL formula, decomposed into timed goals with a fixed skill map"
    source: "§§III–IV-A, Table I, Fig. 2 and §V Experimental Setup, pp. 3–5"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.task-and-motion-planning, system.hierarchical-policy, role.planner, agent.skill-library, agent.subgoal-planning, agent.replanning, action.discrete-skill, modality.language, scenario.multi-stage, trainstage.training-free]
  - label: "System 1 · RRT reference, 16-step MPC at 10 Hz and online STL monitoring"
    source: "§IV-B, Fig. 2 and §V Experimental Setup, pp. 4–5"
    tags: [methodrole.proposed-method, role.controller, role.executor, role.verifier, control.mpc, execution.receding-horizon, execution.closed-loop, execution.event-triggered-control, agent.self-verification, agent.failure-recovery, goal.contact-safety]
    sensors:
      - [modality.proprioception, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "LIBERO · agentview and wrist RGB-D, SAM 3, Set-of-Mark labels and Contact-GraspNet"
    source: "§V Experimental Setup, p. 5, and §IV-B.1, p. 4"
    tags: [methodrole.proposed-method, role.state-estimator, task.grasping, evalenv.simulation, bench.libero, cameraview.multi-view, modality.point-cloud]
    sensors: &sim_views
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "STeP · standard LIBERO · Spatial, Object, Goal and Long"
    source: "§V-A, Table II, p. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, scenario.long-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: *sim_views
  - label: "OpenVLA, π0.5 and SmolVLA · previously reported standard LIBERO results"
    source: "Table II and caption, p. 6"
    tags: [methodrole.baseline, family.vla, modelname.openvla, modelname.pi0-5, evalenv.simulation, bench.libero, metric.success-rate]
  - label: "STeP · LIBERO-PRO · position and task perturbations for Spatial, Object and Goal"
    source: "§V-A, Table III, p. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, issue.distribution-shift, robust.object-perturbation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: *sim_views
  - label: "OpenVLA, π0 and π0.5 · LIBERO-PRO rows from CaP-X"
    source: "Table III and caption, p. 6"
    tags: [methodrole.baseline, family.vla, modelname.openvla, modelname.pi0, modelname.pi0-5, evalenv.simulation, bench.libero-pro, robust.object-perturbation, metric.success-rate]
  - label: "CaP-Agent0 · LIBERO-PRO row from CaP-X"
    source: "Table III and §V-A, p. 6"
    tags: [methodrole.baseline, system.code-as-policy, evalenv.simulation, bench.libero-pro, robust.object-perturbation, metric.success-rate]
  - label: "LIBERO-Constrained · 49 task and constraint pairs in the paper · four families"
    source: "§V, pp. 5–6 and Fig. 4, p. 6"
    tags: [resourcerole.introduced, bench.libero, evalenv.simulation, evalcoverage.multi-task-evaluation, annotation.language-instruction, task.pick-and-place, object.articulated-object, scenario.multi-stage, scenario.tabletop]
  - label: "STeP · LIBERO-Constrained · 88% task success and 80% safe success"
    source: "§V-B and Fig. 4, pp. 6–7"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, control.mpc, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: *sim_views
  - label: "VLM-MPC-Cost · LIBERO-Constrained · direct cost and recall threshold"
    source: "§V Experimental Setup and Fig. 4, pp. 5–6"
    tags: [methodrole.baseline, methodrole.ablation, evalenv.simulation, family.vlm, bench.libero, control.mpc, probe.matched-baseline, metric.success-rate]
  - label: "SmolVLA · LIBERO-Constrained · task success, violation and safe success"
    source: "Fig. 4 and §V-B, pp. 6–7"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.libero, metric.success-rate]
  - label: "STeP · blocked drawer · 20 trials with recent history and up to three recalls"
    source: "§IV-B.2–3, p. 5 and §V-C, Fig. 5, p. 7"
    tags: [methodrole.proposed-method, agent.episodic-memory, agent.replanning, agent.failure-recovery, robust.recovery-trial, evalenv.simulation, object.articulated-object, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *sim_views
  - label: "Without Memory · blocked drawer · same recall budget, 20 trials"
    source: "§V-C, Fig. 5, p. 7"
    tags: [methodrole.ablation, probe.controlled-ablation, robust.recovery-trial, agent.replanning, evalenv.simulation, object.articulated-object, protocol.closed-loop-rollout, metric.success-rate]
  - label: "STeP · UR3e · avoidance, sorting, collaboration and fragility with fixed object-relative grasps"
    source: "§V Experimental Setup and Fig. 3, p. 5 and §V-B, p. 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, task.pick-and-place, object.fragile-object, scenario.tabletop, control.mpc, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors: &robot_views
      - [modality.depth, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "VLM-MPC-Cost · UR3e · same four task families with direct cost feedback"
    source: "§V Experimental Setup and Fig. 3, p. 5 and §V-B, p. 7"
    tags: [methodrole.baseline, methodrole.ablation, evalenv.real-robot, family.vlm, embodiment.fixed-base-arm, armcount.single-arm, task.pick-and-place, object.fragile-object, scenario.tabletop, control.mpc, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *robot_views
  - label: "Public LIBERO runner · default privileged scene state, distinct from the paper’s camera setup"
    source: "Authors’ README at 5d5e42f, Installation and Perception, and project page, LIBERO-Constrained videos"
    tags: [release.open-code, release.evaluation-code, release.demo-video, repro.evaluation-script, repro.environment-spec, access.public-download, evalenv.simulation, bench.libero, sim.mujoco, envframework.robosuite]
    sensors:
      - [origin.privileged, use.planner-input, stage.inference-only]
figures:
  - image: /paper/p/2607.18580/images/stl-to-mpc.webp
    alt:
      en: "An instruction leads to one STL formula, three drawer and bowl subtasks, motion planning, MPC and feedback."
      ko: "하나의 지시에서 만든 STL 식을 서랍과 그릇을 다루는 세 subtask로 나누고 motion planning, MPC, feedback으로 연결한 구조."
    caption:
      en: "Each green box keeps the bottle constraint. Follow the green arrow to the next goal on success and the red dashed arrow back to the agent on failure."
      ko: "초록 상자 세 곳에 모두 유리병을 피하는 조건이 남는다. 성공하면 초록 화살표를 따라 다음 목표로 가고 실패하면 빨간 점선을 따라 agent를 다시 부른다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2607.18580v3#page=4
  - image: /paper/p/2607.18580/images/drawer-recall.webp
    alt:
      en: "A ketchup bottle blocks a drawer. The revised plan moves the bottle to the table before closing the drawer."
      ko: "케첩병에 걸려 서랍이 덜 닫힌 장면과 병을 테이블에 옮기고 서랍을 닫는 수정 계획."
    caption:
      en: "Read the new time windows in the second row. The last two columns below show nine successes by the second recall and eleven by the third, out of the same twenty trials."
      ko: "둘째 줄에서 새로 배정한 시간 구간을 보자. 아래 표의 마지막 두 열은 같은 20회 중 두 번째 recall까지 9회, 세 번째까지 11회 성공했다는 뜻이다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2607.18580v3#page=7
  - image: /paper/p/2607.18580/images/libero-constrained.webp
    alt:
      en: "Four simulated constraint families with task success, violation and safe success for three methods."
      ko: "시뮬레이션 제약 네 유형에서 세 방법의 task success, violation, safe success를 비교한 장면과 표."
    caption:
      en: "In the Combined row, compare the violation columns for SmolVLA and STeP. The safe success columns show how often the robot also finished the task while following every rule."
      ko: "Combined 행에서 SmolVLA와 STeP의 violation을 먼저 비교하자. 오른쪽 아래 예시처럼 여러 규칙을 동시에 지켜야 하는 과제군에서 두 방법의 safe success가 어떻게 달라지는지 볼 수 있다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2607.18580v3#page=6
  - image: /paper/p/2607.18580/images/ur3e-safe-success.webp
    alt:
      en: "A UR3e arm performs four tabletop tasks above a bar chart of safe success for STeP and VLM-MPC-Cost."
      ko: "UR3e 팔의 tabletop 과제 네 가지와 STeP, VLM-MPC-Cost의 safe success rate 막대그래프."
    caption:
      en: "The bars show safe success. The gap between green and yellow is 10 percentage points for color sorting and 45 for handling fragile objects."
      ko: "막대 높이는 safe success rate다. 초록색과 노란색 막대 차이가 색상 분류에서는 10%p, 깨지기 쉬운 물체를 다룰 때는 45%p다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2607.18580v3#page=5
---

## At a Glance

- **Problem.** A moka pot can end up on a hot stove even if the robot skipped the four-second wait in the instruction.
- **Contribution.** STeP gives the planner, controller and monitor a common way to specify what must happen, when, and which conditions must hold throughout.
- **Novelty.** The robot uses the margin to each requirement both to steer motion and to explain a failed attempt to the vision-language model.
- **Evidence.** On 49 simulated LIBERO-Constrained cases, safe success reached 80% with STeP, 20% with VLM-MPC-Cost and 14% with SmolVLA.
- **Limitation.** The controller looks only 1.6 seconds ahead. A distant deadline can influence the schedule well before it affects the next motion.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When does the clock start?

Place a bowl in the top drawer 10 to 15 seconds after opening it. Keep clear of a glass bottle on the table the whole time. A final image can show the bowl inside the drawer. To decide whether the robot obeyed the instruction, we also need the moment the drawer opened, the moment the robot released the bowl and the route it took past the bottle. [Figure 2](https://arxiv.org/pdf/2607.18580v3#page=4)

STeP uses Signal Temporal Logic (STL) to express conditions on signals that change over time. A *predicate* tests a property of the scene, such as whether the drawer is open. For a signal that must reach a threshold, its *robustness* is the signal minus that threshold. A nonnegative margin satisfies the predicate. The units depend on the signal being tested. [Section III and Table I](https://arxiv.org/pdf/2607.18580v3#page=3)

| Requirement | How to evaluate a recorded trajectory |
| --- | --- |
| Eventually open the drawer within 30 seconds | Take the largest opening margin in the interval. One qualifying instant suffices. |
| Always avoid the bottle | Take the smallest safety margin over the task. A single incursion counts even if the arm later retreats. |
| Place and release the bowl together in the allowed window | At each instant take the smaller of the placement and release margins. Then take the largest of those values in the window. |

That last order of operations matters. Imagine the robot releases the bowl outside the drawer, picks it up again and holds it inside. Checking whether each event ever happened could accept this sequence. The conjunction inside a single “eventually” requires both to hold at the same instant.

System 2, the high-level agent, gives the vision-language model (VLM) GPT-5.4 the instruction, current observation, available predicates and skills, and any recent history returned after a failure. The model writes one formula for the task. A decomposition procedure based on SLICE then derives the stages from the time windows. Independent goals occupy successive windows. A goal timed relative to an earlier event nests inside it. Every stage inherits the persistent safety requirements. A fixed mapping sends each goal to an executor, so a requirement to grasp the bowl selects the pick skill. [Section IV-A](https://arxiv.org/pdf/2607.18580v3#page=3) · [Experimental setup](https://arxiv.org/pdf/2607.18580v3#page=5)

In Figure 2 the raw formula allows 40 seconds to grasp the bowl. The decomposed plan records the actual opening time as t₀, schedules the grasp from t₀ to t₀ + 10, and reserves t₀ + 10 through t₀ + 15 for placement and release. Suppose the drawer opens at second 24. The robot can then place and release at seconds 34–39. This illustrative calculation shows why the outer 30-second deadline applies to opening even when placement comes later. [Figure 2 and caption](https://arxiv.org/pdf/2607.18580v3#page=4)

### What changes the next joint motion?

In the LIBERO experiments, the robot sees RGB-D images from the agentview and wrist cameras. SAM 3 segments candidate objects. Set-of-Mark prompting lets the VLM name the numbered regions. Depth supplies 3D geometry, and Contact-GraspNet proposes grasp poses from the segmented points. Once the robot picks up the bowl, the planner fits spheres to its extent and moves them rigidly with the gripper until release. A path that clears the bottle with an empty hand may clip it with the bowl. [Section IV-B](https://arxiv.org/pdf/2607.18580v3#page=4) · [Section V](https://arxiv.org/pdf/2607.18580v3#page=5)

For each stage a rapidly exploring random tree (RRT) supplies a collision-free reference path in joint space. System 1 tracks it with model predictive control (MPC). At 10 Hz the controller considers 16 actions, covering 1.6 seconds. To predict each new joint configuration it adds the proposed action scaled by a fixed step size to the previous configuration. It evaluates future signals from those predicted joints and the current observation. The model does not predict future camera frames. [MPC objective](https://arxiv.org/pdf/2607.18580v3#page=4) · [Horizon](https://arxiv.org/pdf/2607.18580v3#page=5)

The controller minimizes the sum of tracking error, control effort and a penalty for abrupt changes between actions, subtracting a weighted reward for predicted STL robustness. Tracking gets more weight near the horizon. A larger safety margin can therefore justify a detour.

For optimization, a weighted average with weights proportional to `exp(30x)` approximates the maximum. Negating inputs and output gives the minimum. A check used only by the monitor, such as release, can stay discrete. The robot executes the first action, reads the state again and solves the next 16-step problem. This optimization happens during execution. STeP introduces no policy training loss. [Section III-B](https://arxiv.org/pdf/2607.18580v3#page=3) · [Section IV-B.1](https://arxiv.org/pdf/2607.18580v3#page=4)

### A second drawer is stuck

Figure 5 asks the robot to close the bottom drawer. A ketchup bottle inside blocks it. The initial plan allows 15 seconds for closure. While the gripper approaches, the drawer is still open and the closing margin is negative. Calling the VLM at that point would interrupt an ordinary attempt. The monitor reserves threshold alarms for persistent constraints and failures such as a slipping object. Meeting an ordinary goal advances the plan. If its window expires first, the monitor calls System 2 again. The paper calls this a *recall*. [Section IV-B.2](https://arxiv.org/pdf/2607.18580v3#page=5)

The monitor calls System 2 when the 15 seconds expire with the drawer still open. The flat stretch in the closing trace helps explain what went wrong. Once per second, Memory logs a view, joint and gripper positions, impedances, the current stage and subtask description, and robustness values. System 2 receives the recent records with the previous plan and specification. The history shows that the drawer stopped moving while still open. In the fresh image the agent can see the bottle and infer that it needs to come out first. [Section IV-B.3](https://arxiv.org/pdf/2607.18580v3#page=5) · [Section V-C](https://arxiv.org/pdf/2607.18580v3#page=7)

In the revised plan the robot has seconds 0–15 to grasp the bottle, 15–30 to set it on the table and 30–45 to close the drawer. It succeeds on this second attempt. The instruction itself imposed no 15-second deadline. That interval came from the initial plan, and the new plan changed it. This example leaves open how the system would handle a missed deadline expressly imposed by the user. [Figure 5](https://arxiv.org/pdf/2607.18580v3#page=7)

{% assign drawer = page.figures[1] %}
{% include paper-figure.html figure=drawer lang="en" %}

## Evidence

### What did the extra history buy?

Each simulated drawer trial allowed up to three recalls after the initial attempt. If the drawer was still open after the last attempt, the trial counted as a failure. Over 20 trials per condition, cumulative successes with Memory were 0, 7, 9 and 11 at budgets of zero through three recalls. Without Memory they were 1, 3, 4 and 4. Thus two more trials succeeded when the third recall became available with Memory. The final difference was seven trials, or 35 percentage points. The ablation removes the history as a group, so the result leaves the separate contributions of the images, robot state and robustness trace unresolved. [Figure 5 and Section V-C](https://arxiv.org/pdf/2607.18580v3#page=7)

### Two methods violate rules equally often. Did either finish?

The authors built LIBERO-Constrained from 23 spatial, eight logical, 11 temporal and seven combined cases. One temporal case asks the robot to switch on a stove, wait at least four seconds before starting the next step and put a moka pot on the stove. Starting early can earn task success and a violation in the same run. Safe success requires completing the task with every condition satisfied. Violation rate counts any run with at least one broken rule, including unfinished runs. [Benchmark definition](https://arxiv.org/pdf/2607.18580v3#page=5) · [Figure 4](https://arxiv.org/pdf/2607.18580v3#page=6)

| Simulation · all 49 cases | Task success | Violation | Safe success |
| --- | ---: | ---: | ---: |
| SmolVLA | 35% | 53% | 14% |
| VLM-MPC-Cost | 27% | 55% | 20% |
| STeP | 88% | 20% | 80% |

In the seven combined cases, SmolVLA and STeP both recorded a 14% violation rate. SmolVLA completed none of the tasks, while STeP achieved 86% safe success. In one example, the robot must avoid a red zone and put cream cheese and butter into a basket in reverse alphabetical order, cream cheese first. A stationary robot could stay outside the zone yet leave both objects on the table. The scores do not tell us which motions SmolVLA attempted. [Figure 4](https://arxiv.org/pdf/2607.18580v3#page=6)

VLM-MPC-Cost keeps the VLM, predicate set and model-based control structure. The VLM writes the cost and recall threshold directly, and the log stores MPC costs. STeP changes both how requirements guide execution and what feedback survives a failure. The gain of 60 percentage points in safe success over this baseline covers both changes.

For SmolVLA the table uses the 53% violation rate in Figure 4 and [Section V-B](https://arxiv.org/pdf/2607.18580v3#page=7). The [introduction](https://arxiv.org/pdf/2607.18580v3#page=2) gives 66%. The paper does not specify repetitions per case.

{% assign benchmark = page.figures[2] %}
{% include paper-figure.html figure=benchmark lang="en" %}

For replication, the [updated project benchmark](https://raaslab.org/projects/STeP/#benchmark) lists 106 constrained tasks and 15 controls. The 80% above belongs to the paper’s 49 cases. The [released runner](https://github.com/raaslab/STeP/blob/5d5e42f32963e3132ae7648465610557fac4d526/README.md#perception-privileged-vs-vision) defaults to simulator object names, poses and collision geometry. Select `--perception vision` for the camera setup described in the paper.

### Which changes carry over to other tests?

| Environment and task | Reported result |
| --- | --- |
| Simulation · standard LIBERO | STeP reached 82% task success across four suites. OpenVLA reported 77%, SmolVLA 87% and π₀.₅ 97%. [Table II](https://arxiv.org/pdf/2607.18580v3#page=6) |
| Simulation · LIBERO-PRO | For changed positions and changed tasks respectively, STeP reached 73% and 69% on Spatial, 85% and 89% on Object, and 54% and 16% on Goal. CaP-Agent0 reached 17% on Goal task changes. [Table III](https://arxiv.org/pdf/2607.18580v3#page=6) |
| Real UR3e · tabletop pick and place | Safe success with VLM-MPC-Cost → STeP was 55% → 70% for avoidance, 62% → 72% for sorting, 50% → 67% for collaboration and 30% → 75% for fragility. [Figure 3](https://arxiv.org/pdf/2607.18580v3#page=5) |

Tables II and III combine the authors’ STeP runs with published baseline scores, the latter table drawing from CaP-X. The authors suggest that a fresh pose estimate helps with moved objects, whereas changing “open” to “turn on” can change which predicate the planner needs. STeP leads the reported baselines in five of six settings, but the comparison does not isolate the effect of recomputing poses. Neither table gives rollout counts. [Section V-A](https://arxiv.org/pdf/2607.18580v3#page=6)

The UR3e had a two-finger gripper. Set-of-Mark labels identified the objects, and RealSense depth gave their centroids after calibration to robot coordinates. Each grasp pose was fixed relative to its object. The largest gain, 45 percentage points, therefore occurred with a different grasp procedure from simulation. The paper gives no per-category trial counts or definition of the error bars. [Figure 3 and setup](https://arxiv.org/pdf/2607.18580v3#page=5)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

For tasks where a failed motion admits several explanations, I would keep the requirement, its margin over time and the observation at failure together. The authors note that a short control horizon leaves little room to catch up when late and a fixed skill library limits which repairs the agent can express. [Section VII](https://arxiv.org/pdf/2607.18580v3#page=7)

**Proposed check.** Replay the same blocked drawer states with identical images, robot history and recall budgets, varying only whether the agent sees the full closing trace or its last value. Count bottle removals and drawer closures separately to see where the recovery improves.

### Related Papers

- [How Tripwire lets the agent rewrite the rule that interrupts a motion](/paper/p/2611.27182/)
- [When Encore can repair a moved target locally and when a blocked path calls for replanning](/paper/p/2611.04226/)
- [How ASPIRE turns a verified repair into a skill for later tasks](/paper/p/2607.00272/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 불을 켠 뒤 4초를 기다리라는 지시를 어겨도 모카포트는 켜진 화구 위에 놓일 수 있다.
- **기여.** STeP에서는 planner, controller, monitor가 무엇을 언제 달성하고 어떤 조건을 줄곧 지켜야 하는지 같은 식으로 표현한다.
- **Novelty.** 각 조건을 충족할 때의 여유나 미달한 정도를 계산해 동작을 조절하고, 실패하면 그 값의 변화를 vision-language model에 돌려준다.
- **검증.** LIBERO-Constrained 시뮬레이션 49개 사례에서 safe success rate는 STeP 80%, VLM-MPC-Cost 20%, SmolVLA 14%였다.
- **한계.** Controller가 내다보는 시간은 1.6초다. 먼 시점의 마감은 계획에 들어 있어도 당장 다음 동작에는 영향이 작다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 10초를 언제부터 세야 할까?

맨 위 서랍을 열고 10~15초 뒤에 그릇을 그 안에 넣어야 한다. 그동안 테이블 위 유리병은 계속 피해야 한다. 마지막 사진에는 그릇이 서랍 안에 있는 모습이 보인다. 지시를 제대로 따랐는지 알려면 서랍을 연 시각과 그릇을 놓은 시각, 유리병 옆을 지나온 경로까지 알아야 한다. [Figure 2](https://arxiv.org/pdf/2607.18580v3#page=4)

STeP는 시간에 따라 달라지는 신호에 조건을 붙이는 Signal Temporal Logic(STL)을 쓴다. 서랍이 열렸는지처럼 장면의 한 가지 속성을 검사하는 조건을 *predicate*라고 한다. 신호가 어떤 기준 이상이어야 한다면 신호 값에서 그 기준을 뺀 차이가 *robustness*다. 이 차이가 0 이상이면 조건을 만족한다. 단위는 무엇을 측정하는 신호인지에 따라 달라진다. [§III와 Table I](https://arxiv.org/pdf/2607.18580v3#page=3)

| 지시에서 꺼낸 조건 | 기록된 trajectory를 판정하는 방법 |
| --- | --- |
| 30초 이내에 서랍을 연다 | 구간 안에서 서랍 열림 조건의 robustness 최댓값을 구한다. 한 번이라도 기준에 도달하면 된다. |
| 유리병을 항상 피한다 | 과제 전체에서 안전 여유의 최솟값을 구한다. 한 번이라도 금지 영역을 침범했다면 나중에 팔을 빼도 위반이다. |
| 허용된 시간에 그릇을 넣고 손을 뗀다 | 매 시점 그릇 위치와 gripper의 release 조건 중 robustness가 작은 값을 택한다. 그 값들의 구간 최댓값을 구한다. |

마지막 행에서 어떤 연산을 먼저 하는지 눈여겨볼 만하다. 로봇이 그릇을 서랍 바깥에서 놓은 뒤 다시 잡아서 서랍 안으로 옮기고 그대로 쥐고 있다고 하자. 두 조건이 한 번씩 성립했는지만 따로 확인하면 통과할 수 있다. 두 조건을 먼저 묶고 그 전체에 ‘언젠가 한 번’을 적용해야 같은 순간에 그릇이 서랍 안에 있고 gripper도 그릇을 놓았는지 판별할 수 있다.

상위 agent인 System 2는 vision-language model(VLM)인 GPT-5.4에 지시문과 현재 관측, 사용할 수 있는 predicate와 skill 목록을 준다. 앞선 실패로 돌아온 실행 이력이 있다면 함께 보낸다. 모델은 과제 전체를 하나의 식으로 쓴다. 그다음 SLICE를 따른 분해 절차가 식의 시간 구간을 읽고 단계를 나눈다. 서로 독립적인 목표에는 순서대로 구간을 배정한다. 앞선 사건이 일어나야 시계를 시작할 수 있는 목표는 그 사건을 나타내는 식 안에 넣는다. 계속 지켜야 하는 조건은 모든 단계에 복사한다. 각 목표와 executor의 대응은 미리 정해져 있어 그릇을 쥐었다는 조건을 만족시켜야 하면 pick skill을 선택한다. [§IV-A](https://arxiv.org/pdf/2607.18580v3#page=3) · [실험 설정](https://arxiv.org/pdf/2607.18580v3#page=5)

Figure 2의 원래 식은 그릇을 잡는 데 최대 40초를 준다. 단계로 나눈 뒤에는 서랍이 실제로 열린 시각을 t₀로 기록한다. t₀부터 t₀ + 10초까지 그릇을 잡고, t₀ + 10초부터 t₀ + 15초 사이에 그릇을 넣고 놓는다. 예를 들어 시작 후 24초에 서랍이 열렸다면 그릇을 놓을 수 있는 때는 34~39초다. 이 예시에서 30초를 넘겨 그릇을 놓아도 되는 이유는 바깥 식의 마감이 서랍을 여는 사건에 걸려 있기 때문이다. [Figure 2와 설명](https://arxiv.org/pdf/2607.18580v3#page=4)

### 다음 관절 동작은 어떻게 달라지나?

LIBERO 실험에서 로봇은 agentview와 손목 카메라의 RGB-D 영상을 받는다. SAM 3가 물체 후보 영역을 나누면 VLM이 번호를 붙인 영역을 보고 물체 이름을 정한다. 이 과정을 Set-of-Mark prompting이라고 한다. Depth로 3차원 형상을 복원하고 Contact-GraspNet이 각 영역의 점들로부터 grasp pose 후보를 제안한다. 그릇을 잡은 뒤에는 planner가 그 크기에 맞춰 여러 구를 배치한다. 이 구들은 그릇을 놓을 때까지 gripper와 함께 움직인다. 빈손으로 유리병을 무사히 지날 경로에서도 그릇 가장자리는 병에 닿을 수 있기 때문이다. [§IV-B](https://arxiv.org/pdf/2607.18580v3#page=4) · [§V](https://arxiv.org/pdf/2607.18580v3#page=5)

각 단계에서 Rapidly-exploring Random Tree(RRT)가 관절 공간에서 충돌을 피하는 기준 경로를 찾는다. System 1은 model predictive control(MPC)로 이 경로를 따라간다. 10 Hz로 동작하는 controller가 한 번에 검토하는 action은 16개로, 앞으로 1.6초에 해당한다. 다음 관절 상태는 현재 관절 상태에 각 action을 일정 비율로 조절해 더하는 식으로 예측한다. 미래 신호를 계산할 때는 예측한 관절 상태와 지금의 관측을 조합한다. 미래 카메라 영상까지 예측하지는 않는다. [MPC 목적함수](https://arxiv.org/pdf/2607.18580v3#page=4) · [예측 구간](https://arxiv.org/pdf/2607.18580v3#page=5)

MPC는 기준 경로를 벗어난 정도와 제어에 드는 노력, 연속한 action 사이의 급격한 변화를 비용으로 더한다. 여기서 예측한 STL robustness에 가중치를 곱해 뺀 값을 최소화한다. 예측 구간 끝으로 갈수록 경로 추적 오차의 가중치가 커진다. 병과의 간격을 충분히 벌릴 수 있다면 잠시 경로를 벗어나는 동작이 더 낮은 비용을 받을 수 있다.

최적화 과정에서는 최댓값을 부드럽게 근사한다. 후보 값 x에 `exp(30x)`에 비례하는 가중치를 주고 평균을 취한다. 입력과 출력의 부호를 모두 바꾸면 최솟값도 구할 수 있다. Release처럼 monitor에서만 검사하는 사건은 이산적인 판정으로 남겨도 된다. 로봇은 첫 action만 실행하고 상태를 다시 읽은 뒤 다음 16개를 새로 계산한다. 이 최적화는 실행 중에 이뤄지며 STeP에 새로 학습할 policy loss는 없다. [§III-B](https://arxiv.org/pdf/2607.18580v3#page=3) · [§IV-B.1](https://arxiv.org/pdf/2607.18580v3#page=4)

### 이번에는 아래 서랍이 닫히지 않는다

Figure 5의 과제는 맨 아래 서랍을 닫는 일이다. 서랍 안에 케첩병이 있어 끝까지 밀리지 않는다. 첫 계획은 서랍을 닫는 데 15초를 배정한다. Gripper가 막 접근할 때도 서랍은 열려 있고 닫힘 조건의 robustness는 음수다. 이때마다 VLM을 부르면 정상적인 시도도 중단된다. 그래서 monitor는 계속 지켜야 하는 안전 조건이나 물체가 손에서 미끄러지는 등의 실패에만 임곗값 경보를 쓴다. 일반 목표는 충족하면 다음 단계로 넘어가고, 기한이 다 지나도 달성하지 못하면 상위 agent를 다시 부른다. 이 재호출을 *recall*이라고 한다. [§IV-B.2](https://arxiv.org/pdf/2607.18580v3#page=5)

서랍이 덜 닫힌 채로 15초가 지나자 monitor가 System 2를 다시 부른다. 서랍을 밀어도 닫힘 정도가 더는 변하지 않았던 구간이 실패 원인을 해석할 단서가 된다. Memory는 1초마다 영상, 관절과 gripper 위치, 임피던스, 현재 단계와 subtask 설명, robustness를 기록한다. System 2는 최근 기록을 직전 계획 및 조건식과 함께 받는다. 이력을 보면 서랍이 덜 닫힌 채 같은 위치에서 멈췄다는 사실을 알 수 있다. 새 장면에서 케첩병까지 본 agent는 병을 먼저 꺼내야겠다고 추론한다. [§IV-B.3](https://arxiv.org/pdf/2607.18580v3#page=5) · [§V-C](https://arxiv.org/pdf/2607.18580v3#page=7)

수정 계획에서는 0~15초에 병을 잡고 15~30초에 테이블에 내려놓은 뒤 30~45초에 서랍을 닫는다. 그림 속 로봇은 이 두 번째 시도에 성공했다. 처음의 15초는 계획이 자체적으로 배정한 시간이다. 지시문은 서랍을 닫으라고만 했다. 사용자가 직접 정해 준 마감을 놓쳤을 때도 이렇게 시간을 다시 배정해도 되는지는 이 사례로 판단할 수 없다. [Figure 5](https://arxiv.org/pdf/2607.18580v3#page=7)

{% assign drawer = page.figures[1] %}
{% include paper-figure.html figure=drawer lang="ko" %}

## 검증 결과

### 실행 이력을 함께 주면 몇 번이나 더 닫을까?

시뮬레이션에서 서랍을 처음 밀어 본 뒤 최대 세 번까지 recall을 허용하고 그래도 못 닫으면 실패로 셌다. 조건별로 20회씩 시험했다. 허용 횟수를 0회부터 3회까지 늘려 읽으면 Memory를 쓴 조건의 누적 성공은 0, 7, 9, 11회다. Memory를 뺐을 때는 1, 3, 4, 4회다. 따라서 Memory를 쓴 조건에서 세 번째 recall로 새로 성공한 시행은 두 건이다. 마지막 열에서 두 방법의 차이는 7건, 성공률로 35%p다. 이 ablation은 이력을 통째로 뺐으므로 영상, 로봇 상태, robustness 변화가 각각 얼마나 기여했는지는 분리하기 어렵다. [Figure 5와 §V-C](https://arxiv.org/pdf/2607.18580v3#page=7)

### 위반 비율이 같은 두 로봇은 과제도 비슷하게 끝냈을까?

저자들이 LIBERO를 확장해 만든 LIBERO-Constrained에는 공간 제약 23개, 논리 제약 8개, 시간 제약 11개, 복합 제약 7개 사례가 있다. 시간 제약의 한 예가 불을 켜고 적어도 4초를 기다린 뒤 다음 단계를 시작해 모카포트를 화구에 올리는 일이다. 일찍 움직여도 포트를 올리는 데 성공할 수 있어 한 시행에 task success와 위반이 동시에 기록될 수 있다. 기본 목표를 달성하고 제약을 모두 지켜야 safe success로 센다. Violation rate는 과제를 못 끝낸 시행까지 포함해 제약을 하나라도 어긴 비율이다. [Benchmark 구성](https://arxiv.org/pdf/2607.18580v3#page=5) · [Figure 4](https://arxiv.org/pdf/2607.18580v3#page=6)

| 시뮬레이션 전체 49개 사례 | Task success | Violation | Safe success |
| --- | ---: | ---: | ---: |
| SmolVLA | 35% | 53% | 14% |
| VLM-MPC-Cost | 27% | 55% | 20% |
| STeP | 88% | 20% | 80% |

복합 제약 7개 사례에서 SmolVLA와 STeP의 위반 비율은 모두 14%였다. SmolVLA는 과제를 하나도 끝내지 못했고 STeP의 safe success rate는 86%였다. 예를 들어 빨간 영역을 피하면서 크림치즈와 버터를 영문 이름의 알파벳 역순으로 바구니에 넣는 과제가 있다. 크림치즈를 먼저 넣고 버터를 넣어야 한다. 가만히 있어도 빨간 영역을 피할 수 있지만 두 물체는 테이블에 남는다. 실제로 SmolVLA가 어떤 움직임을 시도했는지는 이 점수만으로 알 수 없다. [Figure 4](https://arxiv.org/pdf/2607.18580v3#page=6)

VLM-MPC-Cost는 VLM과 predicate 목록, 모델 기반 제어 구조를 유지한다. VLM이 비용함수와 recall 임곗값을 직접 쓰고 이력에는 MPC 비용을 저장한다. STeP로 바꾸면 제약이 동작을 이끄는 방식과 실패 뒤에 남는 정보가 함께 달라진다. 이 baseline 대비 safe success rate 차이 60%p는 두 요소를 함께 바꾼 결과다.

위 표에서 SmolVLA의 위반 비율은 Figure 4와 [§V-B](https://arxiv.org/pdf/2607.18580v3#page=7)에 공통으로 제시된 53%를 따랐다. [서론](https://arxiv.org/pdf/2607.18580v3#page=2)에는 66%라고 적혀 있다. 사례별 반복 횟수는 논문에 명시되지 않았다.

{% assign benchmark = page.figures[2] %}
{% include paper-figure.html figure=benchmark lang="ko" %}

재현할 때는 두 가지 조건을 확인할 필요가 있다. 저자들이 [프로젝트 페이지에 갱신한 평가 목록](https://raaslab.org/projects/STeP/#benchmark)은 제약이 있는 과제 106개와 대조군 15개다. 여기서 다룬 80%는 논문의 49개 사례에서 나온 수치다. [공개 코드의 기본 설정](https://github.com/raaslab/STeP/blob/5d5e42f32963e3132ae7648465610557fac4d526/README.md#perception-privileged-vs-vision)은 시뮬레이터가 제공하는 물체 이름과 자세, 충돌 형상을 읽는다. 논문에 기술된 카메라 조건을 쓰려면 `--perception vision`을 선택해야 한다.

### 다른 과제와 실물에서도 차이가 이어질까?

| 환경과 과제 | 보고된 결과 |
| --- | --- |
| 시뮬레이션 · 기본 LIBERO | 4개 suite의 전체 task success rate는 STeP 82%, OpenVLA 77%, SmolVLA 87%, π₀.₅ 97%였다. [Table II](https://arxiv.org/pdf/2607.18580v3#page=6) |
| 시뮬레이션 · LIBERO-PRO | 위치를 바꾼 경우와 과제를 바꾼 경우 순으로 STeP의 성공률은 Spatial 73%와 69%, Object 85%와 89%, Goal 54%와 16%였다. Goal에서 과제를 바꿨을 때 CaP-Agent0은 17%였다. [Table III](https://arxiv.org/pdf/2607.18580v3#page=6) |
| 실물 UR3e · tabletop pick and place | VLM-MPC-Cost → STeP의 safe success rate는 금지 영역 회피 55% → 70%, 색상 분류 62% → 72%, 사람과 작업 공간 공유 50% → 67%, 깨지기 쉬운 물체 취급 30% → 75%였다. [Figure 3](https://arxiv.org/pdf/2607.18580v3#page=5) |

Table II와 Table III에서 저자가 직접 평가한 방법은 STeP다. 나머지는 기존 보고치이며 Table III의 비교군은 CaP-X에서 가져왔다. 저자들은 물체가 옮겨져도 현재 자세를 다시 추정하면 대응할 수 있지만 ‘열기’가 ‘켜기’로 바뀌면 planner가 선택해야 할 predicate 자체가 달라질 수 있다고 해석한다. 6개 조건 중 5개에서 STeP의 성공률이 가장 높지만, 이 비교로는 자세를 다시 추정하는 효과만 분리할 수 없다. 두 표 모두 rollout 횟수는 제시하지 않았다. [§V-A](https://arxiv.org/pdf/2607.18580v3#page=6)

실물 UR3e는 두 손가락 gripper를 썼다. Set-of-Mark로 물체를 식별하고 RealSense depth로 각 물체의 중심을 구해 로봇 좌표계로 옮겼다. 물체를 기준으로 한 grasp pose는 고정했다. 가장 큰 45%p 차이가 관찰된 실물 실험은 이처럼 시뮬레이션과 grasp를 정하는 절차가 다르다. 논문에는 실물 과제군별 시행 수와 오차 막대의 정의가 없다. [Figure 3과 실험 설정](https://arxiv.org/pdf/2607.18580v3#page=5)

{% assign hardware = page.figures[3] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

같은 동작이 여러 이유로 실패할 수 있는 과제라면 필자는 어떤 조건을 검사했는지, 그 조건의 여유가 어떻게 변했는지, 실패 순간 무엇이 보였는지를 함께 남기겠다. 저자들은 제어기가 짧은 미래만 예측해 일정이 밀렸을 때 따라잡기 어렵고, 정해진 skill 목록 때문에 선택할 수 있는 복구 동작도 제한된다고 지적한다. [§VII](https://arxiv.org/pdf/2607.18580v3#page=7)

**확인 제안.** 똑같이 서랍이 막힌 상태에서 영상과 로봇 이력, recall 허용 횟수를 고정하고 닫힘 조건의 변화 전체를 보여 주는 경우와 마지막 값만 보여 주는 경우를 비교한다. 병을 꺼낸 횟수와 서랍까지 닫은 횟수를 따로 세면 어느 단계에서 복구가 더 잘됐는지 알 수 있다.

### 관련 논문

- [Tripwire에서 agent가 동작을 중단할 규칙을 직접 고쳐 쓰는 방법](/paper/p/2611.27182/)
- [Encore에서 목표가 옮겨질 때의 국소 복구와 경로가 막힐 때의 replanning 비교](/paper/p/2611.04226/)
- [ASPIRE가 검증된 수정법을 다음 과제에 쓸 skill로 남기는 과정](/paper/p/2607.00272/)
