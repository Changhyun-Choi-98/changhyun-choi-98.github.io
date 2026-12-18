---
layout: paper-brief
nav_exclude: true
section: paper
title: "XR-Harness: Unified Embodiment Primitives for Physical Foundation Models"
description: "Why did XR-Harness reject a correct plan edit? Follow a robot moving an apple and see how one fresh view raised verification F1 from 46.2% to 71.0%."
paper_id: "arxiv:2612.26417"
permalink: /paper/p/2612.26417/
comment_id: paper-2612.26417
date: "2026-12-17"
last_modified_at: 2026-12-18
published_on: "2026-12-16"
language: en
comments: true
authors: ["Heiro Lin", "Vincent Chen", "Haolin Zhuang", "Alan Song", "Niko Huang", "Ebbo Xue", "Tim Ma", "Leon Pan", "Adam Lee", "Banghong Liang", "Cris Wu", "Hea", "Ruiyang Xu", "Harrison Huang", "Lumen Zhang", "Lily Li", "Howard Chen", "Sloan Han", "Kevin Cheung", "Aden Zhou", "Alex Li", "Regis Cheng", "Ryan Yu", "Pushi Zhang", "Wynton Wang", "Enzo Yu", "Porter Pan", "Ingrid Yu", "Howard Lu", "Lian Ruan", "Cloud Yan", "Lane Jin", "Shalfun Li", "Roy Gan", "Hao Wang"]
affiliations: ["X Square Robot Team"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26417v1
aliases: ["XR-Harness", "Robot Agent Protocol", "RAP", "Embodied Coordination Protocol", "ECP"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26417v1
  - label: Project
    url: https://x2robot.com/pages/xr-harness
  - label: Code (Developer Preview)
    url: https://github.com/X-Square-Robot/xr-harness
summary: "XR-Harness lets a robot keep moving while a model revises its plan, then checks which step is active and who has control before applying the edit. On 20 recorded dual-arm runs, adding one fresh camera view to scene summaries raised completion F1 from 46.2% to 71.0%."
summary_ko: "XR-Harness는 로봇이 움직이는 동안 모델이 계획을 고치도록 하고, 수정안을 적용할 때 현재 단계와 제어권을 다시 확인한다. 양팔 로봇의 실행 기록 20건에서 장면 요약에 새 카메라 영상 한 장을 더하자 완료 판정 F1이 46.2%에서 71.0%로 올랐다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, contribution.system, contribution.tool, artifact.toolkit, system.rua, system.hierarchical-policy, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, agent.episodic-memory, goal.control-responsiveness, goal.compute-efficiency]
featured_tags: [system.rua, agent.replanning, execution.asynchronous-inference, agent.self-verification, bench.robodojo]
conditions:
  - label: "RAP compatibility checks for VLA action frames, camera views and gripper scaling"
    source: "§§2.1–2.4, Tables 1–2, Figs. 2–3 and Eq. (3)"
    tags: [methodrole.proposed-method, family.vla, role.executor, action.cartesian-pose, action.gripper-command, frame.world-frame, frame.end-effector-frame, reference.tcp]
  - label: "Physical dual-arm rollout · DeepSeek-V4.1-Flash-1017 uncovers a drawing, replaces a step and verifies apple placement"
    source: "§§3.1–3.4, Table 3, Fig. 8 and Eq. (4)"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, role.verifier, role.controller, evalenv.real-robot, armcount.bimanual, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, object.occlusion, object.partial-observability, modality.language, cameraview.multi-view, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.qualitative-demo, protocol.closed-loop-rollout, alignment.asynchronous-streams, dataunit.trajectory]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.verifier-input]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.reference-measurement]
  - label: "RoboDojo Agent Track · XR-Harness with GPT-6-Astra and DeepSeek-V4.1-Flash-1017 or 1214 · 252 public-layout episodes per model"
    source: "Fig. 3, §4.1 and Table 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.planner, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, scenario.tabletop, scenario.long-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboDojo official agent with GPT-6-Astra and uni-robot-agent with GPT-6-Astra or DeepSeek-V4.1-Flash-1017"
    source: "§4.1, Table 4 and §6"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robodojo, armcount.bimanual, scenario.tabletop, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
  - label: "Outcome hallucination audit · 2,291 decision windows from 500 RoboDojo trajectories"
    source: "§4.1 and Table 5"
    tags: [evalenv.offline-replay, bench.robodojo, protocol.offline-evaluation, dataunit.trajectory, datasource.simulation-data, audittarget.model-audit, probe.error-analysis, auditoutcome.failure-mode]
  - label: "Desktop leader-follower robot · cold start with the RAP endpoint · 10 trials with DeepSeek Harness"
    source: "§4.2 and Table 6"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.real-robot, scenario.tabletop, statistics.standard-deviation, metric.latency, metric.success-rate]
  - label: "Same desktop robot and prompt · host address only · 10 cold-start trials"
    source: "§4.2 and Table 6"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, scenario.tabletop, statistics.standard-deviation, metric.latency, metric.success-rate, probe.matched-baseline]
  - label: "Completion judgments on 20 recorded physical runs · DeepSeek Monitor summaries and one fresh frame"
    source: "§4.3, Table 7 and Fig. 9b"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.verifier, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, armcount.bimanual, dataunit.trajectory, statistics.paired-trials]
    sensors:
      - [modality.rgb, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "Same completion audit · summary alone, start and end keyframes, or one image every five seconds"
    source: "§4.3 and Table 7"
    tags: [methodrole.ablation, role.verifier, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, armcount.bimanual, probe.controlled-ablation, statistics.paired-trials]
    sensors:
      - [modality.rgb, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "Same completion audit · proprioception only"
    source: "§4.3 and Table 7"
    tags: [methodrole.baseline, role.verifier, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, armcount.bimanual]
    sensors:
      - [modality.proprioception, origin.measured, use.verifier-input, stage.offline-assessment]
  - label: "Trigger Router with concurrent Brain review · 8 Routine and 8 Tricky scenes for each of two models"
    source: "§4.4, Algorithm 1 and Table 8"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.router, scenario.tabletop, object.occlusion, execution.asynchronous-inference, dataunit.scene, metric.latency, metric.recovery-rate]
  - label: "Same tabletop routing test · slow deliberation alone and fast dispatch alone"
    source: "§4.4 and Table 8"
    tags: [methodrole.baseline, role.router, scenario.tabletop, dataunit.scene, probe.controlled-ablation, metric.latency]
  - label: "X2Real dual-arm simulation · live VLA execution and 30 context checks"
    source: "Fig. 3 and §§4.3–4.4"
    tags: [methodrole.proposed-method, family.vla, role.executor, evalenv.simulation, armcount.bimanual, protocol.closed-loop-rollout, execution.asynchronous-inference]
  - label: "Desktop robot logs · 53 live edits in 110 Brain sessions"
    source: "§4.4, Table 9 and Fig. 9c"
    tags: [evalenv.real-robot, protocol.offline-evaluation, datasource.real-world-data, dataunit.episode, execution.asynchronous-inference, execution.closed-loop]
  - label: "Desktop leader-follower system · 33 human takeovers over 24 runs"
    source: "§§3.3, 4.4, Fig. 7b and Table 9"
    tags: [evalenv.real-robot, family.vla, armcount.bimanual, collectionmethod.teleoperation, datasource.real-world-data, execution.action-chunking, execution.closed-loop, metric.latency]
  - label: "XR-Harness developer preview and RAP implementation"
    source: "Authors’ repository linked on PDF p. 1"
    tags: [release.open-code, access.public-download]
figures:
  - image: /paper/p/2612.26417/images/xr-multiple-rates.webp
    alt:
      en: "The planner, controller and observers run at different rates. A late retry misses its step, and a handoff changes who may issue motion."
      ko: "서로 다른 주기로 작동하는 planner, controller와 관찰 모듈. 이미 끝난 단계의 재시도 요청과 제어권이 넘어간 뒤 도착한 명령을 차단한다."
    caption:
      en: "Follow the dashed arrows in panel b. The first request arrives after the step changes. The second belongs to an earlier period of AI control, even after the human hands control back."
      ko: "아래쪽 점선을 따라가자. 왼쪽 요청은 다음 단계로 넘어간 뒤에 도착한다. 오른쪽 명령은 사람이 제어권을 돌려준 뒤에도 이전 AI 제어 구간에 속한다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.26417v1#page=7
  - image: /paper/p/2612.26417/images/rap-interface.webp
    alt:
      en: "A predicted end-effector pose becomes a tool target. RAP checks the hardware binding before sending the command."
      ko: "End-effector pose를 tool 목표로 변환하고 RAP가 장비 연결 정보를 확인한 뒤 명령을 보내는 과정."
    caption:
      en: "Trace the tool offset on the left. A change in calibration on the right can invalidate the binding even if the operation keeps its name."
      ko: "왼쪽에서 tool offset이 목표점을 어떻게 바꾸는지 보자. 오른쪽처럼 보정값이 바뀌면 같은 이름의 동작도 이전 연결 정보로는 실행할 수 없다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.26417v1#page=4
  - image: /paper/p/2612.26417/images/apple-revision.webp
    alt:
      en: "The right arm uncovers a drawing, a plan edit fails its context check, and the left arm moves the apple after a second edit."
      ko: "오른팔이 그림을 드러내고 첫 수정안은 거부된다. 두 번째 수정안이 적용되자 왼팔이 사과를 바구니로 옮긴다."
    caption:
      en: "Line up the red marker at 58.8 s with the arm traces below it. Motion continues. The green marker at 62.3 s changes the active instruction. The last overhead image and the later front-camera check are distinct observations."
      ko: "58.8초의 빨간 표시 아래에서 양팔의 움직임이 이어진다. 62.3초의 초록 표시에서 지시가 바뀐다. 위에서 찍은 마지막 영상과 이후 정면 카메라로 다시 확인한 영상은 서로 다른 관측이다."
    locator: "Fig. 8 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.26417v1#page=12
  - image: /paper/p/2612.26417/images/xr-evaluation.webp
    alt:
      en: "Four panels show discovery cost, completion F1 against planner tokens, dispatch accuracy and timing, and takeover latency."
      ko: "장비 기능을 찾는 비용, planner token 수에 따른 완료 판정 F1, 지시 선택의 정확도와 시간, 제어권 인계 지연을 비교한 네 패널."
    caption:
      en: "Panel b counts only Brain tokens on its horizontal axis. Table 7 adds the Monitor cost. In panel c the bars measure accuracy on Tricky scenes, while the seconds printed on them refer to Routine scenes."
      ko: "b의 가로축은 Brain이 쓴 token만 센다. Monitor까지 더한 비용은 Table 7에 있다. c의 막대 높이는 Tricky 장면의 정확도이고 막대에 적힌 시간은 Routine 장면에서 측정했다."
    locator: "Fig. 9 · PDF p. 17"
    source: https://arxiv.org/pdf/2612.26417v1#page=17
---

## At a Glance

- **Problem.** A planner can read a scene correctly and still send the wrong command. By the time its answer arrives, the robot may have finished the step the planner wants to change.
- **Contribution.** XR-Harness gives a planner and a continuous controller a shared way to discover robot capabilities, read measurements and issue commands while the task unfolds.
- **Novelty.** Each plan edit carries a record of the execution state it was written for. The runtime checks that record and the right to control the robot at the instant it applies the edit.
- **Evidence.** A physical robot switched from clearing a table to putting an apple in a basket. In a separate audit of 20 physical runs, one fresh image alongside scene summaries raised completion F1 from 46.2% to 71.0%.
- **Limitation.** Two keyframes scored higher on the same final judgment and used fewer total tokens. The value of retaining the intervening history depends on what the agent needs to decide.

{% assign rates = page.figures[0] %}{% include paper-figure.html figure=rates lang="en" %}

## System Design

A robot has to find a message on the table and do what it says. A piece of toast and a cup cover the paper. The user has named neither the object to move nor its destination. A fast first decision can expose the clue, but the robot needs a way to abandon the rest of that initial plan once it understands the drawing. The authors recorded such a run on a real two-arm system with DeepSeek-V4.1-Flash-1017 as the planner. [Fig. 1](https://arxiv.org/pdf/2612.26417v1#page=2) · [Fig. 8](https://arxiv.org/pdf/2612.26417v1#page=12)

### What the robot can do and what it actually did

The **Robot Agent Protocol (RAP)** gives the agent three operations. `Describe` lists devices, the operations each one supports, their units and coordinate frames, and which are available now. An arm can still appear in the list while another operation owns it. `Read` returns measurements with their source times, clocks and frames. A caller can limit both the age of a reading and the time between the earliest and latest samples. Reading a wrist pose and an image in one request does not make them simultaneous. [§§2.1–2.3, Table 1 and Eq. 2](https://arxiv.org/pdf/2612.26417v1#page=5)

`Write` sends a command. The caller can specify both the operation it expects and a digest identifying its current hardware binding. If a tool change invalidates that binding, RAP rejects the command before motion so the agent can ask for an updated description. A command that passes can report delivery to a controller or measured arrival at a pose, depending on its completion rule. Either result leaves open whether the gripper took the toast with it. [Fig. 2](https://arxiv.org/pdf/2612.26417v1#page=4) · [§2.3](https://arxiv.org/pdf/2612.26417v1#page=5)

A vision-language model can call tools generated from those descriptions. A vision-language-action policy (VLA) needs a match for its expected views, arm count, action dimensions, units and gripper convention. For example, to send a body-relative end-effector pose to a controller expecting a world-frame tool target, the adapter composes the body pose in the world, the predicted pose in the body and the tool offset. All references must come from the same arm and the same reset episode. If a required reset pose is missing, substituting the current pose would change the target. The runtime refuses that conversion. [Table 2 and Eq. 3](https://arxiv.org/pdf/2612.26417v1#page=6)

{% assign rap = page.figures[1] %}{% include paper-figure.html figure=rap lang="en" %}

### Who can advance a step while the planner thinks?

The **Trigger Router** sees the instruction and a fresh observation. It can start a routine directly while the **Brain** reviews the scene and the plan. In the recorded run, the initial queue calls for clearing the toast, cup and blocks. The first step is already under way before the first Brain turn. The **Cerebellum** runs the active instruction using a compatible VLA or native controller and live observations. Figure 4 illustrates the difference in cadence with 0.1–1 Hz for planning and 10–50 Hz for control. [Fig. 4](https://arxiv.org/pdf/2612.26417v1#page=7) · [Algorithm 1](https://arxiv.org/pdf/2612.26417v1#page=16)

A **Watcher** checks observable criteria for the active step using images, robot state and recent history. Code, a model or a human can supply the judgment. An ongoing step continues. Completion advances the queue locally. A recoverable mistake with budget left triggers a stop and a bounded correction on the current step. An unrecoverable error gets a terminal verdict. Each verdict belongs to a particular step and correction attempt, so an old verdict cannot advance a later step. [Table 3 and §3.2](https://arxiv.org/pdf/2612.26417v1#page=9)

The **Monitor** summarizes successive windows of video independently, including what remains unclear. It has no authority to advance or stop motion. The **Embodied Coordination Protocol (ECP)** keeps one slot for ordinary summaries and delivers urgent events separately. A waiting Brain can wake for an alert without reading every frame. Images attached to earlier reports are marked as historical so the Brain knows when to request a new view. [Fig. 6](https://arxiv.org/pdf/2612.26417v1#page=10)

### Why the first apple instruction fails

At 28 seconds the right arm lifts the toast. By 50 seconds the overhead view shows a drawing directing the robot to put the apple in the basket. The Brain has read the clue correctly. Its proposed edit still points to step 1 of plan v1, the toast. [Fig. 8, overhead view and Brain log](https://arxiv.org/pdf/2612.26417v1#page=12)

At 58.8 seconds the runtime rejects the edit because the Watcher has already advanced to the blue cup in step 2 of plan v2. Motion continues. The Brain reads the current step again, replaces the cup instruction with the apple placement and drops the pending blocks step. At 62.3 seconds the new edit passes and the plan becomes v3. [Fig. 8, plan and motion traces](https://arxiv.org/pdf/2612.26417v1#page=12)

What changed between the two requests? Under a lock, the runtime compares six fields with the snapshot used to draft the edit. They identify the run, plan revision, active step, runtime revision, control period and any active correction. The AI must still have control. Finished steps and active corrections remain protected. On rejection, the Brain receives the current state to inspect. An accepted change takes effect at the next motion cycle. A counter called the authority epoch advances at each handoff, including the handoff back to the AI. That prevents an old AI command from becoming valid merely because the AI is driving again. [§3.3, Eq. 4](https://arxiv.org/pdf/2612.26417v1#page=10) · [Fig. 7](https://arxiv.org/pdf/2612.26417v1#page=11)

The left arm turns toward the apple at 65 seconds. The overhead frame at 74.5 seconds shows it in the basket. Between 78.3 and 88.5 seconds, the Brain requests a fresh front-camera view through RAP. It sees the red apple inside the yellow basket and the plate empty, then records the outcome in long-term memory. The run preserves the rejected edit alongside the accepted one and the measured motions. Whether training on such records improves a later policy remains an open question. [Fig. 8](https://arxiv.org/pdf/2612.26417v1#page=12) · [§6](https://arxiv.org/pdf/2612.26417v1#page=19)

{% assign apple = page.figures[2] %}{% include paper-figure.html figure=apple lang="en" %}

## Operating Conditions

### How much of the video does the judge need?

The authors used 20 recorded physical dual-arm runs, ten complete and ten incomplete. DeepSeek-V4.1-Flash-1017 and GPT-6-Astra each judged the same runs under five observation conditions, giving 200 judgments. DeepSeek generated the Monitor summaries for both judges. F1 here measures how well the judges recognized completed tasks across those recordings. [§4.3, Table 7](https://arxiv.org/pdf/2612.26417v1#page=15)

| Evidence shown to the judge | Completion F1 | Brain tokens/min | Total tokens/min |
| --- | ---: | ---: | ---: |
| Proprioception alone | 0.0% | 329 | 329 |
| Monitor summaries alone | 46.2% | 832 | 4,438 |
| Summaries and one fresh image | 71.0% | 1,080 | 4,686 |
| First and last keyframes | 75.0% | 1,396 | 1,396 |
| A frame every five seconds | 78.8% | 23,138 | 23,138 |

Adding one fresh image to the same summaries raised F1 by 24.8 percentage points for an extra 248 tokens per minute. The Monitor itself used 3,606 tokens per minute. Once that cost is included, the two keyframes give a higher F1 at a lower total cost. Across these runs the authors report no false positives in any condition, so missed completions distinguish the judges. The two keyframes can show that the apple changed places. They omit the moment the drawing became readable and the reason to abandon the cup. Table 7 leaves the value of that history for a mid-run decision unmeasured. [Table 7](https://arxiv.org/pdf/2612.26417v1#page=15) · [Fig. 9b](https://arxiv.org/pdf/2612.26417v1#page=17)

### Three different ways to time a robot

| Setting and measurement | Comparison | What the clock or count captures |
| --- | --- | --- |
| Physical desktop leader-follower robot, ten cold starts per condition | Host address alone vs. RAP endpoint | First nonzero command accepted within 30 minutes in 9/10 vs. 10/10 trials. Successful trials averaged 513.3 vs. 154.7 s. [Table 6](https://arxiv.org/pdf/2612.26417v1#page=14) |
| Routing test, eight Routine and eight Tricky scenes per model | Slow review alone, fast dispatch alone, both together | Routine time to first action was 4.02, 2.13 and 2.13 s. Tricky dispatch accuracy was 100%, 62.5% and 100%. [Table 8](https://arxiv.org/pdf/2612.26417v1#page=16) |
| Physical handoff, 33 takeovers in 24 runs | Time for AI to yield to a human, 22 timed events | Median 690.5 ms, 95th percentile 5.52 s. All eight recorded resumptions kept the same session. [Fig. 9d and Table 9](https://arxiv.org/pdf/2612.26417v1#page=17) |

For cold starts the authors held the prompt, desktop robot and DeepSeek-V4.1-Flash-1017 in DeepSeek Harness fixed. The address alone leaves the agent to discover how to issue a valid command. RAP exposes those details in one request. The routing clock starts with the scene available. The agent has to decide whether to launch a plan. A hidden drawing, an absent target or a goal already satisfied can make a quick launch inappropriate. The long handoff delays occurred when button presses coincided with remote VLA inference on an action chunk. [§4.2](https://arxiv.org/pdf/2612.26417v1#page=14) · [§4.4](https://arxiv.org/pdf/2612.26417v1#page=16)

**A counting discrepancy.** On eight Tricky scenes each, the fast router scored 37.5% with DeepSeek and 87.5% with Astra. That implies five and one incorrect dispatches respectively. Table 8 and Figure 9c report five repairs out of five. The paper leaves the difference between those six implied errors and the five counted repairs unexplained. [Table 8](https://arxiv.org/pdf/2612.26417v1#page=16) · [Fig. 9c](https://arxiv.org/pdf/2612.26417v1#page=17)

{% assign tests = page.figures[3] %}{% include paper-figure.html figure=tests lang="en" %}

In a separate audit of 110 live Brain sessions on the desktop robot, the runtime accepted 38 of 53 edits, blocked eight conflicts involving the step or write authority, and reported seven contract guards separately. The authors report no motion stalls during this process. In the X2Real dual-arm simulator, all 30 checks of the context rule passed during live VLA runs. Neither count measures how many placements the edits saved. [§4.4 and Table 9](https://arxiv.org/pdf/2612.26417v1#page=17)

### What changed on RoboDojo?

For the simulated Agent Track, XR-Harness ran 252 episodes per model on public layouts across 42 bimanual tabletop tasks. It received calibrated RGB, proprioception and action receipts, without depth, ground-truth poses or task-specific skills. The four-dimension averages below exclude Open. With Open included, the GPT-6-Astra result for XR-Harness is 74.1 points and 68.3% success. [§4.1, Table 4](https://arxiv.org/pdf/2612.26417v1#page=13)

| Model | Agent | Score out of 100 | Success rate |
| --- | --- | ---: | ---: |
| GPT-6-Astra | RoboDojo official | 27.6 | 20.4% |
| GPT-6-Astra | uni-robot-agent | 49.2 | 43.2% |
| GPT-6-Astra | XR-Harness | 75.5 | 69.3% |
| DeepSeek-V4.1-Flash-1017 | uni-robot-agent | 22.4 | 15.8% |
| DeepSeek-V4.1-Flash-1017 | XR-Harness | 29.8 | 22.0% |
| DeepSeek-V4.1-Flash-1214 | XR-Harness | 45.9 | 37.7% |

With Astra, XR-Harness leads uni-robot-agent by 26.1 percentage points in success. Keeping XR-Harness and changing DeepSeek releases adds 15.7 points. The first comparison changes the entire agent implementation, so it cannot isolate the contribution of the plan check. A separate audit of 2,291 decision windows in 500 trajectories shows why object evidence matters even with Astra. Among its flagged decisions with irreversible outcomes, 32.0% assumed a grasp or placement had succeeded and 29.8% disregarded contradictory feedback. [Table 5](https://arxiv.org/pdf/2612.26417v1#page=14) · [§6](https://arxiv.org/pdf/2612.26417v1#page=19)

## Further Analysis

I would keep two checks separate in a robot controller. The execution record tells the planner whether it may change the current step, and a fresh observation tells it whether the object moved as intended. [SEEK’s coin lift test](/paper/p/2611.33915/) illustrates how that second check can also change the grasp procedure used on a later attempt.

**Proposed check.** To test the value of the history missing from the [keyframe comparison](https://arxiv.org/pdf/2612.26417v1#page=15), give the same planner the initial and current views when the cup step starts, with or without intervening summaries, and compare timely, correct revisions and total tokens.

### Related Papers

- [How BennuFork compares parallel revisions of robot code](/paper/p/2612.07080/)
- [How Robota-RSI revises instructions and tools using execution feedback](/paper/p/2612.13193/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Planner가 장면을 제대로 이해해도 엉뚱한 동작을 지시할 수 있다. 답이 돌아왔을 때 로봇이 이미 그 단계를 끝냈을 수 있기 때문이다.
- **기여.** XR-Harness에서는 planner와 연속 제어기가 같은 방식으로 로봇의 기능을 조회하고 측정값을 읽고 명령을 보낸다. 로봇이 움직이는 동안에도 계획을 수정할 수 있다.
- **Novelty.** 수정안에는 계획을 고칠 때 참조한 실행 상태가 남는다. 실행기는 수정안을 적용하는 순간에 그 상태가 여전히 유효한지, AI에 제어권이 있는지 확인한다.
- **검증.** 실물 로봇은 탁자를 치우다 사과를 바구니에 넣는 동작으로 전환했다. 별도로 실물 실행 기록 20건을 평가했을 때 장면 요약에 새 영상 한 장을 더하자 완료 판정 F1이 46.2%에서 71.0%로 올랐다.
- **한계.** 같은 완료 판정에서 처음과 끝의 keyframe 두 장만 쓴 쪽이 F1이 더 높고 전체 token도 적게 들었다. 중간 이력을 남길 가치는 agent가 어떤 판단을 내려야 하는지에 따라 달라진다.

{% assign rates = page.figures[0] %}{% include paper-figure.html figure=rates lang="ko" %}

## 시스템 설계

탁자 위의 메시지를 찾아 그대로 하라는 지시가 들어왔다. 종이 위에 식빵과 컵이 놓여 있다. 사용자는 어떤 물체를 어디로 옮길지 말하지 않았다. 우선 가린 물건을 치워야 단서를 볼 수 있다. 그런데 종이의 그림을 이해하고 나면 나머지 물건까지 치울 이유가 사라질 수 있다. 저자들은 DeepSeek-V4.1-Flash-1017이 계획을 세우고 실물 양팔 로봇이 움직인 이 과정을 기록했다. [Fig. 1](https://arxiv.org/pdf/2612.26417v1#page=2) · [Fig. 8](https://arxiv.org/pdf/2612.26417v1#page=12)

### 로봇이 할 수 있는 일과 실제로 한 일을 어떻게 구별할까?

**Robot Agent Protocol(RAP)**은 로봇을 다루는 기능을 세 가지로 나눈다. `Describe`로 장비 목록과 장비별 동작, 단위, 좌표계, 지금 사용할 수 있는 기능을 확인한다. 예를 들어 다른 동작이 팔을 쓰고 있어도 그 팔은 목록에 남아 있다. `Read`로 측정값을 읽으면 측정 시각과 기준 시계, 좌표계도 함께 알 수 있다. 손목 pose와 영상을 한꺼번에 요청해도 실제 측정 시각은 다를 수 있다. 호출하는 쪽에서 측정값의 유효 시간과 센서 간에 허용할 측정 시각 차이를 각각 정할 수 있다. [§§2.1–2.3, Table 1과 식 2](https://arxiv.org/pdf/2612.26417v1#page=5)

`Write`로 명령을 보낼 때는 요청할 동작과 함께 digest를 지정할 수 있다. Digest는 그 동작이 현재 어떤 하드웨어에 연결돼 있는지를 식별하는 값이다. 도구를 교체해 연결 정보가 달라졌다면 RAP가 로봇이 움직이기 전에 명령을 거부한다. 이때 agent는 장비 정보를 다시 조회할 수 있다. 명령이 통과했다면 동작별 완료 규칙에 따라 명령이 제어기에 도착했는지, 또는 팔이 목표 pose에 도달한 것을 센서로 확인했는지 알 수 있다. 어느 경우에도 그리퍼를 따라 식빵이 들렸는지는 따로 확인해야 한다. [Fig. 2](https://arxiv.org/pdf/2612.26417v1#page=4) · [§2.3](https://arxiv.org/pdf/2612.26417v1#page=5)

Vision-language model은 장비 설명에서 생성한 도구를 호출할 수 있다. Vision-language-action policy(VLA)를 연결할 때는 policy가 요구하는 카메라 시점, 팔 개수, action 차원, 단위와 그리퍼 개폐값의 정의를 확인한다. 예를 들어 policy가 로봇 몸체 기준의 end-effector pose를 예측하고 제어기가 world frame의 도구 목표점을 받는다고 하자. Adapter는 world frame에서 본 몸체의 pose, 몸체 기준 예측 pose, end-effector에서 도구 중심점까지의 offset 순서로 좌표 변환을 합성한다. 기준값이 같은 팔에서 같은 reset 이후에 얻은 값인지도 검사한다. Reset 당시의 pose가 필요한데 현재 pose를 대신 쓰면 목표점이 달라진다. 이때는 변환을 거부한다. [Table 2와 식 3](https://arxiv.org/pdf/2612.26417v1#page=6)

{% assign rap = page.figures[1] %}{% include paper-figure.html figure=rap lang="ko" %}

### Planner가 생각하는 동안 누가 다음 단계로 넘어갈까?

**Trigger Router**는 사용자 지시와 새 관측을 보고 바로 시작해도 될 동작을 고른다. **Brain**은 그사이에 장면과 계획을 검토한다. 실제 기록의 첫 계획은 식빵, 컵, 블록을 차례로 치우는 것이었다. Brain이 첫 답을 내놓기 전에 이미 첫 단계를 시작했다. **Cerebellum**은 현재 단계의 지시와 실시간 관측을 받아 장비와 호환되는 VLA나 장비 자체 제어기로 동작을 이어 간다. Fig. 4에서는 계획을 0.1–1 Hz로 갱신하고 로봇을 10–50 Hz로 제어하는 예를 든다. [Fig. 4](https://arxiv.org/pdf/2612.26417v1#page=7) · [Algorithm 1](https://arxiv.org/pdf/2612.26417v1#page=16)

**Watcher**는 영상과 로봇 상태, 최근 이력을 바탕으로 각 단계의 완료 조건을 확인한다. 코드나 모델이 판정할 수도 있고 사람이 판정할 수도 있다. 진행 중이면 그대로 계속한다. 완료되면 Brain의 답을 기다리지 않고 다음 단계로 넘어간다. 잘못된 동작을 고칠 수 있고 재시도 여유가 있으면 일단 멈춘 뒤 현재 단계 안에서 정해진 범위만큼 수정을 시도한다. 복구할 수 없는 오류라면 종료 판정을 내린다. 각 판정에는 어느 단계의 몇 번째 수정 시도에 대한 것인지 표시해 둔다. 덕분에 이전 판정이 뒤늦게 도착해도 다음 단계까지 완료 처리할 수 없다. [Table 3과 §3.2](https://arxiv.org/pdf/2612.26417v1#page=9)

**Monitor**는 영상을 짧은 구간으로 나눠 매번 독립적으로 요약하고 불확실한 점도 남긴다. 단계를 넘기거나 동작을 멈출 권한은 없다. 각 역할이 메시지를 주고받는 **Embodied Coordination Protocol(ECP)**은 대기열에 일반 요약을 하나만 남기고 긴급한 사건은 따로 전달한다. Brain은 모든 영상을 읽지 않고도 경보가 오면 검토를 시작할 수 있다. 지난 보고에 첨부된 영상에는 과거 관측이라는 표시를 남겨 Brain이 언제 새 영상을 요청해야 할지 알 수 있게 한다. [Fig. 6](https://arxiv.org/pdf/2612.26417v1#page=10)

### 사과를 옮기라는 첫 수정안은 왜 거부됐을까?

28초에 오른팔이 식빵을 든다. 50초에 위에서 찍은 영상을 보면 사과를 바구니에 넣으라는 그림이 드러나 있다. Brain은 그림의 뜻을 정확히 읽었다. 그런데 수정안이 가리키는 대상은 아직 계획 v1의 1단계인 식빵 치우기다. [Fig. 8의 영상과 Brain 기록](https://arxiv.org/pdf/2612.26417v1#page=12)

58.8초에 실행기가 수정안을 거부한다. Watcher가 이미 계획 v2의 2단계인 파란 컵 치우기로 넘어갔기 때문이다. 로봇은 계속 움직인다. Brain은 현재 단계를 다시 읽고 컵을 치우라는 지시를 사과를 바구니에 넣으라는 지시로 바꾼 뒤 대기 중인 블록 단계를 뺀다. 62.3초에 새 수정안이 검사를 통과하면서 계획은 v3가 된다. [Fig. 8의 계획과 양팔 궤적](https://arxiv.org/pdf/2612.26417v1#page=12)

두 번의 요청 사이에 무엇이 달라졌을까? 실행기는 다른 프로세스가 계획을 바꾸지 못하게 잠근 상태에서 수정안 작성 당시와 현재의 여섯 항목을 대조한다. 실행 ID, 계획 버전, 현재 단계, 실행기 상태 버전, 제어권이 바뀔 때마다 증가하는 번호, 진행 중인 수정 시도 ID다. 제어권도 여전히 AI에 있어야 한다. 이미 끝난 단계나 진행 중인 오류 복구 절차는 덮어쓸 수 없다. 수정안이 거부되면 Brain은 현재 상태를 받아 다시 검토한다. 통과하면 다음 제어 주기에 적용한다. 사람이 제어권을 가져갈 때와 돌려줄 때 각각 번호가 올라가므로 AI가 다시 제어권을 얻어도 인계 전에 보낸 명령이 되살아나지 않는다. [§3.3, 식 4](https://arxiv.org/pdf/2612.26417v1#page=10) · [Fig. 7](https://arxiv.org/pdf/2612.26417v1#page=11)

65초에 왼팔이 사과로 향한다. 74.5초에 위에서 찍은 영상에는 사과가 바구니 안에 보인다. 이어 78.3–88.5초의 검증 구간에 Brain은 RAP를 통해 정면 카메라 영상을 새로 요청한다. 빨간 사과가 노란 바구니 안에 있고 접시가 비었다는 사실을 확인한 뒤 장기 기억에 결과를 쓴다. 실행 기록에는 채택된 수정안과 거부된 수정안, 실제로 측정한 움직임이 함께 남는다. 이 기록으로 학습하면 다음 policy가 얼마나 좋아지는지는 후속 연구로 남아 있다. [Fig. 8](https://arxiv.org/pdf/2612.26417v1#page=12) · [§6](https://arxiv.org/pdf/2612.26417v1#page=19)

{% assign apple = page.figures[2] %}{% include paper-figure.html figure=apple lang="ko" %}

## 실험 조건과 결과

### 완료를 판정하려면 영상을 얼마나 봐야 할까?

저자들은 실물 양팔 로봇의 실행 기록 중 완료 10건과 미완료 10건을 골랐다. DeepSeek-V4.1-Flash-1017과 GPT-6-Astra가 각각 같은 기록을 다섯 가지 관측 조건에서 보고 과제를 끝냈는지 판정했다. 두 모델에 제공한 Monitor 요약은 모두 DeepSeek가 만들었다. 표본 수 200은 실행 기록 20건에서 얻은 판정 횟수다. 여기서 F1은 실제로 끝난 과제를 얼마나 정확하게 가려냈는지 나타낸다. [§4.3, Table 7](https://arxiv.org/pdf/2612.26417v1#page=15)

| 판정 모델에 제공한 정보 | 완료 판정 F1 | Brain token/분 | 전체 token/분 |
| --- | ---: | ---: | ---: |
| Proprioception만 사용 | 0.0% | 329 | 329 |
| Monitor 요약만 사용 | 46.2% | 832 | 4,438 |
| 요약과 새 영상 한 장 | 71.0% | 1,080 | 4,686 |
| 처음과 끝의 keyframe | 75.0% | 1,396 | 1,396 |
| 5초마다 영상 한 장 | 78.8% | 23,138 | 23,138 |

같은 요약에 새 영상 한 장을 더하자 분당 token 사용량은 248개 늘고 F1은 24.8%p 올랐다. Monitor 자체가 쓰는 양은 분당 3,606 token이다. 이 비용까지 더하면 keyframe 두 장만 쓴 쪽이 전체 비용이 낮고 F1도 높다. 저자들은 모든 조건에서 미완료를 완료로 잘못 판정한 사례가 없었다고 보고했다. 따라서 이 표에서 차이를 만든 것은 실제로 끝난 일을 놓친 경우다. 처음과 끝의 영상만으로도 사과가 자리를 옮겼는지 볼 수 있다. 하지만 그림이 언제 드러났고 왜 컵을 치울 필요가 없어졌는지는 빠진다. Table 7로는 그 이력이 도중에 계획을 바꾸는 판단에 얼마나 유용했는지 알 수 없다. [Table 7](https://arxiv.org/pdf/2612.26417v1#page=15) · [Fig. 9b](https://arxiv.org/pdf/2612.26417v1#page=17)

### 로봇에서 측정한 세 가지 시간

| 환경과 측정 대상 | 비교 조건 | 어디까지 걸린 시간인가 |
| --- | --- | --- |
| 실물 탁상형 leader-follower 로봇, 조건별 cold start 10회 | Host 주소만 제공하거나 RAP endpoint 제공 | 30분 안에 제어기가 0이 아닌 첫 동작 명령을 수락한 경우가 9/10회와 10/10회였다. 성공한 시도에서 평균 513.3초와 154.7초가 걸렸다. [Table 6](https://arxiv.org/pdf/2612.26417v1#page=14) |
| 지시 선택 평가, 모델별 Routine 8장면과 Tricky 8장면 | 느린 검토만, 빠른 지시만, 둘을 병행 | Routine의 첫 동작까지 4.02초, 2.13초, 2.13초였다. Tricky의 지시 선택 정확도는 각각 100%, 62.5%, 100%였다. [Table 8](https://arxiv.org/pdf/2612.26417v1#page=16) |
| 실물 로봇 24회 실행 중 제어권 인계 33건 | AI가 사람에게 제어권을 넘기기까지 시간을 잰 22건 | 중앙값 690.5 ms, 95백분위 5.52초였다. AI가 제어를 재개한 기록 8건은 모두 같은 세션을 유지했다. [Fig. 9d와 Table 9](https://arxiv.org/pdf/2612.26417v1#page=17) |

Cold start에서는 같은 탁상 로봇과 prompt, DeepSeek Harness의 DeepSeek-V4.1-Flash-1017을 썼다. 주소만 알면 agent가 유효한 명령을 보낼 방법부터 찾아야 한다. RAP로는 한 번에 해당 정보를 조회할 수 있다. 수 초 단위로 측정한 지시 선택 실험에서는 주어진 장면에서 계획을 시작해도 되는지 판단한다. 그림이 가려졌거나 목표물이 없거나 이미 목적을 달성했다면 서둘러 동작을 시작하는 것이 오히려 잘못일 수 있다. 제어권 인계가 특히 늦어진 경우는 원격 VLA가 action chunk를 계산하던 도중 사람이 물리 버튼을 눌렀을 때였다. [§4.2](https://arxiv.org/pdf/2612.26417v1#page=14) · [§4.4](https://arxiv.org/pdf/2612.26417v1#page=16)

**집계에서 확인할 점.** Tricky 8장면에서 빠른 지시만 썼을 때 정확도는 DeepSeek 37.5%, Astra 87.5%였다. 이 비율로 계산하면 잘못된 지시가 각각 5건과 1건이다. Table 8과 Fig. 9c의 복구 기록은 5건 중 5건이다. 정확도로 계산한 오류 6건과 복구 집계의 분모 5건이 왜 다른지는 논문에 설명이 없다. [Table 8](https://arxiv.org/pdf/2612.26417v1#page=16) · [Fig. 9c](https://arxiv.org/pdf/2612.26417v1#page=17)

{% assign tests = page.figures[3] %}{% include paper-figure.html figure=tests lang="ko" %}

별도로 탁상 로봇의 Brain 세션 110건을 분석했다. 실행 중 들어온 수정안 53건 중 38건을 적용했고, 단계나 쓰기 권한이 맞지 않아 8건을 차단했다. 표에는 별도로 contract guard 7건도 기록돼 있다. 저자들은 이 과정에서 동작이 지체된 사례가 없었다고 보고했다. 양팔 시뮬레이터 X2Real에서는 VLA 실행 중 상태 대조 검사를 30회 모두 통과했다. 두 결과 모두 수정안 덕분에 물건을 제자리에 놓는 데 성공한 횟수를 알려 주지는 않는다. [§4.4와 Table 9](https://arxiv.org/pdf/2612.26417v1#page=17)

### RoboDojo에서 무엇이 달라졌나?

RoboDojo Agent Track은 양팔 로봇의 탁상 과제 42개를 시뮬레이션에서 평가한다. XR-Harness는 공개된 초기 배치에서 모델별로 총 252개 episode를 실행했다. 입력은 보정한 RGB 영상과 로봇 자체 상태를 나타내는 proprioception, 동작 명령에 대한 응답이다. Depth나 물체의 정답 pose, 과제 전용 skill은 쓰지 않았다. 아래는 Open을 뺀 네 영역의 평균이다. Open까지 넣으면 GPT-6-Astra로 실행한 XR-Harness의 점수는 74.1점, success rate는 68.3%다. [§4.1, Table 4](https://arxiv.org/pdf/2612.26417v1#page=13)

| 모델 | Agent | 점수(100점 만점) | Success rate |
| --- | --- | ---: | ---: |
| GPT-6-Astra | RoboDojo 공식 agent | 27.6 | 20.4% |
| GPT-6-Astra | uni-robot-agent | 49.2 | 43.2% |
| GPT-6-Astra | XR-Harness | 75.5 | 69.3% |
| DeepSeek-V4.1-Flash-1017 | uni-robot-agent | 22.4 | 15.8% |
| DeepSeek-V4.1-Flash-1017 | XR-Harness | 29.8 | 22.0% |
| DeepSeek-V4.1-Flash-1214 | XR-Harness | 45.9 | 37.7% |

Astra를 쓰면 XR-Harness의 success rate가 uni-robot-agent보다 26.1%p 높다. XR-Harness를 유지하고 DeepSeek 버전을 바꾸면 15.7%p 오른다. 첫 비교에서는 agent 구현 전체가 바뀌므로 계획을 적용하기 직전의 검사만으로 얼마가 올랐는지는 알 수 없다. 별도로 궤적 500개의 의사결정 구간 2,291개를 분석한 결과를 보면 Astra에서도 물체를 직접 확인해야 하는 이유가 드러난다. Astra에서 오류로 분류됐고 결과를 되돌릴 수 없었던 판단 중 32.0%는 집거나 놓는 데 성공했다고 가정한 경우였고, 29.8%는 그 판단과 모순되는 피드백을 무시한 경우였다. [Table 5](https://arxiv.org/pdf/2612.26417v1#page=14) · [§6](https://arxiv.org/pdf/2612.26417v1#page=19)

## 추가 분석

필자라면 로봇 제어기에 두 가지 검사를 따로 두겠다. 실행 기록으로는 지금 이 단계를 바꿔도 되는지 확인하고, 새 관측으로는 물체가 의도대로 움직였는지 확인한다. [SEEK에서 동전을 살짝 들어 보는 검사](/paper/p/2611.33915/)는 두 번째 확인이 다음 시도에 쓸 파지 절차까지 어떻게 바꿀 수 있는지 보여 준다.

**확인 제안.** 컵 단계가 시작될 때 같은 planner에 [처음과 현재의 영상 두 장](https://arxiv.org/pdf/2612.26417v1#page=15)을 주고, 중간 요약을 추가한 경우와 생략한 경우에 계획을 제때 올바르게 수정한 비율과 전체 token 사용량을 비교해 보자.

### 관련 논문

- [BennuFork가 병렬로 수정한 로봇 프로그램을 비교하는 방법](/paper/p/2612.07080/)
- [Robota-RSI가 실행 결과를 바탕으로 지시와 도구를 수정하는 과정](/paper/p/2612.13193/)
