---
layout: paper-brief
nav_exclude: true
section: paper
title: "FlashRUA: Slow-Early, Fast-Late Robot-Use Agents via Amortized Action Queues, Quick Preemption, and Queue-Level RL"
description: "FlashRUA queues robot motions and monitors them locally. In simulated Tower of Hanoi, planner calls fell from 82 to 5 and total time from 1,708.7 to 304.9 seconds."
paper_id: "arxiv:2612.13580"
permalink: /paper/p/2612.13580/
comment_id: "paper-2612.13580"
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors: ["Lin Yao"]
affiliations: ["Shanghai Jiao Tong University", "Zhongguancun Academy"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v3"
paper_url: https://arxiv.org/abs/2612.13580v3
aliases: ["FlashRUA", "Preemption-Aware Policy GRPO", "PAP-GRPO", "Hindsight Queue Stitching", "HQS"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.13580v3
  - label: Full text
    url: https://arxiv.org/html/2612.13580v3
summary: "FlashRUA lets a planner schedule several robot motions, while a local monitor decides when each motion can advance or needs repair. A simulated Franka Panda solved three-disk Tower of Hanoi with 5 planner calls and 304.9 seconds of total wall time, down from 82 calls and 1,708.7 seconds."
summary_ko: "FlashRUA는 planner가 여러 동작을 예약하고 로컬 monitor가 각 동작의 진행·중단 시점을 판단하게 한다. MuJoCo의 Franka Panda로 세 원반 하노이 탑을 완성하는 데 planner 호출은 82회에서 5회로, 전체 소요 시간은 1,708.7초에서 304.9초로 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, contribution.system, artifact.controller, artifact.training-recipe, system.rua, system.code-as-policy, system.hierarchical-policy, role.planner, role.executor, role.verifier, agent.code-generation, agent.tool-use, agent.skill-library, agent.replanning, agent.failure-recovery, goal.compute-efficiency, goal.control-responsiveness]
featured_tags: [system.rua, agent.skill-library, execution.event-triggered-control, learning.online-rl, sim.mujoco]
conditions:
  - label: "Cold-start three-disk Tower of Hanoi · multi-frame synchronous FlashRUA with Gemini-4-Argon planner and local RoboBrain2.0-7B monitor"
    source: "§§3.1–3.3, 4, 5.1, Table 1 and Fig. 2"
    tags: [methodrole.proposed-method, family.vlm, trainstage.training-free, evalenv.simulation, sim.mujoco, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, task.pick-and-place, object.rigid-object, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-delta, action.gripper-command, control.operational-space-control, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback]
  - label: "Three-disk Tower of Hanoi · one action per planner call"
    source: "§5.1, Table 1, Single-Action row"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.franka-panda, trainstage.training-free, task.pick-and-place, execution.closed-loop, metric.latency]
  - label: "Three-disk Tower of Hanoi · open-loop queue with short fixed motions"
    source: "§5.1 and Table 1, Open-Loop Queue row"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, trainstage.training-free, execution.open-loop, metric.latency]
  - label: "Three-disk Tower of Hanoi · encoder-feedback move-to primitives and contact reflexes"
    source: "§5.1 and Table 1, Proprio Queue row"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, trainstage.training-free, modality.proprioception, execution.closed-loop, metric.latency]
  - label: "Three-disk Tower of Hanoi · asynchronous local monitor on unthrottled MuJoCo"
    source: "§5.1, Table 1, Async row, and Fig. 2"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, trainstage.training-free, execution.asynchronous-inference, metric.latency, metric.throughput]
  - label: "LIBERO-10 · queue controller on basket packing and stove operation with moka-pot placement"
    source: "§5.2, Table 2, LIBERO T0 and T2, FlashRUA columns"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero, trainstage.training-free, exposure.zero-shot, evalcoverage.multi-task-evaluation, scenario.long-horizon, task.pick-and-place, object.articulated-object, execution.closed-loop, metric.latency]
  - label: "LIBERO-10 · same planner with fixed eight-step actions"
    source: "§5.2, Table 2, LIBERO T0 and T2, Default Step-Wise RUA"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, probe.matched-baseline, trainstage.training-free, exposure.zero-shot, metric.latency]
  - label: "RoboSuite 1.4.1 · queue controller on NutAssemblySquare, Door and ToolHang"
    source: "§5.2, Table 2, RoboSuite rows, FlashRUA columns"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, envframework.robosuite, trainstage.training-free, exposure.zero-shot, evalcoverage.multi-task-evaluation, task.assembly, taskname.tool-hang, taskname.nut-assembly, object.articulated-object, execution.closed-loop, metric.latency]
  - label: "RoboSuite 1.4.1 · same planner with fixed eight-step actions"
    source: "§5.2, Table 2, RoboSuite rows, Default Step-Wise RUA"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, envframework.robosuite, probe.matched-baseline, trainstage.training-free, exposure.zero-shot, metric.latency]
  - label: "LIBERO-Spatial · single-action GO/STOP with a local RoboBrain2.0-7B visual monitor"
    source: "§4, §5.3 and Table 3, Binary Stop (Local) column"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.libero, family.vlm, trainstage.training-free, evalcoverage.multi-task-evaluation, probe.controlled-ablation, execution.event-triggered-control, metric.success-rate, metric.latency]
  - label: "LIBERO-Spatial · single-action GO/STOP with a cloud visual monitor"
    source: "§4, §5.3 and Table 3, Binary Stop (Cloud) column"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.libero, family.vlm, trainstage.training-free, evalcoverage.multi-task-evaluation, probe.controlled-ablation, execution.event-triggered-control, metric.success-rate, metric.latency]
  - label: "LIBERO-Spatial · fixed eight-step generation"
    source: "§4, §5.3 and Table 3, B1"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, trainstage.training-free, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "LIBERO-Spatial · clock-only control with twelve-step actions and tool reuse"
    source: "§4, §5.3 and Table 3, B2"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, trainstage.training-free, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Randomized Tower of Hanoi · base RoboBrain2.0-7B planner, twelve held-out layouts"
    source: "§5.4 and Table 4, Base RoboBrain2.0-7B row"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.mujoco, exposure.held-out, unseen.unseen-layout, protocol.automated-scoring, statistics.multiple-seeds, metric.success-rate]
  - label: "Randomized Tower of Hanoi · spatially supervised RoboBrain2.0-7B, twelve held-out layouts"
    source: "§3.4 Eqs. 5–6, §4 and Table 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, learning.supervised-learning, adapt.lora, trainstage.post-training, evalenv.simulation, sim.mujoco, datasource.simulation-data, collectionmethod.synthetic-generation, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-layout, protocol.automated-scoring, statistics.multiple-seeds, metric.success-rate, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.training-and-inference]
  - label: "Randomized Tower of Hanoi · online queue-level RL and replay-verified hindsight trajectories"
    source: "§3.4 Eqs. 7–9 and Algorithm 2, §5.4 and Table 4, online RL row"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.lora, learning.online-rl, trainstage.post-training, evalenv.simulation, sim.mujoco, collectionmethod.policy-rollouts, dataunit.trajectory, execution.closed-loop, protocol.automated-scoring, metric.success-rate, robust.recovery-trial]
