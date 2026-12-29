---
layout: paper-brief
nav_exclude: true
section: paper
title: "ORA: A Controlled Study of Scaffolding and Action Abstraction for Open Robot-Use Agents"
description: "Why did ORA trail Uni-Robot-Agent 10.6% to 16.2% on RoboDojo, then lead 39.9% to 27.8%? See what changes when checks and retries run inside Python."
paper_id: arxiv:2612.45193
permalink: /paper/p/2612.45193/
comment_id: paper-2612.45193
date: '2026-12-29'
published_on: '2026-12-28'
language: en
comments: true
authors: ["Yuanbo Yang", "Yulun Wu", "Shaoxiong Duan", "Quanquan Peng", "Junda Chen", "Yi Sun", "Siyi Chen", "Zhaoning Wang", "Yu-Yang Qian", "Jun Gao", "Hao Zhang"]
affiliations: ["UC San Diego", "University of Michigan"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.45193v1
aliases: ["ORA", "Open Robot-Use Agents"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.45193v1
  - label: Project
    url: https://fastrua.ai/ora
  - label: Code
    url: https://github.com/fast-rua/ORA
summary: "With ORA, DeepSeek-V4.1-Flash solved 10.6% of 198 RoboDojo cases by the simulator step limit and 39.9% by the end of its decision budget. Short programs let the robot check a grasp and try again while spending fewer model decisions."
summary_ko: "ORA에서 DeepSeek-V4.1-Flash는 RoboDojo 198개 사례 중 simulator의 step 제한 안에 10.6%를 해결했고, 모델의 판단 예산 안에서 뒤늦게 성공한 사례까지 합치면 39.9%를 해결했다. 짧은 프로그램이 grasp 확인과 재시도를 맡으면 모델이 직접 판단할 횟수가 줄어든다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.embodied-ai, topic.3d-perception, contribution.empirical-analysis, contribution.system, artifact.toolkit, system.rua, family.vlm, agent.tool-use, goal.compute-efficiency, release.open-code]
featured_tags: [system.rua, agent.code-generation, bench.robodojo, probe.controlled-ablation, metric.simulation-success-rate]
conditions:
  - label: "ORA compose · DeepSeek-V4.1-Flash · RoboDojo, two ARX X5 arms, 198 cases"
    source: "§§3–4, Figs. 3, 5–8"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robodojo, armcount.bimanual, modality.language, agent.code-generation, agent.replanning, agent.failure-recovery, role.planner, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, scenario.multi-stage, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Uni-Robot-Agent · same DeepSeek model, RoboDojo cases, depth and calibration"
    source: "§4.1, Figs. 7a and 8"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.depth, origin.simulated, use.planner-input, stage.inference-only]
  - label: "ORA compose · DeepSeek-V4.1-Flash · RoboLab, DROID Franka, 300 cases"
    source: "§§3.1–4.2, Figs. 3, 7a and 8"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, armcount.single-arm, modality.language, agent.code-generation, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Uni-Robot-Agent · same model and 300 RoboLab cases"
    source: "§4.1, Figs. 7a and 8"
    tags: [methodrole.baseline, evalenv.simulation, armcount.single-arm, protocol.closed-loop-rollout, protocol.automated-scoring, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.depth, origin.simulated, use.planner-input, stage.inference-only]
  - label: "ORA compose · DeepSeek-V4.1-Flash · RoboTwin 2.0, bimanual ALOHA, 235 cases"
    source: "§§3.1–4.2, Figs. 3 and 7a"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, modality.language, agent.code-generation, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "ORA compose · DeepSeek-V4.1-Flash · LIBERO-Pro, Franka Panda, 800 cases"
    source: "§§3.1–4.2, Figs. 3 and 7a"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.libero-pro, armcount.single-arm, armmodel.franka-panda, modality.language, agent.code-generation, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Harness VLA · DeepSeek with learned policy · RoboDojo"
    source: "§4, Fig. 7a"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robodojo, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Harness VLA · DeepSeek with learned policy and exploration memory · RoboTwin 2.0"
    source: "§4, Fig. 7a"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robotwin-2-0, armcount.bimanual, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "Harness VLA · DeepSeek with learned policy and exploration memory · LIBERO-Pro"
    source: "§4, Fig. 7a"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.libero-pro, armcount.single-arm, armmodel.franka-panda, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate]
  - label: "RoboDojo · shirt folding from the same initial state across tool, compose and build"
    source: "§§3.3 and 6.1–6.2, Figs. 6 and 13"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, armcount.bimanual, task.folding, object.deformable-object, topic.contact-rich-manipulation, scenario.multi-stage, agent.code-generation, agent.self-verification, agent.failure-recovery, action.policy-code, action.gripper-command, action.cartesian-pose, execution.closed-loop, probe.controlled-ablation, protocol.closed-loop-rollout, protocol.qualitative-demo]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.planner-input, stage.inference-only]
  - label: "DeepSeek · interface comparison on long RoboDojo tasks at two cutoffs"
    source: "§§4.1 and 6.2, Fig. 1f"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, armcount.bimanual, scenario.long-horizon, scenario.multi-stage, protocol.closed-loop-rollout, probe.controlled-ablation, metric.success-rate]
  - label: "DeepSeek compose · perception and prompt ablations over three benchmarks, 30 tasks with two instances each"
    source: "§§4.1 and 5, Figs. 9–11"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, task.grasping, task.pick-and-place, modality.language, action.policy-code, agent.code-generation, evalcoverage.multi-task-evaluation, issue.prompt-sensitivity, probe.controlled-ablation, probe.error-analysis, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input, stage.inference-only]
  - label: "LIBERO-Pro · 100 motion commands per condition, with or without the collision map"
    source: "§5.3, Fig. 12c"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, armmodel.franka-panda, action.cartesian-pose, role.planner, probe.controlled-ablation, probe.error-analysis]
  - label: "DeepSeek · only cases run with all interfaces, including minimal"
    source: "§§4.1 and 6.1, Fig. 14a"
    tags: [methodrole.ablation, evalenv.simulation, bench.libero-pro, bench.robotwin-2-0, bench.robodojo, role.planner, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
  - label: "DeepSeek, Qwen4, Qwen3.8 and GPT-6-Astra · two benchmark subsets"
    source: "§6.3, Fig. 14b"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, bench.libero-pro, bench.robotwin-2-0, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Six open models · 78 shared RoboDojo cases, program errors and recovery"
    source: "§§7.1–7.2, Figs. 15–17"
    tags: [evalenv.simulation, bench.robodojo, armcount.bimanual, modelname.qwen, agent.code-generation, action.policy-code, agent.failure-recovery, agent.self-verification, task.pouring, task.insertion, probe.error-analysis, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DeepSeek and Qwen · reasoning effort over 25 cases"
    source: "§7.3, Fig. 18a"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, bench.libero-pro, bench.robotwin-2-0, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen3.8-27B as released and after PEAR post-training with ORA tool on RoboLab-120 and RoboDojo"
    source: "§7.3, Fig. 18b"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, bench.robodojo, trainstage.post-training, probe.controlled-ablation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical two-arm I2RT YAM · low effort, tabletop demonstrations and timing"
    source: "§8, Figs. 19–21"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.real-robot, armcount.bimanual, eef.parallel-gripper, scenario.tabletop, task.grasping, task.regrasping, task.handover, task.pick-and-place, object.occlusion, modality.language, cameraview.multi-view, action.policy-code, agent.code-generation, agent.failure-recovery, agent.replanning, execution.closed-loop, execution.asynchronous-inference, protocol.closed-loop-rollout, protocol.qualitative-demo, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.planner-input, stage.inference-only]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.controller-feedback, stage.inference-only]
