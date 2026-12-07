---
layout: paper-brief
nav_exclude: true
section: paper
title: 'PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents'
paper_id: arxiv:2611.33144
permalink: /paper/p/2611.33144/
comment_id: paper-2611.33144
date: 2026-12-07
published_on: 2026-11-24
language: en
comments: true
authors:
  - Feixiang Ruan
  - Guodong Lv
  - Kewei Zhang
  - Wenbo Huang
  - Yintianrun Zhang
  - Qiang Wang
  - Ruiyang Si
  - Shunyu Yang
  - Shulong Jiang
  - Weicheng Duan
  - Rui Ni
  - Jianxin Bi
  - Lekai Wang
  - Yuze Fan
  - Haobo Li
  - Zeliang Fu
  - Jiankun Zhang
  - Duomin Wang
  - Enze Xie
  - Daquan Zhou
affiliations:
  - Peking University
  - National University of Singapore
  - NVIDIA
  - Tongji University
  - University of Chicago
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.33144v1
aliases: [PyRUA-Dex]
resource_links:
  - label: Project
    url: https://vme0522.github.io/PyRUA-Dex
  - label: Code
    url: https://github.com/DAGroup-PKU/PyRUA-Lean/tree/dex
summary: PyRUA-Dex uses coding agents during development and freezes a separate program for each dexterous task. Under full DexJoCo randomization
  those programs achieved 81.0% success with zero runtime LLM tokens.
summary_ko: PyRUA-Dex는 개발 단계에서 coding agent를 쓰고 다지 조작 task마다 프로그램 하나를 고정한다. DexJoCo의 전체 무작위화에서 실행 중 LLM token 없이 81.0%에 성공했다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.agentic-robotics, contribution.method, system.code-as-policy,
  agent.code-generation, agent.skill-library, goal.generalization]
