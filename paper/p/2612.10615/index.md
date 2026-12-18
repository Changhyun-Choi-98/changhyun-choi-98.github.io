---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Feasibility Over Force: A Friction-Cone Wrench Representation for Tactile Dexterous Manipulation'
description: "A friction-cone model rewards grasps that can exert force in a task’s direction. In simulation, ten-waypoint completion rose from 21 to 36 of 144 trials."
paper_id: arxiv:2612.10615
permalink: /paper/p/2612.10615/
comment_id: paper-2612.10615
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Yihang Li
- Tianyu Sun
- Zhicheng Song
- Sicheng Xuan
- Shuo Jiang
- Bin He
affiliations:
- Tongji University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10615v1
aliases:
- Feasibility Over Force
resource_links: []
summary: The method estimates the wrench capacity of the current contacts along a task direction. Ten-waypoint completion rose from 21/144 with SimToolReal to 36/144 at the same training budget.
summary_ko: 접촉 위치와 표면 법선으로 목표 방향 힘과 모멘트를 얼마나 만들 수 있는지 추정한다. 같은 학습 예산에서 10개 경유점 완주가 SimToolReal 21/144에서 36/144로 증가했다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.contact-rich-manipulation
- contribution.method
featured_tags:
- topic.dexterous-manipulation
- topic.contact-rich-manipulation
- contribution.method
conditions:
- label: SimToolReal · ten sequential pose waypoints with 144 paired cases
  source: Table I, Fig. 2
  tags:
  - evalenv.simulation
  - eefmodel.shadow-dexterous-hand
  - learning.online-rl
  - metric.success-rate
  - statistics.paired-trials
- label: Friction cone geometry and normalized feasible wrench along the target direction
  source: Fig. 1, Eq. 8–12
  tags:
  - stage.training-only
  - use.training-target
  - reference.contact-point
  - origin.derived
figures:
- image: /paper/p/2612.10615/images/figure-1.webp
  alt:
    en: Feasibility Over Force — Contact geometry generates a feasible wrench set. Its projection along the task direction becomes a training signal.
    ko: Feasibility Over Force · 접촉 기하로 만들 수 있는 wrench 집합과 목표 방향의 관계가 훈련 신호가 되는 과정을 보여준다.
  caption:
    en: Contact geometry generates a feasible wrench set. Its projection along the task direction becomes a training signal.
    ko: 접촉 기하로 만들 수 있는 wrench 집합과 목표 방향의 관계가 훈련 신호가 되는 과정을 보여준다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.10615v1#page=2
---

## At a Glance

- **Problem.** Binary contact omits which force and moment directions a grasp can support.
- **Contribution.** The method estimates the wrench capacity of the current contacts along a task direction.
- **Novelty.** Friction-cone edges form an object-centric grasp wrench set. A linear program yields the radial extent under a normalized force budget for reward shaping.
- **Evidence.** Ten-waypoint completion rose from 21/144 with SimToolReal to 36/144 at the same training budget.
- **Limitation.** These are intermediate simulation results. The proposed UR10e and Shadow Hand transfer is future work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

