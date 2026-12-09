---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation'
paper_id: arxiv:2612.13532
permalink: /paper/p/2612.13532/
comment_id: paper-2612.13532
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Moyang Liu
- Chen Gao
- Yuhang Zheng
- Yujie Zang
- Qingda Hu
- Yupeng Zheng
- Yizhou Hong
- Zhiwei Yang
- Shuicheng Yan
- Si Liu
- Wenchao Ding
affiliations:
- Beihang University
- National University of Singapore
- TARS Robotics
- Fudan University
- Institute of Automation, Chinese Academy of Sciences
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13532v1
aliases:
- TouchCompass / TouchAtlas
resource_links:
- label: Project
  url: https://bl9cksheep.github.io/touch-in-the-loop/
- label: Release status
  url: https://github.com/bl9cksheep/touch-in-the-loop-code
- label: TouchAtlas
  url: https://huggingface.co/datasets/bl9cksheep/TouchAtlas
- label: TouchCompass
  url: https://huggingface.co/bl9cksheep/TouchCompass
summary: TouchCompass applies fresh touch to the motion underway and to the next chunk. TouchAtlas documents 32,081 real trajectories spanning 105 tasks. Across eight real tasks, the equally weighted task score was 73.75/100 and reached 79.75 after TouchAtlas pretraining, with 20 trials per task and method.
summary_ko: TouchCompass는 지금 실행 중인 동작과 다음 chunk 양쪽에 새 촉각을 반영한다. TouchAtlas는 실물 궤적 32,081개와 105과제를 제공 대상으로 정리했다. 실물 8과제의 평균 과제 점수는 73.75/100, TouchAtlas 사전학습 후 79.75였다. 각 과제·방법당 20회다.
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- topic.tactile-sensing
- family.wam
- datasetname.touchatlas
- contribution.model
- contribution.dataset
- execution.asynchronous-inference
- system.hierarchical-policy
featured_tags:
- topic.contact-rich-manipulation
- topic.tactile-sensing
- family.wam
- datasetname.touchatlas
conditions:
- label: Eight physical tasks, streaming SIM and CRAC
  source: Fig. 4, Tables 2–4
  tags:
  - evalenv.real-robot
  - armmodel.xarm-7
  - eefmodel.robotiq-2f-85
  - eef.parallel-gripper
  - execution.action-chunking
  - metric.task-score
  - mechanism.flow-matching
  sensors:
  - - modality.touch
    - sensormodel.xense
    - sensor.optical-tactile
    - site.finger-pad
    - signal.tactile-rgb
    - origin.measured
    - use.policy-input
    - stage.training-and-inference
- label: TouchAtlas teleoperated contact trajectories
  source: Table 1, Appendix A Tables 6–7
  tags:
  - datasetname.touchatlas
  - datasource.real-world-data
  - datasource.robot-demonstrations
  - collectionmethod.teleoperation
  - dataunit.trajectory
  - access.gated-access
  sensors:
  - - site.wrist
    - modality.force-torque
    - signal.6d-wrench
    - origin.measured
    - stage.data-collection
figures:
- image: /paper/p/2612.13532/images/figure-4.webp
  alt:
    en: The slow generator, recurrent update and tactile correction operate at three different rates.
    ko: 생성기, 재귀 상태 갱신, 촉각 보정의 주기와 정보 흐름을 따라간다.
  caption:
    en: The slow generator, recurrent update and tactile correction operate at three different rates.
    ko: 생성기, 재귀 상태 갱신, 촉각 보정의 주기와 정보 흐름을 따라간다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.13532v1#page=5
- image: /paper/p/2612.13532/images/figure-8.webp
  alt:
    en: Compare the base rotation and subsequent tactile response with and without SIM.
    ko: 받침대가 돌아간 뒤 SIM 유무에 따라 달라지는 기어와 촉각 반응을 비교한다.
  caption:
    en: Compare the base rotation and subsequent tactile response with and without SIM.
    ko: 받침대가 돌아간 뒤 SIM 유무에 따라 달라지는 기어와 촉각 반응을 비교한다.
  locator: Figure 8
  source: https://arxiv.org/pdf/2612.13532v1#page=10
---

## At a Glance

- **Problem.** Contact may change while a policy is still generating a long action chunk.
- **Contribution.** TouchCompass applies fresh touch to the motion underway and to the next chunk. TouchAtlas documents 32,081 real trajectories spanning 105 tasks.
- **Novelty.** CRAC updates the current action residual. A recurrent module, SIM, changes the interaction tokens used in subsequent denoising steps.
- **Evidence.** Across eight real tasks, the equally weighted task score was 73.75/100 and reached 79.75 after TouchAtlas pretraining, with 20 trials per task and method.
- **Limitation.** Experiments used two optical tactile pads on a parallel gripper. The normalized task scores allow partial progress.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

