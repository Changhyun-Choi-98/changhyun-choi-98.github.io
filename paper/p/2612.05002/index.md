---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Lower Cost, Better Actions: ManipISA for Open-Weight Robot Agents'
paper_id: arxiv:2612.05002
permalink: /paper/p/2612.05002/
comment_id: paper-2612.05002
date: 2026-12-07
published_on: 2026-12-03
language: en
comments: true
authors:
  - Lei Ye
  - Xin Li
  - Annan Wang
  - Zunhan Wang
  - Lei Yang
  - Ziying Song
  - Jingyang Hu
  - Xiaotian Chen
  - Kehua Yang
  - Chau Yuen
  - Jie Xiong
  - Hongbo Jiang
affiliations:
  - Hunan University
  - Nanyang Technological University
  - University of Science and Technology of China
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.05002v1
aliases: [ManipISA]
resource_links:
  - label: Code
    url: https://github.com/Harbara-Ai/ManipISA
summary: ManipISA makes the requested robot pose explicit and returns the measured result of each motion to the planner. DeepSeek Flash reached
  32.65% on RoboDojo at a reported model-token cost of $0.4592 per success.
summary_ko: ManipISA는 원하는 로봇 pose를 명시하고 동작마다 실제 도달 결과를 planner에 돌려준다. DeepSeek Flash는 RoboDojo에서 32.65%에 성공했고, 성공당 모델 token 비용은 0.4592달러였다.
paper_format: system
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.system, system.rua, agent.tool-use, role.verifier,
  goal.compute-efficiency]
featured_tags: [system.rua, role.verifier, action.cartesian-pose, metric.simulation-success-rate]
conditions:
  - label: DeepSeek Flash · verified execution on RoboDojo
    source: Tables 1–2
    tags: [methodrole.proposed-method, lineage.llm, evalenv.simulation, action.cartesian-pose, action.gripper-command, modality.rgb, modality.proprioception,
      metric.success-rate, metric.task-score, protocol.closed-loop-rollout]
  - label: Fable 5.2 · direct-control comparison
    source: Table 2
    tags: [methodrole.baseline, evalenv.simulation, metric.success-rate, metric.task-score]
  - label: Further simulated verification · RoboTwin 2.0 and RoboCasa365
    source: Table 3
    tags: [evalenv.simulation, bench.robotwin-2-0, bench.robocasa365, evalcoverage.multi-domain-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.05002/images/figure-2.webp
    alt:
      en: Requested pose, verified execution and returned error
      ko: 요청 pose·실행 검증·오차 반환
    caption:
      en: In the lift example, compare the requested displacement with the measured arrival that is returned to the planner.
      ko: 들어 올리기 예시에서 요청한 이동량과 planner에 반환되는 실제 도달 상태를 비교하면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.05002v1#page=4
---

## At a Glance

- **Problem.** A plausible pose command can become a different physical move after inverse kinematics or tracking error.
- **Contribution.** The runtime takes responsibility for pose construction, tracking and verifying arrival before returning evidence to the model.
- **Novelty.** Requested and achieved poses are kept separate, so a planner can see a failed move before composing its next one.
- **Evidence.** DeepSeek Flash with the runtime scored 32.65% over the reported 438 RoboDojo execution attempts.
- **Limitation.** Cost per success includes the model’s token bill. Simulation, hardware and system-development costs fall outside it.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

The planner reads RGB, calibration and robot state and chooses an explicit Cartesian goal for the gripper. It can preserve an existing orientation or define the jaw direction from ordered reference points. The runtime builds the target, solves inverse kinematics without silently changing the requested pose and monitors tracking. It returns fresh views, measured position and orientation errors, and a structured outcome after each motion. The interface changes execution and feedback without training the language model. [Method and design](https://arxiv.org/pdf/2612.05002v1#page=4)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RoboDojo, DeepSeek Flash | 32.65% with ManipISA. The reported direct-control reference was 1.92%. The 438 attempts include technical reruns. | [Tables 1–2](https://arxiv.org/pdf/2612.05002v1#page=7) |
| Simulation · RoboDojo, Fable 5.2 | Direct control versus ManipISA improved from 53.33% to 54.76%, while token cost per success rose from $5.0978 to $11.0996. | [Table 2](https://arxiv.org/pdf/2612.05002v1#page=7) |

## Further Analysis

Measured arrival is especially valuable when the planner would otherwise build its next move on a false premise. Fable’s small gain and higher cost show that a runtime’s economic value depends on the planner paired with it. The experiments establish that interaction in simulation. [p. 4](https://arxiv.org/pdf/2612.05002v1#page=4) · [p. 7](https://arxiv.org/pdf/2612.05002v1#page=7) · [p. 8](https://arxiv.org/pdf/2612.05002v1#page=8)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 그럴듯한 pose 명령도 역기구학이나 추적 오차를 거치면 다른 물리 동작이 될 수 있다.
- **기여.** runtime이 pose 구성, 추적, 도달 검증을 담당한 뒤 측정된 근거를 모델에 돌려준다.
- **핵심 설계.** 요청 pose와 도달 pose를 따로 보관해 다음 동작을 정하기 전에 실행 오차를 볼 수 있다.
- **검증.** DeepSeek Flash와 runtime 조합은 재실행을 포함한 RoboDojo 438회에서 32.65%를 기록했다.
- **한계.** 성공당 비용에는 모델 token 요금이 들어간다. 시뮬레이터·하드웨어·개발 비용은 별도다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

planner는 RGB, 보정 정보와 로봇 상태로 gripper의 Cartesian 목표를 정한다. 기존 방향을 유지하거나 순서 있는 기준점으로 jaw 방향을 지정할 수 있다. runtime은 요청 pose를 보존하며 역기구학을 풀고 추적 상태를 확인한다. 동작 뒤 새 영상과 실제 위치·자세 오차, 성공 여부를 돌려준다. 언어 모델 학습 없이 실행 방식과 피드백을 바꾸는 설계다. [원문 설계](https://arxiv.org/pdf/2612.05002v1#page=4)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RoboDojo, DeepSeek Flash | ManipISA는 32.65%, 논문에 인용한 직접 제어 기준은 1.92%였다. 438회에는 기술 문제로 재실행한 시행도 들어 있다. | [Tables 1–2](https://arxiv.org/pdf/2612.05002v1#page=7) |
| 시뮬레이션 · RoboDojo, Fable 5.2 | 직접 제어에서 ManipISA로 바꾸면 53.33%에서 54.76%로 올랐고, 성공당 token 요금도 5.0978달러에서 11.0996달러로 올랐다. | [Table 2](https://arxiv.org/pdf/2612.05002v1#page=7) |

## 추가 분석

도달 결과 검증은 잘못된 전제 위에 다음 동작을 쌓을 가능성이 클 때 가치가 크다. Fable의 작은 성공률 증가와 비용 상승은 runtime의 경제성이 어떤 planner와 조합하는지에 달렸음을 보여준다. 검증 환경은 시뮬레이션이다. [p. 4](https://arxiv.org/pdf/2612.05002v1#page=4) · [p. 7](https://arxiv.org/pdf/2612.05002v1#page=7) · [p. 8](https://arxiv.org/pdf/2612.05002v1#page=8)
