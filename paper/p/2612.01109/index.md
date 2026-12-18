---
layout: paper-brief
nav_exclude: true
section: paper
title: 'TouchMem: Improving Embodied Coding Agents with Tactile Memory'
description: "TouchMem links tactile readings to reusable robot code. With matched skill libraries, a robot tightened a bulb in 16 of 20 trials using touch versus 2 with vision."
paper_id: arxiv:2612.01109
permalink: /paper/p/2612.01109/
comment_id: paper-2612.01109
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-01
language: en
comments: true
authors:
  - Jizhong Li
  - Mufan Shi
  - Nan Min
  - DaLi Zhou
  - Shunlin Lu
  - Ziyi Ye
  - Zuxuan Wu
  - Yu-Gang Jiang
affiliations:
  - Institute of Trustworthy Embodied AI, Fudan University
  - Shanghai Key Laboratory of Multimodal Embodied AI
  - NeoteAI
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.01109v1
aliases: [TouchMem]
resource_links:
  - label: Code
    url: https://github.com/FVL-Repo/TouchMem
summary: TouchMem exposes tactile features to robot programs and retrieves skills from earlier contacts. On real bulb tightening, feature-based
  code completed 16/20 trials versus 2/20 for vision, with a fixed skill bank matched to each representation.
summary_ko: TouchMem은 로봇 프로그램에 촉각 특징을 제공하고 이전 접촉에서 얻은 skill을 검색한다. 표현별로 맞춘 skill을 고정한 실물 전구 조이기에서 물리 특징은 16/20회, 시각 단독은 2/20회 성공했다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.tactile-sensing, topic.agentic-robotics, contribution.method, system.code-as-policy,
  agent.episodic-memory, agent.skill-library]
