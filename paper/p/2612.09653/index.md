---
layout: paper-brief
nav_exclude: true
section: paper
title: 'TouchWAM: Unification Unlocks Scale for Tactile Dexterous World Action Models'
description: "TouchWAM aligns hand motion and touch across 8,048 hours of human and robot data. It averaged 60.1% on ten real tasks versus 45.8% for OpenWAM."
paper_id: arxiv:2612.09653
permalink: /paper/p/2612.09653/
comment_id: paper-2612.09653
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-06'
language: en
comments: true
authors:
- Jianyi Zhou
- Yunhao Li
- Jiangbo Pei
- Feiyang Hong
- Maosheng Sun
- Kai Tang
- Junyu Qu
- Daoxuan Zhang
- Yujie Wei
- Yongjue Cen
- Xushi Wang
- Weisheng Dai
- Ziteng Gao
- Kaiyu Hu
- Weili Guan
- Shuo Yang
affiliations:
- Harbin Institute of Technology, Shenzhen
- PHANES AI
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.09653v1
aliases:
- TouchWAM
resource_links:
- label: Repository
  url: https://github.com/PhanesAI/TouchWAM
- label: Weights
  url: https://huggingface.co/PHANES-AI/TouchWAM-HandsOn
summary: Shared tactile regions, hand slots and arm coordinates pool 8,048 hours of robot and human data. TouchWAM averaged 43.0% on HandsOn Core-50, but achieved 11/100 on t40 versus 15/100 for π₀.₅. Its ten-task physical mean was 60.1%.
summary_ko: 촉각 영역, 손가락 관절 슬롯, 팔의 상대 이동 좌표를 통일해 로봇·사람 자료 8,048시간을 함께 쓴다. HandsOn Core-50 평균은 43.0%였으나 t40은 11/100으로 π₀.₅의 15/100보다 낮았다. 실물 10개 과제 평균은 60.1%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- topic.tactile-sensing
- family.wam
- contribution.model
- transfer.cross-embodiment-transfer
- trainstage.pretraining
featured_tags:
- family.wam
- bench.handson
- topic.tactile-sensing
- transfer.cross-embodiment-transfer
conditions:
- label: HandsOn Core-50 · vision and proprioception · 50 tasks × 100 episodes; t40 is one row
  source: Tables 7, 23
  tags:
  - bench.handson
  - evalenv.simulation
  - ablation.without-touch
  - metric.success-rate
- label: π₀.₅ · task-matched HandsOn benchmark comparison
  source: Table 23
  tags:
  - modelname.pi0-5
  - methodrole.baseline
  - bench.handson
  - evalenv.simulation
  - metric.success-rate
- label: Bench2Dex · transfer across twelve hands
  source: Table 5
  tags:
  - bench.bench2dex
  - evalenv.simulation
  - evalcoverage.multi-embodiment-evaluation
  - modality.touch
- label: UniVTAC · simulated tactile manipulation
  source: Table 6
  tags:
  - bench.univtac
  - evalenv.simulation
  - modality.touch
  - metric.success-rate
- label: Physical touch masking · four tasks × 20 trials per condition
  source: Table 12
  tags:
  - methodrole.proposed-method
  - evalenv.real-robot
  - armcount.bimanual
  - eef.dexterous-hand
  - ablation.with-touch
  - ablation.without-touch
  - metric.success-rate
  sensors:
  - - site.fingertip
    - modality.touch
    - origin.measured
    - use.policy-input
  - - cameraview.wrist-camera
    - modality.rgb
    - use.policy-input
- label: Public release · policy weights and evaluation source
  source: PHANES-AI model card and repository
  tags:
  - release.open-code
  - release.open-weights
  - access.public-download
