---
layout: paper-brief
nav_exclude: true
section: paper
title: "TacInno: Teaching Vision-Language-Action Models the Contact Dynamics Beyond Vision and Action"
description: "TacInno encodes contact changes that cameras and actions miss in 16 bits. A VLA trained to predict this code scored 70.5% on four real tasks versus 61.5% for SimpleTouch."
paper_id: arxiv:2611.26405
permalink: /paper/p/2611.26405/
comment_id: paper-2611.26405
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2026-11-19
language: en
comments: true
authors: [Weile Li, Yunfan Lou, Muqing Shi, Zihao Zhang, Zhenbiao Huang, Boxian Yao, Xiyu Zhu, Zhibo Pang]
affiliations: [ShanghaiTech University, "Institute of AI for Industries (IAII), Chinese Academy of Sciences", Peking University, Washington University in St. Louis, Beijing FiveAges Technology]
venue: "arXiv, 2026"
paper_version: v3
paper_url: https://arxiv.org/abs/2611.26405v3
aliases: [TacInno, TacInno-VLA, tactile innovation]
resource_links:
  - {label: Project, url: "https://tacinno.github.io/"}
  - {label: Code, url: "https://github.com/LisavilaLee/TacInno"}
  - {label: Weights, url: "https://huggingface.co/Lisavila/TacInno-VLA"}
  - {label: Simulation demos, url: "https://huggingface.co/datasets/Lisavila/TacInno-UniVTAC-Demos"}
