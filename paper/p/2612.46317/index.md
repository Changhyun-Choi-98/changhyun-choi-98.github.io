---
layout: paper-brief
nav_exclude: true
section: paper
title: "Resume, Don't Restart: Replanning without Progress Regression in Action-Chunked Robot Policies"
description: "ChunkResume skips repeated joint commands. With π₀.₅ and RTC, a real arm released the fourth stationary cube 2.1 seconds sooner on successful trials."
paper_id: arxiv:2612.46317
permalink: /paper/p/2612.46317/
comment_id: paper-2612.46317
date: 2026-12-31
published_on: 2026-12-29
language: en
comments: true
authors: ["Weijue Bu", "Jingfeng Zhang", "Jilong Wang", "Qiheng Lyu", "Xingjun Ma"]
affiliations: ["Institute of Trustworthy Embodied AI, Fudan University", "Shanghai Key Laboratory of Multimodal Embodied AI", "Moore Threads Academy"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46317v1
aliases: ["ChunkResume", "Progress Regression", "Real-Time Chunking", "RTC", "DuoBench", "ALOHA", "reBot B601-RS"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46317v1
  - label: Project
    url: https://muqy1818.github.io/chunkresume/
  - label: Code
    url: https://github.com/MuQY1818/chunkresume
summary: "A fresh camera view can send an arm back through commands it has already received. ChunkResume aligns consecutive plans to skip that overlap, cutting mean time to the last release from 28.0 to 25.9 seconds in successful trials packing four stationary cubes with π₀.₅ and RTC."
summary_ko: "ChunkResume은 두 계획을 시간축에서 맞춰 로봇 팔에 이미 보낸 명령이 새 계획에서 반복되는 구간을 건너뛴다. 실물에서 π₀.₅와 RTC로 정지한 큐브 네 개를 모두 상자에 넣은 시행을 비교하면 마지막 큐브를 놓기까지 걸린 시간이 평균 28.0초에서 25.9초로 줄었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.empirical-analysis, artifact.controller, goal.control-responsiveness, goal.success-improvement]
featured_tags: [execution.action-chunking, modelname.act, modelname.pi0-5, execution.asynchronous-inference, evalenv.real-robot]
conditions:
  - label: "DuoBench · ChunkResume with released ACT on five bimanual tasks, 50 paired seeds per task"
    source: "§§3–4.2, Fig. 4, Table 3, Appendices B, C, E, PDF pp. 5–12, 26–27, 30–31"
    base_model: modelname.act
    tags: [methodrole.proposed-method, lineage.pretrained, inference.deterministic, adapt.frozen-backbone, trainstage.training-free, role.executor, agent.replanning, execution.closed-loop, execution.action-chunking, execution.receding-horizon, evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, action.joint-position, action.gripper-command, control.position-control, task.grasping, task.pick-and-place, task.handover, scenario.multi-stage, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "DuoBench · fixed horizons 10, 30 and 100 and four adaptive strategies on ACT"
    source: "Table 3, Appendix B, PDF pp. 12, 26–27"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, execution.action-chunking, execution.closed-loop, action.joint-position, protocol.closed-loop-rollout, trainstage.training-free, statistics.paired-trials, metric.success-rate]
  - label: "DuoBench · ChunkResume with released π₀.₅ on five bimanual tasks"
    source: "§§4.1–4.2, Table 3, Appendix E, PDF pp. 10–13, 30–31"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, inference.sampling, trainstage.training-free, role.executor, agent.replanning, execution.closed-loop, execution.action-chunking, execution.receding-horizon, evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, action.joint-position, action.gripper-command, control.position-control, task.grasping, task.pick-and-place, task.handover, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, repro.hyperparameters, repro.seeds]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, use.controller-feedback]
  - label: "DuoBench · fixed horizons 15, 30 and 50 and six adaptive strategies on π₀.₅"
    source: "Table 3, Appendix B, PDF pp. 12, 26–27"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, sim.mujoco, armcount.bimanual, armmodel.franka-research-3, execution.action-chunking, execution.closed-loop, action.joint-position, protocol.closed-loop-rollout, trainstage.training-free, statistics.paired-trials, metric.success-rate]
  - label: "DuoBench · ACT, four resume rules at the same switch times and three steps of inference delay"
    source: "§4.5 and Appendix D, Table 11, PDF pp. 17, 29–30"
    tags: [methodrole.ablation, modelname.act, execution.action-chunking, execution.asynchronous-inference, action.joint-position, armcount.bimanual, armmodel.franka-research-3, evalenv.simulation, sim.mujoco, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.cycle-time]
  - label: "DuoBench · ACT from restored placement states with 14 or 20 cm mat displacements"
    source: "§§4.1, 4.7, Fig. 10, PDF pp. 10, 19–20"
    tags: [methodrole.proposed-method, modelname.act, evalenv.simulation, sim.mujoco, task.pick-and-place, armcount.bimanual, armmodel.franka-research-3, execution.action-chunking, action.joint-position, robust.object-perturbation, protocol.closed-loop-rollout, probe.counterfactual-test, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "DuoBench · ACT with three or six simulated steps of inference latency"
    source: "§4.5, Table 6, Appendix F, PDF pp. 16–17, 32"
    base_model: modelname.act
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.training-free, armcount.bimanual, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, sim.mujoco, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "DuoBench · π₀.₅ and ChunkResume with or without RTC under emulated latency"
    source: "§4.5, Table 6, Appendix F, Table 12, PDF pp. 16–17, 32"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, armcount.bimanual, execution.action-chunking, execution.asynchronous-inference, evalenv.simulation, sim.mujoco, robust.latency-shift, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "ALOHA simulation · ACT, Transfer Cube and Insertion, 200 episodes per horizon and task"
    source: "§4.4, Table 5, Appendix G, PDF pp. 15, 32"
    base_model: modelname.act
    tags: [methodrole.proposed-method, lineage.pretrained, trainstage.training-free, armcount.bimanual, task.handover, task.insertion, action.joint-position, control.position-control, execution.action-chunking, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "ALOHA simulation · π₀, Transfer Cube, 200 episodes per horizon"
    source: "§4.4, Table 5, Appendix G, PDF pp. 15, 32"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, armcount.bimanual, task.handover, action.joint-position, control.position-control, execution.action-chunking, evalenv.simulation, sim.mujoco, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Real reBot · π₀.₅ fine-tuning on 50 stationary and then 46 turntable demonstrations"
    source: "§4.3, Fig. 6, PDF p. 13"
    tags: [modelname.pi0-5, family.vla, trainstage.fine-tuning, resourcerole.fine-tuning-source, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, armcount.single-arm, eef.parallel-gripper, eef.soft-gripper, task.pick-and-place]
  - label: "Real reBot · RTC alone, four stationary or moving cubes, 30 trials per task"
    source: "§4.3, Figs. 6–7, Table 4, PDF pp. 13–15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, eef.soft-gripper, cameraview.multi-view, action.joint-position, action.gripper-command, control.position-control, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, scenario.tabletop, statistics.significance-test, metric.success-rate, metric.cycle-time, metric.latency]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Real reBot · ChunkResume with RTC, shifted guidance and start index on stationary and turntable cubes"
    source: "§4.3, Figs. 6–7, Table 4, Appendix F, Table 12, PDF pp. 13–15, 32"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.training-free, adapt.frozen-backbone, role.executor, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, eef.soft-gripper, cameraview.multi-view, action.joint-position, action.gripper-command, control.position-control, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, scenario.tabletop, statistics.confidence-interval, statistics.significance-test, metric.success-rate, metric.cycle-time, metric.latency]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.46317/images/fig1-transfer-gate.png
    alt:
      en: "Two arms pass an object through a ring and place it on a mat, finishing at step 626 or 455 from the same start."
      ko: "같은 배치에서 두 팔이 고리를 통해 물체를 건네고 매트에 놓기까지 626 step 또는 455 step이 걸린다."
    caption:
      en: "Each dot marks a policy query. The upper run crosses the red deadline. The four repeated commands in panel b illustrate how two switches can lose eight steps. Panel c pools two policies."
      ko: "점 하나가 policy 호출 한 번이다. 위 시행은 빨간 제한선을 넘는다. b는 전환할 때마다 네 명령이 겹치면 두 번 만에 여덟 step을 잃는 예다. c는 두 policy의 결과를 합쳤다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.46317v1#page=2
  - image: /paper/p/2612.46317/images/fig4-resume-index.png
    alt:
      en: "ACT trace with the best chunk shift at five, tracking shift at four and a switch from current index 39 to new index 5."
      ko: "ACT의 chunk 정렬값은 5, tracking 정렬값은 4다. 전환 화살표가 기존 39번과 새 5번을 잇는다."
    caption:
      en: "Read the horizontal position of each minimum separately from its height. The high plan residual triggers the switch. The left minimum at five tells the controller where to enter the orange row."
      ko: "두 최솟점에서 가로 위치와 높이를 따로 읽는다. 전환을 일으키는 값은 큰 plan residual이고, 주황색 줄에서 실행을 시작할 위치는 왼쪽 그래프의 최솟점이 가리키는 5번이다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.46317v1#page=8
  - image: /paper/p/2612.46317/images/fig10-moving-mat.png
    alt:
      en: "Reaction time curves and successful placements for 62 restored states with the mat stationary or shifted by 14 or 20 cm."
      ko: "62개 복원 상태에서 매트를 그대로 두거나 14 cm, 20 cm 옮긴 뒤 측정한 반응 시간과 배치 성공 수."
    caption:
      en: "At 14 cm, follow the solid curves to 50% on the left. The short horizon responds first. On the right, the orange bar reaches 59 placements under the extended deadline."
      ko: "14 cm 조건은 왼쪽 실선이 50%에 닿는 지점을 본다. 짧은 horizon이 먼저 반응한다. 오른쪽 주황색 막대는 연장된 기한 안에 59번 배치에 성공한 결과다."
    locator: "Fig. 10 · PDF p. 20"
    source: https://arxiv.org/pdf/2612.46317v1#page=20
  - image: /paper/p/2612.46317/images/fig6-cube-setup.png
    alt:
      en: "A reBot B601-RS with a soft parallel gripper and wrist and overhead cameras beside four cubes and a white box."
      ko: "soft parallel gripper와 손목·상단 카메라를 장착한 reBot B601-RS 옆에 큐브 네 개와 흰 상자가 있다."
    caption:
      en: "Both tasks use the two camera views on the left. Look at the starting positions on the right. The white disk carries the cubes counterclockwise while the box stays in place."
      ko: "두 task 모두 왼쪽 두 카메라의 영상을 쓴다. 오른쪽 아래에서는 흰 원판이 큐브를 반시계 방향으로 옮기고 상자는 제자리에 있다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.46317v1#page=13
  - image: /paper/p/2612.46317/images/fig7-release-time.png
    alt:
      en: "RTC and ChunkResume plus RTC compared by command delay after switching and by release time for each of four cubes."
      ko: "RTC 단독과 ChunkResume 결합 시 전환 뒤 명령이 뒤처지는 정도와 네 큐브를 각각 놓은 시간."
    caption:
      en: "Left panels average over all 30 trials per condition. Right panels keep only successes with one grasp per cube. The widening gaps along the time axis show how small differences accumulate."
      ko: "왼쪽은 조건당 30회 전체 평균이다. 오른쪽은 큐브마다 한 번씩만 잡아 성공한 시행을 남겼다. 시간축을 따라 벌어지는 간격에서 작은 차이가 누적되는 과정을 볼 수 있다."
    locator: "Fig. 7 · PDF p. 14"
    source: https://arxiv.org/pdf/2612.46317v1#page=14
---

## At a Glance

- **Problem.** A joint can still be moving toward a target when the camera sees it. Replanning from that view can repeat commands even if inference takes zero control steps.
- **Contribution.** ChunkResume lets a robot query its existing policy often, keep a useful plan and enter a new one partway through.
- **Novelty.** One alignment estimates how many commands overlap. Another checks whether a time shift explains the gap between the joint targets and the physical arm.
- **Evidence.** Across five DuoBench tasks, ACT completed 79 of 250 episodes with ChunkResume and 43 with a restart every ten steps. Both queried at the same interval.
- **Limitation.** The real arm switched at every query. It tested a shifted starting point with real-time chunking (RTC), leaving the full decision about when to switch to simulation.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Why did looking more often cost the arms time?

Two arms have 523 control steps to pass an object through a ring, hand it over and put it on a mat. From the same starting state in DuoBench, ACT completes the placement at step 455 when it looks again every 100 steps. With a fresh look every ten steps, it places the object at 626. The benchmark records a failure. We can see the late placement because the authors let the simulation continue 300 steps beyond the deadline. Both runs spend zero simulated steps computing predictions. [Fig. 1](https://arxiv.org/pdf/2612.46317v1#page=2) · [Scoring, §4.1](https://arxiv.org/pdf/2612.46317v1#page=10)

At 30 Hz, each position actuator pulls its joint toward the latest target. While a joint moves steadily, its measured angle can match a target from several steps ago. Returning the target to that old angle removes much of the pull. The hand can appear to pause even as the sequence of commands runs backward along the plan. The authors call this loss of commanded progress **progress regression**. Across the five ACT tasks, the first step after a restart at the short horizon retained at most 39% of the previous speed. [Actuator model](https://arxiv.org/pdf/2612.46317v1#page=27) · [Direct measurements](https://arxiv.org/pdf/2612.46317v1#page=22)

Under the paper’s model, the first ℓ commands repeat because the measured joints trail their targets by ℓ steps. If the controller issues d more commands while the policy computes, the overlap grows to ℓ + d. Skipping d leaves the original ℓ commands to repeat.

Suppose an unchanged plan repeats four commands each time. Ten commands advance the plan by ten positions initially and only six thereafter. After nine blocks of ten, the arm has received targets through position 58. It needs four repeated commands and two fresh ones to reach position 60, for 96 steps in total. The paper derives this count assuming each new prediction follows the same path from the observed joint state. A moved target or a failed grasp can invalidate that assumption. [Proposition 1 and Corollary 1](https://arxiv.org/pdf/2612.46317v1#page=7)

### Which command follows number 39?

Consider the authors’ recorded decision on the same task, transfer_gate. Both simulated Franka FR3 arms replan together. ACT reads the camera images and measured joint positions and predicts an **action chunk**, a sequence of 100 rows. Each row holds 14 absolute arm joint targets in radians and two gripper targets. The controller sends one row per step. The first chunk starts at zero. At this query the controller has issued rows 0 through 39. It could continue at 40 or switch to a new sequence. Which row of the new sequence corresponds to that next command? [§3.1](https://arxiv.org/pdf/2612.46317v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.46317v1#page=10)

{% assign switch = page.figures[1] %}{% include paper-figure.html figure=switch lang="en" %}

**Align the plans.** Slide the start of the new sequence across the old one. For each integer shift from −15 through 15, compare new row zero to old row 40 minus the shift. Continue for up to ten overlapping rows. Average the Euclidean distances between paired rows across all 16 coordinates in the policy’s normalized action space. A shift of five gives the smallest distance. New rows 0 through 4 line up best with old rows 35 through 39. [Fig. 4 and Eq. 2](https://arxiv.org/pdf/2612.46317v1#page=8)

How good is that best match? The authors first measure the typical distance between adjacent rows, using the median over predictions from 200 rollouts each of carry_pot and transfer_gate for ACT. Dividing the minimum distance by this scale, 0.06039, gives a **plan residual** of 8.43 in the example. Even after shifting, the plans differ by more than eight typical action intervals in distance. Five measures the shift in time. Only the remaining distance determines whether the plan counts as changed. This calibration leaves the policy weights untouched and introduces no training loss. [Appendix E](https://arxiv.org/pdf/2612.46317v1#page=30)

**Check the arm.** Match the last ten readings of the 14 arm joints to the history of issued targets. Search backward up to 15 steps where the history permits it. The shift minimizing the sum of absolute joint errors is four. At that shift the mean Euclidean error, the **tracking residual**, is 0.030 rad. Readings are taken before each command, which adds one step to the shift under ideal constant tracking. With fewer than ten readings the controller omits this test. [Eq. 3](https://arxiv.org/pdf/2612.46317v1#page=9)

**Apply the tests in order.** The controller first checks whether the old plan can last until the next query. It has 60 commands left and needs ten. Next it checks tracking. The residual of 0.030 rad is below 0.07 rad. Finally the plan residual of 8.43 exceeds six, so the controller switches. It sends row 5 of the new chunk immediately after row 39 of the old one. In the graph, restarting at zero would pull the target back from about 0.30 to 0.20 rad. Resuming keeps it near 0.30 rad and lets the new motion continue. [Fig. 4](https://arxiv.org/pdf/2612.46317v1#page=8) · [Algorithm 1](https://arxiv.org/pdf/2612.46317v1#page=31)

The next ten commands come from rows 5 through 14. ACT then sees fresh images and joint readings. If all three tests now pass without triggering a switch, the controller discards the new prediction and continues at row 15. In a separate successful example, the receiving arm completes placement at step 485, inside the 523-step limit. The paper illustrates one decision and one full success separately. [Fig. 5](https://arxiv.org/pdf/2612.46317v1#page=11)

### What if the arm still needs those commands?

Imagine lifting the pot in carry_pot. A heavy load can leave a large error at every shift. If tracking loss triggers a switch, the controller caps the skip at the measured tracking shift plus one. For example, a proposed skip of nine and a tracking shift of four would leave the first usable row at five. This illustrative cap preserves four possible corrective actions. A plan change or an expiring chunk uses the best chunk shift directly, with negative shifts clipped to zero. Expiry takes priority, so the cap can be bypassed. [Eq. 4](https://arxiv.org/pdf/2612.46317v1#page=9) · [Implementation details](https://arxiv.org/pdf/2612.46317v1#page=31)

When a prediction arrives d steps late, the standalone controller runs these checks at arrival and widens the shift search to 15 + d in either direction. Its measured overlap already includes the motion during inference. Skipping the delay a second time would take the controller too far. [Asynchronous execution](https://arxiv.org/pdf/2612.46317v1#page=16)

There are other places to intervene. [ACA schedules the next camera capture while the arm moves](/paper/p/2612.44403/). [When to Revisit a Decision checks whether the wrist moved enough to skip an initial lift](/paper/p/2611.35684/). Here the two command sequences supply the starting index, and joint feedback can limit how much to skip.

## Evidence

### Hold the switch times fixed

Does choosing the starting row help if the controller must accept every prediction? In a MuJoCo simulation the authors kept ACT, the two FR3 arms, their camera and joint inputs, and the test seeds fixed. They queried every ten steps and returned each new prediction three steps later. They disabled both switching tests. Each rule got 50 episodes each of lifting the pot, passing through the ring and transferring a cube. The table counts completions within the original task limits. [§4.5](https://arxiv.org/pdf/2612.46317v1#page=17) · [Table 11](https://arxiv.org/pdf/2612.46317v1#page=29)

| First row after switching | Pot | Ring | Cube | Total |
| --- | ---: | ---: | ---: | ---: |
| Skip the three steps spent on inference | 27 | 1 | 0 | 28/150 |
| Always skip seven | 27 | 11 | 0 | 38/150 |
| Match measured joint motion to the new prefix | 30 | 1 | 2 | 33/150 |
| Align the two command sequences | 25 | 12 | 3 | 40/150 |

With identical switch times, aligning the two plans raised the count from 28 to 40 successes in 150 episodes compared with skipping only the inference delay. That gain of 8.0 percentage points has a paired 95% confidence interval of 2.1 to 14.0 points. The interval against a fixed skip of seven crosses zero. A fixed allowance for tracking lag worked almost as well here.

The measured-motion rule matches the new targets to the 14 joint positions recorded over the three steps of inference. This favors a prefix the arm has physically traversed. Aligning commands instead credits targets already issued. The latter gained eleven successes at the ring but lost five on the pot. Granting 300 more steps per task reversed the totals, with 49 successes for measured motion and 41 for command alignment. Nine of the eleven ring episodes that only command alignment finished on time also succeeded with measured motion under the extension. The deadline matters to the conclusion. [Appendix D](https://arxiv.org/pdf/2612.46317v1#page=30) · [Paired ring results](https://arxiv.org/pdf/2612.46317v1#page=17)

### What happens when switching is optional?

The main synchronous DuoBench comparison adds a hinged chest and a spring-loaded door. Each policy uses 50 paired test seeds per task. On ACT, the short restart, best fixed interval of 30, and full ChunkResume score 43, 62 and 79 out of 250. The gain over the short restart is 14.4 percentage points. [PACE chooses the first pronounced dip in predicted speed](/paper/briefs/pace/) and leads the prior adaptive strategies on ACT with 56.

On π₀.₅, which predicts 50 rows and queries every 15 under ChunkResume, the short restart scores 37 and ChunkResume 55, a gain of 7.2 points. Its six extra successes over ChunkTrust have a paired interval from −9 to 21. [Table 3](https://arxiv.org/pdf/2612.46317v1#page=12) · [Baseline settings](https://arxiv.org/pdf/2612.46317v1#page=26)

In the separate ALOHA simulation at 50 Hz, ACT had 400 steps to complete Transfer Cube. Restarting every ten steps succeeded 9 times out of 200. ChunkResume succeeded 156 times on the same seeds, close to 160 when executing all 100 actions. The benefit shrank with fewer switches. On Insertion at 50 steps between queries, restarting actually led 47 to 41 out of 200, with an interval spanning zero. [Table 5](https://arxiv.org/pdf/2612.46317v1#page=15) · [Appendix G](https://arxiv.org/pdf/2612.46317v1#page=32)

{% assign mat = page.figures[2] %}{% include paper-figure.html figure=mat lang="en" %}

To test responsiveness, the authors restored 62 ACT placement states and moved the mat 14 cm five steps later. They timed the first joint command differing by over 0.05 rad from the same method with the mat still. Median reactions took five steps for a ten-step restart, 15 for ChunkResume and 95 for a hundred-step restart. The quickest response often left the object above the mat. Under the extended limit, contact with the mat counted as a pass in 35, 59 and 52 states respectively. These scores cover the final phase alone. [Fig. 10](https://arxiv.org/pdf/2612.46317v1#page=20)

### When did the gripper release the fourth cube?

A six-joint reBot B601-RS used a soft parallel gripper at 30 Hz. The π₀.₅ policy received views from a Hikvision E12 overhead and an Orbbec Gemini 2 at the wrist. The authors fine-tuned it on 50 teleoperated demonstrations with stationary cubes, then continued training on 46 with a turntable rotating once in about 28 seconds. Within each task they kept the checkpoint and gripper logic fixed and alternated conditions in repeating ABBA order. Success required all four cubes in the box. [Fig. 6 and §4.3](https://arxiv.org/pdf/2612.46317v1#page=13)

{% assign robot = page.figures[3] %}{% include paper-figure.html figure=robot lang="en" %}

Inference on a laptop took about 180 ms, or five to six control steps. RTC guides sampling to continue the commands sent during that delay d, then enters at row d. Both variants switch on every query, spaced 15 steps apart. Guidance itself makes the two plans look alike, weakening the plan-change test. The real arm also omits the tracking test. ChunkResume shifts both the RTC guidance target and the starting row by an additional amount σ. [RTC combination](https://arxiv.org/pdf/2612.46317v1#page=12) · [Table 12](https://arxiv.org/pdf/2612.46317v1#page=32)

Initially σ is zero. Starting six actions after each switch, the controller aligns nine actions to see how far the new plan still trails once guidance weakens. It adds that shift to the one just applied, skips estimates during near-stillness and takes the median of the last three valid estimates, clipped to zero through six. The next handover uses row d + σ.

| Physical task | Successes, RTC → combined | Mean last release on successes | Mean lag 12 actions after a switch |
| --- | ---: | ---: | ---: |
| Stationary cubes | 18/30 → 24/30 | 28.0 → 25.9 s | 1.6 → 0.4 steps |
| Moving cubes | 25/30 → 26/30 | 25.0 → 23.3 s | 1.6 → 0.5 steps |

The timer stops at the last release. Both time differences had p below 0.001. The success differences of 20.0 and 3.3 percentage points had Fisher exact p values of 0.16 and 1.0. The evidence for faster successful packing is stronger than the evidence for a higher chance of packing all four. [Table 4](https://arxiv.org/pdf/2612.46317v1#page=14) · [Statistical tests](https://arxiv.org/pdf/2612.46317v1#page=13)

{% assign release = page.figures[4] %}{% include paper-figure.html figure=release lang="en" %}

Why does the figure show a 2.8-second lead for stationary cubes when the table gives 2.1? The right panels exclude successful trials that required another grasp. That leaves 14 RTC trials and 16 combined trials for stationary cubes. The first cube came out of the gripper only 0.4 seconds earlier. Small gains on each later trip accumulated through the fourth release. [Fig. 7](https://arxiv.org/pdf/2612.46317v1#page=14) · [Time per cube](https://arxiv.org/pdf/2612.46317v1#page=15)

## Further Analysis

I would log both the command overlap and the residual joint error at each switch. They distinguish a repeated approach from a load that leaves the hand short of its target.

**Limitation (authors).** The derivation assumes absolute position targets, and the behavior under velocity, torque or impedance control remains open. [§5](https://arxiv.org/pdf/2612.46317v1#page=23)

**Proposed check.** With the same arm, payloads and query schedule, compare capped and uncapped skips during lifts and count how often each preserves a corrective move that prevents a drop.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라로 팔을 다시 볼 때 관절이 앞서 내린 명령을 아직 따라가는 중일 수 있다. 이 장면을 바탕으로 다시 계획하면 inference에 걸리는 시간이 0이어도 같은 명령을 반복한다.
- **기여.** ChunkResume은 기존 policy에 자주 새 계획을 요청하면서도 쓸 만한 계획은 계속 실행하고, 새 계획으로 전환할 때는 중간부터 이어 간다.
- **Novelty.** 두 계획을 시간축에서 맞춰 겹치는 명령 수를 찾는다. 별도로 명령과 실제 관절 위치를 맞춰 시간차만으로 팔이 뒤처진 정도를 설명할 수 있는지 확인한다.
- **검증.** DuoBench 다섯 task에서 ACT를 10 step마다 호출했다. 매번 처음부터 실행하면 250회 중 43회, ChunkResume을 쓰면 79회 성공했다.
- **한계.** 실물에서는 호출할 때마다 새 계획으로 바꿨다. Real-time chunking(RTC)과 결합해 재개 위치를 옮기는 효과를 검증했고, 전환 여부를 결정하는 전체 규칙은 simulation에서 평가했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 더 자주 관찰한 팔이 왜 기한을 넘겼을까?

한 팔이 고리 너머로 건넨 물체를 다른 팔이 받아 매트에 내려놓아야 한다. 기한은 523 control step이다. DuoBench의 같은 초기 상태에서 ACT가 100 step마다 다시 보면 455번째에 물체를 놓는다. 10 step마다 다시 보면 626번째에야 내려놓는다. 채점은 실패다. 저자들이 제한 시간 이후에도 300 step을 더 실행했기 때문에 뒤늦게 놓는 장면까지 확인할 수 있다. 두 실행 모두 policy가 예측하는 동안 simulation의 시간은 흐르지 않는다. [Fig. 1](https://arxiv.org/pdf/2612.46317v1#page=2) · [채점 기준, §4.1](https://arxiv.org/pdf/2612.46317v1#page=10)

30 Hz로 위치를 제어할 때 actuator는 매 순간 관절을 최신 목표 각도 쪽으로 당긴다. 관절이 일정한 속도로 움직이는 중이라면 지금 읽은 각도가 몇 step 전에 지시한 목표와 비슷할 수 있다. 이때 그 옛 각도를 다시 지시하면 관절을 앞으로 당기던 힘이 약해진다. 명령은 경로를 따라 뒤로 돌아가도 실제 팔은 잠깐 멈칫하는 정도로 보일 수 있다. 저자들은 명령이 이미 진행한 구간을 되짚는 현상을 **progress regression**이라고 부른다. ACT로 다섯 task를 실행했을 때 짧은 주기로 계획을 다시 시작한 직후 첫 step의 속도는 직전 속도의 39% 이하였다. [Actuator 모델](https://arxiv.org/pdf/2612.46317v1#page=27) · [실측 궤적 분석](https://arxiv.org/pdf/2612.46317v1#page=22)

저자들의 모형에서 측정한 관절 위치가 목표보다 ℓ step 뒤처지면 새 계획의 앞부분에서 명령 ℓ개가 겹친다. Policy가 계산하는 동안에도 팔이 명령 d개를 더 받는다면 겹치는 길이는 ℓ + d가 된다. 계산에 걸린 d개를 건너뛰고도 처음의 ℓ개가 남는 이유다.

계획이 바뀌지 않고 전환할 때마다 명령 네 개가 겹친다고 하자. 처음 열 번은 열 칸을 가지만 그 뒤부터는 열 번을 보내도 여섯 칸씩만 전진한다. 열 번씩 아홉 묶음을 보낸 시점에 도달한 목표는 10 + 8 × 6 = 58번째다. 60번째까지 마치려면 다시 겹치는 네 개와 새 명령 두 개가 필요하다. 그래서 총 96 step이 걸린다. 이 계산은 새 계획이 관측한 관절 위치에서 같은 경로를 이어 간다는 가정에 의존한다. 물체가 움직였거나 파지에 실패해 다시 시도한다면 이 가정부터 흔들린다. [Proposition 1과 Corollary 1](https://arxiv.org/pdf/2612.46317v1#page=7)

### 기존 39번 명령 다음에는 무엇을 보낼까?

같은 transfer_gate에서 저자들이 기록한 전환 순간을 보자. Simulation의 Franka FR3 두 팔은 함께 계획을 갱신한다. ACT는 카메라 영상과 측정한 관절 위치를 받아 **action chunk**라는 100행짜리 명령열을 예측한다. 각 행에는 두 팔의 관절 14개에 대한 절대 목표 각도와 두 gripper의 목표 위치가 들어간다. 각도 단위는 rad이다. Controller는 매 step에 한 행씩 보낸다. 첫 chunk는 0번부터 실행한다. 지금까지 39번까지 보냈다면 기존 계획에서는 40번이 다음 차례다. 새 계획으로 넘어가려면 그 자리에 맞는 명령을 어느 행에서 찾아야 할까? [§3.1](https://arxiv.org/pdf/2612.46317v1#page=5) · [§4.1](https://arxiv.org/pdf/2612.46317v1#page=10)

{% assign switch = page.figures[1] %}{% include paper-figure.html figure=switch lang="ko" %}

**두 계획을 맞춘다.** 새 명령열의 시작점을 기존 명령열 위에서 한 칸씩 옮겨 본다. 이동량은 −15부터 15까지의 정수다. 새 0번과 짝을 지을 기존 행의 번호는 40에서 이동량을 뺀 값이다. 그 행부터 양쪽이 겹치는 구간을 최대 열 행까지 비교한다. Policy가 정규화한 16차원 action끼리 행별로 Euclidean distance를 구한 뒤 평균을 낸다. 이동량이 5일 때 거리가 가장 작다. 새 0~4번이 앞서 보낸 35~39번에 가장 잘 맞는다. [Fig. 4와 Eq. 2](https://arxiv.org/pdf/2612.46317v1#page=8)

가장 잘 맞는 위치를 찾았다고 두 계획이 가깝다는 보장은 없다. 저자들은 먼저 ACT로 carry_pot과 transfer_gate를 각각 200회 실행하면서 예측한 chunk 안에서 이웃한 행 사이의 거리를 모았다. 중앙값 0.06039를 평소 한 걸음의 거리로 쓴다. 앞에서 구한 최소 거리를 이 값으로 나누면 이 사례의 **plan residual**은 8.43이다. 시간을 맞추고도 보통 한 걸음 거리의 여덟 배 넘게 차이가 남는다. 이동량 5는 명령이 시간상 얼마나 겹치는지를, 남은 거리 8.43은 계획을 바꿀 만큼 차이가 큰지를 판단할 때 쓴다. 이 척도를 구할 때 policy 가중치는 그대로 두고 별도 loss도 도입하지 않는다. [Appendix E](https://arxiv.org/pdf/2612.46317v1#page=30)

**실제 팔이 따라왔는지 확인한다.** 최근 열 번 측정한 팔 관절 14개의 위치를 그동안 보낸 목표값과 비교한다. 기록이 있는 범위에서 과거로 최대 15 step까지 옮겨 가며 관절별 절대 오차의 합이 가장 작은 위치를 찾는다. 이번에는 네 step 전의 명령에 가장 잘 맞는다. 그 위치에서 다시 구한 Euclidean distance의 평균인 **tracking residual**은 0.030 rad이다. 각 명령을 보내기 직전에 관절을 읽으므로 일정한 지연으로 정확히 따라가는 경우에도 이 정렬값에는 한 step이 더 들어간다. 기록이 열 개 미만이면 이번 검사를 생략한다. [Eq. 3](https://arxiv.org/pdf/2612.46317v1#page=9)

**세 조건을 순서대로 확인한다.** 먼저 기존 명령열로 다음 호출까지 갈 수 있는지 본다. 남은 행은 60개이고 열 개면 충분하다. 다음으로 tracking residual이 0.030 rad이므로 기준 0.07 rad을 넘지 않는다. 마지막으로 plan residual이 8.43으로 기준 6을 넘어 새 계획으로 전환한다. 기존 명령열의 39번 다음에 새 명령열의 5번을 보낸다. 그래프에서 0번부터 다시 시작하면 목표 각도가 약 0.30 rad에서 0.20 rad으로 돌아간다. 5번부터 이어 가면 0.30 rad 부근에서 다음 움직임으로 넘어간다. [Fig. 4](https://arxiv.org/pdf/2612.46317v1#page=8) · [Algorithm 1](https://arxiv.org/pdf/2612.46317v1#page=31)

이제 열 번 동안 새 계획의 5~14번을 실행한 뒤 ACT가 최신 영상과 관절 위치를 받는다. 이번에는 세 조건 중 어느 것도 전환을 요구하지 않는다면 방금 받은 예측을 버리고 15번부터 계속한다. 별도로 제시한 성공 사례에서는 물체를 넘겨받은 팔이 485번째에 배치를 마쳐 523 step 기한을 지켰다. 논문은 전환 한 번의 계산과 전체 성공 사례를 각기 다른 그림으로 보여 준다. [Fig. 5](https://arxiv.org/pdf/2612.46317v1#page=11)

### 이미 보낸 명령이 아직 필요하다면?

carry_pot에서 양팔로 냄비를 들어 올리는 장면을 생각해 보자. 무게 때문에 시간을 아무리 맞춰도 관절 오차가 크게 남을 수 있다. 이처럼 tracking loss로 전환할 때는 건너뛸 행 수를 관절 정렬로 찾은 이동량에 하나를 더한 값으로 제한한다. 예를 들어 두 계획을 맞춘 결과 아홉 칸을 건너뛰어야 해도 관절 정렬값이 4라면 5번부터 시작한다. 이 예에서는 팔을 보정하는 데 필요할 수 있는 명령 네 개가 살아남는다. 계획이 바뀌거나 남은 명령이 부족해 전환할 때는 두 계획의 이동량을 그대로 쓰되 음수면 0부터 시작한다. 남은 명령 수를 가장 먼저 검사하므로 이 조건에 걸리면 앞서 설명한 상한이 적용되지 않는다. [Eq. 4](https://arxiv.org/pdf/2612.46317v1#page=9) · [구현 세부 사항](https://arxiv.org/pdf/2612.46317v1#page=31)

새 예측이 d step 늦게 도착하면 ChunkResume을 단독으로 쓰는 경우 도착 시점에 검사하고 양쪽 탐색 범위를 각각 15 + d까지 넓힌다. 두 명령열을 맞춰 찾은 길이에 inference 동안 진행한 구간까지 들어 있다. 이 상태에서 지연 시간만큼을 한 번 더 건너뛰면 너무 멀리 간다. [비동기 실행](https://arxiv.org/pdf/2612.46317v1#page=16)

같은 구간에서도 설계에 따라 확인할 신호가 달라진다. [ACA는 팔이 움직이는 동안 다음 영상을 언제 찍을지 정한다](/paper/p/2612.44403/). [When to Revisit a Decision은 처음에 손을 들어 올리는 동작을 생략해도 될 만큼 손목이 움직였는지 살핀다](/paper/p/2611.35684/). ChunkResume에서는 두 명령열을 맞춰 출발 행을 고르고, 관절을 관찰한 결과에 따라 건너뛸 수 있는 범위를 줄인다.

## 검증 결과

### 전환 시점을 고정하고 시작 행만 바꾸면

새 계획을 매번 받아들여야 해도 시작 행을 잘 고르면 이득이 있을까? 저자들은 MuJoCo simulation에서 ACT, FR3 양팔과 카메라·관절 입력, 평가 seed를 동일하게 두었다. 10 step마다 호출하고 세 step 뒤에 새 예측을 받는다. 두 전환 검사를 모두 끄고, 냄비를 함께 나르기와 고리 너머로 물체 건네기, 큐브 건네기를 각 50회 실행했다. 표의 수치는 각 task의 원래 제한 시간 안에 성공한 횟수다. [§4.5](https://arxiv.org/pdf/2612.46317v1#page=17) · [Table 11](https://arxiv.org/pdf/2612.46317v1#page=29)

| 전환 후 시작 행을 정하는 규칙 | 냄비 | 고리 | 큐브 | 합계 |
| --- | ---: | ---: | ---: | ---: |
| Inference에 걸린 3 step만 건너뛰기 | 27 | 1 | 0 | 28/150 |
| 항상 일곱 행 건너뛰기 | 27 | 11 | 0 | 38/150 |
| 실제 관절 움직임과 새 명령열 앞부분 맞추기 | 30 | 1 | 2 | 33/150 |
| 두 명령열 맞추기 | 25 | 12 | 3 | 40/150 |

전환 시점을 고정한 150회에서 inference 지연만큼만 건너뛰면 28회, 두 명령열을 맞추면 40회 성공했다. 차이는 8.0%p이고 같은 seed끼리 짝지어 구한 95% 신뢰구간은 2.1~14.0%p다. 반면 일곱 행씩 건너뛰는 방식과의 차이는 신뢰구간에 0이 포함된다. 이 설정에서는 관절이 뒤처지는 정도를 고정값으로 반영해도 비슷한 성적을 냈다.

실제 움직임을 기준으로 삼는 방법은 inference 동안 세 번 기록한 14개 관절의 위치를 새 목표열 앞부분과 맞춘다. 팔이 물리적으로 지나온 구간만큼 진행했다고 보는 셈이다. 명령열끼리 맞추면 아직 관절이 도달하지 않았더라도 이미 지시한 목표까지 진행했다고 본다. 후자는 고리에서 11회 더 성공했지만 냄비에서는 5회 덜 성공했다.

기한을 300 step 늘리자 실제 움직임을 맞춘 경우 49회, 명령열을 맞춘 경우 41회로 순위가 뒤집혔다. 고리에서 명령열을 맞춘 방식만 제시간에 성공한 11회 중 9회는 실제 움직임을 맞춘 방식도 시간을 더 주자 성공했다. 이 차이를 해석하려면 로봇이 끝내 수행하지 못한 경우와 기한을 넘겨 수행한 경우를 구분해야 한다. [Appendix D](https://arxiv.org/pdf/2612.46317v1#page=30) · [고리 과제의 짝지은 결과](https://arxiv.org/pdf/2612.46317v1#page=17)

### 전환을 미룰 수 있게 하면

DuoBench의 동기식 본 실험에서는 뚜껑 달린 상자와 스프링 달린 문을 다루는 task 두 개를 추가했다. Policy별로 task마다 같은 test seed 50개를 비교했다. ACT에서 짧은 주기로 매번 다시 시작하면 250회 중 43회, 가장 좋은 고정 주기인 30 step에서는 62회, 전체 ChunkResume에서는 79회 성공했다. 짧은 주기 대비 14.4%p 차이다. 기존 적응형 방법 중에는 [예측 속도가 처음 뚜렷하게 낮아지는 지점에서 실행을 끊는 PACE](/paper/briefs/pace/)가 56회로 가장 높았다.

π₀.₅의 예측은 50행이고 ChunkResume은 15 step마다 호출한다. 같은 주기로 매번 다시 시작한 경우 37회에서 ChunkResume의 55회로 7.2%p 올랐다. 다만 ChunkTrust보다 여섯 번 더 성공한 차이의 신뢰구간은 −9회부터 21회까지다. [Table 3](https://arxiv.org/pdf/2612.46317v1#page=12) · [Baseline 설정](https://arxiv.org/pdf/2612.46317v1#page=26)

별도의 50 Hz ALOHA simulation에서 ACT는 400 step 안에 Transfer Cube를 마쳐야 한다. 10 step마다 새로 시작하면 200회 중 9회, 같은 seed에서 ChunkResume은 156회 성공했다. 100개를 전부 실행한 160회에 가깝다. 전환 횟수가 적으면 이점이 줄었다. Insertion에서 호출 간격을 50 step으로 두면 오히려 매번 새로 시작한 쪽이 200회 중 47회로 41회인 ChunkResume보다 앞섰고, 차이의 신뢰구간에는 0이 포함됐다. [Table 5](https://arxiv.org/pdf/2612.46317v1#page=15) · [Appendix G](https://arxiv.org/pdf/2612.46317v1#page=32)

{% assign mat = page.figures[2] %}{% include paper-figure.html figure=mat lang="ko" %}

반응 속도는 ACT의 배치 직전 상태 62개를 복원하고 다섯 step 뒤 매트를 14 cm 옮겨 평가했다. 같은 방식으로 매트를 그대로 둔 경우와 비교해 어느 관절이든 목표 각도가 0.05 rad 넘게 달라지는 첫 순간까지 시간을 쟀다. 반응 시간 중앙값은 10 step마다 새로 시작하면 5 step, ChunkResume은 15 step, 100 step마다 새로 시작하면 95 step이다. 가장 빨리 반응한 방식은 물체를 매트까지 다 내리지 못하는 경우가 많았다. 연장된 기한 안에 물체가 매트에 닿으면 통과로 셌을 때 각각 35개, 59개, 52개 상태에서 통과했다. 마지막 배치 단계만 떼어 본 결과다. [Fig. 10](https://arxiv.org/pdf/2612.46317v1#page=20)

### 실물에서도 네 번째 큐브를 더 빨리 놓았을까?

실물은 6자유도 reBot B601-RS에 soft parallel gripper를 달고 30 Hz로 제어했다. π₀.₅는 상단 Hikvision E12와 손목 Orbbec Gemini 2가 촬영한 영상을 받는다. 정지 큐브를 다룬 원격 조작 시연 50개로 fine-tuning한 뒤 약 28초에 한 바퀴 도는 회전판 위의 큐브를 다룬 시연 46개로 이어 학습했다. 각 task에서 두 방식은 같은 checkpoint와 gripper 제어 로직을 쓰고 ABBA 순서로 번갈아 실행했다. 큐브 네 개가 모두 상자 안에 들어가야 성공이다. [Fig. 6과 §4.3](https://arxiv.org/pdf/2612.46317v1#page=13)

{% assign robot = page.figures[3] %}{% include paper-figure.html figure=robot lang="ko" %}

노트북에서 inference에 걸리는 시간은 약 180 ms로 제어 주기 다섯 번에서 여섯 번에 해당한다. RTC는 이 지연 d 동안 이미 보낸 명령에 이어지도록 다음 계획의 sampling을 유도하고 d번 행부터 실행한다. 두 조건 모두 15 step 간격으로 호출할 때마다 새 계획으로 바꾼다. RTC의 guidance 자체가 두 계획을 비슷하게 만들어 계획 변경을 감지하기 어려워지기 때문이다. 실물에서는 tracking 검사도 뺐다. ChunkResume을 결합하면 RTC가 따라가도록 지정한 목표와 시작 행을 함께 σ만큼 더 옮긴다. [RTC 결합 방식](https://arxiv.org/pdf/2612.46317v1#page=12) · [Table 12](https://arxiv.org/pdf/2612.46317v1#page=32)

처음에는 σ를 0으로 둔다. 전환하고 여섯 명령이 지난 지점부터 아홉 명령을 맞춰 본다. Guidance의 영향이 약해진 뒤에도 새 계획이 얼마나 뒤처지는지 재기 위해서다. 이번에 적용했던 이동량에 남은 차이를 더해 추정값 하나를 만든다. 거의 정지한 구간은 제외하고 최근 유효한 추정값 세 개의 중앙값을 0~6 사이로 제한한다. 다음에 받을 계획은 d + σ번 행부터 실행한다.

| 실물 task | 성공 횟수, RTC 단독 → 결합 | 성공 시 마지막 큐브를 놓은 평균 시각 | 전환 후 명령 12개를 보낸 시점의 평균 지연 |
| --- | ---: | ---: | ---: |
| 정지 큐브 | 18/30 → 24/30 | 28.0 → 25.9초 | 1.6 → 0.4 step |
| 회전판 큐브 | 25/30 → 26/30 | 25.0 → 23.3초 | 1.6 → 0.5 step |

시간은 마지막 큐브를 놓을 때까지 쟀다. 두 task 모두 시간 차이에 대한 검정에서 p값은 0.001 미만이었다. 성공률 차이는 각각 20.0%p와 3.3%p였고 Fisher exact test의 p값은 0.16과 1.0이었다. 네 개를 전부 담을 확률이 높아졌다는 근거보다 성공한 시행에서 더 빨리 담았다는 근거가 강하다. [Table 4](https://arxiv.org/pdf/2612.46317v1#page=14) · [통계 검정](https://arxiv.org/pdf/2612.46317v1#page=13)

{% assign release = page.figures[4] %}{% include paper-figure.html figure=release lang="ko" %}

정지 큐브에서 앞당긴 시간이 표에서는 2.1초인데 그림에서는 왜 2.8초일까? 오른쪽 그래프는 성공했더라도 큐브를 다시 잡은 시행을 제외했다. 정지 큐브에서 RTC 단독 14회와 결합 16회가 남는다. 첫 큐브를 놓을 때는 불과 0.4초 앞섰다. 두 번째부터 매번 조금씩 단축한 시간이 네 번째 큐브를 놓을 때까지 쌓였다. [Fig. 7](https://arxiv.org/pdf/2612.46317v1#page=14) · [큐브별 시간](https://arxiv.org/pdf/2612.46317v1#page=15)

## 추가 분석

필자라면 전환할 때마다 두 명령열이 겹치는 길이를 기록하고, 관절 궤적을 시간축에서 맞춘 뒤에도 남는 오차를 함께 남기겠다. 같은 접근을 반복하는 경우와 하중 때문에 손이 목표에 못 미친 경우를 가르는 데 두 값이 쓰인다.

**한계(저자).** 유도 과정은 절대 위치 명령을 가정하며 velocity, torque, impedance control에서 같은 현상이 나타나는지는 열려 있다. [§5](https://arxiv.org/pdf/2612.46317v1#page=23)

**확인 제안.** 팔과 호출 주기를 고정하고 하중별로 들어 올리기를 반복하면서, 건너뛸 행 수에 상한을 둘 때와 풀 때 낙하를 막는 보정 동작이 얼마나 자주 남는지 비교해 보자.