figures:
  - image: /paper/p/2612.45193/images/figure-13.png
    alt:
      en: "Three interfaces for a pick and place, alongside three attempts to fold the same shirt in RoboDojo."
      ko: "Pick-and-place의 세 interface와 RoboDojo에서 같은 셔츠를 접은 세 실행."
    caption:
      en: "In panel b, an empty square marks a model call without movement. Each dark block is one decision and can span several motions. Follow the two sleeves and the hem in the lower rows."
      ko: "오른쪽의 빈 칸은 동작 없이 모델만 호출한 경우다. 짙은 칸 여러 개가 붙은 한 묶음이 한 번의 판단이다. 아래 두 줄에서 소매와 밑단을 접는 순서를 비교할 수 있다."
    locator: "Fig. 13"
    source: https://arxiv.org/pdf/2612.45193v1#page=10
  - image: /paper/p/2612.45193/images/figure-5.png
    alt:
      en: "A yellow cup, five prompt cards, four stages of grasp selection and four stages of motion planning."
      ko: "노란 컵 옆의 prompt 카드 다섯 장과 grasp 선택 및 motion planning의 각 단계."
    caption:
      en: "Follow the mask to the 3D box in row b. In row c, the dashed cup would extend 1.6 cm into the table at the requested pose."
      ko: "가운데 줄에서 mask가 3D box로 바뀌는 과정을 따라가 보자. 아래 줄의 점선은 요청한 pose에서 컵이 탁자 안으로 1.6 cm 들어간다는 뜻이다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.45193v1#page=5
  - image: /paper/p/2612.45193/images/figure-7.png
    alt:
      en: "Solve rates by harness on four simulated benchmarks on the left and published results under other settings on the right."
      ko: "왼쪽은 네 simulation benchmark의 harness별 success rate, 오른쪽은 다른 조건에서 발표한 결과."
    caption:
      en: "In the first two rows of panel a, compare the dark and hatched segments first, then the full bars. The second percentage includes all the successes in the first."
      ko: "왼쪽 위 두 행에서 짙은 부분과 사선 부분을 먼저 비교한 뒤 막대 전체를 본다. 두 번째 백분율에는 첫 번째 성공분도 포함된다."
    locator: "Fig. 7"
    source: https://arxiv.org/pdf/2612.45193v1#page=7
  - image: /paper/p/2612.45193/images/figure-11.png
    alt:
      en: "Examples of color thresholding, bottle and cube fitting, and a test motion that shifts a stove knob in the image."
      ko: "색으로 블록을 찾는 코드, 병과 블록에 도형을 맞추는 코드, 손잡이가 영상에서 얼마나 움직이는지 재는 코드."
    caption:
      en: "Each column shows a successful workaround. In the last one the arm moves by a known distance and the measured pixel shift guides the next move."
      ko: "네 열은 모두 성공한 예다. 맨 오른쪽에서는 팔을 정해진 거리만큼 옮긴 뒤 영상에서 손잡이가 이동한 픽셀 수로 다음 동작을 정한다."
    locator: "Fig. 11"
    source: https://arxiv.org/pdf/2612.45193v1#page=8
  - image: /paper/p/2612.45193/images/figure-21.png
    alt:
      en: "Timeline for the left arm, right arm, model and program during one physical sorting episode."
      ko: "실물 분류 과제 한 번에서 왼팔, 오른팔, 모델, 프로그램이 각각 일한 시간."
    caption:
      en: "The combined row counts each instant once. Black marks a model call, diagonal lines mark a fixed wait and dark teal marks arm motion."
      ko: "맨 아래 줄은 같은 시간을 한 번만 센다. 검정은 모델 호출, 사선은 프로그램이 지정한 대기, 짙은 청록은 팔이 움직인 시간이다."
    locator: "Fig. 21"
    source: https://arxiv.org/pdf/2612.45193v1#page=14
