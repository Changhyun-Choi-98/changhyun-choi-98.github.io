---
layout: paper-brief
nav_exclude: true
section: paper
title: "RoLT: Robot Learning with Text"
description: "How does RoLT turn two text keyframes into eight robot commands? On LIBERO, sparse targets raised success from 95.6% to 99.1% with the same visual input."
paper_id: "arxiv:2612.30082"
permalink: /paper/p/2612.30082/
comment_id: "paper-2612.30082"
date: 2026-12-22
published_on: 2026-12-18
language: en
comments: true
authors: ["Zhipeng Cai", "Shugao Ma", "Xitong Yang", "Beibei Liu", "Sizhe An", "Robert Wang", "Jakob Julian Engel"]
affiliations: ["Meta"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.30082v1"
aliases: ["RoLT", "Robot Learning with Text", "Ramer-Douglas-Peucker", "RDP keyframes", "sparse actions", "plan-while-execute", "Qwen3.5-4B", "Qwen3.5-0.8B", "DFlash", "RoboCasa-GR1", "ALOHA-AgileX"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.30082v1"
  - label: "Training and evaluation code"
    url: "https://github.com/facebookresearch/RoLT"
summary: "RoLT writes a few keyframes in plain text and lets a controller fill in the motion. With the same two observation times on LIBERO, this cut the output from 148 to 31 tokens per chunk and raised success from 95.6% to 99.1%."
summary_ko: "RoLT는 몇 개의 keyframe만 텍스트로 예측하고 그 사이의 동작은 controller가 채운다. LIBERO에서 두 시점의 영상을 그대로 쓰고 예측 대상을 이렇게 바꾸자 chunk당 출력은 148 token에서 31 token으로 줄고 success rate는 95.6%에서 99.1%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.method, artifact.policy, artifact.training-recipe, system.end-to-end-policy, goal.success-improvement, goal.inference-acceleration, goal.control-responsiveness, release.open-code, release.training-code, release.evaluation-code, repro.evaluation-script, repro.hyperparameters]
featured_tags: [family.vlm, objective.next-token-prediction, execution.action-chunking, execution.asynchronous-inference, bench.libero]
conditions:
  - label: "RoLT · separate Qwen3.5-4B supervised runs · two visual time steps and Ramer–Douglas–Peucker keyframes"
    source: "§§3–4, Fig. 2, Tables 1–2, PDF pp. 3–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, learning.supervised-learning, learning.imitation-learning, learning.behavior-cloning, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, annotation.action-label, annotation.language-instruction, modality.language, execution.action-chunking]
  - label: "LIBERO · Panda · 8-step end-effector plans with and without overlap · four suites"
    source: "§§3.1–4.1, Figs. 2–4, Table 3, PDF pp. 4–7. RoLT d1e69f5, libero/evaluator.py and plan_codec.py, requirements/libero.txt. LIBERO env_wrapper.py"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, evalenv.simulation, sim.mujoco, envframework.robosuite, bench.libero, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, morphology.two-finger, modality.language, cameraview.multi-view, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, control.operational-space-control, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.pick-and-place, scenario.tabletop, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboTwin 2.0 · ALOHA-AgileX · clean and randomized scenes · 50-step joint plans"
    source: "§4, Table 4, Figs. 4 and 7, PDF pp. 5–9. RoLT d1e69f5, robots/embodiments.py, robots/policy.py and scripts/eval_robotwin.py"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, eef.parallel-gripper, morphology.two-finger, modality.language, cameraview.multi-view, action.joint-position, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, scenario.tabletop, task.pick-and-place, task.handover, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboCasa-GR1 · Fourier GR-1 tabletop · plan-after-execute and plan-while-execute"
    source: "§4, Figs. 4 and 7, Tables 4 and 6, PDF pp. 5–11. Embodiment and camera from RoLT d1e69f5, robots/embodiments.py"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, evalenv.simulation, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, modality.language, action.joint-position, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, task.pick-and-place, scenario.tabletop, metric.success-rate, metric.policy-frequency]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "RoboCasa-GR1 · released evaluator only · 16 rows of 29 targets, seven committed rows and nine new rows"
    source: "RoLT d1e69f5, rolt/robots/embodiments.py, rolt/robots/policy.py, scripts/eval.sh and scripts/eval_gr1.py"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, execution.action-chunking, execution.asynchronous-inference, execution.closed-loop, repro.environment-spec]
    sensors:
      - [modality.proprioception, origin.simulated, use.controller-feedback, stage.inference-only]
  - label: "LIBERO · Plan-while-execute · vLLM, streaming and DFlash on one H100"
    source: "§3.2, Fig. 3, Fig. 4 and Fig. 9, PDF pp. 5, 6 and 11. RoLT scripts/serve_libero.py"
    tags: [methodrole.proposed-method, family.vlm, bench.libero, evalenv.simulation, execution.action-chunking, execution.asynchronous-inference, acceleration.speculative-decoding, metric.latency, metric.policy-frequency, metric.success-rate]
  - label: "RoboTwin 2.0 · overlapping planning with the previous chunk"
    source: "§3.2, Fig. 4 and Table 4, PDF pp. 5–7"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, bench.robotwin-2-0, execution.action-chunking, execution.asynchronous-inference, metric.policy-frequency, metric.success-rate]
  - label: "RoboCasa-GR1 · overlapping planning with the previous chunk"
    source: "§3.2, Fig. 4 and Table 4, PDF pp. 5–7"
    tags: [methodrole.proposed-method, family.vlm, evalenv.simulation, embodiment.humanoid, execution.action-chunking, execution.asynchronous-inference, metric.policy-frequency, metric.success-rate]
  - label: "LIBERO · dense text, history, special action tokens, sparse keyframes and augmentation"
    source: "§4.2, Figs. 5–6, Fig. 8 and Table 5, PDF pp. 8–10"
    tags: [methodrole.ablation, family.vlm, modelname.qwen, evalenv.simulation, bench.libero, probe.controlled-ablation, execution.action-chunking, metric.success-rate]
  - label: "RoboTwin 2.0 · quarter-budget threshold and frame interval sweeps"
    source: "§4.2, Figs. 6 and 8, PDF pp. 8–10"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, probe.controlled-ablation, metric.success-rate]
  - label: "RoboCasa-GR1 · same checkpoint and extra training settings, changed plan format and execution"
    source: "§4.2, Findings 6–7, Table 6, PDF pp. 10–11"
    tags: [methodrole.ablation, evalenv.simulation, embodiment.humanoid, probe.controlled-ablation, execution.asynchronous-inference, metric.success-rate]
  - label: "LIBERO · OFT with the same backbone, training data and two time steps"
    source: "Fig. 1, Table 3 and §4.1, PDF pp. 1 and 7"
    tags: [methodrole.baseline, family.vla, modelname.qwen, mechanism.regression, objective.action-regression, evalenv.simulation, bench.libero, probe.matched-baseline, ablation.data-matched, metric.success-rate]
  - label: "LIBERO · VLA-0 with action ensembling"
    source: "§2 and Table 3, PDF pp. 3 and 7"
    tags: [methodrole.baseline, family.vlm, bench.libero, execution.temporal-ensembling, evalenv.simulation, metric.success-rate]
  - label: "LIBERO · OpenVLA-OFT reference"
    source: "Table 3, PDF p. 7"
    tags: [methodrole.baseline, family.vla, modelname.openvla, evalenv.simulation, bench.libero, metric.success-rate]
  - label: "LIBERO · π0.5 reference"
    source: "Table 3, PDF p. 7"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, bench.libero, metric.success-rate]
  - label: "RoboTwin 2.0 · OFT with authors’ settings · clean and randomized"
    source: "Table 4, Fig. 4, PDF pp. 6–7"
    tags: [methodrole.baseline, family.vla, mechanism.regression, evalenv.simulation, bench.robotwin-2-0, metric.success-rate, metric.policy-frequency]
  - label: "RoboCasa-GR1 · OFT with authors’ settings"
    source: "Table 4, PDF p. 7"
    tags: [methodrole.baseline, family.vla, mechanism.regression, evalenv.simulation, embodiment.humanoid, metric.success-rate]
  - label: "RoboCasa-GR1 · pretrained UCAG-P reference"
    source: "Table 4, PDF p. 7"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, embodiment.humanoid, metric.success-rate]
