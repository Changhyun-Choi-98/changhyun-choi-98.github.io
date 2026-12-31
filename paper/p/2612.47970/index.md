---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboMurphy: Benchmarking Closed-Loop Recovery of Robot-Use Agents under Chained Physical Traps"
description: "In RoboMurphy’s paired simulations, GPT-6.3 Astra solved 96 of 101 ordinary tasks and 73 with physical traps. Why did a rolling cylinder defeat it?"
paper_id: arxiv:2612.47970
permalink: /paper/p/2612.47970/
comment_id: paper-2612.47970
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Zhiquan Wu", "Kaining Ying", "Guanglu Wan", "Jie Hu", "Henghui Ding"]
affiliations: ["Fudan University", "Meituan"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.47970v1
aliases: ["RoboMurphy"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.47970v1
summary: "GPT-6.3 Astra completed 96 of 101 simulated tasks with the obstacles removed and 73 with them in place. On one workbench it unlocked a drawer and found a wedge, but the cylinder kept rolling."
summary_ko: "GPT-6.3 Astra는 시뮬레이션 과제 101개 중 장애물을 없애면 96개, 그대로 두면 73개를 끝냈다. 한 작업대에서는 서랍의 잠금을 풀고 쐐기까지 찾아냈는데도 원통이 계속 굴렀다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.embodied-ai, topic.failure-detection, contribution.benchmark, contribution.audit, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.taxonomy, goal.robustness]
featured_tags: [contribution.benchmark, system.rua, agent.failure-recovery, armcount.bimanual, statistics.paired-trials]
conditions:
  - label: "RoboMurphy · 101 goals in 202 simulated scenes · one to four linked traps and their Normal controls"
    source: "§§3.1–3.2, Fig. 2, Table 2, Appendices A and E, pp. 4–6, 17, 21–23"
    tags: [resourcerole.introduced, evalenv.simulation, sim.isaac-sim, sim.physx, embodiment.fixed-base-arm, armcount.bimanual, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, object.rigid-object, object.articulated-object, object.partial-observability, object.tight-tolerance, task.grasping, task.pick-and-place, task.tool-use, task.button-pressing, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, datasource.simulation-data, dataunit.scene, alignment.paired, annotation.language-instruction, repro.environment-spec]
  - label: "Scripted reference controllers · 101 Trap and 101 Normal solutions with the same dual-arm physics"
    source: "§3.3, Tables 2–3, Appendix A, pp. 6, 8, 17"
    tags: [methodrole.baseline, role.controller, evalenv.simulation, sim.isaac-sim, sim.physx, armcount.bimanual, armmodel.franka-panda, eef.parallel-gripper, collectionmethod.scripted-collection, datasource.simulation-data, dataunit.trajectory, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "GPT-6.3 Astra, GPT-6.2 Astra and GPT-6.2 Sol in Codex and DeepSeek-V4.1-Flash in Claude Code · 101 pairs each"
    source: "§4, Tables 3–4, Figs. 3–6, Appendix D and Table 7, pp. 6–11, 20, 24"
    tags: [methodrole.baseline, modelscope.generalist-model, family.vlm, system.rua, agent.tool-use, agent.replanning, agent.failure-recovery, modality.language, cameraview.multi-view, evalenv.simulation, sim.isaac-sim, sim.physx, embodiment.fixed-base-arm, armcount.bimanual, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, action.cartesian-delta, action.joint-position, action.gripper-command, frame.world-frame, execution.closed-loop, scenario.tabletop, scenario.multi-stage, trainstage.training-free, exposure.zero-shot, collectionmethod.policy-rollouts, dataunit.episode, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, robust.recovery-trial, statistics.paired-trials, probe.counterfactual-test, probe.error-analysis, auditoutcome.performance-gap, auditoutcome.failure-mode, metric.success-rate, metric.task-score, metric.recovery-rate, repro.seeds]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Kimi-K3.1-Pro in Claude Code · partial coverage of 36 Trap and 42 Normal episodes, 35 pairs"
    source: "§4, Tables 3–4 and Appendix D, pp. 6–8, 20"
    tags: [methodrole.baseline, family.vlm, system.rua, agent.tool-use, agent.replanning, agent.failure-recovery, evalenv.simulation, sim.isaac-sim, sim.physx, armcount.bimanual, armmodel.franka-panda, eef.parallel-gripper, modality.language, cameraview.multi-view, action.cartesian-delta, action.joint-position, action.gripper-command, frame.world-frame, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, probe.counterfactual-test, robust.recovery-trial, metric.success-rate, metric.task-score, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Shortcut checks · revisions to 43 tasks and GPT-6.2 Sol retest on 15"
    source: "§3.3, §5.4 and Appendix C, Table 5, pp. 6, 11, 19"
    tags: [evalenv.simulation, sim.isaac-sim, sim.physx, system.rua, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, audittarget.benchmark-audit, audittarget.evaluator-audit, issue.metric-validity, probe.re-evaluation, auditoutcome.failure-mode, metric.success-rate, metric.task-score]
  - label: "Offline replays of failed agent finishes · evaluate the two-second settling rule"
    source: "Appendix C, p. 19"
    tags: [evalenv.offline-replay, datasource.simulation-data, dataunit.trajectory, protocol.offline-evaluation, audittarget.protocol-audit, issue.metric-validity, probe.re-evaluation, auditoutcome.sensitivity]
figures:
  - image: /paper/p/2612.47970/images/paired-control.png
    alt:
      en: "Two Panda arms, the three views returned to the agent and two placements of a red block relative to the grippers."
      ko: "Panda 양팔과 agent가 받는 세 시점의 영상, gripper가 닿는 거리 안팎에 놓인 빨간 블록."
    caption:
      en: "Follow the motor command and the returning observation in (a). In (b) the red block moves out of reach on the left. The green tray remains the destination in both scenes."
      ko: "(a)에서 로봇으로 가는 명령과 돌아오는 관측을 따라가자. (b) 왼쪽에서는 빨간 블록이 손이 닿지 않는 곳에 있다. 두 장면 모두 목적지는 초록색 쟁반이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.47970v1#page=4
  - image: /paper/p/2612.47970/images/four-pro-traces.png
    alt:
      en: "Six front-camera frames per task show two successful deliveries, a rolling cylinder and a box caught in an opening."
      ko: "두 차례의 운반 성공과 구르는 원통, 틈에 걸린 상자를 과제마다 정면 카메라 영상 여섯 장으로 보여준다."
    caption:
      en: "In row three, compare the first wedge at c75 with the cylinder at c150. The c labels count calls. The 0/4 above that row counts how many of the four models solved P22."
      ko: "셋째 줄에서 첫 쐐기를 놓은 c75와 원통이 구르는 c150을 비교하자. c 뒤의 수는 호출 순서이고 위의 0/4는 네 모델 중 P22에 성공한 모델 수다."
    locator: "Fig. 6 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.47970v1#page=11
  - image: /paper/p/2612.47970/images/paired-outcomes.png
    alt:
      en: "Stacked bars partition pairs by outcome. The adjacent chart reports how often Normal runs triggered an over-caution flag."
      ko: "왼쪽 누적 막대는 두 장면의 성공 여부에 따라 과제 쌍을 나눈다. 오른쪽은 Normal에서 과도한 경계로 분류한 비율이다."
    caption:
      en: "In (a) compare the dark gray pairs that failed only in Trap with the small gold segment that failed only in Normal. The multipliers in (b) use simulation time on solved Normal runs."
      ko: "(a)에서 Trap에서만 실패한 짙은 회색 구간과 Normal에서만 실패한 금색 구간을 비교하자. (b) 위의 배수는 Normal에 성공한 실행의 시뮬레이션 시간으로 계산했다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.47970v1#page=10
---

## At a Glance

- **Problem.** When a robot fails to move a box, the final score alone cannot tell us whether a hidden lock mattered or the robot would have missed the handle anyway.
- **Contribution.** RoboMurphy pairs 101 tabletop instructions with two simulated scenes each. In one, a direct approach works. In the other, up to four physical obstacles get in the way.
- **Novelty.** The agent must work through the obstacles in a single attempt. The evaluator records intermediate progress and checks whether the result holds after the agent stops.
- **Evidence.** With two simulated Franka Panda arms, GPT-6.3 Astra scored 95.0% in Normal and 72.3% in Trap. Among 22 tasks involving hidden dynamics, the rates were 90.9% and 45.5%.
- **Limitation.** The authors ran one seed per model. The tests cover rigid objects in simulation, with no tactile input or real robot trials.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### The cylinder is still rolling

Look at the third row of Figure 6. At call 75 a robot has obtained a small brick and put it beside a cylinder as a wedge. At call 150 the cylinder is still rolling. What else on the workbench could hold it in place? The drawer at the back left has been there since the first frame. It opens when pushed. Inside is a second brick. The task catalog gives us that information. The robot has to discover it. [Fig. 6 and §5.4](https://arxiv.org/pdf/2612.47970v1#page=11) · [Table 6, P22](https://arxiv.org/pdf/2612.47970v1#page=23)

{% assign traces = page.figures[1] %}
{% include paper-figure.html figure=traces lang="en" %}

The robot-use agent here is GPT-6.3 Astra. It reads a goal and controls two fixed Franka Panda arms through tool calls. The prompt gives the workspace dimensions, the reach of the arms, the world axes and the available calls. It tells the agent to start with `observe`.

The large image at the top of the observation looks forward from between the bases. Two smaller images below look down from the wrists at the fingers. The agent also receives joint positions and velocities for 14 arm joints, fingertip poses and the openings of the two parallel grippers. The evaluator keeps the object poses and hidden mechanism states to itself. [§4](https://arxiv.org/pdf/2612.47970v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.47970v1#page=20)

To try the drawer, the agent could read the front view to locate its face, then use a wrist view to judge the gap to the fingers. The `arms` tool takes a relative translation in meters, a rotation in radians and a duration for one or both arms. A push away from the bases follows positive y. The simulator returns a fresh observation after the move. If the target is out of reach, it reports a control error and the next move starts from the position the arm reached. This push is an example of what the tools allow. In the recorded run the agent overlooked that drawer. [Appendix D](https://arxiv.org/pdf/2612.47970v1#page=20)

Two other tools let the agent change individual joint angles or set the gripper openings between zero and eight centimeters. With `wait` it can hold the current targets while physics advances, a way to check whether an object keeps rolling.

Isaac Sim 5.1 runs inverse kinematics at 30 Hz and PhysX contact at 240 Hz. A separate visual mesh can give a simple collision shape the appearance of a detailed object. Some mechanisms also use rules evaluated at 240 Hz, for example keeping a hinge locked until the robot removes a wedge and presses a pin. [§3.2](https://arxiv.org/pdf/2612.47970v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.47970v1#page=17)

### How a failed attempt earns 60%

Astra did solve several problems on this bench. It cut power to the electromagnetic chuck at call 20 and seated the freed gauge block by call 31. At call 59 it unlocked a drawer by turning the latch 90 degrees. That drawer supplied the first brick. The second brick stayed inside the left drawer, and the agent stopped early at call 151. The authors report that the cylinder remained unstable with a single wedge. [§5.4, P22](https://arxiv.org/pdf/2612.47970v1#page=11)

Calling `finish` holds the arm and gripper targets for two more seconds of simulated time. The evaluator then decides whether all completion conditions hold. Some tasks require both grippers to withdraw or a placement to remain stable for a specified interval. The two seconds give the simulator time to register stability after a release. A five-second requirement on a slope can still demand a longer wait. [§4](https://arxiv.org/pdf/2612.47970v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.47970v1#page=19)

This P22 attempt earns zero for completion and 60% for milestone progress. The authors define two to six scored milestones per task and assign a weight to each. A success earns one. On failure the milestone progress score (MPS) takes the largest weight reached, or zero if the agent reached none. The 60% is the highest milestone weight this attempt earned. Counting how many of the four obstacles the agent cleared would miss that weighting. [Eq. 1](https://arxiv.org/pdf/2612.47970v1#page=7)

Astra had calls left to search the bench. All Pro tasks allow 240 to 270 calls. In P11 on the last row the agent cleared a window, reached 50% progress and repeatedly jammed a box with an off-center mass in the opening. It used all 255 calls. The system reserves the last call for an automatic finish if needed. With the same stopping decisions, raising the budget would have extended only P11. [Table 2 and §4](https://arxiv.org/pdf/2612.47970v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

### Building a pair for each instruction

In Figure 2 the robot must put a red block in a green tray. In Normal the fingers reach the block. In Trap it lies beyond their reach and an L-shaped hook can bring it closer. The instruction stays identical. Across the suite, 69 pairs change such conditions as clearances, latches or power. The other 32 hinge on hidden properties such as friction or mass that the first image alone cannot establish. The benchmark allows the robot to probe and try again within the same scene. The mechanisms are reversible, though an object pushed over the open front edge of the table can be lost for good. [Fig. 2](https://arxiv.org/pdf/2612.47970v1#page=4) · [§3.1](https://arxiv.org/pdf/2612.47970v1#page=5)

Scripted controllers solved all 202 scenes. That establishes that a solution exists. A second check asks whether the score can be earned too easily. A gripper can hold a seesaw level for a picture even if the robot never found a counterweight. Requiring both hands to clear the structure exposes the difference. The authors revised 43 tasks after probing the simulator and reviewing agent runs. On 15 selected tasks they report that GPT-6.2 Sol went from nine passes to five after revisions. One run, P07, suffered an API interruption in that round and was rerun later. [§3.3](https://arxiv.org/pdf/2612.47970v1#page=6) · [§5.4](https://arxiv.org/pdf/2612.47970v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.47970v1#page=19)

## What the Benchmark Reveals

### Where did the 23 successes go?

Four models ran every scene once on seed 0 at medium reasoning effort with the same prompt, camera layout, motion tools and task budgets. Shell access, code execution and persistent memory were disabled. Each row covers the same 101 goals on the simulated dual Panda. The first three models ran in Codex and the fourth in Claude Code. [§4](https://arxiv.org/pdf/2612.47970v1#page=7) · [Tables 3–4](https://arxiv.org/pdf/2612.47970v1#page=8)

| Model | Normal success | Trap success | Gap in percentage points | Passed both |
| --- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 95.0% | 72.3% | 22.8 | 71.3% |
| GPT-6.2 Astra | 94.1% | 63.4% | 30.7 | 60.4% |
| GPT-6.2 Sol | 83.2% | 44.6% | 38.6 | 38.6% |
| DeepSeek-V4.1-Flash | 49.5% | 2.0% | 47.5 | 2.0% |

We can recover the counts from the percentages in Table 4. GPT-6.3 Astra passed both scenes on 72 tasks and failed both on four. It passed only Normal on 24 tasks and only Trap on one. That gives 96 Normal successes and 73 Trap successes. The one reversal offsets one of the 24 losses, leaving 23 fewer successes across 101 pairs. Dividing first gives the reported 22.8 percentage points. Subtracting the rounded entries would give 22.7.

The four double failures leave open whether the agent could execute the basic task. For DeepSeek-V4.1-Flash that uncertainty covers 50.5% of the pairs. Even when the agent succeeds only in Normal, the scores tell us little about which step went wrong. The two scenes were separate attempts. In P22 it takes a record of the actions to see which drawer the robot missed. [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="en" %}

The right panel asks how often the agent spends extra effort on an ordinary scene. The authors flag every reversal. They also flag Normal runs taking over 25 calls and more than 2.5 times the scripted duration, or over 30 calls when the script finishes within 12 seconds. GPT-6.3 Astra triggers this rule on 24.8% of Normal runs. Slow execution can trip the same rule as a search for a nonexistent latch. Kimi-K3.1-Pro appears separately in the figure because a quota limit left just 35 matched pairs from 36 Trap and 42 Normal runs. [§4](https://arxiv.org/pdf/2612.47970v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.47970v1#page=10)

### Which obstacles cost the most?

On 22 tasks involving dynamics, GPT-6.3 Astra solved 20 Normal scenes and ten Trap scenes. On 22 tasks involving geometry it solved 22 and 19. Hidden parameters occur in 21 of the dynamics pairs and none of the geometry pairs. The comparison points to tasks worth investigating, but it cannot separate the difficulty of stabilizing an object from the difficulty of discovering how it behaves. [Fig. 7c](https://arxiv.org/pdf/2612.47970v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.47970v1#page=24)

The same caution applies to chain length. GPT-6.3 Astra solved 22 of 26 Easy tasks with one trap and 13 of 25 Pro tasks with four. The Pro tasks use different objects and allow more calls. Even the scripts take 50.6 seconds on average for Pro versus 16.4 for Easy in Trap mode. The difference in success rates reflects the full change in task demands. [Table 2](https://arxiv.org/pdf/2612.47970v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.47970v1#page=8)

### Changing the motion can leave the score unchanged

Of the 28 failed Trap runs for GPT-6.3 Astra, 22 ended early and six ran out of calls. In 89.3% of the failures the agent had cleared at least one obstacle. The authors count all calls after the last new milestone as a plateau, including every call if the agent reaches none. The median plateau occupied 57.7% of a failed run. A robot can spend that time trying different angles on the same brick. [§5.2](https://arxiv.org/pdf/2612.47970v1#page=9) · [Fig. 4b](https://arxiv.org/pdf/2612.47970v1#page=10)

The paper also reports 50% conditional recovery for this model. Only eight episodes qualified. The log had to show an execution error or trap event followed by a change in action, and four of those eight ended in success. Even the separate measure of how quickly the action changed accepts a call to finish. A fast response leaves the question of diagnosis open. [Metric definitions](https://arxiv.org/pdf/2612.47970v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.47970v1#page=9)

## Further Analysis

For a recovery test I would keep the paired scenes and record the last new milestone alongside the reason each attempt ended. That combination distinguishes an early stop with an unopened drawer from a full budget spent negotiating a narrow gap. [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

**Proposed check.** From the same P22 state after the first wedge, randomly give the agent either a hint about the left drawer or a neutral prompt of equal length. Across repeated seeds with the same remaining calls, measure how often it retrieves the second brick and how often the cylinder stays put after release.

### Related Papers

- [REGAIN follows a local repair through the handoff to the original policy](/paper/p/2612.43849/).
- [Diagnosis-Guided Adaptive Recovery tests when one disturbance warrants replanning](/paper/p/2611.04226/).
- [The Vase Test checks whether glass lenses survived a job that earned a passing score](/paper/p/2612.17223/).

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 상자를 옮기지 못했다. 성공 여부만 보면 숨은 잠금장치 때문인지, 애초에 손잡이도 잡기 어려웠는지 알기 어렵다.
- **기여.** RoboMurphy는 작업대에서 수행할 101개 지시마다 곧바로 목표를 달성할 수 있는 장면과 물리적 장애가 최대 네 차례 이어지는 장면을 짝지었다.
- **Novelty.** Agent는 장면을 초기화하지 않고 한 번의 실행 안에서 문제를 풀어야 한다. 평가기는 중간에 어디까지 도달했는지 기록하고, 로봇이 멈춘 뒤에도 결과가 유지되는지 확인한다.
- **검증.** 시뮬레이션에서 Franka Panda 두 대를 조작한 GPT-6.3 Astra의 success rate는 Normal 95.0%, Trap 72.3%였다. 물체의 동역학을 파악해야 하는 22개 과제에서는 각각 90.9%, 45.5%였다.
- **한계.** 모델마다 seed 하나로 평가했다. 강체를 조작하는 시뮬레이션에 한정되며 촉각 입력과 실물 로봇 실험은 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 원통이 계속 구른다

아래 Figure 6의 셋째 줄을 보자. 75번째 호출에서 로봇은 작은 벽돌 한 개를 구해 원통 옆에 쐐기처럼 끼웠다. 150번째 호출에서도 원통은 여전히 구른다. 작업대에 있는 물건 중 무엇을 더 가져와야 원통이 멈출까? 첫 장면부터 왼쪽 뒤에 작은 서랍이 보인다. 앞판을 밀면 열리는 서랍이다. 그 안에 두 번째 벽돌이 있다. 독자는 논문 부록의 과제 목록에서 이 사실을 확인할 수 있다. 로봇은 직접 찾아내야 한다. [Fig. 6과 §5.4](https://arxiv.org/pdf/2612.47970v1#page=11) · [Table 6의 P22](https://arxiv.org/pdf/2612.47970v1#page=23)

{% assign traces = page.figures[1] %}
{% include paper-figure.html figure=traces lang="ko" %}

이 장면에서 두 팔을 움직이는 robot-use agent는 GPT-6.3 Astra다. 목표를 읽고 도구를 호출해 작업대에 고정된 Franka Panda 두 대를 조작한다. 지시문에는 작업대 크기와 각 팔이 닿는 범위, 월드 좌표계의 축 방향, 허용된 호출 횟수가 적혀 있다. 첫 동작은 `observe` 호출이다.

관측 화면 위의 큰 영상은 두 팔의 베이스 사이에서 정면을 바라본다. 아래 두 영상은 왼손과 오른손의 손목에서 각각 손가락을 내려다본다. Agent는 두 팔의 관절 14개에 대한 위치와 속도, 손끝의 위치와 방향, 두 평행 gripper가 벌어진 폭도 받는다. 물체의 정확한 자세나 장치 안쪽의 잠금 상태는 평가기만 확인할 수 있다. [§4](https://arxiv.org/pdf/2612.47970v1#page=6) · [부록 D](https://arxiv.org/pdf/2612.47970v1#page=20)

이 입력으로 왼쪽 서랍을 시험해 본다고 하자. 정면 영상으로 앞판이 어디 있는지 찾고, 손목 영상으로 손가락과 앞판 사이에 얼마만큼 틈이 남았는지 가늠한다. `arms`에 한쪽 또는 양쪽 팔을 지금 위치에서 몇 m 옮길지, 몇 rad 돌릴지, 몇 초에 걸쳐 움직일지 지정한다. 베이스에서 멀어지는 쪽으로 앞판을 밀려면 y축의 양의 방향으로 이동하면 된다. 움직임이 끝나면 새 관측이 돌아온다. 목표가 팔이 닿는 범위를 벗어났다면 도중에 도달한 자세에서 멈추고 제어 오류를 돌려준다. 다음 명령은 멈춘 자세에서 시작해야 한다. 여기까지는 주어진 도구로 서랍을 확인할 수 있는 한 가지 예다. 실제 실행에서 agent는 이 서랍을 놓쳤다. [부록 D](https://arxiv.org/pdf/2612.47970v1#page=20)

관절별 각도 변화량을 주거나 두 손가락 사이를 0에서 8cm까지 벌리는 도구도 있다. `wait`를 부르면 팔과 gripper의 목표값을 유지한 채 시뮬레이션 시간이 흐른다. 물체에서 손을 뗀 뒤에도 계속 구르는지 확인할 때 쓸 수 있다.

Isaac Sim 5.1에서 팔의 역기구학 제어는 30Hz, PhysX의 접촉 계산은 240Hz로 진행한다. 충돌 계산에는 단순한 형상을 쓰고 그 위에 정교한 외형을 씌워 렌더링한다. 일부 장치에는 초당 240회 상태를 확인하는 규칙도 들어간다. 예를 들어 쐐기를 빼고 고정 핀을 눌러야만 경첩의 잠금이 풀리도록 구현한다. [§3.2](https://arxiv.org/pdf/2612.47970v1#page=5) · [부록 A](https://arxiv.org/pdf/2612.47970v1#page=17)

### 실패한 실행에 60%를 준 이유

원통이 놓인 P22 작업대에서 Astra는 이미 몇 가지 문제를 풀었다. 20번째 호출에서 전자석으로 부품을 고정하는 장치의 전원을 껐고 31번째에는 풀려난 게이지 블록을 제자리에 놓았다. 59번째에는 손잡이를 90도 돌려 서랍의 잠금을 풀었다. 여기서 첫 번째 벽돌을 꺼냈다. 두 번째 벽돌은 왼쪽 서랍 안에 그대로 남았고, agent는 151번째 호출에서 일찍 실행을 끝냈다. 저자들은 벽돌 하나만 받친 상태에서 원통의 불안정한 움직임이 오래 이어졌다고 기록했다. [§5.4의 P22](https://arxiv.org/pdf/2612.47970v1#page=11)

Agent가 `finish`를 호출하면 시뮬레이터가 2초 동안 팔과 gripper의 목표값을 유지한다. 그 뒤에 평가기가 과제의 완료 조건을 모두 만족했는지 판정한다. 물체에서 양손을 모두 떼야 하는 과제도 있고, 물체가 정해진 시간 동안 연속해서 안정된 상태를 유지해야 하는 과제도 있다. 물체를 내려놓고 손을 빼자마자 종료를 요청해도 안정된 시간을 기록할 수 있게 2초를 더 준다. 경사면 위에서 5초 동안 버텨야 하는 조건이라면 종료를 요청하기 전에도 충분히 기다려야 한다. [§4](https://arxiv.org/pdf/2612.47970v1#page=6) · [부록 C](https://arxiv.org/pdf/2612.47970v1#page=19)

이렇게 채점한 P22의 최종 성공 점수는 0이고 중간 진척도는 60%다. 저자들은 과제마다 중간에 달성해야 할 조건인 milestone을 2~6개 정하고 각각에 가중치를 부여한다. 과제를 끝내면 milestone progress score(MPS)는 1이다. 실패하면 달성한 milestone 중 가장 큰 가중치를 쓰고, 하나도 달성하지 못하면 0을 쓴다. 60%는 이 실행에서 평가기가 인정한 가장 높은 중간 점수다. 네 장애물 중 몇 개를 통과했는지 세어 4로 나누면 단계마다 다른 가중치가 빠진다. [식 1](https://arxiv.org/pdf/2612.47970v1#page=7)

서랍을 더 찾아볼 기회는 남아 있었다. P22가 속한 Pro의 호출 한도는 과제별로 240~270회다. Figure 6 마지막 줄의 P11에서는 상황이 다르다. 칸막이의 작은 통로를 비워 진척도 50%에 도달했는데, 무게중심이 한쪽에 치우친 긴 상자가 그 틈에 거듭 걸렸다. 결국 한도인 255회를 모두 썼다. 마지막 한 번이 남을 때까지 agent가 끝내지 않으면 시스템이 마지막 호출을 자동으로 종료에 쓴다. 두 실행 모두 실패지만 agent가 멈추는 기준이 그대로라면 호출 한도를 늘려서 시도를 연장할 수 있는 쪽은 P11이다. [Table 2와 §4](https://arxiv.org/pdf/2612.47970v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

### 같은 지시를 두 장면에서 실행하는 법

맨 위 Figure 2의 목표는 빨간 블록을 초록색 쟁반에 넣는 것이다. Normal에서는 손을 뻗으면 블록이 잡힌다. Trap에서는 블록이 손끝이 닿는 범위 밖에 있다. 이때 L자 갈고리로 블록을 가까이 당겨 올 수 있다. 두 장면에서 지시문은 완전히 같다. 전체 과제 중 69쌍은 이런 공간적 여유나 잠금장치, 전원 공급 등의 조건을 바꾼다. 나머지 32쌍은 마찰이나 질량처럼 첫 화면만 보고 알아내기 힘든 물리적 속성이 관건이다. Agent는 같은 장면에서 물체를 움직여 반응을 살피고 다시 시도할 수 있다. 장치는 원상 복구할 수 있게 설계했지만 앞쪽에 난간이 없는 작업대에서 물체를 떨어뜨리면 되찾을 수 없다. [Fig. 2](https://arxiv.org/pdf/2612.47970v1#page=4) · [§3.1](https://arxiv.org/pdf/2612.47970v1#page=5)

저자들이 미리 동작을 작성한 기준 제어기는 202개 장면을 모두 풀었다. 일단 해법이 존재한다는 뜻이다. 그다음에는 의도한 난관을 그냥 지나쳐도 점수를 받을 수 있는지 확인했다. 예를 들어 균형추를 구하지 못했어도 gripper로 시소 한쪽을 붙들면 사진에서는 수평으로 보인다. 양손을 모두 뗀 뒤에 균형을 확인하도록 조건을 바꾸면 이 차이가 드러난다. 저자들은 시뮬레이터를 직접 시험하고 agent의 실행 기록을 검토해 43개 과제를 수정했다. 그중 15개를 골라 다시 시험하자 GPT-6.2 Sol의 성공 횟수가 9회에서 5회로 줄었다. 이때 P07은 API 오류로 한 번 중단돼 나중에 다시 실행했다. [§3.3](https://arxiv.org/pdf/2612.47970v1#page=6) · [§5.4](https://arxiv.org/pdf/2612.47970v1#page=11) · [Table 5](https://arxiv.org/pdf/2612.47970v1#page=19)

## 벤치마크에서 드러난 차이

### 성공한 과제 수는 왜 23개 줄었나?

네 모델이 seed 0에서 각 장면을 한 번씩 실행했다. 추론 강도는 모두 medium으로 두고 같은 지시문, 카메라 배치, 동작 도구, 과제별 호출 한도를 적용했다. 셸 접근, 코드 실행, 다음 실행까지 남는 메모리는 막았다. 표의 각 행은 시뮬레이션의 똑같은 Panda 양팔로 101개 목표를 수행한 결과다. 앞의 세 모델은 Codex에서, 마지막 모델은 Claude Code에서 실행했다. [§4](https://arxiv.org/pdf/2612.47970v1#page=7) · [Tables 3–4](https://arxiv.org/pdf/2612.47970v1#page=8)

| 모델 | Normal 성공률 | Trap 성공률 | 격차(%p) | 양쪽 모두 성공 |
| --- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 95.0% | 72.3% | 22.8 | 71.3% |
| GPT-6.2 Astra | 94.1% | 63.4% | 30.7 | 60.4% |
| GPT-6.2 Sol | 83.2% | 44.6% | 38.6 | 38.6% |
| DeepSeek-V4.1-Flash | 49.5% | 2.0% | 47.5 | 2.0% |

Table 4의 비율을 과제 수로 환산해 보자. GPT-6.3 Astra가 두 장면에서 모두 성공한 과제는 72개, 모두 실패한 과제는 4개다. Normal에서만 성공한 과제는 24개이고 Trap에서만 성공한 과제는 1개다. 따라서 Normal에서는 96개, Trap에서는 73개에 성공했다. 한 과제에서는 결과가 반대로 나왔으므로 전체 101쌍에서 성공한 과제 수의 차이는 24개에서 하나를 뺀 23개다. 23을 101로 나누고 나서 반올림하면 논문에 적힌 22.8%p가 나온다. 표에 이미 반올림해 놓은 두 값으로 빼면 22.7%p가 된다.

두 장면에서 모두 실패한 네 과제에서는 장애물이 없어도 기본 조작을 해낼 수 있는지부터 불확실하다. DeepSeek-V4.1-Flash에서는 이런 쌍이 전체의 50.5%에 이른다. 한편 Normal에서 성공하고 Trap에서 실패했다는 정보만으로는 어떤 동작이 잘못됐는지 알기 어렵다. 두 장면은 각각 별개로 실행했다. P22에서 첫 벽돌을 찾고도 왼쪽 서랍을 지나쳤다는 사실은 실행 장면을 봐야 알 수 있다. [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

오른쪽 그림은 장애가 없는 상황에서도 agent가 얼마나 자주 과도하게 경계하는지 보여준다. 저자들은 Trap에서만 성공한 쌍을 모두 여기에 포함한다. Normal에서 호출을 25회 넘게 쓰면서 걸린 시간이 기준 제어기의 2.5배를 넘는 경우도 포함한다. 기준 제어기가 12초 안에 끝낸 과제라면 30회를 넘겨 호출해도 해당한다. 이 기준에 걸린 비율이 GPT-6.3 Astra에서는 Normal 실행의 24.8%다. 존재하지 않는 잠금장치를 찾느라 시간을 쓴 경우와 단순히 동작이 느린 경우가 함께 잡힐 수 있다. 그림에 별도로 표시한 Kimi-K3.1-Pro는 사용량 제한으로 Trap 36회와 Normal 42회까지만 마쳤고 양쪽을 다 실행한 과제는 35개였다. [§4](https://arxiv.org/pdf/2612.47970v1#page=7) · [Fig. 5](https://arxiv.org/pdf/2612.47970v1#page=10)

### 어떤 장애에서 차이가 컸나?

물체의 동역학이 관건인 22개 과제에서 GPT-6.3 Astra는 Normal 20개, Trap 10개를 풀었다. 물체의 모양이나 이동 경로가 관건인 22개에서는 각각 22개와 19개를 풀었다. 그런데 첫 화면에 드러나지 않는 물리적 속성이 핵심인 쌍이 동역학 쪽에는 21개, 기하 쪽에는 하나도 없다. 어디를 더 살펴야 할지는 분명해진다. 다만 물체가 어떻게 움직일지 알아내기 어려웠는지, 움직임을 알고도 안정시키기 어려웠는지는 이 비교로 분리할 수 없다. [Fig. 7c](https://arxiv.org/pdf/2612.47970v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.47970v1#page=24)

장애물의 개수에 따른 비교도 마찬가지다. GPT-6.3 Astra는 장애가 하나인 Easy 26개 중 22개, 네 개가 이어지는 Pro 25개 중 13개를 풀었다. Pro로 가면 다루는 물체가 달라지고 쓸 수 있는 호출 수도 늘어난다. 미리 해법을 아는 기준 제어기조차 Trap에서 Easy를 푸는 데 평균 16.4초, Pro에선 50.6초가 걸린다. 두 난도의 성공률 차이에는 과제 구성이 달라진 영향이 함께 들어 있다. [Table 2](https://arxiv.org/pdf/2612.47970v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.47970v1#page=8)

### 동작을 바꿔도 진척이 없는 구간

GPT-6.3 Astra가 Trap에서 실패한 28회 중 22회는 일찍 끝났고, 6회는 호출 한도를 다 썼다. 실패한 실행의 89.3%에서 이미 한 가지 이상의 장애를 해결한 상태였다. 저자들은 마지막으로 새 milestone을 달성한 뒤에 쓴 호출을 모두 정체 구간으로 센다. 하나도 달성하지 못하면 처음부터 끝까지가 정체 구간이다. 실패한 실행마다 이 구간이 전체 호출에서 차지한 비율을 구하니 중앙값이 57.7%였다. 예컨대 같은 벽돌을 여러 각도로 다시 끼워 보는 동안에도 다음 조건을 충족하지 못하면 이 수치는 계속 커진다. [§5.2](https://arxiv.org/pdf/2612.47970v1#page=9) · [Fig. 4b](https://arxiv.org/pdf/2612.47970v1#page=10)

이 모델의 조건부 복구율은 50%로 보고됐다. 이 수치의 분모는 8회뿐이다. 실행 오류나 장애가 작동한 사건이 로그에 남고, 이후 agent가 동작을 바꾼 경우만 골랐다. 그렇게 고른 8회 중 4회가 최종 성공으로 이어졌다. 동작을 바꾸는 데 몇 번의 호출이 걸렸는지 따로 측정할 때는 종료 요청도 변화로 인정한다. 반응이 빠르다는 사실만으로 원인을 제대로 진단했는지는 여전히 알 수 없다. [지표 정의](https://arxiv.org/pdf/2612.47970v1#page=7) · [§5.2](https://arxiv.org/pdf/2612.47970v1#page=9)

## 추가 분석

복구 능력을 평가할 때 필자라면 같은 지시를 받은 두 장면을 짝짓고, 마지막에 새로 달성한 milestone과 실행이 끝난 이유를 함께 기록하겠다. 그래야 열어 보지 않은 서랍을 두고 스스로 멈춘 경우와 틈으로 상자를 통과시키려다 호출을 다 쓴 경우를 구분할 수 있다. [Fig. 6](https://arxiv.org/pdf/2612.47970v1#page=11)

**확인 제안.** P22에서 첫 번째 쐐기를 놓은 직후의 상태를 복원한 다음 한쪽에는 왼쪽 서랍에 관한 힌트를, 다른 쪽에는 길이가 같은 중립적인 문구를 주도록 실험 조건을 무작위로 배정하자. 남은 호출 수를 맞추고 여러 seed에서 반복해 두 번째 벽돌을 꺼내는 비율과 손을 뗀 뒤 원통이 멈춰 있는 비율을 각각 측정하면 된다.

### 관련 논문

- [REGAIN은 한 단계를 복구한 뒤 원래 policy가 제어권을 돌려받아 과제를 끝내는지 추적한다](/paper/p/2612.43849/).
- [Diagnosis-Guided Adaptive Recovery는 교란 한 번에 언제 replanning이 필요한지 비교한다](/paper/p/2611.04226/).
- [The Vase Test는 합격점을 받은 작업에서도 유리 렌즈가 깨졌는지 확인한다](/paper/p/2612.17223/).
