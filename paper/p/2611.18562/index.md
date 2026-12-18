---
layout: paper-brief
nav_exclude: true
section: paper
title: Training Reasoning Models in Simulation to Natively Use Real Robots
description: "PEAR trains reasoning models to control robots using success rewards in simulation. On an unseen dual-arm YAM, it completed 18 of 30 trials versus 0 for the base model."
paper_id: arxiv:2611.18562
permalink: /paper/p/2611.18562/
comment_id: paper-2611.18562
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-13
language: en
comments: true
authors:
  - Jiaming Tang
  - Zhuoyang Zhang
  - Junxian Guo
  - Fangzhou Zhao
  - Yilong Zhao
  - Zekai Li
  - Xingyang Li
  - Yuyang Zhao
  - Song Bian
  - Zhijian Liu
  - Song Han
affiliations:
  - Massachusetts Institute of Technology
  - University of California, Berkeley
  - University of California San Diego
  - NVIDIA
  - Inco AI
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2611.18562v2
aliases: [PEAR, Robot-Use Reinforcement Learning, RURL]
resource_links:
  - label: Code
    url: https://github.com/mit-han-lab/pear
  - label: Weights
    url: https://huggingface.co/mit-han-lab/Qwen3.8-27B-PEAR
summary: PEAR learns multi-turn robot control from simulator success rewards. A model trained on LIBERO and RoboDojo completed 18/30 physical
  trials on a previously unseen dual-arm YAM, versus 0/30 for the base model.
summary_ko: PEAR는 시뮬레이터의 성공 보상으로 여러 턴에 걸친 제어를 학습한다. LIBERO와 RoboDojo에서 학습한 모델은 처음 본 양팔 YAM에서 18/30회 성공했고 base model은 0/30회였다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, system.rua, family.vlm, trainstage.post-training,
  agent.tool-use]
featured_tags: [system.rua, learning.online-rl, transfer.sim-to-real, metric.real-robot-success-rate]
conditions:
  - label: Qwen3.8-27B · group-relative simulation training
    source: §3 and Fig. 1
    tags: [methodrole.proposed-method, lineage.vlm, learning.online-rl, trainstage.post-training, bench.libero, datasource.simulation-data, action.cartesian-pose,
      action.gripper-command, modality.rgb, modality.proprioception, bench.robodojo]
    base_model: modelname.qwen
  - label: Reasoning effort · same BF16 model on LIBERO
    source: Fig. 9 and Table 3
    tags: [evalenv.simulation, bench.libero, probe.controlled-ablation, metric.success-rate, protocol.closed-loop-rollout]
  - label: Physical YAM · simulation-trained model
    source: Fig. 7 and Table 7
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, transfer.sim-to-real, task.grasping, metric.success-rate, protocol.closed-loop-rollout]
  - label: YAM · untrained base reference
    source: Fig. 7
    tags: [methodrole.baseline, modelname.qwen, evalenv.real-robot, armcount.bimanual, metric.success-rate]
figures:
  - image: /paper/p/2611.18562/images/figure-1.webp
    alt:
      en: Simulated robot-use training and real deployment
      ko: 시뮬레이션 robot-use 학습과 실물 전이
    caption:
      en: Trace the model’s pose output to the simulator on the left and the same interaction pattern on the physical robot at right.
      ko: 모델의 pose 출력이 왼쪽 시뮬레이터와 오른쪽 실물 로봇에서 같은 형식으로 전달되는 경로를 따라가면 된다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2611.18562v2#page=1
  - image: /paper/p/2611.18562/images/figure-2.webp
    alt:
      en: One robot turn from observed gripper state through pose execution to a new image
      ko: 관측한 gripper 상태에서 목표 pose 실행 후 새 영상까지의 한 턴
    caption:
      en: Read the lower row from left to right. The model chooses a relative move for the eraser; the controller returns what was actually reached. The strip below retains previous turns.
      ko: 아래쪽 로봇 행을 왼쪽에서 오른쪽으로 읽으면 지우개 쪽으로 보정한 목표와 제어기가 실제 도달한 상태를 구분할 수 있다. 맨 아래 띠에는 이전 턴들이 쌓인다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.18562v2#page=3
  - image: /paper/p/2611.18562/images/figure-7.webp
    alt:
      en: Physical pickup and alignment sequences, success counts, and two qualitative demonstrations
      ko: 실물 집기·블록 정렬 장면과 성공 횟수, 별도 정성 시연 두 가지
    caption:
      en: The top two rows show the scored tasks and their separate denominators. The examples in panel c were evaluated outside the 30 trials.
      ko: 위 두 행의 오른쪽 막대는 집기 20회와 정렬 10회를 따로 센다. 아래 패널 c의 시연은 이 30회 밖의 사례다.
    locator: Fig. 7
    source: https://arxiv.org/pdf/2611.18562v2#page=8
