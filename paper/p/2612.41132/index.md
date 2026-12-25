---
layout: paper-brief
nav_exclude: true
section: paper
title: "COLD: Correcting Open-Loop Dexterous Trajectories from Reinforcement Learning with LLMs and Human Feedback"
description: "COLD lets an LLM edit a sim-trained dexterous hand trajectory from short comments and RGB-D recordings. Real-robot insertion went from 0/5 to 3/3 runs. Why is no success rate reported?"
paper_id: arxiv:2612.41132
permalink: /paper/p/2612.41132/
comment_id: paper-2612.41132
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Xing Liu", "Jun Wan", "Haochen Liu", "Zhenyu Zou", "Yunlong Dong"]
affiliations: ["Huazhong University of Science and Technology", "Principia AI"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41132v1
aliases: ["COLD", "Correcting Open-Loop Dexterous Trajectories"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41132v1
  - label: Project and videos
    url: https://prevalenter.github.io/COLD/
summary: "COLD replays a simulation-trained hand trajectory open loop on a real robot and lets an LLM edit it between runs, using the operator’s one or two sentences and the RGB-D and joint recordings. Within seven edits and 40 real runs, table-leg insertion went from 0/5 to 3/3 and the full 52 s assembly was completed once, with no retraining."
summary_ko: "COLD는 simulation에서 학습한 손 trajectory를 실물 로봇에서 open loop로 재생하고, 실행 사이마다 LLM이 작업자의 한두 문장과 RGB-D·관절 기록을 보고 trajectory를 고친다. 재학습 없이 편집 일곱 번과 실물 실행 40회 안에 탁자 다리 삽입이 0/5에서 3/3이 됐고, 52초 길이의 조립 전체는 한 번 완주했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.dexterous-manipulation, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.method, family.llm, family.vlm, agent.code-generation, agent.tool-use, agent.failure-recovery, goal.success-improvement, goal.sample-efficiency, release.demo-video]
featured_tags: [transfer.sim-to-real, eef.dexterous-hand, family.llm, execution.open-loop, task.assembly]
conditions:
  - label: "COLD loop · open-loop replay on a real 7-DoF arm with a GX4M hand, edited between runs by Claude Opus 5.6 · seven edits and 40 runs in one session"
    source: "§§III-A–III-C, IV-A–IV-B, Eqs. 3–5, Fig. 2, Tables II–III, PDF pp. 2–5"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, transfer.sim-to-real, mechanism.iterative-refinement, agent.self-verification, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, morphology.four-finger, morphology.fully-actuated, action.joint-position, execution.open-loop, modality.language, task.grasping, task.insertion, task.assembly, scenario.long-horizon, scenario.multi-stage, scenario.tabletop, object.rigid-object, evalcoverage.single-task-evaluation, protocol.qualitative-demo, metric.sample-count]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input, stage.offline-assessment]
      - [modality.point-cloud, cameraview.external-camera, origin.derived, use.planner-input, stage.offline-assessment]
      - [modality.proprioception, origin.measured, use.planner-input, stage.offline-assessment]
  - label: "Insertion on the real robot · v2 → v3 → v4 with the carry computed from the fitted leg pose · 0/5, 2/4 and 3/3 analyzed runs"
    source: "§III-C, Eq. 5, §IV-B, Table III, Figs. 2 and 4–5, PDF pp. 3–6"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, task.insertion, frame.wrist-frame, probe.error-analysis, metric.success-rate, metric.pose-error]
  - label: "Retreat and twist on the real robot · v5 → v6 → v7 · leg rotation and finger clearance reconstructed from depth images and joint angles"
    source: "§§IV-B–IV-C, Figs. 5–6, PDF pp. 5–6"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, task.assembly, probe.error-analysis, protocol.qualitative-demo, metric.pose-error]
  - label: "Source policies · three PPO stages in Isaac Lab on Newton with MuJoCo Warp, 4,096 environments · one 31.9 s rollout becomes the source trajectory"
    source: "§§III-A, IV-A, Table IV, PDF pp. 2, 4–5"
    tags: [evalenv.simulation, envframework.isaac-lab, sim.mujoco, learning.online-rl, backbone.rnn, backbone.mlp, traincoverage.single-task-training, action.joint-position, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, repro.hyperparameters, metric.success-rate]
    sensors:
      - [origin.privileged, use.critic-input, stage.training-only]
