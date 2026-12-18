---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Same Look, Different Physics: Active Online Physical Identification for Precise Manipulation'
description: "AP-SysID estimates friction and center of mass from object motion. With hidden weights in simulation, overlap improved but only 1 of 15 pushes met the strict goal."
paper_id: arxiv:2612.07122
permalink: /paper/p/2612.07122/
comment_id: paper-2612.07122
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Weixing Chen
  - Yue Chen
  - Tianhao Cai
  - Tao Pu
  - Yang Liu
  - Liang Lin
affiliations:
  - Sun Yat-sen University
  - X-Era AI Lab
  - Peng Cheng Laboratory
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07122v1
aliases: [AP-SysID, VIP-Bench, Active-Probing System Identification]
resource_links:
  - label: Project
    url: https://hcplab-sysu.github.io/AP-SysID/
summary: "AP-SysID estimates a pushed object's hidden table friction and planar center of mass from RGB-derived pose changes and TCP positions, with no force or tactile input, and passes a four-scalar state to MPC as model parameters or to agents as text. On the hidden-counterweight suite of the MuJoCo VIP-Bench, the same single-step MPC went from 34.29% to 44.74% mean IoU while strict success moved from 0/15 to 1/15, and on a Franka Research 3 MPC went from 38.3% to 74.6% IoU over three trials per condition."
summary_ko: "AP-SysID는 force나 tactile input 없이 RGB에서 얻은 물체 pose 변화와 TCP position만으로 밀리는 물체의 숨은 table friction과 planar center of mass를 추정하고, 4-scalar state를 MPC에는 model parameter로, agent에는 text로 넘긴다. MuJoCo VIP-Bench의 hidden-counterweight suite에서 같은 single-step MPC의 평균 IoU는 34.29%에서 44.74%로 올랐지만 strict success는 0/15에서 1/15에 그쳤고, Franka Research 3에서는 조건당 3 trial로 MPC의 IoU가 38.3%에서 74.6%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, contribution.method, contribution.benchmark, artifact.benchmark-suite,
  taskgen.state-estimation, role.state-estimator, object.rigid-object, object.partial-observability, scenario.tabletop, goal.precision, modality.rgb]
featured_tags: [role.state-estimator, control.mpc, topic.agentic-robotics, transfer.sim-to-real]
conditions:
  - label: "AP-SysID estimator · 54,854-parameter MLP over the latest 30 events · Gaussian NLL on log friction and planar CoM · 148 MuJoCo trajectories"
    source: "Section 3.2, Eq. 2 and Table S2"
    tags: [methodrole.proposed-method, role.state-estimator, backbone.mlp, mechanism.regression, learning.supervised-learning, trainstage.pretraining, frame.object-frame,
      datasource.simulation-data, collectionmethod.policy-rollouts, sim.mujoco]
    sensors:
      - [modality.rgb, origin.derived, use.planner-input, stage.training-and-inference]
      - [modality.proprioception, use.planner-input, stage.training-and-inference]
  - label: "Real-robot estimator · simulation checkpoint fine-tuned for 2,000 updates on 23 real interaction responses plus simulation replay"
    source: "Section 4.2 and Table S2"
    tags: [methodrole.proposed-method, role.state-estimator, trainstage.fine-tuning, transfer.sim-to-real, datasource.real-world-data, datasource.simulation-data]
  - label: "VIP-Bench · MuJoCo, FR3 · single-step MPC + AP-SysID · 15 episodes per suite · IoU 47.03% and 44.74%, strict success 1/15"
    source: "Table 1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armmodel.franka-research-3, armcount.single-arm, control.mpc, control.impedance-control, protocol.closed-loop-rollout,
      statistics.paired-trials, metric.task-score, metric.pose-error, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input]
      - [modality.proprioception, use.planner-input]
  - label: "VIP-Bench · same MPC + FixedPrior · IoU 36.64% and 34.29%, strict success 0/15"
    source: "Table 1"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, control.mpc, protocol.closed-loop-rollout, metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · same MPC + OraclePrior with ground-truth friction and CoM · IoU 62.34% and 60.12%"
    source: "Table 1"
    tags: [methodrole.baseline, ablation.oracle-state, evalenv.simulation, sim.mujoco, control.mpc, protocol.closed-loop-rollout, metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · random counterweight, 30 paired episodes per suite · same MPC, FixedPrior vs AP-SysID"
    source: "Table 2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, control.mpc, protocol.closed-loop-rollout, statistics.paired-trials, metric.task-score, metric.pose-error,
      metric.success-rate]
  - label: "VIP-Bench · CoM-only, Friction-only and Full updates · 15 episodes per suite"
    source: "Tables S7 and S8"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, control.mpc, protocol.closed-loop-rollout, metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · estimator backbone (MLP, GRU, Transformer) with and without explicit TCP velocity"
    source: "Table 5"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, backbone.mlp, backbone.rnn, backbone.transformer, evalenv.simulation, sim.mujoco, control.mpc,
      metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · PyRUA-Lean and PhyAgentOS with the AP-SysID state as text · DeepSeek V4.1 Flash and GPT-6.1-Sol backends"
    source: "Tables 1 and S13"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, agent.tool-use, modality.language, protocol.closed-loop-rollout, metric.task-score, metric.pose-error,
      metric.success-rate]
  - label: "VIP-Bench · PyRUA-Lean and PhyAgentOS without the state text"
    source: "Tables 1 and S13"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, agent.tool-use, protocol.closed-loop-rollout, metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · RMA-style and Phys2Real-adapted estimators under the same MPC · probing disabled"
    source: "Tables S9 to S11"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, control.mpc, backbone.cnn, backbone.mlp, ablation.compute-matched, statistics.paired-trials, metric.flops,
      metric.task-score, metric.pose-error, metric.success-rate]
  - label: "VIP-Bench · six frozen VLA and WAM policies with the state text appended to the instruction · zero-shot cross-embodiment"
    source: "Table S3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, family.vla, family.wam, ablation.frozen-policy, exposure.zero-shot, transfer.cross-embodiment-transfer,
      modality.language, metric.task-score, metric.success-rate]
  - label: "VIP-Bench · the same frozen policies without the state text (WALL-OSS-lite, DM0.5, π₀.₅, VPP2, Awomo-0.5, Liber-0 Lite)"
    source: "Table S3"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, family.wam, ablation.frozen-policy, evalenv.simulation, sim.mujoco, exposure.zero-shot, metric.task-score,
      metric.success-rate]
  - label: "Open-loop parameter error · 28 simulation test trajectories and 4 real held-out trajectories"
    source: "Tables S5 and S6, Fig. S1"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.open-loop-prediction, protocol.offline-evaluation, exposure.held-out]
  - label: "Offset cross block · estimator retrained from scratch · same MPC · 15 episodes per suite"
    source: "Table S12"
    tags: [methodrole.proposed-method, evalenv.simulation, control.mpc, protocol.closed-loop-rollout, metric.task-score, metric.pose-error, metric.success-rate]
  - label: "Real robot · Franka Research 3 with a gripper-mounted pushing tool · MPC + AP-SysID with a 20 mm probing push · counterweight right, 3 trials"
    source: "Table 4 and Fig. 3"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, control.mpc, protocol.closed-loop-rollout,
      metric.task-score, metric.pose-error, metric.success-rate]
    sensors: &real_camera
      - [modality.rgb, cameraview.external-camera, origin.measured]
  - label: "Real robot · MPC + SysID without the probing push · 3 trials"
    source: "Table 4"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, armmodel.franka-research-3, eef.tool, control.mpc, protocol.closed-loop-rollout, metric.task-score,
      metric.pose-error, metric.success-rate]
    sensors: *real_camera
  - label: "Real robot · MPC + FixedPrior · 3 trials"
    source: "Table 4"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.franka-research-3, eef.tool, control.mpc, protocol.closed-loop-rollout, metric.task-score, metric.pose-error,
      metric.success-rate]
  - label: "Real robot · PhyAgentOS with AP-SysID · 3 trials"
    source: "Table 4"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, eef.tool, agent.tool-use, modality.language, protocol.closed-loop-rollout, metric.task-score,
      metric.pose-error, metric.success-rate]
    sensors: *real_camera
  - label: "Real robot · zero-shot VLM policy (Claude-Opus 5.5) with AP-SysID · 3 trials"
    source: "Table 4 and Section 4.1"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.franka-research-3, eef.tool, family.vlm, exposure.zero-shot, modality.language, protocol.closed-loop-rollout,
      metric.task-score, metric.pose-error, metric.success-rate]
    sensors: *real_camera
  - label: "Real robot · PhyAgentOS and the zero-shot VLM policy without AP-SysID · 3 trials"
    source: "Table 4"
    tags: [methodrole.baseline, evalenv.real-robot, armmodel.franka-research-3, eef.tool, family.vlm, exposure.zero-shot, protocol.closed-loop-rollout, metric.task-score,
      metric.pose-error, metric.success-rate]
  - label: "Real robot · MPC with Oracle vs FixedPrior · counterweight left and right, 5 trials per row"
    source: "Table 3"
    tags: [methodrole.baseline, ablation.oracle-state, evalenv.real-robot, armmodel.franka-research-3, eef.tool, control.mpc, protocol.closed-loop-rollout, metric.task-score,
      metric.pose-error, metric.success-rate]
