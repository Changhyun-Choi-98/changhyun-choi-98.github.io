---
layout: paper-brief
nav_exclude: true
section: paper
paper_id: arxiv:2611.21057
title: 'WiTac: Wrist-Informed Tactile Representations for Contact-Rich Manipulation'
description: "WiTac combines wrist images with each finger’s tactile history. On four real bimanual tasks, GR00T N1.7 reached 66.3% success versus 47.5% without wrist fusion."
permalink: /paper/p/2611.21057/
date: 2026-12-06
last_modified_at: 2026-12-18
language: en
comment_id: paper-2611.21057
aliases:
- WiTac
- WiTac-NW
- Wrist-Informed Tactile Representations
- SharpaDex
- Sharpa North
- GR00T N1.7
- VT-MUSE
- FTP-1
- T-Rex
authors:
- Haotian He
- Yiyang Chen
- Congsheng Xu
- Wenchao Yue
- Mingzhe Ye
- Shuai Chen
- Yi Yang
- Yaping Li
- Haonan Wang
- Weinan E
- Wenzhao Lian
- Zhijie Deng
affiliations:
- Sharpa Robotics
- Peking University
- Shanghai Jiao Tong University
- ShanghaiTech University
- The Chinese University of Hong Kong
venue: arXiv, 2026
paper_version: v3
paper_url: https://arxiv.org/abs/2611.21057v3
resource_links:
- label: Project
  url: https://wrist-informed-tactile-representations.github.io/
- label: SharpaDex v1.0 (pretraining data)
  url: https://huggingface.co/datasets/Sharpa-Robotics/SharpaDex-v1.0
- label: Deform Encoder (tactile backbone init)
  url: https://huggingface.co/Sharpa-Robotics/sharpawave-deform-encoder
summary: WiTac fuses each fingertip's tactile history with the wrist-camera view before a VLA sees it, producing one contact token per finger. On four real bimanual tasks with 20 trials each, GR00T N1.7 with WiTac averaged 66.3% success, against 37.5% for the base policy and 47.5% for a wrist-free version of the encoder.
summary_ko: WiTac은 손가락마다 tactile history를 wrist camera 영상과 먼저 결합해 contact token을 만든 뒤 VLA에 넣는다. 실제 양손 task 네 개를 task마다 20회 평가했을 때, WiTac을 붙인 GR00T N1.7의 평균 success rate는 66.3%로 base policy 37.5%, wrist 정보를 뺀 encoder 47.5%보다 높았다.
paper_format: method
paper_tags:
- domain.robotics
- domain.physical-ai
- topic.robot-learning
- topic.robot-manipulation
- topic.dexterous-manipulation
- topic.tactile-sensing
- topic.contact-rich-manipulation
- topic.representation-learning
- contribution.method
- contribution.model
- artifact.encoder
- goal.success-improvement
- learning.self-supervised-learning
- learning.imitation-learning
- armcount.bimanual
- eef.dexterous-hand
- eefmodel.sharpa-wave
- morphology.five-finger
- modality.rgb
- modality.proprioception
- modality.language
- modality.touch
- cameraview.wrist-camera
- cameraview.head-camera
- cameraview.multi-view
- action.joint-position
- execution.action-chunking
- evalcoverage.multi-task-evaluation
- release.demo-video
featured_tags:
- family.tactile-encoder
- cameraview.wrist-camera
- fusion.early-fusion
- eefmodel.sharpa-wave
conditions:
- label: "Real robot · battery, bowl, USB, cabinet · GR00T N1.7 + WiTac · 55/80/40/90% · average 66.3%"
  source: Table 1 and Appendix A.2
  base_model: modelname.gr00t-n1-7
  tags: [methodrole.proposed-method, family.vla, family.tactile-encoder, family.multimodal-encoder, modelscope.foundation-model, lineage.foundation-vla,
         trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, backbone.transformer,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, unseen.unseen-task, heldfrom.pretraining-holdout, ablation.with-touch,
         fusion.early-fusion, fusion.cross-attention, fusion.film, fusion.gating, fusion.token-injection, objective.reconstruction, objective.forward-dynamics]
  sensors: &witac
    - [modality.touch, signal.deformation-field, site.fingertip, granularity.per-finger, use.policy-input, stage.training-and-inference]
    - [modality.proprioception, origin.derived, frame.wrist-frame, granularity.per-finger, use.policy-input, stage.training-and-inference]
    - [modality.force-torque, signal.6d-wrench, site.fingertip, granularity.per-finger, use.training-target, stage.training-only]
