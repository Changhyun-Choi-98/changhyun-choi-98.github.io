---
layout: paper-brief
nav_exclude: true
section: paper
title: 'THING: Driving Frozen Vision-Based Robot Policies by Active Touch'
description: "THING turns touch into visual tokens for a frozen robot policy. In simulation it retrieved occluded, unseen objects in 25 of 40 trials versus 8 for FingerSLAM."
paper_id: arxiv:2612.09138
permalink: /paper/p/2612.09138/
comment_id: paper-2612.09138
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-05'
language: en
comments: true
authors:
- Shahram Najam Syed
- Arthur Jakobsson
- Chien Erh Lin
- Prayuj Sachdev
- Jeffrey Ichnowski
affiliations:
- Carnegie Mellon University
- Amazon Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09138v1
aliases:
- THING
resource_links: []
summary: THING uses active touch to reconstruct inputs for that policy's visual-token interface. Given unlabeled object locations in four occluded retrieval scenes, THING achieved 35/40 on familiar objects and 25/40 on held-out instances, versus 21/40 and 8/40 for FingerSLAM.
summary_ko: 능동 접촉에서 얻은 물체 상태를 기존 시각 정책의 토큰으로 되돌린다. 네 가림 장면에서 물체 위치만 알려 준 조건의 익숙한 물체 회수 35/40, 미지 개체 25/40이었고 FingerSLAM은 21/40, 8/40이었다.
paper_format: method
paper_tags:
- domain.robotics
- topic.tactile-sensing
- topic.robot-manipulation
- contribution.method
- adapt.frozen-backbone
featured_tags:
- topic.tactile-sensing
- topic.robot-manipulation
- contribution.method
- adapt.frozen-backbone
conditions:
- label: Frozen visuomotor policies and simulated active touch
  source: §IV–V, Tables I–III
  tags:
  - evalenv.simulation
  - bench.libero
  - bench.meta-world
  - ablation.frozen-policy
  - object.occlusion
  - metric.success-rate
  sensors:
  - - modality.touch
    - origin.simulated
    - use.policy-input
- label: Four retrieval scenes · familiar versus held-out instances
  source: Tables IV–VI
  tags:
  - evalenv.simulation
  - unseen.unseen-object
  - object.occlusion
  - metric.success-rate
  - task.grasping
figures:
- image: /paper/p/2612.09138/images/figure-2.webp
  alt:
    en: THING — Read from active contacts to estimated scene tokens and the input of the frozen controller.
    ko: THING · 능동 접촉이 추정한 scene token을 거쳐 동결 controller의 입력에 이르는 경로다.
  caption:
    en: Read from active contacts to estimated scene tokens and the input of the frozen controller.
    ko: 능동 접촉이 추정한 scene token을 거쳐 동결 controller의 입력에 이르는 경로다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.09138v1#page=5
---

## At a Glance

- **Problem.** A frozen camera policy loses its object evidence under occlusion.
- **Contribution.** THING uses active touch to reconstruct inputs for that policy's visual-token interface.
- **Novelty.** A shape-and-pose belief guides the next contact. A renderer inserts and refines visual tokens associated with the closest training shape.
- **Evidence.** Given unlabeled object locations in four occluded retrieval scenes, THING achieved 35/40 on familiar objects and 25/40 on held-out instances, versus 21/40 and 8/40 for FingerSLAM.
- **Limitation.** The experiments are simulated. Touch can merge adjacent objects or miss properties such as printed labels.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

