---
layout: paper-brief
nav_exclude: true
section: paper
title: "Bayesian In-Situ Joint-Torque Sensor Calibration for Robotic Hands via Self-Consistency under Contact Constraints"
description: "A Bayesian method calibrates joint torque sensors using fingertip contact. On a DLR Hand II, 50 contacts and one force reading cut mean force error from 0.87 to 0.39 N."
paper_id: arxiv:2612.06487
permalink: /paper/p/2612.06487/
comment_id: paper-2612.06487
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors: [Leon Sievers, Berthold Bäuml]
affiliations: ["Learning AI for Dextrous Robots Lab, Technical University of Munich", "DLR Institute of Robotics & Mechatronics (German Aerospace Center)"]
venue: "IEEE-RAS Humanoids 2026 (accepted)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06487v1
aliases: [Self-consistency torque calibration, In-situ joint-torque sensor calibration, DLR Hand II]
resource_links:
  - {label: Project, url: "https://aidx-lab.org/2026-humanoids-contact/"}
summary: "A fingertip-to-fingertip contact wrench has fewer components than the joint torques it loads, so the part of a torque reading that no wrench can explain calibrates the joint-torque sensor gains of an assembled hand without knowing the contact force. On a DLR Hand II, 50 contacts in about six minutes plus one external force reading reduced the mean fingertip force error on 17 held-out measurements from 0.87 N to 0.39 N, equal to manual per-finger calibration."
summary_ko: "Fingertip끼리 맞댄 contact wrench는 그것이 만드는 joint torque보다 성분 수가 적으므로, 어떤 wrench로도 설명되지 않는 torque 성분만으로 조립된 손의 joint torque sensor gain을 contact force를 모르는 채 calibration할 수 있다. DLR Hand II에서 약 6분간의 contact 50회와 외부 force 측정 1회로 held-out 측정 17회의 평균 fingertip force error를 0.87 N에서 0.39 N으로 줄였고, 이는 finger별 manual calibration과 같은 값이다."
paper_format: method
paper_tags: [domain.robotics, topic.dexterous-manipulation, contribution.method, dataquality.calibration, goal.precision, release.demo-video]
featured_tags: [sensor.joint-torque-sensor, eef.dexterous-hand, dataquality.calibration, evalenv.real-robot]
conditions:
  - label: "Automatic calibration · DLR Hand II · 50 pairwise fingertip contacts in about six minutes · one force-gauge reading for scale · gains only"
    source: "Sections II and IV-A"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, morphology.four-finger, control.impedance-control, datasource.real-world-data, collectionmethod.autonomous-collection, collectionmethod.scripted-collection, dataunit.contact-event]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
      - [modality.force-torque, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "Real hand · 17 held-out external force-sensor measurements at 3–6 N · automatic calibration · 0.39 N mean L2 error"
    source: "Fig. 7 and Section IV-B"
    tags: [methodrole.proposed-method, evalenv.real-robot, eef.dexterous-hand, morphology.four-finger, taskgen.force-estimation, exposure.held-out, protocol.offline-evaluation]
    sensors: &test_sensors
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, stage.offline-assessment]
      - [modality.force-torque, origin.measured, use.reference-measurement, use.evaluation-only, stage.offline-assessment]
  - label: "Real hand · same 17 measurements · manual per-finger calibration 0.39 N, uncalibrated average parameters 0.87 N"
    source: "Fig. 7 and Section IV-B"
    tags: [methodrole.baseline, evalenv.real-robot, eef.dexterous-hand, morphology.four-finger, taskgen.force-estimation, exposure.held-out, protocol.offline-evaluation]
    sensors: *test_sensors
  - label: "Real data with injected joint-angle offsets · ±2.5° to ±10°, 10 offset sets per range · 0.40 N to 0.58 N"
    source: "Table I and Section IV-C"
    tags: [methodrole.proposed-method, evalenv.offline-replay, eef.dexterous-hand, taskgen.force-estimation, protocol.offline-evaluation, probe.input-perturbation, robust.calibration-drift]
    sensors:
      - [sensor.joint-torque-sensor, modality.force-torque, origin.measured, stage.offline-assessment]
      - [modality.proprioception, origin.measured, stage.offline-assessment]
  - label: "Simulation · DLR Hand II model · Fisher information for 12 gains and 12 offsets · with and without one external measurement"
    source: "Section III, Eq. 11 and Fig. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, eef.dexterous-hand]
  - label: "Fig. 1 illustration · chocolate marshmallow held by the DLR Hand II · a 0.5 N change crushes or drops it"
    source: "Fig. 1"
    tags: [evalenv.real-robot, eef.dexterous-hand, task.grasping, object.fragile-object, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.06487/images/sievers-torque-calibration-dlr-hand-contact.jpg
    alt:
      en: "DLR Hand II with two fingertips pressed together, an overlaid kinematic chain with joints q1 to q4, a red contact wrench F and the relation τ − JᵀF = 0."
      ko: "두 fingertip을 맞댄 DLR Hand II 사진 위에 joint q1–q4가 표시된 kinematic chain, 빨간 contact wrench F, 관계식 τ − JᵀF = 0을 겹쳐 그린 그림."
    caption:
      en: "The black chain runs from one fingertip through the hand base to the other. Blue dots mark the finger joints (q4 is coupled to q3, so each finger has three actuated joints), and the red arrow is the contact wrench F, whose value the method never needs. Six torques are measured, but the wrench has only four components."
      ko: "검은 chain은 한 fingertip에서 손 base를 거쳐 다른 fingertip으로 이어진다. 파란 점은 finger의 joint이고(q4는 q3에 묶여 있어 finger마다 actuated joint는 3개다), 빨간 화살표는 contact wrench F이며 이 방법은 F의 값을 쓰지 않는다. 측정하는 torque는 6개인데 wrench의 성분은 4개뿐이다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06487v1#page=1
  - image: /paper/p/2612.06487/images/sievers-torque-calibration-lever-subspace.png
    alt:
      en: "A three-joint finger pushed by a single force F at its tip, the three torque equations, and a 3D plot of joint torques in which all feasible values lie on one red line."
      ko: "끝에서 force F 하나를 받는 3-joint finger, torque 식 세 개, 가능한 joint torque가 빨간 직선 하나 위에만 놓이는 3D plot."
    caption:
      en: "Left, a one-dimensional force F at the tip sets all three joint torques through the link lengths. Right, the true torques can therefore only lie on the red line. A reading with a component off the line cannot come from any F, and that component is what exposes a sensor error."
      ko: "왼쪽에서 끝에 작용하는 1차원 force F는 link 길이를 통해 joint torque 세 개를 모두 정한다. 그래서 오른쪽에서 실제 torque는 빨간 직선 위에만 놓인다. 직선을 벗어난 성분은 어떤 F로도 생길 수 없으므로, 그 성분이 sensor error를 드러낸다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.06487v1#page=2
  - image: /paper/p/2612.06487/images/sievers-torque-calibration-fisher-eigenvalues.png
    alt:
      en: "Log-scale plot of the 24 eigenvalues of the Fisher information matrix, with blue circles for no external measurement and orange crosses for one external measurement."
      ko: "Fisher information matrix의 eigenvalue 24개를 log scale로 그린 plot. 외부 측정이 없는 경우는 파란 원, 외부 측정이 1회인 경우는 주황 x표다."
    caption:
      en: "Eigenvalues for 12 gains and 12 offsets, sorted by size. Circles (no external measurement) and crosses (one external measurement) coincide for the first 23. Only the 24th differs: the circle falls far below the 10⁻⁷ gridline, while the cross stays near 10⁰."
      ko: "Gain 12개와 offset 12개에 대한 eigenvalue를 크기순으로 놓았다. 원(외부 측정 없음)과 x표(외부 측정 1회)는 앞의 23개에서 겹친다. 24번째만 다르다. 원은 10⁻⁷ 눈금보다 훨씬 아래로 떨어지고 x표는 10⁰ 근처에 남는다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2612.06487v1#page=5
  - image: /paper/p/2612.06487/images/sievers-torque-calibration-fingertip-error.png
    alt:
      en: "Violin and box plots of the L2 force error in newtons for uncalibrated, manually calibrated and automatically calibrated parameters, with means of 0.87 N, 0.39 N and 0.39 N."
      ko: "Uncalibrated, manual calibration, automatic calibration parameter에 대한 L2 force error(N)의 violin plot과 box plot. 평균은 0.87 N, 0.39 N, 0.39 N이다."
    caption:
      en: "L2 force error on the 17 held-out external measurements under three parameter sets. Diamonds and printed numbers are means, and whiskers reach the furthest point within 1.5 × IQR. Compare the two right-hand distributions: the means are equal at 0.39 N, and manual calibration leaves one outlier near 1.4 N (read from the plot)."
      ko: "Held-out 외부 측정 17회에 parameter set 세 가지를 적용했을 때의 L2 force error다. 마름모와 숫자는 평균이고 whisker는 1.5 × IQR 안에서 가장 먼 점까지다. 오른쪽 두 분포를 비교하면 평균은 0.39 N으로 같고, manual calibration에는 약 1.4 N의 outlier가 하나 있다(plot에서 읽은 값)."
    locator: Fig. 7
    source: https://arxiv.org/pdf/2612.06487v1#page=6
---

## At a Glance

- **Problem.** The joint-torque sensors of a multi-fingered hand drift and wear, so they need frequent recalibration. Established procedures calibrate each joint with external equipment such as a load cell or weights and often require taking the hand apart. Identifying a full inverse dynamics model instead is ill-conditioned for fingers, whose inertia is negligible next to their motors.
- **Contribution.** A Bayesian calibration that runs on the fully assembled hand (in situ). The fingers press their tips against each other in pairs, and one optional external force reading sets the metric scale.
- **Novelty.** The contact wrench between two fingertips has fewer components (four) than the joint torques it loads (six). Even when the wrench is treated as completely unknown, the likelihood still penalizes the part of a torque reading that no contact wrench could produce, and that part depends on the sensor gains.
- **Evidence.** On one DLR Hand II, 50 fingertip contacts collected in about six minutes plus one force-gauge reading gave a mean fingertip force error of 0.39 N on 17 held-out measurements from an external force sensor. Uncalibrated parameters gave 0.87 N and manual per-finger calibration 0.39 N.
- **Limitation.** The hardware run estimated one gain per sensor and took the offsets from zeroing without contact. It covers one hand, one calibration run and 17 test measurements at 3–6 N, and it assumes that position sensing is already calibrated.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The method turns a fingertip-to-fingertip press into a calibration measurement even though nobody knows how hard the fingers press. This section follows one such contact from planning to the estimated gains. Nothing is learned by a network: the only quantities estimated are one gain and one offset per torque sensor. [Section II](https://arxiv.org/pdf/2612.06487v1#page=2) · [Section IV-A](https://arxiv.org/pdf/2612.06487v1#page=5)

**Terms.** A *wrench* F stacks the three force and three torque components acting at a contact. The *Jacobian* J maps joint velocities to the velocity of a frame on the finger, and its transpose maps a wrench at that frame to joint torques, τ = JᵀF. Each sensor is modelled by a *gain* g (scale factor) and an *offset* o (reading at zero torque). *In situ* means that the hand stays assembled.

| Quantity | Meaning | Size and source |
| --- | --- | --- |
| q | Joint angles of the fingers in contact | n values from the hand's position sensors. n = 6 for two DLR Hand II fingers |
| s | Joint-torque readings of the same joints | n values from the sensors being calibrated |
| F<sub>m</sub> | Wrench measured by an external sensor, with covariance Σ<sub>Fm</sub> | Optional. One force-gauge reading in the reported run |
| Θ = [g, o] | Output: one gain and one offset per joint | 12 + 12 in the analysis. 12 gains in the hardware run |

**From one contact to the gains.**

| Step | Input | Processing | Output |
| --- | --- | --- | --- |
| Prepare | Hand model, position sensors | Kinematics assumed calibrated. Torque readings zeroed in a contact-free pose | Jacobians from q. Offsets o |
| Plan | A pair of fingers | Contact pose generated in advance, collision-free trajectory planned offline | One trajectory per contact |
| Press | One trajectory | Approach, detect contact at a threshold, push along the contact normal with a Cartesian impedance controller, reverse at a second threshold | Recording of q and s |
| Sample | Recording | Take static samples at uniform intervals (up to 1 kHz) or at chosen wrench levels | Samples (q, s) |
| Project | q, contact model B<sub>c</sub> | Build J<sub>c</sub>ᵀ and remove the torque directions a contact wrench can cause | Residual per sample |
| Estimate | All residuals, prior on Θ | MAP estimate | Gains up to one common scale |
| Scale | One force-gauge reading | Add it as a sample with a measured wrench | Gains in metric units |

**On the hand.** [Section IV-A](https://arxiv.org/pdf/2612.06487v1#page=5)

1. **Prepare.** The kinematic model and the position sensing are assumed known and calibrated. The authors point to their earlier method, which calibrates the kinematics from the same kind of pairwise fingertip contacts (reference [13] of the paper). In the hardware run the torque offsets are also fixed at this point: the torque readings are zeroed in a predefined pose without external contact, which the framework treats as samples with a known wrench of 0 N. Offsets drift between power cycles and are re-zeroed at every startup, while gains stay stable for longer, so only the gains are left for the contact data.
2. **Plan.** Contact poses between two fingers are generated in advance, and a collision-free trajectory from the initial pose to each contact pose is planned offline. The paper does not say how the poses of the reported run were chosen. It only refers to [13] for methods that select joint configurations with the most information per sample.
3. **Press.** The hand executes the trajectory. When a wrench or torque threshold is reached, the fingertips are assumed to touch. The Jacobian at the contact point is then computed and used to push along the contact normal with a Cartesian impedance controller, which makes the fingertip behave like a spring around a commanded pose instead of tracking a force. The authors explain that direct wrench control would be smoother on a well-calibrated system, but impedance control is more robust on an uncalibrated one. At a second threshold the hand follows the trajectory in reverse.
4. **Sample.** Samples (q, s) are taken from each recording at uniform time intervals (up to 1 kHz) or at chosen estimated wrench levels. The model requires a static sample (zero joint velocity and acceleration) with a single external wrench acting, and the authors treat gravity on the fingers as negligible.

The whole collection took about six minutes for 50 contacts. If metric scale is needed, one finger presses once against a force gauge.

{% assign subspace = page.figures[1] %}
{% include paper-figure.html figure=subspace lang="en" %}

**In the estimator.** [Sections II-A to II-C](https://arxiv.org/pdf/2612.06487v1#page=3)

1. **Constraint.** A static contact wrench F loads the joints with τ = J<sub>c</sub>ᵀF, where J<sub>c</sub>ᵀ = J<sub>l</sub>ᵀ(q) Ad<sub>lc</sub>⁻ᵀ B<sub>c</sub>. J<sub>l</sub> is the 6 × n geometric Jacobian of a frame fixed in the contacting link, expressed in that link frame. Ad<sub>lc</sub>⁻ᵀ moves a wrench from the contact frame, whose z axis points along the contact normal, into the link frame. B<sub>c</sub> is the *contact selection matrix*, a 6 × 6 diagonal matrix of ones and zeros that marks which wrench components the contact can transmit: rank 1 for a frictionless point contact, rank 6 for a rigidly fixed fingertip. The true torques can only lie in the column space of J<sub>c</sub>ᵀ. For the rubber fingertips of the DLR Hand II the authors admit three forces and the torque about the contact normal, so rank(B<sub>c</sub>) = 4. Two fingers with three actuated joints each give n = 6, which leaves at least 6 − 4 = 2 torque directions that no contact wrench can excite.
2. **Sensor model.** A reading is s = Diag(g) τ + o plus Gaussian noise with covariance Σ<sub>s</sub>. If an external sensor measures the wrench as F<sub>m</sub> with covariance Σ<sub>Fm</sub>, integrating out the true wrench and torque gives a Gaussian likelihood for s with mean Diag(g) J<sub>c</sub>ᵀ F<sub>m</sub> + o and covariance Σ<sub>ŝ</sub> = Diag(g) (J<sub>c</sub>ᵀ Σ<sub>Fm</sub> J<sub>c</sub> + Σ<sub>τ</sub>) Diag(g) + Σ<sub>s</sub>. Σ<sub>τ</sub> stands for torque uncertainty from imperfect kinematics, and the paper sets it to zero. [Eqs. 3–5](https://arxiv.org/pdf/2612.06487v1#page=4)
3. **Unknown wrench.** For a fingertip contact nothing measures F. The authors set Σ<sub>Fm</sub> = σ²I and let σ grow without bound. The inverse covariance then converges to Σ<sub>s</sub>⁻¹(I − P), with A = Diag(g) J<sub>c</sub>ᵀ and P = A (Aᵀ Σ<sub>s</sub>⁻¹ A)<sup>†</sup> Aᵀ Σ<sub>s</sub>⁻¹. P is a projector: it keeps the part of a torque vector that some wrench could have caused through the current gains, and I − P keeps the rest. The value of F<sub>m</sub> no longer affects the cost and can be set to zero, so the residual of such a sample is Δs = s − o and its cost is ½ Δsᵀ Σ<sub>s</sub>⁻¹ (I − P) Δs. In the figure above, I − P removes everything along the red line and keeps what points away from it. [Eq. 10](https://arxiv.org/pdf/2612.06487v1#page=4)
4. **Estimate.** With a Gaussian prior on Θ centred on the nominal parameters Θ₀ with diagonal covariance Σ<sub>Θ</sub>, the maximum a posteriori (MAP) estimate minimizes ½ (Θ − Θ₀)ᵀ Σ<sub>Θ</sub>⁻¹ (Θ − Θ₀) + ½ Σ<sub>i</sub> [Δs<sub>i</sub>ᵀ Σ<sub>ŝ,i</sub>⁻¹ Δs<sub>i</sub> − log det Σ<sub>ŝ,i</sub>⁻¹] over all samples i, where Δs<sub>i</sub> = s<sub>i</sub> − Diag(g) J<sub>c,i</sub>ᵀ F<sub>m,i</sub> − o. For unknown-wrench samples the log-determinant diverges, and the authors normalize with the pseudo-determinant instead. With isotropic noise Σ<sub>s</sub> = σ<sub>s</sub>²I that term is constant and can be dropped. For a general Σ<sub>s</sub> it depends on Θ and must be kept. [Eqs. 6–9](https://arxiv.org/pdf/2612.06487v1#page=4)
5. **Scale.** Multiplying all gains by one factor is indistinguishable from scaling every unknown wrench by the same factor, so contact samples alone fix the gains only up to a common scale. Offsets do not cancel in this way and stay observable. One sample with a measured wrench, entered through step 2 with a finite Σ<sub>Fm</sub>, removes the ambiguity. The authors note that this reading is unnecessary when the torques are only used relative to each other, for example to balance exerted wrenches. [Section II-C](https://arxiv.org/pdf/2612.06487v1#page=5) · [Section IV-A, step 8](https://arxiv.org/pdf/2612.06487v1#page=6)

**Calibration versus use.** During calibration only Θ is estimated. The kinematic model, the contact model B<sub>c</sub>, the noise covariances and the prior are chosen by the user. Afterwards the gains are reused and the offsets are re-zeroed at every startup. The paper does not write out the inverse sensor model applied at run time or the conversion from joint torques to the fingertip force used in the test.

**Not specified in the paper.** The optimizer; the values of Θ₀, Σ<sub>s</sub> and Σ<sub>Θ</sub>; the two contact thresholds; the control rate; the number of samples per contact; which finger pairs touched and how often; what happens when a planned contact fails; and how the force gauge is positioned.

## Evidence

The paper checks three things: whether the parameters can be identified at all (simulation), how accurate the calibrated hand is (real hardware), and how much position-sensor errors hurt (real data perturbed offline). No manipulation task is scored. All hardware results come from one DLR Hand II. Each finger has three actuated joints, with a fourth joint coupled to the third, and each of the twelve actuated joints has a torque sensor. The procedure reads only joint angles and joint torques.

| Setting and protocol | Comparison | Result |
| --- | --- | --- |
| **Simulation · observability.** DLR Hand II model with a gain and an offset for each of the 12 joints. Joint configurations drawn uniformly from [−π, π]ⁿ, rank(B<sub>c</sub>) = 4. Fisher information evaluated at the nominal parameters. | No external measurement vs one external measurement. | Without it, the smallest eigenvalue is far below the others. Its eigenvector puts equal weight on all 12 gains and zero on the 12 offsets, which is a common scaling of all gains. With one measurement all 24 parameters are determined. [Fig. 6](https://arxiv.org/pdf/2612.06487v1#page=5) |
| **Real hand · DLR Hand II.** Calibration from 50 fingertip contacts and one force-gauge reading, 12 gains estimated. Test on 17 held-out measurements from an external force sensor, all fingers, 0.29–0.86 Nm (3–6 N at the fingertip). | Uncalibrated: parameters averaged over a larger set of DLR Hand II fingers. Manual: each finger calibrated with a mount and weights before it is installed in the hand. | Mean L2 force error: uncalibrated 0.87 N, manual 0.39 N, automatic **0.39 N**. [Fig. 7](https://arxiv.org/pdf/2612.06487v1#page=6) |
| **Real data · joint-angle offsets injected offline.** Uniform offsets per joint, 10 offset sets per range, error averaged over offset sets and test measurements. | No offset (the actual position sensors) vs ±2.5°, ±5°, ±7.5° and ±10°. | 0.39 N, then 0.40, 0.46, 0.53 and 0.58 N. Uncalibrated 0.87 N. [Table I](https://arxiv.org/pdf/2612.06487v1#page=7) |

{% assign observability = page.figures[2] %}
{% include paper-figure.html figure=observability lang="en" %}

**Observability.** The Fisher information matrix sums, over the sampled configurations, how strongly each sample's likelihood reacts to a change in each parameter. A zero eigenvalue marks a parameter combination that the data cannot determine. The paper names neither the simulator nor the number of sampled configurations. The analysis shows what random configurations can identify in principle. It does not give the minimum number of contacts or the finger pairs needed. [Section III](https://arxiv.org/pdf/2612.06487v1#page=5)

{% assign evidence_figure = page.figures[3] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**Hardware test.** The 17 test measurements involve all fingers, several directions and force magnitudes typical for manipulation, and none of them was used for calibration. The metric is the L2 error in newtons, which the paper describes as the equivalent force error at the fingertip, averaged over the 17 measurements. The same measurements are scored under each of the three parameter sets. The automatic result is a factor of over 2.2 below the uncalibrated one. The paper gives neither the model nor the accuracy of the external force sensor and the force gauge. It reports one calibration run, without repeated runs or confidence intervals. The authors did not compare against the related methods because the fingers have very small inertia relative to their motors and cannot carry external masses at the fingertips. [Section IV-B](https://arxiv.org/pdf/2612.06487v1#page=6)

**Contact model.** The choice of B<sub>c</sub> is discussed without an experiment. If B<sub>c</sub> admits wrench components that never occur, the estimate stays valid and each sample only carries less information, down to none once rank(J<sub>c</sub>ᵀ) = n. If it excludes components that do occur, real torques leave the assumed subspace and the residual is wrongly attributed to the sensors, which biases the gains. The authors therefore recommend admitting components whose occurrence is uncertain. Rigid fingertips can justify rank 3, and large soft contact patches that transmit rolling torques need a higher rank. [Section IV-D](https://arxiv.org/pdf/2612.06487v1#page=6)

**Motivating example.** Fig. 1 of the paper shows the hand holding a chocolate marshmallow: 0.5 N more grasp force crushes it and 0.5 N less drops it. It illustrates the required force accuracy and is not an evaluation of the calibration. [Fig. 1](https://arxiv.org/pdf/2612.06487v1#page=1)

## Further Analysis

The paper targets recalibration of an assembled hand, and its reusable idea is general: when an unknown load is confined to fewer dimensions than the channels that measure it, the readings outside that space expose sensor errors without knowing the load, at the price of one common scale that only an external reference can fix. The authors state that position sensing must already be calibrated and that a direct comparison with the related methods was infeasible on this hand ([Section II](https://arxiv.org/pdf/2612.06487v1#page=2), [Section IV-B](https://arxiv.org/pdf/2612.06487v1#page=6)).

**Limitation (my reading).** "On par with manual calibration" rests on equal means over 17 test measurements from one hand and one calibration run. The hardware run estimated gains only, so estimating offsets from contact is supported by the simulated Fisher analysis alone, and the single force-gauge reading sets the scale of all twelve gains with no reported sensitivity ([Fig. 7](https://arxiv.org/pdf/2612.06487v1#page=6)).

**Proposed check.** Repeat the calibration with subsets of the recorded contacts (for example 10, 25 and 50) and with several independent force-gauge readings, then report the spread of the 17-measurement error. This would show how many contacts the 0.39 N result needs and how much of the remaining error comes from the one reference measurement.

### Related Papers

- [How ExTra separates external torque from the robot’s own motion](/paper/p/2612.24864/)
- [How WrenchVLA derives force commands from motion demonstrations](/paper/p/2612.12116/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Multi-fingered hand의 joint torque sensor는 drift와 마모 때문에 자주 다시 calibration해야 한다. 기존 방법은 joint마다 load cell이나 추 같은 외부 장비로 calibration하고 흔히 손을 분해해야 한다. Inverse dynamics model 전체를 identification하는 방식은 inertia가 motor에 비해 무시할 만큼 작은 finger에서 ill-conditioned가 된다.
- **기여.** 조립된 손 그대로(in situ) 수행하는 Bayesian calibration이다. Finger 두 개씩 fingertip을 서로 맞대어 누르고, metric scale이 필요하면 외부 force 측정 한 번을 더한다.
- **Novelty.** 두 fingertip 사이의 contact wrench는 성분이 4개인데, 이 wrench가 만드는 joint torque는 6개다. Wrench를 완전히 unknown으로 두어도 likelihood는 어떤 contact wrench로도 만들 수 없는 torque 성분에 penalty를 주며, 이 성분은 sensor gain에 따라 달라진다.
- **검증.** DLR Hand II 한 대에서 약 6분 동안 모은 fingertip contact 50회와 force gauge 측정 1회로 calibration했다. 외부 force sensor로 얻은 held-out 측정 17회에서 평균 fingertip force error는 0.39 N이었다. Uncalibrated parameter는 0.87 N, finger별 manual calibration은 0.39 N이었다.
- **한계.** Hardware 실험에서는 sensor마다 gain 하나만 추정했고 offset은 contact 없는 자세에서 zeroing으로 정했다. 손 한 대, calibration 1회, 3–6 N 범위의 test 측정 17회가 전부이며, position sensing이 이미 calibration되어 있다고 가정한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

이 방법은 두 fingertip을 서로 누르는 동작을, 누르는 힘을 모르는 상태에서도 calibration 측정으로 쓴다. 여기서는 그런 contact 한 번이 계획부터 gain 추정까지 어떻게 이어지는지 따라간다. Network를 학습하는 단계는 없다. 추정하는 값은 torque sensor마다 gain 하나와 offset 하나뿐이다. [Section II](https://arxiv.org/pdf/2612.06487v1#page=2) · [Section IV-A](https://arxiv.org/pdf/2612.06487v1#page=5)

**용어.** *Wrench* F는 contact에 작용하는 force 3개와 torque 3개를 묶은 값이다. *Jacobian* J는 joint velocity를 finger 위 한 frame의 velocity로 옮기고, 그 transpose는 그 frame에 작용하는 wrench를 joint torque로 옮긴다(τ = JᵀF). 각 sensor는 *gain* g(scale factor)와 *offset* o(torque가 0일 때의 측정값)로 모델링한다. *In situ*는 손을 조립된 상태로 둔다는 뜻이다.

| 값 | 의미 | 크기와 출처 |
| --- | --- | --- |
| q | Contact 중인 finger들의 joint angle | 손의 position sensor에서 읽은 n개 값. DLR Hand II의 finger 두 개면 n = 6 |
| s | 같은 joint들의 joint torque 측정값 | Calibration 대상인 sensor에서 읽은 n개 값 |
| F<sub>m</sub> | 외부 sensor로 측정한 wrench와 그 covariance Σ<sub>Fm</sub> | 선택 사항. 보고된 실험에서는 force gauge 측정 1회 |
| Θ = [g, o] | Output. Joint마다 gain 하나와 offset 하나 | 분석에서는 12 + 12개. Hardware 실험에서는 gain 12개 |

**Contact 한 번에서 gain까지.**

| 단계 | Input | 처리 | Output |
| --- | --- | --- | --- |
| Prepare | Hand model, position sensor | Kinematics는 calibration된 것으로 가정. Contact 없는 자세에서 torque 측정값을 zeroing | q로 계산하는 Jacobian. Offset o |
| Plan | Finger 한 쌍 | Contact pose를 미리 생성하고 collision-free trajectory를 offline으로 계획 | Contact마다 trajectory 하나 |
| Press | Trajectory 하나 | 접근, threshold에서 contact 판정, Cartesian impedance controller로 contact normal 방향으로 누름, 두 번째 threshold에서 trajectory를 역방향으로 실행 | q와 s의 기록 |
| Sample | 기록 | 일정한 시간 간격(최대 1 kHz) 또는 정한 wrench 수준에서 static sample 추출 | Sample (q, s) |
| Project | q, contact model B<sub>c</sub> | J<sub>c</sub>ᵀ를 만들고 contact wrench가 만들 수 있는 torque 방향을 제거 | Sample별 residual |
| Estimate | 모든 residual, Θ의 prior | MAP estimate | 공통 scale 하나를 뺀 gain |
| Scale | Force gauge 측정 1회 | 측정된 wrench가 있는 sample로 추가 | Metric 단위의 gain |

**손에서 일어나는 일.** [Section IV-A](https://arxiv.org/pdf/2612.06487v1#page=5)

1. **Prepare.** Kinematic model과 position sensing은 이미 알려져 있고 calibration되어 있다고 가정한다. 저자들은 같은 방식의 pairwise fingertip contact로 kinematics를 calibration하는 자신들의 이전 방법(논문의 참고문헌 [13])을 가리킨다. Hardware 실험에서는 torque offset도 이 단계에서 정한다. 외부 contact가 없는 정해진 자세에서 torque 측정값을 zeroing하며, framework 안에서는 이것을 wrench가 0 N으로 알려진 sample로 본다. Offset은 전원을 껐다 켤 때마다 drift해서 시작할 때마다 다시 zeroing하지만 gain은 더 오래 안정적이므로, contact data로는 gain만 추정한다.
2. **Plan.** 두 finger 사이의 contact pose를 미리 생성하고, 초기 pose에서 각 contact pose까지의 collision-free trajectory를 offline으로 계획한다. 보고된 실험의 pose를 어떻게 골랐는지는 논문에 명시되지 않았다. Sample당 information이 가장 큰 joint configuration을 고르는 방법은 [13]을 참고하라고만 적는다.
3. **Press.** 손이 trajectory를 실행한다. Wrench 또는 torque가 threshold에 도달하면 fingertip이 닿았다고 판정한다. 이어서 contact point의 Jacobian을 계산하고, 이를 이용해 Cartesian impedance controller로 contact normal 방향으로 누른다. Impedance controller는 force를 tracking하는 대신 fingertip이 지정한 pose 주위에서 spring처럼 움직이게 한다. 저자들은 calibration된 system에서는 direct wrench control이 더 부드럽지만 uncalibrated system에서는 impedance control이 더 robust하다고 설명한다. 두 번째 threshold에 도달하면 손은 trajectory를 역방향으로 따라간다.
4. **Sample.** 각 기록에서 일정한 시간 간격(최대 1 kHz) 또는 정한 추정 wrench 수준에서 sample (q, s)를 뽑는다. Model은 외부 wrench 하나만 작용하는 static sample(joint velocity와 acceleration이 0)을 요구하며, 저자들은 finger에 작용하는 gravity를 무시할 수 있다고 본다.

Contact 50회를 모으는 전체 과정에 약 6분이 걸렸다. Metric scale이 필요하면 finger 하나로 force gauge를 한 번 누른다.

{% assign subspace = page.figures[1] %}
{% include paper-figure.html figure=subspace lang="ko" %}

**Estimator 안에서 일어나는 일.** [Sections II-A to II-C](https://arxiv.org/pdf/2612.06487v1#page=3)

1. **Constraint.** Static contact wrench F는 joint에 τ = J<sub>c</sub>ᵀF의 torque를 만든다. 여기서 J<sub>c</sub>ᵀ = J<sub>l</sub>ᵀ(q) Ad<sub>lc</sub>⁻ᵀ B<sub>c</sub>다. J<sub>l</sub>은 contact가 일어나는 link에 고정한 frame의 6 × n geometric Jacobian이고 그 link frame에서 표현한다. Ad<sub>lc</sub>⁻ᵀ는 z축이 contact normal을 향하는 contact frame의 wrench를 link frame으로 옮긴다. B<sub>c</sub>는 *contact selection matrix*로, contact가 전달할 수 있는 wrench 성분을 1과 0으로 표시한 6 × 6 diagonal matrix다. Frictionless point contact는 rank 1, 완전히 고정된 fingertip은 rank 6이다. 실제 torque는 J<sub>c</sub>ᵀ의 column space 안에만 놓인다. DLR Hand II의 고무 fingertip에 대해 저자들은 force 3개와 contact normal 축의 torque 하나를 허용해 rank(B<sub>c</sub>) = 4로 둔다. Actuated joint가 3개씩인 finger 두 개면 n = 6이므로, 어떤 contact wrench로도 만들 수 없는 torque 방향이 적어도 6 − 4 = 2개 남는다.
2. **Sensor model.** 측정값은 s = Diag(g) τ + o에 covariance가 Σ<sub>s</sub>인 Gaussian noise를 더한 값이다. 외부 sensor가 wrench를 F<sub>m</sub>(covariance Σ<sub>Fm</sub>)으로 측정했다면, 실제 wrench와 torque를 marginalize한 s의 likelihood는 평균이 Diag(g) J<sub>c</sub>ᵀ F<sub>m</sub> + o이고 covariance가 Σ<sub>ŝ</sub> = Diag(g) (J<sub>c</sub>ᵀ Σ<sub>Fm</sub> J<sub>c</sub> + Σ<sub>τ</sub>) Diag(g) + Σ<sub>s</sub>인 Gaussian이다. Σ<sub>τ</sub>는 kinematics가 완전하지 않아 생기는 torque uncertainty이며 논문은 이를 0으로 둔다. [Eqs. 3–5](https://arxiv.org/pdf/2612.06487v1#page=4)
3. **Unknown wrench.** Fingertip contact에서는 F를 측정하는 sensor가 없다. 저자들은 Σ<sub>Fm</sub> = σ²I로 두고 σ를 무한대로 보낸다. 이때 inverse covariance는 Σ<sub>s</sub>⁻¹(I − P)로 수렴한다. 여기서 A = Diag(g) J<sub>c</sub>ᵀ, P = A (Aᵀ Σ<sub>s</sub>⁻¹ A)<sup>†</sup> Aᵀ Σ<sub>s</sub>⁻¹다. P는 projector다. Torque vector 가운데 현재 gain을 거쳐 어떤 wrench로든 만들 수 있는 부분을 남기고, I − P는 그 나머지를 남긴다. F<sub>m</sub>의 값은 더 이상 cost에 영향을 주지 않아 0으로 둘 수 있으므로, 이런 sample의 residual은 Δs = s − o이고 cost는 ½ Δsᵀ Σ<sub>s</sub>⁻¹ (I − P) Δs다. 위 그림에서 I − P는 빨간 직선 방향의 성분을 모두 제거하고 직선에서 벗어난 성분만 남긴다. [Eq. 10](https://arxiv.org/pdf/2612.06487v1#page=4)
4. **Estimate.** Θ에는 nominal parameter Θ₀를 중심으로 하고 covariance가 diagonal Σ<sub>Θ</sub>인 Gaussian prior를 둔다. Maximum a posteriori(MAP) estimate는 모든 sample i에 대해 ½ (Θ − Θ₀)ᵀ Σ<sub>Θ</sub>⁻¹ (Θ − Θ₀) + ½ Σ<sub>i</sub> [Δs<sub>i</sub>ᵀ Σ<sub>ŝ,i</sub>⁻¹ Δs<sub>i</sub> − log det Σ<sub>ŝ,i</sub>⁻¹]을 최소화한다. 여기서 Δs<sub>i</sub> = s<sub>i</sub> − Diag(g) J<sub>c,i</sub>ᵀ F<sub>m,i</sub> − o다. Unknown wrench sample에서는 log-determinant가 발산하므로 저자들은 pseudo-determinant로 normalize한다. Isotropic noise Σ<sub>s</sub> = σ<sub>s</sub>²I에서는 이 항이 상수라 생략할 수 있다. 일반적인 Σ<sub>s</sub>에서는 Θ에 의존하므로 남겨야 한다. [Eqs. 6–9](https://arxiv.org/pdf/2612.06487v1#page=4)
5. **Scale.** 모든 gain에 같은 factor를 곱하는 것은 모든 unknown wrench를 같은 factor로 scaling하는 것과 구별되지 않는다. 그래서 contact sample만으로는 gain이 공통 scale 하나를 뺀 만큼만 정해진다. Offset은 이렇게 상쇄되지 않아 observable하다. 측정된 wrench가 있는 sample 하나를 2단계의 유한한 Σ<sub>Fm</sub>으로 넣으면 이 ambiguity가 사라진다. 저자들은 torque를 서로 상대적으로만 쓸 때, 예를 들어 가하는 wrench의 균형을 맞출 때는 이 측정이 필요 없다고 적는다. [Section II-C](https://arxiv.org/pdf/2612.06487v1#page=5) · [Section IV-A, step 8](https://arxiv.org/pdf/2612.06487v1#page=6)

**Calibration할 때와 사용할 때.** Calibration 중에는 Θ만 추정한다. Kinematic model, contact model B<sub>c</sub>, noise covariance, prior는 사용자가 정한다. 그 뒤에는 gain을 그대로 다시 쓰고 offset은 시작할 때마다 다시 zeroing한다. Run time에 적용하는 inverse sensor model과, test에서 joint torque를 fingertip force로 바꾼 식은 논문에 적혀 있지 않다.

**논문에 명시되지 않은 것.** Optimizer, Θ₀·Σ<sub>s</sub>·Σ<sub>Θ</sub>의 값, 두 contact threshold, control rate, contact당 sample 수, 어느 finger 쌍을 몇 번 맞댔는지, 계획한 contact가 실패했을 때의 처리, force gauge를 어떻게 배치하는지.

## 검증 결과

논문은 세 가지를 확인한다. Parameter를 identify할 수 있는지(simulation), calibration한 손이 얼마나 정확한지(real hardware), position sensor error가 결과를 얼마나 나쁘게 하는지(real data에 offline으로 perturbation을 준 분석)다. Manipulation task를 평가한 결과는 없다. Hardware 결과는 모두 DLR Hand II 한 대에서 나왔다. Finger마다 actuated joint가 3개이고 네 번째 joint는 세 번째에 묶여 있으며, actuated joint 12개 각각에 torque sensor가 있다. 이 절차는 joint angle과 joint torque만 읽는다.

| 환경과 protocol | 비교 조건 | 결과 |
| --- | --- | --- |
| **Simulation · observability.** Joint 12개 각각에 gain과 offset을 둔 DLR Hand II model. Joint configuration은 [−π, π]ⁿ에서 uniform하게 뽑고 rank(B<sub>c</sub>) = 4. Fisher information은 nominal parameter에서 계산. | 외부 측정 없음 vs 외부 측정 1회. | 외부 측정이 없으면 가장 작은 eigenvalue가 나머지보다 훨씬 작다. 그 eigenvector는 gain 12개에 같은 weight를, offset 12개에 0을 주며, 이는 모든 gain의 공통 scaling이다. 측정 1회가 있으면 parameter 24개가 모두 정해진다. [Fig. 6](https://arxiv.org/pdf/2612.06487v1#page=5) |
| **Real hand · DLR Hand II.** Fingertip contact 50회와 force gauge 측정 1회로 calibration, gain 12개 추정. Test는 외부 force sensor로 얻은 held-out 측정 17회, 모든 finger, 0.29–0.86 Nm(fingertip에서 3–6 N). | Uncalibrated: 더 많은 DLR Hand II finger에서 평균한 parameter. Manual: finger를 손에 장착하기 전에 mount와 추로 하나씩 calibration. | 평균 L2 force error: uncalibrated 0.87 N, manual 0.39 N, automatic **0.39 N**. [Fig. 7](https://arxiv.org/pdf/2612.06487v1#page=6) |
| **Real data · joint angle offset을 offline으로 추가.** Joint마다 uniform offset, 범위마다 offset set 10개, error는 offset set과 test 측정에 대해 평균. | Offset 없음(실제 position sensor) vs ±2.5°, ±5°, ±7.5°, ±10°. | 0.39 N, 이어서 0.40, 0.46, 0.53, 0.58 N. Uncalibrated 0.87 N. [Table I](https://arxiv.org/pdf/2612.06487v1#page=7) |

{% assign observability = page.figures[2] %}
{% include paper-figure.html figure=observability lang="ko" %}

**Observability.** Fisher information matrix는 각 sample의 likelihood가 각 parameter의 변화에 얼마나 민감한지를, 뽑은 configuration 전체에 대해 더한 것이다. Eigenvalue가 0이면 data로 정할 수 없는 parameter 조합이 있다는 뜻이다. Simulator의 이름과 뽑은 configuration의 수는 논문에 명시되지 않았다. 이 분석은 random configuration으로 원리상 무엇을 identify할 수 있는지를 보여 준다. 필요한 최소 contact 수나 finger 쌍은 알려 주지 않는다. [Section III](https://arxiv.org/pdf/2612.06487v1#page=5)

{% assign evidence_figure = page.figures[3] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**Hardware test.** Test 측정 17회는 모든 finger, 여러 방향, manipulation에서 흔한 크기의 force를 포함하며 calibration에는 하나도 쓰지 않았다. Metric은 L2 error(N)를 17회에 대해 평균한 값이며, 논문은 이를 fingertip에서의 equivalent force error라고 설명한다. 같은 측정에 parameter set 세 가지를 각각 적용해 계산한다. Automatic 결과는 uncalibrated보다 2.2배 넘게 작다. 외부 force sensor와 force gauge의 model과 accuracy는 논문에 명시되지 않았다. Calibration은 한 번 실행한 결과이며 반복 실행이나 confidence interval은 없다. 저자들은 finger의 inertia가 motor에 비해 매우 작고 fingertip에 외부 mass를 달 수 없어 관련 방법들과 직접 비교하지 못했다고 밝힌다. [Section IV-B](https://arxiv.org/pdf/2612.06487v1#page=6)

**Contact model.** B<sub>c</sub>의 선택은 실험 없이 논의한다. B<sub>c</sub>가 실제로 생기지 않는 wrench 성분까지 허용하면 estimate는 여전히 유효하고 sample당 information만 줄어들며, rank(J<sub>c</sub>ᵀ) = n이 되면 information이 0이 된다. 실제로 생기는 성분을 제외하면 실제 torque가 가정한 subspace를 벗어나고, 그 residual이 sensor 탓으로 잘못 돌려져 gain에 bias가 생긴다. 그래서 저자들은 생길지 불확실한 성분은 허용하라고 권한다. Rigid fingertip은 rank 3으로 둘 수 있고, rolling torque를 전달하는 넓고 부드러운 contact patch는 더 높은 rank가 필요하다. [Section IV-D](https://arxiv.org/pdf/2612.06487v1#page=6)

**Motivating example.** 논문의 Fig. 1은 손이 chocolate marshmallow를 쥔 장면이다. Grasp force를 0.5 N 올리면 으깨지고 0.5 N 내리면 떨어진다. 필요한 force accuracy를 보여 주는 예시이며 calibration을 평가한 것은 아니다. [Fig. 1](https://arxiv.org/pdf/2612.06487v1#page=1)

## 추가 분석

이 논문은 조립된 손의 recalibration을 겨냥하며, 가져갈 아이디어는 더 일반적이다. 즉 unknown load가 그것을 측정하는 channel 수보다 낮은 차원에 갇혀 있으면, 그 공간 밖의 측정 성분이 load를 모르는 채로 sensor error를 드러내고, 대신 공통 scale 하나는 외부 reference로만 정할 수 있다. 저자들은 position sensing이 이미 calibration되어 있어야 하고, 이 손에서는 관련 방법들과 직접 비교할 수 없었다고 밝힌다([Section II](https://arxiv.org/pdf/2612.06487v1#page=2), [Section IV-B](https://arxiv.org/pdf/2612.06487v1#page=6)).

**한계(필자의 판단).** "Manual calibration과 동등하다"는 결론은 손 한 대, calibration 1회, test 측정 17회의 평균이 같다는 데 근거한다. Hardware 실험은 gain만 추정했으므로 contact로 offset을 추정하는 부분은 simulation의 Fisher 분석만이 뒷받침하고, force gauge 측정 1회가 gain 12개 전체의 scale을 정하는데 그 sensitivity는 보고되지 않았다([Fig. 7](https://arxiv.org/pdf/2612.06487v1#page=6)).

**확인 제안.** 기록한 contact의 subset(예: 10, 25, 50회)과 서로 독립인 force gauge 측정 여러 개로 calibration을 반복하고, test 측정 17회에 대한 error의 spread를 보고한다. 그러면 0.39 N이라는 결과에 contact가 몇 회 필요한지, 남은 error 가운데 reference 측정 1회에서 오는 몫이 얼마인지 알 수 있다.

### 관련 논문

- [ExTra가 로봇 자체의 움직임과 외부 토크를 분리하는 방법](/paper/p/2612.24864/)
- [WrenchVLA가 움직임 시연에서 힘 명령을 얻는 방법](/paper/p/2612.12116/)
