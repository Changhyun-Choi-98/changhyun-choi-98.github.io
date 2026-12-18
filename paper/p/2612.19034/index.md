---
layout: paper-brief
nav_exclude: true
section: paper
title: "PLAMI: Efficient Robot Agents for Long-Horizon Manipulation"
description: "On 15 RoboCasa365 tasks, PLAMI raised success from 68% to 80% over an agent with the same control tools. Why did API costs fall while mean episode time rose?"
paper_id: arxiv:2612.19034
permalink: /paper/p/2612.19034/
comment_id: paper-2612.19034
date: '2026-12-14'
last_modified_at: 2026-12-18
published_on: '2026-12-11'
language: en
comments: true
authors: ["Sara Pieri", "Paul Pacaud", "Josef Sivic", "Shizhe Chen", "Cordelia Schmid"]
affiliations: ["Inria, École normale supérieure, CNRS, PSL Research University", "Czech Institute of Informatics, Robotics and Cybernetics, Czech Technical University in Prague"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.19034v1
aliases: ["PLAMI", "Plan, Monitor, Intervene", "RoboCasa365", "RoboVoLo", "Xiaomi-Robotics-1", "UR5"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.19034v1
  - label: Project
    url: https://www.di.ens.fr/willow/research/plami/
  - label: Project repository
    url: https://github.com/sarapieri/plami
summary: "PLAMI checks what a frozen robot policy actually moved before deciding whether to retry or take direct control. On 150 matched RoboCasa365 trials it raised success from 68% to 80% over an agent with the same perception and control tools, cutting the mean agent API cost from $3.35 to $2.16 per episode."
summary_ko: "PLAMI는 고정된 로봇 policy가 물체를 어디로 옮겼는지 확인한 뒤 재시도할지 직접 제어할지 결정한다. RoboCasa365의 초기 조건을 맞춘 150회 비교에서 같은 인식·제어 도구를 쓴 에이전트 단독 대비 성공률은 68%에서 80%로 올랐고, episode당 평균 에이전트 API 비용은 3.35달러에서 2.16달러로 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.failure-detection, contribution.method, contribution.system, system.rua, system.hierarchical-policy, agent.tool-use, agent.subgoal-planning, agent.replanning, agent.self-verification, agent.failure-recovery, scenario.long-horizon, scenario.multi-stage, goal.compute-efficiency, goal.success-improvement, goal.generalization]
featured_tags: [agent.failure-recovery, agent.self-verification, family.vla, bench.robocasa365, metric.real-robot-success-rate]
conditions:
  - label: "PLAMI · Claude Opus 5.5 and frozen Xiaomi-Robotics-1 · 50 RoboCasa365 tasks, 10 seeds each"
    source: "§§3–4.3, Tables 3 and 7–9, Appendices A.1–A.6 and C.1–C.2, Figs. 3, 6, 10–11"
    tags: [methodrole.proposed-method, family.vlm, family.vla, lineage.vlm, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, role.planner, role.executor, role.verifier, evalenv.simulation, bench.robocasa365, sim.mujoco, embodiment.mobile-manipulator, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, eefmodel.franka-hand, morphology.two-finger, modality.language, modality.proprioception, cameraview.multi-view, frame.world-frame, action.cartesian-pose, action.gripper-command, control.operational-space-control, execution.action-chunking, execution.closed-loop, task.mobile-manipulation, task.pick-and-place, task.grasping, task.button-pressing, object.articulated-object, protocol.automated-scoring, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, unseen.unseen-combination, exposure.held-out, statistics.paired-trials, statistics.multiple-seeds, repro.seeds, repro.environment-spec, metric.success-rate, metric.cycle-time, metric.intervention-rate]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb-d, modality.rgb, modality.depth, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.proprioception, signal.slip, origin.derived, use.verifier-input]
      - [granularity.per-link, origin.simulated, use.controller-feedback]
  - label: "Xiaomi-Robotics-1 alone · 500 matched RoboCasa365 episodes and the 150-episode retry comparison"
    source: "Tables 1, 3, 10 and 12, Appendices B.2 and C.2"
    tags: [methodrole.baseline, family.vla, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, sim.mujoco, armmodel.franka-panda, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, probe.matched-baseline, metric.success-rate, metric.cycle-time]
  - label: "Full perception and direct control without the VLA · Opus 5.5 · 150 matched RoboCasa365 episodes"
    source: "Tables 1 and 10–12, Appendix B.2"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robocasa365, sim.mujoco, modality.rgb-d, modality.proprioception, action.cartesian-pose, action.gripper-command, frame.world-frame, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.cycle-time]
  - label: "Basic observation and relative motion without the VLA · Opus 5.5 · 150 matched RoboCasa365 episodes"
    source: "Tables 1 and 10–12, Appendix B.2"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.robocasa365, sim.mujoco, modality.proprioception, action.cartesian-delta, action.gripper-command, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa365 · remove visual verification, structured feedback, depth queries or direct control in separate runs"
    source: "§4.2, Tables 1, 10 and 11, Appendix B"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, sim.mujoco, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa365 · terminate automatically when the hidden success predicate first holds"
    source: "Appendix B.3, Table 10, Fig. 9"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, sim.mujoco, issue.privileged-information, probe.controlled-ablation, probe.error-analysis, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Opus 5.5 with frozen GR00T N1.5 · RoboCasa365 policy substitution"
    source: "Table 13 and Appendix B.4"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate]
  - label: "Opus 5.5 with frozen π0.5 · RoboCasa365 policy substitution"
    source: "Table 13 and Appendix B.4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate]
  - label: "Opus 5.5 with frozen RLDX-1 · RoboCasa365 policy substitution"
    source: "Table 13 and Appendix B.4"
    tags: [methodrole.proposed-method, family.vla, lineage.pretrained, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate]
  - label: "GR00T N1.5, π0.5 and RLDX-1 alone · separate frozen policies on RoboCasa365"
    source: "Tables 3 and 13, Appendix B.4"
    tags: [methodrole.baseline, family.vla, modelname.gr00t-n1-5, modelname.pi0-5, adapt.frozen-backbone, evalenv.simulation, bench.robocasa365, metric.success-rate]
  - label: "Qwen3.8-27B with Xiaomi-Robotics-1 · agent substitution on RoboCasa365"
    source: "Table 13 and Appendix B.5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.robocasa365, probe.controlled-ablation, metric.success-rate, metric.cycle-time]
  - label: "PLAMI · Opus 4.6 and frozen DROID π0.5 · 126 RoboVoLo tasks, three seeds each"
    source: "§4.3, Tables 4, 7 and 14, Appendices A.1, A.4–A.5 and C.1–C.4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, family.vlm, lineage.foundation-vla, lineage.vlm, adapt.frozen-backbone, datasetname.droid, trainstage.training-free, evalenv.simulation, sim.isaac-sim, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.adaptive-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, cameraview.multi-view, modality.proprioception, modality.language, frame.world-frame, action.joint-position, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.action-chunking, scenario.tabletop, task.pick-and-place, object.clutter, protocol.automated-scoring, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.intervention-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
  - label: "RoboVoLo · published π0.5 alone and VoLoAgent results from reference 5"
    source: "Tables 4 and 14, Appendix C.3"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, sim.isaac-sim, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Real UR5 · 200 teleoperated demonstrations across four tasks for joint π0.5 fine-tuning"
    source: "§4.4, Tables 7–8 and 15, Appendix D.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, collectionmethod.teleoperation, datasource.robot-demonstrations, datasource.real-world-data, resourcerole.fine-tuning-source, modality.proprioception, action.joint-position, execution.action-chunking, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real UR5 · Opus 5.5 and the frozen fine-tuned π0.5 · five tabletop tasks, 10 trials each"
    source: "§4.4, Tables 5–8 and 15–17, Figs. 13–15, Appendices D.1–D.6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, family.vlm, lineage.foundation-vla, lineage.vlm, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, eefmodel.wsg-50, morphology.two-finger, cameraview.multi-view, modality.language, modality.proprioception, frame.robot-base-frame, action.cartesian-pose, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, scenario.tabletop, object.rigid-object, object.deformable-object, object.articulated-object, task.pick-and-place, task.regrasping, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate, metric.cycle-time, metric.intervention-rate, repro.per-trial-results]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.external-camera, origin.measured, use.planner-input, use.verifier-input]
  - label: "Real UR5 · Store socks in drawer held out of π0.5 fine-tuning"
    source: "Table 5, Tables 15–17, Figs. 14e and 15b–c"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.regrasping, object.articulated-object, object.deformable-object, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-task, protocol.manual-rating, metric.success-rate, metric.task-score]
  - label: "Real UR5 · fine-tuned π0.5 alone on the same five tasks"
    source: "Tables 5, 15 and 16, Appendix D.3"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, embodiment.fixed-base-arm, eefmodel.wsg-50, trainstage.fine-tuning, modality.proprioception, action.joint-position, protocol.manual-rating, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.19034/images/plami-coordination.webp
    alt:
      en: "The agent delegates a croissant placement, checks the missed cutting board and chooses between a retry and direct control."
      ko: "에이전트가 크루아상 옮기기를 맡긴 뒤 도마를 빗나간 장면을 확인하고 재시도와 직접 제어 중 하나를 고르는 과정."
    caption:
      en: "Follow the return arrow from the assessment to the next policy call. The top chart uses the full benchmarks and the UR5 trials. The cost plot below it uses just 15 RoboCasa365 tasks."
      ko: "결과를 판정한 뒤 다음 policy 호출로 돌아가는 화살표를 따라가 보자. 오른쪽 위는 두 benchmark 전체와 UR5 실험, 아래 비용 그래프는 RoboCasa365 중 15개 과제의 결과다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.19034v1#page=1
  - image: /paper/p/2612.19034/images/plami-strawberry.webp
    alt:
      en: "A strawberry lands beside the pancakes. After a missed grasp the agent moves it onto the stack and checks the result."
      ko: "딸기가 팬케이크 옆에 떨어지고 다시 집는 데 실패하자 에이전트가 직접 집어 올려놓고 결과를 확인한다."
    caption:
      en: "The upper frames are labelled in policy steps and the lower timeline in seconds. The dashed line marks the first instant the simulator awards success. The green line marks the agent’s independent decision to stop."
      ko: "위쪽 프레임의 숫자는 policy step, 아래 시간축의 단위는 초다. 점선은 시뮬레이터가 처음 성공으로 채점한 순간이고 녹색 실선은 에이전트가 스스로 종료한 시점이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.19034v1#page=4
  - image: /paper/p/2612.19034/images/plami-tool-responses.webp
    alt:
      en: "A policy report and three camera rows for a kettle, followed by RGB-D images, a depth grid and a motion report."
      ko: "주전자 이동의 실행 보고서와 세 카메라로 본 장면, RGB-D 영상, depth 격자, 동작 결과 보고서."
    caption:
      en: "In panels 1–2, match the 1.9 cm finger gap at step 176 to the orange frame and follow the kettle through release at step 384. Panel 5 separates distance from the camera and height above the floor."
      ko: "1~2번에서 손가락 간격이 1.9 cm인 176번째 step을 주황색 열에서 찾고, 384번째 step에 손을 펼 때까지 주전자를 따라가 보자. 5번은 카메라에서 잰 거리와 바닥 기준 높이를 구분한다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.19034v1#page=13
  - image: /paper/p/2612.19034/images/plami-stopping-errors.webp
    alt:
      en: "A mug under the spout, food on a plate and a rinsed sink each fail a hidden simulator condition."
      ko: "머그잔 위치, 접시 위 음식, 싱크대 세척 상태를 에이전트와 시뮬레이터가 다르게 판정한 세 장면."
    caption:
      en: "Read the agent’s assessment against the rule below each image. The mug appears ready for coffee, yet its axis misses the spout by more than the permitted 4 cm."
      ko: "각 장면의 Agent와 Rule을 비교하면 판정이 갈린 이유가 보인다. 커피를 받을 수 있어 보이는 머그잔도 추출구와 중심축이 4 cm 넘게 어긋나면 실패다."
    locator: "Fig. 9 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.19034v1#page=18
  - image: /paper/p/2612.19034/images/plami-drawer-trials.webp
    alt:
      en: "Two UR5 trials end with a sock still being repositioned and a drawer left slightly open."
      ko: "실물 UR5가 양말을 다시 넣다가 시간이 끝난 시도와 서랍이 덜 닫힌 채로 끝난 시도."
    caption:
      en: "In row b the agent spots the protruding sock at 849 seconds and reopens the drawer. In row c it judges the drawer closed at 635 seconds. The last image shows the gap that costs half the credit for closing."
      ko: "b에서는 849초에 양말이 삐져나온 것을 보고 서랍을 다시 연다. c에서는 635초에 닫혔다고 판단한다. 마지막 장면에 보이는 틈 때문에 닫기 점수의 절반만 받았다."
    locator: "Fig. 15b–c · PDF p. 26"
    source: https://arxiv.org/pdf/2612.19034v1#page=26
