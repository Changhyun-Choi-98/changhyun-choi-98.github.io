---
layout: paper-brief
nav_exclude: true
section: paper
title: "ORIGIN-0: Embracing Action-Centric Physical AI Pretraining"
description: "How far does a 1.3B robot model trained without a VLM get? ORIGIN-0 reports 78.1% on LIBERO-Plus overall and 26.4% once the instructions are perturbed."
paper_id: arxiv:2612.40796
permalink: /paper/p/2612.40796/
comment_id: paper-2612.40796
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Zikang Zhou", "Chantong Wang", "Hongxin Chen", "Liang Zhong", "Yangxin Wu", "Yiming Wan", "Bin Zhang", "Ruixiang Sun", "Yi Sun", "Kai Liang", "Ruoyu Chen", "Hua Hu", "Xingtai Gui", "Chuangrong Chen", "Jianming Li", "Hao Sun", "Haokun Wang", "Linjunhao Xiao", "Lu Zhang", "Wei Zhang", "Zhaoyuan Zou", "Zichao Guo", "Peiliang Li", "Xiaozhi Chen"]
affiliations: ["ZYT"]
venue: "arXiv preprint (cs.AI, cs.CV, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40796v1
aliases: ["ORIGIN-0", "RAW", "Representation-Action-World", "World Transformer", "WoT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40796v1
summary: "ORIGIN-0 learns a latent state, a latent action and an action prior from scratch with one action-centric objective and no pixel loss. After fine-tuning it reports 78.1% on LIBERO-Plus and a 73.69% RoboTwin 2.0 average, with 26.4% when instructions are perturbed."
summary_ko: "ORIGIN-0는 pixel loss 없이 action 중심의 objective 하나로 latent state, latent action, action prior를 처음부터 학습한다. Fine-tuning 뒤 LIBERO-Plus 78.1%, RoboTwin 2.0 평균 73.69%를 보고했고, instruction을 교란한 조건에서는 26.4%에 그쳤다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.representation-learning, topic.robot-manipulation, topic.embodied-ai, contribution.method, contribution.model, artifact.policy, artifact.encoder, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model, family.world-model, family.action-model, system.end-to-end-policy, backbone.transformer, fusion.early-fusion, fusion.cross-attention, mechanism.flow-matching, objective.inverse-dynamics, objective.forward-dynamics, learning.self-supervised-learning, learning.imitation-learning, trainstage.pretraining, traincoverage.multi-domain-training, traincoverage.multi-embodiment-training, transfer.cross-embodiment-transfer, goal.generalization, goal.robustness, repro.hyperparameters]
featured_tags: [family.world-model, objective.inverse-dynamics, objective.forward-dynamics, bench.robotwin-2-0, bench.robodojo]
conditions:
  - label: "RAW pretraining · 1.3B ORIGIN-0 trained from scratch · about 27,888 h of driving, navigation and manipulation data"
    source: "§§3–6.1, Figs. 1–2 and 7, Tables 2–5"
    tags: [methodrole.proposed-method, trainstage.pretraining, learning.self-supervised-learning, learning.imitation-learning, objective.inverse-dynamics, objective.forward-dynamics, mechanism.flow-matching, backbone.transformer, fusion.early-fusion, fusion.cross-attention, traincoverage.multi-domain-training, traincoverage.multi-embodiment-training, resourcerole.training-source, datasource.robot-demonstrations, datasource.simulation-data, datasource.real-world-data, datasource.internet-data, datasetname.droid, datasetname.open-x-embodiment, datasetname.bridgedata-v2, collectionmethod.teleoperation, annotation.action-label, annotation.pseudo-label, alignment.time-synchronized, alignment.cross-embodiment, armcount.single-arm, armcount.bimanual, frame.robot-base-frame, action.cartesian-delta, action.joint-position, action.gripper-command, execution.action-chunking]
    sensors:
      - [modality.rgb, cameraview.multi-view, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · fine-tuned on unperturbed LIBERO demonstrations · 10,030 perturbed instances, one rollout each"
    source: "§§6.2.2 and 6.3.2, Table 8"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.simulation, bench.libero, armcount.single-arm, embodiment.fixed-base-arm, scenario.tabletop, exposure.out-of-distribution, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, unseen.unseen-instruction, unseen.unseen-layout, probe.input-perturbation, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · π0.5, X-VLA, OpenWAM-α and four other VLA and WAM rows listed in the same table"
    source: "Table 8"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.pi0, modelname.pi0-fast, evalenv.simulation, bench.libero, armcount.single-arm, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 · fine-tuned on 2,450 clean demonstrations · 50 bimanual tasks, 100 trials per task in clean and random scenes"
    source: "§§6.2.2 and 6.3.2, Table 9"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, scenario.tabletop, exposure.out-of-distribution, unseen.unseen-instruction, unseen.unseen-scene, robust.visual-shift, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.language, use.policy-input, stage.training-and-inference]
  - label: "RoboTwin 2.0 · reported VLA and WAM rows from 0.9B to 8B, including π0.5, OpenWAM-α and UniWAM"
    source: "Table 9"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo · fine-tuned on RoboDojo demonstrations with extended history for memory tasks · 42 bimanual tasks, three seeds"
    source: "§§6.2.2 and 6.3.2, Table 10"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "RoboDojo · official leaderboard rows, including DM0.5, GalaxeaVLA (G0.5), π0.5, GR00T-N1.7 and OpenWAM-α"
    source: "Table 10"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.pi0, modelname.gr00t-n1-7, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Single pretrained checkpoint at 1.3M steps · no benchmark-specific post-training · end-effector and joint control on sub-sampled tasks of five benchmarks"
    source: "§6.4.1, Figs. 12–13, Table 11"
    tags: [methodrole.proposed-method, trainstage.pretraining, evalenv.simulation, bench.libero, bench.robotwin-2-0, bench.robodojo, action.cartesian-delta, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Objective ablation · four models trained from scratch · open-loop 5 s error at 50 checkpoints up to 100k steps"
    source: "§6.4.3, Fig. 17, Table 12"
    tags: [methodrole.ablation, trainstage.pretraining, probe.controlled-ablation, probe.matched-baseline, evalenv.offline-replay, protocol.open-loop-prediction, protocol.offline-evaluation, taskgen.forecasting, exposure.zero-shot, heldfrom.pretraining-holdout, metric.pose-error]
  - label: "Camera-ray ablation · RoboTwin 2.0, eight tasks with about 30 episodes each · head camera moved by up to 5 cm and 5°"
    source: "§6.4.2, Fig. 16"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, robust.calibration-drift, robust.visual-shift, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Camera-ray ablation · driving at 100k steps · PhysicalAI-AV in-domain and Argoverse 2 zero-shot"
    source: "§6.4.2, Fig. 14"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.offline-replay, protocol.open-loop-prediction, taskgen.forecasting, exposure.zero-shot, metric.pose-error]
  - label: "WOD-E2E · fine-tuned on two-step rollouts · ten 0.5 s chunks rolled out in latent space on 1,505 test segments"
    source: "§§6.2.1 and 6.3.1, Table 6, Fig. 9"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.offline-replay, protocol.open-loop-prediction, taskgen.forecasting, mechanism.autoregression, inference.multi-step, inference.deterministic, execution.open-loop, metric.task-score, metric.pose-error]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "AlpaSim · decoder-only post-training with all other modules frozen · 441 closed-loop scenes, none seen in training"
    source: "§§6.2.1 and 6.3.1, Table 7"
    tags: [methodrole.proposed-method, trainstage.post-training, adapt.head-only-tuning, adapt.frozen-backbone, evalenv.simulation, exposure.zero-shot, unseen.unseen-scene, execution.closed-loop, execution.receding-horizon, protocol.closed-loop-rollout, metric.task-score]
  - label: "Real robot · AgileX PiPER arm with a wrist fisheye camera only · three pick-and-place tasks shown without trial counts"
    source: "§6.6, Fig. 23"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, task.pick-and-place, scenario.tabletop, exposure.zero-shot, action.joint-position, action.gripper-command, execution.closed-loop, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.measured, use.policy-input, stage.inference-only]
  - label: "Real robot · Unitree Go2-W with a panoramic camera split into three views · outdoor and indoor navigation shown qualitatively"
    source: "§6.6, Fig. 22"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.quadruped, scenario.in-the-wild, exposure.zero-shot, execution.closed-loop, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, use.policy-input, stage.inference-only]
