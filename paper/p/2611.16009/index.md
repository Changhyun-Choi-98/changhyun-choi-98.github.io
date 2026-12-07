---
layout: paper-brief
nav_exclude: true
section: paper
title: 'JustRUA: A Controlled Study of GPT-6 Robot-Use Agents'
paper_id: arxiv:2611.16009
permalink: /paper/p/2611.16009/
comment_id: paper-2611.16009
date: 2026-12-07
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
featured_tags: [system.rua, probe.controlled-ablation, armcount.bimanual, metric.task-score]
conditions:
  - label: RoboDojo-Sim · fixed 111-episode set
    source: Table 1, Figs. 2 and 5
    tags: [evalenv.simulation, armcount.bimanual, protocol.closed-loop-rollout, probe.controlled-ablation, action.cartesian-pose, action.gripper-command,
      frame.world-frame, modality.rgb, modality.proprioception, cameraview.wrist-camera, cameraview.head-camera, metric.task-score, metric.success-rate]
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
---

## At a Glance

- **Problem.** Leaderboard improvements often combine a different model, different tools and different initial states.
- **Contribution.** The authors compare successive harness changes on 111 fixed episodes spanning all 42 RoboDojo-Sim tasks.
- **Novelty.** A motion cap forces fresh observations. Measured gripper opening and predicted depth give the model new evidence about a grasp.
- **Evidence.** Full history scored 34.7 points, the 20-step cap raised it to 38.0, and the final configuration reached 50.3.
- **Limitation.** The final change added coordinate computation and lifted a decision limit together.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

The model receives head and wrist images from a simulated two-arm robot. It chooses world-frame gripper poses and opening targets. The same CuRobo planner converts them into a joint trajectory in every condition. Capping a move at 20 steps gives the model a new view after about 0.8 seconds of motion. Comparing the actual opening to the command lets it spot an empty grasp before it attempts a lift. The authors also inspect the first layout of each task to classify failures. [Method and design](https://arxiv.org/pdf/2611.16009v1#page=4)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · same 111 episodes | Standard harness 29.7 points, full history 34.7, capped moves 38.0. Adding measured gripper state and then predicted depth brought the score to 39.8 and 42.4. | [Table 1](https://arxiv.org/pdf/2611.16009v1#page=7) |
| Video review · 21 low-scoring tasks | Eight involved an unsuitable strategy, six a collision and six an unstable grasp. A task could have multiple causes. | [Table 10](https://arxiv.org/pdf/2611.16009v1#page=15) |

## Further Analysis

A commanded gripper opening can look equally good after a successful or an empty grasp. Logging the achieved opening makes that distinction visible and gives the model something it can act on. The final 50.3-point score still includes the extra decision budget. [p. 7](https://arxiv.org/pdf/2611.16009v1#page=7) · [p. 12](https://arxiv.org/pdf/2611.16009v1#page=12) · [p. 15](https://arxiv.org/pdf/2611.16009v1#page=15)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 순위가 달라질 때 모델과 도구, 초기 상태까지 함께 바뀌는 경우가 많다.
- **기여.** 42개 RoboDojo-Sim task를 포함하는 고정 111개 에피소드에서 harness 변경을 비교했다.
- **핵심 설계.** 한 동작의 길이를 제한해 다시 관측하고, 실측 gripper 간격과 예측 depth로 파지 상태를 확인한다.
- **검증.** 전체 이력을 사용하면 34.7점, 20스텝 제한을 더하면 38.0점, 최종 구성은 50.3점이었다.
- **한계.** 마지막 단계는 좌표 계산 허용과 모델 판단 횟수 제한 해제를 동시에 적용했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

모델은 모사 양팔 로봇의 머리·손목 영상으로 world frame에서 gripper pose와 간격을 정한다. 모든 조건에서 동일한 CuRobo planner가 이를 관절 경로로 바꾼다. 한 동작을 20스텝으로 제한하면 약 0.8초 움직인 뒤 새 화면을 본다. 명령한 간격과 실제 간격이 다르면 들어 올리기 전에 빈 파지를 알아차릴 수 있다. 저자들은 각 task의 첫 배치 영상으로 실패 원인도 분류했다. [원문 설계](https://arxiv.org/pdf/2611.16009v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 동일 111개 에피소드 | 표준 harness 29.7점, 전체 이력 34.7점, 동작 제한 38.0점이었다. gripper 실측 후 예측 depth를 차례로 더하면 39.8점과 42.4점이었다. | [Table 1](https://arxiv.org/pdf/2611.16009v1#page=7) |
| 영상 검토 · 첫 시도 점수가 낮은 21개 task | 부적합한 전략 8건, 충돌 6건, 불안정한 파지 6건이었다. 한 task에 여러 원인이 있을 수 있다. | [Table 10](https://arxiv.org/pdf/2611.16009v1#page=15) |

## 추가 분석

명령한 gripper 간격은 물체를 잡았을 때와 허공을 잡았을 때 같을 수 있다. 실제 간격을 기록하면 모델이 다음 행동을 고를 근거가 생긴다. 최종 50.3점에는 늘어난 판단 예산의 효과도 들어 있다. [p. 7](https://arxiv.org/pdf/2611.16009v1#page=7) · [p. 12](https://arxiv.org/pdf/2611.16009v1#page=12) · [p. 15](https://arxiv.org/pdf/2611.16009v1#page=15)
