---
layout: paper-brief
nav_exclude: true
section: paper
title: Asynchronous Reasoning and Control for Efficient Robot Manipulation
description: "ARP separates fast visual control from slower task planning. A fourfold planner delay cut RoboLab-120 success from 43.9% to 35.5% despite fresh camera input."
paper_id: arxiv:2611.05155
permalink: /paper/p/2611.05155/
comment_id: paper-2611.05155
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-03
language: en
comments: true
authors:
  - Sombit Dey
  - Luc Van Gool
  - Danda Pani Paudel
affiliations:
  - INSAIT, Sofia University St. Kliment Ohridski
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2611.05155v2
aliases: [ARP-Agent, ARP, Asynchronous Robot Policies]
resource_links:
  - label: Project
    url: https://arp.insait.ai
summary: ARP keeps the next action grounded in a fresh image while slower semantic memory and a task plan arrive asynchronously. Delaying that
  planner reduced RoboLab-120 success from 43.9% to 35.5%.
summary_ko: ARP는 최신 영상으로 다음 동작을 만들면서 느린 semantic memory와 계획을 비동기로 받는다. planner를 지연시키자 RoboLab-120 성공률은 43.9%에서 35.5%로 떨어졌다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, system.hierarchical-policy, family.vla, execution.asynchronous-inference,
  goal.control-responsiveness]
featured_tags: [execution.asynchronous-inference, mechanism.flow-matching, robust.latency-shift, agent.subgoal-planning]
conditions:
  - label: ARP vision-action expert · age-conditioned semantics
    source: §3.1, Fig. 2 and Table 4
    tags: [methodrole.proposed-method, lineage.vlm, mechanism.flow-matching, objective.velocity-prediction, modality.rgb, modality.proprioception,
      execution.action-chunking, robust.latency-shift]
    base_model: modelname.paligemma
  - label: ARP-Agent planner · RoboLab-120 delayed revisions
    source: §§3.2 and 4.7, Table 6
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, sim.isaac-sim, agent.subgoal-planning, agent.replanning, execution.asynchronous-inference,
      metric.success-rate, robust.latency-shift]
    base_model: modelname.qwen3-vl
  - label: ARP visual features
    source: §3.1, Fig. 2
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder]
    base_model: modelname.dinov3
  - label: Standalone ARP versus π₀.₅ on Franka
    source: Fig. 4
    tags: [evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, protocol.closed-loop-rollout, metric.task-score]
  - label: π₀.₅ physical comparison
    source: Fig. 4
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, metric.task-score]
figures:
  - image: /paper/p/2611.05155/images/figure-1.webp
    alt:
      en: Parallel action, semantic-memory and planning clocks
      ko: action·semantic memory·planner의 서로 다른 실행 주기
    caption:
      en: The left side traces three update rates. On the right the two task suites show why the choice of planner schedule matters.
      ko: 왼쪽에서 세 모듈의 갱신 주기를, 오른쪽에서 planner 스케줄에 따라 달라지는 두 평가의 성능을 읽을 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2611.05155v2#page=1
  - image: /paper/p/2611.05155/images/figure-2.webp
    alt:
      en: Cached semantic features and the fresh vision–action expert
      ko: 캐시된 의미 특징과 최신 vision–action expert
    caption:
      en: The link between experts carries cached keys and values. Fresh visual and robot-state inputs still reach the action side when that cache
        has not been refreshed.
      ko: 두 expert를 잇는 경로에는 캐시된 key와 value가 흐른다. 캐시 갱신 사이에도 action 쪽에는 최신 영상과 로봇 상태가 들어간다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.05155v2#page=3
---

## At a Glance

- **Problem.** Waiting for a large semantic model can make a controller act on an image that is already old.
- **Contribution.** ARP separates fast visuomotor control from semantic memory. Version 2 also adds a slower task planner.
- **Novelty.** The controller sees the age of its cached representation. The planner’s returned list is reconciled with actions already finished.
- **Evidence.** A fourfold planner delay raised median plan age from 9.6 to 43.7 seconds and reduced success by 8.4 percentage points.
- **Limitation.** The synchronous reference pauses simulated physics and uses a different planner prompt.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Two clocks inside the policy

