---
layout: paper-brief
nav_exclude: true
section: paper
title: "Separating Benign Micro-Slip from Grasp Failure: Cross-Gripper FiLM Tactile-Wrist Fusion and Cost-Aware Reflex Control under Stribeck Contact"
description: "Can FiLM distinguish a safe slip from a failing grasp? In MuJoCo, it caught 51.7% of failures versus 53.4% for concatenation at the same 3.7% false alarm rate."
paper_id: arxiv:2612.25707
permalink: /paper/p/2612.25707/
comment_id: paper-2612.25707
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: ["Manu Pareek", "Atul Purohit", "Arya Shah"]
venue: "arXiv preprint (cs.RO, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.25707v1
aliases: ["FiLM TacWrist-Fuse", "TacWrist-Concat", "Cost-Aware PPO Reflex", "Benign Micro-Slip"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.25707v1
summary: "Counting secure grasps with local slip cut a tactile rule’s AUROC from 0.978 to 0.640 in MuJoCo. Combining touch and wrist force caught about half the failures at a 5% false alarm target, and a bounded proportional reflex rescued slightly more grasps without damage than cost-aware PPO."
summary_ko: "MuJoCo에서 미세하게 미끄러져도 손잡이를 놓치지 않은 경우를 포함하자 tactile shear 규칙의 AUROC가 0.978에서 0.640으로 낮아졌다. 오경보율 목표를 5%로 맞추면 촉각과 손목 힘을 함께 쓴 모델은 실패의 절반가량을 미리 감지했고, 손상 없이 파지를 회복한 비율은 힘을 제한한 비례 제어가 cost-aware PPO보다 조금 높았다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.failure-detection, contribution.method, contribution.benchmark, contribution.empirical-analysis, artifact.controller, artifact.evaluation-protocol, artifact.benchmark-suite]
featured_tags: [topic.failure-detection, topic.tactile-sensing, fusion.film, goal.contact-safety, sim.mujoco]
conditions:
  - label: "Author benchmark · 2,800 pulls with five simulated two-finger grippers and seven tasks"
    source: "§§3.1–3.3, Tables 1–2, Eq. 1"
    tags: [evalenv.simulation, sim.mujoco, eef.parallel-gripper, morphology.two-finger, eefmodel.franka-hand, eefmodel.robotiq-2f-85, task.grasping, object.rigid-object, object.articulated-object, datasource.simulation-data, dataunit.episode, annotation.contact-label, annotation.success-label, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, robust.sensor-noise, repro.seeds, repro.environment-spec]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, granularity.per-taxel, signal.normal-force, origin.simulated, stage.data-collection]
      - [modality.force-torque, site.wrist, origin.simulated, stage.data-collection]
      - [signal.slip, origin.derived, use.training-target]
  - label: "Shear-lag heuristic · changing the negative set from zero-slip holds to all holds"
    source: "§§3.2 and 5.1, Fig. 1a, Table 3"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, issue.metric-validity, probe.re-evaluation, statistics.multiple-seeds]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, origin.simulated, stage.offline-assessment]
  - label: "FiLM TacWrist-Fuse · supervised pre-loss detection on a gripper excluded from model fitting"
    source: "§§3.3, 4.1 and 5.1, Eq. 2, Tables 3–4"
    tags: [methodrole.proposed-method, family.tactile-encoder, family.multimodal-encoder, backbone.cnn, fusion.film, learning.supervised-learning, taskgen.classification, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, exposure.held-out, traincoverage.multi-embodiment-training, statistics.multiple-seeds, statistics.standard-deviation, dataquality.calibration, goal.generalization]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, granularity.per-taxel, signal.normal-force, origin.simulated, stage.training-and-inference]
      - [modality.force-torque, site.wrist, origin.simulated, stage.training-and-inference]
  - label: "Tactile and wrist inputs concatenated before a shared temporal encoder · Stribeck pulls"
    source: "§4.1 and Table 3"
    tags: [methodrole.baseline, backbone.cnn, fusion.concatenation, fusion.early-fusion, learning.supervised-learning, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, exposure.held-out, statistics.multiple-seeds]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, signal.normal-force, origin.simulated, stage.training-and-inference]
      - [modality.force-torque, site.wrist, origin.simulated, stage.training-and-inference]
  - label: "Single-modality tactile TCN"
    source: "§5.1, Tables 3–4"
    tags: [methodrole.baseline, backbone.cnn, ablation.without-force-torque, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, exposure.held-out]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, origin.simulated, stage.training-and-inference]
  - label: "Single-modality wrist TCN"
    source: "§5.1, Tables 3–4"
    tags: [methodrole.baseline, backbone.cnn, ablation.without-touch, evalenv.simulation, sim.mujoco, protocol.offline-evaluation, exposure.held-out]
    sensors:
      - [modality.force-torque, site.wrist, origin.simulated, stage.training-and-inference]
  - label: "Cost-aware PPO correction · bounded grip at 200 Hz on 75 feasible slips and 75 eligible holds"
    source: "§§4.2 and 5.2, Eq. 3, Table 5"
    tags: [methodrole.proposed-method, system.reactive-policy, role.controller, learning.online-rl, backbone.mlp, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, evalenv.simulation, sim.mujoco, exposure.held-out, morphology.two-finger, task.grasping, object.fragile-object, metric.success-rate, metric.recovery-rate, metric.policy-frequency, goal.contact-safety, goal.control-responsiveness, statistics.multiple-seeds]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, signal.normal-force, origin.simulated, use.controller-feedback, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, origin.simulated, use.controller-feedback, use.policy-input, stage.training-and-inference]
  - label: "Bounded proportional reflex · same multiplier and dead zone with zero learned correction"
    source: "§4.2, Eq. 3, Table 5, Fig. 3"
    tags: [methodrole.baseline, methodrole.ablation, probe.matched-baseline, probe.controlled-ablation, role.controller, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, evalenv.simulation, sim.mujoco, exposure.held-out, task.grasping, object.fragile-object, metric.success-rate, metric.recovery-rate]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, origin.simulated, use.controller-feedback]
      - [modality.force-torque, site.wrist, origin.simulated, use.controller-feedback]
  - label: "PPO without the explicit slip prior"
    source: "§4.2 and Table 5"
    tags: [methodrole.ablation, probe.controlled-ablation, learning.online-rl, role.controller, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, evalenv.simulation, sim.mujoco, object.fragile-object, metric.recovery-rate, metric.success-rate]
  - label: "Tactile bang-bang clamp · shear-lag threshold of 0.25"
    source: "§§4.2 and 5.2, Table 5"
    tags: [methodrole.baseline, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, evalenv.simulation, sim.mujoco, object.fragile-object, metric.recovery-rate, metric.success-rate]
    sensors:
      - [modality.touch, site.fingertip, site.finger-pad, origin.simulated, use.controller-feedback]
  - label: "Nominal open loop on the main slip and hold trials"
    source: "§4.2, Table 5"
    tags: [methodrole.baseline, execution.open-loop, evalenv.simulation, sim.mujoco, object.fragile-object, metric.recovery-rate, metric.success-rate]
  - label: "Simulated pad radius and stiffness perturbations"
    source: "§6.1, Table 6, Fig. 4a"
    tags: [evalenv.simulation, sim.mujoco, probe.stress-test, auditoutcome.sensitivity, metric.slip-rate, metric.recovery-rate]
  - label: "Separate 4-DoF bounded reflex · 60 simulated lift and pull episodes with a 36 N damage ceiling"
    source: "§6.2, Table 7, Fig. 4b"
    tags: [evalenv.simulation, sim.mujoco, role.controller, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, object.fragile-object, metric.recovery-rate, goal.contact-safety]
    sensors:
      - [modality.touch, granularity.per-taxel, origin.simulated, use.controller-feedback]
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.simulated, use.controller-feedback]
figures:
  - image: /paper/p/2612.25707/images/figure-1.png
    alt:
      en: "Bar charts of pre-loss AUROC by negative set and by contact model across tactile, wrist and fusion detectors."
      ko: "Tactile, wrist, fusion detector별로 negative set과 contact model에 따라 달라지는 파지 이탈 전 AUROC."
    caption:
      en: "Look at Tactile Shear-Lag in (a). Switching from pale to dark blue puts successful grasps with local slip back into the comparison. In (b) the colors switch friction models, and the concatenation baseline is absent."
      ko: "(a)의 Tactile Shear-Lag에서 연한 파랑과 진한 파랑의 차이가 미세하게 미끄러진 채 파지를 유지한 사례를 포함한 효과다. (b)는 색으로 마찰 모델을 구분하며 concatenation 결과가 없다."
    locator: "Fig. 1 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.25707v1#page=3
  - image: /paper/p/2612.25707/images/figure-2.png
    alt:
      en: "Pre-loss catch rates at three false alarm targets and warning times among detected failures at the 5% target."
      ko: "세 가지 오경보율 목표에서의 catch rate와 5% 목표에서 감지한 실패에 한정한 경고 시간."
    caption:
      en: "Follow the cyan and purple points at 5% on the left before reading the corresponding fusion bars on the right. Each bar measures lead time only on failures caught by its own detector."
      ko: "왼쪽 5% 지점의 청록색과 보라색 점을 먼저 보고 오른쪽에서 같은 색 막대를 비교한다. 경고 시간은 각 detector가 미리 감지한 실패에서만 측정했다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.25707v1#page=4
  - image: /paper/p/2612.25707/images/figure-3.png
    alt:
      en: "Uncrushed rescues versus mean crush rate for eight controllers alongside a bar chart of excess grip impulse."
      ko: "제어기 8종의 평균 crush rate와 uncrushed rescue 비율을 나타낸 산점도와 excess grip impulse 막대그래프."
    caption:
      en: "The purple PPO star sits below and to the left of the blue proportional square. The policy sacrifices some rescues for a lower mean crush rate. The bars in (b) show how much extra force accumulated over time."
      ko: "보라색 PPO 별은 파란색 비례 제어 사각형보다 왼쪽 아래에 있다. 평균 손상률과 손상 없는 파지 회복률이 함께 낮아졌다. (b)는 추가로 가한 힘을 시간에 걸쳐 적분한 값이다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.25707v1#page=6
