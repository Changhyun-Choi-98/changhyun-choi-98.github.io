---
layout: paper-brief
nav_exclude: true
section: paper
title: "MT-HOI: An Egocentric Motion-Tactile Benchmark for Hand-Object Interaction"
description: "MT-HOI aligns about 100 hours of first-person video and motion capture with 783 pressure sensors per glove to label when each hand makes and breaks contact with objects."
paper_id: arxiv:2612.07365
permalink: /paper/p/2612.07365/
comment_id: paper-2612.07365
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-04
language: en
comments: true
authors:
  - Weijin Lv
  - Chaozheng Guo
  - Guodong Wang
  - Yuqi Jiang
  - Yunlong Zhang
  - Siyou Tang
  - Xichen Zhang
  - Huilin Li
  - Zhe Xin
  - Jiacheng Liu
  - Shilong Jin
  - Xiangyi Zheng
  - You Sun
  - Mengxin Pei
  - Li Zeng
  - Jialun Zhang
  - Xinmin Liu
  - Junjie Liu
  - Yinian Mao
affiliations:
  - Meituan
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.07365v1
aliases: [MT-HOI]
resource_links:
  - label: Project
    url: https://gdwang08.github.io/mt-hoi/
summary: "MT-HOI is a human-hand dataset of about 100 hours that puts egocentric video, a pressure glove on each hand (783 taxels per hand) and optical mocap on one timeline, with contact intervals marked by annotators who see all three streams. The report gives no baseline or label-quality numbers, and the data could not be downloaded on 2026-12-07."
summary_ko: "MT-HOI는 egocentric video, 양손 pressure glove(손당 783 taxel), optical mocap을 한 timeline에 맞춘 약 100시간 분량의 사람 손 dataset이다. 세 stream을 함께 본 annotator가 contact interval을 표시했다. Baseline과 label 품질 수치는 없고, 2026-12-07 기준으로 data를 내려받을 수 없었다."
paper_format: dataset
paper_tags: [domain.computer-vision, domain.robotics, topic.tactile-sensing, topic.contact-rich-manipulation, topic.3d-perception, contribution.dataset]
featured_tags: [contribution.dataset, annotation.contact-label, signal.pressure-map, collectionmethod.motion-capture, cameraview.egocentric]
conditions:
  - label: "MT-HOI capture · human hands in a mocap studio · head cameras, a pressure glove per hand, optical mocap"
    source: "Section 3.1.1, Table 1 and Fig. 2"
    tags: [resourcerole.introduced, datasource.real-world-data, datasource.human-demonstrations, datasource.human-video, collectionmethod.motion-capture, embodiment.wearable, alignment.time-synchronized, annotation.object-pose, dataunit.episode]
    sensors:
      - [modality.touch, signal.pressure-map, site.fingertip, site.finger-link, site.palm, granularity.per-taxel, granularity.whole-hand, origin.measured, stage.data-collection]
      - [modality.rgb, cameraview.egocentric, cameraview.head-camera, cameraview.multi-view, stage.data-collection]
  - label: "Coverage · about 100 hours, 1,800 episodes, 454 tasks, 219 objects · human grasping, placing, inserting and tool use"
    source: "Sections 3.2.1–3.2.2 and Fig. 6"
    tags: [datasource.real-world-data, datasource.human-demonstrations, dataquality.coverage, dataunit.episode]
  - label: "Human annotation · contact intervals per hand–object pair, frame-level binary labels, separate failure events · task-level split"
    source: "Section 3.2.2, Table 2 and Fig. 9"
    tags: [collectionmethod.human-annotation, annotation.contact-label, annotation.success-label, dataunit.contact-event, dataunit.frame, split.task-split]
  - label: "Glove-aware MANO fit to 21 mocap markers per hand · mocap-based hand reference · qualitative overlays only"
    source: "Section 3.1.1, Appendix C and Figs. 4–5"
    tags: [methodrole.proposed-method, collectionmethod.motion-capture, object.occlusion, protocol.qualitative-demo]