summary: "TacInno compresses the future tactile change that camera images and executed actions cannot explain into a 16-bit code and trains a π₀.₅ policy to predict it as an auxiliary target. It averaged 87.5% on six UniVTAC simulation tasks and 70.5% on four real Franka tasks, against 76.8% and 61.5% for the strongest visuo-tactile baseline, SimpleTouch."
summary_ko: "TacInno는 camera image와 executed action으로 설명되지 않는 미래 tactile 변화를 16-bit code로 압축하고, π₀.₅ policy가 이 code를 auxiliary target으로 예측하도록 학습한다. UniVTAC simulation 6개 task에서 평균 87.5%, 실제 Franka 4개 task에서 70.5%를 기록해 가장 강한 visuo-tactile baseline인 SimpleTouch(76.8%, 61.5%)보다 높았다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, artifact.policy, artifact.training-recipe, learning.imitation-learning, release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.open-data]
featured_tags: [lineage.pi0-5-based, bench.univtac, probe.input-perturbation, metric.real-robot-success-rate]
conditions:
  - label: "TacInno-VLA training · π₀.₅ with a 60-token tactile branch · flow loss plus code and contact-state losses"
    source: "Section 3.3, Appendix B.3 and Table 5"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, adapt.module-addition, adapt.input-extension, trainstage.fine-tuning, backbone.transformer, fusion.token-injection, mechanism.flow-matching, objective.velocity-prediction, execution.action-chunking, inference.multi-step, action.joint-position, action.gripper-command, modality.rgb, modality.language, modality.proprioception, cameraview.wrist-camera, cameraview.multi-view]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, signal.marker-flow, use.policy-input, stage.training-and-inference]
  - label: "TacInno tokenizer · conditional VQ encoder–decoder over steps t to t+15 · frozen DINOv2-Base image features"
    source: "Section 3.2 and Appendix B.2"
    tags: [methodrole.proposed-method, backbone.transformer, objective.reconstruction, objective.forward-dynamics, modelname.dinov2, family.vision-encoder, adapt.frozen-backbone, modality.rgb]
    sensors:
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, signal.marker-flow, use.training-target, stage.training-only]
  - label: "UniVTAC simulation · Isaac Sim, two Taxim-rendered tactile sensors · six tasks · TacInno-VLA 87.5%"
    source: "Table 1 and Section 4.1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, sim.isaac-sim, bench.univtac, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, eef.parallel-gripper, task.insertion, task.grasping, task.pick-and-place, datasource.simulation-data, collectionmethod.scripted-collection, ablation.with-touch]
    sensors: &sim_touch
      - [modality.touch, sensor.optical-tactile, signal.indentation-map, signal.marker-flow, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC simulation · six tasks · SimpleTouch 76.8%, N₀-VTLA 75.3%"
    source: "Table 1"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, bench.univtac, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, ablation.with-touch]
    sensors: *sim_touch
  - label: "UniVTAC simulation · six tasks · FTP-1 74.2%, FTP-π₀.₅ 60.2%"
    source: "Table 1"
    tags: [methodrole.baseline, modelname.ftp-1, modelname.pi0-5, evalenv.simulation, sim.isaac-sim, bench.univtac, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, eef.parallel-gripper, ablation.with-touch]
    sensors: *sim_touch
  - label: "UniVTAC simulation · six tasks · UniVTAC-ACT 40.5%"
    source: "Table 1"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, sim.isaac-sim, bench.univtac, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, ablation.with-touch]
    sensors: *sim_touch
  - label: "UniVTAC simulation · six tasks · multi-task π₀.₅ without touch 47.5%"
    source: "Table 1 and Appendix C"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, sim.isaac-sim, bench.univtac, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, traincoverage.multi-task-training, eef.parallel-gripper, ablation.without-touch]
  - label: "UniVTAC Lift Can and Lift Bottle · tokenizer without image and action conditions · 62.0% vs 83.0%"
    source: "Tables 2 and 9"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, bench.univtac, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, task.grasping]
    sensors: *sim_touch
  - label: "UniVTAC Lift Can · tactile-off test on 100 paired seeds · TacInno-VLA 88% to 0%"
    source: "Tables 3 and 7"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.simulation, sim.isaac-sim, bench.univtac, probe.input-perturbation, ablation.without-touch, protocol.closed-loop-rollout, protocol.open-loop-prediction, statistics.paired-trials, metric.success-rate, task.grasping]
  - label: "UniVTAC Lift Can · tactile-off test on 100 paired seeds · FTP-1 94% to 80%"
    source: "Tables 3 and 7"
    tags: [methodrole.baseline, modelname.ftp-1, evalenv.simulation, sim.isaac-sim, bench.univtac, probe.input-perturbation, ablation.without-touch, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, task.grasping]
  - label: "Real robot · Franka FR3, parallel gripper, one Xense fingertip sensor · four tasks · TacInno-VLA 70.5%"
    source: "Table 4 and Appendix F"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, evalenv.real-robot, armmodel.franka-research-3, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, cameraview.external-camera, cameraview.wrist-camera, task.wiping, task.insertion, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.teleoperation, ablation.with-touch]
    sensors: &real_touch
      - [modality.touch, sensor.optical-tactile, sensormodel.xense, site.fingertip, signal.indentation-map, signal.marker-flow, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Real robot · four tasks · SimpleTouch 61.5%, FTP-1 58.5%"
    source: "Table 4"
    tags: [methodrole.baseline, modelname.ftp-1, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, protocol.closed-loop-rollout, metric.success-rate, ablation.with-touch]
    sensors: *real_touch
  - label: "Real robot · four tasks · TacInno-VLA without the code loss 47.5%"
    source: "Table 4"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, ablation.with-touch]
    sensors: *real_touch
  - label: "Real robot · four tasks · TacInno-VLA trained without touch 51.5%"
    source: "Table 4"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate, ablation.without-touch]
  - label: "Real robot · four tasks · tactile-off test 40.0%"
    source: "Table 4"
    tags: [methodrole.ablation, evalenv.real-robot, armmodel.franka-research-3, eef.parallel-gripper, probe.input-perturbation, protocol.closed-loop-rollout, metric.success-rate, ablation.without-touch]
  - label: "Public real-robot deployment · 32-step chunk, rows 1–10 executed at 10 Hz · one Xense reading fed to both tactile slots"
    source: "Real-robot guide, code commit e3c81f9"
    tags: [methodrole.proposed-method, evalenv.real-robot, execution.action-chunking, execution.receding-horizon, repro.hyperparameters]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.xense, site.fingertip, origin.measured, use.policy-input, stage.inference-only]
  - label: "Public checkpoints · one policy per simulated task and one shared policy for the four real tasks"
    source: "Hugging Face model repository, revision e87fde5"
    tags: [methodrole.proposed-method, traincoverage.single-task-training, traincoverage.multi-task-training]
