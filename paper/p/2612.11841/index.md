---
layout: paper-brief
nav_exclude: true
section: paper
title: 'StateWAM: Persistent World State for World Action Models'
paper_id: arxiv:2612.11841
permalink: /paper/p/2612.11841/
comment_id: paper-2612.11841
date: '2026-12-09'
published_on: '2026-12-06'
language: en
comments: true
authors:
- Guiyu Zhao
- Longteng Guo
- Jun Fu
- Bin Cao
- Yanghong Mei
- Junyou Zhu
- Rui Zhao
- Jing Liu
affiliations:
- Institute of Automation, Chinese Academy of Sciences
- University of Chinese Academy of Sciences
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11841v1
aliases:
- StateWAM
resource_links: []
summary: StateWAM maintains a spatial map and episodic memory to condition future-video and action prediction. Across four physical Franka tasks with 50 trials each, mean success was 68.5% for StateWAM and 26.0% for X-WAM.
summary_ko: StateWAM은 카메라·로봇 상태 이력에서 공간 지도와 장기 기억을 갱신해 다음 영상과 행동을 예측한다. 실물 Franka 4과제에서 각 50회 평가한 평균 성공률은 StateWAM 68.5%, X-WAM 26.0%였다.
paper_format: method
paper_tags:
- domain.robotics
- family.wam
- topic.representation-learning
- contribution.model
- agent.episodic-memory
- object.partial-observability
featured_tags:
- family.wam
- topic.representation-learning
- contribution.model
- agent.episodic-memory
conditions:
- label: Physical single Franka arm, Pick Up Twice and three other tasks
  source: Table 3, Appendix C Fig. 5
  tags:
  - evalenv.real-robot
  - armcount.single-arm
  - metric.success-rate
  - scenario.long-horizon
  - modality.proprioception
  sensors:
  - - cameraview.wrist-camera
    - site.wrist
    - modality.rgb-d
    - origin.measured
  - - cameraview.external-camera
    - modality.rgb-d
    - origin.measured
- label: RoboTwin 2.0 view interruption and matched persistent-state ablation
  source: Tables 1, 4–5
  tags:
  - evalenv.simulation
  - bench.robotwin-2-0
  - object.occlusion
  - probe.input-perturbation
  - metric.success-rate
  - scenario.long-horizon
figures:
- image: /paper/p/2612.11841/images/figure-2.webp
  alt:
    en: Spatial updating and episodic retention supply different tokens to the world-action model.
    ko: 공간 갱신과 시간 기억이 생성기에 전달하는 두 종류의 토큰을 읽는다.
  caption:
    en: Spatial updating and episodic retention supply different tokens to the world-action model.
    ko: 공간 갱신과 시간 기억이 생성기에 전달하는 두 종류의 토큰을 읽는다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.11841v1#page=3
- image: /paper/p/2612.11841/images/figure-4.webp
  alt:
    en: Recurring blackouts vary in duration and frequency. Compare success under matched visual availability.
    ko: 반복되는 가림의 길이와 빈도별로 동일한 시야 조건에서의 성공률을 비교한다.
  caption:
    en: Recurring blackouts vary in duration and frequency. Compare success under matched visual availability.
    ko: 반복되는 가림의 길이와 빈도별로 동일한 시야 조건에서의 성공률을 비교한다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.11841v1#page=9
---

## At a Glance

- **Problem.** A target may leave view or a scene may look identical after an intermediate action, making progress ambiguous in the current frame.
- **Contribution.** StateWAM maintains a spatial map and episodic memory to condition future-video and action prediction.
- **Novelty.** Visibility guides revision of voxel evidence. Recent and selected historical snapshots carry proprioceptive context into generation.
- **Evidence.** Across four physical Franka tasks with 50 trials each, mean success was 68.5% for StateWAM and 26.0% for X-WAM.
- **Limitation.** The evidence concerns camera and robot-state history. Blacked-out camera frames and failures of physical touch sensors are different interventions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

