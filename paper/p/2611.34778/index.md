---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents'
paper_id: arxiv:2611.34778
permalink: /paper/p/2611.34778/
comment_id: paper-2611.34778
date: 2026-12-07
published_on: 2026-11-25
language: en
comments: true
authors:
  - Yuxiang Lai
  - Jike Zhong
  - Yu-Jhe Li
  - Lan Wang
  - Chengzhi Liu
  - Youbao Tang
  - Ming Li
  - Xi Xiao
  - Xiaofeng Yang
  - Liang Zhao
  - Zheda Mai
  - Ruixi Fan
affiliations:
  - Google
  - Emory University
  - University of Southern California
  - University of Florida
  - University of Chicago
  - University of California, Santa Barbara
  - The Ohio State University
  - University of Alabama at Birmingham
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.34778v1
aliases: [X-Harness, Policy Harness]
resource_links: []
summary: Eight simulation benchmarks expose when an agent should write feedback code, delegate a subgoal or step in after failure. The benefit
  depends strongly on the starting policy and how thoroughly the code was refined before deployment.
summary_ko: 시뮬레이션 benchmark 8종에서 feedback code, 하위 policy에 맡기는 subgoal, 실패 후 개입을 비교했다. 어느 방식의 이득이 큰지는 기존 policy의 성능과 배포 전 코드 개선 횟수에 따라 달랐다.
paper_format: analysis
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.empirical-analysis, system.rua, agent.code-generation,
  agent.tool-use, agent.failure-recovery]
featured_tags: [system.rua, probe.controlled-ablation, execution.event-triggered-control, metric.simulation-success-rate]
conditions:
  - label: Non-refined calling modes · five shared benchmarks
    source: Fig. 5, Appendix F
    tags: [evalenv.simulation, bench.maniskill3, bench.robocasa365, bench.robotwin-2-0, system.code-as-policy, probe.controlled-ablation, protocol.closed-loop-rollout,
      metric.success-rate]
  - label: Offline code with exception-triggered review
    source: Appendix F, Tables 12–13
    tags: [evalenv.simulation, execution.event-triggered-control, execution.closed-loop, role.verifier, agent.replanning, metric.success-rate]
  - label: Frozen π₀.₅ policy reference
    source: Table 2
    tags: [evalenv.simulation, methodrole.baseline, modelname.pi0-5, family.vla, bench.libero-pro, bench.libero, bench.vlabench, metric.success-rate]
  - label: Best harness by benchmark
    source: Table 2
    tags: [evalenv.simulation, methodrole.proposed-method, adapt.frozen-backbone, bench.libero, bench.libero-pro, bench.vlabench, metric.success-rate]
figures:
  - image: /paper/p/2611.34778/images/figure-1.webp
    alt:
      en: Scope of the harness study and eight benchmark panels
      ko: harness 연구 범위와 여덟 benchmark 패널
    caption:
      en: The eight panels pair each benchmark with its own baseline. The lower panels summarize the model families and design choices that were
        tested.
      ko: 여덟 패널은 각 benchmark에 대응하는 baseline을 보여준다. 아래쪽에서 비교한 모델 계열과 설계 항목을 읽을 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2611.34778v1#page=1
  - image: /paper/p/2611.34778/images/figure-5.webp
    alt:
      en: Call frequency and effective robot step rate across harnesses
      ko: harness별 호출 빈도와 실제 진행 스텝 수
    caption:
      en: In panel (a), compare native robot stepping with the rate after model waiting is included. Panel (b) tracks success as closed-loop checks
        are added.
      ko: (a)에서 로봇의 기본 스텝 속도와 모델 대기를 포함한 속도를 비교할 수 있다. (b)는 폐루프 검사를 추가했을 때의 성공률을 보여준다.
    locator: Fig. 5
    source: https://arxiv.org/pdf/2611.34778v1#page=6
---

## At a Glance

- **Problem.** Adding a stronger model or more calls can hide which part of a robot harness improved performance.
- **Contribution.** Seven controlled studies examine perception, delegation, code execution and repair with frozen robot policies.
- **Novelty.** X-Harness combines prewritten feedback code with selective online reasoning and checks revisions against earlier cases.
- **Evidence.** Before offline refinement, error-triggered calls raised success from 37.8% to 41.7% on five matched simulator benchmarks.
- **Limitation.** The strongest configuration varies by benchmark. The study covers simulated rollouts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

