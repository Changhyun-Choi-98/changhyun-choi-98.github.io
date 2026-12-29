---
layout: paper-brief
nav_exclude: true
section: paper
title: "Unifying Fingertip Motion and Joint Posture for Dexterous Hand Retargeting"
description: "FlexoRT maps human finger bends to the joints a robot can drive. Why did removing its flexion loss improve pinch closure but hurt posture across eight hands?"
paper_id: arxiv:2612.44305
permalink: /paper/p/2612.44305/
comment_id: paper-2612.44305
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Juhan Park", "Yeoncheol Jang", "Joong-Gil Kim", "Junha Cha", "Hansol Park", "Kyungjae Lee", "Yong-Jae Kim", "Sungjoon Choi"]
affiliations: ["Korea University", "Korea University of Technology and Education", "WIRobotics", "RLWRLD"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44305v1
aliases: ["FlexoRT", "Flexion-Oriented ReTargeting"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44305v1
summary: "FlexoRT teaches a robot where to bend each finger by comparing how much of each joint’s travel the operator and robot use. In a glove replay across eight hands, removing that loss raised pinch closure from 87.0% to 90.3% while flexion correlation fell from 0.823 to 0.613."
summary_ko: "FlexoRT는 사람과 로봇이 각 관절의 가동 범위를 얼마나 썼는지 비교해 손가락 어디를 구부릴지 학습한다. 로봇 손 8종에 장갑 기록을 재생할 때 이 loss를 빼면 pinch closure는 87.0%에서 90.3%로 올랐지만 flexion correlation은 0.823에서 0.613으로 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method]
featured_tags: [topic.dexterous-manipulation, collectionmethod.teleoperation, learning.unsupervised-learning, transfer.cross-embodiment-transfer, evalenv.real-robot]
conditions:
  - label: "FlexoRT · one inverse kinematics network per finger · unpaired leader recordings"
    source: "§§III–IV, Fig. 2, Eqs. 1–6, pp. 2–4"
    tags: [methodrole.proposed-method, backbone.mlp, inference.single-step, inference.deterministic, learning.unsupervised-learning, action.joint-position, frame.wrist-frame, transfer.cross-embodiment-transfer, alignment.cross-embodiment, alignment.unpaired, adapt.input-extension, adapt.architecture-reuse, datasource.human-demonstrations, datasource.real-world-data, collectionmethod.motion-capture, dataunit.frame, granularity.per-finger, repro.hyperparameters]
  - label: "Frozen per-finger forward kinematics and whole-hand collision models from sampled configurations"
    source: "§§IV-A, IV-B and IV-E, Fig. 2, pp. 3–4"
    tags: [methodrole.frozen-tool, backbone.mlp, mechanism.regression, datasource.synthetic-data, collectionmethod.synthetic-generation, stage.training-only, granularity.per-finger, granularity.whole-hand, metric.pose-error]
  - label: "FlexoRT · MANUS Metaglove · kinematic replay across four serial and four coupled hands"
    source: "§§V-A to V-C, Tables II–III, pp. 4–7"
    tags: [methodrole.proposed-method, evalenv.offline-replay, sim.mujoco, protocol.offline-evaluation, protocol.automated-scoring, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, eefmodel.allegro-hand, eefmodel.wuji-hand, eefmodel.shadow-dexterous-hand, action.joint-position, dataunit.frame, dataunit.trajectory, collectionmethod.motion-capture, datasource.real-world-data, resourcerole.training-source, resourcerole.evaluation-source, exposure.seen]
    sensors:
      - [origin.derived, granularity.per-finger, use.training-target, stage.training-only]
      - [signal.contact-binary, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "FlexoRT · Meta Quest 3 tracking · kinematic replay on the same eight hand models"
    source: "§§V-A to V-C, Fig. 4, Tables II–III, pp. 4–7"
    tags: [methodrole.proposed-method, evalenv.offline-replay, sim.mujoco, protocol.offline-evaluation, protocol.automated-scoring, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, eefmodel.allegro-hand, eefmodel.wuji-hand, eefmodel.shadow-dexterous-hand, action.joint-position, dataunit.frame, dataunit.trajectory, collectionmethod.motion-capture, datasource.real-world-data, resourcerole.training-source, resourcerole.evaluation-source, exposure.seen]
    sensors:
      - [origin.derived, granularity.per-finger, use.training-target, stage.training-only]
      - [signal.contact-binary, origin.simulated, use.evaluation-only, stage.offline-assessment]
  - label: "GeoRT · geometric objectives on the same forward model and workspace · glove and tracker"
    source: "§III, §§V-A to V-C, Figs. 3–4, Tables II–III, pp. 2, 5–7"
    tags: [methodrole.baseline, backbone.mlp, learning.unsupervised-learning, inference.single-step, action.joint-position, evalenv.offline-replay, sim.mujoco, protocol.offline-evaluation, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, probe.matched-baseline, dataunit.frame]
  - label: "DexPilot, DexMV and SBR · per-frame solvers on the glove and tracker captures"
    source: "§II, Table I, §§V-A to V-C, Tables II–III, pp. 2, 5–7"
    tags: [methodrole.baseline, trainstage.training-free, action.joint-position, evalenv.offline-replay, sim.mujoco, protocol.offline-evaluation, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, dataunit.frame]
  - label: "Common recipe · MANUS glove · one-change retraining across all eight hands"
    source: "§IV-E, §V-D, Table IV, pp. 4, 7"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.offline-replay, sim.mujoco, protocol.offline-evaluation, evalcoverage.multi-embodiment-evaluation, eef.dexterous-hand, dataunit.frame]
  - label: "Capture radius · three forward kinematics model seeds and pinch drop"
    source: "§V-D, pp. 7–8"
    tags: [methodrole.ablation, probe.controlled-ablation, statistics.multiple-seeds, evalenv.offline-replay, protocol.offline-evaluation, eef.dexterous-hand, dataunit.frame]
  - label: "Allex · FlexoRT · two cubes, bulb rotation and paper tearing under live Quest 3 tracking"
    source: "Fig. 5, Table V, §V-E, pp. 7–8"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, collectionmethod.teleoperation, collectionmethod.motion-capture, inference.single-step, backbone.mlp, evalcoverage.multi-task-evaluation, task.grasping, task.assembly, object.rigid-object, object.deformable-object, object.sustained-contact, metric.success-rate, metric.cycle-time]
  - label: "Allex · DexMV, GeoRT and SBR · same three teleoperation tasks and operator"
    source: "Fig. 5, Table V, §V-E, pp. 7–8"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, collectionmethod.teleoperation, collectionmethod.motion-capture, evalcoverage.multi-task-evaluation, task.grasping, task.assembly, object.rigid-object, object.deformable-object, object.sustained-contact, metric.success-rate, metric.cycle-time]
