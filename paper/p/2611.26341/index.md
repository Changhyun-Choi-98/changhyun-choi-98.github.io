---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Reasoning on Call: Efficient Agentic Robot Control for Long-Horizon Robot Manipulation'
paper_id: arxiv:2611.26341
permalink: /paper/p/2611.26341/
comment_id: paper-2611.26341
date: 2026-12-07
published_on: 2026-11-19
language: en
comments: true
authors:
  - Zilang Cen
  - Chao Tang
  - Fangcheng Liu
  - Weishi Mi
  - Wei Hao
  - JiaYu Xu
  - Dehao Huang
  - Yehui Tang
  - Xiaohui Cui
  - Tingguang Li
  - Xiaoyuan Zhang
affiliations:
  - Wuhan University
  - Zhongguancun Academy
  - Samsung Robotics eXperience
  - Samsung R&D Institute China–Beijing
  - Southern University of Science and Technology
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.26341v1
aliases: [Reasoning on Call, RoC]
resource_links: []
summary: Reasoning on Call trains a monitor to tell when a robot can continue and when it needs another decision. On three physical tasks a policy
  with history and monitoring succeeded in 17/30 trials, rising to 22/30 with agent intervention.
summary_ko: Reasoning on Call은 로봇이 하던 동작을 계속할지 상위 판단을 요청할지 감시하는 모델을 학습한다. 실물 세 task에서 이력과 감시기를 갖춘 policy는 17/30회, agent 개입까지 허용하면 22/30회 성공했다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, system.hierarchical-policy, agent.failure-recovery,
  agent.replanning, role.verifier, scenario.long-horizon]
featured_tags: [execution.event-triggered-control, agent.failure-recovery, metric.real-robot-success-rate, scenario.long-horizon]
conditions:
  - label: RMBench · policy, monitor and selective reviews
    source: Tables 2–3, Eq. 3
    tags: [methodrole.proposed-method, evalenv.simulation, execution.event-triggered-control, execution.action-chunking, agent.episodic-memory,
      objective.next-token-prediction, learning.supervised-learning, protocol.closed-loop-rollout, metric.success-rate]
  - label: SO-ARM101 · intervention and monitoring
    source: Fig. 6
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, modality.rgb, modality.proprioception, cameraview.wrist-camera,
      cameraview.external-camera, execution.event-triggered-control, protocol.closed-loop-rollout, metric.success-rate]
  - label: SO-ARM101 · policy-only baseline
    source: Fig. 6
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, execution.action-chunking, metric.success-rate]
figures:
  - image: /paper/p/2611.26341/images/figure-2.webp
    alt:
      en: RoC control loop and review timeline
      ko: RoC 제어 루프와 검토 시점
    caption:
      en: Read the lower timeline for the few turns sent for review while action prediction continues between them.
      ko: 아래 시간축에서 연속된 policy 실행 사이 어느 시점에 상위 검토를 요청했는지 읽을 수 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.26341v1#page=3
---

## At a Glance

- **Problem.** A long task may fail when a controller advances after a missed grasp or loses a fact seen earlier.
- **Contribution.** RoC gives a fast action policy a task-state monitor and lets it request a reasoning agent.
- **Novelty.** Progress anomalies, subtask transition requests and critical contact events can interrupt the normal action prefix.
- **Evidence.** On SO-ARM101, the policy alone achieved 9/30 successes, history plus monitoring 17/30, and full RoC 22/30.
- **Limitation.** Each hardware task had ten trials. The result gives little precision about rare recovery failures.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

At a control step, the policy proposes an action chunk from RGB, proprioception and the active subtask. A monitor reads sparse earlier views, denser recent views and a sequence of verified interaction records. Training combines next-subtask token loss, cross-entropy on progress and a binary loss on transition requests. Normally a prefix executes. At a trigger, the agent can authorize the prefix, repair the motion or revise the plan. After execution a verified outcome updates memory. [Method and design](https://arxiv.org/pdf/2611.26341v1#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RMBench, policy comparison | Across nine tasks the history-and-monitor condition reached 63.7% and full RoC 98.1%. | [Tables 2–3](https://arxiv.org/pdf/2611.26341v1#page=7) |
| Hardware · SO-ARM101, fixed and wrist RGB | Drawer Sorting, Cover and Reveal, and Tabletop Cleanup had 7/10, 8/10 and 7/10 successes. Intervention added five completions over monitoring alone. | [Fig. 6](https://arxiv.org/pdf/2611.26341v1#page=8) |

## Further Analysis

An event-triggered agent is only as timely as the evidence used to trigger it. The physical comparison supports selective intervention on these tasks. Reporting missed events and the time left to recover would help explain which failures still pass the monitor. [p. 4](https://arxiv.org/pdf/2611.26341v1#page=4) · [p. 7](https://arxiv.org/pdf/2611.26341v1#page=7)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 파지에 실패하고도 다음 단계로 넘어가거나 이전에 본 단서를 잊으면 장기 task 전체가 실패할 수 있다.
- **기여.** RoC는 빠른 action policy에 task-state monitor를 붙이고 필요할 때 reasoning agent를 호출한다.
- **핵심 설계.** 진행 이상, subtask 전환 요청, 중요한 접촉 사건이 생기면 예정된 action prefix를 검토한다.
- **검증.** SO-ARM101에서 policy 단독은 9/30회, 이력과 감시기를 더하면 17/30회, 전체 RoC는 22/30회 성공했다.
- **한계.** 실물 task당 10회이므로 드문 복구 실패의 빈도는 정밀하게 추정하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

매 제어 단계에서 policy는 RGB, proprioception, 현재 subtask로 action chunk를 제안한다. 감시기는 드물게 뽑은 과거 영상과 촘촘한 최근 영상, 검증된 상호작용 이력을 읽는다. 학습에는 다음 subtask의 token loss, 진행도 cross-entropy, 전환 요청의 이진 loss를 쓴다. 보통은 chunk의 앞부분을 실행한다. 사건 감지 시 agent가 동작을 승인·수정하거나 계획을 바꾸고, 확인된 실행 결과가 기억에 추가된다. [원문 설계](https://arxiv.org/pdf/2611.26341v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RMBench policy 비교 | 9개 task에서 이력·감시 조건은 63.7%, 전체 RoC는 98.1%였다. | [Tables 2–3](https://arxiv.org/pdf/2611.26341v1#page=7) |
| 실물 · SO-ARM101, 고정·손목 RGB | 서랍 정리, 가렸다 다시 찾기, 탁상 정리에서 각각 7/10, 8/10, 7/10회 성공했다. 개입을 추가해 감시 조건보다 다섯 번 더 완주했다. | [Fig. 6](https://arxiv.org/pdf/2611.26341v1#page=8) |

## 추가 분석

사건 기반 agent의 반응 시점은 감시기가 읽는 증거에 좌우된다. 실물 비교는 이 세 task에서 선택적 개입이 완주에 기여했음을 보여준다. 놓친 사건과 그때 남아 있던 복구 시간을 기록하면 감시기를 통과하는 실패를 설명할 수 있다. [p. 4](https://arxiv.org/pdf/2611.26341v1#page=4) · [p. 7](https://arxiv.org/pdf/2611.26341v1#page=7)
