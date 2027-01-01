---
layout: paper-brief
nav_exclude: true
section: paper
title: "Ora: Real-Time, Long-Context Robot Intelligence"
description: "How Ora corrects a block placement while two YAM arms move at 30 Hz, and why faster task success in simulation came with fewer explicit stops."
paper_id: "arxiv:2612.49210"
permalink: /paper/p/2612.49210/
comment_id: "paper-2612.49210"
date: 2027-01-01
published_on: 2026-12-30
language: en
comments: true
authors: ["Haoru Xue", "Tonghe Zhang", "Douglas Chen", "Wenli Xiao", "Chaoyi Pan", "Ziqi Pang", "Toru Lin", "Sumedh Sontakke", "Max Fu", "Ken Goldberg", "Pieter Abbeel", "Rocky Duan", "Peter Chen", "Max Simchowitz", "Shankar Sastry", "Guanya Shi"]
affiliations: ["UC Berkeley", "Carnegie Mellon University", "Amazon FAR"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.49210v1"
aliases: ["Ora", "Realtime Omni Action Model", "ROMA", "Qwen3.5-9B", "Agentic DAgger", "Dr. GRPO", "Finite Scalar Quantization", "DFlash2", "YAM", "ABC", "RoboDojo-RC", "Ember-0"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.49210v1"
  - label: "Project and demonstrations"
    url: "https://ora-omni.github.io/"
  - label: "Inference code"
    url: "https://github.com/amazon-far/Ora"
  - label: "Ora BF16 weights"
    url: "https://huggingface.co/Amazon-FAR/Ora-BF16"
summary: "Ora decides with its first output token whether to rethink a placement, move both arms or stop. In ABC simulation, reinforcement learning raised success from 45.3% to 72.6% in BF16, while separate FP8 traces show why a successful robot might keep waiting."
summary_ko: "Ora는 첫 출력 token으로 블록 위치를 다시 판단할지, 양팔을 움직일지, 작업을 끝낼지 정한다. ABC simulation에서 강화학습 후 BF16 success rate는 45.3%에서 72.6%로 올랐고, 별도의 FP8 실행 기록은 성공한 로봇이 왜 계속 기다리는지 보여 준다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.dexterous-manipulation, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model, goal.control-responsiveness, goal.inference-acceleration, goal.generalization]
featured_tags: [family.vla, agent.episodic-memory, execution.action-chunking, learning.online-rl, armcount.bimanual]
conditions:
  - label: "Ora · Qwen3.5-9B · one episode with reasoning, five FSQ codes per five frames at 30 Hz and a stop token"
    source: "§§5.1–5.5, Figs. 8–9, Eqs. 5.1–5.8, Table 6, PDF pp. 19–23, 47"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.vlm, family.action-model, system.end-to-end-policy, agent.subgoal-planning, agent.replanning, agent.episodic-memory, agent.failure-recovery, mechanism.autoregression, backbone.transformer, acceleration.caching, objective.next-token-prediction, modality.language, armcount.bimanual, eef.parallel-gripper, action.cartesian-delta, action.gripper-command, frame.world-frame, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, cameraview.multi-view, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, cameraview.multi-view, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, use.policy-input, stage.training-and-inference]
  - label: "FSQ codec · 40M bimanual demonstration chunks · fixed after L1 reconstruction training"
    source: "§5.4, Appendices A.3–A.4, Tables 6, 11, PDF pp. 21–22, 42–44, 47, 57"
    tags: [methodrole.proposed-method, backbone.transformer, objective.reconstruction, datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation, armcount.bimanual, action.cartesian-delta, action.gripper-command, frame.world-frame, execution.action-chunking, repro.hyperparameters]
  - label: "Codec ablations · reconstruction on held-out commands and idle-arm drift in 14 simulated replays without a policy"
    source: "Appendix A.5, Table 5 and Fig. 17, PDF pp. 44–46"
    tags: [methodrole.ablation, evalenv.offline-replay, armcount.bimanual, action.cartesian-delta, action.gripper-command, protocol.offline-evaluation, probe.controlled-ablation, metric.pose-error, goal.precision]
  - label: "Supervised mid-training · robot episodes with reflection, steering, video demonstrations and VLM examples"
    source: "§§6.1–6.4, 7.1–7.2, Figs. 10–13 and 15, Table 4, PDF pp. 23–30"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, family.vlm, learning.imitation-learning, learning.supervised-learning, objective.next-token-prediction, trainstage.co-training, adapt.full-fine-tuning, traincoverage.multi-task-training, datasource.robot-demonstrations, datasource.real-world-data, datasource.simulation-data, datasource.synthetic-data, collectionmethod.teleoperation, collectionmethod.human-annotation, resourcerole.training-source, dataunit.episode, dataunit.video-clip, annotation.action-label, annotation.language-instruction, modality.language, agent.failure-recovery, repro.hyperparameters]
  - label: "Agentic DAgger · VLM-supervised simulation data collection on nine ABC tasks · spelling, placement and chess"
    source: "§§3.3, 6.3, Figs. 6 and 14, Appendix B.4, PDF pp. 12–13, 26–27, 48"
    tags: [methodrole.proposed-method, family.vlm, agent.tool-use, agent.failure-recovery, agent.replanning, learning.imitation-learning, datasource.simulation-data, collectionmethod.policy-rollouts, resourcerole.training-source, sim.mujoco, armcount.bimanual, dataunit.episode, annotation.language-instruction, modality.language, task.regrasping, task.pick-and-place]
  - label: "Dr. GRPO · terminal verifier reward on 104 MuJoCo tasks · vision encoder frozen for 200 updates"
    source: "§§7.3–7.4, Tables 4 and 10, PDF pp. 28, 30–32, 56"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vla, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, sim.mujoco, armcount.bimanual, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, execution.closed-loop, execution.action-chunking, metric.training-time, repro.hyperparameters]
  - label: "ABC simulation · mid-trained checkpoint before RL · same 29 tasks and fixed seeds"
    source: "§§4.2, 7.3, Table 1, PDF pp. 15–16, 31"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.mujoco, armcount.bimanual, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "ABC simulation · post-RL Ora · 29 YAM tasks × 20 seeds in BF16 and FP8"
    source: "§§4.2, 7.3, Appendix F.1, Tables 1 and 12–15, PDF pp. 15–17, 31, 58–63"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.parallel-gripper, task.grasping, task.regrasping, task.pick-and-place, task.pouring, object.articulated-object, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, agent.episodic-memory, agent.self-verification, execution.action-chunking, execution.closed-loop, exposure.in-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, cameraview.external-camera, cameraview.multi-view, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, cameraview.multi-view, origin.simulated, use.policy-input]
  - label: "ABC Tier 2 references · seven tool-calling agents with paused physics, three RGB-D views and inverse kinematics"
    source: "§4.2, Appendix F.1, Tables 1 and 13–15, PDF pp. 15–17, 58–63"
    tags: [methodrole.baseline, family.vlm, agent.tool-use, evalenv.simulation, sim.mujoco, armcount.bimanual, exposure.zero-shot, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.multi-view, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Tabletop reasoning in simulation · pre-RL checkpoint · 75 tasks × 20 seeds"
    source: "§4.3 and Table 2, PDF p. 17"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, sim.mujoco, armcount.bimanual, scenario.tabletop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Tabletop reasoning in simulation · post-RL Ora · 75 tasks including nine puzzles adapted from RoboDojo"
    source: "§§4.3, 7.3 and Table 2, PDF pp. 17, 30–31"
    tags: [methodrole.proposed-method, family.vla, evalenv.simulation, sim.mujoco, armcount.bimanual, scenario.tabletop, task.pick-and-place, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.in-distribution, metric.success-rate]
  - label: "RoboCurve RoboDojo-RC Tier 1 · physical YAM · 6 tasks × 20 trials · milestone score and time to final score"
    source: "§4.1 and Fig. 7a, PDF p. 14"
    tags: [methodrole.proposed-method, family.vla, system.end-to-end-policy, evalenv.real-robot, bench.robodojo, armcount.bimanual, eef.parallel-gripper, exposure.zero-shot, task.pick-and-place, task.pouring, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score, metric.cycle-time]
  - label: "RoboCurve RoboDojo-RC Tier 1 · GR00T N1.7"
    source: "§4.1 and Fig. 7a, PDF p. 14"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, evalenv.real-robot, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score, metric.cycle-time]
  - label: "RoboCurve RoboDojo-RC Tier 1 · Dream-1 and other reference systems"
    source: "§4.1 and Fig. 7a, PDF p. 14"
    tags: [methodrole.baseline, evalenv.real-robot, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.task-score, metric.cycle-time]
  - label: "XDOF Ember-0 · physical YAM · 16 tasks × 30 attempts · subtask progress and full completion"
    source: "§4.1 and Fig. 7b, PDF pp. 14–15"
    tags: [methodrole.proposed-method, family.vla, system.end-to-end-policy, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, protocol.closed-loop-rollout, exposure.zero-shot, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency, metric.cycle-time]
  - label: "XDOF Ember-0 · Astra 6.3 and other frontier systems using benchmark interfaces"
    source: "§4.1 and Fig. 7b, PDF pp. 14–15"
    tags: [methodrole.baseline, family.vlm, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.cycle-time]
  - label: "Batch-one SGLang profile in simulation · text throughput with and without DFlash2 and separate action latency"
    source: "Fig. 4, §8.2, PDF pp. 11, 32"
    tags: [methodrole.proposed-method, evalenv.simulation, acceleration.caching, acceleration.quantization, acceleration.speculative-decoding, metric.latency, metric.throughput, metric.memory-footprint]
  - label: "General vision-language retention · post-RL Ora · nine benchmarks, 15,923 examples, thinking off"
    source: "§4.4 and Table 3, PDF p. 18"
    tags: [methodrole.proposed-method, family.vlm, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Stock Qwen3.5-9B and mid-trained Ora · matched BF16 vision-language evaluation"
    source: "§4.4 and Table 3, PDF p. 18"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Author release · model weights, inference code and training recipes"
    source: "PDF pp. 1–2, 33–34, project links on the title page"
    tags: [release.open-code, release.open-weights, repro.hyperparameters]
figures:
  - image: "/paper/p/2612.49210/images/spell-agi.png"
    alt:
      en: "Images, text and motor codes from a simulated YAM robot arranging A, G and I on a table."
      ko: "시뮬레이션에서 YAM이 A, G, I를 늘어놓을 때의 카메라 영상과 문장, 동작 코드."
    caption:
      en: "Follow the second row from the first placement of A at 7.5 s to the green decision to grasp it again at 7.6 s. The small blue and orange squares between messages are observations and action tokens."
      ko: "두 번째 줄에서 7.5초에 A를 내려놓은 장면과 7.6초에 다시 잡기로 한 초록색 칸을 따라가 보자. 문장 사이의 작은 파란색과 주황색 칸은 관측과 action token이다."
    locator: "Fig. 2 · PDF p. 8"
    source: "https://arxiv.org/pdf/2612.49210v1#page=8"
  - image: "/paper/p/2612.49210/images/one-stream.png"
    alt:
      en: "Ora keeps earlier reasoning in context and sends five action codes through an FSQ decoder to both arms."
      ko: "앞선 판단을 context에 남기고 동작 코드 다섯 개를 FSQ decoder로 보내 양팔을 제어하는 Ora."
    caption:
      en: "Hatching in panel b marks entries removed from the full-attention cache. In panel c, follow the orange path to see which output actually moves the arms."
      ko: "가운데 사선은 full attention의 cache에서 빠진 항목이다. 아래쪽 주황색 경로를 따라가면 어떤 출력이 실제로 팔을 움직이는지 보인다."
    locator: "Fig. 8 · PDF p. 19"
    source: "https://arxiv.org/pdf/2612.49210v1#page=19"
  - image: "/paper/p/2612.49210/images/supervisor.png"
    alt:
      en: "A supervisor rewinds a simulated spelling attempt so Ora can pivot the tilted A against the table."
      ko: "감독 모델이 시뮬레이션을 되돌리자 Ora가 테이블에 기울어진 A를 대고 바로 세운다."
    caption:
      en: "Compare the side of A visible at the right edge of panels a and c. The purple text enters after a rewind. The bottom row shows two ways to retain that correction in training."
      ko: "첫째 줄과 셋째 줄 오른쪽에서 A의 글자 면을 비교해 보자. 시뮬레이션을 되돌린 다음 보라색 지시가 들어간다. 맨 아래는 그 교정을 학습 자료에 남기는 두 방식이다."
    locator: "Fig. 6 · PDF p. 13"
    source: "https://arxiv.org/pdf/2612.49210v1#page=13"
  - image: "/paper/p/2612.49210/images/physical-benchmarks.png"
    alt:
      en: "Two plots of mean progress against time on physical YAM robots in RoboCurve and Ember-0."
      ko: "실물 YAM의 RoboCurve와 Ember-0에서 소요 시간과 평균 진행도를 비교한 그래프."
    caption:
      en: "The left plot uses a log scale for time to the final milestone score. The right plot counts the full duration of each attempt, including failed attempts and early stops."
      ko: "왼쪽 가로축은 최종 milestone 점수에 도달한 시간을 로그 눈금으로 나타낸다. 오른쪽은 실패와 조기 종료도 포함해 시도마다 걸린 시간을 잰다."
    locator: "Fig. 7 · PDF p. 14"
    source: "https://arxiv.org/pdf/2612.49210v1#page=14"
---

## At a Glance

- **Problem.** An arm can release the right block in the wrong place. The controller needs time to inspect the result and decide whether to try again while the preceding motion is still running.
- **Contribution.** Ora uses one Qwen3.5-9B model to read an episode, describe a correction and control two YAM arms at 30 Hz.
- **Novelty.** The first token chooses a text turn, a five-code action chunk or termination. The model keeps the observations that triggered reasoning in its attention cache.
- **Evidence.** After reinforcement learning, Ora solved 421 of 580 ABC simulation trials in BF16. On physical YAM robots it earned a mean milestone score of 53.5% in 32 seconds on RoboDojo-RC Tier 1.
- **Limitation.** A fast start can leave work unfinished. On the separate Ember-0 benchmark, Ora completed 44.7% of subtasks on average and finished the entire task in 10.8% of attempts.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why pick up A a second time?

At 7.5 seconds the A block is already on the table. The goal in this ABC simulation is to spell AGI in a row. A is the first letter, so its placement also determines where G and I can go. At 7.6 seconds Ora decides to grasp A again to adjust its position. The decision appears in green in Figure 2. The small orange squares that follow carry the motion. What happens between the two? [Spell AGI, Fig. 2](https://arxiv.org/pdf/2612.49210v1#page=8)

Start with the opening view. The model identifies all three letters, giving each bounding box a camera name. The box around A belongs to the scene camera. A pair of coordinates in a wrist image would refer to a different view. Ora can also point to a proposed landing spot in the image. These references give the reader a way to check whether the gripper is headed for the intended block. A separate sequence of tokens specifies how far the arms should move. [§3.2](https://arxiv.org/pdf/2612.49210v1#page=10)

The authors call this design a Realtime Omni Action Model (ROMA). At each decision, the Qwen vision encoder turns images into tokens that share one sequence with the user message and previous outputs. Its standard input also supports 20 absolute state values for the two end effectors and grippers, each quantized into 256 bins and written as three digits. The ABC evaluation specifies RGB views without depth. At deployment resolution the top camera contributes 600 × 450 pixels and each wrist contributes 320 × 240. The authors used 600 × 450 for all three during batched evaluation. [§5.3](https://arxiv.org/pdf/2612.49210v1#page=20) · [Observation encoding](https://arxiv.org/pdf/2612.49210v1#page=42) · [ABC protocol](https://arxiv.org/pdf/2612.49210v1#page=58)

One softmax assigns probability to the first output token. Any of 4,096 action codes starts a movement and already counts as its first code. The model then chooses four more codes from that set. A thinking token opens a text turn, optionally followed by a reply to the user. The third possibility is the task-done token, which tells the deployment software to reset the arms. A reasoning turn ends without sending a motor command, so Ora reads another observation before generating the next action. [Eq. 5.3](https://arxiv.org/pdf/2612.49210v1#page=20) · [Timing](https://arxiv.org/pdf/2612.49210v1#page=11) · [Reset](https://arxiv.org/pdf/2612.49210v1#page=25)

{% assign stream = page.figures[1] %}
{% include paper-figure.html figure=stream lang="en" %}

### What the grippers do while Ora is thinking

Ora makes decisions at 6 Hz while the robot runs at 30 frames per second. While the controller executes five queued frames, Ora has about 166.7 milliseconds to prepare the next five. An observation at frame *t* anchors the targets for frames *t* + 5 through *t* + 9. For example, if frame 100 supplies the image and measured poses for an action turn, commands 105 through 109 all use the poses measured at 100. The second target describes its displacement from that same anchor. Adding it to the first target would introduce a spurious extra move. The next chunk gets a fresh anchor. [Eqs. 5.4–5.5](https://arxiv.org/pdf/2612.49210v1#page=21) · [Delay compensation](https://arxiv.org/pdf/2612.49210v1#page=22)

Each YAM arm has six degrees of freedom and a parallel-jaw gripper. Each row carries three translation offsets in the world frame, six numbers representing the first two columns of a relative rotation matrix in that frame, and one absolute gripper command from 0 to 1, with 0 open. That makes a 5 × 20 array for both arms. A transformer encoder compresses the whole array into five latent vectors. Finite scalar quantization (FSQ) rounds four coordinates per vector to eight levels each, yielding 4,096 choices per vector. At runtime a frozen decoder reads all five codes together and reconstructs all five rows in one pass. A code can affect both arms across multiple frames. [Appendix A.3](https://arxiv.org/pdf/2612.49210v1#page=42) · [Quantizer](https://arxiv.org/pdf/2612.49210v1#page=43) · [Decoder](https://arxiv.org/pdf/2612.49210v1#page=44) · [Table 6](https://arxiv.org/pdf/2612.49210v1#page=47)

Return to the second grasp. After deciding to adjust A, Ora specifies a move back and to the left. The image at 11.4 seconds shows the adjustment. At 21.5 seconds the model plans to align G with A. At 40.9 seconds it judges the pair ready and turns to I. The final view at 57.9 seconds shows all three released in order. Ora checks the word before stopping. For the benchmark, the simulator separately checks that the goal holds through the end of the episode. [Fig. 2](https://arxiv.org/pdf/2612.49210v1#page=8) · [§3.2](https://arxiv.org/pdf/2612.49210v1#page=10) · [Appendix F.1](https://arxiv.org/pdf/2612.49210v1#page=58)

In [SPAR’s physical retry after a letter lands on the rim](/paper/p/2612.22941/), the next view follows completion of a single relative move specified in JSON. Ora overlaps execution and prediction. Another first-token design, [Unified-RUA’s switch between deliberation and a trajectory](/paper/p/2612.16356/), uses a marker followed by parallel queries for curve coefficients. Ora uses its first movement token to encode part of the motion itself.

### Which views survive a minute later?

Eight of the 32 language layers use full attention. They retain the prompt, user interventions, reasoning and the observations that prompted it. The next user turn evicts the previous routine observation and action from this key-value cache. Training masks the same past entries. The other 24 layers use Gated DeltaNet, updating a fixed-size matrix with every token. This gives a compressed history even for steps whose exact entries have gone. A million tokens can pass through a session while the ABC evaluation keeps a resident context of about 131,000. [Fig. 9](https://arxiv.org/pdf/2612.49210v1#page=21) · [Eq. 5.8](https://arxiv.org/pdf/2612.49210v1#page=23) · [Table 10](https://arxiv.org/pdf/2612.49210v1#page=56)

In a simulated drawer search, Ora sees a potato at 7 seconds while looking for boxed food. When the user asks for the potato at 82 seconds, the drawer has been closed for over a minute. Ora names the top drawer on the left, reopens it at 111 seconds and lifts the potato at 120 seconds. The recording demonstrates recall. It leaves open which memory path preserved the decisive observation. [Fig. 3](https://arxiv.org/pdf/2612.49210v1#page=9)

### Who supplied the correction in Spell YAM?

{% assign supervision = page.figures[2] %}
{% include paper-figure.html figure=supervision lang="en" %}

A second simulation reveals how the model learns to revisit a placement. In Spell YAM the gripper tips A over, leaving the printed face on the side. Ora follows its original plan and declares completion. A supervising vision-language model can inspect simulated poses and contacts, wait for a plausible self-correction and restore a saved state if the attempt fails. Here it suggests using the table. Ora lowers the bottom edge of A against the surface and pivots its right wrist until the letter faces up. The supervisor supplies words. Ora generates the recovery motion. [Fig. 6](https://arxiv.org/pdf/2612.49210v1#page=13) · [Supervisor triggers](https://arxiv.org/pdf/2612.49210v1#page=48)

This procedure, Agentic DAgger, produced 5,176 recovery episodes over nine ABC tasks. Of 6,667 corrections, the authors kept 2,068 as user instructions, revised 675 existing reasoning turns and added 3,924 reflections. In ordinary demonstrations, erroneous actions remain visible but receive zero loss. The subsequent reflection and corrected actions supply targets. Mid-training combines 13,500 hours of robot episodes with vision-language examples and updates the entire Qwen backbone, including vision, with next-token cross-entropy on eligible assistant tokens. The codec stays fixed. To discourage simply repeating the previous movement, training also replaces about 10% of action turns with placeholders, masking two to six turns at a time. The next supervised chunk must depend on what the model can see and recall. [Fig. 11](https://arxiv.org/pdf/2612.49210v1#page=25) · [Relabeling](https://arxiv.org/pdf/2612.49210v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.49210v1#page=28) · [Loss](https://arxiv.org/pdf/2612.49210v1#page=29)

Reinforcement learning then freezes vision. Dr. GRPO runs 16 episodes from the same simulated scene with one policy version. The task verifier awards a terminal score between 0 and 1 with partial credit. Subtracting the group mean gives one advantage for every sampled token in the episode. Above-average performance reinforces both the decision to reconsider and the actions that followed it, subject to clipping. The verifier gives no separate grade for an accurate sentence. [§7.3](https://arxiv.org/pdf/2612.49210v1#page=30) · [Update settings](https://arxiv.org/pdf/2612.49210v1#page=56)

## Evidence

### Reaching the goal and declaring completion

ABC assigns a progress score of 0.600 to a three-letter spelling task before either arm moves. An agent can therefore earn considerable partial credit while placing no letters. Binary success requires the target arrangement to survive to the end. Across 20 seeds, BF16 Ora met that requirement in 19 Spell AGI attempts and 17 Spell YAM attempts. The latter count comes from the generalist evaluation, separate from the guided recovery used to collect training data. [Scoring caveat](https://arxiv.org/pdf/2612.49210v1#page=59) · [Table 14](https://arxiv.org/pdf/2612.49210v1#page=62)

| Evaluation | Before RL | After 200 updates | What counted |
| --- | ---: | ---: | --- |
| MuJoCo YAM · ABC · 29 tasks × 20 seeds, BF16 | 45.3% | 72.6% (421/580) | Final binary success, +27.3 percentage points |
| Same simulator · 75 tabletop reasoning tasks × 20 seeds, BF16 | 10.5% (157/1,500) | 36.2% (543/1,500) | Final binary success, +25.7 points |
| Offline · nine vision-language benchmarks, 15,923 examples | 64.2% | 65.5% | Mean accuracy with thinking off, +1.3 points |

Both simulation suites contributed to RL. The ABC tool-calling agents had no task practice, received depth and inverse kinematics tools and could pause physics. Their scores cannot isolate the effect of Ora’s token interface. In the offline test the original Qwen model scored 70.3%, leaving a 4.8-point gap after RL. [Table 1](https://arxiv.org/pdf/2612.49210v1#page=16) · [Table 2](https://arxiv.org/pdf/2612.49210v1#page=17) · [Table 3](https://arxiv.org/pdf/2612.49210v1#page=18)

The authors profiled behavior separately in FP8, where post-RL Ora succeeded in 400 of 580 ABC trials. Of the 251 scenes that both checkpoints solved, the updated policy reached the goal sooner in 245. Median time to first success fell from 25.1 to 18.6 seconds in this paired subset. The often-quoted 25.7 seconds is a mean over all solved FP8 trials after RL. Counting every attempt and ending at simulator success gives a mean of 1.31 minutes. [Matched scenes, §7.3](https://arxiv.org/pdf/2612.49210v1#page=31) · [Timing protocol](https://arxiv.org/pdf/2612.49210v1#page=58)

Across the 580 matched scenes, planning increased from 2.89 to 4.40 turns per 100 action chunks over the common interval before either run first succeeded or ended. Consecutive identical plans fell from 298 to 18. Yet the share of episodes with an explicit stop fell from 62.4% to 3.8%. Before RL, 34.5% of declared stops were premature. The authors argue that once the arrangement is correct, a policy rewarded only for its terminal score can safely hold still until timeout. Calling done early risks losing credit without earning a time bonus. [Behavioral traces](https://arxiv.org/pdf/2612.49210v1#page=31) · [Reward interpretation](https://arxiv.org/pdf/2612.49210v1#page=32)

### Can the next command arrive in time?

On one H200 in batch-one SGLang simulation with FP8, median action latency was 80.5 ms from client request to receipt. DFlash2 proposes text tokens for the model to verify together. It raised text throughput from 192.4 to 774.8 tokens per second. The authors report fitting a short reasoning turn and the following action inside 166.7 ms. User input and model output still take turns, so a new message must wait for an input turn. The action median alone gives no deadline miss rate for that combined sequence. Physical robots used a TensorRT implementation. [Fig. 4](https://arxiv.org/pdf/2612.49210v1#page=11) · [§8.2](https://arxiv.org/pdf/2612.49210v1#page=32) · [§9](https://arxiv.org/pdf/2612.49210v1#page=33)

Decoding quickly also requires spending 60 bits carefully. A small bias on a stationary arm gets reapplied six times a second. The authors trained the codec on 40 million chunks, stretching small motion offsets with a logarithmic transform (μ = 30) before computing L1 reconstruction loss. Compared with an MSE codec trained on the same data without that transform, median idle-arm drift fell from 1.54 to 1.04 mm/s across 14 simulated replays. For moves above 8 cm, median final translation error rose from 9.5 to 13.7 mm. These tests replayed encoded demonstrations without the policy and changed loss and scaling together. [Appendix A.5](https://arxiv.org/pdf/2612.49210v1#page=44) · [Table 5](https://arxiv.org/pdf/2612.49210v1#page=46)

### How much work did the physical robot finish?

{% assign physical = page.figures[3] %}
{% include paper-figure.html figure=physical lang="en" %}

Independent evaluators tested the same generalist on physical bimanual YAM robots without task-specific fine-tuning. The two plots use different clocks. [Fig. 7 and §4.1](https://arxiv.org/pdf/2612.49210v1#page=14) · [Full completion](https://arxiv.org/pdf/2612.49210v1#page=15)

| Physical benchmark | Ora | Comparison |
| --- | --- | --- |
| RoboDojo-RC Tier 1 · 6 tasks × 20 attempts per model | 53.5% mean milestone score, 32 s to final score | Dream-1 reached 59.5% in 1.5 min |
| Ember-0 · 16 tasks × 30 attempts, up to 30 min each | 44.7% mean subtask completion, 3.1 min per attempt | Astra 6.3 reached 77.2% in 16.9 min |
| Ember-0 · same attempts, every subtask required | 10.8% full completion | Astra 6.3 reached 52.7% |

Ora was fastest among 19 systems on the first benchmark. Its milestone score ranged from 96.3% on Stack Bowls to 24.3% on Stand Up Bottles. On Ember-0 the average already reached 41.6% after one minute. The 3.1-minute mean includes failures and early stops. The 0.13-second figure on the same benchmark measures a single prediction. Different interfaces and elapsed times leave open how much either system would complete under the same short deadline.

## Further Analysis

For a robot that may need to regrasp a block, I would keep the observation that triggered the correction and log the first stable placement separately from the stop command.

**Limitation (authors).** Terminal reward leaves the policy little incentive to report completion promptly, even as its movements improve. [§9](https://arxiv.org/pdf/2612.49210v1#page=33)

**Proposed check.** Repeat the same spelling scenes with and without a small bonus for a correct early stop, holding the training budget fixed, and compare premature stops, final success and the delay from first stable placement to declaration.

### Related Papers

- [How BBM distinguishes a cancellation request from the arm’s report that it stopped](/paper/p/2612.36600/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 맞는 블록을 집어도 엉뚱한 곳에 내려놓을 수 있다. 앞선 동작이 끝나기 전에 놓인 자리를 살피고 다시 잡을지 판단해야 제어가 끊기지 않는다.
- **기여.** Ora는 Qwen3.5-9B 하나로 한 episode의 경과를 읽고, 고칠 점을 문장으로 설명하고, YAM 양팔에 30 Hz로 명령을 보낸다.
- **Novelty.** 첫 token에서 문장 생성, 코드 다섯 개로 이루어진 action chunk, 작업 종료 중 하나를 선택한다. 판단을 다시 내릴 때 본 장면은 attention cache에 남긴다.
- **검증.** 강화학습 후 BF16으로 ABC simulation 580회 중 421회에 성공했다. 실물 YAM의 RoboDojo-RC Tier 1에서는 평균 32초에 milestone 점수 53.5%를 얻었다.
- **한계.** 빠르게 진척해도 끝까지 해내기 어려운 일이 있다. 별도의 Ember-0 평가에서 평균 subtask 완료율은 44.7%였고, 과제 전체를 마친 시도는 10.8%였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### A를 내려놓고 왜 바로 다시 잡았을까?

7.5초가 되면 A는 이미 테이블 위에 있다. ABC simulation에서 주어진 목표는 AGI 세 글자를 한 줄로 늘어놓는 것이다. 첫 글자 A를 어디에 놓느냐에 따라 뒤에 올 G와 I의 자리도 달라진다. 7.6초에 Ora는 A를 다시 잡아 위치를 조정하기로 한다. Figure 2에서 이 판단은 초록색 칸에 들어 있다. 실제 동작은 그 뒤에 나오는 작은 주황색 칸들이 맡는다. 그 사이에 어떤 일이 일어날까? [Spell AGI, Fig. 2](https://arxiv.org/pdf/2612.49210v1#page=8)

첫 장면에서 Ora는 세 블록을 찾고 각각의 bounding box에 카메라 이름을 붙인다. A를 두른 사각형은 장면 전체를 찍는 카메라의 좌표다. 손목 카메라 화면에서 같은 좌표를 찾으면 다른 곳을 보게 된다. 블록을 내려놓을 목표 지점도 영상의 점으로 표시할 수 있다. 이 표시를 보면 독자도 모델이 의도한 블록 쪽으로 gripper가 향하는지 확인할 수 있다. 팔을 얼마나 움직일지는 별도로 생성하는 동작 코드가 정한다. [§3.2](https://arxiv.org/pdf/2612.49210v1#page=10)

저자들은 이 구조를 Realtime Omni Action Model(ROMA)이라고 부른다. 판단할 때마다 Qwen의 vision encoder가 최신 영상을 token으로 바꾸면 사용자 지시와 이전 출력이 담긴 하나의 시퀀스에 이어 붙인다. 표준 입력에는 양쪽 end effector와 gripper의 절대 상태값 20개도 넣을 수 있다. 값마다 256개 구간 중 하나를 골라 세 자리 숫자로 쓴다. ABC 평가에서 시각 정보는 depth가 없는 RGB다. 배포용 해상도는 위에서 내려다보는 카메라가 600 × 450, 양쪽 손목 카메라가 각각 320 × 240이다. 여러 환경을 묶어 평가할 때는 세 영상 모두 600 × 450을 썼다. [§5.3](https://arxiv.org/pdf/2612.49210v1#page=20) · [관측 인코딩](https://arxiv.org/pdf/2612.49210v1#page=42) · [ABC 평가 조건](https://arxiv.org/pdf/2612.49210v1#page=58)

하나의 softmax가 첫 출력 token의 확률을 정한다. 동작 코드 4,096개 중 하나가 나오면 그 값이 곧 첫 번째 코드다. 이후 같은 후보군에서 네 개를 더 뽑는다. 생각을 시작하는 token이 나오면 판단을 문장으로 쓰고 필요하면 사용자에게 답한다. 세 번째 선택지는 작업 종료 token이다. 배포 프로그램은 이 신호를 받으면 팔을 초기화한다. 판단을 문장으로 쓴 턴은 동작 명령 없이 끝나므로 Ora는 다음 동작을 생성하기 전에 관측을 한 번 더 읽는다. [식 5.3](https://arxiv.org/pdf/2612.49210v1#page=20) · [실행 순서](https://arxiv.org/pdf/2612.49210v1#page=11) · [팔 초기화](https://arxiv.org/pdf/2612.49210v1#page=25)

{% assign stream = page.figures[1] %}
{% include paper-figure.html figure=stream lang="ko" %}

### Ora가 생각하는 동안 gripper는 어떻게 움직일까?

Ora는 6 Hz로 판단을 내리고 로봇의 제어기는 30 Hz로 동작한다. 제어기가 앞서 받아 둔 다섯 frame을 실행하는 약 166.7 ms 동안 Ora는 다음 다섯 frame을 준비한다. 관측 시점이 *t*이면 목표 명령은 *t* + 5부터 *t* + 9까지다. 예를 들어 100번째 frame의 영상과 실측 pose로 동작을 예측했다면, 105번째부터 109번째까지의 명령은 모두 100번째에 측정한 pose를 기준으로 한다. 두 번째 목표의 변위도 기준점에서부터 잰 값이라 첫 번째 목표에 더하면 그만큼 더 움직이게 된다. 다음 chunk에서는 기준점을 새로 측정한다. [식 5.4–5.5](https://arxiv.org/pdf/2612.49210v1#page=21) · [지연 보상](https://arxiv.org/pdf/2612.49210v1#page=22)

YAM은 각 팔이 6자유도이고 평행하게 열리고 닫히는 gripper를 쓴다. 팔 하나에 대한 한 시점의 명령에는 world frame에서 나타낸 위치 변화 세 값과 상대 회전행렬의 첫 두 열을 나타내는 여섯 값이 들어간다. 나머지 하나는 0에서 1 사이의 gripper 절대 명령으로, 0이면 열린다. 양팔을 다섯 시점에 걸쳐 제어하려면 5 × 20 배열이 필요하다. Transformer encoder가 이 배열 전체를 다섯 개의 잠재벡터로 압축한다. Finite scalar quantization(FSQ)은 벡터마다 네 좌표를 각각 여덟 단계로 반올림해 한 벡터를 4,096개 코드 중 하나로 바꾼다. 실행 시에는 가중치를 고정한 decoder가 코드 다섯 개를 함께 읽고 다섯 행을 한 번에 복원한다. 코드 하나를 바꾸면 여러 시점에 걸쳐 양팔의 동작이 함께 달라질 수 있다. [부록 A.3](https://arxiv.org/pdf/2612.49210v1#page=42) · [Quantizer](https://arxiv.org/pdf/2612.49210v1#page=43) · [Decoder](https://arxiv.org/pdf/2612.49210v1#page=44) · [Table 6](https://arxiv.org/pdf/2612.49210v1#page=47)

두 번째 파지로 돌아가 보자. A를 조정하기로 한 뒤 Ora는 뒤쪽 왼편으로 옮기겠다고 말한다. 11.4초 영상에서 조정한 모습을 볼 수 있다. 21.5초에는 G를 A와 나란히 맞출 계획을 세운다. 40.9초가 되면 두 글자가 함께 놓였다고 판단하고 I로 넘어간다. 57.9초의 마지막 영상에는 세 블록이 순서대로 놓여 있고 gripper는 블록을 놓은 상태다. Ora는 단어를 확인하고 멈춘다. 평가 때는 시뮬레이터가 별도로 목표 상태가 episode 종료 시점까지 유지됐는지 판정한다. [Fig. 2](https://arxiv.org/pdf/2612.49210v1#page=8) · [§3.2](https://arxiv.org/pdf/2612.49210v1#page=10) · [부록 F.1](https://arxiv.org/pdf/2612.49210v1#page=58)

[SPAR가 실물 트레이 테두리에 걸친 글자를 다시 집는 사례](/paper/p/2612.22941/)에서는 JSON으로 지정한 상대 이동 한 번을 마치고 다음 장면을 본다. Ora는 앞선 동작을 실행하면서 다음 동작을 예측한다. [Unified-RUA가 첫 token에서 숙고와 궤적 생성 중 하나를 고르는 방식](/paper/p/2612.16356/)도 비교할 만하다. Unified-RUA는 동작 시작을 표시한 뒤 병렬 query로 곡선 계수를 구한다. Ora는 첫 동작 token 자체에 움직임의 일부가 담긴다.

### 1분 뒤에도 볼 수 있는 장면은 무엇일까?

언어 모델 32개 층 중 여덟 곳에서 full attention을 쓴다. 최초 지시, 도중에 들어온 사용자 개입, 모델이 내린 판단과 그때 본 장면은 남겨 둔다. 단순한 이동 중에 읽은 관측과 동작은 다음 사용자 턴이 들어올 때 key-value cache에서 지운다. 학습에서도 같은 위치를 attention mask로 가린다. 나머지 24개 층은 Gated DeltaNet으로 매 token마다 크기가 고정된 행렬을 갱신한다. 정확한 기록이 사라진 시점도 이 행렬에는 압축된 정보로 남는다. 이렇게 한 세션에서 100만 token을 처리할 수 있다. ABC 평가에서 동시에 유지한 context는 약 13만 1천 token이다. [Fig. 9](https://arxiv.org/pdf/2612.49210v1#page=21) · [식 5.8](https://arxiv.org/pdf/2612.49210v1#page=23) · [Table 10](https://arxiv.org/pdf/2612.49210v1#page=56)

서랍을 뒤지는 시뮬레이션에서 Ora는 상자에 든 식품을 찾던 중 7초에 감자를 본다. 82초에 사용자가 감자를 찾아 달라고 했을 때는 서랍을 닫은 지 1분이 넘은 뒤다. Ora는 왼쪽 맨 위 서랍을 지목하고 111초에 다시 열어 120초에 감자를 꺼낸다. 과거 장면을 기억해 활용한 사례다. 어느 기억 경로에 결정적인 정보가 남아 있었는지는 이 기록만으로 알기 어렵다. [Fig. 3](https://arxiv.org/pdf/2612.49210v1#page=9)

### Spell YAM에서 교정을 제안한 주체는 누구였을까?

{% assign supervision = page.figures[2] %}
{% include paper-figure.html figure=supervision lang="ko" %}

또 다른 시뮬레이션은 모델이 배치를 다시 검토하는 행동을 어떻게 배우는지 보여 준다. Spell YAM에서 gripper가 A를 기울여 글자가 옆을 향한다. Ora는 원래 계획대로 놓고 완료를 선언한다. 이때 감독을 맡은 vision-language model(VLM)은 시뮬레이터의 물체 pose와 접촉 정보를 확인할 수 있다. 스스로 고칠 가능성이 있으면 기다리고, 실패하면 저장해 둔 상태로 되돌린다. 여기서는 테이블을 이용하라고 지시했다. Ora는 A의 아래쪽 모서리를 테이블에 대고 오른쪽 손목을 돌려 글자가 위로 향하게 한다. 감독 모델은 말로 조언하고 복구 동작은 Ora가 생성한다. [Fig. 6](https://arxiv.org/pdf/2612.49210v1#page=13) · [감독 모델 호출 조건](https://arxiv.org/pdf/2612.49210v1#page=48)

저자들은 이 절차를 Agentic DAgger라고 부른다. ABC 아홉 과제에서 복구를 담은 episode 5,176개를 수집했다. 교정 6,667건 중 2,068건은 사용자 지시로 남겼고, 675건은 기존 판단을 고치는 데 썼으며, 3,924건은 모델이 스스로 오류를 돌아보는 턴으로 추가했다. 일반 시연에서도 잘못된 동작을 context에 남기되 그 위치의 loss는 0으로 둔다. 뒤이어 실수를 설명하고 수정하는 문장과 동작이 학습 target이 된다. 중간 학습에는 로봇 episode 13,500시간과 시각·언어 예시를 섞는다. 감독 대상으로 남긴 모델 출력에 next-token cross-entropy를 적용해 vision encoder를 포함한 Qwen 전체를 갱신한다. 동작 codec은 고정한다. 이전 동작을 그대로 따라 하는 습관도 막아야 한다. 학습할 때만 동작 턴의 약 10%를 두 턴에서 여섯 턴씩 연속으로 가린다. 그러면 가려진 구간 다음의 동작은 관측과 기억에 의존해 예측해야 한다. [Fig. 11](https://arxiv.org/pdf/2612.49210v1#page=25) · [교정 재구성](https://arxiv.org/pdf/2612.49210v1#page=27) · [Table 4](https://arxiv.org/pdf/2612.49210v1#page=28) · [학습 목표](https://arxiv.org/pdf/2612.49210v1#page=29)

이어지는 강화학습에서는 vision encoder를 고정한다. Dr. GRPO는 같은 시뮬레이션 장면과 같은 policy 버전에서 episode 16개를 실행한다. 과제별 verifier가 부분 점수를 허용해 종료 시점에 0에서 1 사이의 보상을 준다. 여기서 그룹 평균을 뺀 값이 그 episode에서 샘플링한 모든 token에 공통으로 주어지는 advantage다. 평균보다 잘했다면 갱신 폭을 clipping하는 범위에서 다시 판단하기로 한 선택과 뒤따른 동작 모두의 확률을 높이는 방향으로 학습한다. 문장의 정확도에는 별도 점수를 주지 않는다. [§7.3](https://arxiv.org/pdf/2612.49210v1#page=30) · [학습 설정](https://arxiv.org/pdf/2612.49210v1#page=56)

## 검증 결과

### 목표 달성과 완료 선언 사이에는 어떤 차이가 있을까?

ABC의 알파벳 세 글자 배열 과제는 어느 팔도 움직이기 전부터 진행 점수가 0.600이다. 글자를 하나도 놓지 않고도 상당한 부분 점수를 얻을 수 있다. Binary success는 목표 배치를 끝까지 유지해야 인정한다. BF16 Ora는 각 20개 seed 중 Spell AGI에서 19회, Spell YAM에서 17회 이 조건을 만족했다. 후자는 학습 자료를 수집할 때 감독 모델이 도왔던 사례와 별개로 범용 모델을 평가한 수치다. [진행 점수 해석](https://arxiv.org/pdf/2612.49210v1#page=59) · [Table 14](https://arxiv.org/pdf/2612.49210v1#page=62)

| 평가 조건 | 강화학습 전 | 200회 갱신 후 | 채점 기준 |
| --- | ---: | ---: | --- |
| MuJoCo YAM · ABC · 29과제 × 20개 seed, BF16 | 45.3% | 72.6% (421/580) | 최종 성공률, 27.3%p 상승 |
| 같은 시뮬레이터 · 테이블 위 추론 75과제 × 20개 seed, BF16 | 10.5% (157/1,500) | 36.2% (543/1,500) | 최종 성공률, 25.7%p 상승 |
| 오프라인 · 시각·언어 평가 9종, 15,923개 예시 | 64.2% | 65.5% | 추론 출력을 끈 평균 정확도, 1.3%p 상승 |

두 시뮬레이션 평가에 쓰인 과제는 모두 강화학습에 들어갔다. ABC에서 도구를 호출한 비교군은 해당 환경에서 연습할 기회가 없었고, depth와 inverse kinematics 도구를 받았으며, 추론 중에는 물리 시뮬레이션을 멈출 수 있었다. 이 점수 차이에서 Ora의 token 설계 효과만 분리하기는 어렵다. 오프라인 평가에서 원래 Qwen 모델은 70.3%였다. 강화학습 뒤에도 4.8%p 차이가 남는다. [Table 1](https://arxiv.org/pdf/2612.49210v1#page=16) · [Table 2](https://arxiv.org/pdf/2612.49210v1#page=17) · [Table 3](https://arxiv.org/pdf/2612.49210v1#page=18)

별도로 행동을 분석한 FP8 실행에서 학습 후 Ora는 ABC 580회 중 400회 성공했다. 두 checkpoint가 모두 성공한 251개 장면 중 245개에서 강화학습을 거친 policy가 먼저 목표에 도달했다. 이 공통 성공 집합에서 최초 성공까지 걸린 시간의 중앙값은 25.1초에서 18.6초로 줄었다. 논문에서 강조하는 25.7초는 강화학습 후 FP8이 성공한 시도 전체의 평균이다. 실패까지 모든 시도를 포함하고 시뮬레이터가 성공을 확인하는 즉시 끝내는 조건에서는 평균 1.31분이었다. [같은 장면의 실행 비교, §7.3](https://arxiv.org/pdf/2612.49210v1#page=31) · [시간 측정 조건](https://arxiv.org/pdf/2612.49210v1#page=58)

580개 장면마다 두 실행 중 한쪽이 먼저 성공하거나 끝날 때까지의 공통 구간을 비교했다. Action chunk 100개당 계획을 세운 턴은 2.89회에서 4.40회로 늘었다. 같은 계획을 연달아 되풀이한 횟수는 298회에서 18회로 줄었다. 그런데 명시적으로 종료를 선언한 episode 비율은 62.4%에서 3.8%로 내려갔다. 강화학습 전에는 종료 선언의 34.5%가 성급한 판단이었다. 저자들은 목표 배치를 완성한 뒤 제한 시간까지 가만히 버티는 편이 최종 점수를 지키기에 유리하다고 해석한다. 일찍 끝내도 시간 보너스가 없고, 종료를 잘못 선언하면 점수를 잃을 수 있기 때문이다. [행동 분석](https://arxiv.org/pdf/2612.49210v1#page=31) · [보상에 대한 해석](https://arxiv.org/pdf/2612.49210v1#page=32)

### 다음 명령이 제때 도착할까?

H200 한 장에서 SGLang을 batch size 1, FP8로 실행한 시뮬레이션에서는 클라이언트 요청부터 동작 수신까지 지연 중앙값이 80.5 ms였다. DFlash2는 여러 텍스트 token을 미리 제안해 모델이 함께 검증하게 한다. 이를 켜자 텍스트 생성 속도가 초당 192.4 token에서 774.8 token으로 올랐다. 저자들은 짧은 판단 문장과 후속 동작 생성을 166.7 ms 안에 끝냈다고 보고한다. 사용자 입력과 모델 출력이 교대로 오가므로 도중에 도착한 메시지는 다음 입력 차례를 기다려야 한다. 동작 지연의 중앙값만으로는 두 과정을 합쳤을 때 마감 시간을 놓친 비율을 알 수 없다. 실물 로봇은 TensorRT 구현을 사용했다. [Fig. 4](https://arxiv.org/pdf/2612.49210v1#page=11) · [§8.2](https://arxiv.org/pdf/2612.49210v1#page=32) · [§9](https://arxiv.org/pdf/2612.49210v1#page=33)

빠르게 복원하려면 60 bit를 어디에 쓸지도 중요하다. 정지한 팔에 작은 편향이 생기면 초당 여섯 번씩 다시 적용된다. 저자들은 4천만 개 chunk에서 작은 움직임을 로그 변환(μ = 30)으로 확대한 공간에 L1 복원 loss를 적용해 codec을 학습했다. 같은 데이터로 변환 없이 MSE를 쓴 경우와 비교하면 시뮬레이션 재생 14회에서 정지한 팔이 밀리는 속도의 중앙값은 1.54에서 1.04 mm/s로 줄었다. 반면 8 cm를 넘는 이동에서는 마지막 시점 위치 오차의 중앙값이 9.5에서 13.7 mm로 커졌다. 이 실험은 policy 없이 시연 명령을 압축·복원해 재생했고, 두 조건에서 loss와 변환 방식을 함께 바꿨다. [부록 A.5](https://arxiv.org/pdf/2612.49210v1#page=44) · [Table 5](https://arxiv.org/pdf/2612.49210v1#page=46)

### 실물 로봇은 어디까지 끝냈을까?

{% assign physical = page.figures[3] %}
{% include paper-figure.html figure=physical lang="ko" %}

독립 평가팀이 실물 YAM 양팔에서 과제별 추가 학습 없이 같은 범용 모델을 시험했다. 두 그래프에서 시간을 재는 기준이 다르다. [Fig. 7과 §4.1](https://arxiv.org/pdf/2612.49210v1#page=14) · [완전 성공률](https://arxiv.org/pdf/2612.49210v1#page=15)

| 실물 평가 | Ora | 비교군 |
| --- | --- | --- |
| RoboDojo-RC Tier 1 · 모델당 6과제 × 20회 | 평균 milestone 점수 53.5%, 최종 점수까지 32초 | Dream-1은 1.5분에 59.5% |
| Ember-0 · 16과제 × 30회, 시도당 최대 30분 | 평균 subtask 완료율 44.7%, 시도당 3.1분 | Astra 6.3은 16.9분에 77.2% |
| Ember-0 · 같은 시도에서 모든 단계 완료 요구 | 완전 성공률 10.8% | Astra 6.3은 52.7% |

첫 평가에서 Ora는 19개 시스템 중 가장 빨랐다. Milestone 점수는 Stack Bowls에서 96.3%, Stand Up Bottles에서 24.3%로 벌어졌다. Ember-0에서는 첫 1분 만에 평균 41.6%를 달성했다. 평균 3.1분에는 실패와 조기 종료가 포함된다. 같은 평가에서 보고한 0.13초는 한 번의 예측에 걸린 시간이다. 시스템마다 제어 인터페이스와 경과 시간이 달라 똑같이 짧은 시간을 주면 각각 어디까지 끝낼 수 있을지는 아직 열려 있다.

## 추가 분석

블록을 다시 잡아야 하는 로봇이라면, 필자는 판단을 수정할 때 본 장면을 남기고 처음 안정적으로 놓인 시각과 종료를 선언한 시각도 나눠 기록하겠다.

**한계(저자).** 종료 시점의 보상만으로는 동작이 개선되더라도 완료 사실을 신속히 알릴 유인이 작다. [§9](https://arxiv.org/pdf/2612.49210v1#page=33)

**확인 제안.** 같은 학습 예산으로 올바른 조기 종료에 작은 보너스를 주는 조건과 주지 않는 조건을 만들고, 동일한 철자 과제 장면에서 성급한 종료 비율, 최종 성공률, 첫 안정 배치부터 완료 선언까지의 지연을 비교해 보자.

### 관련 논문

- [BBM이 취소 요청과 팔이 실제로 멈췄다는 보고를 구분하는 방법](/paper/p/2612.36600/)
