---
layout: paper-brief
nav_exclude: true
section: paper
title: 'An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond'
description: "GPT-6 Astra chose gripper poses for two robot arms while a geometric planner computed joint paths. It completed 472 of 2,100 RoboDojo simulation episodes."
paper_id: arxiv:2609.24170
permalink: /paper/p/2609.24170/
comment_id: paper-2609.24170
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-09-21
language: en
comments: true
authors:
  - Wenbo Zhang
  - Kaixuan Wang
  - Yutao Ouyang
  - Xiaoyu Huang
  - Liyang Li
  - Kailun Su
  - Weiyang Jin
  - Wenhao Chai
  - Haotian Liang
  - Zhiyang Dou
  - Yue Chen
  - Tianxing Chen
affiliations:
  - RoboProbe
  - RoboDojo
  - The University of Hong Kong
  - Tsinghua University
  - University of California, Berkeley
  - Princeton University
  - Massachusetts Institute of Technology
  - Peking University
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2609.24170v2
aliases: [Early Astra, RoboProbe, GPT-6 Astra]
resource_links:
  - label: Code
    url: https://github.com/RoboProbe/RoboProbe
summary: A frozen language model chose end-effector poses for two arms. It completed 472 of 2,100 simulator episodes, and an additional piano
  test examined what transferred when the generated program was frozen.
summary_ko: 고정한 language model이 두 팔의 end-effector pose를 직접 골라 시뮬레이션 2,100회 중 472회를 완주했다. 별도의 피아노 실험에서는 생성한 프로그램을 고정한 채 악보와 템포를 바꿨다.
paper_format: analysis
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.empirical-analysis, system.rua, family.vlm, agent.tool-use]
featured_tags: [system.rua, contribution.empirical-analysis, armcount.bimanual, metric.simulation-success-rate, bench.robodojo]
conditions:
  - label: Simulated bimanual RoboDojo · direct pose control
    source: §§3–4, Tables 1–4
    tags: [methodrole.proposed-method, lineage.vlm, armcount.bimanual, eef.parallel-gripper, evalenv.simulation, protocol.closed-loop-rollout,
      evalcoverage.multi-task-evaluation, action.cartesian-pose, action.gripper-command, frame.world-frame, modality.rgb, modality.proprioception,
      cameraview.wrist-camera, cameraview.head-camera, trainstage.training-free, metric.task-score, metric.success-rate, bench.robodojo]
  - label: Simulated RoboPianist · frozen code
    source: Appendix G, Tables 13–14
    tags: [evalenv.simulation, system.code-as-policy, agent.code-generation, eefmodel.shadow-dexterous-hand, armcount.bimanual, action.joint-position]
  - label: Physical bimanual trials · interrupted evaluation
    source: §5 and Appendix E
    tags: [evalenv.real-robot, armcount.bimanual, protocol.qualitative-demo, auditoutcome.failure-mode]
figures:
  - image: /paper/p/2609.24170/images/figure-2.webp
    alt:
      en: Agent observations and geometric motion executor
      ko: 에이전트의 관측과 기하 motion executor
    caption:
      en: Follow a target from the model to the path executor, then follow the measured outcome back into the next observation.
      ko: 모델이 정한 목표가 경로 실행기로 가는 화살표와 실제 실행 결과가 다음 관측으로 돌아오는 경로를 따라가면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2609.24170v2#page=4
---

## At a Glance

- **Problem.** A planner can name the next object while leaving the harder question of where the gripper should move to another policy.
- **Contribution.** The authors put GPT-6 Astra in charge of choosing both arms’ motion targets on RoboDojo.
- **Novelty.** A fixed geometric planner converts world-frame gripper targets to joint paths and reports execution errors on the next turn.
- **Evidence.** Astra achieved 22.48% full success on 42 tasks, with 50 initializations per task.
- **Limitation.** Hardware damage interrupted the formal real-robot evaluation. The surviving trials establish examples of behavior.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Follow an insertion attempt

