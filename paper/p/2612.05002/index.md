---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Lower Cost, Better Actions: ManipISA for Open-Weight Robot Agents'
description: "ManipISA shows a robot agent the gap between target and actual poses. On RoboDojo, DeepSeek Flash achieved 32.65% success at a token cost of $0.4592 per success."
paper_id: arxiv:2612.05002
permalink: /paper/p/2612.05002/
comment_id: paper-2612.05002
date: 2026-12-07
last_modified_at: 2026-12-18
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
      metric.success-rate, metric.task-score, protocol.closed-loop-rollout, bench.robodojo]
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
  - image: /paper/p/2612.05002/images/figure-3.webp
    alt:
      en: A sweeping episode from the handoff mismatch to measured pose correction
      ko: 빗자루 인계 오차에서 실측 pose 수정까지
    caption:
      en: Read the returned pose error between the first and revised commands. The new image lets the agent locate the broom again before it collects the blocks.
      ko: 첫 명령과 수정 명령 사이에 반환된 pose 오차를 본다. Agent는 새 영상에서 빗자루를 다시 찾아 블록을 모은다.
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.05002v1#page=5
---

## At a Glance

- **Problem.** A plausible pose command can become a different physical move after inverse kinematics or tracking error.
- **Contribution.** The runtime takes responsibility for pose construction, tracking and verifying arrival before returning evidence to the model.
- **Novelty.** Requested and achieved poses are kept separate, so a planner can see a failed move before composing its next one.
- **Evidence.** DeepSeek Flash with the runtime scored 32.65% over the reported 438 RoboDojo execution attempts.
- **Limitation.** Cost per success includes the model’s token bill. Simulation, hardware and system-development costs fall outside it.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Specify which way the jaws point

