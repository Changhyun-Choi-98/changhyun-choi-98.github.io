---
layout: paper-brief
nav_exclude: true
section: paper
title: "Native-RUA: Learning to Use Robots Beyond Action Policies"
description: "What does Native-RUA need to remember after a grasp? LIBERO-Long success fell from 93% to 66% without replanning and to 32% when Python variables were cleared."
paper_id: "arxiv:2612.28879"
permalink: /paper/p/2612.28879/
comment_id: "paper-2612.28879"
date: '2026-12-18'
published_on: '2026-12-17'
language: en
comments: true
authors: ["Zidong Wang", "Bolun Wang", "Zile Wang", "Runjia Qian", "Guanjie Chen", "Fan Xie", "Xiaoyang Tang", "Yaokun Li", "Yuhan Zhou", "Xingyu Lai", "Zeyu Lu", "Xiangyuan Xue", "Fan Wu", "Yunyi Li", "Zexiang Liu", "Fei Kang", "Mengyin An", "Yaohui Wang", "Wanli Ouyang", "Yang Liu", "Yangguang Li"]
affiliations: ["Riemann Dynamics", "CUHK", "SJTU", "THU", "NTU"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: "https://arxiv.org/abs/2612.28879v1"
aliases: ["NativeRUA", "Native-RUA-9B", "NativeRUA-9B-Libero"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.28879v1
  - label: Code and robot interface
    url: https://github.com/WZDTHU/NativeRUA
  - label: Checkpoints and training data
    url: https://huggingface.co/collections/Good-Fellow/nativerua
summary: "Native-RUA keeps a hidden target’s coordinates in Python while checking fresh camera views for objects the robot moved. On the simulated LIBERO-Long ablation split, success was 93% with both mechanisms, 66% without replanning after grasp closure and 32% when variables were cleared between turns."
summary_ko: "Native-RUA는 팔에 가린 목표점의 좌표를 Python 변수에 남기고, 로봇이 움직인 물체의 위치는 새 영상에서 다시 확인한다. 시뮬레이션 LIBERO-Long의 ablation에서 전체 시스템의 성공률은 93%였지만, 그리퍼를 닫은 뒤 재계획을 막으면 66%, 매 턴 변수를 지우면 32%로 낮아졌다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.3d-perception, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, system.rua, system.code-as-policy, agent.code-generation, agent.subgoal-planning, agent.episodic-memory, agent.replanning, agent.failure-recovery, agent.self-verification, goal.generalization, goal.precision]
featured_tags: [system.rua, agent.episodic-memory, execution.event-triggered-control, learning.online-rl, bench.libero]
conditions:
  - label: "Qwen3.5-9B · shared continual pre-training followed by separate projector and language model updates"
    source: "§§3.3–3.4 and 4.1, Eqs. 3–4, Table 9 and Appendices E–F"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.full-fine-tuning, backbone.transformer, mechanism.autoregression, trainstage.pretraining, trainstage.co-training, trainstage.fine-tuning, trainstage.post-training, traincoverage.multi-task-training, learning.supervised-learning, learning.imitation-learning, objective.next-token-prediction, learning.online-rl, datasource.robot-demonstrations, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, action.policy-code, modality.language, repro.hyperparameters]
  - label: "Frozen vision encoder · 16 by 16 patches grouped by a trainable spatial merger"
    source: "Appendix A.4, Tables 9–10"
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, backbone.transformer, modality.rgb, stage.training-and-inference]
  - label: "Native-RUA · bimanual RoboDojo, 42 tasks across three evaluation seeds"
    source: "§§3.1–3.2 and 4.2.1, Tables 2, 7, 9 and 11"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, cameraview.multi-view, evalcoverage.multi-task-evaluation, modality.language, execution.closed-loop, execution.event-triggered-control, action.policy-code, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, frame.object-frame, protocol.closed-loop-rollout, protocol.automated-scoring, scenario.long-horizon, task.insertion, task.grasping, object.tight-tolerance, statistics.multiple-seeds, statistics.standard-deviation, exposure.held-out, unseen.unseen-layout, inference.deterministic, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboDojo · Era0 on the full protocol"
    source: "Table 2, All 5-Dim column"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "RoboDojo · Logic-S0.5 on the full protocol"
    source: "Table 2, All 5-Dim and Memory columns"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, statistics.multiple-seeds, metric.success-rate, metric.task-score]
  - label: "Native-RUA · RoboTwin 2.0 clean training and unseen randomized scenes"
    source: "§4.2.2, Tables 3, 7 and 9, Appendix A.2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, cameraview.multi-view, modality.language, scenario.tabletop, object.clutter, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, exposure.held-out, exposure.zero-shot, unseen.unseen-object, unseen.unseen-instruction, robust.visual-shift, inference.deterministic, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboTwin 2.0 · RGB π0.5 trained on clean scenes"
    source: "Table 3, clean and randomized columns"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, modality.rgb, metric.success-rate]
  - label: "RoboTwin 2.0 · online support-plane calibration versus a fixed height, ten seeds"
    source: "Appendix B.3, Table 14"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, probe.controlled-ablation, exposure.held-out, modality.rgb, metric.success-rate]
  - label: "Native-RUA · standard LIBERO and held-out LIBERO-PRO and Plus"
    source: "§§3.1–3.2 and 4.2.3, Tables 4, 7, 9–10 and 12, Appendix A.2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armcount.single-arm, armmodel.franka-panda, cameraview.multi-view, modality.language, action.policy-code, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, frame.object-frame, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, scenario.multi-stage, scenario.long-horizon, evalcoverage.multi-task-evaluation, inference.stochastic, exposure.out-of-distribution, unseen.unseen-layout, unseen.unseen-pose, unseen.unseen-instruction, robust.sensor-noise, robust.visual-shift, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO series · published π0.5 results"
    source: "Tables 4 and 12"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armcount.single-arm, armmodel.franka-panda, metric.success-rate]
  - label: "LIBERO family · clear variables or remove prompt projection at inference"
    source: "§4.4, Fig. 7, Table 13 and Appendix B.2"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armcount.single-arm, armmodel.franka-panda, probe.controlled-ablation, stage.inference-only, object.occlusion, protocol.closed-loop-rollout, scenario.multi-stage, metric.success-rate]
  - label: "LIBERO family · freeze re-observation after gripper closure"
    source: "§4.4, Fig. 7, Table 13"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armcount.single-arm, armmodel.franka-panda, probe.controlled-ablation, execution.open-loop, stage.inference-only, scenario.multi-stage, metric.success-rate]
  - label: "LIBERO family · coordinate representation, recovery masking, numeric loss and GRPO controls"
    source: "§4.4, Figs. 6 and 8b, Tables 5–6 and 13"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armcount.single-arm, probe.controlled-ablation, learning.supervised-learning, learning.online-rl, robust.recovery-trial, metric.success-rate]
  - label: "LIBERO · single-stream RTX 5090, uncached BF16 baseline"
    source: "Fig. 3 and §4.2.4, Appendix B.2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero, sim.mujoco, armcount.single-arm, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.throughput]
  - label: "LIBERO · prefix caching with draft decoding, FP8 and mixed FP4/FP8"
    source: "Fig. 3 and §4.2.4, Appendix B.2"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, sim.mujoco, armcount.single-arm, goal.inference-acceleration, acceleration.caching, acceleration.speculative-decoding, acceleration.quantization, statistics.multiple-seeds, metric.success-rate, metric.latency, metric.throughput, metric.memory-footprint]
  - label: "Tianji Marvin M6 · supervised training on recorded trajectories and online RL in a digital twin"
    source: "Appendix A.5, PDF pp. 32–33"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, trainstage.post-training, traincoverage.multi-task-training, datasource.real-world-data, datasource.simulation-data, sim.isaac-sim, learning.supervised-learning, learning.online-rl, dataunit.trajectory, alignment.time-synchronized]
  - label: "Tianji Marvin M6 · checkerboard calibration on held-out poses"
    source: "Appendix A.5, PDF p. 32"
    tags: [evalenv.real-robot, armcount.bimanual, dataquality.calibration, metric.rmse]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, use.reference-measurement]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.reference-measurement]
  - label: "Tianji Marvin M6 · Cover Blocks, Cat Drawing, Cap Pen and Tic-Tac-Toe"
    source: "§4.3, Fig. 4 and Appendix A.5"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, scenario.multi-stage, task.pick-and-place, task.grasping, task.tool-use, task.assembly, task.insertion, object.occlusion, object.partial-observability, cameraview.multi-view, modality.language, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.event-triggered-control, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, cameraview.external-camera, cameraview.head-camera, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Native-RUA · benchmark checkpoints, curated trajectories, runtime and training scripts"
    source: "Paper title page, official WZDTHU/NativeRUA repository and Good-Fellow/NativeRUA collection"
    tags: [release.open-code, release.open-weights, release.open-data, release.training-code, release.evaluation-code, access.public-download]