figures:
  - image: /paper/p/2612.41132/images/cold-fig2-correction-loop.png
    alt:
      en: "Overview diagram of COLD. Parallel RL training in simulation yields a policy and one rollout, the source trajectory. In the correction loop the robot runs the trajectory, a person comments, data are recorded, and an LLM with analysis tools returns a trajectory change."
      ko: "COLD 개요도. Simulation의 병렬 RL 학습에서 policy와 rollout 하나, 곧 source trajectory가 나온다. Correction loop에서는 로봇이 trajectory를 실행하고, 사람이 한마디 하고, 데이터가 기록되며, 분석 도구를 쓰는 LLM이 trajectory 수정을 내놓는다."
    caption:
      en: "Everything left of the blue box runs once. Inside it, the trajectory is executed three to five times, then two arrows lead to the LLM: orange for the person’s comment and blue for the recordings. The example is the failed insertion of v2, measured as 25 mm off."
      ko: "파란 상자 왼쪽은 한 번만 실행된다. 상자 안에서는 trajectory를 3–5회 실행한 뒤 두 화살표가 LLM으로 이어진다. 주황색은 사람의 말, 파란색은 기록이다. 예시는 삽입에 실패한 v2이며 25 mm 어긋난 것으로 측정됐다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.41132v1#page=3
  - image: /paper/p/2612.41132/images/cold-fig4-key-iterations.png
    alt:
      en: "Five photos of the real robot at key versions: v2 not inserted, v3 inserted, v4 released, v5 with the leg fallen out, and v7 with the leg screwed in."
      ko: "주요 버전의 실물 로봇 사진 다섯 장. v2는 삽입 실패, v3는 삽입, v4는 손을 놓은 상태, v5는 다리가 빠진 상태, v7은 다리를 돌려 조인 상태다."
    caption:
      en: "One selected moment per key version, from left to right. The v5 frame is the worst of its four analyzed runs and the v7 frame is the single complete run, so the photos show what changed between versions, not how often each outcome occurred."
      ko: "왼쪽부터 주요 버전마다 고른 한 장면이다. v5는 분석한 네 번 중 가장 나쁜 실행, v7은 한 번뿐인 완주 장면이다. 사진은 버전 사이에 무엇이 달라졌는지를 보여 줄 뿐, 각 결과가 얼마나 자주 나왔는지는 알려 주지 않는다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.41132v1#page=5
  - image: /paper/p/2612.41132/images/cold-fig6-retreat-clearance.png
    alt:
      en: "Camera images and renderings of the hand leaving the leg in v6 and v7, beside two plots of the distance from the leg to the index and middle fingers over trajectory time."
      ko: "v6과 v7에서 손이 다리를 놓고 빠져나가는 장면의 카메라 영상과 렌더링, 그리고 trajectory 시간에 따른 다리와 검지·중지 사이의 거리 그래프 두 개."
    caption:
      en: "Start with the plots on the right. In v6 (top, three runs) the orange middle-finger curves drop to the shaded band near 23 s, where contact cannot be told from the roughly 5 mm calibration error. One of them goes below zero, and one blue index-finger curve stays in the upper part of the band until about 23.4 s. In v7 (bottom, one run) both curves stay clear of it. The renderings on the left show the leg tilting with the hand in v6 and standing in v7."
      ko: "오른쪽 그래프부터 보자. v6(위, 세 번의 실행)에서는 주황색 중지 곡선이 23초 부근에서 음영 구간까지 내려간다. 이 구간에서는 약 5 mm의 calibration 오차 때문에 접촉 여부를 가릴 수 없다. 그중 한 곡선은 0 아래로 내려가고, 파란색 검지 곡선 하나는 23.4초 무렵까지 이 구간의 윗부분에 머문다. v7(아래, 한 번의 실행)에서는 두 곡선 모두 이 구간에 들어가지 않는다. 왼쪽 렌더링에서는 v6의 다리가 손을 따라 기울고 v7의 다리는 서 있다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.41132v1#page=6
  - image: /paper/p/2612.41132/images/cold-fig5-stages-and-twist.png
    alt:
      en: "Left plot: unwanted leg rotation per run for versions v4 to v7, with green bands marking the version in which each stage first worked. Right plot: leg rotation over time during the twist for v5, v6 and v7."
      ko: "왼쪽 그래프는 v4부터 v7까지 실행별로 손이 일으킨 다리 회전이고, 초록색 띠는 각 단계가 처음 성공한 버전을 표시한다. 오른쪽 그래프는 v5, v6, v7에서 twist 동안 시간에 따른 다리 회전이다."
    caption:
      en: "Count the dots on the left before reading the trend: three runs for v4, four for v5, three for v6 and one for v7. On the right each line is one selected run (the least rotation for v5, the most for v6, the complete run for v7). The open circles are end points of other runs that completed the twist: two for v5 that nearly coincide near 170°, and one for v6 near 90°. The v7 line flattens near 458° while the fingers keep moving."
      ko: "왼쪽에서는 추세보다 점의 수를 먼저 세자. v4는 세 번, v5는 네 번, v6은 세 번, v7은 한 번이다. 오른쪽의 선은 각각 고른 실행 하나다. v5는 가장 적게 돈 실행, v6은 가장 많이 돈 실행, v7은 완주한 실행이다. 빈 원은 twist를 끝까지 마친 다른 실행의 최종 각도다. v5의 빈 원 두 개는 170° 부근에서 거의 겹치고, v6의 빈 원 하나는 90° 부근에 있다. v7의 선은 손가락이 계속 움직이는데도 458° 부근에서 평평해진다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.41132v1#page=6
---

## At a Glance

- **Problem.** A finger motion that turns a table leg almost three times in simulation turned it less than half a turn on the real robot. Such failures are easy to see, but converting a spoken remark into new targets for 23 joints has needed an expert, another round of training or a teleoperation rig.
- **Contribution.** COLD keeps the RL policy fixed and treats one of its rollouts as a program that the robot replays open loop. Between batches of runs, an LLM reads the operator’s one or two sentences and the recordings and rewrites part of the trajectory.
- **Novelty.** The comment usually names only a symptom. The model finds the cause by measuring the recordings with scripts it writes itself, and its edit must be built from a few named operations and pass joint, speed and clearance limits before the robot moves.
- **Evidence.** On a 7-DoF arm with a 16-DoF hand, two edits took insertion from 0/5 to 2/4 to 3/3 analyzed runs. After seven edits and 40 real runs, the full 52 s task was completed once, 2 h 24 min after the first trial.
- **Limitation.** The study covers one task, one object, one operator and one session. The final trajectory has a single complete run, so the authors give no success rate, and they compare against no other method.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### An upright leg that still misses the hole

The robot has grasped a 3-D printed table leg and carried it over the table top. In the trajectory version called v2, the wrist turns the leg upright and lowers it toward a threaded hole. The thread end comes down beside the hole, five times in five runs. The operator who watched says only this: “It misses the hole and shakes on arrival. Maybe use the point cloud.” What has to come back is a new list of joint targets, 23 numbers for each of 30 steps per second, that stays within the robot’s limits. [Table III][p5] · [Fig. 2][p3]

### What is replayed and what stays fixed

The starting material comes from simulation. Three PPO policies, one per stage, grasp the leg and move it to a pre-insertion pose, insert it until the thread catches, then reposition the hand and screw. One successful rollout of 31.9 s, stored as targets for 7 arm joints and 16 hand joints at 30 Hz, is the source trajectory τ₀. The real robot replays it *open loop*: nothing it senses during a run changes the commands. Every run therefore repeats the same commands, so a failure can be tied to a moment in the motion and a correction can be checked before it is executed. Outcomes still vary, because the initial pose of the leg and the contacts differ slightly, so each version is run three to five times before anything is changed. [§III-A][p2] · [§III-B][p3] · [§IV-A][p4]

| Component | Receives | Returns | During the loop |
| --- | --- | --- | --- |
| Source policies, three PPO stages in simulation | Simulated observations of the robot and the object | One 31.9 s rollout, τ₀ | Fixed, never retrained |
| Robot, a 7-DoF arm with a 16-joint hand | Version τₖ, 23 joint targets per step at 30 Hz | Three to five runs, recorded as RGB-D video, commanded and measured joint angles and motor currents on a common clock | Replays only. The operator starts each run and can stop it |
| Operator | The runs, as watched | One or two sentences on what went wrong, sometimes with a wish or a hint on method | No teleoperation |
| LLM, Claude Opus 5.6 used as a coding agent | τₖ, the comment and the recordings | A change Δτₖ built from named operations, with a written reason | Weights fixed. It writes its own analysis scripts |
| Check program | τₖ₊₁ = τₖ ⊕ Δτₖ | Pass, or the limit that was violated | Limits set in advance |

The ⊕ replaces a plain sum because a change can also append or retime a segment. The loop contains no loss, reward or gradient. The paper writes the goal as the probability of success on the real robot, maximized over trajectories that satisfy the limits, and notes that it cannot be optimized directly because the robot returns neither a reward nor a gradient. The LLM stands where an optimizer would, and it reads observations only between runs. [Eqs. 3–4][p3]

### From one sentence to a new carry

How did v2 come to miss? The paper and the condensed dialogue on the authors’ project page, which they translated from the original Chinese conversation, give the history. The first replay stopped at the pre-insertion pose at 11.2 s. The robot grasped the leg in all five runs, but in four of them the leg arrived tilted by about 20°, against 6° in simulation (dialogue). The LLM first blamed a finger that opened too early and bent two fingers by 5° more, the largest finger offset one edit may apply. The tilt did not change. Since it pointed the same way every time, the next edit removed it with a fixed wrist motion that turned the leg upright and then lowered it. A first plan was rejected because one joint reached 63°/s, and the revised plan stayed at 12°/s (dialogue). The result was v2, with the leg upright and the thread end 12 to 25 mm beside the hole. [§IV-B][p4] · [Table III][p5] · [Dialogue, Edits 1–2][dialogue]

