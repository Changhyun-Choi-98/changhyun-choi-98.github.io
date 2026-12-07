---
layout: paper-brief
nav_exclude: true
section: paper
title: 'OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies'
paper_id: arxiv:2610.02459
permalink: /paper/p/2610.02459/
comment_id: paper-2610.02459
date: 2026-12-07
published_on: 2026-10-01
language: en
comments: true
authors:
  - Zhaoyang Chu
  - Earl T. Barr
  - Claire Le Goues
  - Peter O'Hearn
  - Mark Harman
  - Federica Sarro
  - He Ye
affiliations:
  - University College London
  - Carnegie Mellon University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2610.02459v1
aliases: [OpenRUA]
resource_links:
  - label: Code
    url: https://github.com/terminalworld/OpenRUA
summary: OpenRUA gives a coding agent a documented ROS 2 interface and a workspace for each episode. The same setup scored 99.0% on CaP-Bench
  and 39.4% on RoboCasa365 under a simulator that pauses during deliberation.
summary_ko: OpenRUA는 coding agent에 ROS 2 인터페이스와 에피소드별 작업 공간을 준다. 판단 중 물리가 멈추는 조건에서 같은 방식의 성공률은 CaP-Bench 99.0%, RoboCasa365 39.4%였다.
paper_format: system
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.system, system.rua, system.code-as-policy, agent.tool-use,
  agent.code-generation, goal.generalization]
featured_tags: [system.rua, system.code-as-policy, exposure.zero-shot, metric.simulation-success-rate]
conditions:
  - label: CaP-Bench · ROS 2 controlled Panda arms
    source: Tables 1–3, Appendix C
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, armmodel.franka-panda, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout,
      modality.rgb-d, modality.proprioception, action.joint-position, action.gripper-command, trainstage.training-free]
  - label: LIBERO-PRO · instruction and layout shifts
    source: Table 1, Appendix C
    tags: [evalenv.simulation, bench.libero-pro, unseen.unseen-layout, unseen.unseen-instruction, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout]
  - label: RoboCasa365 · novel kitchen compositions
    source: Table 4, Appendix C
    tags: [evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, unseen.unseen-combination, metric.success-rate, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2610.02459/images/figure-1.webp
    alt:
      en: Workspace between a coding agent and ROS 2
      ko: coding agent와 ROS 2 사이의 작업 공간
    caption:
      en: Read the middle column as persistent evidence. The agent can reopen files and images after each action.
      ko: 가운데 열은 다음 턴에도 남는 근거다. 동작 후 앞서 저장한 파일과 영상을 다시 확인할 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2610.02459v1#page=2
---

## At a Glance

- **Problem.** It is hard to tell whether a robot agent needs a task-specific library of hand-written skills.
- **Contribution.** An off-the-shelf agent constructs its own measurement and control programs inside each episode.
- **Novelty.** The workspace keeps observations, code and measurements available for inspection on later turns.
- **Evidence.** Opus 5 reached 99.0% in 700 CaP-Bench trials, 87.0% in 800 LIBERO-PRO trials and 39.4% in 500 RoboCasa365 trials.
- **Limitation.** Physics pauses during reasoning. Scoring credits a goal reached at any time in the episode.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

Each reset gives the agent an instruction, sensor and actuator documentation, and a fresh workspace. The agent can combine RGB-D, transforms, joint states and gripper readings into a motion program. For example, a drawer routine can compare the observed finger gap and achieved displacement with the command before continuing to pull. The next decision can inspect what the previous program saved. The policy has no task-specific weight updates or memory carried over from earlier episodes. [Method and design](https://arxiv.org/pdf/2610.02459v1#page=4)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · CaP-Bench / LIBERO-PRO | 99.0% / 87.0%. Across these 1,500 episodes, 50.13% contained code that changed motion or stopping based on sensor readings. | [Tables 1–3](https://arxiv.org/pdf/2610.02459v1#page=8) |
| Simulation · RoboCasa365 | 39.4% overall on 50 kitchen tasks. Composite templates present versus absent in the benchmark demonstrations scored 26.3% versus 28.1%, 160 trials each. | [Table 4](https://arxiv.org/pdf/2610.02459v1#page=10) |

## Further Analysis

A fresh workspace tests whether a model can build a solution on first exposure while allowing many turns of trial and repair. Up to 500 turns and 240 active minutes were available. A moving target would put a different price on those turns. [p. 9](https://arxiv.org/pdf/2610.02459v1#page=9) · [p. 21](https://arxiv.org/pdf/2610.02459v1#page=21)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇 에이전트가 특정 task에 맞춰 사람이 써 둔 skill을 얼마나 필요로 하는지 분리하기 어렵다.
- **기여.** 범용 에이전트가 에피소드 안에서 직접 측정·제어 프로그램을 만든다.
- **핵심 설계.** 다음 턴에 이전 영상과 코드, 측정값을 다시 열어 볼 수 있게 했다.
- **검증.** Opus 5는 CaP-Bench 700회에서 99.0%, LIBERO-PRO 800회에서 87.0%, RoboCasa365 500회에서 39.4%에 성공했다.
- **한계.** 추론 중에는 물리가 멈춘다. 에피소드 도중 한 번이라도 목표 상태에 도달하면 성공으로 센다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

reset마다 지시문, 센서·구동기 문서와 새 작업 공간을 준다. 에이전트는 RGB-D, 좌표 변환, 관절 상태와 gripper 측정값을 조합해 동작 프로그램을 만든다. 서랍을 당기는 코드는 실제 손가락 간격과 이동량을 명령값과 대조한 뒤 계속 당길지 정할 수 있다. 다음 판단에서 이전 프로그램이 저장한 값을 다시 읽는다. task별 가중치 학습과 에피소드 간 기억은 쓰지 않는다. [원문 설계](https://arxiv.org/pdf/2610.02459v1#page=4)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · CaP-Bench / LIBERO-PRO | 성공률은 각각 99.0%와 87.0%였다. 1,500회 중 50.13%에 센서로 동작이나 정지 여부를 바꾸는 실행 코드가 있었다. | [Tables 1–3](https://arxiv.org/pdf/2610.02459v1#page=8) |
| 시뮬레이션 · RoboCasa365 | 주방 task 50개의 전체 성공률은 39.4%였다. benchmark 시연에 있던 복합 task 템플릿은 26.3%, 없던 템플릿은 28.1%로 각각 160회다. | [Table 4](https://arxiv.org/pdf/2610.02459v1#page=10) |

## 추가 분석

처음 보는 task에서 해법을 구성하는 능력을 시험하되, 그 한 에피소드 안에는 수정 기회가 많다. 최대 500턴과 활성 시간 240분을 허용했다. 움직이는 물체라면 같은 판단 시간에도 물체 상태가 달라질 수 있다. [p. 9](https://arxiv.org/pdf/2610.02459v1#page=9) · [p. 21](https://arxiv.org/pdf/2610.02459v1#page=21)
