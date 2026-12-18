---
layout: paper-brief
nav_exclude: true
section: paper
title: 'JustRUA: A Controlled Study of GPT-6 Robot-Use Agents'
description: "JustRUA tests how observations, action duration and compute affect GPT-6 Astra with a fixed motion planner. Its best setup fully solved 43.3% of RoboDojo trials."
paper_id: arxiv:2611.16009
permalink: /paper/p/2611.16009/
comment_id: paper-2611.16009
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-11
language: en
comments: true
authors:
  - Zefan Wang
  - Yufan Dang
  - Xuanwei Shi
  - Mingqi Gao
  - Cheng Yin
  - SikYuen Tam
  - Hanyu Liu
  - Yasheng Wang
  - Yaxi Lu
  - Songyang Zhang
  - Xin Cong
  - Yuan Yao
affiliations:
  - Tsinghua University
  - ModelBest
  - Huazhong University of Science and Technology
  - Peking University
  - Tencent
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.16009v1
aliases: [JustRUA]
resource_links:
  - label: Project
    url: https://zefanw.github.io/JustRUA
  - label: Code
    url: https://github.com/ZefanW/JustRUA
summary: JustRUA holds the robot planner fixed and varies the observations, action duration and computation available to GPT-6 Astra. Its best
  setting earned 50.3 points and 43.3% full success on the evaluation set.
summary_ko: JustRUA는 로봇 planner를 고정하고 GPT-6 Astra의 관측, 동작 길이와 계산 도구를 바꿨다. 최종 설정은 평가 세트에서 50.3점과 완전 성공률 43.3%를 기록했다.
paper_format: analysis
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, system.rua, contribution.empirical-analysis, family.vlm, agent.tool-use]
featured_tags: [system.rua, probe.controlled-ablation, armcount.bimanual, metric.task-score, bench.robodojo]
conditions:
  - label: RoboDojo-Sim · fixed 111-episode set
    source: Table 1, Figs. 2 and 5
    tags: [evalenv.simulation, armcount.bimanual, protocol.closed-loop-rollout, probe.controlled-ablation, action.cartesian-pose, action.gripper-command,
      frame.world-frame, modality.rgb, modality.proprioception, cameraview.wrist-camera, cameraview.head-camera, metric.task-score, metric.success-rate, bench.robodojo]
  - label: Gripper state and estimated depth · perception comparisons
    source: Tables 5–7
    tags: [evalenv.simulation, modality.depth, probe.controlled-ablation, metric.task-score]
    sensors:
      - [site.fingertip, modality.force-torque, origin.simulated, use.planner-input]
  - label: First-layout strategy and grasp failures
    source: Table 10
    tags: [evalenv.simulation, probe.error-analysis, auditoutcome.failure-mode, task.grasping]
figures:
  - image: /paper/p/2611.16009/images/figure-2.webp
    alt:
      en: Observation, planner and execution in the testbed
      ko: testbed의 관측·planner·실행 경로
    caption:
      en: Follow the fixed planner along the center row. The dashed boxes identify the parts the comparisons change.
      ko: 가운데 줄의 고정 planner를 따라가면 비교 실험에서 바꾼 관측과 동작 설정을 구분할 수 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.16009v1#page=4
  - image: /paper/p/2611.16009/images/figure-9.webp
    alt:
      en: Pixel rays and triangulation for a tube and its target holes
      ko: 튜브와 랙 구멍에 대한 픽셀 광선·삼각측량
    caption:
      en: The first pair of images concerns the tube; the later pair concerns alignment with the rack. The numerical output below is the coordinate solution supplied to the next motion command.
      ko: 앞부분은 튜브 좌표, 뒷부분은 랙 정렬을 위한 계산이다. 아래 수치 결과가 다음 모션 명령의 좌표가 된다.
    locator: Fig. 9
    source: https://arxiv.org/pdf/2611.16009v1#page=14
---

## At a Glance

- **Problem.** Leaderboard improvements often combine a different model, different tools and different initial states.
- **Contribution.** The authors compare successive harness changes on 111 fixed episodes spanning all 42 RoboDojo-Sim tasks.
- **Novelty.** A motion cap forces fresh observations. Measured gripper opening and predicted depth give the model new evidence about a grasp.
- **Evidence.** Full history scored 34.7 points, the 20-step cap raised it to 38.0, and the final configuration reached 50.3.
- **Limitation.** The final change added coordinate computation and lifted a decision limit together.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Change one part of the decision loop