Following the operator’s hint, the LLM fitted the whole leg to the point cloud of each run. In three runs the leg had scraped the table part and ended 25 mm off, and in the other two it was held 3 cm higher in the hand and ended 12 mm off (dialogue). The diagnosis pointed at the model’s own previous edit. The trajectory had been cut at 11.2 s while the arm was still moving, and a late finger motion let the leg slide about 1.5 cm in the hand. The new change froze the fingers at 8.7 s, before the slip, and replaced the rest of the motion with one smooth carry to a point above the hole followed by a straight descent. [§III-C][p4] · [Dialogue, Edit 3][dialogue]

The carry is computed from the grasp as measured on the robot. While the grasp is stable, the LLM fits the leg axis a and the thread end p to the point cloud and expresses both in the wrist frame. It takes the smallest wrist rotation R⋆ from the current one that makes the rotated axis vertical, leaving the yaw ψ about the vertical free. With the hole at h and a hover height δ, the wrist position is `x⋆ = h + δ ẑ − R_z(ψ) R⋆ p`, which places the thread end, not the palm, at height δ straight above the hole. Inverse kinematics gives the joint angles, and the arm moves there on a smooth path that starts at its current velocity and ends at rest. On the next four runs the thread end entered the hole every time, and two runs completed the insertion. [Eq. 5][p4] · [§IV-B][p4]

### A small vocabulary and a limit check

The LLM may not rewrite joint targets freely. The authors argue that free changes to all 23 numbers at every step would be hard to check and to discuss, so each change is composed from a small set of operations, six in the paper’s table. Offset and Timing shift or retime part of the motion. Extend appends wrist motions with the grasp fixed. Carry, used above, freezes the fingers, moves the held object above the hole and then straight down. Release opens the fingers, backs the hand off, raises it and moves it to a new wrist pose. Twist plays the RL finger motion with the arm fixed and can repeat a cycle, park a finger or shift a contact. The set was not closed. The paper says the LLM added an operation when a diagnosis called for one, without saying which ones were added in this session. [§III-C][p4] · [Table II][p4]

Before execution a program checks the new trajectory against fixed limits. Joints stay within their hardware range, fingers move at no more than 1.5 rad/s and planned arm motions at no more than 15°/s. The hand keeps at least 4 mm of clearance to the table part, and one edit may offset a finger joint by at most 5°. On a violation the program reports the limit and the LLM revises the change, as with the 63°/s plan above. Otherwise the operator starts the next three to five runs. [§III-B][p3] · [§IV-A][p4]

DemoEvo starts from a similar premise, a replay as the first program and a coding agent that rewrites it. It does the rewriting inside a reconstructed simulator and keeps an edit only when completion does not drop and either the motion gets faster or the set of remaining failures shrinks ([DemoEvo’s rule for keeping an edit](/paper/p/2612.19550/)). COLD has no simulator in its loop. An edit is admitted by the limit check and then judged on a handful of real runs that the operator watches.

### Seven edits in order

The loop repeats until the whole task succeeds. Entries marked † come from the project page. The rest follows Table III and §IV-B of the paper, where the comments are shortened and translated by the authors. The run counts for v5 and v6 appear in Figs. 4 and 6. [Table III][p5] · [Real-Robot Refinement][real] · [Correction Dialogue][dialogue]

| Version | Operator comment before the edit | Edit | Analyzed runs and outcome |
| --- | --- | --- | --- |
| v0 | None. Source segment up to 11.2 s | None | 5 runs. Grasped 5/5, tilted about 20° in four† |
| v1† | “Analyze the five recorded runs.” | Bend the middle and ring fingers 5° more | 3 runs. Tilt still about 20° |
| v2 | “Check whether it aligns with the hole, and add the insertion.” | Turn the leg upright, then lower it | 5 runs. Inserted 0/5, thread end 12–25 mm off |
| v3 | “It misses the hole and shakes on arrival. Maybe use the point cloud.” | Freeze the fingers earlier, one smooth carry above the hole | 4 runs. Thread end in the hole 4/4, inserted 2/4 |
| v4 | “Insertion looks fine. Add the release and the approach for screwing.” | Shift the target, go 6 mm deeper, add the release | 3 runs. Inserted 3/3, hand drags the leg while leaving |
| v5 | “The middle finger hits the leg. Add about 10 s of twisting.” | Back off before rising, add the RL finger motion for twisting | 4 runs. Leg turns up to 171°, falls out in 1/4 |
| v6† | “The middle finger still pushes. Approach faster and twist for 16 s.” | Shift the middle-finger contact outward, overlap release, retreat and wrist motion | 3 runs. Leg turns up to 260°, hand still tilts it |
| v7 | “The middle finger still knocks the leg over. Twist for 20 s.” | Open the index and middle fingers first, back off farther, then rise | 1 analyzed run. Complete, leg turns 458° |

From the last run of one version to the next version took 5 to 15 minutes, including the operator’s comment. The trajectory grew from 11.2 s in v0 to 51.9 s in v7, and the first 8.7 s of the final version are still the RL motion. [§IV-A][p4] · [§IV-B][p4]

{% assign keyframes = page.figures[1] %}{% include paper-figure.html figure=keyframes lang="en" %}

### The contact that lasted about one second

After insertion worked, the last three edits chased one problem: the hand disturbed the leg while letting go of it. Version v6 overlapped the release, the retreat and the wrist motion to save time, and the rotation that the leaving hand imposed on the leg grew from 7–11° in v4 to 17–29°. The operator said the middle finger still knocked the leg over. The LLM reconstructed the hand from the measured joint angles and the leg from its fitted pose, then computed the distance from the leg to the nearest point of the index and middle fingers. In all three analyzed runs of v6 the middle finger came within 6 mm of the leg between 22.3 and 23.7 s, and that was when the leg turned. With a calibration error of about 5 mm, the paper treats this as contact. The seventh edit changed the order of the motion: the index and middle fingers open first, and the hand backs off before it rises. In the one analyzed run of v7, both fingers stayed more than 30 mm away during the same interval, the unwanted rotation was below 1°, and the leg turned 458° within about 15 s. It then stopped although the fingers kept moving, which the authors read as a tightened thread. The blocking contact had lasted little more than one second in a motion of almost one minute. [§IV-B][p5] · [Fig. 6][p6] · [Fig. 5][p6]

{% assign retreat = page.figures[2] %}{% include paper-figure.html figure=retreat lang="en" %}

## Evidence

All real-robot evidence comes from one setup: a 7-DoF arm, whose model the paper does not name, with a GX4M hand from the GEX platform that has four fingers and 16 independently actuated joints, and a fixed RGB-D camera recording 640 × 480 images at 30 Hz. The recordings are the RGB-D stream, commanded and measured joint angles and motor currents. The paper mentions no tactile or force-torque sensor. The task is the authors’ own. The robot picks up a table leg lying on a surface, inserts its threaded end into a hole in the table top and screws it in. The parts follow the geometry of the screwing task in Play2Perfect, scaled by 1.3 and 3-D printed, with a leg 162.5 mm long and a thread pitch of 12.19 mm. [§IV-A][p4] · [§II-A][p2]

