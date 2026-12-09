---
layout: paper-brief
nav_exclude: true
section: paper
title: 'One Touch, Two Futures: Counterfactual Evaluation and Calibration for Contact World Models'
paper_id: arxiv:2612.11970
permalink: /paper/p/2612.11970/
comment_id: paper-2612.11970
date: '2026-12-09'
published_on: '2026-12-07'
language: en
comments: true
authors:
- Biswa Sengupta
- Jinhua Wang
affiliations:
- JPMorgan Chase & Co., Forward Deployed Experts
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11970v1
aliases:
- SWAP
resource_links: []
summary: SWAP replays the same target action twice, sharing or resampling the local friction field. The raw ManiSkill readout overstated local information. Rescaling on validation changed the sign of the Stage 1 matched score.
summary_ko: SWAP은 같은 물리 상태에서 표면 마찰을 유지하거나 다시 뽑아 같은 행동을 두 번 재생한다. ManiSkill에서 기본 readout은 국소 정보의 크기를 과대평가했다. 검증 집합에서 크기를 보정하자 Stage 1 matched score의 부호가 바뀌었다.
paper_format: audit
paper_tags:
- domain.robotics
- contribution.audit
- family.world-model
- probe.counterfactual-test
- topic.contact-rich-manipulation
- artifact.evaluation-protocol
featured_tags:
- contribution.audit
- family.world-model
- probe.counterfactual-test
- topic.contact-rich-manipulation
conditions:
- label: ManiSkill 3 simulated drag and push with independent friction redraws
  source: §3, Appendix A Table 1
  tags:
  - evalenv.simulation
  - bench.maniskill3
  - sim.sapien
  - sim.physx
  - probe.counterfactual-test
  - object.rigid-object
  - objective.forward-dynamics
- label: Standard and fresh root groups, post-probe decision reward
  source: Tables 1, 5–7
  tags:
  - evalenv.simulation
  - probe.controlled-ablation
  - exposure.held-out
  - metric.task-score
figures:
- image: /paper/p/2612.11970/images/figure-1.webp
  alt:
    en: Two branches replay one target action. Only one branch keeps the local friction observed by the probe.
    ko: 같은 행동을 재생한 두 분기 중 하나만 이전 접촉의 국소 마찰장을 공유한다.
  caption:
    en: Two branches replay one target action. Only one branch keeps the local friction observed by the probe.
    ko: 같은 행동을 재생한 두 분기 중 하나만 이전 접촉의 국소 마찰장을 공유한다.
  locator: Figure 1
  source: https://arxiv.org/pdf/2612.11970v1#page=2
- image: /paper/p/2612.11970/images/figure-4.webp
  alt:
    en: Raw and rescaled estimates reveal how the size of the inferred contact update affects its score.
    ko: 원시 추정과 재조정한 추정에서 갱신 크기가 점수에 미치는 차이를 읽는다.
  caption:
    en: Raw and rescaled estimates reveal how the size of the inferred contact update affects its score.
    ko: 원시 추정과 재조정한 추정에서 갱신 크기가 점수에 미치는 차이를 읽는다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.11970v1#page=6
---

## At a Glance

- **Problem.** A model can predict the direction of slip yet overweight one touch when forecasting an untried action.
- **Contribution.** SWAP replays the same target action twice, sharing or resampling the local friction field.
- **Novelty.** Bulk mass, center of mass and friction remain fixed. The difference between paired outcomes scores the size of the probability update.
- **Evidence.** The raw ManiSkill readout overstated local information. Rescaling on validation changed the sign of the Stage 1 matched score.
- **Limitation.** The protocol requires independent local-field redraws. Recovery remained weak under the short-correlation shift.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

