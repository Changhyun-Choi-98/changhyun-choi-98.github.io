---
layout: paper-brief
nav_exclude: true
section: paper
title: Training Reasoning Models in Simulation to Natively Use Real Robots
paper_id: arxiv:2611.18562
permalink: /paper/p/2611.18562/
comment_id: paper-2611.18562
date: 2026-12-07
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
      action.gripper-command, modality.rgb, modality.proprioception]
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
---

## At a Glance

- **Problem.** Open reasoning models can describe a manipulation but frequently choose inaccurate poses for execution.
- **Contribution.** PEAR lets the reasoning model practice the entire observation–action cycle in simulation.
- **Novelty.** Relative rewards across attempts reinforce sequences of text reasoning and Cartesian tool actions that finish the task.
- **Evidence.** On LIBERO, the same trained BF16 model scored 74.4% at the highest reasoning effort and 21.9% at low effort.
- **Limitation.** Hardware evaluation covers two tasks. Model throughput during RL and the latency of a deployed robot turn are different measurements.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Each prompt gives the robot’s frames and available actions, an instruction, camera views, robot state and its interaction history. The model reasons in text and emits an end-effector pose and gripper command. Inverse kinematics and the motion controller run it, then return a new observation. Group-relative policy optimization uses simulated terminal outcomes to update the reasoning model across turns. The real YAM uses the same interaction pattern with a description of its own workspace. [Method and design](https://arxiv.org/pdf/2611.18562v2#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · LIBERO, same checkpoint | Full versus low reasoning effort differs by 52.5 percentage points. The low-effort value averages two evaluation runs. | [Fig. 9](https://arxiv.org/pdf/2611.18562v2#page=9) |
| Hardware · dual-arm YAM | Across block alignment and object pickup, the base model completed 0/30, LIBERO-only training 7/30, and training on both simulators 18/30. No real-robot training data were used. | [Fig. 7 / Table 7](https://arxiv.org/pdf/2611.18562v2#page=8) |

## Further Analysis

Simulated success can teach a model to make robot commands more precise. The effort ablation shows how much of the resulting policy depends on computation after a new image arrives. Hardware evaluation under a fixed elapsed-time budget would make the tradeoff observable. [p. 4](https://arxiv.org/pdf/2611.18562v2#page=4) · [p. 8](https://arxiv.org/pdf/2611.18562v2#page=8) · [p. 9](https://arxiv.org/pdf/2611.18562v2#page=9)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 공개 추론 모델은 조작을 말로 설명할 수 있어도 실행할 pose를 부정확하게 정하기 쉽다.
- **기여.** 추론 모델이 시뮬레이션에서 관측과 행동을 잇는 전체 과정을 직접 연습하게 했다.
- **핵심 설계.** 여러 시도의 상대 보상으로 과제를 끝낸 추론 문장과 Cartesian action의 생성 확률을 높인다.
- **검증.** 동일 BF16 모델의 LIBERO 성공률은 최고 추론 예산에서 74.4%, 낮은 예산에서 21.9%였다.
- **한계.** 실물 평가는 두 task다. RL 학습 중 모델 처리량과 실물 한 턴의 지연은 별도의 측정값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

prompt에는 로봇 좌표계와 action 명세, 지시문, 영상, 로봇 상태와 이력이 들어간다. 모델이 텍스트 추론 후 end-effector pose와 gripper 명령을 내면 역기구학과 제어기가 실행하고 새 관측을 돌려준다. 시뮬레이션의 종결 보상과 그룹 내 상대적 성과로 여러 턴의 추론 모델을 갱신한다. 실물 YAM에는 해당 로봇의 작업 공간을 설명하고 같은 관측·행동 형식을 쓴다. [원문 설계](https://arxiv.org/pdf/2611.18562v2#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · LIBERO, 같은 checkpoint | 최고 예산과 낮은 예산의 차이는 52.5%p다. 낮은 예산의 값은 평가 2회 평균이다. | [Fig. 9](https://arxiv.org/pdf/2611.18562v2#page=9) |
| 실물 · 양팔 YAM | 블록 정렬과 물체 집기에서 base model 0/30회, LIBERO 학습 7/30회, 두 시뮬레이터 학습 18/30회였다. 실물 데이터 학습은 없었다. | [Fig. 7 / Table 7](https://arxiv.org/pdf/2611.18562v2#page=8) |

## 추가 분석

시뮬레이션 성공 보상으로 모델의 로봇 명령을 더 정확하게 만들 수 있다. 추론 예산 ablation은 새 영상이 들어온 뒤의 계산에 policy 성능이 얼마나 의존하는지 보여준다. 실물에서 경과 시간 예산을 고정하면 그 대가를 확인할 수 있다. [p. 4](https://arxiv.org/pdf/2611.18562v2#page=4) · [p. 8](https://arxiv.org/pdf/2611.18562v2#page=8) · [p. 9](https://arxiv.org/pdf/2611.18562v2#page=9)
