---
layout: paper-brief
nav_exclude: true
section: paper
title: 'ACAP: Asynchronous Coding Agents for Efficient Robot Control'
description: "ACAP runs coding agents in parallel for different robot body parts. Across 25 physical test settings, mean task time fell 28.2% with a 30-minute cap."
paper_id: arxiv:2611.31205
permalink: /paper/p/2611.31205/
comment_id: paper-2611.31205
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-23
language: en
comments: true
authors:
  - Zexin He
  - Rui Li
  - Yushi Lan
  - Chengkai Jin
  - Zhi Hou
  - Xingang Pan
affiliations:
  - S-Lab, Nanyang Technological University
  - University of Oxford
  - ACE Robotics
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2611.31205v1
aliases: [ACAP]
resource_links:
  - label: Project
    url: https://projects.zxhezexin.com/acap
  - label: Rollout data
    url: https://huggingface.co/datasets/zxhezexin/acap-rollout-dataset
summary: ACAP lets separate coding agents reason and act for different body parts while a lead agent coordinates shared resources. Across 25 physical
  task–platform settings, capped task time fell from 19.04 to 13.67 minutes.
summary_ko: ACAP은 로봇 부위별 coding agent가 독립적으로 판단·행동하고 상위 agent가 공유 자원을 조정하게 한다. 실물 task·플랫폼 조합 25개에서 상한을 적용한 과제 시간이 19.04분에서 13.67분으로 줄었다.
paper_format: system
paper_tags: [domain.robotics, topic.agentic-robotics, topic.robot-manipulation, contribution.system, system.rua, agent.code-generation, agent.tool-use,
  goal.control-responsiveness]