- label: "Real robot · battery, bowl, USB, cabinet · π₀.₅ + WiTac · 70/75/20/70% · average 58.8%"
  source: Table 1 and Appendix A.2
  base_model: modelname.pi0-5
  tags: [methodrole.proposed-method, family.vla, family.tactile-encoder, family.multimodal-encoder, modelscope.foundation-model, lineage.foundation-vla,
         trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, backbone.transformer,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, unseen.unseen-task, heldfrom.pretraining-holdout, ablation.with-touch,
         fusion.early-fusion, fusion.cross-attention, fusion.film, fusion.gating, fusion.token-injection, objective.reconstruction, objective.forward-dynamics]
  sensors: *witac
- label: "WiTac encoder · wrist branch · frozen DINOv3 ViT-B/16 patch features queried by tactile tokens"
  source: Section 3.1 and Appendix A.1
  base_model: modelname.dinov3
  tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, trainstage.pretraining, fusion.early-fusion, fusion.cross-attention, backbone.transformer]
- label: "WiTac encoder · tactile spatial backbone initialized from the SharpaWave Deform Encoder"
  source: Section 3.1 and Appendix A.1
  tags: [methodrole.proposed-method, family.tactile-encoder, lineage.pretrained, trainstage.pretraining]
  sensors:
    - [modality.touch, signal.deformation-field, site.fingertip, granularity.per-finger, use.policy-input, stage.training-and-inference]
- label: "Real robot · four tasks · GR00T N1.7 + wrist-free WiTac-NW · 45/60/5/80% · average 47.5%"
  source: Table 1 and Appendix A.1
  tags: [methodrole.ablation, modelname.gr00t-n1-7, family.vla, family.tactile-encoder, modelscope.foundation-model, trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, backbone.transformer,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, unseen.unseen-task, heldfrom.pretraining-holdout, ablation.with-touch,
         fusion.cross-attention, fusion.film, fusion.gating, fusion.token-injection, objective.reconstruction, objective.forward-dynamics]
  sensors: *witac
- label: "Real robot · four tasks · π₀.₅ + wrist-free WiTac-NW · 60/65/15/65% · average 51.3%"
  source: Table 1 and Appendix A.1
  tags: [methodrole.ablation, modelname.pi0-5, family.vla, family.tactile-encoder, modelscope.foundation-model, trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, backbone.transformer,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, unseen.unseen-task, heldfrom.pretraining-holdout, ablation.with-touch,
         fusion.cross-attention, fusion.film, fusion.gating, fusion.token-injection, objective.reconstruction, objective.forward-dynamics]
  sensors: *witac
- label: "Real robot · four tasks · GR00T N1.7 base without touch · 30/40/10/70% · average 37.5%"
  source: Table 1
  tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, modelscope.foundation-model, trainstage.fine-tuning, mechanism.flow-matching,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, ablation.vision-only, ablation.without-touch]
- label: "Real robot · four tasks · π₀.₅ base without touch · 55/65/10/45% · average 43.8%"
  source: Table 1
  tags: [methodrole.baseline, modelname.pi0-5, family.vla, modelscope.foundation-model, trainstage.fine-tuning, mechanism.flow-matching,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, ablation.vision-only, ablation.without-touch]
- label: "Real robot · four tasks · GR00T N1.7 + VT-MUSE encoder pretrained on SharpaDex · 40/70/15/75% · average 50.0%"
  source: Table 1 and Appendix B.1
  tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, family.multimodal-encoder, modelscope.foundation-model, trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, unseen.unseen-task, heldfrom.pretraining-holdout, ablation.with-touch,
         fusion.cross-attention, fusion.gating]
  sensors:
    - [modality.touch, site.fingertip, granularity.per-finger, use.policy-input, stage.training-and-inference]
- label: "Real robot · four tasks · FTP-1 standalone tactile policy · 40/55/5/60% · average 40.0%"
  source: Table 1 and Appendix B.1
  tags: [methodrole.baseline, modelname.ftp-1, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, ablation.with-touch]
  sensors: &touch_baseline
    - [modality.touch, site.fingertip, use.policy-input, stage.training-and-inference]
- label: "Real robot · four tasks · T-Rex standalone tactile policy · 45/65/15/75% · average 50.0%"
  source: Table 1 and Appendix B.1
  tags: [methodrole.baseline, modelname.t-rex, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, scenario.multi-stage, ablation.with-touch]
  sensors: *touch_baseline
- label: "Real robot · GR00T N1.7 contact stages · battery misalignment failures 7/4/1 of 20 · USB extraction 50/60/95% (base / WiTac-NW / WiTac)"
  source: Table 2 and Fig. 3
  base_model: modelname.gr00t-n1-7
  tags: [methodrole.proposed-method, family.vla, modelscope.foundation-model, lineage.foundation-vla, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, task.insertion, scenario.multi-stage,
         probe.error-analysis, auditoutcome.failure-mode, ablation.with-touch, fusion.early-fusion, fusion.cross-attention]
  sensors: *witac
