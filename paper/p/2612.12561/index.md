---
layout: paper-brief
nav_exclude: true
section: paper
title: 'HanToken: Compact Visuomotor Policies for Bimanual Dexterous Imitation'
description: "HanToken shares hand mappings and predicts short finger trajectories for bimanual control. On four DexJoCo tasks, success rose from 49% to 68.3% with the same data."
paper_id: arxiv:2612.12561
permalink: /paper/p/2612.12561/
comment_id: paper-2612.12561
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Yanan Zhou
- Zhaoyan Qian
- Zihao Li
- Weiming Zhi
affiliations:
- The University of Sydney
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12561v1
aliases:
- HanToken
resource_links:
- label: Project
  url: https://aus.bot/research/hantoken/
- label: Release guide
  url: https://github.com/YananZHOU5555/HanToken
- label: Bench2Dex checkpoints
  url: https://huggingface.co/B111ue/hantoken-bench2dex
- label: Demonstrations
  url: https://huggingface.co/datasets/B111ue/HanToken-Dataset
paper_format: method
paper_tags:
- domain.robotics
- topic.dexterous-manipulation
- armcount.bimanual
- learning.imitation-learning
- contribution.method
- action.joint-position
- backbone.transformer
featured_tags:
- topic.dexterous-manipulation
- armcount.bimanual
- learning.imitation-learning
- contribution.method
conditions:
- label: Real Nero arms with WujiHand 2, eight bimanual tasks
  source: Figs. 7–8
  tags:
  - evalenv.real-robot
  - eefmodel.wuji-hand-2
  - armcount.bimanual
  - morphology.five-finger
  - modality.rgb
  - modality.proprioception
  - metric.success-rate
  - object.articulated-object
- label: DexJoCo, task success and fixed-data ablations
  source: Tables I, III–IV
  tags:
  - evalenv.simulation
  - bench.dexjoco
  - metric.success-rate
  - ablation.data-matched
  - eef.dexterous-hand
  - action.joint-position
- label: Bench2Dex ten tasks, held conditions
  source: Tables I, III
  tags:
  - evalenv.simulation
  - bench.bench2dex
  - metric.success-rate
  - eef.dexterous-hand
- label: Public simulated checkpoints and real teleoperation data
  source: Author release guide; Fig. 8
  tags:
  - release.open-weights
  - datasource.robot-demonstrations
  - collectionmethod.teleoperation
  - release.open-data
summary: HanToken pools imitation targets across fingers, hands and short time blocks while predicting a full bimanual action. Fixed-data ablations separate the gains from changing the prediction unit and sharing hand mappings, and a bottle-opening rollout exposes the cost of missing the instant a grip must change.
summary_ko: HanToken은 손가락 하나의 네 시점 궤적을 공통 출력층에서 예측해 양손의 시연을 함께 학습한다. 같은 데이터에서 출력 단위와 좌우 mapping의 효과를 따로 비교하고, 실물 물병에서 파지를 바꿔야 할 순간을 놓친 사례까지 살핀다.
figures:
- image: /paper/p/2612.12561/images/hantoken-fig2-joint-decoder.png
  alt:
    en: Diagram tracing camera views and joint angles through mirror normalization, the action decoder and a shared four-position hand readout.
    ko: 카메라와 관절 입력이 mirror normalization과 action decoder를 거쳐 관절당 네 목표 위치를 내는 공통 출력층으로 이어지는 그림.
  caption:
    en: Follow the two hand queries from mirror normalization to the shared readout. Each arm keeps its own output branch. The bottom row shows which joint slots and demonstration targets participate in training.
    ko: 양손 query가 mirror normalization에서 공통 readout까지 이어지는 경로를 따라가 보자. 양팔은 각각 출력층을 둔다. 아래에는 손 설계별 유효 관절과 학습에 쓰는 시연 목표가 표시돼 있다.
  locator: Fig. 2 · PDF p. 3
  source: https://arxiv.org/pdf/2612.12561v1#page=3
- image: /paper/p/2612.12561/images/hantoken-fig9-bottle-release.png
  alt:
    en: Six frames showing the hands steadying a bottle, turning and regripping its cap, then losing the detached cap.
    ko: 병을 지탱하고 뚜껑을 돌리다가 손가락을 펴서 다시 잡고, 마지막에는 분리된 뚜껑을 놓치는 여섯 장면.
  caption:
    en: Frames 3 and 4 show the fingers opening and taking another grip. By frame 5 the freed cap is outside the grasp. The authors use this additional recording to describe a failure mode.
    ko: 3–4번째 프레임에서는 손가락을 폈다가 다시 잡는다. 5번째에는 분리된 뚜껑이 이미 손에서 벗어나 있다. 저자들이 실패 과정을 살피기 위해 제시한 별도 기록이다.
  locator: Fig. 9 · PDF p. 8
  source: https://arxiv.org/pdf/2612.12561v1#page=8
