---
layout: paper-brief
nav_exclude: true
section: paper
title: "FIRMGrasp: A Friction-Informed Risk Margin for Robust Grasp Synthesis"
description: "FIRMGrasp tests force closure under uncertain friction. In simulated low-friction lifts, 70% of its grasps held versus 25% of those passing only the nominal test."
paper_id: arxiv:2607.25049
permalink: /paper/p/2607.25049/
comment_id: paper-2607.25049
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-07-27
language: en
comments: true
math: true
authors: [Clinton Enwerem, John S. Baras, Calin Belta]
affiliations: ["Department of Electrical & Computer Engineering, University of Maryland, College Park", "Institute for Systems Research, University of Maryland, College Park"]
venue: arXiv preprint
paper_version: v3
paper_url: https://arxiv.org/abs/2607.25049v3
aliases: [FIRMGrasp, Friction-Informed Risk Margin, risk-adjusted grasp margin, CVaR grasp margin]
resource_links: []
summary: "FIRMGrasp scores a multi-fingered grasp with the Ferrari–Canny margin computed at the lower-tail CVaR of a friction prior, so a positive score certifies force closure with probability at least β under that prior. In simulated LEAP lifts at friction 0.2, the 27 certified grasps were retained 70% of the time versus 25% for the 24 grasps certified only at nominal friction."
summary_ko: "FIRMGrasp는 multi-fingered grasp를 friction prior의 lower-tail CVaR에서 계산한 Ferrari–Canny margin으로 평가하며, 이 값이 양수이면 그 prior 아래에서 확률 β 이상으로 force closure가 보장된다. LEAP simulation lift에서 마찰계수 0.2일 때 certified grasp 27개의 유지율은 70%, nominal friction에서만 certified된 grasp 24개는 25%였다."
paper_format: method
paper_tags: [domain.robotics, domain.optimization, topic.robot-manipulation, topic.dexterous-manipulation, contribution.method, contribution.theory, artifact.theorem, goal.robustness]
featured_tags: [topic.dexterous-manipulation, task.grasping, goal.robustness, protocol.theoretical-proof]
conditions:
  - label: "FIRMGrasp margin · Ferrari–Canny ε at the friction CVaR v_β · one hull per grasp"
    source: "§III–IV, Eqs. 4–12, Props. 1–2, Cor. 1"
    tags: [methodrole.proposed-method, trainstage.training-free, protocol.theoretical-proof, task.grasping, eef.dexterous-hand, object.rigid-object, frame.object-frame]
  - label: "Risk-adjusted synthesis · FRoGGeR min-weight at μ_syn = v_β, pool ranked by ε^(β) · 128 paired runs"
    source: "Alg. 1, Eq. 16, Table II"
    tags: [methodrole.proposed-method, inference.reranking, protocol.offline-evaluation, eefmodel.leap-hand, eefmodel.allegro-hand, eef.dexterous-hand, statistics.paired-trials, statistics.confidence-interval]
  - label: "Nominal min-weight synthesis · FRoGGeR at μ = 0.7 · 128 paired runs"
    source: "Table II"
    tags: [methodrole.baseline, protocol.offline-evaluation, eefmodel.leap-hand, eefmodel.allegro-hand, statistics.paired-trials]
  - label: "Analytic re-scoring · 1,599 FRoGGeR grasps (LEAP, Allegro) and 400 DexGraspNet Shadow Hand grasps"
    source: "Table I, Figs. 4–5, §VI-A and §VI-C"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, eefmodel.leap-hand, eefmodel.allegro-hand, eefmodel.shadow-dexterous-hand, evalcoverage.multi-embodiment-evaluation, datasource.synthetic-data, object.rigid-object]
  - label: "Simulated LEAP six-axis shake · 302 established grasps × μ ∈ {0.2, 0.3, 0.4} · ε^(β)"
    source: "§VI-D-1–2, Table III, Fig. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, eefmodel.leap-hand, task.grasping, probe.stress-test, robust.force-perturbation, control.position-control, statistics.confidence-interval]
  - label: "Simulated LEAP shake · fixed-friction scores ε_nom, ℓ*, ε(0.5), ε(0.525), ε(0.14), −μ*"
    source: "Table III, Fig. 6"
    tags: [methodrole.baseline, evalenv.simulation, eefmodel.leap-hand, probe.matched-baseline]
  - label: "Simulated LEAP gravity-on lift · 51 grasps · 27 adverse-certified vs 24 nominal-only"
    source: "§VI-D-3, Fig. 7, Table IV"
    tags: [methodrole.proposed-method, evalenv.simulation, eefmodel.leap-hand, task.grasping, robust.force-perturbation, metric.success-rate]
  - label: "Simulated Allegro lift · one qualitative pair at μ = 0.3"
    source: "Fig. 7 (bottom)"
    tags: [evalenv.simulation, eefmodel.allegro-hand, protocol.qualitative-demo]
  - label: "Simulated RealHand L6 on xArm7 · MuJoCo · 46 objects × 7 friction levels"
    source: "§VI-D-4"
    tags: [evalenv.simulation, sim.mujoco, armmodel.xarm-7, armcount.single-arm, eef.dexterous-hand, task.grasping, metric.success-rate]
  - label: "Real RealHand A7 + L6 · adverse-tail cup grasp · bare vs PTFE lift-and-hold · 10 trials"
    source: "§VI-E, Table V, Fig. 8"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, task.grasping, object.rigid-object, metric.success-rate, metric.slip-rate]
    sensors:
      - [modality.rgb-d, use.evaluation-only]
  - label: "Real RealHand A7 + L6 · nominal cube, box and cup grasps · bare vs PTFE lift-and-hold · 30 trials"
    source: "§VI-E, Table V, Figs. 1 and 8"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, task.grasping, object.rigid-object, metric.success-rate, metric.slip-rate]
    sensors:
      - [modality.rgb-d, use.evaluation-only]
