---
layout: paper-brief
nav_exclude: true
section: paper
title: "WAM Beats VLA on Most Tasks in a Controlled Comparison"
description: "With matched action experts and data, a Wan2.2 WAM won 62 of 114 tasks against a Qwen3-VL VLA. Without its training-only video loss it trailed in all six settings."
paper_id: "arxiv:2612.41454"
permalink: /paper/p/2612.41454/
comment_id: paper-2612.41454
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Ying Wu", "Boxuan Dong", "Heshuai Li", "Xuanchen Liu", "Yuanhao Guo", "Junyi Hu", "Weijia Wu", "Zhenxiong Tan", "Weihao Yu"]
affiliations: ["Peking University", "Southern University of Science and Technology", "National University of Singapore"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41454v1
aliases: ["Q-VLA", "W-WAM", "W-WAM-Joint", "Fast-WAM", "Qwen3-VL-8B", "Wan2.2-TI2V-5B", "video co-training", "VCT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41454v1
  - label: Code and training recipes
    url: https://github.com/iPPLab/WAM-vs-VLA
  - label: Simulation checkpoints
    url: https://huggingface.co/ipplab/WAM-vs-VLA
summary: "With action experts of one design and the same demonstrations, a Wan2.2-based world action model won 62 of 114 simulated tasks against a Qwen3-VL-based VLA and completed 78 of 100 real Franka trials against 72. Trained without its video loss, the same model trailed the VLA in all six settings tested."
summary_ko: "Action expert 설계와 시연 데이터를 맞춘 비교에서 Wan2.2 기반 WAM은 Qwen3-VL 기반 VLA를 상대로 시뮬레이션 114개 과제 중 62개에서 앞섰고, 실물 Franka 100회 중 78회를 완료했다(VLA 72회). 학습 때만 쓰는 video loss를 빼면 같은 모델이 시험한 여섯 설정 모두에서 VLA보다 낮았다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.empirical-analysis, artifact.training-recipe, artifact.policy, family.vla, family.wam, taskgen.video-prediction, learning.imitation-learning, goal.generalization, goal.robustness, release.open-code, release.training-code, release.evaluation-code, release.open-weights]
featured_tags: [family.wam, family.vla, probe.matched-baseline, bench.libero, metric.real-robot-success-rate]
conditions:
  - label: "Q-VLA · Qwen3-VL-8B with a 638M flow-matching action expert on layers 4–33, trained on the action loss alone"
    source: "§§3.1–3.3, Fig. 1a, Appendix A and Table S1, pp. 1, 3–4 and 19"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vla, lineage.vlm, lineage.pretrained, system.end-to-end-policy, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, trainstage.fine-tuning, adapt.module-addition, adapt.full-fine-tuning, traincoverage.multi-task-training, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, inference.multi-step, repro.hyperparameters]
    sensors:
      - [modality.rgb, use.policy-input, stage.training-and-inference]
  - label: "W-WAM · Wan2.2-TI2V-5B with frozen UMT5-XXL and the same 638M expert design, trained on action and future-video losses, actions only at inference"
    source: "§§3.1–3.3, Eq. 4, Fig. 1a and Appendix A.1, pp. 1, 3–4 and 19"
    tags: [methodrole.proposed-method, family.wam, lineage.world-model, lineage.pretrained, system.end-to-end-policy, backbone.dit, mechanism.flow-matching, objective.velocity-prediction, taskgen.video-prediction, trainstage.fine-tuning, trainstage.co-training, adapt.module-addition, adapt.full-fine-tuning, traincoverage.multi-task-training, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, inference.multi-step, repro.hyperparameters]
    sensors:
      - [modality.rgb, use.policy-input, stage.training-and-inference]
      - [modality.rgb, use.training-target, stage.training-only]
  - label: "LIBERO · 1,712 demonstrations, 40 tasks, 2,000 episodes per policy · W-WAM 97.30%, Q-VLA 96.25%"
    source: "§§4.1–4.2, Table 1, Appendix A.2 and Table S13, pp. 4–5, 20 and 30"
    tags: [methodrole.proposed-method, probe.matched-baseline, ablation.data-matched, evalenv.simulation, bench.libero, datasource.simulation-data, datasource.robot-demonstrations, armcount.single-arm, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.receding-horizon, scenario.long-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · 27,225 demonstrations, 50 tasks, 100 clean and 100 randomized trials per task · W-WAM 91.91%, Q-VLA 89.06%"
    source: "§§4.1–4.2, Table 2, Appendix A.2 and Table S14, pp. 4–5, 20 and 31"
    tags: [methodrole.proposed-method, probe.matched-baseline, ablation.data-matched, evalenv.simulation, bench.robotwin-2-0, datasource.simulation-data, datasource.robot-demonstrations, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboCasa Kitchen v0.2.0 · PandaMobile, 2,361 demonstrations, 24 tasks, ten trials in each of five kitchens with held-out objects · W-WAM 60.25%, Q-VLA 57.25%"
    source: "§§4.1–4.2, Table 3, Appendices A.2 and B.1 and Table S15, pp. 4–5, 20 and 32"
    tags: [methodrole.proposed-method, probe.matched-baseline, ablation.data-matched, evalenv.simulation, embodiment.mobile-manipulator, armcount.single-arm, control.operational-space-control, datasource.simulation-data, datasource.human-demonstrations, datasource.synthetic-data, collectionmethod.synthetic-generation, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.receding-horizon, task.pick-and-place, task.button-pressing, object.articulated-object, exposure.held-out, unseen.unseen-object, unseen.unseen-scene, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "LIBERO-Plus and LIBERO-Pro · LIBERO checkpoints without further training on 10,030 variants and 10,000 episodes · language favors W-WAM, backgrounds favor Q-VLA"
    source: "§4.3, Tables 4–5, Fig. 2b and Appendix B.1, pp. 5–7 and 20"
    tags: [methodrole.proposed-method, probe.matched-baseline, probe.input-perturbation, evalenv.simulation, bench.libero, bench.libero-pro, exposure.out-of-distribution, robust.visual-shift, robust.sensor-noise, unseen.unseen-instruction, unseen.unseen-layout, auditoutcome.ranking-reversal, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "External references on LIBERO-Plus and LIBERO-Pro · released π0.5 and Fast-WAM checkpoints, outside the ranking"
    source: "§§4.1 and 4.3 and Tables 4–5, pp. 5–6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, family.wam, evalenv.simulation, bench.libero, bench.libero-pro, probe.input-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real Franka Research 3 · 1,000 demonstrations, four tasks, 25 standard trials each · W-WAM 78 of 100, Q-VLA 72 of 100"
    source: "§4.4, Table 6, Figs. 3–4, Appendices D.1–D.3 and Tables S9–S11, pp. 6–8 and 23–24"
    tags: [methodrole.proposed-method, probe.matched-baseline, ablation.data-matched, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, execution.receding-horizon, inference.multi-step, scenario.tabletop, task.pick-and-place, task.insertion, object.rigid-object, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Real Franka with two or three distractors · ten layouts for each of three distractor types and four tasks · completions W-WAM 48 of 120, Q-VLA 32 of 120"
    source: "§4.4, Table 7, Fig. 4, Appendix D.4 and Table S12, pp. 7–9 and 25"
    tags: [methodrole.proposed-method, probe.matched-baseline, probe.stress-test, probe.error-analysis, evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, object.clutter, exposure.out-of-distribution, auditoutcome.failure-mode, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "π0.5 on the same Franka tasks · external reference with its own pretraining and preprocessing · 93 of 100 standard, 82 of 120 with distractors"
    source: "§4.4, Tables 6–7 and Appendix D, pp. 6–8 and 23–25"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, armmodel.franka-research-3, trainstage.fine-tuning, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.latency]
  - label: "RoboCasa data scaling at a fixed budget · 1×, 2×, 4× and 5× demonstrations with 20, 10, 5 and 4 epochs · W-WAM 49.33% to 66.75%, L30 51.08% to 55.58%"
    source: "§5.1.1, Fig. 5, Table 8, Appendix B.2 and Tables S3 and S16, pp. 9–10, 20–21 and 33"
    tags: [methodrole.proposed-method, probe.matched-baseline, dataquality.data-scaling, ablation.compute-matched, ablation.data-matched, evalenv.simulation, datasource.human-demonstrations, datasource.synthetic-data, collectionmethod.synthetic-generation, unseen.unseen-object, unseen.unseen-scene, auditoutcome.ranking-reversal, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO-Plus with 12, 24 or 51 added perturbed demonstrations per task at ten epochs · the background ranking reverses at the first step"
    source: "§§5.1.2–5.1.3, Fig. 6, Tables 9–10, Appendix B.2 and Tables S4–S6, pp. 10–11 and 21–22"
    tags: [methodrole.proposed-method, probe.matched-baseline, probe.input-perturbation, dataquality.data-scaling, dataquality.coverage, evalenv.simulation, bench.libero, robust.visual-shift, robust.sensor-noise, auditoutcome.ranking-reversal, protocol.closed-loop-rollout, metric.success-rate]
  - label: "W-WAM without the video loss · same backbone, expert design, data and inference path · below Q-VLA in all six settings"
    source: "§5.2.1, Figs. 7–8, Tables 11 and 13–14 and Tables S7–S8 and S17, pp. 12–14, 22 and 33"
    tags: [methodrole.ablation, probe.controlled-ablation, family.wam, evalenv.simulation, bench.libero, bench.libero-pro, auditoutcome.performance-gap, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "W-WAM-Joint · action tokens read future video tokens in training and inference · 0.50 to 4.67 points higher at 399.91 ms per chunk"
    source: "§§5.2.2–5.2.3, Figs. 7–8, Table 11, Appendix F and Table S24, pp. 12–13 and 38"
    tags: [methodrole.ablation, probe.controlled-ablation, family.wam, taskgen.video-prediction, evalenv.simulation, bench.libero, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate, metric.latency]
  - label: "Q-VLA connection windows · layers 1–30 (F30) and 7–36 (L30) against the default 4–33"
    source: "§§3.2 and 4.2, Tables 1–5 and Fig. 2, pp. 3–7"
    tags: [methodrole.ablation, probe.controlled-ablation, family.vla, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, auditoutcome.sensitivity, protocol.closed-loop-rollout, metric.success-rate]
  - label: "W-WAM action-expert variants · Wan-interpolated initialization and direct cross-attention to text and state"
    source: "§§5.3–5.4, Tables 12–14 and Tables S7–S8, pp. 13–14 and 22"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, fusion.cross-attention, evalenv.simulation, bench.libero, bench.libero-pro, auditoutcome.sensitivity, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Offline inference on one RTX 5090 · 200 timed single-sample calls after 12 warm-up calls · 67.57 ms Q-VLA, 83.25 ms W-WAM, 399.91 ms Joint"
    source: "§5.2.3, Table 11, Appendix F and Table S24, pp. 13 and 38"
    tags: [methodrole.ablation, evalenv.software-benchmark, acceleration.compilation, inference.multi-step, metric.latency, metric.memory-footprint, goal.compute-efficiency]
  - label: "Public release · JAX/Flax code, 46 training recipes, simulation clients and ten simulation checkpoints · no physical-robot checkpoints or demonstrations"
    source: "Code link on p. 1, the GitHub README and the Hugging Face model card (checked 2026-12-25)"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.open-weights, access.public-download, repro.hyperparameters]
figures:
  - image: /paper/p/2612.41454/images/figure-1.png
    alt:
      en: "Q-VLA pairs an 8B Qwen3-VL backbone with a 638M action expert and W-WAM pairs a 5B Wan2.2 DiT with the same expert design. Bars compare success on seven evaluations."
      ko: "Q-VLA는 8B Qwen3-VL에, W-WAM은 5B Wan2.2 DiT에 같은 설계의 638M action expert를 붙인다. 오른쪽 막대는 일곱 평가의 success rate를 비교한다."
    caption:
      en: "Follow the dashed arrow in (a). W-WAM predicts future frames only during training, so at test time both policies turn noise into an action chunk from the same image, text and state. In (b) blue is Q-VLA and orange is W-WAM."
      ko: "(a)의 점선 화살표를 보자. W-WAM은 학습 때만 미래 frame을 예측하므로, 실행할 때는 두 policy 모두 같은 영상·지시·state에서 noise를 action chunk로 바꾼다. (b)에서 파란색이 Q-VLA, 주황색이 W-WAM이다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.41454v1#page=1
  - image: /paper/p/2612.41454/images/figure-2.png
    alt:
      en: "Bars of task wins, ties and losses for W-WAM against three Q-VLA connection windows on LIBERO, RoboTwin, RoboCasa, LIBERO-Plus and LIBERO-Pro."
      ko: "LIBERO, RoboTwin, RoboCasa, LIBERO-Plus, LIBERO-Pro에서 W-WAM이 Q-VLA의 세 연결 구간을 상대로 거둔 과제별 승·무·패 막대."
    caption:
      en: "Read the first column of bars. On LIBERO the split against Q-VLA is 16 wins, 12 ties and 12 losses, so the orange segment stops short of the tick that marks half of the tasks. On RoboTwin and RoboCasa it passes the tick."
      ko: "첫 번째 열의 막대를 보자. LIBERO에서 Q-VLA를 상대로 16승 12무 12패여서 주황색 구간이 과제의 절반을 표시한 눈금에 못 미친다. RoboTwin과 RoboCasa에서는 눈금을 넘는다."
    locator: "Fig. 2 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.41454v1#page=7
  - image: /paper/p/2612.41454/images/figure-7.png
    alt:
      en: "Dot plot of success rates in six settings for Q-VLA with three connection windows and W-WAM trained without video loss, with it, and with joint video generation."
      ko: "여섯 설정에서 Q-VLA의 세 연결 구간과, video loss 없이·넣어서·Joint로 학습한 W-WAM의 success rate를 점으로 나타낸 그림."
    caption:
      en: "In each row find the grey diamond and the large blue circle. W-WAM without the video loss sits left of Q-VLA in all six rows. The orange diamond, the same model trained with the loss, sits to the right of the blue circle every time."
      ko: "각 행에서 회색 마름모와 큰 파란 원을 찾아보자. Video loss 없는 W-WAM은 여섯 행 모두에서 Q-VLA의 왼쪽에 있다. 같은 모델을 loss와 함께 학습한 주황색 마름모는 매번 파란 원의 오른쪽에 있다."
    locator: "Fig. 7 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.41454v1#page=12
  - image: /paper/p/2612.41454/images/figure-5.png
    alt:
      en: "Line chart of RoboCasa success at 1×, 2×, 4× and 5× data for W-WAM, Q-VLA, F30 and L30, beside bars of W-WAM task wins, ties and losses against L30."
      ko: "RoboCasa에서 데이터 1×, 2×, 4×, 5×일 때 W-WAM, Q-VLA, F30, L30의 success rate 꺾은선과, L30 대비 W-WAM의 과제별 승·무·패 막대."
    caption:
      en: "Each step to the right adds demonstrations and removes epochs, from 20 at 1× to 4 at 5×. W-WAM keeps rising while Q-VLA falls after 2× and L30 after 4×. The F30 and Q-VLA lines end early because those policies were not trained at the larger scales."
      ko: "오른쪽으로 갈수록 시연이 늘고 epoch은 1×의 20에서 5×의 4까지 준다. W-WAM은 계속 오르고, Q-VLA는 2× 이후, L30은 4× 이후 내려간다. F30과 Q-VLA 선이 일찍 끝나는 것은 더 큰 규모에서 학습하지 않았기 때문이다."
    locator: "Fig. 5 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.41454v1#page=10
  - image: /paper/p/2612.41454/images/figure-4.png
    alt:
      en: "Camera views of a Franka arm for four tasks in columns, with rows for the standard setup and for irrelevant, visually similar and task-related distractors."
      ko: "Franka 팔의 네 과제를 열로, 표준 배치와 irrelevant·visually similar·task-related distractor 배치를 행으로 배열한 카메라 영상."
    caption:
      en: "Look at the bottom row. Task-related distractors are targets from the other trained tasks, such as the cylinder and the red block beside the white stand. Both policies had their lowest pickup and completion rates in this row."
      ko: "맨 아래 행을 보자. Task-related distractor는 학습한 다른 과제의 목표 물체다. 예를 들어 흰 받침대 옆에 원기둥과 빨간 블록이 놓인다. 두 policy 모두 이 행에서 pickup과 완료 비율이 가장 낮았다."
    locator: "Fig. 4 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.41454v1#page=8
---

## At a Glance

- **Problem.** Comparisons between vision-language-action models (VLAs) and world action models (WAMs) usually change the pretrained backbone, the action head, robot pretraining and the demonstrations together. A gap in success rate then has no single cause.
- **Contribution.** The authors attach action experts of one design to Qwen3-VL-8B and Wan2.2-TI2V-5B, train both policies on the same demonstrations and schedule, and compare them on 114 simulated tasks, two perturbed versions of LIBERO and a real Franka arm.
- **Novelty.** They then change one thing at a time. They remove the WAM’s training-only video loss, move the layers the VLA’s expert reads, and add demonstrations while cutting epochs.
- **Evidence.** The WAM won 62 of 114 tasks against the VLA, with 20 ties, and completed 78 of 100 real trials against 72. Without the video loss it trailed the VLA in all six settings tested.
- **Limitation.** One backbone represents each paradigm and each configuration was trained once. The VLA never receives a second training signal, so the decisive result compares a policy trained with video prediction against policies trained on actions alone.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### One kitchen task, three counts

A robot in a simulated kitchen has to take an object from the counter and put it in a cabinet. RoboCasa lists this task as `PnPCounterToCab`. Three policies trained on the same demonstrations attempt it 50 times each. One succeeds 11 times, one 6 times and one 30 times. The first is a VLA. The other two are the same WAM, trained without and with a loss that asks it to predict future video. None of the three generates video while it acts. How can a loss on frames the robot never produces at test time separate 6 from 30? [Table S15][s15] · [Table S17][s16]

A lead for the WAM could come from the video backbone, which may already encode scenes in a way that helps control. It could come from the extra loss applied while training on robot data. Or it could come from the action head, the data or the schedule, which published systems rarely share. The study removes the last source by construction and separates the first two with one ablation. [§1][intro]

Every 16 actions, each policy receives three camera views pasted into one 352 × 352 image, the instruction, and nine state numbers for the end-effector position, its orientation quaternion and two finger positions. It returns a chunk of 32 actions. Each action has seven numbers, a relative end-effector command and a gripper command. The simulator executes the first 16 and the policy plans again. The robot is RoboCasa’s PandaMobile under operational-space pose control. [Appendix A.2 and Table S2][a2]

### The same observation through two backbones

**Q-VLA** starts from Qwen3-VL-8B, a vision-language model. Image tokens, instruction tokens and one token projected from the robot state form a single prefix that runs through its 36 language layers. **W-WAM** starts from Wan2.2-TI2V-5B, a video diffusion transformer with 30 layers. Wan’s autoencoder turns the camera image into latent tokens for the current frame. A frozen 5.68B UMT5-XXL encoder embeds the instruction, the projected state token joins those embeddings, and the video backbone reads them through cross-attention. Neither backbone received additional robot pretraining. [§3.1][method]

Each backbone feeds an **action expert** of the same design, with 30 transformer blocks and about 638M parameters, initialized at random and trained jointly with its backbone. The expert turns 32 noisy action vectors into 32 tokens. In every block those tokens attend to one another and to the keys and values of one backbone layer. W-WAM pairs its 30 blocks with the 30 Wan layers. Q-VLA connects them to layers 4–33 of Qwen’s 36. The instruction and the robot state reach the expert only through those keys and values. [§3.2][method] · [Table S1][a1]

Training uses **flow matching**. A demonstrated chunk a₀ is mixed with Gaussian noise ε as (1 − t)a₀ + tε, and the expert learns the velocity ε − a₀. At test time ten Euler steps turn noise into a chunk. Q-VLA has this action loss and nothing else. The loss also updates Qwen, because the expert reads Qwen’s keys and values. [§3.3][objectives]

W-WAM adds a second flow-matching loss, the **video co-training loss**. The autoencoder encodes later frames of the demonstration, noise is added at an independently sampled time, and the backbone learns the velocity of those latents. The training mask decides which tokens can read which. [Eq. 4][objectives] · [Appendix A.1][a1]

| Tokens that query | Q-VLA may read | W-WAM may read |
| --- | --- | --- |
| Context: prefix P or current frame C | P | C |
| Future frames F, present only in training | no such tokens | C and F |
| Action chunk A | P and A | C and A |

Action tokens never read future frames. Future tokens read the current frame, so the video loss can change how the backbone encodes it, and that encoding is all the expert reads from the backbone. At test time the future tokens are absent. W-WAM trained with the loss and W-WAM trained without it run the same computation, with different weights. The authors take this mask from the standard Fast-WAM design, and a related study follows [what the same mask lets a misleading future target do to a Fast-WAM policy](/paper/p/2612.30659/). [§1][intro]

### How 50 trials become one win

Each RoboCasa task gets ten trials in each of five kitchens, all with object instances held out from training. Three kitchens use styles seen in training and two use held-out styles. A task counts as a win for the policy with more successes out of 50, and equal counts make a tie. The same rule gives one verdict per LIBERO task over 50 initial states and one per RoboTwin task over 200 trials. The tally ignores margins. A task decided 30 to 11 and a task decided 50 to 48 each count once. [§4.1][setup] · [Appendix B.1][a2]

Now the three counts have owners. Q-VLA put the object in the cabinet in 11 of 50 trials, 5 of 30 in familiar styles and 6 of 20 in held-out styles. W-WAM did so in 30, 14 of 30 and 16 of 20. W-WAM trained without the video loss did so in 6. I chose this task because it has the widest margin in W-WAM’s favor among the 24. The widest margin the other way is `TurnOnStove`, where Q-VLA succeeded 35 times, W-WAM 14 times and W-WAM without the video loss 18 times. On the stove the loss cost four successes. [Table S15][s15] · [Table S17][s16]

### What stays fixed and what the authors change

The same construction repeats on LIBERO (1,712 demonstrations, 40 tasks), RoboTwin 2.0 (27,225 demonstrations, 50 dual-arm tasks), RoboCasa (2,361 demonstrations, 24 tasks) and a real Franka arm (1,000 demonstrations, four tasks). Within a benchmark all policies share the demonstrations, the normalization statistics and the optimizer schedule. Camera views and image preprocessing are matched so that the two visual encoders yield equal token counts per observation. [§4.1][setup] · [Table S2][a2] · [Table S9][d1]

The authors then run four interventions.

1. **Connection window.** Q-VLA’s 30 connections move to layers 1–30 (F30) or 7–36 (L30).
2. **Video supervision.** W-WAM trains without the video loss. A Joint variant keeps the loss and lets action tokens read future tokens, which then have to be generated at test time.
3. **Data scale.** Demonstrations are added while epochs are cut so that their product stays fixed on RoboCasa, or while epochs stay at ten on LIBERO-Plus.
4. **Expert design.** The expert starts from interpolated Wan weights, or gains direct cross-attention to text and state.

Two differences remain by design. The backbones differ in pretraining and size, an 8B vision-language model against a 5B video model with a frozen 5.68B text encoder. And only W-WAM receives a second training signal. [§3.2][method] · [§5][scaling] · [Table S7][s5]

## Findings

### Most tasks, by modest margins

With all policies trained as designed, W-WAM has the highest overall success on each standard benchmark. [Tables 1–3][t123] · [Fig. 2][fig2]

| Benchmark, episodes per policy | W-WAM | Q-VLA | Tasks won / tied / lost against Q-VLA |
| --- | ---: | ---: | ---: |
| LIBERO, 2,000 | 97.30% | 96.25% | 16 / 12 / 12 |
| RoboTwin 2.0, 10,000 | 91.91% | 89.06% | 30 / 6 / 14 |
| RoboCasa, 1,200 | 60.25% | 57.25% | 16 / 2 / 6 |
| All 114 tasks | — | — | 62 / 20 / 32 |

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

The LIBERO gap of 1.05 points is 21 episodes out of 2,000, 1,946 against 1,925. The Long suite accounts for more than all of it, 479 successes against 456, while the other three suites together favor Q-VLA by two (my calculations from the rates in Table 1). W-WAM wins 16 of the 40 LIBERO tasks, fewer than half. The 62 of 114 in the title rests on RoboTwin and RoboCasa. [Table 1][t123]

RoboCasa shows which tasks go which way. W-WAM wins seven of the eight pick-and-place tasks and ties the eighth. Q-VLA wins all five stove, faucet and spout tasks and one door task. Four of W-WAM’s 16 wins there are by two trials out of 50 (my tally from Table S15). The layers Q-VLA reads also matter. L30 leads the default window by 5.14 points in familiar kitchen styles and trails it by 6.25 points in held-out styles, and no window is best on all three benchmarks. [Table S15][s15] · [§4.2][t123]

### Which ingredient carries the lead?

The kitchen task pointed at the video loss. The authors test it in six settings. The LIBERO, LIBERO-Plus 1× and LIBERO-Pro rows evaluate the same LIBERO-trained checkpoints, and the 1.5× row adds 24 perturbed demonstrations per task to training. [§5.2 and Fig. 7][fig7] · [Appendix B.2][b2]

| Setting | W-WAM without video loss | Q-VLA | W-WAM | W-WAM-Joint |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 86.65% | 96.25% | 97.30% | 98.30% |
| LIBERO-Plus, original data (1×) | 58.53% | 64.62% | 71.05% | 73.00% |
| LIBERO-Plus, 1.5× data | 73.04% | 75.07% | 87.17% | 90.31% |
| LIBERO-Pro | 30.04% | 34.47% | 43.55% | 46.22% |
| RoboCasa, human demonstrations only (1×) | 38.58% | 47.00% | 49.33% | 54.00% |
| RoboCasa, 2× data | 44.25% | 57.25% | 60.25% | 60.75% |

{% assign settings = page.figures[2] %}{% include paper-figure.html figure=settings lang="en" %}

Without the video loss W-WAM is below Q-VLA in every row. Restoring the loss adds 10.65 to 16.00 points and puts W-WAM above Q-VLA in all six. The two W-WAM columns share the backbone, the expert design, the data, the schedule and the test-time computation. Offline latency is 83.11 ms per chunk without the loss and 83.25 ms with it. So a pretrained video backbone trained on actions alone did worse than the vision-language backbone trained the same way, and the lead appears only with video supervision. [§5.2.1][fig7] · [Table 11][latency]

The gain is uneven across tasks. On RoboCasa at 2× the loss raised the success count on 20 of 24 tasks, left two unchanged and lowered two, `TurnOnStove` and `TurnOffSinkFaucet`, by four trials each. Five of the six tasks Q-VLA wins are tasks where the loss added at most one success (my tally from Tables S15 and S17). On LIBERO the gain concentrates in the Long suite, 65.20% without the loss and 95.80% with it. [Table S17][s16] · [Table S8][s5]

Letting action tokens read future tokens adds another 0.50 to 4.67 points, at a cost. Mean latency rises from 83.25 ms to 399.91 ms per chunk, against 67.57 ms for Q-VLA, over 200 timed calls on one RTX 5090. On the kitchen task Joint scored 25 where W-WAM scored 30. Neither change to the expert helped consistently. Starting it from Wan weights lowered success on LIBERO and both perturbed benchmarks, and the authors report the LIBERO-Plus lead of direct cross-attention shrinking from 4.27 points to 0.11 once perturbed demonstrations were added. [§5.2.2][fig7] · [§§5.2.3–5.3][latency] · [Table S17][s16] · [Table S24][s24]

A study with a different architecture measured the same contrast. [WAMology kept the video loss and hid predicted frames from the action head](/paper/p/2612.29375/), and removing the loss then cost 1.6 points on standard LIBERO as a three-seed mean. Here it costs 10.65 points in a single run. The backbones, the way the action head reads them and the training sets all differ, so the size of this effect depends on the setup. The juxtaposition is mine, not the paper’s.

### Where the ranking flips

LIBERO-Plus runs the LIBERO checkpoints on 10,030 perturbed variants in seven categories without further training. W-WAM leads overall by 645 successes. The last two columns show the same test after 12 perturbed demonstrations per task were added to training. [Table 4][plus] · [Table S5][s5]

| LIBERO-Plus category | Trials | W-WAM | Q-VLA | W-WAM, +12 per task | Q-VLA, +12 per task |
| --- | ---: | ---: | ---: | ---: | ---: |
| Language | 1,537 | 88.87% | 44.70% | 81.00% | 44.70% |
| Background | 1,076 | 39.41% | 79.37% | 93.68% | 88.75% |
| Robot state | 1,550 | 62.45% | 65.16% | 66.45% | 56.84% |
| All seven | 10,030 | 71.05% | 64.62% | 86.23% | 74.69% |

Changed instructions account for more than the whole margin. W-WAM succeeds in 1,366 of the 1,537 language trials and Q-VLA in 687, a lead of 679. Across the other six categories Q-VLA is ahead by 34 successes, and backgrounds alone give it 430. The policy built on a language model has its lowest score when the instruction changes. The policy built on a video model has its lowest score when the background changes. [§4.3][plus]

Neither W-WAM’s strength nor its weakness is a fixed property of the video backbone. Trained without the video loss, W-WAM scores 49.90% on language changes, only 5.20 points above Q-VLA (my calculation), so most of its language lead arrives with the video loss. And the background deficit closes with coverage. The authors add 12 demonstrations per task, four each from LIBERO-Plus training subsets with changed environments, camera poses and sensor noise, and train again for ten epochs. W-WAM’s background score rises from 39.41% to 93.68% and passes Q-VLA’s 88.75%. From there W-WAM leads in all seven categories, while Q-VLA’s robot-state score falls to 56.84%. [Table 13][t13] · [§5.1.2][t8] · [Table 9][t9] · [Appendix B.2][b2]

On LIBERO-Pro W-WAM leads 43.55% to 34.47%, and rephrased instructions supply 583 of its 908 extra successes. The released π0.5 checkpoint, which has robot pretraining and which the authors list as an external reference outside the controlled comparison, scores 84.68% on LIBERO-Plus and 58.52% on LIBERO-Pro. [Tables 4–5][plus]

### More demonstrations, fewer epochs

On RoboCasa the authors fix the product of demonstrations and epochs. The 1× set has about 50 human demonstrations per task and trains for 20 epochs. Larger sets add MimicGen trajectories and train for fewer epochs. [§5.1.1][scaling] · [Table S3][b2]

| Data scale, epochs | W-WAM | Q-VLA | L30 | `PnPCounterToCab` successes of 50, W-WAM / Q-VLA / L30 |
| --- | ---: | ---: | ---: | ---: |
| 1×, 20 | 49.33% | 47.00% | 51.08% | 14 / 4 / 7 |
| 2×, 10 | 60.25% | 57.25% | 57.83% | 30 / 11 / 11 |
| 4×, 5 | 64.92% | 51.50% | 58.75% | 30 / 23 / 23 |
| 5×, 4 | 66.75% | not trained | 55.58% | 29 / not trained / 19 |

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="en" %}

With human demonstrations alone the best VLA window is ahead of W-WAM, 51.08% to 49.33%. W-WAM’s lead appears at 2× and reaches 11.17 points over L30 at 5×, where it wins 19 of 24 tasks. From 2× to 5×, L30 falls in familiar kitchen styles from 60.83% to 52.92% as its epochs drop from ten to four. This design ties more data to fewer passes, so it cannot say which of the two hurts the VLA. On LIBERO-Plus, where the authors compared the two directly, ten epochs on 2× data gave W-WAM 87.79% and 14 epochs on 1.5× data, with nearly the same number of updates, gave 85.73%. [Table 8][t8] · [§5.1.3][t9]

Single tasks move more than the averages. On the kitchen task Q-VLA closes from 11 against 30 at 2× to 23 against 30 at 4×. On `TurnOnStove`, the task that most favored Q-VLA at 2×, its count falls from 35 to 12 at 4× while W-WAM’s rises from 14 to 27 and L30 scores 35. Each of these numbers comes from one training run. [Table S16][s16]

### On the Franka arm

The physical test uses a Franka Research 3 arm with a main camera and a wrist camera. The state is seven joint angles and the gripper width, and the listed inputs include no force or tactile signal. The authors collected 1,000 demonstrations for four tasks: flipping a white stand, putting a banana and a carrot in a basket, stacking a red block on a blue block and seating a cylinder in its base. Every policy trains for 30,000 updates, predicts 32 actions, executes 16 of them at 30 Hz and waits for the next prediction. [§4.4][plus] · [Appendices D.1–D.2][d1]

| Real Franka, trial counts | W-WAM | Q-VLA | π0.5 reference |
| --- | ---: | ---: | ---: |
| Four standard tasks, completed, of 100 | 78 | 72 | 93 |
| With distractors, target picked up, of 120 | 88 | 68 | 97 |
| With distractors, task completed, of 120 | 48 | 32 | 82 |
| Cylinder insertion with distractors, completed, of 30 | 1 | 2 | 23 |

{% assign franka = page.figures[4] %}{% include paper-figure.html figure=franka lang="en" %}

Each policy leads on two standard tasks. W-WAM completed stand flipping in 25 of 25 trials against 16 for Q-VLA, and Q-VLA led on stacking, 19 to 17, and on insertion, 17 to 13. In the distractor test two or three extra objects sit on the table. A pickup counts when the target is lifted clear of its support for at least one second, and completion requires the goal to hold for one second after release. W-WAM picks up the right object more often, but getting from pickup to completion is hard for both. On cylinder insertion W-WAM lifted the cylinder in 17 of 30 trials and Q-VLA in 23, and they completed 1 and 2. Those insertion counts are my sums over the three distractor types in Table S12. On the robot W-WAM also needs 80.06 ms per chunk against 63.64 ms for Q-VLA. [Tables 6–7][real] · [Table S12][s12] · [Fig. 3][fig2]

## Further Analysis

On the kitchen task the video backbone did not buy the step from 11 to 30 successes, because the same backbone trained on actions alone scored 6. The step came with a loss on future frames that action tokens never read, so it adds no cost at test time, and that masked, training-only target is the part of the design I would borrow. The evidence supports a narrower statement than the title. Among policies built from these two backbones without robot pretraining, the one trained with video prediction won more tasks.

**Limitation (authors).** The paper has no limitations section. Its discussion notes that the ranking depends on the perturbation and that both policies struggle with target selection and precise placement on the robot. [§6][t13]

**Limitation (my reading).** One backbone represents each paradigm and the VLA never receives a second training signal, so the study cannot say whether the video objective needs a video backbone. An auxiliary visual loss on a VLA can also backfire. [Knowing Is Not Acting added dense visual supervision to a π0.5 policy](/paper/p/2612.26909/) and counted 36 fewer successes on 372 shifted LIBERO-Plus starts. Every configuration here is also a single training run without an interval, while the LIBERO lead is 21 episodes in 2,000 and the real-robot lead is six trials in 100.

**Proposed check.** Give Q-VLA a training-only target that mirrors W-WAM’s mask, with extra tokens that read the prefix, predict the autoencoder latents of later frames and stay invisible to the action expert. Keep the data, schedule and expert, run the six settings with at least three seeds, and compare the gain with the 10.65 to 16.00 points measured for W-WAM.

### Related Papers

- [How Cardea learns, chunk by chunk, how much the action expert should read predicted video](/paper/p/2612.27229/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language-action model(VLA)과 world action model(WAM)을 비교한 결과는 대개 pretrained backbone, action head, 로봇 pretraining, 시연 데이터가 한꺼번에 다르다. Success rate에 차이가 나도 원인을 하나로 짚을 수 없다.
- **기여.** 저자들은 Qwen3-VL-8B와 Wan2.2-TI2V-5B에 같은 설계의 action expert를 붙이고, 같은 시연과 학습 일정으로 두 policy를 학습해 시뮬레이션 114개 과제, 교란을 준 LIBERO 두 종, 실물 Franka에서 비교했다.
- **Novelty.** 그다음 조건을 하나씩 바꿨다. WAM에서 학습 때만 쓰는 video loss를 빼고, VLA의 expert가 읽는 층을 옮기고, epoch을 줄이면서 시연을 늘렸다.
- **검증.** WAM은 VLA를 상대로 114개 과제 중 62개에서 앞섰고 20개는 비겼다. 실물 100회 중 완료는 78회 대 72회였다. Video loss를 빼면 시험한 여섯 설정 모두에서 VLA보다 낮았다.
- **한계.** 계열마다 backbone이 하나뿐이고 설정마다 학습을 한 번만 했다. VLA에는 두 번째 학습 신호를 준 적이 없다. 그래서 핵심 결과는 영상 예측을 함께 학습한 policy와 action만 학습한 policy의 비교다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 통제 조건

### 주방 과제 하나, 세 개의 숫자

시뮬레이션 주방에서 로봇이 조리대 위의 물체를 집어 찬장 안에 넣어야 한다. RoboCasa의 `PnPCounterToCab` 과제다. 같은 시연으로 학습한 policy 셋이 이 과제를 50번씩 시도한다. 하나는 11번, 하나는 6번, 하나는 30번 성공한다. 첫째는 VLA다. 나머지 둘은 같은 WAM인데, 미래 영상을 예측하는 loss 없이 학습한 것과 그 loss를 넣어 학습한 것이다. 셋 다 실행 중에는 영상을 생성하지 않는다. 실행할 때 만들지도 않는 frame에 건 loss가 어떻게 6번과 30번을 가를까? [Table S15][s15] · [Table S17][s16]

WAM이 앞선다면 video backbone이 처음부터 제어에 유리하게 장면을 표현하고 있었기 때문일 수 있다. 로봇 데이터로 학습할 때 더한 loss 때문일 수도 있다. 아니면 공개된 시스템들이 서로 맞추지 않는 action head, 데이터, 학습 일정에서 차이가 났을 수 있다. 이 연구는 마지막 가능성을 설계에서 제거하고, 앞의 둘은 ablation 하나로 가른다. [§1][intro]

두 policy는 action 16개를 실행할 때마다 카메라 영상 세 장을 352 × 352 한 장에 붙여 받는다. 여기에 언어 지시와 state 값 아홉 개가 더해진다. End-effector 위치, 자세를 나타내는 quaternion, 손가락 두 개의 위치다. 출력은 action 32개로 이루어진 chunk다. Action 하나는 수 일곱 개로, end-effector의 상대 이동 명령과 gripper 명령이다. 시뮬레이터가 앞의 16개를 실행하면 policy가 다시 계획한다. 로봇은 RoboCasa의 PandaMobile이고 operational-space pose control로 움직인다. [Appendix A.2와 Table S2][a2]

### 같은 관측이 두 backbone을 지나는 길

**Q-VLA**는 vision-language model인 Qwen3-VL-8B에서 출발한다. 영상 token, 지시 token, 로봇 state를 projection한 token 하나가 prefix 하나를 이루어 언어 층 36개를 지난다. **W-WAM**은 30층짜리 video diffusion transformer인 Wan2.2-TI2V-5B에서 출발한다. Wan의 autoencoder가 카메라 영상을 현재 frame의 latent token으로 바꾼다. 가중치를 고정한 5.68B UMT5-XXL이 지시를 embedding으로 만들고, state token을 여기에 덧붙이면 video backbone이 cross-attention으로 읽는다. 두 backbone 모두 로봇 데이터로 추가 pretraining을 하지 않았다. [§3.1][method]

두 backbone에는 설계가 같은 **action expert**가 붙는다. Transformer block 30개에 약 638M parameter이고, 무작위 초기값에서 시작해 backbone과 함께 학습한다. Expert는 noise가 섞인 action 32개를 token 32개로 바꾼다. 각 block에서 이 token들은 서로를 읽고, backbone 층 하나의 key와 value도 읽는다. W-WAM에서는 block 30개가 Wan의 30개 층과 하나씩 짝을 이룬다. Q-VLA에서는 Qwen의 36개 층 중 4–33층에 연결한다. 지시와 로봇 state는 이 key와 value를 통해서만 expert에 닿는다. [§3.2][method] · [Table S1][a1]

학습은 **flow matching**이다. 시연의 action chunk a₀에 Gaussian noise ε을 (1 − t)a₀ + tε으로 섞고, expert는 velocity ε − a₀을 맞힌다. 실행할 때는 Euler step 열 번으로 noise를 chunk로 바꾼다. Q-VLA의 loss는 이 action loss 하나다. Expert가 Qwen의 key와 value를 읽으므로 이 loss가 Qwen도 갱신한다. [§3.3][objectives]

W-WAM에는 flow matching loss가 하나 더 있다. **Video co-training loss**다. 시연의 이후 frame들을 autoencoder로 인코딩하고, action과 따로 뽑은 시점의 noise를 섞은 뒤, backbone이 그 latent의 velocity를 맞힌다. 어떤 token이 어떤 token을 읽을 수 있는지는 학습 mask가 정한다. [Eq. 4][objectives] · [Appendix A.1][a1]

| 읽는 쪽 token | Q-VLA에서 읽을 수 있는 것 | W-WAM에서 읽을 수 있는 것 |
| --- | --- | --- |
| Context: prefix P 또는 현재 frame C | P | C |
| 미래 frame F, 학습 때만 존재 | 해당 token 없음 | C와 F |
| Action chunk A | P와 A | C와 A |

Action token은 미래 frame을 읽지 않는다. 미래 token은 현재 frame을 읽으므로 video loss는 backbone이 현재 frame을 인코딩하는 방식을 바꿀 수 있고, expert가 backbone에서 읽는 것은 이 인코딩뿐이다. 실행할 때는 미래 token이 아예 없다. Loss를 넣어 학습한 W-WAM과 빼고 학습한 W-WAM은 가중치만 다를 뿐 같은 계산을 한다. 저자들은 이 mask를 표준 Fast-WAM 설계에서 가져왔다. 이 경로가 무엇을 실어 나를 수 있는지는 [같은 mask에서 잘못된 미래 target이 Fast-WAM policy를 어떻게 바꾸는지 추적한 연구](/paper/p/2612.30659/)에서 더 볼 수 있다. [§1][intro]

### 50번의 시도가 승 하나가 되는 방식

RoboCasa의 각 과제는 주방 다섯 곳에서 열 번씩 시도하고, 다섯 곳 모두 학습에 없던 물체 instance가 놓인다. 세 곳은 학습에서 본 주방 style이고 두 곳은 학습에서 뺀 style이다. 50번 중 성공 횟수가 더 많은 policy가 그 과제의 승자이고 횟수가 같으면 무승부다. LIBERO는 과제당 초기 상태 50개, RoboTwin은 과제당 200회에 같은 규칙을 적용한다. 이 집계는 차이의 크기를 보지 않는다. 30 대 11로 갈린 과제와 50 대 48로 갈린 과제가 똑같이 한 번으로 세어진다. [§4.1][setup] · [Appendix B.1][a2]

이제 세 숫자의 주인을 보자. Q-VLA는 50번 중 11번 물체를 찬장에 넣었다. 익숙한 style에서 30번 중 5번, 학습에서 뺀 style에서 20번 중 6번이다. W-WAM은 30번이고, 각각 30번 중 14번과 20번 중 16번이다. Video loss 없이 학습한 W-WAM은 6번이었다. 필자가 이 과제를 고른 이유는 24개 과제 가운데 W-WAM 쪽으로 차이가 가장 크게 벌어진 과제이기 때문이다. 반대쪽으로 가장 크게 벌어진 과제는 `TurnOnStove`다. Q-VLA가 35번, W-WAM이 14번, video loss 없는 W-WAM이 18번 성공했다. 이 과제에서는 loss를 넣자 성공이 네 번 줄었다. [Table S15][s15] · [Table S17][s16]

### 고정한 것과 바꾼 것

같은 구성을 LIBERO(시연 1,712개, 40과제), RoboTwin 2.0(시연 27,225개, 양팔 50과제), RoboCasa(시연 2,361개, 24과제), 실물 Franka(시연 1,000개, 네 과제)에서 반복한다. 한 benchmark 안에서는 모든 policy가 시연, 정규화 통계, optimizer 일정을 공유한다. 카메라 시점과 영상 전처리도 맞춰서 두 visual encoder가 관측 하나에서 같은 수의 token을 만든다. [§4.1][setup] · [Table S2][a2] · [Table S9][d1]

여기에 저자들은 네 가지를 바꿔 본다.

1. **연결 구간.** Q-VLA의 연결 30개를 1–30층(F30)이나 7–36층(L30)으로 옮긴다.
2. **Video supervision.** W-WAM을 video loss 없이 학습한다. Joint 변형은 loss를 유지하고 action token이 미래 token까지 읽게 한다. 이 경우 실행할 때도 미래 token을 생성해야 한다.
3. **데이터 규모.** 시연을 늘린다. RoboCasa에서는 시연 수와 epoch의 곱이 유지되도록 epoch을 줄이고, LIBERO-Plus에서는 epoch을 10으로 둔다.
4. **Expert 설계.** Expert를 Wan 가중치를 보간해 초기화하거나, text와 state를 직접 읽는 cross-attention을 더한다.

설계상 남는 차이는 둘이다. Backbone의 pretraining과 크기가 다르다. 한쪽은 8B vision-language model이고 다른 쪽은 5B video model에 고정된 5.68B text encoder가 붙는다. 그리고 두 번째 학습 신호는 W-WAM만 받는다. [§3.2][method] · [§5][scaling] · [Table S7][s5]

## 검증 결과

### 과반의 과제에서 앞서지만 차이는 크지 않다

모든 policy를 설계대로 학습하면 표준 benchmark 세 곳 모두에서 W-WAM의 전체 success rate가 가장 높다. [Table 1–3][t123] · [Fig. 2][fig2]

| Benchmark와 policy당 episode | W-WAM | Q-VLA | Q-VLA 대비 과제 승 / 무 / 패 |
| --- | ---: | ---: | ---: |
| LIBERO, 2,000 | 97.30% | 96.25% | 16 / 12 / 12 |
| RoboTwin 2.0, 10,000 | 91.91% | 89.06% | 30 / 6 / 14 |
| RoboCasa, 1,200 | 60.25% | 57.25% | 16 / 2 / 6 |
| 전체 114과제 | — | — | 62 / 20 / 32 |

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

LIBERO의 1.05%p 차이는 2,000 episode 중 21개다. 1,946개 대 1,925개다. Long suite 하나에서 479개 대 456개로 이 차이보다 더 벌어졌고, 나머지 세 suite를 합치면 Q-VLA가 두 개 많다(Table 1의 비율에서 필자가 계산한 값). LIBERO 40과제 중 W-WAM이 이긴 것은 16개로 절반이 안 된다. 제목의 114개 중 62개는 RoboTwin과 RoboCasa가 받치고 있다. [Table 1][t123]

RoboCasa에서는 어떤 과제가 어느 쪽으로 가는지 보인다. W-WAM은 pick-and-place 여덟 과제 중 일곱을 이기고 하나를 비겼다. Q-VLA는 stove, faucet, spout 다섯 과제 전부와 문 여는 과제 하나를 이겼다. 여기서 W-WAM이 거둔 16승 중 4승은 50회 중 두 번 차이다(Table S15에서 필자가 센 값). Q-VLA가 어느 층을 읽는지도 결과를 바꾼다. L30은 익숙한 주방 style에서 기본 구간보다 5.14%p 높고 학습에서 뺀 style에서는 6.25%p 낮으며, 세 benchmark 모두에서 가장 좋은 구간은 없다. [Table S15][s15] · [§4.2][t123]

### 어느 요소가 우위를 만드나

주방 과제는 video loss를 가리켰다. 저자들은 이를 여섯 설정에서 시험한다. LIBERO, LIBERO-Plus 1×, LIBERO-Pro 행은 LIBERO로 학습한 같은 checkpoint를 평가한 값이고, 1.5× 행은 과제당 교란 시연 24개를 학습에 더한 설정이다. [§5.2와 Fig. 7][fig7] · [Appendix B.2][b2]

| 설정 | Video loss 없는 W-WAM | Q-VLA | W-WAM | W-WAM-Joint |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 86.65% | 96.25% | 97.30% | 98.30% |
| LIBERO-Plus, 원래 데이터(1×) | 58.53% | 64.62% | 71.05% | 73.00% |
| LIBERO-Plus, 1.5× 데이터 | 73.04% | 75.07% | 87.17% | 90.31% |
| LIBERO-Pro | 30.04% | 34.47% | 43.55% | 46.22% |
| RoboCasa, 사람 시연만(1×) | 38.58% | 47.00% | 49.33% | 54.00% |
| RoboCasa, 2× 데이터 | 44.25% | 57.25% | 60.25% | 60.75% |

{% assign settings = page.figures[2] %}{% include paper-figure.html figure=settings lang="ko" %}

Video loss가 없으면 W-WAM은 모든 행에서 Q-VLA보다 낮다. Loss를 되살리면 10.65–16.00%p가 오르고 여섯 설정 모두에서 Q-VLA를 넘는다. 두 W-WAM 열은 backbone, expert 설계, 데이터, 학습 일정, 실행할 때의 계산이 같다. Offline latency도 loss가 없을 때 chunk당 83.11 ms, 있을 때 83.25 ms다. 즉 pretrained video backbone을 action만으로 학습하면 같은 방식으로 학습한 vision-language backbone보다 못했고, 우위는 video supervision이 있을 때만 나타났다. [§5.2.1][fig7] · [Table 11][latency]

이득은 과제마다 다르다. RoboCasa 2×에서 loss는 24과제 중 20개의 성공 횟수를 올렸고 2개는 그대로였으며 2개는 낮췄다. 낮아진 과제는 `TurnOnStove`와 `TurnOffSinkFaucet`이고 각각 네 번 줄었다. Q-VLA가 이긴 여섯 과제 중 다섯은 loss가 성공을 많아야 한 번 늘린 과제다(Table S15와 S17에서 필자가 센 값). LIBERO에서는 이득이 Long suite에 몰려 있다. Loss가 없으면 65.20%, 있으면 95.80%다. [Table S17][s16] · [Table S8][s5]

Action token이 미래 token까지 읽게 하면 0.50–4.67%p가 더 오르지만 비용이 든다. RTX 5090 한 대에서 200회 측정한 평균 latency가 chunk당 83.25 ms에서 399.91 ms로 늘고, Q-VLA는 67.57 ms다. 주방 과제에서는 W-WAM이 30번 성공한 데 비해 Joint는 25번이었다. Expert를 바꾼 두 시도는 일관된 이득을 주지 않았다. Wan 가중치로 초기화하면 LIBERO와 교란 benchmark 두 곳 모두에서 success rate가 낮아졌고, 저자들은 text와 state를 직접 읽는 cross-attention이 LIBERO-Plus에서 보인 우위가 교란 시연을 더하자 4.27%p에서 0.11%p로 줄었다고 보고한다. [§5.2.2][fig7] · [§§5.2.3–5.3][latency] · [Table S17][s16] · [Table S24][s24]

구조가 다른 연구에서도 같은 대조를 쟀다. [WAMology는 video loss를 유지한 채 action head가 예측 frame을 읽지 못하게 막았고](/paper/p/2612.29375/), 그 상태에서 loss를 빼자 표준 LIBERO에서 seed 세 개 평균으로 1.6%p가 줄었다. 이 논문에서는 한 번의 학습에서 10.65%p가 줄었다. Backbone, action head가 backbone을 읽는 방식, 학습 데이터가 모두 다르므로 이 효과의 크기는 구성에 따라 달라진다. 두 결과를 나란히 놓은 것은 필자이고 논문은 이를 다루지 않는다.

### 순위가 뒤집히는 곳

LIBERO-Plus는 LIBERO checkpoint를 추가 학습 없이 일곱 범주의 교란 변형 10,030개에서 시험한다. 전체로는 W-WAM이 성공 횟수로 645번 앞선다. 표의 마지막 두 열은 과제당 교란 시연 12개를 학습에 더한 뒤 같은 시험을 한 결과다. [Table 4][plus] · [Table S5][s5]

| LIBERO-Plus 범주 | 시도 수 | W-WAM | Q-VLA | W-WAM, 과제당 +12 | Q-VLA, 과제당 +12 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Language | 1,537 | 88.87% | 44.70% | 81.00% | 44.70% |
| Background | 1,076 | 39.41% | 79.37% | 93.68% | 88.75% |
| Robot state | 1,550 | 62.45% | 65.16% | 66.45% | 56.84% |
| 일곱 범주 전체 | 10,030 | 71.05% | 64.62% | 86.23% | 74.69% |

지시문을 바꾼 범주 하나가 전체 차이보다 크다. Language 1,537회 중 W-WAM은 1,366번, Q-VLA는 687번 성공해 679번 차이가 난다. 나머지 여섯 범주를 합치면 Q-VLA가 34번 많고, background 하나에서만 430번을 앞선다. Language model 위에 세운 policy는 지시가 바뀔 때 점수가 가장 낮고, video model 위에 세운 policy는 배경이 바뀔 때 가장 낮다. [§4.3][plus]

W-WAM의 강점과 약점 모두 video backbone에 고정된 성질은 아니다. Video loss 없이 학습한 W-WAM의 language 점수는 49.90%로 Q-VLA보다 5.20%p 높을 뿐이다(필자의 계산). Language에서의 우위는 대부분 video loss와 함께 온다. Background의 열세도 데이터가 덮이면 사라진다. 저자들은 LIBERO-Plus의 학습용 subset 가운데 environment, camera pose, sensor noise를 바꾼 것에서 과제당 네 개씩 모두 12개의 시연을 더하고 다시 10 epoch 학습했다. W-WAM의 background 점수는 39.41%에서 93.68%로 올라 Q-VLA의 88.75%를 넘는다. 이때부터 W-WAM이 일곱 범주 모두에서 앞서고, Q-VLA의 robot state 점수는 56.84%로 떨어진다. [Table 13][t13] · [§5.1.2][t8] · [Table 9][t9] · [Appendix B.2][b2]

LIBERO-Pro에서는 W-WAM이 43.55% 대 34.47%로 앞서고, 더 얻은 성공 908번 중 583번이 지시문을 바꿔 쓴 범주에서 나왔다. 로봇 pretraining을 거친 공개 π0.5 checkpoint는 LIBERO-Plus에서 84.68%, LIBERO-Pro에서 58.52%다. 저자들은 이를 통제 비교 밖의 외부 참고값으로 둔다. [Table 4–5][plus]

### 시연은 늘리고 epoch은 줄이면

RoboCasa에서는 시연 수와 epoch의 곱을 고정한다. 1×는 과제당 사람 시연 약 50개를 20 epoch 학습한다. 더 큰 규모는 MimicGen 궤적을 더하고 epoch을 줄인다. [§5.1.1][scaling] · [Table S3][b2]

| 데이터 규모, epoch | W-WAM | Q-VLA | L30 | `PnPCounterToCab` 50회 중 성공, W-WAM / Q-VLA / L30 |
| --- | ---: | ---: | ---: | ---: |
| 1×, 20 | 49.33% | 47.00% | 51.08% | 14 / 4 / 7 |
| 2×, 10 | 60.25% | 57.25% | 57.83% | 30 / 11 / 11 |
| 4×, 5 | 64.92% | 51.50% | 58.75% | 30 / 23 / 23 |
| 5×, 4 | 66.75% | 학습하지 않음 | 55.58% | 29 / 학습하지 않음 / 19 |

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="ko" %}

사람 시연만 쓰면 가장 높은 VLA 연결 구간이 51.08% 대 49.33%로 W-WAM보다 앞선다. W-WAM의 우위는 2×에서 나타나 5×에서는 L30보다 11.17%p 높고, 24과제 중 19개를 이긴다. 2×에서 5×로 가는 동안 L30은 epoch이 10에서 4로 줄면서 익숙한 주방 style에서 60.83%에서 52.92%로 떨어진다. 이 설계는 데이터가 늘면 반복 횟수가 줄도록 묶여 있어서, 둘 중 어느 쪽이 VLA를 끌어내리는지는 가를 수 없다. 저자들이 둘을 직접 비교한 LIBERO-Plus에서는 2× 데이터로 10 epoch 학습한 W-WAM이 87.79%였고, update 수가 거의 같은 1.5× 데이터 14 epoch은 85.73%였다. [Table 8][t8] · [§5.1.3][t9]

개별 과제는 평균보다 크게 움직인다. 주방 과제에서 Q-VLA는 2×의 11번 대 30번에서 4×의 23번 대 30번으로 따라붙는다. 2×에서 Q-VLA 쪽으로 가장 크게 기울었던 `TurnOnStove`에서는 4×에서 Q-VLA가 35번에서 12번으로 줄고 W-WAM은 14번에서 27번으로 늘었으며, L30은 35번이다. 이 숫자들은 모두 한 번의 학습에서 나왔다. [Table S16][s16]

### 실물 Franka에서

실물 시험은 Franka Research 3 팔에 주 카메라와 손목 카메라를 쓴다. State는 관절각 일곱 개와 gripper 폭이고, 명시된 입력에 force나 tactile 신호는 없다. 저자들은 네 과제의 시연 1,000개를 모았다. 흰 받침대 뒤집기, 바나나와 당근을 바구니에 넣기, 빨간 블록을 파란 블록 위에 쌓기, 원기둥을 받침에 끝까지 끼우기다. 모든 policy는 30,000 update 학습하고, action 32개를 예측해 16개를 30 Hz로 실행한 뒤 다음 예측을 기다린다. [§4.4][plus] · [Appendix D.1–D.2][d1]

| 실물 Franka, 시도 횟수 | W-WAM | Q-VLA | π0.5 참고 |
| --- | ---: | ---: | ---: |
| 표준 네 과제, 완료, 100회 중 | 78 | 72 | 93 |
| Distractor 조건, 목표 물체를 집음, 120회 중 | 88 | 68 | 97 |
| Distractor 조건, 과제 완료, 120회 중 | 48 | 32 | 82 |
| Distractor 조건의 cylinder insertion, 완료, 30회 중 | 1 | 2 | 23 |

{% assign franka = page.figures[4] %}{% include paper-figure.html figure=franka lang="ko" %}

표준 과제에서는 두 policy가 두 과제씩 앞선다. Stand flipping은 W-WAM이 25회 중 25회, Q-VLA가 16회 완료했고, stacking은 19 대 17, insertion은 17 대 13으로 Q-VLA가 앞선다. Distractor 시험에서는 탁자에 물체 두세 개를 더 놓는다. 목표 물체를 받침에서 완전히 들어 1초 이상 유지하면 pickup으로 세고, 완료는 놓은 뒤 목표 상태가 1초 동안 유지되어야 한다. 맞는 물체를 집은 횟수는 W-WAM이 더 많지만, 집은 뒤 완료까지 가는 일은 둘 다 어려워한다. Cylinder insertion에서 W-WAM은 30회 중 17회, Q-VLA는 23회 원기둥을 들었지만 완료는 1회와 2회였다. Insertion의 이 횟수들은 Table S12의 세 distractor 종류를 필자가 합친 값이다. 로봇을 움직일 때의 chunk당 inference 시간도 W-WAM이 80.06 ms로 Q-VLA의 63.64 ms보다 길다. [Table 6–7][real] · [Table S12][s12] · [Fig. 3][fig2]

## 추가 분석

같은 backbone을 action만으로 학습하면 6번이었으므로, 주방 과제에서 11번이 30번으로 오른 것은 video backbone 덕이 아니다. 차이는 action token이 읽지 않는 미래 frame에 건 loss와 함께 왔고 실행할 때 더 드는 비용이 없어서, 필자라면 이 설계에서 mask로 가린 학습 전용 target을 가져가겠다. 다만 근거가 받치는 문장은 제목보다 좁다. 로봇 pretraining 없이 이 두 backbone으로 만든 policy 가운데, 영상 예측을 함께 학습한 쪽이 더 많은 과제에서 이겼다.

**한계(저자).** 논문에 한계 절은 없다. 결론에서 저자들은 순위가 교란 종류에 따라 달라지고, 실물에서 두 policy 모두 목표 물체 선택과 정밀한 배치를 어려워한다고 적는다. [§6][t13]

**한계(필자의 판단).** 계열마다 backbone이 하나이고 VLA는 두 번째 학습 신호를 받은 적이 없다. 그래서 video 목표가 video backbone이 있어야만 통하는지는 이 연구로 알 수 없다. VLA에 보조 시각 loss를 더하는 것이 오히려 해가 될 수도 있다. [Knowing Is Not Acting은 π0.5 policy에 dense한 시각 supervision을 더했고](/paper/p/2612.26909/), 시작 자세를 옮긴 LIBERO-Plus 372회에서 성공이 36번 줄었다. 또 이 논문의 모든 설정은 한 번 학습한 결과이고 구간 추정이 없는데, LIBERO의 우위는 2,000 episode 중 21개, 실물의 우위는 100회 중 6회다.

**확인 제안.** Q-VLA에 W-WAM의 mask를 본뜬 학습 전용 목표를 준다. 추가 token이 prefix를 읽고 이후 frame의 autoencoder latent를 예측하되 action expert에는 보이지 않게 한다. 데이터, 학습 일정, expert를 그대로 두고 여섯 설정을 seed 세 개 이상으로 돌려, W-WAM에서 측정된 10.65–16.00%p와 이득을 비교한다.

[intro]: https://arxiv.org/pdf/2612.41454v1#page=2
[method]: https://arxiv.org/pdf/2612.41454v1#page=3
[objectives]: https://arxiv.org/pdf/2612.41454v1#page=4
[setup]: https://arxiv.org/pdf/2612.41454v1#page=4
[t123]: https://arxiv.org/pdf/2612.41454v1#page=5
[plus]: https://arxiv.org/pdf/2612.41454v1#page=6
[fig2]: https://arxiv.org/pdf/2612.41454v1#page=7
[real]: https://arxiv.org/pdf/2612.41454v1#page=8
[scaling]: https://arxiv.org/pdf/2612.41454v1#page=9
[t8]: https://arxiv.org/pdf/2612.41454v1#page=10
[t9]: https://arxiv.org/pdf/2612.41454v1#page=11
[fig7]: https://arxiv.org/pdf/2612.41454v1#page=12
[latency]: https://arxiv.org/pdf/2612.41454v1#page=13
[t13]: https://arxiv.org/pdf/2612.41454v1#page=14
[a1]: https://arxiv.org/pdf/2612.41454v1#page=19
[a2]: https://arxiv.org/pdf/2612.41454v1#page=20
[b2]: https://arxiv.org/pdf/2612.41454v1#page=21
[s5]: https://arxiv.org/pdf/2612.41454v1#page=22
[d1]: https://arxiv.org/pdf/2612.41454v1#page=23
[s12]: https://arxiv.org/pdf/2612.41454v1#page=25
[s15]: https://arxiv.org/pdf/2612.41454v1#page=32
[s16]: https://arxiv.org/pdf/2612.41454v1#page=33
[s24]: https://arxiv.org/pdf/2612.41454v1#page=38

### 관련 논문

- [Cardea가 action chunk마다 action expert가 예측 영상을 얼마나 읽을지 학습하는 방식](/paper/p/2612.27229/)
