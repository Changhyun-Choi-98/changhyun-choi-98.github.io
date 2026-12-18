---
layout: paper-brief
nav_exclude: true
section: paper
title: "SHEAR: Shaping Contact-Rich Assembly Policies with 1-DOF Compressive Force Feedback at Demonstration Time"
description: "SHEAR adds force feedback to robot demonstrations. With equal demo counts, a KUKA arm completed 83 of 120 high-friction insertions versus 53 without feedback."
paper_id: "arxiv:2612.16675"
permalink: /paper/p/2612.16675/
comment_id: paper-2612.16675
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Junsheng Ding", "Yaoshi Luo", "Yanbing Liu", "Weihang Li", "Benjamin Busam", "Michael Beetz"]
affiliations: ["University of Bremen", "Technical University of Munich", "Munich Center for Machine Learning"]
venue: "IEEE Robotics and Automation Letters (accepted December 2026)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16675v1
aliases: ["SHEAR", "Shear-Haptic Extension for Action Regulation", "Stall Contact Ratio"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16675v1
  - label: Project and video
    url: https://jdi-5701.github.io/SHEAR/
  - label: Knob hardware, firmware and ROS 2 software
    url: https://github.com/JDi-5701/SHEAR
summary: "SHEAR lets a demonstrator feel how strongly a peg resists motion in a chosen direction. Policies trained on equally many successful demonstrations completed 83 versus 53 of 120 high-friction insertions on a KUKA iiwa, with lower peak force in all six conditions."
summary_ko: "SHEAR의 노브는 시연자가 선택한 방향으로 peg를 밀 때 걸리는 저항을 손에 돌려준다. 같은 수의 성공 시연으로 학습한 KUKA iiwa의 고마찰 삽입 결과는 SpaceMouse 53/120회에서 SHEAR 83/120회로 늘었고 여섯 조건 모두 peak force가 낮아졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.hci, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.hardware, artifact.policy, artifact.evaluation-protocol, goal.contact-safety, release.open-code, release.hardware-cad]
featured_tags: [collectionmethod.teleoperation, learning.behavior-cloning, taskname.peg-in-hole, metric.peak-force, armmodel.kuka-lbr-iiwa]
conditions:
  - label: "Isaac Sim IndustReal · SAC base policy with randomized poses and a contact-force penalty"
    source: "PDF p. 4, §§IV-A and IV-B, Eqs. 6–8"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, armcount.single-arm, embodiment.fixed-base-arm, task.insertion, taskname.peg-in-hole, learning.online-rl, trainstage.pretraining, backbone.mlp, modality.proprioception, action.cartesian-delta, control.impedance-control, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, metric.policy-frequency, datasource.simulation-data]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.simulated, use.policy-input]
  - label: "SHEAR operator study · five people each try three sizes of wrapped round peg, 30 insertions per person"
    source: "PDF pp. 3–4 and 5–6, §§III and V-A–B, Figs. 2, 3 and 5"
    tags: [methodrole.proposed-method, evalenv.human-study, evalenv.real-robot, protocol.user-study, armmodel.kuka-lbr-iiwa, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, taskname.peg-in-hole, task.insertion, object.tight-tolerance, object.sustained-contact, collectionmethod.teleoperation, datasource.robot-demonstrations, dataunit.trajectory, control.impedance-control, metric.success-rate, statistics.significance-test]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.measured, use.controller-feedback, stage.data-collection]
  - label: "SpaceMouse operator study · the same five people with the standard six-axis command"
    source: "PDF pp. 5–6, §V-B and Fig. 5"
    tags: [methodrole.baseline, evalenv.human-study, evalenv.real-robot, protocol.user-study, armmodel.kuka-lbr-iiwa, eefmodel.robotiq-2f-85, taskname.peg-in-hole, collectionmethod.teleoperation, datasource.robot-demonstrations, dataunit.trajectory, metric.success-rate]
  - label: "BC-SHEAR · one expert's 30 successful wrapped Round-8 demonstrations, then autonomous KUKA trials on nine objects"
    source: "PDF pp. 4–7, Eq. 6 and 9, §§IV-C and V-C, Tables I and III"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.kuka-lbr-iiwa, armcount.single-arm, embodiment.fixed-base-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, taskname.peg-in-hole, task.insertion, task.assembly, object.tight-tolerance, object.sustained-contact, collectionmethod.teleoperation, datasource.robot-demonstrations, resourcerole.fine-tuning-source, lineage.pretrained, trainstage.fine-tuning, learning.behavior-cloning, learning.imitation-learning, backbone.mlp, transfer.sim-to-real, transfer.cross-embodiment-transfer, modality.proprioception, action.cartesian-delta, control.impedance-control, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, unseen.unseen-pose, heldfrom.fine-tuning-holdout, metric.peak-force, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "BC-SM · the same expert, 30 successful SpaceMouse demonstrations and matched real-robot evaluation"
    source: "PDF pp. 5–7, §§IV-C and V-C, Tables I and III"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.kuka-lbr-iiwa, eefmodel.robotiq-2f-85, taskname.peg-in-hole, collectionmethod.teleoperation, resourcerole.fine-tuning-source, datasource.robot-demonstrations, learning.behavior-cloning, trainstage.fine-tuning, transfer.sim-to-real, backbone.mlp, probe.matched-baseline, ablation.data-matched, control.impedance-control, action.cartesian-delta, protocol.closed-loop-rollout, metric.peak-force, metric.success-rate]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Sim-RL · autonomous KUKA transfer from the simulation checkpoint before real demonstrations"
    source: "PDF pp. 4–7, §§IV-B and V-C, Tables I and III"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.kuka-lbr-iiwa, eefmodel.robotiq-2f-85, taskname.peg-in-hole, learning.online-rl, transfer.sim-to-real, transfer.cross-embodiment-transfer, control.impedance-control, action.cartesian-delta, protocol.closed-loop-rollout, metric.peak-force, metric.success-rate]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.measured, use.policy-input, stage.inference-only]
  - label: "Alternative fine-tuning objectives · MSE and AWAC for the same paired sources of wrapped-round demonstrations"
    source: "PDF pp. 6–7, §V-D and Table II"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.kuka-lbr-iiwa, taskname.peg-in-hole, trainstage.fine-tuning, probe.controlled-ablation, ablation.data-matched, action.cartesian-delta, control.impedance-control, protocol.closed-loop-rollout, metric.peak-force, metric.success-rate]
    sensors:
      - [modality.force-torque, signal.3d-force, reference.tcp, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.16675/images/shear-command-and-force.webp
    alt:
      en: "One hand sets a direction on the SpaceMouse, the other turns the knob, and a gripper holds a peg over the hole."
      ko: "한 손으로 SpaceMouse 방향을 정하고 다른 손으로 노브를 돌리는 모습과 peg를 잡은 로봇 gripper."
    caption:
      en: "Follow the yellow and blue arrows into the commanded pose increment. The red return path carries the force component along the selected translation to the knob as a resistive torque."
      ko: "노란색 방향과 파란색 진행량이 합쳐져 pose increment를 만든다. 빨간색은 선택한 병진 방향의 힘 성분이 노브에 저항 토크로 돌아오는 경로다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.16675v1#page=3
  - image: /paper/p/2612.16675/images/shear-knob-zones.webp
    alt:
      en: "The knob's sensing and engagement zones, with a red arc for resistance and a blue wedge for increasing step length."
      ko: "노브의 sensing zone과 engagement zone 위에 저항 토크를 빨간 호, 전진량을 파란 쐐기로 그렸다."
    caption:
      en: "The red arc spans both zones. This lets the operator feel resistance with zero commanded progression on the left, then increase the step by turning farther on the right."
      ko: "빨간 호는 두 영역에 걸쳐 있다. 왼쪽에서는 진행량을 0으로 두고 저항을 느끼며, 오른쪽에서는 돌린 각도에 따라 이동량을 높일 수 있다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.16675v1#page=4
  - image: /paper/p/2612.16675/images/shear-round8-traces.webp
    alt:
      en: "Four plots show contact-force magnitude and vertical distance during a SHEAR and a SpaceMouse demonstration and the corresponding policy rollouts."
      ko: "SHEAR·SpaceMouse 시연과 각 policy rollout에서 시간에 따른 접촉력 크기와 남은 수직 거리를 그린 네 그래프."
    caption:
      en: "Read the blue dashed distance against the right axis and the red force against the left. During the highlighted stall on the right, distance levels off while force builds. The left panels show an adjustment by the human above and a learned correction below."
      ko: "파란 점선은 오른쪽 축의 수직 거리, 빨간 실선은 왼쪽 축의 접촉력 크기다. 오른쪽 stall 구간에서는 거리가 정체된 채 힘이 쌓인다. 왼쪽 위는 사람의 adjustment, 왼쪽 아래는 학습한 policy의 보정이다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.16675v1#page=7
---

## At a Glance

- **Problem.** A successful peg insertion can contain a long stretch of pushing against a jam. The standard SpaceMouse gives the demonstrator little indication of that load.
- **Contribution.** A roughly $50 motorized knob lets the operator feel resistance while setting how far the robot should move. The resulting demonstrations can refine an existing insertion policy.
- **Novelty.** One hand chooses a six-axis motion direction. The robot projects its contact force onto the translational part of that direction and sends a single resistive torque to the other hand.
- **Evidence.** In a study with five operators, successful demonstrations rose from 52% to 82%. In a separate autonomous test on the wrapped 16 mm round peg, the success rate rose from 11/20 to 17/20 for policies trained on successful demonstrations from one expert.
- **Limitation.** The knob conveys a translational force component. The tested rectangular insertions start with yaw aligned, so they cover contact with edges and corners under that alignment.

{% assign coupling = page.figures[0] %}{% include paper-figure.html figure=coupling lang="en" %}

## Mechanism

A peg wrapped in heat-shrink tubing can stick even after its tip enters a chamfered hole. The gripper can move close to its target as the load on the peg rises, then gain very little depth with the next command. A demonstrator who eventually frees the peg still produces a successful trajectory. For a learner asked to imitate each action, the period spent loading the jam and the adjustment that frees it provide quite different examples of what to do in contact. SHEAR changes what the person can feel when choosing those actions. [§I, PDF p. 1][intro] · [§V-A, hardware and objects][hardware]

### Choosing a direction before taking a step

In standard teleoperation, the SpaceMouse deflection specifies both the direction and magnitude of the tool motion. SHEAR keeps six axes for choosing a direction. Outside a small dead zone it divides the device vector by its length. Inside the dead zone the commanded direction is zero. The other hand turns a knob. Below an engagement angle, its step length is zero. Above that angle, travel from the threshold to the end of the knob's range maps linearly to a step fraction from zero to one. The commanded tool-center-point (TCP) increment is the normalized direction multiplied by this fraction and a task-specific scale. An impedance controller moves the equilibrium pose by that increment, allowing the physical arm to yield to contact. [§III-A, Eqs. 1–3][coupling]

Consider the wrapped 8 mm round peg in Figure 7. While it is bearing against the hole, the operator can hold the knob in its sensing zone, choose a different direction on the SpaceMouse, and feel the new resistance before commanding another step. The robot's ATI AXIA 80 force/torque sensor supplies the force at the tool. The controller takes the dot product of that three-component force with the translational part of the chosen direction. A gain converts the projection to resistive torque, and a bias compensates for motor friction. Rotating the proposed direction changes which component of the current load the hand feels. The operator can try a direction with less opposing force and turn the knob into its engagement zone. A vibration signals engagement and the angle controls the size of the ensuing advance. The torque measured around the peg's axis never enters this projection. [§III-B, Eqs. 4–5][coupling] [§V-A, hardware][hardware]

{% assign knob = page.figures[1] %}{% include paper-figure.html figure=knob lang="en" %}

The upper plots of Figure 7 show how to recognize the outcome of that choice. On the SpaceMouse trace, the remaining vertical distance levels off while the force climbs. On the SHEAR trace, the force rises and falls during the marked adjustment and the remaining distance subsequently falls toward zero. The figure records depth and force, so reconstructing the precise lateral command in either episode would require an action trace. The bottom row repeats the comparison with autonomous policies. The human's action at each observed contact state is what training can pass on to the robot. The knob stays on the operator's desk. Its direct-drive motor runs field-oriented control at 200 Hz and exchanges data with the host at 80 Hz. The autonomous policy later chooses motions at 15 Hz. [Fig. 7, PDF p. 7][results] [§III-C, PDF pp. 3–4][knob]

### What reaches the autonomous arm

At each policy step the observation has 26 entries. It includes a three-component tool-to-hole displacement, tool and hole positions and orientations, three components of contact force, and the preceding six-component action. The output is one change in tool pose with three translations and three rotations. On the real robot a KUKA iiwa 7 holds the peg with a closed Robotiq 2F-85 parallel gripper. Its Cartesian impedance controller runs at 1,000 Hz, with translational stiffness of 500, 500 and 250 N/m along the three axes. When the policy next runs, it reads the resulting state and the previous command. Both policies have access to the robot's force measurement during autonomous insertion. The one-dimensional feedback was a property of the demonstration interface. [§IV-A, Eq. 6][knob] [§V-A, hardware][hardware]

The actor first learns to reach holes at unfamiliar poses. Soft Actor-Critic trains an actor and critic, both multilayer perceptrons, on a Franka Panda in Isaac Sim using the IndustReal setup. The hole can move within a 20 × 20 × 5 cm region and rotate by up to 10 degrees per axis. The peg starts 3 cm above the nominally aligned hole, with further horizontal and angular offsets. Keypoint guidance, an engagement bonus, a success bonus and a penalty for excessive force shape this stage. The base policy reaches about 80% success on the default simulated assets. The authors attribute a remaining difficulty on the physical arm to stick-slip with compliant wrapped surfaces. Using the same task-space impedance interface lets them transfer the policy from the simulated Panda to the iiwa. [§IV-B, PDF p. 4][knob]

Real demonstrations then supply observation–action pairs at one fixed hole. For the main comparison, both datasets contain 30 successful insertions by the same expert, all on wrapped Round-8. From the simulation checkpoint, behavioral cloning raises the likelihood of the demonstrated six-axis pose increment given the observed state. Both the mean and log standard deviation of the Gaussian actor are updated. The authors use 400 gradient steps with batches of 1,024 and a learning rate of 0.00001. A policy trained from scratch on the same 30 demonstrations scored 0% at hole locations outside the demonstration set. That comparison gives the two training stages different jobs. Simulation supplies experience reaching changes in pose, while the real demonstrations provide examples of action choices near sticking contact. [§IV-C, PDF p. 5][hardware] [§V-C, PDF p. 6][evaluation]

## Evidence

The authors first tested whether people themselves benefited. Five volunteers without previous teleoperation experience practiced on a loose fit and then performed 30 trials with each interface, ten per wrapped round peg size. The interface order was counterbalanced and the hole location was fixed. The success rate increased from 52% to 82%, a gain of 30 percentage points across 150 attempts per interface. All five participants improved, with a one-sided sign-test p-value of 0.031. A separate expert supplied the successful trajectories used for policy training. This separates the ability of a novice to complete more attempts from the information an experienced demonstrator leaves in trials that succeed. [§V-B–C and Fig. 5, PDF p. 6][evaluation]

The autonomous comparison fixes the simulation checkpoint, expert, number of successful demonstrations, training object, hole location and fine-tuning settings. Each trained policy then receives 20 real trials per object at hole locations unseen during collection. Position inputs are perturbed by up to 1 mm to approximate localization error. The gripper approaches from a randomized offset. The controller's protective stop is 18 N, while evaluation counts an episode as failed at the stricter threshold of 10 N for round pegs or 15 N for rectangular pegs. The rectangular tests preset yaw, leaving five controlled degrees of freedom. Their novelty is the edge and corner contact of a different cross-section, with the peg already oriented about the insertion axis. [§V-C, PDF p. 6][evaluation] [Table I, PDF p. 7][results]

| Real iiwa insertion, 20 trials per cell | BC-SM successes | BC-SHEAR successes | Mean peak force, BC-SM → BC-SHEAR |
| --- | ---: | ---: | ---: |
| Wrapped round, 16 mm | 11/20 | 17/20 | 10.06 → 7.17 N |
| Wrapped rectangular, 8 mm, yaw preset | 11/20 | 18/20 | 12.68 → 8.86 N |
| Wrapped rectangular, 16 mm, yaw preset | 4/20 | 8/20 | 15.97 → 14.02 N |
| Bare round, 8 mm | 20/20 | 19/20 | 4.58 → 4.47 N |

Summing Table I across the six wrapped conditions gives 53 of 120 successes for BC-SM and 83 of 120 for BC-SHEAR, a gain of 25 percentage points. Each size and cross-section contributes equally to this descriptive total. The largest rectangular peg illustrates why peak force alone has limited explanatory power. A drop of about 2 N in mean peak force accompanies a doubling of successful insertions, yet even the better policy completes only eight trials. On bare round pegs the ordering varies with size. An 8 mm bare peg is already easy for BC-SM, and the wrapped-peg gain does not carry over uniformly to those low-friction tests. [Table I, PDF p. 7][results]

The authors also change the learning objective while keeping the two expert datasets. On the wrapped 16 mm round peg, SHEAR demonstrations raise success from 55% to 85% with the Gaussian likelihood objective, from 70% to 90% with mean squared action error, and from 45% to 65% with advantage-weighted actor-critic (AWAC). The advantage follows the data under all three recipes, even though the absolute performance depends on the recipe. Both interfaces gave the autonomous policy the same type of force observation. The experiment changes the operator's feedback and the way the operator sets step size together. Isolating the contribution of resistive torque would require holding the two-handed progression control fixed as well. [§V-D, PDF p. 6][evaluation] · [Tables I–II, PDF p. 7][results]

{% assign traces = page.figures[2] %}{% include paper-figure.html figure=traces lang="en" %}

For a time-resolved measure, the authors count a stalled contact frame when force magnitude exceeds 10 N and TCP displacement is less than 0.1 mm. The Stall Contact Ratio (SCR) divides this count by the number of contact-phase frames. A brief high force during genuine progress and a pause at low force each fail one of its two criteria. SCR goes from 0.0386 to 0.0041 in the demonstrations, and from 0.1412 to 0.0854 across the likelihood-trained policies' high-friction trials. These are relative reductions of about 89% and 40%. Restricting the analysis to successful episodes changes its meaning. Sim-RL, which succeeds relatively rarely on wrapped pegs, has an SCR of 0.0070 among its successes, below either refined policy. The authors attribute these successes largely to favorable alignment. For the entire set of high-friction trials its SCR is the highest, at 0.1726. [§V-E, Eq. 10, Fig. 7 and Table III][results] [Discussion, PDF p. 8][limits]

## Further Analysis

SHEAR makes the direction of a proposed motion available as a question the demonstrator can ask of the current contact. Logging the action chosen after feeling that answer gives a force-conditioned policy a model of how to respond when insertion stops advancing. [§III-B][coupling] · [§V-E, Fig. 7][results]

**Limitation (authors).** The knob renders only the translational component along the selected direction. The authors identify torque-dominated operations such as threaded fastening as a different test of the interface. [§VI, PDF p. 8][limits]

**Proposed check.** Keep the two-handed direction and step controls, robot observations, data budget and training objective fixed. Compare resistive torque on and off using success, peak force and SCR on the same distribution of initial poses to measure the additional contribution of the haptic return path. [§§III-A–B][coupling]

### Related Papers

- [How FINEST tests the value of force feedback during insertion](/paper/p/2612.04960/)
- [How CoFD pairs wrist force with measured displacement](/paper/p/2612.21396/)
- [When wrist force history helps in ForceLab](/paper/p/2612.28978/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 빡빡한 구멍에 peg를 끝까지 넣은 성공 시연에도 걸린 채로 오래 미는 동작이 남는다. 표준 SpaceMouse를 쥔 시연자는 그때 로봇에 얼마나 큰 하중이 걸리는지 손으로 느끼기 어렵다.
- **기여.** 약 50달러의 모터 노브로 저항을 느끼면서 로봇의 이동량을 조절한다. 이렇게 모은 실물 시연으로 기존 삽입 policy를 미세조정할 수 있다.
- **Novelty.** 한 손이 6축 동작 방향을 고르면, 로봇은 그중 병진 방향에 투영한 접촉력을 다른 손의 노브에 1축 저항 토크로 돌려준다.
- **검증.** 시연자 5명의 성공률은 52%에서 82%로 올랐다. 별도로 한 전문가의 성공 시연으로 학습한 policy를 실물에서 평가했을 때, 고마찰 16 mm 원형 peg의 성공은 11/20회에서 17/20회로 늘었다.
- **한계.** 노브가 표현하는 값은 한 방향의 병진력이다. 사각 peg 실험에서는 yaw를 미리 맞췄으며 이 조건에서 모서리·꼭짓점 접촉을 평가했다.

{% assign coupling = page.figures[0] %}{% include paper-figure.html figure=coupling lang="ko" %}

## 작동 원리

열수축 튜브를 씌운 peg는 끝이 구멍의 모따기 면에 들어간 뒤에도 걸릴 수 있다. Gripper가 목표 근처까지 도달했어도 한 번 더 밀었을 때 삽입 깊이는 거의 늘지 않고 peg에 걸리는 힘만 커진다. 사람이 마지막에 걸린 곳을 풀어 끝까지 넣으면 이 궤적 전체에 성공이라는 결과가 붙는다. 하지만 각 시점의 행동을 모방하는 policy 입장에서는 걸린 채 계속 밀었던 구간과 저항을 감지하고 방향을 고친 구간이 서로 다른 학습 예제다. SHEAR는 사람이 시연을 기록하는 바로 그 순간에 저항을 손으로 확인할 수 있게 한다. [§I, PDF p. 1][intro] · [§V-A, 실험 물체][hardware]

### 다음 스텝을 내기 전에 방향을 어떻게 비교하는가

표준 SpaceMouse에서는 레버가 기울어진 방향과 크기가 함께 tool motion을 결정한다. SHEAR에서는 한 손이 SpaceMouse로 정하는 것은 여전히 3축 병진과 3축 회전을 포함한 동작 방향이다. 입력 벡터의 크기가 작은 dead zone에서는 방향을 0으로 놓고, 그 범위를 넘으면 길이로 나누어 단위 벡터를 얻는다. 따라서 방향을 선택하면서 SpaceMouse를 크게 기울리는 행동만으로는 한 스텝의 이동량이 커지지 않는다. 다른 손이 노브를 돌린 각도가 그 값을 정한다. 노브가 engagement threshold 아래면 이동량은 0이고, threshold부터 최대 각도까지는 이동량이 0에서 1까지 선형으로 커진다. 이 비율과 task별 scale을 방향 벡터에 곱하면 tool center point(TCP)의 pose increment가 된다. 로봇의 Cartesian impedance controller는 이 값만큼 평형 자세를 옮기므로, 팔은 외력에 순응하면서 새 자세를 향해 움직인다. [§III-A, 식 1–3][coupling]

Figure 7에 나온 고마찰 8 mm 원형 peg를 삽입하다가 저항을 느꼈다고 하자. 시연자는 노브를 sensing zone에 두고 SpaceMouse로 후보 방향을 바꿔, 다음 스텝을 내기 전에 그 방향의 저항을 느낄 수 있다. 로봇에 장착된 ATI AXIA 80 force/torque sensor가 측정하는 힘에서 tool에 작용하는 3축 병진력을 사용한다. 이 벡터와 시연자가 고른 동작 방향의 병진 성분을 내적한 값이 노브로 돌아갈 신호다. Gain으로 힘을 노브의 저항 토크로 환산하고 모터 내부의 마찰을 보상하는 bias를 더한다. 같은 힘이 걸려 있어도 SpaceMouse 방향을 바꾸면 손끝에 전달되는 성분이 달라진다. 시연자는 덜 막히는 방향을 찾으면 노브를 engagement zone으로 돌려 한 스텝을 내고, 각도로 그 크기를 정한다. 이 영역에 들어가면 진동이 더해져 손의 감각만으로도 전진 명령이 활성화되었음을 알 수 있다. Peg 축 주위로 걸리는 회전 모멘트는 투영식에서 제외된다. [§III-B, 식 4–5][coupling] · [§V-A, 하드웨어 구성][hardware]

{% assign knob = page.figures[1] %}{% include paper-figure.html figure=knob lang="ko" %}

Figure 7 위쪽 두 패널에서 이 조절이 삽입 과정에 남기는 흔적을 볼 수 있다. SpaceMouse 시연의 표시 구간에서는 목표까지 남은 수직 거리가 거의 줄지 않는데 힘은 계속 커진다. SHEAR 시연에서는 방향을 보정하는 동안 힘이 올랐다가 내려오고 이후 남은 거리도 0에 가까워진다. 두 곡선이 직접 보여주는 것은 거리와 힘의 순서다. 그 시점에 정확히 어느 쪽으로 얼마만큼 움직이라고 명령했는지는 action 기록이 있어야 복원할 수 있다. 아래쪽 패널에서는 사람이 손을 뗀 뒤에 두 policy로 같은 현상을 관찰한다. 학습 데이터로 넘어가는 것은 접촉 상태를 관측했을 때 시연자가 최종적으로 선택한 action이다. 노브는 시연자 책상에 남는다. 노브 모터의 field-oriented control은 200 Hz, 노브와 호스트 사이의 통신은 80 Hz다. 실물에서 다음 동작을 고르는 policy의 실행 주파수는 15 Hz다. [Fig. 7, PDF p. 7][results] · [§III-C, 노브와 호스트][knob]

### 실물에서 policy가 받는 값과 학습하는 대상

한 스텝의 policy observation은 26차원이다. TCP와 구멍 사이의 3차원 상대 변위, TCP와 구멍 각각의 위치·자세, tool의 3축 contact force, 직전의 6차원 action을 이어 붙인다. Policy가 출력하는 것은 3축 병진과 3축 회전으로 구성한 한 번의 pose increment다. 실물에서는 KUKA iiwa 7의 Robotiq 2F-85 평행 gripper가 peg를 쥐고 삽입이 끝날 때까지 닫혀 있다. Cartesian impedance controller가 1,000 Hz로 실행되며 세 축의 병진 강성은 각각 500, 500, 250 N/m이다. 다음 15 Hz policy 스텝에서는 로봇이 그 사이 도달한 자세, 실제 접촉력과 직전 명령을 다시 읽는다. 비교하는 두 policy 모두 이 경로에서 로봇의 힘을 관측한다. SHEAR의 1축이라는 표현은 시연 중 사람이 받는 저항의 자유도를 가리킨다. [§IV-A, 식 6과 제어기][knob] · [§V-A, 실물 플랫폼][hardware]

첫 학습 단계는 구멍 위치와 자세가 달라져도 접근할 수 있는 policy를 만드는 과정이다. 저자들은 NVIDIA Isaac Sim의 IndustReal 환경에서 Franka Panda를 사용해 Soft Actor-Critic으로 multilayer perceptron(MLP) actor와 critic을 학습한다. 에피소드마다 20 × 20 × 5 cm 범위에서 구멍 위치를 바꾸고 roll, pitch, yaw를 각각 최대 10도까지 변화시킨다. 로봇을 정렬된 구멍 위 3 cm에 놓은 뒤 수평 위치와 각도에 다시 오차를 더하므로 처음부터 peg 끝이 중심에 들어맞지는 않는다. 여러 scale의 keypoint를 목표로 유도하는 reward, 삽입이 시작됐을 때와 최종 자세에 도달했을 때의 bonus, 힘이 안전 범위를 넘을 때의 penalty를 쓴다. 이 base policy는 기본 simulation 물체에서 약 80%의 성공률에 도달한다. 저자들은 튜브가 눌리면서 달라붙었다가 미끄러지는 실물의 stick-slip 접촉을 rigid-body simulation이 충분히 재현하지 못한다고 설명한다. 양쪽 팔의 task-space impedance interface를 맞춰 둔 덕분에 서로 다른 로봇에서도 같은 observation과 action으로 다음 실험을 시작할 수 있다. [§IV-B, PDF p. 4][knob]

두 번째 단계에서는 한 위치의 실물 구멍에서 모은 observation–action pair가 지도 신호다. 주 비교를 위해 두 interface에 모두 숙련된 한 전문가가 고마찰 8 mm 원형 peg로 성공한 시연을 각각 30개씩 제공했다. 같은 simulation checkpoint에서 출발해 주어진 observation으로 시연자의 6축 pose increment가 나올 likelihood를 높이는 방향으로 behavioral cloning(BC)을 수행한다. Gaussian actor의 평균과 log standard deviation을 함께 업데이트하므로, 어느 쪽으로 얼마나 움직였는지와 주어진 상태에서 그 action이 얼마나 좁게 분포하는지가 모두 학습에 반영된다. Batch size 1,024, learning rate 0.00001로 400 gradient step을 수행했다. 반면 이 30개 시연만으로 처음부터 학습한 policy는 시연 위치를 벗어난 구멍에서 성공률이 0%였다. 실물 시연은 peg가 걸릴 때 어느 동작을 고를지 알려주고, 처음 보는 위치에 도달하는 능력에는 simulation의 자세 무작위화가 기여한다는 해석의 근거다. [§IV-C, PDF p. 5][hardware] · [§V-C, 시연 조건][evaluation]

## 검증 결과

먼저 사람의 수행을 비교했다. 원격조작 경험이 없는 참가자 5명이 헐거운 peg로 두 interface에 익숙해진 뒤, 같은 위치에서 튜브를 씌운 원형 peg 세 크기를 각각 열 번씩 넣었다. 참가자마다 SpaceMouse와 SHEAR를 각 30회 사용했고, 어느 장치를 먼저 쓰는지는 참가자에 걸쳐 순서를 균형 있게 배치했다. Interface별 150회 시도에서 전체 성공률은 52%에서 82%로 30%p 올랐다. 다섯 사람 모두 개선됐고, 논문은 단측 부호검정에서 p = 0.031을 보고한다. 이후 BC에 투입한 30개씩의 성공 시연은 따로 수집했다. 이 구분 덕분에 초보자가 더 자주 삽입에 성공하는 효과와, 숙련자가 이미 성공한 궤적 안에 더 좋은 보정 동작을 남기는 효과를 서로 다른 실험으로 읽을 수 있다. [§V-B–C, Fig. 5, PDF p. 6][evaluation]

자율 삽입 비교에서 고정한 것은 초기 simulation checkpoint, 시연자, 성공 궤적 수, 시연 물체와 구멍 위치, fine-tuning 설정이다. 학습한 policy마다 실물 물체 9종을 각 20회씩 시험했다. 평가 구멍은 시연 때 쓰지 않은 위치에 두고, 위쪽에서 무작위 오차가 있는 자세로 시작한다. Policy에 알려주는 구멍 위치에도 시각적 위치 추정 오차를 모사해 최대 1 mm의 오차를 더했다. 하드웨어 보호를 위해 제어기를 종료하는 기준은 18 N이며, 실험 채점에서는 더 엄격하게 원형 peg는 10 N, 사각 peg는 15 N을 실패 판정 기준으로 썼다. 사각 peg는 yaw를 미리 정렬한 5자유도 조건이다. 원형 peg로만 시연했으므로, 실험이 묻는 것은 삽입 축 주위의 방향을 맞춘 다음 만나는 모서리·꼭짓점 접촉에도 배운 보정이 통하는지다. [§V-C, PDF p. 6][evaluation] · [Table I, PDF p. 7][results]

| 실물 iiwa 삽입, 칸마다 20회 | BC-SM 성공 | BC-SHEAR 성공 | 평균 peak force, BC-SM → BC-SHEAR |
| --- | ---: | ---: | ---: |
| 튜브를 씌운 원형, 16 mm | 11/20 | 17/20 | 10.06 → 7.17 N |
| 튜브를 씌운 사각, 8 mm, yaw 사전 정렬 | 11/20 | 18/20 | 12.68 → 8.86 N |
| 튜브를 씌운 사각, 16 mm, yaw 사전 정렬 | 4/20 | 8/20 | 15.97 → 14.02 N |
| 튜브가 없는 원형, 8 mm | 20/20 | 19/20 | 4.58 → 4.47 N |

Table I에서 튜브를 씌운 여섯 조건의 성공 횟수를 합하면 BC-SM은 120회 중 53회, BC-SHEAR는 120회 중 83회로 25%p 차이다. 물체마다 20회씩이므로 크기와 단면이 다른 각 조건의 가중치는 같다. 가장 큰 사각 peg에서는 평균 peak force 차이가 약 2 N인데 성공 횟수는 두 배다. 동시에 더 좋은 policy도 성공이 8회에 그친다. 최대 하중 하나로는 실패를 충분히 설명하기 어렵고, 더 큰 물체로의 전이에는 여전히 한계가 있다는 두 사실이 같은 행에 담겨 있다. 마찰이 낮은 맨 PLA 원형 peg에서는 크기마다 우열이 바뀐다. 맨 8 mm peg는 BC-SM이 이미 20회 모두 성공했고, 고마찰에서의 이득이 저마찰 조건 전체에 일관되게 이어지지는 않았다. [Table I, PDF p. 7][results]

두 시연 묶음을 그대로 두고 fine-tuning objective를 바꾼 비교도 있다. 튜브를 씌운 16 mm 원형 peg에서 SHEAR 시연을 쓰면 성공률이 Gaussian likelihood objective에서는 55%에서 85%, action의 mean squared error에서는 70%에서 90%, advantage-weighted actor-critic(AWAC)에서는 45%에서 65%로 오른다. 어느 objective를 택하는가에 따라 절대 성공률은 달라지지만 데이터 수집 방식의 효과는 세 조합에 걸쳐 같은 방향으로 나타난다. 자율 삽입 중 두 policy가 이용하는 로봇의 force observation은 같았다. 바뀐 조건은 시연자가 저항을 느끼는지와, 진행량을 두 번째 손으로 조절하는지 두 가지다. 그중 저항 토크의 독립적인 효과를 알려면 양손 조작 방식과 step scale까지 동일하게 맞춘 비교가 더 필요하다. [§V-D, PDF p. 6][evaluation] · [Tables I–II, PDF p. 7][results]

{% assign traces = page.figures[2] %}{% include paper-figure.html figure=traces lang="ko" %}

저자들은 한 번의 성공·실패 사이에 어떤 일이 있었는지 살피기 위해 Stall Contact Ratio(SCR)를 정의한다. 접촉 중인 frame을 분모로 하고, 힘의 크기가 10 N보다 크면서 TCP 변위가 0.1 mm보다 작은 frame을 분자에 센다. 힘이 커도 실제로 움직이고 있거나 작은 힘으로 잠깐 멈춘 경우에는 두 조건이 동시에 성립하지 않는다. 성공 시연에서 SCR은 SpaceMouse 0.0386에서 SHEAR 0.0041로 줄었고, likelihood로 학습한 policy의 고마찰 전체 시행에서는 0.1412에서 0.0854로 줄었다. 각각 약 89%와 40%의 상대 감소다. 성공한 실행만 선별하면 비교의 의미가 달라진다. 고마찰에서 성공 자체가 드문 Sim-RL은 성공 시행의 SCR이 0.0070으로 두 BC policy보다 낮다. 저자들은 초기 정렬이 유리했던 경우가 이 부분집합에 많이 들어갔다고 해석한다. 실패까지 포함하면 Sim-RL의 SCR은 0.1726으로 세 policy 중 가장 높다. [§V-E, 식 10, Fig. 7, Table III][results] · [성공 사례 해석, PDF p. 8][limits]

## 추가 분석

SHEAR에서 시연자는 손에 걸린 저항을 통해 지금 선택한 방향으로 밀면 얼마나 막히는지 확인한다. 그 판단 다음에 취한 action을 기록하면, 힘을 관측하는 policy에 삽입이 멈췄을 때 어떤 동작을 고를지 보여줄 수 있다. [§III-B][coupling] · [§V-E, Fig. 7][results]

**한계(저자).** 노브는 선택한 방향의 병진력만 표현한다. 저자들은 나사 체결처럼 회전 모멘트가 중요한 작업을 이 원리의 적용 범위를 더 시험할 사례로 든다. [§VI, PDF p. 8][limits]

**확인 제안.** 양손으로 방향과 진행량을 정하는 조작 방식, 로봇 observation, 시연 수와 objective를 고정하고 노브의 저항 토크만 켜거나 끌 수 있다. 같은 초기 자세 분포에서 성공률·peak force·SCR을 함께 재면 힘을 손으로 돌려주는 경로의 추가 이득을 추정할 수 있다. [§III-A–B][coupling]

[intro]: https://arxiv.org/pdf/2612.16675v1#page=1
[coupling]: https://arxiv.org/pdf/2612.16675v1#page=3
[knob]: https://arxiv.org/pdf/2612.16675v1#page=4
[hardware]: https://arxiv.org/pdf/2612.16675v1#page=5
[evaluation]: https://arxiv.org/pdf/2612.16675v1#page=6
[results]: https://arxiv.org/pdf/2612.16675v1#page=7
[limits]: https://arxiv.org/pdf/2612.16675v1#page=8

### 관련 논문

- [FINEST가 정밀 삽입에서 힘 피드백의 효과를 검증하는 방법](/paper/p/2612.04960/)
- [CoFD가 손목 힘과 실제 변위를 짝짓는 방법](/paper/p/2612.21396/)
- [ForceLab에서 손목 힘의 이력이 도움이 되는 조건](/paper/p/2612.28978/)
