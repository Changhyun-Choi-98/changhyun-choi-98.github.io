---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Code as Policies: Language Model Programs for Embodied Control'
description: "Code as Policies turns instructions into Python robot programs. In simulation it achieved 80% long-horizon success with unseen attributes and instructions."
paper_id: arxiv:2209.07753
permalink: /paper/p/2209.07753/
comment_id: paper-2209.07753
date: 2026-12-07
last_modified_at: 2026-12-18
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

### From a sentence to a feedback program

The prompt names the Python functions the robot exposes, shows instruction–code pairs, then gives a new command as a comment. In a tabletop example the robot is asked to move a red block in 5 cm increments until it is no longer left of a blue bowl. The generated program queries both positions, compares their horizontal coordinates, adds 0.05 m to the block’s target and calls the supplied pick-and-place primitive. On the next pass it queries the actual positions again. If the block moved less than intended, the loop can take another step. The perception API determines where the objects are. The generated code determines what relation should hold and when to stop. This loop can run without another language-model call. [Prompt and APIs](https://arxiv.org/pdf/2209.07753v4#page=3) · [Feedback example](https://arxiv.org/pdf/2209.07753v4#page=4)

### What if the generated code calls a missing function?

A high-level program may ask a helper to identify the leftmost block. The runtime parses the generated Python’s abstract syntax tree, finds function calls with no definition in scope, and prompts a function-writing language model program for their definitions. A new helper may itself need another helper, so the process works depth-first until all required functions are available. The completed hierarchy can process detector outputs, compute a waypoint or call an existing primitive. These function definitions and few-shot examples are the adaptation mechanism. The experiments generally use a fixed code-davinci-002 model with greedy decoding. [Hierarchical generation](https://arxiv.org/pdf/2209.07753v4#page=4) · [Robot policy interface](https://arxiv.org/pdf/2209.07753v4#page=5)

The boundary is concrete on the physical UR5e. MDETR and an in-hand RealSense D435 provide object detections and positions. A suction-gripper primitive executes pick-and-place. The simulation uses a different gripper and explicitly varies whether object attributes and instruction types appeared in the examples. A successful novel layout or spatial expression therefore tests the generated program operating on available perception and motor skills. It does not by itself demonstrate that a robot learned a new grasp controller. [Hardware and Table III](https://arxiv.org/pdf/2209.07753v4#page=6)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · UR5e and 2F-85, 50 trials per task | On familiar attributes and instructions, long-horizon / spatial success was 97.2% / 89.3%. With both factors unseen, it was 80% / 62%. | [Table III](https://arxiv.org/pdf/2209.07753v4#page=6) |
| Hardware · tabletop and mobile demonstrations | A suction-equipped UR5e performs tabletop rearrangement. Separate setups demonstrate drawing and mobile manipulation with their own APIs. | [§IV](https://arxiv.org/pdf/2209.07753v4#page=5) |

## Further Analysis

The reusable interface is a function such as “get object position.” The program built from it may change on each instruction. A useful replication would save one generated file, move the objects and measure what that file handles without another model call. [p. 5](https://arxiv.org/pdf/2209.07753v4#page=5) · [p. 6](https://arxiv.org/pdf/2209.07753v4#page=6)

### Related Papers

- [How ENPIRE scores parallel trials and resets a real robot](/paper/briefs/enpire/)
- [How Code as DAgger simulates mistakes to collect recovery data](/paper/p/2612.10332/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** skill 이름을 나열하는 것만으로는 두 물체 사이의 중간점이나 접근을 멈출 조건을 직접 표현하기 어렵다.
- **기여.** 코드 작성 언어 모델이 지시마다 지각·행동 API를 조합해 policy를 만든다.
- **핵심 설계.** 생성한 프로그램에 정의되지 않은 함수가 있으면 새 prompt로 그 함수의 구현을 재귀적으로 만든다.
- **검증.** 미지 속성·지시 조건에서 장기 task 성공률은 CaP 80%, 언어 planner 64%였다.
- **한계.** 전이 범위는 지각·행동 API가 무엇을 읽고 실행할 수 있는지에 달렸다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 문장 하나가 feedback program이 되는 과정

Prompt는 로봇이 제공하는 Python 함수와 지시문–코드 예시를 보여 준 다음 새 명령을 주석으로 붙인다. 원문의 예는 빨간 블록이 파란 그릇의 왼쪽에 있는 동안 오른쪽으로 5 cm씩 옮기라는 것이다. 생성된 코드는 두 물체의 위치를 읽어 가로 좌표를 비교하고 블록의 목표에 0.05 m를 더해 주어진 pick-and-place primitive를 호출한다. 다음 반복에서 위치를 다시 읽는다. 블록이 예상보다 덜 움직였으면 한 번 더 옮길 수 있다. 물체가 어디 있는지는 지각 API가 측정하고, 어떤 관계를 유지하며 언제 끝낼지는 생성 코드가 정한다. 이 반복에는 언어 모델을 다시 부를 필요가 없다. [Prompt와 API](https://arxiv.org/pdf/2209.07753v4#page=3) · [피드백 예시](https://arxiv.org/pdf/2209.07753v4#page=4)

### 생성한 코드에 아직 정의되지 않은 함수가 있으면

상위 코드가 “가장 왼쪽 블록을 찾아라”를 helper에 맡길 수 있다. 실행 준비 단계에서는 Python의 추상 구문 트리를 분석해 현재 scope에 없는 함수를 찾는다. 함수 정의를 작성하는 별도 language model program에 그 함수를 요청하고, 새 함수도 또 다른 함수를 부르면 깊이 우선으로 내려간다. 필요한 정의가 모두 연결되면 detector 출력을 가공하고 waypoint를 계산하거나 기존 primitive를 부르는 하나의 프로그램이 된다. 논문에서 주로 쓴 모델은 greedy decoding을 하는 고정된 code-davinci-002이며, 과제별로 달라지는 것은 주어진 예시와 이렇게 합성한 함수들이다. [계층적 함수 생성](https://arxiv.org/pdf/2209.07753v4#page=4) · [로봇 policy 인터페이스](https://arxiv.org/pdf/2209.07753v4#page=5)

실물 UR5e에서는 손에 단 RealSense D435와 MDETR가 물체 검출·위치를 제공하고 흡착 gripper의 기존 primitive가 실제 집고 놓기를 실행한다. 시뮬레이션은 다른 gripper를 쓰며 물체 속성과 지시 유형이 예시에 등장했는지를 따로 바꾼다. 따라서 낯선 공간 표현에 성공했다는 결과가 직접 검증하는 것은 이미 제공된 지각·동작 위에서의 코드 구성 능력이다. 새로운 grasp 제어기를 학습했다는 근거로 확대할 수는 없다. [실물 구성과 Table III](https://arxiv.org/pdf/2209.07753v4#page=6)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · UR5e와 2F-85, task당 50회 | 속성과 지시가 익숙하면 장기/공간 성공률은 97.2%/89.3%, 두 요인이 모두 미지이면 80%/62%였다. | [Table III](https://arxiv.org/pdf/2209.07753v4#page=6) |
| 실물 · 탁상·이동 로봇 시연 | 흡착기를 단 UR5e로 탁상 물체를 재배치했다. 별도 구성에서는 각 플랫폼의 API로 그림 그리기와 이동 조작을 시연했다. | [§IV](https://arxiv.org/pdf/2209.07753v4#page=5) |

## 추가 분석

재사용 단위는 물체 위치를 얻는 함수처럼 명확한 인터페이스다. 그 함수들을 조합한 프로그램은 지시마다 달라질 수 있다. 같은 파일의 배치 일반화를 확인하려면 생성한 코드를 한 번 저장하고 물체만 옮겨 추가 모델 호출 없이 평가하면 된다. [p. 5](https://arxiv.org/pdf/2209.07753v4#page=5) · [p. 6](https://arxiv.org/pdf/2209.07753v4#page=6)

### 관련 논문

- [ENPIRE가 실물 실험을 병렬로 채점하고 초기화하는 방법](/paper/briefs/enpire/)
- [Code as DAgger가 실수를 모사해 복구 시연을 수집하는 과정](/paper/p/2612.10332/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