figures:
  - image: /paper/p/2612.40796/images/figure-1.png
    alt:
      en: "Three panels showing the action reconstruction, latent state prediction and latent action prediction losses with the modules each one trains."
      ko: "Action reconstruction, latent state prediction, latent action prediction 세 loss와 각 loss가 학습시키는 module을 나타낸 세 패널."
    caption:
      en: "Follow the latent action aₜ. In (a) it helps rebuild the recorded action, in (b) it conditions the next-state prediction, and in (c) it becomes the target for a predictor that sees only the current state. The stop grad labels mark targets that receive no gradient."
      ko: "Latent action aₜ를 따라가며 읽는다. (a)에서는 기록된 action의 복원을 돕고, (b)에서는 다음 state 예측의 조건이 되며, (c)에서는 현재 state만 보는 predictor의 target이 된다. stop grad 표시는 gradient를 받지 않는 target을 가리킨다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.40796v1#page=6
  - image: /paper/p/2612.40796/images/figure-7.png
    alt:
      en: "Four driving frames at 0, 0.5, 1.0 and 1.5 s above three rows that pair observation gaps of 0.5, 1.0 and 1.5 s with 5, 10 and 15 supervised action steps."
      ko: "0, 0.5, 1.0, 1.5초의 driving frame 네 장과, 0.5·1.0·1.5초 간격에 5·10·15개의 action step이 대응하는 세 행."
    caption:
      en: "Each row starts from the same frame. An arrow is one latent state prediction and each green tick is one supervised action step at 10 Hz. Lengthening the gap from 0.5 s to 1.5 s turns three five-step chunks into one 15-step chunk."
      ko: "세 행 모두 같은 frame에서 출발한다. 화살표 하나가 latent state 예측 한 번이고 초록색 눈금 하나가 10 Hz로 기록된 action step 하나다. 간격을 0.5초에서 1.5초로 늘리면 5 step짜리 chunk 세 개가 15 step짜리 하나로 바뀐다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.40796v1#page=22
  - image: /paper/p/2612.40796/images/figure-2.png
    alt:
      en: "Block diagrams of ORIGIN-0 during training and during inference, from multimodal inputs through the World Transformer to the action interface."
      ko: "여러 modality의 입력에서 World Transformer를 거쳐 action interface에 이르는 ORIGIN-0의 학습 시 구조와 inference 시 구조."
    caption:
      en: "Compare the middle rows. Training (a) derives aₜ from sₜ and sₜ₊₁ through inverse dynamics. Inference (b) has no inverse dynamics block, and the dashed arrows show the optional loop that feeds a predicted state back to the latent action predictor."
      ko: "가운데 줄을 비교한다. 학습(a)에서는 inverse dynamics가 sₜ와 sₜ₊₁에서 aₜ를 만든다. Inference(b)에는 inverse dynamics가 없고, 점선 화살표는 예측한 state를 latent action predictor로 되돌리는 선택적 반복을 나타낸다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40796v1#page=9
  - image: /paper/p/2612.40796/images/figure-9.png
    alt:
      en: "A diagram of reusing the initial latent state versus predicting each next state, beside a plot of displacement error over a 5 s horizon on 479 frames."
      ko: "처음 latent state를 반복해 쓰는 방식과 다음 state를 차례로 예측하는 방식의 도식, 그리고 frame 479개에서 5초까지의 displacement error 그래프."
    caption:
      en: "Both settings decode ten 0.5 s chunks. The dashed line reuses the initial state and ends at 8.19 m. The solid line rolls the state forward and ends at 5.27 m."
      ko: "두 방식 모두 0.5초 chunk 열 개를 decode한다. 점선은 처음 state를 반복해 쓴 경우로 8.19 m에서 끝나고, 실선은 state를 rollout한 경우로 5.27 m에서 끝난다."
    locator: "Fig. 9"
    source: https://arxiv.org/pdf/2612.40796v1#page=26
  - image: /paper/p/2612.40796/images/figure-17.png
    alt:
      en: "Four panels of open-loop error over the first 100k training steps for Full RAW and three ablated objectives on manipulation and zero-shot driving."
      ko: "Full RAW와 세 ablation의 학습 초기 100k step 동안의 open-loop 오차를 manipulation과 zero-shot driving에 대해 그린 네 패널."
    caption:
      en: "The gray curve stops action-loss gradients at the decoder inputs. It separates from the other three in every panel and does not improve on zero-shot driving. The insets enlarge steps 60k to 100k, where the remaining three curves lie close together."
      ko: "회색 곡선은 action loss의 gradient를 decoder 입력에서 끊은 경우다. 모든 패널에서 나머지 셋과 떨어져 있고 zero-shot driving에서는 나아지지 않는다. 안쪽의 작은 그래프는 60k–100k step을 확대한 것으로, 나머지 세 곡선이 서로 가깝다."
    locator: "Fig. 17"
    source: https://arxiv.org/pdf/2612.40796v1#page=35
  - image: /paper/p/2612.40796/images/figure-16.png
    alt:
      en: "A bar chart of success rates on eight RoboTwin 2.0 tasks and their average, with and without camera parameter input, under three test settings."
      ko: "RoboTwin 2.0의 여덟 task와 그 평균에서 camera parameter 입력 유무에 따른 success rate를 세 평가 조건별로 나타낸 막대그래프."
    caption:
      en: "Read the Average group on the right. Dark bars include camera rays and pale bars remove them. The pair is close in the clean setting, 64.2 against 66.7, and far apart once the head camera pose is perturbed, 56.3 against 38.3."
      ko: "오른쪽 Average 묶음을 읽는다. 짙은 막대는 camera ray를 넣은 모델, 옅은 막대는 뺀 모델이다. Clean 조건에서는 64.2와 66.7로 비슷하지만 head camera의 pose를 흔들면 56.3과 38.3으로 벌어진다."
    locator: "Fig. 16"
    source: https://arxiv.org/pdf/2612.40796v1#page=34
---

## At a Glance

- **Problem.** Robot policies usually start from a language-pretrained VLM or a video generator, so their features are shaped by word prediction or pixel synthesis before any action label arrives. Pixel-free latent world models, in the authors’ account, have required action labels and a goal-image search at test time.
- **Contribution.** ORIGIN-0 is a 1.3B-parameter model trained from scratch on about 27,888 hours of driving, navigation and manipulation data. One objective, RAW, trains its state encoder, latent dynamics and action prior together.
- **Novelty.** An inverse dynamics encoder compresses two consecutive latent states into a latent action. That latent action has to reconstruct the logged action chunk, predict the next latent state and be predictable from the current state alone.
- **Evidence.** After fine-tuning on clean, unperturbed demonstrations it reports 78.1% on 10,030 LIBERO-Plus instances and a 73.69% average over 10,000 RoboTwin 2.0 trials. In an early-training ablation, blocking action-loss gradients at the decoder inputs raised median manipulation error by 28.05%.
- **Limitation.** Under LIBERO-Plus language perturbations success is 26.4%, the lowest of the eight listed models. The objective ablation measures open-loop error only, and the real-robot results come without trial counts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What does the model learn from 1.5 seconds of driving?

{% assign intervals = page.figures[1] %}{% include paper-figure.html figure=intervals lang="en" %}