featured_tags: [execution.asynchronous-inference, armcount.bimanual, evalenv.real-robot, metric.cycle-time]
conditions:
  - label: ACAP · coordinated Galaxea and PiPER-family hardware trials
    source: §§3–4, Table 1
    tags: [methodrole.proposed-method, lineage.vlm, evalenv.real-robot, evalcoverage.multi-embodiment-evaluation, armcount.bimanual, agent.subgoal-planning,
      execution.asynchronous-inference, execution.closed-loop, metric.cycle-time, metric.task-score, protocol.manual-rating]
  - label: Direct and Fixed Delegation · real-robot comparisons
    source: Tables 1–2, §4
    tags: [methodrole.baseline, evalenv.real-robot, evalcoverage.multi-task-evaluation, metric.cycle-time, metric.task-score, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2611.31205/images/figure-2.webp
    alt:
      en: Per-member control groups and the lead agent
      ko: 제어 부위별 agent와 상위 agent
    caption:
      en: Compare independent member loops with the message buffer, event waits and ownership check that coordinate them.
      ko: 독립적으로 도는 부위별 루프를, 이를 연결하는 메시지 버퍼·사건 대기·제어권 검사와 함께 읽으면 된다.
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.31205v1#page=5
---

## At a Glance

- **Problem.** A single reasoning loop leaves one arm waiting even when the other arm is preparing an independent action.
- **Contribution.** The authors schedule model inference and robot motion concurrently across configurable control groups.
- **Novelty.** A lead agent can delegate, wait for a named event, or take exclusive control when two members need the same resource.
- **Evidence.** The task-balanced mean fell by 5.37 minutes, or 28.2%, versus a single direct agent.
- **Limitation.** A trial that misses the 30-minute deadline is assigned 30 minutes. The metric includes unfinished work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Two flowers, one vase

ACAP partitions the hardware into control groups. An arm and its gripper can form one group, another arm a second, and the torso and chassis a third. Each activated member keeps its own session, observes, writes code and commands its group at its own pace. The low-level controllers keep tracking the last commanded motion while another agent reasons. In the flower task the arms can prepare two flowers concurrently. Because the vase is a shared physical resource, the lead can order one member to wait for the other to finish inserting before it enters the same space. A report that the first stem is in place releases the dependency for the second. [Flower sequence, Fig. 1](https://arxiv.org/pdf/2611.31205v1#page=1) · [Agent loops](https://arxiv.org/pdf/2611.31205v1#page=4)

### Who can move the arm during a handover?

At each coordination decision the hyper-agent sees the interaction history, member reports and the current owner of each group. It can ask a member for evidence, delegate, change a dependency or take control itself. Each group has **one command owner** at a time. On transfer, the controller retains its target, so a held object can stay gripped while responsibility changes. The new owner checks physical feedback before commanding another move. During a tightly coupled towel fold the lead can control both arms directly, then delegate independent finishing work. The lead and hyper-agent share one model session in the experiments. There is no separate learned scheduler. [Ownership and transfer, Fig. 2](https://arxiv.org/pdf/2611.31205v1#page=5) · [Towel sequence, Fig. 4](https://arxiv.org/pdf/2611.31205v1#page=9)

The comparison manipulates responsibility as well as concurrency. *Direct* gives one agent control of the entire robot. *Fixed* keeps member ownership permanent. *ACAP* permits the transfers above. All start with fresh sessions. Direct uses the lead’s higher reasoning setting while the members use a lighter setting, so Direct versus ACAP includes that difference. Fixed versus ACAP better isolates flexible ownership. The authors track progress over elapsed time as well as completion, so overlapping preparation can earn credit even before the final placement. [Variants](https://arxiv.org/pdf/2611.31205v1#page=6) · [Settings and metrics](https://arxiv.org/pdf/2611.31205v1#page=7)

## Operating Conditions

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Hardware · 25 task/platform settings, 72 rollouts | Across Galaxea and PiPER-family setups, Direct took 19.04 minutes and ACAP 13.67. Progress-curve area rose from 62.3 to 72.9. | [Table 1](https://arxiv.org/pdf/2611.31205v1#page=8) |
| Hardware · six repeated tasks | Five trials per task and policy, 90 total, compare Direct, Fixed Delegation and ACAP on reset arrangements. The authors break out thinking and execution time. | [§4](https://arxiv.org/pdf/2611.31205v1#page=10) |

## Further Analysis

Task duration depends on which actions can overlap. Preparing two flowers admits concurrency, while two grippers using the same opening must still take turns. A contact-response deadline would require a separate measurement from disturbance to correction. [p. 8](https://arxiv.org/pdf/2611.31205v1#page=8) · [p. 10](https://arxiv.org/pdf/2611.31205v1#page=10)

### Related Papers

- [How MobileRUA exposes the reach of each arm to a planner](/paper/p/2612.14377/)
- [How BodyHarness previews and revises humanoid motions](/paper/p/2612.16041/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 하나의 추론 루프를 쓰면 한쪽 팔이 독립적으로 준비할 수 있는 동작도 다른 팔을 기다린다.
- **기여.** 로봇의 제어 부위를 나눠 모델 추론과 실물 동작을 겹쳐 실행했다.
- **핵심 설계.** 상위 agent는 일을 위임하고 특정 사건을 기다리거나 같은 자원이 필요할 때 제어권을 맡는다.
- **검증.** 단일 Direct agent 대비 task별 균형 평균 시간이 5.37분(28.2%) 줄었다.
- **한계.** 30분 안에 끝내지 못한 시행도 30분으로 집계한다. 이 지표에는 미완료 시행이 포함된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 꽃 두 송이와 꽃병 하나

ACAP는 하드웨어를 명령 단위인 control group으로 나눈다. 예를 들어 한 팔과 gripper, 반대쪽 팔과 gripper, 몸통과 차대를 각각 묶을 수 있다. 활성화된 member마다 독립된 세션이 있고, 각자 관측하고 코드를 작성해 자기 그룹에 명령한다. 다른 agent가 추론하는 동안에도 하위 제어기는 마지막 모션을 추종한다. 꽃 두 송이를 꽂을 때 양팔은 꽃을 동시에 준비할 수 있다. 그러나 병 입구는 공유 공간이다. Lead는 첫 member가 꽃을 꽂아 끝냈다는 보고를 받을 때까지 다른 member의 진입을 보류하고, 이후 두 번째 삽입을 진행시킬 수 있다. [꽃 꽂기, Fig. 1](https://arxiv.org/pdf/2611.31205v1#page=1) · [독립 실행 루프](https://arxiv.org/pdf/2611.31205v1#page=4)

### 도중에 담당자가 바뀌면 누가 팔을 움직이나

Hyper-agent는 조정이 필요할 때 이력, member 보고, 그룹별 현재 명령권자를 본다. 측정 근거를 요청하거나, 작업과 의존 관계를 바꾸거나, 직접 명령권을 회수할 수 있다. **각 그룹의 명령권자는 한 번에 하나**다. 인계해도 제어기가 추종하던 목표를 보존하므로 쥔 물체를 놓지 않고 담당자를 바꿀 수 있다. 새 담당자는 실측 상태를 확인한 뒤 다음 동작을 낸다. 양팔 협응이 필요한 수건 접기에서는 lead가 양팔을 직접 제어하다가 분리 가능한 마무리 동작을 다시 위임한다. 실험에서 lead와 hyper-agent는 한 모델 세션을 공유한다. 별도 scheduler를 학습하는 절차는 없다. [명령권과 인계, Fig. 2](https://arxiv.org/pdf/2611.31205v1#page=5) · [수건 접기, Fig. 4](https://arxiv.org/pdf/2611.31205v1#page=9)

비교 조건은 병렬성뿐 아니라 명령권 배분도 바꾼다. *Direct*는 agent 하나가 로봇 전체를 담당하고, *Fixed*는 member별 명령권을 고정하며, *ACAP*는 실행 중 인계를 허용한다. 모두 빈 세션에서 시작한다. Direct와 lead는 높은 추론 설정을, member는 가벼운 설정을 쓰므로 Direct 대비 ACAP 차이에는 이 효과도 포함된다. 유연한 인계의 효과는 Fixed와 ACAP 비교에서 더 직접적으로 볼 수 있다. 저자들은 완주 여부와 함께 경과 시간별 진척을 기록하므로, 최종 배치 전이라도 양팔이 준비 작업을 겹쳐 수행한 효과를 읽을 수 있다. [비교 조건](https://arxiv.org/pdf/2611.31205v1#page=6) · [실험 설정과 지표](https://arxiv.org/pdf/2611.31205v1#page=7)

## 실행 조건과 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 실물 · task·플랫폼 조합 25개, rollout 72회 | Galaxea와 PiPER 계열 구성에서 Direct는 19.04분, ACAP은 13.67분이었다. 진행도 곡선 면적은 62.3에서 72.9로 올랐다. | [Table 1](https://arxiv.org/pdf/2611.31205v1#page=8) |
| 실물 · 6개 반복 task | 배치를 되돌려 task·policy당 5회, 총 90회로 Direct, Fixed Delegation, ACAP을 비교했다. 추론 시간과 실물 실행 시간을 나눠 살폈다. | [§4](https://arxiv.org/pdf/2611.31205v1#page=10) |

## 추가 분석

과제 시간은 어떤 동작을 겹칠 수 있는지에 달렸다. 두 꽃의 준비는 겹칠 수 있지만 같은 입구에 넣는 동작은 순서를 지켜야 한다. 접촉 반응의 마감시간을 평가하려면 외란부터 첫 보정까지 별도로 재야 한다. [p. 8](https://arxiv.org/pdf/2611.31205v1#page=8) · [p. 10](https://arxiv.org/pdf/2611.31205v1#page=10)

### 관련 논문

- [MobileRUA가 각 팔의 작업 범위를 계획기에 알려주는 방식](/paper/p/2612.14377/)
- [BodyHarness가 휴머노이드의 움직임을 미리 보고 수정하는 과정](/paper/p/2612.16041/)
