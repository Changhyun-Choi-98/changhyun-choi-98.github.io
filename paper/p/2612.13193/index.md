---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents'
paper_id: arxiv:2612.13193
permalink: /paper/p/2612.13193/
comment_id: paper-2612.13193
date: '2026-12-09'
published_on: '2026-12-08'
language: en
comments: true
authors:
- Yunze Liu
- Jing Wang
- Jin Cao
- Haonan Ge
- Wenkun He
- Zhuoyang Zhang
- Dantong Niu
- Yunong Liu
- Boyi Li
- Zhen Dong
- Yuke Zhu
- Linxi "Jim" Fan
- Song Han
- Han Cai
affiliations:
- NVIDIA
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13193v1
aliases:
- Robota-RSI
resource_links:
- label: Project
  url: https://robota-ai.github.io/robota-rsi/
- label: Release status
  url: https://github.com/robota-ai/robota
summary: Robota-RSI improves executable tools and instructions around a fixed controller using rollout feedback. Opus 5.5 success on 34 RoboDojo configurations rose from 9.1% to 38.5% after pre-training and 49.4% after consolidation.
summary_ko: Robota-RSI는 고정한 모델 주변의 지시문과 실행 도구를 실행 기록으로 개선한다. RoboDojo 34설정에서 Opus 5.5 성공률은 기본 9.1%, 공통 도구 학습 후 38.5%, 통합 후 49.4%였다.
paper_format: system
paper_tags:
- domain.robotics
- topic.agentic-robotics
- system.rua
- agent.skill-library
- contribution.system
- agent.failure-recovery
- agent.self-verification
- agent.tool-use
featured_tags:
- topic.agentic-robotics
- system.rua
- agent.skill-library
- contribution.system
conditions:
- label: RoboDojo shared strategy and consolidated skills
  source: Tables 1–2, Fig. 7
  tags:
  - evalenv.simulation
  - bench.robodojo
  - metric.success-rate
  - metric.latency
  - agent.skill-library
  - agent.code-generation
- label: LIBERO-Long transfer with a platform adapter
  source: §4.5, Table 5
  tags:
  - evalenv.simulation
  - bench.libero
  - armmodel.franka-panda
  - exposure.held-out
  - transfer.cross-task-transfer
  - metric.success-rate
- label: YAM cell demonstrations after simulation adaptation
  source: §4.4, Fig. 12
  tags:
  - evalenv.real-robot
  - armcount.bimanual
  - task.assembly
  - transfer.real-to-sim
  - protocol.qualitative-demo
figures:
- image: /paper/p/2612.13193/images/figure-4.webp
  alt:
    en: Read repeated tool calls on the left and the checked native skill on the right.
    ko: 왼쪽의 반복 호출이 중간 검사를 갖춘 단일 skill로 바뀌는 과정을 읽는다.
  caption:
    en: Read repeated tool calls on the left and the checked native skill on the right.
    ko: 왼쪽의 반복 호출이 중간 검사를 갖춘 단일 skill로 바뀌는 과정을 읽는다.
  locator: Figure 4
  source: https://arxiv.org/pdf/2612.13193v1#page=6
- image: /paper/p/2612.13193/images/figure-7.webp
  alt:
    en: Compare success across configurations and the resource costs on jointly solved layouts.
    ko: 설정 전반의 성공률과 두 방법이 함께 푼 배치의 비용을 구분해 읽는다.
  caption:
    en: Compare success across configurations and the resource costs on jointly solved layouts.
    ko: 설정 전반의 성공률과 두 방법이 함께 푼 배치의 비용을 구분해 읽는다.
  locator: Figure 7
  source: https://arxiv.org/pdf/2612.13193v1#page=11
---

## At a Glance

- **Problem.** Issuing separate perception, movement and verification calls repeats both inference and failures.
- **Contribution.** Robota-RSI improves executable tools and instructions around a fixed controller using rollout feedback.
- **Novelty.** Common procedures become checked skills with bounded recovery. Adaptation to a target operates on a separate copy of the strategy.
- **Evidence.** Opus 5.5 success on 34 RoboDojo configurations rose from 9.1% to 38.5% after pre-training and 49.4% after consolidation.
- **Limitation.** Opus saw the layouts during development. The timing comparison includes layouts solved by both learned harnesses.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

