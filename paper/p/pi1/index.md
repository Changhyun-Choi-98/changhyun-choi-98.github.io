---
layout: paper-brief
nav_exclude: true
section: paper
title: "π₁: Action-native pre-training for long-horizon reasoning and dexterous control"
description: "How does π₁ recover a packing mistake? Follow its two levels of reasoning and see why a 6 min 53 s physical task horizon measures progress on a human time scale."
paper_id: "https://www.pi.website/download/pi1.pdf"
permalink: /paper/p/pi1/
comment_id: paper-pi1
date: 2026-12-17
last_modified_at: 2026-12-18
published_on: 2026-12-16
language: en
comments: true
authors: ["Physical Intelligence"]
affiliations: ["Physical Intelligence"]
venue: "Physical Intelligence technical report"
paper_version: "December 2026"
paper_url: "https://www.pi.website/download/pi1.pdf"
aliases: ["π₁", "π1", "pi1", "pi 1", "파이원", "Physical Intelligence", "Expanding the Horizon of Physical Autonomy", "Qwen3", "π0.7", "pi0.7", "Action-native pre-training"]
resource_links:
  - label: "Research post and videos"
    url: "https://www.pi.website/blog/pi1"
summary: "π₁ checks what remains to be done every 1–2 seconds and revises hand motions about every 250 ms. A packing error shows how the two decisions interact, while the 6 min 53 s horizon measures progress against expert teleoperation time."
summary_ko: "π₁은 1~2초마다 남은 일을 확인하고 약 250 ms마다 손을 어떻게 움직일지 다시 판단한다. 저울에서 부품 하나를 덜어낸 사례로 두 판단의 관계를 살펴보고, 숙련자의 원격조작 시간을 기준으로 계산한 6분 53초의 의미를 짚는다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, domain.computer-vision, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.dexterous-manipulation, topic.representation-learning, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, artifact.encoder, artifact.evaluation-protocol, family.vla, family.vlm, modelscope.foundation-model, modelscope.generalist-model, goal.generalization, goal.control-responsiveness, release.demo-video]
featured_tags: [modelname.pi, family.vla, scenario.long-horizon, mechanism.flow-matching, execution.asynchronous-inference]
conditions:
  - label: "π₁ · language-only Qwen3-8B initialization and multimodal training"
    source: "§3, Eq. 1 and Fig. 3, pp. 4–5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, modelname.pi, lineage.llm, adapt.module-addition, family.llm, backbone.transformer, trainstage.pretraining, trainstage.co-training, traincoverage.multi-task-training, datasource.internet-data, datasource.human-video, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.policy-rollouts, taskgen.language-modeling, modality.language, modality.proprioception, execution.action-chunking]
    sensors:
      - [cameraview.multi-view, use.policy-input, stage.training-and-inference]
  - label: "π₁ · ViT-g/16 learned from scratch with action, geometry and language targets"
    source: "§3.1, p. 5"
    tags: [methodrole.proposed-method, family.vision-encoder, backbone.transformer, objective.contrastive-learning, objective.action-regression, learning.supervised-learning, stage.training-only]
  - label: "π₁ · action and video generation with a frozen video VAE"
    source: "§3.3 and Fig. 3, pp. 4–6"
    tags: [methodrole.proposed-method, mechanism.flow-matching, taskgen.video-prediction, objective.velocity-prediction, trainstage.co-training, execution.action-chunking]
  - label: "π₁ · distributional value expert and advantage quantile"
    source: "§§2 and 3.4, pp. 3–4 and 6"
    tags: [methodrole.proposed-method, role.critic, learning.offline-rl, trainstage.pretraining]
  - label: "π₁ · asynchronous plan, object memory and motion updates"
    source: "§§3.2 and 3.5, Figs. 4 and 9, pp. 5–7 and 11. PI research post, architecture section."
    tags: [methodrole.proposed-method, modelname.pi, system.hierarchical-policy, execution.closed-loop, execution.asynchronous-inference, execution.action-chunking, agent.subgoal-planning, agent.episodic-memory, agent.replanning, agent.failure-recovery, agent.self-verification, action.gripper-command, action.joint-position, armcount.bimanual, role.planner, role.executor, scenario.multi-stage, object.partial-observability]
  - label: "π₁ · physical task horizon in eight unseen environments"
    source: "§§4–5.1, Figs. 5–9, pp. 7–11"
    tags: [methodrole.proposed-method, modelname.pi, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, scenario.short-horizon, scenario.long-horizon, object.clutter, task.pick-and-place, task.mobile-manipulation, collectionmethod.synthetic-generation, collectionmethod.teleoperation, unseen.unseen-scene, unseen.unseen-object, metric.task-score, metric.throughput]
  - label: "π₀ and π₀.₅ · earlier robot policies in the horizon evaluation"
    source: "§5.1, Fig. 7, pp. 9–10"
    tags: [methodrole.baseline, modelname.pi0, modelname.pi0-5, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.throughput]
  - label: "π₀.₆ and π₀.₇ · other π series comparisons"
    source: "§5.1, Fig. 7, pp. 9–10"
    tags: [methodrole.baseline, modelname.pi, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.throughput]
  - label: "GPT-6.2 Astra and Fable 5.2 · inspect-robots end-effector interface"
    source: "§5.1, pp. 9–10"
    tags: [methodrole.baseline, family.vlm, agent.tool-use, action.cartesian-pose, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.throughput]
  - label: "π₁ · held-out household instructions, groceries, cooking and laundry"
    source: "§5.2, Figs. 10–11, pp. 11–14"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, scenario.long-horizon, unseen.unseen-instruction, unseen.unseen-scene, unseen.unseen-object, task.folding, task.tool-use, task.pick-and-place, object.deformable-object, metric.task-score]
  - label: "π₁ · specialization on kitting, wire harness assembly and espresso"
    source: "§5.2, Figs. 10–11, pp. 11–14"
    tags: [methodrole.proposed-method, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, scenario.long-horizon, exposure.seen, task.assembly, task.tool-use, task.button-pressing, task.pouring, metric.task-score]
  - label: "π₀.₇ and GPT-6.2 Astra · six practical task comparisons"
    source: "§5.2, Fig. 11, pp. 13–14"
    tags: [methodrole.baseline, evalenv.real-robot, protocol.closed-loop-rollout, scenario.long-horizon, metric.task-score]
  - label: "π₁ with and without thinking · simulated transfer to eight novel configurations"
    source: "§5.3, Figs. 12–13, pp. 14–15"
    tags: [methodrole.proposed-method, evalenv.simulation, exposure.zero-shot, unseen.unseen-robot, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, armmodel.kinova-gen3, armcount.single-arm, armcount.bimanual, action.cartesian-delta, task.pick-and-place, task.insertion, metric.task-score]
  - label: "π₀.₇ · simulated transfer and seen ARX reference"
    source: "§5.3, Fig. 13"
    tags: [methodrole.baseline, modelname.pi, evalenv.simulation, transfer.cross-embodiment-transfer, action.cartesian-delta, metric.task-score]
  - label: "π₁ with thinking · real Dexmate Vega-1P in the office"
    source: "§5.3, Figs. 12–13, pp. 14–15"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.mobile-manipulator, exposure.zero-shot, unseen.unseen-robot, transfer.cross-embodiment-transfer, action.cartesian-delta, task.pick-and-place, metric.task-score]
  - label: "π₁ with thinking · real FANUC CRX-30iA, tea box and tape"
    source: "§5.3, Figs. 12–13, pp. 14–15"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, embodiment.fixed-base-arm, exposure.zero-shot, unseen.unseen-robot, transfer.cross-embodiment-transfer, action.cartesian-delta, task.pick-and-place, metric.task-score]
  - label: "π₀.₇ · real Vega-1P and CRX-30iA transfer"
    source: "§5.3, Fig. 13"
    tags: [methodrole.baseline, modelname.pi, evalenv.real-robot, exposure.zero-shot, unseen.unseen-robot, transfer.cross-embodiment-transfer, action.cartesian-delta, metric.task-score]
  - label: "π₁ · 38 public and 18 internal vision-language benchmarks"
    source: "§5.4.1, Table 1 and Figs. 14–15"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.offline-evaluation, family.vlm, metric.task-score, metric.latency]
  - label: "π₁ · 13 frozen-encoder probes with trained prediction heads"
    source: "§5.4.2, Fig. 16, pp. 17–18"
    tags: [methodrole.proposed-method, family.vision-encoder, taskgen.representation-probing, taskgen.classification, adapt.frozen-backbone, adapt.head-only-tuning, datasetname.imagenet, protocol.offline-evaluation, exposure.held-out]
    sensors:
      - [cameraview.wrist-camera, stage.offline-assessment, use.evaluation-only]
  - label: "Qwen3-VL and SigLIPv2 · visual feature probe baselines"
    source: "§5.4.2, Fig. 16"
    tags: [methodrole.baseline, modelname.qwen3-vl, family.vision-encoder, adapt.frozen-backbone, taskgen.representation-probing, protocol.offline-evaluation]
  - label: "Qwen3-VL base · same robot sample count, both task lengths"
    source: "§5.5, Fig. 17, pp. 17–18"
    tags: [methodrole.baseline, methodrole.ablation, modelname.qwen3-vl, trainstage.fine-tuning, evalenv.real-robot, scenario.short-horizon, scenario.long-horizon, probe.matched-baseline, metric.throughput, metric.task-score]
  - label: "π₁ · no advanced reasoning, both task lengths"
    source: "§5.5, Fig. 17"
    tags: [methodrole.ablation, evalenv.real-robot, scenario.short-horizon, scenario.long-horizon, probe.controlled-ablation, metric.throughput, metric.task-score]
  - label: "π₁ · removing video loss during training, short tasks"
    source: "§5.5, Fig. 17"
    tags: [methodrole.ablation, evalenv.real-robot, scenario.short-horizon, probe.controlled-ablation, metric.throughput, metric.task-score]
  - label: "π₁ · zero advantage quantile at inference, short tasks"
    source: "§5.5, Fig. 17"
    tags: [methodrole.ablation, evalenv.real-robot, scenario.short-horizon, probe.controlled-ablation, metric.throughput, metric.task-score]
