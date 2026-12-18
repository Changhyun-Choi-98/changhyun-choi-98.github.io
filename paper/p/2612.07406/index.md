---
layout: paper-brief
nav_exclude: true
section: paper
title: "Robotic Texture Recognition via Active Sliding with a Cilia-Inspired Magnetic Tactile Sensor"
description: "A magnetic tactile sensor slides a silicone whisker over fabric. CERA-Net classified 96.82% of held-out scans correctly across 25 specimens, one per class."
paper_id: arxiv:2612.07406
permalink: /paper/p/2612.07406/
comment_id: paper-2612.07406
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors: [Yu Sum Chen, Yanguang Chen, Chunyu Liu, Shuohan Chen, Ruihan Huang, Hao Ren, Yajing Shen]
affiliations: ["Department of Electronic and Computer Engineering, The Hong Kong University of Science and Technology", "School of Artificial Intelligence, Shenzhen University", "HKUST Shenzhen Research Institute"]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07406v1
aliases: [CERA-Net, Causal Evidence Retention and Accumulation Network, cilia-inspired magnetic tactile sensor, 섬모형 자기 촉각 센서]
resource_links: []
summary: "A silicone cilium slides over fabric while a Hall sensor at its base reads the y-axis field of an embedded magnet, and CERA-Net classifies that single channel. On 440 held-out scans of 25 fabric specimens, one per class, it reached 96.82%, and in offline replay an early-decision rule cut mean observation time from 14.71 to 5.55 s at 93.86%."
summary_ko: "실리콘 cilium이 직물 위를 미끄러지는 동안 base의 Hall sensor가 내장 자석의 y축 자기장을 읽고, CERA-Net이 이 한 채널로 직물을 분류한다. Class당 specimen 1장인 25종의 held-out scan 440개에서 accuracy 96.82%였고, offline replay에서 early-decision rule은 평균 observation time을 14.71 s에서 5.55 s로 줄이면서 93.86%를 기록했다."
paper_format: system
paper_tags: [domain.robotics, topic.tactile-sensing, topic.time-series, contribution.hardware, contribution.method, artifact.sensor, modality.touch, sensor.magnetic, taskgen.classification]
featured_tags: [sensor.magnetic, taskgen.classification, acceleration.early-exit, evalenv.offline-replay]
conditions:
  - label: "Data collection · robot gripper holds the cilium sensor · straight one-way scans at a fixed height and nominal 6.0 mm/s · 25 fabric specimens, 2,200 scans"
    source: "Sections II-A and IV-A, Fig. 5(a)"
    tags: [datasource.real-world-data, collectionmethod.scripted-collection, armcount.single-arm, execution.open-loop, object.sustained-contact]
    sensors:
      - [modality.touch, sensor.magnetic, site.tool-tip, origin.measured, stage.data-collection]
  - label: "CERA-Net · causal TCN + GRU + learned gate + evidence accumulation · 440 held-out full scans · 96.82% (426/440)"
    source: "Section III, Section IV-C, Table I and Fig. 6(a)"
    tags: [methodrole.proposed-method, modelscope.specialist-model, learning.supervised-learning, backbone.cnn, backbone.rnn, fusion.gating, taskgen.classification, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, heldfrom.evaluation-only-split, statistics.confidence-interval]
    sensors: &cilium
      - [modality.touch, sensor.magnetic, site.tool-tip, origin.measured, stage.training-and-inference]
  - label: "GRU-only · same split, windowing, 120-epoch budget and model selection · 95.23% (419/440)"
    source: "Section IV-D, Table I and Fig. 7(a)"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.error-analysis, backbone.rnn, learning.supervised-learning, taskgen.classification, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, statistics.confidence-interval]
    sensors: *cilium
  - label: "TCN-only · same split, windowing, 120-epoch budget and model selection · 84.32% (371/440)"
    source: "Section IV-D, Table I and Fig. 7(a)"
    tags: [methodrole.ablation, probe.controlled-ablation, probe.error-analysis, backbone.cnn, learning.supervised-learning, taskgen.classification, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out, statistics.confidence-interval]
    sensors: *cilium
  - label: "Fixed prefixes · first 10% to 100% of each held-out scan · CERA-Net 64.8% at 10% and 92.7% at 50%"
    source: "Section IV-D and Fig. 7(b)"
    tags: [methodrole.proposed-method, taskgen.classification, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out]
    sensors: *cilium
  - label: "Early-decision rule · offline replay of 440 held-out scans · mean observation time 14.71 to 5.55 s · 93.86% (413/440)"
    source: "Section IV-C and Fig. 6(c)"
    tags: [methodrole.proposed-method, acceleration.early-exit, metric.latency, taskgen.classification, evalenv.offline-replay, protocol.offline-evaluation, exposure.held-out]
    sensors: *cilium
  - label: "Reference surface · motorized stage · 24 triangular ridges in four groups · one 172-mm pass"
    source: "Section II-C and Fig. 3"
    tags: [evalenv.physical-test-rig, embodiment.test-rig, collectionmethod.instrumented-rig]
    sensors:
      - [modality.touch, sensor.magnetic, origin.measured, use.evaluation-only, stage.offline-assessment]
