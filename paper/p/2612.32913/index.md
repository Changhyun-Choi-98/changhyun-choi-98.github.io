---
layout: paper-brief
nav_exclude: true
section: paper
title: "Train Harder, Transfer Easier: Hidden Force-Regime Coverage in Contact-Rich Bimanual Extraction"
description: "On a real bimanual stopper task, ACT succeeded at 18 N in 37% of trials after longer 12 N pulls and 97% after 18 N training. What changed in the demonstrations?"
paper_id: arxiv:2612.32913
permalink: /paper/p/2612.32913/
comment_id: paper-2612.32913
date: 2026-12-22
published_on: 2026-12-20
language: en
comments: true
authors: ["Hanyang Zhong", "Liman Wang", "Wenting Cao", "Yaochu Jin", "Andy Tyrrell", "Tomohiro Shibata", "Jihong Zhu"]
affiliations: ["University of York", "Friedrich Schiller University Jena", "Westlake University", "Kyushu Institute of Technology"]
venue: "arXiv preprint, 2026"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.32913v1
aliases: ["Train Harder, Transfer Easier", "Hidden Force-Regime Coverage"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.32913v1
  - label: Project
    url: https://force-regime.github.io/Force-Regime/
summary: "Replacing two of 20 easy stopper pulls with high-resistance demonstrations raised ACT’s success on an unseen intermediate resistance from 11.1% to 82.2%. With the same mixture, the robot completed 46.7% of attempts at the highest resistance."
summary_ko: "마개를 쉽게 뽑는 시연 20개 중 두 개를 저항이 큰 시연으로 교체하자, 학습에 없던 중간 저항에서 ACT의 success rate가 11.1%에서 82.2%로 올랐다. 같은 구성에서 가장 높은 저항의 성공률은 46.7%였다."
paper_format: analysis
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.empirical-analysis, contribution.hardware, artifact.evaluation-protocol]
featured_tags: [contribution.empirical-analysis, dataquality.coverage, armcount.bimanual, signal.fingertip-3d-force, modelname.act]
conditions:
  - label: "Programmable stopper · manual pulls and motor-side resistance profiles"
    source: "PDF pp. 2–3, §III-b, Fig. 2 and Table I"
    tags: [embodiment.test-rig, evalenv.physical-test-rig, collectionmethod.instrumented-rig, control.torque-control, dataquality.calibration, statistics.standard-deviation]
    sensors:
      - [site.object-mounted, modality.force-torque, origin.derived, use.reference-measurement, stage.offline-assessment]
  - label: "Four fingertip sensors · calibrating the 12 axes against reference forces"
    source: "PDF p. 2, §III-a and Fig. 1a"
    tags: [dataquality.calibration, metric.rmse, metric.r2]
    sensors:
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.3d-force, origin.measured, stage.offline-assessment]
  - label: "TRLC DK1 · joint-mapping teleoperation · 20 demonstrations per resistance"
    source: "PDF pp. 2–3, §§III–IV, Fig. 1 and Eq. 1"
    tags: [armcount.bimanual, morphology.two-finger, task.grasping, task.pick-and-place, object.sustained-contact, scenario.multi-stage, datasource.real-world-data, datasource.robot-demonstrations, resourcerole.training-source, collectionmethod.teleoperation, dataunit.trajectory, alignment.time-synchronized, cameraview.multi-view, modality.proprioception]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, stage.data-collection]
      - [modality.force-torque, stage.data-collection]
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.3d-force, origin.measured, stage.data-collection]
  - label: "TRLC DK1 · ACT · four training regimes crossed with four test regimes · open-loop within each chunk"
    source: "PDF pp. 3–4, §IV, Eq. 1, Table II and Fig. 3"
    tags: [modelname.act, modelscope.specialist-model, backbone.cnn, backbone.transformer, armcount.bimanual, morphology.two-finger, task.grasping, task.pick-and-place, object.sustained-contact, object.partial-observability, scenario.multi-stage, cameraview.multi-view, modality.proprioception, learning.imitation-learning, traincoverage.single-task-training, evalcoverage.single-task-evaluation, action.joint-position, action.gripper-command, execution.open-loop, execution.action-chunking, evalenv.real-robot, dataquality.transfer-evaluation, dataquality.coverage, issue.distribution-shift, goal.generalization, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.policy-frequency, repro.hyperparameters]
    sensors: &full_input
      - &wrist_rgb [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
      - &global_rgb [modality.rgb, cameraview.external-camera, use.policy-input, stage.training-and-inference]
      - &robot_torque [modality.force-torque, use.policy-input, stage.training-and-inference]
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.3d-force, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Offline analysis · displacement and relative fingertip load during failed and successful pulls"
    source: "PDF pp. 4–6, §§IV-c and V-A, Fig. 4"
    tags: [protocol.offline-evaluation, probe.error-analysis, collectionmethod.policy-rollouts, datasource.real-world-data, modelname.act, armcount.bimanual, object.sustained-contact, statistics.standard-deviation]
    sensors:
      - [modality.touch, modality.force-torque, signal.3d-force, granularity.per-finger, site.fingertip, origin.measured, use.evaluation-only, stage.offline-assessment]
  - label: "TRLC DK1 · ACT · extended pulls and original pulls under the same nominal resistance"
    source: "PDF pp. 4–6, §§IV-c and V-B, Table III"
    tags: [methodrole.ablation, probe.controlled-ablation, armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, learning.imitation-learning, execution.action-chunking, execution.open-loop, object.sustained-contact, object.partial-observability, dataquality.coverage, dataquality.transfer-evaluation, metric.success-rate]
    sensors: *full_input
  - label: "Offline analysis · time under load, peak load and impulse in the demonstrations"
    source: "PDF pp. 4–6, §§IV-c and V-B, Table III"
    tags: [protocol.offline-evaluation, datasource.robot-demonstrations, collectionmethod.teleoperation, armcount.bimanual, dataunit.trajectory, dataquality.coverage, metric.peak-force]
    sensors:
      - [modality.touch, modality.force-torque, site.fingertip, signal.3d-force, granularity.per-finger, origin.measured, stage.offline-assessment]
  - label: "TRLC DK1 · ACT · replacing 6 N demonstrations with 18 N demonstrations at a fixed total of 20"
    source: "PDF pp. 5–6, §V-C and Fig. 5"
    tags: [armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, learning.imitation-learning, execution.action-chunking, execution.open-loop, object.partial-observability, object.sustained-contact, dataquality.coverage, dataquality.transfer-evaluation, goal.generalization, goal.sample-efficiency, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate, metric.sample-count]
    sensors: *full_input
  - label: "TRLC DK1 · ACT · shortening the open-loop action chunk to 50 steps"
    source: "PDF pp. 4 and 7, §V-A and Table IV"
    tags: [modelname.act, methodrole.ablation, probe.controlled-ablation, armcount.bimanual, morphology.two-finger, evalenv.real-robot, execution.action-chunking, execution.open-loop, learning.imitation-learning, metric.success-rate, metric.policy-frequency]
    sensors: *full_input
  - label: "TRLC DK1 · ACT · three overlapping subsets of 15 demonstrations"
    source: "PDF pp. 4–5 and 7, §V-A and Table IV"
    tags: [modelname.act, methodrole.ablation, probe.controlled-ablation, armcount.bimanual, morphology.two-finger, evalenv.real-robot, execution.action-chunking, execution.open-loop, learning.imitation-learning, dataquality.coverage, metric.success-rate, metric.sample-count]
    sensors: *full_input
  - label: "TRLC DK1 · 18 N training · ACT with images and state only"
    source: "PDF p. 7, Table V, row 1"
    tags: [armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, methodrole.baseline, probe.controlled-ablation, modality.proprioception, cameraview.multi-view, ablation.without-force-torque, ablation.without-touch, metric.success-rate]
    sensors: [*wrist_rgb, *global_rgb]
  - label: "TRLC DK1 · 18 N training · ACT with images, state and robot torque"
    source: "PDF p. 7, Table V, row 2"
    tags: [armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, methodrole.ablation, probe.controlled-ablation, modality.proprioception, cameraview.multi-view, ablation.with-force-torque, ablation.without-touch, metric.success-rate]
    sensors: [*wrist_rgb, *global_rgb, *robot_torque]
  - label: "TRLC DK1 · 18 N training · ACT with images, state, robot torque and fingertip force"
    source: "PDF p. 7, Table V, row 3"
    tags: [armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, methodrole.ablation, probe.controlled-ablation, modality.proprioception, cameraview.multi-view, ablation.with-force-torque, ablation.with-touch, metric.success-rate]
    sensors: *full_input
  - label: "Real wine bottle · pressure check with a handheld force gauge"
    source: "PDF pp. 5 and 7, §V-D and Fig. 7"
    tags: [evalenv.physical-test-rig, metric.peak-force]
    sensors:
      - [modality.force-torque, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "TRLC DK1 · ACT · real wine bottle under atmospheric and negative pressure"
    source: "PDF pp. 5–8, §V-D and Figs. 6 and 8"
    tags: [armcount.bimanual, morphology.two-finger, evalenv.real-robot, modelname.act, learning.imitation-learning, object.sustained-contact, object.partial-observability, action.joint-position, action.gripper-command, execution.action-chunking, execution.open-loop, dataquality.transfer-evaluation, metric.success-rate, statistics.standard-deviation]
    sensors: *full_input
figures:
  - image: /paper/p/2612.32913/images/stopper-rig.webp
    alt:
      en: "Teleoperation handles, fingertip sensors, two grippers at a bottle and the motor inside its base."
      ko: "Teleoperation 장치와 fingertip sensor, 병을 잡은 두 gripper, 병 바닥에 숨긴 모터."
    caption:
      en: "The camera sees the same stopper in every trial. Follow the red arrow in (c) to the spool that opposes the pull. The sensors in (a) sit on the fingers."
      ko: "매번 카메라에는 같은 마개가 보인다. (c)의 빨간 화살표를 따라가면 마개가 당겨지는 반대 방향으로 힘을 거는 spool이 있다. (a)의 센서는 손끝에 달려 있다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.32913v1#page=2
  - image: /paper/p/2612.32913/images/resistance-profiles.webp
    alt:
      en: "Three motor-side force curves over the first 20 mm of pull at the 6, 12 and 18 N settings."
      ko: "6, 12, 18 N 설정에서 처음 20 mm를 당기는 동안 모터 쪽 힘이 변하는 세 곡선."
    caption:
      en: "Each blue mean covers 50 manual pulls. The 18 N trace falls as displacement increases even before the motor switches off at the dashed line."
      ko: "파란 실선은 조건마다 50번씩 손으로 당긴 평균이다. 18 N 곡선은 점선에서 모터가 꺼지기 전부터 변위에 따라 낮아진다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.32913v1#page=3
  - image: /paper/p/2612.32913/images/transfer-matrix.webp
    alt:
      en: "Four training rows by four test columns with success rates and pooled downward and upward transfer."
      ko: "네 학습 조건을 행, 네 시험 조건을 열에 놓은 success rate 행렬과 방향별 전이 결과."
    caption:
      en: "Read down the last column for the hardest test. Only the bottom row clears it. Each circle on the right represents one off-diagonal cell, with six cells per direction."
      ko: "가장 어려운 시험은 마지막 열이다. 맨 아래 행에서만 성공이 나온다. 오른쪽 빈 원 하나가 대각선 밖의 한 칸이며 방향마다 여섯 칸씩 묶었다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.32913v1#page=4
  - image: /paper/p/2612.32913/images/failed-extraction.webp
    alt:
      en: "Post-grasp displacement and relative pull-direction load for successful extractions and failed transfers."
      ko: "마개를 뽑은 경우와 전이에 실패한 경우의 파지 후 변위 및 당김 방향의 상대 하중."
    caption:
      en: "Follow the purple curves in (a) and (d) at the same 18 N test setting. The solid curve shows greater displacement and a drop in load. The dashed curve ends with less displacement and lingering load."
      ko: "같은 18 N 시험을 나타내는 (a)와 (d)의 보라색 곡선을 함께 본다. 실선에서는 이동한 뒤 하중이 풀린다. 점선에서는 변위가 작고 하중이 늦게까지 남는다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.32913v1#page=6
  - image: /paper/p/2612.32913/images/mixtures.webp
    alt:
      en: "Five mixtures totaling 20 demonstrations, success at three test settings and the two pure datasets."
      ko: "시연 20개를 구성하는 다섯 조합, 세 저항에서의 success rate, 양 끝 단일 조건의 비교."
    caption:
      en: "Moving from zero to two on the horizontal axis of (b) replaces two easy examples. The blue 12 N curve rises faster than the orange 18 N curve."
      ko: "(b) 가로축에서 0에서 2로 옮겨 가면 쉬운 시연 두 개가 교체된다. 파란색 12 N 곡선이 주황색 18 N 곡선보다 더 가파르게 오른다."
    locator: "Fig. 5 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.32913v1#page=6
  - image: /paper/p/2612.32913/images/pressure-transfer.webp
    alt:
      en: "A robot grips and lifts a wine stopper beside the train–test matrix for two pressure conditions."
      ko: "와인병 마개를 잡아 들어 올리는 로봇과 두 압력 조건의 학습·시험 행렬."
    caption:
      en: "Read across the lower row for training with suction. The upper right cell asks whether a policy trained without pumping can free the sealed stopper."
      ko: "아래 행은 병 안의 압력을 낮춰 학습한 경우다. 오른쪽 위 칸은 펌프를 쓰지 않고 학습한 policy가 감압한 마개를 뽑을 수 있는지 보여 준다."
    locator: "Fig. 6 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.32913v1#page=7
---

## At a Glance

- **Problem.** A stopper can look identical across trials and still demand a longer pull under load. A collection of successful removals can miss that part of the task.
- **Contribution.** Zhong and colleagues change the resistance inside one bottle-shaped device and measure how a bimanual policy transfers in each direction.
- **Novelty.** The operator repeats the easier demonstrations with a deliberately longer pull. This lets the authors compare distance traveled with time spent pulling against resistance.
- **Evidence.** Across six train–test pairs in each direction, ACT completed 99.3% of trials when resistance fell and 6.9% when it rose. Replacing just two easy demonstrations helped even at an intermediate resistance absent from training.
- **Limitation.** A harder pull changes the motion and the contact signals together. The experiment leaves open how much of the gain comes from reading the fingertips during execution.

{% assign rig = page.figures[0] %}{% include paper-figure.html figure=rig lang="en" %}

## Question and Controls

### What changes when the bottle looks the same?

The right gripper has closed on the stopper. The other gripper holds the bottle still. Watch the right arm rise. How much of that motion took place while the stopper was still resisting, and how much came after it was free? A demonstration that ends high above the bottle can contain plenty of the second motion and very little of the first. To see why this matters, follow a policy that learned the task at **12 N** and then faced **18 N**. [§III](https://arxiv.org/pdf/2612.32913v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.32913v1#page=5)

The numbers describe the device. Inside the bottle a tendon connects the stopper to a spool of radius 22.5 mm. A controller running at 200 Hz turns the desired resistance into motor torque. The authors convert the motor readout back to tendon force and set zero at motor off. Even at **0 N**, a handheld gauge measures about 2–3 N of external resistance from passive effects including friction and the weight of the stopper. The four labels, 0, 6, 12 and 18 N, identify profiles of added resistance. The force changes over the 20 mm of pullout. [§III-b](https://arxiv.org/pdf/2612.32913v1#page=2) · [Fig. 2 and Table I](https://arxiv.org/pdf/2612.32913v1#page=3)

{% assign profiles = page.figures[1] %}{% include paper-figure.html figure=profiles lang="en" %}

For each nonzero setting the authors pulled the stopper by hand 50 times. Figure 2 shows the profiles separating before release and the motor switching off at similar displacements. These 150 pulls check the apparatus. The training data come from a person teleoperating two six-axis arms on a TRLC DK1 through joint mapping. For the 12 N policy, all 20 demonstrations use the middle nonzero profile. The starting pose, pull direction, lift height, pose for showing the extracted stopper and placement location stay fixed across settings. [§III and Fig. 1](https://arxiv.org/pdf/2612.32913v1#page=2) · [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=3)

An instructive comparison is [FAKP’s test with unusually stiff tongs of familiar dimensions](/paper/p/2612.30865/). There the robot encounters a different tool. Here the same physical shell stays in view while the motor changes the load. The camera can still reveal the consequences of a pull once the robot moves.

### When can the policy respond to a stuck stopper?

Each arm has a two-finger gripper. A sensor at each fingertip combines three single-axis load cells. The authors calibrate each axis against applied reference forces, with residual errors of 0.14–0.70 N in root mean square across the twelve axes. Two wrist cameras and a global camera provide 640 × 480 RGB images. The system synchronizes these images, joint and gripper positions, robot-reported torques and fingertip readings at 20 Hz. [§III-a](https://arxiv.org/pdf/2612.32913v1#page=2)

At each query the Action Chunking Transformer (ACT) receives one instant of this record. A ResNet-18 encodes the images. The other inputs are 12 arm joint positions, two gripper positions, 14 torque values and 12 force components. The policy learns to imitate the recorded actions over 100,000 training steps with batches of eight and a learning rate of 0.00001. No input tells it the resistance setting, the task stage or whether the stopper has detached. Contact can give it indirect evidence through the forces and torques. [Eq. 1, Table II and §IV](https://arxiv.org/pdf/2612.32913v1#page=3)

ACT predicts a sequence of 100 actions, each specifying 14 joint and gripper targets. The robot executes all 100 at 20 Hz. If resistance builds just after a query, five seconds must pass from that query before ACT reads the fingers again. There is no intermediate replanning or averaging of overlapping predictions. A roughly 40-second episode allows about eight queries. The authors count a success only after the robot frees the stopper, lifts it to the confirmation pose and places it at the designated location. [§IV-b](https://arxiv.org/pdf/2612.32913v1#page=3) · [§IV-d](https://arxiv.org/pdf/2612.32913v1#page=4)

{% assign matrix = page.figures[2] %}{% include paper-figure.html figure=matrix lang="en" %}

Read the third row of Figure 3. The policies trained at 12 N complete 84% of trials at its training resistance. At 18 N each of the three independently initialized policies scores 0/30. The 18 N policies, tested on that very same stopper setting, each score 29/30. Where does that gap open? [§V-A and Fig. 3](https://arxiv.org/pdf/2612.32913v1#page=4)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="en" %}

Both groups reach the stopper, grasp it and build substantial load. In the failed 12 N to 18 N transfers, the right gripper travels less and stays loaded late in the pull because the stopper is still lodged in the bottle. In successful 18 N runs the load drops sharply after the main pull. The dashed trace therefore shows how a robot can keep pulling and earn zero. The curves summarize groups of attempts. They do not identify the individual command that prevented release. [§V-A](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.32913v1#page=6)

Two details explain the scale of panel (d). The authors subtract the local y readings of the two opposing right fingertips, whose axes mirror each other. This signed difference retains the load already present from gripping. A reading close to 60 N on the plot describes an internal signal at the fingers. The external force needed to remove the stopper would require a separate measurement. The horizontal axis also rescales each interval from gripper closure to opening or termination to 100%. Equal positions on two traces can represent different elapsed times. [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=4) · [Fig. 4d](https://arxiv.org/pdf/2612.32913v1#page=6)

## Findings

### How much does direction matter?

For their stopper task on the physical DK1, the authors trained three policies per resistance with different random seeds. They ran each policy for 30 trials at each test resistance. That gives 90 attempts per cell, 1,440 across the matrix and 540 per direction after excluding the four matched conditions. Pooled success was **99.3% downward and 6.9% upward**, a gap of 92.4 percentage points. Each direction combines six pairs, including jumps of different sizes. The 18 N row alone scores 100%, 99% and 100% on the three easier settings. For the diagonal I use the values in the figure, 94%, 92%, 84% and 97% in ascending order of resistance. The text calls 0 N the weakest diagonal cell, while the figure puts the minimum at 12 N. [Fig. 3 and §V-A](https://arxiv.org/pdf/2612.32913v1#page=4)

The 95% Wilson intervals in Figure 3 pool rollouts as independent trials. Seed counts within each cell vary by at most one success in 30, but all three seeds learned from the same demonstrations. Training on three overlapping subsets of 15 out of 20 demonstrations still gives 0% for 12 N to 18 N and 93% for 18 N to 18 N. New collections by other demonstrators could vary more. [Table IV and §VI-b](https://arxiv.org/pdf/2612.32913v1#page=7)

### Could the demonstrator just pull farther?

The operator collected 20 additional demonstrations at each of 0, 6 and 12 N, deliberately extending the movement after grasping. The authors call these sets **ext**. Each row below uses one common training seed and 30 real trials at the indicated test setting. The motion columns average the 20 training demonstrations in that row. Peak load and impulse are ratios to the original 6 N set. [§V-B](https://arxiv.org/pdf/2612.32913v1#page=5) · [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

| Training | Duration | Under load | Displacement | Peak | Impulse |
| --- | ---: | ---: | ---: | ---: | ---: |
| 6 N | 6.0 s | 4.0 s | 18.1 cm | 1.00 | 1.00 |
| 6 N ext | 8.6 s | 4.8 s | 32.5 cm | 0.89 | 1.09 |
| 12 N | 7.1 s | 5.5 s | 21.2 cm | 1.57 | 2.14 |
| 12 N ext | 10.3 s | 6.3 s | 35.8 cm | 1.55 | 2.27 |
| 18 N | 9.8 s | 7.0 s | 24.6 cm | 1.78 | 2.97 |

### Success rates over 30 trials per test setting

| Training | Success at 12 N | Success at 18 N |
| --- | ---: | ---: |
| 6 N | 13% | 0% |
| 6 N ext | 73% | 0% |
| 12 N | 87% | 0% |
| 12 N ext | 100% | 37% |
| 18 N | 100% | 97% |

The two clocks start and stop differently. Duration and displacement run from gripper closure to the smoothed peak height of the right end effector. To measure time under load, the authors mark pull onset when displacement exceeds 3 mm. They correct the fingertip difference using the 0.4 seconds before onset and stop the clock at the first frame after the peak where load drops below 20% of that peak. Integrating positive load over time gives the force impulse. This correction is one reason the plotted failure curves above cannot be read directly as the demonstration statistics. [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=4)

Extending the 12 N pull added 3.2 seconds of motion but only 0.8 seconds under load. Its peak barely changed. Success at 18 N still rose from zero to 37%. The extended 12 N demonstrations produced 11.2 cm more displacement than the 18 N demonstrations, yet their policy scored 60 percentage points lower on the same 18 N test. The 18 N set gave the learner more time pulling against resistance and a larger impulse. A late load in a failed rollout and sustained loading in a successful demonstration have different endings. The 18 N demonstrations include the transition from a loaded grasp to a free stopper. [§V-B](https://arxiv.org/pdf/2612.32913v1#page=5) · [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

### What changes if only two demonstrations can be replaced?

{% assign mixtures = page.figures[4] %}{% include paper-figure.html figure=mixtures lang="en" %}

The authors kept 20 demonstrations and assigned 0, 2, 5, 10 or 20 slots to 18 N, filling the rest with 6 N. None of the five sets contained a 12 N example. The endpoint policies came from the original matrix. Each intermediate mixture received three new training runs, with 30 trials per seed at each of 6, 12 and 18 N. The count was fixed, while recording time could vary. [§V-C](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.32913v1#page=6)

Replacing two easy examples lifted intermediate success from 11.1% to 82.2%, a gain of 71.1 percentage points. At 18 N it rose from zero to 46.7%. That is roughly 42 successes in 90 attempts at the hardest setting. The middle test benefited more even though the new demonstrations came from the hardest one. With 20 hard examples the corresponding rates reached 100% and 96.7%, and the 6 N score reached 98.9%. The experiment says how to allocate 20 slots. It leaves open how many easy examples alone might suffice with a larger budget.

### Does faster feedback close the gap?

Halving the chunk to 50 actions gives ACT a new observation every 2.5 seconds. The original 12 N demonstrations averaged 7.1 seconds of motion after grasping, enough for roughly three such chunks. On the 18 N test the shorter chunk still produced 0% after 12 N training and 93% after 18 N training, with 30 trials each. Per-step feedback remains untested. [§V-A](https://arxiv.org/pdf/2612.32913v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.32913v1#page=7)

A separate experiment fixes the training resistance at 18 N and changes which observations ACT receives. Each row uses the same training seed, with 30 physical stopper trials per test setting. [Table V](https://arxiv.org/pdf/2612.32913v1#page=7)

| ACT observations | 0 N | 6 N | 12 N | 18 N |
| --- | ---: | ---: | ---: | ---: |
| RGB and positions | 100% | 100% | 90% | 60% |
| Also robot torques | 100% | 100% | 90% | 77% |
| Also four fingertip forces | 100% | 100% | 100% | 97% |

At the hardest setting the fingertips add 20 percentage points over the torque condition. At 6 N every row already succeeds in all 30 attempts. The input comparison covers only one training resistance, so it cannot tell us whether the two-example mixture would still help if fingertip readings were unavailable. [FINEST’s physical Type-C trials](/paper/p/2612.04960/) illustrate the missing comparison by testing wrist feedback with both direct and exploratory demonstrations.

### Does the effect survive a different source of resistance?

{% assign bottle = page.figures[5] %}{% include paper-figure.html figure=bottle lang="en" %}

The authors collected fresh demonstrations on a wine bottle, 20 with a stopper inserted at atmospheric pressure (AP) and 20 with the same stopper pumped 70 times to create negative pressure (NP). A handheld gauge recorded around 22 N peak removal force across ten NP checks. This external measurement establishes that suction makes removal hard. It provides no exact conversion to the programmable device’s 18 N setting. [§V-D](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 7](https://arxiv.org/pdf/2612.32913v1#page=7)

The team trained one ACT policy with all inputs for each pressure condition. Across 30 trials per cell, AP training yielded 100% at AP and 7% at NP. NP training yielded 100% at AP and 97% at NP. Did that last policy pull excessively when suction was absent? Among its successful trials, mean peak velocity was 0.08 m/s at AP (30 trials) and 0.64 m/s at NP (29 trials). Mean final displacement over the pull-to-lift interval was 1.4 and 9.4 cm respectively. The easier pulls were shorter and slower. These kinematics describe successful motions. Whether the robot would respect a strict force limit remains open. [Fig. 6](https://arxiv.org/pdf/2612.32913v1#page=7) · [Fig. 8](https://arxiv.org/pdf/2612.32913v1#page=8)

## Further Analysis

For a collection of successful extractions, I would record the time spent under load alongside the point where each stopper comes free. Those two events distinguish experience sustaining a difficult pull from extra travel after release. [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

**Limitation (authors).** The easier and harder trials share one pulling strategy, and the ordering may change when contact must reverse direction or exceeding a force limit counts as failure. [§VI-b](https://arxiv.org/pdf/2612.32913v1#page=7)

**Proposed check.** Cross the zero- and two-hard-example mixtures with fingertip input enabled or disabled, keeping robot torque available in all four groups, then compare gains in complete removals at 12 and 18 N over fresh demonstration sets.

### Related Papers

- [How SHEAR distinguishes a stalled insertion from progress under load in expert demonstrations](/paper/p/2612.16675/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 겉으로 똑같아 보이는 마개도 저항에 따라 힘을 유지하며 당겨야 하는 시간이 달라진다. 마개를 뽑는 데 성공한 시연만 20개를 모아도 이 구간을 거의 경험하지 못할 수 있다.
- **기여.** Zhong 등은 병 모양 장치의 내부 저항을 바꾸면서 양팔 로봇의 policy가 낮은 저항과 높은 저항 사이를 어느 방향으로 더 잘 전이하는지 측정했다.
- **Novelty.** 쉬운 조건에서 시연자가 의도적으로 더 길게 당기는 대조군을 수집했다. 손이 이동한 거리와 실제 저항을 견디며 당긴 시간을 비교할 수 있다.
- **검증.** 학습 때보다 시험 저항이 낮은 여섯 조합에서 ACT의 success rate는 99.3%, 높은 여섯 조합에서는 6.9%였다. 저항이 큰 시연 두 개를 섞자 학습에 없던 중간 저항에서도 성공률이 올랐다.
- **한계.** 저항을 키우면 동작과 접촉 신호가 함께 달라진다. 실행 중 손끝 힘을 읽는 것이 전이 성능 향상에 얼마나 기여했는지는 분리되지 않았다.

{% assign rig = page.figures[0] %}{% include paper-figure.html figure=rig lang="ko" %}

## 연구 질문과 통제 조건

### 병이 똑같이 생겼는데 무엇이 달라질까?

오른쪽 gripper가 마개를 잡고 다른 쪽이 병을 고정한다. 이제 오른팔이 위로 움직인다. 마개가 버티는 동안 손이 움직인 거리는 얼마일까? 마개가 빠진 뒤 들어 올린 거리는 얼마나 될까? 시연이 끝날 때 손이 병보다 훨씬 높은 곳에 있어도 저항을 견디며 당긴 구간은 짧을 수 있다. **12 N**에서 동작을 배운 policy가 **18 N**에서 마개를 뽑는 과정을 따라가면 이 구분이 왜 필요한지 알 수 있다. [§III](https://arxiv.org/pdf/2612.32913v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.32913v1#page=5)

먼저 숫자가 어디서 나오는지 보자. 병 안에서 줄이 마개와 반지름 22.5 mm의 spool을 연결한다. 장치의 controller는 원하는 저항을 모터 torque로 바꿔 200 Hz로 제어한다. 저자들은 모터 쪽 값을 줄에 걸리는 힘으로 환산하고 모터를 껐을 때를 영점으로 둔다. **0 N**에서도 마찰과 마개 무게 등이 남아 있어 휴대용 힘 측정기로 바깥에서 재면 약 2–3 N이 필요하다. 0, 6, 12, 18 N은 모터가 추가하는 저항의 네 가지 설정이다. 20 mm를 당겨 마개가 빠질 때까지 한 설정 안에서도 힘이 달라진다. [§III-b](https://arxiv.org/pdf/2612.32913v1#page=2) · [Fig. 2와 Table I](https://arxiv.org/pdf/2612.32913v1#page=3)

{% assign profiles = page.figures[1] %}{% include paper-figure.html figure=profiles lang="ko" %}

저자들은 6, 12, 18 N에서 각각 50번씩 손으로 마개를 당겼다. Fig. 2에서 저항 곡선은 서로 구분되고, 마개가 빠져 모터가 꺼지는 위치는 비슷하다. 이 150회는 장치가 같은 조건을 반복해 줄 수 있는지 확인하는 시험이다. 학습 데이터는 사람이 TRLC DK1의 6자유도 팔 두 대를 관절 움직임에 맞춰 원격 조작하는 joint-mapping teleoperation으로 별도 수집했다. 12 N policy의 시연 20개는 모두 가운데 곡선에 해당한다. 시작 자세, 당기는 방향, 들어 올리는 높이, 마개를 옆으로 보여 주는 자세와 내려놓을 장소를 조건마다 똑같이 맞췄다. [§III와 Fig. 1](https://arxiv.org/pdf/2612.32913v1#page=2) · [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=3)

[FAKP에서 익숙한 치수의 뻣뻣한 집게를 처음 쥐는 시험](/paper/p/2612.30865/)과 비교하면 무엇을 고정했는지가 선명하다. FAKP는 로봇에 다른 집게를 쥐여 준다. 이 논문에서는 카메라에 보이는 병을 그대로 두고 안쪽 모터가 만드는 하중만 바꾼다. 다만 팔이 움직이기 시작하면 저항 때문에 동작이 달라진 결과는 영상에도 나타날 수 있다.

### 마개가 걸려 있으면 언제 동작을 고칠 수 있을까?

각 팔에는 두 손가락 gripper가 달려 있다. 손끝마다 단축 load cell 세 개를 조합한 센서를 쓴다. 각 축에 기준 힘을 가해 보정했고, 총 12개 축의 잔차 RMSE는 0.14–0.70 N이었다. 양쪽 손목 카메라와 전체 장면을 보는 카메라가 각각 640 × 480 RGB 영상을 제공한다. 관절과 gripper 위치, 로봇이 보고하는 torque, 손끝 힘을 영상과 함께 20 Hz로 동기화한다. [§III-a](https://arxiv.org/pdf/2612.32913v1#page=2)

Action Chunking Transformer(ACT)는 한 번 호출될 때 동기화된 관측 중 한 시점만 받는다. ResNet-18이 영상을 인코딩하고, 나머지 입력으로 팔 관절 위치 12개, gripper 위치 2개, torque 14개와 손끝 힘 성분 12개가 들어간다. 학습에서는 시연에 기록된 행동을 모방하도록 batch size 8, learning rate 0.00001로 100,000 step 동안 업데이트한다. 현재 저항 설정이나 작업 단계, 마개가 이미 빠졌는지를 직접 알려 주는 입력은 없다. 대신 접촉이 생기면 힘과 torque가 저항을 짐작할 단서를 준다. [Eq. 1, Table II와 §IV](https://arxiv.org/pdf/2612.32913v1#page=3)

ACT는 관절과 gripper의 목표값 14개로 구성된 action을 100개씩 묶어 예측한다. 이 묶음을 action chunk라고 한다. 로봇이 20 Hz로 100개를 모두 실행하므로 호출 직후 저항이 커져도 ACT가 손끝 힘을 다시 읽는 시점은 그 호출에서 5초 뒤다. 중간에 계획을 다시 세우거나 겹치는 예측을 평균하는 temporal ensembling은 쓰지 않는다. 약 40초인 한 episode에서 호출 기회가 여덟 번 정도 생긴다. 마개를 뽑고 확인 자세까지 들어 올린 다음 지정된 위치에 놓아야 성공으로 채점한다. [§IV-b](https://arxiv.org/pdf/2612.32913v1#page=3) · [§IV-d](https://arxiv.org/pdf/2612.32913v1#page=4)

{% assign matrix = page.figures[2] %}{% include paper-figure.html figure=matrix lang="ko" %}

Fig. 3의 세 번째 행을 가로로 읽어 보자. 12 N으로 학습한 policy는 같은 저항에서 84%의 성공률을 보인다. 시험 저항을 18 N으로 올리면 독립적으로 초기화한 세 policy가 각각 30회 중 0회 성공한다. 같은 장치를 똑같이 18 N으로 두고 18 N 시연으로 학습한 세 policy를 시험하면 각각 30회 중 29회 성공한다. 이 차이는 동작의 어느 지점에서 벌어질까? [§V-A와 Fig. 3](https://arxiv.org/pdf/2612.32913v1#page=4)

{% assign failures = page.figures[3] %}{% include paper-figure.html figure=failures lang="ko" %}

두 집단 모두 마개까지 다가가서 잡고 손끝에 상당한 하중이 걸릴 만큼 당긴다. 12 N에서 학습해 18 N에서 실패한 경우에는 마개가 병에 걸려 있어 오른쪽 gripper의 변위가 작고 당기는 동작 후반까지 하중이 남는다. 18 N에서 학습해 성공한 경우에는 크게 한 번 당긴 뒤 하중이 급격히 풀린다. 점선처럼 계속 힘을 주고도 마개가 빠지지 않으면 첫 성공 조건부터 충족하지 못한다. 이 곡선은 여러 시행을 묶어 그렸으므로 어느 시점의 개별 명령이 문제였는지까지는 알 수 없다. [§V-A](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.32913v1#page=6)

Fig. 4(d)에서 세로축이 60 N 근처까지 올라가는 이유는 무엇일까? 오른손의 두 손끝은 서로 마주 보도록 달려 있어 local y축 방향이 서로 반대다. 저자들은 두 y축 측정값을 부호를 유지한 채 뺐다. 이 값에는 마개를 쥘 때 미리 걸린 힘까지 들어간다. 따라서 그래프가 보여 주는 것은 손끝 내부의 상대 하중이다. 마개가 빠지는 데 필요한 외력은 바깥에서 따로 재야 한다. 가로축도 gripper가 닫힌 때부터 열리거나 시행이 끝난 때까지를 100%로 맞췄다. 두 곡선에서 같은 위치를 골라도 실제로 흐른 시간은 다를 수 있다. [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=4) · [Fig. 4d](https://arxiv.org/pdf/2612.32913v1#page=6)

## 실험 결과

### 전이 방향에 따라 얼마나 달라질까?

저자들은 직접 설계한 마개 제거 과제에서 학습 저항마다 random seed를 달리해 policy 세 개를 학습했다. 각 policy를 실제 DK1에서 네 시험 저항마다 30회씩 실행했다. 행렬 한 칸에 90회, 전체 1,440회다. 학습과 시험 저항이 같은 네 칸을 빼면 방향별로 여섯 칸, 각각 540회가 남는다. 학습보다 저항이 낮아질 때는 **99.3%**, 높아질 때는 **6.9%**로 차이가 92.4%p다. 각 방향에는 한 단계만 바뀌는 조합과 여러 단계를 건너뛰는 조합이 함께 들어간다. 18 N 학습 행만 보면 쉬운 세 조건에서 순서대로 100%, 99%, 100%다. 대각선은 Fig. 3에서 0 N부터 차례로 94%, 92%, 84%, 97%다. 본문은 0 N이 대각선 중 가장 낮다고 서술하지만 그림에서는 12 N이 가장 낮아 여기서는 그림의 수치를 따랐다. [Fig. 3과 §V-A](https://arxiv.org/pdf/2612.32913v1#page=4)

95% Wilson 신뢰구간은 개별 rollout을 독립 시행으로 간주한다. 같은 칸에서 seed별 성공 횟수 차이는 30회 중 최대 한 번이지만 세 seed가 배운 시연은 같다. 20개 중 15개를 고른 서로 겹치는 부분집합 세 개로 바꿔 학습해도 12 N에서 18 N으로 가면 0%, 18 N에서 학습하고 시험하면 93%였다. 다른 사람이 시연을 처음부터 다시 모았을 때 결과가 얼마나 흔들릴지는 이 실험으로 추정하기 어렵다. [Table IV와 §VI-b](https://arxiv.org/pdf/2612.32913v1#page=7)

### 시연자가 더 멀리 당겨 주면 어떨까?

시연자는 0, 6, 12 N에서 마개를 잡은 뒤 의도적으로 더 길게 당기는 시연을 조건마다 20개씩 추가로 수집했다. 저자들은 이 집합을 **ext**라고 부른다. 아래 표의 모든 행은 공통된 training seed 하나를 쓰고 각 저항에서 실제 로봇으로 30회씩 시험한 결과다. 동작 통계는 해당 행의 학습 시연 20개를 평균했다. Peak와 impulse는 원래 6 N 시연의 값을 각각 1로 맞춘 비율이다. [§V-B](https://arxiv.org/pdf/2612.32913v1#page=5) · [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

| 학습 조건 | 전체 시간 | 하중 유지 | 변위 | Peak | Impulse |
| --- | ---: | ---: | ---: | ---: | ---: |
| 6 N | 6.0초 | 4.0초 | 18.1 cm | 1.00 | 1.00 |
| 6 N ext | 8.6초 | 4.8초 | 32.5 cm | 0.89 | 1.09 |
| 12 N | 7.1초 | 5.5초 | 21.2 cm | 1.57 | 2.14 |
| 12 N ext | 10.3초 | 6.3초 | 35.8 cm | 1.55 | 2.27 |
| 18 N | 9.8초 | 7.0초 | 24.6 cm | 1.78 | 2.97 |

### 시험 조건별 30회 시행의 성공률

| 학습 조건 | 12 N 성공률 | 18 N 성공률 |
| --- | ---: | ---: |
| 6 N | 13% | 0% |
| 6 N ext | 73% | 0% |
| 12 N | 87% | 0% |
| 12 N ext | 100% | 37% |
| 18 N | 100% | 97% |

표에 있는 두 시간은 측정 구간이 다르다. 전체 시간과 변위는 gripper가 닫힌 때부터 오른팔 끝의 높이 신호를 평활화했을 때 가장 높아지는 시점까지 잰다. 하중 유지 시간의 시작은 오른팔 끝의 변위가 3 mm를 넘을 때다. 이 시점 직전 0.4초의 신호로 손끝 힘의 차이를 보정한 뒤, 하중이 정점을 지나 peak의 20% 아래로 처음 내려가는 frame에서 측정을 끝낸다. 양의 하중을 시간에 대해 적분한 값이 force impulse다. 앞의 실패 그래프에는 이 영점 보정을 적용하지 않았으므로 그 곡선에서 바로 표의 시연 통계를 읽을 수 없다. [§IV-c](https://arxiv.org/pdf/2612.32913v1#page=4)

12 N 시연을 늘리자 전체 동작은 3.2초 길어졌지만 하중을 유지한 시간은 0.8초만 늘었다. Peak가 거의 같아도 18 N 시험 성공률은 0%에서 37%로 올랐다. 12 N 연장 시연의 변위는 18 N 시연보다 11.2 cm 더 컸지만 같은 18 N 시험에서 성공률은 60%p 낮았다. 18 N 시연에서는 마개가 성공적으로 빠질 때까지 더 오래 저항을 견뎠고 impulse도 더 컸다. 실패한 rollout의 후반부에도 하중이 남았다는 관찰과 이 결과는 양립한다. 실패한 로봇은 당겨도 마개가 빠지지 않았고, 성공한 시연에는 힘을 유지하면서 마개를 빼낸 뒤 하중이 풀리는 과정까지 들어 있었다. [§V-B](https://arxiv.org/pdf/2612.32913v1#page=5) · [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

### 시연 두 개만 바꿀 수 있다면?

{% assign mixtures = page.figures[4] %}{% include paper-figure.html figure=mixtures lang="ko" %}

저자들은 총 20개 중 18 N 시연을 0, 2, 5, 10, 20개로 바꾸고 남은 자리를 6 N 시연으로 채웠다. 다섯 집합 모두 12 N 시연은 하나도 없다. 양 끝의 두 조건은 앞서 학습한 행렬의 policy를 재사용했다. 중간 세 조합은 각각 독립적으로 세 번 학습하고 seed마다 6, 12, 18 N에서 30회씩 시험했다. 고정한 예산은 시연 개수다. 시연을 녹화한 총시간은 달라질 수 있다. [§V-C](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.32913v1#page=6)

쉬운 시연 두 개를 교체하자 중간 조건인 12 N에서 성공률은 11.1%에서 82.2%로 71.1%p 올랐다. 18 N에서는 0%에서 46.7%로 올랐다. 가장 어려운 시험에 90번 도전하면 약 42번 성공하는 수준이다. 새 시연은 모두 18 N에서 가져왔는데 오히려 12 N 시험에서 개선 폭이 더 컸다. 20개를 전부 18 N으로 채우면 두 시험의 성공률은 각각 100%, 96.7%에 이르고 6 N에서도 98.9%를 기록한다. 시연 20개를 어떻게 배분할지는 판단할 수 있지만, 쉬운 시연만 훨씬 더 많이 모아도 차이가 남을지는 알 수 없다.

### 관측을 더 자주 읽으면 격차가 줄어들까?

Action chunk를 50개로 줄이면 ACT는 2.5초마다 새 관측을 받는다. 원래 12 N 시연에서 마개를 잡은 뒤 움직인 시간은 평균 7.1초로 짧아진 chunk 세 개 정도에 해당한다. 이렇게 호출 빈도를 두 배로 높여도 18 N 시험에서 12 N 학습은 0%, 18 N 학습은 93%였다. 각 조건의 분모는 30회다. 매 step마다 다시 관측해 행동을 바꾸는 경우는 시험하지 않았다. [§V-A](https://arxiv.org/pdf/2612.32913v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.32913v1#page=7)

별도 실험에서는 학습 저항을 18 N으로 고정하고 ACT가 받을 수 있는 관측을 바꿨다. 모든 행의 training seed가 같고, 각 칸은 실제 마개 제거를 30회씩 시험한 결과다. [Table V](https://arxiv.org/pdf/2612.32913v1#page=7)

| ACT 입력 | 0 N | 6 N | 12 N | 18 N |
| --- | ---: | ---: | ---: | ---: |
| RGB와 위치 | 100% | 100% | 90% | 60% |
| 위 입력에 로봇 torque 추가 | 100% | 100% | 90% | 77% |
| 위 입력에 네 손끝의 힘 추가 | 100% | 100% | 100% | 97% |

가장 어려운 조건에서는 torque까지 넣은 행에 손끝 힘을 추가할 때 20%p가 올랐다. 6 N에서는 어느 행이든 이미 30회 전부 성공했다. 입력 비교를 수행한 학습 저항은 하나뿐이다. 따라서 손끝 힘이 없어도 어려운 시연 두 개를 섞은 효과가 유지될지는 이 표로 판단할 수 없다. [FINEST의 실제 Type-C 삽입 시험](/paper/p/2612.04960/)은 곧바로 삽입하는 시연과 위치를 탐색하는 시연 각각에서 손목 힘 입력을 켜고 꺼 보는 방식으로 이런 질문을 다뤘다.

### 저항을 만드는 원인이 바뀌어도 같은 결과가 나올까?

{% assign bottle = page.figures[5] %}{% include paper-figure.html figure=bottle lang="ko" %}

저자들은 와인병에 펌프식 마개를 꽂고 대기압을 유지한 조건(AP)과, 같은 마개를 밀봉하고 매번 70번 펌프질해 압력을 낮춘 조건(NP)에서 새 시연을 각각 20개씩 모았다. NP에서 휴대용 힘 측정기로 10회 확인한 최대 제거력은 약 22 N이었다. 이 수치는 감압으로 제거가 어려워진 정도를 외부에서 잰 값이다. 모터 기준의 18 N 설정과 정확히 일대일로 대응시키기는 어렵다. [§V-D](https://arxiv.org/pdf/2612.32913v1#page=5) · [Fig. 7](https://arxiv.org/pdf/2612.32913v1#page=7)

압력마다 모든 입력을 받는 ACT를 하나씩 학습하고 각 조합을 30회씩 시험했다. AP로 학습하면 AP에서 100%, NP에서 7%였다. NP로 학습하면 AP에서 100%, NP에서 97%였다. 감압 상태에서 배운 policy는 마개가 쉽게 빠질 때도 지나치게 세게 당겼을까? 이 policy가 성공한 사례만 보면 당기기 시작해 들어 올리는 구간의 평균 최대 속도는 AP 30회에서 0.08 m/s, NP 29회에서 0.64 m/s였다. 같은 구간의 평균 최종 변위도 각각 1.4 cm와 9.4 cm였다. 쉽게 빠지면 더 짧고 느리게 움직였다. 성공 사례의 속도와 변위만으로 엄격한 접촉력 제한까지 지켰는지는 알 수 없다. [Fig. 6](https://arxiv.org/pdf/2612.32913v1#page=7) · [Fig. 8](https://arxiv.org/pdf/2612.32913v1#page=8)

## 추가 분석

필자는 마개를 성공적으로 뽑은 시연마다 하중을 유지한 시간과 마개가 빠진 시점을 함께 기록하겠다. 그래야 저항을 견디며 당긴 경험이 많은지, 마개가 빠진 뒤 손을 멀리 움직인 것인지 구분할 수 있다. [Table III](https://arxiv.org/pdf/2612.32913v1#page=6)

**한계(저자).** 쉬운 조건과 어려운 조건에서 당기는 전략을 공유하는 과제였으므로 접촉 방향을 바꾸거나 힘의 상한을 넘으면 실패하는 과제에서는 전이 방향에 따른 우열이 달라질 수 있다. [§VI-b](https://arxiv.org/pdf/2612.32913v1#page=7)

**확인 제안.** 모든 policy에 로봇 torque를 제공하고, 어려운 시연이 0개일 때와 2개일 때 각각 손끝 힘 입력을 켜고 끈 뒤, 새로 모은 여러 시연 집합에서 12 N과 18 N 시험의 성공률이 얼마나 오르는지 비교하자.

### 관련 논문

- [SHEAR가 전문가의 삽입 시연에서 하중이 걸린 채 멈춘 구간과 실제로 전진한 구간을 구분하는 방법](/paper/p/2612.16675/)