figures:
  - image: /paper/p/2611.26405/images/tacinno-tokenizer.png
    alt:
      en: "Encoder and decoder Transformers over frames t to t+15 with tactile, image and executed-action tokens, a four-token code from per-token codebooks, and predicted versus true future tactile change."
      ko: "t부터 t+15까지의 frame에서 tactile·image·executed action token을 받는 encoder와 decoder, token별 codebook에서 고른 4-token code, 예측한 미래 tactile 변화와 정답."
    caption:
      en: "The encoder on the left sees touch at all four frames, but only the queries at t+15 become the code. The decoder on the right sees touch only at t and rebuilds the later change from the code plus images and actions. The lower-left panel shows that without these conditions the code would have to carry the whole change."
      ko: "왼쪽 encoder는 네 frame의 touch를 모두 보지만 code가 되는 것은 t+15 frame의 query뿐이다. 오른쪽 decoder는 t 시점의 touch만 받고, 이후 변화를 code와 image·action으로 복원한다. 왼쪽 아래는 condition이 없으면 code가 tactile 변화 전체를 담아야 한다는 점을 보여 준다."
    locator: Fig. 2
    source: https://arxiv.org/html/2611.26405v3#S3.F2
  - image: /paper/p/2611.26405/images/tacinno-policy.png
    alt:
      en: "π₀.₅ action expert with proprioception, tactile tokens, four code queries and noisy actions, an attention-mask grid, training-only contact-state and code heads, and deployment without the tokenizer or heads."
      ko: "Proprioception·tactile token·code query 4개·noisy action을 받는 π₀.₅ action expert, attention mask 표, 학습 때만 쓰는 contact-state head와 code head, tokenizer와 head를 뺀 deployment 구성."
    caption:
      en: "In the mask, the queries column is filled only in the queries' own row, so action tokens never read the code queries. The code loss can change actions only through the shared tactile tokens. Everything in the orange box is removed at deployment."
      ko: "Attention mask에서 queries 열은 queries 자신의 행에만 채워져 있어 action token이 code query를 읽지 못한다. 따라서 code loss는 공유하는 tactile token을 거쳐서만 action에 영향을 준다. 주황색 상자 안의 구성 요소는 deployment에서 제거한다."
    locator: Fig. 3
    source: https://arxiv.org/html/2611.26405v3#S3.F3
  - image: /paper/p/2611.26405/images/tacinno-innovation-timeline.png
    alt:
      en: "Held-out simulated Lift Can demonstration with camera frames, the true tactile change, the part explained by images and actions, the part added by the code, and a timeline of change size, code-explained fraction and can tilt."
      ko: "Hold-out한 simulation Lift Can 시연의 camera frame, 실제 tactile 변화, image와 action으로 설명되는 부분, code가 더하는 부분, 그리고 변화 크기·code 설명 비율·캔 기울기의 시간 변화."
    caption:
      en: "Compare the orange curve with the dashed tilt. The code explains most of the tactile change just before contact and when the can starts to turn (c), and little once the turn is visible to the camera (d). Gray is the size of the change."
      ko: "주황색 곡선과 점선으로 그린 기울기를 비교하면 된다. Code는 접촉 직전과 캔이 돌기 시작하는 순간(c)에 tactile 변화의 대부분을 설명하고, 회전이 camera에 보이면(d) 거의 설명하지 않는다. 회색은 tactile 변화의 크기다."
    locator: Fig. 4
    source: https://arxiv.org/html/2611.26405v3#S4.F4
---

## At a Glance

