---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Task-Level Compute Energy of Asynchronous VLA Execution: A Preregistered Real-Robot Study'
paper_id: arxiv:2612.12567
permalink: /paper/p/2612.12567/
comment_id: paper-2612.12567
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Ruiyang Zhang
- Tinghua Zhang
- Wu Yuan
affiliations:
- The Chinese University of Hong Kong
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12567v1
aliases:
- Asynchronous VLA Energy
resource_links:
- label: Preregistration
  url: https://osf.io/jcv8z/
summary: The authors paired blocking and fixed-grid asynchronous execution of one π0.5 policy on physical hardware. Across 246 pairs the typical paired difference was −144 J. The total-energy ratio was 0.923 with a 95% interval spanning one.
summary_ko: 같은 π0.5 정책에서 동기식과 고정 주기 비동기 실행을 실제 하드웨어에서 짝지어 비교했다. 246쌍에서 비동기 방식의 대표 쌍 차이는 −144 J였다. 총에너지 비율은 0.923이고 95% 구간은 1을 포함했다.
paper_format: analysis
paper_tags:
- domain.robotics
- contribution.empirical-analysis
- family.vla
- metric.energy
- execution.asynchronous-inference
- artifact.evaluation-protocol
featured_tags:
- contribution.empirical-analysis
- family.vla
- metric.energy
- execution.asynchronous-inference
conditions:
- label: Jetson Thor and physical SO101, paired pick-and-place attempts
  source: Fig. 1, Tables I–III
  tags:
  - evalenv.real-robot
  - modelname.pi0-5
  - task.pick-and-place
  - metric.energy
  - metric.latency
  - execution.action-chunking
  - protocol.closed-loop-rollout
- label: Registered paired comparison with automated completion
  source: §III–IV, Table I
  tags:
  - evalenv.real-robot
  - protocol.automated-scoring
  - probe.matched-baseline
  - metric.success-rate
figures:
- image: /paper/p/2612.12567/images/figure-1.webp
  alt:
    en: Power traces distinguish pauses between chunks from continuous action dispatch.
    ko: 두 전력 곡선에서 chunk 사이의 대기와 연속 명령 구간을 구분한다.
  caption:
    en: Power traces distinguish pauses between chunks from continuous action dispatch.
    ko: 두 전력 곡선에서 chunk 사이의 대기와 연속 명령 구간을 구분한다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.12567v1#page=2
- image: /paper/p/2612.12567/images/figure-3.webp
  alt:
    en: The distribution of paired differences and costly timeouts explain the different energy summaries.
    ko: 시행 쌍별 차이의 분포와 고비용 시간초과가 전체 에너지 해석을 어떻게 바꾸는지 보여 준다.
  caption:
    en: The distribution of paired differences and costly timeouts explain the different energy summaries.
    ko: 시행 쌍별 차이의 분포와 고비용 시간초과가 전체 에너지 해석을 어떻게 바꾸는지 보여 준다.
  locator: Fig. 3
  source: https://arxiv.org/pdf/2612.12567v1#page=5
---

## At a Glance

- **Problem.** Cost per forward pass omits waiting and the energy spent on failed attempts.
- **Contribution.** The authors paired blocking and fixed-grid asynchronous execution of one π0.5 policy on physical hardware.
- **Novelty.** Jetson input power is integrated over each attempt. The registered paired statistic and the total energy ratio answer different questions.
- **Evidence.** Across 246 pairs the typical paired difference was −144 J. The total-energy ratio was 0.923 with a 95% interval spanning one.
- **Limitation.** The boundary is compute-platform input power for one SO101 pick-and-place task. The robot motors and facility consumption are outside it.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