Fig. 7 of the paper shows a front-camera clip from PhysicalAI-AV, a driving dataset, with frames at 0, 0.5, 1.0 and 1.5 s. The motion of the ego vehicle is logged at 10 Hz, so each 0.5 s gap between frames contains five action steps. A training window holds 15 frames, and the three gaps drawn here are the first three of 14. Follow the first gap, from 0 s to 0.5 s. [Fig. 7](https://arxiv.org/pdf/2612.40796v1#page=22)

An observation bundles camera frames, an optional robot state and an instruction, which can be a language prompt, a navigation map or a 3D goal point. Each frame is cut into 16 × 16 pixel patches, and a patch token is the sum of four embeddings: the pixels, the viewing ray of the patch, its 2D position and the role of the camera. The ray is written in Plücker coordinates, a direction and a moment that together fix a 3D line, in the frame of the ego vehicle or the robot base. A view without calibration receives a learned placeholder instead. Language enters as cached umT5 embeddings. That text encoder is pretrained and sits outside the 1.3B parameter count. [§4.1](https://arxiv.org/pdf/2612.40796v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.40796v1#page=27)

ORIGIN-0 has no separate vision encoder. Its World Transformer (WoT) keeps 512 learned query slots per frame. In each of 12 layers the slots first read every token of the frame by cross-attention, then each slot attends causally to its own past, then the slots of one frame exchange information. Adding cameras or resolution lengthens only the cross-attention read, because self-attention always runs over the 512 slots. The temporal step uses rotary position phases computed from timestamps in seconds. A 0.5 s gap and a 1.5 s gap therefore look different to the model even though both are one position apart in the sequence. The output is a latent state sₜ of 512 tokens with width 1024. [§4.2](https://arxiv.org/pdf/2612.40796v1#page=10) · [Eq. 8](https://arxiv.org/pdf/2612.40796v1#page=11)

| Module | Reads | Returns | Parameters | Used at inference |
| --- | --- | --- | ---: | --- |
| World Transformer | Frame tokens up to time t | Latent state sₜ, 512 × 1024 | 270M | Always |
| Inverse dynamics encoder | sₜ and sₜ₊₁ with source and destination role embeddings | Latent action aₜ, 32 × 1024 | 200M | Training only |
| Forward dynamics predictor | sₜ and aₜ | Mean and scale of a Gaussian over sₜ₊₁ | 210M | Multi-chunk rollout |
| Latent action predictor | sₜ and the gap length in seconds | Mean and scale of a Gaussian over aₜ | 210M | Always |
| Action decoder | sₜ, aₜ, a noisy chunk and the time offset of each step | Steps × targets × 10 values | 430M | Always |

All five modules have 12 layers and width 1024. [Table 2](https://arxiv.org/pdf/2612.40796v1#page=10)

For the first gap, the inverse dynamics encoder reads the two latent states at 0 s and at 0.5 s. It sees neither pixels nor logged commands, and its 32 output tokens limit how much of the future state can leak through. Three losses with equal weight then use this latent action aₜ. [Eq. 5](https://arxiv.org/pdf/2612.40796v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.40796v1#page=11)

1. **Action reconstruction.** The decoder rebuilds the five logged steps from sₜ and aₜ by flow matching. It learns to recover the clean chunk from a mixture of that chunk and Gaussian noise. Each step is ten numbers: a 3D translation and a 6D rotation relative to the pose at the start of the chunk, plus one gripper slot that is masked for vehicles. Joint targets carry absolute joint angles in radians instead. Values are scaled to [−1, 1] with the 1st and 99th percentiles of each target type.
2. **Latent state prediction.** The forward dynamics predictor outputs a diagonal Gaussian for sₜ₊₁ given sₜ and aₜ. It is scored by negative log-likelihood against the encoded state at 0.5 s.
3. **Latent action prediction.** The latent action predictor, which acts as a prior, has to predict aₜ from sₜ alone.

The two prediction losses treat their targets as constants. This stop-gradient keeps a predictor from pulling its target toward its own guess, and the model uses no moving-average target network and no extra regularizer. Gradients still flow back through the inputs, into the WoT from all three losses and into the inverse dynamics encoder from the action and dynamics losses. The action loss is the only one whose target is not a latent. In this driving clip, then, the logged ego motion is the outside signal that decides what the 512 slots keep from the camera frames. The authors add that SIGReg, a regularizer used in other joint-embedding models, gave no downstream advantage over plain gradient detachment. They show no table for that remark. [§3, Practical Implementation](https://arxiv.org/pdf/2612.40796v1#page=8)

If the sampler draws a multiplier of 3, the same clip becomes one gap of 1.5 s with a single chunk of 15 steps. The action at 1.2 s is then queried 1.2 s into the long gap instead of 0.2 s into the third short gap. The decoder receives that offset in seconds for each step and the prior receives the gap length. This lets 10 Hz driving logs and faster robot logs share a batch without resampling. [§6.1](https://arxiv.org/pdf/2612.40796v1#page=22)

A clip without action labels skips the first loss and still trains the other two, because the inverse dynamics encoder supplies aₜ from frames alone. [§3](https://arxiv.org/pdf/2612.40796v1#page=8)

### What replaces the future frame at deployment?

{% assign arch = page.figures[2] %}{% include paper-figure.html figure=arch lang="en" %}

At test time the next state does not exist yet, so the inverse dynamics encoder is dropped. The mean of the prior stands in for the latent action, and the decoder integrates ten Euler steps from Gaussian noise to produce the chunk. This single-chunk mode runs three modules with 0.9B parameters. The controller executes the chunk, new frames arrive and the WoT encodes them. In RoboTwin 2.0 the model takes three camera views, proprioception, camera calibration and a language instruction, and it outputs 1 s chunks that are executed at 15 Hz. [§3, Test-Time Generation](https://arxiv.org/pdf/2612.40796v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.40796v1#page=12) · [§4.4](https://arxiv.org/pdf/2612.40796v1#page=13)

The driving benchmark WOD-E2E asks for a 5 s trajectory from one observation history. Here the forward dynamics predictor is switched on. It takes sₜ and the predicted latent action and returns the mean of the next state, which goes back into the prior. Ten rounds give ten 0.5 s chunks. They are composed into a 5 s trajectory and resampled at 4 Hz into the 20 waypoints the benchmark scores. No frame is rendered or encoded between chunks. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24)

Pretraining never practices this loop, because the forward predictor always receives the latent action inferred from the real next frame. Before the WOD-E2E test the authors therefore fine-tune on two-step rollouts in which the model feeds its own predicted latent action with probability 0.5. A second loss supervises a 5 s trajectory rolled out entirely from predicted latent actions. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24)

{% assign rollout = page.figures[3] %}{% include paper-figure.html figure=rollout lang="en" %}

Do the predicted states carry information? On 479 WOD-E2E validation frames the authors decode ten chunks in two ways, once from the rolled-out states and once from the initial state repeated ten times. The 5 s endpoint error falls from 8.19 m to 5.27 m, a 35.7% reduction. The gap between the two is 0.10 m at 1 s and 1.30 m at 3 s. [Fig. 9](https://arxiv.org/pdf/2612.40796v1#page=26) · [§6.3.1](https://arxiv.org/pdf/2612.40796v1#page=25)

This is prediction without search. [The planner that MV-JEPA uses on Push-T, which optimizes 800 candidate action sequences toward a goal-image latent](/paper/p/2612.39254/), needs a goal image and 90 optimizer iterations per plan. ORIGIN-0 replaces that search with a trained prior, so a chunk costs one pass through the encoder and the prior plus ten decoder steps. The authors leave search over latent rollouts as future work. [§3](https://arxiv.org/pdf/2612.40796v1#page=8)

### Which data and settings produced the reported model?

| Domain | Hours | Sources and labels |
| --- | ---: | --- |
| Driving | 8,741 | Driving logs 3,242 h. Internet video 5,498 h with pseudo-actions from camera trajectories reconstructed by ViPE. |
| Navigation | 1,769 | Internet and egocentric video 1,516 h, including the action-free EgoPet. Teleoperated mobile robots 47 h. VLN-CE simulation 206 h. |
| Manipulation | 17,378 | Single arm: teleoperation 946 h and simulation 1,567 h. Dual arm: teleoperation 8,776 h and simulation 6,090 h. |

The corpus contains the official training splits of LIBERO, RoboTwin (clean) and RoboDojo. The authors include them to track closed-loop performance across checkpoints. These demonstrations make up 0.82% of the mixture. Dexterous-hand recordings are reduced to wrist motion in the end-effector pose format, and the gripper slot is masked for samples that have only finger-joint annotations. No tactile or force signal appears among the input modalities. [Table 3](https://arxiv.org/pdf/2612.40796v1#page=15) · [§5.1](https://arxiv.org/pdf/2612.40796v1#page=16) · [§5.2.2](https://arxiv.org/pdf/2612.40796v1#page=17) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=31)

Each step uses 1,536 windows of 15 frames. During training the robot pose is hidden from the encoder in 90% of frames, and each auxiliary camera view is kept with probability 0.5. The latest evaluated checkpoint is at 1.34M steps. The paper does not state the compute used. [Table 4](https://arxiv.org/pdf/2612.40796v1#page=21) · [Table 5](https://arxiv.org/pdf/2612.40796v1#page=23) · [Fig. 12](https://arxiv.org/pdf/2612.40796v1#page=31)

## Evidence

### Which settings were tested, and against what?

| Environment and benchmark | Training for this test | Strongest listed comparison | ORIGIN-0 |
| --- | --- | --- | --- |
| Simulation · LIBERO-Plus · single arm · 10,030 perturbed instances, one rollout each | Fine-tuned on unperturbed LIBERO demonstrations | π0.5, 84.4% | 78.1% success, second in the table |
| Simulation · RoboTwin 2.0 · two-arm ALOHA-AgileX · 50 tasks, 100 trials per task in clean and in random scenes | Fine-tuned on 2,450 clean demonstrations | UniWAM (8B), 71.34% average | 85.76% clean, 61.62% random, 73.69% average |
| Simulation · RoboDojo · dual ARX X5 arms in Isaac Sim · 42 tasks, three seeds | Fine-tuned on RoboDojo demonstrations, with a longer history for memory tasks | DM0.5, 19.34% success and score 24.90 | 21.75% success and score 27.07 |
| Offline logs · WOD-E2E · 1,505 test segments, open-loop | Fine-tuned on two-step rollouts | DriveMA-4B, RFS 8.08 | RFS 8.22, ADE 2.56 m at 5 s |
| Simulation · AlpaSim · 441 closed-loop driving scenes of 20 s | Pretrained weights, then decoder-only tuning on driving data without AlpaSim scenes | TransFuser-K1, 78.4 | 80.5, then 85.2 |
| Real robot · PiPER arm with a wrist fisheye camera · Go2-W with a three-view panorama | No data from either platform | None | Photo sequences, no trial counts |

Sources: [Table 6](https://arxiv.org/pdf/2612.40796v1#page=25) · [Table 7](https://arxiv.org/pdf/2612.40796v1#page=26) · [Tables 8 and 9](https://arxiv.org/pdf/2612.40796v1#page=27) · [Table 10](https://arxiv.org/pdf/2612.40796v1#page=28) · [§6.6](https://arxiv.org/pdf/2612.40796v1#page=42)

RFS, the Rater Feedback Score, grades a predicted trajectory against three human-rated references. ADE is the average displacement error along the trajectory. AlpaSim scores a scene by its progress along the route unless an at-fault collision, an off-road exit or a departure from the route corridor marks it as a hard failure. The pretrained model scores 80.5 without having trained on any AlpaSim scene. Tuning only the action decoder in an action space of yaw and speed change, with every other module frozen, raises the score to 85.2. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24) · [Table 7](https://arxiv.org/pdf/2612.40796v1#page=26)

LIBERO-Plus perturbs the four standard LIBERO suites along seven dimensions. [Table 8](https://arxiv.org/pdf/2612.40796v1#page=27)

| Success (%) | Background | Camera | Language | Light | Layout | Robot | Noise | Overall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| π0.5 | 94.1 | 78.4 | 80.8 | 96.2 | 84.5 | 73.6 | 89.0 | 84.4 |
| X-VLA | 96.0 | 23.4 | 75.7 | 88.2 | 71.8 | 89.7 | 62.7 | 71.4 |
| OpenWAM-α | 87.1 | 33.8 | 88.0 | 97.0 | 77.5 | 76.1 | 39.8 | 69.2 |
| ORIGIN-0 | 94.1 | 78.0 | 26.4 | 97.4 | 81.7 | 73.2 | 96.3 | 78.1 |

ORIGIN-0 stays within 0.4 points of π0.5 under background, camera and robot-state shifts (my calculation) and leads by 7.3 points under sensor noise. Under perturbed instructions it scores 26.4%, which is 54.4 points below π0.5 (my calculation) and the lowest value in the Language column. The authors call this an expected cost of training without a pretrained VLM backbone. No experiment in the paper isolates that cause. The model does receive embeddings from a pretrained text encoder, so the weak link is how training on interaction data alone ties those embeddings to behavior (my reading).

On RoboTwin 2.0 the 73.69% average is the highest listed. ORIGIN-0 is second on clean scenes behind OpenWAM-α at 89.40% and third on random scenes behind GigaBrain-0.7 at 67.92% and UniWAM at 67.56%. Random scenes use instructions unseen in training and randomize the background, lighting, tabletop clutter and table height. The baseline rows are values reported by their own papers, and the 1.3B size leaves out the text encoder. [Table 9](https://arxiv.org/pdf/2612.40796v1#page=27)

### How much of the RoboDojo lead comes from memory tasks?

RoboDojo groups its 42 tasks into five capabilities, and the Overall column equals the unweighted mean of the five group columns (my calculation). The baseline rows come from the official leaderboard. [Table 10](https://arxiv.org/pdf/2612.40796v1#page=28)

| Success (%) | Generalization | Precision | Long-horizon | Memory | Open | Overall | Mean without Memory (my calculation) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ORIGIN-0 | 19.56 | 19.92 | 20.17 | 48.44 | 0.67 | 21.75 | 15.1 |
| DM0.5 | 10.95 | 16.75 | 19.50 | 47.44 | 2.08 | 19.34 | 12.3 |
| GalaxeaVLA (G0.5) | 12.83 | 20.42 | 32.25 | 7.33 | 1.58 | 14.88 | 16.8 |
| Xiaomi-Robotics-1 | 17.00 | 18.83 | 23.67 | 6.56 | 3.58 | 13.93 | 15.8 |
| OpenWAM-α | 14.84 | 9.25 | 25.33 | 9.11 | 1.08 | 11.92 | 12.6 |

ORIGIN-0 leads DM0.5 in four of the five groups and by 2.41 points overall. Its margin over the two VLAs in the middle rows depends on the Memory column, where both score under 8%. For memory tasks the authors feed ORIGIN-0 dense recent frames plus sparse long-term history during post-training and inference. Without that column the four-group mean is 15.1%, against 16.8% for GalaxeaVLA (G0.5) and 15.8% for Xiaomi-Robotics-1. The paper reports no RoboDojo run without the extended history, so the table cannot separate the pretrained representation from the longer context. On open-vocabulary tasks ORIGIN-0 scores 0.67%, in a column where no listed model reaches 4%. [§6.2.2](https://arxiv.org/pdf/2612.40796v1#page=25)

The authors also place the result beside the 22.48% reported for [GPT-6 Astra, a frozen language model that chooses gripper poses for a geometric planner](/paper/p/2609.24170/). The two systems differ in kind, so that pair of numbers ranks neither design. [§6.3.2](https://arxiv.org/pdf/2612.40796v1#page=28)

One pretrained checkpoint at 1.3M steps, with no benchmark-specific post-training, was also tested directly on sub-sampled tasks. Under end-effector control it reaches 96.76% on LIBERO, 73.45% on LIBERO-Plus, 81.08% on RoboTwin 2.0 clean scenes and 6.17% on RoboDojo. Because benchmark demonstrations are part of pretraining, direct evaluation here means no separate fine-tuning stage. It does not mean unseen benchmarks. [Table 11](https://arxiv.org/pdf/2612.40796v1#page=32) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=31)

### Does the action loss have to reach the encoders?

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="en" %}

The authors train four models from scratch with the same architecture, data-sampling distribution and learning-rate schedule. Each is evaluated at 50 checkpoints, one every 2,000 steps up to step 100,000. Every model decodes actions from the prior mean and rolls its latent state forward with its own dynamics over 5 s. Manipulation error is averaged over 22 validation sets. Zero-shot driving error is averaged over Argoverse 2 and a split of PhysicalAI-AV from three held-out countries. FDE is the position error at the end of the trajectory and AOE is the mean orientation error. The table gives medians over the 50 checkpoints. [§6.4.3](https://arxiv.org/pdf/2612.40796v1#page=34) · [Table 12](https://arxiv.org/pdf/2612.40796v1#page=35)

| Training objective | Manipulation ADE (cm) | Manipulation AOE (rad) | Driving ADE (m) | Driving FDE (m) |
| --- | ---: | ---: | ---: | ---: |
| Full RAW | 8.127 | 0.2278 | 6.426 | 13.403 |
| Dynamics loss cannot update the encoders | 8.260 (+1.64%) | 0.2323 (+1.99%) | 7.043 (+9.61%) | 14.824 (+10.60%) |
| End-to-end policy trained by the action loss alone | 8.259 (+1.63%) | 0.2317 (+1.73%) | 6.640 (+3.33%) | 13.639 (+1.76%) |
| Action loss cannot update the encoders | 10.406 (+28.05%) | 0.2714 (+19.16%) | 15.769 (+145.39%) | 31.062 (+131.74%) |

The last row keeps all three losses and only stops the action-loss gradient at the two decoder inputs. Manipulation error rises by 28.05% and driving error more than doubles. In Fig. 17 its driving FDE stays close to 30 m for the whole 100k steps, while the other three curves fall under 15 m. In this recipe, then, latent prediction with detached targets does not produce usable states by itself. Supervision from logged actions shapes them. [Fig. 17](https://arxiv.org/pdf/2612.40796v1#page=35)

The third row removes the inverse dynamics encoder and the prior loss, feeds the prior mean straight to the decoder and trains observation to action with the action loss alone. Its median errors are 1.63% to 3.33% above Full RAW. Full RAW has the lower manipulation ADE at 36 of 50 checkpoints and the lower driving ADE at all 50. The second row shows where the dynamics loss matters most. Blocking it from the encoders costs about 10% on zero-shot driving and under 2% on manipulation. [§6.4.3](https://arxiv.org/pdf/2612.40796v1#page=36)

This conclusion rests on a narrow base. Each variant is a single run, the window covers the first 100k of 1.34M steps and the metric is open-loop error. [Knowing Is Not Acting reports a π0.5 LoRA policy whose position error on demonstrations fell from 8.21 cm to 7.58 cm while its success on 372 shifted LIBERO-Plus starts fell from 72.04% to 62.37%](/paper/p/2612.26909/). A 1.6% margin in open-loop manipulation error over an end-to-end policy therefore does not predict closed-loop success by itself.

### Do camera rays matter when the camera moves?

{% assign rays = page.figures[5] %}{% include paper-figure.html figure=rays lang="en" %}

The ray input is tested on eight RoboTwin 2.0 tasks with about 30 episodes per task and setting. The comparison model is post-trained identically except that the ray term is replaced by the missing-calibration embedding. With the camera poses of training the two models average 64.2% with rays and 66.7% without. When the head camera is shifted by up to 5 cm and rotated by up to 5°, with identical poses for both models, they score 56.3% and 38.3%. In driving at 100k steps, removing camera parameters moves ADE on the in-domain PhysicalAI-AV set from 4.27 m to 4.52 m and on the zero-shot Argoverse 2 set from 4.04 m to 6.51 m. The rays make little difference while the camera stays where it was in training and help once it moves. [Fig. 16](https://arxiv.org/pdf/2612.40796v1#page=34) · [Fig. 14](https://arxiv.org/pdf/2612.40796v1#page=33)

On hardware the paper shows two deployments with no training data from either platform. An AgileX PiPER six-axis arm with a DAS Gripper V4 receives only a wrist fisheye image resized to 320 × 400 and outputs six absolute joint angles plus a gripper command. Fig. 23 shows one photo sequence for each of three tasks: taking a bottle out of a basket, putting a tea bag into the basket and moving a folder from a rack into the basket. A Unitree Go2-W wheeled-legged robot receives a panoramic image split into left, front and right views together with goal points and navigation maps, and its onboard controller tracks the predicted trajectory. Neither experiment reports trial counts or success rates. [§6.6](https://arxiv.org/pdf/2612.40796v1#page=42) · [Fig. 23](https://arxiv.org/pdf/2612.40796v1#page=43)

## Further Analysis

The design worth taking from this paper is its gradient routing. Targets of the two latent losses are detached, while the action loss is allowed through a 32-token latent action into both encoders. Table 12 tests that path directly, and it is the cleanest evidence in the paper. The same bottleneck lets video without action labels train the dynamics and the prior, though no experiment measures what that video contributes.

**Limitation (authors).** The paper has no limitations section. The authors attribute the 26.4% language score and the 0.67% open-vocabulary score to training without a VLM backbone. They leave planning over latent rollouts, pairing with a reasoning model and dexterous or humanoid embodiments to future work. [§6.3.2](https://arxiv.org/pdf/2612.40796v1#page=26) · [§7](https://arxiv.org/pdf/2612.40796v1#page=43)

**Limitation (my reading).** The three manipulation benchmarks contribute their training demonstrations to pretraining, and the RoboTwin 2.0 and RoboDojo baseline rows are reported or leaderboard values, so those tables do not hold data or context length fixed. Table 3 lists Argoverse 2 and WOD-E2E among the pretraining sources, while §6.4.1 says both were excluded for zero-shot evaluation. The paper does not say which corpus each checkpoint used. Training from scratch also has exceptions: prompts enter as cached embeddings from a pretrained umT5 encoder, and the data pipeline relies on pretrained models for pseudo-actions and curation. [Table 3](https://arxiv.org/pdf/2612.40796v1#page=15) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=30)

**Proposed check.** Run the four objective variants through the LIBERO-Plus and RoboTwin 2.0 closed-loop protocols at matched training steps with at least three seeds each. That would show whether the 1.6% gap in open-loop manipulation error between Full RAW and the end-to-end policy appears in success rate.

### Related Papers

- [HWM-0 takes the opposite route: it fine-tunes a VLM, predicts future video in latent space and scales human video to about 100,000 hours, with RoboDojo success rising from 5.45% to 16.48%](/paper/p/2612.24933/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Robot policy는 대개 language로 사전학습한 VLM이나 video generator에서 출발한다. 그래서 action label을 보기도 전에 단어 예측이나 pixel 합성에 맞춰진 feature를 물려받는다. 저자들의 정리에 따르면 pixel을 쓰지 않는 latent world model은 action label과 실행 시의 goal image 탐색이 필요했다.
- **기여.** ORIGIN-0는 약 27,888시간의 driving·navigation·manipulation data로 처음부터 학습한 1.3B parameter 모델이다. RAW라는 objective 하나로 state encoder, latent dynamics, action prior를 함께 학습한다.
- **Novelty.** Inverse dynamics encoder가 연속한 두 latent state를 latent action으로 압축한다. 이 latent action은 기록된 action chunk를 복원하고 다음 latent state를 예측하는 데 쓰이며, 현재 state만으로도 예측할 수 있어야 한다.
- **검증.** 교란이 없는 clean demonstration으로 fine-tuning한 뒤 LIBERO-Plus의 10,030개 instance에서 78.1%, RoboTwin 2.0의 10,000회 trial에서 평균 73.69%를 보고했다. 학습 초기의 ablation에서 action loss의 gradient를 decoder 입력에서 끊자 manipulation 오차의 중앙값이 28.05% 커졌다.
- **한계.** LIBERO-Plus의 language perturbation에서는 success rate가 26.4%로, 표에 실린 여덟 모델 중 가장 낮다. Objective ablation은 open-loop 오차만 쟀고 real-robot 결과에는 trial 수가 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 1.5초 분량의 driving 영상에서 무엇을 배우는가?

{% assign intervals = page.figures[1] %}{% include paper-figure.html figure=intervals lang="ko" %}

원문의 Fig. 7은 driving dataset인 PhysicalAI-AV의 전방 카메라 영상에서 0, 0.5, 1.0, 1.5초의 frame을 보여준다. 차량의 움직임은 10 Hz로 기록돼 있어 frame 사이의 0.5초 구간마다 action step이 다섯 개 들어 있다. 학습 window 하나는 frame 15장이고, 그림의 세 구간은 14개 구간 가운데 처음 세 개다. 여기서는 0초에서 0.5초로 넘어가는 첫 구간을 따라간다. [Fig. 7](https://arxiv.org/pdf/2612.40796v1#page=22)

Observation은 카메라 frame, 선택적으로 주어지는 robot state, 그리고 instruction으로 이루어진다. Instruction은 language prompt, navigation map, 3D goal point 중 하나다. 각 frame은 16 × 16 pixel patch로 나뉘고, patch token은 네 embedding의 합이다. 네 embedding은 각각 pixel, 그 patch의 viewing ray, 2D 위치, 카메라의 역할을 나타낸다. Ray는 방향과 moment로 3D 직선 하나를 정하는 Plücker 좌표로 쓰며, 기준 frame은 차량 또는 robot base다. Calibration이 없는 view에는 학습된 대체 embedding이 들어간다. Language는 미리 계산해 둔 umT5 embedding으로 들어온다. 이 text encoder는 사전학습된 모델이고 1.3B parameter에는 포함되지 않는다. [§4.1](https://arxiv.org/pdf/2612.40796v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.40796v1#page=27)

ORIGIN-0에는 별도의 vision encoder가 없다. World Transformer(WoT)는 frame마다 학습된 query slot 512개를 둔다. 12개 layer 각각에서 slot은 먼저 cross-attention으로 그 frame의 모든 token을 읽고, 이어 slot마다 자신의 과거에 causal attention을 적용한 뒤, 같은 frame의 slot끼리 정보를 주고받는다. 카메라 수나 해상도를 늘려도 cross-attention으로 읽는 token만 늘어난다. Self-attention은 항상 512개 slot 위에서 돌기 때문이다. 시간 방향 attention은 초 단위 timestamp로 계산한 rotary position을 쓴다. 따라서 sequence 안에서는 똑같이 한 칸 떨어져 있어도 0.5초 간격과 1.5초 간격은 모델에 다르게 보인다. 출력은 폭 1024의 token 512개로 이루어진 latent state sₜ다. [§4.2](https://arxiv.org/pdf/2612.40796v1#page=10) · [Eq. 8](https://arxiv.org/pdf/2612.40796v1#page=11)

| Module | 읽는 값 | 내보내는 값 | Parameter | Inference에서 사용 |
| --- | --- | --- | ---: | --- |
| World Transformer | 시각 t까지의 frame token | Latent state sₜ, 512 × 1024 | 270M | 항상 |
| Inverse dynamics encoder | 출발·도착 역할 embedding을 더한 sₜ와 sₜ₊₁ | Latent action aₜ, 32 × 1024 | 200M | 학습에서만 |
| Forward dynamics predictor | sₜ와 aₜ | sₜ₊₁에 대한 Gaussian의 평균과 scale | 210M | Multi-chunk rollout |
| Latent action predictor | sₜ와 초 단위의 구간 길이 | aₜ에 대한 Gaussian의 평균과 scale | 210M | 항상 |
| Action decoder | sₜ, aₜ, noise가 섞인 chunk, 각 step의 시간 offset | Step × target × 10개 값 | 430M | 항상 |

다섯 module 모두 12 layer에 폭 1024다. [Table 2](https://arxiv.org/pdf/2612.40796v1#page=10)

첫 구간에서 inverse dynamics encoder는 0초와 0.5초의 두 latent state를 읽는다. Pixel도 기록된 명령도 받지 않으며, 출력 token이 32개뿐이어서 미래 state의 정보가 새어 들어올 수 있는 양이 제한된다. 이렇게 얻은 latent action aₜ를 가중치가 같은 세 loss가 함께 쓴다. [Eq. 5](https://arxiv.org/pdf/2612.40796v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.40796v1#page=11)

1. **Action reconstruction.** Decoder는 sₜ와 aₜ를 받아 기록된 다섯 step을 flow matching으로 복원한다. Chunk에 Gaussian noise를 섞은 입력에서 원래 chunk를 되찾도록 학습하는 방식이다. Step 하나는 숫자 10개다. Chunk가 시작하는 시점의 pose를 기준으로 한 3D translation과 6D rotation, 그리고 gripper 값 하나이며 차량에서는 gripper 자리를 mask한다. Joint target이면 radian 단위의 절대 joint angle을 담는다. 값은 target 종류별 1·99 percentile로 [−1, 1] 범위에 맞춘다.
2. **Latent state prediction.** Forward dynamics predictor는 sₜ와 aₜ가 주어졌을 때 sₜ₊₁에 대한 diagonal Gaussian을 낸다. 0.5초 frame을 encode한 state에 대한 negative log-likelihood로 채점한다.
3. **Latent action prediction.** Prior 역할을 하는 latent action predictor는 sₜ만 보고 aₜ를 예측해야 한다.

두 예측 loss는 target을 상수로 취급한다. 이 stop-gradient 덕분에 predictor가 target을 자기 예측 쪽으로 끌어당기지 못하며, moving average로 갱신하는 target network도 추가 regularizer도 쓰지 않는다. Gradient는 입력 쪽으로는 그대로 흐른다. 세 loss 모두 WoT까지, action loss와 dynamics loss는 inverse dynamics encoder까지 gradient를 보낸다. 그중 target이 latent가 아닌 것은 action loss뿐이다. 이 driving 영상에서는 기록된 차량의 움직임이 512개 slot이 카메라 frame에서 무엇을 남길지를 정하는 바깥 신호인 셈이다. 저자들은 다른 joint-embedding 모델이 쓰는 regularizer인 SIGReg가 단순한 gradient 차단보다 downstream 성능에서 나은 점이 없었다고 덧붙였다. 이 언급을 뒷받침하는 표는 없다. [§3, Practical Implementation](https://arxiv.org/pdf/2612.40796v1#page=8)

Sampler가 배수 3을 뽑으면 같은 영상은 1.5초짜리 구간 하나가 되고 chunk도 15 step짜리 하나가 된다. 이때 1.2초 시점의 action은 셋째 짧은 구간의 0.2초 지점이 아니라 긴 구간의 1.2초 지점으로 조회된다. Decoder는 step마다 이 offset을 초 단위로 받고 prior는 구간의 길이를 받는다. 그래서 10 Hz의 driving log와 더 빠른 robot log를 다시 sampling하지 않고 한 batch에 섞을 수 있다. [§6.1](https://arxiv.org/pdf/2612.40796v1#page=22)

Action label이 없는 영상은 첫째 loss를 건너뛰고 나머지 둘은 그대로 학습한다. Inverse dynamics encoder가 frame만으로 aₜ를 만들어 주기 때문이다. [§3](https://arxiv.org/pdf/2612.40796v1#page=8)

### 실행할 때는 무엇이 미래 frame을 대신하는가?

{% assign arch = page.figures[2] %}{% include paper-figure.html figure=arch lang="ko" %}

실행 시점에는 다음 state가 아직 없으므로 inverse dynamics encoder를 쓰지 않는다. Prior의 평균이 latent action을 대신하고, decoder는 Gaussian noise에서 출발해 Euler step 10번으로 action chunk를 만든다. 이 single-chunk 방식은 module 세 개, 0.9B parameter만 쓴다. 제어기가 chunk를 실행하면 새 frame이 들어오고 WoT가 다시 encode한다. RoboTwin 2.0에서는 카메라 view 세 개, proprioception, camera calibration, language instruction을 받아 1초 길이의 chunk를 내고 15 Hz로 실행한다. [§3, Test-Time Generation](https://arxiv.org/pdf/2612.40796v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.40796v1#page=12) · [§4.4](https://arxiv.org/pdf/2612.40796v1#page=13)

Driving benchmark인 WOD-E2E는 observation history 하나에서 5초 trajectory를 요구한다. 이때는 forward dynamics predictor를 켠다. Predictor는 sₜ와 예측한 latent action을 받아 다음 state의 평균을 내고, 이 값이 다시 prior로 들어간다. 이를 열 번 반복하면 0.5초 chunk 열 개가 나온다. 이들을 이어 5초 trajectory를 만들고 4 Hz로 다시 sampling해 benchmark가 채점하는 waypoint 20개를 얻는다. Chunk 사이에 frame을 생성하거나 encode하는 일은 없다. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24)

Pretraining에서는 이 반복을 연습하지 않는다. Forward predictor가 항상 실제 다음 frame에서 추론한 latent action을 받기 때문이다. 그래서 저자들은 WOD-E2E 평가에 앞서 two-step rollout으로 fine-tuning하며, 이때 모델은 0.5의 확률로 자신이 예측한 latent action을 넣는다. 예측한 latent action만으로 굴린 5초 trajectory에도 별도의 loss를 준다. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24)

{% assign rollout = page.figures[3] %}{% include paper-figure.html figure=rollout lang="ko" %}

예측한 state에 실제로 정보가 담겨 있을까? 저자들은 WOD-E2E의 validation frame 479개에서 chunk 열 개를 두 가지 방식으로 decode했다. 한 번은 rollout한 state를 쓰고, 한 번은 처음 state를 열 번 반복해 쓴다. 5초 시점의 endpoint error는 8.19 m에서 5.27 m로 35.7% 줄었다. 두 방식의 차이는 1초에서 0.10 m, 3초에서 1.30 m다. [Fig. 9](https://arxiv.org/pdf/2612.40796v1#page=26) · [§6.3.1](https://arxiv.org/pdf/2612.40796v1#page=25)

이 과정에는 탐색이 없다. [Push-T에서 goal image의 latent를 향해 action sequence 후보 800개를 최적화하는 MV-JEPA의 planner](/paper/p/2612.39254/)는 goal image가 필요하고 plan마다 optimizer를 90회 반복한다. ORIGIN-0는 이 탐색을 학습된 prior로 바꿨다. Chunk 하나를 만들 때 encoder와 prior를 한 번 통과하고 decoder step을 10번 밟으면 된다. Latent rollout 위에서의 탐색은 저자들이 향후 과제로 남겼다. [§3](https://arxiv.org/pdf/2612.40796v1#page=8)

### 어떤 data와 설정으로 학습했는가?

| 영역 | 시간(h) | 출처와 label |
| --- | ---: | --- |
| Driving | 8,741 | Driving log 3,242 h. Internet video 5,498 h에는 ViPE로 복원한 카메라 trajectory에서 만든 pseudo-action을 붙였다. |
| Navigation | 1,769 | Internet·egocentric video 1,516 h이며 action이 없는 EgoPet이 포함된다. Teleoperation으로 모은 mobile robot data 47 h. VLN-CE simulation 206 h. |
| Manipulation | 17,378 | Single arm은 teleoperation 946 h와 simulation 1,567 h. Dual arm은 teleoperation 8,776 h와 simulation 6,090 h. |

이 corpus에는 LIBERO, RoboTwin(clean), RoboDojo의 공식 training split이 들어 있다. 저자들은 checkpoint별 closed-loop 성능을 추적하려고 넣었다고 설명한다. 이 demonstration은 전체 mixture의 0.82%를 차지한다. Dexterous hand 기록은 손목의 움직임만 end-effector pose 형식으로 옮기고, finger joint 값만 있는 sample에서는 gripper 자리를 mask한다. 입력 modality에 tactile이나 force 신호는 없다. [Table 3](https://arxiv.org/pdf/2612.40796v1#page=15) · [§5.1](https://arxiv.org/pdf/2612.40796v1#page=16) · [§5.2.2](https://arxiv.org/pdf/2612.40796v1#page=17) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=31)

Step마다 frame 15장짜리 window 1,536개를 쓴다. 학습 중에는 frame의 90%에서 robot pose를 encoder에 주지 않고, 보조 카메라 view는 각각 0.5의 확률로 남긴다. 평가한 마지막 checkpoint는 1.34M step이다. 학습에 쓴 연산 자원은 논문에 나와 있지 않다. [Table 4](https://arxiv.org/pdf/2612.40796v1#page=21) · [Table 5](https://arxiv.org/pdf/2612.40796v1#page=23) · [Fig. 12](https://arxiv.org/pdf/2612.40796v1#page=31)

## 검증 결과

### 어떤 조건에서 무엇과 비교했는가?

| 환경과 benchmark | 이 평가를 위한 학습 | 표에서 가장 강한 비교 대상 | ORIGIN-0 |
| --- | --- | --- | --- |
| Simulation · LIBERO-Plus · single arm · 교란된 instance 10,030개, 각 1회 rollout | 교란하지 않은 LIBERO demonstration으로 fine-tuning | π0.5, 84.4% | Success rate 78.1%, 표에서 둘째 |
| Simulation · RoboTwin 2.0 · 두 팔 ALOHA-AgileX · 50개 task, clean과 random scene에서 task당 100회 | Clean demonstration 2,450개로 fine-tuning | UniWAM(8B), 평균 71.34% | Clean 85.76%, random 61.62%, 평균 73.69% |
| Simulation · RoboDojo · Isaac Sim의 dual ARX X5 arm · 42개 task, seed 세 개 | RoboDojo demonstration으로 fine-tuning, memory task에는 더 긴 history 사용 | DM0.5, success rate 19.34%와 score 24.90 | Success rate 21.75%와 score 27.07 |
| Offline log · WOD-E2E · test segment 1,505개, open-loop | Two-step rollout으로 fine-tuning | DriveMA-4B, RFS 8.08 | RFS 8.22, 5초 ADE 2.56 m |
| Simulation · AlpaSim · 20초 길이의 closed-loop driving scene 441개 | Pretraining weight, 이후 AlpaSim scene이 없는 driving data로 decoder만 tuning | TransFuser-K1, 78.4 | 80.5, 이후 85.2 |
| Real robot · wrist fisheye camera를 단 PiPER arm · 세 view의 panorama를 쓰는 Go2-W | 두 platform의 data 없음 | 없음 | 사진 sequence만 제시, trial 수 없음 |

출처: [Table 6](https://arxiv.org/pdf/2612.40796v1#page=25) · [Table 7](https://arxiv.org/pdf/2612.40796v1#page=26) · [Table 8과 9](https://arxiv.org/pdf/2612.40796v1#page=27) · [Table 10](https://arxiv.org/pdf/2612.40796v1#page=28) · [§6.6](https://arxiv.org/pdf/2612.40796v1#page=42)

RFS(Rater Feedback Score)는 예측한 trajectory를 사람이 평가한 기준 trajectory 세 개와 비교해 매기는 점수다. ADE는 trajectory 전체의 평균 위치 오차다. AlpaSim은 차량 책임의 충돌, 도로 이탈, 경로 corridor 이탈이 생긴 scene을 hard failure로 표시하고, 그 밖의 scene에는 경로를 따라 진행한 비율을 점수로 준다. Pretraining만 거친 모델은 AlpaSim scene을 한 번도 학습하지 않고 80.5점을 받았다. 다른 module을 모두 고정하고 action decoder만 yaw와 속도 변화량으로 이루어진 action space에서 tuning하자 85.2점이 됐다. [§6.2.1](https://arxiv.org/pdf/2612.40796v1#page=24) · [Table 7](https://arxiv.org/pdf/2612.40796v1#page=26)

LIBERO-Plus는 LIBERO의 네 표준 suite를 일곱 가지 차원으로 교란한다. [Table 8](https://arxiv.org/pdf/2612.40796v1#page=27)

| Success rate (%) | Background | Camera | Language | Light | Layout | Robot | Noise | Overall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| π0.5 | 94.1 | 78.4 | 80.8 | 96.2 | 84.5 | 73.6 | 89.0 | 84.4 |
| X-VLA | 96.0 | 23.4 | 75.7 | 88.2 | 71.8 | 89.7 | 62.7 | 71.4 |
| OpenWAM-α | 87.1 | 33.8 | 88.0 | 97.0 | 77.5 | 76.1 | 39.8 | 69.2 |
| ORIGIN-0 | 94.1 | 78.0 | 26.4 | 97.4 | 81.7 | 73.2 | 96.3 | 78.1 |

ORIGIN-0는 background, camera, robot state 교란에서 π0.5와 0.4%p 이내이고(필자의 계산) sensor noise에서는 7.3%p 앞선다. Instruction을 교란하면 26.4%로, π0.5보다 54.4%p 낮고(필자의 계산) Language 열에서 가장 낮다. 저자들은 이를 사전학습된 VLM backbone 없이 학습한 데 따른 예상된 대가라고 설명한다. 이 원인을 따로 떼어 확인한 실험은 논문에 없다. 모델은 사전학습된 text encoder의 embedding을 받는다. 그러므로 약한 고리는 상호작용 data만으로 그 embedding을 행동에 연결하는 부분이라고 본다(필자의 판단).

RoboTwin 2.0의 평균 73.69%는 표에서 가장 높다. Clean scene에서는 89.40%인 OpenWAM-α에 이어 둘째이고, random scene에서는 67.92%인 GigaBrain-0.7과 67.56%인 UniWAM에 이어 셋째다. Random scene은 학습에 없던 instruction을 쓰고 배경, 조명, 탁자 위에 흩어 놓은 물체, 탁자 높이를 무작위로 바꾼다. 표의 baseline 행은 각 논문이 보고한 값이고, 1.3B라는 크기에는 text encoder가 빠져 있다. [Table 9](https://arxiv.org/pdf/2612.40796v1#page=27)

### RoboDojo의 우위에서 memory task가 차지하는 몫은?

RoboDojo는 42개 task를 다섯 능력 그룹으로 나누며, Overall 열은 다섯 그룹 열의 단순 평균과 같다(필자의 계산). Baseline 행은 공식 leaderboard에서 가져온 값이다. [Table 10](https://arxiv.org/pdf/2612.40796v1#page=28)

| Success rate (%) | Generalization | Precision | Long-horizon | Memory | Open | Overall | Memory를 뺀 평균(필자의 계산) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ORIGIN-0 | 19.56 | 19.92 | 20.17 | 48.44 | 0.67 | 21.75 | 15.1 |
| DM0.5 | 10.95 | 16.75 | 19.50 | 47.44 | 2.08 | 19.34 | 12.3 |
| GalaxeaVLA (G0.5) | 12.83 | 20.42 | 32.25 | 7.33 | 1.58 | 14.88 | 16.8 |
| Xiaomi-Robotics-1 | 17.00 | 18.83 | 23.67 | 6.56 | 3.58 | 13.93 | 15.8 |
| OpenWAM-α | 14.84 | 9.25 | 25.33 | 9.11 | 1.08 | 11.92 | 12.6 |

ORIGIN-0는 다섯 그룹 중 네 그룹에서 DM0.5를 앞서고 Overall에서는 2.41%p 앞선다. 가운데 두 행의 VLA에 대한 우위는 Memory 열에 달려 있다. 두 모델 모두 이 열에서 8%를 넘지 못한다. Memory task에서 저자들은 post-training과 inference 모두에서 촘촘한 최근 frame과 듬성듬성한 장기 history를 ORIGIN-0에 함께 넣었다. 이 열을 빼면 네 그룹의 평균은 15.1%이고, GalaxeaVLA (G0.5)는 16.8%, Xiaomi-Robotics-1은 15.8%다. 논문에는 긴 history를 쓰지 않은 RoboDojo 결과가 없어서, 이 표로는 pretraining으로 얻은 representation의 효과와 더 긴 context의 효과를 나눌 수 없다. Open-vocabulary task에서 ORIGIN-0는 0.67%이며, 이 열에서는 어떤 모델도 4%에 이르지 못한다. [§6.2.2](https://arxiv.org/pdf/2612.40796v1#page=25)

저자들은 이 결과를 [고정한 language model이 gripper pose를 골라 geometric planner에 넘기는 GPT-6 Astra](/paper/p/2609.24170/)의 22.48%와도 나란히 놓았다. 두 시스템은 종류가 달라서 이 두 숫자로 어느 설계가 낫다고 말할 수는 없다. [§6.3.2](https://arxiv.org/pdf/2612.40796v1#page=28)

Benchmark별 post-training 없이 1.3M step의 pretraining checkpoint 하나를 일부 task에서 바로 평가한 결과도 있다. End-effector 제어에서는 LIBERO 96.76%, LIBERO-Plus 73.45%, RoboTwin 2.0 clean scene 81.08%, RoboDojo 6.17%다. Benchmark의 demonstration이 pretraining에 들어 있으므로, 여기서 바로 평가했다는 말은 별도의 fine-tuning 단계가 없었다는 뜻이다. 처음 보는 benchmark라는 뜻은 아니다. [Table 11](https://arxiv.org/pdf/2612.40796v1#page=32) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=31)

### Action loss가 encoder까지 닿아야 하는가?

{% assign ablation = page.figures[4] %}{% include paper-figure.html figure=ablation lang="ko" %}

저자들은 architecture, data sampling 분포, learning rate schedule이 같은 네 모델을 처음부터 학습했다. 각 모델을 2,000 step마다, 100,000 step까지 checkpoint 50개에서 평가했다. 모든 모델은 prior의 평균에서 action을 decode하고 자신의 dynamics로 latent state를 5초 동안 굴린다. Manipulation 오차는 validation set 22개의 평균이다. Zero-shot driving 오차는 Argoverse 2와, PhysicalAI-AV에서 세 나라를 통째로 뺀 split의 평균이다. FDE는 trajectory 끝점의 위치 오차, AOE는 평균 방향 오차다. 표의 값은 checkpoint 50개의 중앙값이다. [§6.4.3](https://arxiv.org/pdf/2612.40796v1#page=34) · [Table 12](https://arxiv.org/pdf/2612.40796v1#page=35)

| 학습 objective | Manipulation ADE (cm) | Manipulation AOE (rad) | Driving ADE (m) | Driving FDE (m) |
| --- | ---: | ---: | ---: | ---: |
| Full RAW | 8.127 | 0.2278 | 6.426 | 13.403 |
| Dynamics loss가 encoder를 갱신하지 못함 | 8.260 (+1.64%) | 0.2323 (+1.99%) | 7.043 (+9.61%) | 14.824 (+10.60%) |
| Action loss만으로 학습한 end-to-end policy | 8.259 (+1.63%) | 0.2317 (+1.73%) | 6.640 (+3.33%) | 13.639 (+1.76%) |
| Action loss가 encoder를 갱신하지 못함 | 10.406 (+28.05%) | 0.2714 (+19.16%) | 15.769 (+145.39%) | 31.062 (+131.74%) |

마지막 행은 세 loss를 모두 유지하고 action loss의 gradient만 decoder의 두 입력에서 끊는다. Manipulation 오차는 28.05% 커지고 driving 오차는 두 배를 넘는다. Fig. 17에서 이 모델의 driving FDE는 100k step 내내 30 m 근처에 머물고, 나머지 세 곡선은 15 m 아래로 내려간다. 즉 이 학습법에서 target을 끊은 latent prediction만으로는 쓸 만한 state가 만들어지지 않는다. State를 빚는 것은 기록된 action에서 오는 supervision이다. [Fig. 17](https://arxiv.org/pdf/2612.40796v1#page=35)

셋째 행은 inverse dynamics encoder와 prior loss를 없애고 prior의 평균을 decoder에 바로 넣어, action loss만으로 observation에서 action까지를 학습한다. 이 모델의 중앙값 오차는 Full RAW보다 1.63%에서 3.33% 크다. Full RAW는 checkpoint 50개 중 36개에서 manipulation ADE가 더 낮고, driving ADE는 50개 모두에서 더 낮다. 둘째 행은 dynamics loss가 어디에서 가장 중요한지 보여준다. 이 loss가 encoder에 닿지 못하게 하면 zero-shot driving에서는 약 10%, manipulation에서는 2% 미만의 손해가 난다. [§6.4.3](https://arxiv.org/pdf/2612.40796v1#page=36)

이 결론이 딛고 선 근거는 좁다. 각 변형은 한 번씩만 학습했고, 구간은 1.34M step 중 처음 100k step이며, 지표는 open-loop 오차다. [Knowing Is Not Acting에서는 π0.5 LoRA policy의 demonstration 위치 오차가 8.21 cm에서 7.58 cm로 줄었는데도 시작 자세를 바꾼 LIBERO-Plus 372회의 success rate는 72.04%에서 62.37%로 떨어졌다](/paper/p/2612.26909/). 따라서 end-to-end policy와의 open-loop manipulation 오차 차이 1.6%만으로는 closed-loop success rate를 예측할 수 없다.

### 카메라가 움직이면 camera ray가 도움이 되는가?

{% assign rays = page.figures[5] %}{% include paper-figure.html figure=rays lang="ko" %}

Ray 입력은 RoboTwin 2.0의 여덟 task에서 task와 조건마다 약 30 episode로 시험했다. 비교 모델은 ray 항을 calibration이 없을 때 쓰는 embedding으로 바꾼 점만 빼고 똑같이 post-training했다. 카메라 pose가 학습 때와 같으면 두 모델의 평균은 ray가 있을 때 64.2%, 없을 때 66.7%다. Head camera를 최대 5 cm 옮기고 최대 5° 돌리되 두 모델에 같은 pose를 주면 56.3%와 38.3%가 된다. Driving에서는 100k step 시점에 camera parameter를 빼자 학습 분포 안의 PhysicalAI-AV에서 ADE가 4.27 m에서 4.52 m로, zero-shot인 Argoverse 2에서 4.04 m에서 6.51 m로 변했다. 카메라가 학습 때의 자리에 있으면 ray의 유무는 별 차이를 만들지 않고, 카메라가 움직이면 도움이 된다. [Fig. 16](https://arxiv.org/pdf/2612.40796v1#page=34) · [Fig. 14](https://arxiv.org/pdf/2612.40796v1#page=33)

실물에서는 두 platform 모두 해당 platform의 학습 data 없이 배치한 사례를 보여준다. DAS Gripper V4를 단 AgileX PiPER 6축 arm은 320 × 400으로 줄인 wrist fisheye 영상만 받고, 절대 joint angle 여섯 개와 gripper 명령 하나를 낸다. Fig. 23은 세 task마다 사진 sequence 하나씩을 싣는다. 바구니에서 병 꺼내기, 바구니에 티백 넣기, 서류꽂이의 폴더를 바구니로 옮기기다. 바퀴 달린 사족 로봇 Unitree Go2-W는 panorama 영상을 왼쪽·정면·오른쪽 view로 나눈 입력과 goal point, navigation map을 받고, 탑재된 제어기가 예측된 trajectory를 따라간다. 두 실험 모두 trial 수와 success rate를 보고하지 않는다. [§6.6](https://arxiv.org/pdf/2612.40796v1#page=42) · [Fig. 23](https://arxiv.org/pdf/2612.40796v1#page=43)

## 추가 분석

이 논문에서 가져갈 설계는 gradient가 흐르는 경로다. 두 latent loss의 target은 끊고, action loss는 token 32개짜리 latent action을 거쳐 두 encoder까지 흐르게 둔다. Table 12는 이 경로를 직접 시험하며 논문에서 가장 깔끔한 근거다. 같은 bottleneck 덕분에 action label이 없는 video로도 dynamics와 prior를 학습할 수 있지만, 그 video가 얼마나 기여하는지를 잰 실험은 없다.

**한계(저자).** 논문에 한계를 다룬 절은 없다. 저자들은 language 점수 26.4%와 open-vocabulary 점수 0.67%를 VLM backbone 없이 학습한 탓으로 돌린다. Latent rollout 위에서의 planning, 추론 모델과의 결합, dexterous hand와 humanoid로의 확장은 향후 과제로 남겼다. [§6.3.2](https://arxiv.org/pdf/2612.40796v1#page=26) · [§7](https://arxiv.org/pdf/2612.40796v1#page=43)

**한계(필자의 판단).** 세 manipulation benchmark의 training demonstration이 pretraining에 들어 있고, RoboTwin 2.0과 RoboDojo의 baseline 행은 보고값이나 leaderboard 값이다. 따라서 이 표들은 data나 context 길이를 맞춘 비교가 아니다. Table 3은 Argoverse 2와 WOD-E2E를 pretraining 출처로 적었는데, §6.4.1은 zero-shot 평가를 위해 둘을 뺐다고 한다. 각 checkpoint가 어느 corpus로 학습됐는지는 논문에 없다. 처음부터 학습했다는 말에도 예외가 있다. Prompt는 사전학습된 umT5 encoder로 미리 계산한 embedding으로 들어가고, data pipeline은 pseudo-action 생성과 선별에 사전학습된 모델을 쓴다. [Table 3](https://arxiv.org/pdf/2612.40796v1#page=15) · [§6.4.1](https://arxiv.org/pdf/2612.40796v1#page=30)

**확인 제안.** 네 objective 변형을 같은 학습 step에서 LIBERO-Plus와 RoboTwin 2.0의 closed-loop 절차로 평가하되 변형마다 seed를 세 개 이상 둔다. 그러면 Full RAW와 end-to-end policy 사이의 open-loop manipulation 오차 차이 1.6%가 success rate에도 나타나는지 알 수 있다.

### 관련 논문

- [반대 방향을 택한 HWM-0: VLM을 fine-tuning하고 미래 video를 latent space에서 예측하며 사람 영상을 약 100,000시간까지 늘리자 RoboDojo success rate가 5.45%에서 16.48%로 올랐다](/paper/p/2612.24933/)
