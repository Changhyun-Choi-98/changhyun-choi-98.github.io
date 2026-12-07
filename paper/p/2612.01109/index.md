---
layout: paper-brief
nav_exclude: true
section: paper
title: 'TouchMem: Improving Embodied Coding Agents with Tactile Memory'
paper_id: arxiv:2612.01109
permalink: /paper/p/2612.01109/
comment_id: paper-2612.01109
date: 2026-12-07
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

The frozen CaP-X coding model queries a tactile interface during execution. Each active pad yields seven physical feature channels derived from contact depth, marker motion and surface structure. The compressor links changes during one contact with its executed motion and outcome, then stores reusable conditions and actions across trials. A retrieved skill can request another measurement before continuing. The physical setup is a Franka Panda with a Robotiq gripper, two Xense optical pads and wrist and external RGB-D. [Method and design](https://arxiv.org/pdf/2612.01109v1#page=4)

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

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 원시 촉각 맵과 텍스트 로그만으로는 coding agent가 물체가 자리 잡았는지, 미끄러지는지 판단하기 어렵다.
- **기여.** 프로그램에 수치 접촉 특징과 사건 단위 기억, 재사용 가능한 skill library를 제공했다.
- **핵심 설계.** 촉각 변화를 그때 실행한 코드와 함께 압축한다. 검색한 skill의 적용 조건은 현재 측정값으로 다시 확인한다.
- **검증.** 전구 task에서 시각, 원시 맵, 텍스트 설명, 물리 특징은 각각 20회 중 2·5·2·16회 성공했다.
- **한계.** 표현 실험에서는 입력마다 그 표현에 맞춘 skill을 고정한다. 기억 실험은 별도 대조군을 사용한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

고정한 CaP-X coding model이 실행 중 촉각 인터페이스를 조회한다. 각 pad는 접촉 깊이, marker 이동과 표면 구조에서 계산한 물리 특징 7개를 반환한다. 한 접촉 동안 변한 특징을 그때 실행한 동작 및 결과와 묶고, 시행 사이에 재사용할 조건과 동작을 저장한다. 검색된 skill은 다음 동작 전 측정을 다시 요청할 수 있다. 실물은 Franka Panda, Robotiq gripper, Xense 광학 패드 두 개, 손목·외부 RGB-D를 사용했다. [원문 설계](https://arxiv.org/pdf/2612.01109v1#page=4)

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