A robot approaching an object needs a current estimate of the gripper even if its language instruction has not changed. At semantic update time, PaliGemma-3B encodes the instruction and images. Keys and values from eight spaced layers pass through normalization, projection and learned positional embeddings to produce per-layer memory for a smaller Gemma-300M vision–action expert. Between updates that expert sees **new** DINOv3 image features and proprioception. At step *t* it rotates the cached keys with a temporal embedding representing how many control steps have elapsed since those images. The cached representation can be reused without pretending the old image is current. [Memory construction and readout, Eqs. 1–3](https://arxiv.org/pdf/2611.05155v2#page=3)

DROID demonstrations supply action targets. During training an older cache is paired with a later observation from the same demonstration. The action loss stops at the semantic expert. The fast expert sees a mixture of the demonstrated chunk and Gaussian noise and predicts the velocity *noise minus demonstrated action*. At inference it integrates the learned field from noise back to an action chunk. On RoboLab it predicts 16 actions and executes eight before refreshing the chunk. Fig. 3 illustrates the separation between roughly 2 Hz semantic refresh and 15 Hz action execution. [Training and flow matching](https://arxiv.org/pdf/2611.05155v2#page=3) · [Gradient boundary and timing](https://arxiv.org/pdf/2611.05155v2#page=4)

### A third clock above the policy

For a pick-and-place sequence the Qwen3-VL planner takes a snapshot containing the instruction, annotated images, object geometry, active and pending operations, and recent outcomes. It returns object queries and an ordered list of remaining operations. Calibrated depth grounds a selected object in the base frame. Inverse-kinematics primitives position or transport the gripper, and ARP handles grasping or release. Perceptual checks estimate whether the object is held or placed. While a revision is being generated, the old plan keeps running. When it arrives, completed operations and steps inconsistent with the current gripper are removed. The active operation can continue while the pending list changes. If nothing is executable the robot holds position. A completion request is accepted only with the gripper empty. This reconciliation prevents a delayed “pick” from replaying after the object is already in hand. [Planner, reconciliation and Fig. 3](https://arxiv.org/pdf/2611.05155v2#page=4) · [Five-object rollout](https://arxiv.org/pdf/2611.05155v2#page=7)

{% assign detail_figure = page.figures[1] %}

{% include paper-figure.html figure=detail_figure lang="en" %}

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RoboLab-120, 120 tasks × 10 | Standalone ARP 25.2%, synchronous agent 47.2%, asynchronous 43.9%. Synchronous to asynchronous reduced planner tokens per episode from 132k to 35k. | [Tables 1, 6](https://arxiv.org/pdf/2611.05155v2#page=8) |
| Hardware · Franka, three tasks | Ten trials per model per task compare final scene progress for standalone ARP and π₀.₅. The planner-delay intervention was evaluated in simulation. | [Fig. 4](https://arxiv.org/pdf/2611.05155v2#page=5) |

## Further Analysis

Fresh motor observations and fresh task plans solve different problems. A controller can still track an object after the meaning of the requested action has changed. Sweeping planner delay inside the asynchronous condition measures this failure more directly than comparing two schedulers with different prompts. [p. 3](https://arxiv.org/pdf/2611.05155v2#page=3) · [p. 6](https://arxiv.org/pdf/2611.05155v2#page=6) · [p. 8](https://arxiv.org/pdf/2611.05155v2#page=8)

### Related Papers

- [How FlashRUA queues motions and monitors them locally](/paper/p/2612.13580/)
- [How SpecRUA prepares visual queries while the robot moves](/paper/p/2612.14929/)
- [How Explicit Intelligence combines a complete plan with wrist feedback](/paper/p/2612.26639/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 큰 의미 모델의 출력을 기다리면 정작 행동을 실행할 때는 영상이 오래돼 있을 수 있다.
- **기여.** ARP는 빠른 visuomotor 제어와 semantic memory 계산을 분리한다. v2에는 더 느린 task planner도 있다.
- **핵심 설계.** 제어기에 캐시된 표현의 나이를 주고, 늦게 도착한 계획은 이미 끝낸 동작과 대조한다.
- **검증.** planner를 네 배 지연시키자 계획의 중앙 나이가 9.6초에서 43.7초로 늘고 성공률은 8.4%p 떨어졌다.
- **한계.** 동기 비교군은 추론 중 물리가 멈추고 planner prompt도 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### Policy 내부의 두 주기

물체에 접근하는 동안 지시문은 그대로여도 gripper의 현재 위치는 계속 바뀐다. 느린 semantic 경로에서는 PaliGemma-3B가 지시문과 영상을 읽는다. 일정 간격으로 고른 여덟 층의 key·value를 정규화·투영하고 학습한 위치 임베딩을 더해, 작은 Gemma-300M vision–action expert가 각 층에서 읽을 메모리를 만든다. 다음 갱신 전에도 빠른 expert는 **현재** 영상의 DINOv3 특징과 관절 상태를 받는다. 캐시를 읽을 때만 마지막 semantic 관측 이후 지난 control step 수에 맞춰 key에 시간축 rotary embedding을 적용한다. 그래서 옛 영상에서 온 의미 정보의 나이와 현재 손 위치를 구분할 수 있다. [메모리 생성·읽기, 식 1–3](https://arxiv.org/pdf/2611.05155v2#page=3)

학습 정답은 DROID 시연의 action이다. 같은 시연에서 이전 시점의 cache와 이후 시점의 관측을 짝짓고 action loss의 gradient는 semantic expert 앞에서 끊는다. 빠른 expert는 시연 chunk에 Gaussian noise를 섞은 입력으로 *noise에서 시연 action을 뺀 velocity*를 예측한다. 추론에서는 noise에서 시작해 그 흐름을 역방향으로 적분하여 action chunk를 복원한다. RoboLab에서는 16개를 예측하고 8개를 실행한 뒤 다시 예측한다. Fig. 3의 예시 시간축은 의미 정보 갱신 약 2 Hz, action 실행 15 Hz를 구분한다. [Flow matching](https://arxiv.org/pdf/2611.05155v2#page=3) · [Gradient 경계와 주기](https://arxiv.org/pdf/2611.05155v2#page=4)

### Policy 바깥의 세 번째 주기

집고 놓는 과제에서 Qwen3-VL planner는 지시문, 주석을 단 영상, 물체 기하, 실행 중·대기 중인 작업, 최근 결과의 스냅샷을 읽는다. 반환값은 찾을 물체와 남은 작업의 순서다. 보정된 depth로 물체를 base frame에 놓으면 역기구학 primitive가 접근·운반을, ARP가 grasp·release를 담당한다. 실제로 물체를 쥐었거나 놓았는지는 지각 결과로 판정한다. Planner가 수정안을 만드는 동안 기존 작업은 계속된다. 수정안이 도착하면 그사이 끝난 작업과 현재 gripper 상태에 맞지 않는 단계를 지우고 대기열을 교체한다. 실행 중인 작업은 이어갈 수 있다. 실행할 작업이 없으면 자세를 유지하고, 종료 요청은 gripper가 비었을 때만 받아들인다. 이미 물체를 든 뒤에 늦게 도착한 “집어라”를 반복하지 않는 이유다. [Planner와 수정안 병합, Fig. 3](https://arxiv.org/pdf/2611.05155v2#page=4) · [물체 다섯 개 rollout](https://arxiv.org/pdf/2611.05155v2#page=7)

{% assign detail_figure = page.figures[1] %}

{% include paper-figure.html figure=detail_figure lang="ko" %}

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RoboLab-120, 120개 task × 10회 | ARP 단독 25.2%, 동기 agent 47.2%, 비동기 43.9%였다. 동기에서 비동기로 바꾸면 에피소드당 planner token이 132k에서 35k로 줄었다. | [Tables 1, 6](https://arxiv.org/pdf/2611.05155v2#page=8) |
| 실물 · Franka, 3개 task | task·모델당 10회로 ARP 단독과 π₀.₅의 최종 장면 진행도를 비교했다. planner 지연 실험은 시뮬레이션에서 수행했다. | [Fig. 4](https://arxiv.org/pdf/2611.05155v2#page=5) |

## 추가 분석

최신 동작 관측과 최신 task 계획은 서로 다른 문제를 푼다. 제어기가 물체를 잘 따라가도 변경된 목표에는 이전 계획이 맞지 않을 수 있다. 같은 비동기 조건 안에서 지연만 늘린 실험이 이 효과를 구체적으로 보여준다. [p. 3](https://arxiv.org/pdf/2611.05155v2#page=3) · [p. 6](https://arxiv.org/pdf/2611.05155v2#page=6) · [p. 8](https://arxiv.org/pdf/2611.05155v2#page=8)

### 관련 논문

- [FlashRUA가 동작을 미리 쌓고 로봇에서 실행을 감시하는 방식](/paper/p/2612.13580/)
- [SpecRUA가 로봇이 움직이는 동안 시각 질의를 준비하는 방법](/paper/p/2612.14929/)
- [Explicit Intelligence가 전체 계획과 손목 피드백을 결합하는 방법](/paper/p/2612.26639/)
