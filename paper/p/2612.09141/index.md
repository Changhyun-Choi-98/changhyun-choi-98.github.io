---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Explicit Contact Fields: Cross-Sensor Tactile Representation without a Shared Latent Space'
description: "Explicit Contact Fields map tactile sensors to shared physical coordinates. With 64 labeled contacts per new sensor, mean localization error was 0.991 mm on UniTac."
paper_id: arxiv:2612.09141
permalink: /paper/p/2612.09141/
comment_id: paper-2612.09141
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-05'
language: en
comments: true
authors:
- Jingxuan Kang
- Dongyuan Zheng
- Guanqun Cao
affiliations:
- Imperial College London
- University of the West of England Bristol
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09141v1
aliases:
- Explicit Contact Fields
resource_links: []
summary: The common interface is a physically defined two-dimensional contact field. With 64 labeled contacts per held-out sensor on UniTac, ECF averaged 0.991 mm localization error versus 1.287 mm for HTT.
summary_ko: 서로 다른 센서가 같은 접촉 영역에 대해 추정할 수 있는 2D 물리장을 공통 인터페이스로 삼는다. UniTac 네 센서에서 새 센서 라벨 64개로 ECF 접촉 오차는 0.991 mm, HTT는 1.287 mm였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.tactile-sensing
- topic.representation-learning
- contribution.method
- transfer.few-shot-adaptation
featured_tags:
- topic.tactile-sensing
- topic.representation-learning
- contribution.method
- transfer.few-shot-adaptation
conditions:
- label: UniTac held-out sensor models · contact localization with 64 and 256 labels
  source: §IV, Table I
  tags:
  - evalenv.offline-replay
  - unseen.unseen-sensor-model
  - split.sensor-model-split
  - metric.pose-error
  - exposure.few-shot
  sensors:
  - - modality.touch
    - origin.measured
- label: Frozen classifier and sensor-to-sensor signal translation
  source: §IV, Tables II–III
  tags:
  - protocol.offline-evaluation
  - taskgen.classification
  - alignment.cross-sensor
  - adapt.frozen-backbone
figures:
- image: /paper/p/2612.09141/images/figure-1.webp
  alt:
    en: Explicit Contact Fields — A sensor-specific estimator writes to the shared contact field. The renderer maps it back to a sensor domain.
    ko: Explicit Contact Fields · 센서별 estimator가 공통 접촉장을 만들고 renderer가 센서별 관측을 복원한다.
  caption:
    en: A sensor-specific estimator writes to the shared contact field. The renderer maps it back to a sensor domain.
    ko: 센서별 estimator가 공통 접촉장을 만들고 renderer가 센서별 관측을 복원한다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.09141v1#page=2
---

## At a Glance

