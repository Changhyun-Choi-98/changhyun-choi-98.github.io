---
layout: paper-brief
nav_exclude: true
section: paper
title: "MorphMPC: Morphology-Aware Dexterity Transfer Across Embodiments via Differentiable Contact Model Predictive Control"
description: "MorphMPC uses contact-aware planning to map human demonstrations to robot hands with fewer fingers. A real LEAP Hand succeeded in 33 of 40 trials versus 19 for SPIDER."
paper_id: arxiv:2612.07741
permalink: /paper/p/2612.07741/
comment_id: paper-2612.07741
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Chenchang Li, Wanxin Jin, Haoyong Yu]
affiliations: [National University of Singapore, Arizona State University]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07741v1
aliases: [MorphMPC]
resource_links: []
summary: "MorphMPC transfers a human demonstration to robot hands with fewer fingers by choosing which human fingertip each robot contact site follows from closed-loop rollouts of a gradient-based contact-implicit MPC, with no learned policy. In MuJoCo the chosen assignment reached 91.67% (three fingers) and 83.33% (two fingers) success against 81.33% and 75.00% for a fixed one, and on a real LEAP Hand it succeeded in 33 of 40 trials against 19 of 40 for SPIDER."
summary_ko: "MorphMPC는 사람 demonstration을 손가락 수가 적은 로봇 손으로 옮길 때, 로봇 contact site가 어느 사람 fingertip을 따라갈지를 gradient 기반 contact-implicit MPC의 closed-loop rollout 결과로 고른다. 학습한 policy는 없다. MuJoCo에서 고른 assignment의 success rate는 3-finger 91.67%, 2-finger 83.33%로 고정 assignment(81.33%, 75.00%)보다 높았고, real LEAP Hand에서는 40 trial 중 33회 성공해 SPIDER(19회)보다 높았다."
paper_format: method
paper_tags: [domain.robotics, domain.control-theory, domain.optimization, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.controller, transfer.cross-embodiment-transfer, datasource.human-demonstrations, goal.success-improvement, goal.compute-efficiency]
featured_tags: [control.mpc, transfer.cross-embodiment-transfer, eefmodel.leap-hand, trainstage.training-free, metric.real-robot-success-rate]
conditions:
  - label: "MorphMPC · contact assignment chosen from closed-loop rollouts of a gradient-based contact-implicit MPC · no learned policy"
    source: "Sections IV–V, Eqs. 13 and 31–37, Algorithm 1"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, control.position-control, execution.closed-loop, execution.receding-horizon, role.controller, action.joint-position, action.cartesian-pose, frame.object-frame, evalcoverage.multi-embodiment-evaluation]
  - label: "MuJoCo · 4-finger LEAP Hand · 12 tasks × 50 trials · MorphMPC Fixed and H-adapt 100.00%"
    source: "Table I and Section VI"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, task.grasping, object.rigid-object, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.standard-deviation]
  - label: "MuJoCo · 4-finger LEAP Hand · SPIDER sampling-based optimization 63.00%"
    source: "Table I and Section VI-C"
    tags: [methodrole.baseline, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, metric.sample-count, statistics.paired-trials]
  - label: "MuJoCo · 4-finger LEAP Hand · OmniRetarget with one RL policy per task 91.67% · 4095.12 s with training"
    source: "Table I and Sections VI-B and VI-D"
    tags: [methodrole.baseline, learning.online-rl, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.training-time, metric.sample-count, statistics.paired-trials]
  - label: "MuJoCo · 4-finger LEAP Hand · kinematic retargeting · KMR 58.33%, RangedIK 33.67%"
    source: "Table I"
    tags: [methodrole.baseline, trainstage.training-free, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, metric.success-rate, metric.pose-error, statistics.paired-trials]
  - label: "MuJoCo · 3-finger LEAP Hand · 12 tasks × 50 trials · MorphMPC HR-adapt 91.67%"
    source: "Tables II and III"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.three-finger, task.grasping, object.rigid-object, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.standard-deviation]
  - label: "MuJoCo · 2-finger LEAP Hand · 12 tasks × 50 trials · MorphMPC HR-adapt 83.33%"
    source: "Tables II and III"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eef.dexterous-hand, eefmodel.leap-hand, morphology.two-finger, task.grasping, object.rigid-object, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.standard-deviation]
  - label: "MuJoCo · Robotiq parallel-jaw gripper · 12 tasks × 50 trials · MorphMPC H-adapt 91.67%"
    source: "Tables II and III"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eef.parallel-gripper, morphology.two-finger, task.grasping, object.rigid-object, action.gripper-command, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.standard-deviation]
  - label: "MuJoCo · fixed anatomical assignment (MorphMPC Fixed) · 3-finger 81.33%, 2-finger 75.00%, Robotiq 83.33%"
    source: "Table III"
    tags: [methodrole.ablation, probe.controlled-ablation, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, eef.parallel-gripper, morphology.three-finger, morphology.two-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "MuJoCo · human-fingertip selection only (MorphMPC H-adapt) · 3-finger 82.17%, 2-finger 75.00%"
    source: "Table III"
    tags: [methodrole.ablation, probe.controlled-ablation, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, morphology.three-finger, morphology.two-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error]
  - label: "MuJoCo · 3-finger, 2-finger and Robotiq · SPIDER 66.50%, 68.00%, 56.00%"
    source: "Table III"
    tags: [methodrole.baseline, trainstage.training-free, control.mpc, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, eef.parallel-gripper, morphology.three-finger, morphology.two-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency]
  - label: "MuJoCo · 3-finger, 2-finger and Robotiq · OmniRetarget RL policies 75.00%, 74.60%, 85.17%"
    source: "Table III"
    tags: [methodrole.baseline, learning.online-rl, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, eefmodel.leap-hand, eef.parallel-gripper, morphology.three-finger, morphology.two-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.training-time]
  - label: "Computation per trajectory under a given assignment · MorphMPC 34.05–52.60 s vs OmniRetarget 3644.77–4095.12 s with policy training"
    source: "Tables I and III, Sections VI-D and VII"
    tags: [evalenv.simulation, sim.mujoco, metric.latency, metric.training-time]
  - label: "Real robot · 6-DoF arm, 4-finger LEAP Hand, AprilTag object pose · 4 tasks × 5 trials · MorphMPC 18/20"
    source: "Table IV and Section VIII"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, control.position-control, execution.closed-loop, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, task.grasping, object.rigid-object, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, statistics.standard-deviation]
    sensors: &real_feedback
      - [modality.rgb, cameraview.external-camera, use.controller-feedback, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Real robot · 2-finger LEAP Hand configuration, assignment selected in simulation · 4 tasks × 5 trials · MorphMPC 15/20"
    source: "Table IV and Section VIII-B"
    tags: [methodrole.proposed-method, trainstage.training-free, control.mpc, control.position-control, execution.closed-loop, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, eefmodel.leap-hand, morphology.two-finger, task.grasping, object.rigid-object, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.standard-deviation]
    sensors: *real_feedback
  - label: "Real robot · SPIDER re-optimized at every control step · 4-finger 11/20, 2-finger 8/20"
    source: "Table IV"
    tags: [methodrole.baseline, trainstage.training-free, control.mpc, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, eefmodel.leap-hand, morphology.four-finger, morphology.two-finger, protocol.closed-loop-rollout, metric.success-rate, metric.pose-error, metric.latency]
    sensors: *real_feedback
figures:
  - image: /paper/p/2612.07741/images/morphmpc-bilevel-framework.png
    alt:
      en: "Two-panel diagram. The top panel shows a human demonstration of a wineglass with fingertip positions, object mesh and object pose, several candidate mappings from human fingertips to robot fingers, and the selected mapping. The bottom panel shows differentiable rollouts over horizon H, the contact-implicit MPC optimization, and the first control applied with state feedback."
      ko: "두 panel로 된 구조도. 위 panel에는 wineglass를 쥔 사람 demonstration의 fingertip position·object mesh·object pose, 사람 fingertip과 로봇 손가락을 잇는 후보 assignment 여러 개, 선택된 assignment가 있다. 아래 panel에는 horizon H에 걸친 differentiable rollout, contact-implicit MPC 최적화, 첫 control 적용과 state feedback이 있다."
    caption:
      en: "Follow the two thick blue arrows between the panels. The outer level (a) hands one candidate assignment π down, and the inner level (b) returns the closed-loop rollout that (a) scores. Inside (b), the arrow along the bottom is the loop repeated at every control step: optimize over horizon H, apply only the first control, read the state again."
      ko: "두 panel 사이의 굵은 파란 화살표 두 개를 따라가면 된다. Outer level (a)가 후보 assignment π 하나를 내려보내면 inner level (b)가 closed-loop rollout을 돌려주고, (a)가 그 rollout에 score를 매긴다. (b) 맨 아래 화살표는 control step마다 반복하는 loop다. Horizon H에 대해 최적화하고, 첫 control만 적용한 뒤, state를 다시 읽는다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07741v1#page=6
  - image: /paper/p/2612.07741/images/morphmpc-assignment-strategies.png
    alt:
      en: "A human hand with five colored fingertips beside three renderings of a LEAP Hand with three active fingers holding a bottle, labeled Fixed, H-adapt and HR-adapt. Colored dots mark the active robot fingertips and a cross marks the inactive finger."
      ko: "Fingertip 다섯 개를 색으로 표시한 사람 손과, 손가락 세 개만 쓰는 LEAP Hand가 병을 쥔 rendering 세 장(Fixed, H-adapt, HR-adapt). 색 점은 active 로봇 fingertip, X 표시는 inactive 손가락이다."
    caption:
      en: "Colors show which human fingertip each robot fingertip follows, and the cross marks the robot finger that is switched off. Fixed keeps the anatomical thumb, index and middle mapping. H-adapt keeps the same three robot fingers but changes which human fingertips they follow. HR-adapt also changes which robot finger is switched off. These are the three MorphMPC rows compared in Table III."
      ko: "색은 각 로봇 fingertip이 따라가는 사람 fingertip을, X 표시는 꺼 둔 로봇 손가락을 나타낸다. Fixed는 thumb·index·middle의 해부학적 대응을 그대로 쓴다. H-adapt는 같은 로봇 손가락 세 개를 쓰되 따라갈 사람 fingertip을 바꾼다. HR-adapt는 어느 로봇 손가락을 끌지도 바꾼다. Table III에서 비교하는 MorphMPC의 세 행이 이 세 가지다."
    locator: Fig. 7
    source: https://arxiv.org/pdf/2612.07741v1#page=10
---

## At a Glance

- **Problem.** Pipelines that retarget a human demonstration to a robot hand usually fix which human fingertip each robot finger follows, by anatomy or by hand, and then optimize only the motion. A hand with fewer fingers may need a different mapping to move the object the same way, and RL-based transfer may need additional training for each new task or embodiment.
- **Contribution.** MorphMPC makes that mapping, the *contact assignment*, a choice per demonstration and embodiment, and runs the chosen assignment with one model predictive controller (MPC) in simulation and on hardware. It trains no policy.
- **Novelty.** The problem is bilevel. The outer level runs every candidate assignment through a full closed-loop MPC rollout and keeps the one with the best object-tracking and contact-maintenance score. The inner level optimizes position commands by differentiating through a smoothed contact model whose contact set is frozen within each solve.
- **Evidence.** In MuJoCo, over 12 tasks × 50 trials, the selected assignment raised success rate over a fixed anatomical one from 81.33% to 91.67% with three LEAP Hand fingers, from 75.00% to 83.33% with two, and from 83.33% to 91.67% on a Robotiq gripper. With four fingers both reached 100%. On a real LEAP Hand, MorphMPC succeeded in 33/40 trials and SPIDER in 19/40.
- **Limitation.** The "approximately 85×" speedup divides an RL pipeline's time, policy training included, by MorphMPC's solve time for one rollout after the assignment is already chosen. The time to evaluate the 5–60 candidates is not reported. The method needs an object mesh and AprilTag pose tracking, and the hardware comparison has five trials per condition against SPIDER only.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

MorphMPC has no neural network and no training stage, so nothing differs between training and deployment. One human demonstration defines one task. An offline search picks the contact assignment, and the same optimizer then computes every command online. The optimizer is an MPC: at every control step it re-solves a short-horizon problem from the latest state and executes only the first command. It is *contact-implicit*, which means the optimizer is not told when contacts are made or broken. The contact model inside the prediction decides the contact forces. The steps below follow a wineglass demonstration, the example drawn in Fig. 3, onto the two-finger LEAP Hand configuration. A wineglass with two fingers is also one of the hardware conditions. [Sections IV–V](https://arxiv.org/pdf/2612.07741v1#page=4)

**What goes in and what comes out.**

| Quantity | Content | Where it comes from |
| --- | --- | --- |
| Demonstration D | For each frame k = 0…K−1, the object pose in SE(3) and the 3-D positions of the five human fingertips, plus one object mesh shared by all frames. No force or tactile signal. | Recordings selected from the hand–object datasets OakInk and HOT3D at 30 Hz, resampled to the control time grid. Fingertips are fixed vertex indices of MANO, a parametric hand mesh. |
| Robot model | A dynamics model and a list of candidate contact sites. The sites are fingertips. The palm is left out of the assignment but may still touch the object. | Required for each embodiment: a robot-specific dynamics model and contact-site definitions. |
| State x_k | Configuration and velocity of the robot and the object, in a common frame aligned with the demonstration. | The MuJoCo state in simulation. On hardware, the object pose from AprilTag fiducial markers, the arm flange pose, and finger joint positions and velocities. |
| Command u_k | Normalized position-actuator targets in [−1, 1]: six palm-pose inputs and four joints per active finger. 22-D with four fingers, 18-D with three, 14-D with two. The Robotiq gripper uses 7-D, six pose inputs and one coupled jaw opening. | Each MPC solve returns H = 6 commands. Only the first is executed. |

1. **Turn the demonstration into object-relative targets (offline).** Each fingertip position is rewritten in the object frame. A fingertip within 0.02 m of the mesh is projected onto the nearest surface point. A fingertip closer than 0.02 m is also labeled as in contact for that frame, so contact is inferred from distance alone. The object is approximated by a primitive such as a cylinder or box whose signed distance function (SDF, the distance to the surface, negative inside) has a closed form. The primitive is shrunk slightly so that its surface lies just inside the mesh. [Eq. 16](https://arxiv.org/pdf/2612.07741v1#page=4) · [Eqs. 17–18, 23, 26](https://arxiv.org/pdf/2612.07741v1#page=5)
2. **List the candidate assignments.** An assignment π maps a subset of the human fingertips one-to-one onto robot contact sites. *Fixed* is the anatomical mapping with no search. *H-adapt* keeps the active robot fingers and chooses which human fingertips they follow. *HR-adapt* also chooses which robot fingers are active. The candidate sets hold 5 assignments for the four-finger LEAP Hand, 10 for the Robotiq gripper, 10 or 40 for three fingers and 10 or 60 for two fingers (H-adapt or HR-adapt). The paper describes the enumeration rule only as morphological constraints. The counts equal the C(5, n) ways to pick n human fingertips, multiplied by the C(4, n) ways to pick robot fingers for HR-adapt (my arithmetic). For the two-finger wineglass case that is 10 or 60 rollouts to compare. [Table II](https://arxiv.org/pdf/2612.07741v1#page=11)
3. **Place the robot at the first frame.** The LEAP Hand is a four-finger robot hand with 16 finger joints, and in simulation its palm has six actuated DoFs of its own. Kinematic retargeting adapted from AnyTeleop sets the initial hand configuration by minimizing fingertip position error under joint limits. Kinematic retargeting is used only here. No retargeted joint trajectory is tracked afterwards. [Section V-B](https://arxiv.org/pdf/2612.07741v1#page=6)
4. **Solve one MPC problem at control step k.** The controller reads x_k and runs collision detection once. For each contact row it stores the Jacobian, the signed distance minus a margin, and a mass coefficient, and keeps them fixed over the horizon and over all optimizer iterations of this solve. No new contact can therefore appear inside a solve. The contact set is rebuilt at the next step. The model is then rolled forward H = 6 steps. Each step predicts the velocity without contact, computes every contact force coefficient in closed form as a SoftPlus (a smooth version of max(0, ·)) of a spring–damper response to the predicted penetration, corrects the velocity, and integrates with semi-implicit Euler. This *complementarity-free* model comes from the co-author's earlier work. It has no inner contact solver, so automatic differentiation gives the gradient of the cost with respect to all H commands. For the two-finger hand that is 6 × 14 = 84 numbers per solve. [Eqs. 1–7](https://arxiv.org/pdf/2612.07741v1#page=3) · [Algorithm 1 and Eq. 36](https://arxiv.org/pdf/2612.07741v1#page=7)

   | Cost term | What it penalizes | Constants |
   | --- | --- | --- |
   | J_obj | Squared position error of the predicted object plus a quaternion orientation error, against demonstration frame k+τ. | None given. |
   | J_con | Huber distance between each assigned robot site and its fingertip target. The target is the object-frame point from step 1 carried by the *predicted* object pose, so it moves with the object when the object leaves the demonstrated path. | Huber threshold 0.02 m. |
   | J_SDF | Distance of each assigned site from the primitive's surface beyond a thin band, counted only in frames where the demonstration is in contact. | Band 0.003 m, SoftPlus sharpness 30. |
   | J_ctrl | Command magnitude and the change between consecutive commands. | None given. |
   | J_term | Object pose error at the end of the horizon. | None given. |

   Commands start at zero for k = 0 and from the previous solution shifted by one step afterwards. Adam with an initial learning rate of 5 × 10⁻³, global-norm gradient clipping and clipping of commands to [−1, 1] runs for at most 40 iterations. The SoftPlus sharpness of the contact force rises linearly from 6 to 10 over the iteration budget and restarts at each control step. After each batch of iterations the cost is re-evaluated at the final sharpness. A batch that does not lower it is rejected and ends the solve. After at least 20 iterations the solve also stops when the relative cost improvement or the change in the first command stays below a threshold for two consecutive evaluations. The weights of the five cost terms, the batch size, the stopping thresholds, the clipping norm, the model time step, the contact gains and the friction coefficients are not specified in the paper. [Eq. 31](https://arxiv.org/pdf/2612.07741v1#page=5) · [Section VI-C](https://arxiv.org/pdf/2612.07741v1#page=9)
5. **Score each candidate and keep one (outer level).** For every candidate, step 4 is repeated over all K frames from the same initial state with the same settings. The executed trajectory receives S(π) = S_obj + S_con. S_obj is the rollout mean of the same object position and orientation error terms as J_obj, computed on the executed object pose. S_con is a penalty averaged over frames and assigned fingertips that is nonzero only where the demonstration is in contact and that approaches 1 when the assigned robot site is farther than 0.02 m from the primitive's surface. The assignment with the lowest S is kept for all later executions and never switched during a rollout. The sharpness of the sigmoid inside S_con is not specified. [Eqs. 32–35](https://arxiv.org/pdf/2612.07741v1#page=6)
6. **Execute in simulation.** MuJoCo supplies x_k, applies the first command and advances with its own contact dynamics. The controller's prediction model and the execution model therefore differ even in simulation. Each control step consumes one demonstration frame, and the rollout ends when the K frames are used. The control rate and simulation step are not specified. Dividing the reported 46.28 s per trajectory by 0.58 s per solve gives about 80 solves per trajectory (my arithmetic). [Section V-D](https://arxiv.org/pdf/2612.07741v1#page=8)
7. **Execute on the real robot.** The platform is a 6-DoF arm (model not specified) with a LEAP Hand on its flange, thin silicone pads on the fingertips, and one external ZED 2i camera that streams rectified 720p images at 30 Hz. The object pose comes from AprilTags fixed to the object through calibrated tag-to-CAD transforms, and object velocity is a finite difference of successive valid poses. A pose is discarded when tag detection fails, the reprojection RMS error exceeds 2 px, the pose is ambiguous, or the measurement is older than 250 ms. The controller waits until a valid pose is available. The optimized palm target is converted to a flange target and then to arm joint targets by inverse kinematics, and finger targets are mapped to motor coordinates. Arm motion, finger-joint increments and absolute joint positions are bounded before they are sent. Within one control step the arm moves first, the fingers move after the arm motion is confirmed, and the next measurement starts the next solve. The solver settings are the same as in simulation and run on a laptop with an RTX 4060 GPU. The two-finger runs use the assignment selected in simulation, so the outer search is not run on the robot. For some tasks the demonstration is uniformly downsampled. The paper does not say which tasks or by how much. [Section VIII-A and B](https://arxiv.org/pdf/2612.07741v1#page=12)

The paper describes no recovery behavior other than replanning at every step. There is no regrasp and no change of assignment during a rollout, and operator intervention is not mentioned. On hardware only the solve time is reported. The full control interval, which adds sensing, communication and robot motion, is not. Whether the two-finger hardware assignment came from H-adapt or HR-adapt is not specified. For the wineglass with two fingers, this loop succeeded in 4/5 hardware trials, as the Evidence section shows. [Section IX-C](https://arxiv.org/pdf/2612.07741v1#page=14)

## Evidence

**Simulation protocol.** The 12 MuJoCo tasks are built from 12 human demonstrations of lifting and reorientation selected from OakInk and HOT3D. They are the authors' own task suite. Every method runs 50 trials per task on a single NVIDIA A100. Initial robot and object states and simulation dynamics parameters are matched across methods for each trial. How the 50 trials differ from one another is not specified. A trial succeeds when the manipulation is completed, task-relevant contacts are maintained and predefined task-specific conditions hold. The thresholds of those conditions are not given. [Section VI](https://arxiv.org/pdf/2612.07741v1#page=8) · [Section VI-D](https://arxiv.org/pdf/2612.07741v1#page=9)

**Baselines.** RangedIK tracks fingertips with inverse kinematics. KMR is contact-aware kinematic retargeting. SPIDER is a sampling-based physics optimizer that needs no training, run with its official defaults of 16 iterations × 1,024 candidate control sequences per MPC step. OmniRetarget retargets with interaction meshes and then trains an RL policy. The authors adapted it to hand manipulation, trained one policy per task, and call it an RL-based reference, not a direct baseline. On the four-finger hand all four use fixed thumb, index, middle and ring correspondences, and on the other embodiments SPIDER and OmniRetarget keep their default configurations. [Section VI-B and C](https://arxiv.org/pdf/2612.07741v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

Each cell below gives success rate over 12 tasks × 50 trials, then total computation time per trajectory.

| Simulated embodiment | MorphMPC | SPIDER | OmniRetarget (RL) |
| --- | --- | --- | --- |
| **4-finger LEAP Hand**, 22-D command | H-adapt **100.00%** · 46.28 s. Fixed 100.00% · 46.55 s. | 63.00% · 111.66 s | 91.67% · 4095.12 s |
| **3-finger LEAP Hand**, 18-D | HR-adapt **91.67%** · 52.60 s. H-adapt 82.17% · 49.38 s. Fixed 81.33% · 48.14 s. | 66.50% · 119.07 s | 75.00% · 3992.98 s |
| **2-finger LEAP Hand**, 14-D | HR-adapt **83.33%** · 52.29 s. H-adapt 75.00% · 48.46 s. Fixed 75.00% · 47.29 s. | 68.00% · 118.67 s | 74.60% · 3926.51 s |
| **Robotiq gripper**, 7-D | H-adapt **91.67%** · 34.05 s. Fixed 83.33% · 37.48 s. | 56.00% · 116.65 s | 85.17% · 3644.77 s |

The four-finger row is from [Table I](https://arxiv.org/pdf/2612.07741v1#page=9), where the kinematic baselines KMR and RangedIK reached 58.33% and 33.67%. The other rows are from [Table III](https://arxiv.org/pdf/2612.07741v1#page=12).

Success rate and tracking error rank the methods differently. With four fingers OmniRetarget has the lowest mean object position error, 2.37 cm against 6.38 cm for MorphMPC (H-adapt), and a lower success rate. SPIDER's 6.06 cm is close to MorphMPC's 6.38 cm, while its success rate is 63.00% against 100.00%. [Table I](https://arxiv.org/pdf/2612.07741v1#page=9)

**What the 85× compares.** The time column is defined per method. For MorphMPC it is the sum of the MPC solve times over one closed-loop rollout, "under a given contact assignment". For SPIDER it is the sum of its optimization calls, which in simulation happen only at selected control steps. For OmniRetarget it includes training the task-specific RL policy, about 10⁸ environment steps on the four-finger hand. The paper reports ratios of 75.9× with three fingers (3992.98 s / 52.60 s), 75.1× with two (3926.51 s / 52.29 s) and 107.0× on the Robotiq gripper (3644.77 s / 34.05 s). The abstract's "approximately 85×" is not derived in the text. The conclusion attributes it to these three experiments, and the three ratios average 86.0× (my arithmetic). The figure therefore compares a pipeline that ends with a trained policy against a controller that has already been given its assignment. It leaves out the outer search, and MorphMPC pays its solve time again on every execution. The authors note that a trained policy may have lower inference latency when the same task is repeated. Against SPIDER, which also needs no training, the total-time ratio is 2.3× with three and two fingers and 3.4× on the gripper, and the per-call ratio is 11.4×, 11.5× and 15.2×. [Section VI-D](https://arxiv.org/pdf/2612.07741v1#page=10) · [Section VII-B and C](https://arxiv.org/pdf/2612.07741v1#page=11) · [Conclusion](https://arxiv.org/pdf/2612.07741v1#page=15)

**Real robot.** The hardware of step 7 runs four tasks (binoculars, bottle, cleanser, wineglass) in a four-finger and a two-finger configuration, five trials each, so each method has 40 trials. SPIDER is the only baseline, and here both methods re-optimize at every control step. Success uses the same criteria as in simulation. Who judged the hardware trials is not specified. [Section VIII-B](https://arxiv.org/pdf/2612.07741v1#page=13)

| Task | 4-finger, MorphMPC vs SPIDER | 2-finger, MorphMPC vs SPIDER |
| --- | --- | --- |
| Binoculars | 3/5 vs 1/5 | 3/5 vs 1/5 |
| Bottle | 5/5 vs 5/5 | 3/5 vs 3/5 |
| Cleanser | 5/5 vs 4/5 | 5/5 vs 3/5 |
| Wineglass | 5/5 vs 1/5 | 4/5 vs 1/5 |
| **Total** | **18/20** vs 11/20 | **15/20** vs 8/20 |

Over both configurations MorphMPC succeeded in 33/40 trials (82.5%) and SPIDER in 19/40 (47.5%). Mean solve time per optimization call was 0.38–0.66 s for MorphMPC in Table IV (the text says 0.39–0.66 s) and 7.67–14.44 s for SPIDER, excluding compilation, communication and robot motion. [Table IV](https://arxiv.org/pdf/2612.07741v1#page=13)

## Further Analysis

MorphMPC targets the case where the robot has fewer usable contact sites than the demonstrating hand. Its reusable design is to choose the discrete fingertip mapping by what a closed-loop rollout achieves, and to attach fingertip targets to the object frame so that they follow the object as measured. The gain appears only where sites are scarce. With four fingers Fixed and H-adapt both reach 100.00%, and with two fingers H-adapt alone stays at 75.00% until the robot fingers are also selected (83.33%). [Table I](https://arxiv.org/pdf/2612.07741v1#page=9) · [Table III](https://arxiv.org/pdf/2612.07741v1#page=12)

**Limitations stated by the authors.** The method needs object geometry and pose estimates. The cost of enumeration grows with the number of candidates. Fingertips are points without contact normals, patch geometry or forces, and tactile or force feedback is left to future work. [Section IX-D](https://arxiv.org/pdf/2612.07741v1#page=14)

**Limitations (my reading).** The reported times exclude the outer search. If the 40 or 60 HR-adapt candidates were rolled out one after another at about 52 s each, the search would take roughly 2,100 s or 3,100 s, the same order of magnitude as the RL pipeline's 3992.98 s and 3926.51 s. The paper neither reports this time nor says whether candidates run in parallel. On hardware SPIDER differs from MorphMPC in both solver and assignment, and there is no MorphMPC (Fixed) arm, so 33/40 against 19/40 does not isolate the effect of choosing the assignment. [Table II](https://arxiv.org/pdf/2612.07741v1#page=11) · [Table IV](https://arxiv.org/pdf/2612.07741v1#page=13)

**Proposed check.** Log the wall-clock time of the outer search for each embodiment, add it to the per-demonstration total and recompute the ratio to OmniRetarget. Stating how many times each result is executed afterwards would also help, because the RL cost is paid once and the MPC cost on every run.

### Related Papers

- [How Sage-DexMan maps video to joint commands using hand kinematics](/paper/p/2612.24998/)
- [How HanToken compresses finger trajectories for two hands](/paper/p/2612.12561/)
- [How TouchHub transfers glove signals to robot fingertips](/paper/p/2612.07347/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람 demonstration을 로봇 손으로 retargeting하는 pipeline은 대개 로봇 손가락이 어느 사람 fingertip을 따라갈지를 해부학적 순서나 수작업으로 고정하고 motion만 최적화한다. 손가락 수가 적은 손은 같은 object motion을 만들려면 다른 대응이 필요할 수 있고, RL 기반 방법은 task나 embodiment가 바뀌면 추가 training이 필요할 수 있다.
- **기여.** MorphMPC는 이 대응, 즉 *contact assignment*를 demonstration과 embodiment마다 고르는 변수로 두고, 고른 assignment를 model predictive controller(MPC) 하나로 simulation과 real robot에서 실행한다. Policy는 학습하지 않는다.
- **Novelty.** 문제를 bilevel로 구성했다. Outer level은 후보 assignment마다 closed-loop MPC rollout을 끝까지 돌려 object tracking과 contact 유지 score가 가장 좋은 것을 고른다. Inner level은 solve 안에서 contact set을 고정한 smooth contact model을 미분해 position command를 최적화한다.
- **검증.** MuJoCo 12개 task × 50 trial에서, 고른 assignment는 해부학적 고정 assignment보다 success rate가 높았다. 3-finger LEAP Hand는 81.33% → 91.67%, 2-finger는 75.00% → 83.33%, Robotiq gripper는 83.33% → 91.67%였다. 4-finger에서는 둘 다 100%였다. Real LEAP Hand에서는 MorphMPC가 33/40, SPIDER가 19/40 trial에서 성공했다.
- **한계.** "약 85×" speedup은 policy 학습을 포함한 RL pipeline의 시간을, assignment가 이미 정해진 뒤 rollout 한 번에 든 MorphMPC의 solve time으로 나눈 값이다. 후보 5–60개를 평가하는 시간은 보고되지 않았다. Object mesh와 AprilTag pose tracking이 필요하고, real robot 비교는 조건당 5 trial이며 baseline은 SPIDER뿐이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

MorphMPC에는 neural network도 training 단계도 없다. 그래서 training과 deployment의 차이도 없다. 사람 demonstration 하나가 task 하나를 정의한다. Offline search로 contact assignment를 고르고, 이후의 모든 command는 같은 optimizer가 online으로 계산한다. 이 optimizer는 MPC다. Control step마다 최신 state에서 짧은 horizon의 문제를 다시 풀고 첫 command만 실행한다. *Contact-implicit*이라는 말은 contact가 언제 생기고 끊기는지를 optimizer에 미리 알려 주지 않는다는 뜻이다. Contact force는 prediction 안의 contact model이 정한다. 아래 단계는 Fig. 3의 예시인 wineglass demonstration을 2-finger LEAP Hand로 옮기는 경우를 따라간다. Wineglass와 2-finger 조합은 real robot 실험 조건에도 들어 있다. [Sections IV–V](https://arxiv.org/pdf/2612.07741v1#page=4)

**Input과 output.**

| 항목 | 내용 | 출처 |
| --- | --- | --- |
| Demonstration D | Frame k = 0…K−1마다 SE(3) object pose와 사람 fingertip 다섯 개의 3-D position, 그리고 모든 frame이 공유하는 object mesh 하나. Force나 tactile signal은 없다. | Hand–object dataset인 OakInk와 HOT3D에서 고른 30 Hz 기록을 control time grid에 맞춰 resampling했다. Fingertip은 parametric hand mesh인 MANO의 정해진 vertex index다. |
| Robot model | Dynamics model과 contact site 후보 목록. Contact site는 fingertip이다. Palm은 assignment에서 빠지지만 실행 중 물체에 닿을 수는 있다. | Embodiment마다 필요하다. 로봇별 dynamics model과 contact site 정의다. |
| State x_k | 로봇과 물체의 configuration과 velocity. Demonstration에 맞춘 공통 frame에서 표현한다. | Simulation에서는 MuJoCo state. Real robot에서는 AprilTag fiducial marker로 구한 object pose, arm flange pose, finger joint position과 velocity. |
| Command u_k | [−1, 1]로 normalize한 position actuator target. Palm pose input 6개와 active finger당 joint 4개다. 4-finger는 22-D, 3-finger는 18-D, 2-finger는 14-D다. Robotiq gripper는 pose input 6개와 coupled jaw opening input 1개로 7-D다. | MPC solve 한 번이 command H = 6개를 내고 첫 번째만 실행한다. |

1. **Demonstration을 object frame 기준 target으로 바꾼다(offline).** 각 fingertip position을 object frame으로 옮긴다. Mesh에서 0.02 m 이내인 fingertip은 가장 가까운 surface point로 projection한다. 0.02 m보다 가까운 fingertip은 그 frame에서 contact 상태로 label한다. 즉 contact 여부는 거리만으로 정한다. 물체는 cylinder나 box 같은 primitive로 근사하며, 이 primitive의 signed distance function(SDF, surface까지의 거리이고 안쪽은 음수)은 closed form으로 계산된다. Primitive를 조금 줄여 그 surface가 mesh 바로 안쪽에 놓이게 한다. [Eq. 16](https://arxiv.org/pdf/2612.07741v1#page=4) · [Eqs. 17–18, 23, 26](https://arxiv.org/pdf/2612.07741v1#page=5)
2. **후보 assignment를 나열한다.** Assignment π는 사람 fingertip의 부분집합을 로봇 contact site에 일대일로 대응시킨다. *Fixed*는 search 없이 해부학적 대응을 쓴다. *H-adapt*는 active 로봇 손가락은 그대로 두고 그 손가락들이 따라갈 사람 fingertip을 고른다. *HR-adapt*는 어느 로봇 손가락을 active로 둘지도 고른다. 후보 수는 4-finger LEAP Hand 5개, Robotiq gripper 10개, 3-finger 10개 또는 40개, 2-finger 10개 또는 60개다(H-adapt 또는 HR-adapt). 논문은 나열 규칙을 morphological constraint라고만 적었다. 이 숫자는 사람 fingertip n개를 고르는 C(5, n)과 같고, HR-adapt에서는 여기에 로봇 손가락을 고르는 C(4, n)을 곱한 값과 같다(필자의 계산). 2-finger wineglass의 경우 비교할 rollout은 10개 또는 60개다. [Table II](https://arxiv.org/pdf/2612.07741v1#page=11)
3. **로봇을 첫 frame에 맞춘다.** LEAP Hand는 finger joint가 16개인 4-finger 로봇 손이고, simulation에서는 palm에 actuated DoF 6개가 따로 있다. AnyTeleop을 수정한 kinematic retargeting이 joint limit 안에서 fingertip position error를 최소화해 손의 초기 configuration을 정한다. Kinematic retargeting은 여기서만 쓴다. 이후에는 retargeting한 joint trajectory를 tracking하지 않는다. [Section V-B](https://arxiv.org/pdf/2612.07741v1#page=6)
4. **Control step k에서 MPC 문제 하나를 푼다.** Controller는 x_k를 읽고 collision detection을 한 번 실행한다. Contact row마다 Jacobian, margin을 뺀 signed distance, mass coefficient를 저장하고, 이 solve의 horizon 전체와 모든 optimizer iteration에서 고정한다. 따라서 solve 안에서는 새 contact가 생기지 않는다. Contact set은 다음 step에서 다시 만든다. 그다음 model을 H = 6 step 앞으로 rollout한다. 각 step은 contact 없이 velocity를 예측하고, 예측된 penetration에 대한 spring–damper response에 SoftPlus(max(0, ·)의 smooth version)를 적용해 모든 contact force coefficient를 closed form으로 계산한 뒤, velocity를 보정하고 semi-implicit Euler로 적분한다. 이 *complementarity-free* model은 공저자의 선행 연구에서 가져왔다. 내부 contact solver가 없으므로 automatic differentiation으로 cost의 gradient를 command H개 전부에 대해 구할 수 있다. 2-finger에서는 solve마다 6 × 14 = 84개의 값이다. [Eqs. 1–7](https://arxiv.org/pdf/2612.07741v1#page=3) · [Algorithm 1과 Eq. 36](https://arxiv.org/pdf/2612.07741v1#page=7)

   | Cost term | Penalty 대상 | 상수 |
   | --- | --- | --- |
   | J_obj | 예측한 물체의 position error 제곱과 quaternion orientation error. 기준은 demonstration frame k+τ다. | 제시된 상수 없음. |
   | J_con | Assignment된 로봇 contact site와 fingertip target 사이의 Huber distance. Target은 1단계의 object frame point를 *예측한* object pose로 옮긴 점이다. 그래서 물체가 demonstration 경로에서 벗어나면 target도 물체를 따라 움직인다. | Huber threshold 0.02 m. |
   | J_SDF | Assignment된 contact site가 primitive surface 주변의 얇은 band 밖으로 벗어난 거리. Demonstration이 contact 상태인 frame에서만 계산한다. | Band 0.003 m, SoftPlus sharpness 30. |
   | J_ctrl | Command의 크기와 연속한 command 사이의 변화. | 제시된 상수 없음. |
   | J_term | Horizon 끝의 object pose error. | 제시된 상수 없음. |

   Command는 k = 0에서 0으로 시작하고, 이후에는 직전 solution을 한 step 밀어 warm start한다. Adam을 initial learning rate 5 × 10⁻³, global-norm gradient clipping, [−1, 1] command clipping과 함께 최대 40 iteration 실행한다. Contact force의 SoftPlus sharpness는 iteration budget에 걸쳐 6에서 10으로 선형 증가하고 control step마다 다시 시작한다. Iteration batch가 끝날 때마다 최종 sharpness에서 cost를 다시 계산한다. Cost가 줄지 않은 batch는 버리고 solve를 끝낸다. 최소 20 iteration 뒤에는 cost의 상대적 개선 폭이나 첫 command의 변화가 두 번 연속 threshold 아래에 머물러도 멈춘다. Cost term 다섯 개의 weight, batch size, stopping threshold, clipping norm, model time step, contact gain, friction coefficient는 논문에 명시되지 않았다. [Eq. 31](https://arxiv.org/pdf/2612.07741v1#page=5) · [Section VI-C](https://arxiv.org/pdf/2612.07741v1#page=9)
5. **후보마다 score를 매겨 하나를 고른다(outer level).** 후보마다 같은 initial state와 같은 설정으로 4단계를 K frame 전체에 반복한다. 실행된 trajectory에 S(π) = S_obj + S_con을 매긴다. S_obj는 J_obj와 같은 object position·orientation error 항을 실행된 object pose로 계산해 rollout 전체에서 평균한 값이다. S_con은 frame과 assignment된 fingertip에 대해 평균한 penalty다. Demonstration이 contact 상태인 곳에서만 0이 아니고, assignment된 로봇 contact site가 primitive surface에서 0.02 m보다 멀어지면 1에 가까워진다. S가 가장 낮은 assignment를 이후 실행에 계속 쓰며 rollout 도중에는 바꾸지 않는다. S_con 안의 sigmoid sharpness는 명시되지 않았다. [Eqs. 32–35](https://arxiv.org/pdf/2612.07741v1#page=6)
6. **Simulation에서 실행한다.** MuJoCo가 x_k를 주고, 첫 command를 적용한 뒤 자체 contact dynamics로 다음 state를 계산한다. 따라서 simulation에서도 controller의 prediction model과 execution model은 서로 다르다. Control step마다 demonstration frame 하나를 쓰고, K frame을 다 쓰면 rollout이 끝난다. Control rate와 simulation step은 명시되지 않았다. 보고된 trajectory당 46.28 s를 solve당 0.58 s로 나누면 trajectory당 solve는 약 80회다(필자의 계산). [Section V-D](https://arxiv.org/pdf/2612.07741v1#page=8)
7. **Real robot에서 실행한다.** Platform은 6-DoF arm(모델명은 명시되지 않음)과 그 flange에 단 LEAP Hand다. Fingertip에는 얇은 silicone pad를 붙였다. External ZED 2i camera 한 대가 rectified 720p image를 30 Hz로 보낸다. Object pose는 물체에 붙인 AprilTag와 calibration한 tag-to-CAD transform으로 구하고, object velocity는 연속한 valid pose의 finite difference로 구한다. Tag detection이 실패하거나, reprojection RMS error가 2 px를 넘거나, pose ambiguity가 남거나, 측정이 250 ms보다 오래되면 그 pose를 버린다. Controller는 valid pose가 들어올 때까지 기다린다. 최적화된 palm target은 flange target으로 바꾼 뒤 inverse kinematics로 arm joint target으로 변환하고, finger target은 motor coordinate로 mapping한다. Arm motion, finger joint increment, absolute joint position은 보내기 전에 범위를 제한한다. Control step 하나에서 arm이 먼저 움직이고, arm motion이 확인된 뒤 finger가 움직이며, 그 뒤의 측정으로 다음 solve를 시작한다. Solver 설정은 simulation과 같고 RTX 4060 GPU laptop에서 실행한다. 2-finger 실행은 simulation에서 고른 assignment를 쓰므로 outer search는 real robot에서 돌리지 않는다. 일부 task는 demonstration을 균일하게 downsampling했다. 어느 task를 얼마나 줄였는지는 논문에 없다. [Section VIII-A, B](https://arxiv.org/pdf/2612.07741v1#page=12)

논문에는 매 step의 replanning 외에 다른 recovery 동작이 없다. Regrasp도 없고 rollout 도중 assignment를 바꾸지도 않으며, operator intervention에 대한 언급도 없다. Real robot에서는 solve time만 보고했다. Sensing, communication, robot motion을 더한 전체 control interval은 보고하지 않았다. 2-finger real robot의 assignment가 H-adapt와 HR-adapt 중 어느 쪽에서 나왔는지도 명시되지 않았다. Wineglass를 2-finger로 다룬 경우 이 loop는 real robot에서 4/5 trial 성공했다(아래 검증 결과). [Section IX-C](https://arxiv.org/pdf/2612.07741v1#page=14)

## 검증 결과

**Simulation protocol.** MuJoCo task 12개는 OakInk와 HOT3D에서 고른 lifting·reorientation 사람 demonstration 12개로 만들었다. 저자들이 직접 구성한 task suite다. 모든 방법을 NVIDIA A100 한 대에서 task당 50 trial 실행했다. Trial마다 로봇과 물체의 initial state, simulation dynamics parameter를 방법 간에 맞췄다. 50 trial이 서로 어떻게 다른지는 명시되지 않았다. Manipulation을 끝내고, task에 필요한 contact를 유지하고, 미리 정한 task별 조건을 만족하면 success다. 그 조건의 threshold는 논문에 없다. [Section VI](https://arxiv.org/pdf/2612.07741v1#page=8) · [Section VI-D](https://arxiv.org/pdf/2612.07741v1#page=9)

**Baseline.** RangedIK는 inverse kinematics로 fingertip을 tracking한다. KMR은 contact를 고려한 kinematic retargeting이다. SPIDER는 training이 필요 없는 sampling 기반 physics optimizer이고, 공식 default인 MPC step당 16 iteration × candidate control sequence 1,024개로 실행했다. OmniRetarget은 interaction mesh로 retargeting한 뒤 RL policy를 학습한다. 저자들이 이를 hand manipulation에 맞게 수정해 task마다 policy 하나를 학습했고, direct baseline이 아닌 RL-based reference라고 부른다. 4-finger에서는 네 방법 모두 thumb·index·middle·ring 대응을 고정해 쓰고, 다른 embodiment에서는 SPIDER와 OmniRetarget이 각자의 default configuration을 쓴다. [Section VI-B, C](https://arxiv.org/pdf/2612.07741v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

아래 표의 각 칸은 12개 task × 50 trial의 success rate와 trajectory당 total computation time이다.

| Simulation embodiment | MorphMPC | SPIDER | OmniRetarget (RL) |
| --- | --- | --- | --- |
| **4-finger LEAP Hand**, 22-D command | H-adapt **100.00%** · 46.28 s. Fixed 100.00% · 46.55 s. | 63.00% · 111.66 s | 91.67% · 4095.12 s |
| **3-finger LEAP Hand**, 18-D | HR-adapt **91.67%** · 52.60 s. H-adapt 82.17% · 49.38 s. Fixed 81.33% · 48.14 s. | 66.50% · 119.07 s | 75.00% · 3992.98 s |
| **2-finger LEAP Hand**, 14-D | HR-adapt **83.33%** · 52.29 s. H-adapt 75.00% · 48.46 s. Fixed 75.00% · 47.29 s. | 68.00% · 118.67 s | 74.60% · 3926.51 s |
| **Robotiq gripper**, 7-D | H-adapt **91.67%** · 34.05 s. Fixed 83.33% · 37.48 s. | 56.00% · 116.65 s | 85.17% · 3644.77 s |

4-finger 행은 [Table I](https://arxiv.org/pdf/2612.07741v1#page=9)의 값이며, 같은 표에서 kinematic baseline인 KMR과 RangedIK는 58.33%와 33.67%였다. 나머지 행은 [Table III](https://arxiv.org/pdf/2612.07741v1#page=12)의 값이다.

Success rate와 tracking error는 방법의 순위를 다르게 매긴다. 4-finger에서 OmniRetarget은 mean object position error가 2.37 cm로 가장 낮지만(MorphMPC H-adapt는 6.38 cm) success rate는 더 낮다. SPIDER의 6.06 cm는 MorphMPC의 6.38 cm와 비슷한데 success rate는 63.00% 대 100.00%다. [Table I](https://arxiv.org/pdf/2612.07741v1#page=9)

**85×가 비교하는 것.** Time 열의 정의는 방법마다 다르다. MorphMPC는 "under a given contact assignment", 즉 assignment가 주어진 상태에서 closed-loop rollout 한 번의 MPC solve time을 합한 값이다. SPIDER는 optimization call 시간의 합이고, simulation에서는 일부 control step에서만 최적화한다. OmniRetarget은 task별 RL policy의 training 시간을 포함하며, 4-finger에서 environment step은 약 10⁸이다. 논문이 계산한 비율은 3-finger 75.9×(3992.98 s / 52.60 s), 2-finger 75.1×(3926.51 s / 52.29 s), Robotiq gripper 107.0×(3644.77 s / 34.05 s)다. Abstract의 "approximately 85×"는 본문에 계산식이 없다. Conclusion은 이 값을 위 세 실험의 결과라고 적었고, 세 비율의 평균은 86.0×다(필자의 계산). 따라서 이 숫자는 학습된 policy까지 만드는 pipeline과, assignment를 이미 받은 controller를 비교한 것이다. Outer search 시간은 빠져 있고, MorphMPC는 실행할 때마다 solve time을 다시 쓴다. 저자들도 같은 task를 반복 실행할 때는 학습된 policy의 inference latency가 더 낮을 수 있다고 적었다. Training이 필요 없는 SPIDER와 비교하면 total time 비율은 3-finger와 2-finger에서 2.3×, gripper에서 3.4×이고, call당 비율은 11.4×, 11.5×, 15.2×다. [Section VI-D](https://arxiv.org/pdf/2612.07741v1#page=10) · [Section VII-B, C](https://arxiv.org/pdf/2612.07741v1#page=11) · [Conclusion](https://arxiv.org/pdf/2612.07741v1#page=15)

**Real robot.** 7단계의 hardware로 task 4개(binoculars, bottle, cleanser, wineglass)를 4-finger와 2-finger configuration에서 5 trial씩 실행했다. 방법당 40 trial이다. Baseline은 SPIDER뿐이며, 여기서는 두 방법 모두 매 control step마다 다시 최적화한다. Success 기준은 simulation과 같다. Hardware trial을 누가 판정했는지는 명시되지 않았다. [Section VIII-B](https://arxiv.org/pdf/2612.07741v1#page=13)

| Task | 4-finger, MorphMPC vs SPIDER | 2-finger, MorphMPC vs SPIDER |
| --- | --- | --- |
| Binoculars | 3/5 vs 1/5 | 3/5 vs 1/5 |
| Bottle | 5/5 vs 5/5 | 3/5 vs 3/5 |
| Cleanser | 5/5 vs 4/5 | 5/5 vs 3/5 |
| Wineglass | 5/5 vs 1/5 | 4/5 vs 1/5 |
| **합계** | **18/20** vs 11/20 | **15/20** vs 8/20 |

두 configuration을 합치면 MorphMPC는 33/40 trial(82.5%), SPIDER는 19/40 trial(47.5%)에서 성공했다. Optimization call당 mean solve time은 Table IV 기준 MorphMPC 0.38–0.66 s(본문 표기는 0.39–0.66 s), SPIDER 7.67–14.44 s이며 compilation, communication, robot motion 시간은 빠져 있다. [Table IV](https://arxiv.org/pdf/2612.07741v1#page=13)

## 추가 분석

MorphMPC가 겨냥한 문제는 로봇이 쓸 수 있는 contact site가 demonstration의 사람 손보다 적은 경우다. 가져갈 설계는 두 가지다. Fingertip 대응이라는 discrete 선택을 closed-loop rollout의 결과로 정하고, fingertip target을 object frame에 붙여 측정된 물체를 따라가게 한다. 효과는 contact site가 부족할 때만 나타난다. 4-finger에서는 Fixed와 H-adapt가 모두 100.00%이고, 2-finger에서는 H-adapt만으로는 75.00%에 머물다가 로봇 손가락까지 고르면 83.33%가 된다. [Table I](https://arxiv.org/pdf/2612.07741v1#page=9) · [Table III](https://arxiv.org/pdf/2612.07741v1#page=12)

**저자가 밝힌 한계.** Object geometry와 pose estimate가 필요하다. 후보를 전부 나열하는 비용은 후보 수에 따라 늘어난다. Fingertip을 point로 다뤄 contact normal, patch geometry, force를 고려하지 않으며, tactile·force feedback은 future work로 남겼다. [Section IX-D](https://arxiv.org/pdf/2612.07741v1#page=14)

**한계(필자의 판단).** 보고된 시간에는 outer search가 빠져 있다. HR-adapt 후보 40개 또는 60개를 하나씩 차례로, 각각 약 52 s에 rollout한다면 search만 약 2,100 s 또는 3,100 s가 걸려, RL pipeline의 3992.98 s, 3926.51 s와 같은 order of magnitude가 된다. 논문은 이 시간을 보고하지 않았고 후보를 parallel로 돌렸는지도 밝히지 않았다. Real robot에서는 SPIDER가 solver와 assignment 모두 MorphMPC와 다르고 MorphMPC (Fixed) 조건이 없다. 그래서 33/40 대 19/40만으로는 assignment를 고른 효과를 분리할 수 없다. [Table II](https://arxiv.org/pdf/2612.07741v1#page=11) · [Table IV](https://arxiv.org/pdf/2612.07741v1#page=13)

**확인 제안.** Embodiment마다 outer search의 wall-clock time을 기록해 demonstration당 total에 더하고, OmniRetarget 대비 비율을 다시 계산한다. 각 결과를 이후 몇 번 실행하는지도 함께 밝히면 좋다. RL의 비용은 한 번만 들고 MPC의 비용은 실행할 때마다 들기 때문이다.

### 관련 논문

- [Sage-DexMan이 손의 기구학을 이용해 영상을 관절 명령으로 옮기는 방법](/paper/p/2612.24998/)
- [HanToken이 양손의 손가락 궤적을 압축하는 방법](/paper/p/2612.12561/)
- [TouchHub가 장갑에서 받은 촉각 신호를 로봇 손끝에 옮기는 과정](/paper/p/2612.07347/)
