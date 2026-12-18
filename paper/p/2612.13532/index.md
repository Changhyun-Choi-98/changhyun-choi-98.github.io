---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation'
description: "TouchCompass uses touch to adjust current and upcoming motions. TouchAtlas pretraining raised its score on eight real robot tasks from 73.75 to 79.75 out of 100."
paper_id: arxiv:2612.13532
permalink: /paper/p/2612.13532/
comment_id: paper-2612.13532
date: '2026-12-09'
last_modified_at: 2026-12-18
published_on: '2026-12-08'
language: en
comments: true
authors:
- Moyang Liu
- Chen Gao
- Yuhang Zheng
- Yujie Zang
- Qingda Hu
- Yupeng Zheng
- Yizhou Hong
- Zhiwei Yang
- Shuicheng Yan
- Si Liu
- Wenchao Ding
affiliations:
- Beihang University
- National University of Singapore
- TARS Robotics
- Fudan University
- Institute of Automation, Chinese Academy of Sciences
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.13532v1
aliases:
- TouchCompass / TouchAtlas
resource_links:
- label: Project
  url: https://bl9cksheep.github.io/touch-in-the-loop/
- label: Release status
  url: https://github.com/bl9cksheep/touch-in-the-loop-code
- label: TouchAtlas
  url: https://huggingface.co/datasets/bl9cksheep/TouchAtlas
- label: TouchCompass
  url: https://huggingface.co/bl9cksheep/TouchCompass
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- topic.tactile-sensing
- family.wam
- datasetname.touchatlas
- contribution.model
- contribution.dataset
- execution.asynchronous-inference
- system.hierarchical-policy
featured_tags:
- topic.contact-rich-manipulation
- topic.tactile-sensing
- family.wam
- datasetname.touchatlas
conditions:
- label: Eight physical tasks, streaming SIM and CRAC
  source: Fig. 4, Tables 2–4
  tags:
  - evalenv.real-robot
  - armmodel.xarm-7
  - eefmodel.robotiq-2f-85
  - eef.parallel-gripper
  - execution.action-chunking
  - metric.task-score
  - mechanism.flow-matching
  sensors:
  - - modality.touch
    - sensormodel.xense
    - sensor.optical-tactile
    - site.finger-pad
    - signal.tactile-rgb
    - origin.measured
    - use.policy-input
    - stage.training-and-inference
- label: TouchAtlas teleoperated contact trajectories
  source: Table 1, Appendix A Tables 6–7
  tags:
  - datasetname.touchatlas
  - datasource.real-world-data
  - datasource.robot-demonstrations
  - collectionmethod.teleoperation
  - dataunit.trajectory
  - access.gated-access
  sensors:
  - - site.wrist
    - modality.force-torque
    - signal.6d-wrench
    - origin.measured
    - stage.data-collection
summary: When a gear catches during insertion, TouchCompass uses fingertip images to correct the current motion and to revise the next motion while it is being generated. On eight real-robot tasks its average score is 73.75 out of 100, rising to 79.75 after pretraining on all of TouchAtlas.
summary_ko: 기어를 끼우다 축에 걸렸을 때 TouchCompass는 손끝 영상으로 지금 보내는 명령을 보정하고, 동시에 생성 중인 다음 동작에도 바뀐 접촉을 반영한다. 실물 8개 과제의 평균은 100점 만점에 73.75점이고, TouchAtlas 전체로 사전학습하면 79.75점이다.
figures:
- image: /paper/p/2612.13532/images/touchcompass-three-timescales.png
  alt:
    en: Three rows connect joint generation, recurrent state updates, and residual corrections during execution.
    ko: 다음 동작을 생성하는 WAM과 실행 중 접촉을 모으는 SIM, 현재 명령을 보정하는 CRAC를 세 줄로 표시한 구조도
  caption:
    en: Read upward from the live fingertip measurements. The bottom row changes the action being executed. The middle row sends accumulated changes to the denoising steps still ahead in the top row.
    ko: 맨 아래에서 새로 들어온 손끝 관측을 따라가면 두 경로가 보인다. 아래쪽 CRAC는 지금 실행하는 동작을 고치고, 가운데 SIM은 최근 접촉과 보정을 위쪽 WAM에 전달해 남은 denoising step에 반영한다.
  locator: Fig. 4 · PDF p. 5
  source: https://arxiv.org/html/2612.13532v1#S4.F4
- image: /paper/p/2612.13532/images/touchcompass-interaction-and-residual.png
  alt:
    en: A recurrent encoder supplies interaction tokens to two attention blocks, and tactile features feed a gated action residual.
    ko: 최근 관측을 interaction token으로 만드는 SIM과 관측·예측·로봇 상태를 입력으로 받는 CRAC
  caption:
    en: On the right, observed and predicted touch meet in a learned fusion module. On the left, the residual returns with the next window of measurements. The tactile and action features can then query that history.
    ko: 오른쪽에서는 관측한 촉각과 예측한 촉각을 함께 읽어 보정량을 계산한다. 왼쪽에서는 그 보정량이 관측과 함께 다음 시간 구간의 입력이 되고, 새 동작과 촉각을 예측하는 두 branch가 누적된 상태를 읽는다.
  locator: Fig. 5 · PDF p. 6
  source: https://arxiv.org/html/2612.13532v1#S4.F5
