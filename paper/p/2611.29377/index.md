---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Contact Harness: Enabling VLM Agents to Perform Contact-Rich Manipulation'
paper_id: arxiv:2611.29377
permalink: /paper/p/2611.29377/
comment_id: paper-2611.29377
date: 2026-12-07
published_on: 2026-11-22
language: en
comments: true
authors:
  - Shilin Shan
  - Yuxuan Hu
  - Chuhao Zhou
  - Yimeng Dong
  - Bohan Hou
  - Jiaqi Bai
  - Boyu Ma
  - Jiahua Dong
  - Jianfei Yang
affiliations:
  - MARS Lab, Nanyang Technological University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.29377v1
aliases: [Contact Harness]
resource_links:
  - label: Project
    url: https://ntumars.github.io/ContactHarness
summary: Contact Harness pairs a frozen VLM with contact interpretation skills and compliant execution. It fully inserted 136 of 150 pre-grasped
  connectors on real hardware, with successful attempts averaging 378 seconds.
summary_ko: Contact Harness는 고정 VLM의 접촉 상태 판단과 compliant 제어를 결합한다. 미리 쥔 커넥터를 실물에서 150회 중 136회 완전히 삽입했고 성공 시행도 평균 378초가 걸렸다.
paper_format: system
paper_tags: [domain.robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.system, system.rua,
  agent.tool-use, agent.failure-recovery, goal.contact-safety]
featured_tags: [signal.wrist-6d-wrench, task.insertion, metric.real-robot-success-rate, system.rua]
conditions:
  - label: Physical Rokae · 15 pre-grasped connectors
    source: §4.1, Table 1 and Appendix B
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.insertion,
      object.tight-tolerance, metric.success-rate, metric.cycle-time, protocol.closed-loop-rollout]
    sensors:
      - [site.wrist, signal.6d-wrench, modality.force-torque, use.controller-feedback, use.planner-input]
      - [site.fingertip, modality.touch, use.planner-input, signal.3d-torque]
  - label: Physical Franka · separate contact tasks
    source: §4, Table S2
    tags: [evalenv.real-robot, armcount.single-arm, task.wiping, protocol.closed-loop-rollout]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.estimated, use.controller-feedback]
  - label: Simulated contact tasks · agent wrench masked
    source: Table 5 and its force-mask note
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, ablation.without-force-torque, metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [modality.force-torque, origin.simulated, use.controller-feedback]
  - label: Simulated contact tasks · full system
    source: Table 5
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, ablation.with-force-torque, metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [modality.force-torque, origin.simulated, use.planner-input, use.controller-feedback]
figures:
  - image: /paper/p/2611.29377/images/figure-2.webp
    alt:
      en: Contact evidence and the two levels of control
      ko: 접촉 증거와 두 수준의 제어
    caption:
      en: Follow the observation request above the compliant executor. Hiding a reading from the upper loop leaves the lower feedback path active.
      ko: 위쪽 관측 요청과 아래쪽 compliant 실행기를 따라가면 상위 관측을 가려도 남아 있는 하위 피드백 경로가 보인다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.29377v1#page=3
---

## At a Glance

- **Problem.** Camera images alone can make a partially inserted connector look seated. A force reading also needs context to be interpreted.
- **Contribution.** Textual skills guide a VLM through contact diagnosis while a separate controller regulates the motion.
- **Novelty.** At a decision boundary the agent can ask for visual, force, tactile or proprioceptive evidence and choose a short contact action.
- **Evidence.** Fifteen connector types × ten trials yielded 90.7% full insertion. Successful trials averaged 23.1 decisions.
- **Limitation.** The insertion test begins with the connector already grasped. Model inference and acquiring observations took 90.4% of the reported time.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

