---
layout: paper-brief
nav_exclude: true
section: paper
title: "TACT: Tactile Adaptive Control by Tuning Generative Noise for Dexterous Hands"
description: "TACT adjusts a robot hand’s grip mid-motion by steering a flow policy’s noise with touch. It held or moved cups in 65 of 80 trials versus 41 for force-conditioned flow."
paper_id: "arxiv:2612.14276"
permalink: /paper/p/2612.14276/
comment_id: paper-2612.14276
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Jingliang Li", "Jindou Jia", "Yuman Gao", "Jiahua Dong", "Yuxuan Hu", "Tuo An", "Jinpeng Liu", "Daoyuan Zhu", "Bofan Lyu", "Jiayi Li", "Jianfei Yang"]
affiliations: ["Sharpa Robotics", "Nanyang Technological University"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.14276v1
aliases: ["TACT", "Force-indexed noise", "Tactile noise tuning", "Real-time chunk interpolation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.14276v1
  - label: Author project, videos and interactive results
    url: https://jingliangli.com/TACT/
summary: "TACT trains one direction in a flow policy’s starting noise to control how firmly a hand grasps, allowing fingertip feedback to tighten the grip midway through an action chunk. On a physical hand, TACT held or transported cups in 65 of 80 trials, compared with 41 of 80 for force-conditioned flow matching."
summary_ko: "TACT는 flow policy의 초기 noise 한 방향에 쥐는 힘의 순위를 학습시켜 손끝의 힘이 달라지면 현재 action chunk 도중에도 파지를 조절한다. 실물 컵을 쥐거나 옮긴 80회에서 TACT는 65회, Force-conditioned flow matching은 41회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.controller, artifact.policy, mechanism.flow-matching, learning.imitation-learning, objective.velocity-prediction, execution.action-chunking, goal.control-responsiveness, goal.contact-safety]
featured_tags: [mechanism.flow-matching, signal.fingertip-3d-force, use.controller-feedback, execution.action-chunking, metric.real-robot-success-rate]
conditions:
  - label: "Simulation training · force-ranked two- and three-finger scripted demonstrations"
    source: "§§3–4.1, Eq. (1), Fig. 1 and Appendix B"
    tags: [methodrole.proposed-method, backbone.mlp, objective.velocity-prediction, learning.imitation-learning, mechanism.flow-matching, envframework.isaac-lab, collectionmethod.scripted-collection, action.joint-position, annotation.force-label]
    sensors:
      - [site.fingertip, granularity.per-finger, signal.normal-force, origin.simulated, stage.data-collection]
  - label: "TACT · four Isaac Lab box-holding tasks with hidden load, friction or break threshold"
    source: "§§5.1–5.2, Fig. 2 and Appendix B, five seeds and 4,800 episodes per method"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, backbone.mlp, mechanism.flow-matching, eef.dexterous-hand, morphology.five-finger, modality.proprioception, task.grasping, object.sustained-contact, object.fragile-object, object.partial-observability, robust.force-perturbation, unseen.unseen-object, exposure.held-out, action.joint-position, execution.action-chunking, execution.closed-loop, execution.asynchronous-inference, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, signal.normal-force, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "Standard FM · same simulated tasks, demonstrations, residual MLP and executor"
    source: "§5.1, Fig. 2 and Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, backbone.mlp, mechanism.flow-matching, modality.proprioception, action.joint-position, task.grasping, learning.imitation-learning, ablation.data-matched, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Tactile-input FM · fingertip readings enter the simulation policy as observations"
    source: "§5.1, Figs. 2 and 5, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, backbone.mlp, mechanism.flow-matching, modality.proprioception, action.joint-position, task.grasping, ablation.data-matched, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Force-conditioned FM · force command held at its training mean in simulation"
    source: "§5.1 and Fig. 2, ordinary force-conditioned baseline"
    tags: [methodrole.baseline, evalenv.simulation, envframework.isaac-lab, backbone.mlp, mechanism.flow-matching, eef.dexterous-hand, action.joint-position, task.grasping, ablation.data-matched, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Steered Force-conditioned FM · feedback and chunk interpolation act on the force in newtons"
    source: "§§5.1–5.2, Table 1 and Fig. 6"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, backbone.mlp, mechanism.flow-matching, action.joint-position, task.grasping, execution.action-chunking, execution.closed-loop, probe.controlled-ablation, robust.force-perturbation, statistics.multiple-seeds, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "TACT with slow path only or fast path only · added inference delay on Load Cycle"
    source: "§5.2 and Table 1, +200 ms column"
    tags: [methodrole.ablation, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.grasping, execution.action-chunking, protocol.closed-loop-rollout, probe.controlled-ablation, robust.latency-shift, statistics.confidence-interval, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-finger, signal.3d-force, origin.simulated, use.controller-feedback]
  - label: "Quantile-law check · fixed noise coordinates and inversion of held-out simulated demonstrations"
    source: "§4.1, Fig. 3, §5.2 and Appendix A.3"
    tags: [methodrole.proposed-method, evalenv.simulation, envframework.isaac-lab, eef.dexterous-hand, task.grasping, mechanism.flow-matching, protocol.theoretical-proof, exposure.held-out]
  - label: "Physical TACT · Steel Ball Pouring, 20 rising-load cup holds"
    source: "§§5.1 and 5.3, Fig. 7(a,c)"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.grasping, task.pouring, robust.force-perturbation, object.sustained-contact, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.3d-force, signal.normal-force, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Physical TACT · Blind Cup, 20 empty, 20 medium (200 g) and 20 heavy (300 g) transports"
    source: "§§5.1 and 5.3, Fig. 7(b,c)"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, task.grasping, task.pick-and-place, object.partial-observability, object.sustained-contact, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.3d-force, signal.normal-force, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Physical Standard FM · same four pouring and transport conditions, 20 trials each"
    source: "§§5.1 and 5.3, Fig. 7(c)"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, mechanism.flow-matching, task.grasping, task.pouring, task.pick-and-place, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical Force-conditioned FM · same four pouring and transport conditions, 20 trials each"
    source: "§§5.1 and 5.3, Fig. 7(c)"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, morphology.five-finger, mechanism.flow-matching, task.grasping, task.pouring, task.pick-and-place, learning.imitation-learning, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.14276/images/tact-force-indexed-noise.webp
    alt:
      en: "Grasps ranked by force, a Gaussian force axis, five generated action chunks, and feedback from fingertip contact forces."
      ko: "Grasp mode 안에서 파지력을 정렬한 시연과 Gaussian force axis, 다섯 action chunk, fingertip contact force로 닫힌 제어 루프."
    caption:
      en: "Read the upper left within each row of grasps. Rank chooses one coordinate in the noise. The slow arrow recenters the five candidate chunks, while the fast arrow selects the joint target for the current control step."
      ko: "왼쪽 위에서 같은 줄의 파지를 따라가면 힘 순위가 noise의 한 좌표에 대응한다. Slow 화살표는 다음 다섯 chunk의 중심을 갱신하고 fast 화살표는 현재 control step에 보낼 joint target을 고른다."
    locator: "Fig. 1 · PDF p. 4"
    source: https://arxiv.org/html/2612.14276v1#S3.F1
  - image: /paper/p/2612.14276/images/tact-load-cycle.webp
    alt:
      en: "Time series of grip force and the force coordinate during two applications and removals of a hidden load."
      ko: "숨겨진 하중을 두 차례 가하고 뺄 때 grip force와 force coordinate가 변하는 Load Cycle 시계열."
    caption:
      en: "Follow the load-on and load-off lines from the upper to the lower plot. The green coordinate rises again on reloading and falls after unloading. Hatching measures excess force saved relative to holding the coordinate at +2. These are medians and interquartile bands for two-finger holds over three seeds."
      ko: "세로선에서 위의 grip force와 아래의 좌표를 함께 읽는다. 재부하 때 좌표가 다시 올라가고 하중을 빼면 내려간다. 빗금은 좌표를 +2에 고정했을 때보다 줄인 초과 힘이다. 두 손가락 파지, 세 seed의 중앙값과 사분위 구간이다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/html/2612.14276v1#S5.F5.fig1
  - image: /paper/p/2612.14276/images/tact-grasp-preservation.webp
    alt:
      en: "Fingers in contact, box rotation and aggregate changes for a steered force condition and TACT in simulation."
      ko: "Simulation에서 steered force condition과 TACT가 쥔 상자의 회전, 접촉한 손가락, 파지 변화 빈도."
    caption:
      en: "In the upper strip, the middle finger joins and the box reaches 21° two seconds after full load. In the lower strip, the same two fingertips remain in contact and the box is at 7°. The rotation bars use retained boxes and omit Blind Box for the 15° comparison."
      ko: "윗줄은 최대 하중 후 중지가 접촉하면서 2초 뒤 상자가 21° 돌아간다. 아랫줄은 같은 두 손가락이 접촉한 채 7°에 머문다. 오른쪽 15° 회전 비교는 상자를 유지한 경우 중 Blind Box를 제외한 집계다."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/html/2612.14276v1#S5.F6
  - image: /paper/p/2612.14276/images/tact-cup-trials.webp
    alt:
      en: "Physical hand holding and moving cups with four loads, alongside the success rates of three methods."
      ko: "실물 손으로 컵을 들고 하중을 늘리거나 접시로 옮긴 네 조건과 세 방법의 success rate."
    caption:
      en: "The right hand holds the receiving cup in Steel Ball Pouring. In Blind Cup the hand must place the cup on the plate. Each group contains 20 attempts per method. The 200 g and 300 g conditions contribute the largest transport gaps."
      ko: "Steel Ball Pouring에서는 오른손이 쇠구슬을 받는 컵을 쥔다. Blind Cup에서는 컵을 접시에 놓는다. 각 조건은 방법당 20회이며 200 g과 300 g에서 운반 성능 차이가 커진다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/html/2612.14276v1#S5.F7
---

## At a Glance

- **Problem.** A hand holding a cup must tighten as the cup fills. Demonstrations at several grip forces can teach the hand how to hold firmly but leave it without a way to request a firmer version of its current grasp.
- **Contribution.** TACT gives a flow-matching policy a coordinate that fingertip feedback can steer as the load changes. The policy generates the joint targets that produce the new grip.
- **Novelty.** Each demonstration receives a starting-noise coordinate according to its force rank among similar grasps. Five chunks share the remaining noise and offer different grip strengths for the next control step.
- **Evidence.** On four physical cup conditions, TACT succeeded in 65/80 trials, force-conditioned flow matching in 41/80 and standard flow matching in 30/80. On the simulated box tasks it achieved 85.7% success across 4,800 episodes per method.
- **Limitation.** Hardware results cover holding and transporting cups. The contact-set measurements and the experiment that adds 200 ms to each inference come from simulation.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

In the authors’ Load Cycle task a simulated hand already has a box between its fingers when an unannounced 6 N load starts to build. Each load phase has a one-second ramp and a two-second hold. The hand should press harder during loading, relax after unloading and be ready when the load returns. A strategy that always squeezes as hard as possible spends unnecessary force during the quiet intervals and puts fragile objects at risk. The demonstrations offer different grip strengths, but the scripted expert never adjusts its grip in response to touch. To see how an adaptive response can be learned from that material, it helps to follow the path from a recorded hold to one joint target sent during the load change. [Task and demonstrations, Appendix B][appendix-b]

### How a demonstration gives one noise coordinate meaning

A demonstration supplies an observation, a chunk of upcoming joint targets, a grasp mode, context such as box width, and a scalar force label. To form the label, sum the normal forces of the fingertips at each instant and average that sum over the hold. A two-finger grasp and a three-finger grasp can produce very different forces even when each is firm for its own mode. Giving the policy an absolute command in newtons can therefore cue which fingers to use. TACT orders each demonstration among those with the same mode and nearby contexts. Its relative rank indicates how firmly that particular grasp was executed. [§§3–4.1][pairing] · [Appendix B][appendix-b]

The output chunk has one joint target per controlled joint at each of H future steps. The flow starts from noise of the same flattened dimension and learns a velocity field taking that noise to the demonstrated action. The authors draw one random unit direction and keep it for training and execution. If a demonstration has force quantile q, its scalar coordinate s along that direction is the inverse standard normal cumulative distribution applied to q. A median therefore maps to zero in each grasp mode. The rest of the noise is an independent Gaussian draw in the perpendicular subspace. For a training example the model sees the observation, a time sampled between zero and one, and the corresponding straight-line mixture of noise and demonstrated action. The squared velocity error compares its output with the action minus the starting noise. The residual MLP and loss have the same form as ordinary flow matching. Changing the noise paired with the example changes what a later choice of s can command. [§3, Eq. (1)][problem] · [Algorithm 1][algorithm]

The quantile claim has a condition worth keeping when interpreting the results. In the ideal flow that minimizes this loss, s must be recoverable from the intermediate sample and observation at each time before the demonstrator endpoint. One sufficient case is that variation between demonstrated chunks at a given observation is perpendicular to the force axis. A randomly drawn axis meets this only approximately in practice. With a continuous within-mode force distribution and the assumptions of the proposition, choosing s requests the corresponding quantile of that mode and context. The same s can therefore yield different newton values for different grasps. Neither a particular force in newtons nor perfect preservation of finger contacts follows from choosing a random axis in a finite network. The authors test those properties separately. [§4.1 and Eq. (2)][pairing] · [Appendix A.3][proof]

### What the hand does when the box becomes heavier

The simulated policy can observe proprioception, its preceding target, the object's pose and size, and a phase clock. A scripted base moves the wrist. Now follow the two-finger hold during loading. Each contacting pad contributes a three-dimensional force vector and a surface normal. Summing the projections onto the pad normals measures grip force G. Summing the force vectors themselves cancels opposing squeeze forces and estimates the load that the hand supports. The controller uses the filtered vertical component for weight and the filtered magnitude for disturbances, including a sideways push. A conservative friction estimate is reduced when there is evidence of slip. The robot does not receive the hidden 6 N value. [§4.2][feedback] · [Appendix B][appendix-b]

The required grip is the greatest of three bounds. One keeps contact for the current grasp mode. A second divides the estimated vertical load by estimated friction and adds a 25% margin. A third applies a 20% margin to the full load divided by friction, so a sideways disturbance can take over from the weight term. In each control step a positive deficit between required and measured grip drives s upward. A feed-forward term uses the change in the vertical-load bound to respond as the load builds. A positive force-per-coordinate slope, measured by grasp mode and refined online, converts the correction from newtons to coordinate units. The controller clips s to the demonstrated range. No network weights are updated during this loop. [§4.2, Eqs. (3)–(4)][feedback]

A load change, slip, over-pressure or the periodic deadline starts a new inference alongside the control loop. It produces five H-step chunks at offsets of −1, −0.5, 0, +0.5 and +1 around the current coordinate. They share the observation and residual noise. The controller can already use a returned batch while a new one is being computed. At each control step it finds the two available chunks that bracket the latest force coordinate and blends the joint targets from the same time row in both. The row counts elapsed control steps from the start of that batch. Thus a late result enters at the time the hand has actually reached. For example, with a batch centered at zero, a new coordinate of +0.25 gives the 0 and +0.5 candidates equal weight. The next tactile reading changes the weights again, so a force correction can reach the fingers inside the current action chunk. [Algorithm 1][algorithm] · [§4.3][interpolate]

After unloading, the controller can ease its grip once measured force has exceeded the requirement by a margin for a short time without slip. Relaxation is rate-limited to avoid throwing away a stable hold. The load returns, the vertical-load bound rises again, and the same mechanism tightens the two-finger grasp. The median time to reach 90% of the grip-force increase was 0.98 s. Over the cycle, excess force above the requirement was 63.0% of that used by TACT with s held at +2. For the episode to count, the box must stay in the hand intact until the end. Its translation and rotation must also stay within 7.7 mm and 12.7° of the initial pose during the first application of load. A grasp that never forms or a safety stop counts as a failure. [Fig. 4][fig4] · [§5.1][setup] · [Appendix B][appendix-b]

{% assign cycle = page.figures[1] %}{% include paper-figure.html figure=cycle lang="en" %}

## Evidence

### Why keeping the box can still be a failed grasp

The four Isaac Lab tasks use a 22-DoF hand with five fingertip pads and unseen box instances. Steady Load adds 6 N once, Load Cycle adds it twice with an unloading interval, Blind Box varies the weight, fragility or friction of look-alike boxes, and Fragile Load combines loading with an unknown break threshold. The main comparison uses five training seeds and 4,800 episodes per method across the suite. The methods share the simulated demonstrations, residual MLP architecture and executor. Standard FM achieved 57.3% success. Tactile-input FM, which feeds fingertip readings into the network, reached 60.5%. Force-conditioned FM, with its scalar condition fixed at the training mean during evaluation, reached 73.0%. TACT reached 85.7%, a gain of 12.7 percentage points over the latter, with a 95% object-bootstrap interval of 8.6 to 16.9 points. The steered methods also use a declared object class for protective behaviors. Removing the class-dependent behaviors changed TACT from 85.5% to 85.7% on the development set. [Fig. 2][fig2] · [§§5.1–5.2][setup] · [Appendix B][appendix-b]

A different experiment asks whether the feedback controller alone explains the gain. Here the force-conditioned baseline also gets tactile steering and chunk interpolation, acting on its force command in newtons. TACT steers the within-mode rank. In the illustrated Steady Load trial, the steered force condition recruits the middle finger as the box gets heavier. At full load the box has rotated 8°, then 13° one second later and 21° two seconds later. TACT keeps the thumb and index finger in contact, with corresponding rotations of 9°, 8° and 7°. The set of contacting fingers changed in 1,694 of 5,120 holds when the controller steered the force condition. It changed in one of 5,120 holds when the controller steered the noise coordinate. Among retained boxes, 53.3% rotated beyond 15° under the steered baseline versus 7.1% with TACT, excluding Blind Box in this rotation comparison. A drop-only metric would miss the box turning in the hand. Success for the steered force condition was 38.4% on the four-task pose-sensitive score. This is a separate baseline from the fixed-condition policy that scored 73.0%. [Fig. 6][grasp] · [Table 1][table1]

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="en" %}

Two checks separate what the coordinate encodes from how quickly it can be used. At four fixed s values before the Steady Load perturbation, the largest difference between median measured grip force and the predicted quantile was 0.8 N. Running held-out demonstrations backward through the flow recovered force ranks with mean Spearman correlations of 0.914 for two-finger and 0.900 for three-finger grasps. For timing, one five-candidate inference took a median of 36.9 ms on an RTX PRO 6000, while one control step took 20.8 ms. Across all four tasks, recentering without interpolation achieved 79.8%, interpolation around a fixed center achieved 79.1% and the full method achieved 85.7%. With an extra 200 ms on every inference in Load Cycle alone, those rates were 67.0%, 79.6% and 82.9%. Under this delay, using the latest tactile reading within a chunk added 15.9 points over recentering alone. [Fig. 3][fig3] · [Table 1][table1] · [Appendix B][appendix-b]

### Which physical cups accounted for the gain?

The physical hand has 22 degrees of freedom and a six-axis tactile sensor at each fingertip. The controller equations use the force vectors and their projections on the pad normals. They specify a gravity direction for the vertical load estimate and give no torque term. All three methods learned from demonstrations on this robot, and none received camera images. In Steel Ball Pouring the right hand has to keep the receiving cup until the pour ends. In Blind Cup it has to deliver the cup to a plate with its load undisclosed. The four rows below convert the plotted percentages to successes out of the 20 trials in each condition. [§5.1][setup] · [Fig. 7][hardware]

| Physical task and condition | Standard FM | Force-conditioned FM | TACT | TACT gain over force-conditioned FM |
| --- | ---: | ---: | ---: | ---: |
| Steel Ball Pouring, load rises during hold | 4/20 | 9/20 | 16/20 | +35 points |
| Blind Cup, empty | 18/20 | 18/20 | 19/20 | +5 points |
| Blind Cup, 200 g | 8/20 | 11/20 | 17/20 | +30 points |
| Blind Cup, 300 g | 0/20 | 3/20 | 13/20 | +50 points |
| All four conditions | 30/80 | 41/80 | 65/80 | +30 points |

The empty cup accounts for only one additional success over force conditioning. The heavy cup accounts for ten, although TACT still failed to deliver it in seven of 20 trials. Pooling the four equal-sized conditions gives 81.3% versus 51.3% as rounded in the paper, with a reported two-proportion z of 4.01 and p < 0.001. This comparison measures whether the hand finished the two cup tasks. It supplies neither the physical finger-contact change counts nor a real-robot timing ablation to accompany the simulation measurements. [§5.3][real-results] · [Fig. 7][hardware]

{% assign physical = page.figures[3] %}{% include paper-figure.html figure=physical lang="en" %}

## Further Analysis

TACT is useful when a robot has already chosen effective contact points and the quantity it needs to vary is the squeeze. Ranking strength within each grasp mode gives a feedback controller a variable it can adjust while retaining the variation in grasp style present in the demonstrations. [§4.1][pairing] · [Fig. 6][grasp]

**Limitation (authors).** The authors leave physical tests of grip controllability and real-time response for future work. [§6][conclusion]

**Proposed check.** On the same physical cup and initial two-finger grasp, apply a repeatable load at matched inference delays with interpolation on and off, then record which fingers remain in contact, the cup’s rotation and the time to restore grip force.

### Related Papers

- [How TouchCompass adjusts current and future actions with touch](/paper/p/2612.13532/)
- [How T-Rex uses fingertip feedback to revise a motion in progress](/paper/p/2606.17055/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 컵에 내용물이 차면 손은 컵을 쥔 채 힘을 더 줘야 한다. 여러 세기의 파지를 시연해도 policy에는 이미 접촉 중인 손가락으로 좀 더 단단히 쥐라고 지시할 수단이 없을 수 있다.
- **기여.** TACT는 flow-matching policy의 동작 생성 과정에 fingertip feedback으로 조절할 수 있는 force coordinate를 만든다. 하중이 바뀌면 그 좌표를 움직이고, 바뀐 세기로 쥐는 데 필요한 joint target은 policy가 생성한다.
- **Novelty.** 비슷한 조건에서 같은 손가락으로 쥔 시연끼리 grip force 순위를 매겨 초기 noise의 한 좌표에 대응시킨다. 나머지 noise는 공유하고 이 좌표만 달리한 다섯 action chunk가 현재 동작을 조절할 후보가 된다.
- **검증.** 실물 컵 네 조건에서 TACT는 65/80회, Force-conditioned FM은 41/80회, Standard FM은 30/80회 성공했다. 상자를 쥐는 simulation에서는 방법당 4,800 episode를 평가해 TACT가 85.7%를 기록했다.
- **한계.** 실물에서는 컵을 유지하고 운반하는 두 과제를 시험했다. 접촉 손가락이 바뀐 빈도와 inference마다 지연 200 ms를 추가한 비교는 simulation 결과다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

저자들의 Load Cycle에서는 손이 상자를 쥐고 있는 도중 6 N의 하중이 걸리기 시작한다. 하중이 바뀌는 각 구간에는 1초의 ramp와 2초의 유지 시간이 있다. 손에는 하중을 건 시각이나 크기를 알려 주지 않는다. 상자가 무거워질 때는 더 단단히 쥐고 하중을 빼면 힘을 풀었다가, 다시 무거워지면 접촉을 유지하며 조여야 한다. 시종일관 힘껏 쥐면 가벼운 구간에도 초과 힘을 쓰고 깨지기 쉬운 물체에는 부담이 된다. 그런데 학습용 scripted expert는 시연마다 다른 세기로 쥘 뿐, 촉각을 받아 쥐는 힘을 바꾸는 예를 보여 주지 않는다. 학습할 때 한 번의 파지를 어떻게 기록했는지부터 따라가면, 이런 시연으로도 실행 중 하중에 반응할 수 있는 이유가 드러난다. [과제와 시연, Appendix B][appendix-b]

### 한 번의 파지가 초기 noise에 남기는 값

시연 하나에는 observation, 앞으로 보낼 joint target의 연속인 action chunk, 어느 손가락이 접촉하는지 나타내는 grasp mode, 상자 폭 같은 context와 grip force label이 들어 있다. 매 순간 접촉한 손가락의 normal force를 합하고, 파지를 유지한 구간에서 그 합을 시간 평균한 값이 label이다. 두 손가락으로 쥔 시연과 세 손가락으로 쥔 시연은 각자 꽤 단단한 파지여도 총힘이 다를 수 있다. 모든 시연에 같은 뉴턴 단위의 지시를 주면 큰 힘이 필요한 장면과 손가락 셋을 써야 하는 장면이 데이터에서 겹친다. TACT는 같은 grasp mode에서 context가 가장 가까운 시연끼리 묶어 순위를 매긴다. 이렇게 얻은 값은 같은 형태로 쥔 시연 중에서 **얼마나 단단히 쥐었는가**를 나타낸다. [§§3–4.1][pairing] · [Appendix B][appendix-b]

생성할 chunk에는 H개의 미래 시점마다 제어하는 각 관절에 보낼 target이 하나씩 있다. Flow matching은 이를 펼친 것과 같은 차원의 noise에서 출발해 시연 동작에 도착하도록 velocity field를 학습한다. 저자들은 단위벡터 하나를 무작위로 뽑아 학습과 실행에 공통으로 쓸 방향을 정한다. 시연의 힘이 그룹에서 차지하는 분위수가 q이면 표준정규분포의 누적분포함수를 거꾸로 적용해 그 방향의 좌표 s를 정한다. 가령 두 손가락 파지의 중앙값도, 세 손가락 파지의 중앙값도 s가 0이다. 축과 직교하는 나머지 방향에는 독립 Gaussian noise를 뽑는다. 학습할 때는 0과 1 사이에서 시간을 뽑고 그 시간에 맞춰 초기 noise와 시연 동작을 선형으로 섞는다. Residual MLP는 observation, 이 중간값, 시간을 받고 velocity를 예측한다. Loss는 예측값과 ‘시연 동작에서 초기 noise를 뺀 벡터’의 제곱 오차다. 기존 flow matching의 network와 loss를 쓰면서도, 어떤 시연에 어떤 noise를 짝지었는지가 실행 때 s로 조절할 수 있는 양을 바꾼다. [§3, Eq. (1)][problem] · [Algorithm 1][algorithm]

저자들이 증명한 quantile law에는 조건이 있다. Loss를 최소화하는 이상적인 flow에서 동작에 도달하기 전의 모든 시점에 중간 샘플과 observation만으로 s를 복원할 수 있어야 한다. 같은 observation에서 가능한 시연 동작의 차이가 force axis와 직교하면 이 조건을 만족한다. 실제로 무작위로 정한 축에서는 그 관계가 근사적으로만 성립한다. 같은 mode·context 안의 force 분포가 연속이고 위 가정들을 만족할 때, s를 정하면 그 그룹에서 표준정규 누적확률에 대응하는 분위수의 힘을 얻는다. 같은 s가 서로 다른 파지에서 서로 다른 뉴턴값이 되는 이유다. 학습한 유한한 network에서 실제 힘이 분위수를 얼마나 잘 따르는지와, 손가락 접촉까지 보존되는지는 각각 측정해야 한다. [§4.1, Eq. (2)][pairing] · [Appendix A.3][proof]

### 상자에 하중이 걸린 순간부터 다음 joint target까지

Simulation에서는 policy에 proprioception, 직전 joint target, 물체의 pose와 크기, 동작 phase의 시계가 들어간다. 손목은 미리 정한 경로를 따르는 base가 옮긴다. 두 손가락으로 쥔 상자에 하중이 걸리면, controller는 접촉한 각 fingertip pad의 3D force와 표면 normal을 이용한다. 손끝의 힘을 각각 normal 방향에 투영한 뒤 스칼라를 합하면 현재 쥐는 힘 G다. 반면 힘 **벡터**를 그대로 합하면 서로 마주 누르는 내력이 상쇄되고 손이 지지하는 외력을 추정할 수 있다. 이 합력의 수직 성분을 필터링하면 무게가 얼마나 늘었는지 알 수 있고, 전체 크기를 쓰면 옆에서 가하는 힘도 반영한다. 마찰계수는 보수적인 값에서 시작해 미끄러짐의 근거가 생길 때 낮춘다. 손은 실험자가 건 6 N이라는 정답을 읽지 않고도 하중 변화를 감지할 수 있다. [§4.2][feedback] · [Appendix B][appendix-b]

필요한 grip force는 세 하한 중 가장 큰 값이다. 첫째는 현재 grasp mode에서 pad 접촉을 유지할 최소 힘이다. 둘째는 수직 하중 추정값을 마찰계수로 나눈 뒤 여유 25%를 더한 값이다. 셋째는 합력의 전체 크기를 마찰계수로 나눈 뒤 여유 20%를 더한 값이어서, 옆에서 밀면 수직 성분만 쓸 때보다 큰 힘을 요구할 수 있다. 제어 주기마다 필요한 힘보다 측정한 힘이 작으면 그 차이만큼 s를 높이는 feedback이 걸린다. 수직 하중 하한의 변화량을 쓰는 feed-forward도 더하므로, 이미 파지력이 모자라야만 대응을 시작하는 것은 아니다. 이렇게 얻은 뉴턴 단위 보정량을 grasp mode마다 측정하고 실행 중 갱신한 양의 기울기로 나누어 s 단위로 환산한다. 좌표는 시연이 다룬 범위 안에 제한하며, 이 과정에서 policy weight를 갱신하지 않는다. [§4.2, Eqs. (3)–(4)][feedback]

하중 변화, 미끄러짐, 과압을 감지하거나 정해진 제어 주기 수가 지나면 제어 루프와 병행해 새 inference를 시작한다. 현재 s를 중심으로 −1, −0.5, 0, +0.5, +1만큼 떨어진 다섯 좌표에 대해 H-step chunk를 한 배치로 만든다. Observation과 축에 직교하는 residual noise는 다섯 후보에서 같다. 새 계산이 진행되는 동안에는 이미 반환된 후보를 쓸 수 있다. 제어 주기마다 최신 force coordinate의 양옆에 있는 두 chunk를 고르고, 두 chunk의 같은 시간 행에서 joint target을 꺼내 선형 보간한다. 이때 행 번호는 그 배치의 inference를 시작한 뒤 경과한 제어 스텝 수다. 결과가 늦게 도착하더라도 손이 이미 지나온 첫 행부터 다시 보내지 않는다. 예를 들어 배치의 중심이 0이고 최신 좌표가 +0.25라면 0과 +0.5에서 얻은 target에 절반씩 가중치를 준다. 다음 tactile reading을 받으면 같은 chunk 안에서도 가중치가 달라져 바로 다음 관절 명령에 힘 보정이 반영된다. [Algorithm 1][algorithm] · [§4.3][interpolate]

하중을 빼면 필요한 힘이 내려간다. 미끄러짐 없이 짧은 시간 동안 측정한 힘이 필요량보다 일정 여유만큼 클 때는 relaxation 규칙이 제한된 속도로 좌표를 낮춘다. 다시 하중을 걸면 수직 하한이 올라가고 같은 두 손가락으로 쥐는 힘이 커진다. 하중 도착 후 파지력 증가분의 90%에 이른 시간의 중앙값은 0.98초였다. 주기 전체에서 필요량을 넘겨 쓴 힘은 s를 +2에 고정해 계속 단단히 쥔 경우의 63.0%였다. 이 episode가 성공하려면 상자가 끝까지 손에 남아 있고 깨지지 않아야 한다. Load Cycle의 첫 하중 구간에는 초기 pose에 비해 이동 7.7 mm와 회전 12.7°의 한계도 지켜야 한다. 애초에 파지를 만들지 못하거나 안전장치가 손을 멈춘 경우도 실패로 집계한다. [Fig. 4][fig4] · [§5.1][setup] · [Appendix B][appendix-b]

{% assign cycle = page.figures[1] %}{% include paper-figure.html figure=cycle lang="ko" %}

## 검증 결과

### 상자를 떨어뜨리지 않아도 파지가 실패하는 이유

Isaac Lab에서 22-DoF hand와 다섯 fingertip pad로 학습·튜닝에 쓰지 않은 상자를 쥐었다. 저자들이 만든 과제 중 Steady Load는 6 N을 한 번 가한다. Load Cycle은 하중을 가했다가 뺀 뒤 다시 가한다. Blind Box에는 생김새가 비슷한 무거운 상자, 깨지기 쉬운 상자, 미끄러운 상자가 있다. Fragile Load는 하중을 받으면서도 공개되지 않은 파손 한계를 넘으면 깨진다. 네 과제를 합쳐 방법당 4,800 episode, 학습 seed 다섯 개를 평가했다. 공통 조건은 scripted demonstration, residual MLP 구조와 executor다. Standard FM의 success rate는 57.3%, 손끝 측정값을 network에 직접 넣는 Tactile-input FM은 60.5%, force condition을 학습 집합 평균으로 고정한 Force-conditioned FM은 73.0%였다. TACT는 85.7%로 가장 높은 기준선보다 12.7%p 높았고, 물체 단위 bootstrap으로 구한 차이의 95% 신뢰구간은 8.6~16.9%p였다. 좌표나 조건을 실시간으로 조절하는 방법에는 안전 동작을 위해 사전에 선언한 물체 종류도 들어간다. 이 정보에 의존하는 동작을 뺀 개발 집합 확인에서는 TACT가 85.5%에서 85.7%가 되었다. [Fig. 2][fig2] · [§§5.1–5.2][setup] · [Appendix B][appendix-b]

별도 실험에서는 force condition을 쓰는 기준선에도 같은 tactile steering과 chunk interpolation을 적용했다. 기준선은 뉴턴 단위의 조건을 조절하고 TACT는 같은 grasp mode 안의 힘 순위를 조절한다. Steady Load의 예에서 기준선은 상자가 무거워지자 중지를 새로 접촉시켰다. 최대 하중에서 8°였던 회전이 1초 후 13°, 2초 후 21°로 커졌다. TACT는 엄지와 검지 접촉을 유지했고 같은 세 시점에서 9°, 8°, 7°였다. 전체 5,120회 파지 중 뉴턴 조건을 조절하자 1,694회에서 접촉 손가락 구성이 달라졌고, force coordinate를 조절한 경우에는 한 번 달라졌다. 상자를 손에 유지한 파지 중 Blind Box를 제외하고 15° 넘게 돌아간 비율은 각각 53.3%와 7.1%였다. 낙하 여부만 세면 손 안에서 상자가 돌아간 차이가 사라진다. Pose까지 채점하는 네 과제에서 steered Force-conditioned FM은 38.4%를 기록했다. 73.0%는 force condition을 평균에 고정했던 앞선 비교의 수치다. [Fig. 6][grasp] · [Table 1][table1]

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="ko" %}

좌표가 실제로 힘과 대응하는지 검증하기 위해 Steady Load에서 s를 네 값에 각각 고정했다. 하중을 걸기 전의 grip force 중앙값과 이론이 예측한 분위수의 최대 차이는 0.8 N이었다. 학습에서 제외한 시연을 반대 방향으로 flow에 통과시켜 얻은 좌표와 그 시연에 매긴 힘 순위의 Spearman 상관은 두 손가락 파지 0.914, 세 손가락 파지 0.900이었다. 실행 속도는 별도 문제다. RTX PRO 6000 한 장에서 다섯 chunk를 한 번에 만드는 시간의 중앙값은 36.9 ms로, 한 control step인 20.8 ms보다 길었다. 네 과제 전체에서 중심만 갱신하고 보간을 끄면 79.8%, 중심을 고정하고 보간만 하면 79.1%, 둘을 함께 쓰면 85.7%였다. Load Cycle 하나에서 매 inference에 200 ms를 더하자 같은 순서로 67.0%, 79.6%, 82.9%였다. 이 지연 조건에서는 다음 추론의 중심만 갱신할 때보다 현재 chunk에도 촉각 보정을 적용할 때 15.9%p 더 성공했다. [Fig. 3][fig3] · [Table 1][table1] · [Appendix B][appendix-b]

### 실물에서는 어떤 컵에서 차이가 커졌나

실물 손은 22자유도이며 각 손끝에 six-axis tactile sensor가 있다. 제어식은 pad별 contact-force vector와 normal 방향 성분을 사용한다. 수직 하중을 구하는 데에는 중력 방향을 사용하며 식에 torque 항은 없다. 비교한 세 방법은 모두 이 로봇에서 수집한 시연으로 학습했고 camera image를 받지 않았다. Steel Ball Pouring에서는 오른손으로 받는 컵을 고정해 쇠구슬을 마지막까지 받아야 한다. Blind Cup에서는 내용물의 무게를 모르는 상태로 컵을 들고 접시까지 옮겨야 한다. 원문의 조건별 success rate를 각 20회의 실제 성공 횟수로 환산하면 아래와 같다. [§5.1][setup] · [Fig. 7][hardware]

| 실물 과제와 조건 | Standard FM | Force-conditioned FM | TACT | Force-conditioned FM 대비 |
| --- | ---: | ---: | ---: | ---: |
| Steel Ball Pouring, 쥔 상태에서 하중 증가 | 4/20 | 9/20 | 16/20 | +35%p |
| Blind Cup, 빈 컵 | 18/20 | 18/20 | 19/20 | +5%p |
| Blind Cup, 200 g | 8/20 | 11/20 | 17/20 | +30%p |
| Blind Cup, 300 g | 0/20 | 3/20 | 13/20 | +50%p |
| 네 조건 합산 | 30/80 | 41/80 | 65/80 | +30%p |

빈 컵에서는 force condition을 쓰는 기준선보다 한 번 더 성공했고, 가장 무거운 컵에서는 열 번 더 성공했다. TACT도 가장 무거운 조건에서는 20회 중 7회 컵을 접시까지 운반하지 못했다. 조건별 시행 횟수가 같은 네 행을 합치면 논문의 반올림 기준으로 TACT가 81.3%, Force-conditioned FM이 51.3%다. 저자들이 보고한 두 비율의 z 통계량은 4.01이고 p < 0.001이다. 실물에서 이 비교가 보여 주는 것은 컵을 유지하거나 접시까지 옮길 확률이다. 손가락 구성이 바뀐 횟수와 inference 지연에 따른 응답 차이는 위의 simulation에서 측정했다. [§5.3][real-results] · [Fig. 7][hardware]

{% assign physical = page.figures[3] %}{% include paper-figure.html figure=physical lang="ko" %}

## 추가 분석

TACT가 겨냥한 상황은 이미 적절한 곳에 손가락을 댔고 쥐는 세기만 달라져야 하는 파지다. 각 grasp mode에 맞춰 힘의 순위를 정하는 학습법은 시연에 포함된 여러 파지 방식과 실행 중 controller가 조절할 변수를 함께 보존하는 방법을 보여 준다. [§4.1][pairing] · [Fig. 6][grasp]

**한계(저자).** 저자들은 force coordinate로 파지력을 조절할 수 있는지와 하중 변화에 얼마나 빨리 반응하는지를 실물에서 더 검증하는 일을 후속 연구로 남겼다. [§6][conclusion]

**확인 제안.** 실물에서 같은 컵과 두 손가락 초기 파지에 재현 가능한 하중을 걸고, 동일한 inference 지연에서 보간을 켠 조건과 끈 조건을 비교하면 접촉 손가락, 컵의 회전, 파지력 회복 시간 중 무엇이 달라지는지 확인할 수 있다.

[problem]: https://arxiv.org/html/2612.14276v1#S3
[pairing]: https://arxiv.org/html/2612.14276v1#S4.SS1
[algorithm]: https://arxiv.org/html/2612.14276v1#alg1
[proof]: https://arxiv.org/html/2612.14276v1#A1.SS3
[feedback]: https://arxiv.org/html/2612.14276v1#S4.SS2
[interpolate]: https://arxiv.org/html/2612.14276v1#S4.SS3
[appendix-b]: https://arxiv.org/html/2612.14276v1#A2
[setup]: https://arxiv.org/html/2612.14276v1#S5.SS1
[fig2]: https://arxiv.org/html/2612.14276v1#S4.F3.fig1
[fig3]: https://arxiv.org/html/2612.14276v1#S4.F3.fig2
[fig4]: https://arxiv.org/html/2612.14276v1#S5.F5.fig1
[grasp]: https://arxiv.org/html/2612.14276v1#S5.F6
[table1]: https://arxiv.org/html/2612.14276v1#S5.T1
[hardware]: https://arxiv.org/html/2612.14276v1#S5.F7
[real-results]: https://arxiv.org/html/2612.14276v1#S5.SS3
[conclusion]: https://arxiv.org/html/2612.14276v1#S6

### 관련 논문

- [TouchCompass가 촉각으로 현재와 다음 동작을 보정하는 방법](/paper/p/2612.13532/)
- [T-Rex가 손끝 피드백으로 실행 중인 동작을 수정하는 방법](/paper/p/2606.17055/)
