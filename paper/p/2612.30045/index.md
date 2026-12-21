---
layout: paper-brief
nav_exclude: true
section: paper
title: "TacFRS: Plug-in Flow Reversal for High-Frequency Tactile Revision of VLA Models"
description: "TacFRS revises a frozen VLA’s plan at 30 Hz using touch. On Insert Tube, π₀.₅ succeeded in 18 of 20 trials with a dedicated decoder and 13 with a shared one."
paper_id: "arxiv:2612.30045"
permalink: /paper/p/2612.30045/
comment_id: paper-2612.30045
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Chaoyi Liu", "Kaiyue Chen", "Junlai Li", "Rongxuan Zhang", "Tianjian Xu", "Qin Huang", "Hao Su", "Rui Chen", "Jing Xu"]
affiliations: ["Tsinghua University", "Xi’an Jiaotong-Liverpool University", "Shanghai Jiao Tong University", "Sudo AI", "Huazhong University of Science and Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.30045v1
aliases: ["TacFRS", "Tactile Flow Reversal Steering", "SmolVLA", "Tactile Revision"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.30045v1
summary: "TacFRS reuses one plan from a frozen VLA while touch updates the next command at 30 Hz. Across four real tasks, π₀.₅ averaged 53.75% success alone, 67.50% with a separate decoder for each task and 55.00% with one shared decoder."
summary_ko: "TacFRS는 동결한 VLA의 계획을 재사용하면서 촉각을 반영해 초당 30회씩 명령을 고친다. 실물 네 과제에서 π₀.₅의 평균 success rate는 기본 53.75%, 과제별 decoder를 붙이면 67.50%, 공용 decoder를 붙이면 55.00%였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, artifact.policy, artifact.controller, artifact.training-recipe, goal.control-responsiveness, goal.success-improvement]
featured_tags: [family.vla, mechanism.flow-matching, system.reactive-policy, modality.touch, metric.real-robot-success-rate]
conditions:
  - label: "π₀.₅ with task-specific TacFRS · Pick Two Tubes and Make Bread · 13/20 and 7/20"
    source: "Fig. 2, §§4–5, Tables 1, 4–5, 10, 13–14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, system.reactive-policy, system.hierarchical-policy, adapt.module-addition, adapt.input-extension, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, acceleration.caching, backbone.transformer, backbone.rnn, backbone.mlp, fusion.concatenation, objective.velocity-prediction, objective.reconstruction, learning.imitation-learning, traincoverage.single-task-training, evalenv.real-robot, armcount.bimanual, modality.proprioception, modality.language, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, object.deformable-object, scenario.tabletop, scenario.multi-stage, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.controller-feedback, use.policy-input, stage.training-and-inference]
      - [modality.touch, origin.derived, use.training-target, stage.training-only]
  - label: "π₀.₅ with task-specific TacFRS · Insert Tube and Press Toaster · 18/20 and 16/20"
    source: "Fig. 2, §§4–5, Table 1, Tables 6–7, Figs. 8, 12–13"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, adapt.input-extension, system.reactive-policy, mechanism.flow-matching, backbone.transformer, backbone.rnn, fusion.concatenation, objective.velocity-prediction, objective.reconstruction, traincoverage.single-task-training, evalenv.real-robot, armcount.single-arm, modality.language, modality.proprioception, action.cartesian-delta, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.insertion, object.sustained-contact, scenario.multi-stage, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.controller-feedback, use.policy-input, stage.training-and-inference]
      - [modality.touch, origin.derived, use.training-target, stage.training-only]
  - label: "SmolVLA with task-specific TacFRS · 8, 2, 8 and 15 successes in 20 trials each"
    source: "§§4–5, Tables 1, 4–7, 10, 13–14"
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, adapt.input-extension, system.reactive-policy, mechanism.flow-matching, backbone.transformer, backbone.rnn, fusion.concatenation, objective.velocity-prediction, objective.reconstruction, learning.imitation-learning, traincoverage.single-task-training, evalenv.real-robot, armcount.single-arm, armcount.bimanual, modality.language, modality.proprioception, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, task.insertion, scenario.multi-stage, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.policy-input, use.controller-feedback, stage.training-and-inference]
  - label: "Joint TacFRS · four frozen task-specific π₀.₅ policies and one decoder · 1,200 demonstrations"
    source: "§5.2.2, Table 2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, mechanism.flow-matching, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, evalenv.real-robot, armcount.single-arm, armcount.bimanual, modality.proprioception, modality.language, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, task.insertion, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.controller-feedback, use.policy-input, stage.training-and-inference]
  - label: "π₀.₅ alone · LoRA on language component and action expert for bimanual tasks · four-task mean 53.75%"
    source: "Table 1, Appendix D.2, Tables 10 and 15"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, adapt.lora, evalenv.real-robot, armcount.single-arm, armcount.bimanual, modality.language, modality.proprioception, execution.action-chunking, ablation.vision-only, ablation.without-touch, task.grasping, task.insertion, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "SmolVLA alone · language LoRA and full action expert tuning for bimanual tasks · four-task mean 28.75%"
    source: "Table 1, Appendix D.2, Tables 10 and 15"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, adapt.lora, evalenv.real-robot, armcount.single-arm, armcount.bimanual, modality.language, modality.proprioception, execution.action-chunking, ablation.vision-only, ablation.without-touch, task.grasping, task.insertion, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Adapted VLA-Touch · frozen π₀.₅ and one-frame refinement · four-task mean 56.25%"
    source: "§5.1, Fig. 5, Tables 4–7, 12 and 15"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.dinov2, adapt.frozen-backbone, backbone.u-net, probe.matched-baseline, ablation.data-matched, evalenv.real-robot, armcount.single-arm, armcount.bimanual, modality.proprioception, execution.action-chunking, task.insertion, task.grasping, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.policy-input]
  - label: "DECO · tactile cross-attention at chunk generation · four-task mean 53.75%"
    source: "§5.2.1, Fig. 5, Tables 4–7, 11 and 15"
    tags: [methodrole.baseline, adapt.adapter-tuning, fusion.cross-attention, evalenv.real-robot, armcount.single-arm, armcount.bimanual, execution.action-chunking, task.insertion, task.grasping, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, signal.tactile-rgb, origin.measured, use.policy-input]
  - label: "RDP · markerless tactile features and asynchronous decoding · four-task mean 12.50%"
    source: "§§5.1–5.2.1, Fig. 5, Tables 4–7, 11 and 15"
    tags: [methodrole.baseline, modelname.rdp, mechanism.diffusion, backbone.u-net, backbone.rnn, objective.noise-prediction, evalenv.real-robot, armcount.single-arm, armcount.bimanual, execution.asynchronous-inference, execution.action-chunking, execution.closed-loop, task.insertion, task.grasping, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.touch, origin.derived, use.policy-input, use.controller-feedback]
  - label: "π₀.₅ on Insert Tube · mixed target and endpoint loss variants"
    source: "§5.2.4, Table 3 and Fig. 9"
    tags: [methodrole.ablation, modelname.pi0-5, mechanism.flow-matching, probe.controlled-ablation, evalenv.real-robot, armcount.single-arm, task.insertion, metric.success-rate]
    sensors:
      - [modality.touch, signal.tactile-rgb, origin.measured, use.policy-input]
  - label: "Proprioception alone conditions TR · Pick Two Tubes and Insert Tube"
    source: "§5.2.4, Tactile Information Ablation"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.without-touch, modality.proprioception, evalenv.real-robot, task.grasping, task.insertion, metric.success-rate]
  - label: "Random start and predicted actions as conditions · Insert Tube and Pick Two Tubes"
    source: "§5.2.4, Structured Noise Ablation"
    tags: [methodrole.ablation, modelname.pi0-5, probe.controlled-ablation, mechanism.flow-matching, evalenv.real-robot, task.insertion, task.grasping, metric.success-rate]
  - label: "Unconditional decoding of 9,637 validation chunks and observation swaps"
    source: "Appendix C.3–4, Table 9 and Fig. 15"
    tags: [protocol.offline-evaluation, probe.input-perturbation, objective.reconstruction, mechanism.flow-matching, split.episode-split, dataunit.trajectory, execution.action-chunking]
  - label: "Tactile image pretraining · joint next-image retrieval on bimanual UMI data"
    source: "Appendix E, Fig. 16 and Eqs. 25–26"
    tags: [methodrole.proposed-method, family.tactile-encoder, family.vision-encoder, trainstage.pretraining, backbone.cnn, backbone.rnn, learning.self-supervised-learning, objective.contrastive-learning, taskgen.retrieval, alignment.paired, datasource.real-world-data, armcount.bimanual, dataunit.trajectory, protocol.offline-evaluation]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.training-target, stage.training-only]
      - [modality.touch, signal.tactile-rgb, origin.measured, stage.training-only]
  - label: "RTX 5080 · ten inversions and 500 tactile revisions"
    source: "Appendix D.5, pp. 29–30"
    tags: [methodrole.proposed-method, acceleration.caching, inference.multi-step, metric.latency, metric.policy-frequency, metric.throughput]
