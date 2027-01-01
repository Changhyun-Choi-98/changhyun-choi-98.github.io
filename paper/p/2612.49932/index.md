---
layout: paper-brief
nav_exclude: true
section: paper
title: "InsertHarness: Active Contact Sensing and Seating Verification for Peg-in-Hole Assembly with a Frozen Robot-Use Agent"
description: "InsertHarness recovered 14 of 18 stalled insertions in simulation. How did a second touch and a sideways test change which successes the agent recognized?"
paper_id: "arxiv:2612.49932"
permalink: /paper/p/2612.49932/
comment_id: paper-2612.49932
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Yubo Wang", "Yunkai Ma", "Fengshui Jing"]
affiliations: ["Institute of Automation, Chinese Academy of Sciences"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49932v1
aliases: ["InsertHarness"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49932v1
  - label: Code
    url: https://github.com/AsakiSamaa/InsertHarness
summary: "InsertHarness shows a frozen robot agent how the load changed while it tilted a stalled plug, even when the load returned to its starting value. In simulation, a separate seating check raised confirmation recall from 3/14 to 13/14, with 14 of 18 insertions successful in each evaluation."
summary_ko: "InsertHarness는 걸린 플러그를 잠시 기울였다가 되돌렸을 때 하중이 원래대로 돌아와도 기울인 순간의 변화를 고정된 robot-use agent에 알려 준다. 시뮬레이션에서 별도의 안착 검사를 허용하자 두 평가 모두 18회 중 14회 삽입에 성공했고, 그중 에이전트가 완료를 선언한 횟수는 3회에서 13회로 늘었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.system, contribution.tool, artifact.controller, artifact.toolkit, system.rua, agent.tool-use, agent.failure-recovery, agent.self-verification, trainstage.training-free, goal.precision, goal.robustness, release.open-code]
featured_tags: [agent.failure-recovery, agent.self-verification, signal.simulated-wrist-6d-wrench, bench.finest, task.insertion]
conditions:
  - label: "FINEST · E · structured probe responses on nine shared USB-A, Type-C and two-prong starts"
    source: "Fig. 2, §§III-B–D, IV-A–C, V-A–B, Tables II–III"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, access.api-access, role.planner, evalenv.simulation, bench.finest, sim.mujoco, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, modality.language, modality.proprioception, cameraview.multi-view, task.insertion, task.assembly, taskname.peg-in-hole, taskname.type-c-insertion, object.rigid-object, object.partial-observability, object.sustained-contact, action.discrete-skill, action.cartesian-pose, action.cartesian-delta, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, statistics.paired-trials, robust.recovery-trial, evalcoverage.multi-task-evaluation, metric.success-rate, metric.recovery-rate, repro.seeds, repro.hyperparameters]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.simulated, use.controller-feedback]
      - [modality.force-torque, reference.tcp, signal.6d-wrench, origin.derived, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
  - label: "FINEST · B · current raw wrist wrench, nine development starts"
    source: "§IV-C, Tables II–III, row B"
    tags: [methodrole.ablation, family.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.simulated, use.planner-input, use.controller-feedback]
  - label: "FINEST · C · current tip wrench and load magnitudes, nine development starts"
    source: "§IV-C, Tables II–III, row C"
    tags: [methodrole.ablation, family.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, reference.tcp, signal.6d-wrench, origin.derived, use.planner-input]
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST · D · tip wrench and ordinary motion history, nine development starts"
    source: "§IV-C, Tables II–III, row D and §V-B"
    tags: [methodrole.ablation, family.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, reference.tcp, signal.6d-wrench, origin.derived, use.planner-input]
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST · F · D with phase-indexed TCP poses and wrist wrenches, nine development starts"
    source: "§IV-C, Tables II–III, row F and §V-A"
    tags: [methodrole.ablation, family.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.planner-input, use.controller-feedback]
      - [modality.force-torque, reference.tcp, signal.6d-wrench, origin.derived, use.planner-input]
  - label: "FINEST development comparison · InsertHarness with its own stopping rules on nine starts"
    source: "Fig. 1 and §V-C, separate from Table III"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST development comparison · local ForceHarness adaptation at a preloaded handoff"
    source: "Fig. 1 and §V-C, nine starts"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, protocol.closed-loop-rollout, metric.success-rate, probe.error-analysis]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST development comparison · local Contact Harness adaptation with wrist-derived moments"
    source: "Fig. 1 and §V-C, nine starts"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
      - [modality.force-torque, reference.tcp, signal.3d-torque, origin.derived, use.planner-input]
  - label: "FINEST · tuned fixed admittance on nine development starts"
    source: "Fig. 1 and §V-C"
    tags: [methodrole.baseline, control.admittance-control, evalenv.simulation, sim.mujoco, bench.finest, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST · InsertHarness E on 18 held-out stalls with randomized grasps, fixtures and camera errors"
    source: "§§IV-D–E, V-D–E, Table IV and Fig. 3"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, bench.finest, sim.mujoco, armcount.single-arm, armmodel.franka-panda, task.assembly, task.insertion, taskname.type-c-insertion, taskname.peg-in-hole, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.significance-test, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-pose, robust.sensor-noise, robust.recovery-trial, metric.success-rate, metric.recovery-rate, metric.peak-force, metric.pose-error, metric.cycle-time]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
      - [modality.force-torque, reference.tcp, signal.6d-wrench, origin.derived, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input]
  - label: "FINEST · fixed admittance with coefficients frozen after tuning on the development set, 18 matched starts"
    source: "§IV-D, Table IV and Fig. 3"
    tags: [methodrole.baseline, evalenv.simulation, bench.finest, sim.mujoco, armcount.single-arm, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, control.admittance-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, exposure.held-out, robust.recovery-trial, metric.success-rate, metric.peak-force, metric.pose-error]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
  - label: "FINEST · active seating verification on the same 18 starts, aggregate confirmation recall"
    source: "§§III-E, IV-E, V-E, Table V"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, role.verifier, evalenv.simulation, bench.finest, sim.mujoco, armmodel.franka-panda, task.insertion, taskname.type-c-insertion, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.re-evaluation, exposure.held-out, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
      - [modality.force-torque, origin.derived, use.verifier-input]
