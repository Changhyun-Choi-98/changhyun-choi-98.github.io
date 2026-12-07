---
layout: paper-brief
nav_exclude: true
section: paper
title: 'CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation'
paper_id: arxiv:2611.40563
permalink: /paper/p/2611.40563/
comment_id: paper-2611.40563
date: 2026-12-07
published_on: 2026-11-30
language: en
comments: true
authors:
  - Pianran Huang
  - Ziyi Liu
  - Zhaoxin Luo
  - Qichen Tan
  - Jiajie Xu
  - He Huang
  - Min Zhang
  - Zhijun Li
affiliations:
  - Harbin Institute of Technology
  - Soochow University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.40563v1
aliases: [CaAP]
resource_links:
  - label: Project
    url: https://hollow2003.github.io/CaAP-ProjectPage
summary: CaAP lets a running program yield control with its scene and state intact, then saves useful repairs across trials. On LIBERO-PRO its
  cold-start ever-success was 53.9%, rising to 73.1% after adaptation and program selection.
summary_ko: CaAP는 실행 중인 프로그램이 장면과 상태를 보존하며 제어권을 넘기고, 다음 시행에 쓸 수정법을 저장한다. LIBERO-PRO에서 cold-start ever-success는 53.9%, 적응과 프로그램 선택 뒤에는 73.1%였다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, system.code-as-policy, agent.code-generation,
  agent.failure-recovery, agent.episodic-memory]
featured_tags: [agent.failure-recovery, trainstage.test-time-adaptation, bench.libero-pro, metric.simulation-success-rate]
conditions:
  - label: LIBERO-PRO · cold-start monitoring and handoff
    source: Table 1, §§3 and 5
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero-pro, exposure.zero-shot,
      execution.event-triggered-control, agent.replanning, metric.success-rate, protocol.closed-loop-rollout]
  - label: LIBERO-PRO · 15 adaptation trials and selection
    source: Fig. 5
    tags: [evalenv.simulation, bench.libero-pro, trainstage.test-time-adaptation, agent.skill-library, metric.success-rate]
  - label: CaP-Agent0 · cold-start comparison
    source: Table 1 and §5.2
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: Hardware · ingredient pouring
    source: Fig. 7
    tags: [evalenv.real-robot, embodiment.mobile-manipulator, eef.parallel-gripper, task.pouring, protocol.qualitative-demo]
figures:
  - image: /paper/p/2611.40563/images/figure-2.webp
    alt:
      en: Adaptive observation window, handoff and cross-trial memory
      ko: 관측 구간·제어권 인계·시행 간 기억
    caption:
      en: Follow the upper path for a within-trial handoff and the lower path for lessons passed to a later trial.
      ko: 위 경로에서는 한 시행 안의 제어권 인계를, 아래 경로에서는 다음 시행에 전달하는 교훈을 볼 수 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.40563v1#page=3
---

## At a Glance