figures:
  - image: /paper/p/2612.13580/images/flashrua-queue-and-spotter.webp
    alt:
      en: "System diagram showing the planner, visual monitor, and executor, with separate arrows for advancing the action queue and returning an interruption."
      ko: "Planner, visual monitor, executor 사이에서 다음 동작으로 넘어가는 경로와 중단 기록을 돌려보내는 경로를 표시한 구조도."
    caption:
      en: "Follow a queue from the planner at lower left to the executor on the right. PASS advances the queue there. An interruption returns the last observation and the remaining plan to the planner."
      ko: "왼쪽 아래 planner에서 오른쪽 executor로 큐를 따라가면 PASS를 받은 동작이 그 자리에서 다음 동작으로 이어진다. 중단되면 마지막 관측과 남은 계획이 planner로 돌아간다."
    locator: "Fig. 1b · PDF p. 2"
    source: https://arxiv.org/html/2612.13580v3#S1.F1.sf2
  - image: /paper/p/2612.13580/images/flashrua-wakeups-by-step.webp
    alt:
      en: "Cumulative planner calls against simulation steps and a bar chart of steps performed after each call in synchronous and unthrottled Hanoi runs."
      ko: "Simulation step별 누적 planner 호출 수와, 동기·비제한 하노이 실행에서 각 호출 뒤에 수행한 step 수."
    caption:
      en: "On the right, the green bars show the synchronous controller going from 17 steps on its first call to 253 on its fifth. The red 670-step bar comes from the separate unthrottled condition."
      ko: "오른쪽 초록 막대는 동기식 controller가 첫 호출에서 17 step, 다섯 번째 호출에서 253 step을 수행한 결과다. 빨간색 670-step 막대는 시뮬레이터 속도를 제한하지 않은 별도 조건이다."
    locator: "Fig. 2 · PDF p. 15"
    source: https://arxiv.org/html/2612.13580v3#S5.F2
---

## At a Glance

- **Problem.** A coding model can check the scene after every short movement, but the robot spends much of the episode waiting for it. A longer script can carry an empty gripper all the way to its intended destination.
- **Contribution.** A slow planner measures the scene and queues several motions at once. A separate monitor can advance a completed motion or return a failed one for repair.
- **Novelty.** The same boundary that stops execution supplies a training signal. Queue-level reinforcement learning penalizes the interrupted item and masks the future actions the robot never took.
- **Evidence.** A simulated Panda completed three-disk Hanoi in 304.9 seconds with five planner calls and 92 visual checks. The single-action controller took 1,708.7 seconds and 82 planner calls.
- **Limitation.** Unthrottled MuJoCo often finished a motion before a visual decision arrived. The paper leaves continuous motion and braking on physical hardware to a future evaluation.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Three disks sit on one of three pegs. The robot must move the stack to a different peg, carrying one disk at a time and keeping smaller disks above larger ones. Even a shortest solution needs seven transfers. The task repeats a useful motion, but the height of the next grasp changes as stacks grow and shrink. A robot-use agent can ask a coding model to work out each approach, closure and lift from a new image. FlashRUA asks which of those decisions really require the model to look again. It gives the model the geometry and the history at a few decision points and gives a faster controller responsibility for what happens between them. [Planning interface, §3.1][interface] · [Hanoi setup, §5.1][hanoi]

