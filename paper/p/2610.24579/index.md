---
layout: paper-brief
nav_exclude: true
section: paper
title: 'LIBERO-Dynamic: Benchmarking Robotic Manipulation in Dynamic Environments'
description: "LIBERO-Dynamic keeps objects moving during robot inference. With a 147 ms delay, queuing actions raised π₀.₅ success from 43.1% to 48.4% in simulation."
paper_id: arxiv:2610.24579
permalink: /paper/p/2610.24579/
comment_id: paper-2610.24579
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-10-17
language: en
comments: true
authors:
  - Shaojie Ren
  - Jingwen Sun
  - Zezhi Liu
  - Hongjin Chen
  - Xin Jin
  - Wei Zou
  - Zhibo Chen
affiliations:
  - University of Chinese Academy of Sciences
  - Beijing Zhongguancun Academy
  - Institute of Automation, Chinese Academy of Sciences
  - University of Science and Technology of China
  - Nankai University
  - Harbin Institute of Technology
  - Eastern Institute of Technology, Ningbo
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2610.24579v1
aliases: [LIBERO-Dynamic]
resource_links:
  - label: Project
    url: https://renshaojie233.github.io/LIBERO-Dynamic
summary: LIBERO-Dynamic keeps objects moving while a policy computes. With the same π₀.₅ checkpoint and a calibrated 147 ms delay, an asynchronous
  queue achieved 48.4% success versus 43.1% for synchronous waiting.
summary_ko: LIBERO-Dynamic에서는 policy가 계산하는 동안에도 물체가 움직인다. 동일 π₀.₅와 147 ms 지연에서 비동기 action queue는 48.4%, 동기 대기는 43.1%에 성공했다.
paper_format: benchmark
paper_tags: [domain.robotics, topic.robot-manipulation, contribution.benchmark, artifact.benchmark-suite, artifact.evaluation-protocol, goal.control-responsiveness]
featured_tags: [contribution.benchmark, robust.latency-shift, execution.asynchronous-inference, bench.libero]
conditions:
  - label: Simulated moving targets · PyTorch π₀.₅
    source: §§3–4, Table 5
    tags: [evalenv.simulation, sim.mujoco, bench.libero, modelname.pi0-5, execution.action-chunking, robust.latency-shift, robust.object-perturbation,
      execution.asynchronous-inference, metric.success-rate, metric.latency, protocol.closed-loop-rollout]
  - label: Generated dynamic demonstrations
    source: §3.3, Fig. 3
    tags: [artifact.dataset-release, datasource.simulation-data, dataunit.trajectory]
  - label: Physical conveyor transfer · Franka Research 3
    source: Table 10
    tags: [evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, eef.parallel-gripper, task.handover, modelname.pi0-5, execution.action-chunking,
      metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, use.policy-input]
      - [modality.rgb, cameraview.external-camera, use.policy-input]
figures:
  - image: /paper/p/2610.24579/images/figure-2.webp
    alt:
      en: Target motion, data generation and execution protocols
      ko: 표적 운동·데이터 생성·실행 프로토콜
    caption:
      en: Compare the blue inference intervals and green action intervals. The synchronized and queued schedules expose different observations
        to execution.
      ko: 파란 inference 구간과 초록 action 구간을 비교하면 동기 실행과 queue 실행에서 서로 다른 시점의 관측이 쓰이는 이유를 볼 수 있다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2610.24579v1#page=4
---

## At a Glance

- **Problem.** A static target can wait through an expensive inference call, masking the cost of stale observations.
- **Contribution.** The benchmark extends all 40 LIBERO tasks with friction-driven target motion and explicit inference time.
- **Novelty.** Measured latency is rounded up to 20 Hz control ticks. The world advances while the controller holds position or consumes queued actions.
- **Evidence.** At 147 ms, asynchronous execution gained 5.3 percentage points over synchronous execution on 1,800 trials per configuration.
- **Limitation.** Latency is calibrated per model and held fixed. Deployment jitter and unpredictable human motion remain open conditions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Build a moving version of the same task

