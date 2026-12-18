---
layout: paper-brief
nav_exclude: true
section: paper
title: 'CaAP: Code as Adaptive Policies for Cold-Start Robot Manipulation'
description: "CaAP preserves program state during robot control handoffs and reuses repairs. LIBERO-PRO ever-success rose from 53.9% to 73.1% after adaptation and program selection."
paper_id: arxiv:2611.40563
permalink: /paper/p/2611.40563/
comment_id: paper-2611.40563
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-30
language: en
comments: true
authors:
  - Pianran Huang
  - Ziyi Liu
  - Zhaoxin Luo
  - Qichen Tan
  - Jiajie Xu
  - He Huang
  - Min Zhang
  - Zhijun Li
affiliations:
  - Harbin Institute of Technology
  - Soochow University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.40563v1
aliases: [CaAP]
resource_links:
  - label: Project
    url: https://hollow2003.github.io/CaAP-ProjectPage
summary: CaAP lets a running program yield control with its scene and state intact, then saves useful repairs across trials. On LIBERO-PRO its
  cold-start ever-success was 53.9%, rising to 73.1% after adaptation and program selection.
summary_ko: CaAP는 실행 중인 프로그램이 장면과 상태를 보존하며 제어권을 넘기고, 다음 시행에 쓸 수정법을 저장한다. LIBERO-PRO에서 cold-start ever-success는 53.9%, 적응과 프로그램 선택 뒤에는 73.1%였다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, system.code-as-policy, agent.code-generation,
  agent.failure-recovery, agent.episodic-memory]
featured_tags: [agent.failure-recovery, trainstage.test-time-adaptation, bench.libero-pro, metric.simulation-success-rate]
conditions:
  - label: LIBERO-PRO · cold-start monitoring and handoff
    source: Table 1, §§3 and 5
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero-pro, exposure.zero-shot,
      execution.event-triggered-control, agent.replanning, metric.success-rate, protocol.closed-loop-rollout]
  - label: LIBERO-PRO · 15 adaptation trials and selection
    source: Fig. 5
    tags: [evalenv.simulation, bench.libero-pro, trainstage.test-time-adaptation, agent.skill-library, metric.success-rate]
  - label: CaP-Agent0 · cold-start comparison
    source: Table 1 and §5.2
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: Hardware · ingredient pouring
    source: Fig. 7
    tags: [evalenv.real-robot, embodiment.mobile-manipulator, eef.parallel-gripper, task.pouring, protocol.qualitative-demo]
figures:
  - image: /paper/p/2611.40563/images/figure-2.webp
    alt:
      en: Adaptive observation window, handoff and cross-trial memory
      ko: 관측 구간·제어권 인계·시행 간 기억
    caption:
      en: Follow the upper path for a within-trial handoff and the lower path for lessons passed to a later trial.
      ko: 위 경로에서는 한 시행 안의 제어권 인계를, 아래 경로에서는 다음 시행에 전달하는 교훈을 볼 수 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.40563v1#page=3
  - image: /paper/p/2611.40563/images/figure-S4.webp
    alt:
      en: Agent and wrist views during a failed grasp, handoff, lift and placement
      ko: 빈 grasp·handoff·들기·배치를 두 카메라로 본 순서
    caption:
      en: Follow the top and wrist views across columns. The first grasp closes empty, a later pinch lifts the bowl, and the last two columns verify transport and release.
      ko: 같은 열의 외부·손목 영상을 짝지어 본다. 처음에는 빈손으로 닫히고, 뒤의 pinch에서 그릇을 들어 마지막 두 열에서 운반과 배치를 확인한다.
    locator: Fig. S4
    source: https://arxiv.org/pdf/2611.40563v1#page=17
---

## At a Glance

- **Problem.** If a failed program runs to completion, it may leave the object in a pose from which recovery is harder.
- **Contribution.** The program chooses when to capture observations, then suspends execution when an assumption fails.
- **Novelty.** Heritable Handoff preserves execution context. LoreCraft turns trial records into lessons and callable tools.
- **Evidence.** Before task-specific adaptation, LIBERO-PRO ever-success was 53.9% and final-state success was 49.6%.
- **Limitation.** The 73.1% figure includes 15 adaptation trials per task and a separate validation choice.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A program can ask for the next decision before it finishes

