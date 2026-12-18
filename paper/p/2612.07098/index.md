---
layout: paper-brief
nav_exclude: true
section: paper
title: "Isaac 0.5: Percepts Scale Control"
description: "Isaac 0.5 learns from video and robot actions. Scaling video to a million hours cut the teleoperation needed to reach a fixed offline action loss from 5,884 to 28 hours."
paper_id: arxiv:2612.07098
permalink: /paper/p/2612.07098/
comment_id: paper-2612.07098
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors: [Perceptron Team]
affiliations: [Perceptron]
venue: "arXiv, 2026"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07098v1
aliases: [Isaac 0.5, Isaac-0.5, Perceptron Isaac, 아이작 0.5]
resource_links:
  - {label: Blog, url: "https://www.perceptron.inc/blog/introducing-isaac-0-5"}
  - {label: Code, url: "https://github.com/perceptron-ai-inc/isaac"}
  - {label: Fine-tuning runtime, url: "https://github.com/perceptron-ai-inc/lerobot"}
  - {label: Weights, url: "https://huggingface.co/PerceptronAI/Isaac-0.5"}
  - {label: YAM weights, url: "https://huggingface.co/PerceptronAI/Isaac-0.5-YAM"}
  - {label: SO-100/101 weights, url: "https://huggingface.co/PerceptronAI/Isaac-0.5-SO100_101"}
  - {label: LIBERO weights, url: "https://huggingface.co/PerceptronAI/Isaac-0.5-LIBERO"}
summary: "Isaac 0.5 is a 36B open-weight sparse MoE model, about 2.5B active per token, that emits language, FAST action tokens and Flow-expert continuous actions from one backbone co-trained on video, robot data and a proprietary future-percept loss. In an offline grid with one run per cell, raising general video from 1,000 to one million hours cut the teleoperation needed to reach action loss 2.50 from 5,884 to 28 hours (210.3×); LIBERO reached 1,970/2,000, and real-robot results are qualitative."
summary_ko: "Isaac 0.5는 하나의 sparse MoE backbone(총 36B, token당 약 2.5B 활성)에서 언어, FAST action token, Flow expert의 연속 action을 모두 내는 open-weight 모델로, video·robot data·비공개 future-percept loss로 함께 학습한다. Cell마다 run이 1회인 offline grid에서 general video를 1,000시간에서 100만 시간으로 늘리자 action loss 2.50에 필요한 teleoperation이 5,884시간에서 28시간(210.3배)으로 줄었고, LIBERO는 1,970/2,000이며 real robot 결과는 qualitative demo뿐이다."
paper_format: method
paper_tags: [domain.robotics, domain.computer-vision, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.representation-learning, contribution.model, contribution.empirical-analysis, artifact.policy, artifact.training-recipe, family.vla, modelscope.foundation-model, dataquality.data-scaling, release.open-weights, release.open-code, release.training-code, access.public-download]
featured_tags: [family.vla, dataquality.data-scaling, backbone.mixture-of-experts, bench.libero, release.open-weights]
conditions:
  - label: "Isaac 0.5 pretraining · 36B sparse MoE backbone with null-expert routing · next-token (incl. FAST) + Flow/DiT + proprietary future-percept loss · backbone not detached"
    source: "Sections 3.1–3.6 and 3.9, Eq. 10, Fig. 3"
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, modelscope.generalist-model, modelname.qwen, adapt.architecture-reuse, backbone.transformer, backbone.mixture-of-experts, backbone.dit, fusion.cross-attention, mechanism.autoregression, objective.next-token-prediction, mechanism.flow-matching, objective.velocity-prediction, learning.self-supervised-learning, learning.imitation-learning, trainstage.pretraining, trainstage.co-training, traincoverage.multi-embodiment-training, execution.action-chunking, execution.asynchronous-inference, inference.multi-step, modality.rgb, modality.language, modality.proprioception, goal.compute-efficiency]
  - label: "Training mixture · 529 streams · general video 1M h, egocentric 375k h, UMI 375k h, robotics 100k source-h incl. 10k h teleoperation"
    source: "Section 2 and Table 1"
    tags: [trainstage.pretraining, trainstage.co-training, resourcerole.training-source, datasource.human-video, cameraview.egocentric, annotation.pseudo-label, datasource.human-demonstrations, collectionmethod.instrumented-rig, datasource.robot-demonstrations, collectionmethod.teleoperation, datasource.real-world-data, datasource.simulation-data, traincoverage.multi-embodiment-training, traincoverage.multi-domain-training, dataunit.video-clip, dataunit.episode]
  - label: "Offline video × teleoperation grid · 7 general-video budgets × 2–10,000 teleoperation h · one run per cell · τ = 2.50: 5,884 → 28 h (210.3×)"
    source: "Section 4, Fig. 10A–B and Table 13"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, evalenv.offline-replay, dataquality.data-scaling, exposure.held-out, goal.sample-efficiency]
  - label: "Offline grid · seven runs without the future-percept loss on different teleoperation rungs · best loss 2.777–2.879"
    source: "Section 4.3 and Fig. 10C"
    tags: [methodrole.ablation, protocol.offline-evaluation, evalenv.offline-replay, dataquality.data-scaling]
  - label: "LIBERO simulation · Panda, primary and wrist cameras · joint fine-tune on 1,693 demos, token embeddings frozen · 1,970/2,000"
    source: "Section 5.4.1, Table 10 and Table 18"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, armmodel.franka-panda, armcount.single-arm, modality.rgb, modality.proprioception, modality.language, cameraview.wrist-camera, cameraview.multi-view, trainstage.fine-tuning, adapt.full-fine-tuning, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, execution.action-chunking, execution.receding-horizon, inference.multi-step, action.gripper-command]
  - label: "LIBERO · 13 baselines transcribed from published reports under their own protocols · Cosmos3-Edge 98.0%, MolmoAct2 97.2%, GR00T N1.7 97.0%, π₀.₅ 96.9%"
    source: "Table 10"
    tags: [methodrole.baseline, family.vla, modelname.cosmos, modelname.gr00t-n1-7, modelname.pi0-5, modelname.pi0, modelname.openvla, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, metric.success-rate]
  - label: "MolmoSpaces simulation · bimanual YAM, block and ball in box · released 200k checkpoint 16/50 at K = 1"
    source: "Section 5.4.1 and Table 10"
    tags: [methodrole.proposed-method, evalenv.simulation, armcount.bimanual, task.pick-and-place, evalcoverage.single-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, inference.sampling, action.joint-position, action.gripper-command]
  - label: "MolmoSpaces simulation · same task · MolmoAct2-BimanualYAM 10/50 at K = 1"
    source: "Table 10"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, armcount.bimanual, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · bimanual YAM and single-arm SO-101 · cup stacking, sorting, board game, spelling, chess, T-shirt folding · qualitative only"
    source: "Figs. 4, 12, 14 and 22; Sections 5.4, 5.5 and 7.3"
    tags: [methodrole.proposed-method, evalenv.real-robot, protocol.qualitative-demo, armcount.bimanual, armcount.single-arm, evalcoverage.multi-embodiment-evaluation, task.pick-and-place, task.folding, object.deformable-object, agent.tool-use, transfer.few-shot-adaptation, trainstage.fine-tuning, modality.rgb, modality.proprioception, cameraview.wrist-camera, cameraview.external-camera, action.joint-position, action.gripper-command, execution.action-chunking]
  - label: "Offline one-episode fine-tuning · real chess episodes, three levels · held-out loss on the first 10 rows · Isaac 10.5×/9.5×/7.0× loss reduction"
    source: "Section 5.6 and Fig. 15"
    tags: [methodrole.proposed-method, protocol.offline-evaluation, evalenv.offline-replay, trainstage.fine-tuning, exposure.one-shot, exposure.held-out, datasource.real-world-data, statistics.standard-error]
  - label: "Same diagnostic · baselines in native stacks · π₀.₅ 3.1×/2.6×/2.3×, SmolVLA, MolmoAct2, GR00T N1.7"
    source: "Section 5.6, Fig. 15 and Table 15"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.gr00t-n1-7, protocol.offline-evaluation, evalenv.offline-replay, trainstage.fine-tuning]
  - label: "Perception and embodied-reasoning benchmarks · thinking off, greedy decoding · best on 6 of 7 and 5 of 7"
    source: "Sections 5.2–5.3, Tables 8–9"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.automated-scoring, metric.task-score, issue.prompt-sensitivity]
  - label: "Deployment latency · architecture calculation, one H100 SXM at 40% of dense-BF16 peak, three 1024×1024 images, 10 Flow steps · 70 ms"
    source: "Table 11"
    tags: [methodrole.proposed-method, metric.latency, metric.policy-frequency, metric.memory-footprint]
  - label: "Public LeRobot runtime · one H100, virtual robot replay, no hardware · 0.95 s (YAM) and 0.78 s (SO-100/101) per prefix-conditioned prediction"
    source: "perceptron-ai-inc/lerobot policy README, commit 2d643a4"
    tags: [metric.latency, execution.asynchronous-inference, execution.action-chunking, evalenv.offline-replay]
