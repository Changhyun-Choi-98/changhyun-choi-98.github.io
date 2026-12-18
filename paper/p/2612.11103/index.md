---
layout: paper-brief
nav_exclude: true
section: paper
title: 'RUAcc-3D: Toward Practical Robot-Use Agents via Chip and Harness Co-Design'
description: "RUAcc-3D reduces repeated robot tool calls and models a chip for faster decoding. On LIBERO-Pro, projected compute time per success fell from 32.6 to 28.6 seconds."
paper_id: arxiv:2612.11103
permalink: /paper/p/2612.11103/
comment_id: paper-2612.11103
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Dongzhan Zhou
- Xinchi Zhou
- Ming Yang
- Gang Wu
- Wanli Ouyang
- Weinan Zhang
affiliations:
- Shanghai AI Laboratory
- LibSemi AI
- Shanghai Jiao Tong University
- Chinese University of Hong Kong
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.11103v1
aliases:
- RUAcc-3D
resource_links: []
summary: The authors study both how much decoding a task needs and how fast one stream could decode. On 800 LIBERO-Pro episodes the same-model comparison rose from 664 to 682 successes. Projected chip seconds per success fell from 32.6 to 28.6.
summary_ko: 작업 단계당 필요한 토큰 수와 토큰 한 개를 생성하는 시간을 따로 줄이는 설계를 평가한다. LIBERO-Pro 800회에서 동일 모델의 성공은 664→682회였으며 예측된 성공당 칩 시간은 32.6→28.6초였다.
paper_format: system
paper_tags:
- domain.robotics
- domain.ml-systems
- topic.agentic-robotics
- contribution.system
- system.rua
- goal.inference-acceleration
featured_tags:
- topic.agentic-robotics
- contribution.system
- system.rua
- goal.inference-acceleration
conditions:
- label: Agentic simulation · same-model harness on LIBERO-Pro
  source: Table 2
  tags:
  - evalenv.simulation
  - bench.libero-pro
  - methodrole.proposed-method
  - agent.tool-use
  - metric.success-rate
- label: Agentic simulation · same-model harness on RoboDojo
  source: Table 3
  tags:
  - evalenv.simulation
  - bench.robodojo
  - metric.success-rate
- label: Projected chip time from per-call traces · 1.8 GHz architecture model
  source: §3, Tables 2–3
  tags:
  - evalenv.software-benchmark
  - metric.latency
  - goal.compute-efficiency
figures:
- image: /paper/p/2612.11103/images/figure-1.webp
  alt:
    en: RUAcc-3D — The plotted episode time separates model/API work from other steps. This figure precedes the projected-chip comparison.
    ko: RUAcc-3D · 에피소드 시간을 모델 호출과 그 밖의 실행 단계로 나눈 그림이다. 가상 칩의 속도 추정은 후속 표에서 다룬다.
  caption:
    en: The plotted episode time separates model/API work from other steps. This figure precedes the projected-chip comparison.
    ko: 에피소드 시간을 모델 호출과 그 밖의 실행 단계로 나눈 그림이다. 가상 칩의 속도 추정은 후속 표에서 다룬다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.11103v1#page=3
---

## At a Glance

- **Problem.** Single-stream token decoding can dominate a robot-use agent's runtime.
- **Contribution.** The authors study both how much decoding a task needs and how fast one stream could decode.
- **Novelty.** A tool layer reduces repeated requests. Recorded requests are replayed on an architectural simulator of a 128-core chip with stacked DRAM.
- **Evidence.** On 800 LIBERO-Pro episodes the same-model comparison rose from 664 to 682 successes. Projected chip seconds per success fell from 32.6 to 28.6.
- **Limitation.** The chip timings are pre-silicon projections, separate from physical motion and end-to-end latency.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

