---
layout: paper-brief
nav_exclude: true
section: paper
title: "TouchICL: Efficient and Evolving Tactile In-Context Learning for Contact-Rich Robot Manipulation"
description: "Should a robot finish its action chunk after a tactile alert? In matched simulation replays, TouchICL raised success from 68.00% to 74.86% by stopping to reassess."
paper_id: "arxiv:2612.37035"
permalink: /paper/p/2612.37035/
comment_id: paper-2612.37035
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Jiawen Wen", "Yichi Zhang", "Xidong Zhang", "Xuewei Huang", "Wenxuan Song", "Yutian Zhang", "Fucai Zhu", "Haoang Li", "Xiaowen Chu", "Weihao Yuan"]
affiliations: ["The Hong Kong University of Science and Technology (Guangzhou)", "Harbin Institute of Technology", "Zhejiang University", "Nanjing University", "Daimon Robotics"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37035v1
aliases: ["TouchICL", "Tactile In-Context Learning", "Contact-Aware Context Construction", "Adaptive Reasoning Granularity"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37035v1
  - label: Project
    url: https://jeffry-wen.github.io/TouchICL-Project-Page/
summary: "TouchICL lets a fingertip monitor stop a robot between VLM calls. In simulations replayed from the same first alert, stopping to reassess cut peak object travel in the gripper from 3.37 to 1.67 mm over 200 ms and raised success by 6.86 percentage points."
summary_ko: "TouchICL은 VLM이 다음 동작을 정하기 전에 손끝 촉각으로 로봇을 멈출 수 있다. 첫 경보가 울린 동일한 상태에서 simulation을 다시 실행했을 때, 즉시 멈춰 접촉을 재확인하면 200 ms 동안 gripper 안에서 물체가 밀린 최대 거리가 3.37 mm에서 1.67 mm로 줄고 success rate가 6.86%p 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.failure-detection, contribution.method, artifact.controller, system.rua, goal.control-responsiveness, goal.compute-efficiency, goal.success-improvement, repro.hyperparameters]
featured_tags: [system.rua, modality.touch, execution.event-triggered-control, agent.skill-library, trainstage.training-free]
conditions:
  - label: "TouchICL · GPT-6 Astra with 12 fixed skills · UniVTAC 8 tasks, including HDMI and tube insertion"
    source: "§§3.1–4.2, Tables 1a, 7–8, 10, Fig. 3b, Appendices A.2, C.1–2, C.4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.few-shot, role.controller, agent.tool-use, agent.skill-library, agent.replanning, agent.failure-recovery, evalenv.simulation, sim.isaac-sim, bench.univtac, armcount.single-arm, armmodel.franka-panda, morphology.two-finger, modality.proprioception, modality.language, frame.world-frame, action.cartesian-delta, action.gripper-command, control.position-control, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.grasping, task.insertion, task.pick-and-place, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.indentation-map, signal.marker-flow, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "TouchICL · OpenViTac 13 tasks including three Insert Block v2 shapes, gear assembly and weight classification"
    source: "§§3–4, Tables 1c, 7–8, Figs. 1, 3c–d, Appendix B.2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.tool-use, agent.skill-library, agent.replanning, agent.failure-recovery, evalenv.simulation, sim.isaac-sim, bench.openvitac, modality.language, modality.proprioception, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.insertion, task.assembly, task.grasping, task.regrasping, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.indentation-map, signal.marker-flow, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "TouchICL · TacMind 28 tasks · success, episode time, calls and tokens"
    source: "§§3–4.2, Tables 1b, 2, 7–8, §4.4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.skill-library, agent.tool-use, agent.replanning, agent.failure-recovery, evalenv.simulation, sim.isaac-sim, modality.language, modality.proprioception, action.cartesian-delta, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.insertion, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.touch, site.fingertip, granularity.per-finger, signal.indentation-map, signal.marker-flow, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "Local monitor · frozen DINOv3 features locate deformation for depth flow, alongside separate marker matching"
    source: "§3.4 Eq. 5 and Appendix A.3 Algorithm 2"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, trainstage.training-free, mechanism.retrieval, evalenv.simulation, sim.isaac-sim, execution.action-chunking, execution.event-triggered-control, frame.end-effector-frame]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.indentation-map, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "TacTalent · same Astra simulation protocol · 49 tasks and TacMind efficiency"
    source: "§§4.1–4.2, Tables 1–2, Fig. 3"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.isaac-sim, bench.univtac, bench.openvitac, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.grasping, task.insertion, task.assembly, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input]
  - label: "GPT-GEAR · same Astra simulation protocol · 49 tasks and TacMind efficiency"
    source: "§§4.1–4.2, Tables 1–2"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, sim.isaac-sim, bench.univtac, bench.openvitac, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.grasping, task.insertion, task.assembly, metric.success-rate, metric.cycle-time]
  - label: "TacTalent controller · demonstration selection with and without tactile features · 41 annotated events and 120 scenarios"
    source: "§4.4, Table 4, §3.2 and Appendix A.1"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.isaac-sim, bench.univtac, bench.openvitac, dataunit.contact-event, annotation.contact-label, datasource.robot-demonstrations, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "TouchICL · remove context selection, adaptive motion or the fixed library in 120 matched scenarios"
    source: "§4.4, Table 3"
    tags: [methodrole.ablation, family.vlm, evalenv.simulation, sim.isaac-sim, bench.univtac, bench.openvitac, probe.controlled-ablation, execution.action-chunking, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "Replay at the first tactile warning · continue the chunk or interrupt with equal proactive skill access"
    source: "§4.4 and Table 5, §3.4, Appendix A.3"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, probe.controlled-ablation, probe.counterfactual-test, agent.skill-library, agent.failure-recovery, execution.action-chunking, execution.event-triggered-control, statistics.paired-trials, robust.recovery-trial, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, signal.indentation-map, signal.marker-flow, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Skill editing · 120 scenarios for evolution and 120 held-out scenarios across the same 12 tasks"
    source: "§§3.4, 4.4, Fig. 5, Table 9, Appendices B.3–4 and C.3"
    tags: [methodrole.ablation, family.vlm, trainstage.training-free, adapt.frozen-backbone, agent.skill-library, agent.tool-use, evalenv.simulation, sim.isaac-sim, bench.univtac, bench.openvitac, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, exposure.held-out, task.insertion, metric.success-rate]
  - label: "TouchICL · RealMan RM75 and Daimon tactile sensors · gear assembly, key unlocking, board erasing, plate wiping"
    source: "§§4.1, 4.5, Fig. 4, Tables 6 and 11, Appendix D"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.skill-library, agent.failure-recovery, agent.replanning, evalenv.real-robot, armcount.single-arm, task.assembly, task.insertion, task.grasping, task.regrasping, task.wiping, task.tool-use, object.sustained-contact, protocol.closed-loop-rollout, protocol.manual-rating, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, origin.measured, use.policy-input, use.controller-feedback, stage.inference-only]
  - label: "TacTalent · RealMan RM75 and Daimon tactile sensors · same four tasks, five trials each"
    source: "§§4.1, 4.5, Fig. 4, Tables 6 and 11, Appendix D"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armcount.single-arm, task.assembly, task.grasping, task.wiping, task.tool-use, object.sustained-contact, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.37035/images/control-loop.webp
    alt:
      en: "TouchICL selects demonstration clips, chooses a motion mode and checks running actions against recorded fingertip motion."
      ko: "TouchICL이 시연 구간을 고르고 동작 모드를 선택한 뒤 실행 중 손끝 움직임을 시연과 대조하는 구조."
    caption:
      en: "Follow the blue arrow from (a) to (b) for the clips the model sees. The lower Demo row in (c) draws on the original recording, including frames left out of those clips."
      ko: "(a)에서 (b)로 가는 파란 화살표를 따라가면 모델에 전달하는 구간이 보인다. 아래쪽 (c)의 Demo 행에는 해당 구간에서 생략한 프레임까지 포함한 원본 기록을 쓴다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37035v1#page=4
  - image: /paper/p/2612.37035/images/hdmi-stop.webp
    alt:
      en: "Matched HDMI insertion trials show the TacTalent connector above the slot and the TouchICL connector inserted after a tactile warning."
      ko: "동일 seed의 HDMI 삽입에서 TacTalent의 단자는 슬롯 위에 남고 TouchICL은 촉각 경보 뒤 삽입을 마친 모습."
    caption:
      en: "Read the strip above the right gripper. The 14 green squares show commands already executed and the 10 crosses mark those canceled. The labels above the two images count VLM calls for the entire trial."
      ko: "오른쪽 gripper 위의 초록색 14칸이 실행한 명령이고 × 표시 10칸이 취소한 명령이다. 양쪽 사진 위의 calls는 각 시도 전체의 VLM 호출 수다."
    locator: "Fig. 3b · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37035v1#page=7
  - image: /paper/p/2612.37035/images/realman.webp
    alt:
      en: "The RealMan arm backs a gear off the peg slightly and retries, then in a different trial grasps a missed eraser again."
      ko: "RealMan 로봇이 기어를 조금 물렸다가 다시 맞추는 시도와, 놓친 지우개를 다시 잡는 다른 시도."
    caption:
      en: "Read each row as a single trial. Blue frames show a correction with the gear still held. Orange and green mark the test lift and contact check before a new grasp. The fractions summarize five trials each."
      ko: "한 행이 한 번의 시도다. 파란 테두리에서는 기어를 쥔 채 자세를 고친다. 주황색과 초록색은 지우개를 다시 잡기 전의 test lift와 접촉 확인이다. 왼쪽 분수는 각 조건의 5회 결과다."
    locator: "Fig. 4 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.37035v1#page=9
  - image: /paper/p/2612.37035/images/skill-updates.webp
    alt:
      en: "The test success curve peaks after one edit round. The bars count recovered and lost successes relative to the initial library."
      ko: "첫 편집에서 정점을 찍는 test success rate와 초기 skill library를 기준으로 실패를 고친 횟수 및 기존 성공을 잃은 횟수."
    caption:
      en: "Compare the orange bars at rounds 1 and 4. The two snapshots solve nearly the same number of initially failed cases, but the last one loses twice as many earlier successes. Each bar uses round 0 as the reference."
      ko: "1회차와 4회차의 주황색 막대를 비교하면 된다. 초기 실패를 고친 횟수는 비슷하지만 기존 성공을 잃은 횟수는 두 배가 된다. 모든 막대의 비교 기준은 0회차다."
    locator: "Fig. 5 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.37035v1#page=9
