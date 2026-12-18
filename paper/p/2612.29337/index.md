---
layout: paper-brief
nav_exclude: true
section: paper
title: "Metamorphysics: A GPU Physics Engine for Real2Sim2Real Robotics"
description: "Metamorphysics predicted 4,096 successful gear lifts from one scene. Why did a real Piper arm lift the gear at half speed, then stop at 27 N with live vision?"
paper_id: arxiv:2612.29337
permalink: /paper/p/2612.29337/
comment_id: paper-2612.29337
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
authors: ["Erwin Coumans", "Eric Heiden", "Stan Birchfield"]
affiliations: ["NVIDIA"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29337v1
aliases: ["MMP", "Bullet 4", "AgileX Piper", "NIST Task Board 1", "AssembleNIST", "Real2Sim2Real"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29337v1
summary: "All 4,096 simulated gear lifts in Metamorphysics succeeded from one snapshot of the workcell, but every rollout assumed a fixed tray. A real Piper arm reproduced a regrasp in a half-speed replay, then stopped at 27 N in a separate trial with live pose estimates."
summary_ko: "Metamorphysics는 한 장면에서 기어를 들어 올리는 동작을 4,096번 시뮬레이션해 모두 성공했지만, 매번 트레이를 고정해 두었다. 실물 Piper는 반속 재생에서 기어를 한 번 다시 잡고 들어 올렸고, 실시간으로 자세를 추정한 다음 시도에서는 27 N에 도달해 멈췄다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.dexterous-manipulation, topic.3d-perception, contribution.system, contribution.simulator, contribution.method, contribution.empirical-analysis, artifact.training-recipe]
featured_tags: [contribution.simulator, transfer.real-to-sim, transfer.sim-to-real, task.assembly, eefmodel.wuji-hand-2]
conditions:
  - label: "Piper workcell · contact and stereo calibration of the board, joint offsets and the camera mount"
    source: "Fig. 1b, §§III-A–B and VII-A, Appendix E-A, E-C, pp. 2–3, 6, 20"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, transfer.real-to-sim, role.state-estimator, taskgen.state-estimation, scenario.tabletop, cameraview.multi-view, frame.world-frame, frame.robot-base-frame, frame.camera-frame, frame.end-effector-frame, datasource.real-world-data, dataquality.calibration, alignment.time-synchronized, annotation.object-pose, metric.pose-error, metric.rmse]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
      - [modality.rgb-d, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
  - label: "Synthetic grasp displacement · passive alignment under 75% occlusion and open-loop transport"
    source: "§VII-A, p. 6, 30 simulated grasps"
    tags: [evalenv.simulation, methodrole.baseline, object.occlusion, taskgen.state-estimation, cameraview.multi-view, metric.pose-error, robust.object-perturbation]
    sensors:
      - [modality.depth, cameraview.wrist-camera, origin.simulated]
      - [modality.depth, cameraview.external-camera, origin.simulated]
  - label: "Synthetic grasp displacement · 96 candidate views checked for clearance and visibility"
    source: "§§III-C, VII-A and VIII, pp. 3, 6, 9"
    tags: [evalenv.simulation, methodrole.proposed-method, armcount.single-arm, eef.parallel-gripper, taskgen.state-estimation, role.planner, role.state-estimator, inference.test-time-search, mechanism.iterative-refinement, robust.object-perturbation, object.occlusion, metric.pose-error, metric.latency, goal.precision]
    sensors:
      - [modality.depth, origin.simulated]
  - label: "Piper digital twin · PPO gear lift with 4,096 noise draws from one stationary snapshot"
    source: "§§III-C and VII-A, Appendix H, Table XVII, pp. 3, 6, 24"
    tags: [evalenv.simulation, methodrole.proposed-method, transfer.real-to-sim, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, task.grasping, task.regrasping, object.rigid-object, scenario.tabletop, learning.online-rl, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, dataunit.scene, robust.sensor-noise, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Physical Piper · half-speed replay of one of eight earlier gear previews with visual feedback disabled"
    source: "§VII-A, p. 6 and Appendix E-B, p. 20"
    tags: [evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, task.grasping, task.regrasping, object.rigid-object, action.joint-position, action.gripper-command, control.impedance-control, execution.open-loop, protocol.qualitative-demo, metric.peak-force]
    sensors:
      - [modality.proprioception, origin.measured, use.controller-feedback]
      - [signal.3d-force, origin.estimated, use.controller-feedback]
  - label: "Physical Piper · live gear pose estimates and a stop at the estimated force limit"
    source: "§§III-C and VII-A, Appendix E-B and Appendix H, pp. 3, 6, 20, 24"
    tags: [evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, task.grasping, object.rigid-object, object.occlusion, object.partial-observability, action.gripper-command, control.impedance-control, role.controller, execution.closed-loop, protocol.closed-loop-rollout, probe.error-analysis, goal.contact-safety, metric.peak-force, metric.policy-frequency, cameraview.multi-view, alignment.time-synchronized]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured]
      - [modality.rgb-d, cameraview.external-camera, origin.measured]
      - [modality.proprioception, origin.measured, use.controller-feedback]
      - [signal.3d-force, origin.estimated, use.controller-feedback]
  - label: "Piper twin · separate gear insertion policy with randomized fixture offsets"
    source: "§VII-A, pp. 6–7, 1,024 simulated episodes"
    tags: [evalenv.simulation, armcount.single-arm, eef.parallel-gripper, task.grasping, task.insertion, task.assembly, taskname.peg-gear-assembly, object.tight-tolerance, robust.object-perturbation, learning.online-rl, metric.success-rate, metric.cycle-time]
  - label: "Piper P16 peg · synthetic tracking from a single measured start and an independent overlap screen"
    source: "Appendix F, Figs. 13–14, p. 21, 2,304 simulated attempts"
    tags: [evalenv.simulation, transfer.real-to-sim, armcount.single-arm, eef.parallel-gripper, task.grasping, task.regrasping, task.assembly, task.insertion, taskname.peg-in-hole, scenario.multi-stage, inference.stochastic, robust.sensor-noise, protocol.automated-scoring, collectionmethod.policy-rollouts, dataunit.trajectory, metric.success-rate, metric.pose-error]
  - label: "Piper assembly · fixed 0.8, 1.0 and 1.2 command scales in MMP and MuJoCo Warp"
    source: "Appendix B-A, Table V, p. 13, 118 gear and 124 peg starts"
    tags: [evalenv.simulation, sim.mujoco, methodrole.baseline, armcount.single-arm, eef.parallel-gripper, task.insertion, task.assembly, taskname.peg-in-hole, taskname.peg-gear-assembly, control.impedance-control, ablation.frozen-policy, robust.sensor-noise, statistics.paired-trials, metric.success-rate]
  - label: "Piper assembly · choose one scale per start in MMP, retest with fresh paired noise in both engines"
    source: "Appendix B-A, Table V, p. 13, 24 previews per start"
    tags: [evalenv.simulation, sim.mujoco, methodrole.proposed-method, armcount.single-arm, eef.parallel-gripper, task.insertion, task.assembly, taskname.peg-in-hole, taskname.peg-gear-assembly, role.planner, control.impedance-control, inference.test-time-search, inference.reranking, ablation.frozen-policy, robust.sensor-noise, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
  - label: "Published AssembleNIST Franka policy · CPU MuJoCo and MuJoCo Warp reference evaluations"
    source: "§VII-B, Table II, p. 7, 3,200 episodes per engine"
    tags: [evalenv.simulation, sim.mujoco, methodrole.baseline, armcount.single-arm, task.assembly, task.insertion, taskname.nut-assembly, taskname.peg-in-hole, taskname.peg-gear-assembly, object.tight-tolerance, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.throughput]
  - label: "AssembleNIST · zero-shot evaluation in MMP with two SDF contact implementations"
    source: "§VII-B, Table II, p. 7, 20 tasks and five seeds"
    tags: [evalenv.simulation, methodrole.proposed-method, armcount.single-arm, task.assembly, task.insertion, taskname.nut-assembly, taskname.peg-in-hole, taskname.peg-gear-assembly, object.tight-tolerance, exposure.zero-shot, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.throughput]
  - label: "Thin plate replay · speculative contacts and rigid-body correction"
    source: "§§IV-B–C and VII-C, pp. 4 and 7, Fig. 7"
    tags: [evalenv.simulation, methodrole.ablation, object.rigid-object, probe.stress-test, metric.latency, goal.precision]
  - label: "Unitree Go2 · MuJoCo Warp and PyTorch PPO baseline on Isaac Lab flat velocity tracking"
    source: "§VII-D, Fig. 3 and Table III, pp. 7–9"
    tags: [evalenv.simulation, sim.mujoco, envframework.isaac-lab, methodrole.baseline, embodiment.quadruped, task.locomotion, learning.online-rl, metric.throughput, metric.training-time, metric.task-score]
  - label: "Unitree Go2 · compiled dynamics and CUDA PPO with PyTorch and WarpPPO controls"
    source: "§§IV-E, V and VII-D, Fig. 3, Table III, Appendix G-B–C"
    tags: [evalenv.simulation, methodrole.proposed-method, embodiment.quadruped, task.locomotion, acceleration.compilation, learning.online-rl, statistics.multiple-seeds, statistics.standard-deviation, metric.throughput, metric.training-time, metric.task-score, metric.rmse, goal.compute-efficiency]
  - label: "Wuji Hand 2 cube reorientation · Isaac Lab with PhysX and rsl_rl"
    source: "Appendix C, Table XII, pp. 17–18"
    tags: [evalenv.simulation, envframework.isaac-lab, sim.isaac-sim, sim.physx, methodrole.baseline, eef.dexterous-hand, eefmodel.wuji-hand-2, task.in-hand-rotation, scenario.in-hand, object.rigid-object, learning.online-rl, backbone.mlp, metric.task-score, metric.training-time, metric.throughput, metric.memory-footprint]
  - label: "Wuji Hand 2 · compiled MMP with cross-simulator evaluation in Isaac Lab"
    source: "Appendix C, Tables XII–XIII, pp. 17–18"
    tags: [evalenv.simulation, methodrole.proposed-method, eef.dexterous-hand, eefmodel.wuji-hand-2, task.in-hand-rotation, scenario.in-hand, object.rigid-object, learning.online-rl, backbone.mlp, acceleration.compilation, metric.task-score, metric.training-time, metric.throughput, metric.memory-footprint, metric.policy-frequency]
  - label: "Wuji Hand 2 · contact point schedules at a fixed PPO budget"
    source: "Appendix G-E, Table XVI, p. 23"
    tags: [evalenv.simulation, methodrole.ablation, eef.dexterous-hand, eefmodel.wuji-hand-2, task.in-hand-rotation, scenario.in-hand, learning.online-rl, probe.controlled-ablation, metric.task-score, metric.training-time, goal.compute-efficiency]
  - label: "MicroDuck gait · staged contact and solver changes with two independent evaluators"
    source: "§§VI and VII-D, Appendix B-D, pp. 5, 7, 14–15"
    tags: [evalenv.simulation, sim.mujoco, methodrole.ablation, task.locomotion, learning.online-rl, metric.training-time, goal.compute-efficiency]
  - label: "Clock surrogate · learned joint updates and analytical fallback after disturbance"
    source: "§§VI and VII-E, Table X, pp. 5–6, 8, 16"
    tags: [evalenv.simulation, methodrole.proposed-method, object.articulated-object, backbone.mlp, objective.forward-dynamics, learning.supervised-learning, datasource.simulation-data, metric.throughput, metric.latency, goal.compute-efficiency]
figures:
  - image: /paper/p/2612.29337/images/piper-cell.jpg
    alt:
      en: "A physical Piper with a wrist camera and a second camera facing the marked board, alongside the simulated arm and fixtures."
      ko: "손목 카메라가 달린 실제 Piper와 조립판을 바라보는 외부 카메라 옆에 트윈의 로봇과 조립판이 보인다."
    caption:
      en: "Match the board markers and the two cameras across the physical cell on the left and its twin on the right. The twin uses this geometry to relate a depth reading to the position of the gripper."
      ko: "왼쪽 실물과 오른쪽 트윈에서 조립판의 마커와 두 카메라의 위치를 비교해 보자. 트윈은 이 배치를 이용해 깊이 영상 속 한 점이 그리퍼에서 얼마나 떨어져 있는지 계산한다."
    locator: "Fig. 1(b) · PDF p. 1"
    source: https://arxiv.org/pdf/2612.29337v1#page=1
  - image: /paper/p/2612.29337/images/twin-loop.png
    alt:
      en: "Camera and joint readings update the twin. A proposed rollout or view leads back to the arm, and a dashed line carries discrepancies."
      ko: "관측으로 갱신한 트윈에서 동작이나 시점을 고르고, 실행 중 관측과 예측의 차이를 점선 화살표로 되돌리는 구조."
    caption:
      en: "Follow the solid arrows clockwise to see where the arm receives a motion. The dashed arrow records a mismatch. For the failed lift the authors identified those discrepancies after the arm stopped."
      ko: "실선을 시계 방향으로 따라가면 팔에 동작을 전달하는 경로가 보인다. 점선은 관측과 예측의 차이를 나타낸다. 기어를 들지 못한 시도에서는 팔이 멈춘 뒤에야 저자들이 차이를 확인했다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.29337v1#page=2
  - image: /paper/p/2612.29337/images/peg-replay.png
    alt:
      en: "Simulation replay of a rectangular orange peg, followed by rendered views of the grasp and the peg standing in its socket."
      ko: "주황색 직사각형 peg를 집는 시뮬레이션과 같은 상태에서 렌더링한 파지 장면, 소켓에 서 있는 peg."
    caption:
      en: "The green border marks rollout 387 as complete. The two lower views use its saved states. A separate geometry check found 3.68 mm of finger overlap with the peg in this rollout."
      ko: "녹색 테두리는 387번 rollout이 완료 판정을 받았다는 뜻이다. 아래 두 장면은 그때 저장한 상태로 렌더링했다. 별도 검사에서는 손가락과 peg가 최대 3.68 mm 겹쳤다."
    locator: "Fig. 14 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.29337v1#page=21
  - image: /paper/p/2612.29337/images/go2-training.png
    alt:
      en: "Five bars compare Go2 training time with MuJoCo Warp and MMP, using either PyTorch or fused CUDA PPO."
      ko: "Go2 훈련에 걸린 시간을 MuJoCo Warp와 MMP, PyTorch와 CUDA PPO 조합별로 비교한 막대 다섯 개."
    caption:
      en: "Compare the first and third bars to keep PyTorch PPO fixed. Then compare the third and fifth bars to keep the compiled simulator fixed. The last bar rounds 5.93 seconds to 5.9."
      ko: "첫째와 셋째 막대는 PyTorch PPO를, 셋째와 다섯째는 컴파일한 시뮬레이터를 고정한 비교다. 마지막 막대는 표의 5.93초를 5.9초로 반올림했다."
    locator: "Fig. 3, left · PDF p. 8"
    source: https://arxiv.org/pdf/2612.29337v1#page=8
---

## At a Glance

- **Problem.** A fixed tray in simulation hides a risk even after thousands of successful grasps. A real tray can slide when the fingers touch it.
- **Contribution.** Metamorphysics (MMP) keeps a calibrated digital twin running alongside a real arm so the operator can preview a motion and find where the observed trajectory diverges.
- **Novelty.** GPU contact simulation lets the twin test many noisy observations of one scene. It can also render alternative views and check whether the camera can reach them.
- **Evidence.** All 4,096 simulated lifts from one snapshot succeeded. A real Piper reproduced a regrasp from an earlier preview at half speed. With live pose estimates, the arm stopped at 27 N.
- **Limitation.** Both hardware trials tested lifting. The authors found the discrepancies after the stop and have yet to test early warning during physical insertion.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### Where does the gear sit relative to the fingers?

The task starts with a loose gear on a movable tray. The six-axis AgileX Piper must close a parallel gripper around it and lift it 10 cm. A later assembly step would put that gear on a pin with just 0.25 mm of radial clearance. Before a policy can use the apparent center of the gear, the camera that sees it and the arm that reaches for it have to agree on where that center is. [§I](https://arxiv.org/pdf/2612.29337v1#page=1) · [§III](https://arxiv.org/pdf/2612.29337v1#page=2) · [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6)

The authors close the gripper and touch the four corner markers on a 3D-printed NIST Task Board 1. Forward kinematics converts each set of joint angles into a contact position. With nominal joint zeros, those positions miss the known rectangle by 7–15 mm. The team fits the zero offsets and wrist camera transform together using 73 wrist images. The error in the rectangle drops to roughly 1 mm. The fitted camera mount differs from its CAD pose by 21.5 mm and 2.1 degrees. This explains why even a clear image can yield a poor reach target when the arm uses nominal geometry. [Calibration results](https://arxiv.org/pdf/2612.29337v1#page=6)

Two ZED Mini stereo cameras watch the board. The wrist camera delivers 1280 × 720 images at 30 Hz, the fixed camera 2208 × 1242 at 15 Hz. The arm moves between exposures. To project a marker into a wrist image, the system interpolates joint readings to the image timestamp, adds the fitted offsets, and computes the transform from the arm base through the gripper to the camera. A low pixel residual in one view only tells us how well that projection fits the image. The distance from the tool to a hole needs a separate check. [Appendix E, equations 4–5](https://arxiv.org/pdf/2612.29337v1#page=20)

### When the gear disappears behind the fingers

An ArUco marker gives the tracker four corners and an identity. At a shallow viewing angle, two poses may explain those corners. The tracker projects the outline of the whole part under each pose and checks how much it overlaps the observed outline. If the marker disappears, SAM 3 can supply a mask and FoundationPose can estimate the pose from color and depth. The twin renders candidate meshes and refines their positions and orientations to align depths and surface normals. It rejects pixels with large depth discrepancies so an occluding finger has less influence. [§III-B](https://arxiv.org/pdf/2612.29337v1#page=3)

Once the grip is steady, the tracker can express the gear pose relative to the gripper. New observations refine that offset. Persistent disagreement suggests slip and releases the constraint. The twin can then render views from candidate wrist poses or turn the grasped part toward the camera. It scores marker visibility and checks clearance along the approach, including the camera bracket. This gives the robot a way to obtain a fresh observation when carrying the last estimate forward would preserve an error. [§III-C](https://arxiv.org/pdf/2612.29337v1#page=3)

{% assign twin = page.figures[1] %}
{% include paper-figure.html figure=twin lang="en" %}

### What happens between the snapshot and a motor command?

The authors train the manipulation policy with proximal policy optimization (PPO). It observes noisy part poses while friction, drive gains and torque bias vary during training. To preview a motion, the twin combines about a second of observations while the cell is still. Each simulated copy starts from that same state and receives a different draw of perception noise. The team withholds execution if the arm or a tracked part has moved more than 6 mm from its initial position. This lets the robot discard a stale prediction before it moves. A tray that first slides when the fingers touch it can still pass the check. [§III-C](https://arxiv.org/pdf/2612.29337v1#page=3) · [Appendix H](https://arxiv.org/pdf/2612.29337v1#page=24)

To simulate a closing gripper, MMP combines Bullet 4 contact handling with articulated dynamics from the Tiny Differentiable Simulator. It groups nearby contacts into a manifold of up to four points. Within each short time step, a projected Gauss–Seidel solver reuses the previous impulses, pushes overlapping surfaces apart, then removes the extra corrective velocity. It limits the tangential impulse to a disk whose radius equals the friction coefficient times the summed normal impulse. A tighter squeeze can therefore support a larger tangential load before the gear slips. Loads on the pads propagate through the coupled finger joints back to the gripper drive. [§IV, equations 1–2](https://arxiv.org/pdf/2612.29337v1#page=3) · [Appendix A-B](https://arxiv.org/pdf/2612.29337v1#page=12)

On hardware the policy period is 40 ms. The host sends six joint commands every 5 ms, and the drives use local impedance feedback to resist disturbances between commands. The gripper receives separate opening and effort targets. The controller estimates contact force from motor currents. It subtracts current-derived joint torque from the gravity prediction and fits a Cartesian force that could account for the residual through the arm Jacobian. Friction, acceleration and errors in payload mass also affect that residual. [Appendix E-B, Table XV](https://arxiv.org/pdf/2612.29337v1#page=20)

### Which prediction actually reached the arm?

The team ran 4,096 simulations to estimate how often the policy would lift the gear from one snapshot. The trajectory replayed on the physical arm came from an earlier preview of eight rollouts. The controller interpolated the simulated joint references at half speed with a 25 N target clamp. Vision could no longer change those references, while joint impedance feedback stayed active. The gripper caught the gear on its second grasp, just as it had in the selected simulation. Joint tracking errors stayed within 3 degrees and the estimated contact force peaked at 12.8 N. [Replay protocol](https://arxiv.org/pdf/2612.29337v1#page=20) · [Gear lift](https://arxiv.org/pdf/2612.29337v1#page=6)

In the next hardware trial the policy used live pose estimates. The arm reached its 27 N force limit and stopped before lifting. When the authors lined up camera observations, joint states and currents with the simulated motion, the wrist camera had seen the gear in only about a third of the policy steps. The two cameras disagreed by about 10 mm. The tray also moved under the fingers despite being fixed in training. Each discrepancy could change where or how the gripper closes. One stopped trial cannot separate their effects. [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

## Operating Conditions

### What counts as success with the gear?

| Setting | What changed | Outcome |
| --- | --- | --- |
| Piper twin, lift by 10 cm | One measured start, 4,096 perception noise draws | All lifted. The first grasp worked in 74% of rollouts, and 21% succeeded after one regrasp. Median simulated time was 2.6 s. |
| Real Piper, one replay | Earlier eight-rollout preview, 0.5× speed, open loop for vision | One regrasp and a lift. Peak force estimate of 12.8 N. |
| Real Piper, one live trial | Pose estimates updated during motion | Stopped at 27 N before the lift. |
| Piper twin, separate insertion policy | Fixture offsets of ±2 mm in training | 1,023 of 1,024 attempts seated the gear on the pin. Median simulated time was 3.0 s. |

The 2.6 seconds measure how long a simulated lift takes in the modeled world. The paper gives no wall time here for completing the entire 4,096-way preview. The ±2 mm figure describes training variation, while 0.25 mm describes the final fit. Neither specifies the largest initial error the arm can correct. The authors set an 80% closed-loop assembly goal and call for at least 20 physical pick-and-insert trials with separate tests of calibration, preview and image comparison. [Hypothesis H1](https://arxiv.org/pdf/2612.29337v1#page=2) · [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

A useful comparison is [how FINEST tests wrist force feedback during physical insertion](/paper/p/2612.04960/). Its trials start with the part in the gripper and toggle measured wrist force and torque at the policy input. Piper has to acquire the part first, and its current-derived force estimate can stop the controller. The two experiments answer different questions about contact.

### Is a new view worth the wait?

In 30 simulated grasps, the authors displaced the grasped part by 3–8 mm and rotated it by 4–12 degrees. An estimate had to land within both 2 mm and 3 degrees. Carrying the earlier pose forward gave median errors of 5.56 mm and 6.4 degrees. With fingers hiding 75% of the part, passive alignment from two cameras did even worse at 21.9 mm and 10.8 degrees. Neither condition passed the joint tolerance on any trial. [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6)

Searching 96 ways to present the part and moving it into view cut the medians to 1.08 mm and 2.81 degrees. Both medians fall inside the thresholds, yet only half the trials met both at once. The search alone took 1.47 seconds against a 33 ms update target. This experiment measures recovery of a pose under simulated occlusion. The physical gear trial leaves open whether a fresh view would arrive soon enough to prevent the stop. [§VIII, active perception](https://arxiv.org/pdf/2612.29337v1#page=9)

### Can the preview choose a better command?

A separate insertion experiment freezes a Piper policy trained in MMP and MuJoCo Warp. Every 40 ms it emits arm and gripper commands. The planner knows the exact initial state and tries multiplying the six arm increments by 0.8, 1.0 or 1.2 for the entire episode. It leaves the gripper output, impedance gains, 50 N force clamp and 65 N stop threshold fixed in simulation. The policy still sees noisy poses. [Appendix B-A](https://arxiv.org/pdf/2612.29337v1#page=13)

For each start, MMP tries the same eight noise draws at all three scales. The scale with the most successes wins. Ties favor fewer safety violations and then shorter mean time, charging failures 15 seconds. Pooling the previews across starts produces a simpler alternative, one fixed scale per part. The authors save the choices and score them on eight fresh draws per start, paired across scales. Success requires every assembly keypoint to come within 1 mm of its target in 15 seconds without a safety violation. [Table V](https://arxiv.org/pdf/2612.29337v1#page=13)

| Part and evaluator | Fixed 0.8 | Default 1.0 | Fixed 1.2 | Chosen per start |
| --- | ---: | ---: | ---: | ---: |
| Gear, MMP, 118 × 8 trials | 941 | 944 | 944 | 944 |
| Gear, MuJoCo Warp, 118 × 8 | 925 | 916 | 923 | 927 |
| Rectangular peg, MMP, 124 × 8 | 985 | 981 | 979 | 985 |
| Rectangular peg, MuJoCo Warp, 124 × 8 | 495 | 519 | 549 | 522 |

For the peg, choosing a scale for each start tied a fixed scale of 0.8 at 985 successes in 992 MMP trials. The four extra successes over default PPO correspond to 0.40 percentage points with a paired 95% bootstrap interval of −0.20 to 1.11 points. In MuJoCo Warp, the same fixed scale ranked last and 1.2 ranked first. The planner beat the default there by three successes but trailed 1.2 by 27. The result depends on which fixed alternative and which simulator judge the decision. [Table V and discussion](https://arxiv.org/pdf/2612.29337v1#page=13)

For the gear the default already achieved 944 of 944 in MMP. In Warp, choosing per start added 11 successes over the default and four over the pooled choice of 1.2. Even this small search, 24 previews per start, took a median 2.75 seconds for the gear and 2.54 seconds for the peg on an RTX 5090 over ten starts. The Python planner can choose before a motion begins. A new choice every 40 ms remains out of reach in this test. [Appendix B-A, timing](https://arxiv.org/pdf/2612.29337v1#page=13)

### When a green replay still fails a contact check

In a separate rectangular peg example, a collision check caught a simulated socket missing from the real scene. It overlapped the initial peg by 7.67 mm. The team discarded that batch and removed the fixture before launching 2,304 attempts from one corrected state. Recorded images initialized the scene. Synthetic trackers supplied subsequent observations at the 25 Hz policy rate. [Appendix F](https://arxiv.org/pdf/2612.29337v1#page=21)

Of 2,292 lifts, 145 passed the full completion test, including seating the peg, opening the jaws and withdrawing at least 55 mm. Rollout 387 set the peg near the rim, grasped it again and finished seating it as the jaws opened. Its two test points stayed within 0.31 mm of their goals in the final second. A separate 25 Hz check found only 0.021 mm of peg–socket overlap but 3.68 mm of finger–peg overlap. Just seven completions passed a 1 mm overlap screen across all tested pairs. The operator used the selected replay for visualization and sent no pickup command to the real arm. [Appendix F-C](https://arxiv.org/pdf/2612.29337v1#page=21)

{% assign peg = page.figures[2] %}
{% include paper-figure.html figure=peg lang="en" %}

### How much of the speedup comes from physics?

The engine can create contact constraints for surfaces that are still apart but could cross in the next substep. A rotating rim can still cut across another surface. An additional geometric correction projects crossing rigid bodies back to their side of a separating plane while retaining sliding and rotation. The authors exclude articulated links from that correction. In a 61-second plate replay, peak plate overlap fell from 134.3 mm without the correction to 0.0204 mm with speculative contacts and correction, just above the 0.0200 mm target. Median step time rose from 1.05 to 1.26 ms. [§IV-C](https://arxiv.org/pdf/2612.29337v1#page=4) · [§VII-C](https://arxiv.org/pdf/2612.29337v1#page=7) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

For a broader assembly test the authors ran the published AssembleNIST Franka policy without retraining on 20 tasks, 32 attempts per task and five seeds per engine. Completing an assembly safely within 15 seconds counted as success. On one RTX 5090, native MMP contacts gave 96.0% success in 82 seconds and MuJoCo Warp gave 95.5% in 252 seconds. The original training engine, CPU MuJoCo on 16 threads, scored 98.9% in 58 minutes. Even with the same policy, the fastest evaluator and the one with the highest score differ. [Table II](https://arxiv.org/pdf/2612.29337v1#page=7)

For a fixed robot, MMP can compile dynamics with the joint types and kinematic tree already known. It keeps contact counts on the GPU and captures simulation, task logic and PPO updates in a single CUDA graph. On Isaac Lab’s flat velocity task for Unitree Go2, the compiled model uses four foot spheres against the ground. With 4,096 environments and 500 updates on one RTX 5090, moving from MuJoCo Warp to compiled MMP cuts training from 89 to 30.4 seconds with PyTorch PPO in both. Switching the learner to CUDA/CUTLASS brings it down to 5.93 seconds. The reported 15× gain includes both changes. [Table III](https://arxiv.org/pdf/2612.29337v1#page=9) · [Appendix G](https://arxiv.org/pdf/2612.29337v1#page=22)

{% assign go2 = page.figures[3] %}
{% include paper-figure.html figure=go2 lang="en" %}

### What changes if the simulator gets more precise during training?

A physics curriculum lets the simulator spend less time on contact early in training and add detail later. On MicroDuck, the authors switched from spheres under each foot to convex soles and then changed the solver. They kept the policy, optimizer, rollout state and normalization statistics at each switch. With one training seed and 5,000 updates, this cut loop time from 240.48 to 155.38 seconds relative to using the final model throughout. Tracking error improved under fixed commands in CPU MuJoCo but worsened under changing commands and pushes in MuJoCo Warp. [Table VIII](https://arxiv.org/pdf/2612.29337v1#page=14)

The same tradeoff appears in a hand. In one Wuji Hand 2 experiment, 16,384 simulated hands reoriented cubes. For each hand hull touching the cube the solver allowed one point for 500 updates, two for 2,500 and four for the final 2,000. The first stage removes the impulse that resists twisting. Compared with using four points throughout, training fell from 1,450.8 to 1,289.6 seconds. Both policies averaged 22.79 goals in the same 49,152 first episodes under four-point contact, but drops rose from 5.36% to 6.42%. The authors used one training seed per schedule and different RTX 5090 cards. More evaluation episodes cannot resolve that training variability. [Appendix G-E, Table XVI](https://arxiv.org/pdf/2612.29337v1#page=23)

At execution time, the authors also try switching between a learned model and a contact solver. A network predicts the next 1/60 second of a mechanical clock. A grab hands control to the solver, and a copy of the network must agree with it for a full pendulum period before taking over again. Some hard pulls made the teeth skip and the solver stayed in control. The measured 239× speedup covers 1,024 undisturbed clocks. The cost of falling back and returning during a manipulation preview remains open. [§VI](https://arxiv.org/pdf/2612.29337v1#page=5) · [§VII-E](https://arxiv.org/pdf/2612.29337v1#page=8) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

## Further Analysis

The most useful part of this twin for diagnosing a failed grasp is the synchronized record of when the camera, arm and simulated part first disagree. It gives an engineer a concrete observation to check before changing a policy.

**Limitation (authors).** Sampling more visual noise leaves the tray fixed in every preview, so none of those draws can reveal the effect of pushing it aside. [Appendix H](https://arxiv.org/pdf/2612.29337v1#page=24)

**Proposed check.** For repeated physical starts with identical gains and force limits, compare twins with fixed and movable trays on how often they predict a stop before the estimated force reaches the limit, counting false alarms on completed lifts as well.

### Related Papers

- [How AP-SysID infers friction and center of mass from motion](/paper/p/2612.07122/)
- [How a 6D wrench couples a humanoid model to its payload](/paper/p/2612.07233/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시뮬레이션에서 기어를 수천 번 들어 올려도 트레이를 고정해 두면 손가락이 닿을 때 트레이가 밀리는 상황을 경험할 수 없다.
- **기여.** Metamorphysics(MMP)는 실물 로봇과 함께 보정된 digital twin을 돌린다. 움직이기 전에 동작을 시험하고, 실행 중 기록을 대조해 어느 시점부터 예측이 어긋났는지 찾을 수 있다.
- **Novelty.** GPU에서 접촉을 병렬로 계산해 같은 장면에 여러 관측 오차를 넣어 본다. 다른 각도에서 부품이 어떻게 보일지 렌더링하고 카메라가 그 위치까지 갈 수 있는지도 검사한다.
- **검증.** 한 장면에서 출발한 4,096회의 시뮬레이션은 모두 기어를 들어 올렸다. 실물 Piper는 앞선 별도 예측에서 고른 동작을 반속으로 재생해 재파지에 성공했고, 실시간 자세 추정치를 사용한 다음 시도에서는 27 N에 도달해 멈췄다.
- **한계.** 실물에서는 두 번 모두 들어 올리기만 시험했다. 저자들은 팔이 멈춘 뒤에야 관측과 예측의 차이를 확인했다. 실물 삽입 중 실패를 미리 감지할 수 있는지는 아직 검증하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 손가락을 기준으로 기어는 어디에 있을까

움직일 수 있는 트레이 위에 기어 하나가 놓여 있다. 6축 AgileX Piper가 평행 그리퍼로 이 기어를 집어 10 cm 들어 올리는 과제다. 이후 조립 단계에서 기어를 핀에 끼우면 반지름 방향으로 남는 틈은 0.25 mm에 불과하다. 영상에서 기어 중심을 찾더라도 손가락을 어디로 보낼지 정하려면 카메라와 팔이 같은 좌표계에서 그 점을 가리켜야 한다. [§I](https://arxiv.org/pdf/2612.29337v1#page=1) · [§III](https://arxiv.org/pdf/2612.29337v1#page=2) · [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6)

저자들은 3D 프린터로 NIST Task Board 1을 만들고 그리퍼를 닫은 채 조립판의 네 모서리 마커를 차례로 짚었다. 각 지점에서 읽은 관절각을 forward kinematics에 넣으면 손끝이 판에 닿은 위치를 구할 수 있다. 관절 영점을 초기 설정대로 두자 네 점이 실제 직사각형에서 7–15 mm씩 벗어났다. 손목 영상 73장으로 관절 영점과 카메라 장착 자세를 함께 맞추자 오차가 약 1 mm로 줄었다. 이렇게 추정한 카메라 위치와 방향은 CAD 모델과 각각 21.5 mm, 2.1도 차이가 났다. 영상에서 부품이 선명하게 보여도 설계도에 적힌 위치를 그대로 쓰면 팔이 엉뚱한 곳으로 갈 수 있는 이유다. [보정 결과](https://arxiv.org/pdf/2612.29337v1#page=6)

ZED Mini 스테레오 카메라 두 대가 조립판을 본다. 손목 카메라는 1280 × 720 영상을 30 Hz로, 고정된 외부 카메라는 2208 × 1242 영상을 15 Hz로 보낸다. 두 카메라가 사진을 찍는 사이에도 팔은 움직인다. 마커가 손목 영상의 어느 픽셀에 맺힐지 계산할 때는 먼저 촬영 시각에 맞춰 관절각을 보간하고 영점 보정값을 더한다. 이어 로봇 베이스에서 그리퍼를 거쳐 카메라까지의 좌표 변환을 계산한다. 한 카메라에서 마커가 예상한 픽셀에 잘 맞는다는 사실만으로 공구와 구멍 사이의 실제 거리를 알 수는 없다. 그 거리는 별도로 확인해야 한다. [부록 E, 식 4–5](https://arxiv.org/pdf/2612.29337v1#page=20)

### 기어가 손가락 뒤로 사라진다면

ArUco 마커가 보이면 추적기는 마커의 ID와 네 모서리를 얻는다. 마커를 비스듬히 바라볼 때는 서로 다른 두 자세를 가정해도 모서리가 비슷한 위치에 맺힐 수 있다. 추적기는 두 자세에서 각각 부품 전체의 윤곽을 영상에 투영하고 실제 윤곽과 더 많이 겹치는 쪽을 고른다. 마커가 보이지 않으면 SAM 3가 부품 영역을 찾고 FoundationPose가 RGB-D 영상에서 자세를 추정할 수 있다. 트윈은 후보 자세마다 부품을 렌더링하고 깊이와 표면 법선이 스테레오 관측에 맞도록 위치와 방향을 조정한다. 손가락처럼 부품을 가리는 물체의 영향을 줄이기 위해 깊이 차이가 큰 픽셀은 계산에서 뺀다. [§III-B](https://arxiv.org/pdf/2612.29337v1#page=3)

기어가 안정적으로 잡히면 그리퍼 좌표계에서 기어의 상대 자세를 추적할 수 있다. 관측이 들어올 때마다 상대 자세를 조금씩 고치다가 관측과 예측이 계속 다르면 기어가 미끄러졌을 가능성이 있으므로 이 제약을 푼다. 이때 트윈에서 손목 카메라의 위치를 바꾸거나 잡은 부품을 돌려 가며 영상을 미리 만들어 볼 수 있다. 마커가 잘 보이는지 평가하고 카메라 브래킷까지 포함해 이동 경로에 충돌 여유가 있는지 확인한다. 이전에 추정한 자세를 그대로 쓰면 오차가 계속 남을 상황에서 새 관측을 얻는 방법이다. [§III-C](https://arxiv.org/pdf/2612.29337v1#page=3)

{% assign twin = page.figures[1] %}
{% include paper-figure.html figure=twin lang="ko" %}

### 한 장면을 관측한 뒤 모터에 명령을 보내기까지

저자들은 proximal policy optimization(PPO)으로 조작 policy를 학습했다. Policy에는 오차가 섞인 부품 자세를 주고, 학습 중 마찰과 모터 제어 이득, 토크 편향을 바꿨다. 실제 동작에 앞서 시뮬레이션으로 시험하는 과정을 논문은 preview라고 부른다. 작업 공간이 정지해 있을 때 약 1초간 관측을 모아 하나의 초기 상태를 만든다. 각 시뮬레이션은 이 상태에서 출발하며 자세 추정 오차만 따로 뽑는다. 팔이나 추적 중인 부품이 처음보다 6 mm 넘게 움직이면 실행을 보류한다. 이 검사는 움직이기 전에 이미 낡은 예측을 걸러 낸다. 손가락이 처음 닿은 뒤에야 트레이가 밀린다면 실행 직전 검사까지는 통과할 수 있다. [§III-C](https://arxiv.org/pdf/2612.29337v1#page=3) · [부록 H](https://arxiv.org/pdf/2612.29337v1#page=24)

그리퍼가 닫힐 때 일어나는 일을 계산하려고 MMP는 Bullet 4의 접촉 처리와 Tiny Differentiable Simulator의 다물체 동역학을 결합했다. 가까운 접촉점을 최대 네 개씩 묶은 단위를 contact manifold라고 한다. 짧은 시간 간격마다 projected Gauss–Seidel solver가 직전 충격량을 출발점으로 삼아 겹친 두 표면을 밀어내고, 겹침을 해소하기 위해 더한 속도를 다시 제거한다. 접선 방향 충격량은 마찰계수에 각 접촉점의 수직 충격량 합을 곱한 값을 반지름으로 하는 원판 안에 제한한다. 손가락이 더 세게 누르면 기어가 미끄러지기 전까지 더 큰 접선 방향 하중을 견딜 수 있다. 손가락 패드에 걸린 하중은 서로 연동된 관절을 통해 그리퍼 구동부까지 전달된다. [§IV, 식 1–2](https://arxiv.org/pdf/2612.29337v1#page=3) · [부록 A-B](https://arxiv.org/pdf/2612.29337v1#page=12)

실물에서는 policy가 40 ms마다 동작을 정한다. 호스트는 5 ms마다 여섯 관절에 명령을 보내며 각 구동기는 그사이에도 자체 임피던스 제어로 외란에 대응한다. 그리퍼에는 열림 폭과 힘을 따로 명령한다. 제어기는 모터 전류로 접촉력을 추정한다. 중력을 버티기 위해 필요한 관절 토크에서 전류로 환산한 토크를 뺀 뒤, 팔의 Jacobian을 통해 이 차이를 가장 잘 설명하는 3차원 힘을 구한다. 마찰이나 가속도, 들고 있는 물체의 질량 오차도 이 차이에 영향을 준다. [부록 E-B, 표 XV](https://arxiv.org/pdf/2612.29337v1#page=20)

### 실물로 보낸 동작은 어느 예측에서 나왔을까

저자들은 한 장면에서 기어를 얼마나 자주 들어 올릴 수 있는지 추정하려고 4,096번 시뮬레이션했다. 실물 팔에서 재생한 궤적은 앞서 별도로 실행한 시뮬레이션 여덟 개 중에서 하나를 골랐다. 제어기는 목표 힘을 25 N으로 제한하고 시뮬레이션의 관절 목표값을 보간해 절반 속도로 재생했다. 재생 중 카메라 영상은 목표값을 바꾸지 못하지만 관절 임피던스 제어는 계속 작동했다. 선택한 시뮬레이션에서처럼 그리퍼가 기어를 한 번 다시 잡은 뒤 들어 올렸다. 관절 추종 오차는 3도 이내였고 접촉력 추정치의 최댓값은 12.8 N이었다. [재생 방식](https://arxiv.org/pdf/2612.29337v1#page=20) · [기어 들어 올리기](https://arxiv.org/pdf/2612.29337v1#page=6)

다음 실물 시도에서는 policy가 실시간 자세 추정치를 받았다. 팔은 기어를 들어 올리기 전에 추정 힘이 한계값인 27 N에 이르러 멈췄다. 저자들이 카메라와 관절 상태, 전류 기록을 시뮬레이션과 같은 시각에 맞춰 대조해 보니 손목 카메라에 기어가 보인 것은 전체 policy step의 약 3분의 1뿐이었다. 두 카메라가 추정한 위치도 약 10 mm 달랐다. 학습 때는 고정해 둔 트레이가 실제로는 손가락이 닿자 밀렸다. 어느 하나만 달라져도 그리퍼가 닫히는 위치나 방식에 영향을 줄 수 있다. 한 번의 중단만으로 세 요인의 영향을 분리하기는 어렵다. [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

## 실행 조건과 결과

### 기어를 다룬 네 가지 실험

| 환경 | 실행 조건 | 결과 |
| --- | --- | --- |
| Piper 트윈에서 10 cm 들어 올리기 | 실물에서 얻은 한 초기 상태에 관측 오차를 4,096번 다르게 적용 | 모두 성공했다. 74%는 첫 파지에, 21%는 한 번 다시 잡은 뒤 성공했다. 시뮬레이션 안에서 걸린 시간의 중앙값은 2.6초였다. |
| 실물 Piper에서 궤적 한 번 재생 | 앞선 별도 예측 8개 중 하나를 0.5배속으로 재생하고 시각 피드백을 끔 | 한 번 다시 잡고 들어 올렸다. 추정한 최대 접촉력은 12.8 N이었다. |
| 실물 Piper에서 실시간으로 한 번 실행 | 움직이면서 부품 자세 추정치를 갱신 | 기어를 들기 전 27 N에서 멈췄다. |
| Piper 트윈에서 별도의 삽입 policy 실행 | 학습 시 고정구 위치를 ±2 mm 범위에서 바꿈 | 1,024회 중 1,023회 기어를 핀에 끼웠다. 시뮬레이션 안에서 걸린 시간의 중앙값은 3.0초였다. |

2.6초는 가상 공간에서 팔이 기어를 들어 올리는 데 걸린 시간이다. 저자들은 4,096개의 예측을 전부 계산하는 데 실제로 몇 초가 걸렸는지 이 실험에서 밝히지 않았다. ±2 mm는 학습 때 준 위치 변화이고 0.25 mm는 조립 후 남는 틈이다. 두 숫자만으로 팔이 스스로 보정할 수 있는 최대 초기 오차를 알 수는 없다. 저자들이 세운 목표는 폐루프 조립 성공률 80%다. 이를 평가하려면 실물에서 집기부터 끼우기까지 최소 20회 실행하고 보정, preview, 영상 비교의 효과를 따로 검증해야 한다고 밝혔다. [가설 H1](https://arxiv.org/pdf/2612.29337v1#page=2) · [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

힘 신호의 역할은 [FINEST가 실물 삽입에서 손목 힘 피드백을 비교한 방식](/paper/p/2612.04960/)과 함께 보면 분명해진다. FINEST에서는 부품을 이미 쥔 상태에서 손목으로 측정한 힘과 토크를 policy에 입력하는 조건과 빼는 조건을 비교한다. Piper는 먼저 부품을 찾아 집어야 하고, 전류로 추정한 힘은 제어기가 팔을 멈추는 판단에 쓰인다. 두 실험에서 확인할 수 있는 접촉 정보의 효과가 서로 다르다.

### 더 잘 보이는 각도를 찾는 데 얼마나 기다려야 할까

저자들은 시뮬레이션에서 파지한 부품을 3–8 mm 옮기고 4–12도 회전시키는 실험을 30회 했다. 위치 오차 2 mm와 회전 오차 3도 기준을 동시에 만족해야 자세를 정확히 복원한 것으로 판정했다. 잡을 때 추정한 상대 자세를 유지한 채 옮기면 두 오차의 중앙값이 각각 5.56 mm와 6.4도였다. 손가락이 부품의 75%를 가린 상태에서 두 카메라 영상에 부품 모델을 맞추자 오히려 21.9 mm와 10.8도로 커졌다. 두 조건 모두 허용 범위를 동시에 만족한 시도는 없었다. [§VII-A](https://arxiv.org/pdf/2612.29337v1#page=6)

부품을 보여 줄 자세 96개를 검토하고 잘 보이는 쪽으로 움직이자 중앙값이 1.08 mm와 2.81도로 줄었다. 두 중앙값 모두 허용 범위에 들었지만, 한 시도에서 두 기준을 함께 만족한 비율은 절반이었다. 관측 갱신 목표 시간은 33 ms인데 후보를 탐색하는 데만 1.47초가 걸렸다. 이 실험은 시뮬레이션에서 가려진 부품의 자세를 얼마나 잘 복원하는지 평가했다. 실물 기어를 집을 때 팔이 멈추기 전에 새 관측을 얻을 수 있을지는 여전히 남은 질문이다. [§VIII, 능동 관측](https://arxiv.org/pdf/2612.29337v1#page=9)

### 동작을 미리 시험하면 더 나은 명령을 고를 수 있을까

별도의 삽입 실험에서는 MMP와 MuJoCo Warp 양쪽에서 학습한 Piper policy의 가중치를 고정한다. Policy는 40 ms마다 팔과 그리퍼 명령을 출력한다. 정확한 초기 상태를 아는 planner가 팔의 여섯 축에 보낼 증분에 0.8, 1.0, 1.2 중 하나를 곱해 보고 한 에피소드 내내 같은 배율을 유지한다. 시뮬레이션에서 그리퍼 명령과 임피던스 이득은 그대로 두며, 목표 힘 제한은 50 N, 정지 기준은 65 N으로 통일했다. Policy에 전달하는 자세에는 여전히 오차가 있다. [부록 B-A](https://arxiv.org/pdf/2612.29337v1#page=13)

각 시작 상태에서 MMP가 세 배율에 같은 관측 오차 표본 여덟 개를 적용한다. 성공 횟수가 가장 많은 배율을 고르고 동률이면 안전 기준을 어긴 횟수가 적은 쪽을 택한다. 그래도 같으면 실패에 15초를 부과해 평균 시간이 짧은 쪽을 고른다. 여러 시작 상태의 예측을 합치면 부품마다 하나의 고정 배율을 고르는 더 간단한 방법도 쓸 수 있다. 저자들은 선택 결과를 저장한 뒤 시작 상태마다 오차를 새로 여덟 번 뽑아 배율끼리 짝을 맞춰 평가했다. 15초 안에 안전 기준을 지키면서 모든 조립 기준점을 목표에서 1 mm 이내로 옮기면 성공이다. [표 V](https://arxiv.org/pdf/2612.29337v1#page=13)

| 부품과 평가 엔진 | 고정 0.8 | 기본 1.0 | 고정 1.2 | 시작 상태별 선택 |
| --- | ---: | ---: | ---: | ---: |
| 기어, MMP, 118 × 8회 | 941 | 944 | 944 | 944 |
| 기어, MuJoCo Warp, 118 × 8회 | 925 | 916 | 923 | 927 |
| 직사각형 peg, MMP, 124 × 8회 | 985 | 981 | 979 | 985 |
| 직사각형 peg, MuJoCo Warp, 124 × 8회 | 495 | 519 | 549 | 522 |

직사각형 peg를 MMP에서 평가하면 시작 상태마다 배율을 고른 경우와 0.8로 고정한 경우 모두 992회 중 985회 성공했다. 기본 PPO보다 네 번 더 성공해 차이는 0.40%p였고, 시작 상태별로 짝지어 구한 bootstrap 95% 신뢰구간은 −0.20~1.11%p였다. MuJoCo Warp에서는 같은 고정 배율 0.8이 최하위였고 1.2가 가장 좋았다. 시작 상태별 선택은 여기서 기본 배율보다 세 번 더 성공했지만 1.2로 고정했을 때보다 27회 덜 성공했다. 어떤 고정 배율을 비교 대상으로 삼고 어느 엔진에서 평가하느냐에 따라 선택의 가치가 달라진다. [표 V와 결과 해석](https://arxiv.org/pdf/2612.29337v1#page=13)

기어는 MMP에서 이미 기본 배율로 944회 모두 성공했다. Warp에서 시작 상태별로 고르면 기본값보다 11회, 전체 예측을 모아 고른 1.2보다 네 번 더 성공했다. 한 상태에서 24번만 시험해도 결정을 내리는 데 상당한 시간이 든다. RTX 5090 한 장에서 시작 상태 열 개를 대상으로 측정한 시간의 중앙값은 기어 2.75초, peg 2.54초였다. 현재 Python planner는 동작 전에 배율을 고를 수 있다. 40 ms마다 새로 결정하기에는 시간이 부족하다. [부록 B-A, 소요 시간](https://arxiv.org/pdf/2612.29337v1#page=13)

### 녹색으로 표시된 성공 장면이 접촉 검사를 통과하지 못한 이유

직사각형 peg를 다룬 또 다른 예에서는 초기 충돌 검사에서 실물에 없는 소켓이 시뮬레이션에 들어간 사실을 발견했다. 이 소켓은 시작부터 peg와 7.67 mm 겹쳐 있었다. 저자들은 그때 만든 시뮬레이션 묶음을 폐기하고 소켓을 지운 뒤 수정한 초기 상태 하나에서 2,304회 시도했다. 녹화한 영상은 시작 장면을 만드는 데 썼다. 이후 25 Hz로 실행되는 policy에는 가상 추적기가 관측값을 제공했다. [부록 F](https://arxiv.org/pdf/2612.29337v1#page=21)

Peg를 들어 올린 2,292회 중 소켓에 안착시키고 그리퍼를 열어 55 mm 이상 물러나는 단계까지 모두 통과한 경우는 145회였다. 387번 rollout에서는 peg를 입구 가장자리에 내려놓고 다시 잡았다가 그리퍼가 벌어질 때 끝까지 끼웠다. 마지막 1초 동안 두 기준점의 오차는 최대 0.31 mm였다. 그러나 25 Hz로 형상을 따로 검사해 보니 peg와 소켓은 최대 0.021 mm 겹쳤고 손가락과 peg는 최대 3.68 mm 겹쳤다. 완료 판정을 받은 시도 중 검사한 모든 쌍에서 겹침이 1 mm 이내인 경우는 일곱 번뿐이었다. 작업자는 이 장면을 시각화에만 썼고 실물 팔에 집기 명령을 보내지 않았다. [부록 F-C](https://arxiv.org/pdf/2612.29337v1#page=21)

{% assign peg = page.figures[2] %}
{% include paper-figure.html figure=peg lang="ko" %}

### 훈련 속도 향상 중 물리 계산이 기여한 몫은 얼마일까

MMP는 아직 떨어져 있는 두 표면이라도 다음 계산 시점까지 서로 통과할 수 있다면 접촉 제약을 미리 만든다. 그래도 회전 중인 접시 테두리가 옆 표면을 가로지를 수 있다. 이를 막기 위해 미끄러짐과 회전은 유지하면서 경계면을 넘은 강체를 원래 쪽으로 옮기는 보정을 추가했다. 관절로 연결된 링크는 이 보정에서 제외했다. 61초 분량의 접시 움직임을 재생했을 때 보정을 끄면 접시끼리 최대 134.3 mm 겹쳤다. 접촉을 미리 고려하고 보정까지 적용하면 0.0204 mm로 줄었지만 목표인 0.0200 mm를 조금 넘었다. 한 step에 걸린 시간의 중앙값은 1.05 ms에서 1.26 ms로 늘었다. [§IV-C](https://arxiv.org/pdf/2612.29337v1#page=4) · [§VII-C](https://arxiv.org/pdf/2612.29337v1#page=7) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

더 다양한 조립 조건을 확인할 때는 공개된 AssembleNIST의 Franka policy를 추가 학습 없이 사용했다. 엔진마다 20개 과제를 과제당 32회씩 다섯 seed로 실행했다. 안전 기준을 지키며 15초 안에 조립하면 성공이다. RTX 5090 한 장에서 MMP 자체 접촉 모델은 82초에 성공률 96.0%, MuJoCo Warp는 252초에 95.5%를 기록했다. 원래 학습에 사용한 CPU MuJoCo는 16개 스레드로 58분이 걸렸고 성공률은 98.9%였다. 같은 policy를 써도 가장 빨리 평가한 엔진과 성공률이 가장 높게 나온 엔진이 달랐다. [표 II](https://arxiv.org/pdf/2612.29337v1#page=7)

로봇 기종이 정해지면 MMP는 관절 종류와 연결 구조를 미리 반영해 동역학 코드를 컴파일할 수 있다. 매번 달라지는 접촉 수는 GPU에 두고 시뮬레이션과 과제 처리, PPO 업데이트를 하나의 CUDA graph에 담는다. Isaac Lab의 Unitree Go2 평지 속도 추종 과제에서 컴파일한 모델은 발과 지면의 접촉을 구 네 개로 계산했다. RTX 5090 한 장, 환경 4,096개, 업데이트 500회 조건에서 PyTorch PPO를 유지하고 MuJoCo Warp에서 컴파일한 MMP로 바꾸자 훈련 시간이 89초에서 30.4초로 줄었다. 학습기까지 CUDA/CUTLASS로 교체하자 5.93초가 됐다. 논문의 15배 가속에는 이 두 변화가 모두 포함된다. [표 III](https://arxiv.org/pdf/2612.29337v1#page=9) · [부록 G](https://arxiv.org/pdf/2612.29337v1#page=22)

{% assign go2 = page.figures[3] %}
{% include paper-figure.html figure=go2 lang="ko" %}

### 학습 도중 접촉 계산을 점점 정밀하게 바꾸면 어떨까

학습 초기에 접촉 계산을 단순화하고 나중에 정밀도를 높이는 방법을 저자들은 physics curriculum이라고 부른다. MicroDuck 보행에서는 발밑에 둔 구를 볼록한 발바닥 모형으로 바꾼 뒤 solver까지 교체했다. 바꿀 때마다 policy와 optimizer, 진행 중인 rollout의 상태, 정규화 통계를 유지했다. 훈련 seed 한 개로 5,000회 업데이트했을 때 최종 물리 모델을 처음부터 쓴 경우에 비해 훈련 루프가 240.48초에서 155.38초로 짧아졌다. CPU MuJoCo에서 일정한 명령을 따라갈 때는 오차가 줄었고, MuJoCo Warp에서 명령을 바꾸고 로봇을 밀었을 때는 오히려 오차가 커졌다. [표 VIII](https://arxiv.org/pdf/2612.29337v1#page=14)

손에서도 비슷한 문제가 생긴다. Wuji Hand 2 모형 16,384개로 큐브를 돌리는 실험에서 손의 각 볼록 형상과 큐브 사이에 허용한 접촉점 수는 처음 500회 업데이트 동안 한 개, 다음 2,500회 동안 두 개, 마지막 2,000회 동안 네 개였다. 한 점만 쓰는 첫 단계에서는 비틀림에 저항하는 충격량 항이 빠진다. 처음부터 네 점을 썼을 때보다 훈련 시간이 1,450.8초에서 1,289.6초로 줄었다. 네 점 모델에서 같은 초기 조건으로 첫 에피소드 49,152개를 평가했을 때 평균 목표 달성 횟수는 양쪽 다 22.79회였지만 큐브를 떨어뜨린 비율은 5.36%에서 6.42%로 늘었다. 조건마다 훈련 seed가 하나였고 사용한 RTX 5090 카드도 달랐다. 평가 에피소드 수를 늘려도 다시 학습했을 때 생길 편차까지 알 수는 없다. [부록 G-E, 표 XVI](https://arxiv.org/pdf/2612.29337v1#page=23)

실행 중에는 학습한 모델과 접촉 solver를 오가는 방법도 시험했다. 기계식 시계에서 신경망은 1/60초 뒤의 상태를 예측한다. 누군가 진자를 잡으면 solver가 계산을 이어받는다. 이후 신경망을 복사해 나란히 돌리고 진자 한 주기에 걸쳐 측정한 두 예측의 평균제곱근 오차가 허용 범위 안에 들어야 신경망에 다시 계산을 맡긴다. 세게 당겨 톱니가 건너뛴 일부 사례에서는 solver가 계속 계산했다. 보고된 239배 가속은 시계 1,024개를 외란 없이 돌렸을 때의 값이다. 로봇 조작을 미리 시험하면서 solver로 넘어갔다 돌아오는 비용까지 포함한 속도는 아직 확인하지 못했다. [§VI](https://arxiv.org/pdf/2612.29337v1#page=5) · [§VII-E](https://arxiv.org/pdf/2612.29337v1#page=8) · [§VIII](https://arxiv.org/pdf/2612.29337v1#page=9)

## 추가 분석

파지 실패를 진단할 때 이 트윈에서 특히 유용한 것은 카메라와 팔, 시뮬레이션 속 부품의 움직임이 처음 어긋난 시점을 찾을 수 있도록 기록의 시간을 맞춰 둔 점이다. Policy를 바꾸기 전에 어느 관측부터 다시 확인할지 정할 수 있다.

**한계(저자).** 트레이를 고정한 채 시각 관측 오차만 바꿔서는 아무리 많이 예측해도 손가락이 트레이를 밀었을 때의 영향을 확인할 수 없다. [부록 H](https://arxiv.org/pdf/2612.29337v1#page=24)

**확인 제안.** 제어 이득과 힘 제한을 맞춘 실물 반복 실험에서 트레이를 고정한 트윈과 움직일 수 있게 한 트윈이 실물의 접촉력 추정치가 한계에 이르기 전에 정지를 얼마나 잘 예측하는지 비교하고, 기어를 잘 들어 올린 시도에서 잘못 경고한 횟수도 함께 세면 좋겠다.

### 관련 논문

- [AP-SysID가 물체의 움직임에서 마찰과 질량중심을 추정하는 방법](/paper/p/2612.07122/)
- [6D 힘과 토크로 휴머노이드와 운반 물체의 운동을 연결하는 방법](/paper/p/2612.07233/)