- label: "Real robot · GR00T N1.7 ablation · separate injection of WiTac-NW and DINOv3 wrist tokens · 40/65/15/80% · average 50.0%"
  source: Table 5 and Appendix B.4
  tags: [methodrole.ablation, probe.controlled-ablation, modelname.gr00t-n1-7, family.vla, modelscope.foundation-model, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, fusion.late-fusion, fusion.cross-attention, fusion.gating]
  sensors: *witac
- label: "Real robot · GR00T N1.7 ablation · WiTac without pretraining · 45/75/15/80% · average 53.8%"
  source: Table 5 and Appendix B.4
  tags: [methodrole.ablation, probe.controlled-ablation, modelname.gr00t-n1-7, family.vla, modelscope.foundation-model, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, fusion.early-fusion, fusion.cross-attention, fusion.gating]
  sensors:
    - [modality.touch, signal.deformation-field, site.fingertip, granularity.per-finger, use.policy-input, stage.training-and-inference]
    - [modality.proprioception, origin.derived, frame.wrist-frame, granularity.per-finger, use.policy-input, stage.training-and-inference]
- label: "Real robot · GR00T N1.7 ablation · WiTac without masked visual recovery · 45/80/25/85% · average 58.8%"
  source: Table 5 and Appendix B.4
  tags: [methodrole.ablation, probe.controlled-ablation, modelname.gr00t-n1-7, family.vla, modelscope.foundation-model, trainstage.pretraining, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension,
         evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate,
         task.insertion, task.wiping, task.tool-use, object.articulated-object, fusion.early-fusion, fusion.cross-attention, fusion.gating, objective.reconstruction, objective.forward-dynamics]
  sensors: *witac
- label: "Offline · SharpaDex v1.0 validation, 9,632 windows · contact-descriptor error · WiTac vs WiTac-NW"
  source: Section 4.3 and Table S4
  tags: [evalenv.offline-replay, protocol.offline-evaluation, taskgen.representation-probing, objective.reconstruction, split.episode-split]
  sensors: *witac
- label: "Offline · four tasks · joint task–contact macro-F1, 12 and 20 classes · DINO, WiTac-NW, concatenation, WiTac"
  source: Fig. 5 and Table S5
  tags: [evalenv.offline-replay, protocol.offline-evaluation, taskgen.representation-probing, taskgen.classification]
- label: "Offline · Gaussian tactile noise σ = 3 · feature drift 35.6–44.1% lower than WiTac-NW · GR00T N1.7 and π₀.₅ action MAE"
  source: Table 3, Tables S6–S7
  tags: [evalenv.offline-replay, protocol.offline-evaluation, robust.sensor-noise, probe.input-perturbation, modelname.gr00t-n1-7, modelname.pi0-5, statistics.confidence-interval]
  sensors:
    - [modality.touch, signal.deformation-field, site.fingertip, granularity.per-finger, use.policy-input]
- label: "Offline · 25 contact-matched test pairs per task · action-direction cosine · DINO, WiTac-NW, WiTac"
  source: Table 4 and Fig. 6
  tags: [evalenv.offline-replay, protocol.offline-evaluation, taskgen.representation-probing, task.insertion, task.wiping, object.articulated-object]
- label: "SharpaDex v1.0 · about 300 hours across 59 tasks · WiTac pretraining"
  source: Section 3.2 and Table S2
  tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, alignment.time-synchronized, resourcerole.training-source,
         trainstage.pretraining, traincoverage.multi-task-training, split.episode-split]
  sensors: *witac
- label: "Four evaluation tasks · 200 exoskeleton-teleoperated demonstrations per task · policy fine-tuning"
  source: Section 4.1 and Appendix B.1
  tags: [datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, resourcerole.fine-tuning-source, trainstage.fine-tuning]
figures:
- image: /paper/p/2611.21057/images/witac-architecture.png
  alt:
    en: WiTac architecture. Tactile history and wrist images enter a fusion block that outputs contact tokens. Pretraining heads sit on the right, and gated cross-attention into the action expert runs along the bottom.
    ko: WiTac 구조도. Tactile history와 wrist image가 fusion block을 거쳐 contact token이 된다. 오른쪽에는 pretraining head가, 아래에는 action expert로 들어가는 gated cross-attention이 있다.
  caption:
    en: Follow the purple path in (a). Tactile tokens are the queries, and frozen wrist-image features are the keys and values. Panel (b) lists the heads used only in pretraining. In (c), tokens from the frozen encoder reach the action expert through a gated residual.
    ko: (a)의 보라색 경로에서 tactile token이 query, freeze한 wrist image feature가 key와 value다. (b)는 pretraining에서만 쓰는 head다. (c)에서는 freeze한 encoder의 token이 gate를 거친 residual로 action expert에 더해진다.
  locator: Fig. 2
  source: https://arxiv.org/html/2611.21057v3#S3.F2
