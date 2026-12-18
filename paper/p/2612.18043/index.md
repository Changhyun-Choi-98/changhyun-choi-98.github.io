---
layout: paper-brief
nav_exclude: true
section: paper
title: "Practice to Recover, Learn to Practice: Recursive Self-Improvement of Assembly Recovery through Real-to-Sim Practice"
description: "RePract uses laser scans to design robot assembly recovery practice. See why it beat direct recovery by 19.3 percentage points in simulation and where it lost."
paper_id: "arxiv:2612.18043"
permalink: /paper/p/2612.18043/
comment_id: "paper-2612.18043"
date: 2026-12-14
last_modified_at: 2026-12-18
published_on: 2026-12-11
language: en
comments: true
authors: ["Zhiling Chen", "Jingzhan Ge", "Guanxiang Jing", "Ruimin Chen", "Mohsen Imani", "Farhad Imani"]
affiliations: ["University of Connecticut", "University of California, Irvine"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18043v1
aliases: ["RePract"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18043v1
  - label: Project and robot videos
    url: https://repract.github.io/
summary: "RePract uses laser scans of misaligned parts to choose which assembly failures a robot should practice in simulation. Across six simulated tasks it finished 215 of 300 assemblies, compared with 157 for an agent that wrote recovery code on the spot."
summary_ko: "RePract는 부품이 얼마나 어긋났는지 레이저로 측정해 시뮬레이션에서 어떤 실패의 복구법을 연습할지 정한다. 시뮬레이션 6개 과제에서 조립 300건 중 215건에 성공했다. 실패를 보고 즉석에서 복구 코드를 작성한 방식은 157건에 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.failure-detection, contribution.method, artifact.policy, system.code-as-policy, agent.code-generation, agent.skill-library, agent.failure-recovery, goal.success-improvement, goal.precision]
featured_tags: [agent.failure-recovery, system.code-as-policy, task.assembly, transfer.real-to-sim, metric.recovery-rate]
conditions:
  - label: "RePract · Isaac Sim practice with three Opus 5.5 coding agents and separate validation states"
    source: "§§3.1–3.5, 4.2–4.4, Figs. 2 and 4, Table 8"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, evalenv.simulation, sim.isaac-sim, agent.tool-use, agent.self-verification, action.policy-code, mechanism.iterative-refinement, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.scene, dataunit.episode, task.assembly, robust.recovery-trial, exposure.held-out, metric.sample-count]
  - label: "RePract · two simulated xArm6 arms · six MuJoCo tasks, 50 held-out layouts each"
    source: "§§4.1–4.3, Table 1, Figs. 3–4, Appendix D.2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, task.grasping, task.regrasping, task.insertion, task.assembly, object.tight-tolerance, scenario.tabletop, robust.sensor-noise, robust.recovery-trial, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.force-torque, origin.estimated, use.policy-input]
      - [modality.depth, origin.simulated, use.verifier-input]
  - label: "CaP-Agent0 and ASPIRE · GPT-6 Astra and Opus 5.5 on the same six MuJoCo tasks"
    source: "§4.2, Table 1"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, action.policy-code, task.insertion, task.assembly, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "ASPIRE with Opus 5.5 direct recovery · code generated from the failure without recovery practice"
    source: "§4.2, Table 1"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, agent.failure-recovery, action.policy-code, task.insertion, task.assembly, exposure.held-out, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Gear Mesh Insertion · Frozen, Frequency-Only and Full RePract at shared recovery checkpoints"
    source: "Appendix B.1–B.2 and B.4, Tables 3, 4 and 6"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, evalenv.simulation, sim.mujoco, task.insertion, task.assembly, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.single-task-evaluation, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
  - label: "Gear Mesh Insertion · five new agents per generator, 20 practice episodes each"
    source: "Appendix B.3, Table 5"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, task.insertion, task.assembly, protocol.closed-loop-rollout, exposure.held-out, evalcoverage.single-task-evaluation, metric.sample-count, metric.success-rate, metric.recovery-rate]
  - label: "Post-release verifier comparison · program self-check, RGB-D and laser against true part pose"
    source: "Appendix C, Table 7"
    tags: [evalenv.simulation, sim.mujoco, role.verifier, probe.error-analysis, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, task.assembly, metric.pose-error]
    sensors:
      - [modality.rgb-d, origin.simulated, use.verifier-input]
      - [modality.depth, origin.simulated, use.verifier-input]
      - [origin.privileged, use.evaluation-only]
  - label: "RePract · physical xArm6 pair, G2 gripper, D435i cameras and Keyence LJ-X8200 · gear and cover, ten trials each"
    source: "§4.5, Table 2, Figs. 5 and 7, Appendix D.1 and project videos"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, task.regrasping, task.insertion, task.assembly, object.tight-tolerance, scenario.tabletop, transfer.real-to-sim, transfer.sim-to-real, datasource.real-world-data, collectionmethod.policy-rollouts, robust.recovery-trial, evalcoverage.multi-task-evaluation, metric.success-rate, release.demo-video]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.depth, origin.measured, use.verifier-input]
  - label: "CaP-Agent0 and ASPIRE · physical gear and cover assemblies with Opus 5.5"
    source: "§4.5 and Table 2"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, task.assembly, task.insertion, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.18043/images/practice-loop.webp
    alt:
      en: "RePract develops an assembly program, inspects its output, generates training scenes and chooses a recovery program for the next round."
      ko: "초기 조립 프로그램을 작성하고 검사 결과로 연습 장면을 만들어 다음 라운드에 쓸 복구 프로그램을 고르는 RePract의 구조."
    caption:
      en: "In step 3, the deployed system tests candidate simulators. The frozen assembly program then runs alone to leave the part where recovery would begin. Step 5 changes which scenes the next agents see."
      ko: "3단계에서 현재 배포한 프로그램으로 시뮬레이션 설정을 고른 뒤, 고정한 조립 코드만 실행해 복구가 시작될 순간을 저장한다. 5단계에서 다음 agent가 볼 장면의 분포를 바꾼다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.18043v1#page=4
  - image: /paper/p/2612.18043/images/laser-inspection.webp
    alt:
      en: "Two physical xArm6 robots, the laser measurement field and the settings that control scan coverage and spacing."
      ko: "실물 xArm6 두 대와 레이저 측정 영역, 스캔 범위와 간격을 결정하는 설정."
    caption:
      en: "The arm on the left scans the part after the gripper on the right withdraws. In panel c, narrowing the height range raises the maximum sampling frequency, so the profiler can measure more lines over the same travel."
      ko: "오른쪽 그리퍼가 물러나면 왼쪽 팔이 스캔한다. (c)에서 높이 측정 범위를 좁히면 최대 sampling frequency가 높아진다. 같은 속도로 쓸고 지나가면서 단면을 더 촘촘하게 잴 수 있다."
    locator: "Fig. 7 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.18043v1#page=15
  - image: /paper/p/2612.18043/images/physical-recovery.webp
    alt:
      en: "Four robot trials show a tilted cover, a cover resting on shaft tips, a tilted gear and a suspended gear before and after recovery."
      ko: "실물에서 커버가 기울거나 두 축 끝에 걸린 경우와 기어가 기울거나 떠 있는 경우의 복구 전후 모습."
    caption:
      en: "Read each row from the failed scan to verification. In the last two rows the robot regrips the gear in both cases, then either lays it flat for reinstallation or rotates it before lowering."
      ko: "각 행의 첫 검사부터 마지막 재검사까지 따라가 보자. 아래 두 행 모두 기어를 다시 잡지만, 한 번은 평평하게 놓았다가 다시 끼우고 다른 한 번은 돌려서 내린다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.18043v1#page=8
  - image: /paper/p/2612.18043/images/nominal-failures.webp
    alt:
      en: "A heat map separates nominal failures across six tasks by final pose, from near misses to toppled parts and missed grasps."
      ko: "초기 조립 프로그램이 실패한 여섯 과제에서 공차를 근소하게 넘긴 경우, 부품이 넘어진 경우, 파지 실패 등을 나눈 표."
    caption:
      en: "The color encodes the fraction of failures within each row. All 49 bearing failures were tilted or jammed, while 12 of 35 shaft failures involved a toppled or flipped part. These counts precede recovery."
      ko: "색이 진할수록 해당 과제의 실패에서 차지하는 비중이 높다. 복구 전에 베어링은 실패 49건 전부가 기울거나 걸렸고, 축은 35건 중 12건이 넘어지거나 뒤집혔다."
    locator: "Fig. 6 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.18043v1#page=12
