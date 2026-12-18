---
layout: paper-brief
nav_exclude: true
section: paper
title: "WorldMemory: Unifying Recall and Prediction in World Action Models"
description: "Can a robot remember which lid hides a block? Training WorldMemory to reconstruct earlier video raised RMBench success from 59.33% to 81.22% with the same inference inputs."
paper_id: "arxiv:2612.18403"
permalink: /paper/p/2612.18403/
comment_id: paper-2612.18403
date: '2026-12-14'
last_modified_at: 2026-12-18
published_on: '2026-12-11'
language: en
comments: true
authors: ["Jiahao Liu", "Yupeng Zheng", "Chaoyue Li", "Yuhang Zheng", "Zhongpu Xia", "Haoran Li", "Dongbin Zhao"]
affiliations: ["SKL-MAIS, Institute of Automation, Chinese Academy of Sciences", "School of Advanced Interdisciplinary Sciences, University of Chinese Academy of Sciences", "National University of Singapore", "Anyverse Dynamics"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.18403v1
aliases: ["WorldMemory", "Phoenix-Mem"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.18403v1
  - label: Project and robot videos
    url: https://worldmemory-anonymous.github.io/
  - label: Code and evaluation
    url: https://github.com/liujiahao2077/WorldMemory
  - label: Model weights
    url: https://huggingface.co/liujiahao2077/WorldMemory/tree/main
summary: "Training WorldMemory to reconstruct past video helped a robot find a hidden block 16 decisions later in 30 of 30 trials, up from 1 of 30 without recall training. Across nine simulated RMBench tasks, adding recall raised success from 59.33% to 81.22% with the same inputs at inference."
summary_ko: "WorldMemory에 과거 영상을 복원하는 법을 가르치자 로봇이 16번의 판단을 거친 뒤 숨겨진 블록을 찾아낸 횟수가 30회 중 1회에서 30회로 늘었다. 실행 시 입력을 그대로 두고 학습에 이 목표를 추가했을 때 시뮬레이션 benchmark인 RMBench 9개 과제의 평균 success rate는 59.33%에서 81.22%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, scenario.long-horizon, object.partial-observability]
featured_tags: [family.wam, agent.episodic-memory, objective.reconstruction, probe.counterfactual-test, metric.real-robot-success-rate]
conditions:
  - label: "WorldMemory · recurrent visual memory, historical recall and joint action generation"
    source: "§§3.1–3.3, Fig. 2, Eqs. 1–8, Appendix B"
    tags: [methodrole.proposed-method, family.wam, family.world-model, system.end-to-end-policy, agent.episodic-memory, backbone.dit, mechanism.flow-matching, objective.velocity-prediction, objective.reconstruction, taskgen.video-prediction, fusion.cross-attention, fusion.gating, learning.imitation-learning, execution.action-chunking, inference.multi-step, acceleration.caching, goal.compute-efficiency]
  - label: "Frozen Wan VAE and Phoenix CS-VAE visual features with a frozen UMT5-XXL text encoder"
    source: "§3.1, Appendix B.1 and authors' README, Checkpoints"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, fusion.concatenation, modality.language, stage.training-and-inference]
  - label: "InternData-A1 · roughly 3,500 hours of trajectories for memory pretraining"
    source: "§3.3, Appendix B.2 and Table 10"
    tags: [methodrole.proposed-method, trainstage.pretraining, dataunit.trajectory, dataunit.video-clip, stage.training-only, objective.reconstruction, use.training-target, resourcerole.training-source, repro.hyperparameters]
  - label: "RMBench · joint WorldMemory policy across nine simulated tasks, 100 episodes each"
    source: "§4.1, Tables 1 and 7, Appendix B, authors' docs/benchmarks.md and inference.py"
    tags: [methodrole.proposed-method, family.wam, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.robot-demonstrations, evalenv.simulation, evalcoverage.multi-task-evaluation, armcount.bimanual, cameraview.multi-view, modality.language, scenario.multi-stage, object.occlusion, task.button-pressing, task.pick-and-place, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RMBench · published MemoryWAM baseline trained per task"
    source: "§4.1 and Table 1, daggered MemoryWAM row"
    tags: [methodrole.baseline, family.wam, traincoverage.single-task-training, evalenv.simulation, metric.success-rate]
  - label: "RMBench · action history, gated memory, recall and anchor added in sequence without memory pretraining"
    source: "§4.3, Fig. 3 and Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.matched-baseline, evalenv.simulation, evalcoverage.multi-task-evaluation, objective.reconstruction, metric.success-rate]
  - label: "RMBench · retrieval, test-time training or compressed observations with the same WAM backbone"
    source: "§4.3, Table 4"
    tags: [methodrole.ablation, family.wam, probe.controlled-ablation, evalenv.simulation, metric.success-rate]
  - label: "Cover Blocks · one memory exchange between two layouts before the second lid opens"
    source: "§4.4 Q4 and Fig. 4"
    tags: [methodrole.ablation, probe.counterfactual-test, probe.input-perturbation, evalenv.simulation, protocol.qualitative-demo, object.occlusion]
  - label: "Cover Blocks and Swap T · 100 episodes per task replayed with repeated cross-task exchanges or zero memory"
    source: "§4.4 Q4 and Table 5"
    tags: [methodrole.ablation, probe.input-perturbation, statistics.paired-trials, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Cover Blocks · first lid accuracy for the same 30 episodes per delay with and without recall training"
    source: "§4.4 Q5 and Fig. 5"
    tags: [methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, evalenv.simulation, object.occlusion, metric.task-score]
  - label: "RoboMemArena · one WorldMemory policy for 26 simulated kitchen tasks, 50 episodes each"
    source: "§4.1, Tables 2 and 8, Appendix B and authors' docs/benchmarks.md"
    tags: [methodrole.proposed-method, family.wam, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.robot-demonstrations, evalenv.simulation, sim.mujoco, envframework.robosuite, evalcoverage.multi-task-evaluation, cameraview.multi-view, modality.language, task.pouring, task.pick-and-place, object.occlusion, action.gripper-command, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "RoboMemArena · published Astra (Codex) full-task and stage scores"
    source: "§4.1 and Table 2"
    tags: [methodrole.baseline, evalenv.simulation, metric.success-rate, metric.task-score]
  - label: "Physical dual-arm robot · four author-defined tasks, 30 trials per task and policy"
    source: "§4.5, Fig. 6, Table 6, Appendix B and authors' project videos"
    tags: [methodrole.proposed-method, family.wam, trainstage.fine-tuning, evalenv.real-robot, evalcoverage.multi-task-evaluation, armcount.bimanual, scenario.tabletop, scenario.multi-stage, task.pick-and-place, object.occlusion, cameraview.multi-view, modality.language, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Physical dual-arm robot · π0.6-Mem, 30 trials per task"
    source: "§4.5 and Table 6"
    tags: [methodrole.baseline, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical dual-arm robot · π0.5, 30 trials per task"
    source: "§4.5 and Table 6"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical dual-arm robot · Phoenix, 30 trials per task"
    source: "§4.5 and Table 6"
    tags: [methodrole.baseline, family.wam, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Public release · base and two simulator checkpoints, post-training and evaluation"
    source: "Authors' README, docs/benchmarks.md and Hugging Face model files"
    tags: [release.open-code, release.open-weights, release.training-code, release.evaluation-code, release.demo-video, repro.environment-spec, repro.evaluation-script, access.public-download]
figures:
  - image: /paper/p/2612.18403/images/figure-2-architecture.webp
    alt:
      en: "World DiT updates a recurrent state, reconstructs the past and predicts the future. Action DiT reads the visual features. The lower panels show clip sampling and attention masks."
      ko: "World DiT가 기억을 갱신하고 과거를 복원하며 미래를 예측한다. Action DiT가 시각 정보를 읽는 경로와 과거 clip 표집 방식, attention mask가 함께 보인다."
    caption:
      en: "Follow the green loop in (a) to the next decision. In (c), the purple historical queries disappear at inference. The action rows can still read the green memory column and the blue future columns."
      ko: "(a)의 초록색 화살표는 다음 판단에 넘길 기억을 보여준다. (c)의 inference 화면에서 보라색 과거 질의가 사라져도 action 행은 초록색 memory 열과 파란색 미래 예측 열을 계속 읽는다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.18403v1#page=4
  - image: /paper/p/2612.18403/images/figure-4-memory-swap.webp
    alt:
      en: "Green starts in the middle in episode A and on the right in B. Swapping the incoming memories reverses the second lid selected in both episodes."
      ko: "초록 블록이 A에서는 가운데, B에서는 오른쪽에 있다. 두 episode의 기억을 맞바꾸면 로봇이 두 번째로 고르는 뚜껑도 서로 바뀐다."
    caption:
      en: "Trace each dashed line to the other row. The robot keeps the observation in its own row and chooses the lid that would expose green in the other row."
      ko: "점선을 따라가면 반대편 행으로 기억이 넘어간다. 현재 관측은 각 행에 그대로 둔 채 기억만 바꾸자 로봇이 상대편 장면에서 초록을 가린 뚜껑을 골랐다."
    locator: "Fig. 4 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.18403v1#page=7
  - image: /paper/p/2612.18403/images/figure-5-red-block.webp
    alt:
      en: "Accuracy of the first lid choice at gaps of 5, 11 and 16 decisions. Recall training gives 100% at each gap, compared with 66.7%, 30% and 3.3%."
      ko: "빨강을 마지막으로 본 뒤 5번, 11번, 16번 판단을 거쳤을 때 첫 뚜껑 선택의 정확도. 복원 학습을 하면 모두 100%이고, 빼면 각각 66.7%, 30%, 3.3%다."
    caption:
      en: "Read the horizontal axis in policy decisions, with control steps underneath. At the far right, 512 controls have elapsed since red was visible. Each point scores the first opening in 30 episodes."
      ko: "가로축은 policy의 판단 횟수이고 그 아래는 제어 단계 수다. 맨 오른쪽은 빨강을 마지막으로 본 뒤 512단계가 지난 조건이다. 점마다 30개 episode에서 처음 연 뚜껑을 채점했다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.18403v1#page=8
  - image: /paper/p/2612.18403/images/figure-6-robot.webp
    alt:
      en: "A dual-arm robot toasts bread in two batches, matches a tile to a die, returns colored blocks to their cups and sorts cups by hidden counts."
      ko: "실물 양팔 로봇이 두 차례에 걸쳐 빵을 굽고, 주사위와 맞는 마작패를 고르고, 블록을 원래 컵 아래로 돌려놓고, 블록 수에 따라 컵을 정렬한다."
    caption:
      en: "In (c), follow the circled red block from its original cup at 18.9 seconds to its color card at 39.7 seconds and back at 46.7 seconds. The color card tells the robot where the block is now. The earlier view tells it where to return it."
      ko: "(c)에서 빨간 원을 따라가면 18.9초에 보인 블록이 39.7초에는 빨간 카드 위에, 46.7초에는 원래 자리에 있다. 카드는 현재 위치를 알려 주고 앞선 장면은 돌아갈 위치를 알려 준다."
    locator: "Fig. 6 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.18403v1#page=8
---

## At a Glance

- **Problem.** A robot can cover every block correctly even after it has forgotten which lid hides green. The mistake becomes visible only when it has to choose a lid.
- **Contribution.** WorldMemory learns to retain information about earlier views while predicting the next scene and the robot's actions.
- **Novelty.** A single visual diffusion transformer reconstructs past clips and predicts future ones. At deployment it updates 128 memory tokens and drops the requests to reconstruct the past.
- **Evidence.** On nine simulated RMBench tasks, training with historical recall raised success from 59.33% to 81.22% at fixed inference inputs. On four physical tasks the full policy averaged 70.83% against 40.83% for π0.6-Mem.
- **Limitation.** The physical comparison changes the whole policy. The authors isolate the influence of memory on individual actions in simulation.

{% assign architecture = page.figures[0] %}
{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### Which lid comes after red?

In the simulated Cover Blocks task, a dual-arm robot covers three blocks from left to right with identical lids. It must then uncover them in color order, red first, green second and blue last. In episode A of Figure 4, the blocks start in that order from left to right. In B, red stays on the left and green trades places with blue. Both runs can begin with exactly the same covering strategy. Once the left lid comes off, the two closed lids give the robot no visible cue about which to open next. [Task, Table 7](https://arxiv.org/pdf/2612.18403v1#page=12) · [Two layouts, §4.4](https://arxiv.org/pdf/2612.18403v1#page=7)

A world action model learns to anticipate what the camera will see as it generates a sequence of robot commands. During covering, a good prediction of the next lid moving into place can earn a low training loss even if the model has discarded the colors underneath earlier lids. WorldMemory adds a question the robot can already answer from its experience at that point. What did the main camera see during an earlier stretch of this same attempt? [Motivation, §1](https://arxiv.org/pdf/2612.18403v1#page=1)

### Writing the observation into memory

RMBench supplies a head view and two wrist views. The frozen Wan VAE and Phoenix CS-VAE encode each 256 × 256 image separately, capturing appearance and scene structure. Each supplies a 16 × 16 × 48 array per latent slice. Concatenating channels and projecting nonoverlapping 2 × 2 patches yields 64 tokens per slice per camera. Frozen UMT5-XXL encodes the instruction in up to 128 tokens. Both transformers also receive the robot state and the most recently executed actions through cross-attention. [Inputs, §3.1](https://arxiv.org/pdf/2612.18403v1#page=3) · [Dimensions, Appendix B.1](https://arxiv.org/pdf/2612.18403v1#page=13)

The standard model keeps 64 tokens from the first main-camera image as a fixed reference, the first-frame anchor. A separate set of 128 learned tokens, each with 3,072 coordinates, initializes the changing memory. Starting in the first block of the visual transformer, called the World DiT, these tokens read the current views, the anchor and each other. An attention mask keeps noisy reconstruction targets, future scenes and proposed actions out of this update. A prediction of what a lid might reveal cannot enter memory through this route as an observation. [Figure 2a,c](https://arxiv.org/pdf/2612.18403v1#page=4)

The penultimate block supplies a normalized candidate for each token. A shared network compares the normalized previous token and candidate and outputs a single gate between zero and one. The update is **previous + gate × (candidate − previous)**. A gate near zero keeps most of the old value as the camera moves to the next lid. The gates are initialized to 0.1. On the first observation of each episode the model bypasses the gate and takes the full candidate. The last block makes the updated state available for prediction, action and recall, and the next decision inherits it. The paper does not identify a particular token that stores the location of green. [Equations 1–2](https://arxiv.org/pdf/2612.18403v1#page=3) · [Gate implementation](https://arxiv.org/pdf/2612.18403v1#page=13)

A useful comparison is [how StateWAM picks snapshots of a changing 3D map](/paper/p/2612.11841/). There the designer chooses a rule for retaining recent and visually distinct states. Here the training objective teaches the recurrent update which information to preserve in its fixed set of tokens.

### Teaching the model what happened earlier

A recall query specifies a time and supplies a noisy version of a past clip. Each clip starts at a previous memory update and samples five main-camera frames ten frames apart. All five must precede the current frame. For example, a clip starting at frame 0 uses frames 0, 10, 20, 30 and 40. On an illustrative training grid with decisions every 32 frames, this clip becomes eligible at frame 64. At frame 32 it would reveal an image from eight frames in the future. [Sampling, Eqs. 3–4](https://arxiv.org/pdf/2612.18403v1#page=4) · [Stride, Appendix B.2](https://arxiv.org/pdf/2612.18403v1#page=13)

The model divides eligible starts in chronological order into four roughly equal groups and samples one start per nonempty group. With fewer than four starts, queries can share a clip. With none, the recall loss is skipped. Each clip yields two latent slices indexed by its first and last frames. Timestamps and observation indices, both absolute within the episode and relative to the clip start, tell the model which moment to reconstruct. Four clips give 512 recall tokens. [Temporal cues, Eq. 5](https://arxiv.org/pdf/2612.18403v1#page=4)

The queries cannot read one another. Each sees its own noisy clip and memory. A common mask gives them additional clean views from the anchor alone, current cameras alone or both, each with probability 0.3. In the remaining 10% of cases memory supplies all the clean visual evidence for recall. The memory update itself always sees the available views. This distinction matters for Cover Blocks, where the first image could give away the answer. [Attention, §3.2](https://arxiv.org/pdf/2612.18403v1#page=4) · [Mask probabilities](https://arxiv.org/pdf/2612.18403v1#page=5)

For the future, each camera contributes frames at offsets 0, 4, 8 and so on through 32. The encoder produces three slices. The first stays clean, and the World DiT predicts the other two with the same layers and output head used for recall. A separate Action DiT generates 32 actions. Both transformers have 30 blocks. At each layer, the 1,024-dimensional action stream reads memory and visual features from the 3,072-dimensional world stream, including the developing future prediction. Attention in the opposite direction is blocked. Neither the future nor the action stream can read the recall queries. [Action generation, §3.2](https://arxiv.org/pdf/2612.18403v1#page=5) · [Table 9 and sampling](https://arxiv.org/pdf/2612.18403v1#page=13)

All three objectives use conditional flow matching. Mix a clean target z with Gaussian noise ε to form **(1 − σ)z + σε** and train the model to predict the velocity **ε − z**. Past and future clips share a noise level but get independent noise samples. Actions get a separate level. For each objective the model averages squared velocity error over valid coordinates, emphasizing intermediate noise levels. Of 80 possible action coordinates, the loss uses 14 with z-score normalization on RMBench and the physical robot, and seven with min–max scaling on RoboMemArena. The three losses enter the sum equally. Training advances through trajectories in order, carrying memory forward and stopping gradients between decisions. A new episode resets memory and anchor. The authors also pretrain this way on roughly 3,500 hours of InternData-A1 trajectories. Recorded views supply the recall targets without labels identifying important events. [Training, Eqs. 6–8](https://arxiv.org/pdf/2612.18403v1#page=5) · [Action coordinates, Appendix B.1](https://arxiv.org/pdf/2612.18403v1#page=13)

### Returning to the second lid

At deployment the model removes the recall queries. One pass through the current context updates memory and caches attention keys and values. Both transformers reuse the cache with memory held fixed as the solver decreases the noise level from one to zero in ten Euler steps in simulation. A longer episode leaves the number of memory tokens read at each decision unchanged. [Inference, §3.3](https://arxiv.org/pdf/2612.18403v1#page=5) · [Noise schedule, Appendix B.2](https://arxiv.org/pdf/2612.18403v1#page=13)

The released RMBench evaluator executes up to 32 controls per decision, each with 14 joint and gripper coordinates. It records the command actually submitted and keeps the latest image for the next decision. A replan request can end the chunk early. Success, a terminal signal or exhaustion of the step budget ends the rollout. The benchmark checks the task outcome. A correct second opening still leaves blue to uncover. [Control settings](https://github.com/liujiahao2077/WorldMemory/blob/main/docs/benchmarks.md) · [Evaluation loop](https://github.com/liujiahao2077/WorldMemory/blob/main/src/world_memory/evaluation.py#L42-L96) · [RMBench stopping rule](https://github.com/liujiahao2077/WorldMemory/blob/main/src/world_memory/benchmarks/prepare_rmbench_evaluation.py#L76-L90)

To test which signal drives that second opening, the authors use policies whose only visual history is the recurrent memory. This removes the shortcut through the first-frame anchor. With their own memories, A opens the middle lid and B the right lid, finding green in both. Just before this choice, the authors exchange the incoming memories once. Within each episode they hold the current observation, instruction, robot state, recent actions and denoising noise fixed. Feeding memory B into episode A sends the gripper to the right, while feeding memory A into episode B sends it to the middle. Both choices reveal blue. Each wrong reach lands precisely where green was in the other episode. [Single exchange, §4.4 and Figure 4](https://arxiv.org/pdf/2612.18403v1#page=7)

{% assign swap = page.figures[1] %}
{% include paper-figure.html figure=swap lang="en" %}

## Evidence

### How often does a memory error cost the whole task?

Table 5 changes the experiment. The authors pair 100 Cover Blocks episodes with 100 episodes of Swap T, where the robot must exchange the positions and orientations of two T-shaped blocks. They record the memory states during normal execution and rerun each episode twice. At every decision after the first, one rerun receives the other task's recorded memory at the same decision index and the other receives zeros. If the donor episode ends first, the last recorded state is reused. The robot keeps receiving its own observations and recent actions, so the scenes can diverge after a wrong move. [Repeated interventions, §4.4](https://arxiv.org/pdf/2612.18403v1#page=7)

| Simulated task, 100 episodes each | Repeated cross-task swap | Repeated zeroing |
| --- | ---: | ---: |
| Cover Blocks | 88.89% relative drop | 84.85% relative drop |
| Swap T | 70.45% relative drop | 65.91% relative drop |

The denominator is the normal success rate on the same episodes. The 88.89% drop measures the loss of full-task success under repeated interference, so it cannot tell us the chance of opening the wrong second lid after one swap. Figure 4 shows the direction of an individual error. Table 5 shows how much the two tasks depend on a usable history throughout execution. Both belong to the memory analysis conducted without memory pretraining. [Analysis setup, §4.3](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.18403v1#page=7)

### What did recall training change?

For a direct test of retention, Figure 5 goes back one step in the task and scores the **first** opening. Red on the right is covered last and stays hidden for five decisions. Red in the middle stays hidden for eleven. Red on the left disappears first, leaving the robot to cover both other blocks before it returns, a gap of sixteen decisions or 512 controls. At each gap the two policies face the same 30 episodes. Without recall training the fraction finding red first falls from 66.7% to 30.0% to 3.3%. With recall it is 100% at every gap. At the longest gap the difference is 30 correct choices versus one. [Retention test, §4.4 Q5](https://arxiv.org/pdf/2612.18403v1#page=8)

{% assign retention = page.figures[2] %}
{% include paper-figure.html figure=retention lang="en" %}

Table 3 tests full-task success across all nine RMBench tasks without memory pretraining. The base model scores 34.33%. Adding recently executed actions raises it to 52.33% and adding gated memory brings it to 59.33%. With that same recurrent architecture and the same inference inputs, recall training takes it to 81.22%, a gain of 21.89 percentage points. Adding the first-frame anchor then brings it to 85.22%. The order matters when attributing the gains. The recall comparison already gives both policies recent actions and memory, and neither yet has the anchor. Simply doubling the standard 128 memory tokens to 256 leaves success at 85.22%. [Table 3 and Figure 3](https://arxiv.org/pdf/2612.18403v1#page=6)

A separate comparison keeps the WAM backbone and changes how it stores long-term information. Retrieving features from a memory bank yields 58.67% and updating a small model at test time yields 56.78%. Compressing each past multiview observation to eight tokens yields 60.00%, compared with 85.22% for WorldMemory. The compression variant borrows an idea from MemoryWAM. The published MemoryWAM policy appears separately in the benchmark comparison below. [Alternatives, §4.3](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.18403v1#page=7)

### How far do those gains carry?

The authors fine-tune one policy per simulation benchmark, using 50 demonstrations per task on RMBench and 100 on RoboMemArena. The simulation baselines come from published results. MemoryWAM trains separately per task. The physical comparison uses the authors' own four tasks and 30 trials per task for every policy. [Benchmark protocols, §4.1](https://arxiv.org/pdf/2612.18403v1#page=5) · [Physical trials, §4.5](https://arxiv.org/pdf/2612.18403v1#page=8)

| Setting and camera views | WorldMemory evaluation | Best reported baseline | WorldMemory full-task success | Gap |
| --- | --- | --- | ---: | ---: |
| [RMBench simulation](https://arxiv.org/pdf/2612.18403v1#page=6) · two arms, head and both wrists | 9 tasks × 100 episodes | MemoryWAM 83.00% | 86.67% | +3.67 pp |
| [RoboMemArena simulation](https://arxiv.org/pdf/2612.18403v1#page=6) · front and wrist | 26 tasks × 50 episodes | Astra (Codex) 67.31% | 82.46% | +15.15 pp |
| [Physical robot](https://arxiv.org/pdf/2612.18403v1#page=8) · two arms, head and both wrists | 4 tasks × 30 trials | π0.6-Mem 40.83% | 70.83% | +30.00 pp |

Memory pretraining adds 1.45 points on RMBench and 6.61 on RoboMemArena over the respective 85.22% and 75.85% policies. On RMBench, the pretrained model completes Cover Blocks in 100 of 100 episodes but succeeds only 44 times on Observe and Pick Up and 48 times on Press Button. That perfect Cover Blocks score comes from a policy with memory pretraining. The intervention study omits this step. [Tables 1–2](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.18403v1#page=12)

In the simulated kitchen of RoboMemArena the released evaluator executes ten controls per decision, each with seven end-effector and gripper coordinates. The benchmark distinguishes finishing the task (TSR) from the average fraction of stages completed (CSR). Across tasks WorldMemory reaches 90.83% CSR. On task 4 the robot must inspect drawers and put butter into the occupied one. It completes 85% of stages on average but finishes only 36% of episodes. An agent can get much of the way through a sequence and still miss its goal. [Benchmark settings](https://github.com/liujiahao2077/WorldMemory/blob/main/docs/benchmarks.md) · [Table 8](https://arxiv.org/pdf/2612.18403v1#page=12)

{% assign robot = page.figures[3] %}
{% include paper-figure.html figure=robot lang="en" %}

On hardware the policy updates memory every 16 controls. While the robot executes 12 queued actions, the model keeps those actions fixed at the start of the new 32-step chunk and appends only the next 16. Fine-tuning samples a clean prefix of zero to twelve actions and applies the action loss to valid steps after that prefix. Four Euler steps reduce the denoising work. The paper specifies 14 supervised action coordinates. It does not report the robot model or a tactile input. [Real-time chunking, Appendix B](https://arxiv.org/pdf/2612.18403v1#page=13)

The four physical tasks test which bread has already been toasted, which tile matches a hidden die, where each block started and how many blocks each cup hides. WorldMemory scores 86.67%, 60.00%, 63.33% and 73.33% respectively. The largest margin over π0.6-Mem comes from returning the blocks (63.33% versus 23.33%). Sorting puts each block on its own color card regardless of where it started. Returning it requires the earlier association between that color and a cup. That works out to 19 successful trials out of 30 versus 7 out of 30, a gap of 40 percentage points between complete policies. [Figure 6 and Table 6](https://arxiv.org/pdf/2612.18403v1#page=8)

## Further Analysis

A useful way to train memory for a delayed choice is to ask what the model can still reconstruct while the robot is busy with another step. The single exchange in [Figure 4](https://arxiv.org/pdf/2612.18403v1#page=7) then tests whether the retained information can steer the reach.

**Limitation (my assessment).** In [Figure 5](https://arxiv.org/pdf/2612.18403v1#page=8), the longest delay always puts red on the left, so the curve combines elapsed decisions with target location and the intervening motions.

**Proposed check.** Keep red in one position, vary how many intervening actions the robot must complete, and compare first-lid accuracy with and without recall training at each delay.

### Related Papers

- [How DrillMem chooses between summaries, keyframes and video](/paper/p/2612.06747/)
- [What Native-RUA needs to remember after a grasp](/paper/p/2612.28879/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 초록 블록이 어느 뚜껑 아래 있는지 잊어도 로봇은 나머지 블록을 정확히 덮을 수 있다. 기억을 잃었다는 사실은 다시 뚜껑을 고를 때에야 드러난다.
- **기여.** WorldMemory는 다음 장면과 로봇 동작을 예측하면서 나중에 필요해질 과거 장면의 정보도 기억하도록 학습한다.
- **핵심 설계.** 하나의 visual diffusion transformer가 과거 영상 복원과 미래 예측을 함께 배운다. 실행할 때는 과거를 복원하는 질의를 빼고 128개 memory token을 갱신한다.
- **검증.** 시뮬레이션 RMBench 9개 과제에서 실행 시 입력을 고정하고 과거 복원 학습을 추가하자 평균 success rate가 59.33%에서 81.22%로 올랐다. 실물 4개 과제에서 전체 모델은 평균 70.83%, π0.6-Mem은 40.83%였다.
- **한계.** 실물 실험에서는 policy 전체를 바꿔 비교했다. 로봇이 한 번의 선택에서 기억에 얼마나 의존하는지 분리해 살펴본 실험은 시뮬레이션에서 진행했다.

{% assign architecture = page.figures[0] %}
{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 빨강을 찾은 다음에는 어느 뚜껑을 열까?

시뮬레이션 과제 Cover Blocks에서 양팔 로봇은 왼쪽부터 차례로 블록 세 개를 똑같이 생긴 뚜껑으로 덮는다. 다시 열 때는 빨강, 초록, 파랑 순서를 지켜야 한다. Figure 4의 episode A에서는 왼쪽부터 빨강, 초록, 파랑 순으로 놓여 있다. B에서는 빨강만 왼쪽에 그대로 두고 초록과 파랑의 자리를 바꿨다. 처음에는 두 경우 모두 같은 순서로 덮으면 된다. 왼쪽 뚜껑을 들어 빨강을 찾고 나면 닫혀 있는 나머지 두 뚜껑의 생김새만으로는 다음에 어디로 손을 뻗어야 할지 알 수 없다. [과제 목표, Table 7](https://arxiv.org/pdf/2612.18403v1#page=12) · [두 장면, §4.4](https://arxiv.org/pdf/2612.18403v1#page=7)

World action model은 로봇이 수행할 일련의 동작과 그 과정에서 카메라에 보일 장면을 함께 예측한다. 블록을 덮는 동안에는 이미 덮어 놓은 블록의 색을 잊더라도 다음 뚜껑이 어디로 움직일지 잘 맞히면 작은 loss를 얻을 수 있다. WorldMemory는 이때 한 가지를 더 묻는다. 로봇이 지금까지 이 과제를 수행하면서 주 카메라로 본 장면을 특정 시점으로 돌아가 복원할 수 있을까? [연구 동기, §1](https://arxiv.org/pdf/2612.18403v1#page=1)

### 지금 본 장면을 어떻게 기억에 쓸까?

RMBench의 영상은 머리와 양쪽 손목에 있는 카메라 세 대에서 온다. 가중치를 고정한 Wan VAE와 Phoenix CS-VAE가 카메라별 256 × 256 영상을 받아 각각 외형과 장면 구조를 표현한다. 두 encoder가 시간축의 한 단위인 latent slice마다 16 × 16 × 48 배열을 하나씩 만든다. 두 배열을 채널 방향으로 이어 붙이고 겹치지 않는 2 × 2 patch 단위로 투영하면 카메라 한 대의 slice마다 64개 token이 생긴다. 가중치를 고정한 UMT5-XXL은 지시문을 최대 128개 token으로 바꾼다. 두 transformer는 지시문과 로봇 상태, 가장 최근에 실제로 수행한 동작을 cross-attention으로 읽는다. [입력, §3.1](https://arxiv.org/pdf/2612.18403v1#page=3) · [차원, Appendix B.1](https://arxiv.org/pdf/2612.18403v1#page=13)

기본 모델은 주 카메라의 첫 화면을 64개 token으로 보관하고 이후 장면과 비교할 기준으로 쓴다. 이를 first-frame anchor라고 부른다. 별도로 매번 바뀌는 기억은 학습한 3,072차원 token 128개로 초기화한다. 시각 정보를 처리하는 World DiT의 첫 블록부터 이 token들은 현재 영상, anchor, 다른 memory token을 읽는다. 이때 attention mask가 잡음을 섞은 과거 복원 대상, 미래 영상, 생성 중인 동작으로 향하는 경로를 막는다. 예를 들어 뚜껑 아래 있을 것이라고 모델이 예측한 색을 이 경로로 읽어 실제로 관측한 것처럼 기억에 쓰는 일은 막을 수 있다. [Figure 2a,c](https://arxiv.org/pdf/2612.18403v1#page=4)

World DiT는 끝에서 두 번째 블록의 출력을 정규화해 token마다 새 후보를 만든다. 모든 token이 공유하는 신경망은 정규화한 이전 값과 후보를 비교해 0과 1 사이의 값인 gate를 하나씩 출력한다. 새 값은 **이전 값 + gate × (후보 − 이전 값)**으로 계산한다. 카메라가 다음 뚜껑으로 옮겨 가도 gate가 0에 가까운 token에는 앞선 값이 대부분 남는다. 학습을 시작할 때 gate는 0.1로 초기화한다. 각 episode의 첫 관측에서는 gate를 거치지 않고 후보를 그대로 쓴다. 마지막 블록에서는 과거 복원과 미래 예측, 동작 생성이 모두 갱신된 기억을 읽고, 다음 판단 때 이 기억을 이어받는다. 논문은 어느 token에 초록의 위치가 담겼는지까지 밝히지는 않았다. [식 1–2](https://arxiv.org/pdf/2612.18403v1#page=3) · [Gate 구현](https://arxiv.org/pdf/2612.18403v1#page=13)

[StateWAM에서 변화하는 3D 지도의 snapshot을 고르는 방식](/paper/p/2612.11841/)과 비교해 볼 수 있다. StateWAM은 최근 장면과 서로 차이가 큰 과거 장면을 남기는 규칙을 설계한다. WorldMemory는 고정된 수의 token을 반복해서 갱신할 때 어떤 정보를 보존할지 학습 목표를 통해 가르친다.

### 과거 장면을 복원하도록 가르치는 방법

과거를 복원해 달라는 질의인 recall query에는 시점 정보와 잡음을 섞은 과거 영상 구간을 넣는다. 구간 하나는 과거에 기억을 갱신했던 시점에서 시작해 주 카메라 영상을 10 frame 간격으로 다섯 장 뽑아 만든다. 다섯 장 모두 현재보다 앞서야 한다. 예를 들어 0번 frame에서 시작하면 0, 10, 20, 30, 40번을 쓴다. 0번부터 32 frame 간격으로 판단한다고 가정하면 64번 시점에서 이 구간을 처음 쓸 수 있다. 32번 시점에는 8 frame 뒤에야 볼 수 있는 장면이 섞여 있기 때문이다. [표집 조건, 식 3–4](https://arxiv.org/pdf/2612.18403v1#page=4) · [시간 간격, Appendix B.2](https://arxiv.org/pdf/2612.18403v1#page=13)

모델은 조건을 만족하는 시작점을 시간순으로 나열하고 개수가 비슷하도록 네 묶음으로 나눈 뒤, 비어 있지 않은 묶음마다 시작점을 하나씩 뽑는다. 시작점이 네 개보다 적으면 여러 질의가 같은 구간을 쓸 수 있다. 아직 완성된 구간이 없으면 복원 loss를 계산하지 않는다. 영상 다섯 장은 첫 장과 마지막 장의 시점이 붙은 latent slice 두 개가 된다. Episode 시작부터 흐른 시간과 관측 순번, 그리고 각 값이 구간 시작점과 얼마나 차이 나는지를 함께 입력해 어느 때의 장면을 복원할지 알려 준다. 이렇게 네 구간을 합치면 recall token이 512개가 된다. [시점 정보, 식 5](https://arxiv.org/pdf/2612.18403v1#page=4)

네 질의는 서로 볼 수 없고 각자 잡음을 섞은 자기 구간과 memory를 읽는다. 여기에 잡음이 없는 시각 정보를 얼마나 더 보여줄지는 네 질의에 공통으로 적용하는 mask가 결정한다. 첫 화면만, 현재 영상만, 둘 다 추가로 볼 확률이 각각 30%다. 나머지 10%에서는 memory만이 잡음 없는 시각 정보를 제공한다. 기억 자체를 갱신하는 쪽에서는 언제나 사용 가능한 영상을 모두 본다. 첫 화면에 블록 색과 위치가 그대로 드러나는 Cover Blocks에서는 두 경로의 차이가 중요하다. [Attention 범위, §3.2](https://arxiv.org/pdf/2612.18403v1#page=4) · [Mask 확률](https://arxiv.org/pdf/2612.18403v1#page=5)

미래 예측에는 각 카메라에서 현재를 0으로 두고 4, 8, …, 32 frame 뒤까지 뽑은 영상을 쓴다. Encoder가 만든 세 slice 가운데 현재에 해당하는 첫 번째는 그대로 두고 나머지 두 개를 예측한다. World DiT는 과거를 복원할 때와 같은 층과 출력부를 쓴다. 별도의 Action DiT는 32단계의 동작을 생성한다. 두 transformer 모두 블록이 30개다. 1,024차원의 Action DiT가 매 층에서 3,072차원의 World DiT가 만든 기억과 시각 특징을 읽는다. 예측 중인 미래 장면의 특징도 여기에 포함된다. 반대 방향의 attention은 막혀 있다. 미래 영상과 동작을 생성하는 두 경로 모두 recall query는 볼 수 없다. [동작 생성, §3.2](https://arxiv.org/pdf/2612.18403v1#page=5) · [구조와 표집, Table 9](https://arxiv.org/pdf/2612.18403v1#page=13)

세 목표 모두 conditional flow matching으로 학습한다. 정답 z에 Gaussian noise ε를 섞어 **(1 − σ)z + σε**를 입력하고 속도 **ε − z**를 맞힌다. 과거와 미래 영상에는 잡음의 세기를 같게 두고 실제 잡음은 독립적으로 뽑는다. 동작에는 잡음의 세기부터 별도로 뽑는다. 각 목표에서 유효한 좌표만 대상으로 속도 예측 오차의 제곱을 평균하며, 잡음 세기가 중간일 때 가중치를 높인다. 가능한 동작 좌표 80개 중 RMBench와 실물에서는 14개를 z-score로 정규화하고, RoboMemArena에서는 7개를 min–max 방식으로 정규화해 loss에 쓴다. 이렇게 구한 세 loss를 같은 비중으로 더한다. 학습할 때는 trajectory를 시간순으로 읽으면서 기억을 다음 판단으로 넘기되 판단 사이에 gradient는 끊는다. 새 episode가 시작되면 memory와 anchor를 모두 초기화한다. 저자들은 같은 방식으로 InternData-A1의 약 3,500시간 분량 로봇 동작을 사전학습에 썼다. 무엇을 기억해야 하는지 따로 표시할 필요 없이 녹화해 둔 영상이 정답이 된다. [학습, 식 6–8](https://arxiv.org/pdf/2612.18403v1#page=5) · [동작 좌표, Appendix B.1](https://arxiv.org/pdf/2612.18403v1#page=13)

### 다시 두 번째 뚜껑을 고르는 순간으로

실행할 때는 recall query를 뺀다. 현재 관측과 이전 기억 등을 한 번 처리해 기억을 갱신하고 각 층의 attention key와 value를 저장한다. 두 transformer는 이 값을 재사용한다. 시뮬레이션에서는 기억을 고정한 채 Euler 적분을 10번 수행하며 잡음 세기를 1에서 0으로 낮춘다. Episode가 길어져도 판단 한 번에 읽어야 하는 memory token 수는 같다. [Inference, §3.3](https://arxiv.org/pdf/2612.18403v1#page=5) · [적분 방식, Appendix B.2](https://arxiv.org/pdf/2612.18403v1#page=13)

저자들이 공개한 RMBench 평가 코드에서는 한 번 판단할 때 관절과 그리퍼 좌표 14개로 구성된 명령을 최대 32단계까지 실행한다. 매 단계 실제로 전달한 명령을 기록하고 최신 영상을 다음 판단에 쓸 입력으로 남긴다. 환경에서 재계획을 요청하면 남은 동작을 중단하고 다음 판단으로 넘어간다. 과제 성공 신호나 종료 신호를 받거나 허용된 단계 수를 다 쓰면 rollout이 끝난다. 과제의 성공 여부는 benchmark가 판정한다. 두 번째 뚜껑을 제대로 골라도 마지막으로 파랑을 찾는 일이 남아 있다. [제어 설정](https://github.com/liujiahao2077/WorldMemory/blob/main/docs/benchmarks.md) · [평가 코드](https://github.com/liujiahao2077/WorldMemory/blob/main/src/world_memory/evaluation.py#L42-L96) · [RMBench 종료 조건](https://github.com/liujiahao2077/WorldMemory/blob/main/src/world_memory/benchmarks/prepare_rmbench_evaluation.py#L76-L90)

두 번째 뚜껑을 고를 때 어떤 신호를 따르는지 확인하기 위해 저자들은 과거 시각 정보를 recurrent memory로만 받는 policy를 썼다. 첫 화면을 담은 anchor에서 정답을 읽을 가능성을 없앤 조건이다. 자기 기억을 쓰면 A는 가운데, B는 오른쪽 뚜껑을 열어 둘 다 초록을 찾는다. 이번에는 두 번째로 열기 직전에 이전 판단에서 넘어온 두 기억을 한 번 맞바꾼다. 각 episode 안에서 현재 관측, 지시문, 로봇 상태, 최근 동작과 denoising에 쓰는 잡음은 고정한다. A에 B의 기억을 주면 그리퍼가 오른쪽으로 향하고, B에 A의 기억을 주면 가운데로 향한다. 둘 다 파랑이 나온다. 잘못 고른 위치가 각각 상대방 장면에서 초록이 있던 위치와 정확히 일치한다. [한 번의 기억 교환, §4.4와 Figure 4](https://arxiv.org/pdf/2612.18403v1#page=7)

{% assign swap = page.figures[1] %}
{% include paper-figure.html figure=swap lang="ko" %}

## 검증 결과

### 기억을 계속 바꾸면 과제 전체의 성공률은 얼마나 떨어질까?

Table 5에서는 실험 조건을 바꾼다. Cover Blocks 100개 episode를 Swap T 100개 episode와 하나씩 짝짓는다. Swap T는 T자 블록 두 개를 들어 원래 위치와 방향을 서로 바꾸는 과제다. 정상 실행 때의 memory를 기록한 뒤 같은 episode를 두 번씩 다시 실행한다. 첫 판단이 끝난 뒤부터 매번 한쪽 실험에서는 상대 과제의 같은 순번에 기록한 기억을 입력하고, 다른 실험에서는 기억을 모두 0으로 만든다. 상대편이 먼저 끝났으면 마지막으로 기록한 상태를 계속 넣는다. 로봇이 자기 관측과 최근 실행한 동작은 계속 받으므로 한 번 잘못 움직인 뒤부터는 정상 실행과 다른 장면이 펼쳐질 수 있다. [반복 개입, §4.4](https://arxiv.org/pdf/2612.18403v1#page=7)

| 시뮬레이션 과제별 100회 | 매번 상대 과제의 기억을 입력 | 매번 기억을 0으로 초기화 |
| --- | ---: | ---: |
| Cover Blocks | 88.89% 상대 감소 | 84.85% 상대 감소 |
| Swap T | 70.45% 상대 감소 | 65.91% 상대 감소 |

분모는 같은 episode들을 정상 실행했을 때의 success rate다. 88.89%는 반복해서 개입했을 때 과제 전체의 성공률이 줄어든 비율이므로, 한 번 기억을 바꿨을 때 두 번째 뚜껑을 잘못 고를 확률은 이 값으로 알 수 없다. Figure 4는 한 번 잘못 고를 때 어떤 방향으로 손을 뻗는지 보여준다. Table 5는 두 과제를 끝까지 수행하는 동안 로봇이 제 기억에 얼마나 의존하는지 보여준다. 두 실험 모두 memory 사전학습을 거치지 않은 모델로 진행했다. [분석 조건, §4.3](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 5](https://arxiv.org/pdf/2612.18403v1#page=7)

### 과거 복원 학습으로 무엇이 달라졌을까?

Figure 5에서는 기억이 얼마나 오래 유지되는지 살펴보기 위해 한 단계 앞선 **첫 번째 뚜껑 선택**을 채점한다. 빨강이 오른쪽에 있으면 마지막으로 덮으므로 5번 판단한 뒤 돌아오고, 가운데라면 그사이에 11번 판단한다. 왼쪽이면 제일 먼저 덮는다. 나머지 두 블록을 모두 덮고 돌아오기까지 16번의 판단, 즉 512번의 제어 단계를 거친다. 두 policy는 각 간격에서 같은 30개 episode를 수행한다. 과거 복원 학습을 빼면 첫 선택에서 빨강을 찾는 비율이 66.7%, 30.0%, 3.3%로 떨어진다. 복원 학습을 하면 세 조건 모두 100%다. 가장 긴 간격에서 복원 학습을 한 policy는 30회 모두 빨강을 찾았고, 빼고 학습한 policy는 1회만 찾았다. [기억 유지 실험, §4.4 Q5](https://arxiv.org/pdf/2612.18403v1#page=8)

{% assign retention = page.figures[2] %}
{% include paper-figure.html figure=retention lang="ko" %}

Table 3에서는 memory 사전학습을 하지 않은 채 RMBench 9개 과제를 끝까지 수행한 성공률을 비교한다. 기본 모델은 34.33%다. 최근에 실제 수행한 동작을 추가로 입력하면 52.33%, gate로 갱신하는 기억까지 넣으면 59.33%가 된다. 여기서 recurrent architecture와 실행 시 입력은 그대로 두고 과거 복원을 학습시키면 21.89%p 오른 81.22%에 도달한다. 마지막으로 첫 화면을 담은 anchor까지 추가하면 85.22%다. 각 구성 요소의 효과를 해석할 때는 이 순서가 중요하다. 복원 학습의 유무를 비교하는 두 policy는 모두 최근 동작과 기억을 받고 아직 anchor는 받지 않는다. 별도로 기본 설정의 memory token을 128개에서 256개로 두 배 늘려도 85.22%로 결과는 같았다. [Table 3과 Figure 3](https://arxiv.org/pdf/2612.18403v1#page=6)

별도 실험에서는 WAM backbone을 고정하고 장기 기억을 보관하는 방식만 바꿨다. Memory bank에서 특징을 검색하면 58.67%, 실행 중에 작은 모델의 가중치를 갱신하면 56.78%였다. 매번 여러 카메라로 본 장면을 각각 8개 token으로 압축해 쌓아 두는 방식은 60.00%, WorldMemory는 85.22%였다. 이 압축 방식에는 MemoryWAM의 아이디어를 빌려 왔다. MemoryWAM의 원 논문이 보고한 policy 성능은 아래 benchmark 비교에 따로 나온다. [대안 설계, §4.3](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.18403v1#page=7)

### 다른 과제와 실물 로봇에서도 효과가 이어질까?

저자들은 시뮬레이션 benchmark마다 policy를 하나씩 fine-tuning했다. 과제당 시연 수는 RMBench 50개, RoboMemArena 100개다. 시뮬레이션 baseline은 기존에 공개된 결과를 인용했다. 이 가운데 MemoryWAM은 과제별로 따로 학습했다. 실물에서는 저자들이 설계한 4개 과제를 각 policy로 과제당 30회씩 실행했다. [Benchmark 구성, §4.1](https://arxiv.org/pdf/2612.18403v1#page=5) · [실물 실험, §4.5](https://arxiv.org/pdf/2612.18403v1#page=8)

| 환경과 카메라 위치 | WorldMemory 평가 횟수 | 가장 높은 baseline | WorldMemory 과제 성공률 | 차이 |
| --- | --- | --- | ---: | ---: |
| [RMBench 시뮬레이션](https://arxiv.org/pdf/2612.18403v1#page=6) · 양팔, 머리와 양 손목 | 9개 과제 × 100회 | MemoryWAM 83.00% | 86.67% | +3.67%p |
| [RoboMemArena 시뮬레이션](https://arxiv.org/pdf/2612.18403v1#page=6) · 정면과 손목 | 26개 과제 × 50회 | Astra (Codex) 67.31% | 82.46% | +15.15%p |
| [실물 로봇](https://arxiv.org/pdf/2612.18403v1#page=8) · 양팔, 머리와 양 손목 | 4개 과제 × 30회 | π0.6-Mem 40.83% | 70.83% | +30.00%p |

Memory 사전학습을 더한 효과는 RMBench에서 85.22% 대비 1.45%p, RoboMemArena에서 75.85% 대비 6.61%p였다. 사전학습을 거친 모델은 RMBench의 Cover Blocks를 100회 모두 성공했다. 반면 Observe and Pick Up은 44회, Press Button은 48회만 성공했다. Cover Blocks에서 100회를 모두 성공한 모델은 앞의 기억 교환 실험과 학습 조건이 다르다. [Tables 1–2](https://arxiv.org/pdf/2612.18403v1#page=6) · [Table 7](https://arxiv.org/pdf/2612.18403v1#page=12)

주방을 시뮬레이션한 RoboMemArena에서는 저자들의 공개 평가 코드가 한 번 판단할 때 end-effector와 그리퍼를 제어하는 7차원 명령을 10단계씩 실행한다. 이 benchmark는 과제를 끝까지 마친 비율(TSR)과 각 episode에서 완료한 단계의 비율을 평균한 값(CSR)을 구분한다. WorldMemory의 전체 CSR은 90.83%다. 과제 4에서는 서랍들을 살펴본 뒤 이미 물건이 든 서랍에 버터를 넣어야 한다. 평균적으로 단계의 85%를 마쳤는데도 과제를 끝까지 성공한 비율은 36%였다. 순서대로 여러 단계를 수행하고도 최종 목표를 놓치는 경우가 있음을 보여준다. [Benchmark 설정](https://github.com/liujiahao2077/WorldMemory/blob/main/docs/benchmarks.md) · [Table 8](https://arxiv.org/pdf/2612.18403v1#page=12)

{% assign robot = page.figures[3] %}
{% include paper-figure.html figure=robot lang="ko" %}

실물에서는 16단계마다 기억을 갱신한다. 로봇이 이미 대기열에 있는 12개 동작을 실행하는 동안 모델은 이 12개를 새 32단계 action chunk의 앞부분에 고정하고 그다음 16개 동작만 대기열에 추가한다. Fine-tuning에서는 앞에 고정할 길이를 0부터 12까지 뽑아 해당 구간은 잡음을 섞지 않고, 그 뒤 유효한 동작에만 action loss를 적용한다. Euler 적분을 4번으로 줄여 denoising 계산량도 줄인다. 실물에서 학습에 쓴 동작 좌표는 14개다. 로봇 기종이나 촉각 입력에 대한 보고는 없다. [실시간 동작 생성, Appendix B](https://arxiv.org/pdf/2612.18403v1#page=13)

실물 4개 과제에서는 어느 빵을 이미 구웠는지, 가려진 주사위와 맞는 마작패가 무엇인지, 각 블록이 처음에 어디에 있었는지, 컵마다 블록이 몇 개 숨었는지를 기억해야 한다. WorldMemory의 성공률은 순서대로 86.67%, 60.00%, 63.33%, 73.33%다. π0.6-Mem과 가장 큰 차이가 난 과제는 블록을 원위치에 돌려놓는 과제로, 각각 63.33%와 23.33%였다. 처음에 어디에 있던 블록이든 색상별로 분류하고 나면 같은 색 카드 위에 놓인다. 원래 자리로 돌려놓으려면 그 색이 처음에 어느 컵에 가려져 있었는지 기억해야 한다. 보고한 성공률을 횟수로 환산하면 WorldMemory는 30회 중 19회, π0.6-Mem은 30회 중 7회에 성공했다. 두 policy 전체를 비교했을 때 40%p 차이다. [Figure 6과 Table 6](https://arxiv.org/pdf/2612.18403v1#page=8)

## 추가 분석

나중에 필요한 정보를 기억하도록 가르칠 때는 로봇이 다른 동작을 하는 동안에도 앞선 장면을 얼마나 복원할 수 있는지 학습 목표로 쓸 수 있다. 이어서 [Figure 4](https://arxiv.org/pdf/2612.18403v1#page=7)처럼 기억을 한 번 교환해 보면 남겨 둔 정보가 실제로 손을 뻗는 방향을 결정하는지 확인할 수 있다.

**한계(필자의 판단).** [Figure 5](https://arxiv.org/pdf/2612.18403v1#page=8)에서 가장 오래 기다려야 하는 조건은 언제나 빨강이 왼쪽에 있어, 그래프에는 판단 횟수와 함께 목표 위치와 그사이에 수행한 동작의 영향이 섞여 있다.

**확인 제안.** 빨강의 위치를 한곳에 고정하고 중간에 수행할 동작 수를 바꿔 가며 각 간격에서 복원 학습 유무에 따른 첫 뚜껑 선택 정확도를 비교해 볼 수 있다.

### 관련 논문

- [DrillMem이 사건 요약과 핵심 프레임, 동영상 중에서 고르는 방식](/paper/p/2612.06747/)
- [Native-RUA가 물체를 집은 뒤에도 기억해야 하는 정보](/paper/p/2612.28879/)