figures:
  - image: /paper/p/2612.07406/images/cilia-sensor-cera-net-overview.png
    alt:
      en: "Robot gripper holding the cilium sensor over fabric, recorded B_y traces for three textiles, the cilium with its magnet and three-axis Hall sensor, B_x, B_y and B_z over one scan, and one CERA-Net window from TCN and GRU to a fabric class."
      ko: "직물 위에서 cilium sensor를 쥔 robot gripper, 직물 세 종의 B_y 기록, 자석과 3축 Hall sensor를 넣은 cilium, scan 하나의 B_x·B_y·B_z, TCN과 GRU에서 fabric class까지 이어지는 CERA-Net window 하나."
    caption:
      en: "Read (c), (d) and (e) in order. Only the orange B_y trace in (d) reaches CERA-Net, after its unloaded value is subtracted and the magnitude is taken. B_x and B_z are recorded but not used. The green band in (b) marks effective contact."
      ko: "(c), (d), (e) 순서로 읽으면 된다. (d)의 주황색 B_y만 무부하 값을 빼고 크기를 취한 뒤 CERA-Net에 들어간다. B_x와 B_z는 기록만 하고 쓰지 않는다. (b)의 초록색 구간은 effective contact 구간이다."
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.07406v1#page=1
  - image: /paper/p/2612.07406/images/cera-net-gated-evidence-accumulation.png
    alt:
      en: "Standardized |ΔB_y| at 333 Hz cut into 900-point windows with stride 630, a causal TCN (4 × 192) and a unidirectional GRU (3 × 192) feeding a channel-wise gate, then an evidence update, a window mean and a linear-softmax classifier over 25 classes."
      ko: "333 Hz |ΔB_y|를 표준화해 stride 630의 900-point window로 자르고, causal TCN(4 × 192)과 unidirectional GRU(3 × 192)를 channel별 gate로 섞은 뒤 evidence update, window 평균, 25-class linear-softmax classifier로 잇는 구조."
    caption:
      en: "In (a), both encoders see only samples up to t, and the gate sets the weight of ℓ_t against h_t for each channel. In (b), e_0 = 0 at the start of every window, so evidence does not carry across windows. Windows are combined only by the sample-weighted average of their probabilities."
      ko: "(a)에서 두 encoder는 t까지의 sample만 보고, gate는 channel마다 ℓ_t와 h_t의 비중을 정한다. (b)에서 e_0 = 0은 window마다 새로 시작하므로 evidence가 window를 넘어가지 않는다. Window끼리는 valid sample 수로 가중한 확률 평균으로만 합쳐진다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.07406v1#page=3
  - image: /paper/p/2612.07406/images/cera-net-confusion-early-decision.png
    alt:
      en: "Confusion matrix of 25 classes on 440 held-out scans with 426 correct, a t-SNE plot of scan-level features, and a bar chart of first decisions at each 0.90-s check with cumulative coverage."
      ko: "Held-out scan 440개의 25-class confusion matrix(426개 정답), scan-level feature의 t-SNE, 0.90 s check마다 처음 판정한 scan 수와 누적 coverage를 그린 막대그래프."
    caption:
      en: "In (c), no scan stops at checks 1–3 because the rule needs four consecutive agreeing checks. 128 scans stop at check 4 (3.6 s) and 139 at check 5. Orange bar tops are wrong decisions, and the 18 scans in the last bar fall back to the full scan. Panel (c) is offline replay of stored scans."
      ko: "(c)에서 rule이 연속 4회 일치를 요구하므로 1–3번째 check에서 멈춘 scan은 없다. 4번째 check(3.6 s)에서 128개, 5번째 check에서 139개가 멈췄다. 막대 윗부분의 주황색은 잘못된 판정이고, 마지막 막대의 18개는 full scan으로 판정했다. (c)는 저장한 scan의 offline replay다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2612.07406v1#page=5
---

## At a Glance

