---
layout: paper-brief
nav_exclude: true
section: paper
title: "StreamRUA: Full-Duplex Streaming Robot-Use Agents"
description: "StreamRUA rechecks queued grasps as objects move. In 20 Hz LIBERO-PRO simulation, it cut queue invalidations from 22 to zero. Why did success stay at 5/10?"
paper_id: "arxiv:2612.26902"
permalink: /paper/p/2612.26902/
comment_id: "paper-2612.26902"
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: ["Lin Yao", "Jian Ma", "Junbiao Zhang", "Yuanzhe Lan", "Nuo Sun", "Rui Wang", "Xiaohan Yi", "Shizhao Sun"]
affiliations: ["School of Computer Science, Shanghai Jiao Tong University", "Zhongguancun Academy"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: https://arxiv.org/abs/2612.26902v1
aliases: ["StreamRUA", "Per-Line Evidence Contracts", "Adaptive Thinking"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26902v1
  - label: Full text
    url: https://arxiv.org/html/2612.26902v1
  - label: Code
    url: https://github.com/synsis/StreamRUA
  - label: Paced simulation logs
    url: https://github.com/synsis/StreamRUA/tree/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic
summary: "StreamRUA checks a queued motion against the latest object position just before the robot acts. During gradual drift in 20 Hz simulation, average planning turns fell from 6.6 to 3.3 and both systems solved five of ten tasks."
summary_ko: "StreamRUA는 대기 중인 동작을 실행하기 직전에 물체의 최신 위치를 확인해 목표 좌표를 고친다. 물체가 조금씩 움직이는 20 Hz 시뮬레이션에서 과제당 평균 planner 호출 횟수는 6.6회에서 3.3회로 줄었고 두 방식 모두 열 과제 중 다섯 개를 풀었다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.3d-perception, topic.failure-detection, contribution.system, contribution.method, artifact.controller, system.rua, system.hierarchical-policy, role.planner, role.executor, role.verifier, role.controller, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.failure-recovery, goal.control-responsiveness, goal.robustness, goal.compute-efficiency]
featured_tags: [system.rua, execution.asynchronous-inference, execution.event-triggered-control, bench.libero-pro, metric.latency]
conditions:
  - label: "Spatial-Swap · StreamRUA with drift, instruction overrides and 20 Hz wall-clock pacing"
    source: "Fig. 1, §§3.1–3.4, §§4.1–4.2, Fig. 2, Table 3 and released outputs/v2_rt1x_dynamic"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.mujoco, bench.libero-pro, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.reaching, task.grasping, task.pick-and-place, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, action.policy-code, control.operational-space-control, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, robust.object-perturbation, probe.input-perturbation, metric.latency, metric.success-rate, metric.policy-frequency, repro.per-trial-results]
    sensors:
      - [modality.rgb, modality.depth, modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.point-cloud, origin.derived, use.controller-feedback, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback, use.verifier-input, stage.inference-only]
  - label: "Spatial-Swap · global snapshot invalidation during paced drift, low reasoning"
    source: "§4.2, Table 3, stream_global / low"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero-pro, task.pick-and-place, family.vlm, execution.asynchronous-inference, protocol.closed-loop-rollout, robust.object-perturbation, probe.matched-baseline, metric.latency, metric.success-rate]
  - label: "Spatial-Swap · complete replies with and without the override watchdog, low reasoning"
    source: "§4.2, Table 3, paced 20 Hz override, blocking rows"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero-pro, family.vlm, probe.controlled-ablation, probe.input-perturbation, protocol.closed-loop-rollout, metric.latency, metric.success-rate]
  - label: "Spatial-Swap · 8.7 cm shift with epoch preemption in paused simulation"
    source: "§4.2, Table 3, Epoch Preempt"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero-pro, task.grasping, execution.closed-loop, execution.event-triggered-control, robust.object-perturbation, protocol.closed-loop-rollout, metric.latency, metric.success-rate]
  - label: "Spatial-Swap · 8.7 cm shift with open-loop streaming in paused simulation"
    source: "§4.2, Table 3, Open-Loop Streaming"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero-pro, task.grasping, execution.open-loop, robust.object-perturbation, metric.latency, metric.success-rate]
  - label: "StreamRUA · LIBERO-PRO 80 · frozen DeepSeek-V4.1-Flash-1214 planner with geometry and optional skills"
    source: "§§3.1–3.4, §4.1, §4.3, Table 4, Fig. 3a and Appendix A"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, agent.skill-library, trainstage.training-free, exposure.zero-shot, exposure.out-of-distribution, evalenv.simulation, sim.mujoco, bench.libero-pro, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.pick-and-place, object.articulated-object, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, action.discrete-skill, action.policy-code, control.operational-space-control, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency, repro.seeds, repro.per-trial-results]
    sensors:
      - [modality.rgb, modality.depth, modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback, stage.inference-only]
  - label: "Goal and Long-10 · Lane B using the frozen openpi checkpoint in interruptible chunks"
    source: "Table 1, §3.4, §4.4 and Table 6, VLA Skill Lane and per-axis footnote"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, methodrole.frozen-tool, family.vla, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.mujoco, bench.libero-pro, object.articulated-object, modality.language, cameraview.multi-view, execution.action-chunking, execution.closed-loop, control.operational-space-control, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Goal and Long-10 · geometric control with Lane B removed"
    source: "§4.4, Table 6, w/o π0.5 VLA"
    tags: [methodrole.ablation, family.vlm, evalenv.simulation, sim.mujoco, bench.libero-pro, execution.closed-loop, control.operational-space-control, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO 80 · standalone π0.5 on the same evaluator"
    source: "§4.1 and Table 4"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, sim.mujoco, bench.libero-pro, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "LIBERO-PRO 80 · Fast-RUA and five other complete robot-use agents with the same frozen planner"
    source: "§4.1 and Table 4, CaP-X through Fast-RUA"
    tags: [methodrole.baseline, family.vlm, adapt.frozen-backbone, trainstage.training-free, exposure.zero-shot, evalenv.simulation, sim.mujoco, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency]
  - label: "Standard LIBERO · StreamRUA on initial state 0"
    source: "§4.3 and Table 5A"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, sim.mujoco, bench.libero, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.latency, metric.success-rate]
  - label: "Standard LIBERO · reference runs on initial state 1"
    source: "Table 5A and §5"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.latency, metric.success-rate]
  - label: "CaP-Gym RoboSuite 1.5 · Panda with geometric control for cube tasks and nut assembly"
    source: "§3.4, §4.1, Table 5B and Appendix A, pp. 17–18"
    tags: [methodrole.proposed-method, family.vlm, trainstage.training-free, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, task.grasping, task.pick-and-place, task.insertion, task.assembly, taskname.nut-assembly, object.rigid-object, object.tight-tolerance, scenario.tabletop, action.cartesian-pose, action.gripper-command, control.operational-space-control, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "CaP-Gym RoboSuite 1.5 · Panda with the 6D gripperless wiping tool"
    source: "Fig. 1, §3.4, Table 5B, Appendix A and released robosuite_rt.py"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, armcount.single-arm, eef.tool, task.wiping, object.sustained-contact, action.cartesian-pose, control.operational-space-control, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "CaP-Gym RoboSuite 1.5 · Robo-Harness K1 with matched seeds"
    source: "§4.1 and Table 5B"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, envframework.robosuite, armmodel.franka-panda, statistics.multiple-seeds, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Spatial-Swap · dispatch, thinking, visual grounding and release guard ablations"
    source: "§4.4, Table 6 and Fig. 3c"
    tags: [methodrole.ablation, family.vlm, evalenv.simulation, sim.mujoco, bench.libero-pro, control.operational-space-control, protocol.closed-loop-rollout, probe.controlled-ablation, probe.stress-test, metric.success-rate, metric.latency]
  - label: "Released Python runtime, evaluation scripts and per-episode logs"
    source: "§5, p. 15, synsis/StreamRUA, commit 449cc38"
    tags: [release.open-code, release.evaluation-code, access.public-download, repro.evaluation-script, repro.per-trial-results, repro.seeds, datasource.simulation-data, dataunit.episode]
figures:
  - image: /paper/p/2612.26902/images/streamrua-dispatch.png
    alt:
      en: "A versioned scene table feeds the planner. Each command passes through a gate before it can reach geometric control or a frozen policy."
      ko: "버전이 붙은 scene table에서 planner로 정보가 넘어가고, 명령이 검사 단계를 거쳐 기하 제어나 고정된 policy로 전달되는 구조."
    caption:
      en: "Follow the green arrow at each newline. The orange box can revise the target before dispatch. The dashed red arrows cancel the stream and clear the queue when the plan loses validity."
      ko: "초록색 화살표를 따라가면 줄바꿈마다 주황색 상자에서 실행 전 목표 좌표를 고칠 수 있다. 빨간 점선은 계획이 무효가 됐을 때 스트림을 닫고 큐를 비우는 경로다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/html/2612.26902v1#S1.F1
  - image: /paper/p/2612.26902/images/streamrua-drift-and-override.png
    alt:
      en: "Three panels compare queue resets under drift, time to respond to a changed instruction and dispatch delays for early and late commands."
      ko: "물체 이동 중 큐 초기화 횟수, 지시 변경에 응답한 시간, 명령 순서에 따른 실행 대기를 비교한 세 그래프."
    caption:
      en: "In (a) use the right axis only for the hatched bars. In (b) compare the two middle bars to hold reasoning fixed with the watchdog active. In (c) read rows 3a and 3b on the logarithmic scale."
      ko: "(a)에서 빗금 친 막대만 오른쪽 시간축을 쓴다. (b)의 가운데 두 막대는 watchdog을 켜고 reasoning을 고정한 비교다. (c)의 로그 축에서 3a와 3b의 대기 시간 차이를 볼 수 있다."
    locator: "Fig. 2 · PDF p. 10"
    source: https://arxiv.org/html/2612.26902v1#S4.F2
  - image: /paper/p/2612.26902/images/streamrua-benchmarks.png
    alt:
      en: "System results on LIBERO-PRO, a task breakdown for RoboSuite, and a Spatial-Swap ablation of reasoning and perception."
      ko: "LIBERO-PRO의 시스템별 결과, RoboSuite 과제별 성공률, Spatial-Swap에서 reasoning과 인식 모듈을 바꾼 결과."
    caption:
      en: "Panel (a) puts quicker episodes on the left. Panel (b) separates the cube tasks from insertion and wiping. In (c), compare both bars without Set-of-Mark labels before attributing a gain to the labels."
      ko: "(a)는 왼쪽일수록 episode가 짧다. (b)는 블록 과제와 삽입·닦기를 구분한다. (c)의 Set-of-Mark 표시를 뺀 두 막대는 reasoning 설정에 따라 표시의 효과가 달라짐을 보여준다."
    locator: "Fig. 3 · PDF p. 12"
    source: https://arxiv.org/html/2612.26902v1#S4.F3
---

## At a Glance

- **Problem.** A planner can finish writing a grasp while the arm is still approaching the bowl. By the time the gripper descends, the rim may have moved.
- **Contribution.** StreamRUA lets one command start as soon as its line arrives and checks each remaining command when the controller is ready for it.
- **Novelty.** The planner names an object and an action. A local check can update the target pose, interrupt the plan or keep the fingers closed if the support is too far away.
- **Evidence.** With 2.9 cm of drift in paced LIBERO-PRO simulation, checking each command cut queue invalidations from 22 to zero and mean episode time from 31.94 to 26.61 seconds. Both methods succeeded in 5/10 trials.
- **Limitation.** The tests use simulated arms. The release check estimates clearance from the gripper and leaves finger motions inside a learned skill to that policy.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## System Design

### Two black bowls and a line that waits ten seconds

In the authors’ public log for Spatial-Swap task 0, the instruction identifies the black bowl between a plate and a ramekin. The robot must put that bowl on the plate. The scene table lists a plate and **two** black bowls. The planner picks the bowl labeled `o3:1` and sends an approach, a slower descent to the rim, a firm close and a 12 cm lift. In this episode the second line waits 10.756 seconds between the end of the line and handoff to the controller. Almost that entire interval overlaps the first motion. How much of the original plan can the arm still use? [Task 0 events][events] · [Per-command timing][clocks]

A robot-use agent gives a vision-language model (VLM) a set of commands that the robot knows how to execute. [FlashRUA’s queue and visual monitor](/paper/p/2612.13580/) illustrate how one planner call can cover several motions and how an interruption returns control to the planner. StreamRUA also allows a plan to change while the model is still writing it. A background reader takes incoming text from a Server-Sent Events stream. Each newline gives the parser a chance to queue another valid command, up to six per turn. Only one executor can write to the arm. The remaining commands have to wait even if every token is already in memory. [§2][prior] · [§3.1][state] · [Algorithm 1][loop]

At the start of a turn, the frozen DeepSeek-V4.1-Flash-1214 model sees an external RGB image with numbered object labels, a wrist image, the scene table and the gripper position, orientation, opening and command. The planner also sees the remaining step budget, up to ten recent action records and six feedback items. SAM3 segments objects named in the instruction. Calibrated depth turns the mask pixels into 3D points. The midpoint between the 5th and 95th percentiles on each horizontal axis and the median height give the center. For a bowl, the controller aims for a point near the top of the rim and aligns the jaws along the radius. Closing at the center could leave both fingers inside the bowl. [§3.1][state] · [Eq. 2][geometry] · [Appendix A][appendix]

### Which parts of the grasp survive a new scan?

The first number in `o3:1` identifies the track. The second identifies the current version of that track. A jump greater than 6 cm between successive scans of a matched object changes that version. Separately, each queued motion retains the scene snapshot from the turn that produced it. Immediately before dispatch, the controller compares the latest estimated center with the center in **that original snapshot**. Several small shifts can accumulate even if the version stays the same. A referenced reach also requires a visible track, a matching version, a measurement at most 120 seconds old and a target inside the workspace. [Table 1 and Eq. 1][contract]

| Pending motion | Maximum change in center at dispatch | What the controller updates |
| --- | --- | --- |
| Approach above the bowl | 6.0 cm | Rim position and jaw angle |
| Descend to grasp the bowl | 3.5 cm | Rim position and jaw angle under a tighter limit |
| Carry above the plate or lower to its surface | 5.5 cm | Destination adjusted for the offset of the grasp |

Suppose the latest scan puts the bowl 4 cm from its planned position. This illustrative change lets the approach proceed but blocks a queued grasp even if the track version is unchanged. While an approach or grasp is already underway, the controller polls the cached table at 20 Hz and can adjust the current waypoint by up to 6 cm per update. During the drift test, a fresh SAM3 scan arrives every five disturbance steps. Several control ticks can therefore use the same measurement. [§§3.1–3.2][admission] · [§4.1][protocol]

If the grasp fails admission, the executor clears the queue, sends the reason back to the planner and starts a new planning turn. A watchdog can also interrupt the current motion on a large shift or a changed instruction, and close the network stream if it is still open. Encoder checks can trigger the same response. For instance, three consecutive ticks with a previously loaded gripper narrower than 2.8 mm signal a slip. These checks use robot state without tactile measurements or a new learned loss. [§3.2][admission] · [Algorithm 1, lines 21–29][loop]

In task 0, the run summary records one pose update at dispatch and no invalidations. The events do not identify the exact displacement measured for each line. The injected 2.9 cm is the total disturbance over 20 steps. The controller can proceed if its own estimate passes the 3.5 cm grasp check along with the other tests. After closing, it records how far the gripper is from the bowl center in the horizontal plane. To center the bowl on the plate, it adds 85% of that offset to the plate coordinates, clipping the correction at 8 cm. The arm lifts, crosses over the plate and descends. [Task 0 summary][summary] · [§3.4][geometry]

The second turn names the plate as the support. Before `open`, the controller checks that the end effector is within 14 cm horizontally and at most 8.5 cm above that support. If the planner skips the descent, the gate can hold the grasp, flush the remaining lines and ask for a lower pose. In this run the simulator reports success when the gripper opens over the plate. The executor discards the final 10 cm retreat, so eight parsed lines yield seven executed motions across two turns. A baseline that discards the whole queue after each snapshot change rejects four approaches as the scene changes and then rejects a lift after closure. It reaches the same goal in six turns. [Task 0 command trace][clocks] · [Global rule trace][global] · [Release gate][admission]

### When the planner delegates a skill

The bowl episode uses the geometric controller, called Lane A. A LIBERO task such as opening a drawer can instead use Lane B. A `skill` line supplies a subgoal and a step budget of 10–180, defaulting to 60. An optional object reference checks that the target is still current. The frozen π0.5 policy receives two RGB views, robot state and text. It produces actions that the executor takes in groups of five, checking bounds and cancellation each step. An outstanding network call can delay interruption. On return, the executor reconciles what the gripper holds, refreshes the scene table and gives the planner a new turn. Both lanes share the same operational space controller. [Fig. 1][fig1] · [§3.4][geometry]

## Operating Conditions

### What changed when both systems still scored 5/10?

The dynamic tests use simulated LIBERO-PRO Spatial-Swap tasks with 256-pixel observations. In paced runs each physics step takes at least 50 ms. The Panda arm receives a six-component pose command and a command for its parallel gripper. Both drift conditions stream lines with reasoning set to `low`. The baseline discards pending motions whenever the scene snapshot advances. StreamRUA checks the object each motion needs. [§4.1][protocol] · [Table 3][dynamic]

| Paced drift, 10 episodes each | Invalidations / pose updates, total | Mean turns | Mean wall time | Success |
| --- | ---: | ---: | ---: | ---: |
| Global snapshot check | 22 / 0 | 6.60 | 31.94 s | 5/10 |
| Per-line check | 0 / 7 | 3.30 | 26.61 s | 5/10 |

Matching the published logs by task ID shows four shared successes. Only the per-line run solved task 5, with the bowl on the ramekin. Only the global check solved task 7, with the bowl on the stove. In task 7 the per-line planner even declared completion, while the simulator recorded a failure. This comparison shows less discarded work and the same total score in a small sample. It leaves open whether either rule reliably helps a particular layout. [Global outcomes][allglobal] · [Per-line outcomes][allstream] · [Task 7 events][task7]

A separate test shifts the object 8.7 cm at once and pauses simulation during planning. Open-loop streaming succeeds in 0/5 trials and interrupting the old plan succeeds in 3/5. The footnote reports another ten-trial comparison in which both methods reach 40%. The comparator there can discard stale work after the fact. The benefit of an immediate interrupt therefore depends on what the fallback can already do. [§4.2 and Table 3 footnote][dynamic]

{% assign timing = page.figures[1] %}{% include paper-figure.html figure=timing lang="en" %}

### Where the 8.09 seconds went

When the instruction changes mid-motion, the authors measure two delays from the change. Acknowledgment records when the system takes in the instruction. Dispatch marks the first action in response. The four paced conditions each contain ten trials. [Fig. 2b][fig2] · [Table 3][dynamic]

| Reply and reasoning | Watchdog | Acknowledgment | First new action | Success |
| --- | --- | ---: | ---: | ---: |
| Complete reply, low | Off | 6,754.8 ms | 8.09 s | 6/10 |
| Complete reply, low | On | 0.2 ms | 1.17 s | 7/10 |
| Stream, low | On | 0.3 ms | 1.26 s | 7/10 |
| Stream, off | On | 0.5 ms | 0.41 s | 6/10 |

With the planner still returning complete replies, turning on the watchdog cut the wait for the first new action from 8.09 to 1.17 seconds. Keeping the watchdog and low reasoning fixed, streaming took 1.26 seconds and both conditions solved seven tasks. Turning reasoning off in the streaming system brought the delay down to 0.41 seconds at the cost of one observed success. The large initial saving came from noticing the change sooner. The final saving came from spending less time planning the response. [§4.2][drift]

The authors also report a 290.9 ms start time for a different test. Time to first motion starts **after** the initial SAM3 scan and ends at the first software dispatch to the simulator. The median cold scan took 1,412.5 ms in a separate single-worker measurement. In the same-code Spatial-Swap ablation with reasoning off, blocking and streaming took 295.3 and 290.9 ms on average to start. Over a whole episode they took 15.65 and 9.42 seconds, both at 7/10. With low reasoning throughout, the times were 16.18 and 16.45 seconds, both at 8/10. Adaptive reasoning spends extra time on the first turn, transitions and recovery, then skips it on routine continuations. This reached 8/10 in 9.73 seconds. Hiding the numbered labels left adaptive reasoning at 8/10 but increased mean time to 15.06 seconds. With reasoning off, hiding those same labels cut success from 7/10 to 4/10. [§3.3][clockdef] · [Table 6][ablate]

The release gate illustrates why individual events matter. In the normal adaptive runs, neither condition recorded a denial. The authors attribute the 8/10 versus 6/10 difference to variation between runs. Removing the prompt’s reminder to descend and switching reasoning off exposed nine premature attempts that the gate blocked. The system with the gate solved 5/10, compared with 6/10 without it. Preventing a particular release still leaves the planner responsible for recovering. [§4.4][ablationtext] · [Table 6][ablate]

### What the full systems add

| Simulation and sensors | Comparison | Success and mean wall time |
| --- | --- | --- |
| LIBERO-PRO, four suites × Swap and Task, state 2, seed 7. StreamRUA uses RGB-D, wrist RGB and encoders. | Fast-RUA vs. StreamRUA, same frozen planner and machine | 48/80 in 460.7 s vs. 51/80 in 25.7 s [Table 4][pro] |
| Standard LIBERO, four suites. StreamRUA uses the same sensor types. | StreamRUA at state 0. External references use state 1. | 25/40 in 29.9 s [Table 5A][other] |
| CaP-Gym RoboSuite 1.5, Panda, five tasks × five matched seeds. StreamRUA uses RGB-D geometry and no VLA. | Robo-Harness K1 vs. StreamRUA | 14/25 in 685.2 s vs. 23/25 in 58.4 s [Table 5B][other] |

The PRO difference of three successes amounts to 3.75 percentage points. Each agent keeps its own perception, prompt and motion primitives. Each suite has 20 tasks. StreamRUA leads Fast-RUA by 35 percentage points on Goal (65% vs. 30%) and trails it by 20 points on Long-10 (30% vs. 50%). The cleaner test of the skill lane disables π0.5 inside StreamRUA. Enabling it raises Goal from 10/20 to 13/20 and leaves Long-10 at 6/20. Mean turns across those 40 tasks fall from 9.50 to 6.40, while time rises from 37.53 to 39.00 seconds. Fewer calls can leave more work for the controller. [Table 4][pro] · [Table 6 and footnote][ablate]

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="en" %}

