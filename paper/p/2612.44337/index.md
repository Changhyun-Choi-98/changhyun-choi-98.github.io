---
layout: paper-brief
nav_exclude: true
section: paper
title: "DM1-Flash: Towards Dexterous Intelligence"
description: "When does explicit reasoning help DM1-Flash? Across 178 real robot tasks, success rose from 54.87% to 62.92%, with gains on pushing and losses on wiping."
paper_id: "arxiv:2612.44337"
permalink: /paper/p/2612.44337/
comment_id: paper-2612.44337
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Dexmal Team"]
affiliations: ["Dexmal Team"]
venue: "arXiv preprint (cs.RO) · Technical report"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44337v1
aliases: ["DM1-Flash", "DM1 Flash", "Dexmal", "OpenDM"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44337v1
  - label: Team members
    url: https://arxiv.org/pdf/2612.44337v1#page=28
  - label: OpenDM inference code and weights
    url: https://github.com/dexmal/opendm
summary: "Generating a plan before moving raised DM1-Flash’s success rate from 54.87% to 62.92% across 178 real robot tasks. A missed grasp on a pink cup shows what the plan can change, while wiping and pulling show where the gains disappear."
summary_ko: "DM1-Flash가 움직이기 전에 판단 근거와 계획을 문장으로 만들자 실물 로봇 178개 task의 success rate가 54.87%에서 62.92%로 올랐다. 분홍색 컵을 놓쳤다가 다시 잡는 장면에서 계획이 바꾼 동작을 살펴보고, 닦기와 당기기에서는 성적이 어떻게 달라졌는지 비교한다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-manipulation, topic.robot-learning, topic.embodied-ai, topic.dexterous-manipulation, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model, goal.generalization, release.open-code, release.open-weights]
featured_tags: [family.vla, mechanism.flow-matching, agent.failure-recovery, transfer.cross-embodiment-transfer, metric.real-robot-success-rate]
conditions:
  - label: "DM1-Flash · real demonstration curation and offline reasoning annotation"
    source: "§§2.1–3.1, Figs. 2, 3 and 5, pp. 3–8"
    tags: [methodrole.proposed-method, trainstage.pretraining, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, dataunit.video-clip, alignment.time-synchronized, annotation.action-label, annotation.language-instruction, dataquality.label-quality, cameraview.multi-view, modality.language]
    sensors:
      - [cameraview.external-camera, origin.measured, use.policy-input, stage.training-only]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-only]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-only]
  - label: "DM1-Flash · simulated rule-based examples for reasoning annotation"
    source: "§2.2 and Fig. 2d, pp. 3–5"
    tags: [methodrole.proposed-method, trainstage.pretraining, datasource.simulation-data, collectionmethod.scripted-collection, armcount.bimanual, task.button-pressing, modality.language, annotation.action-label, annotation.language-instruction]
  - label: "DM1-Flash · joint language and action pretraining"
    source: "§§3.2–4.2, Figs. 4–5 and Eqs. 1–6, pp. 6–9"
    tags: [methodrole.proposed-method, family.vla, family.vlm, family.action-model, trainstage.pretraining, trainstage.co-training, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, learning.imitation-learning, learning.supervised-learning, mechanism.autoregression, mechanism.flow-matching, objective.next-token-prediction, objective.velocity-prediction, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, morphology.two-finger, execution.action-chunking, modality.language, cameraview.multi-view]
  - label: "DM1-Flash · action expert learns from simulation interventions on 1,564 tasks"
    source: "§4.3, Eq. 7 and Fig. 6, pp. 9–10"
    tags: [methodrole.proposed-method, trainstage.post-training, sim.mujoco, sim.isaac-sim, datasource.simulation-data, collectionmethod.policy-rollouts, learning.imitation-learning, mechanism.flow-matching, objective.velocity-prediction, execution.closed-loop, traincoverage.multi-task-training, armcount.single-arm, armcount.bimanual]
  - label: "DM1-Flash · replay with speculative decoding and visual feature reuse"
    source: "§5.2 and Fig. 8, pp. 11–12"
    tags: [methodrole.proposed-method, acceleration.caching, acceleration.speculative-decoding, inference.multi-step, goal.inference-acceleration, evalenv.offline-replay, protocol.offline-evaluation, metric.latency]
  - label: "DM1-Flash · Thinking on 178 physical tasks and three layouts each"
    source: "§§5.2–6.2, Table 1 and Figs. 8–13, pp. 11–16"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, unseen.unseen-task, modality.language, cameraview.multi-view, armcount.bimanual, action.cartesian-delta, action.gripper-command, frame.end-effector-frame, execution.action-chunking, execution.closed-loop, execution.receding-horizon, agent.subgoal-planning, agent.replanning, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.handover, task.insertion, task.wiping, task.pouring, task.folding, task.button-pressing, task.tool-use, metric.success-rate, metric.task-score, metric.throughput]
  - label: "DM1-Flash · Non-Thinking on the same 178 physical tasks"
    source: "§6.2.1 and Fig. 13, p. 16"
    tags: [methodrole.ablation, family.vla, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, metric.success-rate]
  - label: "DM1-Flash · real cup recovery and red block pickup"
    source: "§6.2.2, Fig. 14d, p. 19"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.qualitative-demo, task.grasping, task.regrasping, armcount.bimanual, morphology.two-finger, agent.failure-recovery, agent.self-verification, agent.replanning, action.gripper-command, execution.closed-loop, cameraview.multi-view]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "DM0.5 · earlier policy on 178 physical tasks"
    source: "§6.1, Table 1, Figs. 11–12, pp. 13–15"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, metric.success-rate, metric.task-score]
  - label: "Skydive · browser and keyboard interface on 178 physical tasks"
    source: "§6.1, Table 1 and Fig. 10, pp. 13–14"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, armcount.bimanual, exposure.zero-shot, cameraview.multi-view, metric.success-rate, metric.task-score, metric.throughput]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "GPT-6.3 Astra · 178 physical tasks"
    source: "§6.1, Table 1 and Fig. 10, pp. 13–14"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, metric.success-rate, metric.task-score, metric.throughput]
  - label: "DM1-Flash · DOS W1, ALOHA and Franka represented in training, 78 tasks"
    source: "§6.3.1, Table 2 and Fig. 15, pp. 19–20"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, exposure.zero-shot, metric.success-rate, metric.task-score]
  - label: "DM1-Flash · Dual ARX5, Dual PiperX, YAM and single-arm SO-101, 78 tasks"
    source: "§6.3.1, Table 2 and Fig. 15, pp. 19–20"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, armcount.single-arm, armcount.bimanual, exposure.zero-shot, metric.success-rate, metric.task-score]
  - label: "DM1-Flash · previously unseen SO-101 and NexArm pairing, 78 tasks"
    source: "§6.3.2, Table 2 and Fig. 16, pp. 20–21"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, transfer.cross-embodiment-transfer, exposure.zero-shot, unseen.unseen-combination, armcount.bimanual, action.cartesian-delta, frame.end-effector-frame, task.pick-and-place, object.articulated-object, scenario.multi-stage, metric.success-rate, metric.task-score]
  - label: "DM0.5 · 78 tasks across eight robot configurations"
    source: "§6.3 and Table 2, pp. 19–20"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, exposure.zero-shot, metric.success-rate]
  - label: "DM1-Flash · 13 vision and language benchmarks"
    source: "§6.4 and Table 3, p. 22"
    tags: [methodrole.proposed-method, family.vlm, evalenv.software-benchmark, protocol.offline-evaluation, modality.language, exposure.zero-shot, metric.task-score]
  - label: "DM1-Flash · RoboChallenge Zero on four bimanual and four single-arm tasks"
    source: "§6.5.1, Table 4 and Fig. 18, pp. 23–24"
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, armcount.single-arm, armcount.bimanual, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "GPT-6.3 Astra · RoboChallenge Zero"
    source: "§6.5.1 and Table 4, p. 23"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "DM1-Flash · 10,000 simulated episodes with five types of perturbations"
    source: "§6.5.2 and Table 5, pp. 24–25"
    tags: [methodrole.proposed-method, family.vla, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, metric.success-rate]
  - label: "RageVLA n1 · LIBERO-PRO reported comparison"
    source: "§6.5.2 and Table 5, pp. 24–25"
    tags: [methodrole.baseline, family.vla, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "π₀.₅ · LIBERO-PRO reported comparison"
    source: "§6.5.2 and Table 5, pp. 24–25"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, bench.libero-pro, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DM1-Flash · RoboLab on 120 simulated tasks"
    source: "§6.5.2 and Table 6, pp. 24–25"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, metric.success-rate]
  - label: "TG-WGI-RSI · RoboLab reported comparison"
    source: "§6.5.2 and Table 6, pp. 24–25"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DM1-Flash · RoboDojo-Sim on 42 tasks"
    source: "§6.5.2 and Table 7, p. 25"
    tags: [methodrole.proposed-method, family.vla, bench.robodojo, evalenv.simulation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.zero-shot, metric.success-rate, metric.task-score]
  - label: "GPT-6 Astra · RoboDojo-Sim without benchmark-specific fine-tuning"
    source: "Table 7, p. 25"
    tags: [methodrole.baseline, bench.robodojo, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "DM1-Flash · two fine-tuned policies for simulated Unitree G1 in LocoManiLab"
    source: "§6.6, Fig. 19 and Table 8, pp. 26–27"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, protocol.closed-loop-rollout, trainstage.fine-tuning, learning.supervised-learning, embodiment.humanoid, armmodel.unitree-g1, task.mobile-manipulation, evalcoverage.multi-task-evaluation, unseen.unseen-task, unseen.unseen-scene, robust.visual-shift, metric.success-rate]
  - label: "XR-1 · LocoManiLab reported comparison"
    source: "§6.6 and Table 8, pp. 26–27"
    tags: [methodrole.baseline, evalenv.simulation, protocol.closed-loop-rollout, embodiment.humanoid, task.mobile-manipulation, metric.success-rate]
  - label: "PhysBrain 1.5 · vision and language scores from the earlier report"
    source: "§6.4 and Table 3, p. 22"
    tags: [methodrole.baseline, evalenv.software-benchmark, protocol.offline-evaluation, metric.task-score]
