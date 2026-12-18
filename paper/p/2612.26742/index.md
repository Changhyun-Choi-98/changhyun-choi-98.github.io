---
layout: paper-brief
nav_exclude: true
section: paper
title: "Can Astra Guide a VLA to Solve RoboMME? A Self-Evolving Harness for Memory-Dependent Manipulation"
description: "How often should Astra check a VLA on RoboMME? Delegation cut mean time by 44.3% on nine shared StopCube successes and missed one of ten trials."
paper_id: "arxiv:2612.26742"
permalink: /paper/p/2612.26742/
comment_id: "paper-2612.26742"
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: ["Xingping Chen", "Zihao Mo", "Yimin Chen", "Yu Lu", "Zhanghui Kuang", "Guanbin Li"]
affiliations: ["Sun Yat-sen University", "TengenX"]
venue: "Technical report · arXiv (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.26742v1
aliases: ["Astra–VLA Harness", "GPT-6 Astra", "RoboMME", "GroundSG", "PickXtimes", "StopCube"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.26742v1
  - label: Project and demos
    url: https://legend717.github.io/astra-guide-vla-website/
  - label: Technical report
    url: https://legend717.github.io/astra-guide-vla-website/report/
  - label: RoboMME benchmark
    url: https://proceedings.mlr.press/v306/dai26c.html
summary: "Astra lets a frozen VLA take several action chunks between reviews and revises the interval after seeing what went wrong. On StopCube, delegation cut mean time by 44.3% on the nine seeds both policies solved, but succeeded in nine of ten trials compared with ten for review after every chunk."
summary_ko: "Astra는 VLA의 가중치를 고정한 채 여러 action chunk를 한 번에 맡기고, 실행 기록을 보고 다음 시행의 검토 간격을 조정한다. StopCube에서 두 방식이 모두 성공한 시드 9개의 평균 완료 시간은 44.3% 줄었지만, 전체 10회 중 성공은 매번 검토할 때 10회, 위임할 때 9회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.method, contribution.system, artifact.controller, object.partial-observability, scenario.multi-stage, scenario.long-horizon]
featured_tags: [agent.episodic-memory, execution.event-triggered-control, lineage.pi0-5-based, system.hierarchical-policy, metric.simulation-success-rate]
conditions:
  - label: "GPT-6 Astra · history queries, review of predicted motion and direct intervention"
    source: "§§3.1–3.4, Fig. 2, Appendix A, Table 4"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, system.hierarchical-policy, agent.subgoal-planning, agent.episodic-memory, agent.failure-recovery, agent.replanning, agent.tool-use, role.planner, role.verifier, role.controller, mechanism.retrieval, modality.language, cameraview.multi-view, evalenv.simulation, action.cartesian-pose, action.gripper-command, frame.world-frame, execution.event-triggered-control, execution.closed-loop, access.api-access]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.planner-input, use.controller-feedback]
  - label: "RoboMME · frozen GroundSG checkpoint 79,999 and Astra · 16 tasks × 50 episodes"
    source: "§§3.1–3.3, 4, Tables 1, 2, 4–6 and RoboMME [6] §3.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, role.executor, system.hierarchical-policy, agent.episodic-memory, trainstage.test-time-adaptation, evalenv.simulation, evalcoverage.multi-task-evaluation, scenario.tabletop, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, action.gripper-command, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, task.pick-and-place, task.insertion, task.button-pressing, task.grasping, task.tool-use, object.occlusion, metric.success-rate, metric.intervention-rate, goal.compute-efficiency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Initial review intervals from durations in the RoboMME training demonstrations"
    source: "§3.3, Appendix C, Eq. 3 and RoboMME [6] §3.2"
    tags: [methodrole.proposed-method, datasource.robot-demonstrations, datasource.simulation-data, dataunit.trajectory, dataunit.episode, resourcerole.training-source, collectionmethod.scripted-collection]
  - label: "RoboMME · published direct Astra waypoint control"
    source: "§2, Table 1, Fig. 3 and authors’ project results"
    tags: [methodrole.baseline, family.vlm, role.controller, evalenv.simulation, action.cartesian-pose, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · published three-tier Astra planner, Qwen3-VL-4B monitor and π0.5 executor"
    source: "§2 and Table 1"
    tags: [methodrole.baseline, family.vlm, family.vla, modelname.qwen3-vl, modelname.pi0-5, trainstage.fine-tuning, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboMME · published GroundSG with QwenVL or Gemini subgoal predictors"
    source: "§4, Table 1, Fig. 3 and RoboMME [6] model suite"
    tags: [methodrole.baseline, family.vla, family.vlm, modelname.pi0-5, evalenv.simulation, metric.success-rate]
  - label: "RoboMME · published GroundSG reference with oracle subgoals"
    source: "§4, Table 1 and Fig. 3"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, origin.privileged, metric.success-rate]
  - label: "StopCube · review after every VLA chunk, fixed experience, ten paired seeds"
    source: "§§4–5.2, Tables 3–4 and Appendix I"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, family.vlm, evalenv.simulation, task.button-pressing, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, probe.matched-baseline, metric.success-rate, metric.latency]
  - label: "StopCube · delegation with identical experience and no updates, same ten seeds"
    source: "§§4–5.2, Tables 3–4 and Appendix I"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, family.vlm, adapt.frozen-backbone, evalenv.simulation, task.button-pressing, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, probe.controlled-ablation, metric.success-rate, metric.latency]
  - label: "PickXtimes and VideoPlaceButton · execution advice and historical interpretation"
    source: "§5.3, Figs. 4–6, Appendix G"
    tags: [methodrole.proposed-method, evalenv.simulation, trainstage.test-time-adaptation, execution.event-triggered-control, protocol.qualitative-demo, task.button-pressing, task.pick-and-place]
  - label: "RoboMME · manual attribution of 23 failures"
    source: "§5.4, Fig. 7 and Appendix H"
    tags: [evalenv.simulation, probe.error-analysis]
  - label: "StopCube, VideoUnmaskSwap, VideoRepick and InsertPeg · chosen successful episodes"
    source: "Authors’ project demos"
    tags: [evalenv.simulation, protocol.qualitative-demo, release.demo-video]