---

## At a Glance

- **Problem.** The gripper opens over a counter. Did the strawberry land on the pancakes? A motion command can finish either way.
- **Contribution.** PLAMI lets a vision-language agent delegate a manipulation to a frozen vision-language-action model (VLA) and decide when to take over.
- **Novelty.** A report marks changes in finger width and the reason the policy stopped. A time-ordered grid puts those events in context across several cameras. Calibrated depth gives the agent a way to correct the placement itself.
- **Evidence.** On 15 RoboCasa365 tasks, adding policy execution and monitoring to an agent with the same perception and direct-control tools raised success from 102 to 120 of 150 trials. Mean agent API cost fell from $3.35 to $2.16 per episode.
- **Limitation.** Mean episode time rose slightly in that comparison. On the physical UR5, every direct motion required human approval, and the reported times exclude the wait.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Why call the same policy twice?

In the kitchen episode in [Fig. 3](https://arxiv.org/pdf/2612.19034v1#page=4), the robot needs to take a strawberry from the fridge and put it on top of a stack of pancakes across the room. The fridge opens. The next instruction covers both picking up the strawberry and putting it down. When the first call returns, the robot is still on its way to the pancakes. Giving it a new instruction now could interrupt a useful action. The agent continues the same instruction, preserving the policy’s observation history.

At step 400 in the illustrated sequence, the gripper is open near the counter. Did the release work? Another camera view shows the strawberry beside the stack. The next call is a **retry** from the scene as it now stands, with the fruit already out of the fridge. When the retry fails to grasp the strawberry, the agent takes direct control of the gripper. It measures the fruit’s center and finds its top 4 cm above the plate. It grasps the strawberry, brings the fingertips to within about 2 cm of the pancake center and releases it. After moving the arm out of view, the agent checks the placement across cameras and calls `end_episode`. [Trace and assessment](https://arxiv.org/pdf/2612.19034v1#page=4) · [Retry rules](https://arxiv.org/pdf/2612.19034v1#page=15)

{% assign strawberry = page.figures[1] %}{% include paper-figure.html figure=strawberry lang="en" %}

The simulator awards success before the agent decides to stop. The simulator credits an episode the first time its task condition holds, even if the agent keeps working. The agent sees none of those scores. Its declaration ends the episode irrevocably. The gap between the dashed and green lines in the trace is time spent after the simulator already had enough evidence. An early declaration can instead forfeit the opportunity to fix a misplaced fruit. [Appendix C.1](https://arxiv.org/pdf/2612.19034v1#page=19) · [Task prompt](https://arxiv.org/pdf/2612.19034v1#page=27)

### What the agent can see between calls

The initial inputs are the instruction, calibrated RGB-D views and a description of the robot’s reach, joint limits, gripper geometry and cameras. On RoboCasa365 a mobile Franka Panda carries two third-person cameras and a wrist camera. Each renders 448 × 448 pixels. The agent usually receives 224 × 224 views. Its tools are predefined, and each episode starts a new session. The agent can retain a diagnosis within the episode. If the history is compressed, it must recheck the scene and robot state before moving again. [Tables 7–8](https://arxiv.org/pdf/2612.19034v1#page=11) · [Appendix A.2](https://arxiv.org/pdf/2612.19034v1#page=12)

**Dispatch.** The agent sends `run_policy(instruction, steps)`. Xiaomi-Robotics-1, trained on the RoboCasa365 pretraining split and frozen here, uses its own camera and robot state inputs to control the arm, gripper and mobile base in 16-step action chunks. At 20 Hz the default maximum of 448 steps spans 22.4 seconds of simulated motion. The tool rounds a smaller budget up to a complete chunk. It can also return early after two consecutive chunks with less than 1 cm of fingertip and base displacement, less than 2° of rotation and less than 0.5 mm of change in finger width. Those are tests of motion. Only the agent decides whether the task should advance. [Appendix A.4](https://arxiv.org/pdf/2612.19034v1#page=14) · [Fig. 17](https://arxiv.org/pdf/2612.19034v1#page=27)

**Inspect.** The agent waits for the call to return. The report supplies the step count, reason for stopping, current pose, images and a timeline of gripper events. If the fingers settle more than 5 mm apart after closing, the tool flags a possible object. A subsequent gap of 5 mm or less under the same command suggests a slip. Neither event interrupts the rollout. Even a plausible grasp leaves the object’s identity and destination unresolved. [Table 9 and event rules](https://arxiv.org/pdf/2612.19034v1#page=14)

When needed, `check_policy` shows the last call as one grid, one row per camera. It reserves the endpoints, inserts gripper events with recent ones taking priority, then fills the gaps by sampling evenly. The default is eight columns, adjustable from six to twelve. In the separate kettle example below, a final view of open fingers would omit the 1.9 cm gap during transport. The grid shows the grasp and release alongside the object’s path. [Fig. 6](https://arxiv.org/pdf/2612.19034v1#page=13) · [Visual summaries](https://arxiv.org/pdf/2612.19034v1#page=15)

{% assign tools = page.figures[2] %}{% include paper-figure.html figure=tools lang="en" %}

**Recover.** The instructions allow up to two retries after failure. A joint limit calls for returning the arm home first. With direct control, the agent supplies a camera name, frame ID and pixel or box to `query_depth`. The frame ID pairs the depth with the camera pose at capture. A pixel query takes the median valid depth over 5 × 5 pixels. A box can separate a nearby object from its background and report surface height. The agent can compare this geometry with the measured fingertip pose, call `move_to` with an absolute world target in metres and angles in degrees, then operate `set_gripper`. Each motion returns the pose actually reached and residual error. No new loss trains this decision process. [Tool definitions](https://arxiv.org/pdf/2612.19034v1#page=27) · [System instructions](https://arxiv.org/pdf/2612.19034v1#page=26)

Sometimes the only correction needed is to move the base. In LoadDishwasher the VLA loads a cup and bowl, then drives to the fridge. The agent backs up and returns to the dishwasher. The VLA then closes the door and the agent verifies it. Across RoboCasa365 successes involving direct control before success, 36.6% first met the goal during a subsequent VLA call. [Fig. 11b](https://arxiv.org/pdf/2612.19034v1#page=22) · [Appendix C.2](https://arxiv.org/pdf/2612.19034v1#page=19)

## Evidence

### What changes when the agent keeps the same tools?

The ablation uses five atomic tasks, five familiar combinations and five unseen combinations in MuJoCo. Each method starts from the same ten seeds for each task. Claude Opus 5.5 is the agent wherever one is present. The full agent retains depth queries, reachability checks and absolute motion commands. The basic agent has observation, proprioception, relative motion and gripper control. It also loses explicit guidance on decomposition and recovery. [Appendix B.2](https://arxiv.org/pdf/2612.19034v1#page=16)

| RoboCasa365 · 150 trials each | Success | First success, min | Episode, min | API $/episode | API $/success |
| --- | ---: | ---: | ---: | ---: | ---: |
| Xiaomi-Robotics-1 alone | 62/150 (41.3%) | — | 3.4 | — | — |
| Policy with up to two retries | 53.3% | — | 8.3 | — | — |
| Basic tools, agent alone | 95/150 (63.3%) | 16.9 | 24.6 | 7.75 | 12.24 |
| Full tools, agent alone | 102/150 (68.0%) | 9.2 | 10.9 | 3.35 | 4.92 |
| PLAMI | 120/150 (80.0%) | 7.7 | 11.2 | 2.16 | 2.70 |

[Table 10, rates and means](https://arxiv.org/pdf/2612.19034v1#page=16) · [Table 12, counts](https://arxiv.org/pdf/2612.19034v1#page=17)

The basic comparison gives the headline gain of 16.7 percentage points and a 3.6-fold difference in API cost. With the same perception and direct-control tools, PLAMI solved 18 more of the 150 trials and saved $1.19 in agent inference per episode. That is a 12-point gain and about 35% lower cost. The bill covers input, cache and output tokens, including reasoning, at API list prices. Local policy inference and simulation are outside that bill. Cost per success divides total spend, including failures, by the number of successes. For PLAMI the rounded numbers give $2.16 × 150 / 120 = $2.70. [Appendices A.6–B.1](https://arxiv.org/pdf/2612.19034v1#page=15)

The first-success column averages only successful episodes, so each row selects a different set of trials. Episode duration includes failures and any work after first success. With the full tools, adding the policy reduced mean tool calls from 104.8 to 60.9 and the fraction of time spent on agent inference from 74% to 41%. Policy rollouts themselves occupied 44% of PLAMI’s time. That helps explain how a smaller API bill coexists with a slightly longer average episode, 11.2 versus 10.9 minutes. [Table 11](https://arxiv.org/pdf/2612.19034v1#page=17)

The gains also depend on the task. On PackIdenticalLunches, PLAMI completed 9/10 trials against 2/10 for the full agent alone. CoffeeSetupMug went the other way, 6/10 against 9/10. Across the five unseen combinations the full agent alone scored 84% and PLAMI 80%. [Table 12 and Fig. 8](https://arxiv.org/pdf/2612.19034v1#page=17)

### The difference between seeing a failure and fixing it

Removing only the visual summary kept the end-of-call views. Overall success fell to 74.7%, with the largest drop on unseen combinations, from 80% to 64%. The summary added $0.97 per episode. Removing direct control left the agent able to diagnose and retry, but cut overall success to 52%. Conversely, automatically ending execution when the hidden simulator check passed raised success to 93.3%. That variant gained 27 episodes and lost seven. In 24 of those 27 gains, the original agent had ended the episode because it believed the goal was probably or certainly met. A mug can appear to sit under the coffee dispenser and still miss the allowed 4 cm offset. [Table 10](https://arxiv.org/pdf/2612.19034v1#page=16) · [Appendix B.3](https://arxiv.org/pdf/2612.19034v1#page=18)

{% assign stopping = page.figures[3] %}{% include paper-figure.html figure=stopping lang="en" %}

### How far do the results carry?

| Setting and observations | Comparison | Full task success |
| --- | --- | --- |
| RoboCasa365 · MuJoCo · mobile Panda, Franka Hand, two third-person and one wrist RGB-D camera | Xiaomi-Robotics-1 alone vs. PLAMI with Opus 5.5 · 50 tasks × 10 | [53.8% → 71.4%](https://arxiv.org/pdf/2612.19034v1#page=6) |
| RoboVoLo · Isaac Sim · fixed Panda, Robotiq 2F-85, shoulder and wrist RGB-D | π0.5 alone, VoLoAgent, PLAMI · 126 tasks × 3 · both agents use Opus 4.6 | [12.6%, 41.8%, 55.6%](https://arxiv.org/pdf/2612.19034v1#page=7) |
| Authors’ tabletop suite · physical UR5, Weiss WSG50, three fixed Orbbec Femto Mega RGB-D cameras | Fine-tuned π0.5 alone vs. PLAMI with Opus 5.5 · five tasks × 10 | [6/50 → 47/50](https://arxiv.org/pdf/2612.19034v1#page=7) |

Across all 500 RoboCasa365 episodes, the combined system recovered 126 of the policy’s 231 failures and retained 85.9% of its 269 successes. PLAMI averaged 9.9 minutes and $1.77 per episode on this larger set. Both simulators pause during agent reasoning, which still counts against the 120-minute budget. Either 500 agent turns or the time limit can end a run. The [OpenRUA workspace and control example](/paper/p/2610.02459/) shows what a coding agent can do with ROS 2 and a 240-minute limit. Its published 39.4% in Table 3 comes from a different protocol. [Appendix C.1](https://arxiv.org/pdf/2612.19034v1#page=19) · [Full benchmark analysis](https://arxiv.org/pdf/2612.19034v1#page=20)

The first two RoboVoLo scores come from the earlier benchmark paper. Both agents use the same π0.5 policy trained on DROID. VoLoAgent exposes grasp and place primitives. PLAMI lets the agent choose intermediate poses. In Table 14, VoLoAgent’s 35.0% with primitives removed is a separate experiment. PLAMI’s 34.9% solved with VLA calls alone counts episodes within the full system in which the agent succeeded without taking over. That distinction matters when estimating the effect of removing a tool. [Table 14](https://arxiv.org/pdf/2612.19034v1#page=21)

### What counts as success on the UR5?

The authors fine-tuned π0.5 jointly on four tasks with 50 teleoperated demonstrations each, then froze it. The physical policy takes the full instruction, one current RGB view and seven absolute positions for the six arm joints and gripper. It outputs 50 steps of seven absolute targets at 15 Hz, about 3.3 seconds per chunk. The supervising agent can use all three calibrated cameras. It receives no contact measurements. A human scores the required steps in order. The policy-only baseline on the four familiar tasks uses task-specific step limits. PLAMI has a 20-minute limit. [Tables 7–8](https://arxiv.org/pdf/2612.19034v1#page=11) · [Appendix D](https://arxiv.org/pdf/2612.19034v1#page=23) · [Table 15](https://arxiv.org/pdf/2612.19034v1#page=24)

Of 47 successes, 15 used only VLA calls and 32 involved direct control. On the held-out drawer task the policy produced no useful motion. The agent succeeded in eight of ten trials. In trial 4 its fingers slipped off the handle, so it grasped the sides instead, opened the drawer, placed the sock and closed it. In trial 6 the drawer remained slightly open. Opening, grasping and placing earned 0.30, 0.20 and 0.20. Half the closing credit added 0.15, giving 0.85 and a failed trial. Across all ten trials the mean partial score was 95.5%. [Tables 15–16](https://arxiv.org/pdf/2612.19034v1#page=24) · [Fig. 14e](https://arxiv.org/pdf/2612.19034v1#page=25)

{% assign drawer = page.figures[4] %}{% include paper-figure.html figure=drawer lang="en" %}

Across all 50 UR5 trials, the mean was 390 seconds and $1.16 in agent inference. Reasoning took 190 seconds, policy execution 70 and direct control 122. Observation and bookkeeping took the rest. An operator approved each direct motion without supplying task feedback. The clock excludes that wait. [Table 6](https://arxiv.org/pdf/2612.19034v1#page=8) · [Table 17](https://arxiv.org/pdf/2612.19034v1#page=24)

## Further Analysis

The useful design choice is to let the agent examine evidence of a failed placement before spending another policy call that could disturb an already correct result.

**Limitation (my assessment).** [Table 10](https://arxiv.org/pdf/2612.19034v1#page=16) removes the entire visual summary, leaving open how much the gripper timestamps contribute beyond simply seeing more frames.

**Proposed check.** Keep the cameras, eight columns, call budgets and initial scenes fixed, then compare uniformly sampled frames with gripper-event sampling on the same unseen combinations. Count missed grasps detected, unnecessary retries, final success and inference cost.

### Related Papers

- [When Reasoning on Call asks an agent for help](/paper/p/2611.26341/)
- [When robot agents should write control code or delegate to a policy](/paper/p/2611.34778/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 그리퍼가 조리대 위에서 열렸다는 기록만으로는 딸기가 팬케이크 위에 올라갔는지, 옆에 떨어졌는지 알 수 없다.
- **기여.** PLAMI에서는 vision-language agent가 가중치를 고정한 vision-language-action model(VLA)에 조작을 맡기고, 언제 직접 제어할지 결정한다.
- **핵심 설계.** 실행 보고서에 손가락 간격의 변화와 policy가 멈춘 이유를 담는다. 여러 카메라의 영상을 같은 시간 순서로 배열해 그 순간 물체가 어떻게 움직였는지 확인하고, 보정한 카메라의 depth로 다시 집을 위치를 구한다.
- **검증.** RoboCasa365 15개 과제에서 같은 인식·제어 도구를 쓰는 에이전트에 policy 실행과 모니터링을 더하자 150회 중 성공한 횟수가 102회에서 120회로 늘었다. episode당 평균 에이전트 API 비용은 3.35달러에서 2.16달러로 줄었다.
- **한계.** 같은 비교에서 episode당 평균 시간은 조금 늘었다. 실물 UR5에서 직접 제어하는 동작은 매번 사람의 승인을 거쳤고, 승인 대기 시간은 측정에서 빠졌다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 같은 지시로 policy를 두 번 호출한 이유

[Fig. 3](https://arxiv.org/pdf/2612.19034v1#page=4)의 주방에서 로봇은 냉장고의 딸기를 꺼내 맞은편 조리대에 쌓아 둔 팬케이크 위에 올려야 한다. 냉장고 문이 열리자 에이전트는 딸기를 집어 옮긴 뒤 내려놓는 과정까지 한 동작으로 묶어 VLA에 맡긴다. 첫 호출이 끝났을 때 로봇은 아직 팬케이크 쪽으로 가고 있었다. 여기서 새 지시를 주면 잘 진행되던 운반을 중단할 수 있다. 에이전트는 같은 지시로 실행을 연장한다. 이때는 policy가 직전까지 본 관측 이력도 유지한다.

그림에 표시된 400번째 step을 보면 조리대 근처에서 그리퍼가 열려 있다. 딸기를 내려놓았으니 성공했을 수도 있고, 자리를 빗나갔을 수도 있다. 다른 각도에서 보니 딸기는 팬케이크 옆에 떨어졌다. 이제 같은 지시를 다시 내리는 목적이 달라진다. **재시도**는 딸기가 이미 냉장고 밖에 있는 현재 장면에서 시작한다. 재시도에서 딸기를 집지 못하자 에이전트가 그리퍼를 직접 제어한다. 딸기의 중심 위치를 측정하고 윗면이 접시보다 4 cm 높다는 것을 확인한다. 딸기를 집고 두 손가락 끝을 팬케이크 중심에서 약 2 cm 이내까지 옮긴 다음 손을 편다. 팔이 시야를 가리지 않도록 치운 뒤 여러 카메라로 딸기가 팬케이크 위에 올라간 것을 확인하고 `end_episode`를 호출한다. [실행 기록과 판정](https://arxiv.org/pdf/2612.19034v1#page=4) · [재시도 규칙](https://arxiv.org/pdf/2612.19034v1#page=15)

{% assign strawberry = page.figures[1] %}{% include paper-figure.html figure=strawberry lang="ko" %}

이때 시뮬레이터가 성공으로 채점한 시점과 에이전트가 종료한 시점이 다르다. 시뮬레이터는 episode 도중 한 번이라도 과제의 성공 조건을 충족하면 성공으로 기록한다. 에이전트는 그 결과를 볼 수 없고, 스스로 종료를 선언하면 더는 움직일 수 없다. 그림에서 점선과 녹색 실선 사이에는 이미 성공으로 채점된 뒤에도 확인에 쓴 시간이 들어 있다. 반대로 딸기가 어디에 떨어졌는지 확인하기 전에 종료하면 잘못 놓은 딸기를 다시 집을 기회도 사라진다. [부록 C.1](https://arxiv.org/pdf/2612.19034v1#page=19) · [과제 prompt](https://arxiv.org/pdf/2612.19034v1#page=27)

### 한 번의 호출이 끝나면 무엇을 알 수 있나

처음 에이전트가 받는 입력은 과제 지시문, 보정된 RGB-D 영상, 로봇이 닿을 수 있는 범위와 관절 한계, 그리퍼 모양과 카메라 구성을 적은 명세다. RoboCasa365의 이동형 Franka Panda에는 팔 바깥에서 작업을 보는 카메라 두 대와 손목 카메라 한 대가 달려 있다. 각 원본 영상은 448 × 448이고, 에이전트는 기본적으로 224 × 224 영상을 받는다. 미리 정의한 도구만 사용할 수 있고 episode마다 새 세션에서 시작한다. 한 episode 안에서는 앞서 실패한 원인을 기억한다. 대화가 길어져 이력을 요약한 뒤에는 다시 움직이기 전에 장면과 로봇 상태를 새로 읽는다. [Tables 7–8](https://arxiv.org/pdf/2612.19034v1#page=11) · [부록 A.2](https://arxiv.org/pdf/2612.19034v1#page=12)

**실행을 맡긴다.** 에이전트가 `run_policy(instruction, steps)`를 호출하면 Xiaomi-Robotics-1이 원래 쓰던 카메라와 로봇 상태를 입력받는다. RoboCasa365의 사전 학습용 데이터로 훈련한 모델을 그대로 쓴다. 팔과 그리퍼, 이동 베이스를 제어하는 명령을 16 step씩 묶은 action chunk 단위로 실행한다. 20 Hz에서 기본 상한인 448 step은 시뮬레이션 안에서 22.4초에 해당한다. 더 짧게 요청하면 마지막 chunk가 끝나는 단위까지 올림한다. 두 chunk가 연속해서 손끝과 베이스의 이동 거리 1 cm 미만, 회전 2° 미만, 손가락 간격 변화 0.5 mm 미만이라는 조건을 만족하면 일찍 제어권을 돌려준다. 이 조건은 움직임이 멎었는지 알려 준다. 다음 과제로 넘어가도 되는지는 에이전트가 별도로 판단한다. [부록 A.4](https://arxiv.org/pdf/2612.19034v1#page=14) · [Fig. 17](https://arxiv.org/pdf/2612.19034v1#page=27)

**결과를 살핀다.** 에이전트는 호출이 끝날 때까지 기다린다. 실행 보고서에는 실행한 step 수, 중단 이유, 현재 자세와 영상, 그리퍼에서 변화가 있었던 시점이 담긴다. 손가락을 닫고 움직임이 멎었을 때 간격이 5 mm를 넘으면 무언가 잡혔을 가능성이 있다고 표시한다. 닫기 명령을 유지했는데 간격이 5 mm 이하로 줄면 물체가 빠져나간 것으로 추정한다. 이때도 policy는 계속 실행된다. 손가락 사이에 무언가 걸렸어도 지시한 물체를 집었는지, 어디에 옮겼는지는 확인해야 한다. [Table 9와 그리퍼 판정 규칙](https://arxiv.org/pdf/2612.19034v1#page=14)

필요하면 `check_policy`로 직전 호출 중에 찍은 영상을 한 장으로 모아 본다. 한 행은 같은 카메라, 한 열은 같은 시점이다. 시작과 끝을 먼저 넣고 그리퍼 상태가 바뀐 장면을 고르되, 자리가 모자라면 최근 사건을 우선한다. 남은 칸은 선택한 시점 사이에서 균등하게 뽑아 채운다. 기본은 8열이고 6~12열로 조절할 수 있다. 아래 주전자 예에서 마지막 장면에는 펼친 손가락만 보인다. 여러 시점을 함께 보면 주전자를 옮길 때 손가락 간격이 1.9 cm였고, 그 뒤 언제 어디에서 손을 펼쳤는지까지 볼 수 있다. [Fig. 6](https://arxiv.org/pdf/2612.19034v1#page=13) · [영상 요약 절차](https://arxiv.org/pdf/2612.19034v1#page=15)

{% assign tools = page.figures[2] %}{% include paper-figure.html figure=tools lang="ko" %}

**실패한 동작을 복구한다.** 실패 후 재시도는 최대 두 번까지 허용한다. 관절 한계에 걸렸다면 팔을 먼저 기본 자세로 돌린다. 직접 제어로 넘어가면 카메라 이름, frame ID, 픽셀 하나나 사각 영역을 `query_depth`에 넘긴다. frame ID로 촬영 당시의 depth와 카메라 자세를 맞춘다. 한 점을 물으면 주변 5 × 5 픽셀에서 유효한 depth의 중앙값을 쓴다. 영역을 지정하면 가까운 물체와 배경을 구분하고 표면 높이도 확인할 수 있다. 에이전트는 이렇게 얻은 위치를 도구가 보고한 손끝 자세와 비교하고 `move_to`에 world frame의 절대 위치(m)와 각도(°)를 지정한다. 손가락은 `set_gripper`로 열고 닫는다. 이동할 때마다 실제 도달한 자세와 목표까지 남은 오차가 돌아온다. 이 판단 절차를 학습하기 위해 새로 도입한 loss는 없다. [도구 정의](https://arxiv.org/pdf/2612.19034v1#page=27) · [시스템 지시문](https://arxiv.org/pdf/2612.19034v1#page=26)

베이스 위치만 바로잡아도 나머지를 VLA에 다시 맡길 수 있다. LoadDishwasher에서 VLA는 컵과 그릇을 식기세척기에 넣은 뒤 냉장고로 가 버렸다. 에이전트가 직접 후진해 식기세척기 앞으로 돌아오자 VLA가 문을 닫고 에이전트가 마지막 상태를 확인했다. RoboCasa365에서 목표 달성 전에 직접 제어를 거친 성공 사례 중 36.6%는 이후 VLA를 다시 실행하던 중에 처음 성공 조건을 충족했다. [Fig. 11b](https://arxiv.org/pdf/2612.19034v1#page=22) · [부록 C.2](https://arxiv.org/pdf/2612.19034v1#page=19)

## 검증 결과

### 인식과 직접 제어에 쓰는 도구를 맞추면 얼마나 달라지나

MuJoCo에서 진행한 ablation은 단일 동작 과제 5개, 학습 때 본 동작 조합 5개, 처음 보는 조합 5개를 사용했다. 방법마다 과제별로 같은 seed 10개에서 시작했다. 에이전트를 쓰는 조건에서는 Claude Opus 5.5를 썼다. 전체 도구를 쓰는 에이전트는 depth로 거리를 재고 팔이 목표에 닿는지 확인하며 절대 좌표로 움직일 수 있다. 기본 도구를 쓰는 조건에서는 관측, 로봇 상태 조회, 상대 이동, 그리퍼 제어만 할 수 있다. 과제 분해와 실패 복구를 위한 명시적인 지침도 빠진다. [부록 B.2](https://arxiv.org/pdf/2612.19034v1#page=16)

| RoboCasa365 · 조건별 150회 | 완전 성공 | 첫 성공까지(분) | episode당 시간(분) | episode당 API 비용(달러) | 성공 1회당 API 비용(달러) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Xiaomi-Robotics-1 단독 | 62/150 (41.3%) | — | 3.4 | — | — |
| Policy 단독, 최대 두 번 재시도 | 53.3% | — | 8.3 | — | — |
| 기본 도구, 에이전트 단독 | 95/150 (63.3%) | 16.9 | 24.6 | 7.75 | 12.24 |
| 전체 도구, 에이전트 단독 | 102/150 (68.0%) | 9.2 | 10.9 | 3.35 | 4.92 |
| PLAMI | 120/150 (80.0%) | 7.7 | 11.2 | 2.16 | 2.70 |

[Table 10의 성공률과 평균](https://arxiv.org/pdf/2612.19034v1#page=16) · [Table 12의 성공 횟수](https://arxiv.org/pdf/2612.19034v1#page=17)

초록의 성공률 16.7%p 상승과 API 비용 3.6배 차이는 기본 도구를 쓴 에이전트와 비교한 값이다. 인식과 직접 제어에 쓰는 도구를 맞추면 PLAMI의 성공 횟수는 150회 중 18회 늘었고 episode당 에이전트 추론 비용은 1.19달러 줄었다. 성공률은 12%p 상승했고 비용은 약 35% 줄었다. 입력·캐시·출력 토큰에 각각 API 정가를 적용하고 추론에 쓴 토큰도 포함한다. 로컬에서 policy를 실행하고 시뮬레이션을 돌리는 비용은 빠져 있다. 성공 1회당 비용을 계산할 때는 실패에도 쓴 돈을 모두 더해 성공 횟수로 나눈다. 표의 반올림된 값으로 계산하면 PLAMI는 2.16달러 × 150 / 120 = 2.70달러다. [부록 A.6–B.1](https://arxiv.org/pdf/2612.19034v1#page=15)

첫 성공까지 걸린 시간은 성공한 episode만 골라 평균을 내므로 각 행의 계산에 들어간 시도가 다르다. episode당 평균 시간에는 실패한 시도도, 성공 조건을 처음 충족한 뒤에도 확인과 조작을 이어간 시간도 포함한다. 전체 도구를 쓰는 조건에서 policy를 더하자 평균 도구 호출은 104.8회에서 60.9회로 줄고 에이전트 추론에 쓴 시간의 비율도 74%에서 41%로 낮아졌다. 대신 PLAMI는 전체 시간의 44%를 policy 실행에 썼다. API 비용은 줄어도 평균 episode 시간은 10.9분에서 11.2분으로 소폭 늘어난 이유를 짐작할 수 있다. [Table 11](https://arxiv.org/pdf/2612.19034v1#page=17)

어떤 과제를 고르느냐에 따라 우세한 방법도 달라진다. 똑같은 도시락을 여러 개 준비하는 PackIdenticalLunches에서는 PLAMI가 10회 중 9회, 전체 도구를 쓴 에이전트 단독이 2회 성공했다. 머그잔을 추출구 아래 놓는 CoffeeSetupMug에서는 각각 6회와 9회로 순서가 뒤집혔다. 처음 보는 조합 5개만 묶어도 에이전트 단독이 84%, PLAMI가 80%였다. [Table 12와 Fig. 8](https://arxiv.org/pdf/2612.19034v1#page=17)

### 실패를 발견하는 능력과 고치는 능력

호출이 끝난 시점의 영상은 남겨 두고 시간순 영상 요약만 제거하자 전체 성공률이 74.7%로 내려갔다. 처음 보는 조합에서 80%에서 64%로 가장 크게 떨어졌다. 영상 요약을 쓰는 데 추가로 든 비용은 episode당 0.97달러였다. 직접 제어를 빼면 실패를 알아보고 재시도할 수는 있지만 전체 성공률은 52%까지 떨어졌다. 반대로 시뮬레이터의 성공 조건을 만족하는 즉시 자동으로 종료하게 하자 93.3%로 올랐다. 새로 성공한 경우가 27회, 원래 성공했다가 실패로 바뀐 경우가 7회였다. 새로 성공한 27회 중 24회는 기존 에이전트가 과제를 확실히 또는 거의 확실히 마쳤다고 보고 종료한 경우였다. 예컨대 머그잔이 커피 추출구 아래에 놓인 것처럼 보여도 중심축이 4 cm 넘게 어긋나면 실패로 채점한다. [Table 10](https://arxiv.org/pdf/2612.19034v1#page=16) · [부록 B.3](https://arxiv.org/pdf/2612.19034v1#page=18)

{% assign stopping = page.figures[3] %}{% include paper-figure.html figure=stopping lang="ko" %}

### 전체 benchmark와 다른 로봇에서는 어땠나

| 환경과 관측 | 비교 조건 | 완전 성공률 |
| --- | --- | --- |
| RoboCasa365 · MuJoCo · 이동형 Panda, Franka Hand, 외부 시점 두 곳과 손목의 RGB-D | Xiaomi-Robotics-1 단독과 Opus 5.5를 쓴 PLAMI · 50개 과제 × 10회 | [53.8% → 71.4%](https://arxiv.org/pdf/2612.19034v1#page=6) |
| RoboVoLo · Isaac Sim · 고정형 Panda, Robotiq 2F-85, 어깨와 손목의 RGB-D | π0.5 단독, VoLoAgent, PLAMI · 126개 과제 × 3회 · 두 에이전트는 Opus 4.6 사용 | [12.6%, 41.8%, 55.6%](https://arxiv.org/pdf/2612.19034v1#page=7) |
| 저자들의 실물 tabletop 과제 · UR5, Weiss WSG50, 고정식 Orbbec Femto Mega RGB-D 세 대 | fine-tuning한 π0.5 단독과 Opus 5.5를 쓴 PLAMI · 5개 과제 × 10회 | [6/50 → 47/50](https://arxiv.org/pdf/2612.19034v1#page=7) |

RoboCasa365 전체 500회를 보면 PLAMI는 policy가 혼자 실패했던 231회 중 126회를 성공으로 바꿨다. 반대로 policy 단독으로 성공했던 269회 중에는 85.9%만 성공을 유지했다. 전체 과제에서 PLAMI가 episode당 쓴 평균 시간과 비용은 9.9분과 1.77달러였다. 두 시뮬레이터 모두 에이전트가 추론하는 동안 물리 시뮬레이션은 멈추며, 그 시간도 120분 제한에 들어간다. 120분이 지나기 전에 에이전트가 500턴을 써도 종료한다. [OpenRUA의 작업 공간과 제어 사례](/paper/p/2610.02459/)를 보면 에이전트가 ROS 2를 통해 직접 제어 코드를 작성할 수 있고 제한 시간은 240분이다. Table 3에 인용한 OpenRUA의 39.4%는 이렇게 실행 조건이 다른 실험에서 나온 수치다. [부록 C.1](https://arxiv.org/pdf/2612.19034v1#page=19) · [전체 과제 분석](https://arxiv.org/pdf/2612.19034v1#page=20)

RoboVoLo 행의 앞 두 결과는 기존 benchmark 논문에서 가져왔다. 두 에이전트 모두 DROID로 학습한 같은 π0.5를 쓴다. VoLoAgent는 미리 정한 집기와 놓기 동작을 호출하고, PLAMI에서는 에이전트가 중간 자세까지 고를 수 있다. Table 14에서 VoLoAgent의 35.0%는 두 동작을 제거하고 따로 실험한 결과다. PLAMI의 34.9%는 전체 시스템을 그대로 실행했을 때 에이전트가 직접 제어하지 않고 VLA 호출만으로 성공한 episode가 전체에서 차지한 비율이다. 도구를 없애면 성공률이 얼마나 떨어질지 추정할 때 이 둘을 구분해야 한다. [Table 14](https://arxiv.org/pdf/2612.19034v1#page=21)

### 실물 UR5에서 성공으로 인정한 조건

저자들은 네 과제에서 원격 조작 시연을 50개씩 수집해 π0.5를 함께 fine-tuning한 뒤 가중치를 고정했다. 실물 policy에는 과제 지시문 전체와 현재 시점의 RGB 영상 한 장, 팔 관절 여섯 개와 그리퍼의 절대 위치를 담은 7차원 상태가 들어간다. 출력은 7차원 절대 목표 위치 50 step으로, 15 Hz에서 한 chunk가 약 3.3초다. 상위 에이전트는 보정된 카메라 세 대를 모두 쓸 수 있다. 접촉 측정값은 제공하지 않는다. 사람이 각 단계를 지정한 순서대로 마쳤는지 채점했다. Policy 단독에는 학습 때 본 네 과제에 각각 다른 step 상한을, PLAMI에는 20분 제한을 적용했다. [Tables 7–8](https://arxiv.org/pdf/2612.19034v1#page=11) · [부록 D](https://arxiv.org/pdf/2612.19034v1#page=23) · [Table 15](https://arxiv.org/pdf/2612.19034v1#page=24)

성공한 47회 중 15회는 VLA 호출만으로 끝났고 32회는 직접 제어를 거쳤다. Fine-tuning에서 제외한 서랍 과제에서는 policy가 유효한 동작을 만들지 못했다. 에이전트는 10회 중 8회 성공했다. 4회차에는 손잡이가 손가락 사이에서 미끄러지자 잡는 방향을 바꿔 양옆에서 손잡이를 집었다. 그 뒤 서랍을 열고 양말을 넣어 닫았다. 6회차에는 서랍이 조금 열린 채로 끝났다. 열기 0.30점, 양말 집기 0.20점, 넣기 0.20점까지 받았지만 닫기는 배점의 절반인 0.15점만 받아 합계 0.85점으로 실패했다. 이 과제 10회의 평균 부분 점수는 95.5%였다. [Tables 15–16](https://arxiv.org/pdf/2612.19034v1#page=24) · [Fig. 14e](https://arxiv.org/pdf/2612.19034v1#page=25)

{% assign drawer = page.figures[4] %}{% include paper-figure.html figure=drawer lang="ko" %}

UR5 전체 50회의 평균 실행 시간은 390초, 에이전트 추론 비용은 1.16달러였다. 추론에 190초, policy 실행에 70초, 직접 제어에 122초를 썼다. 나머지는 관측과 기록에 걸린 시간이다. 작업자는 직접 제어하는 동작마다 실행을 승인했고 과제의 정답이나 진척도는 알려 주지 않았다. 승인을 기다린 시간은 측정에서 제외했다. [Table 6](https://arxiv.org/pdf/2612.19034v1#page=8) · [Table 17](https://arxiv.org/pdf/2612.19034v1#page=24)

## 추가 분석

물체를 잘 놓고도 policy를 다시 불러 제자리를 벗어나는 일을 막으려면 재시도 전에 배치가 잘못됐다는 근거부터 확인하는 설계를 적용해 볼 만하다.

**한계(필자의 판단).** [Table 10](https://arxiv.org/pdf/2612.19034v1#page=16)에서는 영상 요약 전체를 제거했기 때문에 여러 시점을 더 보여 준 효과와 그리퍼가 움직인 시점을 골라 보여 준 효과를 분리하기 어렵다.

**확인 제안.** 처음 보는 동작 조합에서 카메라, 8열 구성, 호출 예산과 초기 장면을 맞춘 뒤 균등하게 고른 프레임과 그리퍼 상태 변화에 맞춰 고른 프레임을 비교한다. 집기 실패를 발견한 횟수와 불필요한 재시도, 최종 성공률과 추론 비용을 함께 측정한다.

### 관련 논문

- [Reasoning on Call이 에이전트에게 도움을 요청하는 시점](/paper/p/2611.26341/)
- [로봇 에이전트가 직접 제어 코드를 쓸 때와 정책에 맡길 때의 차이](/paper/p/2611.34778/)
