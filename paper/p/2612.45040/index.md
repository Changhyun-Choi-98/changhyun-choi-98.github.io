---
layout: paper-brief
nav_exclude: true
section: paper
title: "AlphaBrain 2.0: A Brain-Inspired Embodied Foundation Model with Ultra-Long Memory and Safe Control"
description: "AlphaBrain 2.0 keeps unexecuted actions out of SynapMem. On partially observed tasks, resetting memory each call cut relative success from 2.43× to 0.41×."
paper_id: "arxiv:2612.45040"
permalink: /paper/p/2612.45040/
comment_id: paper-2612.45040
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["AI2 Robotics XLab Team"]
affiliations: ["AI2 Robotics", "The Chinese University of Hong Kong", "Harbin Institute of Technology, Shenzhen", "Peking University", "Xi’an Jiaotong University", "The Hong Kong University of Science and Technology (Guangzhou)", "The Hong Kong University of Science and Technology"]
venue: "arXiv preprint (cs.RO), 2026"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.45040v1
aliases: ["AlphaBrain 2.0", "SynapMem", "AlphaBot 2", "Ego2Robot"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.45040v1
summary: "AlphaBrain 2.0 predicts 50 actions, executes 16 and keeps all action predictions out of its memory updates. On tasks with hidden state, carrying that memory gave 2.43 times the success rate of a policy trained without it, at about twice the inference time per call in a separate timing test."
summary_ko: "AlphaBrain 2.0은 action 50개를 예측해 16개만 실행하고, memory를 갱신할 때는 예측한 action을 모두 제외한다. 현재 관측만으로 풀기 어려운 과제에서 success rate는 memory 없이 학습한 policy의 2.43배였고, 별도 측정에서 호출당 inference 시간은 약 두 배였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.failure-detection, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model, family.vla]
featured_tags: [family.vla, agent.episodic-memory, mechanism.flow-matching, object.partial-observability, metric.real-robot-success-rate]
conditions:
  - label: "Robot and handheld UMI demonstrations · segment boundaries and action labels"
    source: "§§2.1–2.2 and 7.1, Figs. 10, 12 and 28, Tables 2 and 18–19"
    tags: [methodrole.proposed-method, datasource.real-world-data, datasource.robot-demonstrations, datasource.human-demonstrations, collectionmethod.teleoperation, collectionmethod.human-annotation, dataunit.trajectory, annotation.action-label, annotation.language-instruction, modality.rgb, modality.proprioception, dataquality.label-quality, dataquality.annotation-agreement, probe.input-perturbation, protocol.offline-evaluation, exposure.held-out, split.episode-split]
  - label: "Ego2Robot · retarget human video and certify bimanual trajectories"
    source: "§2.3, Figs. 15–16, pp. 20–23"
    tags: [methodrole.proposed-method, datasource.human-video, datasource.synthetic-data, collectionmethod.synthetic-generation, alignment.cross-embodiment, sim.mujoco, armmodel.ur5e, armmodel.xarm-7, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, object.rigid-object, object.deformable-object, protocol.offline-evaluation]
    sensors:
      - [cameraview.egocentric, modality.rgb, origin.measured, stage.data-collection]
      - [modality.depth, origin.estimated, stage.training-only]
  - label: "Stage 1 · joint training on Robot, UMI, Ego and Simulation"
    source: "§§2.4, 3.2, 4.1–4.2 and 5.1, Table 5, Fig. 23, Eqs. 35–39"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, adapt.module-addition, adapt.input-extension, family.vlm, backbone.transformer, backbone.dit, mechanism.flow-matching, mechanism.autoregression, fusion.cross-attention, objective.velocity-prediction, objective.next-token-prediction, learning.imitation-learning, learning.supervised-learning, trainstage.pretraining, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.simulation-data, datasource.synthetic-data, dataunit.trajectory, dataquality.coverage, dataquality.calibration, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, frame.camera-frame]
    sensors:
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "Statistics-guided sampling versus random sampling · DP, π₀.₅ and X-VLA on RoboTwin"
    source: "§3.3 and Fig. 22a, p. 38"
    tags: [methodrole.ablation, modelname.diffusion-policy, modelname.pi0-5, evalenv.simulation, trainstage.post-training, probe.controlled-ablation, dataquality.downstream-utility, metric.success-rate]
  - label: "Statistics-guided sampling versus random sampling · DP and π₀.₅ on RoboCasa"
    source: "§3.3 and Fig. 22b, p. 38"
    tags: [methodrole.ablation, modelname.diffusion-policy, modelname.pi0-5, evalenv.simulation, trainstage.post-training, probe.controlled-ablation, dataquality.downstream-utility, metric.success-rate]
  - label: "Stage 2 · sequence training for SynapMem with the base policy frozen"
    source: "§§4.3, 5.2–5.3 and 7.3, Fig. 25, Eqs. 20–23 and 40–41, Table 20b"
    tags: [methodrole.proposed-method, agent.episodic-memory, trainstage.pretraining, adapt.frozen-backbone, adapt.module-addition, backbone.mlp, fusion.gating, mechanism.flow-matching, objective.velocity-prediction, objective.reconstruction, dataunit.trajectory, acceleration.caching, metric.training-time, metric.memory-footprint]
  - label: "DiT inference · optional spatial goals, asynchronous subtask correction and denoising uncertainty"
    source: "§§4.1–4.5 and 7.4, Figs. 23–25, Table 10, Eqs. 32–34, Table 21a"
    tags: [methodrole.proposed-method, system.hierarchical-policy, agent.subgoal-planning, agent.episodic-memory, modality.language, modality.proprioception, backbone.dit, mechanism.flow-matching, inference.multi-step, inference.sampling, execution.action-chunking, execution.receding-horizon, metric.latency]
  - label: "Alternative spiking action head with binary gating"
    source: "§4.4.2, Eqs. 24–31"
    tags: [methodrole.proposed-method, mechanism.flow-matching, objective.velocity-prediction, backbone.rnn, fusion.film, fusion.gating, goal.energy-efficiency]
  - label: "Tabletop memory diagnostics · full SynapMem"
    source: "§7.2, Fig. 29, pp. 60–61"
    tags: [methodrole.proposed-method, scenario.tabletop, agent.episodic-memory, object.partial-observability, object.occlusion, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Tabletop memory diagnostics · zero gate throughout adaptation"
    source: "§7.2, Fig. 29, No memory"
    tags: [methodrole.baseline, probe.matched-baseline, ablation.data-matched, scenario.tabletop, object.partial-observability, object.occlusion, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Tabletop memory diagnostics · random memory initialization before downstream training"
    source: "§7.2, Fig. 29, w/o Stage 2"
    tags: [methodrole.ablation, agent.episodic-memory, probe.controlled-ablation, scenario.tabletop, object.partial-observability, object.occlusion, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Tabletop memory diagnostics · reset the adapted policy before every call"
    source: "§7.2, Fig. 29, Reset each step"
    tags: [methodrole.ablation, agent.episodic-memory, probe.controlled-ablation, scenario.tabletop, object.partial-observability, object.occlusion, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Single GPU · fixed-size SynapMem for up to 16,384 calls on held-out three-view observations"
    source: "§7.3, Fig. 30 and Table 20a"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, armcount.bimanual, cameraview.multi-view, scenario.long-horizon, agent.episodic-memory, metric.latency, metric.memory-footprint, protocol.offline-evaluation, exposure.held-out]
  - label: "Single GPU · no memory, previous images or synthetic tokens added to the same base model"
    source: "§7.3, Fig. 30 and Table 20a"
    tags: [methodrole.baseline, evalenv.software-benchmark, metric.latency, metric.memory-footprint, protocol.offline-evaluation, probe.matched-baseline]
  - label: "Simulation · LIBERO and LIBERO-Plus"
    source: "§6.1.1, Tables 13–14"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, armcount.single-arm, scenario.tabletop, trainstage.fine-tuning, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Simulation · Aloha-AgileX, RoboTwin 2.0, clean training and held-out clean and randomized scenes"
    source: "§6.1.2, Tables 15 and 25"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.rgb, trainstage.fine-tuning, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, execution.action-chunking, protocol.closed-loop-rollout, split.scene-split, exposure.held-out, goal.generalization, metric.success-rate]
  - label: "Simulation · mobile kitchens in RoboCasa365, including 16 unseen composite tasks"
    source: "§6.1.3, Table 16"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, embodiment.mobile-manipulator, task.mobile-manipulation, trainstage.fine-tuning, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, exposure.zero-shot, unseen.unseen-task, metric.success-rate]
  - label: "Simulation · ARX-X5, 42 RoboDojo tasks across three layouts"
    source: "§6.1.4, Tables 17 and 26"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, armcount.bimanual, scenario.long-horizon, task.insertion, task.folding, task.pouring, object.tight-tolerance, trainstage.fine-tuning, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.task-score, metric.success-rate]
  - label: "Simulation · published π₀.₅ comparison on LIBERO"
    source: "Table 13"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, modelname.pi0-5, metric.success-rate]
  - label: "Simulation · published π₀.₅ comparison on RoboTwin 2.0"
    source: "Table 15"
    tags: [methodrole.baseline, evalenv.simulation, bench.robotwin-2-0, modelname.pi0-5, metric.success-rate]
  - label: "Simulation · published π₀.₅ and GR00T N1.7 comparisons on RoboDojo"
    source: "Table 17"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, modelname.pi0-5, modelname.gr00t-n1-7, metric.task-score, metric.success-rate]
  - label: "Physical AlphaBot 2 · eight tasks, ten trials each"
    source: "§6.2 and Fig. 26"
    tags: [methodrole.proposed-method, evalenv.real-robot, task.pick-and-place, task.handover, scenario.tabletop, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical AlphaBot 2 · π₀.₅ on the same eight tasks"
    source: "§6.2 and Fig. 26"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, task.pick-and-place, task.handover, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical AlphaBot 2 · GR00T N1.7 on the same eight tasks"
    source: "§6.2 and Fig. 26"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, evalenv.real-robot, task.pick-and-place, task.handover, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical AlphaBot 2 · progress across seven cocktail milestones over ten trials"
    source: "§6.2 and Fig. 27"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.bimanual, scenario.long-horizon, scenario.multi-stage, task.pouring, execution.closed-loop, protocol.closed-loop-rollout, metric.task-score]
    sensors:
      - [cameraview.head-camera, origin.measured, stage.offline-assessment]