figures:
  - image: /paper/p/2612.49932/images/insert-harness-probe.png
    alt:
      en: "A frozen vision-language model calls the Panda controller. Opposite tilt probes return separate loads, and an optional tool retouches the stop and tests lateral resistance."
      ko: "고정한 vision-language model이 Panda controller에 양방향 회전을 요청하고 각 하중 변화를 받는다. 오른쪽은 재접촉과 옆 방향 저항을 살피는 도구다."
    caption:
      en: "Follow the blue command to the middle panel. The change from 0 to 1 records the effect of the tilt. The change from 0 to 2 records what remains after the return. The two columns at upper right come from the 3.5° plug trial. The purple tool was available in the follow-up."
      ko: "파란 화살표를 따라 가운데 그래프를 보자. 0에서 1까지는 기울인 효과, 0에서 2까지는 복귀한 뒤에도 남은 변화다. 오른쪽 위 두 열은 3.5° 플러그 실험에서 얻었다. 보라색 도구는 후속 평가에서 썼다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.49932v1#page=2
  - image: /paper/p/2612.49932/images/usb-a-development.png
    alt:
      en: "Four methods start from a USB-A stall at 7.20 mm. The green depth trace reaches 17.83 mm."
      ko: "7.20 mm에서 멈춘 USB-A를 네 방법으로 밀어 넣는다. 녹색 곡선은 깊이 17.83 mm에 도달한다."
    caption:
      en: "The plot follows one USB-A start with a −4° hand-frame tilt. The colored squares summarize all nine development starts in the separate system comparison. Each method could stop under its own rules."
      ko: "오른쪽 그래프는 손 좌표계에서 −4° 기울어진 USB-A 한 건이다. 왼쪽 색칠한 칸은 방법마다 종료 규칙이 달랐던 별도 시스템 비교의 개발 조건 아홉 건을 합산한 결과다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.49932v1#page=1
  - image: /paper/p/2612.49932/images/paired-depth.png
    alt:
      en: "Orange squares and green dots pair terminal depth margins for fixed admittance and InsertHarness in 18 simulated insertions."
      ko: "시뮬레이션 18개 시작 조건에서 fixed admittance와 InsertHarness의 최종 깊이가 기준에서 얼마나 떨어졌는지 주황색 사각형과 녹색 점으로 짝지었다."
    caption:
      en: "Each line joins two runs from one start. A point to the right of zero clears that connector’s depth threshold. The panels use different scales. For the plug, the shallower prong determines the horizontal position, and the gap between prongs is a separate test."
      ko: "한 선의 양 끝은 같은 상태에서 출발했다. 0 오른쪽이면 해당 커넥터의 깊이 기준을 넘었다. 패널마다 가로축 눈금이 다르다. 플러그는 얕은 쪽 핀의 깊이를 표시했고 두 핀의 깊이 차이는 따로 평가한다."
    locator: "Fig. 3 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.49932v1#page=8
---

## At a Glance

- **Problem.** A plug can stop because a pin has caught on a wall or because both pins are fully in. Either way the wrist feels resistance.
- **Contribution.** InsertHarness gives a frozen robot-use agent separate tools to choose a corrective tilt and to check whether the part has seated.
- **Novelty.** The robot tilts each way and returns. It reports the load at the turning point separately from any drift left after the return.
- **Evidence.** On nine simulated stalls, ordinary motion history yielded 3 recoveries, raw samples labeled by probe phase yielded 8, and structured responses yielded 9.
- **Limitation.** The robot starts with the part held rigidly and already inside the socket. The study leaves pickup, slip and real hardware untested.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Two pins stop moving

