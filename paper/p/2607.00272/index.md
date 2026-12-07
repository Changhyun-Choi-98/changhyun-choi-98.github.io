---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ASPIRE: Agentic /Skills Discovery for Robotics'
paper_id: arxiv:2607.00272
permalink: /paper/p/2607.00272/
comment_id: paper-2607.00272
date: 2026-12-07
published_on: 2026-06-30
language: en
comments: true
authors:
  - Runyu Lu
  - Yubo Wu
  - Ethan Kou
  - Haotian Lin
  - Letian Fu
  - Wenli Xiao
  - Ajay Mandlekar
  - Yinzhen Xu
  - Guanya Shi
  - Ken Goldberg
  - Ang Chen
  - Mosharaf Chowdhury
  - Jan Kautz
  - Yuke Zhu
  - Linxi "Jim" Fan
  - Guanzhi Wang
affiliations:
  - NVIDIA
  - University of Michigan
  - University of Illinois Urbana-Champaign
  - University of California, Berkeley
  - Carnegie Mellon University
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2607.00272v2
aliases: [ASPIRE, Agentic Skills Discovery for Robotics]
resource_links:
  - label: Project
    url: https://research.nvidia.com/labs/gear/aspire
  - label: Code
    url: https://github.com/NVlabs/ASPIRE
summary: ASPIRE turns a verified program repair into a skill that another coding session can retrieve. Skills learned on 90 short tasks raised
  success on new long tasks from 4.7% to 30.5% without test-time debugging.
summary_ko: ASPIRE는 재현된 프로그램 수정법을 다른 coding session이 검색할 수 있는 skill로 저장한다. 단기 90개 task에서 얻은 skill을 주자 새 장기 task 성공률이 평가 중 디버깅 없이 4.7%에서 30.5%로
  올랐다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, system.code-as-policy, agent.skill-library,
  agent.code-generation, agent.failure-recovery, goal.generalization]
