---
layout: paper-brief
nav_exclude: true
section: paper
title: 'AgentDexSpan: Spanning Dexterous Manipulation via Agent-Explored Skill Bases'
description: "AgentDexSpan builds reusable robot skills in object coordinates. Combining skills solved 277 of 450 Dex-LIBERO-90 trials versus 30 with code generated in one attempt."
paper_id: arxiv:2612.10606
permalink: /paper/p/2612.10606/
comment_id: paper-2612.10606
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Yijie Liao
- Tianrun Huang
- Siheng Wang
- Xin Fei
- Miaomiao Dai
- Yuner Zhang
- Zeyu Xiao
- Yiwen Hou
- Chongkai Gao
- Lin Shao
affiliations:
- National University of Singapore
- RoboScience
- University of Pennsylvania
- Carnegie Mellon University
- Stanford University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10606v1
aliases:
- AgentDexSpan
resource_links: []
summary: AgentDexSpan compiles reusable manipulation skills specified in object coordinates. On Dex-LIBERO-90, composed skills succeeded in 277/450 trials, against 30/450 for one-shot code.
summary_ko: 객체 기준 접촉과 전이 조건으로 재사용할 다지 손 스킬을 컴파일한다. Dex-LIBERO-90에서 한 번 생성한 코드 30/450에 비해 스킬 조합은 277/450회 성공했다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.agentic-robotics
- contribution.method
- agent.skill-library
- system.code-as-policy
featured_tags:
- topic.dexterous-manipulation
- topic.agentic-robotics
- contribution.method
- agent.skill-library
conditions:
- label: Dex-LIBERO-90 · one-shot code and skill composition
  source: Fig. 3, Table II
  tags:
  - evalenv.simulation
  - frame.object-frame
  - metric.success-rate
  - evalcoverage.multi-task-evaluation
  - agent.code-generation
- label: RoboCasa GR-1 · direct kinematic mapping and object-centered contact layer
  source: Table II
  tags:
  - evalenv.simulation
  - transfer.cross-embodiment-transfer
  - eef.dexterous-hand
  - metric.success-rate
- label: xArm7 with XHand · five individual physical skills
  source: §IV
  tags:
  - evalenv.real-robot
  - armmodel.xarm-7
  - armcount.single-arm
  - eef.dexterous-hand
  - object.articulated-object
  - metric.success-rate
figures:
- image: /paper/p/2612.10606/images/figure-2.webp
  alt:
    en: AgentDexSpan — Follow task decomposition and the simulation checks before a skill enters the reusable library.
    ko: AgentDexSpan · 과제를 분해하고 시뮬레이션에서 검증한 스킬이 라이브러리에 들어가는 순서다.
  caption:
    en: Follow task decomposition and the simulation checks before a skill enters the reusable library.
    ko: 과제를 분해하고 시뮬레이션에서 검증한 스킬이 라이브러리에 들어가는 순서다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.10606v1#page=4
---

## At a Glance

- **Problem.** Writing a fresh program for each task repeats search and makes transfer across hands costly.
- **Contribution.** AgentDexSpan compiles reusable manipulation skills specified in object coordinates.
- **Novelty.** A functional contact skeleton constrains exploration. A hand-specific contact layer implements the verified program.
- **Evidence.** On Dex-LIBERO-90, composed skills succeeded in 277/450 trials, against 30/450 for one-shot code.
- **Limitation.** The hardware test covered five individual skills. It does not establish full task-chain reliability on another hand.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

