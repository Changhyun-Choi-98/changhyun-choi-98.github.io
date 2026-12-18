---
layout: paper-brief
nav_exclude: true
section: paper
title: "GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation"
description: "Can GR00T 2 teach a Sharpa hand a task without teleoperating it? Trace 13 successes in 20 filter-paper trials and see where fingertip force enters training."
paper_id: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf"
permalink: /paper/p/gr00t-2/
comment_id: paper-gr00t-2
date: 2026-12-17
last_modified_at: 2026-12-18
published_on: 2026-11-09
language: en
comments: true
authors: ["NVIDIA"]
affiliations: ["NVIDIA"]
venue: "NVIDIA whitepaper"
paper_version: "December 2026"
paper_url: "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf"
aliases: ["GR00T 2", "GR00T2", "GROOT 2", "그루트 2", "NVIDIA GEAR", "GR00T 2 Lightning", "X-Adapt", "Dexter-50", "Tianji", "Sharpa Wave", "XHAND1 Pro-U", "DexUMI", "Human-1M", "Cosmos-Predict2.5-2B", "GearArena", "YAM", "WAM API", "SONIC"]
resource_links:
  - label: "Project and robot videos"
    url: "https://research.nvidia.com/labs/gear/gr00t-2/"
  - label: "NVIDIA announcement at CoRL"
    url: "https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/"
  - label: "Human-1M-100K subset"
    url: "https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K"
