---
layout: paper-brief
nav_exclude: true
section: paper
title: "Beyond Force History: Coupled Force-Displacement Encoding and Active Probing for Contact-Rich VLAs"
description: "CoFD pairs wrist force with measured motion in a π₀.₅ policy. Safe exits from jammed simulated buttons rose from 35.6% to 73.3%. Did it read its own probe?"
paper_id: arxiv:2612.21396
permalink: /paper/p/2612.21396/
comment_id: paper-2612.21396
date: 2026-12-15
last_modified_at: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Xuyu Fan", "Jiaqi Fan", "Jiarui Zhang", "Xu Li", "Yili Fu"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.21396v1
aliases: ["CoFD", "Coupled Force-Displacement", "Active+Mem", "Sep-Tower"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.21396v1
  - label: Repository (README only on 2026-12-15)
    url: https://github.com/fanxuyu02/CoFD
summary: "CoFD reads wrist force together with the motion it actually produced, and makes a brief test move when the contact still looks ambiguous. In simulation, safe exits from hard-jammed buttons rose from 35.6% to 73.3%, while completed presses on detent buttons fell from 55.6% to 35.6%."
summary_ko: "CoFD는 손목에서 잰 힘을 그때 실제로 움직인 거리와 묶어 읽고, 그래도 접촉 상태가 애매하면 잠깐 시험 동작을 한다. 시뮬레이션에서 완전히 걸린 버튼을 안전하게 포기한 비율은 35.6%에서 73.3%로 올랐지만, 딸깍 걸리는 버튼을 끝까지 누른 비율은 55.6%에서 35.6%로 떨어졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, contribution.empirical-analysis, artifact.policy, artifact.encoder, family.vla, learning.imitation-learning, goal.contact-safety, goal.success-improvement, evalcoverage.multi-task-evaluation, object.partial-observability]
featured_tags: [signal.simulated-wrist-6d-wrench, fusion.early-fusion, lineage.pi0-5-based, probe.counterfactual-test, goal.contact-safety]
conditions:
  - label: "Simulated Button · CoFD Active+Mem with history masking p = 0.75 · 51.1% of 180 trials, 73.3% safe exits from hard jams"
    source: "§IV, Eqs. 1–4, Fig. 2, Tables I and III, pp. 3–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, adapt.architecture-reuse, adapt.input-extension, adapt.module-addition, backbone.cnn, backbone.transformer, fusion.early-fusion, fusion.gating, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction, inference.multi-step, execution.closed-loop, execution.action-chunking, execution.event-triggered-control, agent.episodic-memory, evalenv.simulation, sim.mujoco, envframework.robosuite, task.button-pressing, object.partial-observability, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.significance-test, metric.success-rate, metric.peak-force, modality.language, cameraview.multi-view]
    sensors: &cofd_inputs
      - [site.wrist, modality.force-torque, signal.6d-wrench, origin.simulated, use.policy-input, stage.training-and-inference, ablation.with-force-torque]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Simulated Button · Coupled+Dyn, passive policy with five-step dynamics loss · 42.8% of 180 trials, 35.6% safe exits from hard jams"
    source: "§IV-A, Eq. 3, Table III, pp. 3–5"
    tags: [methodrole.ablation, modelname.pi0-5, family.vla, backbone.cnn, fusion.early-fusion, mechanism.flow-matching, objective.forward-dynamics, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, sim.mujoco, envframework.robosuite, task.button-pressing, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
    sensors: *cofd_inputs
  - label: "Simulated Wipe-Hard · Coupled+Dyn · 63.7% ID and 57.1% OOD of time inside the 5–15 N band"
    source: "Tables I–II and §V-B, pp. 4–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, adapt.architecture-reuse, adapt.input-extension, adapt.module-addition, backbone.cnn, fusion.early-fusion, fusion.gating, mechanism.flow-matching, objective.velocity-prediction, objective.forward-dynamics, evalenv.simulation, sim.mujoco, envframework.robosuite, task.wiping, object.sustained-contact, exposure.in-distribution, exposure.out-of-distribution, execution.closed-loop, protocol.closed-loop-rollout, metric.peak-force]
    sensors: *cofd_inputs
  - label: "Simulated Wipe-Hard and Button · Sep-Tower with the same 21 channels and 72k windows · force and motion encoded separately"
    source: "§IV-A, §V-B and Tables II–III, pp. 3–5"
    tags: [methodrole.ablation, family.vla, fusion.late-fusion, probe.controlled-ablation, ablation.data-matched, evalenv.simulation, sim.mujoco, envframework.robosuite, task.wiping, task.button-pressing, object.sustained-contact, protocol.closed-loop-rollout, auditoutcome.failure-mode, metric.peak-force]
    sensors: *cofd_inputs
  - label: "Simulated Pump · Active+Mem with a position-hold probe · 81.5% of 54 trials, seed 42"
    source: "§IV-B, §V-A and Tables I–II, pp. 4–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, fusion.early-fusion, execution.event-triggered-control, agent.episodic-memory, evalenv.simulation, sim.mujoco, envframework.robosuite, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *cofd_inputs
  - label: "Simulated Peg insertion · Active+Mem with a lateral wiggle · 70.0%, seed 42"
    source: "§IV-B, §V-A and Tables I–II, pp. 4–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, fusion.early-fusion, execution.event-triggered-control, agent.episodic-memory, evalenv.simulation, sim.mujoco, envframework.robosuite, task.insertion, taskname.peg-in-hole, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *cofd_inputs
  - label: "Simulated Lock · Active+Mem with a tangential pull up to 12.5 N · 85.0% of 40 trials, one damaged"
    source: "§IV-B, §V-A and Tables I–II, pp. 4–5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, fusion.early-fusion, execution.event-triggered-control, agent.episodic-memory, evalenv.simulation, sim.mujoco, envframework.robosuite, goal.contact-safety, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *cofd_inputs
  - label: "Five simulated tasks · FACT, wrench-based baseline at 72k windows"
    source: "§II and Tables I–III, pp. 2, 4"
    tags: [methodrole.baseline, family.vla, probe.matched-baseline, ablation.data-matched, evalenv.simulation, sim.mujoco, envframework.robosuite, task.button-pressing, task.wiping, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [site.wrist, modality.force-torque, signal.6d-wrench, origin.simulated, use.policy-input, ablation.with-force-torque]
  - label: "Five simulated tasks · π₀.₅ without wrench, seed 42 · 1/45 feasible Button presses and damage in 20/40 Lock trials"
    source: "Table I, Table III and §V-B, pp. 4–5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, ablation.without-force-torque, evalenv.simulation, sim.mujoco, envframework.robosuite, task.button-pressing, task.wiping, task.insertion, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Five simulated tasks · ForceFlow at 72k and at 3.2M windows, seed 42"
    source: "Table I and §V-B, pp. 4–5"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, envframework.robosuite, task.button-pressing, task.wiping, task.insertion, dataquality.data-scaling, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Offline Flexiv recordings from ForceVLA · coupled versus force-only pretraining · 57 training and 13 validation trajectories at 30 Hz"
    source: "§V-A, §V-C and Table IV(A), p. 5"
    tags: [methodrole.ablation, trainstage.pretraining, objective.forward-dynamics, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, evalenv.offline-replay, protocol.offline-evaluation, protocol.open-loop-prediction, exposure.held-out]
    sensors:
      - [modality.force-torque, signal.6d-wrench]
      - [modality.proprioception]
  - label: "Real-to-sim transfer · Flexiv pretraining then Wipe-Hard fine-tuning · three seeds, 20 trials per cell"
    source: "§V-C and Table IV(B), p. 5"
    tags: [methodrole.ablation, modelname.pi0-5, trainstage.fine-tuning, transfer.real-to-sim, transfer.cross-task-transfer, transfer.cross-embodiment-transfer, evalenv.simulation, sim.mujoco, envframework.robosuite, task.wiping, exposure.in-distribution, exposure.out-of-distribution, statistics.multiple-seeds, statistics.confidence-interval, protocol.closed-loop-rollout]
  - label: "Stored-probe edits at a fixed observation · Erase-All, Erase-Content and Swap on locked handles and blind OOD Peg"
    source: "§IV-B, §V-D and Fig. 3(C2), pp. 4, 6"
    tags: [methodrole.ablation, probe.counterfactual-test, probe.input-perturbation, agent.episodic-memory, auditoutcome.sensitivity, evalenv.simulation, sim.mujoco, task.insertion, exposure.out-of-distribution, statistics.confidence-interval]
  - label: "Contact-state separability before and after a probe · Lock and Button AUROC"
    source: "§III-A, §V-D and Fig. 3(C1), pp. 2, 5–6"
    tags: [taskgen.representation-probing, taskgen.classification, evalenv.simulation, sim.mujoco, task.button-pressing, object.partial-observability, protocol.offline-evaluation, exposure.held-out]
figures:
  - image: /paper/p/2612.21396/images/cofd-architecture.webp
    alt:
      en: "Force–displacement history and stored probe embeddings join, then modulate the π₀.₅ action expert beside the PaliGemma context."
      ko: "Force–displacement history와 저장된 probe의 embedding이 합쳐져 PaliGemma context와 함께 π₀.₅ action expert에 들어가는 구조."
    caption:
      en: "Follow the green path for the 16-step history and the blue path for the probe. They meet at ‘concat’ before reaching AdaRMSNorm. The purple box exists only during training."
      ko: "초록색은 16-step history, 파란색은 probe의 경로다. 둘은 ‘concat’에서 만나 AdaRMSNorm으로 들어간다. 보라색 상자는 학습할 때만 쓴다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.21396v1#page=3
  - image: /paper/p/2612.21396/images/cofd-regimes-and-probes.webp
    alt:
      en: "A simulated pump press plotted as force, travel and time with two hold probes, above drawings of the wiggle, unload and hold probes."
      ko: "시뮬레이션 pump를 누르는 동안의 힘·이동 거리·시간 그래프와 두 번의 hold probe, 그 아래 wiggle·unload·hold probe 그림."
    caption:
      en: "Compare A2 and A3 inside the shaded windows. Force drops while travel nearly stops. Section III is the true bottom, where travel is flat and force stays high. The Button probe is AXIAL_UNLOAD in the lower row."
      ko: "A2와 A3의 노란 구간을 함께 보면 이동은 거의 멈춘 채 힘만 떨어진다. III은 실제 바닥에 닿은 구간으로, 이동 없이 힘이 높게 유지된다. Button의 probe는 아래 줄 가운데 AXIAL_UNLOAD다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.21396v1#page=2
  - image: /paper/p/2612.21396/images/cofd-diagnostics.webp
    alt:
      en: "Qualified Button trials by regime, Wipe band occupancy, transfer by seed, Lock AUROC and Peg action shifts after memory edits."
      ko: "상황별 Button 통과 횟수, Wipe의 힘 범위 유지율, seed별 transfer, Lock AUROC, memory 수정 후 Peg action 변화량."
    caption:
      en: "In A, the purple hard-jam segment grows in the last bar while the teal detent segment shrinks. In C2, compare Erase all with the two shorter bars, which keep the slot marked valid."
      ko: "A의 마지막 막대에서는 보라색 hard jam이 늘고 청록색 detent가 줄었다. C2에서는 Erase all과 나머지 두 막대를 비교한다. 짧은 두 막대는 memory가 유효하다는 표시를 남겨 둔 조건이다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.21396v1#page=4
---

## At a Glance

- **Problem.** Just before a button clicks, force climbs while the tool barely moves. A jammed button looks the same for a moment. The first needs more pressure and the second needs the robot to let go.
- **Contribution.** CoFD gives a π₀.₅-based vision-language-action (VLA) policy the wrist wrench together with the motion measured under that load. If the contact still looks ambiguous, a rule-based controller makes a small test move, or probe, and stores the response.
- **Novelty.** Force and displacement meet step by step in the first layer of the history encoder. The stored response can reach the action expert after contact has ended.
- **Evidence.** In simulated wiping with matched inputs and training data, first-layer mixing raised time in the target force range from 10.9% to 56.8%. With probing and memory, safe exits from hard-jammed buttons rose from 35.6% to 73.3%.
- **Limitation.** Every closed-loop test ran in simulation. When the authors changed what the memory contained, the policy’s decision hardly moved. It changed when they also removed the mark saying a probe had been stored.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Two presses that feel the same

A robot presses a button. The force reading climbs toward 5 N and the tool hardly moves. If this is a detent, the catch that gives way with a click, the robot should keep going. If the mechanism has jammed, more pressure may break it. The Button task mixes four regimes: normal, detent, recoverable jam and hard jam. On a hard jam, success means leaving safely. The rest of this section follows one such trial. [Introduction](https://arxiv.org/pdf/2612.21396v1#page=1) · [Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

| Part | Reads | Produces |
| --- | --- | --- |
| PaliGemma prefix | Base and wrist RGB, instruction, discretized robot state | Cached context for the action expert |
| Contact encoder | 21 channels per control step, last 16 steps | One contact embedding |
| Outer controller | Force and contact rules set for the task | A brief probe, its recorded trace and a valid flag |
| π₀.₅ action expert | Context, contact embedding, encoded probe | Action chunk with “done” and “abort” scores |

**The history records motion as well as load.** When contact begins, the encoder takes the tool’s current position as a reference. Each step then holds three forces, three torques, the displacement since the previous step, the net displacement since contact began and the previous translational command. That makes 15 channels. Another six divide force and net displacement by their recent peaks. On the jammed button the command can keep pointing down while both measured displacements stay close to zero. [Eq. 1](https://arxiv.org/pdf/2612.21396v1#page=3)

**Force and motion are mixed before time is summarized.** The encoder is a temporal convolutional network (TCN) with one branch for the 15 channels and one for the six ratios. The first layer of each branch combines the channels of a single step and looks at no other step. Take two presses with made-up numbers. Both read 1, 2, 3 and 4 N, but one has travelled 2 mm by the last reading and the other only 0.1 mm. That layer sees 4 N next to 2 mm in one case and 4 N next to 0.1 mm in the other. Later causal convolutions follow how the pair changes over time. The last and time-averaged features of both branches become the contact embedding. The comparison model, **Sep-Tower**, receives the same 21 channels, encodes force and motion separately, and fuses them afterward. [§IV-A](https://arxiv.org/pdf/2612.21396v1#page=3)

### What the probe adds

Measured motion cannot settle every case, because a detent about to give and a jam both show very little of it. From the passive Button history, the jam state could be decoded with an AUROC of 0.500, no better than guessing. After a probe it was 1.000. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

1. **Trigger.** At 4.8 N a controller outside the VLA retracts the tool along the pressing axis and holds. The same rule also allows a probe “after cooldown.” The paper leaves out the retract distance, the hold time and the cooldown length. [§IV-B](https://arxiv.org/pdf/2612.21396v1#page=4)
2. **Store.** The controller keeps the force–displacement trace and sets the slot’s valid flag to 1. A separate encoder embeds the trace and the result is concatenated with the contact embedding. It can also enter the action expert as an extra memory token.
3. **Keep it connected.** The combined embedding acts through adaRMS, normalization layers whose scaling depends on a conditioning signal. A term for the current force is active only while the mean force in the step exceeds 0.5 N. The term for history and probe stays active if any of the last 16 steps passed that threshold or the valid flag is 1. Once the tool has lifted off and 16 steps have passed, the flag alone keeps the stored response connected to the policy. [Eq. 4](https://arxiv.org/pdf/2612.21396v1#page=4)
4. **Decide.** The action expert denoises an action chunk together with its done and abort scores. For the hard jam, the useful outcome is an abort. Otherwise the robot executes the motion, reads a new observation and goes around again. The paper gives neither the chunk length nor the score at which an attempt stops. [Fig. 2](https://arxiv.org/pdf/2612.21396v1#page=3)

Other tasks use other probes. Peg wiggles sideways after two steps at 3.5 N within 18 mm of downward travel. Lock pulls along the tangent with a 12.5 N cap. Pump freezes the commanded position at 4.5 N and watches the force relax. In the pump example below, force falls from about 5 N to 2 N during the first hold. At the true bottom it stays near 5 N with no further travel. These readings are my estimates from the plot.

{% assign probes = page.figures[1] %}
{% include paper-figure.html figure=probes lang="en" %}

### What training teaches

The main loss is flow matching. The action expert learns the velocity that turns a noisy action chunk into the demonstrated one, with the done and abort scores in the same output. The **Coupled+Dyn** variant adds a prediction head used only in training. From the physical embedding and the next five demonstrated translational commands, it predicts how force and position will have changed at each of the five steps, relative to now. The error is a mean squared error on scaled values. [Eq. 3](https://arxiv.org/pdf/2612.21396v1#page=4)

Training the **Active+Mem** policy for Button adds one more change. In eligible examples, history steps that overlap with the probe are hidden with probability 0.75. The local history then often lacks the probe, so the memory slot is the remaining place to find it. Pump and Peg train without this masking. [§IV-B](https://arxiv.org/pdf/2612.21396v1#page=4)

Input scaling also differs by task. Peg, Lock and the Flexiv transfer study use one scale per 3D vector, so the direction of a force or movement survives. Button, Pump and Wipe-Hard scale each axis separately. The paper does not say whether Active+Mem includes the dynamics loss, which π₀.₅ weights are frozen or how the demonstrations were collected. [§IV-A](https://arxiv.org/pdf/2612.21396v1#page=4)

## Evidence

The closed-loop tests cover five tasks in MuJoCo and robosuite. The paper names no standard benchmark for them. Each method trains on 72,000 windows unless noted. The main baseline, FACT, is a flow-matching VLA that feeds wrist wrench through contact-gated adaRMS. ForceFlow predicts future wrenches along with actions. ID and OOD mean in and out of the training distribution. [§II](https://arxiv.org/pdf/2612.21396v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.21396v1#page=4)

| Setting and sample | Comparison | Result |
| --- | --- | --- |
| Simulation · Wipe-Hard, 20 ID and 20 OOD trials, one seed | Sep-Tower → Coupled, same 21 channels | Time within 5–15 N **10.9 → 56.8%** ID, **15.2 → 57.9%** OOD. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Button, 180 trials over three seeds | FACT / Sep-Tower / Coupled / Coupled+Dyn / Active+Mem | 22.8 / 24.4 / 35.0 / 42.8 / **51.1%** qualified. Median peak force 10.9 N with FACT, 7.6 N with Active+Mem. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5) |
| Simulation · Pump, 36 feasible and 18 locked trials, one seed | FACT / Coupled / Active+Mem | 66.7 / 63.0 / **81.5%** qualified. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Peg insertion, one seed | FACT / Sep-Tower / Coupled / Active+Mem | 65.0 / 65.0 / 60.0 / **70.0%** success. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Lock, 40 trials, one seed | FACT / Coupled / Active+Mem | 65.0 / 82.5 / **85.0%** success, with 2 / 0 / 1 trials damaged. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Offline · real Flexiv recordings, 13 validation trajectories | Force-only → coupled pretraining | Five-step displacement MSE **4.89 → 2.51 × 10⁻²**, force MSE 2.22 → 2.11 × 10⁻². [Table IV](https://arxiv.org/pdf/2612.21396v1#page=5) |

### Does the first layer matter?

Sep-Tower and Coupled share inputs, parameter budget and training windows. They differ in where force and motion meet. On Wipe-Hard, Sep-Tower lost contact on roughly 85% of steps and Coupled on about 40%. Force went above 15 N in 8 of 20 ID episodes with Sep-Tower and 3 of 20 with Coupled. Sep-Tower had also beaten FACT on validation MSE before doing far worse at wiping, so offline error was a poor guide here. [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

Outside Wipe the benefit is smaller or absent. Coupled leads Sep-Tower by 10.6 percentage points on Button, the only task in this table run with three seeds. On Peg it trails, 60.0% to 65.0%, and on Pump it trails FACT. Wipe itself varies widely with the seed. In the separate transfer study, which scales the inputs differently, policies trained from scratch scored between 22.7% and 59.2% on ID trials across three seeds. The 45.9-point gap is larger than that spread, though the paper does not report how much Sep-Tower varies on Wipe. [Tables II](https://arxiv.org/pdf/2612.21396v1#page=4) [and IV](https://arxiv.org/pdf/2612.21396v1#page=5)

### What lies behind 73.3%

| Button policy | Normal | Detent | Recoverable jam | Hard-jam exit | Overall |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀.₅ without wrench, one seed | 6.7% | 0.0% | 0.0% | 86.7% | 23.3% |
| Active without masking, one seed | 93.3% | 33.3% | 0.0% | 13.3% | 35.0% |
| Coupled | 73.3% | 40.0% | 0.0% | 26.7% | 35.0% |
| Coupled+Dyn | 80.0% | 55.6% | 0.0% | 35.6% | 42.8% |
| Active+Mem, masking 0.75 | 93.3% | 35.6% | 2.2% | **73.3%** | 51.1% |

One-seed rows have 15 trials per regime and the others 45. The paper does not define the criteria behind its “qualified” score. [Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

Start with the first row. A policy with no force input has the best hard-jam score because it often leaves early. It completed 1 of the 45 presses that were possible. An exit rate by itself therefore says little about recognizing a jam. Active+Mem is different, since it still completes 93.3% of normal presses. Against Coupled+Dyn it makes 17 more safe exits (33 of 45 against 16) and completes nine fewer detent presses (16 against 25). These counts are my calculation from the percentages. [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

The second row shows that probing alone did not produce the gain. Without masking during training, the active policy left only 13.3% of hard jams safely. With one seed, the size of that difference is uncertain. The 73.3% belongs to the probe, the memory and the masked training together.

**Then the authors edited the memory.** They froze the observation after the probe had left the 16-step history and changed only the slot. On locked handles in the Lock task, the abort probability started at 0.9998. With the trace erased and the flag left on, it was 0.9981. With a trace from a different contact state swapped in, it was 0.9998. Erasing the trace and the flag together brought it down to 0.4007. On Peg, the same three edits shifted the next action by 0.0098, 0.0077 and 0.0245. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

The trace did carry the answer. A 12.5 N tangential pull separated stiff handles from locked ones with an AUROC of 1.000. The policy mostly reacted to whether a probe had been stored and made little use of what the probe had found. The authors reach the same reading. These edits cover Lock and Peg, so they leave open how Button reached 73.3%. Clearing the flag can also do more than erase one memory. As I read Eq. 4, if contact ended more than 16 steps ago, it switches off the whole history-and-probe term. In a separate Lock comparison at matched capacity, policies with and without memory succeeded 34 and 33 times out of 40. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

{% assign diagnostics = page.figures[2] %}
{% include paper-figure.html figure=diagnostics lang="en" %}

### More data and real recordings

CoFD’s lead over ForceFlow on all five tasks holds at 72,000 windows. With 3.2 million windows, 44.4 times as many, ForceFlow moves ahead on Button (60.0%), Pump (85.2%) and Lock (95.0%). CoFD stays ahead on Wipe-Hard and Peg. [Table I](https://arxiv.org/pdf/2612.21396v1#page=4)

The real data are 70 Flexiv trajectories from ForceVLA, split into 57 for training and 13 for validation. No physical robot ran the CoFD policy. The paper does not discuss one difference in the force signal. The simulated tasks read a wrist wrench, while [ForceVLA’s robot supplied a wrench estimated at the tool center point](/paper/p/2505.22159/). After fine-tuning on simulated wiping, coupled pretraining held the force range for 43.3% of the time on ID trials, against 29.7% for force-only pretraining and 42.8% for no pretraining. Adding displacement recovered what force-only pretraining had lost. Compared with starting from scratch, the mean gain was 0.5 points, and scratch was better in two of three seeds. [Table IV](https://arxiv.org/pdf/2612.21396v1#page=5)

## Further Analysis

CoFD addresses contacts that force alone cannot tell apart. Its most reusable idea may be the pair of tests. One fixes the inputs and moves only the point where force and motion meet. The other freezes the observation and edits only the memory. [AP-SysID also makes a short push before planning](/paper/p/2612.07122/), but converts the response into friction and center-of-mass values that a planner uses directly. CoFD leaves the policy to work out what a trace means, and the memory edits suggest it learned little of that.

**Limitation (authors).** The planned second stage covers closed-loop trials on a Franka robot, more training seeds, comparisons with hybrid force–position and impedance controllers, and a memory control that carries only the valid flag. [§VI](https://arxiv.org/pdf/2612.21396v1#page=6)

**Limitation (my reading).** Each probe starts from a force or contact rule written for its task, so a new mechanism would need its own rule. Recoverable jams remain almost unsolved, with one success in 45 trials. [§IV-B and Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

**Proposed check.** Train the Button policy twice with the same masking and seeds, once with the real probe trace and once with zeros while the flag still turns on after each probe. Similar scores on hard jams and detents would mean the flag and the forced retreat are enough. A higher detent score with the real trace would show that the policy can use the response to keep pressing when it should.

### Related Papers

- [When wrist force history helps in ForceLab](/paper/p/2612.28978/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 버튼이 딸깍 넘어가기 직전에는 힘이 오르는데도 tool이 거의 움직이지 않는다. 고장으로 걸린 버튼도 잠깐은 똑같아 보인다. 앞의 버튼은 더 눌러야 하고 뒤의 버튼에서는 물러나야 한다.
- **기여.** CoFD는 π₀.₅ 기반 vision-language-action(VLA) policy에 wrist wrench와, 그 힘을 받는 동안 실제로 움직인 거리를 함께 넣는다. 그래도 접촉 상태가 애매하면 규칙 기반 controller가 짧은 시험 동작(probe)을 하고 반응을 저장한다.
- **Novelty.** History encoder의 첫 층에서 같은 시각의 force와 displacement를 묶는다. 저장한 반응은 접촉이 끝난 뒤에도 action expert에 전달할 수 있다.
- **검증.** 입력과 학습 데이터를 맞춘 시뮬레이션 닦기에서 첫 층부터 묶자 목표 힘 범위를 지킨 시간이 10.9%에서 56.8%로 늘었다. Probe와 memory를 쓴 policy가 완전히 걸린 버튼에서 안전하게 빠져나온 비율은 35.6%에서 73.3%로 올랐다.
- **한계.** Closed-loop 실험은 모두 시뮬레이션이다. Memory에 담긴 내용을 바꿔도 policy의 판단은 거의 그대로였고, probe를 저장했다는 표시까지 지우자 크게 달라졌다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 힘만으로는 구분하기 어려운 두 버튼

로봇이 버튼을 누르고 있다. 힘은 5 N 가까이 올랐는데 tool은 거의 제자리다. 딸깍 넘어가기 직전의 저항인 detent라면 계속 눌러야 한다. 기구가 걸린 것이라면 더 누르다 망가뜨릴 수 있다. Button task에는 normal, detent, recoverable jam(풀 수 있는 걸림), hard jam(풀 수 없는 걸림)의 네 상황이 섞여 나온다. Hard jam에서는 안전하게 빠져나와야 성공이다. 이 hard jam 한 건을 처음부터 따라가 보자. [Introduction](https://arxiv.org/pdf/2612.21396v1#page=1) · [Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

| 구성요소 | 읽는 값 | 내보내는 값 |
| --- | --- | --- |
| PaliGemma prefix | Base·wrist RGB, instruction, 이산화한 robot state | Action expert가 참조할 cached context |
| Contact encoder | Control step마다 21개 channel, 최근 16 step | Contact embedding 하나 |
| 외부 controller | Task별로 정한 force·contact 규칙 | 짧은 probe, 기록한 trace, valid flag |
| π₀.₅ action expert | Context, contact embedding, encoding한 probe | Action chunk와 done·abort score |

**History에는 힘과 함께 실제 움직임을 기록한다.** 접촉이 시작되면 그 순간의 tool 위치를 기준점으로 잡는다. 이후 각 step에는 force 3축, torque 3축, 직전 step 이후의 displacement, 접촉 시작점부터의 displacement, 직전에 보낸 이동 명령이 들어간다. 모두 15개 channel이다. 여기에 force와 누적 displacement를 각각 최근 최댓값으로 나눈 6개를 더한다. 걸린 버튼에서는 명령이 계속 아래를 향해도 측정한 displacement는 두 가지 모두 0 근처에 머물 수 있다. [Eq. 1](https://arxiv.org/pdf/2612.21396v1#page=3)

**시간 축을 요약하기 전에 force와 motion부터 섞는다.** Encoder는 temporal convolutional network(TCN)이고, 15개 channel과 6개 비율을 서로 다른 branch에서 처리한다. 각 branch의 첫 층은 한 step 안의 channel만 섞는다. 다른 시각의 값은 아직 보지 않는다. 이해를 돕기 위해 지어낸 숫자로, 두 버튼에서 모두 힘이 1, 2, 3, 4 N으로 올랐는데 그동안 한쪽은 2 mm, 다른 쪽은 0.1 mm 움직였다고 하자. 첫 층은 한쪽에서 4 N과 2 mm를, 다른 쪽에서 4 N과 0.1 mm를 나란히 읽는다. 이렇게 묶은 값이 시간에 따라 어떻게 변하는지는 뒤의 causal convolution이 본다. 두 branch의 마지막 feature와 시간 평균 feature를 합치면 contact embedding이 된다. 비교 모델 **Sep-Tower**는 같은 21개 channel을 받지만 force와 motion을 따로 encoding한 뒤에 합친다. [§IV-A](https://arxiv.org/pdf/2612.21396v1#page=3)

### Probe로 무엇을 더 알아내나

Displacement를 재도 풀리지 않는 경우가 있다. 막 넘어가려는 detent와 jam은 둘 다 거의 움직이지 않기 때문이다. Probe 전의 Button 기록으로 jam 여부를 가려 보면 AUROC가 0.500으로 무작위로 찍는 수준이었고, probe 뒤에는 1.000이 됐다. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

1. **시작.** 힘이 4.8 N에 이르면 VLA 바깥의 controller가 누르던 축을 따라 tool을 뒤로 빼고 멈춘다. 같은 규칙에 “after cooldown”이라는 조건도 있다. 얼마나 물러나고 얼마나 기다리는지, cooldown이 몇 step인지는 논문에 없다. [§IV-B](https://arxiv.org/pdf/2612.21396v1#page=4)
2. **저장.** Controller는 이때의 force–displacement trace를 보관하고 memory slot의 valid flag를 1로 켠다. 별도의 encoder가 trace를 embedding으로 바꿔 contact embedding 뒤에 붙인다. 추가 memory token으로 action expert에 넣을 수도 있다.
3. **연결 유지.** 합친 embedding은 조건에 따라 scale이 달라지는 normalization 층, adaRMS를 통해 action expert에 반영된다. 현재 force를 다루는 항은 그 step의 평균 힘이 0.5 N을 넘을 때만 켜진다. History와 probe를 다루는 항은 최근 16 step 중 한 번이라도 이 기준을 넘었거나 valid flag가 1이면 켜진다. Tool이 버튼에서 떨어지고 16 step이 지나면 저장한 반응을 policy와 이어 주는 것은 valid flag뿐이다. [Eq. 4](https://arxiv.org/pdf/2612.21396v1#page=4)
4. **판단.** Action expert는 noise에서 action chunk와 done·abort score를 함께 생성한다. Hard jam이라면 abort로 끝나야 한다. 그 밖의 경우에는 동작을 실행하고 새 observation을 읽어 같은 과정을 반복한다. Chunk 길이와 실행을 멈추는 score 기준은 논문에 나오지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.21396v1#page=3)

Probe는 task마다 다르다. Peg는 아래로 18 mm 이동하는 범위 안에서 3.5 N에 두 step 도달하면 옆으로 흔든다. Lock은 접선 방향으로 최대 12.5 N까지 당긴다. Pump는 4.5 N에서 명령 위치를 고정하고 힘이 줄어드는 과정을 본다. 아래 pump 그래프의 첫 번째 hold에서는 힘이 약 5 N에서 2 N으로 떨어진다. 실제 바닥에 닿으면 더 내려가지 않고 5 N 부근을 유지한다. 이 값들은 필자가 그래프에서 눈으로 읽은 것이다.

{% assign probes = page.figures[1] %}
{% include paper-figure.html figure=probes lang="ko" %}

### 학습에서는 무엇을 맞히나

기본 loss는 flow matching이다. Action expert는 noise가 섞인 action chunk를 demonstration의 action으로 바꾸는 velocity를 학습하고, done·abort score도 같은 출력에서 배운다. **Coupled+Dyn**에는 학습 때만 쓰는 예측 head가 하나 더 있다. Physical embedding과 demonstration의 다음 이동 명령 다섯 개를 받아, 각 step에서 force와 위치가 지금보다 얼마나 달라질지 예측한다. Scaling한 값의 mean squared error가 loss다. [Eq. 3](https://arxiv.org/pdf/2612.21396v1#page=4)

Button의 **Active+Mem**을 학습할 때는 한 가지를 더 바꾼다. 조건에 맞는 학습 예제에서 probe와 겹치는 history step을 0.75의 확률로 가린다. 최근 기록에 probe가 없는 경우가 많아지므로 그 내용을 찾으려면 memory slot을 봐야 한다. Pump와 Peg는 이렇게 가리지 않고 학습했다. [§IV-B](https://arxiv.org/pdf/2612.21396v1#page=4)

입력 scaling도 task마다 다르다. Peg, Lock과 Flexiv transfer 실험은 3차원 vector마다 scale 하나를 써서 힘과 이동의 방향을 보존한다. Button, Pump, Wipe-Hard는 축별로 따로 조정한다. Active+Mem에도 dynamics loss를 적용했는지, π₀.₅의 어느 weight를 freeze했는지, demonstration을 어떻게 모았는지는 논문에 나오지 않는다. [§IV-A](https://arxiv.org/pdf/2612.21396v1#page=4)

## 검증 결과

Closed-loop 평가는 MuJoCo와 robosuite에서 다섯 task로 진행했다. 표준 benchmark 이름은 따로 나오지 않는다. 따로 적지 않은 방법은 모두 72,000개 window로 학습했다. 주된 baseline인 FACT는 wrist wrench를 contact-gated adaRMS로 넣는 flow-matching VLA다. ForceFlow는 action과 함께 앞으로의 wrench도 예측한다. ID는 학습 분포 안, OOD는 학습 분포 밖의 조건이다. [§II](https://arxiv.org/pdf/2612.21396v1#page=2) · [§V-A](https://arxiv.org/pdf/2612.21396v1#page=4)

| 환경과 표본 | 비교 | 결과 |
| --- | --- | --- |
| Simulation · Wipe-Hard, ID 20회·OOD 20회, seed 1개 | Sep-Tower → Coupled, 같은 21개 channel | 5–15 N 유지 시간 ID **10.9 → 56.8%**, OOD **15.2 → 57.9%**. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Button, seed 3개에 걸쳐 180회 | FACT / Sep-Tower / Coupled / Coupled+Dyn / Active+Mem | 통과율(qualified) 22.8 / 24.4 / 35.0 / 42.8 / **51.1%**. Peak force 중앙값 FACT 10.9 N, Active+Mem 7.6 N. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) · [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5) |
| Simulation · Pump, 누를 수 있는 36회·잠긴 18회, seed 1개 | FACT / Coupled / Active+Mem | 통과율 66.7 / 63.0 / **81.5%**. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Peg insertion, seed 1개 | FACT / Sep-Tower / Coupled / Active+Mem | Success rate 65.0 / 65.0 / 60.0 / **70.0%**. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Simulation · Lock 40회, seed 1개 | FACT / Coupled / Active+Mem | Success rate 65.0 / 82.5 / **85.0%**, 파손 2 / 0 / 1회. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) |
| Offline · 실제 Flexiv 기록, validation trajectory 13개 | Force-only → coupled pretraining | 5-step displacement MSE **4.89 → 2.51 × 10⁻²**, force MSE 2.22 → 2.11 × 10⁻². [Table IV](https://arxiv.org/pdf/2612.21396v1#page=5) |

### 첫 층에서 묶은 효과는 얼마나 되나

Sep-Tower와 Coupled는 입력, parameter budget, 학습 window가 같고 force와 motion을 합치는 위치만 다르다. Wipe-Hard에서 Sep-Tower는 전체 step의 약 85%에서 접촉을 잃었고 Coupled는 약 40%였다. ID 20회 가운데 힘이 15 N을 넘은 시행은 Sep-Tower가 8회, Coupled가 3회였다. Sep-Tower는 validation MSE에서 FACT보다 나았는데도 실제로 닦을 때는 훨씬 못했다. 이 실험에서는 offline error만 보고 좋은 policy를 고르기 어렵다. [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

Wipe를 벗어나면 이득이 줄거나 사라진다. 이 표에서 유일하게 seed 3개로 평가한 Button에서는 Coupled가 Sep-Tower보다 10.6%p 높다. Peg에서는 60.0% 대 65.0%로 오히려 뒤지고, Pump에서는 FACT보다 낮다. Wipe 점수는 seed에 따라서도 크게 흔들린다. 입력 scaling이 다른 별도의 transfer 실험에서, 처음부터 학습한 policy의 ID 점수는 seed 3개에서 22.7%부터 59.2%까지 나왔다. 앞의 45.9%p 차이는 이 폭보다 크지만, Sep-Tower의 Wipe 점수가 seed마다 얼마나 달라지는지는 보고하지 않았다. [Table II](https://arxiv.org/pdf/2612.21396v1#page=4) · [Table IV](https://arxiv.org/pdf/2612.21396v1#page=5)

### 73.3%는 무엇 덕분인가

| Button policy | Normal | Detent | Recoverable jam | Hard jam 탈출 | 전체 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Wrench 없는 π₀.₅, seed 1개 | 6.7% | 0.0% | 0.0% | 86.7% | 23.3% |
| Masking 없는 Active, seed 1개 | 93.3% | 33.3% | 0.0% | 13.3% | 35.0% |
| Coupled | 73.3% | 40.0% | 0.0% | 26.7% | 35.0% |
| Coupled+Dyn | 80.0% | 55.6% | 0.0% | 35.6% | 42.8% |
| Active+Mem, masking 0.75 | 93.3% | 35.6% | 2.2% | **73.3%** | 51.1% |

Seed 1개인 행은 상황마다 15회, 나머지는 45회다. 어떤 시행을 “qualified”로 인정하는지 세부 기준은 논문에 나오지 않는다. [Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

첫 행부터 보자. 힘을 전혀 읽지 않는 policy의 hard jam 점수가 가장 높다. 일찍 포기하는 일이 잦아서다. 누를 수 있는 버튼 45개 중에서는 하나만 끝까지 눌렀다. 따라서 탈출 비율만 보고 jam을 알아봤다고 할 수는 없다. Active+Mem은 normal 버튼을 93.3% 눌렀으므로 사정이 다르다. Coupled+Dyn과 비교하면 hard jam에서 안전하게 나온 횟수가 45회 중 16회에서 33회로 17회 늘었고, detent를 끝까지 누른 횟수는 25회에서 16회로 9회 줄었다. 횟수는 필자가 백분율에서 계산했다. [§V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

둘째 행을 보면 probe만으로는 이만큼 오르지 않았다. 학습 때 history를 가리지 않은 Active는 hard jam의 13.3%에서만 안전하게 나왔다. Seed 하나로 얻은 값이라 차이의 크기는 확실하지 않다. 73.3%는 probe와 memory, masking을 쓴 학습이 함께 낸 결과다.

**저자들은 memory를 직접 고쳐 보기도 했다.** Probe가 16-step history에서 빠져나간 뒤 observation을 고정하고 memory slot만 바꿨다. Lock의 잠긴 손잡이에서 원래 abort probability는 0.9998이었다. Flag를 켜 둔 채 trace만 지우면 0.9981, 다른 접촉 상태의 trace로 바꾸면 0.9998이었다. Trace와 flag를 모두 지우자 0.4007로 떨어졌다. Peg에서 같은 순서로 바꿨을 때 다음 action의 변화량은 0.0098, 0.0077, 0.0245였다. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

Trace에는 답이 들어 있었다. 접선 방향으로 12.5 N까지 당긴 반응은 뻑뻑한 손잡이와 잠긴 손잡이를 AUROC 1.000으로 갈라냈다. 그런데 policy는 probe가 무엇을 알아냈는지보다 probe를 저장했는지에 주로 반응했다. 저자들의 해석도 같다. 다만 이 실험은 Lock과 Peg에서 했으므로 Button의 73.3%가 어디서 왔는지까지 답하지는 않는다. Flag를 지울 때 기억 하나만 사라지는 것도 아니다. 필자가 Eq. 4를 읽은 바로는, 접촉이 끝난 지 16 step이 넘은 상태에서는 history와 probe를 다루는 항 전체가 꺼진다. Model capacity를 맞춘 별도의 Lock 비교에서 memory가 있는 policy는 40회 중 34회, 없는 policy는 33회 성공했다. [§V-D](https://arxiv.org/pdf/2612.21396v1#page=6)

{% assign diagnostics = page.figures[2] %}
{% include paper-figure.html figure=diagnostics lang="ko" %}

### 데이터를 늘린 경우와 실제 로봇 기록

CoFD가 다섯 task 모두에서 ForceFlow를 앞선 것은 72,000개 window로 학습했을 때다. ForceFlow의 학습량을 44.4배인 320만 개로 늘리면 Button(60.0%), Pump(85.2%), Lock(95.0%)에서는 ForceFlow가 더 높다. Wipe-Hard와 Peg에서는 여전히 CoFD가 앞선다. [Table I](https://arxiv.org/pdf/2612.21396v1#page=4)

실제 로봇 자료는 ForceVLA의 Flexiv trajectory 70개다. 57개로 학습하고 13개로 검증했으며, CoFD policy를 실제 로봇에서 실행한 실험은 없다. 논문에서 다루지 않는 차이도 하나 있다. 시뮬레이션에서는 wrist wrench를 읽지만 [ForceVLA의 로봇은 tool center point에서 추정한 wrench를 쓴다](/paper/p/2505.22159/). 이 자료로 pretraining한 뒤 시뮬레이션 Wipe에서 fine-tuning하자, ID 조건에서 힘 범위를 지킨 시간은 coupled pretraining이 43.3%, force-only가 29.7%, pretraining 없이 처음부터 학습한 경우가 42.8%였다. 힘만으로 pretraining해서 잃은 성능을 displacement를 더해 되찾은 셈이다. 처음부터 학습한 경우보다 평균은 0.5%p 높지만 seed 3개 중 2개에서는 처음부터 학습한 쪽이 나았다. [Table IV](https://arxiv.org/pdf/2612.21396v1#page=5)

## 추가 분석

CoFD가 다루는 문제는 힘만으로 구분되지 않는 접촉이다. 다른 연구에서 가져다 쓰기 좋은 것은 두 가지 검증 방법이다. 하나는 입력을 똑같이 두고 force와 motion을 합치는 위치만 바꾼다. 다른 하나는 observation을 고정하고 memory만 고친다. [AP-SysID도 planning 전에 물체를 짧게 밀어 보지만](/paper/p/2612.07122/), 그 반응을 friction과 center of mass 값으로 바꿔 planner가 바로 쓰게 한다. CoFD에서는 trace의 의미를 policy가 스스로 익혀야 하는데, memory를 고친 결과를 보면 거의 익히지 못한 것으로 보인다.

**한계(저자).** 저자들은 다음 단계로 Franka 로봇에서의 closed-loop 실험, 더 많은 training seed, hybrid force–position controller와 impedance controller와의 비교, valid flag만 전달하는 memory 대조군을 계획하고 있다. [§VI](https://arxiv.org/pdf/2612.21396v1#page=6)

**한계(필자의 판단).** Probe를 시작하는 force·contact 규칙은 task마다 따로 정했다. 처음 보는 기구에는 새 규칙이 필요하다. Recoverable jam은 45회 중 1회만 성공해 거의 풀지 못했다. [§IV-B와 Table III](https://arxiv.org/pdf/2612.21396v1#page=4)

**확인 제안.** Button policy를 같은 masking과 seed로 두 번 학습하되, 한 번은 실제 probe trace를 넣고 한 번은 probe 뒤에 flag만 켜고 trace는 0으로 채운다. Hard jam과 detent 점수가 양쪽에서 비슷하면 flag와 강제로 물러나는 동작만으로 충분했다는 뜻이다. 실제 trace를 넣었을 때 detent 점수가 더 높다면, policy가 probe의 반응을 보고 계속 눌러야 할 때를 가려낸 것이다.

### 관련 논문

- [ForceLab에서 손목 힘의 이력이 도움이 되는 조건](/paper/p/2612.28978/)
