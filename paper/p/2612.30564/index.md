---
layout: paper-brief
nav_exclude: true
section: paper
title: "The Teachable Robot: Tactile process memory and structure transfer expertise via a sense of success"
description: "The Teachable Robot learned when to stop pushing on USB-A and completed 8 of 10 RJ45 insertions. See why better offline F1 came with worse timing."
paper_id: arxiv:2612.30564
permalink: /paper/p/2612.30564/
comment_id: paper-2612.30564
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Kübra Karacan", "Lingyun Chen", "Sami Haddadin"]
affiliations: ["MIRMI, Technical University of Munich", "Chair of Robotics and Systems Intelligence, Technical University of Munich", "Mohamed Bin Zayed University of Artificial Intelligence"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30564v1
aliases: ["The Teachable Robot", "Tactile process memory", "Unified force–impedance control", "UFIC"]
resource_links:
  - label: PDF and supplement
    url: https://arxiv.org/pdf/2612.30564v1
  - label: Project, code and videos
    url: https://kubrakaracan.github.io/teachable-robot/
summary: "The Teachable Robot learned when to finish plugging on USB-A and completed 8 of 10 RJ45 trials without retraining. Both failures on the new connector came from missing the end of plugging."
summary_ko: "The Teachable Robot은 USB-A로 체결 완료 시점을 배운 뒤 재학습 없이 RJ45를 꽂는 실험에서 10회 중 8회 성공했다. 실패한 두 번은 모두 체결이 끝난 순간을 알아채지 못했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, topic.time-series, contribution.method, contribution.system, artifact.controller, artifact.encoder, goal.generalization, goal.control-responsiveness, goal.sample-efficiency]
featured_tags: [topic.contact-rich-manipulation, signal.6d-wrench, backbone.rnn, execution.event-triggered-control, control.impedance-control]
conditions:
  - label: "Expert-marked boundaries · 10 binary detectors trained from successful recordings"
    source: "Fig. 8, Eqs. 13 and S60, §S8, Tables S2–S3"
    tags: [methodrole.proposed-method, role.verifier, family.tactile-encoder, backbone.rnn, taskgen.classification, learning.supervised-learning, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.kinesthetic-teaching, collectionmethod.scripted-collection, collectionmethod.human-annotation, dataunit.contact-event, dataunit.trajectory, alignment.time-synchronized, annotation.success-label, split.episode-split, repro.hyperparameters, metric.sample-count]
    sensors:
      - &joint [modality.proprioception, sensor.joint-torque-sensor, origin.measured, use.verifier-input, stage.training-and-inference]
      - &force [modality.force-torque, signal.6d-wrench, frame.end-effector-frame, granularity.end-effector, origin.estimated, use.verifier-input, stage.training-and-inference]
  - label: "Franka · plugging with the same graph and detectors · USB-A 10/10, unseen RJ45 8/10"
    source: "Figs. 5–6, pp. 17, 38, 54–55, §§S6.3, S6.6, S12–S13 and Tables S3–S6"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, role.controller, role.verifier, backbone.rnn, action.joint-torque, action.wrench-command, control.torque-control, control.impedance-control, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, protocol.closed-loop-rollout, task.insertion, task.assembly, scenario.multi-stage, object.sustained-contact, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.cycle-time, metric.throughput, probe.error-analysis]
    sensors: &runtime
      - *joint
      - *force
      - &feedback [modality.force-torque, signal.6d-wrench, frame.end-effector-frame, granularity.end-effector, origin.estimated, use.controller-feedback, stage.inference-only]
  - label: "Franka · short and thin aluminum pegs · 19/20 full insertions"
    source: "Fig. 6B, pp. 54–55, §S6.6 and Tables S4–S6"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, role.controller, role.verifier, backbone.rnn, action.joint-torque, control.torque-control, control.impedance-control, execution.closed-loop, execution.event-triggered-control, execution.asynchronous-inference, protocol.closed-loop-rollout, task.insertion, taskname.peg-in-hole, object.tight-tolerance, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.cycle-time, metric.throughput]
    sensors: *runtime
  - label: "Franka with electric screwdriver · screws driven to seat 29/30 and released 24/30"
    source: "Figs. 5–6, pp. 54–55, §S6.7 and Tables S4–S6"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, role.controller, role.verifier, backbone.rnn, action.joint-torque, control.torque-control, control.impedance-control, execution.closed-loop, execution.event-triggered-control, execution.asynchronous-inference, protocol.closed-loop-rollout, task.assembly, task.tool-use, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.cycle-time, metric.throughput, probe.error-analysis]
    sensors: *runtime
  - label: "Franka with syringe · injection into vein and muscle phantoms 20/20"
    source: "Figs. 5–6, pp. 54–55, §S6.7 and Tables S4–S5"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, role.controller, role.verifier, backbone.rnn, action.joint-torque, control.torque-control, control.impedance-control, execution.closed-loop, execution.event-triggered-control, execution.asynchronous-inference, protocol.closed-loop-rollout, task.tool-use, exposure.held-out, unseen.unseen-object, metric.success-rate, metric.cycle-time, metric.throughput]
    sensors: *runtime
  - label: "Franka with wiping pad · wrist D435 for stain and surface planning · four surface conditions, 5/5"
    source: "Fig. 5, pp. 43, 54–55, §§S6.5, S6.9, S12 and Tables S4–S5"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, role.controller, role.verifier, role.planner, backbone.rnn, action.joint-torque, control.torque-control, control.impedance-control, execution.closed-loop, execution.event-triggered-control, execution.asynchronous-inference, protocol.closed-loop-rollout, task.wiping, task.tool-use, object.sustained-contact, metric.success-rate, metric.throughput]
    sensors:
      - *joint
      - *force
      - *feedback
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.inference-only]
  - label: "Sequential switching · position threshold and immediate transfer · screw 0/10, peg 3/10, plug 4/10"
    source: "Fig. 6B, pp. 15, 20, 28 and 56"
    tags: [methodrole.baseline, methodrole.ablation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, control.torque-control, control.impedance-control, action.joint-torque, execution.closed-loop, protocol.closed-loop-rollout, task.assembly, task.insertion, probe.controlled-ablation, metric.success-rate]
    sensors:
      - *feedback
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Offline refit · BiLSTM on held-out teaching runs · first plugging trigger median absolute error 74 ms"
    source: "§S15, pp. 100–103, Table S7"
    tags: [methodrole.ablation, backbone.rnn, evalenv.offline-replay, protocol.offline-evaluation, task.insertion, role.verifier, taskgen.classification, dataunit.contact-event, split.episode-split, exposure.held-out, probe.controlled-ablation, datasource.real-world-data]
  - label: "Offline refits · current sample MLP and logistic regression plus a calibrated physical cue"
    source: "§S15, pp. 100–103, Table S7"
    tags: [methodrole.baseline, backbone.mlp, evalenv.offline-replay, protocol.offline-evaluation, task.insertion, role.verifier, taskgen.classification, dataunit.contact-event, split.episode-split, exposure.held-out, datasource.real-world-data]
  - label: "Post hoc comparison of interaction histories · 120 trials in the nested test excluding wiping"
    source: "Fig. 6C, pp. 22–23, §§S10 and S14"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, statistics.significance-test, evalcoverage.multi-task-evaluation, dataunit.trajectory]
  - label: "π₀ · 50 demonstrations per task, strict plug insertion 0/20, wiping 1/20"
    source: "Fig. 6B, pp. 20–21 and 56"
    tags: [methodrole.baseline, family.vla, modelname.pi0, adapt.lora, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, task.insertion, task.wiping, task.button-pressing, evalcoverage.multi-task-evaluation, collectionmethod.teleoperation, metric.success-rate]
    sensors: &vla
      - [modality.rgb-d, cameraview.multi-view, origin.measured, stage.data-collection]
  - label: "π₀.₅ · 50 demonstrations per task, strict plug insertion 0/20, wiping 7/20"
    source: "Fig. 6B, pp. 20–21 and 56"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, adapt.lora, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, task.insertion, task.wiping, task.button-pressing, evalcoverage.multi-task-evaluation, collectionmethod.teleoperation, metric.success-rate]
    sensors: *vla
  - label: "SmolVLA · 50 demonstrations per task, strict plug insertion 0/20, wiping 2/20"
    source: "Fig. 6B, pp. 20–21 and 56"
    tags: [methodrole.baseline, family.vla, adapt.lora, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, task.insertion, task.wiping, task.button-pressing, evalcoverage.multi-task-evaluation, collectionmethod.teleoperation, metric.success-rate]
    sensors: *vla
  - label: "Project release candidate · contact, socket and plug detector checkpoints"
    source: "Project code ZIP, README, real.launch, plug_usb_detection_code.py and model metadata"
    tags: [release.open-code, release.open-weights, release.demo-video, access.public-download, backbone.rnn, issue.reproducibility]
