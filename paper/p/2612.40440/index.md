---
layout: paper-brief
nav_exclude: true
section: paper
title: "Contact Force on Demand: A Factored Diffusion Policy with Closed-Loop Compliant Execution"
description: "FORTE sets a trained diffusion policy's contact force in newtons. Why did 25 N flip a box loaded with 1 kg in 15 of 15 UR3e trials with force feedback and in none as a bare target wrench?"
paper_id: arxiv:2612.40440
permalink: /paper/p/2612.40440/
comment_id: paper-2612.40440
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Malek Aburub", "Cristian C. Beltran-Hernandez", "Masashi Hamaya", "Kensuke Harada"]
affiliations: ["OMRON SINIC X Corporation", "Graduate School of Engineering Science, The University of Osaka", "National Institute of Advanced Industrial Science and Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40440v1
aliases: ["FORTE", "FORce-Targeted Execution", "FCT", "Factored Contact Targets"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40440v1
summary: "FORTE writes a force setpoint in newtons into a separate channel of a diffusion policy's action and holds the measured force there with an integral loop. On a real UR3e, a 25 N setpoint flipped a box loaded with 1 kg in 15 of 15 trials, against 0 of 15 for the same policy alone."
summary_ko: "FORTE는 diffusion policy의 action에서 힘만 따로 떼어 둔 channel에 N 단위 setpoint를 써넣고, 측정한 힘이 그 값에 이르도록 적분 loop로 조절한다. 실물 UR3e에서 1 kg을 실은 상자를 policy만으로는 15회 중 한 번도 뒤집지 못했고, 25 N을 지정하자 15회 모두 뒤집었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.control-theory, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.method, artifact.policy, artifact.controller, learning.imitation-learning, goal.success-improvement, goal.contact-safety, goal.generalization]
featured_tags: [action.wrench-command, control.admittance-control, signal.measured-wrist-6d-wrench, modelname.diffusion-policy, task.wiping]
conditions:
  - label: "FORTE (FCT policy + execution layer + target wrench) · real UR3e box flipping · 1 kg payload, 25 N setpoint · 15 trials"
    source: "§§III-A–E, §IV-A, Table II, Figs. 2 and 5"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, mechanism.diffusion, backbone.dit, backbone.transformer, fusion.concatenation, inference.multi-step, inference.sampling, learning.imitation-learning, traincoverage.single-task-training, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, action.cartesian-pose, action.wrench-command, frame.robot-base-frame, control.impedance-control, control.admittance-control, role.controller, execution.action-chunking, execution.receding-horizon, execution.asynchronous-inference, execution.closed-loop, exposure.out-of-distribution, scenario.tabletop, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
    sensors:
      - [modality.force-torque, site.wrist, granularity.end-effector, signal.6d-wrench, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, granularity.end-effector, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "FORTE · ViT-B/32 image encoder initialized with OpenAI CLIP weights and fine-tuned with the policy"
    source: "§III-C"
    tags: [methodrole.proposed-method, lineage.vision-encoder, trainstage.fine-tuning, evalenv.real-robot]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "FORTE · deformable object under the pivot, 3 N setpoint · 15 trials, hand-annotated bend angle"
    source: "§IV-A, Table III, Figs. 1 and 4"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, object.fragile-object, object.deformable-object, action.wrench-command, control.admittance-control, execution.closed-loop, exposure.out-of-distribution, scenario.tabletop, protocol.closed-loop-rollout, protocol.manual-rating, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate, metric.peak-force]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
  - label: "FORTE · sink wiping at 15 N and 35 N on both marker scenes · 30 rollouts per setpoint"
    source: "§IV-B, Table IV, Figs. 6 and 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.tool, task.wiping, object.sustained-contact, unseen.unseen-combination, action.wrench-command, control.admittance-control, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.task-score]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
  - label: "FCT policy without a setpoint · box flipping on trained objects, an unbolted fixture, a disturbed setup and unseen objects"
    source: "§IV-A, Table I, Fig. 3"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, exposure.seen, unseen.unseen-object, robust.object-perturbation, scenario.tabletop, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate]
  - label: "VT baseline (ACP-style reference pose, virtual-target pose and stiffness) · same setpoint options on both tasks"
    source: "§IV, Tables I–IV, Fig. 7"
    tags: [methodrole.baseline, probe.matched-baseline, evalenv.real-robot, action.cartesian-pose, control.impedance-control, control.admittance-control, task.wiping, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "DIPCOM baseline (diffusion policy over end-effector pose and a constant diagonal stiffness) · same setpoint options on both tasks"
    source: "§IV, Tables I–IV, Fig. 7"
    tags: [methodrole.baseline, probe.matched-baseline, modelname.diffusion-policy, mechanism.diffusion, evalenv.real-robot, action.cartesian-pose, control.impedance-control, control.admittance-control, task.wiping, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "FCT setpoint ablations · target wrench alone (+TW), inpainting alone (+INP), layer with a pose offset (+EL) · same checkpoints"
    source: "§§III-D–E, §IV, Tables II–IV"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.frozen-policy, evalenv.real-robot, action.wrench-command, action.cartesian-pose, task.wiping, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "Teleoperated demonstrations relabeled into FCT channels · 300 box-flipping episodes and two wiping strategies of 50 episodes each"
    source: "§III-B, Eq. 5, §§IV-A–B"
    tags: [datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, dataunit.episode, annotation.action-label, annotation.force-label, resourcerole.training-source, control.impedance-control]
    sensors:
      - [modality.force-torque, site.wrist, signal.6d-wrench, origin.measured, use.training-target, stage.data-collection]
figures:
  - image: /paper/p/2612.40440/images/forte-fig2-overview.png
    alt:
      en: "Block diagram with three stages, the FCT diffusion policy, the execution layer with a second-order filter and an integral admittance, and the FDCC compliance controller, linked by a force setpoint and a measured-force feedback line."
      ko: "FCT diffusion policy, 2차 filter와 integral admittance로 이루어진 execution layer, FDCC compliance controller의 세 단계를 force setpoint와 측정한 힘의 feedback 선으로 이은 블록 다이어그램."
    caption:
      en: "Follow the orange path. The setpoint enters the force channel during sampling (+INP) or after it (+EL), and the corrected command leaves as a target wrench (+TW). The blue line returns the measured force to the policy and to the integrator."
      ko: "주황색 경로를 따라가면 된다. Setpoint는 sampling 도중(+INP)이나 sampling이 끝난 뒤(+EL)에 force channel로 들어가고, 보정된 명령은 target wrench(+TW)로 나간다. 파란 선은 측정한 힘을 policy와 적분기 양쪽으로 되돌린다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40440v1#page=4
  - image: /paper/p/2612.40440/images/forte-fig5-heavy-payload.png
    alt:
      en: "Two rows of three photos in which a rod-shaped tool pushes a box with a yellow band toward a wedge-shaped fixture. The top row ends with the box flat on the table and the bottom row with the box standing upright."
      ko: "막대 모양 도구가 노란 띠를 두른 상자를 쐐기 모양 fixture 쪽으로 미는 사진이 두 줄에 세 장씩 있다. 윗줄은 상자가 바닥에 누운 장면으로, 아랫줄은 상자가 세워진 장면으로 끝난다."
    caption:
      en: "Both rows run the same FCT checkpoint on the box loaded with 1 kg. Without a setpoint (top) the box tilts partway, the tool loses contact, and the last frame shows the box flat again. With FORTE at 25 N (bottom) the tool stays on the box until it stands upright."
      ko: "두 줄 모두 1 kg을 실은 상자에 같은 FCT checkpoint를 썼다. Setpoint가 없는 윗줄에서는 상자가 반쯤 기울다가 도구가 접촉을 잃고, 마지막 장면에서 상자는 다시 누워 있다. FORTE에 25 N을 준 아랫줄에서는 상자가 설 때까지 도구가 붙어 있다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.40440v1#page=6
  - image: /paper/p/2612.40440/images/forte-fig7-wiping-force.png
    alt:
      en: "Four plots of measured force magnitude against contact progress for a black-marker scene and a colourful-marker scene, the top pair without a setpoint and the bottom pair with setpoints of 15 N and 35 N."
      ko: "검은 자국 장면과 색깔 자국 장면에서 접촉 진행률에 따라 측정한 힘의 크기를 그린 그래프 네 개. 위의 두 개는 setpoint가 없고 아래 두 개는 setpoint가 15 N과 35 N이다."
    caption:
      en: "In the top row the dotted demonstration curve changes with the marker colour, yet DIPCOM, VT and FCT press about as hard on both scenes. In the bottom row FORTE (teal) stays on the 15 N and 35 N lines across the shaded plateau on either scene, while DIPCOM under the same layer fails to hold 35 N."
      ko: "윗줄에서 점선으로 그린 시연 곡선은 자국의 색에 따라 달라지지만 DIPCOM, VT, FCT는 두 장면에서 거의 같은 세기로 누른다. 아랫줄에서 FORTE(청록색)는 두 장면 모두 음영으로 표시한 plateau 구간 내내 15 N과 35 N 선 위에 머물고, 같은 layer를 쓴 DIPCOM은 35 N을 유지하지 못한다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.40440v1#page=7
  - image: /paper/p/2612.40440/images/forte-fig1-fragile-force.png
    alt:
      en: "Photo sequences of a white object made of two plate halves being pivoted against a fixture under FORTE and under the VT baseline, above a plot of contact force over time with peaks marked at 44.9 N and 15.0 N."
      ko: "두 판으로 이루어진 흰 물체를 FORTE와 VT baseline이 fixture에 대고 세우는 연속 사진과, 그 아래에 44.9 N과 15.0 N의 peak를 표시한 시간별 접촉력 그래프."
    caption:
      en: "One trial each on the fragile object. The red VT trace presses at about 20 N and peaks at 44.9 N. The blue FORTE trace, with a 3 N setpoint, stays low for most of the flip and still spikes to 15.0 N near the end."
      ko: "깨지기 쉬운 물체에서 한 번씩 실행한 기록이다. 빨간색 VT는 약 20 N으로 누르다가 44.9 N까지 치솟는다. Setpoint가 3 N인 파란색 FORTE는 대부분의 구간에서 낮게 유지되지만 끝날 무렵 15.0 N까지 튄다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40440v1#page=1
---

## At a Glance

- **Problem.** Demonstrations of one contact task mix several force levels, and a diffusion policy trained on them chooses the force by itself. In virtual-target actions the force is implied by the offset between two poses, and that offset also stores the motion, so changing the force changes the path.
- **Contribution.** FORTE lets a user set the contact force of a trained policy in newtons at deployment, including a force outside the demonstrated range, and holds the measured force there on a real UR3e.
- **Novelty.** Factored Contact Targets (FCT) split each action into a nominal pose, a contact direction, a force in newtons and a stiffness. A deterministic 20 Hz layer overwrites the force channel with the setpoint and corrects the command with an integrator on the measured wrist force.
- **Evidence.** With 1 kg added to the box, the FCT policy flipped it in 0 of 15 trials alone and in 15 of 15 with a 25 N setpoint. The same 25 N sent as a target wrench without feedback flipped 0 of 15, and the virtual-target baseline under the same layer flipped 7 of 15.
- **Limitation.** The tests cover one arm, two tasks and 15 trials per force condition, with setpoints picked by hand. The layer holds the average press, but at a 3 N setpoint the force still peaked at 12.8 N on average.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A box rests against a fixture on a table. The robot has to push it through a single point of contact until it pivots upright, a skill the policy learned from 300 teleoperated episodes on five objects. Now the box carries 1 kg, more than any demonstrated weight, and the user asks for a press of 25 N. This section follows that number from the demonstration logs to the wrist sensor. [§IV-A][box] · [Fig. 5][fig5]

### Where the force sits in an action

The arm runs under a Cartesian compliance controller. It pulls the end effector toward a virtual target pose through a stiffness matrix, so the contact wrench equals stiffness times the offset between target and tool, `[f; τ] = K · e(x_v, x)`. A policy can therefore ask for force by placing the virtual target beyond the surface. The Adaptive Compliance Policy (ACP) does this by predicting a reference pose, a virtual-target pose and a stiffness. The force can be read back in newtons, but many pairs of offset and stiffness give the same force, and the offset also has to store the demonstrated motion. Rescaling it to a new force moves the path too. The same hidden quantity appears without any force sensor in [ExTra, which learns how far to command a compliant arm past the position it reaches as a separate joint-position residual](/paper/p/2612.24864/). [§III-A][fct]

FCT describes the same virtual target with the force pulled out as a number of its own. Every step of the action holds the channels below, all expressed in the robot base frame.

| Channel | Numbers | Meaning |
| --- | --- | --- |
| Nominal position `p_n`, nominal orientation `r_n` | 3 + 6 | Where the tool should be, in metres and as a continuous 6D rotation. This part stores the motion. |
| Contact direction `d_f`, torque axis `d_τ` | 3 + 3 | Unit vectors while in contact and zero vectors in free space. |
| Force `f_n`, torque `τ_n` | 1 + 1 | Signed force along `d_f` in newtons. The torque channel is written as an equivalent force using a characteristic length of 1 m. |
| Stiffness `k` | 1 | Translational stiffness along `d_f` in N/m. |

That makes 18 numbers per step (my calculation). The controller target is rebuilt as `p_v = p_n + (f_n / k) · d_f`, with the matching rotation `R_v = Exp((τ_n / k_τ) · d_τ) · R_n` and `k_τ = k · 1 m`. The remaining axes keep a fixed 500 N/m and 500 N·m/rad. For scale, 25 N at 300 N/m would put the virtual target about 8.3 cm past the nominal pose (my calculation, using the lowest stiffness of the label schedule below). The experiments command and regulate `f_n` alone. The torque channels stay in the action so that the target remains complete. [Eqs. 2–4][fct]

### Turning teleoperation logs into newton labels

The demonstrations come from a GELLO-style teleoperation interface that drives the same compliance controller at a constant 500 N/m. Each episode logs the commanded pose, the measured pose and the wrench. The label stiffness follows the schedule of ACP and falls linearly from 1000 N/m below 1 N of measured force to 300 N/m above 20 N. Since that differs from the recording stiffness, the logged command is first converted into the virtual target that produces the measured force `F` under the label stiffness, `p_v = p_cmd + F · (1/k − 1/k₀)`, whenever the force exceeds 1 N. [§III-B][labels]

The offset from the measured position to that target is then split in two. In contact, `d_f` is the direction of the measured force and the force label is `f_n = k · (p_v − p) · d_f`. The displacement that remains is orthogonal to `d_f` and goes into the nominal pose, `p_n = p_v − (f_n / k) · d_f`. Out of contact, direction and force are zero and the whole displacement counts as motion. Rebuilding the target from these labels returns the original exactly, so the relabeling leaves the demonstrated motion and force untouched. The label equals the measured force along `d_f` only while the teleoperation spring is at its static deflection. Otherwise it differs by `k` times the deviation. The paper therefore keeps three forces apart, the label `f_n`, the measured force `f̂_n` and the user setpoint `f⋆`. [Eq. 5][labels]

### What the policy learns

At each step the policy observes wrist-camera RGB images, the end-effector pose and twist, and the six-axis wrench, for the last two steps. A ViT-B/32 initialized with OpenAI CLIP weights encodes the images and is fine-tuned with the policy, and the wrench and proprioceptive state are concatenated with its features. A Diffusion Transformer, trained under the EDM formulation, denoises a chunk of 24 FCT steps. At deployment it takes 20 deterministic Euler steps of the probability-flow ODE on a Karras schedule from σ = 10 to 0.002, using an exponential moving average of the weights. Twenty steps of each chunk are executed, one second of motion at 20 Hz (my calculation), and a background thread draws the next chunk before they run out. The network is trained without any setpoint input. The paper lists no optimizer settings or training length and links no code. [§III-C][policy] · [Sampler settings][sampler]

### One control cycle at 25 N

1. **Sample.** The policy returns a chunk. For steps where it intends contact, the chunk carries a contact direction, a force and a stiffness. Left to itself on the loaded box, the policy presses at 14.4 ± 7.1 N, tilts the box partway, loses contact and flips 0 of 15. [Table II][table2]
2. **Overwrite.** The execution layer replaces the sampled force with the constant 25 N wherever the policy intends contact. The nominal pose, the direction and the stiffness pass through unchanged. [§III-E][exec2]
3. **Smooth.** Each nominal waypoint is tracked by a critically damped second-order filter with a natural frequency of 25 rad/s and a velocity feedforward. The filter keeps its state when the next chunk arrives, so position and velocity stay continuous across the boundary. The robot does not pause between chunks, because a pause during contact would appear as a force transient. [Eq. 7][exec]
4. **Measure.** The layer projects the measured wrist force onto the filtered contact direction, `f̂_n = s · (F · d_f)`, where `s` fixes the sign.
5. **Integrate.** `u ← u + Δt · k_f · (f⋆ − f̂_n)` and `f_cmd = sat(f⋆ + u)`, with `k_f = 5 s⁻¹`. If the sensor read 22 N, a value chosen for illustration, the 3 N error would raise the command by 0.75 N in that 20 Hz step (my calculation). [Eq. 8][exec]
6. **Send.** In FORTE the virtual target is the nominal pose itself, and `f_cmd · d_f` goes to the FDCC compliance controller as a target wrench at 500 Hz. The alternative keeps a pose offset, where `f_cmd` replaces `f_n` in the rebuild and shifts the target by `f_cmd / k`. [§III-E][exec]
7. **Gate.** Regulation starts when the contact force exceeds 2.0 N and stops below 1.2 N. Free-space motion stays open loop, and the integrator and the command are bounded in magnitude and rate. Separately, the test environment aborts a rollout above 70 N or 10 N·m. [§III-E][exec2] · [§IV][setup]

{% assign heavy = page.figures[1] %}{% include paper-figure.html figure=heavy lang="en" %}

The integrator is what turns a written 25 N into a measured 25 N. The authors assume a quasi-static contact with environment stiffness `k_e` and an inner loop much faster than the outer one. The measured force then follows the command with gain `γ = k_e / (k + k_e)`, the outer loop is first order with time constant `1 / (γ · k_f)`, and its steady state is `f̂_n = f⋆` for any offset of the nominal pose from the surface. The nominal 0.2 s applies when the surface is much stiffer than `k`. On a surface exactly as stiff as the controller spring, γ would be 0.5 and the constant 0.4 s (my calculation). Without that loop, the authors note, the realized force deviates from the written value because the nominal pose sits at an unknown distance from the surface and `k` is only an estimate. The loaded box shows the size of the effect. The bare 25 N wrench pressed at 22.5 ± 0.3 N and never flipped the box, while FORTE pressed at 24.7 ± 0.2 N and flipped it in all 15 trials. [§III-E][exec2] · [Table II][table2]

There is a second way to write the setpoint, inpainting during sampling. After every solver step the force channel of the noisy chunk is replaced by the setpoint plus noise of the current level, `f⋆ + σ · ε`, with fresh noise each time. Only steps where the model's own clean estimate exceeds 5 N are pinned (3 N on the fragile object), which leaves free-space steps to the model. The other channels can respond to the pinned force only through the denoiser, and the authors state that their coherence with the setpoint is not guaranteed. Used alone, the inpainted chunk is executed as a pose offset with no feedback. [§III-D][setpoint]

## Evidence

Every experiment runs on one real UR3e with a wrist force/torque sensor, on two tasks defined by the authors. Three seeds were trained per method. Each force-setpoint condition in box flipping has 15 trials, five per seed, and each wiping condition has 30 rollouts per setpoint. Forces are means and standard deviations over all rollouts of a condition, and the success rates of Table I and the bend angles are over the three seeds. [§IV][setup]

Three measures recur. Press force is the mean force over the press phase, the longest contiguous stretch in which the force magnitude exceeds half of that rollout's 90th-percentile force. Bend is the peak angle marked by hand on trials that flipped, with 0° meaning no deformation. In wiping, coverage is the wiped percentage computed from aligned before-and-after images, and plateau force is the mean measured force over the middle 30–70% of the contact span. [§IV-A][boxres] · [§IV-B][wiping]

| Real UR3e, author-defined task | Trials | Comparison | Result |
| --- | --- | --- | --- |
| Box flipping without a setpoint | Per policy, 60 on trained objects, 30 with an unbolted fixture, 30 disturbed and 18 on unseen objects | DIPCOM / VT / FCT | Success rate on trained objects 25.0 / 86.7 / **98.3%**, unbolted fixture 20.0 / 93.3 / **100.0%**, disturbed 36.7 / 76.7 / **86.7%**, unseen objects 16.7 / 77.8 / **88.9%**. [Table I][table1] |
| Box loaded with 1 kg, 25 N setpoint | 15 per condition | FCT policy alone against the same checkpoint under FORTE | Flips **0/15 → 15/15**. Press force 14.4 ± 7.1 → 24.7 ± 0.2 N. [Table II][table2] |
| Deformable object under the pivot, 3 N setpoint | 15 per condition | Same pair | Flips 15/15 → 15/15. Press force 21.7 ± 3.0 → 4.0 ± 0.7 N. Bend **40.2 ± 2.8° → 17.8 ± 8.6°**. [Table III][table3] |
| Sink wiping, 15 N and 35 N setpoints | 60 rollouts without a setpoint, 30 per setpoint | Same pair | Plateau force 30.4 N → **15.3 N and 35.3 N**. Coverage 99.8% → 99.5% and 100.0%. [Table IV][table4] |

The first row checks that factoring costs nothing. In the disturbed condition neither the fixture nor the ground support is fixed, and the object starts 2 cm ahead of the support. FCT matches or beats VT in all four conditions, and both stay far above DIPCOM. With 18 unseen-object trials per policy, the 88.9% and 77.8% each carry a standard deviation of 19.2 points across seeds, so the table supports the absence of a loss more firmly than a gain. [Table I][table1]

### Same layer, same setpoint, different action

DIPCOM predicts an end-effector pose and a uniform diagonal stiffness that is constant in both datasets, so its contact force comes from the predicted positions. VT follows ACP with a reference pose, a virtual-target pose and a stiffness. To run them under the same execution layer, the authors read their pose offset as if it were a factored action. The direction of the offset becomes `d_f`, and stiffness times its length becomes `f_n`. The layer then writes the setpoint into that force and regulates it as it does for FCT. For the bare target wrench, the direction is `d_f` for FCT, the virtual-target offset for VT and the commanded minus the measured position for DIPCOM. The comparison fixes the setpoint, the integrator and the way the command is sent, and changes the action a policy was trained to output. [§IV][setup]

| Base policy with layer and target wrench | Box with 1 kg, 25 N | Fragile object, 3 N | Sink wiping, 15 N |
| --- | --- | --- | --- |
| DIPCOM | 23.9 ± 1.5 N, 4/15 flips | 3.1 ± 0.1 N, 0/15 flips | 15.1 N, 61.8% coverage |
| VT | 24.5 ± 0.3 N, 7/15 flips | 7.0 ± 1.6 N, 2/15 flips | 15.3 N, 90.1% coverage |
| FCT (FORTE) | 24.7 ± 0.2 N, **15/15 flips** | 4.0 ± 0.7 N, **15/15 flips** | 15.3 N, **99.5% coverage** |

On the loaded box all three policies press within 1.1 N of the requested 25 N, yet FCT, VT and DIPCOM flip 15, 7 and 4 of 15 trials. DIPCOM was already weak without a setpoint, at 25.0% on trained objects, so the informative pair is FCT against VT, which reached 98.3% and 86.7% there. FORTE leads VT by 53.3 percentage points (my calculation) although both deliver the force they were asked for. The authors' explanation is that the VT offset holds force and motion together, so setting the force disturbs the pivoting motion. Wiping gives the same ordering on a continuous scale. All three hold the plateau within 0.3 N of 15 N, and FCT, VT and DIPCOM wipe 99.5%, 90.1% and 61.8% of the ink. Because the ink comes off at both demonstrated forces, coverage here drops only when the sweep stops reaching the marks. [Table II][table2] · [Table IV][table4] · [§V][discussion]

Two details narrow that reading. When the layer applies its command as a pose offset, VT flips the loaded box in 12 of 15 trials and FCT in 14, a gap of two trials. Most of the separation in this scenario therefore appears in the target-wrench mode (my reading). The paper also defines each baseline by its action without saying whether the three share the same encoder and denoiser. [Table II][table2]

### How the 25 N is applied

| How 25 N reaches the FCT policy | Force feedback | Press force | Flips of 15 |
| --- | --- | --- | --- |
| No setpoint | No | 14.4 ± 7.1 N | 0 |
| Target wrench alone | No | 22.5 ± 0.3 N | 0 |
| Inpainting alone, executed as a pose offset | No | 20.1 ± 0.5 N | 15 |
| Layer with a pose offset | Yes | 24.1 ± 0.7 N | 14 |
| Layer with a target wrench (FORTE) | Yes | 24.7 ± 0.2 N | **15** |

The two rows with feedback land within 0.9 N of the setpoint, and the two setpoint rows without it stop 2.5 N and 4.9 N short (my calculation). That supports the claim about accuracy. Success is less tidy. Inpainting alone flips every trial at 20.1 N, while the bare wrench at 22.5 N flips none, so the mean press force does not decide the flip by itself. The paper reports both rows without explaining the difference, and the authors conclude that the layer makes the press accurate but does not raise the success rate over inpainting. [Table II][table2] · [§V][discussion]

### A cue the policies ignored and a peak the layer missed

The wiping data were built with two strategies of 50 episodes each. Black marks were wiped firmly at about 31.1 N and colourful marks lightly at 10.1 N, and the marker colour is visible in the observation. No trained policy followed the cue. Without a setpoint they pressed between 23.7 and 36.3 N on both scenes, and the colour changed the force of a checkpoint by at most 1.1 N. FORTE held 15.3 N on the black scene under the light setpoint and 35.4 N on the colourful scene under the firm one, two pairings the demonstrations never contain. Inside the plateau its force varied by 0.5 N within a rollout, against 2.8 N and 6.3 N in the light and firm demonstrations. [§IV-B][wiping] · [Table IV and §V][table4]

{% assign wiping = page.figures[2] %}{% include paper-figure.html figure=wiping lang="en" %}

The cost of an entangled action is clearest without the layer. With a 15 N target wrench, VT held 15.4 N but wiped only 54.1%, and its sponge travelled 0.11 m in contact against 0.25 m for FCT, which wiped 97.1%. At 35 N, close to the 36.3 N that VT applies by itself, the same VT condition wiped 97.7%. DIPCOM with a bare wrench overshot both setpoints, and the 70 N limit aborted 33 of its 60 rollouts. [§IV-B][wiping] · [Table IV][table4]

Three details qualify the fragile-object row. Without the layer the press overshot the 3 N setpoint, to 6.9 N with the bare wrench and to 6.4 N with inpainting, against 4.0 N under FORTE. The authors add that the FCT conditions do not differ in bend beyond the spread over seeds, so bend cannot rank the ways of applying 3 N. And neither baseline could press lightly and still flip reliably. VT flipped at most 5 of 15 under any setpoint option, with most failures timing out before the object pivoted, and DIPCOM with the layer held 3.0 N but never flipped. What remains even for FORTE is visible in the force trace of Fig. 1. In single trials VT peaks at 44.9 N, and FORTE with its 3 N setpoint still peaks at 15.0 N. [Table III][table3] · [Fig. 1][fig1]

{% assign fragile = page.figures[3] %}{% include paper-figure.html figure=fragile lang="en" %}

## Further Analysis

FORTE targets a gap that training alone does not close. A policy that reproduces every demonstrated strategy still chooses the force, and in these experiments it did not even follow a visible cue. The paper makes force a quantity the user sets at deployment and then checks it against the sensor.

The design to borrow has two parts. Relabel the demonstrations so that force is one scalar in newtons along a predicted direction and everything else is motion, then close an integral loop on the measured force outside the network. Because the policy is trained without the setpoint, one checkpoint served both 3 N and 25 N. That is a different interface from [WrenchVLA, where the instruction selects 5, 15 or 30 N and the policy commands the wrench itself](/paper/p/2612.12116/).

**Limitation (authors).** The layer regulates the press but not its transient peaks. Under FORTE at 3 N the force still peaks at 12.8 N on average, which the authors say may cause the remaining bend. The setpoints were chosen by hand from the press of the base policies. Ink is cleared at both 15 N and 35 N, and a viscous residue or a sanding task, where the outcome itself depends on the force, was not evaluated. [§V][limits] · [§V, next page][limits2]

**Limitation (my reading).** The claim that the motion is preserved is inferred from outcomes. For box flipping the paper reports flips, press force and bend but no tool path, and the one direct motion measurement is the sponge travel of 0.11 m against 0.25 m in a single wiping condition. The reversal between inpainting alone and the bare wrench also stays unexplained. Each force condition has 15 trials on one arm, and the experiments regulate one force along one direction while the torque channel is carried but never commanded. [Table II][table2] · [§III-A][fct]

**Proposed check.** On the loaded box, record the tool path and the force along `d_f` for the bare wrench, inpainting alone and FORTE with the same checkpoints and seeds. Comparing the paths up to the moment the box starts to tilt would show whether inpainting succeeds at 20.1 N because the motion channels changed too, and whether the bare wrench stalls at 22.5 N on the same path that FORTE follows.

### Related Papers

- [ForceSteer learns the damping of an admittance loop whose target wrench comes from a VLA or is set to zero](/paper/p/2612.37085/)
- [FORCA has a coding agent write the wiping force loop that reads a wrist wrench at 100 Hz](/paper/p/2610.31841/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 같은 접촉 작업의 시연에도 여러 세기의 힘이 섞여 있고, 그 시연으로 학습한 diffusion policy는 힘을 스스로 정한다. Virtual target을 쓰는 action에서는 두 pose 사이의 offset이 힘과 움직임을 함께 담고 있어 힘을 바꾸면 경로도 달라진다.
- **기여.** FORTE는 학습을 마친 policy를 실행할 때 사용자가 접촉력을 N 단위로 지정하게 한다. 시연 범위를 벗어난 값도 지정할 수 있고, 실물 UR3e에서 측정한 힘을 그 값에 맞춘다.
- **Novelty.** Factored Contact Targets(FCT)는 action을 nominal pose, 접촉 방향, N 단위의 힘, stiffness로 나눈다. 20 Hz로 도는 결정론적 execution layer가 force channel을 setpoint로 덮어쓰고, 손목에서 측정한 힘의 오차를 적분해 명령을 보정한다.
- **검증.** 상자에 1 kg을 싣자 FCT policy만으로는 15회 중 한 번도 뒤집지 못했고, setpoint 25 N을 주자 15회 모두 뒤집었다. 같은 25 N을 feedback 없이 target wrench로 보내면 0/15, virtual target baseline에 같은 layer를 적용하면 7/15였다.
- **한계.** 로봇 팔 한 대와 두 task에서 힘 조건마다 15회씩 시험했고 setpoint는 사람이 골랐다. Layer는 평균 press force를 맞추지만 setpoint가 3 N일 때도 힘의 peak는 평균 12.8 N이었다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

상자 하나가 탁자 위의 fixture에 기대어 있다. 로봇은 한 점으로만 닿은 채 상자를 밀어 fixture에 대고 돌려 세워야 한다. Policy는 물체 다섯 개로 수집한 원격 조작 시연 300 episode로 이 동작을 배웠다. 이번에는 상자에 1 kg을 실었는데 시연에서 다룬 어떤 무게보다 무겁고, 사용자는 25 N으로 누르라고 지정한다. 아래에서는 이 25 N이 시연 기록에서 출발해 손목 센서에 이르기까지 거치는 단계를 차례로 따라간다. [§IV-A][box] · [Fig. 5][fig5]

### Action의 어디에 힘이 들어 있는가

팔은 Cartesian compliance controller로 움직인다. 이 controller는 stiffness 행렬을 거쳐 end effector를 virtual target pose 쪽으로 당기므로, 접촉 wrench는 target과 도구 사이의 offset에 stiffness를 곱한 값 `[f; τ] = K · e(x_v, x)`가 된다. 그래서 policy는 virtual target을 표면 너머에 두는 것만으로 힘을 요청할 수 있다. Adaptive Compliance Policy(ACP)가 이 방식이며 reference pose, virtual target pose, stiffness를 예측한다. Offset과 stiffness에서 힘을 N 단위로 되읽을 수는 있다. 그러나 같은 힘을 내는 offset과 stiffness의 조합이 여럿이고, offset은 시연한 움직임까지 담아야 한다. 새 힘에 맞춰 offset을 늘리거나 줄이면 경로도 함께 움직인다. 힘 센서 없이 같은 양을 다룬 연구로는 [compliant arm이 도달하는 위치보다 얼마나 더 멀리 명령할지를 별도의 관절 위치 residual로 학습하는 ExTra](/paper/p/2612.24864/)가 있다. [§III-A][fct]

FCT는 같은 virtual target을 나타내되 힘을 별도의 숫자로 꺼내 둔다. Action의 각 step은 아래 channel로 이루어지며 모두 robot base frame에서 표현한다.

| Channel | 값의 개수 | 의미 |
| --- | --- | --- |
| Nominal position `p_n`, nominal orientation `r_n` | 3 + 6 | 도구가 있어야 할 자리. 위치는 m, 자세는 연속 6D rotation으로 적는다. 움직임은 여기에 담긴다. |
| 접촉 방향 `d_f`, 토크 축 `d_τ` | 3 + 3 | 접촉 중에는 단위 벡터, 자유 공간에서는 영벡터다. |
| 힘 `f_n`, 토크 `τ_n` | 1 + 1 | `d_f` 방향의 부호 있는 힘(N). 토크 channel은 특성 길이 1 m를 기준으로 한 등가 힘으로 적는다. |
| Stiffness `k` | 1 | `d_f` 방향의 병진 stiffness(N/m). |

Step마다 숫자 18개다(필자의 계산). Controller에 줄 target은 `p_v = p_n + (f_n / k) · d_f`로 다시 만들고, 회전도 `R_v = Exp((τ_n / k_τ) · d_τ) · R_n`, `k_τ = k · 1 m`로 같은 방식이다. 나머지 축의 stiffness는 500 N/m와 500 N·m/rad로 고정한다. 크기를 가늠해 보면 300 N/m에서 25 N은 virtual target을 nominal pose보다 약 8.3 cm 더 깊이 두는 것에 해당한다(필자의 계산, 아래 label 규칙의 가장 낮은 stiffness 기준). 실험에서 지정하고 조절한 것은 `f_n`뿐이다. 토크 channel은 target을 온전하게 나타내려고 action에 남겨 두었다. [Eqs. 2–4][fct]

### 원격 조작 기록을 N 단위 label로 바꾸기

시연은 GELLO 방식의 원격 조작 장치로 수집했고, 실행할 때와 같은 compliance controller를 500 N/m의 고정 stiffness로 구동했다. Episode마다 명령한 pose, 측정한 pose, wrench를 기록한다. Label의 stiffness는 ACP의 규칙을 따라 측정한 힘이 1 N 아래일 때 1000 N/m, 20 N 위일 때 300 N/m이며 그 사이에서는 선형으로 낮아진다. 기록할 때의 stiffness와 다르므로, 힘이 1 N을 넘는 구간에서는 먼저 기록된 명령을 label stiffness에서 측정된 힘 `F`를 내는 virtual target `p_v = p_cmd + F · (1/k − 1/k₀)`로 옮긴다. [§III-B][labels]

그다음 측정한 위치에서 이 target까지의 offset을 둘로 나눈다. 접촉 중에는 측정한 힘의 방향이 `d_f`가 되고 힘 label은 `f_n = k · (p_v − p) · d_f`다. 남은 변위는 `d_f`에 수직이며 nominal pose `p_n = p_v − (f_n / k) · d_f`에 넣는다. 접촉이 없으면 방향과 힘을 0으로 두고 변위 전체를 움직임으로 본다. 이렇게 만든 label로 target을 다시 조립하면 원래 값이 정확히 나오므로, label을 바꾸는 과정에서 시연한 움직임과 힘은 달라지지 않는다. Label이 `d_f` 방향의 측정 힘과 같아지는 것은 원격 조작 때의 spring이 정적 변형량만큼만 늘어나 있을 때뿐이고, 그렇지 않으면 거기서 벗어난 양에 `k`를 곱한 만큼 차이가 난다. 그래서 논문은 label `f_n`, 측정한 힘 `f̂_n`, 사용자의 setpoint `f⋆`를 서로 다른 양으로 구분한다. [Eq. 5][labels]

### Policy가 배우는 것

Policy는 step마다 손목 카메라의 RGB 영상, end effector의 pose와 twist, 6축 wrench를 최근 두 step만큼 관측한다. 영상은 OpenAI CLIP weight로 초기화한 ViT-B/32가 encoding하며 policy와 함께 fine-tuning한다. Wrench와 proprioceptive state는 영상 feature에 이어 붙인다. EDM 방식으로 학습한 Diffusion Transformer가 24 step 길이의 FCT chunk를 denoising한다. 실행할 때는 probability-flow ODE를 Karras schedule(σ = 10에서 0.002까지)에 따라 결정론적 Euler step 20번으로 적분하고, weight의 exponential moving average를 쓴다. Chunk마다 20 step을 실행하는데 20 Hz에서 1초 분량이다(필자의 계산). 다 쓰기 전에 background thread가 다음 chunk를 만든다. Network는 setpoint를 입력받지 않고 학습한다. 논문에는 optimizer 설정과 학습 길이가 없고 공개한 code도 없다. [§III-C][policy] · [Sampler 설정][sampler]

### 25 N을 지정했을 때의 control 한 주기

1. **Sampling.** Policy가 chunk를 내놓는다. 접촉하려는 step에는 접촉 방향, 힘, stiffness가 들어 있다. 1 kg을 실은 상자에서 policy만 쓰면 14.4 ± 7.1 N으로 누르다가 상자가 반쯤 기운 채 접촉을 잃고, 15회 중 한 번도 뒤집지 못한다. [Table II][table2]
2. **덮어쓰기.** Execution layer는 policy가 접촉하려는 step마다 sampling된 힘을 상수 25 N으로 바꾼다. Nominal pose, 방향, stiffness는 그대로 통과한다. [§III-E][exec2]
3. **경로 다듬기.** Nominal waypoint는 natural frequency가 25 rad/s인 critically damped 2차 filter와 velocity feedforward로 추종한다. 다음 chunk가 와도 filter의 state를 유지하므로 경계에서 위치와 속도가 이어진다. 접촉 중에 멈추면 그 순간이 힘의 transient로 나타나므로 로봇은 chunk 사이에서 멈추지 않는다. [Eq. 7][exec]
4. **측정.** Layer는 손목에서 측정한 힘을 filter를 거친 접촉 방향에 사영한다. `f̂_n = s · (F · d_f)`이고 `s`는 부호를 정한다.
5. **적분.** `u ← u + Δt · k_f · (f⋆ − f̂_n)`, `f_cmd = sat(f⋆ + u)`이며 `k_f = 5 s⁻¹`다. 설명을 위해 센서 값이 22 N이라고 하면, 오차 3 N 때문에 20 Hz의 한 step에서 명령이 0.75 N 커진다(필자의 계산). [Eq. 8][exec]
6. **전송.** FORTE에서는 virtual target을 nominal pose 그대로 두고 `f_cmd · d_f`를 target wrench로 500 Hz의 FDCC compliance controller에 보낸다. 다른 방법은 pose offset을 유지하는 것으로, `f_cmd`가 `f_n` 자리에 들어가 target을 `f_cmd / k`만큼 옮긴다. [§III-E][exec]
7. **Gate.** 접촉력이 2.0 N을 넘으면 조절을 시작하고 1.2 N 아래로 내려가면 멈춘다. 자유 공간의 움직임은 open loop로 두고, 적분값과 명령은 크기와 변화율을 제한한다. 이와 별개로 실험 환경은 힘이 70 N 또는 토크가 10 N·m를 넘으면 rollout을 중단한다. [§III-E][exec2] · [§IV][setup]

{% assign heavy = page.figures[1] %}{% include paper-figure.html figure=heavy lang="ko" %}

적분기가 있어야 써넣은 25 N이 측정되는 25 N이 된다. 저자들은 환경의 stiffness가 `k_e`인 quasi-static 접촉과, 바깥 loop보다 훨씬 빠른 안쪽 loop를 가정한다. 그러면 측정되는 힘은 명령에 gain `γ = k_e / (k + k_e)`로 반응하고, 바깥 loop는 time constant가 `1 / (γ · k_f)`인 1차 시스템이 되며, nominal pose가 표면에서 얼마나 떨어져 있든 정상 상태에서 `f̂_n = f⋆`다. 표면이 `k`보다 훨씬 단단하면 time constant는 0.2초다. 표면이 controller의 spring과 똑같이 단단하다면 γ는 0.5, time constant는 0.4초가 된다(필자의 계산). 저자들에 따르면 이 loop가 없을 때는 nominal pose가 표면에서 떨어진 거리를 알 수 없고 `k`도 추정값일 뿐이어서 실제 힘이 써넣은 값에서 벗어난다. 1 kg을 실은 상자에서 그 크기가 드러난다. 25 N을 feedback 없이 target wrench로만 보내면 22.5 ± 0.3 N으로 눌렀고 한 번도 뒤집지 못했다. FORTE는 24.7 ± 0.2 N으로 눌러 15회 모두 뒤집었다. [§III-E][exec2] · [Table II][table2]

Setpoint를 써넣는 방법은 하나 더 있다. Sampling 도중에 넣는 inpainting이다. Solver가 한 step 나아갈 때마다 noise가 섞인 chunk의 force channel을 setpoint에 현재 수준의 noise를 더한 값 `f⋆ + σ · ε`로 바꾸며 noise는 매번 새로 뽑는다. 모델이 추정한 깨끗한 힘이 5 N을 넘는 step만 고정하므로(깨지기 쉬운 물체에서는 3 N) 자유 공간의 step은 모델에 맡겨진다. 다른 channel은 denoiser를 통해서만 고정된 힘에 반응하며, 저자들은 이 channel들이 setpoint와 일관되게 나온다는 보장이 없다고 밝힌다. Inpainting만 쓸 때는 feedback 없이 pose offset으로 실행한다. [§III-D][setpoint]

## 검증 결과

모든 실험은 손목에 force/torque 센서를 단 실물 UR3e 한 대에서, 저자들이 직접 구성한 두 task로 진행했다. 방법마다 seed 세 개를 학습했다. 상자 뒤집기에서 힘 setpoint를 준 조건은 seed당 5회씩 15회, 닦기 조건은 setpoint마다 30 rollout을 실행했다. 힘은 해당 조건의 모든 rollout에 대한 평균과 표준편차이고, Table I의 success rate와 휜 각도는 세 seed에 대한 평균과 표준편차다. [§IV][setup]

세 가지 측정값이 반복해서 나온다. Press force는 press 구간의 평균 힘이며, press 구간은 힘의 크기가 그 rollout의 90번째 백분위 값의 절반을 넘는 가장 긴 연속 구간이다. 휜 각도는 뒤집기에 성공한 시도에서 사람이 표시한 최대 각도이고 0°는 변형이 없다는 뜻이다. 닦기의 coverage는 정렬한 전후 사진에서 구한 지워진 비율이고, plateau force는 접촉 구간의 가운데 30–70%에서 측정한 힘의 평균이다. [§IV-A][boxres] · [§IV-B][wiping]

| 실물 UR3e, 저자 자체 task | 시도 수 | 비교 | 결과 |
| --- | --- | --- | --- |
| Setpoint 없는 상자 뒤집기 | Policy마다 학습한 물체 60회, 고정하지 않은 fixture 30회, disturbed 조건 30회, 처음 보는 물체 18회 | DIPCOM / VT / FCT | Success rate는 학습한 물체 25.0 / 86.7 / **98.3%**, 고정하지 않은 fixture 20.0 / 93.3 / **100.0%**, disturbed 조건 36.7 / 76.7 / **86.7%**, 처음 보는 물체 16.7 / 77.8 / **88.9%**. [Table I][table1] |
| 1 kg을 실은 상자, setpoint 25 N | 조건마다 15회 | FCT policy 단독과 같은 checkpoint에 FORTE를 적용한 경우 | 뒤집기 **0/15 → 15/15**. Press force 14.4 ± 7.1 → 24.7 ± 0.2 N. [Table II][table2] |
| Pivot 아래에 변형되는 물체를 둔 조건, setpoint 3 N | 조건마다 15회 | 위와 같은 쌍 | 뒤집기 15/15 → 15/15. Press force 21.7 ± 3.0 → 4.0 ± 0.7 N. 휜 각도 **40.2 ± 2.8° → 17.8 ± 8.6°**. [Table III][table3] |
| 싱크 닦기, setpoint 15 N과 35 N | Setpoint 없이 60 rollout, setpoint마다 30 rollout | 위와 같은 쌍 | Plateau force 30.4 N → **15.3 N과 35.3 N**. Coverage 99.8% → 99.5%와 100.0%. [Table IV][table4] |

첫 행은 action을 나눠도 성능을 잃지 않는지 확인한다. Disturbed 조건에서는 fixture와 바닥 지지대를 모두 고정하지 않았고 물체를 지지대보다 2 cm 앞에 두고 시작한다. FCT는 네 조건 모두에서 VT와 같거나 더 높고, 둘 다 DIPCOM보다 훨씬 높다. 처음 보는 물체는 policy마다 18회뿐이고 88.9%와 77.8% 모두 seed 간 표준편차가 19.2%p다. 따라서 이 표는 성능이 올랐다는 주장보다 떨어지지 않았다는 주장을 더 확실하게 뒷받침한다. [Table I][table1]

### 같은 layer, 같은 setpoint, 다른 action

DIPCOM은 end effector의 pose와 균일한 대각 stiffness를 예측하는데, 두 dataset 모두에서 stiffness가 일정해서 접촉력은 예측한 위치에서만 나온다. VT는 ACP처럼 reference pose, virtual target pose, stiffness를 예측한다. 두 baseline에 같은 execution layer를 적용하려고 저자들은 pose offset을 factored action처럼 읽는다. Offset의 방향이 `d_f`가 되고 stiffness에 offset의 길이를 곱한 값이 `f_n`이 된다. Layer는 FCT에서와 같이 이 힘에 setpoint를 써넣고 조절한다. Feedback 없이 target wrench만 보낼 때 wrench의 방향은 FCT에서는 `d_f`, VT에서는 virtual target offset, DIPCOM에서는 명령한 위치에서 측정한 위치를 뺀 방향이다. 이 비교에서는 setpoint, 적분기, 명령을 보내는 방식이 같고 policy가 출력하도록 학습한 action만 다르다. [§IV][setup]

| Layer와 target wrench를 적용한 base policy | 1 kg 상자, 25 N | 깨지기 쉬운 물체, 3 N | 싱크 닦기, 15 N |
| --- | --- | --- | --- |
| DIPCOM | 23.9 ± 1.5 N, 뒤집기 4/15 | 3.1 ± 0.1 N, 뒤집기 0/15 | 15.1 N, coverage 61.8% |
| VT | 24.5 ± 0.3 N, 뒤집기 7/15 | 7.0 ± 1.6 N, 뒤집기 2/15 | 15.3 N, coverage 90.1% |
| FCT (FORTE) | 24.7 ± 0.2 N, **뒤집기 15/15** | 4.0 ± 0.7 N, **뒤집기 15/15** | 15.3 N, **coverage 99.5%** |

1 kg을 실은 상자에서 세 policy 모두 지정한 25 N과 1.1 N 이내로 눌렀는데 15회 중 뒤집은 횟수는 FCT 15회, VT 7회, DIPCOM 4회로 갈렸다. DIPCOM은 setpoint가 없을 때도 학습한 물체에서 25.0%로 이미 낮았으므로, 의미 있는 비교는 같은 조건에서 98.3%와 86.7%였던 FCT와 VT 사이다. 둘 다 요청받은 힘을 냈는데도 FORTE가 VT보다 53.3%p 높다(필자의 계산). 저자들의 설명은 VT의 offset이 힘과 움직임을 함께 담고 있어 힘을 정하면 상자를 세우는 움직임도 흐트러진다는 것이다. 닦기에서는 연속적인 척도로 같은 순서가 나온다. 세 policy 모두 plateau를 15 N에서 0.3 N 이내로 유지했고 잉크는 FCT 99.5%, VT 90.1%, DIPCOM 61.8%가 지워졌다. 잉크는 시연한 두 힘 모두에서 지워지므로 여기서 coverage는 쓸어내는 움직임이 자국에 닿지 못할 때만 떨어진다. [Table II][table2] · [Table IV][table4] · [§V][discussion]

이 해석의 범위를 좁히는 점이 둘 있다. Layer가 명령을 pose offset으로 적용하면 1 kg 상자에서 VT는 15회 중 12회, FCT는 14회를 뒤집어 두 번 차이에 그친다. 이 scenario의 격차는 대부분 target wrench로 보낼 때 나타난다(필자의 판단). 또한 논문은 baseline을 action으로만 정의하며 세 policy가 같은 encoder와 denoiser를 쓰는지는 밝히지 않았다. [Table II][table2]

### 25 N을 적용하는 방식

| FCT policy에 25 N을 적용하는 방식 | 힘 feedback | Press force | 15회 중 뒤집기 |
| --- | --- | --- | --- |
| Setpoint 없음 | 없음 | 14.4 ± 7.1 N | 0 |
| Target wrench만 | 없음 | 22.5 ± 0.3 N | 0 |
| Inpainting만, pose offset으로 실행 | 없음 | 20.1 ± 0.5 N | 15 |
| Layer와 pose offset | 있음 | 24.1 ± 0.7 N | 14 |
| Layer와 target wrench (FORTE) | 있음 | 24.7 ± 0.2 N | **15** |

Feedback이 있는 두 행은 setpoint에서 0.9 N 이내이고, setpoint를 주었지만 feedback이 없는 두 행은 2.5 N과 4.9 N 모자란다(필자의 계산). 힘의 정확도에 관한 주장은 이 결과가 뒷받침한다. 성공 여부는 그만큼 깔끔하지 않다. Inpainting만 쓰면 20.1 N으로 눌러 모두 뒤집었는데, target wrench만 보내면 22.5 N으로 누르고도 한 번도 뒤집지 못했다. 평균 press force만으로는 뒤집기 성공 여부가 정해지지 않는다는 뜻이다. 논문은 두 행을 모두 보고하지만 차이의 원인은 설명하지 않으며, 저자들도 layer가 누르는 힘을 정확하게 만들 뿐 inpainting보다 success rate를 높이지는 않는다고 정리한다. [Table II][table2] · [§V][discussion]

### Policy가 따르지 않은 단서와 layer가 잡지 못한 peak

닦기 시연은 두 가지 전략으로 50 episode씩 수집했다. 검은 자국은 약 31.1 N으로 세게, 색깔 자국은 10.1 N으로 약하게 닦았고 자국의 색은 관측에 보인다. 학습한 policy 가운데 이 단서를 따른 것은 없었다. Setpoint가 없을 때 두 장면 모두에서 23.7–36.3 N으로 눌렀고, 자국의 색에 따른 checkpoint별 힘의 차이는 최대 1.1 N이었다. FORTE는 검은 자국 장면에 약한 setpoint를 주면 15.3 N, 색깔 자국 장면에 센 setpoint를 주면 35.4 N을 유지했다. 둘 다 시연에는 없는 조합이다. Plateau 안에서 힘의 흔들림은 rollout 내 표준편차로 0.5 N이었고, 약하게 닦은 시연과 세게 닦은 시연에서는 2.8 N과 6.3 N이었다. [§IV-B][wiping] · [Table IV와 §V][table4]

{% assign wiping = page.figures[2] %}{% include paper-figure.html figure=wiping lang="ko" %}

힘과 움직임이 얽힌 action의 대가는 layer가 없을 때 가장 뚜렷하다. 15 N을 target wrench로 보내면 VT는 15.4 N을 유지했지만 54.1%만 닦았다. 접촉한 채 스펀지가 이동한 거리는 VT가 0.11 m, FCT가 0.25 m였고 FCT는 97.1%를 닦았다. VT가 스스로 내는 36.3 N에 가까운 35 N에서는 같은 VT 조건도 97.7%를 닦았다. DIPCOM은 target wrench만 보내면 두 setpoint를 모두 넘겼고, 70 N 제한에 걸려 60 rollout 중 33개가 중단됐다. [§IV-B][wiping] · [Table IV][table4]

깨지기 쉬운 물체의 행에는 덧붙일 점이 셋 있다. Layer가 없으면 press force가 target wrench에서 6.9 N, inpainting에서 6.4 N으로 setpoint 3 N을 넘겼고, FORTE에서는 4.0 N이었다. 저자들은 FCT 조건들 사이의 휜 각도 차이가 seed 간 편차를 넘지 않는다고 덧붙인다. 따라서 휜 각도로는 3 N을 적용하는 방식들의 우열을 가릴 수 없다. 그리고 두 baseline은 약하게 누르면서 안정적으로 뒤집지는 못했다. VT는 어떤 setpoint 방식에서도 15회 중 5회 넘게 뒤집지 못했고 실패한 시도는 대부분 물체를 세우지 못한 채 시간이 다 됐다. DIPCOM은 layer를 쓰면 3.0 N을 유지했지만 한 번도 뒤집지 못했다. FORTE에도 남는 문제는 Fig. 1의 힘 기록에 보인다. 한 번씩의 시도에서 VT의 peak는 44.9 N이고, setpoint가 3 N인 FORTE도 peak는 15.0 N이다. [Table III][table3] · [Fig. 1][fig1]

{% assign fragile = page.figures[3] %}{% include paper-figure.html figure=fragile lang="ko" %}

## 추가 분석

FORTE가 겨냥한 것은 학습만으로는 풀리지 않는 문제다. 시연의 전략을 모두 재현하는 policy라도 어떤 힘을 쓸지는 policy가 정하며, 이 실험에서는 눈에 보이는 단서조차 따르지 않았다. 논문은 힘을 사용자가 실행할 때 정하는 값으로 만들고 그 값을 센서로 확인한다.

가져갈 설계는 두 가지다. 시연의 label을 바꿔 힘을 예측한 방향의 N 단위 scalar 하나로 두고 나머지를 모두 움직임으로 두는 것, 그리고 측정한 힘에 대한 적분 loop를 network 바깥에서 닫는 것이다. Policy는 setpoint 없이 학습하므로 checkpoint 하나로 3 N과 25 N을 모두 처리했다. [지시문이 5, 15, 30 N 가운데 하나를 고르고 policy가 wrench를 직접 명령하는 WrenchVLA](/paper/p/2612.12116/)와는 다른 방식의 interface다.

**한계(저자).** Layer는 누르는 힘을 조절하지만 transient peak는 조절하지 못한다. Setpoint가 3 N인 FORTE에서도 힘의 peak는 평균 12.8 N이었고, 저자들은 남은 휨의 원인이 이것일 수 있다고 본다. Setpoint는 base policy가 누르던 힘을 보고 사람이 골랐다. 잉크는 15 N과 35 N 모두에서 지워지며, 결과 자체가 힘에 따라 달라지는 끈적한 잔여물이나 sanding 작업은 평가하지 않았다. [§V][limits] · [§V, 다음 쪽][limits2]

**한계(필자의 판단).** 움직임이 보존된다는 주장은 결과에서 추론한 것이다. 상자 뒤집기에서 논문이 보고한 것은 뒤집은 횟수, press force, 휜 각도이고 도구의 경로는 없다. 움직임을 직접 잰 값은 닦기의 한 조건에서 스펀지가 이동한 0.11 m와 0.25 m뿐이다. Inpainting만 쓴 경우와 target wrench만 보낸 경우의 결과가 뒤바뀐 이유도 설명되지 않았다. 힘 조건마다 로봇 팔 한 대에서 15회씩이고, 실험은 한 방향의 힘 하나만 조절했으며 토크 channel은 action에 있을 뿐 한 번도 지정하지 않았다. [Table II][table2] · [§III-A][fct]

**확인 제안.** 1 kg을 실은 상자에서 같은 checkpoint와 seed로 target wrench만 보낸 경우, inpainting만 쓴 경우, FORTE의 도구 경로와 `d_f` 방향의 힘을 함께 기록한다. 상자가 기울기 시작하는 시점까지의 경로를 비교하면 inpainting이 20.1 N으로 성공한 것이 motion channel까지 바뀌었기 때문인지, target wrench만 보낸 경우가 22.5 N에서 멈춘 것이 FORTE와 같은 경로에서 일어난 일인지 알 수 있다.

### 관련 논문

- [ForceSteer는 target wrench를 VLA가 예측하거나 0으로 두는 admittance loop에서 damping을 학습한다](/paper/p/2612.37085/)
- [FORCA는 coding agent가 100 Hz 손목 wrench를 읽는 닦기용 힘 제어 loop를 작성한다](/paper/p/2610.31841/)

[box]: https://arxiv.org/pdf/2612.40440v1#page=5
[boxres]: https://arxiv.org/pdf/2612.40440v1#page=6
[fig1]: https://arxiv.org/pdf/2612.40440v1#page=1
[fig5]: https://arxiv.org/pdf/2612.40440v1#page=6
[fct]: https://arxiv.org/pdf/2612.40440v1#page=3
[labels]: https://arxiv.org/pdf/2612.40440v1#page=3
[policy]: https://arxiv.org/pdf/2612.40440v1#page=3
[sampler]: https://arxiv.org/pdf/2612.40440v1#page=4
[setpoint]: https://arxiv.org/pdf/2612.40440v1#page=4
[exec]: https://arxiv.org/pdf/2612.40440v1#page=4
[exec2]: https://arxiv.org/pdf/2612.40440v1#page=5
[setup]: https://arxiv.org/pdf/2612.40440v1#page=5
[table1]: https://arxiv.org/pdf/2612.40440v1#page=5
[table2]: https://arxiv.org/pdf/2612.40440v1#page=5
[table3]: https://arxiv.org/pdf/2612.40440v1#page=6
[table4]: https://arxiv.org/pdf/2612.40440v1#page=7
[wiping]: https://arxiv.org/pdf/2612.40440v1#page=6
[discussion]: https://arxiv.org/pdf/2612.40440v1#page=7
[limits]: https://arxiv.org/pdf/2612.40440v1#page=7
[limits2]: https://arxiv.org/pdf/2612.40440v1#page=8
