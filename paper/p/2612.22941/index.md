---
layout: paper-brief
nav_exclude: true
section: paper
title: "Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment"
description: "SPAR-9B controls a robot through JSON. A single RTX 5090D took 92 ms at the LIBERO median. What did a 122-turn sorting run on two physical arms take?"
paper_id: "arxiv:2612.22941"
permalink: /paper/p/2612.22941/
comment_id: "paper-2612.22941"
date: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Manyuan Zhang", "Pingrui Zhang", "Jinjia Lin", "Guanglu Wan", "Jie Hu"]
affiliations: ["Meituan"]
venue: "arXiv preprint (cs.RO)"
paper_version: "v1"
paper_url: "https://arxiv.org/abs/2612.22941v1"
aliases: ["SPAR", "SPAR-9B", "SPAR-27B", "Scaling Pre-training for native Agentic Robot-use", "FDPO", "Frontier-Discounted Policy Optimization", "Qwen3.5-9B", "Qwen3.8-27B", "AgileX Piper"]
resource_links:
  - label: "Paper PDF"
    url: "https://arxiv.org/pdf/2612.22941v1"
  - label: "Code and evaluation scripts"
    url: "https://github.com/manyuan97/spar"
  - label: "Checkpoints and datasets"
    url: "https://huggingface.co/collections/manyuan97/spar"
summary: "SPAR-9B writes a robot’s next movement directly in JSON, reaching 99.55% on LIBERO without generating a reasoning trace. The median single-action inference time was 92 ms on LIBERO, while a physical two-arm sorting run took 349 ms per turn."
summary_ko: "SPAR-9B는 추론 과정을 글로 출력하지 않고 다음 동작을 JSON으로 바로 생성해 LIBERO에서 99.55%의 success rate를 기록했다. LIBERO 단일 동작 inference 중앙값은 92 ms였고, 실물 양팔로 색을 정렬한 사례에서는 한 턴에 349 ms가 걸렸다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.ml-systems, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, topic.embodied-ai, contribution.method, contribution.model, contribution.system, artifact.policy, artifact.training-recipe, modelscope.foundation-model, system.rua, goal.inference-acceleration, goal.control-responsiveness, goal.generalization]
featured_tags: [system.rua, family.vlm, learning.online-rl, acceleration.speculative-decoding, metric.latency]
conditions:
  - label: "Embodied continual pre-training · Qwen3.5-9B and Qwen3.8-27B · real-robot pool and VLM examples"
    source: "§§2.1–3.1, Table 2, Figs. 2–4, Table 11, PDF pp. 4–8, 34"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, mechanism.autoregression, objective.next-token-prediction, objective.inverse-dynamics, trainstage.pretraining, trainstage.co-training, traincoverage.multi-embodiment-training, traincoverage.multi-task-training, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, datasetname.droid, resourcerole.training-source, dataunit.trajectory, alignment.time-synchronized, alignment.cross-embodiment, annotation.action-label, modality.language, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, repro.hyperparameters]
    sensors:
      - [modality.rgb, cameraview.multi-view, origin.measured, stage.data-collection]
      - [modality.proprioception, origin.measured, stage.data-collection]
  - label: "Full-episode Co-SFT · seven robot data sources and VLM examples · two reasoning modes"
    source: "§§2.2–2.3, 3.2, Fig. 5, Tables 8 and 11, PDF pp. 5–9, 22, 34"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, objective.next-token-prediction, learning.imitation-learning, learning.supervised-learning, trainstage.fine-tuning, trainstage.co-training, traincoverage.multi-domain-training, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasetname.bridgedata-v2, bench.libero, bench.robotwin-2-0, bench.robodojo, bench.calvin, resourcerole.fine-tuning-source, datasource.simulation-data, datasource.robot-demonstrations, dataunit.episode, modality.language, alignment.cross-embodiment, action.cartesian-delta, action.gripper-command]
  - label: "Reasoning targets during Co-SFT · same CPT backbone and robot mixture · long, absent or compact targets"
    source: "§5.3, Table 5 and Fig. 18, PDF pp. 17–19, 37"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, probe.controlled-ablation, ablation.data-matched, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SPAR-9B · single-arm Franka · LIBERO-2000, LIBERO-Plus and LIBERO-Pro"
    source: "§2.1, §§5.1–5.3, Table 3, Appendix B, Fig. 18a, PDF pp. 4–5, 13–14, 17–18, 34–35, 37 and repository README, Supported Environments"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, armcount.single-arm, evalenv.simulation, sim.mujoco, bench.libero, bench.libero-pro, task.pick-and-place, task.grasping, modality.language, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, control.impedance-control, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "SPAR-9B · LIBERO-Pro perturbations · four-way macro average, unperturbed episodes excluded"
    source: "§5.1, Table 3 footnote, PDF pp. 13–14"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, bench.libero-pro, exposure.out-of-distribution, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "π0.5 · LIBERO and LIBERO-Pro reference results"
    source: "§5.1 and Table 3, PDF pp. 13–14"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, mechanism.flow-matching, evalenv.simulation, bench.libero, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "PEAR-27B · xhigh and low reasoning settings on LIBERO"
    source: "Table 3, §5.3, PDF pp. 14, 17"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, learning.online-rl, evalenv.simulation, bench.libero, bench.libero-pro, protocol.closed-loop-rollout, metric.success-rate]
  - label: "FDPO · 7-task pool · dual-arm ARX in RoboDojo · 328 Align Blocks and General Pickup episodes"
    source: "§3.3, §5.1, §5.4, Tables 6 and 11–12, PDF pp. 9–10, 13, 19–20, 34, 38"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, task.grasping, scenario.multi-stage, modality.language, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, unseen.unseen-layout, metric.success-rate, metric.training-time]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Binary and undiscounted progress RL · same seven tasks and initial SPAR-9B weights"
    source: "§5.4 and Table 6, PDF pp. 19–20"
    tags: [methodrole.baseline, modelname.qwen, learning.online-rl, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, probe.matched-baseline, metric.success-rate, metric.training-time]
  - label: "Multi-task FDPO · 9B and 27B · full RoboDojo and transfer to RoboTwin 2.0 and LIBERO"
    source: "Table 7 and §5.4, PDF pp. 20–21"
    tags: [methodrole.proposed-method, family.vlm, learning.online-rl, traincoverage.multi-task-training, evalenv.simulation, bench.robodojo, bench.robotwin-2-0, bench.libero, transfer.cross-embodiment-transfer, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, metric.success-rate]
  - label: "VLM retention · 16 benchmarks with 59,214 instances"
    source: "§5.1, Tables 4 and 9, PDF pp. 13, 16, 23"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, protocol.offline-evaluation, evalcoverage.multi-domain-evaluation, modality.language, family.vlm, metric.task-score]
  - label: "9B and 27B camera-to-JSON latency · RTX 5090D · batch one"
    source: "Fig. 7 and Table 10, PDF pp. 11–12, 24–25"
    tags: [methodrole.proposed-method, evalenv.software-benchmark, bench.libero, bench.robodojo, bench.robotwin-2-0, acceleration.caching, acceleration.quantization, acceleration.speculative-decoding, protocol.open-loop-prediction, metric.latency, metric.memory-footprint]
  - label: "BF16 HTTP serving · two GPUs for 9B, four GPUs for 27B"
    source: "Table 10, PDF p. 24"
    tags: [methodrole.baseline, evalenv.software-benchmark, bench.libero, bench.robodojo, bench.robotwin-2-0, protocol.open-loop-prediction, metric.latency]
  - label: "Post-RL SPAR-9B · five inference configurations · 2,000 LIBERO rollouts each"
    source: "§5.6 and Fig. 14c, PDF pp. 24–25"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, bench.libero, armcount.single-arm, acceleration.quantization, acceleration.caching, probe.controlled-ablation, protocol.closed-loop-rollout, scenario.long-horizon, metric.success-rate, metric.latency]
  - label: "Physical AgileX Piper · block regrasp, sandwich assembly, word spelling and rainbow sorting"
    source: "§§2.1, 4.2, 5.6, Figs. 7, 12, 15–16, PDF pp. 4–5, 11–12, 21, 25–27"
    tags: [methodrole.proposed-method, family.vlm, evalenv.real-robot, armcount.bimanual, task.pick-and-place, task.regrasping, task.assembly, scenario.tabletop, scenario.long-horizon, object.deformable-object, agent.failure-recovery, modality.language, action.cartesian-delta, action.gripper-command, frame.robot-base-frame, control.impedance-control, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo, metric.latency]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "SPAR code, example training runs, evaluation clients, 9B weights and subsets of the training data"
    source: "PDF p. 1, author repository README and Hugging Face SPAR collection, checked 2026-12-18"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.open-data, repro.evaluation-script, access.public-download]
