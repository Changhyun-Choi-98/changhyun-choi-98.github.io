---
layout: paper-brief
nav_exclude: true
section: paper
title: "AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning"
description: "AuroRUA revisits the turn that caused a simulated robot to fail. Adding guidance during replay raised LIBERO-PRO success from 78.3% to 80.9%."
paper_id: arxiv:2612.31345
permalink: /paper/p/2612.31345/
comment_id: paper-2612.31345
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Rui Li", "Zexin He", "Chengkai Jin", "Zhi Hou", "Xingang Pan"]
affiliations: ["S-Lab, Nanyang Technological University", "ACE Robotics"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.31345v1
aliases: ["AuroRUA", "ReF²T", "Reflective Fine-Tuning"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.31345v1
  - label: Project
    url: https://auro-rua.github.io/
summary: "When AuroRUA revisited a failed robot action in simulation, a hint about what went wrong helped it find better examples to learn from. With those hints removed before fine-tuning, LIBERO-PRO success reached 80.9% versus 78.3% for unguided retries."
summary_ko: "AuroRUA는 시뮬레이션에서 로봇이 실수한 순간으로 돌아가 조언을 받아 다시 시도하고, 성공한 기록에서 조언을 빼고 학습한다. LIBERO-PRO success rate는 조언 없이 재시도한 조건의 78.3%에서 80.9%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, system.rua, agent.tool-use, agent.failure-recovery, agent.replanning, goal.success-improvement, goal.generalization, goal.inference-acceleration, repro.hyperparameters]
featured_tags: [system.rua, agent.failure-recovery, trainstage.post-training, bench.libero-pro, transfer.sim-to-real]
conditions:
  - label: "GPT-6.1-Sol demonstrations with random tool dropout and Qwen3.8-27B supervision on 610 tasks"
    source: "Fig. 1a, §§III.A–B and IV.A, pp. 1, 3–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-task-training, bench.libero, sim.mujoco, armmodel.franka-panda, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, collectionmethod.policy-rollouts, collectionmethod.synthetic-generation, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, dataquality.diversity, annotation.language-instruction, metric.sample-count]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.data-collection]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.data-collection]
  - label: "LIBERO execution tools · scripted motion and optional π0.5 for grasping, placement or a whole task"
    source: "Fig. 1a, §III.B, Fig. 2 and §IV.D"
    tags: [methodrole.proposed-method, bench.libero, evalenv.simulation, modelname.pi0-5, family.vla, role.executor, task.grasping, task.pick-and-place, action.cartesian-pose, action.gripper-command, execution.closed-loop]
  - label: "GPT-6.2-Astra failure audit during training · action history, video and simulator predicates"
    source: "Fig. 2, §III.C, pp. 4–5"
    tags: [methodrole.proposed-method, role.critic, bench.libero, sim.mujoco, dataunit.episode, annotation.object-pose, annotation.success-label, probe.error-analysis]
    sensors:
      - [origin.privileged, use.critic-input, stage.training-only]
      - [modality.rgb, origin.simulated, use.critic-input, stage.training-only]
  - label: "ReF²T · Qwen3.8-27B trained on demonstrations and successful LIBERO replays without the hint"
    source: "Fig. 2, Eqs. 2 and 4, §§III.C and IV.A, pp. 3–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, learning.supervised-learning, trainstage.post-training, trainstage.fine-tuning, bench.libero, sim.mujoco, armcount.single-arm, armmodel.franka-panda, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, metric.sample-count]
  - label: "AuroRUA · LIBERO-PRO on Task and Position across four suites without evaluation experience"
    source: "§§IV.A–B, Tables I and III"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, exposure.held-out, unseen.unseen-layout, unseen.unseen-task, evalcoverage.multi-task-evaluation, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "PEAR and SenseNova-RoboRSI · no evaluation experience on LIBERO-PRO"
    source: "§IV.B and Table I, Exp. ×"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Harness VLA and SenseNova-RoboRSI with evaluation experience on LIBERO-PRO"
    source: "§IV.B and Table I, Exp. ✓"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Direct queries, complementary tools and replay without reflection"
    source: "Table III, rows 1–3 and §IV.D"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "GRPO from the same SFT model with rollouts from the initial state"
    source: "Table IV, Fig. 3 and §IV.D"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, bench.libero-pro, probe.matched-baseline, metric.success-rate]
  - label: "Rejection sampling fine-tuning with the same number of self-generated rollouts as ReF²T"
    source: "Table IV and §IV.D"
    tags: [methodrole.baseline, learning.supervised-learning, evalenv.simulation, bench.libero-pro, probe.matched-baseline, metric.success-rate]
  - label: "Standalone Qwen3.8-27B auditor trained on about 2,200 audits of failed teacher runs"
    source: "Table V and §IV.D"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, methodrole.ablation, family.vlm, lineage.vlm, role.critic, trainstage.fine-tuning, learning.supervised-learning, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: "AuroRUA on 39 ManiSkill3 variants with the same Panda and no VLA"
    source: "Table II and §§IV.A and IV.C"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.sapien, bench.maniskill3, armmodel.franka-panda, armcount.single-arm, exposure.zero-shot, unseen.unseen-task, unseen.unseen-scene, transfer.cross-task-transfer, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
  - label: "AgenticRoboRL, PEAR and SenseNova-RoboRSI on ManiSkill3 with their own harnesses"
    source: "Table II and §IV.C"
    tags: [methodrole.baseline, evalenv.simulation, sim.sapien, bench.maniskill3, armmodel.franka-panda, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "AuroRUA · observation to complete tool call on one A800"
    source: "Table VI and §IV.D, Inference efficiency"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, metric.latency, metric.success-rate]
  - label: "PEAR and SenseNova-RoboRSI · one request at a time on one A800"
    source: "Table VI and §IV.D, Inference efficiency"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, metric.latency, metric.success-rate]
  - label: "AuroRUA · single AgileX Piper, five timed tasks, front D455 and wrist D435i, scripted motion"
    source: "§IV.E, Table VII, Figs. 4a–b and 5"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, transfer.cross-embodiment-transfer, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, task.grasping, task.pick-and-place, task.insertion, task.regrasping, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, object.rigid-object, exposure.zero-shot, unseen.unseen-object, unseen.unseen-robot, unseen.unseen-task, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Base Qwen3.8-27B on one Piper with the AuroRUA harness"
    source: "§IV.E and Table VII"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.real-robot, armcount.single-arm, probe.matched-baseline, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "PEAR on one Piper with its own prompts, loop and adapted action interface"
    source: "§IV.E and Table VII"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.single-arm, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "One AuroRUA model driving two AgileX Piper arms for yogurt handover and joint basket lifting"
    source: "§IV.E, Table VIII, Figs. 4c and 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, transfer.cross-embodiment-transfer, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, task.grasping, task.handover, task.pick-and-place, scenario.tabletop, scenario.multi-stage, exposure.zero-shot, unseen.unseen-robot, unseen.unseen-task, evalcoverage.multi-task-evaluation, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
