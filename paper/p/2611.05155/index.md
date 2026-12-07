---
layout: paper-brief
nav_exclude: true
section: paper
title: Asynchronous Reasoning and Control for Efficient Robot Manipulation
paper_id: arxiv:2611.05155
permalink: /paper/p/2611.05155/
comment_id: paper-2611.05155
date: 2026-12-07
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

A semantic expert based on PaliGemma writes key/value memory. The fast action expert reads current DINOv3 image features and proprioception, and applies a time-axis rotary encoding to cached keys when it reads them. It learns a flow-matching velocity target on noisy demonstration chunks paired with earlier memory. On RoboLab it predicts 16 actions and executes eight. A separate Qwen3-VL planner can propose the remaining subgoals while the old plan is running. Completed steps and prefixes inconsistent with the gripper state are removed before switching. [Method and design](https://arxiv.org/pdf/2611.05155v2#page=3)

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RoboLab-120, 120 tasks × 10 | Standalone ARP 25.2%, synchronous agent 47.2%, asynchronous 43.9%. Synchronous to asynchronous reduced planner tokens per episode from 132k to 35k. | [Tables 1, 6](https://arxiv.org/pdf/2611.05155v2#page=8) |
| Hardware · Franka, three tasks | Ten trials per model per task compare final scene progress for standalone ARP and π₀.₅. The planner-delay intervention was evaluated in simulation. | [Fig. 4](https://arxiv.org/pdf/2611.05155v2#page=5) |

## Further Analysis

Fresh motor observations and fresh task plans solve different problems. A controller can still track an object after the meaning of the requested action has changed. Sweeping planner delay inside the asynchronous condition measures this failure more directly than comparing two schedulers with different prompts. [p. 3](https://arxiv.org/pdf/2611.05155v2#page=3) · [p. 6](https://arxiv.org/pdf/2611.05155v2#page=6) · [p. 8](https://arxiv.org/pdf/2611.05155v2#page=8)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 큰 의미 모델의 출력을 기다리면 정작 행동을 실행할 때는 영상이 오래돼 있을 수 있다.
- **기여.** ARP는 빠른 visuomotor 제어와 semantic memory 계산을 분리한다. v2에는 더 느린 task planner도 있다.
- **핵심 설계.** 제어기에 캐시된 표현의 나이를 주고, 늦게 도착한 계획은 이미 끝낸 동작과 대조한다.
- **검증.** planner를 네 배 지연시키자 계획의 중앙 나이가 9.6초에서 43.7초로 늘고 성공률은 8.4%p 떨어졌다.
- **한계.** 동기 비교군은 추론 중 물리가 멈추고 planner prompt도 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

PaliGemma 기반 semantic expert가 key/value memory를 만든다. 빠른 action expert는 DINOv3의 최신 영상 특징과 proprioception을 보고, 캐시된 key를 읽는 시점에 시간축 rotary encoding을 적용한다. 학습 때는 이전 memory와 noisy demonstration chunk를 짝지어 flow-matching velocity를 맞춘다. RoboLab에서는 16개 action을 예측해 8개씩 실행한다. Qwen3-VL planner는 기존 계획이 실행되는 중에 남은 subgoal을 제안한다. 완료한 단계와 현재 gripper 상태에 맞지 않는 앞부분을 지운 뒤 전환한다. [원문 설계](https://arxiv.org/pdf/2611.05155v2#page=3)

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RoboLab-120, 120개 task × 10회 | ARP 단독 25.2%, 동기 agent 47.2%, 비동기 43.9%였다. 동기에서 비동기로 바꾸면 에피소드당 planner token이 132k에서 35k로 줄었다. | [Tables 1, 6](https://arxiv.org/pdf/2611.05155v2#page=8) |
| 실물 · Franka, 3개 task | task·모델당 10회로 ARP 단독과 π₀.₅의 최종 장면 진행도를 비교했다. planner 지연 실험은 시뮬레이션에서 수행했다. | [Fig. 4](https://arxiv.org/pdf/2611.05155v2#page=5) |

## 추가 분석

최신 동작 관측과 최신 task 계획은 서로 다른 문제를 푼다. 제어기가 물체를 잘 따라가도 변경된 목표에는 이전 계획이 맞지 않을 수 있다. 같은 비동기 조건 안에서 지연만 늘린 실험이 이 효과를 구체적으로 보여준다. [p. 3](https://arxiv.org/pdf/2611.05155v2#page=3) · [p. 6](https://arxiv.org/pdf/2611.05155v2#page=6) · [p. 8](https://arxiv.org/pdf/2611.05155v2#page=8)
