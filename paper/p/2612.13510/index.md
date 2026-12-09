---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Contact-Informed Visuomotor Interface: Learning Force-Vision Fusion in Image Space for Contact-Rich Manipulation'
paper_id: arxiv:2612.13510
permalink: /paper/p/2612.13510/
comment_id: paper-2612.13510
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Chenxi Liu
- Haorun Jia
- Guoshai Yang
- Feng Wang
- Chenyu Liu
affiliations:
- Northwestern Polytechnical University
- China University of Geosciences, Wuhan
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13510v1
aliases:
- CIVI
resource_links: []
summary: CIVI renders force and torque history as a residual on RGB for downstream visual policies. π0 success on Weight Sort rose from 44.5% to 79.0%. Its three-task hardware mean went from 51.7% to 71.7%.
summary_ko: CIVI는 힘·토크 이력을 RGB에 잔차로 그려 시각 정책에 전달한다. Weight Sort에서 π0 성공률은 44.5→79.0%, 실물 세 과제 평균은 51.7→71.7%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- topic.robot-learning
- contribution.method
- modality.force-torque
- family.vla
- objective.action-regression
- fusion.gating
featured_tags:
- topic.contact-rich-manipulation
- topic.robot-learning
- contribution.method
- modality.force-torque
conditions:
- label: Physical board wiping, cucumber peeling and switch opening
  source: §4, Table 2
  tags:
  - evalenv.real-robot
  - modelname.pi0
  - modelname.diffusion-policy
  - metric.success-rate
  sensors:
  - - modality.force-torque
    - origin.estimated
    - use.policy-input
- label: ForceBench Weight Sort with aligned comparisons
  source: §4, Table 1
  tags:
  - evalenv.simulation
  - bench.forcebench
  - modelname.pi0
  - modelname.diffusion-policy
  - metric.success-rate
  - fusion.residual-adapter
- label: LIBERO-FT K4/K10 and earlier constrained renderer
  source: §4, Table 1
  tags:
  - evalenv.simulation
  - bench.libero
  - metric.success-rate
  - object.articulated-object
- label: π0 downstream with a frozen renderer
  source: §4, Table 2
  tags:
  - methodrole.proposed-method
  base_model: modelname.pi0
figures:
- image: /paper/p/2612.13510/images/figure-3.webp
  alt:
    en: Follow the wrench history through teacher response alignment and the rendered RGB observation.
    ko: 힘 이력에서 교사의 특징 차이와 RGB 잔차가 만들어지는 경로다.
  caption:
    en: Follow the wrench history through teacher response alignment and the rendered RGB observation.
    ko: 힘 이력에서 교사의 특징 차이와 RGB 잔차가 만들어지는 경로다.
  locator: Figure 3
  source: https://arxiv.org/pdf/2612.13510v1#page=4
- image: /paper/p/2612.13510/images/figure-5.webp
  alt:
    en: Within each camera pair the scene is fixed. The rendered frames carry contact-dependent changes.
    ko: 같은 카메라 장면을 짝지어 접촉에 따라 생기는 렌더링 차이를 읽는다.
  caption:
    en: Within each camera pair the scene is fixed. The rendered frames carry contact-dependent changes.
    ko: 같은 카메라 장면을 짝지어 접촉에 따라 생기는 렌더링 차이를 읽는다.
  locator: Figure 5
  source: https://arxiv.org/pdf/2612.13510v1#page=7
---

## At a Glance

- **Problem.** Visually identical scenes can carry different interaction loads.
- **Contribution.** CIVI renders force and torque history as a residual on RGB for downstream visual policies.
- **Novelty.** The renderer reproduces how a teacher’s features change when the wrench history changes with images and contact switches fixed.
- **Evidence.** π0 success on Weight Sort rose from 44.5% to 79.0%. Its three-task hardware mean went from 51.7% to 71.7%.
- **Limitation.** Renderers are trained per task. Hardware trials used estimated external joint torques and an earlier constrained renderer.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

