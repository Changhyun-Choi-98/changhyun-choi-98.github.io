---
layout: paper-brief
nav_exclude: true
section: paper
title: "TacMimic: Tactile-Aware World Model Is All You Need for Dexterous Hand-Object Tracking Control"
description: "TacMimic cut pen-center error from 8.99 to 4.27 mm in simulation. How did simulated contact forces help a Wuji Hand 2 spin a pen without tactile feedback?"
paper_id: arxiv:2612.30622
permalink: /paper/p/2612.30622/
comment_id: paper-2612.30622
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Zhaoyang Liu", "Shutong Ding", "Panxin Tao", "Yimiao Zhou", "Jingya Wang", "Ye Shi"]
affiliations: ["ShanghaiTech University", "InstAdapt"]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30622v1
aliases: ["TacMimic"]
resource_links: []
summary: "TacMimic learns how a pen responds as the load shifts between fingers, using simulated contact forces during training alone. Across 17 simulated starts it cut mean pen-center error from 8.99 to 4.27 mm against SuperMimic, and a physical Wuji Hand 2 completed 23 turns in one trial."
summary_ko: "TacMimic은 학습할 때만 시뮬레이션의 접촉력을 이용해 손가락 사이로 하중이 옮겨 갈 때 펜이 어떻게 움직이는지 배운다. 시뮬레이션의 17개 시작점에서 펜 중심의 평균 추적 오차가 SuperMimic의 8.99 mm에서 4.27 mm로 줄었고, 실물 Wuji Hand 2는 한 번의 시도에서 23바퀴를 돌렸다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.policy, artifact.encoder, artifact.controller, goal.precision]
featured_tags: [learning.model-based-rl, family.world-model, task.in-hand-rotation, eefmodel.wuji-hand-2, transfer.sim-to-real]
conditions:
  - label: "TacMimic · predicting 21 regional contacts from simulator replay for actor training"
    source: "Fig. 2, §§3.1–3.4, Algorithm 1, Appendices A–C, Tables 7–9"
    tags: [methodrole.proposed-method, learning.model-based-rl, learning.online-rl, family.world-model, family.tactile-encoder, role.critic, objective.forward-dynamics, adapt.architecture-reuse, adapt.input-extension, adapt.module-addition, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, object.rigid-object, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.contact-label, annotation.force-label, traincoverage.single-task-training, robust.sensor-noise, robust.force-perturbation, repro.environment-spec, repro.hyperparameters, repro.seeds]
    sensors:
      - [site.fingertip, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, origin.privileged, use.training-target, use.critic-input, stage.training-only]
      - [site.finger-link, granularity.per-link, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, origin.privileged, use.training-target, use.critic-input, stage.training-only]
      - [site.palm, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, origin.privileged, use.training-target, use.critic-input, stage.training-only]
  - label: "TacMimic · 17 paired starts and a 2,000-turn cap"
    source: "§§4.1–4.2, Table 2, Appendix A.3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, scenario.long-horizon, object.rigid-object, inference.deterministic, action.joint-position, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, metric.pose-error, metric.task-score, evalcoverage.single-task-evaluation]
  - label: "Matched SuperMimic · no regional pen contacts in model or critic"
    source: "§§4.1–4.2, Table 2"
    tags: [methodrole.baseline, learning.model-based-rl, family.world-model, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, protocol.closed-loop-rollout, probe.matched-baseline, ablation.without-touch, metric.pose-error, metric.task-score]
  - label: "42-D scalar ablation · contact flags and normal loads in training"
    source: "§3.2, §4.2, Table 2"
    tags: [methodrole.ablation, learning.model-based-rl, family.world-model, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, protocol.closed-loop-rollout, ablation.with-touch, metric.task-score]
    sensors:
      - [site.fingertip, modality.touch, signal.contact-binary, signal.normal-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
      - [site.finger-link, modality.touch, signal.contact-binary, signal.normal-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
      - [site.palm, modality.touch, signal.contact-binary, signal.normal-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
  - label: "105-D ablation · direct force vectors without the shared finger encoder"
    source: "§3.2, §4.2, Tables 2–3"
    tags: [methodrole.ablation, learning.model-based-rl, family.world-model, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, protocol.closed-loop-rollout, ablation.with-touch, metric.pose-error, metric.task-score]
    sensors:
      - [site.fingertip, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
      - [site.finger-link, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
      - [site.palm, modality.touch, signal.contact-binary, signal.normal-force, signal.3d-force, origin.simulated, use.training-target, use.critic-input, stage.training-only]
  - label: "PPO · stronger action smoothing or relaxed hand tracking at different checkpoints"
    source: "§4.1, Table 2, Appendix B.2"
    tags: [methodrole.baseline, learning.online-rl, evalenv.simulation, sim.mujoco, eefmodel.wuji-hand-2, task.in-hand-rotation, protocol.closed-loop-rollout, metric.task-score, metric.pose-error]
  - label: "Fixed controls · marker forecasts and local Jacobians on 51 simulated trajectories"
    source: "§4.3, Fig. 4, Tables 3 and 5"
    tags: [evalenv.offline-replay, sim.mujoco, datasource.simulation-data, eefmodel.wuji-hand-2, task.in-hand-rotation, family.world-model, protocol.open-loop-prediction, protocol.offline-evaluation, probe.input-perturbation, probe.error-analysis, dataunit.trajectory, metric.pose-error]
  - label: "Frozen TacMimic model · permute only the initial contacts within each trajectory"
    source: "§4.5, Fig. 6"
    tags: [methodrole.ablation, evalenv.offline-replay, sim.mujoco, datasource.simulation-data, family.world-model, task.in-hand-rotation, protocol.offline-evaluation, ablation.shuffled-touch, probe.input-perturbation, metric.pose-error]
  - label: "TacMimic · one physical pen-spinning trial without tactile feedback"
    source: "§4.4, Fig. 5, Table 4, Appendix C.2–C.3"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, frame.end-effector-frame, action.joint-position, control.position-control, execution.closed-loop, protocol.closed-loop-rollout, metric.policy-frequency, metric.task-score]
    sensors:
      - [cameraview.external-camera, origin.estimated, annotation.object-pose, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Hardware baselines · one trial each for PPO and SuperMimic"
    source: "§4.4, Fig. 5, Table 4"
    tags: [methodrole.baseline, evalenv.real-robot, eefmodel.wuji-hand-2, morphology.five-finger, task.in-hand-rotation, scenario.in-hand, metric.task-score, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2612.30622/images/figure-2.webp
    alt:
      en: "A Wuji Hand 2 with 21 contact regions beside the training and deployment diagrams."
      ko: "접촉 영역 21곳을 표시한 Wuji Hand 2 옆에 학습과 배포 경로를 나란히 그렸다."
    caption:
      en: "Follow the upper loop from predicted forces back into the world model. Only the dashed gradient reaches the actor from this rollout. The lower row shows what actually runs on the hand."
      ko: "위쪽 화살표를 따라가면 예측한 힘이 다시 world model로 들어간다. 이 rollout에서 actor로 돌아가는 것은 점선으로 표시한 gradient다. 아래쪽은 실물에서 실행하는 경로다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.30622v1#page=2
  - image: /paper/p/2612.30622/images/figure-4.webp
    alt:
      en: "Marker error at three horizons and one-step Jacobian cosine by checkpoint and trajectory source."
      ko: "세 가지 horizon에서의 marker error와 checkpoint 및 궤적 출처별 one-step Jacobian cosine."
    caption:
      en: "Compare the two models halfway through training. Their one-step position errors nearly coincide in A1, while their responses to joint perturbations differ in B. Each pair in C shares the same source policy."
      ko: "학습을 절반 진행한 시점에 A1의 두 위치 오차는 거의 겹치지만 B에서는 관절 명령 변화에 대한 반응이 다르다. C의 점 두 개씩은 같은 policy가 만든 궤적에서 얻었다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.30622v1#page=7
  - image: /paper/p/2612.30622/images/figure-5.webp
    alt:
      en: "External camera and marker placement beside physical trials of TacMimic, PPO and SuperMimic."
      ko: "외부 카메라와 AprilTag의 배치, TacMimic과 PPO, SuperMimic의 실물 실험 장면."
    caption:
      en: "Read each row on its own clock. TacMimic is still turning the pen at 94 seconds. The middle row shows a drop and the bottom row shows a grasp that survives without completing a turn."
      ko: "행마다 촬영 시각과 간격이 다르다. 맨 위 TacMimic은 94초에도 펜을 돌리고 있다. 가운데는 펜을 떨어뜨렸고, 맨 아래는 계속 쥐고 있어도 한 바퀴를 완성하지 못했다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.30622v1#page=8
---

## At a Glance

- **Problem.** A model can predict where a spinning pen will go and still give a bad answer to a control question. Which way will it move if one finger releases a little earlier?
- **Contribution.** TacMimic uses contact forces from simulation to train a hand to follow a timed trajectory. The policy runs on joint feedback, two points on the pen, its previous action and a preview of the reference motion.
- **Novelty.** A differentiable world model predicts motion and forces across 21 hand regions. Feeding the predicted forces into the next transition lets the effect of a changing grip reach the policy through the training gradient.
- **Evidence.** Both SuperMimic and TacMimic reached the 2,000-turn cap at all 17 simulated starts. TacMimic reduced mean center error from 8.99 to 4.27 mm and axis error from 5.08° to 3.05°.
- **Limitation.** A physical Wuji Hand 2 completed 23 turns before stalling. Each policy had one hardware trial, with a camera tracking a tagged pen and a single motion on repeat.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When can a finger let go?

Imagine moving one finger away a fraction earlier during the exchange in Figure 5. If the other fingers already support the pen, it might continue on schedule. If the departing finger still carries much of the load, the shaft might tip. A controller that eventually makes up the lost angle could finish two rotations on time and still miss the target orientation throughout the exchange. TacMimic learns to follow the pen center and the direction of its axis at each instant. This release example illustrates the authors’ motivation. The paper gives no force trace for that specific hardware exchange. [Introduction, Fig. 2](https://arxiv.org/pdf/2612.30622v1#page=2) · [Physical sequence, Fig. 5](https://arxiv.org/pdf/2612.30622v1#page=8)

The authors did measure load sharing in simulation. They replayed one cycle from each of 17 starts. At least two fingers bore positive normal load in 94.6% of 12,648 frames. Among the 5,386 frames with three loaded fingers, the largest share of total finger load had a median of 48.5%, excluding the palm. Three active contact flags alone would hide which finger carried nearly half the load. Even three compression readings would leave open which finger is pushing along the surface as the shaft turns. [§4.1 and Fig. 3](https://arxiv.org/pdf/2612.30622v1#page=6)

### What the world model learns from one exchange

The gloved right hand has five fingers with four actuated joints each. MuJoCo resolves contacts on the collision geometry. The authors pool the pen contacts into the palm and four regions per finger, covering three segments and a tip. At the last physics substep, a solver constraint with nonpositive separation counts as contact. Each active row contains a flag, summed normal load and the three components of the resultant force from the pen in that link's own frame. Inactive rows are zero. The resulting 21 × 5 array preserves how the load is distributed across the hand. It omits contact moments. [§3.2](https://arxiv.org/pdf/2612.30622v1#page=4) · [Appendix A.1](https://arxiv.org/pdf/2612.30622v1#page=13)

With forces in newtons, the model compresses the load with log(1 + x) and each signed component with asinh(x), which preserves its sign. An encoder shares weights across fingers and combines the finger features with a separate palm representation. The transition model takes this encoding, joint and object state including velocities, and the commanded joint targets. It predicts the next motion and contact array. The predicted probability of contact in each region gates its predicted load and force before the next transition. [§3.2, Eq. 2](https://arxiv.org/pdf/2612.30622v1#page=4)

Consider an eight-step training window that starts just before a release. Only the first state and contact come from the simulator. The model follows the eight recorded joint commands for 0.16 seconds, using its own predictions as subsequent inputs. Simulator records still provide targets at every valid step through termination. This distinction matters when the model releases the pen too soon. It must predict the consequences of the mistaken load distribution while the labels continue to describe what happened under the recorded commands. [Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5)

The motion loss squares state errors after scaling by the running variability of state increments, with orientation error expressed as a rotation vector. Cross-entropy trains each contact flag. Smooth L1 with threshold 1 supervises the ungated load and force predictions over active regions, averaging the three force components first. A frame with no active region contributes zero to those regressions. The model adds the motion and contact losses and 0.1 times a separate finger-collision loss. A failure predictor learns from simulator terminations excluding timeouts. The paper specifies the encoder's weight sharing but leaves its layer widths open. [Eq. 3](https://arxiv.org/pdf/2612.30622v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.30622v1#page=5)

### How a predicted load changes the next command

The authors collect replay in 2,048 parallel environments and warm up the model for 500 iterations. For a policy update they draw 1,024 fresh starts and let the actor choose a new command at each predicted state for 32 steps, or 0.64 seconds. That longer horizon lets a release influence the next grasp. It also gives a prediction error longer to compound. [Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5) · [Table 8](https://arxiv.org/pdf/2612.30622v1#page=14)

Hold the next command fixed for a moment. A small change in the current joint target can shift the pen immediately. The next transition inherits that shift in its motion input. The same command can also transfer load to another finger, which changes the contact input to the next transition. **The first predicted load can affect motion through this second path only when the model takes its second step.** A one-step test can show sensitivity to the starting grip. It cannot measure the benefit of passing a new force estimate forward. The full policy update also accounts for how later actions change. [§3.3, Eq. 5](https://arxiv.org/pdf/2612.30622v1#page=5)

The reward favors matching the center, two shaft points, hand links and joint angles. It penalizes abrupt changes in action, motor loading and finger collisions. The hand can redistribute load freely because the reward includes neither a force-matching term nor a turn bonus. During training, two sigmoid factors reduce the weight of future rewards as center error approaches 50 mm or axis agreement approaches the cosine of 60°. A third factor multiplies this weight by one minus the predicted failure probability. The authors set that probability to zero for the first 300 actor updates and cap it at 0.1 thereafter. This lets a risky release reduce the value of future rewards even before a hard failure. [Eq. 4](https://arxiv.org/pdf/2612.30622v1#page=4) · [Failure prediction](https://arxiv.org/pdf/2612.30622v1#page=5) · [Appendix B.2](https://arxiv.org/pdf/2612.30622v1#page=14)

The actor maximizes the discounted, continuation-weighted rewards plus the critic's estimate of what remains after step 32. The critic sees task state and contacts. The world model, critic and failure predictor keep their parameters fixed during the actor update while gradients pass through their inputs. The critic then fits detached targets computed backward, blending its next estimate and the longer return with λ = 0.95 at discount 0.99. The actor has learned from many possible grips, although two grips with identical actor inputs still elicit the same deterministic command. [Eqs. 5–7 and Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5) · [Table 8](https://arxiv.org/pdf/2612.30622v1#page=14)

### From the first grasp to the next turn on hardware

On the fixed, palm-up hand, an external ZED 2i observes AprilTags on the wrist and both ends of the pen. The wrist calibration stays fixed. The system fits a rigid pose to visible corners, transforms it into the palm frame, applies Kalman filtering and retains the latest valid estimate during brief gaps. For center p and directed unit axis v, it constructs two virtual points p ± 0.10v in meters. Their order identifies the direction of the shaft. Roll about that shaft is invisible. Each point coordinate x becomes 0.15 tanh(x/0.15) before it reaches the actor. [§3.1](https://arxiv.org/pdf/2612.30622v1#page=4) · [Appendix C](https://arxiv.org/pdf/2612.30622v1#page=15)

| Input to the CPU actor at 50 Hz | Values | What they describe |
| --- | ---: | --- |
| Live feedback and action history | 66 | 20 angles, 20 filtered velocities scaled by 0.25, six point coordinates and the 20 components of the previous raw action |
| Current reference | 89 | 20 desired angles, six bounded point coordinates and 21 three-dimensional link positions |
| Ten future frames | 900 | The same 89 entries plus a validity bit at offsets of 5, 10, …, 50 steps |
| Total | 1,055 | Includes one second of preview and no tactile readings or camera pixels |

The ONNX actor outputs 20 corrections. The controller scales each by 0.5, clips it to ±0.6 radians, averages it equally with the previous filtered correction and adds it to the reference angle. After enforcing joint limits, the servo interpolates to each target at a nominal 1 kHz. At the next 20 ms tick the actor reads feedback again. During a camera gap the joints keep updating. [Eq. 1](https://arxiv.org/pdf/2612.30622v1#page=4) · [Appendix C.3](https://arxiv.org/pdf/2612.30622v1#page=15)

The hand first adjusts its grasp with the reference held at frame zero. Playback then cycles through 744 distinct frames spanning two turns in 14.88 seconds. For example, at frame 742 the five-step preview reads frame 3. The previous action, filtered residual and velocity filter survive the wrap, so the fingers can continue an exchange across it. The camera and joint readings close the loop. The world model and critic stay off the robot. [§4.4](https://arxiv.org/pdf/2612.30622v1#page=8) · [Appendix C.3](https://arxiv.org/pdf/2612.30622v1#page=15)

## Evidence

### Who tracks more precisely when four policies finish?

In the authors’ MuJoCo 3.11.0 test, all six policies start from the same hand configuration, velocities and reference phase. One start uses the nominal pen pose. Sixteen others shift the center by 2.91–15.22 mm and change the full orientation by 3.17°–26.89°. The simulated pen is 250 mm long and weighs 25.5 g. Training varied dimensions, mass, friction and sensing errors. Scoring fixes the geometry and uses simulator state. The load-sharing illustration above came from separate MuJoCo 3.17.0 replays. [§4.1](https://arxiv.org/pdf/2612.30622v1#page=5) · [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9) · [Table 7](https://arxiv.org/pdf/2612.30622v1#page=13) · [Table 9](https://arxiv.org/pdf/2612.30622v1#page=15)

Each command advances four 5 ms physics steps. The evaluator compares the resulting center and axis with the reference used to issue that command. An error above 50 mm or 60° ends the trial before crediting the step. The evaluator projects the shaft axis onto the reference plane, accumulates its signed angle and subtracts reversals. The first valid crossing of 2,000 net turns ends the test. Only policies reaching that cap at all 17 starts receive mean errors, averaged over time within a start and then equally across starts. [Table 2 and Eq. 8](https://arxiv.org/pdf/2612.30622v1#page=6) · [Appendix A.3](https://arxiv.org/pdf/2612.30622v1#page=13)

| MuJoCo policy | Starts reaching 1 / 16 / 2,000 turns, each out of 17 | Center (mm) | Axis (°) |
| --- | --- | ---: | ---: |
| SuperMimic | 17 / 17 / 17 | 8.99 | 5.08 |
| Flags and normal loads, 42 entries | 0 / 0 / 0 | — | — |
| Local vectors included, 105 entries, no encoder | 17 / 17 / 17 | 5.20 | 3.24 |
| TacMimic, 105 entries with encoder | 17 / 17 / 17 | 4.27 | 3.05 |
| PPO with stronger smoothing | 17 / 17 / 17 | 9.89 | 7.45 |
| PPO with relaxed hand tracking | 17 / 0 / 0 | — | — |

SuperMimic shares the actor inputs, reward and auxiliary collision loss with TacMimic. Its world model and critic omit regional pen contact. The scalar variant actually failed earlier than this baseline, crossing the center limit at 12 starts and the axis limit at five. Its best run reached 0.115 turns. With the three local components restored, even direct input without an encoder reached the cap every time. That change adds both information and prediction targets. Holding all 105 entries fixed isolates the smaller encoder comparison, a further 17.8% reduction in center error and 5.8% in axis error. The two PPO runs crashed during training and used checkpoints at 14,000 and 8,000 iterations with different rewards. [§4.2](https://arxiv.org/pdf/2612.30622v1#page=6) · [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9)

The long test scores the pen alone. In the separate single-cycle replay, the authors compared all 20 joint angles with their references over 744 steps at 17 starts. Across 252,960 joint samples, TacMimic's mean absolute deviation was 13.21° and the 95th percentile was 35.02°. A hand can redistribute its grip and still keep the pen on course. [§5.2, Table 6](https://arxiv.org/pdf/2612.30622v1#page=9)

### Can the model tell which way the pen will move?

Three policies supplied the replay trajectories, one per start for SuperMimic, TacMimic and smoothness PPO. Every four steps, the authors took the next 32 commands and replayed them from the same physical state in the models, giving TacMimic its initial contacts. That makes 186 overlapping windows per trajectory, or 9,486 windows from 51 trajectories. Here the target is where MuJoCo puts the two unbounded shaft points under those commands. In Table 2 the target was the desired motion. [§4.3, Eqs. 9–10](https://arxiv.org/pdf/2612.30622v1#page=6)

At 24 phases per trajectory the authors also restore the simulator state and perturb each joint target by +1 and −1 milliradian with later controls fixed. Central differences estimate a 6 × 20 Jacobian, the sensitivity of six point coordinates to twenty joint targets. Across 1,224 probes, the cosine between this matrix and the model derivative measures directional agreement. The norm of their difference also reflects scale. At 10,000 iterations, one-step marker errors were close at 2.58 and 2.48 mm for SuperMimic and TacMimic, yet the cosines were 0.453 and 0.595. [Fig. 4, Table 3](https://arxiv.org/pdf/2612.30622v1#page=7)

{% assign derivative_figure = page.figures[1] %}
{% include paper-figure.html figure=derivative_figure lang="en" %}

At 20,000 iterations the respective marker errors were 20.14 and 1.92 mm, the cosines 0.314 and 0.648, and the Jacobian errors 0.148 and 0.081 m/rad. The unencoded vector model reached a cosine of 0.612. Keeping TacMimic fixed and substituting a whole contact array from another instant in the same trajectory lowered its cosine from 0.648 to 0.533. The substitution preserves relationships among fingers inside a reading, but may pair that reading with a physically impossible pose. It tests whether the model uses the initial contact. [Table 3](https://arxiv.org/pdf/2612.30622v1#page=7) · [§4.5, Fig. 6](https://arxiv.org/pdf/2612.30622v1#page=8)

**The ranking changes on SuperMimic trajectories.** On those 3,162 windows, TacMimic predicts the first step more accurately at 2.44 mm against 10.12 mm. By step eight the errors are 12.56 and 11.63 mm. At step 32 on the same commands, TacMimic reaches 41.14 mm of marker error while SuperMimic reaches 15.16 mm. TacMimic remains ahead on its own and PPO trajectories, bringing the equally weighted mean to 23.94 versus 55.55 mm. A strong local derivative and a lower pooled error leave room for substantial drift on a particular policy's movements. [Table 5](https://arxiv.org/pdf/2612.30622v1#page=9)

### What happened on the physical hand?

The authors counted complete rotations in the intended direction independently of the reference clock. PPO dropped the pen before one turn. The recording leaves the PPO variant unspecified. SuperMimic held on but rocked the pen back and forth for zero complete turns. TacMimic completed 23 consecutive turns and then stalled. Figure 5 ends while the pen is still rotating. Table 4 gives the outcome of the full recording. With one trial per policy there is no estimate of how consistently each can repeat its performance. [§4.4, Fig. 5 and Table 4](https://arxiv.org/pdf/2612.30622v1#page=8)

{% assign experiment_figure = page.figures[2] %}
{% include paper-figure.html figure=experiment_figure lang="en" %}

## Further Analysis

For learning the timing of a release, I would pair a position test with small command perturbations at the same grasp. The halfway checkpoint in [Figure 4](https://arxiv.org/pdf/2612.30622v1#page=7) shows how similar position errors can hide different responses to a correction.

**Limitation (authors).** Contact also reaches the critic, so the closed-loop comparison leaves open how much the gradient through predicted contact contributes. [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9)

**Proposed check.** Following the authors’ suggestion, retrain with identical forward contact predictions but stop gradients through the predicted contacts, then compare tracking errors and early exits at the same 17 starts.

### Related Papers

- [ViTacDex uses live fingertip observations when object pose tracking fails](/paper/p/2612.12760/). Compare the signals available to its deployed actor during a visual gap.
- [MorphMPC differentiates through contact to choose the next command online](/paper/p/2612.07741/). TacMimic performs its model-based optimization during training.
- [One Touch, Two Futures replays the same push on two friction fields](/paper/p/2612.11970/). Compare changing the simulated surface with shuffling the initial contact input to a frozen model.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 회전하는 펜의 다음 위치를 잘 맞히는 모델도 손가락 하나가 펜을 조금 일찍 놓으면 어느 방향으로 움직일지 잘못 예측할 수 있다.
- **기여.** TacMimic은 시뮬레이션의 접촉력으로 정해진 시간에 맞춰 펜의 궤적을 따라가는 법을 배운다. 실행 중 policy는 관절 상태와 펜 위의 두 점, 직전 action, 현재와 미래의 reference를 읽는다.
- **Novelty.** 미분 가능한 world model이 운동과 함께 손의 21개 영역에 걸리는 힘을 예측한다. 예측한 힘을 다음 스텝에 다시 입력하면 손가락 사이에서 하중이 옮겨 간 효과를 gradient를 통해 policy 학습에 반영할 수 있다.
- **검증.** 시뮬레이션의 17개 시작점에서 SuperMimic과 TacMimic 모두 2,000회전 상한에 도달했다. TacMimic은 펜 중심의 평균 오차를 8.99 mm에서 4.27 mm로, 축의 각도 오차를 5.08°에서 3.05°로 줄였다.
- **한계.** 실물 Wuji Hand 2에서는 23회전 뒤에 펜이 멈췄다. 외부 카메라로 표식을 붙인 펜을 추적하며 같은 동작을 반복했고, 각 policy를 한 번씩만 시험했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 어느 순간에 손가락을 떼도 될까?

Figure 5에서 펜을 다른 손가락으로 넘기는 순간, 한 손가락을 조금 일찍 뗀다고 생각해 보자. 이미 다른 손가락들이 무게를 받치고 있다면 펜은 예정대로 돌아갈 수 있다. 떼려는 손가락이 여전히 하중의 상당 부분을 담당한다면 펜이 기울 수도 있다. 나중에 속도를 높여 정해진 시간 안에 두 바퀴를 채워도 손가락을 바꾸는 동안에는 목표 각도에서 계속 벗어날 수 있다. TacMimic의 과제는 매 순간 펜의 중심과 축 방향을 목표에 맞추는 것이다. 이 예는 저자가 제시한 연구 동기를 풀어 쓴 것이다. 논문에는 해당 실물 장면에서 각 손가락에 걸린 힘의 기록까지 나오지는 않는다. [서론과 Fig. 2](https://arxiv.org/pdf/2612.30622v1#page=2) · [실물 장면, Fig. 5](https://arxiv.org/pdf/2612.30622v1#page=8)

시뮬레이션에서는 하중을 실제로 어떻게 나눠 받는지 측정했다. 시작점 17곳에서 한 주기씩 재생한 12,648개 프레임 중 94.6%에서 손가락 두 개 이상에 양의 수직 하중이 걸렸다. 손가락 세 개가 하중을 받는 5,386개 프레임에서는 손바닥을 빼고 손가락에 걸린 전체 하중 중 가장 큰 몫의 중앙값이 48.5%였다. 세 손가락의 접촉 여부만 보면 어느 손가락이 절반 가까이를 받치는지 구별할 수 없다. 누르는 힘의 크기까지 알더라도 펜이 돌아갈 때 누가 표면을 따라 어느 쪽으로 미는지는 여전히 알기 어렵다. [§4.1과 Fig. 3](https://arxiv.org/pdf/2612.30622v1#page=6)

### 손가락이 펜을 넘길 때 world model이 배우는 것

장갑을 씌운 오른손에는 손가락 다섯 개가 있고 손가락마다 관절 네 개를 구동한다. MuJoCo는 충돌 형상을 바탕으로 접촉을 계산한다. 저자들은 펜과의 접촉을 손바닥 한 곳, 손가락마다 마디 세 곳과 손끝 한 곳으로 묶었다. 마지막 physics substep에 solver의 제약이 있고 두 표면의 분리 거리가 0 이하이면 접촉으로 센다. 각 행에는 접촉 여부, 수직 하중의 합, 펜이 해당 영역에 가하는 합력을 그 링크의 좌표계로 나타낸 세 성분을 넣는다. 닿지 않은 영역은 모두 0으로 채운다. 이 21 × 5 배열에는 손의 어느 부분이 하중을 받는지가 남고 접촉 모멘트는 빠진다. [§3.2](https://arxiv.org/pdf/2612.30622v1#page=4) · [부록 A.1](https://arxiv.org/pdf/2612.30622v1#page=13)

힘의 단위는 N이다. 값의 범위를 줄이기 위해 수직 하중에는 log(1 + x)를, 양쪽 방향을 구분해야 하는 힘 성분에는 부호를 보존하는 asinh(x)를 적용한다. Encoder는 다섯 손가락에 같은 가중치를 적용해 특징을 뽑고, 손바닥은 별도로 처리한 뒤 합친다. 다음 상태를 계산하는 모델은 이 특징과 관절 및 물체의 상태, 각 속도, 관절 목표각을 받아 다음 순간의 운동과 접촉 배열을 함께 예측한다. 각 영역의 예측 접촉 확률이 낮으면 다음 스텝으로 넘기는 하중과 힘도 작아진다. [§3.2, 식 2](https://arxiv.org/pdf/2612.30622v1#page=4)

펜을 놓기 직전에 시작하는 8스텝짜리 학습 구간을 보자. 모델 입력에 시뮬레이터의 상태와 접촉을 그대로 쓰는 시점은 맨 처음이다. 이후 0.16초 동안은 기록된 관절 명령 여덟 개를 재생하되, 매번 모델이 예측한 상태와 접촉을 다음 입력으로 넣는다. 한편 정답으로 쓸 시뮬레이터 기록은 종료 스텝까지 계속 제공한다. 모델이 실제보다 손가락을 일찍 뗐다고 예측했다면 다음 스텝은 잘못 분배된 하중에서 시작한다. 이때도 채점 기준은 같은 명령을 실행한 시뮬레이터에서 실제로 일어난 변화다. [Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5)

운동에 대한 loss는 자세 오차를 회전 벡터로 나타내고 각 상태의 오차를 그 상태의 증분에서 누적 추정한 표준편차로 나눈 뒤 제곱해 평균한다. 접촉 여부에는 cross-entropy를 쓴다. 하중과 힘에는 접촉 확률을 곱하기 전의 예측을 사용해 실제 접촉 영역에서만 임계값 1인 smooth L1을 계산한다. 힘은 세 성분에 걸쳐 먼저 평균하고, 접촉 영역이 전혀 없는 프레임에서는 두 회귀 항을 0으로 둔다. 운동과 접촉에 대한 loss에 손가락 충돌을 예측하는 별도 loss의 0.1배를 더한다. 실패 예측기는 시간 초과를 제외한 시뮬레이터의 종료 기록을 배운다. 논문은 encoder의 가중치 공유 방식까지 설명하며 각 층의 폭은 밝히지 않았다. [식 3](https://arxiv.org/pdf/2612.30622v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.30622v1#page=5)

### 예측한 하중이 관절 명령을 바꾸는 경로

저자들은 2,048개 환경에서 병렬로 데이터를 모으고 먼저 500회 동안 모델을 학습한다. Policy를 갱신할 때는 저장한 기록에서 시작점 1,024개를 새로 뽑는다. 이번에는 actor가 예측 상태를 읽을 때마다 새 명령을 만들어 32스텝, 즉 0.64초를 내다본다. 모델을 학습할 때의 8스텝보다 길어서 방금 펜을 놓은 동작이 다음에 잡는 동작에 미칠 영향까지 반영할 수 있다. 그만큼 예측 오차도 더 오래 누적된다. [Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5) · [Table 8](https://arxiv.org/pdf/2612.30622v1#page=14)

바로 다음 관절 명령은 고정해 놓고 현재 목표각만 조금 바꿔 보자. 펜의 위치가 바로 달라지면 그 차이가 다음 스텝의 운동 상태에 남는다. 같은 명령이 펜을 받치던 하중 일부를 다른 손가락으로 옮기면 다음 스텝의 접촉 입력도 달라진다. **첫 스텝에서 예측한 하중이 이 두 번째 경로를 거쳐 운동에 영향을 주는 시점은 모델이 두 번째 스텝을 계산할 때다.** 한 스텝만 검사해도 처음에 어떻게 쥐고 있었는지에 따라 반응이 달라지는지는 볼 수 있다. 새로 예측한 힘을 다음 입력으로 넘긴 효과는 그 검사만으로 분리하기 어렵다. 실제 policy를 갱신할 때는 이후 action이 바뀌는 효과까지 미분한다. [§3.3, 식 5](https://arxiv.org/pdf/2612.30622v1#page=5)

Reward는 펜 중심, 펜 위의 두 점, 손 링크의 위치와 관절각이 reference에 가까울수록 커진다. 갑작스러운 action 변화와 모터 부하, 손가락 충돌에는 비용이 붙는다. 정해진 힘을 그대로 재현하는 항이나 한 바퀴를 채울 때 주는 보너스가 없어 하중을 나누는 방법은 달라져도 된다. 학습 중에는 중심 오차가 50 mm에 가까워지거나 두 축의 내적이 60°의 코사인 값에 가까워지면 두 sigmoid 함수가 이후 보상의 가중치를 줄인다. 여기에 1에서 예측 실패 확률을 뺀 값을 곱한다. 처음 300번 actor를 갱신할 때는 이 확률을 0으로 두고 이후에도 상한을 0.1로 제한한다. 위험한 타이밍에 손가락을 떼면 실제로 종료 기준을 넘기 전에도 미래의 보상 가치가 낮아진다. [식 4](https://arxiv.org/pdf/2612.30622v1#page=4) · [실패 예측](https://arxiv.org/pdf/2612.30622v1#page=5) · [부록 B.2](https://arxiv.org/pdf/2612.30622v1#page=14)

Actor는 각 스텝의 할인과 지속 가중치를 적용한 보상에 32스텝 이후의 가치를 더한 값을 최대화한다. 남은 가치를 추정하는 critic은 과제 상태와 접촉을 함께 본다. Actor를 갱신할 때는 world model과 critic, 실패 예측기의 파라미터를 고정하고 입력을 따라 gradient를 전달한다. 그다음 critic은 다음 시점의 추정치와 더 긴 구간의 수익을 λ = 0.95로 혼합하고 할인율 0.99를 적용해 뒤에서부터 계산한 정답에 맞춰 학습한다. 이 정답 쪽으로는 gradient를 흘리지 않는다. 여러 하중 분포를 경험하며 배운 actor라도 실행 시 입력이 완전히 같은 두 파지 상태에는 동일한 명령을 낸다. [식 5–7과 Algorithm 1](https://arxiv.org/pdf/2612.30622v1#page=5) · [Table 8](https://arxiv.org/pdf/2612.30622v1#page=14)

### 실물에서 처음 펜을 쥔 다음 다시 한 바퀴를 돌리기까지

손바닥이 위로 오게 손을 고정하고, 외부 ZED 2i로 손목과 펜 양끝의 AprilTag를 관측한다. 손목의 좌표 변환은 여러 프레임에서 보정한 뒤 고정한다. 영상에서 보이는 표식 꼭짓점으로 펜의 자세를 구해 손바닥 좌표계로 옮기고 Kalman filter를 적용한다. 잠깐 추적이 끊기면 마지막 유효 추정치를 유지한다. 펜의 중심을 p, 방향을 구분하는 단위 축을 v라고 하면 가상 점 두 개의 위치는 m 단위로 p ± 0.10v가 된다. 점의 순서를 통해 축의 방향은 알 수 있지만 펜 자체의 긴 축을 중심으로 도는 roll은 구별할 수 없다. 각 좌표 x를 0.15 tanh(x/0.15)로 변환한 뒤 actor에 넣는다. [§3.1](https://arxiv.org/pdf/2612.30622v1#page=4) · [부록 C](https://arxiv.org/pdf/2612.30622v1#page=15)

| CPU에서 50 Hz로 실행하는 actor의 입력 | 값 개수 | 구성 |
| --- | ---: | --- |
| 현재 피드백과 직전 action | 66 | 관절각 20개, 필터링 후 0.25를 곱한 속도 20개, 펜의 두 점 좌표 6개, 직전 raw action의 성분 20개 |
| 현재 reference | 89 | 목표각 20개, 범위를 제한한 두 점의 좌표 6개, 링크 21개의 3차원 위치 |
| 미래 프레임 10개 | 900 | 5, 10, …, 50스텝 뒤의 reference 89개에 유효 여부 한 비트씩 추가 |
| 합계 | 1,055 | 1초 앞까지의 preview를 포함하며 촉각 측정값과 카메라 픽셀은 입력에서 제외 |

ONNX actor는 보정값 20개를 출력한다. Controller는 각 값에 0.5를 곱하고 ±0.6 rad로 제한한 다음 직전 필터 출력과 절반씩 섞어 현재 기준 관절각에 더한다. 관절 한계를 적용한 뒤 servo가 명목 1 kHz로 새 목표까지 보간한다. 20 ms 뒤에는 actor가 피드백을 다시 읽는다. 카메라 관측이 끊긴 동안에도 관절 상태는 계속 갱신한다. [식 1](https://arxiv.org/pdf/2612.30622v1#page=4) · [부록 C.3](https://arxiv.org/pdf/2612.30622v1#page=15)

처음에는 reference를 0번 프레임에 고정하고 손이 펜을 쥐는 자세를 조절한다. 재생을 시작하면 14.88초에 두 바퀴를 도는 744개 프레임을 순환한다. 예를 들어 742번 프레임에서 5스텝 뒤를 미리 읽으면 3번 프레임이 나온다. 주기 경계에서도 직전 action, 필터링한 보정값, 관절 속도 필터를 유지하므로 손가락을 바꾸던 도중에 한 주기가 끝나도 이어서 움직일 수 있다. 실물의 피드백은 카메라와 관절에서 받으며 world model과 critic은 실행하지 않는다. [§4.4](https://arxiv.org/pdf/2612.30622v1#page=8) · [부록 C.3](https://arxiv.org/pdf/2612.30622v1#page=15)

## 검증 결과

### 네 policy가 모두 완주했다면 무엇을 비교할까?

저자들이 구성한 MuJoCo 3.11.0 평가에서 여섯 policy는 같은 손 자세와 속도, 같은 reference 위상에서 시작한다. 기본 펜 자세 한 개에 더해 중심을 2.91–15.22 mm 옮기고 3차원 자세를 3.17°–26.89° 바꾼 조건 16개를 쓴다. 길이 250 mm, 질량 25.5 g의 펜을 사용했다. 학습할 때는 치수와 질량, 마찰, 센서 오차를 바꾸지만 평가할 때는 형상을 고정하고 시뮬레이터의 상태를 직접 읽는다. 앞서 본 하중 분담 자료는 MuJoCo 3.17.0에서 따로 재생한 결과다. [§4.1](https://arxiv.org/pdf/2612.30622v1#page=5) · [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9) · [Table 7](https://arxiv.org/pdf/2612.30622v1#page=13) · [Table 9](https://arxiv.org/pdf/2612.30622v1#page=15)

명령 한 번에 5 ms씩 네 번 물리 계산을 진행한다. 명령을 실행한 뒤의 중심과 축을 그 명령을 낼 때 사용한 reference와 비교한다. 중심 오차가 50 mm를 넘거나 축 방향 오차가 60°를 넘으면 그 스텝의 회전량을 인정하기 전에 종료한다. 축을 reference의 회전 평면에 투영해 부호가 있는 각도 변화를 누적하므로 거꾸로 돌아간 만큼은 뺀다. 순회전 수가 처음 2,000회에 이르는 유효 스텝에서 평가가 끝난다. 17개 시작점 모두에서 상한에 도달한 policy에 한해 시작점별로 시간 평균을 구한 후 각 시작점에 같은 가중치를 줘 평균 오차를 낸다. [Table 2와 식 8](https://arxiv.org/pdf/2612.30622v1#page=6) · [부록 A.3](https://arxiv.org/pdf/2612.30622v1#page=13)

| MuJoCo에서 실행한 policy | 1 / 16 / 2,000회전에 도달한 시작점 수, 각각 17곳 중 | 중심 (mm) | 축 (°) |
| --- | --- | ---: | ---: |
| SuperMimic | 17 / 17 / 17 | 8.99 | 5.08 |
| 접촉 여부와 수직 하중 42차원 | 0 / 0 / 0 | — | — |
| 국소 힘 벡터를 포함한 105차원, encoder 제외 | 17 / 17 / 17 | 5.20 | 3.24 |
| TacMimic 105차원, encoder 포함 | 17 / 17 / 17 | 4.27 | 3.05 |
| Action 변화를 더 강하게 억제한 PPO | 17 / 17 / 17 | 9.89 | 7.45 |
| 손 자세 추적 조건을 완화한 PPO | 17 / 0 / 0 | — | — |

SuperMimic은 actor 입력, reward, 손가락 충돌에 대한 보조 loss가 TacMimic과 같다. 이 baseline의 world model과 critic은 펜과 접촉한 영역별 정보를 받지 않는다. 접촉 여부와 수직 하중을 더한 42차원 모델은 오히려 이 baseline보다 일찍 실패했다. 시작점 12곳에서는 중심 오차, 5곳에서는 축 오차가 한계를 넘었고 최고 기록도 0.115회전이었다. 영역마다 국소 힘의 세 성분을 추가하자 encoder 없이 직접 입력해도 모두 상한에 도달했다. 여기서는 입력 정보와 예측할 정답이 함께 바뀐다. 105차원 측정값을 그대로 두고 encoder를 추가한 비교에서는 중심 오차가 17.8%, 축 오차가 5.8% 더 줄었다. 두 PPO 실험은 학습 중 비정상 종료되어 각각 14,000회와 8,000회 시점의 checkpoint를 썼고 reward도 달랐다. [§4.2](https://arxiv.org/pdf/2612.30622v1#page=6) · [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9)

장시간 평가에서는 펜만 채점했다. 저자들은 별도의 한 주기 재생 실험에서 시작점 17곳마다 744스텝 동안 20개 관절각을 각각 reference와 대조했다. 관절 표본 252,960개에서 TacMimic의 절대 오차 평균은 13.21°, 95백분위수는 35.02°였다. 펜을 쥔 손의 자세가 달라져도 펜 자체는 목표 궤적을 따라갈 수 있다. [§5.2, Table 6](https://arxiv.org/pdf/2612.30622v1#page=9)

### 관절 목표각을 바꾸면 펜이 움직일 방향도 맞힐까?

SuperMimic과 TacMimic, action 변화를 억제한 PPO로 시작점마다 궤적을 하나씩 만들었다. 네 스텝 간격으로 이후 32개 명령을 가져와 모델들이 동일한 물리 상태에서 재생하도록 하고, TacMimic에는 초기 접촉도 제공했다. 궤적 하나에서 서로 겹치는 구간이 186개씩 나오므로 궤적 51개에서 얻은 구간은 총 9,486개다. 여기서 채점 기준은 같은 명령을 받았을 때 MuJoCo에서 두 가상 점이 실제로 도달한 위치다. 두 점의 좌표에는 범위를 제한하는 함수를 적용하지 않는다. Table 2에서 사용한 기준은 미리 정해 둔 목표 궤적이었다. [§4.3, 식 9–10](https://arxiv.org/pdf/2612.30622v1#page=6)

각 궤적에서 24개 시점을 골라 같은 시뮬레이터 상태를 복원하고, 이후 명령은 고정한 채 각 관절 목표각을 +1 mrad와 −1 mrad씩 바꿨다. 두 결과의 중앙 차분으로 관절 목표각 20개에 따라 두 점의 좌표 6개가 얼마나 변하는지 나타내는 6 × 20 Jacobian을 구한다. 이렇게 얻은 1,224개 지점에서 시뮬레이터의 행렬과 모델을 미분한 행렬의 cosine은 방향이 얼마나 일치하는지 나타낸다. 두 행렬의 차이에 대한 norm은 크기 차이도 반영한다. 학습 10,000회 시점에서 SuperMimic과 TacMimic의 한 스텝 뒤 marker error는 2.58 mm와 2.48 mm로 비슷했다. 같은 시점에 Jacobian cosine은 0.453과 0.595로 차이가 났다. [Fig. 4, Table 3](https://arxiv.org/pdf/2612.30622v1#page=7)

{% assign derivative_figure = page.figures[1] %}
{% include paper-figure.html figure=derivative_figure lang="ko" %}

20,000회 시점에는 같은 순서로 marker error가 20.14 mm와 1.92 mm, cosine이 0.314와 0.648, Jacobian 오차가 0.148 m/rad와 0.081 m/rad였다. Encoder 없이 벡터를 쓴 모델의 cosine은 0.612였다. 학습을 끝낸 TacMimic의 다른 조건은 고정한 채 초기 접촉 배열 전체를 같은 궤적의 다른 시점에서 가져오자 cosine이 0.648에서 0.533으로 내려갔다. 한 시점의 손가락 간 하중 관계는 보존하지만 그 접촉과 현재 자세의 조합은 물리적으로 불가능할 수도 있다. 이 검사는 모델이 초기 접촉 정보를 활용하는지 보여준다. [Table 3](https://arxiv.org/pdf/2612.30622v1#page=7) · [§4.5, Fig. 6](https://arxiv.org/pdf/2612.30622v1#page=8)

**SuperMimic이 만든 궤적에서는 순위가 뒤집힌다.** 이 궤적에서 뽑은 3,162개 구간의 첫 스텝 오차는 TacMimic이 2.44 mm로 SuperMimic의 10.12 mm보다 작다. 8스텝 뒤에는 각각 12.56 mm와 11.63 mm다. 같은 명령을 32스텝까지 재생하면 TacMimic의 marker error는 41.14 mm, SuperMimic은 15.16 mm가 된다. TacMimic 자체 궤적과 PPO 궤적에서는 TacMimic의 우위가 유지되어 세 출처를 동일하게 가중한 평균은 23.94 mm 대 55.55 mm다. 국소적인 미분값이 더 정확하고 전체 평균 오차도 작더라도 특정 policy가 만든 동작에서는 시간이 지나면서 예측이 크게 어긋날 수 있다. [Table 5](https://arxiv.org/pdf/2612.30622v1#page=9)

### 실물 손에서 펜은 어떻게 멈췄을까?

실물에서는 reference의 재생 횟수와 독립적으로 의도한 방향으로 온전히 돌린 횟수를 세었다. PPO는 한 바퀴를 채우기 전에 펜을 떨어뜨렸고 영상으로는 어떤 PPO 변형을 썼는지 확인할 수 없다. SuperMimic은 펜을 놓치지는 않았지만 앞뒤로 흔들기만 해서 완전한 회전은 0회였다. TacMimic은 23바퀴를 연속으로 돌린 뒤 회전이 멈췄다. Figure 5 마지막 사진에서는 아직 펜이 돌아가며 녹화 전체의 결과는 Table 4에 있다. 각 policy를 한 번씩 시험했으므로 이 결과를 얼마나 일관되게 재현할 수 있는지는 알 수 없다. [§4.4, Fig. 5와 Table 4](https://arxiv.org/pdf/2612.30622v1#page=8)

{% assign experiment_figure = page.figures[2] %}
{% include paper-figure.html figure=experiment_figure lang="ko" %}

## 추가 분석

손가락을 떼는 타이밍을 학습할 때 필자라면 같은 파지 상태에서 위치 오차와 작은 명령 변화에 대한 반응을 함께 검사하겠다. [Figure 4](https://arxiv.org/pdf/2612.30622v1#page=7)의 학습 중간 시점에서 보듯이 위치 오차가 비슷해도 보정 명령에 따른 반응은 다를 수 있다.

**한계(저자).** Critic에도 접촉 정보가 들어가므로 closed-loop 비교만으로는 예측한 접촉을 거쳐 전달되는 gradient의 기여를 따로 알기 어렵다. [§5.3](https://arxiv.org/pdf/2612.30622v1#page=9)

**확인 제안.** 저자들의 제안에 따라 순전파에서 예측 접촉을 그대로 전달하되 역전파에서 그 경로의 gradient만 차단해 다시 학습하고, 같은 시작점 17곳에서 추적 오차와 조기 종료 횟수를 비교할 수 있다.

### 관련 논문

- [ViTacDex가 물체 자세 추적이 끊겼을 때 실시간 손끝 관측을 활용하는 방법](/paper/p/2612.12760/). 시각 정보가 끊긴 동안 배포한 actor가 쓸 수 있는 신호를 비교할 수 있다.
- [MorphMPC가 실행 중 접촉 모델을 미분해 다음 명령을 고르는 방법](/paper/p/2612.07741/). TacMimic은 모델을 이용한 최적화를 학습 중에 수행한다.
- [One Touch, Two Futures가 두 마찰 분포에서 같은 밀기 명령을 재생하는 방법](/paper/p/2612.11970/). 시뮬레이션 표면의 조건을 바꿨을 때와 학습을 마친 모델의 초기 접촉 입력을 섞었을 때를 비교해 볼 수 있다.
