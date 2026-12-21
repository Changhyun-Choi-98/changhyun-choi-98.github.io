---
layout: paper-brief
nav_exclude: true
section: paper
title: "Contact Compensates for Occlusion: Adapting Pose Trackers with Contacts"
description: "Contact CO. raises ADD recall from 17.5% with vision-only fine-tuning to 34.3% on heavily occluded frames. What happens when a glove supplies the contacts?"
paper_id: arxiv:2612.31204
permalink: /paper/p/2612.31204/
comment_id: paper-2612.31204
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: [Irmak Guzey, Blake Chang, Matthew Chang, Jitendra Malik, Homanga Bharadhwaj]
affiliations: [New York University, Amazon FAR, UC Berkeley, Johns Hopkins University]
venue: "arXiv preprint (cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.31204v1
aliases: ["Contact CO.", "Contact Compensates for Occlusion", "FoundationPose with contacts"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.31204v1
  - label: Project and tracking videos
    url: https://contact-co.github.io/
summary: "Contact CO. uses the hand hiding an object to constrain its pose. Given a correct starting pose, 3D contacts derived from motion capture raised recall from 17.5% to 34.3% across 4,475 heavily occluded frames compared with the same fine-tuning recipe using vision alone."
summary_ko: "Contact CO.는 물체를 가린 손이 어디에 닿았는지를 이용해 물체의 6D pose를 추적한다. 시작 자세를 정답으로 맞춘 뒤 손이 물체의 절반 이상을 가린 4,475프레임에서, 영상만으로 fine-tuning한 모델의 recall은 17.5%, motion capture에서 얻은 접촉점을 활용한 모델은 34.3%였다."
paper_format: method
paper_tags: [domain.computer-vision, domain.robotics, topic.3d-perception, topic.tactile-sensing, contribution.method, artifact.training-recipe, role.state-estimator, taskgen.state-estimation, object.occlusion, goal.precision, goal.robustness, goal.generalization, release.demo-video, repro.hyperparameters]
featured_tags: [topic.3d-perception, object.occlusion, topic.tactile-sensing, collectionmethod.motion-capture, metric.pose-error]
conditions:
  - label: "Contact CO. · FT-Full FoundationPose refiner · 662 sequences from HOT3D, ARCTIC and OakInk2"
    source: "§§3.1–3.5, Figs. 2–4, Eqs. 1–4, Table 1, Appendix G"
    tags: [methodrole.proposed-method, lineage.pretrained, family.vision-encoder, backbone.cnn, backbone.transformer, mechanism.iterative-refinement, mechanism.regression, adapt.input-extension, adapt.full-fine-tuning, fusion.early-fusion, fusion.concatenation, learning.supervised-learning, trainstage.fine-tuning, traincoverage.multi-domain-training, resourcerole.fine-tuning-source, datasource.human-video, collectionmethod.motion-capture, dataunit.frame, annotation.object-pose, annotation.contact-label, frame.camera-frame, frame.object-frame, modality.rgb-d, metric.training-time, metric.sample-count]
    sensors:
      - [modality.rgb, origin.measured, stage.training-and-inference]
      - [modality.depth, origin.estimated, stage.training-and-inference]
      - [reference.contact-point, origin.derived, origin.privileged, use.training-target, stage.training-only]
  - label: "FoundationPose scorer · seven-channel pose registration with a contact penalty"
    source: "§§3.4–3.6, Appendix G"
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.input-extension, trainstage.fine-tuning, inference.reranking, mechanism.iterative-refinement, modality.rgb-d, frame.camera-frame]
  - label: "Pretrained FoundationPose · unchanged RGB-D tracker in the 77 occlusion windows"
    source: "§§4.1–4.2, Fig. 5c and Table 5"
    tags: [methodrole.baseline, ablation.vision-only, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error, collectionmethod.motion-capture]
  - label: "FT-Vision · matched data, schedule and seed with contact loss and channel disabled throughout"
    source: "§4.1, Fig. 5, Tables 2 and 5"
    tags: [methodrole.baseline, trainstage.fine-tuning, ablation.vision-only, ablation.data-matched, probe.matched-baseline, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error, collectionmethod.motion-capture]
  - label: "FT-Full · held-out recordings and objects, including 77 windows reset to the true starting pose"
    source: "§§4.1–4.3, Fig. 5, Tables 1 and 5, Appendices A–B"
    tags: [methodrole.proposed-method, lineage.pretrained, adapt.full-fine-tuning, modality.rgb-d, datasource.human-video, resourcerole.evaluation-source, dataunit.video-clip, collectionmethod.motion-capture, annotation.object-pose, annotation.contact-label, evalenv.offline-replay, protocol.offline-evaluation, statistics.paired-trials, exposure.held-out, split.object-split, split.subject-split, unseen.unseen-object, heldfrom.fine-tuning-holdout, evalcoverage.multi-domain-evaluation, metric.pose-error]
    sensors:
      - [modality.rgb, origin.measured, stage.inference-only]
      - [modality.depth, origin.estimated, stage.inference-only]
      - [reference.contact-point, frame.camera-frame, origin.derived, origin.privileged, stage.inference-only]
  - label: "Contact CO. off · both FT-Full contact maps set to zero only at test time"
    source: "§§4.1–4.2, Appendix B, Table 5"
    tags: [methodrole.ablation, probe.controlled-ablation, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error, collectionmethod.motion-capture]
  - label: "Random initialization · vision and contact trackers trained for 3.2 million examples"
    source: "§4.4, Table 2"
    tags: [methodrole.baseline, learning.supervised-learning, ablation.data-matched, probe.matched-baseline, metric.sample-count, metric.pose-error, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation]
  - label: "FT-Ch · first-layer contact weights and rank-8 head adapters with a frozen visual trunk"
    source: "§§3.4 and 4.6, Fig. 4, Tables 3–4"
    tags: [methodrole.proposed-method, lineage.pretrained, backbone.cnn, backbone.transformer, trainstage.fine-tuning, adapt.frozen-backbone, adapt.input-extension, adapt.lora, fusion.early-fusion, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error]
  - label: "FT-Sep · separate contact encoder with head adapters · zeroed map versus branch removal on HOT3D"
    source: "§§3.4–3.5, Fig. 4, Appendix C, Table 4"
    tags: [methodrole.proposed-method, lineage.pretrained, backbone.cnn, backbone.transformer, trainstage.fine-tuning, adapt.frozen-backbone, adapt.module-addition, adapt.lora, modality.rgb-d, probe.controlled-ablation, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error]
  - label: "HOT3D-only fine-tuning · unseen ARCTIC and OakInk2 recordings"
    source: "§4.5, Fig. 7c–d, Table 3"
    tags: [methodrole.proposed-method, exposure.out-of-distribution, dataquality.transfer-evaluation, modality.rgb-d, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error, collectionmethod.motion-capture]
  - label: "Optional contact jitter, dropped points and false clusters · clean-contact evaluation"
    source: "§3.5, Table 6, Appendix G"
    tags: [methodrole.ablation, probe.input-perturbation, trainstage.fine-tuning, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error]
  - label: "Wuji gloves and Quest 3 · 40 human recordings with 35 objects · no further fine-tuning"
    source: "§4.7, Figs. 8 and 10–11, Table 7, Appendices E–F"
    tags: [methodrole.proposed-method, embodiment.wearable, datasource.real-world-data, datasource.human-demonstrations, collectionmethod.instrumented-rig, scenario.tabletop, scenario.in-the-wild, dataunit.video-clip, modality.rgb-d, exposure.out-of-distribution, exposure.zero-shot, unseen.unseen-object, protocol.offline-evaluation, protocol.qualitative-demo, evalenv.offline-replay, metric.pose-error, ablation.with-touch]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.measured, stage.data-collection]
      - [modality.depth, cameraview.head-camera, origin.estimated, stage.offline-assessment]
      - [modality.touch, granularity.per-taxel, origin.measured, stage.data-collection]
      - [modality.touch, granularity.per-taxel, signal.contact-binary, origin.derived, stage.inference-only]
  - label: "Quest 3 occluded recording controls · FoundationPose and FT-Vision without glove inputs"
    source: "§4.7, Table 7, Fig. 10"
    tags: [methodrole.baseline, modality.rgb-d, cameraview.head-camera, ablation.vision-only, ablation.without-touch, evalenv.offline-replay, protocol.offline-evaluation, metric.pose-error]