When an object is lifted in Weight Sort, its appearance need not reveal its load. An action-supervised teacher fuses the visual tokens with a wrench history. The authors substitute an alternative history while holding both images and contact switches constant and measure the teacher feature response. [§3, Fig. 3](https://arxiv.org/pdf/2612.13510v1#page=4)

A student adds a contact-gated residual to the image. Response alignment through a frozen visual encoder and an absolute-context loss supervise that renderer. It is frozen for downstream training within each task. π0 and diffusion policies can then use their usual action objectives on the rendered frames. [§3.2](https://arxiv.org/pdf/2612.13510v1#page=5)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| ForceBench Weight Sort | Over 200 ForceBench Weight Sort scenes, π0 achieved 44.5% on RGB and 79.0% with rendering. The RGB and rendered LoRA checkpoints were at 27,500 and 20,000 training steps, respectively. | [§4 protocol; Table 1 p. 6](https://arxiv.org/pdf/2612.13510v1#page=5) |
| Three physical xArm tasks | Physical xArm trials covered board wiping, cucumber peeling and a switch, 20 attempts per task and condition. On the switch, π0 went from 8/20 to 13/20 and DP from 4/20 to 6/20. The hardware and LIBERO-FT results use the earlier renderer. | [Table 2](https://arxiv.org/pdf/2612.13510v1#page=6) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

A common image interface permits sharing across policies within a task. The experiments do not establish that one frozen renderer transfers across all tasks. [Table 2](https://arxiv.org/pdf/2612.13510v1#page=6)

**Proposed check.** Match training steps, observations and signal processing, then compare an RGB residual against a policy that receives the same force vector directly.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 같아 보이는 RGB 장면에서도 이미 접촉한 하중은 달라질 수 있다.
- **기여.** CIVI는 힘·토크 이력을 RGB에 잔차로 그려 시각 정책에 전달한다.
- **핵심 설계.** 영상과 접촉 스위치를 고정하고 힘 이력만 교체해 생긴 교사 특징의 차이를 학생 렌더러가 재현한다.
- **검증.** Weight Sort에서 π0 성공률은 44.5→79.0%, 실물 세 과제 평균은 51.7→71.7%였다.
- **한계.** 렌더러는 과제별로 학습했다. 실물은 관절에서 추정한 외부 토크와 이전 제약형 렌더러를 사용했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

Weight Sort에서는 같은 이미지라도 들어 올린 무게에 따라 다음 움직임이 달라진다. 먼저 시연 행동을 예측하는 교사가 시각 토큰과 wrench 이력을 융합한다. 같은 장면·접촉 여부에서 다른 이력을 넣어 교사 특징의 변화량을 구한다. [§3, Fig. 3](https://arxiv.org/pdf/2612.13510v1#page=4)

학생은 contact gate가 열릴 때 영상에 잔차를 더한다. 고정된 시각 인코더의 특징 변화가 교사와 맞도록 response alignment와 절대 문맥 손실로 학습한다. 렌더러를 동결한 뒤 과제 안에서 π0나 diffusion policy를 각각 학습한다. 매 정책의 행동 목적함수는 유지된다. [§3.2](https://arxiv.org/pdf/2612.13510v1#page=5)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| ForceBench Weight Sort | ForceBench Weight Sort는 200개 장면에서 π0가 RGB 44.5%, 렌더링 79.0%였다. RGB와 렌더링 조건의 LoRA checkpoint는 각 27,500·20,000 step이었다. | [§4 protocol; Table 1 p. 6](https://arxiv.org/pdf/2612.13510v1#page=5) |
| 실물 xArm 3과제 | 실물 xArm에서 Wipe Board·Peel Cucumber·Open Switch를 각 조건 20회씩 평가했다. 스위치의 π0는 8/20→13/20, DP는 4/20→6/20이었다. 실물과 LIBERO-FT에는 앞선 형태의 렌더러를 썼다. | [Table 2](https://arxiv.org/pdf/2612.13510v1#page=6) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

시각 입력 인터페이스를 유지하는 것과 모든 과제에서 하나의 렌더러를 공유하는 것은 별도의 주장이다. 실물 결과에서 확인한 재사용 범위는 같은 과제의 서로 다른 정책이다. [Table 2](https://arxiv.org/pdf/2612.13510v1#page=6)

**확인 제안.** 같은 관측과 후처리, 같은 학습 step에서 RGB에 힘을 렌더링하는 조건과 힘 벡터를 직접 넣는 조건을 비교한다.