figures:
  - image: /paper/p/2612.07122/images/ap-sysid-pipeline.png
    alt:
      en: "AP-SysID pipeline. Observations go straight to the consumers along a main path, while a separate branch builds a 12 by 30 event prefix, runs a frozen MLP, projects the counterweight estimate onto the feasible region and outputs the state b_t to VLA/WAM, agent and planner consumers. Executed actions return new observations."
      ko: "AP-SysID pipeline. Observation은 main path로 consumer에 바로 가고, 별도 branch가 12 × 30 event prefix를 만들어 frozen MLP에 넣은 뒤 counterweight 추정값을 feasible region으로 projection해 state b_t를 VLA/WAM, agent, planner consumer에 넘긴다. 실행한 action은 새 observation으로 돌아온다."
    caption:
      en: "Read the middle row from left to right. (a) Events skip missing frames, (b) the frozen MLP regresses friction and center of mass, and (c) the raw counterweight position w is pulled back to w* inside the feasible region W to give b_t. The top arrow shows that images and poses reach the consumer without passing through b_t, and the bottom loop returns each new observation as one more event."
      ko: "가운데 줄을 왼쪽에서 오른쪽으로 읽는다. (a) Event는 missing frame을 건너뛰고, (b) frozen MLP가 friction과 center of mass를 regression하며, (c) raw counterweight position w를 feasible region W 안의 w*로 당겨 b_t를 만든다. 위쪽 화살표는 image와 pose가 b_t를 거치지 않고 consumer에 간다는 뜻이고, 아래쪽 loop는 새 observation이 event 하나로 되돌아오는 경로다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.07122v1#page=4
  - image: /paper/p/2612.07122/images/ap-sysid-com-error-vs-events.png
    alt:
      en: "Two line plots, T-Vis and T-Hid, of mean planar center-of-mass error in millimetres against the number of valid response events from 0 to 10. The AP-SysID curve falls below a flat dashed FixedPrior line."
      ko: "T-Vis와 T-Hid 두 line plot. x축은 valid response event 수(0–10), y축은 평균 planar center-of-mass error(mm)이며 AP-SysID curve가 수평 dashed line인 FixedPrior 아래로 내려간다."
    caption:
      en: "The x-axis counts valid observation-response events in a 265 g simulation replay, and the y-axis is the mean planar center-of-mass error. The teal curve (projected AP-SysID estimate) starts on the dashed FixedPrior line at event 0 and reaches 18.69 mm on T-Vis (from 42.33 mm) and 21.72 mm on T-Hid (from 40.42 mm) at event 10. It is not monotonic and rises again around events 5 and 6."
      ko: "x축은 265 g simulation replay에서 쌓인 valid observation-response event 수, y축은 평균 planar center-of-mass error다. 청록색 curve(projection 후의 AP-SysID estimate)는 event 0에서 dashed line인 FixedPrior와 같은 값에서 시작해 event 10에서 T-Vis 18.69 mm(42.33 mm에서), T-Hid 21.72 mm(40.42 mm에서)가 된다. Monotonic하지 않으며 event 5–6 부근에서 다시 올라간다."
    locator: Fig. S1
    source: https://arxiv.org/pdf/2612.07122v1#page=14
---

## At a Glance

- **Problem.** A static RGB image cannot show an object's internal mass distribution or its friction against the table, so two T-blocks that look identical can rotate in opposite directions under the same push. The authors argue that existing explicit system identification is tied to one policy or an offline calibration, and that latent adaptation cannot be inspected or physically constrained.
- **Contribution.** AP-SysID is a plug-in estimator that turns interaction history into an explicit four-scalar physical state (mass, table friction, planar center of mass) that any downstream planner can read. VIP-Bench is a paired MuJoCo benchmark whose two suites, T-Vis and T-Hid, differ only in whether the counterweight is rendered.
- **Novelty.** The estimator reads 12-scalar events built from RGB-derived object pose changes, TCP position and timing, with no force or tactile signal. A 54,854-parameter MLP regresses friction and center of mass, the estimate is projected onto the region where the counterweight can physically sit, and the state is recomputed from the whole event history after every interaction with frozen weights.
- **Evidence.** With the same single-step MPC on VIP-Bench (15 episodes per suite), mean IoU rose from 36.64% to 47.03% on T-Vis and from 34.29% to 44.74% on T-Hid, while strict success moved from 0/15 to 1/15 on each. On a Franka Research 3 with three trials per row, MPC reached 74.6% IoU with AP-SysID against 38.3% with a fixed prior.
- **Limitation.** The gain comes from the center-of-mass estimate. The friction estimate has a larger error than the fixed prior, strict success barely changes in simulation, and the robot comparison rests on three trials at one counterweight position with no variance reported.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

