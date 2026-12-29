---
layout: paper-brief
nav_exclude: true
section: paper
title: "TouchOrPose: Auditing Whether Vision-to-Touch Models See Force or Only Hand Pose"
description: "TouchOrPose tests EgoTouch pressure rankings. With poses matched by motion capture, TouchAnything beats a pose lookup by 6.6 points. HOPE’s lead is uncertain."
paper_id: "arxiv:2612.44071"
permalink: /paper/p/2612.44071/
comment_id: "paper-2612.44071"
date: 2026-12-29
published_on: 2026-12-28
language: en
comments: true
authors: ["Zhuoyu Wu", "Wenhui Ou", "Yixing Zhang", "Dongjun Wu", "Xuhong Qiu", "Jiachi Zhang", "Pei-Sze Tan", "Mingze Sun", "Yu Sen To", "Wenqi Fang", "Dong Liu", "Chuan Qin", "Heshan Li"]
affiliations: ["Monash University", "The Hong Kong University of Science and Technology", "Peking University", "Southeast University", "South China University of Technology", "National Institute of Informatics", "Shenzhen Institutes of Advanced Technology, CAS", "Infyness.ai"]
venue: "arXiv preprint (cs.CV, cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44071v1
aliases: ["TouchOrPose", "EgoTouch", "HOPE", "TouchAnything"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44071v1
  - label: Project
    url: https://reaganwu.github.io/TouchOrPose/
  - label: Audit toolkit
    url: https://github.com/ReaganWu/TouchOrPose
  - label: Interactive demo
    url: https://huggingface.co/spaces/ReaganWZY/TouchOrPose-demo
summary: "Video helps HOPE and TouchAnything tell which of two similar grasps presses harder, but motion capture reveals differences that the video pose estimates miss. On pairs matched using the glove, only TouchAnything clearly beats a simple lookup of recorded poses."
summary_ko: "손 모양이 비슷한 두 순간 중 언제 더 세게 눌렀는지 고를 때 영상은 HOPE와 TouchAnything 모두에 도움이 됐다. 영상에서 추정한 자세와 별개로 motion capture 장갑으로 손 모양을 다시 맞추자, 비슷한 자세를 검색하는 방식보다 뚜렷하게 앞선 모델은 TouchAnything뿐이었다."
paper_format: audit
paper_tags: [domain.computer-vision, domain.robotics, topic.tactile-sensing, topic.3d-perception, contribution.audit, contribution.benchmark, contribution.empirical-analysis, contribution.tool, artifact.evaluation-protocol, artifact.toolkit, audittarget.model-audit, audittarget.metric-audit, issue.shortcut-learning, issue.metric-validity]
featured_tags: [topic.tactile-sensing, contribution.audit, issue.shortcut-learning, cameraview.egocentric, collectionmethod.motion-capture]
conditions:
  - label: "EgoTouch · 1,422 training, 172 validation and 250 test episodes of human activity · 217 pressure cells per hand"
    source: "§4, Appendix D and Fig. 7"
    tags: [resourcerole.training-source, resourcerole.evaluation-source, datasource.real-world-data, datasource.human-video, embodiment.wearable, dataunit.frame, dataunit.episode, alignment.paired, annotation.contact-label, annotation.force-label, split.episode-split, dataquality.missingness, dataquality.coverage]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, stage.data-collection]
      - [modality.touch, site.palm, signal.pressure-map, granularity.per-taxel, origin.measured, use.training-target, stage.training-only]
      - [signal.contact-binary, origin.derived, use.training-target, stage.training-only]
  - label: "TouchOrPose · pairs matched by WiLoR joints · total pressure ranking at 3 Hz"
    source: "§§3.1–3.2, Figs. 1–2, Eqs. 1–4, Appendix E and Table 6"
    tags: [methodrole.proposed-method, resourcerole.introduced, evalenv.offline-replay, protocol.offline-evaluation, protocol.automated-scoring, dataunit.image-pair, alignment.paired, taskgen.force-estimation, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.sample-count, auditoutcome.performance-gap]
    sensors:
      - [modality.touch, signal.pressure-map, granularity.whole-hand, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "EgoTouch · fixed map per hand versus learned pressure maps on all test frames"
    source: "Table 1, Fig. 3c, §4.6, Appendices F–G and Table 10"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, probe.re-evaluation, issue.metric-validity, auditoutcome.spurious-correlation]
  - label: "EgoTouch · learned reference from palm or camera frame joints"
    source: "Tables 1 and 8, §4.1 and Appendix F"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, learning.supervised-learning, backbone.mlp, mechanism.regression, probe.matched-baseline, ablation.data-matched]
  - label: "EgoTouch · one frame of frozen MoGe-2 features, same head design as the pose reference"
    source: "Tables 1 and 8, §4.1 and Appendix F"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, learning.supervised-learning, family.vision-encoder, backbone.transformer, adapt.frozen-backbone, mechanism.regression, probe.matched-baseline, ablation.vision-only, ablation.data-matched]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.training-and-inference]
  - label: "HOPE · frozen DINOv3 hand crop features and WiLoR mesh over ten frames"
    source: "§3.3, Tables 1 and 8, Appendices F–G"
    tags: [resourcerole.audited-resource, resourcerole.fine-tuning-source, modelname.dinov3, family.vision-encoder, adapt.frozen-backbone, trainstage.fine-tuning, learning.supervised-learning, mechanism.regression, backbone.transformer, dataunit.video-clip, evalenv.offline-replay, protocol.offline-evaluation, taskgen.force-estimation]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.training-and-inference]
      - [modality.touch, signal.pressure-map, granularity.per-taxel, origin.estimated, stage.offline-assessment]
  - label: "TouchAnything · frozen DINOv2 full-frame tokens and both hands’ joints over eight frames"
    source: "§3.3, Tables 1 and 8, Appendices F–G"
    tags: [resourcerole.audited-resource, modelname.dinov2, family.vision-encoder, adapt.frozen-backbone, backbone.transformer, fusion.cross-attention, learning.supervised-learning, mechanism.regression, dataunit.video-clip, evalenv.offline-replay, protocol.offline-evaluation, taskgen.force-estimation]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.training-and-inference]
      - [modality.touch, signal.pressure-map, granularity.per-taxel, origin.estimated, stage.offline-assessment]
  - label: "HOPE retrained without pixels · ten poses versus one pose, with and without global pose"
    source: "Tables 1–2, §§3.3 and 4.1, Appendix J"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.offline-replay, protocol.offline-evaluation, trainstage.fine-tuning, statistics.multiple-seeds, statistics.confidence-interval]
  - label: "TouchAnything retrained without image tokens · only current joints available"
    source: "Tables 1–2, §§3.3 and 4.1, Appendix F"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.data-matched, evalenv.offline-replay, protocol.offline-evaluation, statistics.multiple-seeds, statistics.confidence-interval]
  - label: "Motion capture subset · nearest 50 poses per hand, alternative matching rules and paired differences"
    source: "§§3.4 and 4.2, Table 3, Appendices E and U"
    tags: [methodrole.baseline, mechanism.retrieval, trainstage.training-free, collectionmethod.motion-capture, datasource.real-world-data, dataunit.image-pair, evalenv.offline-replay, protocol.offline-evaluation, probe.matched-baseline, probe.re-evaluation, statistics.paired-trials, statistics.confidence-interval, auditoutcome.ranking-reversal, auditoutcome.sensitivity]
  - label: "Image perturbations · hand and forearm mask, equal-area ring, frozen frames and shuffled frames"
    source: "§4.3, Fig. 5, Table 9 and Appendix O"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, probe.input-perturbation, issue.distribution-shift, auditoutcome.sensitivity]
    sensors:
      - [modality.rgb, cameraview.egocentric, stage.offline-assessment]
  - label: "EgoTouch · direction of centre-of-pressure displacement with both frames loaded"
    source: "§4.4, Fig. 6b and Appendix R"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, dataunit.image-pair, probe.re-evaluation, taskgen.force-estimation, statistics.confidence-interval]
    sensors:
      - [modality.touch, signal.pressure-map, granularity.per-taxel, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "EgoTouch · test episodes with unseen objects"
    source: "§4.1, Table 2 and Appendix L"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, split.object-split, unseen.unseen-object, exposure.held-out, dataquality.missingness]
  - label: "EgoTouch · matched training steps on nested subsets"
    source: "§4.5, Fig. 6a and Appendix Q"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, dataquality.data-scaling, ablation.compute-matched, probe.controlled-ablation]
  - label: "EgoTactile · four gloved test subjects, single-frame image versus joint baselines"
    source: "§4.5 and Appendix P"
    tags: [methodrole.baseline, evalenv.offline-replay, protocol.offline-evaluation, datasource.human-video, split.subject-split, exposure.held-out, ablation.vision-only, probe.re-evaluation, probe.error-analysis, statistics.confidence-interval]
    sensors:
      - [modality.touch, signal.pressure-map, granularity.per-taxel, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "Authors’ audit package · pair list, pose reference and scoring utilities"
    source: "§5.2 and Table 8"
    tags: [resourcerole.introduced, release.open-code, release.evaluation-code, repro.evaluation-script, repro.hyperparameters]
figures:
  - image: /paper/p/2612.44071/images/fig1-pillow.png
    alt:
      en: "Two views of a left hand on a pillow with measured and predicted pressure at 217 glove cells and accuracy across episodes."
      ko: "베개를 누르는 왼손을 두 시점에 촬영한 영상, 장갑의 217개 cell에서 측정한 압력과 각 모델의 예측, episode별 점수를 평균한 결과."
    caption:
      en: "Read down each column. The measured total falls from 45.4 to 5.2. HOPE predicts a drop of only 2.0 and still gets the ordering right. The two bar charts at right cover different sets of episodes."
      ko: "각 열을 위에서 아래로 읽으면 실측 합계는 45.4에서 5.2로 줄어든다. HOPE는 2.0만큼만 줄어든다고 예측해도 순서를 맞힌다. 오른쪽 위아래 그래프는 평가에 들어간 episode가 다르다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.44071v1#page=2
  - image: /paper/p/2612.44071/images/fig2-audit.png
    alt:
      en: "Two instants on a cooking pressure trace and a diagram comparing the video model with two references."
      ko: "요리 중 오른손의 압력 곡선에서 고른 두 시점과 영상 모델을 두 기준에 대조하는 방법."
    caption:
      en: "The red markers pick a peak and a much lighter press. On the right, changing the reference from a retrained model to the shared pose baseline changes which part of the blue bar counts as a gain."
      ko: "빨간 점이 압력이 치솟은 순간과 약하게 누른 순간을 표시한다. 오른쪽에서 재학습한 모델과 공통 pose baseline 중 어느 쪽을 기준으로 삼는지에 따라 파란 막대에서 향상 폭으로 읽는 구간이 달라진다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.44071v1#page=4
  - image: /paper/p/2612.44071/images/fig3-comparisons.png
    alt:
      en: "Four EgoTouch plots show pressure ranking with and without pixels, ranking by pose distance, overlap and the motion capture check."
      ko: "EgoTouch에서 영상 입력 유무와 손 모양 차이에 따른 순위 정확도, V-IoU, motion capture 대조 결과를 보여 주는 그래프 네 개."
    caption:
      en: "In panel d, compare filled symbols first. The black diamond for the captured pose lookup sits to the right of HOPE. With pairs chosen by motion capture, compare the open symbols. The black diamond now sits to the left of both video models."
      ko: "(d)에서 채운 기호끼리 비교하면 motion capture로 검색한 검은 마름모가 HOPE보다 오른쪽에 있다. Motion capture로 비교할 쌍도 고른 빈 기호끼리 보면 검은 마름모는 두 영상 모델보다 왼쪽으로 옮겨 간다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.44071v1#page=6
  - image: /paper/p/2612.44071/images/fig5-masks.png
    alt:
      en: "Changes in pair accuracy after hiding parts of a frame or replacing images and poses at other times in a video window."
      ko: "영상의 일부를 가리거나 같은 window 안에서 다른 시점의 영상과 자세를 바꾼 뒤 측정한 pair accuracy 변화."
    caption:
      en: "Compare hands and forearms with the surrounding ring, which covers about the same area. In panel b the red outline marks the scored frame. Its image stays fixed while the surrounding frames change."
      ko: "손과 팔뚝을 가린 열과 비슷한 면적의 주변 고리를 가린 열을 비교한다. (b)에서는 빨간 테두리로 표시한 채점 시점의 영상은 유지하고 주변 frame을 바꾼다."
    locator: "Fig. 5 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.44071v1#page=8
---

## At a Glance

- **Problem.** A closed hand often presses hard. Even a model that ignores changes in the grip can score well on the overlap between predicted and measured pressure maps.
- **Contribution.** TouchOrPose asks which of two moments in the same recording has the higher glove reading when the fingers look almost equally bent.
- **Novelty.** The authors retrain each video model without pixels, then use a second instrument to check how closely the hand poses actually match.
- **Evidence.** With motion capture used to match poses on EgoTouch, a pose lookup scored 60.5%, HOPE 65.6% and TouchAnything 67.1%. Only TouchAnything’s lead over the lookup had a 95% interval entirely above zero.
- **Limitation.** The pose baseline exceeded the authors’ prespecified tolerance for chance performance. They treat all results as post hoc. The test measures relative pressure on human hands. Robot performance remains an open question.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### How can a model miss almost the entire drop and get full credit?

Look at the left hand outlined in cyan on the pink pillow. In frame A the dark bars reach across the palm. A third of a second later, in frame B, the fingers are still spread over the pillow and most of those bars have disappeared. The sum of the glove readings falls from 45.4 to 5.2. HOPE predicts 20.0 and 18.0. It gets one point for a drop of 2.0 when the measured drop is 40.2. [Fig. 1](https://arxiv.org/pdf/2612.44071v1#page=2) · [Fig. 13, first row](https://arxiv.org/pdf/2612.44071v1#page=37)

To see why the authors would reward that prediction, consider a model that always returns the same pressure map for the left hand. Volumetric intersection over union (V-IoU) takes the smaller of the measured and predicted readings at each cell, sums over cells and frames, and divides by the corresponding sum of the larger values. A recurring patch of pressure under the palm earns credit across many frames. The authors average the training maps separately for each hand and multiply by 1.55, a scale chosen on training data. Even this fixed prediction scores 0.277, against 0.289 for a model with joint positions and 0.423 for TouchAnything. On the pillow it would give the two frames identical scores. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=19) · [Table 10](https://arxiv.org/pdf/2612.44071v1#page=32)

The distinction also matters when a model predicts a response at many points on a hand. [Touch-AoE measures how well the timing and intensity of activity agree by hand region](/paper/p/2612.37032/). TouchOrPose gives up that spatial detail in its main test to ask whether the model can order two loads under similar hand geometry.

### Which frames qualify?

EgoTouch records everyday activity from the wearer’s viewpoint. For scoring, the authors take every tenth frame of the 30 fps video. A frame needs both a hand detection and a 3D pose from WiLoR, the estimator used for the released joints. They consider every pair from the same hand track in one episode. This keeps the hand, glove and scene the same. The object can change. [§3.1](https://arxiv.org/pdf/2612.44071v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17)

1. **Align the hands.** Move the origin to the wrist. Use the direction toward the middle finger base and the line across the index and little finger bases to set the axes. Divide all distances by the length from wrist to middle finger base. This removes global rotation, position and scale while preserving the bend of each finger.
2. **Check the largest movement.** Measure the distance between corresponding joints in the two aligned hands. Even the most displaced of the 21 joints must move less than 0.15 palm lengths. The pillow pair passes at 0.091. An average could hide the movement of a single finger.
3. **Check the load.** Each of 217 glove cells returns a value from zero to one. The palm accounts for 91 cells and the rest cover the fingers. The two sums must differ by at least 3. The pillow clears that threshold by a wide margin. The sum has no physical unit, so a drop of 40.2 cannot be read as a change in newtons. [Eqs. 1–2](https://arxiv.org/pdf/2612.44071v1#page=4) · [Fig. 7 and Eq. 3](https://arxiv.org/pdf/2612.44071v1#page=18)

For a model with a contact head, the evaluator multiplies predicted pressure by contact probability at each cell before summing. TouchAnything has no such head and its pressures enter directly. A prediction earns one point when the predicted and measured differences have the same sign. A tie earns half a point. The threshold of 3 applies only to the glove readings, so HOPE’s small predicted drop qualifies. TouchAnything also gets the point with 29.2 against 11.6. The pose baseline predicts 10.5 and 13.7, putting the harder press second and earning zero. [Eq. 4](https://arxiv.org/pdf/2612.44071v1#page=18)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="en" %}

The cooking example above goes the other way. The right hand returns to a similar shape 15.7 seconds later, with a maximum displacement of 0.079 palm lengths. The glove reading drops from 33.7 to 5.9. HOPE goes from 7.8 to 9.3 and TouchAnything from 9.7 to 12.9. Both miss the peak, as does the pose baseline. These are selected examples. Half the matched pairs in the full set are at least 70.7 seconds apart. [Fig. 14, middle row](https://arxiv.org/pdf/2612.44071v1#page=38) · [Table 7](https://arxiv.org/pdf/2612.44071v1#page=19)

### What survives when the images are removed?

The authors could process 1,844 of the 2,228 episodes listed in the official split. They used 1,422 for training, 172 for validation and 250 for testing. The shared pose baseline reads one frame of palm-relative joints. A small network turns the coordinates into a token. A query for each glove cell reads that token to predict contact and pressure. To test vision alone, the authors train a separate model with the same head design using frozen MoGe-2 features from a single image. [Table 1](https://arxiv.org/pdf/2612.44071v1#page=5) · [Appendix F](https://arxiv.org/pdf/2612.44071v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.44071v1#page=18)

HOPE reads ten frames at 3 Hz. It combines frozen DINOv3 features from a hand crop with a WiLoR mesh representing the hand surface and its global position and orientation. A fixed matrix averages predictions from 205 palm-side vertices into 217 glove cells. Fine-tuning starts from the released checkpoint and uses binary cross-entropy for contact and mean squared error for pressure. With image features set to zero throughout fine-tuning, HOPE can still follow the changing pose over the window. [Table 8 and Appendix G](https://arxiv.org/pdf/2612.44071v1#page=21)

TouchAnything reads eight full frames at 15 Hz. Its temporal layers mix frozen DINOv2 image tokens. The joints of both hands query the resulting features within each frame. Removing image information leaves the joints of the scored frame with no route to the other frames. The authors trained this model on one camera view for 12 epochs, fewer than the original paper’s 25. Both video models are scored at the same 3 Hz instants. [§3.3](https://arxiv.org/pdf/2612.44071v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17) · [Appendix F](https://arxiv.org/pdf/2612.44071v1#page=20)

## Findings

### How much does pose already explain?

The EgoTouch test is an offline comparison on human recordings. The authors find 99,374 pairs, pool left- and right-hand pairs within each episode and keep the 128 episodes with at least 30 pairs. They compute pair accuracy for each training seed, average the three seeds within each episode and give every eligible episode equal weight. A long recording of repeated presses therefore counts as much as a short one that qualifies. They resample episodes 4,000 times for 95% confidence intervals, taking differences within episodes for paired comparisons. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.44071v1#page=19)

The authors set a validity check in a pilot with 59 episodes. For a match to count as having removed the pose cue, the lower confidence bound for the pose baseline had to be at most 52%. Its accuracy was **55.2% with an interval of 53.9–56.5%**. Tightening the distance threshold to 0.10 brought it to 52.1%, but only 43 episodes remained. The authors kept the failure on record and treated every comparison as exploratory. [§3.5](https://arxiv.org/pdf/2612.44071v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.44071v1#page=16)

| EgoTouch, WiLoR matches | Pair accuracy | Gain over pose baseline | Gain over own retrained version without pixels |
| --- | ---: | ---: | ---: |
| Pose baseline | 55.2% | — | — |
| Single image, MoGe-2 | 61.6% | 6.4 points | — |
| HOPE | 70.1% | 14.9 points | 8.2 points |
| TouchAnything | 74.7% | 19.5 points | 16.8 points |

The last column is the paper’s **pixel gain**. HOPE without images still scores 62.0%. Reducing it to one pose costs another 4.2 points. TouchAnything without images starts at 57.9% and has already lost its temporal input. The gains measure what each architecture loses with its images. Their ratio would give a misleading measure of which model uses vision better. All gains in percentage points follow the paper’s reported differences, which can differ slightly from subtracting rounded scores. [Table 2](https://arxiv.org/pdf/2612.44071v1#page=7) · [Appendix J](https://arxiv.org/pdf/2612.44071v1#page=23)

{% assign findings = page.figures[2] %}
{% include paper-figure.html figure=findings lang="en" %}

### What changes when another instrument measures the fingers?

A slight bend hidden from WiLoR can still be visible to a video model. Checking a mesh from the same estimator could repeat the error. In 190 of the 250 test episodes, at least one frame also has joint positions from motion capture gloves. The authors reuse the video models’ stored predictions. They first keep the WiLoR matching rule. Across the resulting pairs, the **median of the largest joint displacements measured by motion capture is 0.40 palm lengths**, well beyond the 0.15 cutoff used on estimates. [§4.2](https://arxiv.org/pdf/2612.44071v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17)

For each test frame a lookup finds 50 training frames of the same hand by Euclidean distance across all the aligned joints. It returns their mean measured total. The search has 87,175 training frames with both pose sources. On the same 10,713 pairs, changing only the source of joints for the lookup raises accuracy from 55.0% to 72.6%. That puts the lookup 3.5 points ahead of HOPE. TouchAnything’s 1.5-point lead over the lookup has an interval from −1.5 to +4.7 points. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=19) · [Appendix U](https://arxiv.org/pdf/2612.44071v1#page=31)

| EgoTouch matching rule with motion capture available | Pairs | Eligible episodes | Captured pose lookup | HOPE | TouchAnything |
| --- | ---: | ---: | ---: | ---: | ---: |
| WiLoR below 0.15 | 10,713 | 77 | 72.6% | 69.1% | 74.1% |
| Motion capture below 0.15 | 22,883 | 73 | 60.5% | 65.6% | 67.1% |
| Both below 0.15 | 2,113 | 25 | 59.3% | 63.1% | 64.0% |
| Motion capture below 0.038 | 10,544 | 16 | 52.8% | 76.2% | 78.8% |

The second row uses motion capture to choose the pairs as well. This changes which moments and episodes qualify. On these pairs HOPE beats its own retrained version by 7.0 points, with a 95% interval of 4.0 to 10.0 points. Its lead over the captured pose lookup is 5.0 points, with an interval from −0.1 to +10.5 points. The first comparison shows how much images helped HOPE on this sample. The second leaves room for better pose information to explain the difference. TouchAnything gains 11.8 points from images and beats the lookup by 6.6 points, with an interval from +1.7 to +11.6 points for that lead. [Table 3](https://arxiv.org/pdf/2612.44071v1#page=8)

Requiring both pose sources to agree leaves 25 episodes. Both pixel gains remain positive with intervals above zero, while both leads over the lookup have intervals crossing zero. A separate cutoff of 0.038 keeps the same fraction of candidate pairs as the WiLoR rule. Both models beat the lookup there, but only 16 episodes qualify and HOPE’s pixel gain spans −1.4 to +16.1 points. Comparing across rows mixes changes in the matching rule with changes in the sample. [Appendix U](https://arxiv.org/pdf/2612.44071v1#page=31)

### Which visual cues help?

{% assign masks = page.figures[3] %}
{% include paper-figure.html figure=masks lang="en" %}

At test time, filling the hands and forearms with the frame’s mean color costs HOPE 7.2 points and TouchAnything 10.6 points. A surrounding ring of similar area costs only 0.9 and 3.2 points. Covering the rest of the scene hides roughly 90% of the frame and creates an unfamiliar input. The equal-area comparison gives stronger evidence about location. Repeating the scored image at every other position in its window costs 5.5 and 6.7 points. The neighboring images matter, though in HOPE this also disrupts the alignment with the moving hand mesh. [Fig. 5](https://arxiv.org/pdf/2612.44071v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.44071v1#page=22)

There is also a way to ask where the load went. For 48,372 pairs with similar estimated poses, each total at least 3 and the pressure center moving at least two glove cells, the evaluator takes the dot product of measured and predicted displacements. A positive value earns a point. Direction accuracy reaches 49.6% for pose alone, 63.2% for HOPE and 70.5% for TouchAnything. Even when the totals differ by less than 3, removing images costs 5.3 and 13.4 points. The authors did not repeat this direction test with motion capture. [§4.4](https://arxiv.org/pdf/2612.44071v1#page=9) · [Appendix R](https://arxiv.org/pdf/2612.44071v1#page=30)

### Does the result carry over to another glove?

On EgoTactile the authors test the single-image model against pose alone. They use 137 channels from the cleaned glove data and split the recordings by participant. On four held-out participants wearing gloves, with log-scaled pressure, the scores are 67.9% and 55.9%. The detector struggles with the black glove. Restricting evaluation to pairs with detected hands reduces the 12.0-point gain to 10.6 points. Neither HOPE nor TouchAnything was tested here. [Appendix P](https://arxiv.org/pdf/2612.44071v1#page=28) · [Sensitivity by subject](https://arxiv.org/pdf/2612.44071v1#page=29)

The authors describe a public scorer that takes totals at every tenth EgoTouch frame and returns pair accuracy and the gain over the pose baseline. Measuring pixel gain also requires training a version without images. The release described in the paper omits training code, masking code and the full predictions for the other models. [§5.2](https://arxiv.org/pdf/2612.44071v1#page=10)

## Further Analysis

Before using predicted pressure to teach a robot, I would report the fixed map score and measure pose independently on a subset to check how much a pose estimation error can inflate the apparent contribution of vision.

**Limitation (authors).** The captured joints have errors of their own, and a trained model might read more from them than the nearest-neighbor lookup does. [§6](https://arxiv.org/pdf/2612.44071v1#page=11)

**Proposed check.** Train a pose-only model on motion capture sequences with the same time window as each video model, then measure the paired accuracy gap on fresh episodes selected by the same capture rule.

### Related Papers

- [MT-HOI aligns video, glove readings and optical motion capture so people can mark when contact begins and ends.](/paper/p/2612.07365/)
- [4DTac compares predicted contact with a task-average map in simulation and tests whether a robot can use the prediction to insert a plug.](/paper/p/2612.36281/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손을 오므릴수록 세게 쥐는 경우가 많다. 같은 모양으로 쥔 채 힘만 바꾸는 순간을 놓쳐도 예측과 실측 pressure map이 꽤 잘 겹칠 수 있다.
- **기여.** TouchOrPose는 한 영상에서 손가락을 비슷하게 굽힌 두 순간을 고르고, 어느 쪽에서 장갑에 가해진 압력이 더 컸는지 묻는다.
- **Novelty.** 각 영상 모델을 영상 없이 다시 학습해 비교하고, 영상과 독립된 장비로 관절을 측정해 두 순간의 손 모양이 실제로 얼마나 비슷했는지 확인한다.
- **검증.** EgoTouch에서 motion capture로 손 모양을 맞추자 자세 검색의 정답률은 60.5%, HOPE는 65.6%, TouchAnything은 67.1%였다. 검색 대비 향상 폭의 95% 신뢰구간이 전부 양수인 모델은 TouchAnything뿐이었다.
- **한계.** 자세만 본 모델의 점수가 사전에 정한 우연 수준의 허용 범위를 넘었다. 저자들은 사람 손의 상대적인 압력을 비교한 이번 결과를 모두 사후 분석으로 분류했다. 로봇의 동작 성능은 평가하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 압력이 얼마나 줄었는지 거의 다 틀려도 정답인 이유

분홍색 베개 위에서 하늘색 선으로 표시한 왼손을 보자. A에서는 손바닥을 가로질러 짙은 막대가 솟아 있다. 3분의 1초 뒤인 B에서도 손가락은 베개 위에 펼쳐져 있는데 막대는 대부분 사라졌다. 장갑으로 측정한 압력의 합은 45.4에서 5.2로 줄었다. HOPE의 예측은 20.0과 18.0이다. 실측값이 40.2만큼 줄었는데 2.0만큼 줄었다고 예측해도 1점을 받는다. [Fig. 1](https://arxiv.org/pdf/2612.44071v1#page=2) · [Fig. 13 첫 번째 사례](https://arxiv.org/pdf/2612.44071v1#page=37)

이런 채점법을 쓴 이유는 왼손이 나올 때마다 같은 pressure map을 내보내는 모델을 생각하면 알 수 있다. Pressure map은 장갑의 각 위치에서 읽은 압력을 배열한 값이다. 두 map이 얼마나 겹치는지 보는 volumetric intersection over union(V-IoU)은 위치마다 실측값과 예측값 중 작은 쪽을 골라 모든 위치와 frame에 걸쳐 더한 뒤, 큰 쪽을 골라 더한 값으로 나눈다. 손바닥의 특정 부위에 자주 압력이 걸리면 늘 같은 곳에 압력을 표시해도 여러 frame에서 점수를 얻는다.

저자들은 학습 자료에서 왼손과 오른손의 평균 map을 따로 구하고, 같은 학습 자료에서 고른 배율 1.55를 곱했다. 이렇게 고정한 map도 V-IoU가 0.277이다. 관절 위치를 보는 모델은 0.289, TouchAnything은 0.423이었다. 그런데 고정한 map으로는 베개를 누른 두 순간에 똑같은 값을 내놓을 수밖에 없다. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=19) · [Table 10](https://arxiv.org/pdf/2612.44071v1#page=32)

손의 여러 지점에서 반응을 예측할 때도 어떤 변화를 보려는지에 따라 지표가 달라진다. [Touch-AoE는 손 부위별로 반응 시점과 강도가 실측과 얼마나 일치하는지 평가한다.](/paper/p/2612.37032/) TouchOrPose의 주된 검사는 위치 정보를 합쳐서, 손 모양이 비슷할 때도 두 순간의 압력 순서를 맞히는지 본다.

### 베개를 누르는 두 순간을 어떻게 골랐을까?

EgoTouch는 장갑을 낀 사람이 일상적인 일을 하는 모습을 1인칭 시점으로 기록한다. 저자들은 초당 30장인 영상에서 열 장마다 한 장씩 채점한다. 공개 자료에 영상 기반 자세 추정기 WiLoR가 구한 손의 3D 관절 좌표가 있고, 연구진의 손 검출기도 손을 찾은 frame만 후보가 된다. 한 번의 녹화인 episode 안에서 같은 손을 추적한 구간별로 가능한 모든 쌍을 만든다. 이러면 손과 장갑, 주변 환경은 같지만 만지는 물체는 바뀔 수 있다. [§3.1](https://arxiv.org/pdf/2612.44071v1#page=3) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17)

1. **손의 기준을 맞춘다.** 손목을 원점으로 옮기고, 손목에서 중지 뿌리를 향하는 방향과 검지에서 새끼손가락 뿌리로 이어지는 선을 이용해 좌표축을 잡는다. 모든 거리를 손목에서 중지 뿌리까지의 길이로 나눈다. 손 전체의 위치와 회전, 크기 차이를 지워 손가락이 어떻게 굽었는지 비교할 수 있다.
2. **가장 많이 움직인 관절을 찾는다.** 두 손을 정렬한 뒤 대응하는 관절끼리 거리를 구한다. 21개 중 가장 멀리 움직인 관절도 손바닥 길이의 0.15배 미만이어야 한다. 평균을 쓰면 손가락 하나만 움직였을 때 그 변화가 묻힐 수 있다. 베개 사례는 최대 거리가 0.091이라 통과한다.
3. **압력 차이를 확인한다.** 장갑의 센서 한 칸을 cell이라고 한다. 손바닥에 91개가 있고 손가락까지 합치면 총 217개다. 각 값은 0에서 1 사이다. 두 시점의 합계가 3 이상 차이 나야 한다. 베개 사례의 차이는 기준을 넉넉히 넘긴다. 이 합계에는 물리 단위가 없어 40.2라는 차이를 뉴턴으로 읽을 수는 없다. [Eqs. 1–2](https://arxiv.org/pdf/2612.44071v1#page=4) · [Fig. 7과 Eq. 3](https://arxiv.org/pdf/2612.44071v1#page=18)

접촉 확률을 내는 head가 있는 모델은 각 cell의 예측 압력에 해당 확률을 곱해 더한다. TouchAnything에는 이 head가 없어 압력을 그대로 더한다. 두 합계의 차이가 실측 차이와 부호가 같으면 1점, 예측값이 같으면 0.5점이다. 차이가 3 이상이어야 한다는 기준은 장갑으로 측정한 값에만 적용한다. 그래서 HOPE는 작은 감소를 예측하고도 맞혔다. TouchAnything도 29.2와 11.6으로 같은 1점을 받는다. 자세만 보는 baseline은 10.5와 13.7로 두 번째에 더 세게 눌렀다고 판단해 0점이다. [Eq. 4](https://arxiv.org/pdf/2612.44071v1#page=18)

{% assign protocol = page.figures[1] %}
{% include paper-figure.html figure=protocol lang="ko" %}

위 그림에서 요리하는 오른손은 반대 사례다. 15.7초 뒤에 비슷한 모양이 다시 나타나고, 관절이 움직인 최대 거리는 손바닥 길이의 0.079배다. 장갑 측정값은 33.7에서 5.9로 줄었지만 HOPE는 7.8에서 9.3으로, TouchAnything은 9.7에서 12.9로 오히려 늘었다고 예측했다. 자세만 본 모델까지 셋 다 압력이 치솟은 순간을 놓쳤다. 두 사례는 저자들이 골라 보여 준 예다. 실제로 조건을 통과한 전체 쌍에서 두 시점의 간격은 중앙값이 70.7초다. [Fig. 14 두 번째 사례](https://arxiv.org/pdf/2612.44071v1#page=38) · [Table 7](https://arxiv.org/pdf/2612.44071v1#page=19)

### 영상 입력을 빼면 어떤 정보가 남을까?

공식 분할 목록에 있는 2,228개 episode 중 연구진이 받아서 처리할 수 있었던 것은 1,844개였다. 학습에 1,422개, 검증에 172개, 시험에 250개를 썼다. 모든 모델과 비교할 공통 baseline은 한 시점의 손바닥 기준 관절 좌표만 본다. 작은 신경망이 좌표를 token 하나로 바꾸고, 장갑의 cell마다 하나씩 둔 query가 이를 읽어 접촉과 압력을 예측한다. 영상 한 장으로 어디까지 맞힐 수 있는지 알아보기 위해 똑같은 구조의 출력 head에 가중치를 고정한 MoGe-2의 영상 feature만 입력하는 모델도 학습했다. [Table 1](https://arxiv.org/pdf/2612.44071v1#page=5) · [Appendix F](https://arxiv.org/pdf/2612.44071v1#page=20) · [Fig. 7](https://arxiv.org/pdf/2612.44071v1#page=18)

HOPE는 3 Hz로 뽑은 영상 열 장을 본다. 손 주변을 잘라 가중치를 고정한 DINOv3로 추출한 feature에 WiLoR가 손 표면을 여러 삼각형으로 표현한 mesh와 손 전체의 위치 및 방향을 결합한다. 고정 행렬로 손바닥 쪽 mesh 정점 205개의 예측을 가중평균해 장갑의 217개 cell에 대응시킨다. 공개 checkpoint부터 fine-tuning하며 접촉에는 binary cross-entropy, 압력에는 mean squared error를 쓴다. Fine-tuning 내내 영상 feature를 0으로 놓아도 열 장에 걸친 자세 변화는 볼 수 있다. [Table 8과 Appendix G](https://arxiv.org/pdf/2612.44071v1#page=21)

TouchAnything은 15 Hz로 뽑은 여덟 장의 전체 영상을 본다. 시간축에서 섞는 것은 가중치를 고정한 DINOv2가 뽑은 영상 token이다. 양손 관절은 그 결과를 각 frame 안에서만 조회한다. 영상 정보를 없애면 채점하는 순간의 관절에서 다른 시점의 정보로 연결되는 경로가 사라진다. 연구진은 카메라 한 대의 영상으로 12 epoch를 학습했다. 원래 TouchAnything 논문은 25 epoch를 보고했다. 두 영상 모델을 채점하는 시점은 3 Hz로 같다. [§3.3](https://arxiv.org/pdf/2612.44071v1#page=5) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17) · [Appendix F](https://arxiv.org/pdf/2612.44071v1#page=20)

## 평가 결과

### 자세만 알아도 얼마나 맞힐까?

EgoTouch 평가는 사람이 수행한 동작의 녹화본을 쓰는 오프라인 비교다. 조건을 통과한 쌍은 99,374개다. 한 episode 안에서 양손의 쌍을 모아 30쌍 이상인 episode 128개를 평균에 넣었다. 각 학습 seed에서 두 시점의 순서를 맞힌 비율인 pair accuracy를 구하고, episode별로 세 seed의 결과를 평균한다. 최종 평균에서는 한 동작을 여러 번 반복한 긴 녹화와 기준을 간신히 넘긴 짧은 녹화의 비중이 같다. 95% 신뢰구간은 episode를 복원추출하는 bootstrap을 4,000번 반복해 구한다. 두 모델의 차이를 짝지어 비교할 때는 같은 episode 안에서 먼저 점수를 뺀다. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=18) · [Table 6](https://arxiv.org/pdf/2612.44071v1#page=19)

저자들은 59개 episode로 예비 실험을 하며 손 모양의 영향이 충분히 사라졌다고 인정할 기준을 정했다. 자세만 보는 baseline의 신뢰구간 하한이 52% 이하여야 했다. 실제로는 **정답률이 55.2%이고 신뢰구간은 53.9~56.5%**였다. 관절 거리 기준을 0.10으로 좁히면 정답률은 52.1%로 내려갔지만 43개 episode만 남았다. 저자들은 기준을 충족하지 못했다는 판정을 유지하고 이후 비교를 모두 탐색적 분석으로 다뤘다. [§3.5](https://arxiv.org/pdf/2612.44071v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.44071v1#page=16)

| EgoTouch에서 WiLoR로 손 모양을 맞춘 조건 | Pair accuracy | 공통 자세 baseline 대비 | 영상 없이 재학습한 같은 모델 대비 |
| --- | ---: | ---: | ---: |
| 공통 자세 baseline | 55.2% | — | — |
| MoGe-2 영상 한 장 | 61.6% | 6.4%p | — |
| HOPE | 70.1% | 14.9%p | 8.2%p |
| TouchAnything | 74.7% | 19.5%p | 16.8%p |

논문은 마지막 열처럼 각 모델이 영상을 추가해 얻은 향상 폭을 **pixel gain**이라고 부른다. HOPE는 영상을 빼도 62.0%를 맞힌다. 여기서 한 시점의 자세만 남기면 4.2%p가 더 떨어진다. 영상을 뺀 TouchAnything의 정답률은 57.9%인데 이미 시간 정보까지 잃은 상태다. 두 모델에서 빼는 정보의 범위가 달라서 pixel gain의 비율로 어느 쪽이 영상을 몇 배 더 잘 활용하는지 판단하기는 어렵다. 향상 폭은 논문에 보고된 차이를 그대로 옮겼다. 반올림한 점수를 서로 뺀 값과는 조금 다를 수 있다. [Table 2](https://arxiv.org/pdf/2612.44071v1#page=7) · [Appendix J](https://arxiv.org/pdf/2612.44071v1#page=23)

{% assign findings = page.figures[2] %}
{% include paper-figure.html figure=findings lang="ko" %}

### 장갑으로 관절을 다시 측정하면 무엇이 달라질까?

WiLoR가 놓친 손가락의 미세한 굽힘을 영상 모델은 볼 수 있다. 같은 추정기가 내놓은 mesh로 한 번 더 확인해도 두 결과에 같은 오류가 남을 수 있다. 시험용 episode 250개 중 190개에는 motion capture 장갑으로 관절 위치를 측정한 frame이 하나 이상 있다. 저자들은 모델의 예측을 저장해 두고 먼저 WiLoR로 쌍을 고르는 기준을 유지했다. 장갑의 관절 좌표로 각 쌍에서 가장 많이 움직인 관절의 이동 거리를 다시 구하면 **중앙값이 손바닥 길이의 0.40배**다. 추정한 관절에 적용한 상한 0.15를 훌쩍 넘는다. [§4.2](https://arxiv.org/pdf/2612.44071v1#page=7) · [Appendix D](https://arxiv.org/pdf/2612.44071v1#page=17)

이제 영상 없이 자세만 검색해 압력을 예측해 보자. 시험 frame이 왼손이면 학습 자료의 왼손끼리, 오른손이면 오른손끼리 비교한다. 정렬한 관절 좌표 전체의 유클리드 거리가 가까운 순서대로 50개를 고른다. 그때 측정한 압력 합계 50개의 평균이 예측값이다. 검색 후보는 두 방식의 관절 좌표가 모두 있는 학습 frame 87,175개다. 같은 10,713쌍에서 검색에 쓰는 관절만 영상 추정값에서 장갑 측정값으로 바꾸자 정답률이 55.0%에서 72.6%로 올랐다. HOPE보다 3.5%p 높다. TouchAnything은 이 검색보다 1.5%p 앞서지만 차이의 신뢰구간은 −1.5~+4.7%p다. [Appendix E](https://arxiv.org/pdf/2612.44071v1#page=19) · [Appendix U](https://arxiv.org/pdf/2612.44071v1#page=31)

| EgoTouch에서 장갑 관절값이 있을 때 쌍을 고른 조건 | 쌍 수 | 평균에 넣은 episode | 장갑 관절로 검색 | HOPE | TouchAnything |
| --- | ---: | ---: | ---: | ---: | ---: |
| WiLoR 거리 0.15 미만 | 10,713 | 77 | 72.6% | 69.1% | 74.1% |
| Motion capture 거리 0.15 미만 | 22,883 | 73 | 60.5% | 65.6% | 67.1% |
| 두 거리 모두 0.15 미만 | 2,113 | 25 | 59.3% | 63.1% | 64.0% |
| Motion capture 거리 0.038 미만 | 10,544 | 16 | 52.8% | 76.2% | 78.8% |

두 번째 행은 비교할 쌍을 고를 때도 motion capture를 쓴다. 어떤 순간과 episode가 평가에 들어오는지부터 달라진다. 이 조건에서 HOPE는 영상을 빼고 다시 학습한 자기 모델보다 7.0%p 앞섰고 95% 신뢰구간은 4.0~10.0%p였다. 장갑으로 측정한 자세를 검색한 결과와 비교하면 HOPE는 5.0%p 앞섰고 신뢰구간은 −0.1~+10.5%p였다. 첫 비교에서는 이 표본에서 영상이 HOPE에 도움이 됐음을 확인할 수 있다. 두 번째 비교에서는 더 정확한 자세 정보만으로도 그 차이를 설명할 여지가 남는다. TouchAnything은 영상을 추가하면서 11.8%p를 얻었고 검색보다도 6.6%p 앞섰다. 검색 대비 차이의 신뢰구간은 +1.7~+11.6%p다. [Table 3](https://arxiv.org/pdf/2612.44071v1#page=8)

두 방법에서 모두 비슷한 손 모양으로 판정한 쌍을 모으면 25개 episode가 남는다. 두 모델 모두 pixel gain의 신뢰구간은 0보다 높지만 검색 대비 차이의 신뢰구간은 0을 포함한다. 별도로 motion capture의 거리 기준을 0.038로 좁히면 전체 후보 중 WiLoR 기준을 통과한 것과 같은 비율의 쌍이 남는다. 여기서는 두 모델 모두 검색을 앞서지만 평가에 들어간 episode가 16개에 그치고 HOPE의 pixel gain 신뢰구간은 −1.4~+16.1%p다. 행 간에는 손 모양을 맞추는 방식과 표본이 함께 바뀐다. [Appendix U](https://arxiv.org/pdf/2612.44071v1#page=31)

### 영상의 어느 부분이 도움이 될까?

{% assign masks = page.figures[3] %}
{% include paper-figure.html figure=masks lang="ko" %}

시험할 때 손과 팔뚝을 화면의 평균색으로 덮으면 HOPE는 7.2%p, TouchAnything은 10.6%p 떨어진다. 둘레에 비슷한 면적의 고리를 그려 가리면 각각 0.9%p와 3.2%p만 떨어진다. 손과 팔뚝을 뺀 나머지를 전부 덮으면 화면의 약 90%가 가려져 학습 때와 너무 다른 입력이 된다. 어느 위치가 중요한지 보려면 면적을 맞춘 비교가 더 유용하다. 한편 채점 시점의 영상을 같은 구간의 다른 시점에도 복사하면 각각 5.5%p와 6.7%p 떨어진다. 주변 영상도 도움이 되지만 HOPE에서는 이 조작으로 움직이는 손 mesh와 영상의 대응도 깨진다. [Fig. 5](https://arxiv.org/pdf/2612.44071v1#page=8) · [Appendix H](https://arxiv.org/pdf/2612.44071v1#page=22)

압력이 어디로 옮겨 갔는지도 따로 검사했다. 추정한 손 모양이 비슷하면서 두 합계가 각각 3 이상이고 압력 중심이 장갑의 두 칸 이상 이동한 48,372쌍을 골랐다. 실측과 예측에서 각각 구한 이동 벡터의 내적이 양수이면 1점이다. 방향을 맞힌 비율은 자세만 볼 때 49.6%, HOPE 63.2%, TouchAnything 70.5%였다. 두 합계의 차이가 3 미만인 쌍에서도 영상을 빼면 각각 5.3%p와 13.4%p 떨어졌다. 저자들은 이 방향 검사를 motion capture 조건에서 반복하지 않았다. [§4.4](https://arxiv.org/pdf/2612.44071v1#page=9) · [Appendix R](https://arxiv.org/pdf/2612.44071v1#page=30)

### 다른 장갑으로 측정해도 같은 결과가 나올까?

다른 장갑을 쓴 EgoTactile에서는 영상 한 장을 쓰는 모델과 자세만 보는 모델을 비교했다. 정제한 장갑 자료의 137개 채널을 쓰고 참가자를 기준으로 자료를 나눴다. 시험에 남겨 둔 장갑 착용자 네 명에게서 압력을 로그 척도로 바꿔 평가하자 각각 67.9%와 55.9%가 나왔다. 검은 장갑을 낀 손을 검출하지 못하는 경우가 많아 손 검출에 성공한 쌍에 한정해 다시 비교하면 12.0%p의 차이가 10.6%p로 줄었다. HOPE와 TouchAnything은 이 자료에서 시험하지 않았다. [Appendix P](https://arxiv.org/pdf/2612.44071v1#page=28) · [참가자별 결과](https://arxiv.org/pdf/2612.44071v1#page=29)

논문이 소개하는 공개 채점 도구에는 EgoTouch 영상 열 장마다 한 번씩 압력 합계 예측을 넣으면 된다. 그러면 pair accuracy와 자세 baseline 대비 향상 폭이 나온다. Pixel gain까지 구하려면 영상을 뺀 모델을 추가로 학습해야 한다. 저자들이 논문에 명시한 공개 범위에는 학습 코드와 화면을 가리는 실험 코드, 다른 모델들의 전체 예측값이 빠져 있다. [§5.2](https://arxiv.org/pdf/2612.44071v1#page=10)

## 추가 분석

예측한 압력으로 로봇을 학습시키기 전에 필자라면 고정한 map의 점수를 함께 보고하고, 일부 표본에서는 손 모양을 독립적으로 측정해 영상 추정기의 오차를 힘의 단서로 오인할 여지를 줄이겠다.

**한계(저자).** 장갑으로 측정한 관절에도 오차가 있으며, 이 좌표로 학습한 모델이라면 가까운 자세를 검색할 때보다 많은 정보를 얻을 수도 있다. [§6](https://arxiv.org/pdf/2612.44071v1#page=11)

**확인 제안.** 각 영상 모델과 같은 길이의 motion capture 시퀀스로 자세만 보는 모델을 학습하고, 새로운 episode에서 똑같은 장갑 관절 기준으로 쌍을 고른 뒤 두 모델의 정답률 차이를 episode별로 대조해 보자.

### 관련 논문

- [MT-HOI에서 사람이 영상과 장갑 압력, 광학 motion capture를 함께 보고 접촉 시작과 끝을 표시하는 방법](/paper/p/2612.07365/)
- [4DTac이 시뮬레이션에서 예측한 접촉을 과제별 평균 map과 비교하고 로봇의 플러그 삽입에 활용한 실험](/paper/p/2612.36281/)
