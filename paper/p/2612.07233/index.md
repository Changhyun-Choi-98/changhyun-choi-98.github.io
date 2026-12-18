---
layout: paper-brief
nav_exclude: true
section: paper
title: "Compositional Embodied World Models via Implicit Coupling"
description: "Coupling humanoid and payload models through a 6D wrench cut 32-step prediction MSE by 63.9–77.1% in MuJoCo, even as global position error grew."
paper_id: arxiv:2612.07233
permalink: /paper/p/2612.07233/
comment_id: paper-2612.07233
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
math: true
authors: [Shaopeng Yi, Chunyan Wang, Wei Dong]
affiliations: ["Beijing Institute of Technology, Zhuhai", "National Key Lab of Autonomous Intelligent Unmanned Systems", "School of AI, Beijing Institute of Technology"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07233v1
aliases: [compositional world model, linearized implicit coupling, 6D wrench interface, gradient recomputation]
resource_links: []
summary: "The paper joins a frozen Unitree G1 world model and a separately trained payload model through the 6D wrench at one torso attachment point and resolves their within-step dependence with a single 6×6 linear solve. In MuJoCo it cut 32-step normalized prediction MSE by 63.9–77.1% against ignoring the payload for three payloads, while world-frame root position error grew and no real robot or control use was tested."
summary_ko: "Frozen Unitree G1 world model과 따로 학습한 payload model을 torso attachment point 하나의 6D wrench로 연결하고, 한 step 안의 상호 의존을 6×6 linear solve 한 번으로 푼다. MuJoCo의 payload 3종에서 payload를 무시한 model보다 32-step normalized prediction MSE를 63.9–77.1% 줄였지만, world-frame root 위치 오차는 커졌고 real robot이나 제어 적용은 시험하지 않았다."
paper_format: method
paper_tags: [domain.robotics, domain.machine-learning, topic.embodied-ai, topic.robot-learning, contribution.method, family.world-model, learning.supervised-learning, goal.generalization, goal.compute-efficiency]
featured_tags: [family.world-model, armmodel.unitree-g1, signal.6d-wrench, sim.mujoco]
conditions:
  - label: "Composed G1–payload world model · frozen nominal G1 MLP plus zero-wrench response · one 6×6 linearized coupling solve per 20 ms step"
    source: "Sections IV–VI, Algorithms 1–2 and Fig. 1"
    tags: [methodrole.proposed-method, lineage.world-model, lineage.pretrained, family.world-model, backbone.mlp, objective.forward-dynamics, adapt.frozen-backbone, adapt.module-addition, adapt.input-extension, embodiment.humanoid, armmodel.unitree-g1, sim.mujoco]
  - label: "Response and payload training · paired forced/unforced MuJoCo rollouts (72/18/18 episodes) and moving-base payload excitation (140/28/28 episodes)"
    source: "Sections IV.B–C and Appendix A"
    tags: [methodrole.proposed-method, learning.supervised-learning, objective.forward-dynamics, backbone.mlp, datasource.simulation-data, sim.mujoco, alignment.paired, dataunit.episode, split.episode-split, embodiment.humanoid, armmodel.unitree-g1]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.simulated, use.training-target, stage.training-only]
  - label: "MuJoCo · G1 with inverted pendulum (1 DoF, 3 kg) · action replay, stiffness ratio 1.5 and 3.0, 24 episodes each · H32 MSE 3.401 → 0.780 at 3.0"
    source: "Table III, Table V and Fig. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, protocol.open-loop-prediction, exposure.zero-shot, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-combination, object.articulated-object, statistics.confidence-interval, statistics.paired-trials, metric.pose-error, metric.rmse]
  - label: "MuJoCo · G1 with rigid yoke (0 DoF, 2 and 3 kg) and swinging yoke (2 DoF, 2 kg) · walking-clip action replay, 8 phases · H32 MSE −63.9% to −75.4%"
    source: "Tables III–IV and Fig. 2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, embodiment.humanoid, armmodel.unitree-g1, task.locomotion, protocol.open-loop-prediction, exposure.zero-shot, unseen.unseen-combination, object.rigid-object, object.articulated-object, statistics.confidence-interval, statistics.paired-trials, metric.pose-error]
  - label: "MuJoCo · pendulum · Actor imagination, policy acts on predicted states · Linearized − Frozen G1 −0.172 and −0.178, 95% intervals include 0"
    source: "Table V and Fig. 3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, armmodel.unitree-g1, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, statistics.confidence-interval, statistics.paired-trials]
  - label: "Baselines · Frozen G1, One-way, Explicit, Relaxed (4 updates, β = 0.35) and a separately trained Joint pendulum model on the same cohorts"
    source: "Section VII.A, Tables III–V and Fig. 3"
    tags: [methodrole.baseline, family.world-model, evalenv.simulation, sim.mujoco, armmodel.unitree-g1, mechanism.iterative-refinement, protocol.open-loop-prediction, protocol.closed-loop-rollout, statistics.confidence-interval]
  - label: "Privileged reference · OracleW feeds recorded native wrenches to the response model · OOD pendulum replay H32 MSE 0.780"
    source: "Section VII.B"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.unitree-g1, protocol.open-loop-prediction]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.simulated, origin.privileged, stage.inference-only]
  - label: "Wrench accuracy · OOD pendulum replay · vertical force RMSE 3.764 N without contact, 378.10 N over 13 ground-impact steps"
    source: "Section VII.B and Table VI"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, metric.rmse, taskgen.force-estimation, probe.error-analysis, auditoutcome.failure-mode]
    sensors:
      - [modality.force-torque, signal.6d-wrench, origin.simulated, use.reference-measurement, stage.offline-assessment]
  - label: "Gradient checks · AD vs float64 finite differences on 12 states and one-step MuJoCo finite differences on 24 OOD pendulum states"
    source: "Section VII.D, Fig. 5 and Appendix B"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, exposure.out-of-distribution, statistics.confidence-interval]
  - label: "Runtime · RTX 5090, FP32, batch 1 · one-step core forward 607.99 ms unoptimized → 13.48 ms with recomputation · backward not reported"
    source: "Fig. 6 and Table VII"
    tags: [methodrole.proposed-method, evalenv.simulation, metric.latency, metric.memory-footprint, goal.compute-efficiency]
