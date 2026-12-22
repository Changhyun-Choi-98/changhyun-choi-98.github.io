---
layout: paper-brief
nav_exclude: true
section: paper
title: "Twin-DAgger: Synergizing Digital Twins and Human Corrections for Efficient Robot Manipulation"
description: "Twin-DAgger raised π₀ success from 55% to 85% on real pick-and-place trials. See how the location and timing of six human corrections shaped 100 simulated trajectories."
paper_id: "arxiv:2612.33920"
permalink: /paper/p/2612.33920/
comment_id: "paper-2612.33920"
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Jiahang Li", "Zhirui Zhang", "Kairan Ding", "Fan Fei", "Yunkai Tang", "Jiaming Liu", "Xiao He", "Ziyu Chen", "Gaohao Zhou", "Jieji Ren", "Yandong Guo", "Shanghang Zhang", "Boxin Shi"]
affiliations: ["Peking University", "AI2 Robotics", "Shanghai Jiao Tong University"]
venue: "ECCV 2026 (authors’ project repository)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.33920v1
aliases: ["Twin-DAgger"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.33920v1
  - label: Project repository
    url: https://github.com/LiJiahang617/Twin-DAgger
summary: "Twin-DAgger uses where and when an operator takes over to turn six corrections into 100 simulated trajectories. On a real pick-and-place task, π₀ rose from 55% to 85% success."
summary_ko: "Twin-DAgger는 사람이 개입한 위치와 시점을 기준으로 실물 교정 6건에서 simulation trajectory 100개를 만든다. 실물 pick-and-place에서 π₀의 success rate가 55%에서 85%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.training-recipe, learning.imitation-learning, agent.failure-recovery, issue.distribution-shift, goal.sample-efficiency, goal.success-improvement, goal.robustness]
featured_tags: [learning.imitation-learning, agent.failure-recovery, transfer.real-to-sim, goal.sample-efficiency, metric.real-robot-success-rate]
conditions:
  - label: "RealMan RM-75-6FB · Quest 3 demonstrations and 60 monitored pick-and-place rollouts in six regions"
    source: "§§3.1, 4.1–4.3, Eq. 1, Appendices A.1 and A.4, Figs. S1–S2"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.pick-and-place, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, collectionmethod.policy-rollouts, resourcerole.training-source, dataunit.trajectory, alignment.time-synchronized, annotation.action-label, annotation.object-pose, annotation.success-label, cameraview.multi-view, execution.asynchronous-inference, execution.action-chunking, metric.sample-count, exposure.out-of-distribution]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, cameraview.egocentric, site.wrist, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
  - label: "ManiSkill 3 · replay, intervention timing, regional quotas and feasibility checks"
    source: "§§3.1–3.3, Eqs. 2–6, Appendices A.2–A.4, Fig. S3"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.maniskill3, transfer.real-to-sim, datasource.simulation-data, datasource.synthetic-data, resourcerole.training-source, collectionmethod.synthetic-generation, dataunit.trajectory, object.rigid-object, dataquality.coverage, dataquality.diversity, metric.sample-count]
  - label: "Twin-DAgger · RoboCOIN ACT · physical pick-and-place after post-training on 100 original and 100 synthetic trajectories"
    source: "§§4.1–4.3, Table 1, Fig. 3, Appendix B.3"
    base_model: modelname.act
    tags: [methodrole.proposed-method, trainstage.post-training, transfer.sim-to-real, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.grasping, task.pick-and-place, action.joint-position, action.gripper-command, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Twin-DAgger · OpenPI π₀ · physical pick-and-place after post-training on 100 original and 100 synthetic trajectories"
    source: "§§4.1–4.3, Table 1, Fig. S5"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, trainstage.post-training, transfer.sim-to-real, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, task.grasping, task.pick-and-place, action.joint-position, action.gripper-command, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Pick-and-place · base policies, extra VR demonstrations and conventional DAgger"
    source: "§4.3, Table 1, Fig. 3, Appendix B.3, Fig. S5"
    tags: [methodrole.baseline, modelname.act, modelname.pi0, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, datasource.real-world-data, collectionmethod.teleoperation, dataquality.data-scaling, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Pick-and-place · Real2Render2Real reimplementation with 100 or 500 simulated trajectories and no real corrections"
    source: "§4.3, Table 1, Fig. 4"
    tags: [methodrole.baseline, modelname.act, modelname.pi0, evalenv.real-robot, armcount.single-arm, eef.parallel-gripper, task.pick-and-place, transfer.sim-to-real, datasource.synthetic-data, dataquality.data-scaling, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Pick-and-place · omit spatial or temporal targeting at six corrections and 100 synthetic trajectories"
    source: "Table 1, §4.4"
    tags: [methodrole.ablation, modelname.act, modelname.pi0, evalenv.real-robot, task.pick-and-place, probe.controlled-ablation, ablation.data-matched, metric.success-rate]
  - label: "ACT · concentration and perturbation sweeps on physical pick-and-place"
    source: "§4.4, Fig. 5"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, task.pick-and-place, probe.controlled-ablation, metric.success-rate]
  - label: "Unseen red lighting · base policies and Twin-DAgger"
    source: "Appendix B.2, Table S1, Fig. S4"
    tags: [modelname.act, modelname.pi0, evalenv.real-robot, task.pick-and-place, robust.visual-shift, exposure.zero-shot, probe.stress-test, metric.success-rate]
  - label: "ACT · different physical gripper surfaces with and without simulated friction randomization"
    source: "Appendix B.2, p. 24"
    tags: [methodrole.ablation, modelname.act, evalenv.real-robot, eef.parallel-gripper, transfer.sim-to-real, probe.stress-test, metric.success-rate]
  - label: "Twin-DAgger · hexagonal peg with 3 mm tolerance and two-object categorical sorting"
    source: "Appendix C, Fig. S6, Tables S2–S3"
    tags: [methodrole.proposed-method, modelname.act, modelname.pi0, trainstage.post-training, evalenv.real-robot, task.insertion, taskname.peg-in-hole, topic.contact-rich-manipulation, object.tight-tolerance, task.pick-and-place, scenario.long-horizon, scenario.multi-stage, evalcoverage.multi-task-evaluation, transfer.sim-to-real, metric.success-rate]
  - label: "Peg-in-Hole and Categorical-Sorting · base policies, VR teleoperation, DAgger and Real2Render2Real"
    source: "Appendix C, Tables S2–S3"
    tags: [methodrole.baseline, modelname.act, modelname.pi0, evalenv.real-robot, task.insertion, taskname.peg-in-hole, task.pick-and-place, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2612.33920/images/figure-2.png
    alt:
      en: "Training loop with real interventions at lower left, a reconstructed scene at lower right and two ways to vary the replay."
      ko: "왼쪽 아래의 실물 교정에서 오른쪽 아래의 장면 복원과 두 가지 replay 변형을 거쳐 학습으로 돌아가는 과정."
    caption:
      en: "Follow a correction from the robot to the digital twin. The grid determines how many examples to make and the triangular curve determines when to move the gripper farthest from its recorded path."
      ko: "실물에서 얻은 교정이 digital twin으로 넘어간다. 격자는 구역마다 만들 표본 수를 정하고 삼각형 곡선은 gripper를 원래 경로에서 가장 멀리 옮길 시점을 정한다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.33920v1#page=6
  - image: /paper/p/2612.33920/images/figure-s2.jpg
    alt:
      en: "Two sequences of the arm grasping a banana and carrying it to a white bowl, each shown from three views."
      ko: "팔이 바나나를 집어 흰 그릇으로 옮기는 두 시행을 각각 세 시점에서 보여 준다."
    caption:
      en: "Read left to right. The upper sequence includes an operator correction. In the lower one the updated policy handles the same placement on its own."
      ko: "왼쪽에서 오른쪽으로 읽는다. 위쪽은 사람이 개입해 마친 시행이고 아래쪽은 학습을 마친 policy가 같은 배치에서 스스로 옮긴 시행이다."
    locator: "Fig. S2"
    source: https://arxiv.org/pdf/2612.33920v1#page=21
  - image: /paper/p/2612.33920/images/figure-4.png
    alt:
      en: "Six regional success rates for the base policy, two Real2Render2Real budgets and Twin-DAgger."
      ko: "Base policy와 두 가지 Real2Render2Real 예산, Twin-DAgger의 여섯 구역별 success rate."
    caption:
      en: "The upper-right cell stays at 0.2 even with 500 Real2Render2Real trajectories. It reaches 0.6 with Twin-DAgger. Compare the middle-left cell, where the ordering reverses."
      ko: "오른쪽 위는 Real2Render2Real trajectory를 500개까지 늘려도 0.2이고 Twin-DAgger에서는 0.6이다. 왼쪽 가운데에서는 두 방식의 순서가 바뀐다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.33920v1#page=13
---

## At a Glance

- **Problem.** A robot can miss the same grasp repeatedly while a simulator keeps producing examples of easy grasps.
- **Contribution.** Twin-DAgger turns six real corrections into 100 simulated trajectories for post-training.
- **Novelty.** Regional failure rates set the sample counts. The instant a person takes control determines where to bend each path.
- **Evidence.** On physical pick-and-place, π₀ reached 85.0% success, compared with 68.3% without regional allocation and 76.7% without the extra bend.
- **Limitation.** An operator still monitors exploration. The six corrections count only those used for synthesis. Monitoring time remains unknown.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why a banana in the bowl can count as a failure

Watch the white bowl in [Figure S1](https://arxiv.org/pdf/2612.33920v1#page=20). With the banana near the middle of the mat, the gripper closes around it, lifts it and carries it across to the bowl. Move the banana to the right in the external view and the base policy reaches down but leaves it on the mat. In the top sequence below, a person helps the robot finish this harder placement. The banana reaches the bowl. The policy gets a failure on its record. [Appendix B.1](https://arxiv.org/pdf/2612.33920v1#page=22)

The two judgments answer different questions. Could the robot finish on its own within 2,000 steps? Any intervention rules out a success. Is there a path from the position where it went wrong to a successful placement? Now the operator has supplied one. Dataset Aggregation (DAgger) trains a policy on corrections made in states the policy itself visits. Twin-DAgger uses both judgments to decide which variations of a correction to practice. [§3.1](https://arxiv.org/pdf/2612.33920v1#page=6) · [Scoring, §4.3](https://arxiv.org/pdf/2612.33920v1#page=12)

{% assign recovery = page.figures[1] %}{% include paper-figure.html figure=recovery lang="en" %}

The authors first train on 100 demonstrations collected with a Meta Quest 3. A seven-axis RealMan RM-75-6FB carries a one-axis Inspire EG2-4C2 parallel gripper. An external RealSense D435 sees the workspace and a wrist D405 sees the approach. Collection synchronizes both 640 × 480 views with joint states and end-effector poses at 30 Hz. The supplemental sequence includes a third view for illustration. [Hardware, §4.1](https://arxiv.org/pdf/2612.33920v1#page=10)

During exploration the operator takes over through VR when failure looks imminent and returns control once the robot can continue. Each replay record pairs the joint angles at each step with a bit indicating who was in control. FoundationPose estimates the initial object position and orientation. The bit changes from zero to one at takeover and back to zero at handback. Most records contain one such interval. The appendix does not identify the exact takeover frame in the banana sequence. [Eqs. 1–2](https://arxiv.org/pdf/2612.33920v1#page=7) · [Appendix A.1](https://arxiv.org/pdf/2612.33920v1#page=19)

### How many new approaches should start on the right?

The authors divide a 50 × 32 cm rectangle into three rows and two columns. Ten random placements per cell give 60 monitored trials. They select one corrected trajectory from each cell. So all six regions contribute a seed, even though the number of synthetic examples each seed produces can differ sharply. [§4.3](https://arxiv.org/pdf/2612.33920v1#page=12) · [Appendix A.4](https://arxiv.org/pdf/2612.33920v1#page=22)

For a cell with autonomous success fraction S, the weight is (1 − S)⁵. Divide by the sum of all six weights, multiply by the trajectory budget and round down. For example, cells with two and five successes in ten attempts have failure fractions of 0.8 and 0.5. The first gets about 10.5 times the weight of the second before rounding. The authors leave the distribution of leftover slots unspecified. [Eq. 6](https://arxiv.org/pdf/2612.33920v1#page=10)

### Bending the approach without losing the recovery

The team builds a digital twin in ManiSkill 3 using the robot description and scanned meshes of the objects and surroundings. For each new sample it moves the banana to another pose in the selected region and adjusts the recorded path to follow it. This gives a reference motion for the new placement. The intervention flag then determines how that motion changes. [Replay, §3.1](https://arxiv.org/pdf/2612.33920v1#page=7) · [Fig. S3](https://arxiv.org/pdf/2612.33920v1#page=22)

1. Sample a Gaussian offset in gripper position and orientation at takeover. The idea is to reach nearby poses from which a similar correction might still work.
2. Starting at the previous handback or the first frame, increase the offset weight linearly from zero to one. The extra displacement peaks when the operator takes over and falls back to zero when control returns to the policy. Position uses linear interpolation and orientation uses spherical linear interpolation. The endpoint therefore still fits the new banana placement. [Eqs. 3–5](https://arxiv.org/pdf/2612.33920v1#page=8)
3. Use Pinocchio to solve inverse kinematics at each frame, starting from the previous joint solution. Replay the commands and keep the sample only if it passes collision checks and completes the task. The simulator can also vary lighting, background, distractors and the external viewpoint. [Appendices A.2–A.3](https://arxiv.org/pdf/2612.33920v1#page=21)

For post-training, the 100 accepted trajectories join the 100 original demonstrations. Both RoboCOIN ACT and OpenPI π₀ learn to predict 50 steps of joint increments and absolute gripper positions. The intervention bit guides data generation. The paper gives neither a new loss for predicting that bit nor the units of the joint commands. ACT trains for 100,000 steps with batch size 64 and π₀ for 50,000 with batch size 32. [Training, §4.1](https://arxiv.org/pdf/2612.33920v1#page=11)

During DAgger collection an inference thread queries the policy while a second thread executes buffered actions at 30 Hz. The system discards as many leading actions as elapsed control intervals, rounding up. For an illustrative 80 ms delay, that removes three of 50 actions. The next query depends on the remaining actions and measured latency. An empty buffer holds the last action. The authors report hold rates below 2%. In the lower sequence of Figure S2, the updated policy completes the previously failed placement by itself. [§4.2](https://arxiv.org/pdf/2612.33920v1#page=11) · [Appendix B.1](https://arxiv.org/pdf/2612.33920v1#page=22)

## Evidence

### What remains when the data counts match?

The authors report mean success across the six regions on the physical arm. The 60 trials above describe exploration. Section 4.3 does not separately state how many fresh trials went into each final row. The authors reimplemented Real2Render2Real (R2R2R) object-based warping in the same simulator. All rows start with 100 real demonstrations. [Table 1](https://arxiv.org/pdf/2612.33920v1#page=12)

| Real pick-and-place | Corrections used | Synthetic trajectories | ACT | π₀ |
| --- | ---: | ---: | ---: | ---: |
| Base | 0 | 0 | 30.0% | 55.0% |
| R2R2R | 0 | 100 | 33.0% | 55.0% |
| R2R2R | 0 | 500 | 45.0% | 43.3% |
| Without regional allocation | 6 | 100 | 46.7% | 68.3% |
| Without intervention timing | 6 | 100 | 48.3% | 76.7% |
| Twin-DAgger | 6 | 100 | 55.0% | 85.0% |

At 100 synthetic trajectories the difference from R2R2R is 22 percentage points for ACT and 30 for π₀. That comparison changes both the source of the trajectories and how they are varied. The last three rows hold both counts fixed. With six corrections and 100 synthetic trajectories, restoring regional allocation raised π₀ success from 68.3% to 85.0%, while restoring intervention timing raised it from 76.7% to 85.0%. Each comparison keeps the other component active. Adding the two differences would count overlapping evidence. [§4.4](https://arxiv.org/pdf/2612.33920v1#page=14)

{% assign regions = page.figures[2] %}{% include paper-figure.html figure=regions lang="en" %}

The upper-right cell rises from 20% to 60% with Twin-DAgger. The middle-left stays at 50%, where R2R2R reaches 70% at either budget. The six displayed values for R2R2R at 500 average 50% by my calculation. Figure 4 leaves the policy unnamed, and Table 1 reports 45.0% for ACT. I use the figure for spatial comparisons and the table for policy averages. [Fig. 4](https://arxiv.org/pdf/2612.33920v1#page=13)

Concentrating more aggressively also has a cost. Raising the exponent from five to ten reduced ACT success from 55.0% to 38.3%. Increasing the perturbation scale from one to five separately reduced it to 40.0%. [Fig. 5](https://arxiv.org/pdf/2612.33920v1#page=14)

### How much operator work did six corrections save?

Section 4.1 describes collecting 50 corrections per task. The authors use six as seeds for synthesis. For ACT, conventional DAgger reached 51.7% with 40 corrections and 56.7% with 50. Twin-DAgger reached 55.0%. The paper's 15% ratio uses six divided by 40. Against the point at 56.7%, the ratio is 12%. Neither fraction measures the time spent monitoring rollouts. For π₀, 50 additional full demonstrations gave 61.7% and 50 conventional corrections gave 80.0%, versus 85.0% with Twin-DAgger. [Fig. 3 and §4.3](https://arxiv.org/pdf/2612.33920v1#page=13) · [Fig. S5](https://arxiv.org/pdf/2612.33920v1#page=23)

### Does the advantage survive insertion and sorting?

The appendix gives both synthesis methods six expert trajectories and 100 augmented examples per task. Conventional DAgger uses 50 real corrections. The robot must fit a hexagonal block into a slot with 3 mm tolerance or sort a red block and green cylinder into matching containers in sequence. The tables give percentages without separate evaluation counts. [Fig. S6](https://arxiv.org/pdf/2612.33920v1#page=24) · [Tables S2–S3](https://arxiv.org/pdf/2612.33920v1#page=25)

| Physical task | Policy | Base | Conventional DAgger | R2R2R | Twin-DAgger |
| --- | --- | ---: | ---: | ---: | ---: |
| Peg-in-Hole | ACT | 16.7% | 46.7% | 31.7% | 43.3% |
| Peg-in-Hole | π₀ | 15.0% | 35.0% | 26.7% | 41.7% |
| Categorical-Sorting | ACT | 13.3% | 28.3% | 23.3% | 33.3% |
| Categorical-Sorting | π₀ | 33.3% | 43.3% | 40.0% | 60.0% |

Twin-DAgger beats R2R2R in all four rows. On insertion ACT trails conventional DAgger by 3.4 points while π₀ leads it by 6.7. Each task has its own demonstrations and post-training. These comparisons test whether the training procedure works across tasks.

The authors also changed the physical scene. Under unseen red lighting, base and updated success rates were 0% and 26.7% for ACT, 36.7% and 70.0% for π₀. With different gripper surface materials, ACT reached 3.3% at baseline, 15.0% after augmentation and 20.0% when the simulator also varied friction and the team adjusted gripper commands. [Appendix B.2](https://arxiv.org/pdf/2612.33920v1#page=23)

## Further Analysis

Recording the instant control changes hands gives a data generator a useful target even when a successful recovery hides the original error.

**Limitation (authors).** Rigid objects are easier to replay than cloth, and a correction arriving after a fragile object breaks cannot rescue it. [§5](https://arxiv.org/pdf/2612.33920v1#page=15)

**Proposed check.** Keep the same six trajectories, cell quotas and perturbation sizes, then shift the recorded takeover times earlier or later. Compare success on fresh placements to see how much the method depends on the operator's reaction time.

### Related Papers

- [How Dex-DAgger uses a compliant glove to return control gradually during a correction](/paper/p/2612.10550/)
- [How Code as DAgger programs both the simulated mistake and its recovery](/paper/p/2612.10332/)
- [How CALM learns from the outcome of an entire attempt without an intervention timestamp](/paper/p/2612.30370/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇은 특정 위치에서 번번이 물체를 놓치는데 simulator에서는 이미 잘하는 grasp 사례만 계속 늘어날 수 있다.
- **기여.** Twin-DAgger는 실물에서 사람이 교정한 trajectory 6개로 post-training에 쓸 simulation trajectory 100개를 만든다.
- **Novelty.** 구역별 실패율로 각 구역에 배정할 표본 수를 정하고, 사람이 제어권을 넘겨받은 시점에 경로를 가장 크게 변형한다.
- **검증.** 실물 pick-and-place에서 π₀의 success rate는 구역별 배분을 빼면 68.3%, 개입 시점에 맞춘 변형을 빼면 76.7%, 둘 다 쓰면 85.0%였다.
- **한계.** 사람이 탐색 과정을 계속 지켜봐야 한다. 교정 6건은 합성에 사용한 개수이고 감시에 걸린 시간은 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 바나나가 그릇에 들어갔는데 왜 실패일까

[Figure S1](https://arxiv.org/pdf/2612.33920v1#page=20)에서 흰 그릇을 따라가 보자. 바나나가 매트 중앙에 가까이 있을 때는 gripper가 바나나를 집어 올려 그릇까지 옮긴다. 외부 카메라에서 볼 때 바나나가 오른쪽으로 옮겨지면 base policy가 팔을 뻗어 내리지만 바나나는 매트에 남는다. 아래 그림의 위쪽 시퀀스에서는 같은 어려운 배치에서 사람이 도와 바나나를 그릇에 넣는다. 이때도 policy의 기록에는 실패로 남는다. [부록 B.1](https://arxiv.org/pdf/2612.33920v1#page=22)

두 가지 질문을 구분하면 이유가 보인다. 로봇이 2,000 step 안에 혼자 끝냈는가? 사람이 한 번이라도 개입하면 이 기준을 통과하지 못한다. 그렇다면 로봇이 잘못 접근한 위치에서 출발해 바나나를 그릇에 넣는 경로가 있는가? 사람이 방금 그 경로를 하나 보여 줬다. Dataset Aggregation(DAgger)은 policy를 직접 실행해 도달한 상태에서 사람이 동작을 교정하고 이를 다시 학습에 쓰는 방법이다. Twin-DAgger는 두 질문의 답을 모두 활용해 어떤 교정 동작을 얼마나 더 연습할지 정한다. [§3.1](https://arxiv.org/pdf/2612.33920v1#page=6) · [채점 기준 §4.3](https://arxiv.org/pdf/2612.33920v1#page=12)

{% assign recovery = page.figures[1] %}{% include paper-figure.html figure=recovery lang="ko" %}

연구진은 먼저 Meta Quest 3로 수집한 시연 100개로 base policy를 학습한다. 7자유도 RealMan RM-75-6FB 팔에 1자유도 Inspire EG2-4C2 parallel gripper를 단다. 외부 RealSense D435로 작업대 전체를 보고 손목 D405로는 gripper가 물체에 접근하는 모습을 본다. 두 카메라의 640 × 480 영상과 관절 상태, end-effector pose를 30 Hz로 동기화해 기록한다. 부록에서 실행 과정을 보여 주는 그림에는 관찰용 시점이 하나 더 있다. [장비 구성 §4.1](https://arxiv.org/pdf/2612.33920v1#page=10)

탐색 중 실패가 임박했다고 판단하면 작업자가 VR로 조종을 넘겨받는다. 로봇이 다시 이어서 할 수 있는 상태까지 동작을 고친 뒤 제어권을 돌려준다. 이후 동작을 재생할 때 쓸 기록에는 각 step의 관절각과 그때 누가 조종했는지 나타내는 1비트가 짝을 이룬다. 물체의 초기 위치와 방향은 FoundationPose로 추정한다. 사람이 개입하면 비트가 0에서 1로, policy에 제어를 돌려주면 1에서 0으로 바뀐다. 한 번의 실행에 이런 구간이 여러 개여도 처리할 수 있지만 대부분은 하나였다. 부록은 바나나 장면에서 사람이 조종을 시작한 정확한 frame까지 표시하지는 않는다. [식 1–2](https://arxiv.org/pdf/2612.33920v1#page=7) · [부록 A.1](https://arxiv.org/pdf/2612.33920v1#page=19)

### 오른쪽에 놓인 바나나를 집는 연습은 몇 번이나 할까

팔이 움직이기 편한 50 × 32 cm 직사각형을 3행 2열로 나눈다. 각 칸 안에서 물체를 무작위로 배치해 10회씩, 총 60회 실행하면서 작업자가 지켜본다. 각 칸에서 사람의 교정으로 끝까지 마친 trajectory를 하나씩 골라 합성의 출발점으로 삼는다. 여섯 구역에서 원본은 하나씩 고르지만 각 원본에서 만들어 낼 새 trajectory의 수는 크게 달라질 수 있다. [§4.3](https://arxiv.org/pdf/2612.33920v1#page=12) · [부록 A.4](https://arxiv.org/pdf/2612.33920v1#page=22)

한 구역의 자율 성공 비율이 S라면 가중치는 (1 − S)⁵이다. 그 값을 여섯 구역의 가중치 합으로 나누고 전체 합성 예산을 곱한 다음 소수점 아래를 버린다. 계산 예로 열 번 중 두 번 성공한 구역과 다섯 번 성공한 구역을 비교해 보자. 실패 비율은 각각 0.8과 0.5다. 두 수를 각각 다섯제곱해 나누면 정수로 바꾸기 전 첫 구역의 가중치가 다른 구역의 약 10.5배다. 식에 따라 소수점을 버리고 남은 예산을 어느 구역에 배분하는지는 논문에 명시되지 않았다. [식 6](https://arxiv.org/pdf/2612.33920v1#page=10)

### 접근 경로를 바꾸고 교정이 끝난 자세는 유지하는 방법

ManiSkill 3에 로봇의 URDF와 물체 및 주변 장면을 스캔한 mesh를 불러와 실물 작업대를 재현한 digital twin을 만든다. 새 표본을 만들 때마다 정해진 구역 안에서 바나나의 위치와 방향을 바꾼 뒤, 기록해 둔 경로가 바나나의 새 pose를 따라가도록 조정한다. 이렇게 얻은 경로가 새 배치에서 사용할 기준 동작이다. 이제 사람이 개입했던 구간을 표시한 비트로 이 동작을 한 번 더 바꾼다. [재생 방법 §3.1](https://arxiv.org/pdf/2612.33920v1#page=7) · [Fig. S3](https://arxiv.org/pdf/2612.33920v1#page=22)

1. 사람이 조종을 시작한 순간의 gripper 위치와 방향에 더할 작은 변화를 Gaussian 분포에서 뽑는다. 그때와 조금 다른 자세로 접근했더라도 비슷한 교정으로 만회할 수 있는 주변 상태를 만들어 보려는 것이다.
2. 첫 frame이나 직전 교정이 끝난 시점부터 변화량에 곱할 가중치를 0에서 1까지 선형으로 키운다. 사람이 조종을 넘겨받는 순간 경로가 가장 크게 달라지고, policy에 제어를 돌려줄 때는 추가 변위가 다시 0이 된다. 위치에는 선형 보간을, 회전에는 구면 선형 보간을 쓴다. 따라서 교정이 끝날 때 gripper는 바나나의 새 배치에 맞춰 둔 기준 경로에 복귀한다. [식 3–5](https://arxiv.org/pdf/2612.33920v1#page=8)
3. Pinocchio로 매 frame의 inverse kinematics를 풀어 관절 명령을 구한다. 한 자세를 만드는 관절 조합이 여럿일 수 있어 직전 frame에서 구한 관절각을 초깃값으로 넣는다. 이렇게 얻은 명령을 재생해 충돌 검사를 통과하고 과제까지 마친 표본만 남긴다. 조명과 배경, 주변의 방해 물체, 외부 카메라의 시점도 바꿔 영상을 만들 수 있다. [부록 A.2–A.3](https://arxiv.org/pdf/2612.33920v1#page=21)

검사를 통과한 trajectory 100개와 원래의 시연 100개를 합쳐 post-training에 쓴다. RoboCOIN의 ACT와 OpenPI의 π₀ 모두 앞으로 50 step 동안의 관절각 증분과 gripper의 절대 위치를 예측하도록 학습한다. 개입 비트는 학습 표본을 만드는 데 쓰인다. 논문에는 그 비트를 예측하기 위한 별도 loss나 관절 명령의 구체적인 표기 단위가 제시되지 않았다. ACT는 batch size 64로 10만 step, π₀는 32로 5만 step 학습했다. [학습 조건 §4.1](https://arxiv.org/pdf/2612.33920v1#page=11)

DAgger 데이터를 모을 때는 한 thread가 policy에 다음 action chunk를 요청하고 다른 thread가 버퍼에서 명령을 꺼내 30 Hz로 실행한다. 응답이 오는 동안 지나간 제어 주기 수를 올림한 만큼 chunk 앞부분을 버린다. 예를 들어 응답에 80 ms가 걸렸다고 가정하면 50개 중 앞의 3개를 버린다. 버퍼에 남은 유효 동작 수와 측정한 지연 시간으로 다음 요청 시점을 정한다. 버퍼가 비면 직전 명령을 유지하는데, 저자들이 보고한 이 비율은 2% 미만이다. Figure S2 아래쪽에서는 post-training을 마친 policy가 앞서 실패한 배치에서 스스로 바나나를 그릇에 옮긴다. [§4.2](https://arxiv.org/pdf/2612.33920v1#page=11) · [부록 B.1](https://arxiv.org/pdf/2612.33920v1#page=22)

## 검증 결과

### 교정과 합성 표본 수를 맞춰도 어떤 차이가 남을까

아래 수치는 저자들이 설계한 실물 과제에서 여섯 구역의 success rate를 평균한 값이다. 앞서 언급한 60회는 실패를 탐색한 횟수다. §4.3에 최종 평가의 각 행마다 새로 몇 번씩 실행했는지는 따로 적혀 있지 않다. 연구진은 같은 simulator에서 Real2Render2Real(R2R2R)의 물체 pose에 따른 경로 변형을 다시 구현했다. 모든 조건은 실물 시연 100개에서 출발한다. [Table 1](https://arxiv.org/pdf/2612.33920v1#page=12)

| 실물 pick-and-place | 사용한 교정 수 | 합성 trajectory 수 | ACT | π₀ |
| --- | ---: | ---: | ---: | ---: |
| Base | 0 | 0 | 30.0% | 55.0% |
| R2R2R | 0 | 100 | 33.0% | 55.0% |
| R2R2R | 0 | 500 | 45.0% | 43.3% |
| 구역별 배분 제외 | 6 | 100 | 46.7% | 68.3% |
| 개입 시점에 맞춘 변형 제외 | 6 | 100 | 48.3% | 76.7% |
| Twin-DAgger | 6 | 100 | 55.0% | 85.0% |

합성 표본 100개에서 R2R2R과 Twin-DAgger의 차이는 ACT 22%p, π₀ 30%p다. 이 비교에서는 어떤 원본을 썼는지와 어떻게 변형했는지가 함께 달라진다. 표의 마지막 세 행은 교정과 합성 표본 수를 모두 고정했다. 교정 6건과 합성 trajectory 100개를 썼을 때 구역별 배분을 복원하면 π₀의 성공률이 68.3%에서 85.0%로, 개입 시점에 맞춘 변형을 복원하면 76.7%에서 85.0%로 올랐다. 두 비교 모두 나머지 한 요소를 켜 둔 상태에서 얻은 차이다. 따라서 두 차이를 더해 전체 향상 폭을 설명할 수는 없다. [§4.4](https://arxiv.org/pdf/2612.33920v1#page=14)

{% assign regions = page.figures[2] %}{% include paper-figure.html figure=regions lang="ko" %}

구역별로 보면 Twin-DAgger를 썼을 때 오른쪽 위는 20%에서 60%로 올랐다. 왼쪽 가운데는 50%에 머물렀고 이곳에서는 R2R2R이 두 예산 모두 70%에 도달했다. 필자가 R2R2R 500개 조건의 여섯 칸을 단순 평균하면 50%다. Figure 4는 policy 이름을 명시하지 않았고 Table 1의 ACT 값은 45.0%다. 따라서 그림은 위치별 비교에 쓰고 policy별 평균은 표를 따랐다. [Fig. 4](https://arxiv.org/pdf/2612.33920v1#page=13)

어려운 구역에 더 집중할 때도 대가가 있다. 가중치의 지수를 5에서 10으로 높이면 ACT의 성공률은 55.0%에서 38.3%로 떨어졌다. 별도로 개입 시점의 perturbation scale을 1에서 5로 키웠을 때는 40.0%까지 떨어졌다. [Fig. 5](https://arxiv.org/pdf/2612.33920v1#page=14)

### 교정 6건을 썼을 때 사람의 일은 얼마나 줄었을까

§4.1에 적힌 전체 수집량은 과제당 교정 50건이다. §4.3에서 합성의 출발점으로 쓴 교정은 6건이다. ACT에서 기존 DAgger는 교정 40건으로 51.7%, 50건으로 56.7%를 기록했다. Twin-DAgger는 55.0%로 그 사이에 있다. 논문의 15%는 6을 40으로 나눈 값이다. 성공률 56.7%를 기록한 지점과 비교하면 6을 50으로 나눈 12%다. 두 비율 모두 사람이 실행을 지켜본 시간을 알려 주지는 않는다. π₀에서는 처음부터 끝까지 사람이 조종한 시연 50개를 추가하면 61.7%, 기존 DAgger 교정 50건을 추가하면 80.0%, Twin-DAgger를 쓰면 85.0%였다. [Fig. 3과 §4.3](https://arxiv.org/pdf/2612.33920v1#page=13) · [Fig. S5](https://arxiv.org/pdf/2612.33920v1#page=23)

### 삽입과 분류에서도 차이가 유지될까

부록에서는 두 합성 방법 모두 과제마다 전문가 trajectory 6개를 사용해 증강 후 표본 수를 100개로 맞췄다. 기존 DAgger는 실물 교정 50건을 쓴다. 첫 과제에서는 육각 블록을 모양이 맞는 구멍에 허용 오차 3 mm 안으로 끼워야 한다. 둘째 과제에서는 빨간 블록과 초록 원기둥을 차례대로 각자 색에 맞는 용기에 넣는다. 부록 표에도 각 조건의 평가 시행 수는 따로 기재되지 않았다. [Fig. S6](https://arxiv.org/pdf/2612.33920v1#page=24) · [Tables S2–S3](https://arxiv.org/pdf/2612.33920v1#page=25)

| 실물 과제 | Policy | Base | 기존 DAgger | R2R2R | Twin-DAgger |
| --- | --- | ---: | ---: | ---: | ---: |
| Peg-in-Hole | ACT | 16.7% | 46.7% | 31.7% | 43.3% |
| Peg-in-Hole | π₀ | 15.0% | 35.0% | 26.7% | 41.7% |
| Categorical-Sorting | ACT | 13.3% | 28.3% | 23.3% | 33.3% |
| Categorical-Sorting | π₀ | 33.3% | 43.3% | 40.0% | 60.0% |

네 행 모두 Twin-DAgger가 R2R2R을 앞섰다. 기존 DAgger와 비교하면 삽입에서 ACT는 3.4%p 낮고 π₀는 6.7%p 높았다. 각 과제에 맞는 시연을 수집하고 post-training을 거쳤다는 점에서 이 결과는 서로 다른 과제에 같은 학습 절차를 적용했을 때의 효과를 보여 준다.

연구진은 실물 환경도 바꿔 봤다. 학습 때 보지 못한 붉은 조명에서 base policy와 Twin-DAgger의 성공률은 ACT가 각각 0%와 26.7%, π₀가 36.7%와 70.0%였다. Gripper 끝의 표면 재질을 달리한 실험에서 ACT는 기본 3.3%, 증강 후 15.0%를 기록했다. Simulation에서 마찰계수까지 바꾸고 그에 맞춰 gripper 명령을 조정해 학습했을 때는 20.0%였다. [부록 B.2](https://arxiv.org/pdf/2612.33920v1#page=23)

## 추가 분석

사람이 도와 과제를 끝내면 최종 결과만으로는 로봇이 어디서 막혔는지 알기 어렵다. 제어권을 넘긴 순간을 함께 기록해 두면 어느 시점의 동작을 변형해 새 학습 표본을 만들지 정할 수 있다.

**한계(저자).** 천처럼 쉽게 변형되는 물체는 강체보다 동작을 재현하기 어렵고, 깨지기 쉬운 물체가 이미 부서졌다면 뒤늦게 교정해도 복구할 수 없다. [§5](https://arxiv.org/pdf/2612.33920v1#page=15)

**확인 제안.** 교정 trajectory 6개와 구역별 배정량, 변형 크기를 고정하고 기록된 개입 시점만 앞뒤로 옮겨 학습한 뒤 새 배치에서 성공률을 비교하면 작업자의 반응 시간에 얼마나 민감한지 확인할 수 있다.

### 관련 논문

- [Dex-DAgger가 순응형 장갑으로 교정 중 제어권을 서서히 돌려주는 방법](/paper/p/2612.10550/)
- [Code as DAgger가 simulation에서 실수와 복구 동작을 모두 코드로 만드는 방법](/paper/p/2612.10332/)
- [CALM이 개입 시각 없이 시행 전체의 성공과 실패에서 배우는 방법](/paper/p/2612.30370/)