- **Problem.** A fingertip pad pressed on fabric sees only the yarn pattern inside one contact patch. The magnitude spectrum of a whole sliding scan keeps its periodicity but drops the order and timing of local responses. The paper asks whether one magnetic field component from a single sliding probe is enough to tell fabrics apart.
- **Contribution.** A cilia-inspired magnetic tactile sensor (a 20-mm silicone cilium with a magnet near its root and a three-axis MLX90393 Hall chip in the base), a causal classifier called CERA-Net, and an early-decision rule that stops reading a scan once the prediction is stable.
- **Novelty.** The cilium's distal sidewall can reach the flank below a fabric crest, where tangential force bends the cilium and moves the magnet. CERA-Net blends a causal TCN (local waveform) and a GRU (preceding context) with a per-channel learned gate, then accumulates evidence with a learned retention vector inside each window.
- **Evidence.** On 440 held-out scans of 25 fabric specimens, CERA-Net classified 426 correctly (96.82%), against 95.23% for GRU-only and 84.32% for TCN-only trained on the same split. In offline replay, the early-decision rule decided 422 scans before they ended and cut mean observation time from 14.71 to 5.55 s, with 93.86% accuracy (413/440).
- **Limitation.** Each class is one specimen, so the test covers repeated scans of the same 25 pieces, not new pieces of the same fabric. There is no external baseline or training-seed repeat. The early decision was replayed on stored scans, not run on the robot, and the signal is a magnetic field that is not calibrated to force.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## System Design

