---
layout: paper-brief
nav_exclude: true
section: paper
title: "AirDive: Selective Corrections for Frozen Robot Policies"
description: "AirDive tests which tasks deserve a scripted reach. Swapping two seven-task lists on LIBERO-PRO changed the lead of π₀.₅ over OpenVLA-OFT by 27.78 points."
paper_id: arxiv:2612.47757
permalink: /paper/p/2612.47757/
comment_id: paper-2612.47757
date: '2026-12-31'
published_on: '2026-12-30'
language: en
comments: true
authors: ["Ziying Song", "Wanshui Gan", "Lei Yang", "Lin Liu", "Zirui Li", "Zhuoran Xu", "Caiyan Jia", "Chen Lv"]
affiliations: ["Nanyang Technological University, Singapore", "Shanghai Artificial Intelligence Laboratory", "Dalian University of Technology", "PsiBot", "Beijing Jiaotong University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.47757v1
aliases: ["AirDive"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.47757v1
  - label: Project
    url: https://modaxiansheng.github.io/AirDive/
  - label: GitHub
    url: https://github.com/modaxiansheng/AirDive
  - label: ModelScope
    url: https://www.modelscope.ai/models/songziying/AirDive
summary: "On LIBERO-PRO, π₀.₅ succeeded on 78.19% of starts with a scripted reach on seven selected tasks, compared with 71.40% with help on all 27. AirDive shows how the choice of those seven tasks changes the gap between frozen policies."
summary_ko: "LIBERO-PRO에서 π₀.₅는 27개 과제에 모두 접근 동작을 더했을 때 71.40%, 일곱 과제에만 더했을 때 78.19%의 success rate를 기록했다. AirDive는 어떤 policy의 실행 기록으로 일곱 과제를 고르느냐에 따라 두 policy의 점수 차이가 얼마나 달라지는지 보여 준다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.empirical-analysis, contribution.theory, artifact.evaluation-protocol, artifact.theorem, goal.success-improvement]
featured_tags: [artifact.evaluation-protocol, family.vla, bench.libero-pro, statistics.paired-trials, ablation.frozen-policy]
conditions:
  - label: "LIBERO-PRO · Direct · frozen RLinf π₀.₅ and OpenVLA-OFT (OFT-R) · 486 test starts per checkpoint"
    source: "§4.1, Table 1, Appendix C, Tables 10–12, 21"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, heldfrom.evaluation-only-split, task.pick-and-place, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO-PRO · Look · overhead image for the approach script only · seven tasks per policy"
    source: "§§3.1, 4.1, Figs. 2, 6–7, Tables 3, 4, 8, 11–13"
    tags: [methodrole.proposed-method, trainstage.training-free, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, evalenv.simulation, bench.libero-pro, armcount.single-arm, modality.language, action.gripper-command, task.reaching, task.grasping, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, execution.closed-loop, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Re-scoring paired PRO branches · Own, Borrowed, Shared and unrestricted Look"
    source: "Algorithm 1, Eqs. 1–2, §§3.1–3.2, 4.1, Appendix A.1, Table 4"
    tags: [methodrole.proposed-method, evalenv.offline-replay, bench.libero-pro, protocol.offline-evaluation, datasource.simulation-data, alignment.paired, annotation.success-label, audittarget.protocol-audit, issue.baseline-fairness, probe.counterfactual-test, probe.matched-baseline, auditoutcome.performance-gap, statistics.paired-trials, metric.success-rate]
  - label: "Schedule sharing and worst transfer loss under a cap"
    source: "§3.3, Theorems 1–2, Appendix B"
    tags: [protocol.theoretical-proof]
  - label: "LIBERO-Plus Spatial and Object · 400 test starts each · Direct, Look and Restart"
    source: "§4.2, Tables 4, 8, 18–24, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, trainstage.training-free, protocol.closed-loop-rollout, execution.action-chunking, agent.failure-recovery, task.pick-and-place, robust.recovery-trial, robust.object-perturbation, metric.success-rate, statistics.paired-trials]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "LIBERO-Plus · OFT-R · scene RGB only, up to eight relative commands per call"
    source: "Appendix D, Tables 18–21"
    tags: [evalenv.simulation, bench.libero, modelname.openvla, family.vla, ablation.frozen-policy, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "LIBERO-Plus · π₀.₅, original OpenVLA-OFT (OFT-S), SmolVLA · scene and wrist RGB with pose and gripper"
    source: "Tables 4, 19, 21, Appendix E"
    tags: [evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, execution.action-chunking, protocol.closed-loop-rollout, cameraview.multi-view, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "LIBERO-Plus Long · X-VLA · basket and microwave with changed arm poses, 520 commands"
    source: "§4.3, Tables 19, 21, 216, Appendix E"
    tags: [evalenv.simulation, bench.libero, family.vla, ablation.frozen-policy, execution.action-chunking, execution.closed-loop, modality.language, protocol.closed-loop-rollout, task.pick-and-place, object.articulated-object, scenario.long-horizon, cameraview.multi-view, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "LIBERO-Plus Goal and Long · four policies · 395 test starts each · Look and schedule exchange"
    source: "§4.3, Tables 4, 28–29, 217, Appendix E"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, family.vla, modelname.pi0-5, modelname.openvla, trainstage.training-free, ablation.frozen-policy, evalcoverage.multi-task-evaluation, heldfrom.evaluation-only-split, protocol.closed-loop-rollout, scenario.long-horizon, statistics.paired-trials, statistics.confidence-interval, probe.matched-baseline, metric.success-rate, metric.intervention-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Goal and Long · Target versus Neutral with identical command counts · 1,580 pairs per view"
    source: "§4.4, Table 5, Appendix Y, Table 183"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, armmodel.franka-panda, armcount.single-arm, ablation.frozen-policy, task.reaching, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "LIBERO-PRO · shared starts and new seeds · Direct, Look, Neutral and Return"
    source: "Appendix Y.4, Fig. 40, Table 196"
    tags: [evalenv.simulation, bench.libero-pro, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, probe.re-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Provision and Clear · 20 tasks built from LIBERO assets · 400 starts per policy · first hit versus release"
    source: "§§4.5, 5, Tables 4, 7, 208, 272, Figs. 41, 46"
    tags: [evalenv.simulation, family.vla, modelname.pi0-5, modelname.openvla, ablation.frozen-policy, protocol.closed-loop-rollout, task.pick-and-place, evalcoverage.multi-task-evaluation, issue.metric-validity, auditoutcome.ranking-reversal, auditoutcome.sensitivity, statistics.paired-trials, statistics.confidence-interval, metric.success-rate]
  - label: "Separate task-specific programs · LIBERO Base and PRO · frozen Qwen3.5-4B ranks skills"
    source: "Table 2, Appendix K.1, Tables 72–73"
    tags: [evalenv.simulation, bench.libero, bench.libero-pro, modelname.qwen, agent.skill-library, trainstage.training-free, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input]
  - label: "Separate task-specific programs · LIBERO-90 and LIBERO-Plus"
    source: "Appendix K, Tables 72–73, Fig. 21"
    tags: [evalenv.simulation, bench.libero, trainstage.training-free, agent.skill-library, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Separate programs · RoboTwin 2.0 · 250 development starts · frozen Qwen2.5-VL-3B"
    source: "Appendix K.3, Fig. 22, Tables 72, 80"
    tags: [evalenv.simulation, bench.robotwin-2-0, family.vlm, modelname.qwen2-5-vl, armcount.bimanual, agent.skill-library, task.handover, task.pick-and-place, trainstage.training-free, exposure.seen, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.planner-input]
  - label: "Separate programs · RoboCasa365 Target50 · 90 atomic and 160 composite starts"
    source: "Appendix K.4, Fig. 23, Table 81"
    tags: [evalenv.simulation, bench.robocasa365, task.mobile-manipulation, task.pick-and-place, agent.skill-library, trainstage.training-free, protocol.closed-loop-rollout, cameraview.multi-view, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Separate programs · RoboDojo · 42 tasks, five equally weighted capabilities"
    source: "Appendix K.5, Table 82"
    tags: [evalenv.simulation, bench.robodojo, trainstage.training-free, agent.skill-library, task.insertion, task.pouring, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
figures:
  - image: "/paper/p/2612.47757/images/fig2-paired-schedules.png"
    alt:
      en: "Paired runs, task rankings for two policies and two allocations of views across four requests."
      ko: "같은 시작점에서 얻은 두 실행 결과, 두 policy의 과제별 순위, 네 요청에 추가 시점을 배정하는 두 방법."
    caption:
      en: "In panel b, read the blue and orange bars as net gains on calibration starts. In panel c, moving one view from A to B keeps Local at four successes and gives Green its fourth."
      ko: "b의 파란색과 주황색 막대는 calibration에서 얻은 순이득이다. c에서 A에 쓸 카메라 영상을 B에 배정하면 Local은 4회 성공을 유지하고 Green도 네 번째 성공을 얻는다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.47757v1#page=2"
  - image: "/paper/p/2612.47757/images/fig6-bowl-replays.png"
    alt:
      en: "Replays of two different bowl requests with and without a scripted approach, showing which controller moved the arm at each frame."
      ko: "두 그릇 과제를 Direct와 Look으로 실행한 장면과 각 시점에 팔을 움직인 주체."
    caption:
      en: "Follow the top pair across the two rows. At step 36 the script still controls the arm. At step 71 the policy has taken over. The lower pair uses a different instruction and OFT-R."
      ko: "위 두 줄을 비교하면 36번째 명령 시점에는 script가 팔을 움직이고 71번째 명령 시점에는 이미 policy가 제어한다. 아래 두 줄은 다른 지시를 받은 OFT-R의 실행이다."
    locator: "Fig. 6"
    source: "https://arxiv.org/pdf/2612.47757v1#page=20"
  - image: "/paper/p/2612.47757/images/fig7-task-outcomes.png"
    alt:
      en: "Rescues above zero and disruptions below zero on 18 starts for each of 27 LIBERO-PRO tasks."
      ko: "LIBERO-PRO 27개 과제를 각각 18개 시작점에서 실행해 0 위에는 rescue, 아래에는 disruption을 표시한 그래프."
    caption:
      en: "Blue and orange mark the tasks selected before testing. Find index 1 under Spatial and Position in the upper row. Its gray bars show one rescue and seven disruptions."
      ko: "파란색과 주황색은 test 전에 고른 과제다. 위쪽 Spatial의 Position 아래 1번에 있는 회색 막대는 성공으로 바뀐 1건과 실패로 바뀐 7건을 나타낸다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.47757v1#page=21"
---

## At a Glance

- **Problem.** Giving two robot policies the same number of chances to get help can still favor the policy whose mistakes determined when help was available.
- **Contribution.** AirDive runs a frozen vision-language-action policy (VLA) twice from each simulated start, then scores it under several lists of tasks eligible for help.
- **Novelty.** A task earns its place by how many failures the correction rescues minus how many successes it spoils. The evaluator swaps lists between policies on separate test starts.
- **Evidence.** On LIBERO-PRO, π₀.₅ finished 380 of 486 requests with help on seven tasks, 347 with help on all 27 and 281 on its own.
- **Limitation.** The evaluator knows the task and perturbation labels. The correction script gets a calibrated overhead RGB-D camera, and choosing the seven tasks costs 648 calibration runs per policy.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The rescue that earns no credit

The black bowl next to the ramekin belongs on the plate. In the top row of Figure 6, the gripper picks up the right bowl and carries it onto another bowl. All 220 commands pass without the simulator registering success. On the next row the same policy, π₀.₅, puts the bowl on the plate by command 178. Which row should count toward its score? AirDive counts the failure for this request when it evaluates the policy under its own list. [Fig. 6](https://arxiv.org/pdf/2612.47757v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.47757v1#page=21)

To see why, start with the two runs. The authors use start 46 of Spatial task 1 under the Position change in LIBERO-PRO. Position moves the objects around. A second kind of change, called Task, changes which object the instruction names. The distinction matters because the list can assign help separately to each version of a request. The simulator restores the initial state and keeps the instruction and the policy checkpoint fixed within a pair. [Appendix C, Table 11](https://arxiv.org/pdf/2612.47757v1#page=19)

In **Direct**, the policy controls the arm immediately. In **Look**, a script moves the open gripper aside to uncover the table. A simulated camera above the scene supplies color and depth. For a bowl, the script uses the rims it detects and the location described in the instruction to choose a target. With the camera pose and depth it can aim the gripper 10 cm above the selected object. It gets up to 20 commands to clear the view, 40 to move across and 20 for the final approach. A missed detection sends the hand back toward its starting position. [Listings 1–2](https://arxiv.org/pdf/2612.47757v1#page=14) · [Table 8](https://arxiv.org/pdf/2612.47757v1#page=15)

The script finishes at step 47 on this run. That leaves 173 of the original 220 commands. The policy starts afresh at the pose the arm reached, observes the current scene through its usual inputs and receives the original instruction. Only the script saw the overhead image. The policy still has to grasp, transport and place the bowl. The simulator credits the first step that meets the goal. The clock includes everything the script did. [§4](https://arxiv.org/pdf/2612.47757v1#page=5) · [Fig. 6](https://arxiv.org/pdf/2612.47757v1#page=20)

{% assign replays = page.figures[1] %}
{% include paper-figure.html figure=replays lang="en" %}

### What the evaluator knows before step one

Give a success the value one and a failure zero. Subtract the Direct outcome from the Look outcome on each start. The two rows above give one minus zero, a **rescue**. A change in the opposite direction is a **disruption** worth minus one. Two successes and two failures both give a difference of zero. Counting only the failures in Direct would treat a problem the script can solve and one it cannot solve alike. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.47757v1#page=3)

For each policy the evaluator runs both branches on 12 calibration starts for each of 27 tasks. Rank the tasks by the mean difference per start and keep at most seven with positive gains. A tie at the cutoff splits the remaining places uniformly among the tied tasks. Neither policy had such a tie here. Freeze this list before testing. One place buys Look on all 18 test starts of that task, including starts the policy could already solve on its own. [Algorithm 1](https://arxiv.org/pdf/2612.47757v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=20)

The bowl task was absent from the list fitted to π₀.₅. Across its 18 test starts, Look rescued one failure and disrupted seven successes. Start 46 was the one rescue. Adding the whole task would cost six successes before accounting for any task displaced from the list. Those 18 outcomes explain the consequence of the decision. The earlier 12 pairs determined eligibility. [Figs. 6–7](https://arxiv.org/pdf/2612.47757v1#page=21)

Both test branches are available to the evaluator. To score a list offline, begin with all Direct successes and add the signed differences only for selected groups. With a live list, the task label would determine which single branch to execute. There is no update to the model weights, and the robot never has to notice that it is about to put the bowl in the wrong place. [ReSET branches at the first alarm in a running episode](/paper/p/2612.24820/). Its paired trials ask what an intervention buys once the monitor has fired. AirDive counts every start, including those that never receive help.

### When two tasks have the same failure rate

LIBERO-Plus provides a useful check on that distinction. The authors pair each instruction with either a change in initial arm pose or a change in layout. Consider the arm changes on two Long tasks. X-VLA must put alphabet soup and cream cheese in a basket, or put a yellow and white mug inside a microwave and close the door. It gets 520 commands in either case. [§4.3](https://arxiv.org/pdf/2612.47757v1#page=6) · [Table 216](https://arxiv.org/pdf/2612.47757v1#page=150)

Here the extra camera sits 1.08 m above the table and returns a 768 × 512 RGB-D image. The script targets the first manipulation named in the instruction. If a move stalls, the policy proceeds from the pose reached. At handoff, X-VLA has the scene and wrist RGB images, each resized with padding from 256 × 256 to 224 × 224, and the robot pose. It can execute up to 30 absolute commands before the next call with fresh observations. Getting the hand above one item still leaves another item to pack or a door to close. [Table 19](https://arxiv.org/pdf/2612.47757v1#page=24) · [Appendix E](https://arxiv.org/pdf/2612.47757v1#page=29)

On calibration starts, Direct scored four of eight on each task. Look scored eight of eight on the basket and zero of eight on the microwave. That gives four rescues on one and four disruptions on the other. AirDive chose the basket. On ten fresh arm poses per task it scored ten basket successes with Look and kept seven microwave successes with Direct. Applying Look to both would have lost all seven. [Table 216](https://arxiv.org/pdf/2612.47757v1#page=150)

## Evidence

### What changed when both policies got the same help?

The main LIBERO-PRO comparison uses the RLinf checkpoints of π₀.₅ and OpenVLA-OFT, called OFT-R. Each has 486 held-out starts in simulation. The limits are 220 commands for Spatial and 280 for Object. The two lists overlap on just two tasks. Within each of the last two rows below, both policies get the same seven tasks and each uses 126 overhead images. [Table 1](https://arxiv.org/pdf/2612.47757v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.47757v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=19) · [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133)

| Where Look runs | π₀.₅ success | OFT-R success | Extra views per policy |
| --- | ---: | ---: | ---: |
| Nowhere, Direct | 57.82% | 20.16% | 0 |
| Every task | 71.40% | 36.21% | 486 |
| Seven tasks chosen for OFT-R | 61.11% | 37.65% | 126 |
| Seven tasks chosen for π₀.₅ | 78.19% | 26.95% | 126 |

For π₀.₅, unrestricted Look rescued 121 runs and spoiled 55. Its own list kept 99 rescues and avoided all 55 disruptions. It gave up 22 potential rescues, including the bowl in Figure 6, to finish with 33 more successes than unrestricted Look. OFT-R kept 88 rescues at a cost of three disruptions on its own list. [Table 12](https://arxiv.org/pdf/2612.47757v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.47757v1#page=21)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="en" %}

Read the last two rows from top to bottom. Switching both policies to the list chosen for π₀.₅ raised its score by 17.08 points and lowered the score of OFT-R by 10.70 points. Both changes widen the lead. The authors report a move from 23.46 to 51.23 percentage points, a shift of 27.78 points before rounding. The leader stays the same. Comparing the two best cells instead would answer a different question about how well each system does with its own calibration. [Eq. 2](https://arxiv.org/pdf/2612.47757v1#page=3) · [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133)

In the first run Direct and Look shared each initial state within a policy. Across policies the initial state records differed even at the same official index. The authors repeated the test with both policies starting from the saved states of π₀.₅, new seeds and the original lists. The shift was 27.57 points, with a 95% interval of 13.37 to 42.39 from resampling tasks. Different resets cannot by themselves explain the shift. The same 486 indices were used again, so this checks repeatability on these tasks. [§Y.4](https://arxiv.org/pdf/2612.47757v1#page=132)

### The cost of borrowing depends on what the arm does

On LIBERO-Plus Goal and Long, the authors test π₀.₅, the original OpenVLA-OFT release (OFT-S), X-VLA and SmolVLA. Each gets 395 test starts across 40 groups, with 300 commands for Goal and 520 for Long. One layout group has only five test starts. Each group carries equal weight. A policy can choose up to ten groups after eight calibration pairs per group. [Appendix E](https://arxiv.org/pdf/2612.47757v1#page=29)

| Rule for the four policies | Mean success | What determines eligibility |
| --- | ---: | --- |
| Direct | 61.19% | No script |
| Look on all | 56.06% | Every start |
| Borrowed | 63.32% | One other policy at a time, averaged over exchanges |
| Shared | 68.69% | Mean calibration gain across all four policies |
| Own | 69.93% | Each policy’s own calibration gain |

Borrowing costs 6.60 points on average across the 12 directed exchanges. Matching expected image counts within each exchange leaves 6.42 points. Fitting one list jointly reduces the deficit to 1.24 points, with a 95% interval from −0.54 to 3.11. A common list looks much more competitive when all four policies contribute to it. The joint fit was a later analysis. [Table 28](https://arxiv.org/pdf/2612.47757v1#page=29) · [§4.3](https://arxiv.org/pdf/2612.47757v1#page=7)

### What did the extra view buy?

The position of the gripper and the image used to move it change together in Look. On 120 PRO starts per policy, the authors also tried locating the target from the first image. Across 240 cases, the first image gave 124 successes and the overhead image gave 129. Those five additional successes hide 21 gains and 16 losses. The 95% interval for the net difference runs from −4.2 to 8.4 points. Crediting the entire advantage over Direct to the extra camera would overlook the approach itself. [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=21) · [Table 14](https://arxiv.org/pdf/2612.47757v1#page=22)

In a separate set of 1,580 simulated pairs on Goal and Long, Target first clears the view and spends a recorded number of commands reaching. Neutral replays the clearance and gets exactly that many commands to move toward the nominal home pose of the Panda arm. Neutral takes the image but ignores the target. Applied everywhere, Neutral scores 75.81% and Target 56.75%. On the original Own lists they score 70.06% and 69.84%. The matched control needs the duration of the other run, so its score describes an experiment with known timing. [Table 5](https://arxiv.org/pdf/2612.47757v1#page=7) · [Appendix Y](https://arxiv.org/pdf/2612.47757v1#page=124)

The direction changes on PRO. In the second run, reaching on every start beats the matched move toward home by 17.80 points. Even the case for selection depends on the tasks. On 20 new Provision and Clear tasks built from LIBERO assets, Look everywhere scores 28.25% against 25.26% for Own across four policies with 400 starts each. The seven benchmark scores elsewhere in the paper come from separate task-specific programs. The authors used all 250 RoboTwin starts to develop those skills. [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133) · [Table 4](https://arxiv.org/pdf/2612.47757v1#page=6) · [Table 72](https://arxiv.org/pdf/2612.47757v1#page=55)

### What happens after the fingers open?

On the new tasks, Look on all starts adds 171 successes over Direct at the first hit by step 300. The authors then command zero pose change with the final gripper command for 20 steps. They command the gripper to open for another 50 steps and add an upward motion command on steps 11 through 30 of those 50. These commands alone cannot establish physical separation. [§Z.5](https://arxiv.org/pdf/2612.47757v1#page=142)

Requiring the goal to hold through all 50 release checks cuts the gain to 118 successes in 1,600 pairs. One X-VLA run gets the soup onto the plate at step 126 but satisfies the goal on only 12 of those 50 checks. [Fig. 46 and Table 208](https://arxiv.org/pdf/2612.47757v1#page=143)

This changes a ranking too. With 60 offers assigned to the six highest-ranked groups of X-VLA, it leads OFT-S by 1.25 points at first hit and trails by 1.25 through release. [REGAIN tracks tasks after a repaired grasp returns to the original policy](/paper/p/2612.43849/). In both evaluations, a reader needs to know how far past a successful intermediate event the evaluator kept watching. [Table 7](https://arxiv.org/pdf/2612.47757v1#page=7)

## Further Analysis

For a limited correction budget I would keep a matrix with one row per list and one column per policy, alongside the rescue and disruption counts. It makes visible the 22 rescues that π₀.₅ traded for 55 preserved successes.

**Limitation (authors).** The tests assume known group labels, simulated resets and hundreds of calibration runs on the tasks being scored, which leaves the value of the list on unfamiliar instructions open. [§5](https://arxiv.org/pdf/2612.47757v1#page=8)

**Proposed check.** Freeze the group definitions and compare lists fitted to first hits with lists fitted to uninterrupted release on the same calibration pairs, then score both at equal offers on separate starts under the release criterion.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 두 로봇 policy에 같은 횟수만큼 보정 기회를 주더라도, 어느 쪽이 실패한 과제를 기준으로 기회를 배분하느냐에 따라 한쪽에 유리한 평가가 될 수 있다.
- **기여.** AirDive는 가중치를 고정한 vision-language-action policy(VLA)를 시뮬레이션에서 같은 시작점부터 두 번씩 실행한다. 이 기록으로 보정할 과제 목록을 바꿔 가며 점수를 계산한다.
- **Novelty.** 보정으로 실패를 성공으로 바꾼 횟수에서 성공을 실패로 바꾼 횟수를 빼서 과제를 고른다. 별도 test 시작점에서 두 policy가 고른 목록을 서로 바꿔 본다.
- **검증.** LIBERO-PRO의 486개 시작점에서 π₀.₅는 일곱 과제만 보정하면 380건, 27개를 모두 보정하면 347건, 혼자 실행하면 281건에 성공했다.
- **한계.** 평가자가 과제와 교란 유형을 알고, 보정용 script는 위치와 자세를 아는 상단 RGB-D 카메라를 쓴다. 일곱 과제를 고르는 데만 policy마다 648회 실행이 필요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 그릇을 접시에 올리고도 점수를 얻지 못한 이유

작은 도자기 그릇인 라메킨 옆의 검은 그릇을 집어 접시에 올려야 한다. Figure 6의 첫 줄을 보면 gripper가 집은 그릇은 맞다. 그런데 접시 대신 다른 그릇 위로 가져간다. 220번째 명령까지 시뮬레이터가 성공으로 판정한 순간은 한 번도 없다. 바로 아래 줄에서 같은 π₀.₅는 178번째 명령에 그릇을 접시에 올렸다. 두 줄 중 어느 쪽을 점수에 넣어야 할까. AirDive에서 π₀.₅가 자기 기록으로 고른 목록을 쓰면 이 요청은 실패로 남는다. [Fig. 6](https://arxiv.org/pdf/2612.47757v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.47757v1#page=21)

두 실행은 모두 LIBERO-PRO의 Spatial 과제 1번, Position 조건의 시작점 46번에서 출발했다. Position은 테이블 위 물체의 배치를 바꾼다. 다른 조건인 Task는 지시문에서 집으라고 한 물체를 바꾼다. 같은 장면에서 출발하는 과제라도 어느 조건이 붙느냐에 따라 보정 대상을 따로 정할 수 있다. 한 쌍을 비교할 때는 시뮬레이터에서 같은 초기 상태를 복원하고 지시문과 policy checkpoint를 고정한다. [Appendix C, Table 11](https://arxiv.org/pdf/2612.47757v1#page=19)

**Direct**에서는 처음부터 policy가 팔을 움직인다. **Look**에서는 script가 먼저 gripper를 연 채 팔을 옆으로 치워 테이블이 위에서 잘 보이게 한다. 상단 카메라가 이때의 RGB와 깊이 영상을 얻는다. 그릇을 찾는 경우 script는 영상에서 검출한 테두리들과 지시문에 나온 위치 관계를 대조한다. 카메라의 위치와 자세, 깊이를 알기 때문에 선택한 그릇의 윗면에서 10 cm 높은 지점을 목표로 삼을 수 있다. [Listings 1–2](https://arxiv.org/pdf/2612.47757v1#page=14)

시야를 확보하는 데 최대 20번, 테이블 위를 가로질러 이동하는 데 40번, 마지막으로 손을 내리는 데 20번까지 명령을 쓸 수 있다. 물체를 찾지 못하면 손을 처음 위치로 되돌리려 한다. 이 예에서 script는 47번째 명령에 제어를 마쳤다. 처음에 주어진 220번 중 173번이 남는다. 보정에 쓴 명령도 제한 횟수에 들어간다. [Table 8](https://arxiv.org/pdf/2612.47757v1#page=15) · [Fig. 6](https://arxiv.org/pdf/2612.47757v1#page=20)

π₀.₅는 손이 실제로 멈춘 자세에서 제어를 시작한다. 평소에 쓰던 입력으로 현재 상태를 다시 관측하고 처음과 같은 지시를 받는다. 추가로 찍은 상단 영상은 script만 본다. 그릇을 집고 옮겨 접시에 놓는 과정은 여전히 π₀.₅가 맡는다. 시뮬레이터가 처음으로 목표 달성을 확인한 시점에 성공으로 기록한다. [§4](https://arxiv.org/pdf/2612.47757v1#page=5) · [Fig. 6](https://arxiv.org/pdf/2612.47757v1#page=20)

{% assign replays = page.figures[1] %}
{% include paper-figure.html figure=replays lang="ko" %}

### 첫 명령을 보내기 전에 정해지는 것

성공을 1, 실패를 0으로 놓고 시작점마다 Look의 결과에서 Direct의 결과를 뺀다. 위 두 줄에서는 1에서 0을 빼면 1이다. 이렇게 실패를 성공으로 바꾸면 **rescue** 하나로 센다. 반대 방향으로 바뀌면 **disruption** 하나로 세고 점수에서 1을 뺀다. 둘 다 성공해도, 둘 다 실패해도 차이는 0이다. Direct에서 실패한 횟수만 세면 script가 해결할 수 있는 실패와 두 방법 모두 해결하지 못한 실패가 똑같이 보인다. [§3.1, Eq. 1](https://arxiv.org/pdf/2612.47757v1#page=3)

평가자는 27개 과제마다 목록을 정하는 데 쓸 calibration 시작점 12개를 따로 둔다. policy 하나당 27 × 12 × 2회 실행해 위 차이를 과제별로 평균 낸다. 양수인 과제 중 값이 큰 순으로 최대 일곱 개를 고른다. 마지막 몇 자리에 동점이 걸리면 동점인 과제들이 뽑힐 기회를 균등하게 나눈다. 여기서는 두 policy 모두 경계에서 동점이 없었다. [Algorithm 1](https://arxiv.org/pdf/2612.47757v1#page=3) · [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=20)

일단 과제가 목록에 들어가면 별도로 남겨 둔 test 시작점 18개가 모두 Look을 쓴다. 혼자서도 성공할 수 있는 시작점까지 포함한다. 앞에서 본 그릇 과제는 π₀.₅가 고른 목록에 들지 않았다. 이 과제의 test 시작점 18개를 모두 보면 Look은 실패 1건을 성공으로, 성공 7건을 실패로 바꿨다. 유일하게 살린 1건이 바로 46번이었다. 이 과제를 통째로 넣으면 자리를 내준 다른 과제의 손익을 따지기 전부터 성공이 6건 줄어든다. 이 18건으로 확인한 것은 선택의 결과다. 실제로 선택을 결정한 자료는 그보다 앞서 얻은 12쌍이다. [Figs. 6–7](https://arxiv.org/pdf/2612.47757v1#page=21)

평가자는 test에서도 두 경우를 모두 실행해 둔다. 덕분에 목록을 바꿀 때마다 로봇을 다시 돌릴 필요가 없다. 전체 Direct 성공 수에서 출발해 선택한 과제의 차이만 부호대로 더하면 된다. 정해진 목록 하나로 실제 제어를 한다면 시작할 때 과제 라벨을 보고 해당하는 쪽만 실행하면 된다. 가중치를 갱신하거나 π₀.₅가 그릇을 엉뚱한 곳에 놓으려는 순간을 찾아내는 과정은 없다.

이 점에서 [ReSET이 실행 도중 첫 경보가 울린 상태에서 두 경로로 나눈 실험](/paper/p/2612.24820/)과 비교할 수 있다. ReSET은 경보가 이미 울린 상황에서 한 번 개입하면 결과가 얼마나 바뀌는지 묻는다. AirDive는 한 번도 도움받지 않은 시작점까지 모두 분모에 넣는다.

### 실패율이 같은 두 과제에 다른 결정을 내리다

LIBERO-Plus에서는 각 지시문에 팔의 초기 자세를 바꾸는 조건과 물체 배치를 바꾸는 조건을 하나씩 붙인다. Long의 두 과제에서 팔의 자세를 바꾼 경우를 보자. 하나는 알파벳 수프 캔과 크림치즈 상자를 모두 바구니에 담는 과제다. 다른 하나는 노란색과 흰색이 섞인 머그를 전자레인지 안에 넣고 문을 닫는 과제다. X-VLA가 쓸 수 있는 명령은 어느 쪽이든 520번이다. [§4.3](https://arxiv.org/pdf/2612.47757v1#page=6) · [Table 216](https://arxiv.org/pdf/2612.47757v1#page=150)

이 실험에서 추가 카메라는 테이블에서 1.08 m 위에 있고 768 × 512 RGB-D 영상을 찍는다. script는 지시문에서 처음 조작해야 하는 대상을 찾는다. 도중에 팔이 더 움직이지 못하면 그 자세에서 policy가 이어받는다. X-VLA는 장면과 손목에서 본 256 × 256 RGB 영상을 각각 비율을 유지한 채 크기를 바꾸고 여백을 채워 224 × 224로 받는다. 로봇의 자세도 함께 입력한다. 한 번 호출하면 절대 좌표로 지정한 명령을 최대 30개 실행한 뒤 다음 관측으로 다시 호출한다. 첫 물체 위에 손을 가져갔어도 다른 물체를 담거나 문을 닫는 일이 남는다. [Table 19](https://arxiv.org/pdf/2612.47757v1#page=24) · [Appendix E](https://arxiv.org/pdf/2612.47757v1#page=29)

calibration에서 Direct는 두 과제 모두 8번 중 4번 성공했다. Look을 쓰자 바구니에서는 8번 모두 성공하고 전자레인지에서는 8번 모두 실패했다. 한쪽에서 rescue가 4건, 다른 쪽에서 disruption이 4건이다. AirDive는 바구니에만 Look을 배정했다. 새로운 팔 자세를 과제마다 10개씩 시험했을 때 바구니는 Look으로 10번 모두 성공했고, 전자레인지는 Direct로 7번의 성공을 지켰다. 두 과제에 모두 Look을 썼다면 이 7건을 전부 잃었을 것이다. [Table 216](https://arxiv.org/pdf/2612.47757v1#page=150)

## 검증 결과

### 같은 일곱 과제에 똑같이 개입해도 어느 쪽이 유리할까

LIBERO-PRO의 주 비교에는 RLinf에서 공개한 π₀.₅와 OpenVLA-OFT checkpoint를 사용했다. 논문은 이 OpenVLA-OFT를 OFT-R로 표기한다. 시뮬레이션에서 policy마다 test 시작점이 486개다. Spatial에는 220번, Object에는 280번의 명령을 허용한다. 두 목록에서 겹치는 과제는 두 개뿐이다. 아래 표의 마지막 두 행을 한 행씩 보면 그 안에서는 두 policy가 같은 일곱 과제에 보정을 받는다. 추가 상단 영상도 각각 126장씩 썼다. [Table 1](https://arxiv.org/pdf/2612.47757v1#page=4) · [Table 4](https://arxiv.org/pdf/2612.47757v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=19) · [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133)

| Look을 쓰는 조건 | π₀.₅ 성공률 | OFT-R 성공률 | policy당 추가 영상 |
| --- | ---: | ---: | ---: |
| 전부 Direct | 57.82% | 20.16% | 0장 |
| 모든 과제 | 71.40% | 36.21% | 486장 |
| OFT-R 기록으로 고른 일곱 과제 | 61.11% | 37.65% | 126장 |
| π₀.₅ 기록으로 고른 일곱 과제 | 78.19% | 26.95% | 126장 |

π₀.₅에 항상 Look을 쓰면 실패 121건을 성공으로 바꾸는 대신 원래 성공하던 55건을 망친다. 자기 목록을 쓰면 99건을 살리면서 55건의 손실을 모두 피한다. Figure 6의 그릇처럼 살릴 수 있던 사례 22건을 포기해도 55건을 지키기 때문에 전체 보정 때보다 33건 더 성공한다. OFT-R은 자기 목록에서 88건을 살리고 3건을 놓쳤다. [Table 12](https://arxiv.org/pdf/2612.47757v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.47757v1#page=21)

{% assign outcomes = page.figures[2] %}
{% include paper-figure.html figure=outcomes lang="ko" %}

표의 마지막 두 행을 위에서 아래로 읽어 보자. 두 policy에 적용할 목록을 π₀.₅의 기록으로 고른 일곱 과제로 바꾸자 π₀.₅ 점수는 17.08%p 오르고 OFT-R 점수는 10.70%p 내렸다. 두 변화 모두 격차를 키우므로 더하면 된다. 논문에 실린 격차는 23.46%p에서 51.23%p로 커졌다. 반올림 전 값으로 계산한 변화 폭이 27.78%p다. 앞서는 쪽은 그대로다. 각 열에서 가장 높은 값끼리 비교하면 각자에게 맞는 과제를 고를 수 있을 때 두 시스템이 어디까지 가는지에 답하게 된다. [Eq. 2](https://arxiv.org/pdf/2612.47757v1#page=3) · [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133)

첫 실험에서 같은 초기 상태를 복원한 범위는 각 policy 안의 Direct와 Look 한 쌍이다. 두 policy 사이에는 공식 시작점 번호가 같아도 저장된 상태가 달랐다. 저자들은 두 policy를 모두 π₀.₅의 저장 상태에서 출발시키고 새 seed로 다시 시험했다. 목록은 처음 고른 것을 유지했다. 이때도 격차는 27.57%p 움직였다. 과제 단위로 다시 표집한 95% 구간은 13.37~42.39%p였다. 초기화 방식의 차이만으로는 격차의 변화를 설명하기 어렵다. 같은 486개 번호를 다시 썼으므로 이 결과가 보여 주는 범위는 해당 과제에서의 반복성까지다. [§Y.4](https://arxiv.org/pdf/2612.47757v1#page=132)

### 다른 policy의 목록을 빌리면 얼마나 손해일까

LIBERO-Plus의 Goal과 Long에서는 π₀.₅, 원 배포판 OpenVLA-OFT인 OFT-S, X-VLA, SmolVLA를 비교했다. policy마다 40개 조건에 걸쳐 395개 시작점을 시험했다. 명령 한도는 Goal 300번, Long 520번이다. 한 배치 조건에만 test 시작점이 5개이고 나머지는 10개씩이다. 평균을 낼 때는 조건마다 같은 가중치를 준다. 각 policy는 조건마다 calibration 8쌍을 얻은 뒤 최대 10개 조건을 고를 수 있다. [Appendix E](https://arxiv.org/pdf/2612.47757v1#page=29)

| 네 policy에 적용한 규칙 | 평균 성공률 | 보정 대상을 정하는 기준 |
| --- | ---: | --- |
| Direct | 61.19% | 보정 없음 |
| 항상 Look | 56.06% | 모든 시작점 |
| Borrowed | 63.32% | 다른 policy 한 개의 목록을 빌려 쓰고 교환 결과를 평균 |
| Shared | 68.69% | 네 policy의 calibration 순이득을 평균 |
| Own | 69.93% | 각자 자기 calibration 순이득을 사용 |

빌려주는 쪽과 빌리는 쪽을 구분하면 12가지 조합이 나온다. 자기 목록과 비교해 다른 한 policy의 목록을 빌리는 비용은 평균 6.60%p다. 조합마다 추가 영상의 기대 장수까지 맞춰도 6.42%p가 남는다. 반면 네 policy의 결과를 함께 보고 공통 목록을 만들면 각자 고른 경우와의 차이가 1.24%p로 줄어든다. 이 차이의 95% 구간은 −0.54~3.11%p로 0을 포함한다. 하나의 목록을 공유할 때도 누구의 기록을 반영했는지가 중요하다. 공통 목록을 맞춘 비교는 주 실험 이후에 수행한 분석이다. [Table 28](https://arxiv.org/pdf/2612.47757v1#page=29) · [§4.3](https://arxiv.org/pdf/2612.47757v1#page=7)

### 카메라를 한 번 더 쓰는 효과와 손을 옮기는 효과

Look을 적용하면 물체를 찾는 데 쓴 영상과 gripper의 위치가 함께 바뀐다. 저자들은 PRO에서 policy별로 시작점 120개를 골라 처음 본 영상에서 곧바로 물체를 찾는 방법도 시험했다. 240건 중 첫 영상을 썼을 때는 124건, 상단 영상을 새로 찍었을 때는 129건에 성공했다. 순수하게 늘어난 5건을 자세히 보면 21건이 성공으로 바뀌고 16건은 실패로 바뀌었다. 차이의 95% 구간은 −4.2~8.4%p다. Direct보다 높은 점수를 모두 추가 카메라 덕으로 돌리면 손을 먼저 옮긴 효과를 놓친다. [Appendix C](https://arxiv.org/pdf/2612.47757v1#page=21) · [Table 14](https://arxiv.org/pdf/2612.47757v1#page=22)

Goal과 Long의 별도 시뮬레이션 1,580쌍에서는 손이 향하는 곳을 바꿨다. 먼저 Target이 시야를 확보한 다음 물체 위로 접근할 때 몇 번의 명령을 썼는지 기록한다. 초기 상태를 복원한 뒤 Neutral이 시야를 확보한 동작을 그대로 재생한다. 그다음 Target이 썼던 횟수만큼의 명령으로 Panda 팔의 기준 자세를 향해 움직인다. Neutral도 사진을 찍지만 물체 위치는 제어에 쓰지 않는다. [Appendix Y](https://arxiv.org/pdf/2612.47757v1#page=124)

모든 시작점에 적용했을 때 Neutral은 75.81%, Target은 56.75%를 기록했다. 원래 정한 Own 조건에만 적용하면 각각 70.06%와 69.84%로 가까워진다. 이렇게 횟수를 맞추려면 앞서 실행한 Target이 몇 번 만에 접근을 끝냈는지 미리 알아야 한다. [Table 5](https://arxiv.org/pdf/2612.47757v1#page=7)

PRO에서는 방향이 뒤집힌다. 두 번째 실험에서 모든 시작점에 같은 명령 횟수를 허용하면 물체로 접근하는 쪽이 기준 자세로 돌아가는 쪽을 17.80%p 앞선다. 일부 과제만 고르는 전략에도 예외가 있다. 저자들이 LIBERO 물체와 장면으로 만든 새 과제 20개인 Provision과 Clear에서 네 policy를 각각 400개 시작점으로 평가하자 항상 Look을 쓰면 28.25%, Own은 25.26%였다. 논문에 따로 나오는 일곱 benchmark의 성적은 과제별로 제작한 프로그램의 결과다. 그중 RoboTwin은 평가 시작점 250개가 모두 프로그램 개발에 쓰였다. [Table 196](https://arxiv.org/pdf/2612.47757v1#page=133) · [Table 4](https://arxiv.org/pdf/2612.47757v1#page=6) · [Table 72](https://arxiv.org/pdf/2612.47757v1#page=55)

### 손가락을 연 뒤에도 물체가 남아 있을까

새 과제에서 300번째 명령 안에 한 번이라도 목표를 달성하면 성공으로 칠 때, 항상 Look을 쓰면 Direct보다 171건 더 성공한다. 저자들은 처음 성공한 뒤 20번 동안 팔의 자세를 바꾸지 않도록 명령하고 마지막 gripper 명령을 유지했다. 이어서 50번 동안 gripper를 열도록 명령하면서 그중 11~30번째에는 손을 위로 움직이라는 명령도 더했다. 이 명령을 보냈다는 사실만으로 손이 물체에서 완전히 떨어졌는지는 알 수 없다. [§Z.5](https://arxiv.org/pdf/2612.47757v1#page=142)

손을 여는 50번 내내 목표가 유지돼야 한다고 기준을 바꾸면 1,600쌍에서 추가로 얻는 성공이 118건으로 줄어든다. X-VLA가 126번째 명령에 수프 캔을 접시에 올린 예에서는 손을 여는 동안 50번 중 12번만 성공 조건을 만족했다. [Fig. 46과 Table 208](https://arxiv.org/pdf/2612.47757v1#page=143)

이 차이는 순위에도 영향을 준다. X-VLA가 가장 높게 평가한 여섯 조건에 보정 기회를 60회 배정하면 처음 성공한 순간을 기준으로는 X-VLA가 OFT-S를 1.25%p 앞선다. 손을 연 뒤까지 확인하면 오히려 1.25%p 뒤진다. [REGAIN은 파지를 복구한 뒤 원래 policy가 과제를 마치는지 추적했다](/paper/p/2612.43849/). 두 평가의 점수를 해석하려면 중간에 성공한 순간부터 어디까지 더 지켜봤는지 알아야 한다. [Table 7](https://arxiv.org/pdf/2612.47757v1#page=7)

## 추가 분석

필자라면 보정 횟수가 제한된 평가에서 행에는 보정 목록을, 열에는 policy를 둔 표에 rescue와 disruption 횟수를 함께 남기겠다. 이렇게 하면 π₀.₅가 잠재적 성공 22건을 포기하는 대신 원래의 성공 55건을 지킨 과정이 보인다.

**한계(저자).** 과제와 교란 유형을 알고 시뮬레이터에서 시작점을 복원할 수 있어야 하며 평가할 과제에서 수백 회의 calibration이 필요하므로, 낯선 지시에도 같은 목록이 유용할지는 열려 있다. [§5](https://arxiv.org/pdf/2612.47757v1#page=8)

**확인 제안.** 과제를 묶는 기준을 고정하고 같은 calibration 쌍에서 최초 성공 기준과 손을 여는 내내 성공을 유지하는 기준으로 각각 목록을 만든 뒤, 별도 시작점에서 보정 기회 수를 맞추고 두 목록 모두 손을 여는 동안의 결과로 채점해 보자.
