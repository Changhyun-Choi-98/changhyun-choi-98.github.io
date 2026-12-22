---
layout: paper-brief
nav_exclude: true
section: paper
title: "Autonomous Agentic Learning of Manipulation Skills from a Single Teleoperation Demonstration"
description: "AALS-1T used one demonstration and simulator practice to turn a tabletop. From the same 45° start, reversing the turn raised error from 1.4° to 5.4°."
paper_id: arxiv:2612.35284
permalink: /paper/p/2612.35284/
comment_id: paper-2612.35284
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Jing Liu", "Toshiaki Koike-Akino", "Ye Wang", "Alexander Schperberg", "Kei Suzuki", "Pu Wang", "Moitreya Chatterjee", "Daniel Nikovski"]
affiliations: ["Mitsubishi Electric Research Laboratories (MERL)"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.35284v1
aliases: ["AALS-1T", "Agentic Manipulation Policy", "AMP", "IKEA UTTER", "Dex1", "Micro-practice"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.35284v1
  - label: Teleoperation dataset (BitRobot)
    url: https://huggingface.co/datasets/BitRobot/2026-humanoid-ikea-assembly-challenge
  - label: Visuomotor baseline (Team RAMEN)
    url: https://github.com/team-ramen-jp/ramen-g1-ikea-assembly
summary: "AALS-1T took a wrist pose from one teleoperated turn and practiced when to close the gripper in simulation. From a 45° start, the simulated Unitree G1 finished 1.4° off target in the practiced direction and 5.4° off in the reverse direction."
summary_ko: "AALS-1T는 원격 조작 시연 한 번에서 손목 자세를 찾고 시뮬레이션에서 그리퍼를 닫을 시점을 조정했다. 시뮬레이션 속 Unitree G1이 같은 45°에서 출발해 상판을 돌렸을 때 최종 오차는 연습한 방향에서 1.4°, 반대 방향에서 5.4°였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, system.rua, system.code-as-policy, agent.skill-library, agent.tool-use, agent.code-generation, goal.precision, goal.robustness, goal.generalization, evalcoverage.single-task-evaluation]
featured_tags: [topic.agentic-robotics, collectionmethod.teleoperation, agent.skill-library, armmodel.unitree-g1, sim.isaac-sim]
conditions:
  - label: "One teleoperated IKEA UTTER rotation segment · infer possible contacts from gripper closure"
    source: "Figs. 1–2, §§II, III-A–B and ref. 31, PDF pp. 1–3, 6"
    tags: [methodrole.proposed-method, exposure.one-shot, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.episode, dataunit.trajectory, embodiment.humanoid, armmodel.unitree-g1, morphology.two-finger, task.assembly, frame.robot-base-frame]
    sensors:
      - [cameraview.head-camera, stage.data-collection]
      - [modality.proprioception, stage.data-collection]
  - label: "AALS-1T · Claude Opus 5.5 revises wrist tracking and grip parameters during micro-practice and nine full trials"
    source: "Fig. 2, Table I, §§III-C–E and IV, PDF pp. 2–4"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, role.critic, agent.code-generation, action.policy-code, sim.isaac-sim, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, task.grasping, armmodel.unitree-g1, frame.robot-base-frame, scenario.tabletop, modality.language]
    sensors:
      - [origin.privileged, use.reference-measurement, stage.training-only]
      - [modality.proprioception, origin.simulated, stage.training-only]
  - label: "AALS-1T · GPT-6.2 Astra uses rim strokes and a two-hand pull to reach 90° from seven starts"
    source: "§§II–IV-B, Tables I–III, Fig. 3, PDF pp. 2–5"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, role.executor, agent.tool-use, agent.replanning, evalenv.simulation, sim.isaac-sim, embodiment.humanoid, armmodel.unitree-g1, armcount.bimanual, morphology.two-finger, action.discrete-skill, action.gripper-command, frame.robot-base-frame, task.grasping, task.assembly, object.rigid-object, object.intermittent-contact, scenario.tabletop, modality.language, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error, repro.per-trial-results]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [modality.imu, origin.simulated, use.policy-input]
  - label: "Fixed AMP · initial 0° to 90° trial with prewritten skills"
    source: "§IV-A, Table II, PDF pp. 4–5"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, sim.isaac-sim, armmodel.unitree-g1, embodiment.humanoid, armcount.bimanual, morphology.two-finger, agent.tool-use, exposure.zero-shot, task.grasping, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error]
  - label: "Adaptive AMP · skill updates without a demonstration, tenth reference trial and six other starts"
    source: "§IV, Tables II–III, PDF pp. 4–5"
    tags: [methodrole.baseline, family.llm, evalenv.simulation, sim.isaac-sim, armmodel.unitree-g1, embodiment.humanoid, morphology.two-finger, agent.tool-use, agent.code-generation, collectionmethod.policy-rollouts, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error]
  - label: "Team RAMEN · 1,401 rotation clips for fine-tuning, seven starts toward 90° with a fixed skill ID"
    source: "§§IV-A–B, Tables II–III, PDF pp. 4–5"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, armmodel.unitree-g1, embodiment.humanoid, morphology.two-finger, family.action-model, family.vision-encoder, backbone.transformer, mechanism.flow-matching, trainstage.fine-tuning, datasource.robot-demonstrations, resourcerole.fine-tuning-source, dataunit.trajectory, action.gripper-command, execution.action-chunking, cameraview.multi-view, scenario.tabletop, metric.pose-error]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "AALS-1T · reverse rotation from 30° and 45° toward the unpracticed 0° target"
    source: "§IV-C, Table IV, PDF pp. 5–6"
    tags: [methodrole.proposed-method, family.llm, agent.tool-use, evalenv.simulation, sim.isaac-sim, armmodel.unitree-g1, embodiment.humanoid, morphology.two-finger, scenario.tabletop, exposure.held-out, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error, goal.generalization]
  - label: "Adaptive AMP · same two reverse turns without additional practice"
    source: "§IV-C, Table IV, PDF pp. 5–6"
    tags: [methodrole.baseline, family.llm, agent.tool-use, evalenv.simulation, sim.isaac-sim, armmodel.unitree-g1, embodiment.humanoid, morphology.two-finger, scenario.tabletop, exposure.held-out, execution.closed-loop, protocol.closed-loop-rollout, metric.pose-error, goal.generalization]
