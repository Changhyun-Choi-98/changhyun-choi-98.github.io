---
layout: paper-brief
nav_exclude: true
section: paper
title: "Predicting What Matters: Calibrated Action Risk for Accepting Latent Forecasts in Dynamic Robot Manipulation"
description: "Under a 300 ms deadline, action-risk halting raised OpenVLA success from 56.3% to 63.1% across 12 simulated settings without decoding every forecast sample."
paper_id: arxiv:2612.38688
permalink: /paper/p/2612.38688/
comment_id: paper-2612.38688
date: 2026-12-24
published_on: 2026-12-23
language: en
comments: true
authors: ["Rafael Miguel Andrade Costa", "Isidora Paz Valenzuela Mella", "Arnav Prithvi Chatterjee", "Beatriz Leonor Figueiredo Matos", "Jason Scott", "Lukas Matthias Reinhardt", "Mariana Isabel Cifuentes Robledo"]
affiliations: ["Department of Informatics, University of Évora", "Institute of Engineering Sciences, Universidad de O’Higgins", "3D Vision and Robotics AI, Inbolt", "VISTA Research Group, University of Évora", "Independent Researcher", "Perception and Autonomous Manipulation, Pickle Robot", "Robotics and Intelligent Systems Research, Universidad de O’Higgins"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38688v1
aliases: ["Action-risk halting", "AHEAD", "OpenVLA"]
resource_links:
  - label: "PDF (v1)"
    url: https://arxiv.org/pdf/2612.38688v1
summary: "A small risk head predicts whether a forecast would change OpenVLA’s grasp command. Under a 300 ms deadline, using that prediction to select a future view raised average success from 56.3% to 63.1% across 12 simulated dynamic settings."
summary_ko: "Action-risk halting은 예측한 장면을 보고 OpenVLA가 파지 명령을 바꿀 가능성으로 몇 step 앞까지 내다볼지 정한다. 300 ms 안에 결정해야 하는 동적 조작 simulation 12개 조건에서 평균 success rate가 56.3%에서 63.1%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, family.vla, goal.control-responsiveness, goal.success-improvement, goal.compute-efficiency]
featured_tags: [modelname.openvla, family.world-model, task.grasping, metric.latency, metric.simulation-success-rate]
conditions:
  - label: "AHEAD · frozen token forecasts conditioned on optical flow · five samples per horizon"
    source: "§§2.2, 3, 4.2 and 5.1, pp. 4, 6, 8 and 10"
    tags: [methodrole.proposed-method, family.world-model, lineage.world-model, adapt.frozen-backbone, mechanism.flow-matching, taskgen.forecasting, inference.sampling, inference.multi-step, evalenv.simulation]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "OpenVLA · offline counterfactual action labels from 1,200 simulated trajectories"
    source: "Eqs. 1–6 and 11, §§4.1–4.4 and 5.1"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, adapt.module-addition, learning.supervised-learning, backbone.mlp, taskgen.classification, mechanism.regression, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, split.episode-split, split.object-split, split.scene-split, probe.counterfactual-test, action.gripper-command, execution.action-chunking]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.reference-measurement, stage.offline-assessment]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Held-out forecasts · calibrated risk head compared with variance, motion and sampled action disagreement"
    source: "Table 2 and §§5.3–5.5, pp. 11–12"
    tags: [modelname.openvla, family.world-model, evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, taskgen.classification, exposure.held-out, statistics.multiple-seeds, statistics.confidence-interval, statistics.standard-error]
  - label: "Action-risk halting · four AHEAD task families at three motion levels · 100 paired seeds per setting"
    source: "Algorithm 1, §§5.1–5.3 and Tables 3–4, pp. 9–12"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.world-model, adapt.frozen-backbone, adapt.module-addition, backbone.mlp, ablation.frozen-policy, evalenv.simulation, protocol.closed-loop-rollout, execution.closed-loop, execution.action-chunking, task.grasping, task.pick-and-place, object.rigid-object, action.gripper-command, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.multiple-seeds, statistics.confidence-interval, statistics.standard-error, metric.success-rate, metric.latency, metric.memory-footprint]
    sensors:
      - [cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.language, use.policy-input, stage.inference-only]
  - label: "B0 · current observation only · dynamic and stationary scenes"
    source: "§5.2 and Tables 3–4"
    tags: [methodrole.baseline, modelname.openvla, evalenv.simulation, protocol.closed-loop-rollout, ablation.frozen-policy, task.grasping, task.pick-and-place, statistics.paired-trials, metric.success-rate, metric.latency, metric.memory-footprint]
  - label: "B1–B5 · published AHEAD, matched variance, fixed horizon, calibrated variance and motion with horizon"
    source: "§5.2 and Table 3"
    tags: [methodrole.baseline, modelname.openvla, family.world-model, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, ablation.frozen-policy, task.grasping, task.pick-and-place, statistics.paired-trials, metric.success-rate]
  - label: "B6 · agreement across five extra OpenVLA decodes per horizon under the 300 ms deadline"
    source: "§§5.2 and 5.6, Tables 2–4"
    tags: [methodrole.baseline, modelname.openvla, family.world-model, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, ablation.frozen-policy, inference.sampling, task.grasping, task.pick-and-place, statistics.paired-trials, metric.success-rate, metric.latency, metric.memory-footprint]
  - label: "Action-risk halting · abrupt stops, reversals and contact changes with 50 paired seeds each"
    source: "§5.1, §5.6 and Table 3"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.world-model, evalenv.simulation, protocol.closed-loop-rollout, probe.stress-test, statistics.paired-trials, metric.success-rate]
  - label: "Action-risk halting · static controls with 100 seeds per scene"
    source: "§5.1, §5.7 and Table 4"
    base_model: modelname.openvla
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.world-model, evalenv.simulation, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, metric.success-rate]
  - label: "O1 and O2 · full future and masked future visual inputs"
    source: "§5.2 and Table 3"
    tags: [methodrole.ablation, modelname.openvla, evalenv.simulation, protocol.closed-loop-rollout, ablation.oracle-state, statistics.paired-trials, metric.success-rate]
    sensors:
      - [cameraview.external-camera, origin.privileged, use.policy-input, use.evaluation-only]
  - label: "Risk features, calibration, sample count, horizon and fallback controls"
    source: "§§5.8–5.9 and Table 5"
    tags: [methodrole.ablation, modelname.openvla, family.world-model, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, statistics.standard-error, metric.success-rate]