---

## At a Glance

- **Problem.** An HDMI plug can catch on the rim while the robot still has ten commands queued. The next vision-language model (VLM) call may come too late to save the grasp.
- **Contribution.** TouchICL lets a frozen VLM plan several steps at once and gives a local tactile monitor the authority to cancel the rest.
- **Novelty.** The model sees short clips selected around contact changes. The monitor keeps the full recording to judge whether fingertip motion is unusual for the movement in progress.
- **Evidence.** From the same first alert in simulation, interrupting the chunk raised success from 68.00% to 74.86%. On four physical tasks, the complete system succeeded in 17 of 20 trials against TacTalent’s 9 of 20.
- **Limitation.** The replay comparison covers trials that triggered an alert. The hardware comparison changes the entire controller, with just five trials per method on each task.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Ten commands the robot never executes

In UniVTAC, a simulated Franka Panda has to align an HDMI connector with a fixed slot. The fingers hide part of the contact. Lowering the hand could drive the plug into the socket or press a corner against the rim. Both outcomes can follow exactly the same command. The difference matters before the next command goes out. [Appendix C.1](https://arxiv.org/pdf/2612.37035v1#page=17) · [Appendix C.4](https://arxiv.org/pdf/2612.37035v1#page=19)

Look at seed 1000002 in Figure 3b. The alert comes at step 17 of the run. Within the interrupted chunk, the robot has executed 14 commands and cancels the remaining 10. The controller returns the executed part, a warning and a fresh observation. The next plan starts from the hand pose the robot actually reached. Using the last target of the original 24 commands would assume that the plug had already moved through the canceled portion. [Fig. 3b](https://arxiv.org/pdf/2612.37035v1#page=7) · [Algorithm 2](https://arxiv.org/pdf/2612.37035v1#page=13)

{% assign hdmi = page.figures[1] %}{% include paper-figure.html figure=hdmi lang="en" %}

To see who made the decision to stop, it helps to follow the same demonstration down two paths. The VLM needs enough evidence to plan the insertion. The monitor needs consecutive samples to recognize what can go wrong between planning calls.

### What goes into the prompt

**Contact-Aware Context Construction (CCC)** builds a set of clips for each demonstration. It takes two numbers per finger per frame from the raw depth image. One measures indentation through the absolute change from the first frame divided by 255. The other measures movement through the magnitude of Farnebäck optical flow between neighboring frames. Each number is the 95th percentile across pixels. A small patch of changing contact can register even when most of the pad is still. [§3.2](https://arxiv.org/pdf/2612.37035v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.37035v1#page=12)

The selector combines these signals with arm and gripper state and an 8 × 8 grayscale thumbnail from each camera. It drops nearly constant channels, scales each remaining change from the initial value by that channel’s range and accounts for the number of channels per group. State, touch and vision get relative weights of 1, 1 and 0.1. Normalized time enters the Gaussian similarity between frames (σ = 0.15). Time alone contributes nothing to the feature change used to detect an event. A long pause therefore counts toward duration without looking like repeated contact. [Eqs. 2–3](https://arxiv.org/pdf/2612.37035v1#page=4)

How much does an extra clip buy? For up to 256 samples spaced over time and up to 256 high-change frames, CCC scores how closely the best selected endpoint represents each sample. Duration and accumulated change each supply half the weight. A greedy pass first selects two endpoints. It adds further pairs only while their gain exceeds 0.015. Pairing the selected endpoints in time order gives the initial cover. A second pass chooses intervals with disjoint interiors by the extra coverage per estimated token, including the cost of the actions between endpoints. It aims for 95% of the initial coverage and falls back to the first cover if it cannot reach that target more cheaply. [Algorithm 1](https://arxiv.org/pdf/2612.37035v1#page=12)

Each clip shows the starting observation, all intervening commands, a record of what ran and the ending observation. Gap markers separate clips. GPT-6 Astra sees these examples alongside the current task, RGB views, camera calibration, robot state, action history and skill state. Arrows on the fingertip depth maps show cumulative marker motion. The local monitor gets the original depth frames and marker coordinates, including samples dropped from the prompt. This is **in-context learning**. The model adapts its next command to the examples it can see. Both paths use fixed model weights, with no task-specific training loss. [§3.1](https://arxiv.org/pdf/2612.37035v1#page=3) · [Appendix C.2](https://arxiv.org/pdf/2612.37035v1#page=18)

### What can change during a chunk

With **Adaptive Reasoning Granularity (ARG)**, Astra chooses a mode and sends an array of 1 to 30 rows with seven numbers each. In UniVTAC the first three values move the hand in world axes in meters. The next three are a world rotation vector in radians. The last sets absolute gripper opening from 0 to 1. The reported gripper state here is the previous command, so a close command alone cannot establish that the plug is secure. The position target starts at the measured hand pose, then accumulates each requested increment. [Table 10](https://arxiv.org/pdf/2612.37035v1#page=18) · [Appendix C.1, P2–P3](https://arxiv.org/pdf/2612.37035v1#page=17)

COARSE covers open space with larger increments. FINE allows small corrections at the socket and earlier requests for feedback. Both use the same 60 Hz command rate and the same per-step limits in UniVTAC, 0.03 m and 0.15 rad. A separate inverse kinematics guard rejects a joint jump above 0.15 rad and drops the remaining commands. A tactile stop has its own conditions. [Table 7](https://arxiv.org/pdf/2612.37035v1#page=13) · [P3, P6](https://arxiv.org/pdf/2612.37035v1#page=17)

1. **Measure two kinds of motion.** While the gripper is judged to be holding an object in FINE, the monitor looks back 3, 12 and 30 steps as data become available. Frozen DINOv3 features locate deformed regions. The first channel tracks corners there with Lucas–Kanade flow and rejects tracks with a forward–backward error of one pixel or more. The second matches gel markers by their resting coordinates. Each channel needs at least five matches to take a coordinatewise median displacement.
2. **Find comparable movements.** The monitor searches the full demonstrations for similar translation and rotation in the starting hand frame, final opening and opening change. Recorded windows can be 1, 3, 6, 12, 20 or 30 steps long, so a slower demonstration can still match. For translation of length p in millimeters and rotation of magnitude r in degrees, the four distance scales are 1 + 0.35p, 2 + 0.35r, 0.12 and 0.04. The monitor keeps up to 20 nearest neighbors within a scaled Euclidean distance of 1 and reranks them using the initial head view when available. Each channel keeps up to five references. A finger and channel need at least three valid references to vote.
3. **Decide whether to brake.** For each valid pair, measure the distance from live displacement to the reference median. Divide by four times the sum of the largest reference deviation and a margin of 0.75 pixels for depth flow or 1.5 for marker motion. The largest ratio wins. The same window length must score above 1 on two consecutive steps while commands remain. A missing or low score resets that window’s counter. The paper gives the stop at step 17 without identifying the winning finger, channel or window. [Eq. 5](https://arxiv.org/pdf/2612.37035v1#page=5) · [Appendix A.3](https://arxiv.org/pdf/2612.37035v1#page=13)

The local decision here is whether to discard commands. [TacFRS uses a learned decoder to revise the next command at 30 Hz](/paper/p/2612.30045/), while [ToaSt exposes estimates such as slip to a running robot program](/paper/p/2612.10533/). These designs give the fast part of the system different jobs. TouchICL leaves the choice of a new motion to Astra.

### What the model does with the warning

The initial library lists 12 human-designed skills by name and selection condition. A warning in a continuing episode requires the model to select one. The tool returns its procedure and exit criteria, and the VLM sends new actions under RECOVER. In Figure 3b the skill is **Verify contact**. The model proposes unloading the tip and moving slightly away from the camera. TouchICL inserts the plug in six VLM calls overall. TacTalent uses 60 and fails on that seed. Across the full HDMI task, both reach 90% success with a budget of 20 trials each. [Table 8](https://arxiv.org/pdf/2612.37035v1#page=14) · [Fig. 3b](https://arxiv.org/pdf/2612.37035v1#page=7) · [Table 1a](https://arxiv.org/pdf/2612.37035v1#page=6)

Appendix C.4 shows a different HDMI skill, **bounded alignment search**. Its eight requested steps illustrate how to check entry. After both pads relax, four steps shift the plug sideways by 1.4 mm in total and four probe 1 mm downward. The opening target stays at 0.094619. On the next observation the controller checks whether the connector shoulder advanced relative to the rim with less fingertip shear. Stable entry ends the sideways search. Increasing deformation without advance calls for reassessment. The appendix gives no seed or final outcome linking this request to Figure 3b. [Appendix C.4](https://arxiv.org/pdf/2612.37035v1#page=19) · [Appendix B.2](https://arxiv.org/pdf/2612.37035v1#page=15)

The controller checks execution and a fresh observation after every recovery chunk. Three consecutive checks without confirmed progress end that skill. Tactile interruptions are disabled during recovery and the next two FINE chunks. The model may also request a skill voluntarily twice per episode, with two ordinary chunks required after leaving recovery before another voluntary selection. Mandatory selections leave that allowance intact. The environment ends the episode. [Algorithm 2](https://arxiv.org/pdf/2612.37035v1#page=13) · [Appendix B.3](https://arxiv.org/pdf/2612.37035v1#page=15) · [P1–P3](https://arxiv.org/pdf/2612.37035v1#page=17)

## Evidence

### What does the stop itself buy?

The HDMI example changes the controller as well as the response to contact. Table 5 asks a narrower question. At the first tactile alert, the authors replay the same simulated physical state twice. Both branches can request the same skills proactively. One finishes the current chunk and the other brakes immediately and reassesses. The two motion measurements cover the next 200 ms. Calls and tokens cover the rest of the episode. [§4.4, Table 5](https://arxiv.org/pdf/2612.37035v1#page=8)

| Response | Peak shift in grip | Peak rotation in grip | Task success | Later VLM calls | Later tokens |
| --- | --- | --- | --- | --- | --- |
| Continue | 3.37 mm | 4.38° | 68.00% | 7.19 | 371.02K |
| Interrupt | 1.67 mm | 1.81° | 74.86% | 9.23 | 490.96K |

Immediate reassessment costs 2.04 more calls on average. What it preserves is the relationship between the object and the fingers. In one OpenViTac insertion replay, a 0.41° tilt grew to 19.51° within 200 ms when the chunk continued. The next grasp attempt failed. Braking held rotation to 0.57°, leaving the part stable enough for the realignment skill to finish insertion. The **6.86 percentage point** gain applies to states that reached an alert. Table 5 gives no count of replay pairs or estimate of missed alerts. [§4.4](https://arxiv.org/pdf/2612.37035v1#page=8)

### Why the complete system can still use fewer calls

The authors ran the three agents in Isaac Sim 5.1 with the same Astra protocol, specified as Astra 6.2 with high thinking effort. Each task had a budget of 20 rollouts and its benchmark’s native success criterion. TouchICL used the initial 12 skills throughout. [§4.1](https://arxiv.org/pdf/2612.37035v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.37035v1#page=6) · [Appendix B.1](https://arxiv.org/pdf/2612.37035v1#page=14)

| Simulation success | GPT-GEAR | TacTalent | TouchICL |
| --- | --- | --- | --- |
| UniVTAC, 8 tasks | 92.50% | 94.38% | 96.25% |
| OpenViTac, 13 tasks | 80.77% | 81.92% | 93.46% |
| TacMind, 28 tasks | 50.18% | 59.46% | 68.04% |
| Equal weight per benchmark | 74.48% | 78.59% | 85.92% |

OpenViTac counts the three shapes of Insert Block v2 separately here. The cube goes from 40% with TacTalent to 90% with TouchICL, while the half-cylinder falls from 90% to 80%. Averaging those shapes first gives the 11-task figure of 94.09% for TouchICL in Figure 1. Only the 13-task figure enters the overall mean. [Table 1c–d](https://arxiv.org/pdf/2612.37035v1#page=6)

On matched TacMind episodes, TacTalent averaged 36.82 calls, 737.42 seconds and 1,588.21K tokens. TouchICL averaged 13.68 calls, 316.75 seconds and 624.84K tokens. A separate ablation helps explain the savings. On 120 matched scenarios across 12 tasks, enabling ARG with the same 27.66K demonstration tokens cut calls from 20.69 to 14.55 and raised success from 75.00% to 83.33%. The agent can spend extra calls recovering from a jam and still avoid many more calls during approach. [Table 2](https://arxiv.org/pdf/2612.37035v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.37035v1#page=8)

Holding the TacTalent controller fixed isolates clip selection. At roughly 27.5K demonstration tokens, adding touch to CCC raised coverage of 41 annotated events in 11 demonstrations from 39.02% to 53.66%. In empty-can selection, closing the fingers and lifting the can off the table are distinct events. Full CCC retained both for each can. The change in task success was much smaller, from 66.67% to 68.33% on 120 scenarios. Event coverage and final success have different denominators. [Table 4](https://arxiv.org/pdf/2612.37035v1#page=8)

### Four tasks on a physical arm

The authors tested a single RealMan RM75 arm with Daimon fingertip sensors. A human rated five trials per method on each task. The eight extra successes came from gear assembly (0/5 to 4/5) and board erasing (1/5 to 5/5). Plate wiping improved from 3/5 to 4/5, offsetting the drop in key unlocking from 5/5 to 4/5. Totals were 9/20 for TacTalent and 17/20 for TouchICL. [§4.1](https://arxiv.org/pdf/2612.37035v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.37035v1#page=9) · [Table 11](https://arxiv.org/pdf/2612.37035v1#page=20)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="en" %}

The gear and eraser needed opposite decisions about the grasp. TouchICL kept hold of the hub, backed off one step and used the peg to guide the teeth into mesh. Collision protection ended all five TacTalent gear trials. With the eraser, a test lift left the object on the table. Checking contact led to a new grasp that kept the wiping face flat. These observations explain two recoveries. They do not isolate the effect of braking on hardware. [Fig. 4](https://arxiv.org/pdf/2612.37035v1#page=9) · [Appendix D](https://arxiv.org/pdf/2612.37035v1#page=20)

### What changed when the library grew?

[SEEK writes executable operations during or after a trial](/paper/p/2611.33915/). TouchICL’s skills are instructions the model reads before planning. A separate experiment allows one offline proposal per task after a round. A frozen editor reviews one trial, favoring failures, and can keep, add, revise or retire a skill. A validator checks the fields and cited steps, merges duplicates and rejects conflicting changes to the same skill. All trials in the next round see the resulting fixed library. [§3.4](https://arxiv.org/pdf/2612.37035v1#page=5) · [Appendix C.3](https://arxiv.org/pdf/2612.37035v1#page=19)

{% assign updates = page.figures[3] %}{% include paper-figure.html figure=updates lang="en" %}

The same 12 tasks supplied 120 scenarios for editing and 120 separate test scenarios. The first update added eight skills and changed three. Test success rose from 74.17% to 84.17%, with 18 failures repaired and six earlier successes lost. After four updates the counts were 17 and 12, leaving 78.33%. The paired bootstrap 95% interval for the gain over the initial library ran from +2.50 to +17.50 percentage points after one round. After four, the interval included zero (−2.50 to +11.67 points). [Fig. 5](https://arxiv.org/pdf/2612.37035v1#page=9) · [Appendix B.4](https://arxiv.org/pdf/2612.37035v1#page=16)

Return to the fixed HDMI slot. In both the first and last edited versions the agent chose plug alignment at step zero on all ten trials. The final version asked for a separate entry probe of at most 1 mm. Inspection, probing and withdrawal repeated. Mean alignment chunks climbed from 8.6 to 26.5, successes fell from 6/10 to 2/10 and all eight failures ran out of steps. On TacMind’s moving HDMI fixture, the same snapshots scored 9/10 and 10/10. The right time to stop testing may depend on the fixture. [§4.4](https://arxiv.org/pdf/2612.37035v1#page=8) · [Trajectory analysis](https://arxiv.org/pdf/2612.37035v1#page=9)

## Further Analysis

The design I would reuse is the split between a local stop and a model that decides what to do with the remaining contact. For the HDMI plug, a stop preserves the grasp, but the robot still needs a criterion for ending its search and feeding the plug forward.

**Limitation (my reading).** [Table 5](https://arxiv.org/pdf/2612.37035v1#page=8) measures the value of responding to an existing alert and leaves open how often a pause at another time would help.

**Proposed check.** Match the number of stops and the contact phase across trials, compare the monitor with randomly timed pauses during eligible FINE motion, and measure both 200 ms drift and final success.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** HDMI 단자가 슬롯 가장자리에 걸렸을 때 실행을 기다리는 명령이 열 개나 남아 있을 수 있다. 다음 vision-language model(VLM) 호출을 기다리는 사이에 단자가 손 안에서 돌아갈 수 있다.
- **기여.** TouchICL은 동결한 VLM이 여러 step을 한꺼번에 계획하되, 손끝 촉각을 읽는 local monitor가 남은 명령을 취소할 수 있게 한다.
- **Novelty.** VLM에는 접촉이 바뀌는 지점 위주로 짧은 시연 구간을 보여준다. Monitor는 시연 원본 전체를 보관해 지금과 비슷한 동작에서 손끝이 어떻게 움직였는지 대조한다.
- **검증.** Simulation에서 첫 경보가 울린 동일한 상태를 재현해 action chunk를 끊으면 success rate가 68.00%에서 74.86%로 올랐다. 실물 네 과제에서 TouchICL 전체는 17/20회, TacTalent는 9/20회 성공했다.
- **한계.** 재현 실험은 경보가 발생한 경우에 한정된다. 실물에서는 controller 전체를 바꿨고 과제별로 각 방법을 5회씩 평가했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 로봇이 실행하지 않은 열 개의 명령

UniVTAC의 HDMI 삽입 과제에서 가상의 Franka Panda는 고정된 슬롯에 단자 방향을 맞춰 꽂아야 한다. 손가락이 접촉 부위를 일부 가린다. 손을 아래로 내리면 단자가 슬롯 안에 들어갈 수도 있고 모서리 한쪽이 턱을 누를 수도 있다. 똑같은 명령을 내리고도 생길 수 있는 두 결과다. 다음 명령을 실행하기 전에 어느 쪽인지 알아야 한다. [부록 C.1](https://arxiv.org/pdf/2612.37035v1#page=17) · [부록 C.4](https://arxiv.org/pdf/2612.37035v1#page=19)

Figure 3b에서 seed 1000002의 실행 기록을 보자. 경보가 울린 시점은 전체 실행의 17번째 step이다. 그때 진행하던 action chunk 안에서는 명령 14개를 실행했고 나머지 10개를 취소했다. Controller는 실제 실행한 구간과 함께 경보와 새 관측을 돌려준다. 다음 계획은 손이 실제 도달한 자세에서 시작한다. 원래 계획한 24개 명령의 마지막 목표 자세를 쓰면 취소한 구간까지 이미 단자가 움직였다고 가정하게 된다. [Fig. 3b](https://arxiv.org/pdf/2612.37035v1#page=7) · [Algorithm 2](https://arxiv.org/pdf/2612.37035v1#page=13)

{% assign hdmi = page.figures[1] %}{% include paper-figure.html figure=hdmi lang="ko" %}

누가 어느 시점에 멈추기로 판단했는지 알려면 시연 한 편이 두 경로로 나뉘는 과정부터 볼 필요가 있다. VLM은 단자를 어떻게 꽂을지 계획할 만큼의 예시가 필요하다. Monitor는 계획을 세우는 두 시점 사이에 일어나는 변화를 감지할 수 있도록 연속된 센서 기록이 필요하다.

### VLM에 어떤 시연을 보여줄까

**Contact-Aware Context Construction(CCC)**은 시연마다 중요한 구간을 짧게 잘라 낸다. 먼저 표시를 덧씌우지 않은 손끝 depth map에서 매 프레임 손가락별로 두 값을 구한다. 첫 프레임과의 절댓값 차이를 255로 나누면 얼마나 눌렸는지 알 수 있다. 이웃한 프레임 사이의 Farnebäck optical flow 크기로는 접촉면의 움직임을 본다. 두 신호 모두 전체 픽셀에서 95번째 백분위수를 취한다. 패드 대부분이 정지해 있어도 일부 영역에서 접촉이 변하는 순간을 반영할 수 있다. [§3.2](https://arxiv.org/pdf/2612.37035v1#page=4) · [부록 A.1](https://arxiv.org/pdf/2612.37035v1#page=12)

여기에 팔과 gripper 상태, 각 카메라 영상을 8 × 8로 줄인 흑백 이미지를 합친다. 거의 변하지 않는 채널을 제외하고 첫 관측에서 얼마나 달라졌는지를 채널별 범위로 나눈다. 각 그룹에 남은 채널 수를 반영해 정규화하고 상태, 촉각, 시각에 각각 1, 1, 0.1의 상대 가중치를 준다. 정규화한 시간은 프레임끼리 얼마나 비슷한지 계산하는 Gaussian kernel(σ = 0.15)에만 넣는다. 사건을 찾을 때 쓰는 특징 변화량에는 시간이 들어가지 않는다. 오래 멈춰 있으면 그만큼 지속 시간은 늘지만 접촉이 계속 바뀐 것으로 집계되지는 않는다. [Eqs. 2–3](https://arxiv.org/pdf/2612.37035v1#page=4)

구간 하나를 더 보여주면 시연을 얼마나 잘 대표할 수 있을까? CCC는 일정 시간 간격으로 뽑은 최대 256개 프레임과 변화량이 큰 최대 256개 프레임을 모은다. 각 표본이 선택된 구간의 양 끝점 중 가장 가까운 프레임과 얼마나 비슷한지 계산한다. 가중치의 절반은 지속 시간에서, 나머지 절반은 누적 변화량에서 온다. 처음에는 시연을 대표하는 정도인 coverage를 가장 크게 늘리는 끝점을 두 개씩 찾는다. 첫 쌍을 고른 뒤에는 새 쌍의 증가량이 0.015 이하면 그 쌍을 추가하지 않고 멈춘다. 선택한 끝점을 시간순으로 정렬한 뒤 둘씩 묶어 기준 구간을 만든다. 두 번째 단계에서는 내부가 겹치지 않는 구간 중 예상 token 하나당 coverage 증가량이 가장 큰 구간부터 담는다. 양 끝의 이미지와 그 사이의 action도 비용에 포함한다. 기준 coverage의 95%를 더 적은 비용으로 확보하지 못하면 첫 구성을 쓴다. [Algorithm 1](https://arxiv.org/pdf/2612.37035v1#page=12)

각 구간에는 시작 관측, 그 사이의 명령 전체, 실제 실행 내역, 종료 관측을 싣는다. 중간에 빠진 구간은 따로 표시한다. GPT-6 Astra는 이 예시와 함께 현재 과제, RGB 영상, 카메라 보정값, 로봇 상태, 실행 이력, 사용 중인 skill 정보를 받는다. 손끝 depth map 위의 화살표는 시작 시점부터 누적된 marker 움직임을 보여준다. Local monitor에는 프롬프트에서 빠진 시점까지 포함한 원본 depth map과 marker 좌표를 준다. 이처럼 프롬프트 안의 예시를 보고 다음 명령을 조정하는 방식을 **in-context learning**이라고 한다. 두 경로 모두 모델 가중치를 고정하며 과제별로 최적화하는 loss는 없다. [§3.1](https://arxiv.org/pdf/2612.37035v1#page=3) · [부록 C.2](https://arxiv.org/pdf/2612.37035v1#page=18)

### 실행 도중에 남은 명령을 끊는 조건

**Adaptive Reasoning Granularity(ARG)**에서 Astra는 동작 모드를 고른 뒤 한 행에 숫자 7개씩, 1~30행의 action을 보낸다. UniVTAC에서는 처음 세 값이 world frame에서 손을 이동할 거리(m), 다음 세 값이 같은 좌표계의 회전 벡터(rad)다. 마지막 값은 gripper를 얼마나 벌릴지 0에서 1 사이 절댓값으로 지정한다. 여기서 모델이 받는 gripper 상태는 직전에 내린 명령이다. 닫으라는 명령만으로 단자를 잘 쥐었다고 판단할 수 없다. 손의 목표 자세는 관측한 자세에서 시작해 매 step 요청한 증분을 누적한다. [Table 10](https://arxiv.org/pdf/2612.37035v1#page=18) · [부록 C.1, P2–P3](https://arxiv.org/pdf/2612.37035v1#page=17)

COARSE는 장애물이 없는 곳에서 한 번에 크게 움직인다. FINE은 슬롯 근처에서 조금씩 고치고 더 일찍 관측을 요청할 수 있게 한다. UniVTAC에서는 두 모드 모두 60 Hz로 명령을 실행하고 step당 이동과 회전의 상한도 0.03 m와 0.15 rad로 같다. 역기구학을 푼 뒤 관절각이 0.15 rad보다 크게 바뀌면 해당 명령부터 폐기하는 별도 검사도 있다. 촉각에 의한 중단은 다음과 같이 판단한다. [Table 7](https://arxiv.org/pdf/2612.37035v1#page=13) · [P3, P6](https://arxiv.org/pdf/2612.37035v1#page=17)

1. **두 종류의 움직임을 잰다.** FINE으로 물체를 잡고 있다고 판단하는 동안 기록이 쌓이는 대로 최근 3, 12, 30 step을 각각 살핀다. 동결한 DINOv3의 특징으로 변형된 영역을 찾는다. 첫 채널은 이 영역 안의 모서리점을 Lucas–Kanade flow로 추적하고 순방향으로 갔다가 돌아온 오차가 1픽셀 이상인 점을 뺀다. 두 번째 채널은 변형 전 위치를 기준으로 gel marker를 대응시킨다. 채널마다 유효한 대응점이 5개 이상이면 변위의 좌표별 중앙값을 구한다.
2. **시연에서 비슷하게 움직인 구간을 찾는다.** 구간 시작 시 손 좌표계에서 본 상대 이동과 회전, 마지막 gripper opening과 그 변화량을 대조한다. 시연 쪽 구간 길이는 1, 3, 6, 12, 20, 30 step으로 다양해 동작 속도가 달라도 대응시킬 수 있다. 이동 거리 p를 mm, 회전량 r을 도 단위로 놓고 네 항목의 차이를 각각 1 + 0.35p, 2 + 0.35r, 0.12, 0.04로 나눈다. 이렇게 정규화한 Euclidean 거리가 1 이내인 후보 중 가까운 순으로 최대 20개를 추리고 head camera 영상이 있으면 구간 시작 이미지까지 대조해 순서를 다시 정한다. 채널별로 최대 5개를 남기며 손가락과 채널의 각 조합에 유효한 참조가 3개 이상 있어야 한다.
3. **제동 여부를 정한다.** 각 조합에서 현재 변위와 참조 중앙값 사이의 거리를 구한다. 참조가 중앙값에서 가장 멀리 벗어난 거리에 허용 여유를 더하고 4를 곱한 값으로 나눈다. 여유는 depth flow가 0.75픽셀, marker 움직임이 1.5픽셀이다. 가장 큰 비율이 그 구간의 점수가 된다. 같은 길이의 구간에서 두 step 연속 1을 초과하고 실행할 명령이 남았을 때 멈춘다. 유효한 값이 없거나 점수가 1 이하면 그 길이의 연속 횟수가 초기화된다. 논문은 17번째 step에서 멈춘 사실을 보여주지만 어느 손가락과 채널, 구간 길이가 경보를 냈는지는 밝히지 않는다. [Eq. 5](https://arxiv.org/pdf/2612.37035v1#page=5) · [부록 A.3](https://arxiv.org/pdf/2612.37035v1#page=13)

여기서 local monitor가 내리는 결정은 남은 명령을 폐기할지 여부다. [TacFRS는 학습한 decoder로 초당 30회씩 다음 명령을 고치고](/paper/p/2612.30045/), [ToaSt는 실행 중인 프로그램이 미끄러짐 같은 상태의 추정값을 조회하게 한다](/paper/p/2612.10533/). 빠르게 실행되는 부분에 부여한 역할이 서로 다르다. TouchICL에서는 멈춘 뒤 어떻게 다시 움직일지 Astra가 정한다.

### 경보를 받은 모델은 무엇을 하나

초기 skill library에는 사람이 설계한 12개 절차의 이름과 선택 조건이 들어 있다. 경보 뒤에도 episode가 진행 중이면 반드시 하나를 고른다. 도구가 해당 절차와 종료 기준을 돌려주면 VLM은 RECOVER 모드로 새 동작을 보낸다. Figure 3b에서 고른 skill은 **Verify contact**다. 모델은 단자 끝에 걸린 하중을 풀고 카메라에서 조금 멀어지는 방향으로 옮기겠다고 한다. 이 시도에서 TouchICL은 VLM을 총 6번 호출해 단자를 꽂았고 TacTalent는 60번 호출하고도 실패했다. HDMI 과제 전체에서 두 방법의 success rate는 각 20회 예산에서 똑같이 90%였다. [Table 8](https://arxiv.org/pdf/2612.37035v1#page=14) · [Fig. 3b](https://arxiv.org/pdf/2612.37035v1#page=7) · [Table 1a](https://arxiv.org/pdf/2612.37035v1#page=6)

부록 C.4에서 HDMI에 사용한 skill은 **bounded alignment search**다. 요청한 8개 step을 보면 어떻게 진입 여부를 확인하는지 알 수 있다. 양쪽 패드의 하중이 줄어든 뒤 4 step에 걸쳐 옆으로 총 1.4 mm 움직이고 다음 4 step 동안 아래로 1 mm 내려본다. Gripper opening 목표는 0.094619로 유지한다. 다음 관측에서 슬롯 가장자리를 기준으로 단자의 어깨 부분이 더 들어갔는지, 손끝의 전단 변위는 줄었는지 확인한다. 안정적으로 진입했으면 옆으로 탐색하는 동작을 끝낸다. 진입하지 못한 채 변형만 커지면 멈추고 다시 판단한다. 부록에는 이 요청을 Figure 3b와 같은 시도로 연결할 seed나 최종 결과가 없다. [부록 C.4](https://arxiv.org/pdf/2612.37035v1#page=19) · [부록 B.2](https://arxiv.org/pdf/2612.37035v1#page=15)

Controller는 매번 복구용 chunk가 끝나면 실행 내역과 새 관측을 확인한다. 세 번 연속 진전을 확인하지 못하면 해당 skill을 끝낸다. 복구 중이거나 이후 두 개의 FINE chunk를 실행하는 동안은 촉각으로 다시 끊지 않는다. 경보가 없어도 episode마다 두 번까지 자발적으로 skill을 요청할 수 있다. 복구를 마친 뒤 다음 자발적 요청까지 일반 동작을 두 chunk 실행해야 한다. 경보에 따른 의무 선택은 자발적 요청 횟수를 소모하지 않는다. Episode 종료는 환경이 결정한다. [Algorithm 2](https://arxiv.org/pdf/2612.37035v1#page=13) · [부록 B.3](https://arxiv.org/pdf/2612.37035v1#page=15) · [P1–P3](https://arxiv.org/pdf/2612.37035v1#page=17)

## 검증 결과

### 바로 멈추는 효과를 어떻게 구분했나

HDMI 사례에서는 접촉에 대응하는 방식과 controller가 함께 바뀌었다. Table 5의 질문은 더 좁다. 저자들은 첫 촉각 경보가 울린 순간의 물리 상태를 simulation에서 똑같이 재현해 두 갈래로 실행했다. 두 조건 모두 같은 skill을 자발적으로 요청할 수 있었다. 한쪽은 현재 chunk를 끝까지 실행하고 다른 쪽은 즉시 제동해 접촉을 다시 확인했다. 이동과 회전은 경보 후 200 ms 동안, 호출과 token은 경보 이후 episode가 끝날 때까지 집계했다. [§4.4, Table 5](https://arxiv.org/pdf/2612.37035v1#page=8)

| 대응 | 손 안에서 최대 이동 | 손 안에서 최대 회전 | 과제 success rate | 이후 VLM 호출 | 이후 token 수 |
| --- | --- | --- | --- | --- | --- |
| 계속 실행 | 3.37 mm | 4.38° | 68.00% | 7.19 | 371.02K |
| 즉시 중단 | 1.67 mm | 1.81° | 74.86% | 9.23 | 490.96K |

즉시 재평가하면 평균 2.04회 더 호출하는 대신 물체와 손가락의 상대 자세를 유지하기 쉬워진다. OpenViTac의 한 삽입 사례에서는 0.41°였던 기울기가 계속 실행하자 200 ms 안에 19.51°까지 커졌고 뒤이은 재파지도 실패했다. 제동한 쪽은 회전이 0.57°에 그쳐 다시 정렬하는 skill로 삽입을 마칠 수 있었다. **6.86%p**의 차이는 경보가 발생한 상태에서 얻은 결과다. Table 5에는 비교한 실행 쌍의 수와 놓친 경보의 비율이 없다. [§4.4](https://arxiv.org/pdf/2612.37035v1#page=8)

### 복구할 때 더 많이 호출해도 전체 호출은 줄어드는 이유

저자들은 Isaac Sim 5.1에서 세 agent에 동일한 Astra 조건을 적용했다. 실험 설정에는 Astra 6.2와 high thinking effort로 기재했다. 과제당 20회 rollout 예산을 주고 각 benchmark의 원래 성공 기준으로 평가했다. TouchICL은 내내 초기 skill 12개를 그대로 썼다. [§4.1](https://arxiv.org/pdf/2612.37035v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.37035v1#page=6) · [부록 B.1](https://arxiv.org/pdf/2612.37035v1#page=14)

| Simulation success rate | GPT-GEAR | TacTalent | TouchICL |
| --- | --- | --- | --- |
| UniVTAC 8과제 | 92.50% | 94.38% | 96.25% |
| OpenViTac 13과제 | 80.77% | 81.92% | 93.46% |
| TacMind 28과제 | 50.18% | 59.46% | 68.04% |
| Benchmark별 동일 가중 평균 | 74.48% | 78.59% | 85.92% |

위 표의 OpenViTac에서는 Insert Block v2의 세 모양을 별개로 센다. 정육면체에서는 TacTalent의 40%에서 TouchICL의 90%로 오르지만 반원기둥에서는 90%에서 80%로 떨어진다. 세 모양을 먼저 평균해 한 과제로 세면 Figure 1에 나온 TouchICL의 11과제 평균 94.09%가 된다. 전체 평균에 쓰이는 값은 13과제 기준 93.46%다. [Table 1c–d](https://arxiv.org/pdf/2612.37035v1#page=6)

같은 시나리오로 맞춘 TacMind에서 TacTalent는 episode당 평균 36.82회 호출에 737.42초와 1,588.21K token을 썼다. TouchICL은 13.68회, 316.75초, 624.84K token이었다. 무엇이 호출을 줄였는지 별도 ablation으로 살펴볼 수 있다. 12과제 120개 시나리오에서 시연을 27.66K token으로 고정하고 ARG를 켜면 호출이 20.69회에서 14.55회로 줄고 success rate는 75.00%에서 83.33%로 올랐다. 단자가 걸렸을 때 더 많이 호출하더라도 접근하는 동안 더 많은 호출을 아낄 수 있다. [Table 2](https://arxiv.org/pdf/2612.37035v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.37035v1#page=8)

시연 선택만 비교할 때는 TacTalent controller를 고정했다. 시연에 약 27.5K token을 쓰는 조건에서 CCC에 촉각을 추가하자 시연 11개에 표시해 둔 사건 41개 중 선택한 구간이 포함하는 비율이 39.02%에서 53.66%로 올랐다. 빈 캔 고르기에서는 손가락을 닫는 순간과 캔이 탁자에서 떨어지는 순간이 별개다. 촉각을 쓴 CCC는 캔마다 두 사건을 모두 남겼다. 이에 비해 120개 시나리오에서 과제 success rate의 변화는 66.67%에서 68.33%로 작았다. 사건을 얼마나 남겼는지와 과제를 끝냈는지는 분모도 다르다. [Table 4](https://arxiv.org/pdf/2612.37035v1#page=8)

### 실제 로봇 팔로 평가한 네 과제

저자들은 손끝에 Daimon 촉각 센서를 장착한 RealMan RM75 단팔 로봇을 썼다. 각 과제에서 방법별로 5회씩 사람이 결과를 판정했다. TacTalent에 비해 추가로 성공한 8회는 기어 조립(0/5 → 4/5)과 보드 지우기(1/5 → 5/5)에서 나왔다. 접시 닦기에서 3/5 → 4/5로 한 번 더 성공했고 열쇠로 잠금 풀기에서는 5/5 → 4/5로 한 번 덜 성공했다. 합계는 TacTalent 9/20, TouchICL 17/20이다. [§4.1](https://arxiv.org/pdf/2612.37035v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.37035v1#page=9) · [Table 11](https://arxiv.org/pdf/2612.37035v1#page=20)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="ko" %}

기어와 지우개는 파지를 유지할지에 대한 판단이 서로 달랐다. TouchICL은 기어의 허브를 쥔 채 한 step 물러나고, 축을 가이드로 삼아 이웃 기어와 톱니를 맞췄다. TacTalent의 기어 시도 5회는 모두 충돌 보호 기능으로 멈췄다. 지우개는 시험 삼아 들어 올렸을 때 탁자에 그대로 남았다. 접촉을 확인하고 다시 잡아 넓은 면을 평평하게 붙인 채 지웠다. 이 두 장면은 어떻게 복구했는지 보여준다. 실물에서 제동만의 효과를 분리하려면 별도 비교가 필요하다. [Fig. 4](https://arxiv.org/pdf/2612.37035v1#page=9) · [부록 D](https://arxiv.org/pdf/2612.37035v1#page=20)

### Skill이 늘어날수록 결과도 좋아질까

[SEEK는 실행 도중과 종료 뒤에 재사용할 코드를 작성한다](/paper/p/2611.33915/). TouchICL의 skill은 모델이 동작을 계획하기 전에 읽는 지침이다. 별도 실험에서는 한 라운드가 끝나면 과제당 하나씩 오프라인 편집안을 낼 수 있게 했다. 동결한 편집 모델은 실패를 우선해 고른 시도 한 건을 읽고 유지, 추가, 수정, 폐기 중 하나를 택한다. 검사기는 형식과 근거로 든 step을 확인하고 중복은 합치며 같은 항목에서 충돌한 수정안은 버린다. 다음 라운드의 모든 시도는 그렇게 만든 library를 고정해 사용한다. [§3.4](https://arxiv.org/pdf/2612.37035v1#page=5) · [부록 C.3](https://arxiv.org/pdf/2612.37035v1#page=19)

{% assign updates = page.figures[3] %}{% include paper-figure.html figure=updates lang="ko" %}

동일한 12과제에서 편집에 사용한 시나리오 120개와 평가용 120개를 분리했다. 첫 편집에서는 skill 8개를 추가하고 3개를 고쳤다. 초기 실패 18건을 해결하고 기존 성공 6건을 잃어 test success rate가 74.17%에서 84.17%로 올랐다. 네 번째 편집을 마치고 초기 상태와 비교하면 17건을 해결하고 12건을 잃어 78.33%가 됐다. 초기 대비 개선 폭의 paired bootstrap 95% 신뢰구간은 첫 편집 후 +2.50~+17.50%p였고 네 번째 편집 후에는 −2.50~+11.67%p로 0을 포함했다. [Fig. 5](https://arxiv.org/pdf/2612.37035v1#page=9) · [부록 B.4](https://arxiv.org/pdf/2612.37035v1#page=16)

다시 고정된 HDMI 슬롯으로 돌아가 보자. 첫 편집본과 마지막 편집본 모두 10회 내내 step 0에서 단자 정렬 skill을 골랐다. 마지막 버전에서는 진입 여부를 따로 확인하려고 최대 1 mm만 밀어 보게 했다. 확인하고 밀어 보고 빼는 과정이 반복됐다. 시도당 정렬용 chunk가 평균 8.6개에서 26.5개로 늘고 성공은 6/10에서 2/10으로 줄었다. 실패 8건 모두 step 예산을 소진했다. 한편 슬롯이 움직이는 TacMind의 HDMI에서는 같은 두 버전이 각각 9/10, 10/10을 기록했다. 어느 시점에 확인을 끝내야 할지는 장치의 조건에 따라 달라질 수 있다. [§4.4](https://arxiv.org/pdf/2612.37035v1#page=8) · [실행 기록 분석](https://arxiv.org/pdf/2612.37035v1#page=9)

## 추가 분석

필자라면 즉시 멈출지는 local monitor에 맡기고, 현재 남아 있는 접촉을 어떻게 활용할지는 모델이 판단하도록 역할을 나누겠다. HDMI 단자를 놓치기 전에 멈췄더라도 탐색을 끝내고 밀어 넣을 기준이 있어야 한다.

**한계(필자의 판단).** [Table 5](https://arxiv.org/pdf/2612.37035v1#page=8)는 이미 발생한 경보에 반응하는 효과를 측정했으므로 다른 시점에 잠시 멈춰도 얼마나 도움이 될지는 알기 어렵다.

**확인 제안.** 중단 횟수와 접촉 단계를 맞추고, monitor가 정한 시점에 멈춘 경우와 중단 가능한 FINE 구간에서 무작위로 멈춘 경우의 200 ms 내 상대 변위와 최종 success rate를 함께 비교하면 된다.