- **Problem.** Adding touch to a VLA gives inconsistent gains. Much of the tactile change, such as gel deformation as the gripper closes, can be predicted from camera images and the commanded motion, so an action loss can ignore touch and a loss on all future touch is dominated by the predictable part. In the authors' test, FTP-1 still succeeded in 80 of 100 seeded Lift Can episodes after touch was replaced by a no-contact frame (94 with touch).
- **Contribution.** TacInno defines *tactile innovation*, the part of the next 15 steps of tactile change that images and executed actions do not explain, and uses it only as a training target for a π₀.₅ policy.
- **Novelty.** A VQ tokenizer gives both its encoder and decoder the images and executed actions, so its 16-bit code (4 tokens × 16 values) carries only what those conditions miss. An attention mask keeps action tokens from reading the code queries, so the code loss acts through the shared tactile tokens.
- **Evidence.** On six UniVTAC simulation tasks with 50 demonstrations and 100 seeded episodes each, TacInno-VLA averaged 87.5% against 76.8% for SimpleTouch and 74.2% for FTP-1. On a Franka FR3 with one Xense fingertip sensor, four tasks and 50 trials each, it reached 70.5% against 61.5%, and the same model trained without the code loss reached 47.5%.
- **Limitation.** Baselines ran with their released execution horizons, and most ablations cover two lifting tasks with one training seed. The real gripper has one sensor whose reading fills both tactile slots.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