figures:
  - image: /paper/p/2612.38688/images/algorithm-1-horizon-selection.png
    alt:
      en: "Pseudocode for the deadline check, forecast risk test, horizon selection and final policy call."
      ko: "Deadline과 forecast risk를 검사하고 horizon을 고른 뒤 policy를 호출하는 의사 코드."
    caption:
      en: "Lines 3 and 9 can each end the loop before line 12 updates the last accepted horizon. Line 14 then limits the choice to the required lead time. Only line 15 calls the action decoder."
      ko: "3행이나 9행에서 멈추면 12행에 기록한 직전 horizon이 남는다. 14행에서 필요한 lead time 안으로 선택 범위를 좁힌 뒤 15행에서만 action decoder를 호출한다."
    locator: "Algorithm 1 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.38688v1#page=9
  - image: /paper/p/2612.38688/images/tables-3-4-success-and-latency.png
    alt:
      en: "Task success by motion family alongside static success, fallback frequency, horizon, latency and memory use."
      ko: "움직임 유형별 success rate와 정지 장면 성적, fallback 빈도, horizon, latency, 메모리 사용량."
    caption:
      en: "Read the Macro column for B2, B6 and action-risk halting in the upper table. In the lower table, Static uses stationary targets while Fallback and Mean k describe decisions on moving targets."
      ko: "위 표 Macro 열에서 B2, B6, action-risk halting을 비교하자. 아래 표의 Static은 정지 장면 성적이고 Fallback과 Mean k는 움직이는 표적에 대한 선택이다."
    locator: "Tables 3–4 · PDF p. 12"
    source: https://arxiv.org/pdf/2612.38688v1#page=12
---

## At a Glance

- **Problem.** Five predictions can agree on where a moving object will be and still lead the gripper to close too soon.
- **Contribution.** Action-risk halting chooses how far ahead a frozen OpenVLA policy should look before it issues a command.
- **Novelty.** The authors replay the same decision twice, once with predicted visual features and once with a recorded future view. A small network learns which forecasts would change the action.
- **Evidence.** With the same forecast model, five-step cap and 300 ms deadline, switching from mean variance to action risk raised macro success from 56.3% to 63.1% across 12 simulated settings.
- **Limitation.** Even a perfect match can reproduce the policy’s own mistake. The study uses one policy, fixed cameras and rigid objects in simulation.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Would the gripper still close?

