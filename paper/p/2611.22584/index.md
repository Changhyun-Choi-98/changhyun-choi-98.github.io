---
layout: paper-brief
nav_exclude: true
section: paper
title: 'InteractVLA: Turning VLAs into Interactive Tools for Agentic Robotic Manipulation'
description: "InteractVLA lets an agent specify a target pose and see projected robot actions in camera images. Feedback raised RoboDojo success from 40.3% to 48.6%."
paper_id: arxiv:2611.22584
permalink: /paper/p/2611.22584/
comment_id: paper-2611.22584
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-17
language: en
comments: true
authors:
  - Chen Zhao
  - Zipeng Ye
  - Shifeng Bao
  - Yihan Lin
  - Haitao Shen
  - Yining Luo
  - Yuchen Xie
  - Jing Zhang
affiliations:
  - Renmin University of China
  - Key Laboratory of Data Engineering and Knowledge Engineering, Ministry of Education
  - Meituan
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.22584v1
aliases: [InteractVLA]
resource_links:
  - label: Project
    url: https://lingwupro.github.io/InteractVLA
summary: InteractVLA gives an agent a two-way geometric interface to a flow-based policy. The agent supplies a target pose, then inspects the
  policy’s projected action before refining its next decision.
summary_ko: InteractVLA는 flow 기반 policy와 agent를 양방향 기하 인터페이스로 연결한다. agent는 목표 pose를 주고, policy가 생성한 action을 영상에 투영해 본 뒤 다음 판단을 수정한다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, family.vla, agent.replanning, system.hierarchical-policy]
featured_tags: [mechanism.flow-matching, agent.replanning, execution.action-chunking, metric.task-score]
conditions:
  - label: MR-0 · inference-time geometric guidance
    source: §2, Eqs. 1–5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, mechanism.flow-matching, execution.action-chunking, action.cartesian-pose,
      action.gripper-command]
  - label: Simulated RoboDojo and RoboCasa365 · action reprojection comparison
    source: Table 8
    tags: [evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate, agent.replanning, bench.robodojo]
  - label: Physical Dexmal · four tabletop tasks
    source: Table 6
    tags: [methodrole.proposed-method, evalenv.real-robot, scenario.tabletop, task.pouring, task.pick-and-place, metric.task-score, metric.cycle-time,
      protocol.closed-loop-rollout]
  - label: Language-only agent and standalone VLA · Dexmal
    source: Table 6
    tags: [methodrole.baseline, evalenv.real-robot, family.vla, metric.task-score, metric.cycle-time]
figures:
  - image: /paper/p/2611.22584/images/figure-3.webp
    alt:
      en: Soft-time target guidance and the action feedback loop
      ko: soft-time 목표 유도와 action 피드백
    caption:
      en: Compare the distribution over action steps at left with the projected proposals that lead to acceptance, repair or replanning at right.
      ko: 왼쪽의 action별 가중치 분포와 오른쪽에서 재투영한 궤적으로 승인·수정·재계획을 고르는 과정을 비교하면 된다.
    locator: Fig. 3
    source: https://arxiv.org/pdf/2611.22584v1#page=3
---

## At a Glance

- **Problem.** Repeating a language instruction gives an agent little control over where a policy’s gripper actually approaches.
- **Contribution.** A target pose steers the action chunk at inference, and the generated trajectory becomes visible to the agent.
- **Novelty.** Soft-time alignment lets the chunk choose which time step should meet one coherent position, orientation and gripper target.
- **Evidence.** With the same self-improvement budget, adding action and reprojection feedback raised RoboDojo success from 40.3% to 48.6%.
- **Limitation.** Reprojection requires calibrated cameras and a differentiable mapping from commands to robot poses.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Give the policy a grasp pose without forcing a grasp immediately

