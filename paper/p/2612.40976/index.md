---
layout: paper-brief
nav_exclude: true
section: paper
title: "η₀: On the Emergence of Robot Use Capabilities in Agentic Models"
description: "A variant of η₀ trained only on 2,083 simulated teacher episodes found a moved block in 5 of 5 real Franka trials. What did robot pre-training change?"
paper_id: arxiv:2612.40976
permalink: /paper/p/2612.40976/
comment_id: paper-2612.40976
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Yifei Zhang", "Zezheng Huai", "Jinhao Wu", "Yitong Chen", "Yubang Wang", "Yang Wang", "Changyi Li", "Yuhao Xu", "Haocheng Xu", "Jiahao Lu", "Shicheng Fang", "Sixian Li", "Haozhe Zhang", "Xuyang Ge", "Lei Xiao", "Pengfang Qian", "Qiming Fan", "Yikang Zhou", "Jingjing Gong", "Yang Gao", "Jing Huo", "Jie Tang", "Hechang Chen", "Yuxin Wang", "Kai Lv", "Xipeng Qiu"]
affiliations: ["Shanghai Innovation Institute", "Fudan University", "Nanjing University", "Jilin University", "Zhejiang University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40976v1
aliases: ["η₀", "η0", "eta0", "ETA0", "ETA0-27B", "OpenETA", "ETA System", "Agentic SFT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40976v1
  - label: Project
    url: https://openmoss.ai/OpenETA/index.html
  - label: Code
    url: https://github.com/OpenMOSS/OpenETA
  - label: Models and data
    url: https://huggingface.co/collections/OpenMOSS-Team/openeta
summary: "η₀ is a 27B model that controls a robot by writing depth queries and motion commands as text. Fine-tuning the base model on 2,083 teacher episodes from LIBERO alone doubled success on 240 RoboCasa trials from 25.0% to 50.4%, and that variant recovered a block moved mid-reach in all five trials on a real Franka arm."
summary_ko: "η₀는 depth query와 동작 명령을 text로 생성해 로봇을 제어하는 27B model이다. Base model을 LIBERO의 teacher episode 2,083개로만 fine-tuning해도 RoboCasa 240회의 success rate가 25.0%에서 50.4%로 올랐고, 이 model은 실물 Franka에서 접근 도중 옮겨진 블록을 다섯 번 모두 다시 찾아 트레이에 놓았다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.model, contribution.method, contribution.empirical-analysis, artifact.policy, artifact.training-recipe, family.vlm, system.rua, agent.tool-use, agent.replanning, agent.failure-recovery, agent.self-verification, goal.generalization, goal.inference-acceleration, release.open-code, release.open-weights, release.open-data, access.public-download, repro.hyperparameters]
featured_tags: [system.rua, transfer.distillation, transfer.sim-to-real, bench.libero-pro, metric.real-robot-success-rate]
conditions:
  - label: "Stage 1 · Qwen3.8-27B Base continued pre-training on 3.92M examples from 17 real and simulated sources"
    source: "§3.1, Table 2, Appendix A.2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.pretraining, adapt.full-fine-tuning, learning.supervised-learning, objective.next-token-prediction, mechanism.autoregression, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasource.real-world-data, datasource.simulation-data, datasource.robot-demonstrations, datasetname.droid, datasetname.bridgedata-v2, resourcerole.training-source, metric.sample-count]
  - label: "Stage 2 · agentic SFT on 2,083 successful Kimi K3.1 Pro episodes from 38 LIBERO tasks, with reasoning and JSON commands as targets"
    source: "§3.2, Fig. 5, Appendix A.2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.fine-tuning, trainstage.post-training, adapt.full-fine-tuning, learning.supervised-learning, learning.imitation-learning, transfer.distillation, objective.next-token-prediction, bench.libero, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, resourcerole.fine-tuning-source, metric.sample-count]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "η₀ through OpenETA · LIBERO (400 trials) and LIBERO-Pro (1,000 trials; Stage 1 included 617 LIBERO-Pro records), one hour per trial"
    source: "§§2.2–2.3 and 4.1–4.4, Tables 1, 3 and 4, Figs. 6–7, Appendix A.1 and A.3"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, modality.language, cameraview.multi-view, action.cartesian-delta, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, inference.sampling, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, scenario.long-horizon, unseen.unseen-pose, unseen.unseen-object, unseen.unseen-instruction, unseen.unseen-task, unseen.unseen-layout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "η₀ through OpenETA · 240 RoboCasa trials on the 24 kitchen tasks of the Cosmos Policy evaluation, no RoboCasa episodes in Stage 2"
    source: "§§4.1–4.3, Table 3, Fig. 6"
    tags: [methodrole.proposed-method, evalenv.simulation, unseen.unseen-scene, unseen.unseen-task, transfer.cross-task-transfer, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Stage 2 only · same teacher episodes, sampling order and optimizer from Qwen3.8-27B Base · LIBERO and LIBERO-Pro"
    source: "§§3.2–3.3 and 4.3, Fig. 4, Table 3, Fig. 6"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, modelname.qwen, family.vlm, trainstage.fine-tuning, learning.supervised-learning, transfer.distillation, evalenv.simulation, bench.libero, bench.libero-pro, statistics.paired-trials, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.cycle-time]
  - label: "Stage 2 only · 240 RoboCasa trials without embodied pre-training or any RoboCasa data"
    source: "§§3.3, 4.3 and 6.1, Table 3"
    tags: [methodrole.ablation, probe.controlled-ablation, modelname.qwen, evalenv.simulation, exposure.zero-shot, unseen.unseen-scene, unseen.unseen-task, unseen.unseen-object, transfer.cross-task-transfer, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Qwen3.8-27B Base · same OpenETA commands and one-hour limit on LIBERO, LIBERO-Pro and RoboCasa"
    source: "§§4.1–4.3, Table 3, Figs. 6 and 8"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, probe.matched-baseline, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Stage 1 without agentic SFT · same harness on LIBERO, LIBERO-Pro and RoboCasa"
    source: "§§3.3 and 4.3–4.6, Table 3, Figs. 6, 8 and 9"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, bench.libero-pro, statistics.paired-trials, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.cycle-time]
  - label: "Stage 1 against η₀ · 613 LIBERO-Pro starts both solved · time, motions, model calls and generated tokens"
    source: "§§4.5–4.6, Fig. 9, Table 5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, statistics.paired-trials, probe.matched-baseline, goal.inference-acceleration, goal.compute-efficiency, metric.cycle-time, metric.success-rate]
  - label: "PEAR and Kimi K3.1 Pro · agentic baselines on LIBERO, LIBERO-Pro and RoboCasa under their own budgets"
    source: "§§4.1–4.2, Table 3, Figs. 7b and 8"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, bench.libero-pro, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "π₀.₅, OpenVLA and π₀ · official LIBERO-Pro leaderboard, 50 trials per task variant"
    source: "§4.4, Fig. 7a"
    tags: [methodrole.baseline, modelname.pi0-5, modelname.openvla, modelname.pi0, family.vla, evalenv.simulation, bench.libero-pro, unseen.unseen-pose, unseen.unseen-object, unseen.unseen-instruction, unseen.unseen-task, unseen.unseen-layout, metric.success-rate]
  - label: "Fast-WAM and Cosmos Policy · overall LIBERO-Pro rates as reported in other papers"
    source: "§4.4, Fig. 7b"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.libero-pro, metric.success-rate]
  - label: "Physical Franka arm with a Robotiq 2F gripper · η₀ without fine-tuning on block and food placement and four-object sorting"
    source: "§§5.1–5.3, Table 6, Figs. 10–11, Appendix A.4"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eef.adaptive-gripper, morphology.two-finger, modality.language, cameraview.multi-view, action.cartesian-delta, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, task.grasping, task.pick-and-place, task.regrasping, scenario.tabletop, scenario.multi-stage, object.rigid-object, exposure.zero-shot, exposure.held-out, heldfrom.joint-holdout, unseen.unseen-scene, unseen.unseen-object, unseen.unseen-instruction, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Physical Franka arm · Qwen3.8-27B Base on the same 20 single-object placements with 120 calls and 80 actions"
    source: "§§5.1–5.2, Table 6, Appendix A.4, Table 8"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.real-robot, armcount.single-arm, task.pick-and-place, probe.matched-baseline, probe.error-analysis, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "Physical Franka arm · block moved once the gripper drops below 100 mm · η₀, five trials"
    source: "§§5.4–5.5, Figs. 12–14, Table 7"
    tags: [methodrole.proposed-method, evalenv.real-robot, armcount.single-arm, robust.object-perturbation, robust.recovery-trial, task.grasping, task.regrasping, task.pick-and-place, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "Physical Franka arm · Stage 2 only on the moved-block test, five trials with 72 calls and 40 actions"
    source: "§§5.1 and 5.4–5.5, Figs. 13–14, Table 7"
    tags: [methodrole.ablation, probe.controlled-ablation, modelname.qwen, evalenv.real-robot, transfer.sim-to-real, armcount.single-arm, robust.object-perturbation, robust.recovery-trial, task.grasping, task.regrasping, task.pick-and-place, exposure.zero-shot, datasource.simulation-data, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate]
  - label: "Dual-arm Piper unseen in training · η₀ on a two-object cooking task, garment folding and drawer storage, single runs without success rates"
    source: "§5.6, Figs. 15–17, Appendix E"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.cross-embodiment-transfer, armcount.bimanual, exposure.zero-shot, unseen.unseen-robot, task.pick-and-place, task.folding, task.grasping, object.deformable-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, probe.error-analysis, protocol.qualitative-demo, execution.closed-loop]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "One-shot skill transfer on a physical arm · one demonstration in context with fixed weights · bare-stem flower and writing ETA"
    source: "§5.7, Fig. 18"
    tags: [methodrole.proposed-method, evalenv.real-robot, exposure.one-shot, unseen.unseen-task, unseen.unseen-object, transfer.cross-task-transfer, task.tool-use, task.grasping, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.40976/images/figure-3.png
    alt:
      en: "A tabletop scene with a carrot, the pixel and box queries η₀ sent with the replies from OpenETA, and the gripper above the carrot after the move."
      ko: "당근이 놓인 탁자 영상, η₀가 보낸 pixel·box query와 OpenETA의 응답, 이동 후 당근 위에 온 그리퍼."
    caption:
      en: "Read panel b from top to bottom. The first query returns a surface point at z = −49 mm. The move keeps its x and y and sets z to 150 mm, and the reply brings a new camera frame with a measured height of 150.8 mm."
      ko: "가운데 표를 위에서 아래로 읽는다. 첫 query가 z = −49 mm인 표면 점을 돌려준다. 이동 명령은 그 x·y를 유지하고 z만 150 mm로 정하며, 응답으로 새 camera frame과 측정 높이 150.8 mm가 온다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.40976v1#page=4
  - image: /paper/p/2612.40976/images/figure-4.png
    alt:
      en: "Qwen3.8-27B Base passes through Stage 1 and Stage 2 to become η₀, while a second path skips Stage 1 and yields Stage 2 only."
      ko: "Qwen3.8-27B Base가 Stage 1과 Stage 2를 거쳐 η₀가 되는 경로와, Stage 1을 건너뛰어 Stage 2 only가 되는 경로."
    caption:
      en: "Follow the lower arrow. It skips the 3.92M pre-training examples and enters the same Stage 2 box, so the two checkpoints on the right differ only in their starting weights."
      ko: "아래쪽 화살표는 pre-training 예시 3.92M개를 건너뛰고 같은 Stage 2로 들어간다. 오른쪽 두 checkpoint의 차이는 Stage 2를 시작한 가중치뿐이다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.40976v1#page=5
  - image: /paper/p/2612.40976/images/figure-12.png
    alt:
      en: "Six photos of displacement trial 4, from the moved block to the block in the tray, above a plot of gripper height against horizontal distance."
      ko: "블록이 옮겨진 때부터 트레이에 놓일 때까지 trial 4의 사진 여섯 장과, 수평 거리에 따른 그리퍼 높이 그래프."
    caption:
      en: "Start at the cross, where the gripper closed on nothing. The upper line is the first move toward the block, the dashed line the return and the lower line the second pass, which ends with the grasp at the dot."
      ko: "×는 그리퍼가 빈 자리에서 닫힌 지점이다. 위쪽 선이 블록 쪽으로 간 첫 이동, 점선이 되돌아온 구간, 아래쪽 선이 두 번째 이동이고 끝의 점에서 블록을 잡는다."
    locator: "Fig. 12"
    source: https://arxiv.org/pdf/2612.40976v1#page=13
  - image: /paper/p/2612.40976/images/figure-7.png
    alt:
      en: "LIBERO-Pro success by perturbation for η₀, π₀.₅, OpenVLA and π₀, beside overall success for eight models."
      ko: "η₀, π₀.₅, OpenVLA, π₀의 perturbation별 LIBERO-Pro success rate와 여덟 model의 전체 success rate."
    caption:
      en: "Compare the shaded Position and Task rows with the Object and Language rows. η₀ stays near 82% in all five, while the three VLAs fall from above 90% to at most 20.8%. The VLA bars use 50 trials per variant and η₀ uses 5."
      ko: "음영이 있는 Position·Task 행을 Object·Language 행과 비교한다. η₀는 다섯 행 모두 82% 안팎이고 세 VLA는 90%대에서 20.8% 이하로 떨어진다. VLA 수치는 variant당 50회, η₀는 5회 시도한 값이다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.40976v1#page=8
  - image: /paper/p/2612.40976/images/figure-14.png
    alt:
      en: "Ten plots of gripper height against horizontal displacement after the block was moved, five for η₀ and five for Stage 2 only."
      ko: "블록이 옮겨진 뒤 수평 이동 거리에 따른 그리퍼 높이 그래프 열 개. 위 다섯 개는 η₀, 아래 다섯 개는 Stage 2 only."
    caption:
      en: "The colored segment in each panel is the first sideways move, and the number is its target height in mm. The shaded band lies below 100 mm. All five teal segments climb out of the band. Three of the orange ones stay inside it."
      ko: "각 칸의 색 선이 첫 수평 이동이고 숫자는 그 목표 높이(mm)다. 음영은 100 mm 아래 구간이다. 청록색 선 다섯 개는 모두 음영 밖으로 올라가고, 주황색 선 가운데 셋은 음영 안에 머문다."
    locator: "Fig. 14"
    source: https://arxiv.org/pdf/2612.40976v1#page=14
---

## At a Glance

- **Problem.** A plan can go stale while the arm is moving. If someone shifts the block during the reach, the model has to notice, find it again and redirect the arm. On LIBERO-Pro, three VLA models score 0.0% to 0.8% once the task itself changes.
- **Contribution.** η₀ is a 27B model that controls a robot by writing text. It asks for depth at a pixel or a box, sends one motion, reads the new image and decides again. The same five commands run in simulation and on a physical arm.
- **Novelty.** Its second training stage copies whole episodes of a teacher model, Kimi K3.1 Pro, solving LIBERO through that interface, missed grasps included. A twin trained on those episodes alone shows what they teach without robot pre-training.
- **Evidence.** That twin doubled success on 240 RoboCasa trials from 25.0% to 50.4% with no RoboCasa data and recovered a block moved mid-reach in 5 of 5 trials on a Franka arm. The full η₀ reached 82.0% on LIBERO-Pro and 29 of 30 Franka trials.
- **Limitation.** On the real arm, 75.1% of the base model’s commands were rejected, so part of the gain may be valid formatting rather than better decisions. The physical comparison covers one arm and five displaced blocks per model.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The authors use *robot use* for one ability. An agentic model controls a robot through a shared interface and decides on its own what to observe, how to act and when to revise its plan. η₀ keeps the architecture of Qwen3.8-27B Base and has no separate action head. Whatever it does to the robot leaves the model as text. Whatever it learns about the scene comes back as an image or a short result. [§1][p2] · [§2.3][p4]

### What does one turn contain?

OpenETA sits between the model and the robot. The authors describe it as a stateless interface for perception and actuation, with the same commands in simulation and on hardware. [§2.1][p3] · [Table 1][p4]

| Command | What the model sends | What comes back |
| --- | --- | --- |
| `mark_point` | One pixel in a camera view | The 3D position of the surface at that pixel and its offset from the tool |
| `bbox` | A rectangle in a camera view | A summary of the 3D points with valid depth inside the rectangle |
| `move_to` | A translation in mm and a rotation as an axis–angle vector in degrees, in the robot base frame and relative to the measured pose | An execution report and new views |
| `motion_traj` | A sequence of absolute end-effector targets at chosen ticks | An execution report and new views |
| `finish` | The decision to stop | The attempt ends and the benchmark checks the task |

In LIBERO the model sees an external view and a wrist view, each 512 × 512 pixels. The wrist view has the robot base axes drawn at the measured tool center point, with ticks every 10 mm. Depth reaches the model through the two query commands, at the pixels or boxes it picks. Every call names the observation it refers to. The harness rejects an identifier from an older observation, because a pixel chosen before a motion need not show the same surface after the wrist has moved. [§2.2][p3] · [Appendix A.1][p22]

Figure 3 shows three turns from a carrot trial on the Franka arm. η₀ first asks about pixel (328, 260) and learns that the surface there lies at (503, −60, −49) mm in the robot base frame. It then asks for depth statistics in two boxes on the same camera frame. The third command moves the gripper above the target, to (503, −60, 150) mm. The model kept the horizontal coordinates of the queried point and set the approach height itself. OpenETA answers with a new camera frame and a measured height of 150.8 mm. [§2.4 and Fig. 3][p4]

A relative move starts from the pose the robot actually measured. If the arm falls short of a target, the next move begins from where it stopped. The simulator interpolates between targets at 20 Hz. Each segment lasts 1 to 60 ticks, at most three seconds (my calculation), and carries a single gripper command. Closing and lifting can therefore be two commands, and the image between them shows whether the fingers hold anything. [§2.2][p4] · [Appendix A.1][p22]

Each command is sampled from the model given the instruction, the interaction history and the current observation. A query adds to the history while the arm stays still. A motion returns a view that may reveal a change nobody announced. When the history reaches 200,000 tokens of a 262,144-token window, the model summarizes the goal, progress, poses and open questions in about 4,096 tokens and resumes from fresh images. The full ETA System adds two optional layers, a coordinator that sends a short text hint for an ambiguous instruction and a checker that tests inverse kinematics and collisions before a motion. The main benchmarks run without either. [§2.3][p4] · [§2.4][p5] · [Fig. 2][p3]

### Where do the decisions come from?

Both training stages use next-token prediction and update the whole model: vision encoder, visual projection and language model. [§3][p5] · [Appendix A.2][p22]

{% assign paths = page.figures[1] %}{% include paper-figure.html figure=paths lang="en" %}

**Stage 1, embodied pre-training,** teaches the base model to locate objects, plan subtasks and predict robot motions. It draws on 3,924,369 examples from 17 sources. The real recordings include BridgeData V2, DROID and RoboMIND. The simulated data include LIBERO, LIBERO-Pro, RLBench and VLABench. Sequence lengths vary widely, so the five pools are balanced by input tokens.

| Pool | Examples | Share of input tokens | What the model predicts |
| --- | --- | --- | --- |
| Native robot commands | 18,738 | 30% | AgiBot command sequences with 44 dimensions |
| Simulated interactions | 7,476 | 30% | Full episodes and shorter action windows |
| End-effector waypoints | 1,230,440 | 25% | Timed poses and gripper states |
| Planning | 1,312,668 | 10% | Coarse and fine sequences of subtasks |
| 2D grounding | 1,355,047 | 5% | Image points, boxes and paths |

The first two pools hold 0.67% of the examples and receive 60% of the token budget. Training takes 6,000 updates of 16 packs, each up to 262,144 tokens, on 128 H200 GPUs, with the learning rate peaking at 5 × 10⁻⁶. [§3.1 and Table 2][p5] · [Appendix A.2][p22]

**Stage 2, agentic SFT,** teaches the turn-by-turn behavior. Kimi K3.1 Pro controlled LIBERO through the same OpenETA commands, choosing where to query depth in the simulated scene. The authors kept 2,083 episodes that ended in success. They cover 38 of the 40 LIBERO tasks, with 51 to 60 episodes per task. Success was judged at the end of an episode, and everything before it stayed in the record: the full chain of thought and the JSON command at each valid turn. After a missed grasp, the record holds the image of the empty gripper and the teacher’s reasoning about where to grasp next. The teacher never solved the remaining two tasks, whose instructions say left and right without naming a viewpoint. [§1][p2] · [§3.2 and Fig. 5][p6] · [§4.4][p9]

Long episodes are split between observations into 2,279 fragments holding 55,076 teacher turns, about 26 per episode (my calculation). The mean fragment has 64,001 tokens and the longest 129,560. The loss covers the reasoning and command tokens. Observations and tool results serve as context. With two fragments per update, two independently shuffled passes take 2,279 updates at a learning rate of 2 × 10⁻⁶ on 16 H200 GPUs. The student never acts in the simulator during training. [§3.2][p6] · [Appendix A.2][p23]

**Stage 2 only** is the control this note leans on. The authors repeat Stage 2 from Qwen Base with the same teacher episodes, sampling order and optimizer settings. Only the starting weights differ, and both models are taken at step 2,279. [§3.2][p6] · [Fig. 4][p5] · [Appendix A.2][p23]

### What happens when the block moves?

The authors probe these decisions on a physical Franka arm with a Robotiq 2F gripper and three cameras: external, wrist and auxiliary. Each view is a 512 × 512 center crop, and the model can query depth at pixels in any of them. No weights are updated. The tabletop setup, the objects and the instructions were held out of both training stages. [§5.1][p11]

The instruction is to place a wooden block in a white tray. When the gripper first descends below 100 mm, the experimenters pause the arm and move the block. On resuming, the model receives fresh images and no further instruction. A trial succeeds when the model issues `finish` and a reviewer confirms the placement in the final images. The authors illustrate trial 4 of η₀. [§5.4][p12] · [§5.1][p11]

1. **The pause.** The gripper is low over the first position of the block, near 40 mm. The block now lies a little over 200 mm away. Both values are read from the plots. [Fig. 14][p14]
2. **An empty close.** η₀ closes the gripper at the original location, on empty space. In the paper’s photo of that moment the block is in view to one side. [Fig. 12][p13] · [Table 7][p14]
3. **The first sideways move.** The next move heads toward the block with a target height of 180 mm, the highest of the five η₀ trials. The plot shows the gripper climbing as it travels. [Table 7][p14]
4. **Back and over again.** The plot labels the next segment “goes back”, toward the original location. A second pass follows on a lower path that peaks near 120 mm. [Fig. 12][p13]
5. **The grasp.** The gripper descends over the block, and the first close at the new location holds it. [Table 7][p14]
6. **Finish.** The arm lifts the block, carries it above the tray and releases it. The image attached to `finish`, observation-011, shows the block in the tray. [Appendix A.4][p23]

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="en" %}

The paper prints the path of this trial but not the reasoning text of the model, so why η₀ closed on an empty spot or went back in step 4 is not known. The turns can still be read against the interface. New views arrive after the pause and after every motion, and they are the only source the model has for where the block went. A position has to be measured on a current image, because the harness refuses a query that cites an outdated observation. A close can be sent as its own command, which puts an image of the gripper in front of the model before it commits to a lift. Across its five trials η₀ used a median of 13 calls, 9 actions and 4 visual queries, and none of the ten trials in this test went beyond 28 calls or 15 actions. [§2.2][p3] · [Table 6][p11] · [§5.4][p12]

The paper describes no training episode in which someone moves an object. The nearest material sits in Stage 2, where a teacher grasp misses, the next image shows an empty gripper and the teacher reasons about where to grasp next. Whether those retained misses are what taught the recovery is a comparison the authors say they have not run. [§3.2][p5] · [§6.2][p17]

## Evidence

All Qwen-based checkpoints are scored through the same OpenETA commands from fixed initial states. A trial ends when the model issues `finish` or when one hour of wall-clock time has passed, counting model inference, simulator execution and API waits. The benchmark grades the outcome automatically. LIBERO has 40 tasks with 10 starts each, and the teacher episodes cover 38 of those tasks. LIBERO-Pro has 200 perturbed task variants with 5 starts each. RoboCasa here means the 24 kitchen tasks used to evaluate Cosmos Policy, with 10 starts each. Models are served in BF16 with sampling at temperature 0.8, so every rate below comes from one sampled run per start. [§4.1][p6] · [Appendix A.3][p23]

| Setting and sample | Comparison | Measured outcome |
| --- | --- | --- |
| LIBERO simulation, 400 trials | Qwen Base, Stage 1, Stage 2 only and η₀ with the same commands and time limit | **18.0% → 68.3% → 85.5% → 88.5%** [Table 3][p7] |
| LIBERO-Pro simulation, 1,000 trials | Same four checkpoints. Stage 1 data include 617 LIBERO-Pro records. Stage 2 only saw none. | **17.2% → 64.3% → 79.9% → 82.0%**, or 172 of 998 valid starts, then 643, 799 and 820 of 1,000 [Table 3][p7] · [Table 5][p10] |
| RoboCasa simulation, 240 trials, no RoboCasa episodes in Stage 2 | Same four checkpoints | **25.0% → 35.0% → 50.4% → 53.3%**. Base and Stage 2 only differ by 61 successful starts. [Table 3][p7] · [§6.1][p17] |
| LIBERO-Pro, 613 starts solved by both Stage 1 and η₀ | Stage 1 against η₀ on identical starts | Mean time **13.83 → 5.98 min**. Model calls 37.59 → 26.12. Generated tokens **95,470 → 19,620** per trial. [Table 5][p10] |
| LIBERO-Pro by perturbation, 200 η₀ trials per axis | η₀ against leaderboard results for π₀.₅, OpenVLA and π₀ at 50 trials per variant | Task change **81.0%** against 0.8%, 0.0% and 0.0%. Rephrased instruction **83.5%** against 95.8%, 97.3% and 90.5%. [Fig. 7][p8] |
| Physical Franka arm, 10 block and 10 food placements in a held-out workspace | Qwen Base against η₀ without fine-tuning, 120 calls and 80 actions per trial | **1/20 against 20/20**. Rejected calls 1,570 of 2,090 against 12 of 285. [Table 6][p11] · [Table 8][p23] |
| Physical Franka arm, block moved mid-reach, 5 trials per model | Stage 2 only against η₀ | **5/5 and 5/5**. First sideways target at 100 mm or higher in 2 of 5 trials against 5 of 5. [Table 7][p14] |

### What does the checkpoint ladder isolate?

Read the first three rows from left to right. The interface, the starts, the time limit and the serving settings stay fixed. From Qwen Base to Stage 2 only, the one thing that changes is 2,279 updates on teacher episodes from LIBERO. RoboCasa is the cleanest of the three tests. Stage 2 only received no RoboCasa data of any kind, so its 61 extra successes out of 240 come from episodes recorded in a different simulator. [§4.3][p7] · [§6.1][p17]

What the ladder cannot say is why the base model failed. The authors name two explanations that both fit. The policy may have learned when to query depth and when to revisit a grasp. It may also have learned to phrase a plan in the command format the harness accepts. Their numbers from the physical arm make the second reading hard to dismiss. Over 20 placements Qwen Base made 2,090 calls, and 1,570 were rejected. The JSON parser turned away 1,538 replies at the first character, often because they began with prose. η₀ had 12 of 285 rejected. The paper gives no rejection counts for the simulation runs. [§6.1][p17] · [Table 8][p23]

Stage 1 adds 2 to 3 points on each benchmark once Stage 2 is in place. On the same 1,000 LIBERO-Pro starts, η₀ solved 75 that Stage 2 only missed, and Stage 2 only solved 54 that η₀ missed. An exact sign test on those 129 starts gives p ≈ 0.08 (my calculation), and starts that share a task variant are not independent. On the ten long-horizon tasks of LIBERO-Pro the two models are level, 51.6% against 51.2%. With one sampled run per start, I read the Stage 1 gain in success rate as suggestive (my reading). [§3.3][p6] · [Table 3][p7]

**The model card gives a second tally for the same checkpoint.** On Hugging Face the authors list 359 of 400 on LIBERO (89.75%), 823 of 999 on LIBERO-Pro (82.38%) and 125 of 239 on RoboCasa (52.30%) for the step-2,279 weights, with two context-compression failures excluded as infrastructure errors. Table 3 of the paper gives 88.5%, 82.0% and 53.3%. The two public tallies differ by 0.38 to 1.25 points, in both directions (my calculation). That spread is a useful yardstick for the 2 to 3 point steps above. [Model card, checked 2026-12-25][card] · [Table 3][p7]

Stage 2 also changes how long a trial takes. On the 613 shared starts, motions fell from 23.25 to 15.99 and model calls by a similar 31%, while generated tokens fell 79%. Output per call dropped from about 2,540 tokens to 751, so most of the saved time is shorter turns. Stage 1 plays no part in this. On the 745 starts solved by both η₀ and Stage 2 only, mean times were 388.4 s and 389.3 s. Of the 180 η₀ failures, 174 ran into the one-hour limit and six failed during context compression. [Table 5][p10] · [§3.3][p6]

LIBERO-Pro-10 accounts for 121 of those 180 failures, and 46 of them come from the two tasks the teacher never solved. η₀ solved 0 of 20 trials on those tasks in LIBERO-10 and 4 of 50 on their LIBERO-Pro variants. On the other eight long tasks it solved 125 of 200, against 691 of 750 across the three shorter suites. [§4.4][p8] · [Table 4][p9]

### Where do the VLA numbers come from?

{% assign perturbations = page.figures[3] %}{% include paper-figure.html figure=perturbations lang="en" %}

LIBERO-Pro perturbs each LIBERO task along five axes. The VLA results in Figure 7 are taken from the official leaderboard, which uses 50 trials per task variant. η₀ has 5 trials per variant, 200 per axis. The ranking flips with the axis. When the instruction is rephrased, the three VLAs score 90.5% to 97.3% and η₀ 83.5%. When the task itself changes, they score 0.0% to 0.8% and η₀ 81.0%, which is 162 of 200 trials. Object positions show the same split, 82.0% against 0.0% to 20.8%. With changed object identities η₀ trails again, 81.0% against 90.5% to 96.0%. Changed layouts fall in between, 82.5% against 38.8% to 68.0%. The authors’ explanation is that the VLAs lead where memorized motion patterns still apply, while Position and Task both require replanning the trajectory. [§4.4 and Fig. 7][p8] · [Table 4][p9]

A gap of 80 points over 200 trials does not hinge on the trial count, but its interpretation hinges on protocol (my reading). η₀ had up to an hour per trial and could query depth. The leaderboard entries were run under their own protocol, which this paper does not restate. The Stage 1 data of η₀ also contained 617 LIBERO-Pro records. Stage 2 only, which saw none, reached 79.9% overall, and the paper gives no per-axis numbers for it. [§4.1][p6] · [Fig. 7][p8]

Two agentic baselines sit in between. [PEAR, which trains the same Qwen3.8-27B with success rewards from simulator rollouts where η₀ uses recorded teacher episodes](/paper/p/2611.18562/), is listed at 61.5% on LIBERO-Pro, taken as the higher of its native harness and OpenETA. The teacher Kimi K3.1 Pro reaches 62.3% with up to 12 hours and at most 40 motions per trial. η₀ has one hour and averages 40.47 motions. Within the first hour Kimi had 515 successes to 820 for η₀, so the student leads on wall-clock time, under a different motion cap. [Table 3][p7] · [Fig. 8][p9]

### What changed on the real arm?

On single-object placement Qwen Base completed 1 of 20 trials and η₀ all 20. Of the 19 Qwen Base failures, 15 ran out of calls, two triggered protective stops and two ended with `finish` while the object lay outside the container. η₀ also sorted two cubes and two cylinders into a tray and a basket in 4 of 5 trials and finished all 5 displaced-block trials, 29 of 30 overall. It remains slow. The median was 116.1 s for a block and 178.9 s for a food item. [Table 6][p11] · [Appendix A.4][p23]

The displaced-block test is where the two trained models meet on hardware. Both placed the block in all five trials, so finding a moved object again did not need Stage 1. What Stage 1 changed is the route.

| First sideways move after the pause | Trial 1 | Trial 2 | Trial 3 | Trial 4 | Trial 5 |
| --- | --- | --- | --- | --- | --- |
| η₀ target height (mm) | 140 | 140 | 120 | 180 | 120 |
| η₀ closes at the old location | 1 | 0 | 0 | 1 | 0 |
| η₀ closes after moving sideways | 1 | 1 | 1 | 1 | 1 |
| Stage 2 only target height (mm) | 40 | 42 | 250 | 40 | 150 |
| Stage 2 only closes at the old location | 0 | 0 | 1 | 1 | 1 |
| Stage 2 only closes after moving sideways | 1 | 3 | 1 | 1 | 1 |

η₀ set the target of its first sideways move between 120 and 180 mm in every trial, so the gripper climbed as it travelled. That includes the three trials with no miss at the old location. Stage 2 only chose a high target twice, 250 and 150 mm, and both times an empty grasp had come first. In its other three trials it crossed the table at 40 to 42 mm. In trial 2 that cost it. It moved 320 mm at grasp height, where a finger can reach the block before the gripper is centered over it. By the end of the move the block had shifted and rotated, and the gripper closed on empty space twice before grasping it. The authors read the η₀ pattern as approaching from above by default. [§5.5][p13] · [Table 7 and Fig. 14][p14]

{% assign heights = page.figures[4] %}{% include paper-figure.html figure=heights lang="en" %}

The comparison is narrow in three ways. Each model has five trials. The block was displaced differently each time, which is why the authors compare the commanded height of the first sideways move and not the paths. The budgets also differed, 120 calls and 80 actions for η₀ against 72 and 40 for Stage 2 only, though no trial came near either limit. [§5.4][p12] · [Fig. 14][p14] · [§6.5][p17]

Two more sets of observations come without success rates. On a dual-arm Piper that never appeared in training, η₀ completed a two-object cooking task in 879.7 s with 32 model calls, 15 actions and 14 visual queries. In garment folding it laid one cuff across the shirt and then pulled the garment out of position. In drawer storage it opened the drawer but did not lift the pen, whose transparent barrel often returned no valid depth. In the one-shot tests a single demonstration went into the context with the weights fixed. After seeing the arm write the digit 2, η₀ wrote E, T and A and went back to add the crossbar of the A. [§5.6][p15] · [§5.7][p16] · [Appendix E][p37]

## Further Analysis

The target problem is control in a scene that changes after the plan is made. The novelty lies less in the architecture, an unmodified VLM, than in the training setup. Teacher and student speak the same five commands, so distillation reduces to recording complete episodes, and a twin that skips pre-training with the same data order shows what each stage contributes. The finding to take away is that 2,083 simulated episodes were enough for look, retry and place to appear on a real arm, while robot pre-training showed up as a difference in approach height. Stage 2 is also the smaller job, 2,279 updates on 16 GPUs against 6,000 updates on 128. [§3.3][p6] · [§6.1][p17] · [Appendix A.2][p22]

η₀ learns recovery from misses that happen to sit inside successful teacher episodes. [AuroRUA starts from the same Qwen3.8-27B but returns to the turn where the student itself failed and trains on the repaired continuation](/paper/p/2612.31345/). It reports 78.8% on Task and 83.0% on Position in LIBERO-PRO with ten seeds per task, next to 81.0% and 82.0% for η₀ with five starts per variant. Tools and protocols differ between the two papers, so I take the pair as a design contrast and not a ranking (my reading).

**Limitation (authors).** The checkpoints share a pretrained VLM, so the comparisons leave open which skills predate robot supervision. A comparison with constrained output for all checkpoints is still needed to separate decisions from command format. A student trained without the recovery exchanges is missing. The physical evidence is one arm and five displacements per model, and the absence of recorded contact flags does not establish safety. [§§6.1–6.2 and 6.5][p17]

**Limitation (my reading).** The Stage 1 gain in success is 2 to 3 points from one sampled run per start, the same order as the difference between the paper and the model card. The VLA and teacher comparisons cross protocols and budgets. In the traced trial the two turns that most need explaining, the close on an empty spot and the return, come without the reasoning of the model.

**Proposed check.** Rerun Qwen Base and Stage 2 only on the same 240 RoboCasa starts with output constrained to the command schema, as the authors suggest, and report rejected calls per trial beside success. If the constrained base model stays near 25.0%, the 61 extra successes reflect decisions. If it climbs toward 50.4%, they were mostly formatting.

### Related Papers

- [How PRIME reaches a similar measure-then-move loop from binary RL rewards on 512 generated tasks, with no demonstrations](/paper/p/2612.33800/)
- [How JevBot generates zero tokens per decision, against 751 output tokens per call for η₀](/paper/p/2612.38446/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 계획을 세운 뒤에도 장면은 바뀐다. 팔이 내려가는 동안 누군가 블록을 옮기면 model은 이를 알아채고 블록을 다시 찾아 팔의 방향을 바꿔야 한다. LIBERO-Pro에서 task 자체를 바꾸면 VLA 세 종의 success rate는 0.0–0.8%에 그친다.
- **기여.** η₀는 text만 생성해 로봇을 제어하는 27B model이다. Pixel이나 box의 depth를 묻고, 동작 하나를 보내고, 새 영상을 본 뒤 다시 판단한다. 같은 다섯 가지 명령을 simulation과 실물 팔에서 그대로 쓴다.
- **Novelty.** 두 번째 학습 단계는 teacher model인 Kimi K3.1 Pro가 이 interface로 LIBERO를 푼 episode 전체를, 빗나간 grasp까지 포함해 그대로 학습한다. 이 episode만으로 학습한 대조 model을 따로 만들어 robot pre-training 없이 얻는 능력을 잰다.
- **검증.** 대조 model은 RoboCasa 데이터 없이 RoboCasa 240회의 success rate를 25.0%에서 50.4%로 올렸고, 실물 Franka에서 접근 도중 옮겨진 블록을 5회 중 5회 다시 찾아 놓았다. 전체 η₀는 LIBERO-Pro 82.0%, Franka 30회 중 29회 성공을 기록했다.
- **한계.** 실물 팔에서 base model이 보낸 명령의 75.1%는 거부됐다. 따라서 향상의 일부는 더 나은 판단이 아닌 유효한 명령 형식에서 왔을 수 있다. 실물 비교는 팔 한 대, model당 다섯 번의 블록 이동에 한정된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

저자들은 *robot use*를 한 가지 능력으로 정의한다. Agentic model이 공용 interface로 로봇을 제어하면서 무엇을 관측하고 어떻게 움직이고 언제 계획을 고칠지 스스로 정하는 능력이다. η₀는 Qwen3.8-27B Base의 architecture를 그대로 쓰고 별도의 action head가 없다. 로봇에 내리는 모든 결정은 text로 나가고, 장면에 관한 정보는 영상이나 짧은 결과로 돌아온다. [§1][p2] · [§2.3][p4]

### 한 turn에 무엇이 오가나

OpenETA는 model과 로봇 사이에 놓인다. 저자들은 이를 perception과 actuation을 위한 stateless interface라고 부르며, simulation과 실물에서 명령이 같다. [§2.1][p3] · [Table 1][p4]

| 명령 | Model이 보내는 것 | 돌아오는 것 |
| --- | --- | --- |
| `mark_point` | Camera view의 pixel 하나 | 그 pixel에 해당하는 표면의 3D 위치와 tool로부터의 offset |
| `bbox` | Camera view의 사각형 하나 | 사각형 안에서 depth가 유효한 3D 점들의 요약 |
| `move_to` | 측정된 pose를 기준으로 한 이동량(mm)과 axis–angle 회전(도). Robot base frame으로 표현한다 | 실행 결과와 새 view |
| `motion_traj` | 지정한 tick에 도달할 절대 end-effector 목표의 열 | 실행 결과와 새 view |
| `finish` | 종료 결정 | 시도가 끝나고 benchmark가 성공 여부를 판정 |

LIBERO에서 model은 external view와 wrist view를 각각 512 × 512 pixel로 본다. Wrist view에는 측정된 tool center point에 robot base 축이 10 mm 간격 눈금과 함께 그려진다. Depth는 두 query 명령을 통해, model이 고른 pixel이나 box에 대해 받는다. 모든 호출은 어느 관측을 가리키는지 밝혀야 한다. Harness는 지난 관측의 식별자를 거부한다. 손목이 움직인 뒤에는 이전에 고른 pixel이 같은 표면을 가리킨다는 보장이 없기 때문이다. [§2.2][p3] · [부록 A.1][p22]

그림 3은 Franka에서 당근을 다루는 시도의 세 turn을 보여 준다. η₀는 먼저 pixel (328, 260)을 묻고, 그 표면이 robot base frame에서 (503, −60, −49) mm에 있다는 답을 받는다. 이어 같은 camera frame의 box 두 개에 대해 depth 통계를 요청한다. 세 번째 명령은 그리퍼를 목표 위 (503, −60, 150) mm로 옮긴다. Query한 점의 수평 좌표는 그대로 두었고 접근 높이는 model이 정했다. OpenETA는 새 camera frame과 측정 높이 150.8 mm를 돌려준다. [§2.4와 Fig. 3][p4]

상대 이동은 로봇이 실제로 측정한 pose에서 출발한다. 팔이 목표에 못 미쳤다면 다음 이동은 멈춘 지점에서 시작한다. Simulator는 목표 사이를 20 Hz로 보간한다. 한 segment는 1–60 tick, 길어야 3초(필자의 계산)이고 그리퍼 명령은 하나만 담는다. 따라서 닫기와 들어 올리기를 두 명령으로 나눌 수 있고, 그 사이의 영상에서 손가락이 무엇을 쥐었는지 확인할 수 있다. [§2.2][p4] · [부록 A.1][p22]

각 명령은 지시문, 지금까지의 상호작용 이력, 현재 관측이 주어졌을 때 model이 sampling한 결과다. Query는 팔이 멈춰 있는 동안 이력만 늘린다. 동작은 새 view를 돌려주고, 거기에는 아무도 알려 주지 않은 변화가 담길 수 있다. 이력이 262,144 token window 가운데 200,000 token에 이르면 model이 목표, 진행 상황, pose, 미해결 질문을 약 4,096 token으로 요약하고 새 영상에서 이어 간다. 전체 ETA System에는 선택 사항인 두 계층이 더 있다. 지시가 모호할 때 짧은 text 힌트를 주는 coordinator와, 동작 전에 inverse kinematics와 충돌을 검사하는 checker다. 주요 benchmark는 둘 다 쓰지 않았다. [§2.3][p4] · [§2.4][p5] · [Fig. 2][p3]

### 판단은 어디서 배웠나

두 학습 단계 모두 next-token prediction을 쓰고 vision encoder, visual projection, language model 전체를 갱신한다. [§3][p5] · [부록 A.2][p22]

{% assign paths = page.figures[1] %}{% include paper-figure.html figure=paths lang="ko" %}

**Stage 1**은 embodied pre-training 단계로, base model에 물체 위치 찾기, subtask 계획, 로봇 동작 예측을 가르친다. 17개 출처의 예시 3,924,369개를 쓴다. 실물 기록에는 BridgeData V2, DROID, RoboMIND가, simulation 데이터에는 LIBERO, LIBERO-Pro, RLBench, VLABench가 포함된다. Sequence 길이 차이가 커서 다섯 pool의 비중을 input token 기준으로 맞췄다.

| Pool | 예시 수 | Input token 비중 | Model이 예측하는 것 |
| --- | --- | --- | --- |
| Native robot commands | 18,738 | 30% | 44차원 AgiBot 명령열 |
| Simulated interactions | 7,476 | 30% | Episode 전체와 더 짧은 action 구간 |
| End-effector waypoints | 1,230,440 | 25% | 시각이 붙은 pose와 그리퍼 상태 |
| Planning | 1,312,668 | 10% | 굵은 단위와 세밀한 단위의 subtask 열 |
| 2D grounding | 1,355,047 | 5% | 영상 위의 점, box, 경로 |

앞의 두 pool은 예시 수로는 0.67%지만 token 예산의 60%를 받는다. 학습은 최대 262,144 token짜리 pack 16개를 한 update로 묶어 H200 GPU 128개에서 6,000 update를 수행하고, learning rate의 최댓값은 5 × 10⁻⁶이다. [§3.1과 Table 2][p5] · [부록 A.2][p22]

**Stage 2**는 agentic SFT 단계이고 turn 단위의 행동을 가르친다. Kimi K3.1 Pro가 같은 OpenETA 명령으로 LIBERO를 제어했고, simulation 장면에서 어디의 depth를 물을지도 직접 골랐다. 저자들은 성공으로 끝난 episode 2,083개를 남겼다. LIBERO 40개 task 중 38개를 덮고 task마다 51–60개다. 성공 여부는 episode가 끝났을 때 판정했고 그 전의 과정은 모두 기록에 남겼다. 유효한 turn마다 chain of thought 전체와 JSON 명령이 들어 있다. Grasp가 빗나간 뒤라면 빈 그리퍼의 영상과, 다음에 어디를 잡을지에 관한 teacher의 추론도 남는다. 나머지 두 task는 teacher가 한 번도 풀지 못했다. 두 task의 지시문은 기준 시점 없이 왼쪽과 오른쪽을 말한다. [§1][p2] · [§3.2와 Fig. 5][p6] · [§4.4][p9]

긴 episode는 관측 사이에서 잘라 fragment 2,279개로 만들었고, 여기에 teacher turn 55,076개가 들어 있다. Episode당 약 26 turn이다(필자의 계산). Fragment의 평균 길이는 64,001 token, 최대는 129,560 token이다. Loss는 추론과 명령 token에 걸고 관측과 tool 결과는 context로 쓴다. Update마다 fragment 두 개를 쓰고, 서로 독립적으로 섞은 두 pass를 이어 2,279 update를 수행한다. Learning rate는 2 × 10⁻⁶, GPU는 H200 16개다. 학습 중 student가 simulator에서 직접 행동하는 일은 없다. [§3.2][p6] · [부록 A.2][p23]

**Stage 2 only**는 이 글의 해석이 기대는 대조군이다. 같은 teacher episode, 같은 sampling 순서, 같은 optimizer 설정으로 Qwen Base에서 Stage 2를 다시 수행했다. 달라진 것은 시작 가중치뿐이고 두 model 모두 2,279번째 step의 checkpoint를 쓴다. [§3.2][p6] · [Fig. 4][p5] · [부록 A.2][p23]

### 블록이 옮겨지면 무슨 일이 일어나나

저자들은 이 판단을 실물 Franka 팔에서 시험했다. 그리퍼는 Robotiq 2F이고 카메라는 external, wrist, auxiliary 세 대다. 각 view는 512 × 512 center crop이며 model은 세 view 어디서든 pixel의 depth를 물을 수 있다. 가중치는 갱신하지 않았다. Tabletop 구성, 물체, 지시문은 두 학습 단계 어디에도 넣지 않았다. [§5.1][p11]

지시는 나무 블록을 흰 트레이에 놓으라는 것이다. 그리퍼가 처음으로 100 mm 아래로 내려오면 실험자가 팔을 멈추고 블록을 옮긴다. 재개할 때 model은 새 영상만 받고 추가 지시는 받지 않는다. Model이 `finish`를 내고 검토자가 마지막 영상에서 블록이 놓인 것을 확인하면 성공이다. 저자들이 그림으로 보여 준 것은 η₀의 trial 4다. [§5.4][p12] · [§5.1][p11]

1. **멈춤.** 그리퍼는 블록이 처음 있던 자리 위 약 40 mm 높이에 있다. 블록은 이제 200 mm 남짓 떨어져 있다. 두 값은 그래프에서 읽었다. [Fig. 14][p14]
2. **빈 자리에서 닫기.** η₀는 원래 위치에서 그리퍼를 닫았고 손가락 사이에는 아무것도 없었다. 논문에 실린 그 순간의 사진에는 블록이 옆쪽에 보인다. [Fig. 12][p13] · [Table 7][p14]
3. **첫 수평 이동.** 다음 이동은 블록 쪽을 향했고 목표 높이는 180 mm였다. η₀의 다섯 trial 가운데 가장 높다. 그래프에서 그리퍼는 이동하면서 올라간다. [Table 7][p14]
4. **되돌아갔다가 다시 이동.** 그래프의 다음 구간에는 원래 위치 쪽으로 “goes back”이라는 표시가 붙어 있다. 그 뒤 더 낮은 경로로 두 번째 이동이 이어지고 최고 높이는 약 120 mm다. [Fig. 12][p13]
5. **Grasp.** 그리퍼가 블록 위에서 내려오고, 새 위치에서의 첫 닫기로 블록을 잡는다. [Table 7][p14]
6. **종료.** 팔이 블록을 들어 트레이 위로 옮긴 뒤 놓는다. `finish`에 붙은 영상 observation-011에 블록이 트레이 안에 있다. [부록 A.4][p23]

{% assign recovery = page.figures[2] %}{% include paper-figure.html figure=recovery lang="ko" %}

논문은 이 trial의 경로만 싣고 model의 추론 text는 싣지 않았다. 그래서 왜 빈 자리에서 그리퍼를 닫았는지, 4단계에서 왜 되돌아갔는지는 알 수 없다. 다만 각 turn을 interface의 규칙에 비추어 읽을 수는 있다. 멈춘 직후와 매 동작 뒤에 새 view가 오고, model이 블록의 새 위치를 알 수 있는 근거는 이 view뿐이다. Harness가 지난 관측을 가리키는 query를 거부하므로 위치는 현재 영상에서 다시 재야 한다. 닫기를 별도 명령으로 보내면 들어 올리기 전에 그리퍼의 영상을 먼저 볼 수 있다. η₀의 다섯 trial은 중앙값 기준 호출 13회, 동작 9회, visual query 4회를 썼고, 이 시험의 열 trial 모두 호출 28회와 동작 15회 안에서 끝났다. [§2.2][p3] · [Table 6][p11] · [§5.4][p12]

논문이 설명한 학습 데이터에는 누군가 물체를 옮기는 episode가 없다. 가장 가까운 자료는 Stage 2에 있다. Teacher의 grasp가 빗나가고, 다음 영상에 빈 그리퍼가 보이고, teacher가 다음에 어디를 잡을지 추론하는 대목이다. 이렇게 남겨 둔 실패가 실제로 복구를 가르쳤는지는 저자들도 아직 비교하지 않았다고 밝힌다. [§3.2][p5] · [§6.2][p17]

## 검증 결과

Qwen 기반 checkpoint는 모두 같은 OpenETA 명령으로, 고정된 시작 상태에서 평가했다. Model이 `finish`를 내거나 wall-clock 기준 한 시간이 지나면 시도가 끝난다. 이 한 시간에는 model inference, simulator 실행, API 대기가 포함된다. 성공 여부는 benchmark가 자동으로 판정한다. LIBERO는 40개 task에 시작 상태 10개씩이고, 그중 38개 task가 teacher episode에 들어 있다. LIBERO-Pro는 perturbation을 준 task variant 200개에 시작 상태 5개씩이다. 여기서 RoboCasa는 Cosmos Policy 평가에 쓰인 kitchen task 24개를 뜻하며 시작 상태는 10개씩이다. Model은 BF16으로 serving하고 temperature 0.8로 sampling했다. 따라서 아래의 모든 비율은 시작 상태마다 한 번 sampling한 실행에서 나온 값이다. [§4.1][p6] · [부록 A.3][p23]

| 환경과 표본 | 비교 조건 | 측정 결과 |
| --- | --- | --- |
| LIBERO simulation, 400회 | Qwen Base, Stage 1, Stage 2 only, η₀. 명령과 시간 제한이 같다 | **18.0% → 68.3% → 85.5% → 88.5%** [Table 3][p7] |
| LIBERO-Pro simulation, 1,000회 | 같은 네 checkpoint. Stage 1 데이터에 LIBERO-Pro 기록 617개가 있고 Stage 2 only는 하나도 보지 않았다 | **17.2% → 64.3% → 79.9% → 82.0%**. 성공 수는 유효한 998회 중 172회, 이어 1,000회 중 643회, 799회, 820회 [Table 3][p7] · [Table 5][p10] |
| RoboCasa simulation, 240회, Stage 2에 RoboCasa episode 없음 | 같은 네 checkpoint | **25.0% → 35.0% → 50.4% → 53.3%**. Base와 Stage 2 only의 차이는 성공 61회다. [Table 3][p7] · [§6.1][p17] |
| LIBERO-Pro, Stage 1과 η₀가 모두 성공한 시작 상태 613개 | 같은 시작 상태에서 Stage 1과 η₀ | 평균 시간 **13.83 → 5.98분**. Model 호출 37.59 → 26.12회. 시도당 생성 token **95,470 → 19,620개**. [Table 5][p10] |
| LIBERO-Pro perturbation별, η₀는 축마다 200회 | η₀와 leaderboard의 π₀.₅, OpenVLA, π₀(variant당 50회) | Task 변경 **81.0%** 대 0.8%, 0.0%, 0.0%. 지시문 바꿔 쓰기 **83.5%** 대 95.8%, 97.3%, 90.5%. [Fig. 7][p8] |
| 실물 Franka 팔, 학습에서 제외한 작업 공간에서 블록 놓기 10회와 food 놓기 10회 | Fine-tuning 없는 Qwen Base와 η₀, 시도당 호출 120회와 동작 80회 | **1/20 대 20/20**. 거부된 호출은 2,090회 중 1,570회 대 285회 중 12회다. [Table 6][p11] · [Table 8][p23] |
| 실물 Franka 팔, 접근 도중 블록 이동, model당 5회 | Stage 2 only와 η₀ | **5/5와 5/5**. 첫 수평 이동의 목표 높이가 100 mm 이상인 trial은 5회 중 2회 대 5회다. [Table 7][p14] |

### Checkpoint 비교가 가려내는 것

표의 처음 세 행을 왼쪽에서 오른쪽으로 읽는다. Interface, 시작 상태, 시간 제한, serving 설정은 그대로다. Qwen Base에서 Stage 2 only로 갈 때 바뀌는 것은 LIBERO의 teacher episode로 수행한 2,279번의 update 하나다. 셋 중 RoboCasa가 가장 깨끗한 시험이다. Stage 2 only는 어떤 RoboCasa 데이터도 받지 않았으므로, 240회 중 61회의 추가 성공은 다른 simulator에서 기록한 episode만으로 얻은 것이다. [§4.3][p7] · [§6.1][p17]

이 비교로 알 수 없는 것은 base model이 왜 실패했는가다. 저자들은 결과와 양립하는 설명 두 가지를 든다. Policy가 언제 depth를 묻고 언제 grasp를 다시 시도할지를 배웠을 수 있다. Harness가 받아들이는 명령 형식으로 계획을 표현하는 법을 배웠을 수도 있다. 실물 팔의 수치를 보면 둘째 설명을 가볍게 넘기기 어렵다. 20회의 놓기에서 Qwen Base는 2,090회 호출했고 그중 1,570회가 거부됐다. JSON parser는 응답 1,538개를 첫 글자에서 거부했는데, 응답이 평문으로 시작한 경우가 많았다. η₀는 285회 중 12회가 거부됐다. Simulation 실행의 거부 횟수는 논문에 없다. [§6.1][p17] · [Table 8][p23]

Stage 2가 있는 상태에서 Stage 1을 더하면 benchmark마다 2–3%p가 오른다. 같은 LIBERO-Pro 시작 상태 1,000개에서 η₀는 Stage 2 only가 놓친 75개를 풀었고 Stage 2 only는 η₀가 놓친 54개를 풀었다. 결과가 엇갈린 이 129개에 exact sign test를 적용하면 p ≈ 0.08이다(필자의 계산). 같은 task variant를 공유하는 시작 상태끼리는 독립도 아니다. LIBERO-Pro의 long-horizon task 열 개에서는 51.6% 대 51.2%로 두 model이 같은 수준이다. 시작 상태마다 한 번만 sampling했으므로 Stage 1이 success rate에 준 이득은 아직 시사하는 수준으로 읽는다(필자의 판단). [§3.3][p6] · [Table 3][p7]

**Model card에는 같은 checkpoint의 다른 집계가 있다.** 저자들은 Hugging Face에서 2,279번째 step의 가중치에 대해 LIBERO 400회 중 359회(89.75%), LIBERO-Pro 999회 중 823회(82.38%), RoboCasa 239회 중 125회(52.30%)를 제시한다. Context compression 실패 두 건은 infrastructure error로 보고 제외했다. 논문의 Table 3은 88.5%, 82.0%, 53.3%다. 공개된 두 집계는 0.38–1.25%p만큼, 방향도 엇갈리게 다르다(필자의 계산). 위의 2–3%p 차이를 읽을 때 기준으로 삼을 만한 폭이다. [Model card, 2026-12-25 확인][card] · [Table 3][p7]

Stage 2는 시도에 걸리는 시간도 바꾼다. 공통으로 성공한 613개에서 동작은 23.25회에서 15.99회로, model 호출도 비슷하게 약 31% 줄었고 생성 token은 79% 줄었다. 호출당 출력은 약 2,540 token에서 751 token으로 줄었으니, 줄어든 시간의 대부분은 turn이 짧아진 데서 왔다. Stage 1은 여기에 기여하지 않는다. η₀와 Stage 2 only가 모두 성공한 745개에서 평균 시간은 388.4초와 389.3초였다. η₀의 실패 180회 중 174회는 한 시간 제한에 걸렸고 6회는 context compression 도중 실패했다. [Table 5][p10] · [§3.3][p6]

이 180회 중 121회가 LIBERO-Pro-10에서 나왔고, 그중 46회는 teacher가 풀지 못한 두 task에서 나왔다. η₀는 LIBERO-10에서 이 두 task의 20회를 모두 실패했고 LIBERO-Pro variant에서는 50회 중 4회 성공했다. 나머지 여덟 개의 긴 task에서는 200회 중 125회 성공했다. 더 짧은 세 suite에서는 750회 중 691회 성공했다. [§4.4][p8] · [Table 4][p9]

### VLA 수치는 어디서 왔나

{% assign perturbations = page.figures[3] %}{% include paper-figure.html figure=perturbations lang="ko" %}

LIBERO-Pro는 LIBERO의 각 task를 다섯 축으로 바꾼다. 그림 7의 VLA 결과는 공식 leaderboard에서 가져온 값이고, leaderboard는 task variant당 50회를 시도한다. η₀는 variant당 5회, 축마다 200회다. 순위는 축에 따라 뒤집힌다. 지시문만 바꿔 쓰면 VLA 세 종은 90.5–97.3%, η₀는 83.5%다. Task 자체를 바꾸면 VLA는 0.0–0.8%, η₀는 81.0%(200회 중 162회)다. 물체 위치를 바꿀 때도 82.0% 대 0.0–20.8%로 같은 방향이다. 물체의 종류를 바꾸면 η₀가 다시 뒤진다. 81.0% 대 90.5–96.0%다. Layout을 바꾼 경우는 그 사이로, 82.5% 대 38.8–68.0%다. 저자들은 VLA가 외운 동작 패턴이 그대로 통하는 축에서 앞서고, Position과 Task는 둘 다 trajectory를 다시 계획해야 하는 축이라고 설명한다. [§4.4와 Fig. 7][p8] · [Table 4][p9]

200회에서 80%p가 벌어진 차이는 시도 횟수 때문에 달라지지 않지만, 그 차이의 해석은 protocol에 달려 있다(필자의 판단). η₀는 시도당 최대 한 시간을 쓰고 depth를 물을 수 있었다. Leaderboard의 VLA는 자체 protocol로 실행됐고 이 논문은 그 조건을 다시 적지 않았다. 또 η₀의 Stage 1 데이터에는 LIBERO-Pro 기록 617개가 있었다. 하나도 보지 않은 Stage 2 only는 전체 79.9%였고 축별 수치는 논문에 없다. [§4.1][p6] · [Fig. 7][p8]

Agentic baseline 두 개는 그 사이에 있다. [PEAR는 같은 Qwen3.8-27B를 teacher episode 대신 simulator rollout의 성공 보상으로 학습한 model](/paper/p/2611.18562/)이고, LIBERO-Pro에서는 자체 harness와 OpenETA 중 높은 쪽인 61.5%로 실렸다. Teacher인 Kimi K3.1 Pro는 시도당 최대 12시간, 동작 40회 한도에서 62.3%다. η₀는 한 시간 제한에 평균 40.47회의 동작을 썼다. 첫 한 시간 안의 성공 수는 Kimi 515회, η₀ 820회다. Student가 wall-clock 시간으로는 앞서지만 동작 한도가 다른 비교다. [Table 3][p7] · [Fig. 8][p9]

### 실물 팔에서는 무엇이 달랐나

물체 하나를 놓는 과제에서 Qwen Base는 20회 중 1회, η₀는 20회 모두 성공했다. Qwen Base의 실패 19회 중 15회는 호출 한도를 다 썼고, 2회는 protective stop이 걸렸고, 2회는 물체가 용기 밖에 있는데 `finish`를 냈다. η₀는 정육면체 두 개와 원기둥 두 개를 트레이와 바구니로 나누는 sorting을 5회 중 4회 성공했고, 블록을 옮기는 시험 5회를 모두 마쳐 30회 중 29회 성공했다. 속도는 여전히 느리다. 중앙값으로 블록 하나에 116.1초, food 하나에 178.9초가 걸렸다. [Table 6][p11] · [부록 A.4][p23]

학습한 두 model을 실물에서 나란히 비교한 것은 블록을 옮기는 시험이다. 둘 다 다섯 번 모두 블록을 트레이에 놓았다. 옮겨진 물체를 다시 찾는 데는 Stage 1이 필요하지 않았다는 뜻이다. Stage 1이 바꾼 것은 가는 길이다.

| 멈춘 뒤 첫 수평 이동 | Trial 1 | Trial 2 | Trial 3 | Trial 4 | Trial 5 |
| --- | --- | --- | --- | --- | --- |
| η₀ 목표 높이(mm) | 140 | 140 | 120 | 180 | 120 |
| η₀ 원래 위치에서 닫은 횟수 | 1 | 0 | 0 | 1 | 0 |
| η₀ 수평 이동 뒤 닫은 횟수 | 1 | 1 | 1 | 1 | 1 |
| Stage 2 only 목표 높이(mm) | 40 | 42 | 250 | 40 | 150 |
| Stage 2 only 원래 위치에서 닫은 횟수 | 0 | 0 | 1 | 1 | 1 |
| Stage 2 only 수평 이동 뒤 닫은 횟수 | 1 | 3 | 1 | 1 | 1 |

η₀는 다섯 번 모두 첫 수평 이동의 목표 높이를 120–180 mm로 잡았고, 그리퍼는 이동하면서 올라갔다. 원래 위치에서 빈 grasp가 없었던 세 번도 마찬가지였다. Stage 2 only가 높은 목표를 잡은 것은 250 mm와 150 mm 두 번이고, 두 번 모두 빈 grasp가 먼저 있었다. 나머지 세 번은 40–42 mm 높이로 탁자 위를 가로질렀다. Trial 2에서는 그 대가를 치렀다. Grasp 높이에서 320 mm를 이동했는데, 이 높이에서는 그리퍼가 블록 위에 중심을 맞추기 전에 손가락이 블록에 닿을 수 있다. 이동이 끝났을 때 블록은 밀리고 돌아가 있었고, 그리퍼는 빈 자리를 두 번 쥔 뒤에야 블록을 잡았다. 저자들은 η₀가 실패 뒤가 아니어도 기본적으로 위에서 접근한다고 해석한다. [§5.5][p13] · [Table 7과 Fig. 14][p14]

{% assign heights = page.figures[4] %}{% include paper-figure.html figure=heights lang="ko" %}

이 비교의 범위는 세 가지 면에서 좁다. Model당 시도는 다섯 번이다. 블록을 옮긴 정도가 매번 달라서 저자들은 경로 대신 첫 수평 이동의 목표 높이를 비교했다. 한도도 달랐다. η₀는 호출 120회와 동작 80회, Stage 2 only는 72회와 40회였다. 다만 어느 trial도 한도 가까이 가지 않았다. [§5.4][p12] · [Fig. 14][p14] · [§6.5][p17]

Success rate 없이 제시된 관찰이 두 묶음 더 있다. 학습에 한 번도 나오지 않은 양팔 Piper에서 η₀는 물체 두 개를 다루는 cooking task를 879.7초, model 호출 32회, 동작 15회, visual query 14회로 마쳤다. 옷 접기에서는 소매 끝 하나를 셔츠 위에 올린 뒤 옷을 잡아당겨 자리를 흐트러뜨렸다. 서랍 과제에서는 서랍을 열었지만 펜을 들지 못했다. 투명한 펜대에서 유효한 depth가 나오지 않는 일이 잦았다. One-shot 시험에서는 가중치를 고정한 채 시연 하나를 context에 넣었다. 팔이 숫자 2를 쓰는 것을 본 뒤 η₀는 E, T, A를 썼고 A의 가로획을 넣으러 되돌아갔다. [§5.6][p15] · [§5.7][p16] · [부록 E][p37]

## 추가 분석

이 논문이 겨냥한 문제는 계획을 세운 뒤 장면이 바뀌어도 이어지는 제어다. Novelty는 손대지 않은 VLM인 architecture보다 학습 구성에 있다. Teacher와 student가 같은 다섯 명령을 쓰므로 distillation은 episode 전체를 기록하는 일로 줄어들고, pre-training을 건너뛴 대조 model을 같은 데이터 순서로 학습하면 각 단계의 기여를 따로 볼 수 있다. 가져갈 만한 결과는 simulation episode 2,083개만으로도 보고, 다시 시도하고, 놓는 행동이 실물 팔에서 나타났고, robot pre-training의 효과는 접근 높이의 차이로 드러났다는 점이다. Stage 2는 규모도 더 작다. GPU 128개로 6,000 update를 수행한 Stage 1과 달리 GPU 16개로 2,279 update를 수행했다. [§3.3][p6] · [§6.1][p17] · [부록 A.2][p22]

η₀는 teacher의 성공 episode 안에 우연히 들어 있는 실패에서 복구를 배운다. [AuroRUA는 같은 Qwen3.8-27B에서 출발하되 student 자신이 실패한 turn으로 돌아가 고쳐 낸 뒷부분을 학습한다](/paper/p/2612.31345/). AuroRUA는 task당 seed 10개로 LIBERO-PRO의 Task 78.8%, Position 83.0%를 보고했고, η₀는 variant당 시작 상태 5개로 81.0%와 82.0%다. 두 논문은 tool과 protocol이 다르므로 순위가 아닌 설계의 대비로 읽는다(필자의 판단).

**한계(저자).** 모든 checkpoint가 같은 pretrained VLM에서 출발하므로 어떤 능력이 robot supervision 이전부터 있었는지는 이 비교로 가릴 수 없다. 판단과 명령 형식의 효과를 나누려면 모든 checkpoint의 출력을 제약한 비교가 필요하다. 복구 과정을 뺀 시연으로 학습한 student도 아직 없다. 실물 근거는 팔 한 대와 model당 다섯 번의 블록 이동이고, 접촉 flag가 기록되지 않았다고 해서 안전이 입증된 것은 아니다. [§§6.1–6.2와 6.5][p17]

**한계(필자의 판단).** Stage 1이 success rate에 준 이득은 시작 상태마다 한 번 sampling한 실행에서 나온 2–3%p이고, 논문과 model card 사이의 차이와 같은 자릿수다. VLA와 teacher 비교는 protocol과 한도가 서로 다르다. 추적한 trial에서 설명이 가장 필요한 두 turn, 곧 빈 자리에서 닫은 것과 되돌아간 것에는 model의 추론이 공개되지 않았다.

**확인 제안.** 저자들이 제안한 대로 출력을 명령 schema로 제약하고 Qwen Base와 Stage 2 only를 같은 RoboCasa 시작 상태 240개에서 다시 실행해, success와 함께 시도당 거부된 호출 수를 보고한다. 제약한 base model이 25.0% 근처에 머물면 추가 성공 61회는 판단에서 온 것이다. 50.4% 쪽으로 올라가면 대부분 명령 형식의 효과였다.

### 관련 논문

- [PRIME이 시연 없이 생성 task 512개의 binary RL 보상만으로 비슷한 측정 후 이동 loop를 학습하는 과정](/paper/p/2612.33800/)
- [JevBot이 결정마다 token을 하나도 생성하지 않는 방식과 호출당 751 token을 출력하는 η₀의 대비](/paper/p/2612.38446/)

[p2]: https://arxiv.org/pdf/2612.40976v1#page=2
[p3]: https://arxiv.org/pdf/2612.40976v1#page=3
[p4]: https://arxiv.org/pdf/2612.40976v1#page=4
[p5]: https://arxiv.org/pdf/2612.40976v1#page=5
[p6]: https://arxiv.org/pdf/2612.40976v1#page=6
[p7]: https://arxiv.org/pdf/2612.40976v1#page=7
[p8]: https://arxiv.org/pdf/2612.40976v1#page=8
[p9]: https://arxiv.org/pdf/2612.40976v1#page=9
[p10]: https://arxiv.org/pdf/2612.40976v1#page=10
[p11]: https://arxiv.org/pdf/2612.40976v1#page=11
[p12]: https://arxiv.org/pdf/2612.40976v1#page=12
[p13]: https://arxiv.org/pdf/2612.40976v1#page=13
[p14]: https://arxiv.org/pdf/2612.40976v1#page=14
[p15]: https://arxiv.org/pdf/2612.40976v1#page=15
[p16]: https://arxiv.org/pdf/2612.40976v1#page=16
[p17]: https://arxiv.org/pdf/2612.40976v1#page=17
[p22]: https://arxiv.org/pdf/2612.40976v1#page=22
[p23]: https://arxiv.org/pdf/2612.40976v1#page=23
[p37]: https://arxiv.org/pdf/2612.40976v1#page=37
[card]: https://huggingface.co/OpenMOSS-Team/ETA0-27B
