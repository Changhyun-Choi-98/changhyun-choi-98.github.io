---
layout: paper-brief
nav_exclude: true
section: paper
title: 'DexFIT: Force Informed Transfer for Dexterous Manipulation using Kinematically Isomorphic Tactile Glove'
description: "DexFIT transfers motion and pressure from a glove to a matching robot hand. Adaptive force control cut the mean time to rotate a bulb from 31.48 to 26.45 seconds."
paper_id: arxiv:2612.10136
permalink: /paper/p/2612.10136/
comment_id: paper-2612.10136
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Jaesung Lee
- Sungwoo Park
- Donghyun Hwang
affiliations:
- Korea Institute of Science and Technology
- Korea University
venue: IEEE/RSJ IROS 2026 (accepted version, PDF p. 1)
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10136v1
aliases:
- DexFIT
resource_links:
- label: Project
  url: https://jaylee00.github.io/Dex-FIT/
- label: Repository
  url: https://github.com/JayLee00/Dex-FIT
summary: An isomorphic wearable glove captures finger motion and pressure for a matching robot hand. With force-informed demonstrations held fixed, adding adaptive control reduced mean completion time from 31.48 to 26.45 seconds. Both settings achieved 5/5 successes.
summary_ko: 로봇 손과 운동학이 같은 장갑으로 연속적인 접촉 압력과 관절 움직임을 모은다. 힘을 반영한 시연을 고정하면 적응 제어 전후 평균 전구 회전 시간은 31.48→26.45초였고 두 조건 모두 5/5회 성공했다.
paper_format: system
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.tactile-sensing
- contribution.hardware
- contribution.system
- collectionmethod.teleoperation
featured_tags:
- topic.dexterous-manipulation
- topic.tactile-sensing
- contribution.hardware
- contribution.system
conditions:
- label: Kinematically matched glove · physical demonstrations
  source: §II–III, Figs. 2, 5
  tags:
  - embodiment.wearable
  - dataunit.trajectory
  - stage.data-collection
  - datasource.human-demonstrations
  sensors:
  - - site.fingertip
    - modality.touch
    - origin.measured
- label: Lightbulb rotation · 300° physical target with a four-finger hand
  source: §IV, Table II
  tags:
  - evalenv.real-robot
  - morphology.four-finger
  - task.in-hand-rotation
  - modelname.diffusion-policy
  - metric.success-rate
  - metric.cycle-time
  sensors:
  - - site.fingertip
    - modality.touch
    - origin.measured
    - use.controller-feedback
figures:
- image: /paper/p/2612.10136/images/comparison.webp
  alt:
    en: DexFIT — The first and third bars hold adaptive control on and change demonstration type. The second and third hold force-informed demonstrations fixed and change adaptive control. All three settings succeeded 5/5 times.
    ko: DexFIT · 첫째·셋째 막대는 적응 제어를 켜고 시연 방식을 바꾼다. 둘째·셋째는 힘 반영 시연을 고정하고 적응 제어를 바꾼다. 세 조건 모두 5/5회 성공했다.
  caption:
    en: The first and third bars hold adaptive control on and change demonstration type. The second and third hold force-informed demonstrations fixed and change adaptive control. All three settings succeeded 5/5 times.
    ko: 첫째·셋째 막대는 적응 제어를 켜고 시연 방식을 바꾼다. 둘째·셋째는 힘 반영 시연을 고정하고 적응 제어를 바꾼다. 세 조건 모두 5/5회 성공했다.
  locator: Table II (author data, redrawn)
  source: https://arxiv.org/pdf/2612.10136v1#page=7
---

## At a Glance

- **Problem.** Copying finger angles omits how the demonstrator increases grip as load rises.
- **Contribution.** An isomorphic wearable glove captures finger motion and pressure for a matching robot hand.
- **Novelty.** During collection pressure adds flexion to the commanded pose. Deployment adds a contact-dependent force adjustment when bulb rotation slows.
- **Evidence.** With force-informed demonstrations held fixed, adding adaptive control reduced mean completion time from 31.48 to 26.45 seconds. Both settings achieved 5/5 successes.
- **Limitation.** The study uses one light-bulb task and few physical trials per condition.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

The glove measures 16 joint coordinates and seven pressure sites on each of three fingertips. The four-finger robot has 15 tactile sites per fingertip. During a demonstration the operator's pressure adds flexion to the recorded commands. A vision-free diffusion policy learns from joint, kinesthetic and contact observations. When rotation slows while fingers remain in contact, a deployment controller adjusts the grasp. [Fig. 5](https://arxiv.org/pdf/2612.10136v1#page=4)