- image: /paper/p/2611.21057/images/witac-contact-rollouts.png
  alt:
    en: Battery insertion and USB extraction rollouts that start from the same state. WiTac-NW fails in the top rows and WiTac succeeds in the bottom rows.
    ko: 같은 상태에서 시작한 battery insertion과 USB extraction rollout. 위쪽 WiTac-NW는 실패하고 아래쪽 WiTac은 성공한다.
  caption:
    en: Compare the two rows in each panel, which start from the same state. WiTac-NW rotates the battery out of alignment and lifts its fingers without extracting the plug. Across 20 GR00T trials, misalignment failures fell from 4 to 1 and extraction rose from 60% to 95% (Table 2).
    ko: 각 panel의 위아래 줄은 같은 상태에서 시작한다. WiTac-NW는 battery를 돌려 alignment를 놓치고, plug를 뽑지 못한 채 손가락을 뗀다. GR00T 20회 평가에서 misalignment failure는 4회에서 1회로 줄었고 extraction success rate는 60%에서 95%로 올랐다(Table 2).
  locator: Fig. 3
  source: https://arxiv.org/html/2611.21057v3#S4.F3
published_on: 2026-11-16
---

## At a Glance

- **Problem.** The same fingertip load can call for different corrections depending on how a battery sits in its slot. Deformation alone does not show that alignment, and VLAs that add touch as a separate stream leave the policy to relate it to the camera image.
- **Contribution.** WiTac is a pretrained encoder that combines ten fingertip tactile histories, hand kinematics and both wrist-camera images into one contact token per finger. The frozen encoder conditions the action expert of GR00T N1.7 or π₀.₅.
- **Novelty.** Tactile tokens query wrist-camera patch features through cross-attention before the policy sees them. Pretraining also asks the ten tokens to recover masked wrist features and to predict how fingertip wrench will change under upcoming actions.
- **Evidence.** On four real bimanual tasks with 20 trials each, GR00T N1.7 averaged 37.5% as the base policy, 47.5% with the wrist-free WiTac-NW and 66.3% with WiTac. For π₀.₅ the averages were 43.8%, 51.3% and 58.8%. Feeding the same wrist features through a separate branch reached 50.0%.
- **Limitation.** The study covers one robot and four tasks with 20 trials per condition and reports no training seeds or success-rate intervals. No variant removes touch while keeping wrist fusion, so the results show the value of fusing wrist vision into touch rather than the value of touch alone.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

At every 30 Hz decision step, WiTac turns about half a second of each fingertip's tactile history into one token that also reflects what the wrist cameras see. [Section 3](https://arxiv.org/html/2611.21057v3#S3)

| Step | What to implement |
| --- | --- |
| Input | One 240×240 scalar deformation map per fingertip at frame offsets −14, −12, …, 0 (eight frames at 30 Hz). Both wrist fisheye RGB images, resized to 256×320. The 65D joint state. Each fingertip pose in its own wrist frame, computed by forward kinematics. |
| Tactile tokens | A spatial backbone initialized from the SharpaWave Deform Encoder maps each frame to 512 dimensions. Causal temporal convolutions reduce the eight frames to one 512D feature per finger. Project to 768 dimensions, apply FiLM conditioned on the Fourier-encoded fingertip pose, then add a projection of the joint state. |
| Wrist fusion | A frozen DINOv3 ViT-B/16 yields 640 patch features from the two views, tagged with camera-ID and 2D position embeddings. Each of two blocks (8 heads, width 768) runs finger self-attention, then cross-attention with tactile tokens as queries and wrist patches as keys and values, then an FFN. The output is the contact tokens `C_t`, shaped 10×768. |
| Policy injection | Project `C_t` to the action-expert width. In alternating action-expert blocks, add `g · CrossAttn(X, P(C_t))` to the action features `X`. A shared gate averages the valid tokens and outputs one scalar per block in [0.05, 1]. The VLA keeps its own inputs: head stereo RGB, wrist RGB, the instruction and the joint state. |
| Output | A chunk of relative joint-angle actions for all 65 joints, 40 steps on GR00T N1.7 and 25 on π₀.₅. |