- **Problem.** If a failed program runs to completion, it may leave the object in a pose from which recovery is harder.
- **Contribution.** The program chooses when to capture observations, then suspends execution when an assumption fails.
- **Novelty.** Heritable Handoff preserves execution context. LoreCraft turns trial records into lessons and callable tools.
- **Evidence.** Before task-specific adaptation, LIBERO-PRO ever-success was 53.9% and final-state success was 49.6%.
- **Limitation.** The 73.1% figure includes 15 adaptation trials per task and a separate validation choice.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A coding model marks a motion interval for inspection, for example when an object might tip during placement. The runtime samples endpoint, uniform or key frames from that interval. If the monitored condition fails, the program hands over control with an explicit reason and the current context. The model can continue from the physical state it inherited. After a trial, records yield declarative lessons or reusable executable helpers. The changing objects are programs and memory, with no task-specific weight update. [Method and design](https://arxiv.org/pdf/2611.40563v1#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · LIBERO-PRO, 50 evaluation seeds per task | The published CaP-Agent0 baseline averaged 18.0%. CaAP reached 49.6% final-state success and 53.9% ever-success. | [Table 1](https://arxiv.org/pdf/2611.40563v1#page=6) |
| Simulation · adaptation and selection | After 15 online trials and about 19 validation rollouts per task, the selected programs reached 73.1% ever-success on disjoint seeds. | [Fig. 5](https://arxiv.org/pdf/2611.40563v1#page=7) |
| Hardware · pouring with a parallel gripper | One arm of a mobile bimanual robot handled different placements in the authors’ pouring demonstration. | [Fig. 7](https://arxiv.org/pdf/2611.40563v1#page=9) |

## Further Analysis

“Reached the goal once” and “left the scene solved” answer different questions. Retaining the current scene makes an object that has tipped a recoverable event only when the agent can see it and has an appropriate recovery primitive. The two success definitions help reveal that gap. [p. 5](https://arxiv.org/pdf/2611.40563v1#page=5) · [p. 7](https://arxiv.org/pdf/2611.40563v1#page=7) · [p. 9](https://arxiv.org/pdf/2611.40563v1#page=9)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 잘못된 프로그램이 끝까지 실행되면 물체가 복구하기 어려운 자세에 놓일 수 있다.
- **기여.** 코드가 관측을 남길 시점을 지정하고, 전제 조건이 깨지면 실행을 중단해 다음 판단으로 넘긴다.
- **핵심 설계.** Heritable Handoff가 실행 맥락을 보존한다. LoreCraft는 시행 이력에서 교훈과 호출 가능한 도구를 만든다.
- **검증.** task별 적응 전 LIBERO-PRO의 ever-success는 53.9%, 최종 상태 성공률은 49.6%였다.
- **한계.** 73.1%에는 task당 적응 15회와 별도의 validation 기반 프로그램 선택이 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

coding model은 물체가 놓이는 중 넘어질 수 있는 구간처럼 관찰할 동작 범위를 지정한다. runtime은 그 구간의 양끝, 균일 간격, 또는 핵심 프레임을 모은다. 전제가 깨지면 현재 맥락과 이유를 붙여 제어권을 넘긴다. 다음 턴은 물체가 놓인 현재 상태에서 이어갈 수 있다. 시행 후 기록은 교훈이나 재사용 함수로 정리한다. task별 가중치 갱신 없이 프로그램과 기억이 바뀐다. [원문 설계](https://arxiv.org/pdf/2611.40563v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · LIBERO-PRO, task당 평가 seed 50개 | 공개된 CaP-Agent0 비교값은 18.0%였다. CaAP의 최종 상태 성공률은 49.6%, 도중 한 번이라도 성공한 비율은 53.9%였다. | [Table 1](https://arxiv.org/pdf/2611.40563v1#page=6) |
| 시뮬레이션 · 적응과 선택 | task당 온라인 적응 15회와 평균 약 19회의 validation rollout 뒤 고른 코드는 별도 평가 seed에서 73.1% ever-success를 기록했다. | [Fig. 5](https://arxiv.org/pdf/2611.40563v1#page=7) |
| 실물 · 평행 gripper로 따르기 | 저자들은 이동형 양팔 로봇의 한 팔로 배치를 바꿔 가며 재료를 따르는 과제를 시연했다. | [Fig. 7](https://arxiv.org/pdf/2611.40563v1#page=9) |

## 추가 분석

도중에 한 번 목표에 도달한 것과 장면을 성공 상태로 남겨 둔 것은 서로 다른 결과다. 물체가 넘어져도 현재 장면에서 이어갈 수 있지만 agent가 변화를 보고 복구 동작을 수행할 수 있어야 한다. 두 성공 기준을 함께 쓰면 이 차이를 볼 수 있다. [p. 5](https://arxiv.org/pdf/2611.40563v1#page=5) · [p. 7](https://arxiv.org/pdf/2611.40563v1#page=7) · [p. 9](https://arxiv.org/pdf/2611.40563v1#page=9)