figures:
  - image: /paper/p/2612.07365/images/mt-hoi-acquisition-system.png
    alt:
      en: "Acquisition system: a mocap cage with 28 cameras, a participant in a marker suit, a head-mounted rig with four cameras, two tactile gloves, and the three output streams."
      ko: "수집 시스템. Camera 28대의 mocap cage, marker suit를 입은 participant, camera 4대를 단 head-mounted rig, tactile glove 두 개, 그리고 출력 stream 세 가지."
    caption:
      en: "Follow the arrows from the three devices to the participant, then to the outputs on the right: hand keypoints and object pose from mocap, per-taxel pressure from the gloves, and egocentric video. The numbers under each device are the capture specifications."
      ko: "세 장비에서 participant로, 다시 오른쪽 출력으로 이어지는 화살표를 따라가면 된다. Mocap은 hand keypoint와 object pose를, glove는 taxel별 pressure를, head camera는 egocentric video를 낸다. 각 장비 아래 숫자는 수집 사양이다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.07365v1#page=4
  - image: /paper/p/2612.07365/images/mt-hoi-episode-examples.png
    alt:
      en: "Four example episodes, each with a fisheye egocentric frame and a zoom, left- and right-hand pressure maps, mocap hand meshes with the object mesh, and contact timelines for the left and right hand."
      ko: "Episode 예시 네 개. 각각 fisheye egocentric frame과 확대 화면, 왼손·오른손 pressure map, object mesh와 함께 그린 mocap hand mesh, 왼손·오른손 contact timeline으로 구성된다."
    caption:
      en: "Read one column from top to bottom: the egocentric frame, the two pressure maps (color scale 0–30 N/cm²), the mocap-based hand meshes with the scanned object, then the human-annotated contact intervals for the left (L) and right (R) hand. The dashed line marks the instant shown above it."
      ko: "한 열을 위에서 아래로 읽는다. Egocentric frame, 양손 pressure map(color scale 0–30 N/cm²), scan한 object와 함께 그린 mocap-based hand mesh, 그리고 사람이 annotation한 왼손(L)·오른손(R) contact interval 순서다. 점선은 위에 보인 시점을 가리킨다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.07365v1#page=5
  - image: /paper/p/2612.07365/images/mt-hoi-dataset-stats.png
    alt:
      en: "Dataset statistics: headline counts, a pie chart of action families, object groups, a histogram of the share of contact frames per episode, and the taxel layout of one glove."
      ko: "Dataset 통계. 주요 수치, action family pie chart, object 분류, episode별 contact frame 비율 histogram, glove 한 짝의 taxel 배치."
    caption:
      en: "Panel (a) gives each action family's share of action time, and the families overlap. Panel (c) is a histogram over episodes of the percentage of frames with object contact, with the median at 82%. Panel (d) lists the taxels in each glove region, which add up to 783 per hand."
      ko: "(a)는 action family별 action time 비율이고 family끼리 겹칠 수 있다. (c)는 episode별로 object contact가 있는 frame의 비율을 그린 histogram이며 median은 82%다. (d)는 glove region별 taxel 수로, 합하면 손당 783개다."
    locator: Fig. 6
    source: https://arxiv.org/pdf/2612.07365v1#page=7
---

## At a Glance

- **Problem.** A contact label taken straight from a tactile glove inherits the glove's limits. Contact outside the sensing regions or under a light load gives a weak reading or none, and noise and baseline drift add errors. Video loses the contact region under occlusion, and motion capture shows that two surfaces are close, which is not the same as touching.
- **Contribution.** MT-HOI records people handling everyday objects with head-mounted cameras, a pressure glove on each hand and optical motion capture (mocap), all on one timeline. It holds about 100 hours, 43 million frames, 1,800 episodes, 454 tasks and 219 objects. Every episode has human-annotated contact intervals for each hand–object pair.
- **Novelty.** Annotators decide contact from the three streams together instead of deriving it from one sensor's readings. Failure events get their own intervals, separate from contact. A hand model is fitted to the glove-mounted markers with a per-marker offset from the skin.
- **Evidence.** The paper gives dataset statistics, a property table against 14 other datasets and qualitative examples. It reports no baseline, metric, annotator agreement, synchronization error or fitting error.
- **Limitation.** The data show human hands in a mocap studio. No robot, policy or simulator is involved, and the gloves output normal pressure only. On 2026-12-07 the Dataset and Code buttons on the project page were placeholders.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Collection and Coverage

MT-HOI is a technical report on a dataset of human hand–object interaction (HOI). Its unit is the *episode*: one recording of a participant doing an everyday task, with three sensor streams and human labels. The steps below follow the paper's own example, an episode titled "Lift the watering can", from capture to the labels a user would load. [Section 3](https://arxiv.org/pdf/2612.07365v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.07365v1#page=5)

**Streams in one episode.** A *taxel* is one pressure-sensing cell of a glove. Mocap uses infrared cameras to track reflective markers and returns their 3D positions.

| Stream | Device and output | Rate |
| --- | --- | --- |
| Egocentric video | Cap with four fisheye cameras: a front stereo pair and a side pair. Front pair 1600 × 1296. | 30 Hz |
| Touch | One glove per hand. 783 taxels per hand in 15 regions on the fingers and palm, 1.5 mm pitch. Normal pressure 0.2–30 N/cm², resolution 0.05 N/cm². | 100 Hz (nominal) |
| Hand motion | OptiTrack mocap. 23 markers per glove, 21 reconstructed joints per hand. | 120 Hz |
| Upper body | 32 suit markers, 13 joints. | 120 Hz |
| Objects | 6-DoF rigid-body pose of each registered object, plus a pre-scanned textured mesh. | 120 Hz |

