---
layout: paper-brief
nav_exclude: true
section: paper
title: "Cardea: Learning How Much Robot Policies Should Rely on Imagination"
description: "Cardea adjusts how much each robot action chunk reads from predicted video. On seven hard RoboTwin tasks it scored 63.8% versus 61.3% for a fixed gate chosen per task."
paper_id: "arxiv:2612.27229"
permalink: /paper/p/2612.27229/
comment_id: paper-2612.27229
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-16'
language: en
comments: true
authors: ["Xiuyu Yang", "Haoyu Zhen", "Yuncong Yang", "Junyi Cao", "Xueyang Yu", "Chuang Gan"]
affiliations: ["University of Massachusetts Amherst"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.27229v1
aliases: ["Cardea", "Imagination gate", "Fast-WAM", "Wan2.2-TI2V-5B", "Adaptive gate policy"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.27229v1
  - label: Project
    url: https://orangesodahub.github.io/Cardea/
  - label: Project repository
    url: https://github.com/UMass-Embodied-AGI/Cardea
summary: "Cardea lets a robot consult its predicted video more when placing a can and less a moment later when reaching for the basket handle. Across seven hard RoboTwin tasks it achieved 63.8% success, compared with 61.3% for the best of three fixed gates chosen separately for each task."
summary_ko: "Cardea는 캔을 내려놓을 때 예측한 미래 영상을 더 많이 참고하고, 곧바로 바구니 손잡이에 손을 뻗을 때는 덜 참고한다. RoboTwin의 어려운 일곱 task에서 success rate는 63.8%로, 세 가지 고정 gate 중 task별로 가장 높은 성공률을 고른 결과인 61.3%보다 높았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.policy, artifact.training-recipe, goal.success-improvement]
featured_tags: [family.wam, fusion.gating, learning.online-rl, bench.robotwin-2-0, transfer.sim-to-real]
conditions:
  - label: "Endpoint training · Fast-WAM architecture with a Wan2.2-TI2V-5B video expert · 50 clean RoboTwin tasks"
    source: "§§3.1, 4.1–4.2, 4.4, 5.1, Eqs. 1–5 and Fig. 3"
    tags: [methodrole.proposed-method, family.wam, lineage.pretrained, adapt.architecture-reuse, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, fusion.gating, taskgen.video-prediction, modality.language, cameraview.multi-view, learning.imitation-learning, learning.supervised-learning, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, bench.robotwin-2-0, armcount.bimanual, execution.action-chunking, repro.hyperparameters]
  - label: "Sweep the gate at fixed noise across 100 demonstration states from 50 RoboTwin tasks"
    source: "§4.2 and Fig. 4"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, bench.robotwin-2-0, datasource.simulation-data, evalenv.offline-replay, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, probe.controlled-ablation]
  - label: "GRPO on the frozen world action model · eight episodes from each sampled training scene"
    source: "§§4.3–4.4 and 5.1, Eqs. 6–7, Figs. 3 and 6"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, adapt.frozen-backbone, adapt.module-addition, backbone.cnn, backbone.transformer, backbone.mlp, learning.online-rl, trainstage.post-training, traincoverage.single-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, bench.robotwin-2-0, repro.hyperparameters]
  - label: "Cardea · Aloha-AgileX · 100 held-out clean scenes per task, seven hard tasks and all 50"
    source: "§§4.3–4.4 and 5.1–5.2, Table 2 and Fig. 7"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, adapt.frozen-backbone, mechanism.flow-matching, inference.multi-step, modality.language, cameraview.multi-view, execution.action-chunking, execution.closed-loop, evalenv.simulation, armcount.bimanual, bench.robotwin-2-0, protocol.closed-loop-rollout, split.scene-split, exposure.held-out, unseen.unseen-scene, evalcoverage.multi-task-evaluation, metric.success-rate, statistics.multiple-seeds, statistics.standard-deviation]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
  - label: "Endpoint policies and best of three constant gates on the same RoboTwin test scenes"
    source: "§§5.1–5.2, Table 2"
    tags: [methodrole.baseline, family.wam, probe.matched-baseline, evalenv.simulation, armcount.bimanual, bench.robotwin-2-0, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Published RoboTwin reference scores · Diffusion Policy, π0, π0.5, X-WAM and Fast-WAM"
    source: "§5.1, Table 2, Baselines"
    tags: [methodrole.baseline, modelname.diffusion-policy, modelname.pi0, modelname.pi0-5, evalenv.simulation, bench.robotwin-2-0, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Place Can Basket and Blocks Ranking · head-camera observations aligned with chunk-wise gates"
    source: "§5.4 and Fig. 7"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, execution.action-chunking, evalenv.simulation, bench.robotwin-2-0, scenario.tabletop, scenario.multi-stage, task.reaching, task.grasping, task.pick-and-place, protocol.qualitative-demo]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
  - label: "Fixed and adaptive classifier-free guidance · two model calls per denoising step"
    source: "§5.3, Eq. 8 and Table 3"
    tags: [methodrole.baseline, family.wam, inference.multi-step, evalenv.simulation, bench.robotwin-2-0, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Compute-matched demonstration fine-tuning on individual tasks"
    source: "§5.3 and Table 4"
    tags: [methodrole.baseline, trainstage.fine-tuning, learning.imitation-learning, traincoverage.single-task-training, ablation.compute-matched, evalenv.simulation, bench.robotwin-2-0, metric.success-rate]
  - label: "Compute-matched flow RL with LoRA on the action expert"
    source: "§5.3 and Table 4"
    tags: [methodrole.baseline, learning.online-rl, adapt.lora, trainstage.post-training, traincoverage.single-task-training, ablation.compute-matched, evalenv.simulation, bench.robotwin-2-0, metric.success-rate]
  - label: "Gate training distribution, state dependence and gate composition · 64 rollouts per hard task"
    source: "§5.5 and Tables 5–7"
    tags: [methodrole.ablation, family.wam, fusion.gating, probe.controlled-ablation, evalenv.simulation, bench.robotwin-2-0, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Adapter Packing · reconstruct the RealMan workspace from physical camera images for simulation training"
    source: "§5.6 and Fig. 9"
    tags: [methodrole.proposed-method, transfer.real-to-sim, armcount.bimanual, datasource.real-world-data, dataunit.scene]
    sensors:
      - [modality.rgb, origin.measured, stage.data-collection]
  - label: "Cardea · simulated Adapter Packing in the reconstructed workspace · 100 trials"
    source: "§5.6, Fig. 9 and Table 8"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, armcount.bimanual, evalenv.simulation, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fast-WAM and both fixed endpoints · simulated Adapter Packing · 100 trials each"
    source: "§5.6 and Table 8"
    tags: [methodrole.baseline, family.wam, armcount.bimanual, evalenv.simulation, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Cardea · dual-arm RealMan on Adapter Packing · 20 physical trials"
    source: "§5.6 and Table 8"
    tags: [methodrole.proposed-method, family.wam, fusion.gating, transfer.sim-to-real, armcount.bimanual, evalenv.real-robot, evalcoverage.single-task-evaluation, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fast-WAM and both fixed endpoints · RealMan Adapter Packing · 20 physical trials each"
    source: "§5.6 and Table 8"
    tags: [methodrole.baseline, family.wam, transfer.sim-to-real, armcount.bimanual, evalenv.real-robot, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.27229/images/cardea-attention.webp
    alt:
      en: "Cardea connects the current image latent to a gate policy that controls attention from actions to future video tokens."
      ko: "Cardea의 현재 영상 latent를 받은 gate policy가 action token에서 미래 영상 token으로 향하는 attention을 조절한다."
    caption:
      en: "Find the red cell in the bottom row of the attention mask. The gate affects only this route from an action query to a future key. The training loop on the right scores the resulting behavior at the end of the episode."
      ko: "왼쪽 아래 attention mask의 마지막 행에서 빨간 칸을 보자. Gate는 action query가 미래 영상의 key를 읽는 이 경로에만 적용된다. 오른쪽 학습 과정에서는 episode가 끝나야 그 행동에 대한 점수를 받는다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.27229v1#page=4
  - image: /paper/p/2612.27229/images/cardea-can-basket.webp
    alt:
      en: "Head-camera views of successive action chunks aligned with gate curves for sorting blocks and placing a can in a basket."
      ko: "블록을 정렬하고 캔을 바구니에 넣는 동안 action chunk별 gate 곡선과 head camera 장면을 나란히 표시한 그림."
    caption:
      en: "In the lower panel, follow the can into the basket at chunk 5, then follow the gripper to the handle at chunk 6. The horizontal line marks the scene mean. The top panel shows three runs with different learning rates."
      ko: "아래 그래프의 다섯 번째 chunk에서는 바구니 속 캔을, 여섯 번째에서는 손잡이로 향하는 gripper를 보자. 가로선은 해당 장면의 평균이다. 위쪽 세 곡선은 learning rate를 달리한 세 번의 학습 결과다."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.27229v1#page=7
  - image: /paper/p/2612.27229/images/cardea-training-scenes.webp
    alt:
      en: "A box misses the basket in the high-gate example on the left. The gripper releases the can in the low-gate example on the right."
      ko: "왼쪽에서 gate가 높은 예는 상자를 바구니 밖에 떨어뜨린다. 오른쪽에서 gate가 낮은 예는 gripper가 캔을 놓친다."
    caption:
      en: "Each panel starts from one training scene. Read the three bars from left to right as low episode mean, high episode mean and learned gate. The frames show selected runs while the bars pool many attempts."
      ko: "각 패널은 학습 장면 하나를 고정했다. 막대는 왼쪽부터 episode 평균 gate가 낮은 집단, 높은 집단, 학습한 gate의 성공률이다. 사진은 선택한 실행 사례이고 막대에는 여러 시도를 합쳤다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.27229v1#page=6
  - image: /paper/p/2612.27229/images/cardea-adapter-packing.webp
    alt:
      en: "The dual-arm RealMan workspace, its reconstruction and three simulated views after moving the objects."
      ko: "RealMan 양팔 로봇의 작업대, 재구성한 가상 장면, 물체를 옮긴 뒤의 시뮬레이션 시점 세 개."
    caption:
      en: "Read from the real capture on the left to the reconstructed workspace in the center. The head, left and right views on the right come from the simulator used for training."
      ko: "왼쪽에서 촬영한 작업대를 가운데처럼 재구성했다. 오른쪽의 head, left, right 시점은 학습에 쓴 시뮬레이터에서 얻었다."
    locator: "Fig. 9 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.27229v1#page=8
---

## At a Glance

- **Problem.** Giving a robot access to predicted video helped Fast-WAM hang a mug but hurt its ability to press a stapler. A single choice for an entire task can also hide changes within a movement.
- **Contribution.** Cardea learns how strongly the action model should consult its prediction at the start of each group of commands, called an action chunk.
- **Novelty.** A single number changes the attention paid to the predicted frames while preserving their content. Episode success trains a small gate policy on top of a frozen world action model.
- **Evidence.** On seven hard RoboTwin 2.0 tasks, with 100 held-out scenes per task, success reached 63.8%. Full access scored 59.7% and the best of three fixed settings per task scored 61.3%.
- **Limitation.** Each task needs its own training rollouts. Hardware tests covered one packing task. Inference still costs nearly as much as generating video and actions jointly.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The can is in the basket. What changes for the next move?

A simulated dual-arm robot must pick up a can, put it in a basket, then lift the basket by its handle. A forecast of the next few frames might show where the can will land. Once the can is down, the gripper has a new target. Cardea uses the view at the start of each chunk to decide how much to consult a new forecast. The decision comes before generating that forecast, so the gate has no chance to inspect its quality. [§§4.3–4.4, pp. 4–5](https://arxiv.org/pdf/2612.27229v1#page=4)

Follow the lower panel of Figure 7 through a successful Place Can Basket episode. The gate peaks at chunk 5 as the robot places the can. Before chunk 6 the policy reads a fresh observation and selects the lowest gate in the sequence for the reach toward the handle. In chunks 7 and 8 the gate returns close to the scene mean as the gripper grasps the handle and lifts the basket. The episode earns one success. There is no separate reward for the placement or a label telling the gate when the target changed. [Fig. 7 and §5.4, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [Eq. 3, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

{% assign progress = page.figures[1] %}
{% include paper-figure.html figure=progress lang="en" %}

The vertical scale matters. Place Can Basket has the lowest mean gate of the seven hard tasks, 0.294. The peak at placement is relative to that particular scene's mean. Its absolute value is unspecified. In Blocks Ranking, the top panel shows three successive peaks as the robot places three blocks. Neither plot establishes that forcing a higher gate at those instants would improve success. That would require changing the gate at a chosen instant and replaying the attempt. [Fig. 7, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [Table 6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

### What one gate actually scales

Fast-WAM illustrates the tradeoff. In the earlier results reproduced in Table 1, enabling access to the future raised success on Hanging Mug from 58% to 71% and lowered it on Press Stapler from 90% to 52%. The 50-task averages were 91.9% without access and 90.8% with it. Those models used both clean and randomized data. Cardea's own comparison below uses clean data and holds the model weights fixed. [Table 1, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

Each model call takes one frame from every camera view and a language instruction. The video expert processes tokens representing the current observation (C) and an imagined future (F). The action expert processes action tokens (A). The experts share a self-attention operation in the Fast-WAM architecture. Here is what each query can read. [Eqs. 1–2, p. 2](https://arxiv.org/pdf/2612.27229v1#page=2) · [Fig. 3, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4)

| Query | Keys available | Effect of changing the gate γ |
| --- | --- | --- |
| Current view C | C | The representation of the observation stays fixed. |
| Future F | C and F | With the same input and noise, the forecast stays fixed. |
| Action A | C, F and A | Every score for an F key receives the same bias, log γ, before softmax. |

Softmax exponentiates the scores and divides by their sum. Suppose, just for illustration, that the future keys contribute 4 units of weight and all other keys together contribute 6. With γ = 1, the action query gives the future 4/10 of its attention. With γ = 0.5, the future contributes 2 units and the denominator falls to 8. The new share is 25%. With γ = 0, a mask removes all future keys and the remaining keys share the entire weight. Scaling the final attention output would also suppress information from the current image. [Eqs. 4–5, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

The same γ applies to every head and layer for the chunk. Ten Euler updates progressively remove noise from two future latent frames and 32 actions. The simulator executes commands and the next chunk starts from another camera observation. The paper does not specify how many of the 32 actions are executed before that observation, the coordinate frame or the units of each command. A different way to change what the action model sees is to [adjust the predicted video and its noise label in LingBot-VA](/paper/p/2612.17052/). Cardea keeps the prediction process intact and changes the attention weights. [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

### How a single success signal trains two decisions

First, the authors initialize the video expert from Wan2.2-TI2V-5B and train one model on clean demonstrations from all 50 RoboTwin tasks. They sample γ = 0 or 1 with equal probability for each example. Flow matching teaches the two experts to predict how their noisy inputs change along a path between data and noise. For each modality the target velocity is the sampled noise minus the clean example. The loss adds the squared video error to a weighted squared action error. Even at γ = 0, the video expert still learns to predict future frames. The model trains for five epochs on four B200 GPUs. [Eq. 1, p. 2](https://arxiv.org/pdf/2612.27229v1#page=2) · [§4.2, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3) · [§§4.4–5.1, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

Can this model produce a plausible action at an intermediate gate it has never seen? The authors fixed the noise for 100 demonstration states drawn across 50 tasks and swept γ. They measured how far an action moved from its value at zero toward its value at one. Both individual actions and whole chunks moved smoothly toward the other endpoint. This probe tests continuity of the generated commands. Whether the robot finishes the task requires rollouts. [§4.2, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3) · [Fig. 4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

Next, the authors freeze both experts. Predicting a gate directly from each observation proved unstable under the delayed reward. Instead, a learned scalar b sets a ceiling for the whole task. The ceiling starts at 0.5. A network with fewer than 100 million parameters reads the same observation latent as the video expert through 3D convolutions, a three-layer transformer of width 256 and an MLP. Its output u can lower the ceiling for this chunk. At deployment the calculation is deterministic.

**γ = sigmoid(b) × min(1, exp(u))**

For an illustrative ceiling of 0.6, any nonnegative u leaves γ at 0.6, while u = log(0.5) gives 0.3. In log space, the local term adds a nonpositive bias. Its size leaves the derivative of log γ with respect to b unchanged. Putting both terms inside the same sigmoid can drive it into saturation and stall learning of b. During training the authors center the local outputs across chunks in each step and cap their standard deviation at 4. [Eq. 6, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4) · [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

For each task, the authors draw from a pool of 32 training scenes. Eight episodes start from the same scene with the same initial model noise. Each episode gets one Gaussian perturbation of b, shared across its chunks, and fresh noise on u at each chunk. The respective standard deviations are 1.5 and 0.5. If only one episode succeeds, the group is discarded. A group with three successes and five failures qualifies. Group Relative Policy Optimization (GRPO) normalizes the binary outcomes within each group containing two to six successes, giving the sampled gate choices in successful episodes a positive relative signal. The authors take one Adam step per collected batch, up to 250 updates on two B200s. At test time, the exploration noise disappears. [Eqs. 6–7, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4) · [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

## Evidence

### When does adaptation beat a constant learned for the same task?

The cleanest comparison for the can example is the ablation in Table 6. Both policies learn a task-specific gate from success on a frozen model. One keeps the same value for every scene and chunk of a given task. The other can lower it at each new observation. In 64 rollouts per task, success on Place Can Basket rose from 75.2% to 82.3%. On Turn Switch it fell from 54.1% to 52.6%. Across the seven hard tasks the average rose from 61.1% to 64.5%, a gain of 3.4 percentage points. This comparison captures both differences between starting scenes and changes as a task unfolds. It cannot assign the gain to the transition from the can to the handle alone. [§5.5, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [Table 6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

The gate formula matters too. With a shared sigmoid on the sum of the two terms, the average standard deviation across chunks was 0.01 and success was 62.1%. The product in Equation 6 gave 0.17 and 64.5%. The choice of gates in the first training stage also mattered. Sampling γ uniformly between 0 and 1 gave a mean loss of 0.117 over the last 1,000 training steps, close to 0.115 with endpoint training. When tested at exactly zero, those models achieved 2.0% and 52.4% success respectively. A low average loss concealed a failure when the model lost all access to the future. [Tables 5 and 7, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

### Which fixed gate gets to see the test results?

The main RoboTwin 2.0 comparison uses the simulated Aloha-AgileX arms, a single multi-view observation per chunk and 100 held-out clean scenes per task. The authors tried γ = 0, 0.5 and 1 on those test scenes and reported the best fixed value for each task as an oracle. Cardea has one gate policy per task. Its checkpoint was chosen on 64 other scenes using success smoothed across three evaluations. The hard-task result reports mean and standard deviation across three seeds. [§§5.1–5.2, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5) · [Table 2, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

| RoboTwin success rate | γ = 0 | γ = 1 | Best of three fixed gates | Cardea |
| --- | ---: | ---: | ---: | ---: |
| Place Can Basket | 76.0% | 74.0% | 76.0% | 81.4% |
| Place Object Basket | 60.0% | 71.0% | 80.0% | 81.6% |
| Blocks Ranking | 44.0% | 48.0% | 48.0% | 46.2% |
| Seven hard tasks | 48.7% | 59.7% | 61.3% | 63.8 ± 0.6% |
| All 50 tasks | 77.6% | 78.3% | 80.1% | 81.5% |

Place Object Basket explains the value of the middle setting. The 80.0% oracle score came from γ = 0.5, nine percentage points above the stronger endpoint. Cardea beat the oracle on six of the seven hard tasks, with Blocks Ranking the exception. Its lead was 2.5 points on the hard tasks and 1.4 across all 50. The oracle only covers three choices, so a finer search could improve the fixed baseline. The higher 66.2% in the peak row used a checkpoint selected by a single raw evaluation. [Table 2, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

### What a failed grasp can tell us

In one Place Object Basket training scene, the robot drops a box outside the basket in the run with mean γ of 0.94. The trajectories diverge at steps 136–160. The run averaging 0.22 succeeds. In Move Can Pot, the low-gate run lets go of the can and the high-gate run succeeds. The learned policy succeeds in both illustrated runs, with mean gates of 0.37 and 0.59. [Fig. 6 and §5.2, pp. 5–6](https://arxiv.org/pdf/2612.27229v1#page=6)

{% assign failures = page.figures[2] %}
{% include paper-figure.html figure=failures lang="en" %}

For those same two scenes, the authors also grouped training attempts by episode mean γ. The low group was below 0.35 and the high group at least 0.65. The box scene scored 88% low, 40% high and 85% with the learned policy. The can scene scored 41%, 90% and 81% respectively. The direction reverses and the learned policy trails the best group in both scenes. The figure gives no trial count per bin. These percentages describe selected training scenes and cannot substitute for the held-out evaluation. [Fig. 6, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

### What else could the training budget buy?

On the same seven hard tasks, classifier-free guidance combines two action velocity predictions at each denoising step, one from each endpoint. Fixed weights reached 60.0% at best. Temporal Ratio adjusted the weight using relative attention to the future and reached 61.9%. Cardea reached 63.8% using one model pass per step plus one small gate evaluation per chunk. With equal GPU-hours per task and the same starting model, 2,000 steps of demonstration fine-tuning scored 58.6% and flow-based reinforcement learning with LoRA on the action expert scored 62.1%. The latter trains about ten times as many parameters as the gate. Equal GPU-hours leave the amount and type of supervision different. [§5.3 and Eq. 8, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6) · [Tables 3–4, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7)

### How far did the result transfer to hardware?

For Adapter Packing, the authors used RGB captures and a coding agent to reconstruct a dual-arm RealMan workcell in simulation. They trained the policies in simulation with 50 episodes per task and deployed them on the physical robot. Figure 9 identifies three simulated views. The paper gives no exact gripper model or tactile input specification. [§5.6, Fig. 9 and Table 8, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

{% assign packing = page.figures[3] %}
{% include paper-figure.html figure=packing lang="en" %}

| Adapter Packing successes | Fast-WAM | γ = 0 | γ = 1 | Cardea |
| --- | ---: | ---: | ---: | ---: |
| Reconstructed simulation | 41/100 | 40/100 | 45/100 | 52/100 |
| Physical RealMan | 5/20 | 5/20 | 6/20 | 9/20 |

Cardea completed three more packing attempts on hardware than the full-access policy, raising success from 30% to 45%. Each physical trial moves the rate by five percentage points. Table 8 reports the two endpoints and Fast-WAM as controls. It gives no hardware score for the intermediate gate or the three-setting oracle. [Table 8, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

## Further Analysis

Holding the forecast fixed while changing how much a policy reads from it makes a useful experiment possible. The same robot model can reveal where access to a prediction helps even when improving the predictor itself would be expensive.

**Limitation (authors).** The gate needs online training rollouts, and even a low gate value leaves inference cost close to full joint modeling. [§6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

**Proposed check.** To isolate the two adjacent moves in [Figure 7](https://arxiv.org/pdf/2612.27229v1#page=7), replay matched simulator states and model noise, changing γ for just the placement or the reach, then compare both handle grasps and completed lifts.

### Related Papers

- [How Ψ₀.₁ steers a humanoid using a predicted camera view](/paper/p/2612.06431/)
- [How WAMology isolates the effect of video prediction on action](/paper/p/2612.29375/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Fast-WAM에서 미래 영상을 참고하면 머그잔 걸기는 더 잘했지만 스테이플러 누르기는 더 자주 실패했다. 한 task에서도 동작에 따라 예측의 쓸모가 달라질 수 있다.
- **기여.** Cardea는 한 번에 생성할 일련의 명령인 action chunk를 시작할 때마다 예측 영상을 얼마나 참고할지 정한다.
- **Novelty.** 미래 영상의 내용은 그대로 두고 그 영상에 할당하는 attention을 숫자 하나로 조절한다. World action model을 고정한 뒤 episode의 최종 성패로 작은 gate policy를 학습한다.
- **검증.** RoboTwin 2.0의 어려운 일곱 task에서 task당 처음 보는 장면 100개로 평가했다. Success rate는 미래 정보를 모두 열어 둔 경우 59.7%, task별로 고정값 세 개 중 최선을 고른 경우 61.3%, Cardea 63.8%였다.
- **한계.** Task마다 별도의 학습 rollout이 필요하다. 실물 전이는 포장 task 하나에서 확인했고, inference 비용도 미래 영상을 전부 생성할 때와 거의 같다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 캔을 바구니에 넣은 다음에는 무엇이 달라질까

시뮬레이션 속 양팔 로봇은 캔을 집어 바구니에 넣은 뒤 손잡이를 잡고 바구니를 들어 올려야 한다. 다음 몇 장의 영상을 미리 볼 수 있다면 캔이 어디에 내려앉을지 가늠하기 좋을 것이다. 일단 캔을 내려놓으면 gripper가 향할 목표가 바뀐다. Cardea는 매 chunk를 시작할 때 관측한 장면으로 새로 예측할 영상을 얼마나 참고할지 정한다. 이 결정을 내리는 시점에는 아직 예측 영상이 없어서 그 품질을 직접 검사할 수 없다. [§§4.3–4.4, pp. 4–5](https://arxiv.org/pdf/2612.27229v1#page=4)

그림 7 아래쪽에서 Place Can Basket에 성공한 한 episode를 따라가 보자. 로봇이 캔을 놓는 다섯 번째 chunk에서 gate가 가장 높다. 여섯 번째 chunk를 시작하기 전 policy는 장면을 다시 관측하고 손잡이로 손을 뻗는 동작에 전체 구간 중 가장 낮은 gate를 적용한다. 일곱 번째와 여덟 번째 chunk에서 손잡이를 쥐고 바구니를 들 때는 gate가 이 장면의 평균 근처로 돌아온다. 이 과정 전체가 성공 한 번으로 기록된다. 캔을 잘 내려놓았다고 따로 보상을 주거나, 목표가 바뀐 시점을 label로 알려 주는 과정은 없다. [그림 7과 §5.4, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [식 3, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

{% assign progress = page.figures[1] %}
{% include paper-figure.html figure=progress lang="ko" %}

이 그래프를 읽을 때는 세로축의 기준이 중요하다. Place Can Basket의 평균 gate는 0.294로 어려운 일곱 task 중 가장 낮다. 캔을 놓을 때 곡선이 솟은 정도는 해당 장면의 평균을 기준으로 표시했으며 그 순간의 절댓값은 제시하지 않았다. 위쪽 Blocks Ranking에서도 블록 세 개를 차례로 내려놓을 때마다 봉우리가 하나씩 생긴다. 두 그래프만으로는 그 순간에 gate를 강제로 높이면 성공률이 오를지 판단하기 어렵다. 해당 시점의 gate만 바꾸어 다시 실행해야 효과를 분리할 수 있다. [그림 7, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [표 6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

### Gate가 실제로 바꾸는 값

Fast-WAM에서 어떤 선택이 유리했는지 표 1에 인용한 기존 결과를 보자. 미래 영상을 읽게 하자 Hanging Mug 성공률은 58%에서 71%로 올랐고 Press Stapler는 90%에서 52%로 떨어졌다. 50개 task 평균으로 보면 미래 영상을 가렸을 때 91.9%, 열어 두었을 때 90.8%로 차이가 작다. 이때는 clean과 randomized 데이터를 함께 학습했다. 아래 Cardea의 자체 비교는 clean 데이터만 학습한 모델 하나의 weight를 고정하고 수행했다. [표 1, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

모델을 한 번 부를 때마다 모든 카메라에서 같은 시점의 영상을 한 장씩 받고 언어 지시도 함께 넣는다. Video expert는 현재 관측을 표현한 token C와 미래 영상을 표현한 token F를 다룬다. Action expert는 움직임을 표현한 token A를 다룬다. 두 expert는 Fast-WAM의 구조를 따라 self-attention 연산을 공유한다. 각 token이 정보를 요청하는 query일 때 어느 token의 key를 읽을 수 있는지 정리하면 다음과 같다. [식 1–2, p. 2](https://arxiv.org/pdf/2612.27229v1#page=2) · [그림 3, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4)

| Query | 읽을 수 있는 key | Gate γ를 바꾸면 일어나는 변화 |
| --- | --- | --- |
| 현재 관측 C | C | 현재 장면의 표현은 그대로다. |
| 미래 영상 F | C와 F | 입력과 초기 noise가 같으면 예측하는 영상도 같다. |
| 행동 A | C, F, A | Softmax 전에 F의 각 key에 해당하는 점수에만 log γ를 더한다. |

Softmax는 각 점수에 지수 함수를 적용한 뒤 전체 합으로 나눈다. 설명을 위해 어느 action query에서 미래 영상 쪽의 정규화 전 가중치 합이 4, 나머지 쪽의 합이 6이라고 하자. γ = 1이면 미래 영상에 돌아가는 attention은 4/10이다. γ = 0.5로 낮추면 미래 쪽 합이 2가 되고 분모도 8로 줄어든다. 따라서 미래 영상의 몫은 25%다. γ = 0에서는 mask로 미래 영상의 key를 모두 가리고 나머지 key끼리 전체 가중치를 나눠 갖는다. Attention 계산이 끝난 뒤 출력 전체에 숫자를 곱하면 현재 영상에서 읽은 정보까지 함께 줄어든다. [식 4–5, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3)

한 chunk의 모든 head와 layer가 같은 γ를 쓴다. Euler update를 열 번 하면서 미래 영상의 압축 표현인 latent frame 두 개와 action 32개에서 noise를 줄여 간다. 시뮬레이터가 명령을 실행하고 다음 chunk는 새 카메라 관측으로 시작한다. 다시 관측하기 전에 32개 중 몇 개를 실행하는지, 개별 명령의 좌표계와 단위가 무엇인지는 논문에 명시되지 않았다. Action model이 받는 정보를 조절하는 또 다른 방법으로는 [LingBot-VA에서 예측 영상과 noise label을 함께 바꾸는 방식](/paper/p/2612.17052/)이 있다. Cardea는 예측 과정은 유지하면서 action이 그 정보를 읽을 때 쓰는 가중치를 바꾼다. [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

### 마지막 성패 한 번으로 두 가지 판단을 학습하는 법

먼저 Wan2.2-TI2V-5B로 video expert를 초기화하고 RoboTwin 50개 task의 clean 시연으로 모델 하나를 학습한다. 학습 예시마다 반반의 확률로 γ를 0이나 1로 정한다. Flow matching은 깨끗한 데이터와 noise를 잇는 경로에서 입력이 어느 방향으로 얼마나 변하는지 두 expert가 예측하게 한다. 영상과 행동 모두 뽑아 둔 noise에서 원래 데이터 값을 뺀 차이가 목표 velocity다. 영상의 velocity 예측 오차를 제곱하고 여기에 행동의 제곱 오차에 가중치를 곱해 더한 값이 loss다. γ = 0인 예시에서도 video expert는 계속 미래 영상을 예측하도록 학습한다. 이 단계에 B200 네 장으로 5 epoch를 썼다. [식 1, p. 2](https://arxiv.org/pdf/2612.27229v1#page=2) · [§4.2, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3) · [§§4.4–5.1, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

학습 때 한 번도 주지 않은 중간값을 넣어도 제대로 움직일까. 저자들은 50개 task에서 가져온 시연 상태 100개에 대해 noise를 고정하고 γ를 바꿔 보았다. γ가 0일 때의 action에서 출발해 1일 때의 action 쪽으로 얼마나 이동했는지 쟀다. 개별 action과 chunk 전체에서 모두 반대편 끝값 쪽으로 부드럽게 이동했다. 여기서 확인한 것은 생성된 명령이 연속적으로 변한다는 점이다. 실제로 작업을 끝낼 수 있는지는 rollout으로 확인해야 한다. [§4.2, p. 3](https://arxiv.org/pdf/2612.27229v1#page=3) · [그림 4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

이제 두 expert의 weight를 고정한다. 저자들이 매 관측에서 gate를 직접 예측하게 해 보니 보상이 마지막에 한 번만 주어져 학습이 불안정했다. 그래서 task 전체에 적용할 상한을 숫자 b 하나로 학습한다. 처음에는 상한을 0.5에 둔다. 파라미터가 1억 개 미만인 네트워크에 video expert와 같은 관측 latent를 넣는다. 3D convolution과 폭 256의 3층 transformer, MLP를 차례로 통과해 나온 값 u는 이번 chunk에서 상한을 얼마나 낮출지 정한다. 배포 시 gate는 아래 식으로 결정된다.

**γ = sigmoid(b) × min(1, exp(u))**

예를 들어 상한이 0.6이면 u가 0 이상일 때는 그대로 0.6이고, u가 log(0.5)일 때는 0.3으로 줄어든다. 로그를 취하면 관측이 결정하는 항은 0 이하의 값으로 더해진다. 이 값이 커지거나 작아져도 log γ를 b로 미분한 값은 그대로다. 두 항을 더한 뒤 sigmoid 하나에 넣으면 관측에서 나온 값이 클 때 sigmoid가 포화되어 b의 학습까지 멈출 수 있다. 학습 중에는 각 update에 모인 chunk의 u에서 평균을 빼고 표준편차가 4를 넘으면 크기를 줄인다. [식 6, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4) · [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

Task마다 학습 장면 32개를 준비한다. 똑같은 장면과 모델 초기 noise에서 episode 여덟 개를 시작한다. 각 episode에서 b에 더할 Gaussian noise는 한 번만 뽑아 모든 chunk에 쓰고, u에 더할 noise는 매 chunk마다 새로 뽑는다. 각각의 표준편차는 1.5와 0.5다. 여덟 번 중 한 번만 성공한 그룹은 제외한다. 세 번 성공하고 다섯 번 실패했다면 학습에 쓴다. Group Relative Policy Optimization(GRPO)은 성공 횟수가 2–6회인 그룹 안에서 각 시도의 이진 보상을 정규화한다. 그러면 성공한 episode에서 뽑았던 gate에 상대적으로 양의 학습 신호가 돌아간다. 수집한 batch마다 Adam으로 한 번씩, B200 두 장에서 최대 250번 갱신한다. 평가할 때는 두 곳에 더하던 탐색용 noise를 모두 뺀다. [식 6–7, p. 4](https://arxiv.org/pdf/2612.27229v1#page=4) · [§4.4, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5)

## 검증 결과

### 같은 task에서 학습한 상수보다 관측에 맞춰 조절하는 편이 나을까

캔 사례에 가장 직접적으로 답하는 실험은 표 6의 ablation이다. 두 policy 모두 본체를 고정한 채 task별로 성공 보상을 받아 gate를 학습한다. 한쪽은 같은 task의 모든 장면과 chunk에 같은 값을 쓰고 다른 쪽은 새 관측을 받을 때마다 값을 낮출 수 있다. Task당 64회 rollout에서 Place Can Basket의 성공률은 75.2%에서 82.3%로 올랐다. Turn Switch에서는 54.1%에서 52.6%로 떨어졌다. 어려운 일곱 task의 평균은 61.1%에서 64.5%로 3.4%p 올랐다. 여기에는 처음 주어진 장면마다 다르게 판단한 효과와 작업이 진행되면서 판단을 바꾼 효과가 모두 들어 있다. 캔에서 손잡이로 넘어가는 순간에만 얼마를 얻었는지는 이 비교로 가려낼 수 없다. [§5.5, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7) · [표 6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

두 항을 결합하는 식도 중요했다. 두 값을 더해 하나의 sigmoid에 넣으면 chunk 사이 gate 표준편차가 평균 0.01이고 성공률은 62.1%였다. 식 6처럼 곱하면 그 값이 각각 0.17과 64.5%였다. 본체를 학습할 때 두 끝값을 정확히 경험시키는 효과도 컸다. γ를 0과 1 사이에서 균일하게 뽑으면 마지막 1,000스텝의 평균 training loss가 0.117로 두 끝값만 썼을 때의 0.115와 비슷했다. 그런데 γ를 정확히 0으로 고정해 평가하자 성공률은 각각 2.0%와 52.4%였다. 미래 영상을 전혀 읽을 수 없을 때 생기는 실패가 평균 loss에는 거의 드러나지 않았다. [표 5와 7, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

### 시험 결과를 보고 고른 고정 gate와 비교하면 어떨까

RoboTwin 2.0의 본 실험에서는 Aloha-AgileX 양팔 로봇을 시뮬레이션하고 매 chunk마다 한 시점의 여러 카메라 영상을 썼다. Task당 학습에서 빼 둔 clean 장면 100개가 시험 대상이다. 저자들은 이 시험 장면에서 γ를 0, 0.5, 1로 각각 고정해 본 뒤 task마다 가장 높은 성적을 골라 oracle로 삼았다. Cardea는 task마다 gate policy를 하나씩 학습했다. 시험 장면과 별개인 64개 장면에서 세 차례의 평가를 묶어 성공률의 변동을 줄인 다음 checkpoint를 골랐다. 어려운 일곱 task에는 seed 세 개의 평균과 표준편차를 보고했다. [§§5.1–5.2, p. 5](https://arxiv.org/pdf/2612.27229v1#page=5) · [표 2, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

| RoboTwin 성공률 | γ = 0 | γ = 1 | 고정값 세 개 중 최고 | Cardea |
| --- | ---: | ---: | ---: | ---: |
| Place Can Basket | 76.0% | 74.0% | 76.0% | 81.4% |
| Place Object Basket | 60.0% | 71.0% | 80.0% | 81.6% |
| Blocks Ranking | 44.0% | 48.0% | 48.0% | 46.2% |
| 어려운 일곱 task | 48.7% | 59.7% | 61.3% | 63.8 ± 0.6% |
| 전체 50개 task | 77.6% | 78.3% | 80.1% | 81.5% |

Place Object Basket을 보면 중간값을 비교에 넣은 이유가 분명하다. γ = 0.5로 얻은 80.0%는 두 끝값 중 더 나은 쪽보다도 9%p 높다. Cardea가 oracle보다 앞선 경우는 일곱 task 중 Blocks Ranking을 뺀 여섯 개다. 차이는 어려운 일곱 task에서 평균 2.5%p, 전체 50개에서 1.4%p였다. 세 값 사이를 더 촘촘히 탐색하면 고정 gate의 성능도 더 오를 수 있다. 표 2의 peak 행에 나온 66.2%는 개별 평가에서 가장 높았던 성공률로 checkpoint를 골랐을 때의 성적이다. [표 2, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

### 상자와 캔을 놓치는 장면에서 읽을 수 있는 것

Place Object Basket의 한 학습 장면에서 episode 평균 γ가 0.94인 로봇은 상자를 바구니 밖에 떨어뜨린다. 궤적의 차이가 드러나는 구간은 136–160 스텝이다. 평균이 0.22인 실행에서는 성공한다. Move Can Pot에서는 반대로 gate가 낮을 때 캔을 놓치고 높을 때 성공했다. 학습한 policy가 성공한 두 사례의 평균 gate는 차례로 0.37과 0.59였다. [그림 6과 §5.2, pp. 5–6](https://arxiv.org/pdf/2612.27229v1#page=6)

{% assign failures = page.figures[2] %}
{% include paper-figure.html figure=failures lang="ko" %}

저자들은 같은 두 장면에서 모은 학습 시도를 episode 평균 γ에 따라 묶기도 했다. 낮은 집단은 0.35 미만, 높은 집단은 0.65 이상이다. 상자 장면의 성공률은 낮은 집단 88%, 높은 집단 40%, 학습한 policy 85%였다. 캔 장면에서는 같은 순서로 41%, 90%, 81%였다. 두 장면에서 유리한 방향이 반대로 바뀌고 학습한 policy는 둘 다 가장 잘한 집단에는 못 미쳤다. 그림에는 집단별 시도 횟수가 없다. 선택한 학습 장면에서 나타난 현상이 다른 장면까지 얼마나 이어지는지는 별도로 보류한 장면의 평가로 판단해야 한다. [그림 6, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6)

### 같은 학습 비용을 다른 곳에 쓴다면

어려운 일곱 task에서 classifier-free guidance는 denoising 스텝마다 두 끝값에서 예측한 action velocity를 섞는다. 고정 가중치로는 최고 60.0%, 미래 영상을 향하는 상대적인 attention에 따라 가중치를 바꾸는 Temporal Ratio는 61.9%였다. Cardea는 chunk당 작은 gate 계산 한 번과 스텝당 본체 계산 한 번으로 63.8%를 얻었다. 같은 본체에서 출발해 task당 GPU 사용 시간을 맞추고 시연 데이터로 2,000스텝 fine-tuning하면 58.6%, action expert에 LoRA를 붙여 flow 기반 강화학습을 하면 62.1%였다. 후자는 gate보다 약 열 배 많은 파라미터를 학습한다. GPU 사용 시간이 같아도 학습 신호의 종류와 양은 다르다. [§5.3과 식 8, p. 6](https://arxiv.org/pdf/2612.27229v1#page=6) · [표 3–4, p. 7](https://arxiv.org/pdf/2612.27229v1#page=7)

### 실물 로봇에서도 얼마나 이어졌을까

Adapter Packing에서는 RGB 사진을 보고 coding agent가 RealMan 양팔 로봇의 작업대를 시뮬레이션에 재구성했다. 이 환경에서 task당 50개 episode로 각 policy를 학습해 실물로 옮겼다. 그림 9는 시뮬레이션의 카메라 시점 세 개를 보여 준다. 정확한 gripper 모델이나 촉각 입력 사양은 논문에 명시되지 않았다. [§5.6, 그림 9와 표 8, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

{% assign packing = page.figures[3] %}
{% include paper-figure.html figure=packing lang="ko" %}

| Adapter Packing 성공 횟수 | Fast-WAM | γ = 0 | γ = 1 | Cardea |
| --- | ---: | ---: | ---: | ---: |
| 재구성한 시뮬레이션 | 41/100 | 40/100 | 45/100 | 52/100 |
| 실물 RealMan | 5/20 | 5/20 | 6/20 | 9/20 |

미래 영상을 제한 없이 읽는 조건보다 실물에서 포장에 세 번 더 성공했다. 성공률은 30%에서 45%로 올랐다. 실물 시험은 한 번의 성패로 성공률이 5%p 바뀌는 규모다. 표 8에 나온 실물 대조군은 두 끝값과 Fast-WAM이다. 중간값이나 고정값 세 개 중 최선을 고른 oracle의 실물 결과는 이 표에 없다. [표 8, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

## 추가 분석

미래 영상을 고정하고 policy가 읽는 양만 바꾸면 예측의 활용도를 따로 실험할 수 있다. 예측 모델 자체를 개선하는 데 비용이 많이 들 때도 같은 로봇 모델 안에서 어느 동작에 예측이 도움이 되는지 살펴볼 수 있다.

**한계(저자).** Gate 학습에는 온라인 rollout이 필요하고, gate 값이 작아도 inference 비용은 미래 영상과 action을 함께 생성하는 방식과 비슷하다. [§6, p. 8](https://arxiv.org/pdf/2612.27229v1#page=8)

**확인 제안.** [그림 7](https://arxiv.org/pdf/2612.27229v1#page=7)의 이웃한 두 동작을 구분하려면 시뮬레이터 상태와 모델 noise를 맞춘 다음 캔을 놓거나 손잡이로 향하는 한 구간의 γ만 바꿔 손잡이 파지와 바구니 들어 올리기의 성패를 각각 비교하면 된다.

### 관련 논문

- [Ψ₀.₁이 예측한 카메라 영상으로 휴머노이드의 이동을 제어하는 방법](/paper/p/2612.06431/)
- [WAMology가 영상 예측이 행동에 주는 효과를 분리한 실험](/paper/p/2612.29375/)
