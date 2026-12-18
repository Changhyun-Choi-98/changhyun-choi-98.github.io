---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ToaSt: Touch as a State for Agentic Robot Manipulation'
description: "ToaSt converts fingertip images into physical measurements that robot code can query. Across 16 simulated tasks, success with Astra rose from 73.6% to 85.3%."
paper_id: arxiv:2612.10533
permalink: /paper/p/2612.10533/
comment_id: paper-2612.10533
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Jaewon Youm
- Jimin Lee
- Jinwoo Shin
affiliations:
- KAIST
- Physics Sim Lab
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10533v1
aliases:
- ToaSt
resource_links: []
summary: ToaSt turns the two finger-pad images into physical quantities that an executing program can query. Across 16 simulated tasks, code-policy success rose from 73.6% to 85.3% with Astra and from 78.9% to 96.7% with Fable.
summary_ko: 두 패드의 촉각을 프로그램이 즉시 조회하고 조건문에 쓸 물리 상태로 바꾼다. 16개 시뮬레이션 과제에서 원시 촉각 대비 코드 정책 성공률이 Astra 73.6→85.3%, Fable 78.9→96.7%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.tactile-sensing
- topic.agentic-robotics
- contribution.method
- system.code-as-policy
- family.vlm
featured_tags:
- topic.tactile-sensing
- topic.agentic-robotics
- contribution.method
- system.code-as-policy
conditions:
- label: Direct and generated-code policies · seven UniVTAC tasks and nine OpenViTac tasks
  source: §3, Table 1
  tags:
  - evalenv.simulation
  - bench.univtac
  - bench.openvitac
  - eef.parallel-gripper
  - armmodel.franka-panda
  - metric.success-rate
  sensors:
  - - site.finger-pad
    - sensor.optical-tactile
    - sensormodel.gelsight-mini
    - modality.touch
    - origin.simulated
    - use.policy-input
- label: Occluded handover · simulated receiver · 20 trials per condition
  source: §4, Table 5
  tags:
  - evalenv.simulation
  - task.handover
  - object.occlusion
  - execution.event-triggered-control
  - metric.success-rate
  - agent.tool-use
- label: Interpreter supervision from simulated physical state
  source: §3, Appendix
  tags:
  - learning.supervised-learning
  - origin.privileged
  - use.training-target
  - split.episode-split
figures:
- image: /paper/p/2612.10533/images/figure-3.webp
  alt:
    en: ToaSt — Follow the two pad observations into a structured physical state, then compare the interfaces available to the agent.
    ko: ToaSt · 두 finger pad의 관측을 물리 상태로 바꾼 뒤 각 agent가 어느 시점에 그 값을 읽는지 표시한다.
  caption:
    en: Follow the two pad observations into a structured physical state, then compare the interfaces available to the agent.
    ko: 두 finger pad의 관측을 물리 상태로 바꾼 뒤 각 agent가 어느 시점에 그 값을 읽는지 표시한다.
  locator: Fig. 3
  source: https://arxiv.org/pdf/2612.10533v1#page=5
---

## At a Glance

- **Problem.** An agent can miss a fast contact event while sending tactile images to a VLM.
- **Contribution.** ToaSt turns the two finger-pad images into physical quantities that an executing program can query.
- **Novelty.** Small supervised heads compare current, resting and earlier features from a frozen 512-dimensional-per-pad tactile encoder.
- **Evidence.** Across 16 simulated tasks, code-policy success rose from 73.6% to 85.3% with Astra and from 78.9% to 96.7% with Fable.
- **Limitation.** The interpreter was trained on simulated optical deformation. Its rotation head also uses object identity.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