An ArUco marker measures cumulative bulb rotation. The trial succeeds if 300° is reached within 60 seconds. When progress slows despite contact, the adaptive controller can change the grasp. Table II varies both the force content of the demonstrations and the use of corrections at execution, so each comparison must hold the other factor fixed. [pp. 2–5 Figs. 2, 5](https://arxiv.org/pdf/2612.10136v1#page=4)

## Operating Conditions

The real task required 300° of cumulative rotation. Each policy used ten demonstrations. With adaptive force control (AFC) enabled in both conditions, replacing contact-only with force-informed demonstrations reduced time from 41.86 to 26.45 s and energy from 576.3 to 479.9 kJ (36.8% and 16.7%). Holding force-informed demonstrations fixed and enabling AFC reduced time from 31.48 to 26.45 s. All three settings succeeded in 5/5 trials. A policy trained with contact-only demonstrations and no adaptive correction succeeded once in five trials. Table II separates data collection and execution conditions. [pp. 6–7 Tables I–II](https://arxiv.org/pdf/2612.10136v1#page=7)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Physical · 300° rotation | force-informed demonstrations, no adaptive → adaptive | 31.48 s → 26.45 s | [Table II](https://arxiv.org/pdf/2612.10136v1#page=7) |
| Physical · 300° rotation | adaptive control on, contact-only → force-informed demos | 41.86 s → 26.45 s | [Table II](https://arxiv.org/pdf/2612.10136v1#page=7) |

## Further Analysis

All three timed configurations achieved 5/5 successes. Holding initial load and demonstration count fixed, and reporting failure separately from time among successes, would clarify the useful operating range. [pp. 6–7 Tables I–II](https://arxiv.org/pdf/2612.10136v1#page=7)

### Related Papers

- [What TouchScale learns from human hand pressure and video](/paper/p/2610.10288/)
- [How TouchHub transfers glove signals to robot fingertips](/paper/p/2612.07347/)
- [How MT-HOI aligns human motion, touch and first-person video](/paper/p/2612.07365/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람 손의 관절각만 복사하면 물체의 저항이 커질 때 필요한 파지력이 시연에서 빠진다.
- **기여.** 로봇 손과 운동학이 같은 장갑으로 연속적인 접촉 압력과 관절 움직임을 모은다.
- **핵심 설계.** 수집 시 사람 손끝 압력을 로봇의 추가 굽힘 명령으로, 배포 시 회전 저하와 손의 접촉을 추가 힘 제어로 연결한다.
- **검증.** 힘을 반영한 시연을 고정하면 적응 제어 전후 평균 전구 회전 시간은 31.48→26.45초였고 두 조건 모두 5/5회 성공했다.
- **한계.** 전구 한 과제이고 조건당 시행 수가 작다. 일반 다지 손 도구 사용으로의 전이는 미확인이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 구성

16-DoF 장갑의 세 손끝에 각각 7개 압력 소자가 있고, 네 손가락 로봇 손에는 손끝당 15개 taxel이 있다. 전구를 돌릴 때 장갑 압력은 시연의 추가 굽힘 명령을 만든다. 시각 없이 관절·운동감각·접촉을 조건으로 Diffusion Policy를 학습한 뒤, 회전이 느려지고 접촉이 유지되면 제어기가 파지 강도를 조정한다. [Fig. 5](https://arxiv.org/pdf/2612.10136v1#page=4)

회전 과제는 ArUco marker로 전구의 누적 각도를 측정한다. 60초 이내에 300°를 달성했는지가 성공 조건이다. 접촉을 유지했는데 회전이 늦어지면 adaptive controller가 파지를 조정한다. 따라서 시연에서 힘을 기록했는지와 실행 때 보정을 켰는지를 분리해 읽어야 한다. [pp. 2–5 Figs. 2, 5](https://arxiv.org/pdf/2612.10136v1#page=4)

## 실행 조건과 결과

실물 성공은 전구 누적 회전 300°로 정의했다. 조건별 시연은 10개였다. 적응 제어(AFC)를 켠 두 조건에서 접촉 시연을 힘 반영 시연으로 바꾸면 평균 시간은 41.86→26.45초, 에너지는 576.3→479.9 kJ였다(각각 36.8%, 16.7% 감소). 힘 반영 시연을 고정하고 AFC만 켜면 31.48→26.45초였다. 세 조건 모두 5/5회 성공했다. 단순 접촉 시연 10개에서 보정 없는 정책의 성공은 1/5였다. 시연 생성 방식과 실행 제어를 분리한 표 II를 함께 읽어야 한다. [pp. 6–7 Tables I–II](https://arxiv.org/pdf/2612.10136v1#page=7)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 전구 300° 회전 | 힘이 포함된 시연, 적응 제어 끔 → 켬 | 31.48 s → 26.45 s | [Table II](https://arxiv.org/pdf/2612.10136v1#page=7) |
| 실물 전구 300° 회전 | 적응 제어 켬, 접촉 시연 → 힘 반영 시연 | 41.86 s → 26.45 s | [Table II](https://arxiv.org/pdf/2612.10136v1#page=7) |

## 추가 분석

시간 절감에는 이미 성공하는 정책을 더 빠르게 만든 효과가 있다. 같은 초기 부하와 같은 시연 수에서 실패율과 성공 시행의 시간을 따로 비교하는 것이 적절하다. [pp. 6–7 Tables I–II](https://arxiv.org/pdf/2612.10136v1#page=7)

### 관련 논문

- [TouchScale이 사람 손의 압력과 영상에서 학습한 정보](/paper/p/2610.10288/)
- [TouchHub가 장갑에서 받은 촉각 신호를 로봇 손끝에 옮기는 과정](/paper/p/2612.07347/)
- [MT-HOI가 사람 동작과 촉각, 1인칭 영상의 시점을 맞추는 방법](/paper/p/2612.07365/)