At each waypoint the interaction geometry supplies candidate force directions and moment arms. The actor observes contact geometry. A separate feasibility value rewards grasps that can sustain the motion required by the target pose. The normalized budget avoids a force-magnitude calibration requirement, while friction, contact locations and object pose still enter the construction. [Fig. 1](https://arxiv.org/pdf/2612.10615v1#page=2)

Friction directions and moment arms define the feasible aggregate wrench. A linear program finds the largest attainable scale along the target direction under a normalized force budget. This value shapes the training reward. The paired evaluation gives both policies the same waypoint sequence and reports completion and drops. [pp. 2–4 Fig. 1, Eq. 8–12](https://arxiv.org/pdf/2612.10615v1#page=2)

## Evidence

With nine seeds and 16 environments per seed, 144 paired trials used the same 7.5 cm waypoint tolerance at epoch 32,000. Completion rose from 14.58% to 25.00% while drop rate fell from 61.11% to 52.78%. Observation-only and reward-only conditions are listed as future experiments. [pp. 4–5 Fig. 2, Table I](https://arxiv.org/pdf/2612.10615v1#page=5)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| SimToolReal · 144 pairs | baseline → feasibility · completion | 21/144 → 36/144 | [Table I](https://arxiv.org/pdf/2612.10615v1#page=5) |
| SimToolReal · same cases | baseline → feasibility · drop rate | 61.11% → 52.78% | [Table I](https://arxiv.org/pdf/2612.10615v1#page=5) |

## Further Analysis

A matched 2×2 test of geometric observations and reward shaping would identify which component drives the gain. A measured net wrench alone does not locate all active contacts. [pp. 4–5 Fig. 2, Table I](https://arxiv.org/pdf/2612.10615v1#page=5)

### Related Papers

- [How FIRMGrasp checks force closure under uncertain friction](/paper/p/2607.25049/)
- [How DexGS evaluates grasp stability and geometry together](/paper/p/2612.18062/)
- [How FiLM separates harmless slip from an impending grasp failure](/paper/p/2612.25707/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 이진 접촉은 어느 방향으로 물체를 지지할 수 있는지 알려주기 어렵다.
- **기여.** 접촉 위치와 표면 법선으로 목표 방향 힘과 모멘트를 얼마나 만들 수 있는지 추정한다.
- **핵심 설계.** 마찰원뿔 모서리를 물체 기준 6D wrench로 바꾸고 정규화한 힘 예산 아래 선형계획으로 얻은 값을 RL 보상에 더한다.
- **검증.** 같은 학습 예산에서 10개 경유점 완주가 SimToolReal 21/144에서 36/144로 증가했다.
- **한계.** 실물용 UR10e·Shadow Hand 구성은 설계 단계이며 이 수치는 시뮬레이션 중간 체크포인트다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

도구를 한 목표 자세에서 다음 자세로 옮기는 동안 접촉점에서 가능한 힘 방향과 모멘트 팔을 구한다. 위치·법선은 정책 입력으로, 목표 방향 지지 여유는 보조 보상으로 들어간다. 힘 크기를 표준화해 정확한 뉴턴 계측 없이 접촉 기하를 비교하지만, 마찰계수·접촉점·물체 자세는 여전히 필요하다. [Fig. 1](https://arxiv.org/pdf/2612.10615v1#page=2)

여러 접촉점에서 허용되는 마찰 방향과 모멘트 팔을 모아, 정규화한 힘 예산에서 목표 wrench 방향으로 낼 수 있는 최대 크기를 선형계획으로 구한다. 이 값은 훈련 시 보상에 들어간다. 두 policy에는 같은 순서의 경유점을 주고 마지막까지 도달한 횟수와 물체를 떨어뜨린 횟수를 함께 센다. [pp. 2–4 Fig. 1, Eq. 8–12](https://arxiv.org/pdf/2612.10615v1#page=2)

## 검증 결과

9개 seed×16개 환경의 짝지은 144회, 7.5 cm 경유점 기준, 동일 epoch 32,000에서 10개 완주율은 14.58→25.00%(+10.42%p), 낙하율은 61.11→52.78%였다. 관측 기하와 보상 항목을 동시에 추가했으며 각각을 떼어낸 결과는 후속 계획이다. [pp. 4–5 Fig. 2, Table I](https://arxiv.org/pdf/2612.10615v1#page=5)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| SimToolReal 144쌍 | 기준선 → feasibility 추가, 완료 | 21/144 → 36/144 | [Table I](https://arxiv.org/pdf/2612.10615v1#page=5) |
| 같은 144쌍 | 기준선 → feasibility 추가, 물체 낙하 | 61.11% → 52.78% | [Table I](https://arxiv.org/pdf/2612.10615v1#page=5) |

## 추가 분석

접촉 정보를 정책에 추가한 효과와 그 정보로 보상을 준 효과가 섞여 있다. 같은 예산의 2×2 비교가 구조의 기여를 판별한다. 실측 net wrench만 있는 손에서는 접촉점을 별도로 추정해야 한다. [pp. 4–5 Fig. 2, Table I](https://arxiv.org/pdf/2612.10615v1#page=5)

### 관련 논문

- [FIRMGrasp가 마찰이 불확실할 때 파지 안정성을 확인하는 법](/paper/p/2607.25049/)
- [DexGS가 파지 유지와 기하 조건을 함께 평가하는 방식](/paper/p/2612.18062/)
- [FiLM이 안전한 미끄러짐과 파지 실패의 징후를 구분하는 방법](/paper/p/2612.25707/)
