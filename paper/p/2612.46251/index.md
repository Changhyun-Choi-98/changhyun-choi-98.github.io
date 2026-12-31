---
layout: paper-brief
nav_exclude: true
section: paper
title: "Code-Guided Policy Learning"
description: "How does CGPL teach an RGB policy to retry a missed grasp? On DexJoCo, a new rule let the teacher recover four of six student failures, up from one."
paper_id: "arxiv:2612.46251"
permalink: /paper/p/2612.46251/
comment_id: paper-2612.46251
date: '2026-12-31'
published_on: '2026-12-29'
language: en
comments: true
authors: ["Yaoyutong Shen", "Di Wu", "Dongchen Zheng", "Jiahui Chen", "Feiran You", "Jiayu Chen", "Hongyang Du"]
affiliations: ["The University of Hong Kong", "INFIFORCE", "Tongji University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.46251v1
aliases: ["CGPL", "Student-Aware Teacher Refinement", "On-Policy Distillation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.46251v1
  - label: Project
    url: https://yutong021.github.io/CGPL/
summary: "Two programs passed all 150 development episodes on DexJoCo’s Microwave task. When an RGB policy missed the handle, changing the teacher’s retry rule raised recoveries from one to four on the same six failures and student test success from 94.7% to 100%."
summary_ko: "DexJoCo의 Microwave 과제에서 두 프로그램은 각각 개발용 시험 150회를 모두 통과했지만, RGB policy가 손잡이를 놓친 뒤에는 서로 다르게 행동했다. 교사의 재시도 조건을 고치자 같은 실패 6건 중 교사가 수습한 건수가 1건에서 4건으로 늘고, 학생의 test success rate는 94.7%에서 100%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.training-recipe]
featured_tags: [agent.code-generation, transfer.distillation, bench.dexjoco, agent.failure-recovery, transfer.sim-to-real]
conditions:
  - label: "CGPL teacher construction and revision in simulation · Codex with GPT-6.1-Sol"
    source: "§§III-A–D and IV, Algorithms 1–2, Fig. 1"
    tags: [methodrole.proposed-method, family.llm, agent.code-generation, agent.tool-use, system.code-as-policy, role.controller, modality.language, evalenv.simulation, action.cartesian-pose, action.joint-position, execution.closed-loop, issue.distribution-shift, annotation.action-label, collectionmethod.policy-rollouts]
    sensors:
      - [origin.privileged, annotation.object-pose, use.controller-feedback, stage.training-only]
      - [origin.simulated, modality.proprioception, use.controller-feedback, stage.training-only]
  - label: "CGPL students · DexJoCo rand-obj, six single-arm and five bimanual tasks"
    source: "§§III-C, IV-A, Tables I and V, Appendix A"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.dexjoco, armcount.single-arm, armcount.bimanual, eef.dexterous-hand, learning.imitation-learning, learning.behavior-cloning, transfer.distillation, backbone.cnn, backbone.mlp, fusion.concatenation, objective.action-regression, mechanism.regression, inference.single-step, action.cartesian-delta, action.joint-position, execution.closed-loop, traincoverage.single-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.action-label, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate, metric.training-time, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [annotation.object-pose, origin.privileged, use.training-target, stage.training-only]
  - label: "DexJoCo · DP-T, DP-C, ACT, π0.5 and GR00T on 100 human demonstrations per task"
    source: "§IV-A, Table I"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, modelname.diffusion-policy, modelname.act, modelname.pi0-5, modelname.gr00t, datasource.human-demonstrations, learning.imitation-learning, metric.success-rate]
  - label: "DexJoCo · PyRUA-Dex executes generated programs"
    source: "§IV-A, Tables I and III"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, system.code-as-policy, agent.code-generation, task.assembly, object.sustained-contact, metric.success-rate]
  - label: "DexJoCo · Agentic Data Curation reproduction with GPT-6.1-Sol"
    source: "§IV-A, Tables I and III, Appendix A-B"
    tags: [methodrole.baseline, evalenv.simulation, bench.dexjoco, agent.code-generation, learning.imitation-learning, backbone.cnn, backbone.mlp, adapt.architecture-reuse, collectionmethod.scripted-collection, metric.success-rate, metric.training-time]
  - label: "DexJoCo · teacher-only BC versus online DAgger, each with and without auxiliary supervision"
    source: "§IV-B, Fig. 2, Appendix B-A, Table VI"
    tags: [methodrole.ablation, evalenv.simulation, bench.dexjoco, learning.behavior-cloning, transfer.distillation, probe.controlled-ablation, probe.matched-baseline, objective.action-regression, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "DexJoCo · six failed Microwave student episodes with teacher takeover at step 550"
    source: "§§III-D and IV-C, Figs. 3–4(a), Appendix B-B"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.dexjoco, armcount.bimanual, task.grasping, task.regrasping, object.articulated-object, agent.failure-recovery, robust.recovery-trial, statistics.paired-trials, probe.error-analysis, protocol.closed-loop-rollout, metric.success-rate, metric.recovery-rate]
  - label: "DexJoCo · view of the Hanoi disk from the idle right wrist"
    source: "§IV-C, Figs. 3–4(b)"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.dexjoco, armcount.bimanual, object.partial-observability, probe.error-analysis, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, site.wrist, cameraview.wrist-camera, use.policy-input]
  - label: "DexJoCo · GPT-6.1-Sol, Claude Sonnet 5.5 and Qwen4-Max in the same harness"
    source: "§IV-A, Tables IV and VI"
    tags: [methodrole.ablation, evalenv.simulation, bench.dexjoco, family.llm, modelname.qwen, agent.code-generation, probe.controlled-ablation, metric.success-rate]
  - label: "EmbodiedSWE · CGPL on eight tasks and additional Tool Packing revisions"
    source: "§§IV-A and IV-C, Table II, Fig. 5, Appendix A-B"
    tags: [methodrole.proposed-method, evalenv.simulation, scenario.long-horizon, scenario.multi-stage, task.insertion, learning.imitation-learning, transfer.distillation, backbone.cnn, backbone.mlp, learning.behavior-cloning, annotation.action-label, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "EmbodiedSWE-Gen · SmolVLA fine-tuned on 400 generated demonstrations per task"
    source: "§IV-A, Table II, Appendix A-B"
    tags: [methodrole.baseline, evalenv.simulation, family.vla, trainstage.fine-tuning, learning.behavior-cloning, scenario.long-horizon, datasource.simulation-data, collectionmethod.scripted-collection, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "MuJoCo training for the three physical tasks · lighting, object poses, mass and friction"
    source: "§IV-D, Fig. 8, Appendix C, Table VII"
    tags: [methodrole.proposed-method, sim.mujoco, datasource.simulation-data, learning.imitation-learning, transfer.distillation, transfer.sim-to-real, scenario.tabletop, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Physical FR3 · Hang Mug, Collect Pens and Sort Cubes, 15 trials per task without fine-tuning"
    source: "§IV-D, Figs. 6–7, Appendix C"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eefmodel.robotiq-2f-85, morphology.two-finger, transfer.sim-to-real, exposure.zero-shot, scenario.tabletop, task.pick-and-place, task.insertion, task.grasping, cameraview.multi-view, action.cartesian-delta, action.gripper-command, inference.single-step, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical Collect Pens · slipping, dropping and manually displacing a pen"
    source: "§IV-D, Fig. 7(b–d)"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, eefmodel.robotiq-2f-85, task.regrasping, agent.failure-recovery, robust.object-perturbation, protocol.qualitative-demo, transfer.sim-to-real]
figures:
  - image: /paper/p/2612.46251/images/cgpl-loop.png
    alt:
      en: "CGPL uses simulator state to label student actions and feeds student failures back to the coding agent."
      ko: "교사가 simulator state를 읽어 학생에게 action label을 주고, 학생의 실패를 coding agent에 되돌리는 CGPL 구조."
    caption:
      en: "Follow the blue path to see who moves the robot. The green path runs in the opposite direction when a failed rollout gives the agent a reason to edit its program."
      ko: "파란 경로를 따라가면 배포 시 로봇을 움직이는 주체가 보인다. 실패한 rollout에서 교사 코드를 고칠 단서를 찾으면 아래의 초록색 경로로 돌아간다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.46251v1#page=1
  - image: /paper/p/2612.46251/images/cgpl-microwave-hanoi.png
    alt:
      en: "The revised teacher opens its fingers to retry a microwave grasp and turns a wrist camera to keep a yellow disk visible."
      ko: "수정한 교사가 전자레인지 손잡이를 다시 잡으려고 손을 펴는 모습과 노란 원판을 계속 볼 수 있게 오른쪽 손목을 돌리는 모습."
    caption:
      en: "Compare the rows. In (a) the hand changes what it does after a miss. In (b) the idle hand changes what the student can see. The blue area marks the right camera’s field of view."
      ko: "위아래를 비교하면 (a)에서는 손잡이를 놓친 뒤의 행동이, (b)에서는 학생이 볼 수 있는 범위가 달라진다. 파란 영역은 오른쪽 wrist camera의 시야다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.46251v1#page=7
  - image: /paper/p/2612.46251/images/cgpl-distillation.png
    alt:
      en: "Four bars compare teacher-only and on-policy training with or without object supervision. Two bars show training time."
      ko: "교사만 실행한 BC와 학생도 실행한 OPD에서 보조 감독 유무에 따른 success rate와 OPD 학습 시간을 비교한 그래프."
    caption:
      en: "In (a), compare the first and third bars to hold auxiliary supervision off. In (b) both runs use on-policy labels. Minutes cover one distillation run."
      ko: "(a)에서 첫째와 셋째 막대는 모두 보조 감독을 끈 조건이다. (b)의 두 막대는 모두 on-policy label을 쓰고, 시간은 distillation 한 번에 걸린 분 단위 평균이다."
    locator: "Fig. 2 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.46251v1#page=6
  - image: /paper/p/2612.46251/images/cgpl-pen-recovery.png
    alt:
      en: "The physical gripper sorts cubes, retries a grasp, retrieves a dropped pen and adjusts to a pen moved by hand."
      ko: "실물 gripper가 큐브를 분류하고, 미끄러지거나 떨어진 펜을 다시 잡고, 사람이 옮긴 펜을 따라가는 과정."
    caption:
      en: "In (c) a pen lands outside the holder and the policy places it on a second try. In (d) the orange arrow shows a human intervention. The last frame shows a lift."
      ko: "(c)에서는 통 밖으로 떨어진 펜을 다시 집어 넣는다. (d)의 주황 화살표는 사람이 펜을 옮긴 방향이고 마지막 장면은 로봇이 그 펜을 들어 올린 순간이다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.46251v1#page=8
---

## At a Glance

- **Problem.** A robot that learns from successful demonstrations may have no example of what to do when its fingers close on air.
- **Contribution.** Code-Guided Policy Learning (CGPL) lets a program label the states a student visits in simulation. A small neural policy then controls the robot from RGB and proprioception.
- **Novelty.** The coding agent replays student failures, checks whether its program can finish the task from there and revises the teacher before training a fresh student.
- **Evidence.** On 11 DexJoCo tasks, letting the student act during training raised mean success from 57.6% to 97.3% with the same teachers and no auxiliary supervision.
- **Limitation.** The physical trials used a two-finger gripper on three separate tasks. The dexterous microwave grasp was tested in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The arm is still moving. Should the hand open?

Watch the first row of the Microwave example below. The fingers curl beside the yellow handle and the arm pulls away. An observer can see the gap. The original program waits for the arm to slow almost to a stop before declaring a miss. Moving freely through empty space can delay the very signal that would tell the hand to try again.

Both versions of the program passed all 150 development episodes when they controlled the robot from the beginning. The difference appeared after a student had already made a mistake. To test that situation, the authors replayed the same six failed student episodes and handed control to each teacher at step 550 for the rest of the episode. The original teacher finished one. The revised teacher finished four. [Section IV-C](https://arxiv.org/pdf/2612.46251v1#page=6)

The change is small enough to work through by hand. The original rule requires mean finger joint flexion above 1.15 and arm speed below 0.015 in the program’s units. The revision keeps that test and adds another way to detect a miss. If mean flexion exceeds 0.65 and the palm is more than 6 cm from the target grasp point, the teacher reopens the hand and tries again even while the arm is moving. [Appendix B-B, code](https://arxiv.org/pdf/2612.46251v1#page=11) · [Distance definition](https://arxiv.org/pdf/2612.46251v1#page=12)

For an illustrative calculation, take flexion of 0.80, speed of 0.020 and a gap of 7 cm. Neither part of the original test passes. Both parts of the added test pass. Move the palm to 5 cm away while keeping the other values fixed and the added test also fails. The distance check matters because curling fingers are exactly what one would expect during a good grasp, too.

{% assign case_figure = page.figures[1] %}
{% include paper-figure.html figure=case_figure lang="en" %}

### How a rule becomes a training example

The deployed network has no direct measurement of the gap from the simulator. How does the rule reach it? A coding agent, by default Codex with GPT-6.1-Sol, receives the task, success criteria, robot and simulator interfaces and a description of what the student can observe. It writes a function that reads current object poses, robot state and contacts and returns one low-level action. The function reconstructs progress from the current state. It can therefore take over halfway through a pull without having run an approach or grasp routine itself. [Section III-B](https://arxiv.org/pdf/2612.46251v1#page=3)

Consider a collection step just after the student has missed the handle. Three decisions in [Algorithm 2](https://arxiv.org/pdf/2612.46251v1#page=3) determine what it learns.

1. **Ask for a label.** The teacher inspects that state and issues the next correction. The encoder expresses absolute pose targets as changes in position and rotation relative to the current robot pose. It leaves joint targets absolute and normalizes the action vector.
2. **Choose who moves.** The student predicts its own action from images and proprioception. The decoder reverses normalization and reconstructs absolute pose targets for execution. A coin flip with probability β of choosing the teacher decides which command moves the simulated robot.
3. **Keep the teacher’s answer.** Even if the student pulls farther away, the buffer pairs the observation before that pull with the teacher’s correction and the privileged object targets. On the next control step the teacher looks at where the hand actually ended up. It may have to correct a larger error.

This is online DAgger, an imitation learning procedure that collects expert labels as the learner acts. On DexJoCo, β falls linearly from 1 to 0.1 over ten rounds. Early teacher control gets the robot far enough to see later phases. Later the student creates many of its own training situations. Each round collects 64 episodes. A buffer holds the most recent 400,000 transitions, discarding the oldest first. The student trains for 4,000 updates after the initial collection and 2,000 per subsequent round, with up to 40 more rounds. [Table V](https://arxiv.org/pdf/2612.46251v1#page=11)

### What the student can infer

Each DexJoCo camera supplies a 128 × 128 RGB image. Two normalized pixel coordinate channels give each location an address. A separate four-layer convolutional network per view produces a 256-dimensional feature after projection, normalization and activation. Concatenating the view features with robot proprioception supplies two heads. The action head has three hidden layers of width 512. The auxiliary head has two of the same width. [Architecture and settings](https://arxiv.org/pdf/2612.46251v1#page=11)

The action head minimizes mean squared error against the normalized teacher action. The auxiliary head predicts normalized object poses and object positions relative to robot control frames. Its Huber loss, with threshold 1, enters the total loss with weight 0.5 on DexJoCo. Both losses train the shared representation. At deployment the 3.1–4.5 million parameter policy takes a fresh observation for each command. The auxiliary head, simulator state, teacher and coding agent all leave the loop. A successful retry now depends on what the network learned from visible cues and its own joint state. [Equations 2–4 and experimental setup](https://arxiv.org/pdf/2612.46251v1#page=4)

### When should the agent edit the teacher?

A failed takeover directs attention to the recovery code. A teacher that routinely takes over successfully can pose another problem. Suppose it gives different instructions in two states that look alike to the student. The agent can inspect imitation errors by phase, training loss and time spent in each phase. A small error repeated for many steps can leave a student stalled even when the average loss looks good. [Section III-D](https://arxiv.org/pdf/2612.46251v1#page=4)

In Hanoi, the left hand carried a yellow disk out of view of the right wrist camera. The simulator still supplied the teacher with its pose. Turning the idle right wrist kept the disk in frame for the student. The agent also smoothed the left hand’s commands. Student test success rose from 81.3% to 98.0%, a gain that covers both edits. On Microwave the new student rose from 94.7% to 100%. That score measures full test episodes started from the beginning. Four out of six measures the teacher’s ability to finish selected failures. [Case studies](https://arxiv.org/pdf/2612.46251v1#page=6) · [Figures 3–4](https://arxiv.org/pdf/2612.46251v1#page=7)

The agent can try several code changes against takeovers before paying for another training run. For each revised teacher it then trains a student from scratch. Refinement stops at perfect validation success or the round limit. The best validation score selects the student, with ties going to the earlier candidate. The main experiments allow one revision per task. [Algorithm 1](https://arxiv.org/pdf/2612.46251v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.46251v1#page=11)

## Evidence

### Which part of training explains the gain?

For each DexJoCo task the authors fixed the teacher selected in the GPT-6.1-Sol run and kept the training budget the same across four students. Behavioral cloning (BC) keeps β at 1. On-policy distillation (OPD) lets the student act as β falls. Switching off auxiliary supervision (Aux) sets its loss weight to zero. All four students learn from teacher action labels. What changes between BC and OPD is who gets to create the next state. [Appendix B-A](https://arxiv.org/pdf/2612.46251v1#page=11)

| DexJoCo simulation, 11 tasks | BC | OPD | Difference |
| --- | ---: | ---: | ---: |
| Mean test success without Aux | 57.6% | 97.3% | +39.7 percentage points |
| Mean test success with Aux | 42.2% | 98.4% | +56.2 percentage points |

{% assign ablation_figure = page.figures[2] %}
{% include paper-figure.html figure=ablation_figure lang="en" %}

The first row shows how much the student gained from acting even without any object prediction loss. The second needs a closer look.

On Photograph and Unlock iPad, adding Aux to BC drove success from 100% and 98% respectively to zero on both. The action loss fell to about 0.00001, yet neither policy ever succeeded in validation. With the same teachers and auxiliary targets, letting the student act during training brought both tasks to 100% test success. Across the other nine tasks, adding Aux to BC actually helped by 3.1 percentage points on average. Those two tasks account for the reversal in the mean. [Section IV-B](https://arxiv.org/pdf/2612.46251v1#page=6) · [Table VI](https://arxiv.org/pdf/2612.46251v1#page=12)

Within OPD, Aux added 1.1 percentage points to final success and cut mean training time per distillation run from 186.1 to 124.9 minutes. The authors used one training seed per configuration. Each trained student faced three test seeds of 50 episodes each in simulation. The error bars capture variation in evaluation of that policy. Repeating training from different initializations could yield a different estimate of the small gain. [Figure 2](https://arxiv.org/pdf/2612.46251v1#page=6) · [Evaluation](https://arxiv.org/pdf/2612.46251v1#page=11)

### How much does a better teacher matter?

Three initial students already reached 100% on DexJoCo. Among the eight tasks selected for refinement, mean teacher development success barely moved, from 99.3% to 99.4%. Mean student test success rose from 82.7% to 97.5%. Seven students improved. On Fold Glasses the teacher improved but the student slipped from 98% to 96%, and validation favored keeping the original student. This explains why the eight revised students and the final eleven selected policies have different averages. [Section IV-C](https://arxiv.org/pdf/2612.46251v1#page=6)

| Simulation and task set | Comparison | Mean success | Source |
| --- | --- | --- | --- |
| DexJoCo rand-obj, 11 tasks | Generated demonstrations with ADC, direct execution of PyRUA-Dex code, CGPL RGB policy | 75.2%, 88.5%, 98.4% | [Table I](https://arxiv.org/pdf/2612.46251v1#page=5) |
| EmbodiedSWE, eight tasks | SmolVLA fine-tuned on 400 generated demonstrations per task, CGPL RGB policy | 66.3%, 94.4% | [Table II](https://arxiv.org/pdf/2612.46251v1#page=5) |

[Agentic Data Curation revises the demonstrations and training procedure after student failures](/paper/p/2612.06252/). The CGPL authors reproduced ADC on DexJoCo with the same coding model, starting with 100 demonstrations and auxiliary supervision disabled. [PyRUA-Dex runs the selected program at test time](/paper/p/2611.33144/). On Assembly those approaches scored 10.7% and 34.0% against 94.0% for CGPL. On Microwave, ADC and CGPL tied at 100%. The average advantage of 23.2 percentage points over ADC compares complete training procedures. The four-way experiment above gives a cleaner estimate of what changes when students act. [Section IV-A](https://arxiv.org/pdf/2612.46251v1#page=5)

On EmbodiedSWE, the authors matched the comparator’s relaxed rules on three tasks. For example, one correctly inserted and settled pen can pass Pen Holder. CGPL led on seven tasks. On Tool Packing it scored 71.3% against 94.0%. A second revision brought it to 81.3% and a third reduced it to 64.7%. Validation selected the second revision in this extended experiment. The main table keeps the one-round result. [Figure 5](https://arxiv.org/pdf/2612.46251v1#page=7) · [Scoring rules](https://arxiv.org/pdf/2612.46251v1#page=11)

### What transferred to a physical gripper?

For three separate tasks the authors built MuJoCo scenes using measured geometry and calibrated cameras, then varied appearance, layout and dynamics. For Collect Pens, for instance, pen mass ranged from 14 to 17.5 g. A fixed RGB camera and a wrist RGB camera feed the policy. To preserve detail in the fixed view, the system projects a point 5 cm below the tool center into the image and centers a 384 × 384 crop there. The crop follows the gripper without a pen detector. The same preprocessing runs in simulation and on hardware. [Appendix C](https://arxiv.org/pdf/2612.46251v1#page=12)

A Franka Research 3 with a Robotiq 2F-85 received relative end-effector pose commands and absolute gripper width targets at 20 Hz. Each policy ran without real-world fine-tuning for 15 trials. The authors report no physical BC comparison. [Section IV-D](https://arxiv.org/pdf/2612.46251v1#page=7)

| Physical task | What counted | Successful trials |
| --- | --- | ---: |
| Hang Mug | Mug hanging on rack | 15/15 |
| Collect Pens | At least one pen in holder | 13/15 |
| Collect Pens | Both pens in holder | 9/15 |
| Sort Cubes | All three cubes on matching plates | 14/15 |

The two pen rows describe the same trials. Exactly four ended with just one pen in the holder. In one filmed recovery the gripper dropped a pen outside the holder, retrieved it and finished with both pens inside. The authors give no total count of drops, so the probability of recovering after a drop remains unknown. [Figures 6–7 and trial counts](https://arxiv.org/pdf/2612.46251v1#page=8)

{% assign robot_figure = page.figures[3] %}
{% include paper-figure.html figure=robot_figure lang="en" %}

## Further Analysis

I would use a takeover test before collecting another batch of successful demonstrations. Replaying the student’s mistakes up to the same instant lets a developer check whether the teacher can still give useful guidance when the student needs it.

**Limitation (my reading).** The six matched Microwave replays compare two teachers at a fixed handover time, while the [hardware examples](https://arxiv.org/pdf/2612.46251v1#page=8) leave the frequency of successful retries open.

**Proposed check.** In Collect Pens, compare BC and OPD students trained with the same teacher and auxiliary loss under matched pen displacements, recording successful regrasp and final two-pen insertion separately.

### Related Papers

- [How Code as DAgger induces errors before training and how a CGPL student encounters them during training](/paper/p/2612.10332/)
- [What DexTutor tests by replaying teacher actions in open loop and what CGPL tests by handing control back after an error](/paper/p/dextutor/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 성공한 시연만 보고 배운 로봇은 손잡이 옆에서 허공을 쥐었을 때 다음에 무엇을 해야 할지 배울 기회가 적다.
- **기여.** Code-Guided Policy Learning(CGPL)에서는 학생이 시뮬레이션에서 한 번 움직일 때마다 교사 프로그램이 새 상태를 읽고 다음에 취할 행동을 알려 준다. 배포할 때는 작은 neural policy가 RGB와 proprioception을 받아 로봇을 움직인다.
- **Novelty.** Coding agent는 학생이 실패한 장면부터 교사 프로그램이 이어서 과제를 끝낼 수 있는지 확인한다. 이 결과를 보고 교사 코드를 고친 뒤 새 학생을 학습한다.
- **검증.** DexJoCo 11개 과제에서 교사를 고정하고 보조 감독을 끈 채 학생도 직접 행동하게 하자 평균 success rate가 57.6%에서 97.3%로 올랐다.
- **한계.** 실물 검증에는 두 손가락 gripper를 쓰는 별도 과제 세 가지를 택했다. 다지 손으로 전자레인지 손잡이를 잡는 실험은 시뮬레이션에서 했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 팔이 계속 움직이는데 손을 펴야 할까?

아래 Microwave 그림의 첫 줄을 보자. 로봇이 노란 손잡이 옆에서 손가락을 오므리고 팔을 당긴다. 사람 눈에는 손과 손잡이 사이가 벌어지는 게 보인다. 그런데 처음 작성한 프로그램은 팔이 거의 멈출 때까지 기다려야 손잡이를 놓쳤다고 판단한다. 허공을 당기는 동안에는 팔이 잘 움직여서 오히려 재시도 신호가 늦어진다.

두 버전의 프로그램은 처음부터 직접 로봇을 움직였을 때 개발용 episode 150회를 모두 성공적으로 끝냈다. 차이는 학생이 이미 실수한 뒤에 드러났다. 저자들은 학생이 실패한 같은 episode 6건을 다시 실행하고 550번째 step부터 끝까지 각 교사에 제어권을 넘겼다. 기존 교사는 1건을 끝냈고 수정한 교사는 4건을 끝냈다. [§IV-C](https://arxiv.org/pdf/2612.46251v1#page=6)

무엇을 고쳤는지는 부록의 조건문만으로도 손쉽게 계산해 볼 수 있다. 원래는 코드에서 쓰는 단위로 손가락 관절이 굽은 정도의 평균이 1.15보다 크고 팔 속도가 0.015보다 작아야 놓쳤다고 보았다. 수정한 교사는 이 조건을 유지하면서 재시도 조건을 하나 더 둔다. 손가락 관절의 평균 굽힘이 0.65를 넘고 손바닥이 목표 파지점에서 6 cm보다 멀면 팔이 움직이는 중에도 손을 펴서 다시 잡는다. [부록 B-B의 코드](https://arxiv.org/pdf/2612.46251v1#page=11) · [거리의 기준점](https://arxiv.org/pdf/2612.46251v1#page=12)

설명을 위해 평균 굽힘 0.80, 팔 속도 0.020, 거리 7 cm를 가정하자. 원래 기준은 두 항목 모두 충족하지 못한다. 새로 추가한 기준은 둘 다 충족한다. 다른 값은 유지하고 손바닥만 5 cm 거리로 옮기면 새 조건에도 걸리지 않는다. 손잡이를 제대로 잡을 때도 손가락은 굽는다. 손바닥이 어디에 있는지 함께 보는 이유다.

{% assign case_figure = page.figures[1] %}
{% include paper-figure.html figure=case_figure lang="ko" %}

### 재시도 조건이 학습 데이터가 되기까지

실물에 배포한 신경망은 simulator에서 손잡이까지의 정확한 거리를 받을 수 없다. 그렇다면 코드에 쓴 조건이 어떻게 신경망의 행동을 바꿀까? 먼저 coding agent에 과제 설명, 성공 기준, 로봇과 simulator를 조작하는 방법, 학생이 관측할 수 있는 정보의 목록을 준다. 기본 설정은 GPT-6.1-Sol을 쓰는 Codex다. 이 에이전트가 현재 물체의 pose와 로봇 상태, 접촉 정보를 읽고 지금 실행할 저수준 행동 하나를 반환하는 함수를 작성한다.

교사 함수는 현재 상태만 보고 과제가 어디까지 진행됐는지 판단한다. 이 함수가 직접 손잡이로 접근하고 손을 닫는 코드를 실행한 적이 없어도, 학생이 팔을 한창 당기고 있는 상황부터 이어받을 수 있다. [§III-B](https://arxiv.org/pdf/2612.46251v1#page=3)

학생이 손잡이를 놓친 직후 데이터를 수집하는 한 step을 따라가 보자. [Algorithm 2](https://arxiv.org/pdf/2612.46251v1#page=3)에서 학생이 무엇을 배울지 결정하는 부분은 세 곳이다.

1. **교사에게 정답을 묻는다.** 교사가 그 순간의 상태를 보고 다음에 취할 교정 행동을 낸다. Encoder는 교사의 절대 pose 목표를 현재 로봇 pose 기준의 위치 변화량과 상대 회전으로 바꾼다. 관절 목표는 절대값으로 유지한 채 전체 action vector를 정규화한다.
2. **누가 움직일지 결정한다.** 학생도 영상과 로봇의 자체 상태인 proprioception에서 행동을 예측한다. Decoder는 정규화를 풀고 상대 명령을 실행할 절대 pose 목표로 돌려놓는다. 매 step마다 확률 β로 교사 행동을 고르고 나머지 경우에는 학생 행동을 실행한다.
3. **교사의 답을 남긴다.** 학생 행동을 뽑아 팔이 더 멀어졌더라도, 당기기 직전의 관측에 교사의 교정 행동과 simulator가 제공한 물체 상태를 짝지어 저장한다. 다음 제어 step에서는 손이 실제로 간 위치를 다시 읽는다. 교사가 이번에는 더 큰 오차를 수습해야 할 수도 있다.

학습자가 직접 움직이며 전문가의 정답을 모으는 이 모방학습 방식을 online DAgger라고 한다. DexJoCo에서는 10개 라운드에 걸쳐 β를 1에서 0.1까지 선형으로 낮춘다. 초반에 교사가 자주 개입하면 과제 뒷부분까지 도달해 거기서 할 일도 배울 수 있다. 이후에는 학생 스스로 학습할 상황을 만드는 비중이 커진다.

한 라운드에 episode 64개를 수집한다. 최근 transition 40만 개를 보관하는 FIFO buffer에 새 데이터가 들어오면 오래된 것부터 빠진다. 첫 수집 직후에는 4,000회, 이후에는 라운드마다 2,000회씩 가중치를 갱신한다. 초기 학습 뒤 최대 40개 라운드를 더 진행한다. [Table V](https://arxiv.org/pdf/2612.46251v1#page=11)

### 학생의 관측으로 알아낼 수 있는 것

DexJoCo에서 카메라별 입력은 128 × 128 RGB 영상이다. 각 픽셀이 화면 어디에 있는지 알려 주기 위해 정규화한 좌표 두 채널을 붙인다. 카메라마다 별도의 4층 CNN을 쓰고 선형 투영, 정규화, 활성화를 거쳐 시점별로 256차원 특징을 얻는다. 이 특징들과 proprioception을 이어 붙여 두 개의 head에 전달한다. 행동을 예측하는 MLP의 은닉층은 폭 512로 세 층이고 보조 MLP는 같은 폭으로 두 층이다. [구조와 설정](https://arxiv.org/pdf/2612.46251v1#page=11)

Action head는 정규화한 교사 행동과 예측 사이의 평균제곱오차를 줄인다. Auxiliary head는 정규화한 물체 pose와 로봇의 제어 좌표계에서 본 물체의 상대 위치를 예측한다. DexJoCo에서는 임곗값 1인 Huber loss로 이 예측의 오차를 계산하고 0.5를 곱해 행동 오차에 더한다. 두 loss가 공유하는 특징 추출기를 함께 학습한다.

배포 시에는 파라미터 310만~450만 개의 policy가 매번 새 관측을 받아 한 번의 명령을 내린다. Auxiliary head와 simulator의 정답 상태, 교사 프로그램, coding agent는 여기서 빠진다. 배포한 학생이 손잡이를 다시 잡으려면 영상과 관절 상태에서 어떤 단서를 읽어야 할지 학습 과정에서 익혀야 한다. [식 2–4와 실험 설정](https://arxiv.org/pdf/2612.46251v1#page=4)

### 교사 코드를 고칠 때 무엇을 볼까?

교사가 중간부터 이어받아도 자주 실패하면 먼저 복구 코드를 살펴볼 만하다. 반대로 교사가 쉽게 수습하는 상황에서도 학생이 계속 실패할 수 있다. 학생에게는 거의 똑같아 보이는 두 장면에서 교사가 서로 다른 지시를 내리는 경우를 생각해 보자. 에이전트는 과제 단계별 모방 오차, 학습 중 loss, 각 단계에 머문 시간을 함께 살핀다. 평균 오차가 작아도 작은 실수가 여러 step에 걸쳐 쌓이면 한 단계에서 빠져나오지 못할 수 있다. [§III-D](https://arxiv.org/pdf/2612.46251v1#page=4)

Hanoi에서는 왼손이 노란 원판을 옮기다 오른쪽 wrist camera의 시야를 벗어났다. 교사는 그 순간에도 simulator에서 원판의 pose를 읽을 수 있었다. 에이전트는 쉬고 있던 오른쪽 손목을 돌려 학생이 원판을 계속 볼 수 있게 했다. 동시에 왼손 명령의 변화도 부드럽게 만들었다. 학생의 test success rate가 81.3%에서 98.0%로 오른 데는 두 변경이 함께 들어갔다.

Microwave에서는 새 학생의 test success rate가 94.7%에서 100%로 올랐다. 이 수치는 학생이 처음부터 시작한 전체 test episode로 계산한다. 앞의 6건 중 4건은 골라낸 실패 사례를 중간부터 이어받은 교사가 얼마나 수습했는지를 나타낸다. [사례 분석](https://arxiv.org/pdf/2612.46251v1#page=6) · [Figs. 3–4](https://arxiv.org/pdf/2612.46251v1#page=7)

에이전트는 학생을 다시 학습하는 비용을 들이기 전에 여러 수정안을 중간 인계 실험으로 시험할 수 있다. 한 차례 수정을 마치면 그 교사로 새 학생을 처음부터 학습한다. Validation success rate가 100%에 도달하거나 정해 둔 수정 횟수를 채우면 멈춘다. 검증 성적이 가장 좋은 학생을 고르고 동점이면 먼저 학습한 쪽을 쓴다. 주 실험에서는 과제마다 교사를 한 번까지 고칠 수 있었다. [Algorithm 1](https://arxiv.org/pdf/2612.46251v1#page=3) · [부록 A](https://arxiv.org/pdf/2612.46251v1#page=11)

## 검증 결과

### 학생이 직접 행동할 때 생기는 차이

저자들은 DexJoCo의 과제마다 GPT-6.1-Sol 실험에서 선택한 교사를 고정하고 네 학생에게 같은 학습 예산을 배정했다. Behavioral cloning(BC)은 β를 1로 고정해 교사만 움직인다. On-policy distillation(OPD)은 β를 낮춰 가며 학생도 움직이게 한다. 보조 감독(Aux)을 끌 때는 해당 loss의 가중치를 0으로 둔다. 네 학생 모두 교사의 행동을 정답으로 배운다. BC와 OPD의 차이는 다음 상태를 누가 만들어 내느냐에 있다. [부록 B-A](https://arxiv.org/pdf/2612.46251v1#page=11)

| DexJoCo 시뮬레이션 11개 과제 | BC | OPD | 차이 |
| --- | ---: | ---: | ---: |
| Aux 없이 평균 test success rate | 57.6% | 97.3% | +39.7%p |
| Aux를 쓴 평균 test success rate | 42.2% | 98.4% | +56.2%p |

{% assign ablation_figure = page.figures[2] %}
{% include paper-figure.html figure=ablation_figure lang="ko" %}

첫 행을 보면 물체 상태를 예측하는 loss를 아예 빼도 학생이 직접 행동하면서 큰 이득을 얻었다. 둘째 행은 과제별 결과를 더 들여다볼 필요가 있다. Photograph와 Unlock iPad에서 BC에 Aux를 더하자 각각 100%와 98%였던 성공률이 모두 0%로 떨어졌다. 행동을 모방하는 loss는 약 0.00001까지 내려갔는데 학습 내내 두 policy 모두 검증에서 단 한 번도 성공하지 못했다. 같은 교사와 보조 학습 목표를 두고 학생도 직접 행동하게 하자 두 과제 모두 test success rate가 100%에 도달했다.

나머지 아홉 과제만 보면 BC에 Aux를 더한 쪽이 오히려 평균 3.1%p 높았다. 두 과제에서의 실패가 전체 평균의 방향을 뒤집었다. [§IV-B](https://arxiv.org/pdf/2612.46251v1#page=6) · [Table VI](https://arxiv.org/pdf/2612.46251v1#page=12)

OPD 안에서 비교하면 Aux를 더했을 때 최종 성공률은 1.1%p 올랐고, distillation 한 번에 걸린 평균 학습 시간은 186.1분에서 124.9분으로 줄었다. 저자들은 설정마다 하나의 seed로 학습했다. 시뮬레이션에서 이렇게 얻은 각 학생을 test seed 세 개로 50회씩 평가했다. 오차 막대는 같은 policy를 평가할 때 생긴 변동을 나타낸다. 초기 가중치를 달리해 다시 학습하면 1.1%p라는 작은 차이는 달라질 수 있다. [Fig. 2](https://arxiv.org/pdf/2612.46251v1#page=6) · [평가 방식](https://arxiv.org/pdf/2612.46251v1#page=11)

### 교사를 고치는 효과는 얼마나 클까?

DexJoCo에서는 처음 학습한 학생이 이미 100%에 도달한 과제가 세 개였다. 교사를 고친 나머지 여덟 과제에서 교사 자신의 개발용 성공률은 평균 99.3%에서 99.4%로 거의 그대로였다. 학생의 평균 test success rate는 82.7%에서 97.5%로 올랐다. 일곱 과제에서 학생 성적이 좋아졌다. Fold Glasses에서는 교사 성적이 좋아졌는데도 학생 성적이 98%에서 96%로 떨어져 검증 결과에 따라 원래 학생을 유지했다. 교사를 수정한 여덟 과제의 평균과 최종 선택한 열한 개 policy의 평균이 다른 이유다. [§IV-C](https://arxiv.org/pdf/2612.46251v1#page=6)

| 시뮬레이션 환경과 과제 | 비교 조건 | 평균 성공률 | 원문 |
| --- | --- | --- | --- |
| DexJoCo rand-obj 11개 | ADC가 만든 시연으로 학습, PyRUA-Dex 코드 직접 실행, CGPL의 RGB policy | 75.2%, 88.5%, 98.4% | [Table I](https://arxiv.org/pdf/2612.46251v1#page=5) |
| EmbodiedSWE 8개 | 과제당 생성 시연 400개로 SmolVLA를 fine-tuning, CGPL의 RGB policy | 66.3%, 94.4% | [Table II](https://arxiv.org/pdf/2612.46251v1#page=5) |

[Agentic Data Curation은 학생이 실패한 뒤 시연과 학습 절차를 고친다](/paper/p/2612.06252/). CGPL 저자들은 같은 coding model로 DexJoCo에서 ADC를 재현했다. 처음에는 시연 100개를 쓰고 보조 감독을 껐다. [PyRUA-Dex는 선택한 프로그램을 평가 때 직접 실행한다](/paper/p/2611.33144/). Assembly에서 두 방법의 성공률은 각각 10.7%와 34.0%이고 CGPL은 94.0%였다. Microwave에서는 ADC와 CGPL이 모두 100%였다. ADC와의 평균 격차 23.2%p는 각 방법의 전체 학습 절차를 비교한 결과다. 학생이 직접 행동하는 효과를 보려면 앞에서 네 조건을 나눈 실험이 더 적합하다. [§IV-A](https://arxiv.org/pdf/2612.46251v1#page=5)

EmbodiedSWE에서는 비교 대상과 맞추기 위해 세 과제에 완화한 성공 조건을 적용했다. 예를 들어 Pen Holder에서는 펜 한 자루가 방향에 맞게 들어가 안정적으로 멈추면 통과할 수 있다. CGPL이 앞선 과제는 일곱 개다. Tool Packing에서는 비교군의 94.0%에 비해 CGPL은 71.3%였다. 교사를 두 번 고치면 81.3%까지 올랐고 세 번째에는 64.7%로 다시 떨어졌다. 추가 실험에서 검증 성적으로 선택한 학생은 두 번째 수정본으로 학습한 학생이다. 주 결과표는 한 번 고친 성적을 유지한다. [Fig. 5](https://arxiv.org/pdf/2612.46251v1#page=7) · [채점 기준](https://arxiv.org/pdf/2612.46251v1#page=11)

### 실물 gripper로 무엇이 옮겨갔나?

별도 과제 세 가지를 위해 저자들은 실측한 물체 형상과 보정한 카메라 위치·자세로 MuJoCo 장면을 만들고 외관과 배치, 물리 특성을 바꿔 가며 학습했다. 예를 들어 Collect Pens에서는 펜 무게를 14~17.5 g 범위에서 바꿨다. Policy는 고정 RGB 카메라와 손목 RGB 카메라의 영상을 받는다.

고정 카메라에서 작은 접촉 부위까지 보려면 tool center point보다 5 cm 아래인 점을 영상에 투영하고 그 점을 중심으로 384 × 384 영역을 잘라낸다. 펜을 따로 검출하지 않아도 이 영역이 gripper를 따라 움직인다. 시뮬레이션과 실물에서 같은 전처리를 썼다. [부록 C](https://arxiv.org/pdf/2612.46251v1#page=12)

실물 Franka Research 3에 Robotiq 2F-85를 달고 20 Hz로 말단의 상대 pose 명령과 gripper 폭의 절대 목표값을 보냈다. 실물에서 추가로 fine-tuning하지 않고 과제당 15회씩 실행했다. 실물 BC 비교군의 결과는 보고하지 않았다. [§IV-D](https://arxiv.org/pdf/2612.46251v1#page=7)

| 실물 과제 | 성공 조건 | 성공 횟수 |
| --- | --- | ---: |
| Hang Mug | 거치대에 컵 걸기 | 15/15 |
| Collect Pens | 펜 한 자루 이상 넣기 | 13/15 |
| Collect Pens | 두 자루 모두 넣기 | 9/15 |
| Sort Cubes | 큐브 세 개 모두 색깔에 맞는 접시에 놓기 | 14/15 |

펜을 넣은 두 행은 같은 15회를 집계했다. 빼 보면 정확히 한 자루만 들어간 경우는 4회다. 촬영한 사례 중에는 통 밖에 떨어뜨린 펜을 다시 집어 결국 두 자루를 모두 넣은 장면이 있다. 전체 시도에서 펜을 떨어뜨린 횟수는 공개하지 않아 떨어뜨린 뒤 다시 성공할 확률은 계산할 수 없다. [Figs. 6–7과 시행 횟수](https://arxiv.org/pdf/2612.46251v1#page=8)

{% assign robot_figure = page.figures[3] %}
{% include paper-figure.html figure=robot_figure lang="ko" %}

## 추가 분석

필자라면 성공 시연을 더 모으기 전에 교사에게 제어권을 넘겨 보겠다. 학생이 실수하기까지의 경로를 고정하면 정작 도움이 필요한 순간에 교사가 유용한 행동을 제시하는지 점검할 수 있다.

**한계(필자의 판단).** Microwave에서는 같은 실패 6건의 인계 시점을 고정해 재시도 조건을 비교했지만 [실물 사례](https://arxiv.org/pdf/2612.46251v1#page=8)만으로는 재시도가 얼마나 자주 성공하는지 알기 어렵다.

**확인 제안.** Collect Pens에서 같은 교사와 보조 loss로 학습한 BC와 OPD 학생에게 펜을 같은 조건으로 옮겨 주고, 다시 집는 데 성공한 비율과 최종적으로 두 자루를 모두 넣은 비율을 따로 비교해 볼 수 있다.

### 관련 논문

- [Code as DAgger가 학습 전에 일부러 만들어 낸 실수와 CGPL 학생이 실행 도중 저지른 실수의 차이](/paper/p/2612.10332/)
- [DexTutor의 시연을 open loop로 재생하는 검사와 학생의 실수 뒤 교사에게 제어권을 돌려주는 검사의 차이](/paper/p/dextutor/)
