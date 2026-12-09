---
layout: paper-brief
nav_exclude: true
section: paper
title: Awomo-0.5 Technical Report
paper_id: arxiv:2612.11741
permalink: /paper/p/2612.11741/
comment_id: paper-2612.11741
date: '2026-12-09'
published_on: '2026-10-23'
language: en
comments: true
authors:
- WAM Team
affiliations:
- Awomo-WAM Team
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11741v1
aliases:
- Awomo-0.5
resource_links:
- label: Code
  url: https://github.com/Awomo-WestlakeDI/Awomo-0.5
- label: RoboDojo checkpoint
  url: https://huggingface.co/Auwomo/Awomo-0.5-Robodojo
summary: Awomo-0.5I uses an image generator’s patch interface to produce actions and a future image jointly. On the physical Piper atomic-skill benchmark, 0.5I solved 55/69 entries versus 45/69 for π0.5. Held-out compositions were 5/6 versus 0/6.
summary_ko: Awomo-0.5I는 이미지 생성기의 patch 인터페이스에서 다음 영상과 행동을 함께 생성한다. 실물 Piper 원자 스킬 평가에서 I 모델은 55/69, π0.5는 45/69를 달성했다. 새 조합은 각각 5/6과 0/6이었다.
paper_format: method
paper_tags:
- domain.robotics
- family.wam
- modelscope.foundation-model
- trainstage.pretraining
- contribution.model
- datasource.human-video
- mechanism.flow-matching
featured_tags:
- family.wam
- modelscope.foundation-model
- trainstage.pretraining
- contribution.model
conditions:
- label: Piper real-world atomic skill benchmark
  source: Tables 12–15
  tags:
  - evalenv.real-robot
  - eef.parallel-gripper
  - exposure.held-out
  - unseen.unseen-combination
  - metric.success-rate
  - task.pick-and-place
- label: Visual generator pretraining with source-specific valid channels
  source: Fig. 2, Table 1
  tags:
  - datasource.real-world-data
  - datasource.simulation-data
  - datasource.human-video
  - traincoverage.multi-embodiment-training
  - mechanism.flow-matching
- label: Simulated evaluation over heterogeneous benchmarks
  source: Tables 3–9
  tags:
  - evalenv.simulation
  - bench.robodojo
  - bench.robocasa365
  - bench.robotwin-2-0
  - metric.success-rate
figures:
- image: /paper/p/2612.11741/images/figure-2.webp
  alt:
    en: The image and video variants connect action tokens to their generative backbones differently.
    ko: 이미지·비디오 모델이 행동과 생성 backbone을 잇는 위치를 비교한다.
  caption:
    en: The image and video variants connect action tokens to their generative backbones differently.
    ko: 이미지·비디오 모델이 행동과 생성 backbone을 잇는 위치를 비교한다.
  locator: Figure 2
  source: https://arxiv.org/pdf/2612.11741v1#page=5
- image: /paper/p/2612.11741/images/figure-13.webp
  alt:
    en: The training set contains atomic skills. Read the three evaluation groups and their denominators separately.
    ko: 원자 스킬 학습 자료와 조건 내·조건 밖·조합 평가의 서로 다른 분모를 확인한다.
  caption:
    en: The training set contains atomic skills. Read the three evaluation groups and their denominators separately.
    ko: 원자 스킬 학습 자료와 조건 내·조건 밖·조합 평가의 서로 다른 분모를 확인한다.
  locator: Figure 13
  source: https://arxiv.org/pdf/2612.11741v1#page=26
---

## At a Glance