---

## At a Glance

- **Problem.** When a robot loses its grip on a sleeve, should the model see another image and decide again, or could the program that closed the fingers handle the retry?
- **Contribution.** ORA lets researchers change the measurements a robot-use agent receives and the actions it can issue while keeping the same model.
- **Novelty.** The authors move the boundary of one decision from a single tool call to a Python program. They also test what happens when the model has to write its own motion functions.
- **Evidence.** On long RoboDojo tasks, DeepSeek-V4.1-Flash solved 49% with programs over tools and 37% with individual calls. At the simulator step limit the rates were 19% and 23%.
- **Limitation.** Checks inside a program still consume simulator steps. The physical robot also spent more than half its time with both arms stationary.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### How many decisions does it take to fold a shirt?

Two simulated ARX X5 arms face a shirt lying flat on a table. In three runs from the same starting state, DeepSeek-V4.1-Flash has the same goal. The authors change how it can tell the arms what to do. The contrast is visible even before the first sleeve moves. One agent starts locating the shirt immediately. Another spends a string of model calls reading documentation and writing functions. [Fig. 13b](https://arxiv.org/pdf/2612.45193v1#page=10)

ORA is the *harness*, the software that passes observations to the model and executes its commands. At each turn it supplies RGB images and depth maps, each gripper’s opening and end-effector pose, and the last action’s result. A motion can reach its target, stop early or be refused before it starts. The model gets the reason. Reaching the target answers one question about the arm. Whether the cloth came with it takes another observation. [§3.1](https://arxiv.org/pdf/2612.45193v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.45193v1#page=4)

With **tool**, each call takes JSON arguments. The agent finds the shirt, closes on a sleeve and drags it across. Every motion returns control to the model. It has to carry coordinates forward as text and decide whether to try another grasp. After several attempts it concludes that the fingers cannot hold the cloth. It pushes the shirt with the jaws closed and gives up after 41 decisions. [Fig. 6a](https://arxiv.org/pdf/2612.45193v1#page=6) · [§6.1](https://arxiv.org/pdf/2612.45193v1#page=10)

With **compose**, the model imports the same tools into Python. Files persist for the episode in a sandbox with no network access. A program can measure an object, grasp it, check the result and repeat the failed step before returning to the model. The retry loop in Fig. 13a illustrates that option. In the recorded run in panel b, the agent measures the shirt, then folds the left sleeve followed by the right. Both arms lift the hem together. The robot completes the fold in 12 decisions with about as many motions as in the first run. [§3.3](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 13](https://arxiv.org/pdf/2612.45193v1#page=10)

With **build**, the model gets lower-level primitives for depth, inverse kinematics, planning and trajectory execution. Before moving, it writes functions for finding joint angles, constructing a straight path and checking a move. When the grippers need to press into the fabric, the program leaves the shirt out of its collision map. ORA still checks joint limits and collisions within the arms, between them and with the table. After folding both sleeves, the robot completes the hem in a single program. It succeeds in eight decisions. Those early calls spent writing functions explain how the run with the fewest decisions can take longer to get moving. [Fig. 6c](https://arxiv.org/pdf/2612.45193v1#page=6) · [§§6.1–6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

### What does the program inherit from ORA?

The authors show what tool and compose share on a pouring task. The prompt gives the workspace axes, arm geometry and final state. All the balls must end up in the vase and the cup must stand upright. The robot accepts commands at a wrist flange 15.8 cm behind the fingertips. Sending that flange to the point where the fingers should close would overshoot the grasp. [Fig. 5a](https://arxiv.org/pdf/2612.45193v1#page=5)

{% assign tools_figure = page.figures[1] %}
{% include paper-figure.html figure=tools_figure lang="en" %}

Given “yellow cup,” SAM 3 marks its pixels. Depth and camera calibration put those pixels in robot coordinates, with the box center at (−0.21, −0.15, 0.81) m. Contact-GraspNet proposes six-degree-of-freedom grasps on these points. The model receives numbers and an image with the candidates overlaid so it can check the object and choose a grasp. [Fig. 5b](https://arxiv.org/pdf/2612.45193v1#page=5)

For `move_pose`, ORA builds a grid of occupied 1 cm cells from depth. The grid includes the other arm. The cuRobo planner represents the moving arm as spheres and searches for a path that keeps them clear of occupied cells. One requested pose would put the held cup 1.6 cm into the table. ORA refuses it and the next program raises the goal by 2 cm. For accepted paths, TOPP-RA and Ruckig set speed within joint and hand limits. The arm can stop if its joints fall behind. [Fig. 5c and §3.2](https://arxiv.org/pdf/2612.45193v1#page=5)

The choice of who sees an error first matters. [ManipISA returns measured pose errors after one state-changing command](/paper/p/2612.05002/) before another can run. In ORA a short program can already contain the next branch. The model gets to revise that program when the turn ends.

### Which counter stops the run?

A **decision** is one call or program through which the model acts. It can take several **model calls** to get there, for example to read an error. The default budget allows 80 decisions and 200 model calls. In the tool ablation, each decision takes one call and the allowance rises to 200 decisions. The loop ends on success, surrender or budget exhaustion. The simulator has its own **step limit**. ORA can keep going past it, so the authors score the same run at both cutoffs using the benchmark’s official success condition. Each case pairs a task with a seed or layout. [§3.1](https://arxiv.org/pdf/2612.45193v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6)

## Findings

### Two ways the ranking changes on RoboDojo

The first comparison changes the whole harness. The authors keep DeepSeek-V4.1-Flash and the cases fixed. ORA uses compose at high reasoning effort. Uni-Robot-Agent gets the same depth maps and camera calibration. Harness VLA adds a learned policy, plus exploration memory on RoboTwin and LIBERO-Pro. The table gives cumulative success rates through each harness’s decision budget. A dash marks a comparison absent from panel a. [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 7a](https://arxiv.org/pdf/2612.45193v1#page=7)

| Simulation and robot | Cases | ORA | Uni-Robot-Agent | Harness VLA |
| --- | ---: | ---: | ---: | ---: |
| RoboDojo · two ARX X5 arms | 198 | 39.9% | 27.8% | 5.5% |
| RoboLab · DROID Franka | 300 | 78.3% | 62.3% | — |
| RoboTwin 2.0 · bimanual ALOHA | 235 | 79.6% | — | 71.1% |
| LIBERO-Pro · Franka Panda | 800 | 87.5% | — | 92.2% |

{% assign budget_figure = page.figures[2] %}
{% include paper-figure.html figure=budget_figure lang="en" %}

At the simulator step limit, Uni-Robot-Agent led ORA by 5.6 percentage points on RoboDojo, 16.2% to 10.6%. After the cutoff, ORA added 29.3 percentage points and Uni-Robot-Agent added 11.6. That left ORA 12.1 points ahead. These differences use the rounded rates in panel a. On RoboLab, ORA already led 66.7% to 59.7% at the cutoff. And the published RoboDojo leaderboard in panel b uses color images alone, while ORA also reads depth and measured jaw opening. [Fig. 7 and §4.2](https://arxiv.org/pdf/2612.45193v1#page=7)

The second comparison varies the action interface inside ORA. On the separate RoboDojo comparison, tool led compose 23% to 19% within the step limit. Counting later completions gave compose a 49% to 37% lead. A check can save a model turn and still cost simulator steps. Section 6.2 gives rates for this comparison without a separate case count. The 198 cases in the table belong to the harness comparison. [Fig. 1f](https://arxiv.org/pdf/2612.45193v1#page=1) · [§6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

On the full RoboTwin and LIBERO-Pro benchmarks, where tasks tend to be shorter, tool and compose solved about as many cases. Programs used fewer tokens. Another saving comes from history management. Once a request exceeds 100,000 tokens, ORA keeps the latest six turns intact and replaces older images, robot states and long outputs with file links. At 60% of the context window it summarizes the oldest turns. Across shared RoboDojo runs, total input tokens including failures divided by successes came to 31 million for ORA and 212 million for Uni-Robot-Agent. That comparison changes both history and execution. [Fig. 4](https://arxiv.org/pdf/2612.45193v1#page=4) · [Fig. 8](https://arxiv.org/pdf/2612.45193v1#page=7) · [§6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

### Which missing tools can the agent replace?

The ablations draw on 30 tasks with two instances apiece across RoboTwin, LIBERO-Pro and RoboDojo. They omit the success-query tool offered in the main tests on RoboTwin, LIBERO-Pro and RoboLab. On the cases run with every interface, compose solved 73%, build 64% and tool 56%. Median decisions fell from 27 with tool to 14 with compose. In the separate study of what ORA supplies, the full system solved 74%. [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 9](https://arxiv.org/pdf/2612.45193v1#page=7) · [Fig. 14a](https://arxiv.org/pdf/2612.45193v1#page=10)

{% assign sensing_figure = page.figures[3] %}
{% include paper-figure.html figure=sensing_figure lang="en" %}

Without segmentation, the model can select a block by color and read depth at those pixels. Success stays at 70%. Without depth, the agent fits a cylinder to the bottle’s outlines in two cameras. That example succeeds, yet only 43% of cases do. Both removals also disable the grasp proposals that depend on them. Removing segmentation, depth and grasp proposals together leaves the rate at 43%. Removing calibration as well brings it to 20%. In one successful exception, the agent moves its arm a known distance, measures how far a stove knob shifts in the image and uses the ratio to guide the next move. [Fig. 11](https://arxiv.org/pdf/2612.45193v1#page=8) · [§5.2](https://arxiv.org/pdf/2612.45193v1#page=9)

The advantage of compose also depends on the model. On the LIBERO-Pro and RoboTwin ablation subsets, Qwen4-35B-A3B solved 38% with tool, 54% with compose and 42% with build. GPT-6-Astra solved 88%, 83% and 83% in the same order. [Fig. 14b](https://arxiv.org/pdf/2612.45193v1#page=10) · [§6.3](https://arxiv.org/pdf/2612.45193v1#page=11)

Even with geometry available, models respond differently to the same kind of error. Across 78 shared RoboDojo cases, DeepSeek’s programs continued after a refused motion 52% of the time, against 0% for Nemotron-3.5-Super-VL. DeepSeek solved 35 of the 78 cases and Nemotron solved four. The authors report a Pearson correlation above 0.99 between Terminal-Bench 4.0 and RoboDojo scores for six open models. That small comparison includes additional DeepSeek cases and cannot establish the effect of training a model to code. [Fig. 15](https://arxiv.org/pdf/2612.45193v1#page=11) · [Fig. 17](https://arxiv.org/pdf/2612.45193v1#page=12)

### What kept the real arms waiting?

On two physical six-axis I2RT YAM arms with parallel grippers, DeepSeek ran at low reasoning effort. Two fixed and two wrist-mounted RGB-D cameras supplied calibrated views. In a fruit collection task the gripper repeatedly lost a bunch of grapes. The agent inspected it with a wrist camera, pinched a single grape and lifted the bunch into the gray bowl. Most attempts across the tabletop tasks failed. The paper shows selected completions and gives no overall trial count. [§8.2](https://arxiv.org/pdf/2612.45193v1#page=13) · [Fig. 20d](https://arxiv.org/pdf/2612.45193v1#page=14)

{% assign timing_figure = page.figures[4] %}
{% include paper-figure.html figure=timing_figure lang="en" %}

In a separate sorting run the robot finished in 377 seconds. A 250 Hz driver controls both arms, and the program can queue movements while the model thinks. Yet the authors found no use of that queue in tests on a simulated twin. On hardware, inference accounted for less than half the stationary time. Closing the fingers, waiting for motion to settle and sleeping for fixed intervals took much of the rest. [Fig. 19](https://arxiv.org/pdf/2612.45193v1#page=13) · [Fig. 21 and §8.3](https://arxiv.org/pdf/2612.45193v1#page=14)

## Further Analysis

I would keep the local grasp check from compose and log both the time it runs and the time the controller reports completion.

**Limitation (authors).** Fixed waits can outlast the motion, leaving both arms idle even when the next command needs no new model call. [§8.3](https://arxiv.org/pdf/2612.45193v1#page=14)

**Proposed check.** Replay matched sorting layouts with the same grasp and retry logic, replacing only fixed waits with completion signals, and compare idle time, dropped objects and successful transfers.

### Related Papers

- [How Robo-Pi tests geometry code while preserving depth and calibration](/paper/p/2612.38661/)
- [How Uni-MapX recovers metric depth from a moving wrist camera](/paper/p/2612.22483/)
- [How RUABench keeps the scene moving during a model call](/paper/p/2612.25287/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 셔츠 소매가 손에서 빠졌다. 모델이 새 영상을 보고 다시 집을지 결정해야 할까? 손가락을 닫은 프로그램이 그 자리에서 다시 집어도 될까?
- **기여.** ORA에서는 같은 모델로 로봇을 제어하면서 모델에 줄 측정값과 모델이 내릴 수 있는 명령을 따로 바꿔 볼 수 있다.
- **Novelty.** 한 번의 판단으로 실행하는 단위를 도구 호출 하나에서 짧은 Python 프로그램으로 넓힌다. 모델이 동작 함수까지 직접 구현할 때도 비교한다.
- **검증.** RoboDojo의 긴 과제에서 DeepSeek-V4.1-Flash의 success rate는 프로그램으로 여러 도구를 묶으면 49%, 하나씩 호출하면 37%였다. Simulator의 step 제한 안에서는 각각 19%, 23%였다.
- **한계.** 프로그램 안에서 하는 확인도 simulator step을 쓴다. 실물에서는 두 팔이 모두 멈춰 있는 시간이 전체의 절반을 넘었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 셔츠 한 장을 접으려면 모델이 몇 번 판단해야 할까?

RoboDojo의 가상 탁자 위에 셔츠가 펼쳐져 있고 양쪽에 ARX X5 팔이 하나씩 있다. 저자들은 같은 초기 상태에서 DeepSeek-V4.1-Flash에 같은 과제를 세 번 맡겼다. 바뀐 조건은 모델이 팔에 명령을 내리는 방식이다. 첫 소매가 움직이기 전부터 차이가 보인다. 한쪽은 바로 셔츠 위치를 찾기 시작한다. 다른 쪽은 문서를 읽고 함수를 작성하느라 팔을 한 번도 움직이지 않은 채 모델을 여러 차례 호출한다. [Fig. 13b](https://arxiv.org/pdf/2612.45193v1#page=10)

모델에 관측을 건네고 그 응답을 로봇에서 실행하는 소프트웨어를 *harness*라고 한다. 이 논문의 harness인 ORA는 매번 각 카메라의 RGB 영상과 depth map, 양쪽 gripper의 벌어진 폭과 end-effector pose, 직전 명령의 실행 결과를 준다. 팔이 목표에 도달했는지, 도중에 멈췄는지, 출발 전에 명령이 거절됐는지와 그 이유까지 전달한다. 팔이 목표 위치에 도달해도 소매가 따라왔다는 보장은 없다. 천을 계속 잡고 있는지는 다시 관측해야 한다. [§3.1](https://arxiv.org/pdf/2612.45193v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.45193v1#page=4)

**tool**에서는 모델이 JSON으로 인자를 써서 도구를 하나씩 호출한다. 셔츠를 찾고, 소매에 gripper를 닫고, 반대편으로 끌어온다. 동작을 하나 마칠 때마다 모델이 결과를 읽고 좌표를 텍스트로 다음 호출에 옮겨 적는다. 다시 집어 볼지도 그때마다 모델이 정한다. 몇 번을 집어 봐도 천을 붙잡아 두지 못한다고 판단한 모델은 gripper를 닫은 채 셔츠를 밀어 본다. 결국 41번 판단한 끝에 포기한다. [Fig. 6a](https://arxiv.org/pdf/2612.45193v1#page=6) · [§6.1](https://arxiv.org/pdf/2612.45193v1#page=10)

**compose**에서는 같은 도구를 Python에서 불러 쓴다. 외부 네트워크와 분리된 실행 환경에 파일이 해당 episode 동안 남는다. 물체 위치를 재고 집은 뒤 잘 잡혔는지 확인하고, 놓쳤으면 그 단계부터 다시 시도하는 일까지 한 프로그램에서 처리할 수 있다. 모델은 프로그램이 끝난 뒤에 다음 판단을 내린다. Fig. 13a의 재시도 화살표는 이 구조를 설명하는 예다. 실제 셔츠를 접은 오른쪽 패널에서는 셔츠를 측정한 뒤 왼쪽 소매를 접고 오른쪽 소매를 접는다. 마지막에 양팔로 밑단을 함께 들어 올린다. 첫 번째 실행과 동작 횟수는 비슷했는데 모델은 12번 판단해 접기를 마쳤다. [§3.3](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 13](https://arxiv.org/pdf/2612.45193v1#page=10)

**build**에서는 모델이 depth, inverse kinematics, 경로 계획, 관절 궤적 실행 같은 기본 기능을 받아서 조합한다. 첫 동작에 앞서 목표 pose에 맞는 관절 각도를 구하고 직선 경로를 만들고 동작을 검사하는 함수를 직접 쓴다. 천을 눌러야 할 때는 모델이 만든 프로그램이 collision map에서 셔츠를 뺀다. ORA는 계속해서 관절 한계와 팔 자체의 충돌, 양팔 사이의 충돌, 탁자와의 충돌을 검사한다. 두 소매를 접은 뒤 밑단은 한 프로그램에서 접어 마무리한다. 성공까지 모델이 판단한 횟수는 8회다. 동작 함수를 작성하던 초반 호출까지 보면 판단 횟수가 가장 적은 실행에서 첫 동작이 늦어진 이유를 알 수 있다. [Fig. 6c](https://arxiv.org/pdf/2612.45193v1#page=6) · [§§6.1–6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

### 프로그램이 도구를 부르면 ORA는 어디까지 맡을까?

저자들은 tool과 compose가 공통으로 쓰는 기능을 노란 컵의 공을 꽃병에 붓는 과제로 설명한다. Prompt에는 작업 공간의 좌표축, 팔의 구조, 끝났을 때의 상태가 들어 있다. 공이 전부 꽃병 안에 있어야 하고 컵은 똑바로 서 있어야 한다. 이 예에서 명령의 기준점인 손목 플랜지는 손가락 끝보다 15.8 cm 뒤에 있다. 손가락을 닫아야 할 지점으로 플랜지를 보내면 손끝이 목표를 지나쳐 버린다. [Fig. 5a](https://arxiv.org/pdf/2612.45193v1#page=5)

{% assign tools_figure = page.figures[1] %}
{% include paper-figure.html figure=tools_figure lang="ko" %}

모델이 노란 컵을 지정하면 SAM 3가 컵에 속한 픽셀을 표시한다. 각 픽셀의 depth와 카메라 보정값으로 로봇 좌표계의 3D 점들을 구한다. 이 점들을 감싸는 상자의 중심은 (−0.21, −0.15, 0.81) m다. Contact-GraspNet이 점들에서 6자유도 grasp 후보를 찾고, 모델은 수치와 함께 후보가 그려진 영상을 받는다. 컵을 제대로 찾았는지 확인하고 어느 방향에서 잡을지 고를 수 있다. [Fig. 5b](https://arxiv.org/pdf/2612.45193v1#page=5)

`move_pose`를 호출하면 ORA는 depth로 1 cm 격자에 장애물을 표시한다. 반대편 팔은 장애물에 포함한다. cuRobo는 움직일 팔을 여러 구로 나타내고 각 구가 장애물이 있는 칸에 닿지 않는 경로를 찾는다. 그림에서 요청한 pose로 가면 쥐고 있는 컵의 바닥이 탁자 안으로 1.6 cm 들어간다. ORA는 출발 전에 명령을 거절하고 다음 프로그램은 목표를 2 cm 높인다. 통과한 경로에서는 TOPP-RA와 Ruckig이 관절과 손의 허용 범위 안에서 속도를 정한다. 실행 중 관절이 명령을 따라오지 못하면 팔을 멈출 수 있다. [Fig. 5c와 §3.2](https://arxiv.org/pdf/2612.45193v1#page=5)

여기서 중요한 차이는 오류를 누가 먼저 받느냐에 있다. [ManipISA는 로봇 상태를 바꾸는 명령 하나를 실행한 뒤 측정한 pose 오차를 모델에 돌려준다](/paper/p/2612.05002/). ORA에서는 그다음에 어떻게 대응할지까지 짧은 프로그램에 미리 써 둘 수 있다. 프로그램 실행이 끝나면 모델이 결과를 보고 코드를 고친다.

### 언제까지 시도할 수 있을까?

논문에서 **decision**은 모델이 호출 하나 또는 프로그램 하나로 로봇에 행동을 지시하는 단위다. 오류 메시지를 읽는 과정까지 거치면 한 번의 decision에 **model call**이 여러 번 들 수 있다. 기본 예산은 decision 80회와 model call 200회다. tool을 쓰는 ablation에서는 한 번 호출할 때 한 번 결정하므로 decision을 200회까지 허용한다. 성공하거나 모델이 포기하거나 예산을 다 쓰면 반복을 멈춘다. 이와 별도로 simulator는 환경이 진행된 **step** 수에 제한을 둔다. ORA는 그 제한을 넘겨서도 실행할 수 있다. 저자들은 과제 하나와 seed 또는 배치 하나를 묶어 한 사례로 세고, benchmark의 공식 성공 조건을 같은 실행에 적용해 두 시점의 성공률을 구했다. [§3.1](https://arxiv.org/pdf/2612.45193v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6)

## 검증 결과

### RoboDojo에서 순서가 두 번 바뀌는 이유

첫 비교에서는 DeepSeek-V4.1-Flash와 평가 사례를 고정하고 harness 전체를 바꿨다. ORA는 compose와 high reasoning effort를 썼다. Uni-Robot-Agent에는 ORA와 같은 depth map과 카메라 보정값을 줬다. Harness VLA는 학습한 policy를 함께 쓰고 RoboTwin과 LIBERO-Pro에서는 탐색 기록도 활용했다. 아래 수치는 각 harness가 허용한 판단을 마칠 때까지의 누적 success rate다. 왼쪽 패널에 없는 조합은 줄표로 표시했다. [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 7a](https://arxiv.org/pdf/2612.45193v1#page=7)

| Simulation과 로봇 | 사례 수 | ORA | Uni-Robot-Agent | Harness VLA |
| --- | ---: | ---: | ---: | ---: |
| RoboDojo · ARX X5 두 팔 | 198 | 39.9% | 27.8% | 5.5% |
| RoboLab · DROID Franka | 300 | 78.3% | 62.3% | — |
| RoboTwin 2.0 · ALOHA 두 팔 | 235 | 79.6% | — | 71.1% |
| LIBERO-Pro · Franka Panda | 800 | 87.5% | — | 92.2% |

{% assign budget_figure = page.figures[2] %}
{% include paper-figure.html figure=budget_figure lang="ko" %}

RoboDojo에서는 simulator의 step 제한에 도달했을 때 Uni-Robot-Agent가 16.2%, ORA가 10.6%로 전자가 5.6%p 앞섰다. 제한을 넘긴 뒤 ORA는 29.3%p, Uni-Robot-Agent는 11.6%p를 더했다. 누적하면 ORA가 12.1%p 앞선다. 필자가 왼쪽 패널에 표시된 반올림 수치로 계산한 차이다. RoboLab에서는 제한 안에서도 ORA가 66.7% 대 59.7%로 앞섰다. 오른쪽 패널의 RoboDojo 공개 순위는 컬러 영상만 쓰는 조건이다. ORA는 depth와 gripper가 실제로 벌어진 폭도 읽었다. [Fig. 7과 §4.2](https://arxiv.org/pdf/2612.45193v1#page=7)

두 번째 비교에서는 ORA 안에서 명령을 내리는 방식만 바꿨다. 별도로 고른 RoboDojo 사례에서 step 제한을 적용하면 tool이 23%, compose가 19%였다. 제한을 넘긴 뒤 성공한 사례까지 세면 compose가 49%, tool이 37%였다. 프로그램 안에서 확인을 마치면 모델의 판단을 한 번 아낄 수 있지만 그 확인에도 simulator step이 든다. §6.2는 이 비교의 성공률을 제시하고 해당 사례 수는 따로 적지 않았다. 표의 198개는 harness를 바꾼 첫 비교의 사례 수다. [Fig. 1f](https://arxiv.org/pdf/2612.45193v1#page=1) · [§6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

상대적으로 짧은 과제가 많은 RoboTwin과 LIBERO-Pro 전체에서는 tool과 compose가 해결한 사례 수가 비슷했다. 차이는 프로그램 쪽의 토큰 절감에서 드러났다. ORA에는 입력을 줄이는 장치가 하나 더 있다. 요청이 10만 토큰을 넘으면 최근 여섯 차례는 온전히 두고 오래된 영상, 로봇 상태, 긴 출력은 파일 링크로 바꾼다. 기록이 context window의 60%를 넘으면 가장 오래된 부분부터 요약한다. RoboDojo에서 양쪽이 모두 실행한 사례를 모아 실패한 실행까지 포함한 전체 입력 토큰 수을 성공 수로 나누면 ORA는 3,100만 개, Uni-Robot-Agent는 2억 1,200만 개다. 이 비교에서는 실행 방식과 기록 관리가 함께 달라졌다. [Fig. 4](https://arxiv.org/pdf/2612.45193v1#page=4) · [Fig. 8](https://arxiv.org/pdf/2612.45193v1#page=7) · [§6.2](https://arxiv.org/pdf/2612.45193v1#page=10)

### 어떤 도구가 빠지면 코드로 대신할 수 있을까?

Ablation은 RoboTwin, LIBERO-Pro, RoboDojo에서 고른 30개 과제에 각각 두 사례를 썼다. 본 평가에서 RoboTwin, LIBERO-Pro, RoboLab에 제공했던 성공 여부 조회 도구는 뺐다. 모든 interface로 실행한 사례만 남기면 compose가 73%, build가 64%, tool이 56%를 해결했다. Episode당 decision 수의 중앙값은 tool 27회에서 compose 14회로 줄었다. ORA가 제공하는 정보를 하나씩 뺀 별도 실험에서는 전체 기능을 쓸 때의 74%를 기준으로 삼았다. [§4.1](https://arxiv.org/pdf/2612.45193v1#page=6) · [Fig. 9](https://arxiv.org/pdf/2612.45193v1#page=7) · [Fig. 14a](https://arxiv.org/pdf/2612.45193v1#page=10)

{% assign sensing_figure = page.figures[3] %}
{% include paper-figure.html figure=sensing_figure lang="ko" %}

Segmentation이 빠져도 블록 색으로 픽셀을 고르고 그 위치의 depth를 읽을 수 있다. 이때 success rate는 70%다. Depth가 빠지면 두 카메라에 보이는 병의 윤곽에 원기둥 하나를 맞춰 거리를 추정한다. 그림의 병은 찾아냈지만 전체 성공률은 43%로 떨어졌다. 두 조건 모두 해당 입력에 의존하는 grasp 후보도 함께 빠진다. Segmentation, depth, grasp 후보를 전부 빼도 43%였고 여기에 카메라 보정값까지 빼면 20%가 됐다. 마지막 조건에서도 가스레인지 손잡이는 돌린 사례가 있다. 팔을 정해진 거리만큼 움직인 뒤 영상에서 손잡이가 몇 픽셀 이동했는지 재고 두 값의 비율로 다음 이동량을 정했다. [Fig. 11](https://arxiv.org/pdf/2612.45193v1#page=8) · [§5.2](https://arxiv.org/pdf/2612.45193v1#page=9)

Compose의 이점은 모델에 따라서도 달라졌다. LIBERO-Pro와 RoboTwin의 ablation 사례에서 Qwen4-35B-A3B는 tool로 38%, compose로 54%, build로 42%를 해결했다. GPT-6-Astra의 성공률은 같은 순서로 88%, 83%, 83%였다. [Fig. 14b](https://arxiv.org/pdf/2612.45193v1#page=10) · [§6.3](https://arxiv.org/pdf/2612.45193v1#page=11)

공간 정보를 갖춰 줘도 동작이 거절된 뒤의 대응은 모델마다 달랐다. 여섯 모델에 공통으로 주어진 RoboDojo 78개 사례에서 동작 거절을 겪은 프로그램 중 실행을 이어 간 비율은 DeepSeek가 52%, Nemotron-3.5-Super-VL이 0%였다. 각 모델은 35개와 4개를 해결했다. 저자들은 공개 모델 여섯 개의 Terminal-Bench 4.0 점수와 RoboDojo 성공률 사이의 Pearson 상관계수가 0.99를 넘는다고 보고한다. 이 상관 분석에는 DeepSeek의 추가 사례도 들어간다. 여섯 모델 사이의 상관관계만으로 코딩을 더 학습시켰을 때의 효과를 알기는 어렵다. [Fig. 15](https://arxiv.org/pdf/2612.45193v1#page=11) · [Fig. 17](https://arxiv.org/pdf/2612.45193v1#page=12)

### 실물 로봇의 두 팔은 무엇을 기다렸을까?

실물에서는 parallel gripper를 단 6자유도 I2RT YAM 두 팔에 DeepSeek를 low reasoning effort로 연결했다. 보정한 RGB-D 카메라는 고정형 두 대와 손목에 한 대씩 총 네 대다. 과일을 모으는 과제에서 포도송이가 자꾸 미끄러지자 손목 카메라로 가까이 들여다본 뒤 한 알만 집어 송이째 회색 그릇으로 옮겼다. 저자들은 탁상 과제 전반에서 대부분의 시도가 실패했다고 밝힌다. 논문에는 성공 장면을 골라 실었고 전체 시도 횟수는 제시하지 않았다. [§8.2](https://arxiv.org/pdf/2612.45193v1#page=13) · [Fig. 20d](https://arxiv.org/pdf/2612.45193v1#page=14)

{% assign timing_figure = page.figures[4] %}
{% include paper-figure.html figure=timing_figure lang="ko" %}

별도의 물체 분류 사례는 끝날 때까지 377초가 걸렸다. Driver는 두 팔을 250 Hz로 제어한다. 모델이 다음 프로그램을 만드는 동안 미리 대기열에 넣어 둔 동작을 실행할 수 있다. 다만 저자들이 같은 로봇을 모사한 환경에서 시험했을 때 모델은 대기열을 쓰지 않았다. 실물에서 팔이 정지한 시간 중 inference가 차지한 몫은 절반에 못 미쳤다. 나머지 시간의 상당 부분은 gripper를 닫고, 움직임이 안정되기를 기다리고, 프로그램에 적어 둔 시간만큼 무조건 대기하는 데 쓰였다. [Fig. 19](https://arxiv.org/pdf/2612.45193v1#page=13) · [Fig. 21과 §8.3](https://arxiv.org/pdf/2612.45193v1#page=14)

## 추가 분석

필자라면 compose에서 프로그램이 직접 grasp를 확인하는 방식은 유지하면서 그 확인을 실행한 시점과 controller가 동작 완료를 알린 시점을 함께 기록하겠다.

**한계(저자).** 프로그램에 고정된 대기 시간이 실제 동작보다 길면 모델을 다시 호출할 필요가 없는 동안에도 양팔이 멈춰 있을 수 있다. [§8.3](https://arxiv.org/pdf/2612.45193v1#page=14)

**확인 제안.** 같은 물체 배치에서 grasp와 재시도 규칙을 유지하고 고정 대기만 동작 완료 신호로 바꿔, 양팔의 정지 시간과 떨어뜨린 물체 수, 성공적으로 옮긴 횟수를 비교해 볼 수 있다.

### 관련 논문

- [Robo-Pi에서 depth와 보정값은 유지하고 공간 계산 도구만 뺀 실험](/paper/p/2612.38661/)
- [Uni-MapX가 움직이는 손목 카메라로 실제 거리 단위의 depth를 구하는 방법](/paper/p/2612.22483/)
- [RUABench에서 모델을 호출하는 동안에도 장면이 바뀌면 달라지는 결과](/paper/p/2612.25287/)