figures:
  - image: /paper/p/2612.31345/images/figure-2.webp
    alt:
      en: "A timeline of a dropped juice carton, the audit at turn 8 and three simulated retries."
      ko: "주스 팩이 떨어진 기록과 8번째 턴의 audit, 같은 지점부터 시작한 세 번의 replay."
    caption:
      en: "Compare the tray predicate with the jaw opening in the blue box. Follow the guidance arrow into simulation and the two successful paths into fine-tuning. The hint stops at the simulator."
      ko: "파란 상자에서 팩이 쟁반 안에 있는지와 gripper가 벌어진 폭을 함께 보자. 조언은 simulation에만 들어가고, 성공한 두 경로가 fine-tuning으로 이어진다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.31345v1#page=4
  - image: /paper/p/2612.31345/images/figure-4.webp
    alt:
      en: "An unreachable carry, a missing wrist depth measurement and a path obstructed by the other Piper arm."
      ko: "Piper 팔이 닿지 않는 위치, 손목 카메라의 depth 누락, 반대쪽 팔이 막은 경로의 세 사례."
    caption:
      en: "Each red cross marks a rejected request. Across the three rows the agent changes the wrist orientation, the pixel to sample or the position of the other arm."
      ko: "빨간 가위표는 거절된 요청이다. 위에서부터 손목 방향, depth를 조회할 픽셀, 다른 팔의 위치가 어떻게 바뀌었는지 읽을 수 있다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.31345v1#page=6
  - image: /paper/p/2612.31345/images/figure-5de.webp
    alt:
      en: "Piper reverses a two-cube stack and collects four objects in a white basket in two individual trials."
      ko: "Piper 한 팔이 두 블록의 순서를 뒤집은 시행과 물건 네 개를 흰 바구니에 모은 시행."
    caption:
      en: "Watch which cube moves first in the upper row. The lower row reaches turn 90 after 13 minutes and 8 seconds, within the longer allowance for Basket. Both rows show selected successful trials."
      ko: "위쪽에서는 어느 블록을 먼저 옮기는지 보자. 아래쪽은 13분 8초에 90번째 턴까지 진행해 Basket에 허용된 긴 제한 시간 안에 들어왔다. 두 행 모두 성공 사례를 골라 실었다."
    locator: "Fig. 5d–e · PDF p. 8"
    source: https://arxiv.org/pdf/2612.31345v1#page=8
  - image: /paper/p/2612.31345/images/figure-6.webp
    alt:
      en: "Two Piper arms transfer a yogurt bottle via the tabletop and recover their grip on a basket."
      ko: "Piper 양팔이 테이블을 거쳐 요구르트 병을 넘기고 기울어진 바구니를 다시 잡는다."
    caption:
      en: "At turn 25 in the upper row, the bottle stands free between the grippers. In the lower row, compare the empty left gripper at turn 31 with the deeper grasp sought at turn 64."
      ko: "위쪽 25번째 턴에는 두 gripper 사이에 병이 홀로 서 있다. 아래쪽 31번째 턴에서 빈 왼쪽 gripper가 64번째 턴에 어디를 더 깊게 잡으려 하는지 비교해 보자."
    locator: "Fig. 6 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.31345v1#page=9
---

## At a Glance

- **Problem.** A robot can spend dozens of turns dealing with the consequences of one premature release. Starting again may never bring it back to the same decision.
- **Contribution.** AuroRUA teaches a vision-language model to choose among several ways of seeing and moving, then trains it on successful repairs of its own mistakes.
- **Novelty.** Reflective fine-tuning (ReF²T) uses an auditor to choose a simulator snapshot and suggest a correction. The hint guides exploration and disappears from the training input.
- **Evidence.** Adding the hint to failure replay raised LIBERO-PRO success from 78.3% to 80.9%. On a real AgileX Piper, AuroRUA completed 17 of 25 single-arm trials and PEAR completed six.
- **Limitation.** The auditor can inspect hidden simulator state and restore an earlier scene. The hardware trials test the resulting policy with perception and motion tools.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which turn put the carton in the drawer?

