---
layout: paper-brief
nav_exclude: true
section: paper
title: 'DexWAM: Learning General Dexterous World Action Model from Egocentric Human Data'
description: "DexWAM learns video and robot actions from over 50,000 hours of first-person data. Real-time chunking raised flower-spraying success with two Wuji2 hands from 65% to 90%."
paper_id: arxiv:2612.09718
permalink: /paper/p/2612.09718/
comment_id: paper-2612.09718
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-06'
language: en
comments: true
authors:
- Ruowen Zhao
- Rongxu Cui
- Jingrui Pang
- Zuyan Liu
- Jiangfeng Liu
- Jiahui Tian
- Shuhe Huang
- Chengwen Zhang
- Chendong Xiang
- Kai Ma
- Hengkai Tan
- Jun Zhu
affiliations:
- Tsinghua University
- ShengShu
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09718v1
aliases:
- DexWAM
resource_links:
- label: Repository
  url: https://github.com/zhaorw02/DexWAM
- label: Weights
  url: https://huggingface.co/zzzrw/DexWAM
summary: DexWAM learns joint video and action structure from more than 50,000 hours of egocentric data. On physical flower spraying with two Wuji2 hands, synchronous execution scored 65% and training-time real-time chunking scored 90%.
summary_ko: 5만 시간 이상 사람 1인칭 자료에서 영상과 행동의 공통 표현을 학습한다. 실물 Wuji2 양손의 분무 과제에서 동기 실행 65%, 학습 시 실시간 chunking을 포함하면 90%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- family.wam
- contribution.model
- trainstage.pretraining
featured_tags:
- eefmodel.wuji-hand-2
- family.wam
- trainstage.pretraining
- topic.dexterous-manipulation
conditions:
- label: Egocentric human video · camera/hand geometry mapped to common actions
  source: §3
  tags:
  - datasource.human-video
  - cameraview.egocentric
  - trainstage.pretraining
  - objective.velocity-prediction
- label: Tianji Gento Luna and two Wuji2 hands · real five-task comparison
  source: §5.1, Table 1
  tags:
  - methodrole.proposed-method
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - morphology.five-finger
  - armcount.bimanual
  - metric.success-rate
- label: Synchronous versus real-time chunk execution · flower spraying
  source: Appendix, Table 5
  tags:
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - execution.action-chunking
  - execution.asynchronous-inference
  - metric.latency
  - metric.success-rate
- label: DexWAM released model
  source: Author repository and Hugging Face model
  tags:
  - release.open-code
  - release.open-weights
figures:
- image: /paper/p/2612.09718/images/figure-4.webp
  alt:
    en: DexWAM — The video and action experts share information as they denoise future observations and movement.
    ko: DexWAM · 영상과 action expert가 미래 영상과 움직임을 denoise할 때 정보를 주고받는 지점을 보여준다.
  caption:
    en: The video and action experts share information as they denoise future observations and movement.
    ko: 영상과 action expert가 미래 영상과 움직임을 denoise할 때 정보를 주고받는 지점을 보여준다.
  locator: Fig. 4
  source: https://arxiv.org/pdf/2612.09718v1#page=5
---

## At a Glance

