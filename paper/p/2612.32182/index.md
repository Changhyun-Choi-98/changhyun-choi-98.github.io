---
layout: paper-brief
nav_exclude: true
section: paper
title: "Hidden Solver Dependencies in LLM-Generated Manipulation Controllers"
description: "Changing IK scaling raised drawer successes from 110 to 117 out of 160 in MuJoCo. See how one valid reply made the robot skip a retry and fail."
paper_id: "arxiv:2612.32182"
permalink: /paper/p/2612.32182/
comment_id: "paper-2612.32182"
date: 2026-12-22
published_on: 2026-12-19
language: en
comments: true
authors: ["Zijian Yang", "Jianqin Yin"]
affiliations: ["School of Intelligent Engineering and Automation, Beijing University of Posts and Telecommunications"]
venue: "arXiv preprint, 2026"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.32182v1"
aliases: ["Inverse kinematics", "Damped least squares", "Trust-region reflective", "Single-point reply intervention"]
resource_links:
  - label: "Paper"
    url: "https://arxiv.org/pdf/2612.32182v1"
summary: "Changing how an inverse kinematics solver scales its variables gave frozen robot programs seven more drawer successes overall, yet seven previously successful cases failed. In one, a valid solution led the program to skip a successful retry."
summary_ko: "로봇 프로그램을 고정하고 inverse kinematics solver의 변수 스케일만 바꾸자 서랍 과제의 전체 성공 수는 7건 늘었지만, 이전에 성공한 7건은 실패로 바뀌었다. 한 사례에서는 유효한 해가 나오는 바람에 프로그램이 성공하던 재시도를 건너뛰었다."
paper_format: audit
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, contribution.audit, contribution.empirical-analysis, artifact.evaluation-protocol, system.code-as-policy, issue.reproducibility, evalcoverage.multi-task-evaluation, goal.robustness, auditoutcome.sensitivity, auditoutcome.failure-mode]
featured_tags: [contribution.audit, system.code-as-policy, armmodel.franka-research-3, sim.mujoco, probe.counterfactual-test]
conditions:
  - label: "Controller synthesis · six rounds of code revisions on two development layouts"
    source: "§III.B, pp. 2–3, Fig. 2 and Table II footnote"
    tags: [family.llm, agent.code-generation, action.policy-code, evalenv.simulation, sim.mujoco, scenario.tabletop, armcount.bimanual, armmodel.franka-research-3, trainstage.training-free, datasource.simulation-data, exposure.seen]
  - label: "Drawer · frozen programs under both DLS posture objectives and both TRF scales"
    source: "§§III.A–B and IV.A, Eqs. 1–2, Tables I–II, Figs. 1 and 3a–b"
    tags: [evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, role.controller, action.cartesian-pose, action.joint-position, protocol.closed-loop-rollout, protocol.automated-scoring, collectionmethod.policy-rollouts, dataunit.episode, exposure.held-out, unseen.unseen-layout, ablation.frozen-policy, probe.controlled-ablation, probe.matched-baseline, probe.re-evaluation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, auditoutcome.performance-gap, repro.environment-spec, repro.hyperparameters]
  - label: "Drawer · first differing IK reply replaced in a running program vs interleaved controls"
    source: "§§III.C and IV.B, Figs. 2 and 4b, Table III"
    tags: [evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, scenario.tabletop, task.grasping, task.pick-and-place, object.articulated-object, agent.failure-recovery, ablation.frozen-policy, probe.counterfactual-test, probe.error-analysis, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Drawer and stack cups · clearance and posture plugin, physical goals and trajectory admission"
    source: "§§III.B, IV.A and IV.C, Table II, Figs. 3c–d and 4c"
    tags: [evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, scenario.tabletop, task.grasping, dataunit.trajectory, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [origin.simulated, site.finger-pad, signal.contact-binary, use.evaluation-only]
  - label: "Fresh MuJoCo instance · exact action replay for all nonempty trajectories"
    source: "§III.B, p. 3, Table II footnote"
    tags: [evalenv.offline-replay, sim.mujoco, datasource.simulation-data, dataunit.trajectory, protocol.offline-evaluation, probe.re-evaluation, issue.reproducibility]
  - label: "Drawer · DLS time limits and camera arch height"
    source: "§IV.C, p. 5"
    tags: [evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, object.articulated-object, probe.controlled-ablation, probe.stress-test, metric.success-rate, statistics.paired-trials, statistics.significance-test]
  - label: "Drawer · five exploratory mitigations scored against baselines on both DLS settings"
    source: "§IV.D, pp. 5–6, Table IV"
    tags: [evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, trainstage.training-free, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, statistics.confidence-interval, metric.success-rate, auditoutcome.negative-result]
figures:
  - image: "/paper/p/2612.32182/images/drawer.png"
    alt:
      en: "Two simulated arms at a closed drawer and an almost fully open drawer beside the same closing routine."
      ko: "같은 서랍 닫기 코드를 실행한 두 팔과 완전히 닫힌 서랍, 거의 다 열린 서랍."
    caption:
      en: "The yellow line tries other arm configurations on approach. The red line governs the push. If tracking stalls there, the loop exits, leaving the drawer 98.2% open in panel b."
      ko: "노란 줄에서는 접근에 실패하면 다른 팔 자세를 탐색한다. 빨간 줄에서 밀다가 멈추면 그대로 반복문을 빠져나가 (b)의 서랍이 98.2% 열린 채로 남는다."
    locator: "Fig. 1"
    source: "https://arxiv.org/pdf/2612.32182v1#page=2"
  - image: "/paper/p/2612.32182/images/intervention.png"
    alt:
      en: "Three executions of the same program with the original solver, the changed solver and one substituted reply."
      ko: "원래 solver, 바꾼 solver, 응답을 한 번만 교체한 solver로 같은 프로그램을 실행한 세 경로."
    caption:
      en: "Follow the bottom two rows. Both use the new solver. In the last row the controller receives the old empty list once, takes its fallback and completes the task."
      ko: "아래 두 줄 모두 새 solver가 계산한다. 마지막 줄에서 기존의 빈 목록을 한 번 전달하자 controller가 대체 경로로 들어가 과제를 끝낸다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.32182v1#page=3"
  - image: "/paper/p/2612.32182/images/outcomes.png"
    alt:
      en: "Success by synthesis round, gains and losses after a single reply swap, and trajectory admission by time limit."
      ko: "코드 수정 회차별 성공률, 응답 한 번 교체에 따른 성공과 실패의 증감, 제한 시간별 trajectory admission 비율."
    caption:
      en: "In panel b, bars above zero count recoveries and bars below zero count new failures. The missing lower bar for TRF means that the authors did not test cases that passed both ways."
      ko: "(b)에서 0 위는 회복한 건수, 아래는 새로 실패한 건수다. TRF의 아래쪽이 비어 있는 이유는 두 설정에서 모두 성공한 사례를 검사하지 않았기 때문이다."
    locator: "Fig. 4"
    source: "https://arxiv.org/pdf/2612.32182v1#page=6"
---

## At a Glance

- **Problem.** A robot program can call the same motion functions after a solver update and still leave a drawer almost fully open.
- **Contribution.** Yang and Yin rerun each frozen controller on the same unseen layouts and count which successes disappear and which failures turn into successes.
- **Novelty.** At the first identical query that yields different arm configurations, they let the new solver finish and give the program just one reply from the old solver.
- **Evidence.** Changing the secondary objective of a damped least-squares solver cut drawer success from 265/320 to 152/320. Changing variable scaling in a separate solver improved one group's total while losing 7 of 110 previous successes.
- **Limitation.** The study covers one language model and two simulated tasks. It leaves open how often human-written controllers would fail the same tests.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### When an empty list is useful

On drawer layout 15, a robot needs a set of joint angles that will bring its gripper to a grasp pose. The inverse kinematics (IK) solver returns an empty list. The controller catches a `RuntimeError`, tries another grasp offset and finishes the task in 1,069 frames. With a different solver setting, the same request returns a valid candidate. The program skips the retry and fails at frame 11. What made the empty reply useful? [§IV.B](https://arxiv.org/pdf/2612.32182v1#page=4)

Both runs use SciPy's bounded trust-region reflective solver (TRF). It searches over joint angles, with a limit of 200 function evaluations. The original setting N gives each variable a unit scale. Setting J uses the Jacobian, which describes how small joint movements change the hand pose, to scale the variables. The change affects how the optimizer explores possible steps. The program still makes the same request through `api.ik` and receives a list of candidate joint configurations. [§III.B and Table I](https://arxiv.org/pdf/2612.32182v1#page=2)

To isolate the decision, the authors line up two execution logs. The method, frame and hash of the input bytes must match. They find the first call where only one list contains candidates or the two nonempty lists differ. Two empty lists with different diagnostic messages do not count. Even a difference near the bottom of a list qualifies, so the logs alone cannot show whether the controller changed course. [§III.C](https://arxiv.org/pdf/2612.32182v1#page=3)

They reconstruct the verified sequence of calls up to that point. J runs to completion, using its usual time and random draws. **On layout 15, receiving the empty list from N just once prompted the controller to retry the grasp and finish the task under J.** Every later query goes to J. An interleaved run on the same processor core keeps J's reply as a control. That single substitution tests whether the reply can redirect the rest of the run. The paper gives no physical diagnosis of the failure at frame 11. [Fig. 2](https://arxiv.org/pdf/2612.32182v1#page=3) · [§IV.B](https://arxiv.org/pdf/2612.32182v1#page=4)

{% assign intervention = page.figures[1] %}
{% include paper-figure.html figure=intervention lang="en" %}

### A second way to lose the drawer

Each Franka Research 3 arm has seven joints. The target hand pose has three position and three orientation coordinates. The elbow can often move while the hand stays put. In a separate experiment, an 80-step damped least-squares solver (DLS) uses a 6 × 7 Jacobian to reduce the pose error. A second term can use the remaining freedom to move joints toward the middle of their ranges. Setting C applies that preference. Setting Z uses the current angles as its reference, making the second term zero. Both still compute the projection. [Eq. 2](https://arxiv.org/pdf/2612.32182v1#page=2)

In the 771-line program above, an unsuccessful straight approach can trigger a search for another route. During the push, the inner loop simply exits if the arm stops tracking the line. With C the drawer closes. With Z tracking stalls 17% through a segment, leaving the drawer 98.2% open. Only the candidate solver changed. The straight-line routine itself stayed fixed. By comparison, [Explicit Intelligence checks one IK branch across eight phases of a shelf transfer](/paper/p/2612.26639/), giving the planner a chance to reject a pose that causes trouble later. [Fig. 1 and Table I](https://arxiv.org/pdf/2612.32182v1#page=2)

### What counts as a pass?

The authors simulate two arms under a camera arch in MuJoCo 3.3.7. Physics runs at 1,200 Hz, control at 30 Hz and contact checks at 120 Hz. The robot opens a drawer with 17 cm of travel, places a block inside, closes the drawer and releases stably. The drawer must be at most 10% open for the final 0.2 seconds. The second task requires each arm to grasp a cup and the pair to nest stably in a target zone. [§III.B](https://arxiv.org/pdf/2612.32182v1#page=2)

**Task success** checks the physical goal even after a timeout. **Trajectory admission** also requires normal termination, speed and clearance checks, at least 12 samples of contact on both gripper pads, exact action replay in a fresh simulation and consistent actions in nearly identical states. For example, on the drawer task the arms must stay at least 20 mm apart and 60 mm from the arch. A program can put the block away and close the drawer, yet lose admission if the arms pass too close together. [§III.B](https://arxiv.org/pdf/2612.32182v1#page=3)

## Findings

### Is one solver simply better?

Within each randomized block, two independent runs of gpt-6.3-astra develop one program per solver setting. Over six rounds on two layouts the model revises its code using previous code, pass or fail results, state summaries and diagnostics from its assigned setting. Half the blocks also get unaligned trajectories from another robot. The best development score wins, with ties going to the later round. Once frozen, the code runs without further model calls. Each study reserves 20 unseen layouts before development and runs every program on each under both settings. [§§III.A–B](https://arxiv.org/pdf/2612.32182v1#page=3)

Each drawer row covers eight programs on 20 layouts. Each cup row covers six programs. The first letter identifies the setting used in development. S enables a clearance and posture plugin. N disables it and also serves as the unit-scale TRF baseline. All rows give physical task outcomes in the authors' MuJoCo setup. [Table II](https://arxiv.org/pdf/2612.32182v1#page=4)

| Task and switch | Original passes | After switch | Lost | Gained |
| --- | ---: | ---: | ---: | ---: |
| Drawer · DLS C → Z | 140/160 | 58/160 | 82 | 0 |
| Drawer · DLS Z → C | 125/160 | 94/160 | 44 | 13 |
| Drawer · TRF N → J | 110/160 | 117/160 | 7 | 14 |
| Drawer · TRF J → N | 135/160 | 120/160 | 27 | 12 |
| Drawer · plugin S → N | 147/160 | 109/160 | 45 | 7 |
| Drawer · plugin N → S | 114/160 | 128/160 | 12 | 26 |
| Cups · plugin S → N | 120/120 | 118/120 | 2 | 0 |
| Cups · plugin N → S | 120/120 | 120/120 | 0 | 0 |

Pooling both DLS directions gives a drop of 35.3 percentage points, from 82.8% to 47.5%. To ask whether development mattered, compare the advantage of executing with C in the two groups. Programs developed with C gain 82 successes in 160 cases when run with C. Programs developed with Z lose 31 in 160 when run with C. The difference, (82 − (−31))/160, gives an **interaction of 70.6 percentage points**. All eight blocks agreed on its direction. An exact test that flips signs by block gives p = 0.0078, with a 95% interval of 53.3 to 95.0 points. [Eq. 1](https://arxiv.org/pdf/2612.32182v1#page=2) · [§IV.A](https://arxiv.org/pdf/2612.32182v1#page=3)

For TRF, J wins on totals in both groups. The interaction is only 5.0 points (p = 0.727). Still, moving from N to J loses seven successes while gaining fourteen. **In the reverse direction, 27 of 135 previously successful cases failed under N and all 135 passed when rerun under J.** The repeat tests whether the original successes hold up. The interaction asks whether the relative advantage of the two settings depends on which one shaped the program. [Table II and §IV.A](https://arxiv.org/pdf/2612.32182v1#page=4)

The distinction matters when accepting an update. [BennuFork rejected a key insertion edit that gained six successes overall](/paper/p/2612.07080/) because one layout fell from three passes to one in three attempts. Here the program never changes. Even the endpoint matters. Disabling the plugin on the drawer task costs 45 of 147 task successes and 57 of 142 admitted trajectories. On cups the arms finish 478 of 480 runs across all settings, leaving little room to measure improvement. [§IV.A](https://arxiv.org/pdf/2612.32182v1#page=4)

### What a single reply can explain

Across 13,663 DLS calls, pose convergence among calls entering the solver was similar under C and Z, at 92.7% and 94.0%. But joint centering brought shoulder links closer to the arch. After clearance checks the solvers returned nonempty lists 45.7% and 54.1% of the time. Raising the arch by 30 cm removed 1,569 overhead warnings, yet all 161 one-sided returns linked to the side posts persisted. [§§IV.B–C](https://arxiv.org/pdf/2612.32182v1#page=5)

Of the 265 original DLS successes, 126 failed after switching and 139 still passed. Restoring the first differing reply rescued 55 of the 126 and broke 11 of the 139. The controls changed no outcomes. The net gain was 44/265, or 16.6 points, but only six of eight blocks improved (p = 0.078). The separate p = 0.0012 tests damage among the 139 cases that passed both ways. The net gain did not reach the authors' 5% significance threshold. [Table III](https://arxiv.org/pdf/2612.32182v1#page=5)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="en" %}

Among C-to-Z runs where C returned nothing and Z offered candidates, restoring the empty reply rescued 21 of 54 failures and disrupted 3 of 43 successes. Two programs accounted for 20 of those 21 recoveries. In TRF the swap rescued 12 of 34 failures, including four of the seven lost on the N to J switch. The authors left the cases that passed both TRF settings untested, so the overall benefit there is unknown. [Table III](https://arxiv.org/pdf/2612.32182v1#page=5)

## Further Analysis

For a controller release I would save the solver settings and the first differing candidate lists alongside the pass record, since even a new valid option can disable a recovery path.

**Limitation (authors).** With one model, two simulated tasks and no matched human-written programs, the study cannot attribute this sensitivity to language model authorship. [§V](https://arxiv.org/pdf/2612.32182v1#page=6)

**Proposed check.** Run the same reply swap on the remaining TRF cases that passed both ways and compare newly broken cases with the 12 recoveries, pairing each run with an unchanged control.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇 프로그램이 solver 업데이트 전후에 같은 함수를 호출해도, 잘 닫히던 서랍이 거의 다 열린 채로 남을 수 있다.
- **기여.** 저자들은 고정한 controller를 개발 때 쓰지 않은 동일한 배치에서 다시 실행해 기존 성공 중 무엇을 잃고 기존 실패 중 무엇을 회복했는지 셌다.
- **Novelty.** 똑같은 요청에 처음으로 서로 다른 팔 자세 후보가 나오면 새 solver의 계산을 끝까지 마치고, 그때 한 번만 기존 solver의 응답을 프로그램에 전달한다.
- **검증.** Damped least squares의 보조 목표를 바꾸자 서랍 과제 성공이 265/320에서 152/320으로 줄었다. 다른 solver에서는 변수 스케일을 바꿔 전체 성공 수가 늘어난 집단도 기존 성공 110건 중 7건을 잃었다.
- **한계.** 한 언어 모델과 시뮬레이션 과제 두 가지를 평가했다. 사람이 직접 짠 controller가 같은 검사에서 얼마나 자주 실패할지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 빈 목록을 받았을 때만 성공한 이유

서랍 과제의 15번 배치에서 로봇이 물체를 잡으려 한다. 원하는 위치와 방향에 그리퍼를 놓으려면 팔의 각 관절을 얼마나 구부려야 할까? 이 문제를 푸는 inverse kinematics(IK) solver가 돌려준 답은 빈 목록이었다. 프로그램은 `RuntimeError` 예외를 처리하는 코드로 들어가 잡을 위치를 조금 바꿔 다시 시도했고 1,069프레임 만에 과제를 끝냈다. Solver 설정을 바꾸자 같은 요청에 유효한 후보가 나왔다. 이번에는 재시도를 건너뛰고 11번째 프레임에 실패했다. 빈 목록이 어떻게 성공에 기여했을까? [§IV.B](https://arxiv.org/pdf/2612.32182v1#page=4)

두 실행 모두 SciPy의 trust-region reflective(TRF) solver를 쓴다. 관절마다 각도 범위를 제한하고 함수를 최대 200회 평가하면서 해를 찾는다. 기존 설정 N은 모든 변수의 스케일을 1로 둔다. 설정 J는 각 관절이 조금 움직이면 손의 위치와 방향이 얼마나 변하는지 나타내는 Jacobian을 이용해 변수별 스케일을 정한다. 이 설정에 따라 최적화 과정에서 다음으로 탐색할 움직임이 달라질 수 있다. 두 조건 모두 프로그램이 `api.ik`로 요청을 보내고 관절 각도 후보를 목록으로 받는 방식은 같다. [§III.B와 Table I](https://arxiv.org/pdf/2612.32182v1#page=2)

저자들은 두 실행 기록을 나란히 놓고 함수 이름과 프레임, 입력 데이터의 해시가 모두 같은 호출을 비교한다. 한쪽만 후보를 돌려주거나 두 목록에 모두 후보가 있지만 내용이 처음으로 달라진 시점을 찾는다. 양쪽 모두 빈 목록이고 진단 메시지만 다르면 건너뛴다. 프로그램이 맨 위 후보만 쓰더라도 목록 맨 아래의 후보가 다르면 차이로 잡힌다. 따라서 두 응답이 달라졌다는 기록만으로는 프로그램이 실제로 다른 경로를 택했는지 알 수 없다. [§III.C](https://arxiv.org/pdf/2612.32182v1#page=3)

그 지점까지는 원래 실행과 호출 이력이 일치하는지 해시로 검증하며 재현한다. 문제가 된 호출에서는 J가 평소처럼 난수를 뽑고 계산 시간을 쓰면서 끝까지 풀게 둔다. **15번 배치에서 프로그램에 N의 빈 목록을 딱 한 번 전달하자 다른 위치를 잡는 재시도가 되살아났고, 이후 J로 계속 실행해 과제를 마쳤다.** 대조군은 같은 프로세서 코어에서 번갈아 실행하되 J가 계산한 응답을 그대로 건넨다. 이렇게 하면 응답 한 번이 뒤의 실행 경로를 바꿔 결과까지 뒤집을 수 있는지 시험할 수 있다. 11번째 프레임에서 어떤 물리적 원인으로 실패했는지는 논문에 나오지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.32182v1#page=3) · [§IV.B](https://arxiv.org/pdf/2612.32182v1#page=4)

{% assign intervention = page.figures[1] %}
{% include paper-figure.html figure=intervention lang="ko" %}

### 서랍을 밀다 멈춘 또 다른 사례

Franka Research 3는 팔 하나에 관절이 일곱 개다. 손의 목표는 위치 세 축과 방향 세 축으로 정한다. 그래서 손을 같은 위치와 방향에 두고도 팔꿈치를 움직일 여지가 생긴다. 별도 실험의 damped least squares(DLS) solver는 80단계에 걸쳐 6 × 7 Jacobian으로 손의 자세 오차를 줄인다. 여기에 남는 자유도를 써서 각 관절이 가동 범위의 중앙에 가까워지도록 유도하는 항을 더할 수 있다. C는 이 보조 목표를 켠 설정이다. Z는 목표 각도를 현재 각도로 둬서 두 번째 항의 값이 0이 된다. 여분의 자유도를 구분해 내는 투영 연산은 두 설정 모두 수행한다. [식 2](https://arxiv.org/pdf/2612.32182v1#page=2)

첫 그림에 나온 771줄짜리 프로그램에는 직선으로 접근하지 못하면 다른 경로를 탐색하는 코드가 있다. 하지만 서랍을 밀기 시작한 뒤에는 직선을 따라가지 못하는 순간 안쪽 반복문을 빠져나간다. C로 실행할 때는 서랍을 완전히 닫았다. Z로 바꾸니 한 구간을 17% 진행한 곳에서 멈췄고 서랍은 98.2% 열린 상태로 남았다. 17%는 팔이 해당 구간을 따라간 비율이고, 98.2%는 최종 서랍의 열린 정도다. 바꾼 부분은 앞에서 자세 후보를 구하는 함수뿐이었고 직선 경로를 따라가는 함수는 그대로였다. [Explicit Intelligence가 선반에서 상자 하나를 옮기는 여덟 단계 내내 일관된 IK 해를 따라갈 수 있는지 확인하는 방식](/paper/p/2612.26639/)을 보면 나중에 막힐 자세를 계획 단계에서 걸러내는 방법도 비교해 볼 수 있다. [Fig. 1과 Table I](https://arxiv.org/pdf/2612.32182v1#page=2)

### 서랍이 닫히면 그 경로도 쓸 수 있을까?

저자들은 MuJoCo 3.3.7에서 카메라를 지지하는 아치 밑에 로봇 팔 두 대를 놓았다. 물리 계산은 1,200 Hz, 제어는 30 Hz, 접촉 검사는 120 Hz로 수행한다. 로봇은 이동 거리가 17 cm인 서랍을 열어 블록을 넣고 서랍을 닫은 뒤 안정적으로 손을 떼야 한다. 마지막 0.2초 동안 서랍이 열린 정도는 10% 이하여야 한다. 두 번째 과제에서는 양팔이 똑같은 컵을 하나씩 잡아 지정된 영역 안에서 두 컵이 안정적으로 포개지게 한다. [§III.B](https://arxiv.org/pdf/2612.32182v1#page=2)

**Task success**는 실행 제한 시간이 지나도 물리적 목표를 달성했는지로 판정한다. 다음으로 성공한 실행 가운데 어떤 경로를 받아들일지 정하는 **trajectory admission**에는 정상 종료, 속도 제한 준수, 주변 구조물과의 거리, 그리퍼 양쪽 패드가 동시에 닿은 접촉 표본 12개 이상이 필요하다. 새 시뮬레이션에서 명령을 다시 실행해 같은 경로가 나와야 하고, 거의 같은 상태에서 서로 반대되는 동작을 내리는 문제도 없어야 한다. 가령 서랍 과제에서 두 팔은 서로 20 mm 이상, 아치와는 60 mm 이상 떨어져야 한다. 따라서 블록을 넣고 서랍을 닫아도 팔끼리 너무 가까이 지나갔다면 성공 기록은 남고 그 경로는 탈락한다. [§III.B](https://arxiv.org/pdf/2612.32182v1#page=3)

## 평가 결과

### 한쪽 solver가 어떤 코드에서든 더 좋았을까?

저자들은 독립적인 코드 생성 두 건을 한 묶음으로 두고, 두 solver 설정을 하나씩 무작위로 배정했다. gpt-6.3-astra가 개발용 배치 두 개에서 여섯 차례 코드를 작성하고 수정한다. 매번 직전 코드와 자기 설정에서 얻은 성공 여부, 상태 요약, 실행 진단을 받는다. 전체 묶음 중 절반에는 다른 로봇에서 얻은 궤적도 정렬하지 않은 채 제공한다. 개발 점수가 가장 높은 코드를 고르고 동점이면 더 늦게 작성한 것을 택한다. 이때부터는 프로그램을 고정하고 언어 모델을 더 호출하지 않는다. 실험별로 개발 전에 따로 떼어 둔 배치 20개를 공개해 각 프로그램을 두 설정에서 모두 실행한다. [§§III.A–B](https://arxiv.org/pdf/2612.32182v1#page=3)

아래 표는 모두 저자들의 MuJoCo 환경에서 물리적 과제의 성공 여부를 센 결과다. 서랍은 행마다 프로그램 8개, 컵은 6개에 각각 배치 20개를 조합했다. 화살표 앞은 개발할 때 쓴 설정이다. S는 주변 물체와의 거리와 팔 자세를 조절하는 플러그인을 켠 조건이다. N은 이를 끈 조건이며, TRF에서 변수 스케일을 1로 둔 기준선이기도 하다. [Table II](https://arxiv.org/pdf/2612.32182v1#page=4)

| 과제와 변경 방향 | 기존 성공 | 변경 후 성공 | 성공 → 실패 | 실패 → 성공 |
| --- | ---: | ---: | ---: | ---: |
| 서랍 · DLS C → Z | 140/160 | 58/160 | 82 | 0 |
| 서랍 · DLS Z → C | 125/160 | 94/160 | 44 | 13 |
| 서랍 · TRF N → J | 110/160 | 117/160 | 7 | 14 |
| 서랍 · TRF J → N | 135/160 | 120/160 | 27 | 12 |
| 서랍 · 플러그인 S → N | 147/160 | 109/160 | 45 | 7 |
| 서랍 · 플러그인 N → S | 114/160 | 128/160 | 12 | 26 |
| 컵 · 플러그인 S → N | 120/120 | 118/120 | 2 | 0 |
| 컵 · 플러그인 N → S | 120/120 | 120/120 | 0 | 0 |

DLS에서 두 방향을 합치면 성공률이 82.8%에서 47.5%로 35.3%p 떨어졌다. 개발할 때의 설정이 영향을 미쳤는지 보려면 두 행 모두에서 실행 설정 C가 Z보다 얼마나 나은지를 계산하면 된다. C로 개발한 코드는 C로 실행했을 때 160건 중 82건 더 성공했다. Z로 개발한 코드는 C로 실행하면 160건 중 31건 덜 성공했다. 이 두 차이를 빼면 (82 − (−31))/160으로, **개발 설정과 실행 설정의 상호작용은 70.6%p**다. 여덟 묶음 모두 같은 방향이었다. 묶음 단위로 부호를 뒤집는 정확 검정에서 p = 0.0078이고 95% 신뢰구간은 53.3~95.0%p다. [식 1](https://arxiv.org/pdf/2612.32182v1#page=2) · [§IV.A](https://arxiv.org/pdf/2612.32182v1#page=3)

TRF에서는 어느 설정으로 개발한 코드든 J에서 총 성공 수가 더 높았다. 상호작용은 5.0%p로 작았다(p = 0.727). 그래도 N에서 J로 바꿀 때 기존 성공 7건을 잃고 새 성공 14건을 얻었다. **반대 방향에서는 기존 성공 135건 중 27건이 N에서 실패했고, J를 그대로 두고 다시 실행하면 135건 모두 성공했다.** 반복 실행은 기존 성공이 재현되는지 확인한다. 상호작용 검정은 J와 N의 상대적인 우위가 코드를 개발한 조건에 따라 달라지는지 묻는다. 두 설정의 우위가 비슷해도 특정 배치에서 성공을 잃을 수 있다. [Table II와 §IV.A](https://arxiv.org/pdf/2612.32182v1#page=4)

업데이트를 받아들일 때 이 구분이 중요하다. [BennuFork는 열쇠 삽입 성공을 총 6건 늘린 코드 수정을 기각했다.](/paper/p/2612.07080/) 한 배치에서 세 번 모두 성공하던 것이 한 번으로 줄었기 때문이다. 여기서는 코드를 그대로 둔 상태에서도 이런 손실이 발생했다. 어떤 기준으로 합격을 정하는지도 결과에 영향을 준다. 서랍에서 플러그인을 끄면 과제 성공 147건 중 45건을 잃었고, 이미 채택한 경로 142건 중에는 57건이 탈락했다. 컵에서는 모든 조건을 합쳐 480회 중 478회 성공했으므로 과제 성공률만으로 개선을 확인할 여지가 작았다. [§IV.A](https://arxiv.org/pdf/2612.32182v1#page=4)

### 응답 한 번으로 설명할 수 있는 범위

저자들은 DLS 호출 13,663건을 조사했다. 실제 풀이에 들어간 호출 중 목표 자세에 수렴한 비율은 C가 92.7%, Z가 94.0%로 비슷했다. 그런데 관절을 가동 범위 중앙으로 유도하면 어깨 쪽 링크가 아치에 더 가까워졌다. 거리 검사를 거쳐 후보가 하나라도 남은 비율은 C에서 45.7%, Z에서 54.1%였다. 아치를 30 cm 높여 위쪽 가로대와 관련된 경고 1,569건을 모두 없애도 옆 기둥 때문에 한쪽에서만 후보가 나온 161건은 그대로 남았다. [§§IV.B–C](https://arxiv.org/pdf/2612.32182v1#page=5)

DLS에서 원래 성공했던 265건을 다시 보자. 설정 교체 뒤 126건은 실패했고 139건은 계속 성공했다. 처음 달라진 응답을 원래대로 돌리면 126건 중 55건이 되살아나는 한편, 139건 중 11건은 새로 실패했다. 응답에 손대지 않은 대조군에서는 한 건도 바뀌지 않았다. 순증은 265건 중 44건으로 16.6%p이지만 여덟 묶음 중 순증이 나타난 곳은 여섯 묶음이었다(p = 0.078). 표에 따로 적힌 p = 0.0012는 두 설정에서 모두 성공했던 139건에 교체가 손실을 일으켰는지 검정한 값이다. 전체 순증은 저자들이 정한 유의수준 5%에 도달하지 못했다. [Table III](https://arxiv.org/pdf/2612.32182v1#page=5)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

C에서 Z로 바꾼 실행 중 Z만 후보를 제시한 경우로 좁히면, 원래 빈 목록을 건네 실패 54건 중 21건을 회복하고 성공 43건 중 3건을 잃었다. 회복한 21건 중 20건은 프로그램 두 개에 집중됐다. TRF에서 처음 달라진 응답을 원래대로 돌렸을 때는 실패 34건 중 12건을 회복했다. 여기에는 N에서 J로 바꾸며 잃은 7건 중 4건이 포함된다. 두 TRF 설정에서 모두 성공한 사례에는 이 실험을 하지 않아 새로 잃을 성공이 몇 건인지, 순효과가 얼마나 될지는 알 수 없다. [Table III](https://arxiv.org/pdf/2612.32182v1#page=5)

## 추가 분석

필자는 controller를 배포할 때 성공 기록과 함께 solver 설정과 처음 달라진 후보 목록도 남기겠다. 새로 생긴 유효한 후보 하나 때문에 실패를 복구하던 경로가 닫힐 수 있기 때문이다.

**한계(저자).** 언어 모델 하나와 시뮬레이션 과제 두 가지를 사용했고 같은 조건에서 사람이 짠 코드와 비교하지 않아, 이런 민감성이 언어 모델이 작성한 프로그램의 특성인지 판단할 수 없다. [§V](https://arxiv.org/pdf/2612.32182v1#page=6)

**확인 제안.** 두 TRF 설정에서 모두 성공한 나머지 사례에도 응답 한 번을 교체하고 원래 응답을 유지하는 대조군을 짝지어 실행해, 새로 잃는 건수와 이미 확인한 회복 12건을 비교해 볼 수 있다.
