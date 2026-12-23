---
layout: paper-brief
nav_exclude: true
section: paper
title: "When to Revisit a Decision: Feedback and Revision in Action-Chunked Manipulation"
description: "With 300 ms of delay in LIBERO, wrist feedback helped SmolVLA escape a simulated stall in 62.5% of trials. Task completion reached 22.2% on the same set."
paper_id: arxiv:2611.35684
permalink: /paper/p/2611.35684/
comment_id: paper-2611.35684
date: 2026-12-23
published_on: 2026-11-26
language: en
comments: true
authors: ["Qiancheng Zhou"]
affiliations: ["School of Future Technology, Shanghai University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2611.35684v2
aliases: ["LIBERO-SelfTest", "SmolVLA", "QueST", "OpenVLA-OFT", "Boundary Fragility in Chunked Robot Manipulation and Post-Training"]
resource_links:
  - label: "PDF (v2, 2026-12-22)"
    url: https://arxiv.org/pdf/2611.35684v2
  - label: "Code"
    url: https://github.com/ershiyidian/libero-selftest
  - label: "LIBERO-SelfTest"
    url: https://huggingface.co/datasets/esyd/libero-selftest
summary: "Skipping six commands after a 300 ms delay can prevent a repeated approach or erase the lift that frees a stuck gripper. Using wrist motion to choose a starting index raised the release rate from 1.4% to 62.5% in simulated LIBERO grasps, with 22.2% of all arrested trials reaching the task goal."
summary_ko: "300 ms 늦게 도착한 action chunk의 앞 여섯 동작에는 이미 끝낸 접근이 담길 수도, 이제 막 필요한 탈출 동작이 담길 수도 있다. LIBERO simulation에서 손목 변위로 시작점을 고르자 걸림 해제율은 1.4%에서 62.5%로 올랐고 걸림을 넣은 전체 시도 중 22.2%가 과제까지 마쳤다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.empirical-analysis, artifact.controller, artifact.training-recipe, execution.action-chunking, goal.control-responsiveness, goal.robustness]
featured_tags: [execution.action-chunking, execution.asynchronous-inference, agent.failure-recovery, bench.libero, metric.simulation-success-rate]
conditions:
  - label: "QueST · 20 Hz concurrent bowl grasps with motion and gripper gating · 128 trials per delay and rule"
    source: "§3, Eq. 1, Fig. 2, Tables 1, 7–8 and Appendix A.3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero, execution.asynchronous-inference, execution.closed-loop, action.cartesian-delta, action.gripper-command, morphology.two-finger, task.grasping, trainstage.training-free, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, metric.latency, statistics.confidence-interval]
    sensors:
      - [modality.proprioception, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "QueST · Append, Refresh and Prefix with live queue depletion"
    source: "§3, Fig. 2 and Tables 1, 7"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, execution.asynchronous-inference, action.cartesian-delta, action.gripper-command, task.grasping, protocol.closed-loop-rollout, robust.latency-shift, metric.success-rate, metric.latency, statistics.confidence-interval]
  - label: "QueST · Blend and Gated variants under concurrent execution"
    source: "§3, Tables 1, 7–8"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.libero, execution.asynchronous-inference, action.cartesian-delta, action.gripper-command, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Command supply and residual delay under a single inference worker"
    source: "§3, Proposition 1 and Appendix A.1"
    tags: [protocol.theoretical-proof, execution.asynchronous-inference, action.cartesian-delta]
  - label: "QueST · fixed delay with clamped indices · 200 trials per delay"
    source: "Appendix A.4, Tables 9–10"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero, robust.latency-shift, action.cartesian-delta, protocol.closed-loop-rollout, metric.success-rate]
  - label: "OpenVLA-OFT · gated execution with clamped indices · 50 trials per delay"
    source: "§3, Appendix A.4 and Table 9"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, evalenv.simulation, sim.mujoco, bench.libero, robust.latency-shift, action.cartesian-delta, protocol.closed-loop-rollout, metric.success-rate]
  - label: "OpenVLA-OFT · Raw and Prefix at fixed delays"
    source: "Appendix A.4, Table 9"
    tags: [methodrole.baseline, modelname.openvla, family.vla, evalenv.simulation, sim.mujoco, bench.libero, action.cartesian-delta, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SmolVLA-450M · motion-dependent execution on 40 standard tasks with 8 or 16 actions available"
    source: "§3 and Appendix A.4, Table 9"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, sim.mujoco, bench.libero, trainstage.training-free, ablation.frozen-policy, action.cartesian-delta, execution.asynchronous-inference, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.latency-shift, metric.success-rate]
  - label: "SmolVLA-450M · Raw, Prefix and guided RTC on 40 standard tasks"
    source: "Appendix A.4, Table 9"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.mujoco, bench.libero, action.cartesian-delta, execution.asynchronous-inference, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, robust.latency-shift, metric.success-rate]
  - label: "SmolVLA-450M · offset fine-tuning for VLASH on 40 tasks"
    source: "Appendix A.4, Table 9"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, adapt.full-fine-tuning, evalenv.simulation, sim.mujoco, bench.libero, execution.asynchronous-inference, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SmolVLA-450M · 35 recovery demonstrations and frozen teacher distillation"
    source: "§5, Eq. 2, Table 3 and Appendix C.2"
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, learning.imitation-learning, trainstage.fine-tuning, mechanism.flow-matching, objective.velocity-prediction, transfer.distillation, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.fine-tuning-source, annotation.action-label, dataunit.trajectory, dataunit.contact-event, bench.libero, sim.mujoco]
  - label: "SmolVLA-450M · paired Free and Latched trials with stall-triggered PACE and measured wrist motion"
    source: "§5, Fig. 4c, Tables 4, 16–17 and Appendix C.2"
    tags: [methodrole.proposed-method, family.vla, sim.mujoco, evalenv.simulation, bench.libero, task.grasping, task.regrasping, action.cartesian-delta, action.gripper-command, execution.asynchronous-inference, execution.closed-loop, execution.event-triggered-control, agent.replanning, agent.failure-recovery, robust.latency-shift, robust.recovery-trial, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, statistics.standard-deviation, metric.recovery-rate, metric.success-rate]
    sensors:
      - [modality.proprioception, site.wrist, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Same SmolVLA recovery policy · Raw, Prefix, predicted speed and guided RTC under arrest"
    source: "§5, Tables 4 and 16"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.mujoco, bench.libero, execution.asynchronous-inference, execution.event-triggered-control, task.grasping, agent.replanning, robust.recovery-trial, protocol.closed-loop-rollout, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.standard-deviation, metric.recovery-rate, metric.success-rate]
  - label: "SmolVLA · full or truncated supervision, with or without stall replanning, no added delay"
    source: "§5, Tables 3, 12, 14–15"
    tags: [methodrole.ablation, family.vla, evalenv.simulation, sim.mujoco, bench.libero, probe.controlled-ablation, task.grasping, protocol.closed-loop-rollout, robust.recovery-trial, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
  - label: "Planar contact recovery · flow matching with truncated supervision and replanning"
    source: "§5, Figs. 4a–b, Table 13"
    tags: [methodrole.proposed-method, evalenv.simulation, backbone.mlp, mechanism.flow-matching, execution.event-triggered-control, agent.replanning, protocol.closed-loop-rollout, metric.success-rate, metric.rmse]
  - label: "Planar contact recovery · regression and full supervision controls"
    source: "§5, Figs. 4a–b, Table 13"
    tags: [methodrole.baseline, evalenv.simulation, backbone.mlp, mechanism.regression, objective.action-regression, probe.controlled-ablation, metric.success-rate, metric.rmse]
  - label: "SmolVLA · guarded pulls on three drawers and one hinged door"
    source: "§4, Fig. 3, Tables 2, 11 and Appendix B"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, sim.mujoco, bench.libero, object.articulated-object, control.admittance-control, control.operational-space-control, execution.event-triggered-control, action.cartesian-delta, agent.failure-recovery, protocol.closed-loop-rollout, goal.contact-safety, metric.success-rate]
    sensors:
      - [modality.proprioception, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.force-torque, origin.simulated, use.controller-feedback]
  - label: "Frozen QueST after RIPT · one retry after a blocked bowl approach"
    source: "§6, Fig. 5, Table 5 and Appendix D"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, task.grasping, protocol.closed-loop-rollout, ablation.frozen-policy, action.discrete-skill, agent.failure-recovery, robust.recovery-trial, statistics.confidence-interval, metric.success-rate]
  - label: "Bowl-center azimuth supplied for a guided retry"
    source: "§6, Table 5 and Appendix D"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.libero, task.grasping, ablation.oracle-state, ablation.frozen-policy, protocol.closed-loop-rollout, robust.recovery-trial, metric.success-rate]
    sensors:
      - [origin.privileged, use.controller-feedback]
  - label: "LIBERO-SelfTest public trajectories and evaluation code"
    source: "§1, p. 3 and linked GitHub and Hugging Face pages"
    tags: [release.open-code, release.open-data, resourcerole.introduced, bench.libero, sim.mujoco, datasource.simulation-data, dataunit.trajectory]
