---
layout: paper-brief
nav_exclude: true
section: paper
title: "WeaveWAM: Weaving Public Human and Robotic Data into a Causal World Action Model"
description: "How does WeaveWAM reuse a visual goal across seven action chunks? A dual-arm robot cleared the desk in 16 of 20 trials. All four failures came at pen insertion."
paper_id: arxiv:2612.48085
permalink: /paper/p/2612.48085/
comment_id: paper-2612.48085
date: 2027-01-01
published_on: 2026-12-30
language: en
comments: true
authors: [Guanjie Chen, Runjia Qian, Zile Wang, Kai Zou, Jiaxing Li, Fan Wu, Yuhan Zhou, Boyi Jiang, Yunyi Li, Yuzhong Wu, Fan Xie, Yaokun Li, Xingyu Lai, Jihai Zhang, Zidong Wang, Ping Liu, Jingqi Tong, Yurong Mou, Zexiang Liu, Fei Kang, Mengyin An, Jiancheng He, Hua Xue, Bolun Wang, Yu Cheng, Yang Liu, Yaohui Wang, Yangguang Li]
affiliations: [Riemann Dynamics, Shanghai Jiao Tong University, University of Science and Technology of China, Nanyang Technological University, Tsinghua University, Fudan University, The Chinese University of Hong Kong]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.48085v1
aliases: [WeaveWAM]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.48085v1
  - label: Project
    url: https://guanjiechen118.github.io/WeaveWAM/