figures:
  - image: /paper/p/2612.31204/images/mocap-rollouts.webp
    alt:
      en: "Four trackers follow a coffee pot, a white mug, tongs and a laptop base across five sampled frames in each clip."
      ko: "커피포트, 흰 머그잔, 집게, 노트북 본체를 추적한 네 모델의 결과를 각 영상에서 다섯 프레임씩 뽑은 그림."
    caption:
      en: "Start with the tongs at lower left. Follow the green estimate against the white outline to frame +88. The magenta dots mark contacts. On the mug at upper right, even the bottom row loses the handle."
      ko: "왼쪽 아래 집게에서 +88 프레임까지 초록색 추정 결과와 흰색 정답 윤곽을 비교해 보자. 자홍색 점이 접촉점이다. 오른쪽 위 머그잔에서는 마지막 행도 손잡이 방향을 놓친다."
    locator: "Fig. 9 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.31204v1#page=16
  - image: /paper/p/2612.31204/images/contact-maps.webp
    alt:
      en: "A coffee pot rendered at the proposed pose and the observed RGB-D crop each receive a contact map before the shared encoder."
      ko: "가정한 pose로 렌더링한 커피포트와 실제 RGB-D crop에 서로 다른 contact map을 붙여 shared encoder에 넣는 과정."
    caption:
      en: "Compare the two maps in the pink column. Row A measures how close the rendered handle comes to the fingers. Row B uses the depth visible to the camera at each pixel."
      ko: "분홍색 테두리 안에서 위쪽 A는 렌더링한 손잡이가 손가락에 얼마나 가까운지를 보여 준다. 아래쪽 B는 카메라에서 보이는 각 픽셀의 깊이를 사용한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.31204v1#page=4
  - image: /paper/p/2612.31204/images/occlusion.webp
    alt:
      en: "Mean ADD per dataset, recall by occlusion level and pooled recall after restarting in heavy occlusion."
      ko: "데이터셋별 평균 ADD, 가림 비율별 recall, 심한 가림 구간마다 다시 시작한 뒤 집계한 recall."
    caption:
      en: "The middle curves inherit the earlier tracking history. At right every model starts each window from the same true pose. The two comparisons have different starting conditions."
      ko: "가운데 곡선에는 가림 이전의 추적 이력이 남는다. 오른쪽 막대는 구간마다 네 모델의 시작 자세를 같은 정답으로 맞춘 결과다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.31204v1#page=7
  - image: /paper/p/2612.31204/images/adaptation.webp
    alt:
      en: "FT-Full trains the entire refiner, FT-Ch changes a slice of the first convolution and the heads, and FT-Sep adds a contact encoder."
      ko: "Refiner 전체를 학습하는 FT-Full, 첫 convolution의 일부와 head를 조정하는 FT-Ch, 별도 contact encoder를 더하는 FT-Sep."
    caption:
      en: "Trace the pink path at right to the plus sign. A learned bias can still reach that sum when every contact pixel is zero. The dashed backbone stays frozen."
      ko: "오른쪽 분홍색 경로에서 덧셈 위치를 보면 contact map이 전부 0이어도 학습된 bias가 합산될 수 있다. 회색 점선 부분의 가중치는 고정한다."
    locator: "Fig. 4 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.31204v1#page=5
  - image: /paper/p/2612.31204/images/glove-rollouts.webp
    alt:
      en: "A person wearing Wuji gloves grasps a perfume bottle, a glasses case and toast in Quest 3 video."
      ko: "Wuji 장갑을 낀 사람이 향수병, 안경집, 식빵을 집는 모습을 Quest 3 영상에서 추적한 결과."
    caption:
      en: "In the left strip the grasp hides a median 92% of the bottle. Compare the green overlays at +25 frames. There is no independently measured outline here."
      ko: "왼쪽 향수병의 가림 비율 중앙값은 92%다. +25 프레임에서 초록색 투영 위치를 비교해 보자. 이 영상에는 별도로 측정한 정답 윤곽이 없다."
    locator: "Fig. 10 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.31204v1#page=16
---

## At a Glance

