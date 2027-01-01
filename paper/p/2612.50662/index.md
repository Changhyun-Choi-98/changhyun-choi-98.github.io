---
layout: paper-brief
nav_exclude: true
section: paper
title: "StateKV: Visibility-Aware KV Cache Management for Vision-Language-Action Policies"
description: "StateKV follows a hidden block as its cup moves. At 512 slots on RoboMME, success rose from 24.5% to 83.5% on object permanence but fell on counting and imitation."
paper_id: "arxiv:2612.50662"
permalink: /paper/p/2612.50662/
comment_id: "paper-2612.50662"
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Xuji Zhang"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50662v1
aliases: ["StateKV", "RoboMME", "FrameSamp+Modul", "Object Permanence", "VideoUnmaskSwap", "ButtonUnmaskSwap"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50662v1
summary: "StateKV stores a block’s last visible features and moves their address with the cup hiding it. With 512 active slots on RoboMME, it solved 118 more object permanence episodes than uniform frame sampling and 27 fewer across the other twelve tasks."
summary_ko: "StateKV는 블록이 가려지기 직전의 특징을 저장하고 컵이 움직이면 그 특징을 읽을 위치도 옮긴다. RoboMME에서 active slot을 512개로 맞추고 균등하게 frame을 뽑는 방식과 비교했을 때, 물체 영속성 과제에서 성공이 118회 늘고 나머지 12개 과제에서는 27회 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.empirical-analysis, artifact.policy, scenario.tabletop, scenario.long-horizon, object.partial-observability, goal.success-improvement, goal.robustness]
featured_tags: [lineage.pi0-5-based, acceleration.caching, object.occlusion, agent.episodic-memory, metric.simulation-success-rate]
conditions:
  - label: "RoboMME · StateKV on π₀.₅ · 512 active slots, 16 tasks × 50 test episodes"
    source: "§§2.1, 3.1–3.3, 4.1–4.2 and 4.5, Figs. 1 and 3, Tables 1–2, Appendix C"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, system.end-to-end-policy, agent.episodic-memory, mechanism.flow-matching, backbone.transformer, acceleration.caching, fusion.residual-adapter, adapt.module-addition, adapt.input-extension, adapt.adapter-tuning, trainstage.fine-tuning, modality.language, cameraview.multi-view, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, task.grasping, task.insertion, object.occlusion, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "StateKV · fixed base view and arm projection for the frozen writer and spatial table"
    source: "Fig. 3, §§3.1–3.3 and Appendix A, pp. 6–8, 18"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vlm, lineage.foundation-vla, adapt.frozen-backbone, backbone.transformer, acceleration.caching, frame.camera-frame, object.occlusion, evalenv.simulation, dataunit.frame]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "StateKV · offline replay of simulated demonstrations and 80,000 action-loss updates"
    source: "§§3.3 and 4.1, Appendix A and D, pp. 8–9, 19–21"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.adapter-tuning, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-task-training, mechanism.flow-matching, datasource.simulation-data, datasource.robot-demonstrations, resourcerole.fine-tuning-source, dataunit.trajectory, annotation.action-label, repro.hyperparameters]
  - label: "RoboMME · local FrameSamp+Modul · 32 frames × 16 pooled tokens on the same test episodes"
    source: "§§2.1–2.3 and 4.1–4.2, Fig. 2, Table 2, Appendix C"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, probe.re-evaluation, probe.matched-baseline, probe.error-analysis, evalcoverage.multi-task-evaluation, statistics.paired-trials, object.occlusion, metric.success-rate]
  - label: "RoboMME · published FrameSamp+Modul across three seeds and three final checkpoints per seed"
    source: "§4.1, Table 2 and Appendix C, Table 6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
  - label: "RoboMME · reported memory-free π₀.₅, MemoryVLA, MemER and TokenDrop+Modul scores"
    source: "§4.1 and Table 2, pp. 9–10"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · local training-free TempoFit with about 4,600 KV entries per layer in layers 6–11"
    source: "§4.1, Table 2 and Appendix B, Table 5"
    tags: [methodrole.baseline, family.vla, trainstage.training-free, acceleration.caching, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · StateKV · static hold, slower motion and wrist perturbation on seven tasks"
    source: "§4.3, Table 3, Fig. 5c and Appendix A, p. 19"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, evalenv.simulation, execution.action-chunking, protocol.closed-loop-rollout, probe.input-perturbation, probe.stress-test, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "RoboMME · temporal controls with memory-free π₀.₅, TokenDrop+Modul and FrameSamp+Modul"
    source: "§§2.3 and 4.3, Fig. 2, Table 3 and Appendix A"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, protocol.closed-loop-rollout, probe.input-perturbation, probe.stress-test, metric.success-rate]
  - label: "RoboMME · table, management, migration and reader interventions · 800 validation episodes each"
    source: "§§4.3–4.4, Fig. 4a, Tables 4 and 7"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, object.occlusion, metric.success-rate]
  - label: "RoboMME · replay of 800 fixed FrameSamp+Modul validation trajectories under different cache rules"
    source: "§4.6, Fig. 5b, Appendix A, pp. 18–19, Table 8"
    tags: [methodrole.ablation, acceleration.caching, evalenv.offline-replay, protocol.offline-evaluation, datasource.simulation-data, dataunit.trajectory, object.occlusion, probe.error-analysis]
    sensors:
      - [origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "RoboMME · StateKV · active slot and feature payload sweeps"
    source: "§§3.1 and 4.6, Fig. 5a, Table 6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, acceleration.caching, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.memory-footprint, metric.success-rate]
  - label: "A100 80 GB · StateKV writer, manager and policy on 14 simulated validation episodes"
    source: "§4.6 and Appendix B, Table 5, pp. 14, 19–20"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, acceleration.caching, evalenv.simulation, metric.latency, metric.memory-footprint]
  - label: "A100 80 GB · FrameSamp+Modul, TempoFit and memory-free π₀.₅ on the same 14 episodes"
    source: "Appendix B, Table 5, p. 19"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, probe.matched-baseline, metric.latency, metric.memory-footprint]