The harness determines what a VLM can see and when its decision reaches a robot. It can recover a 3D target using a perception tool, describe a subgoal to a frozen VLA, or run code that repeatedly reads fresh sensor values. Offline refinement runs failures again and checks that a repair still works on previously solved cases. During deployment an exception detector can call the model only when the prepared program appears stuck. [Method and design](https://arxiv.org/pdf/2611.34778v1#page=3)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · five shared benchmarks before refinement | Fixed code reached 37.8% with zero calls, error-triggered 41.7% with 0.9 calls per episode, and the online tool agent 46.1% with 6.7 calls. | [Appendix F](https://arxiv.org/pdf/2611.34778v1#page=20) |
| Simulation · benchmark-specific configurations | Rerun π₀.₅ versus the best harness configuration scored 25.5% versus 68.3% on VLABench, and 97.2% versus 96.1% on standard LIBERO. | [Table 2](https://arxiv.org/pdf/2611.34778v1#page=9) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

The marginal value of calling the model depends on the program already in hand. After eight refinement rounds, fixed code and error-triggered calls scored 77.5% and 77.7% on a separate set of 186 matched settings. Comparing call policies requires recording the code-development budget. [p. 9](https://arxiv.org/pdf/2611.34778v1#page=9) · [p. 19](https://arxiv.org/pdf/2611.34778v1#page=19) · [p. 20](https://arxiv.org/pdf/2611.34778v1#page=20)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 더 큰 모델과 더 많은 호출을 함께 쓰면 harness의 어느 부분에서 성능이 올랐는지 가리기 쉽다.
- **기여.** 일곱 가지 통제 실험으로 로봇 policy를 고정한 채 지각, 위임, 코드 실행과 복구를 분석했다.
- **핵심 설계.** X-Harness는 미리 만든 feedback code와 선택적인 온라인 추론을 결합하고 수정한 코드를 이전 사례에서 다시 검사한다.
- **검증.** 사전 코드 개선 전, 공통 시뮬레이션 benchmark 5종에서 실패 감지 후 호출을 추가하자 성공률이 37.8%에서 41.7%로 올랐다.
- **한계.** benchmark마다 가장 강한 구성이 달랐다. 연구 범위는 시뮬레이션 rollout이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

harness가 VLM에 보여 줄 정보와 판단을 로봇에 전달할 시점을 정한다. 지각 도구로 3D 목표를 구하거나, 고정 VLA에 subgoal을 넘기거나, 최신 센서값을 반복해서 읽는 코드를 실행할 수 있다. 배포 전에는 실패 사례를 다시 돌리고 수정한 코드가 이전 성공 사례도 푸는지 검사한다. 실행 중에는 준비한 코드가 막혔다고 감지한 경우에 모델을 호출할 수 있다. [원문 설계](https://arxiv.org/pdf/2611.34778v1#page=3)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 사전 개선 전 공통 5종 | 고정 코드는 호출 0회에 37.8%, 실패 감지 호출은 평균 0.9회에 41.7%, 온라인 도구 에이전트는 6.7회에 46.1%였다. | [Appendix F](https://arxiv.org/pdf/2611.34778v1#page=20) |
| 시뮬레이션 · benchmark별 구성 | 재실행한 π₀.₅와 최고 harness 구성은 VLABench에서 25.5%와 68.3%, 표준 LIBERO에서 97.2%와 96.1%였다. | [Table 2](https://arxiv.org/pdf/2611.34778v1#page=9) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

실행 중 모델을 부를 가치는 그때 이미 갖춘 코드의 품질에 달렸다. 개선 8회 뒤 별도의 공통 설정 186개에서는 고정 코드 77.5%, 실패 감지 후 호출 77.7%였다. 호출 규칙을 비교하려면 코드 개발 예산도 기록해야 한다. [p. 9](https://arxiv.org/pdf/2611.34778v1#page=9) · [p. 19](https://arxiv.org/pdf/2611.34778v1#page=19) · [p. 20](https://arxiv.org/pdf/2611.34778v1#page=20)