figures:
  - image: /paper/p/2612.07098/images/isaac-0-5-null-routing-dit.png
    alt:
      en: "Three panels: the 40-layer Isaac 0.5 backbone of GDN and full-attention blocks; one null-routed MoE layer where a 257-row router yields 256 real and 256 tied null scores, top-8 selection and m real routes; and the DiT route that cross-attends to backbone context and integrates a velocity into a continuous action chunk."
      ko: "세 panel로 된 그림. GDN과 full-attention block으로 된 40-layer Isaac 0.5 backbone, 257행 router가 real score 256개와 tied null score 256개를 만들고 top-8에서 real route m개를 고르는 null-routed MoE layer 하나, backbone context에 cross-attention하고 velocity를 적분해 연속 action chunk를 내는 DiT 경로."
    caption:
      en: "In panel b, follow the orange path. When the shared null score beats a real expert's score it takes that top-8 slot, the slot runs no MLP, and the token executes only m of 8 real experts (0 ≤ m ≤ 8); the shared expert and residual always run. Panel c is the only route to continuous actions, and its context is the backbone's hidden states, which is how losses on video can change control."
      ko: "Panel b에서는 주황색 경로를 따라가면 된다. 공유 null score가 real expert의 score보다 높으면 그 top-8 slot을 차지하고, 그 slot은 MLP를 실행하지 않아 token은 8개 중 m개(0 ≤ m ≤ 8)의 real expert만 실행한다. Shared expert와 residual은 항상 실행된다. Panel c는 연속 action으로 가는 유일한 경로이고 context로 backbone hidden state를 읽기 때문에, video에 건 loss도 control을 바꿀 수 있다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07098v1#page=8
  - image: /paper/p/2612.07098/images/isaac-0-5-serving-rtc-loop.png
    alt:
      en: "Panel a: a robot-side policy client sends uint8 frames, proprioception, prompt, anchor timestamp, executed actions and Flow noise to a server that renders with mHarmony, runs a null-MoE prefill, then a Flow/DiT stage with 10 Euler steps, and returns one normalized action chunk. Panel b: a timeline in which chunk k keeps executing while the request is in flight and the first d rows of chunk k+1 are pinned to those rows."
      ko: "Panel a: robot 쪽 policy client가 uint8 frame, proprioception, prompt, anchor timestamp, executed action, Flow noise를 server로 보내면, server가 mHarmony로 rendering하고 null-MoE prefill과 Euler 10 step의 Flow/DiT stage를 거쳐 normalized action chunk 하나를 돌려준다. Panel b: request가 처리되는 동안 chunk k가 계속 실행되고 chunk k+1의 앞 d행이 그 행으로 고정되는 timeline."
    caption:
      en: "Read panel b left to right in action rows. The d rows the robot executes while the request is in flight become the pinned prefix of chunk k+1, so only the suffix is sampled, and the same rows enter the next request as causal action history. The drawing shows d = D = 12, the training maximum; the paper does not fit this delay distribution to measured serving latency."
      ko: "Panel b는 action 행 단위로 왼쪽에서 오른쪽으로 읽는다. Request가 처리되는 동안 robot이 실행한 d행이 chunk k+1의 고정 prefix가 되므로 suffix만 새로 sampling하고, 같은 행이 다음 request에 causal action history로 들어간다. 그림은 학습 최대값인 d = D = 12를 보여 주며, 논문은 이 delay 분포를 실제 serving latency에 맞추지 않았다."
    locator: Fig. 21
    source: https://arxiv.org/pdf/2612.07098v1#page=38
  - image: /paper/p/2612.07098/images/isaac-0-5-video-teleop-scaling.png
    alt:
      en: "Panel A: contour map of offline action loss over teleoperation hours (2 to 10k) and general-video hours (1k to 1M), with crossings at 5,884 h and 28 h on the 2.50 contour. Panel B: loss change per 10× video at each teleoperation rung, −0.006 at 1 h and about −0.21 from 100 h. Panel C: best loss of seven non-perceptive runs, 2.777 to 2.879, all above 2.75."
      ko: "Panel A: teleoperation 시간(2–10k)과 general video 시간(1k–1M)에 따른 offline action loss contour. 2.50 contour 위에 5,884 h와 28 h 교차점이 표시돼 있다. Panel B: teleoperation rung별 video 10배당 loss 변화로, 1 h에서 −0.006, 100 h부터 약 −0.21이다. Panel C: non-perceptive run 7개의 최저 loss 2.777–2.879로 모두 2.75보다 높다."
    caption:
      en: "In A, each dot is one training run; follow the 2.50 contour from the lower-right orange point (1k video, 5,884 h teleoperation) to the top point (1M video, 28 h). In B, more video barely changes loss at 1 h of teleoperation and lowers it by about 0.21 per 10× from about 100 h. C is not a matched ablation, because those runs cover different teleoperation rungs."
      ko: "A의 점 하나가 training run 하나다. 2.50 contour를 오른쪽 아래 주황색 점(video 1k, teleoperation 5,884 h)에서 맨 위 점(video 1M, 28 h)까지 따라가면 된다. B를 보면 teleoperation 1 h에서는 video를 늘려도 loss가 거의 변하지 않고, 약 100 h부터는 video 10배당 약 0.21씩 줄어든다. C의 run들은 서로 다른 teleoperation rung을 다루므로 matched ablation이 아니다."
    locator: Fig. 10
    source: https://arxiv.org/pdf/2612.07098v1#page=17
---

## At a Glance

- **Problem.** Every teleoperation hour occupies a robot, an operator and task-specific setup. Video is far cheaper but has no robot actions or proprioception. The authors read earlier egocentric-transfer studies as showing that transfer is possible, and ask instead how much video changes the teleoperation needed to reach a fixed action loss.
- **Contribution.** Isaac 0.5 is a 36B-parameter open-weight model whose language, grounding, discrete FAST action tokens and continuous Flow-expert actions all read one shared sparse backbone. The paper also measures a video × teleoperation grid trained with the same recipe.
- **Novelty.** Null-expert routing lets each token run 0 to 8 of 256 routed experts, about 2.5B active parameters at the 50% null reference. A proprietary future-percept loss trains the same backbone on video, and the continuous-action loss is not detached from it, so video can change the features that the action expert reads.
- **Evidence.** In the offline grid, with one run per cell, raising general video from 1k to 1M hours moved the teleoperation needed to reach held-out action loss 2.50 from 5,884 to 28 hours (210.3×, bracketed at 83–300× by the measured rungs). In simulation, LIBERO reached 1,970/2,000 and a bimanual YAM task in MolmoSpaces 16/50, against 10/50 for MolmoAct2.
- **Limitation.** Real-robot rollouts are qualitative only. The percept target generator and loss are proprietary, the grid's model size, compute and evaluation task are not reported, and no run isolates the percept loss. The 70 ms latency in Table 11 is a calculation; the public runtime reports 0.78–0.95 s per prediction on one H100.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

