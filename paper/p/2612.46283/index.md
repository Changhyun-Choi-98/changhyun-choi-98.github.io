---
layout: paper-brief
nav_exclude: true
section: paper
title: "Instant-RUA: Less Reasoning through Skill and Program Reuse"
description: "On 128 LIBERO and LIBERO-PRO starts, Instant-RUA’s library raised completions without a model call from 55 to 107. Both versions solved 118."
paper_id: arxiv:2612.46283
permalink: /paper/p/2612.46283/
comment_id: paper-2612.46283
date: '2026-12-31'
published_on: '2026-12-29'
language: en
comments: true
authors: ["Kangjie Chen", "Xiangyu Li", "Boyi Sun", "Wenxuan Zeng", "Choo Sin Wai", "Dake Zhong", "Puyi Wang", "Jinlong Wang", "Dongbin Zhang", "Yu Zhang", "Xianming Liu", "Boyang Wang"]
affiliations: ["XPENG", "UCAS", "THU", "CUHK", "PKU"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46283v1
aliases: ["Instant-RUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46283v1
  - label: Project
    url: https://chenkangjie1123.github.io/Instant-RUA/
  - label: Code
    url: https://github.com/chenkangjie1123/Instant-RUA
  - label: Trial records
    url: https://github.com/chenkangjie1123/Instant-RUA/tree/main/metrics
summary: "Instant-RUA moves the grasp and release targets of an earlier program independently. Adding the library to a controller with geometric skills and recovery nearly doubled completions without a model call in 128 simulated trials, while both versions solved 118."
summary_ko: "Instant-RUA는 앞서 성공한 program에서 물체를 집을 위치와 놓을 위치를 따로 보정한다. Skill과 복구 기능을 갖춘 controller에 library를 추가하자 simulation 128건에서 모델 호출 없이 끝낸 횟수는 거의 두 배가 됐지만 최종 성공은 두 조건 모두 118건이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.controller, system.rua, system.code-as-policy, agent.tool-use, agent.replanning, agent.failure-recovery, goal.inference-acceleration, goal.compute-efficiency, goal.success-improvement, release.open-code, release.evaluation-code, repro.evaluation-script, repro.per-trial-results]
featured_tags: [system.rua, agent.skill-library, agent.episodic-memory, mechanism.retrieval, metric.latency]
conditions:
  - label: "Prepared controller · fitting the utility selector on 260 starts from 52 LIBERO and PRO task keys"
    source: "§§3.1–3.3, Eq. 4, §4.1, Appendices A and B, Table 34"
    tags: [methodrole.proposed-method, role.router, mechanism.regression, learning.supervised-learning, bench.libero, bench.libero-pro, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.policy-rollouts, dataunit.episode, dataunit.trajectory, alignment.paired, annotation.success-label, split.task-split, repro.hyperparameters]
  - label: "Prepared controller · Panda with skills, fixed programs and Fast-RUA⋆ recovery across 224 LIBERO, LIBERO-PRO and LIBERO-90 starts"
    source: "§§3–4.2, Fig. 2, Tables 1a, 7, 10 and 15, Appendices G and Q, metrics/README.md"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, family.llm, role.planner, role.executor, role.controller, role.router, agent.skill-library, agent.code-generation, mechanism.retrieval, inference.reranking, inference.deterministic, acceleration.speculative-decoding, acceleration.caching, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, action.policy-code, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.controller-feedback]
  - label: "External Panda tasks · geometric skills and recovery on 64 robosuite and 48 MimicGen starts"
    source: "§4.5, Tables 7–8 and 10, Appendix Q"
    tags: [methodrole.proposed-method, agent.skill-library, role.controller, evalenv.simulation, envframework.robosuite, armmodel.franka-panda, armcount.single-arm, task.grasping, task.pick-and-place, scenario.tabletop, modality.language, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency, repro.environment-spec, repro.seeds]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
  - label: "External Sawyer tasks · geometric skills and recovery on 32 Meta-World starts"
    source: "§4.5, Tables 7–10, Appendix Q"
    tags: [methodrole.proposed-method, agent.skill-library, role.controller, evalenv.simulation, bench.meta-world, armcount.single-arm, task.pick-and-place, modality.language, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.latency, repro.environment-spec, repro.seeds]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
  - label: "Fast-RUA · autoregressive Fast-RUA-27B-RL across the six prepared suites"
    source: "§4.1, Tables 1a, 11 and 19"
    tags: [methodrole.baseline, family.llm, mechanism.autoregression, agent.code-generation, role.planner, inference.deterministic, evalenv.simulation, bench.libero, bench.libero-pro, envframework.robosuite, bench.meta-world, action.policy-code, modality.language, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Fast-RUA⋆ · DFlash2 and within-episode prefix caching on the same 368 starts"
    source: "§4.1, Tables 1a, 10 and 19"
    tags: [methodrole.baseline, family.llm, agent.code-generation, role.planner, inference.deterministic, acceleration.speculative-decoding, acceleration.caching, evalenv.simulation, bench.libero, bench.libero-pro, envframework.robosuite, bench.meta-world, action.policy-code, modality.language, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "No library and no skills · separate route removals with language recovery on 128 confirmation starts"
    source: "§4.4, Table 2a and Appendix K, Table 25"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
  - label: "Original and expanded libraries · visual matching and learned ranking on the same 128 starts"
    source: "§4.4, Table 2b and Appendix K, Table 26"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, mechanism.retrieval, inference.reranking, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
  - label: "Contact corrections · closest program fixed on all 149 offers, no skills, shortcuts or language recovery"
    source: "§4.4 and Appendix N, Table 32"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, mechanism.retrieval, task.grasping, task.pick-and-place, action.cartesian-pose, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Two pots and a plate · execution and recovery after alternative shifts on follow-up placements"
    source: "Appendices L and M, Table 27 and Fig. 12"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, execution.closed-loop, protocol.closed-loop-rollout, robust.recovery-trial, probe.error-analysis, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Online reuse · six visits to each of 24 LIBERO and PRO variants with separate empty libraries"
    source: "§3.1, Eq. 1, §4.6, Fig. 5, Tables 1b, 4 and 23, instant_rua/memory.py, metrics/README.md"
    tags: [methodrole.proposed-method, lineage.llm, adapt.frozen-backbone, family.llm, role.planner, role.executor, role.controller, agent.episodic-memory, agent.code-generation, mechanism.retrieval, inference.deterministic, acceleration.speculative-decoding, acceleration.caching, evalenv.simulation, bench.libero, bench.libero-pro, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, task.grasping, task.pick-and-place, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, action.policy-code, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, collectionmethod.autonomous-collection, dataunit.episode, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.controller-feedback]
  - label: "Fast-RUA⋆ · the same language service without cross-episode reuse on 144 visits"
    source: "§4.6 and Tables 1b, 4 and 24"
    tags: [methodrole.baseline, family.llm, agent.code-generation, role.planner, inference.deterministic, acceleration.speculative-decoding, acceleration.caching, evalenv.simulation, bench.libero, bench.libero-pro, modality.language, action.policy-code, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Success persistence · replay followed by opening, lifting and waiting"
    source: "Appendix Q, Fig. 15 and Table 39"
    tags: [methodrole.ablation, evalenv.offline-replay, bench.libero, bench.libero-pro, envframework.robosuite, bench.meta-world, action.gripper-command, protocol.offline-evaluation, protocol.automated-scoring, probe.re-evaluation, issue.metric-validity, statistics.paired-trials, metric.success-rate]
  - label: "Bimanual RoboDojo pilot · two ARX X5 arms stacking blocks and nesting bowls"
    source: "Appendix I, Fig. 10 and Table 22"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.controller-feedback]
  - label: "RoboCasa365 pilot · PandaOmron opening and operating kitchen fixtures"
    source: "Appendix R, Fig. 16 and Table 40"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, task.mobile-manipulation, object.articulated-object, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.46283/images/figure-2.png
    alt:
      en: "A Panda follows a stored sequence with separate horizontal offsets at the bowl and the stove. Three branches show when Fast-RUA⋆ takes over."
      ko: "Panda가 그릇과 화구의 수평 변위를 따로 적용해 저장한 명령을 실행하는 과정과 Fast-RUA⋆에 제어를 넘기는 시점."
    caption:
      en: "In the middle panel the arrows at grasp and release point in different directions. The high waypoint stays in place. The orange segments on the right mark the work left to the language agent."
      ko: "가운데 그림에서 그릇을 잡을 때와 화구에 놓을 때의 보정 방향이 다르다. 위쪽 경유점은 그대로 둔다. 오른쪽의 주황색 구간은 언어 agent가 맡는 부분이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.46283v1#page=3
  - image: /paper/p/2612.46283/images/figure-12.png
    alt:
      en: "Mean and local shifts for moving two coffee pots and pushing a plate. A plot below shows how far the offsets differ from the mean in 28 cases."
      ko: "모카포트 두 개를 옮길 때와 접시를 밀 때 평균 보정과 개별 보정의 결과, 제어를 넘긴 step과 남은 동작 수, 28건의 잔차."
    caption:
      en: "Read the fourth column as the end of the failed branch. Mean runs out of steps with the pots. Local runs out with the plate. Each mark below represents one candidate program offered on a new start."
      ko: "네 번째 열은 복구에 실패한 경로의 마지막 장면이다. 모카포트는 Mean이, 접시는 Local이 허용된 step을 다 썼다. 아래 그래프의 점 하나는 새 초기 상태에서 실행 후보가 나온 한 건이다."
    locator: "Fig. 12"
    source: https://arxiv.org/pdf/2612.46283v1#page=23
  - image: /paper/p/2612.46283/images/figure-3.png
    alt:
      en: "Bars split elapsed time into model requests and other work. Each dot or square marks the speedup for one of 301 paired successes."
      ko: "막대는 모델 요청과 나머지 작업에 든 시간이고 점과 네모는 두 방법이 모두 성공한 301건 각각의 속도비다."
    caption:
      en: "Read speedup along the horizontal axis. Of 281 blue points with no model call, 280 reach 5×. None of the 20 orange squares with calls reaches that mark. The two groups contain different tasks."
      ko: "가로축에서 속도비를 읽는다. 모델을 부르지 않은 파란 점 281개 중 280개가 5배에 이른다. 호출이 있었던 주황색 네모 20개는 모두 그 아래다. 두 집단의 task 구성은 다르다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.46283v1#page=5
  - image: /paper/p/2612.46283/images/figure-5.png
    alt:
      en: "Six visits per task variant, with solid dots for successes without a call and two cumulative speedup curves."
      ko: "Task 변형별 여섯 차례 방문 결과에서 모델을 부르지 않고 성공한 건을 색칠한 점과 누적 속도비 두 곡선."
    caption:
      en: "Follow a column downward to see which earlier visits could supply a program. The column of six red crosses never produces one. The dashed curve charges time spent on failures."
      ko: "한 열을 아래로 따라가면 어느 방문에서 다음에 쓸 program을 얻었는지 알 수 있다. 빨간 가위표가 여섯 개 이어진 작업은 끝까지 program을 얻지 못했다. 오른쪽 점선은 실패한 시간까지 포함한다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.46283v1#page=8
---

## At a Glance

- **Problem.** A robot may know the order in which to move two pots. When their positions change in opposite directions, shifting the whole path together can spoil both grasps.
- **Contribution.** Instant-RUA stores the commands that actually worked and adjusts their targets before asking a language model to plan again.
- **Novelty.** A grasp or a release anchors nearby motions. Each anchor gets its own displacement. Motion and grip checks determine when to interrupt the program.
- **Evidence.** Across six simulation suites, the prepared controller solved 353 of 368 starts against 304 for Fast-RUA⋆. Mean wall time fell from 55.16 to 6.53 seconds on the 301 starts both solved.
- **Limitation.** Geometric skills handled entire suites without searching the library. Starting with empty memory in a separate experiment, Instant-RUA solved 137 of 144 visits against 138 for Fast-RUA⋆.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What should move with each pot?

Two coffee pots sit on a counter beside a cooker. On the next visit, the first grasp needs to move 16.3 mm in one direction and the second 27.5 mm in the opposite direction. Along that same axis both release points need to move about 18 mm in the second direction. Which parts of the old motion should follow the pots, and which should follow the cooker? The authors try two answers from the same initial state using the same recorded program. [Appendix M, Fig. 12a](https://arxiv.org/pdf/2612.46283v1#page=23)

Call the second direction positive. Moving everything by the mean offset of +11.8 mm puts the first grasp 28.1 mm away from its target along this axis alone. That is the difference between +11.8 and −16.3 mm. Even a better choice of common shift must miss at least one grasp by half the gap between the two required offsets, or 21.9 mm. Instant-RUA lets the two approaches move apart while the two placements follow the cooker. [§3.2](https://arxiv.org/pdf/2612.46283v1#page=3) · [Measurements](https://arxiv.org/pdf/2612.46283v1#page=23)

### From one successful attempt to a new set of targets

A robot-use agent lets a language model direct the arm by calling tools. One reply can contain several commands. [Fast-RUA keeps measured positions in a Python session across turns](/paper/p/2612.06021/). Instant-RUA can carry a sequence into a later episode. It keeps the instruction, Cartesian targets, wrist orientations, gripper commands and waits. The compiler discards dry runs, retains recovery motions that actually ran and checks that the calls account for every control step. A stored program spans 2 to 40 calls. One motion call can occupy many robot steps. [§3.1](https://arxiv.org/pdf/2612.46283v1#page=2) · [Appendix B](https://arxiv.org/pdf/2612.46283v1#page=12)

The target just before the gripper closes marks a grasp. The one just before it opens marks a release. The authors call these contact locations anchors. For a push the compiler uses the first waypoint within 10 mm of the lowest height and the final target. It merges consecutive anchors within 22 mm and takes a small visual patch around each from the **initial** observation. This lets the robot look for all the contacts before touching anything on the next visit. [§3.1](https://arxiv.org/pdf/2612.46283v1#page=2) · [Construction](https://arxiv.org/pdf/2612.46283v1#page=12)

The prepared controller first checks whether a task-specific skill can act on the instruction and visible geometry. A drawer skill, for example, looks for three vertically spaced handles and measures the extension again after moving the top drawer. A valid skill bypasses program search. Otherwise, the controller retrieves programs with an exact instruction match after lowercasing and trimming spaces and periods at the ends. [Table 7](https://arxiv.org/pdf/2612.46283v1#page=13) · [Matching](https://arxiv.org/pdf/2612.46283v1#page=12)

There are two ways to find where a contact moved. One searches the new camera image for the stored patch and projects the match back onto the original contact plane. The other uses calibrated depth, removes the robot with a simulator mask and keeps the highest surface in each 2 mm cell of a top-down map. The image route needs every anchor. The map can tolerate missing non-grasp matches at a score penalty. An unmatched grasp rules out the transfer on either route. [§3.2](https://arxiv.org/pdf/2612.46283v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.46283v1#page=12)

For each waypoint, add its horizontal distance to a contact in millimeters to twice the gap in command indices. Choose the contact with the smallest sum. The order term helps when the arm visits the cooker twice. Apply the chosen offset only if the **distance alone** is below 90 mm for image matches or 77 mm for the map. A distant transit point stays fixed. This alignment preserves height and wrist orientation. [Eqs. 2–3](https://arxiv.org/pdf/2612.46283v1#page=3) · [Parameters](https://arxiv.org/pdf/2612.46283v1#page=12)

### Who decides whether to try the program?

The prepared controller retains up to two matches per view and can also try a shorter path for the best in each. A shortcut can lower the approach and replace several carrying motions with a lift, traverse and descent. In a bowl transfer the grasp and release shifts were 101 and 8 mm long. Shortening lowered the approach from 132.8 to 100.8 mm while keeping the carry height at 144 mm. These changes come after alignment. [Appendix B.1](https://arxiv.org/pdf/2612.46283v1#page=12)

To learn which candidate to execute, the authors tried alternatives from identical training states with language recovery disabled. They obtained 1,313 executable candidates from 260 starts. Each receives one point for success or zero for failure, minus 0.19 times the fraction of the action budget spent and 0.035 times the fraction of seven seconds used, capped at one for the time term. Even the most expensive observed success scores at least 0.775. [Eq. 4](https://arxiv.org/pdf/2612.46283v1#page=3) · [Table 34](https://arxiv.org/pdf/2612.46283v1#page=25)

An ensemble of 128 randomized trees predicts that score from 29 features including match quality, displacement, path geometry, instruction words and the shortcut flag. The authors add the shortest compilable success from each fitting state when available, then freeze the library and the selector. A prediction can be wrong. The best candidate must score above 0.15 to run. With no acceptable plan, Fast-RUA⋆ starts from the untouched scene. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.46283v1#page=12)

### How much time is left to recover?

During execution the controller checks reachability, tracking error and grip. It can try a different wrist pitch on a long reach. If a descent stops early just before closure, the released code can still allow closing when horizontal error is under 24 mm and the vertical error lies between −12 and +46 mm. The gripper then reports whether it holds anything. An empty grasp or unresolved blockage stops the program. The language agent gets fresh views, the gripper state and a description of the attempt. The scene and the action counter carry over. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=4) · [Repair checks](https://github.com/chenkangjie1123/Instant-RUA/blob/main/instant_rua/repair.py) · [Handoff](https://github.com/chenkangjie1123/Instant-RUA/blob/main/instant_rua/controller.py)

{% assign pots = page.figures[1] %}
{% include paper-figure.html figure=pots lang="en" %}

Back at the cooker, Local shifts each contact independently. It finished at step 346 in 5.60 seconds without a model call. Mean handed control to the language agent at step 357, leaving 163 of 520 steps for recovery. Even with 15 replies it ran out of steps after 122.23 seconds in total. The simulator scores the first instant its goal condition holds, even if the fingers have yet to open. Neither a plausible visual match nor a completed command sequence earns that verdict by itself. [Fig. 12a](https://arxiv.org/pdf/2612.46283v1#page=23) · [Scoring, §4.1](https://arxiv.org/pdf/2612.46283v1#page=4)

The plate in the second row reverses the outcome. The offsets differ from their mean by at most 4.6 mm, and the plate tilts during the push. Mean succeeds at step 94. Local hands off at 106 and fails at 300. Neither example enters a speedup computed only on starts both methods solve. [Fig. 12b](https://arxiv.org/pdf/2612.46283v1#page=23)

## Evidence

### What does the library add when the skills stay in place?

The LIBERO tests use a simulated Panda at 20 Hz with a gripper, front and wrist views and robot state. The authors match the initial state, views, instruction, device and budget for each comparison. Direct execution uses calibrated RGB-D and the simulator’s robot mask. The controller cannot look up object poses or use the success condition to choose a motion. Fast-RUA⋆ runs Fast-RUA-27B-RL with greedy decoding, DFlash2 draft verification and prefix caching within each episode. Instant-RUA calls the same service when it needs help. [§4.1](https://arxiv.org/pdf/2612.46283v1#page=4) · [Appendix G](https://arxiv.org/pdf/2612.46283v1#page=17) · [Camera checks](https://github.com/chenkangjie1123/Instant-RUA/blob/main/metrics/README.md)

The most informative comparison for reuse keeps geometric skills and language recovery available on 80 LIBERO and 48 LIBERO-PRO starts at placements 23 and 24. Without the library, a task the skills cannot handle goes to the model. Restoring the library gives the controller a chance to execute an aligned program first. [Table 2a](https://arxiv.org/pdf/2612.46283v1#page=6)

| Simulated Panda · same 128 starts | Solved without a model call | Solved overall | Seconds per success including failures |
| --- | ---: | ---: | ---: |
| Skills and recovery | 55 | 118 | 66.81 |
| Library and recovery | 92 | 114 | 48.10 |
| Skills, library and recovery | 107 | 118 | 38.76 |

Adding the library raised completions without a model call from 55 to 107, yet both controllers solved 118 of 128 starts. Each solved two starts the other missed. On the 116 both solved, mean replies fell from 3.94 to 0.77 and mean wall time from 31.22 to 8.71 seconds. These are the two-way means in Appendix K. Table 2a uses the smaller set of 110 successes shared by five controllers. The library mostly saved planning time on work the agent could already finish. [§4.4](https://arxiv.org/pdf/2612.46283v1#page=6) · [Table 25](https://arxiv.org/pdf/2612.46283v1#page=21)

How much of that saving requires a learned selector? In another run on those 128 starts, ranking the original programs by visual similarity alone recovered 50 of the 52 extra direct successes. The expanded library with the learned selector saved 2.57 steps on 115 paired successes but cost 5.02 seconds more per success including failures. Removing a single Long task reversed the cost difference. [Table 26](https://arxiv.org/pdf/2612.46283v1#page=21)

### Does the release point need its own correction?

A separate test fixes the closest visual match. Of 192 starts, 149 supplied a program. The authors accepted all 149. They disabled skills, path shortening and language recovery while keeping the same observations, matches, waypoint assignments and local repair rules. They changed which horizontal coordinates received an offset. [Appendix N, Table 32](https://arxiv.org/pdf/2612.46283v1#page=24)

One mean translation solved 113 cases. A single planar rigid transform solved 117 when applied at the anchors and 118 when applied to the waypoints. Moving the grasp or first push alone solved 127. Correcting the other contacts too solved 132. Local won six and lost one against grasp-only correction. The adjusted p-value for that comparison was 0.125. The evidence is stronger for abandoning one shared transform than for correcting every destination. Only 11 starts had an estimated shift of at least 20 mm at a non-grasp contact. [Table 32 and contact analysis](https://arxiv.org/pdf/2612.46283v1#page=24)

### What accounts for the 8.44× speedup?

The main prepared comparison combines 224 starts from the LIBERO family with 144 from robosuite, MimicGen and Meta-World. The latter use Panda or Sawyer skills and recovery alone. Those 144 starts account for 32 of the 49 net additional successes over Fast-RUA⋆. Shelf and Bread alone account for 29. A visible marker helps locate the shelf, and the bread goes to a consistent destination. [§4.5](https://arxiv.org/pdf/2612.46283v1#page=6) · [Tables 7–8](https://arxiv.org/pdf/2612.46283v1#page=13)

| Six simulation suites · prepared comparison | Fast-RUA⋆ | Instant-RUA |
| --- | ---: | ---: |
| First success on all 368 starts | 304 (82.6%) | 353 (95.9%) |
| Mean wall time on 301 shared successes | 55.16 s | 6.53 s |
| Mean model replies on those 301 starts | 7.62 | 0.45 |
| All elapsed seconds divided by each method’s successes | 131.58 s | 21.11 s |

The gain was 13.32 percentage points. The authors divide the sum of times for Fast-RUA⋆ by the sum for Instant-RUA on the 301 shared successes. That gives 8.44×, with 89.5% of the time saved coming from shorter total waits for model replies. The 15 failures consumed 71.2% of Instant-RUA’s total time. Charging each controller for all its attempts reduces the ratio to 6.23× per success. [Eq. 5](https://arxiv.org/pdf/2612.46283v1#page=4) · [Table 1a and Fig. 3](https://arxiv.org/pdf/2612.46283v1#page=5)

{% assign times = page.figures[2] %}
{% include paper-figure.html figure=times lang="en" %}

The clock includes reset, observations, lookup, model requests, execution, recovery and recording. The simulator runs on CPUs without waiting for real time to pass between steps. ZW810E accelerators serve the model. Server startup, shared warm-up and offline preparation are excluded. Charging the prepared library’s 9.39 worker-hours of data collection to future runs, the authors project break-even at 696 successful trials using paired times, or 307 using failure-inclusive costs. Those projections assume the same workload and exclude engineering, fitting and validation. [§4.1](https://arxiv.org/pdf/2612.46283v1#page=4) · [Appendix O, Fig. 13](https://arxiv.org/pdf/2612.46283v1#page=25)

The goal can also disappear after release. In a separate replay the authors opened the gripper, lifted briefly and waited. Requiring the goal to hold throughout the last half second of that 1.5-second probe reduced Instant-RUA’s LIBERO-family successes from 210 to 201 of 224 and Fast-RUA⋆’s from 193 to 187. [Appendix Q, Table 39](https://arxiv.org/pdf/2612.46283v1#page=27)

### Can a robot build the library as it goes?

The online controller starts empty for each of 24 familiar LIBERO and PRO variants. Each gets six new placements in one randomized order. Long tasks are excluded. The controller skips task skills, the learned selector and shortcuts. It takes the highest scoring valid visual match or asks Fast-RUA⋆ to plan. After the simulator grades a visit, a successful, compilable attempt becomes available to later visits of that variant alone. The model weights stay fixed. [Eq. 1](https://arxiv.org/pdf/2612.46283v1#page=2) · [§4.6](https://arxiv.org/pdf/2612.46283v1#page=7) · [Appendix J](https://arxiv.org/pdf/2612.46283v1#page=20)

{% assign visits = page.figures[3] %}
{% include paper-figure.html figure=visits lang="en" %}

All first visits followed the same commands as Fast-RUA⋆. Both methods solved 23 of 24. All 23 stored programs worked without a call on visit two. Across 120 return visits the robot found 115 matches, solved 112 directly and recovered two more with language assistance. All five visits without a match belonged to one bowl task that never yielded an example. [Fig. 5 and Table 4](https://arxiv.org/pdf/2612.46283v1#page=8)

The one failed match came on the sixth visit to Object 1. The gripper stopped 21.8 mm short of the cream cheese. Both reference agents changed wrist pitch from 90° to 80° and descended again. Online reuse closed immediately, missed and handed off after spending 73 of 280 steps. The remaining 207 steps were insufficient. With a single difference in outcomes the authors cannot establish that the two methods are equally reliable. [Appendix J](https://arxiv.org/pdf/2612.46283v1#page=20)

Including first visits and memory access, Fast-RUA⋆ solved 138 of 144 and online reuse 137, a change of −0.69 percentage points. Across 137 paired successes, mean steps barely changed from 140.48 to 140.53 while mean replies fell from 6.61 to 1.18. Mean wall time fell from 48.00 to 12.96 seconds (3.70×). Including failures brought the cost per success from 53.68 to 19.18 seconds (2.80×). Comparing 3.70× directly with 8.44× would mix a change in tasks with changes in the controller and its starting experience. [Tables 1a–b](https://arxiv.org/pdf/2612.46283v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.46283v1#page=8)

## Further Analysis

For repeated manipulation I would save the initial observation and the command index for each contact. This lets the robot move the two grasps independently while distinguishing the first trip to the cooker from the second.

**Limitation (authors).** The selector learns how a program fares on its own, leaving the cost of a late handoff out of its target. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=4) · [Conclusion](https://arxiv.org/pdf/2612.46283v1#page=8)

**Proposed check.** At the first blocked descent, replay the same state with immediate handoff, a pitch adjustment or the original closure rule. Compare successful placements, steps left at handoff and time including failed recoveries.

### Related Papers

- [How LazyRUA uses a fresh destination measurement within one episode](/paper/p/2612.42814/)
- [How Robota-RSI turns repeated checks into skills a model can call across tasks](/paper/p/2612.13193/)
- [How FlashRUA interrupts a queued lift after an empty grasp](/paper/p/2612.13580/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 모카포트 두 개를 옮기는 순서를 알아도 모카포트가 서로 반대 방향으로 움직이면 기존 경로를 통째로 옮겼을 때 양쪽 모두 잘못 짚을 수 있다.
- **기여.** Instant-RUA는 앞서 성공했을 때 실제로 실행한 명령을 저장한다. 언어 모델에 다시 계획을 요청하기 전에 이번 배치에 맞게 목표 위치를 고쳐 본다.
- **Novelty.** 물체를 집거나 놓는 지점마다 주변 동작을 묶고 묶음별로 변위를 따로 구한다. 실행 도중에는 팔이 목표에 도달했는지, gripper가 물체를 잡았는지 확인해 중단 여부를 정한다.
- **검증.** 여섯 simulation suite의 초기 상태 368개에서 Fast-RUA⋆는 304건, 미리 준비한 Instant-RUA는 353건에 성공했다. 둘 다 성공한 301건의 평균 소요 시간은 55.16초에서 6.53초로 줄었다.
- **한계.** 기하 정보만으로 동작을 정하는 skill이 library를 한 번도 검색하지 않고 처리한 suite도 있다. 별도로 빈 메모리에서 시작한 실험에서는 144건 중 Instant-RUA가 137건, Fast-RUA⋆가 138건에 성공했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 모카포트를 따라 움직여야 할 지점은 어디일까?

조리대 위에 모카포트 두 개와 전기레인지가 있다. 다시 와서 보니 한 축을 따라 첫 번째 포트를 집을 지점은 16.3 mm, 두 번째 포트를 집을 지점은 반대 방향으로 27.5 mm 옮겨야 한다. 두 포트를 내려놓을 지점은 같은 축에서 둘 다 두 번째 포트와 같은 방향으로 약 18 mm씩 옮겨야 한다. 지난번 팔의 이동 경로에서 어디까지 포트를 따라가고 어디부터 화구를 따라가야 할까? 저자들은 같은 초기 상태에서 같은 program을 두 가지 방식으로 보정해 실행했다. [Appendix M, Fig. 12a](https://arxiv.org/pdf/2612.46283v1#page=23)

두 번째 포트의 이동 방향을 양수로 두자. 모든 지점을 평균 변위인 +11.8 mm만큼 옮기면 첫 번째 포트를 집을 지점은 이 축에서만 28.1 mm 어긋난다. +11.8 mm와 −16.3 mm의 차이다. 두 grasp 위치에 똑같은 값을 더해야 한다면 아무리 잘 골라도 둘 중 한 곳에서는 필요한 변위 차이의 절반인 21.9 mm 이상 오차가 난다. Instant-RUA는 두 포트에 접근하는 동작은 서로 멀어지게 하고 내려놓는 동작은 함께 화구를 따라가도록 할 수 있다. [§3.2](https://arxiv.org/pdf/2612.46283v1#page=3) · [시뮬레이션에서 얻은 변위](https://arxiv.org/pdf/2612.46283v1#page=23)

### 한 번 성공한 동작에서 다음 목표를 구하는 과정

Robot-use agent에서는 언어 모델이 tool을 호출해 팔을 움직인다. 한 번 답할 때 명령을 여러 개 작성할 수 있다. [Fast-RUA는 같은 episode 안에서 측정한 위치를 Python 세션에 저장해 다음 turn에도 쓴다](/paper/p/2612.06021/). Instant-RUA는 다음 episode까지 명령의 순서를 가져간다. 지시문과 Cartesian 좌표로 지정한 목표 위치, 손목 방향, gripper 명령과 대기 시간을 남긴다. Compiler는 실행 가능성만 따져 본 dry run을 버리고 실제로 수행한 복구 동작을 포함한다. 이렇게 모은 호출로 모든 control step을 설명할 수 있는지 확인한다. Program 하나에 저장하는 호출은 2~40개다. 한 번의 이동 명령을 수행하는 데는 여러 step이 걸릴 수 있다. [§3.1](https://arxiv.org/pdf/2612.46283v1#page=2) · [Appendix B](https://arxiv.org/pdf/2612.46283v1#page=12)

Gripper를 닫기 직전의 이동 목표를 grasp 위치로, 열기 직전의 목표를 release 위치로 삼는다. 물체를 밀 때는 경로의 최저 높이에서 10 mm 이내에 처음 들어온 경유점과 마지막 목표를 쓴다. 이렇게 찾은 접촉 기준점을 anchor라고 한다. 연속한 두 anchor가 22 mm 이내에 있으면 합치고 **첫 관측**에서 각 지점 주변의 작은 영상 조각인 patch를 가져온다. 그래서 다음 방문 때도 물체를 건드리기 전에 모든 접촉 지점을 먼저 찾을 수 있다. [§3.1](https://arxiv.org/pdf/2612.46283v1#page=2) · [Program 구성](https://arxiv.org/pdf/2612.46283v1#page=12)

미리 준비한 controller는 지시문과 눈앞의 형상을 보고 해당 작업에 맞는 skill을 바로 실행할 수 있는지 먼저 확인한다. 예를 들어 서랍을 여는 skill은 세로로 나란히 달린 손잡이 세 개를 찾고 맨 위 서랍을 움직인 뒤 얼마나 열렸는지 다시 잰다. 쓸 수 있는 skill이 있으면 program 검색을 건너뛴다. 없으면 지시문을 소문자로 바꾸고 양 끝의 공백과 마침표를 지운 뒤 문자열이 정확히 일치하는 program을 찾는다. [Table 7](https://arxiv.org/pdf/2612.46283v1#page=13) · [Matching](https://arxiv.org/pdf/2612.46283v1#page=12)

접촉 지점이 어디로 옮겨 갔는지 찾는 방법은 두 가지다. 하나는 새 카메라 영상에서 저장한 patch와 닮은 곳을 찾고 원래 접촉했던 높이의 평면으로 역투영한다. 다른 하나는 보정된 depth에서 simulator가 제공한 mask로 로봇을 지우고 위에서 내려다본 지도를 만든다. 한 변이 2 mm인 칸마다 가장 높은 표면을 남긴다. 영상에서는 모든 anchor를 찾아야 한다. 지도에서는 grasp 이외의 지점을 놓친 경우 점수를 깎고 후보로 남길 수 있다. 어느 쪽이든 grasp 위치 하나라도 못 찾으면 해당 후보는 탈락한다. [§3.2](https://arxiv.org/pdf/2612.46283v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.46283v1#page=12)

경유점마다 각 접촉 지점까지의 수평 거리를 mm로 구한다. 여기에 두 명령의 순번 차이만큼 2 mm씩 더하고 합이 가장 작은 지점을 고른다. 팔이 같은 화구에 두 번 가는 상황에서 어느 동작에 속하는지 가리는 데 명령 순서가 도움이 된다. 실제로 보정할지는 **수평 거리만** 보고 정한다. 영상에서 찾았다면 90 mm 미만, 지도에서 찾았다면 77 mm 미만인 경유점에 해당 anchor의 변위를 더한다. 멀리 떨어진 경유점은 그대로 둔다. 이때 높이와 손목 방향은 보존한다. [Eqs. 2–3](https://arxiv.org/pdf/2612.46283v1#page=3) · [설정값](https://arxiv.org/pdf/2612.46283v1#page=12)

### 찾은 program을 실행할지는 누가 정할까?

미리 준비한 controller는 영상과 지도에서 각각 후보를 최대 두 개 남기고, 각 방식에서 점수가 가장 높은 경로는 길이를 줄인 버전도 검토한다. 접근 높이를 낮추고 여러 번에 나눴던 운반 동작을 들어 올리기, 수평 이동, 내려놓기로 줄일 수 있다. 그릇을 옮기는 예에서는 grasp와 release를 보정한 변위의 크기가 각각 101 mm와 8 mm였다. 두 지점을 맞춘 다음 경로를 줄이는 단계에서 운반 높이는 144 mm로 유지하고 접근 높이만 132.8 mm에서 100.8 mm로 낮췄다. [Appendix B.1](https://arxiv.org/pdf/2612.46283v1#page=12)

저자들은 어느 후보를 실행할지 가르치기 위해 같은 학습용 초기 상태에서 여러 후보를 실행해 봤다. 이때는 언어 모델이 복구를 도와주지 않는다. 초기 상태 260개에서 실행 가능한 후보 1,313개를 얻었다. 성공하면 1점, 실패하면 0점에서 출발한다. 허용된 동작 수 중 사용한 비율에 0.19를 곱해 빼고, 걸린 시간을 7초로 나눈 값과 1 중 작은 쪽에 0.035를 곱해 한 번 더 뺀다. 실제로 성공한 후보는 시간과 동작을 아무리 많이 썼어도 0.775점 이상을 받는다. [Eq. 4](https://arxiv.org/pdf/2612.46283v1#page=3) · [Table 34](https://arxiv.org/pdf/2612.46283v1#page=25)

무작위로 분할 기준을 정하는 결정 트리 128개가 영상의 일치도, 접촉 지점의 변위, 경로의 모양, 지시문에 들어 있는 단어, 경로 단축 여부 등 feature 29개로 이 점수를 예측한다. 저자들은 학습에 쓴 각 상태에서 성공한 기록 중 program으로 만들 수 있는 가장 짧은 것을 추가한 뒤 library와 selector를 고정했다. 예측한 점수에서는 성공과 실패의 순서가 뒤바뀔 수도 있다. 1위 후보의 예측값이 0.15를 넘어야 실행한다. 적절한 후보가 없으면 아직 팔을 움직이지 않은 상태에서 Fast-RUA⋆가 계획을 세운다. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=3) · [Appendix B](https://arxiv.org/pdf/2612.46283v1#page=12)

### 제어권을 넘길 때 복구할 기회가 얼마나 남을까?

실행 중에는 목표에 닿을 수 있는지, 도달한 위치가 얼마나 어긋났는지, 물체를 잡고 있는지 확인한다. 팔을 멀리 뻗어야 하면 손목의 pitch를 바꿔 볼 수 있다. 공개 코드에서는 gripper를 닫기 직전에 하강이 일찍 멈춰도 수평 오차가 24 mm 미만이고 수직 오차가 −12 mm보다 크고 +46 mm보다 작으면 닫기를 허용할 수 있다. 닫은 다음에는 실제로 잡힌 물체가 있는지 확인한다. 허공을 잡았거나 움직임을 가로막는 문제를 해결하지 못하면 program을 중단한다. 언어 agent가 새 영상과 gripper 상태, 직전 시도에 관한 설명을 받는다. 이미 달라진 장면도, 지금까지 쓴 동작 수도 그대로 이어진다. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=4) · [복구 조건](https://github.com/chenkangjie1123/Instant-RUA/blob/main/instant_rua/repair.py) · [제어권 전환](https://github.com/chenkangjie1123/Instant-RUA/blob/main/instant_rua/controller.py)

{% assign pots = page.figures[1] %}
{% include paper-figure.html figure=pots lang="ko" %}

다시 두 포트로 돌아가 보자. 접촉 지점마다 따로 보정한 Local은 모델을 한 번도 부르지 않고 346번째 step에서 5.60초 만에 끝냈다. 평균 변위를 적용한 Mean은 357번째 step에서 언어 agent에 제어권을 넘겼고, 520개 중 복구에 쓸 수 있는 동작은 163개 남았다. 모델의 답을 15번 받았어도 결국 동작 수를 다 쓰고 실패했다. 총 122.23초가 걸렸다. Simulator는 gripper를 아직 열지 않았더라도 목표 조건이 처음으로 성립한 순간에 성공을 기록한다. 영상이 잘 맞았거나 준비한 명령을 끝까지 실행했다는 사실만으로는 성공 판정을 받을 수 없다. [Fig. 12a](https://arxiv.org/pdf/2612.46283v1#page=23) · [판정 규칙, §4.1](https://arxiv.org/pdf/2612.46283v1#page=4)

두 번째 줄에서 접시를 밀 때는 결과가 뒤집힌다. 각 변위가 평균에서 벗어난 거리는 최대 4.6 mm였고, 미는 동안 접시가 기울었다. Mean은 94번째 step에서 성공했다. Local은 106번째에 제어권을 넘겼고 300번째에 실패했다. 모카포트와 접시 사례 모두 두 방법이 함께 성공한 경우만으로 계산하는 속도비에서는 빠진다. [Fig. 12b](https://arxiv.org/pdf/2612.46283v1#page=23)

## 검증 결과

### Skill을 그대로 두고 library만 추가하면 무엇이 달라질까?

LIBERO 실험에는 20 Hz로 제어하는 모의 Panda 로봇과 gripper를 썼다. 정면 카메라와 손목 카메라 영상, 로봇 상태를 관측한다. 비교할 때는 초기 상태와 영상, 지시문, 연산 장치, 허용된 동작 수와 시간을 맞췄다. 직접 동작을 실행할 때는 보정된 RGB-D와 simulator가 제공하는 로봇 mask를 쓴다. 동작을 고를 때 물체의 정답 pose나 성공 판정 조건을 조회할 수 없다. Fast-RUA⋆는 Fast-RUA-27B-RL을 greedy decoding으로 실행하면서 DFlash2로 미리 생성한 token을 검증하고 같은 episode에서 앞부분의 계산 결과를 재사용한다. Instant-RUA도 도움이 필요하면 같은 서비스를 부른다. [§4.1](https://arxiv.org/pdf/2612.46283v1#page=4) · [Appendix G](https://arxiv.org/pdf/2612.46283v1#page=17) · [카메라 대조 기록](https://github.com/chenkangjie1123/Instant-RUA/blob/main/metrics/README.md)

재사용의 효과를 보려면 23번과 24번 배치에서 LIBERO 80건과 LIBERO-PRO 48건을 다시 실행한 비교가 유용하다. 기하 정보를 쓰는 skill과 언어 모델을 통한 복구를 양쪽에 남긴다. Library가 없으면 skill로 해결할 수 없는 작업은 바로 모델에 맡긴다. Library를 추가하면 모델을 부르기 전에 현재 장면에 맞춰 보정한 program을 실행할 기회가 생긴다. [Table 2a](https://arxiv.org/pdf/2612.46283v1#page=6)

| Panda simulation · 같은 초기 상태 128개 | 모델 호출 없이 성공 | 최종 성공 | 실패 시간 포함 성공당 비용 |
| --- | ---: | ---: | ---: |
| Skill과 복구 | 55건 | 118건 | 66.81초 |
| Library와 복구 | 92건 | 114건 | 48.10초 |
| Skill, library와 복구 | 107건 | 118건 | 38.76초 |

Library를 추가하자 모델을 부르지 않고 끝낸 횟수가 55건에서 107건으로 늘었지만 최종 성공은 두 조건 모두 128건 중 118건이었다. 한쪽만 성공한 경우가 각각 두 건씩 있었다. 둘 다 성공한 116건에서 평균 응답 수는 3.94회에서 0.77회로, 평균 소요 시간은 31.22초에서 8.71초로 줄었다. 이 수치는 Appendix K에서 두 조건만 짝지어 계산한 평균이다. Table 2a의 평균은 다섯 controller가 모두 성공한 110건을 쓴다. 여기서 library가 주로 줄인 것은 agent가 이미 끝낼 수 있던 작업의 계획 시간이다. [§4.4](https://arxiv.org/pdf/2612.46283v1#page=6) · [Table 25](https://arxiv.org/pdf/2612.46283v1#page=21)

그러면 학습한 selector가 꼭 필요할까? 같은 128건을 다시 실행하자 추가로 모델 호출 없이 성공한 52건 중 50건은 확장 전 library에서 영상 유사도로만 순위를 정해도 성공했다. 확장한 library와 학습한 selector를 함께 쓰면 둘 다 성공한 115건에서 평균 2.57 step을 아꼈지만 실패 시간까지 포함한 성공당 비용은 5.02초 더 들었다. Long task 한 개를 빼면 비용 차이의 방향이 바뀌었다. [Table 26](https://arxiv.org/pdf/2612.46283v1#page=21)

### 놓을 위치에도 별도 보정이 필요할까?

다른 실험에서는 현재 장면과 가장 비슷한 program 하나를 골라 고정했다. 초기 상태 192개 중 후보가 나온 149건을 모두 받아들였다. Skill, 경로 단축, 언어 모델 복구를 끄고 관측, 영상에서 찾은 대응점, 각 경유점에 배정한 anchor와 국소 복구 규칙을 맞췄다. 수평 좌표 중 어느 지점에 어떤 보정을 적용하는지만 바꿨다. [Appendix N, Table 32](https://arxiv.org/pdf/2612.46283v1#page=24)

평균 변위를 일괄 적용하면 113건에 성공했다. 한 번의 평면 강체 변환으로 회전과 이동을 함께 맞추면 anchor에 적용할 때 117건, 경유점에 적용할 때 118건에 성공했다. Grasp나 처음 밀기 시작하는 위치만 옮겨도 127건에 성공했다. 나머지 접촉 지점까지 보정하면 132건이었다. Grasp 쪽만 보정할 때와 비교해 Local만 성공한 경우는 여섯 건, 반대는 한 건이었다. 이 비교의 다중 검정 보정 후 p값은 0.125였다. 장면 전체에 같은 변환을 적용하면 놓치는 것이 있다는 근거는 뚜렷하다. 목적지까지 매번 보정해야 하는지는 덜 분명하다. Grasp 이외의 지점에서 추정한 변위가 20 mm 이상인 경우가 11건에 불과했다. [Table 32와 접촉 지점별 분석](https://arxiv.org/pdf/2612.46283v1#page=24)

### 8.44배의 속도 차이는 어디서 나왔을까?

미리 준비한 controller의 주 실험은 LIBERO 계열 224건에 robosuite, MimicGen, Meta-World의 144건을 더한다. 뒤의 세 환경에서는 Panda 또는 Sawyer를 위한 skill과 복구만 사용했다. Fast-RUA⋆와 비교해 늘어난 성공 49건 중 32건이 이 144건에서 나왔다. Shelf와 Bread 두 작업에서만 29건 차이가 났다. 선반 위치를 찾을 때는 눈에 보이는 표식이 있었고 빵을 놓는 위치는 일정했다. [§4.5](https://arxiv.org/pdf/2612.46283v1#page=6) · [Tables 7–8](https://arxiv.org/pdf/2612.46283v1#page=13)

| 여섯 simulation suite · 미리 준비한 조건 | Fast-RUA⋆ | Instant-RUA |
| --- | ---: | ---: |
| 전체 368건 중 최초 성공 판정 | 304건 (82.6%) | 353건 (95.9%) |
| 둘 다 성공한 301건의 평균 소요 시간 | 55.16초 | 6.53초 |
| 같은 301건에서 모델의 평균 응답 수 | 7.62회 | 0.45회 |
| 전체 소요 시간을 각 방법의 성공 건수로 나눈 값 | 131.58초 | 21.11초 |

Success rate 차이는 13.32%p다. 속도비는 두 방식이 모두 성공한 301건에서 Fast-RUA⋆가 쓴 시간의 합을 Instant-RUA가 쓴 시간의 합으로 나눠 구한다. 이렇게 얻은 값이 8.44배다. 절약한 시간의 89.5%는 모델의 응답을 기다리는 시간이 줄면서 생겼다. 반면 Instant-RUA가 실패한 15건에 전체 시간의 71.2%가 들었다. 각 방법이 실패에 쓴 시간도 전부 더해 성공 한 건당 비용을 비교하면 비율은 6.23배로 내려간다. [Eq. 5](https://arxiv.org/pdf/2612.46283v1#page=4) · [Table 1a와 Fig. 3](https://arxiv.org/pdf/2612.46283v1#page=5)

{% assign times = page.figures[2] %}
{% include paper-figure.html figure=times lang="ko" %}

시간을 잴 때는 환경 초기화, 관측, 검색, 모델 요청, 실행, 복구, 기록을 포함한다. ZW810E에서 모델을 실행하고 CPU의 simulator는 실제 시간에 맞춰 기다리지 않고 계산 가능한 속도로 동작한다. 서버 기동, 공통 warm-up과 사전 준비는 측정에서 빠졌다. 미리 library를 만들려고 수집한 자료에 들어간 시간을 병렬로 돌린 각 worker에서 따로 재서 합치면 9.39시간이다. 이를 이후 실행에 나눠 부담시키면 두 방법이 함께 성공한 경우의 시간으로 계산할 때는 696건, 실패를 포함한 비용으로 계산할 때는 307건을 성공해야 준비 비용을 회수한다고 추산했다. 같은 작업 구성이 이어진다는 가정이며 시스템 개발, 학습과 검증 비용은 제외했다. [§4.1](https://arxiv.org/pdf/2612.46283v1#page=4) · [Appendix O, Fig. 13](https://arxiv.org/pdf/2612.46283v1#page=25)

물체를 놓은 뒤에는 성공 판정이 사라지기도 한다. 별도로 궤적을 재생하면서 gripper를 열고 잠시 위로 올린 뒤 기다렸다. 이 1.5초 중 마지막 0.5초 내내 목표 조건을 만족해야 한다고 바꾸면 LIBERO 계열 224건에서 Instant-RUA의 성공은 210건에서 201건으로, Fast-RUA⋆는 193건에서 187건으로 줄었다. [Appendix Q, Table 39](https://arxiv.org/pdf/2612.46283v1#page=27)

### 실행하면서 library를 직접 쌓으면 어떨까?

Online 실험에서는 이미 접한 LIBERO와 PRO의 task 변형 24개에 각각 빈 library를 할당했다. 변형마다 새 배치 여섯 개를 무작위 순서로 한 번씩 실행했다. Long task는 뺐다. 작업별 skill, 학습한 selector와 경로 단축을 쓰지 않는다. 영상 비교 점수가 가장 높은 유효 후보를 실행하고 후보가 없으면 Fast-RUA⋆에 계획을 요청한다. Simulator가 이번 방문의 결과를 판정한 뒤에야 성공한 동작을 program으로 만들어 저장할 수 있다. 이 기록은 같은 변형의 다음 방문부터 쓸 수 있고 모델의 가중치는 바뀌지 않는다. [Eq. 1](https://arxiv.org/pdf/2612.46283v1#page=2) · [§4.6](https://arxiv.org/pdf/2612.46283v1#page=7) · [Appendix J](https://arxiv.org/pdf/2612.46283v1#page=20)

{% assign visits = page.figures[3] %}
{% include paper-figure.html figure=visits lang="ko" %}

첫 방문에서는 모두 Fast-RUA⋆와 같은 동작을 실행했다. 양쪽 모두 24건 중 23건에 성공했다. 두 번째 방문에서는 저장된 program 23개가 전부 모델 호출 없이 통했다. 재방문 120건 전체에서 후보를 찾은 경우는 115건이다. 그중 112건은 바로 성공했고 두 건은 언어 모델의 도움으로 복구했다. 후보가 없던 다섯 건은 끝내 성공 사례를 하나도 얻지 못한 그릇 옮기기 작업 하나에서 나왔다. [Fig. 5와 Table 4](https://arxiv.org/pdf/2612.46283v1#page=8)

후보가 있었는데 실패한 한 건은 Object 1의 여섯 번째 방문이었다. 크림치즈를 잡으려는 gripper가 목표에 21.8 mm 못 미쳐 멈췄다. 두 baseline은 손목 pitch를 90°에서 80°로 바꿔 다시 내려갔다. Online controller는 바로 닫았다가 놓치고, 허용된 280 step 중 73개를 쓴 뒤에야 제어권을 넘겼다. 남은 207개로는 복구하지 못했다. 저자들은 성공 여부가 엇갈린 사례가 한 건뿐이라 두 방법의 신뢰도가 같다고 결론 내릴 수는 없다고 설명한다. [Appendix J](https://arxiv.org/pdf/2612.46283v1#page=20)

첫 방문과 메모리 처리 시간까지 포함한 144건에서 Fast-RUA⋆는 138건, online 방식은 137건에 성공했다. Success rate 차이는 −0.69%p다. 둘 다 성공한 137건에서 평균 step 수는 140.48개와 140.53개로 거의 같았다. 반면 모델의 평균 응답 수가 6.61회에서 1.18회로 줄었다. 평균 소요 시간은 48.00초에서 12.96초로 줄어 3.70배 차이가 났다. 실패 시간을 포함한 성공당 비용은 53.68초에서 19.18초로 줄어 2.80배 차이가 났다. 3.70배와 앞의 8.44배를 그대로 비교하면 작업 구성이 달라진 효과와 controller의 기능, 미리 쌓은 경험이 달라진 효과가 섞인다. [Tables 1a–b](https://arxiv.org/pdf/2612.46283v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.46283v1#page=8)

## 추가 분석

반복되는 조작이라면 필자는 접촉 지점마다 초기 관측과 명령 순번을 함께 저장하겠다. 두 물체를 잡는 위치를 따로 옮기면서도 같은 목적지에 첫 번째로 갈 때와 두 번째로 갈 때를 구별할 수 있다.

**한계(저자).** Selector는 program이 스스로 얼마나 잘 끝낼지를 학습한다. 늦게 제어권을 넘겨서 생기는 복구 비용은 학습 목표에서 빠져 있다. [§3.3](https://arxiv.org/pdf/2612.46283v1#page=4) · [결론](https://arxiv.org/pdf/2612.46283v1#page=8)

**확인 제안.** 하강이 처음 막힌 상태를 복원해 곧바로 제어권을 넘기는 경우, 손목 pitch를 조절하는 경우, 기존 조건대로 닫는 경우를 비교해 보자. 물체를 제대로 놓은 횟수, 제어권을 넘길 때 남은 step 수와 복구 실패를 포함한 소요 시간을 함께 잰다.

### 관련 논문

- [LazyRUA가 같은 episode에서 다시 측정한 목적지 좌표를 바로 사용하는 방법](/paper/p/2612.42814/)
- [Robota-RSI가 여러 작업에서 반복하는 검사를 모델이 호출할 수 있는 skill로 만드는 과정](/paper/p/2612.13193/)
- [FlashRUA가 허공을 잡은 뒤 다음 lift 명령을 중단하는 방법](/paper/p/2612.13580/)