- **Problem.** A classifier trained on one tactile signal format often fails on a different transducer.
- **Contribution.** The common interface is a physically defined two-dimensional contact field.
- **Novelty.** Each sensor learns an estimator into the shared coordinates and a renderer back to its native signal.
- **Evidence.** With 64 labeled contacts per held-out sensor on UniTac, ECF averaged 0.991 mm localization error versus 1.287 mm for HTT.
- **Limitation.** The offline evaluation assumes comparable contact geometry. It does not measure closed-loop manipulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A few labeled contacts align a new pad's estimator with the field coordinates. A fixed classifier can consume that field, or a second sensor's renderer can synthesize its output. The pipeline avoids requiring paired presses across sensors while retaining the need to register their contact domains. [Fig. 1](https://arxiv.org/pdf/2612.09141v1#page=2)

A common contact domain gives different pads a shared coordinate system. Adapting a new pad still requires an estimator, and recovering its native output requires its renderer. Reporting localization error alongside frozen-classifier accuracy tests whether alignment remains useful for a downstream decision. [pp. 2–3 §III, Fig. 1](https://arxiv.org/pdf/2612.09141v1#page=2)

## Evidence

The paper tested adaptation and signal translation on UniTac, Touch2Touch and GenForce. At 256 labeled contacts ECF averaged 0.825±0.016 mm error and 64.4% frozen-classifier accuracy across four sensors. HTT averaged 1.163±0.023 mm and 52.1%. [pp. 3–5 Tables I–III, Figs. 2–3](https://arxiv.org/pdf/2612.09141v1#page=3)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| UniTac · 64 labels | HTT → ECF, mean location error | 1.287 mm → 0.991 mm | [Table I](https://arxiv.org/pdf/2612.09141v1#page=3) |
| UniTac · 256 labels | HTT → ECF, classifier accuracy | 52.1% → 64.4% | [Table I](https://arxiv.org/pdf/2612.09141v1#page=3) |

## Further Analysis

A spatial field may be underdetermined by one net wrench. Comparing physically different contact patterns with similar net readings would reveal which field components remain identifiable. [pp. 3–5 Tables I–III, Figs. 2–3](https://arxiv.org/pdf/2612.09141v1#page=3)

### Related Papers

- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)
- [Why GelSlim uses two exposures to estimate depth](/paper/p/2610.31334/)
- [How a magnetic whisker measures texture during sliding](/paper/p/2612.07406/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 센서마다 출력 형식이 달라 한 센서의 분류기를 새 센서에 재사용하기 어렵다.
- **기여.** 서로 다른 센서가 같은 접촉 영역에 대해 추정할 수 있는 2D 물리장을 공통 인터페이스로 삼는다.
- **핵심 설계.** 센서별 추정기가 고유 신호를 접촉장으로, 렌더러가 그 장을 다시 센서 신호로 변환한다.
- **검증.** UniTac 네 센서에서 새 센서 라벨 64개로 ECF 접촉 오차는 0.991 mm, HTT는 1.287 mm였다.
- **한계.** 교정 가능한 공통 접촉 좌표가 필요하다. 오프라인 표면 접촉의 성능이 손 제어 성공을 직접 보여 주지는 않는다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

예를 들어 새 패드에서 접촉 위치를 일부 표기하고 고유 신호를 표면 좌표계의 장으로 변환하는 추정기를 맞춘다. 기존 분류기가 이 장을 읽거나, 다른 패드의 렌더러에 입력해 해당 센서의 신호를 예측한다. 같은 물체를 두 센서로 동시에 누른 쌍이 없어도 되는 구성이지만, 각 센서를 공통 영역에 등록할 근거는 필요하다. [Fig. 1](https://arxiv.org/pdf/2612.09141v1#page=2)

센서 하나로 학습한 접촉 공간을 다른 센서의 raw signal과 직접 동일시하지 않는다. 새 센서에는 field를 추정하는 경로가 필요하고, raw 출력을 복원할 때는 해당 센서의 renderer를 쓴다. 위치 오차와 동결 분류기의 정확도를 함께 보면 센서 간 정렬이 어느 downstream task까지 유지되는지 판단할 수 있다. [pp. 2–3 §III, Fig. 1](https://arxiv.org/pdf/2612.09141v1#page=2)

## 검증 결과

UniTac·Touch2Touch·GenForce 오프라인 실험은 센서 적응과 신호 번역을 평가했다. UniTac 라벨 256개 조건에서 오차는 ECF 0.825±0.016 mm, HTT 1.163±0.023 mm였고 동결 분류기 정확도는 64.4%와 52.1%였다. 센서 4종 전체 평균이다. [pp. 3–5 Tables I–III, Figs. 2–3](https://arxiv.org/pdf/2612.09141v1#page=3)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| UniTac 라벨 64개 | HTT → ECF, 평균 위치 오차 | 1.287 mm → 0.991 mm | [Table I](https://arxiv.org/pdf/2612.09141v1#page=3) |
| UniTac 라벨 256개 | HTT → ECF, 분류 정확도 | 52.1% → 64.4% | [Table I](https://arxiv.org/pdf/2612.09141v1#page=3) |

## 추가 분석

실측 순힘·모멘트 하나만으로 조밀한 접촉장이 얼마나 식별 가능한지는 별개다. 같은 wrench를 낼 수 있는 서로 다른 접촉 위치나 분포를 따로 만드는 비교가 그 경계를 밝힌다. [pp. 3–5 Tables I–III, Figs. 2–3](https://arxiv.org/pdf/2612.09141v1#page=3)

### 관련 논문

- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
- [GelSlim이 깊이를 추정할 때 노출이 다른 사진 두 장을 쓰는 이유](/paper/p/2610.31334/)
- [자기식 촉각 센서가 표면을 따라 미끄러지며 질감을 구별하는 원리](/paper/p/2612.07406/)