**Pretraining.** WiTac is pretrained on SharpaDex v1.0, about 300 hours of synchronized teleoperation across 59 tasks, split 98/2% by episode. Five heads read `C_t` and are removed after pretraining. [Appendix A.1](https://arxiv.org/html/2611.21057v3#A1.SS1)

| Head | Target | Loss (weight) |
| --- | --- | --- |
| Contact descriptor | Contact area, intensity and 2D center per finger at time t | Smooth L1 (0.05) |
| Deformation change | `T_t − T_{t−k}` at 64×64, k ∈ {4, 8, 14} | Balanced L1 (0.10) |
| Fingertip motion | Wrist-frame `x_t − x_{t−k}`, k ∈ {2, 6, 10, 14} | Smooth L1 (0.05) |
| Masked visual recovery | DINOv3 features at masked positions after hiding 50% of hand–object patch blocks, decoded from `C_t` and the visible features | LayerNorm MSE (0.10) |
| Wrench response | Per-finger 6D wrench change `w_{t+h} − w_t` given the future action prefix, h ∈ {4, 8, 16} | Smooth L1 (0.10) |

Gradients update the tactile encoders and fusion blocks, and DINOv3 stays frozen (30k steps, batch 1,024, AdamW, learning rate 1e-5 for the spatial backbone and 1e-4 elsewhere). Future actions enter only the wrench decoder, so `C_t` depends on observations up to time t. Because the full wrist features also enter fusion, the masked head trains recovery through the ten-token bottleneck rather than inpainting.

**Policy training and inference.** Freeze WiTac. Train the action expert and the new interface with the base policy's flow-matching loss plus 0.02 × binary cross-entropy between each gate and a contact label `y_t`. The label comes from the fraction of active pixels on the thumb, index and middle fingertips of both hands. Each task uses 200 exoskeleton-teleoperated demonstrations and 30 epochs. On π₀.₅ the backbone learns at 2.5e-5 and the new modules at 1e-4, and GR00T uses 1e-4. Each policy call encodes the current eight-frame touch window, wrist images and joint state. The paper does not say how many steps of a chunk run before the next call. [Appendix A.2](https://arxiv.org/html/2611.21057v3#A1.SS2)

## Evidence

**Real robot.** The authors used a Sharpa North with two Sharpa Wave hands: 7 joints per arm, 22 per hand, 2 head and neck joints and 5 lower-body joints. Their four bimanual tasks do not appear in SharpaDex. The robot seats a battery in a holder, wipes the inside of a bowl with a sponge, pulls a USB plug from a power strip and reinserts it, and turns a key to open a cabinet. Every method was fine-tuned on the same 200 demonstrations per task and run 20 times per task, so 5 points equals one trial. [Setup](https://arxiv.org/html/2611.21057v3#S4.SS1)

| Policy | Battery · Bowl · USB · Cabinet (%) | Average |
| --- | --- | ---: |
| GR00T N1.7 | 30 · 40 · 10 · 70 | 37.5% |
| + WiTac-NW (no wrist fusion) | 45 · 60 · 5 · 80 | 47.5% |
| + VT-MUSE encoder, same pretraining data | 40 · 70 · 15 · 75 | 50.0% |
| + WiTac | **55 · 80 · 40 · 90** | **66.3%** |
| π₀.₅ | 55 · 65 · 10 · 45 | 43.8% |
| + WiTac-NW | 60 · 65 · 15 · 65 | 51.3% |
| + WiTac | **70 · 75 · 20 · 70** | **58.8%** |
| FTP-1 / T-Rex (standalone tactile policies) | 40 · 55 · 5 · 60 / 45 · 65 · 15 · 75 | 40.0% / 50.0% |

The largest gap is USB reinsertion on GR00T, with 1 of 20 successes for WiTac-NW and 8 of 20 for WiTac. In the contact stages of 20 GR00T trials, battery misalignment failures fell from 7 (base) and 4 (WiTac-NW) to 1. USB extraction rose from 50% and 60% to 95%. [Table 1](https://arxiv.org/html/2611.21057v3#S4.T1) · [Table 2](https://arxiv.org/html/2611.21057v3#S4.T2)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

**Ablations on GR00T N1.7.** Each variant uses the same 200 demonstrations, 30 epochs and 20 trials per task. [Table 5](https://arxiv.org/html/2611.21057v3#S4.T5)

| Variant | What changes | Average |
| --- | --- | ---: |
| Separate injection | WiTac-NW tokens and frozen DINOv3 wrist tokens enter the action expert through two parallel cross-attention branches | 50.0% |
| Without pretraining | The Deform Encoder stays frozen and the other WiTac modules train with the policy | 53.8% |
| Without visual recovery | Pretrained with wrist cross-attention but without the masked head | 58.8% |
| Full WiTac | Pretraining, visual recovery and fusion before injection together | 66.3% |

**Offline probes.** On 25 contact-matched test pairs per task, a linear probe predicting the direction of the next joint adjustment scored the highest cosine on WiTac features in all four tasks. On battery insertion it reached 0.7325, against 0.6794 for WiTac-NW and 0.6814 for DINO. [Table 4](https://arxiv.org/html/2611.21057v3#S4.T4) Under Gaussian tactile noise (σ = 3 on a 0–255 scale), feature drift was 35.6–44.1% lower than WiTac-NW's. Action error fell on all four GR00T tasks but rose slightly on two π₀.₅ tasks. [Table 3](https://arxiv.org/html/2611.21057v3#S4.T3)

## Further Analysis

The design to take from WiTac is to fuse touch with wrist vision inside a pretrained encoder, where tactile tokens query wrist features, rather than leave that fusion to the action expert. The base policies and WiTac-NW already see the wrist cameras through the VLM, so the comparison tests where wrist vision meets touch, not whether it is available.

**Limitation.** The authors cite one platform, four tasks and the use of only the current wrist frame. [Section 5](https://arxiv.org/html/2611.21057v3#S5) Reading Table 5, full WiTac differs from separate injection (66.3% vs 50.0%) in both fusion location and masked visual recovery. The variant that differs mainly in fusion location, WiTac without visual recovery, reached 58.8%, seven more successes out of 80 trials. [Table 5](https://arxiv.org/html/2611.21057v3#S4.T5)

**Proposed check.** Pretrain a variant that keeps kinematics, wrist cross-attention, every pretraining objective and the gated interface but replaces the tactile maps with constants. Evaluate it alongside WiTac and WiTac-NW on the four tasks with several training seeds and report intervals for the success-rate differences. This would measure what touch adds once wrist fusion is in place.

### Related Papers

- [How TacInno encodes contact changes that vision misses](/paper/p/2611.26405/)
- [How EvoTac-VLA combines tactile history and predicted contact](/paper/p/2612.09116/)
- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)

<!-- paper:ko -->


## 한눈에 보기

- **문제.** 손끝에 비슷한 load가 걸려도 battery가 slot에 어떻게 놓였는지에 따라 필요한 correction이 다르다. Deformation만으로는 이 alignment를 알 수 없고, touch를 별도 stream으로 넣는 VLA는 tactile 정보와 camera 영상을 연결하는 일을 policy에 맡긴다.
- **기여.** WiTac은 열 손가락의 tactile history, hand kinematics, 양쪽 wrist camera 영상을 손가락당 contact token 하나로 묶는 pretrained encoder다. Freeze한 encoder가 GR00T N1.7 또는 π₀.₅의 action expert를 conditioning한다.
- **Novelty.** Policy에 들어가기 전에 tactile token이 cross-attention으로 wrist camera의 patch feature를 query한다. Pretraining에서는 token 10개로 가려진 wrist feature를 복원하고, 이후 action에 따라 fingertip wrench가 어떻게 변할지도 예측하게 한다.
- **검증.** 실제 양손 task 네 개를 task당 20회 평가했을 때 GR00T N1.7의 평균 success rate는 base 37.5%, wrist fusion을 뺀 WiTac-NW 47.5%, WiTac 66.3%였다. π₀.₅는 각각 43.8%, 51.3%, 58.8%였다. 같은 wrist feature를 별도 branch로 넣으면 50.0%였다.
- **한계.** Robot 한 대와 task 네 개, 조건당 20회로 평가했고 training seed나 interval은 보고하지 않았다. Wrist fusion을 유지한 채 touch만 뺀 variant가 없어서, 이 결과는 touch 자체의 기여보다 touch에 wrist 영상을 결합한 효과를 보여준다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## Contact token을 만들고 policy에 넣는 과정

WiTac은 30 Hz decision step마다 손가락별로 약 0.5초 동안의 tactile history를 wrist camera 영상과 결합해 token 하나로 만든다. [Section 3](https://arxiv.org/html/2611.21057v3#S3)

| 단계 | 구현에 필요한 내용 |
| --- | --- |
| Input | 손끝마다 240×240 scalar deformation map을 frame offset −14, −12, …, 0에서 읽는다(30 Hz에서 8 frame). 양쪽 wrist fisheye RGB는 256×320으로 resize한다. 65D joint state, 그리고 forward kinematics로 구한 각 손끝의 pose를 해당 wrist frame 기준으로 함께 넣는다. |
| Tactile token | SharpaWave Deform Encoder로 initialize한 spatial backbone이 frame마다 512차원 feature를 만든다. Causal temporal convolution이 8 frame을 손가락당 512차원 feature 하나로 압축한다. 768차원으로 projection한 뒤 Fourier-encoded fingertip pose로 FiLM을 적용하고 joint state의 projection을 더한다. |
| Wrist fusion | Freeze한 DINOv3 ViT-B/16이 두 view에서 patch feature 640개를 뽑고 camera-ID와 2D position embedding을 붙인다. Block 두 개(8 head, width 768)는 각각 finger self-attention, tactile token을 query로·wrist patch를 key와 value로 쓰는 cross-attention, FFN 순서로 계산한다. 출력은 10×768 크기의 contact token `C_t`다. |
| Policy injection | `C_t`를 action expert의 hidden width로 projection한다. 하나 걸러 하나씩 고른 action expert block에서 action feature `X`에 `g · CrossAttn(X, P(C_t))`를 더한다. 공유 gate는 유효한 token을 평균해 block마다 [0.05, 1] 범위의 scalar 하나를 낸다. VLA 자체 input인 head stereo RGB, wrist RGB, instruction, joint state는 그대로 둔다. |
| Output | 65개 joint 전체의 relative joint-angle action chunk를 낸다. 길이는 GR00T N1.7에서 40 step, π₀.₅에서 25 step이다. |

**Pretraining.** WiTac은 SharpaDex v1.0에서 pretraining한다. 59개 task에 걸친 약 300시간 분량의 동기화된 teleoperation data이고, episode 기준으로 98/2%로 나눴다. Head 다섯 개가 `C_t`를 읽으며 pretraining이 끝나면 제거한다. [Appendix A.1](https://arxiv.org/html/2611.21057v3#A1.SS1)

| Head | Target | Loss (weight) |
| --- | --- | --- |
| Contact descriptor | 시점 t에서 손가락별 contact area, intensity, 2D center | Smooth L1 (0.05) |
| Deformation change | 64×64 크기의 `T_t − T_{t−k}`, k ∈ {4, 8, 14} | Balanced L1 (0.10) |
| Fingertip motion | Wrist frame 기준 `x_t − x_{t−k}`, k ∈ {2, 6, 10, 14} | Smooth L1 (0.05) |
| Masked visual recovery | Hand–object 영역 patch block의 50%를 가린 위치의 DINOv3 feature. `C_t`와 보이는 feature로 decode한다 | LayerNorm MSE (0.10) |
| Wrench response | 미래 action prefix가 주어졌을 때 손가락별 6D wrench 변화 `w_{t+h} − w_t`, h ∈ {4, 8, 16} | Smooth L1 (0.10) |

Gradient는 tactile encoder와 fusion block을 update하고 DINOv3는 freeze한다(30k step, batch 1,024, AdamW, spatial backbone의 learning rate 1e-5, 나머지 1e-4). 미래 action은 wrench decoder에만 들어가므로 `C_t`는 시점 t까지의 observation에만 의존한다. 전체 wrist feature도 fusion에 들어가기 때문에 masked head는 가려진 영역의 inpainting이 아니라 token 10개라는 bottleneck을 거친 복원을 학습한다.

**Policy training과 inference.** WiTac을 freeze한다. Action expert와 새 interface는 base policy의 flow-matching loss에 0.02 × binary cross-entropy를 더해 학습한다. 이 BCE는 각 gate를 contact label `y_t`에 맞추며, `y_t`는 양손 엄지·검지·중지 손끝의 active pixel 비율로 정한다. Task마다 exoskeleton teleoperation demonstration 200개로 30 epoch 학습한다. π₀.₅는 backbone의 learning rate가 2.5e-5, 새 module이 1e-4이고 GR00T는 1e-4다. Policy를 호출할 때마다 현재의 8-frame touch window, wrist image, joint state를 encode한다. 한 chunk에서 몇 step을 실행한 뒤 다음 호출을 하는지는 논문에 나와 있지 않다. [Appendix A.2](https://arxiv.org/html/2611.21057v3#A1.SS2)

## 실제 로봇과 ablation 결과

**Real robot.** 저자들은 Sharpa Wave 손 두 개를 단 Sharpa North를 사용했다. Joint는 팔마다 7개, 손마다 22개, head와 neck 2개, lower body 5개다. 저자들이 정한 양손 task 네 개는 SharpaDex에 없다. Battery를 holder에 끼우고, sponge로 bowl 안쪽을 닦고, power strip에서 USB plug를 뽑아 다시 꽂고, 열쇠를 돌려 cabinet을 연다. 모든 방법을 task당 같은 demonstration 200개로 fine-tuning하고 task마다 20회 실행했으므로 5%p가 1회에 해당한다. [실험 setup](https://arxiv.org/html/2611.21057v3#S4.SS1)

| Policy | Battery · Bowl · USB · Cabinet (%) | 평균 |
| --- | --- | ---: |
| GR00T N1.7 | 30 · 40 · 10 · 70 | 37.5% |
| + WiTac-NW (wrist fusion 없음) | 45 · 60 · 5 · 80 | 47.5% |
| + VT-MUSE encoder, 같은 pretraining data | 40 · 70 · 15 · 75 | 50.0% |
| + WiTac | **55 · 80 · 40 · 90** | **66.3%** |
| π₀.₅ | 55 · 65 · 10 · 45 | 43.8% |
| + WiTac-NW | 60 · 65 · 15 · 65 | 51.3% |
| + WiTac | **70 · 75 · 20 · 70** | **58.8%** |
| FTP-1 / T-Rex (standalone tactile policy) | 40 · 55 · 5 · 60 / 45 · 65 · 15 · 75 | 40.0% / 50.0% |

차이가 가장 큰 task는 GR00T의 USB reinsertion으로, WiTac-NW는 20회 중 1회, WiTac은 8회 성공했다. GR00T 20회의 contact 단계를 보면 battery misalignment failure는 base 7회, WiTac-NW 4회에서 WiTac 1회로 줄었다. USB extraction success rate는 50%, 60%에서 95%로 올랐다. [Table 1](https://arxiv.org/html/2611.21057v3#S4.T1) · [Table 2](https://arxiv.org/html/2611.21057v3#S4.T2)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

**GR00T N1.7에서의 ablation.** 모든 variant는 같은 demonstration 200개, 30 epoch, task당 20회 평가를 쓴다. [Table 5](https://arxiv.org/html/2611.21057v3#S4.T5)

| Variant | 바뀐 점 | 평균 |
| --- | --- | ---: |
| Separate injection | WiTac-NW token과 freeze한 DINOv3 wrist token을 두 개의 병렬 cross-attention branch로 action expert에 넣는다 | 50.0% |
| Pretraining 없음 | Deform Encoder는 freeze하고 나머지 WiTac module을 policy와 함께 학습한다 | 53.8% |
| Visual recovery 없음 | Wrist cross-attention은 유지하고 masked head 없이 pretraining한다 | 58.8% |
| Full WiTac | Pretraining, visual recovery, injection 전 fusion을 모두 포함한다 | 66.3% |

**Offline probe.** Task마다 contact가 비슷한 test pair 25개에서 다음 joint adjustment의 방향을 linear probe로 예측했을 때, 네 task 모두 WiTac feature의 cosine이 가장 높았다. Battery insertion에서는 WiTac 0.7325, WiTac-NW 0.6794, DINO 0.6814였다. [Table 4](https://arxiv.org/html/2611.21057v3#S4.T4) Tactile input에 Gaussian noise(0–255 기준 σ = 3)를 넣으면 WiTac의 feature drift는 WiTac-NW보다 35.6–44.1% 작았다. Action error는 GR00T의 네 task에서 모두 줄었지만 π₀.₅에서는 두 task에서 조금 늘었다. [Table 3](https://arxiv.org/html/2611.21057v3#S4.T3)

## 추가 분석

WiTac에서 가져갈 설계는 touch와 wrist 영상의 fusion을 action expert에 맡기지 않고, pretrained encoder 안에서 tactile token이 wrist feature를 query하게 하는 것이다. Base policy와 WiTac-NW도 VLM을 통해 wrist camera를 이미 보므로, 이 비교는 wrist 영상이 있는지가 아니라 어디에서 touch와 결합하는지를 시험한다.

**한계.** 저자들은 platform 하나, task 네 개, 현재 frame의 wrist image만 쓴 점을 한계로 든다. [Section 5](https://arxiv.org/html/2611.21057v3#S5) Table 5를 보면 full WiTac과 separate injection(66.3% 대 50.0%)은 fusion 위치와 masked visual recovery가 함께 다르다. 주로 fusion 위치만 다른 visual recovery 없는 WiTac은 58.8%로, 80회 중 7회 더 성공했다. [Table 5](https://arxiv.org/html/2611.21057v3#S4.T5)

**확인 제안.** Kinematics, wrist cross-attention, 모든 pretraining objective와 gated interface는 그대로 두고 tactile map만 상수로 바꾼 variant를 pretraining한다. 네 task에서 WiTac, WiTac-NW와 함께 여러 training seed로 평가하고 success rate 차이의 interval을 보고하면, wrist fusion이 있을 때 touch가 더하는 정보를 측정할 수 있다.

### 관련 논문

- [TacInno가 시각으로 설명되지 않는 접촉 변화를 부호화하는 방법](/paper/p/2611.26405/)
- [EvoTac-VLA가 촉각 이력과 미래 접촉 예측을 결합하는 방법](/paper/p/2612.09116/)
- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