During execution the agent observes the scene and robot state and invokes geometric tools. Each model request contributes input, cached-prefix and output counts to a trace. Original and revised tools are tested with the same model and reasoning setting. A separate operator-level discrete-event simulator turns those traces into projected chip time. [Fig. 1](https://arxiv.org/pdf/2612.11103v1#page=3)

Giving the agent a geometric tool can change both token count and the number of failed attempts. The authors replay measured model-call traces in an architecture simulator and divide total projected time by successful episodes. Per-episode time, time per success and per-token time have different denominators. [pp. 3–9 §2–3, Figs. 1–3](https://arxiv.org/pdf/2612.11103v1#page=3)

## Operating Conditions

On RoboDojo with DeepSeek-V4.1-Flash at low effort, the tool layer raised success from 11.1% to 29.4%. Decode steps per success fell from 1,402k to 486k. At a modeled 1.8 GHz chip time fell from 484.0 to 167.9 seconds per success. [pp. 14–15 Tables 2–3](https://arxiv.org/pdf/2612.11103v1#page=14)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| LIBERO-Pro · 800 episodes | original → revised harness | 664/800 → 682/800 | [Table 2](https://arxiv.org/pdf/2612.11103v1#page=14) |
| RoboDojo · projected chip seconds per success | original → revised harness | 484.0 s → 167.9 s | [Table 3](https://arxiv.org/pdf/2612.11103v1#page=15) |

## Further Analysis

Time per success can improve when more episodes succeed. Reporting per-episode calls, tokens, measured latency and success together would separate harness changes from assumptions about future silicon. [pp. 14–15 Tables 2–3](https://arxiv.org/pdf/2612.11103v1#page=15)

### Related Papers

- [How Fast-RUA shortens the time to a robot tool call](/paper/p/2612.06021/)
- [What Lento 1.0 measures as time per action](/paper/p/2612.18627/)
- [What SPAR-9B includes in its JSON action latency](/paper/p/2612.22941/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇 에이전트는 한 스트림에서 토큰을 순차 생성하며 시행당 시간이 길어진다.
- **기여.** 작업 단계당 필요한 토큰 수와 토큰 한 개를 생성하는 시간을 따로 줄이는 설계를 평가한다.
- **핵심 설계.** 도구를 묶어 반복 요청을 줄이고 128개 코어 위에 DRAM을 쌓는 가속기에서 호출 기록을 재생한다.
- **검증.** LIBERO-Pro 800회에서 동일 모델의 성공은 664→682회였으며 예측된 성공당 칩 시간은 32.6→28.6초였다.
- **한계.** 칩 시간은 제작 전 시뮬레이터의 예측이다. 실물의 센서 대기·이동 시간을 포함하는 지연 측정은 아니다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 구성

시뮬레이션 에이전트가 RGB·고유수용감각과 로봇 기구학으로 도구를 호출할 때 입력·캐시된 접두부·출력 토큰 수를 기록한다. 제어에 필요한 기하 연산을 도구에 맡긴 실행과 원래 에이전트를 같은 모델·reasoning 수준으로 비교한다. 그 뒤 오퍼레이터 수준 이산사건 시뮬레이터가 토큰 비용을 시간으로 환산한다. [Fig. 1](https://arxiv.org/pdf/2612.11103v1#page=3)

정책이 물체 좌표를 도구로 얻으면 모델이 직접 생성할 token 수와 재시도 횟수가 바뀐다. 실제 모델의 호출 기록을 hardware simulator에서 재생하고 그 추정 시간 총합을 성공 수로 나눈다. 전체 에피소드, 성공한 시도, 단일 token에 걸린 시간은 서로 다른 분모이므로 비교표의 단위를 먼저 봐야 한다. [pp. 3–9 §2–3, Figs. 1–3](https://arxiv.org/pdf/2612.11103v1#page=3)

## 실행 조건과 결과

RoboDojo에서 DeepSeek-V4.1-Flash low의 원래 에이전트와 도구 추가군은 전체 성공률 11.1→29.4%, 성공당 디코딩 1,402k→486k, 1.8 GHz 가정의 칩 시간 484.0→167.9초였다. 로봇 평가와 칩 시간 환산을 결합한 값이다. [pp. 14–15 Tables 2–3](https://arxiv.org/pdf/2612.11103v1#page=14)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| LIBERO-Pro 800회 | 기존 → 수정 harness | 664/800 → 682/800 | [Table 2](https://arxiv.org/pdf/2612.11103v1#page=14) |
| RoboDojo 성공당 예상 칩 시간 | 기존 → 수정 harness | 484.0 s → 167.9 s | [Table 3](https://arxiv.org/pdf/2612.11103v1#page=15) |

## 추가 분석

성공당 시간은 성공률만 높아져도 줄어든다. 호출 수·토큰 수·실측 벽시계 지연과 성공률을 같은 seed별로 함께 보면 도구의 이득과 가속기의 가정을 분리할 수 있다. [pp. 14–15 Tables 2–3](https://arxiv.org/pdf/2612.11103v1#page=15)

### 관련 논문

- [Fast-RUA가 로봇 도구를 호출하는 데 걸리는 시간을 줄이는 방법](/paper/p/2612.06021/)
- [Lento 1.0의 동작당 시간에 포함되는 처리 단계](/paper/p/2612.18627/)
- [SPAR-9B가 JSON 명령을 내릴 때 측정한 지연의 범위](/paper/p/2612.22941/)
