---
layout: paper-brief
nav_exclude: true
section: paper
title: "AWKN-Mark: A Stage-Level Benchmark for Whole-Body Humanoid Loco-Manipulation with Real-to-Sim Validation"
description: "AWKN-Mark scores 62 stages in 18 simulated T800 Pro humanoid tasks. Its simulator ranked two policies as the real robot did, yet read lower in 7 of 8 comparisons."
paper_id: "arxiv:2612.41209"
permalink: /paper/p/2612.41209/
comment_id: paper-2612.41209
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Haoyin Fan", "Yifan Zhang", "Xu Yang", "Zilong Huang", "Xianyu Shu", "Longtao Zeng", "Hao Chen", "Mengjun Chao", "Boren Jiang", "Ke Tang", "Yucheng Zhang", "Shuiqi Cheng", "Jiarong Feng", "Kai Wang", "Zilong Zhang", "Yi Liu", "Jian Yin", "Tianyuan Wei", "Chujie Qin", "Jingbo Gong", "Qibin Hou", "Han Qi", "Shengsheng Qian", "Li Zhang", "Peng Lu", "Chao Yu", "Daquan Zhou", "Liyun Li", "Xuanyi Li"]
affiliations: ["EngineAI", "Nankai University", "Harvard University", "CASIA", "Peking University", "Tsinghua University", "Fudan University", "The University of Hong Kong"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.41209v1
aliases: ["AWKN-Mark", "Awaken-Human-Sim", "Awaken-RUA", "Awaken-HI", "T800 Pro"]
resource_links:
  - label: PDF and appendices
    url: https://arxiv.org/pdf/2612.41209v1
  - label: Project
    url: https://engineai-robotics.github.io/Awaken/awkn-mark/
  - label: Awaken-Human-Sim dataset
    url: https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human-Sim
  - label: Dataset card (checked revision)
    url: https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human-Sim/blob/c6f1f69072078eab6dd536bbe0535865dd3d7a6f/README.md
  - label: Awaken-HI training code
    url: https://github.com/engineai-robotics/Awaken-HI
summary: "AWKN-Mark splits 18 simulated T800 Pro humanoid tasks into 62 scored stages, and 48 of 61 method pairs tied on success rate differed in stage score. Its calibrated simulator kept Awaken-HI ahead of GR00T N1.7 on all four real-robot tasks but read lower than the robot in seven of eight comparisons."
summary_ko: "AWKN-Mark는 simulation의 T800 Pro humanoid task 18개를 62개 stage로 나눠 채점하며, success rate가 같은 method 쌍 61개 중 48개에서 stage score가 달랐다. 보정한 simulator는 실물 로봇과 마찬가지로 네 task 모두에서 Awaken-HI를 GR00T N1.7보다 높게 평가했지만, 여덟 번의 비교 중 일곱 번은 실물보다 낮은 success rate를 냈다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.agentic-robotics, contribution.benchmark, contribution.dataset, artifact.benchmark-suite, artifact.evaluation-protocol, artifact.dataset-release, release.open-data, release.training-code, access.public-download, access.on-request, repro.hyperparameters, repro.seeds]
featured_tags: [contribution.benchmark, embodiment.humanoid, task.mobile-manipulation, transfer.real-to-sim, system.rua]
conditions:
  - label: "Awaken-Human-Sim · teleoperated simulated T800 Pro, 1,800 demonstrations across 18 tasks"
    source: "§3.2, Fig. 4, §B.1, dataset card"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, task.handover, task.button-pressing, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.short-horizon, scenario.multi-stage, datasource.simulation-data, datasource.robot-demonstrations, collectionmethod.teleoperation, resourcerole.introduced, resourcerole.fine-tuning-source, dataunit.episode, dataunit.image-pair, annotation.action-label, annotation.language-instruction, alignment.time-synchronized, split.episode-split, modality.language, action.joint-position, metric.sample-count]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, stage.data-collection]
      - [modality.proprioception, origin.simulated, stage.data-collection]
  - label: "Simulated T800 Pro leaderboard · six methods on 18 tasks, 20 matched ID and 20 OOD starts per task"
    source: "§§3.3–4.3, Tables 2–3, Appendix A, Tables 6–10"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, task.handover, task.button-pressing, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.short-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, probe.error-analysis, modality.language]
  - label: "Simulated T800 Pro · Awaken-HI fine-tuned on 1,615 demonstrations, all parameters"
    source: "§4.1, Table 2, §B.1, Tables 5–6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, family.vla, learning.imitation-learning, trainstage.fine-tuning, adapt.full-fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Simulated T800 Pro · WB-WAM fine-tuned on 1,615 demonstrations, video expert, action expert and state encoder"
    source: "§4.1, Table 2, §B.1, Tables 5–6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, family.wam, learning.imitation-learning, trainstage.fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Simulated T800 Pro · π0.5 fine-tuned on 1,615 demonstrations, all parameters"
    source: "§4.1, Table 2, §B.1, Tables 5–6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, family.vla, modelname.pi0-5, learning.imitation-learning, trainstage.fine-tuning, adapt.full-fine-tuning, traincoverage.multi-task-training, datasource.simulation-data, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Simulated T800 Pro · Ψ0 fine-tuned on 1,615 demonstrations, adapted action head with frozen backbone"
    source: "§4.1, Table 2, §B.1, Tables 5–6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, family.vla, learning.imitation-learning, trainstage.fine-tuning, adapt.frozen-backbone, adapt.head-only-tuning, traincoverage.multi-task-training, datasource.simulation-data, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Simulated T800 Pro · GR00T N1.7 fine-tuned on 1,615 demonstrations, projection and action-head layers with frozen backbone"
    source: "§4.1, Table 2, §B.1, Tables 5–6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, execution.action-chunking, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, family.vla, modelname.gr00t-n1-7, learning.imitation-learning, trainstage.fine-tuning, adapt.frozen-backbone, traincoverage.multi-task-training, datasource.simulation-data, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Simulated T800 Pro · Awaken-RUA, frozen Python controllers written by a language model from 128 exploration episodes"
    source: "§4.1, Table 2, §B.1, Table 6"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, protocol.closed-loop-rollout, protocol.automated-scoring, execution.closed-loop, metric.success-rate, metric.task-score, metric.cycle-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, unseen.unseen-pose, statistics.paired-trials, methodrole.baseline, system.rua, system.code-as-policy, agent.code-generation, action.policy-code, family.llm, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Calibration · offline observation replay on 15 recorded grasp frames, physics disabled"
    source: "§5.1, §C.2, Fig. 7a"
    tags: [embodiment.humanoid, eef.dexterous-hand, evalenv.offline-replay, transfer.real-to-sim, protocol.open-loop-prediction, methodrole.ablation, probe.controlled-ablation, dataquality.calibration, robust.visual-shift, metric.rmse, metric.pose-error, frame.robot-base-frame]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
  - label: "Calibration · command replay, actuator timing and hand contact tests against T800 Pro logs"
    source: "§5.1, §§C.1–C.2, Table 12, Fig. 7b–d"
    tags: [embodiment.humanoid, eef.dexterous-hand, evalenv.offline-replay, transfer.real-to-sim, methodrole.ablation, probe.controlled-ablation, dataquality.calibration, metric.rmse]
    sensors:
      - [modality.proprioception, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Calibration · closed-loop ablations on an earlier object-sorting protocol, same 78 starts"
    source: "§C.3, Tables 13–14"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, scenario.tabletop, task.pick-and-place, object.rigid-object, evalenv.simulation, transfer.real-to-sim, protocol.closed-loop-rollout, execution.closed-loop, execution.action-chunking, execution.asynchronous-inference, methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, statistics.significance-test, dataquality.calibration, robust.visual-shift, robust.latency-shift, robust.calibration-drift, metric.success-rate, auditoutcome.sensitivity, issue.metric-validity]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Calibration · cross-task ablations on ten matched seeds for medicine storage, shelf loading and sorting"
    source: "§C.4, Table 15, Fig. 8"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.pick-and-place, evalenv.simulation, transfer.real-to-sim, protocol.closed-loop-rollout, execution.closed-loop, methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, dataquality.calibration, robust.visual-shift, robust.object-perturbation, robust.calibration-drift, metric.success-rate, auditoutcome.sensitivity]
  - label: "Physical T800 Pro · Awaken-HI real-deployment weights, seven evaluation groups of ten trials"
    source: "§5.2, Fig. 6, §C.5, Table 16"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, evalcoverage.multi-task-evaluation, methodrole.baseline, family.vla, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Calibrated simulation · Awaken-HI real-deployment weights, zero-shot, seven evaluation groups of ten trials"
    source: "§5.2, Fig. 6, §C.5, Table 16"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, transfer.real-to-sim, exposure.zero-shot, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, evalcoverage.multi-task-evaluation, dataquality.transfer-evaluation, dataquality.calibration, auditoutcome.performance-gap, methodrole.baseline, family.vla, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Physical T800 Pro · GR00T N1.7 real-deployment weights, seven evaluation groups of ten trials"
    source: "§5.2, Fig. 6, §C.5, Table 16"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, evalenv.real-robot, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, evalcoverage.multi-task-evaluation, methodrole.baseline, family.vla, modelname.gr00t-n1-7, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.measured, use.policy-input]
      - [modality.proprioception, origin.measured, use.policy-input]
  - label: "Calibrated simulation · GR00T N1.7 held out of calibration, zero-shot, seven evaluation groups of ten trials"
    source: "§5.2, Fig. 6, §C.5, Table 16"
    tags: [embodiment.humanoid, armcount.bimanual, eef.dexterous-hand, task.mobile-manipulation, task.locomotion, task.grasping, task.pick-and-place, object.rigid-object, object.articulated-object, scenario.long-horizon, scenario.multi-stage, evalenv.simulation, transfer.real-to-sim, exposure.zero-shot, protocol.closed-loop-rollout, execution.closed-loop, metric.success-rate, evalcoverage.multi-task-evaluation, dataquality.transfer-evaluation, dataquality.calibration, auditoutcome.performance-gap, methodrole.baseline, family.vla, modelname.gr00t-n1-7, modality.language]
    sensors:
      - [cameraview.head-camera, cameraview.egocentric, modality.rgb, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
figures:
  - image: /paper/p/2612.41209/images/fig-4-shared-execution.png
    alt:
      en: "Block diagram in which a teleoperator and a VLA policy both send reference poses to shared robot control and simulation blocks."
      ko: "Teleoperator와 VLA policy가 같은 robot control과 simulation 블록으로 reference pose를 보내는 구성도."
    caption:
      en: "Follow the solid arrows from left to right. Teleoperation and policy evaluation send reference poses to the same 50 Hz controllers and 500 Hz physics. The dashed arrows return the robot state, the first-person images and the current stage instruction."
      ko: "실선 화살표를 왼쪽에서 오른쪽으로 따라가면 teleoperation과 policy 평가가 같은 50 Hz 제어기와 500 Hz physics로 reference pose를 보낸다. 점선 화살표는 robot state, first-person image와 현재 stage instruction을 되돌려 보낸다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.41209v1#page=5
  - image: /paper/p/2612.41209/images/fig-5-pack-basket-stages.png
    alt:
      en: "Two rows of simulation frames of a humanoid packing and carrying a basket, above bars counting credited stages for six methods."
      ko: "Humanoid가 바구니에 물건을 담아 옮기는 simulation 장면 두 줄과 여섯 method의 stage별 credit 횟수 막대."
    caption:
      en: "In (a) compare the last column. Awaken-HI has set the basket on the counter at 22.34 s, while π0.5 stands at the counter at 48.06 s with the basket still on the table. In (b) read each row from left to right to see where a method stops earning credit over 20 ID trials."
      ko: "(a)에서는 마지막 열을 비교한다. Awaken-HI는 22.34초에 바구니를 counter에 내려놓았고, π0.5는 48.06초에 counter 앞에 서 있지만 바구니는 테이블에 남아 있다. (b)에서는 각 행을 왼쪽에서 오른쪽으로 읽으면 ID trial 20번 중 어느 stage부터 credit을 얻지 못하는지 보인다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.41209v1#page=7
  - image: /paper/p/2612.41209/images/fig-6-real-to-sim.png
    alt:
      en: "Scatter plot of real against simulated success rates for eight policy–task pairs, beside per-task rates for Awaken-HI and GR00T N1.7."
      ko: "Policy–task 쌍 여덟 개의 simulation과 실물 success rate 산점도, 그리고 Awaken-HI와 GR00T N1.7의 task별 success rate 표."
    caption:
      en: "On the left, points above the dashed equality line are cases where simulation read lower than the robot, and the solid line fits all eight pairs. On the right, open circles are simulated and filled circles are real success rates. Pearson and MMRV in the bottom rows are computed for each policy separately."
      ko: "왼쪽에서 점선은 두 값이 같은 선이고, 그 위의 점은 simulation이 실물보다 낮게 나온 경우다. 실선은 여덟 쌍 전체에 대한 회귀선이다. 오른쪽에서 빈 원은 simulation, 채운 원은 실물의 success rate다. 맨 아래 두 행의 Pearson과 MMRV는 policy별로 따로 계산한 값이다."
    locator: "Fig. 6 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.41209v1#page=9
  - image: /paper/p/2612.41209/images/fig-7-calibration-replay.png
    alt:
      en: "Four bar-chart panels on rendering, whole-body actuator, dexterous hand and grasp-slip calibration."
      ko: "Rendering, whole-body actuator, 손, grasp slip 보정 결과를 보여주는 막대그래프 네 개."
    caption:
      en: "In (a) the leftmost bar is pixel error and the other bars are the wrist prediction error of the policy, all relative to linear ACES rendering. The pixel-fitted processor lowers the first to 0.78 and raises the second to 1.50. Panels (b) and (c) show joint and finger tracking error as calibration steps are added, and (d) shows object slip before and after contact calibration."
      ko: "(a)에서 맨 왼쪽 막대는 pixel 오차이고 나머지는 policy의 손목 예측 오차이며, 모두 linear ACES rendering 대비 상대값이다. Pixel에 맞춘 processor는 앞의 값을 0.78로 낮추고 뒤의 값을 1.50으로 높인다. (b)와 (c)는 보정 단계를 더할 때의 관절 추종 오차와 손가락 추종 오차를, (d)는 contact 보정 전후의 물체 slip을 보여준다."
    locator: "Fig. 7 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.41209v1#page=19
---

## At a Glance

- **Problem.** On a long humanoid task, a policy that never lifts the part and one that carries it to the shelf but fails to place it both score zero. A whole-task success rate cannot show how far either got or which skill to fix.
- **Contribution.** AWKN-Mark splits 18 simulated tasks for the 43-DoF EngineAI T800 Pro into 62 scored stages and adds 1,800 teleoperated demonstrations. Six methods ran 4,320 trials from matched starts.
- **Novelty.** Each stage pairs an instruction with physical completion criteria. The evaluator checks them after every control step, switches the instruction without resetting the scene and can revoke credit when an earlier result is undone.
- **Evidence.** Of 61 method pairs tied on success rate, 48 differed in mean stage score. In a separate 280-trial test the calibrated simulator, like the real robot, put Awaken-HI ahead of GR00T N1.7 on all four tasks.
- **Limitation.** Simulation read lower than the robot in seven of eight comparisons, by up to 50 points. The benchmark also supplies every stage instruction, so deciding what to do next is not tested.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### What does a policy receive, and who decides that a stage is done?

AWKN-Mark runs on a simulated EngineAI T800 Pro, a humanoid with 43 joint degrees of freedom: two in the head, one in the torso, seven in each arm, seven in each hand and six in each leg. A policy receives first-person images from the stereo RGB camera, the robot state and the instruction for the current stage, and returns an action chunk, a short sequence of future targets. The benchmark decodes the chunk into reference poses for the body, wrists and hands and resamples them to 50 Hz. The same whole-body tracking (WBT), wrist and hand controllers that executed the teleoperated demonstrations follow those references while physics advances at 500 Hz. [Fig. 1](https://arxiv.org/pdf/2612.41209v1#page=1) · [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [Fig. 4](https://arxiv.org/pdf/2612.41209v1#page=5)

After every control step a stage evaluator reads the simulated state and determines how far the task has progressed. When the active stage is complete, it selects the next instruction. The system then discards the actions that have not been executed and queries the policy again with the latest observation. Nothing is reset at a stage boundary, so an object placed badly in one stage is still badly placed in the next. [§3.3](https://arxiv.org/pdf/2612.41209v1#page=5)

### How is basket packing scored?

Pack basket is one of the seven longer tasks. The robot loads an apple and a can into a basket, carries the basket to a counter and sets it down. Four stages earn credit, and each condition must hold for a minimum time so that a brief fluctuation does not count. [Table 4](https://arxiv.org/pdf/2612.41209v1#page=13)

| Stage | Conditions for credit | Hold |
| --- | --- | ---: |
| S1 Load apple | The right hand helps place the apple. The apple rests supported in the basket with low hand load and little relative motion. | 0.25 s |
| S2 Load can | The left hand helps place the can under the same checks. The apple stays in the basket with low hand load. | 0.25 s |
| Lift check, no credit | Before S3, both hands must lift the loaded basket at least 4 cm. | 0.10 s |
| S3 Carry | Both hands carry the loaded basket upright to within 0.85 m of the counter, or the S4 placement checks are met. | 0.15 s |
| S4 Place | The counter supports the released, upright basket. The basket and both items settle with both items inside. | 0.40 s |

The S2 row shows how an earlier result carries forward. The can counts only while the apple from S1 is still in the basket. The lift check adds no credit of its own, but the robot has to pass it before S3.

### One start, two endings

Figure 5(a) follows Awaken-HI and π0.5 from the same initial state. Both load the apple, in frames stamped 6.4 s and 6.7 s, and then the can, at 11 s and 12 s. Awaken-HI is carrying the basket at 17.6 s and has set it on the counter by 22.34 s. That is four of four stages and a success. In the π0.5 frames the robot is walking away with empty hands at 19.5 s. Its last frame is stamped 48.06 s and shows the robot at the counter with the basket still on the table. Pack basket has a time limit of 48.02 s, so this trial appears to have used all of its time. It ends with two of four stages credited, which is a trial score of 50 and a failure. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.41209v1#page=7) · [Table 10](https://arxiv.org/pdf/2612.41209v1#page=17)

{% assign basket = page.figures[1] %}{% include paper-figure.html figure=basket lang="en" %}

### How do 20 trials become 13.75 and 15.00?

The stage score of a trial is the percentage of its stages that still hold credit when the trial ends. Mean stage score (SS) averages this over trials, and success rate (SR) counts only the trials that complete the whole task. Figure 5(b) counts, out of 20 in-distribution (ID) trials per method, how many ended with credit for each stage. [Eq. 1](https://arxiv.org/pdf/2612.41209v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.41209v1#page=7)

| Simulated Pack basket · 20 ID trials | Load apple | Load can | Carry basket | Place on counter | SR | SS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Awaken-RUA | 19 | 19 | 19 | 19 | 95% | 95.00 |
| Awaken-HI | 19 | 15 | 12 | 12 | 60% | 72.50 |
| π0.5 | 10 | 4 | 2 | 2 | 10% | 22.50 |
| WB-WAM | 11 | 0 | 0 | 0 | 0% | 13.75 |
| Ψ0 | 7 | 1 | 0 | 0 | 0% | 10.00 |
| GR00T N1.7 | 9 | 3 | 0 | 0 | 0% | 15.00 |

With four stages, each credit is worth 25 points in its trial, so SS is the number of credits times 25 divided by 20 trials. WB-WAM has 11 credits, which gives 13.75. GR00T N1.7 has 9 + 3 = 12, which gives 15.00 (my calculation, matching the figure). Both methods failed every trial, and their scores are only 1.25 points apart. The columns tell them apart. WB-WAM placed the apple in 11 trials and never earned credit for the can. GR00T N1.7 earned credit for both items in three trials and never for carrying the loaded basket. The authors describe this as the difference between difficulty loading the basket and difficulty carrying it. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=6) · [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

### What happens when an earlier result is undone?

Because nothing is reset, the evaluator needs a rule for a credited result that stops being true. It either monitors the result over a specified interval or checks it again at a later stage. The paper names three responses, and Table 4 assigns one to each case. [§3.3](https://arxiv.org/pdf/2612.41209v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.41209v1#page=12)

| Response | Example from the task rules |
| --- | --- |
| Block a later stage | Load shelves. If a placement check fails when the robot returns to the cart, S4 or S7 stays incomplete. The earlier placement still counts. |
| Revoke credit and allow a retry | Stow medicine. If the center of mass of the box leaves the bin before S3 is complete, S2 is revoked and can be retried. |
| End the trial in failure | Sort objects. Either object leaves its assigned basket between S5 and S6. |

This is why SS counts stages credited at termination. A stage that was completed and then revoked adds nothing unless the robot earns it again. [DexGauge records weighted stage progress and rule violations separately, and a violation cancels completion](/paper/p/2612.38303/). AWKN-Mark weights stages equally and folds a broken result back into the stage credit itself.

### Who was compared, and on what data?

Four vision-language-action (VLA) models, Awaken-HI, π0.5, Ψ0 and GR00T N1.7, and one world action model, WB-WAM, were fine-tuned on the same 1,615 demonstrations for 40,000 updates with a global batch size of 32 and random seed 42. Awaken-HI and π0.5 update all parameters, while Ψ0 and GR00T N1.7 keep the vision-language backbone frozen. The sixth entry, Awaken-RUA, is not a learned policy. A language model wrote a Python controller for each task using 128 exploration episodes and no demonstrations. The controllers were frozen before evaluation, used the same observation and action interfaces and stage instructions as the learned policies, and made no language model calls during trials. [§4.1](https://arxiv.org/pdf/2612.41209v1#page=5) · [§B.1 and Table 5](https://arxiv.org/pdf/2612.41209v1#page=14)

The demonstrations were teleoperated in the same simulator. An operator in a PICO headset saw the stereo view of the robot and followed the stage instruction supplied by the benchmark, while General Motion Retargeting (GMR) mapped body motion to reference poses and two handheld controllers opened and closed the hands. The paper reports 1,800 demonstrations and 972,320 stereo pairs, with 90 training and 10 held-out demonstrations per task. Five training trajectories with recording anomalies were excluded, which leaves 1,615. The public dataset card lists 1,795 episodes, consistent with a release that omits those five (my comparison of the two sources). The dataset is public for non-commercial research, while the project page lists the simulation environment as coming soon and takes evaluation requests by application (checked December 25, 2026). [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14) · [Dataset card](https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human-Sim/blob/c6f1f69072078eab6dd536bbe0535865dd3d7a6f/README.md) · [Project page](https://engineai-robotics.github.io/Awaken/awkn-mark/)

Every task is run for 20 ID and 20 out-of-distribution (OOD) trials, and the initial state of each trial is matched across all six methods. For most tasks ID uses the same initial position ranges as demonstration collection, and OOD samples the robot, the interactive objects or both over a wider area. In total, 18 tasks × 2 conditions × 20 trials × 6 methods gives 4,320 trials. [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14)

## What the Benchmark Reveals

### What does the leaderboard show, and what do ties hide?

Every row below is simulation under stage guidance, with 360 trials per method and condition and tasks weighted equally. Time is the fraction of the time limit used, with each failure charged the full limit. [Table 2](https://arxiv.org/pdf/2612.41209v1#page=6)

| Simulated T800 Pro · 18 tasks | ID SR | ID SS | ID time | OOD SR | OOD SS | OOD time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Awaken-RUA | 85.00% | 92.56 | 0.735 | 59.17% | 71.70 | 0.823 |
| Awaken-HI | 60.56% | 71.99 | 0.771 | 42.78% | 56.74 | 0.853 |
| WB-WAM | 52.78% | 64.77 | 0.847 | 35.83% | 48.09 | 0.905 |
| π0.5 | 45.56% | 62.35 | 0.842 | 33.61% | 48.04 | 0.889 |
| Ψ0 | 28.61% | 45.80 | 0.911 | 22.22% | 37.06 | 0.939 |
| GR00T N1.7 | 24.72% | 45.32 | 0.921 | 17.78% | 36.31 | 0.950 |

All six methods lose ground when the starts shift, and the averages hide large swings between tasks. Awaken-RUA reached 70% on ID shelf loading, where no learned policy exceeded 5%. On ID medicine storage it scored 20%, against 80% for WB-WAM and 75% for Awaken-HI. Length matters as well. On the seven longer tasks, those with a median demonstration of at least 10 s, no learned policy averaged more than 15% success under OOD. [§4.2](https://arxiv.org/pdf/2612.41209v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.41209v1#page=15) · [Table 7](https://arxiv.org/pdf/2612.41209v1#page=16)

Comparing two methods on the same task under the same condition gives 540 pairs. In 61 of them the success rates are equal, and in 48 of those 61 the stage scores differ, with a median difference of 3.75 points among the ties. Forty ties are at zero success, and 33 of those still differ in stage score. On ID drill passing, Awaken-RUA, Awaken-HI and π0.5 all succeed in 65% of trials, while their stage scores are 90, 74 and 77. Success and progress can also point in opposite directions. On ID shelf loading Awaken-HI has the only success among the learned policies, 5% with a stage score of 19.29, while GR00T N1.7 has no success and a stage score of 22.86. [Table 8](https://arxiv.org/pdf/2612.41209v1#page=16) · [Table 6](https://arxiv.org/pdf/2612.41209v1#page=15)

### Which actions fail when the start moves?

The authors sort the stages into eight action families and report a conditional completion rate. A stage is eligible only if every preceding stage still held credit when the trial ended, and the first stage always qualifies. The drops in the last column are from the paper. The pooled counts are my sums over the six methods in Table 9 (my calculation). [Table 3](https://arxiv.org/pdf/2612.41209v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.41209v1#page=16)

| Action family · six methods pooled | ID credited / eligible | OOD credited / eligible | Drop |
| --- | ---: | ---: | ---: |
| Placement and release | 582 / 768 (75.8%) | 260 / 496 (52.4%) | 23.4 points |
| Hand setup and grasp adjustment | 545 / 688 (79.2%) | 359 / 627 (57.3%) | 22.0 points |
| Pickup and lifting | 619 / 1,030 (60.1%) | 379 / 927 (40.9%) | 19.2 points |
| Approach and alignment | 1,310 / 1,359 (96.4%) | 1,285 / 1,351 (95.1%) | 1.3 points |
| Carry and turn | 280 / 294 (95.2%) | 127 / 135 (94.1%) | 1.2 points |

The authors conclude that under shifted starts the policies still reach the target but struggle to adapt hand movements to the changed relative positions of the robot and the object. The eligible counts limit how far the rates can be read. Carry and turn looks almost unchanged, yet only 135 carry stages were eligible under OOD against 294 under ID, because fewer trials still held credit for every earlier stage. A conditional rate describes the attempts that got that far, not a share of all trials. [PhaseDiag starts each continuation from a restored demonstration state](/paper/p/2612.08042/), which fixes the states a phase is tested from. Here every policy is tested from the states it reached by itself, so the set of attempts being compared changes with the policy. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=8) · [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

### Does the simulator order policies the way the robot does?

The real-to-sim test is a separate experiment with different checkpoints. The authors calibrated the simulator against measurements of the physical T800 Pro and froze its configuration. They then ran Awaken-HI and GR00T N1.7 in simulation with their real-world deployment weights unchanged and the same success criteria as on the robot. GR00T N1.7 was held out of calibration. Each policy was tested on seven evaluation groups, with ten trials on the robot and ten in simulation per group, 280 trials in all. Three groups are whole tasks. The other four are stage ranges of shelf loading, S1–S2, S3–S4, S5 and S6–S7, which were run separately and averaged into one shelf score. The authors note that this average does not estimate the probability of completing all seven stages in one trial. Initial conditions could differ between the two environments, so the comparison is between group success rates and not between paired trials. [§5.2](https://arxiv.org/pdf/2612.41209v1#page=8) · [§C.5 and Table 16](https://arxiv.org/pdf/2612.41209v1#page=22)

| Task · success rate (%) | Awaken-HI sim | Awaken-HI real | GR00T N1.7 sim | GR00T N1.7 real |
| --- | ---: | ---: | ---: | ---: |
| Stow medicine | 90 | 90 | 60 | 70 |
| Load shelves, mean of four stage ranges | 90 | 97.5 | 30 | 57.5 |
| Sort objects | 80 | 90 | 10 | 60 |
| Retrieve basket | 80 | 90 | 10 | 20 |
| Mean | 85.00 | 91.88 | 27.50 | 51.88 |

{% assign twin = page.figures[2] %}{% include paper-figure.html figure=twin lang="en" %}

Awaken-HI leads on all four tasks in both environments. Across the eight policy–task pairs the Pearson correlation is 0.902 and the mean maximum rank violation (MMRV) is 0.0625. For each entry, MMRV finds the other entries whose order relative to it differs between simulation and the robot, takes the largest real gap among them as a penalty, and averages the penalties over all entries. Applying Eq. 4 of the paper to the table gives three nonzero penalties (my calculation). Simulation ties GR00T N1.7 on sorting and basket retrieval at 10%, while the robot scored 60% and 20%, a penalty of 0.40. It ties Awaken-HI on shelves and medicine at 90%, while the robot scored 97.5% and 90%, a penalty of 0.075. It puts shelves above sorting for GR00T N1.7, while the robot had sorting ahead by 2.5 points, a penalty of 0.025. The sum of 0.50 over eight entries is 0.0625. All three are disagreements about which task is harder for one policy, which matches the statement in the paper that only comparisons across tasks contributed. [Fig. 6](https://arxiv.org/pdf/2612.41209v1#page=9) · [Eq. 4](https://arxiv.org/pdf/2612.41209v1#page=22)

No entry tests a reversal between policies within a task, because there are only two policies and one always leads. [Raiden-Sim, with five policies on nine tasks and 3,150 paired physical runs](/paper/p/2612.36361/), shows what such a reversal costs. There a one-point lead in the twin stood against a 49-point lead for the other policy on hardware.

The absolute numbers are a separate matter. Simulation read lower than the robot in seven of the eight comparisons. The largest gap is GR00T N1.7 on sorting, with six successes in ten trials on the robot and one in ten in simulation. From the means in Figure 6, simulation underestimated Awaken-HI by 6.9 points and the held-out GR00T N1.7 by 24.4 points, so the lead of Awaken-HI is 57.5 points in simulation and 40.0 on the robot (my calculation). Figure 6 also gives each policy its own correlation across the four tasks, 0.577 for Awaken-HI and 0.655 for GR00T N1.7. The pooled 0.902 is higher than either because it also counts the wide gap between the two policies, which is my reading of the figure. The authors state the consequence themselves: agreement in policy order did not imply accurate estimates of real-world success. [§5.2](https://arxiv.org/pdf/2612.41209v1#page=9)

### What did calibration settle, and what did it leave open?

The appendix reports offline replay and closed-loop simulation separately, and none of these runs counts toward the 280 zero-shot trials. The closed-loop rows use an earlier version of object sorting with the same 78 starts in every setting. [§C.2](https://arxiv.org/pdf/2612.41209v1#page=19) · [§C.3](https://arxiv.org/pdf/2612.41209v1#page=20)

| Environment | Task or data | Comparison | Result |
| --- | --- | --- | --- |
| Offline observation replay, physics disabled | 15 recorded grasp frames, five samples per frame and condition | Linear ACES rendering vs. an image processor fitted to the recorded pixels | Pixel MAE 22.78 → 17.88 intensity levels, left-wrist trajectory RMSE 11.32 → 17.01 mm. The linear renderer was kept. |
| Closed-loop simulation | Earlier object sorting, 78 starts | Calibrated vs. uncorrected camera mount | 62 → 70 successes, against 69 on the robot. Vertical projection error of the mug 1.2 → 17.4 px |
| Closed-loop simulation | Earlier object sorting, 78 starts | Five actions shared between predictions vs. no shared prefix | 62 → 4 successes |
| Closed-loop simulation | Earlier object sorting, 78 starts | Matte vs. metallic hand material | 69 → 61 successes. The metallic finish was kept to match the robot. |

{% assign replay = page.figures[3] %}{% include paper-figure.html figure=replay lang="en" %}

The first two rows argue against tuning a simulator until its success count matches the robot. The uncorrected camera mount is measurably wrong, with the mug projected 17.4 px off instead of 1.2 px, and it still moved the count to 70, one away from the 69 on the robot. The fitted image processor made rendered pixels closer to the recorded ones and moved the wrist path predicted by the policy further from its prediction on the real images. The authors therefore calibrate from physical measurements and replay diagnostics and accept a lower success count. The prefix row shows that deployment timing is part of the simulator. Removing the five actions shared between consecutive predictions left 4 successes out of 78. [Demo2Eval isolates the same timing question by letting physics run during inference](/paper/p/2612.33436/) and reports mean absolute error beside its rank metrics. The same summary for the eight pairs here is 15.6 points (my calculation), a number the paper does not report. [§5.1](https://arxiv.org/pdf/2612.41209v1#page=8) · [§C.3](https://arxiv.org/pdf/2612.41209v1#page=20)

## Further Analysis

The design I would reuse is the pairing of rollouts that are never reset with stage credit that can be revoked, because the score then describes the scene at the end of the trial and the per-stage counts name the skill to work on. The validation is narrower than the headline correlation suggests. It runs real-deployment checkpoints of two policies on four of the six reconstructed-workspace tasks and compares success rates only, so neither the stage score nor the leaderboard order of the other four methods has been checked on hardware (my reading of §§4–5).

**Limitation (authors).** The benchmark supplies the current stage instruction, so the leaderboard leaves open how well policies decompose a goal and decide when to switch subtasks, and the generalization tests mainly vary starting positions. The real-to-sim comparison covers two policies and four tasks with the same policy ahead on every task, so it remains unclear whether simulation can distinguish policies with similar success rates or reproduce ranking changes across tasks. [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

**Limitation (my reading).** Each group rate, real or simulated, rests on ten trials, so the 10-point gaps for Awaken-HI on sorting and basket retrieval are single trials. Awaken-RUA was developed on exploration episodes and evaluated on held-out seeds of the same tasks, and the paper does not name the language model, so I read its 85.00% as a reference for what the tasks allow, not as a like-for-like comparison with policies trained on demonstrations. [§C.5](https://arxiv.org/pdf/2612.41209v1#page=22) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14)

**Proposed check.** Add real-deployment checkpoints of one more pair of policies with closer success rates to the same seven groups, with more than ten trials per group and matched starts, and score the robot runs with the stage criteria of Table 4. That would show whether the simulator keeps the order when a reversal within a task is possible and whether stage scores, not only success rates, agree across the two environments. [§6](https://arxiv.org/pdf/2612.41209v1#page=9) · [§C.5](https://arxiv.org/pdf/2612.41209v1#page=22)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 긴 humanoid task에서는 부품을 들지도 못한 policy와 선반까지 옮긴 뒤 내려놓다 실패한 policy가 똑같이 0점을 받는다. Task 전체의 success rate만으로는 어디까지 진행했고 어떤 skill을 고쳐야 하는지 알 수 없다.
- **기여.** AWKN-Mark는 43-DoF EngineAI T800 Pro의 simulation task 18개를 62개의 채점 stage로 나누고 teleoperation demonstration 1,800개를 함께 제공한다. 여섯 method가 같은 초기 상태에서 4,320번의 trial을 수행했다.
- **Novelty.** 각 stage는 instruction과 물리적 완료 조건의 쌍이다. Evaluator는 control step마다 조건을 확인해 장면을 reset하지 않고 instruction을 바꾸며, 앞 stage의 결과가 무너지면 이미 준 credit을 취소할 수 있다.
- **검증.** Success rate가 같은 method 쌍 61개 중 48개에서 mean stage score가 달랐다. 별도로 진행한 280번의 trial에서는 보정한 simulator가 실물 로봇과 마찬가지로 네 task 모두에서 Awaken-HI를 GR00T N1.7보다 높게 평가했다.
- **한계.** 여덟 번의 비교 중 일곱 번은 simulation의 success rate가 실물보다 낮았고 차이는 최대 50%p였다. Benchmark가 stage instruction을 매번 알려주므로 다음에 무엇을 할지 스스로 정하는 능력은 평가하지 않는다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### Policy는 무엇을 받고, stage 완료는 누가 판정하나?

AWKN-Mark는 simulation의 EngineAI T800 Pro에서 진행한다. 이 humanoid의 관절 자유도는 43으로, 머리 2, 몸통 1, 팔마다 7, 손마다 7, 다리마다 6이다. Policy는 stereo RGB camera의 first-person image, robot state와 현재 stage의 instruction을 받아 action chunk, 곧 앞으로 실행할 목표값의 짧은 열을 내놓는다. Benchmark는 이 chunk를 몸·손목·손의 reference pose로 decode하고 50 Hz로 resample한다. Teleoperation demonstration을 실행했던 것과 같은 whole-body tracking(WBT) 제어기와 손목·손 제어기가 이 reference를 따라가고, physics는 500 Hz로 계산된다. [Fig. 1](https://arxiv.org/pdf/2612.41209v1#page=1) · [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [Fig. 4](https://arxiv.org/pdf/2612.41209v1#page=5)

Control step이 끝날 때마다 stage evaluator가 simulation state를 읽어 task가 어디까지 진행됐는지 판정한다. 현재 stage가 끝났으면 다음 instruction을 고른다. 이때 시스템은 아직 실행하지 않은 action을 버리고 가장 최근의 observation으로 policy를 다시 호출한다. Stage가 바뀌어도 reset은 없으므로, 앞 stage에서 물체를 잘못 놓았다면 다음 stage도 그 상태에서 시작한다. [§3.3](https://arxiv.org/pdf/2612.41209v1#page=5)

### 바구니 담기는 어떻게 채점하나?

Pack basket은 길이가 긴 일곱 task 중 하나다. 로봇은 사과와 캔을 바구니에 담고, 바구니를 조리대(counter)까지 옮겨 내려놓는다. Credit을 받는 stage는 네 개이고, 순간적인 흔들림을 걸러내기 위해 각 조건은 정해진 시간 동안 유지되어야 한다. [Table 4](https://arxiv.org/pdf/2612.41209v1#page=13)

| Stage | Credit 조건 | 유지 시간 |
| --- | --- | ---: |
| S1 Load apple | 오른손으로 사과를 놓는다. 사과가 바구니 안에서 지지되고, 손이 받는 하중이 작으며 상대 운동이 거의 없어야 한다. | 0.25초 |
| S2 Load can | 왼손으로 캔을 놓고 같은 조건을 확인한다. 사과도 손이 받는 하중이 작은 상태로 바구니 안에 남아 있어야 한다. | 0.25초 |
| 들어 올리기 확인, credit 없음 | S3 전에 양손으로 물건이 든 바구니를 4 cm 이상 들어야 한다. | 0.10초 |
| S3 Carry | 양손으로 바구니를 똑바로 든 채 counter에서 0.85 m 이내까지 옮기거나 S4의 놓기 조건을 충족한다. | 0.15초 |
| S4 Place | 손을 뗀 바구니가 counter 위에 똑바로 놓여 있다. 바구니와 두 물체가 움직임을 멈추고 두 물체 모두 바구니 안에 있다. | 0.40초 |

S2 행은 앞 stage의 결과가 다음 stage로 이어지는 방식을 보여준다. S1에서 넣은 사과가 바구니에 남아 있어야 캔도 인정된다. 들어 올리기 확인은 그 자체로 credit을 주지 않지만, 이를 통과해야 S3로 넘어간다.

### 같은 출발, 다른 결말

Fig. 5(a)는 같은 초기 상태에서 출발한 Awaken-HI와 π0.5를 보여준다. 둘 다 사과를 담고(각각 6.4초와 6.7초 프레임) 캔을 담는다(11초와 12초). Awaken-HI는 17.6초에 바구니를 들고 이동 중이고 22.34초에는 counter에 내려놓았다. 네 stage를 모두 마친 성공이다. π0.5의 프레임에서는 19.5초에 로봇이 빈손으로 테이블을 떠난다. 48.06초로 표시된 마지막 프레임에서 로봇은 counter 앞에 서 있고 바구니는 테이블에 그대로 있다. Pack basket의 제한 시간이 48.02초이므로 이 trial은 제한 시간을 다 쓴 것으로 보인다. 네 stage 중 두 개만 credit을 받아 이 trial의 점수는 50이고 결과는 실패다. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=6) · [Fig. 5](https://arxiv.org/pdf/2612.41209v1#page=7) · [Table 10](https://arxiv.org/pdf/2612.41209v1#page=17)

{% assign basket = page.figures[1] %}{% include paper-figure.html figure=basket lang="ko" %}

### 20번의 trial이 어떻게 13.75와 15.00이 되나?

Trial 하나의 stage score는 trial이 끝난 시점에 credit이 남아 있는 stage의 비율(%)이다. Mean stage score(SS)는 이를 trial에 대해 평균한 값이고, success rate(SR)는 task 전체를 끝낸 trial만 센다. Fig. 5(b)는 method마다 in-distribution(ID) trial 20번 가운데 각 stage의 credit을 가진 채 끝난 횟수를 센다. [Eq. 1](https://arxiv.org/pdf/2612.41209v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.41209v1#page=7)

| Simulation Pack basket · ID trial 20번 | Load apple | Load can | Carry basket | Place on counter | SR | SS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Awaken-RUA | 19 | 19 | 19 | 19 | 95% | 95.00 |
| Awaken-HI | 19 | 15 | 12 | 12 | 60% | 72.50 |
| π0.5 | 10 | 4 | 2 | 2 | 10% | 22.50 |
| WB-WAM | 11 | 0 | 0 | 0 | 0% | 13.75 |
| Ψ0 | 7 | 1 | 0 | 0 | 0% | 10.00 |
| GR00T N1.7 | 9 | 3 | 0 | 0 | 0% | 15.00 |

Stage가 네 개이므로 credit 하나는 그 trial에서 25점이고, SS는 credit 수에 25를 곱해 trial 수 20으로 나눈 값이다. WB-WAM은 credit이 11개라 13.75이고, GR00T N1.7은 9 + 3 = 12개라 15.00이다(필자의 계산, 그림의 값과 일치). 두 method 모두 20번 다 실패했고 점수 차이는 1.25점뿐이다. 둘을 가르는 것은 stage별 횟수다. WB-WAM은 11번의 trial에서 사과를 담았지만 캔으로는 한 번도 credit을 얻지 못했다. GR00T N1.7은 세 번의 trial에서 두 물체 모두 credit을 얻었지만 바구니를 옮기는 stage에서는 한 번도 얻지 못했다. 저자들은 이를 바구니에 담는 데서 겪는 어려움과 옮기는 데서 겪는 어려움의 차이로 설명한다. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=6) · [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

### 앞 stage의 결과가 무너지면 어떻게 되나?

Reset이 없으므로, 이미 credit을 준 결과가 더는 성립하지 않을 때 적용할 규칙이 필요하다. Evaluator는 그 결과를 정해진 구간 동안 계속 감시하거나 뒤의 stage에서 다시 확인한다. 논문은 세 가지 대응을 제시하고, Table 4가 경우마다 그중 하나를 지정한다. [§3.3](https://arxiv.org/pdf/2612.41209v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.41209v1#page=12)

| 대응 | Task 규칙의 예 |
| --- | --- |
| 뒤 stage의 완료를 막는다 | Load shelves. 로봇이 cart로 돌아올 때 놓기 조건을 다시 확인해 통과하지 못하면 S4나 S7이 완료되지 않는다. 앞서 받은 놓기 credit은 유지된다. |
| Credit을 취소하고 재시도를 허용한다 | Stow medicine. S3가 끝나기 전에 상자의 무게중심이 통 밖으로 나가면 S2가 취소되고 다시 시도할 수 있다. |
| Trial을 실패로 끝낸다 | Sort objects. S5와 S6 사이에 두 물체 중 하나라도 지정된 바구니에서 벗어난다. |

SS가 종료 시점에 credit이 남은 stage를 세는 이유가 여기에 있다. 완료했다가 취소된 stage는 로봇이 다시 얻지 않는 한 점수에 들어가지 않는다. [DexGauge는 가중치를 둔 stage progress와 규칙 위반을 따로 기록하고, 위반이 있으면 completion을 취소한다](/paper/p/2612.38303/). AWKN-Mark는 모든 stage에 같은 가중치를 주고, 깨진 결과를 stage credit 자체에 반영한다.

### 누구를 어떤 데이터로 비교했나?

Vision-language-action(VLA) model 네 개(Awaken-HI, π0.5, Ψ0, GR00T N1.7)와 world action model인 WB-WAM을 같은 demonstration 1,615개로 40,000 update 동안 fine-tuning했다. Global batch size는 32, random seed는 42다. Awaken-HI와 π0.5는 모든 parameter를 update하고, Ψ0와 GR00T N1.7은 vision-language backbone을 freeze한다. 여섯 번째 method인 Awaken-RUA는 학습한 policy가 아니다. Language model이 demonstration 없이 exploration episode 128개를 써서 task마다 Python controller를 작성했다. Controller는 평가 전에 고정했고, 학습한 policy와 같은 observation·action interface와 stage instruction을 사용하며, trial 중에는 language model을 호출하지 않는다. [§4.1](https://arxiv.org/pdf/2612.41209v1#page=5) · [§B.1과 Table 5](https://arxiv.org/pdf/2612.41209v1#page=14)

Demonstration도 같은 simulator에서 teleoperation으로 수집했다. Operator는 PICO headset으로 로봇의 stereo 영상을 보면서 benchmark가 알려주는 stage instruction을 따랐고, General Motion Retargeting(GMR)이 몸 동작을 reference pose로 바꾸며 손에 쥔 controller 두 개가 로봇의 손을 여닫았다. 논문은 demonstration 1,800개와 stereo pair 972,320개를 보고하며, task마다 90개가 학습용이고 10개가 held-out이다. 학습용 가운데 기록에 이상이 있는 5개를 제외해 1,615개가 남았다. 공개 dataset card에는 episode가 1,795개로 적혀 있는데, 이 5개를 빼고 공개했을 때와 맞는 수치다(두 자료를 대조한 필자의 판단). Dataset은 비상업적 연구용으로 공개되어 있고, project page는 simulation environment를 공개 예정으로 표시하며 평가는 신청을 받아 진행한다(2026년 12월 25일 확인). [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14) · [Dataset card](https://huggingface.co/datasets/EngineAI-Embodied/Awaken-Human-Sim/blob/c6f1f69072078eab6dd536bbe0535865dd3d7a6f/README.md) · [Project page](https://engineai-robotics.github.io/Awaken/awkn-mark/)

모든 task는 ID trial 20번과 out-of-distribution(OOD) trial 20번을 수행하고, 각 trial의 초기 상태는 여섯 method에 똑같이 준다. 대부분의 task에서 ID는 demonstration을 수집할 때와 같은 초기 위치 범위를 쓰고, OOD는 로봇이나 조작 대상 물체, 또는 둘 다의 위치를 더 넓은 영역에서 뽑는다. 18 task × 2 조건 × 20 trial × 6 method로 모두 4,320번의 trial이다. [§3.2](https://arxiv.org/pdf/2612.41209v1#page=4) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14)

## 벤치마크에서 드러난 차이

### Leaderboard가 보여주는 것과 동률이 가리는 것

아래 행은 모두 stage instruction을 제공한 simulation 결과다. Method와 조건마다 360번의 trial을 수행했고 task마다 같은 가중치를 준다. Time은 제한 시간 중 사용한 시간의 비율이며, 실패한 trial은 제한 시간을 다 쓴 것으로 계산한다. [Table 2](https://arxiv.org/pdf/2612.41209v1#page=6)

| Simulation T800 Pro · 18 task | ID SR | ID SS | ID time | OOD SR | OOD SS | OOD time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Awaken-RUA | 85.00% | 92.56 | 0.735 | 59.17% | 71.70 | 0.823 |
| Awaken-HI | 60.56% | 71.99 | 0.771 | 42.78% | 56.74 | 0.853 |
| WB-WAM | 52.78% | 64.77 | 0.847 | 35.83% | 48.09 | 0.905 |
| π0.5 | 45.56% | 62.35 | 0.842 | 33.61% | 48.04 | 0.889 |
| Ψ0 | 28.61% | 45.80 | 0.911 | 22.22% | 37.06 | 0.939 |
| GR00T N1.7 | 24.72% | 45.32 | 0.921 | 17.78% | 36.31 | 0.950 |

출발 위치를 바꾸면 여섯 method 모두 성능이 떨어지고, 평균은 task 사이의 큰 차이를 가린다. Awaken-RUA는 ID shelf loading에서 70%를 기록했는데, 학습한 policy 중에는 5%를 넘긴 것이 없다. 반대로 ID medicine storage에서는 Awaken-RUA가 20%에 그쳤고 WB-WAM은 80%, Awaken-HI는 75%였다. Task 길이의 영향도 크다. Demonstration 길이의 중앙값이 10초 이상인 긴 task 일곱 개에서는 OOD success rate 평균이 15%를 넘은 학습 policy가 없다. [§4.2](https://arxiv.org/pdf/2612.41209v1#page=6) · [Table 6](https://arxiv.org/pdf/2612.41209v1#page=15) · [Table 7](https://arxiv.org/pdf/2612.41209v1#page=16)

같은 task와 같은 조건에서 두 method를 비교하면 모두 540쌍이다. 그중 61쌍은 success rate가 같고, 이 61쌍 가운데 48쌍은 stage score가 다르며, 동률인 쌍의 stage score 차이는 중앙값이 3.75점이다. 둘 다 success rate가 0인 동률은 40쌍이고 그중 33쌍에서 stage score가 달랐다. ID Pass drill에서는 Awaken-RUA, Awaken-HI, π0.5의 success rate가 모두 65%인데 stage score는 90, 74, 77이다. Success rate와 진행 정도가 반대 방향을 가리키기도 한다. ID shelf loading에서 학습한 policy 중 성공한 것은 Awaken-HI뿐으로 success rate 5%, stage score 19.29였고, 한 번도 성공하지 못한 GR00T N1.7의 stage score는 22.86이었다. [Table 8](https://arxiv.org/pdf/2612.41209v1#page=16) · [Table 6](https://arxiv.org/pdf/2612.41209v1#page=15)

### 출발 위치가 바뀌면 어떤 동작이 무너지나?

저자들은 stage를 여덟 가지 action family로 나누고 조건부 완료율을 계산한다. 앞선 stage의 credit이 trial 종료 시점까지 모두 남아 있어야 그 stage가 계산 대상이 되고, 첫 stage는 항상 대상이다. 마지막 열의 하락 폭은 논문의 값이다. 합산한 횟수는 Table 9에서 여섯 method의 값을 필자가 더한 것이다(필자의 계산). [Table 3](https://arxiv.org/pdf/2612.41209v1#page=7) · [Table 9](https://arxiv.org/pdf/2612.41209v1#page=16)

| Action family · 여섯 method 합산 | ID credit / 대상 | OOD credit / 대상 | 하락 폭 |
| --- | ---: | ---: | ---: |
| Placement and release | 582 / 768 (75.8%) | 260 / 496 (52.4%) | 23.4%p |
| Hand setup and grasp adjustment | 545 / 688 (79.2%) | 359 / 627 (57.3%) | 22.0%p |
| Pickup and lifting | 619 / 1,030 (60.1%) | 379 / 927 (40.9%) | 19.2%p |
| Approach and alignment | 1,310 / 1,359 (96.4%) | 1,285 / 1,351 (95.1%) | 1.3%p |
| Carry and turn | 280 / 294 (95.2%) | 127 / 135 (94.1%) | 1.2%p |

저자들은 출발 위치가 바뀌어도 policy가 목표 지점까지는 가지만, 로봇과 물체의 상대 위치 변화에 맞춰 손동작을 조정하는 데 어려움을 겪는다고 해석한다. 이 비율은 대상 횟수와 함께 읽어야 한다. Carry and turn의 완료율은 거의 그대로지만 대상이 된 stage는 ID 294개에서 OOD 135개로 줄었다. 앞선 stage의 credit을 모두 유지한 trial이 줄었기 때문이다. 조건부 완료율은 거기까지 도달한 시도에 대한 값이며 전체 trial 중의 비율이 아니다. [PhaseDiag는 demonstration의 state를 복원한 지점에서 policy를 이어서 실행한다](/paper/p/2612.08042/). 그래서 어떤 state에서 phase를 시험할지를 고정할 수 있다. AWKN-Mark에서는 policy가 스스로 도달한 state에서 시험하므로 비교하는 시도의 집합이 policy마다 다르다. [§4.3](https://arxiv.org/pdf/2612.41209v1#page=8) · [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

### Simulator는 실물 로봇과 같은 순서로 policy를 평가하나?

Real-to-sim 실험은 leaderboard와 다른 checkpoint를 쓰는 별도의 실험이다. 저자들은 실물 T800 Pro의 측정값에 맞춰 simulator를 보정하고 설정을 고정했다. 그런 다음 Awaken-HI와 GR00T N1.7을 실물 배포용 weight 그대로, 실물과 같은 성공 기준으로 simulation에서 실행했다. GR00T N1.7은 보정 과정에 쓰지 않았다. Policy마다 평가 group이 일곱 개이고, group마다 실물에서 10번, simulation에서 10번을 수행해 모두 280번이다. Group 셋은 task 전체다. 나머지 넷은 shelf loading을 S1–S2, S3–S4, S5, S6–S7 구간으로 나눠 따로 수행한 것으로, 평균해 shelf 점수 하나로 쓴다. 저자들은 이 평균이 한 trial에서 일곱 stage를 모두 끝낼 확률을 추정하지는 않는다고 밝혔다. 두 환경의 초기 조건이 다를 수 있어서 trial끼리 짝짓지 않고 group의 success rate를 비교했다. [§5.2](https://arxiv.org/pdf/2612.41209v1#page=8) · [§C.5와 Table 16](https://arxiv.org/pdf/2612.41209v1#page=22)

| Task · success rate (%) | Awaken-HI sim | Awaken-HI real | GR00T N1.7 sim | GR00T N1.7 real |
| --- | ---: | ---: | ---: | ---: |
| Stow medicine | 90 | 90 | 60 | 70 |
| Load shelves, 네 stage 구간의 평균 | 90 | 97.5 | 30 | 57.5 |
| Sort objects | 80 | 90 | 10 | 60 |
| Retrieve basket | 80 | 90 | 10 | 20 |
| 평균 | 85.00 | 91.88 | 27.50 | 51.88 |

{% assign twin = page.figures[2] %}{% include paper-figure.html figure=twin lang="ko" %}

Awaken-HI는 두 환경 모두 네 task에서 앞선다. Policy–task 쌍 여덟 개에 대한 Pearson correlation은 0.902, mean maximum rank violation(MMRV)은 0.0625다. MMRV는 각 항목에 대해, simulation과 실물에서 그 항목과의 순서가 다르게 나오는 다른 항목들을 찾아 그중 실물 점수 차이가 가장 큰 값을 벌점으로 삼고, 이를 모든 항목에 대해 평균한다. 논문의 Eq. 4를 위 표에 적용하면 0이 아닌 벌점은 셋이다(필자의 계산). Simulation은 GR00T N1.7의 sorting과 basket retrieval을 똑같이 10%로 평가했지만 실물은 60%와 20%였고, 벌점은 0.40이다. Awaken-HI의 shelves와 medicine도 simulation에서는 90%로 같았지만 실물은 97.5%와 90%였고, 벌점은 0.075다. GR00T N1.7의 shelves를 simulation은 sorting보다 높게 평가했지만 실물에서는 sorting이 2.5%p 높았고, 벌점은 0.025다. 합계 0.50을 여덟 항목으로 나누면 0.0625가 된다. 세 벌점 모두 한 policy에게 어느 task가 더 어려운지에 대한 불일치이며, 서로 다른 task 사이의 비교만 MMRV에 기여했다는 논문의 설명과 일치한다. [Fig. 6](https://arxiv.org/pdf/2612.41209v1#page=9) · [Eq. 4](https://arxiv.org/pdf/2612.41209v1#page=22)

Policy가 둘뿐이고 한쪽이 항상 앞서므로, 같은 task 안에서 policy 순서가 뒤집히는 경우는 시험되지 않았다. [Policy 다섯 개를 task 아홉 개에서 실물 3,150회와 짝지어 비교한 Raiden-Sim](/paper/p/2612.36361/)에서는 그런 역전의 대가를 볼 수 있다. Digital twin에서는 한 policy가 1%p 앞섰지만 실물에서는 다른 policy가 49%p 앞섰다.

절대값은 별개의 문제다. 여덟 번의 비교 중 일곱 번은 simulation의 success rate가 실물보다 낮았다. 차이가 가장 큰 경우는 GR00T N1.7의 sorting으로, 실물에서는 10번 중 6번, simulation에서는 10번 중 1번 성공했다. Fig. 6의 평균으로 보면 simulation은 Awaken-HI를 6.9%p, 보정에 쓰지 않은 GR00T N1.7을 24.4%p 낮게 평가했다. 그래서 Awaken-HI의 우위는 simulation에서 57.5%p, 실물에서 40.0%p다(필자의 계산). Fig. 6은 policy별 correlation도 따로 보고하는데, 네 task에 대해 Awaken-HI가 0.577, GR00T N1.7이 0.655다. 여덟 쌍을 합친 0.902가 둘보다 높은 것은 두 policy 사이의 큰 격차까지 함께 반영하기 때문이라는 것이 필자의 해석이다. 저자들도 policy 순서가 일치한다고 해서 실물 success rate를 정확히 추정한 것은 아니라고 적었다. [§5.2](https://arxiv.org/pdf/2612.41209v1#page=9)

### 보정으로 확인한 것과 남은 것

Appendix는 offline replay와 closed-loop simulation을 구분해 보고하며, 이 실험들은 zero-shot 비교의 280번에 포함되지 않는다. Closed-loop 행은 이전 버전의 object sorting을 모든 설정에서 같은 초기 상태 78개로 실행한 결과다. [§C.2](https://arxiv.org/pdf/2612.41209v1#page=19) · [§C.3](https://arxiv.org/pdf/2612.41209v1#page=20)

| 환경 | Task 또는 데이터 | 비교 | 결과 |
| --- | --- | --- | --- |
| Offline observation replay, physics 끔 | 기록된 grasp frame 15개, frame과 조건마다 sample 5개 | Linear ACES rendering vs. 기록된 pixel에 맞춘 image processor | Pixel MAE 22.78 → 17.88 intensity level, 왼쪽 손목 궤적 RMSE 11.32 → 17.01 mm. Linear renderer를 유지했다. |
| Closed-loop simulation | 이전 버전의 object sorting, 초기 상태 78개 | 보정한 camera mount vs. 보정하지 않은 mount | 성공 62 → 70회, 실물은 69회. 머그의 수직 투영 오차 1.2 → 17.4 px |
| Closed-loop simulation | 이전 버전의 object sorting, 초기 상태 78개 | 연속한 예측이 action 5개를 공유 vs. 공유 prefix 없음 | 성공 62 → 4회 |
| Closed-loop simulation | 이전 버전의 object sorting, 초기 상태 78개 | 무광 vs. 금속 질감의 손 material | 성공 69 → 61회. 실물 로봇과 맞추려고 금속 질감을 유지했다. |

{% assign replay = page.figures[3] %}{% include paper-figure.html figure=replay lang="ko" %}

처음 두 행은 simulation의 성공 횟수가 실물과 같아질 때까지 simulator를 조정하는 방식이 위험하다는 것을 보여준다. 보정하지 않은 camera mount는 머그의 투영 위치가 1.2 px이 아니라 17.4 px 어긋날 만큼 틀렸는데도 성공 횟수를 실물의 69회와 한 번 차이인 70회로 올렸다. 기록된 pixel에 맞춘 image processor는 rendering을 실제 영상에 더 가깝게 만들었지만, policy가 예측한 손목 궤적은 실제 영상에서의 예측과 더 멀어졌다. 그래서 저자들은 물리 측정값과 replay 진단을 기준으로 보정하고 더 낮은 성공 횟수를 받아들였다. Prefix 행은 배포 시의 timing도 simulator의 일부임을 보여준다. 연속한 두 예측이 공유하는 action 다섯 개를 없애자 78번 중 4번만 성공했다. [Demo2Eval은 inference 중에도 physics를 진행시켜 같은 timing 문제를 따로 측정하고](/paper/p/2612.33436/) rank 지표와 함께 평균 절대 오차를 보고한다. 이 글의 여덟 쌍에 같은 요약을 적용하면 15.6%p인데(필자의 계산), 논문은 이 값을 보고하지 않는다. [§5.1](https://arxiv.org/pdf/2612.41209v1#page=8) · [§C.3](https://arxiv.org/pdf/2612.41209v1#page=20)

## 추가 분석

가져가고 싶은 설계는 reset 없는 rollout과 취소할 수 있는 stage credit의 조합이다. 점수가 trial이 끝난 시점의 장면을 나타내고, stage별 횟수가 고쳐야 할 skill을 짚어 주기 때문이다. 다만 검증의 범위는 대표 수치인 correlation이 주는 인상보다 좁다. 실물 배포용 checkpoint 두 개를 재구성한 작업 공간의 task 여섯 개 중 네 개에서 success rate만으로 비교했으므로, stage score와 나머지 네 method의 leaderboard 순서는 실물에서 확인되지 않았다(§4–5에 대한 필자의 판단).

**한계(저자).** Benchmark가 현재 stage instruction을 제공하므로 policy가 전체 목표를 스스로 나누고 subtask를 바꿀 시점을 정하는 능력은 leaderboard로 알 수 없고, generalization 실험은 주로 초기 위치만 바꾼다. Real-to-sim 비교는 policy 두 개와 task 네 개에 한정되고 모든 task에서 같은 policy가 앞섰으므로, simulation이 success rate가 비슷한 policy를 구분하거나 task에 따른 순위 변화를 재현할 수 있는지는 확인되지 않았다. [§6](https://arxiv.org/pdf/2612.41209v1#page=9)

**한계(필자의 판단).** 실물과 simulation의 group별 success rate는 각각 10번의 trial로 구한 값이므로, Awaken-HI의 sorting과 basket retrieval에서 나온 10%p 차이는 trial 한 번의 차이다. Awaken-RUA는 exploration episode로 개발하고 같은 task의 held-out seed로 평가했으며 논문은 어떤 language model을 썼는지 밝히지 않으므로, 필자는 85.00%를 demonstration으로 학습한 policy와 대등한 조건의 비교가 아니라 이 task들에서 도달할 수 있는 수준의 기준값으로 읽는다. [§C.5](https://arxiv.org/pdf/2612.41209v1#page=22) · [§B.1](https://arxiv.org/pdf/2612.41209v1#page=14)

**확인 제안.** Success rate가 더 가까운 policy 쌍을 하나 더 골라 실물 배포용 checkpoint를 같은 일곱 group에 추가하고, group마다 10번보다 많은 trial을 같은 초기 상태에서 수행하며, 실물 실행도 Table 4의 stage 조건으로 채점한다. 그러면 같은 task 안에서 순서가 뒤집힐 수 있는 조건에서도 simulator가 순서를 유지하는지, success rate뿐 아니라 stage score도 두 환경에서 일치하는지 확인할 수 있다. [§6](https://arxiv.org/pdf/2612.41209v1#page=9) · [§C.5](https://arxiv.org/pdf/2612.41209v1#page=22)