featured_tags: [topic.tactile-sensing, agent.episodic-memory, sensormodel.xense, metric.real-robot-success-rate]
conditions:
  - label: Physical Franka · fixed representation-matched skills, bulb tightening
    source: Table S2, Appendix C
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, task.assembly,
      ablation.with-touch, metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [site.fingertip, sensor.optical-tactile, sensormodel.xense, signal.marker-flow, origin.derived, modality.touch, use.policy-input]
  - label: Physical representation comparison · vision only
    source: Table S2
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-panda, ablation.vision-only, ablation.without-touch, metric.success-rate]
  - label: Physical weight sorting · memory feedback comparison
    source: Table S2
    tags: [evalenv.real-robot, armmodel.franka-panda, metric.success-rate, metric.cycle-time, agent.skill-library]
    sensors:
      - [site.fingertip, sensor.optical-tactile, sensormodel.xense, modality.touch, use.policy-input]
  - label: Seven parallel-gripper tasks · simulated fingertips
    source: §4 and Appendix C
    tags: [evalenv.simulation, envframework.isaac-lab, armmodel.franka-panda, eef.parallel-gripper, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [site.fingertip, sensor.optical-tactile, sensormodel.gelsight-mini, modality.touch, origin.simulated, use.policy-input]
  - label: Simulated piano · one instrumented index finger
    source: §4 and Appendix C
    tags: [evalenv.simulation, envframework.isaac-lab, eefmodel.shadow-dexterous-hand, protocol.closed-loop-rollout]
    sensors:
      - [site.fingertip, sensor.optical-tactile, sensormodel.gelsight-mini, modality.touch, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.01109/images/figure-2.webp
    alt:
      en: Tactile representation, compression and retrieval
      ko: 촉각 표현·압축·검색
    caption:
      en: Read the three lower blocks in order and then follow the retrieved skill back to the executing program at the top.
      ko: 아래 세 블록을 순서대로 읽고 검색된 skill이 위쪽 실행 프로그램으로 돌아가는 화살표를 따라가면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.01109v1#page=4
  - image: /paper/p/2612.01109/images/figure-s3.webp
    alt:
      en: Optical tactile patterns for tightening, surface ridges and relief
      ko: 조임·표면 능선·요철에 따른 광학 촉각 패턴
    caption:
      en: The three columns show why seven features are extracted from a pad. Marker motion, directional ridges and surface relief carry different
        information.
      ko: 세 열을 비교하면 pad에서 특징 7개를 추출하는 이유가 보인다. marker 이동, 방향성 있는 능선, 표면 요철은 서로 다른 정보를 담는다.
    locator: Fig. S3
    source: https://arxiv.org/pdf/2612.01109v1#page=23
---

## At a Glance

- **Problem.** Raw tactile maps and text logs make it difficult for a coding agent to decide when an object is seated or slipping.
- **Contribution.** The authors give programs numerical contact features, event-level memory and a bank of reusable skills.
- **Novelty.** Compression ties a tactile change to the code that caused it. Retrieved skills must be grounded again in the current readings.
- **Evidence.** On the bulb task, vision, raw maps, text summaries and physical features achieved 2, 5, 2 and 16 successes out of 20.
- **Limitation.** The representation study uses a separate, matched frozen skill bank for each input. The memory experiment has its own controls.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What the code can sense when two bottles look alike

The physical Franka Panda has wrist and external RGB-D views and a Robotiq gripper with two Xense optical pads. The system reduces each pad’s tactile image, distance map and marker motion to seven feature channels (eight scalar values because mean marker displacement has two components). Contact onset and minimum distance indicate whether both sides engage. Marker-motion magnitude, mean direction and directional consistency distinguish markers moving together under lateral load from displacements that cancel out. Surface anisotropy and residual roughness describe texture. Each primitive returns the updated tactile state with its action log. A weight-sorting program can therefore lift an object and compare the change in vertical marker displacement instead of trying to identify its contents from its appearance. [Feature definitions, Eq. 3](https://arxiv.org/pdf/2612.01109v1#page=5) · [Physical cases, Fig. 7](https://arxiv.org/pdf/2612.01109v1#page=12)

### From a contact episode to a decision on the next object

One event starts when a pad makes contact and ends when all pads release. The record ties the executed code and task stage to the initial contact state, change in features and observed outcome. Closing, lifting and turning can thus form a single record. Across episodes the compressor also extracts short *Sense*, *Act* and *Place* skills with conditions of use and counterexamples. For instance, first contact in a bin can be the bin wall. A rule that treated it as contact with the target on an open table should not automatically transfer. [Event record, Eq. 4](https://arxiv.org/pdf/2612.01109v1#page=5) · [Skill routing](https://arxiv.org/pdf/2612.01109v1#page=6)

At episode start the system selects skills relevant to the task. At each turn it bins selected scalar features into intervals reflecting sensor repeatability to form a situation key. It retrieves task-scoped records with the same key and supplies their supporting measurements alongside the live readings. The frozen coding agent can probe again, recenter, adjust motion or release. A retrieved threshold is a hypothesis to check. Repeated recentering in real weight sorting took longer and scored below the preceding-log baseline. With the same feature representation, richer memory improved bulb tightening. [Lookup and verification](https://arxiv.org/pdf/2612.01109v1#page=6) · [Real-robot results, Table S2](https://arxiv.org/pdf/2612.01109v1#page=19)

{% assign detail_figure = page.figures[1] %}

{% include paper-figure.html figure=detail_figure lang="en" %}

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · bulb tightening, identical feature representation | Changing only the memory scheme gave 13/20 for the previous log, 15/20 for SkillOpt and 16/20 for TouchMem. | [Table S2](https://arxiv.org/pdf/2612.01109v1#page=19) |
| Hardware · weight sorting, 20 trials per method | The previous log achieved 14/20 in 18.3 s on average. TouchMem achieved 13/20 in 56.0 s. Extra recentering checks took time. | [Table S2](https://arxiv.org/pdf/2612.01109v1#page=19) |
| Simulation · TouchMem-Bench | Eight Isaac Lab tasks, 30 seeds per task. Seven use the parallel-gripper setup and the piano task uses a sensor on one Shadow Hand finger. | [§4 / Tables 1–2](https://arxiv.org/pdf/2612.01109v1#page=7) |

## Further Analysis

A useful tactile representation and a useful memory are separate design choices. The bulb experiment favors features that can trigger a physical action. The weight task shows how a retrieved rule can add checks and time even when its input is informative. [p. 4](https://arxiv.org/pdf/2612.01109v1#page=4) · [p. 19](https://arxiv.org/pdf/2612.01109v1#page=19) · [p. 23](https://arxiv.org/pdf/2612.01109v1#page=23)

### Related Papers

- [How Contact Trajectory Prompting follows a single tactile demonstration](/paper/p/2610.18848/)
- [How Dataset as Policy adapts recorded motions with stereo vision and touch](/paper/p/2612.14378/)
- [How DexMem remembers fingertip events after contact ends](/paper/p/2612.21537/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 원시 촉각 맵과 텍스트 로그만으로는 coding agent가 물체가 자리 잡았는지, 미끄러지는지 판단하기 어렵다.
- **기여.** 프로그램에 수치 접촉 특징과 사건 단위 기억, 재사용 가능한 skill library를 제공했다.
- **핵심 설계.** 촉각 변화를 그때 실행한 코드와 함께 압축한다. 검색한 skill의 적용 조건은 현재 측정값으로 다시 확인한다.
- **검증.** 전구 task에서 시각, 원시 맵, 텍스트 설명, 물리 특징은 각각 20회 중 2·5·2·16회 성공했다.
- **한계.** 표현 실험에서는 입력마다 그 표현에 맞춘 skill을 고정한다. 기억 실험은 별도 대조군을 사용한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 똑같이 보이는 병 두 개에서 코드가 읽는 값

실물 Franka Panda에는 외부·손목 RGB-D 카메라가 있고, Robotiq gripper에는 Xense 광학식 촉각 패드 두 개가 달려 있다. 각 패드의 촉각 영상, 표면 거리 맵, 마커 이동을 일곱 feature channel로 압축한다. 평균 마커 이동은 2차원이어서 펼치면 손끝당 스칼라 여덟 개다. 접촉 여부와 최소 거리는 양쪽 손가락이 모두 닿았는지 보여 준다. 마커 이동 크기·평균 방향·방향 일치도를 보면 횡하중으로 마커가 함께 밀렸는지, 서로 다른 방향으로 움직여 상쇄됐는지 구별할 수 있다. 나머지는 표면 방향성과 곡률을 제거한 거칠기다. Primitive 실행 후에는 갱신된 값과 동작 로그가 함께 돌아온다. 무게 분류에서는 물체를 들기 전후의 수직 마커 변위를 비교해 외형이 비슷한 내용물을 판단할 수 있다. [특징 정의, 식 3](https://arxiv.org/pdf/2612.01109v1#page=5) · [실물 사례, Fig. 7](https://arxiv.org/pdf/2612.01109v1#page=12)

### 한 번의 접촉에서 다음 물체를 다룰 판단으로

어느 한 패드가 닿으면 사건을 시작하고 모든 패드가 떨어지면 닫는다. 기록에는 실행한 코드, 물체와 과제 단계, 처음 접촉 상태, 특징 변화량, 관측된 결과가 연결된다. 손을 닫고 들어 돌리는 여러 동작도 하나의 연속 접촉으로 묶을 수 있다. 여러 시행을 모아 적용 조건과 반례가 있는 *Sense·Act·Place* skill도 추출한다. 예를 들어 열린 테이블에서는 최초 접촉이 목표 물체일 수 있지만 통 속에서는 벽을 먼저 건드릴 수 있다. 이 차이가 skill의 적용 범위를 정한다. [사건 기록, 식 4](https://arxiv.org/pdf/2612.01109v1#page=5) · [Skill 선택](https://arxiv.org/pdf/2612.01109v1#page=6)

에피소드 시작에는 과제에 맞는 skill을 고른다. 매 턴에는 선택한 실측값을 센서 반복성에 맞춘 구간으로 나눠 상황 키를 만들고, 같은 과제에서 키가 일치하는 과거 접촉 기록을 찾는다. 과거 측정 근거와 현재 측정값을 함께 받은 고정 코딩 agent는 다시 probe할지, 중심을 맞출지, 동작을 바꾸거나 놓을지 정한다. 따라서 과거의 문턱값도 새 접촉에서 맞는지 확인해야 한다. 이 확인에는 비용이 든다. 동일 표현을 쓴 전구 조이기에서는 메모리가 도움이 됐지만, 실물 무게 분류에서는 중심을 재확인하느라 더 오래 걸렸고 직전 로그만 보존한 조건보다 성공률이 높아지지 않았다. [검색·검증](https://arxiv.org/pdf/2612.01109v1#page=6) · [실물 결과, Table S2](https://arxiv.org/pdf/2612.01109v1#page=19)

{% assign detail_figure = page.figures[1] %}

{% include paper-figure.html figure=detail_figure lang="ko" %}

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · 전구 조이기, 같은 물리 특징 | 기억 방식만 바꾸면 직전 로그 13/20, SkillOpt 15/20, TouchMem 16/20회 성공했다. | [Table S2](https://arxiv.org/pdf/2612.01109v1#page=19) |
| 실물 · 무게 분류, 방식별 20회 | 직전 로그는 14/20회·평균 18.3초, TouchMem은 13/20회·56.0초였다. 중심을 다시 맞추는 검사에 시간이 들었다. | [Table S2](https://arxiv.org/pdf/2612.01109v1#page=19) |
| 시뮬레이션 · TouchMem-Bench | Isaac Lab의 8개 task에 각각 seed 30개를 썼다. 7개는 평행 gripper, 피아노는 Shadow Hand 한 손가락의 센서를 쓴다. | [§4 / Tables 1–2](https://arxiv.org/pdf/2612.01109v1#page=7) |

## 추가 분석

행동을 바꿀 수 있는 촉각 표현과 가치 있는 기억은 각각의 설계 문제다. 전구에서는 물리 특징의 이점이 컸다. 무게 분류에서는 같은 유형의 특징을 읽어도 검색한 규칙이 추가 검사와 시간을 늘렸다. [p. 4](https://arxiv.org/pdf/2612.01109v1#page=4) · [p. 19](https://arxiv.org/pdf/2612.01109v1#page=19) · [p. 23](https://arxiv.org/pdf/2612.01109v1#page=23)

### 관련 논문

- [Contact Trajectory Prompting이 하나의 촉각 시연을 따라가는 방법](/paper/p/2610.18848/)
- [Dataset as Policy가 스테레오 영상과 촉각으로 기록된 동작을 수정하는 방법](/paper/p/2612.14378/)
- [DexMem이 접촉이 끝난 뒤에도 손끝에 가해진 자극을 기억하는 방식](/paper/p/2612.21537/)
