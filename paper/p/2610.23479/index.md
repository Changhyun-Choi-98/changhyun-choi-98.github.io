---
layout: paper-brief
nav_exclude: true
section: paper
title: "HexaShell: A Universal Harness for Robot Coding Agents in Simulation and the Real World"
description: "HexaShell turns pixels into robot motions. On RoboDojo, an agent without 3D helpers solved 264 episodes with camera calibration and 169 without it."
paper_id: "arxiv:2610.23479"
permalink: /paper/p/2610.23479/
comment_id: "paper-2610.23479"
date: 2026-12-18
published_on: 2026-10-16
language: en
comments: true
authors: ["Hongcheng Gao", "Jianshu Zeng", "Alex Zhou", "Shijia Ge", "Zelin Zheng", "Xuan Shangguan", "Yazhe Wang", "Jay Zhu", "Yexing Wan", "Xiping Li", "Di Wu", "Yongli Wang", "Lingyu He", "Zhiqi Jia", "Sihang Wu", "Xiao He"]
affiliations: ["HexaFuture (paper masthead)"]
venue: "arXiv preprint (cs.RO)"
paper_version: v4
paper_url: https://arxiv.org/abs/2610.23479v4
aliases: ["HexaShell", "HexaShell-TaskTools", "HexaRUA-27B", "HexaRUA-27B-SFT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2610.23479v4
  - label: HexaFuture
    url: https://hexafuture.ai/home/
summary: "HexaShell gives a coding agent a common way to measure objects and check motions. With its geometry helpers removed, the agent solved 169 RoboDojo episodes without camera calibration and 264 with it, against 278 with the full system."
summary_ko: "HexaShell은 coding agent가 여러 로봇에서 같은 API로 물체의 위치를 재고 움직임을 미리 점검할 수 있게 한다. RoboDojo에서 전체 기능을 쓰면 278회 성공했고, 좌표 변환 함수를 뺀 뒤에는 카메라 보정 정보가 없을 때 169회, 남아 있을 때 264회 성공했다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.3d-perception, contribution.system, contribution.tool, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.replanning, agent.failure-recovery, goal.generalization]
featured_tags: [system.rua, system.code-as-policy, topic.3d-perception, bench.robodojo, transfer.sim-to-real]
conditions:
  - label: "Shared API · RoboDojo agent track, 34 tasks, no task skills"
    source: "§§3.1–3.3, 4.1–4.2, Tables 1, 11, 16, 19–21, 24"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, scenario.tabletop, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, action.joint-position, frame.world-frame, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.standard-deviation, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Press by number · GPT-6.2-Astra, seed 0, layout 17"
    source: "Appendices G and J, Listings 1 and 3, Tables 20–21"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, task.button-pressing, scenario.multi-stage, action.cartesian-pose, action.gripper-command, modality.proprioception, agent.self-verification, protocol.automated-scoring, protocol.closed-loop-rollout, protocol.qualitative-demo]
  - label: "Frozen task-specific commands · RoboDojo official evaluation and public retest"
    source: "§4.4, Table 4, Appendix A.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, sim.isaac-sim, action.policy-code, probe.re-evaluation, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "SAM 3, coordinate functions and camera calibration · six RoboDojo variants"
    source: "§4.6, Table 5, Appendix D, pp. 31–32"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, sim.isaac-sim, probe.controlled-ablation, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate, goal.precision]
  - label: "RoboCasa365 · mobile Panda, rendered depth and paired task skills"
    source: "§4.5, Tables 12, 15–16, Appendices B.2, E.2–E.4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, sim.mujoco, envframework.robosuite, armcount.single-arm, armmodel.franka-panda, embodiment.mobile-manipulator, task.mobile-manipulation, task.wiping, object.articulated-object, control.operational-space-control, agent.skill-library, modality.language, cameraview.multi-view, execution.closed-loop, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboCasa365 · no skills, GPT-6.2-Astra, depth from calibrated stereo"
    source: "Table 1, Appendices B.2 and E.3"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robocasa365, sim.mujoco, armmodel.franka-panda, embodiment.mobile-manipulator, cameraview.multi-view, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.depth, origin.estimated, use.policy-input]
  - label: "LIBERO-Pro2.0 · fixed Panda, changed perturbation draws, with and without skills"
    source: "§4.2, Appendices A.1, B.3, Tables 10, 15–16"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, sim.mujoco, envframework.robosuite, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, control.operational-space-control, agent.skill-library, cameraview.multi-view, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "RoboTwin 2.0 · dual X5, randomized scenes, unseen instructions, paired skills"
    source: "§4.2, Tables 2, 9, 15–16, Appendix E.3, Listing 2"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, modality.language, cameraview.multi-view, action.joint-position, agent.skill-library, task.grasping, object.clutter, unseen.unseen-instruction, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "DexJoCo-X · MuJoCo with Wuji hands, first group of scenes"
    source: "Figs. 1–2, Appendix B.4"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.dexjoco, sim.mujoco, topic.dexterous-manipulation, armmodel.franka-panda, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, modality.rgb-d, agent.skill-library, protocol.closed-loop-rollout, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "RoboColiseum Season II · organizer-scored submission with skills, four boards"
    source: "§§4.1–4.2, Table 2, Appendix A.1"
    tags: [methodrole.proposed-method, evalenv.simulation, agent.skill-library, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-embodiment-evaluation, metric.task-score]
  - label: "RoboColiseum Season II · G2 dexterous board"
    source: "§4.2, Table 2, Appendix A.1"
    tags: [evalenv.simulation, embodiment.humanoid, topic.dexterous-manipulation, eef.dexterous-hand, morphology.five-finger, task.folding, object.deformable-object, metric.task-score]
  - label: "Common API · Claude Opus 5.5 on dual PiPER-X, nine tasks, GPT-6-Astra judge"
    source: "§4.3, Table 3, Fig. 3, Table 16, Appendix K"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.real-robot, armcount.bimanual, task.pick-and-place, scenario.tabletop, modality.language, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Common API · Claude Opus 5.5 on Franka FR3, five tasks, human judge"
    source: "§4.3, Table 3, Fig. 3, Table 16, Appendix K.1"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, task.pouring, task.pick-and-place, modality.proprioception, cameraview.multi-view, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "FR3 daily operations log · tightly fitting parts, records can overlap"
    source: "Appendix K.1, Tables 25–26"
    tags: [evalenv.real-robot, armmodel.franka-research-3, armcount.single-arm, task.insertion, object.tight-tolerance, probe.error-analysis]
  - label: "HexaRUA-27B · supervised training on successful episodes from three simulators"
    source: "§4.8, Table 6, Appendix L, Table 27"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, learning.supervised-learning, learning.imitation-learning, adapt.full-fine-tuning, trainstage.post-training, trainstage.fine-tuning, datasource.simulation-data, dataunit.trajectory, collectionmethod.policy-rollouts, resourcerole.fine-tuning-source, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, split.episode-split, repro.hyperparameters, repro.seeds]
  - label: "HexaRUA-27B · frozen vision encoder and projector during SFT and GRPO"
    source: "Appendix L, p. 48"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, trainstage.post-training]
  - label: "Qwen3.8-27B · unadapted on three simulation suites"
    source: "§4.8, Table 6"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.robodojo, bench.robocasa365, bench.robotwin-2-0, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboDojo-only SFT · evaluation on RoboCasa365 and RoboTwin 2.0"
    source: "§4.8, Table 6, daggered columns"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.fine-tuning, evalenv.simulation, bench.robocasa365, bench.robotwin-2-0, transfer.cross-task-transfer, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Three-suite SFT · held-out simulation episodes without task skills"
    source: "§4.8, Tables 6–8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.fine-tuning, evalenv.simulation, bench.robodojo, bench.robocasa365, bench.robotwin-2-0, protocol.closed-loop-rollout, exposure.held-out, metric.success-rate]
  - label: "GRPO after SFT · RoboDojo benchmark rewards and task progress"
    source: "§4.8, Table 8, Appendix L"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, evalenv.simulation, bench.robodojo, sim.isaac-sim, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.task-score]
  - label: "PiPER-X six-task comparison · unadapted Qwen3.8-27B"
    source: "Table 7, Appendix L, p. 49"
    tags: [methodrole.baseline, modelname.qwen, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "PiPER-X six-task comparison · supervised learning from real-robot trajectories"
    source: "Table 7, Appendix L, p. 49"
    tags: [methodrole.baseline, modelname.qwen, trainstage.fine-tuning, learning.supervised-learning, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "PiPER-X six-task comparison · supervised learning from simulated rollouts only"
    source: "Table 7, Appendices K and L, pp. 44, 49"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.fine-tuning, transfer.sim-to-real, datasource.simulation-data, unseen.unseen-robot, heldfrom.fine-tuning-holdout, evalenv.real-robot, armcount.bimanual, modality.proprioception, cameraview.multi-view, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2610.23479/images/figure-2.webp
    alt:
      en: "A model writes Python in a sandbox, the API measures a bottle and moves the hand, and adapters connect six robot settings."
      ko: "모델이 sandbox에서 Python으로 병의 좌표를 구하고 손을 움직이는 과정과 여섯 환경을 연결한 adapter 구조."
    caption:
      en: "Follow the blue calls down to perception and motion, then the green results back to the model. The adapter translates each command for the robot pictured below it."
      ko: "파란 화살표를 따라가면 측정과 동작 요청이 보이고, 초록 화살표를 따라가면 결과가 모델로 돌아온다. 아래쪽 adapter는 각 로봇에 맞게 명령을 바꾼다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2610.23479v4#page=5
  - image: /paper/p/2610.23479/images/figure-6.webp
    alt:
      en: "Four bottle masks, the initial left wrist image and a second view after moving the wrist above bottle 1."
      ko: "병 네 개의 mask, 처음 왼쪽 손목에서 본 영상, 1번 병 위로 손목을 옮긴 뒤 다시 얻은 영상."
    caption:
      en: "Track bottle 1 across the panels. Its estimated error falls from 17 to 3 mm with a second view. The 2 mm estimate in the middle panel belongs to bottle 3."
      ko: "1번 병을 따라가면 시점을 하나 더 확보한 뒤 추정 오차가 17 mm에서 3 mm로 줄어든다. 가운데 패널의 2 mm는 3번 병의 값이다."
    locator: "Fig. 6"
    source: https://arxiv.org/pdf/2610.23479v4#page=33
  - image: /paper/p/2610.23479/images/figure-3.webp
    alt:
      en: "A dual-arm PiPER-X pushes a T-shaped block into its target and a Franka FR3 tips a bowl to empty it."
      ko: "양팔 PiPER-X가 T자 블록을 목표에 맞추고 단팔 Franka FR3가 그릇을 기울여 내용물을 쏟는 연속 장면."
    caption:
      en: "Read each row from left to right for one successful episode. The counts on the left cover ten episodes per task in the common API test with Claude Opus 5.5."
      ko: "각 행을 왼쪽부터 읽으면 성공한 한 episode가 보인다. 왼쪽 숫자는 Claude Opus 5.5로 공통 API를 시험한 과제별 10회 결과다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2610.23479v4#page=9
---

## At a Glance

- **Problem.** A camera can show the correct button while leaving its height uncertain. A program tuned to one layout can quietly carry the wrong dimensions into the next.
- **Contribution.** HexaShell gives a vision-language model (VLM) the same Python interface for measuring objects, previewing motions and reading the outcome across robots.
- **Novelty.** A measurement can tell the model which wrist pose would resolve an ambiguity. The model can move there and measure the same object again.
- **Evidence.** On the same 420 public RoboDojo episodes, shared tools solved 284 and frozen task-specific tools solved 157 with GPT-6-Astra.
- **Limitation.** Simulation pauses during deliberation. The fastest of three agent-track runs by mean wall time still took 1,073 seconds per episode.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

### When two downward moves count as one press

On the first red button, HexaShell prints `BLOCKED` twice. A few turns later the robot has pressed that button exactly three times and moved on. Counting either the commands or the warnings would give the wrong answer. The useful record is the sequence of positions the gripper reached between releases. [Appendix J, pp. 42–44](https://arxiv.org/pdf/2610.23479v4#page=42)

In this RoboDojo episode, GPT-6.2-Astra controls two ARX X5 arms in Isaac Sim. The task card supplies the starting poses, an RGB view from the head and one from each wrist, and the scoring rule. Read the two number cards, press the left red button the indicated number of times, confirm with blue, do the same for the middle red button and return both arms with open grippers. Each press requires a full depression and release. A single extra confirmation spoils the sequence. The card gives the agent 100 replies and 90 minutes. This run hides the simulator step budget. [Listing 1](https://arxiv.org/pdf/2610.23479v4#page=39)

HexaShell is the software that connects the model to the robot. The model writes Python in a persistent session. A cell can reuse a previous function or object and make several calls before control returns to the model. A separate process owns the cameras, perception and robot. The sandbox gives the model printed results, requested images, return values and exceptions, with no access to the simulator’s task code. In [the block-and-bowl example from Code as Policies](/paper/p/2209.07753/), a generated loop rereads object positions on its own. Here the agent also gets to write a new loop after seeing what the first motion actually did. [§3.1](https://arxiv.org/pdf/2610.23479v4#page=4) · [Appendix E.1](https://arxiv.org/pdf/2610.23479v4#page=32)

### From a pixel to a second view

Cell 1 picks three head-camera pixels at row 265, columns 244, 320 and 396. The call `to_world` can intersect the ray through a pixel with a plane at a supplied height. At 0.790 m, the left pixel lands at roughly (−0.149, −0.169, 0.790) m in the world frame. That calculation assumes a height. The separate `measure` result warns that only the head camera sees the first button, estimates an 8 mm error and suggests moving the left wrist to (−0.153, −0.184, 0.950) m at 60° pitch. Cell 2 takes that view and measures all three again. The estimated errors for left and middle fall to 3 and 2 mm. The right button still needs the other wrist. [Listing 3, cells 1–2](https://arxiv.org/pdf/2610.23479v4#page=42)

Why does a second view help? SAM 3 traces an outline from a pixel, box or description. Each outline defines a cone of possible 3D points. The geometry code looks for a compatible outline in another camera, intersects the viewing volumes and fits a rotated rectangle to the footprint of the resulting volume. That gives the object’s lateral extent and the angle for closing across its narrow side. The model gets a persistent object ID, centre, top, dimensions, viewing cameras and estimated error. In a separate bottle episode the new view cuts the estimate from 17 mm to 3 mm, yet the API still warns that the views agree on only about 70% of an outline. The number describes uncertainty in this reconstruction. A reference instrument did not measure a 3 mm residual. [Appendix E.3](https://arxiv.org/pdf/2610.23479v4#page=33)

{% assign perception = page.figures[1] %}
{% include paper-figure.html figure=perception lang="en" %}

### Reading contact and getting the second arm out of the way

The model closes the left gripper above the first button. The first descent targets a height of 0.792 m and the next targets 0.785 m. Both end at 0.804 m. The model requests a magnified head image after each move. The two downward commands belong to the same press because the arm only rises after the second command. Cell 6 lifts to 0.845 m. The transcript records the image requests but omits the images, so the exact visual cues available to the model cannot be reconstructed. [Listing 3, cells 3–6](https://arxiv.org/pdf/2610.23479v4#page=43)

A motion normally stops the rest of a cell if the arm stalls or drops its load. With `contact=True`, a resisted motion can print a warning and still return a result for the code to inspect. The returned position and lag describe arm motion. They do not measure fingertip force. The new `cycle` function in cell 7 accepts the descent only if the actual height lies strictly between 0.781 and 0.808 m and the horizontal error along x is under 10 mm. It raises an error on a bad depth or a failed lift. These tests come from the code written during this episode. The benchmark separately decides whether the sequence succeeds. [Tables 20–21](https://arxiv.org/pdf/2610.23479v4#page=37)

Two cycles complete the first three presses. The right wrist then measures the blue button and the right arm confirms once. A preview of the left arm’s move to the middle button still predicts a reachable eight-step path, now with a warning that the arms may touch. The agent moves the right arm outward before sending the left arm to the middle button. After three middle presses and the second blue confirmation, it opens both grippers and calls `home`. RoboDojo reports success 15 steps into that call, at step 207 of 700, after 12 cells in 12 turns. With this model, 23 of 30 episodes of the task succeeded. [Cells 7–9](https://arxiv.org/pdf/2610.23479v4#page=43) · [Cells 10–12](https://arxiv.org/pdf/2610.23479v4#page=44) · [Table 11](https://arxiv.org/pdf/2610.23479v4#page=27)

## Operating Conditions

### Which part of perception matters?

For the task-specific alternative, an optimizer revised commands and tests after failures for 769 rounds. The authors froze 327 commands, about 78,000 lines of Python. Seven tasks had object sizes copied from development scenes. On a fresh run of the development layouts, the frozen tools solved 152 of 420 episodes. The headline 44.8% versus 74.0% with GPT-6-Astra compares the official evaluation of those tools with the authors’ public evaluation of HexaShell. The cleaner contrast uses the same seed-0 public test episodes, where the counts are 157 and 284 out of 420. Matching the test episodes holds the layouts fixed. The two systems also differ in the interface and information their agents receive. [§4.4 and Table 4](https://arxiv.org/pdf/2610.23479v4#page=9)

A separate experiment fixes GPT-6-Astra, high reasoning effort, no task skills and seed 2. The authors compare six ways of giving the agent access to the scene. Each condition scores 420 episodes across five dimensions including Open. Four tasks that had yielded no successes before were skipped and assigned zeros, leaving 380 actual runs per condition. RoboDojo averages tasks within each dimension, then averages dimensions equally. That is why the paper reports 67.8% alongside 278 successes. [Appendix A.2](https://arxiv.org/pdf/2610.23479v4#page=22) · [Appendix D](https://arxiv.org/pdf/2610.23479v4#page=31)

| RoboDojo perception available to the agent | Solved | Macro success rate |
| --- | ---: | ---: |
| Full system | 278 | 67.8% |
| Coordinate conversion, no SAM 3 | 257 | 62.8% |
| SAM 3 without geometry functions or camera calibration | 169 | 41.8% |
| Images only | 165 | 40.2% |
| Calibration and raw pixels, no geometry functions, with SAM 3 | 264 | 65.1% |
| Calibration and raw pixels, no geometry functions or SAM 3 | 256 | 63.2% |

With the camera parameters available, the agent wrote its own code to cast rays through pixels and intersect them with a plane. In 39% of the episodes with SAM 3 and calibration but no geometry functions, it also crossed rays from two cameras. Keeping the outlines while removing calibration as well left just 8 of 80 Precision episodes solved, down from 39 with the full system. The difference between 169 and 165 was small even though individual outcomes changed in both directions (43 gains, 39 losses, p = 0.74). The strongest evidence is for access to metric geometry. Given the camera model and images, the agent could reconstruct much of the geometry itself. [Table 5](https://arxiv.org/pdf/2610.23479v4#page=10) · [Additional controls](https://arxiv.org/pdf/2610.23479v4#page=31)

### What a page of task guidance buys

A task skill records how to judge completion, a working order of operations, tested parameters, failure remedies and step costs. An analysis agent drafts it from earlier episodes and a person reviews it. In RoboCasa365, the general tools could locate a faucet lever. The missing information was which way to push. Forward and back changed temperature. Pushing the top to the robot’s right with a level, open hand along an arc turned on the water. Across five tasks requiring water, successes rose from 27 to 142 out of 150. [§3.4](https://arxiv.org/pdf/2610.23479v4#page=6) · [§4.5](https://arxiv.org/pdf/2610.23479v4#page=9)

| Simulation and embodiment | Without → with skills | Source |
| --- | --- | --- |
| RoboCasa365 · mobile Panda, rendered RGB-D, 50 kitchen tasks | 890 → 1,284 of 1,500 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| RoboTwin 2.0 · dual X5, RGB, 50 tasks with unseen instructions | 637 → 726 of 750 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| LIBERO-Pro2.0 · fixed Panda, RGB, eight tasks under perturbations | 2,572 → 3,090 of 3,390 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| DexJoCo-X · Panda with five-finger Wuji hands, first scene group only | 286 → 297 of 300, skills for two of six tasks | [Appendix B.4](https://arxiv.org/pdf/2610.23479v4#page=27) |

These skill comparisons use GPT-6-Astra. The RoboCasa365 comparison also changes the image history limit from 50 to 20. A separate 79.2% result uses GPT-6.2-Astra, stereo depth and 1,000 episodes. Comparing it with 1,284 of 1,500 would mix changes in the model, code, image source and evaluation. On RoboColiseum Season II, organizers scored 1,200 episodes with skills at 54.1 points out of 100, against 27.4 for their agent with the same model. That score rewards stages and reply efficiency. [Appendix B.2](https://arxiv.org/pdf/2610.23479v4#page=24) · [Table 2](https://arxiv.org/pdf/2610.23479v4#page=8)

### Two different experiments on real robots

The shared calls still need a robot-specific adapter and prompt. On the simulated X5, the adapter solves inverse kinematics for joint targets. On real PiPER-X hardware, the URAI service checks a planned trajectory against the robot model before execution. The single-arm FR3 uses its own planner. A real RGB-D measurement can supply the depth of a pixel directly. [Table 16](https://arxiv.org/pdf/2610.23479v4#page=32) · [Appendix K](https://arxiv.org/pdf/2610.23479v4#page=44)

| Physical test | Who writes code and who judges | Successes |
| --- | --- | --- |
| Dual PiPER-X · head and wrist RGB-D, nine tasks | Claude Opus 5.5 without skills, GPT-6-Astra judges fresh images and arm feedback | 76/90 · [Table 3](https://arxiv.org/pdf/2610.23479v4#page=8) |
| Single FR3 · external and wrist RGB-D, five tasks | Claude Opus 5.5 without skills, human judge | 41/50 · [Table 3](https://arxiv.org/pdf/2610.23479v4#page=8) |
| Three dual-arm PiPER-X robots · six tasks, five episodes per model and task | Qwen3.8-27B before and after supervised fine-tuning, GPT-6-Astra judges | Base 3/30, simulation 21/30, real data 23/30 · [Table 7](https://arxiv.org/pdf/2610.23479v4#page=11) |

{% assign physical = page.figures[2] %}
{% include paper-figure.html figure=physical lang="en" %}

The first two rows give 117/140, or 83.6%. On the FR3, emptying a bowl succeeded ten times, only three on the first attempt. The agent resumed on the other seven. A separate operations log also contains 54 judged records of tight insertion or removal on the FR3, all failures. A physical episode can span several log records, so those records cannot be added to the denominator of Table 3. [Appendix K.1](https://arxiv.org/pdf/2610.23479v4#page=45) · [Table 26](https://arxiv.org/pdf/2610.23479v4#page=47)

### What the smaller model learned

The last row asks whether learning to use the API in simulation transfers to hardware. Each training trajectory preserves the prompt, code, printed feedback and images. The authors mix 4,486 successful RoboDojo trajectories, 2,371 from RoboCasa365 and 3,841 from RoboTwin 2.0 with general instruction data. The 10,698 episodes supply 72.8% of the tokens contributing to the loss. Over two epochs, the loss covers assistant turns, updating all language-model weights while freezing the vision encoder and projector. At test time the resulting HexaRUA-27B-SFT writes the next cell from the current feedback. [Table 27 and Appendix L](https://arxiv.org/pdf/2610.23479v4#page=48)

The real-data comparison uses 1,199 recorded trajectories and 348 demonstrations converted into API calls. Before each test, Claude Opus 5.5 resets the scene and GPT-6-Astra checks it. False success claims count as failures. Hardware faults and human stops trigger reruns. The base model solved 3 of 30 episodes and the model trained in simulation solved 21 (p < 0.001). It won all ten block episodes against eight for real-data training, but only four of ten pen-and-toy episodes against eight. The two-success gap in the overall totals hides opposite differences on these tasks. A Fisher test with p = 0.77 for the two training sources leaves their equivalence unresolved. [Table 7](https://arxiv.org/pdf/2610.23479v4#page=11) · [Test rules](https://arxiv.org/pdf/2610.23479v4#page=49)

Without skills, supervised fine-tuning raised success on held-out episodes from 16.5% to 31.5% on RoboDojo (1,020), 5.3% to 20.4% on RoboCasa365 (1,500) and 43.2% to 69.2% on RoboTwin 2.0 (750). The authors then ran group relative policy optimization (GRPO) on RoboDojo, comparing eight rollouts per training layout. In the second stage, allowing partial credit up to 0.3 for progress let even an all-failure group supply a learning signal. The macro rate rose to 39.6%. On the eight tasks excluded from reinforcement learning, the raw count fell from 84 to 80 of 240. The physical comparison used the supervised checkpoint. [Tables 6–8](https://arxiv.org/pdf/2610.23479v4#page=11) · [GRPO details](https://arxiv.org/pdf/2610.23479v4#page=49)

## Further Analysis

For a reusable robot interface, the most instructive return value is a suggested observation that could reduce a measurement error. It gives the agent a concrete next move when a single camera leaves the height uncertain.

**Limitation (my reading).** GPT-6.3-Astra scored 93.2% macro success on RoboDojo, but a mean 1,429 seconds per episode including retries and a simulator that pauses during deliberation leave responsiveness to a moving scene open. [Table 1](https://arxiv.org/pdf/2610.23479v4#page=6) · [Table 24](https://arxiv.org/pdf/2610.23479v4#page=42) · [Appendix E.4](https://arxiv.org/pdf/2610.23479v4#page=34)

**Proposed check.** Keep the model, calibration and initial views fixed, enable or hide only the suggested wrist pose, and compare height error, elapsed time and successful presses as button heights vary.

### Related Papers

- [How OpenRUA exposes robot controls through ROS 2](/paper/p/2610.02459/)
- [Why PyRUA-Coder keeps action context in Python comments](/paper/p/2612.17172/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 영상에서 버튼을 제대로 짚어도 높이를 모르면 얼마나 내려가야 할지 알기 어렵다. 특정 장면에서 맞춘 코드는 물체의 치수까지 그대로 기억할 수 있다.
- **기여.** HexaShell은 vision-language model(VLM)이 로봇을 바꿔도 같은 Python API로 위치를 재고, 경로를 미리 확인하고, 실제 움직임을 읽을 수 있게 한다.
- **핵심 설계.** 한 시점으로 높이를 재기 어려우면 측정 함수가 다음에 볼 손목 위치와 자세를 제안한다. 모델은 손목을 옮긴 뒤 같은 물체를 다시 측정할 수 있다.
- **검증.** RoboDojo의 동일한 공개 episode 420개에서 GPT-6-Astra는 공통 도구로 284회, 개발 뒤 고정한 과제별 도구로 157회 성공했다.
- **한계.** 모델이 생각하는 동안 시뮬레이션은 멈춘다. Agent track 규칙에 맞춰 시험한 세 조건 중 평균 소요 시간이 가장 짧은 조건도 episode당 1,073초가 걸렸다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

### 두 번 내려갔는데 왜 한 번 누른 걸까

첫 번째 빨간 버튼을 누르는 동안 HexaShell은 `BLOCKED`를 두 번 출력한다. 몇 턴 뒤 로봇은 이 버튼을 정확히 세 번 누르고 다음 단계로 넘어간다. 하강 명령을 세거나 경고 횟수를 세면 둘 다 정답을 놓친다. 실제로 gripper가 어디까지 내려갔고 언제 다시 올라왔는지를 순서대로 봐야 한다. [부록 J, pp. 42–44](https://arxiv.org/pdf/2610.23479v4#page=42)

이 RoboDojo 사례에서 GPT-6.2-Astra는 Isaac Sim 안의 ARX X5 두 팔을 제어한다. Task card에는 두 팔의 시작 자세, 머리와 양쪽 손목의 RGB 영상 세 장, 채점 규칙이 있다. 숫자 카드 두 장을 읽고 왼쪽 빨간 버튼을 표시된 횟수만큼 누른 뒤 파란 버튼으로 확인한다. 가운데 빨간 버튼도 같은 순서로 누른 다음 양쪽 gripper를 완전히 열고 두 팔을 처음 자세로 돌려놓는다. 한 번으로 인정받으려면 끝까지 눌렀다가 완전히 놓아야 한다. 확인 버튼을 한 번만 더 눌러도 실패다. 모델은 최대 100번 응답할 수 있고 제한 시간은 90분이다. 이 실행에서는 시뮬레이터가 허용한 총 step 수를 모델에 보여주지 않았다. [Listing 1](https://arxiv.org/pdf/2610.23479v4#page=39)

HexaShell은 모델과 로봇 사이에서 코드 실행과 관측 전달을 맡는 소프트웨어다. 모델은 이전에 정의한 함수와 객체가 남아 있는 Python 세션에서 코드를 쓴다. 한 cell 안에서 여러 함수를 호출할 수 있다. 카메라와 로봇 제어, 영상 처리는 별도 프로세스가 맡는다. 모델은 sandbox 안에서 출력과 요청한 영상, 반환값과 예외를 읽을 수 있고 시뮬레이터의 채점 코드에는 접근할 수 없다. [Code as Policies의 블록과 그릇 사례](/paper/p/2209.07753/)에서는 한 번 생성한 반복문이 물체 위치를 계속 읽는다. 이 사례에서는 첫 동작의 실제 결과를 본 모델이 그 뒤에 쓸 반복문을 새로 짤 수도 있다. [§3.1](https://arxiv.org/pdf/2610.23479v4#page=4) · [부록 E.1](https://arxiv.org/pdf/2610.23479v4#page=32)

### 픽셀 하나를 찍고 손목을 옮기는 이유

첫 cell은 머리 카메라 영상에서 세로 좌표가 265이고 가로 좌표가 각각 244, 320, 396인 세 점을 고른다. `to_world`는 카메라 중심에서 픽셀을 통과하는 광선과 지정한 높이의 평면이 만나는 점을 구한다. 높이를 0.790 m로 지정하면 왼쪽 점은 world frame에서 약 (−0.149, −0.169, 0.790) m에 놓인다. 여기서 높이는 모델이 가정한 값이다. 별도로 호출한 `measure`는 첫 버튼이 머리 카메라에만 보여 추정 오차가 8 mm라고 알리고, 왼쪽 손목을 (−0.153, −0.184, 0.950) m로 옮겨 pitch 60°에서 보라고 제안한다. 두 번째 cell이 그렇게 움직여 버튼 세 개를 다시 재자 왼쪽과 가운데의 추정 오차는 각각 3 mm와 2 mm로 줄었다. 오른쪽 버튼은 여전히 다른 손목에서 관측해야 했다. [Listing 3, cells 1–2](https://arxiv.org/pdf/2610.23479v4#page=42)

시점 하나를 더 확보하면 왜 도움이 될까. SAM 3는 픽셀이나 영역, 물체 설명을 받아 윤곽을 딴다. 윤곽 안의 각 픽셀을 통과하는 광선을 모으면 물체가 있을 수 있는 원뿔 모양의 공간이 생긴다. 다른 카메라에서 같은 물체에 해당하는 윤곽을 찾아 두 공간을 겹치면 가능한 위치가 좁혀진다. 겹친 부피를 바닥에 투영한 뒤 방향을 바꿔가며 직사각형을 맞추면 가로·세로 크기와 좁은 쪽을 물기 위한 gripper 각도를 구할 수 있다. 모델은 물체마다 유지되는 ID, 중심 좌표, 윗면 높이, 크기, 관측한 카메라와 추정 오차를 받는다. 아래의 다른 episode에서는 병을 한 번 더 보자 추정 오차가 17 mm에서 3 mm로 줄었다. 그래도 API는 두 시점의 윤곽이 약 70%만 맞는다고 경고한다. 3 mm는 재구성 과정에서 추정한 불확실성이다. 별도 기준 장비로 실제 오차를 측정한 값으로 해석할 수는 없다. [부록 E.3](https://arxiv.org/pdf/2610.23479v4#page=33)

{% assign perception = page.figures[1] %}
{% include paper-figure.html figure=perception lang="ko" %}

### 접촉을 확인하고 다른 팔을 먼저 비키게 하는 과정

모델은 첫 버튼 위에서 왼쪽 gripper를 닫는다. 첫 하강의 목표 높이는 0.792 m, 그다음은 0.785 m인데 두 동작 모두 0.804 m에서 멈췄다. 모델은 매번 머리 카메라의 해당 영역을 확대해 달라고 요청했다. 두 번째 하강 명령을 내린 뒤에야 팔을 들어 올렸으므로 두 차례의 하강은 버튼을 한 번 누르는 동작에 속한다. 여섯 번째 cell에서 팔은 0.845 m까지 올라간다. 원문 기록에는 영상을 요청한 시점만 남아 있어 모델이 어떤 시각적 단서를 확인했는지까지 재구성하기는 어렵다. [Listing 3, cells 3–6](https://arxiv.org/pdf/2610.23479v4#page=43)

평소라면 팔이 막히거나 물체를 놓쳤을 때 예외가 발생해 해당 cell의 나머지 실행이 중단된다. `contact=True`를 지정하면 저항에 막혀도 경고와 함께 결과를 반환해 코드가 상태를 검사할 수 있다. 여기서 읽는 신호는 실제 도달 위치와 명령을 따라가지 못한 거리다. 손끝 힘을 직접 측정하지는 않는다. 일곱 번째 cell에서 만든 `cycle` 함수는 실제 높이가 0.781 m보다 크고 0.808 m보다 작으며 x축 오차가 10 mm 미만일 때만 하강을 인정한다. 높이와 위치 조건을 어기거나 다시 들어 올리는 데 실패하면 오류를 낸다. 이 조건은 모델이 이번 실행 중에 정한 자체 검사 기준이다. 최종 성공 여부는 benchmark가 독립적으로 판정한다. [Tables 20–21](https://arxiv.org/pdf/2610.23479v4#page=37)

이 함수를 두 번 돌려 왼쪽 버튼 세 번을 채운다. 이어서 오른쪽 손목으로 파란 버튼을 다시 재고 오른팔로 한 번 눌러 확인한다. 이제 왼팔을 가운데 버튼 위로 보내기 전에 경로를 미리 계산해 보니 아까처럼 8 step이면 도달할 수 있지만 두 팔이 닿을 수 있다는 경고가 새로 뜬다. 모델은 오른팔을 바깥으로 먼저 옮겨 공간을 확보한 뒤 왼팔을 가운데 버튼 위로 보낸다. 가운데 세 번, 파란색 확인 한 번을 마친 뒤 두 gripper를 열고 `home`을 호출한다. 복귀를 시작하고 15 step이 지난 시점에 RoboDojo가 성공을 판정했다. 총 700 step 중 207 step을 썼고, 12턴에 걸쳐 cell 12개를 작성했다. 이 모델의 같은 과제 전체 성적은 30회 중 23회 성공이다. [Cells 7–9](https://arxiv.org/pdf/2610.23479v4#page=43) · [Cells 10–12](https://arxiv.org/pdf/2610.23479v4#page=44) · [Table 11](https://arxiv.org/pdf/2610.23479v4#page=27)

## 실험 조건과 결과

### 영상 처리에서 어느 부분이 중요했나

비교군에서는 최적화를 맡은 agent가 실패를 볼 때마다 과제별 명령과 테스트를 고쳤다. 769회 수정한 뒤 명령 327개, 약 7만 8천 줄의 Python 코드를 고정했다. 일곱 과제에서는 개발 장면의 물체 치수가 코드에 그대로 들어갔다. 고정한 코드로 개발 장면을 다시 실행했을 때도 420회 중 152회 성공했다. GPT-6-Astra로 얻은 대표 수치 44.8%와 74.0%는 각각 과제별 도구의 공식 평가와 HexaShell의 저자 측 공개 장면 평가에서 나왔다. 같은 seed 0의 공개 평가 episode 420개로 맞춰 보면 과제별 도구는 157회, 공통 도구는 284회 성공했다. 이 비교에서는 물체 배치가 같아도 두 시스템의 인터페이스와 agent에게 제공한 정보에 차이가 남는다. [§4.4와 Table 4](https://arxiv.org/pdf/2610.23479v4#page=9)

별도 실험에서는 GPT-6-Astra, reasoning effort high, 과제별 skill 미사용, seed 2로 조건을 맞췄다. 모델이 장면 정보를 얻는 방법을 여섯 가지로 바꿔 Open을 포함한 다섯 부문에서 조건마다 420회를 채점했다. 이전 실험에서 한 번도 성공하지 못한 네 과제는 다시 실행하지 않고 모두 0점으로 처리해 조건별 실제 실행 횟수는 380회다. RoboDojo는 각 부문 안에서 과제별 성공률을 평균한 뒤 부문별 평균에 같은 가중치를 준다. 그래서 논문의 성공 횟수 278회 옆에 적힌 success rate는 67.8%다. [부록 A.2](https://arxiv.org/pdf/2610.23479v4#page=22) · [부록 D](https://arxiv.org/pdf/2610.23479v4#page=31)

| RoboDojo에서 모델이 쓸 수 있는 정보와 함수 | 성공 횟수 | 부문별 평균 성공률 |
| --- | ---: | ---: |
| 전체 기능 | 278 | 67.8% |
| SAM 3 제거, 좌표 변환 유지 | 257 | 62.8% |
| SAM 3 유지, 기하 함수와 카메라 보정 정보 제거 | 169 | 41.8% |
| 영상만 제공 | 165 | 40.2% |
| 보정 정보·원본 픽셀·SAM 3 유지, 기하 함수 제거 | 264 | 65.1% |
| 보정 정보·원본 픽셀 유지, 기하 함수와 SAM 3 제거 | 256 | 63.2% |

카메라 보정 정보가 남아 있으면 모델은 픽셀을 지나는 광선을 구하고 그 광선이 평면과 만나는 점을 계산하는 코드를 직접 작성했다. SAM 3와 보정 정보를 남기고 기하 함수를 뺀 조건에서는 39%의 episode에서 두 카메라의 광선을 교차시켰다. 윤곽을 얻을 수 있어도 보정 정보까지 없애면 Precision 부문 80회 중 성공 횟수가 전체 기능을 썼을 때의 39회에서 8회로 줄었다. 반면 169회와 165회 사이에는 43회가 새로 성공하고 39회가 실패로 바뀌어 차이가 작았다(p = 0.74). 가장 강한 근거는 픽셀을 실제 거리 단위의 좌표로 바꿀 수 있어야 한다는 점이다. 카메라 모델을 읽을 수 있으면 agent가 이 계산의 상당 부분을 복원할 수 있었다. [Table 5](https://arxiv.org/pdf/2610.23479v4#page=10) · [추가 대조 실험](https://arxiv.org/pdf/2610.23479v4#page=31)

### 과제별 설명 한 쪽이 알려주는 것

과제별 skill에는 완료 조건, 잘 통했던 동작 순서, 시험한 수치, 흔한 실패와 대처법, 단계별 step 비용이 담긴다. 분석을 맡은 agent가 앞선 실행 기록에서 초안을 쓰고 사람이 검토한다. RoboCasa365에서는 공통 도구만으로도 수도꼭지 레버의 위치를 잴 수 있었다. 문제는 어느 쪽으로 밀어야 물이 나오는가였다. 앞뒤로 움직이면 온도가 바뀌고, 손을 수평으로 편 채 호를 그리며 레버 윗부분을 로봇 오른쪽으로 밀면 물이 나왔다. 물이 필요한 다섯 과제에서 skill을 주자 150회 중 성공 횟수가 27회에서 142회로 늘었다. [§3.4](https://arxiv.org/pdf/2610.23479v4#page=6) · [§4.5](https://arxiv.org/pdf/2610.23479v4#page=9)

| 시뮬레이션과 로봇 | Skill 제공 전 → 후 | 원문 |
| --- | --- | --- |
| RoboCasa365 · 이동형 Panda, 렌더링한 RGB-D, 주방 과제 50개 | 1,500회 중 890 → 1,284회 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| RoboTwin 2.0 · 양팔 X5, RGB, 처음 보는 지시문으로 50개 과제 | 750회 중 637 → 726회 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| LIBERO-Pro2.0 · 고정형 Panda, RGB, 교란을 적용한 8개 과제 | 3,390회 중 2,572 → 3,090회 | [Table 15](https://arxiv.org/pdf/2610.23479v4#page=30) |
| DexJoCo-X · 5지 Wuji hand를 단 Panda, 첫 번째 장면 묶음 | 300회 중 286 → 297회, 6개 중 2개 과제에 skill 제공 | [부록 B.4](https://arxiv.org/pdf/2610.23479v4#page=27) |

위 네 비교는 모두 GPT-6-Astra를 사용했다. RoboCasa365에서는 대화에 남긴 영상 수도 최대 50장에서 20장으로 바뀌었다. 별도로 보고한 79.2%는 GPT-6.2-Astra와 stereo로 추정한 depth를 쓰고 1,000회 평가한 값이다. 이 수치를 1,500회 중 1,284회와 비교하면 모델, 코드, 영상 출처와 평가 조건이 동시에 달라진다. RoboColiseum Season II에서는 주최 측이 skill을 제공한 1,200회를 채점했다. 100점 만점에 54.1점으로 같은 모델을 쓴 주최 측 agent의 27.4점보다 높았다. 이 점수에는 단계별 달성도와 응답 횟수에 따른 효율이 반영된다. [부록 B.2](https://arxiv.org/pdf/2610.23479v4#page=24) · [Table 2](https://arxiv.org/pdf/2610.23479v4#page=8)

### 실물 로봇 실험 두 가지를 구분해서 읽기

API를 공유해도 로봇별 adapter와 prompt가 필요하다. 시뮬레이션의 X5에서는 adapter가 inverse kinematics로 각 관절의 목표 위치를 구한다. 실물 PiPER-X에서는 URAI 서비스가 로봇 모델로 경로를 검사한 후 실행한다. 단팔 FR3는 전용 planner를 쓴다. 실물에서는 RGB-D 카메라로 해당 픽셀의 깊이를 직접 얻을 수도 있다. [Table 16](https://arxiv.org/pdf/2610.23479v4#page=32) · [부록 K](https://arxiv.org/pdf/2610.23479v4#page=44)

| 실물 평가 조건 | 코드 작성과 판정 | 성공 횟수 |
| --- | --- | --- |
| 양팔 PiPER-X · 머리와 손목 RGB-D, 과제 9개 | Claude Opus 5.5가 skill 없이 작성, GPT-6-Astra가 새 영상과 팔 상태로 판정 | 76/90 · [Table 3](https://arxiv.org/pdf/2610.23479v4#page=8) |
| 단팔 FR3 · 외부와 손목 RGB-D, 과제 5개 | Claude Opus 5.5가 skill 없이 작성, 사람이 판정 | 41/50 · [Table 3](https://arxiv.org/pdf/2610.23479v4#page=8) |
| 양팔 PiPER-X 세 대 · 과제 6개, 모델마다 과제별 5회 | Qwen3.8-27B의 supervised fine-tuning 전후를 GPT-6-Astra가 판정 | 기본 3/30, 시뮬레이션 학습 21/30, 실물 학습 23/30 · [Table 7](https://arxiv.org/pdf/2610.23479v4#page=11) |

{% assign physical = page.figures[2] %}
{% include paper-figure.html figure=physical lang="ko" %}

첫 두 행을 더하면 140회 중 117회, 83.6%다. FR3로 그릇을 비우는 과제는 10회 모두 성공했지만 첫 시도에 끝난 경우는 3회였다. 나머지 7회는 agent가 동작을 재개한 뒤 성공했다. 별도 운용 기록을 보면 FR3로 꼭 맞는 부품을 끼우거나 빼는 작업에서는 판정이 끝난 54건이 모두 실패했다. 한 번의 실제 episode가 여러 건의 기록으로 나뉠 수 있어 이 숫자를 Table 3의 분모에 더하면 안 된다. [부록 K.1](https://arxiv.org/pdf/2610.23479v4#page=45) · [Table 26](https://arxiv.org/pdf/2610.23479v4#page=47)

### 더 작은 모델은 무엇을 배웠나

마지막 행은 시뮬레이션에서 익힌 API 사용법이 실물에서도 통하는지를 묻는다. 학습용 trajectory는 최초 prompt부터 코드, 출력과 영상까지 보존한다. 저자들은 RoboDojo 4,486개, RoboCasa365 2,371개, RoboTwin 2.0 3,841개의 성공 기록에 일반 지시 데이터를 섞었다. 이 10,698개 episode가 loss에 들어간 토큰의 72.8%를 차지한다. 두 epoch 동안 assistant가 응답한 토큰에만 loss를 적용하고 language model의 전체 가중치를 갱신했다. Vision encoder와 projector는 고정했다. 이렇게 학습한 HexaRUA-27B-SFT는 평가 때 방금 받은 피드백을 바탕으로 다음 cell을 작성한다. [Table 27과 부록 L](https://arxiv.org/pdf/2610.23479v4#page=48)

실물 학습 비교군에는 자체 기록 1,199개와 API 호출로 변환한 시연 348개를 썼다. 시험 전에는 Claude Opus 5.5가 장면을 복구하고 GPT-6-Astra가 확인했다. 성공했다고 잘못 보고하면 실패로 세고, 하드웨어 오류가 생기거나 사람이 중단하면 다시 실행했다. 기본 모델이 30회 중 3회 성공한 데 비해 시뮬레이션에서 학습한 모델은 21회 성공했다(p < 0.001). 블록 과제에서는 시뮬레이션으로 학습한 모델이 10회 모두 성공해 실물 학습 모델의 8회를 앞섰지만, 펜과 장난감 과제에서는 10회 중 4회만 성공해 실물 학습 모델의 8회에 뒤졌다. 두 모델의 전체 성공 횟수는 두 번 차이지만 물체에 따라 결과가 엇갈린다. 두 학습 조건에 대한 Fisher 검정의 p = 0.77만으로는 두 조건이 동등하다고 결론 내릴 수 없다. [Table 7](https://arxiv.org/pdf/2610.23479v4#page=11) · [시험 규칙](https://arxiv.org/pdf/2610.23479v4#page=49)

학습에 쓰지 않은 episode를 골라 과제별 skill 없이 평가했다. Supervised fine-tuning 이후 성공률은 RoboDojo 1,020회에서 16.5% → 31.5%, RoboCasa365 1,500회에서 5.3% → 20.4%, RoboTwin 2.0 750회에서 43.2% → 69.2%로 올랐다. 이어서 RoboDojo에서 강화학습 기법인 group relative policy optimization(GRPO)을 적용해 한 장면에서 얻은 rollout 여덟 개를 비교했다. 두 번째 단계에서 진행도에 따라 최대 0.3점까지 부분 점수를 주자 여덟 개가 전부 실패해도 진행도가 다르면 학습 신호를 얻을 수 있었다. 부문별 평균 성공률은 39.6%로 올랐다. 다만 강화학습에서 제외한 여덟 과제에서는 240회 중 성공 횟수가 84회에서 80회로 줄었다. 앞선 실물 비교는 강화학습에 들어가기 전의 supervised checkpoint로 진행했다. [Tables 6–8](https://arxiv.org/pdf/2610.23479v4#page=11) · [GRPO 세부 조건](https://arxiv.org/pdf/2610.23479v4#page=49)

## 추가 분석

여러 로봇에 쓸 API를 설계할 때 특히 참고할 부분은 측정 오차를 줄이기 위한 다음 관측 위치까지 반환한다는 점이다. 한 시점에서 높이가 불확실해도 agent가 바로 다음 동작을 정할 수 있다.

**한계(필자의 판단).** GPT-6.3-Astra로 RoboDojo에서 부문별 평균 성공률 93.2%를 얻은 조건은 재시도를 포함해 episode당 평균 1,429초가 걸렸고 모델이 생각하는 동안 시뮬레이션이 멈췄으므로, 움직이는 장면에 제때 대응할 수 있는지는 이 결과로 판단하기 어렵다. [Table 1](https://arxiv.org/pdf/2610.23479v4#page=6) · [Table 24](https://arxiv.org/pdf/2610.23479v4#page=42) · [부록 E.4](https://arxiv.org/pdf/2610.23479v4#page=34)

**확인 제안.** 모델, 보정 정보와 첫 영상을 고정하고 손목 자세 제안만 보여주거나 가린 뒤, 버튼 높이를 바꿔가며 높이 오차와 소요 시간, 누르기 성공률을 비교해 볼 수 있다.

### 관련 논문

- [OpenRUA가 ROS 2로 로봇 제어 기능을 제공하는 방식](/paper/p/2610.02459/)
- [PyRUA-Coder가 행동 맥락을 Python 주석에 남기는 이유](/paper/p/2612.17172/)
