---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Ψ₀.₁: A Steerable Humanoid VLA Model for Long-Horizon Loco-Manipulation'
description: "Ψ₀.₁ steers a Unitree G1 with a predicted camera view 2.4 seconds ahead. The humanoid averaged 84.8% progress on a household routine and finished 3 of 10 runs unaided."
paper_id: arxiv:2612.06431
permalink: /paper/p/2612.06431/
comment_id: paper-2612.06431
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors:
  - Hongyi Jing
  - Jionghao Wang
  - Songlin Wei
  - Weiduo Yuan
  - Liang Heng
  - Haoyi Lin
  - Yunwan Fu
  - Junsoo Kim
  - Andrew Park
  - Xiawei Liu
  - Muchen Xu
  - Xin Li
  - Wenping Wang
  - Di Huang
  - Yue Wang
affiliations:
  - USC Physical Superintelligence Lab
  - Texas A&M University
  - WorldEngine AI
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06431v1
aliases: [Ψ0.1, Ψ₀.₁, Psi0.1, Psi 0.1, Psi01]
resource_links:
  - label: Project
    url: https://psi-lab.ai/Psi01/
  - label: Weights
    url: https://huggingface.co/USC-PSI-Lab/psix-model
  - label: Data
    url: https://huggingface.co/datasets/USC-PSI-Lab/psix-data
  - label: World-model code
    url: https://github.com/physical-superintelligence-lab/Psi01-ImgWM
summary: "Ψ0.1 renders the head-camera view 2.4 s ahead every 0.8 s and gives that image, with the current view and the instruction, to a VLA whose action chunks drive the SONIC whole-body controller of a Unitree G1. Against four baselines fine-tuned on the same data, it reached 84.8% task progress on a five-task household routine and finished 3 of 10 runs without assistance."
summary_ko: "Ψ0.1은 0.8 s마다 2.4 s 뒤의 head-camera 화면을 생성하고, 이 이미지를 현재 화면·instruction과 함께 VLA에 넣어 Unitree G1의 SONIC whole-body controller로 action chunk를 보낸다. 같은 데이터로 fine-tuning한 baseline 4개와 비교해 5개 task로 이어진 가정 routine에서 task progress 84.8%를 기록했고, 10회 중 3회는 사람의 도움 없이 끝냈다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, artifact.policy, artifact.world-model-release, artifact.training-recipe, modelscope.foundation-model, family.vla, family.world-model, system.hierarchical-policy, embodiment.humanoid, armmodel.unitree-g1, eef.dexterous-hand, morphology.three-finger, task.mobile-manipulation, task.pick-and-place, task.locomotion, scenario.long-horizon, scenario.multi-stage, goal.generalization, learning.imitation-learning, datasource.human-video, release.open-weights, release.open-data, release.open-code, release.demo-video, access.public-download]
featured_tags: [embodiment.humanoid, armmodel.unitree-g1, family.world-model, scenario.long-horizon, metric.real-robot-success-rate]
conditions:
  - label: "Planner · Qwen3-VL-2B VLM pretrained on variable-length FAST action targets, then frozen · MM-DiT action expert post-trained and fine-tuned with flow matching on SONIC-token actions"
    source: "Sections 3.3–3.4, Fig. 2b and Section 4.1"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, role.planner, adapt.input-extension, adapt.frozen-backbone, trainstage.pretraining, trainstage.post-training, trainstage.fine-tuning, objective.next-token-prediction, objective.inverse-dynamics, objective.velocity-prediction, mechanism.flow-matching, backbone.dit, backbone.transformer, fusion.token-injection, inference.multi-step, execution.action-chunking, execution.asynchronous-inference, action.joint-position, modality.rgb, modality.language, modality.proprioception, datasource.human-video, datasource.robot-demonstrations, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, transfer.cross-embodiment-transfer, agent.subgoal-planning]
    sensors: &head_cam
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, use.policy-input, stage.training-and-inference]
  - label: "Image world model · Cosmos3-Nano generation tower trained on about 1.75k h of human egocentric video and about 60 h of humanoid data · one future image 0.8–4.0 s ahead"
    source: "Section 3.2, Fig. 2a and Appendices C and E"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, lineage.world-model, family.world-model, trainstage.fine-tuning, adapt.frozen-backbone, mechanism.diffusion, inference.multi-step, taskgen.image-generation, acceleration.step-reduction, acceleration.quantization, acceleration.compilation, acceleration.caching, goal.inference-acceleration, metric.latency, datasource.human-video, datasource.robot-demonstrations, traincoverage.multi-embodiment-training, modality.rgb, modality.language, agent.subgoal-planning]
  - label: "Subtask predictor · Qwen3-VL-4B fine-tuned on 72 h of humanoid demos with continue/switch labels · queried once per second"
    source: "Section 3.2, Appendix B and Table 4"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, agent.subgoal-planning, agent.episodic-memory, trainstage.fine-tuning, learning.supervised-learning, objective.next-token-prediction, collectionmethod.human-annotation, annotation.pseudo-label, annotation.language-instruction, modality.rgb, modality.language, metric.latency]
  - label: "SONIC whole-body controller · decodes a 64-D motion token into position targets for 29 body joints · chunks joined with inference-time RTC"
    source: "Section 3.4 and Appendices D and F"
    tags: [methodrole.frozen-tool, role.controller, action.joint-position, execution.action-chunking, execution.asynchronous-inference, task.locomotion]
  - label: "Real robot · Unitree G1, two Dex3-1 hands, head-mounted ZED Mini · tabletop PnP · Ψ0.1 SR 90% in-domain (10 trials), 83% novel object and 67% novel container (6 trials each)"
    source: "Fig. 4a and Appendix A"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.three-finger, task.pick-and-place, scenario.tabletop, protocol.closed-loop-rollout, metric.success-rate, exposure.held-out, unseen.unseen-object, evalcoverage.multi-task-evaluation]
    sensors: *head_cam
  - label: "Real robot · whole-body PnP to a pedal bin or a low cart · Ψ0.1 SR 70% in-domain (10 trials), 83% novel object and 83% novel layout (6 trials each)"
    source: "Fig. 4a and Appendix A"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.three-finger, task.pick-and-place, task.mobile-manipulation, task.locomotion, object.articulated-object, protocol.closed-loop-rollout, metric.success-rate, exposure.held-out, unseen.unseen-object, unseen.unseen-layout]
    sensors: *head_cam
  - label: "Real robot · both PnP tasks · Cosmos3, DiT4DiT, Ψ0 and GR00T N1.7 fine-tuned from released weights on the same demos for 40,000 steps"
    source: "Fig. 4a and Section 4.1"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, modelname.cosmos, family.vla, family.wam, trainstage.fine-tuning, ablation.data-matched, evalenv.real-robot, armmodel.unitree-g1, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate, unseen.unseen-object, unseen.unseen-layout]
  - label: "Real robot · five-task household routine, 40 demos per task · 10 full runs · Ψ0.1 task progress 84.8%, 3/10 runs without assistance"
    source: "Table 6, Fig. 4b and Appendix J"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.unitree-g1, embodiment.humanoid, scenario.long-horizon, scenario.multi-stage, task.mobile-manipulation, object.deformable-object, protocol.closed-loop-rollout, metric.task-score, metric.intervention-rate, traincoverage.multi-task-training, unseen.unseen-combination]
    sensors: *head_cam
  - label: "Real robot · same routine · task progress Cosmos3 72.2%, Ψ0 68.7%, GR00T N1.7 67.0%, DiT4DiT 55.7% · no run without assistance"
    source: "Table 6"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, modelname.cosmos, family.vla, family.wam, trainstage.fine-tuning, ablation.data-matched, evalenv.real-robot, armmodel.unitree-g1, scenario.long-horizon, protocol.closed-loop-rollout, metric.task-score, metric.intervention-rate]
  - label: "Real robot · early Task 2 → Task 5 transition from one added demo and 2,000 fine-tuning steps · Ψ0.1 67%, trial count not stated"
    source: "Fig. 4b and Section 4.3"
    tags: [methodrole.proposed-method, evalenv.real-robot, armmodel.unitree-g1, exposure.one-shot, transfer.few-shot-adaptation, unseen.unseen-combination, trainstage.fine-tuning, protocol.closed-loop-rollout, metric.task-score]
  - label: "Real robot · planner ablation on both PnP tasks, 20 trials per task · no future image 3/20 and 4/20 · full model 15/20 and 16/20"
    source: "Table 1"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, armmodel.unitree-g1, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Real robot · future-image horizon and completion-image ablation on novel PnP settings, 12 trials per task"
    source: "Fig. 10 and Appendix H"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.real-robot, armmodel.unitree-g1, task.pick-and-place, protocol.closed-loop-rollout, metric.success-rate, unseen.unseen-object, unseen.unseen-layout]
  - label: "Offline · world-model latency on an RTX 5090 and future-image quality on 2,412 validation queries"
    source: "Tables 2 and 3"
    tags: [protocol.offline-evaluation, metric.latency, taskgen.image-generation, probe.controlled-ablation, statistics.confidence-interval, goal.inference-acceleration]
  - label: "Offline replay · 200 validation episodes, 488 subtask boundaries · trained 4B subtask predictor vs prompted Gemini Robotics-ER 2, GPT-6 Astra and Claude Fable 5.1"
    source: "Table 4 and Appendix G"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, family.vlm, trainstage.training-free, metric.latency, probe.independent-judge, statistics.confidence-interval, agent.subgoal-planning]
  - label: "Failure attribution · 618 logged real-robot rollouts and about 41.5k future images"
    source: "Appendix I and Table 5"
    tags: [probe.error-analysis, auditoutcome.failure-mode, evalenv.real-robot]
  - label: "Public checkpoints · planner fine-tunes at 20,000 steps, world-model base at 80k steps, subtask predictor at 6,000 steps"
    source: "Hugging Face USC-PSI-Lab/psix-model, revision cc6f93c"
    tags: [release.open-weights, access.public-download, repro.hyperparameters, issue.reproducibility]
