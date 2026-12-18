---
layout: paper-brief
nav_exclude: true
section: paper
title: 'OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies'
description: "OpenRUA gives a coding agent a ROS 2 interface for zero-shot robot control. With physics paused during reasoning, Opus 5 scored 99% on CaP-Bench and 39.4% on RoboCasa365."
paper_id: arxiv:2610.02459
permalink: /paper/p/2610.02459/
comment_id: paper-2610.02459
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-10-01
language: en
comments: true
authors:
  - Zhaoyang Chu
  - Earl T. Barr
  - Claire Le Goues
  - Peter O'Hearn
  - Mark Harman
  - Federica Sarro
  - He Ye
affiliations:
  - University College London
  - Carnegie Mellon University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2610.02459v1
aliases: [OpenRUA]
resource_links:
  - label: Code
    url: https://github.com/terminalworld/OpenRUA
summary: OpenRUA gives a coding agent a documented ROS 2 interface and a workspace for each episode. The same setup scored 99.0% on CaP-Bench
  and 39.4% on RoboCasa365 under a simulator that pauses during deliberation.
summary_ko: OpenRUA는 coding agent에 ROS 2 인터페이스와 에피소드별 작업 공간을 준다. 판단 중 물리가 멈추는 조건에서 같은 방식의 성공률은 CaP-Bench 99.0%, RoboCasa365 39.4%였다.
paper_format: system
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.system, system.rua, system.code-as-policy, agent.tool-use,
  agent.code-generation, goal.generalization]
