---
layout: paper-brief
nav_exclude: true
section: paper
title: "MoRA-World: A World Robots Can Practice In"
description: "OMP turns one demonstration into 25 MoRA-World-rendered episodes that beat 25 real ones on held-out YAM fruit sorting, 8/10 to 3/10. Does the test isolate the renderer?"
paper_id: arxiv:2612.40964
permalink: /paper/p/2612.40964/
comment_id: paper-2612.40964
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Ye Fang", "Shuai Yang", "Xin Ma", "Yixuan Li", "Dongzhou Cheng", "Gengxiong Zhuang", "Weizhi Xue", "Taoran Yi", "Owen Cheng", "Xingwu Zhang", "Maoke Yang", "Weizhi Chen", "Yuxi Wei", "Fan Feng", "Xiruo Wang", "Yikai Kang", "Biyin Feng", "Yao Li", "Chufeng Tang", "Jiaxing Huang", "Jie Gui", "Wenyao Jin", "Siyuan Dong", "Tianwei Lin", "Xiaoqing Ye", "Tai Wang", "Qingqiu Huang", "Tong Wu"]
affiliations: ["MORPHI World Model Team"]
venue: "arXiv preprint (cs.CV, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40964v1
aliases: ["MoRA-World", "OMP", "One → Many → Photorealistic"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40964v1
  - label: Project
    url: https://morphi-ai.github.io/world-engine/
  - label: Code
    url: https://github.com/morphi-ai/MoRA-World
  - label: Model adapters (gated)
    url: https://huggingface.co/morphi-data/MoRA-World
summary: "MoRA-World renders head and wrist camera views from untextured simulator renders and a real first frame, and OMP uses it to grow one real demonstration into physics-verified training episodes for new layouts. On a dual-arm YAM robot, 25 such episodes gave 8/10 on fruit sorting and 7/10 on bottle-on-tray over held-out layouts, against 3/10 and 2/10 for 25 real demonstrations."
summary_ko: "MoRA-World는 texture 없는 simulator render와 실제 첫 frame으로 head·wrist camera 영상을 생성하고, OMP는 이를 써서 real demonstration 하나를 physics로 검증한 새 layout의 학습 episode로 늘린다. Dual-arm YAM에서 이렇게 만든 episode 25개로 학습한 policy는 held-out layout에서 fruit sorting 8/10, bottle on tray 7/10을 기록했고, real demonstration 25개로 학습한 policy는 3/10과 2/10이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.computer-vision, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.agentic-robotics, contribution.simulator, contribution.model, contribution.method, artifact.world-model-release, artifact.training-recipe, family.world-model, release.open-code, release.training-code, release.open-weights, access.gated-access, release.demo-video, repro.hyperparameters]
featured_tags: [family.world-model, contribution.simulator, transfer.real-to-sim, agent.code-generation, metric.real-robot-success-rate]
conditions:
  - label: "MoRA-World · frozen MiniMax H3 with rank-384 LoRA and Action AdaLN · pretraining on 5,175 hours from seven robot platforms and human hands"
    source: "§§3.1, 4.1–4.3 and 4.6, Figs. 2 and 4, Table 12"
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.frozen-backbone, adapt.lora, adapt.module-addition, adapt.input-extension, backbone.dit, mechanism.rectified-flow, mechanism.flow-matching, objective.velocity-prediction, trainstage.pretraining, trainstage.fine-tuning, traincoverage.multi-embodiment-training, datasource.real-world-data, datasource.simulation-data, datasource.human-video, datasource.robot-demonstrations, taskgen.video-prediction, action.cartesian-delta, action.gripper-command, frame.camera-frame, cameraview.multi-view, cameraview.head-camera, cameraview.wrist-camera, cameraview.egocentric, modality.rgb, modality.language, fusion.token-injection]
  - label: "Structural guidance corpus · about 29k real episodes (395 hours) replayed as untextured L2–L4 renders with four automated checks"
    source: "§3.2, Appendix B.2, Fig. 24"
    tags: [resourcerole.fine-tuning-source, transfer.real-to-sim, agent.code-generation, sim.mujoco, sim.isaac-sim, collectionmethod.synthetic-generation, dataunit.episode, alignment.paired, alignment.time-synchronized, cameraview.multi-view]
  - label: "OMP · one real demonstration per task to a task program, sampled layouts, PhysX verification and L4-conditioned three-view rendering"
    source: "§6, Fig. 10, Table 3, Appendix C"
    tags: [methodrole.proposed-method, agent.code-generation, agent.replanning, agent.failure-recovery, collectionmethod.synthetic-generation, datasource.synthetic-data, sim.physx, transfer.real-to-sim, transfer.sim-to-real, dataunit.trajectory, frame.object-frame, annotation.action-label, armcount.bimanual, goal.sample-efficiency, goal.generalization]
  - label: "Dual-arm YAM · fruit sorting and bottle on tray · policy trained on 25 OMP trajectories from one demonstration · two trials on each of five held-out layouts"
    source: "§7.4, Figs. 18 and 20"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, scenario.tabletop, task.pick-and-place, learning.imitation-learning, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, execution.closed-loop, execution.action-chunking, metric.success-rate, ablation.data-matched, goal.generalization]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Dual-arm YAM · same two tasks · same policy architecture trained on 25 real demonstrations"
    source: "§7.4, Figs. 18 and 20"
    tags: [methodrole.baseline, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, scenario.tabletop, task.pick-and-place, learning.imitation-learning, datasource.robot-demonstrations, exposure.held-out, unseen.unseen-layout, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, ablation.data-matched]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "Dual-arm YAM · close drawer · OMP data plus nine corrective trajectories replanned from failed real attempts"
    source: "§§6.4 and 7.4, Fig. 20, Appendix C"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, scenario.tabletop, object.articulated-object, agent.failure-recovery, agent.replanning, learning.imitation-learning, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
  - label: "Wheeled dual-arm robot · litter collection with a non-empty or tipped bin · π₀.₅ fully fine-tuned on 42 or 90 OMP trajectories"
    source: "§7.4, Figs. 19–20, Appendix C.1–C.2, Tables 15–16"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, adapt.full-fine-tuning, trainstage.fine-tuning, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, task.pick-and-place, scenario.multi-stage, modality.language, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate, goal.success-improvement]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-only]
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Wheeled dual-arm robot · same two bin conditions · π₀.₅ pretrained on 132 hours of real-robot data, no OMP fine-tuning"
    source: "§7.4, Appendix C.1–C.2, Tables 15–16"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, task.mobile-manipulation, modality.language, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate]
  - label: "Closed-loop evaluation inside MoRA-World · PhysX state updates with generated views · task-specific π₀.₅ on YAM and Xiaomi XR-1 on the wheeled robot · ten conditions"
    source: "§7.5, Fig. 21"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.physx, modelname.pi0-5, family.vla, embodiment.fixed-base-arm, embodiment.mobile-manipulator, armcount.bimanual, task.pick-and-place, task.grasping, object.articulated-object, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, transfer.real-to-sim]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Hardware reference for the closed-loop comparison · 60 tabletop and 27 mobile paired rollouts"
    source: "§7.5, Fig. 21"
    tags: [evalenv.real-robot, modelname.pi0-5, family.vla, embodiment.fixed-base-arm, embodiment.mobile-manipulator, armcount.bimanual, protocol.closed-loop-rollout, statistics.paired-trials, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate, evalcoverage.multi-embodiment-evaluation]
  - label: "ManipArena-100 · MoRA-World Stage 2 with L2 guidance · 100 held-out episodes of 158 frames"
    source: "§§7.1 and 7.3, Table 5, Fig. 12, Appendix A.3"
    tags: [methodrole.proposed-method, evalenv.offline-replay, taskgen.video-prediction, protocol.open-loop-prediction, protocol.offline-evaluation, protocol.automated-scoring, exposure.held-out, metric.fid]
  - label: "ManipArena-100 · released checkpoints of BWM, Cosmos3-Nano-Sim-Bimanual, GE-Sim 2.0 G02, GigaWorld-1 Pro and Ropedia W0 without fine-tuning"
    source: "§7.1, Table 5, Appendix A.3"
    tags: [methodrole.baseline, modelname.cosmos, family.world-model, evalenv.offline-replay, taskgen.video-prediction, protocol.open-loop-prediction, protocol.offline-evaluation, exposure.zero-shot, metric.fid]
  - label: "TriWorldBench val100 · joint head and wrist generation on 50 RoboTwin tasks against OpenDW and GigaWorld-1 Pro"
    source: "§7.3, Table 6, Fig. 13, Appendix A.3"
    tags: [methodrole.proposed-method, evalenv.offline-replay, taskgen.video-prediction, cameraview.multi-view, protocol.open-loop-prediction, protocol.offline-evaluation, protocol.automated-scoring, evalcoverage.multi-task-evaluation]
  - label: "Four-step SGF and DMD students on two NVIDIA Blackwell GPUs · single-view VR replay and three-view white-box-conditioned streaming"
    source: "§§4.6, 5 and 7.2, Tables 1, 2 and 4, Figs. 8, 9 and 11"
    tags: [methodrole.proposed-method, transfer.distillation, inference.distillation-based-sampling, acceleration.step-reduction, acceleration.caching, acceleration.quantization, mechanism.autoregression, metric.latency, metric.throughput, metric.fid, goal.inference-acceleration, goal.control-responsiveness]
  - label: "View memory · four-step SGF model with and without retrieved views on SANA-WM-Bench and a 104-trajectory in-house benchmark"
    source: "§§4.5 and 7.3, Tables 7–8, Figs. 14–17"
    tags: [methodrole.ablation, mechanism.retrieval, adapt.lora, probe.controlled-ablation, protocol.offline-evaluation, metric.pose-error]