- image: /paper/p/2612.12561/images/hantoken-fig7-robot-trials.png
  alt:
    en: Eight real-robot task sequences, each with three images and success-rate bars for HanToken, GR00T N1.7, π0.5 and ACT.
    ko: 실물 여덟 과제의 진행 장면 세 개와 HanToken, GR00T N1.7, π0.5, ACT의 성공률을 나란히 제시한 그림.
  caption:
    en: Read each task from the first contact through its final action, then compare the four success bars. Each bar covers 20 consecutive trials. Task 3 shows the two latches and lid lift, while tasks 5 and 7 give the largest margins over the best baseline.
    ko: 과제별 첫 접촉부터 마지막 동작까지 본 뒤 오른쪽 성공률을 비교한다. 막대 하나가 방법별 연속 20회다. 과제 3에는 두 걸쇠를 풀고 뚜껑을 드는 과정이, 과제 5와 7에는 가장 높은 baseline과의 최대 격차가 보인다.
  locator: Fig. 7 · PDF p. 7
  source: https://arxiv.org/pdf/2612.12561v1#page=7
---

## At a Glance

- **Problem.** A demonstration gives a target for every finger at every step. If different output weights learn each joint or each future offset, a finger curl seen early on the left gives little direct supervision to the same motion later on the right.
- **Contribution.** HanToken uses one decoder to coordinate both arms and hands. A shared output layer learns four consecutive position targets for a single finger joint from examples on either side.
- **Novelty.** The policy aligns joint order and rotation direction, keeps finger identity and position along the kinematic chain, and gives each four-step block its own query. The same weights can produce a steady left grasp and a turning right grasp.
- **Evidence.** On four DexJoCo tasks with fixed demonstrations, mean success rose from 49.0% for per-step action vectors to 59.3% for short joint trajectories and 68.3% with shared hand mappings. On the physical robot HanToken completed 107 of 160 trials across eight tasks, compared with 56 for GR00T N1.7.
- **Limitation.** All seven hand designs in the multi-hand evaluation appeared during training. A separate bottle-opening recording also shows a cap slipping free when its final turn looks much like a routine regrasp.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