figures:
  - image: "/paper/p/2612.30082/images/fig-2.png"
    alt:
      en: "Two camera views at two times feed a VLM that outputs two timed poses for moving a bowl."
      ko: "두 시점의 카메라 영상 두 쌍을 받은 VLM이 그릇을 옮길 두 pose와 도달 시점을 출력한다."
    caption:
      en: "Read the orange numbers as intervals. The controller reaches the first pose after five steps and the second three steps later. The lower right shows how a point survives simplification."
      ko: "주황색 숫자는 시간 간격이다. 첫 pose까지 다섯 step, 거기서 다음 pose까지 세 step이 걸린다. 오른쪽 아래는 어떤 점을 keyframe으로 남기는지 보여준다."
    locator: "Fig. 2"
    source: "https://arxiv.org/pdf/2612.30082v1#page=4"
  - image: "/paper/p/2612.30082/images/fig-7.png"
    alt:
      en: "Commanded joint angles and interpolated keyframes for a smooth RoboTwin motion and a jittery GR-1 motion."
      ko: "RoboTwin과 GR-1에서 관절 하나의 원래 명령과 keyframe 사이를 보간한 각도."
    caption:
      en: "Follow the purple stars. Six segments preserve the pause in the left trace. On the right, two segments skip many small reversals of direction."
      ko: "보라색 별을 따라가 보자. 왼쪽의 여섯 구간은 관절이 멈춰 있던 시간을 보존한다. 오른쪽의 두 구간은 방향이 잘게 바뀌는 흔들림을 대부분 생략한다."
    locator: "Fig. 7"
    source: "https://arxiv.org/pdf/2612.30082v1#page=9"
  - image: "/paper/p/2612.30082/images/fig-3.png"
    alt:
      en: "Timelines for planning at the end of a chunk and starting two steps early with an action prefix."
      ko: "Chunk가 끝나고 계획하는 경우와 action prefix를 주고 두 step 일찍 시작하는 경우의 시간표."
    caption:
      en: "Align the model and robot rows. In B the two red commands appear in the prompt while the arm executes them. The first purple command still belongs to time T."
      ko: "Model 행과 Robot 행을 맞춰 보면 B에서는 빨간 명령 두 개가 실행되는 동안 같은 명령이 prefix로 들어간다. 첫 보라색 명령의 실행 시점은 그대로 T다."
    locator: "Fig. 3"
    source: "https://arxiv.org/pdf/2612.30082v1#page=5"
  - image: "/paper/p/2612.30082/images/fig-5.png"
    alt:
      en: "LIBERO success and token counts for dense text, two observations, special action tokens and sparse text."
      ko: "LIBERO에서 dense text, 두 시점 입력, special action token, sparse text의 success rate와 출력 길이."
    caption:
      en: "Use the orange row as the common reference. Both shorter outputs save tokens on the right. The red and purple bars move in opposite directions on the left."
      ko: "주황색 행을 기준으로 읽으면 오른쪽에서 빨간색과 보라색 모두 출력이 짧아진다. 왼쪽의 success rate는 서로 반대 방향으로 움직인다."
    locator: "Fig. 5"
    source: "https://arxiv.org/pdf/2612.30082v1#page=8"
  - image: "/paper/p/2612.30082/images/fig-6.png"
    alt:
      en: "Success rate as the interpolation tolerance increases on LIBERO, RoboTwin 2.0 and RoboCasa-GR1."
      ko: "세 benchmark에서 RDP의 허용 오차를 키울 때의 success rate 변화."
    caption:
      en: "Each star marks the best tested tolerance for that panel. The axes use different units, and the middle sweep uses one quarter of the RoboTwin training budget."
      ko: "별은 각 실험에서 가장 좋았던 허용 오차를 표시한다. 가로축 단위가 다르고 가운데 RoboTwin은 전체 학습 예산의 4분의 1만 썼다."
    locator: "Fig. 6"
    source: "https://arxiv.org/pdf/2612.30082v1#page=8"
  - image: "/paper/p/2612.30082/images/fig-9.png"
    alt:
      en: "LIBERO wait per plan drops from 151 to 98 to zero milliseconds as control rises from 14.5 to 16.1 to 20 Hz."
      ko: "LIBERO에서 계획당 대기가 151, 98, 0 ms로 줄면서 제어 주파수가 14.5, 16.1, 20 Hz로 높아진다."
    caption:
      en: "The left axis measures time the robot spends waiting. The formula under the right axis adds that wait to the 0.4 seconds needed to send eight commands."
      ko: "왼쪽은 로봇이 기다린 시간이다. 오른쪽 아래 식은 명령 여덟 개를 보내는 0.4초에 그 대기 시간을 더해 control rate를 계산한다."
    locator: "Fig. 9"
    source: "https://arxiv.org/pdf/2612.30082v1#page=11"
---

## At a Glance

- **Problem.** A vision-language model (VLM) that writes every control step in text spends tokens on small differences between demonstrations, even along a straight reach.
- **Contribution.** RoLT turns two sets of camera images and an instruction into a short sequence of timed poses or joint targets using the language output layer of Qwen3.5.
- **Novelty.** The training targets keep trajectory bends and gripper switches. At execution time the model can continue from the commands the robot is already carrying out.
- **Evidence.** In LIBERO simulation, changing dense text to sparse keyframes with the same two observation times raised success from 95.6% to 99.1%. An OFT action head with matched inputs reached 98.3%.
- **Limitation.** The three benchmarks use separate simulation policies. The reported 15–20 Hz measures how often the controller can issue a command. Several commands share one visual decision.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What does the sixth command tell the arm to do?

