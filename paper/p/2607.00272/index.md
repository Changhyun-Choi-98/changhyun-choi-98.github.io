---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ASPIRE: Agentic /Skills Discovery for Robotics'
description: "ASPIRE saves verified robot code fixes as reusable skills. Learning from 90 short tasks raised success on unseen long tasks from 4.7% to 30.5% without further debugging."
paper_id: arxiv:2607.00272
permalink: /paper/p/2607.00272/
comment_id: paper-2607.00272
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-06-30
language: en
comments: true
authors:
  - Runyu Lu
  - Yubo Wu
  - Ethan Kou
  - Haotian Lin
  - Letian Fu
  - Wenli Xiao
  - Ajay Mandlekar
  - Yinzhen Xu
  - Guanya Shi
  - Ken Goldberg
  - Ang Chen
  - Mosharaf Chowdhury
  - Jan Kautz
  - Yuke Zhu
  - Linxi "Jim" Fan
  - Guanzhi Wang
affiliations:
  - NVIDIA
  - University of Michigan
  - University of Illinois Urbana-Champaign
  - University of California, Berkeley
  - Carnegie Mellon University
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2607.00272v2
aliases: [ASPIRE, Agentic Skills Discovery for Robotics]
resource_links:
  - label: Project
    url: https://research.nvidia.com/labs/gear/aspire
  - label: Code
    url: https://github.com/NVlabs/ASPIRE
summary: ASPIRE turns a verified program repair into a skill that another coding session can retrieve. Skills learned on 90 short tasks raised
  success on new long tasks from 4.7% to 30.5% without test-time debugging.
summary_ko: ASPIRE는 재현된 프로그램 수정법을 다른 coding session이 검색할 수 있는 skill로 저장한다. 단기 90개 task에서 얻은 skill을 주자 새 장기 task 성공률이 평가 중 디버깅 없이 4.7%에서 30.5%로
  올랐다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, system.code-as-policy, agent.skill-library,
  agent.code-generation, agent.failure-recovery, goal.generalization]