The question is deliberately narrow. Can a frozen language model choose each physical motion from what it sees? At reset it gets the robot description, the task instruction and a RoboDojo wiki recipe explaining the scoring stages. On each turn it sees RGB from the head and two wrists, 14 numbers describing the grasp points and grippers, 12 read-only joint angles and the remaining budget. The text record keeps previous notes, commands and outcomes. Only the most recent two sets of camera images remain visible. No object poses or metric depth are supplied. [§3.1–3.2](https://arxiv.org/pdf/2609.24170v2#page=3)

When the held tube obscures the rack, the model can move the other wrist to see the holes. This use of the idle camera is explicitly suggested in the prompt. It must then turn those views into a world-frame grasp-point target for one or both arms through `move_eef`. Unspecified components hold their observed values. The interface converts a grasp-point target to a flange pose, plans a joint trajectory and samples it at 25 Hz. The gripper change follows the arm motion. A rejected target produces an error **without moving the robot**. An accepted move ends with new images, the measured state and the discrepancy from the requested pose. Those data support the next correction. Asking to give up terminates the attempt. Only the environment awards success. [Fig. 2](https://arxiv.org/pdf/2609.24170v2#page=4) · [Insertion example](https://arxiv.org/pdf/2609.24170v2#page=6)

### How those turns become a score

Each of the 42 simulated tasks gets 50 episodes for Astra. RoboDojo records both partial stage completion and full success. Tasks are averaged within each of five capability groups, then the groups receive equal weight. A well-chosen inspection move can therefore coexist with a failed insertion. The separate piano experiment changes the policy interface by having the model revise a program in simulation. The frozen program then emits 45 joint targets every 50 ms. Its note F1 measures the transfer of the separate piano program. [RoboDojo protocol](https://arxiv.org/pdf/2609.24170v2#page=5) · [Piano controller, Appendix G](https://arxiv.org/pdf/2609.24170v2#page=23)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| RoboDojo-Sim · 42 tasks | Astra scored 28.97/100 and completed 472/2,100 trials (22.48%). The published DM0.5 reference scored 24.90 with 19.34% success. | [Tables 1–2](https://arxiv.org/pdf/2609.24170v2#page=5) |
| RoboPianist · frozen two-hand program | Note F1 was 0.902 on the practiced piece, 0.883 at 17.6% higher tempo, and 0.556 on a new D-major scale. One episode per condition. | [Tables 13–14](https://arxiv.org/pdf/2609.24170v2#page=23) |

## Further Analysis

The piano test makes “transfer” tangible. The same program tolerates a faster clock better than one particular change of notes. One performance per condition leaves the variability unknown. [p. 5](https://arxiv.org/pdf/2609.24170v2#page=5) · [p. 9](https://arxiv.org/pdf/2609.24170v2#page=9) · [p. 23](https://arxiv.org/pdf/2609.24170v2#page=23)

### Related Papers

- [How InteractVLA previews a target pose before execution](/paper/p/2611.22584/)
- [How ManipISA exposes the gap between planned and actual poses](/paper/p/2612.05002/)
- [How WorldRUA checks the path of a grasped object](/paper/p/2612.29099/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 다음 물체의 이름을 고르는 planner의 성능만으로는 gripper를 어디로 움직여야 할지 판단하는 능력을 알기 어렵다.
- **기여.** RoboDojo에서 GPT-6 Astra가 양팔의 motion target까지 직접 정하도록 했다.
- **핵심 설계.** 고정된 기하 planner가 world frame의 gripper 목표를 관절 경로로 바꾸고, 다음 턴에 도달 오차를 돌려준다.
- **검증.** 42개 task를 각각 50개 초기 조건에서 실행했을 때 완전 성공률은 22.48%였다.
- **한계.** 장비 손상으로 공식 실물 평가가 중단됐다. 남은 시행에서 개별 행동 사례를 볼 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

### 튜브 삽입 시도 한 번을 따라가면

질문은 weight를 고정한 언어 모델이 눈앞의 정보로 매번 물리 동작을 고를 수 있느냐는 것이다. 초기에는 로봇 설명, 과제 지시, 채점 단계를 알려 주는 RoboDojo 위키 설명을 받는다. 매 턴에는 머리·양쪽 손목의 RGB 영상 세 장, 양팔 grasp point와 gripper 상태 14개 값, 읽기 전용 관절각 12개, 남은 예산이 들어온다. 이전 메모·명령·결과는 텍스트로 유지하고 영상은 최근 두 턴만 남긴다. 물체의 실제 좌표나 metric depth는 주어지지 않는다. [§3.1–3.2](https://arxiv.org/pdf/2609.24170v2#page=3)

쥔 튜브가 랙을 가리면 반대쪽 손목을 움직여 구멍을 볼 수 있다. 빈 손목 카메라로 시야를 확보하라는 조언은 처음부터 prompt에 있다. 이제 모델이 영상을 보고 한 팔 또는 양팔의 grasp point 목표를 world frame에서 정해 `move_eef`로 요청한다. 생략한 성분은 현재 값으로 유지한다. 실행기는 이를 flange pose로 변환해 관절 경로를 계획하고 25 Hz로 실행한 뒤 gripper 명령을 반영한다. **목표가 거절되면 로봇은 움직이지 않고** 오류가 돌아온다. 수락되면 실제 이동 후에 새 영상, 도달 상태, 요청 위치와의 오차가 들어온다. 모델은 이 차이로 다음 동작을 수정한다. 포기를 요청할 수 있지만 성공 여부는 환경이 판정한다. [Fig. 2](https://arxiv.org/pdf/2609.24170v2#page=4) · [튜브 삽입 사례](https://arxiv.org/pdf/2609.24170v2#page=6)

### 각 시도를 어떤 점수로 바꾸나

Astra는 시뮬레이션 과제 42개를 각각 50회 수행했다. 중간 단계를 달성한 점수와 모든 조건을 만족한 성공률을 따로 계산한다. 과제 점수를 다섯 능력 그룹 안에서 평균한 뒤 각 그룹에 같은 가중치를 준다. 따라서 시야를 잘 확보한 에피소드도 최종 삽입에는 실패할 수 있다. 별도의 피아노 실험은 실행 방식이 다르다. 모델이 시뮬레이션에서 코드를 고친 뒤 고정한 코드가 50 ms마다 관절 목표 45개를 출력한다. 음표 F1은 이 프로그램을 옮겼을 때의 결과로, 위 2,100회 tabletop 평가와 분리해 읽어야 한다. [RoboDojo 채점](https://arxiv.org/pdf/2609.24170v2#page=5) · [피아노 제어기, Appendix G](https://arxiv.org/pdf/2609.24170v2#page=23)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| RoboDojo-Sim · 42개 task | Astra는 28.97점과 완전 성공 472/2,100회(22.48%)를 기록했다. 공개 비교군 DM0.5는 24.90점과 19.34%였다. | [Tables 1–2](https://arxiv.org/pdf/2609.24170v2#page=5) |
| RoboPianist · 고정한 양손 프로그램 | 음표 F1은 연습곡에서 0.902, 템포를 17.6% 높이면 0.883, 새로운 D장조 음계에서 0.556이었다. 조건당 1회다. | [Tables 13–14](https://arxiv.org/pdf/2609.24170v2#page=23) |

## 추가 분석

피아노 실험에서는 전이 대상이 분명하다. 같은 프로그램이 더 빠른 박자에서는 원곡에 가까운 F1을 유지했지만 특정 음계 변화에서는 크게 떨어졌다. 조건별 반복이 없어 변동 폭은 알 수 없다. [p. 5](https://arxiv.org/pdf/2609.24170v2#page=5) · [p. 9](https://arxiv.org/pdf/2609.24170v2#page=9) · [p. 23](https://arxiv.org/pdf/2609.24170v2#page=23)

### 관련 논문

- [InteractVLA가 실행 전 목표 자세를 영상에 투영하는 방법](/paper/p/2611.22584/)
- [ManipISA가 계획한 자세와 실제 자세의 오차를 보여주는 방식](/paper/p/2612.05002/)
- [WorldRUA가 손에 쥔 물체의 이동 경로를 확인하는 방법](/paper/p/2612.29099/)
