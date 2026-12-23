---
layout: paper-brief
nav_exclude: true
section: paper
title: "Reconstruct, Practice, Go Real: Guided Self-Improvement for Embodied Agents"
description: "RPG retests robot skills after merging code changes. On four simulated tasks, switching only the library raised success from 26/40 to 37/40. What transferred to YAM?"
paper_id: arxiv:2610.02204
permalink: /paper/p/2610.02204/
comment_id: paper-2610.02204
date: 2026-12-23
published_on: 2026-10-01
language: en
comments: true
authors: ["Yen-Jen Wang", "Haozhe Jiang", "Shuying Deng", "Haoru Xue", "Weirui Ye", "Rocky Duan", "Nika Haghtalab", "S. Shankar Sastry", "Pieter Abbeel", "Haozhi Qi"]
affiliations: ["UC Berkeley", "Amazon FAR", "MIT", "University of Chicago"]
venue: "arXiv preprint (cs.RO)"
paper_version: v2
paper_url: https://arxiv.org/abs/2610.02204v2
aliases: ["RPG", "Reconstruct, Practice, Go Real"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2610.02204v2
  - label: Project
    url: https://rpg-robot.github.io/
summary: "RPG tests each robot skill repair across 22 simulated tasks and repeats the test after combining repairs. Changing only the library raised success from 26/40 to 37/40, and the full system completed 30/30 physical trials after common hardware calibration."
summary_ko: "RPG는 로봇 skill을 고칠 때마다 시뮬레이션 22개 과제에서 검증하고 여러 수정을 합친 뒤 다시 검사한다. 별도 대조에서 library만 바꾸자 26/40에서 37/40으로 올랐고, 공통 장비 보정을 거친 전체 시스템은 실물 30회 모두 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.robot-learning, contribution.method, artifact.policy, system.rua, agent.skill-library, agent.code-generation, agent.tool-use, goal.success-improvement, goal.generalization]
featured_tags: [agent.skill-library, system.rua, sim.mujoco, transfer.sim-to-real, armcount.bimanual]
conditions:
  - label: "Constructor · ABC trajectories and descriptions for practice tasks and the initial library"
    source: "§§III-A–B, Fig. 2, Table I"
    tags: [methodrole.proposed-method, transfer.real-to-sim, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, dataunit.video-clip, modality.language, sim.mujoco, trainstage.training-free]
  - label: "Practice · matched Runtime and Privileged Agent episodes, offline Fable 5.1 diagnosis and revision"
    source: "§§III-C–D, Fig. 3, Appendix A(a–f), Table VIII"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, evalenv.simulation, sim.mujoco, agent.failure-recovery, agent.self-verification, probe.error-analysis, collectionmethod.policy-rollouts, datasource.simulation-data, dataunit.episode, statistics.paired-trials, protocol.closed-loop-rollout, protocol.automated-scoring, trainstage.training-free, action.policy-code]
    sensors:
      - [origin.privileged, use.planner-input, stage.offline-assessment]
      - [modality.rgb, origin.simulated, stage.offline-assessment]
  - label: "RPG · simulated YAM with Gemini 3.8 Flash · 22 tasks, ten held-out initializations each"
    source: "§§IV-A–B, Tables II and VI, Appendices A(i) and G"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.mujoco, armcount.bimanual, modality.language, cameraview.multi-view, agent.self-verification, role.executor, role.planner, action.policy-code, action.discrete-skill, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.assembly, taskname.nut-assembly, task.insertion, task.handover, task.wiping, task.folding, object.rigid-object, object.deformable-object, object.articulated-object, object.clutter, exposure.held-out, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb-d, modality.rgb, modality.depth, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "ASPIRE · matched Gemini 3.8 Flash, 30 model turns and 12 observation calls"
    source: "§IV-B, Table II"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armcount.bimanual, family.vlm, agent.skill-library, probe.matched-baseline, evalcoverage.multi-task-evaluation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "CaP-Agent0 · four models, 50 turns, 220 simulated episodes per model"
    source: "§IV-B, Table II"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armcount.bimanual, system.code-as-policy, evalcoverage.multi-task-evaluation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RATs · 50 iterations of play, any-time success"
    source: "§IV-B, Table II, Appendix G"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, family.vlm, evalcoverage.multi-task-evaluation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Five rounds · remove the Video Analyzer, privileged rollouts or both"
    source: "§IV-C, Table III"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armcount.bimanual, probe.controlled-ablation, probe.oracle-removal, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
  - label: "Fixed runtime · two library snapshots on four tasks plus auxiliary regression checks"
    source: "§IV-D, Table IV"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, armcount.bimanual, probe.controlled-ablation, task.grasping, task.assembly, taskname.nut-assembly, task.pick-and-place, agent.skill-library, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate]
  - label: "Feedback withheld on four tasks still used to check for regressions"
    source: "Appendices C–D and G, Tables VI–VII and X"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, transfer.cross-task-transfer, evalcoverage.multi-task-evaluation, task.handover, task.pick-and-place, metric.success-rate]
  - label: "Fold towel · same ten simulation seeds, 5 cm and 1 cm corner tolerances"
    source: "Appendix F, Table IX"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armcount.bimanual, object.deformable-object, task.folding, probe.stress-test, statistics.paired-trials, metric.success-rate]
  - label: "Physical YAM · calibrated RPG with Gemini 3.8 Flash, ten trials per task"
    source: "§§III-E and IV-E, Fig. 5 first three rows, Table V"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, agent.failure-recovery, evalenv.real-robot, armcount.bimanual, transfer.sim-to-real, scenario.tabletop, scenario.multi-stage, object.rigid-object, object.articulated-object, object.deformable-object, task.pick-and-place, task.handover, task.folding, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical YAM · CaP-Agent0 with Gemini 3.8 Flash or GPT-6 Astra Pro under the same hardware adaptation"
    source: "§IV-E, Table V"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, system.code-as-policy, scenario.tabletop, scenario.multi-stage, object.articulated-object, object.deformable-object, task.pick-and-place, task.handover, task.folding, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Five additional physical deployments including scissors and a marker, qualitative only"
    source: "§IV-E(a), Fig. 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, transfer.sim-to-real, exposure.zero-shot, task.grasping, task.wiping, protocol.qualitative-demo]