figures:
  - image: /paper/p/2612.45040/images/fig23-architecture.png
    alt:
      en: "Three camera views and an instruction feed the vision-language backbone. Two branches share its features and use SynapMem differently."
      ko: "카메라 세 대의 영상과 지시를 받은 vision-language backbone의 feature를 두 branch가 공유하고, 서로 다른 방식으로 SynapMem에 접근한다."
    caption:
      en: "Start at the plate in the bottom row. An optional point, pose or image specifies the goal. Above the backbone, the left branch reads the previous memory to generate actions and the right branch prepares the next memory."
      ko: "맨 아래 접시에서 시작해 보자. Point, pose, image로 목표를 더 구체적으로 지정할 수 있다. Backbone 위 왼쪽 branch는 이전 memory를 읽어 action을 만들고 오른쪽 branch는 다음에 쓸 memory를 갱신한다."
    locator: "Fig. 23 · PDF p. 40"
    source: https://arxiv.org/pdf/2612.45040v1#page=40
  - image: /paper/p/2612.45040/images/fig27-mixing.png
    alt:
      en: "Head-camera views of AlphaBot 2 pouring tea, closing, shaking and opening the shaker, pouring into a cup and cleaning up."
      ko: "AlphaBot 2가 차를 붓고 셰이커를 닫아 흔들고 연 뒤 컵에 따르고 정리하는 과정을 담은 head camera 영상."
    caption:
      en: "Follow the green, red and purple borders through closing, shaking and opening. The frames come from the longest recording at 188 seconds. The 87.14% progress figure averages all ten trials."
      ko: "녹색, 빨간색, 보라색 테두리를 따라가면 뚜껑 닫기, 흔들기, 열기가 이어진다. 사진은 가장 긴 188초짜리 한 번의 기록에서 뽑았다. 오른쪽 위 87.14%는 열 번의 평균 task progress다."
    locator: "Fig. 27 · PDF p. 58"
    source: https://arxiv.org/pdf/2612.45040v1#page=58
  - image: /paper/p/2612.45040/images/fig25-read-write.png
    alt:
      en: "The action branch reads fast weights. A state token and learned registers update those weights for the next call."
      ko: "Action branch가 fast weights를 읽고 별도 branch의 state token과 register가 다음 호출을 위해 이를 갱신한다."
    caption:
      en: "On the left, the orange action tokens have no path to the write. On the right, compare the fixed number of purple cells with a KV cache that appends one block per call."
      ko: "왼쪽의 주황색 action token에서 write로 가는 경로는 없다. 오른쪽에서는 크기가 일정한 보라색 fast weights와 호출마다 한 묶음씩 늘어나는 KV cache를 비교한다."
    locator: "Fig. 25 · PDF p. 44"
    source: https://arxiv.org/pdf/2612.45040v1#page=44
  - image: /paper/p/2612.45040/images/fig29-ablation.png
    alt:
      en: "Normalized success for a memory reset on every call, a zero-gate baseline and SynapMem trained with and without Stage 2."
      ko: "호출마다 memory를 초기화한 조건, gate를 닫은 baseline, Stage 2를 거치거나 생략한 SynapMem의 normalized success."
    caption:
      en: "Each dashed line represents the corresponding memoryless success rate. Compare the teal and dark blue bars in each group to see where trajectory pretraining helped. The hatched bars keep the trained checkpoint and erase its history."
      ko: "점선은 각 과제군에서 memory 없이 학습한 policy의 success rate다. 청록색과 파란색을 비교하면 trajectory pretraining의 효과가 보인다. 빗금 막대는 학습한 checkpoint를 두고 이력만 매번 지운 결과다."
    locator: "Fig. 29 · PDF p. 60"
    source: https://arxiv.org/pdf/2612.45040v1#page=60
  - image: /paper/p/2612.45040/images/fig30-cost.png
    alt:
      en: "Relative latency per call and peak GPU memory versus history length for SynapMem, stored tokens and past images."
      ko: "SynapMem, token memory, 이전 영상 입력의 history 길이에 따른 호출당 상대 latency와 peak GPU memory."
    caption:
      en: "The blue line stays above the 1× latency reference on the left while remaining near 1× for peak memory on the right. The horizontal axis counts policy calls, each covering 16 controls."
      ko: "파란 선은 왼쪽 latency 그래프에서는 기준인 1배보다 높고, 오른쪽 peak memory 그래프에서는 1배에 가깝다. 가로축 한 단위는 제어 명령 16개를 실행하는 policy 호출 한 번이다."
    locator: "Fig. 30 · PDF p. 61"
    source: https://arxiv.org/pdf/2612.45040v1#page=61
  - image: /paper/p/2612.45040/images/fig26-alphabot.png
    alt:
      en: "AlphaBot 2 camera images and success rates for three policies across eight physical manipulation tasks."
      ko: "AlphaBot 2의 실물 조작 과제 여덟 가지에서 촬영한 영상과 세 policy의 success rate."
    caption:
      en: "Each group contains ten trials per policy. Read the dark bar against its two neighbors for the barcode and board tasks. One additional completion changes a task’s rate by ten percentage points."
      ko: "과제마다 각 policy를 열 번 실행했다. 바코드 스캔과 PCB 조작에서 진한 파란색 막대와 나머지 둘을 비교해 보자. 한 번 더 성공하면 해당 과제의 success rate가 10%p 오른다."
    locator: "Fig. 26 · PDF p. 57"
    source: https://arxiv.org/pdf/2612.45040v1#page=57
