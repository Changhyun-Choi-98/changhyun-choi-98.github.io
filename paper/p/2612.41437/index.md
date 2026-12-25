---
layout: paper-brief
nav_exclude: true
section: paper
title: "RUA-R1: Scaling Reinforcement Learning across Heterogeneous Simulators for Robot-Use Agents"
description: "RUA-R1 trains Qwen3.8-27B by reward-only RL in seven simulators. At 65 updates, adding two RoboDojo tasks cut the LIBERO to LIBERO-PRO drop from 6.4 to 1.2 points in single runs."
paper_id: "arxiv:2612.41437"
permalink: /paper/p/2612.41437/
comment_id: paper-2612.41437
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Zhexuan Xu", "Yuchen Yan", "Zuojun Li", "Ke Cheng", "Changwei Peng", "Hao Lin", "Chunyang Zhu", "Zhen Guo", "Zhanpeng Huang", "Ranwen Jia", "Caizimu Shen", "Jialin Zhang", "Xu Fu", "Lei Ke", "Zhijun Chen", "Yanghao Li", "Wenhao Tang", "Wenbo Li", "Yinuo Chen", "Qi Yao", "Ke Yang", "Weiyang Wang", "Shengbang Liu", "Yufan Chen", "Haoyang Yu", "Tianlin Li", "Quanlu Zhang", "Boxun Li", "Feng Gao", "Chao Yu", "Yu Wang"]
affiliations: ["Tsinghua University", "Striding AI", "Infinigence-AI", "Sichuan University", "Xi'an Jiaotong University", "Nanjing University", "Huazhong University of Science and Technology", "Shandong University", "Peking University"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41437v1
aliases: ["RUA-R1", "RUA-Harness", "DAGPO", "RUA-Infra", "Decoupled Asynchronous Group Policy Optimization"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.41437v1
  - label: Project page
    url: https://rua-r1.github.io
  - label: Training code (RLinf)
    url: https://github.com/RLinf/RLinf/tree/reproduce/rua-r1
  - label: Harness and evaluation code (RPent)
    url: https://github.com/RLinf/RPent/tree/reproduce/rua-r1
  - label: Model weights
    url: https://huggingface.co/RLinf/RUA-R1
  - label: Stage 1 checkpoint
    url: https://huggingface.co/RLinf/RUA-R1-Stage1
summary: "RUA-R1 teaches Qwen3.8-27B to control robots from task rewards alone, through tools that return measured 3D coordinates and run up to four actions per call. With 65 updates each, adding two RoboDojo tasks to LIBERO training narrowed the success drop on perturbed LIBERO-PRO tasks from 6.4 to 1.2 points, a comparison based on single runs."
summary_ko: "RUA-R1은 demonstration 없이 task reward만으로 Qwen3.8-27B에 로봇 제어를 가르치며, 측정한 3D 좌표를 돌려주고 한 번에 action을 네 개까지 실행하는 도구를 쓴다. update 65회를 같게 두고 LIBERO 학습에 RoboDojo task 두 개를 더하자 조건을 바꾼 LIBERO-PRO에서의 success rate 하락이 6.4점에서 1.2점으로 줄었고, 이 비교는 한 번씩의 실행에 근거한다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, contribution.method, contribution.model, contribution.system, artifact.policy, artifact.training-recipe, modelscope.generalist-model, family.vlm, system.rua, agent.tool-use, agent.failure-recovery, agent.replanning, modality.language, goal.generalization, goal.sample-efficiency, goal.compute-efficiency, release.open-code, release.open-weights, release.training-code, release.evaluation-code, access.public-download, repro.hyperparameters, repro.seeds]
featured_tags: [system.rua, learning.online-rl, traincoverage.multi-domain-training, bench.libero-pro, metric.real-robot-success-rate]
conditions:
  - label: "RUA-R1 · Qwen3.8-27B · reward-only RL across seven simulators for 200 updates, no demonstrations"
    source: "§§2–4, Appendix B, Tables 1, 7 and 8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, traincoverage.multi-task-training, traincoverage.multi-domain-training, traincoverage.multi-embodiment-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, annotation.language-instruction, resourcerole.training-source, bench.libero, bench.maniskill3, bench.meta-world, bench.robotwin-2-0, bench.robodojo, sim.mujoco, sim.sapien, sim.isaac-sim, sim.physx, envframework.isaac-lab, armcount.single-arm, armcount.bimanual, embodiment.fixed-base-arm, eef.parallel-gripper, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, execution.action-chunking]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Vision encoder of the Qwen3.8-27B policy · frozen in both RL stages"
    source: "Appendix B, PDF p. 36"
    tags: [methodrole.proposed-method, family.vision-encoder, adapt.frozen-backbone, datasource.simulation-data]
  - label: "SAM 3 behind the segment tool · frozen, mask pixels unprojected into base-frame 3D measurements"
    source: "§2.3, Eq. 4 and Table 11"
    tags: [methodrole.frozen-tool, role.state-estimator, frame.robot-base-frame, modality.rgb, modality.depth]
  - label: "RUA-R1 after Stage 2 · held-out seeds and layouts of the training simulators, in-domain LIBERO states"
    source: "§5.2, Table 2, Appendix C and Table 10"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.robotwin-2-0, bench.robodojo, bench.meta-world, bench.maniskill3, sim.mujoco, sim.sapien, sim.isaac-sim, armcount.single-arm, armcount.bimanual, exposure.in-distribution, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.action-chunking, metric.success-rate, metric.task-score]
  - label: "RUA-R1 after Stage 2 · zero-shot LIBERO-PRO perturbations and the unseen RoboUniverse simulator"
    source: "§5.2, Table 2, Figs. 4–5 and Appendix C"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero-pro, sim.mujoco, sim.isaac-sim, armmodel.franka-panda, armcount.single-arm, armcount.bimanual, exposure.zero-shot, exposure.out-of-distribution, robust.object-perturbation, unseen.unseen-pose, unseen.unseen-instruction, unseen.unseen-task, unseen.unseen-scene, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Qwen3.8-27B before RL · same RUA-Harness tools and evaluation budget on nine benchmarks"
    source: "§5.2, Table 2"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, bench.meta-world, bench.maniskill3, probe.matched-baseline, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "GPT-6 Astra at xhigh effort · same RUA-Harness tools on nine benchmarks"
    source: "§5.1, Table 2 and Appendix C"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, bench.meta-world, bench.maniskill3, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "PEAR-27B · published scores on three benchmarks and the authors' reruns on six with its bare end-effector interface"
    source: "§§5.1–5.2, Table 2 notes"
    tags: [methodrole.baseline, modelname.qwen, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, bench.meta-world, bench.maniskill3, probe.re-evaluation, action.cartesian-pose, action.gripper-command, modality.rgb, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Lento 1.0 and PyRUA-Coder 1.0 · scores quoted from their papers under their own protocols"
    source: "§5.2, Table 2 notes"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, learning.supervised-learning, metric.success-rate]
  - label: "LIBERO only vs LIBERO plus two RoboDojo tasks · same 1,500 LIBERO scenes, tools, uniform sampling and 65 updates"
    source: "§5.3, Tables 3–4, Fig. 6 and Table 13"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, sim.mujoco, armmodel.franka-panda, armcount.single-arm, learning.online-rl, dataquality.diversity, exposure.in-distribution, exposure.out-of-distribution, robust.object-perturbation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Five simulators at 78 updates and seven at 200 · longer runs with changed sampling and task coverage"
    source: "§5.3, Table 4, Fig. 6 and the project page"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, bench.libero-pro, bench.robotwin-2-0, learning.online-rl, dataquality.diversity, exposure.in-distribution, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate]
  - label: "LIBERO training success against cumulative LIBERO episodes · one, two and five simulators"
    source: "§5.3, Fig. 7a–b and Table 5"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero, learning.online-rl, dataquality.diversity, metric.sample-count, metric.success-rate]
  - label: "Fixed five-simulator pool to update 130 vs Stage 2 frontier sampling"
    source: "§5.3, Fig. 7c and Appendix B.1"
    tags: [methodrole.ablation, evalenv.simulation, bench.robotwin-2-0, learning.online-rl, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Same Stage 2 weights on LIBERO-PRO · one, two or four actions per call, 64k/40-turn vs 128k/100-turn budget"
    source: "§5.4, Table 6 and Fig. 8"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, bench.libero-pro, execution.action-chunking, exposure.out-of-distribution, protocol.closed-loop-rollout, metric.success-rate]
  - label: "590 perturbed LIBERO-PRO episodes · final success after an early-stopped move or an empty grasp"
    source: "§6.1 and Fig. 12"
    tags: [evalenv.simulation, bench.libero-pro, probe.error-analysis, metric.recovery-rate, task.grasping, task.regrasping, dataunit.episode, exposure.out-of-distribution]
  - label: "RoboTwin 2.0 place_phone_stand · turn trace on five held-out seeds, base model 0/5 and RUA-R1 5/5"
    source: "§6.2 and Fig. 13"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, exposure.held-out, task.pick-and-place, task.grasping, protocol.qualitative-demo, probe.error-analysis, action.cartesian-pose, action.gripper-command, execution.action-chunking, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Seven general benchmarks without robot tools · base model, Lento 1.0 and RUA-R1"
    source: "§5.5, Fig. 9 and Appendix C"
    tags: [evalenv.software-benchmark, evalcoverage.multi-domain-evaluation, metric.task-score]
  - label: "Physical Franka FR3 station with Robotiq 2F-85 · drawer opening and cup nesting, ten trials per model"
    source: "§5.6, Fig. 11a–b and Table 1"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, armmodel.franka-research-3, embodiment.fixed-base-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, object.articulated-object, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Same Franka station · Qwen3.8-27B before RL and GPT-6 Astra with identical tools"
    source: "§5.6 and Fig. 11"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, evalenv.real-robot, armmodel.franka-research-3, eefmodel.robotiq-2f-85, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate, metric.cycle-time]
  - label: "Place all yellow objects on the green plate · three trials per model, mean completion time"
    source: "§5.6 and Fig. 11c"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, exposure.zero-shot, armmodel.franka-research-3, eefmodel.robotiq-2f-85, task.pick-and-place, protocol.closed-loop-rollout, metric.cycle-time, metric.success-rate]
  - label: "Franka FR3, ARX X5 and YAM · twelve zero-shot demonstrations without success rates"
    source: "§5.6 and Fig. 10"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, transfer.cross-embodiment-transfer, exposure.zero-shot, armmodel.franka-research-3, armcount.single-arm, armcount.bimanual, embodiment.fixed-base-arm, task.insertion, task.pick-and-place, protocol.qualitative-demo]
  - label: "Proposition 1 · shortcut policies vs measured grounding under a mixed simulator batch"
    source: "§3.2 and Appendix E.1"
    tags: [protocol.theoretical-proof]