figures:
  - image: /paper/p/2612.30564/images/fig8-process-memory.png
    alt:
      en: "An expert marks events in demonstrations, a BiLSTM detects the next boundary and a controller blends two torque commands."
      ko: "전문가의 event annotation에서 BiLSTM의 경계 검출을 거쳐 controller가 torque command 두 개를 섞는 과정."
    caption:
      en: "Follow panel B from right to left. The black curve triggers the handover. The blue and orange curves then determine how much torque each operation contributes. Panel C analyzes recorded runs offline."
      ko: "B를 오른쪽에서 왼쪽으로 읽자. 검은 곡선이 기준에 닿으면 제어권을 넘기기 시작하고, 이후 각 동작의 torque 비중은 파란색과 주황색 곡선을 따른다. C는 실행 기록의 offline 분석이다."
    locator: "Fig. 8"
    source: https://arxiv.org/pdf/2612.30564v1#page=31
  - image: /paper/p/2612.30564/images/fig-s2-operation-library.png
    alt:
      en: "The basic operations and their stiffness, force and completion settings are mapped to six process graphs."
      ko: "동작별 stiffness, force, 완료 조건과 이를 조합한 여섯 개의 process graph."
    caption:
      en: "Trace the plugging row in B up to A. Find socket and Plug have different force profiles and different detectors. The two arrows on the wiping row allow repeated realignment."
      ko: "B의 Plugging 행에서 각 점을 따라 A로 올라가면 Find socket과 Plug의 force profile과 detector가 다르다. Wiping 행에서 양방향 화살표는 여러 번 다시 정렬할 수 있다는 뜻이다."
    locator: "Fig. S2"
    source: https://arxiv.org/pdf/2612.30564v1#page=79
  - image: /paper/p/2612.30564/images/fig5-specimens.png
    alt:
      en: "USB-A and RJ45 sockets, pegs, screws, phantoms and wiping surfaces alongside the tools and ten failed trials."
      ko: "USB-A와 RJ45 소켓, peg, 나사, 모형 조직, 닦기 표면과 공구 및 실패 10건."
    caption:
      en: "Orange frames identify the teaching specimens. The two plugging failures in C both occurred on the RJ45. Unscrewing failed twice on every screw type, including the one used for teaching."
      ko: "주황색 테두리는 시연에 쓴 시편이다. C의 체결 실패 두 번은 모두 RJ45에서 나왔다. 나사 풀기는 시연에 쓴 규격을 포함해 세 종류에서 두 번씩 실패했다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.30564v1#page=16
  - image: /paper/p/2612.30564/images/fig6-results.png
    alt:
      en: "Success by specimen and process, a projection of interaction histories, teaching time and throughput for the six processes."
      ko: "시편별·공정별 success rate, 접촉 이력의 분포, 학습용 기록 시간과 여섯 공정의 처리량."
    caption:
      en: "In B the hollow orange circles separate the two connectors. In E the same plugging successes yield different rates depending on whether the clock starts at approach or after the search."
      ko: "B의 주황색 빈 원은 두 커넥터의 성적을 따로 보여 준다. E에서는 같은 수의 체결 성공도 접근부터 재는지 탐색 후부터 재는지에 따라 분당 처리량이 달라진다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.30564v1#page=19
---

## At a Glance

- **Problem.** A connector can resist motion when it catches the rim and again when it seats. A robot has to know when to keep searching, press or withdraw.
- **Contribution.** An expert teaches the robot what completing each operation feels like. The robot reuses that knowledge when the connector changes from USB-A to RJ45.
- **Novelty.** A process graph limits which operation can follow. A detector reads recent motion and force, then a scheduler gradually transfers torque control to the next operation.
- **Evidence.** On one Franka arm, the system completed 115 of 125 attempts across six processes. Plugging succeeded in 10 of 10 USB-A trials and 8 of 10 RJ45 trials.
- **Limitation.** The physical comparison changed both the completion detector and the way control transfers. The experiment isolating the timing of a detector used recorded signals.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How many times does the robot have to say “done” to insert one plug?