figures:
  - image: /paper/p/2612.28879/images/native-rua-execution-training.webp
    alt:
      en: "A vision-language model locates a red block in two RGB views, writes a conditional lift and gets the gripper result. Three stages of training appear below."
      ko: "Vision-language model이 두 RGB 영상에서 빨간 블록을 찾고 파지 여부에 따라 들어 올리는 코드를 쓴다. 아래에는 세 단계의 학습 과정이 보인다."
    caption:
      en: "Follow the return arrow in panel a. The next decision has access to the executed cell and the actual grasp result. Panel b shows which trajectories reach supervised fine-tuning."
      ko: "패널 a의 되돌아가는 화살표를 따라가면 다음 판단에 쓰이는 코드와 실제 파지 결과가 보인다. 패널 b는 어떤 궤적이 supervised fine-tuning에 들어가는지 보여준다."
    locator: "Fig. 2 · PDF p. 7"
    source: "https://arxiv.org/pdf/2612.28879v1#page=7"
  - image: /paper/p/2612.28879/images/native-rua-cover-blocks.jpg
    alt:
      en: "Eight overhead views show three colored blocks disappearing under cups and reappearing in a different order."
      ko: "상부 카메라로 본 여덟 장면에서 세 색 블록이 컵 아래 가려졌다가 덮을 때와 다른 순서로 드러난다."
    caption:
      en: "Read the two rows from left to right. At the start of the second row all colors are hidden. Yellow appears at the right, green at the left and blue in the middle."
      ko: "각 행을 왼쪽부터 읽는다. 둘째 행 첫 장면에는 색이 하나도 보이지 않는다. 오른쪽 노란색, 왼쪽 초록색, 가운데 파란색 순으로 드러난다."
    locator: "Fig. 4b · PDF p. 17"
    source: "https://arxiv.org/pdf/2612.28879v1#page=17"
  - image: /paper/p/2612.28879/images/native-rua-runtime-ablation.png
    alt:
      en: "Bars show LIBERO-Long and three-benchmark success across four runtime settings. Lines compare the same variants across four LIBERO suites."
      ko: "네 가지 실행 조건에서 LIBERO-Long과 세 벤치마크 평균 성공률을 막대로, LIBERO 네 세부 과제군의 성공률을 선으로 표시했다."
    caption:
      en: "Compare the blue bars in panel a with the red line for peak prompt size. Clearing variables leaves the peak near 20k tokens. In panel b the largest gap opens on Long."
      ko: "패널 a에서 파란 막대와 최대 입력 길이를 나타낸 빨간 선을 함께 보자. 변수를 지워도 최대 길이는 약 2만 토큰이다. 패널 b에서는 Long에서 격차가 가장 크다."
    locator: "Fig. 7 · PDF p. 19"
    source: "https://arxiv.org/pdf/2612.28879v1#page=19"
  - image: /paper/p/2612.28879/images/native-rua-speed-success.png
    alt:
      en: "Stacked bars separate simulated motion and inference time. Two lines show decoding speed and success rate for four serving settings."
      ko: "누적 막대는 시뮬레이션 동작과 추론에 쓴 시간이고 두 선은 네 가지 실행 설정의 디코딩 속도와 성공률이다."
    caption:
      en: "The left panel times 345 common successes. On the right, the blue line measures throughput on 174 requests and the red line measures success over 1,200 trials."
      ko: "왼쪽 시간은 공통으로 성공한 345건에서 측정했다. 오른쪽 파란 선은 요청 174건의 처리량, 빨간 선은 전체 1,200회 시도의 성공률이다."
    locator: "Fig. 3 · PDF p. 15"
    source: "https://arxiv.org/pdf/2612.28879v1#page=15"
---

## At a Glance