TacInno first trains a tokenizer that labels every demonstration frame with a code, then fine-tunes π₀.₅ with that code as an extra target. Only the policy runs on the robot. [Section 3](https://arxiv.org/html/2611.26405v3#S3)

**Inputs.** Each gel yields a 96 × 128 indentation map and a two-channel marker displacement field interpolated from 63 markers, so two sensors give a 2 × 3 × 96 × 128 tactile observation. An executed action is the joint target sent at step t+i minus the current state at t, which holds seven arm joints and the gripper opening. [Appendix B.1](https://arxiv.org/html/2611.26405v3#A2.SS1)

1. **Label each frame with a code.** The window holds frames t, t+5, t+10 and t+15. Each frame has 96 tactile tokens, 32 image tokens from a frozen DINOv2-Base over the head and wrist cameras, 5 executed-action tokens and 4 learnable queries, all of width 384. A six-block spatial-temporal Transformer encoder with causal attention over time turns the queries of frame t+15 into four 32-D vectors, and each vector snaps to its own 16-entry codebook. The decoder receives the touch at t, the code and the same images and actions, with mask tokens in place of later touch, and predicts the cumulative tactile change from t to t+5, t+10 and t+15. Training uses an L1 loss weighted 5× on pixels in contact, plus the VQ codebook loss and 0.25 × the commitment loss. [Section 3.2](https://arxiv.org/html/2611.26405v3#S3.SS2) · [Appendix B.2](https://arxiv.org/html/2611.26405v3#A2.SS2)
2. **Train the policy to predict the code.** Three token groups precede the noisy action tokens in π₀.₅'s 300M action expert: 8 proprioception tokens for joints from t−7 to t, 60 tactile tokens (frames t−8, t−4 and t, 10 tokens per sensor and frame from a two-layer Transformer) and 4 code queries. Each query classifies one code token. A contact-state head on the tactile encoder regresses 14 contact properties per sensor, including shear, torsion, contact area and indentation, plus a contact flag. The loss is L_flow + 0.467 L_contact + 0.119 L_code, with weights chosen so that each auxiliary term starts at 15% of the flow loss. The whole policy is fine-tuned from π₀.₅ for 17k–20k steps at batch size 64. [Section 3.3](https://arxiv.org/html/2611.26405v3#S3.SS3) · [Appendix B.3](https://arxiv.org/html/2611.26405v3#A2.SS3)
3. **Run without the code.** The tokenizer and both heads are removed. The queries remain in the sequence so that positions do not shift, but no token attends to them. Ten Euler steps produce a 32-step chunk of arm joint-target offsets from the current joints plus an absolute gripper opening. The deployed model adds 5.38M parameters to π₀.₅, and one chunk takes 212 ms against 173 ms on an H200. The released real-robot client runs at 10 Hz and executes rows 1–10 of each chunk before it reads new images, joints and touch. [Table 6](https://arxiv.org/html/2611.26405v3#A2.T6) · [Real-robot guide](https://github.com/LisavilaLee/TacInno/blob/e3c81f9121b27cf13dab176b7c9f99aef33f3afc/docs/en/real_robot.md)

{% assign policy = page.figures[1] %}
{% include paper-figure.html figure=policy lang="en" %}

## Evidence

In simulation, every policy trained on the same 50 demonstrations per task, and each baseline used its authors' code and default configuration. Evaluation used 100 seeds per task that did not overlap with the demonstration seeds. On the robot, 45 of 50 teleoperated demonstrations per task were used for training, and each policy ran 50 trials per task under one success criterion. [Section 4.1](https://arxiv.org/html/2611.26405v3#S4.SS1) · [Appendix C](https://arxiv.org/html/2611.26405v3#A3)

| Setting and task | Comparison | Success rate |
| --- | --- | --- |
| **Simulation · UniVTAC** in Isaac Sim with two Taxim-rendered optical sensors. Insert Hole, Insert Tube, Lift Bottle, Lift Can, Pull-out Key, Put Bottle. | Visuo-tactile baselines retrained on the same demos. π₀.₅ fine-tuned without touch as a multi-task policy. | Six-task average: TacInno-VLA **87.5%**, SimpleTouch 76.8%, N₀-VTLA 75.3%, FTP-1 74.2%, π₀.₅ 47.5%. TacInno-VLA's lowest task was 75%. [Table 1](https://arxiv.org/html/2611.26405v3#S3.T1) |
| **Same · Lift Can and Lift Bottle.** | One design changed at a time, with the same recipe and seeds. | Full model **83.0%**. Tokenizer without image and action conditions 62.0%, with images only 69.5%. Action tokens allowed to read the queries 68.0%. No code loss 76.0%. [Table 2](https://arxiv.org/html/2611.26405v3#S4.T2) |
| **Same · tactile-off test.** Touch replaced by a fixed no-contact frame at test time on 100 paired seeds. | Trained weights unchanged. | Lift Can: TacInno-VLA **88% → 0%**, FTP-1 94% → 80%, SimpleTouch 65% → 55%. Lift Bottle: TacInno-VLA 78% → 8%, FTP-1 61% → 77%. [Table 7](https://arxiv.org/html/2611.26405v3#A4.T7) |
| **Real robot · Franka FR3** with a parallel gripper, one Xense sensor on a fingertip, and third-person and wrist RealSense cameras. Wipe Board, Insert Plug, Lift Can, Unscrew Cap. | FTP-1 and SimpleTouch on the same demos, and three TacInno-VLA ablations. | TacInno-VLA **70.5%** (88, 38, 74 and 82%). SimpleTouch 61.5%, FTP-1 58.5%. No code loss 47.5%, trained without touch 51.5%, tactile-off 40.0%. [Table 4](https://arxiv.org/html/2611.26405v3#S4.T4) |

When the baselines used TacInno's execution horizon instead of their released ones, they averaged 82.0% (FTP-1), 79.3% (SimpleTouch) and 78.0% (N₀-VTLA) against 91.3% for TacInno-VLA on the same seeds. Three additional training seeds of TacInno-VLA averaged 85.7%, 91.1% and 86.7%. [Section 4.2](https://arxiv.org/html/2611.26405v3#S4.SS2) · [Appendix D.2](https://arxiv.org/html/2611.26405v3#A4.SS2)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

TacInno targets the case where a tactile branch learns little because images and commands already predict most of what the gel will do. The reusable idea is to build the auxiliary target with a decoder that already receives those predictors, then hide the target from the action tokens so that it can only shape the shared tactile features.

**Limitation (my reading).** In simulation, the no-touch row of the ablation is the multi-task π₀.₅ from Table 1 rather than a variant trained with TacInno's recipe, so its 57.5-point gap mixes touch with training differences. The real-world ablations share demonstrations: touch with the code loss reached 70.5%, touch without it 47.5%, and no touch 51.5%. [Table 2](https://arxiv.org/html/2611.26405v3#S4.T2) · [Table 4](https://arxiv.org/html/2611.26405v3#S4.T4)

**Proposed check.** The tactile-off test inserts a no-contact frame in the middle of a grasp, a state never seen in training. Replaying an in-contact frame from earlier in the same episode on the same seeds would show whether TacInno-VLA uses the timing of incipient slip or only the presence of contact. [Table 3](https://arxiv.org/html/2611.26405v3#S4.T3)

### Related Papers

- [How WiTac combines wrist images with each finger’s tactile history](/paper/p/2611.21057/)
- [How EvoTac-VLA combines tactile history and predicted contact](/paper/p/2612.09116/)
- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** VLA에 touch를 추가해도 성능 향상이 일정하지 않다. Gripper가 닫힐 때 gel이 눌리는 변화처럼 tactile 변화의 상당 부분은 camera image와 명령한 동작만으로 예측할 수 있다. 그래서 action loss는 touch를 무시해도 줄어들고, 미래 touch 전체를 예측하는 loss는 예측 가능한 부분이 지배한다. 저자들의 실험에서 FTP-1은 touch를 무접촉 frame으로 바꿔도 seed 100개의 Lift Can episode 중 80개에서 성공했다(touch를 주면 94개).
- **기여.** TacInno는 이후 15 step의 tactile 변화 가운데 image와 executed action으로 설명되지 않는 부분을 *tactile innovation*으로 정의하고, 이를 π₀.₅ policy의 training target으로만 사용한다.
- **Novelty.** VQ tokenizer의 encoder와 decoder 모두에 image와 executed action을 condition으로 넣어, 16-bit code(4 token × 16개 값)가 이 condition으로 설명되지 않는 부분만 담게 한다. Attention mask로 action token이 code query를 읽지 못하게 막아, code loss가 공유 tactile token을 거쳐서만 action에 작용한다.
- **검증.** Task당 시연 50개와 seed 100개로 평가한 UniVTAC simulation 6개 task에서 TacInno-VLA는 평균 87.5%로 SimpleTouch 76.8%, FTP-1 74.2%보다 높았다. Xense fingertip sensor 하나를 단 Franka FR3의 4개 task(task당 50회)에서는 70.5%로 SimpleTouch 61.5%보다 높았고, code loss 없이 학습한 같은 모델은 47.5%였다.
- **한계.** Baseline은 각자 공개한 execution horizon으로 실행했고, ablation 대부분은 lifting task 2개와 training seed 1개에 한정된다. 실제 gripper에는 sensor가 하나뿐이어서 같은 측정값을 두 tactile slot에 함께 넣었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## Tactile innovation code를 만들고 policy가 예측하게 하는 과정

TacInno는 먼저 tokenizer를 학습해 시연의 모든 frame에 code를 붙이고, 이 code를 추가 target으로 삼아 π₀.₅를 fine-tuning한다. 로봇에서 실행하는 것은 policy뿐이다. [Section 3](https://arxiv.org/html/2611.26405v3#S3)

**Input.** 각 gel에서 96 × 128 indentation map과, 63개 marker의 변위를 보간한 2-channel marker displacement field를 얻는다. Sensor 두 개를 합친 tactile observation의 shape은 2 × 3 × 96 × 128이다. Executed action은 t+i step에 보낸 joint target에서 t 시점의 state(팔 관절 7개와 gripper 개폐 폭)를 뺀 값이다. [Appendix B.1](https://arxiv.org/html/2611.26405v3#A2.SS1)

1. **Frame마다 code를 붙인다.** Window는 t, t+5, t+10, t+15 네 frame이다. 각 frame은 tactile token 96개, frozen DINOv2-Base로 head·wrist camera에서 뽑은 image token 32개, executed action token 5개, learnable query 4개로 이뤄지며 width는 모두 384다. 시간 축에 causal attention을 쓰는 6-block spatial-temporal Transformer encoder가 t+15 frame의 query 4개를 32차원 vector 4개로 바꾸고, 각 vector는 자기 codebook의 16개 entry 중 가장 가까운 것으로 양자화된다. Decoder는 t 시점의 touch, code, 같은 image와 action을 받고 이후 frame의 touch 자리에는 mask token을 넣어, t부터 t+5, t+10, t+15까지의 누적 tactile 변화를 예측한다. Loss는 접촉 pixel에 5배 가중치를 준 L1 loss에 VQ codebook loss와 0.25 × commitment loss를 더한다. [Section 3.2](https://arxiv.org/html/2611.26405v3#S3.SS2) · [Appendix B.2](https://arxiv.org/html/2611.26405v3#A2.SS2)
2. **Policy가 code를 예측하도록 학습한다.** π₀.₅의 300M action expert에서 noisy action token 앞에 세 token 그룹을 넣는다. t−7부터 t까지의 joint를 담은 proprioception token 8개, tactile token 60개(t−8, t−4, t frame마다 sensor당 2-layer Transformer로 만든 10개), code query 4개다. Query마다 code token 하나를 분류한다. Tactile encoder에 붙인 contact-state head는 sensor마다 shear, torsion, contact area, indentation 등 14개 contact property와 접촉 여부를 예측한다. Loss는 L_flow + 0.467 L_contact + 0.119 L_code이고, 두 auxiliary loss가 학습 초기에 각각 flow loss의 15%가 되도록 가중치를 정했다. Policy 전체를 π₀.₅ 가중치에서 batch size 64로 17k–20k step fine-tuning한다. [Section 3.3](https://arxiv.org/html/2611.26405v3#S3.SS3) · [Appendix B.3](https://arxiv.org/html/2611.26405v3#A2.SS3)
3. **Code 없이 실행한다.** Tokenizer와 두 head는 제거한다. Query는 position이 바뀌지 않도록 sequence에 남기지만 어떤 token도 이를 읽지 않는다. Euler 10 step으로 32-step chunk를 만들며, 각 step은 현재 joint 대비 팔 joint target offset과 절대 gripper 개폐 폭이다. 배포 모델은 π₀.₅보다 parameter가 5.38M 많고, H200에서 chunk 하나에 212 ms(π₀.₅는 173 ms)가 걸린다. 공개된 실물 client는 10 Hz로 각 chunk의 1–10번째 행을 실행한 뒤 image, joint, touch를 새로 읽는다. [Table 6](https://arxiv.org/html/2611.26405v3#A2.T6) · [실물 실행 가이드](https://github.com/LisavilaLee/TacInno/blob/e3c81f9121b27cf13dab176b7c9f99aef33f3afc/docs/en/real_robot.md)

{% assign policy = page.figures[1] %}
{% include paper-figure.html figure=policy lang="ko" %}

## Simulation과 실제 로봇에서의 결과

Simulation에서는 모든 policy가 task당 같은 시연 50개로 학습했고, baseline은 저자들이 공개한 code와 기본 설정을 그대로 썼다. 평가는 시연과 겹치지 않는 seed 100개에서 진행했다. 실물에서는 teleoperation 시연 50개 중 45개로 학습하고, policy마다 task당 50회를 같은 성공 기준으로 평가했다. [Section 4.1](https://arxiv.org/html/2611.26405v3#S4.SS1) · [Appendix C](https://arxiv.org/html/2611.26405v3#A3)

| 실험 환경과 task | 비교 조건 | Success rate |
| --- | --- | --- |
| **Simulation · UniVTAC**. Isaac Sim, Taxim으로 렌더링한 optical tactile sensor 2개. Insert Hole, Insert Tube, Lift Bottle, Lift Can, Pull-out Key, Put Bottle. | Visuo-tactile baseline은 같은 시연으로 다시 학습했다. π₀.₅는 touch 없이 multi-task policy로 fine-tuning했다. | 6개 task 평균은 TacInno-VLA **87.5%**, SimpleTouch 76.8%, N₀-VTLA 75.3%, FTP-1 74.2%, π₀.₅ 47.5%다. TacInno-VLA의 최저 task는 75%였다. [Table 1](https://arxiv.org/html/2611.26405v3#S3.T1) |
| **같은 환경 · Lift Can과 Lift Bottle**. | 같은 recipe와 seed에서 설계를 하나씩 바꿨다. | 전체 모델 **83.0%**. Image·action condition을 뺀 tokenizer 62.0%, image만 쓴 tokenizer 69.5%. Action token이 query를 읽게 하면 68.0%, code loss를 빼면 76.0%였다. [Table 2](https://arxiv.org/html/2611.26405v3#S4.T2) |
| **같은 환경 · tactile-off test**. 평가 때만 touch를 고정된 무접촉 frame으로 바꾸고 seed 100개를 짝지었다. | 학습한 가중치는 그대로다. | Lift Can에서 TacInno-VLA **88% → 0%**, FTP-1 94% → 80%, SimpleTouch 65% → 55%. Lift Bottle에서는 TacInno-VLA 78% → 8%, FTP-1 61% → 77%였다. [Table 7](https://arxiv.org/html/2611.26405v3#A4.T7) |
| **Real robot · Franka FR3**. Parallel gripper, fingertip 하나에 단 Xense sensor, 3인칭·wrist RealSense camera. Wipe Board, Insert Plug, Lift Can, Unscrew Cap. | 같은 시연으로 학습한 FTP-1, SimpleTouch와 TacInno-VLA ablation 3종. | TacInno-VLA **70.5%**(88, 38, 74, 82%), SimpleTouch 61.5%, FTP-1 58.5%. Code loss 제거 47.5%, touch 없이 학습 51.5%, tactile-off 40.0%였다. [Table 4](https://arxiv.org/html/2611.26405v3#S4.T4) |

Baseline을 각자 공개한 horizon 대신 TacInno의 execution horizon으로 실행하면, 같은 seed에서 FTP-1 82.0%, SimpleTouch 79.3%, N₀-VTLA 78.0%, TacInno-VLA 91.3%였다. TacInno-VLA를 training seed 3개로 추가 학습한 결과는 평균 85.7%, 91.1%, 86.7%였다. [Section 4.2](https://arxiv.org/html/2611.26405v3#S4.SS2) · [Appendix D.2](https://arxiv.org/html/2611.26405v3#A4.SS2)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

TacInno가 겨냥한 문제는 image와 명령만으로 gel의 변화를 대부분 예측할 수 있어 tactile branch가 거의 학습되지 않는 상황이다. 가져갈 아이디어는 이런 예측 변수를 미리 받은 decoder로 auxiliary target을 만들고, action token이 그 target을 직접 보지 못하게 막아 공유 tactile feature만 바뀌게 하는 설계다.

**한계(필자의 판단).** Simulation ablation의 touch 없는 행은 TacInno의 recipe로 학습한 변형이 아니라 Table 1의 multi-task π₀.₅여서, 57.5%p 차이에는 touch 외의 학습 조건 차이도 섞여 있다. 같은 시연으로 학습한 실물 ablation에서는 touch와 code loss를 함께 쓰면 70.5%, code loss 없이 touch만 쓰면 47.5%, touch를 빼면 51.5%였다. [Table 2](https://arxiv.org/html/2611.26405v3#S4.T2) · [Table 4](https://arxiv.org/html/2611.26405v3#S4.T4)

**확인 제안.** Tactile-off test는 물체를 쥔 상태에서 학습 때 본 적 없는 무접촉 frame을 넣는다. 같은 seed에서 같은 episode의 이전 접촉 frame을 대신 넣으면, TacInno-VLA가 incipient slip의 시점을 이용하는지 접촉 여부만 이용하는지 구분할 수 있다. [Table 3](https://arxiv.org/html/2611.26405v3#S4.T3)

### 관련 논문

- [WiTac이 손목 영상과 손가락별 촉각 이력을 결합하는 방법](/paper/p/2611.21057/)
- [EvoTac-VLA가 촉각 이력과 미래 접촉 예측을 결합하는 방법](/paper/p/2612.09116/)
- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