The source policies were trained in Isaac Lab with PPO in 4,096 parallel environments, on Newton with MuJoCo Warp, with randomized mass and friction and with observation and action noise. The actor is an LSTM followed by an MLP, and the critic receives privileged state. The thread is simplified in simulation: a smooth peg rests on a small plate whose depth follows the rotation of the leg. The paper has no baseline method. Each real-robot row below compares a trajectory version with an earlier one, on the runs the authors analyzed. [§IV-A][p4] · [Table IV][p5]

| Setting | Comparison | Result |
| --- | --- | --- |
| Simulation · source policies in Isaac Lab | Three stages run in sequence, no comparison method | Stage 3 alone 94.1%. All stages 208 of 256 episodes, 81.2%. [Table IV][p5] |
| Real robot · insertion | v2 → v3 → v4, two edits, analyzed runs of each version | Inserted **0/5 → 2/4 → 3/3**. Thread end 12–25 mm beside the hole in v2, inside it in 4/4 runs of v3. [Table III][p5] · [§IV-B][p4] |
| Real robot · retreat | Leg rotation caused by the leaving hand, measured from depth images | 7–11° in v4, 17–29° in v6, below 1° in the one analyzed run of v7. [Fig. 5][p6] |
| Real robot · twist | Leg rotation during the twist | At most 171° in v5 and 260° in v6. 458° within about 15 s in the one analyzed run of v7. [Fig. 5][p6] |
| Simulation and real robot · the same 11.1 s finger motion | The twist used in v5, played in both | About 1030° in simulation, 88–171° on the robot. [§IV-C][p5] |
| Real robot · whole 52 s task | v7, no baseline | One complete run, 2 h 24 min after the first trial, with the leg 3.6° from vertical. One more run excluded. 40 real runs in total. [Abstract][p1] · [§V][p6] |

{% assign rotation = page.figures[3] %}{% include paper-figure.html figure=rotation lang="en" %}

### What 0/5 → 3/3 does and does not say

Between v2 and v4 the robot, the object, the operator and the session stayed the same, and the trajectory changed twice. That makes insertion the cleanest comparison in the paper. If the eight runs are treated as independent trials, a change from 0 of 5 to 3 of 3 is unlikely to be chance (Fisher’s exact test, p ≈ 0.018, my calculation). The same counts say little about how reliable v4 is, since the exact 95% confidence interval for 3 successes in 3 runs spans 29% to 100% (my calculation). Both figures assume that every run was counted, and the paper states that some runs were excluded by the operator without giving the rule. The two sources itemize outcomes for 28 runs, namely 5, 3, 5, 4, 3, 4, 3 and 1 for v0 through v7, while the abstract reports 40 real runs (my count). The other 12, which include one excluded run of v7, have no reported outcome. [§V][p6] · [Abstract][p1]

The whole task has one complete run and one excluded run, so the paper gives no success rate. The project page says the result shows feasibility and not reliability. The twist row has the same weakness. It sets the one analyzed run of v7 against the best run of v5 and of v6, and runs of one version differ widely: the v5 runs that completed the twist ended between 88° and 171°, and the two of v6 near 90° and 260° (the 90° is my reading of the open circle in Fig. 5). [§V][p6] · [Fig. 5][p6] · [Project page, Limitations][limits]

The measurements carry their own margin. Everything is reconstructed from a single camera with a calibration error of about 5 mm, by analysis code that the same LLM wrote, and no second instrument cross-checks it. The 6 mm finger distance in v6 therefore lies at the edge of the band where contact and clearance cannot be told apart, while the 30 mm in v7 lies well outside it. The plot shows the margin itself: one middle-finger curve of v6 reads about 3 mm below zero, as if the reconstructed finger were inside the leg. In one of the three v6 runs the nearest point of the index finger also stays within about 5 mm of the leg until roughly 23.4 s, a curve the paper does not discuss (both are my reading of Fig. 6). [§V][p6] · [Fig. 6][p6] · [Acknowledgment][p7]

The paper also does not compare COLD with another round of training, residual learning or an expert editing the trajectory by hand, so it cannot show that the loop is faster or better than those options. Dex-DAgger shows what such a comparison looks like for hand policies: corrective episodes collected through a leader glove, a retrained GR00T 2 and 20 trials per task for each method ([Dex-DAgger’s comparison of takeover and compliant correction](/paper/p/2612.10550/)). COLD’s authors name at least 20 runs per condition as a next step. [§V][p6] · [Table I][p2]

The row that plays the same finger motion in simulation and on the robot is evidence about the gap more than about the method. The LLM located the difference in the contacts: on the robot the middle finger pressed closer to the leg axis, 3 mm against 7 mm in simulation according to the dialogue, so the leg tilted instead of turning. Later edits moved the contacts and extended the twist to 20.2 s. The simulated speed was never reached, and the authors argue that it did not need to be. [§IV-C][p5] · [Dialogue, Edit 6][dialogue]

## Further Analysis

COLD targets the last step of sim-to-real transfer for long open-loop hand motions, where an offset of a few millimeters in one stage fails every stage after it. The design worth borrowing is the division of labor: a person names a symptom, the model has to locate and measure it in the recordings, and the fix must be written in a small vocabulary that a program can check before the robot moves. The trace also shows why each version is run several times and measured the same way. Two of the first three edits either did nothing or introduced a new fault, and the next batch of runs is what exposed them.

**Limitation (authors).** The evidence covers one task, one object, one operator and one session. The final trajectory has a single complete run, with one more run excluded. Versions were compared in sequence on few runs, some of them excluded by the operator, and there is no comparison against retraining, residual learning or manual editing by an expert. Execution is open loop, and all measurements come from one camera with a calibration error of about 5 mm. [§V][p6]

**Limitation (my reading).** The corrected result is still a fixed list of joint targets. At the third edit the LLM itself warns in the dialogue that “three of the eight runs so far hold the leg higher” and that a fixed trajectory cannot correct this. Version v7 is therefore tuned to the start poses and grasp heights that occurred in this session, and the paper does not report how far they can shift before a stage fails. Several comments also carry a method or a target, such as the point cloud or a 20 s twist, so the experiment does not separate what the model diagnosed from what the operator already knew. [Dialogue, Edit 3][dialogue] · [Table III][p5]

**Proposed check.** Freeze v7 and run it at least 20 times, the number the authors name, while logging the start pose of the leg and the grasp height at 8.7 s in every run. Reporting completion per stage against those two values would give a success rate and show whether failures concentrate in the high grasps that the dialogue already flagged. That is also where feedback during execution would be needed first.

### Related Papers