figures:
  - image: /paper/p/2612.06431/images/psi01-predictor-planner-controller.png
    alt:
      en: "Ψ0.1 overview. The instruction and head-camera image enter the predictor's image world model; its future image goes with the current view to the planner's Qwen3-VL-2B VLM and MM-DiT action expert, whose action tokens drive the SONIC controller. Below: subtask switching, and future images for two prompts at three horizons."
      ko: "Ψ0.1 개요. Instruction과 head-camera 이미지가 predictor의 image world model로 들어가고, 생성된 future image가 현재 화면과 함께 planner의 Qwen3-VL-2B VLM과 MM-DiT action expert로 전달되며, action token이 SONIC controller를 구동한다. 아래에는 subtask 전환과, prompt 두 개·horizon 세 개에 대한 future image가 있다."
    caption:
      en: "Read the top row left to right: predictor, planner, controller. The planner box also shows two training stages, VLM pretraining on 10- to 40-step targets and action-expert post-training on 100 h of SONIC data. Bottom left: the subtask predictor answers continue until a subtask ends, then switches to the next prompt. Bottom right: from the same image, the prompt decides where the robot turns, and a larger Δt shows more progress."
      ko: "위쪽 줄을 왼쪽부터 predictor, planner, controller 순서로 읽는다. Planner 상자에는 학습 단계 두 개, 즉 10–40 step target으로 하는 VLM pretraining과 SONIC data 100 h로 하는 action expert post-training도 함께 그려져 있다. 왼쪽 아래에서 subtask predictor는 subtask가 끝날 때까지 continue를 답하다가 다음 prompt로 switch한다. 오른쪽 아래는 같은 이미지에서 prompt에 따라 로봇이 도는 방향이 달라지고, Δt가 클수록 더 진행된 장면이 생성됨을 보여 준다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.06431v1#page=2
  - image: /paper/p/2612.06431/images/psi01-world-model-and-planner-training.png
    alt:
      en: "(a) Cosmos3-Nano image world model with a frozen understanding tower, a trained generation tower, a sparse five-frame clip and Δt-dependent time positions. (b) The planner's three training stages: future-conditioned VLM pretraining on FAST action tokens, whole-body post-training of the action expert on SONIC tokens, and multi-task fine-tuning."
      ko: "(a) Freeze한 understanding tower, 학습하는 generation tower, 5-frame sparse clip, Δt에 따라 달라지는 시간 위치를 갖춘 Cosmos3-Nano image world model. (b) Planner의 세 학습 단계: FAST action token으로 하는 future-conditioned VLM pretraining, SONIC token으로 하는 action expert의 whole-body post-training, multi-task fine-tuning."
    caption:
      en: "In (a), the snowflake marks the frozen understanding tower and the flame the trained generation tower. Panel 1 shows that one future latent is generated instead of a dense clip, and panel 2 that Δt sets the time positions of the rotary embedding. In (b), the green and purple bars show that a future frame 1 s or 4 s ahead gives a short or long action target. After stage 1 the VLM is frozen and only the action expert learns."
      ko: "(a)에서 눈송이는 freeze한 understanding tower, 불꽃은 학습하는 generation tower를 뜻한다. 1번 패널은 dense clip 대신 future latent 하나만 생성한다는 점을, 2번 패널은 Δt가 rotary embedding의 시간 위치를 정한다는 점을 보여 준다. (b)의 초록·보라 막대는 1 s 뒤와 4 s 뒤 future frame이 각각 짧은 action target과 긴 action target을 만든다는 뜻이다. 1단계 이후에는 VLM을 freeze하고 action expert만 학습한다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.06431v1#page=5
  - image: /paper/p/2612.06431/images/psi01-real-robot-results.png
    alt:
      en: "(a) Spider chart of pick-and-place success rates for five methods across in-domain, novel-object and novel-destination settings. (b) Bar chart of long-horizon task progress per task, on average, and on sequential and early cross-task transitions."
      ko: "(a) In-domain, novel object, novel destination 설정에서 다섯 방법의 pick-and-place success rate를 그린 방사형 그래프. (b) Task별, 평균, 순차 전환과 early 전환의 long-horizon task progress를 그린 막대그래프."
    caption:
      en: "In (a), solid spokes are tabletop PnP and dashed spokes whole-body PnP. Only the teal Ψ0.1 values are labeled; the baseline markers lie on or inside the teal outline. In (b), compare the teal bar with the four baseline bars in each group. The Early T2→T5 group is the transition taught with one demonstration, where three baselines are labeled 0."
      ko: "(a)에서 실선 축은 tabletop PnP, 점선 축은 whole-body PnP다. 숫자는 청록색 Ψ0.1 값에만 붙어 있고, baseline marker는 청록색 윤곽선 위나 안쪽에 있다. (b)에서는 각 묶음의 청록색 막대와 baseline 막대 네 개를 비교한다. Early T2→T5 묶음은 demonstration 하나로 가르친 전환이며, baseline 세 개에 0이 표시돼 있다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.06431v1#page=8
---

## At a Glance