figures:
  - image: /paper/p/2611.35684/images/fig1-motion-feedback.png
    alt:
      en: "A missed bowl grasp, a moving wrist against a locked joint and a detour around the obstructed side of a bowl."
      ko: "그릇 파지 실패, 잠긴 관절을 당길 때 움직이는 손목과 그릇 반대편으로 돌아가는 경로."
    caption:
      en: "Follow the wrist in the first two panels. It can overrun the rim during an approach or move against a lock while the object stays still. The third panel adds a separate decision about which way to go around an obstacle."
      ko: "앞의 두 장면에서 손목을 보자. 그릇 가장자리를 지나칠 수도 있고 잠긴 물체는 그대로인데 손목만 움직일 수도 있다. 마지막 장면에서는 장애물을 어느 쪽으로 돌아갈지까지 정해야 한다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2611.35684v2#page=2
  - image: /paper/p/2611.35684/images/fig2-action-supply.png
    alt:
      en: "QueST grasp success against delay and two queues with six control cycles before the next prediction."
      ko: "지연에 따른 QueST 파지 성공률과 다음 예측까지 여섯 주기를 채워야 하는 두 queue."
    caption:
      en: "Trace the red Prefix curve to 298 ms. On the right, only commands 7 and 8 survive the skip, leaving four gaps before the next arrival. The blue row retains all eight commands and adjusts their targets."
      ko: "빨간색 Prefix 곡선을 298 ms까지 따라가 보자. 오른쪽 위에서는 7·8번 명령만 남아 다음 예측이 도착할 때까지 네 칸이 빈다. 아래 파란 줄에서는 여덟 동작을 모두 남겨 두고 목표 위치를 보정한다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2611.35684v2#page=5
  - image: /paper/p/2611.35684/images/fig4-recovery.png
    alt:
      en: "Lateral predictions and planar recovery rates beside LIBERO release rates plotted against the number of actions skipped."
      ko: "평면 과제의 좌우 동작 분포와 복구율, LIBERO에서 건너뛴 동작 수에 따른 걸림 해제율."
    caption:
      en: "In the planar task, truncation plus replanning reaches 96.5% recovery. In the LIBERO plot on the right, move from six skipped actions toward zero. The vertical axis measures release alone, so a high point can still correspond to many unfinished tasks."
      ko: "왼쪽 평면 장애물 실험에서는 정답 구간을 줄이고 stall에서 다시 계획하면 96.5%가 복구에 성공했다. 오른쪽 LIBERO 그래프에서는 건너뛴 수가 6에서 0으로 줄어드는 방향으로 읽는다. 세로축은 걸림 해제율이어서 점이 높아도 과제 완료율은 낮을 수 있다."
    locator: "Fig. 4 · PDF p. 10"
    source: https://arxiv.org/pdf/2611.35684v2#page=10
  - image: /paper/p/2611.35684/images/fig3-wrist-travel.png
    alt:
      en: "Joint displacement and cumulative wrist travel for pulls under low friction, high friction and a lock."
      ko: "마찰이 작거나 큰 경우와 잠긴 경우에 손잡이를 당기면서 잰 관절 변위와 손목 누적 이동 거리."
    caption:
      en: "At the fourth pull step, the red trajectory sits well below the diagonal in panel c. The wrist has traveled 10.2 mm while the locked joint has moved just 0.4 mm."
      ko: "네 번째로 당겼을 때 패널 c의 빨간 점이 대각선보다 한참 아래에 있다. 손목이 10.2 mm 이동하는 동안 잠긴 관절은 0.4 mm 움직였다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2611.35684v2#page=7
  - image: /paper/p/2611.35684/images/fig5-opening-skills.png
    alt:
      en: "Opening skill frequency, success after forcing the first skill, and contact points on opposite sides of a bowl."
      ko: "첫 skill의 선택 빈도와 해당 skill로 시작하게 했을 때의 성공 횟수, 그릇 양쪽의 첫 접촉 위치."
    caption:
      en: "Read across B2 to B4. These openings rarely appear after RIPT, yet the same policy usually finishes when given one. Panel c checks the stronger intervention of guiding the wrist to a different side."
      ko: "B2부터 B4까지 가로로 비교하면 RIPT 이후 거의 고르지 않는 첫 동작으로 시작해도 같은 policy가 대부분 성공한다. 패널 c에서는 손목이 접근하는 방향까지 바꿨다."
    locator: "Fig. 5 · PDF p. 12"
    source: https://arxiv.org/pdf/2611.35684v2#page=12