featured_tags: [agent.skill-library, agent.failure-recovery, unseen.unseen-task, transfer.sim-to-real]
conditions:
  - label: New LIBERO-PRO long tasks · no test-time debugging
    source: Tables 8–9
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, bench.libero-pro, scenario.long-horizon, unseen.unseen-task, transfer.cross-task-transfer,
      protocol.closed-loop-rollout, metric.success-rate, trainstage.training-free]
  - label: Simulator diagnostic traces and development-seed search
    source: §2 and Fig. 7
    tags: [evalenv.simulation, agent.self-verification, inference.test-time-search, probe.controlled-ablation]
  - label: Hardware YAM · transfer and on-robot debugging
    source: Table 1, Appendix D
    tags: [evalenv.real-robot, armcount.bimanual, modality.rgb-d, transfer.sim-to-real, task.grasping, agent.replanning, metric.success-rate,
      protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2607.00272/images/figure-1.webp
    alt:
      en: Execution engine, coding agent and reusable skill library
      ko: 실행기·coding agent·재사용 skill 라이브러리
    caption:
      en: Follow the failed execution trace back to the coding agent, then down to the shared store of validated repair rules.
      ko: 실패 실행의 기록이 coding agent로 돌아가고, 검증된 수정 규칙이 아래 공용 저장소로 들어가는 경로를 따라가면 된다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2607.00272v2#page=2
---

## At a Glance

- **Problem.** A failed video rarely identifies which perception estimate, approach pose or motion primitive failed.
- **Contribution.** The execution engine records each primitive and the agent turns successful repairs into reusable skills.
- **Novelty.** A fresh agent verifies the repair before it enters the library. The library can then condition a new program.
- **Evidence.** For unseen long tasks, libraries from 0, 25, 50 and 90 short tasks yielded 4.7%, 13.7%, 21.5% and 30.5% success.
- **Limitation.** Two long tasks still scored zero on both variants with the largest library.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Primitive calls leave before/after images, overlays, candidate grasps, arguments and planner outcomes. An actor edits the program using this trace. For example, an approach point inside an obstacle margin can be replaced by a search over several directions. The coordinator saves a verified repair as a condition and remedy. Hard tasks can branch into candidate programs selected on debug seeds. New long tasks receive retrieved skills and one new program, frozen for the evaluation seeds. Model weights stay fixed. [Method and design](https://arxiv.org/pdf/2607.00272v2#page=6)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · unseen LIBERO-PRO Long | Ten tasks × 50 seeds for each of two variants. With the 90-task library, position variants scored 22.6% and instruction variants 38.3%. | [Tables 8–9](https://arxiv.org/pdf/2607.00272v2#page=26) |
| Hardware · YAM, physical debugging allowed | Without versus with simulated skills, can lifting rose from 13/20 to 19/20 and drawer opening from 0/20 to 11/20. Bowl placement was 20/20 in both. | [Table 1](https://arxiv.org/pdf/2607.00272v2#page=11) |

## Further Analysis

A diagnosis can transfer when the executable implementation needs to change. The physical result includes debugging on YAM, while the unseen-task table forbids it. Those two budgets distinguish reusable know-how from performance available immediately at deployment. [p. 5](https://arxiv.org/pdf/2607.00272v2#page=5) · [p. 11](https://arxiv.org/pdf/2607.00272v2#page=11) · [p. 26](https://arxiv.org/pdf/2607.00272v2#page=26)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 실패 영상만 보면 지각 추정, 접근 pose, motion primitive 중 무엇이 틀렸는지 찾기 어렵다.
- **기여.** 실행기가 primitive별 기록을 남기고 agent가 성공한 수정법을 재사용 가능한 skill로 정리한다.
- **핵심 설계.** 별도의 agent가 수정법을 재현한 뒤 라이브러리에 넣는다. 새로운 프로그램을 쓸 때 이 기록을 이용한다.
- **검증.** 미지 장기 task에서 선행 단기 task 0·25·50·90개의 라이브러리로 4.7·13.7·21.5·30.5%에 성공했다.
- **한계.** 가장 큰 라이브러리에서도 장기 task 두 개는 두 변형 모두 성공률이 0%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

primitive마다 전후 영상, overlay, 파지 후보, 인수, planner 결과가 남는다. actor는 이 기록으로 프로그램을 수정한다. 예를 들어 접근점이 장애물 여유 거리 안에 있다면 여러 방향에서 접근점을 찾도록 고친다. coordinator는 재현된 수정법의 조건과 해결책을 저장한다. 어려운 task는 여러 후보를 만들고 debug seed에서 고른다. 새로운 장기 task에서는 검색한 skill로 프로그램 하나를 만든 뒤 평가 seed 동안 고정한다. 모델 가중치는 고정한다. [원문 설계](https://arxiv.org/pdf/2607.00272v2#page=6)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 미지 LIBERO-PRO Long | 변형 두 종류 각각 10개 task × 50개 seed다. 90개 라이브러리에서 위치 변형은 22.6%, 지시 변형은 38.3%였다. | [Tables 8–9](https://arxiv.org/pdf/2607.00272v2#page=26) |
| 실물 · YAM, 실물 디버깅 허용 | 시뮬레이션 skill을 주면 캔 들기는 13/20에서 19/20, 서랍 열기는 0/20에서 11/20회가 됐다. 그릇 놓기는 양쪽 모두 20/20회였다. | [Table 1](https://arxiv.org/pdf/2607.00272v2#page=11) |

## 추가 분석

실행 코드를 다시 써야 하더라도 진단 방법은 옮겨갈 수 있다. 실물 YAM 결과는 현장 디버깅을 포함하고, 미지 장기 task 표는 이를 금지했다. 두 예산을 함께 봐야 지식의 전이와 즉시 배포 가능한 성능을 나눌 수 있다. [p. 5](https://arxiv.org/pdf/2607.00272v2#page=5) · [p. 11](https://arxiv.org/pdf/2607.00272v2#page=11) · [p. 26](https://arxiv.org/pdf/2607.00272v2#page=26)
