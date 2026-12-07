---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Fast-RUA: Post-Training a Real-Time Robot-Use Agent'
paper_id: arxiv:2612.06021
permalink: /paper/p/2612.06021/
comment_id: paper-2612.06021
date: 2026-12-07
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

The model receives images and earlier tool results. The find tool returns object masks. The measure tool uses depth or multiview geometry to return metric measurements. The model keeps variables across turns and issues arm or gripper commands. Qwen3.8-27B is trained on 33,932 decisions from 2,793 successful teacher trajectories, mixed with visual question answering. Cross-entropy supervises a short rationale and code. During LIBERO RL, eight rollouts from the same start receive terminal success feedback. Group-relative advantages update the model on groups with mixed outcomes. [Method and design](https://arxiv.org/pdf/2612.06021v1#page=5)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · held-out RoboLab-120 | Two seeds per task. With the tools, the base model scored 20.0%, supervised training 42.1%, and supervised training plus RL 50.8%. | [Fig. 4](https://arxiv.org/pdf/2612.06021v1#page=6) |
| Hardware · Franka Research 3, external and wrist RGB-D | Five new tasks × 10 trials. The base and trained models used the same tools. Fast-RUA succeeded 5, 8, 7, 7 and 8 times across the five tasks. | [Fig. 6 / Table 2](https://arxiv.org/pdf/2612.06021v1#page=8) |

## Further Analysis

Giving metric geometry a dedicated implementation shortens the work required from the model on every turn. It also puts camera calibration and depth quality on the critical path. A measured contact-to-correction time would be needed to establish responsiveness in a physical contact task. [p. 4](https://arxiv.org/pdf/2612.06021v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06021v1#page=6) · [p. 8](https://arxiv.org/pdf/2612.06021v1#page=8)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 기하 계산을 긴 추론 문장으로 되풀이하면 판단할 때마다 지연이 쌓인다.
- **기여.** 에피소드 안에서 유지되는 Python 세션, 짧은 tool call 지도학습, 시뮬레이션 강화학습을 결합했다.
- **핵심 설계.** 측정은 도구가 맡고 모델은 다음 실행 코드를 출력해 성공 궤적의 선택 확률을 높이도록 학습한다.
- **검증.** 같은 실물 harness에서 base model 9/50회, Fast-RUA 35/50회로 52%p 차이가 났다.
- **한계.** 지연 측정은 tool call 수신 시점에 끝난다. 로봇의 물리 동작은 그 뒤에 실행된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

모델은 영상과 이전 도구 출력을 받는다. find 도구는 물체 mask를, measure 도구는 depth 또는 다중 시점 기하로 계산한 실제 거리 단위 측정값을 돌려준다. 모델은 턴 사이 변수를 유지하고 팔·gripper 명령을 작성한다. Qwen3.8-27B에 성공한 교사 궤적 2,793개의 판단 33,932개와 시각 질의응답을 섞어 짧은 근거·코드를 cross-entropy로 학습한다. LIBERO RL에서는 동일 초기 조건에서 8회 rollout을 수행한다. 성공과 실패가 섞인 그룹 안에서 종결 보상의 상대적 이득으로 모델을 갱신한다. [원문 설계](https://arxiv.org/pdf/2612.06021v1#page=5)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 학습에서 제외한 RoboLab-120 | task당 seed 2개다. 도구를 갖춘 base model 20.0%, 지도학습 후 42.1%, RL까지 적용하면 50.8%였다. | [Fig. 4](https://arxiv.org/pdf/2612.06021v1#page=6) |
| 실물 · Franka Research 3, 외부·손목 RGB-D | 미학습 5개 task를 10회씩 평가했다. 같은 도구를 쓴 Fast-RUA는 task별로 5, 8, 7, 7, 8회 성공했다. | [Fig. 6 / Table 2](https://arxiv.org/pdf/2612.06021v1#page=8) |

## 추가 분석

기하 측정을 별도 도구로 옮기면 매 턴 모델이 해야 할 계산이 줄어든다. 그만큼 카메라 보정과 depth 품질이 중요해진다. 실물 접촉 과제의 반응성을 보려면 접촉 변화부터 첫 보정까지 재야 한다. [p. 4](https://arxiv.org/pdf/2612.06021v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06021v1#page=6) · [p. 8](https://arxiv.org/pdf/2612.06021v1#page=8)
