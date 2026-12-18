---
layout: paper-brief
nav_exclude: true
section: paper
title: "A Simple World Action Model"
description: "FAR predicts robot action chunks in one pass from frozen visual features and a task ID. On familiar tasks it reached 98.5% on LIBERO and 93% on RoboTwin 2.0."
paper_id: arxiv:2612.07966
permalink: /paper/p/2612.07966/
comment_id: paper-2612.07966
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Haodong Li, Shaoteng Liu, Wei Huang, Tianyu Wang, Chongjian Ge, Shuai Yang, Chenzhi Liu, Zanyi Wang, Xi Chen, Xiaojuan Qi, Yukang Chen, Zhe Lin, Manmohan Chandraker]
affiliations: [UCSD, Adobe]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07966v1
aliases: [FAR, feature-to-action regression]
resource_links:
  - {label: Project, url: "https://haodong2000.github.io/FAR/"}
  - {label: Code, url: "https://github.com/adobe-research/ASimpleWAM"}
  - {label: Weights, url: "https://huggingface.co/haodongli/FAR"}
summary: "FAR freezes a pretrained visual encoder and trains only an action model that regresses an action chunk from the current RGB views and a task ID in one forward pass with an L1 loss. On tasks seen during training it reached 98.50% on LIBERO and 93.00% on RoboTwin 2.0, close to the best re-evaluated WAMs (98.80% and 93.45%). Its best LIBERO configuration takes a median 46.74 ms per chunk on one H100 at batch size 1 without acceleration, and 5.70 ms with CUDA Graphs, selective compilation and cached task conditions when I/O is excluded."
summary_ko: "FAR는 pretrained visual encoder를 freeze하고, 현재 RGB view와 task ID에서 action chunk를 forward pass 한 번에 regress하는 action model만 L1 loss로 학습한다. 학습 때 본 task에서 LIBERO 98.50%, RoboTwin 2.0 93.00%로 저자들이 다시 평가한 최고 WAM(98.80%, 93.45%)에 근접했다. LIBERO 최고 configuration의 chunk당 median latency는 H100 1대, batch size 1에서 acceleration 없이 46.74 ms이고, CUDA Graphs·selective compilation·task condition caching을 적용하고 I/O를 빼면 5.70 ms다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.method, artifact.policy, artifact.training-recipe, family.wam, learning.imitation-learning, learning.behavior-cloning, goal.inference-acceleration, release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.demo-video]
featured_tags: [family.wam, adapt.frozen-backbone, objective.action-regression, metric.latency]
conditions:
  - label: "FAR recipe · frozen visual encoder, action transformer trained from scratch · L1 chunk regression in one forward pass"
    source: "Sections 3.1–3.2, Eqs. 1–4 and Fig. 2"
    tags: [methodrole.proposed-method, lineage.vision-encoder, family.vision-encoder, adapt.frozen-backbone, adapt.module-addition, backbone.transformer, fusion.film, mechanism.regression, objective.action-regression, inference.single-step, inference.deterministic, execution.action-chunking, execution.receding-horizon, learning.behavior-cloning, modality.rgb, cameraview.multi-view]
  - label: "FAR (I-JEPA-H) · LIBERO, 40 tasks × 50 fixed initial states · 98.50% average, 46.74 ms per chunk"
    source: "Table 2 and Section 4.1"
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, evalenv.simulation, bench.libero, armcount.single-arm, action.gripper-command, execution.action-chunking, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, exposure.seen, scenario.long-horizon, datasource.simulation-data, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "FAR (DINOv3-H+) · RoboTwin 2.0, 50 bimanual tasks × Clean and Random × 100 fixed cases · 93.00% average, 59.82 ms per chunk"
    source: "Table 3 and Section 4.1"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, action.joint-position, action.gripper-command, execution.action-chunking, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, exposure.seen, datasource.simulation-data, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO · WAM baselines re-evaluated by the authors · LaWAM 98.80%, FasterWAM 98.75%, NowWAM 98.50%, Cosmos Policy 98.10%"
    source: "Table 2"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero, probe.re-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "LIBERO · VLA baselines re-evaluated by the authors · π₀.₅ 97.90%, OpenVLA-OFT 97.45%, X-VLA 97.15%, GR00T N1.7 95.85%, π₀ 92.65%"
    source: "Table 2"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.pi0, modelname.gr00t-n1-7, modelname.openvla, evalenv.simulation, bench.libero, probe.re-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "RoboTwin 2.0 · WAM baselines re-evaluated by the authors · ImageWAM 93.45%, FasterWAM 92.38%, LeWAM 91.28%, FastWAM 91.20%"
    source: "Table 3"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.robotwin-2-0, probe.re-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "RoboTwin 2.0 · VLA baselines re-evaluated by the authors · LingBot-VLA 86.71%, π₀.₅ 79.75%, X-VLA 72.82%, π₀ 62.16%"
    source: "Table 3"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, modelname.pi0, evalenv.simulation, bench.robotwin-2-0, probe.re-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Encoder swap · seven frozen encoders · LIBERO 93.15–98.50%, RoboTwin 2.0 84.55–93.00%"
    source: "Tables 2–3 and Section 4.2"
    tags: [methodrole.ablation, family.vision-encoder, modelname.dinov3, adapt.frozen-backbone, evalenv.simulation, bench.libero, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · Unitree G1 grasping a moving cup on a conveyor · FAR (I-JEPA-H) 16/20, 14/20, 12/20 at 3.0, 4.5, 6.0 cm/s"
    source: "Table 4, Fig. 3 and Section 4.1"
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, trainstage.fine-tuning, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, armcount.bimanual, action.joint-position, action.gripper-command, execution.action-chunking, task.grasping, evalcoverage.single-task-evaluation, exposure.seen, datasource.real-world-data, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors: &real_rgb
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real robot · Unitree G1 conveyor grasping · FAR (DINOv3-H+) 15/20, 11/20, 8/20 at 3.0, 4.5, 6.0 cm/s"
    source: "Table 4 and Fig. 3"
    base_model: modelname.dinov3
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, trainstage.fine-tuning, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, armcount.bimanual, action.joint-position, action.gripper-command, execution.action-chunking, task.grasping, evalcoverage.single-task-evaluation, exposure.seen, datasource.real-world-data, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
    sensors: *real_rgb
  - label: "Real robot · Unitree G1 conveyor grasping · FastWAM 15/20, 6/20, 0/20 · π₀.₅ 3/20, 0/20, 0/20"
    source: "Table 4 and Fig. 3"
    tags: [methodrole.baseline, family.wam, family.vla, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, task.grasping, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Latency · one H100, batch size 1, P50 per chunk · FAR (I-JEPA-H) on LIBERO 46.74 ms eager, 7.81 ms accelerated E2E, 5.70 ms without I/O"
    source: "Tables 5–6 and Sections 3.3 and 4.4"
    tags: [methodrole.proposed-method, inference.single-step, acceleration.compilation, acceleration.caching, metric.latency, bench.libero, bench.robotwin-2-0]
  - label: "Latency · RealtimeWAM (FasterWAM) with its official acceleration pipeline · LIBERO 18.66 ms E2E, 15.59 ms without I/O"
    source: "Tables 7–8"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero, bench.robotwin-2-0, metric.latency, metric.success-rate]
  - label: "Released code · views tiled into one 224 × 224 image, 32 feature taps, masked attention, EMA weights evaluated after every epoch"
    source: "Code commit b8e56f5, FAR/far and FAR/train.py"
    tags: [methodrole.proposed-method, repro.hyperparameters, repro.evaluation-script]
figures:
  - image: /paper/p/2612.07966/images/far-overview.png
    alt:
      en: "The current multi-view observation enters a frozen vision model that outputs multi-layer features. A trainable direct-regression action model takes these features and a task ID and outputs a predicted action chunk, which an L1 loss compares with the ground-truth chunk."
      ko: "현재의 multi-view observation이 frozen vision model에 들어가 multi-layer feature가 되고, 학습되는 direct-regression action model이 이 feature와 task ID를 받아 action chunk를 예측하며, L1 loss가 이를 ground-truth chunk와 비교하는 구조."
    caption:
      en: "The solid arrows are the forward pass, which is the same in training and deployment. The dashed red path exists only in training. The L1 loss between the predicted and ground-truth chunks is backpropagated into the action model (flame) and never reaches the frozen vision model (snowflake)."
      ko: "실선 화살표는 forward pass이고 학습과 배포에서 같다. 빨간 점선은 학습 때만 있는 경로다. 예측한 chunk와 ground-truth chunk 사이의 L1 loss는 action model(불꽃)로만 backpropagation되고 frozen vision model(눈송이)에는 닿지 않는다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.07966v1#page=3
  - image: /paper/p/2612.07966/images/far-success-latency.png
    alt:
      en: "Two scatter plots, LIBERO and RoboTwin 2.0, of success rate against P50 latency on an H100 on a log axis. FAR is green, hardware-accelerated FAR is red, baselines are blue, and circle radius shows model size."
      ko: "LIBERO와 RoboTwin 2.0에서 H100 P50 latency(log 축)와 success rate의 관계를 그린 scatter plot 두 개. FAR는 초록, hardware acceleration을 적용한 FAR는 빨강, baseline은 파랑이고 원의 반지름은 model size다."
    caption:
      en: "Panel C of Fig. 1. Each circle is one model, further left is faster and higher is more successful. Compare the green FAR circles (eager timing) with the blue baselines at a similar height. The red circles are the same FAR configurations after hardware acceleration, timed with precomputed task conditions and I/O excluded. The y-axes start at 90% and 60%."
      ko: "Fig. 1의 C panel이다. 원 하나가 모델 하나이고, 왼쪽일수록 빠르며 위쪽일수록 success rate가 높다. 초록색 FAR(eager 측정)를 비슷한 높이의 파란색 baseline과 비교하면 된다. 빨간색은 같은 FAR 구성에 hardware acceleration을 적용하고 task condition 사전 계산, I/O 제외 조건으로 잰 값이다. y축은 각각 90%와 60%에서 시작한다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.07966v1#page=1
  - image: /paper/p/2612.07966/images/far-conveyor-grasping.png
    alt:
      en: "Left, three frames over time for FAR (DINOv3-H+), FAR (I-JEPA-H), FastWAM and π₀.₅ with a Unitree G1 at a conveyor carrying a yellow cup. The two FAR runs are marked success and the two baselines failure. Right, success rate against conveyor speed for the four methods, and two groups of bars with P50 latency on an H100, one for the simulation configurations and one for the real-robot configurations."
      ko: "왼쪽은 노란 컵이 지나가는 conveyor 앞의 Unitree G1을 FAR (DINOv3-H+), FAR (I-JEPA-H), FastWAM, π₀.₅ 순으로 시간에 따라 세 장씩 보여 주며, FAR 두 개는 success, baseline 두 개는 failure로 표시돼 있다. 오른쪽은 네 method의 conveyor 속도별 success rate와, simulation configuration과 real-robot configuration의 H100 P50 latency를 각각 그린 막대 그래프 두 묶음이다."
    caption:
      en: "Left: one trial per method at 4.5 cm/s with time running downward. Both FAR variants lift the cup, and the two baselines leave it toppled on the belt. Top right: success rate over 20 trials at each speed. Bottom right: P50 latency per chunk on an H100, with the LIBERO (solid) and RoboTwin 2.0 (hatched) configurations in the upper bars and the real-robot configurations in the lower bars. π₀.₅ has a lower latency than FastWAM (279.76 against 565.04 ms) and a lower success rate at 3.0 cm/s (15% against 75%)."
      ko: "왼쪽은 4.5 cm/s에서 method마다 trial 하나를 골라 위에서 아래로 시간 순서대로 보여 준다. FAR 두 configuration은 컵을 들어 올리고, 두 baseline은 컵을 belt 위에 쓰러뜨린 채 끝난다. 오른쪽 위는 속도별 20 trial의 success rate다. 오른쪽 아래는 H100에서 잰 chunk당 P50 latency로, 위쪽 막대는 LIBERO(채운 막대)와 RoboTwin 2.0(빗금 막대) configuration, 아래쪽 막대는 real-robot configuration이다. π₀.₅는 FastWAM보다 latency가 짧지만(279.76 대 565.04 ms) 3.0 cm/s에서의 success rate는 더 낮다(15% 대 75%)."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07966v1#page=4
---

## At a Glance

- **Problem.** A world action model (WAM) is a robot policy built on a pretrained visual world model. Existing WAMs usually combine three mechanisms: they fine-tune the vision backbone on robot data, predict future images or latents ("future imagination"), and denoise the action over several steps. Earlier simplifications dropped one or two of these, and the full stack is slow. On LIBERO, with one H100 at batch size 1 and no hardware acceleration, the authors measure a median 232.69 ms per action chunk for LaWAM and 428.86 ms for FasterWAM.
- **Contribution.** FAR (feature-to-action regression) removes all three. It keeps a pretrained visual encoder frozen and trains only an action model that maps the current RGB views and a task ID to an action chunk in one forward pass. The claim is limited to predicting the next action chunk on tasks seen during training.
- **Novelty.** The contribution is the recipe rather than a new module. Multi-layer features from the frozen encoder become 256 visual tokens, H blank action tokens are appended, a 12-block transformer conditioned on the task ID processes both, and a single L1 loss on demonstrated actions trains it. There is no future-prediction loss, no diffusion or flow loss, and no pretraining on robot data.
- **Evidence.** The authors re-evaluated every baseline on the same initial states. FAR (I-JEPA-H) reached 98.50% over 2,000 LIBERO episodes against 98.80% for LaWAM, and FAR (DINOv3-H+) reached 93.00% over 10,000 RoboTwin 2.0 episodes against 93.45% for ImageWAM. Median latency per chunk on one H100 at batch size 1, without acceleration and with I/O included, was 46.74 ms against 232.69 ms on LIBERO. With a Unitree G1 grasping a cup from a conveyor moving at 6.0 cm/s, FAR (I-JEPA-H) succeeded in 12 of 20 trials and FastWAM and π₀.₅ in 0 of 20.
- **Limitation.** No experiment switches the three mechanisms on and off inside one model, no seeds or variance are reported, and the task is given as an ID rather than language. The headline 5.70 ms holds for an H100, batch size 1, the median, CUDA Graphs with selective compilation, precomputed task conditions and external I/O excluded.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

FAR has two parts. A pretrained vision model stays frozen, and an action model is trained from scratch on robot demonstrations. An *action chunk* is the sequence of the next H actions predicted at once. The robot executes the first part of the chunk and then asks for a new one. [Section 3](https://arxiv.org/pdf/2612.07966v1#page=4)

**What FAR removes.** The paper's Table 1 marks which mechanisms each WAM keeps. "Frozen vision" means the vision backbone is not updated during policy training. "No future imagination" means no future image or latent is predicted in training or inference. "Direct action regression" means the chunk comes out of one forward pass. The authors use "WAM" broadly enough to include models such as FAR and NowWAM that never predict a future observation. [Table 1](https://arxiv.org/pdf/2612.07966v1#page=2)

| Method | Frozen vision | No future imagination | Direct action regression |
| --- | --- | --- | --- |
| Motus, Cosmos Policy, LingBot-VA, FastWAM, LaWAM, ImageWAM, FasterWAM | ✗ | ✗ | ✗ |
| LeWAM | ✓ | ✗ | ✗ |
| NowWAM | ✗ | ✓ | ✓ |
| FAR | ✓ | ✓ | ✓ |

**Inputs and outputs.** The policy is `Â_t = π_θ(I_t, c)`. The current RGB observation `I_t` and a task ID `c` go in, and a chunk of H actions with `d_a` dimensions each comes out. Language instructions, robot state, observation history and force or touch signals are not inputs. [Eq. 1](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| | LIBERO | RoboTwin 2.0 | Real robot |
| --- | --- | --- | --- |
| Robot | single arm, model not named | two arms, model not named | Unitree G1, both arms |
| RGB views | external, wrist | head, two wrist | head, two wrist |
| Action per step (`d_a`) | 7: end-effector and gripper commands | 14: absolute joint and gripper commands | 16: absolute, 14 arm joints and 2 grippers |
| Chunk length H | 16 | 32 | 32 |
| Actions executed before replanning | 10 | 24 | not specified |
| Training demonstrations | 1,693 | 27,500 | 50 |
| Demonstration source | benchmark training set | benchmark training set | not specified |
| Control rate | not specified | not specified | not specified |

**Components.** Only the first row is frozen. Every other row belongs to the action model and is trained. [Section 3.1](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| Component | Receives | Returns | Trained |
| --- | --- | --- | --- |
| Vision model | current RGB views | multi-layer features | no, frozen |
| Feature fuser | multi-layer features | 256 visual tokens of width 1280 | yes |
| Task embedder | task ID | 1280-dimensional embedding | yes |
| Action transformer, 12 blocks | visual tokens, H blank action tokens, task embedding | H output tokens | yes |
| Prediction head, light MLP | last H tokens | H × `d_a` normalized actions | yes |

**One replanning cycle.** Take one RoboTwin 2.0 episode, such as the three-block stacking case in the paper's Fig. 4.

1. **Observe.** The policy reads the current RGB frame from the head camera and the two wrist cameras and keeps nothing from earlier steps. The input resolution is 224 × 224 for I-JEPA-H and 256 × 256 for the other encoders. *Released code:* the three views are tiled into one image, with the head view on top and the two wrist views side by side below it, and this image is resized to 224 × 224 before any encoder-specific resizing. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [preprocessing.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/preprocessing.py)
2. **Encode.** The frozen vision model returns features from several of its layers. The paper tests seven encoders: I-JEPA-H, V-JEPA2-H (encoder only, fed two identical copies of the frame), DINOv3-H+, DINOv3-7B, and the VAE encoders of Wan2.2 I2V, MiniMaxH3 FL2VA and FLUX.2 Klein. All were pretrained for general visual tasks, and no gradient reaches them. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)
3. **Fuse.** The feature fuser turns the multi-layer features into 256 visual tokens of width 1280. *Released code:* a fixed, untrained step first average-pools each tapped encoder layer to a 16 × 16 grid, projects it to width 1280 with a stored matrix and resamples the layer stack to 32 layers. The trained fuser then mixes the 32 layers with softmax weights learned separately for each channel, giving one token per grid cell. [alignment.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/encoders/alignment.py) · [layers.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/layers.py)
4. **Embed the task.** The task embedder maps the task ID to a 1280-dimensional vector. Adaptive LayerNorm (AdaLN) uses this vector in every transformer block to scale and shift the tokens and to gate each residual update. *Released code:* the ID is an integer index into a table of 40 LIBERO or 50 RoboTwin 2.0 tasks, and the evaluator looks it up from the task name or instruction string. The instruction text itself never enters the model. [policy.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/policy.py)
5. **Regress the chunk.** 32 blank action tokens, which stand for zero action inputs, are appended to the visual tokens. The 12-block transformer applies self-attention over the concatenation, with rotary position embeddings on the queries and keys, and the MLP head maps the last 32 tokens to a 32 × 14 chunk of normalized actions. There is no noise input and no second pass. *Released code:* each blank token is a projected all-zero action vector plus a learned query embedding for its step. Visual tokens attend only to visual tokens, and each action token attends to every visual token and to the action tokens at or before its own step. The transformer has 20 heads and a 5120-wide feedforward layer. [Eqs. 2–3](https://arxiv.org/pdf/2612.07966v1#page=4) · [model.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/model.py)
6. **Execute and replan.** The chunk is denormalized, the first 24 actions are executed as absolute joint and gripper commands, and the cycle restarts from a new observation. The episode ends when the benchmark reports success or when the task's limit of 400 to 1,700 control steps runs out. The paper describes no failure detection, recovery behavior or human intervention. *Released code:* denormalization multiplies by the per-dimension standard deviation of the training actions and adds their mean, and the 8 actions left in the chunk are discarded. The RoboTwin 2.0 runner accepts only the Aloha-AgileX embodiment and sends joint-position commands, and the simulator advances only after the policy has returned an action, so inference time does not affect simulated success rates. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [policy.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/policy.py) · [robotwin.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/benchmarks/robotwin.py)

On LIBERO the cycle is the same with two views, H = 16 and 10 executed actions. The limit is 400 control steps for Spatial, Object and Goal and 700 for Long, not counting 30 initial settling steps. *Released code:* the two LIBERO views are placed side by side before resizing, and the gripper value is binarized before it is sent to the simulator. [libero.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/benchmarks/libero.py) On the real robot each chunk holds 32 absolute actions of 16 dimensions. The number of actions executed per chunk, the control rate and whether inference overlaps with execution are not specified in the paper.

**Training.** The only loss is the mean L1 error between the predicted chunk and the demonstrated chunk that starts at the same step, computed in normalized action space: `L_act = 1/(d_a·H) · Σ_h ‖â_(t+h) − a_(t+h)‖₁`, with h from 0 to H−1, averaged over the batch. Gradients update the action model only. Training uses AdamW and an exponential moving average (EMA) of the weights for 10 epochs, with a global batch size of 256 and a peak learning rate of 3 × 10⁻⁵ on LIBERO and 1,024 and 1 × 10⁻⁴ on RoboTwin 2.0. The authors estimate 2 to 4 hours on 8 A100-80GB GPUs for LIBERO and 4 to 10 hours on 8 × 8 A100-80GB GPUs for RoboTwin 2.0. *Released code:* every demonstration frame is one training sample (its image and the next H actions), the actions are standardized with the per-dimension mean and standard deviation of the training actions, and steps past the end of an episode are masked out of the loss. AdamW uses weight decay 0.01 with a 100-step linear warmup and cosine decay, gradients are clipped at norm 1.0, and the EMA weights (decay 0.999) are the ones evaluated. [Section 3.2](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [train.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/train.py) · [data.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/data.py)

For the real robot, each of the four compared models was fine-tuned from its own RoboTwin 2.0 checkpoint on 50 demonstrations with its official training protocol. For FAR this again updates only the action model with the L1 loss. How the demonstrations were collected is not specified. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=6)

**Deployment-only acceleration.** Three optimizations change how the same weights are run. [Section 3.3](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.4](https://arxiv.org/pdf/2612.07966v1#page=8)

1. **CUDA Graphs.** Visual encoding and action prediction are captured once at fixed input shapes. Each request copies the current inputs into fixed buffers and replays the graph, which cuts CPU dispatch and kernel-launch overhead.
2. **Selective compilation.** Small operations are combined into fewer GPU kernels.
3. **Task-condition precomputation.** The task embedding and its AdaLN modulation values are computed once and reused within a task.

The accelerated model keeps its native precision, recomputes visual features on every request, and must return action chunks that are bitwise identical to the unaccelerated ("native eager") output. *Released code:* the [FAR README](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/README.md) covers training, inference and evaluation and does not describe the accelerated runtime or the latency-timing setup.

## Evidence

**Simulation protocol.** The authors ran all FAR variants and all 15 baselines (nine WAMs and six VLAs) themselves on A100-80GB GPUs with the same initial states and success criteria. Each baseline kept its official inference settings. For example, ImageWAM executes 12 and 16 actions between replans on LIBERO and RoboTwin 2.0, LaWAM executes 8 and 36, and FasterWAM executes 28 on RoboTwin 2.0. LIBERO covers 40 single-arm tasks in the Spatial, Object, Goal and Long suites with 50 fixed initial states each, for 2,000 episodes. RoboTwin 2.0 covers 50 bimanual tasks under the Clean and Random conditions with 100 fixed cases each, for 10,000 episodes. Success rate is the percentage of successful episodes, and the average is the mean over the four suites or the two conditions. The paper does not say whether the baseline checkpoints are official releases or retrained, and it reports no seeds or variance. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

**Latency protocol.** The latency in the next table is the median (P50) CUDA-synchronized wall-clock time for one new action chunk on one H100-80GB GPU at batch size 1. It runs from CPU observations to CPU actions and includes I/O processing and task conditioning. Every method keeps its native precision and none uses the hardware optimizations above. The paper calls this native eager end-to-end (E2E) timing. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| Benchmark | Method | Success rate | Eager E2E P50 |
| --- | --- | --- | --- |
| LIBERO | FAR (I-JEPA-H) | **98.50%** | **46.74 ms** |
| LIBERO | LaWAM | 98.80% | 232.69 ms |
| LIBERO | FasterWAM | 98.75% | 428.86 ms |
| LIBERO | NowWAM | 98.50% | 90.35 ms |
| LIBERO | π₀.₅, best VLA | 97.90% | 278.63 ms |
| RoboTwin 2.0 | FAR (DINOv3-H+) | **93.00%** | **59.82 ms** |
| RoboTwin 2.0 | ImageWAM | 93.45% | 314.73 ms |
| RoboTwin 2.0 | FasterWAM | 92.38% | 421.60 ms |
| RoboTwin 2.0 | LeWAM | 91.28% | 179.80 ms |
| RoboTwin 2.0 | LingBot-VLA, best VLA | 86.71% | 750.74 ms |

FAR (I-JEPA-H) scored 99.00, 100.00, 99.00 and 96.00% on Spatial, Object, Goal and Long. LaWAM and Cosmos Policy both scored 98.00% on Long. FAR (DINOv3-H+) scored 93.30% on Clean and 92.70% on Random. Six of the seven FAR configurations were faster than every baseline. The exception is FAR (V-JEPA2-H) at 103.67 ms on LIBERO, behind OpenVLA-OFT (90.01 ms) and NowWAM (90.35 ms). Counting the frozen encoder, FAR has 0.4 to 1 billion parameters, or 7 billion with DINOv3-7B, and the baselines have 0.9 to 8 billion. [Table 2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07966v1#page=7)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**Encoder comparison.** The paper's only ablation swaps the frozen encoder. All numbers are success rates in percent. [Table 2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07966v1#page=7)

| Frozen encoder | Type | LIBERO average | LIBERO Long | RoboTwin 2.0 average |
| --- | --- | --- | --- | --- |
| I-JEPA-H | JEPA | 98.50 | 96.00 | 91.51 |
| DINOv3-H+ | DINO | 97.95 | 94.60 | 93.00 |
| V-JEPA2-H | JEPA | 97.90 | 94.20 | 89.92 |
| DINOv3-7B | DINO | 96.50 | 89.20 | 92.73 |
| FLUX.2 Klein | VAE encoder | 95.65 | 90.60 | 90.75 |
| MiniMaxH3 FL2VA | VAE encoder | 94.45 | 83.20 | 86.83 |
| Wan2.2 I2V | VAE encoder | 93.15 | 79.40 | 84.55 |

The JEPA and DINO encoders lead on LIBERO, and the spread is widest on the Long suite. On RoboTwin 2.0 the FLUX.2 Klein VAE encoder is ahead of V-JEPA2-H. The swap is not fully matched. The input resolution differs (224 × 224 for I-JEPA-H, 256 × 256 for the rest). *Released code:* on LIBERO the DINOv3-H+ configuration uses H = 10 instead of 16, and dropout is 0, 0.05 or 0.1 depending on the encoder. All RoboTwin 2.0 configurations use dropout 0. [config.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/config.py)

**Real robot.** A Unitree G1 must grasp and lift a yellow cup that moves on a conveyor, on a platform built following Long-WAM. The policy sees RGB from the head camera and two wrist cameras and commands 14 arm joints and two grippers. Each method ran 20 trials at each of three conveyor speeds, and the table counts successful grasps. The paper does not specify the success criterion beyond a successful grasp, who judged it, or which computer ran the policies during the trials. The latency column is the median H100 latency of each model in the real-robot configuration, read from Fig. 3. These values are close to the same models' unaccelerated simulation latencies, and the paper does not say whether the accelerated runtime was used on the robot. [Table 4](https://arxiv.org/pdf/2612.07966v1#page=7) · [Fig. 3](https://arxiv.org/pdf/2612.07966v1#page=4)

| Method | 3.0 cm/s | 4.5 cm/s | 6.0 cm/s | H100 P50 latency |
| --- | --- | --- | --- | --- |
| FAR (I-JEPA-H) | 16/20 | 14/20 | **12/20** | 48.22 ms |
| FAR (DINOv3-H+) | 15/20 | 11/20 | 8/20 | 59.75 ms |
| FastWAM | 15/20 | 6/20 | 0/20 | 565.04 ms |
| π₀.₅ | 3/20 | 0/20 | 0/20 | 279.76 ms |

The authors relate the widening gap to latency. At 6.0 cm/s the cup travels about 0.29 cm during one inference of FAR (I-JEPA-H), 0.36 cm for FAR (DINOv3-H+), 3.39 cm for FastWAM and 1.68 cm for π₀.₅. [Section 4.3](https://arxiv.org/pdf/2612.07966v1#page=7)

{% assign real_figure = page.figures[2] %}
{% include paper-figure.html figure=real_figure lang="en" %}

**Latency after acceleration.** All values are P50 in ms per action chunk for FAR (I-JEPA-H) on one H100 at batch size 1. Each column adds one step to the one on its left, and the last column also excludes external preprocessing and postprocessing. [Tables 5–6](https://arxiv.org/pdf/2612.07966v1#page=8)

| Benchmark | Eager E2E | + CUDA Graphs and compilation | + task-condition precomputation | I/O excluded |
| --- | --- | --- | --- | --- |
| LIBERO | 46.74 | 8.42 | 7.81 | **5.70** |
| RoboTwin 2.0 | 48.06 | 9.07 | 8.54 | **5.72** |

The paper's main latency baseline is RealtimeWAM, which the authors describe as one of the fastest prior WAMs. It combines one-step action distillation and asynchronous video-action execution with hardware optimizations. Here it runs with its official acceleration pipeline, precomputed task conditions and FAR's execution intervals of 10 and 24 actions, under the same timing protocol on one H100 at batch size 1. On LIBERO, FAR (I-JEPA-H) takes 7.81 ms E2E and 5.70 ms without I/O at 98.50%, against 18.66 ms and 15.59 ms at 98.70% for RealtimeWAM (FasterWAM). On RoboTwin 2.0, FAR (DINOv3-H+) takes 10.70 ms and 7.93 ms at 93.00%, against 19.41 ms and 16.87 ms at 91.33%. The faster RealtimeWAM (FastWAM) variant takes 14.70 ms and 11.63 ms at 96.20% on LIBERO, and 15.13 ms and 12.65 ms at 90.01% on RoboTwin 2.0. [Section 2.3](https://arxiv.org/pdf/2612.07966v1#page=3) · [Tables 7–8](https://arxiv.org/pdf/2612.07966v1#page=8)

## Further Analysis

FAR asks which parts of a WAM are needed for one bounded job: predicting the next action chunk on tasks seen during training when the task is identified by an ID. Within that setting, a frozen general-purpose encoder with L1 chunk regression is a cheap and fast baseline, and the paper's reporting is worth copying. Every baseline is rerun on the same fixed cases, and latency is split into eager, accelerated and I/O-excluded columns on one GPU, batch size and percentile.

**Limitation stated by the authors.** The experiments use task IDs, evaluate seen tasks and focus on short-horizon prediction. Because FAR (I-JEPA-H) trails by 2.00 points on LIBERO Long (96.00% against 98.00%), they do not claim that the three mechanisms are unnecessary for all tasks, particularly long-horizon ones. Combining FAR as a fast "cerebellum" with a slow agentic "cerebrum" for high-level decisions is left as future work. [Section 4.2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Conclusion](https://arxiv.org/pdf/2612.07966v1#page=9)

**Limitation (my reading).** The results show that comparable success is reachable without the three mechanisms, not how much each one contributes. The only ablation swaps the encoder, and the baselines differ from FAR in backbone, pretraining data and training recipe at once. The paper also does not describe how the baselines receive the task. The leading gaps are small, 6 of 2,000 episodes on LIBERO and 45 of 10,000 on RoboTwin 2.0, with no seeds or variance. The released training script evaluates the EMA weights on the same fixed cases after every epoch by default, and the paper does not say which epoch it reports. On the real robot, latency does not order the results by itself. π₀.₅ is faster than FastWAM (279.76 ms against 565.04 ms) and succeeds less often at 3.0 cm/s (3/20 against 15/20), and no trial adds delay to a fixed policy. The robot latencies in Fig. 3 are close to the unaccelerated simulation values, so the 5.70 ms figure comes from a GPU benchmark and is not shown in the robot loop. [Table 4](https://arxiv.org/pdf/2612.07966v1#page=7) · [training.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/training.py)

**Proposed check.** Keep FAR's encoder, data and action transformer fixed and change one thing at a time: unfreeze the encoder, add a future-latent prediction loss, or replace the L1 head with a flow-matching head. Running these on the released fixed cases with several training seeds, and reading LIBERO Long separately, would show which mechanism accounts for the 2.00-point gap there.

### Related Papers

- [What the second network call changes in Minimal Iterative Policy](/paper/p/2512.01809/)
- [What changing video noise does to a few-step LingBot-VA policy](/paper/p/2612.17052/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** World action model(WAM)은 pretrained visual world model 위에 만든 robot policy다. 기존 WAM은 보통 세 가지 mechanism을 함께 쓴다. Robot data로 vision backbone을 fine-tuning하고, 미래의 image나 latent를 예측하며("future imagination"), action을 여러 step에 걸쳐 denoising한다. 이전 연구들은 이 중 한두 가지만 뺐고, 셋을 모두 쓰면 느리다. 저자들이 LIBERO에서 H100 1대, batch size 1, hardware acceleration 없이 잰 action chunk당 median latency는 LaWAM 232.69 ms, FasterWAM 428.86 ms다.
- **기여.** FAR(feature-to-action regression)는 세 가지를 모두 뺀다. Pretrained visual encoder는 freeze하고, 현재 RGB view와 task ID를 받아 forward pass 한 번으로 action chunk를 내는 action model만 학습한다. 주장하는 범위는 학습 때 본 task에서 다음 action chunk를 예측하는 문제로 한정된다.
- **Novelty.** 새 module이 아니라 recipe 자체가 기여다. Frozen encoder의 multi-layer feature를 visual token 256개로 만들고, blank action token H개를 붙여 task ID로 condition한 12-block transformer에 넣은 뒤, demonstration의 action에 대한 L1 loss 하나로 학습한다. Future prediction loss도, diffusion·flow loss도, robot data pretraining도 없다.
- **검증.** 저자들은 모든 baseline을 같은 initial state에서 다시 평가했다. LIBERO 2,000 episode에서 FAR (I-JEPA-H)는 98.50%, LaWAM은 98.80%였고, RoboTwin 2.0 10,000 episode에서 FAR (DINOv3-H+)는 93.00%, ImageWAM은 93.45%였다. H100 1대, batch size 1에서 acceleration 없이 I/O를 포함해 잰 chunk당 median latency는 LIBERO 기준 46.74 ms 대 232.69 ms였다. Unitree G1이 6.0 cm/s로 움직이는 conveyor에서 컵을 잡는 실험에서는 FAR (I-JEPA-H)가 20 trial 중 12번 성공했고 FastWAM과 π₀.₅는 20 trial 중 0번 성공했다.
- **한계.** 세 mechanism을 한 모델 안에서 켜고 끈 실험이 없고, seed 수와 variance를 보고하지 않으며, task를 language가 아닌 ID로 준다. 대표 수치인 5.70 ms는 H100, batch size 1, median, CUDA Graphs와 selective compilation, task condition precomputation, 외부 I/O 제외라는 조건에서의 값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

FAR는 두 부분으로 이뤄진다. Pretrained vision model은 freeze하고, action model은 robot demonstration만으로 처음부터(from scratch) 학습한다. *Action chunk*는 한 번에 예측하는 이후 H개의 action이다. Robot은 chunk의 앞부분만 실행한 뒤 새 chunk를 요청한다. [Section 3](https://arxiv.org/pdf/2612.07966v1#page=4)

**FAR가 뺀 것.** 논문의 Table 1은 WAM마다 어떤 mechanism을 쓰는지 정리한다. "Frozen vision"은 policy를 학습하는 동안 vision backbone을 update하지 않는다는 뜻이다. "No future imagination"은 학습과 inference 어디에서도 미래의 image나 latent를 예측하지 않는다는 뜻이다. "Direct action regression"은 forward pass 한 번으로 chunk를 낸다는 뜻이다. 저자들은 FAR나 NowWAM처럼 미래 observation을 예측하지 않는 모델도 넓은 의미의 WAM으로 부른다. [Table 1](https://arxiv.org/pdf/2612.07966v1#page=2)

| Method | Frozen vision | No future imagination | Direct action regression |
| --- | --- | --- | --- |
| Motus, Cosmos Policy, LingBot-VA, FastWAM, LaWAM, ImageWAM, FasterWAM | ✗ | ✗ | ✗ |
| LeWAM | ✓ | ✗ | ✗ |
| NowWAM | ✗ | ✓ | ✓ |
| FAR | ✓ | ✓ | ✓ |

**Input과 output.** Policy는 `Â_t = π_θ(I_t, c)`다. 현재 RGB observation `I_t`와 task ID `c`를 받아, 각각 `d_a`차원인 action H개의 chunk를 낸다. Language instruction, robot state, observation history, force나 touch signal은 input이 아니다. [Eq. 1](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| | LIBERO | RoboTwin 2.0 | Real robot |
| --- | --- | --- | --- |
| Robot | single arm, 모델명은 명시되지 않음 | bimanual, 모델명은 명시되지 않음 | Unitree G1, 양팔 |
| RGB view | external, wrist | head, wrist 2개 | head, wrist 2개 |
| Step당 action (`d_a`) | 7: end-effector와 gripper command | 14: absolute joint와 gripper command | 16: absolute, arm joint 14개와 gripper 2개 |
| Chunk 길이 H | 16 | 32 | 32 |
| Replanning 전에 실행하는 action 수 | 10 | 24 | 논문에 명시되지 않음 |
| 학습 demonstration 수 | 1,693 | 27,500 | 50 |
| Demonstration 출처 | benchmark training set | benchmark training set | 논문에 명시되지 않음 |
| Control rate | 논문에 명시되지 않음 | 논문에 명시되지 않음 | 논문에 명시되지 않음 |

**Component.** 첫 행만 freeze한다. 나머지 행은 모두 action model에 속하고 학습된다. [Section 3.1](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| Component | Input | Output | 학습 여부 |
| --- | --- | --- | --- |
| Vision model | 현재 RGB view | multi-layer feature | 학습 안 함, frozen |
| Feature fuser | multi-layer feature | width 1280인 visual token 256개 | 학습함 |
| Task embedder | task ID | 1280차원 embedding | 학습함 |
| Action transformer, 12 block | visual token, blank action token H개, task embedding | output token H개 | 학습함 |
| Prediction head, 가벼운 MLP | 마지막 token H개 | H × `d_a`의 normalized action | 학습함 |

**Replanning cycle 하나.** 논문 Fig. 4의 block 세 개 쌓기처럼 RoboTwin 2.0 episode 하나를 따라가 본다.

1. **Observe.** Policy는 head camera와 wrist camera 2대에서 현재 RGB frame을 읽고, 이전 step의 정보는 남기지 않는다. Input resolution은 I-JEPA-H가 224 × 224, 나머지 encoder가 256 × 256이다. *공개 code:* 세 view를 image 한 장으로 이어 붙인다. Head view를 위에, wrist view 두 개를 그 아래에 나란히 놓고, 이 image를 224 × 224로 resize한 뒤 encoder별 resize를 적용한다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [preprocessing.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/preprocessing.py)
2. **Encode.** Frozen vision model이 여러 layer의 feature를 돌려준다. 논문은 encoder 7종을 시험한다. I-JEPA-H, V-JEPA2-H(encoder만 쓰고 같은 frame 두 장을 넣는다), DINOv3-H+, DINOv3-7B, 그리고 Wan2.2 I2V, MiniMaxH3 FL2VA, FLUX.2 Klein의 VAE encoder다. 모두 general visual task로 pretraining한 모델이고, gradient는 여기까지 전달되지 않는다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)
3. **Fuse.** Feature fuser가 multi-layer feature를 width 1280인 visual token 256개로 바꾼다. *공개 code:* 학습하지 않는 고정 단계가 먼저 tap한 encoder layer마다 feature를 16 × 16 grid로 average-pooling하고, 저장된 matrix로 width 1280에 projection한 뒤, layer stack을 32개로 resample한다. 이어서 학습되는 fuser가 channel마다 따로 학습한 softmax weight로 32개 layer를 섞어 grid cell마다 token 하나를 만든다. [alignment.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/encoders/alignment.py) · [layers.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/layers.py)
4. **Task를 embed한다.** Task embedder가 task ID를 1280차원 vector로 바꾼다. Adaptive LayerNorm(AdaLN)이 모든 transformer block에서 이 vector로 token을 scale·shift하고 residual update를 gate한다. *공개 code:* ID는 LIBERO task 40개 또는 RoboTwin 2.0 task 50개의 table을 가리키는 integer index이고, evaluator가 task 이름이나 instruction 문자열로 이 ID를 찾는다. Instruction text 자체는 모델에 들어가지 않는다. [policy.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/policy.py)
5. **Chunk를 regress한다.** Zero action input을 뜻하는 blank action token 32개를 visual token 뒤에 붙인다. 12-block transformer가 이 concatenation 전체에 self-attention을 적용하고, query와 key에는 rotary position embedding을 쓴다. MLP head는 마지막 token 32개를 32 × 14의 normalized action chunk로 바꾼다. Noise input도, 두 번째 pass도 없다. *공개 code:* blank token 하나는 0으로 채운 action vector를 projection한 값에 그 step의 learned query embedding을 더한 것이다. Visual token은 visual token에만 attend하고, 각 action token은 모든 visual token과 자기 step 이하의 action token에 attend한다. Transformer는 head 20개, feedforward width 5120이다. [Eqs. 2–3](https://arxiv.org/pdf/2612.07966v1#page=4) · [model.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/model.py)
6. **실행하고 replanning한다.** Chunk를 denormalize하고 앞의 action 24개를 absolute joint·gripper command로 실행한 뒤, 새 observation으로 cycle을 다시 시작한다. Episode는 benchmark가 success를 알리거나 task별 step limit인 400–1,700 control step을 다 쓰면 끝난다. 논문은 failure detection, recovery 동작, 사람의 개입을 기술하지 않는다. *공개 code:* denormalize는 학습 action의 dimension별 standard deviation을 곱하고 mean을 더하는 방식이고, chunk에 남은 action 8개는 버린다. RoboTwin 2.0 runner는 Aloha-AgileX embodiment만 받고 joint-position command를 보낸다. Simulator는 policy가 action을 돌려준 뒤에야 진행하므로 inference 시간은 simulation success rate에 반영되지 않는다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [policy.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/policy.py) · [robotwin.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/benchmarks/robotwin.py)

LIBERO에서는 view 2개, H = 16, 실행하는 action 10개로 같은 cycle을 돈다. Step limit은 Spatial·Object·Goal이 400 control step, Long이 700 control step이며 처음의 settling step 30개는 세지 않는다. *공개 code:* LIBERO의 두 view는 resize 전에 좌우로 나란히 붙이고, gripper 값은 binarize한 뒤 simulator에 보낸다. [libero.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/benchmarks/libero.py) Real robot에서는 chunk 하나가 16차원 absolute action 32개다. Chunk당 실행하는 action 수, control rate, inference와 실행이 겹치는지는 논문에 명시되지 않았다.

**학습.** Loss는 하나뿐이다. 예측한 chunk와, 같은 step에서 시작하는 demonstration chunk 사이의 mean L1 error를 normalized action space에서 계산한다. `L_act = 1/(d_a·H) · Σ_h ‖â_(t+h) − a_(t+h)‖₁`이고 h는 0부터 H−1까지이며 batch에 대해 평균한다. Gradient는 action model만 update한다. AdamW와 weight의 exponential moving average(EMA)를 쓰고 10 epoch 학습한다. Global batch size와 peak learning rate는 LIBERO가 256과 3 × 10⁻⁵, RoboTwin 2.0이 1,024와 1 × 10⁻⁴다. 저자들이 추정한 학습 시간은 LIBERO가 A100-80GB GPU 8대로 2–4시간, RoboTwin 2.0이 A100-80GB GPU 8 × 8대로 4–10시간이다. *공개 code:* demonstration의 frame 하나(그 image와 이후 action H개)가 training sample 하나이고, action은 학습 action의 dimension별 mean과 standard deviation으로 standardize하며, episode 끝을 넘어가는 step은 loss에서 mask한다. AdamW는 weight decay 0.01에 100 step linear warmup과 cosine decay를 쓰고, gradient는 norm 1.0으로 clipping하며, 평가에는 EMA weight(decay 0.999)를 쓴다. [Section 3.2](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5) · [train.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/train.py) · [data.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/data.py)

Real robot에서는 비교한 네 모델을 각자의 RoboTwin 2.0 checkpoint에서 출발해 demonstration 50개로, 각자의 공식 training protocol에 따라 fine-tuning했다. FAR는 이때도 action model만 L1 loss로 update한다. Demonstration을 어떻게 수집했는지는 논문에 명시되지 않았다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=6)

**Deployment에서만 쓰는 acceleration.** 세 가지 최적화는 같은 weight를 실행하는 방식만 바꾼다. [Section 3.3](https://arxiv.org/pdf/2612.07966v1#page=4) · [Section 4.4](https://arxiv.org/pdf/2612.07966v1#page=8)

1. **CUDA Graphs.** Visual encoding과 action prediction을 고정된 input shape으로 한 번 capture한다. 요청마다 현재 input을 고정 buffer에 복사하고 graph를 replay해 CPU dispatch와 kernel launch overhead를 줄인다.
2. **Selective compilation.** 작은 operation들을 더 적은 수의 GPU kernel로 합친다.
3. **Task condition precomputation.** Task embedding과 그 AdaLN modulation 값을 한 번 계산해 같은 task 안에서 재사용한다.

Acceleration을 적용한 모델은 native precision을 유지하고, 요청마다 visual feature를 다시 계산하며, acceleration 전("native eager")의 output과 bitwise로 같은 action chunk를 내야 한다. *공개 code:* [FAR README](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/README.md)는 training, inference, evaluation을 다루고, acceleration을 적용한 runtime과 latency 측정 설정은 설명하지 않는다.

## 검증 결과

**Simulation protocol.** 저자들은 FAR의 모든 configuration과 baseline 15종(WAM 9종, VLA 6종)을 A100-80GB GPU에서 같은 initial state와 success 기준으로 직접 평가했다. Baseline은 각자의 공식 inference 설정을 유지했다. 예를 들어 ImageWAM은 replanning 사이에 LIBERO에서 action 12개, RoboTwin 2.0에서 16개를 실행하고, LaWAM은 8개와 36개, FasterWAM은 RoboTwin 2.0에서 28개를 실행한다. LIBERO는 Spatial·Object·Goal·Long suite의 single-arm task 40개를 고정된 initial state 50개씩 평가해 모두 2,000 episode다. RoboTwin 2.0은 bimanual task 50개를 Clean과 Random 조건에서 고정된 case 100개씩 평가해 모두 10,000 episode다. Success rate는 성공한 episode의 비율이고, 평균은 suite 4개 또는 조건 2개에 대한 평균이다. Baseline checkpoint가 공식 release인지 다시 학습한 것인지는 논문에 없고, seed 수와 variance도 보고하지 않는다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

**Latency protocol.** 다음 표의 latency는 H100-80GB GPU 1대, batch size 1에서 새 action chunk 하나를 만드는 데 걸린 CUDA-synchronized wall-clock time의 median(P50)이다. CPU에 있는 observation에서 CPU로 돌아온 action까지를 재고, I/O 처리와 task conditioning을 포함한다. 모든 method가 native precision을 유지하고 위의 hardware 최적화는 쓰지 않는다. 논문은 이를 native eager end-to-end(E2E) timing이라고 부른다. [Section 4.1](https://arxiv.org/pdf/2612.07966v1#page=5)

| Benchmark | Method | Success rate | Eager E2E P50 |
| --- | --- | --- | --- |
| LIBERO | FAR (I-JEPA-H) | **98.50%** | **46.74 ms** |
| LIBERO | LaWAM | 98.80% | 232.69 ms |
| LIBERO | FasterWAM | 98.75% | 428.86 ms |
| LIBERO | NowWAM | 98.50% | 90.35 ms |
| LIBERO | π₀.₅, VLA 중 최고 | 97.90% | 278.63 ms |
| RoboTwin 2.0 | FAR (DINOv3-H+) | **93.00%** | **59.82 ms** |
| RoboTwin 2.0 | ImageWAM | 93.45% | 314.73 ms |
| RoboTwin 2.0 | FasterWAM | 92.38% | 421.60 ms |
| RoboTwin 2.0 | LeWAM | 91.28% | 179.80 ms |
| RoboTwin 2.0 | LingBot-VLA, VLA 중 최고 | 86.71% | 750.74 ms |

FAR (I-JEPA-H)는 Spatial, Object, Goal, Long에서 99.00, 100.00, 99.00, 96.00%였다. Long에서 LaWAM과 Cosmos Policy는 둘 다 98.00%였다. FAR (DINOv3-H+)는 Clean 93.30%, Random 92.70%였다. FAR configuration 7개 중 6개는 모든 baseline보다 빨랐다. 예외는 LIBERO에서 103.67 ms인 FAR (V-JEPA2-H)로, OpenVLA-OFT(90.01 ms)와 NowWAM(90.35 ms)보다 느리다. Frozen encoder를 포함한 parameter 수는 FAR가 0.4–1 billion(DINOv3-7B를 쓰면 7 billion), baseline이 0.9–8 billion이다. [Table 2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07966v1#page=7)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**Encoder 비교.** 논문의 유일한 ablation은 frozen encoder를 바꾸는 것이다. 수치는 모두 success rate(%)다. [Table 2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Table 3](https://arxiv.org/pdf/2612.07966v1#page=7)

| Frozen encoder | Type | LIBERO 평균 | LIBERO Long | RoboTwin 2.0 평균 |
| --- | --- | --- | --- | --- |
| I-JEPA-H | JEPA | 98.50 | 96.00 | 91.51 |
| DINOv3-H+ | DINO | 97.95 | 94.60 | 93.00 |
| V-JEPA2-H | JEPA | 97.90 | 94.20 | 89.92 |
| DINOv3-7B | DINO | 96.50 | 89.20 | 92.73 |
| FLUX.2 Klein | VAE encoder | 95.65 | 90.60 | 90.75 |
| MiniMaxH3 FL2VA | VAE encoder | 94.45 | 83.20 | 86.83 |
| Wan2.2 I2V | VAE encoder | 93.15 | 79.40 | 84.55 |

LIBERO에서는 JEPA와 DINO encoder가 앞서고, 차이는 Long suite에서 가장 크다. RoboTwin 2.0에서는 FLUX.2 Klein의 VAE encoder가 V-JEPA2-H보다 높다. 이 비교는 조건이 완전히 같지는 않다. Input resolution이 다르다(I-JEPA-H는 224 × 224, 나머지는 256 × 256). *공개 code:* LIBERO에서 DINOv3-H+ configuration은 H가 16이 아니라 10이고, dropout은 encoder에 따라 0, 0.05, 0.1이다. RoboTwin 2.0 configuration은 모두 dropout 0이다. [config.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/config.py)

**Real robot.** Long-WAM을 따라 만든 platform에서 Unitree G1이 conveyor 위에서 움직이는 노란 컵을 잡아 들어 올려야 한다. Policy는 head camera와 wrist camera 2대의 RGB를 보고 arm joint 14개와 gripper 2개에 command를 보낸다. Method마다 conveyor 속도 세 가지에서 20 trial씩 실행했고, 표는 성공한 grasp의 수다. 성공한 grasp라는 것 외의 success 기준, 누가 판정했는지, trial 중 policy를 어떤 컴퓨터에서 실행했는지는 논문에 명시되지 않았다. Latency 열은 Fig. 3에서 읽은 real-robot configuration의 모델별 H100 median latency다. 이 값은 같은 모델의 acceleration 없는 simulation latency와 비슷하고, robot에서 acceleration을 적용한 runtime을 썼는지는 논문에 없다. [Table 4](https://arxiv.org/pdf/2612.07966v1#page=7) · [Fig. 3](https://arxiv.org/pdf/2612.07966v1#page=4)

| Method | 3.0 cm/s | 4.5 cm/s | 6.0 cm/s | H100 P50 latency |
| --- | --- | --- | --- | --- |
| FAR (I-JEPA-H) | 16/20 | 14/20 | **12/20** | 48.22 ms |
| FAR (DINOv3-H+) | 15/20 | 11/20 | 8/20 | 59.75 ms |
| FastWAM | 15/20 | 6/20 | 0/20 | 565.04 ms |
| π₀.₅ | 3/20 | 0/20 | 0/20 | 279.76 ms |

저자들은 속도가 오를수록 벌어지는 차이를 latency와 연결한다. 6.0 cm/s에서 inference 한 번 동안 컵이 움직이는 거리는 FAR (I-JEPA-H)가 약 0.29 cm, FAR (DINOv3-H+)가 0.36 cm, FastWAM이 3.39 cm, π₀.₅가 1.68 cm다. [Section 4.3](https://arxiv.org/pdf/2612.07966v1#page=7)

{% assign real_figure = page.figures[2] %}
{% include paper-figure.html figure=real_figure lang="ko" %}

**Acceleration 이후의 latency.** 수치는 모두 H100 1대, batch size 1에서 FAR (I-JEPA-H)의 action chunk당 P50(ms)이다. 각 열은 왼쪽 열에 한 단계를 더한 것이고, 마지막 열은 외부 preprocessing과 postprocessing까지 제외한다. [Tables 5–6](https://arxiv.org/pdf/2612.07966v1#page=8)

| Benchmark | Eager E2E | + CUDA Graphs와 compilation | + task condition precomputation | I/O 제외 |
| --- | --- | --- | --- | --- |
| LIBERO | 46.74 | 8.42 | 7.81 | **5.70** |
| RoboTwin 2.0 | 48.06 | 9.07 | 8.54 | **5.72** |

논문의 주 latency baseline은 RealtimeWAM이고, 저자들은 이를 가장 빠른 기존 WAM 중 하나로 소개한다. RealtimeWAM은 one-step action distillation과 asynchronous video-action execution에 hardware 최적화를 더한다. 여기서는 공식 acceleration pipeline과 미리 계산한 task condition을 쓰고, execution interval을 FAR와 같은 action 10개와 24개로 맞춰 H100 1대, batch size 1에서 같은 timing protocol로 쟀다. LIBERO에서 FAR (I-JEPA-H)는 E2E 7.81 ms, I/O 제외 5.70 ms에 98.50%이고, RealtimeWAM (FasterWAM)은 18.66 ms, 15.59 ms에 98.70%다. RoboTwin 2.0에서 FAR (DINOv3-H+)는 10.70 ms, 7.93 ms에 93.00%이고, RealtimeWAM (FasterWAM)은 19.41 ms, 16.87 ms에 91.33%다. 더 빠른 RealtimeWAM (FastWAM) 변형은 LIBERO에서 14.70 ms, 11.63 ms에 96.20%, RoboTwin 2.0에서 15.13 ms, 12.65 ms에 90.01%다. [Section 2.3](https://arxiv.org/pdf/2612.07966v1#page=3) · [Tables 7–8](https://arxiv.org/pdf/2612.07966v1#page=8)

## 추가 분석

FAR가 묻는 것은 범위가 정해진 문제 하나다. Task를 ID로 알려 주고 학습 때 본 task에서 다음 action chunk를 예측할 때, WAM의 어느 부분이 필요한가. 이 조건에서는 general-purpose encoder를 freeze하고 L1 loss로 chunk를 regress하는 방식이 싸고 빠른 baseline이 되며, 논문의 보고 방식도 가져올 만하다. 모든 baseline을 같은 고정 case에서 다시 실행했고, latency를 같은 GPU·batch size·percentile에서 eager, accelerated, I/O 제외 열로 나눠 적었다.

**저자가 밝힌 한계.** 실험은 task ID를 쓰고, 학습 때 본 task만 평가하며, short-horizon 예측에 초점을 둔다. LIBERO Long에서 FAR (I-JEPA-H)가 2.00%p 낮으므로(96.00% 대 98.00%) 저자들은 세 mechanism이 모든 task, 특히 long-horizon task에서 불필요하다고는 주장하지 않는다. High-level decision을 맡는 느린 agentic "cerebrum"과 빠른 "cerebellum"인 FAR를 결합하는 것은 future work로 남겼다. [Section 4.2](https://arxiv.org/pdf/2612.07966v1#page=6) · [Conclusion](https://arxiv.org/pdf/2612.07966v1#page=9)

**한계(필자의 판단).** 이 결과가 보여 주는 것은 세 mechanism 없이도 비슷한 success rate에 도달할 수 있다는 점이고, 각 mechanism의 기여가 얼마인지는 보여 주지 않는다. 유일한 ablation은 encoder를 바꾸는 것이고, baseline은 FAR와 backbone, pretraining data, training recipe가 한꺼번에 다르다. Baseline이 task를 어떤 형태로 받는지도 논문에 없다. 상위 method 간 차이는 LIBERO 2,000 episode 중 6개, RoboTwin 2.0 10,000 episode 중 45개로 작고, seed 수와 variance가 없다. 공개된 training script는 default로 매 epoch 뒤에 같은 고정 case에서 EMA weight를 평가하는데, 논문은 어느 epoch의 결과를 보고했는지 밝히지 않는다. Real robot에서는 latency만으로 결과의 순서가 정해지지 않는다. π₀.₅는 FastWAM보다 빠르지만(279.76 ms 대 565.04 ms) 3.0 cm/s에서 성공한 trial이 더 적고(3/20 대 15/20), 고정된 policy에 delay만 더한 trial도 없다. Fig. 3의 robot latency는 acceleration 없는 simulation 값과 비슷하므로, 5.70 ms는 GPU benchmark에서 나온 값이고 robot loop에서 보인 값이 아니다. [Table 4](https://arxiv.org/pdf/2612.07966v1#page=7) · [training.py](https://github.com/adobe-research/ASimpleWAM/blob/b8e56f59ed49cf2e793535f7cb925e872d516eae/FAR/far/training.py)

**확인 제안.** FAR의 encoder, data, action transformer를 고정하고 한 가지씩만 바꾼다. Encoder의 freeze를 풀거나, future latent prediction loss를 더하거나, L1 head를 flow-matching head로 바꾼다. 공개된 고정 case에서 training seed 여러 개로 실행하고 LIBERO Long을 따로 보면, 그 suite의 2.00%p 차이가 어느 mechanism에서 오는지 알 수 있다.

### 관련 논문

- [Minimal Iterative Policy에서 두 번째 호출이 바꾸는 것](/paper/p/2512.01809/)
- [LingBot-VA의 추론 단계를 줄일 때 영상 잡음이 미치는 영향](/paper/p/2612.17052/)