Fig. 2 adds a few numbers: 28 mocap cameras, and for the head cameras a rectified 140° field of view and a 60 mm baseline. It lists 24 upper-body markers where the text and Table 1 say 32. The glove's 15 regions are two on the thumb, three on each of the index, middle and ring fingers, two on the little finger and two on the palm. Their taxel counts add up to 783, and 89 of the 872 grid cells hold no taxel. The glove reports pressure normal to its surface. Shear force, torque, the glove's maker and its sensing principle are not specified in the paper. [Table 1](https://arxiv.org/pdf/2612.07365v1#page=6) · [Fig. 2](https://arxiv.org/pdf/2612.07365v1#page=4) · [Fig. 6d](https://arxiv.org/pdf/2612.07365v1#page=7)

The pipeline has six steps. The table gives what each one takes and produces, and the numbered list explains them.

| Step | Takes | Produces |
| --- | --- | --- |
| 1. Prepare | Objects, cap and cameras | Textured meshes, rigid-body marker layouts, camera-to-cap transform |
| 2. Record | A participant doing one task | Raw video (30 Hz), pressure (100 Hz) and markers (120 Hz), each on its own clock |
| 3. Align | Raw streams, synchronization events, clock offsets | Timestamps on one UNIX time base and a shared valid window |
| 4. Reconstruct | 21 glove markers per hand | MANO pose, mesh and 21 joints per frame, with quality flags |
| 5. Annotate | Aligned video, pressure maps and mocap geometry | Contact intervals per hand–object pair, frame-level binary labels, failure intervals |
| 6. Curate and split | Annotated recordings | Episodes with all three streams valid, in task-level training, validation and test splits |

1. **Prepare objects and frames.** Each object is 3D-scanned into a textured mesh before collection. Before a recording, the objects to be tracked are registered as rigid bodies with fixed, asymmetric, non-coplanar marker layouts, so mocap can tell them apart and return a 6-DoF pose. Each scanned mesh is aligned to its marker layout, which lets a tracked pose place the object surface in the mocap world frame. Markers on the cap make it a tracked rigid body as well. With a calibrated camera-to-cap transform, this gives the camera pose in the mocap frame, so hand and object geometry can be projected into the egocentric images. An ArUco-based check compares image observations with these projections. Its error is not reported. [Section 3.1.1](https://arxiv.org/pdf/2612.07365v1#page=3) · [Object tracking](https://arxiv.org/pdf/2612.07365v1#page=5)
2. **Record.** The participant wears the cap, both gloves and a marker suit inside the mocap studio and performs the task, here lifting a watering can. Recording starts in the order gloves, head cameras, mocap and stops in reverse, so that the glove and video streams cover the whole mocap window. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6)
3. **Put the streams on one clock.** The three devices have independent clocks and different rates. All sample timestamps are mapped to a common UNIX time base. For video and mocap, a hardware synchronization event fires at each mocap camera exposure. The head-camera system logs each event's time on its own clock together with the mocap frame index, and the paired times give the clock mapping. For touch, the clock offset between the gloves and the head-camera system is estimated and corrected periodically over Bluetooth Low Energy, and a separate 10 Hz hardware signal is used to verify the result. The metadata store the start and end of each stream and their intersection. Annotation, and any evaluation that uses all three streams, is restricted to that shared window. The residual timing error of either link is not reported. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6)
4. **Reconstruct the hands under the gloves.** The markers sit on the outside of the glove, so they are displaced from the skin, and the direction of that displacement changes as the fingers bend. The authors fit MANO, a parametric hand mesh model, to 21 of the 23 markers. Each marker is attached to one mesh face at fixed barycentric coordinates and stands off along the face normal by a bounded offset: 15–20 mm for the marker on the dorsal electronics module, 8–15 mm for three larger markers at the base of the thumb, index and little fingers, and 0–5 mm for the other 17. These bounds are engineering priors, not measured glove thickness. Hand shape is fixed to the MANO mean shape. For each frame the fit optimizes 25 joint angles (15 bend, 5 splay, 5 twist) plus the root translation and rotation. The loss is a Huber loss on marker distance at a 3 mm scale plus a joint-range penalty, with anchor, offset, velocity and acceleration terms weighted by 10⁻³. Stage 1 calibrates the marker layout once per session. Each session segment is divided at 60% and 80% of its duration into calibration, validation (for early stopping) and held-out test portions. Stage 2 freezes the layout and fits each 120 Hz episode in 0.5 s windows with a 0.4 s stride. The output per frame is a hand pose, a mesh and 21 joints, which can be projected into the egocentric images. A frame receives a quality flag when, for example, its RMS marker residual exceeds 5 mm or one visible marker exceeds 10 mm. The authors call the result a mocap-based reference, not anatomical ground truth. [Appendix C](https://arxiv.org/pdf/2612.07365v1#page=10)
5. **Annotate contact and failure.** Human annotators view the synchronized video, pressure maps and mocap geometry. For each relevant hand and object they mark a *contact interval* from first contact to separation. Each interval carries the hand side, the object name, an interaction type such as grasping or pressing, and the manipulation outcome where applicable. A binary contact label per frame is then derived from the intervals, separately for each hand–object pair. In the watering-can episode this yields one row of intervals for the left hand and one for the right, and the two rows break at different times. The paper states no numeric rule for contact, such as a pressure threshold or a distance. The decision is the annotator's judgment over the combined evidence. The number of annotators, the annotation tool, written guidelines and any cross-checking are not specified. Some episodes also contain "simulated" failures, for example an object slipping after it is grasped. A failure event is a separate interval that marks an unintended outcome. It need not coincide with a contact interval, because a hand can stay in contact while the manipulation fails. [Section 3.2.2](https://arxiv.org/pdf/2612.07365v1#page=8) · [Appendix D.1](https://arxiv.org/pdf/2612.07365v1#page=12)
6. **Curate, store and split.** An episode is kept only if it has a shared window in which all three streams are valid. Object pose can still be missing in some frames when markers are occluded, and the paper warns that such gaps are not the same as non-contact. The raw data keep each stream's own time range, touch is organized by hand side and sensing region, and object meshes and marker layouts share one rigid-body frame. File formats, directory layout and license are not specified. Repeated recordings of the same task go to the same training, validation or test split to limit leakage. Split sizes are not specified, and no split by unseen object or participant is described. [Section 3.2.2](https://arxiv.org/pdf/2612.07365v1#page=8)

{% assign episode_figure = page.figures[1] %}
{% include paper-figure.html figure=episode_figure lang="en" %}

**Coverage.** Tasks are built around four settings (kitchen, living room, study and toy area) and combine grasping, placing, opening, inserting and tool use, with one or both hands. By share of action time, with overlapping categories, the action families are Place 46%, Insert 15%, Open/close 9%, Transfer 7%, Tool & force 7%, Stack 6%, Press 6% and other 5%. The 219 objects fall into six groups: blocks, containers, devices, food, stationery and play items. The number of participants is not specified. The paper also does not say which stream the 43 million frames count. One hundred hours at mocap's 120 Hz is 43.2 million, and Fig. 1 labels the duration "100 h of MoCap", so the count matches mocap frames (my arithmetic). [Section 3.2.1](https://arxiv.org/pdf/2612.07365v1#page=7) · [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7)

## Validation

**Nothing is trained or evaluated on MT-HOI in this paper.** The support for its claims is descriptive: counts, a property comparison and selected examples. Appendix B says the examples "are illustrative and do not constitute a quantitative assessment of the dataset or any detector." [Appendix B](https://arxiv.org/pdf/2612.07365v1#page=10)

| Claim | What the paper shows | Not reported |
| --- | --- | --- |
| Scale and coverage | Counts, action-family shares and object groups. The median episode has object contact in 82% of its frames. [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7) | Number of participants. Which episodes the contact histogram covers. |
| Human labels are more reliable than single-sensor labels | Annotators see three streams. Example timelines. [Fig. 3](https://arxiv.org/pdf/2612.07365v1#page=5) | Annotator agreement. Boundary timing error. A comparison with labels derived from glove pressure alone. |
| Time alignment between streams | The procedure and an independent 10 Hz check. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6) | Residual timing error. |
| Hand reference under occlusion | Overlays for two occluded examples. Quality-flag thresholds. [Fig. 5](https://arxiv.org/pdf/2612.07365v1#page=6) | Marker residuals, the share of flagged frames, and the result on the held-out 20%. |
| Failure events | Six examples with intervals of 0.20–0.73 s. [Fig. 9](https://arxiv.org/pdf/2612.07365v1#page=15) | Number of failure episodes, failure types, and how the failures were staged. |

Three details affect how to read this table. The bars of the contact histogram in Fig. 6c add up to fewer than 200 episodes when read off the plot, so the 82% median may describe a subset of the 1,800 episodes (my reading, since the paper does not say). All six failure examples are tagged "slip" in Fig. 9, while the text also names failed grasps and objects that turn as they are lifted. The paper does not define "simulated". Fig. 9 shows real egocentric recordings, and the conclusion lists "more naturally occurring failures" as future data, so these read as failures staged by the participant (my reading).

Table 2 compares dataset properties as compiled by the authors. Among the seven datasets with touch, MT-HOI is the only one whose frame-level contact label is listed as coming from humans alone, and it is the only one of all 15 rows with failure-event annotations. In hours it is smaller than TouchScale and ACE-Data-0. [Table 2](https://arxiv.org/pdf/2612.07365v1#page=7)

| Dataset | Hours | Glove taxels | Frame-label source | Failure events |
| --- | --- | --- | --- | --- |
| EgoPressure | 5 | – (no glove) | tactile | No |
| OpenTouch | 5.1 | 169 | GPT+human | No |
| EgoTactile | 5.8 | 162 | tactile | No |
| TouchAnything | 20 | 256 | tactile | No |
| ACE-Data-0 | 150 | – (no glove) | mocap + tactile | No |
| TouchScale | 500 | 880 | tactile | No |
| **MT-HOI** | 100 | 783 per hand | human | Yes |

**What the data could evaluate.** The paper and its project page name four uses.

- **Contact detection.** Compare a detector's per-frame contact state for a hand–object pair, computed from a single modality, with the human label.
- **Pressure prediction.** Predict the per-taxel pressure of both hands from egocentric video and compare it with the glove reading.
- **Hand-pose estimation.** Compare an estimated hand pose with the mocap-based reference, including frames where the object hides the hand.
- **Failure analysis.** Study contact and touch around the annotated failure intervals.

None of the four has a defined input and output format, metric, baseline or reported number. The conclusion leaves evaluation "under consistent task-level splits" to future work. [Conclusion](https://arxiv.org/pdf/2612.07365v1#page=8) · [Project page](https://gdwang08.github.io/mt-hoi/)

**Release status.** The project page opened on 2026-12-07, but its arXiv, PDF, Dataset and Code buttons pointed to `#`. The [repository](https://github.com/gdwang08/mt-hoi) behind the page held only the page itself and four images. The abstract says data collection is ongoing. The conclusion mentions "the released dataset", yet neither the paper nor the page gives a download link or a license.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

MT-HOI targets a circular evaluation, in which a contact detector is scored against labels derived from the same glove. The reusable parts are the label design and the bookkeeping: onset-to-separation intervals per hand–object pair, failure intervals kept apart from contact, per-stream valid windows stored with their intersection, a synchronization check that is independent of the correction path, and task-level splits.

**Limitation.** The authors state that contact-boundary analyses must allow for the sampling interval, residual synchronization error and annotation uncertainty, but none of the three is reported, so the error bar on a contact onset is unknown (my reading). With contact in a median 82% of frames, a frame-level score would also be dominated by the positive class, so onset and release timing would separate detectors better (my reading). [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7)

**Proposed check.** Have two annotators label the same episodes and report the differences in their onset and release times, next to labels made by thresholding glove pressure alone. That gives the uncertainty of the reference and the size of the error the dataset is meant to remove.

### Related Papers

- [What TouchScale learns from human hand pressure and video](/paper/p/2610.10288/)
- [How TouchHub transfers glove signals to robot fingertips](/paper/p/2612.07347/)
- [How DexFIT transfers motion and pressure from a glove](/paper/p/2612.10136/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Tactile glove의 pressure 값에서 바로 뽑은 contact label은 glove의 한계를 그대로 물려받는다. Sensing region 밖에서 닿거나 가볍게 닿으면 신호가 약하거나 아예 없고, noise와 baseline drift도 섞인다. Video는 occlusion이 생기면 닿는 부위를 놓치고, motion capture는 두 표면이 가깝다는 것만 보여 줄 뿐 실제로 닿았는지는 알려 주지 않는다.
- **기여.** MT-HOI는 사람이 일상 물체를 다루는 장면을 head-mounted camera, 양손 pressure glove, optical motion capture(mocap)로 한 timeline에 맞춰 기록한다. 규모는 약 100시간, 43M frame, episode 1,800개, task 454개, object 219개다. 모든 episode에는 hand–object pair마다 사람이 표시한 contact interval이 있다.
- **Novelty.** Sensor 하나의 측정값에서 label을 뽑는 대신 annotator가 세 stream을 함께 보고 contact를 판단한다. Failure event는 contact와 별개의 interval로 annotation한다. Glove 위 marker가 피부에서 떨어진 거리를 marker별 offset으로 두고 hand model을 fitting한다.
- **검증.** 논문은 dataset 통계, 다른 dataset 14개와의 속성 비교표, qualitative example을 제시한다. Baseline, metric, annotator agreement, synchronization error, fitting error는 보고하지 않았다.
- **한계.** Mocap studio에서 기록한 사람 손 data다. Robot, policy, simulator는 쓰지 않았고 glove는 normal pressure만 출력한다. 2026-12-07 기준 project page의 Dataset과 Code 버튼은 placeholder였다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 수집과 coverage

MT-HOI는 사람의 hand–object interaction(HOI) dataset을 소개하는 technical report다. 기본 단위는 *episode*다. Episode 하나는 participant가 일상 task 하나를 수행한 녹화 한 건이고, sensor stream 세 개와 사람이 붙인 label이 들어 있다. 아래에서는 논문이 예로 든 "Lift the watering can" episode를 수집부터 사용자가 읽어 들일 label까지 따라간다. [Section 3](https://arxiv.org/pdf/2612.07365v1#page=3) · [Fig. 3](https://arxiv.org/pdf/2612.07365v1#page=5)

**Episode 하나에 담기는 stream.** *Taxel*은 glove의 pressure sensing cell 하나를 말한다. Mocap은 infrared camera로 reflective marker를 추적해 3D 위치를 돌려준다.

| Stream | 장비와 출력 | Rate |
| --- | --- | --- |
| Egocentric video | Fisheye camera 4대를 단 cap. Front stereo pair와 side pair로 구성된다. Front pair는 1600 × 1296. | 30 Hz |
| Touch | 손마다 glove 하나. 손당 783 taxel이 손가락과 손바닥의 region 15개에 1.5 mm pitch로 놓인다. Normal pressure 0.2–30 N/cm², resolution 0.05 N/cm². | 100 Hz (nominal) |
| Hand motion | OptiTrack mocap. Glove당 marker 23개, 손당 joint 21개를 복원한다. | 120 Hz |
| Upper body | Suit marker 32개, joint 13개. | 120 Hz |
| Object | 등록한 object마다 6-DoF rigid-body pose와 미리 scan한 textured mesh. | 120 Hz |

Fig. 2에는 수치가 몇 개 더 있다. Mocap camera는 28대이고 head camera의 rectified field of view는 140°, baseline은 60 mm다. Upper-body marker는 본문과 Table 1에서 32개인데 Fig. 2에는 24개로 적혀 있다. Glove의 region 15개는 엄지 2개, 검지·중지·약지 각 3개, 새끼손가락 2개, 손바닥 2개다. Region별 taxel 수를 합하면 783개이고, grid cell 872개 중 89개에는 taxel이 없다. Glove는 표면에 수직인 normal pressure를 출력한다. Shear force, torque, glove 제조사와 sensing 원리는 논문에 명시되지 않았다. [Table 1](https://arxiv.org/pdf/2612.07365v1#page=6) · [Fig. 2](https://arxiv.org/pdf/2612.07365v1#page=4) · [Fig. 6d](https://arxiv.org/pdf/2612.07365v1#page=7)

Pipeline은 여섯 단계다. 표는 각 단계의 input과 output을 정리한 것이고, 아래 번호 목록에서 단계별로 설명한다.

| 단계 | Input | Output |
| --- | --- | --- |
| 1. Prepare | Object, cap, camera | Textured mesh, rigid-body marker layout, camera-to-cap transform |
| 2. Record | Task 하나를 수행하는 participant | Raw video(30 Hz), pressure(100 Hz), marker(120 Hz). 각자 자기 clock 기준이다 |
| 3. Align | Raw stream, synchronization event, clock offset | 하나의 UNIX time base로 옮긴 timestamp와 공통 valid window |
| 4. Reconstruct | 손당 glove marker 21개 | Frame별 MANO pose, mesh, joint 21개와 quality flag |
| 5. Annotate | Align된 video, pressure map, mocap geometry | Hand–object pair별 contact interval, frame-level binary label, failure interval |
| 6. Curate and split | Annotation이 끝난 녹화 | 세 stream이 모두 유효한 episode와 task 단위 training, validation, test split |

1. **Object와 좌표계를 준비한다.** 수집 전에 object를 3D scan해 textured mesh를 만든다. 녹화 전에는 추적할 object를 고정된 asymmetric·non-coplanar marker layout의 rigid body로 등록한다. 그래야 mocap이 object를 구분하고 6-DoF pose를 돌려줄 수 있다. Scan한 mesh를 marker layout에 맞춰 두면 추적한 pose로 object 표면을 mocap world frame에 놓을 수 있다. Cap에도 marker를 붙여 rigid body로 추적한다. 여기에 calibration한 camera-to-cap transform을 더하면 mocap frame에서의 camera pose가 나오고, hand와 object geometry를 egocentric image에 projection할 수 있다. ArUco 기반 check로 image 관측과 이 projection을 비교한다. 그 error는 보고되지 않았다. [Section 3.1.1](https://arxiv.org/pdf/2612.07365v1#page=3) · [Object tracking](https://arxiv.org/pdf/2612.07365v1#page=5)
2. **녹화한다.** Participant는 mocap studio 안에서 cap, 양손 glove, marker suit를 착용하고 task를 수행한다. 이 예에서는 watering can을 들어 올린다. 녹화는 glove, head camera, mocap 순서로 시작하고 역순으로 끝낸다. 그래서 glove와 video stream이 mocap 녹화 window 전체를 덮는다. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6)
3. **Stream을 하나의 clock에 맞춘다.** 세 장비는 clock이 서로 독립이고 rate도 다르다. 모든 sample의 timestamp를 공통 UNIX time base로 옮긴다. Video와 mocap 사이에서는 mocap camera가 exposure할 때마다 hardware synchronization event가 발생한다. Head-camera system이 event마다 자기 clock 기준 시각과 mocap frame index를 함께 기록하고, 이렇게 짝지은 시각으로 clock mapping을 구한다. Touch 쪽은 glove와 head-camera system 사이의 clock offset을 Bluetooth Low Energy로 주기적으로 추정해 보정하고, 별도의 10 Hz hardware signal로 결과를 확인한다. Metadata에는 stream별 시작·끝 시각과 그 intersection이 기록된다. Annotation과 세 stream을 모두 쓰는 evaluation은 이 공통 window 안에서만 한다. 두 경로의 residual timing error는 보고되지 않았다. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6)
4. **Glove 안의 손을 복원한다.** Marker는 glove 바깥에 붙어 있어 피부에서 떨어져 있고, 손가락을 굽히면 떨어진 방향이 바뀐다. 저자들은 parametric hand mesh model인 MANO를 marker 23개 중 21개에 fitting한다. 각 marker는 mesh face 하나의 고정된 barycentric 좌표에 붙고, face normal 방향으로 정해진 범위 안의 offset만큼 떨어져 있다. 범위는 손등 electronics module 위의 marker가 15–20 mm, 엄지·검지·새끼손가락 base에 있는 큰 marker 3개가 8–15 mm, 나머지 17개가 0–5 mm다. 이 범위는 실제로 잰 glove 두께가 아니라 engineering prior다. Hand shape은 MANO mean shape으로 고정한다. Frame마다 joint angle 25개(bend 15, splay 5, twist 5)와 root translation·rotation을 최적화한다. Loss는 marker 거리에 대한 Huber loss(scale 3 mm)와 joint-range penalty에, 10⁻³ weight를 준 anchor·offset·velocity·acceleration 항을 더한 것이다. Stage 1에서는 session마다 marker layout을 한 번 calibration한다. Session segment를 길이의 60%와 80% 지점에서 calibration, validation(early stopping용), held-out test 구간으로 나눈다. Stage 2에서는 layout을 freeze하고 120 Hz episode를 0.5 s window, 0.4 s stride로 fitting한다. 출력은 frame마다 hand pose, mesh, joint 21개이고 egocentric image에 projection할 수 있다. 예를 들어 frame의 RMS marker residual이 5 mm를 넘거나 보이는 marker 하나의 residual이 10 mm를 넘으면 그 frame에 quality flag를 붙인다. 저자들은 이 결과를 anatomical ground truth가 아니라 mocap-based reference라고 부른다. [Appendix C](https://arxiv.org/pdf/2612.07365v1#page=10)
5. **Contact와 failure를 annotation한다.** Annotator는 동기화된 video, pressure map, mocap geometry를 함께 본다. 관련된 hand와 object마다 처음 닿는 순간부터 떨어지는 순간까지를 *contact interval*로 표시한다. Interval마다 hand side, object name, grasping이나 pressing 같은 interaction type이 붙고, 해당하는 경우 manipulation outcome도 붙는다. Frame별 binary contact label은 이 interval에서 hand–object pair마다 따로 만든다. Watering can episode에서는 왼손과 오른손에 각각 interval 한 줄이 생기고, 두 줄이 끊기는 시점이 서로 다르다. 논문은 pressure threshold나 거리 같은 contact의 수치 기준을 제시하지 않는다. 판단은 세 가지 evidence를 종합한 annotator의 몫이다. Annotator 수, annotation tool, guideline, cross-check 여부는 명시되지 않았다. 일부 episode에는 "simulated" failure도 들어 있다. 잡은 object가 미끄러지는 경우가 한 예다. Failure event는 의도하지 않은 outcome을 표시하는 별도의 interval이다. 손이 object에 닿은 채로 manipulation이 실패할 수 있으므로 contact interval과 일치할 필요가 없다. [Section 3.2.2](https://arxiv.org/pdf/2612.07365v1#page=8) · [Appendix D.1](https://arxiv.org/pdf/2612.07365v1#page=12)
6. **Curation, 저장, split.** 세 stream이 모두 유효한 공통 window가 있는 episode만 남긴다. 그래도 marker가 가려지면 일부 frame에서 object pose가 빠질 수 있고, 논문은 이런 공백이 non-contact와 다르다고 경고한다. Raw data는 stream별 원래 time range를 유지한다. Touch는 hand side와 sensing region별로 정리되고, object mesh와 marker layout은 하나의 rigid-body frame을 공유한다. File format, directory 구조, license는 명시되지 않았다. Leakage를 줄이려고 같은 task를 반복 녹화한 episode는 training, validation, test 중 같은 split에 넣는다. Split 크기는 명시되지 않았고, unseen object나 participant 기준의 split도 설명되지 않았다. [Section 3.2.2](https://arxiv.org/pdf/2612.07365v1#page=8)

{% assign episode_figure = page.figures[1] %}
{% include paper-figure.html figure=episode_figure lang="ko" %}

**Coverage.** Task는 네 가지 setting(kitchen, living room, study, toy area)을 바탕으로 설계했고 grasping, placing, opening, inserting, tool use를 조합하며 한 손 또는 양손으로 수행한다. Action family의 action time 비율은 category가 겹치는 조건에서 Place 46%, Insert 15%, Open/close 9%, Transfer 7%, Tool & force 7%, Stack 6%, Press 6%, 기타 5%다. Object 219개는 blocks, containers, devices, food, stationery, play items의 여섯 group으로 나뉜다. Participant 수는 명시되지 않았다. 43M frame이 어느 stream을 센 것인지도 논문은 밝히지 않는다. 100시간을 mocap의 120 Hz로 세면 43.2M이고 Fig. 1은 길이를 "100 h of MoCap"으로 표기하므로, 이 수치는 mocap frame 수와 맞는다(필자의 계산). [Section 3.2.1](https://arxiv.org/pdf/2612.07365v1#page=7) · [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7)

## 검증

**이 논문에서는 MT-HOI로 아무것도 학습하거나 평가하지 않았다.** 주장을 뒷받침하는 근거는 수치 요약, 속성 비교, 골라 낸 example뿐이다. Appendix B는 example이 "are illustrative and do not constitute a quantitative assessment of the dataset or any detector."라고 밝힌다. [Appendix B](https://arxiv.org/pdf/2612.07365v1#page=10)

| 주장 | 논문이 보여 주는 것 | 보고되지 않은 것 |
| --- | --- | --- |
| 규모와 coverage | 수치, action family 비율, object group. Object contact가 있는 frame의 비율은 episode median 82%다. [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7) | Participant 수. Contact histogram이 어떤 episode를 포함하는지. |
| 사람 label이 single-sensor label보다 믿을 만하다 | Annotator가 세 stream을 본다. Example timeline. [Fig. 3](https://arxiv.org/pdf/2612.07365v1#page=5) | Annotator agreement. Boundary timing error. Glove pressure만으로 만든 label과의 비교. |
| Stream 간 time alignment | 절차와 독립적인 10 Hz check. [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6) | Residual timing error. |
| Occlusion 상황의 hand reference | Occlusion example 2건의 overlay. Quality flag threshold. [Fig. 5](https://arxiv.org/pdf/2612.07365v1#page=6) | Marker residual, flag가 붙은 frame의 비율, held-out 20%에서의 결과. |
| Failure event | Interval이 0.20–0.73 s인 example 6건. [Fig. 9](https://arxiv.org/pdf/2612.07365v1#page=15) | Failure episode 수, failure type, failure를 연출한 방법. |

이 표를 읽을 때 고려할 점이 세 가지 있다. Fig. 6c의 contact histogram은 막대 높이를 그림에서 읽어 더하면 200 episode에 못 미친다. 따라서 median 82%는 episode 1,800개 중 일부만 대상으로 한 값일 수 있다(필자의 판단, 논문에는 설명이 없다). Fig. 9의 failure example 6건은 모두 "slip"으로 표시돼 있지만 본문은 failed grasp와 들어 올릴 때 object가 도는 경우도 함께 든다. 논문은 "simulated"를 정의하지 않는다. Fig. 9가 실제 egocentric 녹화이고 결론이 "more naturally occurring failures"를 앞으로 모을 data로 들고 있으므로, participant가 연출한 failure로 읽힌다(필자의 판단).

Table 2는 저자들이 정리한 dataset 속성 비교다. Touch가 있는 dataset 7개 중 frame-level contact label의 출처가 사람만으로 적힌 것은 MT-HOI뿐이고, 전체 15개 행 중 failure event annotation이 있는 것도 MT-HOI뿐이다. 시간 기준 규모는 TouchScale과 ACE-Data-0보다 작다. [Table 2](https://arxiv.org/pdf/2612.07365v1#page=7)

| Dataset | Hours | Glove taxel | Frame-label source | Failure event |
| --- | --- | --- | --- | --- |
| EgoPressure | 5 | – (glove 아님) | tactile | No |
| OpenTouch | 5.1 | 169 | GPT+human | No |
| EgoTactile | 5.8 | 162 | tactile | No |
| TouchAnything | 20 | 256 | tactile | No |
| ACE-Data-0 | 150 | – (glove 아님) | mocap + tactile | No |
| TouchScale | 500 | 880 | tactile | No |
| **MT-HOI** | 100 | 손당 783 | human | Yes |

**이 data로 할 수 있는 evaluation.** 논문과 project page는 네 가지 용도를 든다.

- **Contact detection.** Modality 하나로 계산한 detector의 hand–object pair별 frame 단위 contact state를 사람 label과 비교한다.
- **Pressure prediction.** Egocentric video에서 양손의 taxel별 pressure를 예측해 glove 측정값과 비교한다.
- **Hand-pose estimation.** 추정한 hand pose를 mocap-based reference와 비교한다. Object가 손을 가린 frame도 포함한다.
- **Failure analysis.** Annotation된 failure interval 전후의 contact와 touch를 분석한다.

네 가지 모두 input·output format, metric, baseline, 보고된 수치가 없다. 결론은 "under consistent task-level splits"에서의 evaluation을 future work로 남긴다. [Conclusion](https://arxiv.org/pdf/2612.07365v1#page=8) · [Project page](https://gdwang08.github.io/mt-hoi/)

**공개 상태.** 2026-12-07에 project page는 열렸지만 arXiv, PDF, Dataset, Code 버튼의 link는 모두 `#`이었다. Page의 [repository](https://github.com/gdwang08/mt-hoi)에는 page 자체와 image 4장만 있었다. Abstract는 data 수집이 진행 중이라고 밝힌다. 결론은 "the released dataset"이라고 쓰지만 논문과 page 어디에도 download link와 license가 없다.

{% assign evidence_figure = page.figures[2] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

MT-HOI가 겨냥한 문제는 contact detector를 같은 glove에서 만든 label로 평가하는 circular evaluation이다. 가져갈 부분은 label 설계와 기록 방식이다. Hand–object pair마다 onset부터 separation까지를 interval로 표시하고, failure interval을 contact와 따로 두고, stream별 valid window와 그 intersection을 저장하고, 보정 경로와 독립적인 신호로 synchronization을 확인하고, task 단위로 split한다.

**한계.** 저자들은 contact boundary를 분석할 때 sampling interval, residual synchronization error, annotation uncertainty를 고려해야 한다고 밝히지만 셋 중 어느 것도 보고하지 않아 contact onset의 error bar를 알 수 없다(필자의 판단). Contact가 있는 frame이 median 82%이므로 frame-level score는 positive class가 지배하고, detector를 구분하는 데에는 onset과 release timing이 더 적합할 것이다(필자의 판단). [Section 3.1.2](https://arxiv.org/pdf/2612.07365v1#page=6) · [Fig. 6](https://arxiv.org/pdf/2612.07365v1#page=7)

**확인 제안.** Annotator 두 명이 같은 episode에 label을 붙이고 onset과 release 시각의 차이를 보고한다. Glove pressure에만 threshold를 걸어 만든 label과의 차이도 나란히 제시한다. 그러면 reference의 uncertainty와 이 dataset이 없애려는 error의 크기를 함께 알 수 있다.

### 관련 논문

- [TouchScale이 사람 손의 압력과 영상에서 학습한 정보](/paper/p/2610.10288/)
- [TouchHub가 장갑에서 받은 촉각 신호를 로봇 손끝에 옮기는 과정](/paper/p/2612.07347/)
- [DexFIT이 장갑의 움직임과 압력을 로봇 손으로 전달하는 원리](/paper/p/2612.10136/)
