---
layout: paper-brief
nav_exclude: true
section: paper
title: "Phycoder: Physical Coding Model via Efficient Reinforcement Learning for Generalizable and Native Robot-Use"
description: "Phycoder trains a 27B robot agent to plan and verify gripper motions. It reached 75% on LIBERO with about a tenth of PEAR’s estimated online training compute."
paper_id: "arxiv:2612.15470"
permalink: /paper/p/2612.15470/
comment_id: paper-2612.15470
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: ["Xvyuan Liu", "Honglin Zhang", "Zhiheng Zheng", "Zhaolu Wang", "Zhuohang Li", "Jingbo Xu", "Yuwei Du", "Jianjie Fang", "Xin Zhang", "Rongze Tang", "Wentao Jiang", "Zinuo Zhang", "Changxi Wen", "Xinchang Zhang", "Zekai Chen", "Lihong Wang", "Liangwei Qin", "Yiping Ma", "Shuohang Zhang", "Haisheng Su", "Fengli Xu", "Chen Gao", "Wei Wu", "Yong Li"]
affiliations: ["Tsinghua University", "Manifold AI", "Zhongguancun Academy", "Xi’an Jiaotong University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.15470v1
aliases: ["Phycoder", "SPARK", "SA-HDPO", "physical coding model", "robot-use reinforcement learning"]
resource_links:
  - label: Paper PDF
    url: https://arxiv.org/pdf/2612.15470v1
  - label: Project, demonstrations and compute accounting
    url: https://manifoldai-research.github.io/phycoder/
summary: "Phycoder lets a 27B vision-language model move a gripper through several waypoints, check what moved, and plan again. It reaches 75.0% on simulated LIBERO against PEAR’s 74.4%, with estimated online training costs of 3.1k and 33k H100-equivalent GPU-hours."
summary_ko: "Phycoder는 27B vision-language model이 그리퍼가 지날 waypoint 여러 개를 쓰고, 실제로 움직인 물체를 확인한 뒤 다음 동작을 정하게 한다. 시뮬레이션 LIBERO에서 Phycoder와 PEAR의 성공률은 75.0%와 74.4%였고, 저자가 H100 기준으로 환산한 온라인 학습량은 각각 약 3,100과 33,000 GPU시간이었다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.vlm, system.rua, agent.code-generation, agent.replanning, agent.failure-recovery, goal.compute-efficiency, goal.generalization, release.demo-video]
featured_tags: [system.rua, learning.online-rl, execution.action-chunking, bench.libero, goal.compute-efficiency]
conditions:
  - label: "Phycoder · Qwen3.8-27B with SPARK on all four LIBERO suites from the first update"
    source: "§§3.1–3.3 and 4.1–4.2, Fig. 2, Table 1, PDF pp. 4–8"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, lineage.vlm, trainstage.post-training, learning.online-rl, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, modality.language, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, execution.action-chunking, evalenv.simulation, bench.libero, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, evalcoverage.multi-task-evaluation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate, metric.training-time]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [signal.contact-binary, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "PEAR · published pre-MTP LIBERO checkpoint of the same Qwen3.8-27B base, with Long withheld during Stage 1"
    source: "Table 1 and §4.2, PDF pp. 7–8, project evaluation protocol and compute accounting"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, learning.online-rl, trainstage.post-training, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.training-time]
  - label: "Zero-shot LIBERO-Pro and LIBERO-Plus · held-out instructions, appearances, layouts and initial states"
    source: "§4.3 and Fig. 5, PDF p. 9"
    tags: [evalenv.simulation, bench.libero-pro, exposure.zero-shot, exposure.out-of-distribution, unseen.unseen-layout, unseen.unseen-pose, unseen.unseen-instruction, robust.sensor-noise, robust.visual-shift, robust.object-perturbation, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "SPARK · dispatch-order versus completion-order admission on matched streams and equal staleness caps"
    source: "§4.5 and Fig. 6d, PDF pp. 10–11"
    tags: [methodrole.ablation, probe.controlled-ablation, bench.libero, evalenv.simulation, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, scenario.long-horizon]
  - label: "RoboLab cube into the bowl · paired external and wrist-camera replay of a simulated placement"
    source: "Official project, RoboLab simulation demos, Cube into the bowl"
    tags: [evalenv.simulation, datasource.simulation-data, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, cameraview.multi-view, protocol.qualitative-demo, release.demo-video]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated]
      - [cameraview.wrist-camera, modality.rgb, origin.simulated]
  - label: "Physical game demonstrations · one Franka arm and a two-finger gripper"
    source: "Official project, Physical demos, tic-tac-toe, four-by-four Sudoku and sliding puzzle"
    tags: [evalenv.real-robot, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.pick-and-place, protocol.qualitative-demo, release.demo-video]
  - label: "Continued SPARK from a trained manipulation checkpoint · unseen simulated TwoArmLift"
    source: "Appendix A and Fig. A.2, PDF pp. 15–16"
    tags: [methodrole.proposed-method, learning.online-rl, trainstage.post-training, transfer.cross-embodiment-transfer, evalenv.simulation, armcount.bimanual, exposure.zero-shot, unseen.unseen-task, protocol.closed-loop-rollout, metric.success-rate]
