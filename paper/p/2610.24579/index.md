---
layout: paper-brief
nav_exclude: true
section: paper
title: 'LIBERO-Dynamic: Benchmarking Robotic Manipulation in Dynamic Environments'
paper_id: arxiv:2610.24579
permalink: /paper/p/2610.24579/
comment_id: paper-2610.24579
date: 2026-12-07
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

An invisible moving surface carries target objects through MuJoCo contact. A model encounters the same 15 paths and three speeds as its competitors. The suite also constructs 9,000 dynamic demonstrations by adjusting static ones and retaining trajectories that pass physics and task-success checks. Scoring uses the physical state after queued or delayed commands. Replanning too frequently can exhaust the action queue before the next prediction arrives. [Method and design](https://arxiv.org/pdf/2610.24579v1#page=4)

## What the Benchmark Reveals

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · π₀.₅ PyTorch, 40 × 15 × 3 | With the best tested horizon for each protocol, zero-latency synchronous scored 50.4%, 147 ms synchronous 43.1%, and 147 ms asynchronous 48.4%. | [Table 5](https://arxiv.org/pdf/2610.24579v1#page=18) |
| Hardware · Franka Research 3 conveyor handover | With the same asynchronous π₀.₅, horizons of four and eight actions completed 30/50 and 23/50 trials respectively. The real policy was trained with physical demonstrations. | [Table 10](https://arxiv.org/pdf/2610.24579v1#page=21) |

## Further Analysis

This protocol lets a reader ask how far a target travels between observation and execution. The horizon sweep also captures the cost of an empty queue. Matching the simulator clock to measured latency is a concrete design to reuse when evaluating slower agents. [p. 7](https://arxiv.org/pdf/2610.24579v1#page=7) · [p. 18](https://arxiv.org/pdf/2610.24579v1#page=18) · [p. 21](https://arxiv.org/pdf/2610.24579v1#page=21)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 정지 표적은 inference가 오래 걸려도 그대로 있어서 오래된 관측의 대가가 드러나지 않는다.
- **기여.** LIBERO 전체 40개 task에 접촉 마찰로 움직이는 표적과 명시적인 inference 시간을 도입했다.
- **핵심 설계.** 측정한 지연을 20 Hz 제어 tick 단위로 올림한다. 제어기가 자세를 유지하거나 남은 action을 실행하는 동안 물리는 계속 진행된다.
- **검증.** 147 ms에서 비동기 실행은 구성별 1,800회 평가에서 동기 실행보다 5.3%p 높았다.
- **한계.** 모델별로 보정한 고정 지연을 쓴다. 지연 변동과 예측하기 어려운 사람의 움직임은 별도 조건이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

보이지 않는 이동판이 MuJoCo 마찰을 통해 물체를 운반한다. 각 모델은 동일한 15개 경로와 세 속도에서 평가된다. 정적 시연을 움직이는 표적에 맞게 보정하고 물리·성공 검사를 통과한 동적 시연 9,000개도 구성했다. 지연된 명령과 queue의 동작이 실제 적용된 뒤의 상태로 채점한다. 재계획을 너무 자주 요청하면 새 예측이 오기 전에 action queue가 빌 수 있다. [원문 설계](https://arxiv.org/pdf/2610.24579v1#page=4)

## 평가에서 드러난 차이

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · π₀.₅ PyTorch, 40 × 15 × 3 | 프로토콜별 최선 horizon에서 지연 0의 동기 실행은 50.4%, 147 ms 동기는 43.1%, 147 ms 비동기는 48.4%였다. | [Table 5](https://arxiv.org/pdf/2610.24579v1#page=18) |
| 실물 · Franka Research 3 컨베이어 인계 | 비동기 π₀.₅의 horizon을 4와 8로 두면 각각 30/50회, 23/50회 성공했다. 실물 policy는 실물 시연으로 학습했다. | [Table 10](https://arxiv.org/pdf/2610.24579v1#page=21) |

## 추가 분석

관측과 실행 사이 표적이 얼마나 이동하는지 볼 수 있는 평가다. horizon을 바꾸면 queue가 비는 비용도 드러난다. 느린 에이전트를 평가할 때도 측정한 지연에 맞춰 물리 시계를 진행시키는 설계를 가져올 수 있다. [p. 7](https://arxiv.org/pdf/2610.24579v1#page=7) · [p. 18](https://arxiv.org/pdf/2610.24579v1#page=18) · [p. 21](https://arxiv.org/pdf/2610.24579v1#page=21)
