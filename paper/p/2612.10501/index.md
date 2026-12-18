---
layout: paper-brief
nav_exclude: true
section: paper
title: 'e2RUA: Evaluating and Evolving Vision-Language Robot-Use Agents'
description: "e2RUA pairs visual questions with robot actions in the same scene. GPT-6.1 Sol scored 71.4 out of 100 on the questions but completed only 23.3% of in-distribution tasks."
paper_id: arxiv:2612.10501
permalink: /paper/p/2612.10501/
comment_id: paper-2612.10501
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Bohua Zhang
- Weimin Ouyang
- Yi Zhang
- Xiaobao Wei
- Jiajun Cao
- Kai Tang
- Jixian Wu
- Jing Xie
- Ziyi Wang
- Zhimo Song
- Tinghao Wang
- Zhiyuan Qin
- Yong Dai
- Jingming Zhang
- Shiji Zhou
- Fangyuan Zhao
- Xiaozhu Ju
- Jian Tang
- Shanghang Zhang
affiliations:
- Peking University
- UESTC
- Carnegie Mellon University
- Beihang University
- Beijing Innovation Center of Humanoid Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10501v1
aliases:
- e2RUA
resource_links:
- label: Project
  url: https://bbbbhua1.github.io/e2RUA-page/
- label: Repository
  url: https://github.com/roboquiz/roboquiz
summary: e2RUA pairs visual questions with manipulation from the same reset. GPT-6.1 Sol scored 71.4/100 on questions and reached 23.3% in-distribution task success. Held-out harness success rose from 8/25 to 11/25.
summary_ko: 같은 초기 장면에서 질문 응답과 로봇 실행을 짝지어 평가한다. GPT-6.1 Sol의 질문 점수는 71.4/100, ID 실행 성공은 23.3%였다. 수정에서 제외한 5과제에서는 도구 변경 후 성공이 8/25→11/25였다.
paper_format: benchmark
paper_tags:
- domain.robotics
- topic.agentic-robotics
- contribution.benchmark
- artifact.evaluation-protocol
- system.rua
featured_tags:
- topic.agentic-robotics
- contribution.benchmark
- artifact.evaluation-protocol
- system.rua
conditions:
- label: 24 RoboDojo tasks · paired question and rollout at the same reset
  source: §3–4, Tables 2–3
  tags:
  - evalenv.simulation
  - bench.robodojo
  - protocol.closed-loop-rollout
  - metric.success-rate
  - metric.task-score
  - agent.tool-use
- label: Execution harness refinement · 25 held-out cases on five tasks
  source: Tables 5–6
  tags:
  - evalenv.simulation
  - exposure.held-out
  - unseen.unseen-task
  - probe.re-evaluation
  - metric.success-rate
figures:
- image: /paper/p/2612.10501/images/figure-2.webp
  alt:
    en: e2RUA — The same initial scene supplies a question and a rollout. The two branches have different scoring rules.
    ko: e2RUA · 같은 초기 장면에서 질문과 rollout이 갈라지고 서로 다른 규칙으로 채점된다.
  caption:
    en: The same initial scene supplies a question and a rollout. The two branches have different scoring rules.
    ko: 같은 초기 장면에서 질문과 rollout이 갈라지고 서로 다른 규칙으로 채점된다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.10501v1#page=4
---

## At a Glance

- **Problem.** An episode failure can hide whether perception, planning or execution broke down.
- **Contribution.** e2RUA pairs visual questions with manipulation from the same reset.
- **Novelty.** It records stage progress, diagnoses recurrent failures, then freezes a revised harness for another evaluation.
- **Evidence.** GPT-6.1 Sol scored 71.4/100 on questions and reached 23.3% in-distribution task success. Held-out harness success rose from 8/25 to 11/25.
- **Limitation.** The transfer set is small and uses a bimanual simulator under fixed control budgets.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

A reset supplies an image for questions about objects and the next step. The same case also starts a rollout scored by the environment's progress and success rules. The 24 tasks vary visual, semantic and behavioral conditions and include recovery. A diagnostic agent inspects traces, a second agent revises tools, and a tester replays traces and runs a new episode before the harness is evaluated. [Fig. 2](https://arxiv.org/pdf/2612.10501v1#page=4)

