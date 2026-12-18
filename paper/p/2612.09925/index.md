---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ConAct: Contact as Action for Multi-Fingered Robot Hand Policies from Human Videos'
description: "ConAct learns finger contact cues from human video. With 10% of the teleoperation data, success on three real tasks reached 41.7% versus 17.2% for VITRA."
paper_id: arxiv:2612.09925
permalink: /paper/p/2612.09925/
comment_id: paper-2612.09925
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-06'
language: en
comments: true
authors:
- Beomjun Kim
- Seong Hyeon Park
- Seunghoon Sim
- Seungjun Moon
- Jinwoo Shin
affiliations:
- KAIST
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09925v1
aliases:
- ConAct
resource_links:
- label: Project
  url: https://beomjun02.github.io/conact
summary: ConAct adds a graded contact target to the shared 3D hand-point action space. On three real tasks with two Wuji Hand 2 hands and 10% of the teleoperation pool, average success reached 41.7% versus 17.2% for VITRA.
summary_ko: 사람과 로봇이 공유하는 손의 3D 점마다 접촉 강도를 행동으로 추가한다. 양손 Wuji의 세 과제에서 원격 시연 10% 조건 평균은 VITRA 17.2%에서 ConAct 41.7%로 높아졌다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.contact-rich-manipulation
- contribution.method
- family.vla
featured_tags:
- eefmodel.wuji-hand
- family.vla
- topic.contact-rich-manipulation
conditions:
- label: Egocentric human hand points and automatically derived contact targets
  source: §3, Fig. 2
  tags:
  - datasource.human-video
  - annotation.contact-label
  - annotation.pseudo-label
  - use.training-target
  - trainstage.pretraining
- label: RB-Y1 · two Wuji Hand 2 hands · graded contact used in IK
  source: §4, Tables 1–3
  tags:
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - eef.dexterous-hand
  - morphology.five-finger
  - armcount.bimanual
  - control.position-control
  - action.joint-position
  - metric.success-rate
- label: VITRA · same demonstrations and physical tasks
  source: Table 1
  tags:
  - methodrole.baseline
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - metric.success-rate
figures:
- image: /paper/p/2612.09925/images/figure-2.webp
  alt:
    en: ConAct — Left to right, hand and contact targets extracted from human footage become predictions and then robot joint commands.
    ko: ConAct · 사람 영상에서 추출한 손 점과 contact target이 로봇의 관절 명령으로 연결되는 과정을 왼쪽부터 읽는다.
  caption:
    en: Left to right, hand and contact targets extracted from human footage become predictions and then robot joint commands.
    ko: 사람 영상에서 추출한 손 점과 contact target이 로봇의 관절 명령으로 연결되는 과정을 왼쪽부터 읽는다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.09925v1#page=4
---

## At a Glance

