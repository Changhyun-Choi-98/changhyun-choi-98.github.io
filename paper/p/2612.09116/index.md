---
layout: paper-brief
nav_exclude: true
section: paper
title: 'EvoTac-VLA: Unifying Interaction Foresight and Contact Dynamics Awareness for Visuotactile Manipulation'
description: "EvoTac-VLA combines tactile history with predictions of future contact to guide robot actions. It averaged 77.3% success on five real tasks versus 52% for FTP-1."
paper_id: arxiv:2612.09116
permalink: /paper/p/2612.09116/
comment_id: paper-2612.09116
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-05'
language: en
comments: true
authors:
- Leyang Wang
- Yi Wang
- Jiahang Bai
- Zixuan Huang
- Peili Ma
- Yongda Chen
- Zhihua Hua
- Ruitao Zhang
- Ze Chen
- Erjin Zhou
- Jikai Wang
affiliations:
- University of Science and Technology of China
- Dexmal
- Beijing Institute of Technology
- Shantou University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09116v1
aliases:
- EvoTac-VLA
resource_links:
- label: Project
  url: https://diopwang.github.io/EvoTac-VLA/
summary: EvoTac-VLA conditions action generation on past contact dynamics and predicted future interaction features. On five physical tasks the mean was 77.3% versus 52.0% for FTP-1, including 30/30 versus 25/30 on a toaster button.
summary_ko: 과거 접촉의 변화와 미래 시각·촉각 표현을 함께 이용해 행동을 생성한다. 실물 5과제 30회씩에서 평균 77.3%, FTP-1은 52.0%였다. 토스터 버튼은 각각 30/30과 25/30이었다.
paper_format: method
paper_tags:
- domain.robotics
- topic.tactile-sensing
- topic.contact-rich-manipulation
- contribution.method
- family.vla
featured_tags:
- topic.tactile-sensing
- topic.contact-rich-manipulation
- contribution.method
- family.vla
conditions:
- label: Interaction foresight and contact-dynamics experts · robot evaluation
  source: §3–4, Tables 1, 3
  tags:
  - methodrole.proposed-method
  - adapt.module-addition
  - evalenv.real-robot
  - armcount.single-arm
  - task.button-pressing
  - metric.success-rate
  sensors:
  - - modality.rgb
    - cameraview.wrist-camera
    - use.policy-input
  - - modality.touch
    - sensormodel.xense
    - use.policy-input
  base_model: modelname.ftp-1
- label: FTP-1 · identical hardware tasks
  source: Table 3
  tags:
  - modelname.ftp-1
  - methodrole.baseline
  - evalenv.real-robot
  - metric.success-rate
- label: Six UniVTAC tasks and eight OpenViTac tasks
  source: §4, Tables 1–2
  tags:
  - evalenv.simulation
  - bench.univtac
  - bench.openvitac
  - metric.success-rate
- label: Training supervision for future features and changes in contact force
  source: §3, Figs. 2–3
  tags:
  - stage.training-only
  - signal.3d-force
  - use.training-target
figures:
- image: /paper/p/2612.09116/images/figure-2.webp
  alt:
    en: EvoTac-VLA — The history and foresight paths feed the action expert. Future observations supervise the model during training.
    ko: EvoTac-VLA · 과거 접촉과 미래 특징 예측이 action expert로 들어간다. 실제 미래 관측은 훈련 감독에 사용한다.
  caption:
    en: The history and foresight paths feed the action expert. Future observations supervise the model during training.
    ko: 과거 접촉과 미래 특징 예측이 action expert로 들어간다. 실제 미래 관측은 훈련 감독에 사용한다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.09116v1#page=4
---

## At a Glance

- **Problem.** A current tactile image alone provides weak evidence about force trend or the next contact.
- **Contribution.** EvoTac-VLA conditions action generation on past contact dynamics and predicted future interaction features.
- **Novelty.** Force and force-change targets supervise a tactile-history expert. Action tokens attend to foresight tokens through a one-way attention path.
- **Evidence.** On five physical tasks the mean was 77.3% versus 52.0% for FTP-1, including 30/30 versus 25/30 on a toaster button.
- **Limitation.** The evidence uses optical tactile histories and auxiliary force targets. It leaves force-only multifinger execution open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