Start with the published RoboDojo interface. A frozen model sees three RGB views, arm and gripper state, the task recipe and the history. It asks for a world-frame grasp-point pose. CuRobo plans the joint path. The simulator executes it and returns the achieved state. The study keeps that planner and varies the session history and reasoning budget, the action interface, experience supplied from other episodes, and scene geometry. The Codex session preserves earlier images from the current episode, useful when an arm now hides something that was visible before. The authors compare each change against the best preceding configuration, so a gain is conditional on the choices already made. [Testbed and controls](https://arxiv.org/pdf/2611.16009v1#page=3) · [Selection protocol](https://arxiv.org/pdf/2611.16009v1#page=4)

Two decisions illustrate how a harness changes the physical outcome. First, the runner executes at most the first 20 control steps of a planned move, about 0.8 s. It discards the rest, including a gripper command that has not yet run, and reports the executed length and remaining error against the original target. The next image can justify changing direction. Second, on tube insertion the model picks image pixels and runs code using camera calibration. A ray from one pixel intersects a known surface to locate the tube. Two views can triangulate the rack holes. This produces numerical targets for the **same** planner. The reported 1.2 mm is the difference between the command and the computed tube axis, not a ground-truth localization error. [Motion cap, Fig. 5](https://arxiv.org/pdf/2611.16009v1#page=7) · [Coordinate solving, Fig. 9](https://arxiv.org/pdf/2611.16009v1#page=14)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

### What the comparison measures

Twenty-three tasks with variable layouts get four fixed layouts each. Nineteen others get one each. The resulting 111 episodes are shared across variants. First average layouts per task, then tasks per capability group, then the five groups. In the final configuration enabling code also removes a 100-decision cap while retaining the 500-control-step limit. The measured improvement therefore includes both changes. On the insertion layout in Table 9, the code-enabled run finished in 496 steps, while the depth-only run used all 500 for partial credit. [Sampling](https://arxiv.org/pdf/2611.16009v1#page=4) · [Table 9](https://arxiv.org/pdf/2611.16009v1#page=14)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · same 111 episodes | Standard harness 29.7 points, full history 34.7, capped moves 38.0. Adding measured gripper state and then predicted depth brought the score to 39.8 and 42.4. | [Table 1](https://arxiv.org/pdf/2611.16009v1#page=7) |
| Video review · 21 low-scoring tasks | Eight involved an unsuitable strategy, six a collision and six an unstable grasp. A task could have multiple causes. | [Table 10](https://arxiv.org/pdf/2611.16009v1#page=15) |

## Further Analysis

A commanded gripper opening can look equally good after a successful or an empty grasp. Logging the achieved opening makes that distinction visible and gives the model something it can act on. The final 50.3-point score still includes the extra decision budget. [p. 7](https://arxiv.org/pdf/2611.16009v1#page=7) · [p. 12](https://arxiv.org/pdf/2611.16009v1#page=12) · [p. 15](https://arxiv.org/pdf/2611.16009v1#page=15)

### Related Papers

- [Why tabletop scores do not settle the ranking on CurrentDojo](/paper/p/2612.19531/)
- [How RUABench weighs reasoning time against a moving target](/paper/p/2612.25287/)
- [Where Astra’s gripper targets meet geometric motion planning](/paper/p/2609.24170/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 순위가 달라질 때 모델과 도구, 초기 상태까지 함께 바뀌는 경우가 많다.
- **기여.** 42개 RoboDojo-Sim task를 포함하는 고정 111개 에피소드에서 harness 변경을 비교했다.
- **핵심 설계.** 한 동작의 길이를 제한해 다시 관측하고, 실측 gripper 간격과 예측 depth로 파지 상태를 확인한다.
- **검증.** 전체 이력을 사용하면 34.7점, 20스텝 제한을 더하면 38.0점, 최종 구성은 50.3점이었다.
- **한계.** 마지막 단계는 좌표 계산 허용과 모델 판단 횟수 제한 해제를 동시에 적용했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

### 한 번의 판단에서 무엇을 바꾸어 비교했나

출발점은 RoboDojo의 공개 인터페이스다. 고정된 모델은 머리·양쪽 손목 RGB, 팔과 gripper 상태, task 설명과 이력을 보고 world frame의 grasp-point pose를 요청한다. CuRobo가 관절 경로를 계산하고 시뮬레이터가 실행한 뒤 실제 도달 상태를 반환한다. 이 planner를 공통으로 두고 세션 이력·추론 예산, action 형식, 다른 에피소드에서 가져온 경험, 장면의 기하 정보라는 네 축을 바꾼다. Codex 세션에 현재 에피소드의 이전 영상들을 보존하면 지금 팔에 가려진 위치도 다시 볼 수 있다. 각 실험의 기준은 직전까지 채택한 설정이므로 효과는 그 조건에서의 증분이다. [실험 기반과 통제](https://arxiv.org/pdf/2611.16009v1#page=3) · [설계 선택 순서](https://arxiv.org/pdf/2611.16009v1#page=4)

두 가지 변경은 실제 움직임까지 추적할 수 있다. 첫째, 계획한 모션의 처음 20 control step, 약 0.8초만 실행한다. 뒤쪽 경로와 아직 실행하지 않은 gripper 명령은 폐기한다. 모델은 실행한 길이와 원래 목표까지 남은 오차를 새 영상과 함께 받아 방향을 고칠 수 있다. 둘째, 튜브 삽입에서는 모델이 고른 영상 픽셀과 카메라 보정값을 코드에 넣는다. 한 픽셀의 시선과 알려진 평면의 교점에서 튜브 위치를 구하고, 두 시점으로 랙 구멍을 삼각측량한다. 그 결과가 **같은 planner**에 들어가는 수치 목표가 된다. 보고된 1.2 mm는 명령 위치와 코드가 계산한 튜브 축의 차이다. 실제 물체 좌표를 계측한 오차로 해석할 수는 없다. [모션 제한, Fig. 5](https://arxiv.org/pdf/2611.16009v1#page=7) · [좌표 풀이, Fig. 9](https://arxiv.org/pdf/2611.16009v1#page=14)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

### 어떤 시행을 평균했나

배치에 따라 성과가 크게 바뀐 23개 과제는 고정 배치 네 개씩, 나머지 19개는 한 개씩 사용한다. 모든 설정에 같은 111개 에피소드를 주고, 배치를 과제 안에서 평균한 뒤 과제를 능력 그룹 안에서 평균하고 다시 다섯 그룹을 평균한다. 최종 설정은 코드 실행을 허용하면서 100회 판단 제한도 해제했다. 전체 500 control step 제한은 유지했다. 따라서 전체 개선량에는 두 변경이 함께 들어간다. Table 9의 동일 삽입 배치에서는 코드 사용 시 496 step 안에 끝냈고 depth만 제공한 조건은 500 step을 모두 쓰고도 부분 점수에 그쳤다. [표본 설계](https://arxiv.org/pdf/2611.16009v1#page=4) · [Table 9](https://arxiv.org/pdf/2611.16009v1#page=14)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 동일 111개 에피소드 | 표준 harness 29.7점, 전체 이력 34.7점, 동작 제한 38.0점이었다. gripper 실측 후 예측 depth를 차례로 더하면 39.8점과 42.4점이었다. | [Table 1](https://arxiv.org/pdf/2611.16009v1#page=7) |
| 영상 검토 · 첫 시도 점수가 낮은 21개 task | 부적합한 전략 8건, 충돌 6건, 불안정한 파지 6건이었다. 한 task에 여러 원인이 있을 수 있다. | [Table 10](https://arxiv.org/pdf/2611.16009v1#page=15) |

## 추가 분석

명령한 gripper 간격은 물체를 잡았을 때와 허공을 잡았을 때 같을 수 있다. 실제 간격을 기록하면 모델이 다음 행동을 고를 근거가 생긴다. 최종 50.3점에는 늘어난 판단 예산의 효과도 들어 있다. [p. 7](https://arxiv.org/pdf/2611.16009v1#page=7) · [p. 12](https://arxiv.org/pdf/2611.16009v1#page=12) · [p. 15](https://arxiv.org/pdf/2611.16009v1#page=15)

### 관련 논문

- [탁상 과제 순위가 CurrentDojo의 다른 로봇에서도 유지되는지 살펴본 실험](/paper/p/2612.19531/)
- [RUABench에서 추론 시간과 물체의 움직임이 성공에 미치는 영향](/paper/p/2612.25287/)
- [Astra가 고른 그리퍼 자세와 기하 경로 계획의 역할 분담](/paper/p/2609.24170/)