figures:
  - image: /paper/p/2612.44337/images/dm1-flash-grasp-recovery.png
    alt:
      en: "The gripper misses a pink cup and tries again at the rim. Two simultaneous wrist views reveal a gap above a red block."
      ko: "분홍색 컵 안에서 헛손질한 gripper가 테두리를 다시 잡는 장면과 두 wrist camera가 동시에 본 빨간 블록 위의 틈."
    caption:
      en: "In the top row the cup stays on the table after the first lift. In the bottom row the two views before the first arrow share a timestamp. The yellow mark shows why closing now would miss."
      ko: "윗줄에서는 첫 시도에 gripper만 올라간다. 아랫줄의 첫 화살표 앞 두 사진은 동시에 찍혔다. 노란 표시만큼 손끝이 블록보다 높아서 지금 닫으면 놓칠 수 있다."
    locator: "Fig. 14d · PDF p. 19"
    source: https://arxiv.org/pdf/2612.44337v1#page=19
  - image: /paper/p/2612.44337/images/dm1-flash-architecture.png
    alt:
      en: "Multi-view images and an instruction enter the vision–language backbone, whose outputs condition the flow matching action expert."
      ko: "Multi-view 영상과 지시를 받은 vision–language backbone이 flow matching action expert에 context를 넘기는 구조."
    caption:
      en: "Follow the cabinet demonstration from the three camera rows to the plan for the plate. The red stop-gradient mark shows where the action loss ends on the backward pass."
      ko: "세 camera가 찍은 찬장 시연이 접시를 더 안으로 미는 계획으로 이어진다. 아래쪽의 붉은 stop-gradient 표시는 action loss의 gradient가 어디서 멈추는지 보여준다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.44337v1#page=8
  - image: /paper/p/2612.44337/images/dm1-flash-inference.png
    alt:
      en: "Thinking and Non-Thinking feed the same action expert. A draft from an older trace is checked against the current view."
      ko: "Thinking과 Non-Thinking이 같은 action expert로 이어지고, 현재 영상으로 이전 reasoning trace에서 빌린 token을 확인하는 과정."
    caption:
      en: "Panel a loops back after a prefix of the actions. Panel b accepts A, B and C, substitutes X for D and drops E. The ratios in c measure time per model call."
      ko: "a에서는 action 일부를 실행한 뒤 새 영상을 읽는다. b에서는 A, B, C를 채택하고 D를 X로 바꾼 뒤 E를 버린다. c의 배율은 모델 호출 한 번에 걸리는 시간으로 계산했다."
    locator: "Fig. 8 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.44337v1#page=12
  - image: /paper/p/2612.44337/images/dm1-flash-thinking-ablation.png
    alt:
      en: "Success rates with and without explicit reasoning by action category and generalization condition."
      ko: "Action별, generalization 조건별로 explicit reasoning을 켜고 끈 두 경우의 success rate."
    caption:
      en: "Read each bar from zero. Green extends toward a gain in percentage points with Thinking, brown toward a decline. Compare Push and Wipe on the left, then Special object states and Correction on the right."
      ko: "0에서 오른쪽으로 뻗은 초록색은 Thinking에서 오른 폭, 왼쪽의 갈색은 내린 폭을 %p로 나타낸다. 왼쪽의 Push와 Wipe, 오른쪽의 Special object states와 Correction을 비교해 보자."
    locator: "Fig. 13 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.44337v1#page=16
  - image: /paper/p/2612.44337/images/dm1-flash-drawer.png
    alt:
      en: "An SO-101 places a block inside a drawer. A NexArm braces the cabinet while the SO-101 pushes the drawer shut."
      ko: "SO-101이 서랍에 블록을 넣고, NexArm이 본체를 누르는 동안 SO-101이 서랍을 밀어 닫는 장면."
    caption:
      en: "The plans come from decisions 3 and 7. Look for the block clearing the lip before it moves right and for the right arm making contact before the left pushes."
      ko: "세 번째와 일곱 번째 판단에서 나온 계획이다. 블록이 서랍 턱보다 높아진 뒤 오른쪽으로 이동하고, 오른팔이 본체를 누른 뒤 왼팔이 밀기 시작한다."
    locator: "Fig. 16 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.44337v1#page=21
