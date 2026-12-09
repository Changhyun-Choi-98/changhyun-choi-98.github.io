---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ViTacDex: Visuo-Tactile Policy Learning for Dexterous In-hand Object Reorientation'
paper_id: arxiv:2612.12760
permalink: /paper/p/2612.12760/
comment_id: paper-2612.12760
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Max Yang
- Wenhao He
- Chenghua Lu
- Yijiong Lin
- David A. W. Barton
- Nathan F. Lepora
affiliations:
- University of Bristol
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12760v1
aliases:
- ViTacDex
resource_links:
- label: Project
  url: https://he-relier.github.io/ViTacDex/
summary: ViTacDex learns to rotate objects toward successive axis–angle targets using vision, touch and proprioception. On a physical cube, mean targets reached in a 20-second episode rose from 1.69 with vision to 2.81 with vision and touch. The thin box stayed at 1.75.
summary_ko: ViTacDex는 축·각도로 지정한 다음 회전 목표를 위해 시각·촉각·관절 관측을 쓰는 정책을 학습한다. 실물 큐브에서 20초 동안 도달한 평균 회전 목표 수는 vision 1.69, vision+touch 2.81이었다. 얇은 상자는 두 조건 모두 1.75였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.tactile-sensing
- transfer.sim-to-real
- contribution.method
- transfer.distillation
- artifact.policy
featured_tags:
- topic.dexterous-manipulation
- topic.tactile-sensing
- transfer.sim-to-real
- contribution.method
conditions:
- label: Allegro hardware rotation under varying observability
  source: Fig. 3, Table III, Appendix G
  tags:
  - evalenv.real-robot
  - eefmodel.allegro-hand
  - morphology.four-finger
  - task.in-hand-rotation
  - modality.depth
  - modality.proprioception
  - object.occlusion
  - scenario.in-hand
  - metric.task-score
  sensors:
  - - site.fingertip
    - sensormodel.digitac
    - sensor.optical-tactile
    - modality.touch
    - origin.measured
    - signal.tactile-rgb
  - - site.fingertip
    - signal.contact-pose
    - origin.estimated
    - use.policy-input
  - - site.wrist
    - modality.rgb-d
    - cameraview.wrist-camera
    - origin.measured
    - use.policy-input
- label: Isaac Gym privileged teacher and observable student
  source: Figs. 2, 6, Tables I–II
  tags:
  - evalenv.simulation
  - eefmodel.allegro-hand
  - task.in-hand-rotation
  - trainstage.pretraining
  - transfer.distillation
  - ablation.without-touch
  - ablation.with-touch
  - object.occlusion
figures:
- image: /paper/p/2612.12760/images/figure-2.webp
  alt:
    en: The teacher receives privileged shape and contact. The student has access to deployable observations.
    ko: 교사에게만 주는 물체 형상·접촉과 학생이 읽는 관측을 구분한다.
  caption:
    en: The teacher receives privileged shape and contact. The student has access to deployable observations.
    ko: 교사에게만 주는 물체 형상·접촉과 학생이 읽는 관측을 구분한다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.12760v1#page=4
- image: /paper/p/2612.12760/images/figure-8.webp
  alt:
    en: Rows show observed reorientation, visual disturbance and objects that defeat pose tracking.
    ko: 행마다 실물 회전, 시야 교란, 자세 추적이 어려운 물체 사례를 보여 준다.
  caption:
    en: Rows show observed reorientation, visual disturbance and objects that defeat pose tracking.
    ko: 행마다 실물 회전, 시야 교란, 자세 추적이 어려운 물체 사례를 보여 준다.
  locator: Figure 8
  source: https://arxiv.org/pdf/2612.12760v1#page=11
---

## At a Glance

- **Problem.** A wrist camera loses the object behind fingers, while fingertip contact alone leaves the desired global orientation ambiguous.
- **Contribution.** ViTacDex learns to rotate objects toward successive axis–angle targets using vision, touch and proprioception.
- **Novelty.** An Isaac Gym teacher sees object geometry and contact. The student imitates its actions using partial point clouds, intermittent pose estimates and fingertip features.
- **Evidence.** On a physical cube, mean targets reached in a 20-second episode rose from 1.69 with vision to 2.81 with vision and touch. The thin box stayed at 1.75.
- **Limitation.** The four fingertips supply contact angles and estimated force magnitude. Missing pose information can leave exact target attainment ambiguous.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

