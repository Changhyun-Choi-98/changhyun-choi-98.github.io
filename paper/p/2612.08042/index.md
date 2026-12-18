---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Beyond Success Rate: Phase-Conditioned Diagnosis of Behavior Cloning Policies for Robotic Manipulation'
description: "PhaseDiag restarts robot policies at specific task stages to locate failures. A policy that never completed Lift from approach succeeded 72.6% of the time from pre-grasp."
paper_id: arxiv:2612.08042
permalink: /paper/p/2612.08042/
comment_id: paper-2612.08042
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-10-23'
language: en
comments: true
authors:
- Maria Saibaa
- Claudio Zito
affiliations:
- Albukhary International University
- Heriot-Watt University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.08042v1
aliases:
- PhaseDiag
resource_links:
- label: Repository
  url: https://github.com/Maria20232/DiagVLA
summary: PhaseDiag restores demonstration states at selected phases and tests continuation to completion. On Lift, both cloning policies scored zero from approach. The 50-epoch policy continued successfully from pre-grasp in 72.6% on average.
summary_ko: 시연의 여러 단계로 시뮬레이터를 복원해 같은 정책이 그 시점부터 완주하는지 측정한다. Lift에서 접근 상태는 두 BC 모델 모두 0%인 반면 50 epoch 모델은 파지 직전 상태에서 72.6%였다.
paper_format: analysis
paper_tags:
- domain.robotics
- topic.failure-detection
- topic.robot-learning
- contribution.empirical-analysis
- artifact.evaluation-protocol
featured_tags:
- topic.failure-detection
- topic.robot-learning
- contribution.empirical-analysis
- artifact.evaluation-protocol
conditions:
- label: Robosuite Lift · restore a demonstration state then roll the policy to completion
  source: §3–4, Tables 2–4
  tags:
  - evalenv.simulation
  - envframework.robosuite
  - bench.robomimic
  - protocol.closed-loop-rollout
  - statistics.multiple-seeds
  - metric.success-rate
- label: Stack · separate held-out demonstrations and retrained checkpoints
  source: §5, Tables 5–7
  tags:
  - evalenv.simulation
  - exposure.held-out
  - dataunit.trajectory
  - probe.error-analysis
  - metric.success-rate
- label: Phase-conditioned evaluation code and raw results
  source: DiagVLA repository
  tags:
  - release.evaluation-code
  - repro.environment-spec
  - repro.per-trial-results
figures:
- image: /paper/p/2612.08042/images/figure-1.webp
  alt:
    en: PhaseDiag — Separate the restored demonstration prefix from the remaining rollout controlled by the evaluated policy.
    ko: PhaseDiag · 시연으로 상태를 복원하는 구간과 평가할 policy가 단독으로 실행하는 구간을 구분한다.
  caption:
    en: Separate the restored demonstration prefix from the remaining rollout controlled by the evaluated policy.
    ko: 시연으로 상태를 복원하는 구간과 평가할 policy가 단독으로 실행하는 구간을 구분한다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.08042v1#page=4
---

## At a Glance

- **Problem.** Overall success cannot localize the stage at which a cloning policy fails.
- **Contribution.** PhaseDiag restores demonstration states at selected phases and tests continuation to completion.
- **Novelty.** It validates restored states and reports conditional success for fixed training seeds and step budgets.
- **Evidence.** On Lift, both cloning policies scored zero from approach. The 50-epoch policy continued successfully from pre-grasp in 72.6% on average.
- **Limitation.** Continuation from an expert state does not measure how often the policy independently reaches that state.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