---

## At a Glance

- **Problem.** The outer edge of a fingertip can slide while the grasp holds. A detector tested against motionless contacts gets an easy pass on exactly the alarms that might make a gripper squeeze too hard.
- **Contribution.** Pareek and colleagues include those secure grasps in a benchmark of 2,800 MuJoCo pulls and score whether a reflex saves the grasp without crushing the object.
- **Novelty.** FiLM lets wrist load change how a temporal encoder reads local shear. A policy learns a correction to a bounded grip command driven by the predicted risk.
- **Evidence.** With benign slip included, a shear rule drops from 0.978 to 0.640 AUROC. At a 5% false alarm target under Stribeck friction, concatenation caught 53.4% of failures and FiLM caught 51.7%.
- **Limitation.** The study uses simulated grippers and damage thresholds. The test gripper was excluded from fitting, but its participation in threshold calibration remains unclear.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When the magnet lets go, what is still in the fingers?

In the authors’ `cabinet_magnet` task, two jaws pinch a rigid handle and pull against a magnetic catch. Resistance from the catch peaks at 25 N over a 3 mm exponential profile. As the catch releases, the wrist can register a sharper transient than it sees during an actual loss with a weak grip. A rule that sounds an alarm at the largest sudden drop in wrist force can therefore rank the clean opening as the more dangerous event. [Table 2, p. 2](https://arxiv.org/pdf/2612.25707v1#page=2) · [§3.3, p. 3](https://arxiv.org/pdf/2612.25707v1#page=3)

The wrist senses the pull, but the two inward forces largely cancel in a symmetric pinch. The fingers supply a different clue. Each curved pad consists of spring and damper elements called taxels. Those at the rim carry little normal load, so some can reach their friction limit while the center still holds. With Stribeck contact the local friction coefficient falls toward 70% of its static value as sliding speed increases. The transition has a characteristic speed of 0.015 m/s. With the Coulomb setting the ratio stays at 1.00. [§1](https://arxiv.org/pdf/2612.25707v1#page=1) · [§§3.1–3.2, Eq. 1](https://arxiv.org/pdf/2612.25707v1#page=2)

Here is how the scoring rules would treat a pull of that handle. The authors report aggregate results, so the sequence below illustrates their definitions. Suppose the first rim taxel slides. The simulator records that instant, then tracks the share of total contact load carried by sliding taxels. Ten percent of the load can be distributed over many lightly loaded taxels or just a few heavily loaded ones.

Suppose the slipping taxels carry 12% of the load when the catch releases. If the jaws keep the handle through the pull, the step has a negative training label even though it crossed the 10% threshold. The zero-slip evaluation discards this pull, while the operational evaluation counts an alarm on it as a false positive. If instead the handle subsequently slides beyond pad clearance or normal load falls below 10%, the same 12% step qualifies as positive. The future outcome enters the labels and the evaluation. At inference the detector sees only the history up to the current step. [§3.2, p. 2](https://arxiv.org/pdf/2612.25707v1#page=2) · [§4.1, p. 3](https://arxiv.org/pdf/2612.25707v1#page=3)

### From 24 ms of contact to a risk estimate

MuJoCo advances every 0.2 ms and supplies readings every millisecond. The authors vary grip safety factors from 0.65 to 1.85 and jitter friction from 0.85 to 1.15 times its nominal value. The suite covers a light drawer, a soft-close drawer, the magnetic cabinet, lifting a jug, extracting a tight book, unplugging a connector and pulling a wet handle. The five simulated grippers range from stiff jaws to compliant pads. The Franka Hand model has 108 taxels across the two fingers and a 70 N force limit. The Robotiq 2F-85 model has 176 and a 235 N limit. The other models are SO-ARM Jaw, FinRay TPU and DIGIT Gel. The authors specify the pad compliance in simulation. [Tables 1–2 and §3](https://arxiv.org/pdf/2612.25707v1#page=2)

The model has to recognize danger across these very different force scales. The simulator adds Gaussian noise to the normal forces and shear displacements at the taxels. The standard deviation of the wrist force noise is 0.05 N. Its 16 features fall into two groups. Eight describe contact relative to grip, including maximum and mean shear-lag fractions, shear spread within a pad and asymmetry between pads. The other eight include pull relative to grip, force slope, vibration and the grip command. A 30 Hz low-pass filter tracks sustained load and a 35–220 Hz band-pass filter isolates faster changes in wrist force. The same large shear signal can now arrive alongside a changing external load or a steady one. [§3.3](https://arxiv.org/pdf/2612.25707v1#page=3)

The concatenation baseline joins both inputs before a shared temporal convolutional network (TCN). The authors use feature-wise linear modulation (FiLM) to let the wrist adjust the tactile features. FiLM TacWrist-Fuse first processes 24 ms of tactile history with two causal dilated convolutional layers, GroupNorm and SiLU. The output has 48 channels across the time window. A separate encoder maps wrist history to 48 values. Two learned projections turn that vector into a channel scale, `1 + tanh(Wγ h_wri)`, and an offset, `Wβ h_wri`. Each tactile channel gets scaled and shifted before pooling. The head receives the pooled result alongside the wrist vector and returns a sigmoid risk score, `p_slip`. The model learns which steps precede loss using the labels above. The paper leaves the exact input channel assignment and detector loss unspecified. [Eq. 2](https://arxiv.org/pdf/2612.25707v1#page=3) · [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

### How much harder should the jaws squeeze?

An alarm threshold helps compare detectors. The continuous reflex uses the score itself. At 200 Hz the policy reads a fresh 24 ms window every 5 ms and two actuator values, the rise in grip relative to its initial level and the fraction of available force remaining. It adds an MLP correction to `3.5 × (p_slip − 0.5)` and passes the sum through a sigmoid to obtain `u`. If u is at most 0.22 the controller adds no force. The controller rescales the rest as `b = max(0, u − 0.22) / 0.78` and sets a target of `min(Fmax, F₀ × (1 + 1.55b))` newtons. [§4.2, Eq. 3](https://arxiv.org/pdf/2612.25707v1#page=4)

For a worked example, set the learned correction to zero, as in the proportional baseline. With a 20 N initial grip, a 70 N actuator limit and a score of 0.50, the sigmoid returns 0.50. That gives a boost variable of about 0.359 and a target near 31.1 N. If the next window gives the same score, the target remains 31.1 N because the multiplier is anchored to the initial 20 N. If the score falls to 0.10, the sigmoid returns about 0.198 and the target returns to 20 N. These are illustrative commands. Actual grip follows with a modeled 5 ms reflex delay and gripper-dependent actuator lag. [Table 1](https://arxiv.org/pdf/2612.25707v1#page=2) · [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

The actuator limit protects the command range. The object can sustain less. The simulator sets a separate crush threshold of `max(1.25F₀, min(0.94Fmax, 1.55Fneed))`, where Fneed denotes the required force. Proximal policy optimization (PPO) rewards progress and penalizes crushing by 3.5, extra force by 0.002 times the excess per step, and needless boosts on holds by 0.08 times the boost variable plus 0.15 for a false boost. Each fold uses seed 0 of the four training grippers to learn one policy. It can learn to temper the grip even when the detector signals risk. The final score distinguishes opening the mechanism, opening it without crush and squeezing a hold that was already secure. [§4.2](https://arxiv.org/pdf/2612.25707v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5)

## Evidence

### Why do the two detectors trade places across metrics?

In each of five folds the authors fit models on four simulated grippers with seed 0. Seed 1 supplies held pulls for calibration. With n such pulls and a target false positive rate α, they take the quantile at `ceil((1 − α)(n + 1)) / n`. Records leave open which grippers supplied those pulls. Seeds 2–4 test the fifth gripper. The reported standard deviations describe these test seeds under the same training procedure. They leave the variation from independent retraining unknown. [§4.1](https://arxiv.org/pdf/2612.25707v1#page=3) · [Table 3 and accompanying text](https://arxiv.org/pdf/2612.25707v1#page=5)

The first comparison scores detector outputs offline on simulated Stribeck pulls, with 489 slip episodes pooled across the test seeds. AUROC measures how well scores rank failing pulls above secure ones across thresholds. At the 5% calibration target, catch rate counts failures warned about before loss and the observed false positive rate (FPR) counts alarms among all holds. The percentages below summarize the three seeds. [Table 3](https://arxiv.org/pdf/2612.25707v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.25707v1#page=6)

| MuJoCo detector | AUROC with all holds | Failures caught | FPR on holds | Median warning among catches |
| --- | --- | --- | --- | --- |
| Tactile shear-lag rule | 0.640 | 0.0% | 5.1% | No catches |
| Wrist TCN | 0.860 | 51.1% | 3.4% | 73.3 ms |
| Tactile TCN | 0.885 | 25.8% | 3.4% | 47.5 ms |
| Concatenation | 0.926 | 53.4% | 3.7% | 58.0 ms |
| FiLM | 0.924 | 51.7% | 3.7% | 75.0 ms |

The shear rule illustrates the effect of excluding holds like the cabinet example. Its AUROC reaches 0.978 when every negative has perfectly still contacts. Add the secure pulls with moving contacts and it drops to 0.640. At the 5% target every observed false alarm from this rule occurs outside the zero-slip group. The wrist force-drop rule does even worse at ranking, with an operational AUROC of 0.024. The authors point to safe releases of catches as one explanation. [§5.1 and Fig. 2](https://arxiv.org/pdf/2612.25707v1#page=4) · [Table 3](https://arxiv.org/pdf/2612.25707v1#page=5)

{% assign detection = page.figures[1] %}
{% include paper-figure.html figure=detection lang="en" %}

At the same observed 3.7% FPR, concatenation catches 1.7 percentage points more failures, while FiLM has a 17 ms longer median warning. Each median excludes every failure its own detector missed. A detector could raise its median just by missing the hardest late warnings. To tell which actually fires first on a given failure requires the two alarm times for that pull. At the 10% target, catch rates rise to 71.6% for concatenation and 66.9% for FiLM. [Fig. 2](https://arxiv.org/pdf/2612.25707v1#page=4) · [Table 3](https://arxiv.org/pdf/2612.25707v1#page=5)

Changing contact physics changes the failures available to catch. Under Coulomb friction the test seeds yield 345 slips and FiLM reaches 0.948 operational AUROC. Under Stribeck friction there are 489 and FiLM reaches 0.924. Table 4 omits concatenation under Coulomb friction, so the ranking of the fusion methods there remains open. [Table 4](https://arxiv.org/pdf/2612.25707v1#page=6)

### A controller can open the handle and still lose every rescue

The closed-loop MuJoCo comparison uses two sets per controller on held-out grippers. The authors count openings, uncrushed rescues and crushes on 75 slips judged feasible to rescue. They count false boosts and damage separately on 75 holds with room to increase force. Excess impulse integrates the extra grip force over time. [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.25707v1#page=6)

| Reflex | Opened | Rescued intact | Slip crush | False boost on holds | Hold crush | Extra impulse |
| --- | --- | --- | --- | --- | --- | --- |
| Nominal open loop | 0% | 0% | 0% | 0% | 0% | 0 N·s |
| Tactile clamp at 0.25 | 90.7% | 0% | 96.0% | 68.0% | 68.0% | 25.54 N·s |
| Bounded proportional | 64.0% | 41.3% | 26.7% | 73.3% | 18.7% | 0.82 N·s |
| PPO without slip prior | 24.0% | 24.0% | 0% | 100% | 0% | 0.95 N·s |
| Cost-aware PPO | 54.7% | 38.7% | 24.0% | 65.3% | 13.3% | 0.69 N·s |

The tactile clamp opens 90.7% of the handles but saves none intact. The cleaner test of learning keeps the continuous slip prior, dead zone and force multiplier fixed. Setting only the learned correction to zero gives 41.3% uncrushed rescue versus 38.7% with PPO. With 75 feasible slips per controller, the rounded rates imply 31 intact rescues versus 29. The paper reports a 2.6 percentage point gap using the displayed percentages. On the separate holds, PPO reduces false boosts from 73.3% to 65.3% and crushes from 18.7% to 13.3%. The proportional controller yields two extra rescues, but crushes 26.7% of slipping objects versus 24.0% with PPO. Its excess impulse is also higher at 0.82 versus 0.69 N·s. [Eq. 3](https://arxiv.org/pdf/2612.25707v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.25707v1#page=6)

{% assign reflex = page.figures[2] %}
{% include paper-figure.html figure=reflex lang="en" %}

Removing the explicit slip prior while training PPO tests the other term in the command. The resulting policy avoids crushes yet adds force to every eligible hold. A mild correction can count as needless without damaging anything. That distinction also explains why the detector’s 3.7% FPR cannot stand in for the controller’s false boost rate. The continuous policy can raise force before any binary alarm, and the two evaluations use different eligibility rules. [§4.2](https://arxiv.org/pdf/2612.25707v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5)

### Where the results change

In a sensitivity test on the Franka Hand, FinRay TPU and DIGIT Gel models, the authors hold dome radius fixed. Halving simulated pad stiffness produces 6 slips in 36 pulls and FiLM AUROC of 0.972. Doubling stiffness produces 12 in 36 and AUROC of 0.757. Changing the pad alters both contact signals and which pulls fail. A complementary approach in [Feasibility Over Force uses contact geometry to estimate which wrench a grasp can support](/paper/p/2612.10615/). That estimate shapes a training reward. Here the supervision comes from what subsequently happens to the handle. [Table 6 and §6.1](https://arxiv.org/pdf/2612.25707v1#page=7)

A separate 4-DoF simulation uses 32 curved-pad taxels and a six-axis wrist sensor for 60 randomized lifts and lateral pulls. With a 36 N damage ceiling the bounded reflex reports 97.1% uncrushed rescue versus 0% for open loop and bang-bang control. The authors give neither a denominator per metric nor evidence that the trained 1-DoF PPO checkpoint transferred. The more direct parallel is the 3D tactile utilization rule’s fall from 1.000 to 0.678 AUROC when benign slip returns to the negatives. [§6.2](https://arxiv.org/pdf/2612.25707v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.25707v1#page=8)

## Further Analysis

For a grasp reflex, I would keep successful pulls with local slip in the test set and use the bounded proportional controller to measure what learning adds beyond the force limit. [Table 3](https://arxiv.org/pdf/2612.25707v1#page=5) · [Table 5](https://arxiv.org/pdf/2612.25707v1#page=6)

**Limitation (authors).** Real elastomer hysteresis, optical marker drift and asynchronous sensors could change the relationship between the two signals inside a 24 ms window. [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

**Proposed check.** Does FiLM buy usable reaction time on the same failures? On a gripper excluded from both fitting and calibration, pair the alarm times on jointly detected failures, report misses separately and count warnings that leave enough time for the measured actuator response.

### Related Papers

- [How FIRMGrasp checks force closure under uncertain friction](/paper/p/2607.25049/)
- [How DexGS evaluates grasp stability and geometry together](/paper/p/2612.18062/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 손끝 가장자리가 미끄러져도 물체는 안정적으로 잡고 있을 수 있다. 전혀 미끄러지지 않은 사례만 정상으로 두면 이런 상황에서 불필요하게 힘을 더 주게 만드는 오경보가 평가에서 빠진다.
- **기여.** 저자들은 MuJoCo에서 손잡이를 당기는 실험 2,800회에 미세하게 미끄러진 채 파지를 유지한 사례를 포함했다. 반사 제어가 물체를 손상 없이 지켰는지도 따로 평가했다.
- **Novelty.** FiLM은 손목에 걸린 하중에 따라 촉각의 전단 신호를 다르게 해석한다. 이때 추정한 위험도에 맞춰 힘을 조절하는 비례 제어에 학습한 보정값을 더한다.
- **검증.** 무해한 미끄러짐을 포함하자 전단 신호를 쓰는 규칙의 AUROC가 0.978에서 0.640으로 떨어졌다. Stribeck 마찰 조건에서 오경보율 목표가 5%일 때 실패를 미리 감지한 비율은 concatenation 53.4%, FiLM 51.7%였다.
- **한계.** Gripper와 물체의 손상 기준은 모두 시뮬레이션으로 설정했다. 평가할 gripper는 모델 학습에서 제외했지만 경보 임계값을 정할 때도 제외했는지는 확인되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 자석이 떨어지는 순간에도 손잡이는 손에 남아 있다

저자들의 `cabinet_magnet` 과제에서는 두 손가락으로 단단한 손잡이를 집고 자석으로 고정된 수납장 문을 당긴다. 자석의 저항은 3 mm 구간에서 지수 함수 형태로 변하며 최대 25 N에 이른다. 걸쇠가 풀리는 순간 손목 힘이 갑자기 변한다. 이 변화가 약하게 쥐고 있다가 실제로 손잡이를 놓칠 때보다 클 수 있다. 손목 힘이 가장 급격하게 떨어질 때 경보를 울리면 문을 무사히 연 쪽에 더 높은 위험 점수를 줄 수 있다. [표 2, 2쪽](https://arxiv.org/pdf/2612.25707v1#page=2) · [§3.3, 3쪽](https://arxiv.org/pdf/2612.25707v1#page=3)

대칭으로 집으면 두 손가락이 서로 반대 방향으로 누르는 힘은 손목에서 대부분 상쇄된다. 손목으로 당기는 힘은 알 수 있어도 손안에서 손잡이가 얼마나 단단히 고정돼 있는지는 알기 어렵다. 손끝에서는 다른 일이 일어난다. 볼록한 패드를 작은 스프링과 댐퍼로 나눠 모델링한 각 감지 단위를 taxel이라고 한다. 가장자리는 수직으로 누르는 하중이 작아 가운데가 버티는 동안에도 먼저 마찰 한계에 도달할 수 있다. Stribeck 조건에서는 각 접촉점의 미끄러짐 속도가 빨라질수록 마찰계수가 정지 마찰계수의 70%에 가까워진다. 전이의 기준 속도는 0.015 m/s다. 비교 조건인 Coulomb 마찰에서는 두 계수의 비가 1.00이다. [§1](https://arxiv.org/pdf/2612.25707v1#page=1) · [§§3.1–3.2, 식 1](https://arxiv.org/pdf/2612.25707v1#page=2)

논문은 수납장 문을 한 번 연 시계열 전체를 공개하지 않아, 여기서는 원문의 채점 규칙을 적용한 예로 과정을 따라간다. 가장자리 taxel 하나가 처음 미끄러지면 시뮬레이터가 그 시점을 기록한다. 그다음에는 미끄러지는 taxel들이 전체 접촉 하중에서 차지하는 비율을 본다. 하중이 작은 여러 개가 함께 움직여도, 하중이 큰 몇 개만 움직여도 같은 10%가 나올 수 있다.

걸쇠가 풀릴 때 미끄러지는 taxel들이 전체 하중의 12%를 받았다고 하자. 끝까지 손잡이를 놓치지 않으면 10% 기준을 넘었어도 이 시점의 학습 label은 음성이다. Zero-slip 평가에서는 이 시행을 제외하고, 전체 파지 유지 사례를 쓰는 operational 평가에서는 이때 울린 경보를 오경보로 센다. 반대로 이후 손잡이가 패드에 남은 여유 거리보다 더 미끄러지거나 패드의 법선 방향 하중이 10% 밑으로 떨어지면 같은 12% 시점에 양성 label이 붙는다. 이처럼 나중에 알게 되는 결과는 학습 정답과 평가에만 쓴다. 실행 중인 detector는 현재까지의 신호로 판단한다. [§3.2, 2쪽](https://arxiv.org/pdf/2612.25707v1#page=2) · [§4.1, 3쪽](https://arxiv.org/pdf/2612.25707v1#page=3)

### 24 ms 동안의 접촉 기록을 위험 점수 하나로 바꾸는 과정

MuJoCo는 0.2 ms 간격으로 물리를 계산하고 1 ms마다 센서 값을 내보낸다. 저자들은 필요한 힘에 대한 파지력의 여유를 나타내는 safety factor를 0.65부터 1.85까지 바꾸고 마찰계수에 기준값의 0.85배에서 1.15배 사이로 변동을 줬다. 과제는 가벼운 서랍과 천천히 닫히는 서랍 열기, 자석식 수납장 열기, 물통 들기, 꽉 끼인 책 꺼내기, 플러그 뽑기, 젖은 손잡이 당기기까지 7종이다. Gripper 5종도 단단한 집게부터 유연한 패드까지 다양하다. Franka Hand 모델은 두 손가락에 taxel 108개, 최대 파지력 70 N이고 Robotiq 2F-85 모델은 176개, 235 N이다. 나머지 세 모델은 SO-ARM Jaw, FinRay TPU, DIGIT Gel이다. 패드가 얼마나 유연한지는 시뮬레이터에서 설정했다. [표 1–2와 §3](https://arxiv.org/pdf/2612.25707v1#page=2)

시뮬레이터는 taxel의 법선력과 전단 변위에 Gaussian noise를 더하고, 손목 힘에는 표준편차 0.05 N의 잡음을 더한다. 힘의 크기가 다른 gripper 사이에서 위험을 판단하기 위해 입력 feature 16개를 두 묶음으로 구성한다. 촉각 쪽 8개는 파지력을 기준으로 정규화한 전단 신호인 shear-lag 비율의 최댓값과 평균, 패드 안에서 전단 신호가 퍼진 정도, 두 패드 사이 비대칭 등을 담는다. 손목 쪽 8개에는 파지력 대비 당기는 힘, 힘의 변화율, 진동과 파지 명령이 포함된다. 30 Hz 저역 통과 필터로 지속적인 하중을 읽고 35–220 Hz 대역 통과 필터로 손목 힘의 빠른 변화를 분리한다. 전단 신호가 똑같이 커져도 그 순간 외부 하중이 급변했는지, 그대로였는지를 함께 알 수 있다. [§3.3](https://arxiv.org/pdf/2612.25707v1#page=3)

비교군인 concatenation은 두 입력을 먼저 이어 붙인 뒤 하나의 temporal convolutional network(TCN)로 시간에 따른 변화를 읽는다. 저자들은 손목 정보로 촉각 feature를 하나씩 조절하는 feature-wise linear modulation(FiLM)을 쓴다. FiLM TacWrist-Fuse는 촉각의 과거 24 ms를 두 층의 causal dilated convolution과 GroupNorm, SiLU로 처리해 시간축을 유지한 48개 채널을 만든다. 별도 encoder는 손목 정보를 48개 값으로 압축한다. 이 벡터를 두 방향으로 변환해 채널별 배율 `1 + tanh(Wγ h_wri)`와 보정항 `Wβ h_wri`를 구한다. 촉각 채널마다 배율을 곱하고 보정항을 더한 뒤에야 pooling으로 시간축을 요약한다. 마지막 head는 이 요약과 손목 벡터를 함께 받아 sigmoid를 거쳐 위험 점수 `p_slip`을 출력한다. 학습에는 앞서 본 시점별 label을 쓴다. 개별 입력 채널과 feature의 정확한 대응 관계나 detector의 loss 식은 원문에 없다. [식 2](https://arxiv.org/pdf/2612.25707v1#page=3) · [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

### 손잡이를 얼마나 더 세게 쥘까?

경보 임계값은 detector를 비교할 때 쓴다. 연속 제어기는 위험 점수를 그대로 받는다. 200 Hz로 동작하는 이 제어기는 5 ms마다 최신 24 ms 기록을 다시 읽고, 파지력이 처음보다 얼마나 높아졌는지와 최대 힘까지 얼마나 남았는지를 비율로 구한다. 제어기는 `3.5 × (p_slip − 0.5)`에 이 상태를 반영한 MLP 보정값을 더하고 sigmoid로 `u`를 구한다. `u`가 0.22 이하이면 힘을 더 주지 않는다. 나머지 구간은 `b = max(0, u − 0.22) / 0.78`로 환산한다. 목표 파지력은 `min(Fmax, F₀ × (1 + 1.55b))` N이다. [§4.2, 식 3](https://arxiv.org/pdf/2612.25707v1#page=4)

비례 제어 비교군처럼 학습한 보정값을 0으로 두고 계산해 보자. 처음에 20 N으로 잡았고 최대 힘은 70 N, 위험 점수는 0.50이라고 가정한다. Sigmoid 출력이 0.50이므로 `b`는 약 0.359, 목표는 약 31.1 N이다. 다음 5 ms 뒤에 같은 점수가 나와도 처음의 20 N에 배율을 적용하므로 목표는 그대로 31.1 N이다. 점수가 0.10으로 내려가면 sigmoid 출력이 약 0.198로 줄어 목표가 20 N으로 돌아간다. 계산 예에서 구한 수치는 목표값이다. 실제 힘이 따라오기까지는 시뮬레이션에 설정한 반사 동작 지연 5 ms와 gripper별 구동기 지연이 작용한다. [표 1](https://arxiv.org/pdf/2612.25707v1#page=2) · [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

구동기가 낼 수 있는 힘을 제한해도 그보다 약한 힘에 물체가 망가질 수 있다. 시뮬레이터는 손상 기준을 `max(1.25F₀, min(0.94Fmax, 1.55Fneed))`로 따로 둔다. Fneed는 과제에 필요한 힘이다. Proximal policy optimization(PPO)은 서랍을 열어 나간 만큼 보상을 주고 물체가 눌려 손상되면 3.5, 매 step에서 초과한 힘에는 그 값의 0.002배를 차감한다. 이미 안정적으로 잡고 있는데 힘을 더 주면 앞에서 구한 `b`의 0.08배에 오작동 비용 0.15를 더해 차감한다. 매번 학습용 gripper 네 종류의 seed 0으로 policy 하나를 학습한다. 위험 신호가 있어도 힘을 덜 주는 방향으로 보정할 수 있다. 최종 평가에서도 손잡이를 당겨 열었는지, 손상 없이 열었는지, 이미 파지가 안정적일 때 괜히 힘을 높였는지를 나눠 센다. [§4.2](https://arxiv.org/pdf/2612.25707v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5)

## 검증 결과

### 지표에 따라 두 detector의 순서가 바뀌는 이유

다섯 번의 평가에서 매번 gripper 하나를 빼고 나머지 네 종류의 seed 0으로 모델을 학습했다. Seed 1에서 파지를 유지한 시행 n개로 경보 임계값을 정한다. 오경보율 목표가 α이면 `ceil((1 − α)(n + 1)) / n`에 해당하는 분위수를 택한다. 이때 어느 gripper의 데이터가 들어갔는지는 기록으로 확인할 수 없다. 평가는 학습에서 뺀 다섯 번째 gripper의 seed 2–4로 진행한다. 표준편차는 이 세 평가 seed 사이의 차이를 나타낸다. 모델을 독립적으로 다시 학습하면 결과가 얼마나 달라질지는 알 수 없다. [§4.1](https://arxiv.org/pdf/2612.25707v1#page=3) · [표 3과 설명](https://arxiv.org/pdf/2612.25707v1#page=5)

먼저 MuJoCo의 Stribeck 조건에서 수집한 시행으로 detector 출력을 오프라인 평가한다. 세 평가 seed 전체에서 미끄러짐으로 실패한 시행은 489회다. AUROC는 임계값을 바꿔 가며 파지를 유지한 경우보다 실패할 경우에 얼마나 일관되게 높은 점수를 매기는지 나타낸다. 오경보율 목표를 5%로 설정했을 때 catch rate는 실제 실패 중 놓치기 전에 경고한 비율이고, 실측 false positive rate(FPR)는 끝까지 잡은 경우 중 잘못 경고한 비율이다. 아래 수치는 세 seed에 대한 요약값이다. [표 3](https://arxiv.org/pdf/2612.25707v1#page=5) · [표 4](https://arxiv.org/pdf/2612.25707v1#page=6)

| MuJoCo detector | 전체 파지 유지 사례를 쓴 AUROC | 실패 사전 감지율 | 파지 유지 시 FPR | 감지한 실패의 경고 시간 중앙값 |
| --- | --- | --- | --- | --- |
| Tactile shear-lag 규칙 | 0.640 | 0.0% | 5.1% | 감지 사례 없음 |
| Wrist TCN | 0.860 | 51.1% | 3.4% | 73.3 ms |
| Tactile TCN | 0.885 | 25.8% | 3.4% | 47.5 ms |
| Concatenation | 0.926 | 53.4% | 3.7% | 58.0 ms |
| FiLM | 0.924 | 51.7% | 3.7% | 75.0 ms |

수납장 예처럼 미끄러져도 끝까지 잡은 경우를 평가에서 빼면 어떤 일이 일어나는지 shear-lag 규칙에서 잘 드러난다. 어떤 접촉점도 미끄러지지 않은 시행만 음성으로 쓰면 AUROC가 0.978이다. 접촉점이 움직여도 손잡이를 놓치지 않은 시행을 포함하면 0.640으로 내려간다. 오경보율 목표가 5%일 때 이 규칙이 낸 오경보는 전부 zero-slip 집단 바깥에서 나왔다. 손목 힘이 급격히 떨어지는지 보는 규칙은 전체 파지 유지 사례를 쓴 AUROC가 0.024에 그쳤다. 저자들은 걸쇠가 정상적으로 풀리는 순간의 충격을 한 가지 원인으로 든다. [§5.1과 그림 2](https://arxiv.org/pdf/2612.25707v1#page=4) · [표 3](https://arxiv.org/pdf/2612.25707v1#page=5)

{% assign detection = page.figures[1] %}
{% include paper-figure.html figure=detection lang="ko" %}

두 방식의 실측 FPR은 3.7%로 같다. Concatenation이 실패를 1.7%p 더 많이 감지했고 FiLM의 경고 시간 중앙값은 17 ms 더 길었다. 중앙값 계산에서는 각 detector가 놓친 실패가 빠진다. 아주 늦게야 감지할 수 있는 어려운 실패를 놓치는 것만으로도 중앙값은 길어질 수 있다. 어느 쪽이 한 사건에서 먼저 경고했는지 알려면 그 시행에서 두 경보가 울린 시각을 짝지어야 한다. 오경보율 목표를 10%로 높이면 실패 사전 감지율은 concatenation 71.6%, FiLM 66.9%가 된다. [그림 2](https://arxiv.org/pdf/2612.25707v1#page=4) · [표 3](https://arxiv.org/pdf/2612.25707v1#page=5)

마찰 모델을 바꾸면 감지해야 할 사건도 바뀐다. Coulomb 조건에서는 세 평가 seed에서 345회 미끄러졌고 FiLM의 operational AUROC는 0.948이었다. Stribeck 조건에서는 489회에 0.924였다. 표 4에는 Coulomb 조건의 concatenation 결과가 빠져 있어 이 조건에서 두 fusion 방식의 순서를 정할 수 없다. [표 4](https://arxiv.org/pdf/2612.25707v1#page=6)

### 열기 성공률이 90.7%인데 손상 없는 회복률은 왜 0%일까?

MuJoCo의 closed-loop 비교에서는 학습에서 제외한 gripper를 쓰고 제어기마다 두 집단을 따로 채점했다. 저자들이 회복 가능하다고 분류한 미끄러짐 75회에서 열기, 손상 없는 파지 회복, 눌림 손상을 센다. 이미 파지를 유지했고 힘을 더 낼 여유가 있던 별도 75회에서는 불필요하게 힘을 높인 경우와 손상을 각각 센다. Excess impulse는 추가로 가한 파지력을 시간에 걸쳐 적분한 값이다. [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5) · [표 5](https://arxiv.org/pdf/2612.25707v1#page=6)

| 제어 방식 | 열기 | 손상 없는 회복 | 미끄러질 때 손상 | 유지 중 불필요하게 힘을 높인 비율 | 유지 중 손상 | 추가 충격량 |
| --- | --- | --- | --- | --- | --- | --- |
| 기본 open loop | 0% | 0% | 0% | 0% | 0% | 0 N·s |
| 촉각 임계값 0.25에서 강하게 쥐기 | 90.7% | 0% | 96.0% | 68.0% | 68.0% | 25.54 N·s |
| 힘을 제한한 비례 제어 | 64.0% | 41.3% | 26.7% | 73.3% | 18.7% | 0.82 N·s |
| Slip prior를 뺀 PPO | 24.0% | 24.0% | 0% | 100% | 0% | 0.95 N·s |
| Cost-aware PPO | 54.7% | 38.7% | 24.0% | 65.3% | 13.3% | 0.69 N·s |

촉각 신호가 기준을 넘을 때 강하게 쥐면 90.7%를 열지만 손상 없이 회복한 경우는 없다. 학습의 효과를 보려면 위험 점수를 반영하는 연속 항과 힘을 더 주지 않는 구간, 파지력에 적용하는 배율을 그대로 둔다. 학습한 보정값만 0으로 두면 손상 없는 회복률이 41.3%이고 PPO로 보정하면 38.7%다. 제어기당 75회라는 분모와 반올림한 비율에서 역산하면 각각 31건과 29건에 해당한다. 논문은 표에 표시한 비율의 차이를 2.6%p로 보고한다. 별도로 파지를 유지한 집단에서 PPO는 불필요하게 힘을 더 준 비율을 73.3%에서 65.3%로, 손상률을 18.7%에서 13.3%로 줄였다. 비례 제어로 두 건을 더 회복했지만 미끄러질 때 손상률은 26.7%로 PPO의 24.0%보다 높았고 추가 충격량도 0.82 N·s로 PPO의 0.69 N·s보다 컸다. [식 3](https://arxiv.org/pdf/2612.25707v1#page=4) · [표 5](https://arxiv.org/pdf/2612.25707v1#page=6)

{% assign reflex = page.figures[2] %}
{% include paper-figure.html figure=reflex lang="ko" %}

PPO를 학습할 때 위험 점수를 직접 더하는 slip prior를 빼면 제어식의 다른 한 항을 시험할 수 있다. 이 정책에서는 물체가 눌려 손상된 경우가 없었지만 파지를 유지한 모든 시행에서 불필요하게 힘을 더 줬다. 손상이 생기지 않을 정도로 약하게 반응해도 불필요한 개입으로 기록되기 때문이다. 앞서 detector의 FPR이 3.7%였다고 해서 제어기가 불필요하게 힘을 더 주는 비율도 그 정도일 것으로 예상하기 어렵다. 연속 제어기는 이진 경보가 울리기 전에도 힘을 높일 수 있고 각 평가에 포함하는 시행의 기준도 다르다. [§4.2](https://arxiv.org/pdf/2612.25707v1#page=4) · [§5.2](https://arxiv.org/pdf/2612.25707v1#page=5)

### 패드나 과제를 바꾸면 어디까지 같은 결론을 낼 수 있을까?

Franka Hand, FinRay TPU, DIGIT Gel 모델에서 패드의 곡률 반경을 고정하고 강성을 절반으로 낮추면 36회 중 6회 미끄러지고 FiLM AUROC가 0.972였다. 강성을 두 배로 높이면 36회 중 12회에 0.757이었다. 패드가 달라지면 접촉 신호와 함께 어떤 시행에서 실패하는지도 달라진다. 이때 비교해 볼 만한 접근이 [Feasibility Over Force에서 접촉 기하를 이용해 파지가 지탱할 수 있는 wrench를 구하는 방법](/paper/p/2612.10615/)이다. 그 방법은 추정한 힘과 모멘트의 여유를 학습 보상에 쓴다. 이 논문은 이후 손잡이를 실제로 놓쳤는지로 학습 정답을 만든다. [표 6과 §6.1](https://arxiv.org/pdf/2612.25707v1#page=7)

별도의 4자유도 시뮬레이션에서는 곡면 패드의 taxel 32개와 손목 6축 센서를 쓰고 들어 올리기와 옆으로 당기기를 무작위로 60회 실행했다. 손상 기준이 36 N일 때 손상 없는 회복률은 힘을 제한한 반사 제어가 97.1%, open loop와 bang-bang 제어가 각각 0%였다. 지표별 분모는 공개되지 않았고 앞서 학습한 1자유도 PPO checkpoint를 그대로 옮겼다는 근거도 없다. 두 실험에서 직접 비교할 만한 공통점은 무해한 미끄러짐을 음성에 다시 넣자 여기서도 촉각 하중 이용률을 쓴 규칙의 AUROC가 1.000에서 0.678로 낮아졌다는 점이다. [§6.2](https://arxiv.org/pdf/2612.25707v1#page=7) · [표 7](https://arxiv.org/pdf/2612.25707v1#page=8)

## 추가 분석

필자라면 미세하게 미끄러지면서도 파지를 유지한 사례를 평가에 남기고, 힘을 제한한 비례 제어를 비교군으로 둬 반사 제어를 학습했을 때 얻는 효과를 분리하겠다. [표 3](https://arxiv.org/pdf/2612.25707v1#page=5) · [표 5](https://arxiv.org/pdf/2612.25707v1#page=6)

**한계(저자).** 실제 탄성체의 이력 현상, 광학 마커의 위치가 조금씩 밀리는 현상, 센서마다 다른 측정 시점은 24 ms 안에서 두 신호의 관계를 바꿀 수 있다. [§7](https://arxiv.org/pdf/2612.25707v1#page=8)

**확인 제안.** 같은 실패에서 FiLM이 실제로 쓸 수 있는 대응 시간을 늘려 줄까? 학습과 임계값 보정 양쪽에서 뺀 gripper로 두 모델이 함께 감지한 실패의 경보 시각을 짝지어 비교하고, 놓친 실패와 구동기의 실측 응답 시간을 확보한 경고를 따로 세면 된다.

### 관련 논문

- [FIRMGrasp가 마찰이 불확실할 때 파지 안정성을 확인하는 법](/paper/p/2607.25049/)
- [DexGS가 파지 유지와 기하 조건을 함께 평가하는 방식](/paper/p/2612.18062/)
