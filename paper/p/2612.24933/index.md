---
layout: paper-brief
nav_exclude: true
section: paper
title: "HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling"
description: "How does HWM-0 learn robot actions from human video? On six simulated RoboDojo tasks, an external planner raised mean success from 13.67% to 48.37% with the policy fixed."
paper_id: "arxiv:2612.24933"
permalink: /paper/p/2612.24933/
comment_id: "paper-2612.24933"
date: '2026-12-16'
last_modified_at: 2026-12-18
published_on: '2026-12-15'
language: en
comments: true
authors: ["Xinjiang Wang", "Xia Chen", "Zhihao Sun", "Taojun Ding", "Wenhao Hu", "Tingyang Xiao", "Wei Feng", "Yuhan Guo", "Haoyi Jiang", "Yu Zhong", "Wenkang Hu", "Jiawei Li", "Yiwei Jin", "Sicheng Yu", "Mengao Zhao", "Ziang Li", "Chaodong Huang", "Hongyu Xie", "Xinjie Wang", "Sen Wang", "Mengchen Ma", "Zihao Chen", "Zhengmao Sun", "Kun Wu", "Haoran Wang", "Jinchuan Zhang", "Wei Xu", "Ruigang Yang", "Liu Liu", "Zhizhong Su"]
affiliations: ["Horizon Robotics World Model Team"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.24933v1
aliases: ["HWM-0", "Horizon World Model", "HWM-0-VL", "HWM-E2E", "HWM-Agent"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.24933v1
  - label: Project and demonstrations
    url: https://horizonrobotics.github.io/HWM/
  - label: GitHub
    url: https://github.com/HorizonRobotics/HWM
  - label: HandsOn checkpoint
    url: https://huggingface.co/HorizonRobotics/HWM-0-HandsOn/tree/main
summary: "HWM-0 learns shared wrist motions from tracked human hands and robot demonstrations, and predicts what the camera should see next. With the same policy on six simulated RoboDojo tasks, an external planner raised mean success from 13.67% to 48.37%."
summary_ko: "HWM-0는 사람 손의 궤적과 로봇 시연에서 공통된 손목 움직임을 배우고 다음 장면을 함께 예측한다. RoboDojo 시뮬레이션 여섯 과제에서 같은 policy에 외부 planner를 붙이자 평균 성공률이 13.67%에서 48.37%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.generative-modeling, topic.robot-learning, topic.robot-manipulation, topic.embodied-ai, contribution.model, contribution.method, artifact.policy, artifact.training-recipe, modelscope.generalist-model, family.wam, family.world-model, transfer.cross-embodiment-transfer]
featured_tags: [family.wam, datasource.human-video, transfer.cross-embodiment-transfer, agent.subgoal-planning, eefmodel.wuji-hand-2]
conditions:
  - label: "HWM-0-VL · Qwen3.5 architecture initialized from RynnBrain 1.1, then tuned for embodied understanding"
    source: "§§2.2, 3.3, 4.3.1, Table 12, Appendices B and D.1"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, lineage.pretrained, family.vlm, learning.supervised-learning, trainstage.fine-tuning, mechanism.autoregression, objective.next-token-prediction, modality.language, modality.rgb, taskgen.language-modeling, protocol.offline-evaluation, protocol.automated-scoring, metric.task-score]
  - label: "Stage 2 · video prediction with a fixed VLM and Wan 2.2 causal video autoencoder"
    source: "§2.3, Eq. 2, Appendix C, Table 18"
    tags: [methodrole.proposed-method, trainstage.pretraining, taskgen.video-prediction, backbone.dit, fusion.cross-attention, mechanism.flow-matching, objective.velocity-prediction, dataunit.video-clip, modality.rgb, modality.language, cameraview.multi-view, adapt.frozen-backbone]
  - label: "Stage 3 · joint video and action prediction conditioned on the frozen HWM-0-VL"
    source: "§§2.1, 2.4 and 3.3, Eqs. 3–7, Tables 18–19"
    tags: [methodrole.proposed-method, family.action-model, backbone.dit, mechanism.diffusion, mechanism.flow-matching, objective.velocity-prediction, fusion.cross-attention, taskgen.video-prediction, trainstage.co-training, adapt.frozen-backbone, traincoverage.multi-embodiment-training, traincoverage.multi-domain-training, traincoverage.multi-task-training, modality.language, modality.proprioception, modality.rgb, frame.camera-frame, action.cartesian-pose, action.gripper-command, execution.action-chunking, repro.hyperparameters]
  - label: "Egocentric human recordings · video plus validated wrist and hand motion where available"
    source: "Table 1, §3.2, Appendix A.1, Fig. 15, Appendix D.2"
    tags: [datasource.real-world-data, datasource.human-video, resourcerole.training-source, dataunit.trajectory, annotation.action-label, annotation.language-instruction, alignment.cross-embodiment, dataquality.label-quality]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.training-target, stage.training-only]
      - [granularity.end-effector, origin.estimated, frame.camera-frame, use.training-target, stage.training-only]
  - label: "Real robot demonstrations · synchronized views, arm states and commands"
    source: "Table 1, Fig. 3, Appendices A.1–A.2 and C.2"
    tags: [datasource.robot-demonstrations, datasource.real-world-data, dataunit.episode, datasetname.droid, annotation.action-label, alignment.time-synchronized, resourcerole.training-source, modality.proprioception, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
  - label: "Simulated robot trajectories · video and action targets"
    source: "Table 1, §3.3, Appendix C.2"
    tags: [datasource.simulation-data, resourcerole.training-source, dataunit.trajectory, bench.robotwin-2-0, bench.robodojo, annotation.action-label, modality.proprioception]
    sensors:
      - [modality.rgb, origin.simulated, use.training-target, stage.training-only]
  - label: "Control modes · one video pass with reused features or iterative joint updates"
    source: "Appendix D.4"
    tags: [methodrole.proposed-method, inference.multi-step, mechanism.iterative-refinement, acceleration.caching, acceleration.step-reduction, goal.inference-acceleration, goal.precision]
  - label: "UR01 stacking · four open-loop prediction segments for an unseen robot"
    source: "§4.2.3, Fig. 8a"
    tags: [evalenv.offline-replay, execution.open-loop, protocol.open-loop-prediction, protocol.qualitative-demo, taskgen.video-prediction, exposure.zero-shot, unseen.unseen-robot, frame.camera-frame, action.cartesian-pose, object.rigid-object, scenario.tabletop]
  - label: "PiperX clearing a table · four predicted segments in an unseen home"
    source: "§4.2.3, Fig. 8b"
    tags: [evalenv.offline-replay, armcount.bimanual, protocol.open-loop-prediction, protocol.qualitative-demo, taskgen.video-prediction, exposure.zero-shot, unseen.unseen-scene, scenario.in-the-wild]
  - label: "Scaling human hours at fixed robot data · EgoDex, EgoSuite and held-out robot action prediction"
    source: "§4.2.2, Fig. 7a,c, Appendix D.3"
    tags: [dataquality.data-scaling, datasource.human-video, protocol.open-loop-prediction, protocol.offline-evaluation, evalcoverage.multi-embodiment-evaluation, evalenv.offline-replay, goal.generalization]
  - label: "Scaling human hours · simulated RoboDojo and atomic RoboCasa365 tasks seen in training"
    source: "§4.2.2, Fig. 7b, Appendix E.1"
    tags: [dataquality.data-scaling, datasource.human-video, evalenv.simulation, bench.robodojo, bench.robocasa365, protocol.closed-loop-rollout, metric.success-rate, exposure.in-distribution]
  - label: "Scaling human hours · held-out LIBERO-Pro and single-goal InstructMove task variants"
    source: "§4.2.2, Fig. 7d"
    tags: [dataquality.data-scaling, datasource.human-video, evalenv.simulation, bench.libero-pro, exposure.zero-shot, protocol.closed-loop-rollout, metric.success-rate, goal.generalization]
  - label: "World prediction · 50 gripper scenes with original and edited instructions, three conditioning VLMs"
    source: "§4.3.2, Tables 13–14"
    tags: [methodrole.ablation, family.vlm, probe.counterfactual-test, probe.controlled-ablation, ablation.data-matched, evalenv.offline-replay, protocol.offline-evaluation, protocol.automated-scoring, taskgen.video-prediction, modality.language, bench.robodojo, datasource.simulation-data, datasource.real-world-data]
  - label: "World prediction · separately fine-tuned variant on 40 Wuji training scenes"
    source: "§4.3.2, Table 13, Fig. 10c"
    tags: [methodrole.proposed-method, exposure.seen, trainstage.fine-tuning, evalenv.offline-replay, protocol.automated-scoring, taskgen.video-prediction, eef.dexterous-hand, armcount.bimanual]
  - label: "One shared Stage 3 checkpoint · five simulated suites without benchmark-specific post-training"
    source: "§4.2.1, Fig. 6, Appendix E.1"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, metric.task-score, metric.success-rate]
  - label: "RoboDojo · internal HWM-E2E planner and policy jointly post-trained for 42 tasks"
    source: "Fig. 4, Table 2, Table 21, Appendices E.1 and E.3.1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, trainstage.post-training, system.end-to-end-policy, agent.subgoal-planning, scenario.long-horizon, protocol.closed-loop-rollout, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score]
  - label: "RoboDojo · direct full instruction, six selected tasks, Stage 3 policy"
    source: "Table 17, §4.4.3, Appendices E.1 and E.2.1"
    tags: [methodrole.baseline, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, action.cartesian-pose, action.gripper-command, modality.language, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, probe.matched-baseline]
  - label: "RoboDojo · external HWM-Agent with the same Stage 3 policy on six tasks"
    source: "Fig. 4, Table 17, §4.4.3, Appendices E.1 and E.2.1"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, bench.robodojo, armcount.bimanual, topic.agentic-robotics, family.vlm, system.hierarchical-policy, role.planner, role.executor, agent.subgoal-planning, agent.replanning, agent.tool-use, agent.self-verification, scenario.long-horizon, modality.language, action.cartesian-pose, action.gripper-command, ablation.frozen-policy, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "HWM-Agent · physical object organization and tic-tac-toe demonstrations"
    source: "Fig. 13 and project page, Agent-Guided Physical Execution"
    tags: [methodrole.proposed-method, evalenv.real-robot, topic.agentic-robotics, task.pick-and-place, agent.subgoal-planning, agent.replanning, agent.failure-recovery, agent.self-verification, protocol.qualitative-demo, system.hierarchical-policy, modality.language]
  - label: "DROID simulation · InstructMove compositional tasks with subtask and full instructions"
    source: "Table 15, §4.3.3, Appendix E.3"
    tags: [methodrole.proposed-method, evalenv.simulation, datasetname.droid, trainstage.post-training, object.rigid-object, object.articulated-object, task.pick-and-place, scenario.multi-stage, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "Physical DROID · 80 trials on a Panda with a 2F-85 and three cameras"
    source: "§4.4.1, Fig. 11, Appendix F.1, Table 22"
    tags: [methodrole.proposed-method, datasetname.droid, trainstage.post-training, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, eef.parallel-gripper, eefmodel.robotiq-2f-85, task.pick-and-place, object.articulated-object, scenario.tabletop, scenario.multi-stage, modality.language, cameraview.multi-view, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured]
      - [modality.rgb, cameraview.external-camera, origin.measured]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured]
  - label: "Physical DROID · GR00T 1.7, same ten layouts per task"
    source: "Fig. 11, Appendix F.1, Table 22"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, datasetname.droid, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, eefmodel.robotiq-2f-85, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Physical DROID · π0.5, same ten layouts per task"
    source: "Fig. 11, Appendix F.1, Table 22"
    tags: [methodrole.baseline, modelname.pi0-5, datasetname.droid, evalenv.real-robot, armmodel.franka-panda, armcount.single-arm, eefmodel.robotiq-2f-85, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "Physical DROID · MolmoAct2 and Cosmos3-Edge checkpoints on matched layouts"
    source: "Fig. 11, Appendix F.1, Table 22"
    tags: [methodrole.baseline, datasetname.droid, evalenv.real-robot, armmodel.franka-panda, eefmodel.robotiq-2f-85, protocol.closed-loop-rollout, metric.success-rate, metric.task-score]
  - label: "HandsOn · HWM-0 at the 1× and 3× evaluation horizons, 50 tasks"
    source: "Table 11, Appendices E.1–E.3, Tables 20–21"
    tags: [methodrole.proposed-method, topic.dexterous-manipulation, topic.contact-rich-manipulation, bench.handson, sim.physx, evalenv.simulation, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, action.cartesian-pose, action.joint-position, trainstage.post-training, adapt.module-addition, task.tool-use, object.sustained-contact, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "HandsOn release defaults · 48 predicted steps, 30 executed, head and wrist views"
    source: "HorizonRobotics/HWM-0-HandsOn config.json, commit cb8c6d8, interface and model.sample_defaults"
    tags: [methodrole.proposed-method, bench.handson, sim.physx, evalenv.simulation, cameraview.multi-view, execution.action-chunking, execution.receding-horizon, release.open-weights, access.public-download, repro.hyperparameters]
    sensors:
      - [cameraview.head-camera, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input]
  - label: "HandsOn · OpenWAM under both time limits"
    source: "Table 11, Appendix E.1"
    tags: [methodrole.baseline, family.wam, bench.handson, sim.physx, evalenv.simulation, armcount.bimanual, eefmodel.wuji-hand, metric.success-rate]
  - label: "HandsOn · π0.5 under both time limits"
    source: "Table 11, Appendix E.1"
    tags: [methodrole.baseline, modelname.pi0-5, bench.handson, sim.physx, evalenv.simulation, armcount.bimanual, eefmodel.wuji-hand, metric.success-rate]
  - label: "Physical Tianji arms with Wuji Hand 2 · three separately adapted task policies"
    source: "§4.4.2, Fig. 12, Table 16, Appendix F.2"
    tags: [methodrole.proposed-method, topic.dexterous-manipulation, topic.contact-rich-manipulation, evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, collectionmethod.teleoperation, datasource.robot-demonstrations, trainstage.fine-tuning, traincoverage.single-task-training, action.joint-position, task.folding, task.insertion, object.deformable-object, object.sustained-contact, scenario.multi-stage, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "DexJoCo · randomized placements with single and paired Allegro hands"
    source: "Table 10, Appendix E.1, Table 20"
    tags: [methodrole.proposed-method, topic.dexterous-manipulation, evalenv.simulation, sim.mujoco, bench.dexjoco, armcount.single-arm, armcount.bimanual, armmodel.franka-panda, eef.dexterous-hand, eefmodel.allegro-hand, action.cartesian-pose, action.joint-position, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Bench2Dex · 26 task and robot pairings with geometric and visual perturbations"
    source: "Table 9, Appendix E.1, Table 20"
    tags: [methodrole.proposed-method, topic.dexterous-manipulation, evalenv.simulation, bench.bench2dex, armcount.bimanual, eef.dexterous-hand, ablation.vision-only, action.cartesian-pose, action.joint-position, robust.visual-shift, robust.object-perturbation, protocol.closed-loop-rollout, evalcoverage.multi-embodiment-evaluation, metric.success-rate]
  - label: "RoboTwin 2.0 · clean demonstrations followed by clean and randomized bimanual scenes"
    source: "Table 6, Appendices E.1 and E.3"
    tags: [methodrole.proposed-method, bench.robotwin-2-0, evalenv.simulation, trainstage.post-training, armcount.bimanual, object.clutter, robust.visual-shift, action.joint-position, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboLab-120 · default instructions on 120 simulated Panda tasks"
    source: "Table 4, Appendices E.1–E.3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, eefmodel.robotiq-2f-85, armcount.single-arm, action.joint-position, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "RoboCasa365 · seen and unseen task combinations with a mobile Panda"
    source: "Table 5, Appendices E.1–E.3"
    tags: [methodrole.proposed-method, bench.robocasa365, evalenv.simulation, embodiment.mobile-manipulator, armmodel.franka-panda, task.mobile-manipulation, armcount.single-arm, trainstage.post-training, action.cartesian-delta, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Mind2Act World · Clean and Random across 30 simulated bimanual tasks"
    source: "Table 3, Appendices E.1–E.3"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, armcount.bimanual, action.joint-position, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
figures:
  - image: /paper/p/2612.24933/images/hwm-architecture.png
    alt:
      en: "HWM-0 branches for language and vision, future video, and actions, with an attention mask and a diagram aligning their clocks."
      ko: "HWM-0의 언어·시각 이해, 미래 영상, action 예측 경로와 각 경로가 읽는 token 및 시간축 정렬 방식."
    caption:
      en: "Read the Action row in the upper right. It can use the instruction and the current and future video features. History reaches the action branch through the video transformer. The lower panel puts video keys and action queries on a common time axis."
      ko: "오른쪽 위 Action 행을 보면 지시와 현재·미래 영상의 feature를 읽을 수 있다. 과거 관측은 video transformer를 거쳐 action 예측에 영향을 준다. 아래 그림은 video key와 action query의 시간축을 맞추는 과정이다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.24933v1#page=4
  - image: /paper/p/2612.24933/images/hwm-zero-shot.jpg
    alt:
      en: "Predicted and recorded gripper paths for a UR01 stacking blue cubes and a PiperX clearing a table in a home."
      ko: "파란 블록을 쌓는 UR01과 가정집에서 식탁을 치우는 PiperX의 gripper 궤적 예측과 기록."
    caption:
      en: "In panel a, compare the gold predicted path with the teal recording from the same initial view. The authors match frames by gripper position. In panel b, the left gripper moves away while the other stays near the objects."
      ko: "a에서 같은 장면으로 출발한 금색 예측 궤적과 청록색 실측 궤적을 비교하자. 저자들은 gripper 위치가 비슷한 프레임끼리 맞췄다. b에서는 왼쪽 gripper가 물러나는 동안 다른 쪽은 물체 곁에 머문다."
    locator: "Fig. 8 · PDF p. 21"
    source: https://arxiv.org/pdf/2612.24933v1#page=21
  - image: /paper/p/2612.24933/images/hwm-planners.png
    alt:
      en: "An internal VLM planner trained together with HWM-0 on the left and an external agent monitoring execution on the right."
      ko: "왼쪽은 HWM-0와 함께 학습하는 내부 VLM planner, 오른쪽은 실행을 확인하고 다시 계획하는 외부 agent."
    caption:
      en: "Follow the two arrows into HWM-0. The left planner uses a supplied task procedure. The right agent invokes skills through language. For the six-task comparison, Table 17 specifies a fixed Stage 3 checkpoint in both conditions."
      ko: "HWM-0로 향하는 두 화살표를 따라가 보자. 왼쪽 planner는 주어진 작업 절차를 참고하고 오른쪽 agent는 말로 동작을 지시한다. 표 17의 여섯 과제에서는 두 비교 조건 모두 같은 Stage 3 checkpoint를 사용했다."
    locator: "Fig. 4 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.24933v1#page=12
  - image: /paper/p/2612.24933/images/hwm-scaling.png
    alt:
      en: "Action prediction errors and simulated rollout success for five amounts of egocentric video, from about 2,000 to 100,000 hours."
      ko: "사람의 1인칭 영상을 약 2천 시간부터 10만 시간까지 다섯 단계로 늘렸을 때의 action 예측 오차와 시뮬레이션 성공률."
    caption:
      en: "Lower is better on the left, higher on the right. Compare the last three purple points in panel d with the continuing improvement in panel b. InstructMove tests new task variants, while the two benchmarks in b contributed robot demonstrations."
      ko: "왼쪽은 낮을수록, 오른쪽은 높을수록 좋다. d의 마지막 보라색 점 세 개를 b에서 계속 오르는 두 곡선과 비교하자. InstructMove에서는 새로운 과제 변형을 시험했고, b의 두 benchmark에서는 로봇 시연을 학습에 사용했다."
    locator: "Fig. 7 · PDF p. 19"
    source: https://arxiv.org/pdf/2612.24933v1#page=19
  - image: /paper/p/2612.24933/images/hwm-droid.jpg
    alt:
      en: "Progress bars and success markers for five policies on eight physical DROID tasks, with a photograph of each setup."
      ko: "실물 DROID 여덟 과제의 장면과 다섯 policy의 progress score 막대 및 success rate 표시."
    caption:
      en: "Look at the blue bar for Object Sorting. Its height gives 72% progress and the mark at the bottom gives zero completed trials. The two summary columns at the top use different scales."
      ko: "Object Sorting의 파란 막대 높이는 progress score 72%이고 맨 아래 표시는 완수한 시도가 0회라는 뜻이다. 맨 위 요약의 두 열은 눈금 범위가 서로 다르다."
    locator: "Fig. 11 · PDF p. 26"
    source: https://arxiv.org/pdf/2612.24933v1#page=26
---

## At a Glance

- **Problem.** A video of a person stacking blocks shows where the hand moves. The recording may have no commands a robot can execute, and two robots may need different joint motions to follow the same path.
- **Contribution.** HWM-0 learns to anticipate an interaction from the instruction and the scene. It can use a tracked human wrist to supervise the same motion channels as a robot gripper.
- **Novelty.** An action transformer reads intermediate features of the predicted video. It predicts wrist poses in a common camera frame and hand opening on a shared scale, adding finger joint outputs where needed.
- **Evidence.** Holding the robot dataset fixed, increasing human video from roughly 2,000 to 100,000 hours raised RoboDojo success from 5.45% to 16.48%. A separate experiment on six tasks raised success from 13.67% to 48.37% by adding a planner to a fixed policy.
- **Limitation.** The planner comparison ran in simulation. On a physical Panda with a DROID-adapted policy, HWM-0 earned 72% progress on Object Sorting and finished none of ten trials.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### What crosses from one arm to another when stacking two cubes?

In the first frame of Figure 8a, a gripper on the left holds a blue cube. Another blue cube sits near the center of the table. The instruction asks for a stack. The recording shows a UR01, an arm absent from the joint training stage. The camera angle is familiar. The experiment starts with the recorded image and end-effector state and asks HWM-0 to predict both the scene and the motion that would bring the cubes together. [Section 4.2.3](https://arxiv.org/pdf/2612.24933v1#page=20)

The **end effector** (EEF) is the part of the arm that handles the object. Using its fingertips as a reference would make a stationary hand appear to move whenever it closed. HWM-0 puts the origin at the base of the robot end effector or at the human wrist. It aligns the local axes and expresses every future pose in the main camera frame at the start of that prediction. Even if the camera moves, this reference stays fixed for the entire sequence of predicted movements, called an action chunk. Each side gets three coordinates in meters, the first two columns of a rotation matrix and one opening value. Human thumb-to-index distance and gripper jaw separation both map onto a scale from −1 to +1. Two sides give 20 values per step. [Section 2.4, Eqs. 4–5](https://arxiv.org/pdf/2612.24933v1#page=7) · [Appendix D.2](https://arxiv.org/pdf/2612.24933v1#page=46)

For the cube example, the vision-language model (VLM) encodes the instruction with the current image. Both diffusion transformers (DiTs) read its hidden states in all 32 blocks. The video DiT also takes a compressed history when available. The Wan 2.2 causal video autoencoder compresses images into numerical features called latents. HWM-0 keeps the oldest and current latents at the finest scale and packs intervening observations more densely. This gives the video branch evidence about which way the gripper has been moving. [Figure 2](https://arxiv.org/pdf/2612.24933v1#page=4) · [History packing, Eq. 3](https://arxiv.org/pdf/2612.24933v1#page=7)

Each action chunk spans 1.6 seconds. The video branch predicts eight future frames at 5 Hz in latent space. The action branch starts with a clean state token and 48 noisy action tokens at 30 Hz. In 24 of the 32 blocks, action queries can read current and future visual features at the same depth. The model converts a video timestamp in seconds to an action position by multiplying by 30. A visual feature at 0.8 seconds, for example, lines up with step 24. The video branch carries information from earlier images into those features. The action branch has no direct access to the packed history tokens. [Eq. 6](https://arxiv.org/pdf/2612.24933v1#page=8) · [Table 18 and Appendix D.1](https://arxiv.org/pdf/2612.24933v1#page=45)

After the first 1.6 seconds, HWM-0 starts the next segment from its own final image and predicted end-effector state. It repeats this procedure for four segments in total, covering 6.4 seconds. The generated arm looks like a Piper and takes longer than the recorded UR01 to get over the target. Still, the projected path follows the generated gripper toward the center. The authors match frames by gripper position, so two panels can show the arms at the same location at different times. No new measurement from a moving UR01 corrects the prediction. Whether a physical stack would stand after release remains untested here. [Prediction protocol](https://arxiv.org/pdf/2612.24933v1#page=20) · [Figure 8](https://arxiv.org/pdf/2612.24933v1#page=21)

{% assign transfer = page.figures[1] %}{% include paper-figure.html figure=transfer lang="en" %}

### How a human video supplies training targets

Of 108,155.40 hours, 98,904.64 come from people wearing cameras, 7,029.42 from real robots and 2,221.34 from simulation. For a wearable recording with 3D hand tracks, the authors project joints back into the image to check agreement with 2D detections. They also screen for jumps in the wrist and head trajectories. A validated track supplies shared action targets. A clip with only visual supervision can still teach future appearance. [Table 1](https://arxiv.org/pdf/2612.24933v1#page=9) · [Appendix A.1](https://arxiv.org/pdf/2612.24933v1#page=37)

The first of three training stages teaches the VLM what a movement means. Consider frame 54 of an AgiBot packing demonstration. The image shows the right gripper holding a metal ingot. Frames 0–81 belong to pickup and frames 82–277 to placement in a foam tray. The first segment supplies the subtask label and the outcome that the ingot clears the table. This distinction lets a question about the current grasp and a question about the eventual effect have different supervision at the same frame. The authors fine-tune a Qwen3.5-based RynnBrain 1.1 model with token cross-entropy on annotated responses. [Appendix B.1](https://arxiv.org/pdf/2612.24933v1#page=40) · [Eq. 1](https://arxiv.org/pdf/2612.24933v1#page=5)

Stage 2 updates only the video DiT by predicting the future video latents. In the multi-view training layout, a 320 × 256 main view sits above two 160 × 128 auxiliary views. A missing view is filled with black pixels. [Stage 2 inputs](https://arxiv.org/pdf/2612.24933v1#page=43)

Stage 3 starts from that video checkpoint, adds a fresh action DiT and freezes the VLM. For each modality, training independently samples Gaussian noise ε and a noise level τ. It mixes a clean target Y with noise as (1 − τ)Y + τε and asks the network to predict the velocity ε − Y. This training method is called flow matching. The two mean squared errors carry equal weight, with missing targets, inactive channels and padding masked out. At inference the model follows the learned fields from noise toward the video and action samples. Even though the video stream never reads action tokens, action error can update its features during joint training. [Eq. 2](https://arxiv.org/pdf/2612.24933v1#page=6) · [Eq. 7](https://arxiv.org/pdf/2612.24933v1#page=8) · [Appendix D.1](https://arxiv.org/pdf/2612.24933v1#page=45)

The direction of attention differs in [Atom-0.5, where future video and action tokens can read each other](/paper/p/2612.15177/). HWM-0 can run the video predictor alone before bringing in any robot action labels. In the main Stage 3 schedule the last 50,000 of approximately 188,000 updates use only robot data. The fraction of human hours in the archive therefore tells us little about the final mix of updates. [Asymmetric attention](https://arxiv.org/pdf/2612.24933v1#page=5) · [Table 19](https://arxiv.org/pdf/2612.24933v1#page=46)

### Which part of a prediction reaches a controller?

For a gripper, the executor can transform each predicted wrist pose into the controller frame, compensate for the offset to the control point and use inverse kinematics if needed. A multi-finger hand also needs joint targets. During adaptation, a robot-specific projection adds the native signals to the shared action embedding. Two heads read the same transformer states, one predicting the shared motion and one the robot-specific commands. For control the fast mode reuses features from a single video denoising step as actions are refined. The iterative mode refines both streams. Both can skip decoding the video into RGB. [Appendix D.4](https://arxiv.org/pdf/2612.24933v1#page=47) · [Table 20](https://arxiv.org/pdf/2612.24933v1#page=49)

The released HandsOn configuration gives a concrete example. It specifies head and two wrist views, 20 shared values plus 40 finger targets per step, and 30 execution steps out of a 48-step prediction. At 30 Hz that leaves 18 steps of the prediction when the first second of commands ends. This is a setting for that simulation checkpoint. The report gives no common interval for refreshing the observation or measured policy call rate across the physical robots. [HandsOn configuration, revision cb8c6d8](https://huggingface.co/HorizonRobotics/HWM-0-HandsOn/blob/cb8c6d89300992772592974738df8619a0619099/config.json)

## Evidence

### Can the same policy finish more tasks with different instructions?

In a physical tic-tac-toe demonstration, an external agent reads the board, chooses a move and tells HWM-0 which pick-and-place action to perform. After the robot acts, the agent checks the new image. It advances to the next subtask if one remains, or revises the instruction and retries if the move failed. The authors show this loop and a second demonstration sorting objects by category. They report the controlled comparison in RoboDojo simulation, using a bimanual ARX X5 in Isaac Sim. [Figure 13](https://arxiv.org/pdf/2612.24933v1#page=29) · [Authors’ execution loop](https://horizonrobotics.github.io/HWM/#agent-execution) · [Appendix E.1](https://arxiv.org/pdf/2612.24933v1#page=47)

Both conditions in Table 17 use the same Stage 3 checkpoint on six selected RoboDojo tasks without task-specific post-training. The direct policy receives the full instruction. HWM-Agent selects and updates subtask instructions using visual feedback. The benchmark awards partial credit as a progress score (PS) out of 100 and records full completion as the success rate (SR). Each task contributes equally to the average. Table 17 does not give separate trial counts for this comparison. [Section 4.4.3 and Table 17](https://arxiv.org/pdf/2612.24933v1#page=28)

| RoboDojo simulation | Direct SR | Agent SR | PS, direct → agent | Agent tokens per episode |
| --- | ---: | ---: | ---: | ---: |
| Classify Objects | 0% | 36% | 7.80 → 49.60 | 380,000 |
| Organize Table | 6% | 22.20% | 51.00 → 69.40 | 320,000 |
| Cover Blocks | 16% | 76% | 18.90 → 79.40 | 200,000 |
| Match and Pick from Conveyor | 26% | 70% | 26.00 → 70.00 | 160,000 |
| Stack Blocks by Language | 34% | 64% | 41.60 → 66.80 | 100,000 |
| Solve Equation | 0% | 22% | 0.00 → 22.00 | 80,000 |
| Six-task mean | 13.67% | 48.37% | 24.22 → 59.53 | 210,000 |

Cover Blocks gains 60 percentage points, and the overall gain is 34.70 points. The intervention combines choosing subtasks, monitoring and replanning at a cost of about 210,000 agent tokens per episode on average. The table leaves their individual contributions unresolved.

This result cannot establish that the agent beats the **40.89%** reported elsewhere for HWM-E2E. That system jointly trains an internal planner and policy for 50,000 additional steps with a supplied procedure. Its evaluation covers 42 tasks and weights five categories equally. The reference protocol uses 50 episodes per task per seed across three seeds. [Table 2](https://arxiv.org/pdf/2612.24933v1#page=14) · [Table 21 and Appendix E.3.1](https://arxiv.org/pdf/2612.24933v1#page=50)

{% assign planners = page.figures[2] %}{% include paper-figure.html figure=planners lang="en" %}

The authors also tested whether predicted videos respond to a change of target. They paired each of 30 simulated RoboDojo scenes and 20 physical AgileX recordings with the original instruction and one naming a different visible object. The acting arm could change with the target. They trained separate generators with the same architecture, initialization, data and optimization, changing the conditioning VLM. On the 50 original instructions, Qwen3.5, RynnBrain 1.1 and HWM-0-VL scored 96%, 96% and 94%. On the 50 edits, they scored 60%, 70% and 86%. A Qwen-72B judge checked the operation, arm and target in the predicted motion. A correct attempt qualified even if the object never reached its destination. [Scoring](https://arxiv.org/pdf/2612.24933v1#page=23) · [Controls](https://arxiv.org/pdf/2612.24933v1#page=24) · [Table 14](https://arxiv.org/pdf/2612.24933v1#page=25)

### How far does additional human video carry over?

Five separate Stage 3 runs start from the same Stage 2 video weights, hold robot data fixed and use roughly 2,000 to 100,000 hours of human video. Each runs for about one epoch on its own mixture, so larger mixtures also allow more training. These checkpoints differ from the shared release checkpoint. On recorded robot actions from PiperX in new scenes and the unseen KUKA and Flexiv arms, pooled normalized mean squared error falls from 0.0625 to 0.0509. It already reaches 0.0511 at 50,000 hours. [Figure 7 and protocol](https://arxiv.org/pdf/2612.24933v1#page=19) · [Appendix D.3](https://arxiv.org/pdf/2612.24933v1#page=46)

In closed-loop simulation, RoboDojo success rises from 5.45% to 16.48% and RoboCasa365 atomic success from 33.67% to 40.89%. Both supplied robot demonstrations. On six single-goal tasks with unseen variants in InstructMove, with 50 trials each, mean success rises from 37.33% to 54% by 20,000 hours, stays at 54% at 50,000 and ends at 53%. Gains on familiar tasks continue after this held-out measure levels off. [Section 4.2.2](https://arxiv.org/pdf/2612.24933v1#page=20)

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="en" %}

### What counts as finishing on hardware?

The physical DROID test uses a seven-joint Franka Panda, a Robotiq 2F-85 gripper, two external ZED 2 cameras and a wrist-mounted ZED Mini. All five policies start from the same ten layouts per task. Retries consume the remaining time, and a timeout counts as failure. HWM-0 received 20,000 DROID post-training steps. Its mean progress exceeded GR00T 1.7 by 8.36 percentage points, yet it completed two fewer trials. [Figure 11](https://arxiv.org/pdf/2612.24933v1#page=26) · [Appendix F.1](https://arxiv.org/pdf/2612.24933v1#page=50)

| Physical DROID, matched layouts | HWM-0 progress | HWM-0 finished | GR00T 1.7 progress | GR00T 1.7 finished |
| --- | ---: | ---: | ---: | ---: |
| Dish Clearing | 79% | 4/10 | 61% | 3/10 |
| Object Sorting | 72% | 0/10 | 77% | 4/10 |
| Place and Close | 73% | 0/10 | 60% | 1/10 |
| All eight tasks | 75.75% | 28/80 | 67.39% | 30/80 |

On Object Sorting, red objects belong in the right container and the blue object goes in the left. The order is flexible. A trial can earn milestone credit and still leave the assignment incomplete when time expires. The reported 72% averages that credit over ten trials. The report leaves open which placements failed. In Place and Close, order matters because placement has to precede drawer closure. All four completed HWM-0 trials across these three compositional tasks came from Dish Clearing. [Table 22 and task instructions](https://arxiv.org/pdf/2612.24933v1#page=51)

{% assign droid = page.figures[4] %}{% include paper-figure.html figure=droid lang="en" %}

In HandsOn simulation, PhysX models two ROKAE AR5-08 arms with first-generation Wuji hands. Here the authors post-train a multi-task policy for 50,000 steps. At 100 trials per task over 50 tasks, HWM-0 reaches 43.0% against OpenWAM at 29.1% when given three times each task’s 75th-percentile expert duration. At the unscaled limit HWM-0 reaches 27.2%, and the nearest competitor changes to π0.5 at 14.6%. [Table 11](https://arxiv.org/pdf/2612.24933v1#page=18) · [HandsOn protocol](https://arxiv.org/pdf/2612.24933v1#page=48) · [Table 21](https://arxiv.org/pdf/2612.24933v1#page=50)

On hardware, two seven-joint Tianji arms each carry a 20-DoF Wuji Hand 2. Both arms and hands receive joint targets. The authors fine-tune a separate policy for 20,000 steps per task with three hours of teleoperation for ironing and folding and six hours each for hanging clothes and installing a bulb. The policies finish 16/20, 17/20 and 6/20 trials respectively. Bulb installation requires selecting the bulb, aligning it, screwing it in and switching on the light. All five scored stages must pass. Four of ten medium-bulb trials succeed, as do two of ten trials split evenly between small and large bulbs. [Table 16](https://arxiv.org/pdf/2612.24933v1#page=28) · [Appendix F.2](https://arxiv.org/pdf/2612.24933v1#page=51)

## Further Analysis

The useful design choice for learning from human video is to keep a wrist trajectory comparable across hands while letting a separate head learn what each finger must do. The authors identify articulation and contact as information that pose and opening alone cannot express. [Section 5](https://arxiv.org/pdf/2612.24933v1#page=29)

**Limitation (my reading).** The comparison on six tasks leaves open how much the agent gains from checking the outcome of a move once it has chosen a subtask. [Table 17](https://arxiv.org/pdf/2612.24933v1#page=28)

**Proposed check.** Keeping the Cover Blocks layouts, policy, initial subtask list and time limit fixed, measure premature transitions and final success with and without visual replanning.

### Related Papers

- [What scaling human video changes for Isaac 0.5](/paper/p/2612.07098/)
- [How DexWAM learns from first-person video and robot actions](/paper/p/2612.09718/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 사람이 블록을 쌓는 영상을 보면 손이 어디로 가는지 알 수 있다. 로봇에 보낼 명령은 영상에 없을 수 있고, 같은 궤적을 따르는 데 필요한 관절 움직임도 로봇마다 다르다.
- **기여.** HWM-0는 지시와 장면을 보고 다음에 어떤 상호작용이 일어날지 예측한다. 사람 손목을 추적할 수 있으면 로봇 gripper와 같은 좌표계에서 움직임을 학습한다.
- **Novelty.** Action transformer가 미래 영상을 생성하는 중간 단계의 feature를 읽는다. 손목 자세와 손이 벌어진 정도는 공통으로 예측하고, 각 손가락의 관절각이 필요한 로봇에는 전용 출력을 추가한다.
- **검증.** 로봇 데이터는 그대로 두고 사람 영상을 약 2천 시간에서 10만 시간으로 늘리자 RoboDojo 성공률이 5.45%에서 16.48%로 올랐다. 별도로 여섯 과제에서 같은 policy에 외부 planner를 붙이자 13.67%에서 48.37%로 올랐다.
- **한계.** Planner의 효과를 비교한 환경은 시뮬레이션이다. DROID 데이터로 추가 학습한 policy를 실물 Panda에서 평가한 결과, Object Sorting의 progress score는 72%였지만 열 번 중 한 번도 끝까지 성공하지 못했다.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 파란 블록 두 개를 쌓을 때 로봇이 바뀌어도 남는 것은 무엇일까?

그림 8a의 첫 장면을 보면 왼쪽의 gripper가 파란 블록 하나를 쥐고 있다. 다른 파란 블록은 테이블 한가운데에 놓여 있다. 지시는 두 블록을 포개라는 것이다. 영상 속 UR01은 영상과 action을 함께 학습한 단계에서 본 적 없는 로봇이다. 카메라 각도는 모델에 익숙하다. 저자들은 녹화한 첫 이미지와 당시 end effector의 상태를 HWM-0에 주고, 두 블록을 포개려면 팔이 어떻게 움직이고 장면은 어떻게 바뀔지 함께 예측하게 했다. [4.2.3절](https://arxiv.org/pdf/2612.24933v1#page=20)

**End effector(EEF)**는 로봇 팔 끝에서 물체를 다루는 부분이다. 손끝을 기준점으로 잡으면 손목을 가만히 두고 손가락만 오므려도 손 전체의 위치가 달라진 것처럼 보인다. HWM-0는 사람의 손목과 로봇의 EEF 밑동을 각각 원점으로 잡고 두 좌표계의 축 방향을 맞춘다. 앞으로 움직일 위치와 자세는 모두 예측을 시작한 순간의 주 카메라 좌표계로 나타낸다. 도중에 카메라가 움직여도 한 번에 예측한 동작 묶음인 action chunk 안에서는 기준이 그대로다. 한쪽에 미터 단위 위치 세 값, 회전행렬의 첫 두 열 여섯 값, 손이 벌어진 정도 한 값을 쓴다. 사람은 엄지와 검지 끝 사이 거리, gripper는 두 턱 사이 거리를 −1에서 +1로 맞춘다. 양쪽을 합치면 한 시점에 20개 값이 된다. [2.4절 식 4–5](https://arxiv.org/pdf/2612.24933v1#page=7) · [부록 D.2](https://arxiv.org/pdf/2612.24933v1#page=46)

블록을 쌓는 예로 돌아가면 vision-language model(VLM)이 현재 이미지와 지시를 함께 읽는다. 영상과 action을 담당하는 두 diffusion transformer(DiT)는 각각 32개 block 모두에서 VLM의 hidden state를 참조한다. 과거 관측이 있으면 video DiT는 압축한 이력도 받는다. Wan 2.2의 causal video autoencoder가 이미지를 압축해 latent라는 수치 표현으로 바꾼다. HWM-0는 가장 오래된 장면과 현재 장면의 latent를 가장 높은 해상도로 남기고 중간 장면은 여러 시점을 묶어 압축한다. Gripper가 어느 방향으로 움직여 왔는지 판단할 단서가 여기에 담긴다. [그림 2](https://arxiv.org/pdf/2612.24933v1#page=4) · [관측 이력 압축, 식 3](https://arxiv.org/pdf/2612.24933v1#page=7)

Action chunk의 길이는 1.6초다. 영상 쪽은 5 Hz로 미래 여덟 프레임을 latent 공간에서 예측한다. Action 쪽은 노이즈가 없는 현재 상태 token 하나와 30 Hz 간격으로 놓인 noisy action token 48개로 시작한다. 32개 block 중 24개에서 action query가 같은 깊이의 현재·미래 영상 feature를 읽을 수 있다. 이때 초 단위로 표시한 영상 시점에 30을 곱해 action의 시간축과 맞춘다. 예를 들어 0.8초 뒤의 feature는 24번째 동작에 대응한다. 과거 장면의 정보는 video DiT를 거쳐 이 feature에 반영된다. Action 쪽에서 압축한 이력 token을 직접 읽는 경로는 없다. [식 6](https://arxiv.org/pdf/2612.24933v1#page=8) · [표 18과 부록 D.1](https://arxiv.org/pdf/2612.24933v1#page=45)

첫 1.6초 구간이 끝나면 HWM-0는 스스로 예측한 마지막 이미지와 EEF 상태를 다음 구간의 시작점으로 쓴다. 이렇게 네 구간을 이어 총 6.4초를 예측한다. 생성된 팔은 Piper를 닮았고, 목표 블록 위로 이동하는 데 실제 녹화된 UR01보다 오래 걸린다. 그래도 예측한 EEF 궤적을 화면에 투영하면 생성된 gripper가 테이블 중앙으로 향하는 경로를 따라간다. 저자들은 gripper 위치를 기준으로 프레임을 맞춰 두 팔이 서로 다른 시각에 같은 위치에 이르는 모습도 나란히 볼 수 있게 했다. UR01이 실제로 움직이는 동안 새로 측정한 값으로 예측을 교정하는 단계는 없다. 실물에서 손을 놓고 나서도 두 블록이 포개진 채로 유지될지는 이 사례로 알 수 없다. [예측 절차](https://arxiv.org/pdf/2612.24933v1#page=20) · [그림 8](https://arxiv.org/pdf/2612.24933v1#page=21)

{% assign transfer = page.figures[1] %}{% include paper-figure.html figure=transfer lang="ko" %}

### 사람 영상에서 어떤 정답을 얻을 수 있나?

전체 108,155.40시간 중 사람이 착용한 카메라로 찍은 영상이 98,904.64시간, 실물 로봇이 7,029.42시간, 시뮬레이션이 2,221.34시간이다. 사람 손의 3D 궤적이 있으면 관절을 이미지에 다시 투영해 화면에서 검출한 2D 손 위치와 일치하는지 본다. 손목과 머리의 궤적이 갑자기 튀는 구간도 확인한다. 이렇게 검증한 궤적은 공통 action을 학습할 때 정답이 된다. 영상만 있는 구간도 다음 장면의 모습을 배우는 데 쓸 수 있다. [표 1](https://arxiv.org/pdf/2612.24933v1#page=9) · [부록 A.1](https://arxiv.org/pdf/2612.24933v1#page=37)

세 학습 단계 중 첫 번째는 움직임의 의미를 VLM에 가르친다. AgiBot이 금속 덩어리를 포장하는 시연의 54번 프레임을 보자. 오른쪽 gripper가 금속 덩어리를 쥔 상태다. 0–81번 프레임은 집어 드는 구간이고 82–277번은 완충재로 만든 트레이에 옮겨 놓는 구간이다. 첫 구간의 주석에는 지금 할 일이 물체를 들어 올리는 것이고, 그 결과 물체가 테이블에서 떨어져 올라온다고 적혀 있다. 같은 프레임을 보여 줘도 지금 무엇을 쥐고 있는지 묻는 질문과 이 동작이 끝나면 무엇이 달라지는지 묻는 질문의 정답을 따로 만들 수 있다. 저자들은 Qwen3.5 구조를 쓰는 RynnBrain 1.1에서 시작해 정답 문장의 token별 cross-entropy를 줄이도록 fine-tuning한다. [부록 B.1](https://arxiv.org/pdf/2612.24933v1#page=40) · [식 1](https://arxiv.org/pdf/2612.24933v1#page=5)

Stage 2에서는 미래 영상의 latent를 예측하도록 video DiT만 업데이트한다. 여러 카메라의 영상을 함께 학습할 때는 320 × 256 크기의 주 카메라 이미지 아래에 160 × 128 이미지 두 장을 나란히 놓는다. 없는 카메라의 자리는 검은색으로 채운다. [Stage 2 입력](https://arxiv.org/pdf/2612.24933v1#page=43)

Stage 3에서는 이 video checkpoint에 새로 초기화한 action DiT를 붙이고 VLM은 고정한다. 영상과 action 각각에 대해 Gaussian noise ε와 노이즈 수준 τ를 독립적으로 뽑아 정답 Y와 섞은 (1 − τ)Y + τε를 만든다. 모델이 예측할 값은 이 경로의 속도 ε − Y다. 이렇게 경로의 속도를 학습하는 방법을 flow matching이라 한다. 정답이 없는 위치, 쓰지 않는 제어 채널, 길이를 맞추기 위한 padding을 제외하고 영상과 action의 평균제곱오차에 같은 가중치를 준다. Inference에서는 학습한 속도장을 따라 노이즈에서 영상과 action을 복원한다. 영상 쪽이 action token을 읽지 않아도 함께 학습하는 동안에는 action 오차가 영상 feature를 만드는 가중치까지 바꿀 수 있다. [식 2](https://arxiv.org/pdf/2612.24933v1#page=6) · [식 7](https://arxiv.org/pdf/2612.24933v1#page=8) · [부록 D.1](https://arxiv.org/pdf/2612.24933v1#page=45)

이 방향을 [미래 영상과 action token이 서로를 참조하는 Atom-0.5](/paper/p/2612.15177/)와 비교해 볼 수 있다. HWM-0에서는 로봇 action label을 추가하기 전에도 영상 예측 경로를 독립적으로 실행할 수 있다. 기본 Stage 3 학습 일정은 총 약 188,000 step이고 마지막 50,000 step에는 로봇 데이터만 쓴다. 원본 영상에서 사람 영상의 시간 비중이 높더라도 학습 막바지에 어떤 데이터를 얼마나 쓰는지는 별도로 확인해야 한다. [비대칭 attention](https://arxiv.org/pdf/2612.24933v1#page=5) · [표 19](https://arxiv.org/pdf/2612.24933v1#page=46)

### 예측한 동작 중 실제로 제어기에 보내는 부분은 어디까지일까?

Gripper를 제어할 때는 손목 자세를 제어기 좌표계로 바꾸고 손목과 제어 기준점 사이의 오프셋을 보정한다. 필요하면 inverse kinematics로 관절각을 구한다. 다지손에는 손가락별 관절 목표값도 필요하다. 로봇에 맞춰 추가 학습할 때 전용 projection이 해당 로봇의 제어 신호를 공통 action embedding에 더한다. 같은 transformer의 hidden state를 두 출력부가 받아 한쪽은 공통 동작을, 다른 쪽은 로봇별 명령을 예측한다. 빠른 제어 모드에서는 영상 denoising을 한 번만 하고 이때 얻은 feature를 action을 다듬는 내내 재사용한다. 반복 모드에서는 영상과 action을 함께 다듬는다. 두 모드 모두 영상을 RGB로 복원하는 과정은 생략할 수 있다. [부록 D.4](https://arxiv.org/pdf/2612.24933v1#page=47) · [표 20](https://arxiv.org/pdf/2612.24933v1#page=49)

저자들이 공개한 HandsOn 설정이 구체적인 예다. 머리와 양쪽 손목의 카메라 세 대를 쓰고, 한 시점에 공통 동작 20개 값과 손가락 관절 목표값 40개를 예측한다. 48 step을 예측해 그중 30 step을 실행하도록 설정했다. 제어 주파수가 30 Hz이므로 1초 분량의 명령을 실행한 시점에 예측한 동작 18개가 남는다. 이 값은 HandsOn 시뮬레이션용 checkpoint에 해당한다. 실물 로봇에 공통으로 적용하는 재관측 간격이나 초당 policy 호출 횟수의 실측값은 보고서에 없다. [HandsOn 설정 cb8c6d8](https://huggingface.co/HorizonRobotics/HWM-0-HandsOn/blob/cb8c6d89300992772592974738df8619a0619099/config.json)

## 검증 결과

### 같은 policy에 지시를 다르게 주면 더 많이 완수할까?

실물 틱택토 시연에서 외부 agent는 판을 읽고 다음 수를 정한 뒤 HWM-0에 게임 말을 어디에 놓을지 지시한다. 로봇이 움직이고 나면 agent가 새 이미지를 확인한다. 지시한 대로 됐으면 남은 subtask로 넘어가고, 실패했으면 관측한 상태에 맞춰 지시를 고쳐 다시 시도한다. 저자들은 틱택토와 물체를 종류별로 분류하는 시연을 보여 준다. 외부 agent의 효과를 수치로 비교한 실험은 Isaac Sim에서 ARX X5 양팔을 쓰는 RoboDojo로 진행했다. [그림 13](https://arxiv.org/pdf/2612.24933v1#page=29) · [저자의 실행 절차](https://horizonrobotics.github.io/HWM/#agent-execution) · [부록 E.1](https://arxiv.org/pdf/2612.24933v1#page=47)

표 17의 두 조건 모두 RoboDojo에서 고른 여섯 과제에 같은 Stage 3 checkpoint를 썼고 과제별 추가 학습은 하지 않았다. 직접 지시할 때는 policy가 전체 목표를 한 번에 받는다. HWM-Agent에서는 외부 agent가 시각 피드백을 바탕으로 하위 지시를 고르고 수정한다. 도중에 달성한 단계까지 인정하는 progress score(PS)는 100점 만점이고, 끝까지 완수한 비율이 success rate(SR)다. 평균을 낼 때 여섯 과제의 가중치는 같다. 표 17에는 이 비교에 사용한 시행 횟수가 따로 적혀 있지 않다. [4.4.3절과 표 17](https://arxiv.org/pdf/2612.24933v1#page=28)

| RoboDojo 시뮬레이션 | 직접 지시 SR | Agent SR | PS, 직접 지시 → agent | 회당 agent token 수 |
| --- | ---: | ---: | ---: | ---: |
| Classify Objects | 0% | 36% | 7.80 → 49.60 | 380,000 |
| Organize Table | 6% | 22.20% | 51.00 → 69.40 | 320,000 |
| Cover Blocks | 16% | 76% | 18.90 → 79.40 | 200,000 |
| Match and Pick from Conveyor | 26% | 70% | 26.00 → 70.00 | 160,000 |
| Stack Blocks by Language | 34% | 64% | 41.60 → 66.80 | 100,000 |
| Solve Equation | 0% | 22% | 0.00 → 22.00 | 80,000 |
| 여섯 과제 평균 | 13.67% | 48.37% | 24.22 → 59.53 | 210,000 |

Cover Blocks의 성공률은 60%p 올랐고 여섯 과제 평균은 34.70%p 올랐다. 외부 agent가 하위 과제 선택, 실행 확인, 재계획을 모두 맡았고 한 에피소드에 평균 약 21만 token을 썼다. 이 비교만으로는 세 기능이 각각 얼마나 기여했는지 알 수 없다.

다른 표에 실린 HWM-E2E의 **40.89%**와도 순위를 매기기 어렵다. HWM-E2E는 작업 절차를 제공한 상태에서 내부 planner와 policy를 50,000 step 더 학습했다. 평가 대상은 42개 과제이고 다섯 범주의 점수에 같은 가중치를 준다. 표준 절차에 따르면 각 과제를 세 가지 seed에서 50회씩 평가한다. [표 2](https://arxiv.org/pdf/2612.24933v1#page=14) · [표 21과 부록 E.3.1](https://arxiv.org/pdf/2612.24933v1#page=50)

{% assign planners = page.figures[2] %}{% include paper-figure.html figure=planners lang="ko" %}

지시에서 물체를 바꾸면 예측 영상도 바뀌는지 따로 시험했다. RoboDojo 시뮬레이션 30장면과 실물 AgileX 녹화 20장면에 각각 원래 지시와 화면 속 다른 물체를 지정한 지시를 짝지었다. 물체를 바꾸면서 사용할 팔도 바뀔 수 있다. 영상 생성기의 구조, 초기값, 데이터, 최적화 조건을 맞춘 뒤 지시와 장면을 읽는 VLM만 달리해 각각 학습했다. 원래 지시 50건에서 Qwen3.5, RynnBrain 1.1, HWM-0-VL의 정확도는 차례로 96%, 96%, 94%였다. 바꾼 지시 50건에서는 60%, 70%, 86%로 벌어졌다. Qwen-72B가 예측 영상에서 작업 종류와 팔, 대상 물체가 지시와 일치하는지 채점했다. 물체가 목적지에 도착하지 못해도 올바른 동작을 시도하면 정답으로 인정했다. [채점 기준](https://arxiv.org/pdf/2612.24933v1#page=23) · [통제 조건](https://arxiv.org/pdf/2612.24933v1#page=24) · [표 14](https://arxiv.org/pdf/2612.24933v1#page=25)

### 사람 영상을 더 넣은 효과는 어디까지 이어질까?

저자들은 같은 Stage 2 영상 가중치에서 출발해 Stage 3 모델 다섯 개를 따로 학습했다. 로봇 데이터는 그대로 두고 사람 영상만 약 2천 시간에서 10만 시간까지 늘렸다. 매번 준비한 데이터로 약 한 epoch씩 학습했으므로 데이터가 많을수록 학습량도 늘어난다. 이 실험에서 얻은 모델은 여러 benchmark에 공통으로 쓴 공개 checkpoint와 구분해야 한다. PiperX가 새로운 장면에서 움직인 기록과 학습에 등장하지 않은 KUKA, Flexiv의 동작 기록을 합쳐 계산한 정규화 평균제곱오차는 0.0625에서 0.0509로 낮아졌다. 5만 시간에서 이미 0.0511에 도달했다. [그림 7과 학습 조건](https://arxiv.org/pdf/2612.24933v1#page=19) · [부록 D.3](https://arxiv.org/pdf/2612.24933v1#page=46)

Closed-loop 시뮬레이션에서는 RoboDojo의 성공률이 5.45%에서 16.48%로, RoboCasa365의 단일 동작 과제 성공률이 33.67%에서 40.89%로 올랐다. 두 benchmark 모두 학습에 로봇 시연을 제공했다. 새로운 변형을 시험하는 InstructMove의 단일 목표 여섯 과제에서는 과제당 50회씩 실행했다. 평균 성공률은 37.33%에서 출발해 2만 시간에 54%에 도달했고, 5만 시간에도 54%를 유지하다가 10만 시간에 53%가 됐다. 새로운 변형에서 점수가 정체된 뒤에도 학습에 포함된 과제에서는 계속 향상된 셈이다. [4.2.2절](https://arxiv.org/pdf/2612.24933v1#page=20)

{% assign scaling = page.figures[3] %}{% include paper-figure.html figure=scaling lang="ko" %}

### 실물에서 어디까지 해야 성공인가?

실물 DROID 실험은 7자유도 Franka Panda에 Robotiq 2F-85 gripper를 달고 외부 ZED 2 카메라 두 대와 손목 ZED Mini 한 대를 사용했다. 다섯 policy 모두 과제마다 동일한 열 가지 초기 배치에서 출발했다. 다시 시도할 때도 처음 주어진 제한 시간이 계속 흐르고, 시간 안에 끝내지 못하면 실패다. HWM-0는 DROID로 20,000 step 추가 학습했다. 평균 progress score는 GR00T 1.7보다 8.36%p 높았지만 완수한 횟수는 두 번 적었다. [그림 11](https://arxiv.org/pdf/2612.24933v1#page=26) · [부록 F.1](https://arxiv.org/pdf/2612.24933v1#page=50)

| 실물 DROID, 동일한 초기 배치 | HWM-0 PS | HWM-0 완수 | GR00T 1.7 PS | GR00T 1.7 완수 |
| --- | ---: | ---: | ---: | ---: |
| Dish Clearing | 79% | 4/10 | 61% | 3/10 |
| Object Sorting | 72% | 0/10 | 77% | 4/10 |
| Place and Close | 73% | 0/10 | 60% | 1/10 |
| 여덟 과제 전체 | 75.75% | 28/80 | 67.39% | 30/80 |

Object Sorting에서는 빨간 물체들을 오른쪽 통에, 파란 물체를 왼쪽 통에 넣는다. 옮기는 순서는 자유다. 중간 단계에서 점수를 얻어도 제한 시간이 끝났을 때 분류가 덜 끝났을 수 있다. 72%는 열 번의 시도에서 얻은 부분 점수를 평균한 값이다. 어느 물체를 옮기다가 실패했는지는 공개되지 않았다. 반면 Place and Close에는 순서가 있어서 물체를 넣은 후에 서랍을 닫아야 한다. 세 복합 과제에서 HWM-0가 끝까지 성공한 네 번은 모두 Dish Clearing에서 나왔다. [표 22와 과제별 지시](https://arxiv.org/pdf/2612.24933v1#page=51)

{% assign droid = page.figures[4] %}{% include paper-figure.html figure=droid lang="ko" %}

다지손을 평가하는 HandsOn 시뮬레이션에서는 PhysX 안에서 ROKAE AR5-08 두 팔과 1세대 Wuji 손을 썼다. 이때 저자들은 여러 과제를 함께 수행하는 policy를 50,000 step 추가 학습했다. 50개 과제에서 각 100회씩 시험했다. 각 과제의 전문가 수행 시간 중 75백분위수에 해당하는 시간의 세 배를 주면 HWM-0의 성공률은 43.0%, OpenWAM은 29.1%다. 같은 75백분위수까지만 허용하면 HWM-0는 27.2%이고 가장 가까운 비교군이 14.6%를 기록한 π0.5로 바뀐다. [표 11](https://arxiv.org/pdf/2612.24933v1#page=18) · [HandsOn 평가 절차](https://arxiv.org/pdf/2612.24933v1#page=48) · [표 21](https://arxiv.org/pdf/2612.24933v1#page=50)

실물에서는 7자유도 Tianji 팔 두 개에 각각 20자유도 Wuji Hand 2를 달고 팔과 손에 모두 관절 목표각을 보냈다. 다림질 후 옷 접기에는 3시간, 옷 걸기와 전구 설치에는 각각 6시간의 원격 조작 시연을 모아 과제마다 별도의 policy를 20,000 step씩 fine-tuning했다. 성공 횟수는 차례로 16/20회, 17/20회, 6/20회였다. 전구를 설치하려면 지정한 전구를 골라 소켓에 맞추고 돌려 끼운 뒤 스위치를 켜 불이 들어오게 해야 한다. 다섯 채점 단계를 모두 통과해야 성공이다. 중간 크기 전구로 열 번 중 네 번, 작은 전구와 큰 전구를 다섯 번씩 사용한 조건에서 열 번 중 두 번 성공했다. [표 16](https://arxiv.org/pdf/2612.24933v1#page=28) · [부록 F.2](https://arxiv.org/pdf/2612.24933v1#page=51)

## 추가 분석

사람 영상에서 동작을 배울 때 가져올 만한 설계는 손의 형태가 달라도 손목 궤적을 같은 기준으로 비교하고, 손가락별 움직임은 전용 출력부에서 배우게 하는 것이다. 저자들은 손목 자세와 손이 벌어진 정도만으로는 관절 움직임과 접촉을 충분히 표현하기 어렵다고 짚는다. [5절](https://arxiv.org/pdf/2612.24933v1#page=29)

**한계(필자의 판단).** 여섯 과제의 비교만으로는 agent가 하위 과제를 고른 뒤 동작의 결과까지 확인하는 과정에서 얼마나 이득을 얻었는지 가려내기 어렵다. [표 17](https://arxiv.org/pdf/2612.24933v1#page=28)

**확인 제안.** Cover Blocks의 초기 배치와 policy, 최초 하위 과제 목록, 제한 시간을 같게 두고 시각 피드백에 따른 재계획 허용 여부에 따라 다음 단계로 너무 일찍 넘어간 횟수와 최종 성공률이 어떻게 달라지는지 비교해 보자.

### 관련 논문

- [Isaac 0.5에서 사람 영상의 규모를 늘렸을 때의 변화](/paper/p/2612.07098/)
- [DexWAM이 1인칭 영상과 로봇 행동에서 배우는 방법](/paper/p/2612.09718/)