Imagine holding an Ethernet plug just above its socket. Touching the faceplate ends the downward advance. The tip slipping into the opening ends the search. Only after the connector seats should the robot start withdrawing the tool. A robot that treats the first drop as a completed insertion can perform an excellent search and still fail the task.

Karacan, Chen and Haddadin give each of these decisions a separate place in a **process graph**. A person chooses the sequence. Each node is a basic operation (BO) with entry requirements, a motion and force prescription, a controller and a condition for leaving. The graph for plugging goes from approach to contact, socket search, plugging and retraction. The first and last operations can finish on distance alone. The three in between each have a learned detector. [Table 4](https://arxiv.org/pdf/2612.30564v1#page=44) · [Eq. 24](https://arxiv.org/pdf/2612.30564v1#page=42)

The seven-joint Franka Research Robot holds the plug with a gripper. The engineers specify a target pose, stiffness along six axes and a desired wrench for each operation. A wrench comprises three forces and three moments. The robot estimates the external wrench from joint torque measurements and expresses it in the tool frame. The word *tactile* here refers to this interaction as sensed through the arm. The robot finds the socket without fingertip sensors or a camera. [Assumption 1](https://arxiv.org/pdf/2612.30564v1#page=36) · [Experimental platform](https://arxiv.org/pdf/2612.30564v1#page=96)

{% assign operations = page.figures[1] %}
{% include paper-figure.html figure=operations lang="en" %}

### What the expert labels on USB-A

An expert inspects successful recordings made by guiding the arm or running its program. For first contact, axial force rises sharply as kinetic and potential energy stop changing. The expert marks the instant this happens. Samples before the mark get label zero, a fixed interval beginning at the mark gets one, and the rest are discarded. The label for a window comes from its final sample. A window that shows the last part of the approach but ends just before the spike still has target zero. The authors split complete recordings roughly 80/20 for fitting and validation before extracting overlapping windows. [§S8](https://arxiv.org/pdf/2612.30564v1#page=88)

| Event to recognize | Training material | Mean score required | Next operation |
| --- | --- | --- | --- |
| Contact with a surface | Aluminum surface, 31 recordings, 0.7 min | At least 0.20 over 2 outputs | Find socket |
| Initial engagement | USB-A, 26 recordings, 9.9 min | At least 0.95 over 2 outputs | Plug |
| Full seating | USB-A, 74 recordings, 7.9 min | At least 0.999 over 5 outputs | Retract |

Including the shared contact detector brings the recording time for plugging to 18.5 minutes. That number excludes the effort to design the operations, implement the controller and mark the events. The authors set the thresholds using precision, recall and F1 on validation runs. They fixed them before the robot benchmark. [Table S3](https://arxiv.org/pdf/2612.30564v1#page=91) · [What was taught](https://arxiv.org/pdf/2612.30564v1#page=55)

The paper specifies a **36 × 500** input. Each column contains one millisecond of data. Pose and twist account for 13 channels, the tool wrench for six, power for three, measured joint torques for seven, energy and its change for three, and the task-relative position error and its norm for four. At time t both directions of the bidirectional LSTM (BiLSTM) traverse samples t−499 through t. Even the reverse pass sees only measurements already available. The two layers have 64 units per direction. The last output position gives 128 values to a linear layer and sigmoid, producing one score for the event. Each window starts with fresh recurrent states. [Eq. 13](https://arxiv.org/pdf/2612.30564v1#page=38) · [Eqs. 34–35](https://arxiv.org/pdf/2612.30564v1#page=48)

Training minimizes binary cross-entropy. The positive term gets the ratio of negative to positive training windows, giving rare completions more weight. Adam updates each detector at a learning rate of 0.001 for up to 100 epochs with gradient norm clipped to one. The demonstrations change when a skill ends. The motion generator, force setpoints and stiffness stay as the engineers specified them. [Eq. S60](https://arxiv.org/pdf/2612.30564v1#page=89) · [Table S2](https://arxiv.org/pdf/2612.30564v1#page=90)

**Reproduction detail.** The [authors’ code archive](https://kubrakaracan.github.io/teachable-robot/teachable_robot_code.zip) contains a release candidate. Its `real.launch` sets the three thresholds and averaging lengths above. The `PhaseRunner` in `plug_usb_detection_code.py` reads the feature list and window size from each checkpoint. I checked the metadata of the three files selected for plugging. Contact, socket search and seating specify **28 × 100, 33 × 500 and 29 × 500**, respectively, all with stride 10. These shapes differ from the uniform input described in [Table S3](https://arxiv.org/pdf/2612.30564v1#page=91). The archive alone cannot identify which checkpoints ran in the 125 trials.

### Following the same graph on RJ45

**Approach and contact.** The arm moves to within 10 mm of a rough target. It then advances toward a reference beyond the expected surface. Contact requires that the magnitude of axial force has reached 2 N and that the contact detector confirms the event. The force requirement is a physical guard. It prevents a confident classification in free space from starting the spiral. [§§S6.1–S6.2](https://arxiv.org/pdf/2612.30564v1#page=79)

**Search.** The gripper traces a spiral around the point of contact out to a radius of 10 mm. Its orientation maps the spiral into the robot base frame. The axial force reference oscillates between 3 and 6 N at 4 Hz after ramp-up. As the plug drops into the opening under load, the rate of change of the tool’s potential energy peaks. The search detector reads that change together with force and moment history. Confirmation now allows the robot to start pressing. [§S6.3](https://arxiv.org/pdf/2612.30564v1#page=81) · [Search completion](https://arxiv.org/pdf/2612.30564v1#page=42)

**Seating.** The arm applies a small circular lateral force of amplitude 0.1 N. When the transverse moment exceeds 0.8 N·m, the controller reduces the axial force command from 30 N to 6 N and stays in the plugging operation. A separate detector decides when retraction may begin. [Eqs. S43–S44](https://arxiv.org/pdf/2612.30564v1#page=84)

For an illustrative calculation, suppose the five latest seating scores are 0.9900 followed by four scores of 0.9999. Their mean is 0.99792. The arm keeps plugging. If another 0.9999 replaces the oldest score, the mean reaches 0.9999, clearing the 0.999 threshold. With the graph and guards permitting the transition, the scheduler now accepts the event. A later dip in the score cannot reverse the handover. [Eqs. 36–38](https://arxiv.org/pdf/2612.30564v1#page=49)

**Handover and withdrawal.** After the window fills, a separate inference loop evaluates the detector every ten samples, nominally every 10 ms. The torque loop keeps running at 1 kHz. During a handover both operations compute a fresh command from the same robot state every millisecond. Over the one-second handover from Plug to Retract, the fraction assigned to retraction follows a sigmoid with slope parameter 12. Halfway through, each torque command gets weight 0.5. The detector sets the start time and the scheduler sets the weights. [Eqs. 39–47](https://arxiv.org/pdf/2612.30564v1#page=50) · [Execution rates](https://arxiv.org/pdf/2612.30564v1#page=54)

Both operations use the same force–impedance controller. The impedance term responds to errors in pose and velocity. On force-controlled axes the stiffness is zero and proportional–integral feedback regulates the wrench. The robot maps the blended wrench to joint torques with the transposed Jacobian. An energy tank tracks what the controller can spend on changes to force, stiffness and motion. At its lower limit the force term switches off and the reference stops moving. [Eqs. 25–29](https://arxiv.org/pdf/2612.30564v1#page=43) · [Energy accounting](https://arxiv.org/pdf/2612.30564v1#page=47)

A detector can collect samples during the incoming blend. For plugging, entering each monitored phase resets its window, average and confirmation flag, so evidence from the previous visit cannot trigger an immediate exit. Retraction uses a pulsed pull. After 30 mm of vertical travel the controller clears the wrench reference and sets the commanded torque to zero. The connector must also have seated for the trial to count. [§S9](https://arxiv.org/pdf/2612.30564v1#page=92) · [§S6.8](https://arxiv.org/pdf/2612.30564v1#page=85)

## Evidence

### Where the two plugs differ

The authors tested six processes on 16 specimens with a fixed configuration per process. Each trial started from a randomized pose. The socket stayed in place while the lateral offset at first contact varied within the spiral’s reach. The authors’ level V criterion requires the full process, the robot’s own completion decision and the physical outcome, with no human intervention, retry or reset. The 125 trials include fresh executions on teaching specimens as well as transfers. [Protocol](https://arxiv.org/pdf/2612.30564v1#page=55) · [§S13](https://arxiv.org/pdf/2612.30564v1#page=97)

{% assign specimens = page.figures[2] %}
{% include paper-figure.html figure=specimens lang="en" %}

| Physical Franka task | Learned completion and torque blending | Position threshold and immediate switch | What the failures reveal |
| --- | ---: | ---: | --- |
| Plugging | 18/20 | 4/10 | USB-A 10/10, RJ45 8/10. Both RJ45 failures missed the end of plugging. |
| Peg insertion | 19/20 | 3/10 | The thin peg jammed once. Diametral clearance was below 0.07 mm for this peg. |
| Screwdriving | 29/30 | 0/10 | The tool missed one screw head. |
| Unscrewing | 24/30 | Unreported | Two missed completions on each of three screw types. |
| Injection | 20/20 | Unreported | The targets were silicone vein and muscle phantoms. |
| Wiping | 5/5 | Unreported | Four surface conditions. The wrist RGB-D camera helped plan coverage and track stains. |

The baseline used the same operations, force–impedance interface, specimens and starting poses. The authors tuned each position threshold until one execution succeeded. Plugging then went from 40% to 90%, a 50 percentage point difference across unequal trial counts. The physical comparison changed the completion rule and the torque handover together, so it cannot assign those 50 points to the history window alone. For screwdriving, allowing a screw to stop 2 mm short would turn five of the baseline’s ten attempts into successes. [Baseline protocol](https://arxiv.org/pdf/2612.30564v1#page=56) · [Tables S4–S6](https://arxiv.org/pdf/2612.30564v1#page=98)

Across all processes the authors report 115/125, or 92% with a 95% Wilson interval of 86–96%. Eight of the ten failures involved a missed end event. Two of the six unscrewing misses occurred on the teaching specimen itself. Changing the object cannot explain all six failures. [Success by specimen](https://arxiv.org/pdf/2612.30564v1#page=17) · [Table S6](https://arxiv.org/pdf/2612.30564v1#page=100)

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="en" %}

Search also costs time. Plugging averaged 5.2 s for the engagement alone and 45.61 s from approach to the completion decision, excluding withdrawal. Counting only engagement gives 10.3 successful plugs per minute. Including approach and search lowers that rate to 1.18. This distinction matters when estimating how many units a cell could finish. [Timing and throughput](https://arxiv.org/pdf/2612.30564v1#page=22)

### Why a better F1 can accompany worse timing

The authors separately replayed teaching recordings and refitted the detectors. They held out 20% of complete executions for testing and used 20% of the remainder for calibration. Learned models for each operation shared the same 28–33 channels and at most 1,024 fitting windows. The initial budget was ten epochs. The MLP received further refinement for up to 100 epochs. Each model had its own threshold chosen to maximize calibration F1. All used the same five-output average for plugging. [§S15](https://arxiv.org/pdf/2612.30564v1#page=100)

| Plugging replay, 15 held-out runs | Sample F1 | Median absolute error of first trigger | Misses | False first triggers per minute |
| --- | ---: | ---: | ---: | ---: |
| Axial force magnitude | 0.46 | 80 ms | 8 | 0.6 |
| Current sample, logistic regression | 0.61 | 544 ms | 2 | 5.1 |
| Current sample, MLP | **0.74** | 370 ms | 1 | 5.7 |
| 500 samples, BiLSTM | 0.68 | **74 ms** | 1 | 2.5 |

F1 counts every scored instant. On the robot, a single early trigger can end the operation before a series of correct scores arrives. With one miss each, the BiLSTM cut the median absolute timing error from 370 to 74 ms and false first triggers from 5.7 to 2.5 per minute despite its lower sample F1. The table uses 370 ms for the MLP, while the prose gives 371 ms. [Table S7](https://arxiv.org/pdf/2612.30564v1#page=103) · [Text and scoring](https://arxiv.org/pdf/2612.30564v1#page=101)

An execution with no trigger drops out of the timing calculation. That makes the force cue’s 80 ms a result on just seven runs. The false-trigger denominator is the time before the event after each model’s warm-up, with at most one false first trigger per run. First contact tells a different story. In five runs, a calibrated force cue missed none and had a median error of 2 ms. For socket search the BiLSTM missed four of six. The replay leaves out the robot’s physical guards and the way an early decision changes subsequent contact. [§S15 and Table S7](https://arxiv.org/pdf/2612.30564v1#page=102)

### What the other comparisons measure

The authors also fine-tuned π₀, π₀.₅ and SmolVLA with LoRA for 30,000 steps using 50 teleoperated demonstrations per task and two RGB-D cameras. On the same robot, each policy got 20 plugging attempts with a 90 s cap. Across policies, 40–80% of attempts exceeded 80% insertion depth. Full seating scored 0/20 for each. These policies provided no completion decision, so the authors scored the outcomes afterward. This strict score measures full seating. Level V also requires the robot to end the process autonomously. A [ForceVLA experiment on a Flexiv arm](/paper/p/2505.22159/) put wrench information into the action predictor itself, a different use of force from the transition detector here. [VLA evaluation](https://arxiv.org/pdf/2612.30564v1#page=20) · [Scoring rules](https://arxiv.org/pdf/2612.30564v1#page=56)

Finally, the authors resampled eight interaction channels to 120 points each to compare completed recordings. Across the 120 trials excluding wiping, process identity explained 54% of the variation, specimen within process 4% and the remainder 42%. This offline analysis supports a recurring pattern within each process while leaving substantial trial-to-trial variation. The online detector never sees the finished trajectory. [Nested analysis](https://arxiv.org/pdf/2612.30564v1#page=23) · [§S10](https://arxiv.org/pdf/2612.30564v1#page=93)

## Further Analysis

For a task where a premature handover spoils a part, I would evaluate the first decision separately for each operation. The two missed RJ45 completions make a useful test of whether the learned stopping rule transfers beyond USB-A.

**Limitation (authors).** The experts authored the graphs and annotated events, and the tests covered one arm with little variation in fixture placement. [Discussion](https://arxiv.org/pdf/2612.30564v1#page=28)

**Proposed check.** As the authors suggest in [§S15](https://arxiv.org/pdf/2612.30564v1#page=102), swap only the seating detector for an instantaneous MLP, keep the guards and torque blending fixed, and report first-trigger errors, misses and autonomous completions separately on USB-A and RJ45.

### Related Papers

- [ForceLab changes the length of wrist wrench history for simulated USB insertion while keeping the fusion architecture fixed.](/paper/p/2612.28978/)
- [ReSET uses the first alarm to interrupt a VLA and compares two continuations from the same simulator state.](/paper/p/2612.24820/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 플러그가 소켓 가장자리에 걸려도, 끝까지 꽂혀도 저항이 생긴다. 로봇은 언제 더 탐색하고 언제 밀고 언제 물러날지 구분해야 한다.
- **기여.** 전문가가 동작마다 완료 순간의 감각을 가르친다. 로봇은 USB-A로 배운 판정 기준을 RJ45에 그대로 쓴다.
- **Novelty.** Process graph로 다음 동작의 후보를 한정한다. 최근 움직임과 힘을 읽은 detector가 완료를 알리면 scheduler가 다음 동작에 torque 제어권을 서서히 넘긴다.
- **검증.** Franka 한 대로 여섯 공정을 수행해 125회 중 115회 성공했다. 플러그 체결은 USB-A 10/10, RJ45 8/10이었다.
- **한계.** 실물 비교에서는 완료 판정과 제어권을 넘기는 방식을 함께 바꿨다. Detector의 판정 시점을 따로 비교한 실험에서는 기록한 신호를 재생했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 플러그 하나를 꽂으려면 몇 번이나 완료를 판정해야 할까?

이더넷 플러그를 소켓 바로 위에 들고 있다고 생각해 보자. 앞판에 닿으면 표면을 향해 다가가는 동작이 끝난다. 플러그 끝이 입구로 살짝 들어가면 소켓을 찾는 동작이 끝난다. 커넥터가 끝까지 들어가 제자리에 고정돼야 비로소 공구를 빼도 된다. 처음 움푹 들어간 순간을 체결 완료로 해석하면 소켓을 정확히 찾고도 실패한다.

Karacan, Chen, Haddadin은 세 판단을 **process graph**의 서로 다른 위치에 둔다. 순서는 사람이 정한다. 각 노드는 진입 조건, 움직임과 힘의 설정, controller, 종료 조건을 갖춘 기본 동작인 basic operation(BO)이다. 플러그를 꽂는 순서는 접근, 접촉, 소켓 탐색, 체결, 후퇴다. 처음과 끝은 이동 거리를 기준으로 끝낼 수 있다. 중간 세 동작에는 각각 학습한 detector를 붙인다. [Table 4](https://arxiv.org/pdf/2612.30564v1#page=44) · [식 24](https://arxiv.org/pdf/2612.30564v1#page=42)

7관절 Franka Research Robot이 gripper로 플러그를 잡는다. 엔지니어가 동작마다 목표 pose, 여섯 축의 stiffness, 목표 wrench를 정한다. Wrench는 힘 세 성분과 moment 세 성분을 묶은 값이다. 로봇은 관절에서 측정한 torque로 외부 wrench를 추정하고 공구 좌표계로 표현한다. 논문에서 *tactile*이라고 부르는 감각은 이렇게 팔을 통해 읽은 상호작용을 가리킨다. 손끝 촉각 센서나 카메라 없이 소켓을 찾는다. [가정 1](https://arxiv.org/pdf/2612.30564v1#page=36) · [실험 장비](https://arxiv.org/pdf/2612.30564v1#page=96)

{% assign operations = page.figures[1] %}
{% include paper-figure.html figure=operations lang="ko" %}

### USB-A로 가르칠 때 어디에 표시하는가

전문가는 손으로 팔을 이끌거나 로봇 프로그램을 실행해 얻은 성공 기록을 살핀다. 첫 접촉 순간에는 공구 축 방향으로 힘이 급증하면서 운동 에너지와 위치 에너지의 변화가 멎는다. 전문가가 그 시점에 표시한다. 그 전의 sample에는 0, 표시한 순간부터 일정 구간에는 1을 붙이고 그 뒤는 버린다. 한 window의 정답은 마지막 sample의 label이다. 표면 가까이 접근하는 궤적이 보이더라도 힘이 치솟기 직전에 끝난 window의 정답은 여전히 0이다. 겹치는 window를 뽑기 전에 실행 기록 단위로 학습용과 검증용을 약 80 대 20으로 나눈다. [§S8](https://arxiv.org/pdf/2612.30564v1#page=88)

| 판정할 사건 | 학습에 쓴 기록 | 통과해야 할 평균 점수 | 다음 동작 |
| --- | --- | --- | --- |
| 표면 접촉 | 알루미늄 표면, 31건, 0.7분 | 출력 2개 평균 0.20 이상 | 소켓 탐색 |
| 플러그 끝이 입구로 들어감 | USB-A, 26건, 9.9분 | 출력 2개 평균 0.95 이상 | 체결 |
| 완전히 꽂힘 | USB-A, 74건, 7.9분 | 출력 5개 평균 0.999 이상 | 후퇴 |

여러 공정이 공유하는 접촉 detector까지 포함하면 플러그를 꽂는 데 쓴 학습 기록은 총 18.5분이다. 동작을 설계하고 controller를 구현하고 사건에 표시하는 데 든 시간은 이 숫자에 들어가지 않는다. 저자들은 validation 실행에서 precision, recall, F1을 보고 임계값을 정한 뒤 실물 benchmark를 시작하기 전에 고정했다. [Table S3](https://arxiv.org/pdf/2612.30564v1#page=91) · [시연에서 학습한 범위](https://arxiv.org/pdf/2612.30564v1#page=55)

논문이 제시하는 입력은 **36 × 500** 행렬이다. 1ms마다 한 열을 채운다. 위치·자세와 선속도·각속도 13채널, 공구 wrench 6채널, power 3채널, 관절 torque 측정값 7채널, 에너지와 그 변화량 3채널, 목표 대비 위치 오차와 그 크기 4채널이다. 시점 t에서 bidirectional LSTM(BiLSTM)은 t−499부터 t까지 쌓인 sample을 양방향으로 읽는다. 역방향으로 읽어도 이미 측정한 값만 본다. 두 층 각각에 방향별로 hidden unit이 64개다. 마지막 위치의 출력 128개를 linear layer와 sigmoid에 통과시키면 그 사건의 점수 하나가 나온다. Window를 새로 읽을 때마다 recurrent state를 초기화한다. [식 13](https://arxiv.org/pdf/2612.30564v1#page=38) · [식 34–35](https://arxiv.org/pdf/2612.30564v1#page=48)

학습 목표는 binary cross-entropy를 줄이는 것이다. 양성 항에 ‘음성 window 수 ÷ 양성 window 수’를 곱해 드문 완료 사건에 큰 가중치를 준다. Detector마다 Adam을 쓰고 learning rate는 0.001, gradient norm 상한은 1로 두고 최대 100 epoch 학습한다. 이때 시연이 바꾸는 것은 동작을 끝낼 시점이다. 움직임을 만드는 규칙과 목표 힘, stiffness에는 엔지니어가 설정한 값을 계속 쓴다. [식 S60](https://arxiv.org/pdf/2612.30564v1#page=89) · [Table S2](https://arxiv.org/pdf/2612.30564v1#page=90)

**재현할 때 확인할 점.** 저자들이 [공개한 코드 압축 파일](https://kubrakaracan.github.io/teachable-robot/teachable_robot_code.zip)은 release candidate다. 그 안의 `real.launch`에는 위 표와 같은 임계값과 평균 길이가 설정돼 있다. `plug_usb_detection_code.py`의 `PhaseRunner`는 입력 변수 목록과 window 길이를 각 checkpoint에서 읽는다. 필자가 플러그 공정에서 불러오는 세 파일의 메타데이터를 확인한 결과, 접촉·소켓 탐색·체결의 입력은 각각 **28 × 100, 33 × 500, 29 × 500**이고 stride는 모두 10이다. [Table S3](https://arxiv.org/pdf/2612.30564v1#page=91)에 공통으로 기재한 입력 크기와 차이가 있다. 공개 파일만으로는 실물 125회에 실제로 사용한 checkpoint를 특정하기 어렵다.

### 같은 순서로 RJ45를 꽂아 보면

**접근과 접촉.** 팔이 대략적인 목표 위치에서 10 mm 이내로 들어오면 접근을 마친다. 이어 예상 표면 너머에 둔 기준점을 향해 전진한다. 축 방향 힘의 크기가 한 번이라도 2 N에 도달하고 접촉 detector도 완료를 확인해야 다음 단계로 넘어간다. 힘에 대한 이 조건을 물리적 guard라고 한다. 공중에서 분류 점수만 높게 나왔을 때 소켓 탐색을 시작하는 일을 막는다. [§§S6.1–S6.2](https://arxiv.org/pdf/2612.30564v1#page=79)

**탐색.** Gripper가 처음 닿은 지점을 중심으로 반경 10 mm까지 나선을 그린다. 측정한 공구 자세를 이용해 나선의 각 점을 로봇 베이스 좌표계로 옮긴다. 축 방향 목표 힘은 진폭을 서서히 키운 뒤 3~6 N 사이를 4 Hz로 오간다. 누르고 있던 플러그가 입구로 떨어지듯 들어가면 공구 위치 에너지의 변화율이 순간적으로 커진다. 탐색 detector가 그 변화를 힘과 moment 이력과 함께 읽는다. 탐색 완료가 확인되면 플러그를 밀어 넣을 차례다. [§S6.3](https://arxiv.org/pdf/2612.30564v1#page=81) · [탐색 종료 조건](https://arxiv.org/pdf/2612.30564v1#page=42)

**체결.** 팔은 플러그에 진폭 0.1 N의 작은 힘을 옆으로 가하면서 그 방향을 원형으로 돌린다. 횡방향 moment의 크기가 0.8 N·m를 넘으면 controller는 축 방향 힘 명령을 30 N에서 6 N으로 줄이고 체결 단계를 유지한다. 후퇴를 시작해도 될지는 별도의 detector가 판정한다. [식 S43–S44](https://arxiv.org/pdf/2612.30564v1#page=84)

계산 예로 최근 체결 점수 다섯 개가 오래된 순서로 0.9900 한 번, 0.9999 네 번이라고 하자. 평균은 0.99792다. 팔은 계속 플러그를 꽂는다. 다음에 0.9999가 들어와 맨 앞 값을 밀어내면 평균도 0.9999가 돼 기준인 0.999를 넘는다. Graph에서 전이를 허용하고 guard까지 충족하면 scheduler가 사건을 받아들인다. 그 뒤 점수가 내려가도 이미 시작한 전환을 되돌리지 않는다. [식 36–38](https://arxiv.org/pdf/2612.30564v1#page=49)

**제어권 전환과 후퇴.** Window가 찬 뒤 비동기 추론 루프가 10개 sample마다, 즉 설정상 10 ms마다 detector를 실행한다. 그동안에도 torque 제어는 1 kHz로 계속 돈다. 전환 중에는 두 동작이 1ms마다 같은 로봇 상태를 읽고 각자 명령을 다시 계산한다. 체결에서 후퇴로 넘어가는 1초 동안 후퇴 쪽 가중치는 기울기 계수가 12인 sigmoid를 따른다. 절반이 지나면 두 동작의 torque 명령에 각각 0.5의 가중치를 준다. Detector가 시작 시점을 정하고 scheduler가 각 동작의 비중을 정한다. [식 39–47](https://arxiv.org/pdf/2612.30564v1#page=50) · [실행 주기](https://arxiv.org/pdf/2612.30564v1#page=54)

두 동작에는 같은 force–impedance controller를 쓴다. Impedance 항은 위치·자세와 속도의 오차에 반응한다. 힘을 제어할 축에서는 stiffness를 0으로 놓고 비례·적분 feedback으로 wrench를 조절한다. 이렇게 합친 wrench에 Jacobian의 전치행렬을 곱해 관절 torque를 구한다. 힘과 stiffness, 움직임을 바꿀 때 쓸 수 있는 에너지는 energy tank에 기록한다. 잔량이 하한에 닿으면 force 항을 끄고 목표 위치를 더 움직이지 않는다. [식 25–29](https://arxiv.org/pdf/2612.30564v1#page=43) · [에너지 계산](https://arxiv.org/pdf/2612.30564v1#page=47)

다음 동작의 detector는 제어권을 넘겨받는 도중부터 sample을 모을 수 있다. 플러그 공정에서는 각 감시 구간에 들어갈 때 해당 detector의 window와 평균, 완료 표시를 초기화한다. 전에 같은 구간을 지날 때 남은 점수 때문에 곧바로 다음 동작으로 넘어가는 일을 막기 위해서다. 후퇴 단계에서는 당기는 힘의 세기를 주기적으로 바꾼다. 수직 방향으로 30 mm 이동하면 목표 wrench를 지우고 torque 명령을 0으로 둔다. 실험에서 성공으로 세려면 커넥터도 제자리에 완전히 꽂혀 있어야 한다. [§S9](https://arxiv.org/pdf/2612.30564v1#page=92) · [§S6.8](https://arxiv.org/pdf/2612.30564v1#page=85)

## 검증 결과

### 두 커넥터의 성적이 갈린 지점

저자들은 여섯 공정, 시편 16개로 자체 평가를 진행했다. 공정별 설정을 하나씩 고정하고 매번 다른 자세에서 출발했다. 소켓 위치는 그대로 두었고 처음 접촉할 때의 수평 오차는 나선 탐색 범위 안에서 달라졌다. 저자들이 level V라고 부르는 기준을 통과하려면 로봇이 전 과정을 수행하고 스스로 종료를 판정해야 하며, 실제 물리적 결과도 목표에 맞아야 한다. 사람의 개입, 재시도, 초기화는 허용하지 않았다. 전체 125회에는 시연에 쓴 시편에서 새로 실행한 결과와 처음 보는 시편으로 옮긴 결과가 섞여 있다. [채점 방식](https://arxiv.org/pdf/2612.30564v1#page=55) · [§S13](https://arxiv.org/pdf/2612.30564v1#page=97)

{% assign specimens = page.figures[2] %}
{% include paper-figure.html figure=specimens lang="ko" %}

| 실물 Franka 공정 | 학습한 완료 판정과 torque blending | 위치 임계값과 즉시 전환 | 시편과 실패 내역 |
| --- | ---: | ---: | --- |
| 플러그 체결 | 18/20 | 4/10 | USB-A 10/10, RJ45 8/10. RJ45 실패 두 건 모두 체결 완료를 놓쳤다. |
| Peg 삽입 | 19/20 | 3/10 | 직경 기준 틈새가 0.07 mm 미만인 가는 peg가 한 번 걸렸다. |
| 나사 조이기 | 29/30 | 0/10 | 공구가 나사 머리를 한 번 찾지 못했다. |
| 나사 풀기 | 24/30 | 미보고 | 세 종류에서 각 두 번씩 완료를 놓쳤다. |
| 주입 | 20/20 | 미보고 | 실리콘으로 만든 혈관·근육 모형을 썼다. |
| 닦기 | 5/5 | 미보고 | 표면 조건은 네 가지다. 손목 RGB-D 카메라로 닦을 영역을 계획하고 얼룩을 추적했다. |

비교군도 같은 동작과 force–impedance 제어 방식, 시편, 시작 자세를 썼다. 저자들은 공정마다 한 번 성공할 때까지 위치 임계값을 조정했다. 플러그 체결은 비교군 40%, 제안법 90%로 시행 수가 다른 두 조건 사이에 50%p 차이가 났다. 실물 비교에서는 완료 판정과 torque를 넘기는 방식을 함께 바꿨으므로 이력 입력만으로 50%p 차이를 설명할 수 없다. 나사 조이기의 경우 목표 지점에 2 mm 못 미쳐도 인정한다면 비교군 10건 중 5건이 성공으로 바뀐다. [비교군 설정](https://arxiv.org/pdf/2612.30564v1#page=56) · [Tables S4–S6](https://arxiv.org/pdf/2612.30564v1#page=98)

전체 성적은 115/125로 success rate 92%, Wilson 방식의 95% 신뢰구간은 86~96%다. 실패 10건 중 8건이 종료 시점을 놓친 경우다. 나사 풀기에서 여섯 번 놓쳤는데 그중 두 번은 시연에 쓴 나사에서 나왔다. 물체가 바뀌었다는 사실만으로는 이 실패를 다 설명하기 어렵다. [시편별 결과](https://arxiv.org/pdf/2612.30564v1#page=17) · [Table S6](https://arxiv.org/pdf/2612.30564v1#page=100)

{% assign results = page.figures[3] %}
{% include paper-figure.html figure=results lang="ko" %}

탐색에는 시간도 든다. 플러그를 밀어 넣는 구간만 재면 평균 5.2초다. 접근부터 체결 완료 판정까지는 후퇴를 빼고도 45.61초가 든다. 체결 구간만 분모에 넣으면 분당 10.3개를 꽂지만 접근과 탐색을 포함하면 분당 1.18개로 줄어든다. 한 작업대가 얼마나 많은 제품을 처리할 수 있는지 계산하려면 어디서부터 시간을 쟀는지 확인해야 한다. [시간과 처리량](https://arxiv.org/pdf/2612.30564v1#page=22)

### F1이 더 높은데도 첫 판정 시점은 왜 더 많이 어긋날까?

저자들은 별도로 시연 기록을 재생하면서 detector를 새로 학습해 비교했다. 실행 기록의 20%를 평가용으로 떼어 놓고 나머지의 20%를 임계값 보정에 썼다. 동작별로 학습 모델들에 같은 28~33개 채널과 최대 1,024개의 학습 window를 줬다. 기본 학습은 10 epoch였고 MLP에는 최대 100 epoch의 추가 학습을 허용했다. 모델마다 보정용 실행에서 F1이 가장 높아지는 임계값을 택했다. 체결에서는 모두 최근 출력 다섯 개를 평균했다. [§S15](https://arxiv.org/pdf/2612.30564v1#page=100)

| 체결 기록 15건의 offline 비교 | Sample F1 | 첫 판정 시점 절대 오차의 중앙값 | 놓친 횟수 | 분당 잘못된 첫 판정 |
| --- | ---: | ---: | ---: | ---: |
| 축 방향 힘의 크기 | 0.46 | 80 ms | 8 | 0.6 |
| 현재값과 logistic regression | 0.61 | 544 ms | 2 | 5.1 |
| 현재값과 MLP | **0.74** | 370 ms | 1 | 5.7 |
| 500개 sample과 BiLSTM | 0.68 | **74 ms** | 1 | 2.5 |

F1은 평가한 모든 시점을 센다. 실물에서는 너무 일찍 완료라고 한 번만 판정해도 그 뒤에 맞힐 기회가 오기 전에 동작이 끝날 수 있다. 두 모델이 각각 한 번씩 완료를 놓친 가운데, sample F1이 더 낮은 BiLSTM에서 첫 판정 시점의 절대 오차 중앙값은 370 ms에서 74 ms로, 분당 잘못된 첫 판정은 5.7건에서 2.5건으로 줄었다. MLP의 오차는 표에 370 ms, 원문 설명에 371 ms로 적혀 있어 표의 값을 따랐다. [Table S7](https://arxiv.org/pdf/2612.30564v1#page=103) · [본문과 채점 방식](https://arxiv.org/pdf/2612.30564v1#page=101)

한 번도 완료를 감지하지 못한 실행은 시간 오차 계산에서 빠진다. 따라서 힘만 읽었을 때의 80 ms는 일곱 건에서 나온 값이다. 분당 잘못된 첫 판정은 모델마다 입력을 처음 채운 뒤부터 실제 사건 전까지의 시간을 분모로 두고, 한 실행에서 첫 오판을 최대 한 번 센다. 첫 접촉의 결과는 달랐다. 보정한 힘 임계값만으로 다섯 건을 모두 감지했고 오차 중앙값은 2 ms였다. 소켓 탐색에서는 BiLSTM이 여섯 건 중 네 건을 놓쳤다. 기록 재생에는 실물의 물리적 guard도, 너무 일찍 판정했을 때 그 뒤의 접촉이 달라지는 효과도 반영되지 않는다. [§S15와 Table S7](https://arxiv.org/pdf/2612.30564v1#page=102)

### 같은 로봇에서 비교한 VLA와 실행 후 분석

저자들은 RGB-D 카메라 두 대를 두고 원격 조작으로 task마다 시연 50개를 모아 π₀, π₀.₅, SmolVLA를 LoRA로 30,000 step씩 fine-tuning했다. 같은 로봇에서 각 policy에 90초 한도로 플러그 체결을 20회씩 맡겼다. 삽입 깊이 80%를 넘긴 비율은 모델별로 40~80%였다. 끝까지 꽂힌 경우는 세 모델 모두 0/20이었다. 이 policy들은 스스로 완료 판정을 내리지 않아 저자들이 결과를 사후 채점했다. 여기서 엄격하게 채점한 항목은 완전 체결이다. Level V를 만족하려면 로봇이 스스로 끝내는 조건까지 충족해야 한다. [Flexiv 팔에 ForceVLA를 적용한 실험](/paper/p/2505.22159/)에서는 wrench를 직접 action 예측에 넣었다. 이 논문에서 접촉 이력으로 동작을 바꿀 시점을 고르는 것과 힘을 활용하는 위치가 다르다. [VLA 평가](https://arxiv.org/pdf/2612.30564v1#page=20) · [채점 기준](https://arxiv.org/pdf/2612.30564v1#page=56)

마지막으로 저자들은 실행이 끝난 뒤 상호작용 신호 여덟 채널을 각각 120개 시점으로 다시 뽑아 기록끼리 비교했다. 닦기를 제외한 120회에서 공정 종류가 전체 변동의 54%, 같은 공정 안에서 시편 차이가 4%를 설명했고 나머지는 42%였다. 같은 공정에서 반복되는 패턴을 뒷받침하는 동시에 시행마다 달라지는 부분도 상당함을 보여 준다. 실행 중인 detector는 완성된 궤적을 볼 수 없다. [중첩 분석](https://arxiv.org/pdf/2612.30564v1#page=23) · [§S10](https://arxiv.org/pdf/2612.30564v1#page=93)

## 추가 분석

한 번의 이른 전환으로 부품을 망칠 수 있는 작업이라면 필자는 각 동작의 첫 판정을 따로 평가하겠다. RJ45에서 완료를 두 번 놓친 사례는 USB-A로 배운 종료 규칙이 새 커넥터에도 통하는지 점검하기 좋다.

**한계(저자).** 전문가가 공정 순서를 설계하고 사건에 표시했으며, 로봇 한 대에서 고정물의 위치를 거의 바꾸지 않고 시험했다. [Discussion](https://arxiv.org/pdf/2612.30564v1#page=28)

**확인 제안.** 저자들이 [§S15](https://arxiv.org/pdf/2612.30564v1#page=102)에서 제안한 대로 guard와 torque blending을 유지한 채 체결 detector만 현재값을 읽는 MLP로 교체하고, USB-A와 RJ45 각각의 첫 판정 오차, 미검출 횟수, 자율 완료 건수를 비교해 볼 수 있다.

### 관련 논문

- [ForceLab은 시뮬레이션에서 USB를 꽂을 때 fusion 구조를 고정하고 손목 wrench 이력의 길이를 바꾼다.](/paper/p/2612.28978/)
- [ReSET은 첫 경보로 VLA를 멈춘 뒤 같은 시뮬레이터 상태에서 개입 여부에 따라 결과가 어떻게 달라지는지 비교한다.](/paper/p/2612.24820/)