- [How SCALPEL chooses which earlier successes to replay after repairing one action of a code policy](/paper/p/2612.23648/)
- [How EvoDex revises a dexterous contact plan from object motion after a short prefix, with no operator](/paper/p/2612.32395/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Simulation에서 탁자 다리를 세 바퀴 가까이 돌리던 손가락 동작이 실물 로봇에서는 반 바퀴도 돌리지 못했다. 이런 실패는 눈으로 보면 바로 알 수 있지만, 그 한마디를 23개 관절의 새 목표값으로 바꾸려면 전문가의 수작업이나 추가 학습, teleoperation 장비가 필요했다.
- **기여.** COLD는 RL policy를 고정하고 그 rollout 하나를 로봇이 open loop로 재생하는 프로그램처럼 다룬다. 실행 묶음 사이마다 LLM이 작업자의 한두 문장과 기록을 읽고 trajectory의 일부를 고친다.
- **Novelty.** 작업자의 말은 대개 증상만 알려 준다. 원인은 모델이 직접 쓴 스크립트로 기록을 측정해 찾는다. 수정안은 이름이 붙은 몇 가지 operation으로 구성해야 하고, 관절·속도·간격 한계 검사를 통과해야 로봇이 실행한다.
- **검증.** 7-DoF 팔과 16-DoF 손을 쓴 실물 실험에서 두 번의 편집으로 삽입 성공이 분석한 실행 기준 0/5 → 2/4 → 3/3이 됐다. 편집 일곱 번과 실물 실행 40회를 거쳐, 첫 시도 후 2시간 24분 만에 52초 길이의 과제 전체를 한 번 완주했다.
- **한계.** Task 하나, 물체 하나, 작업자 한 명, session 한 번의 결과다. 최종 trajectory의 완주는 한 번뿐이어서 저자들은 success rate를 제시하지 않으며, 다른 방법과도 비교하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 똑바로 세웠는데도 구멍을 빗나간 다리

로봇이 3D 프린터로 만든 탁자 다리를 잡아 상판 위로 옮겼다. v2라는 trajectory 버전에서는 손목을 돌려 다리를 수직으로 세운 뒤 나사 구멍으로 내린다. 그런데 나사산이 있는 끝이 구멍 옆에 내려앉는다. 다섯 번 실행해 다섯 번 모두 그랬다. 지켜본 작업자의 말은 이것뿐이다. “구멍을 빗나가고 도착할 때 흔들린다. Point cloud를 써 보면 어떨까.” 이 말에서 나와야 하는 결과물은 로봇의 한계 안에 있는 새 관절 목표값 목록이다. 초당 30 step, step마다 숫자 23개다. [Table III][p5] · [Fig. 2][p3]

### 무엇을 재생하고 무엇을 고정하나

출발점은 simulation이다. 단계마다 하나씩 PPO로 학습한 세 policy가 다리를 잡아 pre-insertion pose로 옮기고, 나사산이 맞물릴 때까지 넣고, 손의 위치를 바꿔 돌려 조인다. 성공한 31.9초 길이의 rollout 하나를 팔 관절 7개와 손 관절 16개의 목표값으로 30 Hz마다 기록한 목록이 source trajectory τ₀다. 실물 로봇은 이 목록을 *open loop*로 재생한다. 실행 도중 감지한 값이 명령을 바꾸지 않는다는 뜻이다. 매 실행이 같은 명령을 반복하므로 실패를 동작의 특정 시점에 대응시킬 수 있고, 수정안은 실행 전에 검사할 수 있다. 다만 다리의 초기 자세와 접촉이 조금씩 달라 결과는 실행마다 다르다. 그래서 한 버전을 세 번에서 다섯 번 실행한 뒤에야 고친다. [§III-A][p2] · [§III-B][p3] · [§IV-A][p4]

| 구성 요소 | 받는 것 | 내놓는 것 | Loop 안에서의 상태 |
| --- | --- | --- | --- |
| Source policy, simulation에서 학습한 PPO 3단계 | Simulation 속 로봇과 물체의 observation | 31.9초 rollout 하나, 곧 τ₀ | 고정. 재학습하지 않는다 |
| 로봇, 7-DoF 팔과 관절 16개의 손 | 버전 τₖ. Step마다 관절 목표값 23개, 30 Hz | 3–5회 실행과 그 기록. RGB-D 영상, 명령한 관절각과 측정한 관절각, motor current를 같은 시계에 맞춰 남긴다 | 재생만 한다. 실행은 작업자가 시작하고 언제든 멈출 수 있다 |
| 작업자 | 지켜본 실행 | 무엇이 잘못됐는지에 대한 한두 문장. 바라는 점이나 방법에 대한 힌트가 들어가기도 한다 | Teleoperation은 하지 않는다 |
| LLM, coding agent로 쓴 Claude Opus 5.6 | τₖ, 작업자의 말, 기록 | 이름이 붙은 operation으로 구성한 수정 Δτₖ와 그 이유 | Weight는 고정. 분석 스크립트는 직접 작성한다 |
| 검사 프로그램 | τₖ₊₁ = τₖ ⊕ Δτₖ | 통과, 또는 위반한 한계 | 한계는 미리 정해 둔다 |

단순한 덧셈 대신 ⊕를 쓰는 이유는 수정이 구간을 덧붙이거나 시간을 다시 배분할 수도 있기 때문이다. 이 loop에는 loss도 reward도 gradient도 없다. 논문은 한계를 만족하는 trajectory 가운데 실물에서 성공할 확률이 가장 큰 것을 찾는 문제로 목표를 적으면서, 로봇이 reward도 gradient도 주지 않으므로 직접 최적화할 수 없다고 밝힌다. Optimizer가 있을 자리를 LLM이 맡고, LLM은 실행과 실행 사이에만 관측을 읽는다. [식 3–4][p3]

### 한 문장에서 새 carry 동작까지

v2는 어쩌다 구멍을 빗나가게 됐을까. 그 경위는 논문과 저자들의 프로젝트 페이지에 실린 대화 요약에 나온다. 이 요약은 저자들이 중국어로 나눈 원래 대화를 줄여서 옮긴 것이다. 첫 재생은 11.2초 시점의 pre-insertion pose에서 멈췄다. 로봇은 다섯 번 모두 다리를 잡았지만, 그중 네 번은 다리가 약 20° 기운 채 도착했다. Simulation에서는 6°였다(대화). LLM은 먼저 손가락 하나가 너무 일찍 열린다고 보고 두 손가락을 5° 더 굽혔다. 5°는 한 번의 편집이 손가락 관절에 줄 수 있는 가장 큰 offset이다. 기울기는 달라지지 않았다. 다리가 매번 같은 방향으로 기울었으므로, 다음 편집은 다리를 똑바로 세운 뒤 내리는 정해진 손목 동작으로 기울기를 없앴다. 첫 계획은 한 관절의 속도가 63°/s에 이르러 기각됐고, 다시 세운 계획은 12°/s였다(대화). 그 결과가 v2다. 다리는 똑바로 섰지만 나사산 끝은 구멍에서 12–25 mm 떨어진 곳에 내려왔다. [§IV-B][p4] · [Table III][p5] · [대화, Edit 1–2][dialogue]

작업자의 힌트대로 LLM은 실행마다 다리 전체를 point cloud에 맞췄다. 세 번의 실행에서는 다리가 상판 부품을 긁으며 25 mm 어긋났고, 나머지 두 번은 다리가 손안에서 3 cm 높게 잡혀 12 mm 어긋났다(대화). 진단이 가리킨 원인은 모델 자신의 직전 수정이었다. Trajectory가 팔이 아직 움직이던 11.2초에서 끊겼고, 뒤늦은 손가락 움직임 때문에 다리가 손안에서 약 1.5 cm 미끄러졌다. 새 수정은 미끄러지기 전인 8.7초에 손가락을 고정하고, 그 뒤의 동작 전체를 구멍 위 한 점까지 부드럽게 옮기는 carry 하나와 수직 하강으로 교체했다. [§III-C][p4] · [대화, Edit 3][dialogue]

Carry는 실물에서 측정한 파지로부터 계산한다. 파지가 안정된 구간에서 LLM은 다리의 축 a와 나사산 끝의 위치 p를 point cloud에 맞추고 둘 다 wrist frame으로 표현한다. 그다음 현재 자세에서 출발해, 회전된 축이 수직이 되게 하는 가장 작은 손목 회전 R⋆를 구한다. 수직축 둘레의 yaw ψ는 자유롭게 남긴다. 구멍의 위치를 h, 구멍 위에서 멈출 높이를 δ라 하면 손목 위치는 `x⋆ = h + δ ẑ − R_z(ψ) R⋆ p`다. 이 식은 손바닥이 아닌 나사산 끝을 구멍 바로 위 높이 δ에 놓는다. Inverse kinematics로 관절각을 구하고, 팔은 현재 속도에서 시작해 정지 상태로 끝나는 부드러운 경로를 따라 움직인다. 다음 네 번의 실행에서 나사산 끝은 매번 구멍에 들어갔고, 두 번은 삽입까지 마쳤다. [식 5][p4] · [§IV-B][p4]

### 적은 수의 operation과 한계 검사

LLM은 관절 목표값을 마음대로 고칠 수 없다. 저자들은 매 step의 숫자 23개를 자유롭게 바꾸면 검사하기도 논의하기도 어렵다고 보고, 모든 수정을 적은 수의 operation으로 구성하게 했다. 논문의 표에는 여섯 가지가 있다. Offset과 Timing은 동작의 일부를 옮기거나 시간을 조절한다. Extend는 파지를 고정한 채 손목 동작을 덧붙인다. 앞에서 쓴 Carry는 손가락을 고정하고, 잡은 물체를 구멍 위로 옮긴 뒤 수직으로 내린다. Release는 손가락을 열고, 손을 뒤로 물린 뒤 올려 새 손목 pose로 옮긴다. Twist는 팔을 고정하고 RL로 학습한 손가락 동작을 재생하며, 한 주기를 반복하거나 손가락 하나를 비켜 두거나 접촉 위치를 옮길 수 있다. 이 목록은 닫혀 있지 않았다. 논문은 진단에 필요할 때 LLM이 operation을 추가했다고 적지만, 이 session에서 어떤 것이 추가됐는지는 밝히지 않는다. [§III-C][p4] · [Table II][p4]

새 trajectory는 실행 전에 프로그램이 정해진 한계와 대조한다. 관절은 하드웨어 범위 안에 있어야 하고, 손가락은 1.5 rad/s, 계획된 팔 동작은 15°/s를 넘지 않는다. 손은 상판 부품과 4 mm 이상의 간격을 유지하고, 한 번의 편집이 손가락 관절에 주는 offset은 5° 이하다. 한계를 어기면 프로그램이 어느 한계인지 알려 주고 LLM이 수정안을 고친다. 앞의 63°/s 계획이 그런 경우다. 통과하면 작업자가 다음 3–5회 실행을 시작한다. [§III-B][p3] · [§IV-A][p4]

DemoEvo도 재생을 첫 프로그램으로 삼고 coding agent가 이를 고친다는 점에서 출발이 비슷하다. 다만 DemoEvo는 복원한 simulator 안에서 고치며, 완성도가 떨어지지 않으면서 동작이 빨라지거나 남은 실패의 집합이 줄어들 때만 수정을 채택한다([DemoEvo가 수정을 채택하는 규칙](/paper/p/2612.19550/)). COLD의 loop에는 simulator가 없다. 수정은 한계 검사를 통과하면 실행되고, 작업자가 지켜보는 몇 번의 실물 실행으로 평가된다.

### 일곱 번의 편집

Loop는 과제 전체가 성공할 때까지 반복된다. †가 붙은 항목은 프로젝트 페이지에서, 나머지는 논문의 Table III와 §IV-B에서 가져왔다. 작업자의 말은 저자들이 줄여서 영어로 옮긴 것을 다시 번역했다. v5와 v6의 실행 수는 Fig. 4와 Fig. 6에 나온다. [Table III][p5] · [Real-Robot Refinement][real] · [Correction Dialogue][dialogue]

| 버전 | 편집 전 작업자의 말 | 편집 | 분석한 실행과 결과 |
| --- | --- | --- | --- |
| v0 | 없음. 11.2초까지의 source 구간 | 없음 | 5회. 파지 5/5, 그중 네 번은 약 20° 기울어짐† |
| v1† | “기록한 다섯 번의 실행을 분석해 줘.” | 중지와 약지를 5° 더 굽힌다 | 3회. 기울기는 여전히 약 20° |
| v2 | “구멍과 정렬되는지 확인하고 삽입을 추가해 줘.” | 다리를 수직으로 세운 뒤 내린다 | 5회. 삽입 0/5, 나사산 끝이 12–25 mm 어긋남 |
| v3 | “구멍을 빗나가고 도착할 때 흔들린다. Point cloud를 써 보면 어떨까.” | 손가락을 더 일찍 고정하고, 구멍 위까지 한 번에 부드럽게 옮긴다 | 4회. 나사산 끝이 구멍에 들어감 4/4, 삽입 2/4 |
| v4 | “삽입은 괜찮아 보인다. 손을 놓는 동작과 돌리기 위한 접근을 추가해 줘.” | 목표 위치를 옮기고 6 mm 더 깊이 넣는다. Release를 추가한다 | 3회. 삽입 3/3, 손이 빠져나가며 다리를 끈다 |
| v5 | “중지가 다리를 친다. 돌리는 동작을 10초쯤 추가해 줘.” | 올라가기 전에 뒤로 물러난다. RL로 학습한 손가락 돌리기 동작을 추가한다 | 4회. 다리가 최대 171° 돌고, 한 번은 구멍에서 빠짐(1/4) |
| v6† | “중지가 여전히 민다. 더 빨리 접근하고 16초 동안 돌려 줘.” | 중지의 접촉 위치를 바깥으로 옮기고, release·retreat·손목 동작을 겹친다 | 3회. 다리가 최대 260° 돌고, 손이 여전히 다리를 기울인다 |
| v7 | “중지가 여전히 다리를 넘어뜨린다. 20초 동안 돌려 줘.” | 검지와 중지를 먼저 열고, 더 멀리 물러난 다음 올라간다 | 분석한 실행 1회. 완주, 다리가 458° 돈다 |

한 버전의 마지막 실행에서 다음 버전이 나오기까지는 작업자의 말을 포함해 5분에서 15분이 걸렸다. Trajectory는 v0의 11.2초에서 v7의 51.9초로 길어졌고, 최종 버전의 처음 8.7초는 여전히 RL이 만든 동작 그대로다. [§IV-A][p4] · [§IV-B][p4]

{% assign keyframes = page.figures[1] %}{% include paper-figure.html figure=keyframes lang="ko" %}

### 1초 남짓 이어진 접촉

삽입이 된 뒤 마지막 세 번의 편집은 한 가지 문제에 매달렸다. 손이 다리를 놓고 빠져나가면서 다리를 건드린다는 문제다. v6은 시간을 줄이려고 release, retreat, 손목 동작을 겹쳐 실행했고, 빠져나가는 손이 다리를 돌려 놓는 각도는 v4의 7–11°에서 17–29°로 커졌다. 작업자는 중지가 여전히 다리를 넘어뜨린다고 말했다. LLM은 측정한 관절각으로 손을, 맞춰 둔 pose로 다리를 복원한 뒤 다리에서 검지와 중지의 가장 가까운 점까지의 거리를 계산했다. v6의 분석한 실행 세 번 모두에서 22.3초와 23.7초 사이에 중지가 다리의 6 mm 이내로 들어왔고, 다리가 돌아간 것도 바로 이때였다. Calibration 오차가 약 5 mm이므로 논문은 이를 접촉으로 본다. 일곱 번째 편집은 동작의 순서를 바꿨다. 검지와 중지를 먼저 열고, 손이 뒤로 물러난 다음에 올라간다. v7의 분석한 실행 한 번에서 두 손가락은 같은 구간 동안 다리에서 30 mm 넘게 떨어져 있었고, 손 때문에 생긴 회전은 1° 미만이었으며, 다리는 약 15초 안에 458° 돌았다. 그 뒤로는 손가락이 계속 움직여도 다리가 더 돌지 않았는데, 저자들은 나사가 다 조여졌다는 뜻으로 해석한다. 과제를 가로막던 접촉은 1분 가까운 동작 가운데 1초 남짓 이어졌을 뿐이다. [§IV-B][p5] · [Fig. 6][p6] · [Fig. 5][p6]

{% assign retreat = page.figures[2] %}{% include paper-figure.html figure=retreat lang="ko" %}

## 검증 결과

실물 실험의 근거는 모두 한 가지 장비 구성에서 나왔다. 로봇은 7-DoF 팔에 GEX 플랫폼의 GX4M hand를 단 구성이다. 팔의 모델명은 논문에 나오지 않는다. 손은 손가락이 네 개이고 16개 관절이 각각 독립적으로 구동된다. 고정된 RGB-D 카메라 한 대가 640 × 480 영상을 30 Hz로 기록한다. 기록하는 데이터는 RGB-D 영상, 명령한 관절각과 측정한 관절각, motor current다. 논문에 tactile sensor나 force-torque sensor는 언급되지 않는다. Task는 저자들이 직접 구성했다. 로봇은 작업면에 놓인 탁자 다리를 집어, 나사산이 있는 끝을 상판의 구멍에 넣고 돌려 조인다. 부품은 Play2Perfect의 screwing task 형상을 1.3배로 키워 3D 프린터로 만들었고, 다리의 길이는 162.5 mm, 나사산의 pitch는 12.19 mm다. [§IV-A][p4] · [§II-A][p2]

Source policy는 Isaac Lab에서 PPO로, 4,096개의 병렬 환경에서 학습했다. 물리 계산에는 Newton with MuJoCo Warp를 썼고, 질량과 마찰을 randomize하고 observation과 action에 noise를 넣었다. Actor는 LSTM 뒤에 MLP를 붙인 구조이고 critic은 privileged state를 받는다. Simulation에서는 나사산을 단순화했다. 매끄러운 peg가 작은 판 위에 놓이고, 판의 깊이가 다리의 회전에 따라 달라진다. 비교할 baseline 방법은 없다. 아래 표의 실물 행은 모두 한 trajectory 버전을 이전 버전과 비교하며, 저자들이 분석한 실행만 센다. [§IV-A][p4] · [Table IV][p5]

| 환경 | 비교 | 결과 |
| --- | --- | --- |
| Simulation · Isaac Lab의 source policy | 세 단계를 차례로 실행, 비교 방법 없음 | 3단계 단독 94.1%. 전체 단계는 256 episode 중 208회, 81.2%. [Table IV][p5] |
| 실물 로봇 · 삽입 | v2 → v3 → v4, 편집 두 번, 버전별 분석한 실행 | 삽입 **0/5 → 2/4 → 3/3**. 나사산 끝은 v2에서 구멍 옆 12–25 mm, v3에서는 4/4회 구멍 안. [Table III][p5] · [§IV-B][p4] |
| 실물 로봇 · retreat | 빠져나가는 손이 일으킨 다리 회전, depth 영상으로 측정 | v4에서 7–11°, v6에서 17–29°, v7의 분석한 실행 한 번에서 1° 미만. [Fig. 5][p6] |
| 실물 로봇 · twist | Twist 동안의 다리 회전 | v5에서 최대 171°, v6에서 최대 260°. v7의 분석한 실행 한 번에서 약 15초 안에 458°. [Fig. 5][p6] |
| Simulation과 실물 로봇 · 같은 11.1초 손가락 동작 | v5에 쓴 twist를 양쪽에서 재생 | Simulation에서 약 1030°, 실물에서 88–171°. [§IV-C][p5] |
| 실물 로봇 · 52초 과제 전체 | v7, baseline 없음 | 완주 한 번. 첫 시도 후 2시간 24분, 다리는 수직에서 3.6°. 한 번의 실행은 제외. 실물 실행은 모두 40회. [초록][p1] · [§V][p6] |

{% assign rotation = page.figures[3] %}{% include paper-figure.html figure=rotation lang="ko" %}

### 0/5 → 3/3이 말해 주는 것과 말하지 않는 것

v2와 v4 사이에서 로봇, 물체, 작업자, session은 그대로였고 trajectory만 두 번 바뀌었다. 그래서 삽입은 이 논문에서 가장 깔끔한 비교다. 여덟 번의 실행을 독립 시행으로 본다면 5회 중 0회에서 3회 중 3회로의 변화가 우연일 가능성은 낮다(Fisher’s exact test, p ≈ 0.018, 필자의 계산). 하지만 같은 숫자로 v4가 얼마나 안정적인지는 거의 알 수 없다. 3회 중 3회 성공의 exact 95% 신뢰구간은 29%에서 100%에 걸친다(필자의 계산). 두 계산 모두 모든 실행을 셌다고 가정하는데, 논문은 작업자가 일부 실행을 제외했다고 밝히면서 그 기준은 적지 않았다. 두 자료에서 결과가 하나씩 확인되는 실행은 v0부터 v7까지 5, 3, 5, 4, 3, 4, 3, 1회로 모두 28회이고, 초록이 밝힌 실물 실행은 40회다(필자의 집계). 나머지 12회에는 v7에서 제외된 한 번이 포함되며 그 결과는 보고되지 않았다. [§V][p6] · [초록][p1]

과제 전체는 완주 한 번과 제외된 실행 한 번뿐이어서 논문은 success rate를 제시하지 않는다. 프로젝트 페이지는 이 결과가 feasibility를 보여 줄 뿐 reliability를 보여 주지는 않는다고 적는다. Twist 행에도 같은 약점이 있다. 이 행은 v7의 분석한 실행 한 번을 v5와 v6 각각의 가장 좋은 실행과 비교하는데, 같은 버전 안에서도 실행마다 차이가 크다. Twist를 끝까지 마친 v5의 실행들은 88°에서 171° 사이에서 끝났고, v6의 두 실행은 약 90°와 260°에서 끝났다(90°는 필자가 Fig. 5의 빈 원에서 읽은 값). [§V][p6] · [Fig. 5][p6] · [프로젝트 페이지, Limitations][limits]

측정에도 오차가 있다. 모든 값은 calibration 오차가 약 5 mm인 카메라 한 대의 기록에서, 같은 LLM이 작성한 분석 코드로 복원했고 이를 다른 계측 장비로 교차 확인하지는 않았다. 그래서 v6의 6 mm는 접촉과 간격을 구분할 수 없는 구간의 경계에 있고, v7의 30 mm는 그 구간에서 충분히 벗어나 있다. 이 오차는 그래프에서도 보인다. v6의 중지 곡선 하나는 0보다 약 3 mm 아래로 내려가는데, 복원한 손가락이 다리 안으로 들어간 것처럼 읽히는 값이다. 또 v6의 세 번 중 한 번의 실행에서는 검지의 가장 가까운 점도 23.4초 무렵까지 다리에서 약 5 mm 이내에 머문다. 논문은 이 곡선을 설명하지 않는다(둘 다 필자가 Fig. 6에서 읽은 값). [§V][p6] · [Fig. 6][p6] · [Acknowledgment][p7]

논문은 COLD를 추가 학습, residual learning, 전문가가 손으로 trajectory를 고치는 방법과도 비교하지 않았다. 따라서 이 loop가 그런 방법보다 빠르거나 낫다는 것은 보여 주지 못한다. Dex-DAgger는 손 policy에서 그런 비교가 어떤 모습인지 보여 준다. Leader glove로 교정 episode를 모으고 GR00T 2를 다시 학습한 뒤, 방법마다 task당 20회씩 평가했다([Dex-DAgger의 takeover와 compliant correction 비교](/paper/p/2612.10550/)). COLD의 저자들도 다음 단계로 조건당 20회 이상의 실행을 꼽는다. [§V][p6] · [Table I][p2]

같은 손가락 동작을 simulation과 실물에서 재생한 행은 방법보다는 gap에 관한 근거다. LLM은 차이가 접촉에 있다는 것을 찾았다. 실물에서는 중지가 다리의 축에 더 가까운 곳을 눌렀고(대화에 따르면 simulation의 7 mm에 비해 3 mm), 그래서 다리가 도는 대신 기울었다. 이후의 편집은 접촉 위치를 옮기고 twist를 20.2초로 늘렸다. Simulation의 회전 속도에는 끝내 미치지 못했지만, 저자들은 그럴 필요가 없다고 본다. [§IV-C][p5] · [대화, Edit 6][dialogue]

## 추가 분석

COLD가 겨냥하는 것은 길게 이어지는 open-loop 손 동작을 sim-to-real로 옮기는 마지막 단계다. 여기서는 한 단계에서 생긴 몇 mm의 오차가 뒤의 모든 단계를 실패하게 만든다. 가져갈 만한 설계는 역할 분담이다. 사람은 증상만 말하고, 모델은 기록에서 그 시점을 찾아 측정해야 하며, 수정은 프로그램이 실행 전에 검사할 수 있는 적은 수의 operation으로 써야 한다. 버전마다 여러 번 실행해 같은 방식으로 측정하는 이유도 앞의 과정에서 드러난다. 처음 세 번의 편집 가운데 두 번은 효과가 없거나 새로운 문제를 만들었고, 이를 드러낸 것은 다음 실행 묶음의 측정이었다.

**한계(저자).** 근거는 task 하나, 물체 하나, 작업자 한 명, session 한 번에 한정된다. 최종 trajectory의 완주는 한 번이고 한 번의 실행은 제외됐다. 버전들은 적은 수의 실행으로 순서대로 비교했고 일부 실행은 작업자가 제외했으며, 재학습·residual learning·전문가의 수동 편집과는 비교하지 않았다. 실행은 open loop이고 모든 측정은 calibration 오차가 약 5 mm인 카메라 한 대에서 나왔다. [§V][p6]

**한계(필자의 판단).** 고친 결과물도 여전히 고정된 관절 목표값 목록이다. 대화의 세 번째 편집에서 LLM은 “지금까지의 여덟 번 중 세 번은 다리가 더 높게 잡혔다”고 하면서, 고정된 trajectory로는 이를 바로잡을 수 없다고 스스로 적었다. 따라서 v7은 이 session에서 나타난 시작 자세와 파지 높이에 맞춰진 결과이며, 그 값들이 얼마나 달라져도 각 단계가 버티는지는 논문에 없다. 또 작업자의 말 몇 개에는 point cloud나 20초 twist처럼 방법이나 목표가 들어 있어, 이 실험으로는 모델이 진단한 것과 작업자가 이미 알고 있던 것을 구분할 수 없다. [대화, Edit 3][dialogue] · [Table III][p5]

**확인 제안.** v7을 고정하고 저자들이 꼽은 수인 20회 이상 실행하면서, 매번 다리의 시작 자세와 8.7초 시점의 파지 높이를 기록해 보자. 단계별 완료 여부를 이 두 값에 대해 정리하면 success rate를 얻을 수 있고, 실패가 대화에서 이미 지적된 높은 파지에 몰리는지도 확인할 수 있다. 실행 중 feedback이 가장 먼저 필요한 지점도 거기서 드러난다.

[p1]: https://arxiv.org/pdf/2612.41132v1#page=1
[p2]: https://arxiv.org/pdf/2612.41132v1#page=2
[p3]: https://arxiv.org/pdf/2612.41132v1#page=3
[p4]: https://arxiv.org/pdf/2612.41132v1#page=4
[p5]: https://arxiv.org/pdf/2612.41132v1#page=5
[p6]: https://arxiv.org/pdf/2612.41132v1#page=6
[p7]: https://arxiv.org/pdf/2612.41132v1#page=7
[dialogue]: https://prevalenter.github.io/COLD/#dialogue
[real]: https://prevalenter.github.io/COLD/#real
[limits]: https://prevalenter.github.io/COLD/#limitations

### 관련 논문

- [SCALPEL이 code policy의 동작 하나를 고친 뒤 다시 검사할 과거 성공 사례를 고르는 방법](/paper/p/2612.23648/)
- [EvoDex가 작업자 없이, 동작의 앞부분만 실행해 본 뒤 물체의 움직임으로 손의 접촉 계획을 고치는 방법](/paper/p/2612.32395/)