For an occluded handover, the second arm can pull while the camera still looks unchanged. The interpreter reads both pads and the gripper opening. Simulation supplies contact, indentation, shear, slip, orientation and material targets from about 767,000 frames in roughly 3,000 episodes, split 80/20 by seed. A direct-action model receives the values in its prompt. A generated program can poll them between model calls and release on the detected event. [Fig. 3](https://arxiv.org/pdf/2612.10533v1#page=5)

In the handover test, a change at the pads can trigger another state read followed by the next motion. Calling the VLM for each decision and polling a sensor inside its generated program place different demands on the model. The raw-image condition receives observations from the same kind of simulated sensor. The comparison therefore includes the effects of both representation and access during execution. [p. 3–5 §3, Fig. 2–3](https://arxiv.org/pdf/2612.10533v1#page=5)

## Evidence

Across seven UniVTAC and nine OpenViTac tasks, Astra ran 360 episodes per condition (140+220) and Fable ran 246 (98+148). Most tasks used 20 and 14 trials respectively. Insert Block v2 used three shapes and contributed 60 and 36 trials. In a separate 20-trial occluded handover, raw tactile images yielded 0/20 successes and the tactile state yielded 17/20. Mean calls fell from 20.6 to 8.6. Only the full state reached at least 90% on each of three single-value ablation tasks. [p. 6 Table 1, p. 8 Tables 2–3, p. 10 Table 5, p. 20 Table 13](https://arxiv.org/pdf/2612.10533v1#page=6)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| UniVTAC + OpenViTac · 16 tasks | Astra / Fable | 73.6% → 85.3% / 78.9% → 96.7% | [Table 1](https://arxiv.org/pdf/2612.10533v1#page=6) |
| Occluded handover · 20 trials | raw frames → tactile state | 0/20 → 17/20 | [Table 5](https://arxiv.org/pdf/2612.10533v1#page=10) |

## Further Analysis

Representation and polling frequency can both change the outcome. Matching the decision-time budget and logging contact-to-response latency would help attribute the handover benefit. [p. 6 Table 1, p. 8 Tables 2–3, p. 10 Table 5, p. 20 Table 13](https://arxiv.org/pdf/2612.10533v1#page=10)

### Related Papers

- [How FORCA keeps force feedback running at 100 Hz between code edits](/paper/p/2610.31841/)
- [How Contact Harness pairs a frozen model with compliant motion](/paper/p/2611.29377/)
- [How Auto-Insert handles abort limits that were never measured](/paper/p/2612.22108/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 코딩 에이전트가 촉각 이미지를 매 호출에 싣는 동안 빠른 접촉 변화가 지나간다.
- **기여.** 두 패드의 촉각을 프로그램이 즉시 조회하고 조건문에 쓸 물리 상태로 바꾼다.
- **핵심 설계.** 동결한 ResNet-18의 패드별 512차원 특징을 현재·무접촉·접촉 시작·직전 시점과 비교해 작은 예측 헤드들을 학습한다.
- **검증.** 16개 시뮬레이션 과제에서 원시 촉각 대비 코드 정책 성공률이 Astra 73.6→85.3%, Fable 78.9→96.7%였다.
- **한계.** 시뮬레이션 GelSight Mini의 광학 변형과 물체별 회전 학습에 의존한다. 5지 손 실측 wrench에서 같은 상태를 추정할 수 있는지는 열려 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

가려진 물체를 인계받는 과제에서 상대 팔이 물체를 당겨도 카메라에는 거의 변화가 없다. 프로그램은 양쪽 패드 영상과 그리퍼 벌림을 읽는다. 학습 시 시뮬레이터가 접촉, 눌림 깊이·중심·전단, 미끄럼, 회전과 재질 표적을 제공한다. 약 3천 에피소드·76.7만 프레임을 seed별 80/20으로 나눴다. 배포 시 상위 모델이 작성한 코드는 다음 모델 응답을 기다리는 동안에도 현재 촉각 상태에 따라 인계 동작을 바꿀 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.10533v1#page=5)

예를 들어 handover에서 접촉 방향이 달라지면 프로그램이 두 손끝 상태를 다시 읽고 다음 동작을 선택한다. 카메라를 보며 VLM에 매번 묻는 제어와 중간에 센서를 직접 조회하는 제어는 호출 횟수가 다르다. 논문은 raw tactile image를 제공하는 조건에도 같은 종류의 센서를 사용해 표현과 실행 방식이 바뀐 효과를 측정했다. [p. 3–5 §3, Fig. 2–3](https://arxiv.org/pdf/2612.10533v1#page=5)

## 검증 결과

UniVTAC 7개와 OpenViTac 9개 과제에서 Astra는 조건당 360회(140+220), Fable은 246회(98+148)를 평가했다. 일반 과제는 각각 20회와 14회지만 Insert Block v2는 세 형상을 합쳐 60회와 36회였다. 별도 Occluded Handover 20회에서 Astra 코드 정책은 원시 촉각 0/20에서 상태 입력 17/20으로 바뀌었고 에피소드당 VLM 호출은 20.6→8.6회였다. 세 과제에서 단일 물리량은 과제별로 성능이 달랐고 전체 상태만 모든 과제에서 90% 이상이었다. [p. 6 Table 1, p. 8 Tables 2–3, p. 10 Table 5, p. 20 Table 13](https://arxiv.org/pdf/2612.10533v1#page=6)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| UniVTAC·OpenViTac 16과제 | Astra / Fable | 73.6% → 85.3% / 78.9% → 96.7% | [Table 1](https://arxiv.org/pdf/2612.10533v1#page=6) |
| 가려진 handover, 조건별 20회 | 센서 영상 → 추정한 접촉 상태 | 0/20 → 17/20 | [Table 5](https://arxiv.org/pdf/2612.10533v1#page=10) |

## 추가 분석

상위 호출 빈도와 접촉 상태 표현을 함께 바꾸면 개선 원인이 섞인다. 동일한 시간 예산으로 원시 입력과 명시 상태를 비교하고 접촉 사건부터 반응까지의 지연을 함께 보면 어느 부분이 인계를 살렸는지 더 잘 판단할 수 있다. [p. 6 Table 1, p. 8 Tables 2–3, p. 10 Table 5, p. 20 Table 13](https://arxiv.org/pdf/2612.10533v1#page=10)

### 관련 논문

- [FORCA가 코드 수정 사이에도 100Hz 힘 제어를 유지하는 방법](/paper/p/2610.31841/)
- [Contact Harness가 고정된 모델에 유연한 접촉 제어를 결합하는 과정](/paper/p/2611.29377/)
- [Auto-Insert가 실측하지 않은 중단 조건을 다루는 방식](/paper/p/2612.22108/)