A Jetson Thor generates 50-row chunks with fine-tuned π0.5. The SO101 receives targets every 50 ms. Blocking holds the last joint target during a new prediction. Asynchronous execution continues the current sequence as the next request starts. The two contracts are tested on paired starting conditions. [§II, Fig. 1](https://arxiv.org/pdf/2612.12567v1#page=2)

The platform input monitor is polled every 20 ms and energy integrated from policy start to stop. An automatic completion detector ends successes. Timeouts and stops remain in the analysis. An asynchronous timeout can keep generating additional requests even after early waiting has been removed. [§III, Fig. 2](https://arxiv.org/pdf/2612.12567v1#page=3)

## Findings

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Paired compute energy | The preregistered Study 3 had 246 paired blocks. The Hodges–Lehmann asynchronous-minus-blocking difference was −144.3 J, approximately [−174, −112] J at 95%. Mean energy was 20% lower in pairs completing on the first pass. | [Table I](https://arxiv.org/pdf/2612.12567v1#page=5) |
| All attempts and timeouts | Total energy across attempts gave a ratio of 0.923, approximately 0.82–1.04. Roughly 17% of attempts timed out under each contract and consumed around half the energy. A fitted cost model breaks even if asynchronous timeouts increase by 3.9 percentage points. | [§V; Table I p. 5](https://arxiv.org/pdf/2612.12567v1#page=6) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

A paired measure of a typical attempt and the total across all attempts can support different conclusions. Restricting comparison to completed episodes hides the cost of long failures. [§V; Table I p. 5](https://arxiv.org/pdf/2612.12567v1#page=6)

**Proposed check.** Pair initial states and report energy per completion and mean energy per attempt. Estimate how much a change in timeout rate would erase the saving.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 모델 한 번의 연산량만으로는 로봇이 기다리거나 실패했을 때까지 포함한 전력 소모를 설명하기 어렵다.
- **기여.** 같은 π0.5 정책에서 동기식과 고정 주기 비동기 실행을 실제 하드웨어에서 짝지어 비교했다.
- **핵심 설계.** 시행 전체의 Jetson 입력 전력을 적분하고, 사전 등록한 쌍별 통계와 모든 시행의 에너지 총합을 따로 산출한다.
- **검증.** 246쌍에서 비동기 방식의 대표 쌍 차이는 −144 J였다. 총에너지 비율은 0.923이고 95% 구간은 1을 포함했다.
- **한계.** SO101 집어 옮기기 한 과제의 컴퓨팅 보드 전력이다. 로봇 모터나 설비 전체 소비 전력은 이 측정 범위 밖이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 대조 조건

Jetson Thor가 fine-tuned π0.5에서 50행을 예측하고 SO101에는 50 ms마다 명령을 보낸다. 동기식은 새 chunk를 계산하는 동안 관절 목표를 유지한다. 비동기식은 실행을 계속하면서 다음 요청을 시작한다. 시작 상태를 맞춰 두 계약을 시험한다. [§II, Fig. 1](https://arxiv.org/pdf/2612.12567v1#page=2)

보드 입력 전력을 20 ms마다 읽고 정책 시작부터 종료까지 적분한다. 자동 완료 검출기가 성공을 기록하고 timeout이나 중단도 분모에 넣는다. 비동기식은 쉬는 시간을 줄일 수 있지만 timeout을 맞는 동안에도 추가 요청을 계산한다. [§III, Fig. 2](https://arxiv.org/pdf/2612.12567v1#page=3)

## 실험 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 쌍별 컴퓨팅 에너지 | 사전 등록 Study 3의 246쌍에서 Hodges–Lehmann 차이는 비동기−동기 −144.3 J였고 95% 구간은 약 [−174, −112] J였다. 양쪽 모두 첫 시도에 성공한 경우 평균은 20% 낮았다. | [Table I](https://arxiv.org/pdf/2612.12567v1#page=5) |
| 전체 시행과 시간초과 | 전체 시행 총에너지 비율은 0.923(약 0.82–1.04)이다. 시간초과가 양쪽 약 17%를 차지했고 소비 에너지의 절반 안팎을 썼다. 모형상 비동기 timeout이 3.9%p 늘면 평균 이득이 사라진다. | [§V; Table I p. 5](https://arxiv.org/pdf/2612.12567v1#page=6) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

전형적인 한 시행과 모든 시도의 총비용이 다른 결론을 줄 수 있다. 성공한 시도만 골라 비동기 제어가 전반적으로 전력을 줄인다고 읽으면 실패 비용을 놓친다. [§V; Table I p. 5](https://arxiv.org/pdf/2612.12567v1#page=6)

**확인 제안.** 동일한 초기 상태에서 성공당 소비 에너지와 전체 시도당 평균을 같이 보고하고 timeout 비율의 변화에 따른 손익분기점을 구한다.