featured_tags: [system.rua, system.code-as-policy, exposure.zero-shot, metric.simulation-success-rate]
conditions:
  - label: CaP-Bench · ROS 2 controlled Panda arms
    source: Tables 1–3, Appendix C
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, armmodel.franka-panda, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout,
      modality.rgb-d, modality.proprioception, action.joint-position, action.gripper-command, trainstage.training-free]
  - label: LIBERO-PRO · instruction and layout shifts
    source: Table 1, Appendix C
    tags: [evalenv.simulation, bench.libero-pro, unseen.unseen-layout, unseen.unseen-instruction, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout]
  - label: RoboCasa365 · novel kitchen compositions
    source: Table 4, Appendix C
    tags: [evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, unseen.unseen-combination, metric.success-rate, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2610.02459/images/figure-1.webp
    alt:
      en: Workspace between a coding agent and ROS 2
      ko: coding agent와 ROS 2 사이의 작업 공간
    caption:
      en: Read the middle column as persistent evidence. The agent can reopen files and images after each action.
      ko: 가운데 열은 다음 턴에도 남는 근거다. 동작 후 앞서 저장한 파일과 영상을 다시 확인할 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2610.02459v1#page=2
  - image: /paper/p/2610.02459/images/figure-7.webp
    alt:
      en: Failed bottle grasp, remeasurement and recovery in a four-frame sequence
      ko: 케첩병 grasp 실패에서 재측정·복구까지의 네 장면
    caption:
      en: In panels b and c the same bottle changes orientation. The agent sees the failed grasp before choosing a new approach; panel d shows what it verifies after placement.
      ko: b와 c 사이에서 병이 넘어져 방향이 바뀐다. Agent가 실패를 확인한 뒤 새 접근 방향을 택하고, d에서 놓은 결과를 검증한다.
    locator: Fig. 7
    source: https://arxiv.org/pdf/2610.02459v1#page=9
---

## At a Glance

- **Problem.** It is hard to tell whether a robot agent needs a task-specific library of hand-written skills.
- **Contribution.** An off-the-shelf agent constructs its own measurement and control programs inside each episode.
- **Novelty.** The workspace keeps observations, code and measurements available for inspection on later turns.
- **Evidence.** Opus 5 reached 99.0% in 700 CaP-Bench trials, 87.0% in 800 LIBERO-PRO trials and 39.4% in 500 RoboCasa365 trials.
- **Limitation.** Physics pauses during reasoning. Scoring credits a goal reached at any time in the episode.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### What is on the robot’s computer?

A fresh episode starts with a task, terminal access and a workspace documenting the machine. The robot description supplies sensors, coordinate frames, joint limits and control interfaces. Starter scripts show how to save a camera frame or send a trajectory. The coding agent can read or modify them, inspect ROS 2 topics and write Python clients. An RGB image is a file it can open. A depth array and a camera transform are numbers its program can use to estimate a point in the robot frame. It decides what to capture and when. Programs, measurements and notes survive subsequent turns in the same workspace. Each evaluation episode starts fresh. [Workspace and interfaces](https://arxiv.org/pdf/2610.02459v1#page=4) · [Observation and execution protocol](https://arxiv.org/pdf/2610.02459v1#page=5)

### What happens when the grasp misses?

In the paper’s kitchen example the first grasp topples a ketchup bottle. A successful return from the motion command says the controller executed that request. The measured finger gap and a new camera view show the bottle is outside the hand. The agent requests a wrist view, reconstructs the fallen bottle’s geometry from depth, estimates its orientation and issues a new grasp. After placing it upright in the basket, it checks the result. A single generated program can read state and stop or correct motion while it runs. Between programs the agent can inspect saved observations, revise its geometry and launch another command. These are two different opportunities for feedback, with different costs in model calls. [Control clients, Fig. 6](https://arxiv.org/pdf/2610.02459v1#page=9) · [Bottle recovery, Fig. 7](https://arxiv.org/pdf/2610.02459v1#page=9)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

The authors counted these behaviours by inspecting programs and traces. A script that sends a trajectory is a motion client. To count as feedback control, a sensor reading must actually change the subsequent motion or stopping condition. This explains why almost every episode can contain a motion client while only about half contain a sensor-conditioned control program. The outcome measures below come from the simulator’s task criteria. [Tables 2–3](https://arxiv.org/pdf/2610.02459v1#page=8)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · CaP-Bench / LIBERO-PRO | 99.0% / 87.0%. Across these 1,500 episodes, 50.13% contained code that changed motion or stopping based on sensor readings. | [Tables 1–3](https://arxiv.org/pdf/2610.02459v1#page=8) |
| Simulation · RoboCasa365 | 39.4% overall on 50 kitchen tasks. Composite templates present versus absent in the benchmark demonstrations scored 26.3% versus 28.1%, 160 trials each. | [Table 4](https://arxiv.org/pdf/2610.02459v1#page=10) |

## Further Analysis

A fresh workspace tests whether a model can build a solution on first exposure while allowing many turns of trial and repair. Up to 500 turns and 240 active minutes were available. A moving target would put a different price on those turns. [p. 9](https://arxiv.org/pdf/2610.02459v1#page=9) · [p. 21](https://arxiv.org/pdf/2610.02459v1#page=21)

### Related Papers

- [How Code as Policies turns instructions into executable Python](/paper/p/2209.07753/)
- [How HexaShell turns image coordinates into robot motions](/paper/p/2610.23479/)
- [Why PyRUA-Coder keeps action context in Python comments](/paper/p/2612.17172/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇 에이전트가 특정 task에 맞춰 사람이 써 둔 skill을 얼마나 필요로 하는지 분리하기 어렵다.
- **기여.** 범용 에이전트가 에피소드 안에서 직접 측정·제어 프로그램을 만든다.
- **핵심 설계.** 다음 턴에 이전 영상과 코드, 측정값을 다시 열어 볼 수 있게 했다.
- **검증.** Opus 5는 CaP-Bench 700회에서 99.0%, LIBERO-PRO 800회에서 87.0%, RoboCasa365 500회에서 39.4%에 성공했다.
- **한계.** 추론 중에는 물리가 멈춘다. 에피소드 도중 한 번이라도 목표 상태에 도달하면 성공으로 센다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 로봇 컴퓨터에 처음부터 있는 것

에피소드를 시작하면 task, 터미널 접근권, 로봇 문서가 담긴 작업 폴더를 받는다. 기계 명세에는 센서, 좌표계, 관절 한계, 제어 인터페이스가 있다. 예제 스크립트는 카메라 영상을 저장하거나 trajectory를 보내는 방법을 보여 준다. 에이전트는 코드를 열어 수정하고 ROS 2 topic을 살펴 자신만의 Python client를 작성할 수 있다. RGB는 열어 볼 수 있는 파일이고, depth 배열과 카메라 좌표 변환은 물체 위치를 로봇 좌표로 계산하는 입력이다. 언제 어떤 관측을 저장할지도 에이전트가 고른다. 같은 에피소드의 다음 턴에는 이전 코드·측정값·메모가 남으며, 새 평가 에피소드는 빈 작업 기록에서 시작한다. [작업 폴더와 인터페이스](https://arxiv.org/pdf/2610.02459v1#page=4) · [관측·실행 절차](https://arxiv.org/pdf/2610.02459v1#page=5)

### 처음 집기에 실패하면 어디서 발견하나

원문의 주방 사례에서 첫 grasp는 케첩병을 넘어뜨린다. 모션 명령의 정상 반환만 보면 제어기는 요청을 수행했다. 그러나 실제 손가락 간격과 새 카메라 영상을 보면 손안에 병이 없다. 에이전트는 손목 영상을 요청하고 depth에서 넘어진 병의 형상과 방향을 구해 새 grasp를 보낸다. 병을 바구니에 세운 뒤 배치 결과도 확인한다. 여기에는 두 피드백 경로가 있다. 이미 실행 중인 프로그램이 센서값을 읽어 모션을 수정·중단할 수 있고, 프로그램 종료 후에는 에이전트가 기록을 읽고 기하 추정을 바꿔 새 명령을 낼 수 있다. 어느 경로를 쓰느냐에 따라 추가 모델 호출이 필요한지가 달라진다. [제어 client, Fig. 6](https://arxiv.org/pdf/2610.02459v1#page=9) · [케첩병 복구, Fig. 7](https://arxiv.org/pdf/2610.02459v1#page=9)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

저자들은 생성 코드와 실행 기록을 보고 두 행동의 빈도를 따로 셌다. trajectory를 보내는 함수는 motion client에 해당한다. Feedback control로 세려면 실제 센서값에 따라 다음 동작이나 종료 조건이 바뀌어야 한다. 그래서 거의 모든 에피소드에 motion client가 있어도 센서에 반응하는 제어 프로그램을 실행한 비율은 약 절반일 수 있다. 아래 성공률은 시뮬레이터의 과제별 판정으로 계산했다. [Tables 2–3](https://arxiv.org/pdf/2610.02459v1#page=8)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · CaP-Bench / LIBERO-PRO | 성공률은 각각 99.0%와 87.0%였다. 1,500회 중 50.13%에 센서로 동작이나 정지 여부를 바꾸는 실행 코드가 있었다. | [Tables 1–3](https://arxiv.org/pdf/2610.02459v1#page=8) |
| 시뮬레이션 · RoboCasa365 | 주방 task 50개의 전체 성공률은 39.4%였다. benchmark 시연에 있던 복합 task 템플릿은 26.3%, 없던 템플릿은 28.1%로 각각 160회다. | [Table 4](https://arxiv.org/pdf/2610.02459v1#page=10) |

## 추가 분석

처음 보는 task에서 해법을 구성하는 능력을 시험하되, 그 한 에피소드 안에는 수정 기회가 많다. 최대 500턴과 활성 시간 240분을 허용했다. 움직이는 물체라면 같은 판단 시간에도 물체 상태가 달라질 수 있다. [p. 9](https://arxiv.org/pdf/2610.02459v1#page=9) · [p. 21](https://arxiv.org/pdf/2610.02459v1#page=21)

### 관련 논문

- [Code as Policies가 지시를 실행 가능한 Python 코드로 옮기는 과정](/paper/p/2209.07753/)
- [HexaShell이 영상 좌표를 로봇 동작으로 바꾸는 방식](/paper/p/2610.23479/)
- [PyRUA-Coder가 행동 맥락을 Python 주석에 남기는 이유](/paper/p/2612.17172/)