In the bowl example above, the VLM writes two poses for eight control steps. Which position should the robot aim for one step after the first pose? Read the time interval from the **previous keyframe** and the position offset from the **start of the plan**. [Fig. 2 and §3.1][pipeline]

The instruction is to put the bowl on the plate. The released LIBERO evaluator takes an external view and a wrist view of a simulated Panda arm at the current step and four steps earlier. At 20 Hz the gap is 0.2 seconds. The model receives four 256 × 256 RGB images, older pair first, followed by the instruction. A system prompt gives the units, coordinate frame and eight-step horizon. The robot has a parallel gripper. The model receives no tactile readings or depth map in this example. [Camera inputs][evaluator] · [Panda and controller][wrapper] · [Training configuration][config]

The first word, `close`, sets the gripper command. Each following group contains a duration in steps, three integer position offsets in millimetres and a rotation vector in degrees. Both vectors use the robot base frame. A change of gripper command can follow the numbers. Here the gripper stays commanded closed throughout. [Text format and decoder][codec]

| Text in Fig. 2 | Arrival from plan start | Position offset (mm) | Rotation vector (°) |
| --- | ---: | --- | --- |
| `5 196 -2 223 0 15 0` | Step 5, 250 ms | (196, −2, 223) | (0, 15, 0) |
| `3 325 -22 309 1 16 2` | Step 8, 400 ms | (325, −22, 309) | (1, 16, 2) |

Over the last three steps x has 129 mm left to travel. Linear interpolation adds 43 mm per step, so **step 6 targets 239 mm** from the start. Steps 7 and 8 target 282 and 325 mm. Reading 325 as another displacement from step 5 would send the endpoint to 521 mm. I checked the arithmetic by decoding the figure’s text with the released codec and encoding the resulting targets again. The two original groups came back unchanged. This checks the command representation. The figure provides no measured path of the bowl.

The decoder uses spherical linear interpolation (SLERP) to rotate at constant angular speed between two orientations. It converts consecutive pose targets into a seven-value controller input. Translation increments are divided by 50 mm, relative rotation vectors by 0.5 radians, and the six values are clipped to [−1, 1] before appending the gripper command. The step 6 x input is therefore 0.86. At the first request the evaluator reads the gripper pose from the simulator. Later plans start at the **commanded setpoint**. If contact stops the arm short, that target and the measured pose can differ. [Conversion to controller commands][delta] · [Plan origin][request]

Compare this with [how SPAR uses the measured finger opening after a grasp](/paper/p/2612.22941/). SPAR adds one JSON movement to a fresh measurement. RoLT can express several successive targets relative to a single starting pose. That difference matters when the fingers encounter an object before reaching their target.

### How a demonstration becomes a text target

A demonstrator can move a little faster in the middle of a reach and still put the bowl down in the same place. A model trained to reproduce every sample pays a cross-entropy penalty for each digit it changes along the way. For example, offsets of 199 and 200 mm are just 1 mm apart and differ in all three digits. RoLT decides which samples deserve a prediction **before** it constructs the training text. [Motivation, §§3–3.1][method]

1. **Recover the commanded path.** Integrate the recorded translation and rotation commands. Express each future pose relative to the start of the chunk. Eight commands give nine poses including the origin. The relative rotation is the target orientation multiplied by the inverse of the initial orientation.
2. **Keep mandatory points.** Mark both ends and every switch between open and closed. When a sample starts with actions already committed, mark the end of that prefix as well. A straight path can still contain an indispensable grasp.
3. **Find the worst interpolation error.** The LIBERO implementation of Ramer–Douglas–Peucker (RDP) divides the three position coordinates by 25 mm and the three rotation coordinates by 12.5°. For each intermediate time, compare the scaled six-vector to the linearly interpolated vector at that same time. If the largest Euclidean error exceeds one, keep the worst point and repeat on each side. Otherwise the endpoints suffice. Round the retained values to integers and write the time gaps. [Label construction][dataset] · [RDP implementation][rdp]

The tolerance applies to this approximation of a recorded command sequence, before rounding. It offers no bound on the tracking error of a learned policy. Figure 7 illustrates why the target changes with the data. A long pause in one RoboTwin joint needs few points once its start and end are known. On GR-1 the line cuts across small reversals that a dense target would ask the model to reproduce. [§4.2, Finding 3][findings]

{% assign trajectory = page.figures[1] %}{% include paper-figure.html figure=trajectory lang="en" %}

### Which part of the answer does the model learn?

Each benchmark gets a separate pretrained Qwen3.5-4B model and its own demonstrations. RoLT uses supervised fine-tuning without a robot pretraining stage or joint training across benchmarks. The existing language head predicts the next token given the images, instruction and preceding tokens. For each supervised position, minimizing the negative log probability of the demonstrated token increases its conditional probability. The released LIBERO training script passes the model to the trainer without introducing an action head or an explicit backbone freeze. It masks the prompt, padding and any supplied action prefix out of the loss. The prefix remains visible when the model predicts what comes next. [Training, §4][schedule] · [Model setup][train] · [Loss mask][mask]

| Benchmark | History gap | RDP tolerance | Initial updates (epochs) | Additional updates for overlap |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 0.2 s | 25 mm, 12.5° | 5,000 (7) | 3,000 |
| RoboTwin 2.0 | 2.0 s | 1° | 95,000 (1) | 28,500 |
| RoboCasa-GR1 | 0.2 s | 8° | 23,516 (1) | 7,055 |

These are the two stages in [Tables 1 and 2][schedule]. The paper describes the extra budget as 0.3 times the original. For LIBERO the listed step counts give 3,000 / 5,000 = 0.6. The [public LIBERO recipe][config] instead starts from Qwen for one 2,500-update run, sampling a forced start of one to three steps on eligible examples with probability 0.5. Those defaults do not reproduce the two-stage schedule in the tables.

### When does the next image matter?

With **plan-after-execute (PAE)**, the controller finishes the previous chunk, requests a prediction at T and waits for the first usable command. Streaming lets execution start as soon as the necessary keyframe arrives. Image encoding and the first decoding steps still take time. [§3.2][overlap]

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="en" %}

With **plan-while-execute (PWE)** in Fig. 3, the latest image is taken at T−2. The two commands already scheduled for T−2 and T−1 form the beginning of the answer. The model continues the plan for T through T+5 while the robot executes those two commands. At the handoff the controller skips the two elapsed steps and begins with the command for T. The overlap buys 100 ms at 20 Hz. An unexpected slip during those 100 ms is absent from the images used for this prediction. The next request brings an updated view. [Fig. 3][overlap] · [Handoff code][request]