figures:
  - image: "/paper/p/2612.22941/images/piper-rim.webp"
    alt:
      en: "A yellow M rests on the tray rim after release. The left gripper returns, grips it and releases it inside the slot."
      ko: "노란 M이 트레이 테두리에 걸리자 왼쪽 gripper가 돌아와 다시 집고 홈 안에 내려놓는다."
    caption:
      en: "Follow the orange gripper width trace at the two opening commands, T14 and T25. Both end at 8 cm. Compare the block in the next unobstructed view after each release."
      ko: "주황색 gripper 폭 곡선에서 T14와 T25의 열기 명령을 따라가면 모두 8 cm에 도달한다. 각각의 release 이후 팔이 비켜난 장면에서 M의 위치를 비교해 보자."
    locator: "Fig. 16a · PDF p. 27"
    source: "https://arxiv.org/pdf/2612.22941v1#page=27"
  - image: "/paper/p/2612.22941/images/fdpo.webp"
    alt:
      en: "Six stages of stacking bowls with simulator progress, its maximum, early stopping and turn-level credit."
      ko: "그릇 쌓기 여섯 단계의 simulator progress와 누적 최댓값, 조기 종료 시점과 턴별 credit."
    caption:
      en: "The dashed progress line falls at the fourth frame. The solid line holds at 0.75 through the regrasp. In panel c, a failed trial can still give positive credit to early turns."
      ko: "네 번째 장면에서 점선으로 표시한 progress가 떨어진다. 실선은 다시 잡을 때까지 0.75를 유지한다. 오른쪽 아래에는 실패한 시도에서도 앞선 턴이 받는 양의 credit이 보인다."
    locator: "Fig. 6 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.22941v1#page=10"
  - image: "/paper/p/2612.22941/images/inference.webp"
    alt:
      en: "Three camera views and measured state feed two kinds of cache, a mixed-precision decoder and the local robot controller."
      ko: "카메라 세 대의 영상과 측정 상태가 두 종류의 cache와 mixed-precision decoder를 거쳐 로컬 로봇 controller로 연결된다."
    caption:
      en: "Read left to right from the stored context to the JSON decoder. The bottom arrow returns fresh images and measured poses after a controller step."
      ko: "왼쪽의 이전 context에서 오른쪽의 JSON decoder까지 따라가 보자. 아래쪽 화살표는 controller가 동작을 마친 뒤 갱신한 영상과 측정 pose가 다음 턴에 들어가는 경로다."
    locator: "Fig. 7 · PDF p. 11"
    source: "https://arxiv.org/pdf/2612.22941v1#page=11"
  - image: "/paper/p/2612.22941/images/latency.webp"
    alt:
      en: "A latency breakdown across inference configurations, a 40-turn trace and closed-loop success for five precision settings."
      ko: "Inference 구성별 latency, 40턴 동안의 추이, 다섯 가지 정밀도 설정에서의 closed-loop success rate."
    caption:
      en: "In panel a, bars show three-suite mean latency and diamonds mark single-arm latency. In panel c, diamonds now mark LIBERO-10 success, which falls most under uniform four-bit quantization."
      ko: "왼쪽 막대는 세 suite 평균 latency, 마름모는 단일 팔 latency다. 오른쪽 아래의 마름모는 LIBERO-10 success rate로 의미가 바뀐다. 전체를 4-bit로 바꿨을 때 하락 폭이 가장 크다."
    locator: "Fig. 14 · PDF p. 24"
    source: "https://arxiv.org/pdf/2612.22941v1#page=24"
---

## At a Glance