- **Problem.** Human video and robot trajectories differ in action labels and embodiment dimensions.
- **Contribution.** Awomo-0.5I uses an image generator’s patch interface to produce actions and a future image jointly.
- **Novelty.** The model pads 80-dimensional actions to image-patch width and masks invalid source dimensions. A separate video variant uses learned action interfaces.
- **Evidence.** On the physical Piper atomic-skill benchmark, 0.5I solved 55/69 entries versus 45/69 for π0.5. Held-out compositions were 5/6 versus 0/6.
- **Limitation.** Each of the six compositional prompts was run once, limiting precision about success on new instructions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The image variant starts from FLUX.2-klein-base-4B. Conditioning includes the present camera observation, language and state. Reference-image, noisy future-image and noisy action patches share the transformer. The first 80 output channels of an action patch give its flow velocity. Masks remove action supervision where human video has no executable label. [§2.1](https://arxiv.org/pdf/2612.11741v1#page=6)

Pretraining uses more than 36,000 hours of real, simulated, egocentric and UMI data. The Piper adaptation set teaches individual atomic skills. Evaluation requests their combinations. At deployment the robot executes a prefix of the generated chunk and reads new observations, with the executed horizon chosen per benchmark. [§3, Table 1](https://arxiv.org/pdf/2612.11741v1#page=8)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Piper atomic-skill evaluation | The physical suite pools seen atomic conditions, unseen atomic conditions and unseen compositions. With matched real adaptation data, 0.5I scored 55/69 (79.7%) and π0.5 scored 45/69 (65.2%). | [Table 12](https://arxiv.org/pdf/2612.11741v1#page=27) |
| Held-out compositions and simulation | Each prompt in the six-entry held-out composition group had one trial. Separate simulation aggregates were 64.4% overall on RoboCasa365 and 95.9% category mean on LIBERO-Plus. | [Table 15; Tables 5–6 pp. 20–21](https://arxiv.org/pdf/2612.11741v1#page=30) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Patch reuse supplies a concrete architectural comparison for joint image/action generation. One changed outcome moves the small compositional estimate by 16.7 percentage points. [Table 15; Tables 5–6 pp. 20–21](https://arxiv.org/pdf/2612.11741v1#page=30)

arXiv records the v1 submission on 23 October 2026. It appeared in the cs.RO announcements on 9 December. The author repository lists I/V inference, RoboCasa365 evaluation and RoboDojo post-training. The linked RoboDojo release includes model.pt. Availability of the entire pretraining corpus is unverified. [Release](https://huggingface.co/Auwomo/Awomo-0.5-Robodojo)

**Proposed check.** Repeat each held-out composition across new layouts, objects and orderings while holding the atomic skill vocabulary fixed. Report uncertainty by instruction.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 사람 영상과 로봇 기록은 행동 라벨과 관절 수가 달라 한 생성 모델로 학습하기 어렵다.
- **기여.** Awomo-0.5I는 이미지 생성기의 patch 인터페이스에서 다음 영상과 행동을 함께 생성한다.
- **핵심 설계.** 80차원 행동을 영상 patch 너비까지 채우고 source별 유효 차원만 지도한다. 영상 기반 변형 0.5V는 별도 행동 입출력층을 사용한다.
- **검증.** 실물 Piper 원자 스킬 평가에서 I 모델은 55/69, π0.5는 45/69를 달성했다. 새 조합은 각각 5/6과 0/6이었다.
- **한계.** 새 조합 여섯 명령은 각각 한 번 실행했다. 새 명령 분포에서의 성공 확률은 이 분모만으로 정밀하게 추정하기 어렵다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

현재 카메라 영상·언어·상태에서 출발한다. FLUX.2-klein-base-4B에서 초기화한 I 모델이 참조 이미지, 잡음이 섞인 미래 이미지와 행동 patch를 함께 읽는다. 각 행동 patch의 첫 80채널에서 flow velocity를 꺼낸다. 행동 라벨이 없는 사람 영상은 해당 차원의 loss를 가린다. [§2.1](https://arxiv.org/pdf/2612.11741v1#page=6)

36,000시간이 넘는 자료에는 실물·시뮬레이션·사람 1인칭·UMI가 포함된다. Piper에는 개별 원자 행동만 따로 적응시킨 뒤 새 지시로 조합을 요청했다. 배포 때 생성한 chunk의 앞부분을 실행한 다음 새 영상을 읽으며 실행하는 길이는 벤치마크에 따라 다르다. [§3, Table 1](https://arxiv.org/pdf/2612.11741v1#page=8)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| Piper 원자 스킬 평가 | Piper에서 조건 내 원자, 조건 밖 원자, 새 조합을 합쳐 69개 항목을 평가했다. 동일한 실물 미세조정 자료에서 I 모델은 55/69(79.7%), π0.5는 45/69(65.2%)였다. | [Table 12](https://arxiv.org/pdf/2612.11741v1#page=27) |
| 미지 조합 및 시뮬레이션 | 표 15의 보지 못한 조합 6항목은 각각 1회였다. 시뮬레이션의 RoboCasa365 전체 64.4%와 LIBERO-Plus 범주 평균 95.9%는 별도 집계다. | [Table 15; Tables 5–6 pp. 20–21](https://arxiv.org/pdf/2612.11741v1#page=30) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

patch를 재사용하는 방법은 운동안을 이미지 표현과 같은 생성기로 처리하는 구체적인 대조군을 준다. 실제 과제에서 6개 조합 중 하나가 바뀌면 관측 비율이 16.7%p 달라진다. [Table 15; Tables 5–6 pp. 20–21](https://arxiv.org/pdf/2612.11741v1#page=30)

v1 제출일은 2026년 10월 23일이며 cs.RO 신규 공지에는 12월 9일 실렸다. 저자 저장소에 I/V 추론, RoboCasa365 평가와 RoboDojo 후속 학습이 명시돼 있다. RoboDojo 배포본에서 model.pt를 확인했으며 전체 사전학습 자료의 접근은 미확인이다. [공개 자료](https://huggingface.co/Auwomo/Awomo-0.5-Robodojo)

**확인 제안.** 조합에 들어가는 원자 skill은 고정하고 미지 물체·배치·순서를 늘려 명령별 반복 성공률을 별도로 측정한다.