figures:
  - image: /paper/p/2612.15470/images/phycoder-execution-and-training.webp
    alt:
      en: "Two live camera views, robot state and previous execution results enter a waypoint generator. An inverse-kinematics executor returns the next observation. The right panel shows group updates."
      ko: "현재의 외부·손목 영상과 로봇 상태, 지난 실행 결과가 waypoint 생성기로 들어가고 inverse kinematics 실행기가 다음 관측을 돌려준다. 오른쪽은 그룹별 학습 과정이다."
    caption:
      en: "Follow the dashed arrow from execution back to the next input. Only a completed movement can supply a receipt. The branches on the right compare several attempts that start in the same simulator state."
      ko: "점선을 따라가면 실행을 마친 동작의 결과가 다음 입력으로 돌아온다. 오른쪽 가지는 같은 시뮬레이터 상태에서 시작한 여러 시도에 학습 신호를 배분하는 과정을 보여준다."
    locator: "Fig. 2 · PDF p. 4"
    source: "https://arxiv.org/pdf/2612.15470v1#page=4"
  - image: /paper/p/2612.15470/images/robolab-cube-replay.webp
    alt:
      en: "Four frames of a simulated gripper approaching a colored cube next to a banana, closing around it, carrying it above the table and leaving it in the red bowl."
      ko: "바나나 옆 큐브에 접근해 그리퍼를 닫고 큐브를 든 뒤 빨간 그릇에 놓는 시뮬레이션의 네 장면. 각 장면 왼쪽 아래에 손목 영상이 있다."
    caption:
      en: "Read left to right across the two rows. At 0.20, 1.45, 2.75 and 4.70 seconds of the authors’ playback, the wrist inset keeps the cube visible as the outside view shows its path to the bowl. The 5.7-second clip plays at twice simulation speed."
      ko: "위에서 아래로 각 줄을 왼쪽부터 읽는다. 저자 영상의 0.20초, 1.45초, 2.75초, 4.70초 프레임이다. 외부 영상으로 이동 경로를, 왼쪽 아래 손목 영상으로 그리퍼 가까이의 큐브를 본다. 5.7초짜리 영상은 시뮬레이션의 2배속이다."
    locator: "Authors’ RoboLab replay · Cube into the bowl"
    source: "https://manifoldai-research.github.io/phycoder/#replays"
  - image: /paper/p/2612.15470/images/spark-credit-and-queue.webp
    alt:
      en: "Four SPARK diagnostics show late task progress, the first-grasp audit, reasoning and action weights, and how ordering and sampling alter admitted rollouts."
      ko: "학습 후반 과제별 변화, 첫 grasp 감사, 추론과 동작의 가중치, queue 및 sampling이 받아들이는 rollout의 변화를 나타낸 SPARK의 네 가지 진단."
    caption:
      en: "Panel b counts first grasps within failed Long rollouts. Panel d compares what enters the learner under two admission rules. Read its 43.6% and 68.7% bars as admission measurements, separately from the task completion rates in Table 1."
      ko: "b의 분모는 실패한 Long rollout이다. d의 43.6%와 68.7%는 두 규칙에서 Long rollout을 학습 batch에 받아들인 수치다. 과제 완료율은 표 1에서 따로 확인한다."
    locator: "Fig. 6 · PDF p. 10"
    source: "https://arxiv.org/pdf/2612.15470v1#page=10"
---

## At a Glance

- **Problem.** A vision-language model can spend a new inference call on every short movement and repeatedly encode images of a table that has already changed. One unsuccessful episode can also contain a good grasp that deserves to be preserved.
- **Contribution.** Phycoder writes a sequence of robot waypoints through the native text interface of Qwen3.8-27B and gets another look at the scene after execution. SPARK trains this policy with a binary task outcome from simulation and no human or teacher demonstrations.
- **Novelty.** The model carries forward a short record of verified motion and contact. SPARK compares attempts at their shared initial state, then assigns positive learning signal to efficient successful continuations and balances the weights of reasoning and action tokens.
- **Evidence.** LIBERO’s four-suite average reaches 75.0% in about 3,100 H100-equivalent GPU-hours. PEAR reports 74.4% at an estimated 33,000. On zero-shot LIBERO-Plus the success rates are 72.5% and 62.2%.
- **Limitation.** PEAR leads on the nominal Long suite, 53.2% to 47.5%. The published interaction counts use different episode populations. The real Franka examples on the project page are demonstration videos.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A colored cube is on a wooden table beside a banana. The target is the red bowl. In the authors’ RoboLab replay the outside camera shows the gripper descend while the wrist view brings the cube’s orange face into view between the fingers. The gripper closes, lifts the cube clear of the table, moves it over the bowl and releases it. Once the fingers withdraw, the outside view shows the cube resting inside. The clip gives the reader a way to check what moved. The description of the policy below comes from the paper. The video shows synchronized views of the movement and leaves the generated coordinates, the boundaries between model calls and the receipt text undisclosed. [RoboLab cube replay](https://manifoldai-research.github.io/phycoder/#replays) · [Fig. 2](https://arxiv.org/pdf/2612.15470v1#page=4)

{% assign replay = page.figures[1] %}{% include paper-figure.html figure=replay lang="en" %}

What can the model know before it moves? The task instruction identifies the goal. The live external and wrist RGB frames give it two perspectives. Proprioception supplies the current end-effector pose and gripper state. An optional fixed image can anchor the original scene. At the start, the record of previous executions is empty. For each turn the vision-language model emits a reasoning span, a small memory field and a chunk of waypoints. The memory field can summarize movements that have already been observed. A planned release over the bowl can therefore appear in the new motion program, while the first turn has no evidence with which to record a completed release. Intermediate images and past reasoning are dropped as new observations arrive. The authors report a peak prompt of 9,400 tokens inside a 14,000-token budget. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5)