Suppose an agent wants a particular object grasped from one side. It gives the VLA a sparse target with position, orientation and gripper state. It does not know which step of an *H*-step chunk should reach that target. Pulling every step to the target would also pull the approach into the grasp, potentially closing the fingers too early. The frozen flow-based VLA first predicts its native velocity from observation, instruction and the current noisy chunk. At flow time *t*, the algorithm estimates the clean chunk as current chunk plus *(1−t)* times that velocity. A differentiable robot-specific mapping converts each action row into a command pose so position, rotation and gripper errors can be compared in the target’s coordinates. [Premature closure, Fig. 2](https://arxiv.org/pdf/2611.22584v1#page=2) · [Eqs. 1–3](https://arxiv.org/pdf/2611.22584v1#page=3)

The error for a candidate step includes all pose components. Bimanual targets use one shared time index. Soft weights proportional to exp(−β×error) distribute guidance across plausible arrival steps. As denoising proceeds β increases, concentrating guidance on the step that fits. The gradient of the weighted pose error adjusts the native flow in the direction that reduces error. Its norm is capped relative to the native velocity and it is applied only inside an interior time window. Other steps can remain useful approach motions. The policy weights stay frozen. [Soft-time alignment, Eqs. 5–6](https://arxiv.org/pdf/2611.22584v1#page=4)

### Return the proposed motion to the agent

The VLA also provides the generated chunk, its executed prefix and the remainder. Projecting predicted end-effector poses onto the camera view exposes the approach direction, gripper orientation and closing time. An agent can see that a target would approach from the wrong side, then revise the interaction pose or replan using the next observation. A low compatibility score can terminate guided generation early and return control before committing to a poor candidate. During recursive self-improvement the agent tests strategies on practice layouts and consolidates experience, then uses those strategies on held-out scenes. The feedback ablation compares observation alone, adding actions, and adding their reprojection under the same practice budget. [Compatibility and action feedback](https://arxiv.org/pdf/2611.22584v1#page=4) · [Practice protocol](https://arxiv.org/pdf/2611.22584v1#page=5) · [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · same self-improvement budget | Observation only, then action, then action with reprojection gave 40.3%, 44.8%, 48.6% on RoboDojo and 84.1%, 87.0%, 89.4% on RoboCasa365. | [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7) |
| Hardware · Dexmal tabletop tidying | With the same MR-0 starting point, 50 demonstrations and 30 test trials per task, language-only versus geometric agent guidance scored 65.5 versus 92.5 points and took 372.0 versus 295.8 s. | [Table 6](https://arxiv.org/pdf/2611.22584v1#page=6) |

## Further Analysis

The forward path answers where a grasp should end. The return path shows what the motor policy proposes to do on its way there. The fixed-budget ablation makes the value of that second path measurable. An incorrect camera calibration would affect both the displayed error and the next correction. [p. 4](https://arxiv.org/pdf/2611.22584v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.22584v1#page=6) · [p. 7](https://arxiv.org/pdf/2611.22584v1#page=7)

### Related Papers

- [Where Astra’s gripper targets meet geometric motion planning](/paper/p/2609.24170/)
- [How ManipISA exposes the gap between planned and actual poses](/paper/p/2612.05002/)
- [How WorldRUA checks the path of a grasped object](/paper/p/2612.29099/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 언어 지시를 반복하는 것만으로는 하위 policy의 gripper가 실제 어느 방향에서 접근할지 조정하기 어렵다.
- **기여.** inference 중 목표 pose로 action chunk를 유도하고 생성 궤적을 상위 agent에 보여준다.
- **핵심 설계.** soft-time 정렬은 위치·자세·gripper 상태가 함께 목표를 만족할 시간점을 chunk 안에서 찾는다.
- **검증.** 자기개선 예산을 맞추면 행동과 재투영 피드백을 더해 RoboDojo 성공률이 40.3%에서 48.6%로 올랐다.
- **한계.** 재투영에 카메라 보정과 명령을 로봇 pose로 바꾸는 미분 가능한 함수가 필요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 원하는 grasp pose를 주면서 너무 일찍 손을 닫지 않으려면

Agent가 특정 물체를 옆에서 잡고 싶다면 위치·방향·gripper 상태로 목표 하나를 지정한다. 하지만 길이 *H*인 action chunk에서 몇 번째 동작이 그곳에 도착해야 하는지는 알기 어렵다. 모든 시점을 목표로 당기면 접근하는 구간까지 grasp pose로 몰려 손을 너무 일찍 닫을 수 있다. 고정된 flow 기반 VLA는 관측·지시문·현재 noisy chunk에서 본래의 velocity를 예측한다. Flow time *t*에서 현재 chunk에 그 velocity의 *(1−t)*배를 더해 clean chunk를 추정한다. 미분 가능한 로봇별 변환이 각 action 행을 명령 pose로 바꿔 주면 목표 좌표계에서 위치·회전·gripper 오차를 비교할 수 있다. [조기 닫힘, Fig. 2](https://arxiv.org/pdf/2611.22584v1#page=2) · [식 1–3](https://arxiv.org/pdf/2611.22584v1#page=3)

각 시점의 오차는 pose 성분들을 함께 고려하며, 양팔 조건에서는 같은 시간 인덱스를 공유한다. exp(−β×오차)에 비례하는 가중치로 도달 가능성이 있는 시점들에 guidance를 나눠 준다. Denoising이 진행될수록 β가 커져 목표와 가장 잘 맞는 시점에 집중한다. 가중 pose 오차의 gradient로 원래 flow를 오차가 줄어드는 방향으로 고친다. 보정 크기는 원래 velocity에 비례해 제한하고 중간 시간 구간에만 적용한다. 그래서 접근할 동작을 남기면서 적절한 시점에 grasp를 맞출 수 있다. VLA weight는 고정한다. [Soft-time alignment, 식 5–6](https://arxiv.org/pdf/2611.22584v1#page=4)

### VLA가 만든 모션을 다시 agent에게 보여 준다

VLA는 생성한 chunk와 이미 실행한 앞부분, 남은 동작을 되돌려 준다. 예측 end-effector pose를 카메라 영상에 투영하면 어느 쪽에서 접근하고 손이 언제 어떤 각도로 닫힐지 보인다. Agent는 반대쪽에서 접근해야 한다는 점을 발견해 목표 pose를 고치거나 새 관측에서 계획을 다시 세울 수 있다. 호환성 점수가 낮으면 guided generation을 일찍 중단해 부적절한 후보를 실행하기 전 제어권을 돌려준다. Recursive self-improvement에서는 연습 배치에서 전략을 시험·정리하고 보지 않은 장면에 적용한다. Feedback ablation은 같은 연습 예산에서 관측만 제공할 때, action을 더할 때, 영상에 투영한 action까지 보여 줄 때를 비교한다. [호환성과 action 피드백](https://arxiv.org/pdf/2611.22584v1#page=4) · [연습 프로토콜](https://arxiv.org/pdf/2611.22584v1#page=5) · [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 동일 자기개선 예산 | 관측만, 행동 추가, 행동과 재투영의 순으로 RoboDojo는 40.3·44.8·48.6%, RoboCasa365는 84.1·87.0·89.4%였다. | [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7) |
| 실물 · Dexmal 탁상 정리 | 동일 MR-0에 task당 시연 50개와 평가 30회를 썼다. 언어 지시와 기하 유도의 점수는 65.5점과 92.5점, 시간은 372.0초와 295.8초였다. | [Table 6](https://arxiv.org/pdf/2611.22584v1#page=6) |

## 추가 분석

순방향은 파지를 끝낼 위치를 정하고, 역방향은 거기까지 하위 policy가 제안한 경로를 보여준다. 동일 예산 ablation에서 두 번째 경로의 가치를 볼 수 있다. 카메라 보정이 어긋나면 표시한 오차와 다음 보정이 함께 어긋날 수 있다. [p. 4](https://arxiv.org/pdf/2611.22584v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.22584v1#page=6) · [p. 7](https://arxiv.org/pdf/2611.22584v1#page=7)

### 관련 논문

- [Astra가 고른 그리퍼 자세와 기하 경로 계획의 역할 분담](/paper/p/2609.24170/)
- [ManipISA가 계획한 자세와 실제 자세의 오차를 보여주는 방식](/paper/p/2612.05002/)
- [WorldRUA가 손에 쥔 물체의 이동 경로를 확인하는 방법](/paper/p/2612.29099/)
