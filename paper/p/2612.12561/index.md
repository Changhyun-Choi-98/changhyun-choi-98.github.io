---
layout: paper-brief
nav_exclude: true
section: paper
title: 'HanToken: Compact Visuomotor Policies for Bimanual Dexterous Imitation'
paper_id: arxiv:2612.12561
permalink: /paper/p/2612.12561/
comment_id: paper-2612.12561
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Yanan Zhou
- Zhaoyan Qian
- Zihao Li
- Weiming Zhi
affiliations:
- The University of Sydney
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12561v1
aliases:
- HanToken
resource_links:
- label: Project
  url: https://aus.bot/research/hantoken/
- label: Release guide
  url: https://github.com/YananZHOU5555/HanToken
- label: Bench2Dex checkpoints
  url: https://huggingface.co/B111ue/hantoken-bench2dex
- label: Demonstrations
  url: https://huggingface.co/datasets/B111ue/HanToken-Dataset
summary: HanToken aligns the two hands and predicts short trajectories for individual joints through a shared readout. On five DexJoCo tasks the mean was 55.9% versus 51.3% for Coordi-π. On the assembly task they achieved 4.0% and 7.3%.
summary_ko: HanToken은 양손의 관절을 정렬하고 한 관절의 짧은 미래 궤적을 공통 readout으로 예측한다. DexJoCo 5과제 평균 55.9%, Coordi-π 51.3%였다. 여기에 들어간 조립 과제는 4.0%와 7.3%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- armcount.bimanual
- learning.imitation-learning
- contribution.method
- action.joint-position
- backbone.transformer
featured_tags:
- topic.dexterous-manipulation
- armcount.bimanual
- learning.imitation-learning
- contribution.method
conditions:
- label: Real Nero arms with WujiHand 2, eight bimanual tasks
  source: Figs. 7–8
  tags:
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - armcount.bimanual
  - morphology.five-finger
  - modality.rgb
  - modality.proprioception
  - metric.success-rate
  - object.articulated-object
- label: DexJoCo, task success and fixed-data ablations
  source: Tables I, III–IV
  tags:
  - evalenv.simulation
  - bench.dexjoco
  - metric.success-rate
  - ablation.data-matched
  - eef.dexterous-hand
  - action.joint-position
- label: Bench2Dex ten tasks, held conditions
  source: Tables I, III
  tags:
  - evalenv.simulation
  - bench.bench2dex
  - metric.success-rate
  - eef.dexterous-hand
- label: Public simulated checkpoints and real teleoperation data
  source: Author release guide; Fig. 8
  tags:
  - release.open-weights
  - datasource.robot-demonstrations
  - collectionmethod.teleoperation
  - release.open-data
figures:
- image: /paper/p/2612.12561/images/figure-2.webp
  alt:
    en: One query predicts four future positions of one joint through a shared readout.
    ko: 관절 하나의 미래 위치 네 개가 공통 readout을 통과하는 과정을 보여 준다.
  caption:
    en: One query predicts four future positions of one joint through a shared readout.
    ko: 관절 하나의 미래 위치 네 개가 공통 readout을 통과하는 과정을 보여 준다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.12561v1#page=3
- image: /paper/p/2612.12561/images/figure-7.webp
  alt:
    en: The sequences show intermediate stages. Bars report full success in 20 consecutive trials per method and task.
    ko: 과제의 중간 단계와 각 방법·과제당 연속 20회 전체 성공을 함께 읽는다.
  caption:
    en: The sequences show intermediate stages. Bars report full success in 20 consecutive trials per method and task.
    ko: 과제의 중간 단계와 각 방법·과제당 연속 20회 전체 성공을 함께 읽는다.
  locator: Fig. 7
  source: https://arxiv.org/pdf/2612.12561v1#page=7
---

## At a Glance

- **Problem.** A separate prediction channel for every joint and time step spreads supervision thinly in a small bimanual dataset.
- **Contribution.** HanToken aligns the two hands and predicts short trajectories for individual joints through a shared readout.
- **Novelty.** Tokens keep finger identity, kinematic depth and hand identity, while output weights are shared over four-step joint trajectories.
- **Evidence.** On five DexJoCo tasks the mean was 55.9% versus 51.3% for Coordi-π. On the assembly task they achieved 4.0% and 7.3%.
- **Limitation.** DexJoCo Table I reports the better of two training seeds. The cross-design tests include hands seen during training.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