figures:
  - image: /paper/p/2612.41437/images/rua-r1-architecture.png
    alt:
      en: "Diagram of the RUA-R1 tool interface, the DAGPO credit and curriculum scheme, and the RUA-Infra rollout scheduler."
      ko: "RUA-R1의 도구 interface, DAGPO의 credit 배분과 curriculum, RUA-Infra의 rollout scheduler를 나타낸 구성도."
    caption:
      en: "Start at (a): each turn the model either measures or sends a chunk of actions, and both return numbers it can check. In (b), every turn of an attempt shares one group-relative advantage. In (c), per-simulator quotas keep slow pools in each update batch."
      ko: "(a)부터 본다. 모델은 turn마다 측정하거나 action chunk를 보내고, 두 경우 모두 확인할 수 있는 숫자를 돌려받는다. (b)에서는 한 시도의 모든 turn이 group 평균을 기준으로 한 advantage 하나를 공유한다. (c)에서는 simulator별 quota가 느린 pool을 매 update batch에 남긴다."
    locator: "Fig. 3"
    source: https://arxiv.org/html/2612.41437v1#S1.F3
  - image: /paper/p/2612.41437/images/rua-r1-phone-stand-trace.png
    alt:
      en: "Side-by-side turn traces of the base Qwen3.8-27B and RUA-R1 on the RoboTwin 2.0 phone-stand task, with reasoning excerpts, tool calls and token counts."
      ko: "RoboTwin 2.0 휴대폰 거치대 task에서 base Qwen3.8-27B와 RUA-R1의 turn별 reasoning 발췌, 도구 호출, token 수를 나란히 놓은 기록."
    caption:
      en: "Both columns start from the same phone and stand coordinates, and both first descents stop at z = −1.57 cm. Read down the left to see the base model re-measure until one turn hits 8,192 tokens. On the right, RUA-R1 closes and lifts, adds a waypoint and tilts the wrist."
      ko: "두 열 모두 같은 휴대폰·거치대 좌표에서 출발하고, 첫 하강은 둘 다 z = −1.57 cm에서 멈춘다. 왼쪽 열을 따라 내려가면 base model이 측정을 되풀이하다 한 turn이 8,192 token에 닿는다. 오른쪽 열에서 RUA-R1은 gripper를 닫아 들어 올리고, 경유점을 넣고, 손목을 기울인다."
    locator: "Fig. 13"
    source: https://arxiv.org/html/2612.41437v1#S6.F13
  - image: /paper/p/2612.41437/images/rua-r1-simulator-scaling.png
    alt:
      en: "Line charts of the LIBERO-PRO minus LIBERO success gap and of success on three benchmarks for one, two, five and seven training simulators."
      ko: "학습 simulator가 1·2·5·7개일 때의 LIBERO-PRO와 LIBERO 간 success rate 격차, 그리고 세 benchmark의 success rate를 그린 선 그래프."
    caption:
      en: "Panel (a) plots perturbed minus unperturbed success on the same Goal, Spatial and Object tasks. Only the first two points share 65 updates. The five- and seven-simulator points come from 78 and 200 updates, and the last run also changes task sampling and coverage."
      ko: "(a)는 같은 Goal·Spatial·Object task에서 조건을 바꾼 쪽의 success rate에서 바꾸지 않은 쪽을 뺀 값이다. update 65회가 같은 것은 처음 두 점뿐이다. simulator 5개와 7개의 점은 update 78회와 200회에서 나왔고, 마지막 실행은 task sampling과 학습 범위도 다르다."
    locator: "Fig. 6"
    source: https://arxiv.org/html/2612.41437v1#S5.F6
  - image: /paper/p/2612.41437/images/rua-r1-recovery-scaling.png
    alt:
      en: "Line chart of conditional recovery success for five training configurations and bar chart of mean reasoning tokens per turn on routine and post-anomaly turns."
      ko: "다섯 학습 설정의 조건부 복구 success rate 선 그래프와, 평상시 turn과 이상 직후 turn의 평균 reasoning token 수 막대 그래프."
    caption:
      en: "Each point in (a) is the final success rate among episodes that contained an early-stopped move or an empty grasp, out of 590 perturbed LIBERO-PRO episodes. The number of such episodes per point is not reported. In (b), RUA-R1 reasons 27% longer right after an anomaly than on routine turns."
      ko: "(a)의 각 점은 조건을 바꾼 LIBERO-PRO 590 episode 가운데 일찍 멈춘 이동이나 빈 파지가 있었던 episode의 최종 success rate다. 점마다 그런 episode가 몇 개였는지는 보고되지 않았다. (b)에서 RUA-R1의 이상 직후 reasoning은 평상시 turn보다 27% 길다."
    locator: "Fig. 12"
    source: https://arxiv.org/html/2612.41437v1#S6.F12
  - image: /paper/p/2612.41437/images/rua-r1-physical-trials.png
    alt:
      en: "Photo sequences of a Franka arm opening a drawer, nesting cups and moving yellow objects to a plate, with bar charts of success rate and completion time for three models."
      ko: "Franka 팔이 서랍을 열고, 컵을 겹쳐 넣고, 노란 물체를 접시로 옮기는 연속 사진과 세 모델의 success rate·완료 시간 막대 그래프."
    caption:
      en: "Panels (a) and (b) use ten trials per model. Panel (c) uses three trials per model, all successful, so it compares completion time only."
      ko: "(a)와 (b)는 모델당 10회 시도다. (c)는 모델당 3회이고 모두 성공했으므로 완료 시간만 비교한다."
    locator: "Fig. 11"
    source: https://arxiv.org/html/2612.41437v1#S5.F11
---

## At a Glance

- **Problem.** A vision-language model taught by reinforcement learning in one simulator can learn what that simulator's camera views look like, then lose accuracy when objects, positions or wording change. Earlier demonstration-free training also gave the model RGB images alone and asked for one end-effector move per turn.
- **Contribution.** RUA-R1 post-trains Qwen3.8-27B from task-outcome rewards, with no demonstrations, across seven simulators, ten robot embodiments and 332 tasks. The released weights then drive physical arms without further training.
- **Novelty.** Three parts are designed together. A tool interface returns measured 3D coordinates and runs up to four actions per call. The update rule, DAGPO, gives measuring turns and moving turns the same episode-level credit. A scheduler keeps slow simulators represented in every batch.
- **Evidence.** At 65 updates each, adding two RoboDojo tasks to LIBERO training narrowed the drop from LIBERO to perturbed LIBERO-PRO tasks from 6.4 to 1.2 percentage points. The final model averages 80.0% success on four benchmarks, against 19.9% for the same model and tools before training.
- **Limitation.** The paper reports no repeated training runs. The seven-simulator result also changes the number of updates, the task sampler and the task coverage. GPT-6 Astra with the same tools scores higher on all nine simulation benchmarks, and the measured physical comparison covers three tasks.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Take one episode from RoboTwin 2.0, a two-arm simulation benchmark. The instruction is to place a phone on a stand. The phone and the tilted stand both sit near the limit of the arm's reach, and the table holds distractor objects that were not in training. Two models attempt it with identical tools: Qwen3.8-27B before any robot training, and RUA-R1, the same model after reinforcement learning. On five held-out seeds the first succeeds 0 times and the second 5 times. After two turns both hold nearly the same measurements, and the first descent of each stops early at the same height. They differ in what they do with that stop. [§6.2][case] · [Fig. 13][fig13]

### What the model observes and what it can call

Every episode starts with a language goal, RGB-D images from calibrated cameras and the robot's own state. From then on the model writes a short reasoning trace and exactly one tool call per turn. There are four tools. [§§2.1–2.3][harness] · [Table 11][table11]

| Tool | What it does | What comes back |
| --- | --- | --- |
| `view_env` | Captures fresh RGB frames from one camera or all of them. Physics does not advance. | The new frames with capture metadata |
| `segment` | Finds an object from a text prompt or a 2D point with a frozen SAM 3 model, then projects the mask pixels into 3D using the depth image and the camera calibration. | A mask ID, a 2D box, the median 3D position, the top height (95th percentile), the size along each axis (5th to 95th percentile) and the yaw of the long axis. Numbers only, with no overlay image |
| `back_project` | Measures a chosen pixel, box or stored mask, optionally restricted to a height range. | The same 3D measurements for that region |
| `execute_actions` | Runs one to four `move_to` or `set_gripper` actions in order, then captures the requested camera views. | For each action, the measured pose, the tracking error and a status of `reached`, `partial` or `error` |