In RoboSuite the geometry also changes with the task. An overhead view helps align the hole of a nut to a post. The gripperless wiping tool uses a plane fitted to depth points and follows adjacent passes across the surface. StreamRUA solves 4/5 in each task, compared with 0/5 for K1 in each. For cube restacking the authors also use low reasoning throughout, keeping adaptive reasoning for the other four tasks. These runs test the whole implementation with its task-specific choices. [Table 5B][other] · [Appendix A][appendix]

## Further Analysis

For a delayed grasp, I would log the planned and current object versions alongside the waiting time, then score each rejected action separately from the episode outcome. [Table 1][contract]

**Limitation (authors).** The release check measures the end effector’s height above the support, which can misrepresent the gap beneath the payload, and it does not inspect releases inside π0.5. [§5][limits]

**Proposed check.** With the same planner and initial layouts, vary payload height and compare the current rule with a rule that estimates the bottom surface, recording early releases, unnecessary holds and completed placements. [Table 6][ablate]

### Related Papers

- [What moves during policy inference in LIBERO-Dynamic](/paper/p/2610.24579/)
- [How RUABench weighs reasoning time against a moving target](/paper/p/2612.25287/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇 팔이 그릇에 다가가는 동안 planner는 이미 파지 명령을 다 쓸 수 있다. 막상 그리퍼를 내릴 때는 그릇 가장자리가 움직였을 수 있다.
- **기여.** StreamRUA는 첫 줄이 도착하면 동작을 시작할 수 있다. 뒤에 기다리는 명령은 controller가 하나씩 실행할 차례가 됐을 때 다시 검사한다.
- **Novelty.** Planner가 물체와 동작을 지정하면 로컬 제어기가 목표 좌표를 고치거나 계획을 중단한다. 물체를 내려놓을 곳이 멀면 그리퍼를 닫은 채 기다린다.
- **검증.** LIBERO-PRO를 20 Hz에 맞춰 실행하며 물체를 2.9 cm 움직이자, 명령별 검사로 큐 무효화가 22회에서 0회로 줄고 평균 소요 시간도 31.94초에서 26.61초로 줄었다. 성공은 양쪽 모두 5/10이었다.
- **한계.** 모든 평가는 시뮬레이션에서 했다. 그리퍼 위치로 물체를 놓아도 될지 판단하며 학습한 skill 내부에서 손가락을 여는 동작에는 이 검사가 적용되지 않는다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 시스템 설계

### 검은 그릇 두 개와 10초 넘게 기다린 둘째 줄

저자들이 공개한 Spatial-Swap 0번 과제의 지시는 접시와 작은 그릇인 라메킨 사이에 있는 검은 그릇을 집어 접시에 올리라는 것이다. 물체 정보를 모은 scene table에는 접시 하나와 **검은 그릇 두 개**가 있다. Planner는 `o3:1`로 표시된 그릇을 고르고, 그 위로 접근해 가장자리까지 천천히 내려간 뒤 단단히 쥐고 12 cm 들어 올리도록 명령한다. 둘째 줄을 다 받은 뒤 controller에 건네기까지 10.756초가 걸렸다. 그 시간은 첫 동작을 실행하는 시간과 거의 전부 겹친다. 처음 세운 계획을 어디까지 그대로 써도 될까? [0번 과제 이벤트 기록][events] · [명령별 시각 기록][clocks]

Robot-Use Agent는 로봇이 실행할 수 있는 명령을 vision-language model(VLM)에 제공한다. [FlashRUA의 동작 큐와 visual monitor](/paper/p/2612.13580/)를 보면 planner를 한 번 불러 여러 동작을 예약하고, 중간에 문제가 생겼을 때 다시 판단을 맡기는 과정을 알 수 있다. StreamRUA에서는 모델이 아직 명령을 쓰는 중에도 계획을 바꿀 수 있다. 별도의 스레드가 Server-Sent Events 스트림에서 텍스트를 받는다. Parser는 줄바꿈이 들어올 때마다 문법에 맞는 명령을 한 turn에 최대 여섯 개까지 큐에 넣는다. 실제로 팔을 제어할 권한은 executor 하나에만 있다. 모든 토큰이 도착했어도 앞 동작이 끝날 때까지 뒤 명령은 기다려야 한다. [§2][prior] · [§3.1][state] · [Algorithm 1][loop]

가중치를 고정한 DeepSeek-V4.1-Flash-1214는 turn이 시작될 때 물체 번호를 표시한 외부 RGB 영상, 손목 영상, scene table과 그리퍼의 위치·자세·벌어진 폭·개폐 명령을 받는다. 남은 step 수와 최근 동작 기록 최대 10건, feedback 최대 6건도 함께 본다. SAM3가 지시에 등장하는 물체의 영역을 찾으면, 보정한 depth로 마스크 안의 픽셀을 3D 점으로 바꾼다. 수평 두 축은 각각 5백분위수와 95백분위수의 중간값, 높이는 중앙값으로 물체 중심을 구한다. 그릇 중심에서 손가락을 닫으면 두 손가락 모두 그릇 안에 들어갈 수 있다. 그래서 controller는 위쪽 가장자리의 한 점을 목표로 삼고 중심에서 그 점으로 향하는 방향에 그리퍼를 맞춘다. [§3.1][state] · [식 2][geometry] · [부록 A][appendix]

### 새 관측이 들어와도 파지 명령을 유지할 수 있는 조건

`o3:1`에서 앞 숫자는 추적 중인 물체의 ID, 뒤 숫자는 그 물체의 버전이다. 같은 물체로 연결된 두 번의 연속 관측 사이에 위치가 6 cm 넘게 바뀌면 버전이 올라간다. 각 동작을 큐에 넣을 때는 그 동작을 계획한 turn의 scene table을 함께 보관한다. 실행 직전에는 가장 최근에 추정한 중심을 **계획 당시의 중심**과 비교한다. 매번 조금씩 움직여 버전이 그대로여도 처음부터 누적된 거리는 클 수 있다. 특정 물체로 이동하려면 현재 물체가 보이고 버전이 같으며, 마지막 측정 후 경과 시간이 120초 이내이고 목표가 작업 범위 안에 있어야 한다. [Table 1과 식 1][contract]

| 대기 중인 동작 | 실행 직전 허용하는 중심 이동 거리 | Controller가 갱신하는 값 |
| --- | --- | --- |
| 그릇 위로 접근하기 | 6.0 cm | 가장자리 위치와 그리퍼 각도 |
| 그릇을 잡으러 내려가기 | 3.5 cm | 더 엄격한 기준을 적용한 가장자리 위치와 그리퍼 각도 |
| 접시 위로 옮기거나 접시까지 내리기 | 5.5 cm | 그릇을 중심에서 벗어나 잡은 만큼 보정한 목적지 |

예를 들어 최신 관측에서 그릇이 계획 당시보다 4 cm 움직였다고 하자. 버전이 그대로라면 위에서 접근하는 명령은 통과할 수 있어도 큐에서 기다리던 파지 명령은 이 거리를 허용하지 않는다. 일단 접근이나 파지를 시작한 뒤에는 controller가 저장된 표를 20 Hz로 읽고 갱신 한 번에 최대 6 cm까지 이동 목표를 조정할 수 있다. 연속 이동 실험에서는 교란을 가하는 동안 다섯 step마다 SAM3로 한 번씩 새로 관측한다. 따라서 여러 제어 주기 동안 같은 관측값을 읽을 수 있다. [§§3.1–3.2][admission] · [§4.1][protocol]

파지 명령이 검사를 통과하지 못하면 executor는 큐를 비우고 이유를 planner에 돌려보내 새 turn을 시작한다. 동작 중 물체가 크게 움직이거나 지시가 바뀌면 감시 모듈인 watchdog이 동작을 중단시키고, 네트워크 스트림이 열려 있다면 연결도 닫을 수 있다. Encoder로 읽은 상태도 같은 중단을 일으킨다. 예를 들어 물체를 쥐고 있던 그리퍼의 폭이 세 제어 주기 연속으로 2.8 mm보다 좁아지면 물체가 미끄러졌다고 판단한다. 이 검사에 촉각 측정값은 쓰지 않으며 새로 학습할 loss도 없다. [§3.2][admission] · [Algorithm 1의 21–29행][loop]

0번 과제의 실행 요약에는 명령을 넘기기 직전에 목표 좌표를 고친 기록이 한 번 있고, 무효화한 명령은 없다. 각 줄에서 측정한 정확한 변위는 이벤트 기록만으로 알 수 없다. 논문의 2.9 cm는 20 step에 걸쳐 가한 전체 교란량이다. Controller가 추정한 중심 이동 거리가 3.5 cm 이내이고 다른 검사도 통과해야 파지를 시작할 수 있다. 그리퍼를 닫고 나면 그리퍼가 그릇 중심에서 수평으로 얼마나 벗어나 있는지 기록한다. 그릇 중심을 접시에 맞추기 위해 접시 좌표에 이 차이의 85%를 더하되 보정 폭은 8 cm로 제한한다. 팔은 위로 들어 올린 뒤 접시 위로 이동해 내려간다. [0번 과제 실행 요약][summary] · [§3.4][geometry]

둘째 turn에서 그릇을 내려놓을 곳은 접시다. `open`을 실행하기 직전에 controller는 end effector와 접시의 수평 거리가 14 cm 이내이고 접시 위로 8.5 cm 이하인지 확인한다. Planner가 내려가는 단계를 빠뜨렸다면 그리퍼를 닫은 채 큐를 비우고 더 낮은 위치를 요청할 수 있다. 이번에는 접시 위에서 그리퍼가 열린 순간 시뮬레이터가 성공으로 판정했다. Executor가 마지막에 10 cm 물러나는 명령을 버리면서 두 turn에 걸쳐 읽은 여덟 줄 중 일곱 줄만 실행됐다. 관측이 갱신될 때마다 큐 전체를 무효화한 비교군은 접근 명령을 네 번, 그리퍼를 닫은 뒤 들어 올리는 명령을 한 번 취소했다. 같은 과제를 마치기까지 planner를 여섯 번 불렀다. [0번 과제 명령별 기록][clocks] · [전체 무효화 기록][global] · [Release gate][admission]

### Planner가 skill에 실행을 맡기는 경우

그릇을 옮길 때는 기하 제어를 담당하는 Lane A를 썼다. LIBERO에서 서랍을 여는 것 같은 과제는 Lane B에 맡길 수 있다. `skill` 명령에 하위 목표와 10–180 step의 실행 한도를 지정한다. 기본값은 60 step이다. 물체 ID를 함께 주면 아직 유효한 대상인지 검사한다. 가중치가 고정된 π0.5 policy의 입력은 외부와 손목 카메라의 RGB 영상, 로봇 상태, 텍스트다. Executor는 출력된 action을 다섯 step씩 실행하며 각 step에서 범위를 벗어나는지, 취소 요청이 있는지 확인한다. 이미 보낸 네트워크 요청의 응답을 기다리느라 중단이 늦어질 수 있다. Skill이 끝나면 실제로 무엇을 쥐고 있는지 확인하고 scene table을 갱신해 planner에 새 turn을 넘긴다. 두 경로는 같은 operational space controller를 쓴다. [Fig. 1][fig1] · [§3.4][geometry]

## 실행 조건과 결과

### 두 방식 모두 5/10인데 무엇이 바뀌었나

동적 실험은 LIBERO-PRO Spatial-Swap 시뮬레이션에서 256픽셀 영상을 사용했다. 실시간에 맞춘 조건에서는 물리 step 사이에 최소 50 ms의 간격을 둔다. Panda 팔에는 위치·자세 여섯 성분과 평행 그리퍼 명령 하나를 보낸다. 물체를 조금씩 움직인 두 조건은 모두 한 줄씩 명령을 전송하고 reasoning을 `low`로 고정했다. 비교군은 scene table이 갱신될 때마다 대기 중인 동작을 버린다. StreamRUA는 각 동작이 참조하는 물체를 따로 검사한다. [§4.1][protocol] · [Table 3][dynamic]

| 20 Hz 연속 이동, 조건당 10회 | 총 무효화 / 좌표 갱신 횟수 | 평균 turn 수 | 평균 소요 시간 | 성공 |
| --- | ---: | ---: | ---: | ---: |
| 표 전체의 변경 여부 검사 | 22 / 0 | 6.60 | 31.94초 | 5/10 |
| 명령별 검사 | 0 / 7 | 3.30 | 26.61초 | 5/10 |

공개 로그를 과제 ID로 맞춰 보면 두 방식이 함께 성공한 과제는 네 개다. 라메킨 위의 그릇을 옮기는 5번은 명령별 검사에서만 성공했다. 스토브 위의 그릇을 옮기는 7번은 전체 변경 여부를 검사했을 때만 성공했다. 7번에서 명령별 검사를 쓴 planner는 완료를 선언했지만 시뮬레이터는 실패로 기록했다. 이번 표본에서 확인한 변화는 버리는 작업이 줄면서 전체 점수가 유지됐다는 것이다. 특정 배치에서 어느 규칙이 꾸준히 유리한지는 더 확인해야 한다. [전체 무효화 결과][allglobal] · [명령별 검사 결과][allstream] · [7번 이벤트 기록][task7]

다른 실험에서는 물체를 한 번에 8.7 cm 옮기고 계획 중에는 시뮬레이션을 멈췄다. Open-loop로 명령을 계속 실행하면 0/5, 이전 계획을 도중에 중단하면 3/5 성공했다. 각주에 별도로 보고한 열 번의 비교에서는 양쪽 모두 40%였다. 이때는 비교군도 사후에 이전 좌표를 가리키는 명령을 버릴 수 있었다. 즉시 중단하는 효과는 비교군이 나중에라도 계획을 취소할 수 있는지에 따라 다르게 읽힌다. [§4.2와 Table 3 각주][dynamic]

{% assign timing = page.figures[1] %}{% include paper-figure.html figure=timing lang="ko" %}

### 지시가 바뀐 뒤 8.09초 동안 어디에서 기다렸나

동작 중 지시를 바꾼 순간을 기준으로 저자들은 두 시간을 구분했다. 하나는 시스템이 새 지시를 받아들일 때까지의 시간이고, 다른 하나는 그 지시에 대응하는 첫 동작을 controller에 전달하기까지의 시간이다. 실시간에 맞춘 네 조건을 각각 열 번씩 시험했다. [Fig. 2b][fig2] · [Table 3][dynamic]

| 응답 방식과 reasoning | Watchdog | 지시 수신까지 | 첫 수정 동작까지 | 성공 |
| --- | --- | ---: | ---: | ---: |
| 응답 전체, low | 끔 | 6,754.8 ms | 8.09초 | 6/10 |
| 응답 전체, low | 켬 | 0.2 ms | 1.17초 | 7/10 |
| 한 줄씩, low | 켬 | 0.3 ms | 1.26초 | 7/10 |
| 한 줄씩, off | 켬 | 0.5 ms | 0.41초 | 6/10 |

응답 전체를 기다리는 방식에서 watchdog만 켜자 첫 수정 동작까지 걸린 시간이 8.09초에서 1.17초로 줄었다. Watchdog을 켜고 reasoning을 low로 유지한 채 한 줄씩 전송하면 1.26초가 걸렸고 양쪽 모두 일곱 과제를 풀었다. 한 줄씩 전송하면서 reasoning까지 끄면 0.41초로 줄지만 관측된 성공 수도 한 건 줄었다. 처음에 크게 줄어든 시간은 지시 변경을 알아채기까지의 지연이고, 마지막에 줄어든 시간은 새 대응을 계획하는 데 쓰던 시간이다. [§4.2][drift]

초록의 290.9 ms는 출발점부터 다르다. Time to First Motion은 **첫 SAM3 스캔을 마친 뒤**부터 시뮬레이터에 첫 동작을 전달하는 소프트웨어 호출까지 잰다. 저자들이 단일 worker에서 따로 측정한 첫 스캔 시간의 중앙값은 1,412.5 ms였다. 같은 코드에서 reasoning을 끄고 Spatial-Swap을 실행하자, 전체 응답을 기다릴 때와 한 줄씩 전송할 때 시작까지 평균 295.3 ms와 290.9 ms가 걸렸다. Episode 전체로는 평균 15.65초와 9.42초였고 양쪽 모두 7/10 성공했다. 매 turn에 low를 쓰면 각각 16.18초와 16.45초에 8/10이었다. Adaptive reasoning은 첫 turn, 단계 전환, 오류 복구 때는 시간을 더 들이고 순조롭게 이어지는 동작에서는 추가 추론을 생략한다. 이 조건에서는 평균 9.73초에 8/10 성공했다. 영상에서 물체 번호를 지워도 adaptive는 8/10을 유지했지만 평균 15.06초가 걸렸다. 추가 추론을 끈 상태에서 같은 표시를 지우면 성공 수가 7/10에서 4/10으로 줄었다. [§3.3][clockdef] · [Table 6][ablate]

그리퍼를 열기 전의 검사도 개별 동작 기록을 봐야 해석할 수 있다. 기본 프롬프트와 adaptive를 쓴 실험에서는 명령을 거부한 적이 한 번도 없었다. 저자들은 검사를 켰을 때 8/10, 껐을 때 6/10인 차이를 실행 간 변동으로 해석했다. 프롬프트에서 내려가라는 힌트를 빼고 reasoning을 끄자, 너무 일찍 그리퍼를 열려는 명령을 아홉 번 막았다. 이때는 검사를 켜면 5/10, 끄면 6/10 성공했다. 잘못된 동작을 막은 뒤에도 planner가 복구 방법을 찾아야 한다. [§4.4][ablationtext] · [Table 6][ablate]

### 전체 시스템을 비교하면 무엇이 더 달라지나

| 시뮬레이션과 센서 | 비교 조건 | 성공 수와 평균 소요 시간 |
| --- | --- | --- |
| LIBERO-PRO 4개 suite × Swap과 Task, state 2, seed 7. StreamRUA는 RGB-D, 손목 RGB, encoder 사용 | 같은 고정 planner와 장비에서 Fast-RUA와 StreamRUA 비교 | 48/80·460.7초와 51/80·25.7초 [Table 4][pro] |
| 표준 LIBERO 4개 suite. StreamRUA의 센서 구성은 동일 | StreamRUA는 state 0, 외부 참고값은 state 1 | 25/40·29.9초 [Table 5A][other] |
| CaP-Gym RoboSuite 1.5, Panda, 5개 과제 × 동일 seed 5개. StreamRUA는 VLA 없이 RGB-D 기하 제어 사용 | Robo-Harness K1과 StreamRUA 비교 | 14/25·685.2초와 23/25·58.4초 [Table 5B][other] |

PRO에서 성공 세 건의 차이는 3.75%p다. 각 agent는 자체 인식 모듈, 프롬프트, 동작 primitive를 유지했다. Suite당 과제는 20개다. StreamRUA의 성공률은 Goal에서 Fast-RUA보다 35%p 높고(65% 대 30%), Long-10에서는 20%p 낮았다(30% 대 50%). Skill의 효과를 좁혀 보려면 StreamRUA 안에서 π0.5만 뺀 비교가 유용하다. π0.5를 켜면 Goal은 10/20에서 13/20으로 오르고 Long-10은 6/20으로 같다. 이 40개 과제의 평균 turn 수는 9.50에서 6.40으로 줄었지만 시간은 37.53초에서 39.00초로 늘었다. Planner 호출을 줄여도 controller가 맡은 작업에는 시간이 든다. [Table 4][pro] · [Table 6과 각주][ablate]

{% assign results = page.figures[2] %}{% include paper-figure.html figure=results lang="ko" %}

RoboSuite에서는 과제에 따라 기하 제어 방식도 바뀐다. 너트 구멍과 기둥을 맞출 때는 위에서 내려다본 영상을 쓴다. 그리퍼 없이 표면을 닦을 때는 depth에서 평면을 추정한 뒤 옆줄로 옮겨 가며 왕복한다. 두 과제에서 각각 StreamRUA는 4/5, K1은 0/5였다. 블록을 다시 쌓는 과제에는 매 turn에 low를 쓰고 나머지 네 과제에는 adaptive를 썼다. 이 성적에는 과제에 맞춰 선택한 구현의 효과까지 포함된다. [Table 5B][other] · [부록 A][appendix]

## 추가 분석

파지 명령이 오래 기다렸다면 필자는 대기 시간과 함께 계획 당시와 실행 직전의 물체 버전을 기록하고, 명령을 거부한 판단이 적절했는지와 과제 성공 여부를 따로 평가하겠다. [Table 1][contract]

**한계(저자).** 그리퍼를 열기 전에 end effector와 받침 사이 높이를 재므로 물체 바닥과 받침 사이의 실제 간격과 다를 수 있고, π0.5 내부에서 그리퍼를 여는 동작은 검사하지 않는다. [§5][limits]

**확인 제안.** Planner와 초기 배치를 고정하고 옮기는 물체의 높이를 바꿔 가며, 현재 규칙과 바닥면을 추정하는 규칙에서 너무 일찍 놓은 횟수, 불필요하게 계속 쥔 횟수, 제자리에 놓은 횟수를 비교할 수 있다. [Table 6][ablate]

[prior]: https://arxiv.org/html/2612.26902v1#S2
[fig1]: https://arxiv.org/html/2612.26902v1#S1.F1
[state]: https://arxiv.org/html/2612.26902v1#S3.SS1
[contract]: https://arxiv.org/html/2612.26902v1#S3.T1
[admission]: https://arxiv.org/html/2612.26902v1#S3.SS2
[loop]: https://arxiv.org/html/2612.26902v1#alg1
[clockdef]: https://arxiv.org/html/2612.26902v1#S3.SS3
[geometry]: https://arxiv.org/html/2612.26902v1#S3.SS4
[appendix]: https://arxiv.org/html/2612.26902v1#A1
[protocol]: https://arxiv.org/html/2612.26902v1#S4.SS1
[drift]: https://arxiv.org/html/2612.26902v1#S4.SS2
[fig2]: https://arxiv.org/html/2612.26902v1#S4.F2
[dynamic]: https://arxiv.org/html/2612.26902v1#S4.T3
[pro]: https://arxiv.org/html/2612.26902v1#S4.T4
[other]: https://arxiv.org/html/2612.26902v1#S4.T5
[ablationtext]: https://arxiv.org/html/2612.26902v1#S4.SS4
[ablate]: https://arxiv.org/html/2612.26902v1#S4.T6
[limits]: https://arxiv.org/html/2612.26902v1#S5
[events]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_stream_low/libero_spatial_swap_t0_s2/events.jsonl
[summary]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_stream_low/libero_spatial_swap_t0_s2/summary.json
[clocks]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_stream_low/libero_spatial_swap_t0_s2/six_clocks.txt
[global]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_global_low/libero_spatial_swap_t0_s2/events.jsonl
[allglobal]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_global_low/aggregate.json
[allstream]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_stream_low/aggregate.json
[task7]: https://github.com/synsis/StreamRUA/blob/449cc3846a3046a8a8fb07722f4a8d8e5a4aecef/outputs/v2_rt1x_dynamic/drift_rt1x_stream_low/libero_spatial_swap_t7_s2/events.jsonl

### 관련 논문

- [LIBERO-Dynamic에서 정책이 추론하는 동안 물체가 움직일 때의 결과](/paper/p/2610.24579/)
- [RUABench에서 추론 시간과 물체의 움직임이 성공에 미치는 영향](/paper/p/2612.25287/)