figures:
  - image: /paper/p/2612.50662/images/cover-motion.png
    alt:
      en: "A cup hides a block and slides right. The diagram follows the stored block from one grid cell to the next beside a chart of RoboMME test scores."
      ko: "블록을 가린 컵이 오른쪽으로 움직일 때 블록의 기록이 옮겨 가는 과정과 RoboMME test 성적을 나란히 그렸다."
    caption:
      en: "Follow the cup from p to p′ in the left panel. On the right, compare the top blue bar with the orange FrameSamp (local) bar to match both the episodes and the 512-slot budget."
      ko: "왼쪽에서 컵이 p에서 p′로 움직이는 과정을 따라가자. 오른쪽 맨 위 파란 막대와 주황색 FrameSamp (local) 막대가 같은 episode와 512개 slot 조건에서 얻은 결과다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.50662v1#page=2
  - image: /paper/p/2612.50662/images/writer-and-reader.png
    alt:
      en: "A frozen writer feeds a spatial table into an 18-layer VLM. A second path carries a log of scene changes to the flow-matching action expert."
      ko: "Frozen writer가 만든 공간 표를 18개 층의 VLM이 읽고, 장면 변화 기록은 별도 경로로 flow-matching action expert에 들어간다."
    caption:
      en: "The blue path carries the last appearance of a hidden patch. The green path keeps a record of movement, including the arm that the blue path masks out. The numbered rules are listed by ID here. Appendix A gives their execution order."
      ko: "파란 경로는 가려지기 직전의 patch를 보존한다. 초록 경로는 파란 경로에서 제외한 팔까지 포함해 움직임을 남긴다. 그림의 숫자는 규칙별 식별자다. 실행 순서는 Appendix A에서 확인할 수 있다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.50662v1#page=6
  - image: /paper/p/2612.50662/images/paired-ablations.png
    alt:
      en: "Validation changes from six ablations on the left and paired test results for four task families on the right."
      ko: "왼쪽은 여섯 가지 ablation의 validation 변화량이고 오른쪽은 네 과제군의 test 성공률이다."
    caption:
      en: "Each bar on the left measures a change from full StateKV on the same GPU type. On the right, the blue bar overtakes the orange one most clearly on Permanence. The ordering reverses on Counting and Imitation."
      ko: "왼쪽 막대의 기준은 각 조건과 같은 GPU 기종에서 실행한 StateKV 전체 모델이다. 오른쪽에서 파란 막대가 주황 막대를 가장 크게 앞서는 곳은 Permanence이고, Counting과 Imitation에서는 순서가 뒤집힌다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.50662v1#page=11
  - image: /paper/p/2612.50662/images/replay-and-delay.png
    alt:
      en: "Test success across slot budgets, local availability on fixed trajectories and validation success after static waits."
      ko: "Slot 수에 따른 test 성적, 고정 경로에서의 위치별 기록 보존율, 정지 대기 뒤의 validation 성공률을 그렸다."
    caption:
      en: "In the center, compare Full StateKV and No migration at 64 slots. The right panel uses a separate seven-task validation set. Its 700-step point has no test counterpart."
      ko: "가운데 그래프에서 64개 slot으로 비교한 Full StateKV와 No migration을 보자. 오른쪽은 별도로 선정한 7개 과제의 validation 결과다. 700 step 대기는 test에서 평가하지 않았다."
    locator: "Fig. 5 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.50662v1#page=13
---

## At a Glance

- **Problem.** A robot can keep the frame that shows a block and still choose the wrong cup after the cups move.
- **Contribution.** StateKV lets a π₀.₅ policy look up a hidden object at the current location of its cover.
- **Novelty.** One store moves the block’s visual keys and values with the cup. A separate log advances when the scene changes, including when the arm moves.
- **Evidence.** At 512 active slots on simulated RoboMME, StateKV completed 455 of 800 test episodes against 364 for the local FrameSamp+Modul checkpoint. The largest gain came from object permanence.
- **Limitation.** Counting and imitation scores fell. The spatial table assumes a fixed camera, and the implementation took 3.38 times as much server time per executed step as FrameSamp+Modul.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which cup should the robot choose?