For a bimanual grasp, left-hand joint order and signs are aligned to the right. Finger identity and kinematic depth identify actuation sites. A transformer reads three camera streams and the robot state and attends to joint and time-block queries. Each arm retains a separate readout. [§IV, Fig. 2](https://arxiv.org/pdf/2612.12561v1#page=3)

Over a 32-step horizon, one hand query predicts four consecutive positions of one joint. Recorded valid joints supervise imitation and passive joints have no independent target. At execution the next chunk starts from newly measured state. Shared output weights therefore still allow the two hands to issue different commands. [§IV-B](https://arxiv.org/pdf/2612.12561v1#page=3)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| DexJoCo fixed-data comparison | DexJoCo used 100 demonstrations per task. In the fixed-data Table III comparison, moving to joint trajectories raised success from 49.0% to 59.3%, and tying left/right weights raised it to 68.3%. Table I gives a separate five-task mean. | [Table III](https://arxiv.org/pdf/2612.12561v1#page=5) |
| Physical latch opening | On the physical box-latch task, which ends by lifting the lid, HanToken reached 65%, GR00T 35%, π0.5 25% and ACT 15%. The paper also distinguishes full completion on Bench2Dex from individual stage completion. | [Fig. 7](https://arxiv.org/pdf/2612.12561v1#page=7) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

The same-data ablations isolate choice of prediction unit and weight sharing. They make this a useful vision-and-joint control baseline in the small-data regime. Any gain from adding fingertip sensing requires its own comparison. [Fig. 7](https://arxiv.org/pdf/2612.12561v1#page=7)

The author release lists simulated checkpoints and Parquet/video files for the eight physical demonstration tasks. The hardware uses two seven-joint Nero arms with WujiHand 2. Full-trial hardware success was 107/160 versus 56/160 for GR00T N1.7. [Release](https://github.com/YananZHOU5555/HanToken)

**Proposed check.** Keep bimanual demonstrations and cameras fixed, toggle left/right sharing in the four-step readout, and report latch opening and synchronized grasping separately.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 양손 시연 수가 작으면 매 관절·매 시점에 따로 둔 행동 출력이 받을 수 있는 감독 신호도 적다.
- **기여.** HanToken은 양손의 관절을 정렬하고 한 관절의 짧은 미래 궤적을 공통 readout으로 예측한다.
- **핵심 설계.** 손가락 ID, 운동학적 깊이와 좌우 손을 token에 남기면서 관절당 네 시점의 출력 가중치를 공유한다.
- **검증.** DexJoCo 5과제 평균 55.9%, Coordi-π 51.3%였다. 여기에 들어간 조립 과제는 4.0%와 7.3%였다.
- **한계.** DexJoCo 표 I은 두 학습 시드 중 나은 값이다. 여러 손 설계 평가에는 학습 중 본 손이 들어간다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

양손으로 같은 물체를 잡을 때 왼손 각도의 방향과 순서를 오른손에 맞추고 각 관절을 손가락·기구학적 깊이로 식별한다. 세 카메라의 특징과 관절 상태를 읽은 transformer가 각 관절·시간 블록의 query에 접근한다. 양팔에는 따로 둔 readout이 있다. [§IV, Fig. 2](https://arxiv.org/pdf/2612.12561v1#page=3)

32단계 horizon에서 손 query 하나는 연속 4개 관절 위치를 예측한다. 기록된 유효 관절 목표로 모방 학습하고, 수동 관절에는 독립 목표를 주지 않는다. 배포 시 새로 관측한 관절 상태를 기준으로 다음 chunk를 읽기 때문에 같은 가중치를 써도 좌우 행동이 달라질 수 있다. [§IV-B](https://arxiv.org/pdf/2612.12561v1#page=3)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| DexJoCo 동일 데이터 비교 | DexJoCo는 과제당 시연 100개를 썼다. 같은 데이터의 표 III에서 단계별 행동을 관절 궤적으로 바꾸자 49.0→59.3%, 좌우 공통 가중치를 추가하자 68.3%였다. 표 I은 별도 5과제 평균이다. | [Table III](https://arxiv.org/pdf/2612.12561v1#page=5) |
| 실물 상자 걸쇠 열기 | 실물에서 양손으로 상자 걸쇠를 풀고 뚜껑을 드는 과제는 HanToken 65%, GR00T 35%, π0.5 25%, ACT 15%였다. Bench2Dex에서 전체 성공과 일부 단계를 끝낸 비율도 구분해 보고했다. | [Fig. 7](https://arxiv.org/pdf/2612.12561v1#page=7) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

같은 시연으로 출력 단위와 가중치 공유를 순차적으로 바꾼 실험이 강점이다. 데이터가 적을 때 사용하기 좋은 시각·관절 기준선이며, 촉각의 추가 이득은 별도 실험이다. [Fig. 7](https://arxiv.org/pdf/2612.12561v1#page=7)

저자 배포본에는 시뮬레이션 체크포인트와 8개 실물 시연 과제의 Parquet·영상이 있다. 실물은 7축 Nero 양팔과 WujiHand 2를 사용했고 전체 성공은 HanToken 107/160, GR00T N1.7 56/160이었다. [공개 자료](https://github.com/YananZHOU5555/HanToken)

**확인 제안.** 양손 시연과 카메라를 고정하고 네 시점 관절 readout의 좌우 공유만 바꿔, 걸쇠 열기와 동시 집기에서 과제별 성공을 비교한다.