The chunk is expressed in the robot base frame defined by its URDF, the file describing its links and joints. An inverse-kinematics executor converts the desired end-effector motion into robot motion. For the cube, closing the gripper and lifting are distinct actions, and placing it calls for the gripper to open at the destination. The model can encode several such waypoints in one call. The authors describe a 6-DoF interface, while the displayed waypoint shorthand lists x, y, z and the gripper command. Section 3.1 leaves the rotation encoding, the coordinate units and a fixed waypoint count unspecified. After executing a chunk, the simulator returns the measured pose change, the gripper state, contact indicators and a fresh pair of RGB images. Those signals can distinguish fingers closing around empty space from an object moving with the hand. The contact indication comes from the simulation. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5) · [Project method](https://manifoldai-research.github.io/phycoder/#method)

If the task is still open, the next call can inspect the latest views and a bounded ledger of those verified effects and issue a corrective chunk. The episode’s success label comes from the simulator’s terminal task predicate. The authors separately audit successful episodes that needed a correction after the first grasp missed. Median reasoning length was 1,890 tokens on a recovery turn, compared with 801 for a single-round decision. For episodes taking four or more rounds, the reported median rises to 11,600 tokens accumulated across the entire episode. This distinction matters for interpreting the 14.5-fold span. A robot can spend more total tokens across a difficult episode while keeping each next input small. The cube clip documents one completed placement. The token statistics describe groups of episodes. [§§4.3–4.4 and Fig. 4](https://arxiv.org/pdf/2612.15470v1#page=8) · [Recovery analysis](https://arxiv.org/pdf/2612.15470v1#page=10)

How does the policy learn a good first grasp from an outcome awarded only at the end? SPARK launches a group of rollouts from one initial simulator state. In a group containing both successes and failures, the first-turn advantage equals the binary outcome minus the group’s success fraction, divided by the standard deviation of that binary outcome. The first-turn advantages sum to zero. Once one gripper holds the cube and another has missed it, their next images differ. A comparison between these later commands would now mix up the value of a command with the state in which it was tried. SPARK sets the post-branch advantage of failed trajectories to zero. Their first actions still receive the shared-start signal, even when a failed episode began with a valid grasp. Among wins, it selects continuations close in length to the shortest success in the group and reduces the credit on slower eligible ones. A group’s only success passes the gate even when solving the task took many turns. In an audit of failed LIBERO-Long rollouts, 79.6% had already made a valid first-turn grasp. [Eqs. 1–2 and Proposition 1](https://arxiv.org/pdf/2612.15470v1#page=5) · [Fig. 6b](https://arxiv.org/pdf/2612.15470v1#page=10)

Two details connect these advantages to actual training. Reasoning accounts for about 86.6% of generated tokens. Within an active turn SPARK reweights the reasoning and action-and-memory spans so they each receive half the aggregate weight. A short coordinate sequence can then contribute to the update even after a long visual explanation. The optimizer clips policy ratios and uses a forward-KL penalty against a reference policy that advances when the learned policy has moved far enough. Separately, a group in which every fresh trajectory fails has no reward contrast. Before any replay, the trainer records those failures in its estimate of task difficulty. If its buffer holds a previous verified win for that exact task and training initial state, it can insert one under a replay cap and recompute its log probabilities at the current step’s starting weights. This makes a rare success available for learning while keeping the progress estimate tied to fresh attempts. The held-out evaluation states are disjoint from the states eligible for replay. [§§3.2–3.3](https://arxiv.org/pdf/2612.15470v1#page=6) · [Replay and evaluation protocol](https://arxiv.org/pdf/2612.15470v1#page=7)

## Evidence

The main experiment starts with the general Qwen3.8-27B base model. It already solves 8.1% of the nominal LIBERO evaluation through the multi-waypoint interface before robot RL. SPARK trains on 40 simulated manipulation tasks from the Spatial, Object, Goal and Long suites together from the first update. Each episode earns a binary terminal reward. The authors fix initial states for evaluation, exclude them from their training pool and weight the four suite scores equally. The comparator, PEAR, uses the same pretrained base, native reasoning and binary simulator rewards without demonstrations. It withholds Long during its first training stage, keeps the interaction history and emits shorter commands. Its results come from its published evaluation. Table 1 gives percentages without per-system trial counts, paired outcomes or uncertainty intervals for the 0.6-point nominal difference. [§4.1 and Table 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [Authors’ evaluation protocol](https://manifoldai-research.github.io/phycoder/#figure)

| Simulation evaluation | PEAR success | Phycoder success | Difference |
| --- | ---: | ---: | ---: |
| LIBERO Spatial | 85.8% | 87.5% | +1.7 pp |
| LIBERO Object | 97.0% | 95.0% | −2.0 pp |
| LIBERO Goal | 61.4% | 70.0% | +8.6 pp |
| LIBERO Long | 53.2% | 47.5% | −5.7 pp |
| Nominal LIBERO, equal-suite mean | 74.4% | 75.0% | +0.6 pp |
| LIBERO-Pro, zero-shot | 62.1% | 62.4% | +0.3 pp |
| LIBERO-Plus, zero-shot | 62.2% | 72.5% | +10.3 pp |

The Goal improvement and the Long deficit nearly disappear into the nominal average. On LIBERO-Plus, where the original checkpoint faces changes at test time, moving the robot’s initial state yields 37.9% for PEAR and 80.0% for Phycoder. The result under sensor noise is 60.0% and 80.0%, respectively. The initial-state advantage of 42.1 percentage points is a result for that specific perturbation. The difference for the whole Plus benchmark is 10.3 points, and on LIBERO-Pro it narrows to 0.3. Current observations and a short ledger offer a plausible way to recover when the start changes. These systems also differ in their actions, curriculum and optimizer, so the table measures a difference between complete systems. [Table 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [Fig. 5 and §4.3](https://arxiv.org/pdf/2612.15470v1#page=9)

The computation figures depend on how the authors put two training runs on one scale. They convert Phycoder’s A800 runtime to about 3,100 H100-equivalent GPU-hours using dense BF16 throughput. For PEAR they start from its published 50,000 GPU-hour full run and allocate cost up to the LIBERO checkpoint according to the fraction of training updates completed. That estimate assumes equal cost per update and uses PEAR’s published run before multi-token prediction (MTP), giving about 33,000 H100-equivalent hours. The resulting ratio of approximately 10.6 concerns online LIBERO training. The project page also clarifies the populations behind the round counts. Phycoder’s 2.89 rounds are averaged over successful evaluation episodes, while PEAR’s 19.7 are averaged over LIBERO and RoboDojo training rollouts. A matched timing comparison would need both systems to act on the same evaluation starts and record elapsed time including generation and motion. [Fig. 4 and §4.2](https://arxiv.org/pdf/2612.15470v1#page=8) · [Project compute and interaction accounting](https://manifoldai-research.github.io/phycoder/#figure)

One comparison holds its input stream fixed. SPARK collects many groups asynchronously, so a fast one-stage attempt can finish and occupy a learner slot while a longer one is still running. On matched rollout streams with the same cap on policy staleness, the authors change how queued groups are admitted. The completion-order queue admits groups as they finish. The dispatch-order queue looks at when each group was started. Long-rollout admission rises from 43.6% to 68.7%, a difference of 25.1 percentage points or 57.6% relative to the first value. This measures which trajectories make it into training. Separately, filtering inefficient winning tails reduces the active backward-token load to 54% and raises learner-update throughput to 2.17 times its full-tail reference. Each measurement identifies a source of savings within the trainer. Neither experiment supplies a matched robot execution time. [Fig. 6c–d](https://arxiv.org/pdf/2612.15470v1#page=10) · [§4.5](https://arxiv.org/pdf/2612.15470v1#page=11)

{% assign audit = page.figures[2] %}{% include paper-figure.html figure=audit lang="en" %}

Two other evaluations have their own starting points. Appendix A continues online training from an already trained manipulation checkpoint and reports 81.35% on standard LIBERO and a rise from 15% to 90% on unseen simulated bimanual TwoArmLift. Its progress axis is normalized from start to finish, so the appendix gives no absolute cost for adding those gains to the base-model run. On the project site, one physical Franka arm with a two-finger gripper plays tic-tac-toe, fills a 4-by-4 Sudoku and moves sliding-puzzle tiles. These selected videos establish the kind of physical behavior demonstrated. The authors give playback speeds without repeated-trial counts or hardware success rates. For reproduction, the paper names the Hugging Face repository `manifoldai-research/phycoder`. On December 10, 2026, anonymous requests to its model page and model-file listing both returned HTTP 401, leaving anonymous checkpoint download unverified. [Appendix A](https://arxiv.org/pdf/2612.15470v1#page=15) · [Physical demonstrations](https://manifoldai-research.github.io/phycoder/#demos) · [Model location on the paper’s title page](https://arxiv.org/pdf/2612.15470v1#page=1)

## Further Analysis

A useful design choice for a robot-use policy is to record what a movement achieved only after new observations arrive. The failed-Long audit gives a concrete reason to preserve a good grasp when training on episodes that later go wrong, while the lower final Long score leaves open which later subgoals still defeat the trained policy. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [Fig. 6b](https://arxiv.org/pdf/2612.15470v1#page=10)

**Proposed check.** Keep the model, waypoint executor, credit assignment and training budget fixed, vary the observation history between the bounded receipt ledger and the full transcript, and record both the first failed subgoal and wall-clock time on the same held-out starts. [§§4.1–4.3](https://arxiv.org/pdf/2612.15470v1#page=7)

### Related Papers

- [How CaPtain credits observation steps that do not move the robot](/paper/p/2610.40799/)
- [How PEAR teaches a reasoning model using simulated task success](/paper/p/2611.18562/)
- [Why PyRUA-Coder keeps action context in Python comments](/paper/p/2612.17172/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 짧은 동작마다 vision-language model을 다시 부르고 과거 영상을 누적하면 이미 바뀐 테이블을 계속 인코딩한다. 한 에피소드가 실패했다는 사실만으로는 그 안에서 성공했던 첫 grasp를 가려내기 어렵다.
- **기여.** Phycoder는 Qwen3.8-27B의 원래 텍스트 인터페이스로 로봇이 지날 waypoint 여러 개를 작성하고, 실행을 마친 뒤 장면을 다시 본다. SPARK는 사람이나 teacher의 시연 없이 시뮬레이터의 이진 과제 결과로 이 policy를 학습한다.
- **Novelty.** 모델은 확인된 이동과 접촉만 짧게 기록한다. 학습 때는 같은 시작 상태에서 시도한 첫 동작끼리 비교하고 이후에는 효율적인 성공 경로에 양의 신호를 배분하며, 추론과 동작 토큰의 가중치를 맞춘다.
- **검증.** LIBERO 네 suite 평균은 Phycoder 75.0%, PEAR 74.4%였다. 저자가 추정한 온라인 학습량은 H100 환산 약 3,100 대 33,000 GPU시간이었고, zero-shot LIBERO-Plus에서는 72.5% 대 62.2%였다.
- **한계.** 표준 Long suite에서는 PEAR가 53.2%로 Phycoder의 47.5%를 앞선다. 두 모델의 평균 상호작용 횟수는 에피소드를 고른 기준이 다르다. 실제 Franka 결과는 프로젝트의 시연 영상으로 제시된다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

테이블 위에 색깔 큐브와 바나나가 있고, 옮길 곳은 빨간 그릇이다. 저자가 공개한 RoboLab 영상에서 외부 카메라로 보면 그리퍼가 큐브를 향해 내려가고, 동시에 손목 카메라에서는 큐브의 주황색 면이 두 손가락 사이를 채운다. 그리퍼가 닫히자 큐브가 테이블에서 떨어져 손과 함께 올라간다. 그릇 위에서 손을 열고 물러난 뒤에도 큐브는 그릇 안에 남는다. 두 영상만으로도 손이 목표 위치까지 갔는지와 물체까지 함께 옮겼는지를 따로 확인할 수 있다. 이 장면에서 독자가 직접 볼 수 있는 것은 이동의 순서와 결과다. 모델이 작성한 좌표, 모델 호출이 나뉜 시점, 실행 결과를 담은 문구는 영상에 표시되지 않아 아래 과정은 논문의 제어 명세에 따라 설명한다. [저자의 RoboLab 큐브 영상](https://manifoldai-research.github.io/phycoder/#replays) · [그림 2](https://arxiv.org/pdf/2612.15470v1#page=4)

{% assign replay = page.figures[1] %}{% include paper-figure.html figure=replay lang="ko" %}

첫 동작을 정하기 전에 모델에 무엇이 들어갈까? 지시문으로 목표를 정하고, 현재 외부·손목 RGB 영상으로 gripper와 물체의 상대 위치를 본다. Proprioception은 현재 end-effector pose와 gripper의 열림·닫힘 상태를 전한다. 처음 장면의 영상을 고정해 두고 이후에도 참조하는 선택지도 있다. 첫 turn에는 이전 동작을 기록할 칸이 비어 있다. 모델은 현재 상황을 추론한 텍스트, 짧은 memory, 실행할 waypoint 묶음인 action chunk를 순서대로 생성한다. 그릇 위에서 손을 연다는 계획은 당장 새 chunk에 넣을 수 있다. 반면 방금 본 최초 장면에는 이미 큐브를 놓았다고 memory에 쓸 근거가 없다. 다음 관측이 들어오면 중간 영상과 이전 추론 문장은 입력에서 빠진다. 저자가 보고한 실제 입력의 최댓값은 9,400토큰이었고 설정한 한도는 14,000토큰이었다. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5)

모델이 작성한 chunk의 좌표 기준은 로봇 링크와 관절 구조를 기술하는 URDF의 base frame이다. 실행기가 inverse kinematics를 풀어 end-effector가 waypoint를 지나도록 로봇을 움직인다. 큐브를 쥐는 gripper 명령과 큐브를 들어 올리는 자세 명령, 그릇 위에서 손을 펴는 명령을 한 번의 모델 호출에 담을 수 있다. 원문은 이 인터페이스를 6-DoF라고 설명하고, §3.1의 축약식에는 waypoint마다 x, y, z와 gripper 명령을 적는다. 회전을 어떻게 직렬화하는지, 좌표의 수치 단위가 무엇인지, waypoint 수를 일정하게 고정하는지까지는 이 식으로 결정할 수 없다. Chunk를 실행한 뒤 시뮬레이터가 실제 자세 변화량, 그리퍼 상태, 접촉 표시, 새로운 외부·손목 영상을 돌려준다. 이 기록이 저자가 부르는 receipt다. 빈 공간에서 손만 닫힌 경우와 큐브가 손을 따라 움직인 경우를 구분할 단서가 여기에 생긴다. 접촉 표시는 시뮬레이터가 제공한다. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5) · [프로젝트 실행 구조](https://manifoldai-research.github.io/phycoder/#method)

아직 과제가 끝나지 않았다면 다음 호출은 이 결과를 압축해 둔 기록과 새 RGB 영상을 읽고 궤적을 보정한다. 에피소드의 성공 여부는 시뮬레이터가 마지막에 과제 조건을 검사해 결정한다. 저자는 첫 grasp가 빗나간 뒤 고쳐서 성공한 사례들의 추론 길이도 조사했다. 한 번에 동작을 끝낸 경우의 중앙값은 801토큰이고, grasp를 수정하기 위해 다시 판단한 turn의 중앙값은 1,890토큰이다. 네 turn 이상 필요했던 다단계 에피소드의 중앙값 11,600토큰은 한 에피소드 전체에서 생성한 추론을 합산한 값이다. 따라서 저자가 말하는 14.5배 범위에는 turn당 측정값과 에피소드 누계가 함께 들어 있다. 어려운 과제에서 총 추론량을 늘려도 다음 턴에 넘기는 입력은 같은 한도를 유지할 수 있다. 앞의 큐브 영상은 실제 이동 한 건을 보여주며 이 통계는 여러 성공 에피소드에서 계산했다. [그림 4와 §4.2](https://arxiv.org/pdf/2612.15470v1#page=8) · [§4.4의 측정 단위](https://arxiv.org/pdf/2612.15470v1#page=10)

마지막에 한 번 받는 성공·실패 신호로 어느 동작을 더 자주 생성하도록 학습할까? SPARK는 시뮬레이터의 동일한 초기 상태에서 여러 rollout을 시작한다. 성공과 실패가 모두 나온 그룹에서는 각 시도의 최종 보상에서 그룹 성공률을 빼고, 그 이진 보상의 표준편차로 나눈 값을 첫 turn의 advantage로 쓴다. 같은 장면에서 고른 첫 동작들에 배분된 advantage의 합은 0이다. 하나는 큐브를 쥐고 다른 하나는 놓쳤다면 다음 turn이 보는 장면은 이미 다르다. 이때 두 번째 동작에 첫 turn과 같은 방식으로 점수를 매기면, 잘못된 동작을 골랐기 때문에 불리한지 이미 불리한 상태를 물려받았는지 구분하기 어렵다. SPARK는 분기 이후에 실패한 궤적의 advantage를 0으로 놓는다. 첫 동작에는 여전히 공통 시작 상태의 비교 결과가 들어가므로, 유효한 grasp로 시작한 실패 에피소드도 첫 turn에서는 음의 신호를 받을 수 있다. 성공한 궤적 중에서는 그룹에서 가장 짧게 끝낸 경우에 가까운 것만 남기고, 같은 그룹에서도 더 오래 걸린 성공에는 작은 가중치를 준다. 그 그룹의 유일한 성공이라면 오래 걸려도 통과시킨다. 실제로 LIBERO-Long에서 최종 실패한 rollout을 조사하니 79.6%가 첫 turn에서는 유효한 grasp를 실행했다. [식 1–2와 명제 1](https://arxiv.org/pdf/2612.15470v1#page=5) · [그림 6b](https://arxiv.org/pdf/2612.15470v1#page=10)

이 신호가 학습으로 이어질 때 두 가지 문제가 더 생긴다. 생성한 토큰의 평균 86.6%가 추론 문장이어서 모든 토큰에 똑같은 가중치를 주면 짧은 동작 좌표가 update에 기여할 기회가 적다. SPARK는 학습 신호가 있는 turn마다 추론 구간과 동작·memory 구간의 총가중치를 절반씩으로 맞춘다. Optimizer는 policy ratio를 clipping하고, policy가 충분히 바뀌면 갱신하는 참조 모델과의 forward KL로 변화량을 조절한다. 한편 새로운 시도가 전부 실패한 그룹에서는 처음 상태가 같아도 보상 차이를 계산할 수 없다. 이때 trainer는 우선 이번 실패들을 그대로 반영해 과제 난이도 추정치를 갱신한다. 그런 다음 같은 과제의 정확히 같은 학습용 초기 상태에서 자신이 과거에 거둔 성공을 buffer에서 찾아, 재사용 한도 안에서 한 건을 넣을 수 있다. 그 궤적의 토큰 확률도 이번 update 시작 시점의 모델로 다시 계산한다. 이것으로 드물게 얻은 성공을 재학습하면서도 훈련 진척도를 과거 성공으로 부풀리지 않는다. 평가에 쓸 고정 초기 상태는 이 buffer를 만드는 훈련 상태와 분리했다. [§§3.2–3.3](https://arxiv.org/pdf/2612.15470v1#page=6) · [Replay와 평가 조건](https://arxiv.org/pdf/2612.15470v1#page=7)

## 검증 결과

주 실험의 출발점은 범용 Qwen3.8-27B base model이다. 로봇 RL 전에도 같은 multi-waypoint 인터페이스로 평가하면 표준 LIBERO의 8.1%를 해결했다. SPARK는 시뮬레이션의 Spatial, Object, Goal, Long 네 suite에 속한 조작 과제 40개를 첫 update부터 함께 학습하며, 보상은 각 에피소드가 끝났을 때 받는 이진 결과다. 평가용 초기 상태를 고정해 훈련 상태와 겹치지 않게 한 뒤 네 suite의 성공률에 동일한 가중치를 주어 평균을 냈다. 비교 대상 PEAR도 같은 pretrained 모델, 시연 없는 이진 보상, 원래의 추론 기능을 쓴다. PEAR는 학습 첫 단계에서 Long을 빼고, 모델이 과거 영상을 누적해 보며 더 짧은 명령을 내린다. PEAR의 수치는 발표된 자체 평가에서 가져왔다. 표 1에는 두 시스템을 같은 초기 상태에서 짝지은 시행별 결과, 시스템별 시행 횟수, 평균 차이 0.6%p의 불확실성 구간이 제시되지 않는다. [§4.1과 표 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [저자가 명시한 평가 조건](https://manifoldai-research.github.io/phycoder/#figure)

| 시뮬레이션 평가 조건 | PEAR 성공률 | Phycoder 성공률 | 차이 |
| --- | ---: | ---: | ---: |
| LIBERO Spatial | 85.8% | 87.5% | +1.7%p |
| LIBERO Object | 97.0% | 95.0% | −2.0%p |
| LIBERO Goal | 61.4% | 70.0% | +8.6%p |
| LIBERO Long | 53.2% | 47.5% | −5.7%p |
| 표준 LIBERO, 4개 suite 동일 가중 평균 | 74.4% | 75.0% | +0.6%p |
| LIBERO-Pro, zero-shot | 62.1% | 62.4% | +0.3%p |
| LIBERO-Plus, zero-shot | 62.2% | 72.5% | +10.3%p |

표준 평균만 보면 Goal에서 얻은 개선과 Long에서 생긴 손실이 서로 상당 부분 상쇄된다. 학습을 마친 checkpoint에 새 평가 조건을 적용한 LIBERO-Plus에서는 로봇의 초기 상태를 바꾸었을 때 PEAR가 37.9%, Phycoder가 80.0%였다. 센서 신호에 잡음을 가했을 때는 각각 60.0%, 80.0%였다. 42.1%p의 차이는 그중에서도 초기 상태 변경 조건의 결과다. Plus 전체에서는 차이가 10.3%p이고 다른 일반화 평가인 LIBERO-Pro에서는 0.3%p다. 바뀐 시작 자세를 현재 영상에서 다시 읽고 동작을 고칠 수 있다는 설명은 제안 방식과 들어맞는다. 다만 두 시스템은 관측 이력 외에도 행동 표현, 과제 도입 순서, optimizer가 달라 표가 비교하는 대상은 이 요소들을 결합한 전체 시스템이다. [표 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [그림 5와 §4.3](https://arxiv.org/pdf/2612.15470v1#page=9)

학습 계산량은 두 실행을 어떻게 같은 단위로 옮겼는지까지 봐야 한다. 저자는 Phycoder의 A800 실행 시간을 dense BF16 처리량 비율로 환산해 H100 기준 약 3,100 GPU시간을 얻었다. PEAR 쪽은 공개된 전체 실행의 50,000 GPU시간에 LIBERO checkpoint까지 끝낸 update의 비율을 곱했다. 각 update의 비용이 같다고 가정하고 multi-token prediction(MTP) 도입 전 실행을 택한 추정값이 약 33,000시간이다. 여기에서 계산하는 약 10.6배는 LIBERO 온라인 학습량의 비율이다. 동작 횟수를 비교한 2.89와 19.7에도 분모의 차이가 있다. Phycoder의 2.89회는 성공한 평가 에피소드에서 낸 평균이고, PEAR의 19.7회는 LIBERO와 RoboDojo의 훈련 rollout에서 낸 평균이다. 실행 시간을 비교하려면 두 모델을 같은 평가 초기 상태에 놓고 텍스트 생성 시간과 로봇의 실제 이동 시간을 함께 재야 한다. [그림 4와 §4.2](https://arxiv.org/pdf/2612.15470v1#page=8) · [저자의 계산량·상호작용 횟수 설명](https://manifoldai-research.github.io/phycoder/#figure)

무엇을 바꾸었는지 좁혀서 볼 수 있는 대조가 학습용 queue 실험이다. 여러 그룹을 비동기로 실행하면 한 번에 끝나는 과제가 먼저 도착해, 여러 단계가 필요한 시도가 진행되는 사이에 학습 batch를 채울 수 있다. 저자는 같은 rollout stream을 넣고, 궤적을 생성한 policy가 현재 학습 중인 policy에 비해 얼마나 오래되어도 되는지 그 한도도 같게 두었다. 먼저 완료된 그룹을 먼저 받는 queue와 먼저 시작한 그룹을 우선하는 queue를 비교하자 Long rollout의 수용률이 43.6%에서 68.7%로 올랐다. 두 값의 차이는 25.1%p이며 시작값 43.6%를 분모로 하면 57.6%의 상대 증가다. 여기서 측정한 것은 훈련 batch에 들어간 궤적의 변화다. 저자는 별도로, 성공했더라도 비효율적으로 길어진 후속 구간을 거르는 조건에서 역전파 대상 토큰이 전체 구간 학습 때의 54%로 줄고 learner update 처리량이 2.17배가 된다고 보고한다. 어느 조건에서 처리 비용이 줄었는지를 판단할 때는 이 두 trainer 측정과 로봇이 과제를 끝내는 시간을 따로 읽어야 한다. [그림 6c–d](https://arxiv.org/pdf/2612.15470v1#page=10) · [§4.5](https://arxiv.org/pdf/2612.15470v1#page=11)

{% assign audit = page.figures[2] %}{% include paper-figure.html figure=audit lang="ko" %}

부록 A와 실제 로봇 영상의 출발 조건도 따로 확인할 필요가 있다. 부록 A는 이미 조작을 학습한 checkpoint에서 온라인 RL을 이어가 표준 LIBERO 81.35%를 얻었고, 학습 때 보지 않은 시뮬레이션 양팔 과제 TwoArmLift는 15%에서 90%로 올랐다. 가로축은 추가 학습의 처음부터 끝까지를 백분율로 환산한 값이라, 이 성능에 이르기까지의 절대 GPU시간은 제시되지 않는다. 프로젝트에는 두 손가락 그리퍼가 달린 실제 Franka 한 팔로 틱택토를 하고, 4×4 스도쿠를 채우고, 슬라이딩 퍼즐 말을 옮기는 시연도 있다. 각 영상의 재생 배속은 공개했고, 시행을 반복한 횟수나 실물 과제별 성공률은 공개된 설명에서 확인할 수 없다. 재현 자료로 논문 첫 장에는 Hugging Face의 `manifoldai-research/phycoder`가 적혀 있다. 2026년 12월 10일 로그인하지 않고 해당 모델 페이지와 파일 목록을 요청했을 때 둘 다 HTTP 401을 반환해, 익명으로 checkpoint를 받을 수 있는지는 확인하지 못했다. [부록 A](https://arxiv.org/pdf/2612.15470v1#page=15) · [실물 시연](https://manifoldai-research.github.io/phycoder/#demos) · [모델 위치가 적힌 논문 첫 장](https://arxiv.org/pdf/2612.15470v1#page=1)

## 추가 분석

이 논문에서 가져갈 수 있는 설계는 다음 관측이 들어와야만 방금 동작으로 이룬 일을 기록하도록 하는 것이다. 실패한 Long rollout 중 첫 grasp가 유효했던 비율을 보면 뒤에서 실패한 에피소드에서도 좋은 grasp를 학습에 보존할 이유가 있다. 동시에 최종 Long 성공률은 PEAR보다 낮아, grasp 이후 어느 하위 목표에서 여전히 막히는지까지는 남은 질문이다. [§3.1](https://arxiv.org/pdf/2612.15470v1#page=5) · [표 1](https://arxiv.org/pdf/2612.15470v1#page=7) · [그림 6b](https://arxiv.org/pdf/2612.15470v1#page=10)

**확인 제안.** 모델과 waypoint 실행기, credit 배분, 학습 예산을 고정하고 관측 이력만 짧은 receipt 기록과 전체 transcript로 바꾼 뒤, 같은 평가 초기 상태에서 처음 실패한 하위 목표와 실제 경과 시간을 함께 기록하면 이력 선택의 효과를 분리할 수 있다. [§§4.1–4.3](https://arxiv.org/pdf/2612.15470v1#page=7)

### 관련 논문

- [CaPtain이 로봇을 움직이지 않는 관측에도 보상을 주는 원리](/paper/p/2610.40799/)
- [PEAR가 시뮬레이션의 성공 보상으로 추론 모델을 학습하는 과정](/paper/p/2611.18562/)
- [PyRUA-Coder가 행동 맥락을 Python 주석에 남기는 이유](/paper/p/2612.17172/)