Drag a block with a capped force and observe slip. Restore the starting state and apply the same target push in two branches. The first retains the material field from the observed drag. The second redraws only that local field. Both record whether the object slides before it tips. [§3, Fig. 1](https://arxiv.org/pdf/2612.11970v1#page=2)

The forecast difference h is scored against the difference between the two outcomes. A squared-magnitude penalty makes an excessive update costly even with the correct sign. Fresh simulated scenes prevent contact-cache carryover between replay branches. [Appendix A, Table 1](https://arxiv.org/pdf/2612.11970v1#page=10)

## Findings

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Simulated local-update calibration | In ManiSkill 3.0.1 with SAPIEN 3.0.3 and PhysX 5.3.1, the Stage 1 raw near-scalar readout scored −0.69 versus +0.36 after validation scaling, in units of 10⁻³. | [Table 1](https://arxiv.org/pdf/2612.11970v1#page=10) |
| Fresh multi-contact control | On fresh Stage 2 groups, carrying the learned bulk belief across contacts changed reward by −0.0007 per episode, interval [−0.0082, 0.0071]. This is a separate decision endpoint from the score after one probe. | [Table 1, live decision value](https://arxiv.org/pdf/2612.11970v1#page=10) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Detecting local evidence and updating by a calibrated amount are independently testable. The paired intervention uses access to friction structure available in the simulator. [Table 1, live decision value](https://arxiv.org/pdf/2612.11970v1#page=10)

**Proposed check.** At matched probe cost, exchange evidence from nearby and distant contact patches. Record forecast calibration alongside the reward of the resulting decision.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 예측가 미끄러짐 방향을 맞혀도 한 번 만져 본 정보가 다음 행동의 성공 가능성을 얼마나 바꿔야 하는지는 틀릴 수 있다.
- **기여.** SWAP은 같은 물리 상태에서 표면 마찰을 유지하거나 다시 뽑아 같은 행동을 두 번 재생한다.
- **핵심 설계.** 질량·무게중심·공통 마찰은 고정하고 국소 마찰장만 바꿔 두 미래의 결과 차이로 확률 갱신을 채점한다.
- **검증.** ManiSkill에서 기본 readout은 국소 정보의 크기를 과대평가했다. 검증 집합에서 크기를 보정하자 Stage 1 matched score의 부호가 바뀌었다.
- **한계.** 시뮬레이터가 국소 마찰을 독립적으로 다시 뽑을 수 있어야 한다. 더 짧은 마찰 상관 길이에서는 회복이 약했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

블록을 정해진 힘으로 당겨 미끄러짐 관측을 얻고 시작 상태로 돌아간다. 가상 푸셔가 같은 위치에서 밀 때 첫 분기는 방금 만진 국소 마찰장을 유지한다. 두 번째는 전체 물성은 같은 채 국소장만 다시 표집한다. 두 결과 모두 미끄러짐이 넘어짐보다 먼저인지 기록한다. [§3, Fig. 1](https://arxiv.org/pdf/2612.11970v1#page=2)

모델의 두 확률 차이 h를 두 결과의 차이와 맞춘다. 기준 점수에서 h의 제곱이 페널티로 들어가므로 방향이 맞아도 과도하게 반영하면 손해다. 시뮬레이터 내부 contact cache가 분기에 남지 않게 장면을 재구성한다. [Appendix A, Table 1](https://arxiv.org/pdf/2612.11970v1#page=10)

## 평가 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 국소 갱신 보정 | ManiSkill 3.0.1·SAPIEN 3.0.3·PhysX 5.3.1의 Stage 1에서 원시 readout 점수는 −0.69, 검증 스케일 적용 후 +0.36이었다(단위 10⁻³). | [Table 1](https://arxiv.org/pdf/2612.11970v1#page=10) |
| 새 조건의 다중 접촉 제어 | 새 Stage 2에서 여러 번 접촉하며 학습한 bulk belief를 이월한 순보상 차이는 에피소드당 −0.0007, 구간 [−0.0082, 0.0071]이었다. 이는 접촉 직후 단일 결정 점수와 별도다. | [Table 1, live decision value](https://arxiv.org/pdf/2612.11970v1#page=10) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

접촉 증거를 검출하는 능력과 보정된 크기로 반영하는 능력을 나누는 평가다. 논문의 차이는 독립적으로 마찰을 조작할 수 있는 통제 환경에 의존한다. [Table 1, live decision value](https://arxiv.org/pdf/2612.11970v1#page=10)

**확인 제안.** 같은 접촉 횟수에서 근거리와 원거리 표면 정보를 교환해 확률 보정 오차와 최종 의사결정 보상을 함께 기록한다.
