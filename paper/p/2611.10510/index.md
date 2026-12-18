---
layout: paper-brief
nav_exclude: true
section: paper
title: "ReSkill: Selective Self-Improvement for Robot Manipulation"
description: "ReSkill repairs individual robot skills and tests each change on the full task. Its frozen programs completed 62 of 80 real trials without runtime LLM calls."
paper_id: arxiv:2611.10510
permalink: /paper/p/2611.10510/
comment_id: paper-2611.10510
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-07
language: en
comments: true
authors: [Zheng Sun, Zhihao Li, Zhuo Li, Wenrui Liu, Xin Wang, Fei Chen]
affiliations: [The Chinese University of Hong Kong, "Openmind Intelligent Robot Co., Ltd."]
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2611.10510v2
aliases: [ReSkill]
resource_links:
  - {label: Project, url: "https://zainzh.github.io/ReSkill/"}
  - {label: Code, url: "https://github.com/ZainZh/ReSkill"}
summary: "A tape measure can land in the correct slot and still lean against its rim. ReSkill uses failures like this to revise a local skill, tests the change on the whole task, and deploys the retained program with no runtime LLM calls."
summary_ko: "줄자가 맞는 홈에 들어가도 한쪽이 테두리에 걸쳐 있으면 공구 정리는 끝나지 않는다. ReSkill은 이런 실패를 남긴 skill을 찾아 수정하고, 전체 task에서 효과를 확인한 뒤 채택한 프로그램을 runtime LLM 호출 없이 실행한다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, system.code-as-policy, agent.skill-library, agent.code-generation, goal.success-improvement, release.open-code, release.evaluation-code, release.demo-video]
featured_tags: [system.code-as-policy, agent.skill-library, bench.robodojo, statistics.paired-trials, transfer.sim-to-real]
conditions:
  - label: "Development · object-centric graph and local skills · compare candidate programs on matched layouts"
    source: "Fig. 2 and Sections 2.1–2.5"
    tags: [methodrole.proposed-method, family.llm, role.planner, role.verifier, agent.subgoal-planning, agent.failure-recovery, mechanism.iterative-refinement, action.policy-code, statistics.paired-trials, protocol.automated-scoring, metric.task-score, transfer.cross-task-transfer]
  - label: "RoboDojo · ARX X5 · ten tasks with audited observations · 282/337 recorded episodes"
    source: "Sections 2.6 and 3.1, Table 1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, scenario.multi-stage, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.closed-loop, modality.language, modality.proprioception, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, origin.simulated, use.policy-input]
  - label: "RoboDojo public-report references · different evaluation protocols"
    source: "Section 3.1 and Table 1"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, family.llm, family.vla, modelname.pi0-5, metric.success-rate]
  - label: "Store tools · eight versions on the same 40 development layouts · seating recovery"
    source: "Fig. 8 and Section 3.8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, bench.robodojo, agent.failure-recovery, task.grasping, task.pick-and-place, execution.closed-loop, metric.success-rate, statistics.paired-trials]
  - label: "Rebuilt scenes · one teleoperated demonstration per task · eight tasks with ten trials each"
    source: "Section 2.6 and Table 2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, transfer.real-to-sim, collectionmethod.teleoperation, datasource.robot-demonstrations, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Physical Xtrainer · frozen programs · eight tasks with ten trials each"
    source: "Section 3.2 and Table 2"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armcount.bimanual, task.pick-and-place, task.tool-use, scenario.tabletop, agent.failure-recovery, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, probe.error-analysis]
