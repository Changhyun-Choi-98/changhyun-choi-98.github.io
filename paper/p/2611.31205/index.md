---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ACAP: Asynchronous Coding Agents for Efficient Robot Control'
paper_id: arxiv:2611.31205
permalink: /paper/p/2611.31205/
comment_id: paper-2611.31205
date: 2026-12-07
published_on: 2026-11-23
language: en
comments: true
authors:
  - Zexin He
  - Rui Li
  - Yushi Lan
  - Chengkai Jin
  - Zhi Hou
  - Xingang Pan
affiliations:
  - S-Lab, Nanyang Technological University
  - University of Oxford
  - ACE Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.31205v1
aliases: [ACAP]
resource_links:
  - label: Project
    url: https://projects.zxhezexin.com/acap
  - label: Rollout data
    url: https://huggingface.co/datasets/zxhezexin/acap-rollout-dataset
summary: ACAP lets separate coding agents reason and act for different body parts while a lead agent coordinates shared resources. Across 25 physical
  task–platform settings, capped task time fell from 19.04 to 13.67 minutes.
summary_ko: ACAP은 로봇 부위별 coding agent가 독립적으로 판단·행동하고 상위 agent가 공유 자원을 조정하게 한다. 실물 task·플랫폼 조합 25개에서 상한을 적용한 과제 시간이 19.04분에서 13.67분으로 줄었다.
paper_format: system
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.system, system.rua, agent.code-generation, agent.tool-use,
  goal.control-responsiveness]
featured_tags: [execution.asynchronous-inference, armcount.bimanual, evalenv.real-robot, metric.cycle-time]
conditions:
  - label: ACAP · coordinated Galaxea and PiPER-family hardware trials
    source: §§3–4, Table 1
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.real-robot, evalcoverage.multi-embodiment-evaluation, armcount.bimanual, agent.subgoal-planning,
      execution.asynchronous-inference, execution.closed-loop, metric.cycle-time, metric.task-score, protocol.manual-rating]
  - label: Direct and Fixed Delegation · real-robot comparisons
    source: Tables 1–2, §4
    tags: [methodrole.baseline, evalenv.real-robot, evalcoverage.multi-task-evaluation, metric.cycle-time, metric.task-score, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2611.31205/images/figure-2.webp
    alt:
      en: Per-member control groups and the lead agent
      ko: 제어 부위별 agent와 상위 agent
    caption:
      en: Compare independent member loops with the message buffer, event waits and ownership check that coordinate them.
      ko: 독립적으로 도는 부위별 루프를, 이를 연결하는 메시지 버퍼·사건 대기·제어권 검사와 함께 읽으면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.31205v1#page=5
---

## At a Glance

- **Problem.** A single reasoning loop leaves one arm waiting even when the other arm is preparing an independent action.
- **Contribution.** The authors schedule model inference and robot motion concurrently across configurable control groups.
- **Novelty.** A lead agent can delegate, wait for a named event, or take exclusive control when two members need the same resource.
- **Evidence.** The task-balanced mean fell by 5.37 minutes, or 28.2%, versus a single direct agent.
- **Limitation.** A trial that misses the 30-minute deadline is assigned 30 minutes. The metric includes unfinished work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

Consider placing two flowers in one vase. Both arms can prepare a flower, but insertion requires exclusive access to the vase. Each member maintains its own observation and action history, writes commands for its assigned group and reports events to the lead. An ownership check prevents two members from commanding the same group. The lead can change the allocation when a dependency arises. This coordination uses the agents at execution time without fitting a new low-level policy. [Method and design](https://arxiv.org/pdf/2611.31205v1#page=5)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · 25 task/platform settings, 72 rollouts | Across Galaxea and PiPER-family setups, Direct took 19.04 minutes and ACAP 13.67. Progress-curve area rose from 62.3 to 72.9. | [Table 1](https://arxiv.org/pdf/2611.31205v1#page=8) |
| Hardware · six repeated tasks | Five trials per task and policy, 90 total, compare Direct, Fixed Delegation and ACAP on reset arrangements. The authors break out thinking and execution time. | [§4](https://arxiv.org/pdf/2611.31205v1#page=10) |

## Further Analysis

Task duration depends on which actions can overlap. Preparing two flowers admits concurrency, while two grippers using the same opening must still take turns. A contact-response deadline would require a separate measurement from disturbance to correction. [p. 8](https://arxiv.org/pdf/2611.31205v1#page=8) · [p. 10](https://arxiv.org/pdf/2611.31205v1#page=10)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 하나의 추론 루프를 쓰면 한쪽 팔이 독립적으로 준비할 수 있는 동작도 다른 팔을 기다린다.
- **기여.** 로봇의 제어 부위를 나눠 모델 추론과 실물 동작을 겹쳐 실행했다.
- **핵심 설계.** 상위 agent는 일을 위임하고 특정 사건을 기다리거나 같은 자원이 필요할 때 제어권을 맡는다.
- **검증.** 단일 Direct agent 대비 task별 균형 평균 시간이 5.37분(28.2%) 줄었다.
- **한계.** 30분 안에 끝내지 못한 시행도 30분으로 집계한다. 이 지표에는 미완료 시행이 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

꽃 두 송이를 한 꽃병에 꽂을 때 양팔은 각자 꽃을 준비할 수 있지만 같은 꽃병에 넣는 순서는 맞춰야 한다. 각 agent가 자기 부위의 관측·동작 이력을 유지하며 명령을 쓰고 상위 agent에 사건을 보고한다. 제어권 검사를 거쳐 같은 부위에 이중 명령이 도착하는 것을 막는다. 상위 agent는 의존 관계에 따라 역할을 다시 나눈다. 별도의 저수준 policy 학습 없이 실행 중 조정하는 방식이다. [원문 설계](https://arxiv.org/pdf/2611.31205v1#page=5)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · task·플랫폼 조합 25개, rollout 72회 | Galaxea와 PiPER 계열 구성에서 Direct는 19.04분, ACAP은 13.67분이었다. 진행도 곡선 면적은 62.3에서 72.9로 올랐다. | [Table 1](https://arxiv.org/pdf/2611.31205v1#page=8) |
| 실물 · 6개 반복 task | 배치를 되돌려 task·policy당 5회, 총 90회로 Direct, Fixed Delegation, ACAP을 비교했다. 추론 시간과 실물 실행 시간을 나눠 살폈다. | [§4](https://arxiv.org/pdf/2611.31205v1#page=10) |

## 추가 분석

과제 시간은 어떤 동작을 겹칠 수 있는지에 달렸다. 두 꽃의 준비는 겹칠 수 있지만 같은 입구에 넣는 동작은 순서를 지켜야 한다. 접촉 반응의 마감시간을 평가하려면 외란부터 첫 보정까지 별도로 재야 한다. [p. 8](https://arxiv.org/pdf/2611.31205v1#page=8) · [p. 10](https://arxiv.org/pdf/2611.31205v1#page=10)