- **Problem.** A VLA that sees only the current image and the instruction tends to replay motions from its training data once objects or layouts change. World action models generate future video alongside the actions, but that video guides the actions only indirectly and is slow to produce for real-time humanoid control.
- **Contribution.** Ψ0.1 splits a humanoid policy into a predictor that renders the head-camera view 2.4 s ahead, a planner that turns the current view, the instruction and that future image into a 30-step whole-body action chunk, and the SONIC controller that executes the chunk on a Unitree G1.
- **Novelty.** The future image is an input to the policy, not an extra output. The world model generates a single latent frame, about 0.3 s per image. The planner's VLM is pretrained to predict every action between the current frame and a frame 1–4 s ahead, so the length of its target depends on how far ahead the image lies.
- **Evidence.** Four baselines were fine-tuned on the same demonstrations for the same 40,000 steps. Ψ0.1 succeeded in 19 of 24 pick-and-place trials with novel objects, containers or layouts, and reached 84.8% task progress on a five-task household routine against 72.2% for the best baseline, Cosmos3. It finished 3 of 10 routine runs with no human assistance; no baseline finished any.
- **Limitation.** All results come from one robot in one lab, with 6 trials per novel setting, no confidence intervals and baseline success rates that are only plotted. The paper does not report the planner's latency or control rate, and the released checkpoints were trained for different numbers of steps than in the paper.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Ψ0.1 runs three learned models on two local RTX 5090 GPUs, one for the planner and the subtask predictor and one for the world model. The planner's actions go to SONIC, a pretrained whole-body controller. The table lists what each part reads and writes, and the steps below follow one instruction from Fig. 1 through a run. [Section 3](https://arxiv.org/pdf/2612.06431v1#page=4) · [Appendix E](https://arxiv.org/pdf/2612.06431v1#page=17)

**Robot and inputs.** The robot is a Unitree G1 with 29 body joints and two three-finger Dex3-1 hands with 7 joints each. An open-source 2-DoF neck from TWIST2 carries a ZED Mini camera on the head. At time t the policy observes the egocentric head-camera image and the positions of all 45 body, hand and neck joints (proprioception). The user gives one language instruction for the whole task. The observation contains no touch, force or depth signal. The world model works on a 448 × 256 canvas; the camera frame rate and the planner's image resolution are not specified in the paper. [Section 3.1](https://arxiv.org/pdf/2612.06431v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=7)

| Component | Input | Output | Rate and latency |
| --- | --- | --- | --- |
| **Subtask predictor** · fine-tuned Qwen3-VL-4B | Current image, instruction, subtasks started so far, embodiment | `continue` or `switch`, next subtask prompt, rough progress | Once per second · median 0.56 s per query on the robot |
| **Image world model** · Cosmos3-Nano generation tower | Current image, current subtask prompt, Δt = 2.4 s | One future image of the view Δt later | Every 0.8 s · about 0.3 s per image |
| **Planner** · Qwen3-VL-2B VLM and an MM-DiT action expert of about 670M parameters | Current image, instruction, latest future image, joint positions | Action chunk of 30 steps, 80 values each | Not specified in the paper |
| **SONIC controller** | 64-D motion token in each action | Position targets for the 29 body joints | Not specified in the paper |

Each action holds 14 hand joint targets, a 64-dimensional SONIC motion token and 2 neck joint targets. SONIC's encoder maps human or G1 motion into this token space, and its control policy decodes a token into joint-position targets for the body. Because the planner commands the whole body through one token, it can produce kneeling or stepping on a bin's pedal, which a controller that tracks upper-body targets and walking commands separately cannot. [Section 3.4](https://arxiv.org/pdf/2612.06431v1#page=6)

**One run: "Pick up the purple grapes and place it on the white cart."**

1. **Pick the subtask.** Once per second the subtask predictor reads the current image, the instruction and its memory, the list of subtask prompts started so far. Early in the run it keeps answering `continue` for "Pick up the purple grapes". It was trained to answer `switch` in the 0.7 s before an annotated subtask ends. On `switch`, the next prompt it outputs, for example "Walk towards the white cart", becomes the current prompt and joins the memory. The predictor also outputs a rough progress estimate; the paper does not say how it is used. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.06431v1#page=16)
2. **Render the view 2.4 s ahead.** Every 0.8 s the world model receives the newest image, the current subtask prompt rather than the full instruction, and Δt = 2.4 s. It renders what the head camera should see 2.4 s later while that subtask is carried out, for example the cart coming into view as the robot turns. Δt enters twice: as seconds in the text caption, and as the frame spacing of a sparse five-frame clip, which sets the time positions of the rotary position embedding. Only one latent frame is generated, with 8 sampling steps, classifier-free guidance 3, flow shift 3, FP8 weights and `torch.compile`. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.06431v1#page=17)
3. **Turn the image into a chunk.** The planner's VLM reads the current image, the instruction and the most recent future image in that order, so under causal attention the future-image tokens see both the current view and the instruction. Each of the action expert's 12 blocks reads features from a different VLM layer, from shallow to deep, and the joint positions enter as one token placed before the action tokens. Flow matching turns noise into a chunk of 30 actions. The planner gets the instruction and the future image, not the subtask prompt. How often the planner is called, how many flow-sampling steps it uses and its latency are not specified in the paper. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=5)
4. **Execute without seams.** SONIC executes the chunks with inference-time Real-Time Chunking (RTC): each new chunk is generated as an inpainting problem conditioned on the actions that will still run before it is ready. The authors scale the guidance term by the size of the residual (α = 0.9) and turn it off at the pure-noise step. The inference delay and execution horizon used by RTC are not given. [Section 3.4](https://arxiv.org/pdf/2612.06431v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.06431v1#page=17)
5. **Re-observe, recover or fail.** Each new future image is generated from the latest observation, and the planner always uses the newest one. A small slip, such as raising the wrong hand, is corrected when the next image still shows the correct hand. If the robot has already moved far toward the wrong object, the world model extends that state and the error persists. The subtask predictor never checks whether a subtask succeeded: after a missed grasp it can still switch to placing, the next future images show the object being placed while the hand is empty, and the robot moves its empty hand to the basket. How a run ends after the last subtask is not specified in the paper; in the evaluations a person restores the scene when a stage fails (see Evidence). [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=20)

**Why Δt = 2.4 s.** A future image is refreshed every 0.8 s and takes about 0.3 s to generate. The authors did not test Δt below 1.8 s, because a shorter horizon would put the image at or behind the robot's state by the time the planner uses it, outside the 1–4 s range seen in pretraining. [Appendix H](https://arxiv.org/pdf/2612.06431v1#page=20)

**Training: data, targets and what is frozen.**

| Model and stage | Data | Target and loss | Trained / frozen |
| --- | --- | --- | --- |
| Subtask predictor | 72 h of humanoid demos: 11,810 episodes, 36,570 subtasks of about 7 s | `continue`/`switch` and next prompt, next-token loss, 8,000 steps | Vision encoder frozen |
| World model | About 1.75k h of human egocentric video, 130k steps; then about 60 h of humanoid data, 5,000 steps | Real frame Δt ahead, Δt between 0.8 and 4.0 s | Generation tower only |
| Planner 1 · VLM pretraining | EgoDex 829 h, then Humanoid Everyday and UnifoLM-WBT | All actions up to a frame 1–4 s ahead as FAST tokens, next-token loss | VLM trained |
| Planner 2 · post-training | About 100 h of humanoid demos converted to SONIC tokens | 30-step chunks of 80-D actions, flow matching | VLM frozen, action expert trained |
| Planner 3 · fine-tuning | Task demos (40 per routine task) | Same, 40,000 steps | VLM frozen, action expert trained |

**Subtask labels.** About 25 h are labeled by hand (Humanoid Everyday and the authors' teleoperation). For the other 47 h, a VLM roughly locates each boundary and the joint trajectories pin it to the frame where the subtask ends. Frames in the last 0.7 s of a subtask are labeled `switch` with the next prompt, and all others `continue`. During training, instructions are paraphrased and the memory list is dropped at random. [Appendix B](https://arxiv.org/pdf/2612.06431v1#page=16)

**World-model data.** The human video is EgoDex (about 700 h) and EgoVerse (about 1,050 h). The humanoid stage uses UnifoLM (about 44 h), the Ψ0 data and the authors' teleoperation. Δt is drawn from bins at 0.8, 1.6 and 3.2 s with weights 0.5, 0.3 and 0.2 and then redrawn uniformly within the bin, and the target frame never crosses the end of the current subtask. The caption names the embodiment, the camera, the subtask text and Δt in seconds. Section 3.2 lists Humanoid Everyday and UnifoLM alongside the human video in the main stage, while Appendix C lists only human video there. The paper does not write out the world model's training loss. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.06431v1#page=16)

**Planner pretraining target.** Following Ψ0, an action is 48 numbers: the wrist poses and fingertip positions of both hands, relative to the current frame. Actions are downsampled from 30 Hz to 10 Hz, so a 1–4 s gap gives 10–40 steps, and a FAST tokenizer turns a sequence into about 300 tokens on average. The same current image paired with a nearer or farther future image yields a shorter or longer target, so the VLM has to read the image. In the humanoid part of pretraining, generated future images replace the real ones with probability 0.5, and 25% of samples use the end frame of the current subtask, clipped to 1–4 s ahead. Pretraining ran 20 days on 32 H100s at batch 1,024. Given a real future image 2.4 s ahead, the duration of the predicted action sequence was off by about 0.3 s. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=6) · [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=7)

**Post-training and fine-tuning.** Post-training uses Humanoid Everyday, UnifoLM-WBT and the Ψ0 data, plus a small set teleoperated through SONIC. Humanoid Everyday and the Ψ0 data were recorded with a separate walking controller, and their states encoded directly make the replayed robot shuffle in place. The lower body is therefore resynthesized with SONIC's motion generator from the recorded velocity and turn commands, combined with the recorded upper-body joints, and then encoded. UnifoLM-WBT is encoded directly. Other hands are retargeted to Dex3-1, and sampled episodes are replayed in simulation to check the conversion; the simulator is not named. Post-training mixes in generated future images with probability 0.5 and drops the joint-position token with probability 0.5 (16 H100s, 3 days, batch 512). Fine-tuning uses only real future frames 1–4 s ahead and adds Gaussian noise to the joint positions. At deployment every future image is generated and Δt is fixed at 2.4 s. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.06431v1#page=17)

{% assign training = page.figures[1] %}
{% include paper-figure.html figure=training lang="en" %}

## Evidence

All policy results come from the real G1 in the authors' lab; there is no simulation benchmark. The baselines are two world action models (WAMs) and two humanoid VLAs. Cosmos3 generates future video and actions in one model, and DiT4DiT conditions an action diffusion transformer on features of a video diffusion transformer. The VLAs are Ψ0, whose architecture the planner follows, and GR00T N1.7. Each baseline starts from its released weights and is fine-tuned on the same multi-task demonstrations for the same 40,000 steps as Ψ0.1. Success rate (SR) counts a trial only if every stage is completed without help. Task Progress is the share of milestones the robot completes itself. When a stage fails, an evaluator steps in so that later stages can still be scored, and the assisted stage earns nothing. [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=8) · [Section 4.2](https://arxiv.org/pdf/2612.06431v1#page=8)

| Real-robot setting | Trials | Ψ0.1 | Comparison |
| --- | --- | --- | --- |
| **Tabletop PnP.** Two objects and a container; the instruction names the object or the order. Novel: 4 objects, 3 containers. | 10 in-domain, 6 per novel setting | SR 90% in-domain, 83% novel object, 67% novel container | Highest or tied-highest in every setting; baseline values are plotted without numbers. [Fig. 4a](https://arxiv.org/pdf/2612.06431v1#page=8) |
| **Whole-body PnP.** Walk to a pedal bin and step on the pedal, or kneel at a low cart. Novel: 6 objects; bin and cart moved so the robot turns about 130° or 180°, or swapped (about 90° in training). | Same | SR 70% in-domain, 83% novel object, 83% novel layout | Same. [Fig. 4a](https://arxiv.org/pdf/2612.06431v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.06431v1#page=15) |
| **Household routine.** Five tasks in one room, 40 demos per task, each demo covering one task. | 10 full runs per method | Task Progress 84.8%, 3 of 10 runs without assistance, 15.2% of stages assisted | Cosmos3 72.2%, Ψ0 68.7%, GR00T N1.7 67.0%, DiT4DiT 55.7%; no baseline run without assistance. [Table 6](https://arxiv.org/pdf/2612.06431v1#page=23) |
| **Cross-task transitions.** Sequential T1→T2 to T4→T5. Early T2→T5 from one added demo and 2,000 more fine-tuning steps. | Not stated separately | Sequential 90%, early 67% | Early: Ψ0, DiT4DiT and Cosmos3 at 0; GR00T N1.7 above 0, unlabeled. [Fig. 4b](https://arxiv.org/pdf/2612.06431v1#page=8) |
| **Planner ablation** on both PnP tasks. | 20 per task (10 in-domain, 10 novel) | Full model 15/20 tabletop, 16/20 whole-body | Ψ0 VLM without future image 3/20, 4/20. With it 11/20, 9/20. Fixed-length pretraining 10/20, 9/20. Variable-length without humanoid post-training 14/20, 13/20. [Table 1](https://arxiv.org/pdf/2612.06431v1#page=10) |
| **Future-image horizon** on the novel PnP settings. | 12 per task | Δt 2.4 s: 75% tabletop, 83% whole-body | 1.8 s 50%, 67%. 3.2 s 75%, 92%. 4.0 s 58%, 83%. Subtask-completion image 58%, 50%. [Fig. 10a](https://arxiv.org/pdf/2612.06431v1#page=20) |

**What "five minutes" means.** The routine consists of collecting fruits and drinks, picking up a cloth and pushing a cart, cleaning the table, pouring water and serving food, and collecting clothes into a laundry basket. Ψ0.1 completes it in about five minutes on average; the paper does not say whether this average includes runs with assistance. A fully autonomous run is one with no intervention at all, which happened in 3 of 10 runs. A stage is declared failed after more than 45 s without progress, or when an object can no longer be recovered, such as being dropped out of reach. The evaluator then restores only the state in which the failed stage would have ended, for example by putting the object back in the hand or moving the robot to where the stage ends, and never performs any motion of the next stage. Per task, Ψ0.1's progress was 88, 97, 78, 86 and 80%; on T1 the Ψ0 bar is higher. [Section 4.3](https://arxiv.org/pdf/2612.06431v1#page=9) · [Appendix J](https://arxiv.org/pdf/2612.06431v1#page=23)

**The abstract's margins.** Ψ0.1's novel PnP results add up to 19 of 24 trials (5, 4, 5 and 5 of 6). The abstract states margins of 25 points in success rate in novel scenes and 43 points in task progress on cross-task transitions over the strongest baseline, but the baseline values behind these margins appear only as unlabeled markers and bars in Fig. 4. For the transition test, only Ψ0.1's planner was fine-tuned on the extra demonstration; the predictor was used as is. [Section 4.3](https://arxiv.org/pdf/2612.06431v1#page=9)

**Generated images in fine-tuning.** Fine-tuning on generated future images instead of real ones lowered whole-body success on the novel settings from 83% to 58%, while tabletop stayed at 75%. A 50/50 mix matched real images. [Fig. 10b](https://arxiv.org/pdf/2612.06431v1#page=20)

| Offline test | Ψ0.1 | Comparison |
| --- | --- | --- |
| **World-model latency** on an RTX 5090, median of 10 queries after 3 warm-ups. | 2 latent frames: 298 ms (0.31 s median on the robot) | 4 latents 595 ms. 25 latents (97-frame clip) 4,254 ms. [Table 2](https://arxiv.org/pdf/2612.06431v1#page=18) |
| **Future-image quality,** 268 validation frames × 9 horizons, against the real frame. | PSNR 13.26, LPIPS 0.488 | Δt in caption only 12.81, 0.506. Cosmos3-Nano 11.76, 0.598. BAGEL-7B-MoT 11.23, 0.615. [Table 3](https://arxiv.org/pdf/2612.06431v1#page=18) |
| **Subtask switching,** 200 validation episodes with 488 boundaries, replayed at one query per second. | On time 0.56, correct next prompt 0.94, 0.56 s per query | Prompted Gemini Robotics-ER 2, GPT-6 Astra, Claude Fable 5.1: on time 0.22, 0.20, 0.18; 3.17, 4.90, 2.58 s. [Table 4](https://arxiv.org/pdf/2612.06431v1#page=19) |

In the switching test the video does not react to the answers and the replay waits for each one, so latency does not affect the scores. A switch is on time if it falls within 1 s of the annotated boundary, Claude Sonnet 5 judged whether a new prompt matched the annotation, and the prompted models were not trained on these annotations. The authors note that absolute image scores are low for every model because the head camera moves and the future is uncertain. A screen of all 618 logged rollouts of Ψ0.1 and its ablations, about 41.5k future images, found none of the listed problems in about 89%. A blurred or misleading future image appeared in about 4%, a planner deviation was corrected in about 1% and propagated in about 3%, and a low-level slip or drop occurred in about 4%. [Appendix G](https://arxiv.org/pdf/2612.06431v1#page=18) · [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=20)

**Released models versus the paper.** As of 2026-12-07, the Hugging Face model repository holds the subtask predictor, the world model and the planner, but its files describe settings that differ from the paper. Both planner fine-tunes (`pnp_steering` and `long_horizon_steering`) stop at 20,000 steps, against 40,000 in the paper. The world model is a "general base" trained for 80k steps at batch 512, against 130k steps at batch 1,024 plus 5,000 humanoid steps. The subtask predictor checkpoint ran 6,000 steps with its vision tower trained, against 8,000 steps with the vision encoder frozen. Both model cards ask users to fine-tune on their own robot before deployment. The world-model code (Psi01-ImgWM) is public. The subtask-predictor card points to `src/psi/psix_hlp/` in the Ψ0 repository, which returned 404 that day, and the project page's Code button has no link yet. [Model repository](https://huggingface.co/USC-PSI-Lab/psix-model) · [Project page](https://psi-lab.ai/Psi01/)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

Ψ0.1 targets the case where a VLA trained on a few tasks ignores the object or destination named in the instruction once the scene changes. The reusable design is to give the policy a short-horizon future image as an input and to pretrain its VLM on targets whose length follows that horizon: in Table 1 a fixed-length target (10/20, 9/20) did no better than Ψ0's single-image VLM given the same future image (11/20, 9/20), while the variable-length target reached 14/20 and 13/20.

**Limitation (authors).** Performance is bounded by future-image quality, and because the subtask predictor never checks success, a missed grasp is followed by images of an empty hand placing the object.

**Limitation (my reading).** The novel-setting margins rest on 6 trials per setting against baselines that are only plotted, and without the planner's call rate and latency the timing behind the 0.8 s refresh cannot be checked. [Table 1](https://arxiv.org/pdf/2612.06431v1#page=10) · [Section 5](https://arxiv.org/pdf/2612.06431v1#page=11) · [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=22)

**Proposed check.** Logging the age of the future image behind each executed chunk and the planner's per-chunk latency, then repeating the novel PnP settings with a slower world-model refresh, would separate how much success depends on what the image shows from how recent it is. [Fig. 10](https://arxiv.org/pdf/2612.06431v1#page=20)

### Related Papers

- [How Cardea adjusts access to predicted video for each action chunk](/paper/p/2612.27229/)
- [How WAMology isolates the effect of video prediction on action](/paper/p/2612.29375/)
- [What changing video noise does to a few-step LingBot-VA policy](/paper/p/2612.17052/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 현재 이미지와 instruction만 보는 VLA는 물체나 배치가 바뀌면 학습 데이터의 동작을 되풀이하는 경향이 있다. 미래 video를 action과 함께 생성하는 world action model은 그 video가 action을 간접적으로만 이끌고, 생성이 느려 humanoid의 real-time 제어에 쓰기 어렵다.
- **기여.** Ψ0.1은 humanoid policy를 세 부분으로 나눈다. Predictor가 2.4 s 뒤의 head-camera 화면을 생성하고, planner가 현재 화면·instruction·그 future image로 30 step의 whole-body action chunk를 만들며, SONIC controller가 이 chunk를 Unitree G1에서 실행한다.
- **Novelty.** Future image를 policy의 추가 출력이 아니라 입력으로 준다. World model은 latent frame 하나만 생성해 이미지 한 장에 약 0.3 s가 걸린다. Planner의 VLM은 현재 frame과 1–4 s 뒤 frame 사이의 action 전체를 예측하도록 pretraining하므로, target 길이가 이미지가 얼마나 앞선 시점인지에 따라 달라진다.
- **검증.** Baseline 4개를 같은 demonstration으로 같은 40,000 step 동안 fine-tuning했다. Ψ0.1은 처음 보는 물체·용기·배치의 pick-and-place trial 24회 중 19회 성공했고, 5개 task로 이어진 가정 routine에서 task progress 84.8%로 가장 높은 baseline인 Cosmos3(72.2%)를 앞섰다. Routine 10회 중 3회는 사람의 도움 없이 끝냈고, 그렇게 끝낸 baseline run은 없었다.
- **한계.** 모든 결과가 한 실험실의 로봇 한 대에서 나왔고, novel 설정당 trial은 6회이며 confidence interval이 없고 baseline success rate는 그림으로만 제시된다. Planner의 latency와 control rate는 보고되지 않았고, 공개 checkpoint는 논문과 다른 training step 수로 학습됐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

Ψ0.1은 학습한 모델 세 개를 로컬 RTX 5090 GPU 두 장에서 돌린다. 한 장은 planner와 subtask predictor, 다른 한 장은 world model이 쓴다. Planner의 action은 pretrained whole-body controller인 SONIC으로 전달된다. 아래 표는 각 구성요소가 무엇을 읽고 무엇을 내보내는지 정리하고, 이어지는 단계는 Fig. 1의 instruction 하나로 한 번의 실행을 따라간다. [Section 3](https://arxiv.org/pdf/2612.06431v1#page=4) · [Appendix E](https://arxiv.org/pdf/2612.06431v1#page=17)

**로봇과 입력.** 로봇은 몸 joint 29개의 Unitree G1에 joint 7개짜리 three-finger Dex3-1 hand 두 개를 단 구성이다. TWIST2의 공개 2-DoF neck이 머리의 ZED Mini camera를 움직인다. 시각 t에 policy는 egocentric head-camera 이미지와 몸·손·목 joint 45개의 position(proprioception)을 관측한다. 사용자는 task 전체에 대해 language instruction 하나를 준다. Observation에는 touch, force, depth 신호가 없다. World model은 448 × 256 canvas에서 동작하고, camera frame rate와 planner 입력 이미지의 해상도는 논문에 명시되지 않았다. [Section 3.1](https://arxiv.org/pdf/2612.06431v1#page=4) · [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=7)

| 구성요소 | 입력 | 출력 | 주기와 latency |
| --- | --- | --- | --- |
| **Subtask predictor** · fine-tuning한 Qwen3-VL-4B | 현재 이미지, instruction, 지금까지 시작한 subtask, embodiment | `continue` 또는 `switch`, 다음 subtask prompt, 대략의 progress | 1초에 한 번 · 로봇에서 query당 중앙값 0.56 s |
| **Image world model** · Cosmos3-Nano의 generation tower | 현재 이미지, 현재 subtask prompt, Δt = 2.4 s | Δt 뒤 화면의 future image 한 장 | 0.8 s마다 · 이미지당 약 0.3 s |
| **Planner** · Qwen3-VL-2B VLM과 약 670M parameter의 MM-DiT action expert | 현재 이미지, instruction, 최신 future image, joint position | 30 step action chunk, step당 값 80개 | 논문에 명시되지 않음 |
| **SONIC controller** | 각 action의 64차원 motion token | 몸 joint 29개의 position target | 논문에 명시되지 않음 |

Action 하나는 hand joint target 14개, 64차원 SONIC motion token, neck joint target 2개로 이뤄진다. SONIC의 encoder는 사람이나 G1의 동작을 이 token 공간으로 보내고, control policy는 token을 몸의 joint-position target으로 푼다. Planner가 token 하나로 몸 전체를 제어하므로 무릎 꿇기나 쓰레기통 페달 밟기 같은 동작이 가능하다. 상체 target과 걷기 명령을 따로 추종하는 controller로는 만들기 어려운 동작이다. [Section 3.4](https://arxiv.org/pdf/2612.06431v1#page=6)

**한 번의 실행: "Pick up the purple grapes and place it on the white cart."**

1. **Subtask를 고른다.** Subtask predictor는 1초에 한 번 현재 이미지, instruction, memory(지금까지 시작한 subtask prompt 목록)를 읽는다. 실행 초반에는 "Pick up the purple grapes"에 대해 계속 `continue`를 답한다. 이 모델은 annotation된 subtask가 끝나기 전 0.7 s 안에서 `switch`를 답하도록 학습됐다. `switch`를 답하면 함께 낸 다음 prompt(예: "Walk towards the white cart")가 현재 prompt가 되고 memory에 추가된다. 대략의 progress도 출력하지만, 논문은 이 값을 어디에 쓰는지 밝히지 않는다. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.06431v1#page=16)
2. **2.4 s 뒤의 화면을 그린다.** World model은 0.8 s마다 최신 이미지, 전체 instruction이 아닌 현재 subtask prompt, Δt = 2.4 s를 받는다. 그리고 그 subtask를 수행할 때 2.4 s 뒤 head camera에 보여야 할 화면을 생성한다. 예를 들면 로봇이 몸을 돌리면서 cart가 시야에 들어오는 장면이다. Δt는 두 경로로 들어간다. Text caption에 초 단위로 적고, 5-frame sparse clip의 frame 간격으로도 넣어 rotary position embedding의 시간 위치를 정한다. 생성하는 latent frame은 하나뿐이며 sampling 8 step, classifier-free guidance 3, flow shift 3, FP8 weight, `torch.compile`을 쓴다. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.06431v1#page=17)
3. **이미지를 action chunk로 바꾼다.** Planner의 VLM은 현재 이미지, instruction, 가장 최근 future image를 이 순서로 읽는다. 그래서 causal attention에서 future image token이 현재 화면과 instruction을 모두 참조한다. Action expert의 12개 block은 각각 얕은 layer부터 깊은 layer까지 서로 다른 VLM layer의 feature를 읽고, joint position은 token 하나로 action token 앞에 붙는다. Flow matching으로 noise에서 action 30개의 chunk를 만든다. Planner가 받는 것은 instruction과 future image이며 subtask prompt는 받지 않는다. Planner의 호출 주기, flow sampling step 수, latency는 논문에 명시되지 않았다. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=5)
4. **끊김 없이 실행한다.** SONIC은 inference-time Real-Time Chunking(RTC)으로 chunk를 실행한다. 새 chunk는 그것이 준비되기 전까지 계속 실행될 action을 조건으로 하는 inpainting 문제로 생성된다. 저자들은 guidance 항을 residual 크기에 맞춰 정규화하고(α = 0.9), 순수 noise 단계에서는 끈다. RTC의 inference delay와 execution horizon 값은 나와 있지 않다. [Section 3.4](https://arxiv.org/pdf/2612.06431v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.06431v1#page=17)
5. **다시 관측하고, 복구하거나 실패한다.** 새 future image는 매번 최신 observation에서 생성되고, planner는 항상 가장 새 이미지를 쓴다. 엉뚱한 손을 드는 것처럼 조금 벗어난 경우에는 다음 이미지가 여전히 맞는 손을 보여 주어 바로잡힌다. 로봇이 이미 잘못된 물체 쪽으로 많이 움직였다면 world model이 그 상태를 이어서 그려 오류가 유지된다. Subtask predictor는 subtask의 성공 여부를 확인하지 않는다. 잡기에 실패해도 놓기 단계로 넘어갈 수 있고, 그러면 다음 future image는 손이 빈 채로 물체를 놓는 장면을 보여 주며 로봇은 빈손을 basket으로 옮긴다. 마지막 subtask 뒤에 실행을 어떻게 끝내는지는 논문에 명시되지 않았다. 평가에서는 단계가 실패하면 사람이 장면을 복원한다(검증 결과 참고). [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=20)

**Δt = 2.4 s인 이유.** Future image는 0.8 s마다 갱신되고 생성에 약 0.3 s가 걸린다. 저자들은 1.8 s보다 짧은 Δt는 시험하지 않았다. 그보다 짧으면 planner가 쓰는 시점에 이미지가 로봇의 현재 상태와 같거나 뒤처져, pretraining에서 본 1–4 s 범위를 벗어나기 때문이다. [Appendix H](https://arxiv.org/pdf/2612.06431v1#page=20)

**학습: 데이터, target, freeze하는 부분.**

| 모델과 단계 | 데이터 | Target과 loss | 학습 / freeze |
| --- | --- | --- | --- |
| Subtask predictor | Humanoid demo 72 h: episode 11,810개, 약 7 s 길이의 subtask 36,570개 | `continue`/`switch`와 다음 prompt, next-token loss, 8,000 step | Vision encoder freeze |
| World model | 사람 egocentric video 약 1.75k h로 130k step, 이어서 humanoid data 약 60 h로 5,000 step | Δt 뒤의 실제 frame, Δt는 0.8–4.0 s | Generation tower만 학습 |
| Planner 1 · VLM pretraining | EgoDex 829 h, 이어서 Humanoid Everyday와 UnifoLM-WBT | 1–4 s 뒤 frame까지의 action 전체를 FAST token으로, next-token loss | VLM 학습 |
| Planner 2 · post-training | SONIC token으로 변환한 humanoid demo 약 100 h | 80차원 action의 30 step chunk, flow matching | VLM freeze, action expert 학습 |
| Planner 3 · fine-tuning | Task demo(routine task당 40개) | 같음, 40,000 step | VLM freeze, action expert 학습 |

**Subtask label.** 약 25 h는 사람이 직접 label을 달았다(Humanoid Everyday와 저자들의 teleoperation data). 나머지 47 h는 VLM이 각 boundary를 대략 찾고, joint trajectory로 subtask가 끝나는 frame을 확정한다. Subtask 마지막 0.7 s 안의 frame은 다음 prompt와 함께 `switch`, 나머지는 `continue`로 label한다. 학습 중에는 instruction을 paraphrase하고 memory 목록을 무작위로 뺀다. [Appendix B](https://arxiv.org/pdf/2612.06431v1#page=16)

**World model 데이터.** 사람 video는 EgoDex(약 700 h)와 EgoVerse(약 1,050 h)다. Humanoid 단계는 UnifoLM(약 44 h), Ψ0 data, 저자들의 teleoperation data를 쓴다. Δt는 0.8, 1.6, 3.2 s 세 bin에서 가중치 0.5, 0.3, 0.2로 bin을 고른 뒤 bin 안에서 uniform하게 다시 sampling하고, target frame은 현재 subtask의 끝을 넘지 않는다. Caption에는 embodiment, camera, subtask 문장, 초 단위 Δt를 적는다. Section 3.2는 첫 학습 단계에서 사람 video와 함께 Humanoid Everyday와 UnifoLM도 썼다고 적지만, Appendix C는 그 단계에 사람 video만 적는다. World model의 training loss는 논문에 따로 적혀 있지 않다. [Section 3.2](https://arxiv.org/pdf/2612.06431v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.06431v1#page=16)

**Planner pretraining target.** Ψ0를 따라 action은 값 48개, 즉 두 손의 wrist pose와 fingertip position을 현재 frame 기준으로 나타낸다. Action을 30 Hz에서 10 Hz로 줄이므로 1–4 s 간격은 10–40 step이 되고, FAST tokenizer가 sequence 하나를 평균 약 300개 token으로 바꾼다. 같은 현재 이미지라도 더 가까운 future image와 짝지으면 target이 짧아지고 더 먼 이미지와 짝지으면 길어지므로, VLM은 이미지를 읽어야 한다. Pretraining의 humanoid 부분에서는 확률 0.5로 실제 future frame 대신 생성한 이미지를 쓰고, sample의 25%는 1–4 s 범위로 자른 현재 subtask의 끝 frame을 future image로 쓴다. Pretraining은 H100 32장으로 20일, batch 1,024로 진행했다. 2.4 s 뒤의 실제 future image를 주면 예측한 action sequence의 길이는 2.4 s에서 약 0.3 s 벗어났다. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=6) · [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=7)

**Post-training과 fine-tuning.** Post-training에는 Humanoid Everyday, UnifoLM-WBT, Ψ0 data와 SONIC으로 직접 teleoperation한 소량의 data를 쓴다. Humanoid Everyday와 Ψ0 data는 걷기를 따로 맡는 controller로 기록돼, state를 그대로 encoding해 재생하면 로봇이 걷지 못하고 제자리에서 발을 끈다. 그래서 기록된 속도·회전 명령으로 SONIC의 motion generator가 하체 동작을 다시 합성하고, 기록된 상체 joint와 합친 뒤 encoding한다. UnifoLM-WBT는 그대로 encoding한다. 다른 hand는 Dex3-1로 retarget하고, 일부 episode를 뽑아 simulation에서 재생해 변환을 확인한다. Simulator 이름은 나와 있지 않다. Post-training은 확률 0.5로 생성한 future image를 섞고 확률 0.5로 joint-position token을 뺀다(H100 16장, 3일, batch 512). Fine-tuning은 1–4 s 뒤의 실제 future frame만 쓰고 joint position에 Gaussian noise를 더한다. 배포 때는 모든 future image가 생성 이미지이고 Δt는 2.4 s로 고정한다. [Section 3.3](https://arxiv.org/pdf/2612.06431v1#page=6) · [Appendix D](https://arxiv.org/pdf/2612.06431v1#page=17)

{% assign training = page.figures[1] %}
{% include paper-figure.html figure=training lang="ko" %}

## 검증 결과

모든 policy 결과는 저자들의 실험실에 있는 실제 G1에서 나왔고 simulation benchmark는 없다. Baseline은 world action model(WAM) 두 개와 humanoid VLA 두 개다. Cosmos3는 한 모델에서 future video와 action을 함께 생성하고, DiT4DiT는 video diffusion transformer의 feature를 조건으로 action diffusion transformer를 돌린다. VLA는 planner가 구조를 따른 Ψ0와 GR00T N1.7이다. 모든 baseline은 공개 weight에서 시작해 Ψ0.1과 같은 multi-task demonstration으로 같은 40,000 step 동안 fine-tuning했다. Success rate(SR)는 모든 단계를 도움 없이 끝낸 trial만 성공으로 센다. Task Progress는 로봇이 스스로 완료한 milestone의 비율이다. 단계가 실패하면 평가자가 개입해 이후 단계를 계속 평가할 수 있게 하고, 도움을 받은 단계에는 점수를 주지 않는다. [Section 4.1](https://arxiv.org/pdf/2612.06431v1#page=8) · [Section 4.2](https://arxiv.org/pdf/2612.06431v1#page=8)

| 실제 로봇 설정 | Trial 수 | Ψ0.1 | 비교 |
| --- | --- | --- | --- |
| **Tabletop PnP.** 물체 두 개와 용기 하나. Instruction이 놓을 물체나 순서를 정한다. Novel: 물체 4종, 용기 3종. | In-domain 10회, novel 설정당 6회 | SR in-domain 90%, novel object 83%, novel container 67% | 모든 설정에서 최고 또는 공동 최고. Baseline 값은 숫자 없이 그림으로만 제시된다. [Fig. 4a](https://arxiv.org/pdf/2612.06431v1#page=8) |
| **Whole-body PnP.** 페달식 쓰레기통까지 걸어가 페달을 밟거나, 낮은 cart 앞에서 무릎을 꿇는다. Novel: 물체 6종, 쓰레기통과 cart를 로봇이 약 130°나 180° 돌아야 하는 위치로 옮기거나 서로 바꿈(학습은 약 90°). | 같음 | SR in-domain 70%, novel object 83%, novel layout 83% | 같음. [Fig. 4a](https://arxiv.org/pdf/2612.06431v1#page=8) · [Appendix A](https://arxiv.org/pdf/2612.06431v1#page=15) |
| **가정 routine.** 한 방에서 task 5개, task당 demo 40개, demo 하나는 task 하나만 담는다. | 방법당 전체 routine 10회 | Task Progress 84.8%, 10회 중 3회는 도움 없이 완료, 도움 받은 단계 15.2% | Cosmos3 72.2%, Ψ0 68.7%, GR00T N1.7 67.0%, DiT4DiT 55.7%. 도움 없이 끝난 baseline run은 없다. [Table 6](https://arxiv.org/pdf/2612.06431v1#page=23) |
| **Task 간 전환.** 순차 전환 T1→T2부터 T4→T5까지. Early 전환 T2→T5는 demo 하나를 추가하고 2,000 step 더 fine-tuning. | 따로 명시되지 않음 | 순차 90%, early 67% | Early에서 Ψ0, DiT4DiT, Cosmos3는 0. GR00T N1.7은 0보다 크지만 숫자 표기가 없다. [Fig. 4b](https://arxiv.org/pdf/2612.06431v1#page=8) |
| **Planner ablation**, 두 PnP task. | Task당 20회(in-domain 10, novel 10) | 전체 모델 tabletop 15/20, whole-body 16/20 | Future image 없는 Ψ0 VLM 3/20, 4/20. Future image를 주면 11/20, 9/20. Fixed-length pretraining 10/20, 9/20. Humanoid post-training 없는 variable-length 14/20, 13/20. [Table 1](https://arxiv.org/pdf/2612.06431v1#page=10) |
| **Future image horizon**, novel PnP 설정. | Task당 12회 | Δt 2.4 s: tabletop 75%, whole-body 83% | 1.8 s 50%, 67%. 3.2 s 75%, 92%. 4.0 s 58%, 83%. Subtask 완료 이미지 58%, 50%. [Fig. 10a](https://arxiv.org/pdf/2612.06431v1#page=20) |

**"5분"의 의미.** Routine은 과일과 음료 모으기, 천을 집고 cart 밀기, 테이블 청소, 물 따르고 음식 차리기, 옷을 빨래 바구니에 모으기로 이뤄진다. Ψ0.1은 평균 약 5분에 routine을 끝내지만, 이 평균에 도움을 받은 run이 포함되는지는 논문에 없다. Fully autonomous run은 개입이 한 번도 없었던 run이며, 10회 중 3회였다. 45 s 넘게 진전이 없거나, 물체를 손이 닿지 않는 곳에 떨어뜨리는 등 복구할 수 없는 상태가 되면 그 단계를 실패로 선언한다. 평가자는 실패한 단계가 끝났어야 할 상태만 복원하고(물체를 다시 손에 쥐여 주거나 로봇을 그 단계가 끝나는 위치로 옮기는 식), 다음 단계의 동작은 대신하지 않는다. Task별 Ψ0.1의 progress는 88, 97, 78, 86, 80%이고, T1에서는 Ψ0 막대가 더 높다. [Section 4.3](https://arxiv.org/pdf/2612.06431v1#page=9) · [Appendix J](https://arxiv.org/pdf/2612.06431v1#page=23)

**초록의 차이 수치.** Ψ0.1의 novel PnP 결과를 합하면 24회 중 19회다(각 6회 중 5, 4, 5, 5회). 초록은 가장 강한 baseline보다 novel 장면의 success rate가 25%p, task 간 전환의 task progress가 43%p 높다고 적지만, 근거가 되는 baseline 값은 Fig. 4에 숫자 없는 marker와 막대로만 나온다. 전환 실험에서 Ψ0.1은 추가 demo로 planner만 fine-tuning했고 predictor는 그대로 썼다. [Section 4.3](https://arxiv.org/pdf/2612.06431v1#page=9)

**Fine-tuning에 생성 이미지를 쓴 경우.** 실제 future frame 대신 생성한 future image로 fine-tuning하면 novel 설정의 whole-body success가 83%에서 58%로 떨어졌고, tabletop은 75%로 같았다. 실제와 생성 이미지를 50:50으로 섞으면 실제 이미지만 쓴 경우와 같았다. [Fig. 10b](https://arxiv.org/pdf/2612.06431v1#page=20)

| Offline 실험 | Ψ0.1 | 비교 |
| --- | --- | --- |
| **World model latency**, RTX 5090, warm-up 3회 뒤 query 10회의 중앙값. | Latent frame 2개: 298 ms(로봇 로그 중앙값 0.31 s) | Latent 4개 595 ms. Latent 25개(97-frame clip) 4,254 ms. [Table 2](https://arxiv.org/pdf/2612.06431v1#page=18) |
| **Future image 품질**, validation frame 268개 × horizon 9개, 실제 frame과 비교. | PSNR 13.26, LPIPS 0.488 | Δt를 caption에만 넣은 경우 12.81, 0.506. Cosmos3-Nano 11.76, 0.598. BAGEL-7B-MoT 11.23, 0.615. [Table 3](https://arxiv.org/pdf/2612.06431v1#page=18) |
| **Subtask 전환**, validation episode 200개, boundary 488개, 1초에 query 한 번으로 재생. | On time 0.56, 다음 prompt 정답 0.94, query당 0.56 s | Prompt만 준 Gemini Robotics-ER 2, GPT-6 Astra, Claude Fable 5.1: on time 0.22, 0.20, 0.18, 3.17, 4.90, 2.58 s. [Table 4](https://arxiv.org/pdf/2612.06431v1#page=19) |

Subtask 전환 실험에서 video는 모델의 답에 반응하지 않고, 재생이 매 답을 기다리므로 latency는 점수에 영향을 주지 않는다. Annotation된 boundary로부터 1 s 안에 switch하면 on time이고, 새 prompt가 annotation과 같은 뜻인지는 Claude Sonnet 5가 판정했다. Prompt만 준 모델들은 이 annotation으로 학습하지 않았다. 저자들은 head camera가 움직이고 미래가 불확실해 모든 모델의 이미지 점수 절대값이 낮다고 밝힌다. Ψ0.1과 ablation의 rollout 618개 전체 로그(future image 약 41.5k장)를 살펴보니 약 89%에서는 아래 문제가 없었다. 흐리거나 잘못된 future image가 약 4%, planner가 future image에서 벗어났다가 바로잡힌 경우가 약 1%, 오류가 이어진 경우가 약 3%, 미끄러지거나 떨어뜨리는 low-level 실행 실패가 약 4%였다. [Appendix G](https://arxiv.org/pdf/2612.06431v1#page=18) · [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=20)

**공개 모델과 논문 설정의 차이.** 2026-12-07 기준 Hugging Face model repository에는 subtask predictor, world model, planner가 모두 올라와 있지만, 파일에 적힌 설정은 논문과 다르다. Planner fine-tuning checkpoint 두 개(`pnp_steering`, `long_horizon_steering`)는 20,000 step에서 멈췄고 논문은 40,000 step이다. World model은 batch 512로 80k step 학습한 "general base"이고, 논문은 batch 1,024로 130k step에 humanoid 5,000 step을 더했다. Subtask predictor checkpoint는 vision tower까지 학습한 6,000 step이고, 논문은 vision encoder를 freeze하고 8,000 step 학습했다. 두 model card 모두 자기 로봇에서 fine-tuning한 뒤 배포하라고 적는다. World model 코드(Psi01-ImgWM)는 공개돼 있다. Subtask predictor card가 가리키는 Ψ0 repository의 `src/psi/psix_hlp/`는 같은 날 404였고, 프로젝트 페이지의 Code 버튼에는 아직 링크가 없다. [Model repository](https://huggingface.co/USC-PSI-Lab/psix-model) · [Project page](https://psi-lab.ai/Psi01/)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

Ψ0.1이 겨냥한 문제는 적은 task로 학습한 VLA가 장면이 바뀌면 instruction이 지정한 물체나 목적지를 무시하는 상황이다. 가져갈 설계는 짧은 horizon의 future image를 policy 입력으로 주고, VLM을 그 horizon에 따라 길이가 달라지는 target으로 pretraining하는 것이다. Table 1에서 fixed-length target(10/20, 9/20)은 같은 future image를 받은 Ψ0의 single-image VLM(11/20, 9/20)보다 낫지 않았고, variable-length target은 14/20, 13/20이었다.

**한계(저자).** 성능이 future image 품질에 묶여 있고, subtask predictor가 성공 여부를 확인하지 않아 잡기에 실패하면 빈손으로 물체를 놓는 이미지가 이어진다.

**한계(필자의 판단).** Novel 설정의 차이는 설정당 6회와 그림으로만 제시된 baseline에 기대고 있고, planner의 호출 주기와 latency가 없어 0.8 s 갱신 주기를 둘러싼 timing을 확인할 수 없다. [Table 1](https://arxiv.org/pdf/2612.06431v1#page=10) · [Section 5](https://arxiv.org/pdf/2612.06431v1#page=11) · [Appendix I](https://arxiv.org/pdf/2612.06431v1#page=22)

**확인 제안.** 실행한 chunk마다 조건으로 쓴 future image가 생성된 지 얼마나 지났는지와 planner의 chunk당 latency를 기록하고, world model 갱신 주기를 늘려 novel PnP 설정을 다시 평가하면, 성능이 이미지가 보여 주는 내용에 얼마나 의존하고 이미지가 얼마나 최근 것인지에 얼마나 의존하는지 구분할 수 있다. [Fig. 10](https://arxiv.org/pdf/2612.06431v1#page=20)

### 관련 논문

- [Cardea가 동작 묶음마다 미래 영상의 활용량을 조절하는 방식](/paper/p/2612.27229/)
- [WAMology가 영상 예측이 행동에 주는 효과를 분리한 실험](/paper/p/2612.29375/)
- [LingBot-VA의 추론 단계를 줄일 때 영상 잡음이 미치는 영향](/paper/p/2612.17052/)