figures:
  - image: /paper/p/2612.07233/images/implicit-coupling-overview.png
    alt:
      en: "Left: G1 rollouts carrying an inverted pendulum, a rigid eccentric yoke and a swinging yoke over 32 steps. Right: nominal robot, wrench response and payload models feeding a 6D coupling solve, a synchronized robot and payload update and the joint next state, with on-demand gradient recomputation below."
      ko: "왼쪽은 inverted pendulum, rigid eccentric yoke, swinging yoke를 단 G1의 32-step rollout이다. 오른쪽은 nominal robot, wrench response, payload model이 6D coupling solve와 synchronized robot·payload update를 거쳐 joint next state로 이어지는 흐름이고, 아래에 on-demand gradient recomputation이 있다."
    caption:
      en: "Read the middle row of the right panel from left to right. The step-start input xₖ enters the 6D coupling solve, then the robot G and the payload P are both re-evaluated from the same xₖ with the solved wrench W₁, and the joint next state becomes the next step's input. The dashed box runs only during backpropagation. The rollouts on the left are offset horizontally for display."
      ko: "오른쪽 가운데 줄을 왼쪽에서 오른쪽으로 읽는다. Step 시작 입력 xₖ가 6D coupling solve에 들어가고, 풀어 낸 wrench W₁로 robot G와 payload P를 같은 xₖ에서 다시 평가한 뒤, joint next state가 다음 step의 입력이 된다. 점선 상자는 backpropagation 때만 실행된다. 왼쪽 rollout은 보기 쉽게 가로로 밀어 그렸다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.07233v1#page=3
  - image: /paper/p/2612.07233/images/implicit-coupling-pendulum-horizon-mse.png
    alt:
      en: "Four log-scale panels of pendulum G1 endpoint MSE at control steps 1, 8, 16 and 32 for action replay and Actor imagination at in-distribution and out-of-distribution stiffness, with a strip under each panel for Explicit and its finite-rollout counts."
      ko: "Action replay와 Actor imagination, in-distribution과 out-of-distribution stiffness 조합 네 개에 대해 control step 1, 8, 16, 32의 pendulum G1 endpoint MSE를 log scale로 그린 panel 네 개. 각 panel 아래에 Explicit의 결과와 유한한 rollout 수가 있다."
    caption:
      en: "Top row is action replay, bottom row Actor imagination; left is in-distribution stiffness, right out-of-distribution. Compare dark-blue Linearized with gray Frozen G1: at step 32 the gap is clear under replay but lies inside the shaded 95% bands under imagination. The red strip under each panel is Explicit, and the numbers count finite rollouts out of 24."
      ko: "위 줄은 action replay, 아래 줄은 Actor imagination이고, 왼쪽은 in-distribution, 오른쪽은 out-of-distribution stiffness다. 짙은 파랑의 Linearized와 회색의 Frozen G1을 비교하면, step 32의 차이가 replay에서는 뚜렷하지만 imagination에서는 음영으로 표시한 95% 구간 안에 들어간다. 각 panel 아래 빨간 띠는 Explicit이고, 숫자는 24개 중 유한한 값으로 끝난 rollout 수다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07233v1#page=9
---

## At a Glance

- **Problem.** A world model learned for one robot no longer describes the system once a new object is attached, and retraining for every robot–object assembly needs new data. Joining two separately trained models is not enough either: within one step each model's output is the other's input, and when this feedback is non-contractive a single explicit exchange diverges.
- **Contribution.** The authors compose a frozen Unitree G1 world model, a separately trained external-wrench response for it and a separately trained payload model through one 6D wrench port on the torso, without training any of them together.
- **Novelty.** Each 20 ms step linearizes the payload's reaction once at zero wrench, solves one 6×6 linear system for the wrench and re-evaluates both models from the same start state. Gradients differentiate exactly this executed solve, including the term in which the Jacobian itself changes with the input, and the local derivative graph is rebuilt only during backpropagation.
- **Evidence.** In MuJoCo with recorded actions replayed, the 32-step normalized prediction MSE fell by 63.9–77.1% against a G1 model that ignores the payload, for an inverted pendulum (24 episodes) and two yokes (6–7 of 8 phases). One forward step took 13.48 ms on an RTX 5090 against 607.99 ms for the unoptimized implementation; backward time is not reported.
- **Limitation.** World-frame root position error grew by 4.67–9.61 cm, and when the policy acted on the model's own predictions the 95% interval of the gain included zero. There is no real robot and the model was not used for control or planning. The wrench is a simulator quantity, only its vertical force accuracy is reported, and the contact-free payload prior fails at ground impact.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The composed model predicts one 20 ms step of a G1 that carries a payload. Three frozen models each predict their own part, and a small solver finds the one 6D wrench on which both sides agree. The walk-through follows one step with the inverted pendulum. [Fig. 1, p. 3](https://arxiv.org/pdf/2612.07233v1#page=3) · [Sections III–V, pp. 3–5](https://arxiv.org/pdf/2612.07233v1#page=3)

