---
layout: paper-brief
nav_exclude: true
section: paper
title: "Belief in Hand: Purely Tactile Object Reorientation from Unknown Initial Poses"
description: "Belief in Hand uses joint feedback to find a hidden feature on a cube. In simulation, training with five pose hypotheses reached 92.5% success versus 2.1% with one."
paper_id: arxiv:2612.39744
permalink: /paper/p/2612.39744/
comment_id: paper-2612.39744
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Lennart Röstel", "Johannes Pitz", "Leon Sievers", "Berthold Bäuml"]
affiliations: ["Learning AI for Dextrous Robots Lab, Technical University of Munich", "Institute of Robotics and Mechatronics, German Aerospace Center (DLR)"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.39744v1
aliases: ["Belief in Hand", "FMDPF", "Flow-Matching Denoising Particle Filter", "Disentangled Tandem Q-Learning", "DTQ", "DLR-Hand II"]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2612.39744v1"}
  - {label: Project, url: "https://aidx-lab.org/belief-in-hand"}
summary: "A hand that starts without knowing which way a cube faces can find a small protrusion by moving its fingers and tracking several possible poses. In simulation, the hand reached its target in 92.5% of trials after training with five hypotheses and 2.1% with one."
summary_ko: "처음에 큐브가 어느 쪽을 향하는지 모르는 손도 여러 자세 후보를 추적하며 손가락을 움직이면 작은 돌기를 찾아 방향을 알아낼 수 있다. 시뮬레이션에서 후보 5개로 학습했을 때 목표 방향을 맞춘 비율은 92.5%, 1개로 학습했을 때는 2.1%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, contribution.model, artifact.policy, artifact.controller, artifact.training-recipe, modelscope.specialist-model, scenario.in-hand, task.in-hand-rotation, object.rigid-object, object.partial-observability, goal.success-improvement, goal.interpretability]
featured_tags: [task.in-hand-rotation, modality.proprioception, role.state-estimator, mechanism.flow-matching, transfer.sim-to-real]
conditions:
  - label: "FMDPF · one-step hand and object state estimation with replayed simulator ground truth"
    source: "§§III–IV, Eqs. 13–17, Algorithm 1, Table I, Appendix C"
    tags: [methodrole.proposed-method, evalenv.simulation, role.state-estimator, taskgen.state-estimation, learning.supervised-learning, objective.forward-dynamics, mechanism.flow-matching, backbone.mlp, fusion.film, inference.sampling, inference.multi-step, datasource.simulation-data, annotation.object-pose, metric.latency, repro.hyperparameters]
    sensors:
      - [modality.proprioception, origin.simulated, stage.training-and-inference]
      - [origin.privileged, use.training-target, stage.training-only]
  - label: "ECRL and DTQ · simulated DLR-Hand II with shared replay and privileged exploration"
    source: "Fig. 4, §§V–VI, Eqs. 18–22, Appendix A"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.four-finger, role.critic, role.controller, learning.online-rl, trainstage.co-training, backbone.mlp, fusion.concatenation, collectionmethod.policy-rollouts, datasource.simulation-data, dataunit.episode, action.joint-position, control.impedance-control, control.torque-control, execution.closed-loop, metric.policy-frequency, repro.environment-spec, repro.hyperparameters]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [origin.privileged, use.policy-input, use.critic-input, stage.training-only]
  - label: "Two-cube object · held-out starting grasps · full belief at five seconds"
    source: "§VII-A1–2, Table II and Fig. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.four-finger, exposure.held-out, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.training-time, statistics.standard-deviation]
    sensors:
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Two-cube object · ECRL without the privileged actor"
    source: "Table II, §VII-A2, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, modality.proprioception, learning.online-rl, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
  - label: "Two-cube object · teacher with true state at evaluation"
    source: "Table II, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, learning.online-rl, ablation.oracle-state, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Two-cube object · recurrent student imitating teacher actions"
    source: "Table II, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, modality.proprioception, transfer.distillation, learning.imitation-learning, objective.action-regression, backbone.rnn, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Two-cube object · recurrent policy trained directly by reinforcement learning"
    source: "Table II, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, modality.proprioception, learning.online-rl, system.end-to-end-policy, backbone.rnn, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Estimator comparison · FMDPF training cost and rotation error"
    source: "§VII-A3, Table III"
    tags: [methodrole.proposed-method, evalenv.simulation, role.state-estimator, mechanism.flow-matching, metric.throughput, metric.memory-footprint, metric.pose-error, metric.rmse, metric.success-rate]
  - label: "Estimator comparison · tuned diffusion denoising particle filter"
    source: "§VII-A3, Table III, Appendix C"
    tags: [methodrole.baseline, evalenv.simulation, role.state-estimator, mechanism.diffusion, metric.pose-error, metric.rmse, metric.success-rate]
  - label: "Estimator comparison · Transformer with a flow head"
    source: "§VII-A3, Table III, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, role.state-estimator, backbone.transformer, mechanism.flow-matching, metric.throughput, metric.memory-footprint, metric.pose-error, metric.rmse, metric.success-rate]
  - label: "Estimator comparison · GRU with a flow head"
    source: "§VII-A3, Table III, Appendix B"
    tags: [methodrole.baseline, evalenv.simulation, role.state-estimator, backbone.rnn, mechanism.flow-matching, metric.throughput, metric.memory-footprint, metric.pose-error, metric.rmse, metric.success-rate]
  - label: "Estimator comparison · differentiable particle filter"
    source: "§VII-A3, Table III"
    tags: [methodrole.baseline, evalenv.simulation, role.state-estimator, metric.throughput, metric.memory-footprint, metric.pose-error, metric.rmse, metric.success-rate]
  - label: "Two-cube object · retraining with different particle counts, pooling and optimization choices"
    source: "§VII-A4, Table IV"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, modality.proprioception, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Two-cube object · same weights, medoid input with fixed or resampled targets"
    source: "§VII-A6–7, Eq. 23, Figs. 9–10"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, modality.proprioception, probe.input-perturbation, ablation.frozen-policy, protocol.closed-loop-rollout, metric.pose-error]
  - label: "Two-cube object · initialize the same filter with true orientation"
    source: "§VII-A8, Fig. 11"
    tags: [methodrole.ablation, evalenv.simulation, eef.dexterous-hand, modality.proprioception, ablation.frozen-policy, ablation.oracle-state, protocol.closed-loop-rollout]
  - label: "Four known shapes · simulation fine-tuning and evaluation with a ten-second limit"
    source: "§VII-B, Fig. 13 and Appendix A"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand, morphology.four-finger, modality.proprioception, trainstage.fine-tuning, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical DLR-Hand II · four object-specific agents, 112 trials without a hard timeout"
    source: "§VI-B, Table I, §VII-B, Fig. 13"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, eef.dexterous-hand, morphology.four-finger, action.joint-position, control.torque-control, control.impedance-control, execution.closed-loop, protocol.closed-loop-rollout, metric.policy-frequency, metric.success-rate, statistics.confidence-interval]
    sensors:
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.derived, use.policy-input, stage.inference-only]
figures:
  - image: /paper/p/2612.39744/images/fig1-identifying-touch.jpg
    alt:
      en: "Four photographs of a DLR-Hand II turning a blue cube with a small orange block, each with wireframes of candidate poses."
      ko: "파란 큐브에 주황색 돌기가 달린 물체를 돌리는 DLR-Hand II의 사진 네 장과 자세 후보를 그린 와이어프레임."
    caption:
      en: "Look at the orange block in the third frame. Once a finger touches it, the blue outlines agree on which corner carries the block."
      ko: "세 번째 사진에서 손가락이 주황색 돌기에 닿는다. 그 뒤 파란 윤곽선들이 돌기가 달린 모서리 위치까지 일치한다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.39744v1#page=1
  - image: /paper/p/2612.39744/images/fig6-control-loop.jpg
    alt:
      en: "The estimator updates a set of particles and a goal-conditioned encoder feeds the policy controlling a four-finger hand."
      ko: "Estimator가 갱신한 particle 집합을 목표와 함께 인코딩해 네 손가락을 제어하는 policy에 전달하는 구조."
    caption:
      en: "Follow the 50 Hz readings up the left side. Both the estimator and the policy receive them. Only the lower loop computes torques at 1,000 Hz."
      ko: "왼쪽의 50 Hz 측정값이 estimator와 policy 양쪽으로 들어간다. 아래쪽 제어 루프에서 1,000 Hz로 torque를 계산한다."
    locator: "Fig. 6 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.39744v1#page=9
  - image: /paper/p/2612.39744/images/fig9-two-cube.jpg
    alt:
      en: "Five frames of a simulated turn and a plot of angular error and two measures of uncertainty over five seconds."
      ko: "시뮬레이션에서 큐브를 돌리는 다섯 장면과 5초간 각도 오차 및 두 종류의 불확실성 추이."
    caption:
      en: "At 2.8 s the current observation alone is ambiguous again (green). The filtered estimate stays narrow (red) while the angular error (blue) continues to fall."
      ko: "2.8초에는 현재 관측만으로 추정한 분포가 다시 넓어진다(초록). Filter의 분포는 좁게 유지되고(빨강) 목표까지 각도 오차는 계속 줄어든다(파랑)."
    locator: "Fig. 9 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.39744v1#page=12
  - image: /paper/p/2612.39744/images/fig10-medoid.jpg
    alt:
      en: "Three plots compare full particle input, a repeated central particle and the same central particle with changing goals."
      ko: "전체 particle, 대표 particle 복제, 복제와 목표 변경을 적용한 세 조건의 각도 오차와 두 분포의 폭."
    caption:
      en: "In the middle panel the blue median falls close to zero by two seconds. Keeping the hand moving by changing the goal (green) leaves much more disagreement. Bands span the middle half of rollouts."
      ko: "가운데에서 전체 후보를 본 조건(파랑)의 중앙값은 2초 무렵 0에 가까워진다. 목표를 바꿔 계속 움직이게 해도(초록) 후보 간 차이가 크게 남는다. 음영은 사분위 범위다."
    locator: "Fig. 10 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.39744v1#page=13
  - image: /paper/p/2612.39744/images/fig13-transfer.png
    alt:
      en: "Real and simulated success rates for an R, a squirrel, a travel adapter and the two-cube object."
      ko: "R자 물체, 다람쥐, 여행용 어댑터, 돌기 달린 큐브의 실물과 시뮬레이션 success rate."
    caption:
      en: "Read the blue hardware points against the horizontal axis. Bars show 95% Wilson confidence intervals. The red simulation points use a ten-second limit."
      ko: "가로축에서 파란 점이 실물 success rate이고 막대는 95% Wilson 신뢰구간이다. 빨간 점은 10초 제한을 둔 시뮬레이션 결과다."
    locator: "Fig. 13 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.39744v1#page=15