Opening a water bottle calls for two quite different grasps. The left hand supports the bottle. The right hand turns the cap, opens its fingers to reposition them, and takes another grip. Early in the turn the threads hold the cap while the fingers open. At the end those same fingers must keep the loose cap. A demonstration provides target angles for these motions, but only a few examples of the instant when the required grasp changes. HanToken asks how much of the motor pattern can be learned from other fingers, from the other hand, and from earlier or later turns. [§III, p. 2](https://arxiv.org/pdf/2612.12561v1#page=2) · [Fig. 9, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

### From physical angles to a query for one joint

The hardware has two seven-joint Nero arms, each carrying a five-finger WujiHand 2 with 20 actuated joints. One overhead D435 sees the shared workspace. A D405 at each wrist sees the nearby fingers and object as the wrist moves. The operator wears Wuji gloves and VIVE trackers to collect demonstrations. At deployment the policy reads the three camera views and the robot's measured joint state. A frozen visual encoder turns each image into patches identified by view and image position. A state token combines the hand states through a shared projection and the arm states through separate projections. The deployment inputs supply visual and proprioceptive evidence about the grip. [§IV, p. 2](https://arxiv.org/pdf/2612.12561v1#page=2) · [Fig. 8 and §V-C, p. 7](https://arxiv.org/pdf/2612.12561v1#page=7)

Consider the main knuckle of an index finger. It can occupy different actuator slots on two hands. A physical spreading motion can even increase the encoder angle on one side and decrease it on the other. The authors match the slots and give joint *j* a sign *dⱼ* of +1 or −1. They use aligned training commands from corresponding active joints to estimate a mean *μⱼ* and scale *σⱼ*. A measured angle *qⱼ* enters the network as *(dⱼqⱼ − μⱼ)/σⱼ*. A common embedding maps that scalar to a feature, and a joint identity embedding retains the side and finger. Thus an outward motion can teach the same input mapping on either hand while the decoder can still tell which hand holds the bottle. [§IV-A, Eqs. 2–3, p. 2](https://arxiv.org/pdf/2612.12561v1#page=2)

The policy makes eight queries for that knuckle to cover a 32-step horizon in nonoverlapping four-step blocks. Every query starts with the knuckle's current measured angle. The future-command slots start at zero during training and execution. A 20-joint hand contributes 160 valid queries, while a six-joint hand contributes 48. The decoder can identify a finger and its joint depth on both designs, mask unused slots and inactive hands, and condition on design and task during multi-hand training. Passive joints have no independent command target. [§IV-A and Fig. 2, pp. 2–3](https://arxiv.org/pdf/2612.12561v1#page=3)

### How one output layer learns different motions

Each query attends to the visual and state tokens and to the action queries for both arms and hands. Rotary position encodings identify the finger chain, joint depth and time block. An attention bias distinguishes the same side from the opposite side. A query for the left knuckle can therefore use information about the right wrist and a later finger movement. Its resulting feature goes through a shared layer normalization and linear projection to four normalized joint positions. Each arm has its own embedding and output mapping. The arm and hand predictions meet in a matrix with one row per control step. On this robot that matrix has 32 rows and 54 columns. [Fig. 2 and Eqs. 4–5, p. 3](https://arxiv.org/pdf/2612.12561v1#page=3) · [§V-C, p. 7](https://arxiv.org/pdf/2612.12561v1#page=7)

A left index movement at steps 1–4 and a right middle-finger movement at steps 21–24 both supply a target for the first output of this projection, then for the second, third and fourth outputs. The target at each offset is the demonstrated command for that particular hand, joint and time. The imitation loss first averages the absolute errors over active control coordinates at one recorded step, then averages over valid steps and samples. A truncated demonstration contributes just the steps recorded. Padding a small hand to a common tensor size therefore preserves each recorded step's weight. The shared weights learn from both movements, while the features from which they predict remain specific to the grasp and time block. [§IV-C and Eq. 6, p. 3](https://arxiv.org/pdf/2612.12561v1#page=3)

### The last turn of the bottle

One forward pass produces the whole chunk. For a predicted value *u*, the controller target in the original actuator convention is *dⱼ(σⱼu + μⱼ)*. For example, the third output of block two becomes the seventh absolute target for that joint. Figure 2 colors angles relative to the initial measurement to make changes visible. The robot receives absolute position commands. During the timed bottle run the controller sent a row at 30 Hz and requested a fresh prediction after 16 steps. It continued through the current chunk while waiting, then combined the overlapping predictions using the latest images and joint state. Four-step blocks describe how the decoder shares supervision. The 16-step interval describes when this controller requested new observations for replanning. [§IV-C, p. 3](https://arxiv.org/pdf/2612.12561v1#page=3) · [§V-C and Fig. 10, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

Look at frames 3–5 in the bottle recording. The right fingers can open and regrip while the threads support the cap. Once the last thread disengages, that same opening can let the cap fall. In frame 5 the cap has already cleared the bottle neck and the fingertips. Updating a trajectory from this later view misses the opportunity to retain the cap during release. The authors present this run as a qualitative failure. The repeated hardware trials used eight other tasks. [Fig. 9 and §V-C, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

{% assign bottle = page.figures[1] %}{% include paper-figure.html figure=bottle lang="en" %}

## Evidence

### What changed within the same demonstrations?

The most informative comparison uses just four DexJoCo tasks. Table III keeps the demonstrations, visual features, alignment, 32-step horizon and training schedule fixed. The per-step decoder assigns one query to the whole action vector at one time. The per-joint decoder assigns a hand query to four successive positions of one joint. Both versions initially use separate mappings for the two hands. For Hanoi, the robot must move two disks in succession. The finger closures for the two grasps now train the same four outputs even when the second grasp falls in a later block. The task still requires both disk moves to succeed. [§V-A, p. 4](https://arxiv.org/pdf/2612.12561v1#page=4) · [Table III, p. 5](https://arxiv.org/pdf/2612.12561v1#page=5)

| DexJoCo decoder | Unlock iPad | Hanoi | Microwave | Photograph | Mean success |
| --- | ---: | ---: | ---: | ---: | ---: |
| Whole action per step | 41.3% | 38.0% | 64.0% | 52.7% | 49.0% |
| Four steps per joint, separate hand mappings | 51.3% | 50.0% | 74.0% | 62.0% | 59.3% |
| Same joint blocks, shared hand mappings | 62.7% | 61.3% | 82.7% | 66.7% | 68.3% |
| Shared mappings and hand-position encoding | 55.3% | 62.0% | 81.3% | 76.7% | 68.8% |

Changing the prediction unit raised mean success by 10.3 percentage points with separate hand mappings. Sharing the joint embedding, hand-state projection and readout together added 9.0 points on the same four tasks. That second gain belongs to the three changes together. Adding position encoding then raised Photograph from 66.7% to 76.7%, while Unlock iPad fell from 62.7% to 55.3%. A separate block-length test keeps the 32-step horizon and compares one whole trajectory per joint with eight four-step blocks. At 20 demonstrations per task the mean rose from 29.5% to 38.4% and every task improved. At 100 demonstrations the means were 57.8% and 65.0%, but the long trajectory did better on Unlock iPad. Shortening a block changes both the number of query features and which outputs share weights. [Table III, p. 5](https://arxiv.org/pdf/2612.12561v1#page=5) · [Fig. 6, p. 6](https://arxiv.org/pdf/2612.12561v1#page=6)

The demonstrations also test whether similar motions occur on opposite hands. The authors learned five principal components of joint motion from the right hand, then measured how much displacement they explained in held-out left-hand demonstrations after mirror alignment. Independently shuffling four-step windows for each joint preserves its individual motions but breaks their timing against the other fingers. The explained fraction dropped from 57.4% with the original timing to 33.3% after shuffling. Overlapping velocities near zero could simply indicate two stationary fingers. This test instead asks whether the fingers that moved together on one side also tended to move together on the other. [Fig. 5 and §V-B, p. 6](https://arxiv.org/pdf/2612.12561v1#page=6)

### How far do those results travel?

| Simulation evaluation | Conditions and closed-loop results |
| --- | --- |
| DexJoCo, five bimanual tasks | Two 16-DoF hands, 100 demonstrations and one policy per task. Taking its better training seed out of two per task, HanToken averages 55.9% against 51.3% for Coordi-π. The fifth task, peg assembly, gives 4.0% against 7.3%. Even a stable grasp of the tray leaves the wrist to align the peg and hole. [Table I and §V-A, p. 4](https://arxiv.org/pdf/2612.12561v1#page=4) |
| Bench2Dex, ten tasks across six arm–hand setups | Each task uses 50 demonstrations and estimated depth. Mean success is 39.0% for HanToken and 35.5% for Mora V0. Reference scenes favor HanToken, 65.2% to 41.8%. With resampled object poses and table height, Mora V0 leads 31.8% to 19.6%. With geometry and visual context both varied, the rates are 35.9% for HanToken and 36.0% for Mora V0. [Table I, p. 4](https://arxiv.org/pdf/2612.12561v1#page=4) · [Fig. 4, p. 5](https://arxiv.org/pdf/2612.12561v1#page=5) |
| DexJoCo-X, one policy trained on six tasks and seven hands | Each of the 42 training task–hand pairs has 150 evaluation trials. Mean success is 59.6%, compared with 47.7% for the strongest Being-H0.5 variant. Wuji completes Microwave 150 times and Photograph 25 times. LEAP completes them 44 and 132 times respectively. [Tables I–II, pp. 4–5](https://arxiv.org/pdf/2612.12561v1#page=5) |

The DexJoCo policy has 202 million parameters including a frozen DINOv3 ViT-B/16. Its 117-million-parameter action decoder learns from scratch for 80,000 updates at batch size 32. Table I combines the authors' retraining of selected baselines with previously published results. For a closer cross-design comparison, Table IV fixes the demonstrations from Wuji, Allegro and Inspire. Identifying a joint by finger and kinematic depth raises mean success across those three hands from 29.4% with an actuator channel number to 38.1%. The result measures correspondence on designs included in training. [§V-A, p. 4](https://arxiv.org/pdf/2612.12561v1#page=4) · [Table IV, p. 6](https://arxiv.org/pdf/2612.12561v1#page=6)

Bench2Dex also illustrates why the metric matters. In the Condiments task one hand places two bottles in a box. Raising the table changes the approach height, and each bottle still has to be released upright. In the geometry-variation condition, switching from per-step to per-joint prediction raised stage completion from 28.0% to 45.3%. A policy can earn credit for intermediate stages and still miss the final placement. Table I's ten-task comparison requires completion of the entire task. [Fig. 4 and Table III, p. 5](https://arxiv.org/pdf/2612.12561v1#page=5)

### What counted as success on the physical robot?

The authors trained one policy per task on 10–25 teleoperated demonstrations and ran 20 consecutive trials per method and task. HanToken and ACT used the same demonstrations and frozen DINOv3 features. Opening the latched box is a test of role change. One hand braces the lid while its partner releases the first latch. The bracing hand then moves to the second latch, after which both can lift the lid. HanToken completed that sequence 13/20 times, GR00T N1.7 7/20, π0.5 5/20 and ACT 3/20. Both hands can receive different commands from the shared readout throughout this sequence. [Figs. 7–8 and §V-C, p. 7](https://arxiv.org/pdf/2612.12561v1#page=7)

Scanning and wiping each used 15 demonstrations and gave the largest gain over the strongest baseline. Holding a can in view of a scanner and then placing it in a tray succeeded 19/20 times for HanToken and 10/20 for GR00T. Spraying the board, wiping the sprayed region and returning the towel succeeded 14/20 and 5/20 times. Across the eight tasks HanToken finished 107/160 trials and GR00T 56/160. The complete endpoint matters for a file case too. Putting a pen inside earns a failure if the lid remains open. The bottle run supplies a separate timing measurement of 26.8 ms median per 32-step chunk on an RTX 5090, measured from input processing to a trajectory on the CPU. Camera acquisition and physical motion fall outside that interval. [Fig. 7, p. 7](https://arxiv.org/pdf/2612.12561v1#page=7) · [Fig. 10 and §V-C, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

{% assign trials = page.figures[2] %}{% include paper-figure.html figure=trials lang="en" %}

*Figures 2, 7 and 9 are cropped from the original pages by Yanan Zhou, Zhaoyan Qian, Zihao Li and Weiming Zhi. [HanToken v1](https://arxiv.org/abs/2612.12561v1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)*

## Further Analysis

Sharing a readout is practical when the training set contains variations of a familiar finger motion. Two disk grasps can supervise the same four outputs, even as different queries track the disk, the supporting hand and the time of each grasp. [§V-A and Table III, pp. 4–5](https://arxiv.org/pdf/2612.12561v1#page=5)

**Limitation (authors).** The physical trials evaluate a complete policy and leave open how much supervision one hand actually gains from the other. [§VI, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

**Proposed check.** The authors suggest testing the same bottle with vision alone and with additional contact feedback, recording thread release and retention of the detached cap separately so that a successful turn cannot hide a failed grasp. [§VI, p. 8](https://arxiv.org/pdf/2612.12561v1#page=8)

### Related Papers

- [How MorphMPC transfers contacts to hands with fewer fingers](/paper/p/2612.07741/)
- [How Sage-DexMan maps video to joint commands using hand kinematics](/paper/p/2612.24998/)
- [How TouchHub transfers glove signals to robot fingertips](/paper/p/2612.07347/)
- [How GR00T 2 teaches a Sharpa hand without task-specific teleoperation](/paper/p/gr00t-2/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 양손 시연에는 매 시점 모든 관절의 목표가 들어 있다. 관절이나 미래 시점마다 별도 출력 가중치를 두면, 왼손이 일찍 손가락을 굽힌 예가 오른손이 나중에 같은 동작을 예측하는 출력까지 직접 학습시키기 어렵다.
- **기여.** HanToken은 한 decoder로 양팔과 양손을 함께 제어한다. 손에서는 관절 하나의 연속된 네 목표 위치를 같은 출력층에서 예측해 양쪽 시연을 함께 학습에 쓴다.
- **Novelty.** 좌우 관절 순서와 회전 부호를 맞추고, 어느 손가락의 몇 번째 관절인지 표시한 뒤 네 시점마다 별도 query를 둔다. 한 출력층에서 병을 받치는 왼손과 뚜껑을 돌리는 오른손에 서로 다른 목표를 줄 수 있다.
- **검증.** 같은 시연으로 학습한 DexJoCo 4과제에서 평균 성공률은 시점별 action vector 49.0%, 관절별 짧은 궤적 59.3%, 좌우 hand mapping까지 공유하면 68.3%였다. 실물 8과제에서는 HanToken이 160회 중 107회, GR00T N1.7이 56회 성공했다.
- **한계.** 여러 손을 시험한 실험의 일곱 hand design은 모두 학습에 포함됐다. 별도 물병 영상에서는 평소처럼 다시 잡아도 되는 회전과 손가락을 계속 오므려야 하는 마지막 회전이 비슷해 보일 때 뚜껑을 놓쳤다.

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

물병을 열 때 왼손은 병을 지탱하고 오른손은 뚜껑을 돌린다. 손목을 더 돌리기 어려워지면 오른손은 손가락을 펴서 자세를 바꾸고 뚜껑을 다시 잡는다. 아직 나사산이 맞물려 있을 때는 병이 뚜껑을 받쳐 준다. 마지막 나사산을 벗어나면 이제 뚜껑을 받칠 수 있는 것은 손가락뿐이다. 시연에는 이 과정의 관절 목표가 들어 있지만, 한 번의 시연에서 마지막 회전은 한 번밖에 볼 수 없다. HanToken이 출발한 질문은 다른 손가락이나 반대편 손, 같은 손의 앞뒤 회전에서 본 동작을 이 학습에 얼마나 활용할 수 있느냐다. [§III, 2쪽](https://arxiv.org/pdf/2612.12561v1#page=2) · [Fig. 9, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

### 검지 관절의 측정값이 query가 되기까지

실물 장비는 7축 Nero arm 두 대에 5지 WujiHand 2를 하나씩 장착한 구성이다. 손 하나에 구동 관절이 20개다. 머리 위 D435는 양손과 작업대를 함께 보고, 양쪽 손목에 달린 D405는 손목을 따라 움직이면서 손가락이 물체에 접근하는 모습을 가까이서 본다. 시연을 수집할 때 조작자는 Wuji glove와 VIVE tracker를 사용한다. 실행 시 policy가 읽는 입력은 세 카메라 영상과 로봇에서 측정한 관절 상태다. Frozen visual encoder가 영상을 patch로 나누고 각 patch에 카메라와 영상 내 위치를 표시한다. 양손 상태는 공통 projection, 양팔 상태는 팔별 projection을 거쳐 하나의 state token에 모인다. 따라서 파지 상태를 판단할 때 쓸 수 있는 신호는 영상과 proprioception이다. [§IV, 2쪽](https://arxiv.org/pdf/2612.12561v1#page=2) · [Fig. 8과 §V-C, 7쪽](https://arxiv.org/pdf/2612.12561v1#page=7)

손바닥에서 검지가 시작되는 관절인 index MCP를 보자. 두 손에서 이 관절이 명령 벡터의 서로 다른 칸에 있을 수 있다. 손가락을 바깥쪽으로 벌리는 같은 동작도 왼손에서는 각도가 증가하고 오른손에서는 감소할 수 있다. 먼저 관절별 명령 칸을 대응시키고 관절 *j*에 회전 부호 *dⱼ*를 +1 또는 −1로 정한다. 양손에서 대응하는 구동 관절의 학습 명령을 이 부호로 맞춘 뒤 평균 *μⱼ*와 scale *σⱼ*를 구한다. 측정 각도 *qⱼ*가 network에 들어갈 때의 값은 *(dⱼqⱼ − μⱼ)/σⱼ*이다. 이 값은 손 관절이 공유하는 embedding을 통과하고, 여기에 좌우와 손가락을 나타내는 joint identity embedding을 더한다. 양쪽이 바깥으로 벌어진 예로 한 입력 함수를 학습하면서도 병을 든 쪽이 어느 손인지는 남는다. [§IV-A, 식 2–3, 2쪽](https://arxiv.org/pdf/2612.12561v1#page=2)

미래 32시점을 겹치지 않는 네 시점씩 묶으면 이 검지 관절 하나에 query가 여덟 개 생긴다. 여덟 query 모두 현재 측정한 검지 각도에서 시작한다. 미래 명령이 들어갈 칸은 학습할 때도 실행할 때도 0으로 초기화한다. 따라서 구동 관절이 20개인 손은 유효 query가 160개, 6개인 손은 48개다. 설계가 달라도 손가락과 그 손가락의 운동학적 사슬에서 몇 번째 관절인지는 대응시킬 수 있다. 여러 손을 함께 학습할 때는 state token에 손 설계와 과제 정보를 넣는다. 사용하지 않는 칸과 비활성 손은 attention과 loss에서 마스킹하고, 수동 관절에는 독립적인 목표 명령을 부여하지 않는다. [§IV-A와 Fig. 2, 2–3쪽](https://arxiv.org/pdf/2612.12561v1#page=3)

### 손목과 손가락을 맞추면서 하나의 출력층을 학습하는 방법

각 query는 영상과 상태 token뿐 아니라 양팔과 양손의 action query에도 attention을 적용한다. Rotary position encoding으로 손가락 사슬과 그 안의 관절 깊이, 몇 번째 시간 block인지 구분한다. Attention의 bias에는 두 query가 같은 쪽과 반대쪽 중 어디에 속하는지도 반영한다. 그래서 왼손 검지의 목표를 정할 때 오른손 손목과 조금 뒤에 움직일 손가락의 정보까지 참조할 수 있다. Decoder가 만든 관절별 feature는 공통 layer normalization과 linear projection을 거쳐 정규화된 목표 각도 네 개가 된다. 양팔은 각각 별도 embedding과 출력층을 사용한다. 끝에서 시점이 같은 팔·손 목표를 한 행에 끼워 맞추면, 이 실물 로봇에서는 32행 54열의 명령 행렬이 완성된다. [Fig. 2와 식 4–5, 3쪽](https://arxiv.org/pdf/2612.12561v1#page=3) · [§V-C, 7쪽](https://arxiv.org/pdf/2612.12561v1#page=7)

왼손 검지가 1–4번째 시점에, 오른손 중지가 21–24번째 시점에 움직인 시연을 생각해 보자. 두 궤적의 첫 목표는 이 projection의 첫 출력을, 두 번째 목표는 두 번째 출력을 학습시킨다. 나머지 두 출력도 같은 방식이다. 각 목표의 정답은 해당 손·관절·시점에서 시연자가 준 명령이다. Imitation loss는 한 시점에서 실제 구동 좌표들의 절대 오차를 먼저 평균내고, 이어 정답이 있는 모든 표본과 시점에 대해 평균낸다. 시연이 block 중간에 끝나면 기록이 남은 시점까지만 계산한다. 구동 관절이 적은 손에 padding을 추가해도 실제 시점 하나가 loss에 기여하는 가중치는 유지된다. 두 궤적이 같은 출력 가중치를 학습시키지만, 그 가중치에 입력되는 feature에는 지금의 파지와 시간 block 정보가 들어 있다. [§IV-C와 식 6, 3쪽](https://arxiv.org/pdf/2612.12561v1#page=3)

### 마지막 회전에서 뚜껑을 놓친 순간

한 번의 forward pass로 전체 action chunk를 예측한다. 정규화된 출력 *u*를 실제 제어기 좌표의 목표 각도로 돌리는 식은 *dⱼ(σⱼu + μⱼ)*이다. 예를 들어 두 번째 block의 세 번째 출력은 해당 관절의 일곱 번째 절대 목표 각도가 된다. Fig. 2의 색은 변화를 읽기 쉽도록 시작 각도와의 차이를 그렸고, 로봇에는 절대 위치 명령이 전달된다. 시간을 측정한 물병 실행에서 제어기는 30 Hz로 행을 하나씩 보내고 16시점 뒤 새 관측으로 다음 예측을 요청했다. 응답을 기다리는 동안은 앞서 받은 궤적을 따라갔다. 새 예측이 도착하면 두 chunk의 겹치는 구간을 결합해 최근 영상과 관절 상태를 목표에 반영했다. 여기서 네 시점은 한 decoder 출력이 감독받는 궤적 길이이고, 16시점은 이 실물 실행에서 다음 관측 기반 예측을 요청한 간격이다. [§IV-C, 3쪽](https://arxiv.org/pdf/2612.12561v1#page=3) · [§V-C와 Fig. 10, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

물병 영상의 3–5번째 프레임을 보면 판단이 바뀌어야 하는 시점이 보인다. 나사산이 뚜껑을 지탱하는 동안에는 오른손 손가락을 폈다가 다시 잡을 수 있다. 마지막 나사산이 풀린 뒤 똑같이 손을 펴면 뚜껑이 떨어질 수 있다. 5번째 프레임에서는 뚜껑이 이미 병목과 손끝을 벗어났다. 이 장면으로 다음 궤적을 갱신할 때는 풀리는 순간에 뚜껑을 붙잡을 기회가 지나간 셈이다. 저자들은 이 실행을 정성적 실패 사례로 제시했고, 반복 실험의 성공률은 별도의 여덟 과제에서 집계했다. [Fig. 9와 §V-C, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

{% assign bottle = page.figures[1] %}{% include paper-figure.html figure=bottle lang="ko" %}

## 검증 결과

### 시연을 고정하면 어느 변경에서 성능이 올랐나

출력 설계의 효과를 가장 직접적으로 보는 비교는 DexJoCo 네 과제의 Table III다. 시연, 시각 feature, 관절 정렬, 32시점 예측 길이와 학습 일정을 고정했다. 시점별 decoder에서는 하나의 query가 한 시점의 전체 action vector를 맡는다. 관절별 decoder에서는 손 query 하나가 한 관절의 연속된 네 위치를 맡는다. 처음 두 조건에서는 좌우 손이 각자의 mapping을 사용한다. Hanoi는 두 원판을 차례로 옮겨야 하는 과제다. 관절별 출력에서는 두 번째 원판을 쥐는 시점이 더 뒤쪽 block이어도 첫 파지와 두 번째 파지의 손가락 굽힘이 같은 네 출력을 학습시킨다. 평가는 원판 이동 두 번을 모두 끝내야 성공이다. [§V-A, 4쪽](https://arxiv.org/pdf/2612.12561v1#page=4) · [Table III, 5쪽](https://arxiv.org/pdf/2612.12561v1#page=5)

| DexJoCo decoder | Unlock iPad | Hanoi | Microwave | Photograph | 평균 성공률 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 시점마다 전체 action 예측 | 41.3% | 38.0% | 64.0% | 52.7% | 49.0% |
| 관절별 네 시점 예측, 좌우 mapping 분리 | 51.3% | 50.0% | 74.0% | 62.0% | 59.3% |
| 같은 관절 block, 좌우 mapping 공유 | 62.7% | 61.3% | 82.7% | 66.7% | 68.3% |
| 좌우 공유와 hand-position encoding 적용 | 55.3% | 62.0% | 81.3% | 76.7% | 68.8% |

좌우 mapping을 분리한 상태에서 예측 단위를 바꾸자 평균 성공률이 10.3%p 올랐다. 같은 네 과제에서 joint embedding, hand-state projection, readout을 양손이 함께 쓰자 9.0%p가 더 올랐다. 두 번째 차이에는 세 mapping을 한꺼번에 공유한 효과가 담겨 있다. 여기에 위치 encoding을 더하면 Photograph는 66.7%에서 76.7%로 오르지만 Unlock iPad는 62.7%에서 55.3%로 내려간다. 별도의 block 길이 실험은 똑같이 32시점을 예측하되 관절당 궤적 하나와 네 시점짜리 block 여덟 개를 비교했다. 과제당 시연 20개에서는 평균이 29.5%에서 38.4%로 올랐고 네 과제 모두 개선됐다. 시연 100개에서는 각각 57.8%, 65.0%였지만 Unlock iPad에서는 길게 예측하는 쪽이 앞섰다. Block을 짧게 하면 query feature의 개수와 출력을 공유하는 방식이 함께 달라진다. [Table III, 5쪽](https://arxiv.org/pdf/2612.12561v1#page=5) · [Fig. 6, 6쪽](https://arxiv.org/pdf/2612.12561v1#page=6)

저자들은 시연 자체에서도 양손이 비슷한 움직임을 보이는지 확인했다. 오른손 관절 궤적에서 움직임의 주성분 다섯 개를 구한 뒤, 따로 남겨 둔 왼손 시연을 좌우 정렬했을 때 이 주성분으로 각 관절의 시작 위치 대비 변위를 얼마나 설명할 수 있는지 쟀다. 관절별로 네 시점 구간을 독립적으로 섞으면 각 손가락이 실제로 보인 움직임은 보존되지만 이웃 손가락과 동시에 움직였던 관계는 깨진다. 원래 타이밍에서 설명된 분산은 57.4%, 섞은 뒤에는 33.3%였다. 양쪽 손가락의 속도가 0 부근에서 겹치는 현상은 둘 다 정지해도 생긴다. 이 비교는 한 손에서 함께 움직인 관절들이 다른 손에서도 함께 움직이는 경향을 따로 확인한다. [Fig. 5와 §V-B, 6쪽](https://arxiv.org/pdf/2612.12561v1#page=6)

### 조건이 달라지면 결과를 어디까지 옮길 수 있나

| 시뮬레이션 평가 | 설정과 closed-loop 결과 |
| --- | --- |
| DexJoCo 양손 5과제 | 16-DoF 손 두 개를 쓰며 과제별로 시연 100개와 policy 하나를 사용한다. 과제별 두 학습 seed 중 성능이 높은 쪽을 취한 HanToken의 평균은 55.9%, Coordi-π는 51.3%다. 다섯 번째 과제인 peg assembly에서는 각각 4.0%, 7.3%에 그쳤다. 받침대를 잘 잡은 뒤에도 손목으로 peg와 구멍을 정렬해야 한다. [Table I과 §V-A, 4쪽](https://arxiv.org/pdf/2612.12561v1#page=4) |
| Bench2Dex 10과제, arm–hand 조합 6종 | 과제별 시연 50개와 추정 depth를 사용한다. 평균 성공률은 HanToken 39.0%, Mora V0 35.5%다. 기준 장면에서는 65.2% 대 41.8%로 HanToken이 앞섰다. 물체 자세와 작업대 높이를 바꾸면 Mora V0가 31.8%, HanToken이 19.6%다. 기하와 시각적 배경을 함께 바꾼 조건에서는 HanToken 35.9%, Mora V0 36.0%였다. [Table I, 4쪽](https://arxiv.org/pdf/2612.12561v1#page=4) · [Fig. 4, 5쪽](https://arxiv.org/pdf/2612.12561v1#page=5) |
| DexJoCo-X의 6과제·7종 손을 함께 학습한 policy 하나 | 학습에 포함한 42개 과제·손 조합을 각각 150회 평가했다. 평균 성공률은 HanToken이 59.6%, 가장 높은 Being-H0.5 비교군이 47.7%였다. Wuji는 Microwave에서 150회, Photograph에서 25회 성공했다. LEAP은 두 과제에서 각각 44회, 132회여서 순서가 뒤집힌다. [Tables I–II, 4–5쪽](https://arxiv.org/pdf/2612.12561v1#page=5) |

DexJoCo policy의 202M parameter에는 frozen DINOv3 ViT-B/16이 포함된다. 117M parameter의 action decoder를 시연으로 처음부터 학습했고, batch size 32로 80,000회 업데이트했다. Table I은 저자들이 다시 학습한 일부 baseline과 기존 연구의 보고값을 함께 싣는다. 손 설계 간 대응 자체에 가까운 비교는 Table IV 하단에 있다. Wuji·Allegro·Inspire의 시연을 고정하고 관절을 actuator 채널 번호로 식별하면 세 손의 평균 성공률이 29.4%다. 같은 관절을 손가락과 운동학적 깊이로 식별하면 38.1%가 된다. 세 손 모두 학습에 들어간 조건에서 관절 대응을 맞춘 효과다. [§V-A, 4쪽](https://arxiv.org/pdf/2612.12561v1#page=4) · [Table IV, 6쪽](https://arxiv.org/pdf/2612.12561v1#page=6)

Bench2Dex에서는 측정값의 단위도 살펴야 한다. Condiments에서는 한 손이 병 두 개를 상자에 차례로 넣는다. 작업대가 높아지면 접근 높이를 바꿔야 하고, 마지막에는 병이 서 있도록 손을 놓아야 한다. 이처럼 기하가 바뀐 조건에서 시점별 예측을 관절별 예측으로 바꾸자 Table III의 단계 완료율은 28.0%에서 45.3%로 올랐다. 앞 단계들을 마치면 마지막 병을 제대로 내려놓지 못해도 점수를 받을 수 있다. Table I에서 10과제끼리 비교한 성공률은 각 과제를 끝까지 완료해야 집계된다. [Fig. 4와 Table III, 5쪽](https://arxiv.org/pdf/2612.12561v1#page=5)

### 실제 로봇에서는 어디까지 해야 성공인가

과제별 원격 시연 10–25개로 policy를 따로 학습하고, 방법마다 과제당 20회 연속 시도했다. HanToken과 ACT는 같은 시연과 같은 frozen DINOv3 feature를 사용했다. 걸쇠 두 개로 닫힌 상자는 한 시도 안에서 손의 역할이 바뀌는 예다. 한 손이 뚜껑을 받치는 동안 다른 손이 첫 걸쇠를 푼다. 그러고 나면 뚜껑을 받치던 손이 두 번째 걸쇠로 옮겨가야 양손이 뚜껑을 들 수 있다. 전 과정을 끝낸 횟수는 HanToken 13/20, GR00T N1.7 7/20, π0.5 5/20, ACT 3/20이었다. 공통 readout을 쓰더라도 이 일련의 동작에서 두 손은 서로 다른 명령을 받는다. [Figs. 7–8과 §V-C, 7쪽](https://arxiv.org/pdf/2612.12561v1#page=7)

캔 스캔과 화이트보드 닦기는 각각 시연 15개를 썼고, 가장 높은 baseline 대비 성공 횟수 차이가 가장 컸다. 한 손이 캔을 대고 다른 손이 스캐너를 맞춘 뒤 캔을 tray에 놓는 데 HanToken은 19/20, GR00T는 10/20회 성공했다. 보드에 세정제를 뿌리고 그 부분을 닦은 뒤 수건까지 되돌려 놓는 과제에서는 각각 14/20, 5/20회였다. 여덟 과제를 합하면 HanToken 107/160, GR00T 56/160이다. 파일 케이스도 마지막 동작이 채점을 가른다. 펜을 안에 넣었어도 뚜껑이 열려 있으면 실패다. 별도 물병 실행에서 RTX 5090의 32시점 chunk당 중앙 latency는 26.8 ms였다. 이 수치는 입력 처리를 시작해서 CPU에 궤적을 반환하기까지의 시간으로, 카메라 촬영이나 로봇이 실제로 움직이는 시간은 측정 구간 밖이다. [Fig. 7, 7쪽](https://arxiv.org/pdf/2612.12561v1#page=7) · [Fig. 10과 §V-C, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

{% assign trials = page.figures[2] %}{% include paper-figure.html figure=trials lang="ko" %}

*Figs. 2, 7, 9는 Yanan Zhou, Zhaoyan Qian, Zihao Li, Weiming Zhi의 원문에서 해당 그림 영역을 잘라 실었다. [HanToken v1](https://arxiv.org/abs/2612.12561v1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)*

## 추가 분석

작은 시연 집합에 익숙한 손가락 동작이 여러 모습으로 들어 있다면 readout 공유를 적용할 여지가 있다. 두 원판을 쥔 동작이 네 출력을 함께 학습시키고, 어느 원판이 어디에 있는지, 반대편 손은 무엇을 하는지, 지금 몇 번째 파지인지는 각 query가 따로 반영할 수 있다. [§V-A와 Table III, 4–5쪽](https://arxiv.org/pdf/2612.12561v1#page=5)

**한계(저자).** 실물 평가에서는 완성된 policy를 비교했기 때문에 한 손에 준 supervision이 다른 손의 학습에 얼마나 기여했는지는 아직 열려 있다. [§VI, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

**확인 제안.** 저자들이 제안한 대로 같은 물병에서 vision만 쓸 때와 contact feedback을 추가할 때를 비교하고, 나사산이 풀렸는지와 분리된 뚜껑을 손에 남겼는지를 따로 채점하면 회전과 파지 중 어느 쪽이 달라졌는지 볼 수 있다. [§VI, 8쪽](https://arxiv.org/pdf/2612.12561v1#page=8)

### 관련 논문

- [MorphMPC가 손가락 수가 다른 손에 접촉 동작을 옮기는 방식](/paper/p/2612.07741/)
- [Sage-DexMan이 손의 기구학을 이용해 영상을 관절 명령으로 옮기는 방법](/paper/p/2612.24998/)
- [TouchHub가 장갑에서 받은 촉각 신호를 로봇 손끝에 옮기는 과정](/paper/p/2612.07347/)
- [GR00T 2가 해당 과제의 원격 조작 시연 없이 Sharpa 손을 학습시키는 방법](/paper/p/gr00t-2/)