For robosuite Lift the authors map expert frames to approach, pre-grasp, grasp, post-grasp and pre-success. Each validated state starts an unassisted continuation with a fixed horizon. Analyses keep original checkpoints distinct from models trained for the held-out demonstration split. [Fig. 1](https://arxiv.org/pdf/2612.08042v1#page=4)

The initialization replays an expert action prefix to reconstruct controller and gripper history, restores the simulator state and validates it. The policy then runs without expert assistance. Comparing approach and pre-grasp under the same horizon shows what becomes possible after a phase is reached. It leaves open whether failed fresh-reset rollouts visit the same states. [pp. 3–6 §3–4, Fig. 1](https://arxiv.org/pdf/2612.08042v1#page=4)

## Findings

For Lift at 400 steps over seven training seeds, pre-grasp continuation was 72.6±11.4% for BC-50 and 73.1±7.9% for BC-500, where the deviations are across seeds. Approach yielded zero for both. Held-out Stack had only four states per phase. Historical fresh-reset counts have unresolved checkpoint identities and reset seeds. [pp. 7–10 Tables 2–7](https://arxiv.org/pdf/2612.08042v1#page=8)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Lift · approach phase, 400 steps | BC-50 / BC-500 | 0% / 0% | [Table 4](https://arxiv.org/pdf/2612.08042v1#page=8) |
| Lift · pre-grasp, seven training seeds | BC-50 / BC-500 | 72.6 ± 11.4% / 73.1 ± 7.9% | [Table 4](https://arxiv.org/pdf/2612.08042v1#page=8) |

## Further Analysis

Matching policy-visited and expert states within a phase would connect continuation success to the states actually responsible for fresh-reset failures. [pp. 7–10 Tables 2–7](https://arxiv.org/pdf/2612.08042v1#page=8)

### Related Papers

- [How PACE directs replay toward forgotten task stages](/paper/p/2612.14682/)
- [When CoGrow splits a skill or retrains its controller](/paper/p/2612.18192/)
- [How ReSkill checks a repaired skill on the whole task](/paper/p/2611.10510/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 평균 성공률만으로는 접근 실패와 접촉 뒤 물체를 놓치는 실패를 구별할 수 없다.
- **기여.** 시연의 여러 단계로 시뮬레이터를 복원해 같은 정책이 그 시점부터 완주하는지 측정한다.
- **핵심 설계.** 복원한 물리 상태와 관측의 일관성을 검사하고, 독립 평가 seed와 허용 스텝을 명시한 단계별 성공 프로필을 만든다.
- **검증.** Lift에서 접근 상태는 두 BC 모델 모두 0%인 반면 50 epoch 모델은 파지 직전 상태에서 72.6%였다.
- **한계.** 전문가가 도달한 상태에서의 조건부 성공이다. 자체 rollout 중 그 단계에 도달할 확률을 주지 않는다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

robosuite Lift에서 시연 프레임을 접근·파지 전·파지·파지 후·성공 직전으로 분류한다. 복원 오류를 점검한 뒤 정책을 그대로 실행하고 남은 예산에서 목표 달성 여부를 센다. 원 체크포인트와 held-out 시연용으로 따로 학습한 체크포인트는 별도 집단으로 분석한다. [Fig. 1](https://arxiv.org/pdf/2612.08042v1#page=4)

expert action의 prefix를 재생해 controller와 gripper 이력을 맞추고, 시뮬레이터 상태를 복원하고 검증한다. 그 지점부터는 전문가 도움 없이 정책만 실행한다. 같은 horizon에서 접근과 파지 직전 성공률을 비교하면 첫 단계가 이후에 가능한 행동을 얼마나 가리는지 드러나지만, 실제 실패 rollout이 어느 상태를 방문했는지는 따로 측정해야 한다. [pp. 3–6 §3–4, Fig. 1](https://arxiv.org/pdf/2612.08042v1#page=4)

## 실험 결과

400스텝, 훈련 seed 7개에서 Lift pre-grasp는 BC-50 72.6±11.4%, BC-500 73.1±7.9%(seed 간 표준편차), approach는 둘 다 0%였다. Stack held-out은 단계당 4개 상태뿐이다. 과거 fresh-reset 수치는 정확한 체크포인트·초기 seed 식별이 불가능해 이 비교와 짝지을 수 없다. [pp. 7–10 Tables 2–7](https://arxiv.org/pdf/2612.08042v1#page=8)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| Lift 접근 단계, 400스텝 | BC-50 / BC-500 | 0% / 0% | [Table 4](https://arxiv.org/pdf/2612.08042v1#page=8) |
| Lift 파지 직전, 훈련 seed 7개 | BC-50 / BC-500 | 72.6 ± 11.4% / 73.1 ± 7.9% | [Table 4](https://arxiv.org/pdf/2612.08042v1#page=8) |

## 추가 분석

단계별 프로필은 어려운 구간을 찾는 도구다. 정책 자체가 만든 상태와 전문가가 만든 같은 단계 상태를 짝지어 비교해야 도달 실패와 그 이후의 회복 가능성을 함께 해석할 수 있다. [pp. 7–10 Tables 2–7](https://arxiv.org/pdf/2612.08042v1#page=8)

### 관련 논문

- [PACE가 망각이 일어난 과제 단계에 재학습을 집중하는 방식](/paper/p/2612.14682/)
- [CoGrow가 기술을 분리하거나 제어기를 재학습하는 기준](/paper/p/2612.18192/)
- [ReSkill이 고친 동작을 전체 과제에서 재검증하는 과정](/paper/p/2611.10510/)
