---
layout: paper-brief
nav_exclude: true
section: paper
title: "InSpatio-R2S2R: An Open-Source Real-to-Sim-to-Real System for Learning Robot Manipulation from Simulation"
description: "InSpatio-R2S2R tested π₀.₅ on a dual-arm PiPER under moving lights. With 4,400 simulated demonstrations, randomizing physics and appearance raised success from 40.9% to 88.6%."
paper_id: "arxiv:2612.21930"
permalink: /paper/p/2612.21930/
comment_id: "paper-2612.21930"
date: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["InSpatio Team", "Bo Xu", "Buqing Nie", "Chupeng Liu", "Guofeng Zhang", "Haomin Liu", "Haoyang Li", "Haoyu Ji", "Heng Zhang", "Jialin Liu", "Miaoyue Wang", "Nan Wang", "Qianfan Shen", "Shuang Chen", "Weijian Xie", "Yantong Hao", "Yicheng Zhu", "Yifu Wang", "Yinchen Tian", "Yuhang Chen", "Zihao Yuan"]
affiliations: ["InSpatio Team"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.21930v1
aliases: ["InSpatio-R2S2R", "R2S2R", "INTACT", "Code as Policies", "StarVLA", "AgileX PiPER"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.21930v1
  - label: Project and videos
    url: https://r2s2r.inspatio.com/
  - label: Code
    url: https://github.com/inspatio/InSpatio-R2S2R
  - label: Simulation assets
    url: https://huggingface.co/datasets/inspatio/R2S2R
summary: "Under moving lights, a real PiPER put the target in the basket on 39 of 44 attempts with π₀.₅ trained on varied physics and appearance, up from 18 with layout changes alone. Both runs used 4,400 simulated demonstrations across 22 products."
summary_ko: "회전 조명 아래에서 실물 PiPER가 물체를 바구니에 넣은 횟수가 44회 중 18회에서 39회로 늘었다. π₀.₅의 학습 시연을 제품 22종, 4,400개로 맞추고 배치에 더해 물리 조건과 외관까지 바꾼 결과다."
paper_format: system
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, contribution.system, artifact.toolkit, artifact.controller, artifact.benchmark-suite, artifact.training-recipe, artifact.evaluation-protocol, transfer.real-to-sim, transfer.sim-to-real, goal.robustness, goal.generalization, release.open-code, release.training-code, release.evaluation-code, release.simulator-assets, release.demo-video, repro.environment-spec, repro.hyperparameters]
featured_tags: [transfer.real-to-sim, transfer.sim-to-real, modelname.pi0-5, system.code-as-policy, metric.real-robot-success-rate]
conditions:
  - label: "Dual-arm PiPER calibration · four ChArUco boards, 45 fitting and 15 held-out stops per arm"
    source: "§3.2, Table 1, Appendix A, Fig. 8 and Tables 6–7"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, dataquality.calibration, metric.rmse, metric.pose-error, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.reference-measurement]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement]
  - label: "Library assets · collision surface, tilted drops and grasp retention"
    source: "§3.2, Appendix B p. 23, public object catalog"
    tags: [evalenv.simulation, sim.physx, sim.mujoco, object.rigid-object, task.grasping, release.open-data, access.public-download, resourcerole.introduced]
  - label: "Privileged expert · 200 accepted trajectories per product across 22 products"
    source: "§3.3, §4.2, Eq. (2), Eq. (4), Tables 2 and 8, Appendix B"
    tags: [evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, task.pick-and-place, scenario.tabletop, object.rigid-object, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, system.task-and-motion-planning, agent.replanning, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, resourcerole.training-source, annotation.action-label, annotation.language-instruction, annotation.success-label, dataunit.trajectory, dataunit.episode, dataquality.diversity, action.joint-position, action.gripper-command, control.position-control, protocol.automated-scoring, cameraview.multi-view]
    sensors:
      - [origin.privileged, origin.simulated, granularity.per-finger, use.planner-input, stage.data-collection]
      - [modality.rgb, cameraview.head-camera, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
  - label: "π₀.₅ · Isaac Sim pick-and-place, 15 of 30 steps before inference"
    source: "§§3.4, 4.1–4.2, Table 3, Appendices C.1 and D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, mechanism.flow-matching, inference.multi-step, trainstage.fine-tuning, learning.imitation-learning, traincoverage.single-task-training, datasource.simulation-data, evalenv.simulation, sim.isaac-sim, task.pick-and-place, scenario.tabletop, armcount.bimanual, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-object, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "π₀.₅ · real PiPER, 88 standard, 44 moving-light and 40 held-out object trials"
    source: "§§3.4–3.5, 4.1–4.4, Table 3, Tables 11–14"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, mechanism.flow-matching, trainstage.fine-tuning, learning.imitation-learning, datasource.simulation-data, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, task.pick-and-place, scenario.tabletop, evalcoverage.single-task-evaluation, modality.language, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, exposure.zero-shot, unseen.unseen-object, heldfrom.fine-tuning-holdout, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "π₀.₅ · tea bottle, tissue pack, cable tie and orange, outside scored trials"
    source: "§4.3, Fig. 7"
    tags: [evalenv.real-robot, modelname.pi0-5, protocol.qualitative-demo, armcount.bimanual, task.pick-and-place, object.deformable-object, robust.visual-shift]
  - label: "INTACT · Isaac Sim pick-and-place, 16 of 32 steps before inference"
    source: "§§3.4, 4.1–4.4, Table 3, Appendices C.1 and D"
    tags: [methodrole.proposed-method, family.wam, backbone.cnn, backbone.transformer, fusion.gating, objective.forward-dynamics, inference.single-step, learning.imitation-learning, traincoverage.single-task-training, datasource.simulation-data, evalenv.simulation, sim.isaac-sim, task.pick-and-place, scenario.tabletop, armcount.bimanual, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-object, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "INTACT · real PiPER, 88 standard, 44 moving-light and 40 held-out object trials"
    source: "§§3.4–3.5, 4.4, Table 3, Tables 11–14"
    tags: [methodrole.proposed-method, family.wam, inference.single-step, learning.imitation-learning, datasource.simulation-data, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, task.pick-and-place, scenario.tabletop, evalcoverage.single-task-evaluation, cameraview.multi-view, action.joint-position, action.gripper-command, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, exposure.zero-shot, unseen.unseen-object, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Qwen4-Max · Python controller development and stress tests on the MuJoCo workcell"
    source: "§§3.4 and 4.4, Appendix C.2 pp. 26–27"
    tags: [methodrole.proposed-method, family.llm, modelname.qwen, agent.code-generation, system.code-as-policy, trainstage.training-free, action.policy-code, evalenv.simulation, sim.mujoco, protocol.automated-scoring, probe.stress-test]
  - label: "Code as Policies · simulated pick-and-place with color-aligned depth"
    source: "§3.4, §4.4, Table 3, Appendix C.2"
    tags: [methodrole.proposed-method, system.code-as-policy, trainstage.training-free, evalenv.simulation, sim.mujoco, task.pick-and-place, scenario.tabletop, armcount.bimanual, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, robust.visual-shift, unseen.unseen-object, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "Code as Policies · supervised 22-product PiPER controller, 88 standard, 44 moving-light and 40 held-out object trials"
    source: "§§3.4, 4.1 and 4.4, Table 3, Appendix C.2 p. 27"
    tags: [methodrole.proposed-method, system.code-as-policy, role.controller, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, morphology.two-finger, task.pick-and-place, scenario.tabletop, execution.closed-loop, protocol.closed-loop-rollout, exposure.in-distribution, exposure.out-of-distribution, robust.visual-shift, unseen.unseen-object, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.measured, use.policy-input]
  - label: "Separate eight-object Code as Policies study · 400 development episodes, eight stress regimes"
    source: "Appendix C.2, Table 10"
    tags: [system.code-as-policy, evalenv.simulation, sim.mujoco, armcount.bimanual, agent.failure-recovery, task.pick-and-place, object.clutter, trainstage.training-free, probe.stress-test, exposure.seen, robust.recovery-trial, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input]
  - label: "π₀.₅ · real evaluation after 1,200 synthetic demonstrations of six objects"
    source: "§4.5, Table 4 and Appendix D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, trainstage.fine-tuning, datasource.simulation-data, learning.imitation-learning, evalenv.real-robot, task.pick-and-place, armcount.bimanual, protocol.closed-loop-rollout, robust.visual-shift, unseen.unseen-object, metric.success-rate, metric.cycle-time]
  - label: "π₀.₅ · real evaluation after 180 teleoperated demonstrations of the same six objects"
    source: "§4.5, Table 4 and Appendix D"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, learning.imitation-learning, evalenv.real-robot, task.pick-and-place, armcount.bimanual, protocol.closed-loop-rollout, robust.visual-shift, unseen.unseen-object, metric.success-rate, metric.cycle-time]
  - label: "π₀.₅ · layout-only and earlier-expert variants in Isaac Sim"
    source: "§4.6, Tables 5 and 14"
    tags: [methodrole.ablation, modelname.pi0-5, trainstage.fine-tuning, evalenv.simulation, sim.isaac-sim, datasource.simulation-data, probe.controlled-ablation, task.pick-and-place, protocol.closed-loop-rollout, robust.visual-shift, unseen.unseen-object, metric.success-rate]
  - label: "π₀.₅ · layout-only and earlier-expert variants on PiPER, 88/44/40 trials each"
    source: "§4.6, Table 5, Appendix D p. 30"
    tags: [methodrole.ablation, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, datasource.simulation-data, probe.controlled-ablation, task.pick-and-place, protocol.closed-loop-rollout, robust.visual-shift, unseen.unseen-object, metric.success-rate]
  - label: "StarVLA on one RTX 4090 · BF16 eager and CUDA Graph inference at fixed noise"
    source: "Appendix C.1, Table 9"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.software-benchmark, inference.multi-step, goal.inference-acceleration, metric.latency, metric.memory-footprint, probe.controlled-ablation]
figures:
  - image: "/paper/p/2612.21930/images/fig2-pipeline.webp"
    alt:
      en: "Workcell reconstruction, simulated expert, rendering and three policy paths back to the same robot"
      ko: "작업대를 재구성하고 물리 시뮬레이션과 렌더링을 거쳐 세 policy를 같은 로봇에서 실행하는 과정"
    caption:
      en: "Follow the solid arrows from headless physics to the two learned policies. The Python controller has its own development path. The dashed loop for learning from real failures is future work."
      ko: "가운데 물리 시뮬레이션에서 두 학습 policy로 이어지는 실선을 보자. Python controller는 별도로 개발한다. 실물 실패를 학습에 반영하는 점선 경로는 후속 계획이다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.21930v1#page=5"
  - image: "/paper/p/2612.21930/images/fig7-rollouts.webp"
    alt:
      en: "Real π₀.₅ rollouts with a tea bottle, a tissue pack, a thin cable tie and an orange"
      ko: "실물 로봇에서 π₀.₅가 음료 병, 휴지 팩, 얇은 케이블 타이, 오렌지를 차례로 옮긴 사례"
    caption:
      en: "Follow the bottle from the side grasp to upright placement in row a. The inset in row c shows contact near the table. All four sequences are qualitative examples outside the scored trials."
      ko: "첫 줄에서 병의 몸통을 옆에서 잡아 바구니에 세우는 동작을 따라가 보자. 세 번째 줄의 확대 화면은 테이블 가까이에서 케이블 타이를 집는 순간이다. 네 사례는 정량 평가와 별개다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.21930v1#page=12"
  - image: "/paper/p/2612.21930/images/fig6-settings.webp"
    alt:
      en: "Two rows of simulated and physical scenes for familiar objects, environment shifts and held-out objects"
      ko: "기본 환경, 환경 변화, 신규 물체 조건을 시뮬레이션과 실물 작업대에서 비교한 장면"
    caption:
      en: "Compare the middle columns vertically. Simulation changes the surfaces as well as the lights. The real table stays in place under moving colored light, with room lights on or off."
      ko: "가운데 두 열을 위아래로 비교하면 시뮬레이션은 표면과 조명을 함께 바꾼다. 실물은 같은 작업대에 회전하는 색 조명을 비추고 실내등을 켜거나 끈다."
    locator: "Fig. 6"
    source: "https://arxiv.org/pdf/2612.21930v1#page=11"
---

## At a Glance

- **Problem.** A simulated bottle can look convincing and still slip out of a slow gripper. Even a good simulated grasp can fail on the robot if a new command arrives late.
- **Contribution.** InSpatio-R2S2R takes two learned policies and a Python controller from simulation to the same two-arm PiPER workcell. None needs a real demonstration of this basket task for the main comparison.
- **Novelty.** The system checks the physical interaction before rendering a demonstration. It records how the robot executes predicted commands, including what happens while the next prediction is in flight.
- **Evidence.** With π₀.₅ and 4,400 demonstrations, varying physics and appearance in addition to layout moved success on the real robot under rotating lights from 40.9% to 88.6%. Changing the planning expert under full randomization moved success on new objects from 47.5% to 80.0%.
- **Limitation.** This was single-object pick-and-place on one workcell. The Python controller used supervised hardware trials and had yet to meet the simulation safety threshold for a frozen release.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

A tea bottle stands upright in a basket with a rim just 95 mm high. The bottle is stable, but its center of mass could sit above the rim. Should that count as a good demonstration? A wrong answer can remove a whole class of useful placements before a policy sees a single image. The top row of [Fig. 7](https://arxiv.org/pdf/2612.21930v1#page=12) shows a real robot placing such a bottle. We can work through how the simulator handles that geometry using the rules in Appendix B. The paper does not pair this real trial with a particular simulated trajectory.

**Where the bottle appears.** Two AgileX PiPER arms face the table. An Intel RealSense D435 looks down from above, and each wrist carries another D435. Four printed ChArUco boards provide corresponding points across cameras. For each arm the authors use 45 stops to fit its base and wrist camera transforms and reserve 15 stops for evaluation. The head camera gives a reprojection error of 0.39 pixels. Median 3D errors through the left and right wrist chains are 5.85 and 6.24 mm, both above the 5 mm warning level and below the 15 mm failure threshold. A good fit in the overhead image still leaves millimeters of uncertainty at the wrist. [Fig. 8 and Table 6](https://arxiv.org/pdf/2612.21930v1#page=20) · [Table 7](https://arxiv.org/pdf/2612.21930v1#page=21)

**Where the fingers stop.** A single convex collision shape fills in the hollow of the palm and causes early contact. Splitting it into up to 64 convex pieces preserves the recess. Limiting finger speed brings full closure to 0.32 s in simulation against 0.35 s on hardware. The authors also check the product models for agreement between visible and collision surfaces, stability after a drop and retention under a test grasp. They use existing models of 22 products from their photo-based Topos library. Topos itself is proprietary. Estimated bottle mass is uncertain, so the training simulator samples 0.80 to 1.25 times the estimate. [Table 1](https://arxiv.org/pdf/2612.21930v1#page=6) · [Appendices A–B](https://arxiv.org/pdf/2612.21930v1#page=21)

**Which lift becomes training data?** The expert is a planner with access to exact object and basket poses, their shapes and simulated contact forces on each finger. It operates in Isaac Sim 6.2 with Isaac Lab 3.0. Four decisions matter for the upright bottle.

1. **Pick an arm and a route.** The nearer arm gets the first chance to plan the complete move. Unless its plan clears a high score threshold, the expert also plans for the other arm. For a tall round item, it aims near 42% of the height and approaches from the side. It checks the whole arm, wrist camera and carried object along the route, including clearance from the idle arm. If neither arm has a plan, it samples a new layout before moving.
2. **Measure again after lifting.** Once both fingers make stable contact, the expert lifts the bottle. After the lift, the expert recomputes the placement from the actual pose of the bottle between the fingers and the current pose of the basket. A slipping bottle or a displaced or tilted basket ends the attempt. The data engine allows two more execution attempts with new layouts. [§3.3](https://arxiv.org/pdf/2612.21930v1#page=8) · [Appendix B](https://arxiv.org/pdf/2612.21930v1#page=23)
3. **Check the release.** Normally the center of mass must be inside the basket. For an upright item at least 115 mm tall with a top-view aspect ratio of at least 0.85 and a bottom within 20 mm of the basket floor, the center can rise above the rim. Its horizontal projection must still be inside and its height above the floor. The other checks still apply, including at most 2 mm of protrusion past the inner walls, speed at most 0.05 m/s after settling and at most 0.5 N of net contact force on any finger. A bottle still squeezed between the jaws can fail even when it looks perfectly centered. [Eq. (4)](https://arxiv.org/pdf/2612.21930v1#page=23)
4. **Render accepted motion.** The engine replays the saved poses without advancing physics. It can now change the lighting or basket material while preserving every action and the success label. All episodes vary layout and physical parameters. For 70% the renderer also varies appearance and imaging, leaving 30% with the calibrated look. The final dataset contains 200 accepted episodes per product. Its coverage depends on which layouts the expert could solve. [Eq. (2)](https://arxiv.org/pdf/2612.21930v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.21930v1#page=9)

**What the deployed policy gets.** At 20 Hz each demonstration pairs three 640 × 480 RGB views with a 14-dimensional joint and gripper state and absolute targets of the same size. Physics runs at 200 Hz during collection, with targets interpolated to 100 Hz. The expert's finger forces and exact object poses stay in simulation. The two learned policies use the same 4,400 demonstrations in different ways. [§§3.3–3.4](https://arxiv.org/pdf/2612.21930v1#page=7) · [Appendix C.1](https://arxiv.org/pdf/2612.21930v1#page=24) · [Table 14](https://arxiv.org/pdf/2612.21930v1#page=31)

- **π₀.₅** starts from a pretrained 3.3B vision-language-action model. StarVLA fine-tunes it for six epochs on the expert's targets. The policy reads head, left wrist and right wrist images padded to 224 × 224, measured state and the instruction to put the object in the basket. Ten flow-matching steps produce a chunk of 30 absolute targets spanning 1.5 seconds. Saved 1st and 99th percentiles return the predictions to robot units.
- **INTACT** learns from scratch with about 18M parameters. A shared ResNet-18 produces eight tokens per view. Cross-view attention combines them into a 192-dimensional state. Given the previous command, the predictor estimates how that state changes in 32 steps. During training the decoder learns with both an encoded future observation and a predicted future state as goals. At run time only the prediction is available. A Transformer outputs ten coefficients per action dimension that weight fixed Gaussian curves to form 32 targets. The policy executes 16 before querying again. [Appendix C.1](https://arxiv.org/pdf/2612.21930v1#page=26)

**When the next image matters.** In closed-loop Isaac Sim evaluation, π₀.₅ executes 15 of 30 targets before reading the next observation. The simulator pauses during inference and allows 60 seconds of simulated time. On the real workcell the default π₀.₅ scheduler requests predictions in the background at 3 Hz while publishing targets at 20 Hz. It blends the overlapping parts of consecutive chunks linearly. The authors saw oscillations when switching chunks synchronously while carrying an object. With blending, those oscillations disappeared. Stateful INTACT uses a serial schedule. The paper gives no equivalent 60-second hardware cutoff. [§4.1](https://arxiv.org/pdf/2612.21930v1#page=10) · [Appendix C.3 and Table 11](https://arxiv.org/pdf/2612.21930v1#page=28)

On hardware the ROS 2 driver stops the arms if the tracking error reaches 10 degrees or a heartbeat is missed. Before motion the station checks the initial jaw opening against the 100 mm training setting and sends a test observation to estimate whether commanded speeds could exceed the driver limit. A separate RTX 4090 server test reduced steady-state latency from 115.3 to 79.0 ms with an optional CUDA Graph path. Its six fixed-input checks compare numerical outputs. They give no estimate of extra successful placements. [§3.5](https://arxiv.org/pdf/2612.21930v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.21930v1#page=25) · [Appendix C.3](https://arxiv.org/pdf/2612.21930v1#page=28)

Return to the tea bottle. The real gripper closes around the body at 2.5 seconds, carries it at 9 seconds and has released it upright in a partly filled basket by 12.5 seconds. The physical trial criterion asks only whether the target is in the basket at the end. The images show the intended outcome, but the authors exclude this demonstration from the success counts. [§§4.1 and 4.3](https://arxiv.org/pdf/2612.21930v1#page=10) · [Fig. 7a](https://arxiv.org/pdf/2612.21930v1#page=12)

{% assign rollouts = page.figures[1] %}
{% include paper-figure.html figure=rollouts lang="en" %}

**A second route to the robot.** Qwen4-Max writes and revises Python in MuJoCo. The resulting controller reads color-aligned RGB-D at run time without a language model call. The test harness checks for access to hidden simulator state and binds test results to hashes of the controller, task and simulator code. Supervised, speed-limited trials can supply physical jaw limits, command latency and depth errors at the basket wall. To freeze a controller, that exact version must pass all safety and task criteria on a separate sealed test set. The 22-product controller in Table 3 had yet to meet the required 100% safety threshold. The team ran it under supervision. The 378 successes in 400 episodes in Table 10 came from a separate eight-object development suite. [Appendix C.2](https://arxiv.org/pdf/2612.21930v1#page=26) · [Table 10](https://arxiv.org/pdf/2612.21930v1#page=27)

## Operating Conditions

The authors score one tabletop task. In-distribution (ID) trials use familiar products under standard conditions. The two out-of-distribution (OOD) tests change either the environment or the products. The table reports success per rollout. Physical counts follow the authors' [results breakdown](https://github.com/inspatio/InSpatio-R2S2R) using the rates in [Table 3](https://arxiv.org/pdf/2612.21930v1#page=11) and denominators in [Appendix D](https://arxiv.org/pdf/2612.21930v1#page=30).

| Workcell and input | Policy | ID | Environment OOD | Object OOD |
| --- | --- | --- | --- | --- |
| Real PiPER · RGB, state, language | π₀.₅ | 81/88 (92.0%) | 39/44 (88.6%) | 32/40 (80.0%) |
| Real PiPER · RGB, last command | INTACT | 71/88 (80.7%) | 19/44 (43.2%) | 20/40 (50.0%) |
| Real PiPER · RGB-D | Python | 72/88 (81.8%) | 26/44 (59.1%) | 21/40 (52.5%) |
| Isaac Sim · RGB, state, language | π₀.₅ | 96.0% | 95.0% | 67.0% |
| Isaac Sim · RGB, last command | INTACT | 91.7% | 61.0% | 45.7% |
| MuJoCo · RGB-D | Python | 75.7% | 73.0% | 51.0% |

For real ID, each of 22 products gets a normal and a hard placement on each side. Hard placements lie at the edge of reach. Under a rotating disco ball each product gets one normal and one hard trial, with room lights on for half the trials overall. For object OOD the standard lighting returns and each of 20 held-out products gets one trial per side. The orange under moving lights in Fig. 7 combines two changes and belongs to the qualitative examples. The numerical results do not measure that combination.

{% assign settings = page.figures[2] %}
{% include paper-figure.html figure=settings lang="en" %}

Isaac Sim changes textures and lights together for environment OOD. Both ID and environment OOD retain layouts the expert can solve. Object OOD takes the first layout regardless of feasibility, with ten products and 100 episodes per seed across three planned seeds. The evaluator also relaxes the collection rule, dropping the speed limit and checking wall clearance only up to the rim. The paper gives no corresponding per-condition trial totals for the MuJoCo rows of Table 3. Comparing 67.0% in simulation with 80.0% on hardware as a gain on the same objects would overlook the different object sets and scoring rules. [Tables 12–13](https://arxiv.org/pdf/2612.21930v1#page=30)

**Which change mattered for transfer?** Pretraining, model size and architecture all differ between π₀.₅ and INTACT. A closer comparison keeps π₀.₅, six epochs, 22 products and 4,400 demonstrations per run. The percentages below come from [Table 5](https://arxiv.org/pdf/2612.21930v1#page=13). I calculated the counts from the reported rates and the 88, 44 and 40 trials per row.

| Expert and training variation | Isaac Sim ID | Real ID | Real moving lights | Real new objects |
| --- | --- | --- | --- | --- |
| Refined · layout only | 94.0% | 56.8% | 40.9% | 55.0% |
| Earlier · full variation | 93.7% | 72.7% | 75.0% | 47.5% |
| Refined · full variation | 96.0% | 92.0% | 88.6% | 80.0% |

With the refined expert fixed, adding variation in physics and appearance raised simulated ID success by just 2.0 percentage points and real ID success by 35.2 points. Under moving lights that change took the robot from 18 to 39 successful placements in 44 attempts, a gain of 47.7 points. The experiment changes both physics and rendering, so the share attributable to lighting augmentation alone remains unknown.

Now hold full randomization fixed. The earlier expert used a horizontal side grasp and skipped candidate collision checks and replanning after the lift. Switching experts raised success on new objects by 32.5 points, from 19 to 32 placements out of 40. Several planning decisions changed together. The bottle example shows why measuring the grasp again could help, but the table cannot isolate its contribution. [§4.6](https://arxiv.org/pdf/2612.21930v1#page=12)

**What about real demonstrations?** For six products, π₀.₅ trained on 1,200 simulated demonstrations achieved 96.7%, 90.9% and 92.5% on the three real tests. With 180 teleoperated demonstrations the rates were 98.3%, 95.5% and 90.0%. That is one fewer success in 60 ID trials, two fewer in 44 lighting trials and one more in 40 new-object trials for simulated training. The reported 12.0 versus 19.5 seconds covers successful ID cycles only. Collection took about 45 minutes on eight RTX PRO 5000 GPUs versus four operator-hours. The unequal data volumes and different resources leave the cost of an equally effective demonstration open. [Table 4](https://arxiv.org/pdf/2612.21930v1#page=13)

## Further Analysis

For a robot that drops a bottle, saving the motion separately from the rendering makes it possible to ask whether the same grasp survives a change in appearance. [Cléo uses real rollouts to revise the simulated scene](/paper/p/2612.07934/), while the InSpatio team lists automatic replay and retraining from real failures as [future work](https://arxiv.org/pdf/2612.21930v1#page=14).

**Limitation (authors).** Contact stiffness and joint backlash remain unidentified, and the team tested only one workcell and a single pick-and-place task. [§5.1](https://arxiv.org/pdf/2612.21930v1#page=13)

**Proposed check.** Render the same accepted trajectories twice, with calibrated and randomized appearance, then compare the two π₀.₅ policies under identical moving lights and track missed grasps separately from drops after lift.

### Related Papers

- [When AOE changes a simulator and when it changes robot code](/paper/p/2612.28265/)
- [How RehearseBot tests code in a reconstructed scene](/paper/p/2612.24939/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시뮬레이션에서 병의 모습이 실제와 똑같아도 그리퍼가 늦게 닫히면 병을 놓친다. 모사 환경에서 잘 잡던 병도 실물에서 다음 명령이 늦게 오면 떨어뜨릴 수 있다.
- **기여.** InSpatio-R2S2R은 시뮬레이션에서 개발한 두 학습 policy와 Python controller를 같은 듀얼 암 PiPER 작업대에서 평가했다. 세 방식을 비교하는 본 실험에서는 바구니에 물건을 넣는 과제의 실물 시연을 쓰지 않았다.
- **Novelty.** 시연을 렌더링하기 전에 물리적으로 제대로 물체를 옮겼는지 먼저 검사한다. 다음 예측을 기다리는 동안 로봇이 어떤 명령을 실행하는지까지 기록한다.
- **검증.** π₀.₅의 학습 시연을 4,400개로 맞추고 물체 배치에 더해 물리 조건과 외관까지 바꾸자 실물에서 회전 조명 아래 success rate가 40.9%에서 88.6%로 올랐다. 같은 무작위화 조건에서 시연을 만드는 expert를 개선하자 새 물체에서는 47.5%에서 80.0%로 올랐다.
- **한계.** 작업대 한 곳에서 물체 하나를 옮기는 과제만 다뤘다. Python controller는 작업자 감독 아래 실물에서 시험했고, 배포 버전을 확정하는 데 필요한 시뮬레이션 안전 기준을 아직 충족하지 못했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

차가 든 병을 바구니에 똑바로 세워 놓았다. 바구니 테두리 높이가 95 mm라서 병이 안정적으로 서 있어도 무게중심은 테두리 위에 있을 수 있다. 이 시연은 학습에 써도 될까? 판정 규칙을 잘못 정하면 policy가 영상을 한 장이라도 보기 전에 이런 시연을 통째로 버리게 된다. [Fig. 7](https://arxiv.org/pdf/2612.21930v1#page=12) 첫 줄에 실물 로봇이 병을 세워 넣는 장면이 나온다. 이 모양의 물체를 시뮬레이션에서 다루는 과정을 부록 B의 규칙에 따라 살펴보자. 저자들은 이 실물 장면을 특정 학습 궤적과 연결해 제시하지는 않았다.

**카메라로 본 위치와 손이 닿는 위치.** AgileX PiPER 두 대가 작업대를 향한다. Intel RealSense D435 한 대가 위에서 테이블을 내려다보고 양쪽 손목에도 한 대씩 달려 있다. 테이블에 인쇄한 ChArUco 보드 네 장을 놓으면 여러 카메라가 같은 점을 어디서 관측했는지 알 수 있다. 각 팔이 멈춘 60개 자세 중 45개로 팔의 설치 위치와 손목 카메라의 상대 자세를 추정하고 나머지 15개로 오차를 잰다. 상단 카메라의 재투영 오차는 0.39픽셀이다. 팔의 기구학을 거쳐 손목 카메라 위치까지 계산한 3차원 오차의 중앙값은 왼쪽 5.85 mm, 오른쪽 6.24 mm다. 두 값 모두 경고 기준인 5 mm를 넘고 실패 기준인 15 mm보다는 작다. 상단 영상에서 보드 모서리가 잘 맞아도 손목 위치에는 여전히 수 mm의 오차가 남는다. [Fig. 8과 Table 6](https://arxiv.org/pdf/2612.21930v1#page=20) · [Table 7](https://arxiv.org/pdf/2612.21930v1#page=21)

**그리퍼가 병에 닿는 순간.** 그리퍼 손바닥에 볼록한 충돌 형상 하나를 씌우면 오목하게 파인 곳까지 채워져 실제보다 일찍 충돌로 판정한다. 저자들은 형상을 최대 64개의 볼록한 조각으로 나눠 빈 공간을 살렸다. 손가락 속도에 상한을 두자 완전히 닫히는 데 시뮬레이션에서 0.32초, 실물에서 0.35초가 걸렸다. 물체도 눈에 보이는 표면과 충돌 형상이 맞는지, 떨어뜨린 뒤 안정적으로 멈추는지, 시험 파지에서 물체가 미끄러지지 않는지 확인한다. 학습에 쓴 제품 22종은 사진으로 만든 기존 Topos 라이브러리에서 가져왔다. 제작 도구인 Topos는 비공개다. 병의 실제 질량은 알 수 없어 시연을 만들 때 추정치의 0.80~1.25배 범위에서 뽑는다. [Table 1](https://arxiv.org/pdf/2612.21930v1#page=6) · [부록 A–B](https://arxiv.org/pdf/2612.21930v1#page=21)

**어떤 시연을 학습에 남길까?** 여기서 expert는 물체와 바구니의 정확한 자세와 형상, 손가락별 접촉력을 시뮬레이터에서 직접 읽어 동작을 계획하는 프로그램이다. Isaac Sim 6.2와 Isaac Lab 3.0을 쓰며, 병을 세워 넣는 과정에서 다음 네 번의 판단이 중요하다.

1. **팔과 경로를 고른다.** 병에 가까운 팔로 집기부터 놓기까지 전 과정을 먼저 계획한다. 계획의 점수가 충분히 높지 않으면 반대쪽 팔로도 계획한 뒤 둘을 비교한다. 길고 단면이 둥근 물체가 서 있으면 높이의 약 42% 지점에 있는 몸통을 옆에서 잡는다. 경로를 따라 팔 전체와 손목 카메라, 잡은 물체가 주변이나 쉬고 있는 팔과 부딪히지 않는지도 확인한다. 어느 팔로도 끝까지 옮길 수 없으면 움직이기 전에 새 배치를 뽑는다.
2. **들어 올린 뒤 다시 잰다.** 그리퍼의 두 손가락이 모두 병에 안정적으로 닿으면 들어 올린다. 이때 expert는 두 손가락 사이에 실제로 잡힌 병의 자세와 현재 바구니의 자세를 다시 읽고 병을 내려놓을 위치와 방향을 새로 계산한다. 병이 미끄러지거나 바구니가 밀리거나 기울면 그 시도를 중단한다. 새 배치에서 최대 두 번 더 시도할 수 있다. [§3.3](https://arxiv.org/pdf/2612.21930v1#page=8) · [부록 B](https://arxiv.org/pdf/2612.21930v1#page=23)
3. **손을 놓았는지 판정한다.** 원칙적으로 무게중심은 바구니 안에 있어야 한다. 예외가 있다. 물체가 똑바로 서 있고 높이가 115 mm 이상이며 위에서 본 종횡비가 0.85 이상이고 밑면과 바구니 바닥의 거리가 20 mm 이내라면 무게중심이 테두리보다 높아도 된다. 무게중심을 수직으로 내린 점이 바구니 안에 있고 무게중심 자체가 바닥보다 높으면 된다. 다른 기준은 그대로 적용한다. 물체가 안쪽 벽 너머로 튀어나온 거리가 2 mm 이내여야 하고, 잠시 기다린 뒤 속도가 0.05 m/s 이하여야 하며, 네 손가락 중 어느 하나에도 0.5 N을 넘는 순접촉력이 남아 있으면 안 된다. 병이 화면 한가운데 잘 놓인 것처럼 보여도 손가락으로 꽉 누르고 있다면 탈락할 수 있다. [식 (4)](https://arxiv.org/pdf/2612.21930v1#page=23)
4. **통과한 동작을 렌더링한다.** 저장한 자세를 프레임별로 불러오면서 물리 시뮬레이션은 더 진행하지 않는다. 조명이나 바구니 재질을 바꿔도 동작과 성공 label은 그대로 남는다. 모든 episode에서 배치와 물리 조건을 바꾸고 그중 70%는 외관과 카메라 영상 특성도 바꾼다. 나머지 30%는 보정한 작업대의 외관을 유지한다. 최종 데이터는 제품당 200개다. 처음에 넓은 영역에서 배치를 뽑았어도 expert가 풀 수 있었던 배치만 학습에 들어간다. [식 (2)](https://arxiv.org/pdf/2612.21930v1#page=5) · [Table 2](https://arxiv.org/pdf/2612.21930v1#page=9)

**실물 policy가 받는 정보.** 각 시연에는 640 × 480 RGB 영상 세 장, 관절과 그리퍼 상태 14차원, 같은 차원의 절대 위치 목표값이 20 Hz로 기록된다. 수집 중 물리 시뮬레이션은 200 Hz로 진행하고 목표값은 100 Hz로 보간한다. Expert가 읽은 손가락 접촉력과 물체의 정확한 자세는 실물 policy에 제공하지 않는다. 두 학습 policy는 같은 시연 4,400개를 서로 다른 방식으로 쓴다. [§§3.3–3.4](https://arxiv.org/pdf/2612.21930v1#page=7) · [부록 C.1](https://arxiv.org/pdf/2612.21930v1#page=24) · [Table 14](https://arxiv.org/pdf/2612.21930v1#page=31)

- **π₀.₅**는 33억 개 파라미터를 가진 사전학습 vision-language-action model에서 시작한다. StarVLA로 expert가 낸 목표값을 따라가도록 6 epoch 동안 fine-tuning한다. 상단, 왼쪽 손목, 오른쪽 손목 순서로 224 × 224에 맞춰 패딩한 영상과 측정한 상태, 물체를 바구니에 넣으라는 지시를 입력한다. Flow matching으로 10단계를 거쳐 1.5초 분량의 절대 위치 목표값 30개를 한 번에 예측한다. 저장해 둔 1·99백분위수를 써서 예측을 로봇의 실제 단위로 되돌린다.
- **INTACT**는 약 1,800만 개 파라미터를 처음부터 학습한다. 세 카메라가 공유하는 ResNet-18이 영상마다 토큰 여덟 개를 만들고, cross-view attention으로 이들을 192차원 상태에 담는다. Predictor는 직전 명령을 받아 32스텝 뒤까지 상태가 얼마나 변할지 추정한다. 학습할 때 decoder는 실제 미래 영상을 인코딩한 상태와 예측한 미래 상태를 모두 목표로 쓴다. 실행 시에는 예측값만 쓸 수 있다. Transformer가 각 action 차원마다 계수 열 개를 출력하면 이 계수로 고정된 Gaussian 곡선의 가중합을 구해 목표값 32개를 만든다. 앞의 16개를 실행한 뒤 다시 예측한다. [부록 C.1](https://arxiv.org/pdf/2612.21930v1#page=26)

**다음 영상은 언제 읽을까?** Isaac Sim의 closed-loop 평가에서 π₀.₅는 목표값 30개 중 15개를 실행한 뒤 다음 관측을 읽는다. Inference 중에는 시뮬레이션 시계가 멈추며 episode당 제한 시간은 시뮬레이션 기준 60초다. 실물 π₀.₅의 기본 설정은 20 Hz로 목표값을 보내는 동안 백그라운드에서 초당 세 번 새 예측을 요청한다. 이전 action chunk와 새 chunk가 겹치는 구간에서는 두 예측값의 비중을 선형으로 바꾼다. 저자들은 물체를 옮기는 중에 동기식으로 chunk를 교체할 때 보이던 진동이 이렇게 하자 사라졌다고 보고한다. 직전 명령을 기억하는 INTACT는 순차 실행한다. 실물에도 60초 제한을 뒀다는 설명은 없다. [§4.1](https://arxiv.org/pdf/2612.21930v1#page=10) · [부록 C.3과 Table 11](https://arxiv.org/pdf/2612.21930v1#page=28)

실물에서 관절 추종 오차가 10도에 이르거나 통신 상태를 알리는 주기 신호가 끊기면 ROS 2 드라이버가 팔을 멈춘다. 동작을 시작하기 전에는 그리퍼를 벌린 폭이 학습 때의 100 mm와 맞는지 확인하고 시험용 관측을 전송해 명령 속도가 드라이버의 상한을 넘을지 점검한다. 별도 RTX 4090 서버 시험에서 CUDA Graph 옵션을 켜면 정상 상태의 지연이 115.3 ms에서 79.0 ms로 줄었다. 입력을 고정한 여섯 가지 검사에서는 출력 수치의 일치 여부를 비교했다. 이 결과만으로 병을 옮기는 데 몇 번 더 성공할지는 알 수 없다. [§3.5](https://arxiv.org/pdf/2612.21930v1#page=10) · [Table 9](https://arxiv.org/pdf/2612.21930v1#page=25) · [부록 C.3](https://arxiv.org/pdf/2612.21930v1#page=28)

다시 차가 든 병을 보자. 접근을 시작한 지 2.5초에 실물 그리퍼가 병의 몸통을 잡는다. 9초에는 병을 들어 옮기고 있고 12.5초에는 다른 물건이 들어 있는 바구니에 병을 세워 놓고 손을 뗀 상태다. 실물에서는 시도가 끝났을 때 목표물이 바구니 안에 있는지만 판정한다. 사진은 그 결과를 보여 주지만 저자들은 이 시연을 성공 횟수 집계에서 제외했다. [§4.1과 §4.3](https://arxiv.org/pdf/2612.21930v1#page=10) · [Fig. 7a](https://arxiv.org/pdf/2612.21930v1#page=12)

{% assign rollouts = page.figures[1] %}
{% include paper-figure.html figure=rollouts lang="ko" %}

**코드로 제어하는 경로.** Qwen4-Max가 MuJoCo에서 Python 코드를 짜고 수정한다. 실행할 때는 완성한 controller가 색 영상에 정렬된 RGB-D를 읽으며 언어 모델을 호출하지 않는다. 평가 도구는 코드가 시뮬레이터 내부의 정답 상태를 읽으려 하는지 검사하고 controller, 과제, 시뮬레이터 코드의 해시와 결과를 함께 기록한다. 작업자가 감독하는 저속 시험에서 실제 그리퍼의 가동 범위와 명령 지연, 바구니 벽 부근의 깊이 오차를 측정해 모사 환경을 보정할 수 있다. Table 3의 22종용 controller도 감독 아래 시험했다. 이 버전은 아직 배포 버전 확정에 필요한 안전 기준 100%를 충족하지 못했다. 버전을 확정하려면 그 코드 그대로 별도 봉인한 평가 세트의 모든 안전 기준과 과제 성공 기준을 통과해야 한다. Table 10의 400회 중 378회 성공은 별도 8종으로 개발 중에 쓴 시뮬레이션에서 얻은 수치다. [부록 C.2](https://arxiv.org/pdf/2612.21930v1#page=26) · [Table 10](https://arxiv.org/pdf/2612.21930v1#page=27)

## 실행 조건과 결과

저자들이 설계한 테이블 위 물체 옮기기 한 과제를 평가한다. 기본 조건인 ID에서는 익숙한 제품과 표준 환경을 쓴다. 학습 분포를 벗어나는 OOD 평가는 환경을 바꾸는 경우와 제품을 바꾸는 경우로 나눈다. 아래 표에서 한 번의 rollout이 한 번의 시도다. 실물 성공 횟수는 저자들이 [Table 3](https://arxiv.org/pdf/2612.21930v1#page=11)의 비율과 [부록 D](https://arxiv.org/pdf/2612.21930v1#page=30)의 시행 횟수로 계산한 [공개 결과](https://github.com/inspatio/InSpatio-R2S2R)를 따랐다.

| 환경과 입력 | Policy | 기본 ID | 환경 OOD | 물체 OOD |
| --- | --- | --- | --- | --- |
| 실물 PiPER · RGB, 상태, 언어 | π₀.₅ | 81/88 (92.0%) | 39/44 (88.6%) | 32/40 (80.0%) |
| 실물 PiPER · RGB, 직전 명령 | INTACT | 71/88 (80.7%) | 19/44 (43.2%) | 20/40 (50.0%) |
| 실물 PiPER · RGB-D | Python | 72/88 (81.8%) | 26/44 (59.1%) | 21/40 (52.5%) |
| Isaac Sim · RGB, 상태, 언어 | π₀.₅ | 96.0% | 95.0% | 67.0% |
| Isaac Sim · RGB, 직전 명령 | INTACT | 91.7% | 61.0% | 45.7% |
| MuJoCo · RGB-D | Python | 75.7% | 73.0% | 51.0% |

실물 기본 조건에서는 제품 22종을 왼쪽과 오른쪽 각각 보통 위치와 어려운 위치에 한 번씩 놓는다. 어려운 위치는 팔이 닿는 범위의 가장자리다. 회전하는 미러볼로 색 조명을 비추는 조건에서는 제품마다 보통 위치 한 번, 어려운 위치 한 번을 시험하고 전체 시도의 절반은 실내등을 켜고 절반은 끈다. 물체 OOD에서는 원래 조명으로 돌아와 학습에 쓰지 않은 물체 20종을 좌우 한 번씩 시험한다. Fig. 7의 오렌지는 새 물체와 회전 조명이 겹친 정성 사례다. 정량 평가에서는 두 조건을 동시에 바꾸지 않았다.

{% assign settings = page.figures[2] %}
{% include paper-figure.html figure=settings lang="ko" %}

Isaac Sim의 환경 OOD는 표면 무늬와 조명을 함께 바꾼다. 기본 조건과 환경 OOD에서는 expert가 풀 수 있는 배치만 남긴다. 물체 OOD에서는 풀 수 있는지와 관계없이 첫 배치를 쓰며, 계획상 seed 세 개에 각각 제품 10종으로 100회씩 시험한다. 평가 때는 시연 수집 기준도 완화해 속도 제한을 없애고 벽을 넘는지 테두리 높이까지만 확인한다. Table 3의 MuJoCo 결과에는 조건별 시행 횟수가 따로 나오지 않는다. π₀.₅의 시뮬레이션 67.0%와 실물 80.0%를 같은 물체에서 얻은 향상으로 읽으면 제품 구성과 채점 규칙이 다르다는 점을 놓치게 된다. [Tables 12–13](https://arxiv.org/pdf/2612.21930v1#page=30)

**무엇을 바꿨을 때 실물 성능이 올랐을까?** π₀.₅와 INTACT는 사전학습 여부, 모델 크기, 구조가 모두 다르다. 원인을 좁히려면 π₀.₅와 학습량 6 epoch, 제품 22종, 시연 4,400개를 고정한 [Table 5](https://arxiv.org/pdf/2612.21930v1#page=13)가 유용하다. 아래의 실물 성공 횟수는 필자가 각 행의 비율과 조건별 시행 횟수 88회, 44회, 40회로 계산했다.

| Expert와 시연 생성 조건 | Isaac Sim 기본 | 실물 기본 | 실물 회전 조명 | 실물 새 물체 |
| --- | --- | --- | --- | --- |
| 개선 버전 · 배치만 변경 | 94.0% | 56.8% | 40.9% | 55.0% |
| 초기 버전 · 전체 무작위화 | 93.7% | 72.7% | 75.0% | 47.5% |
| 개선 버전 · 전체 무작위화 | 96.0% | 92.0% | 88.6% | 80.0% |

개선한 expert를 고정하고 물리 조건과 외관까지 바꾸자 기본 조건의 success rate가 시뮬레이션에서는 2.0%p, 실물에서는 35.2%p 올랐다. 실물 회전 조명에서는 44회 중 18회 성공하던 로봇이 39회 성공해 47.7%p 올랐다. 물리 조건과 렌더링을 한꺼번에 바꿨으므로 조명 증강만으로 얼마를 얻었는지는 알 수 없다.

이번에는 전체 무작위화를 고정하고 expert를 바꿔 보자. 초기 버전은 옆에서 수평으로 접근해 물체를 집었고, 후보별 충돌 검사와 들어 올린 뒤의 재계획은 생략했다. 개선 버전으로 바꾸자 새 물체를 바구니에 넣은 횟수는 40회 중 19회에서 32회로 늘어 32.5%p 올랐다. 병을 든 뒤 자세를 다시 재는 이유는 앞의 사례로 이해할 수 있다. 다만 여러 계획 규칙을 함께 바꿨기에 재계획만의 효과는 이 비교로 구분하기 어렵다. [§4.6](https://arxiv.org/pdf/2612.21930v1#page=12)

**실물 시연을 쓰면 어떨까?** 제품 6종으로 범위를 좁힌 별도 비교에서 시뮬레이션 시연 1,200개로 학습한 π₀.₅는 실물 세 조건에서 각각 96.7%, 90.9%, 92.5%를 기록했다. 원격 조작 시연 180개를 쓰면 98.3%, 95.5%, 90.0%다. 시뮬레이션 시연을 쓴 쪽이 기본 60회 중 한 번, 조명 변화 44회 중 두 번 덜 성공했고 새 물체 40회 중 한 번 더 성공했다. 동작 한 주기에 걸린 12.0초와 19.5초는 실물 기본 조건에서 성공한 시도만 평균한 값이다. 시연 수집에는 각각 RTX PRO 5000 여덟 대로 약 45분, 작업자 기준 약 4시간이 들었다. 시연 수와 자원이 달라 같은 성능을 내는 데 필요한 시연당 비용은 이 결과로 정하기 어렵다. [Table 4](https://arxiv.org/pdf/2612.21930v1#page=13)

## 추가 분석

병을 떨어뜨린 원인을 찾으려면 동작과 렌더링을 따로 저장한 뒤, 화면에 보이는 모습만 달라져도 같은 방식으로 병을 잡을 수 있는지 확인해 볼 만하다. [Cléo가 실물 실행 기록으로 시뮬레이션 장면을 수정한 사례](/paper/p/2612.07934/)와 비교해 보면, InSpatio 팀은 실물 실패를 자동으로 재현해 다시 학습하는 과정을 [후속 과제](https://arxiv.org/pdf/2612.21930v1#page=14)로 남겼다.

**한계(저자).** 접촉 강성과 관절의 기계적 유격은 식별하지 못했고, 작업대 한 곳에서 물체 하나를 옮기는 과제만 시험했다. [§5.1](https://arxiv.org/pdf/2612.21930v1#page=13)

**확인 제안.** 검사를 통과한 동일한 궤적을 보정한 외관과 무작위 외관으로 각각 렌더링해 π₀.₅ 두 개를 학습한 뒤, 같은 회전 조명 아래에서 처음부터 병을 잡지 못한 횟수와 들어 올린 뒤 떨어뜨린 횟수를 나눠 비교하자.

### 관련 논문

- [AOE가 시뮬레이터와 로봇 코드 중 수정 대상을 결정하는 기준](/paper/p/2612.28265/)
- [RehearseBot이 재구성한 장면에서 코드를 점검하는 방식](/paper/p/2612.24939/)