---

## At a Glance

- **Problem.** While a robot computes its next action chunk, its wrist may advance toward a bowl or get stuck. Six elapsed control cycles fit either story.
- **Contribution.** Zhou uses wrist displacement and the number of available commands to decide where to start a new prediction. A stall also provides a cue to ask the policy for another plan.
- **Novelty.** When skipping would empty the queue, the controller keeps the sequence and corrects relative targets using a moving record of wrist positions. Recovery training separates the approach from actions chosen after contact.
- **Evidence.** At about 300 ms of delay in MuJoCo, QueST bowl grasps rose from 5 to 114 successes in 128 trials per controller. In a separate SmolVLA test, the gripper escaped a simulated arrest in 62.5% of trials, up from 1.4%.
- **Limitation.** Only 22.2% of all arrested trials finished the task with that SmolVLA rule. Wrist motion can also look much the same when a stiff drawer needs a stronger pull and a locked one needs a retreat.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What happened during those six steps?

A gripper approaches the rim of a bowl. From one observation, a policy predicts a sequence of commands, an **action chunk**. The controller sends one command from the previous chunk every 50 ms while waiting for the next. After 300 ms the hand may already be at the rim. Repeating the initial movements from that earlier view can carry the fingers past it before they close. [Fig. 1](https://arxiv.org/pdf/2611.35684v2#page=2)

In a separate paired LIBERO test, **Free** and **Latched** start with identical observations. Only Latched blocks motion near grasp closure. A gripper command above 0.15 triggers the arrest if the end effector is within 88 mm of the target center or below a world height of 0.94 m. For eight steps the simulator attenuates translation and imposes a wrist rotation. [Appendix C.2](https://arxiv.org/pdf/2611.35684v2#page=22)

SmolVLA-450M predicts 50 actions from one frame. The controller makes 38 available to [PACE, which uses dips in predicted speed to schedule the next query](/paper/briefs/pace/). Here PACE usually executes 18 to 24 actions. A stall interrupts that schedule. Over four steps, a wrist rise below 8 mm together with a change in the rotation matrix of at least 0.205 in Frobenius norm triggers a new query with the updated observation. [§5](https://arxiv.org/pdf/2611.35684v2#page=10) · [Execution schedule](https://arxiv.org/pdf/2611.35684v2#page=23)

A brisk lift at the start of the new chunk gives a high predicted speed even if the wrist was pinned throughout inference. The measured-motion rule permits skipping up to six actions only if the wrist moved at least 4.5 mm during inference, including at least 2.2 mm in the final two steps. An active stall blocks the skip, and a gripper command change of 0.25 or more stops it. This preserves the first lift when the wrist is stuck. [Table 16 and protocol](https://arxiv.org/pdf/2611.35684v2#page=24)

To escape, the robot must lift with the gripper open. The simulator requires two consecutive commands with an upward component above 0.18 and a gripper value below 0.22. Otherwise the gripper can wedge when the window closes. The controller uses a seven-step cooldown and queries again once the wrist moves 8.5 mm over four steps after the stall. The robot must still regrasp and complete the original task within 440 commands on LIBERO-10 or 320 on the other suites. Release and completion get separate scores. [Appendix C.2, pp. 22–23](https://arxiv.org/pdf/2611.35684v2#page=22)

### Where does the recovery lift come from?

A demonstrator can change course on feeling resistance halfway through an approach. Supervising the entire sequence asks the first frame to explain that later response. Even a perfect generator drawing independently from two equally likely branches hidden from the camera would select the wrong branch half the time. Whether that ends in failure depends on the maneuver. [Proposition 2](https://arxiv.org/pdf/2611.35684v2#page=8)

**Truncated** supervision stops the loss for a pre-contact example at the first informative feedback, marked in the demonstration. The last valid action pads the remaining rows. A stalled frame gets a full horizon starting at the first effective recovery command. A fresh query can now put the lift first. The controller must detect the event online. [§5, Eq. 2](https://arxiv.org/pdf/2611.35684v2#page=9)

Zhou uses 35 recovery demonstrations from 18 of the 24 paired starts to tune the input and output projections and last three expert layers for 200 updates. Flow matching interpolates from target actions A to Gaussian noise z and fits velocity z − A on valid rows. Each update uses six recovery and twelve distillation examples. To preserve ordinary approaches, Zhou adds four times the distillation loss to the supervised loss. It penalizes velocity disagreement with a frozen teacher given the same noisy actions and flow time. The delay rule needs no latency-specific training. [Training setup](https://arxiv.org/pdf/2611.35684v2#page=10) · [Appendix C.2](https://arxiv.org/pdf/2611.35684v2#page=23)

### What if the wrist did advance but the queue is short?

Skipping k of H actions leaves H − k commands for the next d control cycles. A single worker that takes six cycles to predict eight actions supplies only two usable commands if six are dropped. Even with an initial reserve, at least four cycles per query go empty on average in steady state. Sustaining the supply while skipping d requires H ≥ 2d. Section 3 adds a margin. Skip d only if more than half would remain, the wrist moved at least 4.5 mm and the prefix contains no gripper transition. Keep everything at equality. [Proposition 1](https://arxiv.org/pdf/2611.35684v2#page=3) · [Starting index](https://arxiv.org/pdf/2611.35684v2#page=4)

{% assign supply = page.figures[1] %}{% include paper-figure.html figure=supply lang="en" %}

For zero residual delay r = d − k or too little wrist motion, apply the original relative command. Otherwise blend two targets. One adds γΔx to the current wrist position. The other adds Δx to the position r steps ago. For measured speed v over those r steps and commanded speed u (length of Δx divided by 0.05 s), the older target gets weight v²/(v² + u² + 0.0001) in SI units. Both references advance one step per tick. [Eq. 1](https://arxiv.org/pdf/2611.35684v2#page=4)

Near closure the command shrinks while the wrist still moves, shifting weight to the older target to limit overshoot. The closed-form gain γ is 1 through two steps and 1/√r thereafter, about 0.408 at six steps versus a calibrated 0.45. Rotation uses the blended gain about the current orientation. Gripper commands pass through unchanged. [§3](https://arxiv.org/pdf/2611.35684v2#page=5) · [Appendix A.3](https://arxiv.org/pdf/2611.35684v2#page=17)

## Evidence

### A short queue can make the same skip look very different

In MuJoCo, four QueST checkpoints attempt two LIBERO bowl tasks from 16 starts each. Inference and control run on separate threads. At the longest delay the 20 Hz controller requests another chunk with six commands left. Radius measures the horizontal distance from wrist to bowl center at first two-finger contact. The table shows median radius and mean empty cycles per episode. [Table 1](https://arxiv.org/pdf/2611.35684v2#page=6) · [Tables 7–8](https://arxiv.org/pdf/2611.35684v2#page=18)

| Queue rule | Median delay | Grasps / 128 | Radius | Empty cycles |
| --- | ---: | ---: | ---: | ---: |
| Refresh, start at zero | 298 ms | 4 (3.1%) | 66.7 mm | 11.4 |
| Prefix, skip elapsed steps | 298 ms | 5 (3.9%) | 48.0 mm | 194.9 |
| Blend, calibrated correction | 298 ms | 112 (87.5%) | 47.2 mm | 12.4 |
| Gated + gripper, closed-form | 299 ms | 114 (89.1%) | 47.1 mm | 13.4 |

Refresh replaces pending commands with the whole prediction. It makes contact farther out despite few gaps. Blend keeps all eight actions and corrects their targets. Prefix reaches a radius close to Blend’s and repeatedly runs out of commands. The closed-form controller gains 85.2 percentage points over Prefix here. At the shortest delay, Prefix achieves 117/128 at 44 ms and the closed-form controller 112/128 at 49 ms.

Why does QueST Prefix score 87.0% at 300 ms in Table 9? That test uses 200 trials and repeats the last available command whenever the index runs past the end of the chunk. The concurrent test sends zero when the queue runs out. Both the execution rule and trial set differ. In the same fixed-delay comparison OpenVLA-OFT goes from 72% with Prefix to 90% with gating over 50 trials per rule. [Appendix A.4](https://arxiv.org/pdf/2611.35684v2#page=18) · [Table 9](https://arxiv.org/pdf/2611.35684v2#page=19)

### Does the lift still matter with commands to spare?

At 300 ms, at least 31 commands remain when the SmolVLA prediction arrives. The same recovery policy and stall-triggered PACE schedule run on 12 LIBERO tasks with two paired starts per task per seed. Table 4 uses calibrated gains. Values are percentages, mean ± standard deviation over three seeds. Both rightmost columns use all 72 Latched trials as the denominator. [Table 4](https://arxiv.org/pdf/2611.35684v2#page=11) · [Table 16](https://arxiv.org/pdf/2611.35684v2#page=24)

| Execution rule | Mean skip at stall | Free completion | Release | Latched completion |
| --- | ---: | ---: | ---: | ---: |
| Raw | 0.00 | 19.4 ± 4.8 | 65.3 ± 4.8 | 11.1 ± 9.6 |
| Prefix | 6.00 | 56.9 ± 9.6 | 1.4 ± 2.4 | 0.0 ± 0.0 |
| Predicted motion | 3.32 | 48.6 ± 8.7 | 40.3 ± 8.7 | 12.5 ± 4.2 |
| Measured motion | 0.07 | 59.7 ± 4.8 | 62.5 ± 4.2 | 22.2 ± 4.8 |
| Guided RTC | 6.00 | 41.7 ± 7.2 | 8.3 ± 0.0 | 0.0 ± 0.0 |
| Guided RTC + measured motion | 0.08 | 52.8 ± 6.4 | 50.0 ± 14.4 | 9.7 ± 4.8 |

Raw frees the most grippers, yet it repeats the approach in free motion. Skipping six gains 37.5 points on Free completion over Raw and loses 63.9 points on release. Predicted speed can mistake a fast planned lift for progress already made. Measuring motion recovers 61.1 points of release relative to Prefix. Even with real-time chunking (RTC) guiding generation toward committed actions, changing where execution begins raises release by 41.7 points. This comparison holds the guidance procedure fixed. [Table 4 discussion](https://arxiv.org/pdf/2611.35684v2#page=11)

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="en" %}

Without added delay, truncating supervision while executing 24 actions between queries lowers release from 45.8% to 25.0%. The first prediction no longer includes a lift, and waiting 24 steps can miss the escape window. Letting a stall interrupt the schedule raises release to 69.4%. With interruptions, full targets give 70.8% release, but truncation improves Free completion from 56.9% to 68.1%.

With truncation and interruptions, the gripper escaped in 50 of 72 trials and the robot completed 24 tasks. Of the remaining 26, twelve also failed from the matching Free start and fourteen timed out during regrasping. These counts belong to the experiment without added delay. [Table 3](https://arxiv.org/pdf/2611.35684v2#page=10) · [Outcome breakdown](https://arxiv.org/pdf/2611.35684v2#page=11)

### Can wrist motion tell the robot which way to recover?

On three drawers and a hinged door, 345 of 360 pulls stayed engaged for four steps. The controller could yield under load. With a mechanical lock, mean wrist travel reached 10.2 mm while the joint moved 0.4 mm. In a separate comparison with 60 trials per resistance condition, pulling harder at a stall opened 56.7% of stiff joints and zero locked ones. Withdrawing instead gave 8.3% and 65.0%, respectively. The simulated lock disengages after three consecutive retreat commands. [Fig. 3 and Table 2](https://arxiv.org/pdf/2611.35684v2#page=7) · [§4](https://arxiv.org/pdf/2611.35684v2#page=8)

{% assign travel = page.figures[3] %}{% include paper-figure.html figure=travel lang="en" %}

In Layout B the frozen QueST policy after RIPT post-training first touched the left side of the bowl in all 64 unaided trials. Guiding the wrist right for 18 steps and giving control back produced 23 successful grasps in 32 attempts. The policy could finish from a side it never chose on its own. When a cylinder blocked the preferred approach, a single retry after lifting and querying again left completion at 3.9% across 128 trials in two layouts. A sidestep in the robot base frame reached 18.0%. An oracle given the direction of the bowl center reached 41.4%. That last comparison gives the controller additional geometric information. [Fig. 5](https://arxiv.org/pdf/2611.35684v2#page=12) · [Table 5](https://arxiv.org/pdf/2611.35684v2#page=13) · [Table 18](https://arxiv.org/pdf/2611.35684v2#page=25)

{% assign openings = page.figures[4] %}{% include paper-figure.html figure=openings lang="en" %}

The [code repository](https://github.com/ershiyidian/libero-selftest) and [dataset card](https://huggingface.co/datasets/esyd/libero-selftest) still use the [earlier Boundary Fragility title](https://arxiv.org/abs/2611.35684v1). I could not verify a complete set of per-seed logs for Table 4 there. The results here follow the December 22 revision.

## Further Analysis

For a delayed controller I would log wrist displacement and remaining commands together, then score release and task completion separately. This would distinguish a discarded lift from an empty queue or a failed second grasp.

**Limitation (author).** The experiments use relative Cartesian actions in simulation, and removing the imposed rotation makes the main detector miss over 92% of arrests. [§7](https://arxiv.org/pdf/2611.35684v2#page=13) · [Appendix C.2](https://arxiv.org/pdf/2611.35684v2#page=25)

**Proposed check.** With the rotation cue removed, match normal grasp deceleration to stalls at the same wrist displacement and compare translation alone against translation plus force history on false interruptions, release and completion.

### Related Papers

- [How PAINT adjusts initial noise to join consecutive commands during inference](/paper/briefs/paint/)
- [How the SO101 energy study skips ten absolute joint targets at each scheduled handoff](/paper/p/2612.12567/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 다음 action chunk를 계산하는 여섯 주기 동안 손목이 그릇까지 다가갈 수도 있고, 어딘가에 걸려 거의 못 움직일 수도 있다.
- **기여.** Zhou는 손목 변위와 남은 명령 수를 보고 새 예측의 어디부터 실행할지 정한다. 움직임이 막히면 그 시점에 policy를 다시 호출한다.
- **Novelty.** 앞부분을 빼면 queue가 비는 경우에는 동작을 모두 남기고 매 주기 손목의 위치 이력을 갱신해 상대 목표를 보정한다. 학습할 때는 접근 동작과 접촉 후에 결정한 복구 동작을 나눠 가르친다.
- **검증.** MuJoCo에서 약 300 ms 지연을 줬을 때 QueST의 그릇 파지 성공은 조건당 128회 중 5회에서 114회로 늘었다. 별도 SmolVLA 실험에서 gripper가 걸림을 푼 비율은 1.4%에서 62.5%로 올랐다.
- **한계.** 같은 SmolVLA 실험에서 걸림을 넣은 전체 시도 중 과제를 마친 비율은 22.2%였다. 뻑뻑해서 더 당겨야 하는 서랍과 잠겨서 일단 물러나야 하는 서랍도 손목 움직임이 비슷할 수 있다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 여섯 주기가 지나는 동안 손목은 어디까지 갔을까

Gripper가 그릇 가장자리로 다가간다. Policy는 한 번 관측한 장면에서 여러 동작을 예측한다. 이 묶음이 **action chunk**다. 다음 chunk를 계산하는 동안 controller는 50 ms마다 이전 chunk에서 명령을 하나씩 꺼내 보낸다. 300 ms 뒤 새 예측이 도착했을 때는 이미 손목이 그릇에 닿았을 수 있다. 이때 이전 장면을 보고 예측한 상대 이동량을 처음부터 다시 더하면 손가락을 닫기도 전에 가장자리를 지나친다. [Fig. 1](https://arxiv.org/pdf/2611.35684v2#page=2)

별도 LIBERO 실험에서는 같은 상태에서 **Free**와 **Latched**를 짝지어 실행한다. 접촉 전까지 관측은 같고 Latched에서만 손가락을 닫을 무렵 움직임을 막는다. 먼저 gripper 명령값이 0.15보다 큰지 본다. 이때 end effector가 물체 중심에서 88 mm 이내에 있거나 world frame 기준 높이가 0.94 m보다 낮으면 걸림이 시작된다. 여덟 주기 동안 simulator가 병진 운동을 줄이고 손목에 회전을 가한다. [부록 C.2](https://arxiv.org/pdf/2611.35684v2#page=22)

SmolVLA-450M은 한 프레임을 보고 50개 동작을 예측한다. 이 중 38개를 buffer에 두고 [PACE가 예측 속도가 낮아지는 지점을 찾아 다음 호출 시점을 정한다](/paper/briefs/pace/). 이 실험에서는 보통 한 번에 18~24개를 실행한다. 그 전에 네 주기 동안 손목이 위로 움직인 거리가 8 mm 미만이고 회전 행렬 변화량의 Frobenius norm이 0.205 이상이면 실행을 끊는다. 명령을 보내도 움직임이 막히는 **stall**로 보고 새 관측으로 policy를 호출한다. 새 예측을 어디부터 실행할지는 따로 정한다. [§5](https://arxiv.org/pdf/2611.35684v2#page=10) · [실행 일정](https://arxiv.org/pdf/2611.35684v2#page=23)

새 chunk가 손목을 빠르게 들어 올리는 동작으로 시작한다고 하자. 손목은 꼼짝도 못 했는데 예측 속도는 높다. Measured motion은 inference 동안 손목 변위가 4.5 mm 이상이고 마지막 두 주기에도 2.2 mm 이상 움직여야 최대 여섯 동작까지 건너뛴다. 아직 stall이 이어지면 첫 동작부터 실행하고, gripper 명령값이 0.25 이상 바뀌는 지점에서도 더 건너뛰지 않는다. 이렇게 해야 손목이 걸려 있을 때 처음 들어 올리는 동작을 살릴 수 있다. [Table 16과 실행 규칙](https://arxiv.org/pdf/2611.35684v2#page=24)

걸림을 풀려면 gripper를 열고 들어 올려야 한다. Simulator에서는 위쪽 이동 명령값이 0.18보다 크고 gripper 명령값이 0.22보다 작은 동작을 두 번 연속 보내야 한다. 주어진 시간 안에 빠져나오지 못하면 gripper가 끼어 버린다. 중복 감지 방지 시간은 일곱 주기다. Stall 이후 네 주기 동안 손목 변위가 8.5 mm에 이르면 policy를 다시 부른다. 로봇은 물체를 다시 잡고 원래 과제까지 마쳐야 한다. 제한은 LIBERO-10에서 440개, 나머지 suite에서 320개 명령이다. 그래서 논문은 걸림 해제와 과제 완료를 별도로 채점한다. [부록 C.2, 22–23쪽](https://arxiv.org/pdf/2611.35684v2#page=22)

### 첫 동작에 들어간 복구 명령은 어떻게 배웠을까

시연자는 물체에 접근하다가 손이 걸리면 들어 올린다. 이 구간을 통째로 정답으로 주면 policy는 첫 장면만 보고도 나중의 대응을 배워야 한다. 첫 장면에는 단서가 없고 두 조건이 같은 확률로 생긴다고 하자. 두 갈래를 완벽히 배운 모델이 독립적으로 동작을 뽑아도 실제 상황과 다른 갈래를 고를 확률은 절반이다. 그 동작으로도 과제를 수행할 수 있는지에 따라 실제 실패율은 달라진다. [Proposition 2](https://arxiv.org/pdf/2611.35684v2#page=8)

**Truncated** 방식은 시연에서 접촉 상태를 알게 된 시점을 기준으로 정답을 나눈다. 그 전의 관측에는 해당 시점 직전까지의 명령에만 loss를 건다. 빈칸은 마지막 동작으로 채운다. 걸림이 시작된 장면에는 첫 복구 명령부터 전체 길이의 정답을 붙인다. 다시 호출했을 때 들어 올리는 동작이 맨 앞에 오도록 학습하는 셈이다. 실행 중에는 controller가 직접 stall을 찾아야 한다. [§5, 식 2](https://arxiv.org/pdf/2611.35684v2#page=9)

시작 상태 24개 중 18개에서 얻은 복구 시연 35개로 입출력 projection과 expert의 마지막 세 층을 200회 업데이트한다. Flow matching은 정답 A와 Gaussian noise z 사이를 보간한 값에서 유효한 동작의 속도 z − A를 예측한다. 매번 복구 예제 6개와 distillation 예제 12개를 섞는다. 평소 접근 동작을 유지하도록 같은 noisy action과 flow time에서 frozen teacher와 student의 예측 속도를 비교해 그 loss의 4배를 지도학습 loss에 더한다. 실행 규칙은 지연 시간별로 학습할 필요가 없다. [학습 조건](https://arxiv.org/pdf/2611.35684v2#page=10) · [부록 C.2](https://arxiv.org/pdf/2611.35684v2#page=23)

### 이미 접근을 마쳤는데 남은 명령이 부족하다면

쓸 수 있는 H개 동작 중 k개를 빼면 다음 예측에 걸리는 d주기를 H − k개로 버텨야 한다. Inference를 하나씩 순서대로 처리하며 여섯 주기마다 여덟 동작을 예측한다고 하자. 앞의 여섯 동작을 빼면 두 개가 남는다. 미리 명령을 쌓아 둬도 장기적으로는 호출당 평균 네 주기 이상이 빈다. 지연만큼 전부 건너뛰면서 명령 공급을 유지하려면 H ≥ 2d여야 한다. §3의 실행 규칙은 여유를 더 둔다. 손목이 4.5 mm 이상 움직였고, 처음 d개에 gripper 상태 전환이 없고, 그만큼 빼도 절반 넘게 남을 때만 d개를 건너뛴다. 정확히 절반이면 모두 보존한다. [Proposition 1](https://arxiv.org/pdf/2611.35684v2#page=3) · [시작점 선택](https://arxiv.org/pdf/2611.35684v2#page=4)

{% assign supply = page.figures[1] %}{% include paper-figure.html figure=supply lang="ko" %}

남은 지연 r = d − k가 0이거나 손목 변위가 기준에 못 미치면 원래 상대 명령을 실행한다. 그 외에는 현재 위치에 γΔx를 더한 목표와 r주기 전 위치에 Δx를 더한 목표를 보간한다. 최근 r주기 실측 속력을 v, 이동량 Δx의 크기를 0.05초로 나눈 명령 속력을 u라 하면 과거 위치를 쓴 목표의 가중치는 SI 단위에서 v²/(v² + u² + 0.0001)이다. 다음 주기에는 두 기준 시점도 한 칸씩 앞으로 옮긴다. [식 1](https://arxiv.org/pdf/2611.35684v2#page=4)

손가락을 닫을 때 예측 이동량은 줄었는데 손목이 계속 전진하면 과거 위치에서 계산한 목표의 비중이 커져 그릇을 지나치는 현상을 줄인다. Closed-form gain γ는 두 주기까지 1, 그 뒤로는 1/√r이다. 여섯 주기면 약 0.408이고 따로 보정한 calibrated gain은 같은 조건에서 0.45다. 회전에는 현재 자세를 기준으로 두 항을 보간한 gain을 적용한다. Gripper 명령은 그대로 보낸다. [§3](https://arxiv.org/pdf/2611.35684v2#page=5) · [부록 A.3](https://arxiv.org/pdf/2611.35684v2#page=17)

## 검증 결과

### 같은 Prefix의 성공률이 3.9%와 87.0%로 갈린 이유

MuJoCo에서 QueST checkpoint 네 개로 LIBERO 그릇 파지 과제 두 가지를 16개 시작 상태에서 각각 실행했다. Inference와 제어는 별도 thread에서 처리한다. 지연이 가장 길 때 20 Hz controller는 명령 여섯 개가 남으면 다음 예측을 요청한다. 접촉 반경은 두 손가락이 처음 그릇에 닿을 때 손목과 그릇 중심 사이의 수평 거리다. 아래 표는 반경의 중앙값과 episode당 명령이 빈 주기 수의 평균을 보여준다. [Table 1](https://arxiv.org/pdf/2611.35684v2#page=6) · [Tables 7–8](https://arxiv.org/pdf/2611.35684v2#page=18)

| 실행 방식 | 지연 중앙값 | 파지 성공 / 128회 | 접촉 반경 | 빈 주기 수 |
| --- | ---: | ---: | ---: | ---: |
| Refresh, 처음부터 실행 | 298 ms | 4회 (3.1%) | 66.7 mm | 11.4 |
| Prefix, 지연만큼 건너뜀 | 298 ms | 5회 (3.9%) | 48.0 mm | 194.9 |
| Blend, calibrated gain으로 보정 | 298 ms | 112회 (87.5%) | 47.2 mm | 12.4 |
| Gated + gripper, closed-form | 299 ms | 114회 (89.1%) | 47.1 mm | 13.4 |

대기 중인 명령을 새 예측 전체로 바꾸는 Refresh는 명령이 잘 끊기지 않아도 접촉 반경이 크다. 여덟 동작을 다 남기고 목표를 보정하는 Blend와 비교하면 Prefix는 접촉 반경은 비슷해도 명령이 자주 끊긴다. 이때 closed-form 방식은 Prefix보다 파지 성공률이 85.2%p 높다. 지연이 가장 짧을 때는 Prefix가 44 ms에 117/128회, closed-form이 49 ms에 112/128회 성공했다.

그런데 Table 9의 QueST Prefix는 300 ms에서 87.0%를 기록했다. 이 실험은 200회 시도했고, 실행할 위치가 chunk 끝을 넘어가도 마지막 명령을 반복한다. 앞의 동시 실행 실험에서는 queue가 비면 0을 보낸다. 두 실험은 명령이 떨어졌을 때의 처리 방식과 표본이 모두 다르다. 같은 고정 지연 실험에서 OpenVLA-OFT는 조건별 50회 중 Prefix로 72%, Gated로 90% 성공했다. [부록 A.4](https://arxiv.org/pdf/2611.35684v2#page=18) · [Table 9](https://arxiv.org/pdf/2611.35684v2#page=19)

### 명령이 충분히 남아 있어도 첫 동작이 중요할까

SmolVLA 실험에서는 300 ms 만에 새 예측이 도착할 때도 31개 이상 명령이 남는다. 복구 policy와 stall에서 다시 호출하는 PACE 일정은 같다. LIBERO 12개 과제에서 시작 상태 두 개씩 Free와 Latched를 짝지어 실행했다. Table 4는 calibrated gain을 썼다. 수치는 세 seed의 평균 ± 표준편차(%)이며 오른쪽 두 열은 모두 걸림을 넣은 72회 전체가 분모다. [Table 4](https://arxiv.org/pdf/2611.35684v2#page=11) · [Table 16](https://arxiv.org/pdf/2611.35684v2#page=24)

| 실행 방식 | stall에서 건너뛴 수의 평균 | Free 완료 | 걸림 해제 | Latched 완료 |
| --- | ---: | ---: | ---: | ---: |
| Raw | 0.00 | 19.4 ± 4.8 | 65.3 ± 4.8 | 11.1 ± 9.6 |
| Prefix | 6.00 | 56.9 ± 9.6 | 1.4 ± 2.4 | 0.0 ± 0.0 |
| Predicted motion | 3.32 | 48.6 ± 8.7 | 40.3 ± 8.7 | 12.5 ± 4.2 |
| Measured motion | 0.07 | 59.7 ± 4.8 | 62.5 ± 4.2 | 22.2 ± 4.8 |
| Guided RTC | 6.00 | 41.7 ± 7.2 | 8.3 ± 0.0 | 0.0 ± 0.0 |
| Guided RTC + measured motion | 0.08 | 52.8 ± 6.4 | 50.0 ± 14.4 | 9.7 ± 4.8 |

처음부터 실행하는 Raw가 걸림을 가장 잘 푼다. 대신 정상 접근에서도 이미 한 동작을 반복한다. 여섯 개를 건너뛰면 Raw 대비 Free 완료율은 37.5%p 오르고 해제율은 63.9%p 떨어진다. 예측 속도를 보면 앞으로 빠르게 들어 올리겠다는 계획을 이미 움직였다는 신호로 오인하기 쉽다. 실측 변위를 쓰자 해제율이 Prefix보다 61.1%p 높아졌다. 이미 보내기로 한 명령에 맞춰 새 동작을 생성하는 real-time chunking(RTC)에서도 생성 과정은 그대로 두고 실행 시작점을 바꾸자 해제율이 41.7%p 올랐다. [Table 4 해설](https://arxiv.org/pdf/2611.35684v2#page=11)

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="ko" %}

추가 지연 없이 24개씩 실행할 때 정답 구간을 줄이면 해제율이 45.8%에서 25.0%로 떨어진다. 첫 예측에서 복구 동작을 뺐는데 24주기나 기다리면 탈출 시점을 놓친다. Stall에서 바로 호출하자 해제율이 69.4%로 올랐다. 이때 전체 정답을 써도 해제율은 70.8%로 비슷하지만 구간을 줄이면 Free 완료율이 56.9%에서 68.1%로 높아졌다.

추가 지연 없이 정답 구간을 줄이고 stall에서 다시 호출한 72회 중 50회 걸림을 풀고 24회 과제를 마쳤다. 해제 후 실패한 26회 중 12회는 같은 시작 상태에서 걸림이 없어도 실패했고 14회는 다시 잡다 시간 제한을 넘겼다. [Table 3](https://arxiv.org/pdf/2611.35684v2#page=10) · [실패 원인](https://arxiv.org/pdf/2611.35684v2#page=11)

### 손목 움직임만 보고 어느 쪽으로 빠져나갈지도 알 수 있을까

세 서랍과 여닫이문 하나를 총 360회 당겼고 345회는 네 주기 이상 손잡이를 붙들고 있었다. 하중이 걸리면 손목이 물러날 수 있게 한 조건이다. 잠금 상태에서 손목은 평균 10.2 mm 이동했지만 관절은 0.4 mm 움직였다. 저항 조건별로 60회씩 진행한 별도 비교에서 stall이 생겼을 때 더 세게 당기면 마찰이 큰 관절은 56.7% 열렸고 잠긴 관절은 한 번도 열리지 않았다. 반대로 물러서면 각각 8.3%와 65.0%였다. 이 실험에서 잠금은 후퇴 명령이 세 번 연속 들어오면 풀리도록 설정했다. [Fig. 3과 Table 2](https://arxiv.org/pdf/2611.35684v2#page=7) · [§4](https://arxiv.org/pdf/2611.35684v2#page=8)

{% assign travel = page.figures[3] %}{% include paper-figure.html figure=travel lang="ko" %}

그릇을 놓은 Layout B에서는 RIPT로 추가 학습한 QueST를 고정해 실행하자 64회 모두 그릇 왼쪽에 먼저 닿았다. 처음 18개 동작만 오른쪽으로 유도하고 같은 policy에 제어를 돌려주면 32회 중 23회 파지했다. 스스로 고른 적 없는 방향에서도 마무리할 능력은 있었다. 그릇을 두 가지 위치에 놓고 선호하는 접근 경로를 원기둥으로 막아 총 128회 시도했다. 걸렸을 때 손목을 들어 한 번 더 호출해도 완료율은 재시도하지 않았을 때와 같은 3.9%였다. 로봇 base frame에서 옆으로 비키면 18.0%, 그릇 중심의 방향각을 따로 알려 준 oracle은 41.4%였다. 마지막 조건에서는 controller가 물체의 기하 정보를 추가로 받는다. [Fig. 5](https://arxiv.org/pdf/2611.35684v2#page=12) · [Table 5](https://arxiv.org/pdf/2611.35684v2#page=13) · [Table 18](https://arxiv.org/pdf/2611.35684v2#page=25)

{% assign openings = page.figures[4] %}{% include paper-figure.html figure=openings lang="ko" %}

[공개 코드](https://github.com/ershiyidian/libero-selftest)와 [데이터 카드](https://huggingface.co/datasets/esyd/libero-selftest)에는 [이전 제목인 Boundary Fragility](https://arxiv.org/abs/2611.35684v1)가 남아 있다. 여기서 Table 4의 모든 seed별 원시 로그를 확인하지는 못했다. 위 수치는 12월 22일 개정판을 따른다.

## 추가 분석

필자라면 지연 실험에서 손목 변위와 남은 명령 수를 함께 기록하고 걸림 해제와 과제 완료를 따로 채점하겠다. 그러면 첫 복구 동작을 건너뛰었는지, 명령이 끊겼는지, 다시 잡다가 실패했는지 가려낼 수 있다.

**한계(저자).** 실험은 상대 Cartesian 명령을 쓰는 simulation에서 진행했고, 인위적으로 넣은 회전을 빼자 기본 detector는 걸림의 92% 이상을 놓쳤다. [§7](https://arxiv.org/pdf/2611.35684v2#page=13) · [부록 C.2](https://arxiv.org/pdf/2611.35684v2#page=25)

**확인 제안.** 회전 단서를 뺀 상태에서 손목 변위가 비슷한 정상 파지 감속과 stall을 짝지어, 병진 운동만 볼 때와 힘 이력까지 볼 때의 잘못된 실행 중단 빈도·해제율·완료율을 비교해 볼 수 있다.

### 관련 논문

- [PAINT가 초기 noise를 조절해 연속한 두 chunk의 명령을 잇는 방법](/paper/briefs/paint/)
- [SO101 에너지 실험에서 chunk를 교체할 때마다 절대 관절 목표 열 개를 건너뛴 이유](/paper/p/2612.12567/)