All positions use one frame whatever the robot. The origin sits at the arm's mounting base, with +X forward, +Y left and +Z up, in centimetres, and orientations are roll, pitch and yaw in radians. With two arms the origin is the midpoint between the two bases, so a negative Y lies on the right arm's side. The commanded point is the centre between the finger pads. Sending `move_to` with an object's measured position therefore puts the pads around the object. Gripper opening runs from 0 (closed) to 1 (open), and the feedback includes the measured jaw gap in millimetres. [§2.2][frame]

Two rules of `execute_actions` matter for the episode below. If a `move_to` ends as `partial` or `error`, the remaining actions in that call are cancelled so the model can replan. If a `set_gripper` ends as `partial` because the fingers closed on an object, the remaining actions continue, which lets descend, grasp and lift run in one call. There is also no tool for declaring a manipulation task finished. An episode ends when the simulator's own success test passes during an action call or when the turn budget runs out, and a single turn that reaches 8,192 generated tokens ends the episode as a truncation. The painting simulator is the one exception, with a separate call that submits the finished canvas. [§2.4][chunk] · [Algorithm 1][alg1] · [Appendix D.1][validation]

Underneath, the simulators stay different. LIBERO tracks poses with a Cartesian impedance controller, RoboTwin 2.0 and RoboDojo route motions through the cuRobo collision-free planner, and Meta-World accepts positions without orientation. The interface fixes the frame and the tool formats and leaves rendering, planner failures and contact physics as each simulator has them. [Table 1][table1]

### The phone-stand episode, turn by turn

1. **Both models locate the objects (turns 1–2).** Each calls `segment` twice on the head camera and gets the phone at about (26.4, −19.9, −3.6) cm and the stand at about (51.2, −11.9), with its top near 13.4 cm. The base model spends 1,220 tokens on these turns and wonders whether the phone might be standing up. RUA-R1 spends 48.
2. **The base model keeps measuring (turns 3–5).** It sends three `back_project` queries over the seat of the stand, narrowing the height range each time. Every query returns z = −4.14 cm. These turns cost 7,450 tokens and the arm does not move.
3. **Its first descent stops early (turn 6).** The call is `execute_actions([move_to(z=-0.3), move_to(z=-3.8), set_gripper(0)])`. The second move returns `partial` with the arm stopped at z = −1.57 cm. A stopped move cancels the rest of the call, so the close command never runs.
4. **It doubts the depth again and runs out of tokens (turns 7–9).** The model asks for a new head view and measures the table at z = −5.11 cm. On turn 9 it reasons about why the arm stopped 1.8 cm above the top of the phone and whether the tool point is offset, until the turn reaches the 8,192-token limit with no tool call. The episode ends as a truncation after 26,397 tokens. The figure notes that all five seeds ended the same way.
5. **RUA-R1 descends on its third turn.** It picks the right arm because the Y coordinate of the phone is negative and sends four actions in one call: `[move_to(z=5), move_to(z=-3), set_gripper(0), move_to(z=5)]`. The descent returns `partial` at the same z = −1.57 cm, and the close and lift are cancelled here too.
6. **It reads the stop as contact (turn 4, 45 tokens).** Its reasoning notes that the descent stopped at −1.57 instead of −3 and that the gripper is at the phone. It sends `[set_gripper(right, 0), move_to([26.4,-19.9,8])]`. The feedback reports the call as completed with a jaw gap above zero. The paper counts a gap under 1.5 mm after closing as an empty grasp, so a remaining gap means the fingers hold something.
7. **Transport stalls twice and it changes the route (turns 5–10).** A direct move to (51.16, −11.94, 20), above the stand, fails. RUA-R1 goes to an intermediate point at (40, −15, 20), asks for a head-camera view, and that move is reached. A later target at (45, −15, 35) fails as well. In 230 tokens it reasons that the straight-down wrist orientation is near a singularity, pitches the wrist 45 degrees forward and reaches (43, −13, 22) with 0.26 cm of error. Fig. 13 does not show turns 7 and 8.
8. **It releases above the seat (turns 11–12).** With the arm at (50.94, −11.89, 15.4), a descent to z = 15 stops at 15.4. The model opens the gripper and retreats. The success test of the simulator passes and ends the episode after 12 turns and 2,273 tokens, 11.6 times fewer than the base model used.

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="en" %}

The two models held the same coordinates after turn 2 and received the same feedback after their first descent. The harness has no force or tactile input. What RUA-R1 treats as a contact signal is a commanded height that was not reached, followed by a jaw gap that stayed open. Nobody labelled turn 4 as the correct response. The rest of the method explains where such a response can come from. [§6.2][case] · [§6.1][behavior]

### How eight attempts become one update

Training uses no demonstration and no per-turn label. For each sampled task instance, the current policy runs eight attempts from the same start. The simulator gives each attempt a task score: 1 for success and 0 for failure in most simulators, partial progress capped at 0.5 for failed attempts in RoboLab-120 and RoboDojo, and canvas similarity in the painting simulator. [§3.1][reward] · [Appendix B][training]

The score is then shaped by length. An attempt cut off because one turn hit 8,192 tokens receives −0.1. Otherwise the longest turn is compared with a soft limit of 3,072 tokens, and up to 0.15 is subtracted as that turn approaches 8,192. A successful attempt whose longest turn used 5,632 tokens, halfway between the two limits, would keep 1 − 0.15 × 0.5 = 0.925 (my calculation, as an illustration). [§3.1][reward]

The advantage of an attempt is its shaped return minus the mean of its group of eight. Take a made-up group with three successes, four failures and one truncation. The mean is (3 × 1 + 4 × 0 − 0.1) / 8 = 0.3625, so the advantages are +0.6375, −0.3625 and −0.4625 (my calculation). DAGPO does not divide by the standard deviation of the group, unlike [PEAR, the earlier reward-only method that gives the same base model RGB images and asks for one pose change per turn](/paper/p/2611.18562/). Every token the model generated in an attempt, in measuring turns and moving turns alike, is updated with the advantage of that attempt. Had the two phone-stand runs been attempts in one training group, the three repeated `back_project` turns would share the negative advantage of a truncated attempt, and the 45-token turn that closed the gripper would share the positive advantage of a success. The update cannot tell which turn mattered. It makes every turn of a better-than-average attempt more likely. [§3.1][reward]

Groups in which all eight task scores are equal carry no contrast and are dropped. The test uses raw task scores, before the length penalties. Otherwise a group of eight failures with a few truncations would hand a positive advantage to the failures that merely stayed short. [§3.1][reward]

Rollouts are collected while the policy keeps updating, so an attempt may come from weights up to four updates old (1.86 on average). For each token DAGPO compares three probabilities: under the policy that generated it, under the policy at the start of the current update, and under the policy being optimized. Tokens whose ratio of the second to the first falls outside 0.2 to 5.0 are dropped, the remaining weights are capped at 2.0, and the step from the second to the third is clipped. One update uses 128 mixed groups, or 1,024 attempts, at a learning rate of 10⁻⁶. The vision encoder and SAM 3 stay frozen. [§3.3][offpolicy] · [Appendix B][training]

### Two stages, and keeping slow simulators in the batch

Updates 1 to 65 (Stage 1) sample tasks uniformly from five simulators: LIBERO, RoboLab-120, ManiSkill 3, Meta-World and the painting simulator RoboPaint. Updates 66 to 200 (Stage 2) add the two-arm simulators RoboTwin 2.0 and RoboDojo and the long LIBERO-10 tasks. A sampler then tracks a running success rate for each skill group. Groups between 10% and 85% keep full weight, groups above 85% drop to a weight of 0.15, and groups stuck near zero are also sampled less. [§3.4][curriculum] · [Table 8][table8]

The reason is that group contrast runs out in both directions. By updates 61 to 65, 45.3% of groups were dropped because all eight attempts succeeded, and 55.3% were dropped in total. [Appendix B.1][dynamics]

The simulators also run at very different speeds. Under a common 100-turn cap, a median LIBERO episode takes 46.4 s and a median RoboDojo episode 946.8 s, a factor of 20.4. Left alone, the fast simulator would fill each batch. The scheduler, RUA-Infra, sets a minimum and a maximum number of groups per simulator for every update, pauses new launches from a simulator once 1.3 times its maximum are waiting, and frees each simulator slot when its own episode ends instead of holding it for the slowest of the eight. In Stage 2 the realized batch shares were 34.0% RoboTwin 2.0, 32.3% LIBERO, 8.5% Meta-World, 7.8% RoboLab-120, 6.8% ManiSkill 3, 5.9% RoboPaint and 4.6% RoboDojo. The 200 updates used 11,000 H100 GPU-hours, counting the simulation nodes. [§4.2][flow] · [Table 9][table9] · [Appendix B][training]

The authors motivate the mix with a proposition. In a single simulator with fixed cameras and tables, a policy that maps the look of the image directly to a motion can earn more return than one that measures and checks. This holds when the shortcut fails less often there than the measuring policy's own failure rate plus the return it loses to the length penalty. Once the batch mixes simulators with different cameras, arms and dynamics so that the shortcut's failure rate exceeds that sum, the measuring policy earns more. If one fast simulator fills the batch, the guarantee is lost, and the authors give this as the reason for the scheduler. The proposition is a condition on the batch. The paper does not estimate the quantities in it, so the experiments carry the empirical weight. [§3.2][prop]

## Evidence

