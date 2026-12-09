---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Bridging the Near-Field Blind Spot: Phase-Selective Geometric Guidance for Dexterous VLAs'
paper_id: arxiv:2612.12606
permalink: /paper/p/2612.12606/
comment_id: paper-2612.12606
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Bihui Yin
- Jiayun Li
- Kai Miao
- Yilin Mo
affiliations:
- Tsinghua University
- LingYu Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12606v1
aliases:
- Wrist-dToF VLA
resource_links: []
summary: Wrist direct time-of-flight depth strengthens geometric guidance during close grasps and placements. On three-block stacking, RGB solved 5/20 trials, current depth 11/20, uniform future supervision 13/20 and the full model 16/20.
summary_ko: 손목의 직접 비행시간 거리 센서(dToF)를 가까이서 잡고 놓는 구간에 더 강하게 사용한다. 블록 3단 쌓기에서 RGB 5/20, 현재 depth 11/20, 균일한 미래 지도 13/20, 전체 방법 16/20이었다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- family.vla
- fusion.gating
- contribution.method
- modality.depth
featured_tags:
- topic.dexterous-manipulation
- family.vla
- fusion.gating
- contribution.method
conditions:
- label: Physical three-block stacking, matched 20 trials per variant
  source: Fig. 1, Table I
  tags:
  - evalenv.real-robot
  - eef.dexterous-hand
  - object.occlusion
  - modelname.pi0-5
  - metric.success-rate
  - execution.action-chunking
  - fusion.cross-attention
  - methodrole.proposed-method
  sensors:
  - - site.wrist
    - cameraview.wrist-camera
    - modality.depth
    - origin.measured
    - use.policy-input
  - - cameraview.wrist-camera
    - modality.rgb
    - origin.measured
    - use.policy-input
  base_model: modelname.pi0-5
- label: Gate pretraining and future depth supervision
  source: §III, Fig. 2
  tags:
  - trainstage.pretraining
  - adapt.frozen-backbone
  - fusion.gating
  - annotation.pseudo-label
  - modality.depth
figures:
- image: /paper/p/2612.12606/images/figure-2.webp
  alt:
    en: The depth encoder feeds the action expert, and the future-depth branch supplies training supervision.
    ko: 현재 깊이의 융합과 학습 중 미래 depth 감독 경로를 구분한다.
  caption:
    en: The depth encoder feeds the action expert, and the future-depth branch supplies training supervision.
    ko: 현재 깊이의 융합과 학습 중 미래 depth 감독 경로를 구분한다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.12606v1#page=3
- image: /paper/p/2612.12606/images/figure-3.webp
  alt:
    en: Compare gate activation while the hand approaches, grasps, transports and places the blocks.
    ko: 손이 접근·파지·이동·배치할 때 gate 값이 어떻게 바뀌는지 읽는다.
  caption:
    en: Compare gate activation while the hand approaches, grasps, transports and places the blocks.
    ko: 손이 접근·파지·이동·배치할 때 gate 값이 어떻게 바뀌는지 읽는다.
  locator: Fig. 3
  source: https://arxiv.org/pdf/2612.12606v1#page=5
---

## At a Glance