featured_tags: [topic.dexterous-manipulation, system.code-as-policy, armcount.bimanual, unseen.unseen-layout]
conditions:
  - label: Frozen Python policies · DexJoCo rand-full
    source: Tables 2–3, §4.5
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.dexterous-hand, eefmodel.allegro-hand, action.policy-code,
      unseen.unseen-layout, robust.visual-shift, protocol.closed-loop-rollout, metric.success-rate]
  - label: Online-agent comparison · matched control-step budget
    source: §4.5
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, metric.success-rate]
  - label: Bench2Dex · 26-task suite
    source: §4 and Table 1
    tags: [evalenv.simulation, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: Hardware · piano and calligraphy demonstrations
    source: §5, Figs. 1 and 5
    tags: [evalenv.real-robot, transfer.sim-to-real, armmodel.franka-research-3, armcount.bimanual, eefmodel.sharpa-wave, eef.dexterous-hand,
      morphology.five-finger, protocol.qualitative-demo, cameraview.wrist-camera, cameraview.external-camera]
figures:
  - image: /paper/p/2611.33144/images/figure-2.webp
    alt:
      en: Exploration, refinement and frozen program deployment
      ko: 탐색·정제와 고정 프로그램 배포
    caption:
      en: Trace the candidate from parallel exploration through failure analysis to the frozen program on the right.
      ko: 여러 탐색 결과가 하나의 후보가 되고 실패 분석을 거쳐 오른쪽 고정 프로그램으로 배포되는 순서를 읽으면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.33144v1#page=4
  - image: /paper/p/2611.33144/images/figure-5.webp
    alt:
      en: Calibrated simulation and physical bimanual deployment
      ko: 보정된 시뮬레이션과 실물 양손 배포
    caption:
      en: Panel (a) calibrates the simulated embodiment, (b) develops programs, and (c) runs the frozen program on the robot. Panel (d) distinguishes
        further rounds informed by real-robot feedback.
      ko: (a)는 시뮬레이션 보정, (b)는 프로그램 개발, (c)는 고정 코드의 실물 실행이다. (d)에서는 실물 피드백을 반영한 추가 정제 회차를 볼 수 있다.
    locator: Fig. 5
    source: https://arxiv.org/pdf/2611.33144v1#page=11
---

## At a Glance

- **Problem.** Bimanual dexterous demonstrations are expensive to collect, while calling an agent throughout every episode is expensive to repeat.
- **Contribution.** A two-stage simulator search produces task-specific Python policies that can read live state when deployed.
- **Novelty.** Parallel explorers discover and combine primitives. A second stage diagnoses failures under randomized layouts and refines the program.
- **Evidence.** The frozen policies scored 81.0% versus 78.2% for an online agent at the same control-step budget on 11 DexJoCo tasks.
- **Limitation.** The programs were developed separately for each task. Hardware demonstrations use different hands from simulated DexJoCo.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Eight exploration agents interact with independent simulator instances. A distiller condenses successful code into a skill library and one candidate program. The refinement stage runs randomized cases, analyzes where a trajectory fails, edits the program and selects a frozen version. At execution it uses the state and action primitives available in that environment. Development can use simulator information and repeated trials; a deployed program need not query a language model. [Method and design](https://arxiv.org/pdf/2611.33144v1#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · DexJoCo rand-full, bimanual Allegro | Three seeds × 50 trials per task and condition. Frozen code scored 81.0%, exploration only 64.1%. The matched online comparison consumed 7.5M LLM tokens per episode. | [§4.5 / Tables 2–3](https://arxiv.org/pdf/2611.33144v1#page=10) |
| Hardware · two FR3 arms and two 22-DoF Sharpa Wave SE hands | The authors demonstrate piano playing and calligraphy with overhead and wrist cameras. These demonstrations have their own task criteria. | [§5](https://arxiv.org/pdf/2611.33144v1#page=11) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

A repeatable task can amortize the search cost over many executions. For a new task, the search starts again, and full randomization within DexJoCo is evidence about new layouts of known tasks. Reporting the first deployment cost alongside runtime tokens would show when reuse pays off. [p. 4](https://arxiv.org/pdf/2611.33144v1#page=4) · [p. 10](https://arxiv.org/pdf/2611.33144v1#page=10) · [p. 11](https://arxiv.org/pdf/2611.33144v1#page=11)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 다지 양손 시연은 수집 비용이 높고, 매번 온라인 agent로 제어하면 반복 실행 비용도 크다.
- **기여.** 두 단계의 시뮬레이터 탐색으로 실행 중 상태를 읽는 task별 Python policy를 만든다.
- **핵심 설계.** 여러 탐색 agent가 primitive 조합을 찾고 두 번째 단계에서 무작위 배치의 실패를 진단해 프로그램을 고친다.
- **검증.** DexJoCo 11개 task에서 제어 스텝 예산을 맞추면 고정 policy 81.0%, 온라인 agent 78.2%였다.
- **한계.** task마다 별도 프로그램을 개발했다. 실물 시연과 DexJoCo 시뮬레이션의 손 기종도 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

탐색 agent 8개가 독립된 시뮬레이터 인스턴스를 사용한다. distiller가 성공한 코드를 skill library와 후보 프로그램 하나로 합친다. 정제 단계에서는 무작위 조건을 돌려 궤적의 실패 지점을 찾고 코드를 수정한 뒤 배포 버전을 고정한다. 실행 때 해당 환경이 제공하는 상태와 action primitive를 사용한다. 개발 중에는 시뮬레이터 정보와 반복 시행을 쓸 수 있고, 완성한 프로그램은 언어 모델 호출 없이 동작한다. [원문 설계](https://arxiv.org/pdf/2611.33144v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · DexJoCo rand-full, 양손 Allegro | task·조건당 3개 seed × 50회다. 완성 코드 81.0%, 탐색만 수행하면 64.1%였다. 스텝 예산을 맞춘 온라인 비교군은 에피소드당 LLM token 750만 개를 썼다. | [§4.5 / Tables 2–3](https://arxiv.org/pdf/2611.33144v1#page=10) |
| 실물 · FR3 두 대와 손당 22-DoF Sharpa Wave SE | 상부와 손목 카메라를 이용해 피아노와 서예 등을 시연했다. 실물 task는 각각의 기준으로 평가했다. | [§5](https://arxiv.org/pdf/2611.33144v1#page=11) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

반복 작업은 사전에 쓴 탐색 비용을 여러 실행에 나눌 수 있다. 새 task에는 다시 탐색이 필요하고 DexJoCo의 무작위화는 기존 task의 새 배치에 대한 근거다. 첫 배포까지의 비용을 실행 token과 함께 기록하면 몇 번 반복해야 이득인지 판단할 수 있다. [p. 4](https://arxiv.org/pdf/2611.33144v1#page=4) · [p. 10](https://arxiv.org/pdf/2611.33144v1#page=10) · [p. 11](https://arxiv.org/pdf/2611.33144v1#page=11)
