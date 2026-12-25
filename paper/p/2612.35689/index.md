---
layout: paper-brief
nav_exclude: true
section: paper
title: "Continuous Force-Torque Sensor Bias Estimation Integrated With Payload Identification"
description: "Two Kalman filters track a wrist F/T sensor's drifting bias while identifying gripper and object mass. On a Franka FR3, object mass error is 5.7% with an ATI Axia80 but 56% with an FT 300-S."
paper_id: arxiv:2612.35689
permalink: /paper/p/2612.35689/
comment_id: paper-2612.35689
date: '2026-12-25'
published_on: 2026-12-21
language: en
comments: true
authors: [Philippe Nadeau, Miguel Angel Rogel Garcia, Jonathan Kelly]
venue: "arXiv preprint (cs.RO, eess.SY)"
paper_version: v2
paper_url: https://arxiv.org/abs/2612.35689v2
aliases: [F/T sensor bias and payload estimator, ft_bias_payload_ros_estimator, Wrist force-torque bias drift, Payload inertial parameter identification]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.35689v2
  - label: Code
    url: https://github.com/PhilNad/ft_bias_payload_ros_estimator
  - label: ROS bags
    url: https://tiny.cc/rosbags
summary: "Two cascaded Kalman filters estimate a wrist force-torque sensor's drifting bias together with the inertial parameters of the gripper and of each grasped object, using the arm's own motion to tell bias from payload weight. On a Franka FR3 with an ATI Axia80, a filter started from a zero state finishes a pick-and-place trajectory with 2.0 ± 0.1% gripper and 5.7 ± 1.2% object mass error, against 32.3 ± 3.2% without the joint-state filter and 71.9 ± 25.7% from the robot's internal wrench estimate."
summary_ko: "직렬로 연결한 Kalman filter 두 개가 wrist force-torque sensor의 drift하는 bias와 gripper·잡은 object의 inertial parameter를 함께 추정하고, 팔의 움직임으로 bias와 payload 무게를 구분한다. ATI Axia80을 단 Franka FR3에서 zero state로 시작한 filter는 pick-and-place trajectory가 끝날 때 gripper mass error 2.0 ± 0.1%, object mass error 5.7 ± 1.2%를 기록했고, joint-state filter를 빼면 object mass error가 32.3 ± 3.2%, robot 내부 wrench estimate를 쓰면 71.9 ± 25.7%였다."
paper_format: method
paper_tags: [domain.robotics, domain.control-theory, topic.robot-manipulation, contribution.method, contribution.tool, artifact.toolkit, role.state-estimator, taskgen.state-estimation, dataquality.calibration, goal.precision, evalcoverage.single-task-evaluation, evalcoverage.multi-embodiment-evaluation, release.open-code, release.open-data, access.public-download]
featured_tags: [signal.measured-wrist-6d-wrench, taskgen.state-estimation, dataquality.calibration, armmodel.franka-research-3, evalenv.real-robot]
conditions:
  - label: "Real Franka FR3 · Robotiq 2F-85 · ATI Axia80-M8 wrist F/T at 1 kHz · Normal (zero initial state) · gripper mass error 2.0 ± 0.1%, object 5.7 ± 1.2% over three wooden blocks"
    source: "Table I, Figs. 1 and 3, Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, task.pick-and-place, object.rigid-object, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Real Franka FR3 · ATI Axia80-M8 · Known θ0 (gripper prior set to its known parameters) · gripper mass error 2.0 ± 0.1%, object 5.7 ± 1.2%"
    source: "Table I and Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, task.pick-and-place, object.rigid-object, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Real Franka FR3 · ATI Axia80-M8 · No D-hat ablation (raw joint positions and velocities, backward-difference accelerations) · gripper mass error 17.4 ± 0.4%, object 32.3 ± 3.2%"
    source: "Table I and Section IV"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, task.pick-and-place, object.rigid-object, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Recorded wrench with injected bias drift · constant 0.6 N/min and 0.024 N·m/min (four times the measured Axia80 drift) or exponentially decaying with τ = 10 min · bias error 0.12 ± 0.02% and 0.23 ± 0.03% for Axia80 Normal"
    source: "Table I and Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, eefmodel.robotiq-2f-85, eef.parallel-gripper, taskgen.state-estimation, taskgen.force-estimation, probe.input-perturbation, robust.calibration-drift, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Real Franka FR3 · Robotiq 2F-85 · Robotiq FT 300-S wrist F/T at 100 Hz · Normal · gripper mass error 13.8 ± 0.3%, object 56.0 ± 1.8%"
    source: "Table I, Fig. 3 and Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, task.pick-and-place, object.rigid-object, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.sensor-origin, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Real Franka FR3 · FR3 Estimate (wrench from the robot's joint torque sensors and dynamic model) · Normal · gripper mass error 18.6 ± 1.2%, object 71.9 ± 25.7%"
    source: "Table I and Section IV"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, task.pick-and-place, object.rigid-object, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, signal.6d-wrench, origin.estimated]
      - [modality.proprioception, origin.measured]
  - label: "Simulated Franka FR3 (simulator not named) · Normal · gripper mass error 0.07 ± 0.03%, object 0.68 ± 0.22%"
    source: "Table I and Section IV"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, taskgen.state-estimation, statistics.standard-deviation]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.simulated]
  - label: "Real Universal Robots UR5e · built-in wrist F/T sensor · empty Robotiq 2F-85 · package defaults · gripper mass error 4.3%, center of mass 6.6%, one run"
    source: "Section IV, portability paragraph"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.ur5e, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, taskgen.state-estimation]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured]
      - [modality.proprioception, origin.measured]
  - label: "Released ROS 2 package (MIT license), Pixi manifest, experiment configurations, replay script and ROS bags of the FR3 runs"
    source: "Table II; repository README and docs at commit 30854de"
    tags: [release.open-code, release.open-data, release.evaluation-code, access.public-download, repro.environment-spec, repro.evaluation-script, repro.hyperparameters, evalenv.offline-replay, protocol.offline-evaluation, datasource.real-world-data, collectionmethod.scripted-collection, dataunit.trajectory]
  - label: "Released package defaults not stated in the paper · corrections only while the sensor moves (0.005 m/s or 0.02 rad/s for 0.3 s) · optional 5 s rest calibration · grasp flag read from a Boolean topic"
    source: "Repository config/defaults.yaml and docs/README.md at commit 30854de"
    tags: [methodrole.proposed-method, repro.hyperparameters]
