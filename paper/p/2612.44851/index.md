---
layout: paper-brief
nav_exclude: true
section: paper
title: "MXI-Heft: Outcome-Driven Dexterous Control from Incomplete Intents"
description: "MXI-Heft completed 53.6% of 939 simulated Sharpa Wave motions versus 31.3% for Dexify. Why did a tighter test favor Heft even before the final hold?"
paper_id: arxiv:2612.44851
permalink: /paper/p/2612.44851/
comment_id: paper-2612.44851
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Yang Li", "Wenyuan Sheng", "Hao Zhou", "Zhehan Li", "Feng Yan", "Lin Ma", "Chao Yang"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44851v1
aliases: ["MXI-Heft", "Heft", "Heft-C"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44851v1
summary: "Heft uses touch to adjust the fingers every 20 ms so the object keeps its intended pose after the recorded motion ends. On 939 simulated Sharpa Wave motions, it passed fewer tracking tests than Dexify but completed 53.6% of the motions against Dexify’s 31.3%."
summary_ko: "Heft는 기록된 동작이 끝난 뒤에도 물체가 목표 자세를 유지하도록 20 ms마다 촉각을 읽어 손가락을 조절한다. Sharpa Wave simulation의 동작 939개에서 Heft는 Dexify보다 tracking 기준을 통과한 비율이 낮았지만, completion rate는 53.6%로 Dexify의 31.3%보다 높았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.controller, artifact.policy, artifact.training-recipe, artifact.evaluation-protocol, goal.precision, goal.success-improvement, goal.robustness]
featured_tags: [eefmodel.sharpa-wave, learning.model-based-rl, family.world-model, modality.touch, task.in-hand-rotation]
conditions:
  - label: "Training references · 31,914 clips from nine sources, including human motions retargeted to Sharpa Wave"
    source: "§4.7, Fig. 3, Table 4"
    tags: [resourcerole.training-source, datasource.human-demonstrations, datasource.robot-demonstrations, dataunit.trajectory, annotation.object-pose, traincoverage.multi-task-training, eefmodel.sharpa-wave, task.in-hand-rotation, task.grasping, task.pick-and-place, object.rigid-object]
  - label: "Heft · fitting 26 hand-body force predictions on eight-step windows of simulator replay"
    source: "Fig. 2, §§4.4–4.5, Tables 1 and 6"
    tags: [methodrole.proposed-method, learning.model-based-rl, family.world-model, backbone.mlp, objective.forward-dynamics, taskgen.force-estimation, adapt.module-addition, sim.mujoco, eefmodel.sharpa-wave, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.force-label, robust.force-perturbation, repro.environment-spec, repro.hyperparameters]
    sensors:
      - [site.finger-link, granularity.per-link, signal.3d-force, origin.simulated, use.training-target, stage.training-only]
      - [site.fingertip, granularity.per-link, signal.3d-force, origin.simulated, use.training-target, stage.training-only]
      - [site.palm, granularity.per-link, signal.3d-force, origin.simulated, use.training-target, stage.training-only]
  - label: "Heft · 32-step policy update with predicted forces pooled into 16 tactile readings"
    source: "§§4.2–4.5, Fig. 2, Tables 1 and 5"
    tags: [methodrole.proposed-method, learning.model-based-rl, learning.online-rl, family.world-model, family.tactile-encoder, role.critic, backbone.mlp, backbone.cnn, objective.reconstruction, adapt.input-extension, adapt.module-addition, traincoverage.multi-task-training, eefmodel.sharpa-wave, sim.mujoco, action.joint-position, action.cartesian-delta, robust.sensor-noise, repro.hyperparameters]
    sensors:
      - [site.fingertip, modality.touch, origin.estimated, use.policy-input, stage.training-only]
      - [site.finger-link, modality.touch, origin.estimated, use.policy-input, stage.training-only]
      - [site.palm, modality.touch, origin.estimated, use.policy-input, stage.training-only]
  - label: "Heft · full intent, 176 fixed-wrist rotations and 763 transports held out, plus 1,013 seen motions"
    source: "§§3.1–3.3, 4.3–4.4 and 5.1–5.2, Tables 1–2 and 7–8"
    tags: [methodrole.proposed-method, modelscope.generalist-model, role.controller, system.reactive-policy, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.grasping, task.pick-and-place, task.in-hand-rotation, scenario.in-hand, scenario.tabletop, object.rigid-object, action.joint-position, action.cartesian-delta, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, exposure.held-out, exposure.seen, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.pose-error, metric.policy-frequency, ablation.with-touch, auditoutcome.ranking-reversal, issue.metric-validity]
    sensors:
      - [site.fingertip, modality.touch, origin.simulated, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [site.finger-link, modality.touch, origin.simulated, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [site.palm, modality.touch, origin.simulated, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.point-cloud, origin.simulated, origin.privileged, use.policy-input, stage.training-and-inference]
  - label: "Dexify · point-cloud tracker with a 5 Hz wrist drive and training that ends at the last frame"
    source: "§§5.1–5.2, Tables 2 and 7–8, Appendix D"
    tags: [methodrole.baseline, modelscope.generalist-model, learning.model-based-rl, family.world-model, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, ablation.data-matched, exposure.held-out, exposure.seen, statistics.multiple-seeds, metric.success-rate, metric.pose-error]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
  - label: "SuperMimic · model-based baseline at its best checkpoint, 5 Hz wrist drive"
    source: "§5.1, Tables 2 and 7"
    tags: [methodrole.baseline, learning.model-based-rl, family.world-model, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, control.position-control, protocol.closed-loop-rollout, ablation.data-matched, exposure.held-out, exposure.seen, metric.success-rate]
  - label: "PPO · model-free proxy for FlashDexRetarget after 250 million steps, 8 Hz wrist drive"
    source: "§5.1, Tables 2 and 7"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, control.position-control, protocol.closed-loop-rollout, ablation.data-matched, exposure.held-out, exposure.seen, metric.success-rate]
  - label: "Fixed Heft · substituting finger targets that follow the command 100 ms ahead"
    source: "§5.3, Tables 3 and 9"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, action.joint-position, protocol.closed-loop-rollout, ablation.frozen-policy, probe.controlled-ablation, exposure.held-out, metric.success-rate]
  - label: "Fixed Heft · zero tactile inputs at test time on 939 references"
    source: "§5.3, Appendix D, Table 12"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, ablation.without-touch, ablation.frozen-policy, probe.input-perturbation, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Heft · missing or frozen finger trajectory on 930 held-out references with familiar objects"
    source: "§5.4, Tables 3 and 10"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, protocol.closed-loop-rollout, probe.input-perturbation, exposure.zero-shot, exposure.held-out, metric.success-rate]
  - label: "Dexify · missing finger trajectory, with residuals reanchored to the current joints"
    source: "§5.4, Table 10"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, protocol.closed-loop-rollout, probe.input-perturbation, exposure.zero-shot, exposure.held-out, metric.success-rate]
  - label: "Heft · train with a fresh estimate, vary pose noise and refresh interval at test time"
    source: "§§3.2 and 5.5, Table 11"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, object.partial-observability, robust.latency-shift, robust.sensor-noise, probe.input-perturbation, protocol.closed-loop-rollout, exposure.held-out, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
      - [site.fingertip, modality.touch, origin.simulated, use.policy-input]
      - [site.finger-link, modality.touch, origin.simulated, use.policy-input]
      - [site.palm, modality.touch, origin.simulated, use.policy-input]
  - label: "Heft-C · train with noisy estimates every 16–50 steps and supply state age to both branches"
    source: "§§3.2, 4.6 and 5.5, Table 11"
    tags: [methodrole.proposed-method, learning.model-based-rl, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, object.partial-observability, robust.latency-shift, robust.sensor-noise, execution.closed-loop, protocol.closed-loop-rollout, exposure.held-out, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [site.fingertip, modality.touch, origin.simulated, use.policy-input, stage.training-and-inference]
      - [site.finger-link, modality.touch, origin.simulated, use.policy-input, stage.training-and-inference]
      - [site.palm, modality.touch, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Heft · test heavier objects, lower friction and temporally correlated pose errors"
    source: "§§5.3 and 5.5, Appendix D, Table 12"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, robust.object-perturbation, robust.sensor-noise, probe.stress-test, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "Dexify · same mass, friction and perception tests without training-time physics randomization"
    source: "§6, Appendix D, Table 12"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, eefmodel.sharpa-wave, task.in-hand-rotation, task.pick-and-place, robust.object-perturbation, robust.sensor-noise, probe.stress-test, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
figures:
  - image: /paper/p/2612.44851/images/figure-5.png
    alt:
      en: "Heft and Dexify holding a ladle, a can and a dustpan above three time plots of pose error."
      ko: "Heft와 Dexify가 국자와 캔, 쓰레받기를 쥔 모습과 각 물체의 시간별 pose error."
    caption:
      en: "The green outline marks the target. Follow the orange curve through the grey second after the recording ends. The ladle turns in the hand, while the can and dustpan stay displaced."
      ko: "초록 점선이 목표 자세다. 기록이 끝난 뒤 회색으로 표시한 1초 동안 주황색 곡선을 따라가면 국자는 손 안에서 돌아가고 캔과 쓰레받기는 목표에서 벗어난 위치에 그대로 머문다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.44851v1#page=12
  - image: /paper/p/2612.44851/images/figure-2.png
    alt:
      en: "Heft’s reference encoder, tactile feedback decoder and separate wrist branch above the world model used for training."
      ko: "Heft의 reference encoder, 촉각 feedback decoder와 별도 손목 branch 아래에 학습용 world model을 배치한 구성도."
    caption:
      en: "The green code is the only path from the reference to the finger head. The wrist gets a direct reference too. Below, predicted forces supply the next tactile observation during training."
      ko: "손가락 head로 가는 reference 정보는 초록색 code를 거친다. 손목에는 reference가 직접 전달되는 경로도 있다. 아래쪽은 학습 중 예측한 힘으로 다음 촉각 관측을 만드는 과정이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.44851v1#page=7
  - image: /paper/p/2612.44851/images/figure-4.png
    alt:
      en: "Pass rates by scoring rule, physical perturbation, finger trajectory and object state refresh schedule."
      ko: "채점 기준, 물리 조건, 손가락 trajectory, 물체 상태 갱신 주기에 따른 통과율."
    caption:
      en: "In panel a the blue and orange lines cross between the two object error thresholds, before the grey hold column. In panel d compare fresh estimates with the combination of delay and noise."
      ko: "a에서 파란 선과 주황 선은 회색 hold 열에 이르기 전, 물체 오차 허용 범위를 좁히는 두 열 사이에서 교차한다. d에서는 최신 추정치를 줄 때와 지연과 잡음이 함께 있을 때를 비교할 수 있다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.44851v1#page=10
---

## At a Glance

- **Problem.** A recording can show where each finger went and still leave out which finger kept a ladle from turning in the grasp.
- **Contribution.** Heft follows a recorded path for the wrist and object while adjusting the fingers every 20 ms. The finger path can be missing.
- **Novelty.** A compact code carries the intended motion. A decoder combines it with touch and joint feedback. During training a world model predicts the forces needed to supply the next tactile reading.
- **Evidence.** Across 939 held-out motions in simulation, Dexify led on coarse tracking, 76.1% to 71.4%. Heft led on keeping the object at its destination for one second, 53.6% to 31.3%.
- **Limitation.** The controller receives object geometry from the simulator. With noisy updates every 0.32 to 1 second, even Heft-C, trained for this condition, completed only 4.2% of in-hand turns.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How can a hand follow the ladle and still miss the goal?

Look at the bowl of the ladle in [Figure 5](https://arxiv.org/pdf/2612.44851v1#page=12). Both hands finish with the handle between the fingers and the ladle in the air. Only the bowl in the top row lines up with the green outline. A small shift of the handle can leave the ladle near the right place while its bowl faces the wrong way. The recording tells the controller where the ladle should go. It leaves the controller to decide how much support each finger should provide.

The recorded path of the hand and object is the **reference**. The authors call a short window of it an **intent**. For a transport like this one, the recording supplies the changing poses of the wrist and a single rigid object. A full intent adds the finger angles. With the wrist fixed, the same interface asks the fingers to turn the object within the hand. A trial normally starts with 0.2 seconds of reference following before the policy takes over. The evaluator skips that preparation if the object starts in the air. [§§3.1–3.2](https://arxiv.org/pdf/2612.44851v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.44851v1#page=19)

### One command for the next 20 milliseconds

At each step Heft samples ten reference frames spanning 0.9 seconds. The encoder reads the wrist motion, object poses, finger commands and their velocities. It also receives the current object pose and the errors in the finger command and object pose. For a moving wrist it expresses the object error in the palm frame. This lets the encoder describe how the ladle sits relative to the hand as both travel. [§4.2](https://arxiv.org/pdf/2612.44851v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.44851v1#page=10)

A multilayer perceptron produces 16 numbers. Finite scalar quantization (FSQ) rounds each to one of 16 levels on a fixed grid. The finger head sees the intended motion only through this code. During training, two auxiliary heads try to reconstruct the finger window and the object pose error from it, with loss weights 0.1 and 0.05. A straight-through gradient lets the encoder learn across the rounding step. Reconstructing the recorded finger positions encourages the code to retain them while leaving the controller free to choose different positions.

{% assign mechanism_figure = page.figures[1] %}
{% include paper-figure.html figure=mechanism_figure lang="en" %}

The decoder has two more sources of information. Causal convolutions read 15 frames, or 300 ms, of joint positions and velocities, earlier targets, wrist motion and touch. A shared network reads each finger’s tactile history. A point network processes 64 object surface points with normals in the palm frame. The decoder also gets distances and surface normals relating 26 hand bodies to the object. In the nominal test the simulator supplies the geometry at the current pose. [§4.3](https://arxiv.org/pdf/2612.44851v1#page=7)

The finger branch fuses these features with the code, scales its outputs to the joint ranges and clips them to give **22 absolute position targets**. A separate branch adds a bounded offset to the next reference wrist pose, up to 10 cm per translation component and 1 radian per rotation component. A Cartesian proportional–derivative controller tracks that target with 8 Hz bandwidth. The finger branch never receives the wrist offset. Four physics substeps later the hand reads its joints and contacts again and computes the next command. [Wrist equation](https://arxiv.org/pdf/2612.44851v1#page=7) · [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9)

### Where the next touch comes from during training

In an imagined rollout the hand cannot query a simulator for what it would feel next. The authors first fit a world model on eight-step windows of simulator replay. Given the state, target, contacts, geometry and physical conditions, it predicts the next state, a force vector for each of the 26 hand bodies and joint torques. The loss adds state error, 0.5 times the per-body force error, 0.5 times a term for net object force and internal squeeze, and 0.1 times torque error. Two fingers can squeeze harder in opposite directions with little change in net force. The squeeze term can distinguish those grasps. [§4.4](https://arxiv.org/pdf/2612.44851v1#page=8)

Heft converts these vectors into 16 readings, three regions per finger and one for the palm. Within each region it sums the vectors **before** taking the magnitude. For magnitude F in newtons it computes log(1 + F) divided by log(1 + Fmax), capped at one. Fmax is 30 N at the fingertips and 20 N elsewhere. The next decoder call gets these scalars in its history. Figure 2 marks a gradient stop on that feedback path. During execution the same conversion uses simulated contacts. [TacMimic uses predicted contact to train a pen controller that runs without touch](/paper/p/2612.30622/). Heft also reads touch as it acts.

For a policy update the authors hold the world model fixed and roll the policy forward for 32 steps, or 0.64 seconds. Backpropagation through time updates the encoder and decoder to increase discounted reward, with a value estimate beyond the rollout and auxiliary losses. Each future term is weighted by the probability of surviving the preceding steps. Reward favors object pose, velocity and surface alignment while also scoring finger motion, grasp support and smooth commands. Each training episode continues for one second with the final target fixed unless a failure ends it early. A ladle that turns late still costs reward. Only the encoder and decoder run at inference. [§4.5](https://arxiv.org/pdf/2612.44851v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.44851v1#page=20)

### Scoring the ladle

The evaluator measures errors in world coordinates. A lost grasp, a rejected handover to the policy or leaving the workspace fails the no-drop test (ND). A position error over 15 cm also stops the trial and rules out completion, even if the grasp survives. For **completion rate (CR)**, a trial must avoid all failures and stay within 2 cm and 20° of the final object pose throughout the extra second. A single good frame at the end cannot establish a pass. [§3.3](https://arxiv.org/pdf/2612.44851v1#page=6) · [Failure tests](https://arxiv.org/pdf/2612.44851v1#page=19)

In the left plot of Figure 5, Dexify’s rotation error already exceeds 20° when the recording ends. It climbs again during the hold. At one second Dexify still holds the ladle within 1.8 cm of its target, but the bowl has turned 55° away from its intended orientation. That turn disqualifies the trial even though it passed the tracking test. Heft ends at 0.4 cm and 2°. The can illustrates another way to fail. Dexify finishes within the angular limit at 17° while holding the can 3.2 cm off target. The plots show the outcome of each grasp. The contribution of each finger remains unknown. [Figure 5](https://arxiv.org/pdf/2612.44851v1#page=12)

## Evidence

### Would the ranking change without the extra second?

The authors trained the four main controllers on [31,914 references spanning 1,521 objects](https://arxiv.org/pdf/2612.44851v1#page=2) from nine sources. They simulated a right Sharpa Wave hand in MuJoCo Warp 4.2.0 at 50 Hz. The 939 held-out motions include 176 fixed-wrist turns from POISE and 763 transports. Each trained policy ran each reference once under each of four evaluation seeds. Heft, Heft-C and Dexify have three training seeds each. PPO and SuperMimic have one each and reached 11.1% and 10.3% CR. The table compares mean pass rates for Heft and Dexify after 216 million environment steps each. [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9) · [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) · [Table 4](https://arxiv.org/pdf/2612.44851v1#page=19)

| Simulated Sharpa Wave, full intent | Heft | Dexify | Source |
| --- | ---: | ---: | --- |
| Hand and object tracking (SR-MT) | 71.4% | 76.1% | [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) |
| Mean object errors within 3 cm and 30°, no hold | 66.7% | 71.8% | [Table 8](https://arxiv.org/pdf/2612.44851v1#page=21) |
| Mean object errors within 2 cm and 20°, no hold | 61.4% | 51.4% | [Table 8](https://arxiv.org/pdf/2612.44851v1#page=21) |
| Completion through the hold | 53.6% | 31.3% | [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) |

SR-MT checks mean object errors against 3 cm and 30° and also limits mean error to 6 cm over five fingertips and 8 cm over ten hand keypoints. The two middle rows require no failure and measure only the object from 0.25 seconds to the last recorded frame. Tightening the limits from 3 cm and 30° to 2 cm and 20° puts Heft ahead by ten percentage points before the hold even begins. CR then asks a different question about every instant in the final second. Subtracting CR from the third row would not count slips during that second. [§3.3](https://arxiv.org/pdf/2612.44851v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.44851v1#page=21)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

The authors report a paired CR advantage of 22.2 percentage points for Heft, with a 95% confidence interval of 18.9 to 25.5 points. Transport explains how a hand can win on retention yet lose on completion. Dexify leads on ND, 85.4% to 79.7%. Among transports without a drop its median position error is 15.4 mm against Heft’s 6.4 mm. Transport CR favors Heft, 58.1% to 37.6%. This is the pattern illustrated by the can. [§5.2](https://arxiv.org/pdf/2612.44851v1#page=11) · [Tables 7–8](https://arxiv.org/pdf/2612.44851v1#page=21)

### What do the fingers need to know?

On the 176 in-hand turns Heft reaches 33.9% CR against Dexify’s 4.1%. Zeroing Heft’s tactile input at test time raises ND from 76.3% to 86.5% while lowering CR to 18.2%. Keeping a firm grasp can get in the way of turning the object. This is the authors’ interpretation of the two rates. The test measures dependence on a familiar input and leaves open what a policy trained without touch could learn. [§5.3](https://arxiv.org/pdf/2612.44851v1#page=12) · [Table 12](https://arxiv.org/pdf/2612.44851v1#page=23)

Forcing Heft to follow the finger command 100 ms ahead drops in-hand CR to 9.7%. The override activates on almost every in-hand reference and rarely in transport, where CR changes from 58.1% to 57.9%. A separate test removes the finger path at inference, leaving the decoder free to act. The authors substitute current joint positions and zero velocities, keeping the wrist and object paths. With this change Heft completes 30.4% in hand and 40.5% in transport. Acquiring a grasp from the table still benefits from a finger path. [Table 9](https://arxiv.org/pdf/2612.44851v1#page=21) · [§5.4](https://arxiv.org/pdf/2612.44851v1#page=13)

The missing-path test uses **930** held-out motions involving objects present in training. Overall CR is 38.6% with the current angles and 32.3% with the first frame’s angles held fixed. Table 10 borrows its full-intent numbers from the 939-reference evaluation. Dexify normally adds corrections to the recorded joint angles. With that path missing it adds them to the current angles, so the same output can move the hand differently. Neither controller trained on these incomplete inputs. Small differences also warrant caution because repeat evaluations of the unchanged controllers varied by up to about three CR points. [Appendix C](https://arxiv.org/pdf/2612.44851v1#page=20) · [Table 10](https://arxiv.org/pdf/2612.44851v1#page=22)

### What happens between object updates?

Heft-C trains with a hand–object estimate refreshed every 16–50 steps. At each refresh the authors draw pose noise of 1 cm and 10° once. The reference keeps advancing at 50 Hz. The encoder measures errors against the saved estimate, while the decoder combines the saved object pose with current joint readings. Both receive the estimate’s age in steps divided by 49. Touch stays current. The fingers can react throughout the gap even when the estimated ladle pose stays fixed. [§3.2](https://arxiv.org/pdf/2612.44851v1#page=5) · [§4.6](https://arxiv.org/pdf/2612.44851v1#page=9)

| Object estimate on 939 simulated motions | Heft CR | Heft-C CR |
| --- | ---: | ---: |
| Every step, clean | 53.6% | 39.4% |
| Every 16–50 steps, clean | 12.3% | 34.2% |
| Every step, noisy | 10.0% | 35.4% |
| Every 16–50 steps, noisy | 8.2% | 31.4% |

Heft-C leads by 23.2 percentage points under the delayed, noisy condition it trained on. With clean, current observations it trails by 14.2 points. In-hand CR under both disturbances reaches just 4.2% for Heft-C and 0.0% for Heft. Table 12 reports 17.9% for Heft under a separate noise process that carries over error from one step to the next with an autoregressive coefficient of 0.95. [Table 11 and Appendix D](https://arxiv.org/pdf/2612.44851v1#page=22) · [Table 12](https://arxiv.org/pdf/2612.44851v1#page=23)

## Further Analysis

For a controller that can choose its own finger motion, I would record grasp retention, object error during motion and the final hold separately so that a secure but misaligned grasp remains visible.

**Limitation (authors).** The comparison covers whole systems in simulation, with real sensors and live planners still untested. Heft trains through the hold with an 8 Hz wrist drive, while Dexify training ends at the last frame and uses a 5 Hz drive. [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9) · [§6](https://arxiv.org/pdf/2612.44851v1#page=13)

**Proposed check.** Retrain Heft with and without the extra second of reward at the same wrist bandwidth and step budget, then compare how often grasps inside tolerance at the last frame leave it during the hold.

### Related Papers

- [PWAM estimates a turn from joint motion on a Sharpa hand](/paper/p/2612.30207/). Compare its accumulated rotation estimate with the object pose Heft-C holds between updates.
- [DexGauge separates masking touch from training without it in a loaded-can task](/paper/p/2612.38303/). Its second control helps interpret what Heft’s touch-off test can establish.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손가락이 어디로 움직였는지 기록해도 국자가 손 안에서 돌아가지 않도록 어느 손가락이 얼마나 받쳤는지는 알기 어렵다.
- **기여.** Heft는 기록된 손목과 물체의 경로를 따라가면서 20 ms마다 손가락을 조절한다. 손가락 경로가 빠져도 동작할 수 있다.
- **Novelty.** 의도한 동작을 압축한 code에 촉각과 관절 정보를 결합해 decoder가 다음 명령을 정한다. 학습 중에는 world model이 다음 촉각 입력을 만드는 데 필요한 힘을 예측한다.
- **검증.** Simulation의 held-out 동작 939개에서 느슨한 tracking 기준은 Dexify가 76.1%로 Heft의 71.4%보다 높았다. 물체를 목표 자세에 1초간 유지하는 기준에서는 Heft가 53.6%, Dexify가 31.3%였다.
- **한계.** 물체의 형상 정보는 simulator가 제공한다. 잡음이 섞인 관측을 0.32–1초마다 받으면 이 조건으로 학습한 Heft-C도 손 안에서 물체를 돌리는 동작의 4.2%만 완수했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 국자를 잘 따라 움직이고도 왜 실패했을까?

[Figure 5](https://arxiv.org/pdf/2612.44851v1#page=12)에서 국자의 오목한 부분을 보자. 위아래 두 손 모두 손가락 사이에 손잡이를 끼운 채 국자를 공중에 들고 있다. 초록색 윤곽에 국자의 오목한 부분까지 포개지는 쪽은 위쪽 손이다. 손잡이가 손 안에서 틀어지면 국자의 위치는 목표 근처에 있어도 국자가 향하는 방향은 크게 달라질 수 있다. 기록에는 국자가 어디로 가야 하는지가 담겨 있다. 그 자세를 유지하려면 어느 손가락으로 얼마나 받쳐야 할지는 제어기가 결정한다.

저자들은 손과 물체의 움직임을 기록한 경로를 **reference**, 그중 지금부터 짧은 시간 동안 수행할 구간을 **intent**라고 부른다. 국자를 운반하는 transport 동작에는 시간에 따른 손목과 강체 하나의 위치·방향, 즉 pose가 주어진다. Full intent에는 손가락 관절 각도까지 있다. 손목을 고정한 in-hand 동작에서는 같은 형식의 입력을 받아 손가락만으로 물체를 돌린다. 보통은 처음 0.2초간 손이 reference를 따라간 뒤 policy가 제어를 넘겨받는다. 처음부터 물체가 공중에 있으면 이 준비 구간을 건너뛴다. [§§3.1–3.2](https://arxiv.org/pdf/2612.44851v1#page=5) · [Appendix A](https://arxiv.org/pdf/2612.44851v1#page=19)

### 다음 20 ms에 실행할 명령 하나를 만드는 과정

Heft는 각 step에서 앞으로 0.9초에 걸친 reference에서 10개 frame을 뽑는다. Encoder는 손목의 움직임, 물체 pose, 손가락 명령과 그 속도를 읽는다. 현재 물체 pose와 함께 손가락이 명령에서 얼마나 벗어났는지, 물체가 목표 pose에서 얼마나 벗어났는지도 받는다. 손목이 움직일 때는 물체의 pose error를 손바닥 좌표계로 표현한다. 손과 국자가 함께 이동하는 중에도 손 안에서 국자가 어떻게 놓여 있는지 나타낼 수 있다. [§4.2](https://arxiv.org/pdf/2612.44851v1#page=6) · [Table 1](https://arxiv.org/pdf/2612.44851v1#page=10)

다층 신경망인 MLP가 숫자 16개를 출력하면 finite scalar quantization(FSQ)이 각 값을 미리 정한 16개 수준 중 하나로 반올림한다. 의도한 동작이 손가락 명령을 정하는 head에 전달되는 통로는 이 code 하나다. 학습할 때는 두 보조 head가 code로부터 손가락 명령 구간과 물체의 pose error를 복원한다. 각 reconstruction loss의 가중치는 0.1과 0.05다. 역전파할 때는 반올림 연산을 지나 encoder까지 gradient를 전달하는 straight-through 방식을 쓴다. 복원 과제 덕분에 code에 손가락 각도 정보가 남으면서도 제어기는 상황에 맞춰 다른 각도를 선택할 수 있다.

{% assign mechanism_figure = page.figures[1] %}
{% include paper-figure.html figure=mechanism_figure lang="ko" %}

Decoder는 여기에 두 종류의 정보를 더한다. 먼저 현재와 과거만 보는 causal convolution으로 최근 15개 frame, 즉 300 ms 동안의 관절 위치와 속도, 이전 목표값, 손목 움직임과 촉각을 읽는다. 각 손가락의 촉각 이력을 처리하는 신경망은 가중치를 공유한다. 별도의 point network는 손바닥 좌표계로 표현한 물체 표면의 점 64개와 법선을 처리한다. 손을 구성하는 강체 26개에서 물체 표면까지의 거리와 표면 법선도 decoder에 들어간다. 기본 평가에서는 simulator가 물체의 현재 pose에 맞춰 이 형상 정보를 제공한다. [§4.3](https://arxiv.org/pdf/2612.44851v1#page=7)

손가락 branch는 이 정보와 code를 합친 뒤 출력을 각 관절 범위에 맞춰 변환하고 범위를 넘는 값을 잘라 **22개 관절의 절대 위치 목표**를 만든다. 손목 branch는 다음 frame의 손목 목표 pose에 보정량을 더한다. 각 성분은 병진 10 cm, 회전 1 rad까지 허용한다. 대역폭이 8 Hz인 Cartesian PD controller가 이 목표를 따라간다. 손목 보정량은 손가락 branch로 전달하지 않는다. Simulator가 물리 계산을 네 번 진행하면 손이 관절과 접촉 정보를 다시 읽고 다음 명령을 계산한다. [손목 제어식](https://arxiv.org/pdf/2612.44851v1#page=7) · [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9)

### 학습 중에는 다음 촉각을 어디서 얻을까?

학습한 모델 안에서 다음 동작을 예행하는 imagined rollout에서는 손가락이 느낄 힘을 매번 simulator에 물어볼 수 없다. 저자들은 먼저 simulator에서 기록한 연속 8 step을 한 구간으로 삼아 world model을 학습한다. 현재 상태와 명령, 접촉 정보, 형상과 물리 조건을 주면 다음 상태와 손의 강체 26개 각각에 걸릴 힘 벡터, 관절 토크를 예측한다. Loss는 상태 오차에 강체별 힘 오차의 0.5배, 물체에 작용하는 합력과 손가락 사이에서 쥐는 힘의 오차를 묶은 항의 0.5배, 토크 오차의 0.1배를 더한다. 가령 두 손가락으로 반대 방향에서 더 세게 눌러도 합력은 거의 같을 수 있다. 쥐는 힘을 따로 평가하면 두 grasp의 차이가 드러난다. [§4.4](https://arxiv.org/pdf/2612.44851v1#page=8)

힘 벡터는 손가락마다 세 구역과 손바닥 한 구역, 총 16개의 촉각 값으로 바뀐다. 각 구역에서 **벡터를 먼저 더한 뒤** 그 크기를 구한다. 이 크기를 뉴턴 단위의 F라 하면 log(1 + F)를 log(1 + Fmax)로 나눠 1까지만 쓴다. Fmax는 손끝에서 30 N, 나머지에서 20 N이다. 다음 step의 decoder는 이 값들을 이력으로 받는다. Figure 2는 이 촉각 전달 경로에서 gradient를 차단한다고 표시한다. 실행할 때는 simulation의 접촉력에 같은 변환을 적용한다. [TacMimic은 예측한 접촉력으로 학습한 뒤 촉각 입력 없이 펜을 돌린다](/paper/p/2612.30622/). Heft는 실행 중에도 촉각을 계속 읽는다.

Policy를 갱신할 때는 world model을 고정하고 그 안에서 32 step, 즉 0.64초 동안 동작을 전개한다. 이 구간의 discounted reward에 이후에 받을 보상의 추정치인 value를 더한다. 이 합이 커지고 보조 loss는 작아지도록 시간축을 따라 역전파해 encoder와 decoder를 갱신한다. 미래의 각 항에는 그 시점까지 실패하지 않을 확률을 곱한다. Reward에는 물체의 pose와 속도, 표면 점의 일치도 외에도 손가락 움직임, 물체 지지 여부와 명령의 부드러움이 들어간다. 조기 실패가 없으면 마지막 목표를 고정한 채 학습 episode를 1초 더 진행하므로 뒤늦게 국자가 돌아가도 reward가 깎인다. Inference에서는 encoder와 decoder만 실행한다. [§4.5](https://arxiv.org/pdf/2612.44851v1#page=8) · [Table 5](https://arxiv.org/pdf/2612.44851v1#page=20)

### 국자 동작의 채점

평가기는 월드 좌표계에서 오차를 잰다. 쥐고 있던 물체를 놓치거나 준비 단계에서 policy에 제어를 넘기지 못하거나 물체가 작업 공간을 벗어나면 no drop(ND) 기준에서 탈락한다. 손에 물체가 남아 있어도 위치 오차가 15 cm를 넘으면 조기 종료되어 완료에는 실패한다. **Completion rate(CR)**에 성공으로 집계되려면 이런 실패가 없고 마지막 frame 이후 1초 내내 물체가 최종 목표 위치에서 2 cm, 목표 방향에서 20° 이내에 있어야 한다. 맨 마지막 한 장면만 보고 성공을 판정할 수 없는 이유다. [§3.3](https://arxiv.org/pdf/2612.44851v1#page=6) · [실패 조건](https://arxiv.org/pdf/2612.44851v1#page=19)

Figure 5 왼쪽 아래 그래프에서 Dexify는 기록이 끝나는 순간 이미 회전 오차가 20°를 넘는다. 이어지는 1초 동안 오차가 한 번 더 치솟는다. 1초가 지났을 때 Dexify는 국자를 목표 위치에서 1.8 cm 이내에 들고 있지만 국자의 방향은 목표에서 55° 틀어져 있다. 이 회전 때문에 tracking을 통과하고도 완료 판정에서 탈락한다. Heft의 마지막 오차는 0.4 cm와 2°다. 가운데 캔은 다른 실패를 보여 준다. Dexify의 회전 오차가 17°로 허용 범위 안인데도 캔을 목표에서 3.2 cm 떨어진 곳에 들고 있다. 그래프에서 확인할 수 있는 것은 두 손이 물체를 쥔 결과까지다. 어느 손가락이 어떻게 보정했는지는 알 수 없다. [Figure 5](https://arxiv.org/pdf/2612.44851v1#page=12)

## 검증 결과

### 마지막 1초를 빼도 순위가 바뀔까?

저자들은 아홉 출처에서 모은 [물체 1,521개의 reference 31,914개](https://arxiv.org/pdf/2612.44851v1#page=2)로 네 제어기를 각각 학습했다. MuJoCo Warp 4.2.0에서 오른손 Sharpa Wave를 50 Hz로 제어했다. 학습에서 제외한 동작 939개는 POISE에서 온 손목 고정 회전 176개와 운반 763개다. 학습된 policy마다 네 개의 평가 seed에서 각 동작을 한 번씩 실행했다. 학습 seed는 Heft, Heft-C, Dexify가 각 세 개이고 PPO와 SuperMimic은 각 한 개다. PPO와 SuperMimic의 CR은 각각 11.1%와 10.3%였다. 아래 표는 Heft와 Dexify를 각각 2억 1,600만 environment step 동안 학습한 뒤 비교한 평균 통과율이다. [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9) · [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) · [Table 4](https://arxiv.org/pdf/2612.44851v1#page=19)

| Sharpa Wave simulation, full intent | Heft | Dexify | 근거 |
| --- | ---: | ---: | --- |
| 손과 물체 tracking(SR-MT) | 71.4% | 76.1% | [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) |
| 물체 평균 오차 3 cm·30° 이내, hold 제외 | 66.7% | 71.8% | [Table 8](https://arxiv.org/pdf/2612.44851v1#page=21) |
| 물체 평균 오차 2 cm·20° 이내, hold 제외 | 61.4% | 51.4% | [Table 8](https://arxiv.org/pdf/2612.44851v1#page=21) |
| 마지막 1초의 hold까지 완료 | 53.6% | 31.3% | [Table 2](https://arxiv.org/pdf/2612.44851v1#page=11) |

SR-MT는 물체의 평균 오차가 3 cm와 30° 이내이면서 손끝 다섯 곳의 평균 오차가 6 cm, 손의 keypoint 열 곳의 평균 오차가 8 cm 이내일 것을 요구한다. 표의 가운데 두 행은 실패가 없어야 하고, 시작 0.25초부터 마지막 frame까지 물체만 평가한다. 물체의 허용 오차를 3 cm와 30°에서 2 cm와 20°로 좁히면 마지막 유지 구간에 들어가기 전부터 Heft가 10%p 앞선다. CR은 이어지는 1초 동안 매 순간의 자세를 따로 묻는다. 따라서 셋째 행에서 CR을 뺀 값을 그 1초 사이에 미끄러진 비율로 읽을 수는 없다. [§3.3](https://arxiv.org/pdf/2612.44851v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.44851v1#page=21)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

저자들이 같은 동작끼리 짝을 맞춰 전체 CR 차이를 계산한 결과 Heft가 22.2%p 앞섰다. 95% 신뢰구간은 18.9–25.5%p다. 물체를 더 자주 놓치고도 CR이 높을 수 있는 이유가 운반 동작에서 보인다. ND는 Dexify가 85.4%로 Heft의 79.7%보다 높다. 하지만 떨어뜨리지 않은 운반 동작에서 위치 오차의 중앙값은 Dexify가 15.4 mm, Heft가 6.4 mm다. 운반 CR은 Heft가 58.1%, Dexify가 37.6%였다. 앞서 본 캔처럼 물체를 안정적으로 쥐고도 위치가 어긋날 수 있다. [§5.2](https://arxiv.org/pdf/2612.44851v1#page=11) · [Tables 7–8](https://arxiv.org/pdf/2612.44851v1#page=21)

### 손가락에는 어떤 정보가 필요할까?

손 안에서 물체를 돌리는 176개 동작의 CR은 Heft가 33.9%, Dexify가 4.1%다. 평가할 때 Heft의 촉각 입력을 0으로 만들면 ND는 76.3%에서 86.5%로 오르는데 CR은 18.2%로 떨어진다. 저자들은 손이 물체를 계속 붙들면서 오히려 회전이 어려워졌을 가능성을 제시한다. 이 실험은 이미 쓰던 입력에 얼마나 의존하는지 보여 준다. 처음부터 촉각 없이 학습한 policy가 어떤 전략을 배울 수 있는지는 열려 있다. [§5.3](https://arxiv.org/pdf/2612.44851v1#page=12) · [Table 12](https://arxiv.org/pdf/2612.44851v1#page=23)

Heft가 낸 손가락 목표를 100 ms 앞의 명령을 따르는 값으로 강제 교체하면 in-hand CR이 9.7%로 하락한다. 이 교체는 손 안에서 돌릴 때는 거의 매 동작에서 개입하고 운반할 때는 드물게 작동한다. 운반 CR은 58.1%에서 57.9%로 변했다. 별도 실험에서는 inference 때 손가락 경로를 지우고 decoder가 목표를 정하게 했다. 손목과 물체의 경로를 그대로 두고 손가락 명령에는 현재 관절 각도와 속도 0을 넣는다. 이때 Heft의 CR은 손 안에서 30.4%, 운반에서 40.5%다. 탁자 위의 물체를 처음 집어야 하는 운반에서는 손가락 경로가 여전히 도움이 된다. [Table 9](https://arxiv.org/pdf/2612.44851v1#page=21) · [§5.4](https://arxiv.org/pdf/2612.44851v1#page=13)

손가락 경로를 뺀 평가는 학습에 등장한 물체를 다룬 held-out 동작 **930개**를 사용한다. 전체 CR은 현재 관절 각도를 넣을 때 38.6%, 첫 frame의 각도를 고정해 쓸 때 32.3%다. Table 10의 full intent 열은 939개로 평가한 기본 결과를 가져왔다. Dexify는 원래 기록된 관절 각도에 보정량인 residual action을 더한다. 손가락 경로를 빼면 현재 관절 각도에 더하도록 바꿔서 같은 출력으로도 손이 다르게 움직일 수 있다. 두 제어기 모두 이런 입력으로 학습한 적은 없다. 같은 제어기로 기본 평가를 반복해도 CR이 최대 약 3%p까지 달라져 작은 차이는 신중하게 읽어야 한다. [Appendix C](https://arxiv.org/pdf/2612.44851v1#page=20) · [Table 10](https://arxiv.org/pdf/2612.44851v1#page=22)

### 물체 관측이 갱신될 때까지 손은 어떻게 움직일까?

Heft-C는 16–50 step마다 손과 물체의 추정 상태가 갱신되는 조건으로 학습한다. 갱신할 때마다 1 cm와 10° 크기의 pose noise를 한 번 뽑는다. 그사이 reference는 50 Hz로 계속 진행한다. Encoder는 마지막으로 저장한 추정치를 기준으로 오차를 계산한다. Decoder는 저장된 물체 pose와 지금 읽은 관절 위치를 조합한다. 양쪽 모두 마지막 관측 후 지난 step 수를 49로 나눈 값을 받는다. 촉각은 계속 갱신된다. 추정한 국자 자세가 그대로인 동안에도 손가락은 접촉 변화에 반응할 수 있다. [§3.2](https://arxiv.org/pdf/2612.44851v1#page=5) · [§4.6](https://arxiv.org/pdf/2612.44851v1#page=9)

| Simulation 939개 동작의 물체 추정 조건 | Heft CR | Heft-C CR |
| --- | ---: | ---: |
| 매 step 갱신, 잡음 없음 | 53.6% | 39.4% |
| 16–50 step마다 갱신, 잡음 없음 | 12.3% | 34.2% |
| 매 step 갱신, 잡음 있음 | 10.0% | 35.4% |
| 16–50 step마다 갱신, 잡음 있음 | 8.2% | 31.4% |

Heft-C는 학습 때처럼 갱신 간격이 길고 잡음도 있는 조건에서 Heft보다 CR이 23.2%p 높다. 깨끗한 최신 관측을 주면 14.2%p 낮아진다. 두 교란이 함께 있을 때 in-hand CR은 Heft-C가 4.2%, Heft가 0.0%에 그친다. Table 12에서 Heft가 17.9%를 기록한 별도 실험은 직전 step의 오차가 다음 step에 이어지도록 자기회귀 계수 0.95를 적용했다. [Table 11과 Appendix D](https://arxiv.org/pdf/2612.44851v1#page=22) · [Table 12](https://arxiv.org/pdf/2612.44851v1#page=23)

## 추가 분석

손가락 움직임을 스스로 정하는 제어기라면 물체를 놓치지 않았는지, 이동 중 물체 오차가 얼마였는지, 마지막 자세를 유지했는지 따로 기록해야 단단히 쥐고도 목표에서 벗어나는 실패를 찾을 수 있다.

**한계(저자).** 이 결과는 simulation에서 두 시스템 전체를 비교한 것으로, 실물 센서나 실시간으로 명령을 내리는 상위 모델과의 연결은 아직 검증하지 않았다. Heft는 손목 대역폭 8 Hz로 마지막 유지 구간까지 학습하고, Dexify는 대역폭 5 Hz로 기록의 마지막 frame에서 학습을 끝낸다. [§5.1](https://arxiv.org/pdf/2612.44851v1#page=9) · [§6](https://arxiv.org/pdf/2612.44851v1#page=13)

**확인 제안.** 손목 대역폭과 학습 step 수를 맞춰 마지막 1초의 reward를 주는 조건과 빼는 조건으로 Heft를 각각 다시 학습하고, 마지막 frame에서 이미 허용 범위에 든 물체가 유지 구간 중 범위를 벗어나는 비율을 비교해 볼 수 있다.

### 관련 논문

- [PWAM은 Sharpa 손의 관절 움직임으로 물체가 돌아간 각도를 추정한다](/paper/p/2612.30207/). 매번 추정한 회전량을 누적하는 방식과 Heft-C가 다음 갱신까지 물체 pose를 고정하는 방식을 비교할 수 있다.
- [DexGauge는 캔에 하중을 가할 때 촉각을 가리는 실험과 처음부터 촉각 없이 학습하는 실험을 구분한다](/paper/p/2612.38303/). 두 번째 대조군은 Heft에서 촉각을 꺼 본 결과를 어디까지 해석할 수 있는지 보여 준다.
