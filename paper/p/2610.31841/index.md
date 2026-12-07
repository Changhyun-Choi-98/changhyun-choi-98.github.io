---
layout: paper-brief
nav_exclude: true
section: paper
title: 'FORCA: A Force-Aware Coding Agent for Contact-Rich Robot Manipulation'
paper_id: arxiv:2610.31841
permalink: /paper/p/2610.31841/
comment_id: paper-2610.31841
date: 2026-12-07
published_on: 2026-10-22
language: en
comments: true
authors:
  - Xiao Tan
  - Yixuan Wang
  - Zhexi Wang
  - Wenzhen Yuan
affiliations:
  - University of Illinois Urbana-Champaign
  - Tsinghua University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2610.31841v1
aliases: [FORCA, Force-Aware Coding Agent]
resource_links:
  - label: Project
    url: https://tanoom.github.io/forca
summary: FORCA writes a force-responsive program between trials and runs its feedback locally at 100 Hz. On a hand-moved vase, fixed code developed
  on a stationary vase removed 93% of the markings with force feedback versus 21% with vision alone.
summary_ko: FORCA는 시행 사이에 힘 반응 코드를 작성하고 시행 중에는 100 Hz 로컬 피드백을 쓴다. 정지한 꽃병에서 개발한 코드를 사람이 움직이는 꽃병에 그대로 적용했을 때 마커 제거율은 힘 사용 93%, 시각 단독 21%였다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.contact-rich-manipulation, contribution.method, system.code-as-policy, agent.code-generation,
  agent.tool-use, goal.control-responsiveness]
featured_tags: [system.code-as-policy, signal.measured-wrist-6d-wrench, task.wiping, evalenv.real-robot]
conditions:
  - label: Real UR5e · unchanged program on a moving vase
    source: Table II and §III
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.real-robot, armmodel.ur5e, eefmodel.wsg-50, armcount.single-arm, task.wiping, object.sustained-contact,
      robust.object-perturbation, execution.closed-loop, action.cartesian-twist, trainstage.training-free]
    sensors:
      - [site.wrist, signal.6d-wrench, modality.force-torque, origin.measured, use.controller-feedback, stage.inference-only]
      - [modality.rgb-d, cameraview.external-camera, use.planner-input]
  - label: Real UR5e · matched vision-only baseline
    source: Table II
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.ur5e, task.wiping, ablation.vision-only, ablation.without-force-torque]
  - label: Physical drawer and door-handle success
    source: Table I
    tags: [evalenv.real-robot, armmodel.ur5e, object.articulated-object, task.grasping, protocol.closed-loop-rollout, metric.success-rate]
  - label: Changed surface or object · code revisions
    source: Fig. 6, Table IV
    tags: [evalenv.real-robot, robust.object-perturbation, trainstage.test-time-adaptation, agent.failure-recovery]
figures:
  - image: /paper/p/2610.31841/images/figure-1.webp
    alt:
      en: Force-responsive program synthesis, execution and revision
      ko: 힘 반응 프로그램의 생성·실행·수정
    caption:
      en: The feedback inside the center block runs on the robot. The larger arrow feeds recorded outcomes back to the coding agent after a trial.
      ko: 가운데 블록의 피드백은 로봇에서 실행된다. 바깥쪽 화살표는 시행이 끝난 뒤 기록을 coding agent에 돌려주는 경로다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2610.31841v1#page=2
  - image: /paper/p/2610.31841/images/figure-7.webp
    alt:
      en: Static and hand-held vase trials with normal-force traces
      ko: 정지·손에 든 꽃병을 닦을 때의 수직력 변화
    caption:
      en: The moving vase is on the right. Compare the force traces and shaded contact-loss intervals with the amount of marker left after wiping.
      ko: 오른쪽이 사람이 움직이는 꽃병이다. 힘 곡선과 접촉을 잃은 음영 구간을 닦은 뒤 남은 마커와 대조할 수 있다.
    locator: Fig. 7
    source: https://arxiv.org/pdf/2610.31841v1#page=6
---

## At a Glance