The system has three parts. The sensor turns sliding contact into one magnetic signal, CERA-Net turns that signal into 25 class probabilities, and a stopping rule decides when those probabilities are reliable enough. The robot only executes a fixed scan, and no classifier output changes its motion. [Sections II–III](https://arxiv.org/pdf/2612.07406v1#page=2)

| Stage | Input | Output |
| --- | --- | --- |
| Scan | Sensor held by the robot gripper, straight path, fixed height, nominal 6.0 mm/s | Cilium bends against the fabric |
| Readout | Magnet motion relative to the MLX90393 chip | B_x, B_y, B_z in µT. Only B_y is used |
| Preprocessing | B_y(t) and the unloaded baseline B_y,0 | Standardized \|ΔB_y\| at 333 Hz over about 90 mm |
| Windowing | One scan | Windows of up to 900 samples, stride 630 |
| CERA-Net | One window | Probabilities p_w over 25 classes |
| Scan decision | All p_w with valid-sample counts T_w | p_scan and its top class |
| Early decision (replay) | Prediction every 300 samples (0.90 s) | Stop, or fall back to the full scan |

Follow one held-out scan from contact to label.

1. **Sensor and scan.** The cilium is a silicone cylinder clamped at one end, with an exposed section 20 mm long and 3.2 mm in diameter. A cylindrical magnet, 1.5 mm in diameter and 4 mm long, sits near the clamped root and is magnetized along the cilium toward its free end. With the cilium straight and unloaded, the magnet face is 4 mm from the Hall chip. The robot gripper holds the sensor above a fabric specimen secured to a flat support and slides the cilium's distal sidewall across it. The arm and gripper models, the controller and the control rate are not specified in the paper. [Section II-A and Fig. 2(a)](https://arxiv.org/pdf/2612.07406v1#page=2) · [Fig. 5(a)](https://arxiv.org/pdf/2612.07406v1#page=4)
2. **From contact to field.** A tangential force increment δF_t at the contact changes the bending moment at the root O by about ℓ⊥·\|δF_t\|, where ℓ⊥ is the perpendicular distance from O to the force's line of action. Bending translates and rotates the magnet relative to the fixed chip. Translation changes where the chip samples the magnet's field, and rotation changes how much of the field projects onto the chip's y-axis. The recorded quantity is B_y(t) in µT, and the paper does not convert it to force. Fig. 2(c) argues by schematic that a flat silicone pad bridges two crests and leaves a gap above the trough, while the cilium sidewall can touch the flank below a crest. This comparison was not measured. [Sections II-A–B and Fig. 2](https://arxiv.org/pdf/2612.07406v1#page=2)
3. **Preprocessing.** The stationary unloaded reading B_y,0 is subtracted, and \|ΔB_y(t)\| is resampled at 333 Hz using the latest valid reading at or before each instant. Only a contact interval of about 90 mm is kept, roughly 15 s at 6.0 mm/s, and the mean full-scan observation time was 14.71 s. Values are standardized with the training-set mean of 422.26 µT and standard deviation of 61.87 µT, one global normalization rather than one per scan. The Hall chip's native sampling rate and measurement range are not specified. [Section II-A](https://arxiv.org/pdf/2612.07406v1#page=2) · [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
4. **Windows.** The scan is cut into overlapping windows of up to 900 samples with a stride of 630. As an illustration, a 14.71-s scan has about 4,900 samples and yields eight windows, the last one shorter. [Section III-A and Fig. 4(a)](https://arxiv.org/pdf/2612.07406v1#page=3)
5. **Two causal encoders per window.** The TCN has four residual blocks with 192 channels, a kernel size of 5 and dilations of 1, 2, 4 and 8. At sample t it sees t and up to 60 earlier samples (about 0.18 s) and outputs a local waveform feature ℓ_t. A unidirectional GRU with three layers of 192 hidden units reads the window up to t and outputs a context feature h_t. Neither encoder looks ahead. [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
6. **Gate.** g_t = σ(W_g[h_t, ℓ_t] + b_g) and z_t = g_t ⊙ ℓ_t + (1 − g_t) ⊙ h_t. Each channel sets its own mix of local and context features at each sample. [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
7. **Evidence accumulation.** The retention vector β_t = σ(W_β z_t + b_β) and the non-negative new evidence a_t = softplus(W_a z_t + b_a) update e_t = β_t ⊙ e_{t−1} + a_t, with e_0 = 0 at the start of every window. The window mean ē_w over its T_w valid samples passes through a linear layer and softmax to give p_w over 25 classes. [Section III-B and Fig. 4(b)](https://arxiv.org/pdf/2612.07406v1#page=4)
8. **Scan decision.** p_scan = Σ_w T_w p_w / Σ_w T_w, and the predicted class is the one with the highest p_scan. [Section III-B](https://arxiv.org/pdf/2612.07406v1#page=4)

**Training.** Each window inherits its scan's label, and the scan loss is the mean of the window cross-entropy losses weighted by T_w. All 1,266,457 parameters are trained, and no pretrained component is mentioned. The epoch is chosen on the development-validation split within a 120-epoch budget. The optimizer, learning rate, batch size and seed are not specified. [Section III-B](https://arxiv.org/pdf/2612.07406v1#page=4) · [Sections IV-C–D](https://arxiv.org/pdf/2612.07406v1#page=5)

**Early decision.** The paper replays each stored held-out scan and checks CERA-Net's prediction every 300 valid samples (0.90 s). Reading stops when the same class leads at four consecutive checks, each with a probability of at least 0.68 and a margin of at least 0.40 over the runner-up. The thresholds were selected on the development-validation set. A scan that never meets the rule takes the full-scan prediction, and there is no reject option. Because four checks are required, no scan can stop before 3.6 s. The paper does not state how the prediction at a check is computed. Its fixed-fraction test applies the same windowing and weighted averaging to the observed prefix. [Section IV-C](https://arxiv.org/pdf/2612.07406v1#page=4)

**On the robot.** Each scan is a preset one-way pass. No experiment uses the classifier to stop or redirect the robot. Inference time, compute hardware and human intervention during scans are not reported. [Section IV-A](https://arxiv.org/pdf/2612.07406v1#page=4)

{% assign design_figure = page.figures[1] %}
{% include paper-figure.html figure=design_figure lang="en" %}

## Operating Conditions

The data are 2,200 one-way scans of 25 fabric types, one specimen per type and 60–110 scans per specimen. Scans that share an unloaded baseline form a capture group and stay in one split, giving 1,318 training, 442 development-validation and 440 held-out scans, each covering all 25 classes. The number of capture groups and what changed between them are not specified. Apart from the reference-surface check, every result is an offline evaluation of stored real-robot scans. [Section IV-A](https://arxiv.org/pdf/2612.07406v1#page=4)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Reference surface · motorized stage, 24 triangular ridges, one 172-mm pass | Ridge groups A–D, nominal 4, 4, 8 and 10.5 mm high | 95th percentile of ΔB_y 209.0, 201.8, 403.0 and 488.5 µT. Group B: 8 peaks for 8 ridges, median spacing 4.6 mm vs 4.62 mm designed | [Fig. 3](https://arxiv.org/pdf/2612.07406v1#page=3) |
| Offline · 440 held-out full scans | CERA-Net vs GRU-only and TCN-only, same split, windowing, 120-epoch budget and selection rule | 96.82% (426/440) vs 95.23% and 84.32%. Macro-F1 0.9697, 0.9547 and 0.8448 | [Table I](https://arxiv.org/pdf/2612.07406v1#page=5) |
| Offline replay · fixed prefixes | Same three models | First 10%: 64.8%, 56.6% and 49.8%. First 50%: CERA-Net 92.7% | [Fig. 7(b)](https://arxiv.org/pdf/2612.07406v1#page=6) |
| Offline replay · early decision | Rule with fallback vs full scans | 93.86% (413/440) vs 96.82%. Mean observation time 5.55 s vs 14.71 s (−62.3%) | [Fig. 6(c)](https://arxiv.org/pdf/2612.07406v1#page=5) |

On full scans, 16 of the 25 classes had no errors, and the most frequent error, class 24 predicted as class 14, occurred three times. CERA-Net corrected 12 of the 21 GRU-only errors and 56 of the 69 TCN-only errors. GRU-only has 561,817 parameters and TCN-only 561,433, under half of CERA-Net's 1,266,457. In the replay, 128 scans stopped at the fourth check, 267 by 4.50 s and 422 before the scan ended, and 18 fell back to the full scan. Fig. 7(a) gives Wilson 95% intervals for accuracy and 2,000-resample bootstrap intervals for macro-F1. No training-seed repeats or external baselines are reported. Fig. 5(d) shows one scan each of three fabrics. Tweed with lustrous yarn had the widest 5th–95th percentile span (66.9 µT), cotton jacquard satin the lowest median (368.25 µT), and the interquartile ranges of the tweed and a thick rib knit overlapped. [Sections IV-B–D](https://arxiv.org/pdf/2612.07406v1#page=4) · [Table I](https://arxiv.org/pdf/2612.07406v1#page=5)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

The paper targets fine fabric relief that a flat pad would bridge, and two of its practices transfer to other active-touch studies: checking the sensor on a reference surface of known pitch before classification, and reporting the decision-time distribution, mean observation time and accuracy together, with thresholds tuned on a separate split and a full-scan fallback. The authors note that durability was not tested and that contact geometry and scan speed shape the signal.

**Limitation (my reading).** With one specimen per class, 96.82% shows that repeated scans of these 25 pieces are separable, not that a new piece of the same fabric would be recognized. The 1.59-point gain over GRU-only comes from one training run, with Wilson 95% intervals that overlap by my calculation (94.7–98.1% vs 92.8–96.9%), and the replayed time savings exclude model inference time and the time a real robot needs to stop. [Table I](https://arxiv.org/pdf/2612.07406v1#page=5) · [Section V](https://arxiv.org/pdf/2612.07406v1#page=5)

**Proposed check.** Scan a second specimen of each of the 25 fabrics with the trained model and thresholds fixed, and compare its accuracy and mean observation time with the current held-out set. Because standardization is global and the height is fixed, a variant that removes each scan's mean would also show how much of the result rests on the static signal level, which differed across the Fig. 5(d) examples. [Fig. 5](https://arxiv.org/pdf/2612.07406v1#page=4)

### Related Papers

- [How AnyTouch 2 learns from four frames of tactile change](/paper/p/2602.09617/)
- [How Explicit Contact Fields align sensors in physical coordinates](/paper/p/2612.09141/)
- [Why GelSlim uses two exposures to estimate depth](/paper/p/2610.31334/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 직물에 누른 fingertip pad는 contact patch 하나 안의 실 패턴만 본다. Sliding scan 전체의 magnitude spectrum은 주기성은 담지만 국소 반응이 나타난 순서와 시점은 버린다. 이 논문은 sliding probe 하나에서 얻은 자기장 성분 하나만으로 직물을 구분할 수 있는지 묻는다.
- **기여.** 섬모(cilium)를 본뜬 magnetic tactile sensor(뿌리 근처에 자석을 넣은 20 mm 실리콘 cilium과 base의 3축 MLX90393 Hall chip), causal classifier인 CERA-Net, 예측이 안정되면 scan 읽기를 멈추는 early-decision rule을 제안한다.
- **Novelty.** Cilium의 distal sidewall은 직물 crest 아래의 flank까지 닿을 수 있고, 그곳의 tangential force가 cilium을 굽혀 자석을 움직인다. CERA-Net은 causal TCN(국소 파형)과 GRU(앞선 context)를 channel별 learned gate로 섞고, window 안에서 learned retention vector로 evidence를 누적한다.
- **검증.** 직물 specimen 25장의 held-out scan 440개에서 CERA-Net은 426개를 맞혀 accuracy 96.82%였고, 같은 split으로 학습한 GRU-only는 95.23%, TCN-only는 84.32%였다. Offline replay에서 early-decision rule은 422개 scan을 끝나기 전에 판정하고 평균 observation time을 14.71 s에서 5.55 s로 줄였으며, accuracy는 93.86%(413/440)였다.
- **한계.** Class마다 specimen이 1장이어서, 평가는 같은 25장을 반복해 scan한 결과이지 같은 직물의 새 조각을 알아본 결과가 아니다. 외부 baseline과 training seed 반복이 없다. Early decision은 로봇에서 실행하지 않고 저장한 scan으로 replay했으며, 신호는 force로 보정하지 않은 자기장이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 시스템 설계

시스템은 세 부분이다. Sensor가 sliding contact를 자기 신호 하나로 바꾸고, CERA-Net이 이 신호를 25개 class의 확률로 바꾸며, stopping rule이 그 확률을 믿을 만한 시점을 정한다. 로봇은 정해진 scan만 실행하고, classifier 출력이 로봇 동작을 바꾸지 않는다. [Section II–III](https://arxiv.org/pdf/2612.07406v1#page=2)

| 단계 | 입력 | 출력 |
| --- | --- | --- |
| Scan | Robot gripper가 쥔 sensor, 직선 경로, 고정 높이, nominal 6.0 mm/s | 직물에 닿아 굽는 cilium |
| Readout | MLX90393 chip에 대한 자석의 움직임 | µT 단위 B_x, B_y, B_z. B_y만 사용 |
| Preprocessing | B_y(t)와 무부하 baseline B_y,0 | 약 90 mm 구간의 표준화한 333 Hz \|ΔB_y\| |
| Windowing | Scan 하나 | 최대 900 sample window, stride 630 |
| CERA-Net | Window 하나 | 25개 class의 확률 p_w |
| Scan 판정 | 모든 p_w와 valid sample 수 T_w | p_scan과 최고 확률 class |
| Early decision (replay) | 300 sample(0.90 s)마다의 예측 | 멈추거나 full scan으로 fallback |

Held-out scan 하나를 접촉부터 label까지 따라간다.

1. **Sensor와 scan.** Cilium은 한쪽 끝을 고정한 실리콘 원기둥이고, 노출된 부분은 길이 20 mm, 지름 3.2 mm다. 지름 1.5 mm, 길이 4 mm의 원통형 자석이 고정된 뿌리 근처에 들어 있고, cilium 축을 따라 자유단 쪽으로 자화되어 있다. Cilium이 곧고 무부하일 때 자석 끝면과 Hall chip 사이는 4 mm다. Robot gripper가 평평한 지지대에 고정한 직물 specimen 위에서 sensor를 쥐고, cilium의 distal sidewall을 직물 위로 미끄러뜨린다. 팔과 gripper의 모델, controller와 control rate는 논문에 명시되지 않았다. [Section II-A, Fig. 2(a)](https://arxiv.org/pdf/2612.07406v1#page=2) · [Fig. 5(a)](https://arxiv.org/pdf/2612.07406v1#page=4)
2. **접촉에서 자기장까지.** 접촉점의 tangential force 증분 δF_t는 뿌리 O의 bending moment를 약 ℓ⊥·\|δF_t\|만큼 바꾼다. ℓ⊥는 O에서 힘의 작용선까지의 수직 거리다. Cilium이 굽으면 자석이 고정된 chip에 대해 평행이동하고 회전한다. 평행이동은 chip이 자석의 field 중 어느 위치를 측정하는지를, 회전은 field가 chip의 y축에 투영되는 양을 바꾼다. 기록하는 값은 µT 단위 B_y(t)이며, 논문은 이를 force로 변환하지 않는다. Fig. 2(c)는 평평한 실리콘 pad가 crest 두 개에 걸쳐 골 위에 틈을 남기는 반면 cilium sidewall은 crest 아래 flank에 닿을 수 있다고 도식으로 설명한다. 이 비교는 실측하지 않았다. [Section II-A–B, Fig. 2](https://arxiv.org/pdf/2612.07406v1#page=2)
3. **Preprocessing.** 정지 상태의 무부하 값 B_y,0를 빼고, \|ΔB_y(t)\|를 각 시점 이전의 최신 유효 값으로 333 Hz에 resample한다. 약 90 mm의 contact 구간만 남기는데, 6.0 mm/s에서 약 15 s이고 full scan의 평균 observation time은 14.71 s였다. 값은 training set의 평균 422.26 µT와 표준편차 61.87 µT로 표준화한다. Scan별 정규화가 아니라 전체에 하나의 기준을 쓴다. Hall chip의 원래 sampling rate와 측정 범위는 명시되지 않았다. [Section II-A](https://arxiv.org/pdf/2612.07406v1#page=2) · [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
4. **Window.** Scan을 최대 900 sample, stride 630의 겹치는 window로 자른다. 예를 들어 14.71 s scan은 약 4,900 sample이고, 마지막이 더 짧은 window 8개가 나온다. [Section III-A, Fig. 4(a)](https://arxiv.org/pdf/2612.07406v1#page=3)
5. **Window마다 두 causal encoder.** TCN은 192 channel의 residual block 4개, kernel size 5, dilation 1, 2, 4, 8로 이뤄진다. Sample t에서 t와 그 이전 최대 60 sample(약 0.18 s)을 보고 국소 파형 feature ℓ_t를 낸다. 192 hidden unit의 3-layer unidirectional GRU는 window를 t까지 읽고 context feature h_t를 낸다. 두 encoder 모두 미래 sample을 보지 않는다. [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
6. **Gate.** g_t = σ(W_g[h_t, ℓ_t] + b_g), z_t = g_t ⊙ ℓ_t + (1 − g_t) ⊙ h_t다. Sample마다 channel별로 국소 feature와 context feature의 비중이 따로 정해진다. [Section III-A](https://arxiv.org/pdf/2612.07406v1#page=3)
7. **Evidence 누적.** Retention vector β_t = σ(W_β z_t + b_β)와 음이 아닌 새 evidence a_t = softplus(W_a z_t + b_a)로 e_t = β_t ⊙ e_{t−1} + a_t를 갱신하며, 모든 window는 e_0 = 0에서 시작한다. Valid sample T_w개에 대한 window 평균 ē_w를 linear layer와 softmax에 넣어 25개 class의 p_w를 얻는다. [Section III-B, Fig. 4(b)](https://arxiv.org/pdf/2612.07406v1#page=4)
8. **Scan 판정.** p_scan = Σ_w T_w p_w / Σ_w T_w이고, p_scan이 가장 큰 class를 예측으로 고른다. [Section III-B](https://arxiv.org/pdf/2612.07406v1#page=4)

**Training.** Window마다 소속 scan의 label을 그대로 쓰고, scan loss는 window별 cross-entropy loss를 T_w로 가중 평균한 값이다. 1,266,457개 parameter를 모두 학습하며, pretrained 구성요소는 언급되지 않는다. 120 epoch 예산 안에서 development-validation split으로 epoch를 고른다. Optimizer, learning rate, batch size, seed는 명시되지 않았다. [Section III-B](https://arxiv.org/pdf/2612.07406v1#page=4) · [Section IV-C–D](https://arxiv.org/pdf/2612.07406v1#page=5)

**Early decision.** 저장한 held-out scan을 replay하면서 valid sample 300개(0.90 s)마다 CERA-Net의 예측을 확인한다. 같은 class가 연속 4회 1위이고, 매번 확률이 0.68 이상이며 2위와의 차이가 0.40 이상이면 읽기를 멈춘다. Threshold는 development-validation set에서 골랐다. 끝까지 조건을 채우지 못한 scan은 full scan 예측을 쓰고, reject option은 없다. 4회 확인이 필요하므로 어떤 scan도 3.6 s 전에는 멈출 수 없다. Check 시점의 예측을 어떻게 계산하는지는 논문에 명시되지 않았다. 고정 비율 prefix 평가에서는 관측한 앞부분에 같은 windowing과 가중 평균을 적용한다. [Section IV-C](https://arxiv.org/pdf/2612.07406v1#page=4)

**로봇에서의 실행.** Scan은 미리 정한 한 방향 이동이다. Classifier 출력으로 로봇을 멈추거나 경로를 바꾼 실험은 없다. Inference time, 연산 하드웨어, scan 중 사람의 개입은 보고되지 않았다. [Section IV-A](https://arxiv.org/pdf/2612.07406v1#page=4)

{% assign design_figure = page.figures[1] %}
{% include paper-figure.html figure=design_figure lang="ko" %}

## 실행 조건과 결과

데이터는 직물 25종, 종마다 specimen 1장에서 얻은 한 방향 scan 2,200개이고, specimen당 60–110개다. 무부하 baseline을 공유하는 scan은 capture group으로 묶여 같은 split에 들어간다. Training 1,318개, development-validation 442개, held-out 440개이고, 세 세트 모두 25개 class를 포함한다. Capture group의 수와 group 사이에 바뀐 조건은 명시되지 않았다. Reference surface 검증을 빼면 모든 결과는 실제 로봇으로 저장한 scan의 offline evaluation이다. [Section IV-A](https://arxiv.org/pdf/2612.07406v1#page=4)

| 실험 환경 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| Reference surface · motorized stage, 삼각 ridge 24개, 172 mm 1회 통과 | Ridge group A–D, nominal 높이 4, 4, 8, 10.5 mm | ΔB_y의 95th percentile 209.0, 201.8, 403.0, 488.5 µT. Group B: ridge 8개에서 peak 8개, 간격 중앙값 4.6 mm, 설계값 4.62 mm | [Fig. 3](https://arxiv.org/pdf/2612.07406v1#page=3) |
| Offline · held-out full scan 440개 | CERA-Net, GRU-only, TCN-only. 같은 split, windowing, 120 epoch 예산, 선택 규칙 | 96.82%(426/440), 95.23%, 84.32%. Macro-F1 0.9697, 0.9547, 0.8448 | [Table I](https://arxiv.org/pdf/2612.07406v1#page=5) |
| Offline replay · 고정 비율 prefix | 같은 세 모델 | 앞 10%: 64.8%, 56.6%, 49.8%. 앞 50%: CERA-Net 92.7% | [Fig. 7(b)](https://arxiv.org/pdf/2612.07406v1#page=6) |
| Offline replay · early decision | Fallback을 둔 rule과 full scan | 93.86%(413/440)와 96.82%. 평균 observation time 5.55 s와 14.71 s(−62.3%) | [Fig. 6(c)](https://arxiv.org/pdf/2612.07406v1#page=5) |

Full scan에서 25개 class 중 16개는 오류가 없었고, 가장 많은 오류는 class 24를 class 14로 예측한 경우로 3회였다. CERA-Net은 GRU-only가 틀린 21개 중 12개, TCN-only가 틀린 69개 중 56개를 맞혔다. Parameter 수는 GRU-only 561,817개, TCN-only 561,433개로 CERA-Net(1,266,457개)의 절반이 안 된다. Replay에서는 4번째 check에서 128개, 4.50 s까지 267개, scan이 끝나기 전까지 422개가 멈췄고, 18개는 full scan으로 fallback했다. Fig. 7(a)는 accuracy의 Wilson 95% interval과 macro-F1의 2,000회 resample bootstrap interval을 제시한다. Training seed 반복과 외부 baseline은 보고되지 않았다. Fig. 5(d)는 직물 세 종의 scan을 하나씩 보여 준다. Tweed with lustrous yarn은 5th–95th percentile 폭이 가장 넓었고(66.9 µT), cotton jacquard satin은 중앙값이 가장 낮았으며(368.25 µT), tweed와 thick rib knit의 interquartile range는 겹쳤다. [Section IV-B–D](https://arxiv.org/pdf/2612.07406v1#page=4) · [Table I](https://arxiv.org/pdf/2612.07406v1#page=5)

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

이 논문은 평평한 pad라면 건너뛸 직물의 미세한 요철을 겨냥하며, 다른 active touch 연구로 옮길 만한 방식이 두 가지 있다. 분류 전에 pitch를 아는 reference surface로 sensor를 확인하는 것, 그리고 별도 split에서 threshold를 정하고 full-scan fallback을 둔 채 판정 시점 분포, 평균 observation time, accuracy를 함께 보고하는 것이다. 저자들은 내구성을 시험하지 않았고 contact geometry와 scan 속도가 신호에 영향을 준다고 밝혔다.

**한계(필자의 판단).** Class당 specimen이 1장이므로 96.82%는 이 25장의 반복 scan을 구분할 수 있다는 뜻이지, 같은 직물의 새 조각을 알아본다는 뜻은 아니다. GRU-only 대비 1.59%p 차이는 training run 한 번의 결과이고 필자가 계산한 Wilson 95% interval도 겹치며(94.7–98.1%와 92.8–96.9%), replay로 얻은 시간 절감에는 model inference time과 실제 로봇이 멈추는 데 걸리는 시간이 빠져 있다. [Table I](https://arxiv.org/pdf/2612.07406v1#page=5) · [Section V](https://arxiv.org/pdf/2612.07406v1#page=5)

**확인 제안.** 학습한 모델과 threshold를 고정한 채 25종 직물마다 두 번째 specimen을 scan해, accuracy와 평균 observation time을 현재 held-out set과 비교한다. 표준화가 전체 기준이고 높이가 고정되어 있으므로, scan마다 평균을 뺀 변형도 함께 평가하면 결과가 Fig. 5(d) 예시에서 서로 달랐던 신호의 static level에 얼마나 기대는지 알 수 있다. [Fig. 5](https://arxiv.org/pdf/2612.07406v1#page=4)

### 관련 논문

- [AnyTouch 2가 촉각 영상 네 장에서 배우는 변화](/paper/p/2602.09617/)
- [Explicit Contact Fields가 물리 좌표에서 센서 간 차이를 줄이는 방법](/paper/p/2612.09141/)
- [GelSlim이 깊이를 추정할 때 노출이 다른 사진 두 장을 쓰는 이유](/paper/p/2610.31334/)