---

## At a Glance

- **Problem.** A gear can look seated in a camera image while its teeth rest on top of another gear. Calling that a success keeps the failure out of future practice.
- **Contribution.** RePract inspects the released part with a laser, then uses the measured errors to build simulation exercises for a separate recovery program.
- **Novelty.** A practice state earns credit only when the new code learns to solve it and the corresponding failure becomes less frequent in deployment.
- **Evidence.** On six tasks practiced in Isaac Sim and tested in MuJoCo, success rose from 52.3% with direct recovery to 71.7% with RePract. The largest difference came from bearing insertion.
- **Limitation.** The physical tests cover two tasks after one practice round. A person reset the scene between trials.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### When should the gripper leave a part alone?

A robot lowers a cover over two shafts and opens the gripper. The cover may be flush with the housing, caught at an angle or resting on the shaft tips. All three outcomes can follow the same release command. The next useful action depends on where the cover settles after release. If it already fits, moving it again can ruin the assembly. [Physical examples, Fig. 5](https://arxiv.org/pdf/2612.18043v1#page=8)

RePract starts with the part and fixture CAD models, workstation calibration and a target pose relative to the fixture. The task specifies tolerances for lateral alignment, height and tilt. A coding agent writes a program to grasp, align, insert and release the part. It tests and revises the program in Isaac Sim, then freezes it. The paper calls this initial program **π₀**. Subsequent rounds change a separate recovery program and the generator that supplies its practice scenes. [§§3.1–3.2](https://arxiv.org/pdf/2612.18043v1#page=3)

Both programs use the same interface. In simulation they read 640 × 480 RGB-D images, robot state and contact forces estimated from joint torques. At 20 Hz the program can command Cartesian poses, straight moves guarded by a force threshold of up to 15 N, and gripper actions. The threshold tells the arm when to stop moving. The decision to accept the assembly comes later, when the gripper has withdrawn. [Robot interface, §4.1](https://arxiv.org/pdf/2612.18043v1#page=6)

On the physical workstation one six-axis xArm6 carries a G2 gripper with extended fingers and a wrist RealSense D435i. A second D435i looks down from above. The other xArm6 sweeps a Keyence LJ-X8200 laser line profiler over the assembly. The agent chooses a viewing pose and a measurement window that includes both the cover and the fixture surface used as a reference. Registering the scan to that geometry gives the cover’s lateral offset, seating height and tilt. [Hardware and scan configuration, Appendix D.1](https://arxiv.org/pdf/2612.18043v1#page=15)

{% assign inspection = page.figures[1] %}{% include paper-figure.html figure=inspection lang="en" %}

To confirm completion, every measured deviation must lie inside its tolerance by at least its 95% measurement error bound. For the cover, the lateral tolerance is 0.15 mm and the bound is 0.051 mm. That leaves a measured offset of at most **0.099 mm** for automatic clearance on this axis, by subtraction. An offset just inside the engineering tolerance can therefore trigger a recovery call. [Measurement uncertainty, Appendix C](https://arxiv.org/pdf/2612.18043v1#page=14)

The recovery program takes a fresh observation and checks for completion again. It should leave a finished part alone. In the physical shaft-tip example it lifts the cover off the tips, aligns the holes with the shafts and lowers the cover. After release the profiler scans again and the assembly passes. The gear examples show why a single retry motion would be inadequate. The robot lays a tilted gear flat before reinstalling it, but rotates a suspended gear before lowering it. [Execution, §3.4](https://arxiv.org/pdf/2612.18043v1#page=4) · [Real robot, §4.5](https://arxiv.org/pdf/2612.18043v1#page=8)

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="en" %}

The cost of an unnecessary correction appears in a separate simulation experiment. On 300 initial assemblies the program’s own check missed 42 of 165 failures. An RGB-D verifier with trajectories, logs and labeled examples missed eight. The laser missed none, but sent 21 of 135 good assemblies to recovery. Twenty stayed within tolerance.

In the remaining case the laser reported 1.77 mm of lateral error and 2.6° of tilt, while the true deviations were 0.26 mm and 0.19°. The recovery program tried to correct a part that already fit and moved it outside tolerance. The appendix leaves this particular task unnamed. [Table 7 and impact on recovery, Appendix C](https://arxiv.org/pdf/2612.18043v1#page=14)

### Choosing which failures to practice

On the first deployment only π₀ runs. In later rounds the selected recovery code runs whenever inspection cannot confirm completion. The system records images, scans, trajectories, gripper state and the final outcome. It keeps contact failures in which the grasp succeeded but the part still failed to seat. Observations during grasping and inspection help reconstruct the initial layout. RePract uses that layout twice, with different programs. [§§3.2–3.3 and Eq. 1](https://arxiv.org/pdf/2612.18043v1#page=3)

1. **Choose simulation settings.** Vary friction, gripper stiffness, contact offsets and camera errors. Run the currently deployed system, including its recovery code, from the same recorded layouts in each model. Count outcomes after successful grasps, including completed assemblies. Add a smoothing count to each class, normalize the counts and average the log probabilities of the observed failure classes over the failure records. Models that frequently reproduce those failures score higher.
2. **Save the instant before recovery.** In the selected models, perturb the starting layouts and run π₀ alone. Save part poses, robot and gripper states and simulator settings wherever recovery is needed. Running the entire deployed program here could erase the very state the new code needs to handle. [Scene generation, Fig. 2](https://arxiv.org/pdf/2612.18043v1#page=4)

The current recovery program attempts those scenes first. Unsolved states get priority, with more room for common failures. From round two onward, some solved states stay in the set to catch regressions. If a practice state starts with a finished assembly, disturbing it counts as a failed attempt. Three independent agents receive the same initial code, instructions, skill library, failure records, practice states and episode budget. Each episode tests one version on one state and supplies feedback for the next edit. [Practice protocol, §3.4](https://arxiv.org/pdf/2612.18043v1#page=4)

Each agent returns one program. The three candidates and the incumbent run on the same separate validation states. The best candidate replaces the incumbent only if it wins strictly more episodes. A tie leaves the deployed code intact. At the next round the selected program also revisits the previous practice set, so the generator can identify states the old code failed and the new code solves. [Selection and update, §3.5](https://arxiv.org/pdf/2612.18043v1#page=5)

For each newly solved state, **practice credit** is one minus the ratio of the new to the old smoothed deployment frequency of its failure class, clipped to the interval from zero to one. All other states get zero. For example, halving the frequency earns 0.5 for a newly solved state. An unchanged frequency earns zero. The generator averages credit within each simulation model and samples more settings near high-scoring ones. Remaining failure counts determine how many exercises each class gets. [Eq. 2](https://arxiv.org/pdf/2612.18043v1#page=5)

The search expands if no candidate model reproduces a recurring failure or if a simulated fix leaves the corresponding deployment failure rate unchanged or higher. For example, the allowed part friction range grows from 0.5–2.0 times nominal to 0.3–3.0 times nominal. Only the practice environment changes. [Table 8 and Appendix D.2](https://arxiv.org/pdf/2612.18043v1#page=16)

## Evidence

### Where the 58 extra successes came from

The authors combined Gear Mesh Insertion from NIST Assembly Task Board #1 with five gearbox tasks. The tightest clearance was 25 µm. Isaac Sim and MuJoCo share kinematics, geometry, calibration and CAD, but differ in contact solvers, actuation, friction and rendering. The agent sees observations and execution records, including laser measurements. MuJoCo keeps its parameters and internal state hidden. The evaluator uses the true pose after withdrawal to check lateral error, depth and orientation within 3,000 control steps, including recovery. [§4.1 and Table 1](https://arxiv.org/pdf/2612.18043v1#page=6)

All three columns below use Opus 5.5. [ASPIRE’s skill library](/paper/p/2607.00272/) stores verified code repairs for later use. In this study ASPIRE developed the initial assembly program on 15 simulated layouts. The direct recovery variant also let Opus write a fix from the observed failure. RePract added recovery practice, collecting feedback from ten MuJoCo episodes per round and selecting code on 16 separate Isaac Sim states. Each final layout was held out from development and attempted once per method. [Baselines and protocol, §4.2](https://arxiv.org/pdf/2612.18043v1#page=6)

| MuJoCo task · 50 layouts each | ASPIRE | ASPIRE + direct recovery | RePract |
| --- | ---: | ---: | ---: |
| Gear mesh | 37 | 40 | 43 |
| Bearing | 1 | 5 | 45 |
| Bushing | 33 | 34 | 37 |
| Shaft | 15 | 23 | 22 |
| Dual-shaft cover | 26 | 27 | 44 |
| Retainer plate | 23 | 28 | 24 |
| [Total, Table 1](https://arxiv.org/pdf/2612.18043v1#page=6) | 135/300 | 157/300 | 215/300 |

The gain over direct recovery is 58/300, or **19.3 percentage points** using the counts before rounding. Bearing insertion accounts for 40 of those extra successes. All 49 nominal bearing failures involved tilting or jamming. Shaft insertion posed a different problem. Of 35 initial failures, 12 shafts toppled or flipped, eight landed off target and four were never picked up. Direct recovery finished one more shaft and four more plates than RePract. The distribution helps explain where a program specialized for parts already at the target might help. [Failure categories, Appendix A](https://arxiv.org/pdf/2612.18043v1#page=11)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="en" %}

### Does changing the practice generator help?

With π₀ fixed, overall success rose from 45.0% to 63.0%, 66.0% and 71.7% over three rounds. More practice and different practice both enter that comparison. Appendix B isolates the generator on Gear Mesh Insertion. Each variant uses three independent agents with the same underlying model, instructions, skill library, deployment feedback and practice budget within a round. All start round two with the same first-round program. [Fig. 4A](https://arxiv.org/pdf/2612.18043v1#page=7) · [Controls, Appendix B.1](https://arxiv.org/pdf/2612.18043v1#page=11)

Frozen keeps its simulation settings and failure quotas. Frequency-Only changes the quotas. Both produced only gears lying flat, which the starting code already handled. Changing quotas cannot supply a gear stuck on tooth tips if the simulator never produces one. In round three RePract supplied five level gears on tooth tips, seven partially inserted gears and four inverted gears. It reconstructed those last four from deployment depth observations because even its new simulation models failed to produce them. [Table 3](https://arxiv.org/pdf/2612.18043v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.18043v1#page=13)

The initial program alone assembled 37 gears in 50 trials. In round three all variants started from the previous RePract program, and the full generator recovered six of the 13 nominal failures versus five for each alternative. Adding those recoveries to the original 37 successes gives 43/50 versus 42/50 overall, a difference of two percentage points. In round two the counts had been five versus three recoveries. The two alternatives also inherit RePract’s second-round progress. Each comparison therefore measures one more round of practice from a shared starting point. [Table 6](https://arxiv.org/pdf/2612.18043v1#page=14)

A separate test gave five new agents per generator 20 practice episodes each, without previous recovery code. Each agent faced the same five held-out tooth-tip failures and four inverted gears. Switching from first-round to third-round exercises raised tooth-tip recoveries from 2/25 to 16/25 across agents. Inverted gears improved only from 0/20 to 1/20. The best new candidate scored 43/50, but validation selected a program that scored 39/50. The difference shows how much the choice of program can matter even with the same generator. [New agents, Table 5](https://arxiv.org/pdf/2612.18043v1#page=13)

### Back on the physical workstation after one round of practice

The authors collected physical failures, practiced in simulation and returned the updated code to the xArm6 cell. Each method used Opus 5.5 on ten randomly sampled layouts per task. The hardware comparison includes plain ASPIRE. RePract gained 60 percentage points over ASPIRE on gears and 90 on covers. With only ten trials per task, each outcome accounts for ten points. The direct recovery variant appears only in the simulation table. [Physical protocol, §4.5](https://arxiv.org/pdf/2612.18043v1#page=8)

| Physical task · laser inspection for RePract | CaP-Agent0 | ASPIRE | [RePract, Table 2](https://arxiv.org/pdf/2612.18043v1#page=7) |
| --- | ---: | ---: | ---: |
| Gear Mesh Insertion | 0/10 | 2/10 | 8/10 |
| Dual-Shaft Cover Assembly | 0/10 | 1/10 | 10/10 |

## Further Analysis

The 21 false alarms suggest that a robot using conservative inspection should practice leaving finished parts alone as well as repairing failures. [Appendix C](https://arxiv.org/pdf/2612.18043v1#page=14)

**Limitation (authors).** A dropped or inverted part may require revising the initial assembly program as well, and the physical trials still need manual resets. [§5](https://arxiv.org/pdf/2612.18043v1#page=9)

**Proposed check.** With the same candidates and validation budget, compare selection by total successes with a rule that first excludes candidates that spoil finished assemblies. Count both rescued failures and lost successes on fresh layouts.

### Related Papers

- [How Code as DAgger simulates mistakes to collect recovery data](/paper/p/2612.10332/)
- [How CodeScaff converts imperfect code into recovery demonstrations](/paper/p/2612.16912/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 카메라에는 기어가 제대로 끼워진 듯 보여도 톱니 끝끼리 맞닿아 기어가 떠 있을 수 있다. 이 상태를 성공으로 판정하면 다음 연습에서 해당 실패가 빠진다.
- **기여.** RePract는 그리퍼가 부품을 놓은 뒤 레이저로 어긋난 정도를 잰다. 이 측정값으로 시뮬레이션에 연습 장면을 만들고 별도의 복구 프로그램을 개선한다.
- **핵심 설계.** 새 코드가 이전에 풀지 못했던 장면을 해결하고, 배포 환경에서도 같은 유형의 실패가 줄어야 그 연습 장면에 점수를 준다.
- **검증.** Isaac Sim에서 연습하고 MuJoCo에서 평가한 6개 과제의 성공률은 즉석 복구 방식이 52.3%, RePract가 71.7%였다. 베어링 삽입에서 차이가 가장 컸다.
- **한계.** 실물에서는 두 과제에서 한 라운드 연습한 결과를 평가했다. 매 시행 사이에 사람이 부품을 다시 배치했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 언제 부품에서 손을 떼야 할까

로봇이 두 축 위로 커버를 내리고 그리퍼를 연다. 커버가 하우징에 밀착될 수도 있고, 비스듬하게 끼거나 두 축 끝에 걸쳐 있을 수도 있다. 그리퍼를 여는 명령이 같아도 결과는 이렇게 달라질 수 있다. 다음에 무엇을 해야 하는지는 손을 뗀 뒤 커버가 어디에 멈췄는지에 달려 있다. 이미 제대로 끼워진 커버라면 한 번 더 건드리는 동작이 오히려 조립을 망칠 수 있다. [실물 복구 사례, Fig. 5](https://arxiv.org/pdf/2612.18043v1#page=8)

RePract를 쓰려면 먼저 부품과 고정구의 CAD, 작업대의 calibration 정보, 고정구를 기준으로 한 부품의 목표 pose가 필요하다. 과제마다 옆으로 어긋난 거리, 안착 높이, 기울기에 허용할 오차도 정한다. Coding agent가 부품을 잡고 정렬해 끼운 뒤 놓는 프로그램을 작성하고 Isaac Sim에서 실행하며 수정한다. 여기까지 만든 초기 조립 프로그램을 논문은 **π₀**라고 부른다. 이후에는 π₀를 고정한 채 별도의 복구 프로그램과 연습 장면을 만드는 generator를 수정한다. [§§3.1–3.2](https://arxiv.org/pdf/2612.18043v1#page=3)

두 프로그램은 같은 관측과 제어 인터페이스를 쓴다. 시뮬레이션에서 입력은 640 × 480 RGB-D 영상, 로봇 상태, 관절 토크로 추정한 접촉력이다. 프로그램은 20 Hz로 목표 Cartesian pose나 그리퍼 개폐 명령을 보낸다. 직선 이동을 명령할 때는 이동을 멈출 접촉력의 임계값을 최대 15 N까지 설정할 수 있다. 조립이 끝났는지는 그리퍼가 부품을 놓고 물러난 뒤에 검사한다. [로봇 인터페이스, §4.1](https://arxiv.org/pdf/2612.18043v1#page=6)

실물 작업대에는 6축 로봇 xArm6 두 대가 있다. 조립하는 팔에는 손가락을 길게 연장한 G2 그리퍼와 손목 카메라 RealSense D435i를 달았다. 다른 D435i 한 대가 위에서 작업대 전체를 본다. 검사하는 팔은 Keyence LJ-X8200 레이저 프로파일러로 조립 부위를 훑는다. 프로파일러는 레이저를 선으로 쏘고 그 선을 따라 표면의 높이를 측정하는 장치다. Agent는 커버와 기준이 될 고정구 표면이 모두 측정 범위에 들어오도록 센서의 pose와 측정 구간을 정한다. 스캔 결과를 기준 형상에 맞추면 커버가 옆으로 얼마나 어긋났는지, 어느 높이에 멈췄는지, 얼마나 기울었는지 구할 수 있다. [실물 장비와 스캔 설정, 부록 D.1](https://arxiv.org/pdf/2612.18043v1#page=15)

{% assign inspection = page.figures[1] %}{% include paper-figure.html figure=inspection lang="ko" %}

조립 완료 판정을 받으려면 모든 측정값이 공차 안에 들어오면서 공차 경계까지 95% 측정 오차 한계만큼 여유가 있어야 한다. 커버의 경우 옆으로 어긋나도 되는 거리는 0.15 mm이고, 이 방향의 측정 오차 한계는 0.051 mm다. 두 값을 빼면 이 항목에서 자동으로 통과할 수 있는 측정값은 최대 **0.099 mm**다(필자의 계산). 부품이 설계 공차를 가까스로 만족해도 검사 단계에서 복구 프로그램을 부를 수 있다는 뜻이다. [측정 불확실성, 부록 C](https://arxiv.org/pdf/2612.18043v1#page=14)

호출을 받은 복구 프로그램은 새로 관측해 조립이 끝났는지 다시 확인한다. 이미 잘 끼워진 부품은 그대로 둬야 한다. 두 축 끝에 커버가 걸친 실물 예시에서는 커버를 들어 올린 뒤 구멍을 축에 맞춰 다시 내린다. 그리퍼가 커버를 놓고 레이저로 다시 검사하자 이번에는 통과했다. 기어의 두 사례를 보면 실패할 때마다 같은 동작을 반복하기 어려운 이유가 더 분명하다. 비스듬하게 걸린 기어는 다시 잡아 평평하게 내려놓았다가 재조립한다. 기어가 떠 있으면 다시 잡은 뒤 돌려서 내린다. [복구 실행, §3.4](https://arxiv.org/pdf/2612.18043v1#page=4) · [실물 예시, §4.5](https://arxiv.org/pdf/2612.18043v1#page=8)

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="ko" %}

불필요한 교정 동작이 어떤 결과를 낳는지는 별도의 시뮬레이션 실험에서 드러난다. 초기 조립 300건 중 실패한 165건을 놓고 보면 프로그램 자체 검사는 42건을 놓쳤다. RGB-D 영상에 로봇 궤적, 실행 로그, 정답을 표시한 예시까지 받은 verifier는 8건을 놓쳤다. 레이저 검사는 실패를 전부 잡아냈지만 성공한 135건 중 21건도 복구 프로그램으로 보냈다. 이 중 20건은 복구 후에도 공차를 만족했다.

나머지 한 건에서는 레이저가 측면 오차를 1.77 mm, 기울기를 2.6°로 보고했는데 시뮬레이터의 참값은 각각 0.26 mm와 0.19°였다. 복구 프로그램은 이미 잘 끼워진 부품의 위치를 바로잡으려다 부품을 공차 밖으로 밀어냈다. 저자들은 이 한 건이 어떤 과제였는지 따로 밝히지 않았다. [Table 7과 복구 실행 분석, 부록 C](https://arxiv.org/pdf/2612.18043v1#page=14)

### 이번에 실패한 조립을 다음 연습에 쓰는 법

첫 배포에서는 π₀만 실행한다. 그다음부터는 검사로 조립 완료를 확인할 수 없을 때 직전 라운드에서 선정한 복구 코드를 부른다. 영상과 스캔 결과, 로봇 궤적, 그리퍼 상태, 최종 판정은 매번 남긴다. 이 중 부품을 잡는 데 성공했지만 끝내 제자리에 끼우지 못한 사례를 모은다. 잡을 당시의 관측과 검사 결과를 바탕으로 시도하기 전 부품과 고정구의 위치를 추정한다. 이렇게 구한 초기 배치를 두 번 쓰는데, 각 단계에서 실행하는 프로그램이 다르다. [§§3.2–3.3과 식 1](https://arxiv.org/pdf/2612.18043v1#page=3)

1. **실패를 잘 재현하는 시뮬레이션 설정을 고른다.** 마찰, 그리퍼 강성, 접촉 오프셋, 카메라 오차 등을 바꿔 여러 모델을 만든다. 각 모델에서 같은 초기 배치로 시작해 복구 코드까지 포함한 현재 배포 프로그램을 실행한다. 파지에 성공한 시행을 대상으로 조립 완료와 각 실패 유형이 나온 횟수를 센다. 유형별 횟수에 같은 값을 더해 확률이 0이 되는 것을 막고, 전체 합으로 나눠 확률을 구한다. 이어서 수집한 실패 기록마다 해당 유형의 로그 확률을 찾아 평균한다. 기록에 자주 등장한 실패를 재현하는 모델일수록 높은 점수를 받는다.
2. **복구를 시작할 순간을 저장한다.** 높은 점수를 받은 모델에서는 초기 배치를 조금씩 바꿔 가며 π₀만 실행한다. 복구가 필요한 시점의 부품 pose, 로봇과 그리퍼 상태, 시뮬레이션 설정을 저장한다. 이 단계에서 기존 복구 코드까지 실행해 버리면 새 코드가 처리해야 할 장면이 이미 사라질 수 있다. [연습 장면 생성, Fig. 2](https://arxiv.org/pdf/2612.18043v1#page=4)

현재 복구 프로그램으로 저장한 장면을 먼저 풀어 본다. 아직 해결하지 못한 장면을 우선 배정하되, 자주 발생한 실패 유형에 연습 기회를 더 많이 준다. 두 번째 라운드부터는 이전에 해결한 장면도 일부 남겨서 코드를 고친 뒤 예전 능력을 잃었는지 확인한다. 조립이 이미 끝난 장면도 필요에 따라 포함하고, 부품을 건드려 조립을 망치면 실패로 센다.

독립된 coding agent 세 개가 같은 초기 코드, 지시문, skill library, 실패 기록, 연습 장면을 받는다. 각자에게 주어진 연습 횟수도 같다. 한 episode에서는 코드 한 버전을 한 상태에서 시험한다. Agent는 그 실행 결과를 보고 다음 버전을 작성하고, 예산 안에서 수정을 거듭한 뒤 최종 후보를 하나씩 낸다. [연습 과정, §3.4](https://arxiv.org/pdf/2612.18043v1#page=4)

세 후보와 기존 프로그램을 모두 연습과 분리해 둔 같은 검증 상태에서 시험한다. 후보 중 가장 많이 성공한 코드도 기존 프로그램보다 성공 횟수가 많아야 채택된다. 동률이면 기존 코드를 유지한다. 다음 라운드가 시작되면 선정된 프로그램으로 직전 연습 장면을 다시 풀어 본다. 여기서 이전 코드로는 실패했지만 새 코드로는 성공한 장면을 가려낸다. [후보 선정과 갱신, §3.5](https://arxiv.org/pdf/2612.18043v1#page=5)

저자들은 그 장면이 얼마나 유용했는지 나타내는 점수를 **practice credit**이라고 부른다. 우선 각 라운드의 배포 시행 중 해당 유형으로 실패한 비율을 구하고 smoothing을 적용한다. 새로 해결한 장면에 대해서는 이번 실패율을 이전 실패율로 나눈 뒤 1에서 빼고 결과를 0과 1 사이로 제한한다. 나머지 장면의 점수는 0이다. 예를 들어 새 코드가 해결한 장면이라도 배포 환경에서 같은 유형의 실패율이 절반으로 줄면 0.5점, 그대로면 0점이다. 시뮬레이션 모델마다 자신이 만든 장면의 점수를 평균해 점수가 높은 설정 주변에서 후보를 더 많이 뽑는다. 유형별 연습 횟수는 배포 후 남아 있는 각 실패 유형의 발생 건수로 정한다. [식 2](https://arxiv.org/pdf/2612.18043v1#page=5)

배포할 때마다 겪는 실패를 어느 후보 모델로도 재현하지 못하거나, 시뮬레이션에서 복구법을 익혔는데도 배포 후 같은 실패가 줄지 않으면 탐색 범위를 넓힌다. 가령 부품 마찰을 기본값의 0.5–2.0배 안에서 바꾸다가 0.3–3.0배까지 허용한다. 이렇게 바뀌는 쪽은 연습 환경이다. 평가에 쓰는 환경의 물리 설정은 유지한다. [Table 8과 부록 D.2](https://arxiv.org/pdf/2612.18043v1#page=16)

## 검증 결과

### 추가로 성공한 58건은 어디서 나왔나

저자들은 NIST Assembly Task Board #1의 기어 맞물림 과제에 직접 설계한 기어박스의 조립 과제 다섯 개를 더했다. 부품 간 틈새가 가장 좁은 곳은 25 µm에 불과하다. 연습에 쓰는 Isaac Sim과 평가에 쓰는 MuJoCo는 로봇 기구학, 작업대 형상, 카메라 보정값, CAD를 공유한다. 두 시뮬레이터는 접촉력을 계산하는 방식, 구동 모델, 마찰 설정, 렌더링이 다르다. Agent는 레이저 측정값을 포함한 관측과 실행 기록을 받는다. 연구진은 MuJoCo 내부 상태와 물리 파라미터를 agent에게 공개하지 않았다. 채점할 때는 그리퍼가 물러난 뒤 부품의 실제 pose로 측면 오차, 삽입 깊이, 방향이 모두 공차를 만족하는지 본다. 한 시행에서 허용한 제어 횟수는 복구 동작을 합쳐 최대 3,000회다. [§4.1과 Table 1](https://arxiv.org/pdf/2612.18043v1#page=6)

아래 표는 모두 Opus 5.5를 쓴 조건이다. [ASPIRE의 skill library](/paper/p/2607.00272/)는 실행으로 검증한 코드 수정법을 저장해 다음 프로그램을 작성할 때 다시 활용한다. 이번 연구에서 ASPIRE는 시뮬레이션의 초기 배치 15개로 조립 프로그램을 개발했다. 여기에 즉석 복구를 추가한 비교군에서는 Opus가 실패 상태를 보고 바로 복구 코드를 작성했다. RePract는 복구 연습까지 수행했다. 매 라운드 MuJoCo에서 10회 실행해 피드백을 모으고, 별도로 남겨 둔 Isaac Sim의 16개 상태에서 코드를 골랐다. 최종 평가용 배치는 개발에서 제외하고 모든 방법을 같은 배치에서 한 번씩 시험했다. [비교군과 평가 절차, §4.2](https://arxiv.org/pdf/2612.18043v1#page=6)

| MuJoCo 과제별 50회 중 성공 횟수 | ASPIRE | ASPIRE + 즉석 복구 | RePract |
| --- | ---: | ---: | ---: |
| 기어 맞물림 | 37 | 40 | 43 |
| 베어링 삽입 | 1 | 5 | 45 |
| 부싱 삽입 | 33 | 34 | 37 |
| 축 삽입 | 15 | 23 | 22 |
| 두 축에 커버 조립 | 26 | 27 | 44 |
| 고정판 조립 | 23 | 28 | 24 |
| [합계, Table 1](https://arxiv.org/pdf/2612.18043v1#page=6) | 135/300 | 157/300 | 215/300 |

즉석 복구 방식과의 차이는 300건 중 58건이다. 반올림하기 전의 성공 횟수로 계산하면 **19.3%p**다. 이 가운데 40건이 베어링 삽입에서 나왔다. 초기 조립 프로그램이 베어링을 끼우다 실패한 49건은 모두 부품이 기울거나 걸린 경우였다. 축 삽입에서는 실패 양상이 달랐다. 실패한 35건 중 12건은 축이 넘어지거나 뒤집혔고 8건은 목표 지점에서 벗어났으며 4건은 집는 데 실패했다. 축과 고정판에서는 즉석 복구 쪽이 각각 한 건과 네 건 더 성공했다. 부품이 이미 목표 위치까지 도달했을 때의 복구에 특화된 프로그램이 어느 과제에 유리한지 짐작할 수 있는 분포다. [실패 유형 분류, 부록 A](https://arxiv.org/pdf/2612.18043v1#page=11)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="ko" %}

### 연습 장면을 만드는 방법을 바꾼 효과는 얼마나 될까

π₀를 고정하고 세 라운드를 거치는 동안 전체 성공률은 45.0%에서 63.0%, 66.0%, 71.7%로 올랐다. 이 비교에는 연습 횟수가 늘어난 효과와 연습 내용이 달라진 효과가 함께 들어 있다. 부록 B에서는 기어 맞물림 과제에서 generator가 미치는 영향을 따로 살폈다. 세 방식 모두 독립된 coding agent 세 개를 썼고 각 라운드에서 기반 모델, 지시문, skill library, 배포 피드백, 연습 예산을 맞췄다. 두 번째 라운드의 출발점은 첫 라운드에서 선정한 동일한 프로그램이었다. [Fig. 4A](https://arxiv.org/pdf/2612.18043v1#page=7) · [비교 조건, 부록 B.1](https://arxiv.org/pdf/2612.18043v1#page=11)

Frozen은 시뮬레이션 설정과 유형별 연습 할당량을 모두 고정한다. Frequency-Only는 할당량만 바꾼다. 두 방식이 만들어 낸 장면에는 기어가 바닥에 평평하게 놓인 경우만 있었다. 시작할 때 받은 코드로 이미 해결할 수 있는 장면이다. 시뮬레이터가 톱니 끝에 기어가 걸린 상태를 만들지 못하면 그 유형을 더 많이 연습하도록 할당량을 바꿔도 소용이 없다.

세 번째 라운드에서 RePract는 기어가 수평으로 톱니 끝에 걸린 장면 5개, 일부만 끼워진 장면 7개, 뒤집힌 장면 4개를 제공했다. 마지막 4개는 새 시뮬레이션 설정으로도 재현할 수 없어서 배포 환경에서 기록한 depth 관측으로 재구성했다. [Table 3](https://arxiv.org/pdf/2612.18043v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.18043v1#page=13)

초기 조립 프로그램만으로는 기어 50개 중 37개를 제대로 끼웠다. 세 번째 라운드에서는 세 방식 모두 직전 RePract 코드에서 출발했고, 초기 조립 실패 13건 중 RePract는 6건을, 두 비교군은 각각 5건을 복구했다. 첫 시도에서 성공한 37건을 더하면 전체 성공 횟수는 50건 중 43건과 42건으로 2%p 차이다. 두 번째 라운드에서 복구한 횟수는 5건과 3건이었다. 두 비교군도 RePract가 두 번째 라운드에서 개선한 코드를 물려받았다. 따라서 각 라운드의 차이는 같은 코드에서 한 차례 더 연습할 때 generator를 바꾼 효과로 해석해야 한다. [Table 6](https://arxiv.org/pdf/2612.18043v1#page=14)

별도 실험에서는 generator마다 새 agent 다섯 개가 기존 복구 코드 없이 각자 20회씩 연습했다. 평가할 때는 모든 agent가 똑같이 톱니 끝에 걸린 기어 5건과 뒤집힌 기어 4건을 포함한 사례를 풀었다. 첫 라운드의 연습 장면을 세 번째 라운드의 장면으로 바꾸자 다섯 agent를 합쳐 톱니 끝에 걸린 기어를 복구한 횟수가 25건 중 2건에서 16건으로 늘었다. 반면 뒤집힌 기어의 복구는 20건 중 0건에서 1건으로 늘어나는 데 그쳤다. 새 연습 장면으로 만든 후보 중 최종 평가에서 가장 잘한 코드는 50건 중 43건에 성공했지만, 검증에서 실제로 선정한 코드는 39건에 성공했다. 같은 generator를 쓰더라도 어떤 후보를 고르는지에 따라 최종 성과가 달라질 수 있다. [새 agent 비교, Table 5](https://arxiv.org/pdf/2612.18043v1#page=13)

### 실물에서는 한 라운드 연습 후 평가했다

실물에서 실패 기록을 모은 뒤 시뮬레이션에서 복구를 연습하고 수정된 코드를 xArm6에 다시 적용했다. 모두 Opus 5.5를 사용했고 과제마다 무작위 초기 배치 10개로 평가했다. 실물 표에서 RePract의 성공률은 기본 ASPIRE보다 기어에서 60%p, 커버에서 90%p 높았다. 과제당 10회라서 한 번의 결과가 10%p를 차지한다. 즉석 복구를 추가한 조건은 시뮬레이션에서만 비교했다. [실물 평가 절차, §4.5](https://arxiv.org/pdf/2612.18043v1#page=8)

| 실물 과제 · RePract는 레이저 검사 사용 | CaP-Agent0 | ASPIRE | [RePract, Table 2](https://arxiv.org/pdf/2612.18043v1#page=7) |
| --- | ---: | ---: | ---: |
| 기어 맞물림 | 0/10 | 2/10 | 8/10 |
| 두 축에 커버 조립 | 0/10 | 1/10 | 10/10 |

## 추가 분석

레이저 검사가 불필요하게 복구를 호출한 21건을 보면, 조립 완료를 보수적으로 판정할수록 이미 조립을 마친 부품을 그대로 두는 연습도 중요해진다. [부록 C](https://arxiv.org/pdf/2612.18043v1#page=14)

**한계(저자).** 떨어지거나 뒤집힌 부품까지 처리하려면 초기 조립 프로그램도 개선해야 할 수 있으며, 실물에서는 여전히 사람이 다음 시행을 준비해야 한다. [§5](https://arxiv.org/pdf/2612.18043v1#page=9)

**확인 제안.** 후보와 검증 예산을 고정하고 전체 성공 횟수로 코드를 고르는 방식과 기존 성공을 망친 후보를 먼저 제외하는 방식을 비교해 보자. 새 배치에서는 복구 덕분에 성공한 건수와 복구 때문에 실패한 건수를 함께 센다.

### 관련 논문

- [Code as DAgger가 실수를 모사해 복구 시연을 수집하는 과정](/paper/p/2612.10332/)
- [CodeScaff가 불완전한 코드로 복구 시연을 만드는 과정](/paper/p/2612.16912/)