- **Problem.** Human video shows hand motion but does not directly measure pressing force.
- **Contribution.** ConAct adds a graded contact target to the shared 3D hand-point action space.
- **Novelty.** It automatically labels contact in roughly one million egocentric episodes. Predicted intensity changes target displacement and inverse-kinematics weights.
- **Evidence.** On three real tasks with two Wuji Hand 2 hands and 10% of the teleoperation pool, average success reached 41.7% versus 17.2% for VITRA.
- **Limitation.** The intensity is a proxy. An external contact that differs from the prediction is not sensed at inference.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A human pick supplies hand points and automatically inferred contact targets. A policy learns point trajectories and contact intensity, then adapts using a smaller robot demonstration set. On the robot, a predicted contact moves the desired fingertip point and affects its weight in inverse kinematics. The controller issues a joint command without measuring fingertip force. [Fig. 2](https://arxiv.org/pdf/2612.09925v1#page=4)

The input to the contact head is detached, and its loss is masked for clips without contact labels. This separates the supervision on contact intensity from learning the hand-point trajectory. At deployment the intensity changes the target position and the IK weight. Unexpected slip or reaction force need not be represented in the predicted intensity. [pp. 4–7 Figs. 2–3, Eq. 3](https://arxiv.org/pdf/2612.09925v1#page=4)

## Evidence

The RB-Y1 carried two 20-DoF Wuji Hand 2 hands. The 10% condition used 20 teleoperated demonstrations in total. With the full data, VITRA reached 64.1% and ConAct 72.4%. For low-data pick and place, graded closure achieved 56.3%, binary closure 43.8%, and the same fixed offset at every step 18.8%. [pp. 8–9 Tables 1–3; pp. 19–22 Tables 4–10](https://arxiv.org/pdf/2612.09925v1#page=8)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Three real tasks · 20 demos | VITRA → ConAct | 17.2% → 41.7% | [Table 1](https://arxiv.org/pdf/2612.09925v1#page=8) |
| Three real tasks · 200 demos | VITRA → ConAct | 64.1% → 72.4% | [Table 1](https://arxiv.org/pdf/2612.09925v1#page=8) |

## Further Analysis

Unexpected slip can separate intended contact from measured contact. Holding the predicted action fixed while adding a sensed correction would test whether those two sources are complementary. [pp. 8–9 Tables 1–3; pp. 19–22 Tables 4–10](https://arxiv.org/pdf/2612.09925v1#page=8)

### Related Papers

- [How TouchWAM aligns human and robot motion with tactile signals](/paper/p/2612.09653/)
- [What TouchScale learns from human hand pressure and video](/paper/p/2610.10288/)
- [How DexWAM learns from first-person video and robot actions](/paper/p/2612.09718/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람 영상은 손의 경로를 보여 주지만 얼마만큼 눌렀는지 직접 측정하지 않는다.
- **기여.** 사람과 로봇이 공유하는 손의 3D 점마다 접촉 강도를 행동으로 추가한다.
- **핵심 설계.** 약 100만 사람 영상 에피소드에 접촉 대리 라벨을 자동 생성하고, 예측 강도로 IK 목표와 가중치를 바꾼다.
- **검증.** 양손 Wuji의 세 과제에서 원격 시연 10% 조건 평균은 VITRA 17.2%에서 ConAct 41.7%로 높아졌다.
- **한계.** 접촉 강도는 계측 힘이 아니다. 추론 시 외력을 측정하지 않아 예기치 않은 접촉을 직접 관측할 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

물체를 집는 영상에서 손의 3D 점과 물체의 관계로 점별 접촉 라벨을 만든다. 사람 자료로 점 궤적과 강도를 학습한 뒤 소량의 로봇 시연으로 적응한다. 배포 시 손가락 점이 물체를 눌러야 한다고 예측하면 목표점을 이동시키고 IK가 그 점을 더 잘 따라가도록 한다. 이 과정은 촉각 센서 피드백을 요구하지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.09925v1#page=4)

접촉 head의 입력에서는 gradient를 끊고 접촉 라벨이 없는 자료에서는 해당 loss를 가린다. 이 때문에 손 점의 궤적을 학습하는 경로와 접촉 강도를 예측하는 경로를 구분해 볼 수 있다. 배포 때 predicted intensity로 목표점과 IK 가중치를 바꾼다. 실제 미끄러짐이나 물체의 반력은 그 값에 자동으로 반영되지 않는다. [pp. 4–7 Figs. 2–3, Eq. 3](https://arxiv.org/pdf/2612.09925v1#page=4)

## 검증 결과

RB-Y1에 20-DoF Wuji Hand 두 개를 달았다. 10%는 세 과제를 합쳐 원격 시연 20개다. 전체 자료 조건에서도 VITRA 64.1%, ConAct 72.4%였다. Pick & Place 10% 조건에서는 graded intensity 56.3%, binary 43.8%, 항상 같은 offset 18.8%였다. [pp. 8–9 Tables 1–3; pp. 19–22 Tables 4–10](https://arxiv.org/pdf/2612.09925v1#page=8)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 3과제, 시연 총 20개 | VITRA → ConAct | 17.2% → 41.7% | [Table 1](https://arxiv.org/pdf/2612.09925v1#page=8) |
| 실물 3과제, 시연 총 200개 | VITRA → ConAct | 64.1% → 72.4% | [Table 1](https://arxiv.org/pdf/2612.09925v1#page=8) |

## 추가 분석

예측 접촉과 실제로 측정한 접촉은 물체가 미끄러질 때 서로 다를 수 있다. 같은 시점에서 예측을 고정하고 감각 피드백만 추가하는 비교가 두 정보의 상보성을 시험한다. [pp. 8–9 Tables 1–3; pp. 19–22 Tables 4–10](https://arxiv.org/pdf/2612.09925v1#page=8)

### 관련 논문

- [TouchWAM이 사람과 로봇의 동작을 촉각 신호에 맞추는 과정](/paper/p/2612.09653/)
- [TouchScale이 사람 손의 압력과 영상에서 학습한 정보](/paper/p/2610.10288/)
- [DexWAM이 1인칭 영상과 로봇 행동에서 배우는 방법](/paper/p/2612.09718/)