Evaluation runs the same loop with sampling temperature 0.6, a 128k-token context, at most 100 turns and up to four actions per call. LIBERO contributes 200 episodes on initial states 40 to 44 from the standard pool of 50 for each task. Training uses seeds 0 to 49 of the same tasks, and the paper labels this benchmark in-domain. LIBERO-PRO alters the same tasks along four axes (object appearance, swapped positions, rephrased instructions and recomposed goals) and contributes 780 episodes that are never trained on. The success test of each simulator decides the outcome. [Appendix C][eval]

| Setting and sample per condition | Comparison | Measured outcome |
| --- | --- | --- |
| LIBERO Goal, Spatial and Object suites in simulation. 150 unperturbed episodes (my calculation, 30 tasks × 5) and 590 perturbed LIBERO-PRO episodes | LIBERO-only training versus LIBERO plus two RoboDojo tasks. Same base model, tools, uniform sampling, 1,500 LIBERO scenes, batch size and 65 updates | Unperturbed **94.7% vs 92.7%**. Perturbed **88.3% vs 91.5%**. Gap **−6.4 → −1.2** points. Full LIBERO-PRO 79.0% → 83.1%. [Table 4][table4] |
| Same episodes | Five simulators at 78 updates. Seven simulators at 200 updates, with the Stage 2 sampler and added RoboTwin 2.0, RoboDojo and LIBERO-10 training | Gap **−0.7** (92.7% vs 92.0%) and **+2.0** (93.3% vs 95.3%). Four-benchmark average 71.4% and 80.0%. [Table 4][table4] · [Fig. 6][fig6] |
| Four benchmarks in simulation: LIBERO 200, LIBERO-PRO 780, RoboLab-120 240 and RoboTwin 2.0 250 episodes (249 valid for RUA-R1) | Same tools throughout. Qwen3.8-27B before training, RUA-R1 after Stage 1 and Stage 2, and GPT-6 Astra | Average **19.9% → 70.8% → 80.0%**. GPT-6 Astra **85.7%**. [Table 2][table2] |
| Same four benchmarks | Fixed five-simulator pool trained on from update 78 to 130, versus the Stage 2 run | Average stays at **71.4%**. RoboTwin 2.0 moves from 54.2% at update 65 to 51.4% at update 130. Dropped groups reach 62.7%, against 33.1–38.7% in Stage 2. [§5.3][scaling] · [Fig. 7][fig7] |
| LIBERO-PRO, 780 episodes, same Stage 2 weights | At most one, two or four actions per call. Then 64k tokens and 40 turns versus 128k and 100 turns | **78.3%, 77.3%, 88.3%**. Budget change **74.0% → 88.3%**. [Table 6][table6] |
| 590 perturbed LIBERO-PRO episodes | Final success among episodes with an early-stopped move, and among episodes with an empty grasp. Base model, then one, two, five and seven simulators | Early stop **26.2, 84.4, 89.9, 91.2, 94.4%**. Empty grasp **15.4, 60.6, 67.3, 73.4, 81.4%**. [Fig. 12][fig12] |
| Seven general benchmarks, 3,554 questions, no robot tools | Base model, RUA-R1 and Lento 1.0 | Mean **81.82%, 81.96%, 79.23%**. [Fig. 9][fig9] |
| Physical Franka FR3 station with Robotiq 2F-85 grippers. 10 trials per model on two tasks and 3 on a third | Qwen3.8-27B, GPT-6 Astra and RUA-R1 with the same tools, no physical demonstrations or fine-tuning | Open the top drawer **3/10, 9/10, 8/10**. Nest one cup inside another **2/10, 10/10, 10/10**. Yellow objects onto a plate: 9 of 9 trials succeed, mean time **96.0 s, 207.3 s, 67.5 s**. [Fig. 11][fig11] |

{% assign scaling = page.figures[2] %}{% include paper-figure.html figure=scaling lang="en" %}

**Only the first row changes one factor.** Both runs start from the same weights, use the same tools and uniform sampling, see the same 1,500 LIBERO scenes and stop at 65 updates. The second run also trains on two RoboDojo tasks, general pickup and block alignment, which bring a ray-traced renderer, different cameras and a two-arm robot. The gap between unperturbed and perturbed success narrows by 5.2 points, of which 3.2 come from higher success on the perturbed tasks and 2.0 from lower success on the unperturbed ones (my calculation). The unperturbed difference sits entirely in the Goal suite, 84% against 78%, which is three episodes out of 150 (my calculation). [Table 4][table4] · [Table 13][table13]

**The five- and seven-simulator points lack that control.** The five-simulator point in Fig. 6a is taken at 78 updates. At 65 updates the same pool, which is the Stage 1 checkpoint, scores 78.5% on full LIBERO-PRO, next to 79.0% for LIBERO-only and 83.1% for the two-simulator run. It had consumed 24.7k LIBERO episodes by then, against 66.6k and 42.5k. The seven-simulator point adds 135 updates, the Stage 2 sampler, LIBERO-10 and two more simulators at once. The project page draws the same boundary: its solid line compares the two 65-update runs, and the dashed part includes the longer ones. [Table 13][table13] · [Table 5][table5] · [Project page][project]

**The gaps are small next to their sampling error.** The paper reports no repeated training runs and no interval for these gaps. Each gap subtracts a rate measured on 150 episodes from one measured on 590. Treating episodes as independent, one unperturbed episode is worth 0.67 points and the standard error of each gap is roughly 2.2 to 2.4 points (my calculation). Gaps of −1.2, −0.7 and +2.0 are each within one standard error of zero. The single-simulator gap of −6.4 is the one that stands apart.

**Most of the Stage 2 gain sits where training tasks were added.** From Stage 1 to Stage 2 the four-benchmark average rises 9.2 points. By benchmark the changes are +6.5 on LIBERO, +9.8 on LIBERO-PRO, −1.2 on RoboLab-120 and +21.7 on RoboTwin 2.0 (my calculation from Table 2). RoboTwin 2.0 became a training simulator in Stage 2 and is evaluated on held-out seeds. Within LIBERO, the LIBERO-10 suite that joined training moved from 46% to 76%, while the other three suites averaged 94.7% before and 93.3% after (my calculation). RoboDojo also joined training, with 4.6% of the batch, and stays at 13.7% on held-out layouts against 39.5% for GPT-6 Astra. On RoboUniverse, a simulator never used in training, success rose from 23.0% to 34.0%. [Table 2][table2] · [Table 13][table13]

**Other systems come with their own protocols.** GPT-6 Astra and the untrained Qwen3.8-27B ran with the same tools as RUA-R1. Six of the nine PEAR-27B columns are reruns by the authors with the original PEAR interface and a 256k-token context, and its 48.1% average combines checkpoints from different training steps. Lento 1.0 and PyRUA-Coder 1.0 are quoted from their papers. Lento reports LIBERO-PRO on two of the four perturbation axes, where RUA-R1 scores 86.2% against 76.7%, and PyRUA-Coder reports 800 trials where this paper uses 780 valid ones. The authors state that the averages reflect different evaluation protocols. [Table 2][table2] · [§5.2][main]

**Chunk size and interaction budget.** The same Stage 2 weights score 78.3% on LIBERO-PRO when limited to one action per call and 88.3% with four. They score 74.0% under the training-time budget of 64k tokens and 40 turns and 88.3% with 128k and 100 turns. The same change adds 4.7 points for the base model and 8.5 for the LIBERO-only run, against 14.3 for RUA-R1, so the extra turns help more after training and most for the final model. [Table 6][table6] · [Fig. 8][fig8]

{% assign recovery = page.figures[3] %}{% include paper-figure.html figure=recovery lang="en" %}

**Recovery after the kind of stop seen in the phone-stand episode.** Among perturbed LIBERO-PRO episodes with at least one early-stopped move, the share that still ended in success rises from 26.2% for the base model to 84.4% with one simulator and 94.4% with seven. For episodes with an empty grasp it rises from 15.4% to 60.6% and 81.4%. These are final success rates conditioned on an event. The paper does not report how many episodes each checkpoint had with such an event, and a model that succeeds more often overall will also score higher here. On LIBERO-PRO, `segment` followed by `back_project`, the re-measuring pattern, falls from 632 occurrences for the base model to 19 for RUA-R1. [§6.1][behavior]

**General ability and physical arms.** On seven general benchmarks answered without robot tools, the mean is 81.82% for the base model and 81.96% for RUA-R1. Lento 1.0 scores 79.23% in the same evaluation, and the authors add that the models differ in training data, objectives and inference format. On hardware, a workstation supplies its base transform, tool point and camera calibration, and the tools stay the same. The Franka station has two FR3 arms 57.5 cm apart, each with a Robotiq 2F-85 gripper, and three RealSense D435i cameras: one fixed oblique view and one wrist view per arm. The policy receives RGB-D images and pose feedback, with no force or tactile signal. RUA-R1 opens the drawer in 8 of 10 trials and nests the cups in 10 of 10. GPT-6 Astra scores 9 and 10, and the untrained model 3 and 2. On the third task all nine trials succeed, and RUA-R1 finishes in 67.5 s on average against 207.3 s for GPT-6 Astra. The paper does not say which arm configuration ran these tasks or how success was judged. In the released Franka guide, an operator ends a run by typing a key that marks it as a success or a failure, and the model is served from four 80 GB GPUs. Twelve further tasks on the Franka, ARX X5 and YAM arms are shown as demonstrations without success rates. [§5.5][general] · [§5.6][physical] · [Fig. 11][fig11] · [Franka deployment guide][franka-guide]

{% assign rig = page.figures[4] %}{% include paper-figure.html figure=rig lang="en" %}