One checkpoint handles perception, reasoning and control. A sparse mixture-of-experts (MoE) backbone, in which a router sends each token to a few of many feed-forward networks (experts), reads images, text, robot state and past actions. Its hidden states feed a token head for text, coordinates and FAST action tokens, and a separate 0.58B diffusion transformer (DiT) that turns noise into a continuous action chunk. Video reaches control only through this shared backbone. [Section 3](https://arxiv.org/pdf/2612.07098v1#page=6)

### What one decision sees

- **Cameras.** RGB images cut into 16-pixel patches. The model conditions on 1–3 time steps; training draws the count from a Poisson(2) truncated to 1–3 (probabilities 0.375, 0.375 and 0.25), and serving uses the same range. The released YAM policy reads top, left-wrist and right-wrist RGB; the LIBERO policy reads the primary and wrist cameras at 196 visual tokens each. [Section 3.8.1](https://arxiv.org/pdf/2612.07098v1#page=13) · [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=24) · [YAM model card](https://huggingface.co/PerceptronAI/Isaac-0.5-YAM)
- **State and actions.** Robot state in robot units, plus the actions executed since the previous observation. Each scalar feature is normalized per dataset by mapping its 1st and 99th percentiles to −1 and about +1. An action chunk with any normalized value above 20 in magnitude is dropped, the rest are clipped to ±10, and serving applies the same clip before converting back to robot units. [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9)
- **Text.** The task instruction and a `Configuration` block with the robot type, action form (Flow or FAST), control rate (`fps`), an optional `mistake` flag, action representation, control mode, action layout and camera views. [Section 3.7.1](https://arxiv.org/pdf/2612.07098v1#page=11)
- **Not used.** The paper describes no tactile or force–torque input.

The released checkpoint trains on 529 data streams. [Table 1](https://arxiv.org/pdf/2612.07098v1#page=5)

| Component | Scale | Supervision |
| --- | --- | --- |
| General video (no actions) | 1,000,000 h, sampled at 2 fps | Future-percept loss, video understanding |
| Egocentric video | 375,000 h | Same, plus per-hand box, keypoint, action, object and contact labels generated automatically by the proprietary Perceptron Mk1 |
| UMI handheld gripper | 375,000 h | Same; records gripper motion and timing without a robot |
| VQA, pointing, OCR, captions | Within 3T native perception tokens | Next-token loss |
| Robot data, 35+ embodiment configurations | 100,000 source-h: teleoperation 10,000, broad robot interaction 40,000, games and simulation 50,000 | FAST and Flow |

The sampler draws perception and reasoning 69.7% of the time and robotics 30.3%, but robot examples expand into more tokens, so 79.6% of packed tokens are robotics.

### Following one teleoperation window through training

| Step | Receives | Produces | Trained by |
| --- | --- | --- | --- |
| 1. mHarmony compiler | Episode, robot config, action anchor t* | Packed token sequence and Flow target | Not learned |
| 2. Vision encoder + 40 sparse blocks | Image patches, text, state, FAST history | Hidden states, width 2,048 | All losses |
| 3. Null-routed FFN in each block | One token's state | Output of 0–8 real experts + shared expert | MoE balance and router z-loss |
| 4. Token head | Hidden states | Text, coordinates, FAST action tokens | Next-token loss |
| 5. Flow expert + DiT | States projected to 768, noised chunk, Flow time | Velocity; chunk after 10 Euler steps | Flow loss |
| 6. Percept predictor g_θ | Observation history up to t | Prediction of the percept at t+Δ | L_sem (undisclosed) |

1. **Lower the episode.** Lowering turns a robot episode into one causal training sample. mHarmony, the authors' typed compiler, checks the source schema, aligns clocks and picks an action anchor t*, the first row of the target chunk. The inputs are 1–3 observations up to t* and any history that has ended by t*. It writes the `Configuration` block (the paper's example reads `robot_type: agilex`, `form: Flow`, `fps: 10`, `action_representation: relative`, `control_mode: ee`, with three cameras) and draws three gates per window: a scene description kept with probability 0.5, the FAST history of executed actions kept with probability 0.5, and the episode-level `mistake: true/false` label exposed with probability 0.8075 when the source has one. The target is the action chunk starting at t* (H = 50 rows in pretraining) as FAST tokens, a Flow target or both. Sequences are packed to 16,384 tokens, and Flow targets stay outside the token stream, keyed to the same observations. [Section 3.7](https://arxiv.org/pdf/2612.07098v1#page=10) · [Section 3.8](https://arxiv.org/pdf/2612.07098v1#page=13)
2. **Run the backbone.** The 40 blocks of width 2,048 are 30 Gated DeltaNet (GDN, linear attention) and 10 full-attention blocks, following an open Qwen-family recipe. Each feed-forward layer's router has 257 rows: 256 real experts and one learned null row. The null score is copied 256 times, giving 512 scores for top-8 selection. If j real scores exceed the null score, the token runs k_real = min(8, j) real experts, null slots run nothing, and gate weights are renormalized over the real routes; the shared expert and residual always run. With 4 of 8 routes real, a token executes about 2.5B of the 36B parameters, and about 0.1B–3B across 0–8 real routes. The 256 copies leave top-8 selection unchanged but add log 256 to the null logit in the router softmax, which sets the null route's initial probability mass and shifts router gradients and load balancing. [Section 3.2](https://arxiv.org/pdf/2612.07098v1#page=7)
3. **Supervise discrete actions.** The same hidden states predict text, coordinates and tokens from a separate 2,048-token FAST+ action vocabulary. FAST turns a normalized action chunk into a short token sequence so that actions train with the same next-token loss. The FAST loss is part of L_NTP, averaged over target tokens. [Section 3.3](https://arxiv.org/pdf/2612.07098v1#page=7) · [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9)
4. **Supervise continuous actions.** Backbone states, masked to the pre-action context, are projected from 2,048 to 768 dimensions and serve as cross-attention keys and values in a 36-block DiT (width 768, 8 heads). For each target chunk a, training draws S = 4 samples: noise ε ~ N(0, I), z ~ Beta(1.5, 1), noise level τ = 0.001 + 0.999z, input x = (1 − τ)a + τε and Flow time 1 − τ. The DiT predicts a velocity whose target is a − ε, and the loss is the squared error averaged over valid rows and action dimensions. With probability 0.5, the first d rows (d from a Poisson(5) truncated to 1–12) are given clean and left out of the loss, which trains real-time chunking (RTC). [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9) · [Section 3.9.2](https://arxiv.org/pdf/2612.07098v1#page=14)
5. **Add the future-percept loss.** On video, L_sem = E[ℓ(g_θ(o≤t), z_{t+Δ})] predicts the semantic content of a later observation, such as an object state, a spatial relation, an affordance, a task phase or a visible contact change, instead of pixels. Targets come automatically from later frames, without human annotation or action labels. The paper does not disclose the generator of z, the loss ℓ or any target weighting, and it does not specify Δ, the predictor's architecture, or whether robot episodes also carry this loss. [Section 3.4](https://arxiv.org/pdf/2612.07098v1#page=8)
6. **Sum and update.** L_train = L_NTP + L_sem + 10⁻⁴·LM z-loss + L_Flow + 0.02·MoE load-balancing + 10⁻³·router z-loss. Knowledge insulation stops action-loss gradients from reaching the backbone; this recipe does not, so L_Flow updates both the DiT and the backbone, and the semantic, token and router terms also update the backbone. AdamW (β 0.9/0.95, ε 10⁻⁶, weight decay 0) uses learning rate 10⁻⁵, with 5×10⁻⁶ for vision and 5×10⁻⁵ for the Flow expert, 200 warm-up steps, cosine decay to 10% and gradient clipping at 1.0. The analyzed release run went to step 100,000 (with 500 warm-up steps). Total tokens, GPU count and whether the backbone starts from Qwen weights are not specified in the paper. [Section 3.6](https://arxiv.org/pdf/2612.07098v1#page=10) · [Section 3.9.1](https://arxiv.org/pdf/2612.07098v1#page=13)

A video clip follows the same path but skips steps 3 and 4. It has no state or action, so only L_sem and video-understanding token targets apply, and the missing action is not treated as a negative label. [Section 2](https://arxiv.org/pdf/2612.07098v1#page=3)

### Adapting to a robot

- **What is trained.** The released adaptations freeze only the token embeddings and train everything else with the FAST and Flow losses. The authors tried expert-only training, detaching the action loss and freezing parts of the vision–language model, and report that these added recipe complexity without a better final policy in their task-adaptation tests. [Section 7.1](https://arxiv.org/pdf/2612.07098v1#page=37)
- **YAM and SO-100/101.** The bimanual YAM checkpoint trained for 200,000 steps on demonstrations sampled 5:1 from xDoF ABC-130K and MolmoAct2 BimanualYAM; the single-arm SO-100/101 checkpoint trained for 125,000 steps on SO-100/101 demonstrations from the same MolmoAct2 release. Batches held 256 packed sequences of 2,048 tokens. Both output 60 rows of absolute joint and gripper targets at 30 Hz; the YAM card gives a 60 × 14 chunk from three RGB views and both arms' state. [Section 7.2](https://arxiv.org/pdf/2612.07098v1#page=38)
- **LIBERO.** Starting from the step-100,000 pretraining checkpoint, one model trained jointly on 1,693 OpenVLA-filtered demonstrations from the four suites, with per-suite normalization, one observation of the primary and wrist cameras with image augmentation, 10-step chunks and S = 8. DiT block i reads backbone layer 4 + i instead of the final layer. Training used batch 128 over a 50,000-step cosine schedule, and the reported weights are from step 20,000. [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=24)
- **T-shirt folding.** The YAM checkpoint was adapted from five demonstrations and is shown only as a qualitative rollout. [Section 7.3](https://arxiv.org/pdf/2612.07098v1#page=39)

### Executing a chunk: one LIBERO rollout

1. **Request.** The robot process owns the control clock, the action queue and the noise stream. Each request carries raw uint8 frames, proprioception in robot units, the task prompt, an anchor timestamp, explicit Flow noise and the rows executed since the previous request. [Section 6.7](https://arxiv.org/pdf/2612.07098v1#page=35)
2. **Two stages on one GPU.** The server renders the request with mHarmony and normalizes the state. The first vLLM-Omni stage runs one backbone prefill; the second runs the DiT for 10 Euler steps from Gaussian noise, x^(k+1) = x^(k) + (1/10)·v̂(x^(k), k/10). The client converts the normalized chunk back to robot units. The `mistake` field defaults to `false` at serving. [Section 3.7.1](https://arxiv.org/pdf/2612.07098v1#page=12) · [Section 6.7](https://arxiv.org/pdf/2612.07098v1#page=35)
3. **Execute and re-observe.** In LIBERO, a simulated Panda with primary and wrist cameras, 8-D state and a 7-D `gripper_7` action at 20 Hz, each request returns a 10-step chunk averaged over 8 noise draws. The robot executes the first 8 steps, then sends a new request with fresh images and state. Each of the 40 tasks runs 50 rollouts at seed 0, and LIBERO decides success. Episode step limits are not specified in the paper. [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=25) · [Table 18](https://arxiv.org/pdf/2612.07098v1#page=53)
4. **Real-time chunking on hardware.** The robot keeps executing chunk k for the d rows that elapse while a request is in flight. Those rows are pinned as the prefix of chunk k+1, and the Euler steps fill only the suffix. The same rows return in the next request as causal action history: user-side FAST tokens with no loss, intended to let the model compare its commands with the observation that followed. No experiment measures the effect of this history, RTC, the mistake flag or null routing on control. [Section 3.8.2](https://arxiv.org/pdf/2612.07098v1#page=13) · [Fig. 21](https://arxiv.org/pdf/2612.07098v1#page=38)
5. **Failure and stopping.** Recovery beyond requesting the next chunk is not specified in the paper. Its scoring rule keeps prediction failures, serving timeouts, invalid actions, dropped observations, controller faults and safety interventions in the denominator. In the chess demo, each turn starts from a new observation: the model reads the board, picks a move from its own knowledge or by calling Stockfish as a tool, and passes an exact command such as `move the pawn from e2 to e4` unchanged to its own control path, which grounds the squares and executes the pick-and-place. [Section 5.4.2](https://arxiv.org/pdf/2612.07098v1#page=25) · [Section 5.5](https://arxiv.org/pdf/2612.07098v1#page=27)

{% assign serving = page.figures[1] %}
{% include paper-figure.html figure=serving lang="en" %}

## Evidence

The authors score control offline and in simulation, and show real hardware only as qualitative rollouts. The released base checkpoint is the 1M-video point of the scaling grid. [Section 4](https://arxiv.org/pdf/2612.07098v1#page=14) · [Section 5.4](https://arxiv.org/pdf/2612.07098v1#page=23)

| Setting | Task and protocol | Comparison | Result |
| --- | --- | --- | --- |
| **Offline · video × teleoperation grid** | Held-out action loss L(V, h). Seven general-video budgets from 1k to 1M h, each with egocentric and UMI at 3V/8 h, × teleoperation 2–10,000 h. One run per cell, nested video subsets. H_τ(V) is the fewest teleoperation hours reaching loss τ, interpolated in log h. | Same recipe in every cell. Seven runs without L_sem on different teleoperation rungs. | τ = 2.50: **5,884 → 28 h (210.3×)**, bounded at 83–300× by the neighboring rungs. τ = 2.75: 27.6×. τ = 3.00: 5.7×. τ = 2.45 is not reached at 1k. Runs without L_sem: best 2.777–2.879. [Fig. 10](https://arxiv.org/pdf/2612.07098v1#page=17) · [Table 13](https://arxiv.org/pdf/2612.07098v1#page=48) |
| **Simulation · LIBERO**, Panda with primary and wrist cameras | 4 suites × 10 tasks × 50 rollouts, seed 0. 10-step chunk, 8 steps executed. | 13 baselines transcribed from published reports under their own protocols (GR00T N1.7: 200 episodes per suite). | **1,970/2,000 (98.5%)**: Spatial 482, Object 500, Goal 491, Long 497, each out of 500. Cosmos3-Edge 98.0%, Cosmos3-Nano 97.9%, MolmoAct2 97.2%, GR00T N1.7 97.0%. No confidence intervals reported. [Table 10](https://arxiv.org/pdf/2612.07098v1#page=26) |
| **Simulation · MolmoSpaces**, the authors' bimanual YAM scene | Put a block and a ball in a box. 50 trials per setting. K sampled trajectories averaged per prediction. | Released 200k YAM checkpoint, an earlier 125k checkpoint, MolmoAct2-BimanualYAM. | K = 1: **16/50** vs 10/50 for MolmoAct2. Over K = 1/2/4/8: 200k 32/26/36/36%, 125k 42/62/62/72%, MolmoAct2 20/16/16/8%. [Table 10](https://arxiv.org/pdf/2612.07098v1#page=26) |
| **Real robot · bimanual YAM and single-arm SO-101** | Cup stacking on both robots from one checkpoint with only the embodiment string changed, symmetry sorting, board-game placement, word spelling, a 6 min 13 s chess rollout, T-shirt folding after five demonstrations. | No scored comparison. Unnamed chess baselines trained on 500 hand-collected trajectories had 0% success, with trial counts not given. | **Qualitative only.** No Isaac trial counts or success rates. The 200k checkpoint was released over 125k because it did better on the real robot, without numbers. [Fig. 4](https://arxiv.org/pdf/2612.07098v1#page=9) · [Section 5.5](https://arxiv.org/pdf/2612.07098v1#page=27) |
| **Offline · one-episode fine-tuning** on real chess episodes | Three levels. One epoch on one expert episode, held-out loss on a paired episode in both directions, scored on the first 10 rows (1 s) of each chunk. | π₀.₅, SmolVLA, MolmoAct2 and GR00T N1.7, each in its native stack with different trainable sets. Isaac in its internal codebase. | Loss-reduction factor: Isaac **10.5× / 9.5× / 7.0×**, next π₀.₅ 3.1× / 2.6× / 2.3×. Standard error 0.06 across seeds; seed count not given. [Section 5.6](https://arxiv.org/pdf/2612.07098v1#page=29) · [Fig. 15](https://arxiv.org/pdf/2612.07098v1#page=30) |

On perception and embodied-reasoning benchmarks, run with thinking off and greedy decoding, Isaac 0.5 scored best on 6 of 7 physical and temporal benchmarks (HallusionBench 77.4 vs 69.8) and 5 of 7 spatial and embodied ones, but trailed on ERQA (52.5 vs 66.1) and Where2Place (65.1 vs 71.0). Some comparator values are author-reported under their own protocols. [Tables 8–9](https://arxiv.org/pdf/2612.07098v1#page=23)

**Latency.** The paper's number is calculated, not measured, and its comparators are published measurements under their own protocols.

| Source | Conditions | Latency |
| --- | --- | --- |
| Paper, Table 11 (calculation) | One H100 SXM at 40% of dense-BF16 peak, three 1024×1024 images, 10 Flow steps | 70 ms (14.3 Hz); FP8 parameters 36.0 GB |
| Public runtime README, 2026-11-21 (measured) | One H100, released 60-step YAM and SO-100/101 packages, virtual robot replaying a sample observation, no hardware | About 0.95 s (YAM) and 0.78 s (SO-100/101) per prefix-conditioned prediction. At 30 Hz the action buffer ran out after 17 and 24 predictions; at 15 Hz both ran 40 s to completion. |
| Table 11 comparators (measured) | Each model's own request protocol | GR00T N1.7 27.9 ms, Cosmos3-Nano-Policy 1,132 ms, Cosmos3-Edge-Policy 1,250 ms |

Sources: [Table 11](https://arxiv.org/pdf/2612.07098v1#page=26) · [runtime README](https://github.com/perceptron-ai-inc/lerobot/blob/2d643a4/src/lerobot/policies/perceptron_isaac/README.md)

**Release scope.** Repository file listings and READMEs as of 2026-12-07; the weights were not run.

- **Released.** Four Hugging Face repositories, [Isaac-0.5](https://huggingface.co/PerceptronAI/Isaac-0.5), [-YAM](https://huggingface.co/PerceptronAI/Isaac-0.5-YAM), [-SO100_101](https://huggingface.co/PerceptronAI/Isaac-0.5-SO100_101) and [-LIBERO](https://huggingface.co/PerceptronAI/Isaac-0.5-LIBERO), are not gated and each has an Apache 2.0 LICENSE file; only the base card also declares `apache-2.0` in its metadata. Each holds full weights in 42 shards of about 143 GB in total (the base lists 35,723,506,864 F32 parameters) with normalization, state-contract and inference-recipe files and a LeRobot policy config. The LIBERO card gives the command that reproduces 1,970/2,000. Code: [perceptron-ai-inc/isaac](https://github.com/perceptron-ai-inc/isaac) (Apache 2.0, a README, a fine-tuning entry script and a pinned LeRobot fork) and the fork's `perceptron_isaac` policy with the FAST, Flow and MoE losses and RTC.
- **Limits of the public runtime.** Its README states that executed-action conditioning is unsupported in training and inference, so the causal action history above cannot be used; fine-tuning does not sample RTC prefixes; PEFT and expert-only training are rejected; training was validated on 16 H100s over two hosts; and the draft claims no evaluation, convergence or model quality.
- **Not released.** The authors keep the future-percept target generator and loss implementation proprietary and place the dense-setting recipe and weights outside the release. Pretraining code (the chess comparison used an internal codebase), training data, the scaling-grid runs, the chess and MolmoSpaces harnesses and the two-stage vLLM-Omni server were not found in the public repositories. [Section 3.4](https://arxiv.org/pdf/2612.07098v1#page=8) · [p. 2](https://arxiv.org/pdf/2612.07098v1#page=2)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

Isaac 0.5 targets the cost of action-labeled data by making every output read one backbone and leaving the action loss attached to it, so cheap video and scarce teleoperation shape the same features; the grid then turns "does video help" into teleoperation hours at a fixed loss, a design that can be reused without the proprietary objective.

**Limitation (authors).** The grid has one run per cell, nested video subsets and no standard errors, the ratio moves from 5.7× to 210.3× with the threshold, and the runs without L_sem differ in more than the objective, so the percept loss's own effect is not measured. [Section 4.3](https://arxiv.org/pdf/2612.07098v1#page=16) · [Table 13](https://arxiv.org/pdf/2612.07098v1#page=48)

**Limitation (my reading).** The 210.3× endpoint rests on the 1k-video crossing at 5,884 h, interpolated between the 2,500 h and 6,000 h rungs near the top of the grid, while the form of the loss and its evaluation task are undisclosed; LIBERO sits within 0.5 points of baselines run under other protocols, and no real-robot success rate connects offline loss to task success.

**Proposed check.** Fine-tune the released 1M-video checkpoint and a 1k-video grid checkpoint on the same teleoperation hours and run both closed loop on one real task with Wilson intervals. If the loss gap at τ = 2.50 does not become a success-rate gap, the 1k-to-1M ratio describes offline loss rather than control. [Section 4.2](https://arxiv.org/pdf/2612.07098v1#page=15)

### Related Papers

- [How DexWAM learns from first-person video and robot actions](/paper/p/2612.09718/)
- [How Atom-0.5 separates human video from robot control data](/paper/p/2612.15177/)
- [How HWM-0 learns robot actions from human video](/paper/p/2612.24933/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Teleoperation 1시간에는 robot, operator, task별 장비가 함께 묶인다. Video는 훨씬 싸지만 robot action과 proprioception이 없다. 저자들은 기존 egocentric transfer 연구가 transfer가 가능하다는 점을 보였다고 보고, 대신 같은 action loss에 도달하는 데 필요한 teleoperation을 video가 얼마나 바꾸는지 묻는다.
- **기여.** Isaac 0.5는 언어, grounding, discrete FAST action token, Flow expert의 연속 action을 모두 하나의 shared sparse backbone에서 읽어 내는 36B parameter open-weight 모델이다. 같은 recipe로 학습한 video × teleoperation grid도 측정했다.
- **Novelty.** Null-expert routing으로 token마다 routed expert 256개 중 0–8개만 실행하며, null 비율 50% 기준으로 token당 약 2.5B parameter가 활성화된다. 비공개 future-percept loss가 video로 같은 backbone을 학습하고 연속 action loss도 backbone에서 detach하지 않기 때문에, video가 action expert가 읽는 feature를 바꿀 수 있다.
- **검증.** Cell마다 run이 1회인 offline grid에서 general video를 1k시간에서 1M시간으로 늘리자, held-out action loss 2.50에 필요한 teleoperation이 5,884시간에서 28시간으로 줄었다(210.3배, 측정한 rung 기준 83–300배). Simulation에서는 LIBERO 1,970/2,000, MolmoSpaces의 bimanual YAM task 16/50(MolmoAct2 10/50)을 기록했다.
- **한계.** Real robot rollout은 qualitative demo뿐이다. Percept target 생성기와 loss는 비공개이고, grid의 model 크기·compute·평가 task가 보고되지 않았으며, percept loss만 분리한 run도 없다. Table 11의 70 ms는 계산값이고, 공개 runtime은 H100 1장에서 prediction 1회에 0.78–0.95 s를 보고한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

Checkpoint 하나가 perception, reasoning, control을 모두 맡는다. Router가 token마다 여러 feed-forward network(expert) 중 몇 개만 고르는 sparse mixture-of-experts(MoE) backbone이 image, text, robot state, 과거 action을 읽는다. 그 hidden state를 text·coordinate·FAST action token을 내는 token head와, noise를 연속 action chunk로 바꾸는 별도의 0.58B diffusion transformer(DiT)가 함께 읽는다. Video가 control에 닿는 경로는 이 shared backbone뿐이다. [Section 3](https://arxiv.org/pdf/2612.07098v1#page=6)

### Decision 한 번의 입력

- **Camera.** RGB image를 16-pixel patch로 나눈다. Observation은 1–3 time step이며, 학습 때는 1–3으로 자른 Poisson(2)에서 개수를 뽑고(확률 0.375, 0.375, 0.25) serving도 같은 범위를 쓴다. 공개 YAM policy는 top, left wrist, right wrist RGB를 읽고, LIBERO policy는 primary와 wrist camera를 camera당 visual token 196개로 읽는다. [Section 3.8.1](https://arxiv.org/pdf/2612.07098v1#page=13) · [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=24) · [YAM model card](https://huggingface.co/PerceptronAI/Isaac-0.5-YAM)
- **State와 action.** Robot unit 그대로의 state와 직전 observation 이후 실행한 action을 받는다. Scalar feature마다 dataset별로 1st percentile을 −1, 99th percentile을 약 +1로 normalization한다. Normalize한 값 중 절댓값이 20을 넘는 것이 있는 action chunk는 버리고 나머지는 ±10으로 clip하며, serving에서도 같은 clip을 적용한 뒤 robot unit으로 되돌린다. [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9)
- **Text.** Task instruction과 `Configuration` block을 받는다. 이 block에는 robot type, action form(Flow 또는 FAST), control rate(`fps`), 선택적 `mistake` flag, action representation, control mode, action layout, camera view가 들어간다. [Section 3.7.1](https://arxiv.org/pdf/2612.07098v1#page=11)
- **쓰지 않는 입력.** 논문에는 tactile이나 force–torque 입력이 없다.

공개 checkpoint는 529개 data stream으로 학습했다. [Table 1](https://arxiv.org/pdf/2612.07098v1#page=5)

| 구성 | 규모 | Supervision |
| --- | --- | --- |
| General video(action 없음) | 1,000,000 h, 2 fps sampling | Future-percept loss, video understanding |
| Egocentric video | 375,000 h | 같음. 비공개 모델 Perceptron Mk1이 자동 생성한 손별 box·keypoint·action·object·contact label 포함 |
| UMI handheld gripper | 375,000 h | 같음. Robot 없이 gripper motion과 timing을 기록 |
| VQA, pointing, OCR, caption | Perception 쪽 native token 3T에 포함 | Next-token loss |
| Robot data, embodiment configuration 35개 이상 | 100,000 source-h: teleoperation 10,000, broad robot interaction 40,000, game·simulation 50,000 | FAST와 Flow |

Sampler는 perception·reasoning을 69.7%, robotics를 30.3% 비율로 뽑지만, robot example이 더 많은 token으로 펼쳐지기 때문에 packing 후 token의 79.6%가 robotics다.

### Teleoperation window 하나를 학습에서 따라가기

| 단계 | 입력 | 출력 | 학습 신호 |
| --- | --- | --- | --- |
| 1. mHarmony compiler | Episode, robot config, action anchor t* | Packed token sequence와 Flow target | 학습하지 않음 |
| 2. Vision encoder + sparse block 40개 | Image patch, text, state, FAST history | Width 2,048 hidden state | 모든 loss |
| 3. 각 block의 null-routed FFN | Token 하나의 state | Real expert 0–8개 + shared expert 출력 | MoE balance loss, router z-loss |
| 4. Token head | Hidden state | Text, coordinate, FAST action token | Next-token loss |
| 5. Flow expert + DiT | 768로 projection한 state, noised chunk, Flow time | Velocity, Euler 10 step 뒤 chunk | Flow loss |
| 6. Percept predictor g_θ | t까지의 observation history | t+Δ percept 예측 | L_sem(비공개) |

1. **Episode를 lowering한다.** Lowering은 robot episode를 causal training sample 하나로 바꾸는 과정이다. 저자들의 typed compiler인 mHarmony가 source schema를 검사하고 clock을 맞춘 뒤, target chunk의 첫 행인 action anchor t*를 정한다. 입력은 t*까지의 observation 1–3개와 t* 이전에 끝난 history다. `Configuration` block을 쓰고(논문 예시는 `robot_type: agilex`, `form: Flow`, `fps: 10`, `action_representation: relative`, `control_mode: ee`, camera 3대), window마다 gate 세 개를 독립적으로 뽑는다. Scene description은 확률 0.5, 실행한 action의 FAST history는 0.5로 남기고, episode 단위 `mistake: true/false` label은 source에 있을 때 0.8075 확률로 보여 준다. Target은 t*부터 시작하는 action chunk(pretraining에서 H = 50행)이며 FAST token, Flow target 또는 둘 다로 쓴다. Sequence는 16,384 token으로 packing하고, Flow target은 같은 observation에 묶어 token stream 밖에 둔다. [Section 3.7](https://arxiv.org/pdf/2612.07098v1#page=10) · [Section 3.8](https://arxiv.org/pdf/2612.07098v1#page=13)
2. **Backbone을 통과한다.** Width 2,048인 block 40개는 Gated DeltaNet(GDN, linear attention) block 30개와 full-attention block 10개이고, 공개된 Qwen 계열 recipe를 따른다. 각 feed-forward layer의 router는 257행(real expert 256개 + 학습되는 null 행 1개)이다. Null score를 256번 복사해 score 512개에서 top-8을 고른다. Null score보다 높은 real score가 j개면 token은 real expert k_real = min(8, j)개를 실행하고, null slot은 아무것도 실행하지 않으며, gate weight는 real route끼리 다시 normalize한다. Shared expert와 residual은 항상 실행된다. 8개 중 4개가 real이면 token 하나가 36B 중 약 2.5B를 실행하고, real route 0–8개 범위에서는 약 0.1B–3B다. 256개 복사는 top-8 선택을 바꾸지 않지만 router softmax에서 null logit에 log 256을 더한 효과를 내므로, null route의 초기 probability mass와 router gradient, load balancing에 영향을 준다. [Section 3.2](https://arxiv.org/pdf/2612.07098v1#page=7)
3. **Discrete action에 supervision을 준다.** 같은 hidden state가 text, coordinate, 그리고 별도의 2,048-token FAST+ action vocabulary의 token을 예측한다. FAST는 normalize한 action chunk를 짧은 token sequence로 바꿔 action도 같은 next-token loss로 학습하게 한다. FAST loss는 target token 평균인 L_NTP의 일부다. [Section 3.3](https://arxiv.org/pdf/2612.07098v1#page=7) · [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9)
4. **연속 action에 supervision을 준다.** Pre-action context로 mask한 backbone state를 2,048차원에서 768차원으로 projection해 36-block DiT(width 768, head 8개)의 cross-attention key·value로 쓴다. Target chunk a마다 sample S = 4개를 뽑는다. Noise ε ~ N(0, I), z ~ Beta(1.5, 1), noise level τ = 0.001 + 0.999z, 입력 x = (1 − τ)a + τε, Flow time 1 − τ다. DiT는 velocity를 예측하고 그 target은 a − ε이며, loss는 유효한 행과 action 차원에 대한 squared error 평균이다. 확률 0.5로 앞 d행(1–12로 자른 Poisson(5)에서 뽑음)을 clean 상태로 주고 loss에서 빼서 real-time chunking(RTC)을 학습한다. [Section 3.5](https://arxiv.org/pdf/2612.07098v1#page=9) · [Section 3.9.2](https://arxiv.org/pdf/2612.07098v1#page=14)
5. **Future-percept loss를 더한다.** Video에서 L_sem = E[ℓ(g_θ(o≤t), z_{t+Δ})]는 pixel 대신 이후 observation의 semantic content, 예를 들어 object state, spatial relation, affordance, task phase, 눈에 보이는 contact 변화를 예측한다. Target은 사람 annotation이나 action label 없이 이후 frame에서 자동으로 만든다. 논문은 z를 만드는 generator, loss ℓ, target weighting을 공개하지 않으며, Δ 값, predictor 구조, robot episode에도 이 loss를 거는지는 명시하지 않았다. [Section 3.4](https://arxiv.org/pdf/2612.07098v1#page=8)
6. **합산해 update한다.** L_train = L_NTP + L_sem + 10⁻⁴·LM z-loss + L_Flow + 0.02·MoE load-balancing + 10⁻³·router z-loss. Knowledge insulation은 action loss의 gradient가 backbone에 닿지 않게 막지만 이 recipe는 막지 않는다. 따라서 L_Flow가 DiT와 backbone을 모두 update하고, semantic·token·router loss도 backbone을 update한다. AdamW(β 0.9/0.95, ε 10⁻⁶, weight decay 0)에 learning rate 10⁻⁵(vision 5×10⁻⁶, Flow expert 5×10⁻⁵), warm-up 200 step, 10%까지 cosine decay, gradient clipping 1.0을 쓴다. 분석한 release run은 100,000 step까지 학습했다(이 run의 warm-up은 500 step). 총 token 수, GPU 수, backbone을 Qwen weight에서 시작했는지는 논문에 명시되지 않았다. [Section 3.6](https://arxiv.org/pdf/2612.07098v1#page=10) · [Section 3.9.1](https://arxiv.org/pdf/2612.07098v1#page=13)

Video clip은 같은 경로를 지나되 3, 4단계를 건너뛴다. State와 action이 없으므로 L_sem과 video understanding token target만 걸리고, 없는 action을 negative label로 다루지 않는다. [Section 2](https://arxiv.org/pdf/2612.07098v1#page=3)

### Robot에 맞춘 adaptation

- **학습하는 부분.** 공개 adaptation은 token embedding만 freeze하고 나머지 전체를 FAST와 Flow loss로 학습한다. 저자들은 expert-only training, action loss detach, vision–language model 일부 freeze도 시험했지만, task adaptation 실험에서 recipe만 복잡해지고 최종 policy는 좋아지지 않았다고 쓴다. [Section 7.1](https://arxiv.org/pdf/2612.07098v1#page=37)
- **YAM과 SO-100/101.** Bimanual YAM checkpoint는 xDoF ABC-130K와 MolmoAct2 BimanualYAM에서 5:1로 뽑은 demonstration으로 200,000 step 학습했고, single-arm SO-100/101 checkpoint는 같은 MolmoAct2 release의 SO-100/101 demonstration으로 125,000 step 학습했다. Batch는 2,048 token packed sequence 256개다. 두 policy 모두 30 Hz에서 60행의 절대 joint·gripper target을 내며, YAM model card에 따르면 RGB view 3개와 양팔 state에서 60 × 14 chunk를 만든다. [Section 7.2](https://arxiv.org/pdf/2612.07098v1#page=38)
- **LIBERO.** Step 100,000 pretraining checkpoint에서 시작해, 네 suite의 OpenVLA-filtered demonstration 1,693개로 하나의 model을 함께 학습했다. Normalization은 suite별로 두고, primary와 wrist camera의 observation 하나(image augmentation 적용), 10-step chunk, S = 8을 썼다. DiT block i는 마지막 layer 대신 backbone layer 4 + i를 읽는다. Batch 128, 50,000-step cosine schedule로 학습했고 보고한 weight는 step 20,000의 것이다. [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=24)
- **T-shirt folding.** YAM checkpoint를 demonstration 5개로 adaptation했고, qualitative rollout으로만 보여 준다. [Section 7.3](https://arxiv.org/pdf/2612.07098v1#page=39)

### Chunk 실행: LIBERO rollout 하나 따라가기

1. **Request.** Robot process가 control clock, action queue, noise stream을 가진다. Request마다 raw uint8 frame, robot unit의 proprioception, task prompt, anchor timestamp, 명시적 Flow noise, 직전 request 이후 실행한 행을 담는다. [Section 6.7](https://arxiv.org/pdf/2612.07098v1#page=35)
2. **GPU 1장 위의 두 stage.** Server가 request를 mHarmony로 rendering하고 state를 normalize한다. 첫 vLLM-Omni stage는 backbone prefill을 한 번 하고, 둘째 stage는 Gaussian noise에서 시작해 DiT로 Euler 10 step, x^(k+1) = x^(k) + (1/10)·v̂(x^(k), k/10)을 돈다. Client는 normalized chunk를 robot unit으로 되돌린다. Serving에서 `mistake` field의 기본값은 `false`다. [Section 3.7.1](https://arxiv.org/pdf/2612.07098v1#page=12) · [Section 6.7](https://arxiv.org/pdf/2612.07098v1#page=35)
3. **실행 후 새 observation을 받는다.** LIBERO는 primary·wrist camera, 8-D state, 7-D `gripper_7` action, 20 Hz의 simulated Panda다. Request마다 noise 8개를 평균한 10-step chunk가 돌아오고, robot은 앞 8 step을 실행한 뒤 새 image와 state로 다시 request를 보낸다. Task 40개마다 seed 0에서 rollout 50회를 돌리고 success는 LIBERO가 판정한다. Episode step 제한은 논문에 명시되지 않았다. [Section 5.4.1](https://arxiv.org/pdf/2612.07098v1#page=25) · [Table 18](https://arxiv.org/pdf/2612.07098v1#page=53)
4. **Hardware에서의 real-time chunking.** Request가 처리되는 동안 robot은 chunk k를 d행만큼 계속 실행한다. 이 행들이 chunk k+1의 prefix로 고정되고, Euler step은 suffix만 채운다. 같은 행은 다음 request에 causal action history로 돌아간다. 이는 loss가 없는 user 쪽 FAST token으로, model이 자기 command와 그 뒤 observation을 비교하게 하려는 장치다. 이 history, RTC, mistake flag, null routing이 control에 주는 효과를 잰 실험은 없다. [Section 3.8.2](https://arxiv.org/pdf/2612.07098v1#page=13) · [Fig. 21](https://arxiv.org/pdf/2612.07098v1#page=38)
5. **실패와 종료.** 다음 chunk를 request하는 것 외의 recovery 방식은 논문에 명시되지 않았다. 채점 규칙은 prediction 실패, serving timeout, invalid action, observation 누락, controller fault, safety intervention을 모두 분모에 남긴다. Chess demo에서는 turn마다 새 observation에서 시작한다. Model이 board를 읽고 자체 지식으로 또는 Stockfish를 tool로 호출해 수를 고른 뒤, `move the pawn from e2 to e4` 같은 정확한 command를 그대로 자기 control 경로에 넘긴다. Control 경로는 해당 칸을 grounding하고 pick-and-place를 실행한다. [Section 5.4.2](https://arxiv.org/pdf/2612.07098v1#page=25) · [Section 5.5](https://arxiv.org/pdf/2612.07098v1#page=27)

{% assign serving = page.figures[1] %}
{% include paper-figure.html figure=serving lang="ko" %}

## 검증 결과

저자들은 control을 offline과 simulation에서 채점하고, real hardware는 qualitative rollout으로만 보여 준다. 공개 base checkpoint는 scaling grid의 1M video 지점이다. [Section 4](https://arxiv.org/pdf/2612.07098v1#page=14) · [Section 5.4](https://arxiv.org/pdf/2612.07098v1#page=23)

| 실험 환경 | Task와 protocol | 비교 조건 | 결과 |
| --- | --- | --- | --- |
| **Offline · video × teleoperation grid** | Held-out action loss L(V, h). General video 예산 7개(1k–1M h, 각각 egocentric과 UMI 3V/8 h 포함) × teleoperation 2–10,000 h. Cell마다 run 1회, video subset은 중첩된다. H_τ(V)는 loss τ에 도달하는 최소 teleoperation 시간이며 log h에서 interpolation한다. | 모든 cell이 같은 recipe. L_sem 없이 학습한 run 7개는 다른 teleoperation rung을 쓴다. | τ = 2.50: **5,884 → 28 h(210.3배)**, 인접 rung으로 잡은 범위는 83–300배. τ = 2.75: 27.6배. τ = 3.00: 5.7배. τ = 2.45는 1k에서 도달하지 못했다. L_sem 없는 run의 최저 loss는 2.777–2.879. [Fig. 10](https://arxiv.org/pdf/2612.07098v1#page=17) · [Table 13](https://arxiv.org/pdf/2612.07098v1#page=48) |
| **Simulation · LIBERO**, primary·wrist camera를 쓰는 Panda | Suite 4개 × task 10개 × rollout 50회, seed 0. 10-step chunk 중 8 step 실행. | 공개 보고에서 옮긴 baseline 13개, 각자의 protocol(GR00T N1.7은 suite당 200 episode). | **1,970/2,000(98.5%)**: Spatial 482, Object 500, Goal 491, Long 497(각 500회 중). Cosmos3-Edge 98.0%, Cosmos3-Nano 97.9%, MolmoAct2 97.2%, GR00T N1.7 97.0%. Confidence interval은 보고하지 않았다. [Table 10](https://arxiv.org/pdf/2612.07098v1#page=26) |
| **Simulation · MolmoSpaces**, 저자들이 만든 bimanual YAM scene | Block과 ball을 상자에 넣는다. 설정마다 50 trial. K는 prediction마다 평균한 trajectory 수. | 공개 200k YAM checkpoint, 이전 125k checkpoint, MolmoAct2-BimanualYAM. | K = 1에서 **16/50**, MolmoAct2 10/50. K = 1/2/4/8에서 200k 32/26/36/36%, 125k 42/62/62/72%, MolmoAct2 20/16/16/8%. [Table 10](https://arxiv.org/pdf/2612.07098v1#page=26) |
| **Real robot · bimanual YAM과 single-arm SO-101** | Embodiment string만 바꾼 같은 checkpoint로 두 robot에서 한 cup stacking, symmetry sorting, board game 말 놓기, 단어 spelling, 6분 13초 chess rollout, demonstration 5개 뒤 T-shirt folding. | 채점한 비교 없음. 손으로 모은 trajectory 500개로 학습한 이름 없는 chess baseline은 0% success였고 trial 수는 없다. | **Qualitative only.** Isaac의 trial 수나 success rate는 없다. Real robot에서 더 나았다는 이유로 125k 대신 200k를 공개했지만 수치는 없다. [Fig. 4](https://arxiv.org/pdf/2612.07098v1#page=9) · [Section 5.5](https://arxiv.org/pdf/2612.07098v1#page=27) |
| **Offline · one-episode fine-tuning**, real chess episode | Level 3개. Expert episode 하나로 1 epoch 학습하고, 짝지은 episode의 held-out loss를 양방향으로 재며, chunk마다 앞 10행(1초)만 채점한다. | π₀.₅, SmolVLA, MolmoAct2, GR00T N1.7은 각자의 native stack과 서로 다른 trainable set. Isaac은 내부 codebase. | Loss 감소 배율 Isaac **10.5× / 9.5× / 7.0×**, 다음은 π₀.₅ 3.1× / 2.6× / 2.3×. Seed 간 standard error 0.06, seed 수는 없다. [Section 5.6](https://arxiv.org/pdf/2612.07098v1#page=29) · [Fig. 15](https://arxiv.org/pdf/2612.07098v1#page=30) |

Thinking을 끄고 greedy decoding으로 돌린 perception·embodied reasoning benchmark에서 Isaac 0.5는 physical·temporal benchmark 7개 중 6개(HallusionBench 77.4 vs 69.8), spatial·embodied benchmark 7개 중 5개에서 최고점이었지만, ERQA(52.5 vs 66.1)와 Where2Place(65.1 vs 71.0)에서는 뒤졌다. 일부 비교값은 각자의 protocol로 원저자가 보고한 값이다. [Tables 8–9](https://arxiv.org/pdf/2612.07098v1#page=23)

**Latency.** 논문의 수치는 측정이 아니라 계산값이고, 비교 대상은 각자의 protocol에서 공개된 측정값이다.

| 출처 | 조건 | Latency |
| --- | --- | --- |
| 논문 Table 11(계산값) | H100 SXM 1장, dense-BF16 peak의 40%, 1024×1024 image 3장, Flow 10 step | 70 ms(14.3 Hz), FP8 parameter 36.0 GB |
| 공개 runtime README, 2026-11-21(측정값) | H100 1장, 공개 60-step YAM·SO-100/101 package, sample observation을 재생하는 virtual robot, hardware 없음 | Prefix를 조건으로 한 prediction 1회에 약 0.95 s(YAM), 0.78 s(SO-100/101). 30 Hz에서는 prediction 17회와 24회 뒤 action buffer가 바닥났고, 15 Hz에서는 둘 다 40 s를 끝까지 돌았다. |
| Table 11 비교 대상(측정값) | 각 모델의 request protocol | GR00T N1.7 27.9 ms, Cosmos3-Nano-Policy 1,132 ms, Cosmos3-Edge-Policy 1,250 ms |

출처: [Table 11](https://arxiv.org/pdf/2612.07098v1#page=26) · [runtime README](https://github.com/perceptron-ai-inc/lerobot/blob/2d643a4/src/lerobot/policies/perceptron_isaac/README.md)

**공개 범위.** 2026-12-07 기준 저장소 file 목록과 README로 확인한 내용이며, weight는 실행하지 않았다.

- **공개된 것.** Hugging Face 저장소 4개, [Isaac-0.5](https://huggingface.co/PerceptronAI/Isaac-0.5), [-YAM](https://huggingface.co/PerceptronAI/Isaac-0.5-YAM), [-SO100_101](https://huggingface.co/PerceptronAI/Isaac-0.5-SO100_101), [-LIBERO](https://huggingface.co/PerceptronAI/Isaac-0.5-LIBERO)는 gated가 아니며 모두 Apache 2.0 LICENSE file이 있다. Card metadata에 `apache-2.0`을 적은 것은 base뿐이다. 각 저장소에는 shard 42개, 합계 약 143 GB의 전체 weight(base 기준 F32 parameter 35,723,506,864개)와 normalization·state contract·inference recipe file, LeRobot policy config가 있다. LIBERO card에는 1,970/2,000을 재현하는 command가 있다. Code는 [perceptron-ai-inc/isaac](https://github.com/perceptron-ai-inc/isaac)(Apache 2.0, README, fine-tuning 진입 script, 고정된 LeRobot fork)와 그 fork의 `perceptron_isaac` policy(FAST·Flow·MoE loss와 RTC)다.
- **공개 runtime의 제약.** README에 따르면 executed-action conditioning은 training과 inference 모두에서 지원하지 않으므로 위의 causal action history를 쓸 수 없다. Fine-tuning에서는 RTC prefix를 sampling하지 않고, PEFT와 expert-only training은 거부한다. Training은 host 2대의 H100 16장에서 검증했고, 이 draft는 evaluation, convergence, model 품질을 주장하지 않는다.
- **공개되지 않은 것.** 저자들은 future-percept target 생성기와 loss 구현을 비공개로 두었고, dense 설정의 recipe와 weight도 공개 범위 밖이라고 밝혔다. Pretraining code(chess 비교는 내부 codebase를 썼다), training data, scaling grid run, chess·MolmoSpaces harness, 2단계 vLLM-Omni server는 공개 저장소에서 찾을 수 없었다. [Section 3.4](https://arxiv.org/pdf/2612.07098v1#page=8) · [p. 2](https://arxiv.org/pdf/2612.07098v1#page=2)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

Isaac 0.5는 모든 출력이 하나의 backbone을 읽고 action loss도 그 backbone에 연결해 두는 방식으로, 값싼 video와 양이 적은 teleoperation이 같은 feature를 만들게 해서 action label 데이터의 비용 문제를 겨냥한다. 이어서 grid로 "video가 도움이 되는가"를 같은 loss에 필요한 teleoperation 시간으로 바꿔 쟀는데, 이 측정 설계는 비공개 objective 없이도 가져다 쓸 수 있다.

**한계(저자).** Grid는 cell마다 run이 1회이고 video subset이 중첩되며 standard error가 없다. 배율은 threshold에 따라 5.7배에서 210.3배까지 움직이고, L_sem 없는 run은 objective 외의 조건도 달라 percept loss 자체의 효과는 측정되지 않았다. [Section 4.3](https://arxiv.org/pdf/2612.07098v1#page=16) · [Table 13](https://arxiv.org/pdf/2612.07098v1#page=48)

**한계(필자의 판단).** 210.3배라는 끝값은 grid 상단의 2,500 h와 6,000 h rung 사이에서 interpolation한 1k video 교차점 5,884 h에 기대고 있으며, loss의 형태와 평가 task도 공개되지 않았다. LIBERO는 다른 protocol로 잰 baseline과 0.5%p 이내이고, offline loss를 task success와 연결하는 real robot success rate는 없다.

**확인 제안.** 공개된 1M video checkpoint와 1k video grid checkpoint를 같은 teleoperation 시간으로 fine-tuning한 뒤, real task 하나에서 둘 다 closed loop로 돌려 Wilson interval과 함께 비교한다. τ = 2.50에서의 loss 차이가 success rate 차이로 이어지지 않는다면, 1k 대비 1M의 배율은 control이 아니라 offline loss에 관한 값으로 봐야 한다. [Section 4.2](https://arxiv.org/pdf/2612.07098v1#page=15)

### 관련 논문

- [DexWAM이 1인칭 영상과 로봇 행동에서 배우는 방법](/paper/p/2612.09718/)
- [Atom-0.5가 사람 영상과 로봇 시연에서 각각 배우는 정보](/paper/p/2612.15177/)
- [HWM-0가 사람 영상에서 로봇 동작을 학습하는 과정](/paper/p/2612.24933/)