figures:
  - image: /paper/p/2612.30045/images/architecture.webp
    alt:
      en: "The frozen VLA reverses its action chunk into Z. The tactile revision network decodes Z at successive robot steps."
      ko: "동결한 VLA가 action chunk를 역적분해 Z를 만들고 tactile revision network가 매 제어 시점에 Z를 다시 푼다."
    caption:
      en: "Follow Z₁ across the first interval in panel (c). Each TR call gets new touch and state, returns an entire sequence and sends one red action to the robot. Panel (b) expands a single call."
      ko: "(c)에서 첫 구간의 Z₁을 따라가자. TR은 매번 새로운 촉각과 상태를 받아 전체 sequence를 복원하고 빨간색 action 하나를 로봇에 보낸다. (b)는 이 호출 한 번을 펼친 그림이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.30045v1#page=4
  - image: /paper/p/2612.30045/images/insertion.webp
    alt:
      en: "Both tubes hit the rack. The upper sequence ends with the tube outside, while the lower sequence shows a pose adjustment and insertion."
      ko: "두 rollout에서 모두 튜브가 랙에 닿는다. 위쪽은 튜브가 랙 밖에 남고 아래쪽은 자세를 조정해 구멍에 넣는다."
    caption:
      en: "Read each rollout from left to right. Compare the third column after contact in the second. These images show the change in pose. The sensor feature responsible for it remains unknown."
      ko: "각 행을 왼쪽부터 읽는다. 두 번째 열에서 랙에 닿은 뒤 세 번째 열의 튜브 자세를 비교하면 된다. 어느 센서 특징이 이 변화를 일으켰는지는 사진으로 알 수 없다."
    locator: "Fig. 12 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.30045v1#page=21
  - image: /paper/p/2612.30045/images/losses.webp
    alt:
      en: "Insert Tube action errors against demonstrations on the left and changes from π₀.₅ on the right, split into three gate ranges."
      ko: "Insert Tube에서 gate 범위별로 시연과의 오차를 왼쪽에, π₀.₅ 출력과의 차이를 오른쪽에 그렸다."
    caption:
      en: "Find the solid blue bars for the full loss. In (b) the low-gate bar shows how closely the decoder follows π₀.₅. In (a) the high-gate bar measures agreement with demonstrations. Each panel uses a different reference."
      ko: "두 패널의 파란색 단색 막대가 전체 loss를 쓴 결과다. (b)의 low gate 막대는 π₀.₅를 얼마나 유지하는지, (a)의 high gate 막대는 시연에 얼마나 가까운지를 보여준다."
    locator: "Fig. 9 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.30045v1#page=10
---

## At a Glance

- **Problem.** A tube can hit the rim of a hole midway through the 50 commands a vision-language-action model (VLA) issues at once. The rest of the plan can keep pushing in the wrong direction.
- **Contribution.** TacFRS keeps the VLA frozen after task training and lets a small decoder use the latest tactile images and robot state before every command.
- **Novelty.** Running the VLA’s flow backward encodes the plan once. A tactile gate sets how much the decoder should imitate the expert during training, and an endpoint loss checks the motion it actually generates.
- **Evidence.** With task-specific decoders, mean success across four real tasks rose from 53.75% to 67.50% for π₀.₅ and from 28.75% to 41.25% for SmolVLA. Each policy had 20 trials per task.
- **Limitation.** Sharing one decoder across those four tasks left π₀.₅ at 55.00%. Transfer to a new task, robot or tactile sensor remains open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The moment the tube hits the rack