figures:
  - image: /paper/p/2612.26742/images/astra-control.webp
    alt:
      en: "Astra sends a target, step budget and monitors to the VLA, with a separate path for direct control and another for revising experience."
      ko: "Astra가 VLA에 목표와 step 한도, monitor를 전달하는 경로와 직접 제어, 경험 수정 경로."
    caption:
      en: "Follow the blue return arrow from the environment. The VLA gets fresh observations even when Astra waits. The dashed orange path carries the outcome into advice for a later episode."
      ko: "환경에서 돌아오는 파란 화살표를 따라가면 Astra가 기다리는 동안에도 VLA가 새 관측을 받는 것을 볼 수 있다. 주황색 점선은 실행 결과를 다음 episode의 지침에 반영하는 경로다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.26742v1#page=4
  - image: /paper/p/2612.26742/images/button-budget.webp
    alt:
      en: "Front views of the button and gripper in PickXtimes episodes 0, 1 and 2."
      ko: "PickXtimes의 episode 0, 1, 2에서 버튼과 그리퍼를 본 정면 영상."
    caption:
      en: "Each panel comes from a different episode. The middle run used all 90 steps without a monitor signal. The right panel shows the next run at its new 60-step review."
      ko: "세 장은 서로 다른 episode에서 왔다. 가운데에서는 monitor가 반응하지 않아 90 step을 모두 썼다. 오른쪽은 다음 시행에서 60 step 만에 검토한 장면이다."
    locator: "Fig. 4 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.26742v1#page=10
  - image: /paper/p/2612.26742/images/button-and-swap.webp
    alt:
      en: "Two pairs of frames show a button press in PickXtimes and a late switch of target rings in VideoPlaceButton."
      ko: "PickXtimes의 버튼 누르기와 VideoPlaceButton에서 뒤늦게 고리 위치가 바뀐 장면을 두 프레임씩 비교한 그림."
    caption:
      en: "The left pair spans 13 more actions from review to success. Astra examined the right pair only after the episode failed, when the shifted rings could explain a wrong choice."
      ko: "왼쪽 두 장은 검토부터 성공까지 13 step 차이다. 오른쪽 두 장은 실패한 뒤에야 다시 본 장면으로, 두 고리의 위치가 바뀐 순간을 보여 준다."
    locator: "Fig. 6 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.26742v1#page=18
  - image: /paper/p/2612.26742/images/failed-recoveries.webp
    alt:
      en: "Three sequences show a lost ring, an incomplete button press and a peg that never enters the box."
      ko: "목표 고리를 놓친 경우, 버튼을 끝까지 누르지 못한 경우, peg를 상자에 삽입하지 못한 경우의 진행 과정."
    caption:
      en: "Read each row left to right. The middle frame in the first row became evidence in hindsight. In the last row a monitor raised an alert during execution, yet the later alignment attempts still failed."
      ko: "각 행을 왼쪽부터 읽는다. 첫 행 가운데 장면은 사후 검토에서 확인했다. 마지막 행에서는 실행 중에 monitor가 검토를 요청했지만 이후에도 정렬에 실패했다."
    locator: "Fig. 7 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.26742v1#page=19
---

## At a Glance

- **Problem.** A gripper hovering above a button may be stuck or waiting for a moving cube to reach its target. Calling a large vision-language model after every short motion is expensive, but waiting too long can cost the episode.
- **Contribution.** GPT-6 Astra chooses the next target, decides how long the GroundSG vision-language-action model (VLA) may work on it, and can take over the arm.
- **Novelty.** A step limit sets the next review. Robot-state monitors can bring it forward. Astra uses the evidence from one episode to revise those choices for the next, with the VLA weights fixed.
- **Evidence.** The system completed 777 of 800 simulated RoboMME episodes. In a separate StopCube test, delegation cut mean completion time by 44.3% on the nine seeds both policies solved.
- **Limitation.** Review after every chunk succeeded ten times out of ten. Delegation succeeded nine times. The time comparison leaves out that extra failure.

{% assign control = page.figures[0] %}{% include paper-figure.html figure=control lang="en" %}

## Mechanism

A cube is sitting on its target. Should the robot pick it up again or press the stop button? In **PickXtimes**, the answer depends on how many valid lifts and placements the robot has already made. The same view can recur after each one. A wrong cube, an early press or one repetition too many ends the episode in failure. Even after the count is right, a gripper can spend a long time moving around the button without pressing it. [RoboMME task rules, Appendix E.2](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=41)