In Pick Up Twice, putting the cube down after the first lift recreates the appearance of the starting state. New observations update features in a 3D grid, with visibility determining where old evidence can be revised. A separate memory stores recent and selected earlier snapshots conditioned on robot state. [§3, Fig. 2](https://arxiv.org/pdf/2612.11841v1#page=3)

Both state-token sets condition generation. A State-to-World objective aligns the state with current and future multi-view observation latents during training. Deployment omits that auxiliary decoder and updates persistent state from observations at the next decision. [§3, local–global state and training](https://arxiv.org/pdf/2612.11841v1#page=6)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Four hardware memory tasks | A single physical Franka, wrist D415 and external D435 were evaluated with 30 demonstrations and 50 trials per task. Four-task mean success was 27.5% for π0.5, 26.0% for X-WAM and 68.5% for StateWAM. | [Table 3](https://arxiv.org/pdf/2612.11841v1#page=8) |
| RoboTwin simulated blackout | On eight simulated RoboTwin 2.0 tasks, a four-decision all-camera blackout gave 59.9% for the full model and 43.3% without persistent state. Under normal vision they reached 74.9% and 69.8%. | [Table 4](https://arxiv.org/pdf/2612.11841v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Visual memory alone can explain part of the improvement under occlusion. A vision baseline with matched memory would help identify the incremental value of contact sensing. [Table 4](https://arxiv.org/pdf/2612.11841v1#page=9)

The repository address printed in the paper returned HTTP 404 when checked on 9 December 2026. [Paper](https://arxiv.org/pdf/2612.11841v1#page=1)

**Proposed check.** Toggle persistent visual memory under matched starts and introduce camera outages separately before and after contact.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 물체가 사라지거나 장면이 이전과 같아지면 현재 프레임만 보고 과제 진행을 판별하기 어렵다.
- **기여.** StateWAM은 카메라·로봇 상태 이력에서 공간 지도와 장기 기억을 갱신해 다음 영상과 행동을 예측한다.
- **핵심 설계.** 보이는 영역의 오래된 voxel 증거를 수정하고 관절 상태와 함께 최근·과거 장면을 요약해 생성기에 넘긴다.
- **검증.** 실물 Franka 4과제에서 각 50회 평가한 평균 성공률은 StateWAM 68.5%, X-WAM 26.0%였다.
- **한계.** 시각·로봇 상태 기반 결과다. 카메라를 검게 만드는 테스트와 실제 접촉 센서의 고장은 별도 조건이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

큐브를 두 번 집는 과제는 한 번 집었다 내려놓으면 첫 장면과 같아 보인다. 모델은 보이는 부분의 특징을 3D 격자에 누적하고, 가시성 단서로 잘못된 과거 증거를 수정한다. 최근 프레임과 이전 주요 장면을 로봇 상태와 묶어 별도의 시간 기억에 남긴다. [§3, Fig. 2](https://arxiv.org/pdf/2612.11841v1#page=3)

두 종류의 상태 토큰이 영상·행동 생성에 쓰인다. 학습 때 현재·미래 여러 시점의 관측 latent를 맞추는 State-to-World 목적을 추가하며, 배포 때 해당 학습용 decoder는 제거하고 다음 관측에서 상태를 다시 갱신한다. [§3, local–global state and training](https://arxiv.org/pdf/2612.11841v1#page=6)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 실물 기억 과제 4개 | 실물 단일 Franka, 손목 D415와 외부 D435 조건에서 과제당 시연 30개와 평가 50회를 썼다. 4과제 평균은 π0.5 27.5%, X-WAM 26.0%, StateWAM 68.5%였다. | [Table 3](https://arxiv.org/pdf/2612.11841v1#page=8) |
| RoboTwin 시뮬레이션 가림 | RoboTwin 2.0 시뮬레이션 8과제에서 모든 카메라를 4개 결정 시점 동안 가리자 전체 모델이 59.9%, 지속 상태를 없앤 모델이 43.3%였다. 정상 시야에서는 74.9%와 69.8%였다. | [Table 4](https://arxiv.org/pdf/2612.11841v1#page=9) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

가림에서 얻은 이득 중 일부는 시각 기억만으로도 가능하다. 촉각을 추가할 때 동일 기억 구조의 시각 기준선을 두면 어떤 관측이 차이를 만들었는지 해석할 수 있다. [Table 4](https://arxiv.org/pdf/2612.11841v1#page=9)

원문에 명시된 저장소 주소는 2026년 12월 9일 조회 시 HTTP 404를 반환했다. [원문](https://arxiv.org/pdf/2612.11841v1#page=1)

**확인 제안.** 같은 초기 상태에서 시각 기억을 켜고 끄며 접촉이 생기기 전후의 카메라 가림을 따로 측정한다.