For a drawer, a skill specifies where contact must occur and which transition must follow. Offline rollouts reject or refine programs against those conditions. At execution a hand-specific contact layer maps the validated object-centric requests to the robot. Growing the discovery corpus from 100 to 300 descriptions expanded the library from 13 to 23 skills. Its seven most frequent skills retained 97.5% of full-library success on Dex-LIBERO. [Fig. 2](https://arxiv.org/pdf/2612.10606v1#page=4)

The simulator scores the proposed program. A separate portability experiment keeps its contact-level logic and changes the mapping into joint space. Logical coverage of a task, success in an executed simulation and physical success on one constituent skill answer different questions. Table II gives the denominators needed to distinguish them. [pp. 2–4 §III–IV, Fig. 2](https://arxiv.org/pdf/2612.10606v1#page=4)

## Evidence

With the same 24 RoboCasa GR-1 tasks, direct URDF mapping yielded 39.8% and the contact layer 61.7% over 480 trials apiece. A physical xArm7 and XHand completed 43 of 50 isolated trials across picking and four opening or closing skills. The latter test measures individual execution. [pp. 4–5 Fig. 3, Tables I–II](https://arxiv.org/pdf/2612.10606v1#page=5)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Dex-LIBERO-90 | one-shot → skills | 30/450 → 277/450 | [Table II](https://arxiv.org/pdf/2612.10606v1#page=5) |
| RoboCasa GR-1 | direct URDF → contact layer | 191/480 → 296/480 | [Table II](https://arxiv.org/pdf/2612.10606v1#page=5) |

## Further Analysis

Errors at a skill boundary can compound. Chaining handle acquisition and drawer opening, then scoring the second skill conditional on the first, would test the transition that isolated hardware trials leave open. [pp. 4–5 Fig. 3, Tables I–II](https://arxiv.org/pdf/2612.10606v1#page=5)

### Related Papers

- [How PyRUA-Dex improves programs for two robot hands](/paper/p/2611.33144/)
- [How AGenCode tests hand control programs on unseen objects](/paper/p/2612.20951/)
- [How GrimoDex transfers dexterous skills across robot hands](/paper/p/2612.28344/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 과제마다 코드를 처음부터 만들면 반복 탐색 비용과 다른 손으로의 이식 비용이 커진다.
- **기여.** 객체 기준 접촉과 전이 조건으로 재사용할 다지 손 스킬을 컴파일한다.
- **핵심 설계.** 기하적 접촉 조건을 만족하는 후보를 시뮬레이션으로 검증하고, 공통 스킬 명세를 손별 제어기로 연결한다.
- **검증.** Dex-LIBERO-90에서 한 번 생성한 코드 30/450에 비해 스킬 조합은 277/450회 성공했다.
- **한계.** 실물 43/50은 독립 스킬 다섯 개 결과다. 전체 연속 조작과 Wuji Hand의 성능은 검증 범위 밖이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

예를 들어 서랍 열기 스킬은 손잡이의 접촉 부위와 서랍이 열린 뒤의 상태를 명시한다. 개발 시 시뮬레이터에서 프로그램을 수정하고 검증하며, 실행 시 손별 접촉 계층이 같은 스킬을 실제 관절 운동으로 옮긴다. 100→300개 설명으로 발견 스킬은 13→23개가 됐다. 사용 빈도 상위 7개는 Dex-LIBERO에서 전체 라이브러리 성공률의 97.5%를 유지했다. [Fig. 2](https://arxiv.org/pdf/2612.10606v1#page=4)

시뮬레이터가 주는 과제 성공 신호로 프로그램을 검증하고, 같은 접촉 논리를 다른 손의 관절 공간에서 구현할 수 있는지 별도로 평가한다. 구성한 동작의 논리적 적용 가능성, 실제 rollout 성공, 독립 스킬의 실물 성공은 각각 다른 측정치다. Table II는 이 세 수준의 결과를 분리해 읽는 데 필요하다. [pp. 2–4 §III–IV, Fig. 2](https://arxiv.org/pdf/2612.10606v1#page=4)

## 검증 결과

동일한 RoboCasa GR-1 24개 과제에서 직접 URDF 대응 191/480(39.8%)과 접촉 계층 296/480(61.7%)을 비교했다. xArm7+XHand는 잡기와 서랍·힌지 열고 닫기를 각각 10회 시행해 43/50회 성공했다. 실물 다섯 스킬 단독 성공률을 장기 연속 성공률로 쓸 수 없다. [pp. 4–5 Fig. 3, Tables I–II](https://arxiv.org/pdf/2612.10606v1#page=5)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| Dex-LIBERO-90 | 일회성 코드 생성 → 스킬 조합 | 30/450 → 277/450 | [Table II](https://arxiv.org/pdf/2612.10606v1#page=5) |
| RoboCasa GR-1 | URDF 직접 대응 → 접촉 계층 | 191/480 → 296/480 | [Table II](https://arxiv.org/pdf/2612.10606v1#page=5) |

## 추가 분석

실물에서 스킬 경계의 오차는 다음 스킬로 전파될 수 있다. 서랍 손잡이 찾기와 열기를 연속시켜 첫 단계 성공에 조건부인 두 번째 단계의 성공을 측정하면 라이브러리 재사용의 실제 한계를 볼 수 있다. [pp. 4–5 Fig. 3, Tables I–II](https://arxiv.org/pdf/2612.10606v1#page=5)

### 관련 논문

- [PyRUA-Dex가 양손 조작 코드를 개선하는 과정](/paper/p/2611.33144/)
- [AGenCode가 새로운 물체에서 손 제어 코드의 일반화를 평가하는 방식](/paper/p/2612.20951/)
- [GrimoDex가 서로 다른 로봇 손에 조작 기술을 옮기는 방법](/paper/p/2612.28344/)