- **Problem.** A vision-language model can describe a grasp for several seconds while the arm waits. Cutting the reasoning budget of the earlier PEAR-27B agent dropped LIBERO success from 74.4% to 21.9%.
- **Contribution.** SPAR teaches a Qwen model to turn camera images, measured robot state and an instruction directly into one relative end-effector target using its existing vocabulary.
- **Novelty.** Training pairs short descriptions of metric motion with direct JSON examples. During reinforcement learning, repeating a lost stage earns no fresh progress bonus.
- **Evidence.** With zero reasoning tokens, SPAR-9B solved 1,991 of 2,000 LIBERO episodes. On a single RTX 5090D, inference averaged 148.7 ms per action across three simulation suites.
- **Limitation.** The fastest median comes from a two-camera simulation. The physical demonstrations show specific recoveries but give no estimate of how frequently they work.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why did the left arm reach for M twice?

The goal is to set the yellow M inside the left end of a white tray. At turn 14 of a physical AgileX Piper run, the left gripper opens to 8 cm. At turn 25 it opens to exactly the same width. Only the second release leaves the letter in the slot. What information let the robot try again? [Physical sequence, Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

The model gets a synchronized 640 × 480 RGB image from each of three cameras, one looking over the table and one on each wrist. A text message gives the measured pose and jaw opening of both arms. The initial instruction defines the base axes, with positive x forward, y left and z up. For each arm the answer contains three translations in centimeters, three Euler angle changes in radians and one change in gripper width in centimeters. That makes 14 numbers for the pair. In Fast mode the reasoning field is empty. Qwen predicts the JSON tokens with its usual language output layer. [Input and output, Eq. 1](https://arxiv.org/pdf/2612.22941v1#page=4) · [Piper hardware, §4.2](https://arxiv.org/pdf/2612.22941v1#page=12) · [Prompt, Appendix B](https://arxiv.org/pdf/2612.22941v1#page=35)

The controller adds each change to the latest **measured** state. A local inverse kinematics solver maps the end-effector target to joint motion. An impedance controller tracks a straight translation and a smoothly interpolated rotation until it reaches the target or contact stops progress. Only then does the system capture the next observation. At turn 7 the requested change in width is −8 cm from an opening of 8 cm. The jaws stop around the block at 4.1 cm. Adding 3.9 cm to that measurement on turn 14 opens them fully. Adding the same amount to the previous target of zero would have left the commanded aperture smaller than the measured grasp. [Tracking, §2.1](https://arxiv.org/pdf/2612.22941v1#page=5) · [Commands and telemetry, Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

At turn 16 the retreating arm exposes the yellow block balanced on the raised rim of the tray. The authors report a left end-effector height of 5.8 cm at inspection. The arm descends again and closes around M at turn 18, this time measuring 4.2 cm. A 3.8 cm opening command releases it inside the slot at turn 25. By turn 35 the gripper has withdrawn to 16.3 cm and the block remains seated. This is the end of the 36-turn trace. Both openings accomplished their local goal. The image after withdrawal distinguishes the two outcomes. The images and telemetry do not reveal the policy’s internal rule for retrying. The authors list force and tactile feedback as future work. [Outlook, §7](https://arxiv.org/pdf/2612.22941v1#page=29) · [§5.6](https://arxiv.org/pdf/2612.22941v1#page=25) · [Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

### How does a demonstration become one prediction?

An operator can move continuously while the model sees only selected poses. Joining two distant points on a curved approach by a straight line could take the arm through an obstacle. SPAR converts 15–30 Hz logs into longer moves by extending each segment while intermediate points remain close to the line between its ends. The usual tolerance is 0.5 cm, relaxed to 1 cm on field logs. Intermediate rotations must stay within 0.1 rad of spherical interpolation. Choosing the nearest equivalent Euler representation avoids fictitious half-turns. A gripper transition ends the segment. Because measured closure can lag the command, the pipeline moves the label back to the onset of finger motion, within 1.5 seconds. Simulation examples must still solve the task when replayed through the controller. [Fig. 2 and §2.2](https://arxiv.org/pdf/2612.22941v1#page=5) · [Replay and alignment](https://arxiv.org/pdf/2612.22941v1#page=6)

About 500,000 physical trajectories across seven platforms supply roughly 16 billion unique robot tokens. During continual pre-training these mix with general vision and language examples for about 45 billion tokens in total. The model learns short control sequences, infers a movement from before and after views, predicts three or four future targets and pairs a gripper pixel with a 3D displacement. Later sampling favors three-camera, two-arm setups. The vision encoder learns at one quarter of the language model’s rate. [Table 2](https://arxiv.org/pdf/2612.22941v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.22941v1#page=8)

Joint supervised fine-tuning, or Co-SFT, fits up to 200 turns in about 278,000 tokens. The model sees images of contact stalls, but the stalled answers contribute no cross-entropy loss. General examples occupy 8–16% of the mixture to keep skills like pointing at a requested pixel. In LIBERO, the ketchup bottle illustrates why a short training explanation can help. At turn 4, the open gripper approaches by (−0.2, −2.0, −6.9) cm. At turn 7 it lifts by (+0.5, +1.8, +7.4) cm with its jaws closed. Both commands specify zero width change. A short training label ties that identical number to the phase and current hand state. The model also trains on direct answers so it can omit the explanation during control. [Fig. 5](https://arxiv.org/pdf/2612.22941v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.22941v1#page=18) · [Fig. 18a](https://arxiv.org/pdf/2612.22941v1#page=37)

### How can the robot learn to recover without earning extra rewards for dropping things?

{% assign reward_figure = page.figures[1] %}
{% include paper-figure.html figure=reward_figure lang="en" %}

Consider a separate simulation in which the robot stacks bowls. The simulator assigns progress *p* between 0 and 1. Frontier-Discounted Policy Optimization (FDPO) remembers the highest value reached so far, *m*. Each turn earns half the increase in *m* and pays half of any decrease in *p*. Success adds one at termination. Applying this rule to Fig. 6, lifting the second bowl from 0.50 to 0.75 earns 0.125. Slipping back to 0.50 costs 0.125. Recovering to 0.75 earns zero immediately. Stacking the bowl raises the maximum to 1 and earns 0.125 plus the terminal reward. Because future rewards flow back with a discount of 0.94 per turn, a regrasp that enables completion can still be valuable. [Eq. 3 and Fig. 6](https://arxiv.org/pdf/2612.22941v1#page=10) · [Settings, Appendix E](https://arxiv.org/pdf/2612.22941v1#page=38)

Eight rollouts start from the same scene. A group of eight failures can still teach the policy if their maximum progress differs. Each trajectory contributes equally to the group mean of discounted returns, so a long stall cannot dominate through its token count. Subtracting that mean and dividing by a scale bounded below by half the batch standard deviation gives each turn its advantage. A clipped policy update favors tokens from above-average turns while a KL penalty of 0.01 limits drift from Co-SFT. Training ends a rollout after 24 turns without a new maximum on tasks that report progress. Tasks that reveal only terminal success bypass this rule. [Eq. 2](https://arxiv.org/pdf/2612.22941v1#page=9) · [Eq. 4](https://arxiv.org/pdf/2612.22941v1#page=10) · [Eqs. 5–6 and stopping rules](https://arxiv.org/pdf/2612.22941v1#page=38)

### What can be reused after the camera view changes?

{% assign engine_figure = page.figures[2] %}
{% include paper-figure.html figure=engine_figure lang="en" %}

At each turn boundary the 9B engine saves the state of 24 recurrent layers alongside the key and value caches of eight attention layers. It can process the new views while reusing the prefix. Every eight steps it retains the first view and six most recent visual turns, keeping older state and action text. The decoder preloads the fixed JSON header up to the first coordinate separator. A suffix tree built from the episode proposes recurring token sequences that the model checks in parallel. The engine fuses 32 layers in one GPU launch and uses four-bit weights in the feed-forward projections while retaining higher precision in recurrent and attention blocks. [Fig. 7 and §4.1](https://arxiv.org/pdf/2612.22941v1#page=11) · [Precision choices](https://arxiv.org/pdf/2612.22941v1#page=12)

The word *speculation* can refer to different parts of a robot loop. [SpecRUA’s bottle example](/paper/p/2612.14929/) shows how an agent can choose the next visual queries while the arm moves and answer them after the lift. SPAR speculates on the next tokens within a single reply. The next camera measurement still follows the motion.

## Evidence

### What changes when reasoning disappears at test time?

In the controlled Co-SFT experiment, the starting backbone and seven-source mixture stay fixed. All three policies execute without a reasoning trace. Training on roughly 70 tokens of visual description per turn gives 80.10% LIBERO success. Omitting robot reasoning targets entirely gives 68.12%. About 22 tokens describing the phase and metric motion give 87.00%, a gain of 18.88 percentage points over omission on the 2,000-episode benchmark. This experiment changes the content and length of supervision together. The final model below also uses a broader Co-SFT recipe and online RL. [Table 5](https://arxiv.org/pdf/2612.22941v1#page=18) · [Table 8](https://arxiv.org/pdf/2612.22941v1#page=22)

| Evaluation | Sample and metric | SPAR-9B Fast | SPAR-9B Think |
| --- | --- | ---: | ---: |
| Simulation · LIBERO, single Franka | 40 tasks × 50 episodes, success | 99.55% | 99.15% |
| Simulation · LIBERO-Plus | 1,400 episodes, seven perturbations, success | 89.64% | 89.71% |
| Simulation · LIBERO-Pro | 1,510 perturbed episodes, mean over four shifts | 80.25% | 78.11% |
| Offline · general and embodied VLM tasks | 59,214 examples, mean accuracy across 16 benchmarks | 73.00% | 73.25% |

Fast solves eight more of the 2,000 LIBERO trials, 1,991 versus 1,983. Think has a 0.07 percentage point edge on Plus. Pro averages language, object, swap and task changes equally and excludes unchanged cases. The π0.5 reference reaches 96.90% on LIBERO and 53.30% on Pro. The gap widens under those shifts, although the models also differ in training data and architecture. On the offline battery the base Qwen3.5-9B scores 68.16%. [Protocols, §5.1](https://arxiv.org/pdf/2612.22941v1#page=13) · [Table 3](https://arxiv.org/pdf/2612.22941v1#page=14) · [Table 9](https://arxiv.org/pdf/2612.22941v1#page=23)

The figures above follow v1. The authors’ [checkpoint collection](https://huggingface.co/collections/manyuan97/spar) lists 99.50% on LIBERO and 79.15% on Pro for the downloadable Fast model. The listing leaves the reason for the discrepancy open. A reproduction should identify the checkpoint used.

### Does the reward comparison hold at the same number of updates?

The authors start three runs from the same 9B checkpoint, using seven bimanual tasks in 128 parallel Isaac Sim environments. RoboDojo-2 tests a dual-arm ARX with head and wrist cameras on 328 Align Blocks and General Pickup episodes. At 30 updates, progress RL reaches 75.84% in 6.1 hours, binary RL 81.04% in 11.4 hours and FDPO 84.10% in 8.4 hours. FDPO leads binary RL by 3.06 percentage points, although equal update counts cost different amounts of time. [§5.4](https://arxiv.org/pdf/2612.22941v1#page=19) · [Table 6](https://arxiv.org/pdf/2612.22941v1#page=20)

At 40 updates and 11 hours FDPO reaches 87.46% on those two tasks while its seven-task result falls from 33.3% to 25.8%. A separate run starting from broader supervision reaches 12.27% over roughly 2,100 held-out episodes spanning 54 tasks, with at least one success on 24 tasks. The 27B variant reaches 16.20% and 26 tasks. These denominators explain why a score near 90% on two tasks can coexist with many tasks still unsolved. [Tables 6–7](https://arxiv.org/pdf/2612.22941v1#page=20)

### Which clock gives 92 milliseconds?

{% assign timing_figure = page.figures[3] %}
{% include paper-figure.html figure=timing_figure lang="en" %}

The 92 ms figure is the median time to generate one action after warm-up on two-camera LIBERO. The 148.7 ms figure averages every turn across three suites, including the first pass over the prompt and images. The three medians cannot reconstruct that mean. Both measurements use SPAR-9B with batch size one and zero reasoning tokens. [Table 10 and its footnote](https://arxiv.org/pdf/2612.22941v1#page=24)

| Setting | Timed quantity | Reported time |
| --- | --- | ---: |
| Three simulation suites · two RTX 5090D cards, BF16 HTTP without prefix caching | Mean camera-to-JSON time | 1,822.9 ms |
| Same suites · one RTX 5090D, final engine | Mean camera-to-JSON time | 148.7 ms |
| LIBERO / RoboDojo / RoboTwin 2.0 · one GPU | Steady-state median for each suite | 92.0 / 176.0 / 175.0 ms |
| Closed-loop LIBERO simulation · one GPU, temperature 0.2 | Median step during the precision audit | 156.3 ms |
| Physical Piper · three cameras | Reported median range | 267.9–292.9 ms |
| Physical Piper · 122-turn rainbow sorting example | Time per turn in this sequence | 349 ms |

Dividing the two means gives the reported 12.26× speedup. GPU count, serving protocol, caching, decoding and precision all change. The ratio measures the complete system change. For the 27B model the final single-card mean is 551.8 ms. On the physical robot, arranging five colors in the required order describes the outcome of one sequence. The paper supplies no repeated-trial success rate for that setup. [§5.6](https://arxiv.org/pdf/2612.22941v1#page=25) · [Fig. 15a](https://arxiv.org/pdf/2612.22941v1#page=26)

In a separate closed-loop simulation the authors ran five precision settings for 2,000 episodes each. Cached BF16 achieved 98.70% success, the fused engine 97.80% and uniform four-bit inference 95.95%. On 50-turn LIBERO-10 the latter two diverged further, 94.80% versus 90.80%. The authors attribute the difference to rounding errors accumulating in recurrent state. A one-step action error measured against BF16 misses the way a small deviation can change the next image and every decision that follows. [Fig. 14c](https://arxiv.org/pdf/2612.22941v1#page=24) · [Closed-loop audit, §5.6](https://arxiv.org/pdf/2612.22941v1#page=25)

## Further Analysis

For a fast controller that must correct a misplaced object, the design worth carrying over is to reuse model state while requesting a fresh observation after each move.

**Limitation (my reading).** The M sequence shows a retry after the arm clears the view, but it leaves open how often the same model would recover with the block partly hidden. [Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

**Proposed check.** Repeat the same rim placements with the same checkpoint and motion limits, alternating a fresh post-release image with a replay of the pre-release image while keeping measured pose feedback live. Compare correctly seated blocks per attempt and time to the first corrective movement.

### Related Papers

- [How Fast-RUA shortens the time to a robot tool call](/paper/p/2612.06021/)
- [What Lento 1.0 measures as time per action](/paper/p/2612.18627/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Vision-language model이 물체를 집는 방법을 몇 초씩 설명하는 동안 팔은 기다린다. 기존 PEAR-27B에서 추론에 쓸 토큰을 줄이면 LIBERO success rate가 74.4%에서 21.9%로 떨어졌다.
- **기여.** SPAR는 카메라 영상, 로봇의 측정 상태, 언어 지시를 받은 Qwen이 기존 어휘로 다음 end-effector의 상대 목표 한 개를 직접 출력하도록 학습한다.
- **Novelty.** 움직일 방향과 거리를 짧게 설명하는 예시와 JSON을 바로 출력하는 예시를 함께 학습한다. Reinforcement learning에서는 이미 달성한 단계로 복귀할 때 진행 보상을 중복 지급하지 않는다.
- **검증.** 추론 서술을 생략한 SPAR-9B가 LIBERO 2,000회 중 1,991회 성공했다. RTX 5090D 한 장에서 세 시뮬레이션 suite를 합쳐 동작당 inference 평균 148.7 ms를 기록했다.
- **한계.** 가장 짧은 중앙값은 카메라 두 대를 쓰는 시뮬레이션에서 나왔다. 실물 시연에서는 오류를 복구한 과정을 볼 수 있지만 같은 문제가 생겼을 때 얼마나 자주 복구하는지는 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 왼팔은 왜 M을 두 번 집었을까?

목표는 노란 M 블록을 흰색 트레이 왼쪽 끝의 홈 안에 넣는 것이다. 실물 AgileX Piper의 14번째 턴에 왼쪽 gripper가 8 cm까지 벌어진다. 25번째 턴에도 정확히 같은 폭으로 벌어진다. M이 홈에 들어간 것은 두 번째로 놓았을 때다. 첫 번째에 놓은 블록을 다시 집을 수 있었던 단서는 어디에 있었을까? [실물 실행 장면, Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

모델은 테이블 전체를 보는 카메라 한 대와 양쪽 손목의 카메라 두 대에서 같은 시각의 640 × 480 RGB 영상을 받는다. 텍스트에는 양팔의 현재 pose와 gripper가 벌어진 폭을 실측한 값이 들어간다. 첫 지시에서 로봇의 base frame을 기준으로 +x는 앞, +y는 왼쪽, +z는 위라고 정해 준다. 출력은 한 팔당 cm 단위의 이동량 세 개, rad 단위의 Euler angle 변화량 세 개, cm 단위의 gripper 폭 변화량 한 개다. 양팔을 합치면 14개 숫자다. Fast 모드에서 추론 문장을 담는 필드는 비어 있다. Qwen은 평소 언어를 생성하는 출력층으로 JSON 토큰을 예측한다. [입출력 정의, Eq. 1](https://arxiv.org/pdf/2612.22941v1#page=4) · [Piper 구성, §4.2](https://arxiv.org/pdf/2612.22941v1#page=12) · [프롬프트, Appendix B](https://arxiv.org/pdf/2612.22941v1#page=35)

Controller는 각 변화량을 가장 최근의 **측정값**에 더한다. 로컬 inverse kinematics solver가 end-effector의 목표 pose를 관절 동작으로 바꾼다. 위치는 직선으로, 회전은 두 자세 사이를 부드럽게 보간하며 impedance controller가 이 경로를 따라간다. 목표에 도달하거나 접촉 때문에 더 나아가지 못하면 다음 관측을 받는다. 7번째 턴에 8 cm 벌어진 gripper에 −8 cm 명령을 냈지만 M이 끼면서 실제로는 4.1 cm에서 멈춘다. 14번째 턴에 그 측정값에 3.9 cm를 더하면 8 cm까지 온전히 열린다. 같은 값을 앞서 내린 목표인 0 cm에 더했다면 블록을 쥔 폭보다 좁은 3.9 cm가 다음 목표가 됐을 것이다. [제어 방식, §2.1](https://arxiv.org/pdf/2612.22941v1#page=5) · [명령과 실측값, Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

16번째 턴에 팔을 들어 올리자 트레이의 튀어나온 테두리에 걸쳐 있는 노란 블록이 보인다. 논문에 따르면 이때 왼쪽 end-effector의 높이는 5.8 cm다. 팔이 다시 내려와 18번째 턴에 M을 잡는다. 두 번째로 쥐었을 때 측정한 폭은 4.2 cm다. 25번째 턴에 3.8 cm만큼 더 열어 M을 홈 안에 내려놓는다. 35번째 턴에 gripper가 16.3 cm까지 물러난 뒤에도 블록은 홈 안에 남아 있다. 여기서 총 36턴의 기록이 끝난다. 두 번 모두 gripper를 열라는 명령 자체는 달성했다. 두 결과를 구별할 단서는 팔이 비켜난 뒤의 영상에 있다. 논문이 공개한 영상과 측정 기록만으로는 policy가 재시도를 결정한 내부 규칙까지 알 수 없다. 저자들은 힘과 촉각 피드백을 후속 과제로 제시했다. [후속 과제, §7](https://arxiv.org/pdf/2612.22941v1#page=29) · [§5.6](https://arxiv.org/pdf/2612.22941v1#page=25) · [Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

### 연속으로 기록한 시연에서 한 턴의 정답을 어떻게 만들까?

조작자는 팔을 연속으로 움직이지만 모델에는 선별한 자세만 보여 준다. 장애물을 돌아가는 경로에서 멀리 떨어진 두 지점을 직선으로 이으면 도중에 장애물과 부딪힐 수 있다. SPAR는 15–30 Hz로 기록한 시연에서 한 동작으로 묶을 구간을 조금씩 늘리면서 중간 위치들이 양 끝점을 이은 직선에서 얼마나 벗어나는지 확인한다. 허용 거리는 보통 0.5 cm이고 현장에서 기록한 데이터에는 1 cm를 쓴다. 중간 회전도 구면 보간으로 얻은 자세에서 0.1 rad 이내여야 한다. 같은 방향을 나타내는 Euler angle 표현 중 직전 값과 가까운 쪽을 골라 실제로는 없었던 반 바퀴 회전이 기록되는 현상을 줄인다. Gripper가 열리거나 닫힐 때는 구간을 나눈다. 닫힘이 명령보다 늦게 관측되므로 손가락이 움직이기 시작한 시점까지 최대 1.5초 거슬러 올라가 정답을 붙인다. 시뮬레이션 데이터는 이렇게 만든 동작을 controller로 다시 실행해 task를 성공하는지도 확인한다. [Fig. 2와 §2.2](https://arxiv.org/pdf/2612.22941v1#page=5) · [시점 정렬과 replay](https://arxiv.org/pdf/2612.22941v1#page=6)

실물 7개 플랫폼에서 얻은 약 50만 trajectory를 변환하면 로봇 데이터만 약 160억 토큰이다. Continual pre-training에서는 여기에 일반 시각·언어 예시를 섞어 합계 약 450억 토큰을 학습한다. 모델은 짧은 구간의 제어를 익히고, 전후 영상을 보고 그 사이에 일어난 동작을 역으로 추정한다. 한 관측에서 앞으로의 목표 3~4개를 내다보거나 화면 속 gripper의 픽셀 좌표와 3D 이동량을 함께 맞히는 과제도 푼다. 학습 후반에는 카메라 세 대를 쓰는 양팔 장비의 예시를 더 많이 뽑는다. Vision encoder의 learning rate는 언어 모델의 4분의 1이다. [Table 2](https://arxiv.org/pdf/2612.22941v1#page=6) · [Fig. 4](https://arxiv.org/pdf/2612.22941v1#page=8)

여러 과제를 함께 지도학습하는 Co-SFT에서는 약 27만 8천 토큰에 최대 200턴을 담는다. 접촉으로 움직임이 막힌 장면도 모델에 보여 주되 그때의 답은 cross-entropy loss에서 제외한다. 지시한 픽셀을 찾아 가리키는 능력 등을 유지하기 위해 일반 시각·언어 예시를 8–16% 섞는다. LIBERO의 케첩병 예시를 보면 학습할 때 짧은 설명을 붙이는 이유를 이해할 수 있다. 4번째 턴에는 gripper를 연 채 (−0.2, −2.0, −6.9) cm만큼 접근한다. 7번째 턴에는 닫은 채 (+0.5, +1.8, +7.4) cm만큼 들어 올린다. 두 명령 모두 폭 변화량은 0이다. 짧은 설명은 같은 숫자를 작업 단계와 현재 gripper 상태에 연결해 준다. 설명 없이 바로 답하는 예시도 함께 학습해 실제 제어에서는 설명을 생략할 수 있다. [Fig. 5](https://arxiv.org/pdf/2612.22941v1#page=9) · [Table 5](https://arxiv.org/pdf/2612.22941v1#page=18) · [Fig. 18a](https://arxiv.org/pdf/2612.22941v1#page=37)

### 물체를 떨어뜨렸다 다시 잡는 동작에 보상을 거듭 주지 않고 복구를 가르칠 수 있을까?

{% assign reward_figure = page.figures[1] %}
{% include paper-figure.html figure=reward_figure lang="ko" %}

별도의 시뮬레이션 과제인 그릇 쌓기를 보자. Simulator가 현재 진행도 *p*를 0과 1 사이의 값으로 준다. Frontier-Discounted Policy Optimization(FDPO)은 지금까지 달성한 최고 진행도 *m*을 기억한다. 매 턴 *m*이 늘어난 양의 절반을 보상으로 주고, *p*가 떨어지면 하락 폭의 절반을 뺀다. 마지막에 성공하면 1을 추가한다. 이 규칙을 Fig. 6에 적용해 보면 두 번째 그릇을 들어 0.50에서 0.75로 올라갈 때 보상은 0.125다. 미끄러져 0.50으로 돌아가면 0.125를 잃는다. 다시 잡아 0.75로 복귀하는 순간의 보상은 0이다. 그릇을 쌓아 최고치가 1로 오르면 0.125에 성공 보상을 더해 받는다. 뒤에 얻은 보상도 턴당 0.94의 할인율을 적용해 앞선 동작에 반영하므로, 완수로 이어지는 재파지는 여전히 가치가 있다. [Eq. 3과 Fig. 6](https://arxiv.org/pdf/2612.22941v1#page=10) · [설정값, Appendix E](https://arxiv.org/pdf/2612.22941v1#page=38)

같은 장면에서 rollout 여덟 개를 시작한다. 여덟 개가 모두 실패해도 도달한 최고치가 다르면 학습에 쓸 수 있다. 할인한 누적 보상인 return의 그룹 평균을 낼 때는 trajectory마다 같은 가중치를 준다. 오랫동안 멈춰 있던 시도가 토큰 수가 많다는 이유로 평균을 좌우하는 일을 피한다. 각 턴의 return에서 그룹 평균을 빼고, batch 표준편차의 절반을 하한으로 둔 표준편차로 나누면 그 턴의 advantage가 된다. 평균보다 높은 턴의 토큰을 선택할 확률이 커지도록 policy를 업데이트하면서 확률비를 clipping하고, 계수 0.01의 KL penalty로 Co-SFT 모델에서 지나치게 멀어지는 것을 막는다. 진행도를 제공하는 학습 과제에서 24턴 연속으로 최고치를 경신하지 못하면 rollout을 끝낸다. 마지막에 성공 여부만 알려 주는 과제에는 이 규칙을 적용하지 않는다. [Eq. 2](https://arxiv.org/pdf/2612.22941v1#page=9) · [Eq. 4](https://arxiv.org/pdf/2612.22941v1#page=10) · [Eqs. 5–6과 종료 규칙](https://arxiv.org/pdf/2612.22941v1#page=38)

### 카메라 영상이 바뀌어도 재사용할 수 있는 계산은 무엇일까?

{% assign engine_figure = page.figures[2] %}
{% include paper-figure.html figure=engine_figure lang="ko" %}

9B inference 엔진은 매 턴 경계에서 recurrent layer 24개의 상태와 attention layer 8개의 key와 value를 함께 저장한다. 다음 턴에는 이전 prefix를 재사용하면서 새 영상만 처리할 수 있다. 8턴마다 첫 장면과 최근 여섯 턴의 영상은 남기고 그 사이의 오래된 기록은 상태와 동작을 담은 텍스트로 유지한다. Decoder는 첫 좌표값 직전까지 반복되는 JSON 형식을 미리 채운다. 해당 episode에서 만든 suffix tree가 반복될 만한 토큰 묶음을 제안하면 모델이 한꺼번에 검증한다. 32개 layer의 연산은 GPU에서 한 번에 실행한다. Feed-forward 부분의 가중치는 4-bit로 줄이되 recurrent block과 attention block에는 더 높은 정밀도를 유지한다. [Fig. 7과 §4.1](https://arxiv.org/pdf/2612.22941v1#page=11) · [정밀도 선택](https://arxiv.org/pdf/2612.22941v1#page=12)

같은 *speculation*이라는 용어도 로봇 제어의 어느 부분을 미리 계산하는지에 따라 의미가 달라진다. [SpecRUA의 소스병 사례](/paper/p/2612.14929/)에서는 팔을 움직이는 동안 다음 장면에서 무엇을 찾을지 고르고, 병을 들어 올린 뒤에 답을 구한다. SPAR가 미리 예측하는 대상은 하나의 응답 안에서 이어질 토큰이다. 다음 카메라 관측을 받는 시점은 여전히 동작이 끝난 뒤다.

## 검증 결과

### 추론 서술을 없애는 시점이 왜 중요할까?

Co-SFT 통제 실험에서는 출발하는 backbone과 일곱 출처의 데이터 구성을 고정했다. 세 policy 모두 실행할 때는 추론 문장을 쓰지 않는다. 학습할 때 턴당 약 70토큰으로 장면을 길게 묘사해 주면 LIBERO success rate는 80.10%다. 로봇 동작에 대한 추론 서술을 학습에서 완전히 빼면 68.12%다. 작업 단계와 실제 이동량을 약 22토큰으로 가르치면 87.00%로, 같은 2,000회 평가에서 서술을 뺀 조건보다 18.88%p 높다. 이 비교에서는 정답 문장의 길이와 내용이 함께 바뀐다. 아래의 최종 모델에는 더 다양한 과제를 쓰는 Co-SFT와 online RL도 적용했다. [Table 5](https://arxiv.org/pdf/2612.22941v1#page=18) · [Table 8](https://arxiv.org/pdf/2612.22941v1#page=22)

| 평가 | 표본과 지표 | SPAR-9B Fast | SPAR-9B Think |
| --- | --- | ---: | ---: |
| 시뮬레이션 · LIBERO, 단일 Franka | 40개 task × 50회, success rate | 99.55% | 99.15% |
| 시뮬레이션 · LIBERO-Plus | 일곱 종류의 교란, 1,400회 success rate | 89.64% | 89.71% |
| 시뮬레이션 · LIBERO-Pro | 교란을 준 1,510회, 네 조건별 success rate의 평균 | 80.25% | 78.11% |
| 오프라인 · 일반 및 embodied VLM 과제 | 59,214개 예시, 16개 benchmark 정확도의 평균 | 73.00% | 73.25% |

LIBERO 2,000회에서 Fast는 1,991회, Think는 1,983회 성공해 Fast가 8회 앞섰다. Plus에서는 Think가 0.07%p 높다. Pro에서는 변화가 없는 조건을 제외한 뒤 언어, 물체, 위치 교환, 과제 변경 네 가지에 같은 가중치를 준다. 비교군 π0.5는 LIBERO에서 96.90%, Pro에서 53.30%를 기록했다. 교란 조건에서 격차가 더 벌어지지만 두 모델의 학습 데이터와 구조에도 차이가 있다. 오프라인 평가에서 출발점인 Qwen3.5-9B의 평균 정확도는 68.16%다. [평가 방식, §5.1](https://arxiv.org/pdf/2612.22941v1#page=13) · [Table 3](https://arxiv.org/pdf/2612.22941v1#page=14) · [Table 9](https://arxiv.org/pdf/2612.22941v1#page=23)

위 수치는 논문 v1을 기준으로 삼았다. 저자가 공개한 [checkpoint 목록](https://huggingface.co/collections/manyuan97/spar)에는 내려받을 수 있는 Fast 모델의 성적이 LIBERO 99.50%, Pro 79.15%로 적혀 있다. 목록만으로는 논문과 수치가 다른 이유를 알 수 없다. 재현할 때는 사용한 checkpoint를 함께 밝혀야 한다.

### 업데이트 횟수를 맞춰도 보상 방식에 따른 차이가 날까?

저자들은 같은 9B checkpoint에서 출발해 Isaac Sim 환경 128개를 병렬로 돌리며 양팔 과제 일곱 개를 학습했다. RoboDojo-2 평가는 머리와 손목에 카메라를 단 양팔 ARX로 Align Blocks와 General Pickup을 합쳐 328회 실시한다. 30회 업데이트 시점에 progress RL은 6.1시간에 75.84%, binary RL은 11.4시간에 81.04%, FDPO는 8.4시간에 84.10%를 기록했다. FDPO가 binary RL보다 3.06%p 높았다. 업데이트 횟수가 같아도 소요 시간은 서로 다르다. [§5.4](https://arxiv.org/pdf/2612.22941v1#page=19) · [Table 6](https://arxiv.org/pdf/2612.22941v1#page=20)

FDPO를 11시간 동안 40회 업데이트하면 두 과제의 점수는 87.46%까지 오르지만 일곱 과제 점수는 33.3%에서 25.8%로 떨어진다. 더 다양한 과제를 지도학습한 뒤 시작한 별도 실험에서는 학습에서 보지 못한 물체 배치를 사용해 54개 과제를 약 2,100회 평가했다. 9B의 전체 success rate는 12.27%이고 한 번이라도 성공한 과제는 24개였다. 27B는 각각 16.20%와 26개다. 두 과제에서 90%에 가까운 결과와 여전히 한 번도 풀지 못한 과제가 많다는 결과가 함께 나오는 이유는 평가 범위에 있다. [Tables 6–7](https://arxiv.org/pdf/2612.22941v1#page=20)

### 92 ms는 어느 구간을 잰 시간일까?

{% assign timing_figure = page.figures[3] %}
{% include paper-figure.html figure=timing_figure lang="ko" %}

92 ms는 카메라 두 대를 쓰는 LIBERO에서 초기 처리가 끝난 뒤 동작 하나를 생성하는 데 걸린 시간의 중앙값이다. 148.7 ms는 세 suite의 모든 턴을 모아 첫 프롬프트와 영상을 처리하는 시간까지 포함해 구한 평균이다. 세 중앙값을 가지고 이 평균을 복원할 수는 없다. 두 수치 모두 SPAR-9B를 batch size 1로 실행하고 추론 서술에 쓰는 토큰은 0개로 둔 조건이다. [Table 10과 표 아래의 집계 기준](https://arxiv.org/pdf/2612.22941v1#page=24)

| 환경 | 측정 기준 | 보고 시간 |
| --- | --- | ---: |
| 시뮬레이션 세 suite · RTX 5090D 두 장, prefix cache 없는 BF16 HTTP | 카메라 입력부터 JSON 출력까지의 평균 | 1,822.9 ms |
| 같은 세 suite · RTX 5090D 한 장, 최종 엔진 | 카메라 입력부터 JSON 출력까지의 평균 | 148.7 ms |
| LIBERO / RoboDojo / RoboTwin 2.0 · GPU 한 장 | 초기 처리 이후 suite별 중앙값 | 92.0 / 176.0 / 175.0 ms |
| LIBERO closed-loop 시뮬레이션 · GPU 한 장, temperature 0.2 | 정밀도 평가 중 한 step의 중앙값 | 156.3 ms |
| 실물 Piper · 카메라 세 대 | 저자가 보고한 중앙값 범위 | 267.9–292.9 ms |
| 실물 Piper · 122턴에 걸친 색 정렬 사례 | 해당 실행의 턴당 시간 | 349 ms |

두 평균의 비율을 구하면 논문이 보고한 12.26배가 나온다. GPU 수, serving 방식, cache, decoding, 정밀도가 함께 바뀌었으므로 이 배율은 시스템 전체를 바꾼 효과다. 27B 모델의 최종 단일 GPU 평균은 551.8 ms다. 실물 로봇이 다섯 색을 순서대로 정렬한 것은 한 번의 실행에서 얻은 결과다. 논문에는 같은 조건에서 반복해 측정한 success rate가 없다. [§5.6](https://arxiv.org/pdf/2612.22941v1#page=25) · [Fig. 15a](https://arxiv.org/pdf/2612.22941v1#page=26)

시뮬레이션에서 매번 관측을 갱신하며 정밀도 설정 다섯 가지를 각각 2,000회 평가했다. Cache를 적용한 BF16은 98.70%, 연산을 통합한 최종 엔진은 97.80%, 전체를 4-bit로 바꾼 설정은 95.95% 성공했다. 50턴 길이의 LIBERO-10에서는 뒤의 두 조건이 94.80%와 90.80%로 더 벌어졌다. 저자들은 recurrent state에 반올림 오차가 누적되는 현상으로 해석한다. BF16 대비 한 동작의 오차만 재면 작은 차이가 다음 영상을 바꾸고, 그 영상이 다시 이후의 판단을 바꾸는 효과를 놓치게 된다. [Fig. 14c](https://arxiv.org/pdf/2612.22941v1#page=24) · [Closed-loop 평가, §5.6](https://arxiv.org/pdf/2612.22941v1#page=25)

## 추가 분석

잘못 놓은 물체를 신속히 바로잡는 제어기에 가져올 설계는 모델의 이전 계산을 재사용하면서도 동작이 끝날 때마다 관측을 새로 받는 방식이다.

**한계(필자의 판단).** M을 놓은 사례에서는 팔이 시야를 벗어난 뒤 다시 집는 과정을 볼 수 있지만, 블록이 일부 가려져 있을 때 같은 모델이 얼마나 자주 복구하는지는 알 수 없다. [Fig. 16a](https://arxiv.org/pdf/2612.22941v1#page=27)

**확인 제안.** 같은 checkpoint와 동작 제한으로 블록이 테두리에 걸린 상황을 반복하되, pose 측정값은 계속 갱신하고 영상만 놓은 뒤 새로 받은 경우와 놓기 직전 영상을 다시 보여 준 경우로 나눈다. 시도 중 홈 안에 제대로 놓은 비율과 첫 교정 동작까지 걸린 시간을 비교한다.

### 관련 논문

- [Fast-RUA가 로봇 도구를 호출하는 데 걸리는 시간을 줄이는 방법](/paper/p/2612.06021/)
- [Lento 1.0의 동작당 시간에 포함되는 처리 단계](/paper/p/2612.18627/)