The released [evaluation launcher][launcher] starts three steps early on LIBERO. With a full eight-step plan, that leaves five new steps after the handoff. In its real-time mode, a late keyframe causes a hold with zero pose increment and the previous gripper command. The evaluator counts these holds separately from the motion budget. After every environment step LIBERO checks the task goal. For this [LIBERO-Goal task][goal], the black bowl must be on the plate. A closed gripper alone earns nothing. If the condition remains false the loop continues, requesting a new plan as the current one runs out. Failure follows 300 motion steps without success. Figure 2 only illustrates one chunk, so the outcome of that particular episode is unknown. [Goal check][done] · [Rollout loop and limits][evaluator]

## Evidence

### Does a shorter answer explain the gain?

In the LIBERO ablation, predicting dense text from a single time step took 148 tokens per chunk and reached 94.0% success. Adding the older views raised success to 95.6% at the same length. Now hold both observation times fixed and change how the model writes the actions. [Fig. 5][sweep]

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="en" %}

Using one special token per action bin cut the output to 58 tokens and lowered success by 2.8 percentage points to 92.8%. Keeping ordinary digits and selecting keyframes cut the output to 31 tokens and raised success by 3.5 points to 99.1%. Both comparisons start at 95.6%. The special-token model keeps the intermediate targets. RDP changes which targets the model must learn. The authors attribute the improvement to filtering incidental details. Length alone cannot explain both directions, though the experiment also changes the vocabulary and leaves the two shorter lengths unequal. [Findings 1–3][findings]

{% assign tolerance = page.figures[4] %}{% include paper-figure.html figure=tolerance lang="en" %}

The tolerance sweep gives a reason to stop removing points. On GR-1, dense supervision scored 51.3%, the 8° setting reached 58.5%, and 12° fell to 55.1%. Camera timing also needed tuning. In the quarter-budget RoboTwin history sweep, one observation scored 83.2%, a second observation at a short interval brought that down to 78.1%, and a two-second interval reached 84.8%. The full-budget RoboTwin scores below come from a different training run. [Fig. 6][sweep] · [Fig. 8][history]

### Which comparisons hold across robots?

The tables report success rates from closed-loop simulation. The OFT column uses the paper’s “OFT + our setting” baseline. On LIBERO it shares the backbone, training data and two observation times with RoLT. OFT predicts continuous actions in parallel through a regression head. RoLT predicts the keyframe text autoregressively. RoLT either waits for the previous chunk to finish (PAE) or starts the next plan early (PWE). [OFT architecture, §2][oft] · [Tables 3–4][results]

| Simulation and input | OFT | RoLT PAE | RoLT PWE | PWE − OFT | Evaluation protocol in released code |
| --- | ---: | ---: | ---: | ---: | --- |
| [LIBERO][results] · Panda, external and wrist RGB | 98.3% | 99.1% | 99.1% | +0.8 pp | [4 suites × 10 tasks × 50 starts][lib-eval] |
| [RoboTwin 2.0 clean][results] · ALOHA-AgileX, head and both wrists | 88.3% | 88.2% | 89.3% | +1.0 pp | [50 tasks × 100 episodes][twin-eval] |
| [RoboTwin 2.0 random][results] · same three views | 88.1% | 88.0% | 88.4% | +0.3 pp | [50 tasks × 100 episodes][twin-eval] |
| [RoboCasa-GR1][results] · Fourier upper body, head RGB | 51.2% | 58.5% | 61.0% | +9.8 pp | [24 tasks × 50 episodes][gr-eval] |

The paper gives percentages without per-row trial counts. The final column lists the public evaluator defaults, which cannot establish the denominator of every published run. In LIBERO the script averages success within each task, averages the ten task rates within each suite, then gives the four suites equal weight. The 99.1% figure therefore describes an aggregate. In the Goal suite containing the bowl task, the three columns read 98.4%, 98.2% and 99.4%. No separate bowl success rate appears. [Suite membership][tasks] · [Aggregation][lib-score]

RoboTwin uses 50-step plans at 15 Hz. Both six-joint arms have parallel grippers. In the example on page 6 the left arm holds its targets, indicated by `=`. Over 17 steps the right arm moves by (0, −1, −4, 9, 2, −2) degrees and closes its gripper at the endpoint. Across the clean and randomized settings, the two PWE rates average to 88.85%, displayed as 88.9%. Both scores for RoLT without overlap trail OFT by 0.1 point. A pretrained reference, VLAct-OFT, reaches 92.5% and 90.8%. On GR-1 another pretrained reference, UCAG-P, reaches 62.0%. The choice of comparison matters. [Command example and rates][schedule] · [Table 4][results]

The GR-1 implementation deserves a separate reading. Section 4 groups both bimanual benchmarks under joint changes. The [released GR-1 prompt][robots] specifies absolute joint targets for two seven-axis arms and a three-axis waist. Each five-finger hand gets an open, close or idle command, which the [decoder][hand] expands to six values. Of the 29 controller values, 12 come from choosing one of three states for each hand. Figure 4 labels GR-1 with 12 steps, while Fig. 7 illustrates a 16-step path. The public launcher uses 16 rows with seven committed and nine newly executed. The paper does not identify the exact configuration behind every row. [§4][overlap] · [Fig. 4][schedule] · [Fig. 7][history] · [Launcher][launcher]

### What did overlapping execution buy?

On GR-1, the original checkpoint scored 58.5%. Extra fine-tuning from that checkpoint with the old plan format gave 57.0%, while switching to PWE under the same fine-tuning settings gave 61.0%. Training for PWE directly gave 60.5%. More updates alone did not reproduce the gain. The comparison changes the training examples and the prediction schedule together, so it cannot tell how much came from the prefix alone. [Table 6][speed] · [Finding 6][findings]

{% assign wait = page.figures[5] %}{% include paper-figure.html figure=wait lang="en" %}

On one H100 the authors enabled vLLM for both OFT and RoLT. For LIBERO, vLLM with streaming left 151 ms of waiting per plan. DFlash uses speculative decoding to propose and verify multiple tokens, cutting the wait to 98 ms. With the eight-step convention of Fig. 9, eight commands take 0.4 seconds plus any wait. Dividing eight by 0.498 seconds yields 16.1 Hz. PWE hid the remaining wait, bringing the rate to 20 Hz. Figure 4 reports 15 Hz on RoboTwin and 20 Hz on GR-1. These are command delivery rates. A 20 Hz controller can still be acting on an image captured several steps ago. [Fig. 4][schedule] · [Fig. 9][speed] · [Speculative decoding][serve]

## Further Analysis