- **Problem.** A camera can see a wiping path even after the tool has lost contact with the surface.
- **Contribution.** A coding agent writes programs that probe contact and regulate motion from a measured wrist wrench.
- **Novelty.** Within a trial the code adjusts Cartesian motion. Between trials the agent inspects aligned force, state and visual traces and revises it.
- **Evidence.** On a moving vase, contact-loss time fell from 55.9% to 1.6%. Each condition had ten evaluation trials.
- **Limitation.** The vision-only comparison removes force during writing, debugging and execution together.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A UR5e carries a WSG-50 gripper and wrist F/T sensing. An external RGB-D camera supplies the scene. The model receives the task and a library of perception, motion and logging functions. Generated code reads the wrench and robot state at 100 Hz, for example adjusting tool velocity when normal force departs from the target. After execution the model can revise this rule using synchronized logs. Learning here consists of editing a program over physical trials. No demonstration labels or policy loss are required. [Method and design](https://arxiv.org/pdf/2610.31841v1#page=3)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · wiping a hand-held vase, ten trials per variant | After development on a stationary vase, unchanged force-aware code removed 93% of the marks versus 21% for vision-only. Contact-loss time was 1.6% versus 55.9%. | [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) |
| Hardware · other transfer and development conditions | The changed object/surface striking task needed two more revisions on average. Developing the door-handle routine required 17 revisions, averaging 10 minutes of reasoning and 3 minutes of robot motion per revision. | [Table IV](https://arxiv.org/pdf/2610.31841v1#page=7) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

The moving vase tests a frozen controller’s ability to correct an observable contact error. The changed striking task tests how quickly a programmer can adapt a controller. These results motivate reporting code edits and repeated executions separately whenever a paper claims physical transfer. [p. 4](https://arxiv.org/pdf/2610.31841v1#page=4) · [p. 5](https://arxiv.org/pdf/2610.31841v1#page=5) · [p. 7](https://arxiv.org/pdf/2610.31841v1#page=7)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라에는 도구가 닦는 경로가 보여도 표면에서 떨어졌는지 놓칠 수 있다.
- **기여.** coding agent가 손목 wrench를 측정해 접촉을 탐색하고 동작을 조절하는 프로그램을 작성한다.
- **핵심 설계.** 시행 안에서는 코드가 Cartesian 동작을 조절하고, 시행 사이에는 agent가 힘·상태·영상 이력으로 코드를 수정한다.
- **검증.** 움직이는 꽃병에서 접촉을 잃은 시간 비율이 55.9%에서 1.6%로 줄었다. 조건당 평가 10회다.
- **한계.** 시각 단독 비교군은 코드 작성·디버깅·실행에서 힘 정보를 동시에 제거한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

UR5e에 WSG-50 gripper와 손목 F/T를 사용하고 고정 RGB-D 카메라가 장면을 본다. 모델은 지시문과 지각·동작·기록 함수를 받는다. 생성 코드는 100 Hz로 wrench와 로봇 상태를 읽는다. 예를 들어 측정한 수직력이 목표에서 벗어나면 도구 속도를 조절한다. 실행 뒤 모델이 동기화된 기록으로 규칙을 수정한다. 실물 시행으로 프로그램을 고치는 학습이므로 시연 레이블이나 policy loss가 필요하지 않다. [원문 설계](https://arxiv.org/pdf/2610.31841v1#page=3)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · 사람이 움직이는 꽃병 닦기, 조건당 10회 | 정지한 꽃병에서 개발한 코드의 마커 제거율은 힘 사용 93%, 시각 단독 21%였다. 접촉 상실 시간은 각각 1.6%, 55.9%였다. | [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) |
| 실물 · 별도 전이·개발 조건 | 물체·표면을 바꾼 타격 과제에서는 평균 두 번 더 수정했다. 문손잡이 프로그램은 17회 수정했고 수정당 추론 10분, 로봇 동작 3분이 걸렸다. | [Table IV](https://arxiv.org/pdf/2610.31841v1#page=7) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

움직이는 꽃병은 고정한 제어기가 관측 가능한 접촉 오차를 보정하는 시험이다. 타격 과제는 프로그램을 새 조건에 맞게 얼마나 빨리 수정하는지 시험한다. 물리 전이를 평가할 때는 코드 수정 횟수와 고정 코드의 반복 실행을 따로 기록할 이유가 있다. [p. 4](https://arxiv.org/pdf/2610.31841v1#page=4) · [p. 5](https://arxiv.org/pdf/2610.31841v1#page=5) · [p. 7](https://arxiv.org/pdf/2610.31841v1#page=7)