For a palm-down cube rotation, a wrist RealSense D405 supplies a partial cloud and object pose. A CNN for each modified DigiTac fingertip estimates two contact angles and force components. Calibration presses used robot pose and an instrumented surface with an ATI sensor. The policy consumes features including force magnitude and binary contact. [§IV, Fig. 3](https://arxiv.org/pdf/2612.12760v1#page=7)

A privileged teacher trains on more than 200 simulated objects. The student learns its joint actions under occlusion and interrupted tracking. On the 16-DoF Allegro hand, fused vision, touch and proprioception produce incremental joint targets at 20 Hz. A stuck or dropped object ends the trial. [§III, Fig. 2](https://arxiv.org/pdf/2612.12760v1#page=4)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Physical reorientation | On hardware, cube CSA was 1.69±0.8 with vision and 2.81±0.9 with vision and touch. The container went from 3.69 to 3.38 and the thin box stayed at 1.75. CSA counts successive goals reached in an episode. | [Table III](https://arxiv.org/pdf/2612.12760v1#page=10) |
| Matched simulated occlusion | Simulation Table II removes pose alone or both pose and point cloud. Under full occlusion the visuotactile policy approaches the tactile-only policy. The object-specific hardware comparison helps interpret when that complementarity pays off. | [Table II](https://arxiv.org/pdf/2612.12760v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

The calibrated fingertip features differ from a measured six-axis fingertip wrench. The transferable design is to stratify by visual availability and retain object-level outcomes when estimating the value of touch. [Table II](https://arxiv.org/pdf/2612.12760v1#page=9)

The project illustrates the research setup. An executable policy and a weights file could not be identified through the linked author pages on 9 December 2026. [Release](https://he-relier.github.io/ViTacDex/)

**Proposed check.** Hold object and initial pose fixed. Intervene on fingertip input under normal vision, failed pose tracking and complete occlusion, then measure goals reached and drops.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손가락이 물체를 가리면 손목 카메라가 자세를 놓치고, 손끝 접촉만으로는 목표 방향을 알기 어렵다.
- **기여.** ViTacDex는 축·각도로 지정한 다음 회전 목표를 위해 시각·촉각·관절 관측을 쓰는 정책을 학습한다.
- **핵심 설계.** Isaac Gym에서 물체 형상과 접촉을 보는 교사를 만들고, 부분 점군·가끔만 보이는 자세·손끝 특징으로 교사 행동을 모방한다.
- **검증.** 실물 큐브에서 20초 동안 도달한 평균 회전 목표 수는 vision 1.69, vision+touch 2.81이었다. 얇은 상자는 두 조건 모두 1.75였다.
- **한계.** 실물 정책은 네 손끝의 접촉각과 추정 힘 크기를 쓴다. 자세가 보이지 않을 때 정확한 목표 도달을 판단하는 데 제약이 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

큐브를 손바닥 아래에서 돌릴 때 손목 RealSense D405가 부분 점군과 자세를 낸다. 네 손끝의 개조형 DigiTac마다 CNN이 영상에서 접촉각 두 개와 힘 성분을 추정한다. 별도의 평면 접촉 장치에서 로봇 자세와 ATI 하중으로 보정했고, 정책에는 힘 크기와 접촉 여부 등을 입력한다. [§IV, Fig. 3](https://arxiv.org/pdf/2612.12760v1#page=7)

200종 이상 물체로 만든 교사의 관절 행동을 학생이 따라 배운다. 시뮬레이션에서 가림과 추적 중단을 섞고, 실물에서는 학생이 시각, 접촉, 16개 관절 상태를 결합해 20 Hz로 관절 위치 증분을 출력한다. 물체가 떨어지거나 끼이면 에피소드를 종료한다. [§III, Fig. 2](https://arxiv.org/pdf/2612.12760v1#page=4)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 실물 손안 회전 | 실물 Allegro에서 큐브는 시각만 1.69±0.8개, 시각·촉각 2.81±0.9개였다. 용기는 3.69→3.38, 얇은 상자는 1.75→1.75였다. CSA는 한 시행에서 연속 달성한 목표 수다. | [Table III](https://arxiv.org/pdf/2612.12760v1#page=10) |
| 시뮬레이션 시야 가림 | 시뮬레이션 표 II는 자세만 지운 조건과 자세·점군을 모두 가린 조건을 따로 평가한다. 완전 가림에서는 visuotactile 정책이 tactile-only에 근접한다. 실물 표의 물체별 편차도 센서가 언제 도움이 되는지 해석하는 근거다. | [Table II](https://arxiv.org/pdf/2612.12760v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

실물에서 손끝별 6D wrench를 바로 읽은 실험으로 인용하기 어렵다. 카메라 가용성을 나눈 평가와 물체별 차이를 함께 보고하는 절차는 다른 센서에도 옮길 수 있다. [Table II](https://arxiv.org/pdf/2612.12760v1#page=9)

프로젝트 페이지에서 연구 구성을 확인했다. 2026년 12월 9일 저자 링크에서는 실행 가능한 정책과 가중치 파일을 확인하지 못했다. [공개 자료](https://he-relier.github.io/ViTacDex/)

**확인 제안.** 물체와 초기 자세를 맞춘 뒤 정상 시야·자세 추적 실패·전체 가림에서 손끝 신호를 각각 개입하고, 연속 도달 수와 낙하율을 기록한다.
