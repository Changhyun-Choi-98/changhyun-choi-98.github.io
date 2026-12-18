---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Contact Harness: Enabling VLM Agents to Perform Contact-Rich Manipulation'
description: "Contact Harness pairs a frozen vision-language model with compliant robot control. It inserted 136 of 150 pre-grasped connectors, averaging 378 seconds per success."
paper_id: arxiv:2611.29377
permalink: /paper/p/2611.29377/
comment_id: paper-2611.29377
date: 2026-12-07
last_modified_at: 2026-12-18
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

### How the agent distinguishes contact from insertion

Start with the connector already held in the Rokae gripper. The task skill gives the goal, stages and completion criteria. The agent requests selected camera views, wrist wrench, gripper tactile readings and end-effector state. Cameras indicate alignment and visible insertion depth. The base-frame wrist wrench indicates loading but cannot by itself say which edge is touching. The two DM-Tac W2 fingertip sensors on the AG-95 measure pad torques that help reveal bending of the held connector. The agent also compares the controller’s accepted reference pose with the actual pose to detect a sustained error indicative of blocked motion. No single observation proves that a narrow connector is fully seated. [Skill and observation interface](https://arxiv.org/pdf/2611.29377v1#page=4) · [Rokae and Franka sensor configurations](https://arxiv.org/pdf/2611.29377v1#page=5)

A useful decision sequence is to approach under a light contact limit, inspect depth and lateral load, correct orientation or search along the surface, then attempt seating and verify it. The agent emits a displacement and duration, or a short batch of these commands. Between agent decisions an impedance controller tracks the reference as a virtual spring and damper. An outer loop subdivides each command. Once force along an axis exceeds its soft limit, a translation further into contact on that axis is clipped. Tangential motion and retreat remain possible. At the hard limit the rest of the batch is cancelled. Clipped displacement is discarded. The **accepted reference** and the **measured final pose** go back to the agent, so it can reason about what actually moved before issuing a correction. [Execution loop](https://arxiv.org/pdf/2611.29377v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2611.29377v1#page=20)

### Which contribution was actually tested?

The Franka uses a different external-force estimate. Its observations should not be treated as the Rokae’s tactile configuration. In the simulation ablation, hiding wrench from the VLM still leaves force feedback available to the compliant controller. A difference in success there tests explicit high-level access to force with the protective low-level loop operating in both conditions. The real 136/150 result concerns connector insertion from a pre-held start, and its reported time averages successful trials. [Platform details](https://arxiv.org/pdf/2611.29377v1#page=5) · [Real-robot outcomes](https://arxiv.org/pdf/2611.29377v1#page=6) · [Ablation](https://arxiv.org/pdf/2611.29377v1#page=9)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · Rokae, connector insertion | With one prompt skill, 136/150 full insertions. The 378 s mean and the 23.1-decision mean describe successful trials. | [Table 1](https://arxiv.org/pdf/2611.29377v1#page=6) |
| Simulation · four contact tasks, ten trials per task | Full system 95.0%, wrench hidden from the agent 82.5%, textual skills removed 42.5%. The low-level controller still had force feedback when the agent’s observation was masked. | [Table 5](https://arxiv.org/pdf/2611.29377v1#page=9) |

## Further Analysis

This study makes two places to use force experimentally distinguishable. A controller can regulate the current contact while a slower agent uses force to decide whether another approach is needed. Reporting both decision time and physical success is essential if a connector must be inserted by a deadline. [p. 4](https://arxiv.org/pdf/2611.29377v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.29377v1#page=6) · [p. 9](https://arxiv.org/pdf/2611.29377v1#page=9)

### Related Papers

- [How FORCA keeps force feedback running at 100 Hz between code edits](/paper/p/2610.31841/)
- [How ToaSt exposes physical measurements to robot programs](/paper/p/2612.10533/)
- [How Auto-Insert handles abort limits that were never measured](/paper/p/2612.22108/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 영상에서는 덜 들어간 커넥터가 체결된 것처럼 보일 수 있다. 힘 측정값도 현재 동작을 알아야 해석할 수 있다.
- **기여.** 텍스트 skill이 VLM의 접촉 진단을 안내하고 별도 제어기가 실제 동작을 조절한다.
- **핵심 설계.** 판단 시점에 시각·힘·촉각·proprioception을 요청하고 짧은 접촉 동작을 선택할 수 있다.
- **검증.** 커넥터 15종을 10회씩 평가해 90.7%가 완전 삽입됐고, 성공한 시행의 판단 횟수는 평균 23.1회였다.
- **한계.** 삽입 실험은 커넥터를 쥔 상태로 시작한다. 기록된 시간의 90.4%는 모델 추론과 관측 획득이었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 닿았다는 것과 삽입됐다는 것을 어떻게 구별하나

Rokae gripper가 이미 커넥터를 쥔 상태에서 시작한다. Task skill은 목표·단계·완료 기준을 제공한다. Agent는 필요한 카메라, 손목 wrench, gripper 촉각, end-effector 상태를 요청한다. 영상은 정렬과 보이는 삽입 깊이를 알려 준다. Base frame의 손목 wrench는 하중을 보여 주지만 어느 모서리가 닿았는지 하나로 결정하지 못한다. AG-95 양쪽의 DM-Tac W2는 패드별 토크로 쥔 커넥터의 휨을 추정하는 단서를 준다. 제어기가 수락한 reference pose와 실제 pose의 차이가 지속되면 움직임이 막혔다는 근거도 된다. 좁은 커넥터가 끝까지 들어갔는지는 이 신호들을 함께 해석해야 한다. [Skill과 관측 인터페이스](https://arxiv.org/pdf/2611.29377v1#page=4) · [두 로봇의 센서 구성](https://arxiv.org/pdf/2611.29377v1#page=5)

가벼운 접촉 한도로 접근한 뒤 깊이와 횡하중을 확인하고, 방향을 고치거나 표면을 따라 탐색한 다음 끝까지 안착시켜 확인하는 순서를 생각하면 된다. Agent는 변위와 실행 시간 한 쌍 또는 짧은 명령 묶음을 낸다. 다음 agent 판단 전까지는 impedance controller가 가상 스프링·댐퍼처럼 reference를 추종한다. 바깥 제어 루프가 한 명령을 작은 증분으로 나눈다. 한 축의 힘이 soft limit을 넘으면 그 축에서 접촉을 더 누르는 성분만 버린다. 표면을 따라 미끄러지거나 물러나는 성분은 남긴다. Hard limit에서는 남은 묶음을 취소한다. 잘린 이동분은 나중에 보충하지 않는다. **수락된 reference**와 **실제 최종 pose**가 함께 돌아오므로 agent는 실제 움직인 정도를 보고 다음 보정을 정한다. [실행 루프](https://arxiv.org/pdf/2611.29377v1#page=5) · [Algorithm 1](https://arxiv.org/pdf/2611.29377v1#page=20)

### 실험에서 어느 부분의 효과를 측정했나

Franka는 다른 방식으로 외력을 추정하므로 Rokae의 손끝 촉각 구성을 그대로 대입하면 안 된다. 시뮬레이션 ablation에서 VLM에 wrench를 감춰도 하위 compliant controller는 계속 힘을 쓴다. 따라서 이 비교는 양쪽 모두에서 하위 제어가 작동하는 상태로 상위 모델이 힘을 직접 읽는 효과를 본다. 실물 136/150회는 커넥터를 이미 쥔 상태의 삽입 성공이고, 보고된 평균 시간은 성공한 시행들에 대해 계산했다. [장비](https://arxiv.org/pdf/2611.29377v1#page=5) · [실물 결과](https://arxiv.org/pdf/2611.29377v1#page=6) · [Ablation](https://arxiv.org/pdf/2611.29377v1#page=9)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · Rokae 커넥터 삽입 | 하나의 prompt skill로 136/150회 완전 삽입했다. 평균 378초와 판단 23.1회는 성공 시행 기준이다. | [Table 1](https://arxiv.org/pdf/2611.29377v1#page=6) |
| 시뮬레이션 · 접촉 4개 task, task당 10회 | 전체 95.0%, agent의 wrench 관측 제거 82.5%, 텍스트 skill 제거 42.5%였다. agent에서 wrench를 가려도 저수준 제어기는 힘을 읽는다. | [Table 5](https://arxiv.org/pdf/2611.29377v1#page=9) |

## 추가 분석

힘을 사용할 위치가 두 곳이라는 점을 실험으로 구분할 수 있다. 제어기는 현재 접촉을 조절하고 느린 agent는 힘을 이용해 접근을 바꿀지 판단한다. 삽입에 마감시간이 있다면 완전 성공과 함께 의사결정 시간도 보고해야 한다. [p. 4](https://arxiv.org/pdf/2611.29377v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.29377v1#page=6) · [p. 9](https://arxiv.org/pdf/2611.29377v1#page=9)

### 관련 논문

- [FORCA가 코드 수정 사이에도 100Hz 힘 제어를 유지하는 방법](/paper/p/2610.31841/)
- [ToaSt가 손끝 영상에서 로봇 코드가 읽을 물리량을 구하는 과정](/paper/p/2612.10533/)
- [Auto-Insert가 실측하지 않은 중단 조건을 다루는 방식](/paper/p/2612.22108/)