A fresh camera view tells the planner what moved. RGB, camera calibration and robot state support geometric localization on RoboDojo and RoboCasa365. RoboTwin also supplies depth. SAM 3 can turn an image point or description into a 2D mask. In RGB-only settings the program combines calibrated views or projects a pixel onto a plane at a specified height. It keeps intermediate values in a Python session. To specify a pose it can supply a world-frame position and angles, or two ordered jaw points and a rear point. The midpoint of the jaw points fixes the tool center. The rear-to-center direction fixes the tool axis, and the ordered jaw line fixes the gripper’s twist around it. Swapping jaw points rotates the tool by 180°. Adding 5 cm vertically to all three moves the tool up without rotating it. Opening the fingers is a separate command. [Observations and instructions](https://arxiv.org/pdf/2612.05002v1#page=3) · [Three-point geometry, Eq. 2](https://arxiv.org/pdf/2612.05002v1#page=4)

### Verify what actually moved

The runtime tries inverse kinematics for the requested pose, checks joint and table clearance and constructs the permitted path. Changing solver initialization may help it realize the *same* target. It cannot silently flip the gripper to obtain a convenient solution. A rejected path returns a replanning status. An accepted path is tracked joint step by joint step, comparing commanded and measured positions. The result includes fresh images, measured pose and remaining errors. Only one state-changing primitive is allowed per code cell, ensuring the agent receives this feedback before a second physical action. [Target preservation](https://arxiv.org/pdf/2612.05002v1#page=4) · [Tracking and replanning](https://arxiv.org/pdf/2612.05002v1#page=5)

In the paper’s sweeping example the attempted handoff finishes with 38.7 mm of position error and 7.0° of orientation error. The numerical result identifies a mismatch, while the image reveals where the broom ended up. The agent relocalizes the broom, changes the grasp target and subsequently collects all three blocks. The study compares this verified interface with direct control across different planners. The cost and success rows below belong to their respective model and benchmark. Cheaper or more capable planning alone cannot explain every change. [Handoff trace, Fig. 3](https://arxiv.org/pdf/2612.05002v1#page=5) · [Model comparison](https://arxiv.org/pdf/2612.05002v1#page=7)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · RoboDojo, DeepSeek Flash | 32.65% with ManipISA. The reported direct-control reference was 1.92%. The 438 attempts include technical reruns. | [Tables 1–2](https://arxiv.org/pdf/2612.05002v1#page=7) |
| Simulation · RoboDojo, Fable 5.2 | Direct control versus ManipISA improved from 53.33% to 54.76%, while token cost per success rose from $5.0978 to $11.0996. | [Table 2](https://arxiv.org/pdf/2612.05002v1#page=7) |

## Further Analysis

Measured arrival is especially valuable when the planner would otherwise build its next move on a false premise. Fable’s small gain and higher cost show that a runtime’s economic value depends on the planner paired with it. The experiments establish that interaction in simulation. [p. 4](https://arxiv.org/pdf/2612.05002v1#page=4) · [p. 7](https://arxiv.org/pdf/2612.05002v1#page=7) · [p. 8](https://arxiv.org/pdf/2612.05002v1#page=8)

### Related Papers

- [Where Astra’s gripper targets meet geometric motion planning](/paper/p/2609.24170/)
- [How InteractVLA previews a target pose before execution](/paper/p/2611.22584/)
- [How WorldRUA checks the path of a grasped object](/paper/p/2612.29099/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 그럴듯한 pose 명령도 역기구학이나 추적 오차를 거치면 다른 물리 동작이 될 수 있다.
- **기여.** runtime이 pose 구성, 추적, 도달 검증을 담당한 뒤 측정된 근거를 모델에 돌려준다.
- **핵심 설계.** 요청 pose와 도달 pose를 따로 보관해 다음 동작을 정하기 전에 실행 오차를 볼 수 있다.
- **검증.** DeepSeek Flash와 runtime 조합은 재실행을 포함한 RoboDojo 438회에서 32.65%를 기록했다.
- **한계.** 성공당 비용에는 모델 token 요금이 들어간다. 시뮬레이터·하드웨어·개발 비용은 별도다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 집게의 어느 쪽이 어디를 향할지 지정한다

RoboDojo와 RoboCasa365에서는 RGB·카메라 보정값·로봇 상태로 위치를 추정하고, RoboTwin에서는 depth도 쓸 수 있다. SAM 3는 영상의 한 점이나 설명을 2D mask로 바꾼다. RGB 전용 환경에서는 보정된 여러 시점을 결합하거나 픽셀에서 높이가 지정된 평면으로 투영한다. 계산한 값은 Python 세션에 남는다. Pose는 world frame의 위치·각도로 직접 보내거나, 순서가 있는 두 jaw point와 뒤쪽 점 하나로 정의할 수 있다. 두 jaw point의 중점은 tool center가 되고 뒤쪽 점에서 중점으로 향하는 방향은 공구 축이 된다. 두 jaw point의 순서가 그 축 주변의 회전까지 결정한다. 점 순서를 바꾸면 180° 뒤집힌다. 세 점을 함께 5 cm 위로 옮기면 자세를 유지하며 들어 올린다. 손가락을 벌리는 명령은 별도다. [관측과 명령](https://arxiv.org/pdf/2612.05002v1#page=3) · [세 점의 기하, 식 2](https://arxiv.org/pdf/2612.05002v1#page=4)

### 실행이 끝났을 때 정말 어디까지 갔는지 확인한다

실행기는 요청 pose에 대해 역기구학을 풀고 관절·테이블 간섭 조건을 확인해 허용된 경로를 만든다. 다른 초기값으로 풀어도 목표 pose 자체는 같다. 풀기 쉽다는 이유로 gripper 방향을 뒤집을 수 없다. 거절되면 재계획 상태가 돌아온다. 수락되면 관절 명령을 한 step씩 보내며 명령값과 실측값을 비교한다. 결과에는 새 영상, 실측 pose, 남은 오차가 포함된다. 코드 셀 하나에서 상태를 바꾸는 primitive는 한 번만 실행할 수 있으므로 다음 물리 행동 전에 이 피드백을 받는다. [목표 보존](https://arxiv.org/pdf/2612.05002v1#page=4) · [추종과 재계획](https://arxiv.org/pdf/2612.05002v1#page=5)

빗자루를 넘겨주는 원문 사례에서 실행 후 위치 오차는 38.7 mm, 회전 오차는 7.0°였다. 숫자는 어긋남을 알려 주고 영상은 빗자루가 실제 어디에 있는지 보여 준다. Agent가 다시 위치를 구하고 grasp 목표를 바꾼 뒤 블록 세 개를 모두 쓰레받기에 담는다. 실험은 서로 다른 planner에서 이 인터페이스와 direct control을 비교했다. 아래 비용과 성공률을 읽을 때는 각각의 모델과 benchmark를 함께 봐야 어느 조건에서 검증 절차가 이득이었는지 드러난다. [인계 실패와 복구, Fig. 3](https://arxiv.org/pdf/2612.05002v1#page=5) · [모델별 비교](https://arxiv.org/pdf/2612.05002v1#page=7)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · RoboDojo, DeepSeek Flash | ManipISA는 32.65%, 논문에 인용한 직접 제어 기준은 1.92%였다. 438회에는 기술 문제로 재실행한 시행도 들어 있다. | [Tables 1–2](https://arxiv.org/pdf/2612.05002v1#page=7) |
| 시뮬레이션 · RoboDojo, Fable 5.2 | 직접 제어에서 ManipISA로 바꾸면 53.33%에서 54.76%로 올랐고, 성공당 token 요금도 5.0978달러에서 11.0996달러로 올랐다. | [Table 2](https://arxiv.org/pdf/2612.05002v1#page=7) |

## 추가 분석

도달 결과 검증은 잘못된 전제 위에 다음 동작을 쌓을 가능성이 클 때 가치가 크다. Fable의 작은 성공률 증가와 비용 상승은 runtime의 경제성이 어떤 planner와 조합하는지에 달렸음을 보여준다. 검증 환경은 시뮬레이션이다. [p. 4](https://arxiv.org/pdf/2612.05002v1#page=4) · [p. 7](https://arxiv.org/pdf/2612.05002v1#page=7) · [p. 8](https://arxiv.org/pdf/2612.05002v1#page=8)

### 관련 논문

- [Astra가 고른 그리퍼 자세와 기하 경로 계획의 역할 분담](/paper/p/2609.24170/)
- [InteractVLA가 실행 전 목표 자세를 영상에 투영하는 방법](/paper/p/2611.22584/)
- [WorldRUA가 손에 쥔 물체의 이동 경로를 확인하는 방법](/paper/p/2612.29099/)