figures:
  - image: /paper/p/2612.44305/images/fig2-flexort.png
    alt:
      en: "FlexoRT training paths from the operator’s fingertip and finger direction to predicted joints, then through frozen kinematics and collision networks to the losses."
      ko: "FlexoRT가 손끝 좌표와 손가락 방향으로 관절각을 예측하고 고정한 forward kinematics 및 collision network를 거쳐 loss를 계산하는 과정."
    caption:
      en: "Trace the dashed gradient arrows back to the inverse kinematics network. The upper arrow supplies flexion targets during training. The inference panel on the right needs only the six input coordinates per finger."
      ko: "점선을 따라가면 gradient가 inverse kinematics network로 돌아간다. 위쪽 화살표는 학습에 쓸 flexion target을 보낸다. 오른쪽 inference에서는 손가락마다 여섯 값만 받는다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.44305v1#page=3
  - image: /paper/p/2612.44305/images/fig4-replay.png
    alt:
      en: "Four instants of tracker replay on Allex and Robotis SH5, with human, DexMV, GeoRT and FlexoRT rows and circles marking bends, gaps and penetration."
      ko: "Allex와 Robotis SH5에 tracker 기록을 재생한 네 시점. 사람, DexMV, GeoRT, FlexoRT 순서로 관절 굽힘과 손끝 간격, penetration을 표시했다."
    caption:
      en: "In the second Allex column the thumb meets the middle finger in both lower rows. Follow the green index finger up those rows to see how differently the two methods bend a finger outside the pinch."
      ko: "Allex의 두 번째 열에서 아래 두 행 모두 엄지와 중지가 닿는다. 집기에 쓰지 않는 초록색 검지를 위아래로 비교하면 두 방법이 그 손가락을 얼마나 다르게 구부렸는지 보인다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.44305v1#page=6
  - image: /paper/p/2612.44305/images/fig5-allex.png
    alt:
      en: "Allex hands lifting two cubes, turning a bulb while holding its socket, and pulling a sheet of paper apart."
      ko: "Allex로 큐브 두 개를 들어 올리고 소켓을 쥔 채 전구를 돌리고 종이를 양쪽으로 당기는 세 가지 실물 실험."
    caption:
      en: "In the middle panel, look below the curved arrow. The lower hand wraps around the socket while the upper hand turns the bulb. The straight arrows on the right put both pinches under tension."
      ko: "가운데 사진에서 굽은 화살표 아래를 보면 한 손이 소켓을 감싸고 위쪽 손이 전구를 돌린다. 오른쪽에서는 양손이 종이를 집고 화살표 방향으로 당긴다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.44305v1#page=7
---

## At a Glance

- **Problem.** One hand has to wrap around a socket while the other screws in a bulb. Matching the fingertips can leave the middle of a finger clear of the socket.
- **Contribution.** FlexoRT learns to move each robot finger from a human recording without paired examples of the desired robot pose.
- **Novelty.** It pools the fractions of joint travel used by the human onto the joints the robot can drive. Those fractions guide training alongside fingertip motion and pinch contact.
- **Evidence.** On eight hand models driven by a glove recording, mean flexion correlation reached 0.88 for FlexoRT and 0.47 for GeoRT. In live teleoperation both lit the bulb in all five trials, averaging 20.0 and 50.0 seconds respectively.
- **Limitation.** One person ran the physical trials. On a second operator’s recording, both learned mappings lost the pinch.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where does a finger bend?