A carry skill localizes an object, approaches it, grasps and checks the lift inside one call. A failed stage appears in the execution trace. The coding agent revises that primitive, check or recovery and evaluates the change on varied start states and end-to-end rollouts before retaining it. [§2.3, Figs. 4–5](https://arxiv.org/pdf/2612.13193v1#page=6)

The execution model still selects skills. It can now advance through intermediate checks without another model turn. For a new goal, a copy adapts its strategy while retaining the shared skills. Pre- and post-training update instructions and code with the model weights fixed. [§§2.4–2.5](https://arxiv.org/pdf/2612.13193v1#page=8)

## Operating Conditions

| Setting | Comparison and result | Source |
| --- | --- | --- |
| RoboDojo task success | Ten trials per configuration gave 340 RoboDojo episodes. The baseline solved 31, shared pre-training solved 131, and consolidation achieved 49.4%. | [Table 1](https://arxiv.org/pdf/2612.13193v1#page=9) |
| Conditioned timing and transfer | On 101 jointly successful layouts, consolidation reduced mean time from 10.12 to 6.81 minutes and model cost by 45.5%. Separate LIBERO-Long trials with a platform adapter improved success on unseen starts from 56% to 80%. | [Fig. 7; §4.5 p. 15](https://arxiv.org/pdf/2612.13193v1#page=11) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Consolidation also changes how much checking and recovery happens within one call. Including failed episodes would show the resource cost of running each system across all attempts. [Fig. 7; §4.5 p. 15](https://arxiv.org/pdf/2612.13193v1#page=11)

The authors’ repository lists the full harness as an upcoming release as of 9 December 2026. [Release](https://github.com/robota-ai/robota)

**Proposed check.** Compare separate primitives and checked skills with equal observation access on matched unseen layouts. Count timeouts when computing time per success and model calls.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 모델이 관측·이동·검사를 매 단계 따로 호출하면 반복 비용이 크고 같은 실패를 반복한다.
- **기여.** Robota-RSI는 고정한 모델 주변의 지시문과 실행 도구를 실행 기록으로 개선한다.
- **핵심 설계.** 여러 과제에서 만든 도구를 중간 확인과 제한된 복구가 들어간 하나의 skill로 합치고, 목표 과제 적응은 별도 복사본에서 수행한다.
- **검증.** RoboDojo 34설정에서 Opus 5.5 성공률은 기본 9.1%, 공통 도구 학습 후 38.5%, 통합 후 49.4%였다.
- **한계.** Opus의 RoboDojo 배치는 개발 중에도 사용했다. 속도 비교의 분모는 두 방법이 모두 성공한 배치다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

물체 운반의 carry skill은 위치 확인, 접근, 파지와 들어 올린 상태 점검을 하나의 호출 안에 둔다. 실행 기록에 파지 실패가 남으면 코딩 에이전트가 해당 단계의 확인이나 재시도 조건을 바꾼다. 다양한 초기 상태의 소규모 시험과 전체 rollout을 거쳐 공유 라이브러리에 변경을 반영한다. [§2.3, Figs. 4–5](https://arxiv.org/pdf/2612.13193v1#page=6)

실행 모델은 여전히 skill을 고르지만 세부 단계마다 다시 호출될 필요가 없다. 새 목표에서는 원본 공통 도구를 보존하고 복사본의 전략을 고친다. 논문에서 말하는 pretraining·post-training의 대상은 코드와 지시문이며 모델 가중치는 고정했다. [§§2.4–2.5](https://arxiv.org/pdf/2612.13193v1#page=8)

## 실행 조건과 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| RoboDojo 과제 성공 | RoboDojo는 설정당 10회, 총 340회다. 기본 31/340에서 공통 전략과 도구로 131/340에 도달했고 통합 후 49.4%였다. | [Table 1](https://arxiv.org/pdf/2612.13193v1#page=9) |
| 공통 성공 배치의 시간 및 벤치마크 전이 | 두 학습 조건이 함께 성공한 101개 배치에서 평균 시간은 10.12→6.81분, 모델 비용은 45.5% 줄었다. 별도의 LIBERO-Long 미지 초기 상태에서 플랫폼 adapter를 적용한 성공률은 56→80%였다. | [Fig. 7; §4.5 p. 15](https://arxiv.org/pdf/2612.13193v1#page=11) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

여러 호출을 하나로 합치는 이득에는 내부 상태 검사와 복구 기회도 포함된다. 두 구성의 실패 시행까지 시간을 합산해야 전체 운용 부담을 비교할 수 있다. [Fig. 7; §4.5 p. 15](https://arxiv.org/pdf/2612.13193v1#page=11)

2026년 12월 9일 저자 저장소에는 전체 harness 코드가 공개 예정으로 표시돼 있었다. [공개 자료](https://github.com/robota-ai/robota)

**확인 제안.** 같은 미지 배치에서 기본 도구 호출과 합쳐진 skill의 관측 권한을 맞추고, 시간초과를 포함해 성공당 시간과 모델 호출 수를 비교한다.