During a button press, wrist vision and tactile history indicate how contact is evolving. Frozen V-JEPA2 and AnyTouch2 provide future visual and tactile training targets. At execution the model has current and past inputs. Its action expert reads predicted foresight features during denoising without accessing the actual future. [Fig. 2](https://arxiv.org/pdf/2612.09116v1#page=4)

The action expert can use both the contact history and an estimate of what an interaction will look like next. The informative controls retain the same architecture but repeat the current frame as history or use it as the future target. In the physical button task the future camera and tactile frames are unavailable when the next action is generated. [pp. 3–5 §3, Fig. 2](https://arxiv.org/pdf/2612.09116v1#page=4)

## Evidence

The real setup used a six-axis RealMan RM65-B, wrist camera and Xense G1-WS, with 50 demonstrations per task. On six UniVTAC tasks the mean was 83.50% versus 66.67% for FTP-1. Keeping the architecture while repeating the current frame as history yielded 68.67%; using the current frame as the future target yielded 74.67%. [pp. 5–8 Tables 1–10](https://arxiv.org/pdf/2612.09116v1#page=6)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Five physical tasks · 30 per task | FTP-1 → EvoTac-VLA | 52.0% → 77.3% | [Real-world comparison](https://arxiv.org/pdf/2612.09116v1#page=6) |
| Six UniVTAC tasks | FTP-1 → EvoTac-VLA | 66.67% → 83.50% | [Table 1](https://arxiv.org/pdf/2612.09116v1#page=6) |

## Further Analysis

The architecture-preserving ablations test the information in history and foresight. A matched force-only experiment with shuffled history would address whether the same distinction transfers across sensor representations. [pp. 5–8 Tables 1–10](https://arxiv.org/pdf/2612.09116v1#page=6)

### Related Papers

- [How WiTac combines wrist images with each finger’s tactile history](/paper/p/2611.21057/)
- [How TacInno encodes contact changes that vision misses](/paper/p/2611.26405/)
- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 현재 접촉 영상만으로는 힘이 증가 중인지, 다음 행동이 접촉을 유지할지 알기 어렵다.
- **기여.** 과거 접촉의 변화와 미래 시각·촉각 표현을 함께 이용해 행동을 생성한다.
- **핵심 설계.** 과거 촉각 인코더에는 3D 힘과 변화량을 보조 감독하고, 행동 토큰은 미래 표현을 읽을 수 있도록 단방향 attention을 준다.
- **검증.** 실물 5과제 30회씩에서 평균 77.3%, FTP-1은 52.0%였다. 토스터 버튼은 각각 30/30과 25/30이었다.
- **한계.** 보조 힘 표적과 광학 촉각 이력을 사용한다. 다지 손의 실측 6D 값을 단독 사용한 결과는 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

버튼 누름에서 손목 영상과 촉각 이력을 받아 접촉이 누름 방향으로 진행하는지 나타내는 표현을 만든다. V-JEPA2와 AnyTouch2가 제공하는 미래 영상·촉각 특징은 학습 감독이다. 배포에서는 미래의 실제 프레임을 보지 않고 예측 표현에서 행동 토큰으로 정보를 전달해 행동을 생성한다. [Fig. 2](https://arxiv.org/pdf/2612.09116v1#page=4)

과거 촉각에서 얻은 변화량과 아직 보지 못한 미래 특징의 추정치를 action expert가 함께 사용한다. 감독 신호의 가치를 따지는 가장 직접적인 비교는 같은 모듈을 유지하고 과거 입력을 현재 프레임의 반복으로 바꾸거나, 미래 표적을 현재 프레임으로 바꾸는 것이다. 실제 버튼을 누를 때는 미래 영상 없이 다음 행동을 예측한다. [pp. 3–5 §3, Fig. 2](https://arxiv.org/pdf/2612.09116v1#page=4)

## 검증 결과

실물은 6-DoF RealMan RM65-B, 손목 카메라, Xense G1-WS를 썼고 과제당 시연 50개로 훈련했다. UniVTAC 6과제 평균은 83.50%, FTP-1 66.67%. 구조를 유지하고 과거 촉각 대신 현재 프레임을 반복하면 68.67%, 미래 감독을 현재로 바꾸면 74.67%였다. [pp. 5–8 Tables 1–10](https://arxiv.org/pdf/2612.09116v1#page=6)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 5과제, 과제당 30회 | FTP-1 → EvoTac-VLA | 52.0% → 77.3% | [Real-world comparison](https://arxiv.org/pdf/2612.09116v1#page=6) |
| UniVTAC 6과제 | FTP-1 → EvoTac-VLA | 66.67% → 83.50% | [Table 1](https://arxiv.org/pdf/2612.09116v1#page=6) |

## 추가 분석

과거와 미래 각각의 정보가 중요한지를 구조 고정 비교로 물은 점이 강점이다. 실제 힘만 있을 때도 같은 개선이 나는지는 동일 정책·동일 지연에서 힘 이력을 시간순으로 섞은 대조가 있어야 한다. [pp. 5–8 Tables 1–10](https://arxiv.org/pdf/2612.09116v1#page=6)

### 관련 논문

- [WiTac이 손목 영상과 손가락별 촉각 이력을 결합하는 방법](/paper/p/2611.21057/)
- [TacInno가 시각으로 설명되지 않는 접촉 변화를 부호화하는 방법](/paper/p/2611.26405/)
- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