figures:
  - image: /paper/p/2611.10510/images/reskill-method.png
    alt: {en: "Task graph construction, revision of a failed node or its skill, and paired selection of a frozen policy.", ko: "Task graph 생성, 실패한 node 또는 skill 수정, paired evaluation을 거쳐 frozen policy를 선택하는 과정."}
    caption: {en: "Follow the failed node in the middle panel. Changing the order of stages and changing a skill implementation are two different edits, but both candidates must pass a whole-task evaluation before their code is retained.", ko: "가운데 패널에서 실패한 node를 따라가 보자. 단계 순서를 고칠 수도, skill 구현을 바꿀 수도 있다. 어느 쪽이든 전체 task를 실행해 평가한 뒤 코드를 채택한다."}
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.10510v2#page=5
  - image: /paper/p/2611.10510/images/reskill-tool-storage.png
    alt: {en: "Wrist views of a tilted tape measure and a plot of whole-task success across eight candidate versions.", ko: "기울어진 줄자를 다시 안착시키는 wrist view와 여덟 candidate version의 전체 task success rate."}
    caption: {en: "Read the wrist views across the top, then follow the branch from round 10. Two changes to plier placement lowered success on the same 40 layouts. Returning to round 10 and adding tilt-aware seating took the branch to 38/40.", ko: "위쪽 wrist view를 따라간 뒤 아래 그래프의 round 10에서 갈라진 선을 보자. 펜치 배치를 바꾼 두 수정은 같은 40개 layout에서 성공 횟수를 줄였다. Round 10에서 다시 출발해 기울기에 따라 눌러 주는 skill을 추가한 계보는 38/40에 도달했다."}
    locator: Fig. 8
    source: https://arxiv.org/pdf/2611.10510v2#page=18
---

## At a Glance