---

## At a Glance

- **Problem.** A hand touching only the flat faces of a cube can miss a small protrusion that determines which way the cube faces. Earlier goal-conditioned tactile policies started from a known pose.
- **Contribution.** Belief in Hand learns to find a revealing contact and turn the object to a specified orientation, using joint feedback alone.
- **Novelty.** A particle filter tracks several possible hand and object states. The policy sees their disagreement and can move to resolve it without a reward for gathering information.
- **Evidence.** On a simulated cube with a protrusion, training with one, five or twenty particles gave 2.1%, 92.5% and 92.2% success. Four object-specific policies reached 76–95% on the physical hand.
- **Limitation.** The shape is known. The 112 physical trials had no hard timeout.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Which corner carries the small cube?

In [Figure 9](https://arxiv.org/pdf/2612.39744v1#page=12), a simulated hand holds a large blue cube with a small yellow cube fixed off center. The reader can see the yellow cube from the first frame. The hand has no camera or fingertip sensor. As long as the fingers touch only the large cube, many grasps admit all 24 rotations that leave a plain cube looking the same. Turning to the goal requires locating the one feature that breaks that symmetry. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10) · [§VII-B](https://arxiv.org/pdf/2612.39744v1#page=13)

The task gives the hand a goal pose, including a desired position and orientation. [Earlier work](https://arxiv.org/pdf/2612.39744v1#page=2) supplied the initial pose. Here the initial **belief** is a distribution over feasible grasps. As the hand moves, this distribution records which states remain plausible given its actions and measurements. The default filter represents it with 20 equally weighted samples called particles. Even if each started at a different rotation, they could miss the correct one. The update therefore needs a way to move a hypothesis when a new contact reveals something unexpected. [§III-B](https://arxiv.org/pdf/2612.39744v1#page=4) · [§VI-A](https://arxiv.org/pdf/2612.39744v1#page=8)

### What happens every 100 milliseconds?

1. **Read the fingers.** The DLR-Hand II has four fingers with three actuated joints each. At 50 Hz the hand records 12 measured angles and 12 tracking errors, each the filtered target angle minus the measured angle. Five readings form a 5 × 24 observation. A finger pressing against the block can fall short of its target. Under static impedance control the deviation is proportional to the applied torque. This is how contact enters the policy. [Table I and Fig. 6](https://arxiv.org/pdf/2612.39744v1#page=9)
2. **Predict motion.** Each particle contains joint angles, velocities and filtered targets, plus object pose and linear and angular velocity. Together these have 48 local coordinates. A learned dynamics model uses that particle and the last command to predict a change and variance for each coordinate. The particles are split across five networks trained on different subsets of stored transitions. [Eq. 13](https://arxiv.org/pdf/2612.39744v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.39744v1#page=16)
3. **Incorporate the contact.** The flow-matching denoising particle filter (FMDPF) encodes the new observation once. For each particle it starts a fresh random draw, with orientation uniform over 3D rotations. At each point on the integration grid a denoiser uses that draw’s current value, flow time and observation features to estimate a clean state and variance. The filter combines this estimate with the motion prediction, weighting the more precise estimate more heavily, then steps toward the result. All these steps fit inside one hand update. [Eqs. 16–17](https://arxiv.org/pdf/2612.39744v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.39744v1#page=7)
4. **Move again.** The encoder receives each updated particle together with its pose difference from the goal. A shared 64-unit multilayer perceptron, self-attention across particles and a residual block produce features that are averaged. A feedforward policy reads this summary and the current observation to issue 12 target angles. A low-pass filter smooths them and a 1 kHz impedance controller computes joint torques until the next 10 Hz decision. [§VI-E](https://arxiv.org/pdf/2612.39744v1#page=10) · [Appendix A](https://arxiv.org/pdf/2612.39744v1#page=15)

{% assign loop_diagram = page.figures[1] %}
{% include paper-figure.html figure=loop_diagram lang="en" %}

What if a motion prediction is confident and wrong? FMDPF also computes a second update with a wider motion distribution. If that wider distribution better explains the gap between motion and observation estimates, its update receives more weight. This lets a surprising touch redirect particles. The filter keeps equal weights throughout. The authors report about 10 ms for filtering 20 particles on a T400 GPU with a ten-point flow grid. [§IV-D](https://arxiv.org/pdf/2612.39744v1#page=7) · [Eqs. 24–25](https://arxiv.org/pdf/2612.39744v1#page=16)

### What survives the touch at 2.3 seconds?

In the example, uncertainty about orientation starts near 1.1 rad. The authors measure spread by drawing two rotations independently, taking the shortest angle between them and averaging half that angle over pairs. They compute it twice, once from the latest 100 ms alone and once from the particles carrying the whole history. A narrow spread means the samples agree. The blue curve separately measures the true angle remaining to the goal. [Eq. 23 and Fig. 9](https://arxiv.org/pdf/2612.39744v1#page=12)

At about 2.3 seconds the index finger presses the yellow block. Both spreads fall almost to zero while the cube still has more than a radian to turn. By 2.8 seconds the latest readings alone again admit several orientations, but the filter still tracks the one identified by touch. Each motion prediction now starts from a particle that already accounts for that contact. The hand reaches the target around three seconds. For success the simulator checks the actual rotation at five seconds, allowing an error of 0.4 rad. Dropping the cube or drifting outside tolerance by that last frame costs the trial. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10)

{% assign identification = page.figures[2] %}
{% include paper-figure.html figure=identification lang="en" %}

### Why learn to probe?

A teacher that knows the yellow block’s location has little reason to seek it. The authors train the estimator and policy together on the same experience, a scheme called estimator-coupled reinforcement learning (ECRL). Newton runs 8,192 worlds with the MuJoCo Warp solver. Contact stiffness, friction, joint noise and other parameters vary across worlds. Training and evaluation use separate pools of stable grasps. [§§VI-D–E](https://arxiv.org/pdf/2612.39744v1#page=9)

The simulator supplies the true state after each action. The dynamics network learns to predict it from the previous state and action. The denoiser learns to recover it from an interpolation between noise and that state, conditioned on the measurement. Both minimize a single-step negative log likelihood that penalizes errors more on dimensions predicted with high confidence and charges for large variances. The implementation uses β-NLL with β = 0.5 and weights rotation tenfold. [Eqs. 14–15](https://arxiv.org/pdf/2612.39744v1#page=6) · [Appendix C](https://arxiv.org/pdf/2612.39744v1#page=16)

Disentangled tandem Q-learning (DTQ) selects a privileged policy to drive each episode with probability 0.2. A shared actor sees simulator state in privileged mode and zeros in its place in deployable mode. Both modes contribute to one replay buffer. For each replayed transition the algorithm draws the mode again and trains the corresponding critic head on reward plus discounted future value under that mode. The deployable actor maximizes the value predicted by its own head. The privileged actor gives equal weight to both heads, encouraging exploration useful to the deployable one. At deployment the hand uses an exponential moving average of the actor weights in deployable mode, with exploration disabled. [Fig. 4](https://arxiv.org/pdf/2612.39744v1#page=7) · [Eqs. 18–21](https://arxiv.org/pdf/2612.39744v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.39744v1#page=15)

Reward credits reductions in orientation and position error and penalizes awkward postures and abrupt target changes. Finding the yellow block can improve future reward even when the first movement takes the cube farther from its goal. No term pays for reducing particle spread. For a third of replay samples the algorithm draws a fresh goal and recomputes the reward from stored states. [Eq. 22](https://arxiv.org/pdf/2612.39744v1#page=9) · [§VI-F](https://arxiv.org/pdf/2612.39744v1#page=10)

## Evidence

### How many hypotheses does the task need?

The authors’ main test samples goal rotations from the 24 rotations of the cube and scores about 8,000 simulated episodes per evaluation. All rows below use the same five-second test on the two-cube object after 24 hours of training. The default is the mean and standard deviation over four independent runs. Each alternative is a single run. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10)

| Simulated DLR-Hand II with joint feedback | Success | Source |
| --- | ---: | --- |
| ECRL + DTQ, 20 particles | 92.2% ± 2.1 percentage points | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| ECRL with a single privileged critic head and no privileged actor | 19.5% | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| Recurrent student imitating a teacher with true state | 3.0% | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| ECRL + DTQ, five particles | 92.5% | [Table IV](https://arxiv.org/pdf/2612.39744v1#page=12) |
| ECRL + DTQ, one particle | 2.1% | [Table IV](https://arxiv.org/pdf/2612.39744v1#page=12) |

Training with five particles gained 90.4 percentage points over training with one. The 0.3-point difference between five and twenty is smaller than the variation across default runs. The 72.7-point gain from adding DTQ depends on the time budget. ECRL alone reached similar performance in roughly twice the time. With the policy setup fixed, a tuned diffusion filter also reached 91.9%, within 0.3 points of FMDPF. The results support keeping several hypotheses. Success rates alone give little reason to prefer flow matching over the tuned diffusion filter. [§VII-A2–3 and Table III](https://arxiv.org/pdf/2612.39744v1#page=11)

### Would more time spent moving explain the difference?

Figure 10 keeps the trained estimator and policy fixed. At every decision the filter still tracks 20 particles. The authors select the particle most central in rotation to the others, the medoid, and copy it into all 20 slots just before the policy encoder. This hides disagreement from the actor while leaving the filter able to register a revealing touch. The hand often turns to a plausible goal and holds there with the true orientation still wrong. [§VII-A7](https://arxiv.org/pdf/2612.39744v1#page=13)

Resampling the goal every second keeps the hand moving, yet the underlying particles still agree far less often than with full input. Across about 8,000 rollouts the median spread with full input falls near zero by two seconds. With repeated medoid input and changing goals it remains above 0.8 rad at five seconds. The authors infer that seeing uncertainty helps the policy find informative contacts. Changing the target also changes the task, so this control cannot isolate motion duration exactly.

{% assign medoid = page.figures[3] %}
{% include paper-figure.html figure=medoid lang="en" %}

### What transfers to the physical hand?

For each known shape the authors fine-tuned a separate agent in simulation with wider randomization, no privileged rollouts and ten seconds per goal. They then deployed it without training on hardware. The physical DLR-Hand II used the same joint feedback with random starting poses hidden from the policy. Across 112 trials with no hard timeout, success was 95% each for the R and squirrel, 76% for the travel adapter and about 84% for the two-cube object by the plot. The authors suggest that the adapter’s finer details make it harder to identify. They give no trial counts by object. [§VII-B](https://arxiv.org/pdf/2612.39744v1#page=13) · [Fig. 13 and Appendix A](https://arxiv.org/pdf/2612.39744v1#page=15)

{% assign hardware = page.figures[4] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

Comparing the spread from the latest observation with the spread of the accumulated belief reveals how long a brief touch guides subsequent turns. The starting reference matters when comparing [PWAM’s physical turns from a preset orientation](/paper/p/2612.30207/) and [ViTacDex’s transparent-object trial with one initial pose registration](/paper/p/2612.12760/).

**Limitation (authors).** The controller assumes known geometry and a separate agent per object. [§VIII](https://arxiv.org/pdf/2612.39744v1#page=15)

**Proposed check.** Repeat the full-input and medoid tests on the physical cube with matched grasps, fixed targets and a common deadline, recording time to first contact with the protrusion, final angle and drops.

### Related Papers

- [How fingertip presses calibrate the DLR Hand II’s joint torque sensors](/paper/p/2612.06487/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손가락이 큐브의 평평한 면만 짚으면 어느 쪽에 작은 돌기가 있는지 알기 어렵다. 기존의 목표 지향 촉각 제어기는 시작 자세를 미리 알고 출발했다.
- **기여.** Belief in Hand는 관절 신호만으로 자세를 구별할 수 있는 곳을 찾아 접촉하고 물체를 목표 방향으로 돌리는 법을 학습한다.
- **Novelty.** Particle filter가 손과 물체의 가능한 상태를 여러 개 추적한다. Policy는 후보들이 얼마나 다른지 보고, 정보 획득에 따로 보상을 주지 않아도 그 차이를 좁힐 동작을 배운다.
- **검증.** 돌기가 달린 큐브를 돌리는 시뮬레이션에서 particle 1개, 5개, 20개로 학습했을 때 success rate는 각각 2.1%, 92.5%, 92.2%였다. 실물에서는 물체별로 학습한 policy 네 개가 76–95%를 기록했다.
- **한계.** 물체의 형상을 알고 시작한다. 실물 112회 평가에는 엄격한 시간 상한을 두지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 작은 큐브는 어느 모서리에 달려 있을까?

[Fig. 9](https://arxiv.org/pdf/2612.39744v1#page=12)의 시뮬레이션에서 손이 쥔 큰 파란 큐브에는 중심에서 벗어난 자리에 작은 노란 큐브가 붙어 있다. 독자는 첫 장면부터 노란 큐브를 볼 수 있다. 손에는 카메라도 손끝 센서도 없다. 큰 큐브만 짚은 파지에서는 정육면체를 돌려도 모양이 같은 24가지 방향이 모두 가능할 때가 많다. 그중 목표로 지정한 방향을 맞추려면 대칭을 깨는 단서인 노란 돌기의 위치를 알아내야 한다. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10) · [§VII-B](https://arxiv.org/pdf/2612.39744v1#page=13)

손에는 물체가 도달해야 할 위치와 방향을 합친 목표 자세가 주어진다. [선행 연구](https://arxiv.org/pdf/2612.39744v1#page=2)는 초기 자세를 알려 줬다. 여기서는 손이 쥘 수 있는 여러 상태에 걸쳐 확률이 분산된 채로 출발한다. 지금까지 손이 내린 명령과 측정한 신호를 고려할 때 어떤 상태가 얼마나 그럴듯한지를 나타내는 분포가 **belief**다. 기본 설정에서는 이 분포를 같은 가중치의 표본인 particle 20개로 표현한다. 처음부터 20개가 각기 다른 방향을 나타내도 실제 방향이 그 안에 없을 수 있다. 새 접촉이 예상을 벗어났을 때 후보 자체를 움직일 방법이 필요한 이유다. [§III-B](https://arxiv.org/pdf/2612.39744v1#page=4) · [§VI-A](https://arxiv.org/pdf/2612.39744v1#page=8)

### 100 ms마다 손 안에서는 무슨 일이 일어날까?

1. **관절이 목표에 얼마나 못 미쳤는지 읽는다.** DLR-Hand II는 손가락 네 개에 각각 구동 관절이 세 개씩 있다. 50 Hz로 관절각 12개를 측정하고, 각 관절의 필터링된 목표 각도에서 측정 각도를 빼서 추종 오차 12개를 얻는다. 다섯 번의 측정을 쌓으면 5 × 24 크기의 관측이 된다. 손가락이 돌기에 걸리면 지시한 만큼 굽혀지지 않을 수 있다. Impedance control에서 정지 상태의 추종 오차는 관절에 가해진 torque에 비례한다. 접촉 정보는 이 경로로 policy에 들어간다. [Table I과 Fig. 6](https://arxiv.org/pdf/2612.39744v1#page=9)
2. **직전 명령의 결과를 예측한다.** Particle 하나에는 관절각과 각속도, 필터링된 목표 각도, 물체의 자세와 선속도·각속도가 들어간다. 각 성분의 변화를 표현하는 데 총 48차원이 필요하다. Dynamics model은 직전 particle과 명령을 받아 다음 상태까지의 변화량과 각 차원의 분산을 예측한다. Replay buffer의 서로 다른 부분집합으로 학습한 네트워크 다섯 개가 particle을 나눠 맡는다. [식 13](https://arxiv.org/pdf/2612.39744v1#page=6) · [부록 C](https://arxiv.org/pdf/2612.39744v1#page=16)
3. **새로 감지한 접촉을 반영한다.** Flow-matching denoising particle filter(FMDPF)는 새 관측을 한 번 인코딩해 모든 particle에 공유한다. Particle마다 무작위 표본에서 출발하며 회전은 3차원의 모든 방향에서 균일하게 뽑는다. Denoiser는 적분 단계마다 현재 표본, flow의 진행 시점, 관측 특징으로 잡음이 없는 상태의 평균과 분산을 추정한다. Filter는 이 값과 앞의 동작 예측을 결합할 때 분산이 작은 쪽에 더 큰 가중치를 주고 그 결과를 향해 표본을 움직인다. 이 과정이 손의 한 제어 주기 안에 끝난다. [식 16–17](https://arxiv.org/pdf/2612.39744v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.39744v1#page=7)
4. **다음 동작을 실행한다.** 각 particle에 그 후보의 물체 자세와 목표 자세의 차이를 붙인다. Belief encoder는 공유 MLP로 각 후보를 처리한다. 은닉층 크기는 64다. 후보 간 self-attention과 residual block을 거친 특징을 평균 낸다. Feedforward policy는 이 요약과 현재 관측으로 목표 관절각 12개를 출력한다. Low-pass filter로 목표 변화를 부드럽게 만들고 1 kHz impedance controller가 관절 torque를 계산한다. Policy는 10 Hz로 새 관측을 읽고 다음 명령을 내린다. [§VI-E](https://arxiv.org/pdf/2612.39744v1#page=10) · [부록 A](https://arxiv.org/pdf/2612.39744v1#page=15)

{% assign loop_diagram = page.figures[1] %}
{% include paper-figure.html figure=loop_diagram lang="ko" %}

움직임을 잘못 예측했는데도 모델이 분산을 아주 작게 잡으면 새 관측을 거의 무시할 수 있다. FMDPF는 같은 동작 예측의 분산을 넓혀서 계산한 결과도 준비한다. 예측과 관측이 가리키는 상태 간 차이가 커서 넓은 분포로 더 잘 설명되면 두 번째 결과에 비중을 둬 뜻밖의 접촉에도 particle을 옮길 수 있게 한다. Particle끼리의 가중치는 계속 같다. 저자들은 T400 GPU에서 flow 적분 지점 10개로 particle 20개를 갱신하는 데 약 10 ms가 걸렸다고 보고한다. [§IV-D](https://arxiv.org/pdf/2612.39744v1#page=7) · [식 24–25](https://arxiv.org/pdf/2612.39744v1#page=16)

### 2.3초에 돌기를 짚고 나면 어떤 정보가 남을까?

처음에는 물체 방향의 불확실성이 약 1.1 rad다. 저자들은 한 분포에서 두 방향을 독립적으로 뽑아 두 방향 사이의 최소 회전각을 구한다. 여러 쌍의 평균을 절반으로 나눈 값이 분포의 폭이다. 최근 100 ms만 본 분포와 과거 이력을 이어받은 particle 분포에 이 값을 각각 계산한다. 폭이 좁으면 후보들의 방향이 비슷하다는 뜻이다. 물체가 목표까지 실제로 얼마나 더 돌아야 하는지는 파란 곡선으로 따로 표시한다. [식 23과 Fig. 9](https://arxiv.org/pdf/2612.39744v1#page=12)

약 2.3초에 검지가 노란 돌기를 누른다. 두 분포의 폭이 모두 거의 0으로 떨어지지만 목표까지는 여전히 1 rad 넘게 남았다. 2.8초에는 최근 측정값만 보면 다시 여러 방향이 가능하지만 filter는 돌기를 짚어 알아낸 방향을 계속 추적한다. 다음 움직임을 예측할 때 그 접촉을 이미 반영한 particle에서 출발하기 때문이다. 손은 약 3초에 목표에 도달한다. 시뮬레이터는 5초가 되는 마지막 시점에 실제 물체와 목표의 각도 차이가 0.4 rad 이내인지 채점한다. 중간에 큐브를 떨어뜨리거나 한때 목표를 맞췄어도 최종 오차가 허용 범위를 벗어나면 실패다. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10)

{% assign identification = page.figures[2] %}
{% include paper-figure.html figure=identification lang="ko" %}

### 손은 왜 돌기를 찾는 법을 배울까?

노란 돌기의 위치를 이미 아는 teacher에게는 굳이 돌기를 찾아 만질 이유가 없다. 저자들은 estimator와 policy가 같은 경험으로 함께 배우는 estimator-coupled reinforcement learning(ECRL)을 썼다. Newton에서 MuJoCo Warp solver로 8,192개 환경을 병렬 구동하고 접촉 강성, 마찰, 관절 잡음 등을 환경마다 다르게 설정했다. 처음에 물체를 안정적으로 쥔 상태도 학습용과 평가용으로 나눴다. [§§VI-D–E](https://arxiv.org/pdf/2612.39744v1#page=9)

시뮬레이터는 동작 직후의 실제 상태를 알려 준다. Dynamics model은 직전 상태와 명령에서 이 값을 예측한다. Denoiser에는 잡음과 실제 상태 사이를 보간한 표본을 주고 관측을 조건으로 실제 상태를 복원하게 한다. 두 모델 모두 한 단계에 대한 negative log-likelihood를 최소화한다. 모델이 확신한 차원에서 오차가 나면 벌점이 크고 분산을 무작정 키워도 비용이 든다. 구현에서는 β가 0.5인 β-NLL을 쓰고 물체 회전 항에는 가중치를 10배로 준다. [식 14–15](https://arxiv.org/pdf/2612.39744v1#page=6) · [부록 C](https://arxiv.org/pdf/2612.39744v1#page=16)

Disentangled tandem Q-learning(DTQ)에서는 각 episode를 시작할 때 20% 확률로 privileged policy에 손을 맡긴다. 두 policy는 actor를 공유한다. Privileged 모드에서는 시뮬레이터의 실제 상태를 추가로 받고, 실물에 쓸 모드에서는 그 자리를 0으로 채운다. 어느 쪽이 모은 경험이든 같은 replay buffer에 넣는다. 학습할 때는 꺼낸 전이마다 모드를 다시 뽑는다. 해당 모드의 critic head는 즉시 보상에 같은 모드로 행동할 때의 미래 가치를 할인해 더한 값을 학습한다. 실물용 actor는 자기 head가 평가한 가치만 높인다. Privileged actor는 두 head에 같은 비중을 둬 실물용 policy에도 유용한 경험을 모으도록 유도한다. 배포할 때는 actor 가중치의 지수이동평균을 사용하고 실물용 모드에서 탐색을 끈다. [Fig. 4](https://arxiv.org/pdf/2612.39744v1#page=7) · [식 18–21](https://arxiv.org/pdf/2612.39744v1#page=8) · [부록 A](https://arxiv.org/pdf/2612.39744v1#page=15)

목표 방향과 위치의 오차를 줄이면 보상을 받고 기준 손 자세에서 벗어나거나 관절 목표를 급하게 바꾸면 벌점을 받는다. 당장 큐브가 목표에서 조금 멀어져도 돌기를 찾아낸 덕에 이후 보상이 커질 수 있다. Particle 분포를 좁혀도 별도 보상은 없다. Replay 표본의 3분의 1은 목표를 다시 뽑고 저장한 상태로 보상을 다시 계산한다. [식 22](https://arxiv.org/pdf/2612.39744v1#page=9) · [§VI-F](https://arxiv.org/pdf/2612.39744v1#page=10)

## 검증 결과

### 후보가 몇 개나 필요할까?

저자들의 기본 실험은 정육면체의 회전 대칭 24개 중에서 목표 방향을 뽑고 평가 한 번에 약 8,000개 episode를 채점한다. 아래는 모두 돌기 달린 큐브로 24시간 학습한 뒤 같은 5초 조건에서 시험한 결과다. 기본 설정은 독립 학습 4회의 평균과 표준편차이고 다른 설정은 각각 한 번 학습했다. [§VII-A1](https://arxiv.org/pdf/2612.39744v1#page=10)

| 시뮬레이션 DLR-Hand II와 관절 피드백 | Success rate | 원문 |
| --- | ---: | --- |
| ECRL + DTQ, particle 20개 | 92.2% ± 2.1%p | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| ECRL, privileged actor를 빼고 실제 상태를 보는 critic head 하나 사용 | 19.5% | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| 실제 상태를 아는 teacher를 모방한 recurrent student | 3.0% | [Table II](https://arxiv.org/pdf/2612.39744v1#page=10) |
| ECRL + DTQ, particle 5개 | 92.5% | [Table IV](https://arxiv.org/pdf/2612.39744v1#page=12) |
| ECRL + DTQ, particle 1개 | 2.1% | [Table IV](https://arxiv.org/pdf/2612.39744v1#page=12) |

처음부터 후보 5개로 학습한 쪽이 1개로 학습한 쪽보다 90.4%p 높았다. 5개와 20개의 차이 0.3%p는 기본 설정에서 학습을 반복할 때의 변동보다 작다. DTQ를 추가해 얻은 72.7%p 차이는 학습 시간에 따라 달라진다. ECRL만 써도 약 두 배 오래 학습하면 성적이 비슷해졌다. Policy 설정을 고정하고 추정 방식을 바꿨을 때는 추론 설정을 조정한 기존 diffusion filter도 91.9%로 FMDPF와 0.3%p 차이였다. 여러 후보를 유지하는 이점은 뚜렷하다. 다만 이 success rate만으로 flow matching 쪽이 더 낫다고 판단하기는 어렵다. [§VII-A2–3과 Table III](https://arxiv.org/pdf/2612.39744v1#page=11)

### 손이 더 오래 움직여서 생긴 차이일까?

Fig. 10에서는 이미 학습한 estimator와 policy를 고정한다. Filter는 매번 20개를 계속 추적한다. 저자들은 다른 후보들과의 회전각 차이가 가장 작은 대표 후보인 medoid를 골라 policy encoder 직전의 20개 자리에 똑같이 복사했다. 이렇게 하면 actor에게만 후보 간 차이가 보이지 않는다. Filter는 자세를 구별해 줄 접촉이 생기면 여전히 이를 반영할 수 있다. 손은 대표 후보를 기준으로 목표에 맞게 돌린 뒤 멈추지만 실제 방향이 틀린 경우가 많았다. [§VII-A7](https://arxiv.org/pdf/2612.39744v1#page=13)

1초마다 목표를 바꿔 손을 계속 움직이게 해도 후보들이 한 방향에 모이는 경우는 전체 후보를 보여 줄 때보다 적었다. 약 8,000회 rollout에서 전체 후보를 보여 주면 2초 무렵 분포 폭의 중앙값이 거의 0까지 내려간다. Medoid를 복제하고 목표를 바꾼 조건에서는 5초에도 0.8 rad를 넘는다. 저자들은 불확실성을 본 policy가 자세를 구별하는 데 유용한 접촉을 더 잘 찾는다고 해석한다. 다만 목표를 바꾸면 과제도 달라지므로 움직인 시간의 영향만 정확히 분리하기는 어렵다.

{% assign medoid = page.figures[3] %}
{% include paper-figure.html figure=medoid lang="ko" %}

### 실물 손에서는 어디까지 확인했을까?

저자들은 형상을 아는 물체마다 별도의 agent를 시뮬레이션에서 추가 학습했다. 무작위화 범위를 넓히고 privileged policy로 수집하는 비율을 0으로 낮췄으며 목표당 제한 시간을 10초로 늘렸다. 실물 데이터로 추가 학습하는 과정은 없었다. 실제 DLR-Hand II에도 같은 관절 피드백을 넣고 무작위로 정한 시작 자세는 알려 주지 않았다. 시간 상한을 두지 않은 총 112회에서 R자 물체와 다람쥐는 각각 95%, 여행용 어댑터는 76%였고 돌기 달린 큐브는 그래프에서 읽으면 약 84%다. 저자들은 어댑터의 세부 구조가 작아 방향을 알아내기 어려웠을 것으로 본다. 물체별 시도 횟수는 따로 명시하지 않았다. [§VII-B](https://arxiv.org/pdf/2612.39744v1#page=13) · [Fig. 13과 부록 A](https://arxiv.org/pdf/2612.39744v1#page=15)

{% assign hardware = page.figures[4] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

최근 관측만으로 만든 분포와 이력을 반영한 belief의 폭을 함께 추적하면 순간적인 접촉이 이후 회전을 언제까지 안내하는지 볼 수 있다. [실물에서 정해진 시작 방향을 기준으로 회전을 누적하는 PWAM](/paper/p/2612.30207/)이나 [투명 물체의 자세를 처음 한 번 등록하는 ViTacDex 실험](/paper/p/2612.12760/)과 비교할 때는 이 출발 조건이 중요하다.

**한계(저자).** 물체 형상을 안다고 가정하고 물체마다 별도의 agent를 학습한다. [§VIII](https://arxiv.org/pdf/2612.39744v1#page=15)

**확인 제안.** 실물 큐브에서 시작 파지, 고정된 목표와 제한 시간을 맞추고 전체 후보와 medoid 입력을 비교하면서 돌기에 처음 닿기까지 걸린 시간, 최종 각도 오차와 낙하 횟수를 함께 기록해 보자.

### 관련 논문

- [손끝끼리 맞대 DLR Hand II의 관절 torque 센서를 보정하는 방법](/paper/p/2612.06487/)