Consider picking up an object that keeps moving during inference. An invisible rigid platform under the target follows a prescribed path. Contact friction drags the object. After the gripper lifts it, the object separates under the standard MuJoCo solver. This matters because teleporting the target to prescribed coordinates would override the physical effect of a grasp. Each of 40 LIBERO tasks gets three path families (back-and-forth, smooth closed loop and zigzag), five variants per family at speeds of 0.03, 0.06 and 0.09 m/s. Every deployment configuration faces the same 1,800 conditions. [Motion families](https://arxiv.org/pdf/2610.24579v1#page=4) · [Contact model](https://arxiv.org/pdf/2610.24579v1#page=5)

To create training data, the authors first replay a successful static demonstration and log the gripper, target and destination. They identify grasp, release and fixture contact, then replay with the target moving. Near the relevant phase, the generator maps the demonstrated hand–object relation into the current target frame and applies a bounded, smoothed correction to the reference action. The simulated robot actually executes each corrected action. Only physically validated, successful, genuinely moving episodes are kept. Five starting motion phases yield 9,000 demonstrations. One phase is reserved for evaluation. Paths, task identities and speeds are shared across the split. [Conversion and split](https://arxiv.org/pdf/2610.24579v1#page=5)

### How a late prediction changes the trial

At 20 Hz a control step lasts 50 ms. A measured median latency of 147 ms therefore advances the simulator by three steps before the chunk is available. On a straight path at 0.09 m/s that is about 1.35 cm of target travel (an illustrative calculation). Synchronous execution holds the robot while waiting. An asynchronous queue can keep sending old actions and blend overlapping predictions. RTC conditions on committed actions, while VLASH projects the robot state forward to hand off its next chunk. The adopted horizon *K* controls how often to replan. A short horizon offers fresh corrections but may empty the queue. Success requires the original task goal within 600 control steps. Underflow counts empty-queue steps during pending inference, exposing a failure that success rate alone cannot locate. [Execution protocols and metrics](https://arxiv.org/pdf/2610.24579v1#page=6)

## What the Benchmark Reveals

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · π₀.₅ PyTorch, 40 × 15 × 3 | With the best tested horizon for each protocol, zero-latency synchronous scored 50.4%, 147 ms synchronous 43.1%, and 147 ms asynchronous 48.4%. | [Table 5](https://arxiv.org/pdf/2610.24579v1#page=18) |
| Hardware · Franka Research 3 conveyor handover | With the same asynchronous π₀.₅, horizons of four and eight actions completed 30/50 and 23/50 trials respectively. The real policy was trained with physical demonstrations. | [Table 10](https://arxiv.org/pdf/2610.24579v1#page=21) |

## Further Analysis

This protocol lets a reader ask how far a target travels between observation and execution. The horizon sweep also captures the cost of an empty queue. Matching the simulator clock to measured latency is a concrete design to reuse when evaluating slower agents. [p. 7](https://arxiv.org/pdf/2610.24579v1#page=7) · [p. 18](https://arxiv.org/pdf/2610.24579v1#page=18) · [p. 21](https://arxiv.org/pdf/2610.24579v1#page=21)

### Related Papers

- [How RUABench weighs reasoning time against a moving target](/paper/p/2612.25287/)
- [How StreamRUA rechecks queued grasps when objects move](/paper/p/2612.26902/)
- [How Sys0.5 reacts when commands reach a robot hand late](/paper/p/2612.19876/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 정지 표적은 inference가 오래 걸려도 그대로 있어서 오래된 관측의 대가가 드러나지 않는다.
- **기여.** LIBERO 전체 40개 task에 접촉 마찰로 움직이는 표적과 명시적인 inference 시간을 도입했다.
- **핵심 설계.** 측정한 지연을 20 Hz 제어 tick 단위로 올림한다. 제어기가 자세를 유지하거나 남은 action을 실행하는 동안 물리는 계속 진행된다.
- **검증.** 147 ms에서 비동기 실행은 구성별 1,800회 평가에서 동기 실행보다 5.3%p 높았다.
- **한계.** 모델별로 보정한 고정 지연을 쓴다. 지연 변동과 예측하기 어려운 사람의 움직임은 별도 조건이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 같은 집기 과제에서 물체만 계속 움직이게 하려면

추론 중에도 물체가 이동하는 집기를 생각해 보자. 저자들은 목표 아래에 보이지 않는 강체 발판을 두고 정해진 경로로 움직인다. 물체는 마찰로 끌려가며 gripper가 들어 올리면 MuJoCo의 접촉 계산에 따라 발판에서 분리된다. 좌표를 매번 덮어쓰면 집어 든 뒤에도 경로가 물체를 끌고 가는 문제가 생긴다. LIBERO 과제 40개 각각에 왕복 직선·매끄러운 폐곡선·지그재그 세 종류, 종류별 다섯 경로, 초속 0.03·0.06·0.09 m를 조합한다. 모든 배포 설정은 같은 1,800개 조건을 만난다. [경로 구성](https://arxiv.org/pdf/2610.24579v1#page=4) · [접촉 모델](https://arxiv.org/pdf/2610.24579v1#page=5)

학습 자료는 먼저 성공한 정적 시연을 재생해 gripper·물체·목적지 궤적을 기록하는 데서 시작한다. 잡기·놓기·고정물 접촉 시점을 찾고 물체를 움직이며 재생한다. 해당 시점 주변에서 시연의 손–물체 상대관계를 현재 목표 좌표계로 옮겨 부드럽고 제한된 보정량을 원래 action에 더한다. 수정 명령은 시뮬레이터에서 직접 실행한다. 물체가 실제 움직였고 물리 검사와 과제 성공 판정을 모두 통과한 시행만 보관한다. 운동 시작 위상 다섯 개로 시연 9,000개를 만들고 한 위상을 평가용으로 둔다. 경로·과제·속도는 학습과 평가가 공유한다. [시연 변환과 분할](https://arxiv.org/pdf/2610.24579v1#page=5)

### 늦게 나온 action이 평가에 반영되는 과정

20 Hz에서는 한 step이 50 ms다. 추론 지연 중앙값이 147 ms이면 올림해 세 step만큼 물리가 진행된 뒤 chunk를 받는다. 직선에서 초속 0.09 m로 움직인다면 약 1.35 cm 차이다(이해를 위한 계산). 동기 방식은 기다리는 동안 로봇을 멈추고, 비동기 queue는 남은 action을 실행하다 새 예측과 겹친 부분을 섞을 수 있다. RTC는 이미 실행하기로 한 action을 조건으로 다음 chunk를 만들고, VLASH는 지연 뒤의 로봇 상태를 예측해 넘겨받는다. 채택하는 길이 *K*를 줄이면 자주 보정할 수 있지만 다음 예측 전에 큐가 빌 수 있다. 원래 과제 목표를 600 control step 안에 만족해야 성공이다. 추론을 기다리는 동안 큐가 비었던 횟수도 기록해야 제어 공백을 구별할 수 있다. [실행 방식과 채점](https://arxiv.org/pdf/2610.24579v1#page=6)

## 평가에서 드러난 차이

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · π₀.₅ PyTorch, 40 × 15 × 3 | 프로토콜별 최선 horizon에서 지연 0의 동기 실행은 50.4%, 147 ms 동기는 43.1%, 147 ms 비동기는 48.4%였다. | [Table 5](https://arxiv.org/pdf/2610.24579v1#page=18) |
| 실물 · Franka Research 3 컨베이어 인계 | 비동기 π₀.₅의 horizon을 4와 8로 두면 각각 30/50회, 23/50회 성공했다. 실물 policy는 실물 시연으로 학습했다. | [Table 10](https://arxiv.org/pdf/2610.24579v1#page=21) |

## 추가 분석

관측과 실행 사이 표적이 얼마나 이동하는지 볼 수 있는 평가다. horizon을 바꾸면 queue가 비는 비용도 드러난다. 느린 에이전트를 평가할 때도 측정한 지연에 맞춰 물리 시계를 진행시키는 설계를 가져올 수 있다. [p. 7](https://arxiv.org/pdf/2610.24579v1#page=7) · [p. 18](https://arxiv.org/pdf/2610.24579v1#page=18) · [p. 21](https://arxiv.org/pdf/2610.24579v1#page=21)

### 관련 논문

- [RUABench에서 추론 시간과 물체의 움직임이 성공에 미치는 영향](/paper/p/2612.25287/)
- [StreamRUA가 물체가 움직일 때 대기 중인 파지 명령을 재검사하는 방법](/paper/p/2612.26902/)
- [Sys0.5가 로봇 손의 명령 지연에 대응하는 방법](/paper/p/2612.19876/)