A Franka Panda holds a two-prong plug tilted by 3.5°. Both pins are inside the socket. The robot tilts the plug slightly in both directions, returning after each tilt. What should it do now? In one replay it pushes again. In another the agent first requests a small corrective rotation. Those runs shared the entire trajectory through the first probe. They differed in what the agent got to see when the tool returned. [Fig. 2](https://arxiv.org/pdf/2612.49932v1#page=2) · [§V-B](https://arxiv.org/pdf/2612.49932v1#page=7)

The authors use three connector tasks from [FINEST, which varies exploratory demonstrations and wrist feedback independently](/paper/p/2612.04960/). Here the simulator centers the true tip or the midpoint of the pins over the opening, preserves the tilt and holds the grasp with a rigid constraint. The controller descends in 0.05 mm steps until the resultant force reaches 3 N. A valid handoff requires stable contact, compression above 0.35 N, depth above 0.5 mm, tilt above 1° and less than 0.01 mm of depth change in the last 120 ms. The authors exclude overloads and parts already seated. Some stalls could still clear with another push. [§IV-A](https://arxiv.org/pdf/2612.49932v1#page=5)

The agent learns that entry occurred and progress stopped. It gets the current and previous 640 × 480 RGB views from the wrist and an external camera, the measured tool center point (TCP) pose and the contact readings allowed in its condition. The simulator keeps the true grasp, socket pose, target depth, contact points and success flag private. A frozen GPT-6 Astra selects the tool and arguments. A 50 Hz controller executes the motion and reports actual travel, load and why it stopped. Simulation pauses during model inference. There is no task-specific model training. [Table I](https://arxiv.org/pdf/2612.49932v1#page=3) · [§IV-A–B](https://arxiv.org/pdf/2612.49932v1#page=5)

### Where to pivot and when to sample

The jaws could grip the same plug a little higher or farther forward. That changes both where the tips move when the wrist turns and how much torque a force at the tips produces at the wrist. Before contact, two wrist RGB-D views supply estimates of the opening and the vector from the grip center to the tip. For the plug, one point represents the two pins. Rotating that vector with the hand and adding the grip position gives the estimated pivot. The insertion frame points positive z into the socket. [§III-B](https://arxiv.org/pdf/2612.49932v1#page=3) · [Eqs. 1–3](https://arxiv.org/pdf/2612.49932v1#page=4)

The wrist wrench has three forces and three moments. After subtracting a free-space reading, the controller converts torque to N·mm and subtracts the moment of the force about the sensor, using the vector from sensor to estimated tip as the lever arm. It expresses the result in insertion axes. Two quantities are especially useful here. L is the magnitude of the sideways force in N, and b is the magnitude of the bending moment in N·mm. Pressures on opposite walls can cancel in the net force. A low L by itself says little about how freely the plug can move.

The model requests a tilt probe. In the recovery experiments the controller can test two axes in one call. For each axis it commands +1 mrad, returns, commands −1 mrad and returns again, keeping the axial position command fixed. The estimated tip serves as the remote center of motion (RCM). Each direction gets its own starting measurement because the first return can leave a residual load. The controller combines six samples per measurement window and checks stability and continued contact. A drop in load after losing contact would be a misleading guide to alignment. [Eqs. 4–5](https://arxiv.org/pdf/2612.49932v1#page=4) · [§IV-B](https://arxiv.org/pdf/2612.49932v1#page=5)

Call the start 0, the turning point 1 and the return 2. If the wrist reading returns exactly to its starting value, the difference between 2 and 0 is zero whether the tilt relieved the load or made it worse. Subtracting the starting load magnitude from the magnitude at 1 preserves the sign of that change. Here is the Y-axis part of the plug trial. [Fig. 2](https://arxiv.org/pdf/2612.49932v1#page=2)

| Measured tilt | Change in L | Change in b | Depth change |
| --- | ---: | ---: | ---: |
| +0.0625° | −0.223 N | −2.689 N·mm | +7.86 µm |
| −0.0626° | +0.173 N | +2.613 N·mm | −3.07 µm |

The depth responses differed by only 10.93 µm. Both loads fell on the positive tilt and rose on the negative tilt. The agent with structured feedback requested a separate positive rotation about Y. The controller commanded 0.724° and the agent resumed feeding. The shallower pin reached 14.724 mm and the two depths differed by 0.615 mm. With ordinary motion history the agent fed first and later probed again. Its shallower pin reached 13.653 mm and the gap was 0.772 mm. It missed both the 14 mm minimum and the 0.75 mm maximum gap. The contacts after the first probe diverged as the actions changed. [§V-B](https://arxiv.org/pdf/2612.49932v1#page=7)

### Who decides how far to turn?

In the experiment the model chooses a direction in the plane of the two tilt axes. The controller sets the size. It can fit a local matrix mapping small rotations to changes in bending moment, then solve for an angular scale from the current moment. The fit requires stable responses in both directions and a well-conditioned matrix with a negative definite symmetric part. Otherwise, if the latest b exceeds 0.8 N·mm, the controller uses 0.3 times its numerical value as the angle in mrad. Without either estimate it declines the move. The paper does not identify which estimate set the 0.724° command. [§IV-B, Eq. 8](https://arxiv.org/pdf/2612.49932v1#page=5)

The controller withdraws 0.2 mm and translates the grip as it rotates to keep the estimated pivot fixed. During the next feed it adjusts axial travel around 1.4 N compression and allows up to 0.35 mm of lateral compliance. If the best depth fails to improve by 0.07 mm for more than 24 steps, the agent regains control. The agent can inspect the result, unload, try another probe or finish. A local abort can cancel pending motion and return partial readings, while a severe violation locks further movement. The implementation described in §III accepts short plans and single axes. Its defaults differ from the earlier controller that produced these recovery results. [§III-A](https://arxiv.org/pdf/2612.49932v1#page=3) · [Eq. 6](https://arxiv.org/pdf/2612.49932v1#page=4) · [Eq. 9](https://arxiv.org/pdf/2612.49932v1#page=6)

### What if the plug stops again?

In the follow-up, the agent can call `verify_bottom` while keeping the jaws closed. The controller records depth at resistance, taking the current depth if already loaded. It relieves the load by up to 0.40 mm and tries a fresh touch. Both presses must stay within 2 mm below the initial position. Without independent recontact and a valid depth reference, the second depth and the difference stay unavailable. After relief, the controller shifts up to 0.10 mm each way along the horizontal projection of the jaw opening axis, returning after each shift. The presses and shifts use a resistance threshold of at most 1 N. [§III-E](https://arxiv.org/pdf/2612.49932v1#page=5)

If the estimated rim is too high, both depths inherit that error. Subtracting them cancels it. A plug wedged halfway down can also stop at almost exactly the same depth twice. The agent therefore gets the absolute depths, achieved travel, opposing load and stop reasons. It can compare them with prior progress and, if the top remains visible and the part is upright, the measured length minus the height still protruding. The tool leaves the completion decision to the agent. [Eq. 7](https://arxiv.org/pdf/2612.49932v1#page=5)

## Operating Conditions

### How much of the probe must the agent see?

On the MuJoCo Panda, each of USB-A, Type-C and the two-prong plug contributed three starts at 3.5°, 4° and 5°. The authors replayed each handoff once per interface with the same model, instructions, camera and pose access, motion options and budgets. Each run allowed up to 52 turns, three probe batches, ten corrections and ten feeds. All five interfaces produced probes on all nine starts. The middle columns count actions across runs, so one recovery can include several rotations. [Table II and §IV-C](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table III](https://arxiv.org/pdf/2612.49932v1#page=7)

| Feedback available to the agent | Probe batches | Completed RCM corrections | Recoveries |
| --- | ---: | ---: | ---: |
| B · current wrist wrench | 9 | 0 | 0/9 |
| C · current tip wrench and load magnitudes | 17 | 0 | 0/9 |
| D · C plus ordinary motion history | 19 | 9 | 3/9 |
| F · D plus raw TCP pose and wrist wrench at all three phases per direction | 18 | 42 | 8/9 |
| E · D plus signed changes at the tip, drift, quality flags and any accepted fit | 18 | 41 | 9/9 |

F and E both extend D. F already tells the model which values belong to the same excursion. With those samples the agent recovered five more starts than with ordinary history. Only the 5° USB-A start separated the raw samples from the structured responses. With one run per start, the extra case gives little evidence that calculating differences is essential. Only two of 18 probe batches in E yielded a valid local fit, and 40 of its 41 corrections used the fallback. The clearer result is that knowing what happened before the return changed the next move. [§V-A](https://arxiv.org/pdf/2612.49932v1#page=7)

A separate comparison on those starts allowed different stopping rules. InsertHarness recovered 8/9, tuned fixed admittance and a local Contact Harness adaptation each recovered 2/9, and a ForceHarness adaptation recovered 0/9. The latter filtered out contact at an already loaded start. Changing the filter restored detection on all nine first probes in an offline check that ended there. The authors replaced fingertip arrays with wrist-derived moments in their Contact Harness adaptation and omitted release and the final push. [The original Contact Harness uses fingertip torques alongside wrist feedback on its Rokae robot](/paper/p/2611.29377/). These adaptations measure compatibility with this handoff. [§V-C](https://arxiv.org/pdf/2612.49932v1#page=7)

{% assign development = page.figures[1] %}
{% include paper-figure.html figure=development lang="en" %}

### Eighteen new starts

For each connector the authors tested both signs of each tilt with one independent seed per combination. Grasp offsets varied by up to 2 mm in each of two directions and fixture positions by up to 15 mm per horizontal axis. The cameras had calibration perturbations, depth noise and missing samples. Both systems received the same initial state, sensor history, wrist limits and 30 seconds of simulated motion. The fixed admittance controller converted wrench error into motion with inertia and damping tuned on development cases, targeted 1.5 N compression and stopped at 6 N axial force. [§IV-D](https://arxiv.org/pdf/2612.49932v1#page=6)

The simulator required eight consecutive qualifying control samples at the end. USB-A and Type-C had to exceed 17.28 and 8.928 mm depth respectively with planar error below 2.5 mm at the root. The plug also needed tip planar error at most 1 mm and tilt at most 5° alongside the two pin-depth checks. [§IV-E](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.49932v1#page=7)

| FINEST in MuJoCo · wrist feedback | USB-A | Type-C | Plug | Ever qualified | Qualified at end |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fixed admittance | 0/6 | 1/6 | 0/6 | 3/18 | 1/18 |
| InsertHarness | 3/6 | 5/6 | 6/6 | 14/18 | 14/18 |

Thirteen pairs favored InsertHarness, one succeeded with both systems and four failed with both. The 72.2 percentage point gap compares complete systems with different motions, load targets and stopping rules. Across all 18 runs per system the median peak wrist torque fell from 1.14 to 0.42 N·m, while the median peak force component rose from 2.90 to 3.13 N. [§V-D](https://arxiv.org/pdf/2612.49932v1#page=7)

{% assign pairs = page.figures[2] %}
{% include paper-figure.html figure=pairs lang="en" %}

In the +4° USB-A trial, depth briefly fell from 7.319 to 7.265 mm after the first correction, then reached 8.901 mm on the next feed. Six corrections interleaved with feeds took it to 17.780 mm. Both 5° USB-A attempts exhausted the motion budget. In the other two failures, insufficient unloading prevented a completed rotation. InsertHarness used a median 18.39 seconds of simulated motion and 55.55 seconds of wall time including inference. [§V-D, pp. 7–8](https://arxiv.org/pdf/2612.49932v1#page=7)

### What does 92.9% measure?

Originally the agent confirmed only three successful insertions, all USB-A. It missed all five successful Type-C trials and all six successful plug trials. A timeout without an affirmative report counts as a missed confirmation on a successful trial. The authors revisited the same starts with active verification. Both evaluations ended with 14 physical successes, but the aggregate counts cannot tell us whether the same 14 starts succeeded twice. [Eq. 10](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table V and §V-E](https://arxiv.org/pdf/2612.49932v1#page=8)

| Evaluation | Terminal success | Confirmation recall among successes |
| --- | ---: | ---: |
| Original | 14/18 | 3/14 (21.4%) |
| Active verification enabled | 14/18 | 13/14 (92.9%) |

The denominator for recall contains only successful insertions. The paper does not report what the agent declared on the four follow-up failures. We cannot calculate how often it falsely claimed success or how much to trust a positive declaration. The check can move the plug farther into the socket, so some confirmations may follow a newly completed insertion. [§V-E](https://arxiv.org/pdf/2612.49932v1#page=8)

## Further Analysis

I would log the turning point, the return and the next feed together to see which tilt relieved the load, how far the contact drifted and whether the plug could advance again.

**Limitation (authors).** A deterministic rule might also recover these cases from the same measurements. Slip would invalidate the depth estimate and the assumed pivot. [§VI](https://arxiv.org/pdf/2612.49932v1#page=8)

**Proposed check.** Following the authors’ suggestion, score the part immediately before and after verification and log every declaration, including failures, to separate recognition from insertion during the check.

### Related Papers

- [How CoFD tests whether a trained policy uses the probe trace or just the flag that a probe occurred](/paper/p/2612.21396/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 플러그 핀이 소켓 벽에 걸려도, 두 핀이 끝까지 들어가도 손목에는 저항이 느껴진다.
- **기여.** InsertHarness는 가중치를 고정한 robot-use agent가 기울기를 고칠 방향을 찾고 안착 여부를 확인할 수 있도록 두 도구를 제공한다.
- **Novelty.** 플러그를 양쪽으로 조금씩 기울였다가 되돌린다. 가장 기울어진 시점의 하중 변화와 복귀 후 남은 변화를 따로 알려 준다.
- **검증.** 시뮬레이션에서 삽입이 멈춘 아홉 건 중 일반 동작 이력을 주면 3건, 탐침 단계별 원자료를 주면 8건, 변화를 계산해 주면 9건을 복구했다.
- **한계.** 로봇이 이미 부품을 쥐고 소켓에 일부 넣은 상태에서 시작한다. 처음 집는 과정과 파지 중 미끄러짐, 실물에서의 성능은 검증하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 플러그 핀 두 개가 들어가다 멈췄다

Franka Panda가 두 핀 플러그를 3.5° 기울여 쥐고 있다. 핀 두 개는 이미 소켓 안에 들어갔다. 로봇은 플러그를 양쪽으로 조금씩 기울여 보고 원래 자세로 돌아왔다. 이제 어떻게 해야 할까? 같은 장면을 다시 실행한 두 실험에서 한쪽은 곧바로 다시 밀었고 다른 쪽은 1°도 안 되는 각도로 플러그를 먼저 돌렸다. 첫 탐침을 마치고 복귀하기까지 두 로봇의 궤적은 같았다. 이때 도구가 에이전트에게 보여 준 정보가 달랐다. [Fig. 2](https://arxiv.org/pdf/2612.49932v1#page=2) · [§V-B](https://arxiv.org/pdf/2612.49932v1#page=7)

저자들은 [탐색 동작이 담긴 시연과 손목 피드백의 효과를 따로 비교한 FINEST](/paper/p/2612.04960/)에서 커넥터 과제 세 개를 가져왔다. 시뮬레이터가 부품 끝이나 두 핀의 실제 중점을 소켓 입구 중앙에 맞추되 기울기는 유지한다. 파지 상태는 강체 제약으로 고정한다. Controller가 합력 3 N에 도달할 때까지 0.05 mm씩 내린다. 접촉이 안정적이고 압축력은 0.35 N, 깊이는 0.5 mm, 기울기는 1°를 각각 넘고 직전 120 ms 동안 깊이가 0.01 mm 미만으로 변해야 에이전트에게 제어를 넘긴다. 과부하가 걸렸거나 이미 안착한 경우는 제외한다. 이 조건을 만족한 뒤에도 한 번 더 밀면 풀리는 경우가 있을 수 있다. [§IV-A](https://arxiv.org/pdf/2612.49932v1#page=5)

에이전트는 부품이 입구를 통과한 뒤 멈췄다는 사실을 안다. 손목과 외부 카메라가 찍은 현재와 직전의 640 × 480 RGB 영상을 본다. 측정한 tool center point(TCP) 자세와 실험 조건별로 허용한 접촉 정보도 받는다. 실제 파지 상태와 소켓 자세, 목표 깊이, 접촉점, 시뮬레이터의 성공 판정은 볼 수 없다. GPT-6 Astra는 가중치를 고정한 채 도구와 인수를 고른다. 50 Hz로 동작하는 controller가 명령을 실행하고 실제 이동량과 하중, 멈춘 이유를 돌려준다. 모델이 추론하는 동안 시뮬레이션은 정지한다. 과제에 맞춰 모델을 추가 학습하는 과정은 없다. [Table I](https://arxiv.org/pdf/2612.49932v1#page=3) · [§IV-A–B](https://arxiv.org/pdf/2612.49932v1#page=5)

### 어디를 중심으로 돌리고 언제 측정할까

같은 플러그라도 그리퍼가 조금 높게 잡거나 앞쪽을 잡을 수 있다. 그러면 손목을 돌렸을 때 핀이 움직이는 궤적도, 핀에 같은 힘이 가해졌을 때 손목에 생기는 토크도 달라진다. 접촉 전에 손목 RGB-D 영상 두 장에서 소켓 입구와 그리퍼 중심에서 부품 끝까지의 벡터를 추정한다. 이 플러그에서는 두 핀 사이의 중점을 부품 끝으로 잡는다. 손의 자세에 따라 이 벡터를 회전한 뒤 그리퍼 중심 위치를 더하면 회전 중심의 추정값이 나온다. 삽입 좌표계에서는 소켓 안으로 들어가는 방향이 양의 z축이다. [§III-B](https://arxiv.org/pdf/2612.49932v1#page=3) · [식 1–3](https://arxiv.org/pdf/2612.49932v1#page=4)

손목의 6D wrench는 세 축의 힘과 세 축의 모멘트로 구성된다. Controller는 허공에서 얻은 기준값을 빼고 토크 단위를 N·mm로 바꾼다. 센서에서 추정한 부품 끝으로 향하는 벡터를 모멘트 팔로 삼아 힘이 센서에 만드는 모멘트를 뺀 다음 결과를 삽입 좌표계로 표현한다. 여기서 볼 값은 옆 방향 힘의 크기 L과 굽힘 모멘트의 크기 b다. 단위는 각각 N과 N·mm다. 양쪽 벽이 서로 반대 방향으로 세게 밀면 합력은 작아질 수 있다. 따라서 L이 작다는 사실만으로 플러그가 자유롭게 움직일지 알기 어렵다.

에이전트가 기울기를 조금 바꿔 반응을 살피는 동작인 probe를 요청한다. 복구 실험에서는 한 번에 두 축을 검사할 수 있다. 삽입 방향의 위치 명령은 고정한 채 각 회전축에서 +1 mrad 회전하고 복귀한 다음 −1 mrad 회전하고 다시 복귀한다. 추정한 부품 끝이 손목에서 떨어진 회전 중심인 remote center of motion(RCM)이 된다. 첫 복귀 뒤 하중이 남을 수 있어 반대 방향을 시험하기 전에 시작값을 새로 잰다. Controller는 측정 구간마다 표본 여섯 개를 모아 안정성과 접촉 유지 여부를 확인한다. 접촉 자체가 끊겨도 하중이 줄어들기 때문이다. [식 4–5](https://arxiv.org/pdf/2612.49932v1#page=4) · [§IV-B](https://arxiv.org/pdf/2612.49932v1#page=5)

시작을 0, 가장 기울어진 지점을 1, 복귀를 2라고 하자. 손목 측정값이 원래대로 돌아오면 기울이는 동안 하중이 줄었든 커졌든 복귀값과 시작값의 차이는 0이다. 가장 기울어진 시점의 하중 크기에서 시작할 때의 크기를 빼면 하중이 늘었는지 줄었는지 부호로 알 수 있다. 두 핀 플러그를 Y축으로 돌린 결과가 아래 표다. [Fig. 2](https://arxiv.org/pdf/2612.49932v1#page=2)

| 측정한 회전각 | L 변화 | b 변화 | 깊이 변화 |
| --- | ---: | ---: | ---: |
| +0.0625° | −0.223 N | −2.689 N·mm | +7.86 µm |
| −0.0626° | +0.173 N | +2.613 N·mm | −3.07 µm |

두 방향에서 잰 깊이 변화량의 차이는 10.93 µm에 불과했다. 양의 방향으로 돌리면 두 하중이 모두 줄고 음의 방향에서는 모두 늘었다. 단계별 변화를 받은 에이전트는 별도 호출로 Y축 양의 방향 회전을 요청했다. Controller가 0.724° 회전을 명령한 뒤 에이전트는 다시 플러그를 밀었다. 얕은 쪽 핀은 14.724 mm까지 들어갔고 두 핀의 깊이 차이는 0.615 mm였다. 일반 동작 이력을 받은 쪽은 다시 밀고 나중에 probe를 한 번 더 했다. 얕은 핀은 13.653 mm까지 들어갔고 차이는 0.772 mm였다. 최소 깊이 14 mm와 최대 깊이 차이 0.75 mm를 모두 놓쳤다. 첫 probe 이후에는 서로 다른 동작을 골랐으니 이후 접촉 상태도 달라졌다. [§V-B](https://arxiv.org/pdf/2612.49932v1#page=7)

### 얼마나 돌릴지는 누가 정할까

복구 실험에서 모델은 두 회전축이 만드는 평면에서 방향을 고른다. 회전량은 controller가 정한다. 작은 회전에 따라 굽힘 모멘트가 어떻게 변하는지 행렬로 근사하고, 현재 모멘트에 대응하는 각도의 크기를 구할 수 있다. 두 방향 모두에서 안정적인 반응을 얻어야 하고 행렬의 조건수가 양호하며 대칭 부분이 음의 정부호여야 한다. 이 근사를 쓸 수 없고 직전 b가 0.8 N·mm를 넘으면 그 수치에 0.3을 곱한 값을 mrad 단위로 쓴다. 둘 다 구할 수 없으면 보정 동작을 거절한다. 앞선 사례의 0.724°를 두 방법 중 어느 쪽으로 정했는지는 논문에 명시되지 않았다. [§IV-B, 식 8](https://arxiv.org/pdf/2612.49932v1#page=5)

Controller는 부품을 0.2 mm 뒤로 뺀 다음 추정 회전 중심이 움직이지 않도록 그리퍼를 회전하면서 평행 이동한다. 다시 밀어 넣을 때는 압축력 1.4 N을 기준으로 전진량을 바꾸고 옆으로 최대 0.35 mm까지 힘을 따라 움직이도록 허용한다. 24개 제어 주기가 넘도록 최대 깊이가 0.07 mm 이상 늘지 않으면 에이전트에게 제어를 돌려준다. 에이전트는 결과를 보고 하중을 풀거나 다시 probe를 하거나 세션을 끝낼 수 있다. Controller는 도중에 동작을 중단하면 남은 명령을 취소하고 그때까지 얻은 측정값을 돌려줄 수 있다. 한도를 심하게 벗어나면 더 움직이지 못하게 한다. 논문 §III에서 설명하는 현재 구현은 짧은 동작 계획과 개별 축을 지정할 수 있다. 복구 실험에 쓴 이전 controller와 기본 설정에 차이가 있다. [§III-A](https://arxiv.org/pdf/2612.49932v1#page=3) · [식 6](https://arxiv.org/pdf/2612.49932v1#page=4) · [식 9](https://arxiv.org/pdf/2612.49932v1#page=6)

### 다시 멈췄다면 끝까지 들어간 걸까

후속 평가에서는 플러그를 계속 쥔 상태로 `verify_bottom`을 호출할 수 있다. Controller는 저항이 기준에 이른 깊이를 기록한다. 이미 하중이 걸렸다면 현재 깊이를 쓴다. 최대 0.40 mm 물려 하중을 풀고 다시 접촉을 시도한다. 두 번 모두 최초 위치보다 2 mm 넘게 내려갈 수 없다. 독립적으로 다시 닿지 못했거나 깊이 기준이 유효하지 않으면 두 번째 깊이와 두 깊이의 차이를 결측으로 남긴다. 하중을 푼 뒤에는 그리퍼가 벌어지는 축을 수평면에 투영해 양방향으로 각각 최대 0.10 mm 움직여 보고 매번 돌아온다. 누르거나 옆으로 움직일 때 멈추는 저항 기준은 최대 1 N이다. [§III-E](https://arxiv.org/pdf/2612.49932v1#page=5)

소켓 입구 높이를 실제보다 높게 잡으면 두 깊이에 똑같은 오차가 들어간다. 차이를 구하면 이 오차가 사라진다. 문제는 절반만 들어간 채 단단히 걸린 플러그도 두 번 거의 같은 깊이에서 멈출 수 있다는 점이다. 그래서 에이전트는 각 접촉의 절대 깊이, 실제 이동량, 움직임을 거스르는 힘과 멈춘 이유를 함께 받는다. 앞서 얼마나 들어갔는지와 비교하고, 부품이 거의 수직이고 윗부분이 보이면 측정한 길이에서 입구 위로 튀어나온 높이를 빼서 추정한 깊이도 참고한다. 완료 여부는 이 자료를 받은 에이전트가 판단한다. [식 7](https://arxiv.org/pdf/2612.49932v1#page=5)

## 실험 조건과 결과

### Probe 도중 어떤 정보까지 보여 줘야 할까

MuJoCo에서 Franka Panda로 USB-A, Type-C, 두 핀 플러그를 각각 3.5°, 4°, 5° 기울여 시작 조건 아홉 개를 만들었다. 같은 시작 상태를 각 인터페이스에서 한 번씩 실행했다. 모델, 지시문, 카메라와 자세 정보, 허용한 동작과 횟수가 같다. 최대 52턴 안에서 probe 묶음 세 번, 보정 열 번, 밀어 넣기 열 번까지 허용했다. 다섯 조건 모두 아홉 건 전부에서 probe를 실행했다. 표 가운데 두 열은 동작 횟수의 합이다. 한 건을 복구할 때 여러 차례 돌릴 수 있다. [Table II와 §IV-C](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table III](https://arxiv.org/pdf/2612.49932v1#page=7)

| 에이전트가 보는 정보 | Probe 묶음 | 완료한 RCM 보정 | 복구 성공 |
| --- | ---: | ---: | ---: |
| B · 현재 손목 wrench | 9 | 0 | 0/9 |
| C · 현재 부품 끝 기준 wrench와 하중 크기 | 17 | 0 | 0/9 |
| D · C에 일반 동작 이력 추가 | 19 | 9 | 3/9 |
| F · D에 방향별 세 시점의 TCP 자세와 손목 wrench 원자료 추가 | 18 | 42 | 8/9 |
| E · D에 부품 끝 기준의 부호 있는 변화량, 복귀 오차, 품질 표시와 유효한 근사 결과 추가 | 18 | 41 | 9/9 |

F와 E는 각각 D에서 출발한다. F도 이미 어느 시점의 값들이 한 방향의 probe에서 나왔는지 알려 준다. 이 정보만으로 일반 이력보다 다섯 건을 더 복구했다. 단계별 원자료와 계산한 변화량을 줬을 때 결과가 갈린 건 5° USB-A 한 건뿐이다. 조건마다 한 번씩 실행했으니 차이를 미리 계산해 줘야 유리하다고 확신하기는 어렵다. E에서도 probe 묶음 18개 중 행렬을 유효하게 추정한 경우는 두 번이고, 보정 41번 중 40번은 직전 굽힘 모멘트로 각도를 정했다. 복귀 전 반응을 볼 수 있느냐에 따라 다음 동작이 달라졌다는 근거가 더 뚜렷하다. [§V-A](https://arxiv.org/pdf/2612.49932v1#page=7)

같은 시작 상태에서 시스템마다 자체 종료 규칙을 허용한 별도 실험도 있다. InsertHarness는 8/9, 조정한 fixed admittance와 이 환경에 맞춘 Contact Harness는 각각 2/9, ForceHarness를 이식한 버전은 0/9였다. 마지막 방법에서는 시작부터 하중이 걸려 있어 접촉을 검출하지 못했다. 오프라인에서 필터를 바꾸자 아홉 건 모두 첫 probe에서 접촉을 감지했지만 이후 삽입까지 평가하지는 않았다. [원래 Contact Harness의 Rokae 로봇은 손목 정보와 손끝 토크를 함께 쓴다](/paper/p/2611.29377/). 이 논문에서는 손끝 센서 배열을 손목 측정값에서 환산한 모멘트로 대체하고 놓기와 마지막 밀기를 생략했다. 따라서 이 결과는 각 구현이 이 시작 조건에 얼마나 잘 맞았는지를 보여 준다. [§V-C](https://arxiv.org/pdf/2612.49932v1#page=7)

{% assign development = page.figures[1] %}
{% include paper-figure.html figure=development lang="ko" %}

### 새로 만든 시작 조건 18개

커넥터마다 각 기울기의 양쪽 부호를 모두 시험했다. 조합별로 독립적인 seed를 하나씩 썼다. 손 안에서 앞뒤와 높이 방향으로 각각 최대 2 mm, 고정부는 수평축마다 최대 15 mm 위치를 바꿨다. 카메라 외부 파라미터에도 오차를 주고 깊이 영상에 잡음과 결측을 넣었다. 두 시스템에 같은 시작 상태와 센서 이력, 손목 하중 한도, 시뮬레이션 동작 시간 30초를 줬다. 비교군인 fixed admittance는 현재 wrench와 목표값의 차이를 가상의 관성·감쇠 계수로 운동에 반영한다. 개발 조건에서 계수를 조정한 뒤 고정했고 압축력 목표는 1.5 N, 축 방향 힘이 6 N에 이르면 멈춘다. [§IV-D](https://arxiv.org/pdf/2612.49932v1#page=6)

시뮬레이터는 종료 시점에 연속 여덟 개 제어 표본이 조건을 만족해야 성공으로 판정했다. USB-A는 17.28 mm, Type-C는 8.928 mm보다 깊이 들어가고 부품 뿌리의 평면 오차가 2.5 mm 미만이어야 한다. 플러그는 두 핀의 깊이 기준에 더해 끝의 평면 오차가 1 mm 이하이고 기울기가 5° 이하여야 한다. [§IV-E](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.49932v1#page=7)

| FINEST · MuJoCo · 손목 피드백 | USB-A | Type-C | 플러그 | 한 번이라도 충족 | 종료 시 충족 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fixed admittance | 0/6 | 1/6 | 0/6 | 3/18 | 1/18 |
| InsertHarness | 3/6 | 5/6 | 6/6 | 14/18 | 14/18 |

13쌍에서 InsertHarness만 성공했고 한 쌍에서는 둘 다 성공했다. 나머지 네 쌍에서는 둘 다 실패했다. 72.2%p 차이에는 두 시스템의 동작 종류와 하중 목표, 종료 규칙 차이가 모두 들어 있다. 실패까지 포함해 각 18회에서 손목 토크 크기의 최댓값을 구한 뒤 중앙값을 비교하면 1.14 N·m에서 0.42 N·m로 줄었다. 반면 힘 성분 최댓값의 중앙값은 2.90 N에서 3.13 N으로 늘었다. [§V-D](https://arxiv.org/pdf/2612.49932v1#page=7)

{% assign pairs = page.figures[2] %}
{% include paper-figure.html figure=pairs lang="ko" %}

+4° USB-A에서는 첫 보정 후 깊이가 7.319 mm에서 7.265 mm로 잠시 줄었다가 다음에 밀었을 때 8.901 mm에 도달했다. 여섯 번의 보정 사이에 밀기를 반복해 최종 깊이 17.780 mm를 얻었다. 5° USB-A 두 건은 모두 동작 시간을 소진했다. 나머지 실패 두 건은 하중을 충분히 풀지 못해 회전을 완료하지 못했다. InsertHarness가 시뮬레이션에서 움직인 시간의 중앙값은 18.39초였고, 추론까지 포함해 실제로 경과한 시간의 중앙값은 55.55초였다. [§V-D, pp. 7–8](https://arxiv.org/pdf/2612.49932v1#page=7)

### 92.9%의 분모는 무엇일까

원래 평가에서 에이전트가 성공을 올바르게 선언한 세 건은 모두 USB-A였다. Type-C 성공 다섯 건과 플러그 성공 여섯 건에서는 한 번도 완료를 선언하지 않았다. 실제 삽입에 성공했더라도 완료를 선언하지 않고 시간이 끝나면 확인을 놓친 것으로 센다. 저자들은 같은 시작 상태에서 안착 검사 도구를 허용해 다시 평가했다. 두 평가 모두 삽입에 성공한 건수는 14건이지만 같은 14개 시작 조건에서 두 번 다 성공했는지는 집계만으로 알 수 없다. [식 10](https://arxiv.org/pdf/2612.49932v1#page=6) · [Table V와 §V-E](https://arxiv.org/pdf/2612.49932v1#page=8)

| 평가 조건 | 종료 시 삽입 성공 | 성공한 삽입 중 완료를 선언한 비율 |
| --- | ---: | ---: |
| 원래 평가 | 14/18 | 3/14 (21.4%) |
| 안착 검사 허용 | 14/18 | 13/14 (92.9%) |

이 recall의 분모에는 시뮬레이터가 성공으로 판정한 삽입만 들어간다. 후속 평가에서 실패한 네 건에 에이전트가 어떤 선언을 했는지는 공개되지 않았다. 실패를 성공으로 잘못 알린 비율이나 완료 선언 중 진짜 성공이 차지하는 비율은 구할 수 없다. 확인 동작 자체로 플러그가 더 들어갈 수도 있다. 검사 도중에야 삽입이 끝난 뒤 완료를 선언한 경우가 섞여 있을 수 있다는 뜻이다. [§V-E](https://arxiv.org/pdf/2612.49932v1#page=8)

## 추가 분석

필자라면 어느 방향이 하중을 줄였는지, 복귀 뒤 어떤 변화가 남았는지, 실제로 다시 전진할 수 있게 됐는지 알 수 있도록 가장 기울어진 순간과 복귀 시점, 다음에 밀어 넣은 결과를 한 묶음으로 남기겠다.

**한계(저자).** 같은 정보를 쓰는 결정론적 규칙만으로도 복구할 가능성이 남아 있다. 손 안에서 부품이 미끄러지면 추정 깊이와 회전 중심이 모두 부정확해진다. [§VI](https://arxiv.org/pdf/2612.49932v1#page=8)

**확인 제안.** 저자들이 제안한 대로 검사 직전과 직후에 각각 안착 여부를 채점하고 실패까지 포함해 모든 선언을 기록하면 이미 성공한 삽입을 알아본 경우와 검사 중에 삽입을 끝낸 경우를 나눌 수 있다.

### 관련 논문

- [CoFD는 학습한 policy가 probe의 반응을 읽는지, probe를 했다는 표시만 보는지 어떻게 검사했을까](/paper/p/2612.21396/)