## Further Analysis

The design to take from this paper is feedback that the model can check a plan against: the interface reports where the arm actually stopped and how far the jaws closed, and the reward pays only for the task score while penalizing over-long turns. Both are present in every trained configuration, and the single-simulator run already ends 84.4% of its early-stop episodes in success. What the simulator mix adds on top is the part measured with the least control. [PRIME varied the number of task programs from 32 to 512 inside one physics engine at a fixed 100 updates](/paper/p/2612.33800/) and reported zero-shot LIBERO success rising from 30.7% to 56.5%, whereas RUA-R1 varies the simulator and holds the LIBERO scenes fixed. [§6.1][behavior] · [Table 4][table4]

**Limitation (authors).** The interface covers rigid arms with parallel-jaw grippers. Humanoids, multi-fingered hands and force or tactile feedback are left for future work. A 27B model remains slower than lightweight feed-forward policies, and the reward depends on the success tests that each simulator already provides. [§8][limitations]

**Limitation (my reading).** The claim that simulator diversity removes the perturbation drop rests on one pair of single runs, and the later points change the update count, sampler and task coverage together. The Stage 2 average rose mostly on benchmarks whose tasks were added to training, while RoboDojo stayed at 13.7%. The recovery rates are conditional on events whose counts are not given. On hardware the paper gives success counts for two tasks and timing for a third, with no scoring rule in the text.

**Proposed check.** Train the one-, two- and five-simulator configurations with three seeds each, once to the same number of updates and once to the same number of LIBERO episodes, and evaluate all of them on the same 150 unperturbed and 590 perturbed episodes with per-episode pairing. For recovery, replay one set of episodes with the same forced early stop, for example an object raised by a few millimetres, and compare the first call each checkpoint makes after the stop.

### Related Papers

