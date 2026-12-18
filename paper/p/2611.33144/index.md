---
layout: paper-brief
nav_exclude: true
section: paper
title: 'PyRUA-Dex: Learning Programmatic Policies for Dexterous Bimanual Manipulation with Coding Agents'
description: "PyRUA-Dex uses coding agents to refine two-handed robot programs. The frozen code reached 81% success on 11 randomized DexJoCo tasks without runtime LLM calls."
paper_id: arxiv:2611.33144
permalink: /paper/p/2611.33144/
comment_id: paper-2611.33144
date: 2026-12-07
last_modified_at: 2026-12-18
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

### First find a way through, then find the stage that breaks

A dexterous task becomes a setup function that measures the scene and a sequence of stage functions. For example, a cube must be located, grasped, carried and released in a basket. Each function inherits the actual hand and object state and checks its own completion. The runner can revisit failed stages while steps remain. The robot description groups differently named hand joints by roles such as bend, curl and spread. Common primitives can therefore shape a hand, check fingertip contact or commanded-versus-measured joint lag, move the wrist and return a reason if an operation fails. A stage function can react to those readings without calling a coding model. [Program and primitives](https://arxiv.org/pdf/2611.33144v1#page=5) · [Contact and hand interface](https://arxiv.org/pdf/2611.33144v1#page=6)

During exploration, eight coding agents receive different training layouts and unsolved stages. They can checkpoint a simulator and retry a stage without replaying the entire prefix. They share the code that reached each stage. A distiller compares programs on eight fresh training layouts and can combine the most reliable stage functions, testing the combination before accepting it. Refinement then runs the selected code without an agent on 32 fresh training layouts and groups failures by the *first stage missed*. This distinguishes a weak grasp from a later transport that was never reached. A single agent edits the bottleneck and retests it. A separate fixed set of 32 validation layouts decides whether the program improves. The agent sees only aggregate counts. The test robot runs the frozen code. [Exploration and refinement](https://arxiv.org/pdf/2611.33144v1#page=6) · [Selection](https://arxiv.org/pdf/2611.33144v1#page=7)

### What crosses from the simulator to the physical hand?

For the two FR3 arms and 22-joint Sharpa Wave SE hands, the authors calibrate camera poses, hand mounts and actuator response. Deployment inputs include RGB cameras, calibrated head depth, joint positions, and force and contact point at each fingertip. A real execution can reveal a mismatch such as table height or coupled thumb motion. The team updates the simulation and refines again before freezing the new version. The often-quoted 119/192 to 168/192 measures six tasks on **simulated validation layouts**. The photographs and videos document separate physical performances. [Calibrated platform](https://arxiv.org/pdf/2611.33144v1#page=10) · [Table 3 and Fig. 5](https://arxiv.org/pdf/2611.33144v1#page=11) · [Physical demonstrations](https://arxiv.org/pdf/2611.33144v1#page=12)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · DexJoCo rand-full, bimanual Allegro | Three seeds × 50 trials per task and condition. Frozen code scored 81.0%, exploration only 64.1%. The matched online comparison consumed 7.5M LLM tokens per episode. | [§4.5 / Tables 2–3](https://arxiv.org/pdf/2611.33144v1#page=10) |
| Hardware · two FR3 arms and two 22-DoF Sharpa Wave SE hands | The authors demonstrate piano playing and calligraphy with overhead and wrist cameras. These demonstrations have their own task criteria. | [§5](https://arxiv.org/pdf/2611.33144v1#page=11) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

A repeatable task can amortize the search cost over many executions. For a new task, the search starts again, and full randomization within DexJoCo is evidence about new layouts of known tasks. Reporting the first deployment cost alongside runtime tokens would show when reuse pays off. [p. 4](https://arxiv.org/pdf/2611.33144v1#page=4) · [p. 10](https://arxiv.org/pdf/2611.33144v1#page=10) · [p. 11](https://arxiv.org/pdf/2611.33144v1#page=11)

### Related Papers

- [How AGenCode tests hand control programs on unseen objects](/paper/p/2612.20951/)
- [How GrimoDex transfers dexterous skills across robot hands](/paper/p/2612.28344/)
- [How AgentDexSpan represents skills in object coordinates](/paper/p/2612.10606/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 다지 양손 시연은 수집 비용이 높고, 매번 온라인 agent로 제어하면 반복 실행 비용도 크다.
- **기여.** 두 단계의 시뮬레이터 탐색으로 실행 중 상태를 읽는 task별 Python policy를 만든다.
- **핵심 설계.** 여러 탐색 agent가 primitive 조합을 찾고 두 번째 단계에서 무작위 배치의 실패를 진단해 프로그램을 고친다.
- **검증.** DexJoCo 11개 task에서 제어 스텝 예산을 맞추면 고정 policy 81.0%, 온라인 agent 78.2%였다.
- **한계.** task마다 별도 프로그램을 개발했다. 실물 시연과 DexJoCo 시뮬레이션의 손 기종도 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 일단 끝까지 가는 방법을 찾고, 어느 단계가 자주 깨지는지 찾는다

과제를 장면을 측정하는 setup 함수와 순서가 있는 stage 함수들로 나눈다. 예를 들어 큐브를 찾아 잡고 옮겨 바구니에서 놓아야 한다. 각 함수는 직전 단계가 남긴 실제 손·물체 상태에서 출발해 자체 기준으로 완료를 검사한다. 실패하면 남은 step 안에서 다시 시도할 수 있다. 로봇 명세로부터 이름이 다른 손가락 관절들을 굽힘·말기·벌리기 같은 역할로 묶어 공통 primitive를 제공한다. 손 모양을 정하고, 손끝 접촉이나 명령 관절각과 실제 관절각의 차이로 파지를 확인하고, 손목을 이동한 후 실패 이유를 받을 수 있다. Stage 함수는 코딩 모델을 다시 부르지 않고 이 값에 반응한다. [프로그램 형식](https://arxiv.org/pdf/2611.33144v1#page=5) · [손·접촉 인터페이스](https://arxiv.org/pdf/2611.33144v1#page=6)

탐색 단계에서는 여덟 코딩 agent가 서로 다른 학습 배치와 미해결 단계를 받는다. 시뮬레이터를 checkpoint로 되돌려 이전 동작 전체를 반복하지 않고 한 단계씩 재시도하고, 도달한 단계와 코드를 공유한다. Distiller는 새 학습 배치 여덟 개에서 후보 성과를 비교한다. 단계별 최선 함수를 합칠 수도 있지만 합친 버전도 실행해 검증한다. 다음으로 선정한 코드를 agent 없이 새 학습 배치 32개에서 돌려 **처음 놓친 단계**로 실패를 묶는다. 이러면 약한 grasp와 grasp가 실패해 시도조차 못 한 운반을 구분한다. 한 agent가 병목 함수를 고치고 재시험한다. 별도 고정 검증 배치 32개로 버전 채택을 결정하며 agent에게는 집계 횟수만 보인다. 테스트에서는 고정 코드를 실행한다. [탐색과 보강](https://arxiv.org/pdf/2611.33144v1#page=6) · [버전 선정](https://arxiv.org/pdf/2611.33144v1#page=7)

### 실물 손으로 가져가는 것은 무엇인가

FR3 두 대와 22관절 Sharpa Wave SE 양손의 카메라·손 장착 위치·구동 응답을 보정한다. 실행 입력은 RGB 영상, 보정된 머리 카메라 depth, 관절 위치, 손끝마다의 힘과 접촉점이다. 실물에서 테이블 높이나 엄지 관절의 연동 차이가 드러나면 시뮬레이션을 수정하고 다시 보강한 뒤 프로그램을 고정한다. 자주 인용되는 119/192회에서 168/192회로의 증가는 여섯 과제의 **시뮬레이션 검증 배치** 결과다. 실물 연주나 큐브 쌓기는 별도 수행 장면으로 제시된다. [플랫폼 보정](https://arxiv.org/pdf/2611.33144v1#page=10) · [Table 3과 Fig. 5](https://arxiv.org/pdf/2611.33144v1#page=11) · [실물 시연](https://arxiv.org/pdf/2611.33144v1#page=12)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · DexJoCo rand-full, 양손 Allegro | task·조건당 3개 seed × 50회다. 완성 코드 81.0%, 탐색만 수행하면 64.1%였다. 스텝 예산을 맞춘 온라인 비교군은 에피소드당 LLM token 750만 개를 썼다. | [§4.5 / Tables 2–3](https://arxiv.org/pdf/2611.33144v1#page=10) |
| 실물 · FR3 두 대와 손당 22-DoF Sharpa Wave SE | 상부와 손목 카메라를 이용해 피아노와 서예 등을 시연했다. 실물 task는 각각의 기준으로 평가했다. | [§5](https://arxiv.org/pdf/2611.33144v1#page=11) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

반복 작업은 사전에 쓴 탐색 비용을 여러 실행에 나눌 수 있다. 새 task에는 다시 탐색이 필요하고 DexJoCo의 무작위화는 기존 task의 새 배치에 대한 근거다. 첫 배포까지의 비용을 실행 token과 함께 기록하면 몇 번 반복해야 이득인지 판단할 수 있다. [p. 4](https://arxiv.org/pdf/2611.33144v1#page=4) · [p. 10](https://arxiv.org/pdf/2611.33144v1#page=10) · [p. 11](https://arxiv.org/pdf/2611.33144v1#page=11)

### 관련 논문

- [AGenCode가 새로운 물체에서 손 제어 코드의 일반화를 평가하는 방식](/paper/p/2612.20951/)
- [GrimoDex가 서로 다른 로봇 손에 조작 기술을 옮기는 방법](/paper/p/2612.28344/)
- [AgentDexSpan이 물체 좌표계에 기술을 저장하는 방식](/paper/p/2612.10606/)