For a text policy, I would preserve the timing of a grasp explicitly and let the interpolation tolerance govern the reach on either side. Shifting a gripper switch can change whether the bowl is caught even if the reach follows the same path. [Fig. 2][pipeline]

**Limitation (my reading).** The zero wait in [Fig. 9][speed] leaves open how soon the controller can react to an event that occurs after the planning image.

**Proposed check.** Replay matched simulated bowl placements with the same small displacement just after image capture, vary the overlap at fixed control frequency, and measure both time to the first corrective command and placement success.

### Related Papers

- [How Far Next shortens the execution window near a grasp](/paper/p/2612.16123/) using candidate disagreement and gripper feedback, making the next observation depend on the interaction.
- [A physical SO101 study skips the first ten rows of an asynchronous prediction](/paper/p/2612.12567/) after motion has continued for half a second. RoLT also tells its model which commands are already committed.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Vision-language model(VLM)이 매 control step의 동작을 텍스트로 쓴다면, 그릇을 향해 팔을 곧게 뻗는 구간에서도 시연마다 조금씩 다른 중간 좌표를 모두 예측해야 한다.
- **기여.** RoLT는 두 시점의 영상과 지시문을 받아 Qwen3.5의 기존 언어 출력층으로 몇 개의 pose나 관절 목표값과 각 목표에 도달할 시점을 정한다.
- **Novelty.** 학습할 때는 궤적이 꺾이는 지점과 gripper가 열리고 닫히는 시점을 남긴다. 실행할 때는 로봇이 이미 수행 중인 명령을 앞에 주고 모델이 그 뒤를 이어 쓰게 한다.
- **검증.** LIBERO simulation에서 두 시점 입력을 고정하고 dense text를 sparse keyframe으로 바꾸자 success rate가 95.6%에서 99.1%로 올랐다. 같은 입력을 쓴 OFT action head는 98.3%였다.
- **한계.** 세 simulation benchmark마다 policy를 따로 학습했다. 보고된 15–20 Hz는 controller가 명령을 보내는 주기에서 계산한 값이다. 한 번 영상을 보고 내린 판단으로 여러 명령을 실행한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 여섯 번째 명령은 팔을 어디로 보낼까?

위의 그릇 옮기기 예시에서 VLM은 여덟 control step에 해당하는 동작을 두 개의 pose로 적는다. 첫 pose에 도달한 다음 한 step이 지나면 로봇은 어디를 향해야 할까? 시간 간격은 **직전 keyframe**부터 세고, 위치 변화량은 **계획의 시작점**을 기준으로 읽으면 된다. [Fig. 2와 §3.1][pipeline]

지시는 그릇을 접시 위에 올려놓으라는 것이다. 공개된 LIBERO 평가 코드에서는 simulation 속 Panda 팔을 외부 카메라와 손목 카메라로 본다. 현재와 네 step 전의 영상을 사용하므로 20 Hz에서 두 시점 사이의 간격은 0.2초다. 시점이 이른 순서대로 256 × 256 RGB 영상 네 장을 놓고 지시문을 붙인다. System prompt는 단위와 좌표계, 앞으로 여덟 step을 계획하라는 조건을 알려 준다. 팔 끝에는 평행하게 여닫는 gripper가 달려 있다. 이 사례에서 VLM에 들어가는 영상은 RGB이며 촉각 신호나 depth map은 입력에 없다. [카메라 입력][evaluator] · [Panda와 controller][wrapper] · [학습 설정][config]

첫 단어 `close`는 시작할 때의 gripper 명령이다. 그 뒤의 숫자는 일곱 개씩 묶인다. 몇 step 뒤에 도착할지, 그때의 위치 변화 세 성분이 몇 mm인지, 회전을 나타내는 rotation vector 세 성분이 몇 도인지 순서대로 정수로 쓴다. 위치와 회전은 모두 robot base frame을 쓴다. Gripper 명령이 바뀐다면 해당 지점의 숫자 뒤에 새 명령을 붙인다. 이 구간에서는 닫으라는 명령을 계속 유지한다. [출력 형식과 decoder][codec]

| Fig. 2의 출력 | 계획 시작 후 도착 시점 | 위치 변화 (mm) | Rotation vector (°) |
| --- | ---: | --- | --- |
| `5 196 -2 223 0 15 0` | 5번째 step, 250 ms | (196, −2, 223) | (0, 15, 0) |
| `3 325 -22 309 1 16 2` | 8번째 step, 400 ms | (325, −22, 309) | (1, 16, 2) |

마지막 세 step 동안 x 방향으로 더 가야 할 거리는 325에서 196을 뺀 129 mm다. 선형 보간하면 한 번에 43 mm씩 움직이므로 **6번째 step의 목표는 시작점에서 x 방향으로 239 mm** 떨어진 곳이다. 이어서 282 mm와 325 mm를 지난다. 두 번째 숫자 묶음을 첫 pose에서 325 mm 더 가라는 뜻으로 읽으면 끝점이 521 mm까지 밀린다. 필자는 공개된 codec으로 그림의 텍스트를 여덟 동작으로 복원한 뒤 다시 인코딩해 원래 두 숫자 묶음과 일치하는지 확인했다. 이 계산으로 확인할 수 있는 것은 목표 명령까지다. 그림에는 그릇이 실제로 지나간 경로를 측정한 값이 없다.

회전은 두 자세 사이에서 각속도가 일정하도록 구면 선형 보간하는 SLERP를 쓴다. Decoder가 복원한 연속 목표를 controller 입력 일곱 개로 바꿀 때, 직전 목표에서 이동할 거리는 50 mm로 나누고 상대 회전을 나타내는 rotation vector는 0.5 rad로 나눈다. 여섯 값을 각각 [−1, 1]로 제한하고 gripper 명령을 붙인다. 따라서 6번째 step의 x 입력은 0.86이다. 평가 코드는 처음 한 번 simulator에서 gripper pose를 읽는다. 이후에는 **직전에 명령한 목표 pose**를 새 계획의 출발점으로 쓴다. 팔이 물체에 닿아 일찍 멈췄다면 이 목표와 실제 위치 사이에 차이가 생길 수 있다. [Controller 명령 변환][delta] · [계획의 기준점][request]

이 차이는 [SPAR가 물체를 집은 뒤 측정한 손가락 간격을 쓰는 방식](/paper/p/2612.22941/)과 비교하면 분명해진다. SPAR는 매번 새로 측정한 값에 JSON으로 예측한 한 동작의 변화량을 더한다. RoLT는 한 번 정한 시작 pose를 기준으로 여러 시점의 목표를 표현한다. 손가락이 목표만큼 닫히기 전에 물체에 걸리는 상황에서 두 방식은 서로 다른 지점을 기준으로 다음 동작을 계산한다.

### 시연에서 어떤 지점을 정답으로 남길까?