The Slow Planner sees a task instruction, two 256 × 256 RGB views and the robot's own end-effector position, orientation and finger opening. One camera looks across the scene and carries base-axis labels. The wrist camera carries a center reticle for alignment. At a planning boundary the current observation and up to three preceding boundary observations pair the images with encoder readings. If the wrist moves and a disk shifts across the image, the planner can use the known displacement to estimate a peg center or a grasp offset. It can save the height at which it released a disk for the next time it needs to pick it up. Ground-truth object poses, depth images and tactile measurements are outside this observation set. [§3.2][calibration] · [Observation contract, §4][setup]

Each call can register or select small motion primitives from an initially empty library. A primitive can use the encoder to move toward a target. Its low-level output has three translation components, three rotation components and a gripper command. Visual decisions live outside the primitive. This makes two motions that differ only in their numerical velocities reusable as one parameterized operation. The planner sends an ordered queue of such operations, each with arguments, a motion phase and an intended result. For a critical transition it can also request a before-and-after image check. Spatial estimates can then be reused across multiple operations while the planner sleeps. [Motion library, §3.2][calibration] · [Algorithm 1][execution]

Consider the closure just before a lift. A Quick Spotter reads the current primitive and its intent, the instruction and recent receipts, three external frames from the motion and the latest wrist frame, with the end-effector displacement. GO permits more motion. PASS advances to the next queued item. ABORT stops the motion and requests another planner decision. The executor also reads the encoders at each control step. If the fingers have closed on empty space, it can stop before lifting without waiting for image inference. The planner receives the stop image, encoder state, number of executed steps, reason and unused queue tail. A corrected grasp coordinate can change both the retry and the later placement that assumed the old offset. Normal completion of a queue or a requested planner checkpoint also returns control to the planner. [§3.3][monitor] · [Algorithm 1][execution]

### How a failed grasp contributes to a winning training example

In a separate experiment, the local RoboBrain2.0-7B model becomes the planner. It uses two views and encoders, six shared motion primitives and encoder-based interrupts on randomized Hanoi layouts. It runs without the external visual Spotter or persistent landmark file. First, a physics-checked teacher produces examples of remaining plans and recovery from misalignment. The same observation is paired with two targets. One describes the table height, peg coordinates, stacks, remaining moves and pick height. The other gives the geometry and plan followed by the entire remaining queue. This makes a wrong grasp height visible as a training error even when the generated queue has valid syntax. Supervised fine-tuning (SFT) updates the vision-language projector and low-rank adapters in the vision and language networks on 20,900 records from 1,086 randomized seeds. [§3.4, Eqs. 5–6][learn] · [Algorithm 2][training]

During reinforcement learning the visual encoder and projector are frozen. The language adapters learn from eight rollouts of the current policy on the same training seed. Fewer planner calls and fewer simulator steps earn efficiency bonuses on a strict win. Progress, rule violations, off-peg placement and malformed queues also enter the episode score. Suppose an approach runs cleanly, the fingers close on air and a proposed lift stays in the queue. The approach keeps the episode's group-relative advantage. The failed closure receives a negative update even if the robot later recovers. The lift receives no policy-gradient credit because it never ran. Preemption-Aware Policy GRPO uses the recorded breakpoint to make these assignments at the token spans belonging to each item. [§3.4, Eqs. 7–9][learn]

Hindsight Queue Stitching asks whether a winning episode could have been executed in fewer calls. It joins consecutive turns from the winner and uses their receipts to match the motion actually executed. Optional pruning can remove an unproductive turn inside a merged block. An interrupt at the boundary between two blocks still has to return control. The candidate is replayed from the original simulator state and has to pass the strict final evaluator before it joins the training group alongside the original wins and failures. In the seed-3 test, retaining the injected empty grasp stopped replay at step 172, while pruning the wasted turn yielded a verified completion in 997 steps. The original run took 1,031 steps. This example shows why counting the instructions left after editing is insufficient evidence for a faster solution. Later movements still have to reach the correct disk and leave the stack stable. [§3.4, Algorithm 2][training] · [Controlled replay, §5.4][learnresults]

## Evidence

The fixed Hanoi comparison uses a MuJoCo model of a Franka Panda and its two-finger gripper. The three square disks measure 6.2, 4.8 and 3.4 cm across, the pegs are 18 cm apart and the limit is 1,000 control steps. Each row below starts with an empty library and the same Gemini-4-Argon Slow Planner. A wakeup is one call to this planner. An action is an executed queue item, which may occupy many simulation steps, and a visual check is a separate monitor call. Wall time includes planner inference, execution and waiting for the monitor. The listed outcomes describe the reported runs on this task. [§5.1][hanoi] · [Table 1][t1]