figures:
  - image: /paper/p/2612.35689/images/ft-bias-payload-fig2-pipeline.png
    alt:
      en: "Block diagram with three numbered stages: a joint Kalman filter fed by the robot state, F/T sensor kinematics, and a bias, drift and payload Kalman filter fed by F/T measurements that outputs the compensated wrench and inertial parameters. Simulated stills below show the joint axes, the sensor frame and the centers of mass of gripper and object."
      ko: "번호가 붙은 세 단계의 block diagram. Robot state를 받는 joint Kalman filter, F/T sensor kinematics, F/T measurement를 받는 bias·drift·payload Kalman filter가 차례로 이어지고, 마지막 단계가 compensated wrench와 inertial parameter를 내보낸다. 아래의 simulation 장면은 joint axis, sensor frame, gripper와 object의 center of mass를 보여준다."
    caption:
      en: "Follow the arrows from left to right. Joint encoder data enter at stage 1 and the F/T measurements only at stage 3. Stage 2 converts the filtered joint motion into the motion of the sensor frame, drawn as colored axes. In the third still the blue dot is the gripper's center of mass and the orange dot the object's: the second filter estimates the two bodies separately."
      ko: "화살표를 왼쪽에서 오른쪽으로 따라간다. Joint encoder data는 1단계로 들어가고 F/T measurement는 3단계에서만 들어간다. 2단계는 filter를 거친 joint motion을 sensor frame(색깔 축)의 motion으로 바꾼다. 세 번째 장면의 파란 점은 gripper의 center of mass, 주황 점은 object의 center of mass다. 둘째 filter는 두 물체를 따로 추정한다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.35689v2#page=2
  - image: /paper/p/2612.35689/images/ft-bias-payload-fig1-trajectory-com-error.png
    alt:
      en: "Four photos of a Franka FR3 with a Robotiq 2F-85 gripper labeled Gripper rocking, Object rocking, Transport and Place, above a plot of center-of-mass estimation error in percent against time in seconds, with a solid blue gripper curve near 2% and a dashed orange object curve between about 8% and 14%."
      ko: "Robotiq 2F-85 gripper를 단 Franka FR3의 사진 네 장(Gripper rocking, Object rocking, Transport, Place)과 그 아래의 plot. 가로축은 시간(s), 세로축은 center-of-mass estimation error(%)이고, 파란 실선인 gripper 곡선은 약 2%, 주황 점선인 object 곡선은 약 8%에서 14% 사이에 있다."
    caption:
      en: "Top: stages of the test trajectory, each photographed with a different wooden block. Bottom: average center-of-mass error (%) against time (s) for the gripper (solid) and the held object (dashed), with dotted lines at stage changes. Compare when each curve settles. The gripper reaches about 2% within the first ten seconds of rocking. The object curve enters the 0–20% range only at about 50 s and still moves between roughly 8% and 14% until the block is released near 92 s (values read from the plot)."
      ko: "위: 시험 trajectory의 단계들. 단계마다 다른 나무 block으로 찍었다. 아래: gripper(실선)와 잡은 object(점선)의 평균 center-of-mass error(%)를 시간(s)에 따라 그렸고, 세로 점선은 단계가 바뀌는 시점이다. 두 곡선이 언제 안정되는지 비교한다. Gripper는 rocking을 시작하고 10초 안에 약 2%에 이른다. Object 곡선은 약 50 s에야 0–20% 범위에 들어오고, block을 놓는 약 92 s까지 대략 8%에서 14% 사이를 오간다(plot에서 읽은 값)."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.35689v2#page=1
  - image: /paper/p/2612.35689/images/ft-bias-payload-fig3-mass-convergence.png
    alt:
      en: "Two pairs of plots for the Axia80-M8 (solid blue) and the FT 300-S (dashed orange): the mass estimate divided by its final value, and the filter's standard deviation of the mass on a log scale, for (a) the gripper against time from the first motion and (b) the object against time from the lift."
      ko: "Axia80-M8(파란 실선)과 FT 300-S(주황 점선)에 대한 plot 두 쌍. 각 쌍은 mass 추정값을 최종값으로 나눈 값과 filter가 계산한 mass의 standard deviation(log scale)이다. (a)는 gripper로 가로축이 첫 motion부터의 시간이고, (b)는 object로 가로축이 lift부터의 시간이다."
    caption:
      en: "Mass estimates in the Normal experiment, averaged over the three blocks. Upper plot of each pair: the estimate divided by its own final value, with ±1 standard deviation across blocks shaded and the ±5% band in green. Lower plot: the filter's standard deviation of the mass as a percentage of the same final value, log scale. In (b) the Axia80 estimate jumps to its final value about 1 s after the lift, while the FT 300-S stays near 25% of its final value until the rocking begins. The plots show settling, not accuracy: Table I gives how far each final value is from the weighed mass."
      ko: "Normal 실험의 mass 추정값을 block 세 개에 대해 평균한 것이다. 각 쌍의 위 plot은 추정값을 자신의 최종값으로 나눈 값이고, block 간 ±1 standard deviation을 음영으로, ±5% band를 초록색으로 표시했다. 아래 plot은 filter가 계산한 mass의 standard deviation을 같은 최종값에 대한 백분율로 나타낸 것이다(log scale). (b)에서 Axia80 추정값은 lift 후 약 1 s에 최종값으로 뛰어오르고, FT 300-S는 rocking이 시작될 때까지 최종값의 약 25%에 머문다. 이 plot은 정확도가 아니라 수렴 속도를 보여준다. 각 최종값이 실측 mass에서 얼마나 떨어져 있는지는 Table I에 있다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.35689v2#page=4
---

## At a Glance

- **Problem.** A six-axis force-torque (F/T) sensor at a robot's wrist carries a bias that drifts with temperature and mechanical stress. In any single pose that bias cannot be told from the weight of whatever hangs below the sensor. Zeroing before a task therefore needs the payload's pose and inertial parameters, and it stops being valid on long tasks or after an unknown object is picked up. [§I][p1] · [§III-E][p3]
- **Contribution.** Two cascaded linear Kalman filters that run beside any application. The first filters joint encoder readings into joint positions, velocities and accelerations. The second estimates 32 numbers at once (a correction to the gripper's ten inertial parameters, the grasped object's ten, the six-axis bias and its drift rate) and outputs an unbiased wrench, an external-wrench estimate and the payload parameters. The implementation is released as a ROS 2 package together with the recorded ROS bags. [§I–II][p2] · [Table II][p5]
- **Novelty.** The payload is split into a gripper that persists across tasks and an object that is re-estimated after every grasp, switched by a grasp flag γ. The measurement noise is not fixed. It grows with the size and uncertainty of the payload, so that errors in the estimated sensor motion are discounted. [Eqs. 14 and 20][p3]
- **Evidence.** On a Franka FR3 with a Robotiq 2F-85 and an ATI Axia80-M8, a filter started from a zero state finishes the pick-and-place trajectory with a mass error of 2.0 ± 0.1% for the gripper and 5.7 ± 1.2% for the object, averaged over three wooden blocks. Feeding it raw joint signals in place of the first filter raises these to 17.4 ± 0.4% and 32.3 ± 3.2%, and the FR3's internal wrench estimate gives 71.9 ± 25.7% for the blocks. [Table I][p4]
- **Limitation.** The evidence is one trajectory with two rocking stages, three blocks and runs of under three minutes. Bias errors are scored against drift injected into the recordings, no contact phase is tested and the external-wrench output is never compared with a known force (my reading; the paper has no limitations section).

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="en" %}

## Mechanism

A six-axis F/T sensor sits between the robot flange and the gripper and reports a wrench w, three forces and three torques in its own frame. With nothing touching the gripper, the paper models the reading as w = Dθ + b. Dθ is what the hanging payload does to the sensor through gravity and acceleration, and b is the bias. In a fixed pose the two are indistinguishable, because a heavier gripper and a larger force offset produce the same six numbers. The method therefore estimates the bias, its drift rate ḃ and the payload parameters θ together and uses the arm's motion to separate them. [Eq. 11][p2] · [§III-E][p3]

### Three stages, two filters

| Stage | Reads | Computes | Passes on |
| --- | --- | --- | --- |
| 1. Joint filter | Encoder positions q and velocities q̇ of the n joints, at every joint sample | Linear Kalman filter on `[q, q̇, q̈]`, 3n numbers. Joint jerk is treated as zero-mean white noise with intensity Q<sub>j</sub> = 2.5 × 10⁻⁵ rad²/s⁵ for every joint. The measurement noise is the variance of the encoder readings with the robot stationary | Smoothed q and q̇ and an estimate of q̈ |
| 2. Sensor kinematics | The filtered joint state and the robot model | Product-of-exponentials forward kinematics, the Jacobian J and its Hessian H, giving `[a; α] = J q̈ + (H q̇) q̇ − [g; 0]` | Linear acceleration a with gravity folded in, angular velocity ω and angular acceleration α, all in the sensor frame |
| 3. Bias and payload filter | The raw wrench w, the 6 × 10 matrix D built from a, ω and α, and the grasp flag γ, at every wrench sample | Linear Kalman filter on `x = [δ, φ, b, ḃ]`, 32 numbers | Bias and drift, gripper and object parameters, and two compensated wrenches |

Both filters are standard linear Kalman filters, and nothing is learned. The paper assumes the sensor sits at the end-effector pose given by forward kinematics. For each joint the first filter uses the transition rows (1, Δt, Δt²/2), (0, 1, Δt) and (0, 0, 1), and its process noise is Q<sub>j</sub> times the symmetric matrix with rows (Δt⁵/20, Δt⁴/8, Δt³/6), (Δt⁴/8, Δt³/3, Δt²/2) and (Δt³/6, Δt²/2, Δt). It observes q and q̇. This white-jerk model and the random-walk drift model of the second filter are both taken from an earlier bias-estimation preprint by the same group, arXiv:2403.01068. [§II to §III-C, Eqs. 1–10][p2] · [§III-E][p3]

### Why motion separates bias from payload