그릇을 향해 팔을 뻗는 중간에 조금 빨리 움직여도 마지막에 그릇을 놓는 위치는 같을 수 있다. 모든 시점의 좌표를 쓰게 하면 중간에 달라진 숫자 하나하나가 cross-entropy loss에 반영된다. 예를 들어 199 mm와 200 mm는 1 mm 차이지만 세 자리가 모두 바뀐다. RoLT는 정답 텍스트를 만들기 전에 **어느 시점의 좌표를 모델에 예측시킬지** 고른다. [§§3–3.1][method]

1. **명령으로 궤적을 복원한다.** 시연에 기록된 이동과 회전 명령을 누적하고 chunk가 시작된 pose를 기준으로 각 시점의 상대 pose를 구한다. 여덟 명령이면 시작점을 포함해 pose는 아홉 개다. 상대 회전은 목표 자세의 회전 행렬에 시작 자세의 역행렬을 오른쪽에서 곱해 구한다.
2. **반드시 남길 지점을 표시한다.** 시작과 끝, gripper를 열거나 닫는 명령이 바뀌는 지점을 모두 남긴다. 이미 실행하기로 정한 명령으로 시작하는 학습 샘플에서는 그 구간의 끝도 남긴다. 팔이 직선으로 움직이는 도중에도 그릇을 잡을 시점은 따로 보존할 수 있다.
3. **보간 오차가 가장 큰 지점에서 나눈다.** LIBERO에 쓰는 Ramer–Douglas–Peucker(RDP) 구현은 위치 세 성분을 25 mm로, 회전 세 성분을 12.5°로 나눈다. 구간 양 끝을 직선으로 이은 뒤 각 중간 시점에서 원래 6차원 벡터와 같은 시점의 보간값 사이의 유클리드 거리를 잰다. 최댓값이 1을 넘으면 그 점을 남기고 양쪽에서 같은 과정을 반복한다. 1 이하면 양 끝만으로 충분하다. 마지막으로 남은 값들을 정수로 반올림하고 시간 간격을 적는다. [학습 정답 생성][dataset] · [RDP 구현][rdp]

허용 오차는 반올림 전에 기록된 명령을 얼마나 가깝게 근사하는지에 적용된다. 학습한 policy의 추종 오차까지 이 범위에 든다는 보장은 없다. Fig. 7 왼쪽의 RoboTwin 관절을 보면 긴 정지 구간은 언제 멈췄다가 다시 움직였는지만 알아도 재구성할 수 있다. 오른쪽 GR-1에서는 작은 진동을 가로질러 직선을 긋는다. Dense target이었다면 모델이 진동에 따라 각도가 오르내리는 순서까지 배워야 한다. [§4.2, Finding 3][findings]

{% assign trajectory = page.figures[1] %}{% include paper-figure.html figure=trajectory lang="ko" %}

### 모델은 답변의 어느 부분을 학습할까?

세 benchmark는 각각 pretrained Qwen3.5-4B에서 출발해 해당 benchmark의 시연으로 따로 학습한다. 별도의 로봇 데이터 사전학습이나 세 benchmark를 섞은 공동 학습은 없다. Supervised fine-tuning에서 기존 언어 출력층은 영상, 지시문, 앞서 나온 token을 보고 다음 token을 예측한다. 학습 대상인 각 위치에서 시연의 정답 token에 주는 확률이 커지도록 음의 로그 확률을 최소화한다. 공개 LIBERO 학습 스크립트는 별도의 action head를 달거나 backbone을 명시적으로 freeze하는 단계 없이 모델을 trainer에 넘긴다. Prompt와 padding, 이미 주어진 동작의 앞부분인 action prefix는 loss에서 뺀다. 다음 동작을 예측할 때 모델은 그 prefix를 여전히 볼 수 있다. [학습 방법, §4][schedule] · [모델 설정][train] · [Loss mask][mask]

| Benchmark | 두 영상의 시간 간격 | RDP 허용 오차 | 최초 학습 step (epoch) | 실행과 계획을 겹치기 위한 추가 step |
| --- | ---: | ---: | ---: | ---: |
| LIBERO | 0.2초 | 25 mm, 12.5° | 5,000 (7) | 3,000 |
| RoboTwin 2.0 | 2.0초 | 1° | 95,000 (1) | 28,500 |
| RoboCasa-GR1 | 0.2초 | 8° | 23,516 (1) | 7,055 |

위 수치는 [Tables 1–2][schedule]에 적힌 두 단계의 학습 설정이다. 논문 본문은 추가 예산이 최초 학습의 0.3배라고 설명하지만, 표에 나온 LIBERO의 step 수로 계산하면 0.6배다. [공개 LIBERO 설정][config]에서는 Qwen으로 시작해 한 단계로 2,500회 학습한다. 조건에 맞는 샘플에서 0.5의 확률로 이미 정해진 명령을 한 개에서 세 개까지 앞에 넣는다. 이 기본값으로 실행하면 논문 표의 두 단계 학습을 그대로 재현할 수 없다.

### 다음 영상은 언제 동작을 바꿀 수 있을까?

**Plan-after-execute(PAE)**에서는 직전 chunk를 끝내고 시점 T에 다음 예측을 요청한다. Streaming을 쓰면 필요한 첫 keyframe을 받는 즉시 실행할 수 있다. 그래도 영상을 인코딩하고 처음 쓸 명령까지 디코딩하는 동안은 로봇이 기다린다. [§3.2][overlap]

{% assign timing = page.figures[2] %}{% include paper-figure.html figure=timing lang="ko" %}

Fig. 3의 **plan-while-execute(PWE)**에서는 T−2에 찍은 영상을 최신 관측으로 쓴다. T−2와 T−1에 실행할 두 명령은 이미 정해져 있으므로 답변의 맨 앞에 넣는다. 로봇이 이 두 명령을 수행하는 동안 모델은 T부터 T+5까지의 계획을 이어 쓴다. 계획을 넘겨받는 시점에 controller는 이미 지난 두 step을 건너뛰고 T의 명령부터 실행한다. 20 Hz에서 이렇게 확보하는 시간은 100 ms다. 이 100 ms 사이에 그릇이 미끄러지면 이번 예측에 사용한 영상에는 그 변화가 찍혀 있지 않다. 다음 요청에서 갱신된 영상을 보게 된다. [Fig. 3][overlap] · [계획 전환 코드][request]