The Rokae setup pairs an AG-95 gripper with two DM-Tac W2 fingertip sensors and a six-axis wrist wrench. The primary tactile reading is three-axis torque from each pad, expressed in the fingertip frame. The frozen agent looks at contact evidence in the current phase. If lateral loading increases while insertion depth stalls, it can choose a new alignment or a short search. A local compliant controller limits contact force between decisions. The Franka setup uses an external-force estimate and has a different sensing configuration. The policies require textual skill design and no task-specific gradient training. [Method and design](https://arxiv.org/pdf/2611.29377v1#page=4)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · Rokae, connector insertion | With one prompt skill, 136/150 full insertions. The 378 s mean and the 23.1-decision mean describe successful trials. | [Table 1](https://arxiv.org/pdf/2611.29377v1#page=6) |
| Simulation · four contact tasks, ten trials per task | Full system 95.0%, wrench hidden from the agent 82.5%, textual skills removed 42.5%. The low-level controller still had force feedback when the agent’s observation was masked. | [Table 5](https://arxiv.org/pdf/2611.29377v1#page=9) |

## Further Analysis

This study makes two places to use force experimentally distinguishable. A controller can regulate the current contact while a slower agent uses force to decide whether another approach is needed. Reporting both decision time and physical success is essential if a connector must be inserted by a deadline. [p. 4](https://arxiv.org/pdf/2611.29377v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.29377v1#page=6) · [p. 9](https://arxiv.org/pdf/2611.29377v1#page=9)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 영상에서는 덜 들어간 커넥터가 체결된 것처럼 보일 수 있다. 힘 측정값도 현재 동작을 알아야 해석할 수 있다.
- **기여.** 텍스트 skill이 VLM의 접촉 진단을 안내하고 별도 제어기가 실제 동작을 조절한다.
- **핵심 설계.** 판단 시점에 시각·힘·촉각·proprioception을 요청하고 짧은 접촉 동작을 선택할 수 있다.
- **검증.** 커넥터 15종을 10회씩 평가해 90.7%가 완전 삽입됐고, 성공한 시행의 판단 횟수는 평균 23.1회였다.
- **한계.** 삽입 실험은 커넥터를 쥔 상태로 시작한다. 기록된 시간의 90.4%는 모델 추론과 관측 획득이었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

Rokae 구성은 AG-95 gripper, 양쪽 손끝의 DM-Tac W2, 6축 손목 wrench를 쓴다. 주요 촉각 관측은 각 pad의 3축 토크를 fingertip frame으로 변환한 값이다. 고정 agent가 현재 단계의 접촉 증거를 해석한다. 삽입 깊이가 늘지 않는데 횡력이 커지면 자세를 조정하거나 짧게 탐색할 수 있다. 판단 사이에는 로컬 compliant 제어기가 접촉력을 제한한다. Franka 구성은 외력 추정값을 쓰며 센서 배치가 다르다. task별 gradient 학습 없이 텍스트 skill을 설계한다. [원문 설계](https://arxiv.org/pdf/2611.29377v1#page=4)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · Rokae 커넥터 삽입 | 하나의 prompt skill로 136/150회 완전 삽입했다. 평균 378초와 판단 23.1회는 성공 시행 기준이다. | [Table 1](https://arxiv.org/pdf/2611.29377v1#page=6) |
| 시뮬레이션 · 접촉 4개 task, task당 10회 | 전체 95.0%, agent의 wrench 관측 제거 82.5%, 텍스트 skill 제거 42.5%였다. agent에서 wrench를 가려도 저수준 제어기는 힘을 읽는다. | [Table 5](https://arxiv.org/pdf/2611.29377v1#page=9) |

## 추가 분석

힘을 사용할 위치가 두 곳이라는 점을 실험으로 구분할 수 있다. 제어기는 현재 접촉을 조절하고 느린 agent는 힘을 이용해 접근을 바꿀지 판단한다. 삽입에 마감시간이 있다면 완전 성공과 함께 의사결정 시간도 보고해야 한다. [p. 4](https://arxiv.org/pdf/2611.29377v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.29377v1#page=6) · [p. 9](https://arxiv.org/pdf/2611.29377v1#page=9)