A single scene can yield a scored answer about an object and an independently scored attempt to move it. After changes guided by the diagnostic traces, the harness is frozen and applied to 25 cases across five excluded tasks. The benchmark reports a 100-point question score and a fraction of successful episodes, using separate denominators. [pp. 3–5 §3–4, Figs. 2–3](https://arxiv.org/pdf/2612.10501v1#page=4)

## What the Benchmark Reveals

On 100 refinement cases, Sol's success rose from 0% to 19%. On 25 separate cases across five excluded tasks it rose from 32% to 44%. DeepSeek went from 12% to 32% and MiniMax from 12% to 24% on that same held-out protocol. The VQA average and the ID success rate aggregate different cases. [pp. 6–8 Tables 3, 5–6](https://arxiv.org/pdf/2612.10501v1#page=8)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Held-out harness · Sol | initial → refined | 8/25 → 11/25 | [Table 5](https://arxiv.org/pdf/2612.10501v1#page=8) |
| Held-out harness · DeepSeek / MiniMax | initial → refined | 12% → 32% / 12% → 24% | [Table 5](https://arxiv.org/pdf/2612.10501v1#page=8) |

## Further Analysis

Grounding a verbal score in the first failed rollout stage would make claims about execution more specific, especially when the relevant contact is hidden. [pp. 6–8 Tables 3, 5–6](https://arxiv.org/pdf/2612.10501v1#page=8)

### Related Papers

- [What FAR-1 tests about perception and spatial reasoning](/paper/p/2612.06623/)
- [How Unified-RUA handles dialogue and motion with one model](/paper/p/2612.16356/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 최종 성공 여부만 보면 관측을 잘못 읽은 경우와 올바르게 설명하고도 실행에 실패한 경우가 섞인다.
- **기여.** 같은 초기 장면에서 질문 응답과 로봇 실행을 짝지어 평가한다.
- **핵심 설계.** 지각·이해·계획 질문을 단계별 진행도와 대응시키고, 실패 기록으로 도구와 메모리를 수정한 뒤 동결해 재평가한다.
- **검증.** GPT-6.1 Sol의 질문 점수는 71.4/100, ID 실행 성공은 23.3%였다. 수정에서 제외한 5과제에서는 도구 변경 후 성공이 8/25→11/25였다.
- **한계.** 적은 보류 과제, 모델별 요청 예산, 두 팔 시뮬레이터 조건에 결과가 의존한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

같은 초기 배치에서 물체 위치와 다음 단계를 질문한 뒤, 별도 참조 채점과 환경의 native 성공 규칙으로 실제 실행을 평가한다. 시각·의미·행동 변형과 복구 조건을 나눈 24개 과제다. 개발 단계에서 진단 에이전트가 실패 궤적을 읽고 엔지니어가 도구를 수정하며, 평가기는 기록 재생과 새 실행으로 수정본을 검증한다. [Fig. 2](https://arxiv.org/pdf/2612.10501v1#page=4)

예를 들어 같은 장면에서 물체의 위치를 말한 답과, 실제 도구 호출로 물체를 옮긴 결과를 각각 채점할 수 있다. 진단기가 지적한 실패를 보고 harness를 고친 뒤 수정에 쓰지 않은 다섯 과제의 25개 사례에도 같은 버전을 적용한다. 저자 점수표에서 인식 점수의 100점 척도와 rollout의 성공 비율은 단위부터 다르다. [pp. 3–5 §3–4, Figs. 2–3](https://arxiv.org/pdf/2612.10501v1#page=4)

## 벤치마크에서 드러난 차이

초기 H0와 최종 H5를 같은 조건에서 비교했다. 수정용 100개 사례에서 Sol은 0→19%였고, 별도의 5개 과제 25개 사례에서는 32→44%였다. 후자에서 DeepSeek은 12→32%, MiniMax는 12→24%였다. VQA는 네 조건 평균, ID 성공률은 한 조건이어서 둘의 차이를 확률 격차로 해석하지 않는다. [pp. 6–8 Tables 3, 5–6](https://arxiv.org/pdf/2612.10501v1#page=8)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 미사용 5과제의 Sol | 초기 → 수정 harness | 8/25 → 11/25 | [Table 5](https://arxiv.org/pdf/2612.10501v1#page=8) |
| 같은 과제의 DeepSeek / MiniMax | 초기 → 수정 harness | 12% → 32% / 12% → 24% | [Table 5](https://arxiv.org/pdf/2612.10501v1#page=8) |

## 추가 분석

같은 장면을 잘 설명하더라도 제어에 필요한 정보가 모두 있는지는 별도 문제다. 점수와 최초 실패 단계를 같은 시행에 묶으면 가려진 접촉을 이해했는지와 물체를 실제 옮겼는지 구분할 수 있다. [pp. 6–8 Tables 3, 5–6](https://arxiv.org/pdf/2612.10501v1#page=8)

### 관련 논문

- [FAR-1이 시각 인식과 공간 추론을 평가한 조건](/paper/p/2612.06623/)
- [Unified-RUA가 하나의 모델로 대화와 동작을 처리하는 방식](/paper/p/2612.16356/)
