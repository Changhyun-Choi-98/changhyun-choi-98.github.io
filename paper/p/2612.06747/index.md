---
layout: paper-brief
nav_exclude: true
section: paper
title: "DrillMem: Progressive Retrieval over Hierarchical Memory for Long-Horizon Robotic Manipulation"
description: "DrillMem retrieves event summaries, keyframes or video as a robot plans. In RoboMemArena simulation it reached 45.4% success versus 33.8–36.2% with full history."
paper_id: arxiv:2612.06747
permalink: /paper/p/2612.06747/
comment_id: paper-2612.06747
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Haoyue Zhang
  - Xuanzhi Feng
  - Hanyong Wang
  - Ruolan Jiao
  - Weiheng Gao
  - Yongjiang Liu
  - Xiaoyi Pang
  - Jingcai Guo
  - Jie Zhang
  - Song Guo
affiliations:
  - The Hong Kong University of Science and Technology
  - The Hong Kong Polytechnic University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06747v1
aliases: [DrillMem]
resource_links: []
summary: "DrillMem stores one episode's history as events with three aligned views (text summary, object and action record with keyframes, raw video) and lets a 4B decision model open only as much as the next decision needs before a single VLM planner call that directs a frozen π₀.₅ policy. In simulation on RoboMemArena (26 tasks × 5 seeds, 130 rollouts per method), task success was 45.4% against 33.8–36.2% for full context and 37.7–40.0% for planner-driven search, and a single-seed profile measured 41.2–59.6% and 21.7–64.5% lower planning latency per planning turn."
summary_ko: "DrillMem은 한 episode의 history를 event 단위의 세 view(text summary, keyframe이 붙은 object·action 기록, 원본 video)로 저장하고, 4B decision model이 다음 결정에 필요한 깊이까지만 열어 본 뒤 VLM planner를 한 번 호출해 frozen π₀.₅ policy에 instruction을 준다. Simulation benchmark인 RoboMemArena(26 task × 5 seed, method당 rollout 130회)에서 task success rate는 45.4%로 Full Context(33.8–36.2%)와 planner가 직접 검색하는 baseline(37.7–40.0%)보다 높았고, seed 하나로 잰 planning turn당 planning latency는 각각 41.2–59.6%, 21.7–64.5% 짧았다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.agentic-robotics, contribution.method, system.hierarchical-policy, family.vlm, family.vla, agent.episodic-memory, agent.subgoal-planning, agent.replanning, trainstage.training-free, scenario.long-horizon, object.partial-observability, goal.success-improvement, goal.inference-acceleration]
featured_tags: [agent.episodic-memory, system.hierarchical-policy, metric.latency, metric.simulation-success-rate]
conditions:
  - label: "DrillMem system · VLM planner (GPT-6-luna or gemini-3.8-flash) with working memory and an event-aligned L1–L3 memory bank · no training"
    source: "Sections 3.1–3.3 and Appendix B.2"
    tags: [methodrole.proposed-method, lineage.vlm, role.planner, mechanism.retrieval, modality.language]
  - label: "Memory Driller · OmniJev-4B v1.1 on a Qwen3.5-4B backbone · single-pass choice queries, used without further training"
    source: "Section 3.3, Appendix A.3 and Fig. A4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, role.router, adapt.frozen-backbone]
  - label: "Executor · frozen π₀.₅ · fresh 10-step action chunk per call, up to 5 calls per planning turn"
    source: "Appendix A.1, Appendix B.2 and Table A4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, role.executor, adapt.frozen-backbone, ablation.frozen-policy, execution.action-chunking, execution.closed-loop, repro.hyperparameters]
  - label: "RoboMemArena simulation · 26 tasks × 5 seeds = 130 rollouts per planner · DrillMem TSR 45.4% and 45.4%"
    source: "Table 1, Table A5 and Appendix B.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, cameraview.multi-view, scenario.tabletop, scenario.multi-stage, object.occlusion, object.articulated-object, task.pick-and-place, task.pouring, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, repro.seeds]
    sensors: &arena_obs
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, use.policy-input, stage.inference-only]
  - label: "RoboMemArena · Full Context (raw frames with FIFO truncation, no working memory) · TSR 33.8% and 36.2%"
    source: "Table 1 and Appendix B.3"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, eef.parallel-gripper, ablation.frozen-policy, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
    sensors: *arena_obs
  - label: "RoboMemArena · Direct Search-Tool Retrieval (planner Search_Memory calls over a Qwen3-VL-Embedding-2B frame index) · TSR 37.7% and 40.0%"
    source: "Table 1 and Appendix B.3"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.qwen3-vl, agent.tool-use, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, eef.parallel-gripper, ablation.frozen-policy, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
    sensors: *arena_obs
  - label: "RoboMemArena · published reference rows, not rerun · MemoryVLA 15.0%, MemER 27.3%, PrediMem 38.5% TSR"
    source: "Table 1"
    tags: [methodrole.baseline, evalenv.simulation, metric.success-rate]
  - label: "RoboMemArena single-seed profile · planning latency per planning turn · DrillMem 2.56 s and 4.49 s, prompt tokens 8.7k and 32.4k"
    source: "Table 3 and Section 4.3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, envframework.robosuite, goal.compute-efficiency, metric.latency, metric.success-rate, protocol.closed-loop-rollout]
  - label: "RoboMemArena single-seed profile · Full Context 6.33 s and 7.64 s · Direct Search 3.27 s and 12.65 s"
    source: "Table 3"
    tags: [methodrole.baseline, agent.tool-use, evalenv.simulation, sim.mujoco, envframework.robosuite, metric.latency, metric.success-rate]
  - label: "RoboMemArena single-seed ablation · WM Only 1.58 s and 4.16 s · DrillMem-Tool (planner JSON tool calls over the same bank) 4.36 s and 11.31 s"
    source: "Table 3 and Appendix B.3"
    tags: [methodrole.ablation, probe.controlled-ablation, agent.tool-use, evalenv.simulation, sim.mujoco, envframework.robosuite, metric.latency, metric.success-rate]
  - label: "RoboMemArena single-seed ablation · GPT-6-luna · L1 Only 42.3%, L1+L2 42.3%, Forced L3 without the gate 38.5%, full 46.2% TSR"
    source: "Table 4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, envframework.robosuite, metric.success-rate]
  - label: "LIBERO-Pro-Long simulation · 10 libero_10 tasks × 5 perturbation suites × 5 seeds = 250 rollouts · DrillMem 125/250 and 126/250"
    source: "Table 2a and Appendix B.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, sim.mujoco, bench.libero-pro, exposure.out-of-distribution, robust.object-perturbation, robust.visual-shift, unseen.unseen-layout, unseen.unseen-instruction, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, repro.seeds]
  - label: "LIBERO-Pro-Long · Full Context 122/250 and 123/250 · Direct Search-Tool Retrieval 125/250 and 125/250"
    source: "Table 2a"
    tags: [methodrole.baseline, modelname.pi0-5, agent.tool-use, evalenv.simulation, sim.mujoco, bench.libero-pro, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
  - label: "RoboMME simulation on ManiSkill3/SAPIEN · 16 tasks × 10 episodes × 5 seeds = 800 rollouts · Qwen3-VL-4B (SimpleSG) planner · DrillMem 181/800"
    source: "Table 2b and Appendix B.1"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, modelname.pi0-5, evalenv.simulation, sim.sapien, armmodel.franka-panda, object.occlusion, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, repro.seeds]
  - label: "RoboMME · Full Context 165/800 · Direct Search-Tool Retrieval 119/800"
    source: "Table 2b"
    tags: [methodrole.baseline, modelname.qwen3-vl, modelname.pi0-5, agent.tool-use, evalenv.simulation, sim.sapien, protocol.closed-loop-rollout, metric.success-rate, statistics.multiple-seeds]
  - label: "Qualitative case studies · eight selected RoboMemArena rollouts across six tasks with logged retrieval traces"
    source: "Fig. 4, Appendix D and Table A6"
    tags: [evalenv.simulation, protocol.qualitative-demo, probe.error-analysis]