**Setting and inputs.** Everything runs in MuJoCo on a Unitree G1 with a floating base and 29 actuated joints. One control step lasts $$h = 0.02$$ s, which MuJoCo simulates as four 5 ms microsteps, and a rollout lasts H = 32 steps (0.64 s). The models read the simulator state directly; no images or physical sensors are involved. The step-start input is $$x = (s_G, s_P, a, \kappa, \xi)$$. [Section III, p. 3](https://arxiv.org/pdf/2612.07233v1#page=3)

| Input | Meaning | Size or units |
| --- | --- | --- |
| $$s_G$$ | Root position and linear velocity (world frame), unit quaternion, root angular velocity (body axes), 29 joint positions and velocities | 71 stored, 70 local coordinates |
| $$a$$ | Normalized actuator command; whether it is a PD target or a torque is not specified in the paper | 29 |
| $$\xi$$ | Robot context: friction, 29 encoder biases, center-of-mass offset | 33 |
| $$s_P$$ | Payload hinge angles and rates: none for the rigid yoke, $$(\theta, \dot\theta)$$ for the pendulum, two pairs for the swinging yoke | 0, 2, 4 |
| $$\kappa$$ | Mass $$m$$, hinge-to-CoM distance $$l$$, hinge inertia $$I_h$$, stiffness $$k_\theta$$, damping $$b_\theta$$ | kg, m, kg·m², N·m/rad, N·m·s/rad |

In the tests the pendulum has m = 3 kg, l = 0.35 m and damping 6 N·m·s/rad, and it pivots about the torso's local +y axis at torso coordinates (0, 0, 0.520) m. Its stiffness is set by $$k_\theta/(mgl)$$ = 1.5, inside the training range 1.1–2, or 3.0, outside it. [Section VII.A, p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

**Payload to robot: a 6D wrench.** $$W = [F^\top, \tau^\top]^\top \in \mathbb{R}^6$$ is the force (N) and torque (N·m) that the payload exerts on the robot. The attachment frame M has the torso's orientation and sits at a fixed body offset $$r_T$$, so $$p_M = p_T + R_T r_T$$ and $$v_M = v_T + \omega_T \times (R_T r_T)$$. The wrench for one step is the mean of four microstep-start samples, each first moved into the attachment frame $$M_0$$ at the start of the step with the transport operator $$\mathcal{T}$$:

$$
\begin{gathered}
W_t = \frac{1}{4}\sum_{j=0}^{3} \mathcal{T}_{M_j \to M_0}(W_{t,j}),\\
F^{t} = R_t^\top R_s F^{s},\\
\tau^{t} = R_t^\top\big(R_s \tau^{s} + (p_s - p_t)\times R_s F^{s}\big).
\end{gathered}
$$

It is therefore a 20 ms mean rather than an instantaneous value, and $$hW_t$$ is a rectangular-rule impulse. The samples are the simulator's internal payload force and torque; no physical force/torque sensor is involved. The networks see the scaled wrench $$w = S_W^{-1}W$$, where $$S_W$$ is a fixed diagonal matrix whose values are not given. The two yokes mount at a shoulder site N, and their wrench is moved to the torso port O with $$r_{ON} = (0, -0.088, -0.215)$$ m, which adds $$r_{ON}\times F$$ to the moment. [Section III.C, p. 4](https://arxiv.org/pdf/2612.07233v1#page=4) · [Appendix A, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11)

**Robot to payload: 15 motion features.** The robot does not pass a twist. It passes features in $$M_0$$ axes computed from the attachment state at the start of the step (subscript 0) and at a candidate end state (subscript 1), with $$g^w = (0, 0, -9.81)$$ m/s²:

$$
\begin{gathered}
f_0 = R_0^\top\big((v_1 - v_0)/h - g^w\big),\\
\omega_0^0 = R_0^\top \omega_0,\quad
\alpha_0 = R_0^\top(\omega_1 - \omega_0)/h,\\
v_0^0 = R_0^\top v_0,\quad
g_0 = R_0^\top g^w.
\end{gathered}
$$

These are the specific force, angular velocity, angular acceleration, linear velocity and gravity direction, three numbers each. [Eq. 11, p. 4](https://arxiv.org/pdf/2612.07233v1#page=4)

**Three frozen models.** [Section IV, pp. 4–5](https://arxiv.org/pdf/2612.07233v1#page=4) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

| Model | Receives | Returns | Origin and size |
| --- | --- | --- | --- |
| Nominal G1 model $$f_G$$ ("Model A") | Heading-relative robot state features, $$a$$, $$\xi$$ | Velocity and displacement corrections, integrated semi-implicitly into the unloaded next state $$s_G^{\mathrm{nom}}$$ | Taken from the independent SuperMimic-Reproduced implementation, not trained in this paper. 133–2048–2048–2048–70 MLP plus a termination head, 8,815,111 parameters |
| Wrench response $$\mathcal{A}_G$$ | Context $$c \in \mathbb{R}^{115}$$ (robot features, action, attachment position, 6-number orientation, linear velocity, half the angular velocity) and $$w$$ | 70-D state correction | 121–128–128–70 SiLU MLP $$N_\eta$$, 41,158 parameters |
| Payload model $$f_P$$ | $$s_P$$, the 15 motion features, $$\kappa$$ | Next payload state and reaction wrench $$\hat{W}$$ | Analytical prior integrated over the microsteps plus learned residual heads. Pendulum: 22 inputs, two 128-wide layers, heads of size 2 and 6, 20,488 weights. Rigid yoke: prior only. Swinging yoke: residual size not given |

The response network is evaluated twice and the results are subtracted, so a zero wrench returns the frozen nominal prediction exactly:

$$
\begin{gathered}
\mathcal{A}_G(c, W) = D_e\big[N_\eta(c, S_W^{-1}W) - N_\eta(c, 0)\big],\\
G(x, W) = s_G^{\mathrm{nom}} \oplus_w \mathcal{A}_G(c, W).
\end{gathered}
$$

Here $$\oplus_w$$ adds the position, velocity and joint parts and rotates the orientation by left multiplication in the world frame. $$D_e$$ is diagonal with scales (0.05, 0.1, 0.5, 1, 0.1, 2) for root position, orientation, linear velocity, angular velocity, joint positions and joint velocities. Because both terms share weights, no special zero-wrench branch is needed and the sensitivity at W = 0 stays smooth. [Eqs. 5, 14–15, pp. 3–4](https://arxiv.org/pdf/2612.07233v1#page=4)

**How the two learned parts were trained.** The response model was trained on pairs of MuJoCo rollouts that start from the same state and execute the same actions, one with applied wrenches ($$s^W$$) and one without ($$s^0$$). The model is rolled out the same way, and the loss matches its predicted wrench-induced shift to the simulator's shift, which keeps Model A's own prediction error out of the target:

$$
\begin{gathered}
L_G^{(k)} = \Big\langle \big[D_e^{-1}\{d_w(\hat{s}^W, \hat{s}^0) - d_w(s^W, s^0)\}\big]^2 \Big\rangle_m,\\
L_{\mathrm{anchor}} = \lambda_1 L_G^{(1)} + \lambda_8 L_G^{(8)} + \lambda_{16} L_G^{(16)}.
\end{gathered}
$$

It used 72/18/18 train/validation/test episodes. $$\lambda_1$$ was set from the initial gradient norms; $$\lambda_8$$, $$\lambda_{16}$$, the distribution of applied wrenches, the optimizer and the number of epochs are not specified in the paper. The payload model was trained alone on prescribed moving-base excitations (140/28/28 episodes). Its outputs are the prior plus scaled residuals, for example $$\hat{W} = W_{\mathrm{prior}} + S_W r_W(z_P)$$, and a masked autoregressive loss compares them with the simulator's payload state and averaged reaction wrench:

$$
L_P = \langle[D_P^{-1}(\hat{s}_P - s_P)]^2\rangle_m + \langle[S_W^{-1}(\hat{W} - W)]^2\rangle_m.
$$

Model A is never updated, and no weight changes after the three models are composed. [Eqs. 16–19, pp. 4–5](https://arxiv.org/pdf/2612.07233v1#page=5) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

**One control step.** Algorithm 1 runs the following for every 20 ms step. [Section V and Algorithm 1, p. 5](https://arxiv.org/pdf/2612.07233v1#page=5)

1. **Nominal prediction.** Run $$f_G$$ once to get $$s_G^{\mathrm{nom}}$$. Store the attachment geometry, response context and zero-wrench response in a cache $$C(x)$$ of 11 tensors.
2. **Reaction map.** For a trial wrench W, the robot moves to $$G(x, W)$$, the extractor $$\mathcal{E}$$ turns the start and end states into the 15 features, and the payload model returns its next state and reaction, $$(P, \Phi)(x, W) = f_P(s_P, \mathcal{E}(s_G, G(x, W)), \kappa)$$. A consistent step needs $$W^* = \Phi(x, W^*)$$. On 24 out-of-distribution pendulum start states, the Jacobian $$D_w\phi(x, 0)$$ had a mean spectral radius of 3.53, so feeding the reaction straight back amplifies the mismatch instead of shrinking it. [p. 8](https://arxiv.org/pdf/2612.07233v1#page=8)
3. **Linearize at zero wrench.** In scaled units, $$\phi(x, w) = S_W^{-1}\Phi(x, S_W w)$$. Compute $$b = \phi(x, 0)$$, the payload's reaction if the robot moved as if unloaded, and the 6×6 Jacobian $$J = D_w\phi(x, 0)$$ with six automatic-differentiation passes.
4. **Solve once.** Solve $$(I - J)w_1 = b$$ with a dense 6×6 solve and set $$W_1 = S_W w_1$$. This is one Newton step on $$W - \Phi(x, W) = 0$$ from $$W_0 = 0$$, not an iterative solver. It requires $$I - J$$ to be nonsingular and well conditioned; the paper does not describe a fallback.
5. **Synchronized update.** From the same start input x, evaluate $$\hat{s}_G' = G(x, W_1)$$ and $$(\hat{s}_P', W_{\mathrm{check}}) = f_P(s_P, \mathcal{E}(s_G, \hat{s}_G'), \kappa)$$. The robot keeps $$W_1$$, $$W_{\mathrm{check}}$$ only measures the remaining mismatch, and no extra control interval is simulated.
6. **Diagnostics.** $$r_{\mathrm{lin}} = (I - J)w_1 - b$$ is the solver error, $$r_T = \phi(x, w_1) - (b + Jw_1)$$ is the linearization remainder, and $$r_{\mathrm{nl}} = \phi(x, w_1) - w_1 = r_T - r_{\mathrm{lin}}$$. A near-zero $$r_{\mathrm{lin}}$$ with a nonzero $$r_{\mathrm{nl}}$$ points to the linearization, not the solver.
7. **Next step.** $$(\hat{s}_G', \hat{s}_P')$$ becomes the next start state, and the loop repeats for 32 steps without reading the simulator again. The next action is either the recorded native action (*action replay*) or the output of the Actor policy given the predicted state (*Actor imagination*). The paper does not describe where the Actor comes from or how it was trained.

**Gradients through the step.** Differentiating $$A_{\mathrm{lin}}w_1 = b$$ with $$A_{\mathrm{lin}} = I - J$$ gives

$$
A_{\mathrm{lin}}\,dw_1 = db + (dJ)\,w_1,\qquad
A_{\mathrm{lin}}^\top \lambda = \bar{w},\quad \bar{b} = \lambda,\quad \bar{J} = \lambda w_1^\top.
$$

The $$(dJ)w_1$$ term contains the mixed second derivatives $$D_x D_w \phi$$, that is, how the coupling Jacobian itself moves with the state, action and parameters. Unlike implicit differentiation at a converged fixed point, as in deep equilibrium models, this is the exact derivative of the single solve that was executed. To avoid keeping this higher-order graph in the forward pass, a custom autograd operator runs steps 3–6 with gradient recording off and saves only $$C(x)$$. During backpropagation it turns the cache entries that need gradients into leaf variables, rebuilds the local graph through J, the solve and the outputs, computes the vector–Jacobian products $$\bar{C}_i = \sum_o (D_{C_i} y_o)^\top \bar{y}_o$$ and returns them to the outer graph. $$f_G$$ is not re-run, and because $$s_G^{\mathrm{nom}}$$ stays in the outer graph, gradients still flow through it. The solve costs $$O(6^3)$$ regardless of the 70-D robot state, and the main cost is the six passes that build J. [Section VI and Algorithm 2, p. 6](https://arxiv.org/pdf/2612.07233v1#page=6)

On an RTX 5090 (FP32, batch 1, median of five timed runs, out-of-distribution pendulum with recorded actions), the core forward time of one step, which includes $$f_G$$ but excludes the Actor, host transfers, cold compilation and backward differentiation, fell from 607.99 ms for the unoptimized linearized implementation to 13.48 ms with reverse-mode recomputation (Rev-AD) and 13.64 ms with forward-mode recomputation (Fwd-AD). Both are below the 20 ms control period, 45.1× faster than the unoptimized version and 4.6× faster than Relaxed (62.24 ms). For 32 steps the times were 19,246.44 ms and 432.77 ms, and one-step peak GPU memory fell from 173.05 to 139.75 MiB. The time of the backward pass, where the recomputation happens, is not reported. [Fig. 6, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11) · [Table VII, p. 12](https://arxiv.org/pdf/2612.07233v1#page=12)

**Use of the model.** All results are open-loop predictions in MuJoCo. The composed model was not used for policy learning, model predictive control or planning, and no real robot was tested; the authors list these, together with contact-aware payload priors and multiple ports, as future work. [Section VIII, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

## Evidence

Every result compares the composed model's 32-step prediction with a native MuJoCo rollout of the same robot carrying the payload. The pendulum uses 24 native episodes per stiffness ratio over three LAFAN1 reference motions, in both evaluation modes. The yokes use eight registered phases of one walking clip with recorded actions and keep only windows with a complete native 32-step reference and no extra payload contact or joint-limit activation. The main metric is the MSE of the normalized 70-D robot error $$e_G$$ at step 32 (H32). Intervals are paired 95% bootstrap intervals over episodes (4,000 resamples) or phase blocks (10,000); they reflect held-out episodes or phases for one set of trained weights, with no seed repetition. [Section VII.A, p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

The baselines reuse the same frozen models where they apply. *Frozen G1* ignores the payload. *One-way* moves the payload with the nominal G1 motion but feeds no reaction back. *Explicit* performs one unsynchronized exchange. *Relaxed* starts from zero wrench, runs four under-relaxed fixed-point updates (β = 0.35) and then re-evaluates both models synchronously. *Joint* is a separately trained end-to-end pendulum model whose design is not described. *OracleW* feeds the recorded native wrench to the response model, a privileged reference. [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7)

| Payload · MuJoCo, action replay | H32 MSE, Frozen G1 → Linearized | Paired difference [95%] | Root position error | Used / planned |
| --- | --- | --- | --- | --- |
| Inverted pendulum, 1 DoF, 3 kg, stiffness ratio 3.0 | 3.401 → 0.780 (−77.1%) | −2.621 [−4.475, −1.229] | +4.67 cm | 24/24 episodes |
| Rigid eccentric yoke, 0 DoF, 2 kg | 1.444 → 0.355 (−75.4%) | −1.089 [−1.467, −0.836] | +5.95 cm | 7/8 phases |
| Rigid eccentric yoke, 0 DoF, 3 kg | 2.611 → 0.943 (−63.9%) | −1.668 [−2.538, −0.999] | +9.61 cm | 7/8 phases |
| Swinging yoke, 2 DoF, 2 kg | 1.294 → 0.444 (−65.7%) | −0.851 [−1.013, −0.694] | +6.73 cm | 6/8 phases |

Source: [Table III, p. 8](https://arxiv.org/pdf/2612.07233v1#page=8). The root column is the change in world-frame endpoint root position error, Linearized minus Frozen G1, so a positive value means a larger error. The root velocity error also grew, by +0.006 to +0.246 m/s. The authors attribute this to root-velocity bias that accumulates in the open-loop rollout while the joint and attitude coordinates improve. On the swinging yoke, feeding the reaction back reduced the fore and aft hinge mean absolute errors from 0.245 and 0.392 rad (One-way) to 0.105 and 0.100 rad. [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7)

| Check | Setting and comparison | Result | Source |
| --- | --- | --- | --- |
| Policy acts on predictions | Pendulum, Actor imagination, 24 episodes per ratio · Linearized − Frozen G1 | Ratio 1.5: −0.172 [−0.599, 0.085]. Ratio 3.0: −0.178 [−0.649, 0.099]. Both include 0, whereas replay gives −2.50 and −2.62, both below 0. Against Relaxed, all four intervals include 0 | [Table V, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11) |
| Other pendulum references | Ratio 3.0, replay · H32 MSE | Linearized 0.780, OracleW 0.780, Relaxed 0.933, Joint 1.276. Root position RMSE 0.157 m vs 0.111 m for Frozen G1 | [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) |
| Against Relaxed | Yokes · Linearized − Relaxed | 3 kg rigid: −1.363 [−1.841, −0.916], better in 7/7 phases. 2 kg rigid +0.015 (2/7) and swinging +0.032 (1/6), intervals include 0. Pendulum angle RMSE 0.0594 rad vs 0.0547 rad for Relaxed | [Table IV, p. 8](https://arxiv.org/pdf/2612.07233v1#page=8) |
| Divergence | Explicit · finite rollouts | Pendulum replay: 13/24 at H16, 0/24 at H32. Imagination: 5/24 (ratio 1.5) and 6/24 (ratio 3.0) at H16. Yokes: 1 of 168 windows reached H32, with MSE 2159.67. Fixed-point residual: Relaxed 0.319, Linearized 0.030 | [p. 8](https://arxiv.org/pdf/2612.07233v1#page=8) · [Fig. 3](https://arxiv.org/pdf/2612.07233v1#page=9) |
| Wrench accuracy | Ratio 3.0, replay · vertical force only | No contact: 3.764 N (mean over 22 episodes), 4.29 N pooled within H32 (23 episodes, 736 steps). One ground impact: 13 steps, 378.10 N, 98.37% of the squared error. The other five components are not reported | [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Table VI, p. 12](https://arxiv.org/pdf/2612.07233v1#page=12) |
| Gradients | Float64 finite differences on 12 states; one-step MuJoCo finite differences on 24 states at ratio 3.0 | Max relative error below 2.2×10⁻⁹ (actions), 7.4×10⁻⁹ (payload state), 4.8×10⁻⁷ (parameters). Cosine 0.962 for action → payload and 0.913 for payload → G1. Three mass paths: 0.526, 0.654, 0.777 vs −0.058, −0.104, 0.252 for Relaxed | [p. 9](https://arxiv.org/pdf/2612.07233v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.07233v1#page=11) |

Adding the learned residual to the swinging-yoke prior lowered the payload's standalone angle RMSE over eight test episodes from 0.797/0.982 to 0.225/0.212 mrad, but the authors describe the resulting change in coupled H32 G1 MSE as negligible and give no number. [p. 9](https://arxiv.org/pdf/2612.07233v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

The paper targets the within-step loop that appears when two separately trained dynamics models share a physical interface. Three designs carry over: subtract the same network evaluated at zero wrench so that a zero wrench leaves the frozen prediction untouched, supervise that response with forced-minus-unforced rollout pairs so that the frozen model's own error stays out of the target, and take one Newton step with synchronized re-evaluation when the loop's Jacobian has a spectral radius above 1.

**Limitation (my reading).** OracleW, which receives the recorded native wrench, also scores 0.780 on the out-of-distribution pendulum, so the remaining error there sits on the robot side rather than in the solved wrench. With root error rising in every row of Table III and no significant gain under Actor imagination (Table V), the evidence supports better open-loop prediction of joint and attitude coordinates, not yet better control. [Table III](https://arxiv.org/pdf/2612.07233v1#page=8) · [Table V](https://arxiv.org/pdf/2612.07233v1#page=11)

**Proposed check.** Recomputation moves the local graph construction into the backward pass, but only forward time is reported. Timing forward plus backward per step on the same RTX 5090 setup, against the unoptimized implementation and Relaxed, would show whether the 45.1× gain holds for the gradient-based policy optimization the authors plan. [Fig. 6](https://arxiv.org/pdf/2612.07233v1#page=11)

### Related Papers

- [How AP-SysID infers friction and center of mass from motion](/paper/p/2612.07122/)
- [How SWAP changes friction to test what one push reveals](/paper/p/2612.11970/)
- [How Metamorphysics checks simulated grasps on real hardware](/paper/p/2612.29337/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 특정 robot에서 학습한 world model은 새 물체를 붙이면 예측해야 할 system 자체가 달라지고, robot–물체 조합마다 다시 학습하려면 데이터가 새로 필요하다. 따로 학습한 두 model을 단순히 이어 붙여도 충분하지 않다. 한 step 안에서 한 model의 출력이 다른 model의 입력이 되므로, 이 feedback이 non-contractive하면 explicit exchange 한 번으로도 발산한다.
- **기여.** Frozen Unitree G1 world model, 이 model에 붙이는 external-wrench response model, 따로 학습한 payload model을 torso의 6D wrench port 하나로 연결한다. 세 model을 함께 다시 학습하지 않는다.
- **Novelty.** 20 ms step마다 payload의 reaction을 zero wrench에서 한 번 linearize하고, 6×6 linear system을 한 번 풀어 wrench를 구한 뒤 두 model을 같은 시작 state에서 다시 평가한다. Gradient는 실제로 실행한 이 solve를 정확히 미분하며, Jacobian 자체가 입력에 따라 변하는 항까지 포함한다. 국소 derivative graph는 backpropagation 때만 다시 만든다.
- **검증.** MuJoCo에서 기록한 action을 replay했을 때, inverted pendulum(24 episode)과 yoke 2종(8개 phase 중 6–7개)에서 32-step normalized prediction MSE가 payload를 무시한 G1 model보다 63.9–77.1% 낮았다. RTX 5090에서 forward 1 step은 13.48 ms로, 최적화하지 않은 구현의 607.99 ms보다 짧았다. Backward 시간은 보고하지 않았다.
- **한계.** World-frame root 위치 오차는 4.67–9.61 cm 커졌고, policy가 model의 예측을 보고 행동한 경우 개선 폭의 95% 구간이 0을 포함했다. Real robot 실험이 없고 model을 제어나 planning에 쓰지 않았다. Wrench는 simulator 내부 값이고 정확도는 수직 방향 힘만 보고했으며, 접촉을 다루지 않는 payload prior는 지면 충돌에서 크게 틀린다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

이 composed model은 payload를 단 G1의 20 ms step 하나를 예측한다. Frozen model 세 개가 각자 맡은 부분을 예측하고, 작은 solver가 양쪽이 동의하는 6D wrench 하나를 찾는다. 아래에서는 inverted pendulum 예로 step 하나를 따라간다. [Fig. 1, p. 3](https://arxiv.org/pdf/2612.07233v1#page=3) · [Sections III–V, pp. 3–5](https://arxiv.org/pdf/2612.07233v1#page=3)

**환경과 입력.** 모든 실험은 MuJoCo에서 floating base와 구동 관절 29개를 가진 Unitree G1으로 진행한다. Control step 하나는 $$h = 0.02$$ s이고 MuJoCo는 이를 5 ms microstep 네 번으로 시뮬레이션한다. Rollout 길이는 H = 32 step(0.64 s)이다. Model은 simulator state를 직접 읽으며 image나 물리 센서는 쓰지 않는다. Step 시작 입력은 $$x = (s_G, s_P, a, \kappa, \xi)$$다. [Section III, p. 3](https://arxiv.org/pdf/2612.07233v1#page=3)

| 입력 | 의미 | 크기 또는 단위 |
| --- | --- | --- |
| $$s_G$$ | Root 위치와 선속도(world frame), unit quaternion, root 각속도(body 축), 관절 29개의 위치와 속도 | 저장값 71개, local coordinate 70개 |
| $$a$$ | Normalized actuator command. PD target인지 torque인지는 논문에 명시되지 않음 | 29 |
| $$\xi$$ | Robot context: 마찰, encoder bias 29개, center-of-mass offset | 33 |
| $$s_P$$ | Payload hinge 각도와 각속도. Rigid yoke는 없음, pendulum은 $$(\theta, \dot\theta)$$, swinging yoke는 두 쌍 | 0, 2, 4 |
| $$\kappa$$ | 질량 $$m$$, hinge–CoM 거리 $$l$$, hinge inertia $$I_h$$, stiffness $$k_\theta$$, damping $$b_\theta$$ | kg, m, kg·m², N·m/rad, N·m·s/rad |

시험에 쓴 pendulum은 m = 3 kg, l = 0.35 m, damping 6 N·m·s/rad이고, torso 좌표 (0, 0, 0.520) m에서 torso의 local +y 축을 중심으로 회전한다. Stiffness는 $$k_\theta/(mgl)$$이 1.5(학습 범위 1.1–2 안) 또는 3.0(범위 밖)이 되도록 정한다. [Section VII.A, p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

**Payload → robot: 6D wrench.** $$W = [F^\top, \tau^\top]^\top \in \mathbb{R}^6$$는 payload가 robot에 가하는 힘(N)과 torque(N·m)다. Attachment frame M은 torso와 방향이 같고 고정 body offset $$r_T$$만큼 떨어져 있어 $$p_M = p_T + R_T r_T$$, $$v_M = v_T + \omega_T \times (R_T r_T)$$다. 한 step의 wrench는 microstep 시작 시점의 표본 네 개를 각각 transport operator $$\mathcal{T}$$로 step 시작 시점의 attachment frame $$M_0$$에 옮긴 뒤 평균한 값이다.

$$
\begin{gathered}
W_t = \frac{1}{4}\sum_{j=0}^{3} \mathcal{T}_{M_j \to M_0}(W_{t,j}),\\
F^{t} = R_t^\top R_s F^{s},\\
\tau^{t} = R_t^\top\big(R_s \tau^{s} + (p_s - p_t)\times R_s F^{s}\big).
\end{gathered}
$$

따라서 순간값이 아니라 20 ms 평균이고, $$hW_t$$는 rectangular rule로 근사한 impulse다. 표본은 simulator 내부의 payload 힘과 torque이며 물리적인 force/torque 센서는 없다. Network에는 scaled wrench $$w = S_W^{-1}W$$가 들어가며, 고정 diagonal matrix $$S_W$$의 값은 논문에 없다. 두 yoke는 shoulder site N에 달려 있어, wrench를 $$r_{ON} = (0, -0.088, -0.215)$$ m로 torso port O에 옮기고 moment에 $$r_{ON}\times F$$를 더한다. [Section III.C, p. 4](https://arxiv.org/pdf/2612.07233v1#page=4) · [Appendix A, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11)

**Robot → payload: 15차원 motion feature.** Robot은 twist를 넘기지 않는다. Step 시작 시점(아래첨자 0)과 후보 종료 state(아래첨자 1)의 attachment state로 $$M_0$$ 축 기준 feature를 계산해 넘기며, $$g^w = (0, 0, -9.81)$$ m/s²다.

$$
\begin{gathered}
f_0 = R_0^\top\big((v_1 - v_0)/h - g^w\big),\\
\omega_0^0 = R_0^\top \omega_0,\quad
\alpha_0 = R_0^\top(\omega_1 - \omega_0)/h,\\
v_0^0 = R_0^\top v_0,\quad
g_0 = R_0^\top g^w.
\end{gathered}
$$

각각 specific force, 각속도, 각가속도, 선속도, 중력 방향이며 3차원씩이다. [Eq. 11, p. 4](https://arxiv.org/pdf/2612.07233v1#page=4)

**Frozen model 세 개.** [Section IV, pp. 4–5](https://arxiv.org/pdf/2612.07233v1#page=4) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

| Model | 입력 | 출력 | 출처와 크기 |
| --- | --- | --- | --- |
| Nominal G1 model $$f_G$$ ("Model A") | Heading 기준 robot state feature, $$a$$, $$\xi$$ | 속도·변위 보정값. Semi-implicit 적분으로 payload가 없는 다음 state $$s_G^{\mathrm{nom}}$$를 만든다 | 독립 구현인 SuperMimic-Reproduced에서 가져왔고 이 논문에서 학습하지 않았다. 133–2048–2048–2048–70 MLP와 termination head, parameter 8,815,111개 |
| Wrench response $$\mathcal{A}_G$$ | Context $$c \in \mathbb{R}^{115}$$(robot feature, action, attachment 위치, 6개 값의 orientation, 선속도, 각속도의 절반)와 $$w$$ | 70차원 state 보정값 | 121–128–128–70 SiLU MLP $$N_\eta$$, parameter 41,158개 |
| Payload model $$f_P$$ | $$s_P$$, motion feature 15개, $$\kappa$$ | 다음 payload state와 reaction wrench $$\hat{W}$$ | Microstep마다 적분하는 analytical prior에 학습한 residual head를 더한다. Pendulum은 입력 22개, 128 폭 layer 2개, 크기 2와 6인 head, weight 20,488개. Rigid yoke는 prior만 쓴다. Swinging yoke의 residual 크기는 논문에 없다 |

Response network는 두 번 평가해 결과를 빼므로, wrench가 0이면 frozen nominal prediction이 정확히 그대로 나온다.

$$
\begin{gathered}
\mathcal{A}_G(c, W) = D_e\big[N_\eta(c, S_W^{-1}W) - N_\eta(c, 0)\big],\\
G(x, W) = s_G^{\mathrm{nom}} \oplus_w \mathcal{A}_G(c, W).
\end{gathered}
$$

$$\oplus_w$$는 위치·속도·관절 성분은 더하고 orientation은 world frame에서 왼쪽 곱으로 회전시킨다. $$D_e$$는 root 위치, orientation, 선속도, 각속도, 관절 위치, 관절 속도에 scale (0.05, 0.1, 0.5, 1, 0.1, 2)를 주는 diagonal matrix다. 두 항이 weight를 공유하므로 zero wrench용 분기가 따로 필요 없고, W = 0 부근의 sensitivity도 매끄럽게 유지된다. [Eqs. 5, 14–15, pp. 3–4](https://arxiv.org/pdf/2612.07233v1#page=4)

**학습하는 두 부분.** Response model은 같은 state에서 출발해 같은 action을 실행한 MuJoCo rollout 쌍으로 학습한다. 하나는 wrench를 가한 rollout($$s^W$$), 다른 하나는 가하지 않은 rollout($$s^0$$)이다. Model도 같은 방식으로 rollout하고, loss는 model이 예측한, wrench가 일으킨 state 변화를 simulator의 변화에 맞춘다. 이렇게 하면 Model A 자체의 prediction error가 target에 섞이지 않는다.

$$
\begin{gathered}
L_G^{(k)} = \Big\langle \big[D_e^{-1}\{d_w(\hat{s}^W, \hat{s}^0) - d_w(s^W, s^0)\}\big]^2 \Big\rangle_m,\\
L_{\mathrm{anchor}} = \lambda_1 L_G^{(1)} + \lambda_8 L_G^{(8)} + \lambda_{16} L_G^{(16)}.
\end{gathered}
$$

Train/validation/test episode는 72/18/18개다. $$\lambda_1$$은 초기 gradient norm으로 정했고, $$\lambda_8$$, $$\lambda_{16}$$, 가한 wrench의 분포, optimizer, epoch 수는 논문에 명시되지 않았다. Payload model은 미리 정한 moving-base excitation(140/28/28 episode)으로 따로 학습한다. 출력은 prior에 scale한 residual을 더한 값이고(예: $$\hat{W} = W_{\mathrm{prior}} + S_W r_W(z_P)$$), masked autoregressive loss로 simulator의 payload state, 평균 reaction wrench와 비교한다.

$$
L_P = \langle[D_P^{-1}(\hat{s}_P - s_P)]^2\rangle_m + \langle[S_W^{-1}(\hat{W} - W)]^2\rangle_m.
$$

Model A는 한 번도 update하지 않고, 세 model을 합친 뒤에는 어떤 weight도 바꾸지 않는다. [Eqs. 16–19, pp. 4–5](https://arxiv.org/pdf/2612.07233v1#page=5) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

**Control step 하나.** Algorithm 1은 20 ms step마다 다음을 실행한다. [Section V and Algorithm 1, p. 5](https://arxiv.org/pdf/2612.07233v1#page=5)

1. **Nominal prediction.** $$f_G$$를 한 번 실행해 $$s_G^{\mathrm{nom}}$$을 얻는다. Attachment geometry, response context, zero-wrench response를 tensor 11개로 된 cache $$C(x)$$에 저장한다.
2. **Reaction map.** 시험용 wrench W를 넣으면 robot은 $$G(x, W)$$로 움직이고, extractor $$\mathcal{E}$$가 시작·종료 state를 motion feature 15개로 바꾸며, payload model이 다음 state와 reaction을 돌려준다: $$(P, \Phi)(x, W) = f_P(s_P, \mathcal{E}(s_G, G(x, W)), \kappa)$$. 일관된 step이 되려면 $$W^* = \Phi(x, W^*)$$여야 한다. Out-of-distribution pendulum의 시작 state 24개에서 Jacobian $$D_w\phi(x, 0)$$의 평균 spectral radius는 3.53이어서, reaction을 그대로 되먹이면 불일치가 줄지 않고 커진다. [p. 8](https://arxiv.org/pdf/2612.07233v1#page=8)
3. **Zero wrench에서 linearize.** Scaled 단위로 $$\phi(x, w) = S_W^{-1}\Phi(x, S_W w)$$다. Robot이 payload 없이 움직였을 때의 payload reaction $$b = \phi(x, 0)$$과 6×6 Jacobian $$J = D_w\phi(x, 0)$$을 automatic differentiation pass 6번으로 계산한다.
4. **한 번 푼다.** Dense 6×6 solve로 $$(I - J)w_1 = b$$를 풀고 $$W_1 = S_W w_1$$로 둔다. $$W_0 = 0$$에서 $$W - \Phi(x, W) = 0$$에 Newton step을 한 번 적용한 것이며 iterative solver가 아니다. $$I - J$$가 nonsingular이고 condition이 좋아야 하며, 그렇지 않을 때의 대처는 논문에 없다.
5. **Synchronized update.** 같은 시작 입력 x에서 $$\hat{s}_G' = G(x, W_1)$$와 $$(\hat{s}_P', W_{\mathrm{check}}) = f_P(s_P, \mathcal{E}(s_G, \hat{s}_G'), \kappa)$$를 평가한다. Robot은 $$W_1$$을 그대로 쓰고, $$W_{\mathrm{check}}$$는 남은 불일치를 재는 데만 쓰며, control interval을 더 진행하지 않는다.
6. **Diagnostics.** $$r_{\mathrm{lin}} = (I - J)w_1 - b$$는 solver error, $$r_T = \phi(x, w_1) - (b + Jw_1)$$는 linearization remainder이고, $$r_{\mathrm{nl}} = \phi(x, w_1) - w_1 = r_T - r_{\mathrm{lin}}$$다. $$r_{\mathrm{lin}}$$이 거의 0인데 $$r_{\mathrm{nl}}$$이 남으면 원인은 solver가 아니라 linearization이다.
7. **다음 step.** $$(\hat{s}_G', \hat{s}_P')$$가 다음 시작 state가 되고, simulator를 다시 읽지 않은 채 32 step을 반복한다. 다음 action은 기록해 둔 native action(*action replay*)이거나, 예측한 state를 받은 Actor policy의 출력(*Actor imagination*)이다. Actor의 출처와 학습 방법은 논문에 나와 있지 않다.

**Step을 통과하는 gradient.** $$A_{\mathrm{lin}} = I - J$$로 두고 $$A_{\mathrm{lin}}w_1 = b$$를 미분하면 다음과 같다.

$$
A_{\mathrm{lin}}\,dw_1 = db + (dJ)\,w_1,\qquad
A_{\mathrm{lin}}^\top \lambda = \bar{w},\quad \bar{b} = \lambda,\quad \bar{J} = \lambda w_1^\top.
$$

$$(dJ)w_1$$ 항에는 mixed second derivative $$D_x D_w \phi$$, 즉 coupling Jacobian 자체가 state·action·parameter에 따라 어떻게 변하는지가 들어 있다. Deep equilibrium model처럼 수렴한 fixed point에서 implicit differentiation을 하는 것과 달리, 실제로 실행한 solve 한 번을 정확히 미분한다. 이 higher-order graph를 forward pass에서 들고 있지 않도록, custom autograd operator가 gradient 기록을 끈 채 3–6단계를 실행하고 $$C(x)$$만 저장한다. Backpropagation 때는 gradient가 필요한 cache 항목을 leaf variable로 바꾸고, J, solve, 출력으로 이어지는 국소 graph를 다시 만든 뒤 vector–Jacobian product $$\bar{C}_i = \sum_o (D_{C_i} y_o)^\top \bar{y}_o$$를 계산해 바깥 graph로 돌려준다. $$f_G$$는 다시 실행하지 않으며, $$s_G^{\mathrm{nom}}$$이 바깥 graph에 연결돼 있어 $$f_G$$를 통한 gradient도 유지된다. Solve 비용은 70차원 robot state와 무관하게 $$O(6^3)$$이고, 주된 비용은 J를 만드는 pass 6번이다. [Section VI and Algorithm 2, p. 6](https://arxiv.org/pdf/2612.07233v1#page=6)

RTX 5090(FP32, batch 1, 5회 측정의 median, 기록한 action을 쓰는 out-of-distribution pendulum)에서 step 하나의 core forward 시간은 최적화하지 않은 linearized 구현의 607.99 ms에서 reverse-mode recomputation(Rev-AD) 13.48 ms, forward-mode recomputation(Fwd-AD) 13.64 ms로 줄었다. 이 시간은 $$f_G$$를 포함하고 Actor, host transfer, cold compilation, backward differentiation은 뺀 값이다. 둘 다 20 ms control period보다 짧으며, 최적화하지 않은 구현보다 45.1배, Relaxed(62.24 ms)보다 4.6배 빠르다. 32 step 누적 시간은 19,246.44 ms와 432.77 ms였고, step 하나의 peak GPU memory는 173.05 MiB에서 139.75 MiB로 줄었다. Recomputation이 일어나는 backward pass의 시간은 보고하지 않았다. [Fig. 6, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11) · [Table VII, p. 12](https://arxiv.org/pdf/2612.07233v1#page=12)

**적용 범위.** 모든 결과는 MuJoCo 안의 open-loop prediction이다. Composed model을 policy learning, model predictive control, planning에 쓰지 않았고 real robot도 시험하지 않았다. 저자들은 이를 contact-aware payload prior, 여러 port로의 확장과 함께 향후 과제로 남겼다. [Section VIII, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

## 검증 결과

모든 결과는 composed model의 32-step prediction을, 같은 robot이 payload를 단 채 MuJoCo로 직접 시뮬레이션한 native rollout과 비교한다. Pendulum은 stiffness ratio마다 LAFAN1 reference motion 3개에 걸친 native episode 24개를 두 평가 mode로 쓴다. Yoke는 walking clip 하나에서 정렬한 phase 8개를 기록한 action으로 평가하며, native 32-step reference가 온전하고 payload의 추가 접촉이나 관절 한계 활성화가 없는 window만 남긴다. 주 metric은 step 32(H32)에서 normalized 70차원 robot error $$e_G$$의 MSE다. 구간은 episode(4,000회 resample) 또는 phase block(10,000회)에 대한 paired 95% bootstrap 구간이다. 한 세트의 학습 weight에서 held-out episode나 phase의 변동만 반영하며 seed 반복은 없다. [Section VII.A, p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Appendix A, p. 10](https://arxiv.org/pdf/2612.07233v1#page=10)

Baseline은 해당하는 경우 같은 frozen model을 쓴다. *Frozen G1*은 payload를 무시한다. *One-way*는 nominal G1 motion으로 payload만 움직이고 reaction을 되먹이지 않는다. *Explicit*은 동기화 없이 한 번 교환한다. *Relaxed*는 zero wrench에서 시작해 under-relaxed fixed-point update(β = 0.35)를 네 번 하고 두 model을 동기화해 다시 평가한다. *Joint*는 따로 학습한 end-to-end pendulum model이며 구성은 논문에 없다. *OracleW*는 기록한 native wrench를 response model에 직접 넣는 privileged reference다. [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7)

| Payload · MuJoCo, action replay | H32 MSE, Frozen G1 → Linearized | Paired 차이 [95%] | Root 위치 오차 | 사용 / 계획 |
| --- | --- | --- | --- | --- |
| Inverted pendulum, 1 DoF, 3 kg, stiffness ratio 3.0 | 3.401 → 0.780 (−77.1%) | −2.621 [−4.475, −1.229] | +4.67 cm | 24/24 episode |
| Rigid eccentric yoke, 0 DoF, 2 kg | 1.444 → 0.355 (−75.4%) | −1.089 [−1.467, −0.836] | +5.95 cm | 7/8 phase |
| Rigid eccentric yoke, 0 DoF, 3 kg | 2.611 → 0.943 (−63.9%) | −1.668 [−2.538, −0.999] | +9.61 cm | 7/8 phase |
| Swinging yoke, 2 DoF, 2 kg | 1.294 → 0.444 (−65.7%) | −0.851 [−1.013, −0.694] | +6.73 cm | 6/8 phase |

출처: [Table III, p. 8](https://arxiv.org/pdf/2612.07233v1#page=8). Root 열은 world-frame endpoint root 위치 오차의 변화(Linearized − Frozen G1)이므로 양수면 오차가 커진 것이다. Root 속도 오차도 +0.006–+0.246 m/s 커졌다. 저자들은 관절·자세 좌표가 좋아지는 동안 open-loop rollout에서 root 속도 bias가 누적된 결과로 설명한다. Swinging yoke에서 reaction을 되먹이자 앞·뒤 hinge의 평균 절대 오차가 0.245, 0.392 rad(One-way)에서 0.105, 0.100 rad로 줄었다. [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7)

| 확인 항목 | 조건과 비교 | 결과 | 원문 |
| --- | --- | --- | --- |
| Policy가 예측을 보고 행동 | Pendulum, Actor imagination, ratio마다 24 episode · Linearized − Frozen G1 | Ratio 1.5: −0.172 [−0.599, 0.085]. Ratio 3.0: −0.178 [−0.649, 0.099]. 둘 다 0을 포함한다. Replay에서는 −2.50과 −2.62로 둘 다 0보다 작다. Relaxed 대비로는 네 구간 모두 0을 포함한다 | [Table V, p. 11](https://arxiv.org/pdf/2612.07233v1#page=11) |
| 다른 pendulum reference | Ratio 3.0, replay · H32 MSE | Linearized 0.780, OracleW 0.780, Relaxed 0.933, Joint 1.276. Root 위치 RMSE는 0.157 m로 Frozen G1의 0.111 m보다 크다 | [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) |
| Relaxed 대비 | Yoke · Linearized − Relaxed | 3 kg rigid: −1.363 [−1.841, −0.916], 7/7 phase에서 개선. 2 kg rigid +0.015(2/7)와 swinging +0.032(1/6)는 구간이 0을 포함한다. Pendulum 각도 RMSE는 0.0594 rad로 Relaxed의 0.0547 rad보다 크다 | [Table IV, p. 8](https://arxiv.org/pdf/2612.07233v1#page=8) |
| 발산 | Explicit · 유한한 rollout 수 | Pendulum replay: H16에서 13/24, H32에서 0/24. Imagination: H16에서 5/24(ratio 1.5), 6/24(ratio 3.0). Yoke: window 168개 중 1개만 H32에 도달했고 MSE는 2159.67. Fixed-point residual: Relaxed 0.319, Linearized 0.030 | [p. 8](https://arxiv.org/pdf/2612.07233v1#page=8) · [Fig. 3](https://arxiv.org/pdf/2612.07233v1#page=9) |
| Wrench 정확도 | Ratio 3.0, replay · 수직 방향 힘만 | 접촉 없음: 3.764 N(22 episode 평균), H32 안에서 pooled 4.29 N(23 episode, 736 step). 지면 충돌 1회: 13 step, 378.10 N으로 제곱 오차의 98.37%. 나머지 5개 성분은 보고하지 않았다 | [p. 7](https://arxiv.org/pdf/2612.07233v1#page=7) · [Table VI, p. 12](https://arxiv.org/pdf/2612.07233v1#page=12) |
| Gradient | 12개 state의 float64 finite difference, ratio 3.0의 24개 state에서 MuJoCo 1-step finite difference | 최대 상대 오차는 action 2.2×10⁻⁹, payload state 7.4×10⁻⁹, parameter 4.8×10⁻⁷ 미만. Cosine은 action → payload 0.962, payload → G1 0.913. 질량 경로 3개: 0.526, 0.654, 0.777(Relaxed는 −0.058, −0.104, 0.252) | [p. 9](https://arxiv.org/pdf/2612.07233v1#page=9) · [Fig. 5](https://arxiv.org/pdf/2612.07233v1#page=11) |

Swinging yoke prior에 학습한 residual을 더하자 test episode 8개에서 payload 단독 각도 RMSE가 0.797/0.982 mrad에서 0.225/0.212 mrad로 줄었다. 그러나 저자들은 결합한 H32 G1 MSE의 변화가 무시할 만하다고만 적었고 수치는 제시하지 않았다. [p. 9](https://arxiv.org/pdf/2612.07233v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

이 논문이 겨냥한 문제는 따로 학습한 두 dynamics model이 물리 interface를 공유할 때 한 step 안에서 생기는 순환 의존이다. 가져갈 설계는 세 가지다. 같은 network를 zero wrench에서 한 번 더 평가해 빼면 wrench가 0일 때 frozen prediction이 그대로 남고, 외력을 가한 rollout과 가하지 않은 rollout의 차이로 response를 학습하면 frozen model 자체의 오차가 target에 섞이지 않으며, 순환의 Jacobian spectral radius가 1보다 크면 반복 대신 Newton step 한 번과 synchronized re-evaluation을 쓴다.

**한계(필자의 판단).** 기록한 native wrench를 받는 OracleW도 out-of-distribution pendulum에서 0.780이므로, 남은 오차는 풀어 낸 wrench가 아니라 robot 쪽 model에서 온다. Table III의 모든 행에서 root 오차가 커졌고 Actor imagination에서는 개선이 유의하지 않았으므로(Table V), 근거가 뒷받침하는 것은 관절·자세 좌표의 open-loop prediction 개선이며 제어 성능 개선은 아직 아니다. [Table III](https://arxiv.org/pdf/2612.07233v1#page=8) · [Table V](https://arxiv.org/pdf/2612.07233v1#page=11)

**확인 제안.** Recomputation은 국소 graph를 만드는 일을 backward pass로 옮기지만 보고된 것은 forward 시간뿐이다. 같은 RTX 5090 설정에서 step당 forward와 backward를 합친 시간을 최적화하지 않은 구현, Relaxed와 비교하면, 저자들이 계획한 gradient 기반 policy optimization에서도 45.1배 차이가 유지되는지 알 수 있다. [Fig. 6](https://arxiv.org/pdf/2612.07233v1#page=11)

### 관련 논문

- [AP-SysID가 물체의 움직임에서 마찰과 질량중심을 추정하는 방법](/paper/p/2612.07122/)
- [SWAP이 마찰을 바꿔 한 번의 밀기에서 얻는 정보를 검증하는 법](/paper/p/2612.11970/)
- [Metamorphysics에서 예측한 파지를 실물로 검증한 결과](/paper/p/2612.29337/)