- [How Lento 1.0 learns robot commands from about 6.6k trajectories with the prose reasoning removed](/paper/p/2612.18627/)
- [Why PyRUA-Coder 1.0 gives reward only when the policy itself calls finish on a solved scene](/paper/p/2612.17172/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** simulator 하나에서 reinforcement learning으로 학습한 vision-language model은 그 simulator의 카메라 화면이 어떻게 보이는지를 익혀 점수를 올릴 수 있고, 물체·위치·지시문이 바뀌면 success rate가 떨어진다. demonstration 없이 학습한 이전 방법은 모델에 RGB 영상만 주고 turn마다 end-effector 동작 하나를 요구했다.
- **기여.** RUA-R1은 demonstration 없이 task의 결과만을 reward로 삼아 Qwen3.8-27B를 simulator 7개, 로봇 embodiment 10종, task 332개에서 post-training한다. 공개된 weight는 추가 학습 없이 실물 로봇 팔도 제어한다.
- **Novelty.** 세 부분을 함께 설계했다. 도구 interface는 측정한 3D 좌표를 돌려주고 한 번의 호출로 action을 네 개까지 실행한다. update 규칙인 DAGPO는 측정하는 turn과 움직이는 turn에 같은 episode 단위 credit을 준다. scheduler는 느린 simulator도 매 batch에 들어가게 한다.
- **검증.** update를 65회로 같게 두고 LIBERO 학습에 RoboDojo task 두 개를 더하자, LIBERO에서 조건을 바꾼 LIBERO-PRO task로 갈 때의 success rate 하락이 6.4 percentage point에서 1.2로 줄었다. 최종 모델의 네 benchmark 평균 success rate는 80.0%이고, 같은 도구를 쓴 학습 전 모델은 19.9%다.
- **한계.** 논문은 반복 학습 결과를 보고하지 않는다. simulator 7개의 결과는 update 횟수, task sampler, 학습 task 범위도 함께 바뀐 실행에서 나왔다. 같은 도구를 쓴 GPT-6 Astra가 simulation benchmark 아홉 개 모두에서 더 높고, 수치로 잰 실물 비교는 task 세 개다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

양팔 simulation benchmark인 RoboTwin 2.0의 episode 하나를 보자. 지시는 휴대폰을 거치대에 올려놓으라는 것이다. 휴대폰과 기울어진 거치대는 둘 다 팔이 닿는 범위의 가장자리 근처에 있고, 탁자에는 학습에서 보지 못한 물체들이 함께 놓여 있다. 같은 도구를 쓰는 두 모델이 이 task를 시도한다. 하나는 로봇 학습을 거치지 않은 Qwen3.8-27B이고, 다른 하나는 같은 모델을 reinforcement learning으로 학습한 RUA-R1이다. 학습에 쓰지 않은 seed 다섯 개에서 앞의 모델은 0번, 뒤의 모델은 5번 성공했다. 두 번째 turn이 끝났을 때 두 모델이 가진 측정값은 거의 같고, 첫 하강도 같은 높이에서 일찍 멈춘다. 갈리는 곳은 그 멈춤을 받아들이는 방식이다. [§6.2][case] · [Fig. 13][fig13]

### 모델이 보는 것과 호출할 수 있는 것

episode는 언어 지시, calibration된 카메라의 RGB-D 영상, 로봇 자신의 상태로 시작한다. 그 뒤로 모델은 turn마다 짧은 reasoning과 도구 호출 하나를 출력한다. 도구는 네 가지다. [§§2.1–2.3][harness] · [Table 11][table11]

| 도구 | 하는 일 | 돌려주는 것 |
| --- | --- | --- |
| `view_env` | 카메라 하나 또는 전체에서 새 RGB 영상을 찍는다. 물리 simulation은 진행되지 않는다. | 새 영상과 촬영 정보 |
| `segment` | 고정된 SAM 3로 text prompt나 2D 점이 가리키는 물체의 mask를 찾고, depth 영상과 카메라 calibration으로 mask 픽셀을 3D로 옮긴다. | mask ID, 2D box, 3D 위치의 중앙값, 윗면 높이(95번째 백분위수), 축별 크기(5번째에서 95번째 백분위수 사이), 긴 축의 yaw. 겹쳐 그린 영상 없이 숫자만 준다 |
| `back_project` | 지정한 픽셀·box·저장된 mask의 영역을 잰다. 높이 범위를 제한할 수 있다. | 그 영역에 대한 같은 3D 측정값 |
| `execute_actions` | `move_to`와 `set_gripper` action을 한 개에서 네 개까지 순서대로 실행한 뒤, 요청한 카메라의 영상을 찍는다. | action마다 측정된 pose, 추종 오차, 그리고 `reached`·`partial`·`error` 중 하나의 상태 |

모든 위치는 로봇 종류와 상관없이 하나의 frame으로 표현한다. 원점은 팔을 고정한 base이고 +X는 앞, +Y는 왼쪽, +Z는 위를 가리키며 단위는 cm다. 자세는 radian 단위의 roll·pitch·yaw다. 양팔이면 두 base의 중점이 원점이어서 Y가 음수이면 오른팔 쪽이다. 명령하는 점은 두 손가락 pad 사이의 중심이다. 그래서 물체의 측정 위치를 그대로 `move_to`에 넣으면 pad가 물체를 사이에 두게 된다. gripper 열림은 0(닫힘)에서 1(열림)까지이고, feedback에는 측정된 턱 간격이 mm 단위로 들어 있다. [§2.2][frame]

아래 episode를 이해하려면 `execute_actions`의 두 규칙을 알아야 한다. `move_to`가 `partial`이나 `error`로 끝나면 같은 호출의 남은 action은 취소되고 모델이 다시 계획한다. `set_gripper`가 물체를 물어서 `partial`로 끝난 경우에는 남은 action이 계속 실행되므로, 하강·파지·들어 올리기를 한 번의 호출로 끝낼 수 있다. manipulation task가 끝났다고 선언하는 도구는 없다. action 호출 도중 simulator 자체의 성공 판정이 통과하거나 turn 한도가 다 되면 episode가 끝나고, 한 turn의 출력이 8,192 token에 닿으면 그 episode는 truncation으로 끝난다. 그림 그리기 simulator만 예외로, 완성한 캔버스를 제출하는 호출이 따로 있다. [§2.4][chunk] · [Algorithm 1][alg1] · [Appendix D.1][validation]

interface 아래의 simulator는 서로 다른 채로 남는다. LIBERO는 Cartesian impedance controller로 pose를 따라가고, RoboTwin 2.0과 RoboDojo는 충돌을 피하는 cuRobo planner를 거치며, Meta-World는 방향 없이 위치만 받는다. interface가 통일하는 것은 frame과 도구 형식이고, rendering과 planner의 실패 방식, 접촉 물리는 simulator마다 그대로다. [Table 1][table1]

### 휴대폰 거치대 episode를 turn 순서로 따라가기

1. **두 모델 모두 물체 위치를 잰다(turn 1–2).** 각각 head 카메라에 `segment`를 두 번 호출해 휴대폰은 약 (26.4, −19.9, −3.6) cm, 거치대는 약 (51.2, −11.9)에 있고 거치대 윗면은 13.4 cm 근처라는 값을 받는다. base model은 이 두 turn에 1,220 token을 쓰면서 휴대폰이 세워져 있을 가능성을 따진다. RUA-R1은 48 token을 쓴다.
2. **base model은 측정을 되풀이한다(turn 3–5).** 거치대의 받침 부분에 높이 범위를 좁혀 가며 `back_project`를 세 번 보낸다. 세 번 모두 z = −4.14 cm가 돌아온다. 이 세 turn에 7,450 token을 썼고 팔은 움직이지 않았다.
3. **첫 하강이 일찍 멈춘다(turn 6).** 호출은 `execute_actions([move_to(z=-0.3), move_to(z=-3.8), set_gripper(0)])`다. 두 번째 이동이 `partial`로 돌아오고 팔은 z = −1.57 cm에서 멈춘다. 멈춘 이동은 같은 호출의 나머지를 취소하므로 닫기 명령은 실행되지 않는다.
4. **다시 depth를 의심하다가 token 한도에 닿는다(turn 7–9).** 모델은 head 영상을 새로 요청하고 탁자 높이를 z = −5.11 cm로 잰다. turn 9에서는 팔이 왜 휴대폰 윗면보다 1.8 cm 위에서 멈췄는지, tool point에 offset이 있는지를 따지다가 도구 호출 없이 8,192 token 한도에 닿는다. episode는 26,397 token을 쓴 뒤 truncation으로 끝난다. 그림에는 seed 다섯 개가 모두 같은 방식으로 끝났다고 적혀 있다.
5. **RUA-R1은 세 번째 turn에 내려간다.** 휴대폰의 Y 좌표가 음수이므로 오른팔을 고르고, action 네 개를 한 번의 호출로 보낸다. 내용은 `[move_to(z=5), move_to(z=-3), set_gripper(0), move_to(z=5)]`다. 하강은 같은 z = −1.57 cm에서 `partial`로 돌아오고, 여기서도 닫기와 들어 올리기는 취소된다.
6. **멈춤을 접촉으로 읽는다(turn 4, 45 token).** reasoning에는 하강이 −3이 아니라 −1.57에서 멈췄고 gripper가 휴대폰 위치에 있다고 적혀 있다. 모델은 `[set_gripper(right, 0), move_to([26.4,-19.9,8])]`를 보낸다. feedback은 호출이 완료됐고 턱 간격이 0보다 크다고 알린다. 논문은 닫은 뒤의 간격이 1.5 mm 미만이면 빈 파지로 세므로, 간격이 남았다는 것은 손가락 사이에 물체가 있다는 뜻이다.
7. **옮기는 길이 두 번 막히자 경로를 바꾼다(turn 5–10).** 거치대 위쪽의 (51.16, −11.94, 20)으로 바로 가는 이동이 실패한다. RUA-R1은 중간 지점 (40, −15, 20)으로 가면서 head 영상을 요청하고, 이 이동은 도달한다. 이후 (45, −15, 35)로 가는 이동도 실패한다. 모델은 230 token의 reasoning에서 손목이 수직 아래를 향한 자세가 singularity에 가깝다고 판단하고, 손목을 앞으로 45도 기울여 (43, −13, 22)에 오차 0.26 cm로 도달한다. Fig. 13에는 turn 7과 8이 나와 있지 않다.
8. **받침 위에서 놓는다(turn 11–12).** 팔이 (50.94, −11.89, 15.4)에 있을 때 z = 15까지의 하강이 15.4에서 멈춘다. 모델은 gripper를 열고 물러난다. simulator의 성공 판정이 통과해 episode가 12 turn, 2,273 token으로 끝난다. base model이 쓴 token의 11.6분의 1이다.

{% assign trace = page.figures[1] %}{% include paper-figure.html figure=trace lang="ko" %}

두 모델은 turn 2가 끝났을 때 같은 좌표를 가지고 있었고, 첫 하강 뒤에도 같은 feedback을 받았다. 이 interface에는 force나 tactile 입력이 없다. RUA-R1이 접촉의 신호로 쓴 것은 명령한 높이에 도달하지 못했다는 사실과, 그 뒤 닫히다 남은 턱 간격이다. turn 4의 대응이 옳다고 표시해 준 사람은 없다. 그런 대응이 어디서 나올 수 있는지는 방법의 나머지 부분이 설명한다. [§6.2][case] · [§6.1][behavior]

### 여덟 번의 시도가 update 한 번이 되는 과정

학습에는 demonstration도, turn별 정답도 없다. task instance를 하나 뽑을 때마다 현재 policy가 같은 시작 상태에서 여덟 번 시도한다. simulator는 시도마다 task 점수를 준다. 대부분의 simulator에서는 성공 1, 실패 0이고, RoboLab-120과 RoboDojo에서는 실패한 시도의 부분 진행 점수를 0.5까지만 인정하며, 그림 그리기 simulator에서는 캔버스 유사도를 쓴다. [§3.1][reward] · [Appendix B][training]

이 점수는 길이에 따라 조정된다. 한 turn이 8,192 token에 닿아 잘린 시도는 −0.1을 받는다. 그렇지 않으면 가장 긴 turn을 3,072 token의 soft limit과 비교해, 그 turn이 8,192에 가까워질수록 최대 0.15까지 뺀다. 예를 들어 성공한 시도의 가장 긴 turn이 두 한도의 중간인 5,632 token이었다면 1 − 0.15 × 0.5 = 0.925가 남는다(설명을 위한 필자의 계산). [§3.1][reward]

각 시도의 advantage는 조정된 return에서 여덟 시도로 이루어진 group의 평균을 뺀 값이다. 성공 셋, 실패 넷, truncation 하나로 이루어진 가상의 group을 생각해 보자. 평균은 (3 × 1 + 4 × 0 − 0.1) / 8 = 0.3625이고 advantage는 차례로 +0.6375, −0.3625, −0.4625다(필자의 계산). DAGPO는 이 값을 group의 표준편차로 나누지 않는데, [같은 base model에 RGB 영상을 주고 turn마다 pose 변화 하나를 요구했던 이전의 reward 전용 방법 PEAR](/paper/p/2611.18562/)는 나눈다. 한 시도에서 모델이 생성한 모든 token은 측정하는 turn이든 움직이는 turn이든 그 시도의 advantage로 update된다. 앞의 두 휴대폰 거치대 실행이 한 학습 group에 속한 시도였다면, 되풀이한 `back_project` turn 세 개는 잘린 시도의 음의 advantage를, gripper를 닫은 45 token짜리 turn은 성공한 시도의 양의 advantage를 나눠 받는다. 이 update는 어느 turn이 결정적이었는지 가려내지 못한다. 평균보다 나은 시도에 들어 있던 모든 turn의 확률을 높일 뿐이다. [§3.1][reward]

여덟 시도의 task 점수가 모두 같은 group은 비교할 차이가 없으므로 버린다. 이 판정에는 길이 penalty를 적용하기 전의 task 점수를 쓴다. 그렇게 하지 않으면 여덟 번 모두 실패하고 그중 몇 번만 잘린 group에서, 단지 짧게 끝난 실패가 양의 advantage를 받게 된다. [§3.1][reward]

rollout은 policy가 계속 update되는 동안 수집되므로, 어떤 시도는 최대 네 update 이전(평균 1.86)의 weight에서 나온 것일 수 있다. DAGPO는 token마다 세 확률을 비교한다. 그 token을 생성한 policy, 현재 update를 시작할 때의 policy, 지금 최적화 중인 policy에서의 확률이다. 두 번째를 첫 번째로 나눈 비율이 0.2에서 5.0 사이를 벗어난 token은 버리고, 남은 가중치는 2.0에서 자르며, 두 번째에서 세 번째로 가는 변화는 clipping한다. update 한 번에는 점수가 섞인 group 128개, 즉 시도 1,024개를 쓰고 learning rate는 10⁻⁶이다. vision encoder와 SAM 3는 고정한다. [§3.3][offpolicy] · [Appendix B][training]

### 두 단계 학습, 그리고 느린 simulator를 batch에 남기는 방법

update 1에서 65까지(Stage 1)는 LIBERO, RoboLab-120, ManiSkill 3, Meta-World, 그림 그리기 simulator인 RoboPaint의 다섯 simulator에서 task를 균등하게 뽑는다. update 66에서 200까지(Stage 2)는 양팔 simulator인 RoboTwin 2.0과 RoboDojo, 그리고 긴 LIBERO-10 task를 더한다. 이때부터 sampler는 skill 묶음별 success rate의 이동 평균을 추적한다. 10%에서 85% 사이의 묶음은 가중치를 그대로 두고, 85%를 넘는 묶음은 0.15로 낮추며, 0 근처에 머무는 묶음도 덜 뽑는다. [§3.4][curriculum] · [Table 8][table8]

이렇게 하는 이유는 group 안의 차이가 양쪽 끝에서 모두 사라지기 때문이다. update 61에서 65 사이에는 여덟 시도가 모두 성공해 버려진 group이 45.3%였고, 버려진 group 전체는 55.3%였다. [Appendix B.1][dynamics]

simulator의 속도 차이도 크다. turn 한도를 100으로 맞췄을 때 episode 시간의 중앙값은 LIBERO가 46.4초, RoboDojo가 946.8초로 20.4배 차이다. 그대로 두면 빠른 simulator가 batch를 채운다. scheduler인 RUA-Infra는 update마다 simulator별 group 수의 하한과 상한을 두고, 어떤 simulator의 대기 group이 상한의 1.3배가 되면 새 실행을 멈추며, 여덟 시도 중 가장 느린 것을 기다리지 않고 각 episode가 끝나는 대로 simulator 자리를 비운다. Stage 2에서 실제 batch 비중은 RoboTwin 2.0 34.0%, LIBERO 32.3%, Meta-World 8.5%, RoboLab-120 7.8%, ManiSkill 3 6.8%, RoboPaint 5.9%, RoboDojo 4.6%였다. 200회 update에는 simulation node를 포함해 H100 11,000 GPU-hour가 들었다. [§4.2][flow] · [Table 9][table9] · [Appendix B][training]

저자들은 이렇게 섞는 근거로 명제 하나를 제시한다. 카메라와 탁자가 고정된 simulator 하나에서는, 영상이 보이는 모습을 곧바로 동작으로 잇는 policy가 측정하고 확인하는 policy보다 return이 높을 수 있다. 그 simulator 안에서 지름길의 실패율이, 측정하는 policy 자신의 실패율과 길이 penalty로 잃는 return을 더한 값보다 낮을 때 그렇다. batch에 카메라·팔·동역학이 다른 simulator가 섞여 지름길의 실패율이 그 합을 넘으면 측정하는 policy의 return이 더 높다. 빠른 simulator 하나가 batch를 채우면 이 보장이 사라지며, 저자들은 이것을 scheduler가 필요한 이유로 든다. 이 명제는 batch가 만족해야 할 조건이다. 논문은 조건에 들어가는 양을 추정하지 않으므로, 실증은 아래 실험이 맡는다. [§3.2][prop]

## 검증 결과

평가는 같은 loop를 sampling temperature 0.6, context 128k token, 최대 100 turn, 호출당 action 최대 네 개로 실행한다. LIBERO는 task마다 표준 초기 상태 50개 가운데 40번부터 44번까지를 써서 200 episode를 평가한다. 학습도 같은 task의 seed 0부터 49까지를 쓰므로 논문은 이 benchmark를 in-domain으로 분류한다. LIBERO-PRO는 같은 task를 물체 외형, 위치 교환, 지시문 표현, 목표 재조합의 네 축으로 바꾼 것으로, 학습에 쓰지 않은 780 episode다. 결과는 각 simulator의 성공 판정으로 정한다. [Appendix C][eval]

| 환경과 조건별 표본 | 비교 | 측정 결과 |
| --- | --- | --- |
| simulation의 LIBERO Goal·Spatial·Object suite. 조건을 바꾸지 않은 150 episode(필자의 계산, 30 task × 5)와 조건을 바꾼 LIBERO-PRO 590 episode | LIBERO만 학습한 실행과 LIBERO에 RoboDojo task 두 개를 더한 실행. base model, 도구, 균등 sampling, LIBERO scene 1,500개, batch 크기, update 65회가 같다 | 바꾸지 않은 쪽 **94.7% 대 92.7%**. 바꾼 쪽 **88.3% 대 91.5%**. 격차 **−6.4 → −1.2**점. LIBERO-PRO 전체 79.0% → 83.1%. [Table 4][table4] |
| 같은 episode | simulator 5개, update 78회. simulator 7개, update 200회에 Stage 2 sampler와 RoboTwin 2.0·RoboDojo·LIBERO-10 학습 추가 | 격차 **−0.7**(92.7% 대 92.0%)과 **+2.0**(93.3% 대 95.3%). 네 benchmark 평균 71.4%와 80.0%. [Table 4][table4] · [Fig. 6][fig6] |
| simulation의 네 benchmark. LIBERO 200, LIBERO-PRO 780, RoboLab-120 240, RoboTwin 2.0 250 episode(RUA-R1은 유효 249) | 모두 같은 도구. 학습 전 Qwen3.8-27B, Stage 1과 Stage 2 뒤의 RUA-R1, GPT-6 Astra | 평균 **19.9% → 70.8% → 80.0%**. GPT-6 Astra **85.7%**. [Table 2][table2] |
| 같은 네 benchmark | simulator 5개를 고정한 채 update 78에서 130까지 이어 간 학습과 Stage 2 실행 | 평균은 **71.4%** 그대로다. RoboTwin 2.0은 update 65의 54.2%에서 update 130의 51.4%가 된다. 버려진 group은 62.7%까지 늘고 Stage 2에서는 33.1–38.7%다. [§5.3][scaling] · [Fig. 7][fig7] |
| LIBERO-PRO 780 episode, 같은 Stage 2 weight | 호출당 action을 최대 1개, 2개, 4개로 제한. 이어서 64k token·40 turn과 128k·100 turn | **78.3%, 77.3%, 88.3%**. budget을 바꾸면 **74.0% → 88.3%**. [Table 6][table6] |
| 조건을 바꾼 LIBERO-PRO 590 episode | 일찍 멈춘 이동이 있었던 episode와 빈 파지가 있었던 episode의 최종 성공 비율. base model, 이어서 simulator 1개, 2개, 5개, 7개 | 일찍 멈춘 이동 **26.2, 84.4, 89.9, 91.2, 94.4%**. 빈 파지 **15.4, 60.6, 67.3, 73.4, 81.4%**. [Fig. 12][fig12] |
| 일반 benchmark 7개, 3,554문항, 로봇 도구 없음 | base model, RUA-R1, Lento 1.0 | 평균 **81.82%, 81.96%, 79.23%**. [Fig. 9][fig9] |
| Robotiq 2F-85 gripper를 단 실물 Franka FR3 station. 두 task는 모델당 10회, 한 task는 3회 | 같은 도구를 쓴 Qwen3.8-27B, GPT-6 Astra, RUA-R1. 실물 demonstration과 fine-tuning 없음 | 맨 위 서랍 열기 **3/10, 9/10, 8/10**. 컵을 다른 컵 안에 넣기 **2/10, 10/10, 10/10**. 노란 물체를 접시에 올리기는 9회 중 9회 성공, 평균 시간 **96.0초, 207.3초, 67.5초**. [Fig. 11][fig11] |

{% assign scaling = page.figures[2] %}{% include paper-figure.html figure=scaling lang="ko" %}

**한 요인만 바뀌는 비교는 첫 행뿐이다.** 두 실행은 같은 weight에서 출발해 같은 도구와 균등 sampling을 쓰고, 같은 LIBERO scene 1,500개를 보며, update 65회에서 멈춘다. 둘째 실행은 여기에 RoboDojo의 두 task(일반 물체 집기와 블록 정렬)를 함께 학습하고, 이 task들은 ray tracing으로 그린 영상과 다른 카메라, 양팔 로봇을 들여온다. 조건을 바꾸지 않은 쪽과 바꾼 쪽의 success rate 격차는 5.2점 줄어드는데, 그중 3.2점은 바꾼 task의 success rate가 오른 데서, 2.0점은 바꾸지 않은 task의 success rate가 내려간 데서 나온다(필자의 계산). 바꾸지 않은 쪽의 차이는 모두 Goal suite에서 생겼다. 84% 대 78%로, 150 episode 가운데 3 episode다(필자의 계산). [Table 4][table4] · [Table 13][table13]

**simulator 5개와 7개의 점은 이렇게 통제되지 않았다.** Fig. 6a의 simulator 5개 점은 update 78회 시점의 값이다. 같은 pool의 update 65회 시점, 곧 Stage 1 checkpoint는 LIBERO-PRO 전체에서 78.5%이고, LIBERO만 학습한 실행은 79.0%, simulator 2개 실행은 83.1%다. 그때까지 쓴 LIBERO episode는 24.7k개로, 나머지 둘의 66.6k개와 42.5k개보다 적다. simulator 7개 점에는 update 135회, Stage 2 sampler, LIBERO-10, simulator 두 개가 한꺼번에 더해졌다. project page도 같은 선을 긋는다. 실선은 update 65회의 두 실행을 비교한 것이고 점선 구간에는 더 길게 학습한 실행이 들어 있다고 적었다. [Table 13][table13] · [Table 5][table5] · [Project page][project]

**격차는 표본 오차에 비해 작다.** 논문은 반복 학습 결과도, 이 격차의 구간 추정도 보고하지 않는다. 각 격차는 590 episode에서 잰 비율에서 150 episode에서 잰 비율을 뺀 값이다. episode가 서로 독립이라고 보면 바꾸지 않은 쪽의 한 episode는 0.67점이고 각 격차의 표준오차는 대략 2.2에서 2.4점이다(필자의 계산). −1.2, −0.7, +2.0은 모두 0에서 표준오차 한 개 안쪽이다. 뚜렷이 구별되는 값은 simulator 1개의 −6.4다.

**Stage 2에서 오른 점수의 대부분은 학습 task가 추가된 곳에 있다.** Stage 1에서 Stage 2로 가면서 네 benchmark 평균은 9.2점 오른다. benchmark별 변화는 LIBERO +6.5, LIBERO-PRO +9.8, RoboLab-120 −1.2, RoboTwin 2.0 +21.7이다(Table 2에서 필자의 계산). RoboTwin 2.0은 Stage 2에서 학습 simulator가 됐고 평가는 학습에 쓰지 않은 seed로 한다. LIBERO 안에서는 학습에 새로 들어온 LIBERO-10 suite가 46%에서 76%로 올랐고, 나머지 세 suite의 평균은 94.7%에서 93.3%가 됐다(필자의 계산). RoboDojo도 batch의 4.6%를 차지하며 학습에 들어왔지만 학습에 쓰지 않은 배치에서 13.7%에 머물고, GPT-6 Astra는 39.5%다. 학습에 한 번도 쓰지 않은 simulator인 RoboUniverse에서는 23.0%에서 34.0%로 올랐다. [Table 2][table2] · [Table 13][table13]

**다른 시스템의 수치는 각자의 protocol과 함께 읽어야 한다.** GPT-6 Astra와 학습 전 Qwen3.8-27B는 RUA-R1과 같은 도구로 실행했다. PEAR-27B의 아홉 열 가운데 여섯은 저자들이 PEAR 원래의 interface와 256k token context로 다시 실행한 값이고, 평균 48.1%는 서로 다른 학습 시점의 checkpoint 결과를 합친 것이다. Lento 1.0과 PyRUA-Coder 1.0의 값은 각 논문에서 가져왔다. Lento는 LIBERO-PRO의 네 축 가운데 둘만 보고했고 그 두 축에서 RUA-R1은 86.2%, Lento는 76.7%다. PyRUA-Coder는 800회를, 이 논문은 유효한 780회를 쓴다. 저자들도 평균값이 서로 다른 평가 protocol을 반영한다고 적었다. [Table 2][table2] · [§5.2][main]

**action chunk 크기와 상호작용 budget.** 같은 Stage 2 weight가 LIBERO-PRO에서 호출당 action 하나로 제한하면 78.3%, 네 개까지 허용하면 88.3%다. 학습 때의 budget인 64k token과 40 turn에서는 74.0%, 128k와 100 turn에서는 88.3%다. 같은 변화로 base model은 4.7점, LIBERO만 학습한 실행은 8.5점, RUA-R1은 14.3점 오르므로, 늘어난 turn은 학습을 거친 모델에서 더 도움이 되고 최종 모델에서 가장 크게 도움이 된다. [Table 6][table6] · [Fig. 8][fig8]

{% assign recovery = page.figures[3] %}{% include paper-figure.html figure=recovery lang="ko" %}

**휴대폰 거치대 episode에서 본 것과 같은 멈춤 뒤의 복구.** 조건을 바꾼 LIBERO-PRO episode 가운데 일찍 멈춘 이동이 한 번 이상 있었던 episode가 결국 성공으로 끝난 비율은 base model 26.2%, simulator 1개 84.4%, 7개 94.4%다. 빈 파지가 있었던 episode에서는 15.4%, 60.6%, 81.4%다. 이 값은 사건이 일어난 episode로 조건을 건 최종 success rate다. 논문은 checkpoint마다 그런 사건이 있었던 episode가 몇 개인지 밝히지 않았고, 전체 success rate가 높은 모델은 이 값도 높게 나온다. LIBERO-PRO에서 `segment` 다음에 `back_project`를 부르는 재측정 패턴은 base model의 632회에서 RUA-R1의 19회로 줄었다. [§6.1][behavior]

**일반 능력과 실물 로봇 팔.** 로봇 도구 없이 푸는 일반 benchmark 7개의 평균은 base model 81.82%, RUA-R1 81.96%다. 같은 평가에서 Lento 1.0은 79.23%이고, 저자들은 세 모델의 학습 데이터·목적·inference 형식이 다르다고 덧붙였다. 실물에서는 workstation이 base 변환, tool point, 카메라 calibration을 제공하고 도구는 그대로다. Franka station에는 FR3 두 대가 57.5 cm 간격으로 놓여 있고, 팔마다 Robotiq 2F-85 gripper가 달려 있으며, RealSense D435i 세 대가 비스듬히 내려다보는 고정 시점 하나와 팔마다 손목 시점 하나를 준다. policy는 RGB-D 영상과 pose feedback을 받고 force나 tactile 신호는 받지 않는다. RUA-R1은 서랍 열기를 10회 중 8회, 컵 넣기를 10회 중 10회 성공했다. GPT-6 Astra는 9회와 10회, 학습 전 모델은 3회와 2회다. 셋째 task는 9회 모두 성공했고, 평균 완료 시간은 RUA-R1 67.5초, GPT-6 Astra 207.3초다. 논문에는 이 task들을 어느 팔 구성으로 실행했는지와 성공을 어떻게 판정했는지가 적혀 있지 않다. 공개된 Franka 안내서에서는 operator가 키를 입력해 실행을 성공 또는 실패로 표시하며 끝내고, 모델은 80 GB GPU 네 장으로 구동한다. Franka, ARX X5, YAM에서 보인 다른 열두 task는 success rate 없이 시연으로만 제시됐다. [§5.5][general] · [§5.6][physical] · [Fig. 11][fig11] · [Franka 배포 안내서][franka-guide]

{% assign rig = page.figures[4] %}{% include paper-figure.html figure=rig lang="ko" %}

## 추가 분석

이 논문에서 가져갈 설계는 모델이 자기 계획과 대조할 수 있는 feedback으로, interface는 팔이 실제로 멈춘 위치와 턱이 닫힌 정도를 알려 주고 reward는 task 점수만을 근거로 삼으면서 지나치게 긴 turn을 감점한다. 이 둘은 학습한 모든 설정에 들어 있고, simulator 하나로 학습한 실행도 일찍 멈춘 이동이 있었던 episode의 84.4%를 성공으로 끝냈다. 그 위에 simulator를 섞어서 더해지는 몫은 가장 덜 통제된 채로 측정됐다. [PRIME은 물리 엔진 하나 안에서 update 100회를 고정하고 task 프로그램 수를 32개에서 512개로 늘려](/paper/p/2612.33800/) zero-shot LIBERO success rate가 30.7%에서 56.5%로 오른다고 보고했고, RUA-R1은 LIBERO scene을 고정한 채 simulator를 바꿨다. [§6.1][behavior] · [Table 4][table4]

**한계(저자).** interface는 parallel-jaw gripper를 단 강체 팔만 다룬다. humanoid, 다지 손, force·tactile feedback은 향후 과제로 남겼다. 27B 모델은 가벼운 feed-forward policy보다 여전히 느리고, reward는 각 simulator가 이미 제공하는 성공 판정에 의존한다. [§8][limitations]

**한계(필자의 판단).** simulator의 다양성이 조건 변화에 따른 하락을 없앤다는 주장은 한 번씩 학습한 두 실행의 비교 하나에 기대고 있고, 그 뒤의 점들은 update 횟수, sampler, 학습 task 범위가 함께 바뀐다. Stage 2의 평균은 주로 학습에 task가 추가된 benchmark에서 올랐고 RoboDojo는 13.7%에 머물렀다. 복구 비율은 사건이 있었던 episode 수가 공개되지 않은 조건부 값이다. 실물에서는 두 task의 성공 횟수와 한 task의 시간만 제시됐고 본문에 채점 기준이 없다.

**확인 제안.** simulator 1개, 2개, 5개 설정을 각각 seed 세 개로, 한 번은 같은 update 횟수까지, 한 번은 같은 LIBERO episode 수까지 학습한 뒤, 같은 150개와 590개 episode에서 episode 단위로 짝지어 평가한다. 복구는 같은 episode 묶음에 동일한 강제 멈춤(예를 들어 물체를 몇 mm 높이는 것)을 넣고, 멈춘 직후 각 checkpoint가 보내는 첫 호출을 비교하면 직접 확인할 수 있다.

### 관련 논문

- [Lento 1.0이 글로 쓴 reasoning을 뺀 약 6.6k개 trajectory로 로봇 명령을 학습하는 방법](/paper/p/2612.18627/)
- [PyRUA-Coder 1.0이 policy가 풀린 장면에서 직접 finish를 호출할 때만 reward를 주는 이유](/paper/p/2612.17172/)

[case]: https://arxiv.org/html/2612.41437v1#S6.SS2
[fig13]: https://arxiv.org/html/2612.41437v1#S6.F13
[harness]: https://arxiv.org/html/2612.41437v1#S2
[table11]: https://arxiv.org/html/2612.41437v1#A4.T11
[validation]: https://arxiv.org/html/2612.41437v1#A4.SS1
[frame]: https://arxiv.org/html/2612.41437v1#S2.SS2
[chunk]: https://arxiv.org/html/2612.41437v1#S2.SS4
[alg1]: https://arxiv.org/html/2612.41437v1#alg1
[table1]: https://arxiv.org/html/2612.41437v1#S2.T1
[reward]: https://arxiv.org/html/2612.41437v1#S3.SS1
[prop]: https://arxiv.org/html/2612.41437v1#S3.SS2
[offpolicy]: https://arxiv.org/html/2612.41437v1#S3.SS3
[curriculum]: https://arxiv.org/html/2612.41437v1#S3.SS4
[flow]: https://arxiv.org/html/2612.41437v1#S4.SS2
[training]: https://arxiv.org/html/2612.41437v1#A2
[table8]: https://arxiv.org/html/2612.41437v1#A2.T8
[table9]: https://arxiv.org/html/2612.41437v1#A2.T9
[dynamics]: https://arxiv.org/html/2612.41437v1#A2.SS1
[eval]: https://arxiv.org/html/2612.41437v1#A3
[main]: https://arxiv.org/html/2612.41437v1#S5.SS2
[scaling]: https://arxiv.org/html/2612.41437v1#S5.SS3
[general]: https://arxiv.org/html/2612.41437v1#S5.SS5
[physical]: https://arxiv.org/html/2612.41437v1#S5.SS6
[behavior]: https://arxiv.org/html/2612.41437v1#S6.SS1
[limitations]: https://arxiv.org/html/2612.41437v1#S8
[table2]: https://arxiv.org/html/2612.41437v1#S5.T2
[table4]: https://arxiv.org/html/2612.41437v1#S5.T4
[table5]: https://arxiv.org/html/2612.41437v1#S5.T5
[table6]: https://arxiv.org/html/2612.41437v1#S5.T6
[table13]: https://arxiv.org/html/2612.41437v1#A6.T13
[fig6]: https://arxiv.org/html/2612.41437v1#S5.F6
[fig7]: https://arxiv.org/html/2612.41437v1#S5.F7
[fig8]: https://arxiv.org/html/2612.41437v1#S5.F8
[fig9]: https://arxiv.org/html/2612.41437v1#S5.F9
[fig11]: https://arxiv.org/html/2612.41437v1#S5.F11
[fig12]: https://arxiv.org/html/2612.41437v1#S6.F12
[project]: https://rua-r1.github.io/#results
[franka-guide]: https://github.com/RLinf/RPent/blob/reproduce/rua-r1/robots/rl/real_robot/real_franka/README.md