---

## At a Glance

- **Problem.** Open reasoning models can describe a manipulation but frequently choose inaccurate poses for execution.
- **Contribution.** PEAR lets the reasoning model practice the entire observation–action cycle in simulation.
- **Novelty.** Relative rewards across attempts reinforce sequences of text reasoning and Cartesian tool actions that finish the task.
- **Evidence.** On LIBERO, the same trained BF16 model scored 74.4% at the highest reasoning effort and 21.9% at low effort.
- **Limitation.** Hardware evaluation covers two tasks. Model throughput during RL and the latency of a deployed robot turn are different measurements.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A single turn, from pixels to the next image

Imagine the robot has to lift an eraser. The task, robot-specific camera and frame descriptions, and all earlier turns stay in context. The current turn adds camera images and a JSON record of the named parts of the robot. Reading its gripper position alongside the images lets Qwen3.8-27B decide whether to approach, descend or close. There is no supplied eraser pose, grasp detector or pick routine. In the paper’s illustrated turn the fingers are above the eraser, so the model requests a downward move and a small lateral correction. [Fig. 2 and the action protocol](https://arxiv.org/pdf/2611.18562v2#page=3)

An action is a JSON **change** for each named quantity. A zero leaves that quantity as it is. Translations are in centimetres and angles in radians, in the frame described for that robot. Each action specifies a controller target at pose level. Inverse kinematics converts the target into joint commands. When the arm settles at the target or is blocked, the controller returns the measured state and new camera views. If the eraser stayed on the table, that discrepancy is visible on the next turn. Success, an exhausted step or context budget, or a malformed response can terminate a simulated episode. [§3.1](https://arxiv.org/pdf/2611.18562v2#page=4) · [Prompt, Appendix H](https://arxiv.org/pdf/2611.18562v2#page=20)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

### How an entire attempt becomes a learning signal

PEAR is the training infrastructure. Robot-use reinforcement learning (RURL) is the update it runs. Starting from the **same task and initial state**, the rollout workers sample eight full episodes. The simulator gives each finished episode one terminal reward, 1 for success or 0 otherwise. For episode *i*, the advantage is its reward minus the group mean, divided by the group standard deviation plus a small constant. For example, if two of eight attempts succeed, the mean is 0.25. The successes have positive advantage and the other six negative advantage. Every generated reasoning and action token in each attempt gets that episode’s advantage. The objective increases the likelihood of the successful sequences relative to the failures. The simulator supplies neither a target pose for each turn nor a score for a particular thought. [Eqs. 1–2](https://arxiv.org/pdf/2611.18562v2#page=5) · [Training settings](https://arxiv.org/pdf/2611.18562v2#page=15)

If all eight attempts fail, their relative advantages are zero. PEAR discards uniform groups and samples replacements. This explains the curriculum. For the first 148 update steps the model practises the three LIBERO suites where it can already score occasional successes. At step 149 the authors add LIBERO-Long, continue through step 225, then train for another 115 steps on general pickup and block alignment in dual-arm RoboDojo. Rollouts and updates run asynchronously. Because a rollout can come from slightly older weights, the update subtracts a score-centering term calculated under the rollout policy. [§§3.2–4](https://arxiv.org/pdf/2611.18562v2#page=5) · [Implementation](https://arxiv.org/pdf/2611.18562v2#page=16)

### Running the learned policy on another arm

On the physical dual-arm YAM, the prompt describes the new robot and its cameras. Its own controller interprets the same action format. The model weights stay fixed during the trial. Each of ten objects is tested twice for a 10 cm lift, and five starting layouts are tested twice for block alignment with a set square. A trial has at most 25 rounds, with a 32k reasoning-token limit per round. The final model completed 12/20 lifts and 6/10 alignments. The hardware and scenes are new. **Both task families were practised in simulation.** Drawing and reagent-selection examples in Fig. 7c are qualitative demonstrations outside that denominator. [Real-robot protocol](https://arxiv.org/pdf/2611.18562v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2611.18562v2#page=8) · [Trial-level outcomes](https://arxiv.org/pdf/2611.18562v2#page=19)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · LIBERO, same checkpoint | Full versus low reasoning effort differs by 52.5 percentage points. The low-effort value averages two evaluation runs. | [Fig. 9](https://arxiv.org/pdf/2611.18562v2#page=9) |
| Hardware · dual-arm YAM | Across block alignment and object pickup, the base model completed 0/30, LIBERO-only training 7/30, and training on both simulators 18/30. No real-robot training data were used. | [Fig. 7](https://arxiv.org/pdf/2611.18562v2#page=8) · [Table 7](https://arxiv.org/pdf/2611.18562v2#page=19) |
| Simulation · same LIBERO scenes with a new task instruction | The LIBERO-trained model succeeds in 57.4% of episodes, compared with 0.75% for the published π₀.₅ checkpoint trained on demonstrations. | [Fig. 4](https://arxiv.org/pdf/2611.18562v2#page=5) |

{% assign trace_figure = page.figures[2] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

## Further Analysis

Simulated success can teach a model to make robot commands more precise. The effort ablation shows how much of the resulting policy depends on computation after a new image arrives. Hardware evaluation under a fixed elapsed-time budget would make the tradeoff observable. [p. 4](https://arxiv.org/pdf/2611.18562v2#page=4) · [p. 8](https://arxiv.org/pdf/2611.18562v2#page=8) · [p. 9](https://arxiv.org/pdf/2611.18562v2#page=9)

### Related Papers

- [How CaPtain credits observation steps that do not move the robot](/paper/p/2610.40799/)
- [How Phycoder learns to verify the gripper motions it plans](/paper/p/2612.15470/)
- [Why PyRUA-Coder keeps action context in Python comments](/paper/p/2612.17172/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 공개 추론 모델은 조작을 말로 설명할 수 있어도 실행할 pose를 부정확하게 정하기 쉽다.
- **기여.** 추론 모델이 시뮬레이션에서 관측과 행동을 잇는 전체 과정을 직접 연습하게 했다.
- **핵심 설계.** 여러 시도의 상대 보상으로 과제를 끝낸 추론 문장과 Cartesian action의 생성 확률을 높인다.
- **검증.** 동일 BF16 모델의 LIBERO 성공률은 최고 추론 예산에서 74.4%, 낮은 예산에서 21.9%였다.
- **한계.** 실물 평가는 두 task다. RL 학습 중 모델 처리량과 실물 한 턴의 지연은 별도의 측정값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 한 턴에서 영상이 다음 관측으로 이어지는 과정

로봇이 지우개를 집는 상황을 생각해 보자. 지시문, 로봇별 카메라와 좌표계 설명, 이전 턴의 대화가 context에 남는다. 이번 턴에는 카메라 영상과 로봇 각 부위의 현재 상태를 담은 JSON이 들어온다. Qwen3.8-27B는 영상 속 지우개와 gripper 위치를 대조해 접근할지, 내릴지, 닫을지 정한다. 지우개의 3D 좌표, grasp detector, 완성된 집기 함수는 주어지지 않는다. 원문 예시에서는 손가락이 지우개 위에 있으므로 모델이 아래로 내리면서 옆으로 조금 보정할 것을 요청한다. [Fig. 2와 action 명세](https://arxiv.org/pdf/2611.18562v2#page=3)

모델이 JSON으로 내놓는 숫자는 부위별 **변화량**이다. 0인 항목은 그대로 두며, 위치는 cm, 각도는 rad로 그 로봇에 명시된 좌표계에서 해석한다. 한 action은 제어기가 도달할 목표 하나다. 역기구학이 이를 관절 명령으로 바꾼다. 팔이 목표에 도달해 멈추거나 장애물에 막히면 실제 도달한 상태와 새 영상이 들어온다. 그때도 지우개가 테이블 위에 있다면 모델이 다음 턴에서 접근을 고칠 수 있다. 시뮬레이션에서는 과제 성공, step·context 예산 소진, 유효한 action을 내지 못한 응답 등이 episode를 끝낸다. [§3.1](https://arxiv.org/pdf/2611.18562v2#page=4) · [Appendix H의 실제 prompt](https://arxiv.org/pdf/2611.18562v2#page=20)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

### 한 번의 성공이 여러 턴의 학습 신호가 되는 과정

PEAR는 학습을 실행하는 인프라이고, RURL(robot-use reinforcement learning)은 그 위에서 모델을 갱신하는 방법이다. **같은 과제와 같은 초기 상태**에서 서로 다른 episode 8개를 끝까지 생성한다. 시뮬레이터는 각 episode의 마지막에 성공 1, 실패 0을 준다. 한 episode의 advantage는 그 보상에서 그룹 평균을 뺀 뒤 그룹 표준편차에 작은 상수를 더한 값으로 나눈 수다. 예를 들어 8회 중 2회 성공하면 평균은 0.25다. 성공한 두 시도에는 양수, 나머지 여섯 시도에는 음수가 붙는다. 각 시도의 모든 턴에서 생성한 추론·action token이 그 시도의 advantage를 공유한다. 성공으로 이어진 출력들의 생성 확률을 실패한 출력들에 비해 높이는 것이다. 어느 턴의 좌표가 정답인지, 어느 추론 문장이 옳은지에 대한 별도 레이블은 없다. [식 1–2](https://arxiv.org/pdf/2611.18562v2#page=5) · [학습 설정](https://arxiv.org/pdf/2611.18562v2#page=15)

8회 모두 실패하면 상대 advantage가 모두 0이어서 업데이트 신호가 사라진다. PEAR는 결과가 모두 같은 그룹을 교체한다. curriculum도 이 때문에 필요하다. 처음 148번의 업데이트는 base model도 간혹 성공하는 LIBERO의 세 suite로 시작한다. 149번째부터 LIBERO-Long을 더해 225번째까지 학습하고, 양팔 RoboDojo에서 물체 집기와 블록 정렬을 115번 더 학습한다. Rollout 생성과 weight 업데이트는 비동기로 진행한다. 약간 이전 weight가 만든 표본을 현재 모델에 쓸 때는 rollout policy에서 계산한 score-centering 항으로 차이를 보정한다. [§§3.2–4](https://arxiv.org/pdf/2611.18562v2#page=5) · [구현 세부](https://arxiv.org/pdf/2611.18562v2#page=16)

### 학습한 모델을 다른 팔에 올리면

실물 양팔 YAM에는 새 로봇의 좌표계와 카메라를 prompt로 설명하고 그 로봇의 제어기에 같은 형식의 action을 넘긴다. 시행 중 모델 weight는 고정한다. 집기에서는 물체 10종을 각각 두 번씩 10 cm 들어 올리고, 정렬에서는 다섯 초기 배치에서 각각 두 번씩 삼각자로 블록을 정렬한다. 한 시행은 최대 25턴이며 한 턴의 추론 한도는 32k token이다. 최종 모델은 집기 12/20회, 정렬 6/10회를 완수했다. 로봇과 장면은 새롭지만 **두 종류의 과제는 시뮬레이션에서 연습했다**. Fig. 7c의 그림 그리기와 시약 선택은 별도 정성 시연으로 이 30회에 포함되지 않는다. [실물 평가 절차](https://arxiv.org/pdf/2611.18562v2#page=6) · [Fig. 7](https://arxiv.org/pdf/2611.18562v2#page=8) · [시행별 결과](https://arxiv.org/pdf/2611.18562v2#page=19)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · LIBERO, 같은 checkpoint | 최고 예산과 낮은 예산의 차이는 52.5%p다. 낮은 예산의 값은 평가 2회 평균이다. | [Fig. 9](https://arxiv.org/pdf/2611.18562v2#page=9) |
| 실물 · 양팔 YAM | 블록 정렬과 물체 집기에서 base model 0/30회, LIBERO 학습 7/30회, 두 시뮬레이터 학습 18/30회였다. 실물 데이터 학습은 없었다. | [Fig. 7](https://arxiv.org/pdf/2611.18562v2#page=8) · [Table 7](https://arxiv.org/pdf/2611.18562v2#page=19) |
| 시뮬레이션 · 익숙한 LIBERO 장면에 새 과제 지시 | LIBERO 학습 모델은 57.4%, 시연을 학습한 공개 π₀.₅ 비교값은 0.75%였다. | [Fig. 4](https://arxiv.org/pdf/2611.18562v2#page=5) |

{% assign trace_figure = page.figures[2] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

## 추가 분석

시뮬레이션 성공 보상으로 모델의 로봇 명령을 더 정확하게 만들 수 있다. 추론 예산 ablation은 새 영상이 들어온 뒤의 계산에 policy 성능이 얼마나 의존하는지 보여준다. 실물에서 경과 시간 예산을 고정하면 그 대가를 확인할 수 있다. [p. 4](https://arxiv.org/pdf/2611.18562v2#page=4) · [p. 8](https://arxiv.org/pdf/2611.18562v2#page=8) · [p. 9](https://arxiv.org/pdf/2611.18562v2#page=9)

### 관련 논문

- [CaPtain이 로봇을 움직이지 않는 관측에도 보상을 주는 원리](/paper/p/2610.40799/)
- [Phycoder가 계획한 그리퍼 움직임을 검증하도록 학습하는 과정](/paper/p/2612.15470/)
- [PyRUA-Coder가 행동 맥락을 Python 주석에 남기는 이유](/paper/p/2612.17172/)
