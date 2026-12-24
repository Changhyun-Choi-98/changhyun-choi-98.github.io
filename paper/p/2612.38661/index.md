---
layout: paper-brief
nav_exclude: true
section: paper
title: "What Makes a Good Harness for Robot-Use Agents?"
description: "Robo-Pi used 48.8% fewer input tokens than Codex on 481 simulated tasks. Why did time savings shrink to 1.7% on shared successes in a separate test?"
paper_id: arxiv:2612.38661
permalink: /paper/p/2612.38661/
comment_id: paper-2612.38661
date: '2026-12-24'
published_on: '2026-12-23'
language: en
comments: true
authors: ["Hengyi Liu", "Jiawei Gu", "Linjie Li", "Benlin Liu", "Kangrui Wang", "Yiming Liu", "Xiang Fan", "Manling Li", "Ranjay Krishna"]
affiliations: ["University of Washington", "Northwestern University", "Tsinghua University"]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38661v1
aliases: ["Robo-Pi", "Embodied First Exam", "EFE"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.38661v1
  - label: Project
    url: https://henryliu0405.github.io/robo-pi/
summary: "Robo-Pi lets a robot agent check a grasp with a few measurements from saved camera views. GPT-6.1 Sol solved 160 of 481 simulated tasks against 163 in Codex while using 48.8% fewer input tokens per trial."
summary_ko: "Robo-Pi에서는 로봇을 제어하는 모델이 저장해 둔 영상에서 몇 군데의 높이만 재도 물체가 손을 따라 올라왔는지 확인할 수 있다. 시뮬레이션 과제 481개에서 GPT-6.1 Sol은 Robo-Pi로 160개, Codex로 163개를 해결했고 Robo-Pi에서 시도당 입력 토큰을 48.8% 적게 썼다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, contribution.empirical-analysis, contribution.system, contribution.tool, family.vlm, system.rua, system.code-as-policy, agent.code-generation, agent.tool-use, goal.control-responsiveness, goal.compute-efficiency]
featured_tags: [system.rua, system.code-as-policy, agent.self-verification, bench.robodojo, contribution.empirical-analysis]
conditions:
  - label: "Robo-Pi · GPT-6.1 Sol, high effort · 481 EFE Standard core tasks across 32 suites"
    source: "§§3–4.2, Fig. 5, Appendix C, Tables 9–11"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, agent.skill-library, agent.replanning, evalenv.simulation, bench.robodojo, bench.robocasa365, bench.dexjoco, bench.vlabench, bench.robotwin-2-0, modality.language, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, probe.matched-baseline, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "Public EFE Codex trials · GPT-6.1 Sol, high effort · 481 verdicts and 480 itemized cost records"
    source: "§4.2, Appendix C, Tables 9–11"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, bench.robocasa365, bench.dexjoco, bench.vlabench, bench.robotwin-2-0, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.paired-trials, statistics.significance-test, metric.success-rate, dataquality.missingness]
  - label: "ManiGuard instance 13 · Sol in Robo-Pi · world height from three wrist pixels before and after a test lift"
    source: "§§2.1, 3.1–3.3, 4.2, Figs. 2 and 16, Appendix C"
    tags: [methodrole.proposed-method, evalenv.simulation, task.grasping, task.regrasping, task.pick-and-place, scenario.multi-stage, agent.skill-library, agent.self-verification, agent.failure-recovery, agent.replanning, role.planner, frame.world-frame, action.policy-code, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo]
    sensors:
      - [modality.rgb-d, site.wrist, cameraview.wrist-camera, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "ManiGuard instance 13 · Sol in Codex · grasp check by images and gripper opening"
    source: "§4.2, Fig. 16"
    tags: [methodrole.baseline, evalenv.simulation, task.grasping, task.pick-and-place, scenario.multi-stage, agent.self-verification, execution.closed-loop, protocol.closed-loop-rollout, protocol.qualitative-demo]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "RoboARC blanket · two failed high-effort trials split at request 161"
    source: "Appendix C, Fig. 17"
    tags: [evalenv.simulation, armcount.bimanual, task.folding, object.deformable-object, probe.error-analysis, statistics.paired-trials, protocol.qualitative-demo]
  - label: "Robo-Pi · eight models on 180 EFE tasks · 169 Standard and 11 Realtime"
    source: "§§3–4.1, Tables 3–4 and 7–8, Appendix B"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.robocasa365, agent.skill-library, modality.language, action.policy-code, action.cartesian-pose, action.joint-position, action.gripper-command, role.planner, role.controller, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: "HumanoidBench · 10 matched tasks in Standard and Realtime across eight models"
    source: "§4.1, Appendix E, Appendix I.1"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
  - label: "Robo-Pi · Sol, Gemini and Opus at medium effort · 79 EFE tasks with a one-hour limit"
    source: "§4.2, Fig. 5, Appendix F, Tables 19–20"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.robocasa365, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Codex, Claude Code and Pi · same 79 EFE tasks, models and requested medium effort"
    source: "§4.2, Appendix F, Tables 19–20"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, bench.robocasa365, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Robo-Pi · GPT-6.3 Astra, medium effort · 180 tasks and 35 RoboDojo successes shared across configurations"
    source: "§4.3, Table 5, Figs. 6–7, Appendix F"
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.training-free, evalenv.simulation, bench.robodojo, bench.robocasa365, action.policy-code, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.matched-baseline, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.latency]
  - label: "Native Codex and Codex capped at 20 images per request · GPT-6.3 Astra, 180 EFE tasks"
    source: "§4.3, Table 5, Fig. 6, Appendix F"
    tags: [methodrole.baseline, evalenv.simulation, bench.robodojo, bench.robocasa365, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, statistics.paired-trials, statistics.significance-test, metric.success-rate, metric.latency]
  - label: "RoboDojo · spatial helpers removed, depth and calibration retained · Sol and Gemini"
    source: "§4.4, Figs. 8–9 and 15, Table 12"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, topic.3d-perception, armcount.bimanual, task.grasping, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, probe.controlled-ablation, probe.error-analysis, statistics.paired-trials, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Action helpers, kinematics and optional tool ablations · Sol and Gemini"
    source: "§4.4, Appendix D, Tables 12 and 14"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, bench.robocasa365, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Qwen4-35B-A3B at high effort · spatial and action helpers removed separately"
    source: "Appendix D, Table 12 and Fig. 18"
    tags: [methodrole.ablation, modelname.qwen, evalenv.simulation, bench.robodojo, bench.robocasa365, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
  - label: "HumanCLAW · skill access and first-person recall on 43 sitting tasks"
    source: "§4.4, Tables 13–15"
    tags: [methodrole.ablation, evalenv.simulation, agent.skill-library, mechanism.retrieval, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.simulated, use.planner-input, stage.inference-only]
  - label: "SAM3 access · Gemini wrist views on RoboCasa365"
    source: "Appendix D, Tables 12–13, Fig. 19"
    tags: [methodrole.ablation, evalenv.simulation, bench.robocasa365, task.pick-and-place, probe.controlled-ablation, statistics.paired-trials, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Reasoning effort · Sol end-effector error on 44 matched RoboDojo tasks"
    source: "§4.5, Fig. 11, Table 17"
    tags: [methodrole.ablation, evalenv.simulation, bench.robodojo, armcount.bimanual, goal.precision, probe.error-analysis, statistics.paired-trials, protocol.closed-loop-rollout, metric.pose-error]
    sensors:
      - [modality.proprioception, origin.simulated, granularity.end-effector, use.evaluation-only]
  - label: "Realtime control and Python state reuse · Gemini execution logs"
    source: "§3.1, Appendix E, Table 18, Appendix I.1"
    tags: [methodrole.proposed-method, evalenv.simulation, role.controller, action.policy-code, execution.closed-loop, execution.asynchronous-inference, dataunit.trajectory, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2612.38661/images/figure-2.png
    alt:
      en: "Wrist views of the fingers at the rim and around the jar body with a plot of mean lid displacement."
      ko: "뚜껑 가장자리와 병 몸통을 잡은 손목 카메라 영상과 뚜껑의 평균 높이 변화."
    caption:
      en: "The dashed line marks the 20 mm command. The lid barely moved on the first lift, on the left. By the fourth lift, on the right, it rose 19.88 mm."
      ko: "점선은 20 mm를 들어 올리라는 명령을 표시한다. 왼쪽 첫 시도에서 거의 움직이지 않던 뚜껑이 오른쪽 네 번째 시도에서는 19.88 mm 올라왔다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.38661v1#page=3
  - image: /paper/p/2612.38661/images/figure-3.png
    alt:
      en: "The model sends Python to Robo-Pi, the program exchanges commands and feedback with the robot, and two cells share a saved RGB-D view."
      ko: "모델과 Python 사이의 호출, 코드와 로봇 사이의 제어 흐름, 두 cell에서 같은 RGB-D 영상을 쓰는 과정."
    caption:
      en: "The blue loop can repeat several times within a single model turn. Below, the arrow links the image saved in cell 3 to a 3D calculation in cell 11."
      ko: "모델이 한 번 응답하는 동안 파란색 화살표를 따라 여러 번 동작과 확인을 반복할 수 있다. 아래 화살표는 cell 3에서 저장한 영상이 cell 11의 3D 계산에 쓰이는 과정을 보여준다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.38661v1#page=4
  - image: /paper/p/2612.38661/images/figure-17.png
    alt:
      en: "Two unsuccessful blanket folds in RoboARC and a breakdown of input tokens before and after model request 161."
      ko: "RoboARC에서 두 로봇 팔이 담요 접기에 실패한 두 실행과 161번째 모델 호출을 기준으로 나눈 입력 토큰 수."
    caption:
      en: "Compare the pale bars first. Codex used fewer tokens through request 161. The dark bar covers the 187 additional requests in Codex."
      ko: "밝은 막대끼리 비교하면 161번째 요청까지는 Codex가 토큰을 덜 썼다. 짙은 막대는 Robo-Pi에 대응하는 요청이 없는 Codex의 나머지 187회를 나타낸다."
    locator: "Fig. 17"
    source: https://arxiv.org/pdf/2612.38661v1#page=22
  - image: /paper/p/2612.38661/images/figure-5.png
    alt:
      en: "Mean input tokens in Robo-Pi and Codex for all trials and shared successes at two reasoning efforts, with time savings at medium effort."
      ko: "두 reasoning effort에서 전체 과제와 공통 성공 과제의 평균 입력 토큰 수, medium에서의 시간 절감률."
    caption:
      en: "Read the bottom two rows together. The blue and orange markers stay well apart on shared successes while the green bar for elapsed time shrinks."
      ko: "아래 두 행에서 공통으로 성공한 과제만 골라도 파란 점과 주황색 사각형의 간격은 크다. 오른쪽의 시간 절감률을 나타내는 초록색 막대는 크게 짧아진다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.38661v1#page=8
  - image: /paper/p/2612.38661/images/figure-8.png
    alt:
      en: "Sol and Gemini with and without spatial helpers, showing tasks solved, runs without movement commands, model calls and input tokens."
      ko: "Sol과 Gemini의 공간 계산 도구 사용 가능 여부에 따른 성공 수, 동작을 제출하지 못한 횟수, 모델 호출과 입력 토큰 수."
    caption:
      en: "The upper panels count 54 RoboDojo tasks at left and 50 identical starting states at right. The lower totals cover only shared successes, 18 for Sol and 13 for Gemini."
      ko: "왼쪽 위는 RoboDojo 54개 과제, 오른쪽 위는 시작 상태가 같은 50개를 센다. 아래는 두 조건 모두 성공한 과제만 합산했다. Sol 18개, Gemini 13개다."
    locator: "Fig. 8"
    source: https://arxiv.org/pdf/2612.38661v1#page=11
---

## At a Glance

- **Problem.** A gripper can finish a lift with the jar still on the table. Sending every view back to the model takes time, especially when the object is slipping.
- **Contribution.** Robo-Pi gives the model a persistent Python session where a program can check the effect of a motion and act again before the next reply.
- **Novelty.** The authors divide decisions by urgency and by how hard a mistake is to undo. They test which checks a model can rebuild when a tool disappears.
- **Evidence.** On 481 simulated tasks at high reasoning effort, GPT-6.1 Sol solved 160 with Robo-Pi and 163 with Codex. Mean input fell from 20.74 million to 10.62 million tokens per trial.
- **Limitation.** The simulator paused between commands in that comparison. A separate timed test found little speedup on tasks both systems completed.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Would you move the jar now?

In ManiGuard instance 13, the robot has to deliver a jar to a green target with the lid closed. On the first attempt, the fingers catch the rim of the lid. The robot completes a command to lift 20 mm. Moving sideways now would make sense if the jar came along. The arm’s report alone leaves that question open. [§2.1](https://arxiv.org/pdf/2612.38661v1#page=3) · [§4.2](https://arxiv.org/pdf/2612.38661v1#page=8)

A *harness* is the software that runs the model’s code and controls its access to the robot. Robo-Pi extends the Pi coding agent with one Python session per task. The model sends a block of code, or cell, and gets text and selected images back. Within a cell, the program can read fresh sensor values, send a sequence of control steps and inspect the response several times. Variables, functions and earlier views survive into the next cell. [§3](https://arxiv.org/pdf/2612.38661v1#page=4)

GPT-6.1 Sol chose a check from the built-in skill library. A skill is a short set of instructions. Here, `verify-the-lift` suggests comparing how far the object rises with how far the gripper rises. A separate tool, `pixel_to_world`, does the measurement. The program sampled the same three pixel locations on the lid in wrist images taken before and after each test lift. For each pixel it recovered a height in the world frame from the depth map and camera calibration for that image. Subtracting the earlier height from the later one and averaging across the three locations gives the value plotted above. [§§3.2–3.3](https://arxiv.org/pdf/2612.38661v1#page=5) · [Appendix C](https://arxiv.org/pdf/2612.38661v1#page=21)

The first lift changed the mean lid height by just −0.01 mm. Sol tried another grasp. On the fourth lift the fingers held a corner of the jar body. The lid rose 19.88 mm under the same 20 mm command. Sol now had evidence to carry the jar. The program returned the height change, sparing the model another inspection of both views. In Codex, Sol checked images and the gripper opening. Both runs ended with the closed jar at the green target. The full runs used 1.70 million input tokens in Robo-Pi and 6.59 million in Codex. That difference includes every decision from approach to delivery. [Fig. 2](https://arxiv.org/pdf/2612.38661v1#page=3) · [Fig. 16](https://arxiv.org/pdf/2612.38661v1#page=22)

The simulator paused after each lift, giving Sol time to choose a new grasp. The test established when to start carrying. The benchmark still required delivery with the lid closed. In Robo-Pi the model decides when to stop, and the Embodied First Exam (EFE) verifier assigns the score independently. Requiring the harness to check for evidence before accepting a stop is a proposal in the paper. [§3.3](https://arxiv.org/pdf/2612.38661v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.38661v1#page=17)

### What can Python decide between replies?

{% assign loops = page.figures[1] %}{% include paper-figure.html figure=loops lang="en" %}

A wrist camera moves during the lift. Reconstructing an earlier point with the camera’s current pose could make the arm’s own motion look like a change in the scene. Robo-Pi saves the color image, depth map and calibration together under one view ID. In a separate kitchen example, cell 3 saves the view. Cell 11 supplies that ID and pixel (220, 200) to recover the original world position (3.38, −2.85, 0.78) m. The program retains access even after the image leaves the model’s limited image history. [Fig. 3](https://arxiv.org/pdf/2612.38661v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.38661v1#page=5)

All robots expose six basic operations to inspect the robot specification, capture RGB-D, read proprioception, save an observation, submit actions and watch execution. Each command gets an *action receipt* with an ID, status and any feedback the robot supplied. For an asynchronous command the first receipt may only confirm scheduling. The program can poll the robot, compare actual and requested gripper positions and send a correction through `submit_actions` in the same cell. Up to 16 optional tools handle geometry, motion, kinematics and view recall. With skills enabled, the model has to read at least one of 35 instructions before acting. [§3.1](https://arxiv.org/pdf/2612.38661v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.38661v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.38661v1#page=6)

**Can a correction wait?** If the environment keeps running, the model can write a controller in advance to respond to a slip. Provided the interface supports sensor reads and commands between turns, the controller gets exclusive access to motion until it finishes or is stopped.

**How costly would a mistake be?** Before lifting a laptop, Gemini’s code checked the paths of all four corners against a box and a riser. A predicted collision led Gemini to change direction. After release, a fresh observation confirmed the laptop stood upright in the rack. This trial used 436 of 800 control steps. [Table 1](https://arxiv.org/pdf/2612.38661v1#page=3) · [Fig. 27](https://arxiv.org/pdf/2612.38661v1#page=35)

### Three comparisons with different clocks

The EFE client supplies task instructions, calibrated views and robot state. It hides simulator object poses. Each simulated robot accepts its own commands and holds its last targets between commands. The authors count a request for a reply once, track provider retries separately and include code execution and failures in mean trial time. [§4](https://arxiv.org/pdf/2612.38661v1#page=6) · [Appendix B](https://arxiv.org/pdf/2612.38661v1#page=17)

| EFE simulation | What stays fixed | What changes |
| --- | --- | --- |
| 481 Standard core tasks, 32 suites | Sol, high effort, same task limits from 30 minutes to four hours | Robo-Pi versus public Codex runs for success and input use. [Table 9](https://arxiv.org/pdf/2612.38661v1#page=22) |
| 180 tasks, one hour each | RoboDojo 54, RoboCasa365 51, HumanCLAW 55, HumanoidBench 20 | Eight models in Robo-Pi, then separate comparisons of harnesses, tools and effort. [Table 4](https://arxiv.org/pdf/2612.38661v1#page=7) · [Table 5](https://arxiv.org/pdf/2612.38661v1#page=9) |
| 79 of those 180 tasks, one hour each | 19 RoboDojo tasks and 20 from each other suite, same model and requested medium effort within a comparison | Robo-Pi, Codex, Claude Code and Pi for time and cost. [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28) |

The eight-model test used the same tools and skills per task, with learned control policies and external SAM3 segmentation disabled. The authors set reasoning effort to medium for all models except Qwen, which used high. On 169 Standard tasks the simulator advances on agent calls. On 11 Realtime tasks it continues through model deliberation. Reaching the one-hour limit counts as failure. [§§4–4.1](https://arxiv.org/pdf/2612.38661v1#page=6)

Only ten HumanoidBench tasks appear in both modes. Across eight models that gives 80 pairs, with 67 failures in both modes, ten successes in both and three successes only in Standard. Gemini called the built-in controller runner in just three of its 180 trials. Agents also launched trajectory scripts of their own. These records leave open whether a dedicated controller improves success when the world keeps moving. [Table 18](https://arxiv.org/pdf/2612.38661v1#page=27) · [Appendix I.1](https://arxiv.org/pdf/2612.38661v1#page=35)

## Findings

### The inputs saved after one run ends

On the 481 Standard tasks, Sol’s success rates were 33.3% in Robo-Pi and 33.9% in Codex. The two harnesses disagreed on 105 tasks. Robo-Pi alone solved 51 and Codex alone solved 54 (exact McNemar p = 0.85). Even the choice of Robo-Pi run mattered. Giving the earlier AWS run priority on overlapping tasks would lower the total from 160 to 153. [Appendix C](https://arxiv.org/pdf/2612.38661v1#page=21) · [Table 11](https://arxiv.org/pdf/2612.38661v1#page=23)

| Sol at high effort · outcome | Tasks | Mean input in Robo-Pi | Mean input in Codex | Share of total input saved |
| --- | ---: | ---: | ---: | ---: |
| Both solved | 109 | 4.69M | 8.16M | 7.8% |
| Both failed | 267 | 14.09M | 27.50M | 73.5% |
| Only Robo-Pi solved | 51 | 6.01M | 17.80M | 12.4% |
| Only Codex solved | 54 | 9.80M | 15.50M | 6.3% |
| All | 481 | 10.62M | 20.74M | 100% |

The table reports mean input in millions of tokens per trial. The last column weights each difference by the number of tasks in the row. Robo-Pi used less input on 396 of 481 tasks, a 48.8% reduction on average across the set. Even on the 109 shared successes it used 42.5% less. The 267 shared failures account for nearly three quarters of the total saving because they were both numerous and expensive. [§4.2](https://arxiv.org/pdf/2612.38661v1#page=8) · [Table 10](https://arxiv.org/pdf/2612.38661v1#page=22)

{% assign blanket = page.figures[2] %}{% include paper-figure.html figure=blanket lang="en" %}

Consider the RoboARC blanket. During release, the left gripper in Robo-Pi and the right gripper in Codex each lifted a corner. Both attempts failed. Through request 161, Robo-Pi used 17.47 million input tokens and Codex used 14.04 million. Codex then made another 187 requests consuming 49.81 million tokens. Over the full trial, Robo-Pi sent **more** action sequences, 201 against 109. Counting model requests alone would miss how much the arms actually did. [Fig. 17](https://arxiv.org/pdf/2612.38661v1#page=22)

The authors paired requests by order until one run ended on each of the 480 tasks with itemized logs. Unpaired requests used 5.14 billion input tokens in Codex and 0.75 billion in Robo-Pi. That difference accounted for 90.4% of the net input savings on these 480 tasks. This pairing aligns request numbers, which can correspond to different stages of a task. The table-tennis trial had only aggregate Codex usage, so it counts toward input means but drops out of the matched cost calculation. At common prices, estimated API cost per trial fell from $3.93 to $2.55. [Tables 9–10](https://arxiv.org/pdf/2612.38661v1#page=22) · [Pricing](https://arxiv.org/pdf/2612.38661v1#page=17)

### How much earlier did a successful run finish?

{% assign timing = page.figures[3] %}{% include paper-figure.html figure=timing lang="en" %}

At medium effort Sol solved 26 of the 79 tasks in each harness, with 17 in common. Mean trial time fell from 28.8 minutes in Codex to 23.9 in Robo-Pi, a 17.0% reduction. Fifteen failed HumanoidBench trials accounted for 91.2% of the time saved. On the 17 tasks both harnesses solved, Sol used 70.6% fewer input tokens but finished only 1.7% sooner on average. Faster termination of failures can free a test machine for another run. A user waiting for the jar cares about the time to a successful delivery. [Fig. 5](https://arxiv.org/pdf/2612.38661v1#page=8) · [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28) · [Table 20](https://arxiv.org/pdf/2612.38661v1#page=29)

Even the cost ranking depends on how requests reach the model. On those 79 tasks, Gemini 4 Argon averaged 4.34 million input tokens in Robo-Pi versus 8.65 million in Codex. Discounted cache hits covered just 43.0% of Robo-Pi input against 86.7% in Codex. Gemini cost more in Robo-Pi, $5.76 versus $3.82 per trial. [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28)

### Which calls went away?

GPT-6.3 Astra solved 68.3% of the 180 tasks in Robo-Pi, leading the eight-model test. The authors then ran Astra in native Codex and in Codex capped at 20 images per request to match Robo-Pi. On the 35 RoboDojo tasks all three solved, Robo-Pi needed 361 model calls before the first action versus 519 in native Codex, then 753 versus 684 afterward. All 89 calls saved overall can be traced to the period before the first action. Robo-Pi submitted 636 action sequences versus 454, averaging 37.4 versus 49.0 control steps apiece. The logs count submissions without identifying which ones corrected an error locally. [Table 4](https://arxiv.org/pdf/2612.38661v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.38661v1#page=9) · [Fig. 6](https://arxiv.org/pdf/2612.38661v1#page=10)

Across all 180 tasks the direction reversed for calls, with 65.3 per trial in Robo-Pi versus 64.2 in native Codex. Under the same image cap, the very first request carried identical task text and zero images, yet averaged 4,248 tokens in Robo-Pi and 11,228 in Codex. Robo-Pi exposed one Python tool. Codex supplied additional instructions and tool definitions. The input counts differed before the first camera view could be reused. [Table 5](https://arxiv.org/pdf/2612.38661v1#page=9) · [Appendix F](https://arxiv.org/pdf/2612.38661v1#page=28)

### What happens if the model has to write its own geometry code?

On 54 RoboDojo tasks the authors matched model, seed, task, mode and time limit at medium effort. They removed the spatial helpers while keeping depth and camera calibration. Both models wrote pixel-to-3D code on every task. Sol dropped from 26 successes to 22 and Gemini from 30 to 18. Sol’s control here ran through the same Codex gateway as the ablation. Sol’s 15 RoboDojo successes in the earlier eight-model comparison came through Azure. [§4.4](https://arxiv.org/pdf/2612.38661v1#page=10) · [Table 12](https://arxiv.org/pdf/2612.38661v1#page=23)

{% assign geometry = page.figures[4] %}{% include paper-figure.html figure=geometry lang="en" %}

On the 50 tasks with matching initial states, Gemini failed to issue any action four times with helpers and 22 times without them. Sol acted in all 50 under both conditions. On the conveyor both models located the moving target without helpers. Sol tracked and lifted it. Gemini spent about 3,270 seconds of its hour on requests and retries and timed out before moving. Provider latency also varied between runs. In Sol’s case the extra work shows up even on successful runs. On its 18 shared successes it made 12.2% more calls and used 16.3% more input. [Figs. 8–9](https://arxiv.org/pdf/2612.38661v1#page=11) · [Fig. 15](https://arxiv.org/pdf/2612.38661v1#page=21)

More reasoning can change the motion itself. In 44 RoboDojo tasks with matched starts and motion logs, the authors took the largest end-effector position error across both arms and every waypoint in each submission. Errors over 1 cm occurred in 34.5% of 1,849 submissions at medium effort and 19.7% of 1,790 at xhigh for Sol. The fraction fell even on 16 of 17 tasks it failed at both settings. As with the jar, reaching the commanded pose leaves the object’s fate unresolved. [§4.5](https://arxiv.org/pdf/2612.38661v1#page=12) · [Fig. 11](https://arxiv.org/pdf/2612.38661v1#page=13)

## Further Analysis

Keeping the original observation available to the program lets the code measure displacement and the model decide where to grasp next.

**Limitation (authors).** Gemini reused variables from earlier cells in 90% of its cells, but the paper lacks a matched run with a fresh workspace at every turn to isolate the benefit of persistence. [Table 18](https://arxiv.org/pdf/2612.38661v1#page=27) · [Appendix I.4](https://arxiv.org/pdf/2612.38661v1#page=36)

**Proposed check.** Hold the model, initial camera positions, tools, prompts and budget fixed across paired jar trials and vary only whether earlier measurements persist between cells. Count repeat camera requests and missed grasps caught before transport, then compare time to verified delivery.

### Related Papers

- [How SEEK revises a coin grasp check and carries it into the next attempt](/paper/p/2611.33915/)
- [How HexaShell separates access to camera calibration from access to 3D tools on RoboDojo](/paper/p/2610.23479/)
- [How PLAMI checks a frozen policy’s release before taking direct control](/paper/p/2612.19034/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 gripper를 다 들어 올려도 병은 탁자에 남아 있을 수 있다. 병이 미끄러지는 중이라면 모델에 영상을 보내고 답을 기다리는 사이 떨어질 수도 있다.
- **기여.** Robo-Pi는 과제를 수행하는 동안 Python 세션을 유지한다. 프로그램은 동작의 결과를 확인하고 모델의 다음 응답이 오기 전에 다시 움직일 수 있다.
- **Novelty.** 저자들은 대응이 얼마나 급한지, 잘못 움직였을 때 얼마나 되돌리기 어려운지를 기준으로 역할을 나눈다. 도구를 제거하면 모델이 어떤 검사를 코드로 직접 구현할 수 있는지도 시험한다.
- **검증.** 시뮬레이션 과제 481개에서 reasoning effort를 high로 둔 GPT-6.1 Sol이 Robo-Pi로 160개, Codex로 163개를 해결했다. 시도당 평균 입력 토큰은 Codex의 2,074만 개에서 Robo-Pi의 1,062만 개로 줄었다.
- **한계.** 위 비교에서는 명령과 명령 사이에 시뮬레이터가 멈췄다. 별도 실험에서 두 방식이 모두 성공한 과제만 보면 시간은 거의 줄지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 지금 병을 옆으로 옮겨도 될까

ManiGuard의 13번 장면에서 로봇은 뚜껑을 닫은 채로 병을 초록색 목표 지점까지 옮겨야 한다. 첫 시도에서 손가락이 뚜껑 가장자리를 잡았다. 로봇은 20 mm 들어 올리라는 명령을 끝까지 수행했다. 병도 따라 올라왔다면 이제 옆으로 옮기면 된다. 팔에서 받은 동작 완료 기록만으로는 병이 지금 어디에 있는지 알 수 없다. [§2.1](https://arxiv.org/pdf/2612.38661v1#page=3) · [§4.2](https://arxiv.org/pdf/2612.38661v1#page=8)

모델이 작성한 코드를 실행하고 로봇에 접근할 수 있는 범위를 관리하는 소프트웨어를 *harness*라고 한다. Robo-Pi는 coding agent인 Pi에 과제 하나가 끝날 때까지 유지되는 Python 세션을 붙였다. 모델이 한 덩어리의 코드인 cell을 보내면 실행 결과를 텍스트와 선별한 영상으로 돌려받는다. 한 cell 안에서도 프로그램은 센서 값을 새로 읽고, 여러 제어 step을 묶어 로봇에 보내고, 응답을 확인하는 과정을 반복할 수 있다. 다음 cell에서도 앞서 만든 변수와 함수, 저장한 영상을 쓸 수 있다. [§3](https://arxiv.org/pdf/2612.38661v1#page=4)

GPT-6.1 Sol은 내장된 skill 중 하나를 골라 병을 제대로 잡았는지 확인했다. 여기서 skill은 무엇을 어떻게 확인하면 좋을지 적은 짧은 지침이다. 이 사례에서 읽은 `verify-the-lift`는 물체가 올라간 거리와 gripper가 올라간 거리를 비교하라고 권한다. 측정은 별도 도구인 `pixel_to_world`가 맡는다. 프로그램은 시험 삼아 병을 들어 올리기 전후로 손목 카메라 영상에서 뚜껑에 해당하는 같은 픽셀 위치 세 곳을 읽었다. 각 영상의 depth map과 촬영 당시 카메라 보정값으로 픽셀마다 world frame에서의 높이를 구한다. 각 위치에서 동작 후 높이와 동작 전 높이의 차이를 구한다. 위 그림의 파란 점은 그 차이를 세 위치에 걸쳐 평균한 값이다. [§§3.2–3.3](https://arxiv.org/pdf/2612.38661v1#page=5) · [부록 C](https://arxiv.org/pdf/2612.38661v1#page=21)

첫 시도에서 뚜껑의 평균 높이 변화는 −0.01 mm에 그쳤다. Sol은 병을 다시 잡기로 했다. 네 번째에는 손가락으로 병 몸통의 모서리를 감싸 잡았다. 이번에는 같은 20 mm 명령에 뚜껑이 19.88 mm 올라왔다. Sol은 이 결과를 보고 병을 운반했다. 프로그램이 높이 변화만 돌려줘서 모델은 앞뒤 영상을 다시 받아 살펴볼 필요가 없었다. Codex에서 Sol은 영상과 gripper가 벌어진 폭을 보고 파지 상태를 확인했다. 두 방식 모두 뚜껑을 닫은 채 병을 목표 지점에 옮겼다. 접근부터 운반까지 전체 시도에 든 입력 토큰은 Robo-Pi 170만 개, Codex 659만 개다. 이 차이에는 파지 검사 외의 모든 결정도 들어 있다. [Fig. 2](https://arxiv.org/pdf/2612.38661v1#page=3) · [Fig. 16](https://arxiv.org/pdf/2612.38661v1#page=22)

시뮬레이터는 병을 들어 올릴 때마다 멈췄다. 덕분에 Sol은 어디를 다시 잡을지 생각할 시간이 있었다. 높이 변화로 확인한 것은 운반을 시작해도 되는지였다. 최종 성공 조건에는 도착 위치와 뚜껑이 닫혀 있는지도 포함된다. 구현상 언제 실행을 끝낼지는 모델이 결정하고, Embodied First Exam(EFE)의 verifier가 독립적으로 점수를 매긴다. 종료 요청을 받아들이기 전에 harness가 완료 근거를 요구하자는 내용은 저자들의 제안으로 남아 있다. [§3.3](https://arxiv.org/pdf/2612.38661v1#page=6) · [부록 B](https://arxiv.org/pdf/2612.38661v1#page=17)

### 모델의 다음 응답까지 Python이 맡을 수 있는 일

{% assign loops = page.figures[1] %}{% include paper-figure.html figure=loops lang="ko" %}

팔을 들어 올리면 손목 카메라도 움직인다. 앞서 본 점의 위치를 현재 카메라 자세로 복원하면 팔이 움직인 만큼 장면이 달라진 것처럼 보일 수 있다. Robo-Pi는 컬러 영상과 depth map, 카메라 보정값을 하나의 view ID로 묶어 저장한다. 그림 아래쪽의 별도 주방 사례에서는 cell 3에서 영상을 저장했다. cell 11에서 이 ID와 픽셀 좌표 (220, 200)을 넘기자 촬영 당시 점의 world 좌표 (3.38, −2.85, 0.78) m가 나왔다. 한 번의 요청에 담을 수 있는 영상 수에 제한이 있어 모델이 더는 그 영상을 보지 못해도 프로그램은 여전히 불러 쓸 수 있다. [Fig. 3](https://arxiv.org/pdf/2612.38661v1#page=4) · [§3.2](https://arxiv.org/pdf/2612.38661v1#page=5)

모든 로봇에서 쓸 수 있는 기본 기능은 로봇 사양 조회, RGB-D 촬영, 관절 위치 등 로봇 상태 읽기, 관측 저장, 동작 전송, 실행 관찰 여섯 가지다. 각 명령에는 요청 ID와 처리 상태, 로봇이 돌려준 피드백을 담은 *action receipt*가 남는다. 비동기 명령은 최초 응답에서 실행 예약만 확인될 수 있다. 프로그램은 이후 로봇 상태를 조회해 gripper의 실제 위치를 목표와 비교하고 같은 cell에서 `submit_actions`로 보정 명령을 보낼 수 있다. 로봇에 따라 공간 계산, 동작 생성과 실행, 기구학 계산, 이전 시점의 영상 조회를 지원하는 최대 16개 도구가 추가된다. skill을 활성화하면 첫 동작 전에 지침 35개 중 하나 이상을 읽어야 한다. [§3.1](https://arxiv.org/pdf/2612.38661v1#page=4) · [Table 2](https://arxiv.org/pdf/2612.38661v1#page=5) · [Table 3](https://arxiv.org/pdf/2612.38661v1#page=6)

**모델의 응답을 기다려도 될까?** 시뮬레이터가 계속 돌아간다면 물체가 미끄러질 때 바로 대응하도록 모델이 controller를 미리 작성해 둘 수 있다. 모델 호출 사이에도 센서 값을 읽고 명령을 보낼 수 있는 환경에서는 이 controller가 실행을 마치거나 중단될 때까지 혼자 동작 명령을 보낼 권한을 갖는다.

**잘못 움직이면 얼마나 되돌리기 어려울까?** 노트북을 들어 올리는 과제에서 Gemini가 작성한 코드는 움직이기 전에 노트북 네 모서리의 경로를 따라 상자나 받침대와 충돌할지 확인했다. 한 모서리가 상자에 닿을 것으로 나오자 Gemini는 들어 올릴 방향을 바꿨다. 손을 놓은 뒤에는 새 관측으로 노트북이 거치대에 똑바로 서 있는지 확인했다. 허용된 800 step 중 436 step을 썼다. [Table 1](https://arxiv.org/pdf/2612.38661v1#page=3) · [Fig. 27](https://arxiv.org/pdf/2612.38661v1#page=35)

### 과제 수와 시간 제한이 다른 세 가지 비교

EFE의 client는 과제 지시문과 보정된 카메라 영상, 로봇 상태를 제공한다. 시뮬레이터 내부의 물체 자세는 알려주지 않는다. 각 로봇은 고유의 제어 명령을 받으며 다음 명령이 올 때까지 마지막 목표를 유지한다. 모델 응답을 한 번 요청하면 호출 한 번으로 세고 서비스 제공자 측의 재시도는 따로 집계한다. 시도당 평균 시간에는 코드 실행 시간과 실패한 시도까지 포함한다. [§4](https://arxiv.org/pdf/2612.38661v1#page=6) · [부록 B](https://arxiv.org/pdf/2612.38661v1#page=17)

| EFE 시뮬레이션 | 고정한 조건 | 비교한 대상 |
| --- | --- | --- |
| 32개 suite의 Standard core 과제 481개 | Sol, high, 과제마다 30분에서 4시간까지 양쪽에 동일한 제한 | Robo-Pi와 공개된 Codex 실행 기록의 성공 여부와 입력량. [Table 9](https://arxiv.org/pdf/2612.38661v1#page=22) |
| 과제 180개, 각 1시간 | RoboDojo 54개, RoboCasa365 51개, HumanCLAW 55개, HumanoidBench 20개 | Robo-Pi에서 모델 8종을 대조한 뒤 harness, 도구, reasoning effort를 각각 비교. [Table 4](https://arxiv.org/pdf/2612.38661v1#page=7) · [Table 5](https://arxiv.org/pdf/2612.38661v1#page=9) |
| 위 180개 중 79개, 각 1시간 | RoboDojo 19개와 나머지 각 20개, 같은 모델과 medium 설정 | Robo-Pi, Codex, Claude Code, Pi의 시간과 비용. [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28) |

모델 8종에는 각 과제에서 같은 도구와 skill을 제공했고 학습된 제어 policy와 외부 segmentation 모델 SAM3는 끈 상태였다. Qwen에만 high를 쓰고 나머지에는 medium을 썼다. Standard 169개에서는 agent가 시뮬레이터를 호출할 때만 시간이 흐른다. Realtime 11개에서는 모델이 생각하는 동안에도 환경이 변한다. 이 180개 과제에서 한 시간을 다 쓰면 실패로 채점한다. [§§4–4.1](https://arxiv.org/pdf/2612.38661v1#page=6)

두 모드에서 모두 실행한 HumanoidBench 과제는 열 개뿐이다. 모델 8종에 걸쳐 결과 80쌍을 대조하면 67쌍은 둘 다 실패했고 10쌍은 둘 다 성공했으며 3쌍은 Standard에서만 성공했다. Gemini가 내장 controller 실행 함수를 호출한 경우는 전체 180건 중 3건이었다. agent가 직접 짠 동작 스크립트를 별도 프로세스로 실행하기도 했다. 이 기록만으로는 환경이 계속 변할 때 전용 controller가 성공률을 얼마나 높이는지 판단하기 어렵다. [Table 18](https://arxiv.org/pdf/2612.38661v1#page=27) · [부록 I.1](https://arxiv.org/pdf/2612.38661v1#page=35)

## 검증 결과

### 한쪽 실행이 끝난 뒤의 요청에서 얼마나 절약했나

Standard 481개에서 Sol의 success rate는 Robo-Pi 33.3%, Codex 33.9%였다. 결과가 엇갈린 과제는 105개다. Robo-Pi로만 51개, Codex로만 54개에 성공했다(정확 McNemar 검정 p = 0.85). 어떤 실행 기록을 채택하는지도 영향을 줬다. 두 번 진행한 Robo-Pi 실험에서 과제가 겹칠 때 먼저 실행한 AWS 기록을 우선 채택하면 성공 수는 160개에서 153개로 줄어든다. [부록 C](https://arxiv.org/pdf/2612.38661v1#page=21) · [Table 11](https://arxiv.org/pdf/2612.38661v1#page=23)

| Sol · high에서의 결과 | 과제 수 | Robo-Pi 평균 입력 | Codex 평균 입력 | 총 입력 절감량 중 비중 |
| --- | ---: | ---: | ---: | ---: |
| 둘 다 성공 | 109 | 4.69M | 8.16M | 7.8% |
| 둘 다 실패 | 267 | 14.09M | 27.50M | 73.5% |
| Robo-Pi만 성공 | 51 | 6.01M | 17.80M | 12.4% |
| Codex만 성공 | 54 | 9.80M | 15.50M | 6.3% |
| 전체 | 481 | 10.62M | 20.74M | 100% |

1M은 시도당 입력 토큰 100만 개다. 마지막 열은 각 행의 평균 입력 차이에 과제 수를 곱한 값이 전체 절감량에서 차지하는 비중이다. 481개 중 396개에서 Robo-Pi가 입력을 덜 썼고, 전체 평균으로는 48.8% 줄었다. 두 방식 모두 성공한 109개로 좁혀도 42.5% 덜 썼다. 두 방식 모두 실패한 과제는 267개로 수가 많고 시도당 입력량도 커서 전체 절감량의 약 4분의 3이 여기서 나왔다. [§4.2](https://arxiv.org/pdf/2612.38661v1#page=8) · [Table 10](https://arxiv.org/pdf/2612.38661v1#page=22)

{% assign blanket = page.figures[2] %}{% include paper-figure.html figure=blanket lang="ko" %}

RoboARC에서 담요를 접는 과제를 보자. 담요를 놓을 때 Robo-Pi에서는 왼쪽 gripper가, Codex에서는 오른쪽 gripper가 모서리를 들어 올렸다. 두 시도 모두 실패했다. 161번째 요청까지 쓴 입력 토큰은 Robo-Pi 1,747만 개, Codex 1,404만 개였다. 이후 Codex는 187번을 더 요청하면서 토큰 4,981만 개를 추가로 썼다. 전체 시도에서 로봇에 동작을 묶어 보낸 횟수는 오히려 Robo-Pi 쪽이 201회로 Codex의 109회보다 많았다. 모델 호출 횟수만 보면 팔이 움직이도록 명령한 횟수를 짐작하기 어렵다. [Fig. 17](https://arxiv.org/pdf/2612.38661v1#page=22)

저자들은 요청별 기록이 있는 480개 과제에서 한쪽 실행이 끝날 때까지 첫 요청끼리, 두 번째 요청끼리 순서대로 짝지었다. 한쪽이 먼저 끝나 짝이 없는 요청에 쓰인 입력 토큰을 합치면 Codex 51억 4천만 개, Robo-Pi 7억 5천만 개다. 이 차이가 480개 과제에서 절약한 입력 토큰의 90.4%를 차지했다. 같은 순번의 요청이라도 이미 과제의 서로 다른 단계에 도달했을 수 있다. 탁구 과제 한 건은 Codex의 합산 기록만 있어서 평균 입력량에는 포함하고 비용 비교에서는 뺐다. 양쪽에 같은 단가를 적용한 시도당 추정 API 비용은 Codex 3.93달러에서 Robo-Pi 2.55달러로 줄었다. [Tables 9–10](https://arxiv.org/pdf/2612.38661v1#page=22) · [요금 적용 방식](https://arxiv.org/pdf/2612.38661v1#page=17)

### 성공한 과제는 얼마나 일찍 끝났나

{% assign timing = page.figures[3] %}{% include paper-figure.html figure=timing lang="ko" %}

reasoning effort를 medium으로 둔 79개 과제에서 Sol은 두 방식으로 각각 26개에 성공했고, 그중 공통으로 성공한 과제는 17개였다. 시도당 평균 시간은 Codex 28.8분에서 Robo-Pi 23.9분으로 17.0% 줄었다. 전체 절약 시간의 91.2%는 HumanoidBench에서 실패한 15건이 일찍 끝난 덕분이었다. 두 방식 모두 성공한 17개 과제에서 Sol은 입력 토큰을 70.6% 덜 썼지만 평균 완료 시간은 1.7%만 줄었다. 실패한 실험을 일찍 끝내면 그 장비로 다른 실험을 더 돌릴 수 있다. 반면 병을 받아야 하는 사람에게 중요한 시간은 실제로 병이 도착하기까지 걸린 시간이다. [Fig. 5](https://arxiv.org/pdf/2612.38661v1#page=8) · [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28) · [Table 20](https://arxiv.org/pdf/2612.38661v1#page=29)

어떤 경로로 모델을 호출하느냐에 따라 비용 순위까지 바뀐다. 같은 79개 과제에서 Gemini 4 Argon이 쓴 평균 입력 토큰은 Robo-Pi 434만 개, Codex 865만 개였다. 할인 단가를 적용받는 cache hit 비율은 Robo-Pi 43.0%, Codex 86.7%였다. 시도당 비용은 Robo-Pi가 5.76달러로 Codex의 3.82달러보다 더 높았다. [Table 19](https://arxiv.org/pdf/2612.38661v1#page=28)

### 모델 호출은 어느 단계에서 줄었나

GPT-6.3 Astra는 Robo-Pi로 180개 과제의 68.3%를 풀어 모델 8종 중 성적이 가장 좋았다. 저자들은 Astra를 기본 설정의 Codex와 요청당 영상 수를 Robo-Pi와 같은 20장으로 제한한 Codex에서도 실행했다. 세 조건 모두 성공한 RoboDojo 35개 과제를 합산하면 첫 동작 전 모델 호출은 Robo-Pi 361회, 기본 Codex 519회였다. 동작을 시작한 뒤에는 각각 753회와 684회로 Robo-Pi 쪽이 더 많았다. 결과적으로 줄어든 89회는 전부 첫 동작 이전에 절약한 몫이다. 로봇에 보낸 동작 묶음은 각각 636개와 454개였고 한 묶음은 평균 37.4 step과 49.0 step이었다. 이 횟수만으로는 몇 번이나 프로그램이 직접 오류를 바로잡았는지 알 수 없다. [Table 4](https://arxiv.org/pdf/2612.38661v1#page=7) · [§4.3](https://arxiv.org/pdf/2612.38661v1#page=9) · [Fig. 6](https://arxiv.org/pdf/2612.38661v1#page=10)

180개 전체로 넓히면 시도당 호출 수는 Robo-Pi 65.3회, 기본 Codex 64.2회로 순서가 바뀐다. 두 환경 모두 최대 20장으로 맞춘 비교에서는 같은 지시문을 주고 영상을 한 장도 싣지 않은 첫 요청부터 입력 토큰이 Robo-Pi 평균 4,248개, Codex 11,228개였다. Robo-Pi가 모델에 보여주는 도구는 Python 하나다. Codex는 일반적인 코딩 지침과 여러 도구의 정의를 함께 보냈다. 영상 재사용 기회가 생기기도 전부터 필요한 입력량에 차이가 있었다. [Table 5](https://arxiv.org/pdf/2612.38661v1#page=9) · [부록 F](https://arxiv.org/pdf/2612.38661v1#page=28)

### 공간 계산을 모델이 직접 구현하게 하면

저자들은 RoboDojo 54개 과제에서 reasoning effort를 medium으로 두고 모델, seed, 과제, 실행 모드와 시간 제한을 맞췄다. depth와 카메라 보정값을 계속 제공하면서 공간 계산 도구만 뺐다. 두 모델 모두 54개 과제 전부에서 픽셀을 3D 좌표로 바꾸는 코드를 직접 썼다. Sol의 성공 수는 26개에서 22개로, Gemini는 30개에서 18개로 줄었다. 여기서 Sol의 비교 기준은 도구를 뺀 조건과 같은 Codex gateway를 거쳐 얻은 26개다. 앞서 모델 8종을 비교할 때 Azure로 실행한 Sol의 성공 수는 15개였다. [§4.4](https://arxiv.org/pdf/2612.38661v1#page=10) · [Table 12](https://arxiv.org/pdf/2612.38661v1#page=23)

{% assign geometry = page.figures[4] %}{% include paper-figure.html figure=geometry lang="ko" %}

시작 상태가 같은 50건에서 Gemini가 동작을 하나도 보내지 못한 경우는 도구가 있을 때 4건에서 없을 때 22건으로 늘었다. Sol은 어느 조건에서든 50건 모두 첫 동작을 보냈다. 컨베이어에서는 두 모델 모두 도구 없이 움직이는 물체의 위치를 구했다. Sol은 물체를 따라가며 집어 올렸다. Gemini는 주어진 한 시간 중 약 3,270초를 모델 요청과 재시도에 쓰고 움직이기도 전에 시간 제한에 걸렸다. 서비스 제공자 측의 응답 지연도 실행마다 달랐다. Sol이 도구를 대체할 때 치른 비용은 양쪽 모두 성공한 18개에서 볼 수 있다. 도구가 없을 때 호출 수는 12.2%, 입력 토큰은 16.3% 늘었다. [Figs. 8–9](https://arxiv.org/pdf/2612.38661v1#page=11) · [Fig. 15](https://arxiv.org/pdf/2612.38661v1#page=21)

추론에 더 많은 연산을 허용하면 동작 자체도 달라질 수 있다. 시작 상태가 일치하고 동작 기록이 남은 RoboDojo 44개 과제에서 저자들은 한 번에 보낸 동작 묶음마다 두 팔의 모든 waypoint 중 end-effector 위치 오차가 가장 큰 값을 구했다. Sol에서 오차가 1 cm를 넘는 비율은 medium에서 1,849건 중 34.5%, xhigh에서 1,790건 중 19.7%였다. 두 조건 모두 실패한 과제 17개 중 16개에서도 이 비율이 줄었다. 처음 병을 들어 올릴 때처럼 팔이 목표 위치에 도달했어도 물체가 어디에 있는지는 따로 확인해야 한다. [§4.5](https://arxiv.org/pdf/2612.38661v1#page=12) · [Fig. 11](https://arxiv.org/pdf/2612.38661v1#page=13)

## 추가 분석

로봇이 다음 동작을 정할 때 근거로 삼은 관측을 코드에서 다시 읽을 수 있게 한 설계가 유용하다. 병을 옮길 때도 프로그램은 변위를 계산해 돌려주고 모델은 어디를 다시 잡을지 결정할 수 있었다.

**한계(저자).** Gemini는 전체 cell의 90%에서 앞서 정의한 변수를 다시 썼지만, 매번 새 작업 공간에서 시작하는 조건과 대조하지 않아 상태 유지 자체의 효과는 분리하기 어렵다. [Table 18](https://arxiv.org/pdf/2612.38661v1#page=27) · [부록 I.4](https://arxiv.org/pdf/2612.38661v1#page=36)

**확인 제안.** 같은 병을 옮기는 두 조건에서 모델, 카메라 시점, 도구, prompt와 실행 예산은 같게 두고 cell 사이의 측정값 보존 여부만 바꿔서 영상 재요청 횟수, 운반 완료 확인까지 걸린 시간, 옮기기 전에 잡아낸 파지 실패 수를 비교해 볼 수 있다.

### 관련 논문

- [SEEK가 동전 파지 검사를 수정해 다음 시도에 다시 쓰는 과정](/paper/p/2611.33915/)
- [HexaShell이 RoboDojo에서 카메라 보정값과 3D 도구의 효과를 나눠 본 방법](/paper/p/2610.23479/)
- [PLAMI가 고정된 policy의 물체 놓기 결과를 확인하고 직접 제어로 전환하는 기준](/paper/p/2612.19034/)
