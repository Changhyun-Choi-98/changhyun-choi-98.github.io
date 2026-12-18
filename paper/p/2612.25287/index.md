---
layout: paper-brief
nav_exclude: true
section: paper
title: "RUABench: A Real-Time Dynamic Manipulation Benchmark for Robot-Use Agents"
description: "In RUABench, extra reasoning raised GPT-6.2 Astra’s success rate by 12.33 percentage points when simulation paused for inference and 0.28 in real time."
paper_id: "arxiv:2612.25287"
permalink: /paper/p/2612.25287/
comment_id: "paper-2612.25287"
date: '2026-12-17'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["RUABench Team", "Yixian Zhang", "Peihong Wang", "Shengbang Liu", "Shengjie Ye", "Xingyu Liu", "Huanming Zhang", "Yuzhuo Miao", "Mingjie Wei", "Le Yu", "Chang Ge", "Haoyang Yu", "Weiwen Zhu", "Zhiyi He", "Zhengye Du", "Tianlin Li", "Yufan Chen", "Bencheng Zhou", "Lingkun Long", "Yihan Xiao", "Tianyi Wang", "Zhenyuan Zhou", "Maocheng Zuo", "Yutong Zhu", "Wenhao Tang", "Xudong Huang", "Qixin Zeng", "Quanlu Zhang", "Ao Zhou", "Kaifeng Zhang", "Xiaoxiao Long", "Lijun Yue", "Weinan Zhang", "Guanbin Li", "Yufeng Yue", "Yaodong Yang", "Lun Li", "Hongyang Li", "Yang Ye", "Jianfei Yang", "Lin Shao", "Liang Lin", "Jianlei Yang", "Boxun Li", "Yu Wang", "Wenbo Ding", "Feng Gao", "Chao Yu"]
affiliations: ["THU", "Striding AI", "Infinigence AI", "Sharpa", "Tencent Robotics X", "Xspark AI", "CAICT", "ZGCA", "BUAA", "BIT", "NUS", "NTU", "HKU", "PKU", "SJTU", "NJU", "HIT", "HUST", "SYSU", "SCU", "SDU", "BUPT"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.25287v1
aliases: ["RUABench", "Robot-Use Agent Benchmark", "RPent", "Load Eggs", "Stamp Sheets"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.25287v1
  - label: Project
    url: https://ruabench.github.io/
  - label: Evaluation code
    url: https://github.com/RLinf/RUABench
  - label: Simulation assets
    url: https://huggingface.co/datasets/RLinf/RUABench/tree/main/
  - label: Protocol and task rubrics
    url: https://ruabench.github.io/docs/
summary: "With simulation paused during inference, GPT-6.2 Astra’s success rate rose from 9.77% to 22.10% when the authors increased its reasoning effort. On the same 1,095 layouts in real time, it moved from 1.46% to 1.74%."
summary_ko: "Inference 중 시뮬레이션을 멈춘 조건에서 GPT-6.2 Astra의 추론량을 늘리자 성공률이 9.77%에서 22.10%로 올랐다. 같은 1,095개 장면을 실시간으로 진행했을 때는 1.46%에서 1.74%로 오르는 데 그쳤다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, contribution.benchmark, contribution.system, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, goal.control-responsiveness]
featured_tags: [contribution.benchmark, system.rua, robust.latency-shift, eefmodel.sharpa-wave, metric.simulation-success-rate]
conditions:
  - label: "RUABench · 57 workflows, 73 configurations and four timing modes · public agent interface"
    source: "§§3–4, Table 2 and Tables 5–6, 9–10, Appendix C.3, PDF pp. 6–14, 28–30, 34–35, 37"
    tags: [resourcerole.introduced, evalenv.simulation, sim.isaac-sim, sim.physx, envframework.isaac-lab, system.rua, agent.tool-use, agent.code-generation, modality.language, cameraview.multi-view, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-domain-evaluation, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, robust.visual-shift, robust.latency-shift, metric.success-rate, metric.task-score, metric.latency, metric.policy-frequency, release.evaluation-code, release.open-code, release.simulator-assets, repro.evaluation-script]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "RPent · six zero-shot agents at low effort · 15 layouts each except one for Claude Opus 5.5"
    source: "§5.1, Table 2 and Appendix C.1, PDF pp. 14, 34–35"
    tags: [methodrole.baseline, evalenv.simulation, system.rua, family.vlm, modelscope.foundation-model, modelname.qwen, access.api-access, trainstage.training-free, exposure.zero-shot, agent.code-generation, agent.tool-use, action.policy-code, action.cartesian-pose, action.cartesian-delta, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.task-score]
  - label: "GPT-6.2 Astra · low and xhigh reasoning effort · 1,095 matched layouts per timing mode"
    source: "§6.4, Fig. 8, Appendices C.3, D.3 and Tables 17–18, PDF pp. 18, 37, 41, 44"
    tags: [methodrole.ablation, evalenv.simulation, system.rua, exposure.zero-shot, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, robust.latency-shift, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.task-score, metric.latency]
  - label: "Single-arm Panda · 42 gripper configurations · agent outcomes, tool calls and time shares"
    source: "Tables 5, 9, 10, 13 and 17, Fig. 9, PDF pp. 19, 28, 34–35, 39, 44"
    tags: [methodrole.baseline, evalenv.simulation, system.rua, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, eef.parallel-gripper, action.gripper-command, task.grasping, task.pick-and-place, task.folding, task.button-pressing, execution.closed-loop, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Dual-arm ARX5 · 18 parallel-gripper configurations · RPent agent outcomes"
    source: "Tables 5, 10, 13 and 17, Appendix F, PDF pp. 28, 35, 39, 44, 50–55"
    tags: [methodrole.baseline, evalenv.simulation, system.rua, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, action.gripper-command, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.pouring, execution.closed-loop, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "FR3 and one Sharpa Wave W01 · eight configurations · RPent outcomes and Stamp Sheets failure"
    source: "Tables 5, 10, 13 and 17, Fig. 11c, Appendix F.3, PDF pp. 28, 35, 39, 44, 46, 56"
    tags: [methodrole.baseline, evalenv.simulation, system.rua, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, eefmodel.sharpa-wave, task.grasping, task.tool-use, execution.closed-loop, metric.success-rate, metric.task-score, probe.error-analysis]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Dual-arm ARX5 with two Sharpa Wave W01 hands · five configurations · RPent outcomes and Load Eggs failure"
    source: "Tables 5, 10, 13 and 17, Fig. 11b, Appendix F.3, PDF pp. 28, 35, 39, 44, 46, 56"
    tags: [methodrole.baseline, evalenv.simulation, system.rua, embodiment.fixed-base-arm, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, task.grasping, task.pick-and-place, task.pouring, object.fragile-object, execution.closed-loop, metric.success-rate, metric.task-score, probe.error-analysis]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "Panda and ARX5 parallel grippers · 3,840 and 1,560 scripted demonstrations"
    source: "Appendix A.4 and Table 11, PDF pp. 29, 35–36"
    tags: [datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, resourcerole.fine-tuning-source, dataunit.trajectory, eef.parallel-gripper, annotation.action-label, annotation.language-instruction, modality.proprioception, cameraview.multi-view, action.joint-position, action.gripper-command]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
  - label: "FR3 with Sharpa Wave W01 · 42 VR demonstrations expanded with MimicGen · 864 retained trajectories"
    source: "Appendix A.4 and Table 11, PDF pp. 29, 35–36"
    tags: [datasource.simulation-data, datasource.human-demonstrations, collectionmethod.teleoperation, resourcerole.fine-tuning-source, dataunit.trajectory, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, eefmodel.sharpa-wave, annotation.action-label, annotation.language-instruction, modality.proprioception, cameraview.multi-view, action.joint-position]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, stage.data-collection]
  - label: "π0.5 · full fine-tuning per platform · Panda, dual ARX5 grippers and single FR3 hand, 68 configurations"
    source: "Tables 11–13, Appendices C.2–C.3 and D.1, PDF pp. 35–39"
    tags: [methodrole.baseline, evalenv.simulation, system.end-to-end-policy, modelname.pi0-5, family.vla, mechanism.flow-matching, trainstage.fine-tuning, adapt.full-fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, modality.language, modality.proprioception, action.joint-position, execution.action-chunking, execution.open-loop, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.task-score, metric.latency]
  - label: "GR00T N1.7 · frozen vision and language backbones · Panda and dual ARX5 grippers"
    source: "Tables 11–13 and Appendix C.2, PDF pp. 35–39"
    tags: [methodrole.baseline, evalenv.simulation, system.end-to-end-policy, modelname.gr00t-n1-7, family.vla, backbone.dit, trainstage.fine-tuning, adapt.frozen-backbone, adapt.head-only-tuning, traincoverage.multi-task-training, learning.imitation-learning, eef.parallel-gripper, action.joint-position, execution.action-chunking, execution.open-loop, metric.success-rate, metric.task-score, metric.latency]
  - label: "GR00T N1.7 · full fine-tuning on FR3 with one Sharpa Wave W01 hand"
    source: "Tables 11–13 and Appendix D.1, PDF pp. 35–39"
    tags: [methodrole.baseline, evalenv.simulation, system.end-to-end-policy, modelname.gr00t-n1-7, family.vla, backbone.dit, trainstage.fine-tuning, adapt.full-fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, armcount.single-arm, armmodel.franka-research-3, eef.dexterous-hand, eefmodel.sharpa-wave, action.joint-position, execution.action-chunking, execution.open-loop, metric.success-rate, metric.task-score, metric.latency]
  - label: "FastWAM · Panda and dual ARX5 parallel grippers · 60 configurations"
    source: "Tables 11–13 and Appendices C.2–C.3, PDF pp. 35–39"
    tags: [methodrole.baseline, evalenv.simulation, system.end-to-end-policy, family.wam, mechanism.diffusion, trainstage.fine-tuning, traincoverage.multi-task-training, learning.imitation-learning, eef.parallel-gripper, action.joint-position, execution.action-chunking, execution.open-loop, metric.success-rate, metric.task-score, metric.latency]
  - label: "All three trained policies · ten held-out Panda compositions and five held-out dual-arm gripper tasks"
    source: "Tables 19–20 and Appendix E.2, PDF pp. 45–47"
    tags: [methodrole.baseline, evalenv.simulation, system.end-to-end-policy, eef.parallel-gripper, split.task-split, exposure.held-out, heldfrom.fine-tuning-holdout, unseen.unseen-task, unseen.unseen-combination, metric.success-rate, metric.task-score, goal.generalization]
  - label: "Single-GPU timing validity · MiniMax-M4 · RTX PRO 6000 and RTX 4090 at one, two or four workers"
    source: "§5.3, Table 4 and Appendix B.3, PDF pp. 15–16, 32"
    tags: [evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, system.rua, metric.throughput, metric.memory-footprint, metric.latency, probe.stress-test]
figures:
  - image: /paper/p/2612.25287/images/ruabench-timing.webp
    alt:
      en: "Three timelines compare a paused simulation, a delay replayed after inference and continuous physics during inference."
      ko: "시뮬레이션을 멈추는 방식, inference 뒤에 지연을 재현하는 방식, inference 중에도 물리 시뮬레이션을 계속하는 방식의 시간축."
    caption:
      en: "Trace the environment row below each red inference block. Only the bottom row lets the simulator produce new observations while the model is still working."
      ko: "붉은 inference 구간 바로 아래의 환경을 따라가 보자. 맨 아래 방식에서만 모델이 답을 내기 전에 다음 장면을 관측할 수 있다."
    locator: "Fig. 6 · PDF p. 11"
    source: "https://arxiv.org/pdf/2612.25287v1#page=11"
  - image: /paper/p/2612.25287/images/ruabench-eggs-stamp.webp
    alt:
      en: "Two Sharpa hands face a passing egg carton. Below, one Sharpa hand loses a stamp as a conveyor carries the next sheet away."
      ko: "위쪽은 양손 앞을 지나가는 달걀 포장판, 아래쪽은 한 손에서 도장이 빠지며 다음 종이가 지나가는 모습."
    caption:
      en: "Read each row from left to right. In Online-Medium the carton passes empty even after a correct discard. In Offline the belt still moves as the hand lifts the stamp."
      ko: "각 행을 왼쪽부터 보면 Online-Medium에서는 불량 달걀을 골라내고도 빈 포장판을 놓친다. Offline에서도 도장을 들어 올리는 동안 벨트가 움직인다."
    locator: "Fig. 11b–c · PDF p. 46"
    source: "https://arxiv.org/pdf/2612.25287v1#page=46"
  - image: /paper/p/2612.25287/images/ruabench-runtime.webp
    alt:
      en: "Simulation, camera and motion planning queues feed a shared robot interface with a separate timing check and outcome scorer."
      ko: "물리 시뮬레이션과 렌더링, 경로 계획을 별도로 실행하고 로봇 인터페이스에서 시간 검사와 결과 채점을 분리한 구조."
    caption:
      en: "Panel b separates the data sent to the robot from checks available only to the evaluator. The 788 to 29 ms change in panel d is peak simulator lag on one trace."
      ko: "b에서 로봇에 전달하는 관측과 평가기만 접근하는 정보를 구분할 수 있다. d의 788 ms와 29 ms는 최적화 전후 한 실행에서 기록한 시뮬레이터의 최대 지연이다."
    locator: "Fig. 7 · PDF p. 12"
    source: "https://arxiv.org/pdf/2612.25287v1#page=12"
  - image: /paper/p/2612.25287/images/ruabench-reasoning.webp
    alt:
      en: "Low and xhigh reasoning for GPT-6.2 Astra across four clocks, with success rates above and mean subtask scores below."
      ko: "시간 조건 네 가지에서 GPT-6.2 Astra의 low와 xhigh를 비교한 그래프. 위는 성공률, 아래는 평균 subtask score다."
    caption:
      en: "The vertical brackets show the benefit of xhigh over low across 73 configurations. The top gap is in percentage points, the bottom gap in points out of 100."
      ko: "점선 괄호는 73개 구성에서 xhigh가 low보다 얼마나 높았는지를 보여준다. 위쪽 차이는 %p, 아래쪽 차이는 100점 만점의 점수다."
    locator: "Fig. 8, right · PDF p. 18"
    source: "https://arxiv.org/pdf/2612.25287v1#page=18"
---

## At a Glance

- **Problem.** A robot can identify the right egg and still miss the carton. If the simulator stops while the model decides where to put the egg, it hides the cost of that decision.
- **Contribution.** RUABench runs 57 workflows in 73 robot and task configurations. Objects move, processes evolve and orders can change while a robot-use agent writes its next command.
- **Novelty.** The authors keep each task’s dynamics and deadlines fixed in simulated seconds. They vary how much wall time the model gets and check the simulator clock and camera delay at every control step.
- **Evidence.** On the same 1,095 simulated scenes, raising GPT-6.2 Astra’s reasoning effort from low to xhigh improved success by 12.33 percentage points with inference pauses and 0.28 points at real-time speed.
- **Limitation.** The agents take turns reasoning and acting. The experiment leaves open how much of the gap a controller could recover by doing both at once on a physical robot.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### The egg is in the right box. Why did the robot fail?

In **Load Eggs**, the robot faces two destinations. A gray box sits beside the supply tray. An empty carton moves along a rail in front of both arms. The robot must send every egg with a red sticker to the box, settle each plain egg in a separate cup of the carton and let go of all of them before the carton leaves. Once the robot spots a sticker, it knows where that egg belongs. For a plain egg, the position of the destination depends on when the fingers will open. [Task card, Appendix F.3](https://arxiv.org/pdf/2612.25287v1#page=56)

The robot in this simulation has two six-joint ARX5 arms, each carrying a 22-joint Sharpa Wave W01 hand. One fixed camera and a camera on each wrist supply synchronized 640 × 480 RGB-D views at 20 Hz. The agent gets the instruction, camera calibration, timestamps, joint readings, finger positions and end-effector poses. Only the evaluator can see the true velocities and poses of objects, contact forces and completion flags. The agent therefore has to infer the motion of the carton from its observations. [Table 5](https://arxiv.org/pdf/2612.25287v1#page=28) · [Table 9](https://arxiv.org/pdf/2612.25287v1#page=34)

Each episode starts a fresh Python session in RPent, the software that runs the agent’s code. Variables persist across the episode’s 100 allowed turns. Up to 100 primitive calls can run in one code block. A model can call `observe`, select a pixel on a cup and use `back_project` with the cached depth and camera calibration to obtain a 3D point. In the same block of code it can branch on that result, request a coordinated motion with `move_dual` and command the fingers with `set_hand`. The cuRobo planner knows the robot geometry and the static table. The agent remains responsible for targeting the moving cup. A second observation can update the position estimate, at the cost of some of the remaining time. This is one possible sequence of calls. The authors show the outcome of the egg trial without publishing a call-by-call trace in the paper. [§4.3](https://arxiv.org/pdf/2612.25287v1#page=13) · [Appendix C.1](https://arxiv.org/pdf/2612.25287v1#page=34) · [Table 10](https://arxiv.org/pdf/2612.25287v1#page=35)

In the recorded Online-Medium trial, GPT-6.2 Astra put a red-stickered egg into the stationary reject box. The carton passed empty before the robot seated a single plain egg. The authors attribute the miss to aiming at the observed position without allowing for the time needed to reach it. The evaluator checks the simulated world even if the agent calls `finish`. The published rubric gives three points for gently lifting an egg at least 3 cm and fifteen for each egg released and settled in the right place. To finish, all five eggs must stay released in their assigned destinations together for two seconds before the carton exits. The empty carton rules out success. The frames alone cannot establish the exact partial score. [Failure analysis, p. 44](https://arxiv.org/pdf/2612.25287v1#page=44) · [Fig. 11b](https://arxiv.org/pdf/2612.25287v1#page=46) · [Authors’ Load Eggs rubric](https://ruabench.github.io/docs/load-eggs.html)

{% assign failures = page.figures[1] %}
{% include paper-figure.html figure=failures lang="en" %}

The lower row shows why even **Offline** can be hard. In Stamp Sheets, Astra closes a single W01 hand around a narrow handle without first shaping the fingers to fit. It stamps the first blank sheet. Contact tilts the handle, the stamp slips on the lift, and the next blank sheet passes unmarked. Offline pauses simulation during inference. The conveyor moves during the lift and any explicit wait. The task also requires the hand to lift the stamp at least 4 cm clear for 0.25 seconds after an imprint. A visible mark alone cannot confirm that the first scoring condition held. [Appendix E.1](https://arxiv.org/pdf/2612.25287v1#page=44) · [Fig. 11c](https://arxiv.org/pdf/2612.25287v1#page=46) · [Stamp Sheets rubric](https://ruabench.github.io/docs/stamp-sheets.html)

### How old is a coordinate when the robot uses it?

Suppose a camera captures a cup with **W** simulated seconds of reach left. The frame takes **A** wall seconds to arrive, and the agent takes another **τ** seconds to submit a command. At a rate of **ρ** simulated seconds per wall second, the remaining window at submission is **max(0, W − ρ(A + τ))**. The arm still has to travel and the fingers have to release. In the authors’ example, 100 ms for the image and 400 ms for the client consume 125 ms of simulated time at Online-Medium, where ρ is ¼. The same delays consume 500 ms at Online-Real-Time. These are example delays, separate from the egg trial. [Eq. 1](https://arxiv.org/pdf/2612.25287v1#page=10) · [Timestamp example, Appendix B.5](https://arxiv.org/pdf/2612.25287v1#page=33)

One simulated second takes eight wall seconds in Online-Slow, four in Online-Medium and one in Online-Real-Time. The robot’s speed limits, rail schedule and task horizon all keep their values in simulation time. In [Load Eggs](https://ruabench.github.io/docs/load-eggs.html), the 240-second simulation limit allows 1,920, 960 and 240 seconds of wall time respectively. A particular cup can leave reach much sooner. Replaying a delay after the model has answered would skip the opportunity to observe or cancel a movement during that interval. RUABench keeps producing images throughout. The tested RPent agents still make synchronous model calls. Once the robot runs out of queued targets, it holds its last pose until another command arrives. [Fig. 6](https://arxiv.org/pdf/2612.25287v1#page=11) · [Table 6](https://arxiv.org/pdf/2612.25287v1#page=30) · [Action queue](https://arxiv.org/pdf/2612.25287v1#page=34)

The same timing issue arises with a stationary target. In Titrate Solution, closing the valve stops the inflow, but fluid already in the beaker keeps mixing. The simulator updates a hidden analytical process model and shows its effect as a color change. Of three illustrated attempts, early closure leaves yellow liquid and late closure turns it blue. Only the middle attempt allows enough residual mixing to reach uniform green. A controller waiting for the final color before starting to close the valve can already be late. [Fig. 10 and Appendix A.1](https://arxiv.org/pdf/2612.25287v1#page=28)

### How does a trial enter the score?

The authors let objects settle under gravity before they start the clock. They save the exact poses, joint states, task parameters, appearance, instruction and seed. They keep a layout only if a reference expert can solve it and exclude that expert trajectory from training. This prevents tiny differences after a reset from changing the starting grasp. Each robot and task combination gets five layouts in each of three backgrounds. The 73 configurations include 42 single-arm Panda gripper tasks, 18 dual-arm ARX5 gripper tasks, eight single-arm Franka Research 3 tasks with a W01 and five dual-arm ARX5 tasks with two W01 hands. Eight workflows appear on three platforms each, accounting for the difference between 57 workflows and 73 configurations. [§3.2](https://arxiv.org/pdf/2612.25287v1#page=9) · [Appendix A.3](https://arxiv.org/pdf/2612.25287v1#page=29) · [Appendix C.3](https://arxiv.org/pdf/2612.25287v1#page=37)

{% assign runtime = page.figures[2] %}
{% include paper-figure.html figure=runtime lang="en" %}

A brief simulator freeze during a grasp can disappear from an episode average if the simulation catches up later. Isaac Sim and Isaac Lab run PhysX on the CPU at 200 Hz while separate workers render images and plan motions. At each 50 ms control step, the evaluator measures clock lag and image delivery delay separately. In real time both peaks must stay below 500 ms, with sustained clock lag below 250 ms over a 250 ms window. If a limit is breached, the system flags an infrastructure fault and stops the trial. All 630 real-time Panda trials with Astra met the timing criteria on the first run, with 244 ms peak clock lag. [§4.1](https://arxiv.org/pdf/2612.25287v1#page=12) · [§5.3](https://arxiv.org/pdf/2612.25287v1#page=16) · [Appendix B.1](https://arxiv.org/pdf/2612.25287v1#page=30)

**Success rate** counts episodes satisfying every physical and timing condition. **Score** gives 0–100 points for subtask conditions that hold at the end. The online **AT-Score** averages cumulative progress over the time budget, so earlier progress earns more credit. The authors average layouts within each configuration, then give each configuration equal weight. An overall result gives each of the four modes equal weight. The six agents use low reasoning effort by default. API limits restricted Claude Opus 5.5 to one layout per configuration, so its 2.74% real-time success and Astra’s 1.46% come from 73 and 1,095 trials respectively. [Table 2 and §5.1](https://arxiv.org/pdf/2612.25287v1#page=14) · [Eq. 3](https://arxiv.org/pdf/2612.25287v1#page=37)

## What the Benchmark Reveals

### Where did the three extra successes come from?

The cleanest comparison keeps GPT-6.2 Astra, the prompt template, robot primitives, execution limits and all 1,095 layouts fixed. Within each timing mode the authors change the reasoning effort from low to xhigh. Offline, mean wall time per episode rises from 1,143 to 1,942 seconds while simulated time falls from 130 to 112 seconds. The clock can absorb extra computation in this mode. Those means include failures, so a shorter simulated duration alone cannot tell us how quickly a successful robot finished. In real time, the two mean wall times are 146 and 147 seconds. [Controlled setup](https://arxiv.org/pdf/2612.25287v1#page=37) · [Tables 17–18](https://arxiv.org/pdf/2612.25287v1#page=44)

{% assign effort = page.figures[3] %}
{% include paper-figure.html figure=effort lang="en" %}

The gap in success rate narrows from 12.33 percentage points Offline to 10.68 in Slow, 2.37 in Medium and 0.28 in Real-Time. The last gap hides changes in opposite directions. Each row below compares low → xhigh in **Online-Real-Time**, using the same external and wrist RGB-D interface. The counts are my reconstruction from the rounded percentages and 15 trials per configuration. [Table 17](https://arxiv.org/pdf/2612.25287v1#page=44) · [Appendix D.3](https://arxiv.org/pdf/2612.25287v1#page=41)

| Simulated robot | Trials per effort | Success rate | Completions | Mean Score |
| --- | ---: | ---: | ---: | ---: |
| Panda · gripper | 630 | 2.22% → 3.02% | 14 → 19 | 10.76 → 12.42 |
| Dual ARX5 · grippers | 270 | 0.74% → 0% | 2 → 0 | 5.31 → 3.12 |
| FR3 · one W01 | 120 | 0% → 0% | 0 → 0 | 3.64 → 3.52 |
| Dual ARX5 · two W01s | 75 | 0% → 0% | 0 → 0 | 1.87 → 1.07 |
| All configurations | 1,095 | 1.46% → 1.74% | 16 → 19 | 8.03 → 8.37 |

The Panda gained five completions while the dual grippers lost two. On both robots equipped with W01 hands, real-time success stayed at zero at both effort levels. The net gain of three does not identify which individual layouts switched outcomes. With inference pauses, the two-hand group rose from 0% to 9.33% success. That difference also cautions against reading the real-time zeros as an isolated test of hand dexterity. The platforms face different tasks, and the evaluator keeps contact forces private. [Table 9](https://arxiv.org/pdf/2612.25287v1#page=34) · [Effort by robot](https://arxiv.org/pdf/2612.25287v1#page=44)

Across the 42 Panda configurations, averaging the three online modes, Astra spent 73.0% of wall time on inference and 24.2% on action execution. Calls to robot tools fell from 88 per episode Offline to 52 online. A single Python turn can issue several calls. The profile measures where time went in this synchronous setup. [SpecRUA’s bottle example](/paper/p/2612.14929/) illustrates an alternative that prepares visual queries during a lift and measures positions afterward. Its basket stays put. In Load Eggs the receiving cup keeps moving even after the fresh measurement. [Fig. 9 and §6.5](https://arxiv.org/pdf/2612.25287v1#page=19)

### What changes with a trained policy?

On the same 630 Panda layouts, the mean Score in Medium favored Astra at low effort over the vision-language-action policy π0.5, 23.64 to 16.55. In real time π0.5 led 16.33 to 10.76, with 5.87% versus 2.22% success, a lead of 3.65 percentage points. The authors fine-tuned π0.5 on 3,840 scripted trajectories across 32 Panda tasks using RGB views, instructions and joint state. The controller executes 50 sets of absolute joint and gripper targets at 20 Hz before asking the policy for another prediction. That gives the robot 2.5 seconds of motion per query. GR00T N1.7 and FastWAM execute 16 and 32 steps respectively on Panda. Each policy keeps the same checkpoint across clocks. [Training data](https://arxiv.org/pdf/2612.25287v1#page=35) · [Table 12](https://arxiv.org/pdf/2612.25287v1#page=36) · [Rollout settings](https://arxiv.org/pdf/2612.25287v1#page=37) · [Table 13](https://arxiv.org/pdf/2612.25287v1#page=39)

All three policies failed to complete any of the ten held-out Panda compositions even Offline. For π0.5, finding a ball under a cup earned 51.33 points and bouncing a ball off a board into a basket earned 56.00. Bank Hidden Ball requires the robot to uncover the same ball, load it onto a ramp before a gate opens and position the board, with no reset between stages. The score fell to 2.00. The real-time lead on the mixed set therefore says little about a new combination of skills. None of the three trained policies ran on the dual-W01 suite that includes Load Eggs. [Table 20](https://arxiv.org/pdf/2612.25287v1#page=45) · [Appendix E.2](https://arxiv.org/pdf/2612.25287v1#page=47) · [Task card](https://arxiv.org/pdf/2612.25287v1#page=56) · [Evaluation coverage](https://arxiv.org/pdf/2612.25287v1#page=37)

## Further Analysis

For a moving target, I would keep RUABench’s paired timestamps and add the instant the fingers actually release. That would separate time spent choosing a destination from time spent reaching it. [Appendix B.5](https://arxiv.org/pdf/2612.25287v1#page=33)

**Limitation (authors).** The reported agent trials use synchronous turns in simulation, leaving physical robots and controllers that combine deliberation with fast feedback for future work. [§7](https://arxiv.org/pdf/2612.25287v1#page=19)

**Proposed check.** On the same Load Eggs layouts, compare aiming at the last observed cup position with extrapolating it to release time from two frames, holding the model and grasp routine fixed and scoring both placement error and the final two-second hold.

### Related Papers

- [What moves during policy inference in LIBERO-Dynamic](/paper/p/2610.24579/)
- [How StreamRUA rechecks queued grasps when objects move](/paper/p/2612.26902/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 불량 달걀을 정확히 골라내도 나머지 달걀을 담을 포장판이 지나가 버리면 작업은 실패한다. 모델이 놓을 위치를 정하는 동안 시뮬레이터를 멈추면 이 판단에 걸린 시간이 결과에 미치는 영향을 놓치기 쉽다.
- **기여.** RUABench는 작업 57종을 로봇과 조합해 73개 조건을 만들었다. Robot-use agent가 다음 명령을 작성하는 동안에도 물체가 움직이고 용액이 섞이며 주문이 바뀐다.
- **Novelty.** 물체의 운동과 작업 기한은 시뮬레이션 시간 기준으로 고정하고, 모델이 쓸 수 있는 실제 시간을 바꾼다. 매 제어 주기마다 시뮬레이터의 시계와 카메라 영상 전달 지연을 검사한다.
- **검증.** 동일한 시뮬레이션 장면 1,095개에서 GPT-6.2 Astra의 추론량을 low에서 xhigh로 늘렸다. 성공률은 inference 중 시뮬레이션을 멈추면 12.33%p, 실시간으로 진행하면 0.28%p 올랐다.
- **한계.** 평가한 agent들은 판단과 동작을 번갈아 수행했다. 실물 로봇에서 두 작업을 병행하면 이 차이를 얼마나 줄일 수 있을지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 불량 달걀을 제대로 골라냈는데 왜 실패했을까?

**Load Eggs**에서 로봇은 달걀을 두 곳으로 나눠 옮긴다. 달걀이 놓인 쟁반 옆에는 회색 상자가 있고, 두 팔 앞에는 빈 달걀 포장판이 레일을 따라 움직인다. 빨간 스티커가 붙은 달걀은 회색 상자에, 표시가 없는 달걀은 움직이는 포장판의 빈칸에 하나씩 넣어야 한다. 포장판이 출구를 지나기 전에 모든 달걀에서 손을 떼야 한다. 스티커를 발견하면 그 달걀을 놓을 자리는 정해진다. 표시가 없는 달걀은 **손가락을 언제 펼 것인가**에 따라 놓을 좌표가 달라진다. [부록 F.3 과제 설명](https://arxiv.org/pdf/2612.25287v1#page=56)

시뮬레이션 속 로봇은 6자유도 ARX5 팔 두 개에 각각 22자유도 Sharpa Wave W01 손을 달았다. 외부 고정 카메라 한 대와 양쪽 손목 카메라가 640 × 480 RGB-D 영상을 20 Hz로 동기화해 제공한다. Agent는 지시문, 카메라 보정값, 촬영 시각과 현재 시각, 관절값, 손과 end-effector의 상태를 받는다. 물체의 실제 위치와 자세, 속도, 접촉력, 각 단계의 완료 여부는 평가기만 볼 수 있다. 포장판이 어느 방향으로 얼마나 움직이는지는 agent가 관측에서 알아내야 한다. [표 5](https://arxiv.org/pdf/2612.25287v1#page=28) · [표 9](https://arxiv.org/pdf/2612.25287v1#page=34)

Agent의 코드를 실행하는 RPent는 episode마다 새 Python 세션을 연다. 한 episode에서 최대 100턴까지 앞선 턴에 저장한 변수를 이어서 쓸 수 있다. 한 코드 블록에서 로봇 조작 함수를 호출할 수 있는 횟수도 최대 100회다. 예를 들어 모델은 `observe`로 장면을 확인하고 포장판의 빈칸에서 한 픽셀을 고른다. `back_project`에 그 픽셀을 넘기면 저장해 둔 depth와 카메라 보정값으로 3차원 좌표를 얻을 수 있다. 한 코드 블록 안에서 그 결과에 따라 다음 동작을 정하고, `move_dual`로 두 팔을 함께 움직이거나 `set_hand`로 손가락 자세를 지정할 수 있다. 경로를 계산하는 cuRobo가 아는 것은 로봇의 기구학과 고정된 작업대의 형상까지다. 움직이는 칸을 어디서 만날지는 agent가 정해야 한다. 다시 관측하면 위치를 갱신할 수 있지만 그동안 달걀을 옮길 시간도 줄어든다. 이 흐름은 공개된 함수로 가능한 예다. 논문은 이 시행에서 호출한 함수의 전체 순서까지 싣지는 않았다. [§4.3](https://arxiv.org/pdf/2612.25287v1#page=13) · [부록 C.1](https://arxiv.org/pdf/2612.25287v1#page=34) · [표 10](https://arxiv.org/pdf/2612.25287v1#page=35)

실제 Online-Medium 시행에서 GPT-6.2 Astra는 빨간 스티커가 붙은 달걀을 고정된 회색 상자에 넣었다. 표시가 없는 달걀을 한 개도 내려놓기 전에 빈 포장판이 지나갔다. 저자들은 손이 도착할 때까지 포장판이 이동할 거리를 감안하지 않고 관측 당시의 좌표를 목표로 삼은 점을 원인으로 짚었다. Agent가 `finish`를 호출해도 평가기는 시뮬레이션 상태를 직접 검사한다. 공개 채점표에 따르면 달걀을 깨뜨리지 않고 부드럽게 3 cm 이상 들어 올리면 개당 3점, 정해진 곳에 내려놓고 손을 뗀 뒤 안정되면 개당 15점이다. 작업을 완수하려면 포장판이 출구를 지나기 전에 달걀 다섯 개가 모두 제자리에 놓이고 손에서 떨어진 상태가 동시에 2초간 유지돼야 한다. 빈 포장판만 봐도 완수에 실패했다는 것은 알 수 있다. 이 장면만으로 정확한 부분 점수까지 계산할 수는 없다. [실패 분석, 44쪽](https://arxiv.org/pdf/2612.25287v1#page=44) · [그림 11b](https://arxiv.org/pdf/2612.25287v1#page=46) · [저자의 Load Eggs 채점표](https://ruabench.github.io/docs/load-eggs.html)

{% assign failures = page.figures[1] %}
{% include paper-figure.html figure=failures lang="ko" %}

아래 행은 **Offline**에서도 시간에 쫓길 수 있는 이유를 보여준다. Stamp Sheets에서 Astra는 W01 한 손으로 도장을 잡는다. 가느다란 손잡이에 맞게 미리 손가락 모양을 잡지 않고 바로 오므렸다. 첫 번째 빈 종이에 도장을 찍었지만, 누를 때 손잡이가 기울면서 들어 올리는 도중 손에서 빠졌다. 다음 빈 종이는 도장이 찍히지 않은 채 지나갔다. Offline에서 시뮬레이션이 멈추는 구간은 inference 중이다. 팔이 도장을 들어 올리거나 명시적으로 기다리라는 명령을 실행하는 동안에는 벨트가 움직인다. 채점표는 도장을 찍은 뒤 종이에서 적어도 4 cm 들어 올려 0.25초 동안 유지할 것도 요구한다. 종이에 자국이 보인다는 사실만으로는 첫 단계의 점수도 확정할 수 없다. [부록 E.1](https://arxiv.org/pdf/2612.25287v1#page=44) · [그림 11c](https://arxiv.org/pdf/2612.25287v1#page=46) · [Stamp Sheets 채점표](https://ruabench.github.io/docs/stamp-sheets.html)

### 명령을 보내는 순간, 남은 시간은 얼마일까?

카메라가 포장판을 촬영한 순간, 빈칸이 손에 닿는 범위를 벗어나기까지 시뮬레이션 시간으로 W초가 남았다고 하자. 촬영한 영상이 agent에게 도착하기까지 실제 시간으로 A초, 그 영상을 받은 뒤 명령을 보내기까지 τ초가 걸린다. 실제 1초에 시뮬레이션이 ρ초 진행되면 명령을 보낸 순간 남은 시간은 **max(0, W − ρ(A + τ))**다. 이 안에 팔이 이동하고 손가락도 펴야 한다. 논문의 계산 예시에서는 영상 전달에 100 ms, 명령 제출까지 추가로 400 ms가 걸린다. ρ가 ¼인 Online-Medium에서 소진한 시간은 125 ms, Online-Real-Time에서는 500 ms다. 이 수치는 지연 계산을 설명하는 예시로, 달걀 시행에서 측정한 값은 공개되지 않았다. [식 1](https://arxiv.org/pdf/2612.25287v1#page=10) · [부록 B.5의 시각 계산 예시](https://arxiv.org/pdf/2612.25287v1#page=33)

시뮬레이션 1초가 흐르는 데 Online-Slow에서는 실제 8초, Online-Medium에서는 4초, Online-Real-Time에서는 1초가 걸린다. 시뮬레이션 시간을 기준으로 보면 로봇의 속도 제한과 레일의 운행 일정, 작업 기한은 모두 같다. [Load Eggs](https://ruabench.github.io/docs/load-eggs.html)의 제한 시간 240초는 실제 시간으로 각각 1,920초, 960초, 240초다. 개별 칸이 손에 닿는 범위를 벗어나는 시점은 이보다 훨씬 이를 수 있다. 모델이 응답한 뒤에 지연된 시간만큼 시뮬레이션을 한꺼번에 진행하면 그사이 장면을 관측하거나 동작을 취소할 기회가 사라진다. RUABench는 모델이 판단하는 동안에도 새 영상을 만든다. 다만 실험에 쓴 RPent agent는 모델 응답을 기다린 뒤 다음 동작을 보내는 동기식이다. 실행 대기 중인 관절 목표를 모두 소진하면 로봇은 다음 명령이 올 때까지 마지막 자세를 유지한다. [그림 6](https://arxiv.org/pdf/2612.25287v1#page=11) · [표 6](https://arxiv.org/pdf/2612.25287v1#page=30) · [명령 대기열](https://arxiv.org/pdf/2612.25287v1#page=34)

목표물이 제자리에 있어도 같은 문제가 생긴다. Titrate Solution에서 밸브를 닫으면 유입은 멈추지만 비커에 들어간 액체는 계속 섞인다. 시뮬레이터는 과제별 수식으로 내부 상태를 갱신하고, agent에게는 그 결과를 색 변화로 보여준다. 그림 10에서 밸브를 일찍 닫자 용액이 노란색에 머물렀고, 늦게 닫자 파란색으로 변했다. 세 번 중 가운데 시행에서만 밸브를 잠근 뒤 남은 액체가 마저 섞이면서 비커 전체가 균일한 녹색이 됐다. 최종 목표인 녹색을 화면에서 확인한 뒤 밸브를 닫기 시작하면 이미 늦을 수 있다. [그림 10과 부록 A.1](https://arxiv.org/pdf/2612.25287v1#page=28)

### 한 번의 시행은 어떻게 평균에 들어갈까?

저자들은 시계를 돌리기 전에 물체가 중력에 따라 제자리에 안착할 때까지 기다린다. 그때의 물체 위치와 자세, 관절 상태, 과제 설정, 장면 외관, 지시문, 난수 seed를 함께 저장한다. 기준 프로그램인 expert가 그 상태에서 풀 수 있는 장면만 남기고, 이때 얻은 trajectory는 학습에서 제외한다. 같은 seed로 초기화해도 접촉 때문에 물체가 조금씩 다르게 놓여 첫 파지의 난도가 바뀔 수 있기 때문이다. 로봇과 과제의 조합마다 배경 세 가지에 다섯 장면씩을 준비한다. Panda 한 팔과 평행 그리퍼가 42개 구성, ARX5 양팔과 평행 그리퍼가 18개, Franka Research 3 한 팔과 W01이 8개, ARX5 양팔과 W01 두 손이 5개다. 작업 57종 중 8종을 각기 세 플랫폼에서 수행해 총 73개 구성이 된다. [§3.2](https://arxiv.org/pdf/2612.25287v1#page=9) · [부록 A.3](https://arxiv.org/pdf/2612.25287v1#page=29) · [부록 C.3](https://arxiv.org/pdf/2612.25287v1#page=37)

{% assign runtime = page.figures[2] %}
{% include paper-figure.html figure=runtime lang="ko" %}

파지 순간에 시뮬레이터가 잠시 멈췄다가 이후에 속도를 높여 따라잡으면 episode 평균으로는 정지를 발견하기 어렵다. 저자들은 Isaac Sim과 Isaac Lab에서 CPU로 PhysX를 200 Hz로 실행하고, 영상 렌더링과 경로 계획은 별도 프로세스에 맡겼다. 평가기는 50 ms마다 시뮬레이션 시계가 목표보다 늦어진 시간과 영상이 전달되는 데 걸린 시간을 따로 잰다. 실시간 조건에서는 두 값의 최댓값이 각각 500 ms 미만이어야 하고 250 ms 구간의 평균 시계 지연도 250 ms 미만이어야 한다. 기준을 벗어나면 실행 환경 오류로 표시하고 해당 시행을 중단한다. Astra가 Panda로 수행한 실시간 630회는 모두 첫 시행에서 이 검사를 통과했다. 시계 지연의 최댓값은 244 ms였다. [§4.1](https://arxiv.org/pdf/2612.25287v1#page=12) · [§5.3](https://arxiv.org/pdf/2612.25287v1#page=16) · [부록 B.1](https://arxiv.org/pdf/2612.25287v1#page=30)

**Success rate**는 물리 조건과 시간 조건을 전부 만족한 시행의 비율이다. **Score**는 종료 시점에 충족된 세부 조건으로 매긴 100점 만점의 점수다. 온라인에서만 쓰는 **AT-Score**는 주어진 시간 전체에 걸쳐 누적 진척도를 평균하므로 같은 진척도에 일찍 도달할수록 높아진다. 각 구성 안에서 장면별 결과를 먼저 평균하고, 구성마다 동일한 가중치를 준다. 전체 성적에서는 네 시간 조건의 가중치도 같다. 여섯 agent의 기본 추론량은 low다. Claude Opus 5.5는 API 제한으로 구성마다 한 장면만 평가했다. 실시간 성공률이 Claude 2.74%, Astra 1.46%였을 때 시행 수는 각각 73회와 1,095회로 다르다. [표 2와 §5.1](https://arxiv.org/pdf/2612.25287v1#page=14) · [식 3](https://arxiv.org/pdf/2612.25287v1#page=37)

## 벤치마크에서 드러난 차이

### 실시간에서 늘어난 성공 세 건은 어디서 왔을까?

추론량의 효과를 가장 직접적으로 볼 수 있는 비교에서는 GPT-6.2 Astra와 프롬프트 형식, 로봇 조작 함수, 실행 한도, 시작 장면 1,095개를 모두 고정했다. 각 시간 조건 안에서 reasoning effort만 low에서 xhigh로 바꿨다. Offline에서는 episode당 실제 경과 시간이 평균 1,143초에서 1,942초로 늘었지만 시뮬레이션 시간은 130초에서 112초로 줄었다. 이 조건에서는 계산이 길어져도 그만큼 시뮬레이션 시간이 흐르지 않는다. 평균에는 실패한 시행도 들어가므로 성공한 로봇이 더 빨리 작업을 마쳤는지는 이 수치만으로 알 수 없다. 실시간에서는 실제 경과 시간이 각각 146초와 147초였다. [비교 조건](https://arxiv.org/pdf/2612.25287v1#page=37) · [표 17–18](https://arxiv.org/pdf/2612.25287v1#page=44)

{% assign effort = page.figures[3] %}
{% include paper-figure.html figure=effort lang="ko" %}

성공률 차이는 Offline 12.33%p에서 Slow 10.68%p, Medium 2.37%p, Real-Time 0.28%p로 줄어든다. 마지막 수치 안에는 서로 반대 방향의 변화가 섞여 있다. 아래 표는 외부와 손목의 RGB-D 영상을 쓰는 **Online-Real-Time**에서 low → xhigh 순으로 비교한 결과다. 성공 횟수는 논문이 반올림해 표시한 비율과 구성당 15회라는 시행 수로 필자가 역산했다. [표 17](https://arxiv.org/pdf/2612.25287v1#page=44) · [부록 D.3](https://arxiv.org/pdf/2612.25287v1#page=41)

| 시뮬레이션 로봇 | 추론량별 시행 수 | 성공률 | 성공 횟수 | 평균 Score |
| --- | ---: | ---: | ---: | ---: |
| Panda · 그리퍼 | 630 | 2.22% → 3.02% | 14 → 19 | 10.76 → 12.42 |
| ARX5 양팔 · 그리퍼 | 270 | 0.74% → 0% | 2 → 0 | 5.31 → 3.12 |
| FR3 · W01 한 손 | 120 | 0% → 0% | 0 → 0 | 3.64 → 3.52 |
| ARX5 양팔 · W01 두 손 | 75 | 0% → 0% | 0 → 0 | 1.87 → 1.07 |
| 전체 | 1,095 | 1.46% → 1.74% | 16 → 19 | 8.03 → 8.37 |

Panda에서는 성공이 다섯 건 늘고 양팔 그리퍼에서는 두 건 줄었다. W01 한 손과 양손 구성에서는 low와 xhigh 모두 실시간 성공률이 0%였다. 전체 성공 횟수가 세 건 늘었다는 사실만으로는 어느 장면에서 성공과 실패가 뒤바뀌었는지 알 수 없다. 반면 inference 중 시뮬레이션을 멈춘 조건에서는 W01 두 손의 성공률도 0%에서 9.33%로 올랐다. 실시간에서 기록한 0%만으로 손의 조작 능력을 따로 평가하기 어려운 이유다. 플랫폼마다 과제 구성이 다르고 접촉력은 평가기만 볼 수 있다. [표 9](https://arxiv.org/pdf/2612.25287v1#page=34) · [로봇별 추론량 비교, 표 17](https://arxiv.org/pdf/2612.25287v1#page=44)

Panda 42개 구성에서 세 온라인 모드를 평균하면 Astra는 실제 경과 시간의 73.0%를 inference에, 24.2%를 동작 실행에 썼다. 한 episode에서 로봇 도구를 호출한 횟수는 Offline 88회에서 온라인 평균 52회로 줄었다. 한 번의 Python 실행에 도구를 여러 번 호출할 수 있으므로 이를 모델 호출 횟수로 읽으면 안 된다. 이 측정은 동기식 실행에서 시간이 어디에 쓰였는지를 보여준다. [SpecRUA가 소스병을 들어 올리는 사례](/paper/p/2612.14929/)에서는 팔이 움직이는 동안 다음 영상에서 무엇을 찾을지 준비하고 동작 후에 좌표를 잰다. 그 사례의 바구니는 제자리에 있다. Load Eggs의 빈칸은 새로 위치를 재고 나서도 계속 움직인다. [그림 9와 §6.5](https://arxiv.org/pdf/2612.25287v1#page=19)

### 시연으로 학습한 policy는 어땠을까?

Panda의 동일한 630개 장면을 Medium으로 실행했을 때 평균 Score는 low로 설정한 Astra가 23.64점, vision-language-action policy인 π0.5가 16.55점이었다. 실시간에서는 π0.5가 16.33점, Astra가 10.76점으로 순서가 뒤집혔다. 성공률도 π0.5가 5.87%로 Astra의 2.22%보다 3.65%p 높았다. 저자들은 Panda 과제 32개에서 스크립트로 만든 시연 3,840개를 쓰고 RGB 영상과 지시문, 관절 상태를 입력해 π0.5를 fine-tuning했다. 실행할 때는 한 번 예측한 관절과 그리퍼의 절대 목표값 50세트를 20 Hz로 모두 실행한 뒤 다음 예측을 요청한다. 한 번 호출하면 2.5초 동안 움직일 수 있다. 같은 Panda에서 GR00T N1.7은 16 step, FastWAM은 32 step씩 실행한다. 각 policy는 네 시간 조건에 같은 checkpoint를 썼다. [학습 자료](https://arxiv.org/pdf/2612.25287v1#page=35) · [표 12](https://arxiv.org/pdf/2612.25287v1#page=36) · [실행 조건](https://arxiv.org/pdf/2612.25287v1#page=37) · [표 13](https://arxiv.org/pdf/2612.25287v1#page=39)

세 policy 모두 학습에서 제외한 Panda 복합 과제 10개에서는 Offline에서도 한 번도 성공하지 못했다. π0.5는 컵 아래 숨은 공을 찾는 과제에서 51.33점, 판에 공을 튕겨 바구니에 넣는 과제에서 56.00점을 받았다. 두 동작을 합친 Bank Hidden Ball에서는 방금 찾아낸 그 공을 문이 열리기 전에 경사로에 올려놓고 반사판까지 놓아야 한다. 중간에 장면을 초기화하지 않는다. 이때는 2.00점에 그쳤다. 학습한 과제와 처음 보는 과제가 섞인 실시간 평균에서 앞섰다는 결과만으로는 새로운 조합을 얼마나 잘 수행할지 판단하기 어렵다. Load Eggs가 속한 W01 양손 과제에는 세 policy 모두 투입하지 않았다. [표 20](https://arxiv.org/pdf/2612.25287v1#page=45) · [부록 E.2](https://arxiv.org/pdf/2612.25287v1#page=47) · [과제 설명](https://arxiv.org/pdf/2612.25287v1#page=56) · [평가 범위](https://arxiv.org/pdf/2612.25287v1#page=37)

## 추가 분석

움직이는 목표를 다룬다면 RUABench가 기록한 촬영 시각과 명령 제출 시각에 손가락이 실제로 물체를 놓은 시각을 더해 보고 싶다. 그러면 놓을 위치를 정하는 데 쓴 시간과 그곳까지 이동하는 데 쓴 시간을 구분할 수 있다. [부록 B.5](https://arxiv.org/pdf/2612.25287v1#page=33)

**한계(저자).** 동기식으로 진행한 이번 시뮬레이션 실험에 이어, 저자들은 실물 로봇 평가와 느린 판단에 빠른 피드백 제어를 결합하는 연구를 후속 과제로 꼽았다. [§7](https://arxiv.org/pdf/2612.25287v1#page=19)

**확인 제안.** 같은 Load Eggs 장면에서 모델과 파지 절차를 고정한 채 마지막 영상의 빈칸을 목표로 삼을 때와 두 프레임으로 손을 펼 시점의 위치를 예측할 때를 비교해, 내려놓은 위치의 오차와 최종 2초 유지 조건 충족 여부를 함께 측정해 볼 수 있다.

### 관련 논문

- [LIBERO-Dynamic에서 정책이 추론하는 동안 물체가 움직일 때의 결과](/paper/p/2610.24579/)
- [StreamRUA가 물체가 움직일 때 대기 중인 파지 명령을 재검사하는 방법](/paper/p/2612.26902/)
