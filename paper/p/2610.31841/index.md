---
layout: paper-brief
nav_exclude: true
section: paper
title: 'FORCA: A Force-Aware Coding Agent for Contact-Rich Robot Manipulation'
description: "FORCA writes robot code between trials and runs force feedback at 100 Hz. On a moving vase, it wiped off 93% of the markings versus 21% with vision alone."
paper_id: arxiv:2610.31841
permalink: /paper/p/2610.31841/
comment_id: paper-2610.31841
date: 2026-12-07
last_modified_at: 2026-12-18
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

### The inner loop runs during contact

For a wiping task the agent receives the instruction, an external RGB-D view and a codebase with object-pose, grasp and motion-planning routines. Those routines help a UR5e with a WSG-50 acquire the eraser and approach the vase. The agent must still write the part that decides how to keep the eraser pressed against the curved surface. During a trial a host-side loop reads robot state and the six-axis wrist force/torque signal at 100 Hz and updates Cartesian velocity. The program can use the difference between measured and desired surface load to adjust its motion normal to the surface while it traverses the mark. If the vase moves, that signal changes on the next control tick. A model inference is not required at each tick. [Program synthesis and contact regulation](https://arxiv.org/pdf/2610.31841v1#page=2) · [Moving-vase evaluation](https://arxiv.org/pdf/2610.31841v1#page=5)

### The outer loop runs between trials

After a rollout the coding agent receives synchronized images, wrench and motion traces. It can write analysis code to line up a visible gap with the time at which the tool lost contact. In the authors’ illustrative surface-treatment example, a program initially keeps travelling after losing contact and leaves untreated patches. A revision suspends forward progress until contact returns. The photos come from real runs. Fig. 3 idealizes the traces and simplifies the code to show the reasoning. The agent can also use a brief probe to estimate the location of a surface from robot pose at first contact. It then uses that geometry to plan a subsequent grasp. Revision ends when the program is accepted as converged or the rollout/time budget runs out. The learned artifact is executable feedback logic. [Illustrative revision and stopping rule](https://arxiv.org/pdf/2610.31841v1#page=3) · [Contact probing](https://arxiv.org/pdf/2610.31841v1#page=4)

In the held-vase test, the force-aware and vision-only programs had already been developed on a stationary vase. The fixed programs were then run with a person moving it. The evaluation measures the fraction of marked area removed and the fraction of time contact was lost. They measure the running program’s response to movement, separate from the number of real trials needed to develop it. [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) · [Development cost](https://arxiv.org/pdf/2610.31841v1#page=7)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · wiping a hand-held vase, ten trials per variant | After development on a stationary vase, unchanged force-aware code removed 93% of the marks versus 21% for vision-only. Contact-loss time was 1.6% versus 55.9%. | [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) |
| Hardware · other transfer and development conditions | The changed object/surface striking task needed two more revisions on average. Developing the door-handle routine required 17 revisions, averaging 10 minutes of reasoning and 3 minutes of robot motion per revision. | [Table IV](https://arxiv.org/pdf/2610.31841v1#page=7) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

The moving vase tests a frozen controller’s ability to correct an observable contact error. The changed striking task tests how quickly a programmer can adapt a controller. These results motivate reporting code edits and repeated executions separately whenever a paper claims physical transfer. [p. 4](https://arxiv.org/pdf/2610.31841v1#page=4) · [p. 5](https://arxiv.org/pdf/2610.31841v1#page=5) · [p. 7](https://arxiv.org/pdf/2610.31841v1#page=7)

### Related Papers

- [How Contact Harness pairs a frozen model with compliant motion](/paper/p/2611.29377/)
- [How ToaSt exposes physical measurements to robot programs](/paper/p/2612.10533/)
- [How Auto-Insert handles abort limits that were never measured](/paper/p/2612.22108/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 카메라에는 도구가 닦는 경로가 보여도 표면에서 떨어졌는지 놓칠 수 있다.
- **기여.** coding agent가 손목 wrench를 측정해 접촉을 탐색하고 동작을 조절하는 프로그램을 작성한다.
- **핵심 설계.** 시행 안에서는 코드가 Cartesian 동작을 조절하고, 시행 사이에는 agent가 힘·상태·영상 이력으로 코드를 수정한다.
- **검증.** 움직이는 꽃병에서 접촉을 잃은 시간 비율이 55.9%에서 1.6%로 줄었다. 조건당 평가 10회다.
- **한계.** 시각 단독 비교군은 코드 작성·디버깅·실행에서 힘 정보를 동시에 제거한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 접촉 중에 도는 안쪽 루프

꽃병 닦기에서 agent는 지시문, 외부 RGB-D 영상, 물체 pose·grasp·경로 계획을 지원하는 기존 코드베이스를 받는다. UR5e와 WSG-50 gripper가 지우개를 집어 꽃병으로 접근할 때 이 함수들을 쓴다. 곡면에 지우개가 계속 닿도록 하는 부분은 agent가 작성해야 한다. 한 시행 동안 호스트의 100 Hz 루프가 로봇 상태와 손목 6축 F/T를 읽어 Cartesian 속도 명령을 갱신한다. 얼룩을 따라 옆으로 이동하면서 실제 표면 하중과 목표 하중의 차이에 맞춰 표면에 수직인 방향의 모션을 조절할 수 있다. 꽃병이 움직이면 다음 control tick의 측정값에 그 변화가 나타난다. 매 tick마다 모델 추론을 기다리지는 않는다. [프로그램 생성과 접촉 제어](https://arxiv.org/pdf/2610.31841v1#page=2) · [움직이는 꽃병 평가](https://arxiv.org/pdf/2610.31841v1#page=5)

### 시행 사이에서 도는 바깥 루프

시행 후 코딩 agent는 시간축이 맞춰진 영상, wrench, 모션 기록을 받는다. 분석 코드를 작성해 육안으로 보이는 작업 누락 구간과 접촉이 끊긴 시점을 대조할 수 있다. 원문의 표면 작업 예에서 처음 코드는 접촉을 잃어도 계속 전진해 처리되지 않은 구간을 남겼다. 수정본은 접촉이 회복될 때까지 전진을 보류한다. Fig. 3은 실제 사진에 이상화한 힘 궤적과 간략화한 코드를 조합해 이 수정 이유를 보여 준다. 다른 과제에서는 짧은 probe 중 처음 접촉한 순간의 로봇 pose로 표면 위치를 추정해 다음 grasp에 활용한다. 프로그램이 수렴했다고 판단하거나 시행·시간 예산이 소진되면 수정을 멈춘다. 이렇게 남는 결과물은 실행 가능한 피드백 코드다. [수정 사례와 종료 기준](https://arxiv.org/pdf/2610.31841v1#page=3) · [접촉으로 기하 보정](https://arxiv.org/pdf/2610.31841v1#page=4)

사람이 들고 움직이는 꽃병 평가는 정지한 꽃병에서 미리 개발한 힘 사용·시각 전용 코드를 고정한 뒤 수행한다. 측정값 하나는 잉크가 지워진 면적 비율이고 다른 하나는 접촉을 잃은 시간 비율이다. 움직임에 대응한 능력을 읽으려면 이 두 값과 프로그램을 만들면서 쓴 실물 시행 수를 구분해야 한다. [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) · [개발 비용](https://arxiv.org/pdf/2610.31841v1#page=7)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · 사람이 움직이는 꽃병 닦기, 조건당 10회 | 정지한 꽃병에서 개발한 코드의 마커 제거율은 힘 사용 93%, 시각 단독 21%였다. 접촉 상실 시간은 각각 1.6%, 55.9%였다. | [Table II](https://arxiv.org/pdf/2610.31841v1#page=5) |
| 실물 · 별도 전이·개발 조건 | 물체·표면을 바꾼 타격 과제에서는 평균 두 번 더 수정했다. 문손잡이 프로그램은 17회 수정했고 수정당 추론 10분, 로봇 동작 3분이 걸렸다. | [Table IV](https://arxiv.org/pdf/2610.31841v1#page=7) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

움직이는 꽃병은 고정한 제어기가 관측 가능한 접촉 오차를 보정하는 시험이다. 타격 과제는 프로그램을 새 조건에 맞게 얼마나 빨리 수정하는지 시험한다. 물리 전이를 평가할 때는 코드 수정 횟수와 고정 코드의 반복 실행을 따로 기록할 이유가 있다. [p. 4](https://arxiv.org/pdf/2610.31841v1#page=4) · [p. 5](https://arxiv.org/pdf/2610.31841v1#page=5) · [p. 7](https://arxiv.org/pdf/2610.31841v1#page=7)

### 관련 논문

- [Contact Harness가 고정된 모델에 유연한 접촉 제어를 결합하는 과정](/paper/p/2611.29377/)
- [ToaSt가 손끝 영상에서 로봇 코드가 읽을 물리량을 구하는 과정](/paper/p/2612.10533/)
- [Auto-Insert가 실측하지 않은 중단 조건을 다루는 방식](/paper/p/2612.22108/)