figures:
  - image: /paper/p/2607.25049/images/firmgrasp-risk-adjusted-margin-construction.png
    alt:
      en: "Flow from a contact set and friction prior to the risk-adjusted wrench space, its origin-centered inscribed ball and the closure guarantee"
      ko: "contact set과 friction prior에서 risk-adjusted wrench space, 원점 중심 inscribed ball, closure 보장으로 이어지는 흐름"
    caption:
      en: "Read left to right. Contacts and the friction prior p(μ) give the green dashed hull W^(β), built at the tail friction v_β and nested inside the nominal hull. The radius ε^(β) of the largest origin-centered ball inside it is the margin; a positive radius gives Pr[closure] ≥ β."
      ko: "왼쪽부터 읽는다. Contact와 friction prior p(μ)로 tail friction v_β에서 만든 초록 점선 hull W^(β)는 nominal hull 안에 들어간다. 그 안에 원점을 중심으로 넣을 수 있는 가장 큰 ball의 반지름 ε^(β)가 margin이고, 이 값이 양수이면 Pr[closure] ≥ β가 성립한다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2607.25049v3#page=3
  - image: /paper/p/2607.25049/images/firmgrasp-shake-predictive-validity.png
    alt:
      en: "Shake-test quartile curves and AUC bars for the risk-adjusted margin and fixed-friction baselines"
      ko: "shake test에서 risk-adjusted margin과 fixed-friction baseline의 quartile 곡선과 AUC bar"
    caption:
      en: "Simulated LEAP shake, 302 grasps over μ ∈ {0.2, 0.3, 0.4}. Left: mean fraction of shake directions retained per score quartile; the blue ε^(β) curve rises from 0.34 to 0.64, while the red ε_nom curve stays roughly flat. Right: pooled AUC for retaining all six directions; the hatched bar is the paper's matched-friction comparator, and the dotted line is chance (0.5)."
      ko: "LEAP simulation shake test, μ ∈ {0.2, 0.3, 0.4}에서 grasp 302개. 왼쪽은 score quartile별로 유지한 shake 방향의 평균 비율이다. 파란 ε^(β) 곡선은 0.34에서 0.64로 오르고 빨간 ε_nom 곡선은 거의 평평하다. 오른쪽은 여섯 방향을 모두 유지했는지에 대한 pooled AUC다. 빗금 bar는 논문의 matched-friction comparator, 점선은 chance(0.5)다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2607.25049v3#page=6
---

## At a Glance

- **Problem.** Ferrari–Canny epsilon and FRoGGeR's min-weight metric score a grasp at one fixed friction coefficient, so a grasp ranked as force-closed at μ = 0.7 can lose closure on a more slippery surface.
- **Contribution.** FIRMGrasp evaluates the same signed Ferrari–Canny margin at $$v_\beta$$, the lower-tail CVaR of a friction prior, and uses it to rank and select grasp candidates produced by FRoGGeR (Alg. 1).
- **Novelty.** The grasp wrench space shrinks monotonically as friction falls, so one convex hull at $$v_\beta$$ gives a sign test: a positive margin implies force closure with probability at least $$\beta$$ under the assumed prior, with a reserve $$\Delta_\beta$$ against downward friction errors.
- **Evidence.** In simulated LEAP shake tests (906 grasp–friction outcomes), pooled AUC was 0.629 versus 0.534 for nominal epsilon. In 51 simulated LEAP lifts at μ = 0.2, the 27 adverse-certified grasps were retained 70% of the time and the 24 nominal-only grasps 25%.
- **Limitation.** The guarantee covers static force closure with one friction coefficient shared by all contacts and fixed contacts. Margins are computed at planning time without any measured force, and all 40 real A7–L6 lift-and-hold trials kept the object; slip appeared in 2 of 5 PTFE trials of the lowest-margin grasp.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