- **Problem.** After a grasp, the arm can hide the destination while the object in the gripper has already moved. Acting on the most recent image alone loses the destination. Reusing every old coordinate sends the gripper back to an empty spot.
- **Contribution.** Native-RUA trains a 9B vision-language model to write Python for a whole subgoal, check how it went and decide what to measure again.
- **Novelty.** The model finds matching pixels and chooses offsets for the gripper. Calibrated camera geometry supplies the 3D reference points. A Python process keeps their values while the runtime marks earlier observations as potentially stale.
- **Evidence.** On a held-out LIBERO-Long simulation split, the same checkpoint scored 93% with the full runtime, 66% when re-observation stopped after grasp closure and 32% when Python variables were cleared between turns.
- **Limitation.** The authors specialize the model for each benchmark. Four physical demonstrations on a calibrated dual-arm robot show what it can execute, with no repeated-trial success rate.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### Which cup hides the yellow block?

In **Cover Blocks**, three blocks lie in a row, green on the left, blue in the middle and yellow on the right. The robot has to cover them from left to right, then uncover yellow, green and blue in that order. Stop at the fifth frame below. Three identical cup bottoms face the camera. A perfect detector could locate all three cups and still have no visual evidence from this frame about which one hides yellow. [§4.3b](https://arxiv.org/pdf/2612.28879v1#page=16)

{% assign blocks = page.figures[1] %}{% include paper-figure.html figure=blocks lang="en" %}

The robot is a Tianji Marvin M6 with two seven-joint arms and parallel grippers. A fixed overhead RealSense D435 and a D405 on each wrist supply RGB with depth disabled. The model also gets the instruction, arm poses, gripper state and a small set of general robot commands. It can inspect a crop, compute a point in the robot base frame, check reachability, move an arm or close a gripper. The authors supply no dedicated command for covering a block. [Appendix A.5](https://arxiv.org/pdf/2612.28879v1#page=32) · [§3.1](https://arxiv.org/pdf/2612.28879v1#page=7)

### From a pair of pixels to a guarded lift

Figure 2 uses a simpler stacking example to show the commands behind a grasp. The paper gives this schematic and the observed cup sequence separately. The following steps explain the interface available to the robot in both cases.

1. **Find a point.** The model reads the grid over the head image and locates a corresponding point in the left wrist image. A zoomed crop keeps its original pixel labels. For a narrow target, code can refine the center and orientation by measuring how foreground pixels spread around that initial point. The camera intrinsics convert each pixel into a ray. Forward kinematics updates the wrist camera pose as the arm moves, so both rays can be expressed in one base frame. [§3.2](https://arxiv.org/pdf/2612.28879v1#page=8) · [Appendix D.1](https://arxiv.org/pdf/2612.28879v1#page=38)
2. **Check the geometry.** The geometry routine finds the 3D point that minimizes the sum of squared distances to the rays. At least one pair must span 1° or more, the point must lie in front of every camera, and projecting it back must land within three pixels of every selected point. Failure returns a diagnostic, giving the model a reason to inspect the crop or obtain a clearer wrist view. With just one view, intersecting the ray with a known support plane works for a point on that plane. A cup bottom above the table calls for a different height. [Appendix D.2, Eqs. 6–8](https://arxiv.org/pdf/2612.28879v1#page=38)
3. **Move relative to the point.** The accepted position is an anchor, a measured reference for the next motion. Each waypoint adds a three-component offset in metres to this position. A lateral offset can rotate with the object’s yaw. If the measured target shifts 2 cm to the right, keeping those offsets moves the approach, grasp and lift targets 2 cm to the right together. This example assumes the same physical point was recognized and remains reachable. [Eq. 2](https://arxiv.org/pdf/2612.28879v1#page=9)
4. **Check before lifting.** A single Python cell can approach, close the gripper and lift only if the returned `holding` flag is true. An empty grasp skips the lift. An unexpected contact stall or slip interrupts the rest of the cell. The controller returns a structured record called a receipt with the reached pose, tracking errors, gripper width, holding status and remaining steps. Fresh RGB and arm state accompany it. The model can then correct the grasp, continue to placement or finish. A cell lasts as long as its movements require within the episode limits. [Fig. 2a](https://arxiv.org/pdf/2612.28879v1#page=7) · [Appendix C.2](https://arxiv.org/pdf/2612.28879v1#page=37)

### What survives a turn?

The runtime keeps three kinds of state. First, an isolated Python process lives for one episode. Later cells can read earlier variables at full floating-point precision, including a destination the arm now hides. Second, the episode log stamps measurements with the physical state at capture. A motion or gripper command that advances that state marks earlier perceptual records stale. The variables still exist. For a moved cup, the model can use new images to measure its current position and overwrite the old value. The stale flag alone cannot say where the cup landed. [Appendix C.1–C.3](https://arxiv.org/pdf/2612.28879v1#page=36)

Third, the runtime selects what the model sees within a 32,768-token input budget. It pins initial task views, removes duplicate images, keeps recent images and condenses older turns into a list of calls and outcomes. It omits earlier reasoning. The archive remains available for queries. In simulation, reading a view and generating code consume no physics steps. Motion calls advance the simulator, and the loop ends on task completion, a termination call or an exhausted budget. Most episodes take two to ten turns. [§3.1](https://arxiv.org/pdf/2612.28879v1#page=7) · [Appendix C.3](https://arxiv.org/pdf/2612.28879v1#page=37)

Back at the three cups, the program has kept the association between each cup and the block it covered. The remembered color tells the robot which cup to lift first, while the current image tells it where to reach. In this layout the right cup reveals yellow, the left reveals green and the middle reveals blue. The robot puts the cups back mouth down and returns both arms to their ready poses. The authors report one continuous ten-turn run with 612 synchronized groups of camera frames. Their acceptance check includes the uncovering order and collision-free execution. [§4.3b](https://arxiv.org/pdf/2612.28879v1#page=16) · [Appendix A.5](https://arxiv.org/pdf/2612.28879v1#page=32)

The lifetime of that memory matters. In [SEEK’s Deposit Coin example](/paper/p/2611.33915/), a fixed model carries a revised grasp check and its supporting observations into another attempt but clears the old object coordinates. Native-RUA’s Python variables connect decisions inside a single attempt. Training gives the model practice deciding when to refresh them.

### Learning from a grasp that failed

The authors freeze the vision transformer in Qwen3.5-9B and train the visual projector and language backbone. On LIBERO, two 256 × 256 RGB views produce 64 visual tokens each after the projector merges adjacent groups of four patches. One shared epoch of continual pre-training combines robot code with 127,000 visual question-answer examples. The subsequent supervised fine-tuning (SFT) pools contain 1,620 episodes for RoboDojo, 10,203 for RoboTwin and 6,410 for LIBERO. They combine demonstrations converted into replay-tested cells with teacher rollouts. [§§3.3–3.4](https://arxiv.org/pdf/2612.28879v1#page=10) · [Tables 9–10](https://arxiv.org/pdf/2612.28879v1#page=31)

Suppose a gripper closes on air, the next cell checks a wrist view and a corrected grasp succeeds. In an accepted recovery trajectory, the failed cell and its receipt stay visible to the next turn. The failed turn gets zero supervision weight. The correction receives the usual cross-entropy loss, teaching the model what to do when that particular observation appears. Code errors such as an undefined name are pruned. On LIBERO the loss weights code by 1, reasoning by 0.60 and an additional digit loss by 0.25. For a target digit of 5, probability on 9 contributes four times as much as equal probability on 4 to this last term. Cross-entropy still teaches where the decimal point belongs. [Table 8](https://arxiv.org/pdf/2612.28879v1#page=30) · [Appendix E, Eqs. 10–14](https://arxiv.org/pdf/2612.28879v1#page=39)

Online reinforcement learning then compares groups of attempts from the same initial state and instruction. For LIBERO, each group has eight attempts. Groups with both successes and failures provide a signal by subtracting the group mean from each binary reward. The update protects early inspection turns from negative credit for a later failure and skips negative gradients on procedurally perturbed LIBERO rollouts. Short, successful runs that pass the execution checks join the next SFT pass. LIBERO goes through 14 rounds. [Table 9](https://arxiv.org/pdf/2612.28879v1#page=31) · [Appendix F](https://arxiv.org/pdf/2612.28879v1#page=40)

For the physical demonstrations, the authors collected both simulated and real trajectories and trained a separate M6 checkpoint. They used an Isaac Sim replica of the workcell for online RL on tasks with an automatic evaluator. The head and right wrist cameras were calibrated against a checkerboard. The left wrist used its nominal mounting transform. [Appendix A.5](https://arxiv.org/pdf/2612.28879v1#page=32)

## Evidence

### Replanning and keeping variables solve different problems

The cleanest comparison changes the runtime under the same trained LIBERO checkpoint. The authors used 64 A800 GPUs and a sampling temperature of 1.0. Each variant had 996 scored simulations, comprising 400 standard LIBERO starts, 316 PRO trials and 280 Plus trials. The Long column covers the long-horizon subset of the 400 standard starts. The mean turns and maximum prompt size use all 1,066 logged runs, including 70 extra Environment trials excluded from PRO scoring. [§4.4](https://arxiv.org/pdf/2612.28879v1#page=18) · [Appendix B.2](https://arxiv.org/pdf/2612.28879v1#page=33)

| Runtime change | Long success | Mean of three benchmarks | Mean turns | Peak prompt |
| --- | --- | --- | --- | --- |
| Full runtime | 93.0% | 83.9% | 4.6 | 20.0k |
| Freeze re-observation after closure | 66.0% | 77.7% | 5.0 | 19.8k |
| Clear variables between cells | 32.0% | 56.6% | 6.1 | 20.1k |
| Disable context projection | 70.0% | 77.5% | 5.9 | 32.8k |

{% assign runtime = page.figures[2] %}{% include paper-figure.html figure=runtime lang="en" %}

Freezing re-observation left success at or above 91% on the single-stage suites but cost 27 percentage points on Long. Clearing variables cost 61 points on Long even though the peak prompt stayed close to the full model’s 20,000 tokens. The authors counted 900 failed variable lookups across the runs. A fresh view can reveal a missed grasp yet still leave a container hidden behind the arm. That explains why the two interventions can hurt different steps. The lookup count also matters for interpretation. Clearing every variable breaks references in generated code, so the entire drop cannot be attributed to lost spatial information alone. [Fig. 7](https://arxiv.org/pdf/2612.28879v1#page=19) · [Table 13](https://arxiv.org/pdf/2612.28879v1#page=35)

Removing prompt selection cost 23 points on Long despite only 1.1% overflow. The authors suspect interference from earlier views. The training controls also separate two effects. Masking failed turns on the same recovery corpus raised Long from 67% to 72%. Removing the digit loss changed standard LIBERO only from 86.0% to 85.3% but lowered Plus from 74.6% to 68.9%. Both comparisons concern SFT checkpoints. [Tables 5–6](https://arxiv.org/pdf/2612.28879v1#page=19)

### How far do the results transfer?

| Environment and observations | Evaluation | Reported success |
| --- | --- | --- |
| RoboDojo in Isaac Sim, two ARX X5 arms, three 640 × 480 RGB views | 42 tasks × 50 layouts × 3 seeds, five dimensions weighted equally | Native-RUA 51.3%, Era0 38.6%, Logic-S0.5 42.4%. On Memory, Logic-S0.5 led 67.0% to 56.6%. [Table 2](https://arxiv.org/pdf/2612.28879v1#page=12) |
| RoboTwin 2.0 in SAPIEN, two Aloha arms, three 320 × 240 RGB views | Clean training, 50 tasks, 100 seeds per condition per task. Of 10,000 starts, 4,886 clean and 4,865 randomized were valid. | Clean and randomized scores were 70.8% and 55.6% for Native-RUA, 70.7% and 46.0% for π0.5. The randomized gap was 9.6 points. [Table 3](https://arxiv.org/pdf/2612.28879v1#page=13) · [Appendix A.2](https://arxiv.org/pdf/2612.28879v1#page=28) |
| LIBERO in MuJoCo, one Franka Panda, two 256 × 256 RGB views | 2,000 standard, 7,900 PRO and 10,030 Plus episodes | Native-RUA 95.8%, 74.2%, 83.3%, versus published π0.5 results of 96.9%, 53.3%, 85.7%. The three-benchmark means were 84.4% and 78.6%. [Table 4](https://arxiv.org/pdf/2612.28879v1#page=14) |
| Physical Marvin M6, three calibrated RGB views | Cover Blocks, Cat Drawing, Cap Pen and Tic-Tac-Toe | Four qualitative demonstrations. No baseline or trial denominator for estimating reliability. [Fig. 4](https://arxiv.org/pdf/2612.28879v1#page=17) |

RoboTwin excludes 249 scene initialization failures and counts model errors and timeouts as failures. On a separate ten-seed subset, estimating the support plane online raised randomized success from 48.3% to 60.3% with fixed weights. That subset explains why table height matters. The larger test above gives the main result. [Table 14](https://arxiv.org/pdf/2612.28879v1#page=36)

The standard LIBERO score includes all 50 initial states per task. States 10–45 supplied demonstrations and 46–49 supported validation. Only states 0–9 were strictly held out, scoring 95.3% in the authors’ separate check. On PRO, changing the goal or swapping placements produced 65.7% and 65.4% success for Native-RUA against 0.8% and 20.8% for π0.5. Native-RUA had practiced procedural variations of standard assets during exploration. The official PRO and Plus scenes stayed out of training. [Appendix A.2](https://arxiv.org/pdf/2612.28879v1#page=29) · [Table 12](https://arxiv.org/pdf/2612.28879v1#page=34)

### How long did a successful episode take?

With one request at a time on an RTX 5090 and simulation on another device, uncached BF16 took 4.96 seconds per model call. Prefix caching and speculative decoding reduced this to 1.43 seconds. A draft model proposes several tokens and the main model verifies them together. Fused kernels with mixed FP4/FP8 weights brought the call down to 0.75 seconds. The throughput comparison used 174 requests. [§4.2.4](https://arxiv.org/pdf/2612.28879v1#page=16)

{% assign speed = page.figures[3] %}{% include paper-figure.html figure=speed lang="en" %}

The authors timed 345 episodes that every configuration solved and measured success over 1,200 trials across three seeds. On those common successes, elapsed time fell from 29.5 to 12.9 seconds as model time fell from 19.9 to 3.1 seconds. Simulated motion still took about ten seconds. Across all three passes over the 400 held-out starts, success went from 94.6% to 92.8%, a drop of 1.8 points. The reported 2.3× speedup leaves the time spent on failures and retries unknown. [Fig. 3](https://arxiv.org/pdf/2612.28879v1#page=15) · [Appendix B.2](https://arxiv.org/pdf/2612.28879v1#page=34)

## Further Analysis

A useful design choice for occluded manipulation is to store the identity of a target separately from the last observation of its pose. That lets the agent remember which cup matters while checking where it is now.

**Limitation (authors).** The simulator pauses during reasoning, and the authors identify fast-moving targets and deformable objects as open problems for this approach. [§3.1](https://arxiv.org/pdf/2612.28879v1#page=8) · [§6](https://arxiv.org/pdf/2612.28879v1#page=20)

**Proposed check.** Repeat the [Fig. 3](https://arxiv.org/pdf/2612.28879v1#page=15) comparison on matched starts with a shared time limit, including failed runs and retries, and report how often each configuration finishes before the deadline.

### Related Papers

- [How DrillMem chooses between summaries, keyframes and video](/paper/p/2612.06747/)
- [How WorldMemory reconstructs earlier observations to remember hidden objects](/paper/p/2612.18403/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체를 집으면 팔이 목적지를 가릴 수 있고, 손에 든 물체는 이미 원래 자리에서 벗어나 있다. 최신 영상만 보면 목적지를 놓치고, 예전 좌표를 모두 재사용하면 빈 곳으로 손을 뻗게 된다.
- **기여.** Native-RUA는 9B vision-language model이 한 번에 하나의 subgoal을 수행할 Python 코드를 쓰고, 실행 결과를 확인한 뒤 무엇을 다시 측정할지 정하도록 훈련한다.
- **Novelty.** 모델이 여러 영상에서 같은 지점을 찾아 그리퍼의 이동량을 정하면, 보정된 카메라의 기하 관계로 기준점의 3D 좌표를 계산한다. Python에는 수치를 남기고 이전 관측 기록에는 다시 확인해야 한다는 표시를 붙인다.
- **검증.** 같은 checkpoint를 사용한 LIBERO-Long 시뮬레이션에서 전체 시스템의 성공률은 93%였다. 그리퍼를 닫은 뒤 재관측을 막으면 66%, 턴이 바뀔 때마다 Python 변수를 지우면 32%였다.
- **한계.** 저자들은 벤치마크마다 별도로 모델을 학습했다. 보정된 실물 양팔 로봇에서 네 과제를 시연했으며 반복 실험의 성공률은 제시하지 않았다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 노란 블록은 어느 컵 아래에 있을까?

**Cover Blocks**의 첫 장면에는 왼쪽부터 초록색, 파란색, 노란색 블록이 놓여 있다. 로봇은 왼쪽부터 차례로 컵을 씌운 뒤 노란색, 초록색, 파란색 순으로 다시 열어야 한다. 아래 그림의 다섯 번째 장면에서 멈춰 보자. 똑같은 컵 세 개가 바닥을 위로 향한 채 놓여 있다. 컵 세 개의 위치를 모두 정확히 검출하더라도 이 장면에 노란색이 어디 있는지 알려 주는 시각적 단서는 없다. [§4.3b](https://arxiv.org/pdf/2612.28879v1#page=16)

{% assign blocks = page.figures[1] %}{% include paper-figure.html figure=blocks lang="ko" %}

실물 로봇은 양쪽에 각각 관절 7개와 parallel gripper가 달린 Tianji Marvin M6다. 상부에 고정한 RealSense D435 한 대와 양쪽 손목에 단 D405 두 대에서 depth를 끄고 RGB만 읽는다. 모델은 지시문과 팔의 자세, 그리퍼 상태, 사용할 수 있는 기본 명령 목록도 받는다. 영상을 확대해 살펴보고 로봇 베이스 좌표계에서 위치를 구하거나, 팔이 닿는지 확인하고 그리퍼를 닫는 명령을 쓸 수 있다. 블록에 컵을 씌우는 전용 명령은 제공하지 않는다. [부록 A.5](https://arxiv.org/pdf/2612.28879v1#page=32) · [§3.1](https://arxiv.org/pdf/2612.28879v1#page=7)

### 두 영상에서 점을 찾고 파지를 확인하기까지

논문은 Fig. 2의 블록 쌓기 예시로 한 번의 파지에 쓰는 코드를 설명한다. 컵을 옮긴 실제 장면은 별도로 제시한다. 두 사례에서 로봇이 공통으로 쓸 수 있는 명령을 따라가 보자.

1. **같은 지점을 찾는다.** 모델이 상부 영상의 좌표 격자를 읽고 왼쪽 손목 영상에서도 같은 지점을 찾는다. 일부만 확대해도 격자의 숫자는 원본 영상 기준이다. 좁은 목표를 정밀하게 잡아야 할 때는 모델이 고른 점 주변에서 물체에 해당하는 픽셀의 분포를 구해 중심과 방향을 보정할 수 있다. 카메라 내부 파라미터로 각 픽셀을 지나는 시선을 구한다. 팔이 움직이면 forward kinematics로 손목 카메라의 자세도 갱신하므로 두 시선을 같은 베이스 좌표계에서 나타낼 수 있다. [§3.2](https://arxiv.org/pdf/2612.28879v1#page=8) · [부록 D.1](https://arxiv.org/pdf/2612.28879v1#page=38)
2. **기하 관계가 맞는지 검사한다.** 각 시선까지 거리의 제곱합이 최소인 3D 점을 구한다. 적어도 한 쌍의 시선이 이루는 각도가 1° 이상이고, 후보점이 모든 카메라 앞에 있어야 한다. 각 영상에 다시 투영했을 때 처음 찍은 점과의 오차도 모두 3픽셀 이하여야 한다. 조건을 통과하지 못하면 진단 정보가 돌아온다. 모델은 영상 일부를 다시 보거나 가림이 적은 손목 시점을 확보할 수 있다. 시점이 하나뿐이어도 목표가 높이를 아는 평면 위에 있으면 시선과 평면의 교점을 쓸 수 있다. 테이블보다 높은 컵 바닥에 이 방법을 쓰려면 그 높이를 따로 고려해야 한다. [부록 D.2, 식 6–8](https://arxiv.org/pdf/2612.28879v1#page=38)
3. **측정한 점을 기준으로 움직인다.** 검사에 통과한 위치를 다음 동작의 기준점인 anchor로 삼는다. 여기에 미터 단위의 3차원 offset을 더해 각 waypoint를 구한다. 옆으로 접근해야 한다면 물체의 yaw에 맞춰 offset도 회전시킬 수 있다. 예를 들어 측정한 대상이 오른쪽으로 2cm 옮겨졌다면, 같은 offset을 써도 접근·파지·들어 올리기 지점이 모두 오른쪽으로 2cm씩 옮겨진다. 같은 물리적 지점을 정확히 찾고 팔이 닿는 범위에 있을 때 성립하는 예다. [식 2](https://arxiv.org/pdf/2612.28879v1#page=9)
4. **잡힌 것을 확인한 뒤 들어 올린다.** 한 Python 셀 안에서 접근하고 그리퍼를 닫은 뒤 반환된 `holding` 값이 참일 때만 들어 올린다. 헛손질했다면 들어 올리는 부분을 건너뛴다. 예상치 못한 접촉으로 팔이 멎거나 물체가 미끄러지면 셀의 나머지 실행을 중단한다. 제어기는 도달한 자세, 추종 오차, 그리퍼가 벌어진 폭, 파지 여부와 남은 스텝을 담은 실행 기록인 receipt를 돌려준다. 새 RGB 영상과 팔 상태도 함께 전달된다. 모델은 이를 보고 파지를 고치거나, 물체를 내려놓는 단계로 넘어가거나, 작업을 종료할 수 있다. 한 셀을 실행하는 시간은 주어진 예산 안에서 각 동작이 끝나는 시점에 따라 달라진다. [Fig. 2a](https://arxiv.org/pdf/2612.28879v1#page=7) · [부록 C.2](https://arxiv.org/pdf/2612.28879v1#page=37)

### 다음 턴에 남는 정보

실행 중에 관리하는 정보는 세 가지다. 첫째, 한 에피소드 동안 격리된 Python 프로세스를 유지한다. 다음 셀은 팔에 가려진 목적지 좌표처럼 앞서 계산한 변수의 값을 원래의 부동소수점 정밀도로 읽는다. 둘째, 관측 기록에는 측정 당시의 물리 상태를 버전으로 표시한다. 팔이나 그리퍼 명령으로 상태가 바뀌면 이전 버전의 관측 기록에 재확인 표시가 붙는다. 이때도 변수 자체는 남는다. 옮긴 컵은 모델이 새 영상에서 현재 위치를 측정해 이전 좌표를 갱신할 수 있다. 재확인 표시만으로는 컵이 어디에 놓였는지 알 수 없기 때문이다. [부록 C.1–C.3](https://arxiv.org/pdf/2612.28879v1#page=36)

셋째, 실행기는 입력 한도인 32,768토큰 안에서 모델에 보여 줄 기록을 고른다. 첫 지시와 함께 받은 영상은 고정하고 중복된 장면을 덜어낸다. 최근 영상은 그대로 두되 오래된 턴은 호출과 결과 목록으로 줄이고 이전 추론 문장은 제외한다. 원래의 기록은 필요할 때 다시 조회할 수 있다. 시뮬레이션에서는 영상을 읽거나 코드를 생성하는 동안 물리 시간이 멈추고 동작을 호출하면 진행된다. 과제를 마치거나 모델이 종료를 호출하거나 예산이 소진되면 반복이 끝난다. 보통 한 에피소드에 2–10턴이 걸린다. [§3.1](https://arxiv.org/pdf/2612.28879v1#page=7) · [부록 C.3](https://arxiv.org/pdf/2612.28879v1#page=37)

컵 세 개가 놓인 장면으로 돌아가면 프로그램에는 각 컵이 어느 색 블록을 덮었는지가 남아 있다. 기억해 둔 색과 컵의 대응 관계로 먼저 들어야 할 컵을 고르고, 지금 보이는 컵의 위치로 손을 어디까지 뻗을지 정한다. 이 시연에서는 오른쪽 컵을 들어 노란색, 왼쪽 컵을 들어 초록색, 가운데 컵을 들어 파란색을 드러냈다. 컵 입구가 아래를 향하게 돌려놓고 두 팔이 대기 자세로 돌아왔다. 저자가 보고한 한 차례의 연속 실행은 10턴이었고, 세 카메라에서 동기화한 영상 612묶음을 기록했다. 색을 드러낸 순서와 충돌 없이 동작을 마쳤는지가 궤적을 채택하는 조건에 포함됐다. [§4.3b](https://arxiv.org/pdf/2612.28879v1#page=16) · [부록 A.5](https://arxiv.org/pdf/2612.28879v1#page=32)

기억을 언제까지 유지하는지도 중요하다. [SEEK의 Deposit Coin 사례](/paper/p/2611.33915/)에서는 가중치를 고정한 모델이 파지 판정 절차를 수정하고 그 근거가 된 관측과 함께 다음 시도로 넘기되 이전 물체 좌표는 비운다. Native-RUA의 Python 변수는 한 시도 안에서 여러 판단을 이어 준다. 모델은 어떤 상황에서 좌표를 갱신해야 하는지 학습한다.

### 실패한 파지에서 무엇을 학습하는가?

Qwen3.5-9B에서 vision transformer를 동결하고 visual projector와 language backbone을 학습한다. LIBERO 입력은 256 × 256 RGB 영상 두 장이다. projector가 인접한 패치 네 개씩을 묶으면 영상 한 장당 visual token 64개가 된다. 공통으로 진행하는 한 epoch의 continual pre-training에서는 로봇 코드와 시각 질의응답 12만 7천 건을 함께 쓴다. 이어지는 supervised fine-tuning(SFT)에는 RoboDojo 1,620개, RoboTwin 10,203개, LIBERO 6,410개 에피소드를 쓴다. 시범 동작을 코드로 변환해 다시 실행해 본 자료와 teacher 모델이 직접 실행한 궤적을 모았다. [§§3.3–3.4](https://arxiv.org/pdf/2612.28879v1#page=10) · [Tables 9–10](https://arxiv.org/pdf/2612.28879v1#page=31)

그리퍼가 빈 채로 닫힌 다음 손목 영상을 확인하고 위치를 고쳐 다시 잡는 데 성공했다고 해 보자. 복구 사례로 채택된 궤적에서는 실패한 셀과 receipt를 다음 턴의 입력에 남긴다. 실패한 턴은 학습 가중치를 0으로 두고, 잘못된 동작을 바로잡은 턴에는 평소대로 cross-entropy loss를 적용한다. 이러면 모델은 헛손질한 결과를 봤을 때 어떤 코드를 써야 하는지 배운다. 정의되지 않은 변수 이름을 쓰는 등 코드 자체에 오류가 있으면 걸러낸다. LIBERO에서는 코드에 1, 추론에 0.60, 숫자 한 자리씩 계산하는 추가 loss에 0.25의 가중치를 둔다. 정답이 5라면 9에 준 확률은 같은 크기의 확률을 4에 줬을 때보다 이 추가 loss에 네 배 크게 반영된다. 소수점의 위치는 여전히 cross-entropy로 배운다. [Table 8](https://arxiv.org/pdf/2612.28879v1#page=30) · [부록 E, 식 10–14](https://arxiv.org/pdf/2612.28879v1#page=39)

이후 online RL에서는 같은 초기 상태와 지시에서 출발한 시도들을 묶어서 비교한다. LIBERO는 여덟 번씩 실행한다. 성공과 실패가 함께 나온 묶음만 남긴 뒤, 각 시도의 보상(성공 1, 실패 0)에서 묶음의 평균 보상을 빼서 학습 신호를 만든다. 뒤늦게 실패하더라도 초반의 관측 단계에는 음의 신호를 주지 않고, 절차적으로 변형한 LIBERO 환경에서 얻은 궤적은 음의 gradient를 생략한다. 짧게 성공하고 실행 검사도 통과한 궤적은 다음 SFT에 합친다. LIBERO에서는 이 과정을 14라운드 진행했다. [Table 9](https://arxiv.org/pdf/2612.28879v1#page=31) · [부록 F](https://arxiv.org/pdf/2612.28879v1#page=40)

실물 시연용으로는 시뮬레이션과 실제 로봇 양쪽에서 궤적을 모아 M6 전용 checkpoint를 학습했다. 자동으로 채점할 수 있는 과제는 Isaac Sim에 재현한 작업 공간에서 online RL을 진행했다. 상부와 오른쪽 손목 카메라는 체커보드로 보정했고, 왼쪽 손목 카메라에는 설계상 장착 위치와 방향을 적용했다. [부록 A.5](https://arxiv.org/pdf/2612.28879v1#page=32)

## 검증 결과

### 재계획과 변수 보존은 어느 단계에서 필요한가?

가장 직접적인 비교는 학습을 마친 LIBERO checkpoint를 고정하고 실행 조건만 바꾼 실험이다. 저자들은 A800 64장, sampling temperature 1.0에서 각 조건을 평가했다. 채점한 시뮬레이션은 표준 LIBERO 400회, PRO 316회, Plus 280회로 총 996회다. Long 열은 표준 400회 중 여러 단계에 걸친 장기 과제만 따로 집계한 것이다. 평균 턴 수와 최대 입력 길이에는 PRO 점수 계산에서 제외한 Environment 70회도 포함해 총 1,066회 실행 기록을 썼다. [§4.4](https://arxiv.org/pdf/2612.28879v1#page=18) · [부록 B.2](https://arxiv.org/pdf/2612.28879v1#page=33)

| 실행 조건 | Long 성공률 | 세 벤치마크 평균 | 평균 턴 수 | 최대 입력 토큰 |
| --- | --- | --- | --- | --- |
| 전체 시스템 | 93.0% | 83.9% | 4.6 | 20.0k |
| 그리퍼를 닫은 뒤 재관측 중단 | 66.0% | 77.7% | 5.0 | 19.8k |
| 셀 사이에 변수 삭제 | 32.0% | 56.6% | 6.1 | 20.1k |
| 모델에 보낼 기록을 선별하는 과정 제거 | 70.0% | 77.5% | 5.9 | 32.8k |

{% assign runtime = page.figures[2] %}{% include paper-figure.html figure=runtime lang="ko" %}

재관측을 막아도 단일 단계 과제의 성공률은 91% 이상이었지만 Long에서는 27%p 하락했다. 변수를 지우면 최대 입력 길이가 전체 시스템과 비슷한 약 2만 토큰인데도 Long 성공률이 61%p 떨어졌다. 저자들은 변수를 찾지 못한 오류를 전체 실행에서 900건 집계했다. 새 영상을 받으면 파지 실패를 확인할 수 있어도 팔 뒤에 가려진 그릇의 위치까지 보인다는 보장은 없다. 이처럼 재관측과 변수 보존은 서로 다른 단계에서 도움이 된다. 다만 변수를 모두 지우면 생성된 코드가 참조하던 이름도 사라진다. 하락 폭 전체를 공간 정보를 잃은 효과로 해석하기는 어렵다. [Fig. 7](https://arxiv.org/pdf/2612.28879v1#page=19) · [Table 13](https://arxiv.org/pdf/2612.28879v1#page=35)

입력 기록을 선별하지 않으면 길이 한도를 넘긴 비율은 1.1%에 그쳤는데도 Long에서 23%p 낮아졌다. 저자들은 예전 영상이 새 관측을 해석하는 데 방해가 됐을 가능성을 제시한다. 학습 조건을 바꾼 비교도 있다. 같은 복구 데이터에서 실패한 턴의 loss를 가리면 Long 성공률이 67%에서 72%로 올랐다. 숫자 loss를 빼면 표준 LIBERO는 86.0%에서 85.3%로 소폭 낮아졌고, Plus는 74.6%에서 68.9%로 떨어졌다. 이 두 비교는 모두 SFT 단계의 결과다. [Tables 5–6](https://arxiv.org/pdf/2612.28879v1#page=19)

### 어떤 환경까지 일반화했나?

| 환경과 관측 | 평가 조건 | 보고된 성공률 |
| --- | --- | --- |
| Isaac Sim의 RoboDojo, ARX X5 두 팔, 640 × 480 RGB 세 시점 | 42개 과제 × 장면 50개 × seed 3개, 다섯 평가 축에 같은 가중치 | Native-RUA 51.3%, Era0 38.6%, Logic-S0.5 42.4%. Memory에서는 Logic-S0.5가 67.0%로 Native-RUA의 56.6%보다 높았다. [Table 2](https://arxiv.org/pdf/2612.28879v1#page=12) |
| SAPIEN의 RoboTwin 2.0, Aloha 양팔, 320 × 240 RGB 세 시점 | Clean에서 학습한 뒤 50개 과제에서 조건별로 seed 100개씩 평가했다. 10,000회 중 유효한 시도는 Clean 4,886회, Randomized 4,865회다. | Clean과 Randomized에서 Native-RUA는 70.8%, 55.6%였고 π0.5는 70.7%, 46.0%였다. Randomized에서 차이는 9.6%p다. [Table 3](https://arxiv.org/pdf/2612.28879v1#page=13) · [부록 A.2](https://arxiv.org/pdf/2612.28879v1#page=28) |
| MuJoCo의 LIBERO, Franka Panda 한 팔, 256 × 256 RGB 두 시점 | 표준 2,000회, PRO 7,900회, Plus 10,030회 | 차례로 Native-RUA는 95.8%, 74.2%, 83.3%였고 논문이 인용한 π0.5는 96.9%, 53.3%, 85.7%였다. 세 벤치마크 평균은 각각 84.4%와 78.6%다. [Table 4](https://arxiv.org/pdf/2612.28879v1#page=14) |
| 실물 Marvin M6, 보정된 RGB 세 시점 | Cover Blocks, Cat Drawing, Cap Pen, Tic-Tac-Toe | 정성 시연 네 가지다. 신뢰도를 추정할 반복 횟수와 baseline은 보고하지 않았다. [Fig. 4](https://arxiv.org/pdf/2612.28879v1#page=17) |

RoboTwin은 시뮬레이터가 장면을 초기화하지 못한 249회를 제외하고, 모델 오류와 시간 초과는 실패로 집계했다. 별도로 seed 10개를 쓴 실험에서는 가중치를 그대로 두고 물체를 받치는 평면의 높이를 실행 중에 추정하자 Randomized 성공률이 48.3%에서 60.3%로 올랐다. 이 실험은 테이블 높이 추정의 역할을 보여준다. 전체 평가 결과는 위 표의 100개 seed 실험에서 확인할 수 있다. [Table 14](https://arxiv.org/pdf/2612.28879v1#page=36)

표준 LIBERO 점수에는 과제당 50개 초기 상태가 모두 들어간다. 10–45번은 시범 데이터 변환에, 46–49번은 검증에 썼다. 두 과정에서 모두 떼어 둔 0–9번만 따로 평가했을 때는 95.3%였다. PRO에서 목표를 바꾸거나 물체의 자리를 맞바꾸면 Native-RUA는 각각 65.7%, 65.4%, π0.5는 0.8%, 20.8%에 성공했다. Native-RUA는 탐색 단계에서 표준 환경의 물체와 장면을 직접 변형해 연습했다. 공식 PRO와 Plus의 평가 장면은 학습에서 제외했다. [부록 A.2](https://arxiv.org/pdf/2612.28879v1#page=29) · [Table 12](https://arxiv.org/pdf/2612.28879v1#page=34)

### 에피소드 하나를 끝내는 데 얼마나 걸렸나?

RTX 5090 한 장에서 요청을 한 번에 하나씩 처리하고 시뮬레이션은 다른 장치에서 실행했다. 캐시를 쓰지 않은 BF16은 모델을 한 번 부를 때 4.96초가 걸렸다. prefix caching과 speculative decoding을 적용하면 1.43초로 줄었다. 이때 작은 draft 모델이 토큰 여러 개를 먼저 제안하고 본 모델이 한꺼번에 검증한다. 여기에 연산을 합친 커널과 FP4/FP8 혼합 가중치를 쓰면 호출당 0.75초가 걸렸다. 디코딩 처리량은 요청 174건으로 비교했다. [§4.2.4](https://arxiv.org/pdf/2612.28879v1#page=16)

{% assign speed = page.figures[3] %}{% include paper-figure.html figure=speed lang="ko" %}

저자들은 모든 설정에서 공통으로 성공한 에피소드 345건의 시간을 재고, 세 개의 seed에서 실행한 전체 1,200회의 성공률을 계산했다. 공통 성공 사례에서는 모델 추론이 19.9초에서 3.1초로 줄면서 전체 시간도 29.5초에서 12.9초로 짧아졌다. 시뮬레이션 속 로봇이 움직이는 데는 여전히 약 10초가 들었다. 따로 떼어 둔 초기 상태 400개를 세 차례 실행한 전체 성공률은 94.6%에서 92.8%로 1.8%p 낮아졌다. 논문이 보고한 2.3배 가속만으로는 실패와 재시도에 들인 시간까지 알 수 없다. [Fig. 3](https://arxiv.org/pdf/2612.28879v1#page=15) · [부록 B.2](https://arxiv.org/pdf/2612.28879v1#page=34)

## 추가 분석

가림이 생기는 조작에서는 어떤 물체를 다룰지 알려 주는 정보와 그 물체의 자세를 마지막으로 관측한 기록을 나누어 저장할 만하다. 그래야 어느 컵을 들어야 하는지 기억하면서 현재 위치는 다시 확인할 수 있다.

**한계(저자).** 시뮬레이션에서는 추론 중에 물리 시간이 멈추고, 저자들은 빠르게 움직이는 대상과 모양이 변하는 물체를 다루는 일을 미해결 문제로 꼽는다. [§3.1](https://arxiv.org/pdf/2612.28879v1#page=8) · [§6](https://arxiv.org/pdf/2612.28879v1#page=20)

**확인 제안.** [Fig. 3](https://arxiv.org/pdf/2612.28879v1#page=15)의 조건마다 같은 초기 상태와 제한 시간을 주고 실패와 재시도에 쓴 시간까지 포함해, 기한 안에 과제를 마친 비율을 비교해 볼 수 있다.

### 관련 논문

- [DrillMem이 사건 요약과 핵심 프레임, 동영상 중에서 고르는 방식](/paper/p/2612.06747/)
- [WorldMemory가 이전 관측을 복원해 가려진 물체의 위치를 기억하는 방식](/paper/p/2612.18403/)