summary: "GR00T 2 learned to seat and wet filter paper from 100 human demonstrations and unrelated robot play. Sharpa hands completed 13 of 20 trials with no teleoperation of that task and 19 of 20 after ten robot demonstrations."
summary_ko: "GR00T 2는 사람 시연 100개와 로봇이 다른 일을 한 기록으로 깔때기에 여과지를 펼쳐 넣고 적시는 법을 배웠다. Sharpa 손으로 이 과제를 원격조작한 시연이 없을 때 20회 중 13회, 시연 10개를 더했을 때 19회 완수했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, domain.computer-vision, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.representation-learning, topic.agentic-robotics, contribution.model, contribution.method, contribution.system, contribution.hardware, contribution.benchmark, artifact.policy, artifact.training-recipe, artifact.evaluation-protocol, family.wam, family.world-model, modelscope.foundation-model, modelscope.generalist-model, goal.generalization, goal.sample-efficiency, goal.control-responsiveness, release.demo-video]
featured_tags: [modelname.gr00t-2, family.wam, transfer.cross-embodiment-transfer, eefmodel.sharpa-wave, transfer.few-shot-adaptation]
conditions:
  - label: "GR00T 2 · Cosmos-Predict2.5-2B with joint future video and action generation"
    source: "Fig. 1, §2 and §4.1, pp. 4–5, 14"
    base_model: modelname.cosmos
    tags: [methodrole.proposed-method, modelname.gr00t-2, lineage.world-model, adapt.module-addition, backbone.dit, backbone.transformer, mechanism.flow-matching, taskgen.video-prediction, objective.velocity-prediction, modality.language, modality.proprioception, execution.action-chunking, execution.closed-loop, trainstage.pretraining, trainstage.co-training, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasource.human-video, datasource.robot-demonstrations, datasource.real-world-data, collectionmethod.teleoperation]
    sensors:
      - [cameraview.multi-view, modality.rgb, use.policy-input, stage.training-and-inference]
  - label: "Frozen Wan 2.1 video VAE and Cosmos-Reason1 instruction features"
    source: "§2, p. 5"
    tags: [methodrole.frozen-tool, family.vlm, family.vision-encoder, modality.language, adapt.frozen-backbone]
  - label: "Human-1M video scaling · physical Dexter trials and operator labels"
    source: "Fig. 10, §C.1.5, pp. 15–16, 61"
    tags: [methodrole.ablation, datasource.human-video, evalenv.real-robot, protocol.closed-loop-rollout, protocol.manual-rating, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, unseen.unseen-instruction]
  - label: "Human-1M scaling · generated future rollouts judged by a VLM"
    source: "Fig. 10, §C.1.5, pp. 15, 61"
    tags: [methodrole.ablation, protocol.offline-evaluation, protocol.automated-scoring, taskgen.video-prediction, mechanism.autoregression, family.vlm, metric.task-score]
  - label: "Dexter-50 · unadapted and rank-32 LoRA on selected transfer tasks"
    source: "Fig. 2, §A.3 and Figs. 24–25, pp. 6, 41–43"
    tags: [methodrole.proposed-method, modelname.gr00t-2, adapt.lora, trainstage.fine-tuning, transfer.few-shot-adaptation, transfer.cross-embodiment-transfer, exposure.zero-shot, exposure.one-shot, exposure.few-shot, unseen.unseen-combination, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.training-time]
  - label: "X-Adapt · instrumented human demonstrations and unrelated play to Tianji with Sharpa Wave"
    source: "§B.1, Figs. 26–28, pp. 42–47 and Fig. 34, p. 64"
    tags: [methodrole.proposed-method, modelname.gr00t-2, transfer.cross-embodiment-transfer, alignment.cross-embodiment, datasource.human-demonstrations, collectionmethod.motion-capture, collectionmethod.teleoperation, trainstage.post-training, learning.imitation-learning, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, action.cartesian-delta, frame.robot-base-frame, action.joint-position, scenario.multi-stage, task.grasping, task.tool-use, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.head-camera, modality.rgb, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, modality.rgb, use.policy-input, stage.training-and-inference]
  - label: "GEAR DexUMI data collection · XHAND1 Pro-U joint torque supervision"
    source: "§B.3, Eqs. 1–3, pp. 50–52 and §§E.4–6, pp. 82–84"
    tags: [methodrole.proposed-method, embodiment.wearable, collectionmethod.instrumented-rig, datasource.human-demonstrations, morphology.five-finger, eef.dexterous-hand, trainstage.post-training, action.joint-torque, action.joint-position, action.cartesian-delta]
    sensors:
      - [site.fingertip, signal.3d-force, granularity.per-finger, modality.touch, origin.measured, use.training-target, stage.training-only]
      - [cameraview.wrist-camera, modality.rgb, use.policy-input, stage.training-and-inference]
  - label: "DexUMI to Tianji with XHAND1 Pro-U · compliant manipulation on three tasks"
    source: "Tab. 5, Fig. 30, pp. 50–52 and §E.5, p. 83"
    tags: [methodrole.proposed-method, modelname.gr00t-2, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, action.joint-position, action.joint-torque, task.handover, task.tool-use, scenario.long-horizon, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "DexUMI to Tianji with Sharpa Wave · retargeted position commands with fixed gains"
    source: "§B.4 and Fig. 31, pp. 52–54"
    tags: [methodrole.proposed-method, modelname.gr00t-2, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, control.admittance-control, action.joint-position, transfer.cross-embodiment-transfer, trainstage.post-training, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
    sensors:
      - [cameraview.wrist-camera, modality.rgb, use.policy-input, stage.training-and-inference]
  - label: "Target-only GR00T 2 pretraining · Sharpa transfer ablation"
    source: "Figs. 27 and 31, pp. 46–47 and 53–54"
    tags: [methodrole.ablation, modelname.gr00t-2, eefmodel.sharpa-wave, trainstage.pretraining, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Gripper UMI to bimanual YAM · assembly, disassembly and per-item sorting"
    source: "§B.2, Tab. 4, pp. 48–49 and Tabs. 15–16, pp. 78–81"
    tags: [methodrole.proposed-method, transfer.cross-embodiment-transfer, armcount.bimanual, eef.parallel-gripper, action.gripper-command, task.assembly, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Human video via a state-based RL expert · simulated evaluation"
    source: "§B.5, Tab. 6, pp. 54–57"
    tags: [methodrole.proposed-method, datasource.simulation-data, collectionmethod.synthetic-generation, trainstage.fine-tuning, eefmodel.sharpa-wave, task.in-hand-rotation, task.handover, task.tool-use, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Human video via simulation · physical transfer to Sharpa hands"
    source: "Tab. 6, pp. 56–57"
    tags: [methodrole.proposed-method, modelname.gr00t-2, transfer.sim-to-real, eefmodel.sharpa-wave, task.handover, task.tool-use, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Post-training on long-horizon YAM and Dexter tasks · full model and Lightning"
    source: "Tab. 1, p. 7 and Figs. 21–23, pp. 38–40"
    tags: [methodrole.proposed-method, modelname.gr00t-2, trainstage.post-training, task.assembly, task.insertion, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, metric.success-rate, metric.task-score, scenario.long-horizon]
  - label: "GR00T 1.7 and π₀.₅ · physical robot comparisons on YAM and Dexter"
    source: "Tabs. 1–3, pp. 7, 40–41, Tab. 5, p. 50 and Fig. 31, p. 54"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, modelname.pi0-5, family.vla, trainstage.post-training, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "GR00T 1.7 and π₀.₅ · human-to-simulation benchmark"
    source: "Tab. 6, p. 56"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, modelname.pi0-5, family.vla, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "GRPO, residual RL and self-imitation · physical insertion"
    source: "Fig. 5, p. 10 and §§F.1 and F.4, pp. 85–88 and 92–93"
    tags: [methodrole.proposed-method, modelname.gr00t-2, learning.online-rl, learning.imitation-learning, collectionmethod.policy-rollouts, task.insertion, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, goal.precision]
  - label: "System 2 with code-as-policy recovery · YAM assemblies and repeated insertions"
    source: "Figs. 6–7, pp. 10–11 and §G.1, pp. 99–103"
    tags: [methodrole.proposed-method, system.code-as-policy, system.hierarchical-policy, agent.tool-use, agent.skill-library, agent.failure-recovery, agent.replanning, agent.self-verification, role.executor, role.verifier, task.assembly, task.insertion, scenario.long-horizon, object.clutter, unseen.unseen-layout, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Visual steering · scene-camera points from a planner on YAM and Dexter"
    source: "Fig. 8, p. 12 and Tabs. 20–23, pp. 105–108"
    tags: [methodrole.proposed-method, role.planner, agent.subgoal-planning, agent.replanning, scenario.short-horizon, scenario.long-horizon, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, metric.latency, metric.success-rate, metric.task-score]
  - label: "Dexter marker generation · contact-derived event labels for visual steering"
    source: "§G.2, pp. 104–105, Tab. 20"
    tags: [methodrole.proposed-method, eefmodel.sharpa-wave, modality.rgb]
    sensors:
      - [site.fingertip, modality.touch, use.training-target, stage.training-only]
  - label: "Lightning and SONIC · onboard G1 whole-body commands and transfer"
    source: "Fig. 9, p. 13, §§H.1–3, pp. 110–113 and Tab. 26, p. 116"
    tags: [methodrole.proposed-method, modelname.gr00t-2, armmodel.unitree-g1, embodiment.humanoid, system.hierarchical-policy, action.gripper-command, action.joint-position, task.mobile-manipulation, task.wiping, task.pick-and-place, control.position-control, transfer.real-to-sim, transfer.sim-to-real, sim.mujoco, datasource.simulation-data, exposure.out-of-distribution, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, metric.latency, metric.policy-frequency]
  - label: "Dexter and YAM model timing · prefetched VAE inputs, compiled inference"
    source: "Fig. 61, Tab. 26, pp. 115–116 and §K.5, p. 134"
    tags: [methodrole.proposed-method, execution.action-chunking, execution.asynchronous-inference, goal.inference-acceleration, metric.latency, goal.compute-efficiency]
  - label: "Noisy-prefix RTC · fixed simulated delays on RoboDojo"
    source: "§I.2, Tab. 27, pp. 116–117 and §J, p. 125"
    tags: [methodrole.proposed-method, execution.action-chunking, execution.receding-horizon, sim.isaac-sim, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/gr00t-2/images/overview.png
    alt:
      en: "Training sources, the joint model, transfer paths and downstream deployments."
      ko: "사람과 로봇 데이터, 공동 예측 모델, 전이 방법과 응용을 연결한 그림."
    caption:
      en: "Read the second row from left to right. The model predicts future views and actions together. The rows below show different ways to train or deploy it."
      ko: "둘째 줄에서 입력을 따라가면 미래 영상과 행동이 함께 나온다. 아래에는 시연을 옮기는 방법과 배포 구성이 구분돼 있다."
    locator: "Fig. 1 · p. 4"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=4
  - image: /paper/p/gr00t-2/images/filter-paper.png
    alt:
      en: "Four tasks on the two Sharpa hands, beginning with paper in a funnel."
      ko: "여과지 세팅부터 소포 던지기까지 두 Sharpa 손으로 수행한 네 과제."
    caption:
      en: "Watch the second hand open the paper in the top row. The four pictured moments summarize a six-stage scoring rule that also includes returning the bottle."
      ko: "맨 위에서 반대쪽 손이 종이를 펴는 순간을 보자. 사진 네 장에 담긴 과제는 물병을 되돌려 놓는 단계까지 여섯 단계로 채점한다."
    locator: "Fig. 26 · p. 45"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=45
  - image: /paper/p/gr00t-2/images/predictions.png
    alt:
      en: "A human sequence and a generated robot sequence for each of four tasks."
      ko: "과제별 사람 시연과 로봇의 초기 영상에서 생성한 장면을 나란히 놓은 그림."
    caption:
      en: "Only the first image in each lower row comes from the real robot. Green borders to its right identify predictions. The human examples above were used in training."
      ko: "각 아래 줄의 첫 장만 실물에서 얻었다. 오른쪽 녹색 테두리는 모델이 이어서 예측한 장면이고 위쪽은 학습에 쓰인 사람 시연이다."
    locator: "Fig. 28 · p. 47"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=47
  - image: /paper/p/gr00t-2/images/dexumi.png
    alt:
      en: "Side view of the linkage, fingertip and palm contact surfaces, and the DexUMI camera mount."
      ko: "DexUMI 관절 연결부, 손끝·손바닥의 접촉면, 손목 카메라 고정부."
    caption:
      en: "The dark pads in the middle and the camera mount at right match the XHAND hardware. The joint geometry determines how a force measurement translates into torque."
      ko: "가운데의 어두운 접촉면과 오른쪽 카메라 고정부는 XHAND에 맞췄다. 같은 힘이라도 관절 배치에 따라 이를 구현할 토크가 달라진다."
    locator: "Fig. 46 · p. 84"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=84
  - image: /paper/p/gr00t-2/images/teleoperation.png
    alt:
      en: "Success and progress for four tasks with human demonstrations and varying numbers of robot demonstrations."
      ko: "사람 시연을 유지하고 로봇 시연 수를 바꿨을 때 네 과제의 성공률과 진행도."
    caption:
      en: "Read down the first column at zero robot demonstrations. The full model reaches 65% success and 89% progress. The conveyor has only the zero condition."
      ko: "왼쪽 첫 열에서 로봇 시연 0개를 보자. 전체 모델은 성공률 65%, 진행도 89%다. 소포 던지기는 시연 0개 조건만 평가했다."
    locator: "Fig. 27 · p. 46"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=46
  - image: /paper/p/gr00t-2/images/transfer.png
    alt:
      en: "Success above progress for transfer of DexUMI demonstrations to the Sharpa hand."
      ko: "DexUMI 시연을 Sharpa로 옮긴 뒤의 성공률과 진행도."
    caption:
      en: "In the third column, compare green with light gray. Changing the pretraining mixture moves slide dabbing from 0% to 60% success using the same position targets."
      ko: "셋째 열에서 연회색과 녹색을 비교하자. 동일한 위치 표적을 두고 사전학습 자료를 바꾸자 슬라이드에 면봉을 대는 과제의 성공률이 0%에서 60%로 올랐다."
    locator: "Fig. 31 · p. 54"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=54
  - image: /paper/p/gr00t-2/images/dexter-50.png
    alt:
      en: "Mean success and distribution across 50 selected tasks at zero, one and five demonstrations."
      ko: "선별한 50개 과제에서 시연 수에 따른 평균 성공률과 과제별 분포."
    caption:
      en: "The rightmost dark bars count tasks with perfect runs. The 37 tasks in the bottom row belong to a suite selected for five-shot success of at least 80%."
      ko: "오른쪽 진한 녹색은 매번 성공한 과제 수다. 맨 아래 37개는 시연 5개로 성공률 80% 이상인 과제를 선별한 뒤 집계했다."
    locator: "Fig. 2 · p. 6"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=6
  - image: /paper/p/gr00t-2/images/agent.png
    alt:
      en: "An agent connects observation, policy calls and code-based recovery to a shared controller."
      ko: "상위 agent가 관측과 WAM 호출, 코드 기반 복구를 로봇 제어에 연결한다."
    caption:
      en: "Follow the loop on the left. The agent can stop a policy call, inspect the scene, run a recovery program and start the policy again."
      ko: "왼쪽 순환 경로를 따라가면 agent가 policy를 멈추고 상태를 확인한 뒤 복구 코드를 실행하고 policy를 다시 부를 수 있다."
    locator: "Fig. 6 · p. 10"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=10
  - image: /paper/p/gr00t-2/images/assembly.png
    alt:
      en: "Three grouped assembly results and two repeated-insertion comparisons on physical robots."
      ko: "실물 조립 세 과제와 연속 삽입 두 과제의 성공률 비교."
    caption:
      en: "On the left, blue to green adds the agent after corrective training. On the right, both conditions use an agent and the insertion policy changes."
      ko: "왼쪽 파란색에서 녹색으로 갈 때 교정 학습을 마친 policy에 agent를 더한다. 오른쪽은 두 조건 모두 agent를 쓰고 삽입 policy를 바꾼다."
    locator: "Fig. 7 · p. 11"
    source: https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=11
---

## At a Glance

- **Problem.** A person can show a robot how to open a paper filter inside a funnel. How should a robot with 22 degrees of freedom in each hand move its joints to make the same fold open?
- **Contribution.** NVIDIA pairs demonstrations of the task by one body with examples of another body moving through the world. GR00T 2 can then perform the task on the second body.
- **Novelty.** A world-action model (WAM) generates future camera views and a sequence of robot commands together. The commands can draw on the future views as they form.
- **Evidence.** With 100 human demonstrations and unrelated robot play, the Sharpa hands finished the filter task in 13 of 20 physical trials. Adding ten teleoperated examples raised that to 19 of 20.
- **Limitation.** Transfer depends on the task and the hand. The robot managed only 2 of 20 slide-dabbing trials with the same human capture method. The policy receives no live touch signal.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### When does a wet filter count as a failure?

A folded paper filter can sit inside a funnel and still be useless. One hand has to hold it while the other opens it against the wall. Then the robot needs a free hand for the water bottle. An image showing a good grasp tells us little about whether that second hand can get in.

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="en" %}

In the December whitepaper, the authors score six events in order. The robot must grasp the filter, place it in the funnel, open and seat it, grasp the bottle, wet the filter and put the bottle back. **A robot that wets the filter and stops has earned five of six stages. If a person returns the bottle, the trial still fails.** This is an example of applying the rubric. Every human intervention counts as a failure. [Fig. 26 and §B.1.4, pp. 45–46](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=45)

The hard part of learning this sequence is that the team has two incomplete records. A person wearing tracking equipment can do the task. A robot called Dexter, with two 7-DoF Tianji arms and two 22-DoF Sharpa Wave hands, has a record of doing other things. Neither recording shows those hands opening this paper. NVIDIA calls learning the missing combination **X-Adapt**. Here is how the two records meet.

### How to turn a human pinch into a Sharpa command

1. **Measure the pinch.** At 60 Hz a head camera and two wrist cameras record the demonstration. Manus gloves provide finger angles. PICO trackers give the poses of the wrists. For each session an annotator marks fingertips in a few images so the team can estimate the offset between each tracker and the anatomical wrist.
2. **Preserve the contact geometry.** Place the human viewpoint at the robot camera and move the demonstration into the robot workspace. The solver anchors a hand frame at the index fingertip. It places the thumb relative to that point, follows the other finger directions and finally solves for the arm. Copying joint angles would move the pinch point because finger lengths and joint layouts differ.
3. **Give both records the same meaning.** Keep the original camera streams and resample to 30 Hz. Each 62-dimensional state contains absolute wrist poses in the robot base frame and hand joint angles. Each 62-dimensional action expresses wrist targets relative to the current state and finger positions as absolute angles. The wrist can advance from its current position while the fingers still aim for a particular opening.
4. **Mix the two sources.** Post-training samples the 100 converted demonstrations and task-agnostic teleoperated robot play in equal proportions. The first source teaches when to spread the paper. The second shows what a Sharpa hand looks like as it moves. A zero in the teleoperation column counts demonstrations of this task on this robot. [§§B.1.1–4, pp. 43–46](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=44) · [Fig. 34, p. 64](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=64)

### What does the action generator see?

GR00T 2 starts with **Cosmos-Predict2.5-2B**, a transformer trained to generate video. Imagine pausing as the robot reaches toward the funnel. A conventional next-action target describes where the hand should go. A future image also describes what should happen to the paper. The same opened cone can appear in a demonstration by a person and in a prediction for a robot.

| Path | Input and computation | What reaches the next stage |
| --- | --- | --- |
| Vision | Up to four views, five 224 × 320 frames per view at 5 fps spanning 0.8 s. The frozen Wan 2.1 video autoencoder compresses time by 4 and each spatial axis by 8. | 280 tokens per latent frame per camera, with a learned view identifier. |
| Instruction | A frozen Cosmos-Reason1 encoder represents the request. | The transformer reads the instruction through cross-attention. |
| Body | Small networks specific to each robot project its current state and the noisy action sequence into the shared token space. | An output head for that robot converts the refined tokens back to commands. |
| Joint prediction | Video tokens exchange information across views and time. Action tokens attend to those views, including the future being generated. | A short sequence of commands, called an action chunk, and latent predictions for each view. |

Training begins with single-view video prediction. The team then adds multiple views and action supervision, and finally increases the share of robot data, particularly YAM gripper demonstrations. The full training mixture includes 402,730 hours selected from Human-1M, 10,184 hours of handheld gripper data and about 23,500 hours of robot teleoperation. The [public Human-1M-100K collection](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K) covers a subset. [§2, p. 5](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=5) · [§§4.1–2, pp. 14–16](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=14)

**Flow matching** teaches the model which direction to move a noisy sample toward a real example. For a training window, the two targets come from the recorded future video latents and the corresponding motion. The model learns a velocity field for each. The action loss applies only where valid supervision exists, including tracked hand poses for human data. A clip with no usable motion label can still teach how the paper changes shape. At inference the model refines the video representation in one or two steps and the actions in two to four steps in the reported configurations.

{% assign future = page.figures[2] %}{% include paper-figure.html figure=future lang="en" %}

Look at the top left of Fig. 28. Starting from a single real image and the instruction, the model predicts robot hands placing the filter at 9.2 s, securing it at 11.6 s and wetting it at 19.8 s. Here the model repeatedly feeds its predictions forward. Those timestamps belong to **one imagined sequence**. A physical success requires a separate rollout with fresh sensor readings. [Fig. 28, p. 47](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=47)

On the robot, the controller schedules the commands while the client can request another chunk with updated camera history and state. With real-time chunking (RTC), commands already committed during the delay form a fixed prefix. The next prediction continues from that prefix. The report gives a 48-command horizon for the timed Dexter configuration. It leaves the exact number executed per request in the filter test unspecified. [§I.1–2, pp. 115–117](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=115) · [§K.5, p. 134](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=134)

This is where the direction of attention matters. [π₁ can skip future video at execution](/paper/p/pi1/) because its action queries cannot read those future tokens. In GR00T 2, the action computation uses the predicted latents. The final decoder that turns them into viewable pixels can stay off. The two designs give different answers to which part of video generation must run on the robot. [Fig. 61, p. 115](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=115)

### Where fingertip force goes

The glove used in the filter example tracks the human hand. A second device, **GEAR DexUMI**, physically reproduces the joints of a 16-DoF XHAND1 Pro-U. Each fingertip carries two pads measuring three axes of force. Across five fingers that gives 30 channels per hand. The team also matches contact surfaces and wrist-camera placement. During training it perturbs the appearance of the green exoskeleton so the policy has less reason to depend on its color. [§§E.4–6, pp. 82–84](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=83)

{% assign device = page.figures[3] %}{% include paper-figure.html figure=device lang="en" %}

For **XHAND**, the team smooths the recorded forces and applies a 0.1 N cutoff. The transpose of each fingertip Jacobian converts the measured force into torques at the joints. Summing and mapping to the actuators gives **τ = Bᵀ Σᵢ Jᵢ(q)ᵀ fᵢ**. This supplies a label for how much torque the policy should predict alongside position.

As torque magnitude rises from 0.1 to 0.4 N·m, the controller scales stiffness down from the nominal gain to 30% of it. It shifts the commanded position by predicted torque divided by effective stiffness, limited to ±1 rad. Think of pushing against a lid. A virtual target just beyond the contact lets a compliant joint sustain the push while yielding to a small error in the lid's position. The XHAND recipe uses 40-step chunks at stride two on 45 fps data. [Eqs. 1–3, p. 52](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=52) · [§E.5, p. 83](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=83)

For **Sharpa**, that same torque label would refer to the wrong joints. The team recovers fingertip locations from XHAND angles and solves again for the Sharpa hand. It reprojects the wrist view across a roughly 31° difference using a plane at pinch depth. Without this correction the hand consistently misses the object. The Sharpa hand tracks retargeted positions in admittance mode with fixed gains. Neither deployment feeds live touch into the WAM. [§B.4, pp. 52–54](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=53) · [§5, p. 27](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=27)

## Evidence

### What was missing at zero teleoperation?

Start with the four tasks demonstrated by a person wearing the tracking gloves. The first three columns below count **additional teleoperated demonstrations**. Each entry is the number of complete physical trials out of 20 on Tianji with Sharpa hands. Human demonstrations and robot play remain in the training set. The last column changes the pretraining data while keeping the same GR00T 2 architecture and post-training procedure. [Fig. 27, p. 46](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=46)

| Human demonstration → Sharpa | 0 | 1 | 10 | Sharpa-only pretraining, 0 |
| --- | ---: | ---: | ---: | ---: |
| Seat and wet filter paper | 13 | 16 | 19 | 0 |
| Dispense with a dropper | 6 | 5 | 14 | 0 |
| Dab a slide with a swab | 2 | 10 | 10 | 0 |
| Toss a moving package | 10 | — | — | 4 |

{% assign human = page.figures[4] %}{% include paper-figure.html figure=human lang="en" %}

The filter task gained **30 percentage points** from ten robot examples. The dropper got one fewer success with one example, and the swab saw no further gain between one and ten. The team could not demonstrate the fast throw by teleoperation. Removing the human demonstrations left zero successes on all four tasks. This is evidence that the person supplied essential task information. The 89% mean progress on the filter task at zero teleoperation also shows how partial credit can coexist with seven failed attempts.

Now change the source to **100 DexUMI demonstrations per task**. Keep the 1:1 robot play mixture, the retargeted position commands, the training steps and the evaluation fixed. Compare two GR00T 2 checkpoints pretrained with the same budget. One saw only Tianji with Sharpa hands. The other saw a mixture of humans, handheld grippers and robots. Neither checkpoint had seen DexUMI during pretraining.

{% assign transfer = page.figures[5] %}{% include paper-figure.html figure=transfer lang="en" %}

On slide dabbing, the model pretrained only on Sharpa sometimes picked up the swab and never got further. The mixed checkpoint completed **12 of 20** trials, a gain of 60 percentage points. Mean progress rose from 6% to 75%. Both policies used the same position targets and neither received fingertip force labels. The comparison supports the value of the pretraining mixture as a whole. It leaves the contributions of data volume, other robots and human experience entangled. Comparing with GR00T 1.7 also changes the backbone and initialization. [Fig. 31, pp. 53–54](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=54) · [§B.1.5, p. 47](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=47)

With two 7-DoF Tianji arms and matching XHAND hands, GR00T 2 learned from DexUMI demonstrations alone, without robot play. It completed the banana-yogurt, granola and match-lighting sequences in 60%, 80% and 75% of trials. GR00T 1.7 and π₀.₅ scored zero on all three. Table 5 gives fractions without explicit trial counts or a matched condition that switches off force supervision. The tasks also change between hands. [Table 5, p. 50](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=50)

### What five demonstrations bought

**Dexter-50** asks a different question. These tasks appeared in human video or YAM gripper data, but had no demonstrations on Dexter in pretraining. Zero-shot here runs the pretrained model directly. For one or five examples the authors fit a separate rank-32 LoRA adapter for each task on every transformer linear layer. They freeze the original weights, including the state and action heads. They draw from 100 windows per demonstration in proportion to the frozen model's loss, giving difficult moments more updates. Training takes about 30 minutes on one RTX 5090. The adapter is then merged. [§A.3, pp. 41–43](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=41)

{% assign selected = page.figures[6] %}{% include paper-figure.html figure=selected lang="en" %}

Average success rose from **40% to 71% to 95%**, a 55-point gain from zero to five examples. At zero, 40 of 50 tasks succeeded at least once. At five, 37 succeeded every time. The authors selected tasks that already reached **at least 80% with five demonstrations**. The result describes how quickly those selected skills emerged. It cannot forecast the chance that five demonstrations will suffice on the next arbitrary task. Figures 2 and 24 leave the precise per-task trial count unstated. In a separate experiment, a blinded test on 71 tasks, three trials each, gives 49.8% zero-shot success for GR00T 2, 36.6% for Lightning, 18.3% for GR00T 1.7 and 26.3% for π₀.₅. [Fig. 2, p. 6](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=6) · [Table 3, p. 41](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=41)

The authors also vary the amount of human video during pretraining. Across 72 tasks with three physical trials per task, the four data shares of 0%, 1%, 10% and 100% yield **18%, 27%, 28% and 41%** success. In generated videos the corresponding scores are 30%, 33%, 38% and 51%. Here 100% means 84,400 filtered hours of multi-view data in this study. The zero condition also skips a shared pretraining stage, and the larger shares receive more steps at equal epochs. The experiment measures the benefit of that training recipe. It cannot price an hour of video against an hour of teleoperation. [Fig. 10, p. 15](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=15) · [§C.1.5, p. 61](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=61)

### What moves from simulation to hardware?

Starting with one stereo human recording per task, the team reconstructs the objects, hand motion and contacts. A state-based reinforcement learning (RL) expert practices in simulation. Its randomized rollouts supply 1,500 training episodes per task. At deployment GR00T 2 uses RGB, state and the instruction with RTC at 20 Hz. The zero here means **zero additional real-robot training for this transfer**. [§B.5 and Table 6, pp. 54–57](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=56)

| Evaluation | Drive nail flush | Pass and tilt flask | Sweep into dustpan |
| --- | ---: | ---: | ---: |
| Simulation · GR00T 2 | 20/20 | 13/20 | 19/20 |
| Simulation · π₀.₅ | 9/20 | 16/20 | 17/20 |
| Physical Sharpa · GR00T 2 | 9/10 | 2/10 | 8/10 |
| Physical Sharpa · π₀.₅ | 0/10 | 0/10 | 0/10 |
| Physical Sharpa · GR00T 1.7 | 0/10 | 0/10 | 0/10 |

The flask reverses the order of the first two models. A hand must receive the object, keep contact and tilt it without dropping it. The authors point to sensitivity to observation and inference delay. The comparison also changes the execution schedule. π₀.₅ executes eight commands before a synchronous query. A latency-matched comparison would help isolate that explanation. [Deployment and failures, pp. 56–57](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=57)

The gripper results have a different denominator. With 41–75 handheld demonstrations per task, a physical YAM finishes dump-truck assembly in 6/10 trials and NIST board disassembly in 5/10. The conveyor score of 86% counts **43 of 50 individual items**. Giving UMI a separate action head changes those results to 1/10, 6/10 and 32/50. It also changes how positions and widths are represented. On the board, the separate head preserves a distinctive nut-removal motion more often. [Table 4, p. 49](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=49) · [Table 16, p. 80](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=80)

### What made 292 assemblies succeed?

The next experiments change the training or the system surrounding the policy. First consider a single charger insertion. With 50 trials per condition, supervised fine-tuning (SFT) yielded 40% success. A residual controller over a frozen policy reached 70%. Updating GR00T 2 through group relative policy optimization (GRPO) reached 94%. Self-imitation reached 96%. It starts from the same SFT weights as GRPO and uses only successful trajectories from the GRPO runs. Success selects the examples. The original video and action losses, each with its own weight, train the new policy. [Eq. 16, p. 87](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=87) · [Fig. 5, p. 10](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=10) · [§F.4, p. 93](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=93)

The exploration noise affects action denoising while video prediction remains deterministic. Each attempt is compared with other attempts from the same reset layout. After the first visit the baseline includes two virtual results at the historical mean. For example, if all four attempts fail in a layout previously solved half the time, the baseline is (2 × 0.5 + 0) / (2 + 3) = 0.2. Every failure then gets an advantage of −0.2, retaining a learning signal even though the group tied. This calculation illustrates [Eq. 12, p. 86](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=86).

{% assign system = page.figures[7] %}{% include paper-figure.html figure=system lang="en" %}

For assembly, a person dumps the parts onto a table. A reasoning agent watches GR00T 2 work, checks for a dropped part or stalled movement, calls a small code-as-policy recovery program and returns control. A person stepping in ends the autonomous attempt. The blue bars below already include DAgger, which adds corrections collected during policy execution. [Dex-DAgger's active glove](/paper/p/2612.10550/) explores a separate way of providing such corrections on Sharpa hands. The YAM comparison here tests what an agent adds after training.

{% assign runs = page.figures[8] %}{% include paper-figure.html figure=runs lang="en" %}

| Physical YAM, 100 trials per condition | SFT | SFT + DAgger | Add agent | Agent gain |
| --- | ---: | ---: | ---: | ---: |
| Toy plane | 69 | 84 | 98 | +14 points |
| Toy tractor | 51 | 71 | 97 | +26 points |
| Hot Wheels car | 23 | 78 | 97 | +19 points |

That gives 292 successes across 300 trials with the agent. Three of the eight failures involved a screw left partly driven. Both the agent and the policy accepted it. A separate five-cable task offers a stronger check. The agent verifies an Ethernet link and the assigned port. A stall or a 60-second timeout can trigger withdrawal and another attempt, up to three per port. With the agent present in both conditions, changing from SFT to an RL-trained insertion policy raises full completion from 12/20 to 19/20. The comparison on the right of Fig. 7 therefore measures a different intervention. [§G.1, pp. 101–103](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=102)

### How long does a better decision take?

With **visual steering**, a planner marks the grasp and release points in the scene camera, using color to choose the arm. During training, gripper opening on YAM and recorded fingertip contact forces on Dexter identify those events. The team trains a point-conditioned checkpoint for 20,000 steps and a language-only control on the same data and schedule. In this steering experiment, each call predicts 48 commands at 30 Hz and the robot executes the first 30. This is another use of contact to build training labels. At execution the planner checks the scene again after a step. [§G.2 and Table 20, pp. 104–105](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=104)

On trash sorting, the bare policy, an agent giving language guidance and an agent adding marks finished **0, 0 and 17 of 20** episodes on YAM. On Dexter they finished **0, 1 and 9 of 20**. A marked YAM episode lasted a median 186 seconds, with a median agent turn of 7.5 seconds and 38% of episode time spent waiting. YAM stations and operators differed across conditions. [Tables 21–23, pp. 106–108](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=107)

The time to predict a chunk is only one component of the wait. On an RTX 5090, median prediction time for Dexter fell from 449.20 to 152.78 ms with compilation and prefetched video features. This excludes work completed before the request and time to apply the command. **Lightning** cuts the spatial latent grid to a quarter using the Wan 2.2 encoder. On Unitree G1 it predicts 1.6 seconds of motion about once a second, taking 123.97 ms on Jetson Thor. SONIC turns motion tokens into joint targets at 50 Hz and the joint controller tracks them at 1 kHz. [Fig. 9, p. 13](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=13) · [Table 26, p. 116](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=116)

The tradeoff is task-dependent. After post-training, mean success for the full model and Lightning was 71.7% and 65.0% over six YAM tasks, and 68.6% and 34.3% over seven dexterous tasks. The truck row used easier starts for the two new models. On the original starts GR00T 2 finished 7/20 trucks despite scoring 94/100 progress. These arranged benchmarks and the randomly dumped assemblies above have different starting conditions. [Table 1 and its footnote, p. 7](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=7)

## Further Analysis

The part of X-Adapt I would reuse is the decision to preserve the location of the pinch before deciding what the new hand should predict.

**Limitation (authors).** Which touch signals to feed back, and at what rate, remains open. [§5, p. 27](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=27)

**Limitation (my reading).** The XHAND and Sharpa experiments change hands, targets and tasks together, so they cannot tell us how much of a missed handover a fresh force reading could prevent. [Tables 5–6, pp. 50–56](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=50)

**Proposed check.** On one hand and one flask task, hold demonstrations, torque supervision and latency fixed, then compare no touch, synchronized touch and time-shifted touch on drops after first contact and completed transfers.

### Related Papers

- [How HanToken compresses finger trajectories for two hands](/paper/p/2612.12561/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람이 깔때기 안에 여과지를 펼쳐 보일 수는 있다. 그 영상만으로는 자유도가 22개인 로봇 손의 각 관절을 어떻게 움직여야 할지 알기 어렵다.
- **기여.** NVIDIA는 사람이 과제를 시연한 기록과 로봇이 다른 일을 하며 쌓은 경험을 결합한다. GR00T 2는 로봇으로 직접 시연해 보지 않은 과제도 수행할 수 있다.
- **핵심 설계.** World-action model(WAM)이 각 카메라에 앞으로 보일 장면과 로봇이 실행할 명령을 함께 생성한다. 동작을 정하는 과정에서 생성 중인 미래 장면을 읽을 수 있다.
- **검증.** 사람 시연 100개와 다른 과제의 로봇 동작 기록으로 학습한 Sharpa 손은 실물 여과지 과제를 20회 중 13회 완수했다. 같은 과제를 로봇으로 원격조작한 시연 10개를 더하면 19회로 늘었다.
- **한계.** 어떤 동작을 어떤 손으로 옮기느냐에 따라 결과가 달라진다. 같은 사람 시연 수집 방식으로 젖은 면봉을 슬라이드에 대는 과제는 20회 중 2회 성공했다. 실행 중 policy가 직접 읽는 촉각 신호는 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 여과지를 적시고도 실패할 수 있는 이유

접힌 여과지를 깔때기에 넣어도 종이가 그대로 접혀 있으면 물을 거를 수 없다. 한 손으로 종이를 잡고 다른 손을 안쪽으로 넣어 벽에 밀착시켜야 한다. 이어서 물병을 잡을 손도 비워야 한다. 첫 손이 종이를 잘 집은 사진만 봐서는 다른 손이 들어갈 자리가 남았는지 알기 어렵다.

{% assign tasks = page.figures[1] %}{% include paper-figure.html figure=tasks lang="ko" %}

12월판 백서에서 저자들은 여섯 단계를 순서대로 채점한다. 여과지를 잡고, 깔때기에 넣고, 안쪽에 펼쳐 밀착시킨다. 물병을 잡고, 종이를 적시고, 병을 원래 자리에 놓는다. **종이를 적신 뒤 멈추면 여섯 단계 중 다섯 단계를 마친 셈이다. 사람이 대신 병을 돌려놓으면 그 시도는 실패로 기록한다.** 채점 기준을 적용해 본 예다. 어느 단계든 사람의 개입이 필요하면 완수로 인정하지 않는다. [Fig. 26과 §B.1.4, 45–46쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=45)

이 과제를 가르칠 때 연구진에게는 서로 다른 기록 두 가지가 있었다. 동작을 추적하는 장비를 착용한 사람은 여과지를 다룰 줄 안다. Dexter는 7자유도 Tianji 팔 두 개와 22자유도 Sharpa Wave 손 두 개로 다른 일을 해 본 로봇이다. 두 기록 어디에도 이 손이 여과지를 펼치는 장면은 없다. NVIDIA는 이처럼 학습 데이터에 빠진 과제와 몸의 조합을 익히는 방법을 **X-Adapt**라고 부른다.

### 사람이 종이를 집은 위치를 Sharpa 명령으로 옮기기

1. **어디를 어떻게 집었는지 잰다.** 머리와 양 손목 카메라가 시연을 60 Hz로 기록한다. Manus 장갑은 손가락 관절각, PICO tracker는 손목의 위치와 방향을 준다. 매 수집 세션마다 몇 장의 영상에서 사람이 손끝을 표시한다. 장비가 부착된 위치와 실제 손목 사이의 차이를 추정하는 데 쓴다.
2. **두 손가락이 만나는 모양을 보존한다.** 사람의 시점을 로봇 카메라 위치에 맞추고 시연을 로봇의 작업 공간으로 옮긴다. 검지 끝에 좌표계의 기준을 두고 그 점에 대해 엄지 끝을 배치한다. 나머지 손가락의 방향을 맞춘 뒤 마지막에 팔의 역기구학을 푼다. 관절각을 그대로 복사하면 손가락 길이와 관절 배치가 달라 종이를 집을 자리가 어긋난다.
3. **두 기록의 숫자가 같은 뜻을 갖게 한다.** 원래 영상을 유지하고 30 Hz로 다시 샘플링한다. 62차원 state에는 로봇 base 기준 양 손목의 절대 자세와 손가락 관절각을 넣는다. 62차원 action에서 손목의 목표 자세는 현재 상태에 대해 상대값으로, 손가락은 절대 관절각으로 쓴다. 손목을 여기서 조금 더 앞으로 내밀면서도 손가락은 정해진 폭만큼 벌릴 수 있다.
4. **두 출처에서 같은 비율로 뽑아 학습한다.** 변환한 사람 시연 100개와 목표 과제를 포함하지 않는 로봇 원격조작 기록인 play data를 1대1로 뽑아 post-training한다. 전자는 종이를 펼칠 시점을 알려 주고 후자는 Sharpa가 움직일 때 영상이 어떻게 변하는지 보여 준다. 원격조작 횟수에 적힌 0은 이 로봇으로 이 과제를 시연한 횟수다. [§§B.1.1–4, 43–46쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=44) · [Fig. 34, 64쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=64)

### 동작을 정할 때 아직 일어나지 않은 장면을 어떻게 읽을까

GR00T 2는 영상 생성을 배운 transformer인 **Cosmos-Predict2.5-2B**에서 출발한다. 로봇이 깔때기로 손을 내미는 순간을 생각해 보자. 다음 action의 정답에는 손을 어디로 움직여야 하는지가 들어 있다. 미래 영상에는 손을 움직인 결과로 종이가 어떻게 변해야 하는지도 담긴다. 사람 시연과 로봇의 예측 영상에서 손 모양이 달라도 종이는 같은 원뿔 모양으로 펼쳐질 수 있다.

| 경로 | 입력과 처리 | 다음 단계에 전달하는 값 |
| --- | --- | --- |
| 시각 | 최대 네 시점에서 최근 0.8초를 담은 224 × 320 영상 다섯 장씩을 5 fps로 입력한다. 동결한 Wan 2.1 영상 autoencoder가 시간축을 4배, 가로와 세로를 각각 8배 압축한다. | 카메라별 latent 한 프레임에 token 280개와 시점을 식별하도록 학습한 embedding이 붙는다. |
| 지시 | 가중치를 고정한 Cosmos-Reason1이 지시를 인코딩한다. | Transformer가 cross-attention으로 지시를 읽는다. |
| 로봇 | 로봇마다 작은 신경망을 두어 현재 상태와 잡음이 섞인 연속 명령을 공통 token 공간으로 보낸다. | 로봇별 출력층이 갱신된 token을 해당 기체의 명령으로 되돌린다. |
| 공동 예측 | 영상 token은 시간과 카메라를 넘나들며 정보를 나눈다. Action token은 생성 중인 미래까지 포함해 영상 전체를 본다. | 연속된 짧은 명령 묶음인 action chunk와 카메라별 미래 영상의 압축 표현이 나온다. |

먼저 한 시점에서 미래 영상을 예측한다. 다음에는 여러 시점과 행동 정답을 더한다. 마지막으로 YAM 그리퍼 시연을 중심으로 로봇 데이터의 비중을 높인다. 전체 모델이 사용한 자료는 Human-1M에서 선별한 402,730시간, 휴대형 그리퍼로 수집한 10,184시간, 로봇을 원격조작한 약 23,500시간이다. [공개된 Human-1M-100K](https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K)는 이 가운데 사람 영상의 일부다. [§2, 5쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=5) · [§§4.1–2, 14–16쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=14)

**Flow matching**은 노이즈에서 실제 표본에 가까워지려면 어느 방향으로 움직여야 하는지 가르친다. 시연의 한 구간에서 미래 영상의 압축 표현과 그때의 동작을 각각 정답으로 삼아 두 경로의 속도장을 학습한다. Action loss는 유효한 감독 신호가 있을 때만 적용한다. 사람의 경우 추적한 손 자세도 그 신호가 된다. 손을 제대로 추적하지 못한 구간에서도 종이가 펼쳐지는 모습은 학습할 수 있다. 저자들의 배포 설정에서는 영상을 1~2회, 행동을 2~4회에 걸쳐 조금씩 갱신하며 잡음을 제거한다.

{% assign future = page.figures[2] %}{% include paper-figure.html figure=future lang="ko" %}

Fig. 28 왼쪽 위를 보자. 첫 실물 사진 한 장과 지시를 주자 모델은 9.2초에 로봇 손이 여과지를 넣고, 11.6초에 안착시키고, 19.8초에 적시는 모습을 예측했다. 여기서는 예측한 영상을 다시 입력으로 삼아 다음 영상을 생성한다. 세 시각은 모두 **모델이 그려 낸 한 번의 시나리오**에 속한다. 실제 성공은 새 센서 관측을 받아 움직인 별도 실험에서 채점한다. [Fig. 28, 47쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=47)

로봇에서는 제어기가 명령을 순차 실행하는 동안 클라이언트가 갱신된 카메라 이력과 상태로 다음 chunk를 요청할 수 있다. Real-time chunking(RTC)을 쓰면 추론 지연 중에 이미 실행하기로 한 명령을 앞부분에 고정한다. 새 예측은 그 동작 뒤로 자연스럽게 이어져야 한다. 속도를 측정한 Dexter 설정은 명령 48개를 미리 예측한다. 여과지 실험에서 한 번에 몇 개를 실제 실행하고 다시 관측했는지는 따로 명시하지 않았다. [§§I.1–2, 115–117쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=115) · [§K.5, 134쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=134)

여기서 attention의 방향이 중요해진다. [π₁이 실행 중 미래 영상 생성을 건너뛸 수 있는 이유](/paper/p/pi1/)는 action query가 그 token을 읽는 경로를 막았기 때문이다. GR00T 2는 미래 영상의 latent를 동작 계산에 쓴다. 그 결과를 사람이 보는 픽셀로 풀어 주는 마지막 decoder는 꺼 둘 수 있다. 영상 생성의 어느 단계까지 실제 로봇에서 실행해야 하는지 두 설계가 갈리는 지점이다. [Fig. 61, 115쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=115)

### 손끝 힘은 어디로 들어가나

앞서 여과지 시연에 쓴 장갑은 사람의 손동작을 추적했다. 또 다른 장치인 **GEAR DexUMI**는 16자유도 XHAND1 Pro-U의 관절 구조를 외골격으로 재현한다. 각 손끝에는 세 방향의 힘을 재는 패드가 두 개씩 있다. 손가락 다섯 개를 합하면 한 손에 30채널이다. 물체와 닿는 면과 손목 카메라의 위치도 로봇 손에 맞춘다. 학습 중에는 녹색 외골격 부분의 색과 밝기를 바꿔 모델이 그 외관에 의존하기 어렵게 한다. [§§E.4–6, 82–84쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=83)

{% assign device = page.figures[3] %}{% include paper-figure.html figure=device lang="ko" %}

**XHAND**에서는 기록한 힘을 이동평균으로 평활화하고 0.1 N을 기준으로 작은 값을 걸러 낸다. 각 손끝의 Jacobian을 전치해 힘을 관절 토크로 바꾼다. 손가락별 기여를 더해 실제 구동축으로 옮기면 **τ = Bᵀ Σᵢ Jᵢ(q)ᵀ fᵢ**가 된다. 이 값이 policy가 위치와 함께 예측할 토크의 학습 표적이다.

토크 크기가 0.1에서 0.4 N·m로 커지면 제어기는 강성을 기본값의 30%까지 낮춘다. 목표 위치에 예측 토크를 유효 강성으로 나눈 값을 더하되 변화량은 ±1 rad 이내로 제한한다. 뚜껑을 누르는 상황을 떠올려 보자. 손끝이 닿은 곳보다 조금 안쪽에 가상의 목표를 두면 관절이 유연하게 움직여 뚜껑 위치의 작은 오차를 흡수하면서도 누르는 힘을 유지할 수 있다. XHAND 설정은 45 fps 자료에서 두 프레임 간격으로 40 step을 예측한다. [식 1–3, 52쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=52) · [§E.5, 83쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=83)

**Sharpa**로 옮기면 같은 토크 값이 엉뚱한 관절을 가리킨다. 연구진은 XHAND의 관절각으로 손끝 위치를 복원한 뒤 Sharpa의 관절각을 새로 구했다. 약 31° 차이 나는 손목 시점도 두 손가락이 만나는 깊이에 평면을 놓고 다시 투영했다. 이 보정을 빼자 손이 일정한 방향으로 계속 빗나갔다. Sharpa는 고정 gain의 admittance mode에서 변환한 위치 표적을 따라간다. 두 손 모두 실행 중 WAM에 실시간 촉각을 입력하지 않는다. [§B.4, 52–54쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=53) · [§5, 27쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=27)

## 검증 결과

### 시연 횟수에 적힌 0이 가리키는 것

먼저 사람이 동작 추적 장갑을 끼고 시연한 네 과제다. 과제 이름 옆의 세 열은 **추가한 원격조작 시연 수**로 구분한다. 칸에 적힌 수는 Tianji와 Sharpa 손으로 각각 20회 시도한 결과 중 끝까지 마친 횟수다. 사람 시연과 robot play는 유지한다. 마지막 열에서는 GR00T 2의 구조와 post-training 절차를 고정하고 사전학습 데이터만 바꿨다. [Fig. 27, 46쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=46)

| 사람 시연 → Sharpa | 0개 | 1개 | 10개 | Sharpa 전용 사전학습, 0개 |
| --- | ---: | ---: | ---: | ---: |
| 여과지를 펼쳐 적시기 | 13 | 16 | 19 | 0 |
| 피펫으로 액체 옮기기 | 6 | 5 | 14 | 0 |
| 슬라이드에 면봉 대기 | 2 | 10 | 10 | 0 |
| 움직이는 소포 던지기 | 10 | — | — | 4 |

{% assign human = page.figures[4] %}{% include paper-figure.html figure=human lang="ko" %}

원격조작 시연 10개를 더하자 여과지 과제의 성공률이 **30%p** 올랐다. 피펫은 시연 1개를 더했을 때 한 번 덜 성공했고, 면봉은 1개에서 10개로 늘려도 완수 횟수가 같았다. 빠르게 소포를 던지는 동작은 원격조작으로 시연할 수 없었다. 사람 시연 자체를 빼면 네 과제 모두 한 번도 성공하지 못했다. 사람이 과제에 필수적인 정보를 줬다는 근거다. 여과지의 원격조작 0개 조건에서 평균 진행도는 89%였지만, 끝까지 가지 못한 시도가 일곱 번이나 된다.

이번에는 외골격으로 모은 **과제당 DexUMI 기록 100개**를 쓴다. Robot play와 1대1로 섞는 비율, 변환한 관절 위치 표적, 학습 step 수와 평가 절차를 고정한다. 같은 예산으로 사전학습한 두 GR00T 2 checkpoint 중 하나는 Tianji와 Sharpa만 봤다. 다른 하나는 사람과 휴대형 그리퍼, 여러 로봇의 데이터를 함께 봤다. 두 모델 모두 사전학습 단계에서는 DexUMI를 본 적이 없다.

{% assign transfer = page.figures[5] %}{% include paper-figure.html figure=transfer lang="ko" %}

슬라이드에 면봉을 대는 과제에서 Sharpa 전용 모델은 면봉을 집는 데는 가끔 성공해도 다음 단계로 가지 못했다. 여러 데이터를 섞어 학습한 모델은 **20회 중 12회** 완수해 성공률이 60%p 올랐다. 평균 진행도도 6%에서 75%로 뛰었다. 두 policy 모두 같은 위치 표적을 썼고 손끝 힘을 학습 표적으로 받지 않았다. 이 비교는 사전학습 자료를 다양하게 구성한 효과를 전체로 보여 준다. 데이터의 규모, 다른 로봇의 경험, 사람 시연이 각각 얼마나 기여했는지는 분리하기 어렵다. GR00T 1.7과 비교할 때는 backbone과 초기화도 달라진다. [Fig. 31, 53–54쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=54) · [§B.1.5, 47쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=47)

7자유도 Tianji 팔 두 개에 외골격과 관절 구조가 맞는 XHAND를 단 실험에서는 robot play를 빼고 DexUMI 시연만으로 학습했다. 이때 바나나 요거트 준비, 그래놀라 뜨기, 성냥으로 불붙이기를 각각 60%, 80%, 75% 완수했다. GR00T 1.7과 π₀.₅는 세 과제에서 모두 0%였다. Table 5에는 비율만 있고 명시적인 시행 수나 힘 감독만 제거한 대조군이 없다. 손을 바꾸면서 과제도 달라졌다. [Table 5, 50쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=50)

### 시연 다섯 개로 어디까지 배웠나

**Dexter-50**은 평가 질문이 다르다. 사람 영상이나 YAM 그리퍼 기록에는 있되 Dexter의 사전학습 데이터에는 없는 과제를 모았다. 여기서 zero-shot은 사전학습한 모델을 그대로 실행한다. 시연 1개 또는 5개를 줄 때는 과제별로 transformer의 모든 linear layer에 rank-32 LoRA를 붙인다. 상태·행동 head를 포함한 원래 가중치는 고정한다. 시연 하나에서 학습 구간 100개를 잡고 동결 모델의 loss에 비례해 뽑는다. 집기나 삽입처럼 어려운 순간에 더 자주 업데이트하는 방식이다. RTX 5090 한 대에서 약 30분 학습한 뒤 adapter를 원래 가중치에 합친다. [§A.3, 41–43쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=41)

{% assign selected = page.figures[6] %}{% include paper-figure.html figure=selected lang="ko" %}

평균 성공률은 **40% → 71% → 95%**로 0개에서 5개까지 55%p 올랐다. 0개일 때 50개 중 40개 과제는 한 번 이상 성공했고, 5개일 때 37개 과제는 매번 성공했다. 연구진은 **시연 5개로 성공률 80% 이상을 낸 과제**를 선별했다. 이 결과는 선별된 기술이 얼마나 빨리 나타났는지를 보여 준다. 다음에 임의로 고른 과제도 시연 다섯 번이면 충분할 확률은 여기서 추정할 수 없다. Figs. 2와 24에는 과제당 정확한 시행 수가 없다. 별도의 블라인드 평가에서 71개 과제를 세 번씩 시도한 zero-shot 성공률은 GR00T 2 49.8%, Lightning 36.6%, GR00T 1.7 18.3%, π₀.₅ 26.3%였다. [Fig. 2, 6쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=6) · [Table 3, 41쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=41)

또 다른 실험은 사전학습에서 사람 영상의 양을 바꿨다. 72개 과제를 각 세 번씩 실물로 수행했다. 사람 영상의 0%, 1%, 10%, 100%를 사용했을 때 성공률은 **18%, 27%, 28%, 41%**였다. 생성한 영상에서의 성공률은 순서대로 30%, 33%, 38%, 51%다. 여기서 100%는 이 실험을 위해 선별한 다중 시점 영상 84,400시간이다. 0% 조건만 공통 사전학습 단계를 건너뛰었고, epoch 수를 맞췄으므로 데이터가 많을수록 학습 step도 늘었다. 이 학습 절차의 효과는 확인할 수 있지만 사람 영상 한 시간이 원격조작 몇 시간을 대체할지는 계산할 수 없다. [Fig. 10, 15쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=15) · [§C.1.5, 61쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=61)

### 시뮬레이션의 성과가 실물에서도 유지될까

과제당 사람의 stereo 영상 한 개로 물체, 손동작, 접촉을 복원한다. 시뮬레이션에서 상태를 직접 보는 강화학습(RL) expert가 연습한다. 그 동작에 다양한 변화를 줘 과제당 학습 episode 1,500개를 만든다. 배포한 GR00T 2는 RGB, 로봇 상태, 지시를 받고 20 Hz에서 RTC를 쓴다. 여기서 zero-shot은 **해당 과제의 실물 로봇 데이터로 추가 학습한 횟수가 0**이라는 뜻이다. [§B.5와 Table 6, 54–57쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=56)

| 평가 조건 | 못 머리까지 박기 | 플라스크 건네고 기울이기 | 쓰레받기에 쓸어 넣기 |
| --- | ---: | ---: | ---: |
| 시뮬레이션 · GR00T 2 | 20/20 | 13/20 | 19/20 |
| 시뮬레이션 · π₀.₅ | 9/20 | 16/20 | 17/20 |
| 실물 Sharpa · GR00T 2 | 9/10 | 2/10 | 8/10 |
| 실물 Sharpa · π₀.₅ | 0/10 | 0/10 | 0/10 |
| 실물 Sharpa · GR00T 1.7 | 0/10 | 0/10 | 0/10 |

플라스크에서는 위 두 모델의 순위가 뒤집힌다. 물체를 다른 손으로 넘기고 접촉을 유지하면서 떨어뜨리지 않고 기울여야 한다. 저자들은 관측과 추론의 지연에 민감한 동작이라고 짚었다. 두 모델의 실행 주기도 다르다. π₀.₅는 명령 여덟 개를 실행한 뒤 동기 방식으로 다음 예측을 요청한다. 지연을 맞춘 비교가 있으면 저자의 설명을 더 직접적으로 검증할 수 있다. [배포 설정과 실패 분석, 56–57쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=57)

그리퍼 실험에서는 분모를 확인해야 한다. 휴대형 그리퍼 시연을 과제당 41~75개 주면 실물 YAM은 덤프트럭 조립 6/10회, NIST 보드 분해 5/10회를 완수한다. 컨베이어 분류 86%는 **물체 50개 중 43개**를 맞게 분류했다는 뜻이다. UMI에 별도 action head를 주면 각각 1/10, 6/10, 32/50이 된다. 이때 위치와 그리퍼 폭의 표현도 달라진다. 보드에서는 시연자가 손목을 돌리지 않고 너트를 빼내는 독특한 동작을 별도 head가 더 자주 재현했다. [Table 4, 49쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=49) · [Table 16, 80쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=80)

### 조립 300회 중 292회를 성공시킨 변화

이번에는 정책의 학습법이나 이를 둘러싼 시스템을 바꾼다. 먼저 충전기 하나를 꽂는 과제를 보자. 조건당 50회에서 지도 미세조정(SFT) 성공률은 40%였다. 동결한 정책 위에 보정용 제어기를 학습하면 70%, group relative policy optimization(GRPO)으로 GR00T 2를 직접 갱신하면 94%, 성공 궤적만 모아 배우는 self-imitation은 96%였다. 이때 GRPO가 출발했던 SFT 가중치로 돌아간다. GRPO를 수행하며 얻은 궤적 중 어느 것을 학습할지 성공 여부로 고른다. 선택한 표본에 원래의 영상 loss와 행동 loss를 각각 가중해 새 policy를 학습한다. [식 16, 87쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=87) · [Fig. 5, 10쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=10) · [§F.4, 93쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=93)

탐색용 노이즈는 action의 denoising에만 넣고 영상 예측은 결정론적으로 유지한다. 각 시도를 같은 초기 배치에서 수행한 다른 시도와 비교한다. 두 번째 방문부터는 과거 평균을 결과로 갖는 가상 표본 두 개도 기준에 넣는다. 가령 성공률이 절반이던 배치에서 이번 네 번을 모두 실패했다고 하자. 기준값은 (2 × 0.5 + 0) / (2 + 3) = 0.2다. 각 실패의 advantage는 −0.2가 된다. 모두 같은 결과를 내도 이전보다 나빠진 점을 학습할 수 있다. [식 12, 86쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=86)를 적용해 본 계산이다.

{% assign system = page.figures[7] %}{% include paper-figure.html figure=system lang="ko" %}

조립 실험은 사람이 부품을 탁자에 쏟으면서 시작한다. 상위 reasoning agent는 GR00T 2가 작업하는 모습을 지켜보다가 부품을 떨어뜨리거나 진행이 멈추면 짧은 복구 프로그램인 code-as-policy를 호출하고 제어권을 돌려준다. 사람이 나서야 하면 자율 시도는 실패다. 아래 그림의 파란 막대에는 이미 policy 실행 중 얻은 교정 데이터를 학습에 더하는 DAgger가 포함돼 있다. [Dex-DAgger의 능동 장갑](/paper/p/2612.10550/)은 Sharpa 손에 이런 교정을 주는 별도 방법을 다룬다. 여기서 비교할 대상은 교정 학습이 끝난 YAM에 실행 중 agent를 추가했을 때의 효과다.

{% assign runs = page.figures[8] %}{% include paper-figure.html figure=runs lang="ko" %}

| 실물 YAM, 조건당 100회 | SFT | SFT + DAgger | Agent 추가 | Agent 추가 효과 |
| --- | ---: | ---: | ---: | ---: |
| 장난감 비행기 | 69 | 84 | 98 | +14%p |
| 장난감 트랙터 | 51 | 71 | 97 | +26%p |
| Hot Wheels 자동차 | 23 | 78 | 97 | +19%p |

Agent를 더한 세 과제를 합하면 총 300회 중 292회 성공했다. 실패 여덟 건 중 세 건은 나사가 끝까지 조여지지 않았는데도 agent와 policy가 모두 완료로 판단했다. 별도로 진행한 케이블 다섯 개 삽입에는 더 강한 확인 수단이 있다. Agent가 Ethernet 연결과 지정 포트가 맞는지 확인한다. 진행이 멈추거나 60초가 지나면 커넥터를 빼고 포트당 최대 세 번까지 시도할 수 있다. 두 조건 모두 agent를 유지한 채 SFT에서 RL로 학습한 삽입 정책으로 바꾸면 다섯 개를 모두 꽂은 횟수가 12/20회에서 19/20회로 오른다. Fig. 7의 오른쪽은 그래서 왼쪽과 다른 질문에 답한다. [§G.1, 101–103쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=102)

### 더 좋은 판단을 기다리는 시간

**Visual steering**에서는 planner가 장면에 집을 점과 내려놓을 점을 그려 주고 어느 팔을 쓸지 색으로 표시한다. 학습할 때 YAM은 그리퍼가 벌어진 정도, Dexter는 기록된 손끝 접촉력으로 두 시점을 찾아낸다. 표시를 읽도록 학습한 모델과 언어로만 지시하는 대조군은 같은 데이터와 일정으로 20,000 step씩 학습했다. 이 실험에서는 한 번 호출하면 30 Hz 기준으로 명령 48개를 예측하고 앞의 30개를 실행한다. 앞서 다룬 토크 예측에 이어 접촉 신호로 학습 자료를 만드는 또 다른 예다. 실행 중 planner는 한 단계가 끝나면 장면을 다시 살핀다. [§G.2와 Table 20, 104–105쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=104)

쓰레기 분류를 20회씩 수행했다. Policy 단독, agent가 언어로만 지시한 조건, 점까지 표시한 조건의 완수 횟수는 **YAM에서 0회, 0회, 17회**였고 **Dexter에서 0회, 1회, 9회**였다. 점을 쓴 YAM의 episode 소요 시간 중앙값은 186초였다. Agent 한 턴은 중앙값 7.5초였고 전체 시간 중 판단을 기다리며 멈춰 있던 비율의 중앙값은 38%였다. YAM의 실험대와 조작자는 조건 간에 완전히 같지 않았다. [Tables 21–23, 106–108쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=107)

상위 agent의 판단 시간과 로봇의 동작 예측 시간은 따로 측정해야 한다. RTX 5090에서 컴파일과 영상 특징의 사전 계산을 적용하자 Dexter의 예측 시간 중앙값이 449.20 ms에서 152.78 ms로 줄었다. 요청 전에 끝낸 작업과 명령을 적용하는 시간은 이 수치에서 빠진다. **Lightning**은 Wan 2.2 encoder로 공간 latent 격자를 4분의 1로 줄인다. Unitree G1에서는 Jetson Thor로 약 1초마다 1.6초 분량의 동작을 예측하고 한 번에 123.97 ms가 걸린다. SONIC이 50 Hz로 motion token을 관절 목표 위치로 바꾸면 관절 제어기가 1 kHz로 추종한다. [Fig. 9, 13쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=13) · [Table 26, 116쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=116)

속도와 바꾼 성능의 폭은 과제에 따라 다르다. Post-training 뒤 일반 모델과 Lightning의 평균 성공률은 YAM 여섯 과제에서 71.7%와 65.0%, 다지 손 일곱 과제에서 68.6%와 34.3%였다. 트럭 조립 행에서는 두 새 모델에 더 쉬운 초기 배치를 썼다. 원래 배치에서 GR00T 2는 진행도 94/100을 얻고도 20회 중 7회만 조립을 끝냈다. 부품을 배치해 두는 이 평가와 앞서 부품을 무작위로 쏟던 조립 평가는 출발 조건부터 다르다. [Table 1과 주석, 7쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=7)

## 추가 분석

X-Adapt에서 다른 로봇 손에 가장 먼저 적용해 보고 싶은 설계는 새 손이 예측할 값을 정하기 전에 엄지와 검지가 만나는 위치부터 보존하는 절차다.

**한계(저자).** 어떤 촉각 신호를 어느 주기로 입력할지는 아직 풀리지 않은 문제다. [§5, 27쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=27)

**한계(필자의 판단).** XHAND와 Sharpa 실험은 손과 학습 표적, 과제가 함께 달라져 최신 힘 관측이 물체를 건네다 놓치는 실패를 얼마나 줄일지 판단하기 어렵다. [Tables 5–6, 50–56쪽](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf#page=50)

**확인 제안.** 같은 손과 플라스크 과제에서 시연, 토크 감독, 지연을 고정한 뒤 촉각 입력을 생략한 조건과 동기화한 조건, 입력 시점을 일부러 어긋나게 한 조건의 첫 접촉 후 낙하율과 완수율을 비교해 보자.

### 관련 논문

- [HanToken이 양손의 손가락 궤적을 압축하는 방법](/paper/p/2612.12561/)
