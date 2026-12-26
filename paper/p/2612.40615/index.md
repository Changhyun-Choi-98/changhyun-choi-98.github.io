---
layout: paper-brief
nav_exclude: true
section: paper
title: "NetScribe: Learning to Write Robot Policy Networks from Expert Networks"
description: "NetScribe trains a VLM to write 9,342 robot policy weights per task. Why is RoboDojo Open at 2.3% in one table while fine-grained tasks reach 47.9% in another?"
paper_id: arxiv:2612.40615
permalink: /paper/p/2612.40615/
comment_id: paper-2612.40615
date: '2026-12-25'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Wenzhen Li", "Haojian Huang", "Xiaofang Wu", "Chenxu Zhang", "Yunlong Jia", "Weitao Ma", "Xinjie Zhi", "Peiwen Wu", "Ming Li", "Dongfu Yin"]
affiliations: ["University of Macau", "Qwen Team, Alibaba Group", "The University of Hong Kong", "The Hong Kong University of Science and Technology (GZ)", "Hunan University", "Imperial College London", "University of Southern California", "City University of Hong Kong", "Southern University of Science and Technology", "The Hong Kong University of Science and Technology", "Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)"]
venue: "arXiv preprint (cs.AI, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40615v1
aliases: ["NetScribe", "weight tokens", "writable policy format", "expert network factory"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40615v1
  - label: Project
    url: https://primorlee.github.io/NetScribe/
  - label: Code
    url: https://github.com/primorLee/NetScribe
  - label: Weights
    url: https://huggingface.co/wenqqqq/NetScribe
summary: "NetScribe has a vision-language model write the 9,342 task-specific weights of a small camera-driven policy, which then runs at 60 Hz without calling the model again. In simulation it averaged 18.5% on three splits of fully held-out tasks against 5.5% for a fine-tuned π₀.₅, and its lead over code generators on dynamic and fine-grained tasks was measured with each task’s goal held fixed."
summary_ko: "NetScribe에서는 vision-language model이 작은 영상 기반 policy의 과제별 가중치 9,342개를 직접 써내고, 그 network가 모델을 다시 부르지 않고 60 Hz로 로봇을 제어한다. 시뮬레이션에서 과제를 통째로 제외한 세 split의 평균 성공률은 18.5%로 fine-tuning한 π₀.₅의 5.5%보다 높았고, 코드 생성 방식을 앞선 dynamic·fine-grained 결과는 과제마다 목표를 하나로 고정한 조건에서 측정됐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.method, artifact.policy, artifact.training-recipe, family.vlm, goal.generalization, goal.control-responsiveness]
featured_tags: [family.vlm, unseen.unseen-task, bench.maniskill3, bench.robodojo, metric.simulation-success-rate]
conditions:
  - label: "Writer · Qwen3.5-9B with rank-32 LoRA · next-token loss on 4,890 expert deltas from 163 simulated tasks"
    source: "§3.4, Eq. 3, Appendix B, Table S3"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, action.policy-weights, lineage.vlm, adapt.lora, trainstage.fine-tuning, learning.supervised-learning, objective.next-token-prediction, mechanism.autoregression, inference.deterministic, modality.language, annotation.language-instruction, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasource.simulation-data]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.planner-input, stage.training-and-inference]
  - label: "Written network · shared MLP plus a 9,342-parameter rank-8 delta on frozen DINOv2 features · 16 ms per step"
    source: "§3.2, Eq. 1, Appendix B, Tables S1 and S6"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, lineage.vision-encoder, adapt.frozen-backbone, backbone.mlp, fusion.concatenation, role.controller, system.reactive-policy, execution.closed-loop, inference.single-step, action.cartesian-delta, action.gripper-command, evalenv.simulation, metric.policy-frequency, metric.latency]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Expert network factory · LLM script, DAgger, PPO and joint vision distillation · 182 tasks × 30 variants in four simulators"
    source: "§3.3, Eq. 2, Table 1, Appendix B, Table S4"
    tags: [methodrole.proposed-method, agent.code-generation, action.policy-code, learning.imitation-learning, learning.online-rl, transfer.distillation, collectionmethod.scripted-collection, collectionmethod.policy-rollouts, datasource.simulation-data, bench.maniskill3, bench.meta-world, bench.robodojo, envframework.isaac-lab, armcount.single-arm, armcount.bimanual, scenario.tabletop, object.articulated-object, traincoverage.multi-task-training, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [origin.simulated, origin.privileged, use.policy-input, stage.training-only]
  - label: "Factory stages and removals · 182 library tasks, 64 episodes per expert"
    source: "§4.5, Table 4, Appendix B"
    tags: [methodrole.ablation, probe.controlled-ablation, learning.imitation-learning, learning.online-rl, object.tight-tolerance, object.sustained-contact, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Seen tasks and in-task splits · 146 tasks, held-out paraphrases, out-of-range geometry and 20 unseen YCB objects · 50 episodes × 3 seeds"
    source: "§§4.1–4.2, Table 2, Appendix C, Table S5"
    tags: [methodrole.proposed-method, action.policy-weights, evalenv.simulation, bench.meta-world, bench.maniskill3, bench.robodojo, exposure.seen, exposure.held-out, unseen.unseen-instruction, unseen.unseen-object, split.object-split, armcount.single-arm, armcount.bimanual, scenario.tabletop, task.pick-and-place, task.insertion, task.button-pressing, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.multiple-seeds, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Whole-task holdout · 5 ML45 test, 6 ManiSkill3 and 8 RoboDojo Open tasks · one write per task, anytime success · 18.5% mean of three splits"
    source: "§§4.1–4.2, Table 2, Appendices C–E, Tables S4 and S7"
    tags: [methodrole.proposed-method, action.policy-weights, evalenv.simulation, bench.meta-world, bench.maniskill3, bench.robodojo, exposure.zero-shot, exposure.held-out, unseen.unseen-task, split.task-split, armmodel.franka-panda, armcount.single-arm, armcount.bimanual, task.tool-use, task.insertion, probe.error-analysis, statistics.multiple-seeds, statistics.standard-deviation, statistics.confidence-interval, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Fine-tuned π₀.₅ baseline · 100 two-camera demonstrations per training task from the state-based experts · 5.5% on whole-task holdout"
    source: "§4.2, Table 2, Appendices D and I, Table S6"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, learning.imitation-learning, datasource.simulation-data, collectionmethod.policy-rollouts, execution.action-chunking, dataquality.data-scaling, evalenv.simulation, exposure.zero-shot, unseen.unseen-task, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Instruction-to-weights and retrieval baselines · DISC, T2L and HyperZero regress the same 9,342 coordinates without scene images · MT-Policy and nearest expert"
    source: "§4.1, Table 2, Appendix D"
    tags: [methodrole.baseline, mechanism.regression, mechanism.retrieval, fusion.film, probe.matched-baseline, ablation.data-matched, evalenv.simulation, exposure.zero-shot, unseen.unseen-task, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Code generation and direct control · CaP, AOR and Direct on 39 held-out targets · fixed goal, final-state scoring"
    source: "§4.3, Table 3, Appendix D, Table S6"
    tags: [methodrole.baseline, system.code-as-policy, agent.code-generation, action.policy-code, trainstage.training-free, execution.open-loop, ablation.oracle-state, object.tight-tolerance, object.sustained-contact, evalenv.simulation, exposure.zero-shot, unseen.unseen-task, unseen.unseen-object, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.latency, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.simulated, use.planner-input, stage.inference-only]
      - [origin.simulated, origin.privileged, use.planner-input, stage.inference-only]
  - label: "NetScribe on the same 39 targets · fixed goal, final-state scoring · 41.8% static, 44.5% dynamic, 47.9% fine-grained"
    source: "§4.3, Table 3, Appendix D"
    tags: [methodrole.proposed-method, action.policy-weights, execution.closed-loop, object.tight-tolerance, object.sustained-contact, evalenv.simulation, exposure.zero-shot, unseen.unseen-task, unseen.unseen-object, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Failure-driven revision · five held-out ManiSkill3 skills and 11 miscalibrated Meta-World pairs · one failed episode per revision"
    source: "§3.5, §4.6, Appendix G"
    tags: [methodrole.proposed-method, action.policy-weights, agent.failure-recovery, mechanism.iterative-refinement, trainstage.test-time-adaptation, robust.calibration-drift, robust.recovery-trial, bench.maniskill3, bench.meta-world, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input, stage.training-and-inference]
  - label: "AOR on the same failures · program rewritten for three rounds · 12.0% to 27.9%"
    source: "§4.6, Appendix G"
    tags: [methodrole.baseline, system.code-as-policy, agent.code-generation, agent.failure-recovery, bench.maniskill3, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Few-shot fine-tuning of the delta · held-out ManiSkill3 skills · 5 demonstrations from the written delta against 25 from zero"
    source: "§4.4, Fig. 3b"
    tags: [methodrole.proposed-method, exposure.few-shot, transfer.few-shot-adaptation, trainstage.fine-tuning, bench.maniskill3, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Library scaling · base and writer retrained on random subsets from 341 experts to the full library"
    source: "§4.4, Fig. 3a"
    tags: [methodrole.ablation, dataquality.data-scaling, dataquality.diversity, evalenv.simulation, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Writer ablations on ManiSkill3 · prefix corruption, scene images, regression head, rank, bins and writer size"
    source: "§4.5, Table 5"
    tags: [methodrole.ablation, probe.controlled-ablation, issue.shortcut-learning, bench.maniskill3, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Policy-format study · 45 ManiSkill3 tasks, 64 episodes each · post-hoc compression against joint fitting"
    source: "§4.5, Appendix I"
    tags: [methodrole.ablation, probe.controlled-ablation, execution.action-chunking, bench.maniskill3, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Held-out skill families · toss, turn and press removed in turn, base and writer retrained, one seed each · 24.3% over 16 tasks"
    source: "Appendix I, Table S8"
    tags: [methodrole.proposed-method, action.policy-weights, exposure.zero-shot, unseen.unseen-task, split.task-split, task.button-pressing, bench.maniskill3, bench.meta-world, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Public release checked 2026-12-25 · factory and policy-format code, state-based experts for 177 tasks · writer, vision-based experts and data not yet released"
    source: "Appendix K; GitHub repository at commit 1b7cb93; Hugging Face model page"
    tags: [release.open-code, release.training-code, release.open-weights, access.public-download, repro.hyperparameters]
figures:
  - image: /paper/p/2612.40615/images/netscribe-fig2-overview.png
    alt:
      en: "Left, a factory turns simulated tasks into expert networks whose task deltas supervise a vision-language writer. Right, the trained writer emits weight tokens for an unseen task and the decoded network exchanges actions and observations with the robot."
      ko: "왼쪽은 시뮬레이션 과제에서 expert network를 만들고 그 task delta로 vision-language writer를 학습하는 과정, 오른쪽은 학습된 writer가 새 과제의 weight token을 써내고 그 network가 로봇과 action과 관측을 주고받는 과정."
    caption:
      en: "Start on the right. The writer runs once on two scene images and the instruction. During the episode only the small network above it trades observations for actions. The left half shows where the writer’s training targets come from."
      ko: "오른쪽부터 보면 된다. Writer는 장면 영상 두 장과 지시문으로 한 번만 실행되고, episode 동안에는 그 위의 작은 network만 관측을 받아 action을 낸다. 왼쪽 절반은 writer의 학습 정답이 만들어지는 과정이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40615v1#page=4
  - image: /paper/p/2612.40615/images/netscribe-figs1-held-out-tasks.png
    alt:
      en: "Four simulator frames in time order for each of six held-out tasks: stopping two rolling balls, tossing a ball into a moving bin, returning a rolling ball, pulling a cube with a tool, locking a door and putting a lid on a box."
      ko: "Held-out 과제 여섯 개를 시간 순서의 simulator frame 네 장씩으로 보여준다. 굴러가는 공 두 개 세우기, 움직이는 통에 공 던져 넣기, 굴러오는 공 돌려보내기, 도구로 cube 당기기, 문 잠그기, 상자에 뚜껑 덮기."
    caption:
      en: "Each strip is a successful rollout by an oracle expert fitted to that task, not by a written network. The strip at top left is the two-ball task followed in the text."
      ko: "각 줄은 그 과제에 직접 맞춘 oracle expert가 성공한 실행이며, 써낸 network의 실행이 아니다. 왼쪽 위가 본문에서 따라간 공 두 개 과제다."
    locator: "Fig. S1"
    source: https://arxiv.org/pdf/2612.40615v1#page=18
  - image: /paper/p/2612.40615/images/netscribe-fig3-scaling-fewshot.png
    alt:
      en: "Panel (a) plots average held-out success against library size for NetScribe, DISC, a multi-task policy and nearest-expert retrieval. Panel (b) plots success against the number of demonstrations when fine-tuning from the written delta, the mean delta or zero."
      ko: "(a)는 library 크기에 따른 held-out 평균 성공률을 NetScribe, DISC, multi-task policy, nearest-expert retrieval에 대해 그린 것이고, (b)는 써낸 delta, 평균 delta, 0에서 시작해 fine-tuning할 때 시연 수에 따른 성공률이다."
    caption:
      en: "In (a) the four curves start within about a point of each other at the smallest library and separate as it doubles. In (b) the blue curve at 5 demonstrations is level with the gray curves at 25."
      ko: "(a)에서 네 곡선은 가장 작은 library에서 약 1점 안에 모여 있다가 library가 두 배씩 커지며 벌어진다. (b)에서 시연 5개일 때의 파란 곡선은 시연 25개일 때의 회색 곡선들과 같은 높이다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40615v1#page=8
---

## At a Glance

- **Problem.** A program written before the robot moves cannot watch a ball that is still rolling. A language model asked for every action took 2.4 s per step in this paper’s tests. A learned visual policy reacts in time, but each new task needs demonstrations and training.
- **Contribution.** NetScribe trains a vision-language model (VLM) to write the policy itself. From one instruction and two camera images it emits 9,342 weight values, and the resulting network controls the robot at 60 Hz with no further model calls.
- **Novelty.** The weights are output tokens of the VLM, each taking one of 256 values. The training targets are 4,890 simulated expert networks fitted together, so that each differs from a shared base only by coordinates in one common basis.
- **Evidence.** In simulation, written networks matched their training experts on 146 seen tasks, 93.2% against 93.6%. Averaged over three splits that withhold 19 whole tasks, they reached 18.5%, against 11.4% for the best instruction-to-weights baseline and 5.5% for a fine-tuned π₀.₅.
- **Limitation.** Nothing ran on a physical robot. A network written once cannot follow a goal that changes from episode to episode, which left RoboDojo Open at 2.3%. The 47.9% reported for fine-grained tasks was measured with each task’s goal held fixed.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Two balls roll across a table, and a Franka Panda arm has to stop both inside a marked zone. The authors built this task, StopTwoBalls, and kept it out of all training. The training library does contain StopBall and other tasks that intercept one moving object. Dynamic tasks in the library move objects at 0.3 to 0.8 m/s. At the top of that range a ball travels about 13 mm during one 16 ms control step of a small network, and 1.9 m during the 2.4 s that a step-by-step model needed for one command (my calculation). NetScribe has to produce the small network for this task from a sentence and two pictures, with no demonstration, reward or trial run. [§3.1, p. 3][p3] · [Table S4, p. 16][p16] · [Table S5, p. 17][p17]

### One held-out task, from prompt to controller

**What the writer reads.** The paper calls the VLM that writes the weights the writer. Its prompt has two parts. The instruction names the robot, the action space and the goal. The paper’s example reads: “Franka Panda, end-effector delta pose and gripper. Two balls roll across the table; stop both of them inside the marked zone.” With it come two initial RGB frames from the cameras the finished policy will use, captured before the episode starts. The hyperparameter table allows one to three frames per prompt at 448 pixels. [§3.1, p. 3][p3] · [Appendix C, p. 14][p14] · [Table S3, p. 15][p15]

**What it writes.** The writer is Qwen3.5-9B with rank-32 LoRA adapters on its language model and a frozen vision tower. Its vocabulary has 256 added tokens with their own input embeddings and output head, and while it writes weights only those 256 can be chosen. It decodes greedily and emits exactly 9,342 tokens in a fixed order. That takes 93 s, about 100 tokens per second. [Appendix B, pp. 13–14][p13] · [Table S6, p. 17][p17]

**What a token means.** Each of the 9,342 positions is one coordinate of the task delta, the part of the weights that belongs to a single task. Across the expert library every coordinate was standardized with its own mean and standard deviation, clipped at three standard deviations and cut into 256 uniform bins. A token names a bin, and decoding returns it to a number on that coordinate’s scale. [Appendix B, p. 13][p13]

**Where the numbers go.** The policy is a three-layer MLP. Every layer adds a low-rank, task-specific term to weights shared by all tasks.

`h_l = σ((W_l + A_l B_lᵀ) h_(l−1) + b_l + γ_l)`, starting from `h_0 = z_t`

The base `W_l`, `b_l` and the projections `B_l` are shared by every task and fixed before the writer is trained. The writer supplies only `A_l` and the bias offsets `γ_l`. The paper calls this layout the writable format. [Eq. 1, p. 4][p4] · [Table S1, p. 14][p14]

| Layer | Shared base `W`, `b` | Shared projection `B` | Written `A` | Written `γ` |
| --- | --- | --- | --- | --- |
| 1, 320 → 512 | 164,352 | 320 × 8 = 2,560 | 512 × 8 = 4,096 | 512 |
| 2, 512 → 512 | 262,656 | 512 × 8 = 4,096 | 512 × 8 = 4,096 | 512 |
| 3, 512 → 14 | 7,182 | 512 × 8 = 4,096 | 14 × 8 = 112 | 14 |
| Total | 434,190 | 10,752 | 8,304 | 1,038 |

The last two columns add up to 9,342. The tokens follow this layout layer by layer, with the rows of `A` first and `γ` last. An independent visual policy has about 930,000 task-specific parameters, and the delta is 1.0% of that. [Table S1, p. 14][p14] · [Appendix B, p. 13][p13]

**What the network reads at every step.** Each camera image is resized to 224 × 224 and encoded by a frozen DINOv2 ViT-B/14. Per camera, the class token and a 2 × 2 average-pooled grid of patch features are kept. The features of all cameras are concatenated and reduced to 256 dimensions by a PCA fitted once on 20,000 training frames. Joint positions, joint velocities and gripper state are zero-padded to 64 dimensions. Together these 320 numbers form the input `z_t`. The 14 outputs fit RoboDojo’s two arms, with six motion dimensions and a gripper each, and a single arm such as the Panda uses a prefix of them. The MLP takes 0.2 ms. With the encoder, one control step takes 16 ms, roughly 60 Hz. [Appendix B, p. 13][p13]

The written MLP receives no language at run time, so everything the sentence said about two balls and a marked zone has to be carried by the 9,342 numbers. The writer is not called again during the episode. At each step the network reads new images and joint values and outputs the next command. [§3.4, p. 6][p6] · [Appendix E, p. 17][p17]

**How an attempt is scored.** In the main results each task gets 50 episodes from initial configurations not seen in training, repeated for three training seeds. An episode counts as a success as soon as the task’s success condition holds. Partial progress earns nothing. [Protocol, p. 7][p7] · [Appendix E, pp. 16–17][p16]

The paper gives the two-ball task’s own result once, in the revision experiment described below, which judges success on the final state. Its first written network reached 68.7% there, high enough that the task was left out of that experiment. Across all 19 held-out tasks, the written delta had a mean cosine similarity of 0.71 with a delta fitted afterwards on each task’s own data. The delta of the nearest training expert had 0.38. [§4.6, p. 9][p9] · [Appendix F, p. 17][p17]

{% assign heldout = page.figures[1] %}{% include paper-figure.html figure=heldout lang="en" %}

### Where a 9,342-number target comes from

The writer learns by imitating weights, so it needs working networks that are already expressed in the writable format. The authors produce them in simulation with a four-stage factory. [§3.3, pp. 4–5][p4] · [Appendix B, p. 14][p14]

1. **Script.** A frontier LLM, Claude Opus, reads the environment code, the instruction and the success condition and writes a controller that uses privileged simulator state. Each version is rolled out 24 times. The LLM then sees the success rate and the state traces of the failures, for up to five rounds.
2. **State-based policy.** DAgger copies the script into a four-layer MLP with 1,024 units per layer. The network acts, the script labels the states it visits, and training repeats for up to 14 rounds.
3. **Reinforcement learning.** PPO improves that network in 2,048 parallel environments for up to 4 × 10⁷ steps. For the first 20 iterations the actor is frozen and only the critic is fitted, so that early updates do not wreck the copied behavior. A state-based expert is kept if it succeeds in at least 90% of 64 episodes.
4. **Vision-based expert in the writable format.** The base, the projections and the deltas of all tasks are optimized together to reproduce the state-based experts’ actions from frozen visual features. In two further rounds the visual policies act and the state-based experts relabel the visited states. A vision-based expert is kept at 80% or more over 64 episodes.

Each task has 30 variants that differ in object shape, size, mass, friction and goal geometry, and the state-based expert of the first variant is fine-tuned to produce the other 29. The library covers 182 tasks: 73 in ManiSkill3, of which 55 were built for this work, 50 in Meta-World, 42 bimanual tasks in RoboDojo and 17 in Isaac Lab. That makes 5,460 state-based and 5,460 vision-based experts. Removing the 19 held-out tasks leaves 163 tasks and 4,890 vision-based experts as the writer’s labels. [Table 1, p. 5][p5] · [Appendix C, p. 14][p14]

Stage 4 is what makes the weights writable. Two policies trained separately can behave alike with unrelated weights, because their hidden units are ordered differently. The authors tested the shortcut of training policies independently and compressing each into the low-rank format afterwards. In a standalone experiment on 45 ManiSkill3 tasks that predicts four-step action chunks, with 64 episodes per task, compression at rank 8 gave 31.4% success, below the 41.2% of the shared base with no delta at all. Fitting jointly gave 81.0%, and 86.9% after two relabeling rounds. An unconstrained policy per task reached 97.7%, so the shared format cost about 11 points there (my calculation). [§3.2, p. 4][p4] · [§4.5, p. 9][p9] · [Appendix I, p. 18][p18]

### How the writer is trained, and the shortcut it had to be kept from

Training is supervised next-token prediction. Each example pairs the 9,342 tokens of one expert with one of that task’s 12 training paraphrases and the initial images of that expert’s variant, about 10,400 tokens in total. Given the prompt and the preceding weight tokens, the writer is trained with cross-entropy on the next token. Three epochs over all pairs came to 5,500 updates at batch size 32 and took 31 hours. No simulator, reward or reinforcement learning is used at this stage. [§3.4, pp. 5–6][p5] · [Appendix B, p. 14][p14]

Plain teacher forcing failed in a specific way. Related tasks share long weight-token prefixes. With the true earlier tokens always supplied, the writer learned to continue the prefix and to ignore the prompt. The training loss approached zero. At test time there is no true prefix, and the written networks succeeded in 31.5% of episodes on seen ManiSkill3 tasks, against 93.9% for the full method. The fix has two parts. Each earlier token is replaced by a uniformly random bin with probability 0.3. The loss on the first 64 positions is weighted four times as heavily, declining linearly to 1 at position 512. [§3.4, p. 5][p5] · [Table 5, p. 9][p9] · [Table S3, p. 15][p15]

### When the first network fails

The same interface accepts a failed attempt as extra input. The writer receives the instruction, the initial images, the 9,342 tokens it wrote and a record of the failure. The record holds eight evenly spaced key frames from one camera, the executed actions subsampled to 32 steps with two decimals, and the outcome, which is either a timeout or the clause of the success condition that failed. The writer then emits all 9,342 tokens again. [§3.5, p. 6][p6] · [Appendix G, p. 17][p17]

Training pairs for revision come from breaking experts on purpose. Gaussian noise is added to an expert’s delta, or 5–30% of its tokens are replaced with another task’s, or the simulated arm executes `g·a + c` in place of the commanded action `a`, with gain `g` between 0.6 and 1.5 and offset `c` up to 10% of the action range. A broken network that fails is rolled out once, and its failure record is paired with the original expert as the target. This yields 19,000 pairs for one more epoch of training, and a single model performs both the first write and the revision. [Appendix G, p. 17][p17]

The miscalibrated arm shows what a revision changes. On 11 pairs of a Meta-World training task and a miscalibration, the first written network succeeded 4.3% of the time. One revision from one failed episode raised that to 45.0%, and a delta fitted with the true `g` and `c` reached 49.4%. The revision changed 3.1% of the tokens. Of those, 38% were in the output layer, which holds 1.3% of the delta. Estimating `g` and `c` by least squares from the same episode and inverting the map gave 38.7%. [§4.6, p. 9][p9] · [Appendix G, pp. 17–18][p18]

## Evidence

Every number below comes from simulation. All policies and learned baselines observe two RGB cameras and proprioception, and the learned baselines were trained on the same 163 tasks. Unless noted, a rate is the mean over 50 episodes per task and three training seeds. [§4.1, p. 6][p6] · [Protocol and baselines, p. 7][p7] · [Appendix D, p. 15][p15]

### What is new at test time, split by split

On the 146 training tasks that belong to the three evaluation benchmarks, written networks reached 93.2% and the experts they were trained to reproduce reached 93.6%, each an unweighted mean of the three benchmarks. A language-conditioned multi-task policy on the same visual features trailed the written networks by 11.5 points. π₀.₅, fine-tuned on 100 two-camera demonstrations per training task, reached 55.0%. Held-out paraphrases cost the written networks 1.7 points. Object scales, goal distances, tolerances and object speeds outside the library’s ranges cost 6.5 points on the 67 ManiSkill3 tasks. [§4.2, p. 7][p7] · [Table 2, p. 6][p6] · [Table S5, p. 17][p17]

In the first held-out split below, the task was trained and only the object is new. In the other three, the whole task was withheld from both the shared base and the writer.

| Held-out split, with episodes per method | Base with a zero delta | Fine-tuned π₀.₅ | DISC | NetScribe | Expert fitted on the test task |
| --- | --- | --- | --- | --- | --- |
| Objects. 20 unseen YCB objects in a trained picking task (3,000) | 21.5 | 54.9 | 56.9 | **61.4** | 92.5 |
| ML45 test. 5 Meta-World tasks (750) | 9.6 | 8.7 | 16.7 | **27.3** | 84.0 |
| Skills. 6 ManiSkill3 tasks (900) | 1.0 | 5.8 | 13.4 | **25.9** | 85.3 |
| Open. 8 RoboDojo tasks with new objects and goal each episode (1,200) | 0.4 | 1.9 | **4.2** | 2.3 | 71.3 with one fixed draw per task |
| Mean of the four splits | 8.1 | 17.8 | 22.8 | **29.2** | 83.3 |
| Mean of the three whole-task splits | 3.7 (my calculation) | 5.5 | 11.4 | **18.5** | 80.2 (my calculation) |

Values are success rates in percent. DISC is the strongest of three hypernetwork baselines. They regress the same 9,342 coordinates from an instruction embedding and never see the scene images. [Table 2, p. 6][p6] · [Appendix D, p. 15][p15]

The headline average of 29.2% leans on the easiest split. Unseen objects supply 61.4 of the 116.9 points being averaged. There the shared base with a zero delta already succeeds 21.5% of the time, and DISC is 4.5 points behind. The margins over DISC are wider where a whole task is withheld, 10.6 points on ML45 test and 12.5 on Skills (my calculation). [Table 2, p. 6][p6]

The Skills number splits in two. On the three official ManiSkill3 tasks, PokeCube, PullCubeTool and StackPyramid, written networks scored 8.2% and DISC 8.7%. On the three dynamic tasks the authors built as relatives of training tasks, which include the two-ball task, they scored 43.6% against 18.2%. The gain on this split comes from the author-built tasks. [§4.2, p. 7][p7] · [Appendix H, p. 18][p18]

A stricter test removes an entire skill family, retrains the base and the writer, and evaluates on the removed tasks. With toss, turn and press removed in turn, NetScribe averaged 24.3% over the 16 tasks, DISC 16.3% and the fitted experts 93.8%, with one seed per family. Toss, the dynamic family, was lowest at 9.5%. [Appendix I, p. 18][p18] · [Table S8, p. 19][p19]

Across the three seeds of the main table, the standard deviation of the four-split average was 0.5 points for NetScribe and 0.9 for DISC. A paired bootstrap over tasks gives a 95% confidence interval of 2.7 to 10.5 points for the margin between them. Raising π₀.₅ from 100 to 400 demonstrations per task moved its held-out average from 17.8% to 19.1%. [Appendix I, p. 18][p18]

### The same Open tasks under two scoring rules

RoboDojo Open draws new objects and a new goal for every episode and states the goal in that episode’s instruction, for example the larger number or the tool matching the picture. NetScribe wrote one network per task from the first episode’s instruction and images and used it for all 50 episodes. The hypernetworks and nearest-expert retrieval were queried again with each episode’s instruction. Written networks succeeded in 28 of 1,200 episodes. [Protocol, p. 7][p7] · [Appendix D, p. 15][p15] · [Appendix E, p. 17][p17]

Of the 1,172 failed Open episodes, 98.6% acted on the wrong object or goal. In the 36 episodes whose draw happened to match the first one, the network succeeded 20 times, or 56% (my calculation). In the other 1,164 it succeeded 8 times. [Table S7, p. 19][p19] · [Appendix E, p. 17][p17]

The comparison with code generation uses a different rule, and the table caption says so. Each task keeps one goal. On Open that is the first episode’s objects and goal, run from 50 new initial configurations. Success is judged on the final state. The 39 targets are the 20 unseen objects and the 19 held-out tasks, sorted into 27 static, 4 dynamic and 8 fine-grained. NetScribe is still queried once per task. [Table 3, p. 7][p7] · [Appendix D, p. 16][p16]

| Method | Static, 27 targets | Dynamic, 4 | Fine-grained, 8 | All 39 |
| --- | --- | --- | --- | --- |
| Code as Policies with privileged object poses | 81.6 | 8.2 | 11.3 | 59.7 |
| Code as Policies from images, Qwen3.5-9B | 30.9 | 1.8 | 2.3 | 22.0 |
| Code as Policies from images, Claude Opus | 48.6 | 4.3 | 5.1 | 35.1 |
| AOR from images, program rewritten for up to 20 trials | **58.2** | 11.5 | 17.6 | **45.1** |
| Direct from images, GPT-6 Astra commands every step | 35.5 | 3.0 | 3.0 | 25.5 |
| NetScribe from images, one write per task | 41.8 | **44.5** | **47.9** | 43.3 |

Bold marks the best image-only result in each column. Code as Policies and AOR use Claude Opus unless the row says otherwise, and each code generator is averaged over three independent generations. Their motion primitives run at 20 Hz with no image feedback between primitives. The written network acts every 16 ms after a 93 s write. [Table 3, p. 7][p7] · [§4.3, p. 8][p8] · [Table S6, p. 17][p17]

Seven of the eight fine-grained targets are tasks from the Open split that scored 2.3% one table earlier, and the eighth is StackPyramid. Even if StackPyramid had succeeded every time, the seven Open tasks would need to average at least 40.5% to produce 47.9% (my calculation). Under the first rule those seven tasks can hold at most 28 successes in 1,050 episodes, or 2.7% (my calculation). The writer and its single query per task are the same in both tables. What changed is that the goal stays the one the writer saw and that success is read at the end of the episode. The paper gives no per-task results for Table 3, so this bound is as far as the comparison can be taken. [§4.1, p. 6][p6] · [Table S4, p. 16][p16]

The paper sums up the dynamic and fine-grained columns as leads of 33.0 and 30.3 points over the best image-only code generator. Those leads support a narrower claim than a benchmark win. With the goal known when the weights are written, a network that re-reads the cameras every 16 ms did much better than primitives running without image feedback, on moving objects and on tasks with sub-centimeter tolerance or sustained contact. The leads do not show that written networks solve RoboDojo Open as the benchmark runs it. Three of the four dynamic targets are the author-built ManiSkill3 tasks. Over all 39 targets AOR was ahead, 45.1% to 43.3%, after up to 20 rewrites on the test task, and code led on the 27 static targets. [§4.3, p. 8][p8]

The baselines are also particular configurations. [Code as Policies in its original form can write a loop that queries object positions again on every pass](/paper/p/2209.07753/) and acts on the new reading. Here, following the CaP-X settings, the program obtains 3D positions from open-vocabulary detection, segmentation and triangulation over two calibrated cameras and calls generic primitives such as `move_to_pos`, `rotate_by_quat` and `set_vel`. The authors attribute the low dynamic scores to scripts that plan toward object states that are already stale. [§4.3, p. 8][p8] · [Appendix D, p. 16][p16]

Direct comes from [an evaluation in which a frozen GPT-6 Astra chose gripper targets for both arms and completed 472 of 2,100 episodes on RoboDojo’s 42 simulated tasks](/paper/p/2609.24170/). In this paper the same model is asked for an end-effector command at every step. At 2.4 s per command it reached 35.5% on static targets and 3.0% on both the dynamic and the fine-grained ones. [Table 3, p. 7][p7] · [Table S6, p. 17][p17]

### What the factory and the writer each needed

Table 4 gives success rates (%) over the library’s tasks after each factory stage, and for the final expert when the script is left out. Each expert is scored on 64 episodes from its training distribution.

| Factory stage or removal | Static, 112 tasks | Dynamic, 38 | Fine-grained, 32 | All 182 |
| --- | --- | --- | --- | --- |
| LLM-written script | 70.5 | 37.0 | 28.4 | 56.1 |
| After DAgger into a state-based network | 68.9 | 38.6 | 27.1 | 55.2 |
| After PPO | 98.4 | 95.6 | 93.1 | 96.9 |
| Vision-based expert in the writable format | 95.7 | 91.2 | 88.7 | 93.5 |
| Final expert without the script, PPO from scratch | 81.2 | 36.4 | 19.8 | 61.1 |

The script alone averaged 56.1% success, and copying it into a network did not improve it. PPO did, and it needed the script as a starting point on dynamic and fine-grained tasks, where learning from scratch reached 36.4% and 19.8%. [CodeScaff also starts reinforcement learning from an imperfect program, turning an exact-pose program at 21.9% into a teacher at 95.9%](/paper/p/2612.16912/). There a critic decides which program actions the teacher imitates. NetScribe’s factory copies the whole script first and then fits the critic with the actor frozen. The pairing is mine. [Table 4, p. 9][p9] · [Appendix B, p. 14][p14]

Table 5 removes parts of the writer on ManiSkill3. The full method scored 93.9% on seen tasks, 61.4% on unseen objects and 25.9% on unseen skills. Without scene images the figures were 90.2%, 52.5% and 15.0%, and with a regression head in place of tokens 80.4%, 45.0% and 8.4%. The same 9B writer trained from random weights, without pre-training, reached 71.2%, 31.0% and 3.9%, so the VLM’s pre-training mattered most on unseen skills. [Table 5, p. 9][p9]

**Library size.** When the base and the writer were retrained on random subsets, the four-split average rose by about 5 points for each doubling of the library and had not flattened at 5,500 experts. DISC and the multi-task policy gained about 3 points per doubling. At the smallest subset, 341 experts, no method beat the zero-delta base by more than 1 point. Variety mattered more than count: 256 more geometry variants of known skills added 2.1 points, and 32 experts from new skill families added 9.4. [§4.4, p. 8][p8]

{% assign scaling = page.figures[2] %}{% include paper-figure.html figure=scaling lang="en" %}

**A few demonstrations.** On the held-out ManiSkill3 skills, fine-tuning the written delta on 5 demonstrations reached 80.2%. Starting from a zero delta, 25 demonstrations were needed to reach 79.6%. [§4.4, p. 8][p8]

**Revision.** Under the fixed-goal rule, five held-out ManiSkill3 skills started below 50% and averaged 16.3%. One revision from one failed episode raised them to 41.6% and three revisions to 52.9%. AOR, rewriting its program from the same failures, went from 12.0% to 27.9% after three. The largest gains came on two static skills where the first network reached the object but made contact at the wrong point. [§4.6, p. 9][p9] · [Appendix G, p. 17][p17]

**What can be re-run today.** As of December 25, 2026, the public repository describes itself as a partial release with the factory and the policy-format code. Its README summarizes the result as 29.2% zero-shot on unseen tasks; in the paper that figure is the four-split average, which includes the unseen-object split. The model page holds one state-based expert per task for 177 tasks across seven simulation frameworks, where the paper’s library has 182 tasks in four. The writer’s code and weights, the vision-based experts and the data are listed as not yet released, so the tables above cannot be reproduced from public files yet. The paper commits to a full release. [Repository][repo] · [Model page][hf-model] · [Appendix K, p. 19][p19]

## Further Analysis

NetScribe targets tasks that need a reaction to the camera at every control step and come with no demonstrations, and its new step is to make a policy’s weights the output of a VLM. The design worth carrying elsewhere is the order of operations in the factory: one base and one set of projections are imposed while the policies are trained, which kept 86.9% success against 97.7% for unconstrained policies in the rank-8 format study, where compressing finished policies gave 31.4%. [WISP has an untrained VLM design and rewrite a controller for a real hand over 2 to 13 trials, with only joint and fingertip readings as live input](/paper/p/2612.29333/), whereas NetScribe pays for training on 4,890 simulated experts and in return produces a camera-driven policy before the first attempt. The paper names weight-space programming as the closest prior idea, and the pairing with WISP is mine. [§2, p. 3][p3] · [Appendix I, p. 18][p18]

**Limitation (authors).** A small MLP on frozen DINOv2 features represents skills that depend on fine visual detail less faithfully, such as grasping very small or occluded parts from a wrist camera. All evaluation is in simulation, so transfer to real cameras, latency and sensor noise is untested. Tasks far from the library’s skill families remain hard, which the authors tie to RoboDojo Open. [§5, p. 10][p10]

**Limitation (my reading).** The Open result looks less like distance from the library and more like a consequence of compiling the instruction into weights once. The appendix attributes 98.6% of Open failures to the wrong object or goal and records 20 successes in the 36 episodes whose goal matched, so any task whose goal changes between episodes would need another 93 s write. The lead on dynamic and fine-grained targets rests on 4 and 8 targets. Three of the former were built by the authors, and seven of the latter are Open tasks run with the goal fixed. The label factory needs simulator state, a success condition in code and up to 4 × 10⁷ PPO steps per task, so new skills currently enter through simulation. [Appendix E, p. 17][p17] · [Table 3, p. 7][p7]

**Proposed check.** Re-run RoboDojo Open under the first rule with the writer queried at the start of every episode, next to DISC’s per-episode queries, and report the seven fine-grained tasks one by one. If success approaches the 40% or more implied by Table 3, the 2.3% measured the query schedule. If it stays low, writing from a single new instruction and image pair is itself unreliable on those tasks.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 움직이기 전에 써 둔 프로그램은 굴러가는 공을 계속 지켜보지 못한다. 매 동작을 language model에 묻는 방식은 이 논문의 실험에서 step마다 2.4초가 걸렸다. 학습한 visual policy는 제때 반응하지만 새 과제마다 시연과 학습이 필요하다.
- **기여.** NetScribe는 vision-language model(VLM)이 policy 자체를 써내도록 학습시킨다. 지시문 하나와 카메라 영상 두 장을 읽고 가중치 값 9,342개를 출력하며, 이렇게 만든 network는 모델을 다시 부르지 않고 60 Hz로 로봇을 제어한다.
- **Novelty.** 가중치는 VLM이 출력하는 token이고 token마다 256가지 값 중 하나를 갖는다. 학습 정답은 시뮬레이션에서 한꺼번에 맞춘 expert network 4,890개다. 각 expert는 공유 base에서 하나의 공통 좌표계로 표현한 차이만큼만 다르다.
- **검증.** 시뮬레이션의 학습 과제 146개에서 써낸 network의 성공률은 93.2%로, 학습 정답인 expert의 93.6%와 거의 같았다. 과제 19개를 통째로 제외한 세 split의 평균은 18.5%였다. 지시문에서 가중치를 만드는 baseline 중 가장 높은 것은 11.4%, fine-tuning한 π₀.₅는 5.5%였다.
- **한계.** 실제 로봇 실험은 없다. 한 번 써낸 network는 episode마다 바뀌는 목표를 따라가지 못해 RoboDojo Open에서 2.3%에 그쳤다. Fine-grained 과제의 47.9%는 과제마다 목표를 하나로 고정한 조건에서 측정했다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

탁자 위로 공 두 개가 굴러가고, Franka Panda 팔이 두 공을 모두 표시된 구역 안에 세워야 한다. 저자들이 만든 StopTwoBalls라는 과제이며 모든 학습에서 제외했다. 학습 library에는 공 하나를 세우는 StopBall을 비롯해 움직이는 물체 하나를 가로막는 과제들이 들어 있다. Library의 dynamic 과제에서 물체는 0.3–0.8 m/s로 움직인다. 가장 빠른 속도라면 공은 작은 network의 제어 한 step인 16 ms 동안 약 13 mm를 가고, step마다 모델에 묻는 방식이 명령 하나를 내는 2.4초 동안에는 1.9 m를 간다(필자의 계산). NetScribe는 시연, reward, 시험 실행 없이 문장 하나와 영상 두 장만으로 이 과제를 수행할 작은 network를 만들어야 한다. [§3.1, 3쪽][p3] · [Table S4, 16쪽][p16] · [Table S5, 17쪽][p17]

### Held-out 과제 하나가 prompt에서 controller가 되기까지

**Writer가 읽는 것.** 가중치를 써내는 VLM을 논문은 writer라고 부른다. Prompt는 두 부분이다. 지시문은 로봇, action space, 목표를 적는다. 논문의 예시는 “Franka Panda, end-effector delta pose and gripper. Two balls roll across the table; stop both of them inside the marked zone.”이다. 여기에 완성된 policy가 사용할 카메라로 episode 시작 전에 찍은 초기 RGB 영상 두 장이 붙는다. Hyperparameter 표에는 prompt당 448 px 영상 1–3장으로 적혀 있다. [§3.1, 3쪽][p3] · [Appendix C, 14쪽][p14] · [Table S3, 15쪽][p15]

**Writer가 쓰는 것.** Writer는 Qwen3.5-9B다. Language model에 rank 32의 LoRA를 붙였고 vision tower는 고정했다. 어휘에는 전용 token 256개를 추가했으며 이 token들은 자체 input embedding과 output head를 갖는다. 가중치를 쓰는 동안에는 이 256개 중에서만 고를 수 있다. Greedy decoding으로 정해진 순서에 따라 정확히 9,342개 token을 낸다. 초당 약 100 token이어서 93초가 걸린다. [Appendix B, 13–14쪽][p13] · [Table S6, 17쪽][p17]

**Token 하나의 의미.** 9,342개 자리는 각각 task delta의 좌표 하나다. Task delta는 가중치 가운데 한 과제에만 속하는 부분이다. Expert library 전체에서 좌표마다 평균과 표준편차로 표준화하고, 표준편차의 3배에서 자른 뒤 256개의 균등한 구간으로 나눴다. Token은 구간 하나를 가리키고, decoding은 그 구간을 해당 좌표의 척도에 맞는 수로 되돌린다. [Appendix B, 13쪽][p13]

**수가 들어가는 자리.** Policy는 3층 MLP다. 층마다 모든 과제가 공유하는 가중치에 과제 전용 low-rank 항을 더한다.

`h_l = σ((W_l + A_l B_lᵀ) h_(l−1) + b_l + γ_l)`, 시작은 `h_0 = z_t`

Base인 `W_l`, `b_l`과 projection `B_l`은 모든 과제가 공유하며 writer를 학습하기 전에 정해진다. Writer가 써내는 것은 `A_l`과 bias offset `γ_l`뿐이다. 논문은 이 배치를 writable format이라고 부른다. [Eq. 1, 4쪽][p4] · [Table S1, 14쪽][p14]

| 층 | 공유 base `W`, `b` | 공유 projection `B` | Writer가 쓰는 `A` | Writer가 쓰는 `γ` |
| --- | --- | --- | --- | --- |
| 1층, 320 → 512 | 164,352 | 320 × 8 = 2,560 | 512 × 8 = 4,096 | 512 |
| 2층, 512 → 512 | 262,656 | 512 × 8 = 4,096 | 512 × 8 = 4,096 | 512 |
| 3층, 512 → 14 | 7,182 | 512 × 8 = 4,096 | 14 × 8 = 112 | 14 |
| 합계 | 434,190 | 10,752 | 8,304 | 1,038 |

마지막 두 열을 더하면 9,342다. Token은 이 배치를 층 순서대로 따르며 `A`의 행이 먼저 오고 `γ`가 마지막에 온다. 독립적으로 학습한 visual policy는 과제 전용 parameter가 약 930,000개이고, delta는 그 1.0%다. [Table S1, 14쪽][p14] · [Appendix B, 13쪽][p13]

**Network가 매 step 읽는 것.** 카메라 영상은 224 × 224로 줄여 고정된 DINOv2 ViT-B/14로 encoding한다. 카메라마다 class token과, patch feature를 2 × 2 격자로 average pooling한 값을 남긴다. 모든 카메라의 feature를 이어 붙인 뒤, 학습 과제의 frame 20,000장으로 한 번 맞춘 PCA로 256차원까지 줄인다. Joint position, joint velocity, gripper state는 0을 채워 64차원으로 맞춘다. 이 320개의 수가 입력 `z_t`다. 출력 14개는 팔마다 동작 6차원과 gripper 하나를 쓰는 RoboDojo의 양팔에 맞춘 크기이고, Panda 같은 단일 팔은 그 앞부분만 쓴다. MLP 계산은 0.2 ms다. Encoder까지 포함하면 제어 한 step이 16 ms여서 약 60 Hz다. [Appendix B, 13쪽][p13]

실행 중인 MLP에는 언어 입력이 없으므로, 공 두 개와 표시된 구역에 관한 지시 내용은 모두 9,342개의 수에 담겨 있어야 한다. Episode가 진행되는 동안 writer는 다시 호출되지 않는다. Network는 step마다 새 영상과 joint 값을 읽고 다음 명령을 낸다. [§3.4, 6쪽][p6] · [Appendix E, 17쪽][p17]

**시도의 채점.** 주 결과에서는 과제마다 학습에서 보지 않은 초기 배치로 50 episode를 실행하고, 이를 학습 seed 3개에 대해 반복한다. 과제의 성공 조건이 만족되는 순간 그 episode는 성공으로 센다. 부분적인 진행에는 점수가 없다. [Protocol, 7쪽][p7] · [Appendix E, 16–17쪽][p16]

논문은 공 두 개 과제 자체의 결과를 아래에서 설명할 수정 실험에서 한 번 언급한다. 이 실험은 성공을 마지막 state에서 판정하는데, 처음 써낸 network가 68.7%에 이르러 수정 대상에서 이 과제를 제외했다. Held-out 과제 19개 전체에서, 써낸 delta와 나중에 각 과제의 데이터로 직접 맞춘 delta의 cosine similarity는 평균 0.71이었다. 가장 가까운 학습 expert의 delta는 0.38이었다. [§4.6, 9쪽][p9] · [Appendix F, 17쪽][p17]

{% assign heldout = page.figures[1] %}{% include paper-figure.html figure=heldout lang="ko" %}

### 9,342개 수의 정답은 어디서 오나

Writer는 가중치를 모방해 배우므로, writable format으로 이미 표현된 잘 동작하는 network가 필요하다. 저자들은 시뮬레이션에서 네 단계의 factory로 이를 만든다. [§3.3, 4–5쪽][p4] · [Appendix B, 14쪽][p14]

1. **Script.** Frontier LLM인 Claude Opus가 environment code, 지시문, 성공 조건을 읽고 simulator의 privileged state를 사용하는 controller를 작성한다. 작성한 script는 판마다 24번 실행한다. LLM은 성공률과 실패한 실행의 state 기록을 받아 script를 고치며, 이를 최대 5회 반복한다.
2. **State 기반 policy.** DAgger로 script를 층당 1,024 unit의 4층 MLP에 옮긴다. Network가 행동하고, 방문한 state에 script가 정답 행동을 달고, 다시 학습하기를 최대 14회 반복한다.
3. **강화학습.** 이 network를 병렬 환경 2,048개에서 PPO로 최대 4 × 10⁷ step 동안 개선한다. 처음 20 iteration은 actor를 고정하고 critic만 맞춰, 초기 update가 옮겨 온 행동을 망가뜨리지 않게 한다. 64 episode 중 90% 이상 성공한 state 기반 expert만 남긴다.
4. **Writable format의 vision 기반 expert.** Base, projection, 모든 과제의 delta를 함께 최적화해, 고정된 visual feature에서 state 기반 expert의 행동을 재현하게 한다. 이어지는 두 차례에서는 visual policy가 직접 행동하고 state 기반 expert가 방문한 state에 정답을 다시 단다. 64 episode에서 80% 이상이면 vision 기반 expert로 남긴다.

과제마다 물체의 모양·크기·질량·마찰과 목표의 기하를 바꾼 변형이 30개 있고, 첫 변형의 state 기반 expert를 fine-tuning해 나머지 29개를 만든다. Library는 182개 과제다. ManiSkill3 73개(그중 55개는 이 연구를 위해 만든 환경), Meta-World 50개, RoboDojo의 양팔 과제 42개, Isaac Lab 17개다. State 기반 expert와 vision 기반 expert가 각각 5,460개다. Held-out 과제 19개를 빼면 163개 과제의 vision 기반 expert 4,890개가 writer의 정답이 된다. [Table 1, 5쪽][p5] · [Appendix C, 14쪽][p14]

가중치를 써낼 수 있게 만드는 것은 4단계다. 따로 학습한 두 policy는 hidden unit의 순서가 달라서, 같은 행동을 해도 가중치는 서로 무관할 수 있다. 저자들은 policy를 따로 학습한 뒤 low-rank format으로 압축하는 손쉬운 방법도 시험했다. 4 step짜리 action chunk를 예측하는 별도의 ManiSkill3 45개 과제 실험에서 과제당 64 episode로 평가했을 때, rank 8의 사후 압축은 성공률 31.4%로 delta 없이 공유 base만 쓴 41.2%보다도 낮았다. 함께 맞추면 81.0%, 정답을 다시 다는 과정을 두 번 거치면 86.9%였다. 제약 없이 과제마다 학습한 policy는 97.7%였으므로, 이 실험에서 공유 format의 비용은 약 11점이다(필자의 계산). [§3.2, 4쪽][p4] · [§4.5, 9쪽][p9] · [Appendix I, 18쪽][p18]

### Writer의 학습과 막아야 했던 지름길

학습은 지도학습 방식의 next-token prediction이다. 예시 하나는 expert 한 개의 token 9,342개에 그 과제의 학습용 paraphrase 12개 중 하나와 해당 변형의 초기 영상을 짝지은 것으로, 모두 합쳐 약 10,400 token이다. Writer는 prompt와 앞선 weight token을 보고 다음 token을 맞히도록 cross-entropy로 학습한다. 모든 짝을 3 epoch 도는 데 batch size 32로 5,500번 update했고 31시간이 걸렸다. 이 단계에서는 simulator, reward, 강화학습을 쓰지 않는다. [§3.4, 5–6쪽][p5] · [Appendix B, 14쪽][p14]

단순한 teacher forcing은 특정한 방식으로 실패했다. 비슷한 과제들은 weight token 열의 긴 앞부분이 같다. 앞 token의 정답이 늘 주어지면 writer는 그 앞부분을 이어 쓰는 법을 배우고 prompt는 무시하게 된다. 학습 loss는 0에 가까워졌다. 그러나 테스트에서는 정답 prefix가 없고, 이렇게 써낸 network는 학습에 쓴 ManiSkill3 과제에서도 31.5%만 성공했다. 전체 방법은 93.9%다. 해법은 두 가지다. 앞 token 각각을 확률 0.3으로 균등하게 무작위로 고른 구간으로 바꾼다. 그리고 처음 64개 자리의 loss를 4배로 반영하고 512번째 자리까지 1로 선형으로 줄인다. [§3.4, 5쪽][p5] · [Table 5, 9쪽][p9] · [Table S3, 15쪽][p15]

### 처음 써낸 network가 실패하면

같은 interface가 실패한 시도를 추가 입력으로 받는다. Writer는 지시문, 초기 영상, 자신이 썼던 token 9,342개, 실패 기록을 받는다. 실패 기록은 카메라 한 대에서 같은 간격으로 뽑은 key frame 8장, 32 step으로 줄여 소수 둘째 자리까지 적은 실행 action, 그리고 결과로 이뤄진다. 결과는 시간 초과이거나, 성공 조건 가운데 만족되지 않은 항이다. Writer는 9,342개 token 전체를 다시 쓴다. [§3.5, 6쪽][p6] · [Appendix G, 17쪽][p17]

수정용 학습 짝은 expert를 일부러 망가뜨려 만든다. Expert의 delta에 Gaussian noise를 더하거나, token의 5–30%를 다른 과제의 것으로 바꾸거나, 시뮬레이션의 팔이 명령 `a` 대신 `g·a + c`를 실행하게 한다. Gain `g`는 0.6에서 1.5 사이이고 offset `c`는 action 범위의 10%까지다. 망가뜨린 뒤 실패하는 network는 한 번 실행해 실패 기록을 만들고 원래 expert를 정답으로 짝짓는다. 이렇게 만든 19,000쌍으로 1 epoch 더 학습하며, 처음 쓰기와 수정은 한 모델이 맡는다. [Appendix G, 17쪽][p17]

보정이 틀어진 팔의 사례는 수정이 무엇을 바꾸는지 보여준다. Meta-World 학습 과제와 miscalibration을 짝지은 11쌍에서 처음 써낸 network의 성공률은 4.3%였다. 실패한 episode 하나로 한 번 수정하자 45.0%가 됐고, 실제 `g`와 `c`를 알고 맞춘 delta는 49.4%였다. 수정으로 바뀐 token은 3.1%였다. 그중 38%가 delta의 1.3%를 차지하는 output layer에 있었다. 같은 episode에서 least squares로 `g`와 `c`를 추정해 역변환하면 38.7%였다. [§4.6, 9쪽][p9] · [Appendix G, 17–18쪽][p18]

## 검증 결과

아래 수치는 모두 시뮬레이션 결과다. 모든 policy와 학습 기반 baseline은 RGB 카메라 두 대와 proprioception을 입력으로 받고, 학습 기반 baseline은 같은 163개 과제로 학습했다. 따로 적지 않으면 성공률은 과제당 50 episode, 학습 seed 3개의 평균이다. [§4.1, 6쪽][p6] · [Protocol과 baseline, 7쪽][p7] · [Appendix D, 15쪽][p15]

### 테스트에서 무엇이 새로운가, split별로

세 평가 benchmark에 속한 학습 과제 146개에서 써낸 network는 93.2%, 학습 정답인 expert는 93.6%였다. 둘 다 세 benchmark의 단순 평균이다. 같은 visual feature를 쓰는 language-conditioned multi-task policy는 써낸 network보다 11.5점 낮았다. 학습 과제마다 카메라 두 대의 시연 100개로 fine-tuning한 π₀.₅는 55.0%였다. 학습에 쓰지 않은 paraphrase로 바꾸면 써낸 network의 성공률이 1.7점 내려갔다. 물체 크기, 목표 거리, 허용 오차, 물체 속도를 library 범위 밖으로 옮기면 ManiSkill3 67개 과제에서 6.5점 내려갔다. [§4.2, 7쪽][p7] · [Table 2, 6쪽][p6] · [Table S5, 17쪽][p17]

아래 표의 첫째 held-out split에서는 과제를 학습했고 물체만 새롭다. 나머지 셋에서는 과제 전체를 공유 base와 writer의 학습 모두에서 제외했다.

| Held-out split과 방법당 episode 수 | Delta가 0인 base | Fine-tuning한 π₀.₅ | DISC | NetScribe | 테스트 과제에 맞춘 expert |
| --- | --- | --- | --- | --- | --- |
| Objects. 학습한 집기 과제의 새 YCB 물체 20개 (3,000) | 21.5 | 54.9 | 56.9 | **61.4** | 92.5 |
| ML45 test. Meta-World 과제 5개 (750) | 9.6 | 8.7 | 16.7 | **27.3** | 84.0 |
| Skills. ManiSkill3 과제 6개 (900) | 1.0 | 5.8 | 13.4 | **25.9** | 85.3 |
| Open. Episode마다 물체와 목표가 바뀌는 RoboDojo 과제 8개 (1,200) | 0.4 | 1.9 | **4.2** | 2.3 | 과제마다 물체와 목표를 하나로 고정했을 때 71.3 |
| 네 split의 평균 | 8.1 | 17.8 | 22.8 | **29.2** | 83.3 |
| 과제 전체를 뺀 세 split의 평균 | 3.7 (필자의 계산) | 5.5 | 11.4 | **18.5** | 80.2 (필자의 계산) |

값은 성공률(%)이다. DISC는 hypernetwork baseline 셋 중 가장 높다. 이 baseline들은 지시문 embedding에서 같은 9,342개 좌표를 회귀하며 장면 영상은 보지 않는다. [Table 2, 6쪽][p6] · [Appendix D, 15쪽][p15]

대표 수치인 평균 29.2%는 가장 쉬운 split에 크게 기댄다. 평균을 내는 116.9점 가운데 61.4점이 새 물체 split에서 나온다. 이 split에서는 delta가 0인 공유 base만으로도 21.5%가 성공하고, DISC와의 차이는 4.5점이다. 과제 전체를 뺀 split에서는 DISC와의 차이가 더 커서 ML45 test에서 10.6점, Skills에서 12.5점이다(필자의 계산). [Table 2, 6쪽][p6]

Skills의 수치는 둘로 갈린다. ManiSkill3의 공식 과제 셋인 PokeCube, PullCubeTool, StackPyramid에서 써낸 network는 8.2%, DISC는 8.7%였다. 저자들이 학습 과제의 변형으로 만든 dynamic 과제 셋에서는 43.6% 대 18.2%였고, 공 두 개 과제가 여기에 속한다. 이 split의 우위는 저자들이 만든 과제에서 나왔다. [§4.2, 7쪽][p7] · [Appendix H, 18쪽][p18]

더 엄격한 시험에서는 skill family 하나를 통째로 빼고 base와 writer를 다시 학습한 뒤, 뺀 과제에서 평가한다. Toss, turn, press를 차례로 뺐을 때 16개 과제의 평균은 NetScribe 24.3%, DISC 16.3%, 과제에 맞춘 expert 93.8%였고, family마다 seed는 하나였다. Dynamic family인 toss가 9.5%로 가장 낮았다. [Appendix I, 18쪽][p18] · [Table S8, 19쪽][p19]

주 결과 표의 seed 3개 사이에서 네 split 평균의 표준편차는 NetScribe 0.5점, DISC 0.9점이었다. 과제 단위의 paired bootstrap으로 구한 두 방법 차이의 95% 신뢰구간은 2.7점에서 10.5점이다. π₀.₅의 시연을 과제당 100개에서 400개로 늘리면 held-out 평균이 17.8%에서 19.1%로 올랐다. [Appendix I, 18쪽][p18]

### 같은 Open 과제, 두 가지 채점 규칙

RoboDojo Open은 episode마다 물체와 목표를 새로 뽑고 그 목표를 해당 episode의 지시문에 적는다. 더 큰 숫자를 고르라거나 그림과 같은 도구를 고르라는 식이다. NetScribe는 첫 episode의 지시문과 영상으로 과제당 network 하나를 쓰고 50 episode 모두에 그대로 사용했다. Hypernetwork와 nearest-expert retrieval은 episode마다 그 지시문으로 다시 호출했다. 써낸 network는 1,200 episode 중 28번 성공했다. [Protocol, 7쪽][p7] · [Appendix D, 15쪽][p15] · [Appendix E, 17쪽][p17]

실패한 Open episode 1,172개 가운데 98.6%가 엉뚱한 물체나 목표를 향해 움직였다. 뽑힌 조건이 우연히 첫 episode와 같았던 36 episode에서는 20번 성공해 56%였다(필자의 계산). 나머지 1,164 episode에서는 8번 성공했다. [Table S7, 19쪽][p19] · [Appendix E, 17쪽][p17]

코드 생성과의 비교는 다른 규칙을 쓰며, 표의 caption에 그렇게 적혀 있다. 과제마다 목표 하나를 고정한다. Open에서는 첫 episode의 물체와 목표를 그대로 두고 새 초기 배치 50개에서 실행한다. 성공은 마지막 state에서 판정한다. 대상 39개는 새 물체 20개와 held-out 과제 19개이고, static 27개, dynamic 4개, fine-grained 8개로 나뉜다. NetScribe는 여기서도 과제당 한 번만 호출된다. [Table 3, 7쪽][p7] · [Appendix D, 16쪽][p16]

| 방법 | Static, 대상 27개 | Dynamic, 4개 | Fine-grained, 8개 | 전체 39개 |
| --- | --- | --- | --- | --- |
| Code as Policies, privileged object pose 사용 | 81.6 | 8.2 | 11.3 | 59.7 |
| Code as Policies, 영상 입력, Qwen3.5-9B | 30.9 | 1.8 | 2.3 | 22.0 |
| Code as Policies, 영상 입력, Claude Opus | 48.6 | 4.3 | 5.1 | 35.1 |
| AOR, 영상 입력, 프로그램을 최대 20회 다시 작성 | **58.2** | 11.5 | 17.6 | **45.1** |
| Direct, 영상 입력, GPT-6 Astra가 매 step 명령 | 35.5 | 3.0 | 3.0 | 25.5 |
| NetScribe, 영상 입력, 과제당 한 번 작성 | 41.8 | **44.5** | **47.9** | 43.3 |

굵은 값은 영상만 쓰는 방법 가운데 열마다 가장 높은 결과다. Code as Policies와 AOR은 행에 따로 적지 않으면 Claude Opus를 쓰고, 코드 생성 방법은 모두 독립적으로 세 번 생성한 결과의 평균이다. 이들의 motion primitive는 20 Hz로 실행되고 primitive 사이에 영상 feedback이 없다. 써낸 network는 93초의 작성이 끝난 뒤 16 ms마다 행동한다. [Table 3, 7쪽][p7] · [§4.3, 8쪽][p8] · [Table S6, 17쪽][p17]

Fine-grained 대상 8개 중 7개는 바로 앞 표에서 2.3%였던 Open split의 과제이고, 나머지 하나가 StackPyramid다. StackPyramid이 매번 성공했다고 가정해도 Open 일곱 과제의 평균이 40.5% 이상이어야 47.9%가 나온다(필자의 계산). 첫째 규칙에서는 같은 일곱 과제의 성공이 1,050 episode 중 많아야 28번, 곧 2.7%다(필자의 계산). 두 표에서 writer와 과제당 한 번의 호출은 같다. 달라진 것은 목표가 writer가 본 것으로 유지된다는 점과 성공을 episode의 끝에서 판정한다는 점이다. 논문에는 Table 3의 과제별 결과가 없어서 비교는 이 하한까지만 가능하다. [§4.1, 6쪽][p6] · [Table S4, 16쪽][p16]

논문은 dynamic과 fine-grained 열을, 영상만 쓰는 코드 생성 방법 중 가장 높은 값보다 33.0점과 30.3점 앞선 결과로 요약한다. 이 차이가 뒷받침하는 주장은 benchmark에서 이겼다는 것보다 좁다. 가중치를 쓰는 시점에 목표를 알고 있을 때, 16 ms마다 카메라를 다시 읽는 network는 영상 feedback 없이 실행되는 primitive보다 훨씬 나았다. 물체가 움직이는 과제와, 허용 오차가 1 cm 미만이거나 접촉을 유지해야 하는 과제에서 그랬다. 이 차이는 써낸 network가 benchmark가 정한 방식의 RoboDojo Open을 푼다는 뜻이 아니다. Dynamic 대상 4개 중 3개는 저자들이 만든 ManiSkill3 과제다. 39개 전체에서는 테스트 과제에서 프로그램을 최대 20회 고친 AOR이 45.1% 대 43.3%로 앞섰고, static 대상 27개에서는 코드가 앞섰다. [§4.3, 8쪽][p8]

Baseline들도 특정한 구성이다. [원래의 Code as Policies는 반복할 때마다 물체 위치를 다시 조회하는 loop를 작성할 수 있다](/paper/p/2209.07753/). 그리고 새로 읽은 위치에 따라 행동한다. 이 논문은 CaP-X의 설정을 따랐다. 프로그램은 보정된 카메라 두 대에서 open-vocabulary detection, segmentation, 삼각측량으로 3D 위치를 얻고 `move_to_pos`, `rotate_by_quat`, `set_vel` 같은 범용 primitive를 호출한다. 저자들은 dynamic 과제의 낮은 점수를 script가 이미 지나간 물체 상태를 향해 계획하기 때문이라고 설명한다. [§4.3, 8쪽][p8] · [Appendix D, 16쪽][p16]

Direct의 출처는 [고정한 GPT-6 Astra가 양팔의 gripper 목표를 직접 골라 RoboDojo 시뮬레이션 42개 과제의 2,100 episode 중 472회를 완주한 평가](/paper/p/2609.24170/)다. 이 논문에서는 같은 모델이 매 step마다 end-effector 명령을 요청받는다. 명령 하나에 2.4초가 걸리는 이 방식은 static 대상에서 35.5%, dynamic과 fine-grained 대상에서 모두 3.0%였다. [Table 3, 7쪽][p7] · [Table S6, 17쪽][p17]

### Factory와 writer에 각각 필요했던 것

Table 4는 library 과제에서 factory의 단계별 성공률(%)과, script를 뺐을 때 최종 expert의 성공률을 보여준다. Expert마다 학습 분포에서 뽑은 64 episode로 평가했다.

| Factory 단계 또는 제거 조건 | Static, 과제 112개 | Dynamic, 38개 | Fine-grained, 32개 | 전체 182개 |
| --- | --- | --- | --- | --- |
| LLM이 쓴 script | 70.5 | 37.0 | 28.4 | 56.1 |
| DAgger로 state 기반 network에 옮긴 뒤 | 68.9 | 38.6 | 27.1 | 55.2 |
| PPO 이후 | 98.4 | 95.6 | 93.1 | 96.9 |
| Writable format의 vision 기반 expert | 95.7 | 91.2 | 88.7 | 93.5 |
| Script 없이 PPO를 처음부터 학습한 최종 expert | 81.2 | 36.4 | 19.8 | 61.1 |

Script만으로는 56.1%였고 network에 옮겨도 나아지지 않았다. 성공률을 올린 것은 PPO였다. 다만 dynamic과 fine-grained 과제에서는 script라는 출발점이 필요했고, 처음부터 학습하면 36.4%와 19.8%에 그쳤다. [CodeScaff도 불완전한 프로그램에서 강화학습을 시작해, 정확한 pose를 받고도 21.9%였던 프로그램을 95.9%의 teacher로 바꿨다](/paper/p/2612.16912/). CodeScaff에서는 teacher가 프로그램의 어느 action을 모방할지를 critic이 정한다. NetScribe의 factory는 script 전체를 먼저 옮긴 다음 actor를 고정하고 critic을 맞춘다. 이 비교는 필자가 붙인 것이다. [Table 4, 9쪽][p9] · [Appendix B, 14쪽][p14]

Table 5는 ManiSkill3에서 writer의 구성 요소를 하나씩 뺀 결과다. 전체 방법은 학습 과제에서 93.9%, 새 물체에서 61.4%, 새 skill에서 25.9%였다. 장면 영상을 빼면 90.2%, 52.5%, 15.0%였고, token 대신 regression head를 쓰면 80.4%, 45.0%, 8.4%였다. 같은 9B writer를 사전학습 없이 무작위 가중치에서 학습하면 71.2%, 31.0%, 3.9%여서, VLM의 사전학습은 새 skill에서 가장 큰 차이를 냈다. [Table 5, 9쪽][p9]

**Library 크기.** Library의 무작위 부분집합으로 base와 writer를 다시 학습했을 때, 네 split 평균은 library가 두 배가 될 때마다 약 5점씩 올랐고 expert 5,500개에서도 증가가 꺾이지 않았다. DISC와 multi-task policy는 두 배마다 약 3점 올랐다. 가장 작은 부분집합인 expert 341개에서는 어떤 방법도 delta가 0인 base보다 1점 넘게 높지 않았다. 개수보다 종류가 중요했다. 이미 본 skill의 기하 변형을 256개 더하면 2.1점, 새 skill family의 expert를 32개 더하면 9.4점 올랐다. [§4.4, 8쪽][p8]

{% assign scaling = page.figures[2] %}{% include paper-figure.html figure=scaling lang="ko" %}

**시연 몇 개.** Held-out ManiSkill3 skill에서 써낸 delta를 시연 5개로 fine-tuning하면 80.2%였다. Delta를 0에서 시작하면 79.6%에 이르는 데 시연 25개가 필요했다. [§4.4, 8쪽][p8]

**수정.** 목표를 고정한 규칙에서, held-out ManiSkill3 skill 다섯 개는 50% 미만에서 시작했고 평균은 16.3%였다. 실패한 episode 하나로 한 번 수정하면 41.6%, 세 번 수정하면 52.9%가 됐다. 같은 실패를 보고 프로그램을 다시 쓴 AOR은 세 번 뒤 12.0%에서 27.9%가 됐다. 가장 크게 오른 것은 처음 network가 물체에는 닿았지만 접촉 지점이 틀렸던 static skill 둘이었다. [§4.6, 9쪽][p9] · [Appendix G, 17쪽][p17]

**지금 다시 돌려 볼 수 있는 것.** 2026년 12월 25일 기준으로 공개 repository는 스스로를 factory와 policy format 코드를 담은 부분 공개라고 적고 있다. README는 결과를 unseen task에서의 zero-shot 29.2%로 요약하는데, 논문에서 이 값은 새 물체 split을 포함한 네 split의 평균이다. Model page에는 state 기반 expert가 과제당 하나씩 177개 과제분 있고, 일곱 가지 simulation framework에 걸쳐 있다. 논문의 library는 네 simulator의 182개 과제다. Writer의 코드와 가중치, vision 기반 expert, 데이터는 아직 공개되지 않은 것으로 표시되어 있어, 위 표들은 아직 공개 파일만으로 재현할 수 없다. 논문은 전체를 공개하겠다고 적었다. [Repository][repo] · [Model page][hf-model] · [Appendix K, 19쪽][p19]

## 추가 분석

NetScribe는 매 제어 step마다 카메라에 반응해야 하는데 시연은 없는 과제를 겨냥하며, policy의 가중치를 VLM의 출력으로 삼은 점이 새롭다. 다른 연구에 가져갈 만한 설계는 하나의 base와 하나의 projection 집합을 policy들을 학습하는 동안에 부과하는 factory의 작업 순서이며, rank 8의 format 실험에서 이 순서는 제약 없는 policy의 97.7%에 비해 86.9%를 유지했고 학습을 마친 policy를 압축했을 때는 31.4%였다. [따로 학습하지 않은 VLM이 2–13회의 시도에 걸쳐 실제 손의 controller를 설계하고 고쳐 쓰며 실행 중 입력은 joint와 fingertip 측정값뿐인 WISP](/paper/p/2612.29333/)와 달리, NetScribe는 시뮬레이션 expert 4,890개로 학습하는 비용을 치르고 그 대신 첫 시도 전에 카메라를 보는 policy를 내놓는다. 논문은 가장 가까운 선행 아이디어로 weight-space programming을 들었고, WISP와 짝지은 것은 필자다. [§2, 3쪽][p3] · [Appendix I, 18쪽][p18]

**한계(저자).** 고정된 DINOv2 feature 위의 작은 MLP는 세밀한 시각 정보에 의존하는 skill을 덜 충실하게 표현한다. 손목 카메라로 아주 작거나 가려진 부품을 집는 경우가 그렇다. 모든 평가는 시뮬레이션이어서 실제 카메라, 지연, sensor noise로의 전이는 검증되지 않았다. Library의 skill family에서 먼 과제는 여전히 어렵고, 저자들은 RoboDojo Open을 그 예로 든다. [§5, 10쪽][p10]

**한계(필자의 판단).** Open의 결과는 library와의 거리보다, 지시문을 가중치로 한 번만 옮긴다는 구조에서 나온 것으로 보인다. 부록은 Open 실패의 98.6%를 엉뚱한 물체나 목표로 분류하고, 목표가 일치한 36 episode에서 20번의 성공을 기록했다. 따라서 episode 사이에 목표가 바뀌는 과제라면 그때마다 93초의 작성이 다시 필요하다. Dynamic과 fine-grained 대상에서의 우위는 각각 4개와 8개 대상에 근거한다. 앞의 4개 중 3개는 저자들이 만든 과제이고, 뒤의 8개 중 7개는 목표를 고정해 실행한 Open 과제다. 정답을 만드는 factory에는 simulator state, 코드로 적힌 성공 조건, 과제당 최대 4 × 10⁷ step의 PPO가 필요하므로, 새 skill은 지금으로서는 시뮬레이션을 거쳐야 들어온다. [Appendix E, 17쪽][p17] · [Table 3, 7쪽][p7]

**확인 제안.** RoboDojo Open을 첫째 규칙 그대로 두고 episode를 시작할 때마다 writer를 호출해, episode마다 호출되는 DISC와 나란히 평가하고 fine-grained 일곱 과제의 결과를 하나씩 보고한다. 성공률이 Table 3이 시사하는 40% 이상에 가까워지면 2.3%는 호출 방식을 잰 값이다. 낮게 유지된다면 새 지시문과 영상 한 쌍만으로 쓰는 일 자체가 이 과제들에서 불안정하다는 뜻이다.

[p3]: https://arxiv.org/pdf/2612.40615v1#page=3
[p4]: https://arxiv.org/pdf/2612.40615v1#page=4
[p5]: https://arxiv.org/pdf/2612.40615v1#page=5
[p6]: https://arxiv.org/pdf/2612.40615v1#page=6
[p7]: https://arxiv.org/pdf/2612.40615v1#page=7
[p8]: https://arxiv.org/pdf/2612.40615v1#page=8
[p9]: https://arxiv.org/pdf/2612.40615v1#page=9
[p10]: https://arxiv.org/pdf/2612.40615v1#page=10
[p13]: https://arxiv.org/pdf/2612.40615v1#page=13
[p14]: https://arxiv.org/pdf/2612.40615v1#page=14
[p15]: https://arxiv.org/pdf/2612.40615v1#page=15
[p16]: https://arxiv.org/pdf/2612.40615v1#page=16
[p17]: https://arxiv.org/pdf/2612.40615v1#page=17
[p18]: https://arxiv.org/pdf/2612.40615v1#page=18
[p19]: https://arxiv.org/pdf/2612.40615v1#page=19
[repo]: https://github.com/primorLee/NetScribe/tree/1b7cb93050d0b080554458bd567540ae449303e3
[hf-model]: https://huggingface.co/wenqqqq/NetScribe
