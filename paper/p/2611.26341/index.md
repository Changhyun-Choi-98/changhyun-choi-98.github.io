---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Reasoning on Call: Efficient Agentic Robot Control for Long-Horizon Robot Manipulation'
description: "Reasoning on Call monitors robot progress and asks an agent for help at critical moments. Intervention raised success from 17 to 22 of 30 real trials across three tasks."
paper_id: arxiv:2611.26341
permalink: /paper/p/2611.26341/
comment_id: paper-2611.26341
date: 2026-12-07
last_modified_at: 2026-12-18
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
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, contribution.method, system.hierarchical-policy, agent.failure-recovery,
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

### Three predictions before the next action

Imagine a robot sorting objects into a drawer. Knowing it just opened the drawer matters when the handle is no longer visible. RoC keeps a chronological record of *verified* interactions, including the instruction, executed actions, outcome and timestamps of supporting frames. It samples old frames sparsely and the current subtask more densely. A Robometer-initialized monitor sees this history and the active goal. One head predicts a distribution over ten progress levels, whose mean estimates progress. A second head predicts whether to request a transition. Only when that request crosses a threshold does the language branch generate the proposed next subtask or termination. A proposed transition still needs verification. [Monitor and Eq. 3](https://arxiv.org/pdf/2611.26341v1#page=4) · [Memory example, Fig. 3](https://arxiv.org/pdf/2611.26341v1#page=5)

Training pairs progress labels with categorical cross-entropy, transition labels with binary cross-entropy, and successor text with an autoregressive loss. Sampling twice as densely around annotated boundaries gives the monitor more examples of when the active instruction should change. The separate FastWAM-based action policy sees the initial, recent and current frame plus robot state and the active subtask. In the reported setup it uses 50 denoising steps to propose 32 actions. [Learning signals](https://arxiv.org/pdf/2611.26341v1#page=4) · [Implementation](https://arxiv.org/pdf/2611.26341v1#page=5)

### When the intended grasp and the current scene disagree

Before dispatching the prefix, RoC checks for a requested transition, declining/oscillating/stalled progress, or an impending grasp closure or placement release. In routine motion the prefix runs and the scene is observed again. Before closing on the wrong object, the agent can withhold the affected actions, shorten the prefix, adjust a pose or gripper command, or take over the subtask. It also decides whether the proposed successor makes sense. Once observations confirm the completed interaction and the next goal is approved, the record is committed. If the successor is rejected the system replans without repeating the completed action. On resuming the policy it discards stale commands and predicts a new chunk from the fresh state. This is how a planner correction reaches the motor loop. [Events and control handoff](https://arxiv.org/pdf/2611.26341v1#page=4) · [Real drawer task](https://arxiv.org/pdf/2611.26341v1#page=8)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RMBench, policy comparison | Across nine tasks the history-and-monitor condition reached 63.7% and full RoC 98.1%. | [Tables 2–3](https://arxiv.org/pdf/2611.26341v1#page=7) |
| Hardware · SO-ARM101, fixed and wrist RGB | Drawer Sorting, Cover and Reveal, and Tabletop Cleanup had 7/10, 8/10 and 7/10 successes. Intervention added five completions over monitoring alone. | [Fig. 6](https://arxiv.org/pdf/2611.26341v1#page=8) |

## Further Analysis

An event-triggered agent is only as timely as the evidence used to trigger it. The physical comparison supports selective intervention on these tasks. Reporting missed events and the time left to recover would help explain which failures still pass the monitor. [p. 4](https://arxiv.org/pdf/2611.26341v1#page=4) · [p. 7](https://arxiv.org/pdf/2611.26341v1#page=7)

### Related Papers

- [When robot agents should write control code or delegate to a policy](/paper/p/2611.34778/)
- [How often Astra needs to check a delegated VLA on RoboMME](/paper/p/2612.26742/)
- [How PLAMI reduces the cost of long-horizon planning](/paper/p/2612.19034/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 파지에 실패하고도 다음 단계로 넘어가거나 이전에 본 단서를 잊으면 장기 task 전체가 실패할 수 있다.
- **기여.** RoC는 빠른 action policy에 task-state monitor를 붙이고 필요할 때 reasoning agent를 호출한다.
- **핵심 설계.** 진행 이상, subtask 전환 요청, 중요한 접촉 사건이 생기면 예정된 action prefix를 검토한다.
- **검증.** SO-ARM101에서 policy 단독은 9/30회, 이력과 감시기를 더하면 17/30회, 전체 RoC는 22/30회 성공했다.
- **한계.** 실물 task당 10회이므로 드문 복구 실패의 빈도는 정밀하게 추정하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 다음 동작 전에 세 가지를 따로 예측한다

로봇이 서랍에 물체를 분류한다고 하자. 지금 손잡이가 가려져도 이미 서랍을 열었는지 알아야 한다. RoC는 **검증된** 상호작용들을 시간순으로 남긴다. 각 항목에는 지시, 실행한 동작, 결과, 이를 뒷받침하는 영상의 시점이 있다. 이전 구간의 영상은 성기게, 현재 subtask 영상은 조밀하게 골라 Robometer에서 초기화한 monitor에 넣는다. 첫 head는 열 단계 progress의 확률 분포를 예측하고 기댓값을 진행도로 쓴다. 둘째 head는 subtask 전환을 요청할지를 예측한다. 그 값이 문턱을 넘을 때만 언어 branch가 다음 subtask 또는 종료를 제안한다. 제안이 나왔다는 사실만으로 단계를 넘기지는 않는다. [Monitor와 식 3](https://arxiv.org/pdf/2611.26341v1#page=4) · [메모리 사례, Fig. 3](https://arxiv.org/pdf/2611.26341v1#page=5)

Monitor 학습에는 진행 단계의 categorical cross-entropy, 전환 여부의 binary cross-entropy, 후속 지시문을 생성하는 autoregressive loss를 함께 쓴다. 주석이 달린 subtask 경계 주변은 두 배 조밀하게 뽑아 드문 전환 사례를 더 학습한다. 별도의 FastWAM 기반 action policy는 첫·최근·현재 영상, 로봇 상태, 현재 subtask를 받아 논문의 설정에서 denoising 50회로 32개 action을 예측한다. [학습 신호](https://arxiv.org/pdf/2611.26341v1#page=4) · [실행 설정](https://arxiv.org/pdf/2611.26341v1#page=5)

### 잡으려는 물체와 눈앞의 상황이 다르면

Chunk 앞부분을 실행하기 전에 전환 요청, 진행도의 하락·진동·정체, 곧 있을 gripper 닫힘 또는 배치 후 열림을 검사한다. 평소에는 앞부분을 실행하고 새 영상을 받는다. 다른 물체를 쥐려 한다면 해당 동작을 보류하고, agent가 실행 길이를 줄이거나 pose·gripper 값을 보정하거나 그 subtask를 직접 맡을 수 있다. 후속 지시의 타당성도 따로 검토한다. 관측으로 현재 단계 완료가 확인되고 다음 목표가 승인돼야 기록을 확정한다. 후속 목표가 틀렸다면 완료한 동작을 반복하지 않고 다시 계획한다. Policy에 제어권을 돌려줄 때는 남은 옛 명령을 버리고 새 관측에서 chunk를 다시 만든다. [사건 감지와 제어권 전환](https://arxiv.org/pdf/2611.26341v1#page=4) · [실물 서랍 과제](https://arxiv.org/pdf/2611.26341v1#page=8)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RMBench policy 비교 | 9개 task에서 이력·감시 조건은 63.7%, 전체 RoC는 98.1%였다. | [Tables 2–3](https://arxiv.org/pdf/2611.26341v1#page=7) |
| 실물 · SO-ARM101, 고정·손목 RGB | 서랍 정리, 가렸다 다시 찾기, 탁상 정리에서 각각 7/10, 8/10, 7/10회 성공했다. 개입을 추가해 감시 조건보다 다섯 번 더 완주했다. | [Fig. 6](https://arxiv.org/pdf/2611.26341v1#page=8) |

## 추가 분석

사건 기반 agent의 반응 시점은 감시기가 읽는 증거에 좌우된다. 실물 비교는 이 세 task에서 선택적 개입이 완주에 기여했음을 보여준다. 놓친 사건과 그때 남아 있던 복구 시간을 기록하면 감시기를 통과하는 실패를 설명할 수 있다. [p. 4](https://arxiv.org/pdf/2611.26341v1#page=4) · [p. 7](https://arxiv.org/pdf/2611.26341v1#page=7)

### 관련 논문

- [로봇 에이전트가 직접 제어 코드를 쓸 때와 정책에 맡길 때의 차이](/paper/p/2611.34778/)
- [RoboMME에서 Astra가 VLA에 맡긴 과제를 확인하는 주기의 영향](/paper/p/2612.26742/)
- [PLAMI가 긴 조작 과제에서 계획 비용을 줄이는 방법](/paper/p/2612.19034/)