A robot has to place a carton of orange juice in a wooden tray and close the bottom drawer of a white cabinet. At turn 6 it holds the carton above the open drawer. The gap between the fingers is 54 mm. A Boolean check for the carton being in the tray reads false. That is exactly what one would expect halfway through a successful transfer. The same check will still read false after the mistake. How can a learner tell which turn to revisit? [Fig. 2](https://arxiv.org/pdf/2612.31345v1#page=4)

At turn 7 the agent requests an image and sees the carton suspended above the drawer. At turn 8 it delegates placement to a vision-language-action model (VLA) through `vla01_run`. The gripper opens to 75 mm after a net sideways shift of just 2.2 mm. The carton drops into the drawer. Comparing the tool request, the video and the recorded poses lets the auditor trace the error to the placement call at turn 8. The initial grasp had worked.

This distinction matters for collecting a correction. Restoring the scene after the drop would give the robot a new problem, fishing the carton out of the drawer. The authors restore the state at the start of turn 8. The robot still holds the carton, so the new decision can prevent the drop.

### What a single decision can do

The authors call the set of tools available to the agent its **harness**. At each turn the model reads the instruction, tool descriptions, observations so far and previous replies. It writes a short reason for its next decision and one tool call. A turn can return a single measurement or run a complete pick and place. The next decision uses the result and any new observations the agent requests. The paper specifies this variable sequence of calls without fixing a motor command frequency or an image tensor size. [Eqs. 1–2 and §III.B](https://arxiv.org/pdf/2612.31345v1#page=3)

| Decision | What the agent can ask for |
| --- | --- |
| Locate a target | Select a pixel in a front or wrist view to get a 3D point or grasp position. A grid or fitted plane helps locate a surface large enough to receive the object. |
| Find a grasp | A vision pipeline can use SAM 3 for an object mask and Contact-GraspNet for candidate grasp poses. |
| Move the robot | Scripts change position, orientation or both together. In LIBERO the agent can also call π0.5 to grasp, place or carry out a whole task. |
| Check an assumption | Zoom in, query camera parameters or read the end-effector pose before committing to the next motion. |

A fixed menu of whole tasks would make an unusual correction hard to express. Free-form programs give a student many different versions of essentially the same behavior to imitate. Here the teacher can change the route to a goal while keeping each reply short. During some demonstrations the authors hide a random subset of tools. They extend this procedure from perception to execution and auxiliary tools, giving the student examples beyond the teacher’s favorite choices. [Fig. 1a](https://arxiv.org/pdf/2612.31345v1#page=1) · [Tool dropout](https://arxiv.org/pdf/2612.31345v1#page=4)

### Where the hint enters and where it leaves

The training environment uses a single simulated Franka Panda. The original 130 LIBERO tasks plus new combinations of LIBERO assets proposed by a language model make 610 tasks. GPT-6.1-Sol generates about 2,800 demonstration trajectories across seeds. Supervised fine-tuning (SFT) teaches Qwen3.8-27B to produce the reason and call appropriate to each history. The student then makes one attempt per training task and seed. Each failure becomes a candidate for the following procedure. [§IV.A](https://arxiv.org/pdf/2612.31345v1#page=5)

1. **Find the decision.** GPT-6.2-Astra inspects object poses and task predicates after physical actions, sampled video frames labeled by turn and a compressed record of the agent’s decisions. An earlier misunderstanding can leave the world unchanged. The text can reveal what the agent thought it saw, and the extra frames can show a detail it never queried.
2. **Write a hint.** For the carton, the advice is to lift clear of the drawer, keep holding until centered over the tray, lower past its rim and check the result after release. The auditor should leave coordinate selection and tool choice to the student. The authors reject samples whose hints contain numbers or keywords suggesting future events or privileged information.
3. **Try three continuations.** Keep the history before the chosen turn k. Restore the LIBERO snapshot at k and add the hint R to the context for generating new decisions. In the illustration, two branches finish successfully at turns 15 and 30. The failed branch reaches turn 100 and is discarded. These are the outcomes drawn for this example. [Fig. 2 and Eq. 4](https://arxiv.org/pdf/2612.31345v1#page=4)
4. **Train without R.** About 2,300 successful rollouts survive this process. The authors combine them with the previous training data and train again from the base model. The supervised objective increases the likelihood of the recorded reasons and calls given the ordinary history in Eq. 2. At inference the student has to infer the next call from that history alone. [ReF²T details](https://arxiv.org/pdf/2612.31345v1#page=5)

The reported schedule is three epochs for SFT and two for ReF²T on A800 GPUs, with batches of 16 and a cosine learning rate decay from 0.00001 to 30% of that value. The paper leaves per-token masks and layer freezing unspecified. In particular, omitting R from the model input prevents the student from reading it even as context during the update. [Implementation details](https://arxiv.org/pdf/2612.31345v1#page=6)

This use of simulator state differs from [CaPtain’s credit for individual Python requests](/paper/p/2610.40799/). CaPtain estimates how each request changes the chance of success and passes credit back to earlier observations. Here the audit selects where the student should act again. [Code as DAgger’s recovery programs](/paper/p/2612.10332/) offer a third approach. A coding agent validates a program that can repeatedly generate and correct disturbances. AuroRUA takes its starting states from the student’s actual failures.

## Evidence

### How much does the hint add?

The simulated LIBERO-PRO evaluation uses familiar assets across Spatial, Object, Goal and Long. The Task setting changes what the robot has to do. Position swaps object locations. Each evaluation task runs with ten seeds. The overall score averages the two setting means. This makes the separate columns useful when a change helps one kind of generalization and hurts the other. [Table III](https://arxiv.org/pdf/2612.31345v1#page=5) · [§§IV.B and IV.D](https://arxiv.org/pdf/2612.31345v1#page=6)

| Training condition | Task | Position | Overall success |
| --- | --- | --- | --- |
| SFT with direct perception queries | 71.2% | 76.7% | 74.0% |
| SFT with complementary tools | 74.3% | 80.0% | 77.1% |
| Replay from the failure turn | 77.0% | 79.5% | 78.3% |
| Replay from the failure turn with guidance | 78.8% | 83.0% | 80.9% |

The first row already offers both scripts and a VLA for execution. Broader tool access in the second row adds 3.1 percentage points. Replay alone then adds 2.7 points on Task while Position slips by 0.5. The last two rows keep the complementary tools and the restart at the failure turn. Adding guidance raises Task by 1.8 points and Position by 3.5 points, for a gain of 2.6 percentage points overall. This measures how the policy trained on guided recoveries performs on a fresh evaluation. The fraction of failed training episodes rescued by a hint is a separate quantity.

[Table IV](https://arxiv.org/pdf/2612.31345v1#page=5) starts from the same SFT model with complementary tools. Group relative policy optimization (GRPO) reaches 78.1% and rejection sampling fine-tuning (RFT) reaches 77.6%. Both explore from the initial state without hints. RFT matches the number of self-generated rollouts. The gap of 3.3 percentage points to RFT therefore combines the restart decision and the hint. For comparison, [Fast-RUA’s groups of eight attempts](/paper/p/2612.06021/) share a starting state and use the relative final outcome to update the model. A group in which every attempt fails provides no relative advantage.

A second round of ReF²T brings the score to 81.8%, a further 0.9 points. Other experiments use the first round. Replacing the auditor with a Qwen3.8-27B model trained on about 2,200 GPT-6.2-Astra audits of failed teacher runs gives 80.8%. This tests a substitute auditor while retaining the original model’s supervision in its training data. [Table V and Fig. 3](https://arxiv.org/pdf/2612.31345v1#page=6)

### What changes with the simulator and the robot?

| Environment and protocol | Success and comparison | Source |
| --- | --- | --- |
| LIBERO-PRO simulation, four suites, ten seeds per task, no experience from evaluation tasks | AuroRUA 80.9%, SenseNova-RoboRSI 61.5%, PEAR 57.5% | [Table I](https://arxiv.org/pdf/2612.31345v1#page=5) |
| ManiSkill3 simulation on SAPIEN, same Panda, 13 tasks × 3 variants × 10 seeds | AuroRUA 53.8%, SenseNova-RoboRSI 47.7%, PEAR 38.7%, AgenticRoboRL 16.9% | [Table II](https://arxiv.org/pdf/2612.31345v1#page=5) |
| Real single Piper, front D455 and wrist D435i RGB-D, five tasks × five trials | AuroRUA 17/25, PEAR 6/25, base Qwen3.8-27B 0/25 | [Table VII](https://arxiv.org/pdf/2612.31345v1#page=7) |
| Real dual Piper, same camera types, ten trials per task | AuroRUA 7/10 on yogurt handover and 7/10 on basket lifting. No baseline reported. | [Table VIII](https://arxiv.org/pdf/2612.31345v1#page=7) |

The experience flag in Table I matters. With access to information accumulated on evaluation tasks, SenseNova-RoboRSI scores 76.8% and Harness VLA reaches 82.4%. On ManiSkill3 each method keeps its own harness and gets adapted low-level control. No method receives target fine-tuning or experience. AuroRUA leads SenseNova-RoboRSI by 6.1 percentage points even though the VLA is unavailable. This comparison changes the simulator, tasks and available tools together. [§IV.C](https://arxiv.org/pdf/2612.31345v1#page=6)

On the physical Piper the policy also works without a VLA. When inverse kinematics rejects a carry at 18 cm with a level wrist, the agent changes from `move_to` to `move_pose` and reaches the basket at 12 cm with 29° of tilt. A missing depth sample on a bottle cap calls for a different fix. The agent selects a pixel on the visible bottle body. In both cases it acts on the current scene, with no simulator rewind. [§IV.E](https://arxiv.org/pdf/2612.31345v1#page=7)

{% assign error_figure = page.figures[1] %}
{% include paper-figure.html figure=error_figure lang="en" %}

The single-arm base model shares AuroRUA’s tools. PEAR keeps its own prompts and control loop with an interface adapted to Piper. A human counts completion within ten minutes including reasoning and motion, extended to 30 minutes for collecting four objects. AuroRUA scores 5/5 stacking a jar, 4/5 selecting the potato, 3/5 inserting a marker, 2/5 reversing a cube stack and 3/5 collecting the objects. PEAR matches the potato score and completes two collections. The remaining three tasks account for ten of the eleven extra successes. [Table VII and task definitions](https://arxiv.org/pdf/2612.31345v1#page=7)

The cube instruction asks for green on yellow. At turn 3 the agent sees yellow already sitting on green. Moving the named target first would disturb its intended support. It clears the yellow cube, carries green above the new location, lowers it and withdraws the fingers to avoid disturbing the stack. The selected success reaches turn 42 in 5 minutes 19 seconds. Three of the five trials still fail. [Fig. 5d](https://arxiv.org/pdf/2612.31345v1#page=8)

{% assign cube_figure = page.figures[2] %}
{% include paper-figure.html figure=cube_figure lang="en" %}

For the yogurt task neither arm can reach both endpoints. In the illustrated success the left gripper releases the bottle near the table center. The model measures its position again at turn 25, closes the right gripper at turn 29 and releases the bottle inside the box at turn 37. The table supports the bottle between grasps. In the lifting example the right gripper keeps hold while the left seeks a deeper purchase on the rim. One model chooses calls for both arms. [Fig. 6](https://arxiv.org/pdf/2612.31345v1#page=9)

{% assign arms_figure = page.figures[3] %}
{% include paper-figure.html figure=arms_figure lang="en" %}

Finally, [Table VI](https://arxiv.org/pdf/2612.31345v1#page=7) times one request at a time on a single A800 during LIBERO-PRO. From observation submission to receipt of a complete tool call, mean latency is 3.1 seconds for AuroRUA, 18.1 for SenseNova-RoboRSI and 163.5 for PEAR. Median outputs contain 65, 372 and 644 tokens respectively. Each model uses its own inference engine and reasoning budget. The clock stops before execution of that call. The successful real collection shown in Fig. 5e reaches turn 90 at 13 minutes 8 seconds.

## Further Analysis

For a robot that rarely revisits a difficult grasp, the useful design choice is to save the scene immediately before the decision that lost it. The hint can then help collect successful alternatives while leaving the deployed policy responsible for interpreting new observations.

**Limitation (authors).** Exact scene restoration and privileged state make this training procedure hard to repeat directly on hardware. [§V](https://arxiv.org/pdf/2612.31345v1#page=9)

**Proposed check.** To measure the value of finding the cause, compare three retries from the audited turn with three from the last available turn on the same failures, withholding hints in both groups and scoring the retrained policies on new layouts.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 물체를 한 번 일찍 놓치면 뒤의 수십 턴이 그 여파를 수습하는 데 쓰일 수 있다. 처음부터 다시 시도해도 정작 같은 선택의 순간까지 도달하기 어렵다.
- **기여.** AuroRUA는 장면을 파악하고 로봇을 움직이는 여러 방법을 VLM에 가르친 뒤, 모델이 자신의 실수를 고쳐 성공한 기록으로 다시 학습한다.
- **Novelty.** Reflective fine-tuning(ReF²T)에서는 별도의 audit agent가 돌아갈 시점과 수정 방향을 정한다. 이 조언은 탐색할 때만 주고 학습 입력에서 뺀다.
- **검증.** 실패 시점부터 재시도할 때 조언을 추가하자 LIBERO-PRO success rate가 78.3%에서 80.9%로 올랐다. 실물 AgileX Piper 한 팔의 25회 평가에서 AuroRUA는 17회, PEAR는 6회 성공했다.
- **한계.** 원인을 분석하고 장면을 복원할 때 simulator 내부 상태를 쓴다. 실물에서 검증한 대상은 이렇게 학습한 policy가 관측 도구와 동작 도구로 수행한 작업이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 주스 팩이 서랍 안에 떨어진 원인은 어느 턴에 있었을까?

오렌지 주스 팩을 나무 쟁반에 놓고 흰 수납장의 맨 아래 서랍을 닫아야 한다. 6번째 턴에 로봇은 열린 서랍 위에서 팩을 들고 있다. 두 손가락 간격은 54 mm다. 팩이 쟁반 안에 있는지를 나타내는 참·거짓 값인 predicate는 이때 거짓이다. 성공할 경로에서도 운반하는 도중이라면 당연한 값이다. 그런데 실수가 벌어진 뒤에도 이 값은 계속 거짓이다. 어떤 기록을 함께 봐야 다시 시도할 시점을 찾을 수 있을까? [Fig. 2](https://arxiv.org/pdf/2612.31345v1#page=4)

7번째 턴에 agent가 이미지를 요청하자 열린 서랍 위에 팩이 들려 있다. 8번째 턴에는 `vla01_run`을 호출해 쟁반에 놓는 동작을 vision-language-action model(VLA)에 맡긴다. 이때 옆 방향의 순이동 거리는 2.2 mm에 그쳤는데 gripper는 75 mm까지 벌어졌다. 팩은 그대로 서랍 안으로 떨어졌다. 도구 호출 기록과 영상, 물체의 pose를 맞춰 본 audit agent는 8번째 턴의 배치 요청을 원인으로 지목한다. 그 전에 팩을 잡는 데는 성공했다.

이 차이가 복구 데이터를 모으는 방식을 결정한다. 떨어뜨린 직후로 장면을 복원하면 서랍 속에서 팩을 다시 꺼내야 한다. 저자들은 8번째 턴의 동작을 선택하기 직전으로 돌아간다. 로봇이 여전히 팩을 쥐고 있으므로 이번에는 떨어뜨리는 일 자체를 막는 선택을 해볼 수 있다.

### 한 번의 선택으로 어디까지 움직이나

저자들은 agent가 쓸 수 있는 도구 모음을 **harness**라고 부른다. 매 턴 모델은 작업 지시와 도구 설명, 지금까지 받은 관측과 이전 응답을 읽는다. 이어서 다음 선택의 이유를 두세 문장으로 쓰고 도구 하나를 호출한다. 한 턴이 픽셀 하나의 위치를 확인하는 것으로 끝나기도 하고 물체를 집어 옮겨 놓는 작업 전체를 맡기도 한다. 다음 턴에는 도구가 돌려준 결과와 agent가 새로 요청한 관측을 읽고 다시 선택한다. 논문은 이처럼 길이가 달라지는 호출 순서를 정의한다. 고정된 모터 제어 주기나 이미지 tensor 크기는 제시하지 않는다. [Eqs. 1–2와 §III.B](https://arxiv.org/pdf/2612.31345v1#page=3)

| 판단할 내용 | agent가 선택할 수 있는 도구 |
| --- | --- |
| 목표 지점은 어디인가 | 정면 또는 손목 영상에서 픽셀을 지정해 3D 위치나 grasp 위치를 얻는다. 격자나 plane fitting을 쓰면 물건을 놓을 면을 넓게 살펴볼 수 있다. |
| 어디를 어떻게 잡을까 | 별도의 vision 도구를 쓰면 SAM 3가 물체의 mask를 구하고 Contact-GraspNet이 grasp pose 후보를 만든다. |
| 어떻게 옮길까 | 미리 작성한 script로 위치와 방향을 따로 또는 함께 바꿀 수 있다. LIBERO에서는 π0.5에 잡기, 놓기 또는 작업 전체를 맡길 수도 있다. |
| 처음 판단이 맞았을까 | 이미지를 확대하거나 카메라 파라미터와 end-effector pose를 조회해 다음 동작을 정할 수 있다. |

작업 하나를 통째로 수행하는 도구만 두면 예상 밖의 실수를 바로잡을 동작을 표현하기 어렵다. 반대로 매번 자유롭게 프로그램을 쓰게 하면 같은 동작을 구현한 코드가 제각각이라 한정된 예시로 모방하기가 어려워진다. 여기서는 응답 한 번을 짧게 유지하면서도 목표에 도달하는 경로를 바꿀 수 있다. 교사가 일부 도구만 즐겨 쓰는 현상을 줄이기 위해 저자들은 시범을 모으는 일부 episode에서 무작위로 도구를 가린다. 관측 도구에서 시작해 동작 도구와 보조 도구까지 가리는 범위를 넓히면 남은 도구로 문제를 푸는 시범을 얻을 수 있다. [Fig. 1a](https://arxiv.org/pdf/2612.31345v1#page=1) · [Random tool dropout](https://arxiv.org/pdf/2612.31345v1#page=4)

### 조언을 언제 넣고 언제 뺄까?

학습 환경은 Franka Panda 한 팔을 쓰는 시뮬레이션이다. 기존 LIBERO 130개 과제에 언어 모델이 LIBERO의 물체와 장면 요소를 새로 조합한 과제를 더해 총 610개를 구성했다. GPT-6.1-Sol이 seed를 바꿔 가며 약 2,800개의 시범 trajectory를 만든다. 먼저 supervised fine-tuning(SFT)으로 Qwen3.8-27B가 각 시점의 기록을 읽고 그에 맞는 판단 근거와 도구 호출을 출력하도록 학습한다. 이어서 학생 모델이 학습 과제와 seed의 조합마다 한 번씩 직접 시도한다. 이 중 실패한 episode마다 다음 절차를 수행한다. [§IV.A](https://arxiv.org/pdf/2612.31345v1#page=5)

1. **원인이 된 턴을 찾는다.** GPT-6.2-Astra가 실제 동작 직후마다 저장한 물체의 pose와 과제 predicate, 턴 번호를 붙여 시간순으로 뽑은 영상 프레임, agent의 판단 기록을 압축한 텍스트를 함께 읽는다. 앞선 턴에 물체를 잘못 알아봐도 물리 상태는 그대로일 수 있다. 텍스트에는 agent가 무엇을 봤다고 생각했는지 남아 있고, 영상에는 실행 중 직접 조회하지 않았던 단서가 잡힐 수 있다.
2. **수정 방향을 적는다.** 주스 팩이라면 먼저 서랍에 걸리지 않게 들어 올리고, 쟁반 중앙에 도달할 때까지 잡고 있다가 테두리 안으로 내려놓은 뒤 팩이 제자리에 남는지 확인하라는 조언이다. 어떤 좌표를 골라 무슨 도구를 호출할지는 학생이 정한다. 저자들은 조언에 숫자나 이후 사건, simulator의 특권 정보를 가리키는 키워드가 들어가면 그 표본을 제외한다.
3. **같은 시점에서 세 번 이어 간다.** 원인으로 지목한 턴 k 직전까지의 기록을 유지한다. k의 LIBERO snapshot을 복원하고 모델이 다음 행동을 생성할 때 입력에 조언 R을 더한다. 그림에서는 15번째와 30번째 턴에 성공한 두 경로가 학습에 들어간다. 100번째 턴까지 이어진 실패 경로는 버린다. 이 횟수는 그림에 나온 사례의 결과다. [Fig. 2와 Eq. 4](https://arxiv.org/pdf/2612.31345v1#page=4)
4. **R을 빼고 다시 학습한다.** 이 과정을 거쳐 성공한 rollout 약 2,300개를 얻었다. 저자들은 이를 기존 학습 자료에 더한 뒤 base model부터 다시 학습했다. Eq. 2처럼 평소에 얻을 수 있는 관측과 앞선 기록을 조건으로, 성공 경로에 기록된 판단 근거와 호출을 생성할 확률이 커지도록 supervised objective를 적용한다. 실제 inference 때도 학생은 그 기록만 읽고 다음 도구를 스스로 골라야 한다. [ReF²T 세부 절차](https://arxiv.org/pdf/2612.31345v1#page=5)

A800 GPU에서 SFT는 3 epoch, ReF²T는 2 epoch로 학습했다. Batch size는 16이다. Learning rate는 0.00001에서 시작해 cosine decay로 초기값의 30%까지 낮춘다. 토큰별 loss mask나 어느 layer를 고정했는지는 명시하지 않았다. 조언 R은 학습 시 모델에 넣는 입력에서부터 빠지므로 학생이 문맥으로도 읽을 수 없다. [Implementation details](https://arxiv.org/pdf/2612.31345v1#page=6)

시뮬레이션에서 얻은 정보를 어디에 쓸지에 따라 학습법이 달라진다. [CaPtain이 Python 요청별로 credit을 배분하는 과정](/paper/p/2610.40799/)에서는 요청 하나가 성공 가능성을 얼마나 바꿨는지 추정해 앞선 관측에도 학습 신호를 보낸다. AuroRUA에서는 audit 결과로 학생이 다시 행동할 지점을 고른다. [Code as DAgger의 복구 데이터 생성 프로그램](/paper/p/2612.10332/)에서는 coding agent가 잘못된 상태와 그에 대한 수정을 반복해서 만들어 낼 프로그램을 검증한다. AuroRUA가 복원하는 상태는 학생이 실제로 실패한 기록에서 가져온다.

## 검증 결과

### 조언을 더했을 때 얼마나 달라질까?

시뮬레이션 평가인 LIBERO-PRO에서는 학습 때 접한 물체와 장면 요소를 쓰되 Spatial, Object, Goal, Long 네 묶음에서 서로 다른 두 조건을 비교한다. Task에서는 수행해야 할 과제를 바꾸고 Position에서는 물체의 위치를 맞바꾼다. 평가 과제마다 seed 10개로 실행한다. 전체 success rate는 두 조건의 평균이다. 한쪽만 좋아지고 다른 쪽이 나빠지는 경우를 보려면 두 열을 나눠 읽어야 한다. [Table III](https://arxiv.org/pdf/2612.31345v1#page=5) · [§§IV.B와 IV.D](https://arxiv.org/pdf/2612.31345v1#page=6)

| 학습 조건 | Task | Position | 전체 success rate |
| --- | --- | --- | --- |
| 관측에 직접 조회만 쓰는 SFT | 71.2% | 76.7% | 74.0% |
| 상호 보완적인 도구를 갖춘 SFT | 74.3% | 80.0% | 77.1% |
| 실패 원인이 된 턴부터 replay | 77.0% | 79.5% | 78.3% |
| 같은 방식의 replay에 조언 추가 | 78.8% | 83.0% | 80.9% |

첫 행에서도 동작을 실행할 때는 script와 VLA를 모두 쓸 수 있었다. 도구 선택지를 넓힌 두 번째 행에서 전체 점수가 3.1%p 올랐다. 이어서 replay만 도입하자 Task는 2.7%p 올랐지만 Position은 0.5%p 낮아졌다. 마지막 두 행은 상호 보완적인 도구와 실패 원인이 된 턴에서 다시 시작하는 조건을 유지했다. 조언을 더하자 Task는 1.8%p, Position은 3.5%p 올라 전체 success rate가 2.6%p 상승했다. 이 값은 조언을 받아 복구한 기록으로 학습한 policy를 새 과제와 배치에서 평가한 결과다. 학습 중 실패한 episode 가운데 조언 덕분에 몇 건을 살렸는지는 따로 측정해야 한다.

[Table IV](https://arxiv.org/pdf/2612.31345v1#page=5)에서는 상호 보완적인 도구로 학습한 같은 SFT 모델에서 출발해 group relative policy optimization(GRPO)이 78.1%, rejection sampling fine-tuning(RFT)이 77.6%를 기록했다. 두 방법은 모두 초기 상태부터 조언 없이 탐색했다. RFT는 스스로 생성한 rollout 수도 ReF²T와 맞췄다. 따라서 RFT와의 3.3%p 차이에는 시작 시점과 조언의 효과가 함께 들어 있다. 비교할 만한 예로 [Fast-RUA의 같은 시작 상태에서 여덟 번씩 시도하는 학습법](/paper/p/2612.06021/)은 그룹 안에서 최종 결과가 얼마나 좋았는지를 기준으로 모델을 업데이트한다. 여덟 번 모두 실패하면 상대적인 advantage가 생기지 않는다.

ReF²T를 한 차례 더 반복하면 81.8%로 0.9%p 더 오른다. 다른 실험에는 첫 번째 반복 모델을 썼다. 별도 실험에서는 교사가 실패한 기록에 GPT-6.2-Astra가 남긴 audit 약 2,200건으로 Qwen3.8-27B를 학습해 원인 분석을 맡겼다. 이때 최종 policy 점수는 80.8%다. Audit agent를 바꿔도 기존 모델이 제공한 supervision은 그 학습 자료에 남아 있다. [Table V와 Fig. 3](https://arxiv.org/pdf/2612.31345v1#page=6)

### 시뮬레이터와 로봇을 바꾸면 무엇이 달라질까?

| 환경과 평가 방식 | 성공률과 비교군 | 근거 |
| --- | --- | --- |
| 모사 LIBERO-PRO, 네 묶음, 과제당 10개 seed, 평가 과제 경험 미사용 | AuroRUA 80.9%, SenseNova-RoboRSI 61.5%, PEAR 57.5% | [Table I](https://arxiv.org/pdf/2612.31345v1#page=5) |
| SAPIEN 기반 ManiSkill3 모사, 같은 Panda, 13개 과제 × 3개 변형 × 10개 seed | AuroRUA 53.8%, SenseNova-RoboRSI 47.7%, PEAR 38.7%, AgenticRoboRL 16.9% | [Table II](https://arxiv.org/pdf/2612.31345v1#page=5) |
| 실물 Piper 한 팔, 정면 D455와 손목 D435i RGB-D, 5개 과제 × 5회 | AuroRUA 17/25, PEAR 6/25, base Qwen3.8-27B 0/25 | [Table VII](https://arxiv.org/pdf/2612.31345v1#page=7) |
| 실물 Piper 양팔, 같은 기종의 카메라, 과제당 10회 | AuroRUA는 요구르트 병 넘기기 7/10, 바구니 함께 들기 7/10. 비교군 미보고 | [Table VIII](https://arxiv.org/pdf/2612.31345v1#page=7) |

Table I에서 Exp. 열은 평가 과제를 실행해 쌓은 정보를 활용했는지를 뜻한다. 이 경험을 쓴 조건에서는 SenseNova-RoboRSI가 76.8%, Harness VLA가 82.4%에 이른다. ManiSkill3에서는 각 방법이 학습 때 쓴 harness를 유지하고 하위 제어만 환경에 맞췄다. 모든 방법에 대해 이 환경에서의 추가 학습이나 사전 경험을 제외했다. VLA를 쓸 수 없는 상태에서도 AuroRUA가 SenseNova-RoboRSI보다 6.1%p 높았다. 이 실험에서는 시뮬레이터와 과제, 사용 가능한 도구가 함께 바뀌었다. [§IV.C](https://arxiv.org/pdf/2612.31345v1#page=6)

실물 Piper에서도 VLA를 쓰지 않았다. 손목을 기울이지 않고 높이 18 cm로 운반하라는 명령을 inverse kinematics(IK) solver가 거절하자 agent는 `move_to`에서 `move_pose`로 도구를 바꿨다. 높이를 12 cm까지 낮추고 손목을 29° 기울여 바구니에 도달했다. 손목 카메라에서 병뚜껑의 depth가 비어 있을 때는 눈에 보이는 병 몸통의 픽셀을 다시 선택했다. 두 사례 모두 현재 장면에서 바로 다음 요청을 바꿔 대응했다. [§IV.E](https://arxiv.org/pdf/2612.31345v1#page=7)

{% assign error_figure = page.figures[1] %}
{% include paper-figure.html figure=error_figure lang="ko" %}

한 팔 실험에서 base model은 AuroRUA와 같은 도구를 썼다. PEAR는 자체 prompt와 실행 루프를 유지하고 동작 인터페이스를 Piper에 맞췄다. 사람이 추론과 동작을 모두 포함해 10분 안에 끝냈는지 판단했다. 물건 네 개를 모으는 과제만 30분을 허용했다. AuroRUA는 통 쌓기 5/5, 감자 고르기 4/5, 마커 꽂기 3/5, 블록 순서 뒤집기 2/5, 물건 모으기 3/5를 기록했다. PEAR도 감자는 네 번 골랐고 물건 모으기는 두 번 성공했다. 전체 성공 횟수 차이 11회 중 10회가 나머지 세 과제에서 나왔다. [Table VII와 과제 설명](https://arxiv.org/pdf/2612.31345v1#page=7)

블록 과제의 지시는 초록 블록을 노란 블록 위에 올리라는 것이다. 3번째 턴에 보니 이미 노란 블록이 초록 블록 위에 놓여 있다. 지시문에 먼저 등장하는 초록 블록부터 움직이면 받침으로 쓸 노란 블록까지 흔들린다. 로봇은 노란 블록부터 빈 곳에 옮긴 뒤 새 위치 위로 초록 블록을 가져와 내리고, 쌓아 놓은 블록을 건드리지 않게 손가락을 뺐다. 그림에 실린 성공 사례는 5분 19초에 42번째 턴까지 진행했다. 전체 다섯 번 중 세 번은 실패했다. [Fig. 5d](https://arxiv.org/pdf/2612.31345v1#page=8)

{% assign cube_figure = page.figures[2] %}
{% include paper-figure.html figure=cube_figure lang="ko" %}

요구르트 병을 옮길 때는 한 팔로 시작점과 도착점 모두에 닿을 수 없다. 그림의 성공 사례에서 왼쪽 gripper가 테이블 가운데 근처에 병을 내려놓는다. 모델은 25번째 턴에 병의 위치를 다시 측정하고 29번째 턴에 오른쪽 gripper를 닫아 병을 잡은 뒤 37번째 턴에 상자 안에서 놓는다. 두 번의 grasp 사이에 병을 받치는 것은 테이블이다. 바구니를 드는 사례에서는 오른쪽이 바구니를 붙잡고 있는 동안 왼쪽이 테두리를 더 깊게 잡을 지점을 찾는다. 두 팔에 어느 도구를 호출할지는 한 모델이 정한다. [Fig. 6](https://arxiv.org/pdf/2612.31345v1#page=9)

{% assign arms_figure = page.figures[3] %}
{% include paper-figure.html figure=arms_figure lang="ko" %}

마지막으로 [Table VI](https://arxiv.org/pdf/2612.31345v1#page=7)는 LIBERO-PRO에서 A800 한 장으로 한 번에 요청 하나를 처리할 때의 지연을 측정했다. 관측을 보낸 때부터 도구 호출 전체를 받을 때까지 평균 latency는 AuroRUA 3.1초, SenseNova-RoboRSI 18.1초, PEAR 163.5초다. 출력 토큰 수의 중앙값은 각각 65개, 372개, 644개다. 모델마다 고유한 inference engine과 추론 예산을 썼다. 시간 측정은 해당 호출을 실행하기 전에 끝난다. Fig. 5e의 실물 물건 모으기 성공 사례가 90번째 턴에 도달한 시각은 13분 8초였다.

## 추가 분석

로봇이 어려운 grasp까지 다시 도달하기 힘들다면 그 물체를 놓친 결정 직전의 장면을 저장해 두는 설계를 활용할 수 있다. 조언은 성공하는 대안을 수집하는 데 쓰고, 배포한 policy에는 새 관측을 스스로 해석할 책임을 남긴다.

**한계(저자).** 장면을 정확히 복원하고 simulator 내부 상태를 읽는 학습 절차를 실물에서 그대로 반복하기 어렵다. [§V](https://arxiv.org/pdf/2612.31345v1#page=9)

**확인 제안.** 원인 시점을 찾는 효과를 확인하려면 같은 실패 기록에서 audit이 고른 턴과 복원 가능한 마지막 턴을 각각 출발점으로 삼아 조언 없이 세 번씩 재시도하고, 두 자료로 다시 학습한 policy를 새로운 배치에서 평가할 수 있다.
