---
layout: paper-brief
nav_exclude: true
section: paper
title: "REGAIN: Understanding Failure Handling in Robot Foundation Models"
description: "REGAIN follows robot failures through recovery and handoff. In simulation, the original policy finished only 73 of 193 tasks handed back by GPT-6 Astra."
paper_id: arxiv:2612.43849
permalink: /paper/p/2612.43849/
comment_id: paper-2612.43849
date: '2026-12-29'
published_on: '2026-12-27'
language: en
comments: true
authors: ["Jiajun Liu", "Yifan Chen", "Mingkang Zhang", "Yangming Xiong", "Heyang Li", "Chenyu Zhang", "Haozhe Lou", "Weili Fu", "Chuxi Xu", "Liu Cao", "Ruoqu Chen", "Sicheng He", "Jinyi Bai", "Caiyun Liu", "Yiming Li", "Mengdi Xu"]
affiliations: ["Tsinghua University", "Renmin University of China", "Peking University", "Shanghai Qizhi Institute"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.43849v1
aliases: ["REGAIN"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.43849v1
  - label: Project
    url: https://regain-robotics.github.io/
summary: "Of 248 local repairs by GPT-6 Astra in simulation, 55 finished the task and the original policy completed 73 of the remaining 193. In a separate RoboTwin test, Spotter with Astra saved eight failed runs and spoiled four successful ones."
summary_ko: "시뮬레이션에서 GPT-6 Astra가 문제를 바로잡은 248건 중 55건은 그 자리에서 task가 끝났고, 원래 policy가 이어서 마친 건 나머지 193건 중 73건이었다. 별도 RoboTwin 실험에서 Spotter와 Astra를 함께 쓰면 실패하던 8건을 살리는 대신 성공하던 4건을 놓쳤다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, topic.agentic-robotics, contribution.benchmark, contribution.dataset, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.taxonomy, modelscope.foundation-model, goal.robustness]
featured_tags: [contribution.benchmark, topic.failure-detection, agent.failure-recovery, statistics.paired-trials, modelname.pi0-5]
conditions:
  - label: "REGAIN records · 3,368 original failures plus 9,000 variants · nine policies, 38 tasks"
    source: "§III, Figs. 2–3, Appendix A, Tables A.1–A.4, F.1"
    tags: [resourcerole.introduced, evalenv.simulation, bench.maniskill3, bench.robotwin-2-0, bench.robodojo, armcount.single-arm, armcount.bimanual, family.vla, family.wam, datasource.simulation-data, collectionmethod.policy-rollouts, collectionmethod.human-annotation, collectionmethod.teleoperation, collectionmethod.scripted-collection, dataunit.trajectory, alignment.paired, annotation.language-instruction, annotation.success-label, split.episode-split, split.scene-split, evalcoverage.multi-embodiment-evaluation]
  - label: "ManiSkill · simulated Franka · 20 Hz pose deltas and gripper commands"
    source: "Appendix F.B, Tables F.1–F.3"
    tags: [evalenv.simulation, bench.maniskill3, sim.physx, family.vla, family.wam, modelname.pi0-5, modelname.pi0-fast, armcount.single-arm, action.cartesian-delta, action.gripper-command, task.insertion, task.pick-and-place, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboTwin · source-policy rollouts with placement, handover and tool use"
    source: "Appendix F.B, Tables F.1 and F.4–F.7"
    tags: [evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modelname.pi0-5, modelname.pi0-fast, family.vla, family.wam, action.gripper-command, action.joint-position, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, task.handover, task.tool-use, task.button-pressing, task.pick-and-place, metric.success-rate]
  - label: "RoboLab · DROID-pretrained source policies · five zero-shot tasks"
    source: "Appendix F.B, Tables F.1, F.8–F.9"
    tags: [evalenv.simulation, armcount.single-arm, family.vla, family.wam, modelname.pi0-5, modelname.pi0-fast, modelname.cosmos, datasetname.droid, exposure.zero-shot, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo · simulated dual-arm ARX-X5 at 25 Hz · excluded from the Track 2 test"
    source: "Tables A.1, F.1, F.10–F.11, Appendix F.B"
    tags: [evalenv.simulation, bench.robodojo, armcount.bimanual, family.vla, family.wam, modelname.pi0-5, task.pouring, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, cameraview.multi-view, metric.policy-frequency, metric.success-rate]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Track 1 · streaming alarms and query latency on 1,500 recorded sequences"
    source: "§IV-A, Eq. 2, Table II and Appendix B, Tables B.1–B.3"
    tags: [evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, family.vlm, modelname.qwen3-vl, role.verifier, robust.visual-shift, exposure.out-of-distribution, metric.latency, probe.matched-baseline, probe.error-analysis]
  - label: "Track 2 · source continuation and retract-and-retry on 750 replayed states"
    source: "§IV-B, Fig. 4, Table A.1, Appendix C"
    tags: [methodrole.baseline, evalenv.simulation, bench.maniskill3, bench.robotwin-2-0, protocol.closed-loop-rollout, exposure.held-out, robust.visual-shift, robust.recovery-trial, probe.matched-baseline, metric.recovery-rate, metric.success-rate]
  - label: "Track 2 · Recovery-SFT trained on corrective trajectories"
    source: "§IV-B, Appendix A.F, Appendix C.B, Fig. 4"
    tags: [methodrole.baseline, evalenv.simulation, learning.supervised-learning, trainstage.fine-tuning, dataunit.trajectory, modality.language, robust.recovery-trial, metric.recovery-rate, metric.success-rate]
  - label: "Track 2 · GPT-6 Astra with RoboProbe tools · paused and running physics in 21 time-sensitive cases"
    source: "§V-B, Fig. 4, Appendix C.B, Fig. D.1"
    tags: [methodrole.baseline, evalenv.simulation, family.vlm, agent.tool-use, agent.failure-recovery, protocol.closed-loop-rollout, robust.recovery-trial, probe.controlled-ablation, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Track 2 · AgentChord motion programs"
    source: "§IV-B, Fig. 4, Appendix C.B"
    tags: [methodrole.baseline, evalenv.simulation, agent.code-generation, agent.failure-recovery, annotation.segmentation-mask, protocol.closed-loop-rollout, robust.recovery-trial, metric.recovery-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "Track 3 · paired online interventions with each system’s own OFF baseline"
    source: "§IV-C, Eq. 3, Table IV, Appendix D"
    tags: [evalenv.simulation, bench.maniskill3, bench.robotwin-2-0, agent.failure-recovery, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, probe.counterfactual-test, probe.matched-baseline, metric.success-rate]
  - label: "Franka · single arm at 15 Hz with π0.5 · four tasks and two external cameras"
    source: "Table V, Fig. 5, Appendix E.A–B, Tables E.1–E.2, Fig. E.1"
    tags: [evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, family.vla, modelname.pi0-5, cameraview.multi-view, modality.language, task.pouring, task.button-pressing, task.regrasping, task.pick-and-place, robust.recovery-trial, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.policy-frequency, metric.recovery-rate, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Franka · dual arms at 10 Hz with π0.5 · four tasks and one external camera"
    source: "Table V, Fig. 5, Appendix E.A–C, Tables E.1–E.2"
    tags: [evalenv.real-robot, armcount.bimanual, embodiment.fixed-base-arm, family.vla, modelname.pi0-5, cameraview.multi-view, modality.language, task.grasping, task.handover, task.insertion, robust.recovery-trial, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.policy-frequency, metric.recovery-rate, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Physical recovery with GPT-6 Astra · three calibrated views · 15 trials per task"
    source: "Table V, Appendix E.B, Table E.2, Fig. E.1"
    tags: [evalenv.real-robot, armcount.single-arm, armcount.bimanual, agent.failure-recovery, family.vlm, cameraview.multi-view, protocol.closed-loop-rollout, protocol.manual-rating, robust.recovery-trial, metric.success-rate, metric.recovery-rate]
  - label: "Monitor rankings on 100 recorded Franka rollouts with equal weight per arm setup"
    source: "§V-D, Tables E.3–E.4"
    tags: [evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, armcount.single-arm, armcount.bimanual, family.vla, modelname.pi0-5, role.verifier, dataunit.episode, probe.re-evaluation]
figures:
  - image: /paper/p/2612.43849/images/regain-protocol.png
    alt:
      en: "REGAIN forks a failed bread placement into two continuations and diagrams three experiments below."
      ko: "빵을 옮기다 놓친 장면에서 두 갈래로 이어지는 trajectory와 그 아래 세 가지 평가 절차."
    caption:
      en: "At the top, both continuations start where the bread slips. Across the bottom, read the first alarm against the orange line, check the shoe’s position, then compare two endings of the block transfer."
      ko: "위에서는 빵이 미끄러진 지점에서 두 trajectory가 갈라진다. 아래 왼쪽부터 첫 경보와 주황색 기준선의 간격, 신발이 놓인 위치, 블록을 주고받는 두 실행의 결말을 본다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.43849v1#page=4
  - image: /paper/p/2612.43849/images/regain-franka-handoffs.png
    alt:
      en: "Four frames each for a tipped cup, a tilted plate and a misaligned flower on physical Franka robots."
      ko: "실물 Franka가 넘어진 컵과 기울어진 접시, 위치가 어긋난 꽃을 다루는 과정을 네 장면씩 보여준다."
    caption:
      en: "Read across the first two rows. The gripper holds the object when Astra returns control in column three. Only the plate reaches its target in column four. Times start at the first frame of each row."
      ko: "위 두 행의 세 번째 열에서 Astra가 제어권을 넘길 때 gripper는 물체를 잡고 있다. 네 번째 열에서 목표에 도달한 물체는 접시뿐이다. 시각은 행마다 첫 장면부터 센다."
    locator: "Fig. E.1 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.43849v1#page=16
  - image: /paper/p/2612.43849/images/regain-repair-rates.png
    alt:
      en: "Stage success rates of seven recovery methods grouped by the capability required."
      ko: "복구에 필요한 능력에 따라 일곱 방법의 stage success rate를 정리한 표."
    caption:
      en: "The n column counts cases in each overlapping group. In the Astra column, the timely intervention row lets physics run during inference. The overall row pauses it. FailSafe includes eight technical holds in its denominator."
      ko: "n은 각 행에 속하는 사례 수이며 같은 사례가 여러 행에 들어간다. Astra 열에서 timely intervention 행은 inference 중에도 물리가 진행되고, 전체 행은 멈춘다. FailSafe의 분모에는 기술 문제로 보류된 8건도 들어간다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.43849v1#page=5
  - image: /paper/p/2612.43849/images/regain-after-repair.png
    alt:
      en: "Flow diagram splitting 248 repairs into 55 immediate completions, 73 later completions and 120 failures."
      ko: "248건의 복구가 즉시 완료 55건, 이후 완료 73건, 실패 120건으로 나뉘는 흐름도."
    caption:
      en: "Follow the lower band. The original policy still had work to do in 193 cases. Its 73 completions exclude the 55 cases already finished by Astra."
      ko: "아래쪽 띠를 따라가면 원래 policy가 이어서 할 일이 남은 193건이 보인다. 이 중 완료한 73건에는 Astra가 이미 끝낸 55건이 들어가지 않는다."
    locator: "Fig. D.1 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.43849v1#page=14
---

## At a Glance

- **Problem.** A robot can pick a fallen cup back up and still fail to stack it. A recovery score alone misses what happens after the original policy takes over again.
- **Contribution.** REGAIN evaluates when a monitor raises the alarm, whether a second policy can repair the failed step and how many more tasks the robot finishes with intervention enabled.
- **Novelty.** Each record pairs a policy’s failed continuation with a verified correction from the same simulated state. A separate online test counts successes lost as well as failures rescued.
- **Evidence.** GPT-6 Astra repaired 248 of 750 simulated cases. Of the 193 repairs that left work for the original policy, 73 led to completion.
- **Limitation.** Every failure in the collection admits a demonstrated solution. The physical trials test monitoring and local recovery, leaving the net effect of online intervention on hardware open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### The cup is back in the gripper. Who finishes the stack?

A single Franka arm has to stack a red cup on a blue one. At the start of the clip the red cup lies on its side. GPT-6 Astra gets three calibrated camera views and takes over the arm. The frame at 200 seconds shows a new grasp. At 528 seconds the gripper holds the red cup upright and Astra returns control to π₀.₅. This transfer of control is the **handoff**. At 564 seconds the red cup is upside down on the table and the stack has failed. [Table E.1 and Appendix E.B](https://arxiv.org/pdf/2612.43849v1#page=15) · [Fig. E.1](https://arxiv.org/pdf/2612.43849v1#page=16)

In the next row, the same arm starts with a tilted plate. Astra regrips it at 31 seconds and hands control back at 77 seconds. At 93 seconds π₀.₅ has placed the plate with the cake on the white target. Human reviewers score the repair and the task separately. Both trials pass the grasp check, and only the plate placement fulfills the instruction. The reviewers also check the model’s own verdict. In a separate flower trial Astra declared success and the reviewers rejected the placement. [Fig. 5c](https://arxiv.org/pdf/2612.43849v1#page=6) · [Appendix E.B](https://arxiv.org/pdf/2612.43849v1#page=15)

{% assign handoff = page.figures[1] %}
{% include paper-figure.html figure=handoff lang="en" %}

The source policy, the one originally driving the arm, runs at 15 Hz with two external cameras and a wrist camera. To test another response to a failure, an operator picks a frame from the failed run, restores the joint positions and gripper opening, and lines up the objects by hand. One condition resumes π₀.₅ with its original instruction. The other gives Astra a chance to correct the scene. The frame can fall after the first visible error, and the reset is approximate. That makes it hard to ask what two policies would do from exactly the same state. [§V-D](https://arxiv.org/pdf/2612.43849v1#page=6) · [Appendix E.A](https://arxiv.org/pdf/2612.43849v1#page=15)

### Building a second ending for the same failure

Consider the simulated RoboTwin handover. The left arm has to pass a red block to the right arm, which must put it on a blue pad. The block starts falling before the right gripper secures it. Looking only at the fallen block loses an important distinction. The left fingers could have opened early, or the block could have slipped through fingers still holding it. An annotator reviews all camera views and recorded robot states, marks the earliest visible error affecting the task and assigns one failure type. A lead reviewer checks the label. REGAIN distinguishes 11 failure types and seven recovery capabilities. Fixing one error can require several capabilities, including aligning the receiving fingers and coordinating the release. [Fig. A.1 and Appendix A.B–D](https://arxiv.org/pdf/2612.43849v1#page=10) · [Table F.4](https://arxiv.org/pdf/2612.43849v1#page=19)

From that point the record branches. The authors keep the failed continuation, replay the shared history and have a controller, a policy trained by reinforcement learning or a human operator try a correction. Regaining the grasp meets the local goal. A valid reference also has to leave the block on the pad. Even the order of events can be part of the saved state. On RoboLab, restoring two objects to their final positions cannot tell the evaluator whether the banana entered the bowl before the cube. The authors also restore the time each object first entered the bowl. [Eq. 1](https://arxiv.org/pdf/2612.43849v1#page=3) · [Appendix C.A](https://arxiv.org/pdf/2612.43849v1#page=13)

Nine source policies produced failures across 38 tasks in ManiSkill, RoboTwin, RoboLab and RoboDojo. The 12,368 records include 3,368 original failures and 9,000 changes of background, robot embodiment or both. Related variants and corrections stay in one split so a training example cannot reveal the solution to a test case. The recovery test gives equal weight to 500 held-out originals and 250 replays of some of them against a new background. All 750 come from the first three simulators. [Appendix A.F](https://arxiv.org/pdf/2612.43849v1#page=10) · [Table A.1](https://arxiv.org/pdf/2612.43849v1#page=11)

### What each track holds fixed

1. **Detection.** A monitor sees only the observations and allowed policy signals so far. It can sample the elapsed history or concentrate on a recent window. Its first alarm takes the timestamp of the last input frame. The robot may keep moving while the answer is computed, so the authors time the query separately. On a failed run, an alarm at the annotated onset earns one, an alarm 15 seconds early or late earns half, and a miss earns zero. Time-weighted accuracy (TWA) gives 75% weight to the mean of those scores and 25% to the share of successful runs left unflagged. [Eq. 2](https://arxiv.org/pdf/2612.43849v1#page=3)
2. **Stage recovery.** Every method starts at the reviewed error with the same control budget. An independent evaluator requires the local goal to hold for 0.2 continuous seconds of simulation time. Inputs differ. Recovery-SFT learns from corrective trajectories with the original instruction and no explicit stage goal. Astra gets calibrated RGB, proprioception and RoboProbe motion tools. Some RoboTwin and RoboLab prompts specify the stage goal. Neither Astra nor AgentChord gets ground-truth object poses or the simulator’s success test. [§IV-B](https://arxiv.org/pdf/2612.43849v1#page=3) · [Appendix C.B](https://arxiv.org/pdf/2612.43849v1#page=13)
3. **Online rescue.** The two runs now share an initial scene and policy seed. OFF leaves the system’s usual policy in charge. ON lets an alarm change the actions or who controls the robot. Intervention starts from the state the robot has actually reached by then. Corrections and retries use up the original task budget. A pair counts as a rescue if only ON succeeds and a harm if only OFF succeeds. [§IV-C and Eq. 3](https://arxiv.org/pdf/2612.43849v1#page=3)

## What the Benchmark Reveals

### A monitor can catch more failures and get a lower score

On 750 failed and 750 successful recordings, Qwen3-VL-8B saw at most 15 frames per query. With the whole video available it flagged 451 failures and 240 successes. Repeatedly sampling the history and stopping at the first positive raised those counts to 632 and 556. The extra false alarms outweighed the extra detections, cutting balanced episode accuracy from 64.07% to 55.07%. Requiring two consecutive positives removed 126 false alarms at the cost of 77 missed detections. [Table B.1](https://arxiv.org/pdf/2612.43849v1#page=12)

Timing further separates monitors with similar recall. Robo-Dopamine caught 95.07% of failures and LLaVA-OV-7B FailSafe caught 94.80%. Their first alarms landed within ten seconds of onset on 50.40% and 71.33% of all failures respectively. Sampling frames from the entire history available so far gave GPT-6.1 Sol the highest balanced accuracy at 85.33%, yet a query took 5.46 seconds on average. Even a well-timed input frame can lead to a late intervention. [Table II](https://arxiv.org/pdf/2612.43849v1#page=4) · [Table B.3](https://arxiv.org/pdf/2612.43849v1#page=12)

### Would the source policy have fixed it anyway?

Starting again at the reviewed state, the source policy repaired 100 of 750 cases. Astra missed 39 of those 100 and repaired 187 that the source missed. That leaves 61 shared repairs and 248 for Astra overall. The 187 tell us where switching could help, while the 39 identify cases where a new query to the original policy worked better. This comparison supplies the failure state to both methods. The monitor still has to find it during an actual run. [§V-B](https://arxiv.org/pdf/2612.43849v1#page=5)

{% assign repairs = page.figures[2] %}
{% include paper-figure.html figure=repairs lang="en" %}

For the overall Astra score of 33.1%, the simulator waited while the model reasoned. On the same 21 time-sensitive cases, Astra repaired eight with physics paused and zero with physics running. The zero appears in the timely intervention row. On a physical dual-arm Franka, a tennis ball escaped reach in 0.6 seconds in the illustrated trial. Astra and π₀.₅ each went 0 for 15 from moving-ball failures, even though π₀.₅ finished 19 of 25 trials starting normally. Those two starting conditions measure different skills. [Fig. 4](https://arxiv.org/pdf/2612.43849v1#page=5) · [Fig. 5d](https://arxiv.org/pdf/2612.43849v1#page=6) · [Tables E.1–E.2](https://arxiv.org/pdf/2612.43849v1#page=15)

### Who finished the 248 repairs?

Astra had already finished 55 tasks when its turn ended. The source policy completed 73 of the 193 tasks that still required action. That gives 37.8% after handoff, or 128 of 248 (51.6%) if we ask how often a local repair ended in success by either route. In this experiment the source policy kept its entire remaining budget after the repair. That rules out one explanation for the 120 failures. Time spent on the repair never shortened the next attempt. The authors suggest that the repaired states may be unfamiliar to the source policy. The counts alone cannot identify the cause. [§V-C](https://arxiv.org/pdf/2612.43849v1#page=5) · [Fig. D.1 and Appendix D.D](https://arxiv.org/pdf/2612.43849v1#page=14)

{% assign outcomes = page.figures[3] %}
{% include paper-figure.html figure=outcomes lang="en" %}

### What changed when intervention was available from the start?

In the online test, Spotter calls Astra to check the alarm and attempt a repair. The denominator now includes every valid pair, even when the original run succeeds. Subtract harms from rescues and divide by that row’s pair count to get the change in task success rate. Each system supplies its own OFF run. [§IV-C](https://arxiv.org/pdf/2612.43849v1#page=3) · [Table IV](https://arxiv.org/pdf/2612.43849v1#page=5)

| Simulation and system | Pairs | Completed OFF → ON | Rescues / harms | Change |
| --- | ---: | ---: | ---: | ---: |
| RoboTwin · Spotter with Astra | 172 | 98 → 102 | 8 / 4 | +2.3 pp |
| RoboTwin · BGR | 172 | 110 → 103 | 4 / 11 | −4.1 pp |
| ManiSkill · BGR | 82 | 34 → 16 | 3 / 21 | −22.0 pp |
| RoboLab · BGR | 100 | 47 → 47 | 3 / 3 | 0.0 pp |

For Spotter, 94 pairs succeeded both ways and 66 failed both ways, by my calculation. The other twelve outcomes changed, leaving four extra completions. BGR finishes one more RoboTwin task with intervention enabled than Spotter does, yet loses seven relative to its own starting point. Ranking the two ON totals would reverse the conclusion about the benefit of intervening. The denominator also differs from [ReSET’s 66 pairs of LIBERO-10 trials testing DeepSeek intervention](/paper/p/2612.24820/). Those trials condition on an alarm, while REGAIN pairs the runs before anyone knows whether one will fire.

An alternative to changing policies is to ask the same one again. At 40 matched BGR alarms on RoboTwin, the source policy finished 22 tasks and Recovery-SFT finished 11. In two of the four rescues by a separate recoverer, discarding the rest of the pending action sequence and asking the original policy for a fresh plan also worked. A controller can get past a stall or a reach that fell short without changing models. [§I](https://arxiv.org/pdf/2612.43849v1#page=2) · [§V-C](https://arxiv.org/pdf/2612.43849v1#page=5)

### What carried over to the Franka arms?

On 61 single-arm and 39 dual-arm recordings, the authors ranked 12 monitors by TWA, weighting the two setups equally. Spearman rank correlation with the 1,000 clean simulation runs was 0.699. Restricting simulation to 253 π₀.₅ runs raised it to 0.755. The hardware set includes validation episodes. In separate physical recovery trials, the dual arms shared a 10 Hz π₀.₅ policy with one external camera and one camera per wrist. Each of the eight tasks had 15 attempts per method. [Tables E.3–E.4](https://arxiv.org/pdf/2612.43849v1#page=16) · [Table V](https://arxiv.org/pdf/2612.43849v1#page=5)

| Physical stage recovery | Resume π₀.₅ | Astra | What the failures required |
| --- | ---: | ---: | --- |
| Single arm · stack cups | 2/15 | 10/15 | Realign the grasp, retrieve the dropped cup or right a tipped cup |
| Single arm · press button | 10/15 | 11/15 | Press deeper or recenter |
| Dual arms · lift pot | 0/15 | 13/15 | Lift both sides together |
| Dual arms · bottle handoff | 5/15 | 0/15 | Secure the bottle before release or recover from a box collision |

The extra button repair comes entirely from shallow presses, up from 4/5 to 5/5. Off-center presses stay at 6/10. Both pot lifting and bottle transfer require two arms, yet moving together and waiting for the other gripper to close favor different policies here. The cup count includes three repairs in five tipped-cup trials for Astra. It tells us how often that step worked, leaving open how often π₀.₅ completed the stack. [Table E.2](https://arxiv.org/pdf/2612.43849v1#page=15) · [Appendix E.C](https://arxiv.org/pdf/2612.43849v1#page=16)

## Further Analysis

For a robot that can retry, I would keep REGAIN’s separate records of the alarm state, the handoff state and the final outcome. That makes a recovered grasp visible even when the next placement fails.

**Limitation (authors).** Requiring a successful corrective reference leaves open when to stop and ask for help, and the physical tests leave the net effect of online intervention across robots unresolved. [§VI](https://arxiv.org/pdf/2612.43849v1#page=6)

**Proposed check.** Start from matched tipped cups and return control either as soon as the grasp is secure or once the cup is aligned above the blue one. Give both branches the same total time and count completed stacks over all starts, including failures before handoff.

### Related Papers

- [WAM-Guard assesses failure risk at the sixteenth LIBERO policy call without changing the robot’s actions](/paper/p/2612.38068/)
- [RoboProbe lets Astra choose gripper targets from the start of a RoboDojo trial](/paper/p/2609.24170/)
- [WEDex compares the model’s completion claim with a human verdict on a robot with two five-finger hands](/paper/p/2612.40532/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 넘어진 컵을 다시 잡아도 쌓는 데 실패할 수 있다. 복구한 횟수만 세면 원래 policy가 제어권을 되찾은 뒤의 결과를 놓친다.
- **기여.** REGAIN은 첫 경보가 울린 시점, 실패한 단계의 복구 여부, 개입을 허용했을 때 끝까지 마친 task 수의 변화를 따로 평가한다.
- **Novelty.** 같은 시뮬레이션 상태에서 출발한 실패 trajectory와 검증된 교정 trajectory를 짝짓는다. 별도의 online 실험에서는 개입으로 살린 실패와 잃은 성공을 함께 센다.
- **검증.** 시뮬레이션에서 GPT-6 Astra가 750건 중 248건을 복구했다. 이 중 원래 policy가 이어서 할 일이 남은 193건에서는 73건을 끝까지 마쳤다.
- **한계.** 수록한 실패에는 모두 성공한 교정 시범이 있다. 실물에서는 실패 감지와 해당 단계의 복구를 시험했고, online 개입이 최종 성공을 얼마나 늘리는지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 컵을 다시 잡았다. 쌓기는 누가 마칠까?

Franka 팔 하나로 빨간 컵을 파란 컵 위에 쌓아야 한다. 영상이 시작될 때 빨간 컵은 옆으로 누워 있다. GPT-6 Astra가 calibration을 마친 카메라 세 대의 영상을 받아 팔을 움직인다. 200초 장면에서는 gripper가 컵을 다시 잡는다. 528초에 컵을 똑바로 세워 쥔 채로 Astra가 π₀.₅에 제어권을 돌려준다. 이렇게 제어권을 넘기는 순간을 **handoff**라고 한다. 564초 장면에서 빨간 컵은 테이블 위에 거꾸로 놓여 있고 쌓기는 실패했다. [Table E.1과 Appendix E.B](https://arxiv.org/pdf/2612.43849v1#page=15) · [Fig. E.1](https://arxiv.org/pdf/2612.43849v1#page=16)

바로 아래 행에서는 같은 팔이 기울어진 접시를 다룬다. Astra가 31초에 접시를 다시 잡고 77초에 제어권을 돌려준다. 93초에 π₀.₅가 케이크를 올린 접시를 흰색 영역에 내려놓는다. 판정자는 컵과 접시를 다시 잡은 동작을 모두 해당 단계의 복구로 인정한다. 처음 지시한 일까지 완료한 것은 접시를 옮긴 경우뿐이다. 모델의 완료 선언도 사람이 따로 확인한다. 별도의 꽃꽂이 실험에서 Astra는 성공했다고 보고했지만 판정자는 꽃을 제대로 꽂지 못했다고 봤다. [Fig. 5c](https://arxiv.org/pdf/2612.43849v1#page=6) · [Appendix E.B](https://arxiv.org/pdf/2612.43849v1#page=15)

{% assign handoff = page.figures[1] %}
{% include paper-figure.html figure=handoff lang="ko" %}

처음부터 팔을 움직이던 모델을 source policy라고 한다. 이 단팔 실험의 source policy는 외부 카메라 두 대와 손목 카메라 한 대를 쓰며 15 Hz로 동작한다. 실패한 뒤 다른 대응을 시험하려면 실험자가 실패 영상에서 한 장면을 고른다. 기록한 관절 위치와 gripper가 벌어진 폭을 복원하고 물체의 위치도 손으로 맞춘다. 한쪽에서는 처음 지시 그대로 π₀.₅를 다시 실행하고 다른 쪽에서는 Astra에 복구를 맡긴다. 선택한 장면은 눈에 보이는 첫 오류보다 늦을 수 있고, 물체를 정확히 같은 자리에 놓기도 어렵다. 두 policy가 완전히 같은 상태에서 무엇을 할지 알려면 이 차이를 줄여야 한다. [§V-D](https://arxiv.org/pdf/2612.43849v1#page=6) · [Appendix E.A](https://arxiv.org/pdf/2612.43849v1#page=15)

### 같은 실패에서 두 가지 결말을 만드는 법

RoboTwin 시뮬레이션에서 왼팔이 빨간 블록을 오른팔에 건네고 오른팔은 블록을 파란 패드 위에 올려야 한다. 오른쪽 gripper가 단단히 쥐기도 전에 블록이 떨어지기 시작한다. 바닥에 놓인 블록만 보면 왼쪽 손가락이 너무 일찍 열렸는지, 쥐고 있는 동안 블록이 미끄러졌는지 알기 어렵다. 주석 담당자는 모든 카메라 영상과 로봇 상태 기록을 보고 과제 진행에 영향을 준 첫 오류의 시점을 표시한다. 실패 유형 11개 중 한 가지를 고르면 검토 책임자가 확인한다. 복구에 필요한 능력은 일곱 가지 중 해당하는 것을 모두 표시한다. 오류 하나를 고치려면 받는 쪽 손가락을 블록에 맞추고 건네는 쪽이 놓는 시점도 맞추는 등 여러 능력이 필요할 수 있다. [Fig. A.1과 Appendix A.B–D](https://arxiv.org/pdf/2612.43849v1#page=10) · [Table F.4](https://arxiv.org/pdf/2612.43849v1#page=19)

여기서 기록이 두 갈래로 나뉜다. 저자들은 원래 실패로 끝난 동작을 보존한다. 오류 시점까지 같은 동작을 재생한 뒤 controller, reinforcement learning으로 학습한 expert 또는 원격 조작자가 문제를 고쳐 본다. 블록을 다시 쥐면 해당 단계의 목표를 충족한다. 교정 시범으로 채택하려면 파란 패드에 블록을 내려놓는 일까지 마쳐야 한다. 때로는 사건의 순서도 복원할 상태에 들어간다. RoboLab에서 바나나와 큐브를 마지막 위치에 돌려놓기만 하면 어느 쪽이 그릇에 먼저 들어갔는지 알 수 없다. 그래서 각 물체가 처음 들어간 시각도 복원한다. [Eq. 1](https://arxiv.org/pdf/2612.43849v1#page=3) · [Appendix C.A](https://arxiv.org/pdf/2612.43849v1#page=13)

ManiSkill, RoboTwin, RoboLab, RoboDojo의 38개 task에서 source policy 아홉 종이 실제로 일으킨 실패를 모았다. 기록 12,368건은 원래 실패 3,368건에 배경이나 로봇 구성을 바꾸거나 둘 다 바꾼 9,000건을 더한 수다. 한 실행에서 파생된 변형과 교정 시범은 같은 split에 둔다. 평가할 실패의 해결책이 학습 자료에 섞이는 일을 막기 위해서다. 복구 시험에는 앞의 세 시뮬레이터에서 따로 남겨 둔 원본 500건과 그중 250건을 다른 배경에서 재생한 결과가 들어간다. 750건을 각각 같은 비중으로 센다. [Appendix A.F](https://arxiv.org/pdf/2612.43849v1#page=10) · [Table A.1](https://arxiv.org/pdf/2612.43849v1#page=11)

### 세 가지 평가에서 무엇을 고정하는가

1. **실패 감지.** Monitor는 현재까지의 관측과 허용된 policy 신호만 받는다. 지나온 구간 전체에서 장면을 고르거나 최근 구간에 집중할 수 있다. 첫 경보의 시각은 마지막으로 입력한 장면의 시각이다. 답을 계산하는 동안 로봇이 계속 움직일 수 있어 query latency는 따로 잰다. 실패한 실행에서 사람이 표시한 시점에 경보가 울리면 1점, 15초 빠르거나 늦으면 반 점, 놓치면 0점이다. Time-weighted accuracy(TWA)는 이 점수의 평균에 75%, 성공한 실행 중 경보가 한 번도 울리지 않은 비율에 25%의 가중치를 준다. [Eq. 2](https://arxiv.org/pdf/2612.43849v1#page=3)
2. **Stage recovery.** 모든 방법이 사람이 확인한 오류 시점에서 같은 제어 예산으로 출발한다. 독립된 평가기가 해당 단계의 목표를 시뮬레이션 시간으로 연속 0.2초간 유지했는지 확인한다. 입력은 방법마다 다르다. Recovery-SFT는 별도 단계 목표 없이 원래 지시와 관측으로 교정 trajectory를 학습한다. Astra는 calibration을 마친 카메라의 RGB 영상, 로봇 자체 상태를 알려 주는 proprioception, RoboProbe의 동작 도구를 받는다. RoboTwin과 RoboLab의 일부 prompt에는 단계 목표도 들어간다. Astra와 AgentChord 모두 물체의 실제 pose나 시뮬레이터의 성공 판정 함수에는 접근할 수 없다. [§IV-B](https://arxiv.org/pdf/2612.43849v1#page=3) · [Appendix C.B](https://arxiv.org/pdf/2612.43849v1#page=13)
3. **Online rescue.** 이번에는 초기 장면과 policy seed를 맞춰 두 번 실행한다. OFF에서는 원래 policy가 계속 제어한다. ON에서는 경보에 따라 행동을 수정하거나 제어권을 넘길 수 있다. 실제 개입을 시작할 때 로봇이 이미 움직였다면 그 상태에서 복구해야 한다. 교정과 재시도에는 처음 주어진 task 예산을 쓴다. ON에서만 성공한 쌍을 rescue, OFF에서만 성공한 쌍을 harm으로 센다. [§IV-C와 Eq. 3](https://arxiv.org/pdf/2612.43849v1#page=3)

## 벤치마크에서 드러난 차이

### 실패를 더 많이 찾아도 점수가 낮아지는 이유

실패 영상 750건과 성공 영상 750건에서 Qwen3-VL-8B는 한 번에 최대 15장의 frame을 봤다. 영상 전체에서 장면을 고르면 실패 451건과 성공 240건에 경보를 냈다. 진행 중에 그때까지의 장면으로 반복해서 묻고 첫 양성 판정에서 멈추면 두 수가 632건과 556건으로 늘었다. 새로 찾은 실패보다 추가된 오경보가 더 많아 episode 단위 balanced accuracy는 64.07%에서 55.07%로 떨어졌다. 연속 두 번 양성일 때만 경보를 내면 오경보가 126건 줄면서 실패도 77건 더 놓쳤다. [Table B.1](https://arxiv.org/pdf/2612.43849v1#page=12)

실패를 찾아낸 비율이 비슷해도 시점이 갈린다. Robo-Dopamine은 실패의 95.07%, LLaVA-OV-7B FailSafe는 94.80%를 잡았다. 첫 경보가 오류 발생 전후 10초 안에 들어온 비율은 전체 실패 중 각각 50.40%와 71.33%였다. 지금까지의 장면을 골고루 뽑아 주는 prefix 방식에서 GPT-6.1 Sol의 balanced accuracy는 85.33%로 가장 높았으나 한 번 묻는 데 평균 5.46초가 걸렸다. 입력한 영상이 적절한 시점의 장면이어도 실제 개입은 늦어질 수 있다. [Table II](https://arxiv.org/pdf/2612.43849v1#page=4) · [Table B.3](https://arxiv.org/pdf/2612.43849v1#page=12)

### 원래 policy에 한 번 더 맡겨도 고칠 수 있었을까?

사람이 표시한 오류 시점에서 다시 시작하자 source policy가 스스로 750건 중 100건을 복구했다. Astra는 그 100건 중 39건을 놓쳤고 source policy가 놓친 187건을 고쳤다. 둘 다 고친 61건을 더하면 Astra의 복구 건수는 248건이다. 187건은 다른 policy에 맡겨 볼 이유를, 39건은 원래 policy에 다시 묻는 편이 나았던 경우를 보여준다. 이 비교에서는 실험자가 양쪽에 같은 실패 상태를 시작점으로 정해 줬다. 실제 실행에서는 monitor가 그 시점을 직접 찾아야 한다. [§V-B](https://arxiv.org/pdf/2612.43849v1#page=5)

{% assign repairs = page.figures[2] %}
{% include paper-figure.html figure=repairs lang="ko" %}

Astra의 전체 stage success rate 33.1%를 구할 때는 모델이 생각하는 동안 시뮬레이터를 멈췄다. 빨리 움직여야 하는 21건을 두 조건에서 다시 비교했다. 물리 시뮬레이션을 멈추면 8건을 복구했고 계속 돌리면 한 건도 복구하지 못했다. 위 그림의 timely intervention 행에는 후자의 0이 들어간다. 실물 양팔 Franka 영상에서는 테니스공이 0.6초 만에 손이 닿지 않는 곳으로 빠져나갔다. 이미 공이 움직이는 상태에서 Astra와 π₀.₅ 모두 15번 중 한 번도 복구하지 못했다. π₀.₅가 평소 시작 상태에서 25번 중 19번을 마친 것과 비교하면 처음부터 공을 다루는 능력과 움직이는 공을 따라잡는 능력의 차이가 드러난다. [Fig. 4](https://arxiv.org/pdf/2612.43849v1#page=5) · [Fig. 5d](https://arxiv.org/pdf/2612.43849v1#page=6) · [Tables E.1–E.2](https://arxiv.org/pdf/2612.43849v1#page=15)

### 복구한 248건 중 누가 몇 건을 끝냈나?

Astra가 제어를 마쳤을 때 이미 task가 끝난 경우는 55건이다. 원래 policy가 제어권을 돌려받고 끝까지 마친 것은 할 일이 남아 있던 193건 중 73건이었다. 따라서 handoff 이후의 완료 비율은 37.8%다. 복구한 사례 중 누가 끝냈든 최종 성공으로 이어진 비율을 묻는다면 248건 중 128건으로 51.6%다. 이 실험에서는 Astra가 복구에 쓴 시간을 source policy에 남아 있던 예산에서 차감하지 않았다. 따라서 나머지 120건의 실패를 Astra가 후속 실행 시간을 소진한 탓으로 돌리기 어렵다. 저자들은 복구 직후의 상태가 source policy에 낯설 수 있다고 해석한다. 건수만으로 원인까지 확인할 수는 없다. [§V-C](https://arxiv.org/pdf/2612.43849v1#page=5) · [Fig. D.1과 Appendix D.D](https://arxiv.org/pdf/2612.43849v1#page=14)

{% assign outcomes = page.figures[3] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

### 처음부터 개입을 허용하면 결과가 얼마나 바뀌나?

Online 실험에서 Spotter는 경보가 맞는지 확인하고 복구를 시도할 때 Astra를 부른다. 개입을 꺼도 성공하는 실행까지 유효한 쌍 전체가 분모에 들어간다. 행마다 rescue 수에서 harm 수를 뺀 값을 전체 쌍의 수로 나누면 task success rate의 변화가 나온다. 시스템마다 자체 OFF 기준을 쓴다. [§IV-C](https://arxiv.org/pdf/2612.43849v1#page=3) · [Table IV](https://arxiv.org/pdf/2612.43849v1#page=5)

| 시뮬레이션과 시스템 | 쌍의 수 | 완료 건수 OFF → ON | Rescue / harm | 변화 |
| --- | ---: | ---: | ---: | ---: |
| RoboTwin · Spotter와 Astra | 172 | 98 → 102 | 8 / 4 | +2.3%p |
| RoboTwin · BGR | 172 | 110 → 103 | 4 / 11 | −4.1%p |
| ManiSkill · BGR | 82 | 34 → 16 | 3 / 21 | −22.0%p |
| RoboLab · BGR | 100 | 47 → 47 | 3 / 3 | 0.0%p |

Spotter에서 두 번 모두 성공한 쌍은 94개, 두 번 모두 실패한 쌍은 66개다(필자의 계산). 나머지 12쌍에서 결과가 뒤집혀 최종 완료가 4건 늘었다. RoboTwin의 BGR은 개입을 켜면 Spotter보다 1건 더 끝냈지만, 자체 기준보다 7건 줄었다. ON의 완료 수로 두 시스템을 줄 세우면 개입이 얼마나 도움이 됐는지에 대한 판단이 뒤집힌다. [ReSET이 LIBERO-10에서 첫 경보가 울린 66건을 DeepSeek으로 다시 실행한 비교](/paper/p/2612.24820/)와도 분모가 다르다. ReSET은 이미 경보가 난 경우를 모았고 REGAIN은 경보가 울릴지 모르는 시작점부터 쌍을 맞췄다.

경보가 울렸을 때 같은 policy에 다시 묻는 방법도 있다. RoboTwin의 동일한 BGR 경보 40건에서 source policy는 22건, Recovery-SFT는 11건을 끝냈다. 별도 복구 모델이 살린 4건 중 2건은 실행을 기다리던 action chunk의 뒷부분을 버리고 원래 policy에 새 계획을 요청해도 성공했다. 동작이 멈췄거나 목표까지 조금 덜 뻗었을 때 같은 모델이 새로 계획을 세우는 것만으로 해결된 사례다. [§I](https://arxiv.org/pdf/2612.43849v1#page=2) · [§V-C](https://arxiv.org/pdf/2612.43849v1#page=5)

### 실물 Franka에서도 같은 차이가 보였나?

단팔 61건과 양팔 39건의 기록에서 두 구성에 같은 가중치를 주고 monitor 12종의 TWA 순위를 매겼다. 배경을 바꾸지 않은 시뮬레이션 1,000건과의 Spearman 순위 상관계수는 0.699였다. 시뮬레이션도 π₀.₅를 쓴 253건으로 좁히자 0.755로 올랐다. 실물 기록에는 validation episode도 들어간다. 별도의 실물 복구 실험에서 양팔은 외부 카메라 한 대와 손목마다 한 대씩을 썼고 네 task에서 π₀.₅ 하나를 10 Hz로 실행했다. 단팔 실험까지 합친 총 여덟 task에서 각 방법을 15번씩 시험했다. [Tables E.3–E.4](https://arxiv.org/pdf/2612.43849v1#page=16) · [Table V](https://arxiv.org/pdf/2612.43849v1#page=5)

| 실물 stage recovery | π₀.₅ 재개 | Astra | 복구에 필요했던 동작 |
| --- | ---: | ---: | --- |
| 단팔 · 컵 쌓기 | 2/15 | 10/15 | 잡는 위치를 맞추거나, 놓친 컵을 회수하거나, 넘어진 컵을 세우기 |
| 단팔 · 버튼 누르기 | 10/15 | 11/15 | 더 깊이 누르거나 중심을 다시 맞추기 |
| 양팔 · 냄비 들기 | 0/15 | 13/15 | 양쪽을 동시에 들어 올리기 |
| 양팔 · 병 건네기 | 5/15 | 0/15 | 병을 놓기 전에 반대편이 잡거나 상자와 충돌한 뒤 수습하기 |

버튼에서 늘어난 한 건은 얕게 누른 경우가 4/5에서 5/5로 바뀐 덕분이다. 중심을 벗어난 경우는 양쪽 다 6/10이었다. 냄비와 병은 둘 다 두 팔을 쓰지만 동시에 움직여야 할 때와 상대편이 잡을 때까지 기다려야 할 때 유리한 policy가 달랐다. 컵에서 Astra가 복구한 10건에는 넘어진 컵 5건 중 3건이 들어간다. 이 수치로는 그 뒤 π₀.₅가 몇 번이나 컵을 끝까지 쌓았는지 알 수 없다. [Table E.2](https://arxiv.org/pdf/2612.43849v1#page=15) · [Appendix E.C](https://arxiv.org/pdf/2612.43849v1#page=16)

## 추가 분석

재시도할 수 있는 로봇을 평가한다면 필자는 REGAIN처럼 경보 시점의 상태와 제어권을 돌려준 상태, 최종 결과를 따로 남기겠다. 그래야 다음 배치 동작에서 실패해도 다시 잡는 데까지는 성공했다는 사실이 남는다.

**한계(저자).** 성공한 교정 시범이 있어야 수록할 수 있어 언제 중단하고 도움을 요청할지는 남은 문제다. 로봇 구성이 달라져도 online 개입이 최종 완료를 늘릴지는 실물 시험에서 확인하지 못했다. [§VI](https://arxiv.org/pdf/2612.43849v1#page=6)

**확인 제안.** 컵이 넘어진 같은 상태에서 단단히 잡자마자 제어권을 돌려주는 경우와 파란 컵 위에 정렬한 뒤 돌려주는 경우를 비교해 보자. 양쪽에 같은 총시간을 주고 handoff에 도달하지 못한 경우까지 포함해 전체 시작 횟수 중 쌓기를 마친 횟수를 센다.

### 관련 논문

- [WAM-Guard가 LIBERO에서 로봇의 행동을 바꾸지 않고 열여섯 번째 계획까지의 신호로 실패를 감지한 방법](/paper/p/2612.38068/)
- [RoboProbe에서 Astra가 RoboDojo 실행 첫 순간부터 gripper 목표를 직접 정한 조건](/paper/p/2609.24170/)
- [WEDex가 다섯 손가락 손 두 개를 단 로봇에서 모델의 완료 선언과 사람의 판정을 대조한 결과](/paper/p/2612.40532/)