figures:
  - image: /paper/p/2610.02204/images/practice.png
    alt:
      en: "Source and practice scenes above two agents that share a skill library and send separate execution traces to a video analyzer."
      ko: "위쪽은 원본과 연습 장면, 아래쪽은 같은 skill library를 쓰는 두 agent가 별개 실행 기록을 Video Analyzer에 보내는 과정."
    caption:
      en: "Only the lower agent receives simulator state alongside the observation. Follow the green arrow back to the library to see what the next round can reuse."
      ko: "아래쪽 Privileged Agent만 관측과 함께 simulator 내부 상태를 받는다. 초록색 화살표는 다음 round에 재사용할 수정이 공용 library로 돌아가는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2610.02204v2#page=3
  - image: /paper/p/2610.02204/images/placement.png
    alt:
      en: "The bottle catches the bin wall during placement. The central sketch contrasts two routes and the right panel shows checks before and after merging."
      ko: "병을 내리다 통 벽에 걸린 장면과 두 경로를 비교한 도식, 병합 전후의 검사를 그린 오른쪽 패널."
    caption:
      en: "Trace the bottom of the bottle past the rim. The 1/5 to 5/5 change is a development result for this task. Both green pass arrows require results across the entire suite."
      ko: "병 바닥이 통 가장자리를 넘는 위치를 보자. 1/5에서 5/5로 오른 값은 이 과제의 개발용 결과다. 오른쪽 초록색 화살표 두 곳에서 모두 전체 과제의 성적을 검사한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2610.02204v2#page=4
  - image: /paper/p/2610.02204/images/rounds.png
    alt:
      en: "Held-out completion over 15 practice rounds next to counts of accepted skill additions and modifications and markers for prompt revisions."
      ko: "15개 round의 held-out 성공률과 새로 채택하거나 수정한 skill 수, prompt를 고친 시점."
    caption:
      en: "At round 4 the curve rises sharply while the bar for skill edits is empty. Purple squares mark prompt changes. Each point on the left uses 220 episodes evaluated after practice."
      ko: "4라운드에는 왼쪽 곡선이 급등하지만 오른쪽 skill 수정 막대는 비어 있다. 보라색 사각형은 prompt를 고친 시점이다. 왼쪽의 각 점은 연습이 끝난 뒤 평가한 220회 성적이다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2610.02204v2#page=6
  - image: /paper/p/2610.02204/images/yam.jpg
    alt:
      en: "The physical YAM stores a ball in a drawer, folds a towel and uses the table to pass a bowl between grippers."
      ko: "실물 YAM의 세 과제인 공 넣고 서랍 닫기, 수건 접기, 탁자를 이용해 두 gripper 사이에 그릇 넘기기."
    caption:
      en: "The top three rows are the scored tasks. In the last row, staging the bowl on the table is allowed. The final test is whether the receiving gripper can hold it up alone."
      ko: "정량 평가한 위쪽 세 행만 발췌했다. 마지막 행처럼 그릇을 잠시 탁자에 놓아도 된다. 받는 쪽 gripper가 혼자 들어 올린 상태를 유지해야 최종 성공이다."
    locator: "Fig. 5 · rows 1–3 · PDF p. 9"
    source: https://arxiv.org/pdf/2610.02204v2#page=9
---

## At a Glance

- **Problem.** A gripper can reach its target while the bottle it carries hits the bin. Repairing a shared placement routine can also break another task.
- **Contribution.** Reconstruct, Practice, Go Real (RPG) uses simulated failures to rewrite executable skills and the instructions for calling them. Model weights stay fixed.
- **Novelty.** A second agent can see simulator state during practice. A video analyzer compares the two executions, and RPG tests each proposed repair across tasks, then tests the merged code again.
- **Evidence.** On held-out starts for 22 simulated tasks, success rose from 63/220 after one round to 209/220 after 15. The adapted system then completed all 30 trials on a physical YAM.
- **Limitation.** Three physical tasks received ten trials each after common hardware calibration. Simulation and hardware use different scoring rules for folding a towel.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where the bottle hits the bin

