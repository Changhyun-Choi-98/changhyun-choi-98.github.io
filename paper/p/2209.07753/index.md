---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Code as Policies: Language Model Programs for Embodied Control'
paper_id: arxiv:2209.07753
permalink: /paper/p/2209.07753/
comment_id: paper-2209.07753
date: 2026-12-07
published_on: 2022-09-16
language: en
comments: true
authors:
  - Jacky Liang
  - Wenlong Huang
  - Fei Xia
  - Peng Xu
  - Karol Hausman
  - Brian Ichter
  - Pete Florence
  - Andy Zeng
affiliations:
  - Robotics at Google
venue: IEEE ICRA 2023
paper_version: v4
paper_url: https://arxiv.org/abs/2209.07753v4
aliases: [Code as Policies, CaP, Language Model Programs]
resource_links:
  - label: Project
    url: https://code-as-policies.github.io
  - label: ICRA publication
    url: https://doi.org/10.1109/ICRA48891.2023.10160591
summary: Code as Policies turns a new instruction into Python that reads perception and calls a robot’s control primitives. On unseen attribute–instruction
  combinations, the generated policies reached 80% success on long-horizon tasks and 62% on spatial tasks.
summary_ko: Code as Policies는 새 지시를 지각 정보를 읽고 로봇 제어 primitive를 호출하는 Python으로 바꾼다. 본 적 없는 속성·지시 조합에서 장기 task 성공률은 80%, 공간·기하 task는 62%였다.
paper_format: method
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.method, family.llm, system.code-as-policy, agent.code-generation,
  agent.tool-use, goal.generalization]
featured_tags: [system.code-as-policy, agent.code-generation, unseen.unseen-instruction, protocol.closed-loop-rollout]
conditions:
  - label: Language model programs · recursive helper generation
    source: §§II–III
    tags: [methodrole.proposed-method, lineage.llm, trainstage.training-free, exposure.few-shot, action.policy-code]
  - label: Simulated tabletop · new attributes and instructions
    source: Table III and Table VI
    tags: [evalenv.simulation, armmodel.ur5e, eefmodel.robotiq-2f-85, armcount.single-arm, task.pick-and-place, scenario.tabletop, unseen.unseen-combination,
      unseen.unseen-instruction, scenario.long-horizon, protocol.closed-loop-rollout, metric.success-rate]
  - label: Hardware tabletop · suction pick and place
    source: §IV, Appendix F
    tags: [evalenv.real-robot, armmodel.ur5e, eef.suction-cup, task.pick-and-place, protocol.qualitative-demo]
  - label: Drawing and mobile manipulation demonstrations
    source: §IV, Appendix F
    tags: [evalenv.real-robot, protocol.qualitative-demo, evalcoverage.multi-embodiment-evaluation, task.mobile-manipulation]
figures:
  - image: /paper/p/2209.07753/images/figure-1.webp
    alt:
      en: Generated policy code connected to a tabletop gripper
      ko: 생성한 policy code와 탁상 gripper의 연결
    caption:
      en: The instruction above the scene becomes code that names objects, reads their positions and invokes the exposed control API.
      ko: 장면 위 지시가 물체를 지정하고 위치를 읽어 control API를 호출하는 코드로 바뀌는 과정을 볼 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2209.07753v4#page=1
doi: 10.1109/ICRA48891.2023.10160591
---

## At a Glance

- **Problem.** A sequence of skill names cannot directly describe a midpoint between two moving objects or when to stop approaching.
- **Contribution.** A code-writing language model composes perception and action APIs into a policy for each instruction.
- **Novelty.** If a generated program calls an undefined helper, a new prompt recursively supplies its implementation.
- **Evidence.** On unseen attributes and instructions, the long-horizon benchmark scored 80% for CaP and 64% for a language planner.
- **Limitation.** Transfer depends on what the available perception and action APIs can express.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The prompt pairs example commands with Python and lists available functions. For a tabletop task the output might query two object positions, compute their midpoint, and call pick-and-place. A loop can query positions again before choosing its next motion. Hierarchical generation supplies missing functions depth first. Code-davinci-002 uses these in-context examples without task-specific gradient training. A new instruction can produce a different program even when the APIs stay fixed. [Method and design](https://arxiv.org/pdf/2209.07753v4#page=3)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · UR5e and 2F-85, 50 trials per task | On familiar attributes and instructions, long-horizon / spatial success was 97.2% / 89.3%. With both factors unseen, it was 80% / 62%. | [Table III](https://arxiv.org/pdf/2209.07753v4#page=6) |
| Hardware · tabletop and mobile demonstrations | A suction-equipped UR5e performs tabletop rearrangement. Separate setups demonstrate drawing and mobile manipulation with their own APIs. | [§IV](https://arxiv.org/pdf/2209.07753v4#page=5) |

## Further Analysis

The reusable interface is a function such as “get object position.” The program built from it may change on each instruction. A useful replication would save one generated file, move the objects and measure what that file handles without another model call. [p. 5](https://arxiv.org/pdf/2209.07753v4#page=5) · [p. 6](https://arxiv.org/pdf/2209.07753v4#page=6)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** skill 이름을 나열하는 것만으로는 두 물체 사이의 중간점이나 접근을 멈출 조건을 직접 표현하기 어렵다.
- **기여.** 코드 작성 언어 모델이 지시마다 지각·행동 API를 조합해 policy를 만든다.
- **핵심 설계.** 생성한 프로그램에 정의되지 않은 함수가 있으면 새 prompt로 그 함수의 구현을 재귀적으로 만든다.
- **검증.** 미지 속성·지시 조건에서 장기 task 성공률은 CaP 80%, 언어 planner 64%였다.
- **한계.** 전이 범위는 지각·행동 API가 무엇을 읽고 실행할 수 있는지에 달렸다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

prompt는 예시 지시문과 Python을 짝지어 주고 사용할 함수를 나열한다. 탁상 과제라면 두 물체의 위치를 조회해 중간점을 계산하고 pick-and-place를 호출한다. 반복문 안에서 위치를 다시 읽고 다음 동작을 정할 수도 있다. 계층적 생성은 빠진 함수의 정의를 깊이 우선으로 채운다. Code-davinci-002는 task별 gradient 학습 없이 예시를 이용한다. API를 고정해도 새 지시에는 새 프로그램이 나올 수 있다. [원문 설계](https://arxiv.org/pdf/2209.07753v4#page=3)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · UR5e와 2F-85, task당 50회 | 속성과 지시가 익숙하면 장기/공간 성공률은 97.2%/89.3%, 두 요인이 모두 미지이면 80%/62%였다. | [Table III](https://arxiv.org/pdf/2209.07753v4#page=6) |
| 실물 · 탁상·이동 로봇 시연 | 흡착기를 단 UR5e로 탁상 물체를 재배치했다. 별도 구성에서는 각 플랫폼의 API로 그림 그리기와 이동 조작을 시연했다. | [§IV](https://arxiv.org/pdf/2209.07753v4#page=5) |

## 추가 분석

재사용 단위는 물체 위치를 얻는 함수처럼 명확한 인터페이스다. 그 함수들을 조합한 프로그램은 지시마다 달라질 수 있다. 같은 파일의 배치 일반화를 확인하려면 생성한 코드를 한 번 저장하고 물체만 옮겨 추가 모델 호출 없이 평가하면 된다. [p. 5](https://arxiv.org/pdf/2209.07753v4#page=5) · [p. 6](https://arxiv.org/pdf/2209.07753v4#page=6)
