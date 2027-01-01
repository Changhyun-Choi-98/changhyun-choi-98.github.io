---
layout: paper-brief
nav_exclude: true
section: paper
title: "RecoverScope: Physical-State Scoped Skill Recovery for Robot-Use Agents"
description: "RecoverScope raised Qwen4 success on seven RoboCasa tasks from 29.3% to 40.0%. Why did it use no stored skill after 26 missed grasps on LIBERO-plus?"
paper_id: arxiv:2612.49571
permalink: /paper/p/2612.49571/
comment_id: paper-2612.49571
date: '2027-01-01'
published_on: '2026-12-31'
language: en
comments: true
authors: ["Jiaqi Fan", "Xuyu Fan", "Rui Xu", "Qing Wang", "Xu Li", "Yili Fu"]
affiliations: []
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49571v1
aliases: ["RecoverScope"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.49571v1
  - label: GitHub
    url: https://github.com/Jq-F/RecoverScope
summary: "RecoverScope checks where a stored grasp correction beat a plain retry from the same failure. On seven simulated kitchen tasks with Qwen4, the controller finished 19 trials that fixed retry missed and lost four that it solved."
summary_ko: "RecoverScope는 같은 파지 실패 장면에서 단순 재시도보다 효과가 있었던 보정 동작을 찾아 쓴다. Qwen4로 시뮬레이션 주방 과제 7개를 수행할 때 단순 재시도로 실패한 19건을 끝냈고, 반대로 단순 재시도라면 성공했을 4건을 놓쳤다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.failure-detection, contribution.method, artifact.controller, system.rua, agent.failure-recovery, goal.success-improvement, goal.compute-efficiency, goal.generalization, goal.robustness]
featured_tags: [system.rua, agent.failure-recovery, agent.skill-library, statistics.paired-trials, armmodel.franka-panda]
conditions:
  - label: "Offline RoboCasa development · 34 failure checkpoints on three tasks, eight Python skills and one default retry per checkpoint"
    source: "Fig. 1, §§III-B–C and IV-A, Eqs. 2–7, pp. 2–4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, system.code-as-policy, agent.code-generation, agent.skill-library, action.policy-code, trainstage.training-free, evalenv.simulation, evalenv.offline-replay, task.grasping, task.regrasping, modality.language, frame.robot-base-frame, datasource.simulation-data, dataunit.episode, collectionmethod.policy-rollouts, alignment.paired, annotation.success-label, split.task-split, protocol.offline-evaluation, probe.counterfactual-test, statistics.paired-trials, robust.recovery-trial, metric.success-rate, repro.hyperparameters]
  - label: "RoboCasa · frozen Qwen3.8-27B on ten held-out tasks, 20 seeds per task and a seven-task open-top subset"
    source: "§§III-A–D and IV-A–B, Table I, Fig. 2, pp. 3–5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, role.verifier, role.executor, role.router, system.code-as-policy, agent.tool-use, agent.skill-library, agent.self-verification, mechanism.retrieval, inference.reranking, modality.language, cameraview.multi-view, action.discrete-skill, action.gripper-command, frame.world-frame, frame.robot-base-frame, execution.closed-loop, execution.event-triggered-control, evalenv.simulation, task.grasping, task.regrasping, task.pick-and-place, object.occlusion, transfer.cross-task-transfer, exposure.held-out, exposure.zero-shot, unseen.unseen-task, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, robust.recovery-trial, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, use.controller-feedback, stage.inference-only]
  - label: "RoboCasa · Qwen4-35B-A3B with the frozen Qwen3.8 library on seven open-top tasks, 140 episodes"
    source: "§§III-A–D and IV-A–B, Table I and Fig. 2, pp. 3–5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, role.verifier, role.executor, role.router, system.code-as-policy, agent.tool-use, agent.skill-library, agent.self-verification, mechanism.retrieval, inference.reranking, modality.language, cameraview.multi-view, action.discrete-skill, action.gripper-command, frame.world-frame, frame.robot-base-frame, execution.closed-loop, execution.event-triggered-control, evalenv.simulation, task.grasping, task.regrasping, task.pick-and-place, transfer.cross-task-transfer, exposure.held-out, exposure.zero-shot, unseen.unseen-task, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, statistics.significance-test, robust.recovery-trial, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, use.controller-feedback, stage.inference-only]
  - label: "RoboCasa · Fixed Retry, Task-Indexed, Single-Success and SR-Filtered on shared perception and motion primitives"
    source: "§IV-A–B, Table I, pp. 4–5"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, adapt.frozen-backbone, evalenv.simulation, task.grasping, task.pick-and-place, execution.closed-loop, probe.matched-baseline, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa · Online Repair asks Qwen for a new correction after a confirmed miss"
    source: "§IV-A–B, Tables I–II, pp. 4–5"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, adapt.frozen-backbone, agent.replanning, evalenv.simulation, task.grasping, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa · demonstration-pretrained π0.5 human300 with pretraining exposure to nine of ten tasks"
    source: "§IV-A–B, Tables I–II, pp. 4–5"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, datasource.human-demonstrations, evalenv.simulation, task.pick-and-place, protocol.closed-loop-rollout, exposure.seen, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa · HexaShell without task-specific skills under Qwen3.8, seeds 1 to 10 on ten tasks"
    source: "§IV-B.1, Table II, p. 5"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, adapt.frozen-backbone, system.code-as-policy, agent.code-generation, agent.tool-use, evalenv.simulation, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "LIBERO-plus · target-robot libraries on 12 perturbed Panda tasks under Qwen3.8 and Qwen4"
    source: "§§III-A–B, IV-A and IV-C, Table III, Fig. 3, pp. 3–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, adapt.frozen-backbone, agent.skill-library, agent.self-verification, mechanism.retrieval, role.verifier, role.router, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, object.clutter, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.out-of-distribution, issue.distribution-shift, robust.visual-shift, probe.input-perturbation, statistics.multiple-seeds, statistics.significance-test, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.verifier-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
      - [modality.proprioception, origin.simulated, use.verifier-input, use.controller-feedback]
  - label: "LIBERO-plus · Fixed Retry, SR-Filtered and Online Repair on the same 60 episodes per method, plus Single-Success for Qwen4"
    source: "§IV-C, Table III, pp. 5–6"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, object.clutter, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.out-of-distribution, robust.visual-shift, statistics.multiple-seeds, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa · four 4D variants on seven tasks with common initial grounding, independent run of 840 episodes"
    source: "§IV-D, Table IV, p. 6"
    tags: [methodrole.ablation, family.vlm, modelname.qwen, agent.skill-library, mechanism.retrieval, evalenv.simulation, execution.closed-loop, task.pick-and-place, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "RoboCasa · same library with different cost and harm thresholds, 80 natural and 80 drift episodes"
    source: "§IV-E.1, Fig. 4a, pp. 6–7"
    tags: [methodrole.ablation, family.vlm, modelname.qwen, agent.skill-library, mechanism.retrieval, inference.reranking, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.controlled-ablation, robust.object-perturbation, statistics.paired-trials, metric.success-rate, metric.cycle-time]
  - label: "Grasp verification · controlled occlusion versus natural scenes, 18 episodes per setting"
    source: "§III-A.2 and §IV-E.2, pp. 3, 6–7"
    tags: [methodrole.ablation, role.verifier, agent.self-verification, object.occlusion, object.partial-observability, probe.controlled-ablation, metric.success-rate]
  - label: "Physical Franka Panda · 15 trials each for a blue block in a box, grasping in clutter and stacking"
    source: "§§III-A–B and IV-F, Table V, pp. 3, 7"
    tags: [methodrole.proposed-method, family.vlm, adapt.frozen-backbone, trainstage.training-free, agent.skill-library, agent.self-verification, role.verifier, role.router, mechanism.retrieval, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, task.grasping, task.regrasping, task.pick-and-place, object.clutter, modality.language, cameraview.multi-view, action.gripper-command, action.discrete-skill, frame.world-frame, frame.robot-base-frame, execution.closed-loop, execution.event-triggered-control, transfer.sim-to-real, exposure.zero-shot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.verifier-input, use.controller-feedback, stage.inference-only]
figures:
  - image: /paper/p/2612.49571/images/scope-compilation.png
    alt:
      en: "Flowchart linking development failures and matched replays to the deployed verifier and its two recovery choices."
      ko: "개발 중 겪은 실패와 paired replay에서 출발해 배포 시 파지 판정과 두 가지 복구 선택으로 이어지는 흐름."
    caption:
      en: "Follow the blue arrow from the upper row. The stored code travels with the conditions for using it. In the lower row a miss can still lead to an ordinary retry along the gray arrow."
      ko: "위쪽 파란 화살표를 따라가면 보정 코드와 그 코드를 쓸 조건이 함께 넘어간다. 아래에서는 파지에 실패해도 회색 화살표를 따라 평소 방식으로 다시 시도할 수 있다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.49571v1#page=2
  - image: /paper/p/2612.49571/images/open-top-tasks.png
    alt:
      en: "Success rates for Qwen4 with fixed retry, Qwen3.8 with RecoverScope and Qwen4 with the same library on seven RoboCasa tasks."
      ko: "RoboCasa 7개 과제에서 Qwen4의 단순 재시도, Qwen3.8의 RecoverScope, 같은 library를 쓴 Qwen4의 성공률."
    caption:
      en: "Compare dark blue with gray to keep Qwen4 fixed. On SinkToCounter the gap is seven completions in 20 attempts. On Iced Coffee both methods finish one."
      ko: "Qwen4를 고정하고 진한 파란색과 회색을 비교하자. SinkToCounter에서는 20회 중 7건 차이가 나고 Iced Coffee에서는 양쪽 모두 한 번씩 성공한다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.49571v1#page=5
  - image: /paper/p/2612.49571/images/runtime-and-break-even.png
    alt:
      en: "Success versus tokens for three selection rules and Online Repair, followed by projected cumulative hours for two Qwen models."
      ko: "세 가지 선택 규칙과 Online Repair의 토큰 수 대비 성공률, 두 Qwen 모델의 예상 누적 시간."
    caption:
      en: "Panel (a) compares rules on 160 episodes. Panel (b) projects time using the episode averages in Table I. The solid lines start 2.61 hours above zero to account for offline replay."
      ko: "(a)는 160개 episode에서 규칙을 바꾼 결과다. (b)는 Table I의 평균으로 누적 시간을 추산했다. 실선은 offline replay에 든 2.61시간에서 시작한다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.49571v1#page=7
---

## At a Glance

- **Problem.** A robot misses a grasp, adjusts its wrist and succeeds. Would an ordinary second attempt have worked just as well?
- **Contribution.** RecoverScope replays that choice in simulation and stores each corrective program with the physical conditions in which it helped.
- **Novelty.** Four measurements from depth images narrow the search. A check after lifting decides whether the gripper holds the object, missed it or needs more evidence.
- **Evidence.** With Qwen4 on 140 paired RoboCasa starts, the frozen library raised success from 29.3% with fixed retry to 40.0%. Asking the model for repairs reached 35.7% and took 59.2 seconds longer per episode on average.
- **Limitation.** The physical Panda completed 40 of 45 trials. How many of those required a correction remains open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The arm rises. Did the block come with it?

A Franka Panda has to pick up a blue block and put it in a box. The authors report 14 successful placements in 15 attempts. Now imagine the wrist hides the block just as the arm lifts. Opening the fingers for another try could drop a block the robot already holds. Heading straight to the box could carry an empty gripper. The task is real. This moment of uncertainty illustrates the decision rule, since the authors give no trace for an individual block trial. [Table V](https://arxiv.org/pdf/2612.49571v1#page=7) · [§III-A](https://arxiv.org/pdf/2612.49571v1#page=3)

A vision-language model (VLM) starts with the instruction and calibrated views. It marks two rectangles in normalized image coordinates, one for the block and one for the box. Within each rectangle the perception code isolates a group of foreground depth measurements. Camera calibration converts those pixels and depths into points in a shared 3D world frame. Motion routines take the resulting targets, approach the block, close the gripper and lift.

After every grasp and lift, a verifier reads the opening between the fingers, looks for foreground in the wrist and external RGB-D views, and checks whether the object moves with the end effector. The agent knows the poses of its base and tool. Even in simulation it has no access to object IDs or the simulator's contact flags. [Eq. 1 and §III-A.2](https://arxiv.org/pdf/2612.49571v1#page=3)

| Verdict | What the controller can do next |
| --- | --- |
| HOLDING | Carry the block to the box and place it. The evaluator checks the task after the episode. |
| NOTHOLDING | Enter recovery directly if an attempt remains. |
| UNKNOWN | Weigh the value of another view against its cost. The controller can move the camera, proceed or try another grasp. |

That third option matters when one camera cannot see past the fingers. In a separate occlusion test, the authors report five completed tasks in 18 episodes with this rule. A binary verdict and a fixed check of two views each yielded zero in 18. Under natural visibility the adaptive and fixed two-view checks both yielded three in 18. The authors describe an empirical rule but leave its numerical costs and thresholds unspecified. [§IV-E.2](https://arxiv.org/pdf/2612.49571v1#page=6) · [Continuation](https://arxiv.org/pdf/2612.49571v1#page=7)

### What makes a wrist adjustment worth trying?

Suppose the block is still on the table. A short Python program could use the wrist camera to center the next approach. This is one of the corrections the authors studied. Its priority comes from a separate development exercise on three RoboCasa kitchen tasks. A frozen VLM wrote eight candidate programs, drawing on operations such as shifting away from a rim, turning the wrist and locating the object from a different view. The authors kept the model weights fixed throughout. [Fig. 1](https://arxiv.org/pdf/2612.49571v1#page=2) · [§III-C](https://arxiv.org/pdf/2612.49571v1#page=3)

At each of 34 missed grasps, the authors saved the simulator and random number generator states. Restoring both let them run nine continuations per checkpoint, one ordinary retry and eight corrections, for 306 branches. Each branch ran to the end of the episode. A correction that gets the object off the table but loses it before placement can still earn a zero.

Compare each program with the ordinary retry at that checkpoint. If only the program succeeds, the pair counts as a **rescue**. If only the retry succeeds, it counts as **harm**. If both succeed or both fail, the pair contributes zero to the difference and stays in the denominator. [Eqs. 3–4](https://arxiv.org/pdf/2612.49571v1#page=3) · [Gain and admission](https://arxiv.org/pdf/2612.49571v1#page=4)

The authors use the rescues to set a range of situations for each program. They call this range its **scope**. Starting from the visible target points, the controller computes four numbers. Each row below shows how far the initial interval extends beyond the smallest and largest rescue values. [Eq. 2 and §III-C.1](https://arxiv.org/pdf/2612.49571v1#page=3)

| Measurement | Margin at each end |
| --- | ---: |
| Widest horizontal span | 4.5 cm |
| Visible vertical span between the 10th and 90th depth percentiles | 4.5 cm |
| Horizontal aspect ratio | 0.50 |
| Forward distance from the base in the robot's base frame | 16 cm |

All four values must fit. The controller also matches three recorded conditions. Is the object clearly visible, partly visible or hidden? Has it moved from its original position? Is the gripper empty? A block pushed aside during closure can have the same dimensions as before while failing the position check.

A wide margin can admit a case where the correction spoiled a good retry. If that case lies beyond every rescue along one axis, the authors move the boundary halfway between the harmful case and the nearest rescue on that axis. Harm inside the rescue ranges can survive this cut. The authors therefore count again over all development checkpoints still inside the scope. [§III-C and Eq. 7](https://arxiv.org/pdf/2612.49571v1#page=4)

For admission, the scope must contain at least two checkpoints and two rescues. Subtract harms from rescues and divide by the number of covered checkpoints. This gain must reach 0.15. The fraction harmed must stay at or below 0.10. Seven programs qualify. Each entry stores its code, scope, gain, harm rate and mean extra time. This calculation supplies the ranking without a new training loss.

Pruning cut the wrist correction from 14 eligible checkpoints to ten and raised its estimated gain from 0.21 to 0.40. That works out to about three net extra completions in the original 14 and four in the remaining ten. The program itself stayed the same. Excluding four states changed which outcomes counted toward its score and moved it ahead of slower routines that locate the object again from multiple views. [§IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

### Back to the empty gripper

For the blue block, the controller can now look up a correction using the current measurements. It needs neither the word “block” nor the task name for this lookup. Among matching programs it has yet to try, it picks the largest gain, breaking ties by lower harm and then shorter time. The wrist correction can win only where its narrower scope fits. An empty shortlist sends the robot back to the ordinary retry. [Eq. 8 and §III-D](https://arxiv.org/pdf/2612.49571v1#page=4)

After either action the verifier looks again. A confirmed hold allows transport and placement. Another miss gives the controller a fresh state to check within a limit of three attempts per stage. The robot can still ask the VLM to locate an object again. It never asks the model to write a new repair during these attempts. The reported 14 placements give no count of how often the wrist correction ran on hardware.

## Evidence

### Where did the extra 15 completions come from?

The authors moved the library from Qwen3.8-27B to Qwen4-35B-A3B with low reasoning effort. They kept the programs and their scopes frozen. Seven RoboCasa pick-and-place tasks allow an approach from above. Each had 20 paired seeds. On a given seed the Qwen4 methods shared the initial object localization. Later calls ran live. Time and tokens include the initial call. The six recovery methods shared perception, motion routines and the grasp check. The authors specify the Panda for LIBERO-plus and the hardware trials but leave the RoboCasa arm model unspecified. [§IV-A](https://arxiv.org/pdf/2612.49571v1#page=4) · [Table I](https://arxiv.org/pdf/2612.49571v1#page=5)

| Simulated kitchen · 140 episodes each | Success | Seconds per episode | VLM calls | Tokens |
| --- | ---: | ---: | ---: | ---: |
| Fixed Retry | 29.3% | 143.9 | 1.39 | 1,394 |
| Task-Indexed | 30.7% | 146.6 | 1.38 | 1,402 |
| Single-Success | 31.4% | 162.6 | 1.58 | 1,600 |
| SR-Filtered | 37.9% | 238.1 | 2.25 | 2,395 |
| Online Repair | 35.7% | 270.7 | 2.94 | 3,346 |
| RecoverScope | 40.0% | 211.5 | 1.97 | 2,008 |

RecoverScope solved 19 starts that Fixed Retry missed and lost four that Fixed Retry solved. The difference is 15 in 140, or 10.7 percentage points. The authors report an exact paired McNemar test of p = 0.0026 for that comparison. Fixed Retry still finished an episode 67.6 seconds sooner on average. Against Online Repair the advantage in success shrinks to 4.3 points and the time comparison reverses. RecoverScope saves 59.2 seconds and 1,338 tokens per episode. [§IV-B](https://arxiv.org/pdf/2612.49571v1#page=5)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

Moving an object from the sink to the counter accounts for seven of the 15 net gains. At 20 seeds, 55% versus 20% means eleven completions versus four. Moving in the opposite direction adds another three, four versus one. The aggregate tells us how many more episodes ended well. An individual bar leaves open whether a better grasp, an easier placement after that grasp or another change in the run decided a particular pair. [Fig. 2](https://arxiv.org/pdf/2612.49571v1#page=5)

### What changes when every method gets the same four measurements?

SR-Filtered admits programs at 15% raw development success and uses an unpruned two-dimensional scope. Comparing it with RecoverScope changes several choices at once. In an independent run the authors gave all four variants the same eight candidates, 34 checkpoints, four geometry features, margins, discrete checks and initial localization. Each variant ran 140 episodes on Qwen3.8 and 70 on Qwen4 across the seven tasks. [Table IV and §IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

| Rule used with 4D geometry | Qwen3.8 success | Calls | Qwen4 success | Calls |
| --- | ---: | ---: | ---: | ---: |
| A · Raw success rate | 35.0% | 2.30 | 37.1% | 2.09 |
| B · Gain over paired retry | 30.0% | 2.32 | 34.3% | 2.17 |
| C · B with harm pruning | 29.3% | 2.14 | 30.0% | 1.99 |
| D · C with cost ranking | 31.4% | 2.13 | 28.6% | 1.97 |

With all four measurements available, the simple rule based on raw success finished the most tasks on both models. Adding pruning to B saved 0.18 calls per episode on each model. It also reduced success by 0.7 points on Qwen3.8 and 4.3 points on Qwen4. The wrist correction's higher development score can coexist with fewer completions across a whole test set.

All seven stored gains differed. At the default tolerance of zero, C and D therefore selected by the same rule. Their score gap cannot establish an effect of breaking ties by cost. For that question the authors explicitly allow candidates within 0.05 of the best gain to compete on harm and speed. [§IV-D–E](https://arxiv.org/pdf/2612.49571v1#page=6)

### Which costs come back with repeated use?

Across four RoboCasa tasks with Qwen3.8, 80 ordinary episodes and 80 with 3.5 cm of object drift gave the default rule 30.6% success at 92.3 seconds per episode. Allowing the 0.05 tolerance yielded 30.0% at 83.5 seconds. Restricting the library to skills with zero observed harm in development yielded 28.1% at 70.0 seconds. Online Repair reached 29.4% at 140.8 seconds in this comparison. [Fig. 4a](https://arxiv.org/pdf/2612.49571v1#page=7)

{% assign time_cost = page.figures[2] %}
{% include paper-figure.html figure=time_cost lang="en" %}

The right panel uses a different workload. Table I includes three more tasks involving cabinet overhangs or flat blades for Qwen3.8, giving 200 episodes per method. RecoverScope reached 26.5% against 25.0% for Online Repair. Mean time fell from 128.8 to 90.7 seconds and tokens from 2,326 to 1,158, reductions of 29.6% and 50.2%. Across the 39 pairs both solved, the times were 90.3 and 74.2 seconds. The demonstration-pretrained π0.5 human300 checkpoint also reached 26.5% on the full set, with nine of the ten tasks represented in pretraining. [§IV-A–B](https://arxiv.org/pdf/2612.49571v1#page=4) · [Table I](https://arxiv.org/pdf/2612.49571v1#page=5)

Simulating the 306 development branches took 2.61 hours. Divide those hours in seconds by the 38.1 seconds saved per episode on Qwen3.8 or the 59.2 seconds saved on Qwen4. The authors estimate that the time savings cover replay after about 247 or 159 episodes respectively. These estimates assume the corresponding task mix and average cost persist. [Fig. 4b](https://arxiv.org/pdf/2612.49571v1#page=7)

Another comparison uses only seeds 1 through 10 on those ten tasks. With Qwen3.8, RecoverScope solved 30 of 100 episodes in 92.2 seconds on average. HexaShell without task-specific skills solved 14 of 100 in 218.6 seconds. [HexaShell lets the agent update Python code after reading each turn's feedback](/paper/p/2610.23479/). Here its mean call count was 20.78 versus 2.14 for RecoverScope. Both the interface and the recovery procedure differ. [Table II](https://arxiv.org/pdf/2612.49571v1#page=5)

### When the robot uses no stored correction

LIBERO-plus changes the table, viewpoint, language, clutter, layout or lighting around a simulated Franka Panda. The authors built libraries on three separate development tasks for this robot. The scope check can still reject a correction when the new view or geometry falls outside the conditions seen during development. Across 12 test tasks with five seeds each, Qwen4 encountered 26 confirmed misses. None triggered a stored program. Ordinary retries remained available, and both RecoverScope and Fixed Retry reached 33.3%. SR-Filtered used the library 14 times and reached 21.7%. Online Repair made 24 edits and reached 16.7%. With Qwen3.8, RecoverScope used eight stored corrections and reached 38.3%, below Fixed Retry at 40.0%. [§IV-C](https://arxiv.org/pdf/2612.49571v1#page=5) · [Table III and Fig. 3](https://arxiv.org/pdf/2612.49571v1#page=6)

On the physical Franka Panda the authors calibrated an external camera and a wrist RGB-D camera and used no real demonstrations or fine-tuning. Alongside the 14 blue-block placements, the robot picked out a target amid clutter 13 times in 15 attempts and stacked blocks 13 times in 15. That gives 40 completions in 45 trials, or 88.9%. Table V gives neither a Fixed Retry run nor the number of recoveries per task. [§IV-F and Table V](https://arxiv.org/pdf/2612.49571v1#page=7)

## Further Analysis

For a grasp controller I would store the result of the plain retry alongside every proposed correction. That record lets a developer ask how often a program rescued the task and how often it spoiled a second chance.

**Limitation (my reading).** The same 34 checkpoints determine where a skill applies and how much benefit to expect there, so the higher wrist score after pruning needs a check on fresh failures. [§III-C](https://arxiv.org/pdf/2612.49571v1#page=3) · [§IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

**Proposed check.** On new simulated misses inside the original wrist scope, replay the correction and a plain retry, then report rescues, harms and elapsed time separately for the states that pruning kept and those it excluded.

### Related Papers

- [Instant-RUA adjusts the grasp and release points of an earlier program before the first attempt](/paper/p/2612.46283/).
- [REGAIN measures how many successful runs an intervention spoils alongside the failures it rescues](/paper/p/2612.43849/).
- [Diagnosis-Guided Adaptive Recovery tests when a blocked route calls for replanning beyond a local correction](/paper/p/2611.04226/).

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 처음에는 블록을 놓쳤지만 손목 위치를 바꾼 뒤 잡았다. 원래 방식으로 한 번 더 시도해도 잡을 수 있었을까?
- **기여.** RecoverScope는 시뮬레이션에서 같은 실패 장면으로 돌아가 두 방법을 시험하고, 보정 동작이 도움이 된 물리적 조건을 코드와 함께 저장한다.
- **Novelty.** 깊이 영상에서 잰 네 가지 값으로 후보를 좁힌다. 물체를 들어 올린 뒤에는 잡았는지, 놓쳤는지, 증거가 더 필요한지 구분한다.
- **검증.** RoboCasa에서 Qwen4로 초기 조건 140쌍을 비교하자 단순 재시도의 성공률은 29.3%, 저장한 동작을 쓰면 40.0%였다. 모델에 보정을 요청하면 성공률은 35.7%였고 실행 시간은 평균 59.2초 더 길었다.
- **한계.** 실물 Panda는 45회 중 40회 과제를 끝냈다. 그중 몇 번이나 보정이 필요했는지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 팔이 올라갈 때 블록도 따라왔을까?

Franka Panda가 파란 블록을 집어 상자에 넣는다. 저자들이 실물에서 보고한 결과는 15회 중 14회 성공이다. 여기서 팔을 들어 올리는 순간 손목이 블록을 가렸다고 가정해 보자. 다시 잡으려고 손가락을 벌리면 잘 잡고 있던 블록을 떨어뜨릴 수 있다. 곧장 상자로 향했다가 빈손으로 도착할 수도 있다. 블록을 옮기는 과제는 실험에 등장하지만, 이렇게 시야가 가리는 장면은 판단 과정을 설명하기 위한 예시다. 논문에는 시도별 실행 기록이 없다. [Table V](https://arxiv.org/pdf/2612.49571v1#page=7) · [§III-A](https://arxiv.org/pdf/2612.49571v1#page=3)

Vision-language model(VLM)이 먼저 지시문과 보정된 여러 시점의 영상을 읽는다. 블록과 상자가 있는 곳에 각각 사각형을 표시하고 그 위치를 정규화한 영상 좌표로 출력한다. 인식 코드는 각 사각형 안에서 전경에 해당하는 깊이 측정값을 모은다. 카메라 내부 파라미터와 카메라가 놓인 위치 및 방향을 알면 픽셀과 깊이를 공통 3차원 좌표계의 점으로 바꿀 수 있다. 로봇은 이렇게 구한 위치를 기본 동작 함수에 넘겨 블록에 접근하고 gripper를 닫은 뒤 들어 올린다.

물체를 잡고 들어 올릴 때마다 파지 상태를 판정하는 verifier가 손가락 사이 간격을 읽는다. 손목과 외부 RGB-D 영상에서 전경이 얼마나 보이는지, 물체가 손끝의 이동을 따라오는지도 확인한다. 로봇은 자신의 베이스와 손끝의 위치 및 방향을 읽을 수 있다. 시뮬레이션에서도 물체 ID나 접촉 여부를 알려 주는 내부 변수는 받지 않는다. [식 1과 §III-A.2](https://arxiv.org/pdf/2612.49571v1#page=3)

| 판정 | 이어지는 동작 |
| --- | --- |
| HOLDING | 블록을 상자로 옮겨 놓는다. 과제 성공 여부는 episode가 끝난 뒤 따로 채점한다. |
| NOTHOLDING | 시도 횟수가 남아 있으면 바로 복구 절차에 들어간다. |
| UNKNOWN | 다른 각도에서 볼 가치와 그 비용을 따진다. 카메라를 움직이거나 그대로 진행하거나 다시 잡을 수 있다. |

한쪽 카메라로 손가락 너머가 보이지 않을 때 세 번째 판정의 의미가 드러난다. 가림을 통제한 별도 실험에서 이 규칙으로 과제를 끝낸 횟수는 18회 중 5회였다. 잡았는지 여부만 두 가지로 판정하면 18회 중 0회, 정해진 두 시점을 확인해도 18회 중 0회였다. 평소처럼 장면이 보일 때는 필요에 따라 시점을 바꾸는 방식과 두 시점을 고정한 방식이 모두 18회 중 3회 성공했다. 저자들은 경험적으로 정한 규칙이라고 설명하며, 어떤 비용과 임곗값으로 세 행동을 나눴는지는 수치로 제시하지 않는다. [§IV-E.2](https://arxiv.org/pdf/2612.49571v1#page=6) · [다음 쪽](https://arxiv.org/pdf/2612.49571v1#page=7)

### 손목 위치를 고쳐 볼 만한 조건은 어떻게 찾을까?

블록이 여전히 탁자에 있다고 하자. 손목 카메라로 다음 접근 위치의 중심을 다시 맞추는 짧은 Python 프로그램을 써 볼 수 있다. 저자들이 실제로 분석한 보정 동작 중 하나다. 이 동작에 어떤 우선순위를 줄지는 RoboCasa의 주방 과제 세 개에서 미리 정했다. 저자들은 VLM의 가중치를 고정한 채 개발 중 겪은 실패를 바탕으로 보정 프로그램 여덟 개를 생성했다. 물체 가장자리를 피해 위치를 옮기거나 손목을 돌리거나 다른 시점에서 물체를 다시 찾는 동작을 조합했다. [Fig. 1](https://arxiv.org/pdf/2612.49571v1#page=2) · [§III-C](https://arxiv.org/pdf/2612.49571v1#page=3)

파지에 실패한 34개 시점마다 시뮬레이터와 난수 생성기의 상태를 저장했다. 이 둘을 함께 복원한 뒤 같은 지점에서 원래 방식으로 재시도하는 경우 한 가지와 보정 프로그램 여덟 가지를 각각 실행한다. 한 지점에서 아홉 갈래로 나뉘므로 총 306번의 실행이다. 각 실행은 episode가 끝날 때까지 이어진다. 보정 동작으로 물체를 들어 올렸어도 상자에 넣기 전에 떨어뜨렸다면 0점을 받을 수 있다.

각 프로그램의 결과를 같은 출발점에서 원래 방식으로 다시 시도한 결과와 짝짓는다. 보정했을 때만 성공하면 **rescue**, 원래 방식으로 다시 시도했을 때만 성공하면 **harm**으로 센다. 양쪽 다 성공하거나 양쪽 다 실패하면 차이는 0이다. 이 경우도 나중에 평균을 낼 때 분모에 남겨 둔다. [식 3–4](https://arxiv.org/pdf/2612.49571v1#page=3) · [식 5–7](https://arxiv.org/pdf/2612.49571v1#page=4)

저자들은 각 프로그램이 실패를 성공으로 바꾼 지점들을 모아 그 동작을 쓸 수 있는 범위인 **scope**를 정한다. 화면에 보이는 물체의 3차원 점들에서 네 가지 값을 구한다. 각 값에 대해 rescue 사례의 최솟값에서 아래 표의 여유만큼 빼고 최댓값에 같은 양을 더해 처음 범위를 잡는다. [식 2와 §III-C.1](https://arxiv.org/pdf/2612.49571v1#page=3)

| 측정값 | 양 끝에 각각 더 두는 여유 |
| --- | ---: |
| 수평 방향에서 가장 넓은 폭 | 4.5 cm |
| 깊이의 10번째와 90번째 백분위수 사이에 보이는 수직 폭 | 4.5 cm |
| 수평면에서 본 가로세로 비율 | 0.50 |
| 로봇 베이스 좌표계에서 잰 전방 거리 | 16 cm |

네 값이 모두 범위에 들어와야 한다. 개발 때 기록한 세 조건도 맞춰 본다. 물체가 잘 보이는지, 일부만 보이는지, 가려졌는지 구분한다. 원래 위치에 남아 있는지, 손이 비었는지도 확인한다. 손가락을 닫을 때 옆으로 밀려난 블록은 크기가 같아도 위치 조건에서 걸러질 수 있다.

여유를 넓게 주면 보정 때문에 성공을 놓쳤던 지점까지 들어올 수 있다. 어느 한 축에서 그 지점이 모든 rescue 사례보다 바깥에 있다면, 그 축에서 가장 가까운 rescue와 해당 지점의 중간으로 경계를 옮긴다. 네 축 모두에서 rescue 범위 안에 섞인 harm은 이 방법으로 걸러지지 않는다. 그래서 저자들은 경계를 다듬은 뒤 안에 남은 모든 개발 지점을 대상으로 다시 점수를 계산한다. [§III-C와 식 7](https://arxiv.org/pdf/2612.49571v1#page=4)

프로그램을 채택하려면 적용 범위 안에 개발 지점이 두 개 이상, 그중 rescue도 두 건 이상 있어야 한다. Rescue 수에서 harm 수를 뺀 뒤 범위 안의 전체 지점 수로 나눈 값이 재시도 대비 순이득이다. 순이득이 0.15 이상이고 harm 비율이 0.10 이하여야 한다. 일곱 개 프로그램이 이 기준을 통과했다. 코드마다 적용 범위, 순이득, harm 비율, 평균 추가 시간을 함께 저장한다. 별도 loss를 학습하는 과정 없이 이 기록으로 순위를 정할 수 있다.

손목으로 중심을 다시 맞추는 동작은 적용 범위를 좁히자 대상이 14곳에서 10곳으로 줄고 추정 순이득은 0.21에서 0.40으로 올랐다. 완료 수 차이로 환산하면 처음 14곳에서는 약 3건, 남은 10곳에서는 4건을 더 끝낸 셈이다. 프로그램은 그대로였다. 네 곳을 제외하면서 점수에 들어가는 결과가 달라진 덕분에 여러 시점에서 물체를 다시 찾는 느린 동작보다 우선순위가 높아졌다. [§IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

### 빈손으로 돌아온 로봇이 고르는 다음 동작

다시 파란 블록 앞에서 로봇은 방금 측정한 값으로 보정 동작을 찾는다. 검색에는 ‘블록’이라는 단어나 과제 이름이 필요 없다. 조건에 맞고 아직 써 보지 않은 동작 중 순이득이 가장 큰 것을 고른다. 동점이면 harm 비율이 낮은 동작을, 그마저 같으면 시간이 덜 드는 동작을 고른다. 손목으로 중심을 맞추는 동작은 앞서 좁혀 둔 조건을 통과해야 이 경쟁에 들어간다. 후보가 없으면 원래 방식으로 다시 잡는다. [식 8과 §III-D](https://arxiv.org/pdf/2612.49571v1#page=4)

두 경로 모두 동작을 마치면 verifier가 다시 관측한다. 잡고 있다는 판정이 나오면 블록을 상자로 옮겨 놓는다. 다시 놓쳤다면 새로 측정한 상태에 맞춰 다음 시도를 정하며 한 단계에서 허용하는 시도는 최대 세 번이다. 이 사이에도 물체의 위치를 다시 찾으려고 VLM을 호출할 수 있다. 실행 중에 새 보정 코드를 작성해 달라는 요청은 하지 않는다. 실물에서 14회 성공했다는 집계만으로 손목 보정을 실제로 몇 번 썼는지는 알 수 없다.

## 검증 결과

### 15건을 더 끝낸 차이는 어디서 왔을까?

저자들은 Qwen3.8-27B로 만든 프로그램과 적용 범위를 그대로 두고, 추론 강도를 낮게 설정한 Qwen4-35B-A3B로 모델을 바꿨다. RoboCasa에서 위쪽으로 접근해 물체를 집어 옮길 수 있는 과제 7개를 골라 과제마다 같은 seed 20개를 짝지었다. Qwen4를 쓰는 방법끼리는 같은 seed에서 처음 물체 위치를 찾은 결과를 공유했다. 이후 호출은 각 실행에서 직접 수행했다. 시간과 토큰에는 최초 호출 비용도 포함된다. 여섯 복구 방식은 인식 과정과 기본 동작, 파지 판정을 공유한다. 논문에는 LIBERO-plus와 실물에 쓴 Panda가 명시돼 있고 RoboCasa의 로봇 팔 모델은 따로 적혀 있지 않다. [§IV-A](https://arxiv.org/pdf/2612.49571v1#page=4) · [Table I](https://arxiv.org/pdf/2612.49571v1#page=5)

| 주방 시뮬레이션 · 각 140회 | 성공률 | 평균 시간(초) | 평균 VLM 호출 수 | 평균 토큰 수 |
| --- | ---: | ---: | ---: | ---: |
| Fixed Retry | 29.3% | 143.9 | 1.39 | 1,394 |
| Task-Indexed | 30.7% | 146.6 | 1.38 | 1,402 |
| Single-Success | 31.4% | 162.6 | 1.58 | 1,600 |
| SR-Filtered | 37.9% | 238.1 | 2.25 | 2,395 |
| Online Repair | 35.7% | 270.7 | 2.94 | 3,346 |
| RecoverScope | 40.0% | 211.5 | 1.97 | 2,008 |

RecoverScope는 Fixed Retry가 놓친 19건을 끝냈고 Fixed Retry가 성공했던 4건을 놓쳤다. 차이는 140건 중 15건으로 10.7%p다. 저자들은 이 비교에서 짝지은 결과에 대한 McNemar 정확 검정의 p값을 0.0026으로 보고했다. 한 번 실행하는 데 걸린 시간은 Fixed Retry가 평균 67.6초 짧았다. 실패가 확인될 때마다 VLM에 보정을 요청하는 Online Repair와 비교하면 성공률 차이는 4.3%p로 작아지고 시간 차이의 방향이 바뀐다. RecoverScope가 한 번에 평균 59.2초와 1,338토큰을 절약했다. [§IV-B](https://arxiv.org/pdf/2612.49571v1#page=5)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

싱크대에서 조리대로 물체를 옮기는 한 과제에서만 순증가분 15건 중 7건이 나왔다. 20번 중 55%와 20%는 각각 11회와 4회 성공에 해당한다. 반대 방향으로 옮길 때는 4회 대 1회로 3건이 더 늘었다. 막대 높이로는 끝까지 완료한 횟수를 읽을 수 있다. 개별 실행 쌍에서 파지가 좋아진 덕분인지, 잡은 뒤 놓기가 쉬워졌는지, 도중에 다른 변화가 있었는지는 이 그림만으로 구분하기 어렵다. [Fig. 2](https://arxiv.org/pdf/2612.49571v1#page=5)

### 네 가지 측정값을 모두 똑같이 주면 어떤 선택 규칙이 유리할까?

SR-Filtered는 개발 중 성공률이 15%에 이르면 프로그램을 채택한다. 적용 범위는 두 가지 값으로 정하며 harm이 발생한 영역을 따로 걷어 내지 않는다. 이 조건을 RecoverScope와 비교하면 한꺼번에 여러 설계가 달라진다. 저자들은 별도 실험에서 네 방식 모두에 같은 후보 8개와 개발 지점 34개를 줬다. 네 가지 측정값과 각 축의 여유, 가림과 위치 등 이산 조건, 처음 물체 위치를 찾은 결과까지 맞췄다. 7개 과제에서 방식마다 Qwen3.8은 140회, Qwen4는 70회 실행했다. [Table IV와 §IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

| 4D 조건에서 쓴 규칙 | Qwen3.8 성공률 | 평균 호출 수 | Qwen4 성공률 | 평균 호출 수 |
| --- | ---: | ---: | ---: | ---: |
| A · 개발 성공률 | 35.0% | 2.30 | 37.1% | 2.09 |
| B · 짝지은 재시도 대비 순이득 | 30.0% | 2.32 | 34.3% | 2.17 |
| C · B에서 harm 영역 제거 | 29.3% | 2.14 | 30.0% | 1.99 |
| D · C에 비용을 고려한 순위 적용 | 31.4% | 2.13 | 28.6% | 1.97 |

네 가지 측정값을 모두 쓸 수 있으면 개발 성공률로 고른 단순한 규칙이 두 모델에서 가장 많은 과제를 끝냈다. B에 harm 영역을 걷어 내는 절차를 더했을 때 두 모델 모두 평균 호출 수가 0.18회 줄었다. 이때 성공률은 Qwen3.8에서 0.7%p, Qwen4에서 4.3%p 떨어졌다. 손목 보정 하나만 보면 개발 점수가 좋아져도 전체 시험 과제에서 완료 수는 줄어들 수 있다.

저장한 일곱 프로그램의 순이득은 모두 달랐다. 기본 설정에서는 순이득이 정확히 같은 후보끼리만 비용을 비교하므로 C와 D가 실제로 고르는 규칙은 같았다. 두 행의 점수 차이를 비용 고려의 효과로 해석하기 어렵다. 이를 확인하려고 저자들은 가장 큰 순이득과의 차이가 0.05 이내인 후보들끼리 harm 비율과 속도를 겨루도록 허용했다. [§IV-D–E](https://arxiv.org/pdf/2612.49571v1#page=6)

### 몇 번 실행해야 준비 시간을 회수할까?

Qwen3.8로 RoboCasa 과제 4개를 시험했다. 일반 조건 80회와 물체 위치가 3.5 cm 어긋난 조건 80회를 합쳤을 때 기본 규칙은 성공률 30.6%에 평균 92.3초가 걸렸다. 순이득 차이를 0.05까지 허용하면 30.0%에 83.5초였다. 개발 중 harm이 한 번도 없었던 프로그램만 쓰면 28.1%에 70.0초였다. 같은 비교에서 Online Repair는 29.4%에 140.8초였다. [Fig. 4a](https://arxiv.org/pdf/2612.49571v1#page=7)

{% assign time_cost = page.figures[2] %}
{% include paper-figure.html figure=time_cost lang="ko" %}

오른쪽 그림의 계산에는 다른 과제 구성을 쓴다. Table I에서 Qwen3.8은 위쪽을 가리는 수납장이나 납작한 날이 등장하는 과제 3개까지 합해 방법당 200회 실행했다. RecoverScope의 성공률은 26.5%, Online Repair는 25.0%였다. Online Repair에서 RecoverScope로 바꾸면 평균 시간은 128.8초에서 90.7초로, 토큰은 2,326개에서 1,158개로 각각 29.6%와 50.2% 줄었다. 둘 다 성공한 39쌍만 모아도 90.3초 대 74.2초였다. 시연으로 사전학습한 π0.5의 human300 checkpoint도 전체 10개 과제에서 성공률 26.5%를 기록했다. 이 중 9개 과제는 π0.5의 사전학습에 들어 있었다. [§IV-A–B](https://arxiv.org/pdf/2612.49571v1#page=4) · [Table I](https://arxiv.org/pdf/2612.49571v1#page=5)

개발 중 306개 경로를 시뮬레이션하는 데 2.61시간이 들었다. 이를 초로 바꾼 뒤 Qwen3.8에서 한 번에 아낀 38.1초, Qwen4에서 아낀 59.2초로 각각 나눠 보자. 저자들이 추산한 준비 시간 회수 시점은 Qwen3.8에서 약 247회, Qwen4에서 약 159회다. 각 모델에 해당하는 과제 구성과 평균 비용이 계속 유지된다는 가정이 들어 있다. [Fig. 4b](https://arxiv.org/pdf/2612.49571v1#page=7)

같은 10개 과제에서 seed를 1부터 10까지만 쓴 별도 비교도 있다. Qwen3.8에서 RecoverScope는 100회 중 30회 성공했고 평균 92.2초가 걸렸다. 과제 전용 동작을 주지 않은 HexaShell은 100회 중 14회 성공했고 평균 218.6초가 걸렸다. [HexaShell에서는 agent가 매 차례 피드백을 읽고 Python 코드를 고칠 수 있다](/paper/p/2610.23479/). 이 실험에서 평균 호출 수는 HexaShell이 20.78회, RecoverScope가 2.14회였다. 두 시스템은 복구 절차와 로봇을 다루는 인터페이스가 모두 다르다. [Table II](https://arxiv.org/pdf/2612.49571v1#page=5)

### 저장한 보정 동작을 한 번도 꺼내지 않은 경우

LIBERO-plus는 시뮬레이션의 Franka Panda 주변에서 탁자, 시점, 지시문, 주변 물체, 배치, 조명 등을 바꾼다. 저자들은 이 로봇을 위해 별도 개발 과제 3개로 library를 만들었다. 그래도 새로운 시야나 물체 배치에서 측정한 값이 개발 당시의 범위를 벗어나면 저장한 동작을 쓰지 않는다. 시험 과제 12개에 각각 seed 5개를 사용했을 때 Qwen4에서 파지 실패가 26번 확인됐다. 그중 저장한 동작을 실행한 경우는 한 번도 없었다. 원래 방식의 재시도는 가능했고 RecoverScope와 Fixed Retry의 성공률은 모두 33.3%였다. SR-Filtered는 저장한 동작을 14번 쓰고 21.7%, Online Repair는 24번 보정하고 16.7%를 기록했다. Qwen3.8에서는 RecoverScope가 저장한 동작을 8번 썼고 성공률은 38.3%로 Fixed Retry의 40.0%보다 낮았다. [§IV-C](https://arxiv.org/pdf/2612.49571v1#page=5) · [Table III와 Fig. 3](https://arxiv.org/pdf/2612.49571v1#page=6)

실물 Franka Panda에서는 외부 카메라와 손목 RGB-D 카메라를 보정했다. 실물 시연이나 추가 학습은 없었다. 앞서 본 파란 블록 넣기 14회 성공에 더해, 물체가 섞여 있는 곳에서 목표물을 집는 과제와 블록 쌓기에서 각각 15회 중 13회 성공했다. 전체 성공률은 45회 중 40회로 88.9%다. Table V에는 같은 실물 조건에서 Fixed Retry로 실행한 결과와 과제별 복구 횟수가 빠져 있다. [§IV-F와 Table V](https://arxiv.org/pdf/2612.49571v1#page=7)

## 추가 분석

필자라면 파지 제어기에 보정 동작을 저장할 때 같은 상태에서 원래 방식으로 다시 잡은 결과도 함께 남기겠다. 이 기록이 있어야 실패하던 과제를 살린 횟수와 재시도로 충분했을 기회를 놓친 횟수를 따로 셀 수 있다.

**한계(필자의 판단).** 적용 범위를 정하고 그 안에서 기대할 순이득을 계산하는 데 같은 개발 지점 34개를 썼으므로, 경계를 좁힌 뒤 높아진 손목 보정의 점수가 새 실패 장면에서도 유지되는지 확인할 필요가 있다. [§III-C](https://arxiv.org/pdf/2612.49571v1#page=3) · [§IV-D](https://arxiv.org/pdf/2612.49571v1#page=6)

**확인 제안.** 시뮬레이션에서 처음 손목 보정 범위에 속하는 새 실패를 모아 보정과 단순 재시도를 짝지어 실행한 뒤, 경계를 좁히면서 남긴 구간과 제외한 구간별로 rescue 수, harm 수, 소요 시간을 비교하자.

### 관련 논문

- [Instant-RUA가 첫 시도 전에 이전 프로그램의 파지 지점과 놓을 지점을 따로 보정하는 방법](/paper/p/2612.46283/)
- [REGAIN이 개입으로 되살린 실패와 놓친 성공을 함께 세는 방법](/paper/p/2612.43849/)
- [Diagnosis-Guided Adaptive Recovery가 경로가 막혔을 때 국소 보정에 재계획까지 더한 이유](/paper/p/2611.04226/)