A block is visible at grid cell p. A cup covers it and slides to p′. The last clear view tells the robot what was under the cup at p. To choose a cup now, the robot also needs to know which patch in the current image should have access to that evidence. This is the example in [Fig. 1a](https://arxiv.org/pdf/2612.50662v1#page=2).

FrameSamp+Modul samples up to 32 past frames uniformly in time, pools each into 16 tokens and sends the resulting history to a module that conditions the action generator. Zhang used simulator event logs to mark when decisive evidence was visible. These labels were for diagnosis only. The policy failed 436 times in 800 test episodes. After setting aside 48 InsertPeg failures for this diagnostic, Zhang found a relevant frame still in memory at the first wrong decision in 356 of the other 388 failures. Only 11 lacked one and 21 fell outside both categories. A separate validation check examined 400 episodes with three or four candidates. Of the 278 failures, 277 involved picking the wrong candidate. The two counts come from different episodes, so they cannot tell us how many individual errors satisfied both conditions. [§§2.1–2.2](https://arxiv.org/pdf/2612.50662v1#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.50662v1#page=4)

### What gets written when the block disappears?

RoboMME simulates a 7-DoF Franka arm and gripper at a table in ManiSkill. The policy reads the instruction and current RGB views from the fixed base camera and the moving wrist camera. The vision-language model (VLM) resizes each view to 224 × 224 pixels, yielding a 16 × 16 grid of 14 × 14 patches. Only the base view supplies stable addresses for the table. The wrist moves with the gripper. [§2.1](https://arxiv.org/pdf/2612.50662v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.50662v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.50662v1#page=9)

Every fourth environment frame, a frozen copy of the 18-layer π₀.₅ VLM processes the base view once. This **writer** supplies the manager with features for each visible cell’s reference appearance. Each layer produces a key, which a future query can match, and a value, which carries information back to that query. The manager projects the arm onto the image using robot kinematics and skips table checks and writes in the cells it covers. That protects the block’s reference when the gripper simply passes through the view. [Fig. 3 and §3.1](https://arxiv.org/pdf/2612.50662v1#page=6)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="en" %}

Follow the three views in the opening figure. The order matters because two operations can act on the same cell during one check. [Table 1](https://arxiv.org/pdf/2612.50662v1#page=8) lists seven rules by name, and [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18) specifies their order.

1. **The block is visible.** Its reference must stay stable for at least two consecutive unmasked checks. The live image already shows the block, so the reference can stay outside the active table.
2. **The cup covers the block.** A change registers when the mean absolute RGB difference at p reaches the threshold of 0.16704 on a scale from −1 to 1. The manager saves the previous reference, the block, in row p and updates the live reference to the cup. A brief appearance that failed the stability test gets no entry.
3. **The cup slides.** On the next check, local pixel matching follows the covering patch before the manager tests for reappearance or admits new entries. If the robot arm hides the cup, the tracker extrapolates its motion at constant velocity. The stored block features move to the row for the new cup location. The reader can reuse the original keys because the writer saved them before applying rotary positional encoding (RoPE).
4. **The cup lifts.** Once the saved block matches the visible patch at its current address, the RGB difference falls below the threshold and the manager frees that entry. A match somewhere else has a different effect. Three consecutive matches at a different cell with feature cosine distance below 0.02 lower the entry’s priority and end tracking. A miss restores high priority.

Each cell keeps up to three high-priority records. If there are more, the earliest and the two newest survive. At 512 slots the entire table can also keep up to 32 low-priority records within its overall 128-entry limit. If the table overflows, the manager first removes low-priority records with the longest runs of matches elsewhere, then those high-priority records that were stable for the shortest time before admission. [§3.2](https://arxiv.org/pdf/2612.50662v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)

### How does the current view recover the block?

Imagine the moment just before the cup lifts. In each of 18 layers, the patch at p′ can attend to the ordinary language and image tokens and to the records in row p′. Other rows are masked. A rank-16 residual adapter adjusts the saved key before RoPE assigns it the current position of the cup. Another adapter adjusts the value and adds two details, the number of later admissions at that cell and whether the record is hidden, has moved under cover or is visible elsewhere. Each adapter starts with one factor set to zero. A learned bias adjusts the table scores before one shared softmax mixes the current and historical values. [§3.3, Eqs. 3–4](https://arxiv.org/pdf/2612.50662v1#page=8)

The arm still matters for questions like how many times the gripper moved. Before layer one, each patch gets a count of gripper opening and closing transitions projected there and the order of that cell’s first transition within the episode. A separate **event log** includes the arm in change detection. Its counter advances only when at least one cell changes. A static wait can therefore add hundreds of control steps without moving the old observations along this timeline. [§3.1](https://arxiv.org/pdf/2612.50662v1#page=7)

With 128 table entries and one slot for all 256 row headers, at most 383 of the 512 slots remain for log tokens. Fewer entries leave more room. The manager samples past checks evenly along the change counter, excluding the live frame, and tries to fit up to 64 frames. Each starts with 16 pooled tokens. A token is redundant when all 16 patches in its 4 × 4 region differ by less than 0.08 in mean absolute RGB from the next sample or, at the end, the live view. If space runs out, the oldest redundant tokens go first, followed by the oldest remaining tokens. [Eq. 1](https://arxiv.org/pdf/2612.50662v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)

### From the demonstration to the next action

The training set has 100 demonstrations per task. Offline replay runs the same manager and writer to precompute the memory available at each point. Starting from pretrained π₀.₅, Zhang freezes the vision tower and trains the VLM backbone, readout adapters, log modulator and flow-matching action expert jointly for 80,000 steps with batches of 64 and a base learning rate of 0.0001. Demonstrated actions supply the only training loss. There is no label telling the reader which cup to attend to. [§3.3](https://arxiv.org/pdf/2612.50662v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.50662v1#page=21)

At rollout, the action expert receives the current prefix enriched with the block features and the log through its modulator. It generates a chunk of continuous controls for the simulated arm. At the next policy call the current views reflect the executed motion, while the manager continues checking every fourth frame. The ordinary execution limit is 1,300 steps. The timing protocol identifies 16 steps executed on the first call. The paper leaves the full prediction horizon and action units unspecified. On VideoUnmaskSwap, one task that tests the moving-cover problem, StateKV succeeded in 40 of 50 test episodes versus 13 for local FrameSamp+Modul. [§4.1](https://arxiv.org/pdf/2612.50662v1#page=9) · [Appendices B–C](https://arxiv.org/pdf/2612.50662v1#page=19)

## Evidence

### Which episodes account for the gain?

Each RoboMME task contributes 50 simulated test episodes. The paired comparison uses the released FrameSamp+Modul checkpoint rerun on exactly the same 800 episodes as StateKV. The published 44.5% for FrameSamp+Modul averages three seeds and three final checkpoints per seed. The local checkpoint scored 45.5%. Both local methods expose up to 512 active slots to their readers. [Table 2](https://arxiv.org/pdf/2612.50662v1#page=10) · [Appendix C](https://arxiv.org/pdf/2612.50662v1#page=20)

| RoboMME test | Local FrameSamp+Modul | StateKV | Change in percentage points |
| --- | ---: | ---: | ---: |
| Permanence | 49/200 (24.5%) | 167/200 (83.5%) | +59.0 |
| Reference | 72/200 (36.0%) | 90/200 (45.0%) | +9.0 |
| Counting | 140/200 (70.0%) | 116/200 (58.0%) | −12.0 |
| Imitation | 103/200 (51.5%) | 82/200 (41.0%) | −10.5 |
| All 16 tasks | 364/800 (45.5%) | 455/800 (56.9%) | +11.4 |

The four permanence tasks alone added 118 successes. Across the other twelve, StateKV solved 288 of 600 episodes against 315, a drop of 4.5 points with a 95% confidence interval of −8.5 to −0.5. PickHighlight improved from 9 to 30 successes in 50 attempts, but StopCube fell from 24 to 9 and PatternLock from 27 to 13. Zhang suggests that discarding similar tokens may hide differences between repetitions or fine trajectory details. The overall interval of +7.9 to +14.9 points reflects variation across paired episodes. Each StateKV configuration used a single training seed. [§§4.1–4.2](https://arxiv.org/pdf/2612.50662v1#page=9) · [§4.5](https://arxiv.org/pdf/2612.50662v1#page=12)

{% assign ablation = page.figures[2] %}
{% include paper-figure.html figure=ablation lang="en" %}

### Does moving the address matter if the frame survives?

**Fixed trajectories.** Zhang replayed 800 validation trajectories recorded with FrameSamp+Modul. At 64 slots, turning off migration left whole-frame recoverability at 0.962. That measure averages across 16 tasks and accepts evidence recoverable through the log, a qualifying table record or the current view. A second measure checks whether the saved patch lies within a 3 × 3 neighborhood of the hidden block’s projected position at decision time. Across four permanence tasks that average fell from 0.99 to 0.71. Only the two swap tasks had frame-by-frame motion data for replay. On VideoUnmaskSwap the local hit rate fell from 0.98 to 0.37 and on ButtonUnmaskSwap from 0.98 to 0.47. The recorded arm trajectory never changes in this test. [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18) · [Table 8](https://arxiv.org/pdf/2612.50662v1#page=21)

**Closed-loop simulation.** At 512 slots the experiment kept the trained model and disabled migration only at evaluation on an RTX PRO 5000. Of 800 validation episodes, 59 changed from success to failure and 10 went the other way. The two swap tasks accounted for 44 of the 49 net successes lost when migration was disabled. VideoUnmaskSwap fell from 41 to 17 successes out of 50 and ButtonUnmaskSwap from 36 to 16. Both experiments point to the same two tasks. Their different budgets and trajectories prevent linking a missed patch in replay to a particular failed rollout. [§4.4 and Table 4](https://arxiv.org/pdf/2612.50662v1#page=12)

Other interventions tested different explanations. A model trained with the log alone scored 38.12% against 58.75% for full StateKV on the RTX PRO 5000, with no equal-byte replacement for the table. On an A100, replacing the manager with an unmanaged queue lowered validation success from 58.12% to 45.75%. Letting every patch attend to every row yielded 58.00%, a difference of −0.1 points with a 95% interval from −3.4 to +2.8. That reader retained the coordinates encoded by RoPE. The comparison leaves open how much the hard row mask adds once entries already carry their current addresses. [Tables 4](https://arxiv.org/pdf/2612.50662v1#page=12) and [7](https://arxiv.org/pdf/2612.50662v1#page=21)

{% assign replay = page.figures[3] %}
{% include paper-figure.html figure=replay lang="en" %}

### A stationary wait and a moving wrist

The delay experiment used seven tasks outside Permanence, with 350 test episodes per condition. At the first qualifying action-chunk boundary after a cue, the simulator held the robot still for 300 steps and extended the time limit by 300. FrameSamp+Modul fell from 224/350 to 79/350 (64.0% to 22.6%). StateKV went from 217/350 to 230/350 (62.0% to 65.7%). Its paired change had a 95% interval of −0.6 to +8.0 points, so the evidence supports resilience to waiting. Slowing 300 steps of motion to take 600 steps reduced StateKV to 43.1%, and shaking the wrist for 92 steps followed by an eight-step hold reduced it to 42.0%. Both interventions can keep adding changes to the log. [Table 3a](https://arxiv.org/pdf/2612.50662v1#page=10) · [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=19)

The drop from 65.7% to 20.6% in the abstract refers to FrameSamp+Modul on **validation**. At 300 steps all 446 annotated events still had a frame in its buffer. On this split StateKV went from 65.4% to 63.4% and reached 61.1% after 700 steps. Only validation included the longer wait. [§2.3](https://arxiv.org/pdf/2612.50662v1#page=4) · [Table 3b](https://arxiv.org/pdf/2612.50662v1#page=10)

### What does a slot cost?

A bfloat16 table entry holds 18 layers × 2 vectors × 256 scalars, or 18 KiB. One pooled log token costs 4 KiB. At 512 slots StateKV can expose up to 3.75 MiB of active features, compared with 2 MiB for FrameSamp+Modul. At 256 slots the bound drops to 1.9 MiB and StateKV scored 473/800 (59.1%). The 256- and 512-slot runs used different GPUs and one seed each, so the higher score at 256 leaves the best budget unresolved. [§4.6](https://arxiv.org/pdf/2612.50662v1#page=13) · [Table 6](https://arxiv.org/pdf/2612.50662v1#page=20)

The manager also keeps history and metadata outside that allowance. On the same 14 validation episodes on one A100 80 GB, server time per executed step rose from 21.7 to 73.2 ms and peak XLA memory from 8.2 to 25.8 GiB. Timing excludes the first call and its 16 steps. Peak memory includes initialization and the resident writer. Writing alone took 40.2 ms per step, including 34.2 ms for the frozen model and 6.0 ms for buffering. [Table 5](https://arxiv.org/pdf/2612.50662v1#page=19)

## Further Analysis

For a moving cover, I would measure whether the right patch is available at the point of action alongside how much of the original frame survives. The two measures diverge even on identical recorded trajectories. [Table 8](https://arxiv.org/pdf/2612.50662v1#page=21)

**Limitation (author).** A moving camera can shift the grid even when objects stay still, and the paper leaves pose-aware addressing and physical deployment open. [§6](https://arxiv.org/pdf/2612.50662v1#page=15)

**Proposed check.** On the same swap episodes, move only the base camera by known amounts and compare image-grid tracking against pose-corrected tracking at 512 slots, recording both local hits and task success.

### Related Papers

- [How DrillMem opens a summary, keyframes or video for the planner before a frozen policy acts](/paper/p/2612.06747/)
- [How Astra uses the history of repeated actions to decide when to review a VLA on RoboMME](/paper/p/2612.26742/)
- [How PipeKV uses the previous view to start the next action while fresh keys and values arrive](/paper/p/2612.37657/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 블록이 보이던 frame을 보관해도 컵의 위치가 바뀌면 로봇은 엉뚱한 컵을 고를 수 있다.
- **기여.** StateKV는 π₀.₅ policy가 현재 컵이 놓인 위치에서 그 아래 숨은 물체의 기록을 찾을 수 있게 한다.
- **Novelty.** 컵이 움직이면 블록의 visual key와 value를 읽을 칸도 함께 옮긴다. 별도의 event log는 팔을 포함한 장면이 바뀔 때만 한 칸 앞으로 간다.
- **검증.** RoboMME 시뮬레이션에서 512개 active slot을 썼을 때 test 800회 중 StateKV는 455회, 같은 episode에서 다시 평가한 FrameSamp+Modul은 364회 성공했다. 차이가 가장 큰 과제군은 물체 영속성이었다.
- **한계.** 횟수 세기와 궤적 모방 성적은 낮아졌다. 위치별 표는 고정 카메라를 전제로 하고 실행한 step당 서버 시간은 FrameSamp+Modul의 3.38배였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 어느 컵을 골라야 할까?

격자 칸 p에 블록이 보인다. 컵이 블록을 덮은 채 p′로 미끄러진다. 마지막으로 블록이 선명하게 보인 장면을 꺼내 보면 p에서 컵 아래에 들어간 물체가 무엇이었는지 알 수 있다. 이제 컵을 고르려면 그때의 블록을 지금 영상의 어느 patch와 연결해야 하는지도 알아야 한다. 논문은 이 장면으로 로봇이 기억해야 할 정보를 설명한다. [Fig. 1a](https://arxiv.org/pdf/2612.50662v1#page=2)

비교 대상인 FrameSamp+Modul은 과거 frame을 시간상 균등한 간격으로 최대 32장 뽑는다. 각 장을 16개 token으로 압축한 뒤 action 생성을 조절하는 modulator에 전달한다. 저자는 simulator의 event log에서 결정적 단서가 보이던 시간 구간을 표시했다. 이 표시는 사후 진단에만 썼다. 전체 test 800회 중 436회 실패했다. 이 진단에서만 InsertPeg 실패 48회를 빼고 살펴보면 나머지 실패 388회 중 356회는 처음 잘못된 선택을 할 때도 단서가 담긴 frame이 남아 있었다. 해당 frame이 없던 경우는 11회였고 21회는 어느 쪽에도 분류되지 않았다. [§§2.1–2.2](https://arxiv.org/pdf/2612.50662v1#page=3)

후보가 서너 개인 별도의 validation 400회에서는 실패 278회 중 277회에 잘못된 물체를 골랐다. 앞의 356회와 이번 277회는 서로 다른 episode에서 센 수치다. 두 조건이 한꺼번에 성립한 실패가 몇 건인지는 이 숫자만으로 알 수 없다. [Fig. 2](https://arxiv.org/pdf/2612.50662v1#page=4)

### 블록이 가려질 때 무엇을 저장하나?

RoboMME는 ManiSkill에서 7자유도 Franka 팔과 그리퍼로 탁상 조작을 수행하는 시뮬레이션 benchmark다. Policy는 언어 지시와 고정된 base camera, 움직이는 wrist camera의 현재 RGB 영상을 받는다. Vision-language model(VLM)은 각 영상을 224 × 224 pixel로 맞춘 뒤 14 × 14 pixel의 patch로 나눠 16 × 16 격자를 만든다. 손목 카메라는 그리퍼와 함께 움직이므로 위치별 표의 주소에는 고정 카메라의 격자만 쓴다. [§2.1](https://arxiv.org/pdf/2612.50662v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.50662v1#page=6) · [§4.1](https://arxiv.org/pdf/2612.50662v1#page=9)

환경에서 네 frame이 지날 때마다 18개 층의 π₀.₅ VLM을 복제해 가중치를 고정한 **writer**가 base camera 영상을 한 번 처리한다. 각 층에서 만든 key는 나중에 어떤 query와 맞는지 따질 때 쓰고, value는 그 query에 돌려줄 정보를 담는다. Manager는 각 칸의 기준 모습을 유지한다. 로봇의 기구학 정보로 팔이 차지하는 영역을 영상에 투영한 뒤 그 칸은 표를 검사하거나 갱신할 때 건너뛴다. 그리퍼가 잠깐 앞을 지나갔다고 블록의 기준 모습이 팔로 바뀌는 일을 막는다. [Fig. 3과 §3.1](https://arxiv.org/pdf/2612.50662v1#page=6)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="ko" %}

첫 그림의 세 장면을 따라가 보자. 한 번 검사하는 동안 같은 칸에서 여러 연산이 일어날 수 있어 그 순서가 중요하다. [Table 1](https://arxiv.org/pdf/2612.50662v1#page=8)은 규칙 일곱 개에 번호를 붙였고, [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)는 실제 실행 순서를 설명한다.

1. **블록이 보인다.** 팔에 가리지 않은 상태로 두 번 이상 연속해서 검사했을 때 같은 모습이 유지돼야 한다. 아직은 현재 영상이 블록을 보여 주므로 기준 모습을 active slot에 넣을 필요가 없다.
2. **컵이 블록을 덮는다.** RGB를 −1부터 1로 맞춘 뒤 p에서 평균 절대 차이가 약 0.16704 이상이면 변화로 판정한다. 표의 p행에는 직전 기준이던 블록을 저장한다. 새 기준은 컵으로 바꾼다. 잠깐만 보여서 안정성 조건을 채우지 못한 모습은 표에 남기지 않는다.
3. **컵이 미끄러진다.** 다음 검사에서는 먼저 주변 pixel을 비교해 컵의 patch를 추적한다. 이때 로봇 팔이 컵을 가리면 직전 속도가 유지된다고 보고 위치를 추정한다. 블록의 특징을 저장한 항목은 컵이 도착한 칸의 행으로 옮긴다. Writer가 위치를 반영하는 회전 연산인 rotary positional encoding(RoPE)을 적용하기 전에 key를 저장해 두었기 때문에 과거 영상을 다시 처리할 필요가 없다. 이 이동이 끝나야 재등장 여부를 확인하고 새 항목을 넣는다.
4. **컵을 들어 올린다.** 항목의 현재 주소에서 블록이 다시 보여 저장해 둔 모습과의 RGB 차이가 기준보다 작아지면 해당 항목을 지운다. 다른 칸에서 비슷한 모습이 발견됐을 때는 처리 방식이 다르다. 저장된 특징과 다른 칸의 patch 특징 사이의 cosine distance가 세 번 연속 0.02 미만이면 우선순위를 낮추고 추적을 끝낸다. 한 번이라도 일치하지 않으면 우선순위를 다시 높인다.

한 칸에서 우선순위가 높은 항목은 가장 이른 한 건과 가장 최근 두 건까지 남긴다. 512개 slot을 쓰면 표 전체에 최대 128건을 넣을 수 있고, 그 안에서 우선순위가 낮은 항목은 모든 칸을 합쳐 최대 32건이다. 전체 한도를 넘으면 다른 곳에서 가장 오래 연속으로 관측된 낮은 우선순위의 항목부터 뺀다. 그래도 넘치면 높은 우선순위의 항목 중 저장 직전에 안정적으로 보인 시간이 짧았던 것부터 지운다. [§3.2](https://arxiv.org/pdf/2612.50662v1#page=7) · [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)

### 현재 화면의 어느 patch가 블록을 읽나?

컵을 들어 올리기 직전으로 돌아가자. 18개 층 각각에서 p′의 patch는 현재 언어·영상 token과 표의 p′행을 한 번의 attention으로 함께 읽는다. 다른 행은 가린다. 저장된 key를 rank-16 residual adapter로 보정한 뒤 현재 컵의 위치를 써서 RoPE를 적용한다. Value는 별도 adapter로 보정하고, 이후 이 칸에 몇 건이 더 들어왔는지와 현재 상태를 더한다. 상태는 가려짐, 가려진 채 이동함, 다른 곳에서 보임으로 나뉜다. 두 adapter 모두 행렬 한쪽을 0으로 초기화한다. 층마다 학습하는 bias로 표의 점수를 조절하고, 같은 softmax 안에서 현재 정보와 과거 정보에 줄 가중치를 정한다. [§3.3, Eqs. 3–4](https://arxiv.org/pdf/2612.50662v1#page=8)

그리퍼가 몇 번 움직였는지 물으면 앞서 제외한 팔 동작이 중요해진다. 각 patch에는 첫 층에 들어가기 전에 그 칸에 투영된 그리퍼 개폐 전환 횟수와 이 칸의 첫 전환이 전체 episode에서 몇 번째였는지를 넣는다. 별도의 **event log**는 팔까지 포함해서 장면 변화를 검사한다. 어느 한 칸이라도 바뀔 때만 counter가 증가한다. 같은 자세로 수백 step을 기다려도 이 시간축에서는 과거 관측의 자리가 밀려나지 않는다. [§3.1](https://arxiv.org/pdf/2612.50662v1#page=7)

표에 128건을 채우고 256개 행의 부가 정보에 한 칸을 배정하면 512개 중 log에 쓸 수 있는 slot은 최대 383개다. 표를 덜 채우면 log에 더 쓸 수 있다. 현재 frame을 제외하고 변화 횟수 기준으로 균등하게 과거 관측을 뽑아 최대 64장까지 담아 본다. 각 장은 처음에 16개 token으로 구성된다. 한 token이 맡은 4 × 4 영역의 patch 16개가 모두 다음 표본과 비교해 평균 절대 RGB 차이가 0.08 미만이면 중복으로 본다. 마지막 표본은 현재 화면과 비교한다. 공간이 모자라면 중복 token 중 오래된 것부터 빼고, 그래도 공간이 부족하면 남은 것 중 오래된 순으로 뺀다. [Eq. 1](https://arxiv.org/pdf/2612.50662v1#page=6) · [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)

### 시연에서 다음 action까지

과제마다 시연 100개가 있다. 학습 전에 같은 규칙의 manager와 writer로 시연을 재생해 각 시점에 사용할 수 있었던 기억을 미리 계산한다. 사전 학습된 π₀.₅에서 vision tower를 고정하고 VLM backbone, 표를 읽는 adapter, log modulator, flow-matching action expert를 함께 학습한다. Batch size는 64, 기본 learning rate는 0.0001이고 총 80,000 step을 학습한다. 감독 신호는 시연 동작에 대한 action loss 하나다. 어느 컵에 attention을 줘야 하는지 알려 주는 별도 정답은 없다. [§3.3](https://arxiv.org/pdf/2612.50662v1#page=8) · [Appendix D](https://arxiv.org/pdf/2612.50662v1#page=21)

실행할 때 action expert는 블록의 특징을 읽어 들인 현재 입력의 token 묶음과 modulator를 거친 log를 받는다. 여기서 연속 제어 명령 여러 개를 묶은 action chunk를 만들어 시뮬레이션의 팔을 움직인다. 다음 policy 호출은 그 동작 결과가 반영된 영상을 받는다. Manager는 이 과정에서 네 frame마다 장면을 검사한다. 일반 조건에서는 1,300 step까지 실행할 수 있다. 논문은 시간 측정에서 첫 호출로 실행한 16 step을 명시했고, 한 번에 예측한 전체 길이와 action의 단위는 밝히지 않았다. 컵이 움직인 뒤 선택하는 VideoUnmaskSwap의 test 50회에서 StateKV는 40회, 같은 조건으로 다시 평가한 FrameSamp+Modul은 13회 성공했다. [§4.1](https://arxiv.org/pdf/2612.50662v1#page=9) · [Appendices B–C](https://arxiv.org/pdf/2612.50662v1#page=19)

## 검증 결과

### 전체 성적은 어느 과제에서 올랐나?

RoboMME에서 과제마다 시뮬레이션 test를 50회 진행했다. 짝을 맞춘 비교에서는 FrameSamp+Modul의 공개 checkpoint를 StateKV와 똑같은 800개 episode에서 다시 실행했다. 기존에 발표된 44.5%는 seed 세 개와 seed별 마지막 checkpoint 세 개를 종합한 수치다. 여기서 다시 평가한 checkpoint의 성적은 45.5%였다. 이번 비교에서 두 방식 모두 기억을 읽는 쪽에 최대 512개 slot을 제공한다. [Table 2](https://arxiv.org/pdf/2612.50662v1#page=10) · [Appendix C](https://arxiv.org/pdf/2612.50662v1#page=20)

| RoboMME test | FrameSamp+Modul 재평가 | StateKV | 성공률 차이(%p) |
| --- | ---: | ---: | ---: |
| 물체 영속성(Permanence) | 49/200 (24.5%) | 167/200 (83.5%) | +59.0 |
| 시각 단서 참조(Reference) | 72/200 (36.0%) | 90/200 (45.0%) | +9.0 |
| 횟수 세기(Counting) | 140/200 (70.0%) | 116/200 (58.0%) | −12.0 |
| 궤적 모방(Imitation) | 103/200 (51.5%) | 82/200 (41.0%) | −10.5 |
| 전체 16개 과제 | 364/800 (45.5%) | 455/800 (56.9%) | +11.4 |

물체 영속성 네 과제에서만 성공이 118회 늘었다. 나머지 12개 과제에서는 600회 중 315회에서 288회로 4.5%p 낮아졌다. 이 차이의 95% 신뢰구간은 −8.5에서 −0.5%p다. 각 50회 중 성공 횟수를 보면 PickHighlight는 9회에서 30회로 늘었지만 StopCube는 24회에서 9회로, PatternLock은 27회에서 13회로 줄었다. 저자는 비슷한 token을 덜어 내면서 반복 동작 사이의 차이나 미세한 궤적 정보까지 잃었을 가능성을 제기한다. 전체 차이의 95% 신뢰구간인 +7.9에서 +14.9%p는 짝을 맞춘 episode를 다시 뽑을 때의 변동을 반영한다. StateKV의 학습 seed는 설정마다 하나다. [§§4.1–4.2](https://arxiv.org/pdf/2612.50662v1#page=9) · [§4.5](https://arxiv.org/pdf/2612.50662v1#page=12)

{% assign ablation = page.figures[2] %}
{% include paper-figure.html figure=ablation lang="ko" %}

### 과거 장면이 남아 있어도 주소를 옮겨야 할까?

**고정된 경로 재생.** 저자는 FrameSamp+Modul로 기록한 validation 경로 800개를 다시 재생했다. 64개 slot에서 컵을 따라 주소를 옮기는 migration을 꺼도 전체 frame 복구 가능성을 나타내는 지표는 0.962로 같았다. 이 지표는 log나 조건을 만족하는 표의 항목에서 단서를 되찾을 수 있거나 현재 화면에서 단서가 보이면 인정하고, 16개 과제에 같은 비중을 줘 평균을 낸다. [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=18)

다음으로 선택 시점에 숨은 블록의 위치를 화면에 투영하고, 그 주위 3 × 3칸 안에 가려지기 전 patch가 저장돼 있는지 확인했다. 이 기준으로 물체 영속성 네 과제의 평균 적중률은 0.99에서 0.71로 떨어졌다. 경로 재생에서 frame마다 이동을 추적할 자료는 컵 위치를 바꾸는 두 과제에만 있었다. VideoUnmaskSwap은 0.98에서 0.37로, ButtonUnmaskSwap은 0.98에서 0.47로 하락했다. 이 실험에서는 어느 규칙을 쓰든 기록된 팔의 궤적이 그대로다. [Table 8](https://arxiv.org/pdf/2612.50662v1#page=21)

**Closed-loop 시뮬레이션.** 이번에는 512개 slot으로 학습한 모델을 그대로 두고 RTX PRO 5000에서 평가할 때만 migration을 껐다. Validation 800회 중 성공이 실패로 바뀐 경우가 59회, 그 반대가 10회였다. 위치 갱신을 끄자 성공 횟수가 총 49회 줄었고 그중 44회가 컵 위치를 바꾸는 두 과제에서 나왔다. 각 50회 중 VideoUnmaskSwap은 41회에서 17회로, ButtonUnmaskSwap은 36회에서 16회로 줄었다. 앞의 재생 실험과 같은 방향이지만 slot 수와 경로가 달라 특정 patch를 놓친 일이 어느 실행의 실패로 이어졌는지는 짝지을 수 없다. [§4.4와 Table 4](https://arxiv.org/pdf/2612.50662v1#page=12)

다른 ablation은 각각 다른 설명을 검토한다. RTX PRO 5000에서 표를 빼고 log만으로 학습하면 전체 모델의 58.75%에서 38.12%로 낮아졌다. 이때 빈자리에 같은 byte 크기의 대체 기억을 제공하지 않았다. A100에서는 관리 규칙을 없앤 queue를 쓰면 58.12%에서 45.75%로 낮아졌다. 모든 patch에 모든 행을 열어 준 모델은 58.00%로 차이가 −0.1%p였고, 95% 신뢰구간은 −3.4에서 +2.8%p였다. 이 모델에도 RoPE로 기록한 좌표가 남는다. 현재 주소를 이미 알고 있을 때 다른 행을 강제로 가리는 규칙이 얼마나 더 도움이 되는지는 이 비교만으로 판단하기 어렵다. [Table 4](https://arxiv.org/pdf/2612.50662v1#page=12) · [Table 7](https://arxiv.org/pdf/2612.50662v1#page=21)

{% assign replay = page.figures[3] %}
{% include paper-figure.html figure=replay lang="ko" %}

### 가만히 기다릴 때와 손목이 움직일 때

대기 실험은 물체 영속성 이외의 과제 일곱 개를 골라 조건당 test 350회를 진행했다. 단서가 나타난 뒤 과제 규칙을 충족하는 첫 action chunk 경계에서 300 step 동안 로봇을 멈추고 시간 한도도 300 step 늘렸다. FrameSamp+Modul은 224/350에서 79/350으로 떨어졌다(64.0%에서 22.6%). StateKV는 217/350에서 230/350으로 변했다(62.0%에서 65.7%). StateKV의 변화량에 대한 95% 신뢰구간은 −0.6에서 +8.0%p다. 대기 중에도 성적을 유지했다는 해석을 뒷받침한다. [Table 3a](https://arxiv.org/pdf/2612.50662v1#page=10)

같은 300 step 분량의 동작을 600 step에 걸쳐 천천히 실행하면 StateKV는 43.1%로, 92 step 동안 손목을 흔들고 여덟 step 멈추면 42.0%로 내려갔다. 두 조건 모두 log에 새 변화가 계속 쌓일 수 있다. [Appendix A](https://arxiv.org/pdf/2612.50662v1#page=19)

초록에 나오는 65.7%에서 20.6%로의 하락은 **validation**에서 측정한 FrameSamp+Modul의 결과다. 이때도 300 step 대기 뒤 표시해 둔 446개 event 모두에서 frame이 한 장 이상 남아 있었다. 같은 validation에서 StateKV는 65.4%에서 63.4%로 변했고, 700 step을 기다렸을 때는 61.1%였다. 700 step 대기는 validation에서만 시행했다. [§2.3](https://arxiv.org/pdf/2612.50662v1#page=4) · [Table 3b](https://arxiv.org/pdf/2612.50662v1#page=10)

### Slot 하나에 드는 비용

bfloat16에서 표의 한 항목은 18개 층 × 벡터 2개 × 원소 256개로 18 KiB다. Log의 pooled token 하나는 4 KiB다. 512개 slot을 쓰면 읽는 쪽에 전달되는 특징의 크기가 StateKV에서 최대 3.75 MiB, FrameSamp+Modul에서 2 MiB다. StateKV를 256개 slot으로 줄이면 상한이 1.9 MiB가 되고 test 성적은 473/800(59.1%)이었다. 256개와 512개 조건은 서로 다른 GPU에서 실행했고 학습 seed도 하나씩이라 256개가 최적이라고 결론 내리기는 어렵다. [§4.6](https://arxiv.org/pdf/2612.50662v1#page=13) · [Table 6](https://arxiv.org/pdf/2612.50662v1#page=20)

Manager가 보관하는 과거 영상과 부가 정보는 이 용량 계산에서 빠진다. A100 80 GB 한 장에서 같은 validation 14회를 실행했을 때 FrameSamp+Modul에서 StateKV로 바꾸면 실행 step당 서버 시간은 21.7 ms에서 73.2 ms로, XLA의 최대 메모리는 8.2 GiB에서 25.8 GiB로 늘었다. 시간 측정은 첫 호출과 그때 실행한 16 step을 제외했다. 최대 메모리에는 초기화와 함께 올려 둔 writer 가중치도 포함했다. 쓰기에만 step당 40.2 ms가 들었고, 그중 고정 모델 계산이 34.2 ms, 영상 버퍼 처리가 6.0 ms였다. [Table 5](https://arxiv.org/pdf/2612.50662v1#page=19)

## 추가 분석

필자라면 컵이 움직이는 과제에서 원래 장면을 얼마나 보존했는지와 동작을 결정할 위치에서 필요한 patch를 찾을 수 있는지를 함께 측정하겠다. 같은 경로를 재생해도 두 지표가 서로 다른 결과를 보여 준다. [Table 8](https://arxiv.org/pdf/2612.50662v1#page=21)

**한계(저자).** 카메라가 움직이면 물체가 가만히 있어도 격자상의 위치가 바뀌므로 카메라 자세를 반영하는 주소 체계와 실물 검증이 남아 있다. [§6](https://arxiv.org/pdf/2612.50662v1#page=15)

**확인 제안.** 같은 컵 교환 episode에서 base camera만 정해진 거리만큼 움직이고, 512개 slot 조건에서 영상 격자로 추적할 때와 카메라 자세를 보정할 때의 위치별 적중률과 과제 성공률을 함께 비교하면 어떨까?

### 관련 논문

- [DrillMem에서 고정 policy가 동작하기 전에 planner에 줄 요약·keyframe·영상 구간을 고르는 과정](/paper/p/2612.06747/)
- [RoboMME에서 Astra가 반복 동작의 이력을 보고 VLA 실행을 다시 점검할 시점을 고르는 방법](/paper/p/2612.26742/)
- [PipeKV에서 새 key와 value가 도착하는 동안 직전 영상으로 다음 action 생성을 시작하는 방법](/paper/p/2612.37657/)
