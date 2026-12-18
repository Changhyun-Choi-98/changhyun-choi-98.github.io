---
layout: paper-brief
nav_exclude: true
section: paper
title: "AM-TEC: Action-Relevant Multimodal Token Routing via Expert Choice in Vision-Language-Action Models"
description: "AM-TEC uses future prediction to route selected visual and tactile tokens through an extra expert. A humanoid completed 50 of 80 real trials versus 30 with dense fusion."
paper_id: arxiv:2612.07450
permalink: /paper/p/2612.07450/
comment_id: paper-2612.07450
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Shichao Fan, Kun Wu, Zhuo Zhou, Wenxi Huang, Ensong Liu, Xinhua Wang, Chengshi Shi, Hongxi Yan, Yifei Li, Xiang Cheng, Zhengping Che, Qingjie Liu, Min Wan]
affiliations: ["School of Mechanical Engineering and Automation, Beihang University", "State Key Laboratory of Virtual Reality Technology and Systems, SCSE, Beihang University", Beijing Innovation Center of Humanoid Robotics, Peking University]
venue: "AAAI 2027 (accepted according to the arXiv comment; the v1 PDF carries no acceptance notice)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07450v1
aliases: [AM-TEC, ECTR, Expert-Choice Token Router, TMSG, Temporal Motion-Saliency Guidance, CALVIN, TianGong 3.0, BrainCo]
resource_links: []
summary: "AM-TEC splits each of π₀.₅'s 18 PaliGemma FFNs into an always-on Shared Expert and a Routed Expert that also processes the top 25% of visual and tactile tokens, with a training-only future-prediction signal guiding the choice. With one training seed it raised the UniVTAC average with optical tactile input from 47.4% to 57.4% (8 tasks × 100 rollouts) and a real humanoid's average with fingertip touch from 30/80 to 50/80 over dense token fusion."
summary_ko: "AM-TEC는 π₀.₅의 PaliGemma FFN 18개를 각각 항상 켜진 Shared Expert와, visual·tactile token 중 상위 25%만 추가로 처리하는 Routed Expert로 나누고, 학습 때만 쓰는 미래 예측 신호로 이 선택을 유도한다. Training seed 하나로 optical tactile input을 쓴 UniVTAC 평균을 dense token fusion 대비 47.4%에서 57.4%(8개 task × 100 rollout)로, fingertip touch를 쓴 실제 humanoid 평균을 30/80에서 50/80으로 올렸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.dexterous-manipulation, contribution.method, artifact.policy, goal.success-improvement, learning.imitation-learning, modality.rgb, modality.language, modality.proprioception]
featured_tags: [lineage.pi0-5-based, backbone.mixture-of-experts, topic.tactile-sensing, bench.univtac, embodiment.humanoid]
conditions:
  - label: "AM-TEC training · π₀.₅ with all 18 PaliGemma FFNs upcycled to Shared + Routed Experts · ECTR c = 0.25 · TMSG on layers 9–17"
    source: "Sections 3.3–3.6 and Tables 4–6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.post-training, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, backbone.mixture-of-experts, backbone.transformer, role.router, fusion.token-injection, learning.imitation-learning, learning.self-supervised-learning, execution.action-chunking, modality.rgb, modality.language, modality.proprioception, cameraview.multi-view, repro.hyperparameters, repro.seeds]
  - label: "CALVIN ABC→D simulation · static and wrist RGB, no touch · 1,000 five-task chains in unseen environment D · AM-TEC Avg. Len. 4.61"
    source: "Table 1 and Section 4.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, ablation.vision-only, cameraview.multi-view, cameraview.external-camera, cameraview.wrist-camera, scenario.long-horizon, exposure.held-out, unseen.unseen-scene, datasource.simulation-data, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, bench.calvin]
  - label: "CALVIN ABC→D · dense π₀.₅ post-trained with the same recipe · Avg. Len. 4.31"
    source: "Table 1"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.post-training, evalenv.simulation, ablation.vision-only, protocol.closed-loop-rollout, metric.success-rate, bench.calvin]
  - label: "CALVIN ABC→D · FFN routing variants · MoD-style 2.552/3.922, Top-2 token choice 4.368, compute-matched random-k 4.389 vs ECTR 4.540"
    source: "Table 3"
    tags: [methodrole.ablation, evalenv.simulation, backbone.mixture-of-experts, ablation.compute-matched, probe.controlled-ablation, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, bench.calvin]
  - label: "CALVIN ABC→D · capacity c from 0.1 to 1 and TMSG depth from 3 to 18 layers · best at c = 0.25 and the last 9 layers"
    source: "Fig. 5"
    tags: [methodrole.ablation, evalenv.simulation, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, bench.calvin]
  - label: "UniVTAC simulation · third-person and wrist RGB plus two gripper optical tactile sensors · eight tasks × 100 rollouts · AM-TEC 57.4%"
    source: "Table 2 and Appendix A.3"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, bench.univtac, eef.parallel-gripper, cameraview.external-camera, cameraview.wrist-camera, cameraview.multi-view, fusion.token-injection, family.tactile-encoder, ablation.with-touch, task.insertion, task.grasping, task.pick-and-place, datasource.simulation-data, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &sim_touch
      - [modality.touch, sensor.optical-tactile, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC simulation · vision only · AM-TEC 45.5%"
    source: "Table 2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, bench.univtac, ablation.vision-only, ablation.without-touch, protocol.closed-loop-rollout, metric.success-rate]
  - label: "UniVTAC simulation · π₀.₅ + tactile* with Tactile-VLA-style token fusion and the same ResNet-18 encoder · 47.4%"
    source: "Table 2 and Section 4.2"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.post-training, fusion.token-injection, evalenv.simulation, bench.univtac, ablation.with-touch, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *sim_touch
  - label: "UniVTAC simulation · π₀.₅ vision only · 38.5%"
    source: "Table 2"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.post-training, evalenv.simulation, bench.univtac, ablation.vision-only, ablation.without-touch, protocol.closed-loop-rollout, metric.success-rate]
  - label: "UniVTAC simulation · ACT + tactile 48.0%, VITaL 40.5%, ACT vision only 30.9%"
    source: "Table 2"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, bench.univtac, ablation.with-touch, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *sim_touch
  - label: "UniVTAC simulation with touch · Top-2 token choice 49.1%, compute-matched random-k 48.6%, AM-TEC without TMSG 54.3%"
    source: "Table 8 and Section 4.3"
    tags: [methodrole.ablation, evalenv.simulation, bench.univtac, backbone.mixture-of-experts, ablation.compute-matched, probe.controlled-ablation, ablation.with-touch, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *sim_touch
  - label: "UniVTAC Lift Can · share of routed tokens before and during contact · tactile 0.0% and 1.6% vs 0.4% random expectation"
    source: "Table 7, Fig. 9 and Appendix B.4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.univtac, task.grasping, goal.interpretability, role.router]
    sensors: *sim_touch
  - label: "Real robot · TianGong 3.0 humanoid, head-mounted Orbbec Gemini 336, two BrainCo five-finger hands with fingertip tactile arrays · four tasks × 20 trials · AM-TEC with touch 62.5%"
    source: "Fig. 6, Section 4.5 and Appendix B.5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, morphology.five-finger, cameraview.head-camera, scenario.tabletop, task.wiping, task.insertion, task.grasping, fusion.token-injection, ablation.with-touch, datasource.real-world-data, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors: &real_touch
      - [modality.touch, site.fingertip, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real robot · AM-TEC vision only · 37.5%"
    source: "Fig. 6"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, cameraview.head-camera, ablation.vision-only, ablation.without-touch, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · π₀.₅ + tactile with Tactile-VLA-style token fusion and the same MLP tokenizer · 37.5%"
    source: "Fig. 6 and Section 4.5"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.post-training, fusion.token-injection, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, ablation.with-touch, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *real_touch
  - label: "Real robot · π₀.₅ vision only · 25.0%"
    source: "Fig. 6"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.post-training, evalenv.real-robot, embodiment.humanoid, eef.dexterous-hand, ablation.vision-only, ablation.without-touch, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · AM-TEC with touch, without TMSG · 55.0%"
    source: "Table 8"
    tags: [methodrole.ablation, evalenv.real-robot, embodiment.humanoid, probe.controlled-ablation, ablation.with-touch, protocol.closed-loop-rollout, metric.success-rate]
    sensors: *real_touch
  - label: "Inference cost · CALVIN setting, batch 1, BF16, A100-80GB · 3.41 → 4.06 TFLOPs, 254 → 267–279 ms, 7.6 → 11.3 GB per action chunk"
    source: "Appendix B.6 and Table 4"
    tags: [methodrole.proposed-method, metric.latency, metric.flops, metric.memory-footprint]
figures:
  - image: /paper/p/2612.07450/images/am-tec-architecture-ectr-tmsg.png
    alt:
      en: "AM-TEC architecture: the Expert-Choice Token Router and Temporal Motion-Saliency Guidance on the left, a backbone layer with self-attention followed by a Routed Expert and a Shared Expert in the center, and π₀.₅'s Action Expert on the right."
      ko: "AM-TEC 구조. 왼쪽에 Expert-Choice Token Router와 Temporal Motion-Saliency Guidance, 가운데에 self-attention 뒤에 Routed Expert와 Shared Expert가 놓인 backbone layer, 오른쪽에 π₀.₅의 Action Expert가 있다."
    caption:
      en: "Start in the center. In each backbone layer every token passes through the Shared Expert, and only the tokens the router picks also pass through the Routed Expert. In the upper left, hatched tokens are the ones the router did not pick. The lower-left block, used only in training, predicts features at t = h from features at t = 0 and aligns router scores with the prediction error (Align = KL)."
      ko: "가운데부터 읽는다. Backbone layer마다 모든 token이 Shared Expert를 거치고, router가 고른 token만 Routed Expert도 거친다. 왼쪽 위에서 빗금 친 token은 router가 고르지 않은 token이다. 학습 때만 쓰는 왼쪽 아래 block은 t = 0의 feature로 t = h의 feature를 예측하고, 그 예측 오차에 router score를 맞춘다(Align = KL)."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.07450v1#page=4
  - image: /paper/p/2612.07450/images/am-tec-real-humanoid-tactile-results.png
    alt:
      en: "Bar chart of real-world success rates on Wipe Board, Plug Socket, Pick Screw, Upright Bottle and their average for π₀.₅, AM-TEC, π₀.₅ with touch and AM-TEC with touch."
      ko: "Wipe Board, Plug Socket, Pick Screw, Upright Bottle와 평균에서 π₀.₅, AM-TEC, touch를 넣은 π₀.₅, touch를 넣은 AM-TEC의 실물 success rate를 비교한 막대그래프."
    caption:
      en: "In each group, compare each tactile bar (beige, dark red) with its vision-only partner (gray, pink). Touch lowers dense π₀.₅ only on Pick Screw (40% → 30%), and AM-TEC is above π₀.₅ on every task with or without touch. Each bar is 20 trials from one training seed."
      ko: "각 묶음에서 tactile 막대(베이지, 진한 빨강)를 같은 모델의 vision-only 막대(회색, 분홍)와 비교한다. Touch를 넣어 dense π₀.₅가 떨어진 task는 Pick Screw(40% → 30%) 하나이고, AM-TEC는 touch 유무와 관계없이 모든 task에서 π₀.₅보다 높다. 막대 하나는 training seed 하나로 학습한 모델의 20 trial이다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2612.07450v1#page=7
---

## At a Glance

- **Problem.** When a pretrained VLA is post-trained with an extra camera view, or with touch that was scarce or absent in pretraining, every new token goes through the same FFNs and success can drop. The authors report *Push Block* falling from 94.0% with the wrist view alone to 80.0% with static and wrist views, and UniVTAC *Lift Can* falling from 34.0% to 23.0% when tactile tokens are added to π₀.₅.
- **Contribution.** AM-TEC keeps every token in π₀.₅'s vision-language backbone and spends a fixed amount of extra FFN computation on a learned subset of visual and tactile tokens.
- **Novelty.** Each of the 18 PaliGemma FFNs is copied into an always-on Shared Expert and a Routed Expert. An Expert-Choice Token Router (ECTR) gives the Routed Expert ⌈0.25 S⌉ slots per layer for a sequence of S tokens. Temporal Motion-Saliency Guidance (TMSG), used only in training, pulls the router's scores toward tokens whose future features are hard to predict.
- **Evidence.** From the same π₀.₅ checkpoint, data and optimizer settings, AM-TEC raised CALVIN ABC→D Avg. Len. from 4.31 to 4.61, the UniVTAC average with optical tactile input (8 tasks × 100 rollouts) from 47.4% to 57.4%, and a real humanoid's average with fingertip touch (4 tasks × 20 trials) from 30/80 to 50/80. Compute-matched random routing reached 4.389 on CALVIN and 48.6% on UniVTAC, against 4.540 and 54.3% for ECTR without TMSG.
- **Limitation.** Every result comes from one training seed with no variance reported. The real tactile sensor's channels, rate and token count, the humanoid's action space and control rate, and the success criteria are not specified, and touch was never removed or shuffled at test time.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

AM-TEC changes only the feed-forward (FFN) sublayers of π₀.₅'s PaliGemma backbone, the vision-language model whose output conditions π₀.₅'s Action Expert, the separate network that generates the action chunk. All 18 backbone FFNs are upcycled, meaning each is replaced by copies of itself that act as experts. The paper describes no change to attention, the vision encoder or the Action Expert. [Section 3](https://arxiv.org/pdf/2612.07450v1#page=3) · [Table 4](https://arxiv.org/pdf/2612.07450v1#page=10)

**Inputs and outputs.** The policy receives a language instruction, K RGB images o_t ∈ ℝ^(K×3×H×W), the proprioceptive state s_t and an optional tactile observation, and it outputs an action chunk (Eq. 1). The paper does not give image resolution, the contents of s_t, the action representation or the control rate for any setting. Neither tactile setup is a 6D wrench or a wrist force–torque sensor. [Eq. 1](https://arxiv.org/pdf/2612.07450v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

| Setting | Cameras | Touch → tokens | Chunk length |
| --- | --- | --- | --- |
| CALVIN (sim) | Static + wrist RGB | None | 10 |
| UniVTAC (sim) | Third-person + wrist RGB | Optical tactile image from each of two gripper sensors → ResNet-18 → one token per sensor | 20 |
| TianGong 3.0 (real) | One head-mounted Orbbec Gemini 336 | Array-based fingertip sensors on BrainCo hands → MLP tokenizer | 50 |

For UniVTAC, both AM-TEC and the tactile baseline use the same ResNet-18 pretrained on UniVTAC, whose pooled feature is linearly projected to the backbone's hidden width. For the real robot, the paper says only that an MLP tokenizer maps the reading to a single token at the hidden width. It does not give the channels, taxel count, rate, units or how many hands and fingers enter per step. [Appendix A.3](https://arxiv.org/pdf/2612.07450v1#page=10) · [Appendix B.5](https://arxiv.org/pdf/2612.07450v1#page=12)

**What each part does in one backbone layer.**

| Step | Receives | Returns | Used in |
| --- | --- | --- | --- |
| Self-attention (unchanged) | All tokens | Hidden state h_i per token | Training and deployment |
| Shared Expert E_sh | Every token, including language | E_sh(h_i) | Training and deployment |
| Router ECTR (W_g) | Visual and tactile tokens | Score z_i = h_i W_g, top-k set, gate g_i = σ(z_i) | Training and deployment |
| Routed Expert E_rt | The k selected tokens | g_i E_rt(h_i), added to E_sh(h_i) | Training and deployment |
| TMSG predictor φ (layers 9–17) | sg(H) at t, sg(H′) at t + h | Residual δ(i), L_recon, L_route | Training only |

After the last layer, the backbone's representations condition the Action Expert, which outputs the chunk. Here sg is stop-gradient. [Eqs. 3–6](https://arxiv.org/pdf/2612.07450v1#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.07450v1#page=4)

**Following one tactile token.** Take UniVTAC *Lift Can* with touch. The left gripper sensor's tactile image becomes one token and the right sensor's image a second token. Both enter the backbone sequence next to the language tokens and the patch tokens of the two camera views. [Appendix B.3](https://arxiv.org/pdf/2612.07450v1#page=12)

1. **Shared path.** In every layer the token passes through self-attention and then the Shared Expert, as every other token does. The Shared Expert starts as an exact copy of the pretrained FFN, so no token loses the pretrained processing.
2. **Competition for slots.** The router gives each token a scalar score z_i. Only visual and tactile tokens are eligible, and the Routed Expert takes the k highest-scoring eligible tokens of this sample, with k = ⌈cS/N⌉, c = 0.25 and N = 1 routed expert. Each of the 18 layers makes its own selection. In Table 7 the two tactile tokens are 0.4% of the eligible tokens under random selection, which implies roughly 500 eligible tokens and about 125 slots per layer if S counts only those tokens. The paper does not say whether S includes the language tokens (my arithmetic).
3. **Extra processing.** If the tactile token is in the top k, its FFN output is E_sh(h_i) + σ(z_i) E_rt(h_i). Otherwise it is E_sh(h_i) alone. Both experts are copies of the dense FFN f, so a selected token first receives (1 + σ(z_i)) f(h_i). The upcycled model therefore does not start out identical to π₀.₅. [Eq. 3](https://arxiv.org/pdf/2612.07450v1#page=3)
4. **Before and during contact.** Pooled over the last nine layers and frames sampled from 50 evaluation rollouts, tactile tokens made up 0.0% of the selected tokens before contact and 1.6% during contact. Random selection would give 0.4%. With about 125 slots, 1.6% is about two tokens, so both tactile tokens were picked in most pooled layers and frames during contact (my arithmetic). The paper does not say how frames were labeled as before or during contact. [Table 7](https://arxiv.org/pdf/2612.07450v1#page=13)
5. **Action.** The backbone output conditions the Action Expert, which produces a 20-step chunk for UniVTAC. The paper does not say how many steps run before the next observation is read.

**Training signal from TMSG.** TMSG supervises the router in layers 9–17 during training only. [Section 3.5](https://arxiv.org/pdf/2612.07450v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.07450v1#page=10)

1. For a training sample at time t, the observation h steps later is preprocessed and encoded in the same way, giving that layer's future token sequence H′. The offset h equals the chunk length (10, 20 or 50). Current and future tokens are paired by index within each sensor stream. The paper does not describe how H′ is computed inside the backbone beyond this.
2. One two-layer MLP φ with SiLU and widths 2048 → 2048 → 2048, shared by the nine layers, predicts Ĥ′ = φ(sg(H)). Each token's residual is δ(i) = MSE(Ĥ′_i, sg(H′_i)), and L_recon = (1/S) Σ_i δ(i) trains only φ. Tokens that change in ways φ cannot anticipate, such as a moving gripper or a deforming gel, keep large residuals, while predictable background keeps small ones.
3. Within each sensor stream s, the target r_s = softmax(sg(δ_s)) and the router distribution q_s = softmax(z_s) give L_route = Σ_s KL(r_s ‖ q_s), averaged over the nine layers. The target is detached, so this loss moves the router scores and not the predictor.
4. Because the KL is taken inside each stream, it ranks tokens within one camera view or within the tactile stream. It does not directly compare a tactile token with a visual one, and a stream with a single token contributes zero KL (my reading of Eq. 8). The paper shows qualitatively that tactile tokens are picked in more layers with TMSG (Fig. 9) but does not explain how this happens.

The total loss is L = L_act + 0.1 L_route + 1.0 L_recon. L_act is π₀.₅'s action-prediction objective, whose form the paper does not restate. Training uses AdamW at a learning rate of 2.5 × 10⁻⁵, a global batch of 256 on 16 A100 GPUs and random seed 1000. CALVIN trains for 1 epoch on the ABC split, UniVTAC for 12 epochs on 50 trajectories per task, and the real robot for 5 epochs on 100 demonstrations per task. Both experts are trainable. The paper does not say whether attention, the vision encoder or the Action Expert are frozen, whether one policy covers all tasks of a benchmark, or how the real demonstrations were collected. [Eq. 9](https://arxiv.org/pdf/2612.07450v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

**Deployment and cost.** At inference the predictor and future frames are dropped and the router keeps its top-k selection, counted per sample. Measured in the CALVIN setting (batch 1, BF16, A100-80GB), one action chunk took 267–279 ms against 254 ms for dense π₀.₅, 13–25 ms more. Compute rose from 3.41 to 4.06 TFLOPs (about 19%) and peak GPU memory from 7.6 to 11.3 GB. The copied Routed Experts add 1.81B parameters, doubling FFN parameters while activated FFN compute is 1.25×. Replanning, failure handling and human intervention on the robot are not described. [Appendix B.6](https://arxiv.org/pdf/2612.07450v1#page=13) · [Table 4](https://arxiv.org/pdf/2612.07450v1#page=10)

## Evidence

Within each benchmark, dense π₀.₅ and all AM-TEC variants start from the same π₀.₅ checkpoint and use the same data and optimizer settings. Each number comes from one training seed (1000) without a standard deviation or confidence interval. The paper does not say whether the other methods' numbers in Tables 1–2 were rerun or quoted. [Section 4.3](https://arxiv.org/pdf/2612.07450v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

| Environment | Task and protocol | Comparison | Result |
| --- | --- | --- | --- |
| **Simulation · CALVIN ABC→D.** Static and wrist RGB, no touch. | 34 language-conditioned tasks. Train in environments A, B and C, test 1,000 five-task chains in unseen D. Avg. Len. = Σ SR_k / 100, from 0 to 5. | Dense π₀.₅ vs AM-TEC, and AM-TEC without TMSG. | Avg. Len. 4.31 → **4.61** (4.54 without TMSG). All five in a row 79.5% → 84.2%. [Table 1](https://arxiv.org/pdf/2612.07450v1#page=6) |
| **Same · FFN routing variants.** | ECTR without TMSG. FFN compute relative to dense. | MoD-style without a Shared Expert, token-choice Top-1 and Top-2, random-k with a Shared Expert. | Dense 4.313. MoD 2.552 (c = 0.25) and 3.922 (c = 0.50). Top-1 4.348 (1.00×), Top-2 4.368 (2.00×), random-k 4.389 (1.25×), ECTR **4.540** (1.25×). [Table 3](https://arxiv.org/pdf/2612.07450v1#page=7) |
| **Simulation · UniVTAC.** Third-person and wrist RGB, two gripper optical tactile sensors. | 8 tasks, 50 training trajectories and 100 test rollouts each. | π₀.₅ and AM-TEC with and without touch. π₀.₅ + tactile* follows Tactile-VLA's token fusion with the same ResNet-18. | Vision only 38.5% → **45.5%**. With touch 47.4% → **57.4%**, against ACT + tactile 48.0% and VITaL 40.5%. [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6) |
| **Same · routing controls with touch.** | 8-task average, same number of expert parameters. | Top-2 token choice (2.00×), random-k (1.25×), AM-TEC without TMSG (1.25×). | 49.1%, 48.6% and 54.3%, against AM-TEC **57.4%**. [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14) |
| **Real robot · TianGong 3.0 humanoid.** Head-mounted Orbbec Gemini 336, two BrainCo five-finger hands with fingertip tactile arrays. | Wipe Board, Plug Socket, Upright Bottle, Pick Screw. 100 demos per task, 20 trials per task and configuration. | π₀.₅ and AM-TEC with and without touch. Both tactile variants share the MLP tokenizer. | π₀.₅ 20/80, AM-TEC 30/80, π₀.₅ + tactile 30/80, AM-TEC + tactile **50/80** (62.5%). Without TMSG 44/80 (55.0%). Random-k and Top-2 were not run. [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14) |

On CALVIN, the capacity sweep peaked at c = 0.25 (4.54), and TMSG on the last 3, 9 and all 18 layers gave 4.50, 4.61 and 4.45. On UniVTAC with touch, AM-TEC beat the matched dense baseline on all eight tasks but not every published baseline: VITaL scored higher on Pull-out Key (47% vs 46%) and Grasp Classify (100% vs 98%), and ACT + tactile on Insert HDMI (28% vs 22%). [Fig. 5](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6)

**Touch on and off under both architectures.** Each cell reads vision only → with touch, under the same architecture.

| Setting | Dense π₀.₅ | AM-TEC |
| --- | --- | --- |
| UniVTAC, 8-task average | 38.5% → 47.4% (+8.9) | 45.5% → 57.4% (+11.9) |
| UniVTAC Lift Can, 100 rollouts | 34 → 23 | 36 → 39 |
| UniVTAC Insert HDMI, 100 rollouts | 15 → 10 | 16 → 22 |
| Real, 4 tasks | 20/80 → 30/80 | 30/80 → 50/80 |
| Real Pick Screw | 8/20 → 6/20 | 10/20 → 13/20 |
| Real Plug Socket | 1/20 → 7/20 | 2/20 → 11/20 |

Sources: [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6) and [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7). Real counts are the reported percentages × 20.

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

The reusable idea is to keep every token on the pretrained FFN path and to spend a fixed extra budget only where a learned router points: removing the always-on path (MoD-style) cut CALVIN Avg. Len. to 2.552, and learned selection beat compute-matched random selection on CALVIN and on tactile UniVTAC. [Table 3](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14)

**Limitation (my reading).** The motivating drop from adding touch appears under dense fusion in only 2 of 8 UniVTAC tasks (Lift Can, Insert HDMI) and 1 of 4 real tasks (Pick Screw, 8/20 → 6/20), while the other tasks gain 8–36 points in simulation and 15–30 points on the robot. Much of AM-TEC's lead with touch also appears without touch (+7.0 points on UniVTAC, +12.5 on the robot), so touch helps AM-TEC more than dense π₀.₅ by only 3.0 points on UniVTAC (11.9 vs 8.9) and by 10 of 80 real trials, from one training seed. [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7)

**Proposed check.** Evaluate the trained tactile models with tactile tokens zeroed or taken from another episode at test time, on the same initial conditions, and repeat training with a few seeds. This would show whether the 2 × 2 gap comes from the router using touch or from the extra Routed Expert capacity.

### Related Papers

- [How UViP estimates when tactile input helps predict a grasp](/paper/p/2612.23979/)
- [How DextraVerse compares fingertip force and deformation](/paper/p/2612.25982/)
- [How TacInno encodes contact changes that vision misses](/paper/p/2611.26405/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Pretrained VLA에 camera view를 하나 더 붙이거나 pretraining에 거의 없던 touch를 넣어 post-training하면, 늘어난 token도 모두 같은 FFN을 거치고 success rate가 오히려 떨어지기도 한다. 저자들은 *Push Block*이 wrist view만 쓸 때 94.0%였다가 static·wrist view를 함께 쓰면 80.0%로, UniVTAC *Lift Can*은 π₀.₅에 tactile token을 넣으면 34.0%에서 23.0%로 떨어졌다고 보고한다.
- **기여.** AM-TEC는 π₀.₅의 vision-language backbone에서 token을 하나도 버리지 않고, 정해진 양의 추가 FFN 계산을 학습으로 고른 일부 visual·tactile token에만 쓴다.
- **Novelty.** PaliGemma FFN 18개를 각각 복사해 항상 켜진 Shared Expert와 Routed Expert로 만든다. Expert-Choice Token Router(ECTR)는 token이 S개인 sequence에서 layer마다 Routed Expert에 ⌈0.25 S⌉개의 slot을 준다. 학습 때만 쓰는 Temporal Motion-Saliency Guidance(TMSG)는 미래 feature를 예측하기 어려운 token 쪽으로 router score를 끌어당긴다.
- **검증.** 같은 π₀.₅ checkpoint·데이터·optimizer 설정에서 AM-TEC는 CALVIN ABC→D Avg. Len.을 4.31에서 4.61로, optical tactile input을 쓴 UniVTAC 평균(8개 task × 100 rollout)을 47.4%에서 57.4%로, fingertip touch를 쓴 실제 humanoid 평균(4개 task × 20 trial)을 30/80에서 50/80으로 올렸다. Compute-matched random routing은 CALVIN 4.389, UniVTAC 48.6%로, TMSG 없는 ECTR(4.540, 54.3%)보다 낮았다.
- **한계.** 모든 결과가 training seed 하나에서 나왔고 분산을 보고하지 않았다. 실물 tactile sensor의 channel·주기·token 수, humanoid의 action space와 control rate, 성공 판정 기준은 논문에 명시되지 않았고, test 때 touch를 제거하거나 섞는 실험도 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

AM-TEC가 바꾸는 것은 π₀.₅의 PaliGemma backbone에 있는 feed-forward(FFN) sublayer뿐이다. 이 backbone은 vision-language model이고, 그 출력이 action chunk를 만드는 별도 network인 π₀.₅의 Action Expert를 condition한다. Backbone FFN 18개를 모두 upcycling하는데, 각 FFN을 자기 자신의 복사본들로 바꿔 expert로 쓴다는 뜻이다. 논문은 attention, vision encoder, Action Expert를 바꾼다고 설명하지 않는다. [Section 3](https://arxiv.org/pdf/2612.07450v1#page=3) · [Table 4](https://arxiv.org/pdf/2612.07450v1#page=10)

**Input과 output.** Policy는 language instruction, RGB image K장 o_t ∈ ℝ^(K×3×H×W), proprioceptive state s_t, 그리고 선택적으로 tactile observation을 받아 action chunk를 출력한다(Eq. 1). 어느 설정에서도 image 해상도, s_t의 구성, action 표현, control rate는 논문에 명시되지 않았다. 두 tactile 설정 모두 6D wrench나 wrist force–torque sensor가 아니다. [Eq. 1](https://arxiv.org/pdf/2612.07450v1#page=3) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

| 설정 | Camera | Touch → token | Chunk 길이 |
| --- | --- | --- | --- |
| CALVIN (sim) | Static + wrist RGB | 없음 | 10 |
| UniVTAC (sim) | Third-person + wrist RGB | Gripper sensor 2개 각각의 optical tactile image → ResNet-18 → sensor당 token 1개 | 20 |
| TianGong 3.0 (real) | 머리에 단 Orbbec Gemini 336 1대 | BrainCo 손의 array형 fingertip sensor → MLP tokenizer | 50 |

UniVTAC에서는 AM-TEC와 tactile baseline이 UniVTAC으로 pretraining한 같은 ResNet-18을 쓰고, pooled feature를 backbone hidden width로 linear projection한다. 실물에 대해서는 MLP tokenizer가 측정값을 hidden width의 token 하나로 만든다는 설명뿐이다. Channel, taxel 수, 주기, 단위, 한 step에 몇 개의 손과 손가락 값이 들어가는지는 나와 있지 않다. [Appendix A.3](https://arxiv.org/pdf/2612.07450v1#page=10) · [Appendix B.5](https://arxiv.org/pdf/2612.07450v1#page=12)

**Backbone layer 하나에서 각 부분이 하는 일.**

| 단계 | 받는 값 | 내보내는 값 | 쓰이는 시점 |
| --- | --- | --- | --- |
| Self-attention(변경 없음) | 모든 token | Token별 hidden state h_i | 학습과 배포 |
| Shared Expert E_sh | Language를 포함한 모든 token | E_sh(h_i) | 학습과 배포 |
| Router ECTR (W_g) | Visual·tactile token | Score z_i = h_i W_g, top-k 집합, gate g_i = σ(z_i) | 학습과 배포 |
| Routed Expert E_rt | 선택된 token k개 | g_i E_rt(h_i), E_sh(h_i)에 더함 | 학습과 배포 |
| TMSG predictor φ (layer 9–17) | t의 sg(H), t + h의 sg(H′) | Residual δ(i), L_recon, L_route | 학습 때만 |

마지막 layer를 지난 backbone representation이 Action Expert를 condition하고, Action Expert가 chunk를 출력한다. sg는 stop-gradient다. [Eqs. 3–6](https://arxiv.org/pdf/2612.07450v1#page=3) · [Fig. 2](https://arxiv.org/pdf/2612.07450v1#page=4)

**Tactile token 하나를 따라가 보기.** Touch를 쓰는 UniVTAC *Lift Can*을 예로 든다. 왼쪽 gripper sensor의 tactile image가 token 하나, 오른쪽 sensor의 image가 또 하나의 token이 된다. 두 token은 language token, 두 camera view의 patch token과 함께 backbone sequence에 들어간다. [Appendix B.3](https://arxiv.org/pdf/2612.07450v1#page=12)

1. **Shared path.** 모든 layer에서 이 token은 다른 token과 똑같이 self-attention과 Shared Expert를 거친다. Shared Expert는 pretrained FFN을 그대로 복사한 상태에서 시작하므로, 어떤 token도 pretrained 처리를 잃지 않는다.
2. **Slot 경쟁.** Router가 token마다 scalar score z_i를 매긴다. 후보는 visual·tactile token뿐이고, Routed Expert는 이 sample의 후보 중 score가 가장 높은 k개를 가져간다. k = ⌈cS/N⌉, c = 0.25, routed expert 수 N = 1이다. 18개 layer가 각자 따로 선택한다. Table 7에서 random 선택 시 tactile token 2개가 후보의 0.4%이므로, 후보는 약 500개이고 S가 후보 token만 센다면 layer당 slot은 약 125개다. S에 language token이 포함되는지는 논문에 나와 있지 않다(필자 계산).
3. **추가 처리.** Tactile token이 top k에 들면 FFN 출력은 E_sh(h_i) + σ(z_i) E_rt(h_i)이고, 들지 못하면 E_sh(h_i)뿐이다. 두 expert 모두 dense FFN f의 복사본이므로 선택된 token은 처음에 (1 + σ(z_i)) f(h_i)를 받는다. 따라서 upcycling한 모델은 시작 시점부터 π₀.₅와 같은 함수가 아니다. [Eq. 3](https://arxiv.org/pdf/2612.07450v1#page=3)
4. **접촉 전과 접촉 중.** 마지막 9개 layer와 evaluation rollout 50회에서 뽑은 frame을 합산하면, 선택된 token 중 tactile token의 비율은 접촉 전 0.0%, 접촉 중 1.6%였다. Random 선택이라면 0.4%다. Slot이 약 125개라면 1.6%는 token 약 2개이므로, 접촉 중에는 합산한 layer와 frame 대부분에서 두 tactile token이 모두 선택된 셈이다(필자 계산). Frame을 접촉 전과 접촉 중으로 어떻게 나눴는지는 논문에 나와 있지 않다. [Table 7](https://arxiv.org/pdf/2612.07450v1#page=13)
5. **Action.** Backbone 출력이 Action Expert를 condition하고, UniVTAC에서는 20-step chunk가 나온다. 다음 observation을 읽기 전에 몇 step을 실행하는지는 논문에 명시되지 않았다.

**TMSG의 학습 신호.** TMSG는 학습 때만 layer 9–17의 router를 supervision한다. [Section 3.5](https://arxiv.org/pdf/2612.07450v1#page=4) · [Table 5](https://arxiv.org/pdf/2612.07450v1#page=10)

1. 시점 t의 training sample마다 h step 뒤의 observation을 같은 방식으로 전처리·encoding해 그 layer의 미래 token sequence H′를 얻는다. Offset h는 chunk 길이(10, 20, 50)와 같다. 현재 token과 미래 token은 sensor stream 안에서 index로 짝짓는다. H′를 backbone 안에서 어떻게 계산하는지는 이 이상 설명하지 않는다.
2. 9개 layer가 공유하는 2-layer MLP φ(SiLU, 2048 → 2048 → 2048) 하나가 Ĥ′ = φ(sg(H))를 예측한다. Token별 residual은 δ(i) = MSE(Ĥ′_i, sg(H′_i))이고, L_recon = (1/S) Σ_i δ(i)는 φ만 학습시킨다. 움직이는 gripper나 눌리는 gel처럼 φ가 예측하지 못하게 변하는 token은 residual이 크고, 예측 가능한 배경은 작다.
3. Sensor stream s마다 target r_s = softmax(sg(δ_s))와 router 분포 q_s = softmax(z_s)로 L_route = Σ_s KL(r_s ‖ q_s)를 구하고 9개 layer에 대해 평균한다. Target은 detach되어 있으므로 이 loss는 predictor가 아니라 router score를 움직인다.
4. KL을 stream 안에서 계산하므로, 이 loss는 camera view 하나 안에서나 tactile stream 안에서 token의 순위를 정할 뿐이다. Tactile token과 visual token을 직접 비교하지 않으며, token이 하나뿐인 stream의 KL은 0이다(Eq. 8에 대한 필자 해석). 논문은 TMSG를 쓰면 tactile token이 더 많은 layer에서 선택된다는 것을 그림으로 보이지만(Fig. 9), 그 이유는 설명하지 않는다.

전체 loss는 L = L_act + 0.1 L_route + 1.0 L_recon이다. L_act는 π₀.₅의 action prediction objective이고 구체적인 형태는 논문에 다시 적혀 있지 않다. 학습은 AdamW, learning rate 2.5 × 10⁻⁵, A100 GPU 16장에 나눈 global batch 256, random seed 1000을 쓴다. CALVIN은 ABC split으로 1 epoch, UniVTAC은 task당 trajectory 50개로 12 epoch, 실물은 task당 demonstration 100개로 5 epoch 학습한다. 두 expert는 모두 학습한다. Attention, vision encoder, Action Expert를 freeze하는지, benchmark의 모든 task를 policy 하나가 맡는지, 실물 demonstration을 어떻게 수집했는지는 논문에 명시되지 않았다. [Eq. 9](https://arxiv.org/pdf/2612.07450v1#page=4) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

**배포와 비용.** Inference에서는 predictor와 미래 frame을 쓰지 않고, router는 sample 단위로 top-k 선택을 그대로 한다. CALVIN 설정(batch 1, BF16, A100-80GB)에서 action chunk 하나에 267–279 ms가 걸려 dense π₀.₅의 254 ms보다 13–25 ms 길었다. 계산량은 3.41에서 4.06 TFLOPs로 약 19% 늘었고, peak GPU memory는 7.6 GB에서 11.3 GB로 늘었다. 복사한 Routed Expert가 parameter 1.81B를 더해 FFN parameter는 2배가 되지만, 실제로 활성화되는 FFN 계산은 1.25배다. 로봇에서의 replanning, 실패 처리, 사람의 개입은 설명되어 있지 않다. [Appendix B.6](https://arxiv.org/pdf/2612.07450v1#page=13) · [Table 4](https://arxiv.org/pdf/2612.07450v1#page=10)

## 검증 결과

각 benchmark 안에서 dense π₀.₅와 모든 AM-TEC 변형은 같은 π₀.₅ checkpoint에서 출발하고 같은 데이터와 optimizer 설정을 쓴다. 모든 수치는 training seed 하나(1000)에서 나왔고 standard deviation이나 confidence interval은 없다. Table 1–2의 다른 방법 수치를 다시 실행했는지 인용했는지는 논문에 나와 있지 않다. [Section 4.3](https://arxiv.org/pdf/2612.07450v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.07450v1#page=11)

| 실험 환경 | Task와 평가 방식 | 비교 조건 | 결과 |
| --- | --- | --- | --- |
| **Simulation · CALVIN ABC→D**. Static·wrist RGB, touch 없음. | Language-conditioned task 34개. 환경 A, B, C에서 학습하고, 처음 보는 D에서 5개 task를 잇는 chain 1,000개를 평가한다. Avg. Len. = Σ SR_k / 100, 범위 0–5. | Dense π₀.₅, AM-TEC, TMSG 없는 AM-TEC. | Avg. Len. 4.31 → **4.61**(TMSG 없이 4.54). 5개 연속 성공 79.5% → 84.2%. [Table 1](https://arxiv.org/pdf/2612.07450v1#page=6) |
| **같은 환경 · FFN routing 변형**. | TMSG 없는 ECTR. FFN 계산량은 dense 대비. | Shared Expert 없는 MoD-style, token-choice Top-1·Top-2, Shared Expert를 둔 random-k. | Dense 4.313. MoD 2.552(c = 0.25), 3.922(c = 0.50). Top-1 4.348(1.00×), Top-2 4.368(2.00×), random-k 4.389(1.25×), ECTR **4.540**(1.25×). [Table 3](https://arxiv.org/pdf/2612.07450v1#page=7) |
| **Simulation · UniVTAC**. Third-person·wrist RGB, gripper optical tactile sensor 2개. | Task 8개, task마다 training trajectory 50개와 test rollout 100회. | Touch 유무별 π₀.₅와 AM-TEC. π₀.₅ + tactile*은 같은 ResNet-18로 Tactile-VLA의 token fusion을 따른다. | Vision only 38.5% → **45.5%**. Touch를 넣으면 47.4% → **57.4%**이고, ACT + tactile은 48.0%, VITaL은 40.5%다. [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6) |
| **같은 환경 · touch를 넣은 routing 대조**. | 8개 task 평균, expert parameter 수 동일. | Top-2 token choice(2.00×), random-k(1.25×), TMSG 없는 AM-TEC(1.25×). | 49.1%, 48.6%, 54.3%이고 AM-TEC는 **57.4%**다. [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14) |
| **Real robot · TianGong 3.0 humanoid**. 머리에 단 Orbbec Gemini 336, fingertip tactile array가 달린 BrainCo 다섯 손가락 손 2개. | Wipe Board, Plug Socket, Upright Bottle, Pick Screw. Task당 demo 100개, task·구성마다 20 trial. | Touch 유무별 π₀.₅와 AM-TEC. 두 tactile 변형은 같은 MLP tokenizer를 쓴다. | π₀.₅ 20/80, AM-TEC 30/80, π₀.₅ + tactile 30/80, AM-TEC + tactile **50/80**(62.5%). TMSG 없이 44/80(55.0%). Random-k와 Top-2는 실물에서 돌리지 않았다. [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14) |

CALVIN에서 capacity sweep은 c = 0.25(4.54)에서 가장 높았고, TMSG를 마지막 3개, 9개, 18개 전체 layer에 적용하면 4.50, 4.61, 4.45였다. Touch를 쓰는 UniVTAC에서 AM-TEC는 matched dense baseline보다 8개 task 모두 높았지만 발표된 모든 baseline보다 높지는 않았다. Pull-out Key(47% 대 46%)와 Grasp Classify(100% 대 98%)는 VITaL이, Insert HDMI(28% 대 22%)는 ACT + tactile이 더 높았다. [Fig. 5](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6)

**두 architecture에서 touch를 켜고 끈 비교.** 각 칸은 같은 architecture에서 vision only → touch 추가 순서다.

| 설정 | Dense π₀.₅ | AM-TEC |
| --- | --- | --- |
| UniVTAC, 8개 task 평균 | 38.5% → 47.4%(+8.9) | 45.5% → 57.4%(+11.9) |
| UniVTAC Lift Can, 100 rollout | 34 → 23 | 36 → 39 |
| UniVTAC Insert HDMI, 100 rollout | 15 → 10 | 16 → 22 |
| 실물, 4개 task | 20/80 → 30/80 | 30/80 → 50/80 |
| 실물 Pick Screw | 8/20 → 6/20 | 10/20 → 13/20 |
| 실물 Plug Socket | 1/20 → 7/20 | 2/20 → 11/20 |

출처는 [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6)와 [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7)이다. 실물 횟수는 보고된 백분율에 20을 곱한 값이다.

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

가져갈 아이디어는 모든 token을 pretrained FFN path에 남겨 두고, 정해진 추가 예산은 학습된 router가 가리키는 곳에만 쓰는 설계다. Always-on path를 없앤 MoD-style은 CALVIN Avg. Len.이 2.552로 떨어졌고, 학습된 선택은 CALVIN과 touch를 쓴 UniVTAC 모두에서 compute-matched random 선택보다 높았다. [Table 3](https://arxiv.org/pdf/2612.07450v1#page=7) · [Table 8](https://arxiv.org/pdf/2612.07450v1#page=14)

**한계(필자의 판단).** 논문의 출발점인 "touch를 넣으면 성능이 떨어진다"는 관찰은 dense fusion에서 UniVTAC 8개 task 중 2개(Lift Can, Insert HDMI)와 실물 4개 task 중 1개(Pick Screw, 8/20 → 6/20)에서만 성립하고, 나머지 task는 simulation에서 8–36점, 실물에서 15–30점 올랐다. 또 touch를 넣었을 때 AM-TEC가 앞선 폭의 상당 부분은 touch 없이도 나타나므로(UniVTAC +7.0점, 실물 +12.5점), touch가 dense π₀.₅보다 AM-TEC에서 더 도움이 된 폭은 UniVTAC 3.0점(11.9 대 8.9)과 실물 80 trial 중 10회뿐이며 이것도 training seed 하나의 결과다. [Table 2](https://arxiv.org/pdf/2612.07450v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.07450v1#page=7)

**확인 제안.** 학습한 tactile 모델을 같은 초기 조건에서 test 때만 tactile token을 0으로 바꾸거나 다른 episode의 값으로 바꿔 평가하고, 학습도 seed 몇 개로 반복한다. 그러면 2 × 2 비교의 차이가 router가 touch를 활용한 결과인지, Routed Expert로 늘어난 capacity의 결과인지 구분할 수 있다.

### 관련 논문

- [UViP가 파지 예측에 촉각이 유용한 시점을 찾는 방식](/paper/p/2612.23979/)
- [DextraVerse가 손끝의 힘과 변형 신호를 비교한 실험](/paper/p/2612.25982/)
- [TacInno가 시각으로 설명되지 않는 접촉 변화를 부호화하는 방법](/paper/p/2611.26405/)
