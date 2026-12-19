---
layout: paper-brief
nav_exclude: true
section: paper
title: "STARFlow Policy: Learning Robot Actions with Normalizing Flows"
description: "STARFlow Policy scores all 224 controls of a proposed handover together. On RoboTwin Easy, action-only GRPO raised block handover success from 32/50 to 46/50."
paper_id: arxiv:2612.16334
permalink: /paper/p/2612.16334/
comment_id: paper-2612.16334
date: 2026-12-19
published_on: 2026-12-10
language: en
comments: true
authors: ["Ruichen Deng", "Mutian Tong", "Qinyu Zhao", "Wanxi Dong", "Yong-Hyun Park", "Liang Zheng", "Lingjie Liu", "Jiatao Gu"]
affiliations: ["University of Pennsylvania", "Australian National University"]
venue: "arXiv preprint"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.16334v1"
aliases: ["STARFlow Policy", "TARFlow", "Autoregressive Normalizing Flow", "GRPO", "Tweedie denoising", "SmolVLM", "RoboTwin 2.0", "LIBERO-Plus"]
resource_links:
  - label: "Project"
    url: "https://starflow-policy.github.io/"
  - label: "Code"
    url: "https://github.com/GMLR-Penn/STARFlow-Policy"
  - label: "Weights"
    url: "https://huggingface.co/Rayykia/STARFlow-Policy"