- image: /paper/p/2612.13532/images/gear-rotation-across-chunks.jpg
  alt:
    en: Full-model and no-SIM gear rollouts with a rotating plate, fingertip images, and three translation increments over time.
    ko: 받침판이 돌아갈 때 전체 모델과 SIM을 끈 모델의 손끝 영상과 세 방향 이동 명령의 변화를 비교한 기어 삽입 실행
  caption:
    en: Follow the green vertical-motion trace across each red dashed chunk boundary. The robot initially adjusts in both runs. The lower run resumes a downward insertion after the switch near 21.0 s. Each row has its own time axis.
    ko: 세로 이동 명령을 나타내는 초록색 선을 붉은 점선 전후로 비교할 수 있다. 두 실행 모두 처음에는 반응하지만, 아래쪽 실행에서는 약 21.0초에 chunk가 바뀌자 다시 아래로 밀어 넣는다. 두 실행의 시간축은 서로 다르다.
  locator: Fig. 8 · PDF p. 10
  source: https://arxiv.org/html/2612.13532v1#S5.F8
- image: /paper/p/2612.13532/images/touchcompass-task-intervals.png
  alt:
    en: Eight task scores and their confidence intervals for TouchCompass and N0-TWAM with an equally weighted mean.
    ko: TouchCompass와 N0-TWAM의 과제별 점수와 신뢰구간 및 여덟 과제의 균등 평균
  caption:
    en: The last row gives each task equal weight. Stars mark the three task-level comparisons that pass the authors’ Holm adjustment. The top-right interval describes the difference in the eight-task mean.
    ko: 마지막 행은 여덟 과제에 같은 가중치를 준 평균이다. 별표는 Holm 보정 후에도 유의한 개별 과제를, 오른쪽 위 구간은 두 모델의 여덟 과제 평균 차이에 대한 불확실성을 나타낸다.
  locator: Fig. 13 · PDF p. 23
  source: https://arxiv.org/html/2612.13532v1#A4.F13
---

## At a Glance

- **Problem.** A gear can touch one side of a shaft while a robot is already generating its next insertion motion. Correcting the current command still leaves the next one based on the old alignment.
- **Contribution.** TouchCompass gives arriving fingertip images two uses, adjusting the action in progress and updating the prediction in progress. TouchAtlas supplies 32,081 recorded trajectories across 105 tasks and 26 contact behaviors.
- **Novelty.** One module learns how much to change a nominal action given expected and measured touch. A recurrent module summarizes recent measurements and those corrections so that later denoising steps can use them.
- **Evidence.** On eight physical tasks with 20 trials per method and task, TouchCompass averaged 73.75 points out of 100 against 50.75 for N0-TWAM. Pretraining its world action model on the full dataset brought the mean to 79.75.
- **Limitation.** The evaluation uses one two-finger gripper configuration. Three tasks award partial credit, and the confidence interval for the mean covers repeated trials on the fixed tasks and trained models.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