AP-SysID sits beside the planner, not inside it. Images, poses and the goal reach the planner unchanged, and a separate branch compresses what happened in earlier pushes into four numbers. System identification (SysID) here means estimating an object's physical parameters from how it responds to contact. [Section 3](https://arxiv.org/pdf/2612.07122v1#page=3)

**Setting and terms.** The object is a 265 g T-block: a 140 g base (mass `m_b`) that carries a 125 g counterweight (`m_w`). Where the counterweight sits decides the center of mass (CoM). The hidden parameters are `θ = (m, μ, c_x, c_y)`: total mass, sliding friction between the block and the table, and the planar CoM in the object frame. Total mass is a known constant, so only `μ` and `(c_x, c_y)` are estimated. Ground-truth `θ` is used for data generation, training labels and scoring, and is never an estimator input. The TCP (tool center point) is the reference point of the pushing tool. A consumer is whatever reads the state and chooses the next push: an MPC planner (model predictive control, which scores candidate pushes by rolling them out in an assumed dynamics model), an agentic system, or a VLM, VLA or WAM policy. The event prefix is the list of events recorded so far in the episode. [Section 3.1](https://arxiv.org/pdf/2612.07122v1#page=3)

| Stage | Receives | Produces |
| --- | --- | --- |
| Observation `o_t` | RGB image, language instruction, planar object pose `s_t`, robot state `r_t`, goal pose `g_t` | Goes to the consumer unchanged. The pose and TCP position also feed the event encoder |
| Event encoder | Two adjacent valid observations | One 12-scalar event `e_k` |
| Estimator (MLP) | Latest 30 events, 12 × 30 = 360 values | Mean and log-variance of log `μ`, `c_x/c_ref`, `c_y/c_ref` |
| Feasible assembly projection | Decoded friction and CoM, known masses, block geometry | `b_t = [m, μ*, c_x*, c_y*]` and a logged residual |
| Consumer (MPC, agent, VLM, VLA) | `o_t` and `b_t` | Next push `a_t*` |
| Robot or simulator | `a_t*` | `o_{t+1}`, which adds one event |

The steps below follow one real-robot trial from Table 4, with the counterweight on the right and MPC as the consumer.

1. **Probe before planning.** At the start of an episode there is no interaction history, and a static image cannot tell the possible CoM positions apart. The robot first executes one short dedicated push, 20 mm on the real robot, so that the object moves once before any task planning. Without this push the state starts from a fixed geometric prior and changes only after a task push moves the object. How the probing contact point and direction are chosen is not specified in the paper. [Section 3.2](https://arxiv.org/pdf/2612.07122v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7)
2. **Encode each observation as an event.** Every delivered observation becomes 12 scalars: the x and y position of the TCP relative to the object origin in the object frame (m), the object's x and y displacement (m) and yaw change (rad) between adjacent valid observations, three timing values in seconds (event interval, response duration, image age), and four binary flags (new RGB frame, valid RGB object pose, valid TCP data, valid object frame). A dropped frame (Miss) is skipped, so the displacement spans the two valid endpoints and the response duration keeps the true elapsed time. A valid frame with no motion (Zero) and left-padding (Pad) are separated by the flags. Contact force, explicit TCP velocity and the counterweight's appearance are excluded. [Table S1](https://arxiv.org/pdf/2612.07122v1#page=11)
3. **Regress friction and CoM.** The latest T = 30 events are left-padded and flattened into 360 values, with continuous features standardized by training-split statistics. A three-layer MLP with hidden widths 128 and 64 and SiLU activations (54,854 parameters) outputs six values: a standardized mean and a log-variance for each of log `μ`, `c_x/c_ref` and `c_y/c_ref`, where `c_ref` is a reference length. Friction is decoded as the log-normal mean `exp(A_μ + V_μ/2)` and the CoM as `c_ref · A_c`, with `A` and `V` the de-standardized mean and variance. [Section 3.2](https://arxiv.org/pdf/2612.07122v1#page=4)
4. **Project onto a buildable configuration.** Friction is clipped to `[μ_min, μ_max]`. The CoM estimate `ĉ` is converted to the counterweight position it implies, `w = (m ĉ − m_b c_b) / m_w`, with `c_b` the CoM of the base. `w` is projected onto the region `W` where the counterweight can sit, and the CoM is rebuilt as `c* = (m_b c_b + m_w w*) / m`. The yaw inertia `I_zz` is computed analytically from mass and geometry. The distance `‖w − w*‖` is logged for auditing. The variances are used only for friction decoding and logging, so a consumer receives four deterministic scalars. [Eq. 3](https://arxiv.org/pdf/2612.07122v1#page=5)
5. **Plan with the state.** In MPC, `b_t` changes two things: the contact lines generated around `c*` and the quasi-static rollout dynamics, which use `b_t` and `I_zz`. The candidate push library, safety checks and stopping criteria stay fixed, and the planner executes the candidate with the highest predicted IoU with the target. For agentic systems and VLM policies, `b_t` is serialized to text and appended to the current observation. For VLA (vision-language-action) and WAM (world action model) policies it is appended to the language instruction. [Section 3.3](https://arxiv.org/pdf/2612.07122v1#page=5)
6. **Execute, observe, recompute.** The executed push produces a new observation and one more event. `b_{t+1}` is recomputed from scratch over the longer event prefix with the same weights. There is no online training, recurrent hidden state or Bayesian filter, so nothing carries over between decisions except the raw events. [Section 3.3](https://arxiv.org/pdf/2612.07122v1#page=5)
7. **Stop and score.** A real-robot trial allows at most five pushes and ends early once the pose thresholds are met. Terminal overlap and pose errors are measured afterwards on manually annotated overhead images. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6)

**Training versus deployment.** Only the estimator is learned. Its training data are 148 MuJoCo trajectories logged while a fixed MPC ran on independent scenes (101 train, 23 validation, 24 test, with 1,632 events and 1,531 valid response intervals in the training split), and the labels are the simulator's ground-truth friction and CoM. The loss is an equally weighted Gaussian negative log-likelihood over the three standardized targets, with the log-variance clipped to [−8, 4]. Training runs 8,000 AdamW updates at batch size 32, learning rate 10⁻³ and weight decay 10⁻⁴. For the robot, the simulation checkpoint is fine-tuned for 2,000 updates on 23 real interaction responses from 10 real trajectories mixed with simulation replay. All weights are frozen at deployment. The planner, the agents and the VLA and WAM policies are used as they are, with no training in this work. [Table S2](https://arxiv.org/pdf/2612.07122v1#page=12)

**Execution.** In simulation, MuJoCo 3.3.7 runs with a 1 ms step, and an FR3 arm is driven by Cartesian impedance control with a 10 ms period, steps capped at 15 mm and a peak speed of 0.10 m/s. RGB arrives at 320 × 320 and 10 Hz. A push is a planar TCP motion: Appendix G describes an action as the planar offset from the current TCP to a commanded endpoint. The paper also mentions "10 by 7 action chunks at 0.25 s intervals" without defining them. Planning is single-step, so MPC picks one push, executes it and replans from the next observation. When the event prefix holds no valid motion, the estimator falls back to the fixed geometric prior. An episode allows 90 s and up to 20 high-level steps and ends with a return to the home pose. On the robot, a Franka Research 3 with a gripper-mounted pushing tool moves a 3D-printed T-block on a cloth-covered table under an elevated Intel RealSense D435i. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.07122v1#page=5) · [Appendix G](https://arxiv.org/pdf/2612.07122v1#page=15)

**Not specified in the paper.** The real robot's controller and control rate, the real camera's frame rate, how the object pose is extracted from RGB, how ground-truth labels were obtained for the 23 real responses, the replay mixing ratio, `μ_min`, `μ_max`, `c_ref`, the FixedPrior values, the MPC candidate library and safety checks, what happens when a push fails or loses contact, human intervention, the wording of the language instruction, the text format of the serialized state, the agents' prompts and tools, and the action interface of the VLM, VLA and WAM policies. On 2026-12-07 the project page named in the abstract showed only a title, and its GitHub repository held no estimator code, weights or benchmark assets.

## Evidence

VIP-Bench is the authors' own benchmark. A simulated FR3 pushes the 265 g T-block (200 × 200 × 40 mm outline, 50 mm bar width) to a target pose that is 0.10–0.22 m away and rotated by up to 60°, starting from a random yaw. The counterweight (30 × 30 × 15 mm, no collision geometry) is placed uniformly at random over the T-shaped area, and table friction is drawn from 250 values in [0.30, 0.70]. T-Vis and T-Hid share scenes, initial poses, targets and physics, and differ only in whether the counterweight is rendered. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=5)

Two kinds of metric appear in every table, and they should be read separately. IoU is the mean terminal overlap between the object and the target (intersection over union), reported with IoP (intersection over object area), translation error and yaw error. SR is strict success. In simulation an episode succeeds only if the terminal error is at most 7 mm and 7°, the object never lifts 10 mm or more, and the arm returns home. On the robot, IoU and pose errors come from annotated overhead images, while SR is described as computed from execution logs and, in Table 3, as judged from a side-view RealSense D435i under task-level placement criteria whose thresholds are not given. No table reports variance or confidence intervals. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07122v1#page=7)

Three state sources recur. FixedPrior keeps nominal friction and CoM fixed for the whole episode, AP-SysID updates them from interaction, and OraclePrior (Oracle on the robot) gives MPC the ground-truth values as a privileged reference. PyRUA-Lean and PhyAgentOS are agentic frameworks that drive the robot through prompts and tool interfaces on an API model backend. The paper does not describe their internals, and PyRUA-Lean is named without a citation. In each cell below, the first value is T-Vis and the second is T-Hid unless marked otherwise.

| Setting | Comparison | Mean IoU (%) | SR (%) | Source |
| --- | --- | --- | --- | --- |
| **Simulation · VIP-Bench**, MuJoCo, FR3. 15 episodes per suite | Same single-step MPC, FixedPrior → AP-SysID | 36.64 → **47.03**, 34.29 → **44.74**. OraclePrior 62.34, 60.12 | 0.0 → 6.7 on both (0/15 → 1/15). OraclePrior 40.0, 46.7 | [Table 1](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **Same**, random counterweight. 30 paired episodes per suite | Same MPC, FixedPrior → AP-SysID | 36.78 → 42.57, 38.56 → 43.10 | 6.7 → 3.3, 10.0 → 10.0 | [Table 2](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **Same**. 15 episodes per suite | Update CoM only / friction only / both | 46.19 / 36.42 / 47.03, 44.14 / 36.73 / 44.74 | 6.7 / 0.0 / 6.7 on both | [Table S8](https://arxiv.org/pdf/2612.07122v1#page=14) |
| **Same**, agentic systems on DeepSeek V4.1 Flash. 15 episodes per suite | Without → with the state text | PyRUA-Lean 50.56 → 57.85, 42.87 → 52.09. PhyAgentOS 58.30 → 57.89, 59.16 → 64.86 | PyRUA-Lean 13.3 → 20.0, 0.0 → 6.7. PhyAgentOS 20.0 → 6.7, 13.3 → 20.0 | [Table 1](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **Real robot · FR3**, pushing tool, counterweight left or right. 5 trials per row | MPC, Oracle vs FixedPrior | Left 73.6 vs 16.0. Right 68.4 vs 58.8 | Left 100.0 vs 0.0. Right 80.0 vs 40.0 | [Table 3](https://arxiv.org/pdf/2612.07122v1#page=7) |
| **Same**, counterweight right. 3 trials per row | MPC, FixedPrior → SysID (no probing push) → AP-SysID (20 mm probing push) | 38.3 → 56.0 → **74.6** | 33.3 → 66.7 → 100.0 (1/3 → 2/3 → 3/3) | [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7) |
| **Same**. 3 trials per row | PhyAgentOS and a zero-shot VLM policy (Claude-Opus 5.5), without → with AP-SysID | PhyAgentOS 31.8 → 56.9. VLM 24.7 → 31.2 | PhyAgentOS 0.0 → 66.7. VLM 0.0 → 0.0 | [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7) |

The estimator's own accuracy is measured offline, without closing the loop. Errors are averaged over stored event prefixes within a trajectory and then across trajectories. [Appendix E](https://arxiv.org/pdf/2612.07122v1#page=13)

| Offline test set | Metric | FixedPrior | AP-SysID (projected) | Source |
| --- | --- | --- | --- | --- |
| **Offline · simulation**, 28 test trajectories, 461 prefixes | Planar CoM error (mm) | 39.750, 38.154 | 28.806, 26.370 | [Table S5](https://arxiv.org/pdf/2612.07122v1#page=13) |
| **Same** | Friction MAE | 0.10172, 0.10929 | 0.11608, 0.13084 | [Table S6](https://arxiv.org/pdf/2612.07122v1#page=13) |
| **Offline · real held-out**, 4 trajectories, 7 prefixes, 2 physical identities seen in training | Planar CoM error (mm) | 42.007 | 7.331 | [Table S5](https://arxiv.org/pdf/2612.07122v1#page=13) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**Other consumers.** With GPT-6.1-Sol as the agent backend, IoU rose in all four comparisons, for example PyRUA-Lean on T-Hid from 61.66% to 70.19%. Across both backends IoU improved in seven of eight comparisons and strict success in five of eight. Six frozen VLA and WAM policies, run zero-shot on an embodiment they were not trained on, scored 9.04–9.22% IoP without the state text. With it, five of six rose (VPP2 from 9.11% to 24.80% on T-Vis) and π₀.₅ stayed at 9.04%. [Table S13](https://arxiv.org/pdf/2612.07122v1#page=17) · [Table S3](https://arxiv.org/pdf/2612.07122v1#page=12)

**Alternative estimators and inputs.** Under the same MPC with probing disabled, AP-SysID reached 47.07% and 44.42% IoU, an RMA-style estimator 36.51% and 36.46%, and three Phys2Real-adapted variants between 34.78% and 39.44%. These baselines are the authors' adapted re-implementations, and the Phys2Real variants fix friction at 0.5. Among estimator backbones, the MLP without explicit TCP velocity had the highest IoU in the random setting (42.57%, 43.10%), while a GRU over the full history was higher in the fixed-location setting (45.25%, 46.58% against 41.80%, 40.17%). In a planar 2D simulation, adding an estimated contact force to the events lowered mean IoU by 1.37 and 1.44 points, a comparison the authors call inconclusive. [Table S11](https://arxiv.org/pdf/2612.07122v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.07122v1#page=8) · [Table S4](https://arxiv.org/pdf/2612.07122v1#page=13)

## Further Analysis

AP-SysID targets the case where appearance fixes the plan but a hidden mass distribution decides the outcome. The part worth reusing is the contract around the estimator: a few scalars with physical meaning, a projection that keeps them buildable and logs how far the raw estimate was pulled back, and recomputation from raw events so that no hidden state accumulates. The same numbers then serve MPC as model parameters and an agent as a line of text.

**Limitation (authors).** The paper has no limitations section, but the authors note that the 30 random episodes are paired runs, not 30 independent physical identities, and that the force-input comparison is inconclusive.

**Limitation (my reading).** The evidence supports CoM identification, not friction identification: friction error is above the fixed prior, and friction-only updates change IoU by −0.22 and +2.44 points. The dedicated probing push is isolated only on the robot, with three trials at one counterweight position, and what appears to be the same robot baseline (MPC, FixedPrior, counterweight right) scored 58.8% IoU over five trials in Table 3 and 38.3% over three in Table 4. [Table S6](https://arxiv.org/pdf/2612.07122v1#page=13) · [Table S8](https://arxiv.org/pdf/2612.07122v1#page=14) · [Tables 3 and 4](https://arxiv.org/pdf/2612.07122v1#page=7)

**Proposed check.** Run the VIP-Bench MPC comparison with the probing push on and off over the same paired scenes, and report per-episode differences in IoU and strict success. The paper does not say whether the main simulation tables used probing, and the run with probing disabled (47.07%, 44.42% in Table S11) is close to Table 1 (47.03%, 44.74%), so this would show how much the dedicated probe adds beyond the events that task pushes already produce. [Table S11](https://arxiv.org/pdf/2612.07122v1#page=15)

### Related Papers

- [How a 6D wrench couples a humanoid model to its payload](/paper/p/2612.07233/)
- [How SWAP changes friction to test what one push reveals](/paper/p/2612.11970/)
- [How Metamorphysics checks simulated grasps on real hardware](/paper/p/2612.29337/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 정지한 RGB image로는 물체 내부의 mass 분포와 table과의 friction을 알 수 없다. 그래서 겉모습이 똑같은 T-block 두 개가 같은 push에 서로 반대 방향으로 회전할 수 있다. 저자들은 기존의 explicit system identification이 특정 policy나 offline calibration에 묶여 있고, latent adaptation은 값을 inspect하거나 physical constraint를 걸 수 없다고 지적한다.
- **기여.** AP-SysID는 interaction history를 명시적인 4-scalar physical state(mass, table friction, planar center of mass)로 바꿔 어떤 downstream planner든 읽을 수 있게 하는 plug-in estimator다. VIP-Bench는 MuJoCo 기반의 paired benchmark로, 두 suite인 T-Vis와 T-Hid는 counterweight를 rendering하는지만 다르다.
- **Novelty.** Estimator는 RGB에서 얻은 물체 pose 변화, TCP position, timing으로 만든 12-scalar event만 읽고 force나 tactile signal은 쓰지 않는다. 54,854-parameter MLP가 friction과 center of mass를 regression하고, 그 추정값을 counterweight가 실제로 놓일 수 있는 영역으로 projection하며, interaction이 끝날 때마다 weight를 freeze한 채 event history 전체에서 state를 다시 계산한다.
- **검증.** VIP-Bench에서 같은 single-step MPC를 쓰면(suite당 15 episode) 평균 IoU가 T-Vis에서 36.64%에서 47.03%로, T-Hid에서 34.29%에서 44.74%로 올랐지만 strict success는 두 suite 모두 0/15에서 1/15가 되는 데 그쳤다. Franka Research 3에서는 row당 3 trial로, MPC의 IoU가 fixed prior 38.3%에서 AP-SysID 74.6%로 올랐다.
- **한계.** 개선은 center of mass 추정에서 나온다. Friction 추정 error는 fixed prior보다 크고, simulation의 strict success는 거의 변하지 않으며, real robot 비교는 counterweight 위치 하나에서 3 trial이고 variance가 보고되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

AP-SysID는 planner 안이 아니라 옆에 붙는다. Image, pose, goal은 그대로 planner에 가고, 별도 branch가 이전 push에서 일어난 일을 숫자 네 개로 압축한다. 여기서 system identification(SysID)은 물체가 contact에 반응하는 방식으로부터 그 물체의 physical parameter를 추정하는 일이다. [Section 3](https://arxiv.org/pdf/2612.07122v1#page=3)

**Setting과 용어.** 물체는 265 g T-block이다. 140 g base(mass `m_b`) 위에 125 g counterweight(`m_w`)를 얹으며, counterweight를 어디에 두느냐에 따라 center of mass(CoM)가 정해진다. 숨은 parameter는 `θ = (m, μ, c_x, c_y)`로, total mass, block과 table 사이의 sliding friction, object frame에서 본 planar CoM이다. Total mass는 알려진 상수여서 `μ`와 `(c_x, c_y)`만 추정한다. Ground-truth `θ`는 data generation, training label, evaluation에만 쓰고 estimator input에는 넣지 않는다. TCP(tool center point)는 pushing tool의 기준점이다. Consumer는 state를 읽고 다음 push를 고르는 쪽으로, MPC planner(model predictive control. 가정한 dynamics model에서 candidate push를 rollout해 score를 매긴다), agentic system, VLM·VLA·WAM policy가 여기에 해당한다. Event prefix는 episode에서 지금까지 기록한 event의 list다. [Section 3.1](https://arxiv.org/pdf/2612.07122v1#page=3)

| 단계 | Input | Output |
| --- | --- | --- |
| Observation `o_t` | RGB image, language instruction, planar object pose `s_t`, robot state `r_t`, goal pose `g_t` | 그대로 consumer에 간다. Pose와 TCP position은 event encoder에도 들어간다 |
| Event encoder | 인접한 valid observation 두 개 | 12-scalar event `e_k` 하나 |
| Estimator (MLP) | 최근 event 30개, 12 × 30 = 360개 값 | log `μ`, `c_x/c_ref`, `c_y/c_ref`의 mean과 log-variance |
| Feasible assembly projection | Decoding한 friction과 CoM, 알려진 mass, block geometry | `b_t = [m, μ*, c_x*, c_y*]`와 log에 남기는 residual |
| Consumer (MPC, agent, VLM, VLA) | `o_t`와 `b_t` | 다음 push `a_t*` |
| Robot 또는 simulator | `a_t*` | `o_{t+1}`. Event가 하나 늘어난다 |

아래 단계는 Table 4의 real-robot trial 하나를 따라간다. Counterweight는 오른쪽에 있고 consumer는 MPC다.

1. **Planning 전에 probing한다.** Episode를 시작할 때는 interaction history가 없고, 정지 image만으로는 가능한 CoM 위치를 구분할 수 없다. Robot은 먼저 짧은 probing push 하나를 실행해(real robot에서는 20 mm) task planning 전에 물체를 한 번 움직인다. 이 push가 없으면 state는 고정된 geometric prior에서 시작하고, task push가 물체를 움직인 뒤에야 바뀐다. Probing의 contact point와 방향을 어떻게 정하는지는 논문에 명시되지 않았다. [Section 3.2](https://arxiv.org/pdf/2612.07122v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7)
2. **Observation마다 event를 만든다.** 전달된 observation 하나가 scalar 12개가 된다. Object frame에서 object origin 기준으로 본 TCP의 x·y position(m), 인접한 valid observation 사이의 물체 x·y displacement(m)와 yaw change(rad), 초 단위 timing 값 세 개(event interval, response duration, image age), binary flag 네 개(new RGB frame, valid RGB object pose, valid TCP data, valid object frame)다. Frame이 누락되면(Miss) 건너뛰고 양쪽 valid endpoint 사이의 displacement를 쓰며, response duration에는 실제 경과 시간을 남긴다. 움직임이 없는 valid frame(Zero)과 left-padding(Pad)은 flag로 구분한다. Contact force, explicit TCP velocity, counterweight의 appearance는 넣지 않는다. [Table S1](https://arxiv.org/pdf/2612.07122v1#page=11)
3. **Friction과 CoM을 regression한다.** 최근 T = 30개 event를 left-padding한 뒤 360개 값으로 flatten하고, continuous feature는 training split의 statistics로 standardize한다. Hidden width 128과 64, SiLU activation의 three-layer MLP(54,854 parameter)가 output 6개를 낸다. log `μ`, `c_x/c_ref`, `c_y/c_ref` 각각의 standardized mean과 log-variance이며, `c_ref`는 reference length다. Friction은 log-normal mean `exp(A_μ + V_μ/2)`로, CoM은 `c_ref · A_c`로 decoding한다. `A`와 `V`는 standardization을 되돌린 mean과 variance다. [Section 3.2](https://arxiv.org/pdf/2612.07122v1#page=4)
4. **Buildable한 configuration으로 projection한다.** Friction은 `[μ_min, μ_max]`로 clip한다. CoM 추정값 `ĉ`를 그 값이 뜻하는 counterweight position `w = (m ĉ − m_b c_b) / m_w`로 바꾼다. `c_b`는 base의 CoM이다. `w`를 counterweight가 놓일 수 있는 영역 `W`로 projection한 뒤 CoM을 `c* = (m_b c_b + m_w w*) / m`으로 다시 계산한다. Yaw inertia `I_zz`는 mass와 geometry에서 analytic하게 계산한다. 거리 `‖w − w*‖`는 audit용으로 log에 남긴다. Variance는 friction decoding과 logging에만 쓰므로 consumer는 deterministic한 scalar 네 개를 받는다. [Eq. 3](https://arxiv.org/pdf/2612.07122v1#page=5)
5. **State를 받아 planning한다.** MPC에서 `b_t`는 두 가지를 바꾼다. `c*` 주변에 생성하는 contact line과, `b_t`와 `I_zz`를 쓰는 quasi-static rollout dynamics다. Candidate push library, safety check, stopping criteria는 고정이고, planner는 target과의 predicted IoU가 가장 높은 candidate를 실행한다. Agentic system과 VLM policy에는 `b_t`를 text로 serialize해 현재 observation에 붙인다. VLA(vision-language-action)와 WAM(world action model) policy에는 language instruction에 붙인다. [Section 3.3](https://arxiv.org/pdf/2612.07122v1#page=5)
6. **실행하고, observation을 받고, 다시 계산한다.** 실행한 push는 새 observation과 event 하나를 만든다. `b_{t+1}`은 같은 weight로, 길어진 event prefix 전체에서 처음부터 다시 계산한다. Online training, recurrent hidden state, Bayesian filter가 없어서 decision 사이에 넘어가는 것은 raw event뿐이다. [Section 3.3](https://arxiv.org/pdf/2612.07122v1#page=5)
7. **종료하고 evaluation한다.** Real-robot trial은 push를 최대 5번 허용하고, pose threshold를 만족하면 일찍 끝난다. Terminal overlap과 pose error는 그 뒤에 사람이 annotation한 overhead image에서 잰다. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6)

**Training과 deployment의 차이.** 학습하는 것은 estimator뿐이다. Training data는 고정된 MPC가 independent scene에서 실행되는 동안 기록한 MuJoCo trajectory 148개이고(train 101, validation 23, test 24. Training split에 event 1,632개와 valid response interval 1,531개), label은 simulator의 ground-truth friction과 CoM이다. Loss는 standardize한 target 세 개에 같은 weight를 준 Gaussian negative log-likelihood이며 log-variance는 [−8, 4]로 clip한다. AdamW로 8,000 update, batch size 32, learning rate 10⁻³, weight decay 10⁻⁴다. Real robot용으로는 simulation checkpoint를 real trajectory 10개에서 얻은 real interaction response 23개와 simulation replay를 섞어 2,000 update fine-tuning한다. Deployment에서는 모든 weight를 freeze한다. Planner, agent, VLA·WAM policy는 이 연구에서 training 없이 그대로 쓴다. [Table S2](https://arxiv.org/pdf/2612.07122v1#page=12)

**Execution.** Simulation에서는 MuJoCo 3.3.7을 1 ms step으로 돌리고, FR3 arm을 10 ms 주기의 Cartesian impedance control로 구동한다. Step은 15 mm, peak speed는 0.10 m/s로 제한한다. RGB는 320 × 320, 10 Hz로 들어온다. Push는 planar TCP motion이다. Appendix G는 action을 현재 TCP에서 commanded endpoint까지의 planar offset으로 설명한다. 논문은 "10 by 7 action chunks at 0.25 s intervals"도 언급하지만 정의하지 않는다. Planning은 single-step이어서 MPC가 push 하나를 골라 실행하고 다음 observation에서 replanning한다. Event prefix에 valid motion이 없으면 estimator는 고정된 geometric prior로 fallback한다. Episode는 90 s와 high-level step 최대 20번을 허용하고 home pose로 돌아오며 끝난다. Real robot에서는 gripper에 pushing tool을 단 Franka Research 3가 cloth를 깐 table 위에서 3D-printed T-block을 밀고, stand 위에 올린 Intel RealSense D435i가 workspace를 본다. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.07122v1#page=5) · [Appendix G](https://arxiv.org/pdf/2612.07122v1#page=15)

**논문에 명시되지 않은 것.** Real robot의 controller와 control rate, real camera의 frame rate, RGB에서 object pose를 얻는 방법, real response 23개의 ground-truth label을 얻은 방법, replay를 섞는 비율, `μ_min`, `μ_max`, `c_ref`, FixedPrior의 값, MPC의 candidate library와 safety check, push가 실패하거나 contact를 잃었을 때의 처리, human intervention, language instruction의 문구, serialize한 state의 text 형식, agent의 prompt와 tool, VLM·VLA·WAM policy의 action interface다. 2026-12-07 기준으로 abstract에 적힌 project page에는 제목만 있었고, 그 GitHub repository에는 estimator code, weight, benchmark asset이 없었다.

## 검증 결과

VIP-Bench는 저자들이 직접 만든 benchmark다. Simulation의 FR3가 265 g T-block(outer dimension 200 × 200 × 40 mm, bar width 50 mm)을 target pose까지 민다. Target pose는 0.10–0.22 m 떨어져 있고 최대 60° 회전해 있으며, initial yaw는 random이다. Counterweight(30 × 30 × 15 mm, collision geometry 없음)는 T 모양 영역 안에서 uniform하게 sampling하고, table friction은 [0.30, 0.70]의 250개 값에서 sampling한다. T-Vis와 T-Hid는 scene, initial pose, target, physics가 같고 counterweight를 rendering하는지만 다르다. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=5)

모든 표에 두 종류의 metric이 나오며 따로 읽어야 한다. IoU는 물체와 target의 terminal overlap 평균(intersection over union)이고, IoP(intersection over object area), translation error, yaw error와 함께 보고된다. SR은 strict success다. Simulation에서는 terminal error가 7 mm와 7° 이하이고, 물체가 10 mm 이상 들리지 않으며, arm이 home으로 돌아와야 success다. Real robot에서는 IoU와 pose error를 annotation한 overhead image에서 구하고, SR은 execution log에서 계산했다고 적혀 있으며 Table 3에서는 side-view RealSense D435i로 task-level placement criteria에 따라 판정했다고 한다. 이 criteria의 threshold는 나와 있지 않다. 어느 표에도 variance나 confidence interval은 없다. [Section 4.1](https://arxiv.org/pdf/2612.07122v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07122v1#page=7)

State source 세 가지가 반복해서 나온다. FixedPrior는 nominal friction과 CoM을 episode 내내 고정하고, AP-SysID는 interaction으로 이를 update하며, OraclePrior(real robot에서는 Oracle)는 ground-truth 값을 MPC에 주는 privileged reference다. PyRUA-Lean과 PhyAgentOS는 API model backend 위에서 prompt와 tool interface로 robot을 움직이는 agentic framework다. 논문은 그 내부를 설명하지 않으며 PyRUA-Lean은 citation 없이 이름만 나온다. 아래 표의 각 칸에서 따로 표시하지 않으면 첫 값이 T-Vis, 둘째 값이 T-Hid다.

| 환경 | 비교 조건 | 평균 IoU (%) | SR (%) | 원문 |
| --- | --- | --- | --- | --- |
| **Simulation · VIP-Bench**, MuJoCo, FR3. Suite당 15 episode | 같은 single-step MPC, FixedPrior → AP-SysID | 36.64 → **47.03**, 34.29 → **44.74**. OraclePrior 62.34, 60.12 | 둘 다 0.0 → 6.7 (0/15 → 1/15). OraclePrior 40.0, 46.7 | [Table 1](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **같은 환경**, random counterweight. Suite당 paired episode 30개 | 같은 MPC, FixedPrior → AP-SysID | 36.78 → 42.57, 38.56 → 43.10 | 6.7 → 3.3, 10.0 → 10.0 | [Table 2](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **같은 환경**. Suite당 15 episode | CoM만 update / friction만 update / 둘 다 update | 46.19 / 36.42 / 47.03, 44.14 / 36.73 / 44.74 | 둘 다 6.7 / 0.0 / 6.7 | [Table S8](https://arxiv.org/pdf/2612.07122v1#page=14) |
| **같은 환경**, DeepSeek V4.1 Flash 기반 agentic system. Suite당 15 episode | State text 없음 → 있음 | PyRUA-Lean 50.56 → 57.85, 42.87 → 52.09. PhyAgentOS 58.30 → 57.89, 59.16 → 64.86 | PyRUA-Lean 13.3 → 20.0, 0.0 → 6.7. PhyAgentOS 20.0 → 6.7, 13.3 → 20.0 | [Table 1](https://arxiv.org/pdf/2612.07122v1#page=6) |
| **Real robot · FR3**, pushing tool, counterweight 왼쪽 또는 오른쪽. Row당 5 trial | MPC, Oracle vs FixedPrior | 왼쪽 73.6 vs 16.0. 오른쪽 68.4 vs 58.8 | 왼쪽 100.0 vs 0.0. 오른쪽 80.0 vs 40.0 | [Table 3](https://arxiv.org/pdf/2612.07122v1#page=7) |
| **같은 환경**, counterweight 오른쪽. Row당 3 trial | MPC, FixedPrior → SysID (probing push 없음) → AP-SysID (20 mm probing push) | 38.3 → 56.0 → **74.6** | 33.3 → 66.7 → 100.0 (1/3 → 2/3 → 3/3) | [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7) |
| **같은 환경**. Row당 3 trial | PhyAgentOS와 zero-shot VLM policy (Claude-Opus 5.5), AP-SysID 없음 → 있음 | PhyAgentOS 31.8 → 56.9. VLM 24.7 → 31.2 | PhyAgentOS 0.0 → 66.7. VLM 0.0 → 0.0 | [Table 4](https://arxiv.org/pdf/2612.07122v1#page=7) |

Estimator 자체의 accuracy는 closed-loop 실행 없이 offline으로 잰다. Error는 한 trajectory 안에서 저장된 event prefix에 대해 평균한 뒤 trajectory 사이에서 다시 평균한다. [Appendix E](https://arxiv.org/pdf/2612.07122v1#page=13)

| Offline test set | Metric | FixedPrior | AP-SysID (projected) | 원문 |
| --- | --- | --- | --- | --- |
| **Offline · simulation**, test trajectory 28개, prefix 461개 | Planar CoM error (mm) | 39.750, 38.154 | 28.806, 26.370 | [Table S5](https://arxiv.org/pdf/2612.07122v1#page=13) |
| **같은 set** | Friction MAE | 0.10172, 0.10929 | 0.11608, 0.13084 | [Table S6](https://arxiv.org/pdf/2612.07122v1#page=13) |
| **Offline · real held-out**, trajectory 4개, prefix 7개, training에서 본 physical identity 2개 | Planar CoM error (mm) | 42.007 | 7.331 | [Table S5](https://arxiv.org/pdf/2612.07122v1#page=13) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**다른 consumer.** Agent backend를 GPT-6.1-Sol로 바꾸면 네 비교 모두에서 IoU가 올랐다. 예를 들어 T-Hid의 PyRUA-Lean은 61.66%에서 70.19%가 됐다. 두 backend를 합치면 IoU는 8개 비교 중 7개에서, strict success는 5개에서 좋아졌다. Frozen VLA와 WAM policy 6개를 training에 없던 embodiment에서 zero-shot으로 돌리면 state text 없이 IoP가 9.04–9.22%였다. State text를 붙이면 6개 중 5개가 올랐고(VPP2는 T-Vis에서 9.11%에서 24.80%로) π₀.₅는 9.04%에 머물렀다. [Table S13](https://arxiv.org/pdf/2612.07122v1#page=17) · [Table S3](https://arxiv.org/pdf/2612.07122v1#page=12)

**다른 estimator와 input.** Probing을 끄고 같은 MPC를 쓰면 AP-SysID의 IoU는 47.07%와 44.42%, RMA-style estimator는 36.51%와 36.46%, Phys2Real-adapted variant 세 개는 34.78%에서 39.44% 사이였다. 이 baseline들은 저자들이 adapt해서 다시 구현한 것이고, Phys2Real variant는 friction을 0.5로 고정한다. Estimator backbone 중에서는 explicit TCP velocity가 없는 MLP가 random setting에서 IoU가 가장 높았고(42.57%, 43.10%), fixed-location setting에서는 full history를 읽는 GRU가 더 높았다(45.25%, 46.58% vs 41.80%, 40.17%). Planar 2D simulation에서 event에 estimated contact force를 더하면 평균 IoU가 1.37, 1.44 point 낮아졌고, 저자들은 이 비교를 inconclusive라고 적었다. [Table S11](https://arxiv.org/pdf/2612.07122v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.07122v1#page=8) · [Table S4](https://arxiv.org/pdf/2612.07122v1#page=13)

## 추가 분석

AP-SysID가 겨냥한 문제는 appearance가 plan을 정하지만 숨은 mass 분포가 결과를 정하는 상황이다. 가져갈 부분은 estimator를 둘러싼 interface contract다. Physical meaning이 있는 scalar 몇 개, 그 값을 buildable한 범위로 유지하면서 raw estimate를 얼마나 당겼는지 log에 남기는 projection, hidden state가 쌓이지 않도록 raw event에서 매번 다시 계산하는 방식이다. 같은 숫자를 MPC는 model parameter로, agent는 text 한 줄로 받는다.

**한계(저자).** 논문에 limitations section은 없지만, 저자들은 random episode 30개가 independent physical identity 30개가 아니라 paired run이고 force input 비교가 inconclusive라고 적었다.

**한계(필자의 판단).** 근거가 뒷받침하는 것은 CoM identification이지 friction identification이 아니다. Friction error는 fixed prior보다 크고, friction만 update하면 IoU가 −0.22, +2.44 point 변한다. Probing push만의 효과는 real robot에서만, counterweight 위치 하나의 3 trial로 분리됐다. 같은 조건으로 보이는 real-robot baseline(MPC, FixedPrior, counterweight 오른쪽)의 IoU는 Table 3에서 5 trial로 58.8%, Table 4에서 3 trial로 38.3%였다. [Table S6](https://arxiv.org/pdf/2612.07122v1#page=13) · [Table S8](https://arxiv.org/pdf/2612.07122v1#page=14) · [Table 3·4](https://arxiv.org/pdf/2612.07122v1#page=7)

**확인 제안.** VIP-Bench의 MPC 비교를 같은 paired scene에서 probing push를 켠 경우와 끈 경우로 돌리고, episode별 IoU와 strict success 차이를 보고하면 된다. 논문은 main simulation table에서 probing을 썼는지 밝히지 않았고, probing을 끈 run(Table S11의 47.07%, 44.42%)이 Table 1(47.03%, 44.74%)과 거의 같다. 이 비교를 하면 task push가 이미 만들어 내는 event에 더해 probing push가 얼마나 기여하는지 알 수 있다. [Table S11](https://arxiv.org/pdf/2612.07122v1#page=15)

### 관련 논문

- [6D 힘과 토크로 휴머노이드와 운반 물체의 운동을 연결하는 방법](/paper/p/2612.07233/)
- [SWAP이 마찰을 바꿔 한 번의 밀기에서 얻는 정보를 검증하는 법](/paper/p/2612.11970/)
- [Metamorphysics에서 예측한 파지를 실물로 검증한 결과](/paper/p/2612.29337/)