summary: "STARFlow computes the exact likelihood of a proposed action chunk and uses it to learn from a binary reward. Block handover improved from 32/50 to 46/50 even without a language plan."
summary_ko: "STARFlow는 제안한 action chunk 전체의 likelihood를 정확히 구해 성공과 실패만으로 policy를 갱신한다. 블록 전달에서는 언어 계획을 생성하지 않는 모델도 50회 중 32회에서 46회로 성공이 늘었다."
paper_format: method
paper_tags: ["domain.robotics", "domain.physical-ai", "domain.generative-modeling", "topic.robot-manipulation", "topic.robot-learning", "contribution.method", "contribution.model", "artifact.policy", "family.action-model", "backbone.transformer", "modality.language", "execution.action-chunking", "execution.closed-loop", "evalcoverage.multi-embodiment-evaluation", "release.open-code", "release.open-weights", "release.training-code", "release.evaluation-code", "release.demo-video"]
featured_tags: ["mechanism.autoregressive-normalizing-flow", "execution.action-chunking", "bench.robotwin-2-0", "armmodel.xarm-7", "learning.online-rl"]
conditions:
  - label: "LIBERO · SmolVLM-500M encoder, conditional flow"
    source: "Sections 3.1–3.2, Table 1 and Appendix A"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "action.cartesian-delta", "action.gripper-command", "evalcoverage.multi-task-evaluation", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "learning.imitation-learning", "traincoverage.multi-task-training", "metric.likelihood", "metric.latency", "inference.sampling", "inference.multi-step", "acceleration.caching"]
    sensors:
      - ["modality.rgb", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "LIBERO and LIBERO-Plus · published OpenVLA-OFT"
    source: "Table 1 and Table A.2"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "action.cartesian-delta", "action.gripper-command", "evalcoverage.multi-task-evaluation", "methodrole.baseline", "modelname.openvla"]
  - label: "LIBERO · score correction disabled or prefix moved"
    source: "Table A.3"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.libero", "sim.mujoco", "armcount.single-arm", "embodiment.fixed-base-arm", "action.cartesian-delta", "action.gripper-command", "evalcoverage.multi-task-evaluation", "methodrole.ablation", "probe.controlled-ablation", "metric.latency"]
  - label: "LIBERO-Plus · same checkpoint on perturbations"
    source: "Table A.2"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "armcount.single-arm", "sim.mujoco", "probe.input-perturbation", "robust.visual-shift", "unseen.unseen-pose", "evalcoverage.multi-task-evaluation"]
  - label: "RoboTwin 2.0 · clean demonstrations, actions only"
    source: "Tables 1 and 3, Appendix A"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.robotwin-2-0", "armcount.bimanual", "action.gripper-command", "task.handover", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "traincoverage.multi-task-training", "learning.imitation-learning", "evalcoverage.multi-task-evaluation"]
    base_model: modelname.qwen3-vl
    sensors:
      - ["modality.rgb", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "RoboTwin 2.0 · joint subtask text and controls"
    source: "Table 3 and Appendix B"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.robotwin-2-0", "armcount.bimanual", "action.gripper-command", "task.handover", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "traincoverage.multi-task-training", "learning.imitation-learning", "annotation.language-instruction", "objective.next-token-prediction", "agent.subgoal-planning", "evalcoverage.multi-task-evaluation"]
    base_model: modelname.qwen3-vl
    sensors:
      - ["modality.rgb", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "RoboTwin 2.0 · 500 extra randomized demonstrations per task"
    source: "Table 1, Appendix A"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.robotwin-2-0", "armcount.bimanual", "action.gripper-command", "task.handover", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "traincoverage.multi-task-training", "robust.visual-shift", "learning.imitation-learning", "dataquality.data-scaling", "evalcoverage.multi-task-evaluation"]
    base_model: modelname.qwen3-vl
    sensors:
      - ["modality.rgb", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "Block handover · restricted GRPO, with or without language"
    source: "Section 3.3, Table 4, Appendix B"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "bench.robotwin-2-0", "armcount.bimanual", "action.gripper-command", "task.handover", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "evalcoverage.single-task-evaluation", "learning.online-rl", "trainstage.post-training", "collectionmethod.policy-rollouts", "annotation.success-label", "statistics.paired-trials", "statistics.significance-test"]
    base_model: modelname.qwen3-vl
    sensors:
      - ["modality.rgb", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
      - ["modality.proprioception", "origin.simulated", "use.policy-input", "stage.training-and-inference"]
  - label: "Fourier GR-1 · 24 simulated tabletop tasks"
    source: "Table 1, Appendix A and Table D.5"
    tags: ["evalenv.simulation", "metric.success-rate", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "embodiment.humanoid", "eef.dexterous-hand", "traincoverage.multi-task-training", "evalcoverage.multi-task-evaluation", "scenario.tabletop"]
  - label: "xArm 7 · 48 demonstrations per drawer or cube task"
    source: "Fig. 4, Table D.6"
    tags: ["evalenv.real-robot", "armmodel.xarm-7", "embodiment.fixed-base-arm", "armcount.single-arm", "task.pick-and-place", "metric.success-rate", "adapt.lora", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "object.articulated-object", "scenario.multi-stage", "datasource.real-world-data"]
    base_model: modelname.qwen3-vl
  - label: "xArm 7 · 50 demos each, StarVLA-OFT and π0.5"
    source: "Table 2, Appendix D.3"
    tags: ["evalenv.real-robot", "armmodel.xarm-7", "embodiment.fixed-base-arm", "armcount.single-arm", "task.pick-and-place", "metric.success-rate", "adapt.lora", "protocol.closed-loop-rollout", "methodrole.baseline", "modelname.pi0-5", "task.regrasping", "task.grasping"]
  - label: "xArm 7 · 50 demos each, Qwen3-VL deep block"
    source: "Table 2, Appendix D.3"
    tags: ["evalenv.real-robot", "armmodel.xarm-7", "embodiment.fixed-base-arm", "armcount.single-arm", "task.pick-and-place", "metric.success-rate", "adapt.lora", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.vlm", "task.regrasping", "task.grasping", "datasource.real-world-data"]
    base_model: modelname.qwen3-vl
  - label: "xArm 7 · 50 demos each, π0.5 deep block"
    source: "Table 2, Appendix D.3"
    tags: ["evalenv.real-robot", "armmodel.xarm-7", "embodiment.fixed-base-arm", "armcount.single-arm", "task.pick-and-place", "metric.success-rate", "adapt.lora", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "lineage.foundation-vla", "task.regrasping", "task.grasping", "datasource.real-world-data"]
    base_model: modelname.pi0-5
    sensors:
      - ["modality.proprioception", "use.policy-input", "origin.measured", "stage.training-and-inference"]
  - label: "G1 · three-point tracking from head and wrist targets"
    source: "Fig. 6, Section 4.4 and Appendix C"
    tags: ["evalenv.simulation", "sim.mujoco", "envframework.mjlab", "armmodel.unitree-g1", "embodiment.humanoid", "modality.proprioception", "action.joint-position", "control.position-control", "execution.receding-horizon", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "metric.pose-error", "metric.policy-frequency", "transfer.distillation"]
  - label: "G1 · caption-conditioned motion and distilled decoding"
    source: "Sections 3.4 and 4.5, Table 5, Appendix C"
    tags: ["evalenv.simulation", "sim.mujoco", "envframework.mjlab", "armmodel.unitree-g1", "embodiment.humanoid", "modality.proprioception", "action.joint-position", "control.position-control", "execution.receding-horizon", "protocol.closed-loop-rollout", "methodrole.proposed-method", "mechanism.autoregressive-normalizing-flow", "task.locomotion", "transfer.distillation", "inference.distillation-based-sampling", "acceleration.policy-distillation", "acceleration.caching", "metric.latency", "metric.policy-frequency", "metric.task-score"]
figures:
  - image: "/paper/p/2612.16334/images/flow.png"
    alt:
      en: "Arrows connecting action chunks and Gaussian latents, with manipulation and humanoid examples"
      ko: "action chunk와 Gaussian latent 사이의 두 방향과 조작 및 휴머노이드 사례"
    caption:
      en: "Follow the arrows from a known chunk to noise to score it. Reverse direction to turn noise into a sequence of controls."
      ko: "이미 아는 chunk의 밀도를 구하려면 action에서 잡음으로 가는 화살표를 따라간다. 반대 방향으로 읽으면 잡음을 제어 명령으로 바꾸는 과정이다."
    locator: "Fig. 1 · PDF p. 1"
    source: "https://arxiv.org/pdf/2612.16334v1#page=1"
  - image: "/paper/p/2612.16334/images/blocks.png"
    alt:
      en: "An encoder feeding a deep block on the left and a language model acting as the block on the right"
      ko: "왼쪽은 encoder가 deep block에 정보를 주고 오른쪽은 언어 모델이 직접 deep block 역할을 하는 구조"
    caption:
      en: "On the right, a plan can precede the action latents in the same backbone. Both designs keep the shallow transforms between the latent sequence and the controls."
      ko: "오른쪽에서는 같은 backbone이 계획 문장에 이어 action latent를 생성한다. 두 구조 모두 latent와 제어값 사이에 shallow block을 둔다."
    locator: "Fig. 2 · PDF p. 5"
    source: "https://arxiv.org/pdf/2612.16334v1#page=5"
  - image: "/paper/p/2612.16334/images/grpo.png"
    alt:
      en: "Training success by collection round for block handover with and without plans"
      ko: "계획 생성 여부에 따른 블록 전달 학습 중 수집 회차별 성공률"
    caption:
      en: "The dots are training results and the curves smooth ten rounds. The plan run takes more optimizer updates per round through round 41. Table 4 reports the separate test."
      ko: "점은 학습 중의 성적, 선은 열 회차를 평활화한 값이다. 41회차까지는 계획을 생성하는 쪽의 회차당 update가 더 많았다. 별도의 평가 성적은 표 4에 있다."
    locator: "Fig. 5 · PDF p. 12"
    source: "https://arxiv.org/pdf/2612.16334v1#page=12"
  - image: "/paper/p/2612.16334/images/xarm.png"
    alt:
      en: "Three xArm sequences with a blue cube, a drawer, a cabinet and a green plate"
      ko: "파란 큐브와 서랍, 수납장, 초록 접시를 다루는 xArm의 세 가지 실행 과정"
    caption:
      en: "Read left to right. These drawer, cabinet and plate trials belong to the 48-demonstration study. The red-cup comparison uses 50 demonstrations per task."
      ko: "왼쪽에서 오른쪽으로 읽는다. 서랍·수납장·접시를 다루는 세 행은 시범 48개를 쓴 실험이다. 빨간 컵 비교에서는 과제당 50개를 썼다."
    locator: "Fig. 4 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.16334v1#page=10"
---

## At a Glance

- **Problem.** A robot reaching for a handover has several plausible meeting points. To learn from a later success it needs to assign a likelihood to the coordinated movement it actually proposed.
- **Contribution.** STARFlow Policy models a sequence of continuous commands as one distribution. The policy can imitate demonstrations, refine a sample and learn from a final success bit using that distribution.
- **Novelty.** Invertible autoregressive blocks alternate their order in time. A sampled future can change the first reach, while the joint density of a known chunk is available in one forward pass.
- **Evidence.** In simulated RoboTwin Easy block handover, action-only success rose from 32/50 to 46/50 after reinforcement learning. With a language plan it rose from 31/50 to 44/50.
- **Limitation.** Sampling still takes sequential work. The reward experiment covers one handover task and the largest average benefit from language plans occurs on the shortest task group.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="en" %}

## Mechanism

### Why can the last command change the first reach?

Two grippers have to pass a red block from left to right and leave it on a blue pad. A handover near the left gripper and one near the right can both work. Each requires a different approach. Choosing an average reach and a separately plausible transfer can put the two grippers on different paths. STARFlow samples the movement as a whole, even when the controller will send only the first command before looking again.

An action chunk contains H rows and d control values per row. Each row is one continuous token. In RoboTwin 2.0 the simulated ALOHA-AgileX has six joint commands and a gripper command on each arm. A 16-step proposal therefore has 224 scalar entries. Images, robot state and the instruction supply the context. The policy can also generate a short text plan before predicting those controls. [Section 3.1](https://arxiv.org/pdf/2612.16334v1#page=4)

For a four-step illustration, hold the first latent vector u₁ fixed and change the fourth. A block that decodes from right to left first turns u₄ into a command, then uses the result to decode positions three and two. Those decoded positions determine the shift and scale at position one. The first command, `μ₁ + σ₁ ⊙ u₁`, can now change even though its own latent stayed fixed. The dependency runs through a sampled continuation. Every camera observation still comes from the present or earlier. [Example on p. 5](https://arxiv.org/pdf/2612.16334v1#page=5)

### How to score all 224 values together

A normalizing flow builds a density by mapping data reversibly to a distribution whose density is easy to evaluate. Here a deep Transformer models a sequence of latent vectors, and several shallower Transformers transform between these latents and the controls. In one block, the inverse used to **generate** a value is `x = μ + σ ⊙ z`. The map used to **score** it is `z = (x − μ) / σ`, applied channel by channel. The shift and positive scale depend only on positions already visited in the block’s own traversal order.

For a recorded demonstration, normalize each channel with training statistics and add small Gaussian noise to get `ã = a + ηε`. A gripper held closed for an entire reach otherwise gives a very narrow training distribution. The shallow maps turn the perturbed chunk into `u = s(ã)`. The deep block predicts a diagonal Gaussian for each uⱼ using the observation context and preceding latent rows. Its prediction at each position can be computed from the known prefix of the demonstration.

The next step accounts for how much the transform stretches or compresses volume. In the block’s traversal order the Jacobian is triangular. Its diagonal consists of reciprocal scales. Each shallow block therefore contributes the negative sum of its log scales. Adding those terms to the sum of the deep Gaussian log densities gives `log q(ã | context)`. Training minimizes the negative of that quantity divided by H × d and averaged over demonstrations and noise. This is the exact density of the smoothed proposal under the model. It says nothing directly about whether the block will land on the pad. [Equations 4–5](https://arxiv.org/pdf/2612.16334v1#page=5)

All the positions of a known sequence can be scored in parallel within a block by masking future inputs. During generation each position has to wait for the preceding samples in its traversal. The deep block caches the context, samples one latent at a time and extends the cache. Each shallow inverse has a cache for its own direction. In a continuous normalizing flow an ordinary differential equation describes a trajectory through intermediate distributions. Here a finite chain of invertible shifts and scales supplies the density calculation directly.

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="en" %}

### Where do the cameras and the plan enter?

On single-arm LIBERO, a jointly trained SmolVLM-500M-Instruct encoder converts two 384 × 384 images into 36 tokens each. Adding 50 padded text positions gives 122 vectors of width 960. A projection to width 1,024 and one more token for proprioception produce a 123-token prefix. Only the 14-layer deep block reads that prefix. Each of five shallow blocks has two layers. All use 16 attention heads. A ten-step chunk gives three translation increments, three rotation increments and one gripper command per step. The smoothing scale is 0.05 in normalized units. [Appendix A](https://arxiv.org/pdf/2612.16334v1#page=23)

On RoboTwin, Qwen3-VL-4B serves as the deep block itself. To supervise a plan, the authors split demonstrations at gripper openings and closings, merging simultaneous events on both arms. A captioner sees the instruction, head-camera views at the start and end of the segment, the event and earlier captions. It names an arm, object and action. One annotation actually calls the blue pad a blue block. This illustrates how an error can enter before policy training.

For the first 16 frames of a subtask, the text target is its caption followed by an end-of-plan token. At other frames the target is the end token alone. The progress field contains the preceding caption during those first 16 frames and the current one afterward. Token cross-entropy with weight one is added to the per-coordinate action loss. The same teacher-forced pass predicts the words and the latent Gaussian parameters conditioned on them. At supervised evaluation, the policy decodes the plan greedily and carries its own last nonempty plan into the next query. [Equation 6](https://arxiv.org/pdf/2612.16334v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.16334v1#page=25)

In the authors’ rollout the policy calls for a left-hand grasp at step 0, transfer to the right at 64 and release by the left at 160. At 176 the right hand is to place the block on the blue pad. At 208 it should release. Between changes the end token lets the robot continue immediately. The choice to keep a plan will still contribute to the likelihood in reinforcement learning.

### Which action enters the robot and which enters the loss?

First refine the noisy proposal. The score here is the gradient of log density with respect to the proposal. It points toward locally higher density. Starting from the standard Gaussian score, the decoder carries the gradient through each inverse using a vector–Jacobian product and adds the gradient of that block’s log determinant. This produces one Tweedie correction, `â = ã + η² ∇ log q(ã)`, without running the whole model backward again after sampling. The robot receives commands after correction, conversion to control units and clipping. [Algorithm 1](https://arxiv.org/pdf/2612.16334v1#page=6)

The training collector stores the original normalized proposal before all three operations. It executes all 16 commands, with at most 400 control steps per episode. The standard evaluation sends commands one step at a time. For group relative policy optimization (GRPO), eight episodes start from the same scene seed. A completed handover earns one, a failure zero. Groups with eight identical returns are discarded. In a mixed group the normalized return of each episode supplies the advantage for every decision in it.

For each stored decision the model computes the change in log density of the entire proposed chunk relative to the pre-update policy. With a plan, it adds the change in summed word log probabilities through the end token, even for an immediate end. Exponentiating gives one joint ratio, clipped in the objective with bounds 0.80 and 1.28. The reference is rescored before optimization, which matters for samples collected in an earlier round. No gradient passes through the executed commands or their clipping to [−1, 1]. [Equation 7](https://arxiv.org/pdf/2612.16334v1#page=7)

Both official runs freeze the shallow maps and stop gradients through the predicted scales. The same stored proposal then maps to the same latent under both policies, so the shallow log determinants cancel. The action gradient updates the means and their shared backbone. This restriction is essential for reproducing the reported comparison. [Update details](https://arxiv.org/pdf/2612.16334v1#page=26)

## Evidence

### Does language help where a task has many stages?

The authors train each policy on the same 50 clean demonstrations per task across 50 RoboTwin tasks. Each split has ten evaluation episodes per task. Hard varies clutter, textures, lighting and table height. The table separates the matched plan comparison from the experiment adding 500 randomized demonstrations per task. [Tables 1](https://arxiv.org/pdf/2612.16334v1#page=9) [and 3](https://arxiv.org/pdf/2612.16334v1#page=11)

| RoboTwin 2.0 · simulation | Easy, 500 episodes | Hard, 500 episodes |
| --- | --- | --- |
| Clean · actions | 67.2% | 8.8% |
| Clean · plans and actions | 72.0% | 10.8% |
| Clean plus randomized · actions | 91.8% | 88.6% |

Adding plans yields 24 extra successes on Easy and ten on Hard. On Easy, 18 tasks improve and 16 decline. The 15 shortest tasks, averaging at most 2.5 subtasks, gain 10.7 points on average, the next 25 gain 4.8 and the ten tasks averaging more than four annotated subtasks lose 4.0 points. Bell pressing alone rises from one to ten successes out of ten. A two-sided sign test excluding ties gives p = 0.86 on Easy and 0.17 on Hard. The mean gain does not establish a consistent advantage across tasks. Adding randomized data also changes sample count and diversity together. [Breakdown](https://arxiv.org/pdf/2612.16334v1#page=26)

{% assign artwork = page.figures[2] %}
{% include paper-figure.html figure=artwork lang="en" %}

### Learning from the final handover result

The official Easy test gives each checkpoint 50 episodes on block handover alone. Action-only improves from 32 to 46 successes, a 28-point gain. With plans the count goes from 31 to 44, a 26-point gain. On 49 shared seeds without plans, 15 change from failure to success and one from success to failure. With plans the corresponding counts are 12 and one on 46 shared seeds. Each policy improves relative to its own imitation starting point. [Table 4](https://arxiv.org/pdf/2612.16334v1#page=11) · [Paired counts](https://arxiv.org/pdf/2612.16334v1#page=27)

Training success with plans first averages 90% around round 100 versus 210 without. Through round 41 the model with plans took 16 optimizer updates per round and its counterpart took four. The reported test checkpoints also come from different rounds, 130 and 330 respectively. The curves cannot isolate language as the cause of faster learning.

### How much does the final correction buy?

A single LIBERO checkpoint achieves 1,967/2,000 across four suites of ten tasks with 50 starts each. Removing score correction from that same checkpoint lowers success from 98.35% to 96.45%. With the correction, the checkpoint also achieves 72.6% on 10,030 LIBERO-Plus perturbations, ranging from 96.9% for lighting changes to 53.8% for changed initial robot states. Published OpenVLA-OFT figures are 97.1% and 69.6% on the two benchmarks. On simulated Fourier GR-1 Tabletop the flow executes 12 commands before replanning and succeeds in 651/1,200 trials without guidance across 24 tasks. [Table 1](https://arxiv.org/pdf/2612.16334v1#page=9) · [Appendix A](https://arxiv.org/pdf/2612.16334v1#page=25)

On an RTX 4080 SUPER the LIBERO policy takes 74.10 ms per ten-command chunk. Encoding takes 12.11 ms, sampling 50.10 and correction 11.89. With key–value caching, the six blocks still require 54 sequential token evaluations beyond the prefix. One-pass scoring and control latency answer different questions. [Table A.3](https://arxiv.org/pdf/2612.16334v1#page=24)

### A cup on its side changes the grasp

On a physical UFACTORY xArm 7, a fallen cup requires the gripper to thread a finger through the handle and roll the cup until the handle clears the table before grasping it for the lift. Each policy uses LoRA with 50 demonstrations per task. Each cell gives successes in 20 hardware trials. The π₀.₅ variants share a prompt with eight state values, but their adaptation settings differ. [Table 2](https://arxiv.org/pdf/2612.16334v1#page=10) · [Setup](https://arxiv.org/pdf/2612.16334v1#page=36) · [Cup sequence](https://arxiv.org/pdf/2612.16334v1#page=37)

| Real xArm 7 | π₀.₅ | STARFlow with Qwen3 | STARFlow with π₀.₅ |
| --- | --- | --- | --- |
| Blue cube on cabinet | 18/20 | 11/20 | 17/20 |
| Upright cup on cabinet | 14/20 | 16/20 | 19/20 |
| Sideways cup on cabinet | 8/20 | 10/20 | 15/20 |
| Hang red cup | 6/20 | 8/20 | 12/20 |

The π₀.₅ flow gains seven successes on the sideways cup and loses one on the blue cube relative to the π₀.₅ baseline. A separate Qwen3-VL-4B-Instruct study uses 48 demonstrations per task. Opening a drawer and placing the cube inside scores 50%, placing it on the cabinet 56%, and putting it on a green plate before closing the drawer 71%. Table D.6 gives percentages without trial counts for those three tasks.

{% assign artwork = page.figures[3] %}
{% include paper-figure.html figure=artwork lang="en" %}

### What did faster humanoid decoding cost?

In MuJoCo through mjlab, the Unitree G1 predicts 16 targets for each of 29 joints, covering 0.32 s. A 200 Hz PD controller follows the first target for 20 ms before the next observation. The tracking policy sees head and wrist targets. The text policy caches the instruction and observed state history, discarding temporary action entries after each query. A small Transformer learns by squared error to reproduce a frozen teacher’s corrected commands from latents and hidden states. With one future position it needs just two latents for the first command. [Section 3.4](https://arxiv.org/pdf/2612.16334v1#page=8) · [Figure 6](https://arxiv.org/pdf/2612.16334v1#page=12)

At guidance scale one on an L40S, median BF16 replanning time drops from 68.2 to 6.3 ms, excluding observation transfer and simulation. A separate FP32 test at guidance scale three uses 250 clips and two seeds. A blinded vision-language judge rates completion at 62.8% with full decoding and 57.6% with distillation, and falls rise from 8 to 16 in 500 rollouts. These are simulations. The [public repository](https://github.com/GMLR-Penn/STARFlow-Policy#model-checkpoints) links manipulation weights. [Table 5 and timing](https://arxiv.org/pdf/2612.16334v1#page=13)

## Further Analysis

For a coordinated handover, keeping the sampled proposal alongside the executed command makes a terminal reward usable for the entire proposed movement. This distinction also makes it possible to inspect how often the correction or clipping changes a grasp.

**Limitation (my assessment).** The two [handover runs](https://arxiv.org/pdf/2612.16334v1#page=27) use different update schedules, so the earlier rise of the plan curve leaves the contribution of language unresolved.

**Proposed check.** Match collection seeds, optimizer updates and test checkpoints, then score failures before contact, during transfer and after release separately for both policies.

### Related Papers

- [Unified-RUA](/paper/p/2612.16356/) chooses between tool calls and trajectory coefficients, offering another way to coordinate language and control.
- [HanToken](/paper/p/2612.12561/) groups four time steps by joint for a bimanual bottle task. Compare that unit with one STARFlow token spanning both arms at one instant.
- [π₁](/paper/p/pi1/) revisits the high-level decision every one to two seconds while making faster adjustments roughly every 250 ms. Its timing helps separate a plan update from an action update.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 양손으로 블록을 주고받을 때 두 손이 만날 위치는 여러 곳일 수 있다. 전달에 성공한 뒤 그 움직임을 강화하려면 양팔이 함께 움직이도록 제안한 동작 전체의 likelihood를 알아야 한다.
- **기여.** STARFlow Policy는 연속 제어 명령 여러 개의 결합분포를 모델링한다. 이 분포로 시범을 모방하고, 뽑은 동작을 한 번 보정하며, 마지막에 주어지는 성공과 실패만으로 학습할 수 있다.
- **Novelty.** 가역적인 autoregressive block들이 시간축을 읽는 방향을 번갈아 바꾼다. 나중에 할 동작을 어떻게 뽑았느냐에 따라 첫 접근이 달라지며, 이미 아는 chunk 전체의 확률밀도는 한 번의 forward pass로 구한다.
- **검증.** RoboTwin Easy의 블록 전달 시뮬레이션에서 강화학습 후 action만 생성한 모델은 32/50에서 46/50으로, 언어 계획까지 생성한 모델은 31/50에서 44/50으로 성공이 늘었다.
- **한계.** 새로운 동작을 뽑을 때는 여전히 순차 계산이 필요하다. 보상으로 학습한 비교는 블록 전달 한 과제이고, 언어 계획의 평균 이득이 가장 큰 과제군은 가장 짧은 과제들이었다.

{% assign artwork = page.figures[0] %}
{% include paper-figure.html figure=artwork lang="ko" %}

## 작동 원리

### 마지막 동작을 바꾸면 처음 뻗는 손이 왜 달라질까?

왼손이 잡은 빨간 블록을 오른손으로 넘겨 파란 패드 위에 두어야 한다. 왼손 가까이에서 건네도 되고 오른손 가까이에서 건네도 되지만 두 경우 처음 손을 뻗는 방향은 달라진다. 접근할 때는 둘의 중간쯤을 향하고 전달할 때는 별도로 그럴듯한 위치를 고르면 두 손이 서로 다른 길을 갈 수 있다. STARFlow는 첫 명령 하나만 내보내고 장면을 다시 볼 때도 먼저 이어질 동작 전체를 함께 뽑는다.

Action chunk는 H개 시점과 시점당 d개 제어값으로 구성된 행렬이다. 한 행이 연속값을 담은 token 하나다. RoboTwin 2.0의 가상 ALOHA-AgileX는 팔마다 관절 명령 여섯 개와 gripper 명령 하나를 쓴다. 두 팔이 16 step 동안 움직일 후보 하나에는 그래서 224개의 값이 들어간다. 카메라 영상, 로봇 상태와 지시문이 현재 문맥을 구성한다. Policy가 먼저 짧은 계획 문장을 만든 뒤 이를 참고해 제어값을 예측할 수도 있다. [§3.1](https://arxiv.org/pdf/2612.16334v1#page=4)

논문이 설명에 쓴 네 step 예시에서 첫 latent vector인 u₁은 고정하고 네 번째 값만 바꿔 보자. 오른쪽에서 왼쪽으로 복원하는 block은 u₄를 먼저 동작으로 바꾸고 그 결과를 사용해 세 번째와 두 번째 위치를 차례로 복원한다. 이렇게 복원한 값들이 첫 위치에서 얼마를 더하고 곱할지를 정한다. 따라서 첫 명령인 `μ₁ + σ₁ ⊙ u₁`은 자기 위치의 latent가 같아도 바뀔 수 있다. 여기서 영향을 준 미래는 모델이 이번에 뽑은 동작 후보의 뒷부분이다. 카메라로 본 장면은 모두 현재까지 얻은 것뿐이다. [5쪽의 예시](https://arxiv.org/pdf/2612.16334v1#page=5)

### 224개 값을 함께 채점하는 방법

Normalizing flow는 데이터를 확률밀도 계산이 쉬운 분포로 가역 변환해 원래 데이터의 밀도를 구하는 방법이다. 여기서는 깊은 Transformer인 deep block이 latent의 시퀀스를 모델링하고, 여러 개의 얕은 Transformer인 shallow block이 latent와 제어값 사이를 변환한다. 한 block에서 값을 **생성**할 때는 `x = μ + σ ⊙ z`를, 주어진 값을 **채점**할 때는 `z = (x − μ) / σ`를 채널별로 적용한다. 각 block에서 순서상 앞서 방문한 위치들로부터 이동량 μ와 양수인 배율 σ를 정한다.

학습할 때는 시범의 각 채널을 학습 데이터의 통계로 정규화하고 작은 Gaussian noise를 더해 `ã = a + ηε`를 만든다. 손을 뻗는 내내 gripper를 닫고 있는 구간처럼 시범이 지나치게 좁은 범위에 몰릴 때 분포에 약간의 폭을 주는 역할이다. Shallow block들을 거치면 잡음을 더한 chunk가 `u = s(ã)`로 바뀐다. Deep block은 현재 관측과 앞쪽 latent를 보고 각 uⱼ에 대해 대각 공분산을 갖는 Gaussian의 파라미터를 예측한다. 시범이 주어졌으므로 각 위치에서 참고할 앞부분은 이미 알고 있다.

다음은 변환으로 공간의 부피가 얼마나 늘거나 줄었는지 반영할 차례다. 각 block의 진행 순서대로 변수를 나열하면 Jacobian이 삼각행렬이고 대각 원소는 배율의 역수다. 그래서 각 shallow block이 더할 항은 배율마다 로그를 취해 합한 뒤 부호를 바꾼 값이다. 여기에 deep block의 Gaussian log density를 시점마다 더하면 `log q(ã | context)`를 얻는다. 이 값에 음수를 붙여 H × d로 나누고 시범과 잡음에 걸쳐 평균한 loss를 최소화한다. 모델이 잡음을 섞은 동작 후보에 부여한 정확한 확률밀도다. 그 자체로 패드 위에 블록을 잘 놓을지를 알려 주지는 않는다. [식 4–5](https://arxiv.org/pdf/2612.16334v1#page=5)

주어진 시퀀스를 채점할 때는 각 위치에서 미래 입력을 가린 뒤 한 block 안의 모든 위치를 병렬로 처리할 수 있다. 생성할 때는 자신의 순서에서 앞선 값이 뽑히기를 기다려야 한다. Deep block은 현재 문맥을 캐시에 저장한 뒤 latent를 한 개씩 뽑아 덧붙인다. 각 shallow block도 역변환 순서에 맞는 캐시를 따로 갖는다. Continuous normalizing flow에서는 미분방정식으로 중간 분포를 지나는 연속시간 경로를 기술한다. 여기서는 유한 개의 가역적인 이동과 배율 변환을 합성해 밀도를 직접 계산한다.

{% assign artwork = page.figures[1] %}
{% include paper-figure.html figure=artwork lang="ko" %}

### 영상과 계획 문장은 어디에 들어갈까?

단일 팔을 쓰는 LIBERO에서는 함께 학습하는 SmolVLM-500M-Instruct encoder가 384 × 384 영상 두 장을 장당 36개 token으로 바꾼다. 여기에 padding을 포함한 텍스트 50자리를 더하면 폭 960인 벡터가 122개다. 폭 1,024로 투영하고 로봇 자체 상태를 나타내는 proprioception token 하나를 더한 123개가 입력 앞부분인 prefix다. 이 prefix는 14층 deep block만 읽는다. 나머지 shallow block 다섯 개는 각각 2층이고 모두 16개 attention head를 쓴다. 출력은 열 step이며 매번 위치 변화량 세 개, 회전 변화량 세 개, gripper 명령 하나를 담는다. 정규화한 공간에서 잡음의 크기 η는 0.05다. [부록 A](https://arxiv.org/pdf/2612.16334v1#page=23)

RoboTwin에서는 Qwen3-VL-4B 자체가 deep block이다. 계획에 쓸 정답을 만들 때는 gripper가 열리고 닫히는 시점으로 시범을 나눈다. 두 손에서 동시에 일어난 사건은 한 번으로 합친다. 문장을 붙이는 모델이 지시문, 구간 처음과 끝의 머리 카메라 영상, gripper 전환, 앞선 설명을 보고 어떤 팔로 어느 물체에 무슨 동작을 할지 적는다. 실제로 파란 패드를 파란 블록이라고 적은 예가 있다. Policy가 학습하기 전부터 정답 문장에 오류가 들어갈 수 있는 지점이다.

세부 동작의 처음 16 frame은 진행 상황으로 직전 문장을 주고 현재 문장과 계획 종료 token을 차례로 예측하게 한다. 이후에는 현재 문장을 진행 상황으로 주고 종료 token 하나만 예측하게 한다. 계획 token에 대한 cross-entropy를 가중치 1로 좌표당 action loss에 더한다. 정답을 입력으로 주는 한 번의 teacher forcing으로 단어와 그 단어들을 조건으로 한 latent의 Gaussian 파라미터를 함께 예측한다. 모방학습 모델을 평가할 때는 매번 가장 확률이 높은 token을 고르는 방식으로 계획을 만든다. 빈 문장이 나오면 자신이 마지막으로 생성한 내용이 있는 계획을 다음 질의까지 들고 간다. [식 6](https://arxiv.org/pdf/2612.16334v1#page=6) · [부록 B](https://arxiv.org/pdf/2612.16334v1#page=25)

저자의 실행 기록에서 step 0에는 왼손으로 잡고, 64에는 오른손으로 넘기고, 160에는 왼손을 놓으라는 문장이 나온다. 176에서 오른손으로 블록을 파란 패드 위에 놓고 208에서 오른손을 열도록 한다. 전환 사이에는 종료 token을 곧바로 내고 행동으로 넘어갈 수 있다. 기존 계획을 유지한 이 선택도 강화학습에서는 likelihood에 반영된다.

### 로봇에 보내는 값과 loss에 넣는 값은 언제 갈라질까?

먼저 잡음이 섞인 동작 후보를 보정한다. 여기서 score는 후보에 대한 log density의 기울기로, 주변에서 모델의 밀도가 더 높아지는 방향을 가리킨다. 표준 Gaussian의 score에서 출발해 각 역변환을 진행할 때마다 vector–Jacobian product로 기울기를 전달하고 해당 block의 log determinant 기울기를 더한다. 이렇게 하면 샘플링이 끝난 뒤 모델 전체를 다시 거슬러 계산할 필요 없이 `â = ã + η² ∇ log q(ã)`라는 Tweedie 보정을 한 번 적용할 수 있다. 보정하고 제어 단위로 되돌린 다음 허용 범위로 자른 명령이 로봇으로 간다. [알고리즘 1](https://arxiv.org/pdf/2612.16334v1#page=6)

학습용 수집기는 이 세 과정을 거치기 전의 정규화된 원래 후보를 저장한다. 수집할 때는 16개 명령을 모두 실행하며 한 episode는 최대 400 control step이다. 표준 평가에서는 한 step씩 명령을 실행한다. Group Relative Policy Optimization(GRPO)을 위해 같은 장면 seed에서 여덟 번 시작한다. 전달을 마치면 1, 실패하면 0을 준다. 여덟 번의 결과가 모두 같으면 버린다. 두 결과가 섞인 그룹에서는 각 episode의 보상을 그룹 안에서 정규화해 그 episode의 모든 결정에 같은 advantage를 준다.

저장한 결정 하나마다 갱신 직전 policy에 비해 제안한 chunk 전체의 log density가 얼마나 달라졌는지 구한다. 계획을 만드는 모델이라면 단어별 log probability를 종료 token까지 더한 값의 변화량도 더한다. 처음부터 종료 token을 낸 경우도 포함한다. 합에 지수함수를 적용하면 하나의 결합 likelihood ratio가 되고 목적함수에서 쓰는 clipping 경계는 0.80과 1.28이다. 이전 회차에서 수집한 시도가 섞일 수 있어 기준값은 최적화 직전에 다시 계산해 고정한다. 실행 시 보정과 단위 복원, [−1, 1] 범위로 자르는 연산을 따라서는 gradient를 전달하지 않는다. [식 7](https://arxiv.org/pdf/2612.16334v1#page=7)

공식 비교에 쓴 두 학습에서는 모두 shallow block을 고정하고 예측한 배율로 가는 gradient도 끊었다. 같은 후보가 양쪽 policy에서 같은 latent로 변환되므로 두 log density의 차이를 구할 때 shallow block의 log determinant 항은 상쇄된다. Action 쪽 gradient는 예측한 평균과 이를 만든 공용 backbone을 갱신한다. 보고된 결과를 재현하려면 이 제한을 함께 적용해야 한다. [갱신 세부 조건](https://arxiv.org/pdf/2612.16334v1#page=26)

## 검증 결과

### 단계가 많은 과제일수록 언어 계획이 유리할까?

RoboTwin 50과제에서 과제당 깨끗한 시범 50개를 동일하게 써서 각 policy를 학습했다. 평가 세트마다 과제당 10회씩 실행한다. Hard는 주변 물체와 텍스처, 조명, 탁자 높이를 바꾼다. 아래 표의 첫 두 행은 계획을 추가한 비교다. 마지막 행은 action만 생성하면서 과제당 무작위 환경의 시범을 500개씩 더 넣은 조건이다. [표 1](https://arxiv.org/pdf/2612.16334v1#page=9) · [표 3](https://arxiv.org/pdf/2612.16334v1#page=11)

| RoboTwin 2.0 시뮬레이션 | Easy 500회 | Hard 500회 |
| --- | --- | --- |
| 기본 시범 · action | 67.2% | 8.8% |
| 기본 시범 · 계획과 action | 72.0% | 10.8% |
| 무작위 시범 추가 · action | 91.8% | 88.6% |

계획을 추가해 Easy에서 24회, Hard에서 10회 더 성공했다. Easy에서 성적이 오른 과제는 18개, 내려간 과제는 16개다. 세부 동작이 평균 2.5개 이하인 가장 짧은 15과제에서 10.7%p, 중간 25과제에서 4.8%p 올랐고 4개를 넘는 긴 10과제에서는 4.0%p 내려갔다. 벨 누르기 한 과제만 해도 10회 중 1회 성공에서 10회 모두 성공으로 바뀌었다. 동률을 뺀 양측 부호 검정 결과는 Easy에서 p = 0.86, Hard에서 p = 0.17이다. 평균이 올랐어도 과제 전반에 걸쳐 일관되게 유리하다고 말하기는 어렵다. 무작위 시범을 넣은 행도 데이터 양과 다양성이 함께 바뀌었다. [과제별 분석](https://arxiv.org/pdf/2612.16334v1#page=26)

{% assign artwork = page.figures[2] %}
{% include paper-figure.html figure=artwork lang="ko" %}

### 블록을 끝까지 전달했는지만 알려 주고 학습한 결과

공식 Easy 평가에서는 블록 전달 한 과제에 checkpoint마다 50회를 준다. Action만 생성한 모델은 성공이 32회에서 46회로 늘어 28%p 올랐다. 계획도 생성한 모델은 31회에서 44회로 늘어 26%p 올랐다. 계획을 쓰지 않은 쪽에서 학습 전후 공통인 seed 49개를 짝지어 보면 실패에서 성공으로 바뀐 경우가 15개, 성공에서 실패로 바뀐 경우가 하나였다. 계획을 생성한 쪽은 공통 seed 46개 중 각각 12개와 하나였다. 두 모델 모두 자신이 출발한 모방학습 모델보다 나아졌다. [표 4](https://arxiv.org/pdf/2612.16334v1#page=11) · [동일 seed 비교](https://arxiv.org/pdf/2612.16334v1#page=27)

학습 중 평균 success rate가 처음 90%에 이른 시점은 계획이 있을 때 약 100회차, 없을 때 약 210회차다. 그런데 41회차까지 계획을 만든 쪽은 회차당 optimizer update를 16번, 다른 쪽은 네 번 했다. 보고된 평가에 사용한 checkpoint도 각각 130회차와 330회차로 다르다. 학습 곡선만 보고 언어 때문에 학습이 빨라졌다고 분리해 말하기 어렵다.

### 마지막에 한 번 보정하는 효과는 얼마나 될까?

LIBERO의 네 과제군에서 각 10과제, 과제마다 50개 시작점을 써서 한 checkpoint가 2,000회 중 1,967회 성공했다. 이 가중치 그대로 score 보정만 끄면 98.35%에서 96.45%로 내려간다. 보정을 켠 같은 checkpoint가 LIBERO-Plus 변형 10,030개에서 기록한 평균은 72.6%다. 조명 변화에서는 96.9%, 로봇의 시작 상태를 바꿨을 때는 53.8%였다. 두 benchmark에서 기존에 보고된 OpenVLA-OFT 수치는 각각 97.1%, 69.6%다. 가상 Fourier GR-1의 Tabletop 24과제에서는 명령을 12개씩 실행한 뒤 다시 계획했고 guidance 없이 1,200회 중 651회 성공했다. [표 1](https://arxiv.org/pdf/2612.16334v1#page=9) · [부록 A](https://arxiv.org/pdf/2612.16334v1#page=25)

RTX 4080 SUPER에서 LIBERO용 명령 열 개를 담은 chunk 하나에 74.10 ms가 걸렸다. 인코딩 12.11 ms, 샘플링 50.10 ms, 보정 11.89 ms다. Key와 value를 캐시에 두어도 여섯 block에서 prefix를 처리한 뒤 순차적으로 token을 54번 계산해야 한다. 주어진 행동을 한 번에 채점하는 비용과 로봇이 새 명령을 기다리는 시간은 이렇게 달라진다. [표 A.3](https://arxiv.org/pdf/2612.16334v1#page=24)

### 컵이 옆으로 쓰러지면 잡는 순서부터 달라진다

실물 UFACTORY xArm 7으로 쓰러진 컵을 옮길 때는 gripper의 손가락 하나를 손잡이에 넣고 컵을 굴린다. 손잡이가 탁자에서 떨어지면 다시 잡아 들어 올린다. 각 policy를 과제당 시범 50개로 LoRA fine-tuning했고 아래 각 칸은 실물 20회 중 성공 횟수다. π₀.₅를 쓴 두 모델은 상태값 여덟 개가 들어가는 같은 prompt를 쓰지만 가중치를 조정하는 세부 설정은 다르다. [표 2](https://arxiv.org/pdf/2612.16334v1#page=10) · [학습 조건](https://arxiv.org/pdf/2612.16334v1#page=36) · [컵을 굴리는 과정](https://arxiv.org/pdf/2612.16334v1#page=37)

| 실물 xArm 7 | π₀.₅ | STARFlow와 Qwen3 | STARFlow와 π₀.₅ |
| --- | --- | --- | --- |
| 파란 큐브를 수납장 위에 놓기 | 18/20 | 11/20 | 17/20 |
| 세워진 컵을 수납장 위에 놓기 | 14/20 | 16/20 | 19/20 |
| 쓰러진 컵을 수납장 위에 놓기 | 8/20 | 10/20 | 15/20 |
| 빨간 컵 걸기 | 6/20 | 8/20 | 12/20 |

π₀.₅를 deep block으로 쓴 STARFlow는 기존 π₀.₅보다 쓰러진 컵에서 일곱 번 더 성공했고 파란 큐브에서는 한 번 덜 성공했다. 별도의 Qwen3-VL-4B-Instruct 실험에서는 과제당 시범 48개를 썼다. 서랍을 열고 큐브 넣기가 50%, 수납장 위에 놓기가 56%, 초록 접시에 놓고 서랍 닫기가 71%였다. 표 D.6에는 이 세 과제의 비율만 있고 평가 시행 횟수가 없다.

{% assign artwork = page.figures[3] %}
{% include paper-figure.html figure=artwork lang="ko" %}

### 휴머노이드가 더 빨리 답을 내는 대신 잃은 것

mjlab을 통해 MuJoCo에서 구동한 Unitree G1은 29개 관절 각각에 대해 0.32초에 해당하는 목표값 16개를 예측한다. 200 Hz로 동작하는 PD 제어기가 첫 목표를 20 ms 동안 따라간 뒤 새 관측을 받는다. 동작 추적용 policy는 머리와 손목의 목표를 본다. 텍스트로 제어하는 policy는 지시문과 관측한 상태 이력을 캐시에 유지하고 임시 action 항목은 질의가 끝날 때 버린다. 작은 Transformer가 고정한 교사의 latent와 hidden state를 받아 보정한 명령을 재현하도록 제곱오차로 학습한다. 미래 한 자리만 참조하게 설정하면 첫 명령을 내는 데 latent 두 개면 된다. [§3.4](https://arxiv.org/pdf/2612.16334v1#page=8) · [그림 6](https://arxiv.org/pdf/2612.16334v1#page=12)

L40S에서 guidance scale을 1로 두고 BF16으로 측정한 재계획 시간의 중앙값은 68.2 ms에서 6.3 ms로 줄었다. 관측 전송과 시뮬레이션 시간은 제외했다. 별도로 scale 3에서 FP32로 동작 250개를 두 seed로 평가했다. 조건을 가린 vision-language 모델이 지시를 완수했다고 평가한 비율은 전체 복원 시 62.8%에서 distillation 후 57.6%로 내려갔고 500회 중 넘어지는 횟수는 8회에서 16회로 늘었다. 모두 시뮬레이션 결과다. [저자 저장소](https://github.com/GMLR-Penn/STARFlow-Policy#model-checkpoints)에서 공개한 가중치는 물체 조작용이다. [표 5와 시간 측정](https://arxiv.org/pdf/2612.16334v1#page=13)

## 추가 분석

양손 전달을 학습할 때 실행한 명령과 처음 뽑은 동작 후보를 함께 남기면 마지막 성공 보상으로 후보 전체를 강화할 수 있다. 보정이나 제어 범위 제한이 실제로 grasp를 바꾸는 빈도도 따로 점검할 수 있다.

**한계(필자의 판단).** [블록 전달 실험](https://arxiv.org/pdf/2612.16334v1#page=27)의 두 학습에서 update 일정이 달라 계획을 만든 쪽의 곡선이 일찍 올라간 이유 중 언어의 기여가 얼마나 되는지는 남아 있다.

**확인 제안.** 수집 seed와 optimizer update 횟수, 평가할 checkpoint의 시점을 맞추고 두 모델의 실패를 접촉 전, 전달 도중, 손을 놓은 뒤로 나눠 비교해 보자.

### 관련 논문

- [Unified-RUA의 출력 선택](/paper/p/2612.16356/)은 도구 호출과 궤적 계수 중 하나를 선택해 언어와 제어를 연결한다.
- [HanToken의 양손 병 조작](/paper/p/2612.12561/)은 관절마다 네 시점을 묶는다. 양팔의 한 시점을 token 하나로 쓰는 STARFlow와 동작을 나누는 단위가 다르다.
- [π₁의 실행 주기](/paper/p/pi1/)는 상위 결정을 1~2초마다 다시 확인하고 약 250 ms마다 더 빠르게 손동작을 조정한다. 계획을 바꾸는 시점과 action을 갱신하는 시점을 구분해 볼 수 있다.