Try holding a socket steady while turning the bulb. The sides of the socket press against the **middle of the supporting fingers**. Another hand pose could put the fingertips in much the same places while leaving a gap along those fingers. A training loss that sees only the tips has little reason to prefer the wrap. Giving it more weight still leaves the two poses hard to tell apart. [§I](https://arxiv.org/pdf/2612.44305v1#page=1) · [Fig. 5b](https://arxiv.org/pdf/2612.44305v1#page=7)

Hand retargeting turns the operator’s pose into robot joint commands. The paper calls the operator the *leader* and the robot the *follower*. FlexoRT (Flexion-Oriented ReTargeting) separates two questions. What information can the leader supply on every frame? Which parts of the demonstrated bend can this follower reproduce? The answers travel along different arrows in Fig. 2.

| Path | What the model receives | What it produces |
| --- | --- | --- |
| Observation | One fingertip position and one unit vector along the first finger segment, both in the wrist frame | Six numbers per finger for the inverse kinematics (IK) network |
| Supervision | Bends measured in the same recording, normalized by ranges estimated once per operator | One target fraction per independently driven flexion joint |
| Inference | The current six numbers for each finger | Joint position targets for one frame, 15 driven joints on Allex, with the other five moving through joint coupling |

The authors fit a rotation and scale once for each leader–follower pair using mean fingertip positions. For the index finger, the direction points from the knuckle at the palm (MCP) toward the middle joint (PIP). Dividing this vector by its length keeps a short and a long finger comparable. Holding the tip still and moving the PIP changes that direction, so the IK network can tell the two poses apart. The thumb uses its metacarpal direction. [§III](https://arxiv.org/pdf/2612.44305v1#page=2) · [§IV-A, Eq. 2](https://arxiv.org/pdf/2612.44305v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.44305v1#page=5)

### Three human bends, two robot targets

In the authors’ index-finger example, the operator uses fractions **0.08, 0.55 and 0.74** of the available bend at the MCP, PIP and the last joint before the tip (DIP). Zero is open and one is fully bent. The knuckle stays almost straight while the fingertip curls in. Allex drives the MCP and PIP independently. Its DIP follows the PIP, so a third independent command would have nowhere to go. [§IV-C, pp. 3–4](https://arxiv.org/pdf/2612.44305v1#page=4)

FlexoRT averages the first two human fractions for the robot MCP and the last two for the robot PIP. The human PIP contributes to both targets. The displayed inputs give 0.315 and 0.645 by direct calculation. The paper reports targets of 0.31 and 0.65 and a resulting robot pose of 0.25 and 0.58. The robot still bends more toward the tip, but its knuckle bends farther than the operator’s. Those target fractions set a cost during training. The actual command comes from a network that must also move the tip and keep the pinch.

A finger with three independent flexion joints gets the three fractions individually. With just one it gets their mean. The rule applies finger by finger, even within a hand. The Tesollo index finger has three such joints and its little finger has two. For the thumb, the authors align the base, knuckle and end joint to the robot’s opposition, proximal and distal joints, dropping a leader axis if it moves through less than 35°. They evaluate opposition, the motion that brings the thumb across the palm, but leave its control to the fingertip objectives. [§IV-C](https://arxiv.org/pdf/2612.44305v1#page=3) · [§VI](https://arxiv.org/pdf/2612.44305v1#page=8)

### How training judges a predicted pose

The network needs a way to ask where its proposed angles would put the fingers. The authors sample each robot hand within its joint limits and fit two differentiable models. A per-finger forward kinematics (FK) model learns tip position and segment direction from 100,000 configurations free of self-penetration. A second model learns from 60,000 configurations of the whole hand to predict the deepest overlap between links in millimeters. The authors exclude pairs of middle links on different fingers from this check. Both are frozen. Gradients pass through them to update only the IK networks. All three kinds of network are three-layer multilayer perceptrons (MLPs) with 128 hidden units. [Fig. 2, §§IV-A–B](https://arxiv.org/pdf/2612.44305v1#page=3) · [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4)

Three groups of losses act on each proposed pose.

- **Fingertip geometry.** A small human motion should move the robot tip in the same direction. Second differences penalize abrupt changes along that motion. A Chamfer distance compares the predicted tip cloud with reachable positions sampled for FK. The remaining terms encourage pinching and penalize predicted self-penetration beyond 5 mm. [Eq. 1](https://arxiv.org/pdf/2612.44305v1#page=2) · [§IV-B](https://arxiv.org/pdf/2612.44305v1#page=3)
- **Posture.** Squared error pulls each robot fraction toward its pooled target. Matching their standard deviations across batch frames discourages a finger that bends at the right time but barely moves. A separate term can match sideways spread using the segment direction projected onto the normal to the bending plane. It excludes the thumb. [Eq. 3](https://arxiv.org/pdf/2612.44305v1#page=4)
- **Regularization.** The cosine of the angle between the first segment and the knuckle-to-tip vector captures overall curl. Other penalties align the first segment, discourage commands near joint limits and restrain the thumb. For adjacent frames the thumb penalty starts when its joint change in degrees exceeds the operator’s tip displacement in millimeters times 1°/mm. [Eq. 4](https://arxiv.org/pdf/2612.44305v1#page=4)

### How close counts as a pinch?

The glove reports a median **7.7 mm** between fingertips during a real pinch. The tracker reports **8.0 mm**. Even when robot surfaces meet, their reference points can still be 1–3.5 mm apart across hand models. Driving that distance to zero can keep pulling two fingers together after contact. [§IV-D, Eq. 5](https://arxiv.org/pdf/2612.44305v1#page=4)

FlexoRT first weights each thumb–finger pair by exp(−(δL/τ)²), where δL is the leader gap and τ is 12.5 mm, or 20 mm for Allegro with the tracker. On the robot side let δ be the predicted gap, m the margin and r the capture radius minus m. The cost is r² × (1 − exp(−(max(δ − m, 0)/r)²)). It goes flat at the margin and its pull fades for distant fingers. The common setting stops at 2 mm. The main experiments choose m from 2, 0 and −3 mm and a radius of 15–25 mm per hand. A negative margin keeps the cost sensitive to closing even as the gap approaches zero.

The IK training schedule uses AdamW at 10⁻⁴ with 2,048 leader frames per batch and a fixed share of pinch frames. Section IV-E gives 200 epochs as the reference schedule and lists training length among the settings retuned for the main results. [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4)

During live operation, **one MLP pass per frame** replaces this entire scoring process. Every cycle of the 30 Hz loop reads Quest 3 hand tracking and sends the new joint targets through a first-order 5 Hz low-pass filter. The person keeps one hand around the socket and turns the bulb with the other until it lights. The index numbers above illustrate the mapping in a separate example. The paper gives no joint trace for a particular bulb trial. [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

## Evidence

### A closed pinch can hide two errors

In the left half of Fig. 4, follow Allex from 0.00 to 0.60 seconds. First the operator’s index PIP uses 0.05 of its range. GeoRT uses 0.39 and FlexoRT 0.12. Next the thumb approaches the **middle finger**, leaving the index extended. The tracker reports 6 mm. DexMV leaves a 23 mm surface gap on Allex. GeoRT and FlexoRT both close, but GeoRT shows 15 mm of penetration and bends the free index. A binary contact score would miss both errors. The authors selected these segments to illustrate failure modes. The table below measures contact and posture across the recordings. [Fig. 4a](https://arxiv.org/pdf/2612.44305v1#page=6) · [§V-C](https://arxiv.org/pdf/2612.44305v1#page=7)

{% assign replay_figure = page.figures[1] %}
{% include paper-figure.html figure=replay_figure lang="en" %}

The offline inputs are MANUS Metaglove recordings (two operators, 10,000 frames at 118 Hz) and Meta Quest 3 tracking (one operator, 11,131 frames at 60 Hz). Four hand models have independently driven joints (Tesollo DG-5F, Allegro, Robotis SH5 and WuJi). Four have coupled joints (Allex, Shadow, a MANO-based model and mimic P0.50). The authors first set constants on a separate glove capture. FlexoRT and GeoRT train without labels on the very recordings used for evaluation. Each method runs once per hand on the same capture. MuJoCo recomputes positions and contacts from joint commands clipped to the limits, independently of the learned FK. This tests how well the mapping fits those movements. [§§V-A–B](https://arxiv.org/pdf/2612.44305v1#page=5)

- **corr** averages the Pearson correlation over time for each matched pair of flexion signals. Doubling the amplitude or adding a constant offset would leave that correlation unchanged.
- **closure** counts robot surface contact among frames where the human thumb is within 15 mm of another tip, across thumb–finger pairs. **drop** counts frames missing robot contact during human thumb–index pinches lasting at least 20 frames.
- **pen** counts all frames with more than 5 mm of self-penetration. These are geometric checks. They provide no measurement of grip force. [§V-B, Eq. 7](https://arxiv.org/pdf/2612.44305v1#page=5)

Each cell gives the glove result followed by the tracker result, averaged over eight hands. GeoRT uses the authors’ FK and reachable cloud. DexMV starts its solver from projected human joint rotations. DexPilot carries over the previous solution and SBR samples poses with a preference for a neutral posture. [Table I, §II](https://arxiv.org/pdf/2612.44305v1#page=2) · [Tables II–III](https://arxiv.org/pdf/2612.44305v1#page=6)

| Offline replay | corr ↑ | closure (%) ↑ | drop (%) ↓ | pen (%) ↓ |
| --- | --- | --- | --- | --- |
| DexPilot | 0.60 / 0.69 | 94.4 / 76.2 | 7.12 / 8.00 | 39.9 / 32.0 |
| DexMV | 0.77 / 0.85 | 56.6 / 46.4 | 31.09 / 51.20 | 27.4 / 19.4 |
| GeoRT | 0.47 / 0.58 | 87.0 / 81.4 | 5.05 / 8.61 | 41.4 / 42.3 |
| SBR | 0.69 / 0.76 | 92.2 / 88.1 | 2.52 / 5.42 | 32.6 / 26.2 |
| FlexoRT | 0.88 / 0.91 | 93.8 / 89.8 | 2.30 / 3.31 | 10.5 / 14.4 |

All five methods score at least 0.95 on the median cosine between corresponding fingertip-pair vectors. Even DexPilot’s 94.4% glove closure comes with 39.9% penetration. The authors also change the scoring rule because the original joint pairing appears in the training loss. With one-to-one joint pairs, FlexoRT averages 0.87 / 0.90 and DexMV 0.81 / 0.87. Under the original rule DexMV leads on Allegro and SH5 with the tracker. Hand size and design vary across groups, so the serial and coupled results cannot isolate coupling alone. [§V-C, pp. 6–7](https://arxiv.org/pdf/2612.44305v1#page=6)

On Allex the last thumb joint follows the knuckle. DexMV starts the shared motion from the operator’s knuckle angle, which barely varies in the glove recording. Its position targets hardly change that angle, and the resulting thumb flexion correlation is −0.04 versus 0.76 for FlexoRT. The opposite difficulty appears on the fully actuated SH5. Its three independent flexion joints give GeoRT many ways to put a fingertip in place. Its tracker correlation falls to 0.12, compared with 0.89 for FlexoRT. [Table II](https://arxiv.org/pdf/2612.44305v1#page=6) · [§V-C](https://arxiv.org/pdf/2612.44305v1#page=7)

### Which training term improves posture?

Table IV starts from a common training recipe on the glove. The main tables retune settings for each hand and input device. That makes **0.823** the starting correlation for this test. The authors retrain after changing one component, keeping the FK model, recording, alignment and schedule fixed. [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4) · [Table IV, §V-D](https://arxiv.org/pdf/2612.44305v1#page=7)

Removing the range-ratio loss raised closure from 87.0% to 90.3% while correlation fell from 0.823 to 0.613. Reducing the penalty for bending at a different joint gives the network more ways to bring a finger to the thumb. This is the clearest evidence that judging only closure can favor the poorer imitation. Removing just the direction from the input left correlation at 0.800 because the posture losses still had access to the finger interior.

Removing the collision model barely moved correlation (0.824) but raised penetration from 7.8% to 24.7%. The drop rate even improved from 6.65% to 3.86% as the fingers could press farther into each other. Removing the thumb velocity term raised the fraction of frames with a thumb step above 10° from 0.32% to 1.27%. Across three FK training seeds, the capture radius narrowed the observed drop rates from 4.2%, 1.7% and 15.0% to 3.5%, 3.3% and 3.5%. One seed actually did better without it. [§V-D, pp. 7–8](https://arxiv.org/pdf/2612.44305v1#page=8)

### Which differences reached the robot?

{% assign hardware_figure = page.figures[2] %}
{% include paper-figure.html figure=hardware_figure lang="en" %}

One person used a bimanual humanoid with an Allex hand on each arm for the authors’ three tasks. There was no time limit. Each entry gives successes out of five and mean seconds **among successes**. [Fig. 5, Table V](https://arxiv.org/pdf/2612.44305v1#page=7) · [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

| Live teleoperation and success criterion | DexMV | GeoRT | SBR | FlexoRT |
| --- | --- | --- | --- | --- |
| Hold both cubes aloft in one hand for 3 s | 4/5 · 41.0 | 4/5 · 33.3 | 3/5 · 26.0 | 4/5 · 26.3 |
| Steady the socket and turn the bulb until it lights | 5/5 · 44.2 | 5/5 · 50.0 | 5/5 · 33.0 | 5/5 · 20.0 |
| Tear the sheet while maintaining both pinches | 0/5 · — | 5/5 · 22.0 | 5/5 · 18.8 | 5/5 · 19.0 |

With the cubes, SBR’s 26.0 seconds covers three trials and FlexoRT’s 26.3 covers four. In the tearing task, DexMV pulled the sheet each time but lost the pinch under tension. SBR was slightly faster than FlexoRT. Every method lit the bulb in all five trials, leaving a gap of zero percentage points in success rate. The authors connect the time difference to the supporting hand’s wrap. The hardware comparison switches entire methods and includes only five attempts each, so it cannot assign the 30-second difference between GeoRT and FlexoRT to the flexion loss alone. [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

The success criterion matters even for the same object. [DexFIT measures 300° of bulb rotation within 60 seconds using a kinematically matched glove for demonstrations](/paper/p/2612.10136/). [TouchHub transfers glove touch offline before a policy learns to light the bulb](/paper/p/2612.07347/). Here the operator supplies each new pose throughout the trial.

## Further Analysis

For a robot hand that can reach the same contact in several poses, I would reuse FlexoRT’s joint-range targets and score the unoccupied fingers alongside the active pinch. [Fig. 4a](https://arxiv.org/pdf/2612.44305v1#page=6)

**Limitation (authors).** A second operator lost the pinch with both learned mappings, and FlexoRT still requires retraining for the operator and tuning the pinch weight and radius for the hand. [§VI](https://arxiv.org/pdf/2612.44305v1#page=8)

**Limitation (my reading).** The bulb times leave open whether the supporting hand slipped less or the turning hand aligned the bulb sooner. [Table V](https://arxiv.org/pdf/2612.44305v1#page=7)

**Proposed check.** Alternate the two versions of FlexoRT with and without the range-ratio loss on the supporting hand alone, keep the turning hand’s mapping fixed and measure socket rotation, regrasp count and time to illumination across operators.

### Related Papers

- [How MorphMPC chooses which robot fingers should take over a human contact when fewer fingers are available](/paper/p/2612.07741/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 한 손으로 소켓을 감싸고 다른 손으로 전구를 돌릴 때, 손끝 위치만 맞추면 소켓을 받쳐야 할 손가락 중간이 뜰 수 있다.
- **기여.** FlexoRT는 사람의 손동작과 그에 맞는 로봇 자세를 짝지어 수집할 필요 없이 사람의 손동작 기록으로 로봇의 관절 명령을 학습한다.
- **Novelty.** 사람이 관절마다 가동 범위의 얼마를 굽혔는지 구하고, 로봇이 독립적으로 움직일 수 있는 관절 수에 맞춰 이 비율을 묶는다. 손끝 움직임과 집을 때의 접촉을 유지하면서 이 비율을 따르도록 학습한다.
- **검증.** 로봇 손 8종에 장갑 기록을 재생했을 때 평균 flexion correlation은 FlexoRT 0.88, GeoRT 0.47이었다. 실물 teleoperation에서 두 방법 모두 전구를 5회 중 5회 켰고 평균 시간은 각각 20.0초, 50.0초였다.
- **한계.** 실물 실험은 한 사람이 수행했다. 다른 사람의 손동작 기록에서는 학습한 두 방법 모두 손끝을 맞대는 pinch를 유지하지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손가락 어디를 굽혀야 할까

소켓을 한 손에 쥐고 다른 손으로 전구를 돌리는 장면을 생각해 보자. 소켓이 함께 돌아가지 않게 하려면 **소켓 옆면에 손가락 중간이 닿아야 한다**. 손끝을 거의 같은 곳에 두고도 손가락 중간을 펴서 소켓과의 사이를 띄울 수 있다. 손끝만 보는 loss에는 두 자세 중 소켓을 감싸는 쪽을 고를 단서가 부족하다. 그 loss의 가중치를 키워도 두 자세를 구별하기는 여전히 어렵다. [§I](https://arxiv.org/pdf/2612.44305v1#page=1) · [Fig. 5b](https://arxiv.org/pdf/2612.44305v1#page=7)

Hand retargeting은 사람의 손 자세를 로봇 관절 명령으로 바꾸는 작업이다. 논문에서는 조작하는 사람을 leader, 그 동작을 따라 하는 로봇을 follower라고 부른다. FlexoRT(Flexion-Oriented ReTargeting)는 매 frame 사람 손에서 어떤 정보를 읽을 수 있는지, 그 사람이 손가락을 굽힌 모양을 로봇이 어디까지 따라 할 수 있는지를 따로 다룬다. Fig. 2에서 두 정보는 서로 다른 화살표를 따라간다.

| 경로 | 받아들이는 정보 | 만들어 내는 값 |
| --- | --- | --- |
| Observation | 손목을 기준으로 표현한 손끝 위치와 손가락 첫 마디의 단위 방향 벡터 | 관절각을 구하는 inverse kinematics(IK) network에 넣을 손가락별 여섯 값 |
| Supervision | 같은 기록에서 읽은 굽힘 각도를 조작자별로 한 번 측정해 둔 가동 범위로 정규화한 값 | 로봇이 독립적으로 굽힐 수 있는 관절마다 목표 비율 한 개 |
| Inference | 지금 관측한 손가락별 여섯 값 | 한 frame에 쓸 관절 위치 명령. Allex에서는 관절 15개를 구동하면 나머지 5개가 따라 움직인다. |

먼저 손목 좌표계에서 손끝 위치의 평균을 이용해 사람과 로봇 손 한 쌍에 적용할 회전과 크기 배율을 한 번 맞춘다. 검지는 손바닥과 만나는 뿌리 관절(MCP)에서 가운데 관절(PIP)로 향하는 벡터를 구한다. 이 벡터를 길이로 나누면 마디 길이가 다른 두 손의 방향을 비교할 수 있다. 손끝을 그대로 두고 PIP만 움직여도 이 방향은 달라지므로 IK network가 두 자세를 구별할 수 있다. 엄지는 손바닥 안쪽에 있는 첫째 손허리뼈의 방향을 쓴다. [§III](https://arxiv.org/pdf/2612.44305v1#page=2) · [§IV-A, Eq. 2](https://arxiv.org/pdf/2612.44305v1#page=3) · [§V-A](https://arxiv.org/pdf/2612.44305v1#page=5)

### 사람의 굽힘 세 개를 로봇의 목표 두 개로 바꾸기

저자들이 예로 든 검지를 보자. MCP, PIP, 손끝에 가장 가까운 관절(DIP)을 차례로 보면 가동 범위에서 굽힌 비율이 **0.08, 0.55, 0.74**다. 완전히 펴면 0, 끝까지 굽히면 1이다. 검지 뿌리는 거의 그대로 두고 끝으로 갈수록 더 많이 구부렸다. Allex 검지에서는 MCP와 PIP를 따로 구동하고 DIP가 PIP를 따라 움직인다. 사람의 DIP 각도까지 그대로 보내려 해도 세 번째 명령을 따로 받을 관절이 없다. [§IV-C, pp. 3–4](https://arxiv.org/pdf/2612.44305v1#page=4)

FlexoRT는 사람 손의 앞 두 비율을 평균해 로봇 MCP의 목표로 삼고 뒤 두 비율을 평균해 PIP의 목표로 삼는다. 사람의 PIP가 두 목표에 모두 들어간다. 지면에 표시된 수치로 직접 계산하면 0.315와 0.645다. 논문에 적힌 목표는 0.31과 0.65이고 실제로 로봇 검지가 굽힌 비율은 0.25와 0.58이다. 끝으로 갈수록 많이 굽히는 모양은 남지만 검지 뿌리는 사람이 굽힌 것보다 더 굽혀진다. 이 비율은 학습할 때 목표에서 얼마나 벗어났는지 평가하는 데 쓴다. 실제 관절 명령을 내는 network는 손끝 움직임과 pinch도 함께 유지해야 한다.

독립적으로 굽힐 수 있는 관절이 세 개면 각 비율을 하나씩 대응시키고, 한 개면 세 비율의 평균을 쓴다. 같은 손에서도 손가락마다 규칙을 적용한다. Tesollo는 검지의 굽힘 관절이 세 개이고 새끼손가락은 두 개다. 엄지가 손바닥을 가로질러 다른 손가락과 마주 보는 동작을 opposition이라 한다. 엄지는 뿌리부터 세 관절을 로봇의 opposition, 몸쪽 관절, 끝쪽 관절과 짝짓고, 사람 손에서 35° 미만으로 움직이는 축은 뺀다. 저자들은 opposition의 대응은 평가에만 쓰고 동작 자체는 손끝에 걸린 loss에 맡긴다. [§IV-C](https://arxiv.org/pdf/2612.44305v1#page=3) · [§VI](https://arxiv.org/pdf/2612.44305v1#page=8)

### 학습할 때 예측한 자세를 어떻게 평가할까

IK network가 낸 각도대로 움직이면 손가락이 어디에 놓일지 계산해야 한다. 저자들은 로봇 손마다 관절 한계 안에서 자세를 뽑아 미분 가능한 모델 두 개를 먼저 학습한다. 손가락별 forward kinematics(FK) 모델은 손가락끼리 파고들지 않는 자세 10만 개로 관절각에서 손끝 위치와 첫 마디 방향을 구하는 법을 익힌다. 두 번째 모델은 손 전체의 자세 6만 개로 학습해 마디끼리 겹친 깊이 중 최댓값을 mm 단위로 예측한다. 서로 다른 손가락의 가운데 마디끼리 겹치는 경우는 제외한다. 그 뒤 두 모델의 가중치를 고정하고 gradient만 통과시켜 IK network를 갱신한다. 세 종류 모두 hidden unit이 128개인 3층 multilayer perceptron(MLP)이다. [Fig. 2, §§IV-A–B](https://arxiv.org/pdf/2612.44305v1#page=3) · [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4)

예측한 자세에 세 묶음의 loss를 적용한다.

- **손끝 움직임과 접촉.** 사람이 손끝을 조금 움직였을 때 로봇 손끝도 같은 방향으로 움직이게 한다. 그 방향을 따라 이차 차분을 구해 움직임이 급변하면 비용을 부과한다. FK 학습 때 모은 도달 가능한 손끝 위치들과 예측한 위치들의 분포를 Chamfer distance로 비교한다. 나머지 항은 손끝을 맞대게 하고 손가락끼리 5 mm를 초과해 파고들면 비용을 더한다. [Eq. 1](https://arxiv.org/pdf/2612.44305v1#page=2) · [§IV-B](https://arxiv.org/pdf/2612.44305v1#page=3)
- **관절 자세.** 앞서 묶은 목표 비율과 로봇이 실제로 굽힌 비율의 제곱 오차를 줄인다. 굽힐 시점만 맞고 움직임이 너무 작아지는 현상을 막기 위해 batch 내 여러 frame에 걸쳐 계산한 두 비율의 표준편차도 맞춘다. 손가락을 옆으로 벌리는 정도는 첫 마디 방향을 굽힘 평면의 법선에 투영해 비교할 수 있다. 이 항에서 엄지는 제외한다. [Eq. 3](https://arxiv.org/pdf/2612.44305v1#page=4)
- **Regularization.** 첫 마디 방향과 MCP에서 손끝을 잇는 방향 사이 각도의 코사인으로 손가락 전체가 얼마나 말렸는지 비교한다. 첫 마디 방향도 맞추고 관절이 가동 한계에 바짝 다가가는 것도 억제한다. 연속한 두 frame에서는 사람 엄지 끝이 움직인 거리 1 mm당 로봇 엄지 관절의 변화량이 1°를 초과하면 비용이 생긴다. [Eq. 4](https://arxiv.org/pdf/2612.44305v1#page=4)

### 손끝 사이에 얼마가 남으면 집었다고 볼까

실제로 손끝을 맞댔을 때 두 손끝 사이의 거리 중앙값은 장갑에서 **7.7 mm**, tracker에서 **8.0 mm**로 잡혔다. 로봇 모델에서도 표면이 닿은 채로 손끝 기준점 사이가 기종에 따라 1–3.5 mm 남는다. 이 거리를 0까지 줄이려 하면 닿은 뒤에도 손가락끼리 계속 당기게 된다. [§IV-D, Eq. 5](https://arxiv.org/pdf/2612.44305v1#page=4)

FlexoRT는 먼저 사람의 엄지와 다른 손끝 한 쌍 사이 거리 δL에 따라 exp(−(δL/τ)²)의 가중치를 준다. τ는 12.5 mm이고 Allegro와 tracker를 함께 쓸 때는 20 mm다. 로봇 쪽은 예측한 기준점 간격을 δ, 당기기를 멈출 여유 거리를 m, 포착 반경(capture radius)에서 m을 뺀 값을 r로 둔다. 비용은 r² × (1 − exp(−(max(δ − m, 0)/r)²))이다. 간격이 m까지 줄면 비용은 0이 되고 손가락이 멀리 떨어져 있어도 당기는 효과가 약해진다. 공통 설정에서는 2 mm에서 멈춘다. 주 실험에서는 로봇 손에 따라 m은 2, 0, −3 mm 중에서 고르고 반경은 15–25 mm에서 정한다. m이 음수면 간격이 0이 되어도 더 닫도록 유도한다.

IK 학습에는 AdamW와 learning rate 10⁻⁴를 쓴다. Batch마다 사람 손의 2,048 frame을 넣고 그중 pinch가 차지하는 비율을 고정한다. §IV-E는 기본 학습 길이를 200 epoch로 제시하고 주 실험에서 다시 조정한 항목에 학습 길이를 포함한다. [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4)

실물에서는 매 frame **MLP를 한 번만 통과**한다. 30 Hz 주기마다 Quest 3로 사람의 손을 다시 읽고 새 관절 목표를 차단 주파수가 5 Hz인 1차 저역통과 필터에 통과시킨다. 조작자는 한 손으로 소켓을 감싸고 다른 손으로 전구를 돌리며 불이 들어오면 성공이다. 앞서 계산한 검지 수치는 대응 방식을 보여 주는 별도 예시다. 개별 전구 실험에서 관절각이 시간에 따라 어떻게 바뀌었는지는 공개하지 않았다. [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

## 검증 결과

### 손끝이 닿았다고만 기록하면 놓치는 두 가지

Fig. 4 왼쪽에서 Allex의 0.00초와 0.60초를 차례로 보자. 처음에 사람이 검지 PIP를 굽힌 비율은 0.05다. GeoRT는 0.39, FlexoRT는 0.12만큼 굽힌다. 다음 순간 검지를 편 채 엄지가 **중지**로 다가간다. Tracker가 잡은 거리는 6 mm다. DexMV가 움직인 Allex에서는 두 손가락 표면 사이가 23 mm나 벌어져 있다. GeoRT와 FlexoRT는 모두 손끝을 맞댄다. 그런데 GeoRT에서는 손가락이 15 mm나 파고들고 집기에 쓰지 않는 검지도 굽는다. 접촉 여부만 매기면 두 오류가 모두 가려진다. 저자들은 이런 차이가 잘 보이는 구간을 골랐다. 아래 표에서는 기록 전체에 걸쳐 접촉과 자세를 비교한다. [Fig. 4a](https://arxiv.org/pdf/2612.44305v1#page=6) · [§V-C](https://arxiv.org/pdf/2612.44305v1#page=7)

{% assign replay_figure = page.figures[1] %}
{% include paper-figure.html figure=replay_figure lang="ko" %}

Offline replay에는 MANUS Metaglove 기록(2명, 118 Hz, 10,000 frame)과 Meta Quest 3 기록(1명, 60 Hz, 11,131 frame)을 썼다. 손 모델 네 종은 관절을 독립적으로 움직이고(Tesollo DG-5F, Allegro, Robotis SH5, WuJi) 네 종은 일부가 연동된다(Allex, Shadow, MANO 기반 모델, mimic P0.50). 별도의 장갑 기록으로 설정값을 먼저 정했다. FlexoRT와 GeoRT는 평가에 쓰는 손동작 기록으로 정답 없이 학습했다. 같은 기록을 방법별로 손 모델마다 한 번씩 재생한다. 각도를 관절 한계 안으로 자른 뒤 MuJoCo가 손끝 위치와 접촉을 다시 계산하므로 학습용 FK의 예측과 독립적으로 채점할 수 있다. 이 조건에서 볼 수 있는 것은 주어진 손동작을 얼마나 잘 옮겼느냐다. [§§V-A–B](https://arxiv.org/pdf/2612.44305v1#page=5)

- **corr**는 대응시킨 관절 쌍마다 시간에 따른 굽힘 비율의 Pearson correlation을 구해 평균한다. 움직임 크기를 두 배로 늘리거나 일정한 값을 더해도 상관은 그대로다.
- **closure**는 사람의 엄지와 다른 손끝이 15 mm 이내로 들어온 frame 중 로봇의 해당 손끝 표면이 닿은 비율이다. 엄지와 짝지을 수 있는 손가락을 모두 센다. **drop**은 사람의 엄지와 검지 사이가 20 frame 이상 연속으로 15 mm 이내였던 구간에서 로봇이 접촉을 놓친 frame의 비율이다.
- **pen**은 전체 frame 중 손가락끼리 5 mm를 초과해 파고든 비율이다. 이런 기하학적 판정으로는 실제로 어떤 힘으로 물체를 쥐었는지 알 수 없다. [§V-B, Eq. 7](https://arxiv.org/pdf/2612.44305v1#page=5)

표의 각 칸은 손 8종의 평균을 장갑 / tracker 순서로 적었다. GeoRT는 저자들이 만든 FK와 도달 가능한 손끝 위치 집합을 공유한다. DexMV는 사람 관절의 회전을 로봇 관절축에 투영한 자세에서 해를 찾기 시작한다. DexPilot은 직전 frame의 해에서 출발하고 SBR은 중립 자세를 선호하도록 후보들을 뽑는다. [Table I, §II](https://arxiv.org/pdf/2612.44305v1#page=2) · [Tables II–III](https://arxiv.org/pdf/2612.44305v1#page=6)

| Offline replay | corr ↑ | closure (%) ↑ | drop (%) ↓ | pen (%) ↓ |
| --- | --- | --- | --- | --- |
| DexPilot | 0.60 / 0.69 | 94.4 / 76.2 | 7.12 / 8.00 | 39.9 / 32.0 |
| DexMV | 0.77 / 0.85 | 56.6 / 46.4 | 31.09 / 51.20 | 27.4 / 19.4 |
| GeoRT | 0.47 / 0.58 | 87.0 / 81.4 | 5.05 / 8.61 | 41.4 / 42.3 |
| SBR | 0.69 / 0.76 | 92.2 / 88.1 | 2.52 / 5.42 | 32.6 / 26.2 |
| FlexoRT | 0.88 / 0.91 | 93.8 / 89.8 | 2.30 / 3.31 | 10.5 / 14.4 |

손끝 두 개를 잇는 벡터가 사람과 로봇에서 얼마나 같은 방향을 향하는지 cosine similarity의 중앙값으로 보면 다섯 방법이 모두 0.95 이상이다. 장갑에서 DexPilot은 closure가 94.4%에 이르지만 pen도 39.9%다. 저자들은 앞서 만든 관절 대응을 학습과 채점에 모두 쓴다는 점을 감안해 채점 규칙도 바꿔 봤다. 관절을 일대일로 짝지으면 FlexoRT의 corr는 0.87 / 0.90이고 DexMV는 0.81 / 0.87이다. 원래 기준에서 tracker를 쓴 Allegro와 SH5에서는 DexMV가 앞선다. 두 집단은 손의 크기와 설계도 달라 관절 연동만의 효과를 분리하기 어렵다. [§V-C, pp. 6–7](https://arxiv.org/pdf/2612.44305v1#page=6)

Allex 엄지의 끝 관절은 MCP를 따라간다. DexMV는 두 관절을 함께 움직일 초기값으로 사람의 MCP 각도를 쓰는데, 장갑 기록에서는 이 각도가 거의 변하지 않았다. 위치 목표를 맞춘 뒤에도 각도가 거의 그대로여서 엄지 굽힘 상관은 −0.04에 그쳤다. FlexoRT에서는 0.76이었다. 모든 관절을 독립적으로 구동하는 SH5에서는 다른 어려움이 보인다. 굽힘 관절이 세 개라서 GeoRT가 손끝을 같은 곳에 둘 수 있는 자세가 여럿이다. Tracker에서 SH5의 상관은 GeoRT가 0.12이고 FlexoRT가 0.89다. [Table II](https://arxiv.org/pdf/2612.44305v1#page=6) · [§V-C](https://arxiv.org/pdf/2612.44305v1#page=7)

### 자세가 좋아진 이유를 어느 항에서 찾을 수 있을까

Table IV에서는 장갑 기록과 공통 학습 설정에서 출발한다. 주 결과표는 손과 입력 장치 조합마다 설정을 다시 조정했다. 따라서 한 항씩 바꿀 때 비교 기준으로 삼을 상관은 **0.823**이다. 저자들은 FK 모델, 손동작 기록, 좌표 정렬, 학습 일정을 고정하고 한 요소씩 바꿔 다시 학습했다. [§IV-E](https://arxiv.org/pdf/2612.44305v1#page=4) · [Table IV, §V-D](https://arxiv.org/pdf/2612.44305v1#page=7)

가동 범위에서 굽힌 비율을 맞추는 loss를 빼자 closure는 87.0%에서 90.3%로 올랐고 상관은 0.823에서 0.613으로 떨어졌다. 다른 관절을 굽히는 데 따르는 비용이 줄면 엄지에 닿을 수 있는 자세의 선택지가 넓어진다. 손끝 접촉만 채점하면 사람의 자세를 덜 닮은 쪽을 더 높게 평가할 수 있다는 증거다. 입력에서 첫 마디 방향만 빼면 손가락 안쪽의 상태를 자세 관련 loss에서 계속 읽을 수 있어 상관이 0.800으로 유지된다.

Collision 모델을 빼면 상관은 0.824로 거의 그대로지만 pen이 7.8%에서 24.7%로 오른다. 더 깊이 파고들 수 있게 되자 오히려 drop은 6.65%에서 3.86%로 좋아졌다. 엄지 각속도를 제한하는 항을 빼면 한 frame 사이에 엄지 관절이 10° 넘게 움직인 비율이 0.32%에서 1.27%로 오른다. FK를 서로 다른 seed 세 개로 학습했을 때 capture radius를 적용하기 전의 drop은 4.2%, 1.7%, 15.0%였고 적용 후에는 3.5%, 3.3%, 3.5%로 모였다. 그중 한 seed는 반경을 적용하기 전이 더 좋았다. [§V-D, pp. 7–8](https://arxiv.org/pdf/2612.44305v1#page=8)

### 실물에서도 차이가 났을까

{% assign hardware_figure = page.figures[2] %}
{% include paper-figure.html figure=hardware_figure lang="ko" %}

한 사람이 양팔에 Allex를 단 humanoid로 저자들이 설계한 task 세 개를 수행했다. 시간 제한은 없었다. 각 칸에 5회 중 성공 횟수와 **성공한 시행만의 평균 시간**을 초 단위로 적었다. [Fig. 5, Table V](https://arxiv.org/pdf/2612.44305v1#page=7) · [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

| 실물 teleoperation 성공 기준 | DexMV | GeoRT | SBR | FlexoRT |
| --- | --- | --- | --- | --- |
| 한 손으로 큐브 두 개를 들어 3초 유지 | 4/5 · 41.0 | 4/5 · 33.3 | 3/5 · 26.0 | 4/5 · 26.3 |
| 소켓을 잡고 전구를 돌려 점등 | 5/5 · 44.2 | 5/5 · 50.0 | 5/5 · 33.0 | 5/5 · 20.0 |
| 양손 모두 집은 채 종이 찢기 | 0/5 · — | 5/5 · 22.0 | 5/5 · 18.8 | 5/5 · 19.0 |

큐브에서 SBR의 26.0초는 세 번, FlexoRT의 26.3초는 네 번의 평균이다. 종이 실험에서 DexMV는 매번 종이를 끌어냈지만 당길 때 pinch가 풀렸다. SBR은 FlexoRT보다 조금 빨랐다. 전구에서는 모두 성공해 success rate 차이가 0%p다. 저자들은 시간 차이를 소켓을 감싸는 손의 자세와 연결한다. 다만 실물에서는 방법 전체를 바꿔 각각 다섯 번만 시도했으므로 GeoRT와 FlexoRT 사이의 30초 차이 중 얼마가 굽힘 비율을 맞춘 효과인지는 분리할 수 없다. [§V-E](https://arxiv.org/pdf/2612.44305v1#page=8)

같은 전구를 써도 성공 기준이 다르다. [DexFIT은 로봇 손과 관절 구조가 같은 장갑으로 시연을 모으고 60초 안에 전구를 300° 돌리는지 측정한다](/paper/p/2612.10136/). [TouchHub는 장갑의 촉각을 미리 변환해 전구를 켜는 policy 학습에 쓴다](/paper/p/2612.07347/). 이 실험에서는 사람이 끝까지 매 순간 손 자세를 보낸다.

## 추가 분석

같은 곳에 닿을 수 있는 자세가 여러 개라면 FlexoRT의 관절 가동 범위 비율을 목표로 쓰고, 손끝이 닿았는지 채점할 때 집기에 쓰지 않은 손가락의 자세도 함께 보겠다. [Fig. 4a](https://arxiv.org/pdf/2612.44305v1#page=6)

**한계(저자).** 새로운 조작자의 기록을 넣자 FlexoRT와 GeoRT 모두 pinch가 풀렸고, FlexoRT는 조작자에 맞춰 재학습하고 로봇 손에 따라 pinch 가중치와 반경을 조정해야 한다. [§VI](https://arxiv.org/pdf/2612.44305v1#page=8)

**한계(필자의 판단).** 점등 시간만으로는 소켓을 받친 손이 덜 미끄러졌는지, 전구를 돌리는 손이 나사축을 더 빨리 맞췄는지 구별하기 어렵다. [Table V](https://arxiv.org/pdf/2612.44305v1#page=7)

**확인 제안.** 전구를 돌리는 손의 mapping을 고정하고 소켓을 쥐는 손에만 굽힘 비율 loss를 넣거나 뺀 FlexoRT를 번갈아 적용해 여러 조작자의 소켓 회전량, 다시 잡은 횟수, 점등 시간을 비교한다.

### 관련 논문

- [사람보다 손가락이 적은 로봇에서 MorphMPC가 어느 손가락으로 물체를 짚을지 정하는 방법](/paper/p/2612.07741/)
