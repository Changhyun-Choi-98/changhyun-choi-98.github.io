---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Fast-RUA: Post-Training a Real-Time Robot-Use Agent'
description: "Fast-RUA trains a 27B robot agent to issue tool calls in under a second. A Franka arm completed 35 of 50 new trials versus 9 with the base model."
paper_id: arxiv:2612.06021
permalink: /paper/p/2612.06021/
comment_id: paper-2612.06021
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors:
  - Yanjiang Guo
  - Haodong Yan
  - Zhide Zhong
  - Tun Ban
  - Xiang Ji
  - Chenxin Liu
  - Yichen Liu
  - Qingzhou Lu
  - Yibo Ma
  - Chengming Shi
  - Qingyuan Yang
  - Puzhen Yuan
  - Shunkai Zhou
  - Xiang Zhu
  - Haoang Li
  - Jianyu Chen
affiliations:
  - RobotEra RUA Team
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06021v1
aliases: [Fast-RUA]
resource_links:
  - label: Project
    url: https://roboterax.github.io/Fast-RUA
  - label: Code
    url: https://github.com/roboterax/Fast-RUA
summary: Fast-RUA trains a 27B model to call measurement and control tools with a short response. Its complete tool call was received in under
  one second and completed 35/50 novel physical trials with a Franka arm.
summary_ko: Fast-RUA는 27B 모델이 짧은 답으로 측정·제어 도구를 호출하도록 학습한다. 도구 호출 수신까지 1초 미만이었고, Franka 팔의 미학습 실물 과제에서 35/50회 완주했다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, system.rua, family.vlm, agent.tool-use, agent.code-generation,
  goal.inference-acceleration]
featured_tags: [system.rua, trainstage.post-training, metric.latency, metric.real-robot-success-rate]
conditions:
  - label: Qwen3.8-27B · supervised and group-relative robot post-training
    source: Eqs. 1–3 and Fig. 3
    tags: [methodrole.proposed-method, lineage.vlm, learning.supervised-learning, learning.online-rl, trainstage.post-training, objective.next-token-prediction,
      bench.libero, datasource.simulation-data]
    base_model: modelname.qwen
  - label: RoboLab-120 · unseen simulated benchmark
    source: Fig. 4
    tags: [evalenv.simulation, exposure.held-out, unseen.unseen-task, metric.success-rate, protocol.closed-loop-rollout]
  - label: Franka Research 3 · five new hardware tasks
    source: Fig. 6 and Table 2
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, action.cartesian-pose,
      action.gripper-command, unseen.unseen-task, metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, use.policy-input]
      - [modality.rgb-d, cameraview.external-camera, use.policy-input]
  - label: Same-tool base model · hardware
    source: Table 2
    tags: [methodrole.baseline, modelname.qwen, evalenv.real-robot, armmodel.franka-research-3, metric.success-rate]
  - label: Observation to completed tool call
    source: Fig. 5d, §4
    tags: [metric.latency]
figures:
  - image: /paper/p/2612.06021/images/figure-3.webp
    alt:
      en: Demonstrations, post-training and real deployment
      ko: 시연 수집·post-training·실물 배포
    caption:
      en: Read left to right. The center separates supervised tool-call targets from the groups of rewarded rollouts used for RL.
      ko: 왼쪽부터 읽으면 가운데에서 지도학습용 tool call target과 RL용 보상 rollout 그룹이 구분된다.
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.06021v1#page=4
---

## At a Glance

- **Problem.** Recomputing geometry in a long reasoning trace delays every decision.
- **Contribution.** The authors combine a persistent Python session, short supervised tool calls and simulation reinforcement learning.
- **Novelty.** Measurement is delegated to tools. The model learns to emit the next runnable call and to favor trajectories that finish the task.
- **Evidence.** The same hardware harness gave the base model 9/50 and Fast-RUA 35/50, a gain of 52 percentage points.
- **Limitation.** The latency interval ends when the tool call is received. Robot motion follows that timestamp.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A measured target that survives across turns