figures:
  - image: /paper/p/2612.40964/images/figure-10.png
    alt:
      en: "Four OMP stages from silhouette alignment of a real demonstration through layout expansion and RGB rendering to control of the real robot."
      ko: "Real demonstration의 silhouette 정렬, layout 확장, RGB rendering, 실제 로봇 제어로 이어지는 OMP의 네 단계."
    caption:
      en: "Follow the lower row. The coding agent writes a task program, failed physics checks return for repair, and the recorded states and actions go to the policy without passing through the renderer."
      ko: "아래 줄을 따라가면 된다. Coding agent가 task program을 쓰고, physics check에서 실패하면 수정 단계로 돌아가며, 기록된 state와 action은 renderer를 거치지 않고 policy로 간다."
    locator: "Fig. 10"
    source: https://arxiv.org/pdf/2612.40964v1#page=14
  - image: /paper/p/2612.40964/images/figure-2.png
    alt:
      en: "Pretraining hours by domain and dataset, three specialized corpora, the ten action values per arm, and example renders for guidance levels L1 to L4 next to the target RGB."
      ko: "Domain과 dataset별 pretraining 시간, 세 가지 전용 corpus, 팔당 action 값 10개, L1–L4 guidance의 예시 render와 target RGB."
    caption:
      en: "Read panel d from left to right. Each level adds geometry to the untextured conditioning input: gripper trace, arms, objects, full scene. Panel c lists the ten camera-frame action values per arm."
      ko: "Panel d를 왼쪽에서 오른쪽으로 읽는다. 단계가 오를수록 texture 없는 conditioning 입력에 gripper trace, 팔, object, 장면 전체가 차례로 더해진다. Panel c는 camera frame 기준의 팔당 action 값 10개다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.40964v1#page=4
  - image: /paper/p/2612.40964/images/figure-20.png
    alt:
      en: "Successful trials out of ten for Real, OMP and Real + OMP on three tabletop tasks, and for Base and Base + OMP on two mobile litter-collection tasks."
      ko: "Tabletop task 세 개의 Real, OMP, Real + OMP와 mobile litter collection task 두 개의 Base, Base + OMP가 10회 중 성공한 횟수."
    caption:
      en: "In panel a the gray and blue bars for fruit sorting and bottle on tray both come from 25 training trajectories. Panel b compares one pretrained policy before and after fine-tuning, a different kind of baseline."
      ko: "Panel a에서 fruit sorting과 bottle on tray의 회색·파란색 막대는 모두 학습 trajectory 25개에서 나왔다. Panel b는 pretrained policy 하나의 fine-tuning 전후를 비교하므로 baseline의 종류가 다르다."
    locator: "Fig. 20"
    source: https://arxiv.org/pdf/2612.40964v1#page=24
  - image: /paper/p/2612.40964/images/figure-21.png
    alt:
      en: "Scatter of simulated against real success rates for ten conditions with a fitted line, beside paired real and generated frames of a bottle placement and a refrigerator bottle grasp."
      ko: "Condition 10개의 simulation과 실제 success rate 산점도와 fitted line, 그리고 병 놓기와 냉장고 병 grasp의 실제·생성 frame 쌍."
    caption:
      en: "Each marker in panel a is one condition, with hardware on the horizontal axis. Markers on the dashed line have equal rates. The three markers off the line all lie below it."
      ko: "Panel a의 표식 하나가 condition 하나이고 가로축이 실제 로봇이다. 점선 위의 표식은 두 rate가 같다. 점선을 벗어난 세 표식은 모두 그 아래에 있다."
    locator: "Fig. 21"
    source: https://arxiv.org/pdf/2612.40964v1#page=25
---

## At a Glance

- **Problem.** Shifting a basket a few centimeters changes the gripper’s path over the rim and what the wrist camera sees. A physics simulator can plan the new motion but lacks the look of the real scene. A video model has the look, yet grasp geometry can differ between its views.
- **Contribution.** MoRA-World renders synchronized head and wrist views from untextured simulator renders and a real first frame. OMP uses it to grow one real demonstration into training episodes for layouts nobody recorded.
- **Novelty.** Motion and contact come from a simulated run that passed the task check twice. The video model supplies appearance, and the same run supplies the action labels.
- **Evidence.** On a dual-arm YAM robot, 25 OMP trajectories from one demonstration gave 8/10 on fruit sorting and 7/10 on bottle-on-tray across held-out layouts. Twenty-five real demonstrations gave 3/10 and 2/10.
- **Limitation.** Each bar is ten trials. No run trains on the same verified trajectories with plain simulator images, so the renderer’s share of the gain is unmeasured.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### One recording of a bottle placed on a tray