The authors give the first decision to Astra and most of the motion to **GroundSG**, a π₀.₅ policy trained to follow a subgoal tied to a point in the image. The software connecting them, the **harness**, keeps camera history, passes instructions, limits how many actions can run and records the result. Its design lets the robot look again more often than Astra has to think again. [§3.1 and Fig. 2](https://arxiv.org/pdf/2612.26742v1#page=4)

### What each model sees at a review

The original RoboMME benchmark simulates a 7-DoF Franka Panda arm and gripper at a table in ManiSkill. A front camera and a wrist camera each supply a 256 × 256 RGB image. The environment also reports the joints, end-effector pose and gripper state. In this study, GPT-6 Astra runs at high reasoning effort with a limit of 80 calls per episode. It can ask for up to eight evenly spaced frames including both ends of an interval, then narrow the interval or open a single frame. It keeps interpretations, doubts and frame references in episode notes. Hidden object poses and the simulator’s correct subgoal are unavailable. [RoboMME §3.2](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=4) · [Table 4](https://arxiv.org/pdf/2612.26742v1#page=14)

To specify a grasp in InsertPeg, for example, Astra identifies the end of the peg used in a demonstration and marks its current location. A **grounded subgoal** fills a task template with that attribute and a pixel location. For a front image of height H and width W, the harness scales the normalized row and column from 0–1,000 by H/1,000 and W/1,000, rounds down and caps each at the last valid pixel. It checks the number of points, their bounds and the allowed attributes. Astra can inspect the marks on the image before committing. [§3.2](https://arxiv.org/pdf/2612.26742v1#page=5) · [Appendix C, Eq. 2](https://arxiv.org/pdf/2612.26742v1#page=15)

GroundSG receives the task and grounded instructions with the latest observations. Before an execution review, it proposes an action sequence. Forward kinematics converts that proposal into a forecast of where the gripper would move. Astra sees this forecast alongside the current images and robot state. It can approve one short sequence, called an **action chunk**, or authorize several chunks. To correct a motion itself, it can send a world-frame end-effector target and gripper command directly. After a correction or a change of subgoal, GroundSG predicts again from the new observation. [§§3.1–3.3](https://arxiv.org/pdf/2612.26742v1#page=4)

One implementation detail deserves care. The benchmark’s training configuration lists a horizon of 20 joint-space actions, each with seven joint targets and a gripper value, and omits proprioception from training inputs. According to the Astra report, the harness passes the robot state at runtime and releases at most 16 actions from each prediction. The report leaves open how the checkpoint uses the state internally. [RoboMME Table 6](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=24) · [Astra §3.2 and Eq. 1](https://arxiv.org/pdf/2612.26742v1#page=5)

### When to ask Astra again

The first estimate comes from the demonstrations used to train GroundSG. The harness deduplicates records by task, episode and timestep, joins consecutive records with the same subgoal and estimates segment lengths from timestep differences. For each subgoal it takes the 25th percentile, rounds down to a multiple of ten and caps the recommendation at 200 steps. A value below 30 suggests close supervision. Astra can delegate 30 to 200 steps in increments of ten. Choosing the lower quartile gives Astra an early opportunity to see whether a stage has ended. [Appendix C, Eq. 3](https://arxiv.org/pdf/2612.26742v1#page=15)

The **budget** counts executed actions. A chunk may use the smallest of 16, the number of available predictions and the remaining budget. If the robot stops early, only actions actually sent count. Between chunks the VLA reads fresh observations. If the budget runs out and the environment is still active, Astra reviews progress. It can extend the same subgoal, switch targets after checking history, supervise chunk by chunk or take over. Official environment feedback determines success. [§3.3, Eq. 1](https://arxiv.org/pdf/2612.26742v1#page=5)

Astra can also select an early warning for this interval. One monitor stops before a gripper command switches. Another looks for a measured width change of at least 5 mm from the start, sustained in the same direction across two samples. A direction check compares predicted or measured motion against 20 mm along a selected signed world axis. Each signal asks Astra to inspect the scene. A separate test for a stationary gripper explains what happened at the PickXtimes button. [Appendix A](https://arxiv.org/pdf/2612.26742v1#page=14)

### Why hovering escaped the monitor

1. **Episode 0.** Reviewing frame 689 after execution, Astra saw the gripper lingering above the button. It added a stationary-motion check to the existing 90-step recommendation. Across 32 executed steps the largest separation between positions had to stay within 2 mm, and the orientation spread within 2°. [Fig. 4](https://arxiv.org/pdf/2612.26742v1#page=10)
2. **Episode 1.** Even the quietest 32-step window spanned 26.9 mm. The gripper could make little progress on the press while moving far enough to keep the monitor silent. GroundSG used all 90 steps. Astra kept the monitor, shortened the first review interval to 60 steps and recommended checks at most 16 steps apart during contact or recovery. [§5.3](https://arxiv.org/pdf/2612.26742v1#page=9)
3. **Episode 2.** GroundSG ran chunks of 16, 16, 16 and 12 steps. The 60-step budget brought Astra back at frame 288. Astra allowed one more chunk, and RoboMME reported success 13 steps later at frame 301. Those last 13 steps establish when this run finished. They do not tell us how long the same run would have taken under the old rule. [Fig. 6a](https://arxiv.org/pdf/2612.26742v1#page=18)

{% assign budget = page.figures[1] %}{% include paper-figure.html figure=budget lang="en" %}

### What survives a reset

At the end of an episode, the same Astra session can compare its notes, chosen budgets, actual step counts and review triggers with the official outcome. An entry records advice, its conditions and supporting frames. The harness checks scope, frame indices, monitor settings and any reference to a superseded entry. Old versions remain on record while later episodes consult the revised advice. This is the update behind “self-evolving.” The evaluation uses the official GroundSG checkpoint at training step 79,999 throughout, with no new loss or weight update. [§3.4](https://arxiv.org/pdf/2612.26742v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.26742v1#page=16)

In **VideoPlaceButton**, the instruction asks which ring received a cube just before or just after a button press in a video. After episode 3 failed, frames 679 and 700 revealed a late swap. Astra recorded advice to track the rings as they moved, but assumed a question about the last placement before the press. Episode 4 asked for the first placement after it. Astra retained the tracking rule and made the choice of placement depend on the wording. In episode 10 it read a last-before instruction, checked the relevant frames and chose the topmost ring. GroundSG finished in 54 of the 80 authorized steps. [Fig. 5 and §5.3](https://arxiv.org/pdf/2612.26742v1#page=9) · [RoboMME task example](https://robomme.github.io/)

{% assign frames = page.figures[2] %}{% include paper-figure.html figure=frames lang="en" %}

## Evidence

### What changed over 800 episodes?

Each of 16 simulated RoboMME tasks contributed 50 official test episodes. Astra could revise experience after a success or a failure on the first five per task, then only after failures on the remaining 45. All 50 counted. Global advice was shared, while autonomous updates were task-specific and took effect between episodes. The authors also clarified the left–right convention after the first RouteStick error. That global note, which fixes directions to the initial wrist view or robot orientation, sits outside the 43 recorded additions and revisions. [§4](https://arxiv.org/pdf/2612.26742v1#page=6) · [Appendix H](https://arxiv.org/pdf/2612.26742v1#page=18)

| RoboMME simulation | What controlled the arm | Success rate |
| --- | --- | --- |
| This study, front and wrist RGB plus state | Astra supervising GroundSG, with direct corrections | **777/800 (97.1%)** |
| Published direct Astra | Astra generated Cartesian waypoints from visual history | 92.1% |
| Published three-tier Astra | Astra planned, Qwen3-VL-4B monitored and a fine-tuned π₀.₅ acted | 79.1% |
| Published GroundSG references | QwenVL, Gemini or the simulator supplied the subgoals | 32.7%, 11.6% and 84.1%, respectively |

The 5.0 percentage point lead over direct Astra includes a large change on StopCube (54% to 96%) and a reversal on VideoPlaceOrder (98% to 90%). These published systems differ in training, history access and recovery options. Even the oracle reference supplies the right subgoal while leaving motion to the learned controller. The ranking cannot isolate the benefit of rewriting advice. [Table 1 and Fig. 3](https://arxiv.org/pdf/2612.26742v1#page=7) · [Authors’ task results](https://legend717.github.io/astra-guide-vla-website/#results)

Of the 800 episodes, 37 led to an update. Seven of its 43 changes revised existing advice. Later decisions cited 38 of the 43 entries across 468 episodes. For comparison, [SEEK’s evaluation on new layouts](/paper/p/2611.33915/) starts each test episode from a copy of the same saved procedures and discards changes afterward. Here one scored episode can change the next episode’s starting advice. [§5.3](https://arxiv.org/pdf/2612.26742v1#page=8)

### How much control continued automatically?

Of 259,472 control steps, 142,516 (54.93%) came from a second or later VLA chunk inside an authorized interval. The first chunk on a new subgoal counted as entry (17.23%). The first after a review of the same subgoal counted separately (22.93%). Direct intervention took the remaining 4.91% of steps but occurred in 33.5% of episodes. Thus a small share of motion can still matter on many trials. The automatic share fell to 22.30% on RouteStick, with its short directional moves, and rose to 75.36% on VideoPlaceButton. [Table 2](https://arxiv.org/pdf/2612.26742v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.26742v1#page=15) · [Table 6](https://arxiv.org/pdf/2612.26742v1#page=16)

The stationary monitor was selected for 49 of 50 PickXtimes stopping intervals and never fired. Across all tasks it fired zero times in 120 selections. All 28 direction alerts came from predicted motion. These counts tell us what led to a review. Estimating detection accuracy would also require labels for missed events and unnecessary alerts. [Table 8](https://arxiv.org/pdf/2612.26742v1#page=17)

### How much time did delegation save on StopCube?

In StopCube, a cube repeatedly crosses a target. The gripper must wait above the button and press while the cube overlaps the target on the requested crossing. Pressing one crossing too early fails even if the cube stops in exactly the right place. Hovering is useful here. In the benchmark runs Astra selected a direction monitor during 56 of 85 waiting intervals and no optional monitor during any of 51 button preparation intervals. [RoboMME Appendix E.4](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=43) · [Appendix F](https://arxiv.org/pdf/2612.26742v1#page=17)

For ten matched simulation seeds, both policies received the same saved experience for each seed. The authors disabled updates, alternated which policy ran first and kept the history tools, recovery options and 1,000-step cap fixed. An A100 ran GroundSG and a remote API served Astra. Time includes inference, history queries, motion and waiting from environment readiness to the end of execution. Startup and post-episode review are excluded. [§4](https://arxiv.org/pdf/2612.26742v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.26742v1#page=14) · [Appendix E](https://arxiv.org/pdf/2612.26742v1#page=16)

| StopCube · [Table 3](https://arxiv.org/pdf/2612.26742v1#page=8) | Review every chunk | Delegate |
| --- | ---: | ---: |
| Successes on all ten seeds | 10/10 | 9/10 |
| Mean time across each policy’s successes | 512.0 s | 285.6 s |
| Mean time on nine shared successes | 513.2 s | 285.6 s |
| Total control steps on all ten seeds | 2,021 | 2,010 |
| Total input tokens including cache, all ten | 30.63 million | 12.05 million |
| Uncached input tokens, all ten | 2.22 million | 1.19 million |

On the nine seeds both policies solved, delegation was faster every time. Mean completion time fell from 513.2 to 285.6 seconds, a saving of 227.6 seconds or 44.3%. The remaining seed contributes to the success and token counts but drops out of that time comparison. The observed success rate fell by 10 percentage points in this small sample. Across ten runs the robot executed just 11 fewer steps while input volume fell by 60.7%, consistent with savings from fewer Astra reviews. The first pair had an unusual difference in VLA inference time (35.5 versus 2.3 seconds). Removing it still left a 43.0% reduction across eight shared successes. [Appendix I](https://arxiv.org/pdf/2612.26742v1#page=19)

The robot’s 20 Hz rate describes simulated control. Sixty steps span three simulated seconds. Measured end to end, the 777 successful episodes across all tasks took 513.7 seconds each on average. The [authors’ videos](https://legend717.github.io/astra-guide-vla-website/#demos) play back observations without the pauses for inference. A viewer cannot infer the time saved from playback speed. [Appendix C](https://arxiv.org/pdf/2612.26742v1#page=15) · [Table 7](https://arxiv.org/pdf/2612.26742v1#page=17)

### Where a review still came too late

The authors assigned each of 23 failures one primary cause. Eight involved interpreting history, one grounding a subgoal, nine executing a motion and five reviewing or recovering. In VideoPlaceOrder episode 11, the target was at the lower right in frame 491. A later swap was visible at frame 740, inspected in hindsight. The robot chose the old location in frame 1012. In InsertPeg episode 0 the direction monitor did call for review, yet repeated alignment attempts failed by frame 723. Detecting a deviation and being able to correct it are separate capabilities. [§5.4](https://arxiv.org/pdf/2612.26742v1#page=9) · [Fig. 7](https://arxiv.org/pdf/2612.26742v1#page=19)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="en" %}

## Further Analysis

I would keep the step limit independent of the motion monitor. The PickXtimes trace shows why a controller can stay active while the task stalls.

**Limitation (my reading).** The [paired test](https://arxiv.org/pdf/2612.26742v1#page=8) fixes experience, so it measures what changes with review frequency and leaves the value of accumulated advice open.

**Proposed check.** Freeze two stores after a common development phase, one with the initial duration estimates alone and one with revised advice, then compare success within a fixed wall-clock deadline on the same fresh seeds, counting every trial.

### Related Papers

- [When Reasoning on Call asks an agent for help](/paper/p/2611.26341/)
- [When robot agents should write control code or delegate to a policy](/paper/p/2611.34778/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 그리퍼가 버튼 위에 머물러 있다. 누르지 못해 맴도는 걸까, 움직이는 큐브가 목표에 닿기를 기다리는 걸까? 짧은 동작마다 대형 vision-language model을 부르면 비싸고, 너무 오래 기다리면 고칠 기회를 놓친다.
- **기여.** GPT-6 Astra가 다음 목표를 고르고, vision-language-action model(VLA)인 GroundSG에 얼마 동안 동작을 맡길지 정한다. 필요하면 직접 팔을 제어한다.
- **Novelty.** Step 한도로 다음 검토 시점을 정하고 로봇 상태를 감시하는 monitor로 검토를 앞당긴다. VLA 가중치는 고정한 채 실행 기록을 근거로 다음 시행에 쓸 지침을 고친다.
- **검증.** RoboMME 시뮬레이션 800회 중 777회에 성공했다. 별도 StopCube 실험에서 두 방식이 모두 성공한 시드 9개를 비교하면 여러 동작을 묶어 위임할 때 평균 완료 시간이 44.3% 줄었다.
- **한계.** 매 action chunk를 검토하면 10회 모두 성공했고 위임하면 9회 성공했다. 시간 비교에서는 위임했을 때 실패한 1회가 빠졌다.

{% assign control = page.figures[0] %}{% include paper-figure.html figure=control lang="ko" %}

## 작동 원리

목표 지점에 큐브가 놓여 있다. 로봇은 큐브를 한 번 더 집어야 할까, 이제 종료 버튼을 눌러야 할까? **PickXtimes**에서는 큐브를 제대로 들어 올렸다가 내려놓은 횟수에 따라 답이 달라진다. 한 차례 놓을 때마다 같은 장면이 반복될 수 있다. 다른 큐브를 집거나, 버튼을 일찍 누르거나, 정해진 횟수보다 한 번이라도 더 집으면 바로 실패한다. 횟수를 정확히 셌어도 그리퍼가 버튼 근처에서 맴돌며 시간을 보낼 수 있다. [RoboMME 과제 규칙, 부록 E.2](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=41)

저자들은 다음에 할 일을 Astra가 판단하고, 실제 동작의 대부분은 **GroundSG**가 맡도록 했다. GroundSG는 영상 속 한 지점을 지정한 하위 목표에 따라 움직이도록 학습한 π₀.₅ policy다. 두 모델을 잇는 소프트웨어를 **harness**라고 부른다. 카메라 영상을 보관하고, 지시를 전달하고, 실행할 동작 수를 제한하고, 그 결과를 기록한다. 덕분에 Astra가 한 번 판단한 뒤에도 로봇은 장면을 여러 번 새로 보며 움직일 수 있다. [§3.1과 Fig. 2](https://arxiv.org/pdf/2612.26742v1#page=4)

### 검토할 때 두 모델은 각각 무엇을 보나

RoboMME 원 논문에 따르면 이 환경은 ManiSkill에서 탁자 앞의 7자유도 Franka Panda 팔과 그리퍼를 시뮬레이션한다. 정면과 손목 카메라에서 각각 256 × 256 RGB 영상을 받고 환경에서 관절 위치, 팔 끝의 위치와 방향, 그리퍼 상태를 읽는다. 이번 연구는 GPT-6 Astra의 reasoning effort를 high로 두고 episode당 호출 횟수를 80회로 제한했다. Astra는 과거 구간의 양 끝을 포함해 일정한 간격으로 최대 8프레임을 받아 본다. 더 살펴볼 부분이 있으면 구간을 좁히거나 한 프레임을 따로 열어 본다. 무엇을 봤고 무엇이 불확실한지, 근거가 몇 번째 프레임인지 episode별 메모에 남긴다. 가려진 물체의 실제 위치나 시뮬레이터가 아는 정답 하위 목표는 주어지지 않는다. [RoboMME §3.2](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=4) · [Table 4](https://arxiv.org/pdf/2612.26742v1#page=14)

예를 들어 InsertPeg에서 Astra는 시연자가 peg의 어느 쪽 끝을 잡았는지 확인하고 그 끝이 지금 어디에 있는지 표시한다. 이렇게 과제별 지시문에 물체의 속성과 픽셀 위치를 채운 것이 **grounded subgoal**이다. 정면 영상의 높이가 H, 너비가 W라면 0부터 1,000 사이로 정규화한 행과 열 좌표에 각각 H/1,000과 W/1,000을 곱한다. 소수점 이하는 버리고 마지막 픽셀을 상한으로 둔다. Harness는 점의 개수와 좌표 범위, 해당 지시문에서 허용하는 속성까지 확인한다. Astra는 영상에 점을 겹쳐 보고 하위 목표를 확정할 수 있다. [§3.2](https://arxiv.org/pdf/2612.26742v1#page=5) · [부록 C, 식 2](https://arxiv.org/pdf/2612.26742v1#page=15)

GroundSG는 원래 과제와 하위 목표, 최신 관측을 받아 다음 동작들을 예측한다. 실행 도중 검토할 때는 먼저 이 예측에 순기구학을 적용해 그리퍼가 어디로 움직일지 계산한다. Astra는 예상 경로를 현재 영상과 로봇 상태에 비춰 본다. 짧은 동작열인 **action chunk** 하나를 승인할 수도, 여러 chunk를 연달아 맡길 수도 있다. 직접 고칠 때는 world frame에서 팔 끝의 목표를 지정하고 그리퍼 명령을 보낸다. Astra가 개입했거나 하위 목표를 바꿨다면 GroundSG는 바뀐 장면을 보고 다시 예측한다. [§§3.1–3.3](https://arxiv.org/pdf/2612.26742v1#page=4)

구현할 때는 원래 모델의 학습 설정과 이 시스템의 실행 설정을 구분해야 한다. RoboMME의 학습 설정표에서 한 번에 예측하는 길이는 20 step이다. 한 step은 7개 관절의 목표와 그리퍼 값으로 구성하며 학습 입력에서 로봇의 고유감각 정보(proprioception)는 제외했다. Astra 논문은 실행 시 로봇 상태를 전달하고 한 번의 예측에서 최대 16 step만 실행한다고 설명한다. 전달받은 상태를 checkpoint 내부에서 어떻게 쓰는지는 이 설명만으로 확인하기 어렵다. [RoboMME Table 6](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=24) · [Astra §3.2와 식 1](https://arxiv.org/pdf/2612.26742v1#page=5)

### 언제 Astra를 다시 부를까

첫 검토 시점은 GroundSG를 학습시킨 시연에서 추정한다. 과제와 episode, timestep이 모두 같은 중복 기록을 걷어 내고 하위 목표가 같은 연속 구간을 묶는다. Timestep 차이로 구간의 길이를 구한 뒤, 하위 목표별 소요 시간 분포에서 하위 25% 지점의 값을 골라 10 step 단위로 내림하고 상한을 200으로 둔다. 30 미만이면 자주 확인하라는 뜻으로 쓴다. Astra가 한 번에 위임할 수 있는 범위는 30~200 step이고 10 step 단위로 정한다. 비교적 빨리 끝난 시연을 기준으로 삼아 해당 단계가 끝났는지 일찍 살필 기회를 둔다. [부록 C, 식 3](https://arxiv.org/pdf/2612.26742v1#page=15)

**실행 예산**은 실제로 실행한 동작 수로 차감한다. 한 chunk에서 내보낼 수 있는 최대치는 16, 예측한 동작 수, 남은 예산 중 가장 작은 값이다. 도중에 멈추면 실제 보낸 동작만 센다. 다음 chunk를 시작할 때 VLA는 최신 관측을 다시 읽는다. 예산을 다 썼는데 아직 episode가 끝나지 않았다면 Astra가 진행 상황을 검토한다. 같은 하위 목표를 더 맡기거나, 과거 영상을 다시 보고 목표를 바꾸거나, 한 chunk씩 확인하거나, 직접 개입할 수 있다. 최종 성공 여부는 환경이 판정한다. [§3.3, 식 1](https://arxiv.org/pdf/2612.26742v1#page=5)

Astra는 구간마다 검토를 앞당길 조건도 고른다. 그리퍼 명령이 바뀌기 직전에 멈추는 monitor가 있다. 그리퍼가 벌어진 폭이 구간 시작 때보다 5 mm 이상 달라지고 같은 방향의 변화가 두 샘플 동안 유지되는지 확인하는 monitor도 있다. 방향을 지정하면 world frame에서 그 방향으로 20 mm 넘게 움직일 것인지, 혹은 이미 그렇게 움직였는지 검사한다. 어느 조건에 걸리든 Astra가 장면을 다시 본다. 그리퍼가 정지했는지를 검사하는 monitor는 PickXtimes의 버튼을 누를 때 약점을 드러냈다. [부록 A](https://arxiv.org/pdf/2612.26742v1#page=14)

### 버튼 위에서 맴도는데 왜 정지로 판정하지 않았나

1. **Episode 0.** Astra가 실행을 마치고 689번 프레임을 살펴보니 그리퍼가 버튼 위에서 맴돌고 있었다. 기존 90 step 권고에 정지 감시 조건을 추가했다. 연속 32 step에서 가장 멀리 떨어진 두 위치의 거리가 2 mm 이내이고 방향 차이도 최대 2° 이내여야 정지로 본다. [Fig. 4](https://arxiv.org/pdf/2612.26742v1#page=10)
2. **Episode 1.** 연속 32 step 구간 가운데 움직임이 가장 작았던 구간에서도 두 위치 사이의 최대 거리가 26.9 mm였다. 버튼을 누르는 데는 진전이 없어도 정지 조건을 벗어날 만큼 계속 움직인 것이다. 결국 90 step을 다 쓰고 나서야 검토했다. Astra는 monitor를 유지하면서 처음 검토할 때까지의 한도를 60 step으로 줄이고, 접촉하거나 실패를 복구하는 중에는 늦어도 16 step마다 확인하도록 지침을 고쳤다. [§5.3](https://arxiv.org/pdf/2612.26742v1#page=9)
3. **Episode 2.** GroundSG는 16, 16, 16, 12 step씩 네 번에 걸쳐 움직였다. 60 step을 모두 쓴 288번 프레임에서 Astra가 장면을 다시 봤다. Astra가 한 chunk를 더 허용하자 13 step 뒤인 301번 프레임에서 RoboMME가 성공으로 판정했다. 이 기록으로 알 수 있는 것은 이번 시행의 종료 시점이다. 같은 시행에서 예전 지침을 썼다면 얼마나 걸렸을지는 알 수 없다. [Fig. 6a](https://arxiv.org/pdf/2612.26742v1#page=18)

{% assign budget = page.figures[1] %}{% include paper-figure.html figure=budget lang="ko" %}

### 다음 시행에 남는 것은 무엇인가

Episode가 끝나면 같은 세션에서 Astra가 메모, 선택한 예산, 실제 실행한 step 수와 검토가 시작된 이유를 공식 결과와 대조한다. 지침마다 적용 조건과 근거 프레임을 남긴다. Harness는 적용 범위, 프레임 번호, monitor 설정과 대체할 기존 항목의 식별자를 확인한다. 예전 판본은 보존하고 다음 시행에서는 고친 지침을 찾아 쓴다. 저자들이 말하는 ‘self-evolving’은 이런 갱신 과정이다. 평가 내내 학습 step 79,999의 공식 GroundSG checkpoint를 썼고 새로운 loss를 계산해 가중치를 갱신하는 과정은 없다. [§3.4](https://arxiv.org/pdf/2612.26742v1#page=6) · [부록 C](https://arxiv.org/pdf/2612.26742v1#page=16)

**VideoPlaceButton**에서는 영상 속에서 버튼을 누르기 직전 또는 직후에 큐브를 놓은 고리를 찾아야 한다. Episode 3에 실패한 뒤 679번과 700번 프레임을 보니 시연 막바지에 고리 위치가 바뀌었다. Astra는 고리가 움직여도 같은 고리를 계속 추적하라고 기록했다. 그런데 이 지침은 버튼을 누르기 직전에 놓은 곳을 묻는다고 가정했다. Episode 4에서는 누른 뒤 처음 놓은 곳을 물었다. Astra는 고리를 추적하는 규칙은 남기고 어느 시점의 고리를 고를지는 지시문에 따라 결정하도록 수정했다. Episode 10에서는 ‘누르기 직전’이라는 지시를 확인하고 해당 영상을 찾아 가장 위쪽 고리를 골랐다. GroundSG는 허용된 80 step 중 54 step 만에 과제를 마쳤다. [Fig. 5와 §5.3](https://arxiv.org/pdf/2612.26742v1#page=9) · [RoboMME 과제 예시](https://robomme.github.io/)

{% assign frames = page.figures[2] %}{% include paper-figure.html figure=frames lang="ko" %}

## 검증 결과

### 800회 평가하는 동안 무엇이 바뀌었나

RoboMME 시뮬레이션의 공식 test split에서 16개 과제를 각각 50회 평가했다. 과제별 첫 5회에는 성공하든 실패하든 지침을 고칠 수 있고, 나머지 45회에는 실패했을 때만 고칠 수 있다. 첫 5회를 포함한 50회가 모두 점수에 들어간다. 전체 과제가 공통 지침을 공유하고 Astra가 스스로 갱신한 기록은 해당 과제의 다음 episode부터 적용했다. 첫 RouteStick 시행에서 좌우를 잘못 해석하자 저자들이 시작 시점의 손목 시야 또는 로봇 방향을 기준으로 삼으라는 설명도 추가했다. 이 공통 지침은 아래에서 집계한 추가·수정 43건에 포함되지 않는다. [§4](https://arxiv.org/pdf/2612.26742v1#page=6) · [부록 H](https://arxiv.org/pdf/2612.26742v1#page=18)

| RoboMME 시뮬레이션 | 팔을 제어한 방식 | Success rate |
| --- | --- | --- |
| 이번 실험, 정면·손목 RGB와 로봇 상태 | Astra가 GroundSG를 감독하고 필요할 때 직접 보정 | **777/800 (97.1%)** |
| 기존 direct Astra | Astra가 과거 영상을 보고 Cartesian waypoint 생성 | 92.1% |
| 기존 3단계 Astra | Astra가 계획하고 Qwen3-VL-4B가 감시하며 fine-tuning한 π₀.₅가 실행 | 79.1% |
| 기존 GroundSG 비교군 | QwenVL, Gemini 또는 시뮬레이터가 하위 목표 제공 | 순서대로 32.7%, 11.6%, 84.1% |

전체 success rate는 direct Astra보다 5.0%p 높다. StopCube의 성공률은 54%에서 96%로 올랐지만 VideoPlaceOrder에서는 98%에서 90%로 떨어졌다. 기존 논문에서 가져온 비교군은 학습 방식, 과거 영상에 접근하는 방법, 실패에 대처할 수 있는 수단이 다르다. 시뮬레이터가 정답을 알려 주는 oracle 조건에서도 하위 목표까지 알려 주고 실제 동작은 학습한 policy가 맡는다. 이 순위만으로 지침을 고친 효과를 따로 계산할 수는 없다. [Table 1과 Fig. 3](https://arxiv.org/pdf/2612.26742v1#page=7) · [저자들의 과제별 결과](https://legend717.github.io/astra-guide-vla-website/#results)

800개 episode 중 37개에서 얻은 근거로 Astra가 지침을 총 43건 추가하거나 고쳤다. 이 중 7건은 기존 지침을 수정한 경우다. 이후 468개 episode에서 판단 근거로 명시한 지침은 43건 중 38건이었다. 비교해 보면 [SEEK가 새 배치에서 정책을 평가한 방식](/paper/p/2611.33915/)은 매번 같은 시점에 저장한 절차의 사본으로 시작하고 실행 중 고친 내용은 종료할 때 버린다. 여기서는 점수에 들어가는 한 시행의 결과가 다음 시행의 출발점까지 바꾼다. [§5.3](https://arxiv.org/pdf/2612.26742v1#page=8)

### 추가 검토 없이 이어간 동작은 얼마나 되나

전체 259,472 step 중 142,516 step(54.93%)은 한 번 승인한 구간의 두 번째 이후 VLA chunk에서 나왔다. 하위 목표가 바뀐 직후의 첫 chunk는 새 목표 진입(17.23%)으로, 같은 하위 목표를 다시 검토한 직후의 첫 chunk는 검토 후 재개(22.93%)로 따로 셌다. Astra가 직접 개입한 동작은 나머지 4.91%였지만, 한 번이라도 개입한 episode는 전체의 33.5%였다. 동작 수로는 작은 비중이어도 여러 시행에서 직접 제어를 사용한 셈이다. 짧게 방향을 바꿔야 하는 RouteStick에서는 추가 검토 없이 이어간 비율이 22.30%, VideoPlaceButton에서는 75.36%였다. [Table 2](https://arxiv.org/pdf/2612.26742v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.26742v1#page=15) · [Table 6](https://arxiv.org/pdf/2612.26742v1#page=16)

PickXtimes에서 종료 버튼을 누르는 50개 구간 중 49곳에 정지 감시를 켰으나 한 번도 반응하지 않았다. 전체 과제를 합쳐도 120번 선택해 한 번도 울리지 않았다. 방향 감시가 검토를 요청한 28건은 모두 예측한 동작에서 나왔다. 이 집계는 무엇이 검토를 앞당겼는지 알려 준다. 감지 정확도를 계산하려면 놓친 사건과 불필요한 경보가 각각 몇 번이었는지도 알아야 한다. [Table 8](https://arxiv.org/pdf/2612.26742v1#page=17)

### StopCube에서 위임하면 얼마나 빨라졌나

StopCube에서는 큐브가 목표 지점을 반복해서 지난다. 그리퍼는 버튼 위에서 기다리다가 지정한 순서에 큐브가 목표와 겹치는 순간 버튼을 눌러야 한다. 한 차례 일찍 눌렀다면 정확한 위치에 큐브를 멈춰도 실패다. 여기서는 버튼 위에 머무는 것이 과제의 일부다. 본 평가에서 Astra는 대기 구간 85개 중 56곳에서 방향을 감시했고, 버튼을 누를 준비를 하는 51개 구간에서는 한 번도 선택형 monitor를 켜지 않았다. [RoboMME 부록 E.4](https://raw.githubusercontent.com/mlresearch/v306/main/assets/dai26c/dai26c.pdf#page=43) · [부록 F](https://arxiv.org/pdf/2612.26742v1#page=17)

저자들은 시뮬레이션 시드 10개를 골라 시드별로 두 방식에 같은 지침 사본을 줬다. 지침 갱신을 끄고 실행 순서를 번갈아 바꿨다. 과거 영상 조회 도구, 복구 수단과 1,000 step 상한을 맞췄다. A100에서 GroundSG를 실행하고 원격 API로 Astra를 호출했다. 환경 준비가 끝난 순간부터 로봇 동작이 끝날 때까지 inference, 과거 영상 조회, 동작과 대기 시간을 합쳤다. 초기 구동과 episode 종료 후 검토는 제외했다. [§4](https://arxiv.org/pdf/2612.26742v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.26742v1#page=14) · [부록 E](https://arxiv.org/pdf/2612.26742v1#page=16)

| StopCube · [Table 3](https://arxiv.org/pdf/2612.26742v1#page=8) | 매 chunk 검토 | 위임 |
| --- | ---: | ---: |
| 전체 10회 중 성공 | 10/10 | 9/10 |
| 각 방식이 성공한 시행의 평균 시간 | 512.0초 | 285.6초 |
| 두 방식 모두 성공한 9개 시드의 평균 시간 | 513.2초 | 285.6초 |
| 전체 10회의 총 제어 step 수 | 2,021 | 2,010 |
| 전체 10회의 캐시 포함 입력 토큰 | 3,063만 | 1,205만 |
| 전체 10회의 캐시 제외 입력 토큰 | 222만 | 119만 |

두 방식이 모두 성공한 시드 9개에서는 매번 위임 쪽이 빨랐다. 평균 완료 시간은 513.2초에서 285.6초로 227.6초, 즉 44.3% 줄었다. 나머지 시드 하나는 성공 횟수와 토큰 집계에는 들어가지만 이 시간 비교에서는 빠진다. 이 작은 표본에서 관측한 성공률은 10%p 낮아졌다. 10회 전체에서 실행한 동작 수는 11 step밖에 차이 나지 않았지만 입력 토큰은 60.7% 줄었다. Astra에 검토를 덜 요청한 효과가 입력량에 드러난다. 첫 번째 시드에서는 VLA 자체의 inference 시간 차이도 35.5초 대 2.3초로 유난히 컸다. 이 시드를 뺀 나머지 공동 성공 8쌍에서도 평균 완료 시간은 43.0% 줄었다. [부록 I](https://arxiv.org/pdf/2612.26742v1#page=19)

로봇의 20 Hz는 시뮬레이션 안에서의 제어 주기다. 60 step은 시뮬레이션에서 3초에 해당한다. 전체 benchmark에서 성공한 777개 episode의 실제 경과 시간은 평균 513.7초였다. [저자들의 시연 영상](https://legend717.github.io/astra-guide-vla-website/#demos)은 inference를 기다리는 시간을 빼고 관측한 프레임을 이어서 재생한다. 영상 속 동작 속도로 시간 절감 효과를 판단하기 어려운 이유다. [부록 C](https://arxiv.org/pdf/2612.26742v1#page=15) · [Table 7](https://arxiv.org/pdf/2612.26742v1#page=17)

### 다시 확인해도 고치기 어려웠던 경우

저자들은 실패 23건마다 주된 원인을 하나씩 골랐다. 과거 장면 해석이 8건, 하위 목표 지정이 1건, 동작 실행이 9건, 검토와 복구가 5건이었다. VideoPlaceOrder의 episode 11에서 목표는 491번 프레임의 오른쪽 아래에 있었다. 고리 위치가 바뀐 740번 프레임은 뒤늦게 살펴본 장면이다. 로봇은 1012번 프레임에서 예전 위치를 골랐다. InsertPeg의 episode 0에서는 방향 감시가 검토를 요청했지만, 여러 차례 정렬을 시도한 뒤 723번 프레임까지도 삽입하지 못했다. 동작이 어긋난 것을 알아채는 능력과 그 자리에서 동작을 바로잡는 능력은 구분해서 볼 필요가 있다. [§5.4](https://arxiv.org/pdf/2612.26742v1#page=9) · [Fig. 7](https://arxiv.org/pdf/2612.26742v1#page=19)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="ko" %}

## 추가 분석

필자라면 동작을 감시하는 조건과 검토 시점의 상한을 독립적으로 두겠다. PickXtimes에서 보듯 로봇이 계속 움직이는 동안에도 과제는 진전되지 않을 수 있다.

**한계(필자의 판단).** [같은 시드로 진행한 실험](https://arxiv.org/pdf/2612.26742v1#page=8)은 지침을 고정해 검토 빈도의 효과를 비교했으므로 경험을 쌓아 지침을 고친 효과는 별도로 확인해야 한다.

**확인 제안.** 공통 개발 과정을 마친 뒤 초기 소요 시간 지침만 남긴 판본과 수정 지침까지 담은 판본을 각각 고정하고, 같은 새 시드에서 실패를 포함한 모든 시행 중 정해진 시간 안에 성공한 비율을 비교해 보자.

### 관련 논문

- [Reasoning on Call이 에이전트에게 도움을 요청하는 시점](/paper/p/2611.26341/)
- [로봇 에이전트가 직접 제어 코드를 쓸 때와 정책에 맡길 때의 차이](/paper/p/2611.34778/)