A conveyor carries an object past a fixed camera. The authors vary the speed across three settings and hold out a direction and an object instance. The robot has to reach for a position the object will occupy after the controller has processed that image. How can we judge a forecast of that position before the gripper moves?

At each decision, OpenVLA’s frozen encoder turns the image into a grid of N patches, each represented by d numbers. AHEAD, the existing forecast model, uses past grids and motion estimated from optical flow in recent frames. A saliency mask selects patches to predict. For each horizon k from one to five control steps, AHEAD samples five possible futures using conditional flow matching. An alignment layer maps predicted features into the form OpenVLA expects. Inserting them at the selected positions leaves the rest of the current grid in place. [§1](https://arxiv.org/pdf/2612.38688v1#page=2) · [§2.2](https://arxiv.org/pdf/2612.38688v1#page=4) · [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10)

Suppose a forecast places the object just inside the gripper. After the episode, the researchers can retrieve the image recorded k steps later. They feed the forecast grid and the grid from that image separately to the same frozen decoder. Both calls use the same instruction, **current** robot state and random draw. This asks what the policy would command now if it could see the future. By the time the actual future image arrives, the arm may already have moved. Its logged action then would answer a different question. [Eqs. 1–4](https://arxiv.org/pdf/2612.38688v1#page=6)

Each call produces H commands. For each one, divide the translation and rotation differences by the policy’s per-component normalization scales, square and sum them, then average over H to obtain E. The authors label a forecast bad if E exceeds 0.05 or any gripper command differs. If the forecast makes the gripper close one command early, the label is bad even with zero arm error. This is an illustration of the rule. The paper leaves H, the action frame and the physical units unspecified. [Eqs. 5–6](https://arxiv.org/pdf/2612.38688v1#page=6) · [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10)

The v1 PDF pairs a latent injection diagram and a teacher–student diagram with captions describing a conveyor comparison and the selector. The walkthrough here follows the equations and Algorithm 1. [Fig. 1](https://arxiv.org/pdf/2612.38688v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.38688v1#page=7)

### Learning from a future that will be unavailable

The team recorded 1,200 simulated trajectories with OpenVLA acting on current images. Sampling 20 decisions per trajectory without screening for errors and labeling five horizons yields about 120,000 forecasts, 24% bad. They separated object instances, scene templates and parent trajectories across training, development, calibration and test sets of 600, 200, 200 and 200 trajectories. [§4.1](https://arxiv.org/pdf/2612.38688v1#page=8) · [Data and labels](https://arxiv.org/pdf/2612.38688v1#page=10)

For each selected patch, AHEAD measures variance across the five samples and averages over channels. Averaging again across patches can hide disagreement concentrated at the target. The new head keeps that mean and adds the median, 90th percentile and maximum. It also reads average token displacement, speed and acceleration, mask fraction, horizon, mean and maximum saliency, and 32-dimensional PCA projections of the pooled forecast and its difference from the pooled present. Training data alone determine the projections and feature standardization. [§4.2](https://arxiv.org/pdf/2612.38688v1#page=8)

Two hidden layers of 128 and 64 units with GELU activations predict a logit for the bad label and an estimate of log(1 + E). Binary cross-entropy trains the classifier. A Huber loss weighted by 0.5 preserves how far the arm commands diverge even when two labels agree. Only the head trains, with AdamW at 0.001 for 50 epochs. The checkpoint with the lowest development loss supplies the logit for inference. [Eq. 11](https://arxiv.org/pdf/2612.38688v1#page=8)

On the calibration set the authors fit a positive temperature by minimizing negative log-likelihood. Dividing the logit by that temperature and applying a sigmoid gives the estimated risk. They choose the largest threshold τ for which at most 10% of forecasts scoring at or below τ are bad. The 10% target describes a group of forecasts. The fitted threshold can take a different value. [Eqs. 12–13](https://arxiv.org/pdf/2612.38688v1#page=8)

### Which forecast reaches the decoder?

Back at the conveyor, the controller reserves time for one more forecast and the final decode before each iteration. It stops if that time is unavailable, after five horizons, or on the first risk above τ. Convert the delay from image capture to first execution into control periods and round up to get the required lead time. Select the smaller of that lead and the last accepted horizon, initialized to zero. [Algorithm 1 and Eq. 14](https://arxiv.org/pdf/2612.38688v1#page=9)

For illustration, suppose the lead time is four steps. If the first two forecasts pass and the third fails, the decoder receives the two-step forecast. The selector never tries the fourth, even if the risk might fall again. If all five pass, it selects the fourth. If none passes, it uses the current grid. In every branch OpenVLA decodes once, the controller starts the chunk and the next decision uses a fresh observation. The paper gives no executed prefix length or rule for anticipating the current call’s final latency.

## Evidence

### How often does the selector trust a bad forecast?

On the 200 held-out trajectories, **coverage** counts decisions that use any forecast. **Selective risk** counts bad forecasts among those used. At 62% coverage, matched variance halting (B2) incurred 16% selective risk and the new head 11%. The five-point drop is a 31% relative reduction at equal use. Applying the threshold fitted for the 10% target gives another operating point, 57% coverage and 10.4% risk. Calibrated variance (B4) achieved 41% coverage at that target. [Eq. 9](https://arxiv.org/pdf/2612.38688v1#page=7) · [§§5.4–5.5](https://arxiv.org/pdf/2612.38688v1#page=11)

When the authors moved only the background, latent variance rose 38% and B2 stopped at the first horizon on 44% of steps. Mean predicted risk changed by 0.01. Moving only the target increased it by 0.21. This control shows sensitivity to which object moves. Whether the network can locate the change remains an open question. [§5.9](https://arxiv.org/pdf/2612.38688v1#page=13)

### From individual decisions to completed tasks

The authors used AHEAD’s simulation scenarios with fixed cameras and rigid objects. They leave the robot and gripper models unspecified. They retained settings where OpenVLA succeeded in at least 70% of 50 stationary pilot episodes. Each family below has three motion levels and 100 paired initial seeds per level. Methods share starting states and prescribed motion schedules. The ball’s path can diverge after first contact. Each episode scores success or failure, with results averaged over three training seeds for the head before estimating uncertainty across initial seeds. [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10) · [§5.3](https://arxiv.org/pdf/2612.38688v1#page=11)

| Simulated task | B2 success | Action-risk halting | Gain in points |
| --- | ---: | ---: | ---: |
| Conveyor pickup | 56.0% | 61.7% | 5.7 |
| Placement into a moving receptacle | 64.3% | 68.3% | 4.0 |
| Rolling ball pickup | 50.7% | 58.3% | 7.6 |
| Accelerating target pickup | 54.2% | 64.1% | 9.9 |
| Macro average over 12 settings | 56.3% | 63.1% | 6.8 |

B2 puts AHEAD’s published variance threshold inside the new horizon selector. Holding OpenVLA, AHEAD, the five-step cap and the 300 ms budget fixed isolates the acceptance rule. Across 1,200 paired episodes the gain was 6.8 percentage points, with a paired 95% confidence interval of 3.2 to 10.4. The original AHEAD system (B1) scored 55.0%. For each interval the authors resampled settings first and paired seeds within settings second. B4 fits a logistic model to mean variance and uses the same risk target. Its 58.0% leaves a 5.1-point gap, with a 95% interval of 1.6 to 8.7. [§5.2](https://arxiv.org/pdf/2612.38688v1#page=10) · [Table 3](https://arxiv.org/pdf/2612.38688v1#page=12)

{% assign outcomes = page.figures[1] %}{% include paper-figure.html figure=outcomes lang="en" %}

### Why the best offline score did not win

AUROC measures how often a bad forecast ranks above a good one. Mean variance scored 0.71 and the head 0.79. Decoding all five samples and measuring disagreement among their actions (B6) reached 0.80. That small lead came with five additional policy calls per horizon. In closed loop B6 achieved 57.1% macro success, six points below the head. [Table 2](https://arxiv.org/pdf/2612.38688v1#page=11) · [Tables 3–4](https://arxiv.org/pdf/2612.38688v1#page=12)

The authors attribute the reversal to latency. B2 and the head took a median 241 and 244 ms from capture to first execution. B6 took 412 ms, yet Table 4 reports only 9.8% deadline misses. If the 300 ms limit covers that same interval on the same steps, at least half would exceed it. I would check which intervals the two measurements cover before attributing the full gap to late actions.

Removing calibration preserved AUROC at 0.79 and cost 1.8 points of success. Removing the fallback cost 2.4 points. With the full rule, OpenVLA used the current view on 29% of steps versus 21% for B2. Scanning every horizon added only 0.3 points with a standard error of 0.3. [Table 4](https://arxiv.org/pdf/2612.38688v1#page=12) · [Table 5](https://arxiv.org/pdf/2612.38688v1#page=13)

Abrupt stops, reversals and contact changes gave 32.0% versus B2’s 27.3% over 50 paired seeds each. The difference was within two standard errors. On stationary scenes with 100 seeds each, the head scored 77.8% versus 78.4% for current images alone. The 95% interval for that change ran from −2.1 to +0.9 points. [§§5.6–5.7](https://arxiv.org/pdf/2612.38688v1#page=12)

## Further Analysis

I would reuse the paired decodes to test which visual errors affect a grasp before paying for rollouts. The [authors caution](https://arxiv.org/pdf/2612.38688v1#page=14) that a new policy checkpoint requires fresh labels and that the calibration may drift on new objects.

**Proposed check.** Replay identical conveyor schedules with the risk head and B6, first at native speed and then with synchronized command release. Log capture, dispatch and first execution separately to isolate the effect of waiting.

### Related Papers

- [How PipeKV overlaps image encoding and action generation while tracking a moving board](/paper/p/2612.37657/)
- [How WM-Horizon chooses how many commands to execute before looking again](/paper/p/2612.24268/)
- [How Knowing When to Stop checks whether a completed goal will survive a 30-step hold](/paper/p/2612.19947/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 움직이는 물체의 미래 위치를 다섯 번 예측한 결과가 비슷해도 gripper가 너무 일찍 닫힐 수 있다.
- **기여.** Action-risk halting은 고정한 OpenVLA policy에 명령을 맡기기 전에 몇 step 앞의 장면을 보여 줄지 정한다.
- **Novelty.** 같은 결정을 두 번 해 본다. 예측한 visual feature를 넣었을 때와 기록해 둔 미래 영상을 넣었을 때의 action 차이로 작은 risk head를 학습한다.
- **검증.** Forecast model, 5 step 상한, 300 ms deadline을 맞춘 동적 조작 simulation 12개 조건에서 평균 variance 대신 action risk를 쓰자 macro success rate가 56.3%에서 63.1%로 올랐다.
- **한계.** 예측이 정확해도 policy 자체의 실수는 그대로 남는다. 고정 카메라와 강체를 둔 simulation에서 policy 한 종을 평가했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### Gripper가 닫히는 시점도 같을까?

고정 카메라 앞을 컨베이어 위 물체가 지나간다. 저자들은 속도를 세 단계로 달리하고 이동 방향 하나와 물체 하나를 평가용으로 따로 뒀다. 로봇은 영상을 처리하는 사이 물체가 옮겨 갈 위치로 손을 뻗어야 한다. 그 위치를 잘 예측했는지 gripper가 움직이기 전에 어떻게 판단할 수 있을까?

OpenVLA의 고정된 encoder는 결정을 내릴 때마다 영상에서 N개 patch를 뽑고 각 patch를 길이 d인 벡터로 바꾼다. 이 벡터들을 영상의 위치에 맞춰 배열한 것이 token grid다. 기존 forecast model인 AHEAD는 지금까지의 grid와 최근 영상의 optical flow에서 추정한 움직임을 받는다. Saliency mask로 예측할 위치를 고른 뒤 1~5 control step 앞까지 각 horizon마다 conditional flow matching으로 다섯 가지 미래를 뽑는다. Alignment layer가 예측한 feature를 OpenVLA가 읽을 수 있는 형태로 바꾸면 현재 grid의 선택된 위치에 끼워 넣는다. 나머지 위치에는 현재 장면이 그대로 남는다. [§1](https://arxiv.org/pdf/2612.38688v1#page=2) · [§2.2](https://arxiv.org/pdf/2612.38688v1#page=4) · [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10)

예측한 장면에서는 물체가 막 gripper 안으로 들어왔다고 하자. Episode가 끝난 뒤에는 실제로 k step 후에 찍힌 영상을 꺼내 볼 수 있다. 저자들은 예측한 grid와 그 영상에서 얻은 grid를 같은 decoder에 한 번씩 넣는다. 언어 지시와 **현재** 로봇 상태, decoding에 쓴 난수는 똑같이 둔다. 이렇게 얻은 기준 action은 지금 미래를 볼 수 있다면 이 policy가 내릴 명령이다. 실제로 k step이 지났을 때는 팔이 이미 움직였을 수 있으니 그때 기록된 명령을 그대로 가져오면 비교 조건이 달라진다. [식 1–4](https://arxiv.org/pdf/2612.38688v1#page=6)

두 번의 호출에서 각각 H개 명령으로 구성된 action chunk가 나온다. 매 명령의 병진·회전 차이를 policy의 성분별 정규화 척도로 나눈 뒤 제곱해 더하고, H개 명령에 걸쳐 평균을 내면 오차 E가 된다. E가 0.05를 넘거나 gripper 명령이 한 번이라도 다르면 해당 예측에 bad label을 붙인다. 이를테면 팔의 궤적이 완전히 일치해 E가 0이어도 gripper를 한 명령 일찍 닫으면 bad다. 판정 규칙을 적용해 본 예시다. 논문에는 H의 값, action의 좌표계와 물리 단위가 명시돼 있지 않다. [식 5–6](https://arxiv.org/pdf/2612.38688v1#page=6) · [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10)

v1 PDF에서 컨베이어 비교와 선택 절차를 설명하는 두 캡션 위에는 각각 latent injection과 teacher–student 구조가 그려져 있다. 여기서는 원문의 수식과 Algorithm 1에 따라 과정을 설명한다. [Fig. 1](https://arxiv.org/pdf/2612.38688v1#page=2) · [Fig. 2](https://arxiv.org/pdf/2612.38688v1#page=7)

### 실행 중에는 볼 수 없는 미래를 학습에 쓰는 법

저자들은 현재 영상만 보고 OpenVLA가 움직인 simulation trajectory 1,200개를 기록했다. 오차가 큰 시점을 따로 고르지 않고 궤적마다 결정 시점 20개를 뽑아 각각 다섯 horizon을 채점했다. 약 12만 건 중 24%가 bad였다. 학습 600개, 개발 200개, 보정 200개, 시험 200개로 궤적을 나눌 때 물체 개체와 장면 틀, 원본 궤적이 서로 다른 집합에 걸치지 않게 했다. [§4.1](https://arxiv.org/pdf/2612.38688v1#page=8) · [데이터와 label](https://arxiv.org/pdf/2612.38688v1#page=10)

AHEAD는 선택된 patch마다 다섯 sample 사이의 variance를 구하고 채널 방향으로 평균을 낸다. 여기서 다시 모든 patch의 평균만 취하면 물체 근처 몇 곳에서만 예측이 크게 갈리는 경우를 놓치기 쉽다. 새 risk head는 평균에 중앙값, 90백분위수, 최댓값을 더한다. Token의 평균 변위와 속도·가속도, mask가 차지하는 비율, horizon, saliency의 평균과 최댓값도 받는다. 장면 정보는 예측 grid를 평균 낸 벡터와 여기서 현재 grid의 평균 벡터를 뺀 차이를 PCA로 32차원에 투영해 넣는다. PCA와 feature 표준화에 쓰는 통계는 학습 자료에서만 구한다. [§4.2](https://arxiv.org/pdf/2612.38688v1#page=8)

GELU를 쓰는 폭 128, 64의 두 hidden layer를 거쳐 bad 여부를 나타내는 logit과 log(1 + E)의 추정치를 출력한다. 분류에는 binary cross-entropy를 쓴다. 같은 label 안에서도 팔 명령이 얼마나 달라졌는지 배울 수 있게 두 번째 출력의 Huber loss에 0.5를 곱해 더한다. AdamW와 learning rate 0.001로 50 epoch 동안 이 head만 학습한다. 개발 집합에서 loss가 가장 낮은 checkpoint를 택하고 실행 때는 첫 번째 출력만 쓴다. [식 11](https://arxiv.org/pdf/2612.38688v1#page=8)

보정 집합에서 negative log-likelihood를 최소화하는 양의 temperature를 하나 찾는다. Logit을 이 값으로 나눠 sigmoid를 적용한 결과가 예측 위험도다. 위험도가 τ 이하인 예측을 모았을 때 bad의 비율이 10% 이하가 되는 가장 큰 τ를 고른다. 10%는 채택한 집합 전체의 오차율 목표다. 개별 예측을 통과시키는 문턱 τ는 이와 다를 수 있다. [식 12–13](https://arxiv.org/pdf/2612.38688v1#page=8)

### 컨베이어에서 어느 시점의 예측이 decoder에 도착할까?

매번 한 step 더 예측하고 마지막 decoding까지 끝낼 시간이 남았는지 먼저 확인한다. 시간이 부족하거나 5 step을 다 보거나 처음으로 위험도가 τ를 넘으면 예측을 멈춘다. 영상 촬영부터 명령을 처음 실행하기까지의 지연을 제어 주기로 나눠 올림한 값이 필요한 lead time이다. 마지막으로 통과한 horizon을 0부터 기록해 두고 이 값과 lead time 중 작은 쪽을 쓴다. [Algorithm 1과 식 14](https://arxiv.org/pdf/2612.38688v1#page=9)

예를 들어 필요한 lead time이 네 step이라고 하자. 첫 두 예측이 통과하고 세 번째에서 탈락하면 decoder에는 두 step 앞의 예측이 들어간다. 이후 위험도가 다시 내려갈 수 있어도 네 번째를 보러 가지 않는다. 다섯 번 다 통과하면 네 번째가 선택된다. 한 번도 통과하지 못하면 현재 grid를 쓴다. 어느 경우든 OpenVLA는 한 번만 decoding하고 controller가 그 chunk의 실행을 시작한다. 다음 결정을 내릴 때 새 관측을 읽는다. 그때까지 몇 개의 명령을 실행하는지, 이번 호출의 최종 지연을 실행 전에 어떻게 추정하는지는 논문에 구체적으로 나오지 않는다.

## 검증 결과

### 같은 빈도로 예측을 쓸 때 얼마나 자주 잘못 고를까?

시험용 궤적 200개에서 전체 결정 중 예측을 한 번이라도 쓴 시점의 비율이 **coverage**다. 실제로 쓴 예측 중 bad가 차지하는 비율은 **selective risk**다. Coverage를 62%에 맞추면 matched variance halting(B2)의 selective risk는 16%, 새 head는 11%였다. 예측을 쓰는 빈도를 고정했을 때 5%p, 상대적으로 약 31% 감소한 셈이다. 앞서 목표를 10%로 잡아 고른 τ를 적용하면 결과가 달라진다. 이때 새 head의 coverage는 57%, selective risk는 10.4%였다. 같은 목표를 준 calibrated variance(B4)의 coverage는 41%였다. [식 9](https://arxiv.org/pdf/2612.38688v1#page=7) · [§§5.4–5.5](https://arxiv.org/pdf/2612.38688v1#page=11)

배경만 움직이자 latent variance가 38% 커졌고 B2는 전체 결정의 44%에서 첫 horizon에 멈췄다. 평균 위험도의 변화는 0.01이었다. 표적만 움직이면 평균 위험도가 0.21 올랐다. 이 대조는 무엇이 움직이느냐에 따라 반응이 달라짐을 보여 준다. Head가 그 위치를 실제로 알아내는지는 밝혀지지 않았다. [§5.9](https://arxiv.org/pdf/2612.38688v1#page=13)

### 한 번의 결정이 과제 성공으로 이어지는가?

AHEAD의 simulation 과제에서 고정 카메라와 강체를 썼다. 로봇과 gripper의 기종은 명시하지 않았다. 물체를 정지시켜 먼저 50회 시험했을 때 OpenVLA가 70% 이상 성공하는 조건만 남겼다. 아래 네 과제에 움직임 수준 세 개씩을 두고 조건마다 같은 초기 seed 100개를 짝지어 비교했다. 초기 상태와 미리 정한 물체 움직임은 같아도 공을 건드린 뒤에는 방법마다 궤적이 달라질 수 있다. Episode마다 성공과 실패를 채점하고 head 학습 seed 세 개의 결과를 먼저 평균 낸 뒤 초기 seed에 따른 불확실성을 구했다. [§5.1](https://arxiv.org/pdf/2612.38688v1#page=10) · [§5.3](https://arxiv.org/pdf/2612.38688v1#page=11)

| Simulation 과제 | B2 success rate | Action-risk halting | 차이(%p) |
| --- | ---: | ---: | ---: |
| 컨베이어 물체 집기 | 56.0% | 61.7% | 5.7 |
| 움직이는 용기에 넣기 | 64.3% | 68.3% | 4.0 |
| 구르는 공 집기 | 50.7% | 58.3% | 7.6 |
| 가속하는 표적 집기 | 54.2% | 64.1% | 9.9 |
| 12개 조건의 macro 평균 | 56.3% | 63.1% | 6.8 |

B2는 새 horizon selector 안에서 기존 AHEAD의 variance 문턱을 쓴다. OpenVLA, AHEAD, 5 step 상한과 300 ms 예산을 고정해 채택 규칙의 효과를 분리했다. Episode 1,200쌍에서 6.8%p 올랐고 차이의 95% 신뢰구간은 3.2~10.4%p였다. 기존 AHEAD 전체를 그대로 쓴 B1의 성적은 55.0%였다. 신뢰구간을 구할 때는 조건을 먼저 다시 뽑고 각 조건 안에서 짝지은 seed를 다시 뽑았다. B4는 평균 variance에 logistic regression을 적용해 같은 위험도 목표로 문턱을 정한다. B4의 58.0%와 비교해도 차이는 5.1%p로 남고 95% 신뢰구간은 1.6~8.7%p다. [§5.2](https://arxiv.org/pdf/2612.38688v1#page=10) · [Table 3](https://arxiv.org/pdf/2612.38688v1#page=12)

{% assign outcomes = page.figures[1] %}{% include paper-figure.html figure=outcomes lang="ko" %}

### Offline 점수가 가장 높은 방법이 실행에서는 뒤처진 이유

AUROC는 bad 예측을 좋은 예측보다 얼마나 자주 더 위험하다고 평가하는지 나타낸다. 평균 variance는 0.71, 새 head는 0.79였다. 다섯 sample을 모두 decoding해 action이 얼마나 갈리는지 재는 B6는 0.80이었다. 이 작은 차이를 얻는 데 horizon마다 policy 호출이 다섯 번 더 들었다. Closed-loop에서 B6의 macro success rate는 57.1%로 새 head보다 6.0%p 낮았다. [Table 2](https://arxiv.org/pdf/2612.38688v1#page=11) · [Tables 3–4](https://arxiv.org/pdf/2612.38688v1#page=12)

저자들은 순서가 바뀐 원인을 지연으로 설명한다. 촬영부터 첫 실행까지 걸린 시간의 중앙값은 B2가 241 ms, 새 head가 244 ms였다. B6의 중앙값은 412 ms인데 Table 4의 deadline 초과율은 9.8%다. 같은 step에서 같은 시간 구간에 300 ms 상한을 적용했다면 적어도 절반이 초과해야 한다. 필자는 성공률 격차를 전부 지연으로 설명하려면 두 지표의 측정 구간부터 확인해야 한다고 본다.

보정 단계를 빼도 AUROC는 0.79였지만 success rate는 1.8%p 떨어졌다. 현재 영상으로 돌아가는 fallback을 없애면 2.4%p 떨어졌다. 전체 방법에서는 결정의 29%에서 현재 영상을 썼고 B2는 21%에서 썼다. 첫 탈락 뒤에도 모든 horizon을 살펴보면 0.3%p 올랐고 표준오차도 0.3%p였다. [Table 4](https://arxiv.org/pdf/2612.38688v1#page=12) · [Table 5](https://arxiv.org/pdf/2612.38688v1#page=13)

급정지, 방향 반전, 접촉에 따른 운동 변화는 각각 50쌍씩 시험했다. 새 head는 32.0%, B2는 27.3%였고 차이는 표준오차 두 배 이내였다. 정지 장면은 각각 100회씩 시험했을 때 새 head가 77.8%, 현재 영상만 쓴 방법이 78.4%였다. 차이의 95% 신뢰구간은 −2.1~+0.9%p였다. [§§5.6–5.7](https://arxiv.org/pdf/2612.38688v1#page=12)

## 추가 분석

필자는 어떤 시각 오차가 파지 명령까지 바꾸는지 rollout 전에 가려내는 데 같은 조건으로 두 번 decoding하는 방법을 써 보고 싶다. [저자들이 지적했듯](https://arxiv.org/pdf/2612.38688v1#page=14) policy checkpoint가 바뀌면 label을 다시 만들어야 하고 새 물체에서는 보정이 어긋날 수 있다.

**확인 제안.** 같은 컨베이어 움직임을 반복하면서 새 head와 B6가 각각 준비되는 대로 명령을 보내는 조건과 두 방법의 전송 시점을 맞춘 조건을 비교해 보자. 촬영, 전송, 첫 실행 시각을 따로 기록하면 기다린 시간이 파지에 미치는 영향을 분리할 수 있다.

### 관련 논문

- [움직이는 판을 추적할 때 영상 처리와 action 생성을 겹쳐서 실행하는 PipeKV](/paper/p/2612.37657/)
- [다시 관측하기 전까지 실행할 명령 수를 정하는 WM-Horizon](/paper/p/2612.24268/)
- [목표를 달성한 뒤 30 step 동안 멈춰도 그 상태가 유지되는지 확인하는 Knowing When to Stop](/paper/p/2612.19947/)