FIRMGrasp learns nothing and reads no sensor during execution. It changes one number, the friction coefficient at which an existing analytic grasp-quality metric is computed, and derives that number from a friction prior and a confidence level. [§III–IV](https://arxiv.org/pdf/2607.25049v3#page=2)

### Inputs and outputs

- **Grasp.** $$g=(\mathcal{C}, q_h, X^o)$$: hand configuration $$q_h\in\mathbb{R}^{n_h}$$, object pose $$X^o\in SE(3)$$ in the hand base frame, and the contact set $$\mathcal{C}$$ obtained from per-finger forward kinematics. Contact $$i$$ has a point $$p^{(i)}\in\mathbb{R}^3$$ and a frame $$\{t_x^{(i)}, t_y^{(i)}, n^{(i)}\}$$ whose $$n^{(i)}$$ is the inward unit surface normal. Positions, normals, forces and wrenches are all expressed in the object frame. Moments are taken about the object's center of mass $$o$$, with lengths in meters. [Fig. 2, §III](https://arxiv.org/pdf/2607.25049v3#page=2)
- **Friction prior and confidence.** A distribution $$p_\mu$$ over one coefficient shared by all contacts, and $$\beta\in(0,1)$$. The experiments use a Gaussian prior $$\mathcal{N}(0.7, 0.1^2)$$ clipped to [0.05, 2] and an adverse mixture $$0.5\,\mathcal{U}(0.7,1.0)+0.5\,\mathcal{U}(0.1,0.3)$$ that puts half its mass on slippery contact, both at $$\beta=0.9$$. [§V-C](https://arxiv.org/pdf/2607.25049v3#page=4)
- **Output.** One signed scalar $$\varepsilon^{(\beta)}(g)$$ per grasp and the highest-scoring grasp $$\hat g$$ of a candidate pool. Every friction-cone edge carries a unit normal force, so the margin is in "wrench units", not newtons. The hardware table reports it in units of $$10^{-3}$$.

### Step by step

| Step | Receives | Computes | Passes on |
| --- | --- | --- | --- |
| 1. Candidate | Object mesh and pose, hand model, synthesis friction $$\mu_{\mathrm{syn}}$$ | FRoGGeR's min-weight program from a sampled palm pose and finger preshape, with contact, joint-limit and collision constraints | A grasp with stored contacts, kept only if $$\ell^*(g;\mu_{\mathrm{syn}})>0$$ |
| 2. Tail friction | Prior $$p_\mu$$, $$\beta$$ | $$v_\beta=\mathrm{CVaR}_\beta(\mu)$$ from $$2\times10^5$$ samples, once per prior | One coefficient |
| 3. Wrench hull | Contacts, $$v_\beta$$ | Primitive wrenches at $$v_\beta$$ and their convex hull in $$\mathbb{R}^6$$ | $$\mathcal{W}(v_\beta)$$ |
| 4. Margin | Hull | Smallest signed distance from the origin to a hull facet | $$\varepsilon^{(\beta)}(g)$$ |
| 5. Select | Kept grasps | Certify if $$\varepsilon^{(\beta)}>10^{-10}$$, take the maximum | $$\hat g$$ to execute |

FRoGGeR is an open-source grasp synthesis library, run here on the Drake toolbox. Its min-weight metric $$\ell^*$$ is the optimum of a linear program, $$\max \ell$$ subject to $$W\alpha=0$$, $$\mathbf{1}^\top\alpha=1$$ and $$\alpha_i\ge\ell$$, where $$W$$ is the $$6\times m$$ matrix of primitive wrenches and $$m$$ is the number of contacts times cone edges. [Alg. 1, Eq. 16](https://arxiv.org/pdf/2607.25049v3#page=4)

**Step 2, tail friction.** CVaR (conditional value-at-risk) at confidence $$\beta$$ is the mean of the worst $$1-\beta$$ fraction of outcomes, here the lowest frictions. VaR is the matching quantile $$q_\beta$$, and the friction reserve is their gap:

$$ v_\beta=\frac{1}{1-\beta}\int_0^{1-\beta}F_\mu^{-1}(u)\,du,\qquad q_\beta=F_\mu^{-1}(1-\beta),\qquad \Delta_\beta=q_\beta-v_\beta\ge 0 . $$

Under the adverse mixture at $$\beta=0.9$$, the lowest 10% of the mass is the interval [0.10, 0.14] of the low-friction component. Hence $$q_\beta=0.14$$, $$v_\beta=0.12$$ and $$\Delta_\beta=0.02$$, the values the paper reports. The Gaussian prior gives $$v_\beta\approx0.5245$$. [Eq. 7](https://arxiv.org/pdf/2607.25049v3#page=3) · [§V-D, §VI-A–B](https://arxiv.org/pdf/2607.25049v3#page=5)

**Step 3, wrench hull.** A friction cone bounds the contact forces that do not slip: tangential force at most $$\mu$$ times normal force. Each cone is linearized with $$n_s$$ edge forces, called generators, whose tangent directions $$\hat t_{ij}$$ come in opposing pairs ($$n_s=4$$ for LEAP and Allegro, 8 for Shadow). With unit normal force, generator $$j$$ of contact $$i$$ and its wrench, the force stacked with its moment about $$o$$, are

$$ f_{ij}(\mu)=n^{(i)}+\mu\,\hat t_{ij},\qquad w_{ij}(\mu)=\begin{bmatrix} f_{ij}(\mu)\\ (p^{(i)}-o)\times f_{ij}(\mu)\end{bmatrix}=a_{ij}+\mu\,b_{ij}. $$

The grasp wrench space (GWS) $$\mathcal{W}(\mu)=\mathrm{conv}\{w_{ij}(\mu)\}$$ collects the net wrenches the contacts can apply. Because the tangent directions are paired, each generator at a smaller $$\mu'$$ is a convex combination of its pair at $$\mu$$, so $$\mathcal{W}(\mu')\subseteq\mathcal{W}(\mu)$$ whenever $$\mu'\le\mu$$. Every guarantee below rests on this nesting. [Eqs. 4–5](https://arxiv.org/pdf/2607.25049v3#page=2) · [Lemma 1](https://arxiv.org/pdf/2607.25049v3#page=3)

**Step 4, margin.** Force closure means the contacts can resist any external wrench, which holds when the origin lies inside $$\mathcal{W}(\mu)$$. With $$D(g,\mu)$$ the outward unit facet normals of the hull,

$$ \varepsilon(g,\mu)=\min_{d\in D(g,\mu)}\ \sup_{w\in\mathcal{W}(\mu)} d^\top w . $$

When the origin is inside, this is the Ferrari–Canny epsilon: the radius of the largest origin-centered ball in the GWS, set by the weakest wrench direction. When the origin is outside, the same formula is negative, so the sign alone separates closure from non-closure. FIRMGrasp's score is $$\varepsilon^{(\beta)}(g)=\varepsilon(g,v_\beta)$$. The nominal baseline is $$\varepsilon_{\mathrm{nom}}=\varepsilon(g,0.7)$$. [Eq. 6](https://arxiv.org/pdf/2607.25049v3#page=2) · [Eq. 9](https://arxiv.org/pdf/2607.25049v3#page=3)

### What the sign guarantees

$$ \varepsilon^{(\beta)}(g)>0 \;\Longrightarrow\; \Pr_{\mu\sim p_\mu}\big[\varepsilon(g,\mu)>0\big]\ge\beta $$

- **Certificate (Cor. 1).** A positive margin puts the origin inside $$\mathcal{W}(v_\beta)$$. Nesting keeps closure for every $$\mu\ge v_\beta$$, and $$v_\beta\le q_\beta$$ gives $$\Pr[\mu\ge v_\beta]\ge\beta$$.
- **Reserve (Prop. 2).** If the true coefficient $$\tilde\mu$$ can sit below a prior draw by up to $$\delta\le\Delta_\beta$$, that is $$\tilde\mu\ge\mu-\delta$$ almost surely, the bound still holds. A rule that tests at the quantile $$q_\beta$$ has no such reserve.
- **Confidence ordering (Prop. 1).** Raising $$\beta$$ lowers $$v_\beta$$, shrinks the hull and can only lower a positive margin.
- **Exact alternative.** The critical friction $$\mu^*(g)=\inf\{\mu:\varepsilon(g,\mu)>0\}$$ gives the exact closure probability $$1-F_\mu(\mu^*)$$ for a continuous prior (Eq. 12). Finding $$\mu^*$$ takes a bisection over several hulls, whereas $$\varepsilon^{(\beta)}$$ takes one.
- **Assumptions.** The probability is over the friction prior alone and assumes the prior is correct, one coefficient shared by all contacts, contacts that stay where planned, rigid bodies with hard-finger point contacts, and the linearized cone. It says that static contact forces able to resist any wrench exist. Whether the actuators produce those forces, and what happens under dynamic loads, lies outside the statement. A non-positive margin only withholds the certificate: on the 1,599-grasp set, the exact Eq. 12 found 807 grasps meeting the 90% condition, while the margin certified 746. [§III-A](https://arxiv.org/pdf/2607.25049v3#page=2) · [Def. 5, Cor. 1, Prop. 2](https://arxiv.org/pdf/2607.25049v3#page=3) · [§VI-A](https://arxiv.org/pdf/2607.25049v3#page=5)
- **Distributional margin, not used in experiments.** §IV-C defines $$Q_\beta=\mathrm{CVaR}_\beta(\varepsilon(g,\mu))$$, the tail mean of the realized margins rather than the margin at the tail friction. A positive $$Q_\beta$$ also certifies closure (Thm. 1), it is non-increasing in $$\beta$$ (Thm. 2), and under stated regularity conditions its gradient with respect to the wrist pose and hand configuration $$\theta$$ is $$\mathbb{E}[\nabla_\theta\varepsilon(g,\mu)\mid\varepsilon(g,\mu)\le\mathrm{VaR}_\beta]$$ (Thm. 3). No experiment computes $$Q_\beta$$. Optimization-based synthesis instead runs FRoGGeR's min-weight program at $$v_\beta$$, written $$\ell^{*(\beta)}$$, which is differentiable almost everywhere and has the same positivity condition. [§IV-C](https://arxiv.org/pdf/2607.25049v3#page=4)

### One grasp from plan to hold

The cube grasp of the real-robot test shows the whole path. The nominal rule picked it from a candidate pool because $$\varepsilon_{\mathrm{nom}}=+2.87\times10^{-3}$$ at μ = 0.7, so the nominal hull contains the origin. Rebuilt at the tail friction with $$\beta=0.9$$, the hull no longer contains the origin and $$\varepsilon^{(\beta)}=-3.60\times10^{-3}$$, the lowest of the four hardware grasps, so it gets no certificate. The paper does not say how the cube pose was obtained before execution. [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

On the right half of a fixed-base bimanual robot, a 7-DoF RealHand A7 arm and an L6 hand (described as 11-joint, 6-DoF and six-actuator) run a fixed object-relative trajectory with uniform closure settings, lift 5 cm and hold still for 5 s. A RealSense D435i records RGB-D. After the trial, calibrated optical flow with 3D rigid RANSAC over the 4.6–4.8 s hold plateau measures object rotation and translation; arm drift there is at most 0.0011 rad. Bare specimens (μ ≈ 0.5–1.0) held in all 5 trials with at most 2.0° rotation. PTFE-wrapped specimens, PTFE being a low-friction polymer wrap (μ ≈ 0.04–0.20), also held in all 5 trials, but in 2 of them the cube rotated 41.8° and 57.8° and shifted 26.3 mm and 20.1 mm in the hand before wedging against the fingers. Both friction ranges come from the literature and were not measured. Control rates, closure commands, replanning, failure handling and human intervention are not specified in the paper. [§VI-E, Fig. 8](https://arxiv.org/pdf/2607.25049v3#page=7) · [Fig. 1](https://arxiv.org/pdf/2607.25049v3#page=1)

### Simulated execution and what is not learned

There is no training stage, so nothing is trained or frozen. The only quantity fitted to data is $$v_\beta$$, once per prior. Candidates come from FRoGGeR runs: $$S=100$$ per object for the 1,599-grasp LEAP and Allegro set, and $$S=8$$ per object and hand for the synthesis comparison. Risk-adjusted synthesis sets $$\mu_{\mathrm{syn}}=v_\beta$$ in step 1, nominal synthesis sets 0.7. [§V-A](https://arxiv.org/pdf/2607.25049v3#page=4) · [§VI-B](https://arxiv.org/pdf/2607.25049v3#page=5)

- **Shake.** The simulator is not specified in the paper. Contact pads are attached rigidly at each synthesized fingertip contact because the hand's collision geometry is recessed. After 0.3 s of position-controlled closure, gravity is turned off and a force equivalent to 0.5 m/s² acceleration acts for 0.5 s along each of the six signed world axes. A direction passes if the object drifts less than 2 cm and rotates less than 30°. [§VI-D-1](https://arxiv.org/pdf/2607.25049v3#page=6)
- **Lift.** The simulator is not specified in the paper. A position-controlled prismatic mount raises the hand 12 cm at 5 cm/s, while feedforward joint torques computed from 15 N inward contact-force commands hold the grip. Lateral pulls of 1, 3 and 6 times the object weight follow. Retention allows at most 7.5 cm translation and 30° rotation with at least two contacts. [§VI-D-3](https://arxiv.org/pdf/2607.25049v3#page=6)

## Evidence

Apart from the synthesis and hardware rows, each comparison scores the same grasps with different friction choices. The LEAP shake and lift tests keep only grasps established at nominal friction and then lower μ. AUC is the area under the ROC curve, the chance that a randomly chosen retained outcome scores higher than a randomly chosen failed one, with 0.5 as chance.

| Setting | Protocol | Result | Source |
| --- | --- | --- | --- |
| **Offline** · 1,599 FRoGGeR grasps: LEAP 800, Allegro 799 · primitives and YCB objects | Re-score each grasp, adverse prior, β = 0.9 | 746 certified (LEAP 343/800, Allegro 403/799); exact Eq. 12 finds 807. Pearson r with $$\varepsilon_{\mathrm{nom}}$$: 0.32 under the adverse prior, 0.95 under the Gaussian | [Table I](https://arxiv.org/pdf/2607.25049v3#page=5) |
| **Offline** · Shadow Hand · 400 DexGraspNet grasps, 50 bottles × 8 | Fingertips from forward kinematics projected onto the mesh, 8 cone edges | Certified fraction, Gaussian / adverse: Shadow 32.8% / 2.8%, LEAP 99.4% / 42.9%, Allegro 100.0% / 50.4% | [Fig. 5](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Offline** · synthesis · 8 objects × 2 hands × 8 paired runs | $$\ell^{*(\beta)}$$ at Gaussian $$v_\beta$$ ≈ 0.5245 vs $$\ell^*$$ at 0.7, both certified under the adverse prior | 53/128 (41.4%) vs 41/128 (32.0%): +9.4 pp, 95% CI [−2.3, 21.9]. Mean solve time 25.9 vs 16.9 s | [Table II](https://arxiv.org/pdf/2607.25049v3#page=5) |
| **Simulation** (not specified) · LEAP shake · 302 of 641 grasps established | μ ∈ {0.2, 0.3, 0.4}, 906 outcomes; label: all six directions kept | Pooled AUC: $$\varepsilon^{(\beta)}$$ 0.629, $$\ell^*$$ 0.578, $$\varepsilon_{\mathrm{nom}}$$ 0.534. Within object: 0.634 vs 0.538, gap 0.097 [0.024, 0.175]; ε(0.14) 0.636, $$-\mu^*$$ 0.622 | [Table III](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Simulation** (not specified) · LEAP lift · 51 of 105 attempts held at μ = 0.7 | 153 outcomes; label: kept under a 1× weight pull | AUC: $$\varepsilon^{(\beta)}$$ 0.78, $$\ell^*$$ 0.75, $$\varepsilon_{\mathrm{nom}}$$ 0.67. At μ = 0.4 / 0.3 / 0.2: 27 certified 0.89 / 0.81 / 0.70, 24 nominal-only 0.50 / 0.42 / 0.25 | [Table IV, Fig. 7](https://arxiv.org/pdf/2607.25049v3#page=7) |
| **Simulation** · MuJoCo · L6 on xArm7 · 46 objects, one grasp each | 7 coefficients from 0.7 to 0.05; kept: rise over 5 cm, ≥ 1 contact | 29 of 31 contact-making grasps kept at μ = 0.2; no split by score reported | [§VI-D-4](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Real robot** · RealHand A7 + L6 · cube, box, cup | 4 grasps × (5 bare + 5 PTFE) = 40 lift-and-hold trials; nominal picks vs one adverse-tail cup pick | 40/40 held. PTFE cube, $$\varepsilon^{(\beta)}$$ = −3.60: 2/5 slipped (41.8°, 57.8°). Box (−0.57) and both cup grasps (−0.60, +0.09) stayed within 1.8 mm and 2.0° | [Table V](https://arxiv.org/pdf/2607.25049v3#page=7) |

The headline lift split is 70% of 27 certified grasps against 25% of 24 nominal-only grasps at μ = 0.2, which converts to 19/27 and 6/24; the paper reports no interval or test for this gap. Certification is not retention: at μ = 0.2, above $$v_\beta=0.12$$, 30% of the certified grasps still failed the lift, consistent with a static-closure statement that does not model weight-bearing with fixed feedforward torques. A qualitative Allegro pair at μ = 0.3 shows the same direction: the grasp with $$\varepsilon_{\mathrm{nom}}$$ = +0.008 and $$\varepsilon^{(\beta)}$$ = −0.073 dropped the object, the one with +0.013 and +0.002 kept it. [Table IV, Fig. 7](https://arxiv.org/pdf/2607.25049v3#page=7)

No experiment measures contact forces or wrenches. The GWS and margins come from planned contacts, and the RGB-D camera only measures slip after the fact. The paper reports neither seeds nor repetitions for the simulated tests. On hardware the PTFE cube weighed 40.0 g against 21.7 g bare, so friction was not the only change. [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

FIRMGrasp targets the gap between the friction a grasp is planned for and the friction it meets. The transferable idea is the nesting argument: when all contacts share one coefficient, a probability statement over a scalar prior reduces to one hull at one coefficient, so any pipeline that already computes ε can adopt it by changing μ.

**Limitation (my reading).** Within objects, epsilon at the 0.14 quantile (0.636) and the critical-friction score (0.622) rank as well as $$\varepsilon^{(\beta)}$$ (0.634), so the ranking gain comes from evaluating at low friction, and the tail mean adds the $$\Delta_\beta$$ reserve rather than better ranking. The authors note that light static lifts did not separate drop rates; in addition, the one slipping grasp also changed mass, and the box and nominal cup grasps with negative $$\varepsilon^{(\beta)}$$ did not slip, so the hardware data do not yet show the margin predicting slip. [Table III](https://arxiv.org/pdf/2607.25049v3#page=6) · [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

**Proposed check.** Repeat the bare and PTFE trials with mass-matched specimens and several grasps on each side of $$\varepsilon^{(\beta)}$$ = 0 per object, then report slip rate by margin sign.

### Related Papers

- [Why the direction of a task force matters for grasp selection](/paper/p/2612.10615/)
- [How DexGS evaluates grasp stability and geometry together](/paper/p/2612.18062/)
- [How FiLM separates harmless slip from an impending grasp failure](/paper/p/2612.25707/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Ferrari–Canny epsilon과 FRoGGeR의 min-weight metric은 grasp를 고정된 마찰계수 하나에서 평가한다. 그래서 μ = 0.7에서 force closure로 판정된 grasp도 더 미끄러운 표면에서는 closure를 잃을 수 있다.
- **기여.** FIRMGrasp는 같은 signed Ferrari–Canny margin을 friction prior의 lower-tail CVaR인 $$v_\beta$$에서 계산하고, 이 값으로 FRoGGeR가 만든 grasp 후보의 순위를 매겨 고른다(Alg. 1).
- **Novelty.** 마찰계수가 낮아질수록 grasp wrench space가 monotonic하게 줄어들기 때문에, $$v_\beta$$에서 convex hull 하나만 계산하면 부호로 판정할 수 있다. Margin이 양수이면 가정한 prior 아래에서 확률 $$\beta$$ 이상으로 force closure가 성립하고, 마찰이 더 낮아지는 오차에 대한 reserve $$\Delta_\beta$$도 생긴다.
- **검증.** LEAP simulation shake test(grasp–마찰 조합 906개)에서 pooled AUC는 0.629로 nominal epsilon의 0.534보다 높았다. LEAP simulation lift 51개에서 μ = 0.2일 때 adverse prior로 certified된 grasp 27개의 유지율은 70%, nominal에서만 certified된 grasp 24개는 25%였다.
- **한계.** 보장은 모든 contact가 마찰계수 하나를 공유하고 contact가 고정된 경우의 정적 force closure에 한정된다. Margin은 힘을 측정하지 않고 planning 단계에서 계산하며, 실제 A7–L6 lift-and-hold 40회는 모두 물체를 유지했다. Slip은 margin이 가장 낮은 grasp의 PTFE trial 5회 중 2회에서만 나타났다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

FIRMGrasp는 아무것도 학습하지 않고 실행 중 센서도 읽지 않는다. 기존 analytic grasp-quality metric을 계산할 마찰계수 하나만 바꾸며, 그 값을 friction prior와 confidence level에서 정한다. [§III–IV](https://arxiv.org/pdf/2607.25049v3#page=2)

### 입력과 출력

- **Grasp.** $$g=(\mathcal{C}, q_h, X^o)$$는 hand configuration $$q_h\in\mathbb{R}^{n_h}$$, hand base frame 기준 object pose $$X^o\in SE(3)$$, 손가락별 forward kinematics로 얻은 contact set $$\mathcal{C}$$로 이뤄진다. Contact $$i$$는 점 $$p^{(i)}\in\mathbb{R}^3$$와 frame $$\{t_x^{(i)}, t_y^{(i)}, n^{(i)}\}$$를 가지며, $$n^{(i)}$$는 물체 안쪽을 향하는 unit surface normal이다. 위치·normal·force·wrench는 모두 object frame에서 표현한다. Moment는 물체 무게중심 $$o$$ 기준이고 길이 단위는 m다. [Fig. 2, §III](https://arxiv.org/pdf/2607.25049v3#page=2)
- **Friction prior와 confidence.** 모든 contact가 공유하는 마찰계수 하나에 대한 분포 $$p_\mu$$와 $$\beta\in(0,1)$$다. 실험은 [0.05, 2]로 clip한 Gaussian prior $$\mathcal{N}(0.7, 0.1^2)$$와, 질량의 절반을 미끄러운 contact에 두는 adverse mixture $$0.5\,\mathcal{U}(0.7,1.0)+0.5\,\mathcal{U}(0.1,0.3)$$를 모두 $$\beta=0.9$$에서 쓴다. [§V-C](https://arxiv.org/pdf/2607.25049v3#page=4)
- **출력.** Grasp마다 signed scalar $$\varepsilon^{(\beta)}(g)$$ 하나와, 후보 pool에서 점수가 가장 높은 grasp $$\hat g$$다. Friction cone의 각 edge에 unit normal force를 주므로 margin 단위는 newton이 아니라 "wrench unit"이다. 실물 실험 표는 $$10^{-3}$$ 단위로 적는다.

### 단계별 처리

| 단계 | 입력 | 계산 | 다음 단계로 넘기는 값 |
| --- | --- | --- | --- |
| 1. 후보 | Object mesh와 pose, hand model, synthesis friction $$\mu_{\mathrm{syn}}$$ | 샘플링한 palm pose와 finger preshape에서 FRoGGeR의 min-weight program을 contact·joint limit·collision 제약과 함께 푼다 | 저장된 contact를 가진 grasp. $$\ell^*(g;\mu_{\mathrm{syn}})>0$$일 때만 남긴다 |
| 2. Tail friction | Prior $$p_\mu$$, $$\beta$$ | Prior마다 한 번, $$2\times10^5$$개 샘플로 $$v_\beta=\mathrm{CVaR}_\beta(\mu)$$를 추정한다 | 마찰계수 하나 |
| 3. Wrench hull | Contact, $$v_\beta$$ | $$v_\beta$$에서 primitive wrench를 만들고 $$\mathbb{R}^6$$에서 convex hull을 구한다 | $$\mathcal{W}(v_\beta)$$ |
| 4. Margin | Hull | 원점에서 hull facet까지의 가장 작은 signed distance | $$\varepsilon^{(\beta)}(g)$$ |
| 5. 선택 | 남긴 grasp들 | $$\varepsilon^{(\beta)}>10^{-10}$$이면 certified로 분류하고 최댓값을 고른다 | 실행할 $$\hat g$$ |

FRoGGeR는 공개된 grasp synthesis library이고, 여기서는 Drake toolbox 위에서 돈다. Min-weight metric $$\ell^*$$는 $$W\alpha=0$$, $$\mathbf{1}^\top\alpha=1$$, $$\alpha_i\ge\ell$$ 조건에서 $$\ell$$을 최대화하는 linear program의 최적값이다. $$W$$는 primitive wrench를 모은 $$6\times m$$ 행렬이고 $$m$$은 contact 수와 cone edge 수의 곱이다. [Alg. 1, Eq. 16](https://arxiv.org/pdf/2607.25049v3#page=4)

**2단계, tail friction.** Confidence $$\beta$$에서의 CVaR(conditional value-at-risk)는 가장 나쁜 $$1-\beta$$ 비율 결과의 평균이고, 여기서는 가장 낮은 마찰계수들의 평균이다. VaR는 그에 대응하는 quantile $$q_\beta$$이며, 둘의 차이가 friction reserve다.

$$ v_\beta=\frac{1}{1-\beta}\int_0^{1-\beta}F_\mu^{-1}(u)\,du,\qquad q_\beta=F_\mu^{-1}(1-\beta),\qquad \Delta_\beta=q_\beta-v_\beta\ge 0 . $$

Adverse mixture에서 $$\beta=0.9$$이면 전체 질량의 하위 10%는 저마찰 성분의 [0.10, 0.14] 구간이다. 따라서 $$q_\beta=0.14$$, $$v_\beta=0.12$$, $$\Delta_\beta=0.02$$이고, 논문이 보고한 값과 같다. Gaussian prior에서는 $$v_\beta\approx0.5245$$다. [Eq. 7](https://arxiv.org/pdf/2607.25049v3#page=3) · [§V-D, §VI-A–B](https://arxiv.org/pdf/2607.25049v3#page=5)

**3단계, wrench hull.** Friction cone은 미끄러지지 않는 contact force의 범위, 즉 접선력이 normal force의 $$\mu$$배 이하인 범위를 정한다. 각 cone을 generator라 부르는 $$n_s$$개의 edge force로 linearize하며, 접선 방향 $$\hat t_{ij}$$는 서로 반대인 쌍으로 둔다(LEAP·Allegro는 $$n_s=4$$, Shadow는 8). Normal force를 1로 두면 contact $$i$$의 generator $$j$$와, force와 $$o$$ 기준 moment를 이어 붙인 wrench는 다음과 같다.

$$ f_{ij}(\mu)=n^{(i)}+\mu\,\hat t_{ij},\qquad w_{ij}(\mu)=\begin{bmatrix} f_{ij}(\mu)\\ (p^{(i)}-o)\times f_{ij}(\mu)\end{bmatrix}=a_{ij}+\mu\,b_{ij}. $$

Grasp wrench space(GWS) $$\mathcal{W}(\mu)=\mathrm{conv}\{w_{ij}(\mu)\}$$는 contact들이 낼 수 있는 net wrench의 집합이다. 접선 방향이 쌍으로 있으므로 더 작은 $$\mu'$$의 generator는 $$\mu$$에서의 쌍의 convex combination이 되고, $$\mu'\le\mu$$이면 $$\mathcal{W}(\mu')\subseteq\mathcal{W}(\mu)$$다. 아래의 모든 보장은 이 nesting에서 나온다. [Eqs. 4–5](https://arxiv.org/pdf/2607.25049v3#page=2) · [Lemma 1](https://arxiv.org/pdf/2607.25049v3#page=3)

**4단계, margin.** Force closure는 contact들이 어떤 외부 wrench든 버틸 수 있다는 뜻이며, 원점이 $$\mathcal{W}(\mu)$$ 안에 있을 때 성립한다. Hull의 바깥쪽 unit facet normal 집합을 $$D(g,\mu)$$라 하면 다음과 같다.

$$ \varepsilon(g,\mu)=\min_{d\in D(g,\mu)}\ \sup_{w\in\mathcal{W}(\mu)} d^\top w . $$

원점이 안에 있으면 이 값은 Ferrari–Canny epsilon, 즉 GWS 안에 원점 중심으로 넣을 수 있는 가장 큰 ball의 반지름이며 가장 약한 wrench 방향이 정한다. 원점이 밖에 있으면 같은 식이 음수가 되므로 부호만으로 closure 여부가 갈린다. FIRMGrasp의 점수는 $$\varepsilon^{(\beta)}(g)=\varepsilon(g,v_\beta)$$이고, nominal baseline은 $$\varepsilon_{\mathrm{nom}}=\varepsilon(g,0.7)$$이다. [Eq. 6](https://arxiv.org/pdf/2607.25049v3#page=2) · [Eq. 9](https://arxiv.org/pdf/2607.25049v3#page=3)

### 부호가 보장하는 것

$$ \varepsilon^{(\beta)}(g)>0 \;\Longrightarrow\; \Pr_{\mu\sim p_\mu}\big[\varepsilon(g,\mu)>0\big]\ge\beta $$

- **Certificate(Cor. 1).** Margin이 양수이면 원점이 $$\mathcal{W}(v_\beta)$$ 안에 있다. Nesting에 의해 모든 $$\mu\ge v_\beta$$에서 closure가 유지되고, $$v_\beta\le q_\beta$$이므로 $$\Pr[\mu\ge v_\beta]\ge\beta$$다.
- **Reserve(Prop. 2).** 실제 마찰계수 $$\tilde\mu$$가 prior에서 뽑은 값보다 최대 $$\delta\le\Delta_\beta$$만큼 낮을 수 있어도, 즉 almost surely $$\tilde\mu\ge\mu-\delta$$이면 같은 확률 하한이 유지된다. Quantile $$q_\beta$$에서 판정하는 규칙에는 이런 reserve가 없다.
- **Confidence에 따른 순서(Prop. 1).** $$\beta$$를 올리면 $$v_\beta$$가 낮아지고 hull이 줄어들므로, 양수 margin은 같거나 작아질 뿐이다.
- **정확한 대안.** Critical friction $$\mu^*(g)=\inf\{\mu:\varepsilon(g,\mu)>0\}$$를 알면 연속 prior에서 closure 확률을 $$1-F_\mu(\mu^*)$$로 정확히 계산할 수 있다(Eq. 12). 다만 $$\mu^*$$를 찾으려면 hull 여러 개로 bisection을 해야 하고, $$\varepsilon^{(\beta)}$$는 hull 하나면 된다.
- **가정.** 이 확률은 friction prior에 대해서만 계산하며, prior가 맞고, 모든 contact가 마찰계수 하나를 공유하고, contact가 계획한 위치에 머물고, rigid body와 hard-finger point contact이며, cone을 linearize했다는 가정을 전제로 한다. 보장하는 것은 어떤 wrench든 버틸 수 있는 정적 contact force가 존재한다는 사실이다. Actuator가 그 힘을 실제로 낼 수 있는지, dynamic load에서 어떻게 되는지는 이 명제 밖에 있다. Margin이 양수가 아니면 certificate를 주지 않을 뿐이다. Grasp 1,599개에서 정확한 Eq. 12로는 807개가 90% 조건을 만족했지만 margin으로 certified된 것은 746개였다. [§III-A](https://arxiv.org/pdf/2607.25049v3#page=2) · [Def. 5, Cor. 1, Prop. 2](https://arxiv.org/pdf/2607.25049v3#page=3) · [§VI-A](https://arxiv.org/pdf/2607.25049v3#page=5)
- **실험에 쓰지 않은 distributional margin.** §IV-C는 tail friction에서의 margin 대신, realized margin의 tail 평균인 $$Q_\beta=\mathrm{CVaR}_\beta(\varepsilon(g,\mu))$$를 정의한다. $$Q_\beta$$가 양수여도 closure가 certified되고(Thm. 1), $$\beta$$에 대해 증가하지 않으며(Thm. 2), 명시한 regularity 조건에서 wrist pose와 hand configuration $$\theta$$에 대한 gradient는 $$\mathbb{E}[\nabla_\theta\varepsilon(g,\mu)\mid\varepsilon(g,\mu)\le\mathrm{VaR}_\beta]$$다(Thm. 3). 어떤 실험도 $$Q_\beta$$를 계산하지 않았다. 최적화 기반 synthesis는 대신 FRoGGeR의 min-weight program을 $$v_\beta$$에서 푸는 $$\ell^{*(\beta)}$$를 쓰며, 이는 거의 모든 곳에서 미분 가능하고 양수 조건이 같다. [§IV-C](https://arxiv.org/pdf/2607.25049v3#page=4)

### Grasp 하나를 계획부터 hold까지

실물 실험의 cube grasp로 전체 흐름을 따라갈 수 있다. Nominal 규칙은 μ = 0.7에서 $$\varepsilon_{\mathrm{nom}}=+2.87\times10^{-3}$$, 즉 nominal hull이 원점을 포함하므로 후보 pool에서 이 grasp를 골랐다. $$\beta=0.9$$의 tail friction에서 hull을 다시 만들면 원점이 빠져 $$\varepsilon^{(\beta)}=-3.60\times10^{-3}$$이 되고, 실물 grasp 4개 중 가장 낮아 certificate를 받지 못한다. 실행 전에 cube pose를 어떻게 얻었는지는 논문에 명시되지 않았다. [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

고정 base 양팔 로봇의 오른쪽 절반, 즉 7-DoF RealHand A7 arm과 L6 hand(논문은 11-joint, 6-DoF, six-actuator로 기술)가 물체 기준 고정 trajectory를 동일한 closure 설정으로 실행하고, 5 cm 들어 올린 뒤 5 s 동안 정지 상태로 hold한다. RealSense D435i가 RGB-D를 기록한다. Trial이 끝난 뒤 4.6–4.8 s hold 구간에서 calibrated optical flow와 3D rigid RANSAC으로 물체의 회전·이동을 측정하며, 이 구간의 arm drift는 0.0011 rad 이하다. Bare 시편(μ ≈ 0.5–1.0)은 5회 모두 유지했고 최대 회전은 2.0°였다. 마찰이 낮은 polymer인 PTFE로 감싼 시편(μ ≈ 0.04–0.20)도 5회 모두 유지했지만, 그중 2회에서 cube가 손 안에서 41.8°와 57.8° 회전하고 26.3 mm와 20.1 mm 이동한 뒤 손가락 사이에 끼어 멈췄다. 두 마찰 범위는 문헌값이며 직접 측정하지 않았다. Control rate, closure 명령값, replanning, 실패 처리, 사람의 개입은 논문에 명시되지 않았다. [§VI-E, Fig. 8](https://arxiv.org/pdf/2607.25049v3#page=7) · [Fig. 1](https://arxiv.org/pdf/2607.25049v3#page=1)

### Simulation 실행과 학습하지 않는 부분

Training 단계가 없으므로 학습하거나 freeze하는 부분도 없다. 데이터에서 추정하는 값은 prior마다 한 번 구하는 $$v_\beta$$뿐이다. 후보는 FRoGGeR run에서 나온다. LEAP·Allegro grasp 1,599개는 물체당 $$S=100$$ run, synthesis 비교는 물체·손 조합당 $$S=8$$ run이다. Risk-adjusted synthesis는 1단계에서 $$\mu_{\mathrm{syn}}=v_\beta$$, nominal synthesis는 0.7을 쓴다. [§V-A](https://arxiv.org/pdf/2607.25049v3#page=4) · [§VI-B](https://arxiv.org/pdf/2607.25049v3#page=5)

- **Shake.** Simulator는 논문에 명시되지 않았다. 손의 collision geometry가 안쪽으로 들어가 있어 synthesis한 fingertip contact마다 contact pad를 rigid하게 고정한다. 0.3 s 동안 position control로 손을 닫은 뒤 중력을 끄고, 0.5 m/s² 가속도에 해당하는 힘을 world 좌표축의 ± 여섯 방향마다 0.5 s씩 가한다. 물체 이동이 2 cm 미만이고 회전이 30° 미만이면 그 방향을 통과로 본다. [§VI-D-1](https://arxiv.org/pdf/2607.25049v3#page=6)
- **Lift.** Simulator는 논문에 명시되지 않았다. Position control되는 prismatic mount가 손을 5 cm/s로 12 cm 들어 올리고, 15 N의 안쪽 contact-force 명령에서 계산한 feedforward joint torque가 grip을 유지한다. 이어서 물체 무게의 1, 3, 6배인 lateral pull을 가한다. 이동 7.5 cm 이하, 회전 30° 이하, contact 2개 이상이면 유지로 본다. [§VI-D-3](https://arxiv.org/pdf/2607.25049v3#page=6)

## 검증 결과

Synthesis와 실물 행을 빼면, 각 비교는 같은 grasp를 서로 다른 마찰계수 선택으로 평가한다. LEAP shake·lift test는 nominal 마찰에서 contact가 형성된 grasp만 남긴 뒤 μ를 낮춘다. AUC는 ROC curve 아래 면적으로, 무작위로 고른 유지 결과가 무작위로 고른 실패 결과보다 높은 점수를 받을 확률이며 0.5가 chance다.

| 환경 | 프로토콜 | 결과 | 원문 |
| --- | --- | --- | --- |
| **Offline** · FRoGGeR grasp 1,599개: LEAP 800, Allegro 799 · geometric primitive와 YCB 물체 | 각 grasp를 다시 채점, adverse prior, β = 0.9 | 746개 certified(LEAP 343/800, Allegro 403/799). 정확한 Eq. 12로는 807개. $$\varepsilon_{\mathrm{nom}}$$과의 Pearson r: adverse prior 0.32, Gaussian 0.95 | [Table I](https://arxiv.org/pdf/2607.25049v3#page=5) |
| **Offline** · Shadow Hand · DexGraspNet grasp 400개, 병 50개 × 8 | Forward kinematics로 구한 fingertip을 mesh에 투영, cone edge 8개 | Certified 비율 Gaussian / adverse: Shadow 32.8% / 2.8%, LEAP 99.4% / 42.9%, Allegro 100.0% / 50.4% | [Fig. 5](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Offline** · synthesis · 물체 8개 × 손 2개 × paired run 8회 | Gaussian $$v_\beta$$ ≈ 0.5245의 $$\ell^{*(\beta)}$$ 대 0.7의 $$\ell^*$$, 둘 다 adverse prior로 certify | 53/128(41.4%) 대 41/128(32.0%): +9.4%p, 95% CI [−2.3, 21.9]. 평균 solve time 25.9 대 16.9 s | [Table II](https://arxiv.org/pdf/2607.25049v3#page=5) |
| **Simulation**(명시되지 않음) · LEAP shake · grasp 641개 중 contact를 형성한 302개 | μ ∈ {0.2, 0.3, 0.4}, 결과 906개, label: 여섯 방향 모두 유지 | Pooled AUC: $$\varepsilon^{(\beta)}$$ 0.629, $$\ell^*$$ 0.578, $$\varepsilon_{\mathrm{nom}}$$ 0.534. 물체 내: 0.634 대 0.538, 차이 0.097 [0.024, 0.175]. ε(0.14) 0.636, $$-\mu^*$$ 0.622 | [Table III](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Simulation**(명시되지 않음) · LEAP lift · 시도 105회 중 51개가 μ = 0.7에서 유지 | 결과 153개, label: 무게 1배 lateral pull에서 유지 | AUC: $$\varepsilon^{(\beta)}$$ 0.78, $$\ell^*$$ 0.75, $$\varepsilon_{\mathrm{nom}}$$ 0.67. μ = 0.4 / 0.3 / 0.2에서 certified 27개 0.89 / 0.81 / 0.70, nominal-only 24개 0.50 / 0.42 / 0.25 | [Table IV, Fig. 7](https://arxiv.org/pdf/2607.25049v3#page=7) |
| **Simulation** · MuJoCo · xArm7의 L6 · 물체 46개, 물체당 grasp 1개 | 0.7에서 0.05까지 마찰계수 7개, 유지: 5 cm 초과 상승, contact 1개 이상 | Contact를 만든 grasp 31개 중 29개가 μ = 0.2에서 유지. 점수별 분리는 보고하지 않음 | [§VI-D-4](https://arxiv.org/pdf/2607.25049v3#page=6) |
| **Real robot** · RealHand A7 + L6 · cube, box, cup | Grasp 4개 × (bare 5 + PTFE 5) = lift-and-hold 40회, nominal 선택 대 adverse-tail cup 선택 1개 | 40/40 유지. PTFE cube($$\varepsilon^{(\beta)}$$ = −3.60) 2/5 slip(41.8°, 57.8°). Box(−0.57)와 cup grasp 2개(−0.60, +0.09)는 1.8 mm, 2.0° 이내 | [Table V](https://arxiv.org/pdf/2607.25049v3#page=7) |

핵심 lift 결과는 μ = 0.2에서 certified grasp 27개 중 70%, nominal-only grasp 24개 중 25%가 유지된 것이고, 개수로 환산하면 19/27과 6/24다. 논문은 이 차이에 대한 interval이나 검정을 보고하지 않았다. Certificate를 받았다고 해서 유지되는 것은 아니다. $$v_\beta=0.12$$보다 높은 μ = 0.2에서도 certified grasp의 30%가 lift에 실패했으며, 이는 고정 feedforward torque로 무게를 버티는 상황을 다루지 않는 정적 closure 명제와 맞는 결과다. μ = 0.3의 Allegro 정성 비교 한 쌍도 같은 방향이다. $$\varepsilon_{\mathrm{nom}}$$ = +0.008, $$\varepsilon^{(\beta)}$$ = −0.073인 grasp는 물체를 놓쳤고, +0.013과 +0.002인 grasp는 유지했다. [Table IV, Fig. 7](https://arxiv.org/pdf/2607.25049v3#page=7)

어떤 실험도 contact force나 wrench를 측정하지 않는다. GWS와 margin은 계획한 contact에서 계산하고, RGB-D camera는 사후에 slip만 측정한다. Simulation test의 seed와 반복 수는 보고되지 않았다. 실물에서 PTFE cube는 40.0 g, bare cube는 21.7 g이어서 마찰만 바뀐 것이 아니다. [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

FIRMGrasp가 겨냥한 문제는 grasp를 계획할 때 가정한 마찰과 실제로 만나는 마찰의 차이다. 가져갈 아이디어는 nesting 논증이다. 모든 contact가 마찰계수 하나를 공유하면 scalar prior에 대한 확률 명제가 마찰계수 하나에서의 hull 하나로 줄어들므로, 이미 ε를 계산하는 pipeline은 μ만 바꿔 적용할 수 있다.

**한계(필자의 판단).** 물체 내 AUC에서 0.14 quantile의 epsilon(0.636)과 critical-friction score(0.622)도 $$\varepsilon^{(\beta)}$$(0.634)만큼 순위를 잘 매긴다. 따라서 순위 개선은 낮은 마찰에서 평가한 효과이고, tail mean이 더하는 것은 더 나은 순위보다 $$\Delta_\beta$$ reserve다. 저자들은 가벼운 정적 lift로는 drop 비율이 갈리지 않았다고 밝혔다. 그에 더해 slip한 grasp 하나는 질량도 함께 바뀌었고, $$\varepsilon^{(\beta)}$$가 음수인 box와 nominal cup grasp는 slip하지 않았으므로, 실물 데이터는 아직 margin이 slip을 예측한다는 것을 보여 주지 못한다. [Table III](https://arxiv.org/pdf/2607.25049v3#page=6) · [Table V](https://arxiv.org/pdf/2607.25049v3#page=7)

**확인 제안.** 질량을 맞춘 bare·PTFE 시편으로, 물체마다 $$\varepsilon^{(\beta)}$$ = 0 양쪽에 놓인 grasp 여러 개를 다시 시험하고 margin 부호별 slip 비율을 보고하면 된다.

### 관련 논문

- [파지를 고를 때 과제에 필요한 힘의 방향이 중요한 이유](/paper/p/2612.10615/)
- [DexGS가 파지 유지와 기하 조건을 함께 평가하는 방식](/paper/p/2612.18062/)
- [FiLM이 안전한 미끄러짐과 파지 실패의 징후를 구분하는 방법](/paper/p/2612.25707/)