Take bottle-on-tray on the dual-arm YAM robot. The assigned arm carries a bottle over the rim of a tray and releases it there. OMP (One → Many → Photorealistic) starts from a single real demonstration of the task. An overhead camera and two wrist cameras are synchronized with the recorded robot state. Camera intrinsics, extrinsics and the robot’s kinematics place everything in one coordinate frame. [§6.1](https://arxiv.org/pdf/2612.40964v1#page=14) · [Table 3](https://arxiv.org/pdf/2612.40964v1#page=15)

From that recording the authors rebuild the scene as a single model shared by the planner, the simulator and the renderer. It holds body frames, articulations, collision geometry, masses, surfaces and cameras. Object geometry and initial poses are reconstructed for each task. Contact surfaces such as container rims and drawer fronts are inspected separately, because silhouettes constrain them poorly. The paper details the fit only for fruit sorting. Across 14 object–view pairs, fitting projected silhouettes to observed masks cut the mean contour error from 7.97 px to 4.55 px and raised mask IoU from 0.626 to 0.773. Those values describe the recorded layout. [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

A coding agent then writes a *task program*. The program keeps the order of contacts from the demonstration and computes each motion target from object geometry. Here the bottle pose fixes the grasp. The tray pose and rim height fix the transport path and the release point. Move the tray and the targets change while the sequence of contacts stays the same. The paper does not name this agent or show a program. [§6.1](https://arxiv.org/pdf/2612.40964v1#page=14)

OMP then samples new layouts. For this task the variables are the bottle position, the tray position and the tray orientation. A candidate must stay inside the workspace, keep clearance between objects, remain visible to the cameras and admit both a grasp and a placement with the assigned arm. Default margins are 0.08 rad from joint limits and 24 pixels from image borders. The authors typically target 50 candidate layouts spread over the feasible positions and orientations. [§6.2](https://arxiv.org/pdf/2612.40964v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

For each layout the program plans a motion and PhysX tests it. Candidate grasps come from the object’s principal directions, cross-sectional widths and volume-weighted center. The extent of the bottle and the rim and floor heights of the tray set the clearances for transport and release. The planner tries a direct path first and searches for a detour if that path is obstructed. Collision checks include the wrist cameras. PhysX executes joint targets at 50 Hz with five 4 ms integration steps per command, and the objects move under simulated dynamics. If the run fails, the planner adjusts its geometric targets and retries. Persistent failures can trigger a bounded number of revisions to the task program. A trajectory is kept only if it meets the task-completion and collision criteria in two independent executions from the same initial configuration, each in a freshly initialized scene. [§6.2](https://arxiv.org/pdf/2612.40964v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

The kept trajectory still has no camera images. OMP renders the full simulated scene, without texture, from the three calibrated cameras. MoRA-World turns these structural videos into RGB and takes appearance from the real images of the demonstration. Those images show the old layout. To bridge the two, OMP prepends 47 structural frames in which the objects move from the recorded layout to the sampled one. Translation follows a cosine ease and rotation the shortest arc. The end of this prefix must match the start of execution with a mask IoU of at least 0.97. Padding is appended until the total length N satisfies (N − 5) mod 17 = 0, the frame cycle of the video VAE. As an example with numbers of my own, a 100-frame execution becomes 47 + 100 + 11 = 158 frames. Sequences outside the renderer’s supported range are rejected. [§6.3](https://arxiv.org/pdf/2612.40964v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

After rendering, the three streams are checked for missing or duplicated objects, inconsistent contacts and temporal discontinuities. The prefix and the padding are discarded. Each remaining step pairs three generated images and the simulated robot state with the action commanded in simulation. States and commands are 14-dimensional. Every episode is reloaded with LeRobot to check frame counts, action-chunk boundaries and synchronization. The policy therefore sees generated images and imitates commands from a physics run that succeeded twice. [§6.4](https://arxiv.org/pdf/2612.40964v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

On the real robot the policy receives camera images and proprioception. Neither the simulator nor the renderer runs at that point. OMP has a second entry point, for failures. From synchronized images and telemetry of an unsuccessful real rollout it reconstructs the state the robot had reached. The task program replans the remaining motion from there. The failure images already show that state, so the renderer starts from them and the initial structure is repeated in place of the layout transition. In drawer closing the reconstructed quantities are the cabinet pose and the remaining drawer opening. Recovery states come from designated trials on layouts disjoint from the evaluation set. [§6.4](https://arxiv.org/pdf/2612.40964v1#page=15) · [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

### What the renderer receives and what it adds

MoRA-World is built on MiniMax H3, a 33B-parameter video diffusion transformer with 50 blocks that stays frozen. The trained parts are rank-384 LoRA updates on the attention and feed-forward projections and an action adapter, 2.59B parameters together. Training uses rectified flow matching. With clean video latent z₁ and noise ε, the input is τz₁ + (1 − τ)ε and the network regresses the velocity z₁ − ε. [§4.1](https://arxiv.org/pdf/2612.40964v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.40964v1#page=8)

| Input | Form | What it carries |
| --- | --- | --- |
| RGB anchor | first real frame of each view | materials and lighting |
| Structural guidance | untextured video at one of four levels, encoded by the frozen video VAE | motion and geometry |
| Actions | 20-D per frame-to-frame step. Per arm: 3-D translation change in the head-camera frame, 6-D relative rotation, next gripper opening from 0 to 1 | hand and gripper motion relative to the camera |
| Cameras | pose and intrinsics per view | geometry linking head and wrist views, plus base and head motion |
| Caption | text describing the static scene | scene content without the intended outcome |
| Memory | up to five earlier views picked by frustum overlap | details of places the camera has left |

The output is one 480 × 832 view, or a 576 × 640 head view with two 288 × 384 wrist views. A streaming chunk is 17 frames, about 0.71 s at 24 fps. Bidirectional generation covers up to 158 frames. Actions enter each transformer block as offsets to the layer-norm modulation. Camera geometry enters self-attention directly and takes 32 of the 128 dimensions of each attention head. A single-arm robot zero-pads the unused arm, and human hands use the same 20 dimensions. [§4](https://arxiv.org/pdf/2612.40964v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.40964v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.40964v1#page=9)

{% assign guidance = page.figures[1] %}{% include paper-figure.html figure=guidance lang="en" %}

The guidance has four nested levels. L1 projects gripper poses into the head view as a trace and needs no simulation. L2 adds untextured renders of the arms, L3 the manipulated objects and L4 the static fixtures. Each guidance patch shares its position code in time and space with the target patch it describes, so geometry is read at the place where it must be drawn. Whatever the guidance omits, the model has to infer. At L2 the guidance shows only the arms, so the model must infer how objects respond. At L4, the level OMP uses, the simulator has already placed everything in every frame and the model is left with appearance. The experiments pair level with use: L1 for live VR teleoperation, L2 for video benchmarks, L3 for the mobile closed-loop evaluation and L4 for OMP. [§4.3](https://arxiv.org/pdf/2612.40964v1#page=9) · [§7.1](https://arxiv.org/pdf/2612.40964v1#page=16)

Supervision for these inputs comes from several corpora. Pretraining uses 5,175 hours of video from five real robot platforms, two simulated ones and human hands, with L1 traces only. For L2 to L4 the authors rebuilt about 29k real episodes, roughly 395 hours, as untextured scenes and rendered them through the calibrated cameras. Each guidance video is therefore pixel-aligned with a real target video. This is a separate pipeline from the OMP task program. Here a coding agent, Codex with GPT-6 Astra, models each task once, and a person signs off before the script is frozen. Every episode must pass automated checks such as a finger–object gap of at most 3 mm during holds. A further 135 hours of simulated failures, perturbed runs and free-space motion counter what the authors call success bias, where a model trained on clean demonstrations draws a stable grasp even when the policy slips. [§3](https://arxiv.org/pdf/2612.40964v1#page=4) · [Appendix B.2](https://arxiv.org/pdf/2612.40964v1#page=31)

Training runs in stages: bidirectional pretraining, multi-view fine-tuning with L2–L4 and L1 mixed 80:20, causal adaptation for streaming, a memory adapter and distillation to four steps for real-time use. OMP renders with the second-stage model at 30 flow steps. [§4.6](https://arxiv.org/pdf/2612.40964v1#page=11) · [§7.1](https://arxiv.org/pdf/2612.40964v1#page=16)

## Evidence

The experiments ask three separate things. Do policies trained on OMP data work on hardware? Do success rates measured inside MoRA-World track hardware? Does the generated video match recordings? The rows keep those settings apart.

| Setting | Task and hardware | Compared | Result |
| --- | --- | --- | --- |
| Real robot | Fruit sorting · dual-arm YAM, overhead and two wrist cameras | Same policy architecture trained on 25 real demonstrations, 25 OMP trajectories from one demonstration, or both · two trials on each of five held-out layouts | 3/10 → 8/10 · both: 10/10 |
| Real robot | Bottle on tray · same robot | Same three training sets | 2/10 → 7/10 · both: 8/10 |
| Real robot | Close drawer · same robot | Real, OMP with nine corrective trajectories replanned from failed attempts, or both · five layouts | 4/10 → 8/10 · both: 8/10 |
| Real robot | Litter into a non-empty bin · wheeled dual-arm robot, head and two wrist cameras | π₀.₅ pretrained on 132 hours of real-robot data, before and after fine-tuning on 42 OMP trajectories | deposits 0/10 → 6/10 · pickups 1/10 → 9/10 |
| Real robot | Litter with a tipped bin that must be righted first · same robot | A separate copy of the same base policy, before and after fine-tuning on 90 OMP trajectories | deposits 0/10 → 4/10 · pickups 0/10 → 7/10 |
| Simulation against real robot | Six tasks, ten conditions · task-specific π₀.₅ policies on YAM and Xiaomi XR-1 policies on the wheeled robot | Success rate per condition from paired rollouts, 60 tabletop and 27 mobile pairs | r = 0.980 · MAE 3.7% |
| Offline video | ManipArena-100 · 100 held-out episodes of 158 frames | Released checkpoints of five world models, run without fine-tuning through their own action and camera inputs | FVD 197.53 against 325.73 for Cosmos3-Nano-Sim-Bimanual |

Sources: [Fig. 20](https://arxiv.org/pdf/2612.40964v1#page=24) · [Tables 15–16](https://arxiv.org/pdf/2612.40964v1#page=36) · [Fig. 21](https://arxiv.org/pdf/2612.40964v1#page=25) · [Table 5](https://arxiv.org/pdf/2612.40964v1#page=18)

{% assign transfer = page.figures[2] %}{% include paper-figure.html figure=transfer lang="en" %}

### What the 18% → 66% headline averages

In fruit sorting and bottle-on-tray the comparison is matched on two things. Both policies share an architecture and a count of 25 training trajectories, and the comparison varies only where those 25 come from. One set is 25 real demonstrations. The other is 25 OMP trajectories grown from a single demonstration. Each policy runs two trials on each of five held-out layouts. With OMP data the number of layouts with at least one success rose from two to five in fruit sorting and from one to four in bottle-on-tray. The paper does not name the policy architecture for these runs or say how the 25 real demonstrations were spread over layouts. [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23)

This supports a statement about data cost. One recording plus simulation did better on new layouts than 25 recordings. It does not say which part of OMP earned the gain (my reading). The OMP set was sampled to span feasible positions and orientations, its images are generated, and its actions come from a planner instead of a person. No run trains on the same verified trajectories with the simulator’s own images. None trains on real demonstrations recorded in the sampled layouts.

The remaining rows are matched less tightly. Real + OMP doubles the data to 50 trajectories. In drawer closing the OMP set also holds nine corrective trajectories replanned from failed real attempts, and the sizes of the real and OMP sets are not given for this task. OMP alone and Real + OMP both reach 8/10 there. No person takes over the robot to produce those corrections, unlike [Twin-DAgger, where six human takeover corrections seed 100 simulated trajectories](/paper/p/2612.33920/). [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23) · [Appendix C](https://arxiv.org/pdf/2612.40964v1#page=35)

The two mobile rows use a different kind of baseline. Base is a π₀.₅ policy pretrained on 132 hours of real-robot data whose contents the paper does not describe. Base + OMP is a copy with all parameters fine-tuned on OMP trajectories, for 5,000 steps with the non-empty bin and 10,000 with the tipped bin. Both receive the instruction to pick up litter from the ground. The base policy lifted the bottle in one of ten trials with the non-empty bin and never with the tipped bin. After fine-tuning it lifted the bottle in nine and seven trials and completed the deposit in six and four. These rows show that OMP trajectories can teach a pretrained policy a bin condition it could not handle. They do not compare OMP data with real demonstrations of the same condition. [§7.4](https://arxiv.org/pdf/2612.40964v1#page=24) · [Appendix C.1–C.2](https://arxiv.org/pdf/2612.40964v1#page=36)

The headline 18% → 66% is the mean of the five rows, 9/50 against 33/50 (my calculation). It averages both kinds of baseline. On the three tabletop tasks alone the change is 9/30 to 23/30, and on the two mobile tasks 0/20 to 10/20 (my calculation). With ten trials per bar, 7/10 against 8/10 is one trial.

### What r = 0.980 is computed over

{% assign agreement = page.figures[3] %}{% include paper-figure.html figure=agreement lang="en" %}

In the closed-loop test the policy acts on generated images. Each rollout starts from recorded camera views and a calibrated scene. At every decision step PhysX applies the policy’s actions and updates the scene, MoRA-World renders the resulting views, and the policy predicts its next actions from them. For the mobile robot the renderer is the four-step distilled model with L3 guidance, and the rigid-body scene starts with a median contact penetration of 0.03 mm. The paper does not state how success is scored in simulation or which renderer configuration the tabletop runs use. [§7.5](https://arxiv.org/pdf/2612.40964v1#page=25)

For each of ten task conditions the authors compute one success rate on hardware and one in simulation, then correlate the ten pairs. The six tabletop conditions have ten paired rollouts each, with task-specific π₀.₅ policies on the YAM robot. The four mobile conditions share 27 pairs with Xiaomi XR-1 policies. The result is r = 0.980 with a mean absolute error of 3.7%. Read from the plot, seven of the ten points lie on the diagonal and three lie below it, so simulation never overestimated a condition in this set (my reading of Fig. 21a). The largest mobile gap is out-of-distribution bottle grasping, 75.0% in simulation against 91.7% on hardware. If each rate is a plain fraction of its paired trials, the reported percentages fit only a split of 6, 3, 6 and 12 mobile pairs. That gap is then two trials out of twelve, and one mobile condition rests on three pairs (my calculation).

The agreement is between rates per condition. The paper reports no comparison of individual paired rollouts, so it does not show that a simulated attempt ends the way its real partner did. The distinction matters, as in [TwinTrial, where a world model ranked three policies correctly in replay and still missed 186 of 278 real successes](/paper/p/2612.26425/). Each condition also pairs a different task or scene with its own policy, so a high correlation mostly shows that easy and hard conditions are told apart (my reading). Whether simulation orders competing policies correctly on one task is untested, and the authors name it as the next step. A good aggregate can hide a reversal on one task, as in [Raiden-Sim, which matched the overall ranking of five policies on nine bimanual YAM tasks while a 49-point lead reversed on one of them](/paper/p/2612.36361/). [§8](https://arxiv.org/pdf/2612.40964v1#page=25)

For video quality alone, MoRA-World was compared with released checkpoints of five world models on ManipArena-100. Its FVD was 197.53 against 325.73 for Cosmos3-Nano-Sim-Bimanual, the strongest baseline on distributional metrics, and its PSNR was 18.74 dB against 15.78 dB for Ropedia W0. The baselines ran without fine-tuning through their own action and camera inputs, while MoRA-World also received L2 renders of the robot. On TriWorldBench val100 its overall score was 56.92 against 55.44 for OpenDW, which led on tri-view consistency, task alignment and motion quality. On 83 held-out trajectories the four-step SGF student scored 19.24 dB PSNR and an FVD of 293.0, against 19.06 dB and 256.9 for the 30-step bidirectional teacher. [Table 5](https://arxiv.org/pdf/2612.40964v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.40964v1#page=19) · [Table 4](https://arxiv.org/pdf/2612.40964v1#page=17)

## Further Analysis

The design to take away is the division of labor. A program derived from one demonstration decides where things move, a physics engine certifies the run, and a video model is asked only for pixels. A layout that fails in physics never becomes an image, and every action label is a command the simulator executed.

**Limitation (authors).** OMP reuses the demonstrated contact sequence in every layout, the tabletop tests cover five layouts per task, and deformable objects may need grasps replanned as their shape changes. The view memory retrieves by frustum overlap, so an old view can show a moved object in its former place. For policy selection the next test is whether simulation and hardware rank policies in the same order on one task with matched initial layouts. [§8](https://arxiv.org/pdf/2612.40964v1#page=25)

**Limitation (my reading).** The transfer experiment does not isolate the renderer, as described above. The release also stops short of the pipeline behind the headline number. At commit `7f70b04`, checked on 2026-12-25, the public repository holds inference and training code for the video model, and I found no OMP harness, task program or closed-loop evaluation code in it. The adapter weights are gated and need the MiniMax H3 backbone. [Repository at that commit](https://github.com/morphi-ai/MoRA-World/tree/7f70b044d5985c1b3a84277e583f9bcc653c9a59) · [Model page](https://huggingface.co/morphi-data/MoRA-World)

**Proposed check.** Record 25 real demonstrations of bottle-on-tray in the 25 layouts of the OMP training trajectories, train the same architecture, and rerun the five held-out layouts with more trials per layout. Equal success would mean generated views and simulated actions can stand in for real ones, with the earlier gain coming from layout coverage. A gap in favor of real data would measure what rendering and simulated contact still lose.

### Related Papers

- [How Demo2Eval builds an evaluation scene from one demonstration on bimanual YAM and checks simulated success against 30 real trials per task–policy pair](/paper/p/2612.33436/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 바구니를 몇 cm만 옮겨도 gripper가 테두리를 넘는 경로와 wrist camera에 보이는 장면이 달라진다. Physics simulator는 새 motion을 계획할 수 있지만 실제 장면의 appearance를 재현하지 못한다. Video model은 appearance를 잘 만들지만 view마다 grasp geometry가 달라질 수 있다.
- **기여.** MoRA-World는 texture 없는 simulator render와 실제 첫 frame을 받아 head와 wrist view를 동기화해 생성한다. OMP는 이를 써서 real demonstration 하나를 아무도 녹화하지 않은 layout의 학습 episode로 늘린다.
- **Novelty.** Motion과 contact는 task 검사를 두 번 통과한 simulation 실행에서 온다. Video model은 appearance만 채우고, action label도 같은 실행에서 나온다.
- **검증.** Dual-arm YAM에서 demonstration 하나로 만든 OMP trajectory 25개로 학습한 policy는 held-out layout에서 fruit sorting 8/10, bottle on tray 7/10을 기록했다. Real demonstration 25개로 학습한 policy는 3/10과 2/10이었다.
- **한계.** 막대 하나가 10회 시도다. 같은 검증된 trajectory에 simulator 자체의 영상을 붙여 학습한 실험이 없어, 향상분 중 renderer의 몫은 측정되지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### Tray에 병을 올리는 한 번의 녹화

Dual-arm YAM 로봇의 bottle on tray task를 따라가 보자. 지정된 팔이 병을 tray 테두리 위로 옮겨 tray에 내려놓는다. OMP(One → Many → Photorealistic)는 이 task의 real demonstration 하나에서 출발한다. Overhead camera 한 대와 wrist camera 두 대를 녹화한 robot state와 동기화한다. Camera intrinsics와 extrinsics, robot kinematics로 모든 것을 하나의 좌표계에 둔다. [§6.1](https://arxiv.org/pdf/2612.40964v1#page=14) · [Table 3](https://arxiv.org/pdf/2612.40964v1#page=15)

저자들은 이 녹화로부터 planner, simulator, renderer가 함께 쓰는 scene model 하나를 만든다. 여기에는 body frame, articulation, collision geometry, mass, surface, camera가 들어 있다. Object geometry와 initial pose는 task마다 재구성한다. 용기 테두리나 서랍 앞면 같은 contact surface는 silhouette만으로 잘 정해지지 않아 따로 점검한다. 논문은 fit 과정을 fruit sorting에 대해서만 자세히 적었다. Object–view 쌍 14개에서 투영한 silhouette를 관측 mask에 맞추자 평균 contour error가 7.97 px에서 4.55 px로 줄고 mask IoU가 0.626에서 0.773으로 올랐다. 이 값은 녹화한 layout에 대한 것이다. [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

다음으로 coding agent가 *task program*을 작성한다. Program은 demonstration의 contact 순서를 유지하고, 각 motion target을 object geometry로부터 계산한다. 이 task에서는 병의 pose가 grasp를 정한다. Tray의 pose와 테두리 높이가 transport path와 release point를 정한다. Tray를 옮기면 target 값은 바뀌지만 contact 순서는 그대로다. 논문은 이 agent가 무엇인지 밝히지 않았고 program 예시도 싣지 않았다. [§6.1](https://arxiv.org/pdf/2612.40964v1#page=14)

이제 OMP가 새 layout을 sampling한다. 이 task에서 바꾸는 변수는 병의 위치, tray의 위치, tray의 방향이다. 후보 layout은 workspace 안에 있어야 하고, object 사이에 clearance가 있어야 하며, camera에 보여야 하고, 지정된 팔로 grasp와 placement가 모두 가능해야 한다. 기본 margin은 joint limit에서 0.08 rad, image 경계에서 24 pixel이다. 저자들은 보통 가능한 위치와 방향에 고루 퍼진 후보 layout 50개를 목표로 한다. [§6.2](https://arxiv.org/pdf/2612.40964v1#page=15) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

Layout마다 program이 motion을 계획하고 PhysX가 이를 시험한다. Grasp 후보는 object의 principal direction, 단면 폭, volume-weighted center에서 구한다. 병의 크기와 tray의 테두리·바닥 높이가 transport와 release에 필요한 clearance를 정한다. Planner는 먼저 직선 경로를 시도하고 그 경로가 막히면 우회 경로를 찾는다. Collision 검사에는 wrist camera도 포함된다. PhysX는 50 Hz의 joint target을 명령당 4 ms integration step 다섯 번으로 실행하고, object는 simulation의 dynamics에 따라 움직인다. 실행이 실패하면 planner가 geometric target을 조정해 다시 시도한다. 실패가 계속되면 정해진 횟수 안에서 task program 자체를 고친다. 같은 초기 상태에서 장면을 새로 초기화해 두 번 따로 실행하고, 두 번 모두 task completion과 collision 기준을 통과한 trajectory만 남긴다. [§6.2](https://arxiv.org/pdf/2612.40964v1#page=15) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

남긴 trajectory에는 아직 camera 영상이 없다. OMP는 보정된 camera 세 대의 시점에서 simulation 장면 전체를 texture 없이 render한다. MoRA-World는 이 structural video를 RGB로 바꾸고, appearance는 demonstration의 실제 영상에서 가져온다. 그런데 그 영상은 원래 layout을 보여준다. 둘을 잇기 위해 OMP는 object가 녹화된 layout에서 sampling한 layout으로 이동하는 structural frame 47개를 앞에 붙인다. Translation은 cosine ease를, rotation은 shortest arc를 따른다. 이 prefix의 끝과 실행의 시작은 mask IoU 0.97 이상으로 일치해야 한다. 전체 길이 N이 video VAE의 frame 주기인 (N − 5) mod 17 = 0을 만족할 때까지 padding을 덧붙인다. 필자가 임의로 든 숫자로 예를 들면 100 frame짜리 실행은 47 + 100 + 11 = 158 frame이 된다. Renderer가 지원하는 범위를 벗어난 sequence는 버린다. [§6.3](https://arxiv.org/pdf/2612.40964v1#page=15) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

Render가 끝나면 세 stream에서 object가 사라지거나 중복되지 않았는지, contact가 어긋나지 않았는지, 시간상 끊김이 없는지 검사한다. Prefix와 padding은 버린다. 남은 각 step은 생성된 영상 세 장과 simulation의 robot state를, simulation에서 내린 action 명령과 짝짓는다. State와 command는 14차원이다. 모든 episode를 LeRobot으로 다시 읽어 frame 수, action chunk 경계, 동기화를 확인한다. 결국 policy는 생성된 영상을 보고, 두 번 성공한 physics 실행의 명령을 모방한다. [§6.4](https://arxiv.org/pdf/2612.40964v1#page=15) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

실제 로봇에서 policy는 camera 영상과 proprioception을 입력으로 받는다. 이때 simulator와 renderer는 돌지 않는다. OMP에는 실패에서 출발하는 두 번째 경로가 있다. 실패한 real rollout의 동기화된 영상과 telemetry로 로봇이 도달했던 state를 재구성한다. Task program이 그 state에서 남은 motion을 다시 계획한다. 실패 영상이 이미 그 state를 보여주므로 renderer는 그 영상에서 시작하고, layout 전환 대신 초기 structure를 반복한다. Close drawer에서 재구성하는 값은 cabinet pose와 남은 서랍 열림이다. Recovery state는 evaluation set과 겹치지 않는 layout에서 따로 지정한 trial로부터 모은다. [§6.4](https://arxiv.org/pdf/2612.40964v1#page=15) · [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

### Renderer가 받는 입력과 채우는 것

MoRA-World는 parameter 33B, block 50개인 video diffusion transformer MiniMax H3 위에 만들었고 이 backbone은 freeze한다. 학습하는 부분은 attention과 feed-forward projection에 붙인 rank-384 LoRA와 action adapter로, 합쳐서 2.59B다. 학습에는 rectified flow matching을 쓴다. 깨끗한 video latent를 z₁, noise를 ε이라 하면 입력은 τz₁ + (1 − τ)ε이고 network는 velocity z₁ − ε을 회귀한다. [§4.1](https://arxiv.org/pdf/2612.40964v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.40964v1#page=8)

| 입력 | 형태 | 담는 정보 |
| --- | --- | --- |
| RGB anchor | view별 실제 첫 frame | 재질과 조명 |
| Structural guidance | 네 단계 중 하나의 texture 없는 video, freeze한 video VAE로 encoding | motion과 geometry |
| Action | frame 사이 step당 20-D. 팔마다 head-camera frame 기준 3-D translation 변화, 6-D relative rotation, 0에서 1 사이의 다음 gripper 열림 | camera에 대한 손과 gripper의 움직임 |
| Camera | view별 pose와 intrinsics | head와 wrist view를 잇는 geometry, base와 head의 움직임 |
| Caption | 정적인 장면을 묘사한 text | 의도한 결과가 드러나지 않는 장면 내용 |
| Memory | frustum overlap으로 고른 이전 view 최대 5개 | camera가 떠났던 곳의 세부 |

출력은 480 × 832 view 하나, 또는 576 × 640 head view와 288 × 384 wrist view 두 개다. Streaming chunk는 17 frame으로 24 fps에서 약 0.71초다. Bidirectional 생성은 최대 158 frame을 다룬다. Action은 각 transformer block에서 layer norm modulation에 더하는 offset으로 들어간다. Camera geometry는 self-attention에 직접 들어가며 attention head마다 128차원 중 32차원을 쓴다. Single-arm 로봇은 쓰지 않는 팔을 0으로 채우고, 사람 손도 같은 20차원을 쓴다. [§4](https://arxiv.org/pdf/2612.40964v1#page=7) · [§4.2](https://arxiv.org/pdf/2612.40964v1#page=8) · [§4.3](https://arxiv.org/pdf/2612.40964v1#page=9)

{% assign guidance = page.figures[1] %}{% include paper-figure.html figure=guidance lang="ko" %}

Guidance는 네 단계로 포개져 있다. L1은 gripper pose를 head view에 trace로 투영하며 simulation이 필요 없다. L2는 texture 없는 팔 render를, L3는 조작하는 object를, L4는 고정된 구조물을 더한다. 각 guidance patch는 자신이 묘사하는 target patch와 시간·공간 position code를 공유한다. 그래서 model은 그려야 할 자리에서 바로 geometry를 읽는다. Guidance에 없는 것은 model이 추론해야 한다. L2에서는 guidance가 팔만 보여주므로 object가 어떻게 반응할지를 model이 추론한다. OMP가 쓰는 L4에서는 simulator가 모든 frame에서 모든 것의 위치를 이미 정했고 model에는 appearance가 남는다. 실험에서는 용도마다 단계를 달리 쓴다. Live VR teleoperation에는 L1, video benchmark에는 L2, mobile closed-loop evaluation에는 L3, OMP에는 L4다. [§4.3](https://arxiv.org/pdf/2612.40964v1#page=9) · [§7.1](https://arxiv.org/pdf/2612.40964v1#page=16)

이 입력들을 학습시키는 데이터는 여러 corpus에서 온다. Pretraining에는 real robot platform 5종, simulation platform 2종, 사람 손이 담긴 5,175시간의 video를 L1 trace만 붙여 쓴다. L2–L4를 위해 저자들은 real episode 약 29k개, 약 395시간을 texture 없는 장면으로 재구성하고 보정된 camera로 render했다. 따라서 guidance video 하나하나가 실제 target video와 pixel 단위로 정렬된다. 이 작업은 OMP의 task program과는 별개의 pipeline이다. 여기서는 GPT-6 Astra를 쓰는 coding agent Codex가 task마다 한 번 모델링하고, 사람이 승인한 뒤 script를 고정한다. 모든 episode는 hold 중 손가락과 object의 간격 3 mm 이하 같은 자동 검사를 통과해야 한다. 여기에 simulation에서 만든 실패, 교란된 실행, free-space motion 135시간을 더한다. 깨끗한 demonstration만 본 model이 policy가 미끄러져도 안정된 grasp를 그리는 경향, 저자들이 success bias라 부르는 문제를 줄이기 위해서다. [§3](https://arxiv.org/pdf/2612.40964v1#page=4) · [부록 B.2](https://arxiv.org/pdf/2612.40964v1#page=31)

학습은 단계로 나뉜다. Bidirectional pretraining, L2–L4와 L1을 80:20으로 섞는 multi-view fine-tuning, streaming을 위한 causal adaptation, memory adapter, real-time용 4-step distillation 순이다. OMP는 둘째 단계의 model을 flow step 30회로 써서 render한다. [§4.6](https://arxiv.org/pdf/2612.40964v1#page=11) · [§7.1](https://arxiv.org/pdf/2612.40964v1#page=16)

## 검증 결과

실험은 세 가지를 따로 묻는다. OMP data로 학습한 policy가 실제 로봇에서 작동하는가. MoRA-World 안에서 잰 success rate가 실제 로봇의 값을 따라가는가. 생성한 video가 녹화와 얼마나 가까운가. 아래 표는 이 설정들을 행으로 나눈다.

| 환경 | Task와 hardware | 비교 조건 | 결과 |
| --- | --- | --- | --- |
| Real robot | Fruit sorting · dual-arm YAM, overhead camera와 wrist camera 2대 | 같은 policy architecture를 real demonstration 25개, demonstration 하나로 만든 OMP trajectory 25개, 또는 둘 다로 학습 · held-out layout 5개에서 2회씩 | 3/10 → 8/10 · 둘 다: 10/10 |
| Real robot | Bottle on tray · 같은 로봇 | 같은 세 가지 학습 data | 2/10 → 7/10 · 둘 다: 8/10 |
| Real robot | Close drawer · 같은 로봇 | Real, 실패한 시도에서 다시 계획한 corrective trajectory 9개를 더한 OMP, 또는 둘 다 · layout 5개 | 4/10 → 8/10 · 둘 다: 8/10 |
| Real robot | 쓰레기가 든 bin에 병 넣기 · wheeled dual-arm 로봇, head camera와 wrist camera 2대 | Real-robot data 132시간으로 pretrain한 π₀.₅를 OMP trajectory 42개로 fine-tuning하기 전과 후 | deposit 0/10 → 6/10 · pickup 1/10 → 9/10 |
| Real robot | 넘어진 bin을 세우고 병 넣기 · 같은 로봇 | 같은 base policy의 다른 복사본을 OMP trajectory 90개로 fine-tuning하기 전과 후 | deposit 0/10 → 4/10 · pickup 0/10 → 7/10 |
| Simulation 대 real robot | Task 6개, condition 10개 · YAM의 task별 π₀.₅ policy와 wheeled 로봇의 Xiaomi XR-1 policy | 짝지은 rollout으로 구한 condition별 success rate, tabletop 60쌍과 mobile 27쌍 | r = 0.980 · MAE 3.7% |
| Offline video | ManipArena-100 · 158 frame짜리 held-out episode 100개 | World model 5종의 공개 checkpoint를 fine-tuning 없이 각자의 action·camera 입력으로 실행 | FVD 197.53, Cosmos3-Nano-Sim-Bimanual은 325.73 |

출처: [Fig. 20](https://arxiv.org/pdf/2612.40964v1#page=24) · [Tables 15–16](https://arxiv.org/pdf/2612.40964v1#page=36) · [Fig. 21](https://arxiv.org/pdf/2612.40964v1#page=25) · [Table 5](https://arxiv.org/pdf/2612.40964v1#page=18)

{% assign transfer = page.figures[2] %}{% include paper-figure.html figure=transfer lang="ko" %}

### 18% → 66%가 평균한 것

Fruit sorting과 bottle on tray의 비교는 두 가지를 맞췄다. 두 policy는 architecture와 학습 trajectory 수 25개가 같고, 그 25개가 어디서 왔는지만 다르다. 한쪽은 real demonstration 25개다. 다른 쪽은 demonstration 하나에서 늘린 OMP trajectory 25개다. 각 policy를 held-out layout 5개에서 2회씩 시험한다. OMP data를 쓰자 한 번 이상 성공한 layout 수가 fruit sorting에서 2개에서 5개로, bottle on tray에서 1개에서 4개로 늘었다. 이 실험의 policy architecture가 무엇인지, real demonstration 25개가 어떤 layout에 분포했는지는 논문에 없다. [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23)

이 결과는 data 비용에 관한 주장을 뒷받침한다. 녹화 한 번과 simulation이 녹화 25번보다 새 layout에서 나았다. 다만 OMP의 어느 부분이 이 차이를 만들었는지는 알려주지 않는다(필자의 판단). OMP data는 가능한 위치와 방향에 고루 퍼지도록 sampling됐고, 영상은 생성된 것이며, action은 사람이 아닌 planner에서 나왔다. 같은 검증된 trajectory에 simulator 자체의 영상을 붙여 학습한 실험은 없다. Sampling한 layout에서 real demonstration을 녹화해 학습한 실험도 없다.

나머지 행은 조건이 덜 맞춰져 있다. Real + OMP는 data가 50개로 두 배다. Close drawer의 OMP data에는 실패한 실제 시도에서 다시 계획한 corrective trajectory 9개가 더 들어 있고, 이 task의 real과 OMP data 크기는 나와 있지 않다. 여기서는 OMP만 쓴 경우와 Real + OMP가 모두 8/10이다. 이 corrective trajectory를 만들 때 사람이 로봇을 넘겨받아 조작하지 않는다는 점이 [사람의 takeover correction 6회에서 simulation trajectory 100개를 만든 Twin-DAgger](/paper/p/2612.33920/)와 다르다. [§7.4](https://arxiv.org/pdf/2612.40964v1#page=23) · [부록 C](https://arxiv.org/pdf/2612.40964v1#page=35)

Mobile의 두 행은 baseline의 종류가 다르다. Base는 real-robot data 132시간으로 pretrain한 π₀.₅ policy이고, 그 data의 내용은 논문에 설명되어 있지 않다. Base + OMP는 그 복사본의 모든 parameter를 OMP trajectory로 fine-tuning한 것으로, non-empty bin은 5,000 step, tipped bin은 10,000 step을 학습했다. 두 policy 모두 바닥의 쓰레기를 주우라는 instruction을 받는다. Base policy는 non-empty bin에서 10회 중 1회 병을 들어 올렸고 tipped bin에서는 한 번도 들지 못했다. Fine-tuning 후에는 각각 9회와 7회 병을 들었고 6회와 4회 deposit까지 마쳤다. 이 행들은 pretrained policy가 못 하던 bin condition을 OMP trajectory로 가르칠 수 있음을 보여준다. 같은 condition의 real demonstration과 OMP data를 비교한 것은 아니다. [§7.4](https://arxiv.org/pdf/2612.40964v1#page=24) · [부록 C.1–C.2](https://arxiv.org/pdf/2612.40964v1#page=36)

대표 수치 18% → 66%는 다섯 행의 평균으로, 9/50 대 33/50이다(필자의 계산). 두 종류의 baseline이 함께 평균됐다. Tabletop task 세 개만 보면 9/30에서 23/30이고, mobile task 두 개만 보면 0/20에서 10/20이다(필자의 계산). 막대 하나가 10회이므로 7/10과 8/10의 차이는 한 번의 시도다.

### r = 0.980은 무엇을 계산한 값인가

{% assign agreement = page.figures[3] %}{% include paper-figure.html figure=agreement lang="ko" %}

Closed-loop 시험에서 policy는 생성된 영상을 보고 행동한다. 각 rollout은 녹화된 camera view와 보정된 장면에서 시작한다. Decision step마다 PhysX가 policy의 action을 적용해 장면을 갱신하고, MoRA-World가 그 결과의 view를 render하며, policy는 그 view로 다음 action을 예측한다. Mobile 로봇에서는 renderer로 4-step distilled model과 L3 guidance를 쓰고, rigid-body 장면은 contact penetration 중앙값 0.03 mm에서 시작한다. Simulation에서 성공을 어떻게 판정하는지, tabletop 실행이 어떤 renderer 설정을 쓰는지는 논문에 적혀 있지 않다. [§7.5](https://arxiv.org/pdf/2612.40964v1#page=25)

저자들은 task condition 10개 각각에 대해 실제 로봇의 success rate 하나와 simulation의 success rate 하나를 구하고, 이 10쌍의 correlation을 계산한다. Tabletop condition 6개는 YAM에서 task별 π₀.₅ policy로 각각 10쌍의 rollout을 돌렸다. Mobile condition 4개는 Xiaomi XR-1 policy로 합계 27쌍이다. 결과는 r = 0.980, mean absolute error 3.7%다. 그림에서 읽으면 10개 점 중 7개가 대각선 위에 있고 3개가 그 아래에 있다. 즉 이 집합에서 simulation이 success rate를 실제보다 높게 본 condition은 없다(필자가 Fig. 21a에서 읽은 값). Mobile에서 가장 큰 차이는 out-of-distribution 병 grasp로, simulation 75.0% 대 실제 91.7%다. 각 rate가 짝지은 trial 수에 대한 단순 비율이라면, 보고된 백분율에 맞는 mobile 쌍의 분할은 6, 3, 6, 12뿐이다. 그러면 이 차이는 12회 중 2회이고, mobile condition 하나는 3쌍에 근거한다(필자의 계산).

이 일치는 condition별 rate 사이의 일치다. 짝지은 rollout 하나하나를 비교한 결과는 없으므로, simulation의 한 시도가 짝이 되는 실제 시도와 같은 결말로 끝났는지는 알 수 없다. 이 구분이 중요하다는 점은 [world model이 replay에서 세 policy의 순위를 맞히고도 실제 성공 278건 중 186건을 놓친 TwinTrial](/paper/p/2612.26425/)이 보여준다. 또 condition마다 task나 장면, policy가 다르므로 높은 correlation은 주로 쉬운 condition과 어려운 condition이 구별된다는 뜻이다(필자의 판단). 한 task에서 경쟁하는 policy들의 순위를 simulation이 맞히는지는 시험하지 않았고, 저자들도 이를 다음 과제로 든다. 전체 수치가 좋아도 한 task의 역전이 가려질 수 있다는 예가 [bimanual YAM task 9개에서 policy 5개의 전체 순위를 맞혔지만 한 task에서 49 point의 우위가 뒤집힌 Raiden-Sim](/paper/p/2612.36361/)이다. [§8](https://arxiv.org/pdf/2612.40964v1#page=25)

Video 품질만 보면 MoRA-World를 ManipArena-100에서 world model 5종의 공개 checkpoint와 비교했다. FVD는 197.53으로, distributional metric에서 가장 강한 baseline인 Cosmos3-Nano-Sim-Bimanual의 325.73보다 낮다. PSNR은 18.74 dB로 Ropedia W0의 15.78 dB보다 높다. Baseline들은 fine-tuning 없이 각자의 action·camera 입력으로 돌렸고, MoRA-World는 로봇의 L2 render도 받았다. TriWorldBench val100에서는 종합 점수가 56.92로 OpenDW의 55.44를 앞섰지만 tri-view consistency, task alignment, motion quality는 OpenDW가 높았다. Held-out trajectory 83개에서 4-step SGF student는 PSNR 19.24 dB, FVD 293.0이었고 30-step bidirectional teacher는 19.06 dB, 256.9였다. [Table 5](https://arxiv.org/pdf/2612.40964v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.40964v1#page=19) · [Table 4](https://arxiv.org/pdf/2612.40964v1#page=17)

## 추가 분석

가져갈 설계는 역할 분담이다. Demonstration 하나에서 나온 program이 무엇이 어디로 움직일지 정하고, physics engine이 그 실행을 검증하며, video model에는 pixel만 맡긴다. Physics에서 실패한 layout은 영상이 되지 않고, 모든 action label은 simulator가 실제로 실행한 명령이다.

**한계(저자).** OMP는 모든 layout에서 demonstration의 contact 순서를 그대로 쓰고, tabletop 시험은 task당 layout 5개를 다루며, deformable object는 모양이 바뀜에 따라 grasp를 다시 계획해야 할 수 있다. View memory는 frustum overlap으로 view를 찾기 때문에 예전 view가 이미 옮겨진 object를 원래 자리에 보여줄 수 있다. Policy 선택에 쓰려면 한 task에서 initial layout을 맞추고 simulation과 실제 로봇이 policy 순위를 같게 매기는지를 다음에 시험해야 한다. [§8](https://arxiv.org/pdf/2612.40964v1#page=25)

**한계(필자의 판단).** 위에서 본 대로 transfer 실험은 renderer의 기여를 분리하지 않는다. 공개 범위도 대표 수치를 만든 pipeline에는 미치지 못한다. 2026-12-25에 확인한 commit `7f70b04` 기준으로 공개 repository에는 video model의 inference와 training code가 있고, OMP harness나 task program, closed-loop evaluation code는 찾지 못했다. Adapter weight는 승인을 받아야 내려받을 수 있고 MiniMax H3 backbone이 필요하다. [해당 commit의 repository](https://github.com/morphi-ai/MoRA-World/tree/7f70b044d5985c1b3a84277e583f9bcc653c9a59) · [Model page](https://huggingface.co/morphi-data/MoRA-World)

**확인 제안.** OMP 학습 trajectory의 layout 25개에서 bottle on tray의 real demonstration 25개를 녹화하고, 같은 architecture를 학습해 held-out layout 5개에서 layout당 trial 수를 늘려 다시 시험한다. Success가 같다면 생성된 view와 simulation의 action이 실제 data를 대신할 수 있고 앞선 향상은 layout coverage에서 왔다는 뜻이다. Real data 쪽이 높다면 그 차이가 rendering과 simulation의 contact가 아직 잃는 양이다.

### 관련 논문

- [Demo2Eval이 bimanual YAM에서 demonstration 하나로 evaluation 장면을 만들고 task–policy 쌍마다 실제 30회 시도와 simulation success를 대조한 방법](/paper/p/2612.33436/)