figures:
  - image: /paper/p/pi1/images/architecture.png
    alt:
      en: "A vision transformer and text feed the π₁ backbone. The generation expert produces actions and future video latents, and the value expert estimates V and Q."
      ko: "ViT와 언어 입력을 받는 π₁ backbone, 연속 action과 미래 video latent를 만드는 generation expert, V와 Q를 추정하는 value expert."
    caption:
      en: "Follow the three paths above the backbone. Discrete actions supervise the backbone, continuous actions reach the robot, and the dashed video path provides training targets."
      ko: "Backbone 위의 세 경로를 보자. 이산 action은 backbone을 학습시키고 연속 action은 로봇에 전달된다. 점선으로 표시한 미래 영상 경로는 학습에 쓰인다."
    locator: "Fig. 3 · p. 4"
    source: https://www.pi.website/download/pi1.pdf#page=4
  - image: /paper/p/pi1/images/kitting.png
    alt:
      en: "In a real packing trial a robot retrieves a dropped drill bit, sees two levels on a scale reading 5.40 g, removes one and delivers the sealed kit."
      ko: "실물 포장 실험에서 떨어진 드릴 비트를 주운 뒤 저울 위 수평계 두 개 중 하나를 덜어내고 밀봉한 키트를 전달한다."
    caption:
      en: "Read frames four and five together. The order calls for one level of about 2.75 g. The scale reads 5.40 g before the gripper takes one away. The eight minutes refer to this trial."
      ko: "넷째와 다섯째 장면을 이어서 보자. 주문은 약 2.75 g짜리 수평계 한 개다. 저울에 5.40 g이 표시되자 gripper가 하나를 덜어낸다. 8분은 이 시행의 실제 소요 시간이다."
    locator: "Fig. 10 · row 2 · p. 12"
    source: https://www.pi.website/download/pi1.pdf#page=12
  - image: /paper/p/pi1/images/reasoning.png
    alt:
      en: "The plan records a screwdriver in a tray. A new image shows a lifted hacksaw and the motion description coordinates the two grippers."
      ko: "드라이버가 쟁반에 들어간 상태에서 새 관측으로 쇠톱을 들어 올린 것을 확인하고 두 gripper의 동작을 정하는 과정."
    caption:
      en: "The pink block updates the object record and selects a destination. The green block describes how to take hold of the frame. The two intervals label reasoning updates."
      ko: "분홍 영역에서 물체의 상태를 고쳐 쓰고 목적지를 정한다. 초록 영역에서는 어느 손으로 프레임을 어떻게 잡을지 기술한다. 두 시간 간격은 각각의 reasoning 갱신 주기다."
    locator: "Fig. 4 · p. 6"
    source: https://www.pi.website/download/pi1.pdf#page=6
  - image: /paper/p/pi1/images/horizon.png
    alt:
      en: "Four plots show task progress against expert duration, the fitted 50% horizon, mean progress and successes per hour."
      ko: "숙련자의 원격조작 시간별 task progress와 50% 지점, 평균 진행도, 시간당 성공 건수를 그린 네 패널."
    caption:
      en: "At top left, trace the 50% line to the yellow curve and then down to expert time on the log scale. At bottom right, the denominator changes to the hours the robot actually spent."
      ko: "왼쪽 위에서 50% 선과 노란 곡선이 만나는 지점을 찾고 아래 로그 축에서 숙련자의 수행 시간을 읽는다. 오른쪽 아래에서는 실제 로봇이 사용한 시간이 분모다."
    locator: "Fig. 7 · p. 9"
    source: https://www.pi.website/download/pi1.pdf#page=9
  - image: /paper/p/pi1/images/ablations.png
    alt:
      en: "Five variants on short tasks and three on longer tasks, each evaluated by throughput and task progress."
      ko: "짧은 과제의 다섯 조건과 긴 과제의 세 조건에서 각각 처리량과 task progress를 비교한 막대그래프."
    caption:
      en: "Blue keeps the rest of the recipe on a Qwen3-VL base. Pink removes advanced reasoning. The green and purple bars appear only in the short-task comparison."
      ko: "파란색은 Qwen3-VL에 나머지 학습·추론 설계를 유지한 조건, 분홍색은 고급 reasoning을 뺀 조건이다. 초록색과 보라색 막대는 짧은 과제에만 있다."
    locator: "Fig. 17 · p. 18"
    source: https://www.pi.website/download/pi1.pdf#page=18
  - image: /paper/p/pi1/images/transfer.png
    alt:
      en: "Task progress on a familiar simulated ARX, eight unfamiliar simulated configurations and two new physical robots."
      ko: "학습에서 본 가상 ARX, 처음 보는 가상 로봇 여덟 구성과 실물 로봇 두 대의 task progress."
    caption:
      en: "Compare the two yellow bars on Lite 6. Thinking lowers progress there. On the right, each physical robot has only a green and a dark yellow bar."
      ko: "Lite 6에서 두 노란 막대를 비교하면 thinking을 켰을 때 진행도가 떨어진다. 오른쪽 실물 로봇 두 대에는 녹색과 진한 노란색 막대만 있다."
    locator: "Fig. 13 · p. 15"
    source: https://www.pi.website/download/pi1.pdf#page=15
---

## At a Glance