| Hanoi controller | Outcome | Planner calls / actions / steps | Planner + execution and monitoring = total wall time |
| --- | --- | --- | --- |
| Single action per call | Solved | 82 / 82 / 964 | 1,575.6 + 133.1 = **1,708.7 s** |
| Open-loop queue | Failed | 28 / 120 / 824 | 674.4 + 68.9 = **743.3 s** |
| Queue with encoder feedback | Solved | 10 / 67 / 925 | 389.0 + 123.5 = **512.5 s** |
| Multi-frame, synchronous | Solved | 5 / 57 / 858 | 186.1 + 118.8 = **304.9 s** |
| Asynchronous, unthrottled | Solved | 5 / 63 / 799 | 241.8 + 33.7 = **275.5 s** |

In the single-action run, the planner consumed 92.2% of total time. Grouping short fixed motions reduced calls, yet the open-loop queue accumulated position error and reached the 120-action cap after only 24 visual checks. Encoder-feedback moves and contact checks recovered a complete solution. With multi-frame synchronous monitoring, the first two planner calls covered 17 and 110 steps. The last three covered 237, 241 and 253 steps, each spanning 16 actions. Going from 82 planner calls to five is a 16.4-fold reduction in calls. The total time fell by a factor of 5.60, since the robot still had to execute and monitor its motions. [Table 1][t1] · [Fig. 2 and §5.1][dynamics]

The synchronous run completed 92 visual checks in 304.9 seconds, while the unthrottled run finished in 275.5 seconds with one completed asynchronous check. In the latter, short primitives often ended after 150–300 milliseconds of wall time, ahead of a pending visual inference of roughly 600 milliseconds. That row also changes gripper termination and queues the last six transfers together. Its 33.7 seconds of execution and monitoring sit alongside 241.8 seconds of planning. It establishes how quickly accelerated MuJoCo can consume a queue. For a moving physical arm, a visible warning must arrive early enough to cover exposure and inference, command delivery and braking. The paper's “0 ms” reflex denotes an encoder check with no added model wait. A braking measurement on hardware remains open. [Timing condition, §3.3][monitor] · [Table 1][t1] · [Limitations][limits]

{% assign intervals = page.figures[1] %}{% include paper-figure.html figure=intervals lang="en" %}

The benefit varied with the length of the job. Table 2 compares the same planner, RGB/encoder observations and task budgets on five selected LIBERO-10 and RoboSuite 1.4.1 tasks. The baseline generated an action every eight steps. The queue controller could reuse the basket center when packing the second can, cutting that LIBERO task from 46 to 13 calls and from 971.0 to 431.4 seconds. On RoboSuite square-nut assembly, both solved the task and calls fell from 17 to 10, yet wall time rose from 344.8 to 359.5 seconds. Both failed ToolHang within 500 steps. Including that failure, each solved four of five tasks, while mean calls fell from 36.0 to 13.0 and mean wall time from 800.4 to 375.5 seconds. [§5.2 and Table 2][t2]

Table 3 keeps queue length at one. On ten LIBERO-Spatial tasks, one initial state per task, a GPT-6.2-Astra planner ran with a 400-step budget. The fixed eight-step baseline solved 2/10. The twelve-step clock-only controller, which also retained the tool library and planner history, solved 5/10 in 337.9 seconds per task. Adding local binary visual stopping solved those five plus the bowl at table center, 6/10 in 427.0 seconds. The cloud Spotter solved 5/10 in 821.7 seconds, with a different mix of successes. A local monitor decision averaged 0.70 seconds versus 7.42 for the cloud monitor under synchronous simulator checkpoints. These are monitor latencies. The clock-only controller still had the lowest mean episode time. [§4][setup] · [Table 3 and §5.3][t3]

Table 4 changes the planner and the distribution of problems. The twelve held-out Hanoi layouts vary table and disk heights, pad positions and the start and goal pegs. The evaluator checks the final contacts, upright stack, clearance and five settled steps, as well as violations such as carrying two disks. The base 7B model completed 0/12. After SFT it achieved 6/12 with greedy decoding and 8/12 with sampling at temperature 0.6. Winners averaged seven planner calls in both conditions. The online RL row reports successive training windows of eight rollouts per update, with rolling strict success moving from 23.8% to 51.2% and observed winning calls from seven down to four. A held-out result for the final RL policy on those twelve layouts would be needed to compare directly with the SFT rows. [§4][setup] · [Table 4 and §5.4][t4]

## Further Analysis

A queue makes it possible to reduce repeated reasoning when a robot revisits known geometry. Recording the exact action at which execution stopped also gives a learner a defensible boundary for assigning credit. [Algorithm 1][execution] · [§3.4][learn]

**Limitation (author).** The simulator can pause for a visual decision or advance faster than the monitor, while a real gripper keeps moving as frames are processed. [§6][limits]

**Proposed check.** Repeat the same calibrated transfer at real-time pacing and on a physical arm, logging completed visual checks, distance traveled between image capture and rest, task outcome and full episode time. [Timing condition, Eq. 4][monitor]