In Insert Tube the right gripper has to lift a tube out of one slot and place it in a different, designated slot. The experimenters translate and rotate the rack between trials. Both runs in Figure 12 show the tube touching the rack near the destination. The vision-only π₀.₅ keeps trying to insert a misaligned tube and leaves it outside the rack. With TacFRS, the gripper adjusts the tube’s pose after contact and seats it in the target slot. The evaluators require that last step. Touching the rim earns no insertion credit. [Appendix A](https://arxiv.org/pdf/2612.30045v1#page=17) · [Scoring](https://arxiv.org/pdf/2612.30045v1#page=18) · [Appendix B.4](https://arxiv.org/pdf/2612.30045v1#page=20)

{% assign insertion = page.figures[1] %}{% include paper-figure.html figure=insertion lang="en" %}

When could contact have changed a command? At 30 actions per second, a 50-step **action chunk** covers about 1.67 seconds. A VLA that sends the whole sequence to the controller could have chosen every insertion command before the tube touched anything. TacFRS gives the robot another opportunity roughly every 33 milliseconds, even as the VLA continues to plan at a nominal 0.6 Hz. The common low-level controller runs at 80 Hz. These three rates describe different operations. [§5.1](https://arxiv.org/pdf/2612.30045v1#page=6) · [Table 15](https://arxiv.org/pdf/2612.30045v1#page=29)

### What stays fixed for 50 steps

At the start of a chunk, the VLA takes wrist-camera images, the instruction and proprioception, the robot’s measurement of its own state. It draws Gaussian noise and integrates a learned velocity field from flow time zero to one to produce a sequence A. Flow time tracks the numerical generation of a sequence. Robot time advances as the robot executes it. The next computation happens before execution begins. [§3](https://arxiv.org/pdf/2612.30045v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.30045v1#page=5)

Keeping the observations and instruction fixed, the VLA starts at A and integrates the same field backward from one to zero with 15 SlerpFlow steps. This approximate reversal gives **structured noise Z**, an array with the same 50 rows and action dimension as A. An exact inverse of the exact forward flow would recover the original random draw. The finite computation here leaves information useful for reconstructing this particular action sequence. The authors test that distinction by training decoders on the two kinds of noise. [Appendix C.1–2](https://arxiv.org/pdf/2612.30045v1#page=22)

In [the original Flow Reversal Steering procedure](/paper/briefs/frs/), a rough motion supplied by a person or a vision-language model can go backward through the policy and then forward through that same policy. TacFRS inverts the VLA’s own plan and hands Z to a **separate, trained tactile revision network** (TR). This division lets the small network react to new contact without running the visual policy again. [§§1–2](https://arxiv.org/pdf/2612.30045v1#page=2)

### What changes before the next command

Suppose the tube touches the rim after command 17. The index is illustrative. Before command 18, TR reads the latest tactile history and robot state, decodes the same Z into a new 50-step sequence and sends only row 18. On the next tick it reads the sensors again and takes row 19 from another decoding. An adjustment on row 18 can change the next sensor reading. At the next chunk boundary the VLA sees the scene again and replaces Z. The images establish that the tube moved after contact, but they cannot identify which tactile feature caused that adjustment. [Fig. 2c](https://arxiv.org/pdf/2612.30045v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.30045v1#page=5) · [Fig. 12](https://arxiv.org/pdf/2612.30045v1#page=21)

Each sensor supplies a history of images. A frozen ResNet-18 maps them to normalized features. A gated recurrent unit (GRU) summarizes their time evolution separately for each stream. TR combines those summaries with a projection of the contact-free reference and an MLP encoding of the current robot state. A Transformer uses this condition to predict the velocity that carries Z toward revised actions. In the insertion trace, positions in meters come from accumulating commanded increments starting at the measured position of each chunk. The rotation plots use radians. The paper leaves the full per-coordinate convention and reference frame unspecified. [Fig. 8a](https://arxiv.org/pdf/2612.30045v1#page=9) · [Appendix D.3](https://arxiv.org/pdf/2612.30045v1#page=27)

The detailed settings in Tables 13–14 cover the **bimanual** runs. There Z has shape 50 × 20. Four streams of 224 × 224 images produce 512 features per image. SmolVLA uses five sampled frames per stream and π₀.₅ uses ten, both at a stride of three frames. A one-layer GRU has 256 hidden units, and the six-layer Transformer has width 256 and four attention heads. The paper separately describes masking the idle arm during single-arm tasks with the shared decoder. [Tables 13–14](https://arxiv.org/pdf/2612.30045v1#page=28) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

### Teaching the decoder when to follow the plan

Why teach the decoder to copy an imperfect policy at all? Two successful demonstrations can approach the same rack along slightly different paths. Requiring the expert path everywhere could move the gripper off a perfectly serviceable approach. Once the tube catches, the demonstrator’s change in pose may be valuable. TacFRS uses departure from a contact-free reading as a proxy for when to trust the demonstration more. A stable grip can also depart strongly from that reference, so the signal alone cannot tell how far to move. [§4.2](https://arxiv.org/pdf/2612.30045v1#page=5) · [Fig. 8b](https://arxiv.org/pdf/2612.30045v1#page=9)

The team first fine-tunes each base VLA without touch. In bimanual training both use LoRA in the language component. SmolVLA updates the full action expert, while π₀.₅ uses LoRA there as well. Separately, the team pretrains the tactile encoder on 1,019 bimanual UMI trajectories. Given a partly masked wrist image and three tactile frames per stream, the joint representation learns to retrieve the next unmasked wrist image using a contrastive loss. TR keeps the frozen ResNet-18 and learns its own GRU from scratch. The VLA also stays frozen as TR learns its history encoder, projections and velocity field. [Table 10](https://arxiv.org/pdf/2612.30045v1#page=26) · [Appendix E](https://arxiv.org/pdf/2612.30045v1#page=30)

For each arm, average one minus the cosine similarity between current and reference features over its sensors to get s. Set α = sigmoid((s − τ) / T) and form the target **Y = (1 − α) A + α D**, where D is the aligned demonstration chunk. For bimanual π₀.₅, τ is 0.65 and T is 0.15. At s = 0.65 the two sequences have equal weight. The other arm computes its own α, so the two hands can learn different blends within one joint action. The gate defines the training target. At deployment the network works from Z and its sensory inputs without an expert trajectory. [Eqs. 4–5](https://arxiv.org/pdf/2612.30045v1#page=5) · [Eq. 22](https://arxiv.org/pdf/2612.30045v1#page=28)

For **flow matching**, draw u uniformly between zero and one, feed the velocity network the point (1 − u) Z + u Y with u and the sensor condition, and regress its output toward Y − Z. Local velocity errors can accumulate as the decoder takes multiple steps. The **endpoint loss** measures mean squared error (MSE) between the final decoded chunk and Y. In the bimanual recipe, gradients pass through ten FireFlow steps, the arms get equal weight, and the endpoint term counts four times as much as the velocity term. The cached VLA actions and reverse states stay outside that gradient path. [Eq. 6](https://arxiv.org/pdf/2612.30045v1#page=5) · [Eq. 23](https://arxiv.org/pdf/2612.30045v1#page=29)

## Evidence

### Where the extra insertions came from

The authors used two seven-degree-of-freedom arms, markerless tactile imagers on the grippers and wrist cameras as the only visual input. For the four tasks below they collected 1,050, 1,507, 1,211 and 1,600 UMI demonstrations, respectively. Each dedicated TR used 300 demonstrations for its task. The team varied object poses and changed lighting and scene layouts from data collection. Each cell counts **full successes in 20 real trials** on the authors’ tasks. The mean weights the four tasks equally. [Figs. 3–4](https://arxiv.org/pdf/2612.30045v1#page=6) · [Fig. 5 and Table 1](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

| Policy | Pick Two Tubes | Make Bread | Insert Tube | Press Toaster | Mean |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀.₅ | 10 | 4 | 15 | 14 | 53.75% |
| π₀.₅ + dedicated TR | 13 | 7 | 18 | 16 | 67.50% |
| π₀.₅ + joint TR | 12 | 5 | 13 | 14 | 55.00% |
| SmolVLA | 6 | 1 | 4 | 12 | 28.75% |
| SmolVLA + dedicated TR | 8 | 2 | 8 | 15 | 41.25% |
| VLA-Touch (π₀.₅) | 12 | 6 | 13 | 14 | 56.25% |
| DECO | 11 | 6 | 12 | 14 | 53.75% |
| RDP | 3 | 0 | 1 | 6 | 12.50% |

For Insert Tube, read Table 6 as a count of trials still succeeding at each stage. The denominator stays at 20 even when a tube never reaches the destination. π₀.₅ grasped 20, lifted 19, brought 19 to the hole, aligned 16 and inserted 15. With a dedicated TR the counts were 20, 20, 20, 18 and 18. By alignment the gap was already two trials. Only one more trial separated the groups from alignment to insertion. Attributing the full 15 percentage point gain to recovery after hitting the rim would go beyond these counts and the two selected image sequences. [Tables 4–5 and scoring](https://arxiv.org/pdf/2612.30045v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.30045v1#page=19)

Make Bread shows how a good local result can disappear later. With the dedicated TR, π₀.₅ placed the bread in every trial. Only ten trials reached a secure grasp of the ketchup container, and seven completed the squeeze above the bread. The scoring rule accepts the motion even if no ketchup lands. In Pick Two Tubes, both tubes must still be held at the end. Press Toaster requires the component to go all the way down. [Appendix B.1](https://arxiv.org/pdf/2612.30045v1#page=18)

### Which part can be shared?

The dedicated decoders add 13.75 percentage points to the π₀.₅ mean and 12.50 points to SmolVLA. Table 2 asks a narrower question about π₀.₅. Each task kept its own frozen π₀.₅ and contributed the same 300 demonstrations to a shared decoder trained on 1,200 in total. The common 20-dimensional representation masks the unused arm’s actions and tactile inputs on single-arm tasks. One checkpoint then handles all four tasks. [§5.2.2](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

The shared decoder finished 13 of 20 insertions, compared with 18 for a dedicated decoder and 15 for π₀.₅ alone. Its 55.00% mean represents just one more completion across 80 trials than the base policies achieved. All four tasks were in training. This comparison tests sharing a decoder among known tasks and leaves open how much the common representation or competition between tasks contributed to the gap.

VLA-Touch offers a useful comparison because the authors matched the fine-tuned π₀.₅, the tactile encoder and the 300 demonstrations per task. Their implementation conditions a 1D U-Net on the latest frame, state and visual features and dispatches 50 actions together. It completed 13 insertions. DECO fuses touch during chunk generation and scored 12. RDP decodes individual actions asynchronously but lacks a comparably pretrained VLA and uses adapted tactile features. The timing and model differences make it hard to isolate the benefit of feedback frequency from these rankings. [§5.2.1](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 12](https://arxiv.org/pdf/2612.30045v1#page=27) · [Table 15](https://arxiv.org/pdf/2612.30045v1#page=29)

### Does the decoder change the right actions?

On real Insert Tube trials with π₀.₅, removing the endpoint loss cut success from 18/20 to 8/20. Training only on demonstration targets gave 10/20. Fixing the gate to its training mean gave 13/20. The fixed gate retains an average mixture while removing its dependence on the current reading. In the offline comparison below, the model trained with the full objective changed the base plan least at low gate values and came closest to the demonstration at high values. Following the demonstration most closely at low gate values would favor a different model. [Table 3 and Fig. 9](https://arxiv.org/pdf/2612.30045v1#page=10)

{% assign losses = page.figures[2] %}{% include paper-figure.html figure=losses lang="en" %}

On Press Toaster validation data at epoch 15, the high-gate group had a mean squared change of about 0.0145 from the base action. Its normalized error against demonstrations fell from 0.124 to 0.096. At low gate values both the change and error reduction were close to zero. In a separate physical ablation, a TR trained with only proprioception as its condition often left the arm stationary and scored zero on both Insert Tube and Pick Two Tubes. That collapse also affects ordinary movement, so it cannot measure the isolated value of a fresh tactile frame at the rim. [Fig. 7](https://arxiv.org/pdf/2612.30045v1#page=8) · [§5.2.4](https://arxiv.org/pdf/2612.30045v1#page=9)

What does reversal add? In an offline test, separate decoders received only the original random draw or only Z. On 9,637 chunks from eight validation episodes, normalized MSE against the VLA’s own actions was 0.034 with the original draw and 0.0024 with 15-step SlerpFlow. Predicting the training mean gave 0.035. The authors also used these validation episodes for checkpoint selection. Swapping the observation during inversion while holding the source action fixed changed Z, with larger shifts associated with greater reconstruction error. In real insertions, starting from fresh random noise and supplying the VLA actions as a condition gave 5/20. That intervention changes both the starting point and the way the plan enters TR. [Table 9](https://arxiv.org/pdf/2612.30045v1#page=24) · [Fig. 15](https://arxiv.org/pdf/2612.30045v1#page=25) · [§5.2.4](https://arxiv.org/pdf/2612.30045v1#page=10)

Finally, the 7.52-million-parameter TR averaged **29.76 Hz within chunks** across 500 updates on an RTX 5080. The reported revision time was 15.74 ± 26.25 ms per update. Reverse integration including preparation took 196.29 ± 1.46 ms once per chunk across ten chunks. The mean update rate leaves the frequency of missed 33 ms deadlines and the delay at chunk boundaries unresolved. [Appendix D.5](https://arxiv.org/pdf/2612.30045v1#page=29)

## Further Analysis

I would reuse the distinction between preserving a good approach and correcting contact by scoring the same command against both the base plan and the demonstration. The authors point out that the gate measures departure from a contact-free reference, which can persist through a stable grasp even when little correction is needed. [Fig. 8b](https://arxiv.org/pdf/2612.30045v1#page=9) · [§6](https://arxiv.org/pdf/2612.30045v1#page=10)

**Proposed check.** Keeping the trained decoder and update schedule fixed, compare live tactile history with history delayed by one tick from first rack contact onward, then record alignment and full insertion separately.

### Related Papers

- [TACT adjusts grip by interpolating between commands from different starting noise values](/paper/p/2612.14276/), while TacFRS keeps Z fixed throughout each chunk.
- [RoboTouch separates delayed, frozen and missing tactile frames in simulation](/paper/p/2612.24575/), a way to test timing with the trained policy held fixed.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language-action model(VLA)이 한 번에 내놓은 명령 50개를 실행하는 도중 튜브가 구멍 가장자리에 걸릴 수 있다. 남은 명령대로 밀면 어긋난 자세가 이어진다.
- **기여.** TacFRS는 과제에 맞게 학습한 VLA를 동결하고 작은 decoder가 명령을 보낼 때마다 최신 촉각 영상과 로봇 상태를 반영하게 한다.
- **Novelty.** VLA의 flow를 역적분해 계획을 한 번만 인코딩한다. 학습 때 tactile gate로 시연을 따를 비중을 정하고 endpoint loss로 실제 생성한 동작을 점검한다.
- **검증.** 과제별 decoder를 붙이자 실물 네 과제에서 π₀.₅의 평균 success rate는 53.75%에서 67.50%로, SmolVLA는 28.75%에서 41.25%로 올랐다. 각 policy를 과제마다 20회 평가했다.
- **한계.** 네 과제에 decoder 하나를 공유한 π₀.₅의 평균은 55.00%였다. 새로운 과제·로봇·촉각 센서로의 전이는 아직 검증하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 튜브가 랙에 닿는 순간

Insert Tube에서 오른쪽 그리퍼는 랙에서 튜브를 뽑아 다른 지정 구멍에 넣어야 한다. 연구진은 시행마다 랙의 위치와 각도를 바꾼다. Figure 12의 두 rollout을 보면 모두 목적지 근처에서 튜브가 랙에 닿는다. 촉각 없이 작동하는 π₀.₅는 튜브가 어긋난 채로 삽입을 시도하고, 결국 튜브는 랙 밖에 남는다. TacFRS를 붙인 그리퍼는 접촉 후 튜브 자세를 조정해 지정된 구멍에 끝까지 넣는다. 평가에서는 이 마지막 단계까지 요구한다. 입구에 닿기만 해서는 삽입 성공으로 세지 않는다. [부록 A](https://arxiv.org/pdf/2612.30045v1#page=17) · [채점 기준](https://arxiv.org/pdf/2612.30045v1#page=18) · [부록 B.4](https://arxiv.org/pdf/2612.30045v1#page=20)

{% assign insertion = page.figures[1] %}{% include paper-figure.html figure=insertion lang="ko" %}

어느 시점에 접촉 정보가 명령을 바꿀 수 있을까? VLA가 앞으로 실행할 동작을 한 번에 예측한 묶음을 **action chunk**라고 한다. 초당 동작 30개를 실행하면 50개짜리 chunk 하나가 약 1.67초를 차지한다. 전체를 controller로 한꺼번에 보내면 튜브가 랙에 닿기 전에 이미 삽입 명령까지 정해져 있을 수 있다. TacFRS는 VLA가 계획을 세우는 주파수를 명목상 0.6 Hz로 유지하면서 약 33 ms마다 명령을 고칠 기회를 준다. 모든 policy에 공통인 저수준 controller는 80 Hz로 돈다. 세 주파수는 각각 다른 연산의 속도다. [§5.1](https://arxiv.org/pdf/2612.30045v1#page=6) · [Table 15](https://arxiv.org/pdf/2612.30045v1#page=29)

### 50개 동작을 실행하는 동안 고정하는 값

Chunk 시작 시 VLA는 손목 카메라 영상, 언어 지시, 로봇이 자기 상태를 측정한 proprioception을 받는다. 이어 Gaussian noise를 뽑고 학습된 velocity field를 flow time 0에서 1까지 적분해 action sequence A를 만든다. 여기서 flow time은 수치적으로 한 sequence를 생성해 가는 정도를 가리킨다. 로봇이 실제로 움직이며 흐르는 시간과 구분해야 한다. 다음 계산도 로봇이 첫 명령을 실행하기 전에 끝난다. [§3](https://arxiv.org/pdf/2612.30045v1#page=3) · [식 3](https://arxiv.org/pdf/2612.30045v1#page=5)

관측과 지시를 고정한 채 A에서 출발해 같은 velocity field를 1에서 0으로 거슬러 적분한다. 이때 SlerpFlow를 15단계 쓴다. 이렇게 얻은 **structured noise Z**는 A와 행 수가 50개로 같고 각 행의 action 차원도 같다. 순방향 flow와 그 역함수를 모두 정확히 계산하면 처음 뽑은 난수로 돌아갈 것이다. 여기서는 유한한 단계로 근사하는 과정에서 해당 동작을 복원하는 데 유용한 정보가 남는다. 저자들은 아래에서 처음 뽑은 난수와 Z에 각각 별도의 decoder를 학습해 이 차이를 확인한다. [부록 C.1–2](https://arxiv.org/pdf/2612.30045v1#page=22)

[기존 Flow Reversal Steering의 동작 복원 과정](/paper/briefs/frs/)에서는 사람이나 vision-language model이 대략적인 동작을 제시하면 policy가 이를 역적분하고 같은 policy가 다시 순방향으로 동작을 생성할 수 있다. TacFRS가 역적분하는 입력은 VLA 자체의 계획이다. 그 결과인 Z는 별도로 학습한 **tactile revision network(TR)** 쪽으로 보낸다. 이 분업 덕분에 TR은 새 접촉이 생겼을 때 시각 policy를 다시 호출할 필요가 없다. [§§1–2](https://arxiv.org/pdf/2612.30045v1#page=2)

### 다음 명령 직전에 바뀌는 값

예를 들어 17번째 명령을 실행한 직후 튜브가 구멍 가장자리에 닿았다고 하자. 번호는 설명을 위한 예시다. 18번째 명령을 보내기 직전 TR은 최신 촉각 이력과 로봇 상태를 읽어 같은 Z에서 50개 동작을 새로 생성하고 18번째 행만 보낸다. 다음 주기에는 센서를 다시 읽고 또 새로 생성한 묶음의 19번째 행을 쓴다. 18번째 행에서 자세를 고치면 다음에 들어오는 센서 값도 달라질 수 있다. Chunk가 바뀌는 시점에 VLA가 장면을 다시 보고 Z를 교체한다. 사진에서 확인할 수 있는 것은 접촉 뒤 튜브 자세가 바뀌었다는 점까지다. 어느 촉각 특징이 그 조정을 일으켰는지는 알 수 없다. [Fig. 2c](https://arxiv.org/pdf/2612.30045v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.30045v1#page=5) · [Fig. 12](https://arxiv.org/pdf/2612.30045v1#page=21)

각 센서에서 들어오는 일련의 영상을 동결한 ResNet-18이 정규화된 특징으로 바꾼다. 시계열을 요약하는 gated recurrent unit(GRU)이 센서별로 특징의 변화를 읽어 마지막 hidden state에 담는다. TR은 이 요약에 접촉이 없는 기준 영상의 특징을 투영한 값과 MLP로 인코딩한 현재 로봇 상태를 결합한다. Transformer는 이 조건을 받아 Z를 수정된 action까지 옮길 velocity를 예측한다. 삽입 궤적 그림의 위치는 chunk 시작 시 측정한 위치에서 명령한 변위를 누적해 m로 나타냈고, 회전 단위는 rad이다. 전체 action 벡터에서 각 성분이 뜻하는 값과 기준 좌표계는 논문에 모두 명시되어 있지 않다. [Fig. 8a](https://arxiv.org/pdf/2612.30045v1#page=9) · [부록 D.3](https://arxiv.org/pdf/2612.30045v1#page=27)

Tables 13–14의 세부 설정은 **양팔 실험**에 해당한다. Z의 크기는 50 × 20이다. 224 × 224 영상 네 스트림에서 영상마다 512차원 특징을 뽑는다. SmolVLA는 센서마다 세 프레임 간격으로 다섯 장, π₀.₅는 같은 간격으로 열 장을 쓴다. 단층 GRU의 hidden size는 256이고 6층 Transformer의 폭은 256, attention head는 네 개다. 공용 decoder로 한 팔 과제를 할 때에는 움직이지 않는 팔을 어떻게 마스킹하는지 따로 설명한다. [Tables 13–14](https://arxiv.org/pdf/2612.30045v1#page=28) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

### 기본 계획을 언제 따라야 하는지 학습하기

불완전한 기본 policy를 그대로 따르도록 학습하는 이유가 뭘까? 같은 랙에 접근하는 두 시연 모두 성공했어도 경로는 조금씩 다를 수 있다. 모든 구간에서 시연 경로를 강제하면 이미 잘 접근하던 그리퍼도 경로를 바꾸게 된다. 튜브가 걸린 뒤에는 시연자의 자세 조정이 중요할 수 있다. TacFRS는 접촉이 없을 때의 신호에서 얼마나 멀어졌는지를 보고 시연에 더 무게를 둘 시점을 정한다. 다만 안정적으로 잡고 있는 동안에도 이 차이는 클 수 있다. 차이만으로 필요한 보정량을 알기는 어렵다. [§4.2](https://arxiv.org/pdf/2612.30045v1#page=5) · [Fig. 8b](https://arxiv.org/pdf/2612.30045v1#page=9)

먼저 촉각 없이 기본 VLA를 각각 fine-tuning한다. 양팔 학습에서 두 모델 모두 언어 부분에 LoRA를 쓴다. Action expert는 SmolVLA에서 전부 갱신하고 π₀.₅에서는 LoRA로 조정한다. 촉각 encoder는 별도로 양팔 UMI trajectory 1,019개로 사전학습한다. 손목 영상 일부를 가린 뒤 센서별 촉각 영상 세 장과 함께 주고, 결합한 표현으로 다음 시점의 가리지 않은 손목 영상을 찾아내도록 contrastive loss를 쓴다. TR은 이때 학습한 ResNet-18을 동결해 가져오고 GRU는 새로 학습한다. TR이 이력 encoder, projection, velocity field를 학습하는 동안 VLA도 동결해 둔다. [Table 10](https://arxiv.org/pdf/2612.30045v1#page=26) · [부록 E](https://arxiv.org/pdf/2612.30045v1#page=30)

각 팔에서 센서별 현재 특징과 기준 특징의 cosine similarity를 1에서 뺀 뒤 센서에 걸쳐 평균하면 s가 된다. α = sigmoid((s − τ) / T)로 가중치를 구하고 시점이 정렬된 시연 chunk D를 써서 **Y = (1 − α) A + α D**를 학습 목표로 만든다. 양팔 π₀.₅의 τ는 0.65, T는 0.15다. s가 0.65일 때 두 sequence의 비중은 절반씩이다. 반대쪽 팔은 자체 센서로 α를 따로 계산하기 때문에 하나의 양팔 동작 안에서도 양쪽의 시연 비중이 다를 수 있다. Gate의 역할은 학습 목표를 정하는 데 있다. 실행할 때는 시연 궤적을 제공할 필요 없이 Z와 센서 입력으로 동작을 만든다. [식 4–5](https://arxiv.org/pdf/2612.30045v1#page=5) · [식 22](https://arxiv.org/pdf/2612.30045v1#page=28)

**Flow matching**에서는 0과 1 사이의 u를 균일하게 뽑는다. Z와 Y를 잇는 선분 위의 점 (1 − u) Z + u Y를 u, 센서 조건과 함께 velocity network에 넣고 출력이 Y − Z에 가까워지도록 학습한다. 여러 단계를 적분하는 동안에는 각 지점에서 생긴 작은 오차가 쌓일 수 있다. **Endpoint loss**는 실제로 적분을 마친 chunk와 Y의 평균제곱오차(MSE)를 잰다. 양팔 설정에서는 FireFlow 10단계 전체에 걸쳐 역전파하고 양팔의 오차를 동등하게 평균한다. Endpoint 항에는 velocity 항의 네 배 가중치를 준다. 미리 계산해 둔 VLA의 action과 역적분 상태에는 이 gradient가 흐르지 않는다. [식 6](https://arxiv.org/pdf/2612.30045v1#page=5) · [식 23](https://arxiv.org/pdf/2612.30045v1#page=29)

## 검증 결과

### 삽입 성공 세 번이 더 나온 구간

연구진은 7자유도 팔 두 대에 그리퍼 장착형 무마커 촉각 영상 센서를 쓰고 시각 입력은 손목 카메라에서만 받았다. 아래 표의 과제 순서대로 UMI 시연을 1,050개, 1,507개, 1,211개, 1,600개 수집했다. 과제별 TR은 해당 과제 시연 300개씩으로 학습했다. 평가할 때는 물체 자세를 바꾸고 수집 때와 다른 조명과 장면 배치를 적용했다. 각 칸은 저자들이 설계한 **실물 과제에서 20회 중 끝까지 성공한 횟수**이며, 평균은 네 과제의 success rate를 같은 비중으로 계산했다. [Figs. 3–4](https://arxiv.org/pdf/2612.30045v1#page=6) · [Fig. 5와 Table 1](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

| Policy | Pick Two Tubes | Make Bread | Insert Tube | Press Toaster | 평균 |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀.₅ | 10 | 4 | 15 | 14 | 53.75% |
| π₀.₅ + 과제별 TR | 13 | 7 | 18 | 16 | 67.50% |
| π₀.₅ + 공용 TR | 12 | 5 | 13 | 14 | 55.00% |
| SmolVLA | 6 | 1 | 4 | 12 | 28.75% |
| SmolVLA + 과제별 TR | 8 | 2 | 8 | 15 | 41.25% |
| VLA-Touch (π₀.₅) | 12 | 6 | 13 | 14 | 56.25% |
| DECO | 11 | 6 | 12 | 14 | 53.75% |
| RDP | 3 | 0 | 1 | 6 | 12.50% |

Insert Tube의 Table 6은 앞 단계까지 모두 통과한 횟수를 누적으로 센다. 튜브를 목적지 근처까지 옮기지 못한 시행도 계속 분모 20회에 포함된다. π₀.₅는 20번 잡고 19번 들어 올렸으며 19번 구멍에 접근해 16번 정렬하고 15번 삽입했다. 과제별 TR을 붙인 결과는 차례로 20, 20, 20, 18, 18회였다. 이미 정렬까지 두 번 차이가 벌어졌다. 정렬부터 삽입 완료 사이에 한 번 더 벌어진 셈이다. 따라서 성공률이 15%p 오른 이유를 전부 가장자리에 닿은 직후의 복구로 돌리기는 어렵다. 두 대표 장면과 단계별 집계로는 각 시행이 어디서 어떻게 달라졌는지까지 알 수 없다. [Tables 4–5와 채점 기준](https://arxiv.org/pdf/2612.30045v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.30045v1#page=19)

Make Bread는 한 단계의 개선이 뒤에서 얼마나 줄어드는지 보여준다. 과제별 TR을 붙인 π₀.₅는 매번 빵을 탁자에 놓았다. 이어서 케첩 통을 안정적으로 잡은 시행은 열 번, 빵 위에서 짜는 동작을 마친 시행은 일곱 번이었다. 채점 규칙상 케첩이 실제로 빵에 떨어지지 않아도 동작을 마치면 성공이다. Pick Two Tubes는 끝날 때 튜브 두 개를 모두 들고 있어야 하고 Press Toaster는 누르는 부품이 끝까지 내려가야 한다. [부록 B.1](https://arxiv.org/pdf/2612.30045v1#page=18)

### 어디까지 공유할 수 있는가

과제별 decoder를 쓰면 평균 success rate가 π₀.₅에서 13.75%p, SmolVLA에서 12.50%p 오른다. Table 2는 그중 π₀.₅에서 decoder를 공유할 수 있는지 묻는다. 과제마다 동결한 π₀.₅는 각각 유지하고, 시연은 과제별로 똑같이 300개씩 모아 총 1,200개로 공용 decoder를 학습했다. 공통으로 쓰는 20차원 양팔 표현에서 한 팔 과제일 때는 사용하지 않는 팔의 action 차원과 촉각 입력을 마스킹한다. 이렇게 얻은 checkpoint 하나로 네 과제를 모두 평가했다. [§5.2.2](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.30045v1#page=8)

공용 decoder는 삽입 20회 중 13회 성공해 과제별 decoder의 18회와 π₀.₅ 단독의 15회보다 낮았다. 공용 decoder의 네 과제 평균 55.00%는 전체 80회에서 기본 policy보다 딱 한 번 더 성공한 결과다. 네 과제 모두 학습에 들어갔다. 이 비교로는 이미 학습한 과제들에 decoder 하나를 썼을 때의 성적을 알 수 있다. 공통 표현의 영향과 과제 간 학습 간섭의 영향을 각각 분리하기는 어렵다.

VLA-Touch는 연구진이 fine-tuning한 π₀.₅, 촉각 encoder, 과제당 시연 300개를 맞췄다는 점에서 유용한 비교 대상이다. 이 구현은 최신 한 프레임의 촉각과 로봇 상태, 시각 특징을 조건으로 1D U-Net을 돌려 50개 명령을 한꺼번에 보낸다. 삽입 성공은 13회였다. Chunk를 생성할 때 촉각을 결합하는 DECO는 12회였다. RDP는 개별 명령을 비동기로 복원하지만 비슷한 규모의 사전학습 VLA가 없고, 연구진이 해당 센서에 맞춰 촉각 특징도 바꿨다. 모델과 실행 방식이 함께 달라져 순위에서 피드백 주파수만의 기여를 떼어내기는 어렵다. [§5.2.1](https://arxiv.org/pdf/2612.30045v1#page=7) · [Table 12](https://arxiv.org/pdf/2612.30045v1#page=27) · [Table 15](https://arxiv.org/pdf/2612.30045v1#page=29)

### 고쳐야 할 동작을 고쳤는가

π₀.₅의 실물 Insert Tube에서 endpoint loss를 제거하면 성공이 18/20회에서 8/20회로 줄었다. 시연만 학습 목표로 쓰면 10/20회, gate를 학습 집합 평균으로 고정하면 13/20회였다. Gate를 고정해도 평균적인 혼합 비율은 유지되지만 현재 센서 값에 따른 가중치 변화는 사라진다. 아래 offline 비교에서 전체 loss를 쓴 모델은 gate가 낮을 때 기본 계획을 가장 적게 바꾸고 gate가 높을 때 시연에 가장 가까웠다. Gate가 낮은 구간에서도 시연과의 오차가 가장 작은 모델을 고른다면 선택이 달라진다. [Table 3과 Fig. 9](https://arxiv.org/pdf/2612.30045v1#page=10)

{% assign losses = page.figures[2] %}{% include paper-figure.html figure=losses lang="ko" %}

Press Toaster의 epoch 15 검증 데이터에서 gate가 높은 집단은 기본 action과의 평균제곱차가 약 0.0145였다. 같은 집단에서 시연 대비 정규화된 MSE는 0.124에서 0.096으로 줄었다. Gate가 낮을 때는 동작 변화와 오차 감소가 모두 0에 가까웠다. 별도 실물 ablation에서는 TR에 proprioception만 조건으로 주고 학습하자 팔이 가만히 있는 경우가 많았으며 Insert Tube와 Pick Two Tubes 모두 성공률이 0%였다. 기본적인 움직임부터 형성되지 않은 경우가 많아 구멍 가장자리에 닿는 순간에 새 촉각 한 프레임이 주는 이득만 측정하기는 어렵다. [Fig. 7](https://arxiv.org/pdf/2612.30045v1#page=8) · [§5.2.4](https://arxiv.org/pdf/2612.30045v1#page=9)

역적분은 무엇을 보탤까? Offline 실험에서는 처음 뽑았던 난수만 받는 decoder와 Z만 받는 decoder를 따로 학습했다. 검증용 episode 8개의 chunk 9,637개에서 VLA 자체의 출력을 복원하는 정규화된 MSE는 처음 난수를 쓰면 0.034, SlerpFlow 15단계로 구한 Z를 쓰면 0.0024였다. 학습 집합의 평균을 그대로 예측하면 0.035였다. 연구진은 이 검증 집합을 checkpoint 선택에도 썼다. 같은 동작을 역적분할 때 관측만 바꾸자 Z가 달라졌고 변화가 클수록 복원 오차도 커지는 경향이 있었다. 실물 삽입에서는 새로 뽑은 무작위 noise에서 시작하고 VLA의 예측 동작을 조건으로 넘겼을 때 성공이 5/20회였다. 이 실험에서는 시작점과 TR에 계획을 전달하는 방식이 함께 바뀐다. [Table 9](https://arxiv.org/pdf/2612.30045v1#page=24) · [Fig. 15](https://arxiv.org/pdf/2612.30045v1#page=25) · [§5.2.4](https://arxiv.org/pdf/2612.30045v1#page=10)

학습 가능한 파라미터가 752만 개인 TR을 RTX 5080에서 500회 갱신했을 때 **chunk 내부의 평균 갱신 주파수는 29.76 Hz**였다. 갱신 한 번에 15.74 ± 26.25 ms가 걸렸다. Chunk 열 개에서 측정한 준비 포함 역적분 비용은 chunk당 한 번, 196.29 ± 1.46 ms였다. 이 평균만으로는 33 ms 기한을 몇 번 넘겼는지, chunk 경계에서 다음 명령까지 얼마나 기다렸는지 알 수 없다. [부록 D.5](https://arxiv.org/pdf/2612.30045v1#page=29)

## 추가 분석

필자가 가져오고 싶은 설계는 같은 명령을 기본 계획과 시연 양쪽에 대조해 이미 좋은 접근 경로를 보존했는지와 접촉 뒤 자세를 고쳤는지를 따로 평가하는 것이다. 저자들이 지적하듯 gate가 측정하는 것은 무접촉 기준과의 차이여서, 보정이 거의 필요 없는 안정적인 파지 중에도 그 차이가 클 수 있다. [Fig. 8b](https://arxiv.org/pdf/2612.30045v1#page=9) · [§6](https://arxiv.org/pdf/2612.30045v1#page=10)

**확인 제안.** 학습한 decoder와 갱신 주기를 고정하고 랙에 처음 닿은 시점부터 최신 촉각 이력을 쓰는 조건과 한 주기 늦춘 이력을 쓰는 조건에서 정렬과 삽입 완료를 따로 집계해 본다.

### 관련 논문

- [TACT가 초기 noise 값에 따라 만든 명령들을 보간해 파지력을 바꾸는 방법](/paper/p/2612.14276/)을 보면 한 chunk 안에서 Z를 고정하는 TacFRS와 비교할 수 있다.
- [RoboTouch가 시뮬레이션에서 촉각 프레임의 지연·정지·누락을 구분하는 실험](/paper/p/2612.24575/)은 학습된 policy를 고정하고 시점의 영향을 검증할 때 참고할 수 있다.