공개 [평가 스크립트][launcher]의 LIBERO 기본 설정은 세 step 먼저 요청한다. 여덟 step을 모두 채운 계획이라면 전환 후 새로 실행할 동작은 다섯 step이다. 실시간 평가 중 필요한 keyframe이 늦으면 팔에는 이동과 회전 변화량을 0으로 주고 gripper 명령은 유지한다. 이 대기 시간은 동작에 허용된 step 수와 따로 센다. LIBERO는 환경이 한 step 진행할 때마다 목표 달성 여부를 검사한다. [이 LIBERO-Goal 과제][goal]의 성공 조건은 검은 그릇이 접시 위에 놓이는 것이다. Gripper를 닫기만 해서는 성공으로 세지 않는다. 목표가 충족되지 않으면 계속 실행하면서 현재 계획이 끝나 갈 때 다음 계획을 요청한다. 동작 300 step을 써도 목표를 이루지 못하면 실패다. Fig. 2는 한 chunk만 보여 주므로 해당 episode의 최종 성공 여부는 알 수 없다. [목표 판정][done] · [Rollout과 종료 조건][evaluator]

## 검증 결과

### 출력이 짧아져서 성공률이 올랐을까?

LIBERO ablation의 출발점은 한 시점의 영상으로 모든 동작을 텍스트로 쓰는 모델이다. Chunk당 148 token을 출력했고 success rate는 94.0%였다. 과거 시점의 영상을 추가하면 출력 길이는 그대로인데 성공률이 95.6%로 오른다. 이제 두 시점의 입력을 고정한 채 동작을 쓰는 방식만 바꿔 보자. [Fig. 5][sweep]

{% assign ablation = page.figures[3] %}{% include paper-figure.html figure=ablation lang="ko" %}

동작 값을 구간으로 나눠 구간마다 special token 하나를 대응시키면 출력이 58 token으로 줄고 success rate는 2.8%p 낮아진 92.8%다. 일반 숫자를 유지하면서 keyframe만 고르면 31 token으로 줄고 success rate는 3.5%p 높아진 99.1%다. 두 비교의 출발점은 모두 95.6%다. Special token은 중간 시점의 정답을 그대로 둔다. RDP는 모델이 학습해야 하는 시점 자체를 바꾼다. 저자들은 과제와 무관한 세부 동작을 걸러 낸 효과로 해석한다. 길이만으로 두 결과의 방향을 함께 설명하기는 어렵다. 다만 두 조건은 어휘도 다르고 줄어든 뒤의 token 수도 같지 않다. [Findings 1–3][findings]

{% assign tolerance = page.figures[4] %}{% include paper-figure.html figure=tolerance lang="ko" %}

허용 오차를 계속 키워도 되는지는 별도 실험에서 볼 수 있다. GR-1에서 모든 시점을 학습할 때 51.3%, 허용 오차 8°에서 58.5%, 12°에서 다시 55.1%였다. 과거 영상을 얼마나 멀리서 가져올지도 영향을 준다. 전체 예산의 4분의 1로 학습한 RoboTwin 실험에서는 한 시점만 볼 때 83.2%였고, 짧은 간격으로 두 시점을 주자 78.1%까지 떨어졌다가 간격이 2초일 때 84.8%로 올랐다. 아래 표의 RoboTwin은 전체 예산으로 따로 학습한 결과다. [Fig. 6][sweep] · [Fig. 8][history]

### 로봇이 바뀌어도 같은 결론이 나올까?

아래는 모두 simulation에서 closed-loop rollout으로 측정한 success rate다. OFT 열은 논문의 “OFT + our setting”이다. LIBERO에서는 RoLT와 backbone, 학습 데이터, 두 시점의 영상 입력을 맞췄다. OFT는 regression head가 연속 동작을 병렬로 예측하고, RoLT는 keyframe을 표현하는 텍스트를 한 token씩 생성한다. RoLT는 직전 chunk가 끝난 뒤 계획하는 PAE와 미리 다음 계획을 시작하는 PWE로 나눴다. [OFT 구조, §2][oft] · [Tables 3–4][results]

| 환경과 입력 | OFT | RoLT PAE | RoLT PWE | PWE − OFT | 공개 평가 코드의 기본 조건 |
| --- | ---: | ---: | ---: | ---: | --- |
| [LIBERO][results] · Panda, 외부와 손목 RGB | 98.3% | 99.1% | 99.1% | +0.8%p | [4개 suite × 10개 task × 초기 상태 50개][lib-eval] |
| [RoboTwin 2.0 clean][results] · ALOHA-AgileX, 머리와 양쪽 손목 | 88.3% | 88.2% | 89.3% | +1.0%p | [50개 task × 100회][twin-eval] |
| [RoboTwin 2.0 random][results] · 같은 카메라 3대 | 88.1% | 88.0% | 88.4% | +0.3%p | [50개 task × 100회][twin-eval] |
| [RoboCasa-GR1][results] · Fourier 상체, 머리 RGB | 51.2% | 58.5% | 61.0% | +9.8%p | [24개 task × 50회][gr-eval] |

논문 표는 각 행의 시행 횟수 없이 백분율을 제시한다. 마지막 열에 적은 공개 평가 코드의 기본값만으로 논문 속 각 실험의 실제 분모를 확정할 수는 없다. LIBERO 평가 스크립트는 먼저 task별 성공률을 구한다. 이어서 suite 안의 열 개 task를 평균하고, 마지막으로 네 suite의 평균을 같은 비중으로 합친다. 99.1%는 이 전체 평균이다. 그릇 옮기기가 속한 Goal suite만 보면 세 열은 차례로 98.4%, 98.2%, 99.4%다. 그릇 과제 하나의 성공률은 따로 제시되지 않았다. [과제 구성][tasks] · [집계 코드][lib-score]

RoboTwin에서는 15 Hz로 실행할 50 step을 한 번에 계획한다. 관절이 여섯 개인 팔 두 개에 각각 평행 gripper가 달려 있다. 논문 6쪽 예시에서 왼팔의 `=`는 직전 목표를 유지한다는 뜻이다. 오른팔은 17 step에 걸쳐 여섯 관절을 각각 (0, −1, −4, 9, 2, −2)도 움직이고 마지막에 gripper를 닫는다. Clean과 random에서 PWE의 성공률을 평균하면 88.85%이고, 논문은 이를 88.9%로 표시했다. 계획과 실행을 겹치지 않은 RoLT는 두 조건에서 모두 OFT보다 0.1%p 낮다. 로봇 데이터로 사전학습한 VLAct-OFT는 각각 92.5%와 90.8%에 도달했다. GR-1에서도 사전학습한 UCAG-P의 결과는 62.0%다. 어떤 조건의 모델을 비교 대상으로 삼는지에 따라 우위가 달라진다. [명령 예시와 제어 주파수][schedule] · [Table 4][results]