- **Problem.** Robot demonstrations are costly, and egocentric human motion differs from the observations of a robot.
- **Contribution.** DexWAM learns joint video and action structure from more than 50,000 hours of egocentric data.
- **Novelty.** Its pipeline filters and retargets human motion, then adapts a video–action model to multiple robot views and chunk timing.
- **Evidence.** On physical flower spraying with two Wuji2 hands, synchronous execution scored 65% and training-time real-time chunking scored 90%.
- **Limitation.** There were 20 rollouts per task. The full pretraining budget is substantial.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The data pipeline selects usable segments, maps arm and hand motion into a shared representation and attaches language supervision. After video pretraining, a Wan2.2-based video expert learns jointly with an action expert. Robot post-training adapts multiple views, drops wrist views, and models the actions already committed while the next chunk is prepared. [Fig. 4](https://arxiv.org/pdf/2612.09718v1#page=5)

Estimated hand motion in human footage supplies action targets. The model jointly denoises future video and action conditioned on observed frames. After robot post-training, a prefix may already be committed while the next chunk is computed. The RTC experiment changes how training or inference accounts for that boundary on the same spraying task and GPU. [pp. 3–7 Figs. 2–5, §3–4](https://arxiv.org/pdf/2612.09718v1#page=5)

## Evidence

The Tianji Gento Luna carried two 20-DoF Wuji2 hands. Five tasks had 150 demonstrations and 20 evaluation rollouts each. Full pretraining yielded 100%, 90%, 45%, 70% and 65% on stacking cups, spraying, flipping a box, grasping test tubes and sorting. On one RTX 5090, flower-spraying time per chunk was 7.00 s synchronous, 3.17 s with inference-time RTC and 2.92 s with training-time RTC. [pp. 7–9 Tables 1–4; p. 13 Table 5; p. 14 Table 6](https://arxiv.org/pdf/2612.09718v1#page=13)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Physical · flower spraying | synchronous → training-time RTC | 65% → 90% | [Table 5](https://arxiv.org/pdf/2612.09718v1#page=13) |
| RTX 5090 · per chunk | synchronous / inference RTC / training RTC | 7.00 / 3.17 / 2.92 s | [Table 5](https://arxiv.org/pdf/2612.09718v1#page=13) |

## Further Analysis

Time per chunk and one forward-pass latency have different denominators. The paper's useful comparison is the three-way execution study on the same task and device. [pp. 7–9 Tables 1–4; p. 13 Table 5; p. 14 Table 6](https://arxiv.org/pdf/2612.09718v1#page=13)

### Related Papers

- [What scaling human video changes for Isaac 0.5](/paper/p/2612.07098/)
- [How Atom-0.5 separates human video from robot control data](/paper/p/2612.15177/)
- [How HWM-0 learns robot actions from human video](/paper/p/2612.24933/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 다지 손 로봇 시연은 비싸고 사람 영상의 자세와 시점은 로봇 관측과 다르다.
- **기여.** 5만 시간 이상 사람 1인칭 자료에서 영상과 행동의 공통 표현을 학습한다.
- **핵심 설계.** 사람 자료를 선별·재표적화하고 비디오·행동을 함께 예측한다. 배포 지연과 손목 시점 차이를 반영하는 후속 학습을 쓴다.
- **검증.** 실물 Wuji2 양손의 분무 과제에서 동기 실행 65%, 학습 시 실시간 chunking을 포함하면 90%였다.
- **한계.** 실물 과제당 평가 20회이고, 5만 시간 규모의 사전학습을 작은 실험에서 그대로 재현하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

사람 영상에서 유효 구간을 걸러 손·팔 동작을 공통 좌표로 옮기고 언어 정보를 붙인다. 영상 사전학습 후 Wan2.2 기반 영상 expert와 행동 expert를 함께 학습하고, 목표 로봇에서 여러 시점과 누락된 손목 카메라를 모사한다. 분무 과제에서는 이전 행동 일부가 계속 실행되는 동안 다음 chunk를 준비하는 조건을 훈련에도 반영한다. [Fig. 4](https://arxiv.org/pdf/2612.09718v1#page=5)

사람 영상에서 추정한 양손 운동을 행동 표적으로 삼고, 관측 영상 일부를 조건으로 미래 영상과 action을 함께 denoise한다. 실물 시점에 맞춘 post-training 뒤에는 다음 chunk를 계산하는 동안 이미 실행할 prefix가 고정돼 있다. RTC 실험은 같은 꽃 분무 과제·GPU에서 이 경계를 훈련 또는 추론 중 처리하는 방식을 바꾼다. [pp. 3–7 Figs. 2–5, §3–4](https://arxiv.org/pdf/2612.09718v1#page=5)

## 검증 결과

Tianji Gento Luna 양팔에 20-DoF Wuji2 두 개를 달고 5개 과제에 각각 시연 150개, 평가 20회를 썼다. full pretraining의 성공률은 컵·분무·상자 뒤집기·시험관 잡기·정리에서 100/90/45/70/65%였다. RTX 5090에서 분무의 chunk당 평균은 동기 7.00초, 추론 시 겹치기 3.17초, 학습 시 반영 2.92초였다. [pp. 7–9 Tables 1–4; p. 13 Table 5; p. 14 Table 6](https://arxiv.org/pdf/2612.09718v1#page=13)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 꽃 분무 | 동기 실행 → 훈련 시 RTC 반영 | 65% → 90% | [Table 5](https://arxiv.org/pdf/2612.09718v1#page=13) |
| RTX 5090의 chunk당 시간 | 동기 / 추론 RTC / 훈련 RTC | 7.00 / 3.17 / 2.92 s | [Table 5](https://arxiv.org/pdf/2612.09718v1#page=13) |

## 추가 분석

chunk당 실행 시간과 단일 정책 순전파 지연을 구분해야 한다. 사용 가능한 비교는 같은 장비·과제에서 동기, 추론 겹치기, 학습 때부터 겹치기를 적용한 세 조건이다. [pp. 7–9 Tables 1–4; p. 13 Table 5; p. 14 Table 6](https://arxiv.org/pdf/2612.09718v1#page=13)

### 관련 논문

- [Isaac 0.5에서 사람 영상의 규모를 늘렸을 때의 변화](/paper/p/2612.07098/)
- [Atom-0.5가 사람 영상과 로봇 시연에서 각각 배우는 정보](/paper/p/2612.15177/)
- [HWM-0가 사람 영상에서 로봇 동작을 학습하는 과정](/paper/p/2612.24933/)