Six bottles surround a bin. The instruction singles out the black bottle and the clear one with a blue and yellow label. The other four can stay where they are. In Figure 3 the robot has already picked up a bottle when its side catches the bin wall. The gripper can still reach a point near the opening. What must the robot check before letting go, and what would persuade us to keep the change for every other task that calls this code? [Fig. 3](https://arxiv.org/pdf/2610.02204v2#page=4) · [Appendix G](https://arxiv.org/pdf/2610.02204v2#page=17)

To build practice tasks, the Constructor reviews three to eight recorded trajectories and their descriptions per selected task from ABC, spending up to 7.5 minutes per source task. It chooses a capability to practice in MuJoCo. Organizing sunglasses becomes closing a case that already holds the glasses. Rolling towels inspires a single fold. [RESET checks a reconstructed scene by replaying the recorded motion](/paper/p/2611.31894/). RPG can change the scene and the goal. A person checks each generated `check_success` function before practice. The scenes, initial-state distributions and scoring rules then stay fixed. [§III-B and Table I](https://arxiv.org/pdf/2610.02204v2#page=4)

Each round starts with a shared library and a system prompt. Initially nine CaP-X tools handle perception, state queries, inverse kinematics, motion and gripper control. Six higher-level skills combine them to pick, place, pick and place, transfer via the table, move above a target or push. Gemini 3.8 Flash acts as the Runtime Agent and writes task-level programs. On simulated YAM it sees overhead RGB and depth, RGB from both wrists, proprioception and execution history. A skill takes arguments such as the arm and target position. The two six-axis arms and their grippers accept a 14-dimensional vector of absolute joint-position targets. The skill returns its status and measured effects, which guide the next call together with fresh observations. [§III-A](https://arxiv.org/pdf/2610.02204v2#page=3) · [§IV-A](https://arxiv.org/pdf/2610.02204v2#page=5) · [Appendix G](https://arxiv.org/pdf/2610.02204v2#page=16)

### Diagnose the first physical error

A Privileged Agent runs separate episodes from the same five starts per task. It uses the same model and skills but can also see object identities, poses, sizes, velocities and cloth corners when choosing calls. The skill implementations never see that extra state. If the privileged run succeeds, it offers an example of what the current code can do with better information. If both agents fail at the same step, their shared implementation deserves scrutiny. The paper does not specify which outcome the privileged run produced for the pictured collision. [§III-C](https://arxiv.org/pdf/2610.02204v2#page=4)

The Video Analyzer aligns phases by arm, object role and operation. It compares frames, skill arguments and returns, perception outputs, commanded and measured states, simulator truth and scores, adding an ABC video when available. It identifies the first observable failure and recommends a correction. The Implementor edits the library or prompt between rounds. Fable 5.1 handles this offline analysis and revision. The episode itself runs with one fixed version. [§III-C](https://arxiv.org/pdf/2610.02204v2#page=5) · [Appendix A](https://arxiv.org/pdf/2610.02204v2#page=13)

In the bottle example, `pick_and_place_tall_object()` could proceed after an unreachable waypoint. The repair locates the opening and checks the whole route, including approach, lift, transit, release and retreat. After confirming the grasp, the robot aligns the bottle with the opening and clears the rim before lowering it. It releases only once the bottle is inside and checks containment again after opening the gripper. A separate evaluator reads the final simulator state. Both target bottles must be correctly placed even if the agent reports success sooner. [Appendix B(a)](https://arxiv.org/pdf/2610.02204v2#page=13) · [Table VIII](https://arxiv.org/pdf/2610.02204v2#page=16) · [Scoring](https://arxiv.org/pdf/2610.02204v2#page=6)

{% assign placement = page.figures[1] %}{% include paper-figure.html figure=placement lang="en" %}

### When a perfect repair can still be rejected

In round 12, the robot placed both bottles correctly on five of five development starts, up from one. Only the 17 development tasks can generate edits, at most one per task below 5/5. Each candidate starts from the same round baseline and must load, preserve interfaces and use deployable observations. All 22 tasks then count, including Restack cubes for validation and four tasks excluded from direct failure feedback. [Appendix A](https://arxiv.org/pdf/2610.02204v2#page=12) · [Table X](https://arxiv.org/pdf/2610.02204v2#page=17)

The Runtime Agent compares each candidate with the round baseline on five fixed starts per task, or 110 complete episodes per system. Mean success must rise and no task may lose more than one success out of five. For example, gaining four bottle successes and losing two lifts would raise the mean but fail the second condition. [SCALPEL tests the handoff to the next action on selected earlier cases](/paper/p/2612.23648/). Here even tasks already at 5/5 return for full episodes. [Eq. 2](https://arxiv.org/pdf/2610.02204v2#page=5)

The Merger starts with the eligible change that raised the mean most, then tries further changes in order, with up to eight integration attempts. For overlapping files it first merges against the common parent and asks a coding agent to resolve remaining conflicts. The merged system faces the same two tests against the original round baseline. If it fails or the Merger declines to retain it, the next round starts from the previous system. [Appendix A(e–f)](https://arxiv.org/pdf/2610.02204v2#page=12)

## Evidence

### What the five development starts missed

After practice, the authors froze every saved version and tested each on ten separate starts per task. These came from the same distributions, with variation in object pose, friction, table height, cameras and depth. None entered revision or checkpoint selection. Bottle placement scored 2/10 in round 11, 9/10 in round 12, 7/10 in round 13 and 10/10 in round 15. Passing both development checks left room for losses on other starts. Two-arm handover rose from 3/10 to 10/10 without direct feedback, but its development scores still counted in both checks. [Tables VI–VII](https://arxiv.org/pdf/2610.02204v2#page=15)

The authors combined seven CaP-X tasks with 15 ABC-derived or analogous tasks. RPG and ASPIRE both used Gemini 3.8 Flash online, with up to 30 model turns, 12 observation calls and 1,200 seconds of wall time. RPG also capped robot time at 20 minutes, skill calls at 400 in the final configuration and each generated program at 300 seconds. [ASPIRE stores verified repairs for retrieval](/paper/p/2607.00272/). Its score here comes from the RPG authors running the released code on YAM in MuJoCo. [§IV-B](https://arxiv.org/pdf/2610.02204v2#page=6) · [Appendix A(i)](https://arxiv.org/pdf/2610.02204v2#page=13)

| Simulated YAM, same 220 starts | Online model | Successes | Rate |
| --- | --- | --- | --- |
| CaP-Agent0, 50 turns | Gemini 3.8 Flash | 107/220 | 48.6% |
| CaP-Agent0, best of four models, 50 turns | GPT-6 Astra Pro | 132/220 | 60.0% |
| RATs, 50 turns, success at any time | Gemini 3.8 Flash | 92/220 | 41.8% |
| ASPIRE, 30 turns | Gemini 3.8 Flash | 166/220 | 75.5% |
| RPG, 30 turns, round 15 | Gemini 3.8 Flash | 209/220 | 95.0% |

Of the 43 extra completions over ASPIRE, eight came from inserting into a fixture and seven from bottle placement. ASPIRE led by one trial each on serving and standard cube sorting. The 19.5-point gap compares complete systems under similar online limits. The authors did not report a comparison at matched offline cost. [Table II](https://arxiv.org/pdf/2610.02204v2#page=7)

{% assign rounds = page.figures[2] %}{% include paper-figure.html figure=rounds lang="en" %}

### Which changes made a difference?

The largest rise in this single practice run came in round 4, from 43.2% to 73.6%. Only the prompt changed. It limited repeated observation requests, tracked the remaining budget and encouraged action on current estimates. The prompt then stayed fixed through round 15. Across the run the library grew from 15 entries to 38, with 66 modifications to existing skills. [Fig. 4 and §IV-B](https://arxiv.org/pdf/2610.02204v2#page=6)

Two controls separate diagnosis from execution. First, all variants started with the same 15 entries, prompt, models, budgets and acceptance tests. After five rounds the complete system reached 172/220. Removing the Video Analyzer gave 114/220. Removing the Privileged Agent or both components gave 112/220 each. Removing the analyzer also removes access to source videos during diagnosis. All variants retain the six skills initially built from those trajectories. [Table III](https://arxiv.org/pdf/2610.02204v2#page=7)

Second, the authors fixed the runtime model, prompt, perception code and budgets and swapped only the library on ten paired starts per task. These two snapshots differ from the pair in the round 12 bottle example. Two-arm lift rose from 6/10 to 10/10, dish placement from 5/10 to 9/10 and nut assembly from 5/10 to 8/10. Bottle placement stayed at 10/10 in both libraries, serving as a regression check. The total rose from 26/40 to 37/40, a gain of 27.5 percentage points. [Table IV](https://arxiv.org/pdf/2610.02204v2#page=8)

The old lift routine reported the commanded 6 cm as the actual rise even when it moved only 4.6–5.1 cm. The revision finishes the approach, measures fingertip position after grasping and checks actual rise, retention and levelness. Failures fell from 12 of 13 lift calls to zero of 11. Several routines changed together, so these call counts cannot assign the entire task gain to lifting. Both libraries passed 12/14 auxiliary checks, yet adding five paired ABC sorting trials revealed a pooled drop from 6/6 to 5/6. [§IV-D](https://arxiv.org/pdf/2610.02204v2#page=8)

### What reached the physical robot?

RPG and both CaP-Agent0 variants received the same coordinate calibration, pad offsets, empty-gripper aperture setting and one uniform grasp offset. No object or task received separate tuning. The team then froze behavior, omitted the Privileged Agent and Video Analyzer, and manually reproduced randomized starts across methods. Each trial allowed autonomous retries with low reasoning effort until 30 VLM calls or 20 minutes, whichever came first. Human resets and assistance were prohibited. [§III-E](https://arxiv.org/pdf/2610.02204v2#page=5) · [§IV-E](https://arxiv.org/pdf/2610.02204v2#page=8)

{% assign yam = page.figures[3] %}{% include paper-figure.html figure=yam lang="en" %}

| Physical YAM, ten trials per task | CaP-Agent0 · Gemini | CaP-Agent0 · GPT-6 | RPG · Gemini |
| --- | --- | --- | --- |
| Ball inside → drawer closed with ball inside | 7/10 → 3/10 | 6/10 → 4/10 | 10/10 → 10/10 |
| Folded towel | 0/10 | 9/10 | 10/10 |
| Bowl at center → transfer complete | 6/10 → 0/10 | 8/10 → 1/10 | 10/10 → 10/10 |

Each arrow links two scores from the same trials. The left gripper can stage the bowl on the table. After release, the right gripper alone must hold the bowl off the table for at least three seconds. The GPT-6 baseline reached the center eight times and completed just one transfer. RPG completed all ten. Only final outcomes count toward the 30/30 total. [Table V](https://arxiv.org/pdf/2610.02204v2#page=11)

RPG folded the towel in 10/10 physical trials. The estimated footprint had to shrink to 40–60% of the original and the sides had to look approximately parallel. Simulation required 42–58%, corner alignment within 5 cm, the moved corners at least 3 mm above their targets and thickness below 5 cm. RPG finished at 3/10 there. Tightening alignment to 1 cm on the same starts yielded 0/10 throughout. The two environments answer different questions about fold quality. [Physical criterion](https://arxiv.org/pdf/2610.02204v2#page=8) · [Simulation criterion](https://arxiv.org/pdf/2610.02204v2#page=6) · [Table IX](https://arxiv.org/pdf/2610.02204v2#page=16)

## Further Analysis

When repairing a shared skill, check the object after release and retest the other tasks that use the same code. In my reading, the library swap measures the effect of new code but leaves the benefit of retesting a merge unquantified. [Appendix A](https://arxiv.org/pdf/2610.02204v2#page=12) · [Table IV](https://arxiv.org/pdf/2610.02204v2#page=8)

**Proposed check.** Save each merged candidate before the second test and compare automatic acceptance with the current rule on fresh paired starts. Count both lost successes on previously solved tasks and new completions forgone by rejecting a merge.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 목표 위치에 도달해도 손에 든 병은 통 벽에 부딪힐 수 있다. 이때 공용 코드를 고치면 같은 동작을 쓰는 다른 과제가 실패할 수도 있다.
- **기여.** Reconstruct, Practice, Go Real(RPG)은 시뮬레이션에서 실패한 실행을 근거로 skill 코드와 호출 지침을 고친다. 모델 가중치는 고정한다.
- **Novelty.** 연습할 때만 simulator 내부 상태를 볼 수 있는 agent를 따로 실행한다. 두 실행을 영상으로 대조해 수정안을 만들고, 각 후보와 병합본을 차례로 여러 과제에서 검사한다.
- **검증.** 시뮬레이션 22개 과제의 별도 초기 배치에서 1라운드 후 63/220이던 성공 횟수가 15라운드 후 209/220으로 늘었다. 실물 YAM에서는 장비에 맞게 보정한 뒤 30회 모두 성공했다.
- **한계.** 실물 결과는 공통 보정을 거친 세 과제에서 각 10회씩 얻었다. 수건 접기는 시뮬레이션과 실물의 채점 기준도 다르다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 병이 통에 걸린 순간

통 주위에 병이 여섯 개 있다. 옮길 대상은 두 개다. 검은 병 하나와 파란색·노란색 라벨이 붙은 투명한 병 하나다. 나머지 네 개는 그대로 둬도 된다. Fig. 3의 로봇은 이미 병을 집었다. 그런데 gripper가 통 입구에 다가가자 병 옆면이 벽에 걸린다. 손을 펴기 전에 무엇을 더 확인해야 할까? 그렇게 고친 동작을 다른 과제에서도 쓰려면 어떤 검사를 통과해야 할까? [Fig. 3](https://arxiv.org/pdf/2610.02204v2#page=4) · [부록 G](https://arxiv.org/pdf/2610.02204v2#page=17)

RPG는 먼저 로봇이 반복해서 시도할 과제를 만든다. Constructor는 ABC 데이터에서 고른 과제마다 최대 7.5분 동안 실행 궤적 3–8개의 영상과 설명을 검토해 어떤 동작을 MuJoCo에서 연습할지 정한다. 선글라스 정리는 안경이 이미 들어 있는 케이스를 닫는 문제로 좁힌다. 수건을 마는 시연을 보고 한 번 접는 과제를 만들기도 한다. [RESET은 기록한 동작을 재생해 복원한 장면을 검증한다](/paper/p/2611.31894/). RPG에서는 장면이나 목표가 달라져도 된다. Constructor가 만든 과제별 `check_success` 함수가 의도한 결과를 재는지 사람이 검토한 뒤 장면과 초기 상태 분포, 판정 규칙을 고정한다. [§III-B와 Table I](https://arxiv.org/pdf/2610.02204v2#page=4)

각 라운드의 실행 시스템은 공용 skill library와 system prompt로 구성된다. 처음에는 CaP-X에서 가져온 도구 9개가 인식, 상태 조회, 역기구학, 이동, gripper 제어를 맡는다. 이를 조합해 집기, 놓기, 집어 옮기기, 탁자에 놓았다가 다른 손으로 받기, 목표 위로 이동하기, 밀기까지 6개 skill을 만든다. 실행을 맡은 Runtime Agent는 Gemini 3.8 Flash로 과제에 맞는 프로그램을 작성한다. 시뮬레이션 YAM에서는 위에서 찍은 RGB와 depth, 양쪽 손목의 RGB, 로봇 자체 상태와 실행 이력을 읽는다. Skill은 사용할 팔과 목표 위치 등을 인자로 받는다. 6자유도 팔 두 개와 gripper 두 개에 보내는 명령은 각 관절의 절대 목표 위치를 담은 14차원 벡터다. 호출이 끝나면 종료 상태와 측정한 변화량을 돌려준다. 이 값과 새 관측을 보고 다음 호출을 결정한다. [§III-A](https://arxiv.org/pdf/2610.02204v2#page=3) · [§IV-A](https://arxiv.org/pdf/2610.02204v2#page=5) · [부록 G](https://arxiv.org/pdf/2610.02204v2#page=16)

### 처음 어긋난 동작을 어떻게 찾나

Privileged Agent는 과제마다 같은 다섯 배치에서 별도로 실행한다. 모델과 skill은 그대로 두고, 호출할 함수와 인자를 정할 때 물체의 이름·자세·크기·속도와 천 모서리 좌표도 볼 수 있게 한다. 이 정보는 skill 내부에 전달하지 않는다. 이쪽만 성공하면 같은 코드로도 더 정확한 정보를 얻었을 때 가능한 행동을 볼 수 있다. 양쪽 모두 같은 단계에서 실패하면 공통으로 쓰는 코드부터 의심해 볼 수 있다. Fig. 3의 충돌 사례에서 Privileged Agent가 실제로 성공했는지는 명시하지 않았다. [§III-C](https://arxiv.org/pdf/2610.02204v2#page=4)

Video Analyzer는 같은 팔이 같은 역할의 물체에 같은 동작을 하는 구간끼리 맞춘다. 영상, skill 호출 인자와 반환값, 인식 결과, 로봇에 보낸 명령과 측정값, simulator 내부 상태, 판정 결과를 비교하고 관련 ABC 영상이 있으면 함께 본다. 실패가 처음 드러난 시점을 찾고 수정 방법을 제안하면 Implementor가 라운드 사이에 library나 prompt를 수정한다. 이 분석과 수정에는 Fable 5.1을 쓴다. 한 episode를 실행하는 도중에는 코드와 지침이 바뀌지 않는다. [§III-C](https://arxiv.org/pdf/2610.02204v2#page=5) · [부록 A](https://arxiv.org/pdf/2610.02204v2#page=13)

병을 옮기던 `pick_and_place_tall_object()`는 도달할 수 없는 경유점이 있어도 다음 동작을 계속할 수 있었다. 수정 후에는 통 입구를 찾고 접근부터 들어 올리기, 운반, 놓기, 손을 빼는 구간까지 전체 경로를 점검한다. 파지를 확인한 뒤 병을 통 입구에 맞추고 병 바닥이 가장자리를 넘은 다음에 내린다. 병이 안으로 들어가야 손을 펴고, 놓은 뒤에도 병이 통 안에 남았는지 다시 확인한다. 성공 여부는 별도의 판정기가 마지막 simulator 상태를 읽어 결정한다. Agent가 먼저 성공을 선언해도 목표로 지정한 두 병이 모두 제자리에 있어야 점수를 받는다. [부록 B(a)](https://arxiv.org/pdf/2610.02204v2#page=13) · [Table VIII](https://arxiv.org/pdf/2610.02204v2#page=16) · [채점 기준](https://arxiv.org/pdf/2610.02204v2#page=6)

{% assign placement = page.figures[1] %}{% include paper-figure.html figure=placement lang="ko" %}

### 다섯 번 다 성공해도 수정을 버릴 수 있다

12라운드에는 개발용 다섯 배치 중 한 곳에서만 성공하던 병 넣기를 다섯 곳 모두에서 성공했다. 직접 수정안을 낼 수 있는 과제는 개발용 17개다. 이 중 한 번이라도 실패한 과제마다 후보를 최대 하나 만든다. 각 후보는 라운드 시작 시점의 동일한 코드에서 출발한다. 불러오는 데 문제가 없는지, 기존 호출 규약을 지키는지, 실물에서 얻을 수 있는 관측만 쓰는지 확인한다. 이후 검사에는 검증용 Restack cubes와 실패를 직접 분석하지 않는 네 과제까지 22개가 모두 들어간다. [부록 A](https://arxiv.org/pdf/2610.02204v2#page=12) · [Table X](https://arxiv.org/pdf/2610.02204v2#page=17)

Runtime Agent는 과제당 같은 다섯 배치에서 라운드 시작본과 각 후보를 비교한다. 22개 과제를 다섯 번씩 끝까지 실행하므로 한 버전당 110회다. 평균 성공률이 오르고 어느 과제에서도 성공 횟수가 두 번 이상 줄지 않아야 한다. 예를 들어 병 넣기에서 네 번 더 성공하고 양팔로 들기에서 두 번 덜 성공하면 평균은 오르지만 두 번째 조건에서 탈락한다. [SCALPEL은 선별한 과거 사례에서 다음 동작으로 넘어가는 조건을 검사한다](/paper/p/2612.23648/). RPG는 이미 5/5인 과제도 끝까지 다시 실행한다. [식 2](https://arxiv.org/pdf/2610.02204v2#page=5)

Merger는 통과한 후보 중 평균을 가장 크게 올린 것부터 채택하고 나머지를 순서대로 합쳐 본다. 한 라운드에 병합을 최대 여덟 번 시도한다. 같은 파일을 수정한 경우 공통 원본을 기준으로 두 변경을 합치고 남은 충돌은 coding agent가 해결한다. 병합한 버전도 라운드 시작본과 비교해 같은 두 조건을 다시 검사한다. 검사를 통과하지 못하거나 Merger가 채택하지 않으면 이전 버전으로 다음 라운드를 시작한다. [부록 A(e–f)](https://arxiv.org/pdf/2610.02204v2#page=12)

## 검증 결과

### 개발용 다섯 배치로는 걸러내지 못한 변화

연습이 끝난 뒤 저자들은 라운드마다 저장했던 버전을 전부 고정하고 과제별로 따로 남겨 둔 초기 배치 열 개에서 평가했다. 개발 때와 같은 분포에서 물체 자세, 마찰, 탁자 높이, 카메라, depth 등을 달리했다. 이 배치들은 수정이나 checkpoint 선택에 쓰지 않았다. 병 넣기는 11라운드 2/10, 12라운드 9/10, 13라운드 7/10, 15라운드 10/10이었다. 개발 중 두 검사를 모두 통과한 뒤에도 다른 배치의 성적은 떨어질 수 있다. 직접 피드백 없이 3/10에서 10/10으로 오른 양팔 간 물체 전달 과제도 개발용 점수는 수정안 채택 기준에 포함됐다. [Tables VI–VII](https://arxiv.org/pdf/2610.02204v2#page=15)

저자들은 CaP-X 7개 과제에 ABC에서 가져오거나 비슷하게 만든 15개를 더했다. RPG와 ASPIRE는 실행 모델이 Gemini 3.8 Flash로 같고 episode당 모델과의 상호작용 30회, 관측 호출 12회, 실제 경과 시간 1,200초가 상한이다. RPG는 로봇 동작 시간도 20분으로 제한한다. 최종 설정에서는 skill을 최대 400회 호출하며 생성한 프로그램 한 번의 실행은 300초를 넘길 수 없다. [ASPIRE는 검증한 수정법을 저장하고 필요할 때 찾아 쓴다](/paper/p/2607.00272/). 여기서 ASPIRE 점수는 RPG 저자들이 공개 코드를 MuJoCo의 YAM에서 실행해 얻었다. [§IV-B](https://arxiv.org/pdf/2610.02204v2#page=6) · [부록 A(i)](https://arxiv.org/pdf/2610.02204v2#page=13)

| 시뮬레이션 YAM, 같은 초기 배치 220개 | 실행 모델 | 성공 횟수 | 성공률 |
| --- | --- | --- | --- |
| CaP-Agent0, 50회 | Gemini 3.8 Flash | 107/220 | 48.6% |
| CaP-Agent0, 네 모델 중 최고 성적, 50회 | GPT-6 Astra Pro | 132/220 | 60.0% |
| RATs, 50회, 도중에 성공해도 인정 | Gemini 3.8 Flash | 92/220 | 41.8% |
| ASPIRE, 30회 | Gemini 3.8 Flash | 166/220 | 75.5% |
| RPG, 30회, 15라운드 후 | Gemini 3.8 Flash | 209/220 | 95.0% |

ASPIRE보다 43회 더 성공했다. 그중 여덟 번은 고정 장치에 끼우기, 일곱 번은 병 넣기에서 나왔다. 접시에 담기와 기본 큐브 분류에서는 ASPIRE가 한 번씩 앞섰다. 19.5%p 차이는 실행 시 호출과 시간 한도를 맞춘 전체 시스템 간 차이다. 오프라인 개선 비용까지 맞춘 대조 결과는 제시하지 않았다. [Table II](https://arxiv.org/pdf/2610.02204v2#page=7)

{% assign rounds = page.figures[2] %}{% include paper-figure.html figure=rounds lang="ko" %}

### 어떤 수정이 성적에 영향을 줬나

이 곡선은 한 번의 연습 과정에서 나왔다. 가장 가파른 상승은 43.2%에서 73.6%로 뛴 4라운드다. 이때는 prompt만 바뀌었다. 관측을 반복 요청하는 횟수에 상한을 두고 남은 호출 횟수를 따지면서 현재 추정값으로 행동하도록 했다. 이후 15라운드까지 prompt는 그대로였다. 연습 전체에 걸쳐 library는 15개에서 38개 항목으로 늘었고 기존 skill을 수정한 횟수는 66회였다. [Fig. 4와 §IV-B](https://arxiv.org/pdf/2610.02204v2#page=6)

저자들은 실패 진단과 실행 코드의 영향을 따로 살폈다. 먼저 초기 항목 15개와 prompt, 모델, 실행 한도, 채택 조건을 맞추고 다섯 라운드씩 연습시켰다. 두 진단 요소를 모두 쓰면 172/220, Video Analyzer를 빼면 114/220, Privileged Agent를 빼거나 둘 다 빼면 각각 112/220이었다. Video Analyzer를 빼면 진단할 때 원본 영상도 볼 수 없게 된다. 처음에 그 영상에서 만든 skill 여섯 개는 모든 조건에 남아 있다. [Table III](https://arxiv.org/pdf/2610.02204v2#page=7)

다음으로 실행 모델과 prompt, 인식 코드, 실행 한도를 고정하고 과제당 같은 열 개 배치에서 library만 바꿨다. 이 비교에 쓴 두 버전은 앞서 본 12라운드의 수정 전후와 다르다. 양팔로 들기는 6/10에서 10/10, 접시를 선반에 놓기는 5/10에서 9/10, 너트 조립은 5/10에서 8/10으로 올랐다. 병 넣기는 기존 동작이 망가지는지 확인하는 과제로 두 버전 모두 10/10이었다. 합계는 26/40에서 37/40으로 27.5%p 올랐다. [Table IV](https://arxiv.org/pdf/2610.02204v2#page=8)

기존 들어 올리기 함수는 실제로 4.6–5.1cm만 움직여도 명령값인 6cm만큼 올라갔다고 보고했다. 수정 후에는 접근 동작을 끝낸 뒤 실제로 잡은 시점의 손끝 위치를 기준으로 삼는다. 얼마나 올라갔는지, 계속 잡고 있는지, 물체의 수평이 유지되는지 확인한다. 수정 전에는 이 함수를 13번 호출해 12번 실패했다. 수정 후에는 11번 모두 성공했다. 여러 함수를 함께 바꿨으므로 과제 전체의 개선을 이 함수 하나에 돌리기는 어렵다. 별도 검사에서는 두 버전 모두 14개 중 12개를 통과했지만 ABC 분류에 다섯 쌍을 추가해 합산하자 6/6에서 5/6으로 떨어졌다. [§IV-D](https://arxiv.org/pdf/2610.02204v2#page=8)

### 실물 로봇에는 무엇을 옮겼나

RPG와 두 CaP-Agent0에 같은 좌표 보정과 gripper 패드의 offset, 빈 gripper의 벌어진 폭 설정을 적용했다. 모든 물체와 과제에 같은 파지 offset을 썼다. 이후 동작을 고정하고 Privileged Agent와 Video Analyzer를 제외했다. 사람이 무작위로 정한 초기 배치를 각 방법의 실험에서 똑같이 재현했다. 추론 강도는 낮게 두고 VLM 호출 30회와 20분 중 먼저 도달한 한도까지 스스로 재시도할 수 있었다. 사람의 개입이나 중간 초기화는 허용하지 않았다. [§III-E](https://arxiv.org/pdf/2610.02204v2#page=5) · [§IV-E](https://arxiv.org/pdf/2610.02204v2#page=8)

{% assign yam = page.figures[3] %}{% include paper-figure.html figure=yam lang="ko" %}

| 실물 YAM, 과제마다 10회 | CaP-Agent0 · Gemini | CaP-Agent0 · GPT-6 | RPG · Gemini |
| --- | --- | --- | --- |
| 공 넣기 → 공이 안에 든 채로 서랍 닫기 | 7/10 → 3/10 | 6/10 → 4/10 | 10/10 → 10/10 |
| 수건 접기 | 0/10 | 9/10 | 10/10 |
| 그릇을 가운데로 옮기기 → 전달 완료 | 6/10 → 0/10 | 8/10 → 1/10 | 10/10 → 10/10 |

화살표 앞뒤는 같은 열 번의 시도에서 잰 중간 성적과 최종 성적이다. 왼손이 그릇을 탁자에 잠시 놓아도 되지만 놓은 뒤에는 오른손만으로 그릇을 탁자에서 띄운 채 3초 이상 유지해야 한다. GPT-6을 쓴 비교군은 가운데까지 여덟 번 옮겼고 전달을 끝낸 건 한 번이었다. RPG는 열 번 모두 끝냈다. 총 30/30에는 최종 성공만 센다. [Table V](https://arxiv.org/pdf/2610.02204v2#page=11)

실물 수건은 위에서 본 면적이 처음의 40–60%로 추정되고 양 변이 대략 평행하면 통과했다. 이 조건에서 RPG는 10/10이었다. 시뮬레이션에서는 면적 42–58%, 대응 모서리 간격 5cm 이내, 옮긴 모서리가 목표 모서리보다 3mm 이상 위에 있는 상태, 최대 두께 5cm 미만을 요구했다. 최종 성적은 3/10이었다. 같은 초기 배치에서 모서리 허용 오차를 1cm로 좁히자 모든 라운드에서 0/10이었다. 두 환경이 요구한 접기의 정밀도가 다르다. [실물 기준](https://arxiv.org/pdf/2610.02204v2#page=8) · [시뮬레이션 기준](https://arxiv.org/pdf/2610.02204v2#page=6) · [Table IX](https://arxiv.org/pdf/2610.02204v2#page=16)

## 추가 분석

공용 동작을 고칠 때는 물체를 놓은 뒤의 실제 상태와 그 코드를 함께 쓰는 다른 과제의 성적을 모두 확인할 가치가 있다. 필자가 보기에 library 교체 실험은 새 코드의 효과를 보여 주지만, 병합 후 재검사가 성능 하락을 얼마나 줄였는지는 알려 주지 않는다. [부록 A](https://arxiv.org/pdf/2610.02204v2#page=12) · [Table IV](https://arxiv.org/pdf/2610.02204v2#page=8)

**확인 제안.** 재검사 직전의 병합본을 모두 저장하고 무조건 채택하는 경우와 현재 규칙을 적용한 경우를 새로운 동일 배치에서 비교해 보자. 기존에 성공하다 실패로 돌아선 횟수와 병합본을 버리면서 놓친 새 성공 횟수를 함께 세면 된다.