### Related Papers

- [How ARP separates visual control from task planning](/paper/p/2611.05155/)
- [How SpecRUA prepares visual queries while the robot moves](/paper/p/2612.14929/)
- [How Explicit Intelligence combines a complete plan with wrist feedback](/paper/p/2612.26639/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 움직임을 잘게 끊으면 coding model이 매번 장면을 확인하는 동안 로봇이 기다린다. 긴 스크립트를 한 번에 실행하면 파지가 빗나간 채 빈 그리퍼를 목적지까지 옮길 수 있다.
- **기여.** 느린 planner가 작업 공간을 파악해 여러 동작을 순서대로 예약한다. 별도의 monitor가 각 동작의 완료를 판정하고, 실패하면 계획을 고칠 기회를 준다.
- **핵심 원리.** 실행이 멈춘 지점을 queue-level reinforcement learning의 학습 신호로도 쓴다. 중단을 일으킨 동작에는 페널티를 주고, 로봇이 아직 실행하지 않은 뒷부분은 업데이트에서 제외한다.
- **검증.** MuJoCo의 Panda가 세 원반 하노이 탑을 완성했다. 한 동작씩 명령하면 82회 호출·1,708.7초가 걸렸고, 동기식 큐로 실행하면 planner 5회 호출·시각 확인 92회·전체 304.9초가 걸렸다.
- **한계.** 속도를 제한하지 않은 MuJoCo에서는 시각 판정이 도착하기 전에 끝나는 동작이 많았다. 실물 팔이 계속 움직이는 조건에서 반응과 제동에 걸리는 시간은 후속 검증 대상으로 남는다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

하노이 탑의 세 기둥 중 하나에 크기가 다른 원반 세 개가 쌓여 있다. 원반을 한 번에 하나씩 들어 다른 기둥으로 탑을 옮겨야 하고, 큰 원반은 작은 원반 위에 놓을 수 없다. 가장 짧은 해법도 일곱 번 집어 옮긴다. 집기와 놓기는 반복되지만 원반을 옮길 때마다 각 탑의 높이가 달라진다. Robot-use agent는 새 영상을 보고 접근·파지·들어 올리기를 지시하는 코드를 매번 작성할 수 있다. FlashRUA는 이 과정에서 언제 큰 모델을 다시 불러야 하는지를 다룬다. 이미 확인한 위치는 재사용하고, 다음 동작으로 넘어가도 되는지 감시하는 일은 빠른 별도 controller에 맡긴다. [Planner 입력과 출력, §3.1][interface] · [하노이 과제 설정, §5.1][hanoi]

Slow Planner는 과제 지시, 두 장의 256 × 256 RGB 영상, encoder에서 얻은 end-effector의 위치·자세와 그리퍼 벌림 폭을 받는다. 고정 카메라 화면 가장자리에는 로봇 base 좌표축의 방향이, 손목 카메라 중앙에는 정렬을 돕는 표식이 있다. Planner를 부르는 시점에는 현재 관측과 직전 최대 세 번의 동작 경계 관측을 함께 읽을 수 있다. 손목을 일정 거리 이동했을 때 영상 속 원반의 위치가 얼마나 바뀌었는지 encoder와 짝지어 보면 기둥 중심과 파지 위치의 어긋남을 추정할 수 있다. 원반을 놓을 때의 좌표도 기록해 뒀다가 같은 원반을 다시 집을 때 쓴다. 실행 시 이 좌표의 근거는 영상과 encoder다. 정답 물체 자세, depth map, tactile sensor 측정값은 입력에 포함되지 않는다. [§3.2][calibration] · [관측 조건, §4][setup]

처음에는 action library가 비어 있다. Planner는 한 번 호출될 때 여러 동작을 등록하거나, 이미 등록한 동작에 수치를 넣어 선택할 수 있다. 동작 하나는 encoder로 현재 위치를 확인하며 목표로 이동할 수 있다. 제어기로 내보내는 값은 병진 세 성분과 회전 세 성분, 그리고 그리퍼 명령이다. 영상으로 성공 여부를 판단하는 부분이 동작 밖에 있으므로, 같은 형태의 이동에서 속도 숫자만 다른 경우 하나의 동작에 인수만 바꿔 끼우기 쉽다. Planner는 각 동작과 그 인수, 접근·정렬·유지 등의 단계, 의도를 순서대로 담은 action queue를 보낸다. 중요한 전환점에는 직전과 직후 영상을 비교하는 추가 확인을 요청할 수 있다. 그다음부터 executor는 이 순서와 미리 구한 공간 좌표에 따라 여러 동작을 이어 간다. [동작 라이브러리, §3.2][calibration] · [Algorithm 1][execution]

원반을 들어 올리기 직전의 파지를 예로 들 수 있다. Quick Spotter는 지금 실행하는 동작의 목적, 과제 지시, 최근 실행 기록, 동작 시작·직전·현재의 고정 카메라 영상 세 장, 최신 손목 영상과 말단 변위를 본다. GO를 보내면 같은 동작을 더 진행하고, PASS를 보내면 planner 호출 없이 큐의 다음 항목으로 넘어간다. ABORT는 현재 동작을 멈추고 planner를 다시 부른다. Executor는 별도로 매 제어 step마다 encoder를 읽는다. 손가락이 빈 공간에서 끝까지 닫히면 영상 inference가 도착하기 전에 들어 올리기를 중단할 수 있다. Planner에는 멈춘 영상, 당시 encoder 값, 수행한 step 수, 중단 이유와 아직 실행하지 않은 후속 명령이 돌아간다. 어긋난 파지 좌표를 고치면서 그 파지 위치를 전제로 했던 후속 배치 좌표도 한 번에 고칠 수 있다. 큐가 정상적으로 끝나거나 planner 확인을 미리 예약한 지점에 도달해도 제어권이 돌아온다. [§3.3][monitor] · [Algorithm 1][execution]

### 성공한 실행에 섞인 빈 파지를 어떻게 학습할까

별도 실험에서는 로컬 RoboBrain2.0-7B가 planner 역할을 맡는다. 위치를 무작위로 바꾼 하노이 탑에서 두 카메라와 encoder, 여섯 가지 공통 동작, encoder 기반 중단 규칙을 쓴다. 이 조건의 planner는 외부 시각 Spotter와 영속적인 landmark 기록 없이 실행한다. 먼저 물리 검사를 통과한 교사 trajectory에서 어떤 상태로부터 남은 계획과, 파지 위치가 어긋난 상태를 복구하는 예시를 만든다. 하나의 관측에 두 종류의 정답을 붙인다. 첫 정답은 탁자 높이, 기둥 좌표, 원반의 배치, 남은 이동과 다음 파지 높이다. 둘째 정답은 이 공간 정보와 이동 순서를 기술한 뒤 남은 동작 전체를 큐로 출력한다. 문법에 맞는 동작을 출력해도 높이를 잘못 짚어 원반 두 개를 한꺼번에 들 수 있으므로, 좌표 자체에도 supervision을 주는 것이다. 이 단계의 supervised fine-tuning(SFT)은 1,086개 무작위 seed에서 얻은 기록 20,900개로 vision-language projector와 vision·language network의 low-rank adapter를 함께 학습한다. [§3.4, 식 5–6][learn] · [Algorithm 2][training]

강화학습으로 넘어가면 visual encoder와 projector를 고정한다. 같은 학습 seed에서 현재 policy가 여덟 번 수행한 결과를 비교해 language adapter를 갱신한다. 규칙 위반 없이 완주해야 호출을 아끼고 물리 step을 줄인 데 대한 보너스를 받는다. 중간 진척도, 규칙 위반, 기둥 밖에 놓은 원반, 형식에 맞지 않는 큐도 점수에 반영된다. 예를 들어 접근은 정상적으로 끝났고, 손가락이 빈 공간을 잡아 중단됐으며, 큐에 남은 들어 올리기는 실행되지 않았다고 하자. 접근에는 같은 묶음의 다른 trajectory와 비교한 이번 episode의 advantage를 적용한다. 파지에 해당하는 token은 나중에 다시 집어서 과제 전체를 완수하더라도 음의 업데이트를 받는다. 들어 올리기를 표현한 token은 실제로 움직인 적이 없으므로 policy gradient에서 제외한다. Preemption-Aware Policy GRPO는 이와 같이 실행 기록으로 확인한 경계에서 큐 항목마다 학습 신호를 다르게 준다. [§3.4, 식 7–9][learn]

Hindsight Queue Stitching은 이미 성공한 실행을 더 적은 호출로 완수할 수 있는지 시험한다. 연속한 몇 차례의 명령을 하나로 묶고, 실제 이동하고 멈춘 위치 및 step 수를 실행 기록에 맞춘다. 선택적 가지치기는 새로 묶은 구간 안에서 진척 없이 끝난 차례를 덜어낼 수 있다. 두 구간 사이에서 planner를 깨운 중단 지점은 유지한다. 만들어진 후보는 원래 초기 상태부터 MuJoCo로 다시 실행한다. 최종 접촉과 과제 규칙을 모두 만족한 후보만 원래 성공·실패 trajectory와 함께 학습에 들어간다. Seed 3 실험에서는 의도적으로 끼워 넣은 빈 파지를 남기자 replay가 172번째 step에서 멈췄고, 낭비된 차례를 제거하자 997 step 만에 최종 성공 검사를 통과했다. 원래 실행에는 1,031 step이 들었다. 앞부분을 줄이면 뒷동작이 시작하는 위치까지 바뀔 수 있어서, 명령 목록의 길이만 세어서는 얻을 수 없는 근거다. [§3.4, Algorithm 2][training] · [통제된 replay 사례, §5.4][learnresults]

## 검증 결과

고정 배치 하노이 실험은 MuJoCo 안에서 Franka Panda와 두 손가락 그리퍼를 움직인다. 네모난 원반 세 개의 폭은 각각 6.2, 4.8, 3.4 cm이고 기둥 간격은 18 cm이며, 한 실행의 상한은 제어 1,000 step이다. 아래 각 조건은 빈 라이브러리와 동일한 Gemini-4-Argon Slow Planner로 시작한다. Wakeup은 이 planner를 부른 횟수다. 동작 수는 실제로 실행한 큐 항목의 수로, 동작 하나에 여러 물리 step이 든다. 영상을 확인하는 monitor의 호출은 다시 별도로 센다. Wall time에는 planner의 inference뿐 아니라 동작 실행과 monitor를 기다린 시간까지 포함된다. 성공·실패는 각 행에 보고된 고정 과제 실행의 결과다. [§5.1][hanoi] · [Table 1][t1]

| 하노이 제어 조건 | 결과 | Planner 호출 / 실행 동작 / 물리 step | Planner + 실행·감시 = 전체 소요 시간 |
| --- | --- | --- | --- |
| 호출당 한 동작 | 성공 | 82 / 82 / 964 | 1,575.6 + 133.1 = **1,708.7초** |
| Open-loop 큐 | 실패 | 28 / 120 / 824 | 674.4 + 68.9 = **743.3초** |
| Encoder feedback을 쓰는 큐 | 성공 | 10 / 67 / 925 | 389.0 + 123.5 = **512.5초** |
| Multi-frame 동기식 | 성공 | 5 / 57 / 858 | 186.1 + 118.8 = **304.9초** |
| 비동기식, 시뮬레이션 속도 제한 해제 | 성공 | 5 / 63 / 799 | 241.8 + 33.7 = **275.5초** |

한 번에 한 동작을 요청하면 전체 시간의 92.2%를 planner가 썼다. 짧고 길이가 고정된 동작을 한 번에 예약하자 호출 수는 줄었지만, 위치 오차가 누적됐다. Open-loop 큐는 시각 확인을 24회 수행하는 동안 실행 동작 상한인 120개에 도달해 실패했다. 목표 위치로 이동할 때 encoder feedback과 접촉 확인을 더한 조건은 과제를 완주했다. Multi-frame 동기식 구성의 첫 두 planner 호출은 각각 17 step과 110 step을 실행했다. 뒤의 세 호출은 매번 16개의 동작을 맡아 각각 237, 241, 253 step을 수행했다. 호출 수 82회에서 5회는 16.4배의 차이다. 물리 동작을 수행하고 확인하는 시간까지 합친 전체 시간의 배율은 5.60배다. [Table 1][t1] · [Fig. 2 및 §5.1][dynamics]

동기식 실행은 304.9초 동안 시각 판정 92회를 완료했고, 속도 제한을 푼 실행은 275.5초 동안 완료된 비동기 시각 판정이 한 번이었다. 후자의 짧은 동작은 실제 시간으로 150–300 ms면 끝나는 경우가 많아 약 600 ms 걸리는 시각 inference가 돌아오는 시점에는 이미 다음 동작으로 넘어가 있었다. 이 조건은 그리퍼가 수렴하면 일찍 종료하게 하고 마지막 여섯 번의 원반 이동을 한 큐에 넣는 변경도 포함한다. 실행·감시 33.7초에 planner 241.8초를 더해야 275.5초가 된다. 이 행은 가속된 MuJoCo가 큐를 처리한 속도를 보여준다. 실물 팔이 움직일 때는 영상에서 목표나 위험을 알아볼 수 있는 시점부터 촬영·추론·명령 전달·실제 제동까지 끝낼 시간이 확보돼야 한다. 논문의 ‘0 ms’ 접촉 반사는 encoder를 확인하는 경로에 모델 응답 대기를 추가하지 않는다는 뜻이다. 실제 하드웨어의 제동 시간은 별도 측정이 필요하다. [§3.3][monitor] · [Table 1][t1] · [§6의 한계][limits]

{% assign intervals = page.figures[1] %}{% include paper-figure.html figure=intervals lang="ko" %}

과제의 길이에 따라 준비 비용을 회수할 기회가 달랐다. Table 2는 LIBERO-10과 RoboSuite 1.4.1에서 고른 다섯 과제에 같은 planner, RGB·encoder 입력과 과제별 예산을 적용했다. 기준 방법은 여덟 step마다 새 동작을 생성한다. 두 캔을 바구니에 담는 LIBERO 과제에서는 첫 캔을 넣을 때 구한 바구니 중심을 둘째 캔을 옮길 때 다시 쓸 수 있었다. 호출은 46회에서 13회, 시간은 971.0초에서 431.4초로 줄었다. RoboSuite의 사각 너트 조립은 두 방법 모두 성공했고 호출도 17회에서 10회로 줄었지만, 전체 시간은 344.8초에서 359.5초로 늘었다. ToolHang에서는 두 방법 모두 500 step 안에 완료하지 못했다. 이 실패까지 합치면 양쪽 모두 다섯 과제 중 네 개를 풀었고, 과제당 평균 호출은 36.0회에서 13.0회, 평균 시간은 800.4초에서 375.5초로 바뀌었다. [§5.2 및 Table 2][t2]

Table 3은 큐 길이를 1로 고정해 동작 중간에 시각 판정을 받는 효과를 살폈다. LIBERO-Spatial 열 과제에서 과제당 초기 상태 하나, 400-step 예산과 GPT-6.2-Astra planner를 사용했다. 여덟 step마다 새로 계획하는 기준 방법은 2/10을 풀었다. 동작 라이브러리와 planner 대화 이력을 유지하면서 고정된 열두 step마다 멈추는 clock-only는 5/10, 과제당 평균 337.9초였다. 로컬 monitor에 이진 시각 판정 GO/STOP을 맡기자 같은 다섯 과제와 탁자 중앙의 그릇을 집는 과제까지 풀어 6/10, 평균 427.0초가 됐다. 클라우드 monitor는 성공한 과제 조합이 달랐고 5/10, 평균 821.7초였다. 판정을 기다리는 동안 시뮬레이터를 멈춘 조건에서 monitor 한 번의 평균 지연은 로컬 0.70초, 클라우드 7.42초였다. 전체 episode의 평균 시간은 clock-only가 가장 짧았다. [§4][setup] · [Table 3 및 §5.3][t3]

Table 4는 planner를 7B 모델로 바꾸고 평가 분포도 바꾼다. 학습에서 제외한 하노이 배치 열두 개에서는 탁자와 원반 높이, 받침 위치, 시작·목표 기둥이 달라진다. 평가기는 원반 두 개를 함께 드는 등의 규칙 위반, 마지막에 받침과 원반끼리 접촉하는지, 탑이 똑바로 서 있는지, 그리퍼가 물러나고 다섯 step 동안 안정적으로 유지되는지를 확인한다. 기본 7B 모델은 0/12였다. SFT 뒤에는 greedy decoding에서 6/12, temperature 0.6의 sampling에서 8/12가 엄격한 성공 판정을 받았다. 성공한 시도의 planner 호출은 두 조건 모두 평균 일곱 번이었다. 맨 아래 online RL 행은 업데이트당 여덟 번 수행한 학습 rollout을 연속 구간으로 집계한 것이다. 이 구간의 엄격한 성공률은 23.8%에서 51.2%로, 관측된 성공 시도의 호출 수는 일곱 번에서 네 번으로 바뀌었다. SFT와 직접 비교하려면 학습을 마친 RL policy를 같은 미사용 배치 열두 개에서 다시 평가한 값이 필요하다. [§4][setup] · [Table 4 및 §5.4][t4]

## 추가 분석

여러 번 방문할 장소의 좌표를 초반에 맞춰 두면 planner가 같은 기하 문제를 다시 푸는 횟수를 줄일 수 있다. 어느 동작에서 실행이 멈췄는지 남기는 기록은 복구뿐 아니라 실행한 동작에만 학습 신호를 줄 때도 쓰인다. [Algorithm 1][execution] · [§3.4][learn]

**한계(저자).** 시뮬레이터는 시각 판정이 나올 때까지 멈추거나 monitor보다 빠르게 시간을 흘려보낼 수 있다. 실물 그리퍼는 영상이 처리되는 중에도 움직인다. [§6][limits]

**확인 제안.** 같은 좌표를 사용한 원반 이동을 실시간 속도의 시뮬레이터와 실물 팔에서 반복하고, 완료된 시각 판정 수, 촬영부터 정지까지 이동한 거리, 성공 여부와 전체 소요 시간을 함께 기록하면 실제 제동 여유를 판단할 수 있다. [식 4의 시간 조건][monitor]

[interface]: https://arxiv.org/html/2612.13580v3#S3.SS1
[calibration]: https://arxiv.org/html/2612.13580v3#S3.SS2
[monitor]: https://arxiv.org/html/2612.13580v3#S3.SS3
[execution]: https://arxiv.org/html/2612.13580v3#alg1
[learn]: https://arxiv.org/html/2612.13580v3#S3.SS4
[training]: https://arxiv.org/html/2612.13580v3#alg2
[setup]: https://arxiv.org/html/2612.13580v3#S4
[hanoi]: https://arxiv.org/html/2612.13580v3#S5.SS1
[t1]: https://arxiv.org/html/2612.13580v3#S5.T1
[dynamics]: https://arxiv.org/html/2612.13580v3#S5.F2
[t2]: https://arxiv.org/html/2612.13580v3#S5.T2
[t3]: https://arxiv.org/html/2612.13580v3#S5.T3
[learnresults]: https://arxiv.org/html/2612.13580v3#S5.SS4
[t4]: https://arxiv.org/html/2612.13580v3#S5.T4
[limits]: https://arxiv.org/html/2612.13580v3#S6

### 관련 논문

- [ARP가 시각 제어와 과제 계획의 주기를 분리하는 방식](/paper/p/2611.05155/)
- [SpecRUA가 로봇이 움직이는 동안 시각 질의를 준비하는 방법](/paper/p/2612.14929/)
- [Explicit Intelligence가 전체 계획과 손목 피드백을 결합하는 방법](/paper/p/2612.26639/)