---

## At a Glance

- **Problem.** A closed cocktail shaker looks much the same before and after shaking. Saving the robot’s entire plan could give it a false memory of a motion it never made.
- **Contribution.** AlphaBrain 2.0 learns to carry observations between decisions and accepts a corrected instruction, target point, pose or image while a task is underway.
- **Novelty.** The policy reads a small network while generating actions. A separate pass updates that network from the current context and robot state before the robot moves.
- **Evidence.** On a partial-observability test, success reached 2.43× the memoryless baseline. Resetting the trained policy’s memory before every call brought it down to 0.41×.
- **Limitation.** Inference cost stayed flat as history grew, but one call took 1.96× as long as the memoryless version. The timing test leaves open how accurately the robot remembers distant events.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### Has the robot shaken the drink yet?

The first three milestones for AlphaBot 2 in the authors’ cocktail task are to pour tea into a shaker, return the bottle and close the shaker. Pause there. A robot seeing a closed lid could be about to shake the drink or about to take the lid off. Those two decisions sit on opposite sides of the fourth milestone. The order matters even if the camera can identify every object on the table. [AlphaBot 2 task, §6.2](https://arxiv.org/pdf/2612.45040v1#page=56) · [Fig. 27](https://arxiv.org/pdf/2612.45040v1#page=58)

{% assign mixing = page.figures[1] %}{% include paper-figure.html figure=mixing lang="en" %}

The recording shows what the two arms did. The authors give no per-call memory or subtask log for this run. We can use the transition from closing to shaking to trace the published control procedure and see when evidence of a shake could first enter memory.

### What the policy can see and what a planner can change

A vision-language-action (VLA) policy turns camera views and instructions into robot commands. AlphaBrain’s vision-language backbone, Qwen3-VL-4B-Instruct, reads up to three 256 × 256 images from a head or fixed camera and the two wrists, followed by the instruction. A planner may supply a desired end-effector pose, a point on the main image or a picture of the intended result. In the paper’s counter-clearing example, the left gripper’s target projects to (550, 562) on a 0–1,000 grid. A point picks a location. A 3D goal also gives the orientation through the first two columns of a rotation matrix and specifies the position in metres. The system checks that the goal and checkpoint use the same action frame. [Fig. 23](https://arxiv.org/pdf/2612.45040v1#page=40) · [Table 10 and prompt](https://arxiv.org/pdf/2612.45040v1#page=42)

The current subtask occupies the assistant’s answer. The model can write it, a planner can supply it, or the policy can work from the instruction alone. In the authors’ example of taking glasses off a rack, the model proposes hanging one back up. A reviewer replaces that sentence with an instruction to leave the glass on the board. The action expert reads the last layer’s hidden states for the prompt and answer through the same interface in both cases. [Fig. 24](https://arxiv.org/pdf/2612.45040v1#page=43)

### Why the last 34 predictions matter

Consider one call as the shaker closes. The action expert generates a sequence of commands called an **action chunk**. The report describes two possible action experts, a spiking network and a diffusion transformer (DiT). The memory procedure here uses the DiT. It receives one robot state token, 32 learned queries and 50 noisy action tokens. Its 16 blocks alternate cross-attention to the backbone with self-attention. Where calibration is available, a camera-to-action transform on 32 of each cross-attention head’s 64 channels helps relate different views of the same target. Ten Euler steps refine all 50 actions together. Each step adds one tenth of the predicted velocity to the current noisy array. This velocity describes how the array changes during generation, even while the arm is stationary. [§4.4.1 and Eq. 23](https://arxiv.org/pdf/2612.45040v1#page=46) · [Eq. 32](https://arxiv.org/pdf/2612.45040v1#page=48)

Each action has 80 slots. Each arm gets 29, the base and lift share four, and 18 are reserved. Joint and gripper targets are absolute. End-effector translation and axis-angle rotation are relative to the pose at the start of the chunk, in a camera or arm-base frame with forward, left and up as its axes. A mask keeps unused coordinates at zero throughout denoising and out of the training loss. A handheld demonstration can therefore teach a gripper motion without supplying arm joints. [Eqs. 9–10](https://arxiv.org/pdf/2612.45040v1#page=26) · [Table 5](https://arxiv.org/pdf/2612.45040v1#page=27)

Suppose a plan starts lifting the shaker at action 20. Only the first 16 commands will run before the next decision. Saving the plan would put a proposed lift in memory before the gripper had even tried it. During training, the remaining 34 positions can overlap the next chunk’s targets. Writing their noisy tokens would give the next prediction access to part of its own answer. [§4.3](https://arxiv.org/pdf/2612.45040v1#page=44)

{% assign branches = page.figures[2] %}{% include paper-figure.html figure=branches lang="en" %}

**Read.** At the start of an episode, SynapMem loads learned initial weights W₀. Each block has 16 heads, each with a two-layer network whose weights can change during an episode, hence the term **fast weights**. After attention, the block sends queries through the network and adds the result through a learned gate. All ten denoising passes read the same incoming weights. [Eqs. 20–22](https://arxiv.org/pdf/2612.45040v1#page=44)

**Write.** At the clean endpoint of denoising, flow time τ = 1, a separate pass uses the state token and 16 learned tokens called registers. They gather information from the current images, language and any supplied goals through cross-attention. Each head forms a key and value for each of these 17 tokens. One gradient step reduces the squared error between the network’s prediction from each key and its corresponding value. A learned projection followed by a sigmoid scales each token’s step size between zero and 0.1/64. The update averages these weighted gradients over the 17 tokens. Neither branch writes a predicted action into memory. [Eq. 21](https://arxiv.org/pdf/2612.45040v1#page=44) · [Deployment order](https://arxiv.org/pdf/2612.45040v1#page=45)

**Move and look again.** The memory update finishes before the robot executes the first 16 commands. At 30 Hz these commands span about 0.53 seconds. The next call receives fresh views and robot state alongside the updated weights. If the shaker has risen, the new observation can guide that decision directly and enter memory in that call’s write. A planned lift alone cannot establish that it happened. The robot carries 8.5 million values, 34 MB in 32-bit precision, between calls and resets them at the next episode. [§§4.3–4.4](https://arxiv.org/pdf/2612.45040v1#page=45)

### How the policy learns which observations to keep

Training combines robot teleoperation, handheld grippers, human video retargeted to robots and simulation. The authors check camera assignments and robot geometry before mixing these sources. In ABC-130k they found two mounting positions for the same right arm 19 cm apart and kept separate offsets. They also redistribute a fixed sampling budget within each source using the task, scene, object, action types, transitions, path length and speed. Shaking illustrates why path length helps. A gripper can travel far and return almost exactly to its starting pose. [§2.4.4](https://arxiv.org/pdf/2612.45040v1#page=28) · [Motion profiles](https://arxiv.org/pdf/2612.45040v1#page=32) · [Fig. 21](https://arxiv.org/pdf/2612.45040v1#page=35)

In **Stage 1**, the backbone and a newly initialized action expert train together on independent samples. The expert learns by **flow matching**. Flow time τ runs from noise at zero to the demonstrated chunk at one. For a target chunk a and Gaussian noise ε, the expert sees (1 − τ)ε + τa and learns to predict a − ε by minimizing squared error on valid entries. A pair of next-token losses teaches the backbone to predict subtask text and a discrete encoding of the actions called FAST. Causal attention and exclusion of FAST target states from the expert’s context prevent a shortcut to the answers. [Eqs. 35–39](https://arxiv.org/pdf/2612.45040v1#page=50)

Where do the subtask labels come from? On robot and handheld recordings, a model uses robot state or gripper motion to select boundaries. A second model can correct the verb suggested by the vision-language model. In one 17.3-second pipette demonstration, the third segment changes from moving the tool to pressing the plunger. [Fig. 12](https://arxiv.org/pdf/2612.45040v1#page=15)

The end frame of a labeled segment supplies the target image and, when valid, the pose and projected point. Training includes each spatial cue independently half the time. On 30% of annotated samples, the expert loses access to the subtask answer while the backbone still learns to write it. This gives the same policy practice acting with incomplete guidance. [Table 2](https://arxiv.org/pdf/2612.45040v1#page=16) · [§4.2](https://arxiv.org/pdf/2612.45040v1#page=42)

In **Stage 2**, the authors freeze the base policy. They train only the SynapMem layers and registers on ordered trajectories. The target remains a − ε, with fresh noise and flow time sampled at each call. An error on a later action can now change the projections, gates and initial weights that governed an earlier write. Gradients pass through the updates within each training subsequence. At a boundary in a continuing episode, the model can keep the values and stop the gradients. The action loss teaches what to retain across calls. The key-to-value error determines how to update the fast weights at each write. [Eqs. 40–41](https://arxiv.org/pdf/2612.45040v1#page=51)

### What would trigger a review?

The policy tracks how sharply the predicted velocity changes over ten denoising steps. Keeping only active coordinates in the 16 positions due to run, it sums the norms of nine successive differences and divides by the mean velocity norm with a small floor. At each call a cumulative sum detector (CUSUM) subtracts a reference level and allowance from this ratio and adds the difference to a running total. The total cannot fall below zero. Crossing an upper threshold raises an alarm. Successful runs on the target robot set the reference and alarm parameters. A sustained rise can request a pause or a reviewer. The authors warn that a confident reach toward the wrong object can pass unnoticed. [Eq. 33](https://arxiv.org/pdf/2612.45040v1#page=48) · [Eq. 34 and scope](https://arxiv.org/pdf/2612.45040v1#page=49)

Back in the recording, shaking leads to opening the shaker, pouring into the cup and cleaning up. The 24 head-camera frames cover the longest recorded trial, 188 seconds. Over ten trials the robot reached an average of 6.1 of seven milestones, or **87.14% progress**. The authors give neither the number of full completions nor an intervention log for these trials. [Fig. 27](https://arxiv.org/pdf/2612.45040v1#page=58)

## Evidence

### Why two ways of removing memory give different answers

The authors’ tabletop diagnostic asks the robot to count repeated actions, remember hidden objects, act on an earlier visual cue or copy a demonstrated sequence. The variants start from the same Stage 1 policy. The authors use identical sequence minibatches, match the number of updates to the backbone and action expert, and run the same closed-loop tests across several seeds. They divide success by the corresponding memoryless result for the suite and separately for each capability. They do not give absolute success rates, rollout counts or the specific platform for this test. [Protocol and Fig. 29](https://arxiv.org/pdf/2612.45040v1#page=60)

| Condition | What changes | Relative success |
| --- | --- | ---: |
| No memory | Freeze memory and hold its read gate at zero throughout adaptation | 1.00× |
| Without Stage 2 | Initialize memory parameters randomly, warm them up and adapt the whole policy | 1.80× |
| Full SynapMem | Start the same adaptation from pretrained memory parameters | 2.43× |
| Reset each step | Restore W₀ at every call of the adapted full policy | 0.41× |

The baseline learns to act without history from the start of adaptation. The reset test takes away history from a policy that learned to depend on it. Restoring the initial weights before each call leaves the trained parameters unchanged. The fall from 2.43× to 0.41× shows that information carried between calls matters. It leaves open which event the network retained and when. [§7.2](https://arxiv.org/pdf/2612.45040v1#page=61)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="en" %}

Compare the two policies that can both keep their history. Stage 2 raised overall success by **34.9% relative to the version without that pretraining**, according to the authors. Counting went from 2.92× to 6.00× and remembering occluded objects from 1.76× to 3.07×. Following a demonstration barely moved, from 1.50× to 1.57×. Acting on a previous visual cue even slipped from 1.77× to 1.72×. Each pair has its own baseline, so the 6.00× bar cannot tell us which task the robot completed most often. [Fig. 29b](https://arxiv.org/pdf/2612.45040v1#page=60)

### What stays constant over two hours?

On one GPU, the authors timed a batch of one using three views from a held-out bimanual episode. With a supplied subtask and ten Euler steps, the median of 30 calls was **1.96×** the memoryless time. In units of the entire baseline call, the action branch went from 0.62 to 1.39 while the separate write cost 0.16. Reading memory in 16 blocks on every denoising pass accounted for most of the added time. Peak allocated GPU memory rounded to 1.00×. The team reports that inference still fit within the 0.53 seconds available while the current commands ran. [Table 20a](https://arxiv.org/pdf/2612.45040v1#page=62)

{% assign scaling = page.figures[4] %}{% include paper-figure.html figure=scaling lang="en" %}

The latency curve stayed near 1.9× out to 16,384 calls, equivalent to over two hours of control. Adding all older main-camera frames became slower than SynapMem after about 30 calls. Appending 16 tokens per call crossed that line after roughly four minutes. These two alternatives were timed without training, using synthetic features for the token bank. The comparison measures the cost of reading a growing history. It cannot establish whether the robot would still remember the first event two hours later. [Fig. 30 and protocol](https://arxiv.org/pdf/2612.45040v1#page=61)

### How far did the complete policy get?

The team fine-tuned a shared starting checkpoint separately for simulation benchmarks. The published comparisons below use complete policies. The first four rows draw on reported benchmark results and leaderboard entries, with the last three simulation leaderboards dated December 23, 2026. The physical test matched task definitions and initial workspace arrangements across three policies. [§6.1](https://arxiv.org/pdf/2612.45040v1#page=52) · [§6.2](https://arxiv.org/pdf/2612.45040v1#page=56)

| Setting and AlphaBrain 2.0 sample | Reference success | AlphaBrain 2.0 success | Difference |
| --- | --- | --- | ---: |
| [LIBERO-Plus simulation](https://arxiv.org/pdf/2612.45040v1#page=54) · 40 tasks, seven perturbation types | Motubrain 2.0-WAM 95.09% | 9,334/10,030 (93.06%) | −2.03 pp |
| [RoboTwin 2.0 simulation](https://arxiv.org/pdf/2612.45040v1#page=54) · Aloha-AgileX, RGB only, 50 tasks × 100 trials × two settings | Noe-0-Preview 90.87% | 93.22% | +2.35 pp |
| [RoboCasa365 simulation](https://arxiv.org/pdf/2612.45040v1#page=55) · mobile kitchen, 50 tasks × five seeds × 30 trials | Motubrain 2.0 62.1% | 64.7% | +2.6 pp |
| [RoboDojo simulation](https://arxiv.org/pdf/2612.45040v1#page=56) · ARX-X5, 42 tasks × three seeds × 50 trials, five categories weighted equally | PhysBrain-1.5-VLA-3B 45.78% | 46.83% | +1.05 pp |
| [Physical AlphaBot 2](https://arxiv.org/pdf/2612.45040v1#page=57) · eight tasks × ten trials per policy | π₀.₅ 58.75%, GR00T N1.7 53.75% | 77.50% | +18.75 and +23.75 pp |

RoboTwin used 20 Euler steps and clean demonstrations for fine-tuning. Success averaged 94.92% on clean scenes and 91.52% on randomized ones. In RoboDojo, which used ten steps, the overall lead reversed in the Memory category, 62.56% versus 64.00% for PhysBrain. In one sorting imitation task the three seeds yielded 64%, 0% and 4%. These are separate trials from the controlled memory test. [Table 25](https://arxiv.org/pdf/2612.45040v1#page=71) · [Table 26](https://arxiv.org/pdf/2612.45040v1#page=72)

{% assign physical = page.figures[5] %}{% include paper-figure.html figure=physical lang="en" %}

On the physical robot the rates imply **62, 47 and 43 completions out of 80** for AlphaBrain, π₀.₅ and GR00T respectively. AlphaBrain completed all ten circuit board trials but only five barcode scans. Its six block handovers tied GR00T. The authors show camera views but leave the gripper model, exact sensor inputs for each task and use of tactile feedback unspecified. The separate cocktail task contributes no trials to these totals. [Fig. 26](https://arxiv.org/pdf/2612.45040v1#page=57)

## Further Analysis

For a policy that must remember a hidden object, I would keep SynapMem’s separation between predicting a motion and recording evidence that it occurred.

**Limitation (my assessment).** The [per-call reset](https://arxiv.org/pdf/2612.45040v1#page=60) tests dependence on accumulated history but cannot locate the moment when the policy uses a particular observation.

**Proposed check.** Adapt [WorldMemory’s exchange of recurrent tokens before a lid choice](/paper/p/2612.18403/) to two trials with different object locations under identical covers. Swap fast weights once before the first reach while holding the current observation and noise fixed, then count how often the reach follows the other trial’s location.

### Related Papers

- [How Astra reviews a frozen VLA when a repeated action stalls in RoboMME](/paper/p/2612.26742/)
- [How PipeKV overlaps camera encoding and ten denoising steps to cut latency](/paper/p/2612.37657/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 칵테일 셰이커는 흔들기 전에도 후에도 뚜껑이 닫혀 있다. 로봇이 계획 전체를 저장하면 실행하지 않은 동작까지 이미 했다고 판단할 수 있다.
- **기여.** AlphaBrain 2.0은 이전 관측을 다음 판단에 활용한다. 작업 도중에 지시를 고치거나 목표 지점, 자세, 이미지를 전달할 수도 있다.
- **Novelty.** Action을 생성할 때 작은 신경망에서 이전 기록을 읽는다. 로봇이 움직이기 직전에 별도 경로로 현재 관측과 지시, 로봇 상태를 반영해 이 신경망의 가중치를 갱신한다.
- **검증.** 부분 관측 과제에서 success rate는 memory 없이 학습한 baseline의 2.43배였다. 학습을 마친 policy의 memory를 호출마다 초기화하면 같은 baseline의 0.41배까지 떨어졌다.
- **한계.** 이력이 길어져도 호출당 비용은 일정했지만, 호출 한 번에 걸리는 시간은 memory가 없을 때의 1.96배였다. 오래전 일을 얼마나 정확히 기억하는지는 이 시간 측정으로 알기 어렵다.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 셰이커를 벌써 흔들었을까?

저자들이 AlphaBot 2에 맡긴 칵테일 만들기는 차를 셰이커에 따르고, 병을 제자리에 놓고, 셰이커의 뚜껑을 닫는 순서로 시작한다. 이제 뚜껑이 닫힌 모습만 보고 다음 동작을 고른다고 해 보자. 막 뚜껑을 닫았다면 셰이커를 흔들어야 한다. 이미 흔들었다면 뚜껑을 열 차례다. 카메라가 탁자 위 물체를 전부 구분해도 네 번째 단계인 흔들기를 마쳤는지에 따라 답이 바뀐다. [실물 과제, §6.2](https://arxiv.org/pdf/2612.45040v1#page=56) · [Fig. 27](https://arxiv.org/pdf/2612.45040v1#page=58)

{% assign mixing = page.figures[1] %}{% include paper-figure.html figure=mixing lang="ko" %}

사진에는 두 팔이 어떤 순서로 움직였는지가 보인다. 저자들은 이 실행에서 호출마다 어떤 subtask를 입력했고 memory에 어떤 값이 남았는지 공개하지 않았다. 여기서는 뚜껑을 닫고 흔들기 시작하는 장면에 논문의 제어 절차를 적용해 보자. 실제로 셰이커를 흔들었다는 근거는 언제부터 memory에 들어갈 수 있을까?

### Policy가 보는 것과 planner가 바꿀 수 있는 것

Vision-language-action(VLA) policy는 영상과 지시를 받아 로봇이 실행할 명령을 만든다. AlphaBrain의 vision-language backbone인 Qwen3-VL-4B-Instruct는 먼저 256 × 256 이미지를 최대 세 장 읽고 작업 지시를 받는다. 주된 시점은 머리에 달린 카메라나 고정 카메라이고 나머지 두 시점은 양쪽 손목이다. Planner는 현재 단계가 끝날 때 도달해야 할 end-effector pose, 주 카메라 영상의 목표 지점, 목표 장면의 이미지를 추가로 줄 수 있다. 논문의 조리대 정리 예시에서 왼쪽 gripper가 갈 곳은 가로와 세로를 각각 0에서 1,000까지로 표시한 영상의 (550, 562)다. 점으로 위치를 짚고, 3D pose로는 미터 단위 위치와 회전행렬의 첫 두 열로 나타낸 방향까지 지정한다. 입력한 pose의 좌표계가 checkpoint의 action 좌표계와 맞는지도 확인한다. [Fig. 23](https://arxiv.org/pdf/2612.45040v1#page=40) · [Table 10과 입력 예시](https://arxiv.org/pdf/2612.45040v1#page=42)

지금 할 일을 짧게 적은 subtask는 대화에서 assistant가 답하는 자리에 들어간다. 모델이 직접 써도 되고 planner가 넣어도 된다. 작업 지시만으로 움직이는 모드도 있다. 저자들이 든 예시에서는 걸이에 걸린 잔을 내리라는 지시에 모델이 잔을 다시 걸겠다고 답한다. 검토자가 이 문장을 잔을 판 위에 두라는 지시로 교체한다. 누가 문장을 썼든 action expert는 같은 경로로 prompt와 답의 마지막 hidden state를 읽는다. [Fig. 24](https://arxiv.org/pdf/2612.45040v1#page=43)

### 실행하지 않을 34개가 왜 중요한가

다시 셰이커 뚜껑을 닫는 순간으로 돌아가자. Action expert는 여러 명령을 한 번에 예측한다. 이 명령 묶음이 **action chunk**다. 논문에는 spiking neural network를 쓰는 변형도 있다. 여기서는 memory를 읽고 쓰는 diffusion transformer(DiT)를 따라가자. 이 모델은 로봇 상태를 담은 token 하나, 학습한 query 32개, noise가 섞인 action token 50개를 받는다. 16개 block에서 backbone을 읽는 cross-attention과 입력 token끼리 정보를 주고받는 self-attention을 번갈아 적용한다. 카메라 보정값이 있으면 cross-attention에서 각 head의 64개 channel 중 32개에 카메라에서 action 좌표계로 가는 변환을 적용해 여러 시점에서 같은 목표를 찾도록 돕는다. Euler step을 열 번 밟으며 50개 action을 한꺼번에 다듬는다. 매번 예측한 velocity의 10분의 1을 현재 배열에 더한다. 여기서 velocity는 팔이 가만히 있을 때도 계산할 수 있는 값이다. 생성 과정에서 action 배열을 어느 방향으로 얼마나 바꿀지 나타낸다. [§4.4.1과 식 23](https://arxiv.org/pdf/2612.45040v1#page=46) · [식 32](https://arxiv.org/pdf/2612.45040v1#page=48)

각 action은 80차원이다. 양팔에 29개씩 배정하고 이동부와 몸통 높이에 네 개를 쓰며 18개를 비워 둔다. 관절과 gripper에는 절대 목표값을 쓴다. End-effector의 이동과 회전은 action chunk가 시작될 때의 자세에 대한 상대 변위와 축·각으로 표현한다. 카메라 또는 팔의 base를 기준으로 앞, 왼쪽, 위 방향을 좌표축으로 삼는다. 사용하지 않는 차원은 denoising 내내 0으로 고정하고 loss 계산에서도 뺀다. 덕분에 사람이 손에 들고 쓰는 gripper로 시연할 때도 로봇 팔의 관절값 없이 gripper 동작을 가르칠 수 있다. [식 9–10](https://arxiv.org/pdf/2612.45040v1#page=26) · [Table 5](https://arxiv.org/pdf/2612.45040v1#page=27)

설명을 위해 20번째 action에서 셰이커를 들어 올리기 시작하는 계획을 생각해 보자. 로봇은 앞의 16개만 실행한 뒤 다시 판단한다. 계획을 통째로 저장하면 들어 올리기를 시도하기도 전에 그 동작이 memory에 남는다. 학습 중에는 뒤의 34개 위치가 다음 action chunk의 정답과 겹칠 수도 있다. Noise가 섞인 action token을 그대로 쓰면 다음 예측 때 정답 일부가 미리 보이는 셈이다. [§4.3](https://arxiv.org/pdf/2612.45040v1#page=44)

{% assign branches = page.figures[2] %}{% include paper-figure.html figure=branches lang="ko" %}

**이전 기록 읽기.** Episode가 시작되면 SynapMem은 학습한 초기 가중치 W₀를 불러온다. 각 block에는 16개 head가 있고 head마다 두 층짜리 작은 신경망이 있다. 한 episode 안에서도 바뀌는 이 신경망의 가중치를 **fast weights**라고 부른다. Attention을 마치고 query를 이 신경망에 통과시킨 다음, 학습한 gate로 얼마나 반영할지 조절해 결과를 더한다. 열 번의 denoising 과정에서는 처음 받은 가중치를 그대로 읽는다. [식 20–22](https://arxiv.org/pdf/2612.45040v1#page=44)

**현재 관측 쓰기.** Denoising이 끝난 시점인 flow time τ = 1로 고정한 별도 경로에는 로봇의 state token과 register라는 학습된 token 16개가 들어간다. Register는 cross-attention으로 현재 영상과 지시, 목표 단서를 읽어 모은다. 각 head는 17개 token 각각에서 key와 value를 뽑는다. Key를 작은 신경망에 넣은 예측값과 해당 value 사이의 제곱 오차를 줄이는 방향으로 gradient를 한 번 적용한다. 학습한 projection과 sigmoid로 각 token의 갱신 폭을 0에서 0.1/64 사이로 조절한 뒤, 이 값을 곱한 gradient를 17개 token에 걸쳐 평균한다. 두 경로 모두 예측한 action을 memory에 쓰지 않는다. [식 21](https://arxiv.org/pdf/2612.45040v1#page=44) · [실행 순서](https://arxiv.org/pdf/2612.45040v1#page=45)

**실행하고 다시 보기.** 로봇이 앞의 16개 명령을 실행하기 전에 이미 이번 호출의 memory 갱신은 끝난다. 30 Hz로 16개를 실행하면 약 0.53초가 지난다. 다음 호출에서는 갱신된 가중치와 함께 새 영상과 로봇 상태를 받는다. 셰이커가 실제로 들려 올라갔다면 새 관측이 그 자리에서 다음 동작을 고르는 데 쓰이고, 그 호출의 쓰기 단계에서 memory에도 들어갈 수 있다. 앞서 세운 계획만으로는 들어 올리기를 마쳤는지 알 수 없다. 호출 간에 넘기는 값은 850만 개로 32비트 정밀도에서 34 MB다. 새 episode가 시작되면 다시 초기화한다. [§§4.3–4.4](https://arxiv.org/pdf/2612.45040v1#page=45)

### 어떤 관측을 오래 남겨야 하는지 배우는 과정

학습 자료는 로봇 원격 조작, 휴대형 gripper 시연, 사람의 영상을 로봇 동작으로 옮긴 자료, simulation으로 구성한다. 저자들은 카메라에 붙인 이름과 실제 시점이 맞는지, 로봇의 장착 위치는 일관되는지 확인했다. ABC-130k에서는 같은 오른팔의 장착 위치가 19 cm나 다른 두 경우를 찾아 보정값을 따로 유지했다. 각 출처에서 뽑는 표본 수를 고정하고 과제, 장면, 물체, 동작 종류, 동작 사이 전환, 이동 거리, 속도에 따라 어느 시연을 더 자주 뽑을지 조정했다. 셰이커를 흔들다 보면 시작한 곳으로 돌아오더라도 gripper가 지나간 거리는 길다. 경로 길이를 따로 보는 이유를 이런 동작에서 이해할 수 있다. [§2.4.4](https://arxiv.org/pdf/2612.45040v1#page=28) · [동작 통계](https://arxiv.org/pdf/2612.45040v1#page=32) · [Fig. 21](https://arxiv.org/pdf/2612.45040v1#page=35)

**Stage 1**에서는 독립된 표본으로 backbone과 새로 초기화한 action expert를 함께 학습한다. Expert가 배우는 방식은 **flow matching**이다. Flow time τ가 0이면 noise에서 시작하고 1이면 시연에 도달한다. 시연의 action chunk를 a, Gaussian noise를 ε이라 두면 expert는 (1 − τ)ε + τa를 입력받아 a − ε을 예측한다. 유효한 값에 대해서만 제곱 오차를 줄인다. Backbone에는 두 가지 next-token loss를 적용해 subtask 문장과 동작을 이산화한 FAST token을 차례로 예측하도록 가르친다. Causal attention으로 뒤쪽 정답을 미리 읽지 못하게 하고, expert에 넘기는 정보에서도 FAST 정답의 hidden state를 뺀다. [식 35–39](https://arxiv.org/pdf/2612.45040v1#page=50)

그렇다면 각 subtask의 정답은 어떻게 만들까? 로봇이나 휴대형 gripper로 시연한 자료에서는 로봇 상태나 gripper 움직임을 읽는 모델이 구간의 경계를 고른다. 별도의 분류 모델은 vision-language model이 고른 동사를 고칠 수 있다. 17.3초짜리 피펫 시연에서는 세 번째 구간의 설명을 도구를 옮긴다는 뜻에서 피스톤을 누른다는 뜻으로 바로잡았다. [Fig. 12](https://arxiv.org/pdf/2612.45040v1#page=15)

각 subtask의 마지막 프레임에서 목표 이미지를 얻고, 유효한 경우에만 pose와 영상에 투영한 점을 만든다. 각 공간 단서를 독립적으로 50% 확률로 제공한다. Subtask가 표시된 표본의 30%에서는 backbone이 답을 쓰는 학습은 계속하되 expert가 그 답을 볼 수 없게 한다. 도움을 일부만 받거나 전혀 받지 못하는 경우도 같은 policy로 연습하는 셈이다. [Table 2](https://arxiv.org/pdf/2612.45040v1#page=16) · [§4.2](https://arxiv.org/pdf/2612.45040v1#page=42)

**Stage 2**에서는 기존 policy를 고정한 채 trajectory를 시간순으로 읽는다. 호출마다 noise와 flow time을 새로 뽑아 같은 방식으로 velocity의 정답 a − ε을 만들고 SynapMem layer와 register만 학습한다. 뒤에서 발생한 action 예측 오차가 앞서 memory를 쓰고 읽는 데 관여한 projection, gate, 초기 가중치의 학습에도 영향을 미친다. 같은 학습 구간 안에서는 memory를 갱신하는 연산을 거슬러 gradient가 전달된다. 한 episode 안에서 구간이 바뀔 때는 값은 넘기면서 gradient만 끊을 수 있다. 여러 호출을 거쳐 무엇을 기억할지는 action loss로 배우고 매번 기억을 쓰는 연산에는 key로 value를 복원하는 오차를 쓴다. [식 40–41](https://arxiv.org/pdf/2612.45040v1#page=51)

### 언제 검토를 요청할까?

Policy는 열 번의 denoising 과정에서 예측한 velocity가 얼마나 급격히 변하는지도 확인한다. 실행할 16개 위치에서 유효한 차원만 남기고, 연속한 velocity의 차이 아홉 개에 대해 각각 norm을 구해 더한다. 이 값을 velocity norm의 평균으로 나누되 분모에 작은 하한을 둔다. 누적합을 보는 CUSUM은 이 값에서 기준값과 허용분을 빼고 남은 양을 누적한다. 누적합은 0 아래로 내려가지 않으며 임계값을 넘으면 알림을 보낸다. 대상 로봇에서 성공한 실행 기록으로 기준값과 알림 조건을 맞춘다. 불확실성이 계속 높으면 잠시 멈추거나 검토자를 부를 수 있다. 저자들도 로봇이 확신을 갖고 엉뚱한 물체로 손을 뻗으면 이 방식이 놓칠 수 있다고 지적한다. [식 33](https://arxiv.org/pdf/2612.45040v1#page=48) · [식 34와 한계](https://arxiv.org/pdf/2612.45040v1#page=49)

실제 칵테일 영상에서는 흔들기를 마친 다음 뚜껑을 열고 컵에 따른 뒤 주변을 정리한다. Head camera에서 고른 24장은 가장 길었던 188초짜리 한 번의 실행을 보여준다. 열 번의 실험에서 로봇은 일곱 단계 중 평균 6.1단계를 마쳐 **평균 task progress가 87.14%**였다. 일곱 단계 모두 끝낸 횟수와 도중에 검토자가 개입한 기록은 공개되지 않았다. [Fig. 27](https://arxiv.org/pdf/2612.45040v1#page=58)

## 검증 결과

### Memory를 두 방식으로 없앴을 때 결과가 갈리는 이유

저자들이 만든 탁상 과제에서는 반복한 동작의 횟수를 세거나, 가려진 물체의 위치를 기억하거나, 앞서 본 시각 단서에 따라 움직이거나, 처음에 보여준 시연을 따라 해야 한다. 모든 조건은 같은 Stage 1 policy에서 출발한다. Backbone과 action expert를 업데이트한 횟수와 학습에 쓴 sequence minibatch를 맞추고 여러 seed에서 같은 closed-loop 평가를 진행했다. 전체 과제와 각 과제군에서 따로 memory 없는 baseline의 success rate를 구해 각 결과를 그 값으로 나눴다. 이 실험의 절대 success rate, rollout 수, 구체적인 플랫폼은 명시하지 않았다. [평가 조건과 Fig. 29](https://arxiv.org/pdf/2612.45040v1#page=60)

| 조건 | 달라진 부분 | 상대 success rate |
| --- | --- | ---: |
| No memory | 과제에 맞춰 학습하는 동안 memory를 고정하고 읽기 gate를 0으로 유지 | 1.00배 |
| Stage 2 생략 | Memory의 가중치를 무작위로 초기화하고 먼저 학습한 뒤 policy 전체를 학습 | 1.80배 |
| SynapMem 전체 | Stage 2를 마친 memory에서 출발해 같은 방식으로 과제에 맞춰 학습 | 2.43배 |
| 호출마다 초기화 | 학습을 마친 전체 모델을 호출할 때마다 fast weights를 W₀로 복원 | 0.41배 |

Baseline은 처음부터 이력 없이 과제를 풀도록 학습한다. 매번 초기화하는 실험에서는 이력에 의존하도록 학습한 policy에서 이력을 지운다. 호출마다 초기 가중치를 복원해도 학습을 마친 모델의 파라미터는 그대로다. 2.43배에서 0.41배로 떨어진 결과는 호출 사이에 전해진 정보가 실제로 중요했다는 근거다. 어느 순간에 어떤 사건을 기억해 냈는지까지는 이 대조로 가려낼 수 없다. [§7.2](https://arxiv.org/pdf/2612.45040v1#page=61)

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="ko" %}

이번에는 둘 다 이력을 유지하는 조건을 비교해 보자. 저자들에 따르면 **Stage 2를 거쳤을 때 전체 success rate가 이 단계를 생략했을 때보다 34.9% 높았다**. 동작 횟수 세기는 2.92배에서 6.00배로, 가려진 물체 기억하기는 1.76배에서 3.07배로 올랐다. 시연 따라 하기는 1.50배에서 1.57배로 차이가 작았고, 앞서 본 시각 단서에 따라 움직이기는 1.77배에서 1.72배로 오히려 소폭 낮아졌다. 과제군마다 분모가 달라서 6.00배라는 막대만으로 어느 과제에서 가장 많이 성공했는지 판단하기는 어렵다. [Fig. 29b](https://arxiv.org/pdf/2612.45040v1#page=60)

### 두 시간이 지나도 일정한 것은 무엇인가

저자들은 GPU 한 장에서 학습에 쓰지 않은 양팔 episode에서 카메라 세 대로 촬영한 영상을 batch size 1로 처리했다. Subtask를 외부에서 제공하고 Euler step을 열 번 적용할 때, 30번 측정한 호출 시간의 중앙값은 memory가 없을 때의 **1.96배**였다. Baseline의 전체 호출 시간을 1로 놓으면 action branch가 0.62에서 1.39로 늘었고, 별도로 memory를 쓰는 데는 0.16이 들었다. 추가 시간의 대부분은 denoising step마다 16개 block에서 반복해서 memory를 읽는 데 들었다. GPU에 할당된 peak memory는 논문에 표시한 정밀도에서 1.00배였다. 저자들은 이 환경에서 현재 명령을 실행하는 0.53초 안에 다음 inference를 끝낼 수 있었다고 보고했다. [Table 20a](https://arxiv.org/pdf/2612.45040v1#page=62)

{% assign scaling = page.figures[4] %}{% include paper-figure.html figure=scaling lang="ko" %}

호출 횟수를 16,384회까지 늘려도 latency는 약 1.9배에 머물렀다. 제어 주기로 환산하면 두 시간을 넘는다. 주 카메라로 찍은 과거 프레임을 모두 다시 넣는 방식은 약 30번 호출한 뒤부터, 호출마다 token을 16개씩 쌓는 방식은 약 4분 뒤부터 SynapMem보다 느려졌다. 비교한 두 방식은 추가 학습 없이 시간을 쟀고, token을 쌓는 조건에서는 합성한 feature를 사용했다. 이 실험은 길어지는 이력을 읽는 비용을 측정했다. 로봇이 두 시간 전 첫 사건을 그때까지 기억하는지는 별도로 확인해야 한다. [Fig. 30과 측정 조건](https://arxiv.org/pdf/2612.45040v1#page=61)

### 전체 policy는 어디까지 해냈나

저자들은 공통 checkpoint에서 출발해 simulation benchmark마다 별도로 fine-tuning했다. 아래 결과는 각각의 완성된 policy를 비교한 수치다. 표의 첫 네 행에서 비교 모델의 수치는 기존 benchmark 보고와 순위표에서 가져왔다. RoboTwin, RoboCasa365, RoboDojo의 순위표 기준일은 2026년 12월 23일이다. 실물에서는 세 policy에 같은 과제 정의와 초기 작업대 배치를 적용했다. [§6.1](https://arxiv.org/pdf/2612.45040v1#page=52) · [§6.2](https://arxiv.org/pdf/2612.45040v1#page=56)

| 환경과 AlphaBrain 2.0의 평가 표본 | 비교 모델 success rate | AlphaBrain 2.0 success rate | 차이 |
| --- | --- | --- | ---: |
| [LIBERO-Plus simulation](https://arxiv.org/pdf/2612.45040v1#page=54) · 40개 과제, perturbation 일곱 종류 | Motubrain 2.0-WAM 95.09% | 9,334/10,030 (93.06%) | −2.03%p |
| [RoboTwin 2.0 simulation](https://arxiv.org/pdf/2612.45040v1#page=54) · Aloha-AgileX, RGB만 사용, 50개 과제 × 100회 × 두 조건 | Noe-0-Preview 90.87% | 93.22% | +2.35%p |
| [RoboCasa365 simulation](https://arxiv.org/pdf/2612.45040v1#page=55) · 주방 내 이동 조작, 50개 과제 × 5개 seed × 30회 | Motubrain 2.0 62.1% | 64.7% | +2.6%p |
| [RoboDojo simulation](https://arxiv.org/pdf/2612.45040v1#page=56) · ARX-X5, 42개 과제 × 3개 seed × 50회, 다섯 과제군에 같은 가중치 | PhysBrain-1.5-VLA-3B 45.78% | 46.83% | +1.05%p |
| [실물 AlphaBot 2](https://arxiv.org/pdf/2612.45040v1#page=57) · policy마다 8개 과제 × 10회 | π₀.₅ 58.75%, GR00T N1.7 53.75% | 77.50% | +18.75%p, +23.75%p |

RoboTwin에서는 Clean 조건의 시연만으로 fine-tuning하고 Euler step을 20번 적용했다. 평균 success rate는 Clean에서 94.92%, Randomized에서 91.52%였다. Euler step을 열 번 적용한 RoboDojo에서는 전체 평균에서 앞섰던 두 모델의 순서가 Memory 과제군에서 뒤집힌다. AlphaBrain이 62.56%, PhysBrain이 64.00%다. 분류 순서를 따라 하는 한 과제에서는 AlphaBrain의 세 seed별 success rate가 64%, 0%, 4%로 벌어졌다. 앞서 memory만 바꿔 본 실험과는 평가 표본이 다르다. [Table 25](https://arxiv.org/pdf/2612.45040v1#page=71) · [Table 26](https://arxiv.org/pdf/2612.45040v1#page=72)

{% assign physical = page.figures[5] %}{% include paper-figure.html figure=physical lang="ko" %}

실물의 success rate를 횟수로 환산하면 **80회 중 AlphaBrain 62회, π₀.₅ 47회, GR00T 43회**다. AlphaBrain은 PCB 조작을 열 번 모두 마쳤지만 바코드 스캔은 다섯 번만 성공했다. 블록을 건네는 과제에서는 GR00T와 같은 여섯 번이었다. 논문에 카메라 영상이 실려 있지만 gripper 기종과 과제별 센서 입력 조합, tactile feedback 사용 여부는 구체적으로 명시하지 않았다. 별도로 평가한 칵테일 만들기는 이 80회에 포함되지 않는다. [Fig. 26](https://arxiv.org/pdf/2612.45040v1#page=57)

## 추가 분석

가려진 물체를 기억해야 하는 policy를 설계한다면 동작을 예측하는 경로와 실제로 관측한 근거를 기록하는 경로를 분리한 SynapMem의 방식을 가져오고 싶다.

**한계(필자의 판단).** [매 호출 초기화 실험](https://arxiv.org/pdf/2612.45040v1#page=60)에서 누적된 이력에 의존한다는 사실은 확인할 수 있지만, 특정 관측을 어느 순간에 꺼내 쓰는지는 알기 어렵다.

**확인 제안.** [WorldMemory가 뚜껑을 고르기 전에 recurrent token을 맞바꾼 실험](/paper/p/2612.18403/)을 응용해 물체 위치만 다르게 놓고 같은 덮개로 가린 두 실행을 준비하자. 현재 관측과 noise를 고정한 채 처음 손을 뻗기 직전에 한 번만 fast weights를 맞바꾸고, 상대편 물체가 있던 곳으로 손이 향한 비율을 비교해 보자.

### 관련 논문

- [RoboMME에서 반복 동작이 정체될 때 Astra가 고정된 VLA를 다시 검토하는 시점](/paper/p/2612.26742/)
- [PipeKV가 영상 인코딩과 denoising 열 단계를 겹쳐 latency를 줄이는 방법](/paper/p/2612.37657/)