GR-1을 구현할 때는 한 가지 더 확인할 점이 있다. 논문 §4는 양팔을 쓰는 두 benchmark의 출력을 모두 관절 각도 변화량으로 설명한다. [공개된 GR-1 prompt][robots]는 7축 팔 두 개와 3축 허리에 절대 관절 목표를 쓰도록 지시한다. 다섯 손가락이 달린 양손에는 각각 open, close, idle 중 한 단어를 주고, [decoder][hand]가 이를 손마다 여섯 값으로 펼친다. 즉 controller에 들어가는 29개 값 중 12개는 각 손에 대해 세 상태 중 하나를 고른 결과로 정해진다. Fig. 4에는 GR-1이 12 step으로, Fig. 7의 예시 궤적에는 16 step으로 표시돼 있다. 공개 실행 스크립트는 16개 행 중 일곱 개는 이미 정해진 명령으로 두고 아홉 개를 새로 실행한다. 논문은 결과표의 각 행이 정확히 어떤 코드 설정에서 나왔는지 밝히지 않는다. [§4][overlap] · [Fig. 4][schedule] · [Fig. 7][history] · [실행 설정][launcher]

### 계획과 실행을 겹쳐서 얻은 것은 무엇일까?

GR-1에서 출발점인 checkpoint의 성공률은 58.5%였다. 같은 checkpoint에서 기존 계획 형식으로 추가 학습하면 57.0%, 나머지 fine-tuning 설정을 맞추고 PWE로 전환하면 61.0%였다. 처음부터 PWE로 학습한 모델은 60.5%였다. 학습 횟수를 늘리는 것만으로는 같은 개선이 나타나지 않았다. 이 비교에서는 학습 샘플의 형식과 다음 동작을 예측하는 시점이 함께 바뀌므로 prefix 하나가 기여한 크기까지 분리할 수는 없다. [Table 6][speed] · [Finding 6][findings]

{% assign wait = page.figures[5] %}{% include paper-figure.html figure=wait lang="ko" %}

저자들은 H100 한 장에서 OFT와 RoLT에 모두 vLLM을 적용했다. LIBERO에서 vLLM과 streaming을 쓰면 계획당 대기가 151 ms 남는다. 여러 token을 미리 제안하고 검증하는 speculative decoding 기법인 DFlash를 더하면 98 ms로 줄어든다. Fig. 9의 여덟 step 기준으로 명령 여덟 개를 보내는 데 0.4초와 대기 시간이 든다. 8을 0.498초로 나누면 16.1 Hz다. PWE에서는 남은 대기를 실행 시간 안에 흡수해 20 Hz에 도달했다. Fig. 4는 RoboTwin에서 15 Hz, GR-1에서 20 Hz를 보고한다. 이 값은 명령을 보내는 빈도다. 20 Hz로 동작하는 중에도 여러 step 전에 찍은 영상을 근거로 명령을 실행할 수 있다. [Fig. 4][schedule] · [Fig. 9][speed] · [Speculative decoding 구현][serve]

## 추가 분석

필자라면 동작을 텍스트로 학습시킬 때 그릇을 잡는 시점은 명시적으로 보존하고, 그 전후로 팔을 옮기는 구간에 보간 허용 오차를 적용하겠다. 팔이 같은 경로로 접근해도 손가락을 닫는 시점이 달라지면 그릇을 잡을 수 있는지가 바뀔 수 있다. [Fig. 2][pipeline]

**한계(필자의 판단).** [Fig. 9][speed]에서 대기 시간이 0이어도 계획에 쓸 영상을 찍은 직후 벌어진 일에 얼마나 빨리 반응할 수 있는지는 알 수 없다.

**확인 제안.** 같은 초기 상태에서 그릇을 옮기는 simulation을 반복하되 영상 촬영 직후 그릇을 매번 같은 거리만큼 밀고, 제어 주파수를 고정한 채 겹치는 step 수를 바꿔 첫 보정 명령까지 걸린 시간과 최종 성공률을 함께 측정해 볼 수 있다.

### 관련 논문

- [How Far Next가 파지 부근에서 실행 구간을 줄이는 방법](/paper/p/2612.16123/)은 동작 후보끼리 얼마나 다르게 움직이는지와 gripper feedback을 보고 다음 관측 시점을 정한다.
- [실물 SO101에서 비동기로 예측한 첫 10개 명령을 건너뛰는 실험](/paper/p/2612.12567/)에서는 예측을 기다리는 동안 팔이 0.5초 더 움직였다. RoLT는 이때 실행할 명령을 모델에도 미리 알려 준다.

[oft]: https://arxiv.org/pdf/2612.30082v1#page=2
[method]: https://arxiv.org/pdf/2612.30082v1#page=3
[pipeline]: https://arxiv.org/pdf/2612.30082v1#page=4
[overlap]: https://arxiv.org/pdf/2612.30082v1#page=5
[schedule]: https://arxiv.org/pdf/2612.30082v1#page=6
[results]: https://arxiv.org/pdf/2612.30082v1#page=7
[sweep]: https://arxiv.org/pdf/2612.30082v1#page=8
[history]: https://arxiv.org/pdf/2612.30082v1#page=9
[findings]: https://arxiv.org/pdf/2612.30082v1#page=10
[speed]: https://arxiv.org/pdf/2612.30082v1#page=11
[codec]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/plan_codec.py#L8-L47
[rdp]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/plan_codec.py#L49-L96
[delta]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/plan_codec.py#L130-L197
[dataset]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/dataset.py#L91-L131
[train]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/train_libero.py#L43-L84
[config]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/configs/libero.yaml
[mask]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/collator.py#L63-L76
[evaluator]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/evaluator.py#L21-L164
[request]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/libero/evaluator.py#L184-L235
[launcher]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/eval.sh
[lib-eval]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/eval_libero.py#L36-L43
[lib-score]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/eval_libero.py#L78-L110
[twin-eval]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/eval_robotwin.py#L7-L37
[gr-eval]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/eval_gr1.py#L7-L47
[robots]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/robots/embodiments.py
[hand]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/rolt/robots/policy.py#L236-L292
[serve]: https://github.com/facebookresearch/RoLT/blob/d1e69f532764aaa372182d382e853433179c7203/scripts/serve_libero.py#L44-L105
[goal]: https://github.com/Lifelong-Robot-Learning/LIBERO/blob/8f1084e3132a39270c3a13ebe37270a43ece2a01/libero/libero/bddl_files/libero_goal/put_the_bowl_on_the_plate.bddl#L121-L125
[tasks]: https://github.com/Lifelong-Robot-Learning/LIBERO/blob/8f1084e3132a39270c3a13ebe37270a43ece2a01/libero/libero/benchmark/libero_suite_task_map.py#L1-L48
[wrapper]: https://github.com/Lifelong-Robot-Learning/LIBERO/blob/8f1084e3132a39270c3a13ebe37270a43ece2a01/libero/libero/envs/env_wrapper.py#L12-L32
[done]: https://github.com/Lifelong-Robot-Learning/LIBERO/blob/8f1084e3132a39270c3a13ebe37270a43ece2a01/libero/libero/envs/bddl_base_domain.py#L800-L809