The agent starts each episode with an instruction, camera views and a fresh Python session. In the illustrated tile task it asks `find` for candidate masks for the “6” tile and the empty pad. `measure` converts a mask or image location into position and size using depth points when available or silhouette constraints from calibrated views otherwise. The program stores the estimates under variable names. After moving closer, it measures the tile again using the old estimate as a hint, issues the grasp and can request another image before placement. The next model call sees printed values, requested views or execution errors. A Python variable persists even if an old image falls outside the visual history budget. [Interaction loop](https://arxiv.org/pdf/2612.06021v1#page=3) · [Tile example and tools](https://arxiv.org/pdf/2612.06021v1#page=4)

### Learn when to call each tool

GPT-6 Astra first uses that same interface in simulation. The simulator’s terminal verdict selects successful teacher trajectories offline and is withheld from the student’s input. Each turn contributes one history–response pair, yielding 33,932 decisions from 2,793 successful trajectories across 306 task settings. Qwen3.8-27B is trained with token cross-entropy on concise text and the executable calls, with thinking mode disabled for robot examples. Visual question answering is mixed in to preserve visual reasoning. This stage supplies examples of useful call sequences before optimizing the student’s own attempts. [Supervision and data construction](https://arxiv.org/pdf/2612.06021v1#page=4) · [SFT objective](https://arxiv.org/pdf/2612.06021v1#page=5)

During online RL the student generates its own calls on LIBERO. Eight attempts share a task and initial state. Mixed-success groups give positive or negative advantage relative to that group. Uniform outcomes carry no relative signal. All generated text and code in an episode share its terminal advantage. Camera observations and tool output are conditioning data and masked out of the update. At deployment the physical Franka implements the same interface with external and wrist RGB-D cameras and its own controller. For a mistaken tile location the policy can spend another turn observing and measuring before it moves. The reported sub-second decision latency and success over a whole multi-turn trial therefore measure different parts of the process. [RL update](https://arxiv.org/pdf/2612.06021v1#page=5) · [Real hardware and trial counts](https://arxiv.org/pdf/2612.06021v1#page=8)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · held-out RoboLab-120 | Two seeds per task. With the tools, the base model scored 20.0%, supervised training 42.1%, and supervised training plus RL 50.8%. | [Fig. 4](https://arxiv.org/pdf/2612.06021v1#page=6) |
| Hardware · Franka Research 3, external and wrist RGB-D | Five new tasks × 10 trials. The base and trained models used the same tools. Fast-RUA succeeded 5, 8, 7, 7 and 8 times across the five tasks. | [Fig. 6](https://arxiv.org/pdf/2612.06021v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.06021v1#page=8) |

## Further Analysis

Giving metric geometry a dedicated implementation shortens the work required from the model on every turn. It also puts camera calibration and depth quality on the critical path. A measured contact-to-correction time would be needed to establish responsiveness in a physical contact task. [p. 4](https://arxiv.org/pdf/2612.06021v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06021v1#page=6) · [p. 8](https://arxiv.org/pdf/2612.06021v1#page=8)

### Related Papers

- [What Lento 1.0 measures as time per action](/paper/p/2612.18627/)
- [What SPAR-9B includes in its JSON action latency](/paper/p/2612.22941/)
- [How RUAcc-3D reduces repeated robot tool calls](/paper/p/2612.11103/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 기하 계산을 긴 추론 문장으로 되풀이하면 판단할 때마다 지연이 쌓인다.
- **기여.** 에피소드 안에서 유지되는 Python 세션, 짧은 tool call 지도학습, 시뮬레이션 강화학습을 결합했다.
- **핵심 설계.** 측정은 도구가 맡고 모델은 다음 실행 코드를 출력해 성공 궤적의 선택 확률을 높이도록 학습한다.
- **검증.** 같은 실물 harness에서 base model 9/50회, Fast-RUA 35/50회로 52%p 차이가 났다.
- **한계.** 지연 측정은 tool call 수신 시점에 끝난다. 로봇의 물리 동작은 그 뒤에 실행된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 여러 턴에 걸쳐 같은 좌표를 고쳐 쓴다

한 에피소드는 지시문·카메라 영상과 새 Python 세션으로 시작한다. 원문의 숫자 타일 예에서는 `find`로 숫자 6 타일과 빈 칸의 후보 mask를 찾는다. `measure`는 mask나 영상 위치를 물체 중심과 크기로 바꾼다. Depth가 있으면 해당 점들을 쓰고 RGB만 있으면 여러 시점의 실루엣과 카메라 기하를 이용한다. 프로그램은 측정값을 변수에 저장한다. 가까이 이동한 뒤 옛 추정치를 단서로 타일을 다시 측정하고 집는다. 놓기 전 새 영상을 요청할 수도 있다. 다음 모델 호출은 출력된 숫자·요청한 영상·실행 오류를 받는다. 오래된 영상이 context에서 빠져도 Python 변수의 값은 남아 있다. [상호작용 루프](https://arxiv.org/pdf/2612.06021v1#page=3) · [타일 사례와 도구](https://arxiv.org/pdf/2612.06021v1#page=4)

### 언제 무엇을 호출할지 어떻게 학습하나

먼저 GPT-6 Astra가 같은 인터페이스로 시뮬레이션을 수행한다. 시뮬레이터의 최종 판정은 성공한 교사 trajectory를 오프라인에서 고르는 데만 쓰고 학생에게 보여 주는 이력에서는 제외한다. 매 턴의 이력과 교사의 다음 응답이 학습 쌍 하나다. 과제 설정 306개에서 성공 시연 2,793개, 총 33,932번의 판단을 얻었다. Qwen3.8-27B는 로봇 예제의 thinking mode를 끄고 짧은 설명과 실행할 호출을 token cross-entropy로 학습한다. 시각 추론 능력을 유지하도록 visual question answering도 섞는다. 이 단계에서 도구를 쓸 만한 순서를 먼저 배운 뒤 자기 시행의 결과를 개선한다. [교사 데이터와 supervision](https://arxiv.org/pdf/2612.06021v1#page=4) · [SFT 목적함수](https://arxiv.org/pdf/2612.06021v1#page=5)

온라인 RL에서는 학생이 LIBERO에서 직접 코드를 생성한다. 같은 과제·초기 상태를 여덟 번 시도하고 성공과 실패가 섞인 그룹 안에서 상대 advantage를 계산한다. 모두 같은 결과면 비교 신호가 없다. 한 시도의 여러 턴에서 생성한 텍스트와 코드에는 같은 최종 advantage가 들어가고, 카메라 관측과 도구 반환값은 입력으로만 쓰며 업데이트 대상에서 제외한다. 실물 Franka는 외부·손목 RGB-D 카메라와 자체 제어기로 같은 API를 제공한다. 타일 위치가 맞지 않으면 모델이 한 턴을 더 써서 다시 보고 측정할 수 있다. 따라서 1초 미만이라는 턴별 판단 지연과 여러 턴을 거친 과제 완주율은 서로 다른 지표다. [RL 업데이트](https://arxiv.org/pdf/2612.06021v1#page=5) · [실물 장비와 시행 수](https://arxiv.org/pdf/2612.06021v1#page=8)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 학습에서 제외한 RoboLab-120 | task당 seed 2개다. 도구를 갖춘 base model 20.0%, 지도학습 후 42.1%, RL까지 적용하면 50.8%였다. | [Fig. 4](https://arxiv.org/pdf/2612.06021v1#page=6) |
| 실물 · Franka Research 3, 외부·손목 RGB-D | 미학습 5개 task를 10회씩 평가했다. 같은 도구를 쓴 Fast-RUA는 task별로 5, 8, 7, 7, 8회 성공했다. | [Fig. 6](https://arxiv.org/pdf/2612.06021v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.06021v1#page=8) |

## 추가 분석

기하 측정을 별도 도구로 옮기면 매 턴 모델이 해야 할 계산이 줄어든다. 그만큼 카메라 보정과 depth 품질이 중요해진다. 실물 접촉 과제의 반응성을 보려면 접촉 변화부터 첫 보정까지 재야 한다. [p. 4](https://arxiv.org/pdf/2612.06021v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06021v1#page=6) · [p. 8](https://arxiv.org/pdf/2612.06021v1#page=8)

### 관련 논문

- [Lento 1.0의 동작당 시간에 포함되는 처리 단계](/paper/p/2612.18627/)
- [SPAR-9B가 JSON 명령을 내릴 때 측정한 지연의 범위](/paper/p/2612.22941/)
- [RUAcc-3D가 반복되는 로봇 도구 호출을 줄이는 원리](/paper/p/2612.11103/)