- **Problem.** A failed storage task gives little guidance if the only record is its final score. Grasping, transport, and the check after release can fail for different reasons.
- **Contribution.** ReSkill records what each stage saw and did, so a coding agent can revise a hand-off in the task graph or the implementation of one skill between episodes.
- **Novelty.** A candidate earns adoption by improving whole-task execution across layouts. The retained skills run as ordinary code and can seed later tasks.
- **Evidence.** Across ten RoboDojo tasks, mean success rose from 30.0% to 86.2% on the same development set. In a separate eight-task study, frozen programs completed 62 of 80 trials on physical hardware.
- **Limitation.** The reported 83.6% RoboDojo robustness and model-selection average includes layouts used to choose versions. It cannot estimate performance on an untouched final split. [Table 1 and evaluation protocol](https://arxiv.org/html/2611.10510v2#S2.SS6)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A robot putting away tools can finish the motion for “place” while leaving the tape measure perched on a rim. Repeating that motion from the same pose can reproduce the error. ReSkill makes both the motion and its completion check editable. The development agent receives the instruction, the success criterion in words, the robot interfaces, a library of skills and optionally a demonstration. Its output is an executable graph, a versioned library and a binding that sets each node’s parameters and action budget. The related [RESET study](/paper/p/2611.31894/) explains how to obtain a resettable practice world and a scorer from one real demonstration. [§§2.1–2.3](https://arxiv.org/html/2611.10510v2#S2.SS1)

1. **Survey the box.** In RoboDojo, the controller reads calibrated RGB-D images from the head and both wrists, joint states, the robot model and the instruction. Frozen SAM 3 supplies masks. Geometric routines use depth inside a mask to locate a tool relative to its slot. The simulator exposes the commanded finger position, so the controller verifies a grasp visually after lift.
2. **Store one tool.** A node binds the acting arm, tool and target slot to a skill. Given a target pose, a motion routine solves inverse kinematics from the current joints and sends the trajectory to the arm. In RoboDojo, each control step lasts 1/25 s and the task budgets range from 200 to 1,300 steps. The storage skill moves the tool over the rim, lowers it, releases it and reads the placement again. In the round-15 example, a wrist view reveals a raised side. The program presses that side and re-observes. Its tilt estimate falls from 27.6° to 1.2°.
3. **Continue or recover.** Each visit returns a status (pass, fail or unknown), cause, evidence and action count. A missing observation yields “unknown.” The graph routes to the next tool, a bounded retry or recovery, or the return-home stage. Terminal nodes, exhausted actions or retry/transition limits end execution. The benchmark then scores the entire task, including storage of all four tools. [§2.2](https://arxiv.org/html/2611.10510v2#S2.SS2) · [Tool-storage trace](https://arxiv.org/html/2611.10510v2#S3.SS8)

**What changes between episodes?** Claude Code with Claude Opus 5.5 traces node records and images back to the first deviation. If a cup is released before nesting is confirmed, the agent can strengthen the graph’s completion condition. If different placements repeatedly leave one side high, it can edit the seating skill behind the same interface. The optimization variable is program code. SAM 3 stays frozen. [§§2.3–2.5](https://arxiv.org/html/2611.10510v2#S2.SS3)

The agent screens a candidate on three development layouts. A candidate that holds up advances to the full development set, where its score is **100 × full-task success fraction + mean partial-completion score** (range 0–200). Promising candidates advance through two robustness groups and a paired comparison against the incumbent. The stricter adoption rule requires a model-selection gain with no robustness regression, or a robustness gain if model-selection success is saturated. When two versions differ by at most four successes over 64 episodes, both rerun the disputed layouts at least twice. Only the retained code and node checks are needed at deployment. [§2.4, Eq. 5](https://arxiv.org/html/2611.10510v2#S2.SS4)

## Evidence

| Setting | Comparison and denominator | Result |
| --- | --- | --- |
| Isaac Sim · RoboDojo · bimanual ARX X5 | Initial vs. final adopted program on the same eight development layouts per task, ten tasks | Mean 30.0% → 86.2% (+56.2 percentage points). [§1](https://arxiv.org/html/2611.10510v2#S1) |
| RoboDojo · retained versions | Recorded robustness and model-selection episodes, including repeat runs | 282/337 successful episodes. The equal-weight mean of the ten task rates is 83.6%. The public report gives 36.0% for agent-as-policy and 9.6% for π₀.₅ under different input, training and evaluation conditions. [Table 1](https://arxiv.org/html/2611.10510v2#S3.T1) |
| MuJoCo · eight author-defined tasks rebuilt from one teleoperated demonstration each | Ten trials per task with the developed programs | 72/80 (90.0%), including 7/10 on bimanual sorting and 5/10 on sweeping. [Table 2](https://arxiv.org/html/2611.10510v2#S3.T2) |
| Physical Xtrainer · same eight task goals | Frozen programs, ten trials per task. Human intervention, a mid-trial reset or exceeding the budget counts as failure | 62/80 (77.5%), 12.5 points below rebuilt simulation. Sorting reached 6/10 and sweeping 4/10. Of 18 failures, the first error arose in perception in six, local interaction in eight and stage hand-off in four. [§3.2](https://arxiv.org/html/2611.10510v2#S3.SS2) |

The tool-storage branch shows why the agent retests the entire program. Round 10 completed 33/40 layouts. Changing how the pliers made contact dropped the next two candidates to 26/40 and 27/40. Restarting from round 10 and refining tilt detection, pressing direction and grasp orientation eventually yielded 38/40. Across all ten tasks the median revision touched three functions (0.5%) over 774 revisions. Of the 317 revisions with comparable paired evaluations, 150 raised success. In later-added tasks, 39% of task-specific functions reused an existing implementation verbatim. [Fig. 8](https://arxiv.org/html/2611.10510v2#S3.F8) · [Table 3](https://arxiv.org/html/2611.10510v2#S3.T3) · [§3.5](https://arxiv.org/html/2611.10510v2#S3.SS5)

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="en" %}

## Further Analysis

The reusable design is the check after release. It creates a place to add a new observation and to measure whether the resulting correction improves full-task success. The authors quantify the effect of perception quality across two lineages. One tool-storage lineage with accurate geometry reached 41/47, while another with less accurate depth reached 2/32.

**Proposed check.** For the same hand-over layouts and frozen grasp routine, compare the existing visual hand-off check with a check that also reads fingertip contact, then count premature releases and full-task successes separately. [§3.9](https://arxiv.org/html/2611.10510v2#S3.SS9) · [Physical failure analysis](https://arxiv.org/html/2611.10510v2#S3.SS2)

### Related Papers

- [How ASPIRE turns verified code fixes into reusable skills](/paper/p/2607.00272/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 공구 정리에 실패했다는 최종 점수만으로는 어느 단계를 고쳐야 할지 알기 어렵다. 집기, 운반, release 뒤의 안착 확인에서 생기는 오류는 원인이 다르다.
- **기여.** ReSkill은 각 단계가 본 것과 실행한 동작을 기록한다. Coding agent는 episode 사이에 task graph의 hand-off 조건이나 개별 skill 구현을 수정할 수 있다.
- **Novelty.** 수정한 프로그램을 여러 layout에서 끝까지 실행해 개선을 확인한 뒤 채택한다. 남은 skill은 일반 코드로 실행되고 다음 task의 출발점이 된다.
- **검증.** RoboDojo 열 개 task의 동일 development set에서 평균 success rate가 30.0%에서 86.2%로 올랐다. 별도의 실물 여덟 task에서는 frozen program이 80회 중 62회 성공했다.
- **한계.** RoboDojo의 robustness·model-selection 평균 83.6%에는 version을 선택할 때 본 layout이 들어 있다. 개발을 마친 뒤 처음 만나는 layout에서의 성능은 이 수치로 추정하기 어렵다. [Table 1과 평가 방식](https://arxiv.org/html/2611.10510v2#S2.SS6)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

로봇이 줄자를 홈에 내려놓고 gripper를 열어도 한쪽이 테두리에 걸쳐 있을 수 있다. 같은 위치에서 같은 동작을 반복하면 줄자는 계속 기울어진다. ReSkill은 내려놓는 동작과 그 동작이 끝났다고 판단하는 조건을 각각 수정할 수 있게 한다. 개발할 때 coding agent는 instruction, 문장으로 쓴 성공 조건, 로봇 interface, skill library를 받는다. Demonstration도 하나 제공할 수 있다. 출력은 실행 순서를 담은 graph, 버전을 관리하는 skill library, 각 node가 호출할 skill과 parameter·action budget을 잇는 binding이다. 함께 읽을 [RESET 연구](/paper/p/2611.31894/)에서는 시연 하나로 초기화 가능한 연습 환경과 scorer를 만드는 과정을 다룬다. [§§2.1–2.3](https://arxiv.org/html/2611.10510v2#S2.SS1)

1. **공구와 홈 찾기.** RoboDojo controller는 머리와 양 손목의 calibrated RGB-D 영상, joint state, robot model, instruction을 읽는다. Frozen SAM 3가 mask를 제공하면 기하 계산으로 mask 안의 depth를 읽어 공구와 홈의 상대 위치를 구한다. Simulator가 제공하는 손가락 값은 위치 명령이어서, 실제로 집혔는지는 들어 올린 뒤 영상으로 확인한다.
2. **공구 하나 넣기.** Node는 사용할 팔, 공구, 목표 홈을 skill에 연결한다. Motion routine은 목표 pose와 현재 joint state에서 inverse kinematics를 풀어 팔에 trajectory를 보낸다. RoboDojo의 control step은 1/25초이고 task별 budget은 200–1,300 step이다. Storage skill은 공구를 테두리 위로 옮겨 내리고 release한 뒤 다시 본다. Round 15에서는 wrist view에 줄자의 한쪽이 들린 것이 보인다. 프로그램이 높은 쪽을 누르고 다시 관측하자 추정 기울기가 27.6°에서 1.2°로 줄었다.
3. **다음 공구로 진행하거나 복구하기.** Node는 pass·fail·unknown 중 하나와 원인, 관측 근거, 사용한 action 수를 반환한다. 필요한 관측이 빠지면 unknown이다. Graph는 결과에 따라 다음 공구로 진행하거나, 남은 budget 안에서 retry·recovery를 수행하거나, 팔을 home으로 복귀시킨다. Terminal node에 도달하거나 action·retry·transition 한도에 닿으면 실행이 끝난다. Benchmark는 네 공구를 모두 정리했는지 포함해 전체 task를 채점한다. [§2.2](https://arxiv.org/html/2611.10510v2#S2.SS2) · [공구 정리 사례](https://arxiv.org/html/2611.10510v2#S3.SS8)

**Episode 사이에는 무엇이 바뀔까?** Claude Opus 5.5를 쓰는 Claude Code가 node 기록과 영상에서 처음 어긋난 단계를 찾는다. 컵을 놓았는데 포개졌는지 확인하지 않고 다음 단계로 넘어가면 graph의 완료 조건을 고친다. 여러 placement에서 한쪽이 계속 들뜨면 같은 interface를 유지하면서 안착 skill의 구현을 고친다. 최적화 대상은 프로그램 코드이고 SAM 3의 weight는 고정한다. [§§2.3–2.5](https://arxiv.org/html/2611.10510v2#S2.SS3)

먼저 development layout 세 개에서 후보를 돌린다. 기존 version 수준을 유지하면 전체 development set에서 **100 × 전체 task 성공 비율 + 평균 부분 완료 점수**를 계산한다(범위 0–200). 유망한 후보는 두 robustness layout 그룹을 거친 뒤 같은 model-selection layout에서 기존 version과 짝지어 비교한다. 강화된 채택 규칙에서는 robustness를 유지하면서 model-selection 성공 횟수를 높여야 하고, 기존 version이 이미 전부 성공하면 robustness가 올라야 한다. 64 episode에서 성공 횟수 차이가 4 이하이면 결과가 갈린 layout에서 두 version을 각각 최소 두 번 다시 돌린다. 배포 후에는 채택된 코드와 node 자체의 확인 절차로 실행한다. [§2.4, Eq. 5](https://arxiv.org/html/2611.10510v2#S2.SS4)

## 검증 결과

| 환경 | 비교 조건과 분모 | 결과 |
| --- | --- | --- |
| Isaac Sim · RoboDojo · 양팔 ARX X5 | 열 개 task 각각 같은 development layout 여덟 개에서 초기·최종 프로그램 비교 | 평균 30.0% → 86.2%(+56.2%p). [§1](https://arxiv.org/html/2611.10510v2#S1) |
| RoboDojo · 채택된 version | 반복 실행을 포함해 기록한 robustness·model-selection episode | 총 282/337회 성공. 열 개 task의 success rate를 같은 비중으로 평균하면 83.6%다. 공개 보고서의 agent-as-policy 36.0%, π₀.₅ 9.6%는 입력·학습·평가 조건이 다른 참고값이다. [Table 1](https://arxiv.org/html/2611.10510v2#S3.T1) |
| MuJoCo · 저자 자체 여덟 task | Task마다 teleoperation 시연 하나로 장면을 복원한 뒤 개발한 프로그램을 10회씩 실행 | 72/80(90.0%). 양팔 분류 7/10, 쓸어 담기 5/10. [Table 2](https://arxiv.org/html/2611.10510v2#S3.T2) |
| 실물 Xtrainer · 같은 여덟 task 목표 | Frozen program을 task당 10회 실행. 사람 개입, 도중 reset, budget 초과는 실패 | 62/80(77.5%)로 복원 simulation보다 12.5%p 낮다. 양팔 분류 6/10, 쓸어 담기 4/10이었다. 실패 18회의 첫 오류는 perception 6회, 국소 interaction 8회, 단계 hand-off 4회였다. [§3.2](https://arxiv.org/html/2611.10510v2#S3.SS2) |

공구 정리 사례에서 프로그램 전체를 다시 평가하는 이유가 드러난다. Round 10은 33/40회 성공했다. 펜치가 닿는 방식을 바꾼 다음 두 후보는 26/40과 27/40으로 떨어졌다. Round 10에서 다시 출발해 기울기 감지, 누르는 방향, 잡을 때의 방향을 차례로 개선하자 38/40에 도달했다. 열 개 task의 revision 774건에서 수정한 함수 개수의 중앙값은 3개(0.5%)였다. 같은 layout에서 전후를 비교할 수 있던 317건 중 성공률이 오른 건 150건이었다. 나중에 추가한 task의 전용 함수 중 39%는 기존 구현을 그대로 재사용했다. [Fig. 8](https://arxiv.org/html/2611.10510v2#S3.F8) · [Table 3](https://arxiv.org/html/2611.10510v2#S3.T3) · [§3.5](https://arxiv.org/html/2611.10510v2#S3.SS5)

{% assign example = page.figures[1] %}{% include paper-figure.html figure=example lang="ko" %}

## 추가 분석

다른 policy에 가져갈 설계는 release 직후의 확인 단계다. 이 지점에 새 관측을 넣으면 그 관측으로 고른 보정 동작이 전체 task의 성공까지 높였는지 검증할 수 있다. 저자들은 perception의 한계도 짚었다. 공구 정리에서 정확한 geometry를 쓴 계보는 41/47이었고 depth가 부정확한 다른 계보는 2/32였다.

**확인 제안.** 같은 hand-over layout과 frozen grasp routine에서 영상으로만 hand-off를 판단하는 조건과 fingertip contact도 읽는 조건을 짝지어, 이른 release 횟수와 전체 task 성공 횟수를 각각 비교할 수 있다. [§3.9](https://arxiv.org/html/2611.10510v2#S3.SS9) · [실물 실패 분석](https://arxiv.org/html/2611.10510v2#S3.SS2)

### 관련 논문

- [ASPIRE가 검증된 코드 수정을 재사용 가능한 기술로 만드는 과정](/paper/p/2607.00272/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