---

## At a Glance

- **Problem.** A recording shows the gripper closing. It takes another observation to tell whether the cup came with it.
- **Contribution.** DM1-Flash uses the recent camera history to explain a missed grasp, plan a correction and generate the motion within one robot policy.
- **Novelty.** Each written plan covers the same short interval as the continuous actions used to train the model. The explanation can look further ahead.
- **Evidence.** Enabling explicit reasoning raised success from 54.87% to 62.92% on 178 real robot tasks, with 534 trials per mode.
- **Limitation.** Success fell on six of 18 action categories. The comparison leaves the cost of waiting for a plan unresolved.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When should the fingers close?

The instruction is to pick up the cup on the left. The left gripper descends into the pink cup, closes and rises. The cup stays on the table. This tells the robot that it missed. To decide how to retry, it needs a second piece of evidence. The earlier wrist images show that both fingertips went inside the cup. Closing harder in that position would still leave the wall outside the grasp. [Real robot sequence, Fig. 14d](https://arxiv.org/pdf/2612.44337v1#page=19)

The roughly 5B-parameter DM1-Flash policy produces two pieces of text in Thinking mode. **Thinking** relates the failed lift to the earlier finger positions. **Answer** describes what the left arm should do in the next short interval. Lift clear, open the jaws and move right and down until one finger is inside the rim and one is outside. That is where the printed plan ends. The subsequent frames show the fingers closing on the wall and the cup rising with them. Only then is there visual evidence of a successful lift. The paper shows the outcome but does not specify a height threshold or a rule for ending this trial.

Now look at the red block in the basket. The first two pictures on that row show the same instant. The right wrist camera looks down and shows the block roughly centered between the jaws. The left wrist camera looks across and reveals a gap above the block. The right arm descends with the fingers open until they reach opposite faces. Then the robot closes the gripper and lifts the block above the basket. For the cup, a change over time exposed a miss. For the block, a change of viewpoint exposed the risk before contact. The paper describes visual evidence for both decisions and specifies no tactile input to the action expert. [§6.2.2](https://arxiv.org/pdf/2612.44337v1#page=19)

### How can an annotator know the future and still teach the right lesson?

An offline annotator can watch the whole demonstration. If it sees the cup rise later, it might label the grasp successful as soon as the jaws close. That would teach a robot to skip the very check it needs after a miss. The authors split the annotation into two passes. First, a multimodal model records object states and completed steps using the instruction, earlier keyframes and current views. Only then can it inspect later frames and actions to infer the demonstrator’s intent. Claims about what has already happened must come from the first record. [§2.2, pp. 3–4](https://arxiv.org/pdf/2612.44337v1#page=3)

Look at the eraser in the training data. In a moving wrist view the eraser and a nearby clip seem to shift together. In the side view the wrist rises alone. The wrist view suggests a shallow pinch near the end of the eraser. The operator makes room to open the fingers and try again closer to the middle. The cup calls for a shift toward the rim, the eraser toward the middle. The authors point to a shared visual cue in both cases, the positions of the fingertips relative to the object. [Training example, Fig. 2c](https://arxiv.org/pdf/2612.44337v1#page=5) · [Comparison, p. 19](https://arxiv.org/pdf/2612.44337v1#page=19)

A similar precaution applies to target selection. For a label-reading task the annotator first transcribes the visible text while the requested phrase is hidden. It then receives the full instruction. The team also changes object layouts or instruction constraints to create counterfactual examples. In one demonstration, a wrist view identifies a lid marked 75% alcohol. The wider view tells the robot which packet to grasp around the sides. [Fig. 2b](https://arxiv.org/pdf/2612.44337v1#page=5)

Even a correct destination can make a poor label. A candy tube belongs beside its match in the middle bin, but the divider blocks the direct path. At this instant the operator pulls the tube back while keeping the jaws closed. Pairing those movements with a command to put the tube in the bin would teach the opposite direction. The annotator can explain the destination in Thinking and describe the withdrawal in Answer. The action expert trains on that same withdrawal. [Fig. 2a](https://arxiv.org/pdf/2612.44337v1#page=5) · [§2.3](https://arxiv.org/pdf/2612.44337v1#page=6)

### How text becomes a sequence of commands

The team combines more than a million hours of embodied data, including first-person video, Universal Manipulation Interface (UMI) recordings and robot trajectories, with multimodal corpora. Hardware timestamps align camera frames with robot states. Valid demonstration segments provide action targets. Only selected windows also carry reasoning annotations, with more samples near operator interventions. [§3.1](https://arxiv.org/pdf/2612.44337v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.44337v1#page=7)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="en" %}

In the cabinet example, each past observation contains synchronized external, left wrist and right wrist images. The 4B vision–language backbone reads the sequence in time order along with the instruction. It learns to generate Thinking followed by Answer by minimizing the mean negative log probability of the selected target tokens, each conditioned on the earlier ones. A 0.8B action expert reads representations from several backbone layers, including the images, instruction and generated text in Thinking mode. Gradients from the action loss stop at this boundary. The language loss still updates the backbone. [Fig. 5 and Eq. 2](https://arxiv.org/pdf/2612.44337v1#page=8)

The expert predicts a single action chunk for the arms, grippers and base. Training uses conditional flow matching. For a demonstrated sequence a with H rows and D coordinates per row, sample standard Gaussian noise ε of the same shape. At flow time s, the training input is (1 − s)a + sε. The velocity target is ε − a. The expert minimizes the weighted squared error in predicting this velocity given the noisy actions, s and the backbone context. This velocity describes how a whole sequence changes as noise is added. To generate actions, start at noise with s = 1 and integrate **backward** to s = 0. [Eqs. 3–6](https://arxiv.org/pdf/2612.44337v1#page=9)

Each arm needs a convention for interpreting those rows. With the unloaded gripper nearly closed, the tool center point (TCP) lies midway between the nominal contact points on the pads. Local +X points along the approach. Y runs along the opening direction, with +Y toward the finger on the left in a wrist image. For the TCP pose T measured in the robot base frame, row k gives the relative pose T(t)⁻¹ T(t+k). All rows share the reference at t. The gripper command is a change in opening width. Thus the same forward approach has the same sign across grippers. [§3.2, Eq. 1 and Fig. 4](https://arxiv.org/pdf/2612.44337v1#page=7)

A second training stage puts the policy in 1,564 tasks in MuJoCo and Isaac Sim. A simulated expert monitors object poses and contacts. If the robot stalls or goes off course, the expert takes over from that state. Corrections from successful rollouts enter a replay buffer with the corresponding visual histories. The team updates the action expert using a mixture of the flow losses on those corrections and on earlier offline data, then runs the updated policy again. The simulator’s contact state helps the expert choose when to intervene. [§4.3 and Eq. 7](https://arxiv.org/pdf/2612.44337v1#page=9)

### When the robot gets another look

{% assign inference = page.figures[2] %}{% include paper-figure.html figure=inference lang="en" %}

Non-Thinking skips both text outputs and sends the encoded views and instruction straight to the action expert. In either mode, ten Euler integration steps reuse the key–value cache from eight backbone layers to produce **50 proposed actions**. The robot executes only the first few, reads new images and resets the TCP reference to the latest pose. That next observation can reveal the empty lift. The paper leaves the exact prefix length, control frequency, numerical units and common value of D unspecified. [§5.2 and Fig. 8](https://arxiv.org/pdf/2612.44337v1#page=12)

On one RTX 4090, generating text token by token takes 88.2% of the time per Thinking call. With speculative decoding, the engine searches up to six prior decisions for a match to the end of the current text and proposes the tokens following that match. The backbone checks them together against the new observation. At the first disagreement it replaces that token and discards the rest of the proposal. Across 312 replay tests, tokens and actions matched ordinary decoding bit for bit. The reported 1.09× to 1.68× speedups measure individual calls. [Decoding and replay, pp. 11–12](https://arxiv.org/pdf/2612.44337v1#page=11)

## Evidence

### Does the cup example generalize?

The authors held out 178 physical tasks and tested three starting layouts per task without task-specific demonstrations or fine-tuning. The unit of success is a trial in which the robot finishes the entire instruction. Turning on both text outputs in the same DM1-Flash policy raised success from 54.87% to 62.92%. The authors report 336 successes with Thinking. The rounded rate without it corresponds to 293 of 534, a net gain of 43 by my calculation. The gap is 8.05 percentage points. The counts alone cannot tell us how many individual failures changed to successes or vice versa. [Protocol, §6.1](https://arxiv.org/pdf/2612.44337v1#page=12) · [Mode comparison, §6.2.1](https://arxiv.org/pdf/2612.44337v1#page=16)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="en" %}

Pushing improved from 57.1% to 82.5%. Wiping fell from 40.0% to 23.3%, and pulling fell from 23.8% to 9.5%. The authors point out that these last two actions require frequent adjustments as objects change state. The experiment changes both the information available to the action expert and the work required before it can act. It gives no matched-delay comparison that would tell us which change hurt wiping.

Thinking helped in 12 of 18 action categories and 15 of 17 generalization conditions. These labels can overlap. Selecting an object by its state, such as a closed lock, improved from 55.6% to 80.6%. Tasks tagged Correction rose only from 33.3% to 37.0%. That row counts complete tasks under a particular condition. It cannot tell us the probability of recovering once a grasp has failed. [Labels, Fig. 9](https://arxiv.org/pdf/2612.44337v1#page=13) · [Results, Fig. 13](https://arxiv.org/pdf/2612.44337v1#page=16)

Consider the condition that requires remembering earlier steps. Success rises from 10% to 30%. A separate example shows what must survive between observations. The robot must put a blue pen in a holder, then remove “the other pen.” Initially only a green pen is inside. After releasing the blue pen the left gripper pulls away. Both pens remain. The robot can now treat the placement as complete and approach the green pen. When its pale cap appears between the fingers, the gripper closes and lifts slightly back to clear the blue pen and rim. The green pen ends up on the table. [Fig. 14c](https://arxiv.org/pdf/2612.44337v1#page=18)

### Which system finishes the most work in an hour?

| Physical suite · 534 trials per system | Full success | Mean progress | Mean time on successes | Successes per hour |
| --- | ---: | ---: | ---: | ---: |
| DM0.5 | 24.16% | 39.06% | 63.29 s | Unreported |
| Skydive | 34.27% | 57.51% | 264.71 s | 3.94 |
| GPT-6.3 Astra | 74.16% | 90.29% | 1,028.37 s | 2.26 |
| DM1-Flash | 62.92% | 83.15% | 64.25 s | 24.86 |

[Table 1](https://arxiv.org/pdf/2612.44337v1#page=13) averages progress across all attempts and duration across each system’s own successes. Dividing 3,600 seconds by 64.25 would predict about 56 successes per hour if every second went toward successful trials. [Figure 10](https://arxiv.org/pdf/2612.44337v1#page=14) includes time spent failing and gives 24.86. Astra completed more of the assigned trials, while DM1-Flash delivered more completions per hour under these rules.

Skydive used keyboard shortcuts in a browser showing a main view, two wrist views, a 3D model, poses and gripper widths. Its trial ended at 15 minutes or after ten consecutive minutes without meaningful progress, whichever came first. For Astra, a timeout required more than 30 minutes and several steps still outstanding. The authors specify neither a uniform timeout nor a shared robot model for this suite. The time gap combines the deployed interfaces and stopping rules with the policies. [Protocol, p. 13](https://arxiv.org/pdf/2612.44337v1#page=13)

### What carries over to another pair of arms?

In a separate test, eight configurations faced the same 78 tasks without platform-specific fine-tuning. DOS W1, Franka and ALOHA were represented in training. Success rose from 53.85% with DM0.5 to 88.46% with DM1-Flash on DOS W1, and from 34.62% to 69.23% on Franka. For Dual ARX5, Dual PiperX, YAM and the single-arm SO-101, the team had a small amount of public data from similar platforms with other cameras and layouts. DM0.5 scored zero on these four. DM1-Flash ranged from 33.33% on Dual PiperX to 60.26% on YAM. [Training exposure, p. 19](https://arxiv.org/pdf/2612.44337v1#page=19)

The training data contained no robot with two different arms. With a left SO-101 and a right NexArm, DM0.5 completed 0% of trials and DM1-Flash completed 23.08%. DM1-Flash averaged 49.49% progress on that pair. The paper gives the task count without specifying repetitions per task here. [§6.3 and Table 2](https://arxiv.org/pdf/2612.44337v1#page=20)

{% assign drawer = page.figures[4] %}{% include paper-figure.html figure=drawer lang="en" %}

At decision three the SO-101 lifts the block above the drawer lip before moving right and releasing it near the bottom. At decision seven the NexArm braces the flat top inside the raised edge. Only then does the SO-101 push the drawer shut. Each arm can share the TCP convention while following a different path. The platforms also differ in reach, camera setups and training exposure, so the comparison cannot isolate the contribution of that convention. [Fig. 16](https://arxiv.org/pdf/2612.44337v1#page=21)

### Which results used additional training?

| Setting | Evaluation unit | DM1-Flash and comparisons |
| --- | --- | --- |
| Offline vision and language | 13 benchmarks, equal weight | 76.39 out of 100 vs. 74.35 for PhysBrain 1.5. [Table 3](https://arxiv.org/pdf/2612.44337v1#page=22) |
| Physical RoboChallenge Zero | Four single-arm and four bimanual tasks, five trials each | 35% success vs. 70% for GPT-6.3 Astra. Mean time per trial was 166.13 vs. 754.35 s. [Table 4](https://arxiv.org/pdf/2612.44337v1#page=23) |
| Simulated LIBERO-PRO | 40 tasks × five perturbation types × 50 episodes | 75.14% success vs. 73.00% for RageVLA n1 and 53.20% for π₀.₅. [Table 5](https://arxiv.org/pdf/2612.44337v1#page=25) |
| Simulated RoboLab | 120 tasks under the standard protocol | 61.25% success vs. 61.00% for TG-WGI-RSI. [Table 6](https://arxiv.org/pdf/2612.44337v1#page=25) |
| RoboDojo-Sim | 42 tasks, equal weight for five capability groups | 35.03% mean success vs. 22.48% for GPT-6 Astra. The progress score for DM1-Flash was 44.41. [Table 7](https://arxiv.org/pdf/2612.44337v1#page=25) |
| Simulated Unitree G1 in LocoManiLab | 234 tasks after supervised fine-tuning | 50.3% success vs. 47.9% for XR-1. [Table 8](https://arxiv.org/pdf/2612.44337v1#page=27) |

The first five rows used DM1-Flash without benchmark-specific fine-tuning. The last combines two policies trained separately on 50 atomic and 50 compositional tasks. The 100 familiar tasks reached 87.7%. Success fell to 22.9% on 123 new goals in familiar scenes and 15.5% on 11 tasks in new scenes. That split matters if the intended job combines walking to a refrigerator and opening it in an unfamiliar kitchen. [§6.6 and Fig. 19](https://arxiv.org/pdf/2612.44337v1#page=26)

## Further Analysis

For grasp recovery, I would adopt the separation between the visible evidence of a miss and the short motion that sets up another attempt.

**Limitation (my reading).** [Figure 13](https://arxiv.org/pdf/2612.44337v1#page=16) leaves open whether generating a plan helps enough to justify waiting for it during contact.

**Proposed check.** Repeat pushing and wiping from matched layouts with Thinking, Non-Thinking and Non-Thinking delayed to match the measured Thinking latency. Keep the action prefix and timeout fixed, then compare full success, time to first motion and successes per hour including failures.

### Related Papers

- [π₁ checks task progress and updates hand motion on different schedules](/paper/p/pi1/)
- [PlanSpan learns how many of 50 proposed actions to execute before looking again](/paper/p/2612.36206/)
- [Twin-DAgger uses the moment of a human takeover to generate simulated corrections](/paper/p/2612.33920/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Gripper가 닫히는 장면만으로는 컵을 잡았는지 알기 어렵다. 들어 올렸을 때 컵도 따라오는지 봐야 한다.
- **기여.** DM1-Flash는 최근 영상을 보고 왜 컵을 놓쳤는지 판단한 뒤, 다시 잡을 계획과 실제 동작을 하나의 policy에서 만든다.
- **Novelty.** 판단 근거는 여러 단계를 내다볼 수 있지만, 글로 쓴 계획과 학습에 쓰는 연속 동작은 시연의 같은 짧은 구간에 맞춘다.
- **검증.** 실물 로봇 178개 task를 모드별로 534회씩 시도했다. Explicit reasoning을 켜자 success rate가 54.87%에서 62.92%로 올랐다.
- **한계.** 동작 18종 가운데 6종에서는 성적이 떨어졌다. 계획을 기다리는 시간이 결과에 미친 영향은 따로 측정하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손가락은 언제 닫아야 할까?

왼쪽에 있는 컵을 집으라는 지시를 받았다. 왼쪽 gripper가 분홍색 컵 안으로 내려가 손가락을 닫고 올라온다. 컵은 탁자에 그대로 남았다. 놓쳤다는 사실은 여기서 알 수 있다. 다시 어떻게 잡을지 정하려면 단서가 하나 더 필요하다. 앞서 찍힌 wrist camera 영상을 보니 두 손끝이 모두 컵 안으로 들어갔다. 이 위치에서 손가락을 더 세게 닫아도 그 사이에 컵 벽이 걸릴 수 없다. [실물 로봇의 동작 순서, Fig. 14d](https://arxiv.org/pdf/2612.44337v1#page=19)

약 50억 개의 parameter를 가진 DM1-Flash는 Thinking 모드에서 두 종류의 문장을 만든다. **Thinking**에서는 빈손으로 올라온 결과를 앞서 본 손가락 위치와 연결한다. **Answer**에는 바로 다음 짧은 구간에 왼팔이 할 일을 적는다. 우선 컵 위로 충분히 빠져나온 뒤 손가락을 벌린다. 오른쪽으로 이동하면서 내려가 한 손가락은 테두리 안쪽에, 다른 손가락은 바깥쪽에 둔다. 논문에 실린 계획은 여기까지다. 이후 영상에서 두 손가락이 컵 벽을 집고 컵도 함께 올라온다. 그제야 들어 올리기에 성공했다고 판단할 수 있다. 논문에 동작의 결과는 나오지만 어느 높이까지 들어야 하는지, 이 시도를 언제 끝내는지 정한 규칙은 실려 있지 않다.

바구니 속 빨간 블록은 상황이 다르다. 아랫줄 첫 두 장은 같은 순간을 찍었다. 오른쪽 wrist camera로 내려다보면 블록은 두 손가락 사이의 거의 한가운데에 있다. 왼쪽 wrist camera로 옆에서 보니 손끝과 블록 윗면 사이에 틈이 남아 있다. 오른팔은 손가락을 벌린 채로 더 내려가 블록 양옆에 손끝을 댄다. 그다음 손가락을 닫고 블록을 바구니 테두리보다 높이 들어 올린다. 컵에서는 시간에 따른 변화를 보고 실패를 알아챘다. 블록에서는 두 방향에서 동시에 찍힌 영상을 대조해 접촉 전에 실패할 위험을 알아챘다. 논문은 두 판단의 근거로 영상을 제시하며 action expert의 입력에 tactile 신호를 명시하지 않는다. [§6.2.2](https://arxiv.org/pdf/2612.44337v1#page=19)

### 나중에 일어난 일을 아는 모델이 지금의 판단을 가르치려면

시연에 설명을 붙이는 offline annotator는 처음부터 끝까지 영상을 볼 수 있다. 나중에 컵이 들리는 장면을 미리 보면 손가락이 닫히는 순간에 이미 잡기에 성공했다고 기록할 수 있다. 이렇게 배운 로봇은 정작 컵을 놓쳤을 때 필요한 확인을 건너뛸 수 있다.

저자들은 annotation을 두 번에 나눴다. 먼저 multimodal model에는 지시, 이전 keyframe과 현재 영상만 주고 물체 상태와 이미 끝낸 단계를 기록하게 한다. 그 뒤에야 이후 동작과 영상을 보고 시연자가 무엇을 하려 했는지 추론하게 한다. 이미 끝낸 단계와 현재 상태를 기술할 때는 반드시 첫 기록에서 근거를 찾아야 한다. [§2.2, pp. 3–4](https://arxiv.org/pdf/2612.44337v1#page=3)

학습 자료에 나온 지우개를 보자. 손목과 함께 움직이는 영상에서는 지우개와 옆에 놓인 클립이 한꺼번에 움직이는 듯하다. 옆에서 찍은 영상을 보면 손목만 올라가고 지우개는 책상에 남았다. 다시 손목 영상을 보니 손가락이 지우개 끝에 치우쳐 있었고 양옆을 감쌀 만큼 깊이 내려가지도 않았다. 시연자는 손가락을 벌릴 공간을 확보한 뒤 가운데에 맞춰 다시 잡는다. 컵에서는 테두리 쪽으로, 지우개에서는 가운데 쪽으로 옮겨야 한다. 두 사례에서 저자들이 공통으로 짚은 단서는 손끝이 물체의 어느 부분에 있었느냐다. [학습 사례, Fig. 2c](https://arxiv.org/pdf/2612.44337v1#page=5) · [두 사례의 비교, p. 19](https://arxiv.org/pdf/2612.44337v1#page=19)

어느 물체를 고를지 가르칠 때도 답을 먼저 알아 버릴 위험이 있다. 포장에 적힌 글자를 찾아야 한다면 지시에서 목표 문구를 가리고 화면에 보이는 글자를 모두 읽힌 뒤 온전한 지시를 보여 준다. 물체 배치나 지시의 조건을 바꾼 counterfactual example도 만든다. 실제 시연에서는 wrist camera로 뚜껑에 적힌 알코올 75%라는 문구를 확인한다. 이어서 넓은 화면을 보고 어느 포장지의 몸통을 양옆에서 잡아야 하는지 정한다. [Fig. 2b](https://arxiv.org/pdf/2612.44337v1#page=5)

목적지가 맞아도 지금 할 동작의 설명은 틀릴 수 있다. 사탕 통을 가운데 수납함에 세워 둔 같은 종류의 통 옆에 놓아야 한다. 그런데 곧장 가면 칸막이에 걸린다. 지금 시연자는 손가락을 닫은 채 통을 뒤로 빼고 있다. 여기에 가운데 칸에 통을 넣으라는 문장을 붙이면 반대 방향으로 움직이는 법을 가르치게 된다. 그래서 Thinking에서는 왜 가운데 칸이 목적지인지 설명하고, Answer에서는 지금 통을 뒤로 빼는 동작을 기술한다. Action expert가 학습하는 시연 구간도 통을 뒤로 빼는 바로 그 구간이다. [Fig. 2a](https://arxiv.org/pdf/2612.44337v1#page=5) · [§2.3](https://arxiv.org/pdf/2612.44337v1#page=6)

### 문장으로 세운 계획이 연속 동작으로 이어지는 과정

저자들은 1인칭 영상, Universal Manipulation Interface(UMI)로 수집한 기록, 로봇 trajectory 등을 합쳐 100만 시간이 넘는 embodied data에 multimodal corpus를 더했다. Hardware timestamp로 카메라별 frame과 로봇 상태의 시간을 맞춘다. 검사를 통과한 시연 구간은 동작을 가르치는 데 쓴다. 이 중 일부에만 판단 근거와 계획을 기록하고, 조작자가 개입한 구간 주변에서는 더 촘촘하게 표본을 뽑는다. [§3.1](https://arxiv.org/pdf/2612.44337v1#page=6) · [Fig. 3](https://arxiv.org/pdf/2612.44337v1#page=7)

{% assign architecture = page.figures[1] %}{% include paper-figure.html figure=architecture lang="ko" %}

찬장에 그릇을 넣는 시연을 보면 과거의 한 시점마다 외부 카메라와 좌우 wrist camera가 동시에 찍은 영상 세 장이 있다. 4B vision–language backbone은 시간순으로 놓인 관측과 지시를 읽는다. 학습할 때는 앞에 나온 token을 보고 다음 token을 예측한다. 학습 대상으로 고른 token의 negative log probability를 평균한 language loss를 줄이면서 Thinking과 Answer를 순서대로 쓰는 법을 익힌다. [Fig. 5와 Eq. 2](https://arxiv.org/pdf/2612.44337v1#page=8)

연속 동작을 만드는 0.8B action expert는 backbone의 여러 층에서 나온 표현을 받는다. Thinking 모드에서는 영상과 지시, 방금 생성한 문장의 정보가 모두 들어간다. 이 경계에서 action loss의 gradient를 끊는다. 동작 예측 오차가 backbone까지 전파되지 않아도 language loss는 계속 backbone을 갱신한다.

Action expert는 팔과 gripper, 이동 베이스가 할 동작을 한 번에 묶어 action chunk로 예측한다. 이때 학습 방법이 conditional flow matching이다. 시연자가 보여 준 동작을 a라 하자. H개 시점마다 D개 좌표가 있어 H행 D열이다. 같은 크기의 표준 Gaussian noise ε을 뽑아 flow time s에서 (1 − s)a + sε을 입력으로 만든다. 맞혀야 할 velocity는 ε − a다. Action expert는 잡음이 섞인 동작과 s, backbone이 준 정보를 보고 이 값을 예측하며 weighted squared error를 줄인다. 여기서 velocity는 잡음을 더해 갈 때 동작 시퀀스 전체가 어떻게 바뀌는지를 나타낸다. 실제 동작을 생성할 때는 s = 1인 잡음에서 시작해 s = 0까지 **거꾸로 적분**한다. [Eqs. 3–6](https://arxiv.org/pdf/2612.44337v1#page=9)

이제 각 행을 로봇의 움직임으로 해석할 기준이 필요하다. 아무것도 잡지 않은 gripper를 거의 닫고 양쪽 패드가 물체에 닿을 두 점의 중간을 tool center point(TCP)로 삼는다. 물체에 다가가는 방향이 +X, 손가락이 벌어지는 축이 Y다. Wrist camera가 있으면 영상 왼쪽에 보이는 손가락 쪽을 +Y로 둔다. 로봇 base frame에서 본 TCP pose를 T라 하면 k번째 행에서 쓸 상대 pose는 T(t)⁻¹ T(t+k)다. 모든 행이 시점 t의 기준을 공유한다. Gripper에는 벌어진 폭이 얼마나 변해야 하는지 알려 준다. 이렇게 하면 기종이 달라도 앞으로 다가가는 동작의 부호가 같다. [§3.2, Eq. 1과 Fig. 4](https://arxiv.org/pdf/2612.44337v1#page=7)

두 번째 학습 단계에서는 MuJoCo와 Isaac Sim에서 1,564개 task를 수행한다. 물체 pose와 접촉 상태를 지켜보는 expert policy가 로봇이 멈칫하거나 목표에서 벗어나면 그 상태부터 대신 움직인다. 성공한 rollout에서 교정 동작과 당시의 영상 이력을 뽑아 replay buffer에 넣는다. 이때 모은 교정과 기존 offline data에서 각각 구한 flow matching loss를 가중합해 action expert를 갱신하고 다시 실행한다. 여기서 simulator의 접촉 정보는 expert가 언제 개입할지 결정하는 데 쓰인다. [§4.3과 Eq. 7](https://arxiv.org/pdf/2612.44337v1#page=9)

### 로봇이 다시 장면을 보는 시점

{% assign inference = page.figures[2] %}{% include paper-figure.html figure=inference lang="ko" %}

Non-Thinking에서는 두 종류의 문장 생성을 모두 생략한다. 영상과 지시를 인코딩한 결과가 바로 action expert로 간다. 어느 모드를 쓰든 backbone 여덟 층의 key–value cache를 재사용해 Euler 적분을 열 번 하면 **50개 시점의 동작**이 나온다. 로봇은 그중 맨 앞 몇 개만 실행한 뒤 새 영상을 읽고 TCP 기준도 최신 pose로 바꾼다. 컵이 따라오지 않았다는 사실을 다음 관측에서 알 수 있는 이유다. 논문은 정확히 몇 개를 먼저 실행하는지, 제어 주파수와 좌표의 수치 단위가 무엇인지, 공통으로 쓰는 D가 얼마인지 밝히지 않았다. [§5.2와 Fig. 8](https://arxiv.org/pdf/2612.44337v1#page=12)

RTX 4090 한 장에서 Thinking으로 모델을 한 번 호출할 때 걸리는 시간의 88.2%가 token을 하나씩 만드는 데 쓰였다. 이 시간을 줄이는 방법이 speculative decoding이다. 직전 최대 여섯 번의 판단 기록에서 지금까지 쓴 문장의 끝부분과 일치하는 곳을 찾아 뒤에 나오는 token을 후보로 가져온다. Backbone은 새 관측을 반영해 후보들을 한꺼번에 검증한다. 처음 어긋난 token은 새 예측으로 바꾸고 그 뒤 후보는 버린다. Replay 312회에서 token과 동작이 기존 방식의 결과와 비트 단위까지 일치했다. 저자들이 보고한 1.09~1.68배는 모델 호출 한 번을 기준으로 한 속도 향상이다. [Decoding과 replay, pp. 11–12](https://arxiv.org/pdf/2612.44337v1#page=11)

## 검증 결과

### 컵을 다시 잡은 사례는 다른 작업에서도 통할까?

저자들은 학습에 쓰지 않은 실물 로봇 task 178개를 골라 각각 세 가지 초기 배치에서 시험했다. Task별 시연이나 fine-tuning 없이 지시를 끝까지 수행해야 그 trial을 성공으로 센다. 같은 DM1-Flash에서 두 종류의 문장 생성을 켜자 success rate가 54.87%에서 62.92%로 올랐다. 저자들이 보고한 Thinking 성공 횟수는 336회다. 필자가 계산한 결과, 소수 둘째 자리까지 표시한 Non-Thinking 수치는 534회 중 293회에 해당한다. 성공이 총 43건, 비율로는 8.05%p 늘었다. 이 두 합계만으로는 개별 실패가 성공으로 바뀐 경우와 성공이 실패로 바뀐 경우가 각각 몇 건인지 알 수 없다. [평가 조건, §6.1](https://arxiv.org/pdf/2612.44337v1#page=12) · [모드 비교, §6.2.1](https://arxiv.org/pdf/2612.44337v1#page=16)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="ko" %}

밀기는 57.1%에서 82.5%로 올랐다. 닦기는 40.0%에서 23.3%로, 당기기는 23.8%에서 9.5%로 떨어졌다. 저자들은 뒤의 두 동작에서는 물체 상태가 바뀔 때마다 움직임을 자주 조정해야 한다고 설명한다. 이 실험에서는 action expert가 받는 정보와 움직이기 전에 필요한 계산량이 함께 달라진다. 두 모드의 지연을 맞춘 비교가 없어 무엇이 닦기 성적을 떨어뜨렸는지 분리하기 어렵다.

Thinking에서 동작 18종 중 12종, generalization 조건 17개 중 15개의 성적이 올랐다. 하나의 task에 여러 label이 붙을 수 있다. 잠긴 자물쇠처럼 물체 상태를 보고 대상을 골라야 하는 조건은 55.6%에서 80.6%로 올랐다. 반면 Correction으로 분류한 조건은 33.3%에서 37.0%로 올랐다. 이 행은 해당 조건에서 지시 전체를 끝낸 비율이다. 한 번 잡기에 실패한 로봇이 다시 시도해 성공할 확률은 이 수치만으로 알 수 없다. [분류, Fig. 9](https://arxiv.org/pdf/2612.44337v1#page=13) · [결과, Fig. 13](https://arxiv.org/pdf/2612.44337v1#page=16)

앞서 한 일을 기억해야 하는 조건에서는 10%에서 30%로 올랐다. 어떤 정보를 다음 판단까지 간직해야 하는지는 별도의 펜 사례에서 볼 수 있다. 파란 펜을 꽂은 뒤 ‘다른 펜’을 빼서 탁자에 놓으라는 지시다. 처음에는 초록 펜만 꽂혀 있다. 왼쪽 gripper가 파란 펜을 놓고 물러선 뒤에도 두 펜이 모두 꽂혀 있다. 이제 첫 단계가 끝났다고 판단하고 초록 펜 쪽으로 다가갈 수 있다. 손가락 사이에 색이 옅은 펜 뚜껑이 보이자 손가락을 닫는다. 파란 펜과 펜꽂이 테두리에 닿지 않게 살짝 뒤로 빼며 들어 올린 뒤 초록 펜만 탁자에 놓는다. [Fig. 14c](https://arxiv.org/pdf/2612.44337v1#page=18)

### 한 시간에 지시를 가장 많이 끝낸 시스템은?

| 실물 로봇 · 시스템별 534회 | Success rate | 평균 진척도 | 성공한 trial 평균 시간 | 시간당 성공 건수 |
| --- | ---: | ---: | ---: | ---: |
| DM0.5 | 24.16% | 39.06% | 63.29초 | 미보고 |
| Skydive | 34.27% | 57.51% | 264.71초 | 3.94 |
| GPT-6.3 Astra | 74.16% | 90.29% | 1,028.37초 | 2.26 |
| DM1-Flash | 62.92% | 83.15% | 64.25초 | 24.86 |

[Table 1](https://arxiv.org/pdf/2612.44337v1#page=13)은 진척도에는 모든 시도를 넣고, 시간에는 각 시스템이 성공한 시도만 넣어 평균을 구했다. 한 시간 3,600초를 64.25초로 나누면 약 56건이 나온다. 성공한 시도에만 한 시간을 전부 쓴다고 가정한 계산이다. 실패에 쓴 시간까지 포함한 [Fig. 10](https://arxiv.org/pdf/2612.44337v1#page=14)의 값은 24.86건이다. 주어진 시도 중 더 많이 성공한 쪽은 Astra였고, 이 규칙으로 시간당 더 많이 끝낸 쪽은 DM1-Flash였다.

Skydive는 메인 화면, 양쪽 wrist camera 영상, 3D 모델, 양팔의 pose와 gripper 폭을 표시한 브라우저에서 단축키로 로봇을 움직였다. 총 15분이 지나거나 의미 있는 진전 없이 연속 10분이 지나면 먼저 충족한 조건에 따라 그 시도를 끝냈다. Astra는 30분이 넘고 완료까지 여러 단계가 남았을 때 timeout으로 처리했다. 논문은 이 평가 전체에 공통으로 적용한 timeout이나 단일 로봇 팔 기종을 제시하지 않는다. 시스템 사이의 시간 차이에는 policy와 함께 조작 인터페이스와 종료 규칙의 차이도 들어 있다. [실험 절차, p. 13](https://arxiv.org/pdf/2612.44337v1#page=13)

### 서로 다른 두 팔을 붙여도 같은 동작을 할 수 있을까?

별도 실험에서는 로봇을 여덟 가지로 구성해 기종별 fine-tuning 없이 같은 78개 task를 맡겼다. DOS W1과 Franka, ALOHA는 학습 자료에 있었다. DM0.5에서 DM1-Flash로 바꾸자 DOS W1의 success rate는 53.85%에서 88.46%로, Franka는 34.62%에서 69.23%로 올랐다. Dual ARX5, Dual PiperX, YAM, 한 팔로 구성한 SO-101의 경우 비슷한 기종으로 수집한 소량의 공개 자료가 있었다. 평가에 쓴 카메라와 작업 공간 배치는 공개 자료를 수집한 환경과 달랐다. 이 네 구성에서 DM0.5는 한 번도 성공하지 못했다. DM1-Flash의 성적은 Dual PiperX의 33.33%부터 YAM의 60.26%까지 차이가 났다. [학습 자료의 범위, p. 19](https://arxiv.org/pdf/2612.44337v1#page=19)

서로 다른 기종으로 양팔을 구성한 로봇은 학습 자료에 한 대도 없었다. 왼쪽 SO-101과 오른쪽 NexArm을 조합했을 때 DM0.5의 success rate는 0%, DM1-Flash는 23.08%였다. 이 조합에서 DM1-Flash의 평균 진척도는 49.49%였다. 여기서는 task 수만 제시했고 각각 몇 번 반복했는지는 밝히지 않았다. [§6.3과 Table 2](https://arxiv.org/pdf/2612.44337v1#page=20)

{% assign drawer = page.figures[4] %}{% include paper-figure.html figure=drawer lang="ko" %}

세 번째 판단에서 SO-101은 블록을 서랍 턱보다 높이 들어 올린 뒤에야 오른쪽으로 옮겨 바닥 근처에서 놓는다. 일곱 번째 판단에서는 NexArm이 서랍장 위의 솟은 가장자리를 피해 안쪽의 평평한 면을 먼저 누른다. 그제야 SO-101이 서랍을 밀어 닫는다. 두 팔이 같은 TCP 규칙을 쓰면서 각자 다른 경로를 따를 수 있다. 다만 로봇마다 팔이 닿는 범위, 카메라 구성, 학습 중 접한 자료의 양도 달라 이 비교에서 TCP 규칙의 기여만 떼어 내기는 어렵다. [Fig. 16](https://arxiv.org/pdf/2612.44337v1#page=21)

### 어떤 결과에 추가 학습이 들어갔을까?

| 환경 | 평가 단위 | DM1-Flash와 비교 대상 |
| --- | --- | --- |
| Offline vision–language | 13개 benchmark를 같은 비중으로 평균 | 100점 만점에 76.39점, PhysBrain 1.5는 74.35점. [Table 3](https://arxiv.org/pdf/2612.44337v1#page=22) |
| 실물 RoboChallenge Zero | 한 팔과 양팔 task 각각 4개, task당 5회 | Success rate 35%, GPT-6.3 Astra 70%. Trial당 평균 시간은 각각 166.13초와 754.35초. [Table 4](https://arxiv.org/pdf/2612.44337v1#page=23) |
| Simulation · LIBERO-PRO | 40개 task × 5종의 변화 조건 × 50회 | Success rate 75.14%, RageVLA n1 73.00%, π₀.₅ 53.20%. [Table 5](https://arxiv.org/pdf/2612.44337v1#page=25) |
| Simulation · RoboLab | 표준 절차로 평가한 120개 task | Success rate 61.25%, TG-WGI-RSI 61.00%. [Table 6](https://arxiv.org/pdf/2612.44337v1#page=25) |
| RoboDojo-Sim | 42개 task를 역량 5종으로 나눠 같은 비중으로 평균 | 평균 success rate 35.03%, GPT-6 Astra 22.48%. DM1-Flash의 진척도 점수는 44.41점. [Table 7](https://arxiv.org/pdf/2612.44337v1#page=25) |
| Simulation · LocoManiLab의 Unitree G1 | Supervised fine-tuning 뒤 234개 task로 평가 | Success rate 50.3%, XR-1 47.9%. [Table 8](https://arxiv.org/pdf/2612.44337v1#page=27) |

앞의 다섯 행에서는 DM1-Flash를 해당 benchmark에 맞춰 따로 학습하지 않았다. 마지막 행은 단일 동작 task 50개와 복합 task 50개에 각각 맞춰 학습한 두 policy의 결과를 합쳤다. 학습에서 본 100개 task의 success rate는 87.7%였다. 익숙한 장면에서 새로운 목표를 준 123개 task는 22.9%, 새로운 장면의 11개 task는 15.5%로 낮아졌다. 낯선 부엌에서 냉장고까지 걸어가 문을 여는 일을 맡기려 한다면 이 구분이 중요하다. [§6.6과 Fig. 19](https://arxiv.org/pdf/2612.44337v1#page=26)

## 추가 분석

잡기에 실패한 로봇에게 재시도를 가르칠 때, 필자는 실패를 확인한 시각적 근거와 다음 시도를 준비하는 짧은 동작을 나눠 기록하는 설계를 가져오고 싶다.

**한계(필자의 판단).** [Fig. 13](https://arxiv.org/pdf/2612.44337v1#page=16)만으로는 물체에 닿아 있는 동안 계획을 기다릴 만큼 그 계획이 도움이 되는지 판단하기 어렵다.

**확인 제안.** 초기 배치를 맞춘 밀기와 닦기에서 Thinking, Non-Thinking, 응답 시점이 Thinking의 실측값과 같도록 지연을 추가한 Non-Thinking을 비교한다. 한 번에 실행할 동작 수와 timeout을 고정하고, 지시 전체의 success rate와 첫 동작까지 걸린 시간, 실패 시간을 포함한 시간당 성공 건수를 함께 측정한다.

### 관련 논문

- [π₁이 작업 진척도와 손의 움직임을 서로 다른 주기로 갱신하는 방식](/paper/p/pi1/)
- [PlanSpan이 예측한 동작 50개 중 몇 개를 실행하고 다시 관측할지 학습하는 방법](/paper/p/2612.36206/)
- [Twin-DAgger가 사람이 조작에 개입한 순간을 기준으로 simulation에서 교정 동작을 만드는 과정](/paper/p/2612.33920/)