- **Problem.** As fingers close around an object, they cover the very pixels a tracker uses to estimate its position and orientation.
- **Contribution.** Contact CO. lets FoundationPose use the 3D locations where the fingers touch. The authors train it on existing human motion capture and also test it with tactile gloves.
- **Novelty.** A contact map describes the surface rendered at the current pose estimate. A second map describes the observed scene. A loss penalizes the distance from the contacts to the corrected surface.
- **Evidence.** Across 77 heavily occluded windows with ground-truth initialization, the share of frames below the pose error threshold rose from 17.5% with vision-only fine-tuning to 34.3% with contact.
- **Limitation.** Several rotations can put the surface against the same fingers. The tracker still needs a mesh, and the glove recordings lack independent ground truth.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What can a finger tell us about the far end of the tongs?

Look at the tongs in the lower left of Figure 9. The hand closes around one end. An estimate can follow the moving hand quite closely yet point the free end in the wrong direction. A 6D pose specifies both where the object is and how it is rotated. If the tracker knows the shape of the tongs and where they touch the hand, it can ask whether the proposed pose puts a surface under those fingers. The answer can rule out some orientations even when the grasp itself is hidden. [Figure 9](https://arxiv.org/pdf/2612.31204v1#page=16)

The authors replay this OakInk2 recording from a shared ground-truth starting pose. Each tracker receives one RGB stream and the same depth estimates. Depth Anything 3 supplies depth, which the authors scale using the camera focal length. They then correct a constant offset for each sequence using the median difference from ground-truth object surfaces over about 20 visible frames. This calibration matters if one hopes to run the system on a fresh monocular recording. [§3.5](https://arxiv.org/pdf/2612.31204v1#page=4)

### From two hands to one set of points

The motion-capture datasets supply a second source of geometry. For each frame the authors place a mesh of the object and a MANO model of each hand in the scene. MANO represents a posed hand as a surface with 778 vertices. For each vertex, the signed distance to the object is negative inside the surface and positive outside. The authors keep vertices strictly between −15 and +5 mm, pool both hands and retain at most 64 points per object in camera coordinates. [§3.2, Equation 1](https://arxiv.org/pdf/2612.31204v1#page=3)

This construction needs the annotated object pose even at test time on motion-capture data. The tracker gets a set of plausible points of contact, including points hidden from its chosen camera. It has no force reading telling it how hard the fingers squeeze. The glove experiment changes the source of these points.

### Why the same hand produces two maps

Take the pose from the preceding frame as a hypothesis with translation `t_A` and rotation `R_A`. Let `d` be the diameter of the mesh and `r = d/2`. Project the hypothesized object into the camera and take two 160 × 160 crops around it. FoundationPose already supplies three color channels and three coordinates at every valid pixel in each crop. Contact CO. adds a seventh channel to each. [§3.1](https://arxiv.org/pdf/2612.31204v1#page=3) · [Figure 3 and Equation 2](https://arxiv.org/pdf/2612.31204v1#page=4)

| Crop | Source of the 3D point at a pixel | What a high contact value tells the refiner |
| --- | --- | --- |
| A, rendered | Render the mesh at the proposed pose. | The proposed surface passes close to a finger contact. |
| B, observed | Lift the current image pixel into 3D using its depth. | A visible surface, possibly the hand itself, lies near a contact. |

Subtract `t_A` from each 3D point and each contact, then divide both by `r`. Let `s` be the shortest Euclidean distance from a normalized pixel point to a normalized contact. A valid pixel receives `exp(−s / 0.25)`. Invalid pixels receive zero. For example, a gap of one quarter of the radius gives about 0.37 and a gap of half the radius gives about 0.14. These example values illustrate the scale of the map.

The two maps can disagree at exactly the same pixel because the render and the camera put a surface at different depths. A finger visible in B can be close to a known contact while the rendered handle in A sits too far behind it. Copying a bright dot onto both images would discard this discrepancy. When contacts are absent or unavailable, both maps are zero.

{% assign maps = page.figures[1] %}
{% include paper-figure.html figure=maps lang="en" %}

### How the surface teaches the update

The authors train on 134 HOT3D, 203 ARCTIC and 325 OakInk2 sequences. They select intervals where an object moves or someone touches it. The resulting 744,000 frames include contact in 97% of cases. For articulated ARCTIC objects they follow the rigid base. During training they perturb the true pose by a rotation of up to 18 degrees and a translation scaled by the object diameter. Recovering the true pose supplies the target for the correction. [§§3.5–3.6](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.31204v1#page=12)

A shared convolutional encoder processes the two crops. A second convolutional network combines the features, and two transformer heads predict a translation step and a rotation. The refiner scales the translation by the radius and multiplies the rotation on the left, giving `t = t_A + r Δt` and `R = ΔR R_A`. The extra weights on the new channel start at zero, so the initial output matches pretrained FoundationPose. The main variant, FT-Full, then updates all 16.8 million parameters. [§§3.1–3.4](https://arxiv.org/pdf/2612.31204v1#page=3)

The pose loss rewards the correct update, with weight 0.1 on its rotation term. To evaluate the extra contact loss, transform each contact back into the object frame using the inverse **corrected** pose. Query the signed distance field of the mesh on a 128³ grid with trilinear interpolation. Take the absolute distance, subtract 5 mm, clip the remainder to the range from zero to 50 mm, then average over points. A contact 12 mm from the corrected surface therefore contributes 7 mm before averaging. The total loss adds this average to the pose loss with weight one. [Equation 3](https://arxiv.org/pdf/2612.31204v1#page=5) · [Equation 4](https://arxiv.org/pdf/2612.31204v1#page=15)

On 40% of training samples the authors zero both maps and omit the contact loss. This gives the network practice tracking with vision alone. AdamW trains the refiner for 100,000 batches of 32, with learning rates of 0.00002 for pretrained weights and 0.0001 for new ones. BatchNorm statistics stay fixed. An optional experiment perturbs input points while retaining clean targets. The main results and the glove test use the model trained without these perturbations. [§3.5](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.31204v1#page=14)

### Back to the tongs at frame +88

The corrected pose becomes the next hypothesis, and the tracker rebuilds both maps from the new frame and its contacts. The loop continues to the end of the clip. With a known initial pose only the refiner runs. If the initial pose is missing, a separate scorer trained for 40,000 steps with a pairwise ranking loss ranks refined candidates, with a penalty for distance from the contacts. The paper describes no automatic rescue step when a running track drifts. [§3.6](https://arxiv.org/pdf/2612.31204v1#page=5)

To score each frame, apply the predicted pose and the true pose to corresponding model points and average the distances between their two locations. This is ADD. A frame counts toward recall when ADD is below one tenth of the diameter. On the tongs, the badges at frame +44 show 0.9 cm for Contact CO. and 10.9 cm for FT-Vision. At +88 the errors are 2.1 and 11.5 cm. Across the full illustrated clip the respective recalls are 100% and 0%. The figure labels this clip 36% occluded. The stricter experiment below uses a separate selection rule. [Appendix F](https://arxiv.org/pdf/2612.31204v1#page=14) · [Figure 9](https://arxiv.org/pdf/2612.31204v1#page=16)

The white mug in the same figure shows why a smaller error can still mean a lost track. As the hand wraps around the mug, the green handle turns away from its white outline. With 65% occlusion, all four estimates drift. Contact CO. finishes closest at 6.7 cm and still fails to recover the pose.

## Evidence

### Restarting inside the occlusion

Across 51,994 test frames the authors measure occlusion by rendering both hands and the object together and counting the fraction of object pixels covered by a nearer hand. A tracker can enter an occlusion with an excellent estimate from an earlier clear view. Binning these frames by visibility preserves that advantage. To isolate performance inside the occlusion, the authors identify runs of at least eight consecutive frames with at least half the object hidden in **every** frame. They reset every tracker to the true pose at the start of every run. [Appendices A–B](https://arxiv.org/pdf/2612.31204v1#page=12)

{% assign result = page.figures[2] %}
{% include paper-figure.html figure=result lang="en" %}

FT-Vision uses the same training data, schedule and seed as FT-Full but gets zero contact throughout training and no contact loss. The off condition keeps the trained Contact CO. weights and zeros both maps only at test time. The first comparison controls for ordinary fine-tuning. The second asks how much the learned tracker uses the contacts in front of it. [§§4.1–4.2](https://arxiv.org/pdf/2612.31204v1#page=6)

| Offline motion capture · windows / frames | Pretrained | FT-Vision | Contact CO. off | Contact CO. on |
| --- | ---: | ---: | ---: | ---: |
| HOT3D · 3 / 82 | 2.4% | 18.3% | 13.4% | 14.6% |
| ARCTIC · 13 / 263 | 2.7% | 80.6% | 62.4% | 84.0% |
| OakInk2 · 61 / 4,130 | 3.6% | 13.4% | 15.0% | 31.5% |
| Pooled ADD recall · 77 / 4,475 | 3.5% | 17.5% | 17.8% | 34.3% |
| Pooled ADD-S recall · same frames | 19.6% | 41.1% | 38.1% | 64.5% |
| Mean ADD · same frames | 11.5 cm | 5.8 cm | 5.7 cm | 3.8 cm |

The first three rows use the same ADD threshold as the tongs example. Pooling frames gives a gain of 16.8 percentage points over FT-Vision, while pairing the two models within each window gives 18.1 points. Long windows have more influence in the first calculation. The paper reports an interval of +8.8 to +27.3 points for the paired difference. The two controls at 17.5% and 17.8% are close. Most of the pooled gain disappears when the current contact signal disappears. [Table 5](https://arxiv.org/pdf/2612.31204v1#page=14)

OakInk2 supplies 4,130 of the 4,475 frames. On the 82 HOT3D frames, FT-Vision actually leads the contact model by 3.7 points. Across **all** HOT3D test frames, mean ADD also rises from 2.5 to 4.7 cm. The authors trace this to a flask and a plate that can rotate around an approximate symmetry axis while keeping nearly the same surface under the fingers. ADD-S allows a nearest surface match, so the penalty for such a rotation shrinks. On HOT3D the object-averaged ADD-S recall rises from 95.0% to 97.0%. A reader who needs to locate a particular mark on the flask would still care about the rotation. [§4.3](https://arxiv.org/pdf/2612.31204v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.31204v1#page=13)

### Does a zero map remove everything the network learned?

{% assign variants = page.figures[3] %}
{% include paper-figure.html figure=variants lang="en" %}

With training restricted to HOT3D, FT-Ch freezes the visual trunk and trains only 3,136 new first-layer weights plus rank-8 LoRA adapters in the heads, about 93,000 parameters in total. On held-out recording P0015 its ADD recall moves from 18.5% with contacts off to 34.1% with them on. FT-Full reaches 60.8% with contacts. These are whole-recording numbers. [Figure 4](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.31204v1#page=14)

FT-Sep learns a separate contact encoder plus the adapters, 205,000 parameters in all. It adds the encoded map to each branch before fusion. The encoder has learned biases, so its output for an empty map can shift every visual feature. On the held-out objects in P0015, recall is 28.8% with contacts, 24.7% with a zero map and 14.1% when the encoder is removed. Zeroing tests sensitivity to the current points. Removal also strips away the constant feature learned during adaptation. [Appendix C](https://arxiv.org/pdf/2612.31204v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.31204v1#page=14)

Transfer changes the ordering. On 23 segments from ten unseen OakInk2 sequences, the HOT3D-only FT-Sep model reaches 36.7% with contacts versus 31.6% for FT-Full. In the separate three-dataset training experiment, the seven-channel network on OakInk2 reaches 27.4% from scratch and 50.4% from pretrained weights at the same 3.2 million sample budget. The scratch runs also change the learning rate and allow BatchNorm to adapt. [Tables 2–3](https://arxiv.org/pdf/2612.31204v1#page=13) · [§4.4](https://arxiv.org/pdf/2612.31204v1#page=6)

### What changes when the contact comes from a glove?

A person wearing Wuji gloves and a Quest 3 headset handled 35 objects in 40 recordings. Each recording starts with a roughly 20-second scan of the stationary object for mesh reconstruction. The headset records stereo RGB at about 18 Hz, with depth computed offline. Each glove streams a 21-joint skeleton and tactile cells called taxels at 120 Hz. The authors fit MANO to the skeleton and use positive taxel readings to identify contacts. The same trained tracker accepts these points without glove-specific training. [§4.7 and Figure 8](https://arxiv.org/pdf/2612.31204v1#page=8) · [Appendix F](https://arxiv.org/pdf/2612.31204v1#page=13)

{% assign gloves = page.figures[4] %}
{% include paper-figure.html figure=gloves lang="en" %}

The perfume bottle almost disappears into the hand. In the authors’ overlay the vision-only estimates slide along the palm while the contact model stays with the bottle. The reference trajectory comes from a FoundationPose-family tracker that refines the recording across frames. The numbers below measure agreement with that trajectory. Starting from the reference can favor the pretrained tracker because the same family of models produced the reference. All three rows use the six deliberately occluded recordings. [Appendix E](https://arxiv.org/pdf/2612.31204v1#page=13) · [Table 7](https://arxiv.org/pdf/2612.31204v1#page=14)

| Glove replay · median ADD to reference | Pretrained | FT-Vision | Contact CO. |
| --- | ---: | ---: | ---: |
| 100 frames, reference start | 12.1 cm | 8.0 cm | 7.9 cm |
| Same segments, own registration | 13.6 cm | 14.3 cm | 7.6 cm |
| Entire demo, one reference start | 19.4 cm | 15.3 cm | 16.3 cm |

Changing the initialization makes the difference between the fine-tuned models grow from 0.1 to 6.7 cm. Over entire demonstrations the ordering reverses. The strongest result here concerns starting and following a short track when each model must find the initial pose. These human recordings leave absolute accuracy and the impact on robot control open.

## Further Analysis

I would keep the two contact maps separate in any adaptation because a rendered surface and a visible finger can disagree in depth at one pixel. A useful evaluation should retain both frame-level error and the orientation of a task-relevant feature such as a handle.

**Limitation (authors).** An inaccurate contact can pull the pose away from the object, and an accurate one can still leave a rotation ambiguous. [§5](https://arxiv.org/pdf/2612.31204v1#page=8)

**Proposed check.** On the same glove clips with an independent pose reference, hold initialization fixed and compare both maps together against each map alone, scoring handle-tip error during occlusion and after release.

### Related Papers

- [DOPER fits 6D pose from RGB keypoints on HOT3D](/paper/p/2611.32846/). Its detection test includes finding and ranking instances, whereas these motion-capture windows start from a known pose.
- [MT-HOI combines video, glove pressure and motion capture to label contact intervals](/paper/p/2612.07365/). It illustrates what a distance threshold alone can miss about the timing of touch.
- [DexGS uses FoundationPose to redirect a robot hand toward a moving mug](/paper/p/2612.18062/). Its handover experiment shows where a tracking error could enter the next command.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손가락이 물체를 감쌀수록 위치와 방향을 추정하는 데 필요한 표면이 카메라에서 사라진다.
- **기여.** Contact CO.는 손가락이 닿은 3D 위치를 FoundationPose에 입력한다. 기존 사람 손 motion capture로 학습한 뒤 실제 tactile glove의 접촉점으로도 추적을 시도했다.
- **Novelty.** 현재 추정 자세로 렌더링한 표면과 카메라에 보이는 표면에 각각 contact map을 만든다. 자세를 보정한 뒤에도 접촉점이 물체 표면에서 멀면 loss가 커진다.
- **검증.** 심한 가림이 이어진 77개 구간마다 시작 자세를 정답으로 맞췄다. 오차가 물체 직경의 10% 미만인 프레임 비율은 시각 정보만으로 fine-tuning하면 17.5%, 접촉을 활용하면 34.3%였다.
- **한계.** 물체를 돌려도 같은 손가락이 계속 표면에 닿을 수 있다. 추적하려면 물체 mesh가 필요하며, 장갑 영상에는 독립적으로 측정한 정답 자세가 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 손가락이 닿은 곳을 알면 집게 반대쪽 끝도 찾을 수 있을까?

Fig. 9 왼쪽 아래를 보면 손이 집게 한쪽을 쥐고 있다. 손이 움직이는 위치를 잘 따라가더라도 집게의 반대쪽 끝은 엉뚱한 방향을 가리킬 수 있다. 물체의 6D pose는 공간에서의 위치와 회전을 함께 나타낸다. 집게의 모양과 손가락이 닿은 지점을 알고 있다면, 지금 추정한 위치와 방향에 집게를 놓았을 때 손가락 아래에 실제로 집게 표면이 오는지 확인할 수 있다. 손에 가려 잡은 부분이 보이지 않아도 이 조건을 만족하지 못하는 방향을 후보에서 걸러낼 수 있다. [Fig. 9](https://arxiv.org/pdf/2612.31204v1#page=16)

저자들은 이 OakInk2 영상에서 모든 모델의 시작 자세를 같은 정답으로 맞췄다. 각 tracker는 한 시점에서 촬영한 RGB 영상과 공통으로 추정한 depth를 받는다. Depth Anything 3의 출력에 카메라 초점거리를 적용해 실제 길이 단위로 환산한다. 물체가 보이는 약 20프레임에서 추정 깊이와 정답 물체 표면 깊이의 차이를 구하고, 중앙값을 해당 영상 전체에 쓰는 보정값으로 삼는다. 새로 찍은 단안 영상에 같은 방법을 적용할 때는 이 보정에 필요한 정보도 고려해야 한다. [§3.5](https://arxiv.org/pdf/2612.31204v1#page=4)

### 양손에서 접촉점 한 묶음을 얻는 과정

Motion capture 데이터에는 카메라 한 대로는 알기 어려운 손과 물체의 3D 위치가 들어 있다. 저자들은 매 프레임 물체 mesh와 양손의 MANO 모델을 장면에 배치한다. MANO는 손 하나의 자세를 정점 778개로 이루어진 표면으로 나타낸다. 각 정점에서 물체 표면까지의 signed distance는 표면 안쪽이면 음수, 바깥쪽이면 양수다. 이 값이 −15 mm보다 크고 +5 mm보다 작은 정점을 양손에서 모은 뒤, 물체마다 최대 64개를 남겨 카메라 좌표계로 표현한다. [§3.2, 식 1](https://arxiv.org/pdf/2612.31204v1#page=3)

이렇게 접촉점을 만들려면 motion capture 평가 때도 물체의 정답 자세가 필요하다. Tracker에 들어가는 것은 카메라에서 보이지 않는 부분까지 포함해 손이 닿았을 법한 지점들이다. 손가락이 얼마나 세게 눌렀는지는 알 수 없다. 뒤에 나오는 장갑 실험에서는 이 점들을 얻는 방식이 바뀐다.

### 접촉점은 같은데 왜 지도를 두 장 만들까?

이전 프레임에서 추정한 위치 `t_A`와 회전 `R_A`를 이번 프레임의 pose 후보로 쓴다. 물체 mesh의 직경을 `d`, 반경을 `r = d/2`로 두자. 후보 자세대로 물체를 카메라에 투영하고 그 주변을 160 × 160 크기로 두 장 잘라 낸다. FoundationPose는 원래 각 crop의 유효한 픽셀마다 세 개의 색상 채널과 세 개의 좌표 채널을 사용한다. Contact CO.는 여기에 일곱 번째 채널을 한 장씩 붙인다. [§3.1](https://arxiv.org/pdf/2612.31204v1#page=3) · [Fig. 3과 식 2](https://arxiv.org/pdf/2612.31204v1#page=4)

| Crop | 픽셀에 대응하는 3D 점을 얻는 방법 | Contact map 값이 크면 알 수 있는 것 |
| --- | --- | --- |
| A, 렌더링 | 후보 자세에 물체 mesh를 놓고 렌더링한다. | 가정한 물체 표면이 손가락 접촉점 가까이에 있다. |
| B, 관측 | 지금 들어온 영상의 픽셀과 깊이로 3D 위치를 복원한다. | 카메라에 보이는 표면이 접촉점 가까이에 있다. 손 자체가 보일 수도 있다. |

픽셀의 3D 점과 접촉점에서 각각 `t_A`를 빼고 `r`로 나눈다. 정규화한 픽셀의 점에서 가장 가까운 접촉점까지의 유클리드 거리를 `s`라고 하면, 유효한 픽셀에는 `exp(−s / 0.25)`를 넣고 나머지는 0으로 둔다. 크기를 가늠하기 위해 예를 들면 접촉점에서 물체 반경의 4분의 1만큼 떨어진 곳은 약 0.37, 반경의 절반만큼 떨어진 곳은 약 0.14다.

같은 픽셀이라도 렌더링한 물체와 카메라에 보이는 표면의 깊이가 다르면 두 지도의 값이 달라진다. B에 보이는 손가락은 입력한 접촉점 근처에 있는데 A에 렌더링한 집게 손잡이는 그보다 훨씬 뒤에 있을 수 있다. 같은 화면 좌표에 밝은 점을 찍어 양쪽에 복사하면 이 차이가 사라진다. 손이 닿지 않거나 접촉 신호를 얻을 수 없는 프레임에서는 두 지도를 모두 0으로 둔다.

{% assign maps = page.figures[1] %}
{% include paper-figure.html figure=maps lang="ko" %}

### 물체 표면을 이용해 자세 보정을 가르치는 법

학습에는 HOT3D 134개, ARCTIC 203개, OakInk2 325개 영상을 쓴다. 물체가 움직이거나 사람이 접촉하는 구간을 추리면 약 74만 4천 프레임이 남고, 그중 97%에 접촉이 있다. ARCTIC의 관절이 있는 물체는 강체인 본체만 추적한다. 학습할 때는 정답 자세에서 최대 18도까지 회전을 틀고, 물체 직경에 비례해 위치를 옮긴다. 이 후보를 정답 자세로 되돌리는 데 필요한 변화량이 학습 목표다. [§§3.5–3.6](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 1](https://arxiv.org/pdf/2612.31204v1#page=12)

두 crop은 가중치를 공유하는 CNN encoder를 각각 통과한다. 두 번째 CNN이 특징을 합치고 두 개의 transformer head가 위치 변화량과 회전 변화량을 예측한다. 자세를 보정하는 refiner는 위치 변화량에 물체 반경을 곱해 더하고, 회전 변화량은 기존 회전의 왼쪽에 곱한다. 따라서 새 위치와 회전은 `t = t_A + r Δt`, `R = ΔR R_A`다. 새 채널에 연결되는 가중치를 0으로 초기화하므로 처음 출력은 사전학습한 FoundationPose와 같다. 기본 모델인 FT-Full은 여기서 파라미터 1,680만 개 전체를 학습한다. [§§3.1–3.4](https://arxiv.org/pdf/2612.31204v1#page=3)

Pose loss는 보정 결과가 정답에 가까워지도록 학습시키며 회전 항의 가중치는 0.1이다. 추가로 계산하는 contact loss에는 **보정한 뒤의 자세**를 쓴다. 이 자세의 역변환을 각 접촉점에 적용해 물체 좌표계로 옮긴 뒤, 128³ 격자에 미리 계산한 signed distance field에서 삼선형 보간으로 표면까지의 거리를 읽는다. 절댓값에서 5 mm를 빼고 0에서 50 mm 사이로 제한한 다음 모든 접촉점에서 평균을 낸다. 예를 들어 보정한 표면에서 12 mm 떨어진 점은 평균을 내기 전에 7 mm만큼 기여한다. 이 평균에 가중치 1을 곱해 pose loss에 더한다. [식 3](https://arxiv.org/pdf/2612.31204v1#page=5) · [식 4](https://arxiv.org/pdf/2612.31204v1#page=15)

학습 샘플의 40%에서는 양쪽 contact map을 0으로 만들고 contact loss도 제외한다. 그래야 시각 정보만 남은 프레임을 다루는 법도 배울 수 있다. Refiner는 배치 크기 32로 AdamW를 10만 스텝 실행해 학습한다. 기존 가중치의 학습률은 0.00002, 새 파라미터는 0.0001이며 BatchNorm 통계량은 고정한다. 입력 접촉점에 교란을 주되 loss에는 깨끗한 접촉점을 유지한 실험도 있다. 주요 결과와 장갑 실험에 쓰인 모델은 이 교란 없이 학습했다. [§3.5](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 6](https://arxiv.org/pdf/2612.31204v1#page=14)

### 집게를 +88 프레임까지 따라가 보면

보정한 자세가 다음 프레임의 후보가 되고, tracker는 새 영상과 그 시점의 접촉점으로 두 지도를 다시 만든다. 이 과정을 영상 구간이 끝날 때까지 반복한다. 시작 자세를 받으면 refiner만 사용한다. 시작 자세가 없을 때는 별도의 scorer가 보정을 마친 후보들의 순위를 매긴다. Scorer는 후보 두 개의 순서를 맞히는 ranking loss로 4만 스텝 학습하며 추론할 때는 접촉점과 표면 사이 거리도 감점에 반영한다. 추적 도중 자세가 틀어졌을 때 자동으로 복구하는 절차는 원문에 명시되지 않았다. [§3.6](https://arxiv.org/pdf/2612.31204v1#page=5)

평가할 때는 물체 모델의 같은 점에 추정 자세와 정답 자세를 각각 적용하고, 두 위치 사이 거리를 점 전체에서 평균 낸다. 이 값이 ADD다. ADD가 직경의 10% 미만인 프레임의 비율을 recall로 보고한다. 집게의 +44 프레임에서 Contact CO.의 ADD는 0.9 cm, FT-Vision은 10.9 cm다. +88 프레임에서는 각각 2.1 cm와 11.5 cm다. 그림에 나온 구간 전체에서 두 모델의 recall은 각각 100%와 0%였다. 그림은 이 구간의 가림 비율을 36%로 표시한다. 아래에서 심한 가림의 효과를 측정할 때는 별도의 기준으로 구간을 골랐다. [Appendix F](https://arxiv.org/pdf/2612.31204v1#page=14) · [Fig. 9](https://arxiv.org/pdf/2612.31204v1#page=16)

같은 그림의 흰 머그잔에서는 오차가 가장 작아도 자세를 놓친다. 손이 잔을 감싸자 초록색 손잡이가 흰색 정답 윤곽과 다른 방향을 가리킨다. 가림 비율이 65%인 이 구간에서 네 모델이 모두 틀어진다. 마지막 프레임의 오차는 Contact CO.가 6.7 cm로 가장 작지만, 끝내 올바른 자세를 되찾지 못했다.

## 검증 결과

### 이미 가려진 시점에서 다시 출발하는 이유

저자들은 평가 프레임 51,994개에서 양손과 물체를 함께 렌더링했다. 물체가 차지하는 픽셀 중 손이 물체보다 앞에 있는 비율이 가림 정도다. 바로 앞에서 물체가 잘 보였다면 tracker는 이미 정확한 자세를 확보한 채 가림 구간에 들어갈 수 있다. 각 프레임을 가림 비율로만 묶으면 이런 이점이 남는다. 저자들은 가려진 동안의 추적 성능을 따로 보기 위해 **모든 프레임에서** 물체의 절반 이상이 손에 가린 상태가 8프레임 이상 이어지는 구간을 골랐다. 각 구간이 시작할 때마다 네 모델을 같은 정답 자세로 초기화했다. [Appendices A–B](https://arxiv.org/pdf/2612.31204v1#page=12)

{% assign result = page.figures[2] %}
{% include paper-figure.html figure=result lang="ko" %}

FT-Vision은 FT-Full과 학습 데이터, 학습 일정, seed가 같지만 학습 내내 접촉 입력을 0으로 두고 contact loss를 쓰지 않는다. 반면 Contact CO. off는 접촉까지 학습한 가중치를 그대로 두고 평가 때만 두 지도를 0으로 만든다. 첫 번째 비교로는 같은 데이터에 fine-tuning한 효과를 통제할 수 있다. 두 번째 비교로는 이미 학습한 모델이 지금 주어진 접촉점에 얼마나 의존하는지 볼 수 있다. [§§4.1–4.2](https://arxiv.org/pdf/2612.31204v1#page=6)

| 오프라인 motion capture · 구간 / 프레임 | 사전학습 원본 | FT-Vision | Contact CO. off | Contact CO. on |
| --- | ---: | ---: | ---: | ---: |
| HOT3D · 3 / 82 | 2.4% | 18.3% | 13.4% | 14.6% |
| ARCTIC · 13 / 263 | 2.7% | 80.6% | 62.4% | 84.0% |
| OakInk2 · 61 / 4,130 | 3.6% | 13.4% | 15.0% | 31.5% |
| 전체 ADD recall · 77 / 4,475 | 3.5% | 17.5% | 17.8% | 34.3% |
| 전체 ADD-S recall · 같은 프레임 | 19.6% | 41.1% | 38.1% | 64.5% |
| 평균 ADD · 같은 프레임 | 11.5 cm | 5.8 cm | 5.7 cm | 3.8 cm |

첫 세 행은 집게 사례와 같은 기준으로 계산한 ADD recall이다. 모든 프레임을 모아 계산하면 FT-Vision 대비 16.8%p 오르고, 구간별로 두 모델의 차이를 구해 평균 내면 18.1%p 오른다. 첫 방식에서는 긴 구간이 결과에 더 크게 반영된다. 논문은 구간별 차이에 대해 +8.8%p에서 +27.3%p까지의 범위를 함께 제시한다. 두 대조군의 17.5%와 17.8%는 서로 가깝다. 평가 시점의 접촉 신호가 사라지면 전체 프레임에서 얻었던 이득도 대부분 사라진다. [Table 5](https://arxiv.org/pdf/2612.31204v1#page=14)

4,475프레임 중 4,130프레임이 OakInk2다. HOT3D 82프레임에서는 오히려 FT-Vision이 접촉 모델보다 3.7%p 높았다. HOT3D 평가 프레임 **전체**에서도 평균 ADD가 2.5 cm에서 4.7 cm로 늘었다. 저자들은 회전 대칭에 가까운 플라스크와 접시에서 원인을 찾았다. 대칭축을 따라 물체를 돌려도 손가락 아래의 표면은 거의 그대로다. ADD-S는 표면에서 가장 가까운 점을 대응점으로 허용하기 때문에 이런 회전의 불이익이 줄어든다. HOT3D에서 물체별로 평균 낸 ADD-S recall은 95.0%에서 97.0%로 올라간다. 플라스크에 인쇄된 특정 표시의 위치가 중요하다면 여전히 회전 오차를 봐야 한다. [§4.3](https://arxiv.org/pdf/2612.31204v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.31204v1#page=13)

### 지도를 0으로 만들면 접촉 경로의 영향도 모두 사라질까?

{% assign variants = page.figures[3] %}
{% include paper-figure.html figure=variants lang="ko" %}

HOT3D에서만 학습한 조건을 보자. FT-Ch는 시각 특징 추출부를 고정하고 첫 층의 새 가중치 3,136개와 head에 붙인 rank-8 LoRA adapter만 학습한다. 합치면 약 9만 3천 개다. 학습에서 제외한 P0015 영상의 ADD recall은 접촉을 끄면 18.5%, 켜면 34.1%다. FT-Full은 접촉을 켰을 때 60.8%에 도달한다. 여기서는 영상 전체를 평가했다. [Fig. 4](https://arxiv.org/pdf/2612.31204v1#page=5) · [Table 4](https://arxiv.org/pdf/2612.31204v1#page=14)

FT-Sep은 별도의 contact encoder와 adapter를 합쳐 20만 5천 개의 파라미터를 학습한다. 두 경로를 합치기 전에 각각의 영상 특징에 contact encoder의 출력을 더한다. Encoder에 학습된 bias가 있으므로 빈 지도를 넣어도 영상 특징에 일정한 값이 더해질 수 있다. P0015에서 학습 때 보지 못한 물체만 평가하면 접촉 입력을 줬을 때 28.8%, 지도를 0으로 만들었을 때 24.7%, encoder 자체를 제거했을 때 14.1%다. 지도를 비우면 현재 접촉점에 대한 의존도를 볼 수 있다. Encoder까지 제거하면 적응 과정에서 학습한 일정한 특징값도 함께 사라진다. [Appendix C](https://arxiv.org/pdf/2612.31204v1#page=12) · [Table 4](https://arxiv.org/pdf/2612.31204v1#page=14)

다른 데이터셋으로 옮기면 순서가 바뀐다. HOT3D만 학습한 모델을 처음 보는 OakInk2 영상 10개의 23개 구간에서 평가하면, 접촉을 켠 FT-Sep은 36.7%, FT-Full은 31.6%다. 세 데이터셋을 모두 학습한 별도 실험에서는 똑같이 320만 샘플을 쓰고도 일곱 채널 모델의 OakInk2 recall이 무작위 초기화에서 27.4%, 사전학습 가중치에서 50.4%였다. 무작위 초기화 실험에서는 학습률도 바꾸고 BatchNorm 통계량도 갱신했다. [Tables 2–3](https://arxiv.org/pdf/2612.31204v1#page=13) · [§4.4](https://arxiv.org/pdf/2612.31204v1#page=6)

### 실제 장갑에서 접촉점을 얻으면 무엇이 달라질까?

Wuji 장갑과 Quest 3 헤드셋을 착용한 사람이 물체 35개를 다룬 영상은 총 40개다. 녹화마다 먼저 물체를 가만히 둔 채 약 20초간 스캔해 mesh를 복원한다. 헤드셋은 약 18 Hz로 stereo RGB를 기록하고 깊이는 오프라인에서 계산한다. 각 장갑에서는 21개 관절의 골격과 촉각 센서의 개별 감지 소자인 taxel의 값이 120 Hz로 들어온다. 저자들은 골격에 MANO를 맞추고 taxel 측정값이 양수인 곳을 접촉으로 판정한다. Motion capture로 학습한 tracker는 장갑에 맞춰 추가 학습하지 않고 이 점들을 입력받았다. [§4.7과 Fig. 8](https://arxiv.org/pdf/2612.31204v1#page=8) · [Appendix F](https://arxiv.org/pdf/2612.31204v1#page=13)

{% assign gloves = page.figures[4] %}
{% include paper-figure.html figure=gloves lang="ko" %}

향수병은 손 안에 거의 다 가려진다. 저자들이 영상에 겹쳐 그린 결과를 보면 시각 정보만 쓴 모델은 손바닥을 따라 미끄러지고, 접촉 모델은 향수병을 따라간다. 기준 궤적은 FoundationPose 계열 tracker가 여러 프레임을 함께 보정해 만든 것이다. 아래 수치는 이 궤적과 얼마나 일치하는지를 나타낸다. 기준 자세에서 시작하면 기준 궤적을 만든 것과 같은 계열인 사전학습 원본 모델에 유리할 수 있다. 세 행 모두 의도적으로 물체를 가린 녹화 6개에서 나온 결과다. [Appendix E](https://arxiv.org/pdf/2612.31204v1#page=13) · [Table 7](https://arxiv.org/pdf/2612.31204v1#page=14)

| 장갑 영상 재생 · 기준 궤적과의 ADD 중앙값 | 사전학습 원본 | FT-Vision | Contact CO. |
| --- | ---: | ---: | ---: |
| 100프레임, 기준 자세로 시작 | 12.1 cm | 8.0 cm | 7.9 cm |
| 같은 구간, 모델마다 초기 자세 추정 | 13.6 cm | 14.3 cm | 7.6 cm |
| 시연 전체, 처음 한 번만 기준 자세 사용 | 19.4 cm | 15.3 cm | 16.3 cm |

초기화 방식을 바꾸자 두 fine-tuning 모델의 차이가 0.1 cm에서 6.7 cm로 커졌다. 시연 전체에서는 순서가 뒤집혔다. 접촉 모델이 FT-Vision보다 기준 궤적에 가장 가까워진 조건은 각 모델이 스스로 초기 자세를 찾고 짧은 구간을 추적할 때였다. 이 사람 손 영상만으로는 절대적인 자세 정확도나 로봇 제어 성능에 미칠 영향을 알 수 없다.

## 추가 분석

필자라면 같은 픽셀에서 렌더링한 표면과 카메라에 보이는 손가락의 깊이가 다를 수 있다는 점을 살려 두 contact map을 따로 유지하겠다. 평가에는 프레임별 오차와 함께 손잡이처럼 과제에 중요한 부분의 방향도 남길 만하다.

**한계(저자).** 잘못된 접촉점은 추정 자세를 물체에서 멀어지게 만들 수 있고, 정확한 접촉점이 주어져도 회전 방향이 하나로 정해지지 않을 수 있다. [§5](https://arxiv.org/pdf/2612.31204v1#page=8)

**확인 제안.** 독립적으로 자세를 측정한 장갑 영상에서 초기값을 고정하고 두 지도를 함께 쓰는 경우와 각각 하나만 쓰는 경우를 비교해, 가려진 동안과 손을 뗀 뒤의 손잡이 끝 위치 오차를 측정한다.

### 관련 논문

- [DOPER가 HOT3D의 RGB keypoint로 6D pose를 추정하는 과정](/paper/p/2611.32846/)에서는 물체를 찾고 후보의 순위를 매기는 단계까지 평가한다. 여기서 다룬 motion capture 구간은 시작 자세가 주어진다.
- [MT-HOI가 영상, 장갑 압력, motion capture를 함께 보고 접촉 구간을 표시하는 방법](/paper/p/2612.07365/)을 보면 거리 기준만으로 접촉 시점을 정할 때 놓칠 수 있는 정보가 드러난다.
- [DexGS가 FoundationPose로 움직이는 머그잔을 따라 로봇 손의 접근 방향을 바꾸는 과정](/paper/p/2612.18062/)은 추적 오차가 다음 제어 명령에 전달될 수 있는 지점을 보여 준다.