θ stacks ten numbers for one rigid body: the mass m, the first moment mc (mass times center of mass c) and six inertia entries defined relative to the sensor frame. D maps them to a wrench. Its first column is the acceleration a, so the force contains m·a. The next three columns act on mc, adding ω × (ω × mc) + α × mc to the force and −a × mc to the torque, and the last six give the torque Iα + ω × (Iω). Because Eq. 10 subtracts gravity, a resting sensor still has a nonzero a, namely −g expressed in the sensor frame. Tilting the wrist turns that vector within the frame and the payload's wrench turns with it, while the bias belongs to the sensor and stays put. That difference is what motion contributes, and it is presumably why the test trajectory contains two rocking stages (my reading; the paper says only that identifiability was verified). [Eqs. 10–12][p2] · [Eq. 13][p3]

### The 32-number state

Inertial parameters add, so the payload is written θ = θ₀ + δ + γφ. θ₀ is the gripper as configured, for example from the manufacturer's data, or zero when nothing is known. δ is a correction to it, φ is the grasped object, and γ is 1 while an object is held and 0 otherwise. The state holds δ, φ, b and ḃ, which is 10 + 10 + 6 + 6 = 32 numbers. δ and φ are constant between grasp events. The bias integrates its drift rate, and the drift rate is a random walk with intensity Q<sub>b</sub> = r²/τ, where r is the largest drift rate expected over an interval τ. From recordings of a still sensor the authors set r = 0.15 N/min for forces, 0.006 N·m/min for torques and τ = 10 min, which for the force axes is about 1.0 × 10⁻⁸ N²/s³ (my calculation). [Eqs. 14–16][p3]

The measurement is y = w − Dθ₀ = Cx + ν, where C places D, γD, a 6 × 6 identity and a 6 × 6 zero block side by side. With γ = 0 the object columns vanish. The noise ν is not a constant. D is built from estimated kinematics, so each entry has an error of variance v<sub>ij</sub> that is multiplied by the parameter it meets. The i-th diagonal entry of R is therefore s<sub>i</sub> + Σ<sub>j</sub> v<sub>ij</sub>(θ̄<sub>j</sub>² + P<sub>θ,j</sub>), where s<sub>i</sub> is the sensor noise variance and θ̄<sub>j</sub> and P<sub>θ,j</sub> are the current estimate and variance of the j-th payload parameter. A heavier or more uncertain payload amplifies the same kinematic error, and the filter weights the measurement less. The paper does not say how s and v were obtained. The released defaults list 36 values of v characterized on an FR3 and set s to 0.09 N² for forces and 9 × 10⁻⁴ (N·m)² for torques. [Eqs. 17–20][p3] · [Released defaults][repo-defaults]

For every wrench sample the second filter does the following. [Eqs. 3–6][p2] · [Eqs. 15–22][p3]

1. **Predict.** Advance the bias by Δt·ḃ. For each bias axis and its drift rate, add Q<sub>b</sub> times the block with rows (Δt³/3, Δt²/2) and (Δt²/2, Δt) to their covariance. δ and φ keep their values and receive no process noise.
2. **Measure.** Compute a, ω and α from the latest joint estimate, assemble D and form y = w − Dθ₀.
3. **Weight.** Compute R from the current payload estimate and its variance.
4. **Correct.** Update all 32 states with the Kalman gain.
5. **Output.** Publish the unbiased wrench w<sub>u</sub> = w − b̂ and the external wrench w<sub>e</sub> = w − b̂ − Dθ̂, which equals the residual y − Cx̂ of the filter.

w<sub>e</sub> is what a force-control pipeline needs once gravity and bias are removed. [WrenchVLA builds its wrench-command labels by subtracting such an external wrench](/paper/p/2612.12116/) from the motion-equivalent wrench, and it accepts either a wrist F/T measurement or a joint-torque-based estimate as the source. Table I below feeds both kinds of source to the same filter on an FR3.

### Following the trajectory with the Axia80

The trace follows the Normal experiment with the ATI Axia80-M8. Fig. 3 states that it averages over the three blocks. Fig. 1 is labeled only as an average error and does not name its sensor. I read it as the same average for the Axia80, because its curves end at the Axia80 values of Table I. The curves therefore describe the three runs together and not a single one, and the times read from them are approximate. [Fig. 1][p1] · [Fig. 3][p4]

{% assign trajectory = page.figures[1] %}{% include paper-figure.html figure=trajectory lang="en" %}

1. **Start, 0 s.** The state vector is zero: no gripper model, no object and no bias. The released replay configuration starts from zero-mean priors with standard deviations of 2 kg for mass, 0.2 kg·m for the first moment and 0.05 kg·m² for inertia. [§IV][p4] · [Released configurations][repo-configs]
2. **Gripper rocking, 0 to 18 s.** The arm tilts the empty gripper back and forth. Within about 1 s the mass estimate is inside ±5% of the value it will end on, and the center-of-mass error falls from above 20% to about 2% in roughly 7 s. The estimates then stay flat through the approach, the descent and the grasp at about 40 s.
3. **Grasp event, about 40 s.** γ switches from 0 to 1 and the object columns γD enter C. The released node does not infer γ. It reads a Boolean topic that the surrounding system must publish. On each rising edge it resets φ to its prior mean, restores the prior covariance and zeroes the cross-covariance between φ and the other states. δ, b and ḃ keep everything learned so far. [Eq. 18][p3] · [Package documentation][repo-docs] · [Filter code][repo-core]
4. **Lift, from about 41 s.** About 1 s after the lift the object-mass estimate jumps from zero to its final value, before any rocking. A lift without rotation gives the geometry little to work with. What decides the split is confidence: the gripper and the bias are tightly estimated by now and the fresh object prior is wide, so the new load is assigned to φ (my reading). The estimate then overshoots by about 8% and returns inside ±5% of its final value 11 to 12 s after the lift.
5. **Object rocking, transport and place, 47 to 92 s.** The wrist tilts the held block from about 47 s. The center-of-mass error of the object, off the 20% scale until about 50 s, drops to roughly 8%, climbs to 13–14% around 60 s, dips to about 10% near 75 s and rises to about 13.6% near 90 s. It then drops by about 4.5 points roughly two seconds before the curve ends.
6. **Read-out and release, about 92 s.** Table I takes every estimate at the very end of the trajectory, which the released documentation specifies as the last sample with the block held, scored against weighed masses and measured centers of mass. For this row the errors are 2.0 ± 0.1% (gripper mass), 2.0 ± 0.5% (gripper center of mass), 5.7 ± 1.2% (object mass) and 8.1 ± 6.8% (object center of mass) over the three blocks. The last figure is a snapshot of the curve in step 5, which is still moving: about 8% at the read-out and about 13.6% three seconds earlier (plot readings). After release γ returns to 0 and the gripper curve continues near 2%. [Table I][p4] · [Reproduction notes][repo-experiments]

**What the released node adds.** Two operating details are in the code and not in the paper. The estimator corrects only while the sensor moves, meaning a linear speed of at least 0.005 m/s or an angular speed of at least 0.02 rad/s held for 0.3 s. At rest it only predicts. It also offers a 5 s start-up calibration with the robot still and nothing held, which the released experiment configurations skip. The documentation warns that at rest the bias and the payload's weight cannot be told apart, so with an unknown gripper the first estimate can be far off, even a negative mass, until the wrist rotates. The node is single-threaded Python, and its README reports about 83% of one CPU core with joint states and wrenches both at 1 kHz. [Released defaults][repo-defaults] · [Package documentation][repo-docs] · [README][repo-readme]

## Evidence

All real-robot rows use a Franka FR3 with a Robotiq 2F-85 gripper and an F/T sensor between flange and gripper, carrying three wooden blocks through the single trajectory of Fig. 1. The authors call it a typical pick-and-place operation that is not optimized for payload identification. Two sensors are compared: the ATI Axia80-M8, sampled at 1 kHz with a resolution of 0.04 N and 0.002 N·m, and the Robotiq FT 300-S, sampled at 100 Hz with a much coarser resolution and built-in temperature compensation. FR3 Estimate is the wrench the FR3 computes from its joint torque sensors and dynamic model, and the simulator behind the Simulation row is not named. e<sub>m</sub>, e<sub>c</sub> and e<sub>b</sub> are percentage errors of mass, center of mass and bias. In the released script e<sub>c</sub> is the center-of-mass error along each axis divided by the size of the body's bounding box on that axis, averaged over the three axes. The blocks measure about 5 to 15 cm per side, so 8% is roughly 4 to 12 mm (my calculation). Every cell is a mean ± standard deviation over the three blocks, taken at the end of the trajectory. According to the repository the blocks weigh 162.3, 187.1 and 247.1 g against a 1.3 kg reference gripper, so a block adds only 12 to 19% to the mass already on the sensor (my calculation). [§IV][p3] · [Table I][p4] · [Reproduction notes][repo-experiments] · [Reproduction script][repo-reproduce]