- **Problem.** At close range the hand can hide the object in wrist RGB and obscure relative distance.
- **Contribution.** Wrist direct time-of-flight depth strengthens geometric guidance during close grasps and placements.
- **Novelty.** A proximity gate initialized on hand-masked depth controls both online fusion and training-only future-depth supervision.
- **Evidence.** On three-block stacking, RGB solved 5/20 trials, current depth 11/20, uniform future supervision 13/20 and the full model 16/20.
- **Limitation.** Hardware evidence covers a preliminary single task. The proposed insertion and generalization evaluations remain future work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A 20-DoF hand appears in its own 42×54 wrist depth map. A proprioception-conditioned mask excludes its footprint from the proximity targets. The learned gate scales a zero-initialized cross-attention residual from the depth encoder to the π0.5 action expert. [§III, Fig. 2](https://arxiv.org/pdf/2612.12606v1#page=3)

During training a future branch predicts depth after the executed action prefix. The gate weights that target. At deployment only current observations and state are required to generate actions. The same gate can downweight depth during free motion and emphasize it close to the stack. [§III-D](https://arxiv.org/pdf/2612.12606v1#page=4)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Physical three-block tower | Every condition used 300 demonstrations, 30,000 training steps and 20 matched trials. Completing the final placement yielded 25%, 55%, 65% and 80% across the four progressive variants. | [Table I](https://arxiv.org/pdf/2612.12606v1#page=5) |
| Time-bounded outcome | Completion within 60 seconds rose from 5% for RGB to 60% for the full system. This metric includes all starts, whereas mean completion time covers successes only. | [§IV, Table I](https://arxiv.org/pdf/2612.12606v1#page=5) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Depth before contact and interaction force after contact carry different information. The transferable design is to make both training supervision and deployed access sensitive to the phase of the task. [§IV, Table I](https://arxiv.org/pdf/2612.12606v1#page=5)

**Proposed check.** Under new block sizes and table heights, compare fixed and learned gates using identical depth input. Separate first-grasp failures from final-placement failures.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손목 RGB에서 손이 물체를 가리면 손과 물체 사이의 거리를 읽기 어렵다.
- **기여.** 손목의 직접 비행시간 거리 센서(dToF)를 가까이서 잡고 놓는 구간에 더 강하게 사용한다.
- **핵심 설계.** 로봇 자신의 손을 가리고 산출한 거리로 gate를 초기화한다. 이 값이 depth 융합과 미래 깊이 지도 보조 손실의 비중을 조절한다.
- **검증.** 블록 3단 쌓기에서 RGB 5/20, 현재 depth 11/20, 균일한 미래 지도 13/20, 전체 방법 16/20이었다.
- **한계.** 한 과제의 예비 실물 검증이다. 논문이 후속으로 제시한 삽입과 추가 일반화 결과는 포함되지 않는다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

20-DoF 손이 블록을 집을 때 손목의 42×54 depth에는 손 자체도 보인다. 관절 상태에 조건을 둔 마스크로 손을 제외하고 거리 순위를 학습한다. gate가 깊이 인코더의 토큰을 π0.5 action expert에 넣는 zero-initialized cross-attention 잔차의 크기를 조절한다. [§III, Fig. 2](https://arxiv.org/pdf/2612.12606v1#page=3)

훈련 때는 실행할 action prefix 직후의 실제 depth를 보조 목표로 사용한다. 배포에서는 그 target 없이 현재 영상·거리와 상태에서 다음 행동을 생성한다. 낮은 gate가 자유 공간에서의 깊이 영향을 줄이고, 스택에 접근하면 같은 회로가 가까운 물체를 강조한다. [§III-D](https://arxiv.org/pdf/2612.12606v1#page=4)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 실물 3단 블록 쌓기 | 모든 조건은 시연 300개, 30,000 step으로 학습하고 일치시킨 조건을 20회 평가했다. 표 I에서 마지막 배치를 완료한 성공률은 25·55·65·80%였다. | [Table I](https://arxiv.org/pdf/2612.12606v1#page=5) |
| 제한 시간 내 완료 | 60초 이내 완료도 RGB 5%에서 전체 방법 60%로 늘었다. 성공 시행만의 소요 시간과 60초 내 전체 성공은 분모가 다르다. | [§IV, Table I](https://arxiv.org/pdf/2612.12606v1#page=5) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

접촉 직전 기하 정보를 얻는 경우와 이미 닿은 물체의 힘을 읽는 경우는 신호가 다르다. 이 비교에서 옮길 만한 부분은 관측 가용성과 단계에 따라 보조 신호를 주는 설계다. [§IV, Table I](https://arxiv.org/pdf/2612.12606v1#page=5)

**확인 제안.** 미지 물체 크기와 테이블 높이에서 동일한 depth 입력으로 고정 gate와 학습 gate를 비교하고, 첫 grasp와 두 번째 placement의 실패를 따로 센다.