figures:
  - image: /paper/p/2612.35284/images/aals-1-teleoperation.webp
    alt:
      en: "Nine head-camera frames from one operator’s repeated pinches and drags on the rim of an upside-down tabletop."
      ko: "뒤집은 상판의 테두리를 여러 번 집어 끄는 원격 조작 시연 한 번을 head camera로 본 아홉 장면."
    caption:
      en: "Follow the gripper across each row. It lets go and reaches again between drags. A single demonstration contains several chances to observe how the fingers meet the rim."
      ko: "각 줄에서 그리퍼를 따라가면 한 번 끌고 나서 손을 놓았다가 다시 뻗는다. 시연 한 번 안에서도 손가락이 테두리에 닿는 자세를 여러 차례 볼 수 있다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.35284v1#page=1
  - image: /paper/p/2612.35284/images/aals-2-micro-practice.webp
    alt:
      en: "The AALS-1T workflow with four one-stroke wrist poses, the skill files and three stages of whole-task practice."
      ko: "AALS-1T의 학습 과정과 손목 자세 네 가지의 단일 stroke 결과, skill 파일, 세 단계의 전체 과제 연습."
    caption:
      en: "In the middle row the third gripper slips after 4.5° and the fourth turns the top 37.3°. The lower row adds support and variations in starting angle to the goals for a full run."
      ko: "가운데 줄 세 번째 자세에서는 4.5°만 돌고 미끄러진다. 네 번째 자세로는 37.3°를 돌린다. 아래 줄에서는 전체 과제의 평가 조건에 작업대 위 지지와 시작각 변화를 차례로 더한다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.35284v1#page=2
  - image: /paper/p/2612.35284/images/aals-3-starting-angles.webp
    alt:
      en: "Two rows of head-camera views track the installed leg as the simulated G1 rotates the tabletop from −15° and −45°."
      ko: "시뮬레이션 속 G1이 −15°와 −45°에서 상판을 돌리는 동안 head camera에 찍힌 다리의 위치 변화."
    caption:
      en: "Read each row from left to right. The top row ends at 89.2° from −15° and the lower row at 89.7° from −45°. Both aim for the same absolute heading."
      ko: "왼쪽부터 읽으면 위는 −15°에서 89.2°로, 아래는 −45°에서 89.7°로 끝난다. 두 시행이 목표로 한 절대 방향은 같다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.35284v1#page=5
---

## At a Glance