During gear insertion the WAM jointly predicts images, tactile observations and 18 actions from language and the recent robot history. Flow matching uses synchronized demonstrations as future targets. The seven-axis xArm executes the chunk at 15 Hz. An A100 generates the next chunk in about one second using five denoising steps. [§4.2, Fig. 4](https://arxiv.org/pdf/2612.13532v1#page=5)

If the fixture moves, CRAC takes observed and predicted touch plus robot state to update an action residual every 33 ms. Every four tactile frames SIM summarizes ongoing contact and corrections into tokens for the remaining denoising steps. After execution, observed signals and issued actions enter the rolling history. [§§4.3–4.4](https://arxiv.org/pdf/2612.13532v1#page=7)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Eight physical tasks | On eight xArm 7 and Robotiq 2F-85 tasks, N0-TWAM scored 50.75, TouchCompass 73.75 and pretrained TouchCompass 79.75. On gear assembly the model before dataset pretraining scored 85 versus 50 for the best comparator. | [Table 2](https://arxiv.org/pdf/2612.13532v1#page=8) |
| Four-task ablation | Across four ablation tasks, adding CRAC gained 1.00 point without SIM and 13.75 with streaming SIM. Freezing the initial SIM state with CRAC enabled yielded 37.25. Training the module and updating its state during generation are distinct interventions. | [Table 3](https://arxiv.org/pdf/2612.13532v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

A single tactile-input mask obscures where feedback matters. The two update sites make it possible to separate recovery in the current movement from a change in the plan being generated. [Table 3](https://arxiv.org/pdf/2612.13532v1#page=9)

On 9 December 2026 the project linked a gated TouchAtlas dataset, a code repository that promises a release, and a model repository with no checkpoint file listed. Full-data access and policy execution require separate verification. [Release](https://github.com/bl9cksheep/touch-in-the-loop-code)

**Proposed check.** Toggle current-action correction and next-chunk updates independently on matched initial layouts. Measure error immediately after contact and final task completion.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 긴 action chunk를 예측하는 동안 생긴 접촉 변화는 다음 요청까지 반영하기 어렵다.
- **기여.** TouchCompass는 지금 실행 중인 동작과 다음 chunk 양쪽에 새 촉각을 반영한다. TouchAtlas는 실물 궤적 32,081개와 105과제를 제공 대상으로 정리했다.
- **핵심 설계.** 촉각 잔차 모듈 CRAC와 재귀 상태 모듈 SIM이 각각 현재 명령과 다음 denoising step을 바꾼다.
- **검증.** 실물 8과제의 평균 과제 점수는 73.75/100, TouchAtlas 사전학습 후 79.75였다. 각 과제·방법당 20회다.
- **한계.** 두 Xense 손가락 패드를 단 평행 그리퍼에서 평가했다. 평균 점수에는 부분 진척이 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

기어를 삽입할 때 7축 xArm의 카메라, 양쪽 Xense G1-WS, 로봇 상태와 언어를 받아 WAM이 영상·촉각·18개 행동을 공동 예측한다. 학습에서는 동기화된 시연의 미래를 flow matching으로 맞춘다. 실물은 15 Hz로 명령을 내리고 A100은 다섯 denoising step으로 다음 chunk를 약 1초에 만든다. [§4.2, Fig. 4](https://arxiv.org/pdf/2612.13532v1#page=5)

받침대가 움직이면 CRAC가 예측 촉각과 실제 패드 관측, 로봇 상태를 읽어 33 ms마다 현재 행동의 잔차를 갱신한다. SIM은 네 촉각 프레임마다 누적 접촉과 보정 이력을 상태로 압축해 다음 chunk의 남은 denoising step에 넣는다. 현재 chunk가 끝나면 실제 관측과 발행한 명령을 이력에 기록한다. [§§4.3–4.4](https://arxiv.org/pdf/2612.13532v1#page=7)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 실물 8과제 | 실물 xArm 7·Robotiq 2F-85, 8과제 균등 평균은 N0-TWAM 50.75, TouchCompass 73.75, 사전학습 79.75점이다. Gear Assembly에서 사전학습 전 제안법은 85점, 가장 높은 비교법은 50점이었다. | [Table 2](https://arxiv.org/pdf/2612.13532v1#page=8) |
| 4과제 구성요소 제거 | 4과제 ablation에서 CRAC를 추가한 이득은 SIM이 없을 때 1.00점, streaming SIM을 켰을 때 13.75점이었다. CRAC를 켜고 SIM 초기 상태를 고정하면 37.25점이었다. 가중치와 다음 chunk 생성 도중의 갱신 조건을 구분해야 한다. | [Table 3](https://arxiv.org/pdf/2612.13532v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

한 번에 촉각 전체를 가리는 실험으로는 실행 중의 보정과 다음 계획의 수정 중 어느 쪽이 중요했는지 알기 어렵다. 이 논문은 두 시점을 독립적으로 개입할 비교 조건을 제공한다. [Table 3](https://arxiv.org/pdf/2612.13532v1#page=9)

2026년 12월 9일 프로젝트는 승인형 TouchAtlas 데이터셋을 연결했다. 코드 README는 공개 예정이었고 모델 저장소 목록에는 체크포인트 파일이 없었다. [공개 자료](https://github.com/bl9cksheep/touch-in-the-loop-code)

**확인 제안.** 동일한 초기 배치에서 현재 행동의 tactile residual과 다음 chunk의 streaming update를 각각 켜고 끈 뒤 접촉 직후 오차와 최종 성공을 측정한다.