figures:
  - image: /paper/p/2612.06747/images/drillmem-pipeline-overview.png
    alt:
      en: "DrillMem pipeline: trajectory, three memory stores, Memory Driller retrieval through L1, L2 and L3 with sufficiency checks, one VLM planner call and a frozen VLA policy in a closed loop."
      ko: "DrillMem pipeline. Trajectory, 세 가지 memory, sufficiency check를 거치며 L1·L2·L3를 차례로 여는 Memory Driller, 한 번의 VLM planner call, closed loop로 실행하는 frozen VLA policy."
    caption:
      en: "Read the top row left to right for one planning turn. Bottom left shows where history goes: the recent tail stays as frames, and older steps are segmented into events with L1, L2 and L3 views. Bottom right is the Memory Driller's path: each diamond is a sufficiency check, a Yes arrow ends retrieval and sends that level's evidence to the packet, and a No arrow opens the next level."
      ko: "위쪽 행을 왼쪽에서 오른쪽으로 읽으면 planning turn 하나가 된다. 왼쪽 아래는 history가 어디에 저장되는지 보여 준다. 최근 tail은 frame 그대로 남고, 그보다 오래된 step은 L1·L2·L3 view를 가진 event로 나뉜다. 오른쪽 아래는 Memory Driller의 경로다. 마름모는 sufficiency check이고, Yes 화살표는 retrieval을 끝내고 그 level의 evidence를 packet에 넣으며, No 화살표는 다음 level을 연다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06747v1#page=4
  - image: /paper/p/2612.06747/images/drillmem-retrieval-behavior.png
    alt:
      en: "Two bar charts from the single-seed RoboMemArena protocol: total retrieval calls for Direct Search, DrillMem-Tool and DrillMem, and the share of retrievals by memory level for DrillMem-Tool and DrillMem."
      ko: "Single-seed RoboMemArena protocol의 bar chart 두 개. Direct Search, DrillMem-Tool, DrillMem의 총 retrieval call 수와, DrillMem-Tool과 DrillMem의 memory level별 retrieval 비율."
    caption:
      en: "Left: total retrieval calls, with calls per planning turn in parentheses. Compare DrillMem (194, 1.05 per turn) with DrillMem-Tool, where the planner searches the same memory bank (2,222, 12.05). Right: for DrillMem the segments give the level at which a retrieval stopped, 67.5% at L1 text, 9.3% at L2 keyframes and 23.2% at L3 video. The data come from one seed, and the figure does not name the planner."
      ko: "왼쪽은 총 retrieval call 수이고 괄호 안은 planning turn당 call 수다. DrillMem(194회, turn당 1.05회)을 같은 memory bank를 planner가 직접 검색하는 DrillMem-Tool(2,222회, turn당 12.05회)과 비교하면 된다. 오른쪽에서 DrillMem의 각 구간은 retrieval이 멈춘 level이며 L1 text 67.5%, L2 keyframe 9.3%, L3 video 23.2%다. Seed 하나의 결과이고 figure에는 어느 planner인지 적혀 있지 않다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.06747v1#page=7
---

## At a Glance

- **Problem.** A long manipulation task often hinges on a past event that the current camera view no longer shows, such as whether a bottle has already been poured twice. Memory that compresses history when it is written can drop the detail needed later, a fixed package of summaries or keyframes can be the wrong form of evidence, and letting the VLM planner search the archive through repeated tool calls adds seconds to a decision.
- **Contribution.** DrillMem keeps the whole episode, indexes it by event at three levels of detail and hands the search to a small decision model, so the planner runs once per planning turn on a compact evidence packet. Nothing is trained. Every module is a fixed checkpoint.
- **Novelty.** Each event has three aligned views: L1 (text summary and outcome), L2 (objects, actions and keyframes) and L3 (the raw video interval). The Memory Driller, a 4B classifier-style model, answers multiple-choice queries such as "is this evidence sufficient?" and "open the next level or another event?", and stops at the first sufficient level or after three events.
- **Evidence.** Simulation only. On RoboMemArena, with 26 tasks × 5 seeds (130 rollouts per method and planner), task success was 45.4% with both planners against 33.8% and 36.2% for Full Context and 37.7% and 40.0% for planner-driven keyframe search. In a single-seed profile, total planning latency per planning turn was 2.56 s and 4.49 s, which is 41.2–59.6% below Full Context and 21.7–64.5% below planner-driven search.
- **Limitation.** There is no real-robot test, and the memory covers only the episode in progress. The latency, token and component ablations come from one seed, and the measurement hardware is not reported. On the shorter LIBERO-Pro-Long tasks the three methods were within 3 of 250 rollouts of each other.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