figures:
- image: /paper/p/2612.09653/images/figure-2.webp
  alt:
    en: TouchWAM — The branches encode different tactile formats before pooling each anatomical region.
    ko: TouchWAM · 서로 다른 촉각 형식이 어떤 분기를 거쳐 손의 같은 영역으로 모이는지 볼 수 있다.
  caption:
    en: The branches encode different tactile formats before pooling each anatomical region.
    ko: 서로 다른 촉각 형식이 어떤 분기를 거쳐 손의 같은 영역으로 모이는지 볼 수 있다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.09653v1#page=7
---

## At a Glance

- **Problem.** Different joint conventions and tactile formats fragment dexterous manipulation data.
- **Contribution.** Shared tactile regions, hand slots and arm coordinates pool 8,048 hours of robot and human data.
- **Novelty.** The model predicts video, actions and future touch. A simulated reflex compares observed and expected touch to revise a pending action chunk.
- **Evidence.** TouchWAM averaged 43.0% on HandsOn Core-50, but achieved 11/100 on t40 versus 15/100 for π₀.₅. Its ten-task physical mean was 60.1%.
- **Limitation.** HandsOn provides no tactile input. Live-touch and reflex effects were tested in separate settings.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Hand and sensor observations are assigned to shared anatomical regions. Of 8,048 hours, 529 contain measured touch and 4,500 use visual estimates. Tactile flow blocks connect a 5B video stream and a 1B action stream. On the physical robot, head and wrist cameras, proprioception and fingertip observations condition a 32-step prediction, typically executed for 16 steps before switching. For a remote-control button, live touch can be compared with masking the input of the same touch-trained policy. [Fig. 2](https://arxiv.org/pdf/2612.09653v1#page=7)

Visual observations and hand coordinates share one training representation. The authors distinguish vision-estimated pressure from measured touch. On hardware the policy takes a new observation after a prefix of each chunk. In a separate perturbation experiment, an auxiliary reflex responds to a mismatch between predicted and observed touch. This reflex was evaluated separately from the HandsOn runs. [pp. 7–9, 17–22 §4–5, Table 16 (p. 43)](https://arxiv.org/pdf/2612.09653v1#page=7)

## Evidence

HandsOn uses 100 simulated episodes for each of 50 tasks without tactile input. On a bimanual platform with two 22-DoF hands, OpenWAM reached 45.8% versus 60.1% for TouchWAM, from 520 trials per method across ten tasks. In a separate four-task physical test with 20 trials per task and condition, training without touch gave 35.0%, masking a touch-trained policy 37.5%, and live input 48.8%. Optimized RTX 5090 backbone latency was 100.4 ms at P50 over 36 requests. [pp. 28–30 Tables 7, 10, 12; p. 48 Table 23](https://arxiv.org/pdf/2612.09653v1#page=48)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| HandsOn Core-50 · t40 | TouchWAM / FastWAM / π₀.₅ | 11 / 14 / 15 of 100 | [Table 23](https://arxiv.org/pdf/2612.09653v1#page=48) |
| Physical · four tasks | training without touch / masked / live | 35.0% / 37.5% / 48.8% | [Table 12](https://arxiv.org/pdf/2612.09653v1#page=30) |

## Further Analysis

The suite average masks task-specific reversals. Table 23 permits a task-matched comparison. The masked-versus-live experiment in Table 12 is the appropriate evidence for dependence on measured touch. [pp. 28–30 Tables 7, 10, 12; p. 48 Table 23](https://arxiv.org/pdf/2612.09653v1#page=30)

### Related Papers

- [What TouchScale learns from human hand pressure and video](/paper/p/2610.10288/)
- [How DexWAM learns from first-person video and robot actions](/paper/p/2612.09718/)
- [How ConAct extracts finger contact cues from human video](/paper/p/2612.09925/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 다지 손의 관절 배열과 촉각 센서 출력이 달라 데이터를 합쳐 학습하기 어렵다.
- **기여.** 촉각 영역, 손가락 관절 슬롯, 팔의 상대 이동 좌표를 통일해 로봇·사람 자료 8,048시간을 함께 쓴다.
- **핵심 설계.** 영상·행동·미래 촉각을 함께 예측하며, 촉각이 있는 환경에서는 실제 입력과 예측의 차이로 남은 행동을 보정하는 반사를 시험했다.
- **검증.** HandsOn Core-50 평균은 43.0%였으나 t40은 11/100으로 π₀.₅의 15/100보다 낮았다. 실물 10개 과제 평균은 60.1%였다.
- **한계.** HandsOn에는 촉각 입력이 없다. 실물 촉각 입력의 효과와 반사 제어의 교란 실험은 별도 조건에서 평가됐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

입력의 손가락·손바닥을 표준 영역에 대응시킨다. 로봇 3,425시간과 사람 4,623시간 중 전체 실측 촉각은 529시간이고 4,500시간은 영상에서 추정했다. 5B 영상 스트림과 1B 행동 스트림에 촉각 흐름을 결합하며, 실제 로봇은 머리·손목 영상과 관절·손끝 관측으로 32스텝을 예측해 통상 16스텝을 실행한다. 예를 들어 리모컨 버튼 과제에서 라이브 손끝 입력의 효과는 같은 촉각 훈련 정책의 입력을 가린 경우와 비교할 수 있다. [Fig. 2](https://arxiv.org/pdf/2612.09653v1#page=7)

영상을 통일한 손 좌표와 함께 학습시키되, 실제 접촉이 없는 자료의 압력은 영상 기반 추정치로 표시한다. 실물에서는 한 chunk의 앞부분을 실행한 뒤 관측을 갱신한다. 교란 실험의 빠른 reflex는 예상한 촉각과 관측의 차이를 이용한다. 해당 reflex와 HandsOn 성능은 서로 다른 실험에서 측정했다. [pp. 7–9, 17–22 §4–5, Table 16 (p. 43)](https://arxiv.org/pdf/2612.09653v1#page=7)

## 검증 결과

HandsOn은 촉각 없이 미세조정·평가한 50과제×100회 시뮬레이션이다. 실물은 양팔·양손 각각 22-DoF, 머리와 손목 카메라를 사용했다. 과제당 50회 또는 60회, 방법당 520회에서 OpenWAM 45.8%, TouchWAM 60.1%였다. 별도 실물 4개 과제×조건당 20회에서는 촉각 없이 학습 35.0%, 촉각 학습 후 입력 가림 37.5%, 라이브 48.8%였다. RTX 5090의 backbone P50 100.4 ms는 최적화 세팅의 36회 요청 측정이다. [pp. 28–30 Tables 7, 10, 12; p. 48 Table 23](https://arxiv.org/pdf/2612.09653v1#page=48)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| HandsOn Core-50 중 t40 | TouchWAM / FastWAM / π₀.₅ | 각 100회 중 11 / 14 / 15회 | [Table 23](https://arxiv.org/pdf/2612.09653v1#page=48) |
| 실물 4과제 | 촉각 없이 학습 / 입력 가림 / 실시간 입력 | 35.0% / 37.5% / 48.8% | [Table 12](https://arxiv.org/pdf/2612.09653v1#page=30) |

## 추가 분석

Core-50 평균만 보면 모든 과제에서 기준선을 갱신한 것으로 오해하기 쉽다. Table 23에서 같은 과제·같은 분모의 최고 학습 정책과 비교하고, 촉각이 있는 과제에서만 실제 센서의 기여를 따로 검증할 수 있다. [pp. 28–30 Tables 7, 10, 12; p. 48 Table 23](https://arxiv.org/pdf/2612.09653v1#page=30)

### 관련 논문

- [TouchScale이 사람 손의 압력과 영상에서 학습한 정보](/paper/p/2610.10288/)
- [DexWAM이 1인칭 영상과 로봇 행동에서 배우는 방법](/paper/p/2612.09718/)
- [ConAct가 사람 영상에서 손가락의 접촉 단서를 추출하는 방식](/paper/p/2612.09925/)