featured_tags: [agent.skill-library, agent.failure-recovery, unseen.unseen-task, transfer.sim-to-real]
conditions:
  - label: New LIBERO-PRO long tasks · no test-time debugging
    source: Tables 8–9
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.simulation, bench.libero-pro, scenario.long-horizon, unseen.unseen-task, transfer.cross-task-transfer,
      protocol.closed-loop-rollout, metric.success-rate, trainstage.training-free]
  - label: Simulator diagnostic traces and development-seed search
    source: §2 and Fig. 7
    tags: [evalenv.simulation, agent.self-verification, inference.test-time-search, probe.controlled-ablation]
  - label: Hardware YAM · transfer and on-robot debugging
    source: Table 1, Appendix D
    tags: [evalenv.real-robot, armcount.bimanual, modality.rgb-d, transfer.sim-to-real, task.grasping, agent.replanning, metric.success-rate,
      protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2607.00272/images/figure-1.webp
    alt:
      en: Execution engine, coding agent and reusable skill library
      ko: 실행기·coding agent·재사용 skill 라이브러리
    caption:
      en: Follow the failed execution trace back to the coding agent, then down to the shared store of validated repair rules.
      ko: 실패 실행의 기록이 coding agent로 돌아가고, 검증된 수정 규칙이 아래 공용 저장소로 들어가는 경로를 따라가면 된다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2607.00272v2#page=2
  - image: /paper/p/2607.00272/images/figure-2.webp
    alt:
      en: Radio navigation failure traced from camera frames to planner logs and a revised approach
      ko: 라디오 접근 실패에 대응하는 영상·planner 로그·수정된 접근 방향
    caption:
      en: Read the camera frame beside each log entry. The radio has been found when navigation fails; trying a new approach direction resolves that particular failure.
      ko: 영상마다 옆의 로그를 함께 읽으면 라디오를 이미 찾은 뒤에 주행이 실패한 것을 알 수 있다. 새 접근 방향으로 바꾼 뒤 집기가 이어진다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2607.00272v2#page=4
---

## At a Glance

- **Problem.** A failed video rarely identifies which perception estimate, approach pose or motion primitive failed.
- **Contribution.** The execution engine records each primitive and the agent turns successful repairs into reusable skills.
- **Novelty.** A fresh agent verifies the repair before it enters the library. The library can then condition a new program.
- **Evidence.** For unseen long tasks, libraries from 0, 25, 50 and 90 short tasks yielded 4.7%, 13.7%, 21.5% and 30.5% success.
- **Limitation.** Two long tasks still scored zero on both variants with the largest library.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Find the failing primitive before changing the program

In the paper’s BEHAVIOR-1K example, a mobile robot has to navigate to a radio and pick it up. A coordinator assigns the task to a coding agent. Its program calls perception, navigation and grasp primitives. Around each call the execution engine saves the arguments, return value, status and before/after RGB frames, with overlays or grasp candidates where relevant. In this episode the detector repeatedly returns a radio pose, but navigation reports a planning error. The target approach position is inside the obstacle margin. Changing the detector would leave that error intact. The actor edits the program to try approach points from different directions, reruns it on development layouts and checks whether navigation now reaches a graspable pose. [Trace-guided radio repair, Fig. 2](https://arxiv.org/pdf/2607.00272v2#page=4)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

### Turn a successful fix into reusable experience

The coordinator admits a compact skill describing the failure signature, when it applies and what fixed it, optionally with a short code fragment. Another actor can therefore retrieve “vary the approach direction after this planning failure” without inheriting a whole radio-specific program. For a stubborn task, evolutionary search proposes multiple candidates from the best three prior programs, their traces and the skill library. The execution engine scores each on debug seeds. The best version survives if it improves the score, and search stops at the threshold or round budget. Only then is the selected program evaluated on held-out seeds. Model weights stay fixed throughout. [Skill library](https://arxiv.org/pdf/2607.00272v2#page=6) · [Algorithm 1](https://arxiv.org/pdf/2607.00272v2#page=7)

In the transfer experiment, the transferable asset is the library. For each unseen long task the agent uses the library to write one new program, then freezes that program over evaluation layouts without further debugging. On the physical YAM, debugging on hardware was allowed. The YAM measurement includes that hardware development budget. [Held-out task protocol](https://arxiv.org/pdf/2607.00272v2#page=9) · [Real robot](https://arxiv.org/pdf/2607.00272v2#page=10)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · unseen LIBERO-PRO Long | Ten tasks × 50 seeds for each of two variants. With the 90-task library, position variants scored 22.6% and instruction variants 38.3%. | [Tables 8–9](https://arxiv.org/pdf/2607.00272v2#page=26) |
| Hardware · YAM, physical debugging allowed | Without versus with simulated skills, can lifting rose from 13/20 to 19/20 and drawer opening from 0/20 to 11/20. Bowl placement was 20/20 in both. | [Table 1](https://arxiv.org/pdf/2607.00272v2#page=11) |

## Further Analysis

A diagnosis can transfer when the executable implementation needs to change. The physical result includes debugging on YAM, while the unseen-task table forbids it. Those two budgets distinguish reusable know-how from performance available immediately at deployment. [p. 5](https://arxiv.org/pdf/2607.00272v2#page=5) · [p. 11](https://arxiv.org/pdf/2607.00272v2#page=11) · [p. 26](https://arxiv.org/pdf/2607.00272v2#page=26)

### Related Papers

- [How ReSkill checks a repaired skill on the whole task](/paper/p/2611.10510/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)
- [How LoopROS turns failures into rules and motion tools](/paper/p/2612.16642/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 실패 영상만 보면 지각 추정, 접근 pose, motion primitive 중 무엇이 틀렸는지 찾기 어렵다.
- **기여.** 실행기가 primitive별 기록을 남기고 agent가 성공한 수정법을 재사용 가능한 skill로 정리한다.
- **핵심 설계.** 별도의 agent가 수정법을 재현한 뒤 라이브러리에 넣는다. 새로운 프로그램을 쓸 때 이 기록을 이용한다.
- **검증.** 미지 장기 task에서 선행 단기 task 0·25·50·90개의 라이브러리로 4.7·13.7·21.5·30.5%에 성공했다.
- **한계.** 가장 큰 라이브러리에서도 장기 task 두 개는 두 변형 모두 성공률이 0%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 프로그램을 고치기 전에 어디서 실패했는지 찾는다

BEHAVIOR-1K의 원문 예에서 이동 로봇은 라디오에 접근해 집어야 한다. Coordinator가 과제를 코딩 agent에 배정하면 agent의 프로그램이 지각·주행·grasp primitive를 차례로 호출한다. 실행기는 각 호출의 인자·반환값·상태·직전과 직후 RGB를, 해당되면 overlay와 grasp 후보까지 기록한다. 여기서는 detector가 매번 라디오 위치를 반환하는데 주행 단계가 planning error를 낸다. 접근점이 장애물 회피 여유 영역 안에 있었기 때문이다. Detector만 바꾸면 같은 오류가 남는다. Agent는 여러 방향에서 접근점을 시도하도록 코드를 고치고 개발용 배치에서 실제로 잡을 수 있는 위치에 도달하는지 확인한다. [라디오 실패 추적, Fig. 2](https://arxiv.org/pdf/2607.00272v2#page=4)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

### 고친 한 줄의 아이디어를 다른 과제에 넘긴다

Coordinator는 실패 징후, 적용 조건, 해결책을 담은 짧은 skill을 저장하고 필요하면 코드 예시도 붙인다. 다른 agent는 라디오 전용 프로그램 전체를 가져올 필요 없이 “이런 계획 실패가 반복되면 접근 방향을 바꾼다”는 지식을 검색할 수 있다. 어려운 과제에서는 지금까지 잘한 프로그램 세 개와 실패 기록·skill library에서 여러 수정 후보를 만든다. 후보마다 debug seed에서 실행해 성적이 좋아지는 버전을 남기고, 기준점 또는 탐색 예산에 도달하면 종료한다. 그 후 선정한 프로그램을 held-out seed에서 평가한다. 이 과정에서 모델 weight는 고정한다. [Skill library](https://arxiv.org/pdf/2607.00272v2#page=6) · [Algorithm 1](https://arxiv.org/pdf/2607.00272v2#page=7)

전이 실험에서 옮기는 것은 library다. 처음 보는 긴 과제마다 이를 참고해 프로그램 하나를 새로 쓰고, 평가 배치에서는 그 프로그램을 고정해 추가 debugging 없이 실행한다. 실물 YAM 조건에서는 하드웨어를 사용한 debugging이 허용됐다. 따라서 YAM 결과를 읽을 때는 미공개 LIBERO 과제의 zero-shot 결과와 개발 예산을 구분해야 한다. [미공개 과제 평가](https://arxiv.org/pdf/2607.00272v2#page=9) · [실물 절차](https://arxiv.org/pdf/2607.00272v2#page=10)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 미지 LIBERO-PRO Long | 변형 두 종류 각각 10개 task × 50개 seed다. 90개 라이브러리에서 위치 변형은 22.6%, 지시 변형은 38.3%였다. | [Tables 8–9](https://arxiv.org/pdf/2607.00272v2#page=26) |
| 실물 · YAM, 실물 디버깅 허용 | 시뮬레이션 skill을 주면 캔 들기는 13/20에서 19/20, 서랍 열기는 0/20에서 11/20회가 됐다. 그릇 놓기는 양쪽 모두 20/20회였다. | [Table 1](https://arxiv.org/pdf/2607.00272v2#page=11) |

## 추가 분석

실행 코드를 다시 써야 하더라도 진단 방법은 옮겨갈 수 있다. 실물 YAM 결과는 현장 디버깅을 포함하고, 미지 장기 task 표는 이를 금지했다. 두 예산을 함께 봐야 지식의 전이와 즉시 배포 가능한 성능을 나눌 수 있다. [p. 5](https://arxiv.org/pdf/2607.00272v2#page=5) · [p. 11](https://arxiv.org/pdf/2607.00272v2#page=11) · [p. 26](https://arxiv.org/pdf/2607.00272v2#page=26)

### 관련 논문

- [ReSkill이 고친 동작을 전체 과제에서 재검증하는 과정](/paper/p/2611.10510/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
- [LoopROS가 실패 기록을 규칙과 동작 도구로 바꾸는 과정](/paper/p/2612.16642/)
