---
layout: paper-brief
nav_exclude: true
section: paper
title: "Steer-S1: Scaling World-Action Models via Steerability Pretraining"
description: "Steer-S1 learns visual guidance by predicting how much motion remains. Marking progress in training videos raised success from 71% to 80% on eight RoboTwin tasks."
paper_id: "arxiv:2612.15277"
permalink: /paper/p/2612.15277/
comment_id: paper-2612.15277
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Hanyang Yu", "Haitao Lin", "Qijin She", "Wun Lam Yeung", "Yu Liu", "Yutong Wang", "Jingbo Zhang", "Zeyu Huang", "He Zhang", "Zeming Li", "Ping Tan"]
affiliations: ["The Hong Kong University of Science and Technology", "Tencent Robotics X", "Jilin University"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.15277v1
aliases: ["Steer-S1", "SteerData", "Guidance Progress Modeling", "GPM", "XTrainer2", "Steerability Pretraining"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.15277v1
  - label: Project and videos
    url: https://hanyangyu1021.github.io/Steer-S1/
  - label: Official implementation
    url: https://github.com/hanyangyu1021/Steer-S1
  - label: Pretraining and benchmark checkpoints
    url: https://huggingface.co/Hanyangyu/Steer-S1-ckpt/tree/main
summary: "A vision-language model picks a square on a tic-tac-toe board. Steer-S1 turns that choice into a grasp and placement, drawing on demonstrations where the future video shows how much of the requested motion remains."
summary_ko: "틱택토에서 VLM이 수를 읽고 목표 칸을 가리키면 Steer-S1이 말을 집어 그곳에 놓는다. 저자들은 시연 영상의 미래 프레임에 앞으로 움직여야 할 경로를 표시해, 같은 로봇이 그림으로 받은 지시를 실제 동작으로 옮기도록 학습했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.embodied-ai, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.wam, system.hierarchical-policy, release.open-code, release.open-weights, release.demo-video]
featured_tags: [family.wam, system.hierarchical-policy, mechanism.flow-matching, taskgen.video-prediction, bench.robotwin-2-0]
conditions:
  - label: "SteerData · 700,000 demonstration episodes with aligned subtask, object and end-effector annotations"
    source: "§3.1, Figs. 3–4, Eq. 1"
    tags: [resourcerole.introduced, resourcerole.training-source, datasetname.droid, datasource.robot-demonstrations, datasource.simulation-data, datasource.real-world-data, dataunit.episode, dataunit.trajectory, annotation.action-label, annotation.language-instruction, annotation.segmentation-mask, alignment.time-synchronized, alignment.cross-embodiment, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, reference.tcp]
  - label: "Steer-S1 · OpenWAM architecture, Wan2.2-TI2V-5B video branch and separate continuous-action expert"
    source: "§§3.2–3.4, Figs. 2, 5–6, Eqs. 2–6"
    tags: [methodrole.proposed-method, family.wam, family.world-model, role.executor, lineage.pretrained, lineage.world-model, adapt.architecture-reuse, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, learning.imitation-learning, trainstage.pretraining, trainstage.post-training, dataunit.video-clip, taskgen.video-prediction, modality.language, modality.proprioception, modality.rgb, execution.action-chunking, traincoverage.multi-embodiment-training]
  - label: "RoboTwin 2.0 · instruction-only Steer-S1 and Steer-S1 guided by Gemini 4 Argon"
    source: "§4.1, Table 1, Appendix A.1, Table S5"
    tags: [methodrole.proposed-method, family.wam, role.executor, agent.subgoal-planning, evalenv.simulation, bench.robotwin-2-0, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "RoboTwin 2.0 · inference guidance, post-training perturbations, visual targets and 750–6,500 hours of pretraining"
    source: "§§4.3–4.4, Figs. 8–9, Table 5, Appendix B.1"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, probe.controlled-ablation, probe.input-perturbation, dataquality.data-scaling, taskgen.video-prediction, ablation.data-matched, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation]
  - label: "RoboDojo · Terra-guided Steer-S1 on the complete benchmark"
    source: "§4.1, Table 2, Appendix A.1, Table S6"
    tags: [methodrole.proposed-method, family.wam, family.vlm, role.executor, agent.subgoal-planning, evalenv.simulation, bench.robodojo, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, evalcoverage.multi-task-evaluation]
  - label: "RoboDojo · direct Astra or Terra control and a frozen Steer-S1 executor on the same 50 cases"
    source: "§4.5, Table 6, Appendix A.1–A.3, Table S1"
    tags: [evalenv.simulation, bench.robodojo, probe.matched-baseline, role.planner, ablation.frozen-policy, statistics.paired-trials, action.cartesian-pose, action.gripper-command, execution.closed-loop, metric.success-rate, metric.task-score, metric.cycle-time, goal.compute-efficiency]
  - label: "XTrainer2 · standalone Steer-S1 on four physical manipulation tasks under clean, distractor and altered-light conditions"
    source: "§4.2, Table 3, Appendix C.1–C.5, Tables S2–S4"
    tags: [methodrole.proposed-method, family.wam, armcount.bimanual, embodiment.fixed-base-arm, eef.parallel-gripper, scenario.tabletop, evalenv.real-robot, modality.proprioception, modality.language, action.cartesian-pose, action.gripper-command, trainstage.fine-tuning, split.episode-split, execution.action-chunking, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "XTrainer2 tic-tac-toe · Sol receives the head and right-wrist views, Steer-S1 receives all three views"
    source: "§§3.5, 4.2, Table 4, Appendix C.1–C.4, Tables S2–S3, Fig. S4"
    tags: [methodrole.proposed-method, family.wam, family.vlm, system.hierarchical-policy, role.planner, role.executor, agent.subgoal-planning, agent.replanning, agent.failure-recovery, armcount.bimanual, embodiment.fixed-base-arm, eef.parallel-gripper, scenario.tabletop, evalenv.real-robot, modality.language, modality.proprioception, execution.action-chunking, execution.receding-horizon, task.pick-and-place, metric.success-rate, protocol.closed-loop-rollout]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.planner-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "XTrainer2 · Sol-guided equation solving and two placement rules inferred from a human demonstration"
    source: "§4.2, Table 4, Appendix C.2–C.4, Tables S2–S3"
    tags: [methodrole.proposed-method, system.hierarchical-policy, family.wam, family.vlm, role.planner, role.executor, task.pick-and-place, armcount.bimanual, evalenv.real-robot, scenario.multi-stage, modality.language, protocol.closed-loop-rollout, metric.success-rate]
  - label: "XTrainer2 · standalone π0.5 and OpenWAM-α policy baselines"
    source: "§4.2, Tables 3–4, Appendix C.4–C.5"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, family.wam, armcount.bimanual, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
figures:
  - image: /paper/p/2612.15277/images/steer-s1-pretraining-and-inference.webp
    alt:
      en: "A video expert and an action expert share information during pretraining. At deployment a VLM can send a subtask, box and path to Steer-S1."
      ko: "Pretraining에서 video expert와 action expert가 정보를 교환한다. 배포 때 VLM이 subtask, 대상 box, 경로를 Steer-S1에 전달할 수 있다."
    caption:
      en: "Follow the video branch on the left to its future frames and the action branch to its control sequence. On the right, the environment supplies the next observation after execution. The arrow marked “only S1” traces standalone execution from the task instruction, observation and robot state."
      ko: "왼쪽에서는 video branch가 미래 프레임을, action branch가 연속 행동을 예측한다. 오른쪽에서는 로봇이 실제로 움직인 뒤 환경에서 새 관측이 돌아온다. ‘only S1’ 화살표는 상위 VLM 호출 없이 동작하는 경로다."
    locator: "Yu et al., Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.15277v1#S3.F2
  - image: /paper/p/2612.15277/images/steer-s1-tic-tac-toe.webp
    alt:
      en: "Six frames from a physical tic-tac-toe game show a robot placing red X pieces as white O pieces accumulate on the board."
      ko: "실물 틱택토 한 판의 여섯 장면. 로봇이 빨간 X 말을 놓고 사람이 놓은 흰 O 말과 함께 판이 채워진다."
    caption:
      en: "The top row of the original figure shows one game at six selected times from 0 to 66 seconds. A red X and a white O are already on the board at 28 seconds. These intervals mark recorded frames, while the controller runs at 10 Hz within each movement."
      ko: "원 그림의 첫째 행이다. 한 판에서 0~66초 사이의 여섯 시점을 골랐다. 28초에는 빨간 X와 흰 O가 한 개씩 놓여 있다. 사진의 시간 간격과 각 동작 안에서 사용하는 10 Hz 제어 주기는 서로 다르다."
    locator: "Yu et al., Fig. S4, top row · PDF p. 21"
    source: https://arxiv.org/html/2612.15277v1#A3.F4
  - image: /paper/p/2612.15277/images/steer-s1-guidance-progress-ablation.webp
    alt:
      en: "Raw RGB and GPM attention maps, an overall success-rate chart, and per-task attention lift and image-space trajectory errors."
      ko: "Raw RGB와 GPM의 attention map, 두 조건의 성공률, 과제별 attention lift와 영상 좌표에서의 궤적 오차."
    caption:
      en: "The upper-right bars give success on eight randomized tasks. At bottom left, each point pair measures attention to a guided region for one task. At bottom right, lower pixel error means the projected tool followed the trajectory more closely on one of the six tasks shown."
      ko: "오른쪽 위는 무작위 8개 과제의 성공률이다. 왼쪽 아래는 과제별로 지시 영역에 모인 attention을, 오른쪽 아래는 별도로 표시한 6개 과제에서 도구의 투영 위치가 경로에서 벗어난 거리(px)를 보여준다."
    locator: "Yu et al., Fig. 9 · PDF p. 10"
    source: https://arxiv.org/html/2612.15277v1#S4.F9
---

## At a Glance

- **Problem.** A vision-language model (VLM) can choose a legal move on a board, yet directly specifying the robot motions for that move costs time and can miss the target.
- **Contribution.** Steer-S1 learns to manipulate from a task instruction and to accept an optional subtask, target box and coarse path drawn in the camera view.
- **Novelty.** Guidance Progress Modeling (GPM) trains the video branch to show where the designated object will be and how much of the requested path will remain while the action branch learns the demonstrated movement.
- **Evidence.** Adding those progress marks to future RGB targets raised success from 71% to 80% on eight randomized RoboTwin 2.0 tasks with the guidance inputs and action supervision held fixed.
- **Limit.** Rare motions can still defeat the executor even with accurate guidance. In the physical setup, one VLM call took about four seconds and Steer-S1 predicted an action chunk in about 150 milliseconds.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A human plays white O and the XTrainer2 robot moves first with red X. At the start of the game pictured in the appendix, the red pieces sit beside the empty board. By the 28-second frame, a red X and a white O occupy different squares. The next robot move depends on what the human has just done. It also depends on whether the robot is holding a piece. Those two facts enter the planner through different observations. GPT-6.2 Sol receives the current and previous head-camera and right-wrist images, the corresponding gripper opening and fingertip height, and its six most recent decisions. It can request a grasp, designate a square for placement, or hold and observe. A grasp or placement request includes a box and a coarse path for the right arm in camera coordinates. [Game protocol, PDF p. 19](https://arxiv.org/html/2612.15277v1#A3.SS4) · [Recorded game, PDF p. 21](https://arxiv.org/html/2612.15277v1#A3.F4)

Steer-S1 sees the image with the guidance drawn onto it, the subtask instruction and the robot state. The box identifies a piece or destination, and the path specifies the intended approach in two dimensions. To close its fingers around the piece, the policy still has to infer depth, hand orientation, gripper opening and timing. On this robot, one head view of 320 × 256 pixels and two wrist views of 160 × 128 form a 320 × 384 RGB input. For each arm, the recorded state contains three position coordinates, a quaternion and the gripper opening. The authors convert these 16 values for both arms into a 20-dimensional end-effector representation and map it into the shared 80-dimensional model representation. A training action is the end-effector state in the next frame of a 10 Hz demonstration. [World-action inputs and outputs](https://arxiv.org/html/2612.15277v1#S3.SS2) · [XTrainer2 state and camera layout](https://arxiv.org/html/2612.15277v1#A3.SS1)

After a grasp decision the controller executes the first 24 of 32 predicted actions, then sends new camera views and gripper state to the planner. For placement it usually executes all 32. At 10 Hz those segments occupy 2.4 and 3.2 seconds of action execution, with a separate planning interval between them. A missed grasp or a dropped piece can therefore change the next request. The planner can issue a recovery instruction after inspecting the actual result. When either player has three pieces in a line, or the board is full, it switches to observation. The game counts as a success only if every robot move was legal and the completed game ended in a win or draw. The reported 17 successes out of 20 games combine those two outcomes. [Appendix C.3–C.4 and Table S3](https://arxiv.org/html/2612.15277v1#A3.T3) · [Table 4](https://arxiv.org/html/2612.15277v1#S4.T4)

{% assign game_figure = page.figures[1] %}
{% include paper-figure.html figure=game_figure lang="en" %}

How does an executor learn what a line on a board asks it to do? SteerData aligns instructions, camera views and physical motions across roughly 700,000 episodes and 6,500 hours. Its six sources include DROID, InternData-A1, XDOF, AgiBot World 2026, MimicGen and the authors’ own demonstrations. The team uses Gemini 3.8 Flash to annotate subtasks and, for InternData-A1 and AgiBot World, derives boxes from SAM 3 object masks. A path records the end effector projected into the image, normalized with its camera and arm identities preserved. Some datasets report poses at a wrist or flange. Projecting that position directly could draw a line offset from the fingers that actually grasp the piece. The authors transform the recorded pose to a common tool center point (TCP) between the fingertips, aligning the demonstrated action and its projection to the same physical point. [SteerData and coordinate alignment, Figs. 3–4](https://arxiv.org/html/2612.15277v1#S3.SS1)

During training an OpenWAM-style mixture of transformers couples a Wan2.2-TI2V-5B video branch to an action expert. Each branch has its own parameters, and mixed attention lets each exchange information with the other. GPM changes the target future video. In each sampled future frame the box follows the object, and an aligned demonstration supplies the progress reached along each arm’s path. Completed line segments disappear and the current segment is shortened to the position reached. If the gripper pauses, that pause consumes none of the line. When the path ends, the box stays visible so the target can still be identified. The model consequently has supervision for a stationary grasp as well as motion toward a square. The existing video branch produces these predictions alongside the action chunk. [Architecture and GPM, Eqs. 2–4](https://arxiv.org/html/2612.15277v1#S3.SS2)

Both branches use flow matching. For a clean target and a sample of Gaussian noise, training constructs an intermediate point on the line joining them. The target velocity is the clean target minus the noise. On the video side the clean target is the encoded, annotated future. On the action side it is the normalized demonstrated action chunk. The loss combines the two squared prediction errors, averaging over valid elements so padding and unavailable dimensions contribute nothing. During pretraining, boxes and paths are independently dropped with probability 0.3 while language stays present. During post-training, input boxes can jitter and paths can become sparse, shorter or spatially offset. The future targets keep accurate boxes and dense demonstrated paths. This asymmetry gives the network examples of an approximate sketch leading to a precise action. For the real robot the authors fine-tune the pretrained policy for 15 epochs on an episode-level 95/5 split. The 1,010 demonstrations collected before that split include 100 tic-tac-toe episodes. [Training and perturbations](https://arxiv.org/html/2612.15277v1#S3.SS3) · [Robot adaptation, Table S2](https://arxiv.org/html/2612.15277v1#A3.T2)

## Evidence

With the guidance inputs, demonstrated actions and training settings held fixed, adding tracked boxes and remaining paths to the future RGB target raised success from 71% to 80% on eight randomized RoboTwin tasks. This isolates the training target more closely than comparing a robot with an external planner to another robot running alone. The change also reduced the error between the projected TCP and the intended trajectory on all six tasks for which the authors plot that measurement. The eight-task attention analysis divides the attention mass on a guided region by the mass on that same region without guidance. The authors average over action-query heads, layers 5 through 10 and denoising steps. Attention increased on every task displayed. The nine-point gain is measured by completed tasks in simulation. Figure 9 gives point estimates without confidence intervals. [§4.4 and Fig. 9](https://arxiv.org/html/2612.15277v1#S4.F9) · [Eight tasks in Appendix B.1](https://arxiv.org/html/2612.15277v1#A2.SS1)

{% assign ablation_figure = page.figures[2] %}
{% include paper-figure.html figure=ablation_figure lang="en" %}

| Setting | Comparison | Outcome and unit |
| --- | --- | --- |
| RoboTwin 2.0, eight clean-to-random tasks | Language alone, then box, path, or both as the spatial input | 35%, 54%, 72%, 80% task success. [Table 5a](https://arxiv.org/html/2612.15277v1#S4.T6.fig1) |
| RoboTwin 2.0, full 50-task benchmark | Standalone S1 and Gemini 4 Argon-guided S1 after adaptation to clean data | Clean 90.4% to 90.8%, randomized 55.6% to 69.4%, overall 73.0% to 80.1%. [Table 1](https://arxiv.org/html/2612.15277v1#S4.T1) |
| RoboDojo, same 50 simulation cases | Direct VLM control and the same VLM guiding Steer-S1 | Full successes out of 50 went from 13 to 21 for Astra and from 0 to 17 for Terra. [Table 6](https://arxiv.org/html/2612.15277v1#S4.T6.fig2) |
| Physical XTrainer2, standalone Stack Bowls | π0.5, OpenWAM-α, Steer-S1, two bowls must form the required stack | 25/40, 24/40, 31/40 in the pooled distractor and lighting conditions. [Tables 3 and S4](https://arxiv.org/html/2612.15277v1#A3.T4) |
| Physical XTrainer2, guided tic-tac-toe | Standalone π0.5, standalone OpenWAM-α, Sol plus Steer-S1 | Legal win or draw in 0/20, 0/20, 17/20 games. [Table 4](https://arxiv.org/html/2612.15277v1#S4.T4) |

The spatial-input experiment explains why a 2D command can be worth requesting. In the eight-task set, supplying both cues improved success by eight percentage points over a path alone. A separate post-training comparison kept VLM boxes and paths available to both policies. Omitting the collection of box jitter, trajectory perturbations, cropping and rotation reduced success from 80% to 61% on the same 15 episode seeds per task. The bundle was switched together, so those 19 points cannot be assigned to any individual augmentation. A qualitative execution shows how the cues complement each other. In seed 100004, the recorded planner first boxes a coffee box for grasping and then moves its box to a destination left of a bell. The final observation shows the coffee box in the requested position. [Spatial ablations](https://arxiv.org/html/2612.15277v1#S4.SS4) · [Recorded planning inputs, Fig. S2](https://arxiv.org/html/2612.15277v1#A2.F2)

The scaling experiment varies demonstration hours from 750 to 6,500 while holding source proportions and the downstream adaptation budget fixed. Guided Steer-S1 rises from 25% to 80% on the eight randomized tasks, a gain of 55 percentage points. Vanilla WAM rises from 28% to 39%, a gain of 11 points. Each curve has a consistent inference procedure, but the two procedures differ. The vanilla policy gets the task instruction alone. Steer-S1 receives spatial guidance from Gemini 4 Argon and was pretrained with spatial annotations. Thus the gap between the curves describes how the two complete training and deployment recipes scale. It cannot establish how much of the final gap would survive if both policies received identical planner outputs. [§4.3 and Fig. 8](https://arxiv.org/html/2612.15277v1#S4.F8)

For the RoboDojo efficiency comparison, five layouts per task give 50 fixed cases across ten tasks. Within each VLM the authors match observation access, reasoning effort and resource limits. In direct mode the VLM sends end-effector targets and gripper commands to a local motion planner. In guided mode it sends subtasks and spatial prompts to a shared frozen Steer-S1 executor. With Astra at xhigh effort, mean VLM usage changed from 22.65 to 0.89 million tokens per episode and elapsed time from 179 to 18.7 minutes. With Terra at medium effort the figures were 20.22 to 0.69 million and 118 to 5.3 minutes. Means include failed episodes and the whole elapsed time includes both queries and robot actions. The Astra direct success and progress numbers come from the cited prior evaluation. On the separate full leaderboard, Terra-guided Steer-S1 scored 41.67/100 in progress and 34.24% in full success, averaging five categories equally. The 34% in the 50-case study uses a different denominator. [Control modes and metrics](https://arxiv.org/html/2612.15277v1#A1) · [Full benchmark, Table 2](https://arxiv.org/html/2612.15277v1#S4.T2)

On hardware, the success criterion matters as much as the planner. The hard Stack Bowls condition pools 20 distractor and 20 altered-lighting trials. Pack Phone counts up to three ordered stages per trial, so its 67.5% hard result represents 81 of 120 possible stage points. In the guided experiments each trial requires a complete answer or sequence. The robot solved an equation and completed the corresponding physical action in 19 of 20 trials. After watching a human pair objects and boxes, it placed all three correctly in 20 of 20 trials after their positions were shuffled. It found all three category-matched objects on the opposite side in 18 of 20 trials. Adaptation for both placement-rule tasks used the same 50 generic object-to-box demonstrations. The human supplied the rule at test time. Table 4 compares complete systems and does not supply a planner-matched baseline for the physical gains. [Hardware scores and rules](https://arxiv.org/html/2612.15277v1#A3.SS3) · [Condition breakdown](https://arxiv.org/html/2612.15277v1#A3.T4)

## Further Analysis

The reusable design is the future supervision. A tracked object and the unfinished part of its path give a video model a way to learn what carrying out a spatial instruction looks like, and Figure 9 tests that choice while preserving the action targets. [Visual-target ablation](https://arxiv.org/html/2612.15277v1#S4.F9)

**Limitation (authors).** Motions rarely seen during pretraining can defeat an accurate plan, and requesting fresh VLM guidance adds about four seconds on the authors’ hardware. [§5](https://arxiv.org/html/2612.15277v1#S5)

**Proposed check.** On the same physical layouts, give two executors trained with raw RGB or GPM exactly the same boxes and paths, then score the selected square, grasp and placement separately to locate any difference in game success.

### Related Papers

- [How TouchMeter measures progress through contact events](/paper/p/2612.17163/)
- [How a VLA’s internal features signal when to stop](/paper/p/2612.19947/)
- [How VSAS finds stalls in visual features and attention](/paper/p/2612.16143/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** VLM은 틱택토에서 둘 칸을 판단할 수 있지만, 말을 집고 내려놓을 세부 동작까지 매번 지시하면 시간이 오래 걸리고 위치 오차도 생긴다.
- **기여.** Steer-S1은 과제 지시만으로 조작할 수 있고, 필요할 때는 VLM이 카메라 화면에 표시한 대상 box와 대략적인 경로, 다음 subtask를 받아들인다.
- **Novelty.** Guidance Progress Modeling(GPM)은 미래 영상에 지정한 물체가 어디로 이동하며 요청한 경로가 얼마나 남는지 표시한다. 같은 시연에서 action branch는 실제 동작을 학습한다.
- **검증.** RoboTwin 2.0의 무작위 8개 과제에서 guidance 입력과 action 정답을 고정하고 미래 RGB 정답에 진행 상황을 표시하자 성공률이 71%에서 80%로 올랐다.
- **한계.** 지시가 정확해도 학습에서 드물었던 동작은 실패할 수 있다. 실물 장비에서 Steer-S1의 action chunk 예측은 약 150 ms, VLM 한 번 호출은 약 4초였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

사람은 흰 O 말을, XTrainer2 로봇은 빨간 X 말을 쓴다. 선공은 로봇이다. 부록에 수록된 게임의 첫 사진에서는 빈 판 옆에 빨간 말이 모여 있고, 28초 사진에서는 빨간 X와 흰 O가 서로 다른 칸에 하나씩 놓여 있다. 두 번째 수를 두려면 사람이 어느 칸을 골랐는지, 로봇 손에 다음 말이 들려 있는지를 모두 알아야 한다. 이때 상위 planner인 GPT-6.2 Sol은 현재와 직전의 머리·오른쪽 손목 카메라 영상, 각 시점의 그리퍼 벌어짐과 손가락 끝 높이, 최근 결정 여섯 개를 받는다. 선택지는 말을 집기, 정한 칸에 놓기, 멈춰서 관찰하기 세 가지다. 집거나 놓을 때는 대상 또는 목적지를 감싼 box와 오른팔이 따라갈 대략적인 경로를 영상 좌표로 지정한다. [게임 진행 규칙, PDF 19쪽](https://arxiv.org/html/2612.15277v1#A3.SS4) · [촬영된 게임, PDF 21쪽](https://arxiv.org/html/2612.15277v1#A3.F4)

Steer-S1은 그 표시가 그려진 영상, subtask 지시, 현재 로봇 상태를 받는다. 목표 칸까지 2D 선을 그었다고 해서 말을 집을 높이, 손을 돌릴 방향, 손가락을 닫을 순간까지 정해지는 것은 아니다. 실행 policy가 영상과 상태, 시연에서 학습한 동작을 이용해 그 값을 채운다. 실물 XTrainer2에서 policy의 RGB 입력은 머리 카메라의 320 × 256 영상 아래에 두 손목 카메라의 160 × 128 영상을 붙인 가로 320, 세로 384 픽셀이다. 팔마다 위치 세 좌표, 자세 quaternion 네 값, 그리퍼 벌어짐을 기록한다. 양팔을 합친 16차원 상태를 20차원 end-effector 표현으로 바꾼 뒤 모델이 공유하는 80차원 표현에 대응시킨다. 10 Hz로 수집한 시연에서 다음 프레임의 end-effector 상태가 현재 시점 action의 정답이다. [모델 입출력](https://arxiv.org/html/2612.15277v1#S3.SS2) · [실물 센서와 상태 표현](https://arxiv.org/html/2612.15277v1#A3.SS1)

말을 집으라는 결정이 내려지면 제어기는 예측한 32개 action 중 처음 24개를 실행하고, 새 카메라 영상과 그리퍼 상태를 planner에 보낸다. 놓는 동작은 보통 32개를 모두 실행한다. 각 구간을 10 Hz로 움직이므로 집기는 2.4초, 놓기는 3.2초의 동작에 해당하며 구간 사이에는 다음 결정을 위한 시간이 따로 든다. 처음 요청대로 말이 잡히지 않았거나 도중에 떨어졌다면, planner는 새 관측을 보고 복구 동작을 요청할 수 있다. 어느 쪽이든 말 세 개를 한 줄에 놓거나 판이 가득 차면 관찰 상태로 전환한다. 평가는 실물에서 두었던 수 전체와 마지막 판을 함께 본다. 로봇이 모든 수를 합법적으로 두고 이기거나 비겨야 한 판을 성공으로 센다. 논문이 보고한 20판 중 17판은 승리와 무승부를 합한 값이다. [부록 C.3–C.4와 표 S3](https://arxiv.org/html/2612.15277v1#A3.T3) · [표 4](https://arxiv.org/html/2612.15277v1#S4.T4)

{% assign game_figure = page.figures[1] %}
{% include paper-figure.html figure=game_figure lang="ko" %}

카메라 위에 그린 선을 어떻게 실제 손의 움직임과 연결할까? 저자들이 만든 SteerData에는 약 70만 episode와 6,500시간의 시연이 들어 있다. DROID, InternData-A1, XDOF, AgiBot World 2026, MimicGen, 저자 자체 수집분이 여섯 출처다. Gemini 3.8 Flash를 써서 시연을 subtask 단위로 설명하고, InternData-A1과 AgiBot World에서는 SAM 3로 얻은 object mask에서 대상 box를 구한다. 경로는 말단 위치를 카메라에 투영한 뒤 정규화한 좌표이며 어느 팔과 어느 카메라인지 보존한다. 원래 데이터가 손목 링크나 플랜지의 자세를 기록했다면 그 점을 그대로 투영한 선과 실제로 말을 집는 위치 사이에 편차가 생긴다. 저자들은 기준축과 로봇마다 다른 고정 offset을 보정해 tool center point(TCP)를 두 손가락 끝 사이에 맞춘다. 시연의 action과 영상에 그린 경로가 같은 물리적 지점을 가리키게 하는 과정이다. [SteerData와 좌표 변환, 그림 3–4](https://arxiv.org/html/2612.15277v1#S3.SS1)

학습 모델은 OpenWAM의 mixture-of-transformers 구조를 사용한다. Wan2.2-TI2V-5B 기반 video branch와 연속 행동을 다루는 action expert가 각자 파라미터를 가지며 mixed attention으로 정보를 교환한다. GPM이 바꾸는 부분은 미래 영상의 정답이다. 미래의 각 시점에서 box가 지정된 물체를 따라가고, 팔마다 시연이 그 경로의 어디까지 진행됐는지 구한다. 이미 끝난 선분은 지우고 움직이는 중인 선분은 도달한 지점부터 남긴다. 그리퍼가 말을 잡느라 잠시 정지한 프레임에서는 시간이 흘러도 남은 선이 줄지 않는다. 마지막 선분까지 모두 소진된 후에도 box는 남아 어느 물체를 다뤘는지 알려 준다. 기존 video branch가 이를 포함한 미래 프레임을 예측하는 동안 action expert는 같은 구간에 실행할 action chunk를 예측한다. 진행 정보를 시연의 움직임에서 구해 미래 영상에 그려 넣기 때문에 별도의 진행률 예측 head가 필요하지 않다. [구조와 GPM, 식 2–4](https://arxiv.org/html/2612.15277v1#S3.SS2)

두 출력에는 flow matching을 사용한다. Gaussian noise와 깨끗한 정답 사이의 선 위에서 중간 샘플을 만들고, 깨끗한 정답에서 noise를 뺀 방향을 모델이 예측하도록 학습한다. Video 쪽 정답은 진행 상황을 그려 넣은 미래 영상을 인코딩한 latent이고, action 쪽 정답은 정규화된 시연 action chunk다. 두 squared error를 가중합하되 padding과 기록되지 않은 차원은 각 평균에서 제외한다. Pretraining 중에는 언어 지시를 항상 남기고 box와 경로를 각각 독립적으로 0.3의 확률로 뺀다. 지시가 일부만 오거나 시각 지시 없이 실행할 때에 대비한 설정이다. Post-training에서는 입력 box를 흔들고 경로의 점 수, 범위와 위치를 바꾼다. 반면 미래 영상에는 원래의 정확한 box와 촘촘한 경로를 남겨 거친 입력으로도 정밀한 동작을 학습할 수 있게 한다. 실물용 policy는 총 1,010개 시연을 episode별 95/5로 나누고 pretrained checkpoint에서 15 epoch 학습했다. 분할 전 틱택토 시연은 100개였다. [학습 목표와 입력 변형](https://arxiv.org/html/2612.15277v1#S3.SS3) · [실물 fine-tuning, 표 S2](https://arxiv.org/html/2612.15277v1#A3.T2)

## 검증 결과

무작위 장면의 RoboTwin 8개 과제에서 guidance 입력, 시연 action, 학습 설정을 고정하고 미래 RGB 정답에 대상 box와 남은 경로를 그리자 성공률이 71%에서 80%로 올랐다. 두 시스템의 상위 planner까지 다르게 구성하면 결과 차이가 어디서 왔는지 풀기 어렵다. 이 비교에서는 미래 영상에 무엇을 그리느냐만 달라졌으므로 GPM의 학습 효과를 따로 살펴볼 수 있다. 저자들이 표시한 6개 과제 모두에서 TCP의 영상 투영 위치와 지시 경로 사이의 픽셀 오차도 줄었다. 별도의 8개 과제 그래프는 지시를 그렸을 때 해당 영역에 할당된 action-query attention을 지시가 없을 때 같은 영역에 할당된 값으로 나눈 비율이다. 5~10번째 layer와 attention head, denoising step에 걸쳐 평균을 내자 8개 과제 전부에서 해당 영역에 attention이 더 모였다. 성공률의 9%p 차이는 시뮬레이션 과제 완수를 기준으로 계산했다. 그림 9는 추정치의 신뢰구간을 제시하지 않는다. [4.4절과 그림 9](https://arxiv.org/html/2612.15277v1#S4.F9) · [부록 B.1의 8개 과제](https://arxiv.org/html/2612.15277v1#A2.SS1)

{% assign ablation_figure = page.figures[2] %}
{% include paper-figure.html figure=ablation_figure lang="ko" %}

| 환경 | 비교 조건 | 결과와 단위 |
| --- | --- | --- |
| RoboTwin 2.0, clean-to-random 8개 과제 | 언어 지시만 사용하거나 공간 입력으로 box, 경로, 둘 다 제공 | 과제 성공률 35%, 54%, 72%, 80%. [표 5a](https://arxiv.org/html/2612.15277v1#S4.T6.fig1) |
| RoboTwin 2.0, 전체 50개 과제 | Clean 데이터에 적응한 S1 단독과 Gemini 4 Argon이 안내하는 S1 | Clean 90.4%→90.8%, randomized 55.6%→69.4%, 전체 73.0%→80.1%. [표 1](https://arxiv.org/html/2612.15277v1#S4.T1) |
| RoboDojo, 같은 시뮬레이션 50건 | 각 VLM의 직접 제어와 동일 VLM이 Steer-S1에 실행을 맡긴 경우 | 50건 중 완수한 수는 Astra 13→21건, Terra 0→17건. [표 6](https://arxiv.org/html/2612.15277v1#S4.T6.fig2) |
| 실물 XTrainer2, 단독 Stack Bowls | π0.5, OpenWAM-α, Steer-S1로 정해진 그릇 두 개를 쌓기 | 방해 물체와 조명 변화 조건을 합쳐 각각 25/40, 24/40, 31/40회 성공. [표 3과 S4](https://arxiv.org/html/2612.15277v1#A3.T4) |
| 실물 XTrainer2, 틱택토 | 단독 π0.5, 단독 OpenWAM-α, Sol과 Steer-S1 | 합법적으로 승리 또는 무승부에 이른 횟수는 0/20, 0/20, 17/20판. [표 4](https://arxiv.org/html/2612.15277v1#S4.T4) |

같은 8개 과제에서 inference에 어떤 지시를 줄 것인지 따로 바꾸면, 경로만 줄 때보다 box를 함께 줄 때 성공률이 8%p 높았다. Post-training 입력 변형의 효과도 따로 측정했다. 양쪽 policy에 같은 종류의 VLM box와 경로를 주고 과제당 동일한 15개 episode seed를 평가했다. Box jitter와 경로 변형, crop, rotation을 모두 끄면 성공률이 80%에서 61%로 떨어졌다. 여러 변형을 묶어서 바꾼 19%p이므로 개별 항목이 얼마나 기여했는지는 이 실험으로 나눌 수 없다. 저자들이 공개한 seed 100004의 rollout을 보면 두 종류의 지시가 필요한 이유를 이해할 수 있다. Planner는 먼저 집어야 할 커피 상자를 box로 가리키고, 다음에는 벨 왼쪽의 빈 영역으로 box를 옮겨 내려놓을 위치를 지정한다. 마지막 관측에는 실제로 그 자리에 놓인 상자가 보인다. [공간 지시 ablation](https://arxiv.org/html/2612.15277v1#S4.SS4) · [기록된 planner 입력, 그림 S2](https://arxiv.org/html/2612.15277v1#A2.F2)

규모 실험은 자료 출처별 비율과 downstream adaptation 예산을 고정하고 pretraining 시연을 750시간에서 6,500시간으로 늘렸다. 무작위 8개 과제에서 guided Steer-S1은 25%에서 80%로 55%p, vanilla WAM은 28%에서 39%로 11%p 올랐다. 각 곡선 안에서는 배포 조건이 일정하다. 두 곡선을 서로 비교할 때는 vanilla WAM이 공간 표시 없이 학습하고 평가 때 과제 지시만 받았다는 점을 고려해야 한다. Steer-S1은 표시를 붙인 시연으로 학습했고, 평가 때도 Gemini 4 Argon의 guidance를 받는다. 따라서 두 곡선은 각 학습·배포 조합이 시연 규모에 어떻게 반응하는지 보여준다. 훈련을 마친 두 모델에 동일한 planner 출력을 주었을 때도 격차가 얼마나 남는지는 확인되지 않았다. [4.3절과 그림 8](https://arxiv.org/html/2612.15277v1#S4.F8)

RoboDojo의 효율 비교는 10개 과제에서 각 5개 배치, 총 50건을 고정한다. 각 VLM 안에서는 볼 수 있는 관측, reasoning effort, 자원 제한을 맞춘다. 직접 제어에서는 VLM이 말단 목표와 그리퍼 명령을 로컬 motion planner로 보내고, guided 조건에서는 VLM이 subtask와 공간 지시를 보내 동일한 frozen Steer-S1이 실행한다. Astra(xhigh)의 episode당 평균 token 사용량은 2,265만 개에서 89만 개로, 평균 경과 시간은 179분에서 18.7분으로 줄었다. Terra(medium)에서는 2,022만 개에서 69만 개, 118분에서 5.3분이 됐다. 평균에는 실패한 episode도 들어가고, 경과 시간에는 VLM 질의와 로봇 동작이 모두 포함된다. Astra 직접 제어의 성공률과 진행 점수는 저자들이 인용한 선행 평가값이다. 별도의 전체 RoboDojo 리더보드에서는 Terra가 안내한 Steer-S1이 다섯 과제군을 같은 가중치로 평균해 진행 점수 41.67/100, 완수 성공률 34.24%를 얻었다. 효율 실험의 34%는 고정한 50건에서 나온 수치다. [비교 조건과 집계](https://arxiv.org/html/2612.15277v1#A1) · [전체 benchmark, 표 2](https://arxiv.org/html/2612.15277v1#S4.T2)

실물에서도 분모를 따라가야 의미가 드러난다. Stack Bowls의 hard 조건은 방해 물체 20회와 조명 변경 20회를 합한 결과다. Pack Phone은 한 번에 집기, 상자에 넣기, 뚜껑 닫기를 순서대로 채점해 최대 3점을 준다. 이 과제의 hard 조건 67.5%는 가능한 120점 중 81점이다. 반면 추론을 맡긴 실험은 답에 따른 동작 전체가 끝나야 한 건으로 센다. 식을 완성할 숫자나 기호를 골라 실제로 옮기는 Solve and Act는 20회 중 19회 성공했다. 사람이 시범으로 물체와 상자 세 쌍을 정하고 양쪽 배치를 모두 섞은 Shuffled Layout은 세 물체 전부를 올바르게 놓은 경우가 20회 중 20회였다. 반대편에서 같은 범주의 물체 세 개를 찾아 시범에서 사용한 상자에 넣는 Category Matching은 20회 중 18회였다. 마지막 두 과제는 일반적인 물체-상자 pick-and-place 시연 50개로 함께 적응한 뒤 평가 때 사람에게 규칙을 처음 받았다. 표 4에서 Steer-S1에만 상위 VLM이 붙었으므로 실물 격차를 executor 단독의 효과로 환산할 수 없다. [실물 채점 기준](https://arxiv.org/html/2612.15277v1#A3.SS3) · [조건별 표 S4](https://arxiv.org/html/2612.15277v1#A3.T4)

## 추가 분석

이 연구에서 옮겨 쓸 만한 설계는 미래 영상의 정답을 만드는 방식이다. 대상 물체가 어디에 있고 경로가 어디까지 남았는지 표시하면 동작의 결과와 지시 이행을 같은 프레임에서 학습할 수 있고, 그림 9는 action 정답을 고정한 채 그 선택을 검증한다. [미래 영상 정답 ablation](https://arxiv.org/html/2612.15277v1#S4.F9)

**한계(저자).** Pretraining에서 보기 드문 동작은 planner의 지시가 정확해도 실행에 실패할 수 있고, 실물에서 새 지시를 요청할 때마다 약 4초가 든다. [5절](https://arxiv.org/html/2612.15277v1#S5)

**확인 제안.** 같은 실물 배치에서 raw RGB와 GPM으로 학습한 두 executor에 동일한 box와 경로를 주고, 칸 선택·말 집기·내려놓기를 각각 채점하면 어느 단계가 전체 게임 성공률 차이를 만드는지 확인할 수 있다.

### 관련 논문

- [TouchMeter가 접촉 사건을 근거로 진행도를 측정하는 방식](/paper/p/2612.17163/)
- [VLA 내부 특징에서 과제를 멈출 시점을 읽는 방법](/paper/p/2612.19947/)
- [VSAS가 시각 특징과 주의 패턴으로 동작 정체를 찾는 방법](/paper/p/2612.16143/)
