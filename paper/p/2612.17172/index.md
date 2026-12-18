---
layout: paper-brief
nav_exclude: true
section: paper
title: "PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent"
description: "PyRUA-Coder keeps robot action context in Python comments. Training with comments raised success by 6.6 and 12.1 percentage points on two unseen simulation benchmarks."
paper_id: arxiv:2612.17172
permalink: /paper/p/2612.17172/
comment_id: paper-2612.17172
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Ruiyang Si", "Guodong Lv", "Jiayu Huang", "Haoqing Wang", "Xiaoyi Zhang", "Kewei Zhang", "Feixiang Ruan", "Yintianrun Zhang", "Yufan Deng", "Yichen Liu", "Xu Huang", "Ye Huang", "Yihao Zhang", "Hao Chen", "Shukai Gong", "Duomin Wang", "Haiwen Feng", "Xiuyu Li", "Zhen Dong", "Daquan Zhou"]
affiliations: ["DAGroup, Peking University", "NVIDIA", "Magenta Labs, Impossible Inc."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.17172v1
aliases: ["PyRUA-Coder", "PyRUA-Coder 1.0", "Residual Contextual Reasoning", "RCR"]
resource_links:
  - label: "PDF"
    url: https://arxiv.org/pdf/2612.17172v1
  - label: "Project and uncut trials"
    url: https://dagroup-pku.github.io/PyRUA-Lean/coder/#repeat-trials
  - label: "Coder branch (release pending on 11 Dec 2026)"
    url: https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Coder
summary: "PyRUA-Coder controls a robot with short Python programs and keeps the context behind a move in comments, which raised success by 6.6 and 12.1 percentage points on two unseen simulation benchmarks. On a physical dual-arm Franka, the final policy retrieved the pictured toy in eight of ten searches."
summary_ko: "PyRUA-Coder는 짧은 Python 코드로 로봇을 움직이고, 다음 판단에 필요한 맥락을 주석에 남긴다. 주석을 포함해 학습하자 미학습 simulation benchmark 두 곳에서 성공률이 각각 6.6%p, 12.1%p 올랐고, 최종 policy는 실물 Franka 양팔로 열 번 중 여덟 번 사진 속 장난감을 찾아 들었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.robot-learning, topic.agentic-robotics, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, system.code-as-policy, agent.tool-use, agent.code-generation, agent.self-verification, goal.generalization, goal.inference-acceleration]
featured_tags: [system.code-as-policy, learning.online-rl, acceleration.speculative-decoding, bench.robotwin-2-0, armmodel.franka-research-3]
conditions:
  - label: "GPT-6 Astra teacher and Qwen3.8-27B student · supervised training on 2,048 successful annotated trajectories"
    source: "§§3–3.2, Fig. 2"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, trainstage.fine-tuning, learning.supervised-learning, objective.next-token-prediction, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, datasource.simulation-data, dataunit.trajectory, bench.libero, bench.robodojo, action.policy-code]
  - label: "Visual encoder of the Qwen3.8-27B policy · fixed during both training stages"
    source: "§3, PDF p. 6"
    tags: [methodrole.proposed-method, family.vision-encoder, adapt.frozen-backbone, datasource.simulation-data]
  - label: "Multi-simulator reinforcement learning · 40 LIBERO and 21 RoboDojo tasks, hidden scene check and explicit finish"
    source: "§3.3, Fig. 4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, datasource.simulation-data, dataunit.episode, traincoverage.multi-task-training, traincoverage.multi-embodiment-training, bench.libero, bench.robodojo, action.policy-code, protocol.closed-loop-rollout]
  - label: "In-domain single-arm Panda · LIBERO and counterfactual LIBERO-PRO layouts and instructions"
    source: "§4, Table 3, Figs. 4–5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, bench.libero-pro, sim.mujoco, armmodel.franka-panda, armcount.single-arm, exposure.held-out, evalcoverage.multi-task-evaluation, metric.success-rate, protocol.automated-scoring, protocol.closed-loop-rollout, execution.action-chunking, action.cartesian-pose, action.gripper-command]
  - label: "In-domain dual-arm ARX-X5 · 54 RoboDojo tasks on unseen layouts"
    source: "§4, Table 3, Fig. 5"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robodojo, sim.isaac-sim, armcount.bimanual, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, metric.success-rate, protocol.automated-scoring, protocol.closed-loop-rollout]
  - label: "Zero-shot dual-arm Aloha-AgileX · 245 feasible randomized RoboTwin 2.0 episodes"
    source: "§§4–4.3, Tables 3 and 5, Fig. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, exposure.zero-shot, unseen.unseen-robot, evalcoverage.multi-task-evaluation, metric.success-rate, protocol.automated-scoring, protocol.closed-loop-rollout]
  - label: "Zero-shot single-arm Panda · 120 RoboLab tasks with Robotiq 2F-85 and angled shoulder camera"
    source: "§§4, 4.3, Table 3, Fig. 7"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, armmodel.franka-panda, armcount.single-arm, eefmodel.robotiq-2f-85, exposure.zero-shot, unseen.unseen-task, evalcoverage.multi-task-evaluation, metric.success-rate, protocol.automated-scoring, protocol.closed-loop-rollout]
  - label: "RoboTwin 2.0 and RoboLab-120 · identical SFT statements and demonstrations, retained or stripped line annotations"
    source: "§4.2, Fig. 6, Table 4"
    tags: [methodrole.ablation, probe.controlled-ablation, statistics.paired-trials, evalenv.simulation, exposure.zero-shot, bench.robotwin-2-0, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Released PEAR reasoning baseline · one end-effector target per turn across the five benchmark runs"
    source: "§4.1, Fig. 5"
    tags: [methodrole.baseline, family.vlm, evalenv.simulation, bench.libero, bench.libero-pro, bench.robodojo, bench.robotwin-2-0, action.gripper-command, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Base Qwen3.8-27B at xhigh effort · progressively remove SAM 3, metric depth and camera calibration"
    source: "§2.3, Fig. 3 and Table 2"
    tags: [methodrole.ablation, modelname.qwen, family.vlm, probe.controlled-ablation, evalenv.simulation, bench.libero-pro, bench.robodojo, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboTwin 2.0 randomized · published VLA comparison with 50 episodes per task"
    source: "§4.3, Table 5"
    tags: [methodrole.baseline, family.vla, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout]
  - label: "RoboTwin 2.0 randomized · published Dream-1 and other world action models with 50 episodes per task"
    source: "§4.3, Table 5"
    tags: [methodrole.baseline, family.wam, evalenv.simulation, bench.robotwin-2-0, sim.sapien, armcount.bimanual, exposure.zero-shot, metric.success-rate, protocol.closed-loop-rollout]
  - label: "Single 48 GB RTX 4090 · local LIBERO model-turn timing and multi-token draft verification"
    source: "§5.1, Fig. 8"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, acceleration.speculative-decoding, acceleration.quantization, metric.latency]
  - label: "Franka Research 3 pair · seven physical demonstration families using language, a reference image or a goal image"
    source: "§5.2, Fig. 9 and Table 6"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.franka-research-3, eefmodel.robotiq-2f-85, exposure.zero-shot, unseen.unseen-robot, action.policy-code, action.cartesian-pose, action.gripper-command, execution.closed-loop, execution.action-chunking, cameraview.multi-view, modality.language, task.folding, task.tool-use, task.pick-and-place, protocol.qualitative-demo, release.demo-video]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
  - label: "Same physical Franka pair · ten consecutive goal-image stacking trials and ten clutter searches, scored by final video"
    source: "§5.3, Table 7, Figs. 10–11"
    tags: [methodrole.proposed-method, evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, armmodel.franka-research-3, eefmodel.robotiq-2f-85, exposure.zero-shot, unseen.unseen-robot, modality.language, cameraview.multi-view, task.grasping, task.pick-and-place, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, probe.error-analysis, release.demo-video]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.17172/images/pyrua-code-and-harness.webp
    alt:
      en: "Three ways to issue robot actions, a shared API with station-specific cards, and the training and serving paths."
      ko: "로봇에 동작을 지시하는 세 방식, 공통 Robot API와 장비별 카드, policy 학습과 추론 구성."
    caption:
      en: "Follow the arrow from the action chunk to the Robot API and back through the printed results and camera images. The card on the right supplies each station’s geometry. The lower panels show how the policy learns the code and how the server decodes it."
      ko: "Action chunk가 Robot API에 들어가고 출력값과 카메라 영상이 돌아오는 화살표를 따라가면 한 번의 판단이 완성된다. 오른쪽 카드는 장비별 기하 정보를 제공한다. 아래에는 코드를 학습하는 절차와 서버에서 코드를 생성하는 절차가 있다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/html/2612.17172v1#S1.F2
  - image: /paper/p/2612.17172/images/pyrua-clutter-search.webp
    alt:
      en: "Three reference toy photos and the objects held at the end of ten consecutive clutter-search trials."
      ko: "목표 장난감 세 종류의 사진과 실물 Clutter Search 열 번의 마지막 장면."
    caption:
      en: "Match trials 2–6 to the turtle in the middle reference photo. Trial 4 ends with the wrong plush in the gripper. Trial 5 ends on a controller stop. Both outcomes count in the denominator."
      ko: "왼쪽 가운데 거북이 사진이 2~6회차의 목표다. 4회차에는 다른 인형을 들었고, 5회차에는 제어기가 팔을 멈췄다. 열 번의 분모에는 두 실패가 모두 들어간다."
    locator: "Fig. 11 · PDF p. 14"
    source: https://arxiv.org/html/2612.17172v1#S5.F11
  - image: /paper/p/2612.17172/images/pyrua-annotation-ablation.webp
    alt:
      en: "Success rates for supervised policies trained on code with or without annotations, across five simulation benchmarks."
      ko: "같은 코드를 주석과 함께 또는 주석 없이 지도학습한 두 policy의 다섯 simulation benchmark 성공률."
    caption:
      en: "Gray and red bars use the same teacher actions. The gap is at most one percentage point on the three in-domain suites. It widens to 6.6 and 12.1 points on the two unseen benchmarks at right."
      ko: "회색과 붉은색 막대는 같은 교사 동작에서 출발한다. 학습 환경 계열 세 곳에서는 차이가 최대 1%p다. 오른쪽의 미학습 benchmark에서는 6.6%p, 12.1%p로 벌어진다."
    locator: "Fig. 6 · PDF p. 10"
    source: https://arxiv.org/html/2612.17172v1#S4.F6
---

## At a Glance

- **Problem.** An agent that sends one end-effector target per model call can spend thousands of tokens planning each waypoint. Long tasks can run out of tokens with the robot still moving toward its goal.
- **Contribution.** PyRUA-Coder 1.0 learns in two simulators to write short Python programs over cameras, perception and gripper controls. The same 27B policy operates a previously unseen dual-arm Franka.
- **Novelty.** Executable statements specify coordinates, order and branches. Residual Contextual Reasoning (RCR) puts the task information those statements leave implicit into short annotations that remain available on the next turn.
- **Evidence.** On two unseen simulation benchmarks, training with annotations raised success by 6.6 and 12.1 percentage points over training on the same bare code. The final policy built a pictured tower in 7/10 physical trials and retrieved a pictured toy in 8/10.
- **Limitation.** The physical repeats cover two tasks. In one search the gripper held an object securely, but the policy misidentified it and declared success.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

Give a robot a photograph of a plush turtle and ask it to retrieve that toy from a pile. Early in the search, picking up a different toy can be the right action if it uncovers the target. Near the end, the same movement can be a mistake. A record that the gripper closed and lifted tells the next turn what moved. A record of *why* the robot lifted it helps the policy decide whether to set it aside, inspect it or finish. PyRUA-Coder gives the policy room to carry that context beside the commands it actually ran. The authors then test whether the robot can tell when the job is done. [§3.1][rcr] · [§5.3][repeats]

### From a camera observation to the next program

Each station supplies an **Embodiment Card** with arm names, base poses, gripper bounds, camera parameters and step budgets. The policy receives a shared system prompt and accesses the task, robot state and images through the same twelve-function Robot API. It can locate or segment an object, then use metric depth and camera calibration to map an image point into space. A motion call sends a Cartesian end-effector target in a common table frame. A separate call sets the jaw opening. A motion result can report whether the target was reached and a gripper result whether it is holding something. These return values let the program test a condition before issuing its next command. [§§2.1–2.2][interface]

The output of one model call is one Python cell. In a RoboLab-120 example, a single cell carries a cube over a bin, lowers it, opens the gripper and withdraws. The order is already in the program. The coordinates it measured, its variables and its helper functions survive into the next cell in the same Python session. Earlier cells, including their RCR annotations, remain in the model context. Before generating the next cell the policy reads the program’s printed results and new camera images. It can also spend an entire turn checking a view. Across the five benchmarks, 20.4% of cells made no motion call, 49.3% made one and 30.3% made two or more, counting only moves, gripper commands and returns to home. Thus the length of an action chunk is chosen as the task unfolds. [§2.2 and Table 1][chunks] · [Execution loop, §6][loop]

### Learning what to write and when to stop

The starting policy is Qwen3.8-27B. GPT-6 Astra, the teacher, produces 2,048 successful trajectories, half in LIBERO and half in RoboDojo. A prompt visible only to the teacher guides it to annotate its cells. The student sees the resulting code and annotations as supervised training targets, without that extra prompt. At deployment it can generate the cells directly with extended thinking disabled. The vision encoder stays frozen through supervised fine-tuning (SFT) and the next training stage to preserve its pretrained visual features when learning from simulated scenes. [§§3–3.2][train]

During reinforcement learning (RL), the simulator knows whether the goal is satisfied. It withholds that signal from the policy and allows a solved episode to continue. The agent earns one point only when it calls `finish("success")` while the scene satisfies the hidden check. Giving up, claiming success too early and exhausting the budget without a correct declaration earn zero. This teaches a decision a simulator could otherwise make on the robot’s behalf. The authors train on all 40 LIBERO tasks and the 21 RoboDojo tasks with SFT success between 5% and 85%. That selection keeps groups of rollouts in which both outcomes can occur. GRPO uses relative rewards within a group. Score Centering adjusts the update for a discrepancy between the rollout engine that sampled the tokens and the trainer that scores them. Across the five benchmarks the fraction of success declarations that were correct rose from 66.2% after SFT to 74.0% after RL. [§3.3 and Fig. 4][rl]

### When a secure grasp still loses the trial

On the physical station two Franka Research 3 arms carry Robotiq 2F-85 grippers. An overhead ZED-M stereo camera and one RealSense D405 RGB-D camera per wrist provide views. The authors swap in the Franka card, retain the shared prompt prefix and use the simulation-trained policy without any demonstrations from the station. For the repeated search a person rebuilds a pile of about ten plush toys before each trial. The target starts fully or mostly covered. The policy receives a photo taken elsewhere and an instruction allowing either arm to set covering toys aside. A video judge credits the run if the pictured toy is held above the table at the end. [§§5.2–5.3][hardware] · [Fig. 11][fig11]

On trial 4 the policy took the brown band and yellow top of a burger-shaped toy for the underside of the buried turtle. It lifted the burger, called finish and ended the run after 24 model calls and 164 seconds. The reference photo and final video exposed the error. Trial 5 also used the turtle photo. This time the controller stopped the right arm as it withdrew after setting a toy aside. The protective stop required an operator to clear it, so the run ended after 15 calls. The two failures lower success to 8/10, but only the fourth trial contributes a false success declaration. The other eight trials average 17.4 calls and 108.8 seconds each. [§5.3 and Table 7][physical-score] · [Fig. 11][fig11] · [Uncut trials][videos]

{% assign search = page.figures[1] %}{% include paper-figure.html figure=search lang="en" %}

## Evidence

### What the annotations contribute

To isolate RCR the authors train two supervised checkpoints with the same recipe on the same 2,048 teacher trajectories. The executable Python statements are identical in the training targets. One copy retains the teacher’s annotations and the other has them removed. Both are evaluated before RL, and paired rollouts on unseen tasks use the same seeds. In domain the annotated model moves from 76.5% to 75.5% on LIBERO relative to the code-only model, from 65.1% to 66.1% on LIBERO-PRO and from 18.9% to 19.6% on RoboDojo. On RoboLab-120, retaining the annotations raised success from 40.4% to 52.5% and cut the share of episodes stuck repeating identical cells from 35.8% to 3.3%. On RoboTwin 2.0, success rose from 42.0% to 48.6% and those loops fell from 12.7% to 0.4%. [§4.2][ablation] · [Fig. 6 and Table 4][table4]

The paired runs help interpret the token cost. On unseen episodes solved only by the annotated model, it used 30–51% fewer calls than the code-only model spent trying. On episodes both solved, it needed 10–25% fewer calls. Yet writing annotations lengthened each reply by 52–85%, and the authors report 13–66% more generated tokens per episode. The gains here concern recovery from unproductive repetition and recognizing completion. For example, the fraction of correct success declarations on RoboLab-120 rose from 54.6% to 69.9%. A shorter run in calls can still contain more text. [§4.2, PDF pp. 9–10][ablation]

{% assign comparison = page.figures[2] %}{% include paper-figure.html figure=comparison lang="en" %}

There is also a reason to put geometry in the Robot API. In a separate test the **base** Qwen3.8-27B ran with extended reasoning at xhigh effort. On LIBERO-PRO it achieved 28.8% success with the full perception stack, 22.5% after removing SAM 3 segmentation, 12.5% after also removing metric depth and 0.0% after camera calibration was removed. The final condition left raw RGB. The authors keep all three resources for their locally served policy. This experiment measures the base model’s dependence on the tools. The annotated and code-only checkpoints above both had access to the same tools. [§2.3 and Table 2][perception]

### Five simulation benchmarks and two physical repeats

The comparison with PEAR asks a different question. It tests the complete, RL-trained PyRUA-Coder against a 27B agent that reasons at its default xhigh effort and sends one end-effector target per call. PEAR uses its released observation and action protocol, which the authors port to RoboTwin. For simulation evaluation, every method gets credit if the benchmark goal holds at any step within budget. This also distinguishes the benchmark score from the stricter reward for a correct finish during RL. Generated-token counts include reasoning. [§4 and Table 3][protocol] · [§4.1 and Fig. 5][fig5]

| Environment and test set | Success, PEAR → PyRUA-Coder | Generated tokens per episode, approximately |
| --- | --- | --- |
| LIBERO, MuJoCo, one Panda arm. 40 tasks × 5 held-out initial states | 75.5% → 88.5% | 48,000 → 1,700 |
| LIBERO-PRO, MuJoCo, one Panda arm. 160 counterfactual tasks × 5 trials | 62.4% → 80.6% | 55,000 → 1,800 |
| RoboDojo, Isaac Sim, two ARX-X5 arms. 54 tasks × 5 unseen layouts | 2.6% → 34.1% | 160,000 → 8,800 |
| RoboTwin 2.0, SAPIEN 3, unseen Aloha-AgileX arms. 50 tasks, 245 feasible episodes from 250 seeds | 12.2% → 57.1% | 176,000 → 3,900 |
| RoboLab-120, Isaac Sim, Panda with 2F-85 gripper and angled shoulder camera. 120 unseen tasks × 2 seeds | 33.3% → 61.2% | 142,000 → 7,200 |

On RoboDojo and RoboTwin about two thirds of PEAR’s episodes exhausted its 256,000-token budget. These results capture the practical consequence of spending that budget before enough moves have been made. They bundle differences in representation, training and harness. The RoboTwin result is also compared with a reported 15.0% for Dream-1 and 4.0% for Pelican-VLA 0.5. Those external numbers use 50 episodes per task. PyRUA-Coder and PEAR use five seeds per task with five seeds excluded across the suite by the benchmark expert’s feasibility check before evaluation. All runs that subsequently fail to finish stay in the denominator. [Table 3][protocol] · [Fig. 5][fig5] · [Table 5][table5]

The physical evidence has its own denominator. The authors demonstrate seven task families, then film ten consecutive trials of each of two tasks with a manual reset and the same instruction within each task. For goal-image stacking, all four blocks must stand in the photographed order, purple, green, light blue and red from bottom to top. Seven towers meet that rule, averaging 99.6 seconds and 12.1 calls across successful trials. Two operator stops and a local-server connection failure account for the other three. The 8/10 clutter-search result uses the separate object-identity rule described above. [Table 6][families] · [Table 7][physical-score] · [Fig. 10][fig10]

Finally, a **model turn** and a whole physical attempt have different clocks. One LIBERO turn averaged 154 generated tokens for PyRUA-Coder and 2,850 for PEAR. A small draft head predicts several upcoming code tokens for the full model to verify together. Distilling the head on robot code raised mean accepted tokens per verification step from 3.75 to 5.75 under the same standard verifier. With an FP8 backbone and a native BF16 cache, the local server took 0.91 seconds per LIBERO turn on one 48 GB RTX 4090 shared with perception. The PEAR measurement of 12.9 seconds used an RTX 5090, and the 22.3-second GPT-6 Astra measurement used a remote API. The roughly 100 seconds spent on a successful physical search or stack include successive observations, model calls and actual robot motions. [§5.1 and Fig. 8][latency] · [Table 7][physical-score]

## Further Analysis

A design worth borrowing is to keep a measured outcome and its meaning available across calls. The return value after a grasp can govern the next motion immediately, while the policy can return to the target photo before accepting the object’s identity. The authors identify heavy occlusion and sensitivity to task wording among the open limits of their compact model. [§2.1][interface] · [§7][limits]

**Proposed check.** Run the two supervised checkpoints on paired physical toy piles and record target identity, false success declarations and elapsed time, to test whether the simulation advantage from annotations carries over to the final recognition decision. [Table 4][table4] · [Fig. 11][fig11]

### Related Papers

- [How Code as Policies turns instructions into executable Python](/paper/p/2209.07753/)
- [How OpenRUA exposes robot controls through ROS 2](/paper/p/2610.02459/)
- [How HexaShell turns image coordinates into robot motions](/paper/p/2610.23479/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 모델을 부를 때마다 로봇 손끝이 갈 위치 하나만 정하면, 각 경유점을 설명하는 데 수천 token을 쓰기도 한다. 동작이 긴 과제에서는 물건을 목표 위치에 놓기 전에 생성 예산이 먼저 소진된다.
- **기여.** PyRUA-Coder 1.0은 두 simulator에서 카메라와 그리퍼를 다루는 짧은 Python 프로그램을 학습한다. 같은 27B policy를 처음 보는 실물 Franka 양팔에 옮겨 조작에 사용했다.
- **Novelty.** 좌표 계산, 동작 순서, 조건 분기는 코드로 표현한다. 실행문만 읽어서는 알기 어려운 맥락을 해당 줄의 주석에 적어 다음 판단까지 가져가는 방식이 Residual Contextual Reasoning(RCR)이다.
- **검증.** 똑같은 실행문에 주석을 붙여 학습하자 미학습 simulation benchmark 두 곳에서 성공률이 6.6%p, 12.1%p 올랐다. 최종 policy는 실물에서 사진을 보고 블록 탑을 7/10회 쌓고 목표 장난감을 8/10회 찾아 들었다.
- **한계.** 실물에서 열 번씩 반복한 과제는 두 가지다. 장난감 찾기에서는 그리퍼가 물체를 잡아 올리는 데 성공했어도 종류를 잘못 식별해 과제에 실패한 사례가 있었다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

거북이 인형 사진을 보고 테이블의 인형 더미에서 같은 장난감을 찾아내는 상황을 생각해 보자. 처음에는 다른 인형을 잘 집어 들어야 그 밑에 숨은 거북이가 드러난다. 마지막에는 같은 동작을 해도 집은 인형이 거북이여야 성공이다. 코드에 남은 그리퍼 닫기와 들어 올리기 명령은 무엇을 했는지 알려준다. 가린 물체를 치우려던 것인지, 목표물을 확보했다고 판단한 것인지까지 알아야 다음 차례에 내려놓을지, 더 살펴볼지, 끝낼지를 결정할 수 있다. PyRUA-Coder는 이때 필요한 맥락을 실행한 코드 옆에 남긴다. 저자는 실제 장난감의 정체를 영상에서 다시 확인해 policy의 종료 판단을 평가했다. [§3.1][rcr] · [§5.3][repeats]

### 카메라의 한 점에서 다음 코드 셀까지

논문에서 **Embodiment Card**는 로봇 한 대 또는 한 조작 스테이션을 쓸 때 바꿔 끼우는 설정표다. 팔 이름, 베이스의 위치와 방향, 그리퍼 개폐 범위, 카메라 파라미터, 사용할 수 있는 step 수가 들어 있다. 공통 system prompt와 열두 함수로 이루어진 Robot API는 여러 장비에 걸쳐 재사용한다. Policy는 이 API로 과제와 로봇 상태, 카메라 영상을 확인한다. 대상 위치를 찾거나 영상에서 물체 영역을 분리한 뒤, 깊이와 카메라 보정값으로 영상의 한 점을 3차원 공간에 대응시킬 수 있다. 팔을 움직일 때는 공통 테이블 좌표계에서 손끝이 도달해야 할 Cartesian pose를 주고, 턱을 여닫을 때는 개구 폭을 따로 지정한다. 이동 함수가 반환한 도달 여부나 그리퍼가 반환한 파지 여부를 같은 셀의 다음 줄에서 확인하고 후속 동작을 결정할 수 있다. [§§2.1–2.2][interface]

모델이 한 번에 출력하는 단위는 Python 셀 하나다. RoboLab-120에는 큐브를 통 위로 옮기고, 아래로 내리고, 그리퍼를 열고, 팔을 빼는 동작을 한 셀에 쓴 사례가 있다. 실행 순서는 이미 Python 문장의 순서에 들어 있다. 이후에도 같은 Python 세션을 쓰기 때문에 위치를 재 놓은 변수나 작성해 둔 함수가 남는다. 모델이 읽는 문맥에도 방금까지 실행한 셀과 그 줄에 붙은 주석이 남는다. 셀 실행을 마치면 policy는 출력된 값과 새 카메라 영상을 읽고 다음 셀을 작성한다. 목표가 여전히 가려졌거나 정렬을 확인해야 한다면 한 번의 호출 전체를 관측에 쓸 수 있다. 다섯 benchmark의 평균에서 20.4%의 셀은 이동·그리퍼·복귀 명령을 한 번도 호출하지 않았고, 49.3%는 한 번, 30.3%는 두 번 이상 호출했다. 한 번 판단해서 묶어 실행하는 동작인 **action chunk**의 길이가 상황에 따라 달라진다는 뜻이다. [§2.2와 Table 1][chunks] · [§6의 실행 순서][loop]

### 코드 작성과 종료 판단을 학습하는 과정

기반 모델은 Qwen3.8-27B다. 교사 GPT-6 Astra가 성공한 trajectory 2,048개를 만들었고 LIBERO와 RoboDojo가 절반씩을 차지한다. 교사에게만 주는 추가 지시문이 셀의 어느 맥락을 주석으로 남길지 안내한다. 학생 모델은 그 지시문을 받지 않은 상태에서 완성된 코드와 주석을 목표 출력으로 삼아 지도 미세조정(SFT)을 받는다. 배포 시에는 extended thinking을 끈 상태로 셀을 바로 생성한다. SFT와 후속 강화학습(RL) 동안 vision encoder는 고정한다. 저자들은 시뮬레이터의 렌더링에만 맞춰 시각 특징이 변하는 것을 줄이기 위해 이 설정을 택했다. [§§3–3.2][train]

시뮬레이터는 로봇이 목표를 달성한 순간을 내부 상태로 알 수 있지만, 실물에서는 로봇 스스로 그 시점을 판단해야 한다. 학습 중에는 simulator가 성공 여부를 숨기고, 목표를 충족한 상태에서도 episode를 계속한다. 그 상태에서 policy가 `finish("success")`를 호출해야 보상 1을 얻는다. 너무 일찍 성공을 선언하거나, 포기하거나, 정해진 예산 안에 올바른 종료 선언을 하지 못하면 보상은 0이다. RL에는 LIBERO 40개 과제 전부와 SFT 성공률이 5~85%인 RoboDojo 21개 과제를 썼다. 거의 늘 성공하거나 늘 실패하는 과제를 제외해야 같은 과제에서 여러 rollout을 생성했을 때 비교할 보상 차이가 생긴다. GRPO는 이 그룹 안에서 상대적으로 좋은 출력을 강화한다. Rollout을 생성한 추론 엔진과 token을 평가하는 학습기의 계산 차이에는 Score Centering 보정을 적용했다. 다섯 benchmark 평균에서 실제 장면까지 성공한 선언의 비율은 SFT 뒤 66.2%에서 RL 뒤 74.0%로 올랐다. [§3.3과 Fig. 4][rl]

### 인형을 잡고도 실패한 4회차

실물 스테이션은 Franka Research 3 두 대에 Robotiq 2F-85 그리퍼를 하나씩 단 구성이다. 테이블 위 ZED-M 스테레오 카메라와 양 손목에 하나씩 달린 RealSense D405 RGB-D 카메라로 작업 영역을 본다. 저자들은 공통 prompt의 앞부분을 유지하고 Franka용 카드를 끼운 뒤, 이 장비의 시연으로 추가 학습하지 않고 기존 policy를 실행했다. 반복 시험에서는 사람이 매번 인형 약 열 개를 다시 쌓아 목표물을 거의 또는 완전히 가렸다. 다른 장소에서 촬영한 목표 사진과 함께, 가린 장난감은 어느 쪽 팔로든 치울 수 있다는 지시를 준다. 종료 시점 영상에서 그리퍼가 **사진과 같은 인형을 테이블 위로 들어 올린 상태**여야 성공으로 기록한다. [§§5.2–5.3][hardware] · [Fig. 11][fig11]

4회차에서 policy는 햄버거 모양 인형의 갈색 띠와 노란 윗부분을 더미 속 거북이의 뒤집힌 모습으로 잘못 알아봤다. 햄버거를 들어 올린 뒤 종료를 선언했고, 모델 호출 24회와 실제 시간 164초 만에 실행이 끝났다. 목표 사진과 마지막 영상을 대조하면 거북이는 여전히 더미 안에 있다. 5회차에도 목표 사진은 같은 거북이였다. 이번에는 가린 인형을 치우고 오른팔을 빼던 중 로봇 제어기가 자기 충돌 보호 정지를 걸었다. 운영자가 해제해야 하는 중단이어서 모델 호출 15회 뒤 그 시행을 실패로 마쳤다. 두 시행을 모두 분모에 넣으면 성공은 8/10회이며, 잘못된 성공 선언은 4회차 한 건이다. 성공한 여덟 번에 한해 평균을 내면 모델 호출 17.4회, 실시간 108.8초였다. [§5.3과 Table 7][physical-score] · [Fig. 11][fig11] · [무편집 반복 시험 영상][videos]

{% assign search = page.figures[1] %}{% include paper-figure.html figure=search lang="ko" %}

## 검증 결과

### 같은 실행문에 주석만 남기면 무엇이 달라지는가

저자들은 RCR의 효과를 보기 위해 같은 교사 trajectory 2,048개와 같은 학습 절차로 SFT checkpoint 두 개를 만들었다. Python에서 실행되는 문장은 학습 데이터 양쪽이 동일하고, 한쪽에서만 실행문에 붙은 교사의 의미 주석을 지웠다. 둘 다 RL 전 상태에서 평가하며, 미학습 과제에서는 같은 과제와 seed로 실행 결과를 짝지었다. 학습 환경 계열에서는 코드만 쓴 조건에서 주석을 남긴 조건으로 바꿨을 때 LIBERO가 76.5%에서 75.5%, LIBERO-PRO가 65.1%에서 66.1%, RoboDojo가 18.9%에서 19.6%가 됐다. RoboLab-120에서 주석을 남기자 성공률은 40.4%에서 52.5%로 올랐고, 똑같은 셀을 되풀이하다 막힌 episode의 비율은 35.8%에서 3.3%로 내려갔다. RoboTwin 2.0에서도 성공률이 42.0%에서 48.6%로 오르는 사이 반복에 빠진 비율은 12.7%에서 0.4%로 줄었다. [§4.2][ablation] · [Fig. 6과 Table 4][table4]

같은 seed끼리 맞춘 rollout을 보면 호출 횟수와 생성 token 수를 구분해야 하는 이유가 드러난다. 미학습 과제 중 주석을 배운 policy만 해결한 episode에서는 그 모델이 성공할 때까지 호출한 횟수가 코드만 배운 모델이 그 과제를 시도하며 쓴 횟수보다 30~51% 적었다. 둘 다 성공한 episode에서도 호출이 10~25% 줄었다. 한편 주석을 쓰면 응답 하나의 길이는 52~85% 늘었고, 저자가 보고한 episode당 총 생성 token도 13~66% 증가했다. 실행 진척이 없는 반복을 끝내고 다음 행동을 바꿀 수 있는지, 그만해도 된다는 판단이 맞는지에서 개선이 나타났다. 일례로 RoboLab-120에서 성공을 선언한 경우 중 실제로 목표를 충족했던 비율은 54.6%에서 69.9%가 됐다. 모델을 부르는 횟수가 줄어도 그 호출들이 작성한 글의 총량은 늘어날 수 있다. [§4.2, PDF pp. 9–10][ablation]

{% assign comparison = page.figures[2] %}{% include paper-figure.html figure=comparison lang="ko" %}

Robot API에서 3차원 위치 계산까지 제공하는 이유는 별도 실험에서 살펴볼 수 있다. 이때 모델은 post-training 전 Qwen3.8-27B이며, extended reasoning을 xhigh로 켠 상태다. LIBERO-PRO에서 전체 지각 도구를 갖췄을 때 성공률은 28.8%였다. SAM 3 segmentation을 빼면 22.5%, 거기서 실제 거리 단위의 depth까지 빼면 12.5%, 카메라 보정값도 빼서 RGB 영상만 주면 0.0%였다. 저자들은 이 결과를 근거로 로컬에서 실행하는 policy에 세 도구를 모두 남겼다. 지각 도구를 제거한 수치는 기반 모델의 의존성을 측정한 값이며, 위에서 주석을 비교한 두 SFT checkpoint에는 같은 도구를 제공했다. [§2.3과 Table 2][perception]

### 다섯 simulation benchmark와 두 실물 반복 시험

PEAR와의 비교에서는 양쪽 policy를 완성된 시스템으로 실행한다. PyRUA-Coder에는 RL까지 적용하고, 27B PEAR는 공개된 모델의 기본 xhigh reasoning 설정에서 호출마다 손끝 목표 하나를 출력한다. PEAR에는 원래의 관측·동작 protocol을 사용했고, 원래 지원하지 않던 RoboTwin에는 저자가 그 protocol을 이식했다. 다섯 simulation 평가 모두 주어진 예산 안에서 한 step이라도 benchmark 목표 조건을 만족하면 성공으로 친다. 앞서 RL 보상에서 요구했던 정확한 시점의 종료 선언은 여기서 따로 측정할 수 있는 능력이다. 표의 token 수에는 모델이 동작을 정하기 전에 생성한 추론도 들어간다. [§4와 Table 3][protocol] · [§4.1과 Fig. 5][fig5]

| 환경과 평가 표본 | 성공률, PEAR → PyRUA-Coder | Episode당 생성 token, 근삿값 |
| --- | --- | --- |
| LIBERO, MuJoCo의 Panda 단팔. 40과제 × 학습에서 남겨 둔 초기 상태 5개 | 75.5% → 88.5% | 48,000 → 1,700 |
| LIBERO-PRO, MuJoCo의 Panda 단팔. 조건을 바꾼 과제 160개 × 5회 | 62.4% → 80.6% | 55,000 → 1,800 |
| RoboDojo, Isaac Sim의 ARX-X5 양팔. 54과제 × 새 배치 5개 | 2.6% → 34.1% | 160,000 → 8,800 |
| RoboTwin 2.0, SAPIEN 3의 미학습 Aloha-AgileX 양팔. 50과제, 250개 seed 중 실행 가능한 245개 | 12.2% → 57.1% | 176,000 → 3,900 |
| RoboLab-120, Isaac Sim의 2F-85 장착 Panda 단팔과 비스듬한 어깨 시점. 미학습 120과제 × 2개 seed | 33.3% → 61.2% | 142,000 → 7,200 |

RoboDojo와 RoboTwin에서는 PEAR의 episode 중 약 3분의 2가 256,000 token 한도에 먼저 도달했다. 동작을 마칠 기회가 줄어드는 효과까지 표의 완료율에 반영된다. 이 비교에는 학습법, 동작 표현과 도구 구성이 함께 달라진 영향이 들어 있다. 별도 RoboTwin 표에 인용한 Dream-1은 15.0%, Pelican-VLA 0.5는 4.0%인데, 두 모델의 원자료는 과제마다 50회씩 실행한 것이다. PyRUA-Coder와 PEAR는 과제당 seed 5개에서 시작해, benchmark의 expert가 평가 전에 실행 불가능하다고 판단한 5개를 전체에서 한 번 제외했다. 그 뒤 실행을 시작하고도 완료하지 못한 경우는 모두 실패로 센다. [Table 3][protocol] · [Fig. 5][fig5] · [Table 5][table5]

실물에서는 먼저 일곱 과제군의 연속 실행 장면을 제시하고, 그중 두 과제에 대해 각각 열 번의 연속 시행을 촬영했다. 같은 과제 안에서는 매번 같은 지시를 주고, 사람이 장면만 다시 배치한다. 블록 쌓기의 목표는 다른 방에서 찍은 사진과 같이 아래에서부터 보라색, 초록색, 하늘색, 빨간색 순서로 네 블록이 서 있는 것이다. 최종 영상에서 일곱 개 탑이 이 기준을 충족했다. 성공한 시행만의 평균은 99.6초와 모델 호출 12.1회였다. 나머지 세 시행 중 둘은 운영자가 중단했고 하나는 무너진 탑을 다시 쌓던 중 로컬 모델 서버와의 연결이 끊겼다. 장난감 찾기 8/10회는 물체의 정체까지 확인하는 별도의 판정에서 얻은 결과다. [Table 6][families] · [Table 7][physical-score] · [Fig. 10][fig10]

마지막으로 논문에서 한 번의 **model turn**에 걸리는 시간과 한 과제를 끝내는 실시간은 측정 구간이 다르다. LIBERO에서 PyRUA-Coder의 한 응답은 평균 154 token, PEAR는 2,850 token이었다. 추론 서버의 작은 draft head는 다음 코드 token 여러 개를 미리 제안하고, 본 모델은 이들을 한 번에 검증한다. 로봇 코드로 draft head를 증류 학습하자 같은 표준 검증기에서 한 step에 채택된 token의 평균이 3.75개에서 5.75개로 올랐다. FP8 가중치와 BF16 캐시를 사용하는 로컬 서버는 지각 모듈과 공유하는 48 GB RTX 4090 한 장에서 LIBERO 한 차례 추론에 0.91초를 썼다. PEAR 12.9초의 측정 장비는 RTX 5090이었고, GPT-6 Astra 22.3초는 원격 API 측정값이다. 실물에서 탑 하나를 쌓거나 장난감 하나를 찾는 데 걸린 약 100초에는 여러 차례의 관측과 모델 호출, 실제 팔이 움직이는 시간이 함께 들어간다. [§5.1과 Fig. 8][latency] · [Table 7][physical-score]

## 추가 분석

이 설계에서 가져올 점은 한 동작으로 측정한 결과와 과제에서의 의미를 함께 다음 호출에 넘기는 방식이다. 파지 결과값으로 다음 동작을 곧바로 고르고, 물체의 정체를 확정할 때는 목표 사진을 다시 참고할 수 있다. 저자는 심한 가림에서의 지각 신뢰도와 과제 지시의 구체성에 따라 달라지는 성능을 이 27B 모델의 미해결 한계로 꼽는다. [§2.1][interface] · [§7][limits]

**확인 제안.** 실물 인형 더미의 시작 배치를 짝지어 두 SFT checkpoint로 반복하고, 집어 든 장난감의 정체와 잘못된 성공 선언, 종료까지 걸린 시간을 함께 기록하면 simulation에서 주석이 준 이득이 마지막 물체 식별까지 이어지는지 평가할 수 있다. [Table 4][table4] · [Fig. 11][fig11]

[interface]: https://arxiv.org/html/2612.17172v1#S2.SS1
[chunks]: https://arxiv.org/html/2612.17172v1#S2.T1
[perception]: https://arxiv.org/html/2612.17172v1#S2.T2
[rcr]: https://arxiv.org/html/2612.17172v1#S3.SS1
[train]: https://arxiv.org/html/2612.17172v1#S3
[rl]: https://arxiv.org/html/2612.17172v1#S3.SS3
[protocol]: https://arxiv.org/html/2612.17172v1#S4.T3
[ablation]: https://arxiv.org/html/2612.17172v1#S4.SS2
[table4]: https://arxiv.org/html/2612.17172v1#S4.T4
[fig5]: https://arxiv.org/html/2612.17172v1#S4.F5
[table5]: https://arxiv.org/html/2612.17172v1#S4.T5
[latency]: https://arxiv.org/html/2612.17172v1#S5.F8
[hardware]: https://arxiv.org/html/2612.17172v1#S5.SS2
[families]: https://arxiv.org/html/2612.17172v1#S5.T6
[repeats]: https://arxiv.org/html/2612.17172v1#S5.SS3
[physical-score]: https://arxiv.org/html/2612.17172v1#S5.T7
[fig10]: https://arxiv.org/html/2612.17172v1#S5.F10
[fig11]: https://arxiv.org/html/2612.17172v1#S5.F11
[loop]: https://arxiv.org/html/2612.17172v1#S6
[limits]: https://arxiv.org/html/2612.17172v1#S7
[videos]: https://dagroup-pku.github.io/PyRUA-Lean/coder/#repeat-trials

### 관련 논문

- [Code as Policies가 지시를 실행 가능한 Python 코드로 옮기는 과정](/paper/p/2209.07753/)
- [OpenRUA가 ROS 2로 로봇 제어 기능을 제공하는 방식](/paper/p/2610.02459/)
- [HexaShell이 영상 좌표를 로봇 동작으로 바꾸는 방식](/paper/p/2610.23479/)
