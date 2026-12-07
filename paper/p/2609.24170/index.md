---
layout: paper-brief
nav_exclude: true
section: paper
title: 'An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond'
paper_id: arxiv:2609.24170
permalink: /paper/p/2609.24170/
comment_id: paper-2609.24170
date: 2026-12-07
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
featured_tags: [system.rua, contribution.empirical-analysis, armcount.bimanual, metric.simulation-success-rate]
conditions:
  - label: Simulated bimanual RoboDojo · direct pose control
    source: §§3–4, Tables 1–4
    tags: [methodrole.proposed-method, lineage.vlm, armcount.bimanual, eef.parallel-gripper, evalenv.simulation, protocol.closed-loop-rollout,
      evalcoverage.multi-task-evaluation, action.cartesian-pose, action.gripper-command, frame.world-frame, modality.rgb, modality.proprioception,
      cameraview.wrist-camera, cameraview.head-camera, trainstage.training-free, metric.task-score, metric.success-rate]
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

At each decision the model sees head and wrist RGB images, a 14-dimensional end-effector and gripper state, 12 joint angles, and recent execution history. It chooses a grasp-point pose and a gripper command for either or both arms. A geometric solver checks the target and executes a joint path at 25 Hz. Only then does the model receive the next observation. The 25 Hz clock belongs to path execution. [Method and design](https://arxiv.org/pdf/2609.24170v2#page=4)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| RoboDojo-Sim · 42 tasks | Astra scored 28.97/100 and completed 472/2,100 trials (22.48%). The published DM0.5 reference scored 24.90 with 19.34% success. | [Tables 1–2](https://arxiv.org/pdf/2609.24170v2#page=5) |
| RoboPianist · frozen two-hand program | Note F1 was 0.902 on the practiced piece, 0.883 at 17.6% higher tempo, and 0.556 on a new D-major scale. One episode per condition. | [Tables 13–14](https://arxiv.org/pdf/2609.24170v2#page=23) |

## Further Analysis

The piano test makes “transfer” tangible. The same program tolerates a faster clock better than one particular change of notes. One performance per condition leaves the variability unknown. [p. 5](https://arxiv.org/pdf/2609.24170v2#page=5) · [p. 9](https://arxiv.org/pdf/2609.24170v2#page=9) · [p. 23](https://arxiv.org/pdf/2609.24170v2#page=23)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 다음 물체의 이름을 고르는 planner의 성능만으로는 gripper를 어디로 움직여야 할지 판단하는 능력을 알기 어렵다.
- **기여.** RoboDojo에서 GPT-6 Astra가 양팔의 motion target까지 직접 정하도록 했다.
- **핵심 설계.** 고정된 기하 planner가 world frame의 gripper 목표를 관절 경로로 바꾸고, 다음 턴에 도달 오차를 돌려준다.
- **검증.** 42개 task를 각각 50개 초기 조건에서 실행했을 때 완전 성공률은 22.48%였다.
- **한계.** 장비 손상으로 공식 실물 평가가 중단됐다. 남은 시행에서 개별 행동 사례를 볼 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

모델은 머리와 손목의 RGB 영상, 14차원 end-effector·gripper 상태, 12개 관절각과 직전 실행 이력을 읽는다. 한 팔 또는 양팔의 파지점 pose와 gripper 명령을 내면 기하 solver가 목표를 검사한 뒤 관절 경로를 25 Hz로 실행한다. 경로 실행이 끝나야 모델에 새 관측이 들어간다. 따라서 25 Hz는 경로 실행 주파수다. [원문 설계](https://arxiv.org/pdf/2609.24170v2#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| RoboDojo-Sim · 42개 task | Astra는 28.97점과 완전 성공 472/2,100회(22.48%)를 기록했다. 공개 비교군 DM0.5는 24.90점과 19.34%였다. | [Tables 1–2](https://arxiv.org/pdf/2609.24170v2#page=5) |
| RoboPianist · 고정한 양손 프로그램 | 음표 F1은 연습곡에서 0.902, 템포를 17.6% 높이면 0.883, 새로운 D장조 음계에서 0.556이었다. 조건당 1회다. | [Tables 13–14](https://arxiv.org/pdf/2609.24170v2#page=23) |

## 추가 분석

피아노 실험에서는 전이 대상이 분명하다. 같은 프로그램이 더 빠른 박자에서는 원곡에 가까운 F1을 유지했지만 특정 음계 변화에서는 크게 떨어졌다. 조건별 반복이 없어 변동 폭은 알 수 없다. [p. 5](https://arxiv.org/pdf/2609.24170v2#page=5) · [p. 9](https://arxiv.org/pdf/2609.24170v2#page=9) · [p. 23](https://arxiv.org/pdf/2609.24170v2#page=23)
