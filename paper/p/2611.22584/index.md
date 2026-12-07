---
layout: paper-brief
nav_exclude: true
section: paper
title: 'InteractVLA: Turning VLAs into Interactive Tools for Agentic Robotic Manipulation'
paper_id: arxiv:2611.22584
permalink: /paper/p/2611.22584/
comment_id: paper-2611.22584
date: 2026-12-07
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
    tags: [evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate, agent.replanning]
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

The agent specifies a target position, rotation and gripper state. At a denoising step the frozen flow VLA estimates a clean H-by-D action chunk. A differentiable map converts each row into a pose. Weights proportional to exp(−βE) favor rows with smaller target error E and sharpen over denoising. A bounded negative error gradient adjusts the native flow velocity in an interior time window. The predicted poses are projected into the camera view so the agent can inspect the approach, revise the target or reject the chunk. [Method and design](https://arxiv.org/pdf/2611.22584v1#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · same self-improvement budget | Observation only, then action, then action with reprojection gave 40.3%, 44.8%, 48.6% on RoboDojo and 84.1%, 87.0%, 89.4% on RoboCasa365. | [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7) |
| Hardware · Dexmal tabletop tidying | With the same MR-0 starting point, 50 demonstrations and 30 test trials per task, language-only versus geometric agent guidance scored 65.5 versus 92.5 points and took 372.0 versus 295.8 s. | [Table 6](https://arxiv.org/pdf/2611.22584v1#page=6) |

## Further Analysis

The forward path answers where a grasp should end. The return path shows what the motor policy proposes to do on its way there. The fixed-budget ablation makes the value of that second path measurable. An incorrect camera calibration would affect both the displayed error and the next correction. [p. 4](https://arxiv.org/pdf/2611.22584v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.22584v1#page=6) · [p. 7](https://arxiv.org/pdf/2611.22584v1#page=7)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 언어 지시를 반복하는 것만으로는 하위 policy의 gripper가 실제 어느 방향에서 접근할지 조정하기 어렵다.
- **기여.** inference 중 목표 pose로 action chunk를 유도하고 생성 궤적을 상위 agent에 보여준다.
- **핵심 설계.** soft-time 정렬은 위치·자세·gripper 상태가 함께 목표를 만족할 시간점을 chunk 안에서 찾는다.
- **검증.** 자기개선 예산을 맞추면 행동과 재투영 피드백을 더해 RoboDojo 성공률이 40.3%에서 48.6%로 올랐다.
- **한계.** 재투영에 카메라 보정과 명령을 로봇 pose로 바꾸는 미분 가능한 함수가 필요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

agent가 목표 위치·회전·gripper 상태를 지정한다. 고정 flow VLA는 denoising 단계마다 깨끗한 H×D action chunk를 추정한다. 각 행을 미분 가능한 함수로 pose로 바꾼다. exp(−βE)에 비례하는 가중치로 목표 오차 E가 작은 행을 강조하며 denoising이 진행될수록 선택을 좁힌다. 중간 시간 구간에서 크기를 제한한 음의 오차 gradient로 flow velocity를 보정한다. pose를 카메라 영상에 투영하면 agent가 접근을 검토하고 목표를 고치거나 chunk를 기각할 수 있다. [원문 설계](https://arxiv.org/pdf/2611.22584v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 동일 자기개선 예산 | 관측만, 행동 추가, 행동과 재투영의 순으로 RoboDojo는 40.3·44.8·48.6%, RoboCasa365는 84.1·87.0·89.4%였다. | [Table 8](https://arxiv.org/pdf/2611.22584v1#page=7) |
| 실물 · Dexmal 탁상 정리 | 동일 MR-0에 task당 시연 50개와 평가 30회를 썼다. 언어 지시와 기하 유도의 점수는 65.5점과 92.5점, 시간은 372.0초와 295.8초였다. | [Table 6](https://arxiv.org/pdf/2611.22584v1#page=6) |

## 추가 분석

순방향은 파지를 끝낼 위치를 정하고, 역방향은 거기까지 하위 policy가 제안한 경로를 보여준다. 동일 예산 ablation에서 두 번째 경로의 가치를 볼 수 있다. 카메라 보정이 어긋나면 표시한 오차와 다음 보정이 함께 어긋날 수 있다. [p. 4](https://arxiv.org/pdf/2611.22584v1#page=4) · [p. 6](https://arxiv.org/pdf/2611.22584v1#page=6) · [p. 7](https://arxiv.org/pdf/2611.22584v1#page=7)