- **Problem.** A gripper can close beside a thin rim or slide along it. A final rotation error gives a robot little guidance on which part of the grasp to change.
- **Contribution.** AALS-1T uses a failed attempt to decide what to look for in one teleoperated turn of an IKEA tabletop.
- **Novelty.** A coding agent tests one movement at a time in simulation. It rewrites the motion code and gives a second agent tools for choosing where to grip and how far to turn.
- **Evidence.** On a simulated Unitree G1 turning from 0° to 90°, AALS-1T finished 2.1° off target in 14 model calls. An agent revising its skills from experience alone finished 32.5° off in 30 calls.
- **Limitation.** The learner also used the simulator’s exact state and nine whole-task practice runs. The study covers one assembly subtask and gives no hardware results.

{% assign teleop = page.figures[0] %}
{% include paper-figure.html figure=teleop lang="en" %}

## Mechanism

### Why did the first turn stop at 21°?

An IKEA UTTER tabletop lies face down with one leg installed. To fit the second leg, the robot must turn the top to a heading of 90° while keeping it flat and finish with the whole top on the bench. The distinction between a heading and a turn matters. Starting at −15° requires 105° of rotation. Repeating a perfect 90° demonstration would still leave 15° to go. [§II, p. 2](https://arxiv.org/pdf/2612.35284v1#page=2)

In Isaac Sim, a Unitree G1 humanoid stands 20 cm from the bench. The tabletop starts 15 cm from the edge. A whole-body walking controller supports the robot, which has a Dex1 two-finger gripper on each arm. In the first attempt from 0°, GPT-6.2 Astra chose among tools it had written in advance. The authors call a model that stays in the loop to choose actions this way an **agentic manipulation policy (AMP)**. It held the rim and installed leg rigidly with both hands. After all 30 model calls the top had turned just 21°. [Setup, p. 4](https://arxiv.org/pdf/2612.35284v1#page=4) [§IV-A, p. 5](https://arxiv.org/pdf/2612.35284v1#page=5)

Now a different model takes over. Claude Opus 5.5 running in Claude Code reads the tool calls, the policy’s notes and the measured motion. Figure 2 singles out a missed rim. How does the operator get a grip on a wall just 2.5 mm thick? The learner can look for that moment in a rotation segment from one teleoperation episode of the IROS 2026 Humanoid IKEA Assembly Challenge. [Fig. 1](https://arxiv.org/pdf/2612.35284v1#page=1) [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2)

### Two ways a closed gripper can fail

The learner marks each interval with a closed gripper as a possible contact. It can line up the camera images and gripper aperture with joint states, the end-effector pose relative to the robot base, base motion and timing. Looking within and between intervals reveals a sequence of pinches, arcs and releases. The wrist orientation during a pinch supplies an initial value to test. [Dataset as Policy uses fingertip forces to locate contact in a recording](/paper/p/2612.14378/). Here the fingers can close on air, so the decisive measurement is how far the top moves. [§III-A–C, p. 3](https://arxiv.org/pdf/2612.35284v1#page=3)

The learner can set the scene directly or replay a previous run up to the point of interest. For example, it can put the top at 70° beside the edge and practice the last part of the turn. The authors call a short test of one skill **micro-practice**. [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

In the four single strokes in Figure 2, pointing straight down or holding the fingers horizontal missed the rim entirely. Both produced 0°. With no wrist yaw the fingers caught the rim but slipped after 4.5°. The demonstrated pose produced 37.3° in one stroke. For the left hand, the fingers point down 45° and toward the front right, with yaw set to −45°. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

Even a good pose can arrive too late. Each practice log pairs the simulator’s true state with the policy’s estimate and records commanded and achieved motion, wrist tracking error, aperture, base yaw and video. The traces showed the fingers closing before the wrist reached its commanded orientation. The learner replaced the fixed schedule with a check that waits for the wrist at each phase transition, subject to a timeout. The paper gives no numerical timeout or rule for what follows expiry. [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

{% assign practice = page.figures[1] %}
{% include paper-figure.html figure=practice lang="en" %}

### From one stroke to a whole turn

A human sets one goal per stage. The learner chooses practice states and revises its tools until a full run meets the current and earlier requirements. The first three runs target an efficient turn to 90°. Figure 2 shows a reduction from 11–15 strokes to eight. Runs 4–7 add safety. One motion leaves the top 26 cm over the edge. Another lifts it 10 cm and tilts it. The revised motion must keep it flat and finish fully supported. Runs 8–9 add random starts between −45° and +45°. These nine runs count whole-task practice. The authors give no total budget for the shorter trials. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [§III-E](https://arxiv.org/pdf/2612.35284v1#page=3) [Practice schedule, §IV](https://arxiv.org/pdf/2612.35284v1#page=4)

What changes is a set of files. The controller runs Python primitives with JSON parameters, including a 2 cm pinch depth and a 14 cm upward retreat. GPT-6.2 Astra gets the tool definitions, a written skill card in its prompt and the tool outputs. The learner keeps the practice log. The authors describe code and parameter revisions without a neural training loss or weight update. [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

### The first suggestion from −15°

At deployment, sensing comes from a head RGB-D camera, wrist cameras, joint states and an IMU. The measurement tool returns the center, heading, corners, rim edges and installed leg, plus rotation since the first reading and any overhang. The generator uses these measurements to propose strokes and pulls. Table I records one counterclockwise candidate at the first measurement from −15°. [§II](https://arxiv.org/pdf/2612.35284v1#page=2) [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

| Argument | Suggested value | Role in the stroke |
| --- | --- | --- |
| Hand and contact | Left, pinch | Select the gripper and how it meets the rim |
| Grasp point | (0.356, 0.144) m | Reach here in the robot’s root frame |
| Pivot | (0.535, −0.023) m | Center the arc here in the same frame |
| Rotation | +20° | Request one stroke within the tool’s −45° to +45° range |

The paper leaves open whether the policy chose this candidate for its first call. When called, the stroke primitive opens, reaches, descends, closes, drags along the arc, releases, lifts, parks the hand and turns the base back. A separate two-hand pull can slide the top straight back. The policy measures the result before choosing again, so a short drag can change the next request. The −15° run ended at 89.2° after 16 calls with the whole top supported. [§III-F](https://arxiv.org/pdf/2612.35284v1#page=4) [Fig. 3 and Table III](https://arxiv.org/pdf/2612.35284v1#page=5)

## Evidence

### What changed after nine trials?

The fixed agent’s first rollout also starts AALS-1T and counts as trial one for adaptive AMP. Both adaptive systems use Claude Opus 5.5 to revise skills and GPT-6.2 Astra to execute them, with a 30-call limit per rollout. Adaptive AMP receives the same safety and robustness instructions. It revises its skills from prior attempts without the operator’s example. Table II reports its tenth trial. [§IV](https://arxiv.org/pdf/2612.35284v1#page=4) [§IV-B](https://arxiv.org/pdf/2612.35284v1#page=5)

For the simulated 0° to 90° turn, error is the absolute difference from 90°. Support is the percentage of tabletop area overlapping the bench at the end. Calls count Azure requests in that rollout. [Table II](https://arxiv.org/pdf/2612.35284v1#page=4) [Final headings, §IV-A](https://arxiv.org/pdf/2612.35284v1#page=5)

| G1 policy | Final heading | Error | Support | Calls |
| --- | ---: | ---: | ---: | ---: |
| Fixed AMP | 21.0° | 69.0° | 100% | 30 |
| Team RAMEN | 37.6° | 52.4° | 99.98% | N/A |
| Adaptive AMP | 57.5° | 32.5° | 96.26% | 30 |
| AALS-1T | 87.9° | 2.1° | 100% | 14 |

AALS-1T used nine strokes and one pull. Its 14 calls therefore count a different unit from physical movements, and exclude skill development. The 30.4° gap from adaptive AMP spans changes in both the demonstration available to the learner and the way it practiced. The experiment leaves their individual contributions open.

Team RAMEN’s policy encodes RGB from the head and both wrists with LingBot-Vision. A flow-matching transformer uses visual features and robot state to predict arm and gripper command sequences. The authors used a 20,000-step checkpoint fine-tuned on 1,401 rotation clips from a 300,000-step multi-skill checkpoint. A learned skill ID specifies the task. This difference in inputs matters when the target changes. [§IV, p. 4](https://arxiv.org/pdf/2612.35284v1#page=4)

### How much of the turn transfers?

At six additional starts of ±15°, ±30° and ±45°, the target stays at 90°. Both agents finished with full support in every row. Adaptive AMP used all 30 calls with errors of 44.9°–123.8°. AALS-1T used 6–24 calls with errors of 0.3°–1.6°. The largest turn, 135° from −45°, took 24 calls and ended at 89.7°. RAMEN came within 6.5° from +30° but missed by 43.9°–165.6° at the other five starts. [Table III](https://arxiv.org/pdf/2612.35284v1#page=5)

{% assign starts = page.figures[2] %}
{% include paper-figure.html figure=starts lang="en" %}

The reverse test changes the target to 0° without further practice. From +45°, AALS-1T needed six calls for a 1.4° error toward 90° and 19 calls for a 5.4° error toward 0°. The requested distance was 45° both ways. Adaptive AMP used 30 calls each way and missed by 44.9° and 45.5°, respectively. From +30° toward 0°, AALS-1T missed by 5.2° in 16 calls and adaptive AMP by 36.1° in 30. Both finished fully supported. RAMEN has no target-angle input, so the authors excluded it from this test. [Table III and §IV-C](https://arxiv.org/pdf/2612.35284v1#page=5) [Table IV](https://arxiv.org/pdf/2612.35284v1#page=6)

The paper leaves the angular tolerance unspecified and gives one result per condition without a distribution over repeated runs. The tables support a comparison of final errors. Full overlap at the end alone cannot establish that the top stayed flat throughout. [§II](https://arxiv.org/pdf/2612.35284v1#page=2) [Metrics, §IV](https://arxiv.org/pdf/2612.35284v1#page=4)

## Further Analysis

For a slipping grasp, I would reuse the one-stroke test and record wrist arrival alongside finger closure. That separates a bad target pose from a plausible pose reached too late. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

**Proposed check.** Start both learners from the same failed attempt and give them identical simulator access, resets, practice budgets and stage goals, withholding the demonstration from one. Compare the number of strokes needed to find a stable pinch and the resulting angle errors over repeated forward and reverse turns.

### Related Papers

- [How SEEK revised a coin grasp after observing a successful lift](/paper/p/2611.33915/)
- [How DemoEvo replaced exact simulator poses with camera measurements after one demonstration](/paper/p/2612.19550/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 얇은 테두리 옆에서 그리퍼가 허공을 집을 수도 있고, 일단 잡았다가 미끄러질 수도 있다. 최종 회전 오차만 보면 어느 동작을 고쳐야 할지 알기 어렵다.
- **기여.** AALS-1T는 IKEA 상판을 돌리다가 실패한 기록에서 단서를 찾아 원격 조작 시연 한 번의 어느 부분을 살펴볼지 정한다.
- **Novelty.** Coding agent가 동작을 하나씩 시뮬레이션에서 시험해 코드를 수정한다. 다른 agent는 이 코드를 도구로 호출하며 잡을 위치와 회전량을 고른다.
- **검증.** Isaac Sim에서 Unitree G1이 상판을 0°에서 90°로 돌릴 때 AALS-1T는 모델 호출 14회에 오차 2.1°를 기록했다. 이전 시행만 보고 skill을 고친 agent는 30회에 32.5°가 남았다.
- **한계.** 학습에는 시뮬레이터의 정확한 상태와 전체 과제 연습 9회도 쓰였다. 조립 과정 중 한 과제만 시험했고 실물 결과는 없다.

{% assign teleop = page.figures[0] %}
{% include paper-figure.html figure=teleop lang="ko" %}

## 작동 원리

### 첫 시도에서 69°가 남은 이유

작업대 위에 다리 하나를 끼운 IKEA UTTER 상판이 뒤집혀 있다. 두 번째 다리를 끼우려면 상판을 평평하게 유지하면서 방향을 90°로 맞춰야 한다. 끝났을 때 상판 전체가 작업대 위에 있어야 한다. 90°는 기준 방향에서 잰 각도이므로 −15°에서 출발하면 105°를 돌려야 한다. 시연을 완벽하게 따라 90°를 돌려도 15°가 남는다. [§II, 2쪽](https://arxiv.org/pdf/2612.35284v1#page=2)

Isaac Sim에서 휴머노이드 Unitree G1은 작업대와 20 cm 떨어져 있고, 상판은 작업대 가장자리에서 15 cm 안쪽에 놓여 있다. G1은 전신 보행 제어기를 쓰고 양팔 끝에는 손가락 두 개짜리 Dex1 그리퍼를 달았다. GPT-6.2 Astra는 장면을 보며 자신이 미리 작성한 도구를 골라 호출한다. 저자들은 모델이 실행 중 동작을 고르는 방식을 **agentic manipulation policy(AMP)**라고 부른다. 0°에서 출발한 첫 시도에서는 두 손으로 테두리와 이미 끼운 다리를 단단히 잡았다. 모델 호출 30회를 다 쓰고도 상판은 21°만 움직였다. [실험 설정, 4쪽](https://arxiv.org/pdf/2612.35284v1#page=4) [§IV-A, 5쪽](https://arxiv.org/pdf/2612.35284v1#page=5)

여기서부터는 Claude Code에서 구동한 Claude Opus 5.5가 skill 학습을 맡는다. 앞선 시도의 도구 호출 내역, 모델이 남긴 메모와 실제 움직임 기록을 함께 읽는다. Fig. 2에서 짚은 실패 중 하나는 손가락이 테두리를 빗나간 장면이다. 두께가 2.5 mm에 불과한 벽을 사람은 어떤 각도로 집었을까? 학습 agent는 IROS 2026 Humanoid IKEA Assembly Challenge의 원격 조작 데이터 중 한 episode에서 상판을 돌린 구간을 살펴본다. [Fig. 1](https://arxiv.org/pdf/2612.35284v1#page=1) [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2)

### 그리퍼가 닫혀도 상판이 돌지 않는 두 가지 경우

그리퍼가 닫힌 구간을 접촉 후보로 표시한다. 영상과 그리퍼 간격, 관절 상태, 몸체 기준 end-effector 자세, 몸체 자체의 움직임을 시간순으로 맞춰 본다. 후보 구간 안에서 손목이 그린 경로와 손을 연 동안의 이동을 나눠 보면 테두리를 집고 원호를 따라 끈 뒤 놓고 다시 손을 뻗는 순서가 드러난다. 집을 때의 손목 자세를 다음 시험의 초기값으로 삼는다. [Dataset as Policy는 시연에서 손끝 힘으로 접촉 구간을 찾는다](/paper/p/2612.14378/). 여기서는 허공에서도 그리퍼가 닫힐 수 있으므로 한 번 끌었을 때 상판이 얼마나 도는지 확인해야 한다. [§III-A–C, 3쪽](https://arxiv.org/pdf/2612.35284v1#page=3)

장면을 직접 설정하거나 이전 시행을 중간까지 재생해 원하는 지점부터 연습할 수 있다. 가령 작업대 끝에 상판을 70°로 놓고 마지막 동작만 해 본다. 이런 짧은 개별 시험을 **micro-practice**라고 부른다. [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

Fig. 2에서는 손목 자세 네 가지로 한 번씩 집어 끌었다. 이 동작 한 번이 한 stroke다. 손가락이 수직으로 아래를 향하거나 수평이면 허공을 집어 0°에 그쳤다. 손목을 옆으로 틀지 않으면 테두리에 걸리기는 하지만 4.5°만 돌고 미끄러졌다. 시연에서 찾은 자세로는 한 번에 37.3°를 돌렸다. 왼손이라면 수평에서 아래로 45° 기울이고 로봇의 오른쪽 앞을 향하게 한다. 코드에 전달하는 yaw 값은 −45°다. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

목표 자세를 잘 정해도 손목이 늦게 도착할 수 있다. 시뮬레이터는 명령과 실제 동작, 손목 추종 오차, 그리퍼 간격, 몸체 yaw, 영상, policy 추정값과 실제 상태를 함께 기록한다. 기록을 보니 손목이 지시한 방향에 이르기 전에 손가락이 먼저 닫혔다. 학습 agent는 일정에 맞춰 단계를 넘기던 코드를 고쳐 단계마다 손목이 목표에 도달할 때까지 제한 시간을 두고 기다리게 했다. 제한 시간의 길이와 초과 후 동작은 논문에 나오지 않는다. [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

{% assign practice = page.figures[1] %}
{% include paper-figure.html figure=practice lang="ko" %}

### 한 번 집어 끄는 동작을 전체 회전으로 연결하기

사람은 단계마다 짧은 지시로 목표를 정한다. 학습 agent는 시작 상태를 고르고 도구를 고쳐 본 뒤, 전체 과제를 실행해 이번 목표와 이전 조건을 모두 만족해야 다음 단계로 넘어간다. 1~3회차 목표는 적은 동작으로 90°에 도달하는 것이다. Fig. 2의 연습 예에서는 11~15회 필요하던 stroke가 8회로 줄었다. 4~7회차에는 안전 조건을 더했다. 상판이 작업대 밖으로 26 cm 튀어나온 경우와 10 cm나 들려 기울어진 경우가 있었다. 회전 중 상판이 들리거나 기울면 안 되고 끝나면 전부 작업대 위에 있어야 한다. 8~9회차에는 목표를 90°로 유지하고 −45°에서 +45° 사이에서 시작각을 무작위로 고른다. 이 9회는 전체 과제만 센 횟수다. 개별 시험의 총횟수는 공개하지 않았다. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [§III-E](https://arxiv.org/pdf/2612.35284v1#page=3) [§IV 연습 순서](https://arxiv.org/pdf/2612.35284v1#page=4)

학습 결과는 여러 파일로 남는다. 제어기는 테두리를 집는 깊이 2 cm, 손을 뺄 때 위로 이동할 거리 14 cm 같은 값을 JSON에서 읽어 Python으로 작성한 기본 동작을 실행한다. GPT-6.2 Astra는 도구 정의, prompt의 skill 설명서와 호출 결과를 읽는다. 연습 기록은 실행 모델에 넘기지 않는다. 코드와 파라미터를 수정하며 신경망 loss나 가중치 갱신은 없다. [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

### −15°에서 출발할 때 처음 제안한 동작

실행 시에는 머리의 RGB-D 카메라, 손목 카메라, 관절 상태와 IMU를 쓴다. 측정 도구는 상판 중심과 방향, 꼭짓점, 테두리, 끼운 다리, 첫 측정 이후 회전량과 작업대 밖으로 나온 거리를 반환한다. 이 값으로 돌리거나 당길 동작을 제안한다. Table I에는 −15°에서 처음 측정했을 때 나온 반시계방향 후보가 실려 있다. [§II](https://arxiv.org/pdf/2612.35284v1#page=2) [Table I](https://arxiv.org/pdf/2612.35284v1#page=3)

| 인자 | 제안값 | 동작에서의 역할 |
| --- | --- | --- |
| 손과 접촉 방식 | 왼손, pinch | 어떤 그리퍼로 테두리를 어떻게 잡을지 정한다 |
| 잡을 점 | (0.356, 0.144) m | 로봇의 root frame에서 이 점을 향해 손을 뻗는다 |
| 회전 중심 | (0.535, −0.023) m | 같은 좌표계에서 이 점을 중심으로 원호를 그린다 |
| 회전량 | +20° | 한 stroke에 허용한 −45°~+45° 안에서 정한 값이다 |

첫 호출에 실제로 어떤 후보를 골랐는지는 공개하지 않았다. 회전 도구를 호출하면 그리퍼를 열고 목표점 위로 뻗어 내려간 다음 테두리를 집고 원호를 따라 끈다. 이어 손가락을 풀고 손을 들어 대기 위치로 뺀 뒤 몸체를 원래 방향으로 돌린다. 양손으로 상판을 잡아 몸 쪽으로 곧게 당기는 도구도 있다. Policy는 매번 실행 결과를 다시 측정한 뒤 다음 동작을 고른다. 실제로 덜 돌아갔다면 그만큼 다음 요청을 바꿀 수 있다. −15°에서 출발한 시행은 16회 호출 뒤 89.2°에서 끝났고 상판 전체가 작업대 위에 남았다. [§III-F](https://arxiv.org/pdf/2612.35284v1#page=4) [Fig. 3과 Table III](https://arxiv.org/pdf/2612.35284v1#page=5)

## 검증 결과

### 아홉 번의 시행에서 배운 agent와 비교하면

고정된 도구를 쓴 AMP의 첫 시행은 AALS-1T가 분석한 실패 사례이자 adaptive AMP의 1회차다. 두 방법 모두 Claude Opus 5.5가 skill을 고치고 GPT-6.2 Astra가 실행한다. 한 시행에서 모델을 최대 30회 부를 수 있다. Adaptive AMP도 안전과 시작각 변화에 관해 같은 지시를 받았다. 시연은 받지 않고 앞선 시행 결과를 토대로 동작을 고쳤다. Table II는 이 방법의 10회차 결과를 싣고 있다. [§IV](https://arxiv.org/pdf/2612.35284v1#page=4) [§IV-B](https://arxiv.org/pdf/2612.35284v1#page=5)

표는 0°에서 90°를 향해 돌린 시뮬레이션 결과다. 오차는 최종 각도와 90° 차이의 절댓값, 지지 비율은 종료 시 작업대와 겹치는 상판의 면적 비율이다. 호출은 해당 시행의 Azure 요청만 센다. [Table II](https://arxiv.org/pdf/2612.35284v1#page=4) [§IV-A 최종 각도](https://arxiv.org/pdf/2612.35284v1#page=5)

| G1 policy | 최종 각도 | 오차 | 지지 비율 | 호출 수 |
| --- | ---: | ---: | ---: | ---: |
| Fixed AMP | 21.0° | 69.0° | 100% | 30 |
| Team RAMEN | 37.6° | 52.4° | 99.98% | 해당 없음 |
| Adaptive AMP | 57.5° | 32.5° | 96.26% | 30 |
| AALS-1T | 87.9° | 2.1° | 100% | 14 |

AALS-1T가 실제로 수행한 동작은 한 손으로 집어 돌리기 9회와 양손으로 당기기 1회다. 따라서 모델 호출 14회는 물리적 동작과 세는 단위가 다르고, skill을 만드는 데 든 비용도 빠져 있다. Adaptive AMP보다 오차가 30.4° 작았다는 결과에는 시연과 연습 방식의 차이가 함께 들어 있다. 둘의 기여를 따로 계산할 수는 없다.

Team RAMEN의 policy는 머리와 양쪽 손목의 RGB 영상을 LingBot-Vision으로 처리한다. Flow-matching transformer는 이 시각 특징과 로봇 상태를 받아 팔과 그리퍼 명령 시퀀스를 예측한다. 저자들은 여러 skill을 학습한 30만 step checkpoint를 상판 회전 시연 1,401개로 fine-tuning한 2만 step checkpoint를 썼다. 어떤 과제를 할지는 학습된 skill ID로 지정한다. 이 입력 방식의 차이는 목표 방향을 바꿀 때 중요해진다. [§IV, 4쪽](https://arxiv.org/pdf/2612.35284v1#page=4)

### 반대로 돌리면 얼마나 달라질까?

시작각을 ±15°, ±30°, ±45° 여섯 가지로 바꾸고 목표 방향은 90°로 고정했다. 두 agent의 최종 지지 비율은 여섯 조건 모두 100%였다. Adaptive AMP는 매번 30회를 다 쓰고 44.9°~123.8°의 오차를 남겼다. AALS-1T는 6~24회 호출했고 오차는 0.3°~1.6°였다. 가장 긴 135° 회전이 필요했던 −45° 출발에서는 24회 호출한 뒤 89.7°에 도달했다. RAMEN은 +30° 출발에서 오차가 6.5°였지만 나머지 다섯 조건에서는 43.9°~165.6°였다. [Table III](https://arxiv.org/pdf/2612.35284v1#page=5)

{% assign starts = page.figures[2] %}
{% include paper-figure.html figure=starts lang="ko" %}

역방향 시험에서는 추가 연습 없이 목표를 0°로 바꿨다. +45°에서 출발한 AALS-1T는 목표가 90°일 때 6회 호출에 오차 1.4°, 목표가 0°일 때 19회 호출에 오차 5.4°를 기록했다. 필요한 회전량은 양쪽 모두 45°였다. Adaptive AMP는 양쪽 모두 30회 호출했고 오차는 각각 44.9°와 45.5°였다. +30°에서 0°로 되돌리는 경우 AALS-1T는 16회에 5.2°, adaptive AMP는 30회에 36.1°가 남았다. 두 방법 모두 마지막에 상판 전체가 작업대 위에 있었다. RAMEN은 목표 각도를 입력받을 방법이 없어 저자들이 역방향 시험에서 제외했다. [Table III와 §IV-C](https://arxiv.org/pdf/2612.35284v1#page=5) [Table IV](https://arxiv.org/pdf/2612.35284v1#page=6)

논문은 목표에서 몇 도까지 벗어나도 성공인지 명시하지 않았다. 조건마다 결과 하나를 제시하며 반복 시행의 분포는 없다. 따라서 표에서 직접 비교할 수 있는 것은 최종 오차다. 마지막에 지지 비율이 100%여도 회전 도중 상판이 한 번도 들리지 않았는지는 이 수치만으로 알 수 없다. [§II](https://arxiv.org/pdf/2612.35284v1#page=2) [§IV 평가 지표](https://arxiv.org/pdf/2612.35284v1#page=4)

## 추가 분석

파지 후 미끄러지는 원인을 찾을 때 한 stroke씩 시험하면서 손목이 목표에 도달한 시각과 손가락이 닫힌 시각을 함께 기록하는 설계를 가져올 만하다. 목표 자세를 잘못 정한 경우와 적절한 자세에 뒤늦게 도달한 경우를 구분할 수 있다. [Fig. 2](https://arxiv.org/pdf/2612.35284v1#page=2) [§III-D](https://arxiv.org/pdf/2612.35284v1#page=3)

**확인 제안.** 같은 실패 기록에서 출발해 시뮬레이터 상태 접근 범위, 초기화 조건, 연습 예산과 단계별 목표를 맞추고 한쪽에만 시연을 제공한다. 미끄러지지 않는 자세를 찾기까지 필요한 stroke 수와 이후 양방향 회전을 반복했을 때의 최종 각도 오차를 비교해 볼 수 있다.

### 관련 논문

- [SEEK가 동전을 들어 올린 관측을 보고 파지 판정 절차를 고친 과정](/paper/p/2611.33915/)
- [DemoEvo가 시연 한 번에서 출발해 시뮬레이터의 정확한 자세를 카메라 측정값으로 대체한 과정](/paper/p/2612.19550/)