- **Problem.** A robot can grasp every part in an order and still pack the wrong kit. It has to notice when a successful movement leaves the task in the wrong state.
- **Contribution.** Physical Intelligence trains π₁ to see and act together, then lets it revise the task plan and the next hand motion at different rates.
- **Novelty.** A shared generator learns actions and future video with one-way attention between them. A second expert learns how good an action is in context. At deployment the robot can use both lessons without rendering a movie.
- **Evidence.** Across eight unfamiliar physical environments the estimated 50% progress horizon rose from 39 seconds for π₀.₇ to 6 minutes 53 seconds for π₁. Throughput rose from 9.9 to 30.6 successes per hour.
- **Limitation.** The horizon uses expert teleoperation time to describe task difficulty. Full completion has a stricter criterion. The detailed packing and cooking results also involve additional training.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why take a part off the scale?

A customer wants one small bubble level in a hardware kit. Each level weighs about 2.75 g. The robot has already picked up parts and brought them to the scale. The display settles at **5.40 g**. If the next action is to pour the contents into the bag, a perfectly executed pour will spoil the order. [Packing trial, Fig. 10](https://www.pi.website/download/pi1.pdf#page=12)

The instruction tells the robot to use the settled reading to check each count before pouring. Two levels are visible. Dividing 5.40 by 2.75 gives about 1.96 pieces, a way for the reader to check the interpretation. The robot lifts one off the weighing surface. Earlier in the same trial, it retrieved a drill bit that had fallen onto the table and returned it to the tray. One correction puts something back, the other removes an excess. The order determines which change counts as progress.

{% assign packing = page.figures[1] %}{% include paper-figure.html figure=packing lang="en" %}

The job ends with sealing, checking the weight of the finished kit and delivering it. The scoring conditions include counts and proper handling and sealing of the bag. A single correction earns no guarantee of a complete kit. The authors show what the camera saw and what the gripper did. They do not publish the model's arithmetic, internal state or motor commands for these frames. To understand how a correction can reach the hands, we can follow a separate example where they show the intermediate outputs. [Task definition and scoring, §5.2](https://www.pi.website/download/pi1.pdf#page=13)

### Two decisions between a camera image and the next movement

On a workbench, the robot must put a screwdriver and a small hacksaw in a gray tray, then close a drawer. The previous object record places the screwdriver in the tray and the saw on the bench. The latest views show that the left gripper has already lifted the saw. **Picking it up is complete. Putting it away is still open.** That distinction determines both what gets written to memory and what the next action should accomplish. [Reasoning trace, Fig. 4](https://www.pi.website/download/pi1.pdf#page=6)

{% assign reasoning = page.figures[2] %}{% include paper-figure.html figure=reasoning lang="en" %}

| Part of the loop | Information available | Output used next |
| --- | --- | --- |
| Visual memory | Current views plus five earlier observations sampled at 1 Hz. The prompt and conditioning information remain accessible. | Add a new observation to a rolling cache and evict the oldest. The cost of attending to this history stays bounded. |
| Task reasoning, every 1–2 s in the example | Views, prior plan, object record and last command. Check the evidence for completion, reachability and gripper availability. | Change the saw's state to held. Keep the drawer open in the record. Choose placement in the tray. |
| Motion reasoning, about every 250 ms | Latest subtask, geometry and contact relations. The frame extends to the right of the left gripper. The right jaws are open above it. | Describe moving the right hand left and down to secure the frame before carrying the saw. |
| Faster action generation | Latest motion description and the encoded observation context. | Produce a T × d block of continuous commands, with T time steps and d action coordinates per step. |

At the next task update, the model checks the previous command against the scene again. It can correct an outdated object record and postpone a step whose preconditions have failed. In a real kitchen rollout, both grippers are empty and a wooden spoon is on the counter after slipping from the right gripper. The placement instruction remains unfinished. The robot must recover the spoon before placing it. In another trial, closing a cabinet would obstruct a jar still on the counter, so retrieving the jar takes priority. These traces show two ways a plan can change after execution has begun. [Real rollouts, Fig. 9](https://www.pi.website/download/pi1.pdf#page=11)

The three computations run asynchronously. A learned effort token selects faster or more extensive reasoning, and a DFlash draft head proposes text for speculative decoding. The action expert can use the latest available motion description between task updates. The 250 ms interval describes a reasoning update. The authors leave the exact servo rate, action prefix executed before the next observation, and treatment of a late command unspecified. [§§3.2–3.5](https://www.pi.website/download/pi1.pdf#page=7)

For comparison, [ARP's delayed planner experiment](/paper/p/2611.05155/) explicitly varies the delay and describes how to discard a returned instruction to pick up an object already in hand. That experiment offers a way to ask how long a plan stays useful. Its latency measurements belong to ARP.

### Which parts learn from robot actions?

A conventional starting point for a VLA is a model that already understands images and text. The question behind *action-native pre-training* is what visual features would develop if predicting movement were part of that learning process. A part's identity tells the robot which object belongs in a kit. Its position relative to the gripper determines whether a small lift will remove one piece or disturb the rest.

π₁ starts with the **text-only Qwen3-8B**. Physical Intelligence trains a ViT-g/16 vision encoder from scratch and mixes internet data, first-person human video and robot experience in multimodal training. Eq. 1 describes an interleaved sequence of length N containing language, robot proprioception and images or video. The outputs include intermediate language, actions and video. The 8B figure describes the understanding backbone. The paper gives no parameter total for the full set of experts. [Model and inputs, Fig. 3 and Eq. 1](https://www.pi.website/download/pi1.pdf#page=4)

Training gives action information three routes into the system.

1. **Visual features.** The ViT packs variable-resolution images. Alongside image–text alignment and captioning, it learns an L1 action prediction objective and an action contrastive objective. Box and keypoint targets teach it to locate objects. Separate heads learn depth, surface normals and segmentation. A depth prediction target does not imply a depth camera in the deployed policy.
2. **The understanding backbone.** It learns to produce language and discretized action tokens. Separate generation and value experts read the backbone's cached keys and values. Under Knowledge Insulation the generation expert can use that cache, but gradients from its loss stop at the interface. The discrete targets explain how the backbone can still receive action supervision.
3. **The continuous generator.** Robot trajectories supply target command sequences. A frozen video autoencoder compresses the subsequent frames into latent targets. The same generation expert learns both in one forward pass. [Vision and generation objectives, §§3.1–3.3](https://www.pi.website/download/pi1.pdf#page=5)

### How future video helps without running a video model on every move

Conditional flow matching trains a network to predict the direction and rate of change along a path between noise and a training example. For a concrete convention, let x be a demonstrated action chunk, ε a noise sample and t run from zero to one. On the straight path z(t) = (1 − t)ε + tx, the velocity target is x − ε. Minimizing squared prediction error fits a field that can carry a new noise sample toward an action given the current context. This is an illustration of the objective. The report does not specify its solver, step count or time convention.

The video targets have a separate noise schedule. Actions follow the Beta schedule from π₀. Video training favors heavily corrupted latents so the model has to use the scene and the proposed movement to infer what happens next. At the scale, a useful prediction would depend on which level the gripper lifts. The same training weights can learn this dependence across many clips. The authors also use a shared time projection with layer-specific offsets, camera-view embeddings and an auxiliary video self-flow loss. [Generation expert, pp. 5–6](https://www.pi.website/download/pi1.pdf#page=5)

The crucial implementation choice is the **attention mask**. Noisy video tokens can read action embeddings. Action tokens cannot read the future video tokens. Consequently, the video loss can update shared generator weights during training, while the action computation at deployment has all its inputs even when future video is omitted. This also limits which other methods can be attached. [WM-Horizon on Motus](/paper/p/2612.24268/) decides how long to execute by measuring attention from actions to predicted frames. π₁ masks exactly that direction.

### How to learn from a clumsy attempt

Consider two recordings at the scale. In one, the gripper removes the extra piece immediately. In the other, it disturbs the tray and spends time recovering. Both can end with a correct bag. To distinguish actions taken in a particular state, a value expert learns distributions over returns with temporal-difference training. V estimates the reference policy's prospects from the state. Q accounts for choosing a particular action chunk there. The expert trains alongside the policy on the same backbone context. [Advantage conditioning, §3.4](https://www.pi.website/download/pi1.pdf#page=6)

A continuous quantile q encodes how favorable the action is relative to alternatives in that situation. During training the policy sees the action with its quality condition. At inference the caller can ask for behavior near the high end by taking q toward one. The authors define q = 0 as the behavior-cloning setting. A request for a high quantile does not certify that the next grasp will succeed. The report leaves the exact quantile estimator, deployed default and reward details open.

The resulting chunk uses joint or end-effector coordinates. The [authors' demonstration page](https://www.pi.website/blog/pi1) describes joint angles, gripper commands and base velocity. The transfer tests specifically use relative end-effector actions. The report does not give a universal T, d, coordinate convention or per-axis scale. It describes multi-view images and robot state, with no tactile or wrist force input specified for the packing task. The scale is visible in the scene.

## Evidence

### What exactly lasted 6 minutes 53 seconds?

Take the 103-step dining-room example in Fig. 6. A skilled operator needs about 21 minutes to serve the meal and clear the table with the robot. If a hypothetical rollout completed 52 steps, its progress would be 52/103, about 50.5%. It would pass the paper's halfway criterion with 51 steps still undone. The 52 steps are illustrative. The 103 steps and 21 minutes come from the evaluation. [Task examples and definitions, §4](https://www.pi.website/download/pi1.pdf#page=8)

Physical Intelligence generated more than 300 prompts across eight cluttered household and commercial environments. Each model faced the same tasks in real hardware trials, more than 300 trials per model and more than 10,000 episodes across the study, totaling roughly 600 hours. The authors used the geometric mean duration of successful expert teleoperation episodes for each task. They counted a repeated skill once so that folding many identical shirts could not make a simple instruction arbitrarily long.

{% assign horizon = page.figures[3] %}{% include paper-figure.html figure=horizon lang="en" %}

Two descriptions of the threshold deserve attention. Section 4 asks when the probability of completing **more than half** the steps reaches 50%. Figures 7–8 and the [official explanation](https://www.pi.website/blog/pi1) describe fitting the fraction of completed steps against expert duration and locating the 50% crossing. A mean of 50% and a 50% chance of exceeding half can differ. If every run stopped exactly halfway, the mean would be 50% and the chance of exceeding half would be zero. The authors say the fit uses all episodes, with the small plotted dots showing bucket averages. They do not supply the fitting code here. The defensible reading of 6 min 53 s is the reported **progress horizon on the expert's time axis**. Neither description establishes how often the robot finished every step. [Fig. 7](https://www.pi.website/download/pi1.pdf#page=9) · [Fig. 8](https://www.pi.website/download/pi1.pdf#page=10)

| Real robot · same task suite | 50% horizon in expert time | Successes per hour of robot wall time |
| --- | ---: | ---: |
| π₀.₅ | 8 s | 3.3 |
| π₀.₇ | 39 s | 9.9 |
| GPT-6.2 Astra via inspect-robots | 32 s | 4.6 |
| Fable 5.2 via inspect-robots | 20 s | 2.3 |
| π₁ | 413 s | 30.6 |

The horizon ratio from the printed values is 413/39, about 10.6. Throughput improves by about 3.1 times. Recovering a dropped part can preserve progress at the price of extra time. The API models also use another control path. They keep the history with the last three image steps and issue end-effector setpoints through a tool. Interpolation and inverse kinematics turn those targets into joint motion. This comparison captures the deployed systems, including their interfaces. [§5.1, pp. 9–10](https://www.pi.website/download/pi1.pdf#page=10)

The places and purchased objects were held out. Prompt novelty varied. A post-hoc check found semantically similar training instructions for 49%, 21%, 3% and 0% of tasks in successive duration quartiles. The longest group had zero matches out of 75. New scenes and new instructions therefore describe different aspects of generalization. [Training overlap, p. 8](https://www.pi.website/download/pi1.pdf#page=8)

### What survives a more controlled comparison?

The authors matched the number of robot training samples across variants. The Qwen3-VL baseline starts with an existing vision-language model of similar size and keeps video co-training, reinforcement learning and multilevel reasoning. It tests the choice of multimodal training recipe more directly than comparing π₁ with an older generation. The authors first tested shorter subtasks drawn from the suite, then carried selected variants into a longer round. [Ablation definitions, §5.5](https://www.pi.website/download/pi1.pdf#page=17)

{% assign ablations = page.figures[4] %}{% include paper-figure.html figure=ablations lang="en" %}

| Real robot variant | Short tasks, progress / successes per hour | Longer tasks, progress / successes per hour |
| --- | ---: | ---: |
| Qwen3-VL base | 73% / 36.4 | 59% / 3.4 |
| Instruction → subtask → action, advanced reasoning off | 78% / 41.7 | 71% / 6.5 |
| Video prediction loss removed, VAE latents retained | 76% / 44.0 | Unreported |
| q set to zero at inference | 79% / 44.8 | Unreported |
| Full π₁ | 83% / 49.9 | 79% / 9.8 |

On the longer tasks the full recipe gains **20 percentage points of progress** over the Qwen3-VL baseline and eight over the reduced-reasoning path. The sample match does not establish equal total training compute or isolate the vision encoder. Removing the video loss during training costs seven points on the short tasks. Setting q to zero at inference costs four points there, with the trained value machinery already in place. Neither intervention has a longer-task bar in Fig. 17. There is no measured number of seconds to assign to video supervision in the 413-second result. The figure also leaves per-variant trial counts and the error-bar definition unspecified. [Fig. 17 and protocol](https://www.pi.website/download/pi1.pdf#page=18)

### Return to the bag, this time across trials

The team collected additional data for six practical tasks. For the first three rows they fine-tuned within a task family and tested new environments, objects and instructions. For the last three they specialized on familiar requirements and settings. The parentheses below give trial counts. Astra received four times the usual timeout, except for a 40-minute grocery limit. [Training conditions](https://www.pi.website/download/pi1.pdf#page=11) · [Scores, Fig. 11](https://www.pi.website/download/pi1.pdf#page=13) · [Timeouts](https://www.pi.website/download/pi1.pdf#page=14)

| Real task and score | GPT-6.2 Astra | π₀.₇ | π₁ |
| --- | ---: | ---: | ---: |
| Groceries, fraction of 12 items correctly placed | 12% (11) | 44% (9) | 76% (11) |
| Preparing a dish, progress | 0% (10) | 21% (10) | 77% (10) |
| Putting away laundry, progress | 20% (5) | 39% (17) | 61% (18) |
| Packing a kit, progress | 0% (19) | 55% (21) | 92% (21) |
| Wire harness assembly, progress | 4% (10) | 22% (10) | 52% (10) |
| Espresso, pull-time error in seconds ↓ | 12.0 (5) | 11.4 (10) | 2.1 (10) |

The packing score rises by 37 percentage points over π₀.₇ with 21 trials each. Those averages cannot tell us how many bags contained exactly the requested parts. The eight minutes in Fig. 10 describe one rollout. The roughly six minutes printed above the packing bars in Fig. 11 summarize the median duration of successful or near-successful π₁ trials. The espresso score has a different direction and unit. A robot that never pulls a shot receives the capped 12-second error. [Examples and task-specific criteria, pp. 12–13](https://www.pi.website/download/pi1.pdf#page=12)

### Does the result travel to another robot?

Both policies use relative end-effector commands for transfer. The authors test simpler tasks here. In simulation, the robot puts an object in a bin, inserts pencils into a cup and stacks four blocks. The real mobile Dexmate Vega-1P closes a laptop and puts headphones on a notebook. The larger FANUC CRX-30iA moves a tea box into a tray and stacks tape rolls by color. [Platforms and protocol, §5.3](https://www.pi.website/download/pi1.pdf#page=14)

{% assign transfer = page.figures[5] %}{% include paper-figure.html figure=transfer lang="en" %}

| Setting and denominator | Compared systems | Result and source |
| --- | --- | --- |
| Simulation · eight unseen configurations, three tasks, 100 trials per method, robot and task | π₀.₇ / π₁ / π₁ with thinking | Mean progress 5% / 60% / 70%. On the familiar bimanual ARX it is 77% / 96% / 94%. [Fig. 13](https://www.pi.website/download/pi1.pdf#page=15) |
| Hardware · two new robots, two tasks each, 10 trials per method, robot and task | π₀.₇ / π₁ with thinking | Vega 42% / 94%, FANUC 20% / 96%. The figure gives no physical π₁ bar with thinking off. [Fig. 13](https://www.pi.website/download/pi1.pdf#page=15) |
| Offline vision and language · 38 public and 18 internal benchmarks | π₁ / GPT-6.2 Astra / Gemini 4 Carbon | Unweighted overall scores 76.0 / 83.5 / 84.6. For π₁ the public mean is 71.2 and the internal mean 86.1. [Table 1 and Fig. 14](https://www.pi.website/download/pi1.pdf#page=16) |
| Offline vision · seven general and six robot probes, trained heads over frozen features | π₁ ViT / Qwen3-VL / SigLIPv2 | Held-out action prediction L1 error 0.109 / 0.121 / 0.117, lower is better. [Fig. 16](https://www.pi.website/download/pi1.pdf#page=18) |

The simulation average hides a reversal on UFactory Lite 6, where thinking brings progress from 63% down to 57%. On the physical robots, the reported 95% mean applies to four relatively simple tasks. Transferring the full packing workflow to a new robot remains an open question. The separate VLM evaluation measures how well the system answers questions. Its 77 ms median latency per question cannot be used to schedule a robot controller. [Transfer limits and visual evaluation](https://www.pi.website/download/pi1.pdf#page=15)

## Further Analysis

For a packing robot, the most useful design in π₁ is the explicit check between finishing a motion and marking an order line complete.

**Limitation (authors).** Longer deployments still need better memory, recovery in changing scenes and learning from deployment experience. [§6](https://www.pi.website/download/pi1.pdf#page=19)

**Limitation (my reading).** The 92% progress score leaves open how often a customer would receive an exact kit. [Fig. 11](https://www.pi.website/download/pi1.pdf#page=13)

**Proposed check.** Rescore the same 21 trials per π model for exact contents, a sealed bag and a passing final weight check, then report complete kits per hour alongside time spent on corrections.

### Related Papers

- [Why Awomo-0.5I represents actions as image patches](/paper/p/2612.11741/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 부품을 집는 데 매번 성공해도 완성된 키트의 수량은 틀릴 수 있다. 손이 의도한 대로 움직인 뒤에도 주문 조건이 충족됐는지 확인해야 한다.
- **기여.** Physical Intelligence는 π₁이 시각과 행동을 함께 배우도록 했다. 실행 중에는 남은 작업을 정하는 판단과 당장 손을 움직이는 판단을 서로 다른 주기로 갱신한다.
- **핵심 설계.** 하나의 generation expert가 단방향 attention으로 action과 미래 영상을 함께 학습한다. 별도의 value expert는 그 상황에서 선택한 행동이 얼마나 좋은지 평가한다. 실행할 때는 미래 영상을 생성하는 계산을 생략할 수 있다.
- **검증.** 처음 보는 실물 환경 8곳에서 50% 진행 지점은 π₀.₇의 39초에서 π₁의 6분 53초로 늘었다. 시간당 성공 건수는 9.9건에서 30.6건으로 증가했다.
- **한계.** 이때 과제의 길이는 숙련자의 원격조작 시간으로 정한다. 끝까지 성공했는지는 별도로 봐야 한다. 포장과 요리 등 여섯 과제의 상세 평가에는 추가 학습도 들어갔다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 저울 위의 부품을 왜 다시 집어 들었을까

주문서에는 작은 기포 수평계를 한 개 넣으라고 적혀 있다. 한 개의 무게는 약 2.75 g이다. 로봇은 이미 부품을 집어서 저울까지 옮겼다. 표시된 숫자가 **5.40 g**에서 멈춘다. 이제 그대로 봉투에 쏟아 넣는다면 손동작이 아무리 정확해도 주문은 틀린다. [부품 포장 실험, Fig. 10](https://www.pi.website/download/pi1.pdf#page=12)

지시문에는 부품을 봉투에 넣을 때마다 저울 눈금이 안정되기를 기다린 뒤 수량을 확인하라는 조건이 있다. 화면에는 수평계 두 개가 보인다. 독자가 직접 5.40을 2.75로 나눠 보면 약 1.96개다. 로봇은 저울 위에서 하나를 덜어낸다. 조금 전에는 작업대에 떨어진 드릴 비트를 다시 집어 쟁반에 돌려놓았다. 같은 집기 동작이라도 한 번은 떨어진 부품을 회수하고, 다른 한 번은 초과한 수량을 줄인다. 어느 쪽이 과제를 진척시키는지는 주문 내용이 결정한다.

{% assign packing = page.figures[1] %}{% include paper-figure.html figure=packing lang="ko" %}

마지막에는 봉투를 밀봉하고 완성된 키트의 무게를 확인한 뒤 전달한다. 채점 조건에는 종류별 수량과 봉투를 제대로 다루고 밀봉했는지가 들어간다. 수평계 하나를 덜어낸 장면만으로 키트 전체의 완성 여부를 알 수는 없다. 이 장면에서 저자들이 공개한 것은 카메라에 잡힌 상황과 gripper가 한 동작이다. 위의 나눗셈은 독자를 위한 계산이다. 이때 모델이 내부에서 쓴 식이나 실제 관절 명령은 공개되지 않았다. 판단이 행동으로 이어지는 과정은 저자가 중간 출력을 함께 보여 준 다른 예에서 확인할 수 있다. [과제와 채점 조건, §5.2](https://www.pi.website/download/pi1.pdf#page=13)

### 카메라에 보인 변화가 손의 움직임으로 이어지기까지

작업대에 있는 드라이버와 작은 쇠톱을 회색 쟁반에 넣은 다음 서랍을 닫는 과제다. 이전에 기록한 물체 상태를 보면 드라이버는 쟁반 안에, 쇠톱은 아직 작업대 위에 있다. 그사이 들어온 영상에서는 왼쪽 gripper가 쇠톱을 들어 올렸다. **쇠톱을 집는 동작은 끝났고, 쟁반에 넣는 작업은 아직 남아 있다.** 이 구분에 따라 다음에 기억할 내용과 지금 실행할 행동이 달라진다. [중간 reasoning 출력, Fig. 4](https://www.pi.website/download/pi1.pdf#page=6)

{% assign reasoning = page.figures[2] %}{% include paper-figure.html figure=reasoning lang="ko" %}

| 처리 단계 | 판단에 쓰는 정보 | 다음 단계에 넘기는 결과 |
| --- | --- | --- |
| Visual memory | 현재 여러 시점의 카메라 영상과 1 Hz로 저장한 앞선 관측 다섯 개를 본다. 지시문과 조건 정보는 계속 참조한다. | 새 관측을 cache에 넣고 가장 오래된 항목을 뺀다. 작업이 길어져도 이 영상 이력을 읽는 비용은 일정하다. |
| Task reasoning, 예시에서 1~2초마다 | 현재 영상, 이전 계획, 물체별 기록, 직전 명령을 대조한다. 완료 근거와 손이 닿는지, 쓸 수 있는 gripper가 있는지 확인한다. | 쇠톱 상태를 ‘들고 있음’으로 고친다. 서랍은 계속 열려 있다. 다음 목표로 쟁반에 놓기를 선택한다. |
| Motion reasoning, 약 250 ms마다 | 현재 subtask와 물체·손 사이의 기하 및 접촉 관계를 읽는다. 왼손이 든 쇠톱의 프레임은 오른쪽으로 튀어나왔고 오른쪽 gripper는 그 위에 벌어진 채 떠 있다. | 오른손을 왼쪽 아래로 내려 프레임을 잡고 쟁반까지 옮기는 동작을 기술한다. |
| 더 빠르게 갱신되는 action 생성 | 최근의 동작 설명과 인코딩한 관측 정보를 읽는다. | 한 시점에 d개 좌표로 표현한 명령을 T개 시점에 걸쳐 묶은 T × d 크기의 연속 action chunk를 만든다. |

다음 task reasoning 시점에는 직전 명령이 실제로 이루어졌는지 다시 확인한다. 화면과 어긋난 기록은 고치고, 선행 조건이 깨진 단계는 뒤로 미룬다. 실물 주방 실험에서 나무 숟가락이 오른쪽 gripper에서 미끄러져 조리대에 떨어졌다. 양손 모두 비었고 숟가락은 조리대 위에 보인다. 조리 도구 통에 넣으라는 직전 명령은 아직 미완료다. 숟가락을 다시 집어야 한다. 다른 시행에서는 조리대에 잼 병이 남아 있는데 수납장 문을 닫으면 병을 넣을 수 없게 된다. 로봇은 문 닫기를 미루고 병부터 집는다. 하나는 실패한 동작의 복구이고 다른 하나는 남은 단계의 순서 변경이다. [실물 rollout, Fig. 9](https://www.pi.website/download/pi1.pdf#page=11)

세 계산은 비동기로 돌아간다. 모델은 reasoning-effort token으로 짧게 판단할지 시간을 더 들일지 고르고, DFlash draft head가 후보 token을 먼저 제시하는 speculative decoding으로 문장 생성을 가속한다. 다음 task 판단을 기다리는 동안에도 action expert는 최근의 동작 설명을 사용할 수 있다. 250 ms는 motion reasoning의 갱신 간격이다. 실제 servo 주기, chunk에서 몇 개의 명령을 실행한 뒤 관측을 다시 반영하는지, 늦게 도착한 명령의 처리 규칙은 보고하지 않았다. [§§3.2–3.5](https://www.pi.website/download/pi1.pdf#page=7)

이 지점에서 [ARP의 planner 지연 실험](/paper/p/2611.05155/)을 함께 읽을 만하다. ARP는 planner의 응답을 일부러 늦추고, 그사이 이미 쥔 물체를 다시 집으라는 지시를 어떻게 걸러내는지 설명한다. 계획을 받은 시점에도 그 계획이 유효한지 확인하는 방법을 보여 준다. ARP에서 측정한 지연 수치를 π₁에 대입할 수는 없다.

### 로봇의 행동은 모델의 어느 부분을 학습시킬까

VLA를 만들 때는 이미지와 글을 이미 이해하는 모델에서 시작하는 경우가 많다. *Action-native pre-training*은 시각을 배울 때부터 동작을 예측해야 한다면 어떤 특징을 익히게 될지 묻는다. 수평계라는 물체의 이름을 알면 주문한 부품을 찾을 수 있다. 하나만 들어 올릴 수 있을지, 옆 부품까지 건드릴지는 손과 물체의 상대 위치를 알아야 판단할 수 있다.

π₁의 출발점은 **언어만 사전학습한 Qwen3-8B**다. 연구진은 ViT-g/16 vision encoder를 처음부터 학습하고, 인터넷 데이터와 사람의 1인칭 영상, 로봇 경험을 섞어 multimodal pre-training을 진행했다. 식 1의 입력은 언어, 로봇의 고유수용 상태, 이미지나 영상을 순서에 맞게 엮은 길이 N의 sequence다. 출력에는 중간 판단을 담은 문장, 행동, 영상이 있다. 8B는 이해를 담당하는 backbone의 규모다. 모든 expert를 합한 parameter 수는 공개하지 않았다. [모델과 입력, Fig. 3과 식 1](https://www.pi.website/download/pi1.pdf#page=4)

로봇의 행동이 학습에 쓰이는 경로는 세 가지다.

1. **시각 특징.** ViT는 해상도가 서로 다른 영상을 묶어서 처리한다. 이미지와 문장을 정렬하고 설명을 생성하는 학습에 action 예측의 L1 loss와 action contrastive loss를 더한다. 물체의 위치는 bounding box와 keypoint로 가르친다. 별도의 head는 depth, 표면 법선, segmentation을 예측한다. Depth를 예측하도록 학습했다는 사실만으로 실행할 때 depth 카메라를 쓴다고 볼 수는 없다.
2. **이해를 담당하는 backbone.** 언어와 이산화한 action token을 출력하도록 학습한다. 별도 가중치를 가진 generation expert와 value expert는 backbone이 계산해 둔 key와 value를 읽는다. Knowledge Insulation을 적용해 generation expert의 loss에서 나온 gradient는 이 경계에서 멈춘다. 이때도 backbone은 이산 action을 정답으로 받아 행동을 배울 수 있다.
3. **연속 명령을 만드는 generation expert.** 로봇 궤적에서 정답 action chunk를 가져온다. 그 뒤의 영상은 가중치를 고정한 video autoencoder로 압축해 미래 latent 정답을 만든다. 하나의 expert가 한 번의 forward pass에서 둘을 함께 학습한다. [시각과 생성 학습, §§3.1–3.3](https://www.pi.website/download/pi1.pdf#page=5)

### 미래 영상을 학습하면 매번 영상을 만들어야 할까

Conditional flow matching은 noise와 학습 표본을 잇는 경로에서 값이 어느 방향으로 얼마나 빠르게 변해야 하는지를 예측하도록 학습한다. 이해를 위해 시연의 action chunk를 x, noise를 ε로 두고 t를 0에서 1까지 늘려 보자. 직선 경로 z(t) = (1 − t)ε + tx의 velocity target은 x − ε다. 이 값과 예측값 사이의 제곱 오차를 줄이면 새 noise를 현재 상황에 맞는 행동으로 옮길 때 따라갈 방향을 얻는다. 이 식은 원리를 설명하기 위해 시간 방향을 택한 예다. 보고서에는 실제 solver, 적분 횟수, 시간 방향의 구현 규약이 없다.

영상에는 별도의 noise schedule을 쓴다. Action에는 π₀의 Beta schedule을 사용하고, 영상에는 noise가 많이 섞인 latent가 자주 들어가게 한다. 미래 장면을 예측하려면 현재 장면과 제안한 동작을 함께 보게 하려는 의도다. 저울 예로 돌아가면 gripper가 어느 부품을 집느냐에 따라 다음 장면에서 무엇이 남을지도 달라진다. 하나의 expert가 여러 영상에서 이런 관계를 익힌다. 연구진은 층별 offset을 갖는 공통 time projection, 카메라별 embedding, 보조 video self-flow loss도 사용했다. [Generation expert, pp. 5–6](https://www.pi.website/download/pi1.pdf#page=5)

실행 때 필요한 계산은 **attention mask의 방향**이 결정한다. Noise가 섞인 video token은 action embedding을 읽을 수 있다. 반대 방향은 막혀 있어 action token은 미래 video token을 읽을 수 없다. 학습 때는 영상 예측 오차로 같은 expert의 가중치를 갱신할 수 있고, 실행 때는 미래 영상을 생략해도 action을 계산하는 데 필요한 입력이 모두 남는다. 다른 연구를 붙일 때도 이 방향이 중요하다. [Motus에 적용한 WM-Horizon](/paper/p/2612.24268/)은 action이 예측 영상에 보내는 attention을 측정해 몇 개의 명령을 실행할지 고른다. π₁에서는 바로 그 경로가 막혀 있다.

### 서투른 시연에서도 배울 수 있는 이유

저울 앞에서 찍은 두 시연을 생각해 보자. 첫 번째는 남은 한 개를 곧바로 덜어낸다. 두 번째는 쟁반을 건드려 흐트러진 부품을 정리하느라 시간을 더 쓴다. 둘 다 마지막에는 수량이 맞을 수 있다. 특정 상태에서 내린 선택의 차이를 학습하기 위해 value expert는 temporal-difference 학습으로 앞으로 받을 누적 보상의 분포를 추정한다. V는 그 상태에서 기준 policy를 따를 때의 전망을, Q는 지금 특정 action chunk를 선택할 때의 전망을 나타낸다. 두 값을 추정하는 expert는 같은 backbone의 문맥을 읽고 policy와 함께 학습한다. [Advantage conditioning, §3.4](https://www.pi.website/download/pi1.pdf#page=6)

연속적인 quantile q는 비슷한 상황에서 가능한 다른 행동과 견줘 지금 행동이 얼마나 좋은 위치에 있는지 나타낸다. 학습할 때는 이 조건과 함께 행동을 보여 준다. 실행할 때 q를 1에 가깝게 주면 더 좋은 쪽에 속하는 행동을 요청할 수 있다. 저자는 q = 0을 behavior cloning에 해당하는 설정으로 정의한다. q를 높였다는 사실이 다음 파지의 성공 확률을 보장하지는 않는다. Quantile 추정기의 세부 구현, 배포 기본값과 보상 구성은 공개하지 않았다.

이렇게 얻은 chunk는 관절 공간 또는 end-effector 공간에서 표현한다. [저자의 공식 발표](https://www.pi.website/blog/pi1)는 관절각, gripper 명령, 이동 베이스 속도를 예로 든다. 로봇 간 전이 실험에서는 end-effector의 상대 변화를 출력한다. 모든 실험에 공통인 T와 d, 기준 좌표계와 축별 단위·배율은 기재하지 않았다. 포장 사례에는 여러 카메라의 영상과 로봇 상태를 사용하는 구성이 설명돼 있다. 별도의 tactile이나 손목 힘 입력은 보고하지 않았다. 저울의 숫자는 영상에서 볼 수 있는 단서다.

## 검증 결과

### 6분 53초 동안 무엇을 했다는 뜻일까

Fig. 6에 나온 식당 과제를 보자. 두 사람에게 식사를 대접하고 식탁을 정리하는 데 숙련자가 같은 로봇을 원격으로 조작해도 약 21분이 걸린다. 조작 단계는 103개다. 가령 로봇이 52개를 마쳤다면 진행도는 52/103, 약 50.5%다. 절반을 넘겼지만 할 일이 아직 51개 남았다. 52개는 설명을 위해 가정한 값이고 103개와 21분은 논문에 나온 수치다. [과제 예와 지표 정의, §4](https://www.pi.website/download/pi1.pdf#page=8)

연구진은 물건이 복잡하게 놓인 가정과 상업 공간 8곳을 준비하고 지시문을 300개 넘게 생성했다. 각 모델은 같은 과제들을 실물 로봇으로 수행했다. 모델당 300회가 넘고, 연구 전체로는 1만 episode를 넘어 약 600시간에 이른다. 각 과제의 길이는 숙련자가 원격조작으로 성공한 시행들의 소요 시간을 기하평균해 정했다. 같은 셔츠를 여러 번 접는 것처럼 단순 반복으로 길어진 부분은 한 번으로 센다.

{% assign horizon = page.figures[3] %}{% include paper-figure.html figure=horizon lang="ko" %}

50%를 설명하는 두 대목은 구분해서 읽을 필요가 있다. §4는 **전체 단계의 절반을 초과해 수행할 확률**이 50%가 되는 지점으로 정의한다. Figs. 7–8과 [공식 발표](https://www.pi.website/blog/pi1)는 완료한 단계의 비율을 숙련자의 수행 시간에 따라 곡선으로 맞추고 진행도 50%와 만나는 지점을 찾는다고 설명한다. 평균이 50%인 경우와 절반을 넘길 확률이 50%인 경우는 다를 수 있다. 모든 시행이 정확히 절반에서 멈추면 평균은 50%여도 절반을 넘길 확률은 0이다. 저자들은 전체 episode로 곡선을 맞췄고 그림의 작은 점은 구간별 평균이라고 밝혔다. 적합 코드는 제시하지 않았다. 따라서 6분 53초는 **숙련자의 시간축에서 저자가 보고한 진행도 기준 horizon**으로 읽는 것이 타당하다. 어느 설명으로도 모든 단계를 완료한 시행의 비율은 알 수 없다. [Fig. 7](https://www.pi.website/download/pi1.pdf#page=9) · [Fig. 8](https://www.pi.website/download/pi1.pdf#page=10)

| 실물 로봇 · 동일 과제군 | 숙련자 시간 기준 50% horizon | 로봇의 실제 시간당 성공 건수 |
| --- | ---: | ---: |
| π₀.₅ | 8초 | 3.3 |
| π₀.₇ | 39초 | 9.9 |
| GPT-6.2 Astra와 inspect-robots | 32초 | 4.6 |
| Fable 5.2와 inspect-robots | 20초 | 2.3 |
| π₁ | 413초 | 30.6 |

표에 적힌 값으로 계산하면 horizon은 413/39로 약 10.6배, 시간당 성공 건수는 약 3.1배다. 떨어진 부품을 다시 집으면 진행도를 회복할 수 있지만 그만큼 시간이 더 걸린다. API 모델은 제어 경로도 다르다. 실행 이력과 최근 세 step의 영상을 유지하고 도구를 호출해 end-effector 목표를 넘긴다. 그 목표를 선형 보간하고 역기구학으로 관절 동작을 얻는다. 따라서 이 결과에는 각 모델이 로봇에 명령을 전달하는 방식의 차이도 반영된다. [§5.1, pp. 9–10](https://www.pi.website/download/pi1.pdf#page=10)

평가 장소와 새로 구입한 물체는 학습에서 제외했다. 지시문의 새로움은 과제 길이에 따라 달랐다. 과제를 소요 시간 순으로 네 구간으로 나눠 사후에 조사했더니 의미가 비슷한 학습 지시가 있는 비율은 짧은 구간부터 49%, 21%, 3%, 0%였다. 가장 긴 구간에서는 75개 중 하나도 찾지 못했다. 낯선 장면에서의 수행과 새로운 지시를 이해하는 능력을 나눠 봐야 하는 이유다. [학습 데이터와의 중복, p. 8](https://www.pi.website/download/pi1.pdf#page=8)

### 로봇 학습 표본 수를 맞추면 어떤 차이가 남을까

저자들은 조건마다 학습에 사용한 로봇 표본 수를 맞췄다. Qwen3-VL 비교군은 크기가 비슷한 기존 VLM에서 시작하면서 video co-training, 강화학습, 여러 수준의 reasoning을 유지했다. 이전 세대와의 비교보다 multimodal pre-training 방식의 영향을 구체적으로 묻는 실험이다. 먼저 전체 과제에서 짧은 subtask를 떼어 비교한 뒤, 효과가 큰 일부 조건을 골라 긴 과제에서 다시 평가했다. [Ablation 정의, §5.5](https://www.pi.website/download/pi1.pdf#page=17)

{% assign ablations = page.figures[4] %}{% include paper-figure.html figure=ablations lang="ko" %}

| 실물 로봇 실험 조건 | 짧은 과제 진행도 / 시간당 성공 건수 | 긴 과제 진행도 / 시간당 성공 건수 |
| --- | ---: | ---: |
| Qwen3-VL base | 73% / 36.4 | 59% / 3.4 |
| 고급 reasoning을 빼고 지시 → subtask → action 유지 | 78% / 41.7 | 71% / 6.5 |
| VAE latent 입력을 남기고 video 예측 loss 제거 | 76% / 44.0 | 미보고 |
| 실행 때 q를 0으로 설정 | 79% / 44.8 | 미보고 |
| 전체 π₁ | 83% / 49.9 | 79% / 9.8 |

긴 과제에서 전체 π₁은 Qwen3-VL 비교군보다 **진행도 20%p**, reasoning을 줄인 조건보다 8%p 높았다. 로봇 표본 수를 맞췄더라도 총 학습 연산량까지 같다고 볼 수 없고 vision encoder만의 효과도 분리되지 않는다. 짧은 과제에서 학습 중 영상 예측 loss를 빼면 진행도가 7%p 낮아졌다. 이미 value expert와 함께 학습한 모델에서 실행 시 q만 0으로 바꾸면 4%p 낮아졌다. Fig. 17의 긴 과제에는 이 두 조건의 막대가 없다. 따라서 413초 가운데 몇 초가 영상 감독 덕분인지 계산할 근거가 없다. 그림에는 조건별 시행 수와 오차 막대의 정의도 따로 적혀 있지 않다. [Fig. 17과 평가 절차](https://www.pi.website/download/pi1.pdf#page=18)

### 수평계를 덜어낸 키트는 어떻게 채점했을까

연구진은 실용 과제 여섯 가지를 위해 데이터를 더 모았다. 표의 첫 세 행은 과제군별로 fine-tuning하고 환경과 물체, 지시문을 바꿔 평가했다. 아래 세 행은 특정 작업에 맞게 학습한 뒤 익숙한 요구 조건과 환경에서 평가했다. 괄호 안은 시행 수다. Astra에는 일반 제한 시간의 네 배를 주었고, 장 본 물품을 정리할 때는 40분을 줬다. [추가 학습 조건](https://www.pi.website/download/pi1.pdf#page=11) · [점수와 시행 수, Fig. 11](https://www.pi.website/download/pi1.pdf#page=13) · [시간 제한](https://www.pi.website/download/pi1.pdf#page=14)

| 실물 과제와 채점 기준 | GPT-6.2 Astra | π₀.₇ | π₁ |
| --- | ---: | ---: | ---: |
| 장 본 물품 12개 중 올바른 위치에 둔 비율 | 12% (11) | 44% (9) | 76% (11) |
| 채소 요리 진행도 | 0% (10) | 21% (10) | 77% (10) |
| 세탁물 정리 진행도 | 20% (5) | 39% (17) | 61% (18) |
| 부품 포장 진행도 | 0% (19) | 55% (21) | 92% (21) |
| 와이어 하네스 조립 진행도 | 4% (10) | 22% (10) | 52% (10) |
| 에스프레소 추출 시간 오차, 초 ↓ | 12.0 (5) | 11.4 (10) | 2.1 (10) |

부품 포장은 π₀.₇과 π₁이 각각 21회씩 수행했고, π₁의 평균 진행도가 37%p 높았다. 이 평균만으로 주문과 정확히 일치한 봉투가 몇 개였는지는 알 수 없다. Fig. 10의 8분은 앞에서 본 시행 한 번의 소요 시간이다. Fig. 11의 포장 막대 위에 적힌 약 6분은 성공했거나 성공에 가까웠던 π₁ 시행들의 소요 시간 중앙값이다. 에스프레소는 단위도 점수를 읽는 방향도 다르다. 목표 추출 시간과의 오차가 작을수록 좋고, 한 잔도 추출하지 못하면 상한인 12초를 오차로 부여한다. [실제 장면과 과제별 판정 기준, pp. 12–13](https://www.pi.website/download/pi1.pdf#page=12)

### 처음 만나는 로봇에서도 같은 결과가 나올까

전이 실험에서는 두 policy 모두 end-effector의 상대 변화를 명령한다. 여기서 과제는 한결 단순해진다. Simulation에서는 물체를 통에 넣고, 연필을 컵에 꽂고, 블록 네 개를 쌓는다. 실물에서는 이동형 양팔 로봇인 Dexmate Vega-1P가 노트북을 닫고 헤드폰을 공책 위에 놓는다. 학습에 쓰인 팔보다 큰 FANUC CRX-30iA는 차 상자를 쟁반에 옮기고 색깔별로 테이프를 쌓는다. [플랫폼과 실험 조건, §5.3](https://www.pi.website/download/pi1.pdf#page=14)

{% assign transfer = page.figures[5] %}{% include paper-figure.html figure=transfer lang="ko" %}

| 환경과 평가 규모 | 비교 대상 | 결과와 원문 |
| --- | --- | --- |
| Simulation · 미학습 로봇 8구성, 과제 3개, 방법·로봇·과제당 100회 | π₀.₇ / π₁ / π₁ + thinking | 평균 진행도 5% / 60% / 70%. 학습에서 본 양팔 ARX에서는 77% / 96% / 94%다. [Fig. 13](https://www.pi.website/download/pi1.pdf#page=15) |
| 실물 · 새 로봇 두 대에 각각 과제 2개, 방법·로봇·과제당 10회 | π₀.₇ / π₁ + thinking | Vega 42% / 94%, FANUC 20% / 96%. 그림에는 실물에서 thinking을 끈 π₁ 막대가 없다. [Fig. 13](https://www.pi.website/download/pi1.pdf#page=15) |
| Offline 시각·언어 · 공개 38개, 내부 18개 benchmark | π₁ / GPT-6.2 Astra / Gemini 4 Carbon | 각 benchmark에 같은 가중치를 준 전체 평균 76.0 / 83.5 / 84.6. π₁은 공개 평균 71.2, 내부 평균 86.1이다. [Table 1과 Fig. 14](https://www.pi.website/download/pi1.pdf#page=16) |
| Offline 시각 · 동결한 특징 위에 head를 학습한 일반 7개, 로봇 6개 probe | π₁ ViT / Qwen3-VL / SigLIPv2 | 별도 평가 데이터의 action 예측 L1 error는 0.109 / 0.121 / 0.117로 낮을수록 좋다. [Fig. 16](https://www.pi.website/download/pi1.pdf#page=18) |

Simulation 평균과 다른 예도 있다. UFactory Lite 6에서는 thinking을 켜자 진행도가 63%에서 57%로 떨어졌다. 실물의 평균 95%는 비교적 단순한 네 과제에서 얻었다. 처음 보는 로봇에 부품 포장의 전 과정을 맡겨도 잘할지는 열린 문제다. 별도의 VLM 평가는 질문에 얼마나 잘 답하는지를 측정한다. 여기서 보고한 질문당 지연 시간 중앙값 77 ms로 로봇의 제어 주기를 정할 수도 없다. [전이의 한계와 시각 평가](https://www.pi.website/download/pi1.pdf#page=15)

## 추가 분석

부품 포장 로봇에 π₁의 설계를 적용할 때 가장 참고할 부분은 손동작을 끝낸 뒤 주문서의 해당 항목을 완료로 표시하기 전에 실제 상태를 확인하는 절차다.

**한계(저자).** 더 오래 운용하려면 장기 기억과 변화하는 환경에서의 복구 능력을 개선하고, 배포 중 쌓이는 경험에서도 계속 배워야 한다. [§6](https://www.pi.website/download/pi1.pdf#page=19)

**한계(필자의 판단).** 진행도 92%만으로는 고객이 주문한 그대로의 키트를 받을 빈도를 알 수 없다. [Fig. 11](https://www.pi.website/download/pi1.pdf#page=13)

**확인 제안.** 두 π 모델이 각각 수행한 21회를 같은 기준으로 다시 채점해 부품 수량, 밀봉, 최종 무게 검사를 모두 통과한 키트의 시간당 개수와 오류를 고치는 데 쓴 시간을 함께 보고하면 어떨까.

### 관련 논문

- [Awomo-0.5I이 행동을 이미지 패치로 표현하는 이유](/paper/p/2612.11741/)