summary: "WeaveWAM reads three cameras for each 16-action chunk while reusing one visual goal for seven chunks on a physical robot. It completed 16 of 20 desk organization trials, with all four failures at the final pen insertion."
summary_ko: "실물 양팔 로봇에서 WeaveWAM은 16개 명령을 묶은 action chunk마다 카메라 세 대의 영상을 새로 읽고, 일곱 chunk 동안 같은 visual goal을 쓴다. 책상 정리 20회 중 16회를 마쳤고 실패한 4회는 모두 마지막 펜 삽입에서 막혔다."
paper_format: method
paper_tags: [domain.robotics, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, goal.inference-acceleration, goal.success-improvement]
featured_tags: [family.wam, datasource.human-video, acceleration.caching, bench.robotwin-2-0, metric.real-robot-success-rate]
conditions:
  - label: LingBot-Video-MoE-30B-A3B with a causal mask and a dedicated action branch
    source: "§§2.1, 2.4, 3.1 · Figs. 2, 3, 9 · Eqs. 4–7"
    tags: [methodrole.proposed-method, family.wam, modelscope.generalist-model, lineage.pretrained, lineage.world-model, adapt.module-addition, backbone.dit, backbone.mixture-of-experts, mechanism.rectified-flow, objective.velocity-prediction, objective.reconstruction, objective.forward-dynamics, trainstage.pretraining, taskgen.video-prediction, execution.action-chunking]
  - label: Frozen Qwen3-VL encoder for visual and language context
    source: "§§2.1.1, 2.4, 3.3 · Table 2"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, modality.rgb, modality.language]
  - label: Stage 1 head motion compensation and held-out wrist and finger forecasts
    source: "§§2.2–2.5 · Figs. 4–8 · Eqs. 2–3 · Table 9"
    tags: [methodrole.proposed-method, trainstage.pretraining, datasource.human-video, datasource.real-world-data, resourcerole.training-source, dataunit.video-clip, annotation.pseudo-label, dataquality.label-quality, probe.independent-judge, armcount.bimanual, frame.camera-frame, evalenv.offline-replay, protocol.open-loop-prediction, exposure.held-out, metric.pose-error]
    sensors:
      - [modality.rgb, cameraview.egocentric, cameraview.head-camera, origin.measured, use.policy-input]
  - label: Stage 2 human finger aperture mapping alongside glove and handheld gripper data
    source: "§§3.2–3.3 · Eq. 8 · Tables 1, 10"
    tags: [methodrole.proposed-method, trainstage.pretraining, transfer.cross-embodiment-transfer, traincoverage.multi-embodiment-training, datasource.human-video, datasource.human-demonstrations, resourcerole.training-source, alignment.cross-embodiment, annotation.action-label]
  - label: Stage 2 simulated manipulation demonstrations from LIBERO, RoboCasa and RoboTwin 1.0
    source: "§3.2 · Tables 1, 10"
    tags: [trainstage.pretraining, datasource.simulation-data, bench.libero, resourcerole.training-source, traincoverage.multi-domain-training]
  - label: Stage 2 public robot trajectories including OpenX DROID and DROID Panda
    source: "§3.2 · Tables 1, 10"
    tags: [trainstage.pretraining, datasource.robot-demonstrations, datasource.real-world-data, datasetname.droid, datasetname.open-x-embodiment, resourcerole.training-source, traincoverage.multi-embodiment-training]
  - label: Stage 3 observed end-effector trajectories across 17 robot and UMI sources
    source: "§§3.2–3.3 · Tables 1, 2, 11"
    tags: [methodrole.proposed-method, armcount.single-arm, armcount.bimanual, adapt.adapter-tuning, adapt.full-fine-tuning, action.cartesian-pose, action.gripper-command, dataunit.trajectory, traincoverage.multi-embodiment-training, split.episode-split, resourcerole.training-source]
  - label: RoboTwin 2.0 clean and randomized ALOHA-AgileX rollouts with task-specific recovery
    source: "§4.1 · Tables 3, 4, 12–14 · Appendix C"
    tags: [methodrole.proposed-method, family.wam, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, trainstage.post-training, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.receding-horizon, inference.sampling, agent.failure-recovery, object.occlusion, object.tight-tolerance, robust.visual-shift, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: RoboTwin 2.0 reported WAM baselines including Kairos and WorldBridge
    source: "Table 4"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.robotwin-2-0, metric.success-rate]
  - label: RoboTwin 2.0 reported VLA baseline π0.5
    source: "Table 4"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, bench.robotwin-2-0, metric.success-rate]
  - label: RoboDojo ARX-X5 history memory with supplementary demonstrations
    source: "§4.2 · Fig. 10 · Tables 5, 15–16"
    tags: [methodrole.proposed-method, family.wam, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, trainstage.post-training, evalcoverage.multi-task-evaluation, modality.language, modality.proprioception, cameraview.multi-view, agent.episodic-memory, scenario.long-horizon, scenario.multi-stage, action.cartesian-pose, execution.closed-loop, execution.receding-horizon, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: RoboDojo matched trials with three static command corrections
    source: "§4.2 · Tables 5–6"
    tags: [methodrole.ablation, evalenv.simulation, sim.isaac-sim, bench.robodojo, ablation.frozen-policy, task.button-pressing, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate, metric.intervention-rate]
  - label: One RTX 5090 with W4A16 and two goal refresh settings on six recordings
    source: "§5.2 · Fig. 11 · Table 7"
    tags: [methodrole.proposed-method, family.wam, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, inference.multi-step, acceleration.quantization, acceleration.caching, acceleration.compilation, metric.memory-footprint, metric.latency, metric.throughput]
  - label: Tianji Marvin dual-arm desk organization and ordered cube stacking at 30 Hz
    source: "§§5.1–5.3 · Table 8 · Fig. 12"
    tags: [methodrole.proposed-method, family.wam, evalenv.real-robot, trainstage.post-training, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, armcount.bimanual, eef.parallel-gripper, task.grasping, task.pick-and-place, task.insertion, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, object.tight-tolerance, cameraview.multi-view, modality.language, execution.closed-loop, execution.action-chunking, acceleration.quantization, acceleration.caching, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: Riemann-1.0 physical WAM baseline from the cited study
    source: "Table 8 · Ref. 74"
    tags: [methodrole.baseline, family.wam, evalenv.real-robot, armcount.bimanual, metric.success-rate, metric.task-score]
  - label: Physical π0.5 baseline reported by Riemann-1.0
    source: "Table 8 · Ref. 74"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.real-robot, armcount.bimanual, metric.success-rate, metric.task-score]
figures:
  - image: /paper/p/2612.48085/images/goal-mask.png
    alt:
      en: "A cached goal guides action generation. An eight-row attention mask shows the inputs available to each prediction."
      ko: "저장해 둔 goal로 action을 생성하는 경로와 각 예측이 읽을 수 있는 입력을 표시한 여덟 행의 attention mask."
    caption:
      en: "Read the last two rows from left to right. The red cross blocks the noisy action from seeing the next video latent. The green row below can read the clean action. White dots mark connections dropped on 10% of draws."
      ko: "아래 두 행을 왼쪽부터 읽어 보자. 빨간 가위표가 noisy action에서 다음 video latent로 가는 경로를 막는다. 그 아래 초록색 행은 clean action을 읽을 수 있다. 흰 점은 학습 표본의 10%에서 끊는 연결이다."
    locator: "Fig. 9 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.48085v1#page=11
  - image: /paper/p/2612.48085/images/goal-runtime.png
    alt:
      en: "One visual goal spans seven blocks. The action branch runs in all ten Euler steps of a block and the video branch runs in the first."
      ko: "한 visual goal이 일곱 block에 걸쳐 쓰인다. 한 block의 Euler step 열 번 중 action branch는 매번, video branch는 첫 번째에 동작한다."
    caption:
      en: "The top row groups the commands sent to the arms into seven blocks. The lower panel expands one block into ten evaluations of the model, all refining the same sixteen commands. The dashed green bar marks reuse of the observation cache."
      ko: "위쪽 한 칸은 팔에 보낼 명령 16개를 담는다. 아래쪽은 그 한 칸을 만드는 모델 계산 열 번을 펼쳐 놓은 것이다. 초록색 점선 구간에서 관측을 담은 cache를 재사용한다."
    locator: "Fig. 11 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.48085v1#page=18
  - image: /paper/p/2612.48085/images/physical-rollouts.png
    alt:
      en: "A robot stacks four colored cubes. In another trial it boxes a cube, napkins, a toy and tape, then turns a pen upright and lowers it into a holder."
      ko: "네 색 블록을 쌓는 로봇과 별도 실험에서 블록, 냅킨, 장난감, 테이프를 상자에 넣고 펜을 세워 꽂는 로봇."
    caption:
      en: "Read the lower three strips as one successful trial. The left gripper finishes with the tape. Follow the right gripper from the pen grasp through alignment and release. Table 8 counts attempts that stopped at insertion as failures."
      ko: "아래 세 줄이 책상 정리에 성공한 한 번의 시도다. 왼쪽 gripper가 테이프를 넣고 나면 오른쪽 gripper가 펜을 잡아 정렬하고 놓는 과정을 따라갈 수 있다. Table 8에서는 삽입에 실패한 시도를 전체 실패로 센다."
    locator: "Fig. 12 · PDF p. 20"
    source: https://arxiv.org/pdf/2612.48085v1#page=20
---

## At a Glance

- **Problem.** A robot aligning a pen with a holder needs a fresh view of the tip. Generating a whole video of the next movement delays the command that could correct the alignment.
- **Contribution.** WeaveWAM learns from public human and robot data, then adapts to individual platforms. On the physical robot it generates one local visual goal for seven action chunks.
- **Novelty.** During training, the next video latent can read the demonstrated action. The action predictor sees the goal and the observed history while the attention mask hides that next latent.
- **Evidence.** With periodic goal updates on one RTX 5090, the system produced 37.76 actions per second on recorded trajectories. On hardware it completed 18 of 20 towers and 16 of 20 desk tasks.
- **Limitation.** All four desk failures came at pen insertion. The hardware trials tested one refresh schedule, leaving open whether a newer goal would have helped.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What changes as the pen approaches the holder?

In the desk trial in Figure 12, the left gripper puts a yellow cube, a packet of napkins, a toy and a roll of tape into a box. The right gripper picks up a pen, turns it upright, lines it up with a black holder and lowers it before releasing. The four objects can go into the box in any order. The pen must go into the holder. A single instruction covers the whole sequence. What does the robot need to recompute between lifting the pen and lowering it? [Task definition, §5.3](https://arxiv.org/pdf/2612.48085v1#page=19) · [Successful rollout, Fig. 12b](https://arxiv.org/pdf/2612.48085v1#page=20)

The Tianji Marvin has two seven-joint arms with parallel-jaw grippers. A RealSense D435 looks down on the desk and a D405 rides on each wrist. The policy gets RGB from all three, joint proprioception and the instruction. A frozen Wan video autoencoder compresses the views into a 480-token representation. The instruction is encoded offline, so the robot can run without keeping the Qwen3-VL encoder in GPU memory. The physical policy receives no force or tactile measurements. [Hardware and runtime, §§5.1–5.2](https://arxiv.org/pdf/2612.48085v1#page=18) · [Inputs, §5.3](https://arxiv.org/pdf/2612.48085v1#page=19)

There are two useful pictures of the future here. A **visual goal** describes where the task should get to over a local interval. The **next video latent** represents what the scene will look like after a particular motion. For example, the goal could show the pen upright while a motion that undershoots the holder would leave its tip off center. This is an illustration of the distinction. The photographs show the actual trajectory, and the paper gives no sequence of decoded goals for that trial. [Factorization, Eq. 7](https://arxiv.org/pdf/2612.48085v1#page=11)

### How a demonstration teaches both pictures

WeaveWAM starts from LingBot-Video-MoE-30B-A3B. Its video transformer routes each token to eight of 128 experts plus a shared expert, activating roughly three billion parameters. A separate 0.9-billion-parameter action branch starts from video weights. Both branches share an attention space over 48 layers. The mask in Figure 9 decides which information may cross that space. [Backbone, §2.1](https://arxiv.org/pdf/2612.48085v1#page=5)

1. During training, the encoder takes the end frame of a segment and uses the mode of its latent distribution as the clean goal. The model learns to recover the goal from a noisy version, the instruction and the initial image and state. Placing it at the sequence origin removes the need to specify the finishing time at inference.
2. The noisy action tokens read the instruction, goal and interaction history. The mask hides both the clean answer for this action block and the video that follows it. At deployment the model can therefore sample a goal from the starting context and use it to predict the action directly.
3. The next video prediction gets to see the demonstrated action. This gives the video branch supervision about the consequence of a particular command. When the robot moves, its cameras supply the actual consequence for the next chunk. [Goal construction, Eq. 6](https://arxiv.org/pdf/2612.48085v1#page=10) · [Mask and dependencies, Fig. 9 and Eq. 7](https://arxiv.org/pdf/2612.48085v1#page=11)

A sampled goal can be wrong. In Stages 2 and 3 the authors train with ordinary flow noise on 70% of draws and light noise on 20% (σ from 0.01 to 0.10). On the remaining 10% they hide the goal from the action and video queries while still supervising goal generation. This gives the action branch practice operating with missing guidance. The schedule supplies no runtime detector for a misplaced pen. [§3.1](https://arxiv.org/pdf/2612.48085v1#page=10) · [Table 3](https://arxiv.org/pdf/2612.48085v1#page=14)

For a clean target x and Gaussian noise ε, **rectified flow matching** constructs xσ = (1 − σ)x + σε. The network predicts the velocity ε − x under squared error over valid channels. At inference an Euler step moves toward a smaller σ by subtracting the predicted velocity times the decrease in σ. Action, video and goal each have this loss. The action branch also reconstructs a clean sequence as aσ − σv and pays an L1 penalty. The physical adaptation uses the endpoint variant in Equation 9, computing absolute velocity error directly to avoid dividing by σ near zero. [Eqs. 4–5](https://arxiv.org/pdf/2612.48085v1#page=8) · [Eq. 9](https://arxiv.org/pdf/2612.48085v1#page=14) · [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

### From a moving human camera to a robot joint command

Tilting a head camera down toward a hand can make the hand appear to rise even when it rests on the table. A robot controller can ask for a movement that the end effector never quite makes. The authors address these two discrepancies at different stages.

| Stage | Data | What supplies the motion target |
| --- | --- | --- |
| 1 | Over 60,000 hours of public first-person footage processed into 17.38 million events | Reconstructed wrists and fingers, 58 values per step |
| 2 | 12,836,664 windows across 27 interfaces, including human hands, handheld UMI grippers, simulations and robots | Human grasp aperture and wrist motion alongside native trajectories |
| 3 | 150,872 windows from 11 dual-arm and six single-arm robot or UMI sources | Observed end-effector motion, ten values per arm |
| 4 | Separate downstream training for each environment | A joint adapter produces 16-dimensional control on the physical robot |

For Stage 1, the pipeline quarantines camera jumps over 0.50 m in 100 ms. Captions describe the initial state using only what the first frame shows. The system projects every wrist pose in a 16-step block into the camera frame at the start of that block. The 58 values comprise six wrist position coordinates, twelve rotation components and forty finger angles. Across blocks, the authors use radial tanh PRoPE to account for head motion in attention. The transform bounds the translation term even during a long walk. [Fig. 4 and Eq. 2](https://arxiv.org/pdf/2612.48085v1#page=6) · [Fig. 5 and Eq. 3](https://arxiv.org/pdf/2612.48085v1#page=7)

Stage 2 selects steadier human clips and removes this attention correction. For each hand it takes the shorter of the thumb-to-index and thumb-to-middle fingertip distances. The first and 99th percentiles of the training distances define closed and open, and clipping gives a gripper aperture between zero and one. Two apertures replace forty joint angles. Eighteen wrist and nine relative camera coordinates bring the human vector to 29. [Eq. 8 and Table 1](https://arxiv.org/pdf/2612.48085v1#page=12) · [Source counts, Tables 10–11](https://arxiv.org/pdf/2612.48085v1#page=29)

Stage 3 uses the trajectory the end effector actually followed. Each source keeps its own coordinate frame and normalization for position, six rotation coordinates and gripper value. Training aligns the new adapters with the backbone frozen before tuning the whole model. Stage 4 on Marvin moves to joint space to avoid elbow flips during inverse kinematics. The authors sample 35% of training windows around grasps, insertions or subtask transitions. The public-data claim covers pretraining and mid-training through Stage 3. The physical trials follow additional training on the target platform. [§§3.2–3.3](https://arxiv.org/pdf/2612.48085v1#page=12) · [Table 2](https://arxiv.org/pdf/2612.48085v1#page=13) · [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

### Two kinds of reuse during the pen movement

The robot samples a local goal at the start of a seven-block cycle. Each block contains 16 commands at 30 Hz, about 0.53 seconds of motion. The robot reads fresh camera views for every chunk while keeping the same visual goal for up to 112 commands. At the seven-block cache reset, it samples a new goal under the same instruction. The cycle spans about 3.73 seconds within tasks lasting 60 to 130 seconds. [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

Inside a chunk, the first Euler step runs the video branch to turn the live views into attention keys and values. Steps two through ten reuse these values and run only the action branch. The ten steps refine one set of sixteen commands. The next chunk can see the pen at its measured position even if the goal remains unchanged. The paper specifies a two-stage stall recovery procedure for RoboTwin and leaves the physical retry and timeout rules unspecified. [Runtime, Fig. 11](https://arxiv.org/pdf/2612.48085v1#page=18) · [Simulation recovery, Appendix C](https://arxiv.org/pdf/2612.48085v1#page=29)

{% assign runtime = page.figures[1] %}{% include paper-figure.html figure=runtime lang="en" %}

## Evidence

### Four missed insertions account for the entire desk shortfall

The authors evaluated one frozen checkpoint on both physical tasks. A trial earns full success only when it reaches the last milestone. Progress success rate (PSR) gives credit for the milestones already reached. The four unsuccessful desk trials all reached five of six milestones before failing at pen insertion. With sixteen complete runs, that gives (16 × 6 + 4 × 5) / 120 = 96.67% progress, even though full success is 80%. In both unsuccessful stacking trials the robot finished three of four layers. [Table 8 and failure analysis](https://arxiv.org/pdf/2612.48085v1#page=19)

| Physical task on Marvin | WeaveWAM success | Progress | Riemann-1.0 success | Gap in success |
| --- | ---: | ---: | ---: | ---: |
| Ordered Cube Stacking | 18/20 (90%) | 97.50% | 85% | +5 points |
| Desk Organization | 16/20 (80%) | 96.67% | 80% | 0 points |
| Equal task weights | 85.00% | 97.08% | 82.50% | +2.5 points |

The entire mean advantage comes from stacking. Five percentage points there correspond to one success in twenty trials. Table 8 imports the baseline rates from the Riemann-1.0 study. It supplies no paired outcomes for comparing how the two policies handled the same pen placements. [Table 8](https://arxiv.org/pdf/2612.48085v1#page=19)

{% assign physical = page.figures[2] %}{% include paper-figure.html figure=physical lang="en" %}

### How much time does a goal refresh cost?

The team stored the routed video expert weights in four bits, reducing them from 57.98 to 16.31 GB. Other layers, the action branch and the cache stay in BF16. Peak allocation reached 25.30 GiB. The timing comparison keeps this W4A16 setup, one RTX 5090, live image encoding and ten Euler steps per chunk fixed. It uses six recorded trajectories, three for validation and three for testing. [§5.2](https://arxiv.org/pdf/2612.48085v1#page=18) · [Table 7](https://arxiv.org/pdf/2612.48085v1#page=19)

| Goal refresh in replay | Actions/s | Time per chunk | Relative L2 on three test recordings |
| --- | ---: | ---: | ---: |
| None | 49.95 | 320 ms | 1.27% |
| Every seven blocks, as deployed | 37.76 | 424 ms | 0.98% |

The faster row omits periodic goal generation. The deployed schedule costs an extra 104 ms per chunk on average and still produces commands faster than the arms consume them at 30 Hz. A goal refresh itself takes 520 ms, close to the 533 ms covered by a chunk. The averages leave open how long the robot waits at a refresh boundary. Relative L2 measures disagreement with the native BF16 policy on recorded inputs. Only the periodic schedule has a physical completion rate here. [Tables 7–8](https://arxiv.org/pdf/2612.48085v1#page=19)

### Does the same goal schedule carry over to simulation?

In **RoboTwin 2.0**, the policy sees overhead and wrist RGB, proprioception, a step counter and the official instruction. It samples five possible end-of-episode goals at the start and picks the one with the smallest total L1 distance to the others. Task-specific settings can execute eight of sixteen commands before replanning, turn off goal guidance under occlusion or refresh it on a stall. A persistent stall can trigger release and retraction along a 6 cm upward arc. [§4.1](https://arxiv.org/pdf/2612.48085v1#page=14) · [Appendix C](https://arxiv.org/pdf/2612.48085v1#page=29)

With 100 disjoint seeds per task and condition across 50 tasks, success reached 96.68% on 5,000 clean episodes and 96.06% on 5,000 randomized episodes. The 96.37% average exceeds the reported WorldBridge aggregate by 0.14 percentage points. Kairos led on clean scenes at 96.90% and WorldBridge on randomized scenes at 96.30%. Hanging Mug alone fell from 77 to 56 successes per hundred. Together with Turn Switch and Put Object Cabinet, it accounted for 151 of the 363 failures. [Table 4](https://arxiv.org/pdf/2612.48085v1#page=15) · [Table 13](https://arxiv.org/pdf/2612.48085v1#page=30) · [Table 14](https://arxiv.org/pdf/2612.48085v1#page=31)

In **RoboDojo**, a simulated ARX-X5 gets five memory latents from 17 past views, predicts 32 commands, executes 16 at 25 Hz and updates its terminal goal every two blocks. Over 2,100 episodes across 54 suites, success averaged 28.53% with equal weight for five evaluation dimensions. Adding fixed rules to three tasks raised it to 31.48%. In Make Kong the policy targeted the right tiles in all 50 trials but succeeded in only four. Stabilizing the three-tile push raised that to 19 of 50. The authors used supplementary internal demonstrations, selected settings on evaluation tasks and substituted matched outcomes for the three tasks with corrections. They describe this as exploratory. [§4.2 and Fig. 10](https://arxiv.org/pdf/2612.48085v1#page=16) · [Tables 5–6](https://arxiv.org/pdf/2612.48085v1#page=17)

## Further Analysis

With WeaveWAM, a designer can choose how often to read the wrist cameras during contact independently of how often to revise the desired scene.

**Limitation (authors).** The paper leaves the independent benefit of human pretraining unresolved because it lacks a matched 31B comparison that removes Stage 1. [§7](https://arxiv.org/pdf/2612.48085v1#page=21)

**Proposed check.** With the same checkpoint, starting poses and number of goal updates, compare periodic refresh against moving one refresh to the moment the pen turns upright. Record insertion success and the longest gap between delivered commands to test whether newer guidance helps without interrupting motion.

### Related Papers

- [Atom-0.5 records completed pen placements as events](/paper/p/2612.15177/). Its simulated Fill Pen Holder task tests what a planner remembers about earlier pens. The physical desk task here ends with a single insertion.
- [Progressive Sparse Forcing selects visual tokens for individual action queries](/paper/p/2612.30683/). Its router chooses among permitted inputs. In WeaveWAM the mask already prevents an action query from seeing the next video latent.
- [When to Observe Again varies how much of a predicted chunk the robot executes](/paper/p/2612.24268/). That decision controls when a new observation can affect motion. WeaveWAM can reuse a goal across several such decisions.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 펜 끝을 펜꽂이에 맞추려면 손목 카메라로 현재 위치를 확인해야 한다. 그때마다 다음 동작을 영상으로 생성하면 위치를 바로잡을 명령도 늦어진다.
- **기여.** WeaveWAM은 공개된 사람·로봇 데이터로 학습한 뒤 플랫폼별로 추가 학습한다. 실물에서는 한 번 생성한 local visual goal을 일곱 action chunk에 걸쳐 쓴다.
- **Novelty.** 학습 때 다음 video latent를 예측하는 쪽은 시연의 action을 읽는다. 반대로 action을 예측하는 쪽에는 goal과 관측 이력을 주고 다음 video latent는 attention mask로 가린다.
- **검증.** RTX 5090 한 장에서 주기적으로 goal을 갱신하며 녹화 궤적을 처리했을 때 초당 37.76개 명령을 생성했다. 실물에서는 블록 쌓기 20회 중 18회, 책상 정리 20회 중 16회를 마쳤다.
- **한계.** 책상 정리에서 실패한 4회 모두 펜 삽입에서 막혔다. 실물에서 시험한 갱신 주기는 한 가지라서 목표를 새로 만들면 삽입이 더 잘될지는 열려 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 펜을 들어 펜꽂이에 가까이 가져가는 동안 무엇이 바뀌나?

Figure 12의 책상 정리 장면을 보면 왼쪽 gripper가 노란 블록, 냅킨 한 묶음, 장난감, 테이프 한 롤을 차례로 상자에 넣는다. 뒤이어 오른쪽 gripper가 펜을 집어 세운다. 검은 펜꽂이 입구에 맞춰 펜을 내린 다음 손을 놓는다. 앞의 물건 네 개는 순서를 바꿔 넣어도 되지만 끝에는 펜을 펜꽂이에 꽂아야 한다. 로봇은 전체 과정을 지시문 하나로 수행한다. 펜을 들어 올린 뒤 내리기까지 로봇이 다시 계산해야 하는 것은 무엇일까? [과제 정의, §5.3](https://arxiv.org/pdf/2612.48085v1#page=19) · [성공한 rollout, Fig. 12b](https://arxiv.org/pdf/2612.48085v1#page=20)

실험에 쓴 Tianji Marvin은 관절이 일곱 개씩인 두 팔에 평행하게 여닫는 gripper를 달았다. 위에서 RealSense D435 한 대가 책상을 내려다보고 양쪽 손목에 D405가 한 대씩 달려 있다. Policy는 세 곳의 RGB 영상과 관절에서 읽은 자기 상태인 proprioception, 그리고 지시문을 받는다. 학습 중 가중치를 고정한 Wan video autoencoder가 세 시점을 480개 token으로 압축한다. 지시문은 실행 전에 미리 인코딩하므로 GPU 메모리에 Qwen3-VL encoder를 계속 올려둘 필요가 없다. 실물 policy 입력에는 힘이나 촉각 신호가 없다. [장비와 실행 구성, §§5.1–5.2](https://arxiv.org/pdf/2612.48085v1#page=18) · [입력, §5.3](https://arxiv.org/pdf/2612.48085v1#page=19)

여기서 미래를 나타내는 정보는 둘이다. **Visual goal**은 지금부터 한 구간이 지났을 때 어떤 장면에 도달해야 하는지를 나타낸다. **다음 video latent**는 특정 동작을 했을 때 실제로 나타날 장면을 압축한 표현이다. 예를 들어 목표 장면에는 펜이 똑바로 서 있어도 팔이 덜 움직인 결과를 예측하면 펜 끝이 입구 중심을 벗어날 수 있다. 이 예는 두 예측의 역할을 설명하기 위해 든 것이다. 원문 사진은 로봇이 움직인 과정이며 이 시도에서 모델이 생성한 목표를 시점별로 복원한 영상은 제시하지 않았다. [세 예측의 관계, Eq. 7](https://arxiv.org/pdf/2612.48085v1#page=11)

### 시연 한 편으로 두 가지 미래를 가르치는 방법

출발점은 LingBot-Video-MoE-30B-A3B다. 이 video transformer는 token마다 128개 expert 중 여덟 개를 골라 공통 expert 하나와 함께 쓴다. 이때 활성화되는 parameter는 약 30억 개다. 별도로 약 9억 개의 parameter를 가진 action branch를 영상 모델의 가중치로 초기화한다. 두 branch는 48개 층에서 attention을 계산하는 공간을 공유한다. 이 공간에서 어떤 정보를 읽도록 허용하는지를 Figure 9의 mask가 정한다. [Backbone, §2.1](https://arxiv.org/pdf/2612.48085v1#page=5)

1. 학습 때 encoder가 시연 구간의 마지막 frame을 읽고 latent 분포에서 확률 밀도가 가장 높은 값을 잡음 없는 목표로 삼는다. 모델은 여기에 잡음을 섞은 값과 지시문, 첫 영상과 초기 상태를 받아 목표를 복원하는 법을 배운다. 시간상 목표를 sequence의 시작점에 배치하면 실행 전에 과제가 언제 끝날지 알려줄 필요가 없다.
2. 잡음을 섞은 action token은 지시문과 목표, 지금까지의 상호작용 이력을 읽는다. 현재 묶음의 정답인 clean action과 그 뒤의 영상은 모두 가린다. 덕분에 실행할 때도 시작 시점의 정보로 목표를 생성한 다음 곧바로 동작을 예측할 수 있다.
3. 다음 영상을 예측하는 쪽에는 시연에서 실제로 한 동작을 보여 준다. 그러면 특정 명령을 내린 뒤 장면이 어떻게 변하는지를 video branch에 가르칠 수 있다. 실물에서는 팔을 움직인 뒤 카메라로 그 결과를 읽어 다음 action chunk에 쓴다. [목표 구성, Eq. 6](https://arxiv.org/pdf/2612.48085v1#page=10) · [Mask와 정보 흐름, Fig. 9 및 Eq. 7](https://arxiv.org/pdf/2612.48085v1#page=11)

모델이 스스로 만든 목표는 틀릴 수 있다. 저자들은 Stage 2와 3에서 학습 표본의 70%에는 일반적인 flow noise를, 20%에는 약한 잡음(σ가 0.01에서 0.10 사이)을 쓴다. 나머지 10%에서는 목표 생성 자체는 계속 학습시키면서 action과 video query가 목표를 볼 수 없게 한다. 이렇게 하면 action branch는 목표가 보이지 않는 조건에서도 움직임을 예측해 본다. 실행 중 펜이 잘못 놓였는지 알아채려면 별도의 판단 근거가 필요하다. [§3.1](https://arxiv.org/pdf/2612.48085v1#page=10) · [Table 3](https://arxiv.org/pdf/2612.48085v1#page=14)

**Rectified flow matching**은 깨끗한 정답 x와 Gaussian noise ε를 섞어 xσ = (1 − σ)x + σε를 만든다. 모델은 x에서 잡음으로 향하는 속도 ε − x를 예측하고 유효한 채널에서 속도의 제곱 오차를 줄인다. 실행 시 Euler step에서는 σ를 줄인 양에 예측 속도를 곱해 현재 값에서 뺀다. 이 방향으로 반복하면 잡음에서 정답 쪽으로 이동한다. Action, video, goal에 각각 이 loss를 둔다. Action에는 aσ − σv로 복원한 동작과 정답 사이의 L1 오차도 더한다. 실물용 추가 학습에서는 Eq. 9의 endpoint loss를 쓴다. σ가 0에 가까울 때도 나눗셈 없이 계산할 수 있도록 속도의 절대 오차를 직접 구한다. [Eqs. 4–5](https://arxiv.org/pdf/2612.48085v1#page=8) · [Eq. 9](https://arxiv.org/pdf/2612.48085v1#page=14) · [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

### 사람의 머리 카메라에서 로봇의 관절 명령까지

사람이 책상에 손을 가만히 두고 고개만 숙여도 영상에서는 손이 올라가는 것처럼 보일 수 있다. 로봇에서는 controller가 요구한 만큼 팔 끝이 실제로 움직이지 못할 수 있다. 저자들은 이 두 차이를 서로 다른 학습 단계에서 다룬다.

| 단계 | 데이터 | 움직임을 가르치는 정답 |
| --- | --- | --- |
| 1 | 공개 1인칭 영상 6만 시간 이상에서 추출한 사건 1,738만 건 | 복원한 양쪽 손목과 손가락 자세를 시점마다 58개 값으로 표현 |
| 2 | 사람 손, 손에 들고 쓰는 UMI gripper, 모사 환경, 로봇 등 27종에서 뽑은 12,836,664개 구간 | 사람 손을 집게 벌림과 손목 운동으로 바꾼 값과 장비별 원래 궤적 |
| 3 | 양팔 11종과 한 팔 6종의 로봇·UMI 데이터에서 150,872개 구간 | 관측한 end-effector 운동을 팔당 10개 값으로 표현 |
| 4 | 적용 환경별 추가 학습 | 실물 로봇에서는 joint adapter를 거쳐 16차원 관절 공간 명령 출력 |

Stage 1에서는 100 ms 안에 카메라 위치가 0.50 m를 넘게 뛰는 구간을 걸러낸다. 첫 장면을 설명하는 문장에는 그때 실제로 보이는 정보만 담는다. 16개 동작을 한 block으로 묶고 그 안의 손목 자세를 모두 block 시작 시점의 카메라 좌표계로 옮긴다. 양쪽 손목 위치 6개, 회전 표현 12개, 손가락 관절각 40개를 합하면 58개다. 서로 다른 block을 연결할 때는 radial tanh PRoPE로 카메라 자세를 attention 계산에 반영한다. 이 변환은 사람이 오래 걸어도 이동 거리가 지나치게 큰 값으로 들어가지 않게 제한한다. [Fig. 4 및 Eq. 2](https://arxiv.org/pdf/2612.48085v1#page=6) · [Fig. 5 및 Eq. 3](https://arxiv.org/pdf/2612.48085v1#page=7)

Stage 2에서는 머리가 덜 움직이는 사람 영상을 골라 이 attention 보정을 뺀다. 각 손에서 엄지 끝부터 검지 끝과 중지 끝까지의 거리를 구해 더 짧은 쪽을 택한다. 학습 데이터에서 거리의 1백분위와 99백분위를 각각 닫힘과 열림의 기준으로 정한 뒤 벌림 값을 0과 1 사이로 제한한다. 이렇게 두 손의 관절각 40개를 벌림 값 두 개로 줄인다. 손목 표현 18개와 상대적인 카메라 자세 9개를 더하면 사람 동작을 나타내는 값이 29개가 된다. [Eq. 8 및 Table 1](https://arxiv.org/pdf/2612.48085v1#page=12) · [출처별 구간 수, Tables 10–11](https://arxiv.org/pdf/2612.48085v1#page=29)

Stage 3의 정답은 실제 관측한 팔 끝의 궤적이다. 팔마다 위치 3개, 회전 6개, 집게 값 1개를 쓰고 각 데이터의 좌표계를 유지한 채 출처별로 정규화한다. 처음에는 backbone을 고정해 새 adapter를 맞춘 뒤 모델 전체를 함께 학습한다. Stage 4에서 Marvin은 역기구학을 풀다가 팔꿈치 방향이 뒤집히는 문제를 피하려고 관절 공간에서 직접 제어한다. 학습 구간의 35%를 물체를 잡거나 삽입하거나 다음 작업으로 넘어가는 순간 주변에서 뽑는다. 공개 데이터만 썼다는 주장은 Stage 3까지의 사전학습과 중간 학습에 해당한다. 실물 평가는 해당 로봇에 맞춰 추가 학습한 뒤 진행했다. [§§3.2–3.3](https://arxiv.org/pdf/2612.48085v1#page=12) · [Table 2](https://arxiv.org/pdf/2612.48085v1#page=13) · [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

### 펜을 옮기는 동안 두 가지 정보를 서로 다른 주기로 재사용한다

로봇은 일곱 block으로 이루어진 주기를 시작할 때 local goal을 생성한다. 한 block에 들어가는 명령 16개를 30 Hz로 실행하면 약 0.53초 분량이다. 로봇은 chunk마다 카메라 영상을 새로 읽으면서 최대 112개 명령에 걸쳐 같은 visual goal을 유지한다. 일곱 block이 지나 cache를 초기화하면 같은 지시문을 두고 새 목표를 생성한다. 60초에서 130초 길이의 과제 안에서 한 주기는 약 3.73초에 해당한다. [§5.1](https://arxiv.org/pdf/2612.48085v1#page=18)

한 chunk 안에서는 첫 Euler step에 video branch를 실행해 방금 들어온 영상으로 attention의 key와 value를 만든다. 두 번째부터 열 번째까지는 그 값을 재사용하면서 action branch만 실행한다. 열 번의 계산이 같은 명령 16개를 조금씩 다듬는다. 다음 chunk가 시작되면 목표가 그대로여도 카메라에 새로 잡힌 펜 위치를 볼 수 있다. 논문은 RoboTwin에서 동작이 멎었을 때 적용한 두 단계 복구 절차를 설명하지만 실물 펜 삽입의 재시도나 시간 초과 기준은 명시하지 않았다. [실행 순서, Fig. 11](https://arxiv.org/pdf/2612.48085v1#page=18) · [모사 환경의 복구 절차, Appendix C](https://arxiv.org/pdf/2612.48085v1#page=29)

{% assign runtime = page.figures[1] %}{% include paper-figure.html figure=runtime lang="ko" %}

## 검증 결과

### 펜을 네 번 못 꽂았는데 진행률은 왜 96.67%일까?

저자들은 가중치를 고정한 checkpoint 하나로 실물 두 과제를 평가했다. 마지막 단계까지 마쳐야 한 번 성공한 것으로 센다. 별도로 progress success rate(PSR)는 중간에 도달한 단계까지 점수를 준다. 책상 정리에 실패한 네 번 모두 여섯 단계 중 다섯 단계를 마치고 펜 삽입에서 막혔다. 전부 성공한 16회까지 합치면 진행률은 (16 × 6 + 4 × 5) / 120 = 96.67%다. 마지막까지 성공한 비율은 80%다. 블록 쌓기에서 실패한 두 번은 모두 네 층 중 세 층까지 쌓았다. [Table 8 및 실패 분석](https://arxiv.org/pdf/2612.48085v1#page=19)

| Marvin 실물 과제 | WeaveWAM 성공 | 진행률 | Riemann-1.0 성공 | 성공률 차이 |
| --- | ---: | ---: | ---: | ---: |
| Ordered Cube Stacking | 18/20 (90%) | 97.50% | 85% | +5%p |
| Desk Organization | 16/20 (80%) | 96.67% | 80% | 0%p |
| 과제별 동일 가중 평균 | 85.00% | 97.08% | 82.50% | +2.5%p |

평균 성공률 차이는 전부 블록 쌓기에서 나온다. 여기서 5%p는 20회 중 한 번 더 성공하는 크기다. Table 8의 비교 값은 Riemann-1.0 연구에서 가져왔다. 두 policy가 같은 위치에 놓인 펜을 각각 어떻게 처리했는지 시도별로 짝지어 비교할 자료는 없다. [Table 8](https://arxiv.org/pdf/2612.48085v1#page=19)

{% assign physical = page.figures[2] %}{% include paper-figure.html figure=physical lang="ko" %}

### GPU 한 장에서 측정한 시간의 의미

저자들은 video branch에서 선택해 쓰는 expert의 가중치를 4비트로 저장해 57.98 GB에서 16.31 GB로 줄였다. 나머지 층과 action branch, cache는 BF16을 유지했다. 최대 메모리 할당량은 25.30 GiB였다. 두 속도 측정에서 이 W4A16 설정과 RTX 5090 한 장, 입력 영상 인코딩, chunk당 Euler step 열 번을 똑같이 유지했다. 측정에는 녹화한 궤적 여섯 개를 썼다. 세 개는 validation, 세 개는 test에 속한다. [§5.2](https://arxiv.org/pdf/2612.48085v1#page=18) · [Table 7](https://arxiv.org/pdf/2612.48085v1#page=19)

| 녹화 궤적 재생 중 목표 갱신 | 초당 명령 수 | Chunk당 시간 | Test 궤적 세 개의 상대 L2 오차 |
| --- | ---: | ---: | ---: |
| 갱신 생략 | 49.95 | 320 ms | 1.27% |
| 실물과 같이 일곱 block마다 갱신 | 37.76 | 424 ms | 0.98% |

가장 빠른 수치는 주기적으로 목표를 생성하는 계산을 생략한 조건에서 나왔다. 실물과 같이 목표를 갱신하면 chunk당 평균 104 ms가 더 들지만 팔이 초당 소비하는 명령 30개보다 많이 생성한다. 다만 목표 갱신 자체에 520 ms가 든다. 한 chunk의 명령을 모두 실행하는 533 ms에 가깝다. 이 평균값으로는 갱신 시점에 로봇이 얼마나 기다리는지 알기 어렵다. 상대 L2 오차는 같은 녹화 입력을 줬을 때 W4A16과 원래 BF16 policy가 예측한 명령이 얼마나 달랐는지 나타낸다. 여기서 실물 성공률을 함께 보고한 조건은 주기적으로 목표를 갱신한 쪽뿐이다. [Tables 7–8](https://arxiv.org/pdf/2612.48085v1#page=19)

### 모사 환경에서도 목표를 같은 주기로 바꿀까?

**RoboTwin 2.0**에서는 위쪽과 양 손목의 RGB 영상, proprioception, 현재 step 수와 공식 지시문을 받는다. 시작할 때 과제가 끝난 모습을 나타내는 목표 후보 다섯 개를 만들고 나머지 후보들과의 L1 거리 합이 가장 작은 것을 고른다. 과제별 설정에 따라 예측한 명령 16개 중 여덟 개만 실행한 뒤 다시 계획하거나, 물체가 가려지면 목표의 영향을 끄거나, 동작이 멎으면 목표를 갱신한다. 그래도 진행되지 않으면 물체를 놓고 위로 6 cm의 호를 그리며 물러날 수 있다. [§4.1](https://arxiv.org/pdf/2612.48085v1#page=14) · [Appendix C](https://arxiv.org/pdf/2612.48085v1#page=29)

50개 과제에서 조건마다 학습과 겹치지 않는 seed 100개씩을 시험했다. 기본 장면 5,000회에서 96.68%, 무작위로 바꾼 장면 5,000회에서 96.06%에 성공했다. 평균 96.37%는 WorldBridge가 보고한 평균보다 0.14%p 높다. 기본 장면에서는 Kairos가 96.90%, 무작위 장면에서는 WorldBridge가 96.30%로 가장 높았다. Hanging Mug는 100회 중 성공 횟수가 77회에서 56회로 줄었다. 이 과제와 Turn Switch, Put Object Cabinet에 전체 실패 363건 중 151건이 몰렸다. [Table 4](https://arxiv.org/pdf/2612.48085v1#page=15) · [Table 13](https://arxiv.org/pdf/2612.48085v1#page=30) · [Table 14](https://arxiv.org/pdf/2612.48085v1#page=31)

**RoboDojo**에서는 모사한 ARX-X5가 과거 영상 17장을 압축한 memory latent 다섯 개를 받는다. 명령 32개를 예측하고 앞의 16개를 25 Hz로 실행하며 두 block마다 최종 장면에 해당하는 목표를 갱신한다. 54개 평가 묶음에서 2,100회를 실행하고 다섯 평가 영역에 같은 가중치를 준 성공률은 28.53%였다. 세 과제에 고정된 명령 보정 규칙을 적용하면 31.48%가 됐다. Make Kong에서는 50회 모두 맞는 타일을 골랐지만 끝까지 성공한 건 4회였다. 타일 세 개를 함께 미는 동작을 안정시키자 50회 중 19회로 늘었다. 저자들은 별도로 보유한 추가 시연을 학습에 쓰고 평가 과제에서 실행 설정을 고른 뒤 보정한 세 과제의 결과를 대응하는 기존 값과 교체했다. 이런 이유로 이 수치를 탐색적 결과로 제시한다. [§4.2 및 Fig. 10](https://arxiv.org/pdf/2612.48085v1#page=16) · [Tables 5–6](https://arxiv.org/pdf/2612.48085v1#page=17)

## 추가 분석

WeaveWAM의 설계를 가져오면 물체와 접촉하는 동안 손목 카메라를 얼마나 자주 읽을지와 목표 장면을 얼마나 자주 바꿀지를 따로 정할 수 있다.

**한계(저자).** 같은 31B 규모에서 다른 조건을 맞추고 Stage 1만 뺀 실험이 남아 있어 사람 영상 사전학습 자체가 기여한 크기를 분리하기 어렵다. [§7](https://arxiv.org/pdf/2612.48085v1#page=21)

**확인 제안.** 같은 checkpoint와 시작 자세, 같은 목표 갱신 횟수에서 주기적으로 갱신하는 조건과 갱신 한 번을 펜이 똑바로 선 시점으로 옮긴 조건을 비교해 보자. 삽입 성공률과 연속 명령 사이의 가장 긴 시간 간격을 함께 기록하면 동작을 끊지 않고도 새 목표가 도움이 되는지 확인할 수 있다.

### 관련 논문

- [Atom-0.5가 이미 꽂은 펜을 사건 단위로 기록하는 방법](/paper/p/2612.15177/). 모사 환경의 Fill Pen Holder는 이전에 꽂은 펜을 planner가 기억하는지 시험한다. 이 글의 실물 책상 정리는 펜 하나를 꽂는 것으로 끝난다.
- [Progressive Sparse Forcing이 action query마다 읽을 시각 token을 고르는 방법](/paper/p/2612.30683/). 이 방법의 router는 접근이 허용된 입력 안에서 고른다. WeaveWAM은 처음부터 mask로 다음 video latent에 대한 접근을 막는다.
- [When to Observe Again이 예측한 명령 중 몇 개를 실행할지 정하는 방법](/paper/p/2612.24268/). 이 선택은 새 관측을 동작에 반영하는 시점을 바꾼다. WeaveWAM에서는 새 관측을 여러 번 받아도 같은 목표를 쓸 수 있다.
