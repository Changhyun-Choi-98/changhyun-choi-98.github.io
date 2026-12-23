---
layout: paper-brief
nav_exclude: true
section: paper
title: "RUA-Arena: Benchmarking Recursive Self-Improvement for Robot-Use Agents"
description: "How much does practice help a robot agent? On six simulated RUA-Arena tasks, EmbodiedEvo went from 16/36 to 22/36 held-out successes. Allowing retries gave 29/36."
paper_id: arxiv:2612.37516
permalink: /paper/p/2612.37516/
comment_id: paper-2612.37516
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Xingwu Zhang", "Jingyi Zhang", "Yuxi Wei", "Fan Feng", "Duanyang Du", "Changxu Wei", "Zhiyu Zheng", "Dongzhou Cheng", "Xiaojuan Qi", "Jiangning Zhang", "Jiaxing Huang"]
affiliations: ["The Hong Kong Polytechnic University", "Nanyang Technological University", "The University of Hong Kong", "The Chinese University of Hong Kong", "University of Aberdeen", "Shanghai Innovation Institute", "Zhejiang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37516v1
aliases: ["RUA-Arena", "Practice Freeze Transfer", "EmbodiedEvo", "RPent", "ENPIRE", "RoboRSI", "ASPIRE", "SEEK"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37516v1
  - label: Project
    url: https://xwzhang221.github.io/RUA-Arena/
  - label: Code
    url: https://github.com/xwzhang221/RUA-Arena
summary: "EmbodiedEvo solved 16 of 36 held-out cases before practice and 22 after practice on a six-task simulation panel. RUA-Arena freezes each agent’s code and memory to separate what practice added from what extra attempts at test time can buy."
summary_ko: "시뮬레이션 과제 여섯 개에서 EmbodiedEvo가 처음 보는 조건 36개 중 연습 전에는 16개, 연습 후에는 22개를 풀었다. RUA-Arena는 에이전트의 코드와 기억을 동결해 연습의 효과와 평가 중 재시도로 얻는 이득을 구분한다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, goal.generalization, evalcoverage.multi-task-evaluation, evalcoverage.multi-domain-evaluation, evalcoverage.multi-embodiment-evaluation]
featured_tags: [contribution.benchmark, system.rua, sim.isaac-sim, transfer.cross-embodiment-transfer, metric.latency]
conditions:
  - label: "RUA-Arena · shared observations and end-effector interface on four simulated robot configurations"
    source: "Fig. 2, §§3.3–3.4 and Appendix B, pp. 3–4 and 13"
    tags: [evalenv.simulation, sim.isaac-sim, scenario.tabletop, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, control.impedance-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Single arm · 15 families · Franka Panda to UR5e on the embodiment and combined shifts"
    source: "Figs. 2–4, Tables A.1 and C.1"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, armmodel.ur5e, transfer.cross-embodiment-transfer, unseen.unseen-robot, task.grasping, task.insertion, task.pick-and-place, object.articulated-object, object.occlusion, scenario.tabletop, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Two arms · 15 families · Dual ARX X5 to Dual I2RT YAM on the embodiment and combined shifts"
    source: "Figs. 2–4, Tables A.1 and C.1"
    tags: [evalenv.simulation, sim.isaac-sim, embodiment.fixed-base-arm, armcount.bimanual, transfer.cross-embodiment-transfer, unseen.unseen-robot, task.grasping, task.pick-and-place, task.handover, task.pouring, task.tool-use, object.articulated-object, object.occlusion, scenario.tabletop, scenario.multi-stage, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Stage 1 · six adaptive harnesses · binary feedback on Dev · at most six trials per family"
    source: "§§1, 3.1 and 4.1–4.2, Fig. 2 and Table C.5"
    tags: [evalenv.simulation, sim.isaac-sim, family.vlm, modelscope.foundation-model, adapt.frozen-backbone, agent.tool-use, mechanism.iterative-refinement, annotation.success-label, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, statistics.multiple-seeds, protocol.closed-loop-rollout]
  - label: "Stage 2 · Dev evaluation and six held-out shifts · 30 plus 180 episodes per model and harness"
    source: "§§3.1–3.4 and 4.2–4.3, Table 2, Appendix B"
    tags: [evalenv.simulation, sim.isaac-sim, exposure.held-out, exposure.out-of-distribution, unseen.unseen-scene, unseen.unseen-object, unseen.unseen-instruction, unseen.unseen-robot, unseen.unseen-combination, split.scene-split, split.object-split, issue.distribution-shift, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score, metric.latency]
  - label: "Zero-Shot · stateless baseline with no practice · calibrated RGB"
    source: "§4.1, Tables 2 and B.1"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, exposure.zero-shot, modality.rgb, agent.tool-use, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "EmbodiedEvo · frozen skills and failure lessons · calibrated RGB"
    source: "§4.1, Tables 2 and B.1, Appendix C p. 16"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, modality.rgb, agent.code-generation, agent.skill-library, system.code-as-policy, mechanism.iterative-refinement, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "RPent · episodic recovery memory · SAM 3.1 and Depth Anything 3 on permitted images"
    source: "§4.1, Tables 2 and B.1, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, agent.episodic-memory, agent.failure-recovery, mechanism.retrieval, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "ASPIRE · verified modular skills · SAM 3.1, Depth Anything 3 and GraspGenX"
    source: "§4.1, Tables 2 and B.1, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, agent.skill-library, mechanism.iterative-refinement, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "ENPIRE · policy and helper routines with regression checks · SAM 3.1, Depth Anything 3 and GraspGenX"
    source: "§4.1, Tables 2 and B.1, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, agent.code-generation, system.code-as-policy, mechanism.iterative-refinement, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "RoboRSI · hierarchical skill trees · SAM 3.1, Depth Anything 3 and GraspGenX"
    source: "§4.1, Tables 2 and B.1, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, agent.skill-library, mechanism.iterative-refinement, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "SEEK · frozen procedures and rules · SAM 3.1 on permitted images"
    source: "§4.1, Tables 2 and B.1"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, family.vlm, adapt.frozen-backbone, agent.tool-use, modality.rgb, mechanism.iterative-refinement, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Hidden trajectory monitor · final-state passes checked against simulated physical constraints on Astra and Neon"
    source: "§3.4, Appendix C and Table C.3"
    tags: [evalenv.simulation, sim.isaac-sim, role.verifier, protocol.automated-scoring, issue.metric-validity, metric.success-rate, auditoutcome.failure-mode]
    sensors:
      - [origin.privileged, use.verifier-input, stage.offline-assessment]
  - label: "Wall-clock scoring · held-out and full-suite results · paired bootstrap over task families"
    source: "Eqs. 1–2, Table 2, Fig. 5, Tables C.2 and C.6"
    tags: [evalenv.simulation, sim.isaac-sim, metric.latency, metric.success-rate, metric.task-score, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, auditoutcome.ranking-reversal]
  - label: "GPT-6.3 Astra · six families · practice budgets, writable files, extra attempts, test rewards and reasoning effort"
    source: "§5.4, Fig. 6 and Table D.1"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, probe.controlled-ablation, probe.matched-baseline, issue.baseline-fairness, audittarget.protocol-audit, metric.success-rate, metric.latency, metric.task-score, statistics.confidence-interval]
  - label: "GPT-6.3 Astra · privileged-input controls · simulator depth and 3D poses for EmbodiedEvo, poses alone for Zero-Shot"
    source: "§5.4, Appendix B and Table D.1"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, issue.privileged-information, probe.controlled-ablation, ablation.oracle-state, metric.success-rate, metric.latency]
    sensors:
      - [modality.depth, origin.simulated, origin.privileged, use.policy-input]
figures:
  - image: /paper/p/2612.37516/images/cabinet-shifts.webp
    alt:
      en: "A single arm working on a stack and two arms facing a cabinet, each shown in practice and six variations."
      ko: "물건을 쌓아 둔 단팔 과제와 양팔로 수납장을 여는 과제의 연습 조건과 여섯 가지 변형."
    caption:
      en: "Follow the bottom row. Replacing the apple with an avocado preserves the direction of travel. Changing the rule puts the target inside the cabinet and asks the robot to bring it out."
      ko: "아래 줄을 따라가 보자. 사과를 아보카도로 바꿔도 옮기는 방향은 같다. 규칙이 바뀌면 목표물이 수납장 안에 있고 로봇이 밖으로 꺼내야 한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37516v1#page=4
  - image: /paper/p/2612.37516/images/practice-freeze-transfer.png
    alt:
      en: "The D03 practice loop feeds code, skills and memory through a read-only mount into isolated transfer trials."
      ko: "D03 연습에서 수정한 코드와 skill, memory를 읽기 전용으로 고정하고 독립된 전이 시험에 넘기는 과정."
    caption:
      en: "The green arrow carries feedback into the next practice attempt. At the orange gate the files become read-only. The counts on the right describe the instance pool, of which 180 held-out cases enter each main evaluation."
      ko: "녹색 화살표를 따라가면 연습 결과가 다음 시도에 반영된다. 주황색 경계에서 파일이 읽기 전용으로 바뀐다. 오른쪽 숫자는 전체 후보 수이며 본 평가에는 이 중 180개를 쓴다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.37516v1#page=3
  - image: /paper/p/2612.37516/images/success-by-deadline.png
    alt:
      en: "Success by elapsed time and per-step latency for seven harnesses using GPT-6.3 Astra."
      ko: "GPT-6.3 Astra에서 비교한 일곱 harness의 시간별 누적 성공률과 step당 소요 시간."
    caption:
      en: "At the 300-second line the purple RPent curve is still above orange EmbodiedEvo. The order changes later. The figure includes the 30 Dev episodes in each set of 210."
      ko: "300초 선에서는 보라색 RPent가 주황색 EmbodiedEvo보다 높다가 이후 순서가 바뀐다. 이 그림은 Dev 30회를 포함해 각 210회를 집계했다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37516v1#page=7
  - image: /paper/p/2612.37516/images/practice-ablations.png
    alt:
      en: "Six-family ablations of practice budget, test permissions, simulator information and reasoning effort."
      ko: "과제군 여섯 개에서 연습 한도와 평가 권한, simulator 정보, reasoning effort를 바꾼 ablation."
    caption:
      en: "Start at K = 0 in panel (a) to keep the EmbodiedEvo software in place. In panel (b), compare each orange success bar with its green time-weighted score and the seconds below."
      ko: "왼쪽에서 EmbodiedEvo 소프트웨어를 유지한 채 비교하려면 K = 0부터 읽는다. 오른쪽에서는 주황색 성공률과 녹색 시간 가중 점수를 아래의 소요 시간과 함께 보자."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.37516v1#page=8
---

## At a Glance

- **Problem.** A robot that can put an apple in a cabinet after several attempts may have learned the door mechanism, the apple’s location or a useful way to retry. Which of those helps when the next job is to take something out?
- **Contribution.** RUA-Arena compares seven software harnesses on each of three fixed base models, with 30 simulated manipulation task families and six changes to the practice conditions.
- **Novelty.** The evaluator freezes the code, skills, prompts and memory that each agent developed during practice. Each test starts fresh, allows one rollout and keeps the physical checks private.
- **Evidence.** On GPT-6.3 Astra, EmbodiedEvo completed 68.9% of 180 held-out cases and RPent completed 67.2%. Giving earlier finishes more credit put RPent ahead, 46.5 to 42.3 points.
- **Limitation.** The two leaders were statistically close. The benchmark covers simulated tabletops, and the public instruction test uses the mildest of three rewrites.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### When the target starts inside the cabinet

On the study table a red apple sits on a green square in front of a cabinet with two doors. The two ARX X5 arms have to put it away. In the development example for task D03, the first attempt hits the latch. The second loses the door. A later attempt gets the apple inside. Figure 2 sketches that sequence to explain how practice works. It gives no trial log assigning those failures to any particular agent. [Fig. 2](https://arxiv.org/pdf/2612.37516v1#page=3) · [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12)

A robot-use agent combines a vision-language model with a **harness**, the software that obtains observations, calls tools, runs control code and decides what to keep between attempts. In Stage 1 the model weights stay fixed. After each rollout the harness receives a binary completion signal. It can inspect its execution trace, edit a routine for pulling the door or save a reminder to coordinate the arms. An edit changes what the next attempt can do. The completion signal alone tells the agent little about whether it missed the latch or lost contact with the door. [§1](https://arxiv.org/pdf/2612.37516v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.37516v1#page=3)

One successful stow earns a pass on that attempt. To finish practice early, the harness must pass on two distinct development seeds in the same task family. Otherwise practice ends after six rollouts, even if the door still slips. The authors call the fraction of families that meet the two-seed criterion **mastery**. On Astra, both RPent and EmbodiedEvo reached mastery on 80% of the families, using 3.03 and 3.33 attempts per family on average. Their eventual Dev scores come from a separate run after practice. [§4.2](https://arxiv.org/pdf/2612.37516v1#page=5) · [Table C.5](https://arxiv.org/pdf/2612.37516v1#page=16)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="en" %}

### What crosses the freeze

The authors record a SHA-256 digest of the saved files, mount them read-only and check the digest again after every Stage 2 episode. Each episode gets a fresh workspace. The agent can execute Python and look again after moving a gripper. It cannot save a new door routine for the next test or ask the grader for a live score. The stateless Zero-Shot reference skips practice entirely. [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

What passes through this boundary differs across the six adaptive systems. RPent retrieves episodes to guide recovery. EmbodiedEvo saves skills and lessons from failure. ENPIRE checks policy edits against earlier behavior, ASPIRE verifies modular skills, RoboRSI organizes skills in trees, and SEEK retains procedures and rules. The difference matters even before the first movement. A cached grasp position for the apple may be useless in a new scene while a routine for pulling a hinged door could still help. [§4.1](https://arxiv.org/pdf/2612.37516v1#page=5) · [Table B.1](https://arxiv.org/pdf/2612.37516v1#page=13)

In D03 the **Object** shift substitutes an avocado and keeps the storage goal. The **Task Rule** shift asks the robot to retrieve a medicine box from inside the cabinet. A controller that opens the doors perfectly and then reaches for the old apple position would now reach away from its target. The goal has reversed, and the pictured item changes too. The rule column therefore cannot isolate the effect of changing a verb. The figure specifies these test cases without reporting a separate success rate for D03. [Fig. 3](https://arxiv.org/pdf/2612.37516v1#page=4)

The remaining tests move the cabinet into a modern kitchen, rephrase the request, switch to two I2RT YAM arms or combine all five changes. The 30 scored **Instruction** cases all use direct paraphrases. The authors reserve 28 goal-oriented and 23 indirect rewrites for a hidden pool. In [RoboRSIBench’s transfer from checkout to aisle scanning](/paper/p/2612.25122/), a graph determines which other tasks an agent may practice before the exam. Here the comparison follows one family from its own practice setting into six variants. [§3.2](https://arxiv.org/pdf/2612.37516v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

### What the cameras and the grader can see

All trials run in NVIDIA Isaac Sim, which models rigid-body contact and joint limits. The authors first let each layout settle to catch unintended motion or penetration. A scripted controller then checks that the assigned robot can reach the goal. The 15 single-arm families use a seven-joint Franka Panda and switch to a six-joint UR5e for the robot change. The 15 bimanual families use the X5 and YAM pairs, each with six degrees of freedom per arm. The interface accepts a 6-DoF end-effector target, gripper width, impedance gains and a retraction command. It solves inverse kinematics for the current robot and regulates compliance through impedance control. Successful transfer here includes that help with the new robot’s joints. [§3.3](https://arxiv.org/pdf/2612.37516v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

“RGB-only” describes the source of visual information. The harness gets a 640 × 480 front stream, wrist views, camera calibration, joint state and a language instruction, with a reference image where needed. It receives no tactile stream. The simulator withholds its depth, masks and object poses. RPent can still estimate depth with Depth Anything 3 and segment the scene with SAM 3.1. ENPIRE, ASPIRE and RoboRSI can also request GraspGenX grasp proposals. SEEK uses SAM, while EmbodiedEvo and Zero-Shot work directly from calibrated images. The clock charges each system for the perception tools it uses. [Table B.1 and Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

Stage 2 allows at most 35 end-effector steps and imposes a wall-clock ceiling of 720 seconds on Astra and 1,080 on Gemini 4 Neon. A separate process checks the final goal and the physical trajectory. For example, a lid can reach the requested position by clipping through its latch. Across Astra and Neon the monitor overturned 96 of 1,271 apparent final-state passes, leaving 1,175. GPT-6-Luna ran before continuous monitoring and its 13 passes received a later check. [Table C.3](https://arxiv.org/pdf/2612.37516v1#page=15) · [Table C.5](https://arxiv.org/pdf/2612.37516v1#page=16)

## What the Benchmark Reveals

### How many times did the robot actually succeed?

The authors verified 539 instances in eight rooms. The main evaluation selects one case per family in each condition, with medium reasoning effort and fast decoding disabled. Each of the seven harnesses on each of the three models therefore gets 30 Dev and 180 out-of-distribution (OOD) episodes, for 4,410 runs. The remaining 51 Dev layouts support practice and 278 held-out cases stay in reserve. Two small families, S08 and D07, share their only Dev layout between practice and Dev evaluation. All scored OOD cases are separate from practice. [§4.2](https://arxiv.org/pdf/2612.37516v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

Each shift contributes 30 binary outcomes. Averaging the six success rates gives **OOD Macro**, equivalent here to counting successes out of 180. The separate **OOD Score** gives partial credit for completed subgoals. The counts below follow from the rates and denominators in [Table 2](https://arxiv.org/pdf/2612.37516v1#page=6). The final column gives time-weighted points out of 100 over the same 180 episodes.

| Isaac Sim · GPT-6.3 Astra | Frozen Dev | OOD successes | OOD Macro | AT-SR(600) |
| --- | ---: | ---: | ---: | ---: |
| Zero-Shot | 4/30 | 24/180 | 13.3% | 10.9 |
| EmbodiedEvo | 23/30 | 124/180 | 68.9% | 42.3 |
| RPent | 22/30 | 121/180 | 67.2% | 46.5 |
| ENPIRE | 19/30 | 102/180 | 56.7% | 36.2 |
| RoboRSI | 19/30 | 90/180 | 50.0% | 8.5 |
| ASPIRE | 12/30 | 67/180 | 37.2% | 21.6 |
| SEEK | 10/30 | 37/180 | 20.6% | 15.8 |

For EmbodiedEvo, the 124 successes break down into 25 on Scene, 19 on Object, 17 on Task Rule, 23 on Instruction, 22 on Embodiment and 18 on the combined shift. Across arms it completed 53/90 single-arm and 71/90 bimanual cases. The compliant and transport families all use two arms, so this gap mixes the type of work with the number of arms. [§5.2](https://arxiv.org/pdf/2612.37516v1#page=7) · [Table C.1](https://arxiv.org/pdf/2612.37516v1#page=14) · [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12)

On Neon, Zero-Shot started at 24.4% OOD and ENPIRE led at 48.3%, followed by RoboRSI at 46.1% and EmbodiedEvo at 43.3%. The authors inspected EmbodiedEvo’s saved files. On Neon they averaged about 720 lines per family and often contained fixed coordinates. On Astra they averaged about 172 lines and the authors found no such coordinates. That observation suggests one way the software could become tied to a layout. The experiment did not independently vary code length or the use of coordinates. On Luna even the best OOD rate was 2.2%. [Table 2](https://arxiv.org/pdf/2612.37516v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.37516v1#page=16)

### Why the faster runner-up moves ahead

AT-SR(600) gives a failed episode zero. For a success it multiplies 100 by the fraction of 600 seconds left, with a floor of zero. The final score averages these points over all episodes in the comparison. A finish at 180 seconds earns 70 points and one at 480 seconds earns 20. Both count equally in OOD Macro. The clock includes model reasoning, vision, tools and simulation, and a run can still succeed after its time-weighted credit reaches zero. [Eqs. 1–2](https://arxiv.org/pdf/2612.37516v1#page=6)

{% assign timing = page.figures[2] %}
{% include paper-figure.html figure=timing lang="en" %}

Figure 5 adds Dev back in. Across all 210 episodes, RPent averaged 192.7 seconds and EmbodiedEvo 255.5. By 300 seconds they had completed 67.1% and 60.0% respectively. Eventually EmbodiedEvo reached 70.0% and RPent 68.1%. The authors resampled the 30 families in pairs 10,000 times. The 1.7-point OOD success difference over 180 episodes gave p = 0.739. RPent’s 4.6-point advantage in AT-SR over **210** episodes (47.7 vs 43.1) gave p = 0.095. Neither test establishes a clear winner at the 5% level. The time test uses a different denominator from the 4.2-point gap in the table above. [Table C.2](https://arxiv.org/pdf/2612.37516v1#page=14) · [Table C.6](https://arxiv.org/pdf/2612.37516v1#page=16)

### Six more successes from practice, seven more from retries

On the full suite, subtracting Zero-Shot’s OOD success rate from EmbodiedEvo’s gives a gain of 55.6 percentage points, which the paper calls ΔRSI. How much of that gain comes from practice? The main comparison changes the software and gives it practice at the same time. The authors reran six families on Astra, three per arm configuration, covering all six capability domains. They kept the same 36 held-out cases and included a version of EmbodiedEvo with the practice budget set to zero. The final column averages time over all 42 episodes including six Dev runs, adding up time across attempts. [§5.4](https://arxiv.org/pdf/2612.37516v1#page=8) · [Table D.1](https://arxiv.org/pdf/2612.37516v1#page=17)

| Isaac Sim · six-family panel | Held-out successes | AT-SR(600) on 36 | Mean seconds on 42 |
| --- | ---: | ---: | ---: |
| Zero-Shot | 4/36 (11.1%) | 9.2 | 139.6 |
| EmbodiedEvo, no practice | 16/36 (44.4%) | 19.3 | 369.3 |
| EmbodiedEvo, up to six practice runs | 22/36 (61.1%) | 40.9 | 237.8 |
| Same practice, writable test files | 28/36 (77.8%) | 47.0 | 274.1 |
| Same practice, three attempts per case | 29/36 (80.6%) | 42.6 | 450.9 |

The unpracticed harness already completed twelve more cases than Zero-Shot. Keeping EmbodiedEvo in place and allowing up to six practice runs added six successes out of 36. That is the comparison that isolates the practice budget on this panel. RPent likewise went from 14/36 with empty memory to 23/36 after practice. Increasing EmbodiedEvo’s cap to ten yielded 19/36, with the drop concentrated in D05, the tray carry. The authors put the 95% Wilson intervals for individual rates on this panel at roughly ±15 percentage points. [Appendix D](https://arxiv.org/pdf/2612.37516v1#page=17)

{% assign ablations = page.figures[3] %}
{% include paper-figure.html figure=ablations lang="en" %}

The last two rows each relax a different rule. With writable files, EmbodiedEvo rewrote its skills and lessons in every evaluation episode. In the three-attempt condition it finished seven more cases than under the standard protocol, but the time-weighted score rose by just 1.7 points. The extra attempts nearly doubled mean time. In [ENPIRE’s physical pin-insertion experiment](/paper/briefs/enpire/), a rollout can itself include eight retries. Comparing those results requires checking what each experiment counts as a single opportunity. [Table D.1](https://arxiv.org/pdf/2612.37516v1#page=17)

A final control gives EmbodiedEvo simulator depth and 3D object poses. Its total rises from 22 to 23 held-out successes, yet on D13 it falls from 4/6 to 0/6. One arm must hold a dustpan flush with the table while the other sweeps debris into it. Object coordinates alone leave the question of continued contact unresolved. The authors suggest this explains why extra geometry offered little help there. The experiment leaves the exact failure sequence open. [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12) · [Appendix D](https://arxiv.org/pdf/2612.37516v1#page=17)

## Further Analysis

I would keep the unpracticed harness alongside its frozen successor and report both on the same new layouts, with a separate column for recovery time.

**Limitation (authors).** The two simulated robot transfers leave open whether the same routines work on physical arms. [§6](https://arxiv.org/pdf/2612.37516v1#page=8)

**Proposed check.** On D13, replay matched starts with the two observation settings and record the first gap under the dustpan, debris left on the table and elapsed time to see whether loss of contact accounts for the reversal.

### Related Papers

- [How The Vase Test catches broken lenses even when the station reports a pass](/paper/p/2612.17223/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 여러 번 시도한 끝에 로봇이 수납장에 사과를 넣었다. 문을 여는 방법과 사과의 위치, 실패 후 다시 잡는 요령 가운데 무엇이 다음번에 물건을 꺼낼 때도 도움이 될까?
- **기여.** RUA-Arena는 세 가지 base model을 각각 고정하고 일곱 가지 harness를 비교한다. 시뮬레이션에서 조작 과제군 30개를 연습 조건과 다른 여섯 조건으로 시험했다.
- **Novelty.** 연습 중 고친 코드와 skill, prompt, memory를 동결한다. 평가할 때마다 새 작업 공간에서 rollout 한 번을 허용하고 물리적 타당성을 검사하는 과정은 에이전트에게 숨긴다.
- **검증.** GPT-6.3 Astra에서 처음 보는 조건 180개 중 EmbodiedEvo가 68.9%, RPent가 67.2%를 해결했다. 일찍 끝낸 성공에 더 높은 점수를 주면 RPent가 46.5점으로 EmbodiedEvo의 42.3점을 앞선다.
- **한계.** 두 선두 방법의 차이는 통계적으로 뚜렷하지 않았다. 모사한 탁상 작업만 다뤘고, 공개 지시문 평가에는 세 단계 중 가장 가벼운 표현 변경만 썼다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 목표물이 수납장 안에서 출발한다면

서재 탁자 위에 문이 두 짝 달린 수납장이 있다. 그 앞 녹색 사각형 위에 놓인 빨간 사과를 ARX X5 두 팔로 수납장에 넣어야 한다. D03 과제의 연습 예시를 보자. 첫 시도에서는 걸쇠에 부딪히고, 두 번째에는 잡았던 문을 놓친다. 뒤이은 시도에서 사과가 안에 들어간다. 저자들은 Figure 2에서 이 장면으로 연습 과정을 설명한다. 어느 에이전트의 몇 번째 실행에서 이런 실패가 났는지 추적할 수 있는 개별 실행 기록은 제시하지 않았다. [Fig. 2](https://arxiv.org/pdf/2612.37516v1#page=3) · [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12)

Robot-use agent는 vision-language model에 **harness**를 붙여 로봇을 움직인다. Harness는 관측을 받아 도구를 호출하고 제어 코드를 실행하며 다음 시도에 무엇을 남길지 정하는 소프트웨어다. 1단계 연습 내내 모델 가중치는 고정한다. Rollout이 끝날 때마다 harness는 과제 완료 여부를 이진 신호로 받는다. 실패했다는 한 비트만으로는 걸쇠에 부딪혔는지, 문을 당기다가 접촉을 잃었는지 알기 어렵다. 그래서 실행 기록을 살펴본 뒤 문을 당기는 함수를 고치거나 두 팔이 움직일 시점을 맞추라는 메모를 남길 수 있다. 다음 시도에는 그 수정이 반영된다. [§1](https://arxiv.org/pdf/2612.37516v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.37516v1#page=3)

사과를 한 번 넣으면 그 시도는 통과한다. 연습을 일찍 끝내려면 같은 과제군에서 서로 다른 개발용 seed 두 개를 통과해야 한다. 이 조건을 못 채우면 여전히 문을 놓치더라도 여섯 번에서 연습을 끝낸다. 저자들은 두 seed를 통과한 과제군의 비율을 **mastery**라고 부른다. Astra에서 RPent와 EmbodiedEvo의 mastery는 모두 80%였다. 과제군당 실제로 쓴 연습 기회는 각각 평균 3.03회와 3.33회였다. 결과표의 Dev 성공률은 연습을 마치고 따로 실행해 구한다. [§4.2](https://arxiv.org/pdf/2612.37516v1#page=5) · [Table C.5](https://arxiv.org/pdf/2612.37516v1#page=16)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="ko" %}

### 연습을 끝내고 무엇을 가져갈 수 있나

평가자는 연습에서 저장한 파일의 SHA-256 해시를 기록하고 파일을 읽기 전용으로 연결한다. 2단계에서는 매 episode를 새 작업 공간에서 시작하고 끝날 때마다 해시가 같은지 확인한다. 에이전트는 Python을 실행하고 gripper를 움직인 뒤 카메라를 다시 볼 수 있다. 다만 문을 여는 함수를 고쳐 다음 시험에 넘기거나, 실행 도중 채점기에 지금 점수를 물어볼 수는 없다. 비교 기준인 Zero-Shot은 연습을 통째로 건너뛰며 시도 사이에 상태를 남기지 않는다. [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

무엇을 저장해 두는지는 여섯 방법마다 다르다. RPent는 실패에서 회복할 때 과거 실행 경험을 검색한다. EmbodiedEvo는 skill과 실패에서 얻은 교훈을 남긴다. ENPIRE는 policy를 고친 뒤 기존 동작까지 망가뜨렸는지 확인한다. ASPIRE는 모듈별 skill을 검증하고 RoboRSI는 skill을 트리로 조직한다. SEEK는 절차와 규칙을 보존한다. 새 장면에서 첫 동작을 고를 때부터 이 차이가 중요해진다. 예를 들어 사과를 잡았던 좌표는 쓸모가 없어져도 경첩을 따라 문을 당기는 절차는 여전히 도움이 될 수 있다. [§4.1](https://arxiv.org/pdf/2612.37516v1#page=5) · [Table B.1](https://arxiv.org/pdf/2612.37516v1#page=13)

D03의 **Object** 조건에서는 사과 대신 아보카도를 수납장 안에 넣는다. **Task Rule** 조건에서는 수납장 안에 있는 약 상자를 꺼내야 한다. 문을 완벽히 열었더라도 그다음에 예전 사과 자리로 손을 뻗으면 목표물에서 멀어진다. 옮기는 방향이 뒤집히고 그림에 나온 물건도 바뀐다. 따라서 규칙을 바꾼 열의 점수만으로 지시문 속 동사 하나를 바꾼 효과를 분리하기는 어렵다. 그림은 이렇게 시험 조건을 보여 주며 D03만의 성공률은 따로 보고하지 않는다. [Fig. 3](https://arxiv.org/pdf/2612.37516v1#page=4)

나머지 조건에서는 수납장을 현대식 주방으로 옮기거나 지시문을 다시 쓰거나 두 팔을 I2RT YAM으로 교체한다. 마지막 조건에서는 다섯 변화를 한꺼번에 적용한다. **Instruction**에서 실제 채점한 30개는 모두 같은 뜻을 직접 풀어 쓴 문장이다. 목표 위주로 다시 쓴 28개와 대상을 간접적으로 가리킨 23개는 비공개 평가용으로 남겼다. [RoboRSIBench에서 계산대 스캔을 연습하고 매대에서 시험하는 방식](/paper/p/2612.25122/)은 어떤 선행 과제를 연습할 수 있는지 그래프로 정한다. 여기서는 같은 과제군의 연습 환경에서 출발해 여섯 변형으로 옮겨 간다. [§3.2](https://arxiv.org/pdf/2612.37516v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

### 에이전트가 보는 장면과 채점기가 보는 궤적

모든 실행은 강체 접촉과 관절 한계를 모사하는 NVIDIA Isaac Sim에서 이뤄졌다. 저자들은 먼저 배치한 물체가 안정될 때까지 기다리며 서로 파고들거나 저절로 움직이는지 검사했다. 이어 미리 짠 제어 프로그램으로 해당 로봇이 목표 상태에 도달할 수 있는지 확인했다. 단팔 15개 과제군은 7자유도 Franka Panda로 연습하고 로봇을 바꾸는 조건에서 6자유도 UR5e를 쓴다. 양팔 15개 과제군에서는 팔당 6자유도인 X5 두 대에서 YAM 두 대로 옮긴다. 공통 인터페이스는 6-DoF end-effector 목표 자세, gripper 폭, impedance gain과 뒤로 물러나는 명령을 받는다. 로봇마다 다른 관절 명령은 인터페이스가 inverse kinematics로 풀고 접촉할 때의 유연성은 impedance control로 조절한다. 다른 로봇으로 옮겨 얻은 성적에는 이 변환이 제공하는 도움도 들어간다. [§3.3](https://arxiv.org/pdf/2612.37516v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

논문의 ‘RGB-only’는 시각 정보의 출처를 뜻한다. Harness가 받는 정보에는 640 × 480 정면 RGB 영상, 손목 RGB 영상과 카메라별 보정값, 관절 상태, 언어 지시가 있다. 필요한 과제에는 참조 이미지도 준다. 촉각 입력은 쓰지 않는다. Simulator가 아는 depth와 물체별 mask, 물체 pose는 숨기지만 RPent는 허용된 영상에서 Depth Anything 3로 깊이를 추정하고 SAM 3.1로 물체를 분리할 수 있다. ENPIRE와 ASPIRE, RoboRSI는 GraspGenX에 파지 후보도 요청할 수 있다. SEEK는 SAM을 쓰고 EmbodiedEvo와 Zero-Shot은 보정값이 있는 영상을 직접 처리한다. 각 방법이 이런 도구를 돌린 시간도 실행 시간에 포함한다. [Table B.1과 Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

2단계에서는 end-effector 동작을 최대 35 step까지 허용한다. 실제 경과 시간의 상한은 Astra에서 720초, Gemini 4 Neon에서 1,080초다. 별도 프로세스가 최종 상태로 목표 달성 여부를 확인하고 거기까지 간 궤적도 검사한다. 예를 들어 뚜껑이 걸쇠를 뚫고 지나가도 마지막 위치만 보면 목표에 도달할 수 있다. Astra와 Neon을 합쳐 마지막 상태가 통과한 1,271회 중 궤적 검사에서 96회가 탈락했고 1,175회가 남았다. 연속 감시 체계를 도입하기 전에 실행한 GPT-6-Luna의 통과 사례 13회는 사후에 점검했다. [Table C.3](https://arxiv.org/pdf/2612.37516v1#page=15) · [Table C.5](https://arxiv.org/pdf/2612.37516v1#page=16)

## 벤치마크에서 드러난 차이

### 실제로 몇 번을 성공했나

저자들은 실내 공간 여덟 곳에서 총 539개 사례를 검증했다. 본 평가에서는 과제군과 조건의 조합마다 대표 사례 하나를 고르고 reasoning effort를 medium으로 맞춘 뒤 fast decoding을 껐다. 따라서 harness와 모델 한 조합당 Dev 30회, 연습 분포를 벗어난 out-of-distribution(OOD) 180회를 실행한다. 일곱 harness와 세 모델을 곱하면 총 4,410회다. 나머지는 연습에 쓰는 추가 Dev 배치 51개와 비공개로 남겨 둔 OOD 사례 278개다. S08과 D07에는 Dev 배치가 하나뿐이라 연습과 Dev 평가에서 같은 배치를 쓴다. 채점에 쓴 OOD 사례는 모두 연습 배치와 분리했다. [§4.2](https://arxiv.org/pdf/2612.37516v1#page=5) · [Appendix B](https://arxiv.org/pdf/2612.37516v1#page=13)

변화 한 종류마다 30번을 실행해 각각 성공과 실패를 기록한다. 여섯 조건의 성공률을 같은 비중으로 평균한 **OOD Macro**는 이 설계에서 180회 중 성공한 비율과 같다. 따로 보고하는 **OOD Score**는 일부 하위 목표만 달성해도 점수를 준다. 아래 성공 횟수는 [Table 2](https://arxiv.org/pdf/2612.37516v1#page=6)의 비율과 분모로 환산했다. 마지막 열은 같은 180회에 소요 시간을 반영한 100점 만점의 점수다.

| Isaac Sim · GPT-6.3 Astra | 동결 후 Dev | OOD 성공 | OOD Macro | AT-SR(600) |
| --- | ---: | ---: | ---: | ---: |
| Zero-Shot | 4/30 | 24/180 | 13.3% | 10.9 |
| EmbodiedEvo | 23/30 | 124/180 | 68.9% | 42.3 |
| RPent | 22/30 | 121/180 | 67.2% | 46.5 |
| ENPIRE | 19/30 | 102/180 | 56.7% | 36.2 |
| RoboRSI | 19/30 | 90/180 | 50.0% | 8.5 |
| ASPIRE | 12/30 | 67/180 | 37.2% | 21.6 |
| SEEK | 10/30 | 37/180 | 20.6% | 15.8 |

EmbodiedEvo의 124회 성공을 풀어 보면 장면 변경 25회, 물체 교체 19회, 규칙 변경 17회, 지시문 변경 23회, 로봇 교체 22회, 다섯 변화를 합친 조건 18회다. 팔 수로 묶으면 단팔은 90회 중 53회, 양팔은 90회 중 71회였다. 접촉을 유지하며 힘에 순응해야 하는 과제군과 운반 과제군은 모두 양팔에 속한다. 따라서 양팔과 단팔 사이의 격차에는 일의 종류와 팔 수의 효과가 섞여 있다. [§5.2](https://arxiv.org/pdf/2612.37516v1#page=7) · [Table C.1](https://arxiv.org/pdf/2612.37516v1#page=14) · [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12)

Neon에서는 Zero-Shot의 OOD 성공률이 24.4%였고 ENPIRE가 48.3%로 가장 높았다. 다음은 RoboRSI 46.1%, EmbodiedEvo 43.3%였다. 저자들은 EmbodiedEvo가 저장한 파일을 열어 봤다. Neon에서는 과제군당 평균 약 720줄이었고 특정 좌표가 코드에 자주 등장했다. Astra에서는 약 172줄이었고 고정 좌표를 찾지 못했다. 연습한 배치에 코드가 묶일 수 있는 이유를 짐작하게 하는 관찰이다. 코드 길이나 고정 좌표 사용 여부를 따로 조작한 실험은 없었다. Luna에서는 가장 높은 OOD 성공률도 2.2%에 그쳤다. [Table 2](https://arxiv.org/pdf/2612.37516v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.37516v1#page=16)

### 시간에 따라 선두가 바뀌는 이유

AT-SR(600)은 실패에 0점을 준다. 성공하면 600초 중 끝났을 때 남아 있던 시간의 비율에 100을 곱하고 최저점을 0으로 둔다. 이 값을 비교 대상에 속한 모든 episode에 걸쳐 평균한다. 예를 들어 180초에 마치면 70점, 480초에 마치면 20점이다. OOD Macro에서는 두 경우 모두 성공 한 건으로 센다. 모델의 추론과 시각 처리, 도구 호출, 시뮬레이션에 든 시간을 모두 센다. 시간 가중 점수가 0이 된 뒤에도 실제 실행 상한에 닿기 전까지는 과제를 완수할 수 있다. [Eqs. 1–2](https://arxiv.org/pdf/2612.37516v1#page=6)

{% assign timing = page.figures[2] %}
{% include paper-figure.html figure=timing lang="ko" %}

Figure 5에서는 Dev까지 다시 포함한다. 전체 210회에서 RPent는 평균 192.7초, EmbodiedEvo는 255.5초를 썼다. 300초 안에 완수한 비율은 각각 67.1%와 60.0%였다. 끝까지 기다리면 EmbodiedEvo가 70.0%, RPent가 68.1%에 도달했다. 저자들은 두 방법의 결과를 과제군별로 짝지어 30개 과제군을 10,000번 복원 추출했다. OOD 180회에서 벌어진 1.7%p의 성공률 격차는 p = 0.739였다. **210회** 전체에서 RPent가 AT-SR로 4.6점 앞선 차이(47.7점 대 43.1점)는 p = 0.095였다. 둘 다 5% 유의수준에서 우열을 확정하기 어렵다. 이 시간 점수 검정과 위 표의 4.2점 차이는 분모가 다르다. [Table C.2](https://arxiv.org/pdf/2612.37516v1#page=14) · [Table C.6](https://arxiv.org/pdf/2612.37516v1#page=16)

### 연습으로 여섯 건, 재시도로 일곱 건 더 성공했다

본 평가에서 EmbodiedEvo의 OOD 성공률과 Zero-Shot의 OOD 성공률 차이는 55.6%p다. 저자들이 ΔRSI라고 부르는 이 차이 중 얼마가 연습의 효과일까? 두 방법을 비교하면 소프트웨어를 바꾸면서 연습 기회까지 준다. 저자들은 여섯 분야에서 과제군을 하나씩 골라 단팔 세 개, 양팔 세 개를 Astra로 다시 시험했다. 처음 보는 36개 사례를 그대로 두고 연습 횟수만 0으로 설정한 EmbodiedEvo를 추가했다. 아래 마지막 열의 평균 시간은 Dev 여섯 번을 포함한 42회 기준이다. 재시도가 가능하면 여러 시도에 든 시간을 합친다. [§5.4](https://arxiv.org/pdf/2612.37516v1#page=8) · [Table D.1](https://arxiv.org/pdf/2612.37516v1#page=17)

| Isaac Sim · 여섯 과제군 | OOD 성공 | 36회 AT-SR(600) | 42회 평균 시간(초) |
| --- | ---: | ---: | ---: |
| Zero-Shot | 4/36 (11.1%) | 9.2 | 139.6 |
| EmbodiedEvo, 연습 없음 | 16/36 (44.4%) | 19.3 | 369.3 |
| EmbodiedEvo, 최대 여섯 번 연습 | 22/36 (61.1%) | 40.9 | 237.8 |
| 같은 연습 후 평가 중 파일 수정 허용 | 28/36 (77.8%) | 47.0 | 274.1 |
| 같은 연습 후 사례당 세 번 시도 허용 | 29/36 (80.6%) | 42.6 | 450.9 |

연습을 하지 않은 EmbodiedEvo도 Zero-Shot보다 열두 건을 더 풀었다. EmbodiedEvo를 그대로 두고 최대 여섯 번의 연습을 허용하자 36건 중 여섯 건을 더 풀었다. 이 두 번째 비교가 여섯 과제군에서 연습 한도만 바꾼 효과를 보여 준다. RPent도 memory가 비어 있을 때 14/36에서 연습 후 23/36으로 올랐다. EmbodiedEvo의 연습 한도를 열 번까지 늘리자 19/36으로 내려갔으며 하락은 쟁반을 옮기는 D05에 집중됐다. 저자들은 이 규모에서 개별 성공률의 95% Wilson 신뢰구간이 대략 ±15%p에 이른다고 본다. [Appendix D](https://arxiv.org/pdf/2612.37516v1#page=17)

{% assign ablations = page.figures[3] %}
{% include paper-figure.html figure=ablations lang="ko" %}

마지막 두 행은 서로 다른 규칙을 하나씩 완화했다. 파일 수정을 허용하자 EmbodiedEvo는 평가 때마다 skill과 실패에서 얻은 교훈을 다시 썼다. 사례당 세 번까지 시도를 허용한 별도 조건에서는 표준 조건보다 일곱 건을 더 풀었지만 시간 가중 점수는 1.7점 오르는 데 그쳤다. 평균 시간이 거의 두 배로 늘었다. [ENPIRE의 실물 핀 삽입 실험](/paper/briefs/enpire/)에서는 rollout 하나에 재시도가 최대 여덟 번 들어간다. 두 실험의 성적을 비교할 때는 각자 어디까지를 기회 한 번으로 세는지 먼저 확인해야 한다. [Table D.1](https://arxiv.org/pdf/2612.37516v1#page=17)

마지막으로 EmbodiedEvo에 simulator의 depth와 3D 물체 pose를 직접 주면 전체 OOD 성공은 22건에서 23건으로 늘어난다. 그런데 D13에서는 4/6에서 0/6으로 떨어진다. 한 팔로 쓰레받기를 탁자에 밀착시키고 다른 팔로 부스러기를 쓸어 담는 과제다. 물체 좌표만으로는 부스러기를 쓸어 담는 동안 쓰레받기가 탁자에 계속 붙어 있는지 알기 어렵다. 저자들은 이 때문에 추가 기하 정보가 여기서 별 도움이 되지 않았다고 해석한다. 각 시도에서 정확히 어느 순간에 실패했는지는 공개된 결과로 알 수 없다. [Table A.1](https://arxiv.org/pdf/2612.37516v1#page=12) · [Appendix D](https://arxiv.org/pdf/2612.37516v1#page=17)

## 추가 분석

연습한 내용을 새 환경에서 얼마나 재사용하는지 보려면 연습 전 harness와 연습 후 동결한 버전을 같은 새 배치에서 시험하고 실패 후 회복에 걸린 시간을 별도로 기록하는 설계를 가져올 만하다.

**한계(저자).** 로봇을 바꾸는 실험은 시뮬레이션의 두 조합에 한정돼 같은 절차가 실물 로봇에서도 통하는지는 확인하지 못했다. [§6](https://arxiv.org/pdf/2612.37516v1#page=8)

**확인 제안.** D13에서 두 관측 조건의 시작 배치를 짝지은 뒤 쓰레받기 밑에 처음 틈이 생긴 시점과 탁자에 남은 부스러기 양, 소요 시간을 기록하면 접촉이 풀린 것이 성공률 역전을 설명하는지 확인할 수 있다.

### 관련 논문

- [The Vase Test가 작업대의 통과 판정 뒤에 남은 깨진 렌즈를 찾는 방법](/paper/p/2612.17223/)