The gear has to slide onto a shaft and engage the teeth of two neighboring gears. A camera can show the gear centered over the target while one edge has already caught. In the authors’ perturbation test the mounting plate rotates at first contact, by an angle between −25° and +25°. The robot has already committed to a short sequence of target poses, called an **action chunk**. A second sequence is being computed as the arm executes the first. The challenge is deciding what both sequences should do with the contact the fingers just felt. [Gear task and scoring](https://arxiv.org/html/2612.13532v1#A3.SS1) · [Perturbation setup](https://arxiv.org/html/2612.13532v1#A3.SS3) · [Fig. 8](https://arxiv.org/html/2612.13532v1#S5.F8)

### What the robot expected its fingertips to feel

A UFACTORY xArm 7 carries a Robotiq 2F-85 parallel gripper with an optical Xense G1-WS sensor on each finger. Two cameras provide RGB, one on the wrist and one outside the workspace. Each fingertip supplies a three-channel difference image relative to its initial reference. All four image streams are resized to 256 × 256 and encoded separately by a frozen Wan video autoencoder with shared weights. TouchAtlas also records a six-axis wrist force/torque signal at 120 Hz. The model’s online contact feedback comes from the fingertip images. [Hardware and recorded signals](https://arxiv.org/html/2612.13532v1#A1.SS1) · [Model inputs](https://arxiv.org/html/2612.13532v1#A2.SS1)

The **world action model (WAM)** learns to predict a shared 1.2-second future from a 3.2-second history and a language instruction. It outputs camera latents, tactile latents for the expected fingertip contact, and 18 nominal actions. Each action specifies an absolute end-effector position in metres, its orientation as two columns of a rotation matrix, and a normalized gripper opening, ten values altogether. The camera branch starts from Wan2.2 TI2V-5B. Across 30 Transformer layers, the visual tokens read visual context, while the tactile and action tokens can attend to all three modalities. A frozen umT5-XXL encoder supplies the instruction to the visual and action branches. This design gives the controller a time-aligned prediction of what the gear should feel like at each stage of the intended motion. [§4.2 and Fig. 6](https://arxiv.org/html/2612.13532v1#S4.SS2) · [Appendix B](https://arxiv.org/html/2612.13532v1#A2)

### From the first contact to the next chunk

1. **Start the next prediction.** While the arm executes chunk *k*, the WAM starts chunk *k + 1* using the instruction, the recorded history available at launch, and its prediction for chunk *k*. The predicted current chunk stands in for observations that have yet to arrive. Five denoising steps on an A100 take about one second. The arm has 1.2 seconds of motion to execute at 15 Hz, so the model can continue computing while new contact measurements arrive. [§4.3](https://arxiv.org/html/2612.13532v1#S4.SS3) · [Execution schedule](https://arxiv.org/html/2612.13532v1#S5)
2. **Change the action being sent.** The plate turns, changing the images of local deformation on the two pads. Every 33 ms, Contact-Reactive Action Correction (CRAC) reads the latest tactile images, the current chunk’s predicted tactile latents for the same instant, and the robot state. A fusion network produces a ten-value residual and a sigmoid gate for each component. The latest gated residual is added to the corresponding nominal action at each 15 Hz control step. The nominal action can thus be adjusted while the next prediction is still underway. [Fig. 5 and Eq. 5](https://arxiv.org/html/2612.13532v1#S4.SS3) · [CRAC implementation](https://arxiv.org/html/2612.13532v1#A2.SS1)
3. **Pass the correction to the predictor.** Every four tactile frames, Streaming Interaction Modulation (SIM) encodes the latest window of observed touch, expected touch, robot states and CRAC residuals. A gated recurrent unit updates a 512-dimensional memory and projects it into four interaction tokens. At the start of each remaining denoising step, the tactile and action branches query the most recently available tokens through cross-attention in all 30 layers. The original launch context stays fixed. A denoising step can continue from its present noise level with a more recent account of the gear’s alignment. [§4.3, Eqs. 6–7](https://arxiv.org/html/2612.13532v1#S4.SS3) · [SIM architecture](https://arxiv.org/html/2612.13532v1#A2.SS1)
4. **Switch to the next sequence.** Both variants in Figure 8 initially respond through CRAC. With SIM disabled, the next chunk resumes the downward insertion after its switch near 21.0 seconds, and the misaligned gear fails to seat. With SIM streaming, the new chunk continues the alignment across its switch near 18.4 seconds. Those times belong to two separate rollouts. After executing a chunk, the system replaces its temporary prediction in the rolling history with actual observations and the actions it issued. The binary task criterion requires a fully seated gear whose rotation drives both neighbors. [Response in Fig. 8](https://arxiv.org/html/2612.13532v1#S5.F8) · [Rolling history](https://arxiv.org/html/2612.13532v1#S4.SS3) · [Gear criterion](https://arxiv.org/html/2612.13532v1#A3.SS1)

{% assign gear = page.figures[2] %}{% include paper-figure.html figure=gear lang="en" %}

### Which demonstration teaches each part?

TouchAtlas retains different paths to the same goal. An HDMI connector can approach at an angle, be reoriented, and then enter the socket. That trajectory is labeled a recovery. A USB drive that enters only partway and slips is labeled a partial success. Operators used VR teleoperation and varied grip, slip, speed and contact conditions. Recording the prescribed conditions separately from the observed outcome preserves how an operator recovered. The downstream training pool covers 20 tasks including the eight evaluated on the robot. [Collection and outcome examples](https://arxiv.org/html/2612.13532v1#A1.SS3) · [Training subsets](https://arxiv.org/html/2612.13532v1#A2.SS2)

First, 200 successful demonstrations per task teach the WAM what usually follows a history. For each modality, training interpolates between a clean future and sampled Gaussian noise. The flow-matching loss is a weighted sum of squared errors against the velocity target, noise minus the clean sample. At generation time the learned velocity fields are integrated from noise back toward a clean future. Second, the WAM is frozen and run on a separate 100 successful and 100 recovery demonstrations per task. CRAC learns to bring the nominal action plus its gated correction toward the operator’s action at the same time. Third, CRAC is frozen, and SIM and the WAM train together on consecutive chunk pairs from that second set. Each denoising step gets only the recorded prefix that would have arrived by then. Its supervisory signal comes from the demonstrated next chunk. That ordering teaches SIM what part of an ongoing correction helps predict a future action at the time the robot must decide. [Flow path, Eq. 3](https://arxiv.org/html/2612.13532v1#S4.E3) · [Losses, Eqs. 8–10](https://arxiv.org/html/2612.13532v1#S4.SS4) · [Three-stage training details](https://arxiv.org/html/2612.13532v1#A2.SS2)

{% assign modules = page.figures[1] %}{% include paper-figure.html figure=modules lang="en" %}

## Evidence

The authors ran 20 real-world trials per method on each of eight tasks. Five tasks use a binary completion criterion. For cucumber peeling they score the fraction of length peeled, for vase wiping the fraction of a marked curve erased, and for brush writing the fraction of a prescribed path with visible ink. These three scores are scaled from 0–5 to 0–100 before the eight tasks receive equal weight. For example, a gear score of 85 means 17 assemblies passed the mechanical test in 20 trials. A wiping score of 85 can include unfinished trials with credit for the section already erased. [Table 2](https://arxiv.org/html/2612.13532v1#S4.T2) · [Scoring protocol](https://arxiv.org/html/2612.13532v1#A3.SS1)

| Real-robot setting | What changed | Result |
| --- | --- | --- |
| Eight tasks, common 8,000-demonstration downstream pool | N0-TWAM and TouchCompass, then five extra epochs of WAM pretraining on all 105 TouchAtlas tasks | Mean score **50.75 → 73.75 → 79.75**. Gear assembly scored **35 → 85 → 80**. On gear alone, π0.5 with tactile input and LingBot-VA each scored 50. [Table 2](https://arxiv.org/html/2612.13532v1#S4.T2) · [Pretraining protocol](https://arxiv.org/html/2612.13532v1#A4.SS2) |
| Gear, vase, brush and bottle, same fully trained TouchCompass checkpoint | With and without SIM, either send the nominal action or apply CRAC’s correction | With SIM disabled, applying CRAC raised the mean **40.75 → 41.75**. With live SIM updates it rose **56.75 → 70.50**. With CRAC active and the initial SIM state held for all five steps, the mean was **37.25**. [Table 3](https://arxiv.org/html/2612.13532v1#S5.T4.fig1) |
| Same four tasks, CRAC active, training also controlled | Match the final 10,000 updates, data, learning schedule and future-prediction objectives, removing SIM throughout | Training without SIM gave **43.00**, against **70.50** with SIM. Omitting the entire final training stage gave **39.25**. [Appendix D.1 and Table 8](https://arxiv.org/html/2612.13532v1#A4.SS1) |
| Rotate the gear plate at first contact or change vase height during wiping | For gear, compare the best baseline score under rotation with TouchCompass. For wiping, compare N0-TWAM with TouchCompass under the height change | Gear **15 → 50** (3/20 → 10/20). Vase **25 → 58** points. Across trials the table was lowered 20 mm or raised 10 mm. [Table 5](https://arxiv.org/html/2612.13532v1#S5.SS3.tab1) · [Setup](https://arxiv.org/html/2612.13532v1#A3.SS3) |

In the nominal-action condition, CRAC still computes residuals for SIM to read, even though the robot sends the original actions. The 13.75-point improvement with streaming therefore tests what happens when the robot actually applies the corrections the predictor has heard about. Disabling SIM only at inference leaves a possible mismatch with training. Training a second model without SIM for the same final 10,000 updates gives 43.00 against 70.50, a 27.50-point gap with CRAC active in both. Both models in the second comparison get equal practice on consecutive chunks, and each can use its training-time input path on the robot. [Ablation protocol and training controls](https://arxiv.org/html/2612.13532v1#A4.SS1)

There is also a measurement closer to the failure in the gear example. Over real runs of gear assembly and vase wiping, the mean change between the last position target of one chunk and the first of the next fell from **5.391 to 1.079 mm** with SIM, keeping CRAC active. The measurement uses issued 15 Hz commands. Over the same two tasks, pixel error between decoded tactile predictions and measured images fell from 0.03433 to 0.02602 on a 0–1 scale. Timing matters even with live updates enabled. On gear assembly, updating every two frames or every four supplied five distinct states actually consumed by the five-step denoiser. The respective scores were 80 and 85. A faster sensor-side update can arrive between two times when the generator reads it. [Table 4](https://arxiv.org/html/2612.13532v1#S5.T4.fig2) · [Metric definitions](https://arxiv.org/html/2612.13532v1#A3.SS4) · [Table 11](https://arxiv.org/html/2612.13532v1#A4.T11.fig2)

The recovery examples allow another controlled test. Stage III ordinarily replays 100 successes and 100 recoveries per task. Replacing the recoveries with 100 further successes leaves the amount of data unchanged. The same frozen CRAC has already seen recoveries in Stage II in both settings. Restoring the recovery examples specifically for training SIM and the WAM raised the score under contact perturbations from 45 to 50 on the gear and from 35 to 58 on the vase. After the table is lowered during a wiping stroke, the recovery sequence in Figure 17 shows the arm adjusting and resuming surface contact. [Table 5](https://arxiv.org/html/2612.13532v1#S5.SS3.tab1) · [Data replacement](https://arxiv.org/html/2612.13532v1#A4.SS2) · [Fig. 17](https://arxiv.org/html/2612.13532v1#A4.F17)

For the eight-task mean, the authors’ stratified bootstrap puts the 23.00-point improvement over N0-TWAM at **14.25 to 31.75 points** with 95% confidence. Gear assembly, cucumber peeling and brush writing passed the task-level tests after Holm correction. On bottle uprighting N0-TWAM scored 65 and the default TouchCompass scored 60. Broader pretraining improved seven tasks but moved gear assembly from 17/20 to 16/20. These intervals reflect repeated trials of fixed trained models on the selected tasks. [Table 12 and Fig. 13](https://arxiv.org/html/2612.13532v1#A4.SS3) · [Table 2](https://arxiv.org/html/2612.13532v1#S4.T2)

{% assign comparisons = page.figures[3] %}{% include paper-figure.html figure=comparisons lang="en" %}

## Further Analysis

A controller can make a sensible local correction and still lose it at the next chunk boundary. Logging both the tactile prediction available before contact and the commands on either side of that boundary makes this failure visible in the gear experiment. The evaluation establishes the effect for two optical pads on one parallel gripper, with five opportunities to read interaction state during generation. [Fig. 8](https://arxiv.org/html/2612.13532v1#S5.F8) · [Table 11](https://arxiv.org/html/2612.13532v1#A4.T11.fig2)

**Proposed check.** Apply the same plate rotation just before and just after the last denoising step, keeping CRAC, the weights and the control rate fixed. The change in the next position target and the final gear-engagement score would show how late a contact change can still influence that chunk.

### Related Papers

- [How TACT steers a flow policy’s noise using touch](/paper/p/2612.14276/)
- [How T-Rex uses fingertip feedback to revise a motion in progress](/paper/p/2606.17055/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 기어를 축에 끼우다 한쪽이 걸렸을 때, 로봇은 이미 다음 삽입 동작을 계산하고 있을 수 있다. 현재 명령을 잘 고쳐도 다음 명령에는 받침판이 돌아가기 전의 정렬 상태가 남는다.
- **기여.** TouchCompass는 손끝에 새로 들어온 관측으로 실행 중인 동작과 생성 중인 다음 동작을 함께 고친다. 함께 제시한 TouchAtlas에는 105개 과제와 26종의 접촉 행동을 담은 실물 궤적 32,081개가 있다.
- **핵심 설계.** 현재 동작에서는 예상한 촉각과 실제 촉각을 함께 읽어 명령을 얼마나 보정할지 학습한다. 다음 동작에서는 최근 관측과 보정 이력을 recurrent state에 모아 남은 denoising step에 전달한다.
- **검증.** 실물 8개 과제를 방법별·과제별 20회씩 평가한 평균은 100점 만점에 N0-TWAM 50.75점, TouchCompass 73.75점이었다. TouchAtlas 전체로 world action model을 추가 사전학습하면 79.75점이었다.
- **한계.** 실험 장비는 광학 촉각 패드 두 개를 단 한 종류의 평행 그리퍼다. 여덟 과제 중 세 개는 부분 점수를 인정하며, 평균의 신뢰구간은 훈련한 모델과 과제를 고정한 상태에서 반복 실행했을 때의 불확실성을 나타낸다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

기어 조립 과제에서는 가운데 기어를 축 끝까지 끼우고 양옆의 기어와 이빨을 맞물려야 한다. 위에서 찍은 영상으로는 중심이 맞아 보여도 기어의 한쪽 모서리가 먼저 걸릴 수 있다. 저자들은 처음 접촉하는 순간에 받침판을 −25°에서 +25° 사이의 각도로 돌렸다. 이때 팔은 미리 정한 짧은 목표 자세열, 즉 **action chunk**를 실행하고 있다. 동시에 다음 chunk도 계산 중이다. 방금 생긴 걸림을 지금 보낼 명령에 반영한 뒤, 다음 chunk가 시작될 때도 고친 정렬을 이어 가려면 어떤 정보가 어디까지 전달돼야 할까? [과제와 채점 기준](https://arxiv.org/html/2612.13532v1#A3.SS1) · [외란 설정](https://arxiv.org/html/2612.13532v1#A3.SS3) · [그림 8](https://arxiv.org/html/2612.13532v1#S5.F8)

### 로봇은 손끝에 어떤 접촉이 생기리라고 예상했나

실물 장비는 UFACTORY xArm 7 단팔과 Robotiq 2F-85 평행 그리퍼다. 두 손가락에는 Xense G1-WS 광학 촉각 센서가 하나씩 달려 있고, 손목과 작업대 바깥의 카메라에서 RGB 영상을 받는다. 각 손끝 영상은 기준으로 저장한 최초 프레임과 비교해 패드가 얼마나 변했는지 나타내는 3채널 difference image다. 카메라 둘과 손끝 둘, 총 네 영상 스트림을 각각 256 × 256으로 바꾼 뒤, 같은 가중치를 쓰는 고정된 Wan video autoencoder에 따로 넣어 시간 맥락을 보존한다. TouchAtlas 수집 장치에는 120 Hz로 손목의 6축 힘·토크를 기록하는 채널도 있다. 아래에서 현재 동작을 고치고 다음 동작을 예측하는 데 쓰는 접촉 관측은 양쪽 손끝 영상이다. [장비와 수집 신호](https://arxiv.org/html/2612.13532v1#A1.SS1) · [모델 입력](https://arxiv.org/html/2612.13532v1#A2.SS1)

**World action model(WAM)**은 언어 지시와 3.2초 이력을 바탕으로 뒤따를 1.2초 동안 무엇이 보이고, 손끝에 무엇이 느껴지며, 팔이 어떻게 움직일지 함께 예측한다. 출력은 카메라와 촉각 영상의 압축 표현(latent), 그리고 기본 동작 18개다. 동작 하나는 목표 말단의 절대 위치 세 값(m), 목표 회전행렬의 앞 두 열 여섯 값, 0–1로 정규화한 그리퍼 벌어짐 한 값으로 이루어진다. 카메라 영상을 담당하는 branch는 Wan2.2 TI2V-5B로 초기화한다. 30개 Transformer 층을 지날 때 시각 token은 시각 정보에, 촉각과 동작 token은 세 modality 모두에 attention을 둔다. 언어 지시는 고정된 umT5-XXL을 거쳐 시각·동작 branch로 들어간다. 이 구성 덕분에 나중에 손끝 영상을 받았을 때, 같은 시점의 원래 동작에서 예상했던 접촉을 꺼내 함께 읽을 수 있다. [§4.2와 그림 6](https://arxiv.org/html/2612.13532v1#S4.SS2) · [부록 B](https://arxiv.org/html/2612.13532v1#A2)

### 받침판이 돌아간 순간부터 다음 chunk를 실행할 때까지

1. **다음 예측을 시작한다.** 팔이 *k*번째 chunk를 실행하는 동안 WAM은 지시, 예측을 시작할 때까지 실제로 관측한 이력, 그리고 *k*에 대해 미리 만든 예측을 받아 *k + 1*을 계산한다. 아직 실행하지 않은 구간의 관측 자리를 일단 예측으로 채우는 셈이다. GPU 한 장(NVIDIA A100)에서 denoising step 다섯 번에 약 1초가 걸리고, 로봇은 15 Hz로 18개 명령을 보내는 데 1.2초가 걸린다. 계산과 실행이 겹치는 그 1초 동안 손끝에서 새로운 관측이 들어온다. [§4.3](https://arxiv.org/html/2612.13532v1#S4.SS3) · [실행 주기](https://arxiv.org/html/2612.13532v1#S5)
2. **지금 보내는 명령을 고친다.** 받침판이 돌아가면 두 패드에서 보이는 국소 변형이 달라진다. Contact-Reactive Action Correction(CRAC)은 33 ms마다 새 손끝 영상, *현재* chunk가 같은 시각에 대해 예측했던 촉각 latent, 현재 로봇 상태를 읽는다. 세 입력의 특징을 한데 모은 다음 동작 10개 성분 각각의 보정량(residual)과 그중 얼마를 적용할지 정하는 sigmoid gate를 출력한다. 각 성분에서 gate와 보정량을 곱해 기본 동작에 더한다. 팔은 15 Hz 제어 틱마다 그때까지의 최신 결과를 받아 다음 chunk가 준비되기 전에도 움직임을 고친다. [그림 5와 식 5](https://arxiv.org/html/2612.13532v1#S4.SS3) · [CRAC 구현](https://arxiv.org/html/2612.13532v1#A2.SS1)
3. **예측 중인 동작에 보정 이력을 전달한다.** Streaming Interaction Modulation(SIM)은 손끝 영상 네 프레임이 쌓일 때마다 그 구간에서 관측한 촉각, 원래 예상한 촉각, 로봇 상태, CRAC가 계산한 보정량을 읽는다. Gated recurrent unit(GRU)이 이전 상태에 이 정보를 반영하고 512차원 상태를 네 개의 interaction token으로 변환한다. 다음 chunk의 각 denoising step이 시작될 때 촉각·동작 branch는 그때까지 준비된 최신 token을 30개 층의 cross-attention으로 읽는다. 처음 예측을 시작한 맥락은 유지되므로 이미 끝낸 계산을 이어 가면서, 남은 단계에만 새 정렬 정보를 반영할 수 있다. [§4.3, 식 6–7](https://arxiv.org/html/2612.13532v1#S4.SS3) · [SIM 구현](https://arxiv.org/html/2612.13532v1#A2.SS1)
4. **두 실행이 갈라지는 순간은 chunk 전환이다.** 그림 8에서는 두 실행 모두 CRAC가 켜져 있어 받침판 회전에 처음부터 반응한다. SIM을 끈 실행은 약 21.0초에 chunk가 바뀌자 이전 정렬에서 계획한 대로 다시 아래쪽으로 삽입을 시도하고, 어긋난 기어를 축에 끼우지 못했다. SIM을 켠 실행은 약 18.4초의 전환 뒤에도 정렬을 이어 간다. 두 시각은 각기 다른 실행의 기록이다. Chunk 하나의 실행이 끝나면 시스템은 이력에 임시로 넣어 두었던 예측을 실제 관측과 실제로 보낸 명령으로 교체한다. 최종 채점에서는 기어가 축 끝까지 들어가고, 가운데 기어를 돌렸을 때 양옆 기어가 함께 돌아가야 성공이다. [그림 8](https://arxiv.org/html/2612.13532v1#S5.F8) · [실행 이력 갱신](https://arxiv.org/html/2612.13532v1#S4.SS3) · [기어 조립의 성공 조건](https://arxiv.org/html/2612.13532v1#A3.SS1)

{% assign gear = page.figures[2] %}{% include paper-figure.html figure=gear lang="ko" %}

### 어떤 시연으로 어떤 동작을 배우나

TouchAtlas는 목표가 같은 시연도 접촉 과정에 따라 구분한다. HDMI 단자가 처음에 비스듬하게 닿았더라도 방향을 고쳐 끝까지 꽂았다면 **recovery**다. USB 단자를 일부 끼웠지만 끝까지 밀어 넣기 전에 손에서 미끄러졌다면 **partial success**다. VR로 로봇을 조종하는 수집자는 쥐는 방식, 미끄러짐, 속도, 접촉 조건을 달리한다. 어떤 조건을 시도하도록 지시했는지와 실제로 어떤 결과가 나왔는지를 따로 적는다. 그래야 처음부터 곧장 꽂힌 궤적과 도중에 자세를 고쳐 성공한 궤적을 다른 학습 예제로 꺼낼 수 있다. 이 논문의 기본 학습은 실물 평가 8개 과제를 포함하는 20개 과제의 시연을 사용한다. [수집 규약과 결과 예시](https://arxiv.org/html/2612.13532v1#A1.SS3) · [학습에 쓴 자료](https://arxiv.org/html/2612.13532v1#A2.SS2)

첫 단계에서는 과제당 성공 시연 200개로 WAM을 학습한다. 시각·촉각·동작별로 시연에서 얻은 원래 미래 신호와 Gaussian noise 사이의 중간값을 만들고, noise에서 원래 신호를 뺀 값이 되도록 각 branch가 예측한 속도를 학습한다. 세 modality의 제곱 오차에 가중치를 주어 합친 것이 flow-matching loss다. 실행할 때는 noise에서 출발해 학습한 속도장을 따라 원래 신호 쪽으로 적분한다. 두 번째 단계에서는 WAM을 고정하고 별도로 모은 과제당 성공 100개와 복구 100개에서 기본 동작과 촉각을 예측한다. CRAC는 예측한 기본 동작에 gate를 통과한 보정량을 더한 결과가 *그 시점의 시연자가 보낸 동작*과 가까워지도록 배운다. 세 번째 단계에서는 반대로 CRAC를 고정한다. 두 번째 단계의 시연에서 연속한 chunk 쌍을 뽑아, 앞 chunk의 접촉을 시간 순으로 재생하면서 SIM과 WAM을 함께 학습한다. 각 denoising step에 허용하는 관측은 실제 실행이라면 그때까지 도착했을 앞부분뿐이다. 뒤 chunk의 시각·촉각·동작이 학습 표적이 되므로, SIM은 현재 보정 중 어떤 정보가 뒤따를 명령을 예측하는 데 필요한지 배우게 된다. [Flow 경로와 식 3](https://arxiv.org/html/2612.13532v1#S4.E3) · [학습 목적과 식 8–10](https://arxiv.org/html/2612.13532v1#S4.SS4) · [세 단계의 학습 조건](https://arxiv.org/html/2612.13532v1#A2.SS2)

{% assign modules = page.figures[1] %}{% include paper-figure.html figure=modules lang="ko" %}

## 검증 결과

저자들은 직접 구성한 실물 8개 과제를 방법별·과제별 20회씩 실행했다. 기어 조립·과일 집기·USB 삽입·병 세우기·스냅핏 조립은 성공 또는 실패로 판정한다. 오이 껍질 벗기기는 벗긴 길이, 꽃병 닦기는 표시한 곡선에서 지운 길이, 붓글씨는 지정 경로에 실제 먹 자국을 남긴 비율로 채점한다. 이 세 과제는 0–5점 평균을 100점 척도로 바꾼 뒤 나머지 다섯 과제와 같은 가중치로 합친다. 따라서 기어 조립 85점은 20회 중 17회가 맞물림 검사를 통과했다는 뜻이다. 꽃병 닦기 85점에는 도중에 멈춘 실행에서 이미 지운 구간도 반영된다. [표 2](https://arxiv.org/html/2612.13532v1#S4.T2) · [채점 규칙](https://arxiv.org/html/2612.13532v1#A3.SS1)

| 실물 실험 조건 | 비교에서 바꾼 것 | 결과 |
| --- | --- | --- |
| 여덟 과제, 공통 downstream 시연 8,000개 | N0-TWAM과 TouchCompass를 비교하고, 이어서 전체 TouchAtlas 105개 과제로 WAM을 5 epoch 추가 사전학습 | 평균 **50.75 → 73.75 → 79.75점**. 기어 조립은 **35 → 85 → 80점**이었다. 이 과제에서 가장 높은 baseline은 촉각 입력을 추가한 π0.5와 LingBot-VA로, 각각 50점이었다. [표 2](https://arxiv.org/html/2612.13532v1#S4.T2) · [사전학습 조건](https://arxiv.org/html/2612.13532v1#A4.SS2) |
| 기어·꽃병·붓글씨·병 세우기, 학습 완료한 같은 checkpoint | SIM을 끄거나 실시간 갱신하면서, 각각 기본 동작만 보내거나 CRAC 보정까지 실제로 적용 | SIM을 끄면 CRAC 적용 전후 **40.75 → 41.75점**. SIM이 갱신되면 **56.75 → 70.50점**. CRAC를 켜고 SIM 상태를 초기값으로 다섯 step 내내 고정하면 **37.25점**. [표 3](https://arxiv.org/html/2612.13532v1#S5.T4.fig1) |
| 같은 네 과제, CRAC 보정 유지, 학습 조건도 일치 | 최종 학습 10,000회와 자료·학습률 일정·미래 예측 목적을 맞추고 SIM을 학습 때부터 제거 | 같은 횟수만큼 SIM 없이 훈련하면 **43.00점**, SIM과 함께 훈련하면 **70.50점**. 최종 학습 단계를 통째로 생략하면 **39.25점**. [부록 D.1과 표 8](https://arxiv.org/html/2612.13532v1#A4.SS1) |
| 기어의 첫 접촉에서 받침판 회전, 꽃병을 닦는 도중 테이블 높이 변경 | 기어는 회전 조건에서 가장 높은 baseline과 TouchCompass를, 꽃병은 N0-TWAM과 TouchCompass를 비교 | 기어 **15 → 50점**(3/20 → 10/20). 꽃병 **25 → 58점**. 꽃병을 받치는 테이블은 조건에 따라 20 mm 내리거나 10 mm 올렸다. [표 5](https://arxiv.org/html/2612.13532v1#S5.SS3.tab1) · [외란 설정](https://arxiv.org/html/2612.13532v1#A3.SS3) |

기본 동작만 보내는 조건에서도 CRAC는 보정량을 계속 계산해서 SIM에 넘긴다. 따라서 streaming SIM을 켠 두 조건의 13.75점 차이는 예측기가 전달받은 보정을 현재 실행에도 실제로 적용했을 때의 변화다. 한편 완성된 checkpoint에서 추론 때만 SIM을 끄면, 훈련 때와 다른 입력 경로를 사용했다는 설명도 가능하다. 이를 확인하기 위해 저자들은 별도 모델을 SIM 없이 같은 10,000회만큼 학습했다. CRAC를 두 조건 모두 켜 둔 이 비교에서도 43.00점과 70.50점 사이에 27.50점 차이가 남았다. 여기서는 연속 chunk를 학습하는 기회가 같고, 두 모델 모두 훈련 때 쓰던 입력 경로로 로봇을 제어한다. [추론 개입과 학습 통제의 세부 조건](https://arxiv.org/html/2612.13532v1#A4.SS1)

기어 사례에서 본 실패와 직접 연결되는 측정값도 있다. 기어 조립과 꽃병 닦기 실물 실행에서 CRAC를 켜 두고 SIM을 추가하면, 앞 chunk의 마지막 목표 위치와 뒤 chunk의 첫 목표 위치 사이 평균 거리가 **5.391 mm에서 1.079 mm**로 줄었다. 이 값은 팔에 15 Hz로 보낸 목표 명령에서 계산한다. 같은 두 과제에서 촉각 예측을 영상으로 복원해 실제 손끝 영상과 비교했을 때, 0–1 척도의 pixel 평균 절대 오차는 0.03433에서 0.02602로 줄었다. 갱신 빈도와 예측기가 실제로 읽는 빈도도 구분할 수 있다. 기어 조립에서 SIM을 두 프레임마다 갱신하든 네 프레임마다 갱신하든, 다섯 번의 denoising step이 실제로 읽은 서로 다른 상태는 평균 다섯 개였다. 점수는 각각 80점과 85점이었다. 정보를 더 자주 만들어도 예측기가 읽는 두 시점 사이에 다음 갱신이 들어올 수 있기 때문이다. [표 4](https://arxiv.org/html/2612.13532v1#S5.T4.fig2) · [측정값의 정의](https://arxiv.org/html/2612.13532v1#A3.SS4) · [표 11](https://arxiv.org/html/2612.13532v1#A4.T11.fig2)

복구 시연의 기여를 따로 볼 수도 있다. 기본 조건에서 세 번째 학습 단계는 과제당 성공 시연 100개와 복구 시연 100개를 사용한다. 복구 시연을 새 성공 시연 100개로 바꾸면 전체 개수는 같다. 두 조건에서 공통으로 쓰는 CRAC는 앞선 두 번째 단계에서 복구 시연을 이미 본 뒤 고정돼 있다. 세 번째 단계에서 SIM과 WAM에 복구 예시를 다시 주면 접촉 외란 아래 기어 조립은 45점에서 50점으로, 꽃병 닦기는 35점에서 58점으로 올랐다. 꽃병을 닦는 도중 테이블이 낮아진 그림 17에서는 팔이 움직임을 조정해 표면에 다시 접촉한 뒤 닦기를 이어 가는 과정을 볼 수 있다. [표 5](https://arxiv.org/html/2612.13532v1#S5.SS3.tab1) · [복구 자료 교체 조건](https://arxiv.org/html/2612.13532v1#A4.SS2) · [그림 17](https://arxiv.org/html/2612.13532v1#A4.F17)

N0-TWAM 대비 전체 평균 이득 23.00점에 대해 과제별로 시행을 다시 뽑아 계산한 bootstrap 95% 신뢰구간은 **14.25–31.75점**이다. 여덟 과제를 동시에 검정한 데 대한 Holm 보정 뒤에 개별 차이가 유의했던 과제는 기어 조립, 오이 껍질 벗기기, 붓글씨였다. 병 세우기에서는 기본 TouchCompass가 60점으로 N0-TWAM의 65점보다 낮았다. 별도의 전체 데이터 사전학습은 일곱 과제에서 점수를 올렸지만 기어 조립은 17/20에서 16/20으로 내려갔다. 이 신뢰구간이 반영하는 변동은 고정한 과제와 학습 완료 모델에서 물리 시행을 반복할 때의 변동이다. [표 12와 그림 13](https://arxiv.org/html/2612.13532v1#A4.SS3) · [표 2](https://arxiv.org/html/2612.13532v1#S4.T2)

{% assign comparisons = page.figures[3] %}{% include paper-figure.html figure=comparisons lang="ko" %}

## 추가 분석

당장 필요한 보정에 성공해도 다음 chunk가 이전 정렬에서 출발하면 접촉을 다시 잃을 수 있다. 기어 사례처럼 접촉 직전에 예측한 촉각과 chunk 경계 양옆의 실제 명령을 함께 기록하면, 어느 시점에 그 보정이 사라졌는지 추적할 수 있다. 이 실험에서 검증된 구성은 평행 그리퍼의 두 광학 패드와, 다음 동작을 생성하면서 접촉 상태를 다섯 번 읽을 수 있는 실행 주기다. [그림 8](https://arxiv.org/html/2612.13532v1#S5.F8) · [표 11](https://arxiv.org/html/2612.13532v1#A4.T11.fig2)

**확인 제안.** CRAC·가중치·제어 주기를 고정하고, 마지막 denoising step 직전과 직후에 같은 각도로 받침판을 돌려 볼 수 있다. 다음 chunk의 첫 목표 위치 변화와 최종 기어 맞물림을 함께 측정하면, 얼마만큼 늦게 도착한 접촉까지 해당 chunk를 고칠 수 있는지 확인할 수 있다.

### 관련 논문

- [TACT가 촉각으로 flow 정책의 잡음을 조절하는 방법](/paper/p/2612.14276/)
- [T-Rex가 손끝 피드백으로 실행 중인 동작을 수정하는 방법](/paper/p/2606.17055/)