Follow the bowl-on-plate trial. The agent segments the bowl and plate and stores their measured geometry. It writes a code block that opens a monitoring window, approaches, closes the gripper and checks finger opening. The fingers almost close completely, suggesting an empty grasp. The block opens them, retreats and deliberately hands control back with the measured width and the reason. The subsequent transport statements never run. State persists, so the next block can remeasure the displaced bowl and try the rim. A handoff is an intentional exit with diagnostics. [Monitoring windows](https://arxiv.org/pdf/2611.40563v1#page=4) · [Handoff](https://arxiv.org/pdf/2611.40563v1#page=5) · [Bowl trial, Table S7 and Fig. S5](https://arxiv.org/pdf/2611.40563v1#page=18)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

The code chooses what interval to record and whether to keep its endpoints, sample it uniformly or extract visual-change keyframes. The runtime budgets at most six frames per window, two windows per block and 64 frames per trial. A visual observer called Witness describes the selected frames. Its report enters the ledger **only when the block exits**. During a later attempt the gripper width and segmentation suggest the bowl lifted, but Witness cannot see it following the hand. The agent requests a verification block, checks the heights of segmented bowl points, then carries and places it. This example explains both why the current code needs an early exit and why a visual report alone cannot determine task success. [Capture and timing](https://arxiv.org/pdf/2611.40563v1#page=4) · [Recorded disagreement and resolution](https://arxiv.org/pdf/2611.40563v1#page=18)

### What can be reused in the next trial?

After a trial, LoreCraft aligns executed API calls with visual changes and receives the final outcome. *Lore* stores declarative conditions such as how to verify a grasp. *Craft* stores reusable executable procedures parameterized by current observations. A failed episode can still contribute a grasp that visibly worked. Without aligned evidence the updaters leave the memory as it is. Only the updaters receive the outcome label. This separates within-trial recovery from the extra simulation trials used for the post-adaptation success rate. The 15 adaptation trials and roughly 19 validation rollouts per task belong to that latter protocol. [LoreCraft](https://arxiv.org/pdf/2611.40563v1#page=5) · [Selection and adaptation](https://arxiv.org/pdf/2611.40563v1#page=7)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · LIBERO-PRO, 50 evaluation seeds per task | The published CaP-Agent0 baseline averaged 18.0%. CaAP reached 49.6% final-state success and 53.9% ever-success. | [Table 1](https://arxiv.org/pdf/2611.40563v1#page=6) |
| Simulation · adaptation and selection | After 15 online trials and about 19 validation rollouts per task, the selected programs reached 73.1% ever-success on disjoint seeds. | [Fig. 5](https://arxiv.org/pdf/2611.40563v1#page=7) |
| Hardware · pouring with a parallel gripper | One arm of a mobile bimanual robot handled different placements in the authors’ pouring demonstration. | [Fig. 7](https://arxiv.org/pdf/2611.40563v1#page=9) |

## Further Analysis

“Reached the goal once” and “left the scene solved” answer different questions. Retaining the current scene makes an object that has tipped a recoverable event only when the agent can see it and has an appropriate recovery primitive. The two success definitions help reveal that gap. [p. 5](https://arxiv.org/pdf/2611.40563v1#page=5) · [p. 7](https://arxiv.org/pdf/2611.40563v1#page=7) · [p. 9](https://arxiv.org/pdf/2611.40563v1#page=9)

### Related Papers

- [Where ReCaP resumes execution after a code repair](/paper/p/2612.17848/)
- [How SCALPEL checks the physical handoff after a code edit](/paper/p/2612.23648/)
- [When a robot should repair a step, replan or stop](/paper/p/2612.06597/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 잘못된 프로그램이 끝까지 실행되면 물체가 복구하기 어려운 자세에 놓일 수 있다.
- **기여.** 코드가 관측을 남길 시점을 지정하고, 전제 조건이 깨지면 실행을 중단해 다음 판단으로 넘긴다.
- **핵심 설계.** Heritable Handoff가 실행 맥락을 보존한다. LoreCraft는 시행 이력에서 교훈과 호출 가능한 도구를 만든다.
- **검증.** task별 적응 전 LIBERO-PRO의 ever-success는 53.9%, 최종 상태 성공률은 49.6%였다.
- **한계.** 73.1%에는 task당 적응 15회와 별도의 validation 기반 프로그램 선택이 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 코드가 끝나기 전에 다음 판단을 요청할 수 있다

그릇을 접시 위에 놓는 원문 시행을 따라가 보자. Agent가 그릇과 접시를 분할해 기하 정보를 저장하고, 관측 구간을 연 뒤 접근·gripper 닫기·손가락 벌어짐 확인을 수행하는 코드 블록을 쓴다. 손가락이 거의 끝까지 닫혀 빈손일 가능성이 높다. 블록은 손을 열고 후퇴한 다음 실측 너비와 이유를 남겨 의도적으로 제어권을 넘긴다. 뒤의 운반 명령은 실행하지 않는다. 현재 상태와 저장한 변수가 이어지므로 다음 블록은 밀려난 그릇을 다시 측정하고 테두리를 잡을 수 있다. 이렇게 진단 정보를 남기고 멈추는 것이 handoff다. [관측 구간](https://arxiv.org/pdf/2611.40563v1#page=4) · [Handoff](https://arxiv.org/pdf/2611.40563v1#page=5) · [그릇 시행, Table S7·Fig. S5](https://arxiv.org/pdf/2611.40563v1#page=18)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

어느 구간을 볼지, 처음과 끝·균일 간격·영상 변화가 큰 keyframe 중 무엇을 쓸지는 생성 코드가 정한다. 실행기는 구간당 최대 6프레임, 블록당 두 구간, 시행당 64프레임을 배분한다. 시각 관찰자 Witness의 설명은 **현재 블록이 종료한 뒤에만** 원장에 들어간다. 원문의 다음 시도에서 gripper 너비와 분할 결과는 그릇을 들었다고 시사하지만 Witness는 영상에서 이를 확인하지 못한다. 다음 블록이 그릇 점들의 실제 높이로 불일치를 해소한 뒤 운반하고 놓는다. 코드에 조기 종료가 필요한 이유와 시각 보고 하나만으로 성공을 확정하기 어려운 이유를 함께 보여 주는 사례다. [관측 예산과 반환 시점](https://arxiv.org/pdf/2611.40563v1#page=4) · [불일치와 검증 기록](https://arxiv.org/pdf/2611.40563v1#page=18)

### 다음 시행으로 무엇을 넘기나

시행 후 LoreCraft가 실제 호출된 API와 영상 변화를 맞춰 보고 최종 결과를 받는다. *Lore*는 grasp를 확인할 조건 같은 선언적 교훈이고, *Craft*는 현재 관측을 인자로 쓰는 재사용 가능한 실행 절차다. 전체 시행이 실패해도 특정 grasp가 됐다는 근거가 있으면 그 부분을 보관할 수 있다. 영상과 코드가 맞물리는 근거가 없으면 메모리를 갱신하지 않는다. 최종 정답은 updater만 받는다. 이렇게 한 시행 안의 복구와 여러 시행을 쓴 적응을 구분해야 한다. 적응 후 성공률에는 과제당 15회 적응 시행과 약 19회 검증 rollout이 들어간다. [LoreCraft](https://arxiv.org/pdf/2611.40563v1#page=5) · [적응과 선정 절차](https://arxiv.org/pdf/2611.40563v1#page=7)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · LIBERO-PRO, task당 평가 seed 50개 | 공개된 CaP-Agent0 비교값은 18.0%였다. CaAP의 최종 상태 성공률은 49.6%, 도중 한 번이라도 성공한 비율은 53.9%였다. | [Table 1](https://arxiv.org/pdf/2611.40563v1#page=6) |
| 시뮬레이션 · 적응과 선택 | task당 온라인 적응 15회와 평균 약 19회의 validation rollout 뒤 고른 코드는 별도 평가 seed에서 73.1% ever-success를 기록했다. | [Fig. 5](https://arxiv.org/pdf/2611.40563v1#page=7) |
| 실물 · 평행 gripper로 따르기 | 저자들은 이동형 양팔 로봇의 한 팔로 배치를 바꿔 가며 재료를 따르는 과제를 시연했다. | [Fig. 7](https://arxiv.org/pdf/2611.40563v1#page=9) |

## 추가 분석

도중에 한 번 목표에 도달한 것과 장면을 성공 상태로 남겨 둔 것은 서로 다른 결과다. 물체가 넘어져도 현재 장면에서 이어갈 수 있지만 agent가 변화를 보고 복구 동작을 수행할 수 있어야 한다. 두 성공 기준을 함께 쓰면 이 차이를 볼 수 있다. [p. 5](https://arxiv.org/pdf/2611.40563v1#page=5) · [p. 7](https://arxiv.org/pdf/2611.40563v1#page=7) · [p. 9](https://arxiv.org/pdf/2611.40563v1#page=9)

### 관련 논문

- [ReCaP가 코드 수정 후 실행을 재개하는 위치](/paper/p/2612.17848/)
- [SCALPEL이 코드 수정 전후의 물리 상태를 점검하는 방법](/paper/p/2612.23648/)
- [실패한 동작을 고칠지, 다시 계획할지, 멈출지 결정하는 기준](/paper/p/2612.06597/)