DrillMem is a dual system. A vision-language model (VLM) planner writes one short instruction at a time, and a vision-language-action (VLA) policy turns that instruction and the current camera images into robot actions. The paper adds what sits between the two: three memory stores and a small model that searches them. All models run as fixed checkpoints, so there is no training stage, no loss and no training data. Deployment is the only mode. [Section 3.1](https://arxiv.org/pdf/2612.06747v1#page=3) · [Appendix B.2](https://arxiv.org/pdf/2612.06747v1#page=17)

**Input.** The task is one natural-language instruction. Each control step gives an observation with a third-person RGB image, a wrist RGB image (256 × 256 each in RoboMemArena) and proprioception, which here means joint states, end-effector pose and velocity, and gripper opening. Depth, force and touch are not among the listed inputs. The control rate in Hz and the action space and frame of the executor are not specified in the paper, which describes actions only as continuous.

| Component | Model (all frozen) | Receives | Returns |
| --- | --- | --- | --- |
| Memory writer | Same VLM as the planner | 8 sampled two-camera timepoints from the current window, proprioception, issued instructions | Events with an L1 summary and outcome, and L2 objects, actions, state changes and up to 6 keyframes. L3 is a time index into the raw log |
| Memory Driller | OmniJev-4B v1.1, a third-party model built on Qwen3.5-4B with LoRA and classification heads | Task, current goal, working memory, candidate summaries, up to 8 images | Probabilities over fixed choices in one forward pass, with no generated text |
| VLM planner | GPT-6-luna or gemini-3.8-flash, and Qwen3-VL-4B (SimpleSG) on RoboMME | Recent memory, working memory, evidence packet | Ten text fields, including one instruction and the updated working memory |
| VLA executor | π₀.₅ checkpoint released for each benchmark | Latest two images, proprioception, instruction | A 10-step action chunk |

The steps below follow RoboMemArena Task 7, "Pour tomato sauce over the frypan twice and place the sauce bottle into the bowl drainer", in the rollout the authors trace in Appendix D.3.

1. **Act.** The planner issues one atomic instruction. A scheduler holds it for up to N = 5 VLA calls. Each call reads the newest images and proprioception and predicts a fresh chunk of H = 10 actions, so a planning turn lasts at most 50 control steps before the planner runs again. For a gripper open or close instruction the turn returns early once both finger joints stay within 0.002 rad of the target for 3 steps. The planner then receives a summary of the turn with the number of steps executed and the return status. [Appendix A.1](https://arxiv.org/pdf/2612.06747v1#page=12) · [Table A4](https://arxiv.org/pdf/2612.06747v1#page=19)
2. **Write events.** All raw observations and actions are kept. Whenever 160 unindexed steps have accumulated, the writer partitions the oldest 140 into events and leaves a 20-step tail as overlap for the next window. Event boundaries must fall on the anchor timepoints supplied to the writer. Anchors are sampled at window and publish edges, at changes of instruction and at gripper state changes, and the remaining slots are filled with evenly spaced observations. The writer's prompt states that the task and the commanded instruction are "intent, never evidence of completion" and that uncertain outcomes are marked unknown. In the Task 7 rollout the first pour became an event over observations 807–840 whose L1 summary reads "The robot tilts the tomato sauce bottle above the frypan to prepare for pouring; observed outcome: unknown". [Appendix A.2](https://arxiv.org/pdf/2612.06747v1#page=12) · [Fig. A2](https://arxiv.org/pdf/2612.06747v1#page=15)
3. **Keep a working memory.** A versioned JSON state, rendered as at most 4,000 characters of text, holds the active subgoal, progress items tagged Confirmed, Inferred or Uncertain (the appendix prompts use Observed, Inferred and Unknown), facts linked to observation or event IDs, and a count of consecutive steps without visible progress. Recent memory is separate: the latest two-camera view, boundary frames of the previous turn and proprioception, up to 20 images. [Section 3.2](https://arxiv.org/pdf/2612.06747v1#page=4) · [Fig. A3](https://arxiv.org/pdf/2612.06747v1#page=17)
4. **Decide whether to look back.** Retrieval starts when the next subtask depends on a fact that is missing or Uncertain in working memory, or when the same subgoal has gone 50 steps without progress. Otherwise the Driller's `need_gate` query returns `no_history`, or a still-valid packet from the previous turn is reused, and the planner runs at once. In Task 7 the planner cannot move the bottle to the drainer until it knows that two pours happened, and a count of past motions is not visible in the current frame. [Section 3.3](https://arxiv.org/pdf/2612.06747v1#page=5) · [Fig. A4](https://arxiv.org/pdf/2612.06747v1#page=18)
5. **Drill.** Candidate events are ranked by lexical Jaccard overlap between tokens from the instruction, the subgoal and the planner's inspection request and tokens from each event's L1 summary and L2 object list, five per page. This ranking is lexical, and the paper describes no embedding search for it. The Driller then answers one multiple-choice query at a time. For the first pouring event it judged the L1 summary insufficient, opened the L2 keyframes (observations 807 and 839), judged them insufficient because boundary frames show the bottle above the pan but not the tipping motion, and opened an L3 slice with dense sampling over observations 807–817, which showed the first pour. One event establishes one pour, so it added the next pouring event and drilled to its L3 slice over observations 1210–1220. The budget is three distinct events per turn, where moving down levels inside one event does not count, three L3 slices per turn and per event, and an 8-image panel of which 2 are the current view. The paper gives no probability threshold for these choices. [Appendix A.3](https://arxiv.org/pdf/2612.06747v1#page=13) · [Appendix D.3](https://arxiv.org/pdf/2612.06747v1#page=25)
6. **Stop and pack.** Retrieval ends when the sufficiency gate passes, the budget is spent or nothing remains to read. If the archive does not hold the evidence, for example because the event was occluded when it happened, the Driller stops with an uncertainty flag and the planner can schedule a re-inspection. The evidence packet lists the cited L1 and L2 text, frames indexed by observation ID and camera, the time intervals it did not cover, conflicts and the stop reason. It is capped at 16 images and 4,000 characters, and images already in recent memory are removed by SHA-256 hash. [Section 3.3](https://arxiv.org/pdf/2612.06747v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.06747v1#page=13)
7. **Plan once.** The planner receives recent memory, working memory and the packet in one call, capped at 36 images. It returns ten labeled fields. Every completion claim or new fact must cite an observation or event ID present in the input, and conclusions drawn from gripper joint readings must be labeled Inferred. In Task 7 the planner treated both pours as complete and moved the bottle to the bowl drainer, and the rollout finished all stages. [Appendix A.1](https://arxiv.org/pdf/2612.06747v1#page=12) · [Fig. A1](https://arxiv.org/pdf/2612.06747v1#page=15)
8. **End the episode.** An episode is cut off at 2,500 environment steps. The simulator registers stage completions, and these give the two metrics: task success rate (TSR, all stages done) and cumulative success rate (CSR, the share of intermediate subgoals done). The paper describes no human intervention during a rollout and does not say whether simulation time advances while the planner computes.

## Evidence

Every experiment is a closed-loop rollout in simulation. The paper has no real-robot or offline evaluation. Within a planner group the compared methods share the planner, the frozen π₀.₅ executor, the camera views and the environment seeds, and differ only in how history is stored and accessed. [Section 4.1](https://arxiv.org/pdf/2612.06747v1#page=6) · [Appendix B.3](https://arxiv.org/pdf/2612.06747v1#page=19)

- **RoboMemArena** runs on MuJoCo with the LIBERO/robosuite framework, a 7-DoF Franka Emika Panda arm with a parallel-jaw gripper, and third-person and wrist RGB cameras. Its 26 tasks fall into four suites (Transferring 4, Occlusion 11, Counting 7, Sequence 4) and average over 1,000 control steps and 5.81 subtasks. In 68.9% of subtasks (104/151) the needed evidence is not visible in the current frame.
- **LIBERO-Pro-Long** applies the five LIBERO-PRO perturbations (Swap, Object, Task, Env. and Lan.) to the 10 multi-stage `libero_10` tasks, giving 50 cases per seed. The paper does not describe the robot or cameras for this benchmark.
- **RoboMME** runs on ManiSkill3/SAPIEN with a 7-DoF Franka Emika Panda arm. It has 16 tasks in four suites (Counting, Permanence, Reference, Imitation), and some tasks are conditioned on a video demonstration.
- **Full Context**, the first baseline, appends raw frames and past action records to the prompt in order and drops the oldest frames first when the context limit is reached. It has no working memory and no memory bank.
- **Direct Search-Tool Retrieval**, the second baseline, keeps the same working memory, visual budget and execution loop as DrillMem. The planner writes free-form `Search_Memory` queries, which are matched to archived frames by Qwen3-VL-Embedding-2B similarity and return up to 16 images per turn.

| Benchmark · planner | Rollouts per method | Full Context | Direct Search | DrillMem |
| --- | --- | --- | --- | --- |
| RoboMemArena · GPT-6-luna, TSR / CSR | 130 = 26 tasks × 5 seeds | 33.8% / 56.4% | 37.7% / 58.7% | **45.4% / 65.9%** |
| RoboMemArena · gemini-3.8-flash, TSR / CSR | 130 | 36.2% / 56.2% | 40.0% / 63.1% | **45.4% / 66.3%** |
| LIBERO-Pro-Long · GPT-6-luna | 250 = 50 cases × 5 seeds | 122/250 | 125/250 | 125/250 |
| LIBERO-Pro-Long · gemini-3.8-flash | 250 | 123/250 | 125/250 | 126/250 |
| RoboMME · Qwen3-VL-4B (SimpleSG) | 800 = 16 tasks × 10 episodes × 5 seeds | 165/800 | 119/800 | **181/800** |

Sources: [Table 1](https://arxiv.org/pdf/2612.06747v1#page=6) and [Table 2](https://arxiv.org/pdf/2612.06747v1#page=8). For RoboMemArena the paper prints five-seed mean percentages without per-seed values or intervals. With GPT-6-luna, 45.4%, 37.7% and 33.8% of 130 correspond to 59, 49 and 44 rollouts (converted here from the percentages). Three earlier systems appear in Table 1 as published numbers that were not rerun on these seeds: MemoryVLA 15.0%, MemER 27.3% and PrediMem 38.5% TSR.

The gain is uneven across tasks. Occlusion is DrillMem's weakest suite at 25.5% and 29.1% TSR, 1.8–1.9 points above Direct Search. Tasks 4, 5, 12 and 14, all multi-drawer occlusion tasks, stayed at 0% for every method. On Task 15 (pour milk twice) DrillMem reached 60% and 40% while both baselines scored 0%. On Task 23 with GPT-6-luna, DrillMem scored 60% against 80% for Full Context and 100% for Direct Search, although the same task serves as a Full Context failure case in Fig. 4a. Each per-task value is five rollouts. On LIBERO-Pro-Long, Swap stayed at 16–18% and Task at 28% for every method, which the authors attribute to the shared frozen executor. On RoboMME, DrillMem led on Imitation (15.5% against 4.0% and 3.5%) but trailed Full Context on Counting (37.5% against 42.5%) and Direct Search on Permanence (11.5% against 16.0%). [Table A5](https://arxiv.org/pdf/2612.06747v1#page=21) · [Section 4.2](https://arxiv.org/pdf/2612.06747v1#page=7)

The efficiency numbers use a separate single-seed protocol on RoboMemArena, which adds two variants. WM Only keeps working memory and turns retrieval off. DrillMem-Tool uses the same L1–L3 bank, but the planner drills through JSON tool calls. Each cell gives GPT-6-luna / gemini-3.8-flash.

| Variant | Plan latency (s) | Retrieval latency (s) | Prompt tokens (k) | TSR (%) |
| --- | --- | --- | --- | --- |
| Full Context | 6.33 / 7.64 | 0.00 / 0.00 | 191.1 / 248.2 | 30.8 / 42.3 |
| WM Only | 1.58 / 4.16 | 0.00 / 0.00 | 6.9 / 29.7 | 38.5 / 42.3 |
| Direct Search | 3.27 / 12.65 | 1.92 / 6.78 | 11.7 / 58.9 | 30.8 / 38.5 |
| DrillMem-Tool | 4.36 / 11.31 | 2.27 / 5.80 | 13.7 / 60.8 | 38.5 / 38.5 |
| DrillMem | 2.56 / 4.49 | 0.36 / 0.25 | 8.7 / 32.4 | **46.2 / 46.2** |

Source: [Table 3](https://arxiv.org/pdf/2612.06747v1#page=8). All values are per planning turn, where a turn is one planner decision followed by up to five VLA calls. "Plan latency" is the total planning latency of that turn, and "retrieval latency" is the part spent on retrieval. The reductions quoted in the abstract are ratios of plan latency: 6.33 → 2.56 s (−59.6%) and 7.64 → 4.49 s (−41.2%) against Full Context, and 3.27 → 2.56 s (−21.7%) and 12.65 → 4.49 s (−64.5%) against Direct Search. WM Only is faster than DrillMem with both planners. The paper does not specify the seed or the number of rollouts in this protocol, the measurement hardware, or whether API round-trip time and the memory writer's calls are counted. The TSR values are multiples of 1/26 (46.2% is 12/26), which is consistent with one rollout per task.

With GPT-6-luna under the same single-seed protocol, restricting the levels gave TSR / CSR of 38.5 / 58.0 for WM Only, 42.3 / 58.2 for L1 only, 42.3 / 61.6 for L1 and L2, and 46.2 / 65.4 for the full system. Forcing L3 on every query without the sufficiency gate gave 38.5 / 60.3. [Table 4](https://arxiv.org/pdf/2612.06747v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

For Task 7, the appendix also traces one rollout of each baseline. Full Context lost the frames of the first pour to truncation, logged the pour count as Unknown and ended at 66.7% stage completion. Direct Search issued five queries, received 8 timepoints with an 810-observation gap from the first and no match from the other four, and also ended at 66.7%. The DrillMem rollout traced above reached 100%. These are selected single episodes. [Table A6](https://arxiv.org/pdf/2612.06747v1#page=22)

## Further Analysis

DrillMem targets decisions that depend on a past event whose required evidence differs from case to case: a milestone can be checked in text, a placement in a keyframe and a repeated motion only in video. A reader can reuse the division of labor, in which a small classifier-style model does the intermediate inspection under a fixed budget and the large planner runs once, together with the record format: facts tagged as observed, inferred or unknown with source IDs, and a packet that states what it did not cover and why retrieval stopped.

**Limits stated by the authors.** The paper has no limitations section, but its text concedes that occlusion can hide evidence even in stored history, that LIBERO-Pro-Long errors are governed by the frozen executor, and that extra frames can hurt a 4B planner on RoboMME Counting. [Section 4.2](https://arxiv.org/pdf/2612.06747v1#page=7)

**Limits in my reading.** Full Context has no working memory, so its five-seed gap to DrillMem combines working memory, the memory bank and the Driller, and WM Only, the variant that would separate them, appears only in the single-seed table. There it matches or beats both planner-driven retrieval variants and trails DrillMem by 7.7 and 3.9 TSR points, or two and one rollouts if each of the 26 tasks ran once. The abstract also joins five-seed success rates and single-seed latency in one sentence, the Driller's own decision accuracy is not measured, and all memory lives inside one simulated episode. [Table 3](https://arxiv.org/pdf/2612.06747v1#page=8)

**Proposed check.** Run WM Only and DrillMem-Tool under the five-seed protocol, 130 rollouts each, and report per-seed TSR together with planning latency and the measurement hardware. This would show how much of the 5.4–11.6 point gain remains over working memory alone and whether the single-seed ordering holds.

### Related Papers

- [How TouchMem ties tactile readings to reusable code](/paper/p/2612.01109/)
- [How DexMem remembers fingertip events after contact ends](/paper/p/2612.21537/)
- [How WorldMemory reconstructs earlier observations to remember hidden objects](/paper/p/2612.18403/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Long-horizon manipulation에서는 지금 camera에 보이지 않는 과거 event가 다음 결정을 좌우할 때가 많다. 예를 들어 병을 이미 두 번 부었는지는 현재 frame만으로 알 수 없다. History를 저장할 때 압축하는 memory는 나중에 필요한 detail을 잃을 수 있고, 정해진 summary나 keyframe만 미리 넣는 방식은 필요한 evidence의 형태와 어긋날 수 있다. VLM planner가 tool call을 반복해 archive를 검색하면 결정 하나에 latency가 초 단위로 늘어난다.
- **기여.** DrillMem은 episode 전체를 보존하면서 event 단위로 세 level의 detail로 index하고, 검색은 작은 decision model에 맡긴다. 그래서 planner는 planning turn마다 compact한 evidence packet을 받아 한 번만 실행된다. 학습하는 부분은 없고 모든 module이 고정 checkpoint다.
- **Novelty.** 각 event는 서로 정렬된 세 view를 갖는다. L1은 text summary와 outcome, L2는 object·action 기록과 keyframe, L3는 원본 video 구간이다. 4B 크기의 classifier형 model인 Memory Driller가 "이 evidence로 충분한가", "다음 level을 열 것인가, 다른 event를 볼 것인가" 같은 multiple-choice query에 답하고, 처음으로 충분하다고 판단한 level에서 또는 event 3개를 본 뒤 멈춘다.
- **검증.** 전부 simulation이다. RoboMemArena의 26 task × 5 seed(method·planner당 rollout 130회)에서 task success rate는 두 planner 모두 45.4%였다. Full Context는 33.8%와 36.2%, planner가 keyframe을 직접 검색하는 baseline은 37.7%와 40.0%였다. Seed 하나로 잰 planning turn당 total planning latency는 2.56 s와 4.49 s로, Full Context보다 41.2–59.6%, planner 직접 검색보다 21.7–64.5% 짧았다.
- **한계.** Real robot 실험이 없고, memory는 진행 중인 episode 하나에 한정된다. Latency, token, component ablation은 seed 하나의 결과이며 측정 hardware가 보고되지 않았다. Episode가 더 짧은 LIBERO-Pro-Long에서는 세 method의 차이가 250 rollout 중 3회 이내였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

DrillMem은 dual system이다. Vision-language model(VLM) planner가 짧은 instruction을 한 번에 하나씩 쓰고, vision-language-action(VLA) policy가 그 instruction과 현재 camera image를 받아 robot action을 낸다. 이 논문이 더한 것은 둘 사이에 놓이는 세 가지 memory와, 그 memory를 검색하는 작은 model이다. 모든 model을 고정 checkpoint로 쓰기 때문에 training 단계도, loss도, training data도 없다. Deployment가 유일한 mode다. [Section 3.1](https://arxiv.org/pdf/2612.06747v1#page=3) · [Appendix B.2](https://arxiv.org/pdf/2612.06747v1#page=17)

**Input.** Task는 natural-language instruction 하나로 주어진다. Control step마다 들어오는 observation은 third-person RGB image, wrist RGB image(RoboMemArena에서는 각각 256 × 256), proprioception이다. 여기서 proprioception은 joint state, end-effector pose와 velocity, gripper opening을 뜻한다. Depth, force, touch는 input 목록에 없다. Control rate(Hz)와 executor의 action space·frame은 논문에 명시되지 않았고, action은 continuous라고만 적혀 있다.

| Component | Model (모두 frozen) | 받는 것 | 내보내는 것 |
| --- | --- | --- | --- |
| Memory writer | Planner와 같은 VLM | 현재 window에서 sampling한 two-camera timepoint 8개, proprioception, 내려진 instruction | L1 summary와 outcome, L2 object·action·state change와 keyframe 최대 6개를 가진 event. L3는 raw log를 가리키는 time index다 |
| Memory Driller | OmniJev-4B v1.1. Qwen3.5-4B에 LoRA와 classification head를 붙인 third-party model이다 | Task, 현재 goal, working memory, 후보 event의 summary, image 최대 8장 | Forward pass 한 번으로 정해진 choice별 probability를 내며 text는 생성하지 않는다 |
| VLM planner | GPT-6-luna 또는 gemini-3.8-flash. RoboMME에서는 Qwen3-VL-4B (SimpleSG) | Recent memory, working memory, evidence packet | Instruction 하나와 update된 working memory를 포함한 text field 10개 |
| VLA executor | Benchmark별로 공개된 π₀.₅ checkpoint | 최신 image 2장, proprioception, instruction | 10-step action chunk |

아래 단계는 RoboMemArena Task 7 "Pour tomato sauce over the frypan twice and place the sauce bottle into the bowl drainer"를 따라간다. 저자들이 Appendix D.3에서 추적한 rollout이다.

1. **실행한다.** Planner가 atomic instruction 하나를 낸다. Scheduler는 이 instruction을 최대 N = 5번의 VLA call 동안 유지한다. 각 call은 최신 image와 proprioception을 읽고 H = 10개의 action으로 된 chunk를 새로 predict한다. 따라서 planning turn 하나는 최대 50 control step이고, 그 뒤 planner가 다시 실행된다. Gripper를 열거나 닫는 instruction에서는 두 finger joint가 target의 0.002 rad 이내에 3 step 머물면 turn이 일찍 끝난다. Planner는 실행한 step 수와 return status가 담긴 turn summary를 받는다. [Appendix A.1](https://arxiv.org/pdf/2612.06747v1#page=12) · [Table A4](https://arxiv.org/pdf/2612.06747v1#page=19)
2. **Event를 기록한다.** Raw observation과 action은 모두 보관한다. Index되지 않은 step이 160개 쌓일 때마다 writer가 오래된 140 step을 event로 나누고, 남은 20-step tail은 다음 window와의 overlap으로 둔다. Event boundary는 writer에 주어진 anchor timepoint에만 놓을 수 있다. Anchor는 window와 publish 구간의 양 끝, instruction이 바뀐 시점, gripper state가 바뀐 시점에서 뽑고, 남는 자리는 일정한 간격의 observation으로 채운다. Writer의 prompt는 task와 명령한 instruction이 "intent, never evidence of completion"이라고 명시하고, 불확실한 outcome은 unknown으로 적게 한다. Task 7 rollout에서 첫 번째 pour는 observation 807–840 구간의 event가 됐고, L1 summary는 "The robot tilts the tomato sauce bottle above the frypan to prepare for pouring; observed outcome: unknown"이었다. [Appendix A.2](https://arxiv.org/pdf/2612.06747v1#page=12) · [Fig. A2](https://arxiv.org/pdf/2612.06747v1#page=15)
3. **Working memory를 유지한다.** Version이 붙은 JSON state를 최대 4,000자의 text로 rendering한 것이다. Active subgoal, Confirmed·Inferred·Uncertain tag가 붙은 progress 항목(appendix의 prompt에서는 Observed·Inferred·Unknown), observation ID나 event ID에 연결된 fact, 눈에 보이는 progress 없이 이어진 step 수를 담는다. Recent memory는 이와 별개로, 최신 two-camera view, 직전 turn의 boundary frame, proprioception을 최대 20장까지 담는다. [Section 3.2](https://arxiv.org/pdf/2612.06747v1#page=4) · [Fig. A3](https://arxiv.org/pdf/2612.06747v1#page=17)
4. **과거를 볼지 정한다.** 다음 subtask가 working memory에 없거나 Uncertain인 fact에 의존할 때, 또는 같은 subgoal에서 progress 없이 50 step이 지났을 때 retrieval이 시작된다. 그렇지 않으면 Driller의 `need_gate` query가 `no_history`를 반환하거나 직전 turn의 packet이 아직 유효하면 그것을 다시 쓰고, planner가 바로 실행된다. Task 7에서 planner는 pour가 두 번 끝났다는 것을 알아야 병을 drainer로 옮길 수 있는데, 과거 동작의 횟수는 현재 frame에 보이지 않는다. [Section 3.3](https://arxiv.org/pdf/2612.06747v1#page=5) · [Fig. A4](https://arxiv.org/pdf/2612.06747v1#page=18)
5. **Drill한다.** 후보 event는 lexical Jaccard overlap으로 순위를 매겨 한 page에 5개씩 준다. Instruction, subgoal, planner의 inspection 요청에서 뽑은 token과 각 event의 L1 summary·L2 object 목록에서 뽑은 token을 비교한다. 이 ranking은 lexical matching이고, 논문은 이 단계에 embedding search를 쓴다고 적지 않았다. 그다음 Driller가 multiple-choice query에 하나씩 답한다. 첫 번째 pour event에서는 L1 summary를 insufficient로 판단해 L2 keyframe(observation 807과 839)을 열었다. Boundary frame에는 병이 pan 위에 있는 모습만 있고 기울이는 동작은 없어서 이것도 insufficient로 판단했고, L3 slice를 observation 807–817 구간의 dense sampling으로 열어 첫 번째 pour를 확인했다. Event 하나는 pour 한 번만 입증하므로 다음 pour event를 추가해 observation 1210–1220 구간의 L3 slice까지 내려갔다. Budget은 turn당 서로 다른 event 3개(한 event 안에서 level을 내려가는 것은 세지 않는다), turn당·event당 L3 slice 3개, 그리고 8-image panel이며 그중 2장은 현재 view다. 이 choice에 적용하는 probability threshold는 논문에 나와 있지 않다. [Appendix A.3](https://arxiv.org/pdf/2612.06747v1#page=13) · [Appendix D.3](https://arxiv.org/pdf/2612.06747v1#page=25)
6. **멈추고 packet을 만든다.** Sufficiency gate를 통과하거나, budget을 다 쓰거나, 더 읽을 것이 없으면 retrieval이 끝난다. Event가 일어날 때 occlusion이 있었던 경우처럼 archive에 evidence가 없으면 Driller는 uncertainty flag와 함께 멈추고, planner는 re-inspection을 계획할 수 있다. Evidence packet에는 인용한 L1·L2 text, observation ID와 camera로 index한 frame, cover하지 못한 time interval, conflict, stop reason이 들어간다. 상한은 image 16장과 4,000자이고, recent memory에 이미 있는 image는 SHA-256 hash로 걸러 낸다. [Section 3.3](https://arxiv.org/pdf/2612.06747v1#page=5) · [Appendix A.2](https://arxiv.org/pdf/2612.06747v1#page=13)
7. **Planner를 한 번 실행한다.** Planner는 recent memory, working memory, packet을 한 번의 call로 받으며 image는 최대 36장이다. 출력은 label이 붙은 field 10개다. 완료 주장이나 새 fact에는 input에 있는 observation ID나 event ID를 인용해야 하고, gripper joint 값에서 끌어낸 결론은 Inferred로 표시해야 한다. Task 7에서 planner는 두 번의 pour가 끝났다고 보고 병을 bowl drainer로 옮겼고, rollout은 모든 stage를 마쳤다. [Appendix A.1](https://arxiv.org/pdf/2612.06747v1#page=12) · [Fig. A1](https://arxiv.org/pdf/2612.06747v1#page=15)
8. **Episode를 끝낸다.** Episode는 2,500 environment step에서 끊는다. Simulator가 stage 완료를 기록하고, 여기서 두 metric이 나온다. Task success rate(TSR)는 모든 stage를 마친 비율이고, cumulative success rate(CSR)는 중간 subgoal을 마친 비율이다. Rollout 도중 사람이 개입하는 절차는 논문에 없고, planner가 계산하는 동안 simulation time이 흐르는지도 명시되지 않았다.

## 검증 결과

모든 실험은 simulation에서의 closed-loop rollout이다. Real robot 평가와 offline 평가는 없다. 같은 planner group 안에서 비교한 method들은 planner, frozen π₀.₅ executor, camera view, environment seed를 공유하고 history를 저장하고 꺼내 쓰는 방식만 다르다. [Section 4.1](https://arxiv.org/pdf/2612.06747v1#page=6) · [Appendix B.3](https://arxiv.org/pdf/2612.06747v1#page=19)

- **RoboMemArena**는 MuJoCo와 LIBERO/robosuite framework 위에서 돌아가며, parallel-jaw gripper를 단 7-DoF Franka Emika Panda arm과 third-person·wrist RGB camera를 쓴다. 26개 task가 네 suite(Transferring 4, Occlusion 11, Counting 7, Sequence 4)로 나뉘고, 평균 1,000 control step 이상, task당 subtask 5.81개다. Subtask의 68.9%(104/151)는 필요한 evidence가 현재 frame에 보이지 않는다.
- **LIBERO-Pro-Long**은 multi-stage `libero_10` task 10개에 LIBERO-PRO의 perturbation 다섯 가지(Swap, Object, Task, Env., Lan.)를 적용해 seed당 50 case를 만든다. 이 benchmark의 robot과 camera 구성은 논문에 설명되어 있지 않다.
- **RoboMME**는 ManiSkill3/SAPIEN 위에서 7-DoF Franka Emika Panda arm으로 돌아간다. 16개 task가 네 suite(Counting, Permanence, Reference, Imitation)로 나뉘며 일부 task는 video demonstration을 조건으로 받는다.
- 첫 번째 baseline인 **Full Context**는 raw frame과 과거 action 기록을 시간순으로 prompt에 이어 붙이고, context limit에 닿으면 가장 오래된 frame부터 버린다. Working memory와 memory bank가 없다.
- 두 번째 baseline인 **Direct Search-Tool Retrieval**은 working memory, visual budget, execution loop를 DrillMem과 같게 둔다. Planner가 자유 형식의 `Search_Memory` query를 쓰면 Qwen3-VL-Embedding-2B similarity로 archive의 frame과 matching해 turn당 최대 16장을 돌려준다.

| Benchmark · planner | Method당 rollout | Full Context | Direct Search | DrillMem |
| --- | --- | --- | --- | --- |
| RoboMemArena · GPT-6-luna, TSR / CSR | 130 = 26 task × 5 seed | 33.8% / 56.4% | 37.7% / 58.7% | **45.4% / 65.9%** |
| RoboMemArena · gemini-3.8-flash, TSR / CSR | 130 | 36.2% / 56.2% | 40.0% / 63.1% | **45.4% / 66.3%** |
| LIBERO-Pro-Long · GPT-6-luna | 250 = 50 case × 5 seed | 122/250 | 125/250 | 125/250 |
| LIBERO-Pro-Long · gemini-3.8-flash | 250 | 123/250 | 125/250 | 126/250 |
| RoboMME · Qwen3-VL-4B (SimpleSG) | 800 = 16 task × 10 episode × 5 seed | 165/800 | 119/800 | **181/800** |

출처는 [Table 1](https://arxiv.org/pdf/2612.06747v1#page=6)과 [Table 2](https://arxiv.org/pdf/2612.06747v1#page=8)다. RoboMemArena는 five-seed 평균 percentage만 실려 있고 seed별 값이나 interval은 없다. GPT-6-luna에서 130회의 45.4%, 37.7%, 33.8%는 각각 59회, 49회, 44회에 해당한다(percentage에서 환산한 값이다). Table 1에는 이전 system 세 개의 수치도 있는데, 같은 seed로 다시 실행한 것이 아니라 발표된 값을 옮긴 것이다. TSR은 MemoryVLA 15.0%, MemER 27.3%, PrediMem 38.5%다.

Task에 따라 차이가 고르지 않다. Occlusion은 DrillMem이 가장 약한 suite로, TSR이 25.5%와 29.1%이고 Direct Search보다 1.8–1.9%p 높았다. Multi-drawer occlusion task인 Task 4, 5, 12, 14는 모든 method가 0%였다. Task 15(milk를 두 번 pour)에서는 DrillMem이 60%와 40%, 두 baseline은 0%였다. GPT-6-luna를 쓴 Task 23에서는 DrillMem이 60%, Full Context가 80%, Direct Search가 100%였는데, 이 task는 Fig. 4a에서 Full Context의 failure case로 쓰였다. Task별 값은 각각 rollout 5회다. LIBERO-Pro-Long에서는 method와 상관없이 Swap이 16–18%, Task가 28%였고, 저자들은 공유한 frozen executor를 원인으로 본다. RoboMME에서 DrillMem은 Imitation에서 가장 높았지만(15.5%, 나머지는 4.0%와 3.5%) Counting에서는 Full Context보다 낮았고(37.5% 대 42.5%) Permanence에서는 Direct Search보다 낮았다(11.5% 대 16.0%). [Table A5](https://arxiv.org/pdf/2612.06747v1#page=21) · [Section 4.2](https://arxiv.org/pdf/2612.06747v1#page=7)

Efficiency 수치는 RoboMemArena의 별도 single-seed protocol에서 나왔고, 여기에 variant 두 개가 추가된다. WM Only는 working memory만 두고 retrieval을 끈다. DrillMem-Tool은 같은 L1–L3 bank를 쓰지만 planner가 JSON tool call로 직접 drill한다. 각 cell은 GPT-6-luna / gemini-3.8-flash 순이다.

| Variant | Plan latency (s) | Retrieval latency (s) | Prompt token (k) | TSR (%) |
| --- | --- | --- | --- | --- |
| Full Context | 6.33 / 7.64 | 0.00 / 0.00 | 191.1 / 248.2 | 30.8 / 42.3 |
| WM Only | 1.58 / 4.16 | 0.00 / 0.00 | 6.9 / 29.7 | 38.5 / 42.3 |
| Direct Search | 3.27 / 12.65 | 1.92 / 6.78 | 11.7 / 58.9 | 30.8 / 38.5 |
| DrillMem-Tool | 4.36 / 11.31 | 2.27 / 5.80 | 13.7 / 60.8 | 38.5 / 38.5 |
| DrillMem | 2.56 / 4.49 | 0.36 / 0.25 | 8.7 / 32.4 | **46.2 / 46.2** |

출처는 [Table 3](https://arxiv.org/pdf/2612.06747v1#page=8)이다. 모든 값은 planning turn당이며, turn 하나는 planner의 결정 한 번과 그 뒤 최대 다섯 번의 VLA call이다. "Plan latency"는 그 turn의 total planning latency이고 "retrieval latency"는 그중 retrieval에 쓴 시간이다. Abstract의 감소율은 plan latency의 비율이다. Full Context 대비 6.33 → 2.56 s(−59.6%)와 7.64 → 4.49 s(−41.2%), Direct Search 대비 3.27 → 2.56 s(−21.7%)와 12.65 → 4.49 s(−64.5%)다. WM Only는 두 planner 모두에서 DrillMem보다 빠르다. 이 protocol의 seed 번호와 rollout 수, 측정 hardware, API round-trip time과 memory writer의 call을 포함했는지는 논문에 명시되지 않았다. TSR 값은 모두 1/26의 배수여서(46.2%는 12/26) task당 rollout 1회와 맞아떨어진다.

같은 single-seed protocol에서 GPT-6-luna로 level을 제한하면 TSR / CSR은 WM Only 38.5 / 58.0, L1만 쓰면 42.3 / 58.2, L1과 L2를 쓰면 42.3 / 61.6, 전체 system은 46.2 / 65.4였다. Sufficiency gate 없이 모든 query에서 L3까지 열게 하면 38.5 / 60.3이었다. [Table 4](https://arxiv.org/pdf/2612.06747v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

Appendix는 Task 7에서 두 baseline의 rollout도 하나씩 추적한다. Full Context는 첫 번째 pour의 frame이 truncation으로 빠져 pour 횟수를 Unknown으로 기록했고 stage completion 66.7%로 끝났다. Direct Search는 query를 다섯 번 냈는데, 첫 query에서 810-observation gap이 있는 timepoint 8개를 받았고 나머지 네 번은 match가 없어 역시 66.7%로 끝났다. 위에서 따라간 DrillMem rollout은 100%였다. 모두 골라서 제시한 단일 episode다. [Table A6](https://arxiv.org/pdf/2612.06747v1#page=22)

## 추가 분석

DrillMem이 겨냥한 것은 과거 event에 의존하는 결정이며, 필요한 evidence의 형태가 경우마다 다르다는 점이다. Milestone은 text로, 물체의 위치는 keyframe으로 확인할 수 있지만 반복 동작은 video로만 확인할 수 있다. 가져갈 설계는 역할 분담이다. 작은 classifier형 model이 정해진 budget 안에서 중간 inspection을 맡고 큰 planner는 한 번만 실행된다. 기록 형식도 가져갈 수 있다. Fact마다 observed, inferred, unknown tag와 source ID를 붙이고, packet에는 cover하지 못한 구간과 retrieval이 멈춘 이유를 남긴다.

**저자가 밝힌 한계.** 논문에 limitation section은 없지만, 본문은 저장된 history에서도 occlusion이 evidence를 가릴 수 있다는 점, LIBERO-Pro-Long의 error는 frozen executor가 좌우한다는 점, RoboMME Counting에서는 추가 frame이 4B planner에 오히려 불리할 수 있다는 점을 인정한다. [Section 4.2](https://arxiv.org/pdf/2612.06747v1#page=7)

**필자가 읽은 한계.** Full Context에는 working memory가 없으므로 five-seed에서 DrillMem과 벌어진 차이에는 working memory, memory bank, Driller의 효과가 합쳐져 있고, 이를 분리할 variant인 WM Only는 single-seed table에만 있다. 그 table에서 WM Only의 TSR은 planner가 직접 retrieval을 하는 두 variant와 같거나 높고 DrillMem보다 7.7%p와 3.9%p 낮은데, 26개 task를 한 번씩 실행했다면 rollout 2회와 1회 차이다. Abstract는 five-seed success rate와 single-seed latency를 한 문장에 함께 적었고, Driller 자체의 decision accuracy는 측정하지 않았으며, memory는 simulation의 episode 하나 안에만 있다. [Table 3](https://arxiv.org/pdf/2612.06747v1#page=8)

**확인 제안.** WM Only와 DrillMem-Tool을 five-seed protocol로 각각 rollout 130회 실행하고, seed별 TSR을 planning latency, 측정 hardware와 함께 보고한다. 그러면 5.4–11.6%p의 향상 중 working memory만 쓸 때보다 얼마가 더 남는지, single-seed에서 본 순서가 유지되는지 알 수 있다.

### 관련 논문

- [TouchMem이 촉각 기록과 재사용 가능한 코드를 연결하는 방법](/paper/p/2612.01109/)
- [DexMem이 접촉이 끝난 뒤에도 손끝에 가해진 자극을 기억하는 방식](/paper/p/2612.21537/)
- [WorldMemory가 이전 관측을 복원해 가려진 물체의 위치를 기억하는 방식](/paper/p/2612.18403/)
