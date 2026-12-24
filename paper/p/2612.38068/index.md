---
layout: paper-brief
nav_exclude: true
section: paper
title: "WAM-Guard: Three Weak Signals Make a Stronger Failure Monitor for World Action Models"
description: "WAM-Guard led on AUROC in seven LIBERO settings. Why did a single wrist-view signal catch more failures at 128 px when false alarms were held to 10%?"
paper_id: arxiv:2612.38068
permalink: /paper/p/2612.38068/
comment_id: paper-2612.38068
date: 2026-12-24
published_on: 2026-12-22
language: en
comments: true
authors: ["Tsung-Lung Yang"]
affiliations: ["National University, San Diego, CA, USA"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.38068v1
aliases: ["WAM-Guard", "Cosmos-Policy-LIBERO-Predict2-2B"]
resource_links: []
summary: "Averaging three signals from Cosmos Policy raised mean failure detection AUROC from 0.725 to 0.795 across seven LIBERO settings. With 128 px input and false alarms matched at 10%, predicted change in the wrist view alone caught 35% of failures against 29% for the average."
summary_ko: "Cosmos Policy에서 얻은 신호 세 개를 평균하자 LIBERO 일곱 조건의 평균 실패 검출 AUROC가 0.725에서 0.795로 올랐다. 단, 128 px 입력에서 오경보율을 10%로 맞추면 손목 영상이 얼마나 바뀔지 예측한 값 하나로 실패의 35%를 잡아내 세 신호를 합친 29%를 앞섰다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.empirical-analysis, family.wam, role.verifier, goal.robustness]
featured_tags: [topic.failure-detection, family.wam, modelname.cosmos-predict2, bench.libero, robust.visual-shift]
conditions:
  - label: "WAM-Guard on Cosmos-Policy-LIBERO-Predict2-2B · 16 actions per query · wrist-view latent change, value rise and block 14 probe"
    source: "Fig. 1, §§II–IV, Eq. 1 and Appendix D"
    base_model: modelname.cosmos-predict2
    tags: [methodrole.proposed-method, lineage.world-model, adapt.frozen-backbone, adapt.module-addition, backbone.transformer, inference.stochastic, inference.multi-step, modality.language, cameraview.multi-view, taskgen.video-prediction, execution.action-chunking, execution.closed-loop, evalenv.simulation, bench.libero, scenario.long-horizon, protocol.closed-loop-rollout]
    sensors:
      - [cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.verifier-input]
      - [cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "Original policy calibration · 100 episodes, 33 eventual successes and 37 failures still active at query 16 · PCA and logistic probe"
    source: "§§II–III and Appendices A, C and D"
    tags: [methodrole.proposed-method, modelname.cosmos-predict2, evalenv.simulation, bench.libero, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, learning.supervised-learning, taskgen.representation-probing, taskgen.classification, split.episode-split, dataquality.calibration]
  - label: "Seven LIBERO settings · 100 evaluation starts per setting after a separate unlabeled drift check · failure ranking and recall at query 16"
    source: "§§IV–V, Tables III–IV, Figs. 2–3 and Appendix A"
    tags: [methodrole.proposed-method, modelname.cosmos-predict2, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, scenario.long-horizon, protocol.offline-evaluation, exposure.held-out, split.episode-split, robust.visual-shift, issue.distribution-shift, statistics.confidence-interval]
  - label: "Matched single signals · raw value, value rise, imagined wrist-view change and feature probe · same active episodes"
    source: "Tables III–IV and Figs. 2–3"
    tags: [methodrole.baseline, modelname.cosmos-predict2, evalenv.simulation, bench.libero, evalcoverage.multi-task-evaluation, protocol.offline-evaluation, probe.matched-baseline, robust.visual-shift, statistics.confidence-interval]
  - label: "Same 200 starts · five denoising steps vs a new noise draw or one step · RTX 4080 Laptop GPU"
    source: "Table II, Fig. 6b,d, §VII and Appendix D"
    tags: [methodrole.ablation, modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, inference.stochastic, inference.single-step, acceleration.step-reduction, goal.inference-acceleration, metric.success-rate, metric.latency]
  - label: "Caching · 21 of 28 blocks reuse outputs on denoising steps 2 and 4"
    source: "Tables II–III and Appendix D"
    tags: [methodrole.ablation, modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, acceleration.caching, inference.multi-step, goal.inference-acceleration, metric.success-rate, metric.latency]
  - label: "Simulated 5-bit weights · per-channel rounding followed by conversion back"
    source: "Tables II–III and Appendix D"
    tags: [methodrole.ablation, modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, acceleration.quantization, metric.success-rate, metric.latency]
  - label: "Degraded input · downsample to 128 px or 48 px then resize back · camera shift of 16.5 cm in all settings"
    source: "§IV, Tables II–III and Fig. 6c"
    tags: [methodrole.ablation, modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.paired-trials, robust.visual-shift, probe.input-perturbation, metric.success-rate]
  - label: "Probe realignment vs omission after drift · one step, 128 px and 48 px"
    source: "§§III-C and V-E, Appendix D"
    tags: [methodrole.ablation, modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.offline-evaluation, issue.distribution-shift, probe.controlled-ablation, dataquality.calibration]
  - label: "Finished episodes included vs still active at query 16 · original policy"
    source: "§VII-B, Fig. 6a and Appendix A"
    tags: [modelname.cosmos-predict2, evalenv.simulation, bench.libero, protocol.offline-evaluation, audittarget.protocol-audit, issue.metric-validity, probe.re-evaluation]
figures:
  - image: /paper/p/2612.38068/images/three-signals.png
    alt:
      en: "Cosmos Policy supplies a value, an imagined view and internal features. Three scores feed a single alarm."
      ko: "Cosmos Policy의 value, 미래 영상, 내부 feature에서 세 점수를 얻어 한 번에 경보 여부를 결정하는 구조."
    caption:
      en: "Follow the middle arrow. The imagined view becomes a measure of expected motion before the next observation arrives. All three branches reuse the same policy call."
      ko: "가운데 화살표를 따라가면 다음 관측을 받기 전에 예측 영상에서 예상 변화량을 구한다. 세 경로가 모두 같은 policy 호출에서 나온 값을 쓴다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.38068v1#page=1
  - image: /paper/p/2612.38068/images/matched-false-alarms.png
    alt:
      en: "Mean recall bars and per-setting dots for five monitors at a 10% false alarm rate."
      ko: "오경보율 10%에서 monitor 다섯 개의 평균 recall과 일곱 조건별 recall을 표시한 막대와 점."
    caption:
      en: "Further right means more failures detected. In the 128 px row the orange square for imagined change passes the blue dot for WAM-Guard, reversing their order in the averages on the left."
      ko: "오른쪽일수록 실패를 더 많이 검출했다. 128 px 행에서는 imagined change를 뜻하는 주황색 네모가 WAM-Guard의 파란 점보다 오른쪽에 있어 왼쪽 평균과 순서가 바뀐다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.38068v1#page=4
  - image: /paper/p/2612.38068/images/evaluation-controls.png
    alt:
      en: "Changes in AUROC with completed episodes, outcomes with sampling noise, probe alarms with resolution and query time with denoising steps."
      ko: "완료된 episode 포함 여부에 따른 AUROC, sampling noise에 따른 결과 변화, 해상도별 probe 오경보율과 denoising step별 호출 시간."
    caption:
      en: "In (a), open circles include episodes that already ended. In (b), the blue bar changes only the sampling noise. Panel (c) uses the original analysis on all 200 starts. In (d) the gray portion estimates time outside denoising."
      ko: "(a)의 빈 원에는 이미 끝난 episode가 들어간다. (b)의 파란 막대는 sampling noise만 바꾼 결과다. (c)는 초기 상태 200개를 모두 쓴 최초 분석이다. (d)의 회색은 denoising 외에 든 시간의 추정치다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.38068v1#page=6
---

## At a Glance

- **Problem.** The best signal of an impending robot failure can change with the starting scene, even when the policy stays the same.
- **Contribution.** WAM-Guard reads three signals that Cosmos Policy already produces while planning a move. The monitor needs no extra policy call.
- **Novelty.** It averages standardized scores for progress, expected change in the wrist view and resemblance to previous failures. It can also realign the last score using unlabeled runs.
- **Evidence.** On ten simulated LIBERO tasks, mean AUROC across seven settings rose from 0.725 for value rise to 0.795 for the combined monitor.
- **Limitation.** The main comparison covers episodes still running at the sixteenth policy call. The experiment never interrupts the robot to test whether it can recover.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

### What can the robot see at 128 px?

Start with the 128 px row of [Table III](https://arxiv.org/pdf/2612.38068v1#page=4). Of 100 simulated attempts, 79 are still underway when the monitor checks them. Twenty-eight will succeed and 51 will fail. The paper gives results for this group without publishing individual score traces. We can reconstruct what the monitor knows about each attempt before it gets the answer.

The author moves the third-person camera by 16.5 cm to make the ten long LIBERO manipulation tasks harder. In this condition, camera images also shrink to 128 px and then expand to the original size. Detail disappears, but the model still processes full-size inputs. Each call to Cosmos-Policy-LIBERO-Predict2-2B takes the current views and the instruction. Starting from noise, five denoising steps jointly produce 16 actions, an imagined next view and a scalar value estimating progress. [§§II and IV](https://arxiv.org/pdf/2612.38068v1#page=2) · [Table II](https://arxiv.org/pdf/2612.38068v1#page=3)

The robot executes all 16 actions as one chunk. If the episode continues, it requests another plan using fresh observations. This closes the feedback loop between plans. **Query 16** means the sixteenth plan. By then the robot has already executed 15 chunks, or 240 actions. This distinction matters when judging how early the warning arrives.

### Three ways to read the same sixteen calls

1. **Value rise.** Save the first value and subtract it from the value at query 16. Little improvement raises concern. Two attempts can have the same current value while only one has made progress since the start. Raw value is a separate baseline.
2. **Imagined change.** At each query, compare the current wrist view with the next view the model imagines. Compute the root mean square of their elementwise differences in latent space, then average the 16 distances. A small mean suggests that the model expects little to move. This comparison needs no future camera frame. Even a perfectly accurate forecast of a stationary scene can look worrying.
3. **Feature probe.** Read the mean features of transformer block 14, average across queries 1 through 16 and project the result onto 16 principal components. A logistic regression with an L2 penalty learns from episode outcomes to score resemblance to failures. Only this branch needs examples labeled as failures. [§II](https://arxiv.org/pdf/2612.38068v1#page=2) · [Appendix D](https://arxiv.org/pdf/2612.38068v1#page=8)

For calibration, the author set aside 100 runs of the original policy. Of these, 33 eventual successes and 37 failures reached the check. The author fitted the probe and estimated each signal’s mean and standard deviation on the active calibration subset. Orient the readings so higher means greater risk, reversing the direction for progress and expected motion. Subtract each reading’s calibration mean, divide by its standard deviation and average the three results with equal weights. A score of one means the three readings average one standard deviation above their usual levels in the direction of failure.

An alarm fires when this average exceeds a threshold. A conformal calibration rule sets the threshold using the successful examples alone so that roughly 90% fall below it. The alarm leaves the actions unchanged. A run that goes on to succeed counts as a false alarm if flagged. Failures run to the time limit, and a flagged failure counts as a detection. [Eq. 1 and §III](https://arxiv.org/pdf/2612.38068v1#page=2) · [§VII-B](https://arxiv.org/pdf/2612.38068v1#page=5) · [§IX](https://arxiv.org/pdf/2612.38068v1#page=7)

### What changes when the images lose detail?

The author reserved 100 of 200 new starts per setting for a drift check. It compares how often the probe alone would alarm before and after a change. The denominator is every checked run because the outcomes are unknown. Computing a false alarm rate would require knowing which runs succeeded.

A change of at least seven percentage points triggers a linear realignment using the 5th through 50th percentiles of unlabeled probe scores. Only the probe changes scale. The 128 px condition triggered this adjustment, as did 48 px and one-step inference. The remaining 100 starts per setting supplied the main evaluation. In the 79 active runs at 128 px, dropping the probe gave AUROC 0.714. Keeping the realigned probe gave 0.735. That comparison tests retaining information against discarding it. It leaves open how much the rescaling itself contributed. [§V-E](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendices A and D](https://arxiv.org/pdf/2612.38068v1#page=8)

## Evidence

### Does a better ranking catch more failures?

AUROC asks how often a failure scores above a success drawn from the same setting. Recall asks which fraction of failures cross a particular threshold. For this comparison the author sets thresholds separately for each monitor and setting, targeting a 10% false alarm rate. Each pair lists **value rise first, WAM-Guard second**. Counts include only runs still active at query 16. [Tables III–IV](https://arxiv.org/pdf/2612.38068v1#page=4)

| LIBERO simulation | Successes / failures | AUROC | Recall at 10% false alarms |
| --- | ---: | ---: | ---: |
| Original, five steps | 30 / 42 | 0.791 → 0.829 | 36% → 60% |
| New sampling noise | 30 / 44 | 0.789 → 0.841 | 43% → 73% |
| One step | 26 / 49 | 0.703 → 0.767 | 37% → 47% |
| Cached blocks | 28 / 49 | 0.722 → 0.779 | 35% → 39% |
| Simulated 5-bit weights | 32 / 53 | 0.762 → 0.827 | 49% → 53% |
| 128 px | 28 / 51 | 0.615 → 0.735 | 22% → 29% |
| 48 px | 34 / 53 | 0.695 → 0.789 | 38% → 53% |
| Mean across settings | — | 0.725 → 0.795 | 37% → 51% |

At 128 px, imagined change alone ranks below WAM-Guard at 0.714 against 0.735. It catches 35% of the 51 failures, compared with 29% for WAM-Guard. A monitor can order more pairs correctly overall and still place fewer failures above a strict threshold. Here just 28 successes determine where to draw that line. Each additional success flagged changes the observed false alarm rate by about 3.6 percentage points.

{% assign recall = page.figures[1] %}{% include paper-figure.html figure=recall lang="en" %}

Across settings, the 95% bootstrap interval for the mean AUROC gain over value rise is +0.013 to +0.133. The intervals also exclude zero against raw value, imagined change and the feature probe. These are individual signals. The study does not compare complete detection systems such as SAFE. Recall rises by 14 percentage points, with an interval from −3 to +24 points. Including all 200 starts per setting gives 61% against 41% with a difference of +5 to +27 points at 95% confidence. That larger sample reuses the drift check episodes, including runs inspected early. It cannot serve as independent confirmation. [§V-A](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.38068v1#page=8) · [Table VI](https://arxiv.org/pdf/2612.38068v1#page=9)

What happens if each monitor keeps its original threshold? On average, WAM-Guard catches 50% of failures while flagging 11% of successes. The probe catches 59% but flags 32% of successes. Those extra detections come with nearly three times the false alarm rate. The combined monitor misses the author’s stricter goal of beating every signal on recall with thresholds fixed. [Fig. 3](https://arxiv.org/pdf/2612.38068v1#page=4)

### Why average, and why check at query 16?

On the original policy, at least two individual alarms agree on 36% of failures and only 3% of successes. Another 36% of failures trigger exactly one alarm. Averaging preserves the strength of each signal even when only one crosses its own threshold. Across the six settings common to exploration and confirmation, the probe moves from strongest to weakest single signal. The author identified this reversal after seeing the results. [§VI](https://arxiv.org/pdf/2612.38068v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.38068v1#page=6)

Query 16 was the median duration of successful calibration runs. An earlier analysis carried the last observation of finished episodes forward. Including those easy successes raised the original policy’s WAM-Guard AUROC from 0.83 to 0.90. After discovering this, the author refitted the scales, probe and thresholds on active exploration episodes. At queries 8 and 12 the intervals for the advantage over value rise both include zero. An earlier warning remains unproven. [§V-D](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.38068v1#page=8)

{% assign controls = page.figures[2] %}{% include paper-figure.html figure=controls lang="en" %}

### How much did faster inference change the task?

On an RTX 4080 Laptop GPU, one denoising step cuts query time from 1.91 to 1.23 seconds. Reusing 21 of 28 blocks on steps two and four takes 1.67 seconds. Simulated 5-bit rounding restores the weights to their original format and saves no time. Across these three conditions the mean AUROC gain over value rise is +0.062, with a 95% interval of −0.008 to +0.141. [Table II](https://arxiv.org/pdf/2612.38068v1#page=3) · [Table IV](https://arxiv.org/pdf/2612.38068v1#page=4)

Repeating the five-step policy on the same 200 starts with fresh noise flips 13% of outcomes. Switching to one step flips 12.5%. A flip counts either direction. The net success rate falls by 3.0 and 5.5 percentage points respectively from 61.0%. This control shows how often the reference policy disagrees with itself before we attribute any particular failure to acceleration. [§VII-A](https://arxiv.org/pdf/2612.38068v1#page=5)

## Further Analysis

The most useful design choice is to test the monitor twice, once at matched false alarm rates to compare scores and once at the inherited thresholds to estimate how often successful attempts would be interrupted.

**Limitation (author).** A single simulated policy under a displaced camera supplies the evidence, and an unlabeled alarm count can stay steady while detection deteriorates. [§IX](https://arxiv.org/pdf/2612.38068v1#page=7)

**Proposed check.** At 128 px, save the state at query 16 and compare uninterrupted execution with a single recovery attempt under the same remaining budget, counting both rescued failures and lost successes for each monitor.

### Related Papers

- [TRACE truncates every rollout to the shortest length for its task to control for duration](/paper/p/2612.06941/)
- [RelVerify distinguishes a violation during execution from an item missing from the basket at the final check](/paper/p/2612.30140/)
- [ReSET compares continued execution and an agent takeover from the same alarm state](/paper/p/2612.24820/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 같은 policy를 써도 시작 장면이 달라지면 실패를 가장 잘 예측하는 신호가 바뀔 수 있다.
- **기여.** WAM-Guard는 Cosmos Policy가 다음 동작을 계획할 때 이미 계산한 세 신호를 읽는다. 경보를 위해 policy를 한 번 더 호출할 필요가 없다.
- **Novelty.** 작업 진행도, 손목 영상의 예상 변화량, 과거 실패와의 유사도를 표준화해 평균한다. 마지막 신호는 정답을 모르는 실행 기록만으로도 척도를 다시 맞출 수 있다.
- **검증.** LIBERO 시뮬레이션 10개 과제에서 일곱 조건의 평균 AUROC가 value rise 단독 0.725에서 세 신호를 합치면 0.795로 올랐다.
- **한계.** 주 분석에는 열여섯 번째 policy 호출 시점까지 진행 중인 episode만 포함했다. 경보가 울렸을 때 로봇을 멈춰 복구할 수 있는지는 시험하지 않았다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

### 128 px로 줄였다 키운 영상에서 무엇을 알 수 있을까?

[Table III](https://arxiv.org/pdf/2612.38068v1#page=4)의 128 px 행을 보자. 로봇이 시뮬레이션에서 100번 시도했다. 경보를 판정하는 시점에 아직 진행 중인 시도는 79번이다. 이 중 28번은 결국 성공하고 51번은 실패한다. 논문은 이 집단의 결과를 제시하지만 개별 시도의 시간별 점수까지 보여주지는 않는다. 최종 결과를 알기 전에 monitor가 어디까지 볼 수 있는지 따라가 보자.

저자는 LIBERO의 장기 조작 과제 10개에서 실패가 충분히 나오도록 외부 카메라를 16.5 cm 옮겼다. 128 px 조건에서는 여기에 카메라 영상을 128 px로 줄였다가 원래 크기로 확대하는 과정을 더한다. 세부 정보는 사라지지만 모델이 처리하는 입력 크기는 그대로다. Cosmos-Policy-LIBERO-Predict2-2B는 호출할 때마다 현재 영상과 지시문을 받는다. Noise에서 출발해 다섯 번의 denoising step을 거치며 action 16개, 다음 영상의 예측값, value를 함께 생성한다. Value는 작업이 얼마나 진행됐는지 나타내는 스칼라 값이다. [§§II·IV](https://arxiv.org/pdf/2612.38068v1#page=2) · [Table II](https://arxiv.org/pdf/2612.38068v1#page=3)

로봇은 action 16개를 한 묶음으로 실행한다. 이 action chunk가 끝나도 과제가 계속되면 새 관측으로 계획을 다시 요청한다. 앞서 어떤 동작을 했느냐에 따라 다음에 볼 장면도 달라진다. **Query 16**은 열여섯 번째 계획을 받는 시점이다. 그때까지 이미 15개 chunk, 즉 action 240개를 실행했다. 경보가 얼마나 일찍 울리는지 판단할 때 두 단위를 구분해야 한다.

### 열여섯 번의 호출에서 세 가지 신호를 읽는 법

1. **Value rise.** 첫 호출의 value를 저장해 두고 열여섯 번째 value에서 뺀다. 증가량이 작을수록 실패를 의심한다. 현재 value가 같은 두 시도 중 하나만 시작할 때보다 진전이 있었을 수 있다. 현재 value 자체도 별도 baseline으로 평가한다.
2. **Imagined change.** 매번 현재 손목 카메라 영상과 모델이 예측한 다음 손목 영상을 latent space에서 비교한다. 두 표현의 원소별 차이를 제곱해 평균한 뒤 제곱근을 취한다. 이렇게 구한 거리 16개를 다시 평균한다. 이 값이 작으면 모델이 예상하는 장면 변화가 작다는 뜻이다. 실제 다음 영상을 기다릴 필요가 없다. 로봇이 꼼짝 못 하는 장면을 모델이 정확히 예측하더라도 예상 변화량이 작아 경고 신호가 될 수 있다.
3. **Feature probe.** Transformer의 14번째 block에서 얻은 평균 feature를 첫 호출부터 열여섯 번째까지 평균하고 주성분 16개에 투영한다. 여기에 L2 규제를 둔 logistic regression을 적용해 과거 실패와 얼마나 비슷한지 점수를 매긴다. 각 episode의 최종 성공·실패가 학습 정답이다. 세 신호 중 실패로 표시한 예제가 필요한 경로는 이쪽뿐이다. [§II](https://arxiv.org/pdf/2612.38068v1#page=2) · [Appendix D](https://arxiv.org/pdf/2612.38068v1#page=8)

저자는 원래 policy로 실행한 100회를 calibration용으로 따로 두었다. 이 중 열여섯 번째 호출까지 진행 중이었던 사례는 나중에 성공한 33회와 실패한 37회다. 이 사례로 probe를 학습하고 신호마다 평균과 표준편차를 구했다. 먼저 세 신호 모두 값이 클수록 실패 위험이 커지도록 방향을 맞춘다. 진행도 증가량과 예상 변화량은 작을수록 위험하므로 방향을 뒤집는다. 각 값에서 해당 신호의 calibration 평균을 빼고 표준편차로 나눈 뒤 세 결과를 같은 비중으로 평균한다. 예를 들어 점수가 1이면 세 신호가 평균적으로 평소보다 1표준편차만큼 실패 쪽으로 치우쳤다는 뜻이다.

평균이 threshold를 넘으면 경보를 낸다. Threshold를 정할 때는 성공한 예제만 쓴다. 그중 약 90%가 기준 아래에 놓이도록 conformal calibration 규칙으로 경계를 정한다. 경보가 울려도 로봇은 원래 계획대로 움직인다. 경보를 낸 시도가 나중에 성공하면 오경보로 센다. 제한 시간까지 과제를 완수하지 못한 시도 중 경보가 울렸던 경우를 실패 검출로 센다. [Eq. 1·§III](https://arxiv.org/pdf/2612.38068v1#page=2) · [§VII-B](https://arxiv.org/pdf/2612.38068v1#page=5) · [§IX](https://arxiv.org/pdf/2612.38068v1#page=7)

### 영상이 흐려지면 어떤 값을 다시 맞출까?

저자는 조건마다 새로 고른 초기 상태 200개 중 100개로 신호 분포가 달라졌는지 확인했다. 이런 변화를 drift라고 한다. 조건을 바꾸기 전후로 probe 하나만 썼다면 얼마나 자주 경보를 냈을지 비교한다. 정답이 없으므로 검사한 전체 시도 중 경보가 울린 비율을 본다. 오경보율을 계산하려면 어떤 시도가 성공했는지부터 알아야 한다.

전체 시도에서 경보가 울린 비율이 7%p 이상 달라지면 probe 점수의 5~50백분위 구간을 이용해 선형 변환을 구한다. Probe 점수의 위치와 크기만 이전 분포에 맞게 조정한다. 128 px 조건이 이 기준에 걸렸고 48 px와 denoising 한 단계 조건도 마찬가지였다. 각 조건에서 남겨 둔 초기 상태 100개가 주 평가에 들어갔다. 128 px에서 검사한 79회의 AUROC는 probe를 뺐을 때 0.714, 조정한 probe를 썼을 때 0.735였다. 이 비교로는 probe의 정보를 남길 때와 버릴 때의 차이를 알 수 있다. 점수를 조정한 효과 자체가 얼마인지는 분리하기 어렵다. [§V-E](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendices A·D](https://arxiv.org/pdf/2612.38068v1#page=8)

## 검증 결과

### 순위를 더 잘 매기면 실패도 더 많이 검출할까?

AUROC는 같은 조건에서 실패와 성공을 하나씩 뽑았을 때 실패에 더 높은 점수를 줄 확률이다. Recall은 실제로 실패한 시도 중 정해진 경보 기준을 넘은 비율이다. 아래 비교에서는 오경보율 10%를 목표로 조건마다 각 monitor의 threshold를 따로 맞춘다. 각 칸은 **value rise → WAM-Guard** 순서다. 분모에는 열여섯 번째 호출 시점에 진행 중인 사례만 들어간다. [Tables III–IV](https://arxiv.org/pdf/2612.38068v1#page=4)

| LIBERO 시뮬레이션 | 성공 / 실패 | AUROC | 오경보율 10%에서 recall |
| --- | ---: | ---: | ---: |
| 원래 policy, 다섯 단계 | 30 / 42 | 0.791 → 0.829 | 36% → 60% |
| Sampling noise만 변경 | 30 / 44 | 0.789 → 0.841 | 43% → 73% |
| 한 단계 | 26 / 49 | 0.703 → 0.767 | 37% → 47% |
| Block caching | 28 / 49 | 0.722 → 0.779 | 35% → 39% |
| 5-bit 가중치 모사 | 32 / 53 | 0.762 → 0.827 | 49% → 53% |
| 128 px | 28 / 51 | 0.615 → 0.735 | 22% → 29% |
| 48 px | 34 / 53 | 0.695 → 0.789 | 38% → 53% |
| 조건별 결과의 평균 | — | 0.725 → 0.795 | 37% → 51% |

128 px에서 imagined change만 쓰면 AUROC가 0.714로 WAM-Guard의 0.735보다 낮다. 그런데 실패 51회 중 검출한 비율은 imagined change가 35%, WAM-Guard가 29%다. 전체 성공·실패 쌍에서 순서를 더 많이 맞혀도 경보 기준을 높게 잡았을 때 그 기준을 넘는 실패는 더 적을 수 있다. 여기서는 성공 사례 28개로 그 경계를 정한다. 성공한 시도 한 건에 경보를 더 내면 관측된 오경보율이 약 3.6%p 달라진다.

{% assign recall = page.figures[1] %}{% include paper-figure.html figure=recall lang="ko" %}

일곱 조건에서 value rise 대비 AUROC 증가량의 평균을 구하면 95% bootstrap 구간이 +0.013~+0.133이다. 현재 value, imagined change, feature probe와 비교해도 각 구간에 0이 들어가지 않는다. 여기서 비교한 대상은 각각의 신호다. SAFE 같은 기존 검출 시스템 전체와 비교한 결과는 없다. 반면 recall이 14%p 오른 결과의 구간은 −3~+24%p로 더 넓다. 조건마다 초기 상태 200개를 모두 쓰면 recall은 61% 대 41%이고 차이의 95% 구간은 +5~+27%p다. 이 확대 분석에는 drift를 검사한 자료와 저자가 미리 살펴본 실행도 들어간다. 독립적인 재검증으로 볼 수는 없다. [§V-A](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.38068v1#page=8) · [Table VI](https://arxiv.org/pdf/2612.38068v1#page=9)

각 monitor가 처음 정한 threshold를 계속 쓰면 어떨까? WAM-Guard는 평균적으로 실패의 50%를 잡고 성공의 11%에서 오경보를 낸다. Probe는 실패의 59%를 잡지만 성공의 32%에도 경보를 낸다. Probe가 더 많이 검출하는 대신 오경보율은 세 배에 가깝다. 기준을 고정해도 recall에서 모든 단일 신호를 앞서겠다는 저자의 목표는 달성하지 못했다. [Fig. 3](https://arxiv.org/pdf/2612.38068v1#page=4)

### 평균을 쓰는 이유와 열여섯 번째 호출을 고른 이유

원래 policy에서 개별 경보가 둘 이상 겹친 비율은 실패한 시도의 36%, 성공한 시도의 3%다. 실패한 시도 중 또 다른 36%에서는 한 신호만 경보를 냈다. 점수 자체를 평균하면 한 신호만 자기 기준을 넘었을 때도 나머지 신호가 어느 정도로 강했는지 반영할 수 있다. 탐색과 검증에 공통으로 쓰인 여섯 조건에서 probe는 단일 신호 중 1위에서 최하위로 내려갔다. 저자는 결과를 확인한 뒤 이 역전을 발견했다. [§VI](https://arxiv.org/pdf/2612.38068v1#page=5) · [Fig. 5](https://arxiv.org/pdf/2612.38068v1#page=6)

Calibration에서 성공한 시도의 호출 횟수 중앙값이 16이었다. 초기 분석에서는 그 전에 끝난 시도도 마지막 관측값으로 채점했다. 이미 성공이 분명해진 사례까지 포함하자 원래 policy에서 WAM-Guard의 AUROC가 0.83에서 0.90으로 높아졌다. 저자는 이 문제를 발견한 뒤 탐색 자료에서 진행 중인 사례만 골라 신호 척도, probe, threshold를 다시 맞췄다. 여덟 번째와 열두 번째 호출에서 value rise 대비 AUROC 차이의 구간에는 모두 0이 들어갔다. 경보를 더 일찍 낼 수 있다는 근거는 아직 부족하다. [§V-D](https://arxiv.org/pdf/2612.38068v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.38068v1#page=8)

{% assign controls = page.figures[2] %}{% include paper-figure.html figure=controls lang="ko" %}

### Inference를 빠르게 했을 때 무엇이 달라졌나?

RTX 4080 Laptop GPU에서 denoising을 한 단계로 줄이면 호출당 시간이 1.91초에서 1.23초로 준다. 다섯 단계 중 두 번째와 네 번째에 28개 block 중 21개의 이전 출력을 재사용하면 1.67초가 든다. 5-bit 모사는 반올림한 가중치를 원래 형식으로 되돌리므로 시간 절감이 없다. 이 세 조건만 모으면 value rise 대비 평균 AUROC 증가량은 +0.062, 95% 구간은 −0.008~+0.141이다. [Table II](https://arxiv.org/pdf/2612.38068v1#page=3) · [Table IV](https://arxiv.org/pdf/2612.38068v1#page=4)

같은 초기 상태 200개에서 다섯 단계를 유지하고 sampling noise만 다시 뽑아도 결과의 13%가 뒤집혔다. 한 단계로 바꿨을 때는 12.5%였다. 이 비율에는 성공에서 실패로, 실패에서 성공으로 바뀐 경우가 모두 들어간다. 실제 success rate는 원래 61.0%에서 각각 3.0%p와 5.5%p 떨어졌다. 이 대조군은 원래 policy도 같은 장면에서 얼마나 자주 다른 결과를 내는지 보여준다. 개별 실패의 원인을 추론 가속으로 단정하기 어려운 이유다. [§VII-A](https://arxiv.org/pdf/2612.38068v1#page=5)

## 추가 분석

다른 monitor를 평가할 때도 다음 두 질문을 구분할 만하다. 오경보율을 맞춰 점수를 비교한 뒤 처음 정한 threshold를 유지해 원래 성공할 시도에 얼마나 자주 경보가 울릴지 센다.

**한계(저자).** 근거는 카메라를 옮긴 시뮬레이션의 policy 하나에 한정되며, 정답 없이 집계한 경보 빈도가 일정해도 실패를 놓치는 비율은 커질 수 있다. [§IX](https://arxiv.org/pdf/2612.38068v1#page=7)

**확인 제안.** 128 px 조건의 열여섯 번째 호출에서 상태를 저장한 뒤 같은 잔여 시간 안에서 계속 실행할 때와 한 번 복구를 시도할 때를 비교해 개입 덕분에 성공한 횟수와 개입 탓에 실패한 횟수를 monitor별로 세어 보자.

### 관련 논문

- [TRACE가 과제별 최단 실행 길이에 맞춰 시간 단서를 통제하는 방법](/paper/p/2612.06941/)
- [RelVerify가 실행 중 규칙 위반과 종료 시 바구니에서 빠진 물체를 구분하는 방법](/paper/p/2612.30140/)
- [ReSET이 같은 경보 시점에서 원래 실행과 에이전트 개입을 비교하는 방법](/paper/p/2612.24820/)