In a hidden drawer the system updates object-specific shape and planar pose from successive contacts. It selects the next informative contact until a confidence rule fires or its budget expires. It retrieves a training shape, composes its tokens at the estimated pose, then supplies the refined tokens to the unchanged controller. Meshes, contacts, rendered scenes and names supervise the interface without task demonstrations. [Fig. 2](https://arxiv.org/pdf/2612.09138v1#page=5)

Each extra touch can reduce uncertainty about shape and pose, at the cost of exploration. In retrieval the system stops exploration within its budget, composes a representation for the named object and hands control to the frozen policy. Separately scoring familiar and held-out object instances reveals how much it benefits from its shape prior. [pp. 3–7 §IV–V, Fig. 2](https://arxiv.org/pdf/2612.09138v1#page=5)

## Evidence

Across 21 frozen policies, vision denial yielded 0.2–2.8% success. Active touch recovered 47–70% of each policy's full-vision rate. On the four retrieval scenes a tap lattice without supplied object locations retrieved 34/40 familiar objects and 27/40 held-out instances. [pp. 7–10 Tables I–VI](https://arxiv.org/pdf/2612.09138v1#page=10)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Four scenes · familiar instances | FingerSLAM → THING (locations supplied) | 21/40 → 35/40 | [Retrieval evaluation](https://arxiv.org/pdf/2612.09138v1#page=10) |
| Four scenes · held-out instances | FingerSLAM → THING (locations supplied) | 8/40 → 25/40 | [Retrieval evaluation](https://arxiv.org/pdf/2612.09138v1#page=10) |

## Further Analysis

A retrieval curve against contact budget would show when shape recovery pays for its exploration time. The authors suggest that mixed contacts in the crowded drawer can merge two objects, an explanation they did not test. [pp. 7–10 Tables I–VI](https://arxiv.org/pdf/2612.09138v1#page=10)

### Related Papers

- [How SeeingTouch makes fingertip contact visible to a camera](/paper/p/2612.06044/)
- [How CIVI renders force measurements as image changes](/paper/p/2612.13510/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체가 가려지면 이미 학습한 시각 정책이 그 물체에 관한 정보를 잃는다.
- **기여.** 능동 접촉에서 얻은 물체 상태를 기존 시각 정책의 토큰으로 되돌린다.
- **핵심 설계.** 물체별 형상·평면 자세 불확실성을 갱신하고 정보 이득으로 다음 접촉을 선택한 뒤 가장 유사한 학습 형상의 시각 토큰을 합성한다.
- **검증.** 네 가림 장면에서 물체 위치만 알려 준 조건의 익숙한 물체 회수 35/40, 미지 개체 25/40이었고 FingerSLAM은 21/40, 8/40이었다.
- **한계.** 시뮬레이션 탐색이다. 붙어 있는 물체는 하나로 묶일 수 있으며 색·인쇄는 접촉으로 식별하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

가려진 서랍에서 손끝 관측과 접촉 위치·wrench로 후보 물체의 형상과 평면 자세 분포를 갱신한다. 추가 접촉의 예상 정보량을 비교해 탐색하다가 목표가 충분히 분리되거나 예산이 끝나면, 추정한 위치에 물체 토큰을 합성해 동결 정책으로 전달한다. 인터페이스 학습에는 메시·접촉·렌더링·범주명이 쓰이고 대상 과제 시연은 쓰지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.09138v1#page=5)

접촉을 늘릴수록 shape와 pose 가설을 좁힐 수 있지만, 각 탐색 접촉에는 rollout 예산이 든다. 관측이 가려진 retrieval에서는 정해진 예산 안에서 탐색을 끝내고 물체 이름에 맞는 표현을 합성해 동결 policy를 실행한다. 익숙한 물체와 보류한 개체를 별도로 채점해 외형 사전지식의 영향을 살핀다. [pp. 3–7 §IV–V, Fig. 2](https://arxiv.org/pdf/2612.09138v1#page=5)

## 검증 결과

LIBERO 등에서 21개 고정 정책의 가림 상태 성공률은 0.2–2.8%였다. 촉각 토큰이 회복한 것은 각 정책의 *정상 시야 성공률 대비* 47–70%다. 위치를 주지 않고 격자로 시작한 네 장면 회수에서는 익숙한 물체 34/40, 미지 개체 27/40이었다. [pp. 7–10 Tables I–VI](https://arxiv.org/pdf/2612.09138v1#page=10)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 4개 장면, 익숙한 개체 | FingerSLAM → THING (물체 위치 제공) | 21/40 → 35/40 | [Retrieval evaluation](https://arxiv.org/pdf/2612.09138v1#page=10) |
| 같은 장면, 보류 개체 | FingerSLAM → THING (물체 위치 제공) | 8/40 → 25/40 | [Retrieval evaluation](https://arxiv.org/pdf/2612.09138v1#page=10) |

## 추가 분석

새 물체 회수율과 탐색 비용을 함께 보면 제한된 접촉 예산에서 형상 복원이 유용한지 판단할 수 있다. 밀집 서랍의 실패는 별개 물체의 접촉을 한 물체로 묶었을 가능성이 있지만 저자가 검증하지 않았다. [pp. 7–10 Tables I–VI](https://arxiv.org/pdf/2612.09138v1#page=10)

### 관련 논문

- [SeeingTouch가 손끝 접촉을 카메라로 볼 수 있게 만드는 방법](/paper/p/2612.06044/)
- [CIVI가 힘 측정값을 카메라 영상의 변화로 표현하는 방법](/paper/p/2612.13510/)