| Environment and wrench source | Condition | Gripper e<sub>m</sub> (%) | Gripper e<sub>c</sub> (%) | Object e<sub>m</sub> (%) | Object e<sub>c</sub> (%) | e<sub>b</sub>, constant drift (%) | e<sub>b</sub>, decaying drift (%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Real FR3 · ATI Axia80-M8, 1 kHz | Known θ₀, gripper prior set to its known values | 2.0 ± 0.1 | 2.0 ± 0.5 | 5.7 ± 1.2 | 8.2 ± 6.8 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real FR3 · ATI Axia80-M8, 1 kHz | Normal, zero initial state | **2.0 ± 0.1** | 2.0 ± 0.5 | **5.7 ± 1.2** | 8.1 ± 6.8 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real FR3 · ATI Axia80-M8, 1 kHz | No D̂, raw joint signals and differenced accelerations | **17.4 ± 0.4** | 5.6 ± 0.1 | **32.3 ± 3.2** | 29.7 ± 11.0 | 0.10 ± 0.01 | 0.22 ± 0.04 |
| Real FR3 · Robotiq FT 300-S, 100 Hz | Normal | 13.8 ± 0.3 | 8.2 ± 0.2 | 56.0 ± 1.8 | 32.6 ± 0.7 | 1.09 ± 0.10 | 1.18 ± 0.07 |
| Real FR3 · FR3 Estimate, joint torque sensors and dynamic model | Normal | 18.6 ± 1.2 | 3.5 ± 0.7 | 71.9 ± 25.7 | 78.7 ± 24.1 | 14.03 ± 1.96 | 13.10 ± 2.04 |
| Simulated FR3 | Normal | 0.07 ± 0.03 | 0.06 ± 0.01 | 0.68 ± 0.22 | 0.62 ± 0.16 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real UR5e · built-in wrist F/T sensor, empty 2F-85 | Package defaults, one run | 4.3 | 6.6 | not tested | not tested | not reported | not reported |

**Prior or no prior.** Known θ₀ and Normal agree in every cell except one decimal of the object's center-of-mass error. A gripper prior adds nothing here. The likely reason is that 18 s of rocking identify the gripper before the grasp, so the claim that both bodies are identified simultaneously with no prior knowledge is tested only with the gripper identified first (my reading).

**The No D̂ row.** This ablation isolates the first filter. The recordings, the wrench and the second filter are those of the Normal row, and the repository runs both rows from the same parameter file. Only the kinematics change: joint positions and velocities are used as measured, and accelerations come from backward differences of the velocities. The gripper mass error rises from 2.0% to 17.4% and the object mass error from 5.7% to 32.3%, increases of 15.4 and 26.6 points (my calculation). The bias columns stay where they were, 0.12 to 0.10 and 0.23 to 0.22. The paper reports this without analyzing the cause. One reading consistent with the model is that acceleration noise enters D, the regressor itself, where it distorts the fitted parameters instead of averaging out (my reading).

**What the bias columns measure.** e<sub>b</sub> is not scored against the true bias of the sensor, which is unknown. A known drift is added to the recorded wrench: 0.6 N/min and 0.024 N·m/min, which the authors state is four times the drift they measured on the Axia80, either constant or decaying exponentially from the same initial rate with τ = 10 min. Three facts bound what the columns show. First, the Simulation row and the two filtered Axia80 rows have identical bias cells although their gripper mass errors differ by a factor of almost 30, so the bias score does not depend on how well the payload is identified. Second, over the roughly 110 s plotted in Fig. 1 a rate with a 10-minute time constant falls by only about 17% (my calculation, 1 − exp(−110/600)), so the decaying case stays close to the constant one that the filter assumes. Third, only the bias offset is scored. The drift rate is one of the three quantities the abstract promises, and its accuracy is not reported. [§IV][p3] · [Table I][p4]

**The repository describes this evaluation differently.** It was last pushed on 2026-12-05, sixteen days before the arXiv submission. Its reproduction page defines e<sub>b</sub> as a relative RMS error over the samples with the block held, uses a 120 s time constant for the decaying case and adds a drift-rate error column. The page prints each replayed row above a row labeled as the paper's and states that every cell matches. The gripper and object cells do equal the arXiv table digit for digit. The bias cells do not. For Axia80 Normal both rows give 0.4 ± 0.1% and 1.1 ± 0.3% where the arXiv table has 0.12 ± 0.02% and 0.23 ± 0.03%, with drift-rate errors of 66.9 ± 8.9% and 170.5 ± 10.9%, and the FR3 Estimate bias cells are empty. The time constant matters: at 120 s the injected rate falls by about 60% within 110 s, and at 10 min by about 17% (my calculation). The public material does not say which evaluation produced the arXiv numbers, and I did not replay the bags. [Reproduction notes][repo-experiments] · [Reproduction script][repo-reproduce]

**Wrench sources.** Changing the source changes several things at once. The FT 300-S rows come from separate recordings and differ from the Axia80 in sampling rate, resolution, temperature compensation and, according to the repository, the coupling under the sensor and the noise settings given to the filter. The gap itself is plain, an object mass error of 56.0 ± 1.8% against 5.7 ± 1.2%. The authors' third conclusion is that even a coarse sensor beats the internal wrench estimate of the robot. That holds for the bias columns (about 1% against 13–14%), the gripper mass (13.8% against 18.6%) and the object's center of mass (32.6% against 78.7%). For object mass the gap of 15.9 points is smaller than the standard deviation of 25.7 in the FR3 Estimate row, and for the gripper's center of mass FR3 Estimate is better, 3.5% against 8.2% (my calculation). Per the repository the FR3 Estimate row replays the Axia80 recordings with the wrench the FR3 estimates at the flange, so the two rows share the same motion and the FR3's gripper also includes the Axia80. [Table I][p4] · [Reproduction script][repo-reproduce]

A model-based estimate does not have to lose. [ExTra fitted a momentum observer to 12.5 minutes of contact-free KUKA motion](/paper/p/2612.24864/), and its external joint-torque input scored 50/60 task successes against 47/60 for a sensor-based one. Task success with a learned policy tolerates errors that a 160–250 g mass estimate does not, and this paper describes no fitting of the FR3's model (my reading of the contrast).

**Simulation and the second robot.** The Simulation row, 0.07% for gripper mass and 0.68% for object mass, shows that the equations recover the parameters when the model is exact. The real Axia80 errors are about 30 and 8 times larger (my calculation), and the paper does not break that gap down. For portability the same package ran on a Universal Robots UR5e with its built-in wrist F/T sensor, configuring only the URDF, the sensor frame and the topics. An empty 2F-85 on the same trajectory was identified with e<sub>m</sub> = 4.3% and e<sub>c</sub> = 6.6%, which is one run with no object, no spread and no bias score. [§IV][p4]

{% assign convergence = page.figures[2] %}{% include paper-figure.html figure=convergence lang="en" %}

**Settling is not accuracy.** The authors read Fig. 3 as showing that the sensor with the higher resolution and sampling rate converges faster. The figure divides each estimate by its own final value, so it shows how fast an estimate settles and not how close it lands. The FT 300-S object estimate stays near 25% of its final value until the rocking starts, reaches it about 20 s after the lift and still sags to about 0.91 near 40 s. The value it settles on is the one Table I places 56.0% from the weighed mass. The lower panels plot the filter's own standard deviation of the mass. At the end it is about 0.05% of the final value for the Axia80 gripper and about 1.1% for the FT 300-S object, against Table I errors of 2.0% and 56.0% (plot readings and my comparison). The covariance tracks how stable the estimate is and understates how far off it can be. [Fig. 3][p4]

## Further Analysis

Any pipeline that turns a wrist F/T reading into a contact force must first subtract gravity and an offset, and both go stale when the payload changes or the sensor warms up. The design worth taking from this paper is the split θ = θ₀ + δ + γφ, in which the gripper and the bias survive every grasp and only the object block is reset, together with a measurement covariance that scales with the payload. With an Axia80-class sensor at 1 kHz and a trajectory that rotates the wrist, Table I supports a gripper mass within about 2% and an object mass within about 6% from a cold start, without a separate zeroing step. [Table I][p4]

**Limitation (authors).** The paper has no limitations section. The scope the authors do state lies in the model and the setup: the measured wrench is assumed to consist of the payload's inertial wrench and a slowly drifting bias, the trajectory is not optimized for identification, and simulation is said to validate the approach in ideal settings. [Eq. 11][p2] · [§IV][p3] · [§V][p4]

**Limitation (my reading).** No contact is tested: Eq. 11 has no contact term, w<sub>e</sub> is never compared with a known force, and the released estimator gates its corrections on motion and not on contact, so a contact force during motion enters the same update as the payload. The drift is injected, nearly linear over runs of under three minutes and scored only as an offset, while the stated motivation is long tasks with thermal drift. Table I scores mass and center of mass but not the six inertia entries, although identifying the inertia tensor is one of the differences the authors claim over the recursive least-squares method they cite. Finally, the filter's standard deviation is one to two orders of magnitude below the measured errors, so it cannot serve as an accuracy indicator.

**Proposed check.** Does a sustained contact leak into the bias or the payload estimate? Record a run in which the gripper, holding a block, presses on a bench scale with a known force for tens of seconds while the wrist keeps moving enough to hold the motion gate open, with γ left at 1. Compare w<sub>e</sub> with the scale reading during the press, and the mass and bias estimates before and after it.

### Related Papers

- [Joint-torque sensor calibration on the DLR Hand II, where offsets come from zeroing without contact and only the gains are estimated](/paper/p/2612.06487/)
- [AP-SysID, which infers a pushed object's friction and planar center of mass from RGB motion with no force signal](/paper/p/2612.07122/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Robot wrist에 다는 6축 force-torque(F/T) sensor에는 온도와 기계적 stress에 따라 drift하는 bias가 있다. 한 자세만 보면 이 bias는 sensor 아래에 매달린 payload의 무게와 구별되지 않는다. 그래서 작업 전 zeroing은 payload의 pose와 inertial parameter를 알아야 하고, 작업이 길어지거나 모르는 물체를 집으면 더는 맞지 않는다. [§I][p1] · [§III-E][p3]
- **기여.** 어떤 application 옆에서도 함께 돌릴 수 있는 linear Kalman filter 두 개의 직렬 구성이다. 첫째 filter는 joint encoder 측정값에서 joint position, velocity, acceleration을 추정한다. 둘째 filter는 값 32개(gripper의 inertial parameter 10개에 대한 correction, 잡은 object의 10개, 6축 bias와 그 drift rate)를 한꺼번에 추정하고 unbiased wrench, external wrench 추정값, payload parameter를 내보낸다. 구현은 ROS 2 package로 공개했고 실험을 기록한 ROS bag도 함께 제공한다. [§I–II][p2] · [Table II][p5]
- **Novelty.** Payload를 작업이 바뀌어도 유지되는 gripper와 grasp마다 다시 추정하는 object로 나누고, grasp flag γ로 전환한다. Measurement noise는 고정값이 아니다. Payload가 크거나 불확실할수록 커져서, 추정한 sensor motion의 오차가 섞인 측정을 덜 믿게 한다. [Eqs. 14, 20][p3]
- **검증.** Robotiq 2F-85와 ATI Axia80-M8을 단 Franka FR3에서 zero state로 시작한 filter는 pick-and-place trajectory가 끝날 때 나무 block 세 개 평균으로 gripper mass error 2.0 ± 0.1%, object mass error 5.7 ± 1.2%를 기록했다. 첫째 filter 대신 raw joint signal을 넣으면 17.4 ± 0.4%와 32.3 ± 3.2%로 커지고, FR3 내부 wrench estimate를 쓰면 block의 mass error가 71.9 ± 25.7%다. [Table I][p4]
- **한계.** 근거는 rocking 구간이 두 번 들어간 trajectory 하나, block 세 개, 3분이 안 되는 run이다. Bias error는 기록에 주입한 drift를 기준으로 채점했고, contact 구간은 시험하지 않았으며, external wrench 출력을 알려진 force와 비교한 적이 없다(필자의 판단. 논문에는 limitation 절이 없다).

{% assign pipeline = page.figures[0] %}{% include paper-figure.html figure=pipeline lang="ko" %}

## 작동 원리

6축 F/T sensor는 robot flange와 gripper 사이에 있고, 자기 frame에서 force 3개와 torque 3개로 이루어진 wrench w를 내보낸다. Gripper에 아무것도 닿지 않을 때 논문은 이 측정값을 w = Dθ + b로 모델링한다. Dθ는 매달린 payload가 gravity와 acceleration을 통해 sensor에 가하는 wrench이고 b는 bias다. 자세가 고정되어 있으면 둘은 구별되지 않는다. 더 무거운 gripper와 더 큰 force offset이 똑같은 여섯 숫자를 만들기 때문이다. 그래서 이 방법은 bias, 그 drift rate ḃ, payload parameter θ를 함께 추정하고 팔의 움직임으로 이들을 분리한다. [Eq. 11][p2] · [§III-E][p3]

### 세 단계와 두 filter

| 단계 | 읽는 값 | 계산 | 넘기는 값 |
| --- | --- | --- | --- |
| 1. Joint filter | Joint n개의 encoder position q와 velocity q̇. Joint sample마다 읽는다 | `[q, q̇, q̈]`, 즉 값 3n개에 대한 linear Kalman filter. Joint jerk를 zero-mean white noise로 보고 intensity는 모든 joint에 Q<sub>j</sub> = 2.5 × 10⁻⁵ rad²/s⁵를 쓴다. Measurement noise는 robot이 정지했을 때 encoder 측정값의 variance다 | Smoothing된 q, q̇와 q̈ 추정값 |
| 2. Sensor kinematics | Filter를 거친 joint state와 robot model | Product-of-exponentials forward kinematics, Jacobian J와 Hessian H로 `[a; α] = J q̈ + (H q̇) q̇ − [g; 0]`을 구한다 | Sensor frame에서 본 linear acceleration a(gravity 포함), angular velocity ω, angular acceleration α |
| 3. Bias·payload filter | Raw wrench w, a·ω·α로 만든 6 × 10 matrix D, grasp flag γ. Wrench sample마다 읽는다 | `x = [δ, φ, b, ḃ]`, 즉 값 32개에 대한 linear Kalman filter | Bias와 drift, gripper와 object의 parameter, compensated wrench 두 개 |

두 filter 모두 표준적인 linear Kalman filter이고 학습하는 부분은 없다. 논문은 sensor가 forward kinematics로 구한 end-effector pose에 있다고 가정한다. 첫째 filter는 joint마다 transition의 행으로 (1, Δt, Δt²/2), (0, 1, Δt), (0, 0, 1)을 쓰고, process noise는 Q<sub>j</sub>에 행이 (Δt⁵/20, Δt⁴/8, Δt³/6), (Δt⁴/8, Δt³/3, Δt²/2), (Δt³/6, Δt²/2, Δt)인 symmetric matrix를 곱한 값이다. 관측하는 값은 q와 q̇다. 이 white-jerk model과 둘째 filter의 random-walk drift model은 모두 같은 연구 그룹의 이전 bias estimation preprint(arXiv:2403.01068)에서 가져온 것이다. [§II–§III-C, Eqs. 1–10][p2] · [§III-E][p3]

### 움직임이 bias와 payload를 가르는 이유

θ는 rigid body 하나를 나타내는 값 10개를 쌓은 것이다. Mass m, first moment mc(mass에 center of mass c를 곱한 값), 그리고 sensor frame 기준으로 정의한 inertia 성분 6개다. D는 이 값들을 wrench로 옮긴다. 첫 column은 acceleration a이므로 force에는 m·a가 들어간다. 다음 세 column은 mc에 작용해 force에 ω × (ω × mc) + α × mc를, torque에 −a × mc를 더하고, 마지막 여섯 column은 torque Iα + ω × (Iω)를 만든다. Eq. 10에서 gravity를 빼기 때문에 sensor가 정지해 있어도 a는 0이 아니고, sensor frame에서 본 −g가 된다. Wrist를 기울이면 이 vector가 frame 안에서 돌고 payload의 wrench도 같이 돌지만, bias는 sensor에 붙은 값이라 그대로 있다. 움직임이 주는 정보가 바로 이 차이이고, 시험 trajectory에 rocking 구간이 두 번 들어 있는 것도 이 때문으로 보인다(필자의 해석. 논문은 identifiability를 확인했다고만 적는다). [Eqs. 10–12][p2] · [Eq. 13][p3]

### 값 32개로 이루어진 state

Inertial parameter는 더할 수 있으므로 payload를 θ = θ₀ + δ + γφ로 쓴다. θ₀는 설정해 둔 gripper의 값으로, 예를 들어 제조사 자료에서 가져오고 아는 것이 없으면 0으로 둔다. δ는 θ₀에 대한 correction, φ는 잡은 object이며, γ는 object를 잡고 있는 동안 1이고 그렇지 않으면 0이다. State는 δ, φ, b, ḃ로 이루어지며 10 + 10 + 6 + 6 = 32개 값이다. δ와 φ는 grasp event 사이에서 상수다. Bias는 drift rate를 적분하고, drift rate는 intensity가 Q<sub>b</sub> = r²/τ인 random walk다. 여기서 r은 구간 τ 동안 예상되는 가장 큰 drift rate다. 저자들은 정지한 sensor의 기록에서 force에 r = 0.15 N/min, torque에 0.006 N·m/min, τ = 10 min을 정했고, force 축에서 이 값은 약 1.0 × 10⁻⁸ N²/s³다(필자의 계산). [Eqs. 14–16][p3]

Measurement는 y = w − Dθ₀ = Cx + ν이고, C는 D, γD, 6 × 6 identity, 6 × 6 zero block을 옆으로 나란히 놓은 matrix다. γ = 0이면 object column이 사라진다. Noise ν는 상수가 아니다. D는 추정한 kinematics로 만들기 때문에 각 성분에 variance가 v<sub>ij</sub>인 오차가 있고, 이 오차에는 그 성분과 곱해지는 parameter가 곱해진다. 그래서 R의 i번째 diagonal 성분은 s<sub>i</sub> + Σ<sub>j</sub> v<sub>ij</sub>(θ̄<sub>j</sub>² + P<sub>θ,j</sub>)다. s<sub>i</sub>는 sensor noise variance이고 θ̄<sub>j</sub>와 P<sub>θ,j</sub>는 j번째 payload parameter의 현재 추정값과 variance다. Payload가 무겁거나 불확실할수록 같은 kinematic 오차가 더 크게 증폭되고, filter는 그 측정의 weight를 낮춘다. 논문은 s와 v를 어떻게 구했는지 적지 않는다. 공개된 default는 FR3에서 characterize한 v 36개를 담고 있고, s는 force에 0.09 N², torque에 9 × 10⁻⁴ (N·m)²로 둔다. [Eqs. 17–20][p3] · [공개 default][repo-defaults]

둘째 filter는 wrench sample마다 다음을 수행한다. [Eqs. 3–6][p2] · [Eqs. 15–22][p3]

1. **Predict.** Bias를 Δt·ḃ만큼 옮긴다. Bias의 각 축과 그 drift rate의 covariance에 Q<sub>b</sub>와 행이 (Δt³/3, Δt²/2), (Δt²/2, Δt)인 block의 곱을 더한다. δ와 φ는 값을 유지하고 process noise를 받지 않는다.
2. **Measure.** 가장 최근의 joint 추정값으로 a, ω, α를 계산해 D를 만들고 y = w − Dθ₀를 구한다.
3. **Weight.** 현재 payload 추정값과 그 variance로 R을 계산한다.
4. **Correct.** Kalman gain으로 state 32개를 모두 갱신한다.
5. **Output.** Unbiased wrench w<sub>u</sub> = w − b̂와 external wrench w<sub>e</sub> = w − b̂ − Dθ̂를 내보낸다. 뒤의 값은 filter의 residual y − Cx̂와 같다.

Gravity와 bias를 뺀 w<sub>e</sub>는 force control pipeline에 필요한 값이다. [WrenchVLA는 이런 external wrench를 빼서 wrench command label을 만든다](/paper/p/2612.12116/). Motion-equivalent wrench에서 external wrench를 빼는데, 그 출처로 wrist F/T 측정값과 joint torque 기반 추정값을 모두 허용한다. 아래 Table I은 FR3에서 이 두 종류의 출처를 같은 filter에 넣은 결과다.

### Axia80으로 trajectory 따라가기

여기서는 ATI Axia80-M8을 쓴 Normal 실험을 따라간다. Fig. 3은 block 세 개에 대한 평균이라고 밝힌다. Fig. 1은 average error라고만 적혀 있고 어느 sensor의 결과인지 밝히지 않는다. 필자는 곡선의 끝값이 Table I의 Axia80 값과 맞기 때문에 이것도 Axia80에 대한 같은 평균으로 읽는다. 따라서 곡선은 run 하나가 아니라 세 run을 함께 나타내며, 여기서 읽은 시간은 근삿값이다. [Fig. 1][p1] · [Fig. 3][p4]

{% assign trajectory = page.figures[1] %}{% include paper-figure.html figure=trajectory lang="ko" %}

1. **시작, 0 s.** State vector는 0이다. Gripper model도 object도 bias도 없다. 공개된 replay 설정은 standard deviation이 mass 2 kg, first moment 0.2 kg·m, inertia 0.05 kg·m²인 zero-mean prior에서 시작한다. [§IV][p4] · [공개 설정 파일][repo-configs]
2. **Gripper rocking, 0–18 s.** 팔이 빈 gripper를 앞뒤로 기울인다. 약 1 s 안에 mass 추정값이 최종값의 ±5% 안으로 들어오고, center-of-mass error는 20%를 넘는 값에서 약 7 s 만에 약 2%로 떨어진다. 이후 approach, descend를 거쳐 약 40 s의 grasp까지 추정값은 변하지 않는다.
3. **Grasp event, 약 40 s.** γ가 0에서 1로 바뀌고 object column γD가 C에 들어온다. 공개된 node는 γ를 스스로 추정하지 않는다. 주변 system이 publish해야 하는 Boolean topic을 읽는다. Rising edge마다 φ를 prior mean으로 되돌리고 prior covariance를 다시 넣으며 φ와 나머지 state 사이의 cross-covariance를 0으로 만든다. δ, b, ḃ는 그때까지 얻은 값을 그대로 유지한다. [Eq. 18][p3] · [Package 문서][repo-docs] · [Filter code][repo-core]
4. **Lift, 약 41 s부터.** Lift 후 약 1 s에 object mass 추정값이 0에서 최종값으로 뛰어오른다. 아직 rocking을 하기 전이다. 회전이 없는 lift는 geometry로 구별할 단서를 거의 주지 않는다. 이때 배분을 정하는 것은 확신의 정도다. Gripper와 bias는 이미 좁게 추정되어 있고 새로 넣은 object prior는 넓어서, 새로 생긴 load가 φ로 배정된다(필자의 해석). 이후 추정값은 약 8% overshoot했다가 lift 후 11–12 s에 최종값의 ±5% 안으로 돌아온다.
5. **Object rocking, transport, place, 47–92 s.** 약 47 s부터 wrist가 잡은 block을 기울인다. Object의 center-of-mass error는 약 50 s까지 20% 눈금 밖에 있다가 대략 8%로 떨어지고, 60 s 부근에서 13–14%로 올랐다가 75 s 부근에서 약 10%로 내려가며 90 s 부근에서 약 13.6%로 다시 오른다. 그리고 곡선이 끝나기 약 2초 전에 약 4.5 point 떨어진다.
6. **Read-out과 release, 약 92 s.** Table I의 모든 추정값은 trajectory의 맨 끝에서 읽은 값이다. 공개된 문서는 이를 block을 잡고 있는 마지막 sample로 정하고, 저울로 잰 mass와 측정한 center of mass를 기준으로 채점한다고 적는다. 이 행의 error는 block 세 개에 대해 gripper mass 2.0 ± 0.1%, gripper center of mass 2.0 ± 0.5%, object mass 5.7 ± 1.2%, object center of mass 8.1 ± 6.8%다. 마지막 값은 5단계의 곡선이 아직 움직이는 중에 한 시점에서 읽은 것이다. 이 곡선은 read-out 시점에 약 8%이고 3초 전에는 약 13.6%였다(plot에서 읽은 값). Release 후 γ는 0으로 돌아가고 gripper 곡선은 2% 부근을 유지한다. [Table I][p4] · [재현 문서][repo-experiments]

**공개된 node에만 있는 것.** 논문에는 없고 code에만 있는 동작이 두 가지 있다. Estimator는 sensor가 움직일 때만 correct한다. 기준은 linear speed 0.005 m/s 이상 또는 angular speed 0.02 rad/s 이상이 0.3 s 동안 이어지는 것이다. 정지 상태에서는 predict만 한다. Robot이 정지해 있고 아무것도 잡지 않은 상태에서 하는 5 s의 시작 calibration도 제공하는데, 공개된 실험 설정은 이를 건너뛴다. 문서는 정지 상태에서 bias와 payload의 무게를 구별할 수 없으므로, gripper를 모르는 경우 wrist가 회전하기 전까지 첫 추정값이 크게 틀릴 수 있고 mass가 음수로 나올 수도 있다고 경고한다. Node는 single-thread Python이며, README는 joint state와 wrench가 모두 1 kHz일 때 CPU core 하나의 약 83%를 쓴다고 적는다. [공개 default][repo-defaults] · [Package 문서][repo-docs] · [README][repo-readme]

## 검증 결과

Real robot 행은 모두 Robotiq 2F-85 gripper를 단 Franka FR3를 쓰고, F/T sensor는 flange와 gripper 사이에 있다. 나무 block 세 개를 Fig. 1의 trajectory 하나로 옮긴다. 저자들은 이 trajectory를 payload identification에 맞춰 최적화하지 않은 전형적인 pick-and-place 동작이라고 설명한다. 비교하는 sensor는 둘이다. ATI Axia80-M8은 1 kHz로 sampling하고 resolution이 0.04 N, 0.002 N·m다. Robotiq FT 300-S는 100 Hz로 sampling하고 resolution이 훨씬 거칠며 temperature compensation이 내장되어 있다. FR3 Estimate는 FR3가 joint torque sensor와 dynamic model로 계산하는 wrench이고, Simulation 행에 쓴 simulator의 이름은 나오지 않는다. e<sub>m</sub>, e<sub>c</sub>, e<sub>b</sub>는 mass, center of mass, bias의 percentage error다. 공개된 script에서 e<sub>c</sub>는 축마다 center-of-mass 오차를 그 축 방향의 bounding box 크기로 나눈 뒤 세 축에 대해 평균한 값이다. Block은 한 변이 약 5–15 cm이므로 8%는 대략 4–12 mm다(필자의 계산). 모든 칸은 block 세 개에 대한 mean ± standard deviation이며 trajectory가 끝날 때의 값이다. Repository에 따르면 block의 mass는 162.3, 187.1, 247.1 g이고 reference gripper는 1.3 kg이므로, block 하나는 sensor에 이미 달린 mass에 12–19%를 더할 뿐이다(필자의 계산). [§IV][p3] · [Table I][p4] · [재현 문서][repo-experiments] · [재현 script][repo-reproduce]

| 환경과 wrench 출처 | 조건 | Gripper e<sub>m</sub> (%) | Gripper e<sub>c</sub> (%) | Object e<sub>m</sub> (%) | Object e<sub>c</sub> (%) | e<sub>b</sub>, constant drift (%) | e<sub>b</sub>, decaying drift (%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Real FR3 · ATI Axia80-M8, 1 kHz | Known θ₀, gripper prior를 알려진 값으로 설정 | 2.0 ± 0.1 | 2.0 ± 0.5 | 5.7 ± 1.2 | 8.2 ± 6.8 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real FR3 · ATI Axia80-M8, 1 kHz | Normal, zero initial state | **2.0 ± 0.1** | 2.0 ± 0.5 | **5.7 ± 1.2** | 8.1 ± 6.8 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real FR3 · ATI Axia80-M8, 1 kHz | No D̂, raw joint signal과 차분으로 구한 acceleration | **17.4 ± 0.4** | 5.6 ± 0.1 | **32.3 ± 3.2** | 29.7 ± 11.0 | 0.10 ± 0.01 | 0.22 ± 0.04 |
| Real FR3 · Robotiq FT 300-S, 100 Hz | Normal | 13.8 ± 0.3 | 8.2 ± 0.2 | 56.0 ± 1.8 | 32.6 ± 0.7 | 1.09 ± 0.10 | 1.18 ± 0.07 |
| Real FR3 · FR3 Estimate, joint torque sensor와 dynamic model | Normal | 18.6 ± 1.2 | 3.5 ± 0.7 | 71.9 ± 25.7 | 78.7 ± 24.1 | 14.03 ± 1.96 | 13.10 ± 2.04 |
| Simulation의 FR3 | Normal | 0.07 ± 0.03 | 0.06 ± 0.01 | 0.68 ± 0.22 | 0.62 ± 0.16 | 0.12 ± 0.02 | 0.23 ± 0.03 |
| Real UR5e · 내장 wrist F/T sensor, 빈 2F-85 | Package default, run 1회 | 4.3 | 6.6 | 시험하지 않음 | 시험하지 않음 | 보고하지 않음 | 보고하지 않음 |

**Prior가 있을 때와 없을 때.** Known θ₀와 Normal은 object의 center-of-mass error의 소수 첫째 자리만 빼고 모든 칸이 같다. 여기서는 gripper prior가 더해 주는 것이 없다. Grasp 전에 18 s의 rocking이 gripper를 먼저 identification하기 때문으로 보이며, 따라서 두 물체를 사전 지식 없이 동시에 identification한다는 주장은 gripper를 먼저 identification한 조건에서만 시험한 것이다(필자의 판단).

**No D̂ 행.** 이 ablation은 첫째 filter의 역할만 떼어 본다. 기록, wrench, 둘째 filter는 Normal 행과 같고, repository는 두 행을 같은 parameter file로 실행한다. 바뀌는 것은 kinematics뿐이다. Joint position과 velocity는 측정값 그대로 쓰고 acceleration은 velocity의 backward difference로 구한다. Gripper mass error는 2.0%에서 17.4%로, object mass error는 5.7%에서 32.3%로 커지며 증가 폭은 15.4와 26.6 point다(필자의 계산). Bias 열은 0.12에서 0.10, 0.23에서 0.22로 제자리에 있다. 논문은 원인을 분석하지 않고 결과만 보고한다. Model과 맞는 한 가지 해석은 acceleration noise가 regressor인 D 자체에 들어가서, 평균되어 사라지지 않고 추정 parameter를 왜곡한다는 것이다(필자의 해석).

**Bias 열이 측정하는 것.** e<sub>b</sub>는 sensor의 실제 bias를 기준으로 채점한 값이 아니다. 실제 bias는 알 수 없다. 기록된 wrench에 알려진 drift를 더한다. 크기는 0.6 N/min과 0.024 N·m/min이고, 저자들은 이것이 Axia80에서 측정한 drift의 네 배라고 적는다. Drift는 constant이거나, 같은 초기 rate에서 τ = 10 min으로 exponential하게 감소한다. 이 열이 보여주는 범위는 세 가지 사실로 정해진다. 첫째, Simulation 행과 filter를 쓴 Axia80 두 행은 gripper mass error가 거의 30배 차이 나는데도 bias 칸이 똑같다. 즉 bias 점수는 payload를 얼마나 잘 identification했는지와 무관하다. 둘째, Fig. 1에 그려진 약 110 s 동안 time constant가 10분인 rate는 약 17%만 줄어든다(필자의 계산, 1 − exp(−110/600)). 그래서 decaying 조건은 filter가 가정하는 constant 조건과 거의 같다. 셋째, bias offset만 채점한다. Drift rate는 abstract가 추정한다고 밝힌 세 가지 값 가운데 하나인데 그 정확도는 보고하지 않는다. [§IV][p3] · [Table I][p4]

**Repository는 이 평가를 다르게 설명한다.** Repository의 마지막 push는 2026-12-05이고, 이는 arXiv 제출 16일 전이다. 재현 문서는 e<sub>b</sub>를 block을 잡고 있는 sample 전체에 대한 relative RMS error로 정의하고, decaying 조건에 120 s의 time constant를 쓰며, drift rate error 열을 하나 더 둔다. 이 문서는 replay한 행마다 그 아래에 논문의 값이라고 표시한 행을 출력하고 모든 칸이 일치한다고 적는다. Gripper와 object 칸은 실제로 arXiv의 표와 모든 자리가 같다. Bias 칸은 그렇지 않다. Axia80 Normal에서 두 행 모두 0.4 ± 0.1%와 1.1 ± 0.3%인데 arXiv의 표는 0.12 ± 0.02%와 0.23 ± 0.03%이고, drift rate error는 66.9 ± 8.9%와 170.5 ± 10.9%이며, FR3 Estimate의 bias 칸은 비어 있다. Time constant의 차이는 중요하다. 주입한 rate는 110 s 안에 120 s라면 약 60%, 10분이라면 약 17% 줄어든다(필자의 계산). 공개 자료만으로는 arXiv의 수치가 어느 평가에서 나왔는지 알 수 없고, 필자는 bag을 replay해 보지 않았다. [재현 문서][repo-experiments] · [재현 script][repo-reproduce]

**Wrench 출처.** 출처를 바꾸면 여러 가지가 한꺼번에 바뀐다. FT 300-S 행은 따로 기록한 run에서 나왔고 sampling rate, resolution, temperature compensation이 Axia80과 다르며, repository에 따르면 sensor 아래의 coupling과 filter에 준 noise 설정도 다르다. 차이의 크기 자체는 분명해서 object mass error가 56.0 ± 1.8% 대 5.7 ± 1.2%다. 저자들의 셋째 결론은 거친 sensor라도 robot 내부 wrench estimate보다 낫다는 것이다. Bias 열(약 1% 대 13–14%), gripper mass(13.8% 대 18.6%), object의 center of mass(32.6% 대 78.7%)에서는 이 결론이 성립한다. Object mass에서는 15.9 point의 차이가 FR3 Estimate 행의 standard deviation 25.7보다 작고, gripper의 center of mass에서는 FR3 Estimate가 3.5% 대 8.2%로 더 낫다(필자의 계산). Repository에 따르면 FR3 Estimate 행은 Axia80 기록을 FR3가 flange에서 추정한 wrench로 replay한 것이므로, 두 행은 같은 motion을 공유하고 FR3의 gripper에는 Axia80도 포함된다. [Table I][p4] · [재현 script][repo-reproduce]

Model 기반 추정이 항상 뒤지는 것은 아니다. [ExTra는 contact 없는 KUKA motion 12.5분에 momentum observer를 맞췄고](/paper/p/2612.24864/), 그 external joint torque input은 task success 50/60을 기록해 sensor 기반 input의 47/60과 비슷했다. 학습된 policy가 뒤에 있는 task success는 160–250 g의 mass 추정이 허용하지 못하는 오차도 허용하며, 이 논문은 FR3의 model을 맞추는 절차를 적지 않는다(두 결과의 대비는 필자의 해석).

**Simulation과 두 번째 robot.** Simulation 행은 gripper mass 0.07%, object mass 0.68%로, model이 정확하면 식이 parameter를 복원한다는 것을 보여준다. Real Axia80의 error는 그보다 약 30배와 8배 크고(필자의 계산), 논문은 이 차이의 원인을 나누어 분석하지 않는다. Portability를 보이려고 같은 package를 Universal Robots UR5e의 내장 wrist F/T sensor로 실행했고, URDF, sensor frame, topic만 설정했다. 빈 2F-85를 같은 trajectory로 움직여 e<sub>m</sub> = 4.3%, e<sub>c</sub> = 6.6%를 얻었는데, 이는 object도 spread도 bias 점수도 없는 run 한 번의 값이다. [§IV][p4]

{% assign convergence = page.figures[2] %}{% include paper-figure.html figure=convergence lang="ko" %}

**수렴은 정확도가 아니다.** 저자들은 Fig. 3을 resolution과 sampling rate가 높은 sensor가 더 빨리 수렴한다는 근거로 읽는다. 이 그림은 각 추정값을 자신의 최종값으로 나눈 것이라서, 추정값이 얼마나 빨리 안정되는지를 보여줄 뿐 얼마나 정확한 곳에 도달하는지는 보여주지 않는다. FT 300-S의 object 추정값은 rocking이 시작될 때까지 최종값의 약 25%에 머물다가 lift 후 약 20 s에 최종값에 이르고, 40 s 부근에서도 약 0.91로 처진다. 이렇게 도달한 최종값이 Table I에서 실측 mass와 56.0% 차이 나는 그 값이다. 아래쪽 plot은 filter가 계산한 mass의 standard deviation이다. 끝에서 이 값은 Axia80 gripper에서 최종값의 약 0.05%, FT 300-S object에서 약 1.1%인데, Table I의 error는 각각 2.0%와 56.0%다(plot에서 읽은 값과 필자의 비교). Covariance는 추정값이 얼마나 안정적인지를 따라갈 뿐이고, 얼마나 틀릴 수 있는지는 실제보다 작게 나타낸다. [Fig. 3][p4]

## 추가 분석

Wrist F/T 측정값을 contact force로 바꾸는 pipeline은 먼저 gravity와 offset을 빼야 하는데, payload가 바뀌거나 sensor가 데워지면 두 값 모두 낡은 값이 된다. 이 논문에서 가져갈 설계는 θ = θ₀ + δ + γφ라는 분리다. Gripper와 bias는 grasp가 바뀌어도 유지하고 object block만 reset하며, 여기에 payload에 따라 커지는 measurement covariance를 더한다. 1 kHz의 Axia80급 sensor와 wrist를 회전시키는 trajectory가 있으면, Table I은 별도의 zeroing 없이 cold start에서 gripper mass를 약 2% 이내, object mass를 약 6% 이내로 얻을 수 있음을 뒷받침한다. [Table I][p4]

**한계(저자).** 논문에는 limitation 절이 없다. 저자들이 밝힌 범위는 model과 setup에 있다. 측정한 wrench는 payload의 inertial wrench와 천천히 drift하는 bias로 이루어진다고 가정하고, trajectory는 identification에 맞춰 최적화하지 않았으며, simulation은 ideal setting에서 방법을 검증한 것이라고 적는다. [Eq. 11][p2] · [§IV][p3] · [§V][p4]

**한계(필자의 판단).** Contact는 시험하지 않았다. Eq. 11에는 contact 항이 없고, w<sub>e</sub>를 알려진 force와 비교한 적이 없으며, 공개된 estimator는 contact가 아니라 motion을 기준으로 correction을 켜고 끄므로 움직이는 중의 contact force는 payload와 같은 update에 들어간다. Drift는 주입한 것이고 3분이 안 되는 run 안에서 거의 선형이며 offset으로만 채점했는데, 연구 동기는 thermal drift가 있는 긴 작업이다. Table I은 mass와 center of mass만 채점하고 inertia 성분 6개는 채점하지 않는데, inertia tensor의 identification은 저자들이 인용한 recursive least-squares 방법과의 차이로 내세운 점이다. 마지막으로 filter의 standard deviation은 측정된 error보다 10배에서 100배 작아 정확도의 지표로 쓸 수 없다.

**확인 제안.** 지속되는 contact가 bias나 payload 추정값으로 새어 들어가는가? Gripper가 block을 잡은 채 알려진 force로 탁상 저울을 수십 초 동안 누르고, 그동안 motion gate가 열려 있도록 wrist를 계속 움직이며 γ는 1로 두는 run을 기록한다. 누르는 동안의 w<sub>e</sub>를 저울 값과 비교하고, 누르기 전후의 mass와 bias 추정값을 비교한다.

### 관련 논문

- [DLR Hand II의 joint torque sensor calibration. Offset은 contact 없는 zeroing으로 정하고 gain만 추정한다](/paper/p/2612.06487/)
- [AP-SysID. Force signal 없이 RGB에서 얻은 motion으로 밀리는 물체의 friction과 planar center of mass를 추정한다](/paper/p/2612.07122/)

[p1]: https://arxiv.org/pdf/2612.35689v2#page=1
[p2]: https://arxiv.org/pdf/2612.35689v2#page=2
[p3]: https://arxiv.org/pdf/2612.35689v2#page=3
[p4]: https://arxiv.org/pdf/2612.35689v2#page=4
[p5]: https://arxiv.org/pdf/2612.35689v2#page=5
[repo-readme]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/README.md
[repo-docs]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/docs/README.md
[repo-defaults]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/src/ft_bias_payload_ros_estimator/config/defaults.yaml
[repo-configs]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/tree/30854de71739dafcb97a0e7826f136535d2fc0b6/src/ft_bias_payload_ros_estimator/config/experiments
[repo-core]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/src/ft_bias_payload_ros_estimator/ft_bias_payload_ros_estimator/core.py
[repo-experiments]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/docs/experiments/experiments.md
[repo-reproduce]: https://github.com/PhilNad/ft_bias_payload_ros_estimator/blob/30854de71739dafcb97a0e7826f136535d2fc0b6/src/ft_bias_payload_ros_estimator/ft_bias_payload_ros_estimator/reproduce.py
