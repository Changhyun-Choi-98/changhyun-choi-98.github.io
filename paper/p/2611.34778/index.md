---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents'
description: "When should a robot agent write feedback code, delegate a task or intervene after an error? Eight simulation benchmarks show how the answer depends on the initial policy."
paper_id: arxiv:2611.34778
permalink: /paper/p/2611.34778/
comment_id: paper-2611.34778
date: 2026-12-07
last_modified_at: 2026-12-18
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

### From an instruction to a motor command

Think of a request to grasp the red cube. A harness specifies the images, task notes, history and tools visible to the language model. One design asks it for a 3D gripper pose directly. Another lets it mark an image target and pass a language subgoal to an already trained VLA, which produces the motor actions. A third lets generated Python call a detector, combine the image location with depth to recover a 3D target, then call a motion primitive. In the last case a depth error becomes a wrong motion target. A VLA using live RGB may correct some of that error during the approach. This is why changing the action interface can change results with exactly the same language model. [Harness, Fig. 2](https://arxiv.org/pdf/2611.34778v1#page=3) · [Action interfaces](https://arxiv.org/pdf/2611.34778v1#page=4) · [Depth ablation](https://arxiv.org/pdf/2611.34778v1#page=5)

### Preparing a program and deciding when to call back

The coding model can prepare a free-form program for a task before test time. That program can read new observations, check whether the gripper holds the object, retry, or choose another subgoal. During development it can be run on training layouts and revised using action logs and outcomes. A selection rule keeps a revision when training success improves without a major regression on previously solved cases. Blind evaluation then runs the selected version. In *offline* mode the code still reads live state, even though no VLM is called. *Semi-online* execution calls the model when a guard detects a stall or failure. A fully online agent repeatedly decides what to do with current feedback. These names describe the timing of **model calls**, not whether the robot has feedback. [Timing and guards](https://arxiv.org/pdf/2611.34778v1#page=5) · [Code evolution and selection](https://arxiv.org/pdf/2611.34778v1#page=7) · [Execution modes](https://arxiv.org/pdf/2611.34778v1#page=8)

The authors compare these choices over different benchmark–controller pairs. They score task completion and count VLM calls and wait time separately. A cheaper call pattern only helps if the program can recognize the situations that need another decision. The results below retain the benchmark and whether offline revision has already happened, since both affect that tradeoff. [Composition across benchmarks](https://arxiv.org/pdf/2611.34778v1#page=9) · [Call counts](https://arxiv.org/pdf/2611.34778v1#page=20)

## Findings

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · five shared benchmarks before refinement | Fixed code reached 37.8% with zero calls, error-triggered 41.7% with 0.9 calls per episode, and the online tool agent 46.1% with 6.7 calls. | [Appendix F](https://arxiv.org/pdf/2611.34778v1#page=20) |
| Simulation · benchmark-specific configurations | Rerun π₀.₅ versus the best harness configuration scored 25.5% versus 68.3% on VLABench, and 97.2% versus 96.1% on standard LIBERO. | [Table 2](https://arxiv.org/pdf/2611.34778v1#page=9) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="en" %}

## Further Analysis

The marginal value of calling the model depends on the program already in hand. After eight refinement rounds, fixed code and error-triggered calls scored 77.5% and 77.7% on a separate set of 186 matched settings. Comparing call policies requires recording the code-development budget. [p. 9](https://arxiv.org/pdf/2611.34778v1#page=9) · [p. 19](https://arxiv.org/pdf/2611.34778v1#page=19) · [p. 20](https://arxiv.org/pdf/2611.34778v1#page=20)

### Related Papers

- [When Reasoning on Call asks an agent for help](/paper/p/2611.26341/)
- [How often Astra needs to check a delegated VLA on RoboMME](/paper/p/2612.26742/)
- [How PLAMI reduces the cost of long-horizon planning](/paper/p/2612.19034/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 더 큰 모델과 더 많은 호출을 함께 쓰면 harness의 어느 부분에서 성능이 올랐는지 가리기 쉽다.
- **기여.** 일곱 가지 통제 실험으로 로봇 policy를 고정한 채 지각, 위임, 코드 실행과 복구를 분석했다.
- **핵심 설계.** X-Harness는 미리 만든 feedback code와 선택적인 온라인 추론을 결합하고 수정한 코드를 이전 사례에서 다시 검사한다.
- **검증.** 사전 코드 개선 전, 공통 시뮬레이션 benchmark 5종에서 실패 감지 후 호출을 추가하자 성공률이 37.8%에서 41.7%로 올랐다.
- **한계.** benchmark마다 가장 강한 구성이 달랐다. 연구 범위는 시뮬레이션 rollout이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 질문과 통제 조건

### “빨간 큐브를 집어라”가 모터 명령이 되기까지

Harness는 언어 모델이 어떤 영상·메모·이력·도구를 받고 어떤 형식으로 동작을 내보낼지 정한다. 한 설계에서는 모델이 영상만 보고 gripper의 3D pose를 직접 정한다. 다른 설계에서는 영상에 목표점을 표시하고 “이 큐브를 잡아라”라는 subgoal을 학습된 VLA에 넘긴다. 그때 실제 motor action은 VLA가 만든다. 세 번째 방식에서는 모델이 쓴 Python이 detector의 영상 위치와 depth로 3D 목표를 구해 motion primitive를 호출한다. 마지막 경로에서는 depth 오차가 곧바로 모션 목표의 오차가 된다. RGB를 다시 보며 접근하는 VLA는 그 오차 일부를 실행 중에 보정할 수 있다. 같은 언어 모델로도 action 인터페이스에 따라 결과가 달라지는 이유다. [Harness, Fig. 2](https://arxiv.org/pdf/2611.34778v1#page=3) · [Action 비교](https://arxiv.org/pdf/2611.34778v1#page=4) · [Depth ablation](https://arxiv.org/pdf/2611.34778v1#page=5)

### 코드를 언제 만들고 모델은 언제 다시 부르나

코딩 모델은 평가 전에 task별 Python 프로그램을 만들 수 있다. 이 프로그램은 새 관측을 읽어 손안에 물체가 있는지 검사하고, 다시 시도하거나 다음 subgoal로 넘어간다. 개발 중에는 학습용 배치에서 코드를 실행하고 action 기록과 성공 여부를 보고 수정한다. 새 버전은 학습 과제 성과가 나아지면서 이전 성공 사례에 큰 퇴행이 없을 때 채택한다. 이후 보지 않은 평가 사례에 그 버전을 쓴다. *Offline*에서는 VLM을 부르지 않아도 코드가 현재 센서값을 계속 읽는다. *Semi-online*에서는 코드의 검사 조건이 정체나 실패를 포착할 때 모델을 부른다. 완전한 online agent는 최신 피드백으로 동작을 여러 번 결정한다. 이 구분이 가리키는 것은 **모델 호출 시점**이다. [호출 시점과 실패 감시](https://arxiv.org/pdf/2611.34778v1#page=5) · [코드 수정본 선택](https://arxiv.org/pdf/2611.34778v1#page=7) · [실행 방식](https://arxiv.org/pdf/2611.34778v1#page=8)

저자들은 benchmark와 controller 조합을 바꾸어 이 설계들을 실행하고, 과제 성공과 VLM 호출 횟수·대기 시간을 따로 측정한다. 프로그램이 스스로 알아차릴 수 없는 실패라면 호출을 줄였을 때 복구 기회도 사라진다. 아래의 수치는 이 차이를 읽을 수 있도록 어떤 benchmark인지, 평가 전에 코드를 개선한 조건인지 함께 제시한다. [Benchmark별 조합](https://arxiv.org/pdf/2611.34778v1#page=9) · [호출 횟수](https://arxiv.org/pdf/2611.34778v1#page=20)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 사전 개선 전 공통 5종 | 고정 코드는 호출 0회에 37.8%, 실패 감지 호출은 평균 0.9회에 41.7%, 온라인 도구 에이전트는 6.7회에 46.1%였다. | [Appendix F](https://arxiv.org/pdf/2611.34778v1#page=20) |
| 시뮬레이션 · benchmark별 구성 | 재실행한 π₀.₅와 최고 harness 구성은 VLABench에서 25.5%와 68.3%, 표준 LIBERO에서 97.2%와 96.1%였다. | [Table 2](https://arxiv.org/pdf/2611.34778v1#page=9) |

{% assign detail_figure = page.figures[1] %}
{% include paper-figure.html figure=detail_figure lang="ko" %}

## 추가 분석

실행 중 모델을 부를 가치는 그때 이미 갖춘 코드의 품질에 달렸다. 개선 8회 뒤 별도의 공통 설정 186개에서는 고정 코드 77.5%, 실패 감지 후 호출 77.7%였다. 호출 규칙을 비교하려면 코드 개발 예산도 기록해야 한다. [p. 9](https://arxiv.org/pdf/2611.34778v1#page=9) · [p. 19](https://arxiv.org/pdf/2611.34778v1#page=19) · [p. 20](https://arxiv.org/pdf/2611.34778v1#page=20)

### 관련 논문

- [Reasoning on Call이 에이전트에게 도움을 요청하는 시점](/paper/p/2611.26341/)
- [RoboMME에서 Astra가 VLA에 맡긴 과제를 확인하는 주기의 영향](/paper/p/2612.26742/)
- [PLAMI가 긴 조작 과제에서 계획 비용을 줄이는 방법](/paper/p/2612.19034/)
