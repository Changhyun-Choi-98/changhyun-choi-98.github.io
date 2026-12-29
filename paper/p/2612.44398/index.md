---
layout: paper-brief
nav_exclude: true
section: paper
title: "Mochi 2: Scaling Next-Frame Prediction for Generalist Robot Intelligence"
description: "On MolmoSpaces, Mochi 2 went from 45.84% to 59.59% success with fixed weights. See what a single look at the scene added to the robot’s instructions."
paper_id: "arxiv:2612.44398"
permalink: /paper/p/2612.44398/
comment_id: paper-2612.44398
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Genmo Team"]
affiliations: ["Genmo"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44398v1
aliases: ["Mochi 2", "Genmo", "DMSD", "Distribution-Matching Self-Distillation", "WorldJudge", "MolmoSpaces", "SoftMimicGen", "YAM", "BrainCo Revo 2"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44398v1
  - label: Project and videos
    url: https://www.genmo.ai/blog/mochi2
summary: "Mochi 2 reads robot commands directly from the features it uses to predict video. On a simulated Franka, expanding the prompt with scene details and a motion plan before each rollout raised the nine-suite MolmoSpaces average from 45.84% to 59.59% with the same controller."
summary_ko: "Mochi 2는 다음 영상을 예측하는 도중에 계산한 feature에서 로봇 명령을 바로 읽어 낸다. MolmoSpaces에서 Franka의 controller를 고정하고 시작 전에 장면과 동작 계획을 담은 prompt를 주자 9개 suite의 평균 success rate가 45.84%에서 59.59%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.model, contribution.method, contribution.simulator, contribution.benchmark, artifact.policy, artifact.training-recipe, artifact.evaluation-protocol, modelscope.generalist-model, release.demo-video]
featured_tags: [family.wam, objective.inverse-dynamics, backbone.mixture-of-experts, exposure.zero-shot, armmodel.unitree-g1]
conditions:
  - label: "Mochi 2 pretraining · egocentric human video, handheld grippers and robot recordings across over 70 embodiments"
    source: "§§2–3, 4.1–4.2, Figs. 4–5, Eqs. 1–2, Appendix A"
    tags: [methodrole.proposed-method, family.world-model, backbone.dit, backbone.mixture-of-experts, mechanism.diffusion, mechanism.flow-matching, mechanism.rectified-flow, objective.velocity-prediction, taskgen.video-prediction, learning.self-supervised-learning, trainstage.pretraining, trainstage.co-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, datasource.human-video, datasource.human-demonstrations, datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, alignment.time-synchronized, dataunit.video-clip, dataunit.trajectory, annotation.language-instruction, annotation.action-label, annotation.success-label, split.episode-split, modality.language, modality.proprioception, cameraview.multi-view, cameraview.egocentric, action.cartesian-pose, action.gripper-command]
  - label: "Distribution-matching self-distillation · richer conditioning for a frozen teacher, three to eight student evaluations"
    source: "§4.4, Eqs. 3–5 and §4.7"
    tags: [methodrole.proposed-method, lineage.world-model, transfer.distillation, inference.distillation-based-sampling, acceleration.step-reduction, goal.inference-acceleration, trainstage.post-training]
  - label: "Three-second pipeline · GPU inference and transport, cumulative optimizations on one to four B200s"
    source: "§§4.6–4.7, Fig. 7 and Table 1"
    tags: [methodrole.proposed-method, execution.asynchronous-inference, execution.action-chunking, acceleration.caching, acceleration.compilation, acceleration.quantization, inference.multi-step, metric.latency, goal.inference-acceleration]
  - label: "WorldJudge · blind multi-view comparisons on 20 prompts and a separate 140-pair model scale study"
    source: "§§5.1–5.2, Figs. 8–9, Appendix B, Tables 9–11"
    tags: [methodrole.proposed-method, family.world-model, evalenv.human-study, taskgen.video-prediction, protocol.manual-rating, statistics.confidence-interval, statistics.paired-trials, annotation.preference-label, cameraview.multi-view, modality.language, evalcoverage.multi-embodiment-evaluation]
  - label: "WorldJudge · dense 1.4B comparison using the same data mixture and latent space"
    source: "§5.2, Fig. 9 and Table 11"
    tags: [methodrole.baseline, family.world-model, evalenv.human-study, taskgen.video-prediction, protocol.manual-rating, probe.matched-baseline, ablation.data-matched]
  - label: "Caption fields added cumulatively to the same 194 held-out video targets"
    source: "§5.3, Table 2"
    tags: [methodrole.ablation, probe.controlled-ablation, issue.prompt-sensitivity, exposure.held-out, protocol.offline-evaluation, taskgen.video-prediction, mechanism.flow-matching, modality.language]
  - label: "Bimanual YAM · recorded commands replayed in the learned simulator, trajectory error and detected contact timing"
    source: "§6.1 and Fig. 14"
    tags: [methodrole.proposed-method, family.world-model, objective.forward-dynamics, evalenv.offline-replay, exposure.held-out, protocol.offline-evaluation, armcount.bimanual, modality.proprioception, dataunit.contact-event, collectionmethod.teleoperation, taskgen.video-prediction, metric.pose-error, statistics.confidence-interval]
  - label: "Bimanual YAM · replay without actions and inverse dynamics on recorded video"
    source: "§6.1, Fig. 14"
    tags: [methodrole.baseline, evalenv.offline-replay, armcount.bimanual, protocol.offline-evaluation, metric.pose-error]
  - label: "YAM and handheld UMI · intervention on recorded action trajectories and early release examples"
    source: "§6.2 and Fig. 16"
    tags: [methodrole.proposed-method, evalenv.offline-replay, exposure.held-out, probe.counterfactual-test, taskgen.video-prediction, action.gripper-command, protocol.qualitative-demo, task.grasping]
  - label: "MolmoAct2 learning in Mochi 2 · 160 imagined YAM trajectories, 40 tasks, Gemini 3.5 Flash rankings"
    source: "§6.3"
    tags: [methodrole.proposed-method, family.vla, family.world-model, evalenv.simulation, learning.model-based-rl, trainstage.fine-tuning, datasource.synthetic-data, collectionmethod.policy-rollouts, annotation.preference-label, armcount.bimanual, execution.closed-loop, protocol.automated-scoring, modality.proprioception, metric.success-rate]
  - label: "DROID · four-minute visual stability on the same 16 held-out recordings for Mochi 2 and CTRL-World"
    source: "§6.1, Eq. 6 and Fig. 15"
    tags: [methodrole.proposed-method, family.world-model, datasetname.droid, resourcerole.evaluation-source, evalenv.offline-replay, protocol.offline-evaluation, taskgen.video-prediction, probe.matched-baseline, statistics.paired-trials, exposure.held-out]
  - label: "Frozen video features · YAM inverse dynamics across seven checkpoints and 113 hours of teleoperation"
    source: "§§3.4 and 7.1–7.2, Figs. 17–18"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.head-only-tuning, adapt.frozen-backbone, objective.inverse-dynamics, learning.supervised-learning, taskgen.representation-probing, protocol.offline-evaluation, exposure.held-out, action.joint-position, action.gripper-command, armcount.bimanual, collectionmethod.teleoperation, goal.sample-efficiency]
  - label: "DINOv3 ViT-L/16 · same action head training budget, decoded frames"
    source: "§7.2 and Fig. 18"
    tags: [methodrole.baseline, modelname.dinov3, family.vision-encoder, adapt.frozen-backbone, objective.inverse-dynamics, protocol.offline-evaluation, probe.matched-baseline, ablation.data-matched]
  - label: "Video autoencoder latents · same action head training budget"
    source: "§7.2 and Fig. 18"
    tags: [methodrole.baseline, objective.inverse-dynamics, protocol.offline-evaluation, probe.matched-baseline, ablation.data-matched]
  - label: "Transformer depth, noise level and precision sweeps · offline action decoding"
    source: "§§7.3–7.4, Figs. 19–20 and Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, acceleration.quantization, exposure.held-out, objective.inverse-dynamics, protocol.offline-evaluation, taskgen.representation-probing, metric.pose-error]
  - label: "MolmoSpaces · Franka FR3 with Gemini 3.7 Flash prompt expansion once per episode"
    source: "§§8.1–8.2.1, Fig. 22, Tables 4 and 12"
    tags: [methodrole.proposed-method, family.wam, family.world-model, system.end-to-end-policy, evalenv.simulation, sim.mujoco, armcount.single-arm, armmodel.franka-research-3, eefmodel.robotiq-2f-85, eef.adaptive-gripper, morphology.two-finger, action.joint-position, modality.language, task.grasping, task.pick-and-place, object.articulated-object, execution.closed-loop, execution.receding-horizon, execution.action-chunking, transfer.real-to-sim, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, goal.generalization]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "MolmoSpaces · original instructions, same 8,915 episodes and controller"
    source: "§8.2.1, pp. 24–25"
    tags: [methodrole.ablation, family.wam, evalenv.simulation, sim.mujoco, armmodel.franka-research-3, eefmodel.robotiq-2f-85, probe.controlled-ablation, issue.prompt-sensitivity, ablation.frozen-policy, statistics.paired-trials, modality.language, protocol.closed-loop-rollout, metric.success-rate]
  - label: "MolmoSpaces · published ZoeInside-VLA leaderboard comparison"
    source: "Table 4"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.mujoco, metric.success-rate]
  - label: "MolmoSpaces · published Cosmos3-Nano-Policy leaderboard comparison"
    source: "Table 4"
    tags: [methodrole.baseline, family.wam, modelname.cosmos, evalenv.simulation, sim.mujoco, metric.success-rate]
  - label: "SoftMimicGen · YAM pick-and-place in Isaac Lab, five trials per object and destination"
    source: "§8.2.2 and Table 5"
    tags: [methodrole.proposed-method, family.wam, evalenv.simulation, envframework.isaac-lab, armcount.bimanual, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, modality.language, cameraview.multi-view, task.pick-and-place, exposure.zero-shot, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Physical bimanual YAM · two installations, 56 tasks, stage prompts, up to two attempts each"
    source: "§8.3.1, Fig. 2 and Appendix D"
    tags: [methodrole.proposed-method, family.wam, evalenv.real-robot, armcount.bimanual, action.joint-position, action.gripper-command, modality.language, cameraview.multi-view, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, task.insertion, task.tool-use, task.handover, task.folding, task.pouring, task.pick-and-place, object.deformable-object, object.articulated-object, exposure.zero-shot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Physical Unitree G1 · two BrainCo Revo 2 hands, 21 tasks, stage prompts, up to two attempts each"
    source: "§8.3.2, Fig. 3 and Appendix E"
    tags: [methodrole.proposed-method, family.wam, evalenv.real-robot, embodiment.humanoid, armcount.bimanual, armmodel.unitree-g1, eef.dexterous-hand, topic.dexterous-manipulation, modality.language, cameraview.multi-view, action.cartesian-pose, action.joint-position, execution.closed-loop, execution.action-chunking, object.articulated-object, task.pick-and-place, exposure.zero-shot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Value head · 701 held-out windows from 102 episodes on one bimanual YAM rig"
    source: "§9 and Tables 6–7"
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, adapt.head-only-tuning, topic.failure-detection, taskgen.representation-probing, protocol.offline-evaluation, armcount.bimanual, exposure.held-out]
  - label: "RoboMeter-4B · zero-shot and task-level LoRA baselines on the same YAM windows"
    source: "§9 and Table 7"
    tags: [methodrole.baseline, topic.failure-detection, protocol.offline-evaluation, armcount.bimanual, exposure.held-out]
figures:
  - image: /paper/p/2612.44398/images/fig05-backbone.png
    alt:
      en: "The prediction backbone feeds a video decoder, an action head and a value head. A matrix shows which chunks can attend to each other."
      ko: "Video decoder와 action head, value head로 이어지는 backbone과 chunk별 attention 허용 범위를 나타낸 행렬."
    caption:
      en: "Follow the green prediction at k down to the action head. The path skips the RGB decoder. In panel b, target T2 in example A can use its own tokens and clean history H0 and H1."
      ko: "초록색 k에서 action head까지 가는 경로는 RGB decoder를 거치지 않는다. 오른쪽 행렬에서 예시 A의 T2는 자기 token과 noise가 없는 과거 H0, H1을 참조할 수 있다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.44398v1#page=7
  - image: /paper/p/2612.44398/images/fig22-prompts.png
    alt:
      en: "The original MolmoSpaces scenes and instructions for a hammer and a potato beside the expanded plans."
      ko: "망치와 감자가 있는 MolmoSpaces의 시작 화면, 원래 지시와 확장한 prompt 두 쌍."
    caption:
      en: "Compare each instruction under the image with the strategy on the right. The first adds a grip across the handle. The second specifies where to lower the potato before opening the fingers."
      ko: "그림 아래 지시와 오른쪽의 strategy를 비교하자. 위쪽에서는 손잡이를 가로질러 잡는 방향이, 아래쪽에서는 손가락을 벌리기 전에 감자를 어디까지 내릴지가 구체적으로 정해진다."
    locator: "Fig. 22 · PDF p. 25"
    source: https://arxiv.org/pdf/2612.44398v1#page=25
  - image: /paper/p/2612.44398/images/fig07-control.png
    alt:
      en: "Three timelines compare synchronous, receding-horizon and pipelined execution."
      ko: "Synchronous, receding-horizon, pipelined control에서 예측과 실행이 차지하는 시간 구간."
    caption:
      en: "The center panel shows the MolmoSpaces schedule. Only the solid green segment executes before the next look. At right, the gray commands are already running, so the controller discards their decoded copies."
      ko: "가운데가 MolmoSpaces에서 쓰는 방식이다. 초록색 실선 구간만 실행하고 다시 관측한다. 오른쪽은 회색 구간을 이미 실행하고 있으므로 새로 decode한 명령 중 이 부분은 버린다."
    locator: "Fig. 7 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.44398v1#page=11
  - image: /paper/p/2612.44398/images/fig17-18-action-error.png
    alt:
      en: "Held-out action error against backbone pretraining compute on the left and hours of teleoperation for the head on the right."
      ko: "왼쪽은 backbone pretraining 연산량, 오른쪽은 head가 학습한 teleoperation 영상 길이에 따른 held-out action error."
    caption:
      en: "The left curve compares seven backbone checkpoints. On the right, follow the dotted line from DINOv3 at 113 hours to Mochi 2 at 28 hours. The common height marks the same normalized error."
      ko: "왼쪽은 backbone checkpoint 7개를 비교한다. 오른쪽은 DINOv3의 113시간 지점에서 수평 점선을 따라가면 Mochi 2가 같은 normalized error에 도달한 28시간 지점을 찾을 수 있다."
    locator: "Figs. 17–18 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.44398v1#page=22
  - image: /paper/p/2612.44398/images/fig16-release.jpg
    alt:
      en: "In two generated sequences a gripper opens early, dropping a water bottle and a bowl."
      ko: "Gripper를 일찍 열자 물병과 그릇이 각각 떨어지는 두 개의 생성 영상."
    caption:
      en: "Read each row from left to right after the intervention. The bottle loses support over the floor and the bowl over the table. Both rows show simulated consequences."
      ko: "Gripper를 여는 명령을 앞당긴 뒤의 변화를 왼쪽부터 따라가자. 위의 물병은 바닥으로, 아래의 그릇은 탁자 위로 떨어진다. 두 줄 모두 simulation 결과다."
    locator: "Fig. 16 · PDF p. 20"
    source: https://arxiv.org/pdf/2612.44398v1#page=20
  - image: /paper/p/2612.44398/images/fig21-setups.png
    alt:
      en: "Two physical YAM installations and a Unitree G1, followed by a simulated Franka and simulated YAM arms."
      ko: "실물 YAM 작업대 두 곳과 Unitree G1, simulation의 Franka와 YAM."
    caption:
      en: "The three setups on the left use operator stage prompts. On the right, MolmoSpaces uses a prompt built from the opening view and SoftMimicGen uses a handwritten template."
      ko: "왼쪽 세 환경은 사람이 stage prompt를 준다. 오른쪽 두 환경 중 MolmoSpaces에서는 첫 화면으로 prompt를 만들고 SoftMimicGen에서는 사람이 작성한 template을 쓴다."
    locator: "Fig. 21 · PDF p. 24"
    source: https://arxiv.org/pdf/2612.44398v1#page=24
---

## At a Glance

- **Problem.** A video can show exactly how to lift a hammer while omitting every command that moved the arm. A robot still needs those commands in time to react if the handle slips.
- **Contribution.** Genmo trains one model to predict video across more than 70 human and robot embodiments. Given commands, it simulates their consequences. Given a goal, it can supply the commands itself.
- **Novelty.** A small inverse dynamics head reads motion from the features of a frozen video predictor. The robot can move without waiting for a movie to render.
- **Evidence.** On the same 8,915 simulated MolmoSpaces episodes, expanding the instruction from the opening view raised mean success across nine suites from 45.84% to 59.59%.
- **Limitation.** The physical robots completed 56 YAM tasks and 21 G1 tasks with stage prompts and up to two attempts each. The paper leaves first-attempt success open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Who tells the robot where to grasp?

“Pick up the tool.” A hammer lies on a sofa cushion near a pencil and a toy alligator. The simulated Franka fails with that instruction. Given a more specific plan, the same controller lifts the hammer off the cushion. What changed before the arm moved? [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

Before each MolmoSpaces rollout, Gemini 3.7 Flash reads the benchmark instruction, the initial observation and task metadata. It identifies the hammer, locates it beside the alligator and describes a grasp. Approach from above, open the jaws across the shaft, close around the middle of the handle and lift. The plan specifies where the fingers should meet the tool. The controller still has to work out which joints to move and when. [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=24)

A second example shows why naming the object solves only part of the problem. The requested food is a potato. The original instruction allows placement in or on a brown bowl with a swirl pattern. The expansion chooses the inside. It asks the gripper to close across the potato, carry it over the bowl, lower it inside, release it and withdraw upward. Both examples fail with the original text and succeed with the expansion. The figure gives no trace of the failed movements, so it leaves open whether the arm chose poorly, missed the grasp or lost the object later. [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

{% assign prompts = page.figures[1] %}{% include paper-figure.html figure=prompts lang="en" %}

### How a video prediction becomes a joint command

The plan uses fields from the training captions. During training, a clip of tying wires has one overall task. As the robot moves from gathering wires to fastening the tie, the stage changes. A strategy assigns the left arm to steady the bundle and the right to lock the tie. A finer field identifies the next motion. This gives a text encoder a way to distinguish an immediate reach from the eventual goal, even in the same scene. [Figure 4](https://arxiv.org/pdf/2612.44398v1#page=6)

The training recordings include human activity, handheld grippers and robot demonstrations. When a recorded command cannot be aligned reliably with the frames it caused, the authors keep the video and drop that action stream. A missed grasp can stay in the video with a failure label. It still shows what happens when the fingers close beside an object. [§§2.1–2.3](https://arxiv.org/pdf/2612.44398v1#page=5)

Mochi 2 tiles synchronized camera views into one frame. A causal video autoencoder compresses successive frames into blocks of numbers called latent chunks. A 45-billion-parameter sparse mixture of experts predicts the next chunk. Its tokens can exchange information within that interval and read earlier history. During training each target sees clean preceding history, with later targets hidden. At inference a key and value cache lets a new observation extend that history without processing the whole episode again. [§§3.1–3.2](https://arxiv.org/pdf/2612.44398v1#page=7)

For a clean chunk z and Gaussian noise ε, the training input is (1 − σ)z + σε. The flow matching loss squares the difference between the predicted velocity and ε − z on valid target latents. That sign follows increasing noise. Sampling runs toward smaller σ to recover video. Aligned robot states and actions can condition this prediction. Only the video objective updates the backbone during pretraining. The team then freezes it and trains an **inverse dynamics head** to recover recorded robot commands from the internal features. [Equations 1–2](https://arxiv.org/pdf/2612.44398v1#page=9) · [Section 7](https://arxiv.org/pdf/2612.44398v1#page=21)

Now return to the hammer. The Franka FR3 and its Robotiq 2F-85 gripper operate in MuJoCo. With future commands unknown, Mochi 2 predicts how the scene could evolve under the plan. The head reads those features directly and produces native Franka joint targets at the video frame rate. The arm executes only the first part of the predicted motion. The prompt stays fixed while the controller adds a fresh observation from MuJoCo to its history after each executed segment. If the hammer stayed on the cushion, the next prediction can start from that observation. The model leaves its own forecast for the executed interval out of this history. The paper gives neither the number of commands executed per update nor a separate retry rule for this benchmark. Its Oracle scorer credits an episode if the task succeeds at any time. [§3.4](https://arxiv.org/pdf/2612.44398v1#page=8) · [§§4.5–4.6](https://arxiv.org/pdf/2612.44398v1#page=11) · [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=24) · [Table 12](https://arxiv.org/pdf/2612.44398v1#page=37)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="en" %}

### How quickly can the next decision arrive?

To shorten the time spent sampling, Genmo trains a faster copy of the predictor. This student and its frozen teacher start from the same pretrained model. The teacher can receive extra caption detail, earlier context or action information. A critic learns to describe the student’s current samples, with gradients stopped at those samples. The teacher and critic each estimate a clean latent from the same noisy student sample. The estimated gradient uses the critic estimate minus the teacher estimate. The goal of the resulting descent step is to move the student distribution closer to the better informed teacher by minimizing reverse KL divergence from student to teacher. Genmo combines this **distribution-matching self-distillation** with shortening the sampler to three to eight model evaluations. The critic drops out at inference. [Equations 3–5](https://arxiv.org/pdf/2612.44398v1#page=10) · [§4.4](https://arxiv.org/pdf/2612.44398v1#page=11)

On physical YAM arms, the model sees the commands already in the queue while predicting beyond them. It discards the decoded copy of that prefix and appends fresh commands. To keep moving, the next segment must arrive before the queue empties. For a three-second prediction, distillation cut median GPU and transport time from 29,266 to 2,067 ms on one B200. Compilation, network and numerical optimizations brought it to 1,194 ms. Four B200s reached 443 ms. Camera capture and the full robot controller still consume part of the available time. [Table 1](https://arxiv.org/pdf/2612.44398v1#page=12)

## Evidence

### Two comparisons behind 59.59%

The authors kept the controller fixed and changed the prompt on the same episodes. They also compared the resulting system with other policies on the leaderboard. The choice of reference changes the question.

| MolmoSpaces in MuJoCo | Comparison | All-Combined success |
| --- | --- | --- |
| Franka FR3, nine suites, 8,915 episodes | Mochi 2 with the original instruction and with the expanded plan | 45.84% to **59.59%**, up 13.75 percentage points. [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=25) |
| Same controller, 8,475 episodes outside prompt development | Exclude the 440 episodes used to develop the recipe | Gain of 13.78 points. [Prompt comparison](https://arxiv.org/pdf/2612.44398v1#page=25) |
| Published leaderboard for the nine suites | ZoeInside-VLA at 49.50% and Cosmos3-Nano-Policy at 39.00% | Expanded Mochi 2 leads by 10.09 and 20.59 points respectively. [Table 4](https://arxiv.org/pdf/2612.44398v1#page=25) |

The original instruction puts Mochi 2 below the 49.50% entry, while the expanded prompt puts it above. This makes prompt construction essential to interpreting the ranking. The 13.75-point gain covers object identification, spatial interpretation and motion advice together. Table 4 gives no comparison with those inputs matched across models.

The nine suites receive equal weight even though one has fewer episodes. Closing fixtures succeeds in 852 of 915 trials (93.11%). Placing an object beside a target on the same surface succeeds in 346 of 1,000 (34.60%). Each carries one ninth of the weight in the average of 59.59%. Pooling all 5,284 successes over 8,915 episodes gives 59.27% by my calculation. Pooling gives slightly less weight to the strongest suite. [Table 12](https://arxiv.org/pdf/2612.44398v1#page=37)

Which part of the description matters to the video predictor? The team repeats prediction on 194 chunks from 40 held-out videos with the same checkpoint, target and noise. At σ = 1, specifying the task, stage and strategy reduces flow matching loss by 3.31% relative to omitting language. Adding the next step brings that reduction to 6.62%. This compares predictions of the recorded video. Its effect on successful lifts remains unmeasured in isolation. [Table 2](https://arxiv.org/pdf/2612.44398v1#page=14)

### Does more video training make actions easier to recover?

The authors compare seven checkpoints, holding the head architecture, feature layer, data, targets, optimizer, seed and head training duration fixed. They map the first and 99th training percentiles of each of 14 YAM action channels to −1 and +1. As long-context pretraining compute rises from 1× to 3.33×, mean absolute error on held-out commands falls from 0.0392 to 0.0338. That is a 13.8% reduction in normalized error. [§7.1](https://arxiv.org/pdf/2612.44398v1#page=21)

{% assign curves = page.figures[3] %}{% include paper-figure.html figure=curves lang="en" %}

A second comparison supplies the same video through the target interval and the robot state just before it. One head reads autoencoder latents. Another reads frozen DINOv3 features after those latents are decoded to pixels. The third reads Mochi 2 features. After 113 hours of recorded demonstrations the errors are 0.0435, 0.0439 and 0.0290 respectively. Mochi 2 matches the final DINOv3 error at 28 hours of recordings. These hours measure exposure to demonstrations. The head has seen the motion it must recover, so the test leaves open how often it will choose a good future motion. [§7.2](https://arxiv.org/pdf/2612.44398v1#page=21) · [WAMology separately tests access to predicted frames during control](/paper/p/2612.29375/).

The authors test the quality of the generated videos separately. On WorldJudge, blind raters compare video pairs from 20 starting scenes on ten criteria. Mochi 2 leads the nine published models by 82.7 Elo points over Seedance 2.0. Seedance still leads on instruction adherence and motion realism. A rater can check whether two views show the same grasp. Only an executed trial can show whether the decoded commands actually lift the object. [Figure 8](https://arxiv.org/pdf/2612.44398v1#page=13) · [Table 10](https://arxiv.org/pdf/2612.44398v1#page=36)

### What if the robot lets go early?

Supply the commands and feed generated video back into the history after one real observation. This turns Mochi 2 into a simulator. In two examples the authors open the gripper prematurely. The generated water bottle falls to the floor and the bowl drops onto the table. In a separate replay of 40 held-out YAM episodes, median end-effector error at 120 seconds falls from 22.7 cm without commands to 1.2 cm with recorded commands. The action head estimates positions from the generated sequence. Applied to 40 recorded segments, the head itself has a median error of 0.432 cm, so the replay measurement includes decoding error. [§6.1](https://arxiv.org/pdf/2612.44398v1#page=15) · [Figure 14](https://arxiv.org/pdf/2612.44398v1#page=18) · [§6.2](https://arxiv.org/pdf/2612.44398v1#page=19)

{% assign release = page.figures[4] %}{% include paper-figure.html figure=release lang="en" %}

Contact is a harder test. A rule using gripper actions and states detects 119 contacts in 70 recorded segments. Applying the rule to predicted actions and states matches 94, misses 25 and adds six. Even the best of 1,000 random pairings of generated and recorded sequences matches only 41. For matched events the median timing error is 0.125 seconds on both generated and recorded video, yet the 90th percentile reaches 0.794 versus 0.375 seconds. This measures timing through a detector. It leaves the force at each fingertip unknown. [Contact timing](https://arxiv.org/pdf/2612.44398v1#page=18)

The authors also put another policy inside this simulator. MolmoAct2 receives the task, while Mochi 2 gets a generic scene description and the actions MolmoAct2 proposes. Generated images and robot state become the next policy input. Gemini 3.5 Flash ranks four rollouts for each of 40 YAM tasks. After 100 fine-tuning steps using those rankings, judged success rises from 45% to 55% inside the simulator. A separate value head trained on frozen Mochi 2 features reaches a failure detection AUROC of 0.718 on 701 held-out YAM windows. It did not judge the MolmoAct2 rollouts. [§6.3](https://arxiv.org/pdf/2612.44398v1#page=20) · [Tables 6–7](https://arxiv.org/pdf/2612.44398v1#page=27)

### Which robot actually executed the commands?

{% assign setups = page.figures[5] %}{% include paper-figure.html figure=setups lang="en" %}

Zero-shot here means fixed backbone and action head weights across all five environments, with no demonstration collection for the target task or fine-tuning for the task or robot. The command interface and prompting procedure vary. [§8.1](https://arxiv.org/pdf/2612.44398v1#page=24)

| Environment and inputs | Execution | What counted |
| --- | --- | --- |
| SoftMimicGen in Isaac Lab, overhead and two wrist views | Bimanual YAM, one second of six joint targets and a gripper command per arm, resampled from 24 to 30 Hz. Observe again for up to 40 calls. | Five objects × three destinations × five trials. **69/75** after release and settling, including 10/15 for the mustard bottle. [Table 5](https://arxiv.org/pdf/2612.44398v1#page=25) · [§8.2.2](https://arxiv.org/pdf/2612.44398v1#page=26) |
| Physical YAM, head and both wrists, three RealSense D405 RGB streams | Two installations. The 14 targets per waypoint play at 24 Hz with interpolation at 100 Hz. | **56 tasks** completed within two attempts each, including towel folding and pouring. [§8.3.1](https://arxiv.org/pdf/2612.44398v1#page=26) |
| Physical Unitree G1, head and both wrists, two BrainCo Revo 2 hands | Synchronous execution at 11 Hz. Inverse kinematics and hand mapping yield 14 arm targets and 12 hand coordinates. | **21 tasks** completed within two attempts each, including packing eggs and tossing a ball. [§8.3.2](https://arxiv.org/pdf/2612.44398v1#page=26) · [Appendix E](https://arxiv.org/pdf/2612.44398v1#page=44) |

The common action representation reserves 34 slots, 17 per arm, for position in meters, continuous 6D rotation, aperture and seven finger controls. A mask selects the available controls. Each G1 hand has 11 kinematic degrees of freedom and six active coordinates. The rest of the body beyond the arms and hands stays fixed in a seated or standing pose. Its controller checks convergence, joint limits, speed and self-collision before execution. For both physical platforms an operator supplies stage prompts without teleoperation, waypoints or action corrections. The 77 completed tasks therefore count task coverage with a retry allowance. [Table 8](https://arxiv.org/pdf/2612.44398v1#page=34) · [§8.3](https://arxiv.org/pdf/2612.44398v1#page=26)

## Further Analysis

Mochi 2 offers a way to use recordings with missing commands by learning to predict video first and measuring what a small head can recover afterward.

**Limitation (my interpretation).** The hammer example changes the object name and the grasp geometry together, so it cannot tell us which detail rescued the lift. [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

**Proposed check.** On the same starting layouts, vary the object name and the grasp instructions independently, hold the controller and time budget fixed, and score correct target selection, secure grasp and completed lift separately.

### Related Papers

- [How Fast-WAM responds when the same number of action labels covers different scenes](/paper/p/2612.30659/)
- [How Raiden compares simulated and physical YAM contacts from matched starting layouts](/paper/p/2612.36361/)
- [How WorldRUA decides whether a held object needs another camera check before insertion](/paper/p/2612.38306/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 망치를 어떻게 들어 올리는지 영상에 고스란히 담겨도 팔을 움직인 명령은 빠져 있을 수 있다. 손잡이가 미끄러질 때 대응하려면 로봇은 다음 명령을 제때 받아야 한다.
- **기여.** Genmo는 사람과 로봇을 합쳐 70종이 넘는 embodiment의 영상으로 다음 장면을 예측하는 모델을 학습했다. 명령을 주면 그 결과를 모사하고, 목표를 주면 명령을 직접 만들어 낸다.
- **Novelty.** 작은 inverse dynamics head가 고정된 video predictor의 내부 feature에서 동작을 읽는다. 예측한 영상을 RGB로 복원하기 전에 로봇 명령을 얻을 수 있다.
- **검증.** MolmoSpaces simulation의 동일한 8,915개 episode에서 첫 화면을 보고 지시를 구체화하자 9개 suite의 평균 success rate가 45.84%에서 59.59%로 올랐다.
- **한계.** 실물 YAM 56개, G1 21개 task는 사람이 stage prompt를 주고 task별로 최대 두 번 시도한 범위에서 완료했다. 첫 시도의 success rate는 보고하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 망치의 어느 부분을 잡을지 누가 정할까

“도구를 들어 올려라.” 소파 방석에 망치가 놓여 있고 근처에 연필과 장난감 악어가 보인다. 이 지시를 받은 simulation의 Franka는 실패한다. 같은 controller에 더 구체적인 계획을 주자 이번에는 망치가 방석에서 들린다. 팔을 움직이기 전에 무엇이 달라졌을까? [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

MolmoSpaces에서 rollout을 시작하기 전에 Gemini 3.7 Flash가 benchmark의 지시와 첫 관측, task metadata를 함께 읽는다. 도구가 악어 옆의 망치임을 짚고 잡는 방법까지 문장으로 풀어 쓴다. 위에서 내려오면서 gripper 양쪽 손가락이 손잡이의 긴 축과 직각을 이루도록 벌린다. 손잡이 가운데를 감싸듯 닫은 다음 들어 올린다. 손가락이 망치 어디에 닿아야 하는지까지 정해져도 어느 관절을 언제 움직일지는 controller가 계산해야 한다. [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=24)

두 번째 사례에서는 대상의 이름을 알아낸 뒤에도 결정할 일이 남는다. 옮겨야 할 식품은 감자다. 원래 지시는 소용돌이 무늬가 있는 갈색 그릇 안이나 위에 놓으라고 한다. 확장한 prompt는 그릇 안으로 목적지를 좁힌다. 감자 중앙 양옆을 잡고 들어서 그릇 위까지 옮긴 뒤, 안으로 내리고 손가락을 벌린 다음 위로 빠져나오라는 순서까지 정한다. 두 사례 모두 원래 지시로는 실패했고 확장한 지시로는 성공했다. 실패한 쪽의 동작 기록이 그림에 없어 엉뚱한 물체를 골랐는지, 잡는 데 실패했는지, 옮기다 놓쳤는지까지는 알 수 없다. [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

{% assign prompts = page.figures[1] %}{% include paper-figure.html figure=prompts lang="ko" %}

### 다음 영상의 예측이 어떻게 관절 명령이 될까

이렇게 만든 계획에는 학습용 caption에 쓰던 항목들이 그대로 들어 있다. 전선을 케이블 타이로 묶는 영상을 보자. 전체 task는 하나다. 흩어진 전선을 모으다가 타이를 채우기 시작하면 현재 단계인 stage가 바뀐다. 왼팔로 전선 뭉치를 잡아 두고 오른팔로 타이를 채우는 식으로 두 팔의 역할을 나눈 것이 strategy다. 이보다 짧은 시간 단위의 next step에는 당장 할 동작을 적는다. 한 장면을 보면서도 text encoder에 최종 목표와 지금 손을 뻗을 곳을 구분해 전달할 수 있다. [Figure 4](https://arxiv.org/pdf/2612.44398v1#page=6)

학습 자료에는 사람이 일하는 모습, 사람이 직접 들고 조작하는 gripper, 로봇 시연이 모두 포함된다. 어떤 명령이 어느 frame의 움직임을 일으켰는지 신뢰하기 어려우면 그 action 기록만 빼고 영상은 남긴다. 물체를 놓친 장면에도 실패했다는 표시를 붙여 학습에 쓸 수 있다. 물체 옆의 빈 공간에서 손가락이 닫히면 어떤 일이 생기는지 보여 주는 자료이기 때문이다. [§§2.1–2.3](https://arxiv.org/pdf/2612.44398v1#page=5)

Mochi 2는 같은 시각에 여러 카메라가 찍은 화면을 한 frame에 나란히 배치한다. Causal video autoencoder가 연속된 frame을 압축한 단위를 latent chunk라고 한다. 45B parameter의 sparse mixture of experts가 다음 chunk를 예측한다. 같은 구간 안의 token끼리는 서로 정보를 주고받고 앞선 구간을 참조할 수 있다. 학습할 때 각 target에는 noise를 섞지 않은 과거를 보여 주고 뒤에 오는 target은 가린다. 실행할 때는 이전에 계산한 key와 value를 cache에 보관하므로 새 관측이 들어올 때마다 처음부터 모든 장면을 다시 처리할 필요가 없다. [§§3.1–3.2](https://arxiv.org/pdf/2612.44398v1#page=7)

원래 chunk를 z, Gaussian noise를 ε이라고 하면 학습 입력은 (1 − σ)z + σε다. Flow matching loss는 유효한 target latent에서 모델이 예측한 velocity와 ε − z의 차이를 제곱해 계산한다. 이 부호는 noise가 커지는 방향에 맞춰져 있다. Sampling에서는 σ를 줄여 가며 영상을 복원한다. 영상과 정렬된 robot state와 action이 있으면 예측의 조건으로 쓴다. Pretraining에서 backbone을 갱신하는 신호는 영상 예측에서만 온다. 그 뒤 backbone을 고정하고 내부 feature에서 기록된 로봇 명령을 복원하도록 **inverse dynamics head**를 학습한다. [식 1–2](https://arxiv.org/pdf/2612.44398v1#page=9) · [§7](https://arxiv.org/pdf/2612.44398v1#page=21)

다시 망치를 집는 장면으로 돌아오자. MuJoCo 안에서 Franka FR3가 Robotiq 2F-85 gripper를 쓴다. 아직 미래의 명령이 없으므로 Mochi 2는 앞서 받은 계획대로라면 장면이 어떻게 바뀔지 예측한다. Action head는 그때의 feature를 곧바로 읽어 영상의 frame rate에 맞춰 Franka의 관절 각도 목표값을 낸다. 팔은 예측한 동작의 앞부분만 실행한다. 지시는 그대로 두고 한 구간을 실행할 때마다 MuJoCo가 새로 그려 준 화면을 관측 이력에 추가한다. 망치가 여전히 방석에 있다면 다음 예측은 그 상태에서 출발할 수 있다. 해당 구간에 대해 모델이 미리 그렸던 장면은 이력에서 빠진다. 이 benchmark에서 몇 개의 명령을 먼저 실행하는지, 별도의 재시도 규칙이 있는지는 논문에 나오지 않는다. Oracle 채점에서는 episode 중 한 번이라도 task의 완료 조건을 만족하면 성공으로 인정한다. [§3.4](https://arxiv.org/pdf/2612.44398v1#page=8) · [§§4.5–4.6](https://arxiv.org/pdf/2612.44398v1#page=11) · [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=24) · [Table 12](https://arxiv.org/pdf/2612.44398v1#page=37)

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="ko" %}

### 다음 명령을 얼마나 빨리 받을 수 있을까

Genmo는 sampling 시간을 줄이려고 예측 모델의 복사본을 더 적은 계산으로 동작하도록 학습한다. 이 복사본인 student와 가중치를 고정한 teacher는 같은 pretrained model에서 출발한다. Teacher에는 더 자세한 caption이나 앞선 장면, action 정보를 추가로 줄 수 있다. Critic은 현재 student가 만든 sample의 분포를 학습한다. 이때 sample에서 gradient를 끊어 critic 학습이 student에 영향을 주지 않게 한다. Teacher와 critic은 같은 student sample에 noise를 섞은 값을 받아 각자 원래의 깨끗한 latent를 추정한다. Gradient를 추정할 때 critic의 추정값에서 teacher의 추정값을 뺀다. 이 gradient의 반대 방향으로 student를 갱신하는 목적은 student 분포에서 더 많은 정보를 본 teacher 분포로 향하는 reverse KL divergence를 줄이는 것이다. Genmo는 이 **distribution-matching self-distillation**과 함께 sampler가 모델을 평가하는 횟수도 3–8회로 줄였다. Inference에서는 critic을 뺀다. [식 3–5](https://arxiv.org/pdf/2612.44398v1#page=10) · [§4.4](https://arxiv.org/pdf/2612.44398v1#page=11)

실물 YAM이 명령을 실행하는 동안 모델은 이미 대기열에 든 명령을 조건으로 받아 그 뒤의 움직임까지 예측한다. 새로 decode한 명령 중 이미 실행 중인 구간은 버리고 이어지는 부분만 대기열에 추가한다. 팔이 멈추지 않으려면 대기열이 비기 전에 다음 명령이 도착해야 한다. 3초 앞까지 예측할 때 B200 한 장에서 GPU 연산과 통신에 걸리는 시간의 중앙값은 distillation으로 29,266 ms에서 2,067 ms로 줄었다. 컴파일, 네트워크, 수치 연산을 최적화하자 1,194 ms가 됐고 B200 네 장에서 443 ms까지 줄었다. 실제로는 그 시간 외에도 카메라 촬영과 로봇의 제어 처리에 시간이 든다. [Table 1](https://arxiv.org/pdf/2612.44398v1#page=12)

## 검증 결과

### 59.59%를 해석하는 두 가지 비교

저자들은 같은 episode에서 controller를 고정하고 prompt를 바꿨다. 이렇게 갖춘 시스템을 leaderboard에 올라온 다른 policy와도 비교했다. 무엇을 기준으로 삼느냐에 따라 답할 수 있는 질문이 달라진다.

| MuJoCo의 MolmoSpaces | 비교 조건 | All-Combined success rate |
| --- | --- | --- |
| Franka FR3, 9개 suite, 8,915개 episode | 같은 Mochi 2에 원래 지시와 확장한 계획을 각각 제공 | 45.84%에서 **59.59%**로 13.75%p 상승. [§8.2.1](https://arxiv.org/pdf/2612.44398v1#page=25) |
| 같은 controller, prompt 개발에 쓰지 않은 8,475개 episode | 지시를 구체화하는 방식을 정할 때 쓴 440개 episode 제외 | 13.78%p 상승. [Prompt 비교](https://arxiv.org/pdf/2612.44398v1#page=25) |
| 9개 suite의 공개 leaderboard | ZoeInside-VLA 49.50%, Cosmos3-Nano-Policy 39.00% | 지시를 확장한 Mochi 2가 각각 10.09%p, 20.59%p 앞섰다. [Table 4](https://arxiv.org/pdf/2612.44398v1#page=25) |

원래 지시를 쓴 Mochi 2는 49.50%보다 낮았고 지시를 확장한 뒤에는 그보다 높았다. 순위를 해석할 때 prompt를 어떻게 구성했는지가 중요한 이유다. 13.75%p에는 대상을 특정하고 공간 관계를 해석하고 동작을 안내한 효과가 함께 들어 있다. Table 4에 각 모델의 이런 입력을 통일한 비교는 없다.

9개 suite 중 하나는 episode가 더 적어도 평균에 반영되는 비중은 같다. 가구의 문 등을 닫는 task는 915회 중 852회 성공했다(93.11%). 같은 바닥면 위의 목표물 옆에 물체를 놓는 task는 1,000회 중 346회 성공했다(34.60%). 평균 59.59%를 계산할 때 두 suite에 주는 가중치는 똑같이 9분의 1이다. 총 8,915회 중 성공한 5,284회를 한꺼번에 나누면 59.27%다(필자의 계산). 이렇게 계산하면 성적이 가장 좋았던 suite의 비중이 조금 줄어든다. [Table 12](https://arxiv.org/pdf/2612.44398v1#page=37)

그렇다면 지시의 어떤 부분이 영상 예측에 도움이 될까? 저자들은 학습에서 빼 둔 영상 40편에서 구간 194개를 골랐다. 같은 구간을 예측할 때 같은 checkpoint를 쓰고, 맞혀야 할 영상과 그 영상에 섞는 noise까지 그대로 둔 채 문장에 항목을 하나씩 추가했다. σ = 1일 때 task와 현재 단계, 전략까지 알려 주면 언어 정보를 모두 뺀 경우보다 flow matching loss가 3.31% 낮았다. 당장 할 동작을 알려 주자 감소 폭이 6.62%로 커졌다. 이 비교로 확인한 것은 녹화된 영상을 얼마나 잘 예측하느냐다. 당장 할 동작만 추가했을 때 망치를 들어 올리는 데 얼마나 도움이 되는지는 따로 측정하지 않았다. [Table 2](https://arxiv.org/pdf/2612.44398v1#page=14)

### 영상을 더 오래 학습하면 동작을 읽기 쉬워질까

저자들은 head 구조, feature를 읽는 layer, 데이터, target, optimizer, seed와 head 학습 시간을 고정하고 checkpoint 7개를 비교했다. YAM의 action 14개 채널마다 학습 데이터에서 1st percentile과 99th percentile의 값을 각각 −1과 +1에 맞췄다. 긴 문맥을 학습하는 pretraining 단계의 연산량을 1배에서 3.33배로 늘리자 held-out 명령의 mean absolute error가 0.0392에서 0.0338로 줄었다. 정규화한 오차가 13.8% 작아진 것이다. [§7.1](https://arxiv.org/pdf/2612.44398v1#page=21)

{% assign curves = page.figures[3] %}{% include paper-figure.html figure=curves lang="ko" %}

다른 비교에서는 target 구간까지의 영상과 그 구간이 시작되기 직전의 robot state를 똑같이 줬다. 첫 head는 autoencoder의 latent를 읽는다. 두 번째는 그 latent를 픽셀로 복원한 뒤 고정된 DINOv3를 통과시킨 feature를 읽는다. 세 번째는 Mochi 2의 feature를 읽는다. 시연 녹화분 113시간을 학습한 뒤 오차는 순서대로 0.0435, 0.0439, 0.0290이었다. Mochi 2는 녹화분 28시간 만에 DINOv3의 최종 오차에 도달했다. 여기서 시간은 학습에 사용한 시연의 길이다. 복원해야 할 동작을 영상으로 본 조건이어서 앞으로 어떤 동작을 선택해야 성공하는지까지 이 결과로 판단하기는 어렵다. [§7.2](https://arxiv.org/pdf/2612.44398v1#page=21) · [WAMology가 실행 중 예측한 frame을 참조하는 효과를 따로 측정한 방법](/paper/p/2612.29375/)

생성 영상 자체의 품질은 별도로 평가했다. WorldJudge에서는 평가자가 모델 이름을 가린 영상 쌍을 20개 시작 장면에 걸쳐 10개 기준으로 비교한다. 결과를 공개한 9개 모델 중 Mochi 2가 Seedance 2.0보다 Elo 82.7점 앞서 1위를 했다. 지시를 따르는 정도와 움직임의 사실성에서는 Seedance가 앞섰다. 평가자는 두 카메라에서 같은 물체를 같은 순간에 잡는 것처럼 보이는지 확인할 수 있다. 영상에서 읽어 낸 명령으로 물체를 실제로 들어 올릴 수 있는지는 그 명령을 실행해 봐야 알 수 있다. [Figure 8](https://arxiv.org/pdf/2612.44398v1#page=13) · [Table 10](https://arxiv.org/pdf/2612.44398v1#page=36)

### 물체를 너무 일찍 놓으면 어떻게 될까

처음에 실제 화면을 한 번만 주고 이후에는 명령을 입력하면서 생성된 영상을 다음 예측의 이력으로 쓰면 Mochi 2가 시뮬레이터 역할을 한다. 저자들은 두 사례에서 gripper를 열라는 명령을 앞당겼다. 생성 영상에서 물병은 바닥에 떨어지고 그릇은 탁자 위로 떨어졌다. 별도로 held-out YAM episode 40개를 재생했을 때 120초 시점의 end-effector 위치 오차 중앙값은 명령을 주지 않으면 22.7 cm, 기록된 명령을 주면 1.2 cm였다. 위치는 생성된 구간에서 action head가 추정했다. 이 head를 원래 녹화된 구간 40개에 그대로 적용해도 위치 오차 중앙값이 0.432 cm였다. 재생 실험에서 측정한 오차에는 이처럼 위치를 읽어 내는 과정에서 생긴 오차도 섞인다. [§6.1](https://arxiv.org/pdf/2612.44398v1#page=15) · [Figure 14](https://arxiv.org/pdf/2612.44398v1#page=18) · [§6.2](https://arxiv.org/pdf/2612.44398v1#page=19)

{% assign release = page.figures[4] %}{% include paper-figure.html figure=release lang="ko" %}

접촉을 살펴보면 오차가 더 분명히 보인다. Gripper의 명령과 상태로 접촉을 찾는 규칙을 녹화 구간 70개에 적용해 119건을 찾았다. 예측한 명령과 상태에 같은 규칙을 적용하자 그중 94건이 일치했고 25건을 놓쳤으며 기록에 없는 6건이 더 검출됐다. 생성 영상과 녹화 영상을 무작위로 짝짓는 실험을 1,000번 반복했을 때 가장 많이 일치한 경우에도 41건에 그쳤다. 일치한 접촉에서 시작 시점 오차의 중앙값은 생성 영상과 녹화 영상 모두 0.125초였지만 90백분위는 각각 0.794초와 0.375초였다. 이 규칙으로 측정한 것은 접촉 시점이다. 각 손끝에 걸린 힘은 알 수 없다. [접촉 시점 평가](https://arxiv.org/pdf/2612.44398v1#page=18)

저자들은 다른 policy도 이 시뮬레이터 안에서 실행했다. MolmoAct2에 task를 알려 주고 Mochi 2에는 일반적인 장면 설명과 MolmoAct2가 제안한 action을 준다. 생성된 영상과 robot state가 다시 policy 입력이 된다. Gemini 3.5 Flash가 YAM task 40개에서 각각 rollout 4개의 순위를 매긴다. 이 순위로 MolmoAct2를 100 step 동안 fine-tuning하자 시뮬레이터 안에서 판정한 success rate가 45%에서 55%로 올랐다. 별도로 Mochi 2의 가중치를 고정하고 그 feature를 입력으로 받아 학습한 value head는 YAM의 held-out 구간 701개에서 실패 검출 AUROC 0.718을 기록했다. 이 head는 MolmoAct2의 rollout 채점에 쓰이지 않았다. [§6.3](https://arxiv.org/pdf/2612.44398v1#page=20) · [Tables 6–7](https://arxiv.org/pdf/2612.44398v1#page=27)

### 어느 로봇이 명령을 실행했을까

{% assign setups = page.figures[5] %}{% include paper-figure.html figure=setups lang="ko" %}

여기서 zero-shot은 다섯 환경에서 backbone과 action head의 가중치를 고정하고, 평가할 task의 시연을 새로 수집하거나 해당 task와 로봇에 맞춰 fine-tuning하지 않았다는 뜻이다. 명령을 전달하는 방식과 prompt 작성 절차는 환경마다 다르다. [§8.1](https://arxiv.org/pdf/2612.44398v1#page=24)

| 환경과 입력 | 실행 방법 | 채점과 결과 |
| --- | --- | --- |
| Isaac Lab의 SoftMimicGen, 위쪽과 양 손목 카메라 | 양팔 YAM의 팔마다 관절 6개와 gripper 명령 1개씩 담은 1초 궤적을 24 Hz에서 30 Hz로 바꿔 실행한다. 실행한 뒤 다시 관측하며 모델은 최대 40번 호출한다. | 물체 5종 × 목적지 3곳 × 5회. 물체를 놓고 움직임이 가라앉은 뒤 **69/75** 성공, 그중 머스터드 병은 10/15. [Table 5](https://arxiv.org/pdf/2612.44398v1#page=25) · [§8.2.2](https://arxiv.org/pdf/2612.44398v1#page=26) |
| 실물 YAM, 머리와 양 손목의 RealSense D405 세 대에서 RGB 입력 | 두 작업대에서 waypoint당 14개 목표값을 24 Hz로 재생하고 100 Hz로 보간한다. | 수건 접기와 따르기 등을 포함한 **56개 task**를 각각 두 번 이내에 완료했다. [§8.3.1](https://arxiv.org/pdf/2612.44398v1#page=26) |
| 실물 Unitree G1, 머리와 양 손목 카메라, 양쪽 BrainCo Revo 2 | 11 Hz의 synchronous control을 쓴다. Inverse kinematics와 손에 맞춘 변환을 거쳐 팔 관절 14개와 손 좌표 12개에 줄 명령을 얻는다. | 달걀 포장과 공 던지기 등을 포함한 **21개 task**를 각각 두 번 이내에 완료했다. [§8.3.2](https://arxiv.org/pdf/2612.44398v1#page=26) · [Appendix E](https://arxiv.org/pdf/2612.44398v1#page=44) |

공통 action 표현에는 양팔을 합쳐 34개, 한쪽 팔마다 17개 자리를 둔다. 미터 단위 위치, 연속적인 6D rotation, gripper가 벌어진 정도, 손가락 제어값 7개가 들어간다. Mask로 각 장치에서 쓸 수 있는 항목을 고른다. G1에 장착한 손 하나는 기구학적으로 자유도가 11개지만 직접 움직일 수 있는 좌표는 6개다. 팔과 손을 뺀 나머지 몸의 관절은 앉거나 선 상태로 고정했다. Controller가 실행 전에 역기구학의 수렴 여부, 관절 범위, 속도, 자기 충돌을 검사한다. 두 종류의 실물 로봇 모두 사람이 stage prompt를 주되 실행 중에 원격 조작을 하거나 waypoint를 주거나 동작을 고쳐 주지는 않았다. 따라서 77이라는 수는 재시도 기회를 포함해 완료한 task의 가짓수다. [Table 8](https://arxiv.org/pdf/2612.44398v1#page=34) · [§8.3](https://arxiv.org/pdf/2612.44398v1#page=26)

## 추가 분석

로봇 명령이 빠진 녹화분도 영상 예측에 활용하고 나중에 작은 head로 얼마나 정확히 명령을 읽을 수 있는지 따로 측정하는 설계를 Mochi 2에서 가져올 수 있다.

**한계(필자의 판단).** 망치 예시에서는 물체의 이름과 손잡이를 잡는 방향이 함께 바뀌므로 어느 정보 덕에 들어 올릴 수 있었는지 구분하기 어렵다. [Figure 22](https://arxiv.org/pdf/2612.44398v1#page=25)

**확인 제안.** 같은 시작 배치에서 controller와 실행 시간을 고정하고 물체 이름과 잡는 방법을 독립적으로 바꾼 뒤, 대상을 맞게 골랐는지, 안정적으로 잡았는지, 끝까지 들어 올렸는지를 각각 채점해 보자.

### 관련 논문

- [Fast-WAM에서 같은 수의 action label을 어떤 장면에 배분했는지에 따라 달라진 결과](/paper/p/2612.30659/)
- [Raiden이 같은 시작 배치로 simulation과 실물 YAM의 접촉을 대조한 방법](/paper/p/2612.36361/)
- [WorldRUA가 물체를 끼우기 전에 카메라로 다시 확인할지 결정하는 기준](/paper/p/2612.38306/)
