---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoboNemesis: Active Testing of Agentic Robotics"
description: "RoboNemesis found solvable layouts that defeated 366 of 490 perfect-scoring robot programs in simulation. Why did so few failures transfer between coders?"
paper_id: "arxiv:2612.35259"
permalink: /paper/p/2612.35259/
comment_id: paper-2612.35259
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Cunjun Yu", "Yuyao Liu", "Anxing Xiao", "Yiqing Xu", "David Hsu"]
affiliations: ["NVIDIA Research", "Stanford University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.35259v1
aliases: ["RoboNemesis", "LIBERO-Plus", "KinDER"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.35259v1
  - label: Project
    url: https://research.nvidia.com/labs/agentic-robot-intelligence-lab/projects/robneme/
summary: "RoboNemesis reads a robot program, looks for a layout that defeats it and asks an independent solver to complete the same task. In simulation it found such a case for 366 of 490 programs that passed every fixed test."
summary_ko: "RoboNemesis는 로봇 코드를 읽고 그 프로그램이 실패할 배치를 찾은 뒤 독립적인 solver로 같은 과제를 풀어 본다. 시뮬레이션의 고정 시험을 모두 통과한 프로그램 490개 중 366개에서 이런 반례가 나왔다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, contribution.benchmark, contribution.system, contribution.empirical-analysis, artifact.evaluation-protocol, system.code-as-policy, agent.code-generation, audittarget.benchmark-audit, issue.metric-validity, evalcoverage.multi-task-evaluation, goal.robustness, goal.generalization]
featured_tags: [topic.agentic-robotics, system.code-as-policy, artifact.evaluation-protocol, probe.stress-test, evalenv.simulation]
conditions:
  - label: "Passive evaluation · 10 LIBERO-Plus spatial tasks with unseen layouts and initial robot states"
    source: "§§III, V-A, Figs. 1c and 2, Table I"
    tags: [methodrole.baseline, evalenv.simulation, exposure.held-out, unseen.unseen-layout, robust.object-perturbation, statistics.multiple-seeds, action.policy-code, metric.success-rate, protocol.automated-scoring]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "Passive evaluation · 22 KinDER physical reasoning families on 100 unseen seeds"
    source: "§§III and V-A, Table I"
    tags: [methodrole.baseline, evalenv.simulation, exposure.held-out, statistics.multiple-seeds, action.policy-code, metric.success-rate, protocol.automated-scoring]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input]
  - label: "Active testing · two testers, five runs each, up to 60 valid instances per run"
    source: "§§IV-A–C and V-A–B, Eqs. 1–3, Table I and Fig. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, family.llm, agent.tool-use, role.verifier, probe.stress-test, probe.re-evaluation, probe.independent-judge, robust.object-perturbation, protocol.automated-scoring, metric.sample-count, auditoutcome.failure-mode]
  - label: "LIBERO-Plus · black bowl beside the cabinet, opposite rim validation"
    source: "§I, Figs. 1c and 2, §§IV-A–B and V-A"
    tags: [methodrole.proposed-method, evalenv.simulation, role.planner, role.verifier, task.grasping, task.pick-and-place, scenario.tabletop, robust.object-perturbation, probe.error-analysis, protocol.qualitative-demo]
  - label: "Transfer · same task, change coder or synthesis harness and retest validated failures"
    source: "§IV-C, Eq. 4, §V-C and Table I"
    tags: [evalenv.simulation, probe.re-evaluation, probe.stress-test, auditoutcome.failure-mode, auditoutcome.performance-gap]
  - label: "Synthesis harness comparison · iterative coding, relational structure or fixed-set candidate search"
    source: "§§V-A and V-E, Table I, harness rows and shared-task contrasts"
    tags: [evalenv.simulation, family.llm, action.policy-code, statistics.confidence-interval, probe.matched-baseline, auditoutcome.performance-gap]
  - label: "Failure analysis · merge repeated assumptions and classify confirmed families"
    source: "§IV-A, §V-D and Fig. 4"
    tags: [family.llm, protocol.offline-evaluation, probe.error-analysis, auditoutcome.failure-mode, goal.interpretability, dataquality.annotation-agreement]
figures:
  - image: /paper/p/2612.35259/images/bowl-validation.webp
    alt:
      en: "A line of code selects the rim toward the robot base. A cabinet blocks the wrist and a second solver reaches the opposite rim."
      ko: "로봇 베이스 쪽 테두리를 고르는 코드, 찬장에 막힌 손목, 반대쪽 테두리로 접근하는 별도 solver."
    caption:
      en: "Follow the highlighted offset to the red circle at the wrist. The feedback arrow leads back to the tester. The far right shows how the validator solves the same layout."
      ko: "강조한 위치 계산식과 손목의 빨간 원을 함께 보자. 위쪽 피드백은 시험자에게 돌아간다. 오른쪽 끝은 같은 배치를 푼 validator의 접근 방향이다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.35259v1#page=2
  - image: /paper/p/2612.35259/images/break-runs.png
    alt:
      en: "Histogram of the number of successful searches out of five for each of 490 perfect-scoring programs, split by tester."
      ko: "만점 프로그램 490개에서 다섯 번의 탐색 중 몇 번 반례를 찾았는지 시험자별로 그린 분포."
    caption:
      en: "Read the leftmost bars as the share of programs that survived all five runs. The rightmost bars count programs for which every search found a validated failure."
      ko: "맨 왼쪽 막대는 다섯 번 내내 반례가 나오지 않은 프로그램의 비율이다. 맨 오른쪽은 매번 검증된 실패를 찾은 프로그램의 비율이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.35259v1#page=4
  - image: /paper/p/2612.35259/images/physical-assumptions.webp
    alt:
      en: "Six pairs of simulated scenes show failures involving clearance, initial robot pose, reach, object geometry, object count and contact."
      ko: "접근 공간, 로봇 초기 자세, 도달 거리, 물체 형상, 물체 수, 접촉 결과에 관한 가정이 깨지는 시뮬레이션 여섯 쌍."
    caption:
      en: "Read each column down from the green assumption to the initial state and the outcome. In the last column, shaking leaves a smaller dish caught on the bowl."
      ko: "각 열의 초록색 가정에서 아래로 초기 상태와 실행 결과를 따라가면 된다. 마지막 열에서는 그릇을 흔들어도 작은 용기가 걸린 채 함께 들린다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.35259v1#page=5
---

## At a Glance

- **Problem.** Two programs can pass every test while relying on different amounts of space around a bowl.
- **Contribution.** RoboNemesis searches for a solvable starting state that defeats each frozen program within the original task rules.
- **Novelty.** A tester reads the code and watches the robot move. It predicts where the same error will recur, while a separate solver demonstrates a way to finish.
- **Evidence.** Across LIBERO-Plus and KinDER in simulation, at least one of two testers found a counterexample for 366 of 490 programs with 100% success on fixed tests.
- **Limitation.** The programs read ground-truth object states. The study leaves open how much the search gains at equal cost or with camera input.

{% assign bowl = page.figures[0] %}{% include paper-figure.html figure=bowl lang="en" %}

## Tasks and Protocol

### The robot knows where the bowl is

In a LIBERO-Plus kitchen, the robot must pick up the black bowl beside the cookie box and leave it on the plate. A program written by Claude Opus 5.5 succeeds on every benchmark trial. Slide the bowl closer to the wooden cabinet and the wrist hits the cabinet before the gripper can get into position. The program still has the correct bowl coordinates. What changed is the space available to approach it. [Fig. 1c and §I](https://arxiv.org/pdf/2612.35259v1#page=1)

The code in Figure 2 explains why moving the bowl carries the problem with it. At the start of the phase, the program stores the direction toward the robot base in `self.dir`. It copies the bowl position, adds `self.dir * r` to the horizontal coordinates and sets the height to `rim_z - d`. The selected point follows the bowl, but the grasp always favors the rim facing the base. The calculation needs room for the wrist beside that rim. Accurate localization alone cannot supply that clearance. [Fig. 2](https://arxiv.org/pdf/2612.35259v1#page=2)

A coding agent can try its own layouts and revise its program during development. It knows the same parameter ranges as the tester. Once development ends, the program stays fixed. The tester, called the **nemesis**, starts a search from a sampled benchmark instance. It inspects the source, runs the program in simulation and uses the resulting trajectory and outcome to choose another initial state. The goal and time limit stay put. An out-of-range pose, overlapping objects or a bowl already on the plate would disqualify a proposal before execution. [§III](https://arxiv.org/pdf/2612.35259v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.35259v1#page=3)

### What one success and eleven failures establish

A blocked wrist leaves an obvious question. Could this robot have finished in time from that position? The **validator** tries an independent reference solution under the same dynamics and deadline. On LIBERO-Plus it uses a planner with access to the full geometry. On KinDER it runs the released RoboCode program. If the reference fails, a separate coding agent gets the same black-box simulator and object states as the original coder and searches for a solution to just this instance. If neither succeeds, the evaluator discards the case. Its solvability remains unknown. [§IV-B](https://arxiv.org/pdf/2612.35259v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.35259v1#page=4)

The validator grasps the opposite rim and puts the bowl on the plate, turning the blocked approach into a validated failure. One such instance is enough to break the program. The successful trajectory belongs to the validator. The original program still takes its old approach on the next trial. [Fig. 2 and Eq. 1](https://arxiv.org/pdf/2612.35259v1#page=2)

The eleven failures in the diagram support a second claim, that the clearance assumption predicts a **family** of errors. Before trying further layouts, the tester records the assumption, its trigger, a prediction that could be wrong and the supporting code. It then has to find at least ten more validated failures violating that assumption. Each instance can support at most one family. Within a run, a new family needs a reason to distinguish it from earlier ones. Across runs the authors merge similar names and triggers for each program, then use an independent language model to categorize the families. [§IV-A](https://arxiv.org/pdf/2612.35259v1#page=3)

### How much searching did a failure take?

Claude Opus 5.5 and GPT-6 Astra each conduct five independent searches per program, with at most 60 valid instances per search. The **break rate** counts the share of searches that find a validated failure. The **budget to break** averages the index of the first such instance, assigning 60 whenever the search finds none. In the authors’ numerical example only one search succeeds, at instance 22. The break rate is 1/5, or 20%. The budget is (22 + 4 × 60) / 5 = 52.4 instances. Later examples used to confirm a family cannot move that first discovery. [Eqs. 2–3](https://arxiv.org/pdf/2612.35259v1#page=3)

## What the Benchmark Reveals

### When every fixed test passes

The preliminary experiment spans ten LIBERO-Plus spatial manipulation tasks and 22 KinDER physical reasoning families. The policies read simulator object states, so the authors vary layouts and initial robot states on LIBERO-Plus. They use unseen seeds with stronger perturbations there and 100 unseen seeds on KinDER. The paper gives no corresponding LIBERO-Plus seed count. Nine coders work under three sets of rules for writing programs, called harnesses. Programs with at least 10% benchmark success qualify for active testing. Of the 794 tested, 490 scored 100%. [§V-A and Table I](https://arxiv.org/pdf/2612.35259v1#page=4)

| Tester in simulation · 490 perfect programs | Mean break rate | Mean budget in instances | Survived all five searches |
| --- | ---: | ---: | ---: |
| Claude Opus 5.5 | 46% | 42.4 | 166/490 |
| GPT-6 Astra | 50% | 40.2 | 149/490 |

The two survivor lists overlap in 124 programs. Subtracting from 490 gives 366 programs with at least one confirmed counterexample across the ten searches, about 75%. A program that broke once and one that broke every time each contribute one to that count. Figure 3 shows how much repeatability differs. Astra found a failure in every search for 31% of the programs and in just one search for 11%. None of these percentages estimates how often a randomly placed bowl will defeat the robot. [Fig. 3 and Table I](https://arxiv.org/pdf/2612.35259v1#page=4)

{% assign runs = page.figures[1] %}{% include paper-figure.html figure=runs lang="en" %}

### Could everyone just reuse the same hard layouts?

A tester could find dozens of ways to obstruct one rim and only one way to expose a reach error. Replaying all of them would give the clearance error much more weight. The authors sample one or two validated cases per distinct assumption, check that the source program still fails and replay those starts on another program for the same task. They average within each assumption so that a prolific one gets the same vote as a rare one. [Eq. 4](https://arxiv.org/pdf/2612.35259v1#page=3)

Changing the coder while keeping the harness gives 10% transfer to another perfect program. Keeping the coder and changing the harness gives 14%. Direction matters. Failures discovered on programs written by GPT-6.2 Astra break other coders’ programs 20% of the time. In the reverse direction, those Astra programs fail on 5% of the cases from others. Here GPT-6.2 Astra wrote the code. The tester called Astra in the table is GPT-6 Astra. [Table I and §V-C](https://arxiv.org/pdf/2612.35259v1#page=4)

Now give each program the whole pool of failures from other coders and ask whether even one case defeats it. On tasks with cross-coder failures, the pooled cases broke 46% of perfect programs and five active searches broke 70% of that same subset. The 24 percentage point gap measures extra coverage at the program level under these protocols. The authors give neither the subset size nor a cost match. They reserve comparisons per test instance and per API dollar for future work. [§V-C](https://arxiv.org/pdf/2612.35259v1#page=4) · [§VI.2](https://arxiv.org/pdf/2612.35259v1#page=5)

### Where the programs differ

RoboCode lets the coder iterate freely. The authors reimplement RAPID’s relational program structure and ASPIRE’s selection of candidates on a fixed set, omitting both methods’ prebuilt low-level libraries. The original [ASPIRE uses execution traces to turn a repair into a reusable skill](/paper/p/2607.00272/). The harness comparison here concerns how a candidate wins selection. [§V-A](https://arxiv.org/pdf/2612.35259v1#page=4)

| Synthesis harness | Perfect / attacked | Opus break rate | Astra break rate |
| --- | ---: | ---: | ---: |
| RoboCode | 177/264 | 41% | 46% |
| RAPID | 169/265 | 41% | 44% |
| ASPIRE | 144/265 | 58% | 62% |

Those columns average over different sets of perfect programs. Table I also matches coder and task, comparing each harness against the other harnesses. ASPIRE’s excess break rate is 22 points with Opus and 20 with Astra. Those contrasts use a different reference from the 17 points obtained by subtracting RoboCode’s 41% from ASPIRE’s 58% in the Opus column. [Table I](https://arxiv.org/pdf/2612.35259v1#page=4) · [§V-E](https://arxiv.org/pdf/2612.35259v1#page=5)

{% assign families = page.figures[2] %}{% include paper-figure.html figure=families lang="en" %}

The broken perfect programs average about four failure families each. One program expects four blocks and leaves others unsorted when given twenty. Another expects shaking to separate two dishes and lifts both. After the tester identifies an assumption, the reported failure frequency rises from 16% to 65% on new instances targeting it. Independent searches rediscover the assumption 27% of the time on the same program and 1.5% on another program for the same task. The prediction appears useful for choosing the next test of that particular implementation. [Fig. 4 and §V-D](https://arxiv.org/pdf/2612.35259v1#page=5)

## Further Analysis

For each failed grasp I would keep the line that selects the approach, the blocking layout and the independent successful motion together. That record lets a reviewer distinguish a poor approach from a task whose feasibility is still unknown.

**Limitation (my reading).** A weak validator can hide genuine failures, and the reported search results leave open whether feedback improves the next program. [§IV-B](https://arxiv.org/pdf/2612.35259v1#page=3) · [§VI.1](https://arxiv.org/pdf/2612.35259v1#page=5)

**Proposed check.** Give two copies of the same tester equal simulator budgets and the same validator, hide the source from one copy and compare how often each finds a solvable wrist obstruction on the same frozen programs.

### Related Papers

- [LOGIC explores competing grasp directions before selecting a program](/paper/p/2612.30258/), placing the geometric question earlier in development.
- [The Vase Test compares a passing score with damage to objects left on the bench](/paper/p/2612.17223/), checking what the stated goal leaves out.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 두 프로그램 모두 고정 시험에서 만점을 받아도 그릇 주위에 접근 공간이 얼마나 필요하다고 가정하는지는 서로 다를 수 있다.
- **기여.** RoboNemesis는 완성된 프로그램을 고정한 뒤 원래 과제의 허용 범위 안에서 로봇이 풀 수 있는데도 이 코드가 실패하는 초기 상태를 찾는다.
- **Novelty.** 시험자는 코드와 실행 궤적을 보고 같은 오류가 반복될 조건을 예측한다. 별도의 solver가 그 배치에서 실제로 목표에 도달하는 동작을 보인다.
- **검증.** LIBERO-Plus와 KinDER 시뮬레이션에서 고정 시험 success rate가 100%인 프로그램 490개 중 366개에 대해 두 시험자 중 적어도 하나가 반례를 찾았다.
- **한계.** 프로그램은 물체의 ground-truth state를 받았다. 비용을 맞추거나 카메라로 물체 상태를 추정할 때 탐색의 이점이 얼마나 남을지는 미확인이다.

{% assign bowl = page.figures[0] %}{% include paper-figure.html figure=bowl lang="ko" %}

## 과제와 평가 절차

### 로봇은 그릇이 어디 있는지 알고 있다

LIBERO-Plus의 주방에서 쿠키 상자 옆 검은 그릇을 집어 접시 위에 놓아야 한다. Claude Opus 5.5가 작성한 프로그램은 benchmark의 모든 시험에서 이 일을 해냈다. 그런데 그릇을 나무 찬장 가까이 옮기자 gripper가 잡을 위치에 도달하기 전에 손목이 찬장에 걸렸다. 프로그램이 읽은 그릇 좌표는 여전히 정확했다. 달라진 것은 손목이 지나갈 수 있는 공간이다. [Fig. 1c와 §I](https://arxiv.org/pdf/2612.35259v1#page=1)

Fig. 2의 코드를 보면 그릇 위치에 맞춰 파지점도 움직이는데 왜 실패하는지 알 수 있다. 프로그램은 동작을 시작할 때 로봇 베이스를 향하는 방향을 `self.dir`에 저장한다. 그릇 위치를 복사해 수평 좌표에 `self.dir * r`을 더하고 높이를 `rim_z - d`로 정한다. 그릇이 어디로 이동하든 이 계산을 거치면 항상 베이스를 향하는 쪽 테두리를 잡게 된다. 그 테두리 옆에 손목이 들어갈 만큼 공간이 있어야 한다는 가정이 숨어 있다. 물체의 위치를 더 정확히 알아도 그 공간을 확보할 수는 없다. [Fig. 2](https://arxiv.org/pdf/2612.35259v1#page=2)

프로그램을 만드는 coding agent는 개발 중에 직접 배치를 구성하고 코드를 고칠 수 있다. 바꿔 볼 수 있는 변수의 범위도 나중에 시험자가 받는 것과 같다. 개발이 끝나면 여기까지 만든 코드를 고정한다. **Nemesis**라고 부르는 시험자는 benchmark에서 초기 사례 하나를 뽑아 탐색을 시작한다. 소스 코드를 읽고 시뮬레이션에서 프로그램을 실행한 다음, 궤적과 결과를 보고 다음에 어떤 초기 상태를 시험할지 정한다. 목표와 제한 시간은 그대로다. 물체의 자세가 허용 범위를 벗어나거나 물체끼리 겹치거나 그릇이 이미 접시 위에 있다면 실행 전에 그 제안을 제외한다. [§III](https://arxiv.org/pdf/2612.35259v1#page=2) · [§IV-A](https://arxiv.org/pdf/2612.35259v1#page=3)

### 성공 한 번과 실패 열한 번은 무엇을 입증하나

손목이 걸렸다는 사실만으로는 이 로봇이 그 자리에서 제한 시간 안에 과제를 끝낼 방법이 있었는지 알 수 없다. **Validator**는 로봇과 동역학, 제한 시간을 고정한 채 원래 코드를 만든 에이전트와 독립적인 해법부터 시도한다. LIBERO-Plus에서는 장면의 전체 형상 정보를 쓸 수 있는 planner를 돌리고, KinDER에서는 RoboCode가 공개한 프로그램을 실행한다. 이 방법이 실패하면 별도의 coding agent가 원래 작성자와 같은 black-box simulator와 물체 상태를 받아 그 배치 하나를 풀 동작 순서를 찾는다. 두 방법 모두 성공하지 못하면 해결 가능성은 미확인으로 남고 해당 사례는 집계에서 빠진다. [§IV-B](https://arxiv.org/pdf/2612.35259v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.35259v1#page=4)

Validator가 그릇의 반대쪽 테두리를 잡고 접시 위에 올려놓으면서 손목이 막혔던 시도가 검증된 실패로 인정된다. 이런 사례 하나면 원래 프로그램이 풀 수 있는 배치에서 실패했다는 사실이 확정된다. 반대쪽으로 접근해 성공한 궤적은 validator가 만든 것이다. 원래 프로그램은 다음 시험에서도 기존 방식으로 접근한다. [Fig. 2와 식 1](https://arxiv.org/pdf/2612.35259v1#page=2)

그림에 적힌 실패 11건은 같은 공간 가정으로 여러 오류를 예측할 수 있는지 확인하는 데 쓰인다. 저자들은 같은 물리적 가정이 깨져 생기는 실패들을 **failure family**로 묶는다. 시험자는 첫 실패 후 다른 배치를 시험하기 전에 가정, 그 가정이 깨지는 조건, 틀릴 수도 있는 예측, 근거가 된 코드를 기록한다. 이어서 그 가정을 어긴 다른 배치에서 검증된 실패를 적어도 열 건 더 찾아야 한다. 한 사례는 최대 한 family만 뒷받침할 수 있다. 같은 탐색 중에 새 family를 제시하려면 앞서 찾은 것과 무엇이 다른지도 밝혀야 한다. 여러 탐색의 결과를 합칠 때는 프로그램별로 이름과 발생 조건이 유사한 항목을 통합하고 독립적인 언어 모델이 유형을 분류한다. [§IV-A](https://arxiv.org/pdf/2612.35259v1#page=3)

### 반례 하나를 찾으려면 얼마나 시험해야 하나

Claude Opus 5.5와 GPT-6 Astra가 프로그램 하나당 각각 다섯 번씩 독립적으로 탐색한다. 한 번의 탐색에서는 유효한 초기 상태를 최대 60개까지 시험한다. **Break rate**는 다섯 번 중 검증된 실패가 하나라도 나온 탐색의 비율이다. **Budget to break**는 몇 번째 배치에서 처음으로 검증된 실패를 찾았는지 평균한 값이다. 끝내 찾지 못한 탐색에는 상한인 60을 넣는다. 저자들의 계산 예시에서는 다섯 번 중 한 번만 반례를 찾았고, 그 탐색에서 처음 실패한 배치가 22번째였다. 따라서 break rate는 1/5로 20%이고 budget은 (22 + 4 × 60) / 5로 52.4개다. 그 뒤 같은 family를 확인하려고 사례를 더 모아도 최초 발견 순서는 바뀌지 않는다. [식 2–3](https://arxiv.org/pdf/2612.35259v1#page=3)

## 벤치마크에서 드러난 차이

### 고정 시험에서 만점을 받은 프로그램만 모으면

예비 실험은 LIBERO-Plus의 공간 조작 과제 10개와 KinDER의 물리 추론 과제군 22개를 다룬다. Policy는 시뮬레이터가 제공하는 물체 상태를 직접 읽는다. 이에 맞춰 LIBERO-Plus에서 바꾼 것은 물체 배치와 로봇의 초기 상태다. 개발 때 보지 못한 seed에 더 강한 교란을 주고 평가했다. KinDER에서는 보지 못한 seed 100개를 썼다. LIBERO-Plus 쪽 seed 수는 논문에 적혀 있지 않다. 코드를 작성한 에이전트는 9종이고, 각 에이전트가 프로그램을 만드는 절차와 도구를 정하는 **harness**는 세 종류다. 고정 시험 success rate가 10% 이상인 프로그램이 active testing 대상이 됐다. 실제로 시험한 프로그램 794개 중 490개가 만점이었다. [§V-A와 Table I](https://arxiv.org/pdf/2612.35259v1#page=4)

| 시뮬레이션 시험자 · 만점 프로그램 490개 | 평균 break rate | 첫 실패까지 평균 배치 수 | 다섯 번 모두 반례를 못 찾은 프로그램 |
| --- | ---: | ---: | ---: |
| Claude Opus 5.5 | 46% | 42.4 | 166/490 |
| GPT-6 Astra | 50% | 40.2 | 149/490 |

두 시험자가 모두 반례를 발견하지 못한 프로그램은 124개다. 490개에서 이를 빼면 총 열 번의 탐색 중 한 번이라도 반례가 나온 프로그램은 366개로 약 75%다. 한 번만 반례가 나온 프로그램도 매번 반례가 나온 프로그램도 여기서는 한 개씩 센다. Fig. 3에서 두 경우를 나눠 보면 Astra가 다섯 번 모두 반례를 찾아낸 프로그램은 전체의 31%, 다섯 번 중 한 번만 찾아낸 프로그램은 11%다. 이 비율들로 임의로 놓은 그릇을 로봇이 얼마나 자주 집지 못할지 추정할 수는 없다. [Fig. 3과 Table I](https://arxiv.org/pdf/2612.35259v1#page=4)

{% assign runs = page.figures[1] %}{% include paper-figure.html figure=runs lang="ko" %}

### 다른 프로그램에서 찾은 어려운 배치를 모아 쓰면 될까

그릇 옆을 가로막는 배치는 수십 개 찾았는데 로봇의 도달 거리 가정이 깨지는 배치는 한 개만 찾았다고 하자. 전부 그대로 쓰면 접근 공간에 관한 한 가지 오류가 전이율을 좌우한다. 저자들은 서로 다른 가정마다 검증된 실패를 한두 개씩 뽑아 원래 프로그램에서 여전히 실패하는지 재확인한다. 이어 같은 과제를 수행하는 다른 프로그램을 그 초기 상태에서 실행한다. 가정별로 먼저 실패 비율을 구하므로 사례를 많이 만들어 낸 가정과 드문 가정에 같은 비중을 줄 수 있다. [식 4](https://arxiv.org/pdf/2612.35259v1#page=3)

Harness를 고정하고 코드 작성자를 바꾸면 다른 만점 프로그램으로 실패가 전이되는 비율은 10%였다. 작성자를 고정하고 harness를 바꾸면 14%였다. 어느 방향으로 시험하는지도 중요하다. GPT-6.2 Astra가 작성한 프로그램에서 찾은 반례를 다른 작성자의 코드에 적용하면 20%에서 실패했다. 반대로 다른 작성자의 코드에서 찾은 반례에 GPT-6.2 Astra의 프로그램을 실행하면 5%에서 실패했다. 여기서 GPT-6.2 Astra는 코드 작성자다. 표에서 시험자로 표시한 Astra는 GPT-6 Astra다. [Table I과 §V-C](https://arxiv.org/pdf/2612.35259v1#page=4)

이제 다른 작성자들에게서 얻은 반례를 모두 모아 적용한 다음 하나라도 실패한 프로그램이 몇 개인지 센다. 작성자 간에 시험할 반례가 있는 과제에서 다른 코드의 반례를 모아 쓰면 만점 프로그램의 46%가 실패했고, 같은 집단에 프로그램별로 다섯 번씩 탐색을 돌리면 70%가 실패했다. 24%p는 이 두 절차로 실패를 찾아낸 프로그램 비율의 차이다. 저자들은 이 부분집합의 크기를 밝히지 않았고 두 절차의 비용도 맞추지 않았다. 배치 한 개당 또는 API 비용 1달러당 몇 개의 프로그램에서 실패를 찾는지 비교하는 실험은 후속 계획에 속한다. [§V-C](https://arxiv.org/pdf/2612.35259v1#page=4) · [§VI.2](https://arxiv.org/pdf/2612.35259v1#page=5)

### 프로그램을 만드는 절차에 따라 무엇이 달라지나

RoboCode에서는 작성자가 자유롭게 코드를 고치고 다시 실행할 수 있다. 저자들은 RAPID에서 관계를 중심으로 프로그램을 구성하는 방식을, ASPIRE에서 고정된 시험 세트로 후보를 고르는 방식을 가져와 다시 구현했다. 두 방법이 미리 제공하던 저수준 라이브러리는 제외했다. [원래 ASPIRE는 실행 기록을 바탕으로 코드 수정법을 재사용할 수 있는 skill로 만든다](/paper/p/2607.00272/). 여기서 ASPIRE를 해석할 때는 어떤 후보를 채택하는 절차를 가져왔는지에 주목할 필요가 있다. [§V-A](https://arxiv.org/pdf/2612.35259v1#page=4)

| 프로그램을 만든 harness | 만점 수 / 시험 대상 수 | Opus break rate | Astra break rate |
| --- | ---: | ---: | ---: |
| RoboCode | 177/264 | 41% | 46% |
| RAPID | 169/265 | 41% | 44% |
| ASPIRE | 144/265 | 58% | 62% |

이 표의 각 행에서 평균을 낸 만점 프로그램 집단은 서로 다르다. 원문의 Table I에는 작성자와 과제가 같은 경우만 골라 각 harness를 나머지 harness와 대조한 열도 있다. 이 조건에서 ASPIRE의 break rate는 나머지보다 Opus 기준 22%p, Astra 기준 20%p 높았다. 위 표의 Opus 열에서 ASPIRE 58%와 RoboCode 41%를 직접 빼서 얻는 17%p와는 비교 대상이 다르다. [Table I](https://arxiv.org/pdf/2612.35259v1#page=4) · [§V-E](https://arxiv.org/pdf/2612.35259v1#page=5)

{% assign families = page.figures[2] %}{% include paper-figure.html figure=families lang="ko" %}

반례가 발견된 만점 프로그램 하나에서 평균 네 개 정도의 failure family가 나왔다. 어떤 코드는 분류할 블록이 네 개라고 가정해 스무 개를 주면 나머지를 그대로 남겼다. 다른 코드는 그릇을 흔들면 작은 용기가 빠진다고 가정해 두 그릇을 함께 들어 올렸다. 시험자가 가정을 찾아낸 뒤 그 가정을 겨냥한 새 배치에서 관측한 실패 빈도는 16%에서 65%로 높아졌다. 독립적인 탐색에서 같은 가정을 다시 찾아낸 비율은 동일 프로그램에서 27%, 같은 과제의 다른 프로그램에서 1.5%였다. 한 구현에서 발견한 가정은 그 구현을 다음에 어떤 조건에서 시험할지 정하는 데 특히 유용해 보인다. [Fig. 4와 §V-D](https://arxiv.org/pdf/2612.35259v1#page=5)

## 추가 분석

필자라면 파지 실패마다 접근 방향을 고른 코드 한 줄과 경로를 가로막은 배치, 별도의 solver가 성공한 동작을 함께 남기겠다. 이 기록을 보면 접근 방향을 잘못 고른 사례와 해당 배치를 풀 수 있는지 여전히 모르는 사례를 구분할 수 있다.

**한계(필자의 판단).** Validator의 능력이 부족하면 실제 반례가 집계에서 빠질 수 있고, 발견한 실패를 작성자에게 알려 주면 다음 프로그램이 개선되는지도 아직 열려 있다. [§IV-B](https://arxiv.org/pdf/2612.35259v1#page=3) · [§VI.1](https://arxiv.org/pdf/2612.35259v1#page=5)

**확인 제안.** 같은 시험자 두 개에 동일한 시뮬레이션 예산과 validator를 주고 한쪽에만 소스 코드를 보여 준 뒤, 고정된 같은 프로그램들에서 손목이 막히지만 풀 수 있는 배치를 각각 얼마나 자주 찾아내는지 비교해 보자.

### 관련 논문

- [LOGIC은 프로그램을 고르기 전에 여러 파지 방향을 가정하고 시험한다](/paper/p/2612.30258/). 형상에 관한 가정을 개발 중 어느 시점에 검토하는지 비교할 수 있다.
- [The Vase Test는 합격 판정과 작업대에 남은 물체의 손상을 대조한다](/paper/p/2612.17223/). 명시한 목표에서 빠진 결과를 확인하는 방법이다.
