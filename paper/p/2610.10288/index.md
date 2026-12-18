---
layout: paper-brief
nav_exclude: true
section: paper
title: "TouchScale: 500 Hours of Human Vision and Touch for Visual-Tactile Learning"
description: "TouchScale uses 500 hours of human video and hand pressure data to learn how contact changes. Across four real robot tasks, success rose from 22.5% to 57.5%."
paper_id: arxiv:2610.10288
permalink: /paper/p/2610.10288/
comment_id: paper-2610.10288
date: 2026-12-10
last_modified_at: 2026-12-18
published_on: 2026-10-07
language: en
comments: true
authors: [Dayou Li, Hao Wang, Qianqian Yang, Zihao Zhu, Haoquan Fang, Ziyao Zeng, Yan Han, Zihan Wang, Yan Wang, Baoru Huang, Dilin Wang, Kenji Shimada, Yiyue Luo, Manling Li, Teresa Lv, Mustafa Mukadam, Rakesh Ranjan, Ruohan Zhang, Qi He, Changliu Liu, Xu Chen, Marco Pavone, Bangya Liu, Jiachen Li, Masayoshi Tomizuka, Zhiwen Fan]
affiliations: [Texas A&M University, Google DeepMind, Carnegie Mellon University, Stanford University, Yale University, Microsoft, Overfit Lab, NVIDIA, University of Liverpool, Meta, University of Washington, Northwestern University, Sony, Georgia Institute of Technology, "University of California, Berkeley"]
venue: arXiv preprint
paper_version: v4
paper_url: https://arxiv.org/abs/2610.10288v4
aliases: [TouchScale]
resource_links:
  - label: Project and rollout videos
    url: https://touch-scale.github.io/
  - label: Dataset
    url: https://huggingface.co/datasets/2077AIDataFoundation/TouchScale
  - label: Code
    url: https://github.com/phai-lab/touchscale
summary: "TouchScale pairs 500 hours of people handling objects with pressure measurements across both hands. With the same starting checkpoint and robot demonstrations, adding this human mid-training stage increased successes on an xArm6 with a Revo 2 hand from 18 to 46 in 80 trials per policy."
summary_ko: "TouchScale은 사람이 물체를 조작한 500시간의 영상에 양손의 pressure map을 짝지었다. 같은 checkpoint에서 출발해 이 기록으로 접촉 변화를 먼저 예측하게 한 policy는 xArm6와 Revo 2 손을 쓰는 실험에서 80회 중 46회 성공했다. 곧바로 같은 로봇 시연으로 학습한 조건은 18회였다."
paper_format: dataset
paper_tags: [domain.robotics, domain.computer-vision, topic.robot-learning, topic.representation-learning, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.dataset, artifact.dataset-release]
featured_tags: [datasetname.touchscale, signal.pressure-map, cameraview.egocentric, transfer.cross-embodiment-transfer, metric.real-robot-success-rate]
conditions:
  - label: "TouchScale human capture · 500 hours of egocentric and wrist video, pressure gloves on both hands"
    source: "Sections 3.1–3.2, Figs. 1–3 and 9, Appendix B"
    tags: [datasetname.touchscale, resourcerole.introduced, embodiment.wearable, datasource.real-world-data, datasource.human-demonstrations, datasource.human-video, dataunit.episode, annotation.language-instruction, alignment.time-synchronized, alignment.paired, dataquality.coverage, dataquality.diversity, task.pouring, task.folding, task.insertion, task.wiping, task.tool-use]
    sensors:
      - [modality.touch, signal.pressure-map, granularity.per-taxel, granularity.whole-hand, site.fingertip, site.finger-link, site.palm, origin.measured, stage.data-collection]
      - [modality.rgb-d, cameraview.head-camera, cameraview.egocentric, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, stage.data-collection]
  - label: "TouchScale public dataset card · 100-hour release and object meshes · account terms for file access"
    source: "Official dataset card, Overview, Dataset at a Glance and Sensors and Modalities, accessed 2026-12-10"
    tags: [datasetname.touchscale, resourcerole.introduced, access.gated-access, dataunit.episode]
  - label: "TouchScale quality control · blind wrist-video check for missing glove responses followed by tactile verification"
    source: "Section 3.2, Fig. 10 and Appendix C"
    tags: [datasetname.touchscale, family.vlm, dataquality.missingness, dataquality.label-quality, dataunit.episode]
  - label: "TouchAnything trained on TouchScale · zero-shot vision-to-touch transfer to EgoTactile and scaling"
    source: "Section 4.1, Table 2, Fig. 4, Appendix A"
    tags: [datasetname.touchscale, resourcerole.training-source, protocol.offline-evaluation, taskgen.force-estimation, exposure.zero-shot, unseen.unseen-sensor-model, alignment.cross-sensor, dataquality.transfer-evaluation, dataquality.data-scaling]
  - label: "TouchAnything trained on EgoTouch · size-matched source comparator, same unseen EgoTactile sensor"
    source: "Section 4.1 and Table 2"
    tags: [methodrole.baseline, protocol.offline-evaluation, ablation.data-matched, alignment.cross-sensor, exposure.zero-shot, unseen.unseen-sensor-model]
  - label: "Hiera-B visual encoder · TouchScale tactile pretraining, linear probe or fine-tuning on three action recognition benchmarks"
    source: "Section 4.2 and Table 3"
    tags: [datasetname.touchscale, resourcerole.training-source, family.vision-encoder, trainstage.pretraining, taskgen.classification, taskgen.representation-probing, protocol.offline-evaluation, dataquality.downstream-utility]
  - label: "Hiera-B source comparators · OpenTouch, FEEL or EgoTouch, same starting weights, objective, schedule and budget"
    source: "Section 4.2 and Table 3"
    tags: [methodrole.baseline, family.vision-encoder, trainstage.pretraining, taskgen.classification, taskgen.representation-probing, protocol.offline-evaluation, ablation.compute-matched]
  - label: "Human action-free mid-training for N0-VTLA · future tactile change across 50 frames"
    source: "Section 4.3 and Appendix E.2, Eq. 22"
    tags: [datasetname.touchscale, resourcerole.training-source, datasource.human-demonstrations, methodrole.proposed-method, family.vla, lineage.pretrained, adapt.frozen-backbone, objective.contrastive-learning, objective.reconstruction, learning.self-supervised-learning, transfer.cross-embodiment-transfer, release.training-code, repro.hyperparameters]
    sensors:
      - [modality.touch, site.palm, site.fingertip, site.finger-link, signal.pressure-map, origin.measured, use.training-target, stage.training-only]
  - label: "N0-VTLA tactile encoder in human mid-training · frozen DINOv2-B plus a trained projection"
    source: "Appendix E.2, Tactile input encoding"
    base_model: modelname.dinov2
    tags: [datasetname.touchscale, methodrole.proposed-method, lineage.vision-encoder, family.tactile-encoder, adapt.frozen-backbone]
  - label: "Released N0-VTLA checkpoint · direct robot post-training · xArm6 with a gloved Revo 2, 20 trials per task"
    source: "Section 4.3, Fig. 5, Table 4 and Appendix E.2"
    tags: [methodrole.baseline, family.vla, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, datasource.robot-demonstrations, collectionmethod.teleoperation, trainstage.post-training, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.action-chunking, task.pick-and-place, task.wiping, metric.success-rate]
    sensors:
      - [modality.touch, signal.pressure-map, site.fingertip, site.finger-link, site.palm, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb-d, cameraview.external-camera]
      - [cameraview.wrist-camera]
  - label: "N0-VTLA with TouchScale mid-training · same xArm6 and gloved Revo 2, matched robot demonstrations and evaluation"
    source: "Section 4.3, Fig. 5, Table 4, Fig. 6a and Appendix E.2"
    tags: [datasetname.touchscale, family.vla, transfer.cross-embodiment-transfer, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, datasource.robot-demonstrations, collectionmethod.teleoperation, trainstage.post-training, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, execution.action-chunking, task.pick-and-place, task.wiping, dataquality.data-scaling, metric.success-rate]
    sensors:
      - [modality.touch, signal.pressure-map, site.fingertip, site.finger-link, site.palm, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb-d, cameraview.external-camera]
      - [cameraview.wrist-camera]
  - label: "Future-touch retrieval on recorded robot trajectories · checkpoint evaluated before robot post-training"
    source: "Fig. 6b, Table 5 and Appendix D"
    tags: [datasetname.touchscale, family.vla, taskgen.retrieval, protocol.offline-evaluation, datasource.robot-demonstrations, dataquality.transfer-evaluation]
figures:
  - image: /paper/p/2610.10288/images/touchscale-wringing-wearable.webp
    alt:
      en: "Wearable cameras and pressure gloves beside three synchronized views of a person grasping, wringing and releasing a wet cloth."
      ko: "착용식 camera와 pressure glove, 젖은 천에 손을 대기 전부터 비틀고 놓은 뒤까지의 동기화된 영상·양손 측정값."
    caption:
      en: "Read down each time column to pair the head and wrist views with the two pressure maps. Colored finger and palm patches appear during wringing at 6.0 s. The maps are dark before contact at 0.7 s and after release at 8.7 s."
      ko: "한 시점의 열을 따라 내려가면 head·wrist view와 양손 pressure map을 짝지을 수 있다. 6.0초에 천을 비틀 때 손가락과 손바닥 일부에 색이 나타난다. 접촉 전 0.7초와 놓은 뒤 8.7초에는 두 map이 어둡다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2610.10288v4#page=5
  - image: /paper/p/2610.10288/images/touchscale-robot-tasks.webp
    alt:
      en: "Gloved Revo 2 hand on an xArm6, teleoperation equipment and four tasks involving soft objects, a bottle cap, a test tube and a whiteboard."
      ko: "xArm6에 연결한 glove 착용 Revo 2 손, teleoperation 장비, 물체 분류·병뚜껑 제거·시험관 이동·화이트보드 닦기 과제."
    caption:
      en: "The operator wears the motion-capture gloves at lower left to collect robot demonstrations. The hand that senses contact during a rollout is the gloved robot hand above. The right panels show what must be sorted, removed, transferred or wiped."
      ko: "왼쪽 아래의 motion-capture glove는 사람이 로봇 시연을 수집할 때 착용한다. Rollout 중 접촉을 측정하는 쪽은 그 위 사진의 glove를 낀 로봇 손이다. 오른쪽은 각각 분류할 물체, 빼낼 뚜껑, 옮길 시험관, 닦을 표면을 보여준다."
    locator: Fig. 5
    source: https://arxiv.org/pdf/2610.10288v4#page=9
---

## At a Glance

- **Problem.** A head camera can show someone twisting a wet cloth while the pressure under their fingers stays hidden. Combining small tactile datasets introduces changes in gloves, coverage and collection procedure whenever the amount of data grows.
- **Contribution.** TouchScale records 500 hours of human manipulation with one wearable setup, synchronizing head RGB-D and two wrist views with 880 pressure-sensing cells on each hand across roughly 87,000 episodes.
- **Novelty.** The robot policy can learn from a human example by predicting how tactile contact will change 50 frames ahead. This gives the predictor a training target even though the person supplies no robot action commands.
- **Evidence.** After the same 50 robot demonstrations per task, adding human mid-training raised average real-world success from 22.5% to 57.5% across four tasks. An independent offline test on an unseen glove also favored TouchScale at matched training duration.
- **Limitation.** The physical trials use one xArm6 and one BrainCo Revo 2 hand wearing the same glove type as the people. The contribution of synchronized touch within the extra mid-training remains to be isolated.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Collection and Coverage

What does one of those 500 hours teach a model? Consider the wet cloth in Figure 2. At 0.7 seconds the participant’s hands flank the cloth and both pressure maps are dark. At 6.0 seconds both hands are wringing it. The head camera shows the arms drawn together, the two wrist views look into the grasp, and patches light up along several fingers on both hands. At 8.7 seconds the participant has let go and the patches have disappeared. The cloth remains in the camera’s field of view across all three moments. A model trained on video can see which task is underway. Pairing each frame with two hand maps supplies a target for predicting which surfaces are actually bearing load at that moment. [Fig. 2](https://arxiv.org/pdf/2610.10288v4#page=5)

Each colored patch spans some of the 880 *taxels*, or individual pressure-sensing cells, in one Tachin Glove. The sensing areas extend from fingertips to the palm, so a wrapped grasp can leave signals at several places on one hand. A cell measures 1.5 × 1.5 mm. The paper specifies a normal-pressure range of 0.2–30 N/cm² and a resolution of 0.05 N/cm². The head-mounted Orbbec Gemini 345Lg records 1280 × 720 RGB and 640 × 480 depth at 30 Hz. The two wrist-mounted RealSense D405 cameras each record 1280 × 720 RGB at 30 Hz. Depth gives the surrounding geometry and the wrist cameras offer a second line of sight when the participant’s hands obscure the cloth. The original streams retain their timestamps, which lets a reader align camera frames with samples from the independently acquired gloves. [Section 3.1](https://arxiv.org/pdf/2610.10288v4#page=4) · [Appendix B](https://arxiv.org/pdf/2610.10288v4#page=17) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

Silence in a glove has two possible explanations already visible in this short sequence. A hand can be clear of the object, or a sensor can fail while that hand is working. The quality-control procedure first gives Gemini 3.7 Flash the corresponding wrist video at two frames per second and withholds the pressure readings. It marks grasps, releases, visibly engaged fingers and intervals in which the hand appears free. The pipeline then opens the tactile recording and checks each hand against this independent account. An entirely silent hand during confirmed object interaction warrants rejection. An entirely silent hand that never touched the object can be a valid recording. [Section 3.2](https://arxiv.org/pdf/2610.10288v4#page=6) · [Fig. 10 and Appendix C](https://arxiv.org/pdf/2610.10288v4#page=18)

Suppose two fingers visibly grip the cloth but both pressure traces stay below the normalized response threshold of 0.03. The pipeline checks the rest of the episode. If every finger visibly engaged in that grasp stays silent for the whole episode and at least two such fingers are involved, the pipeline rejects the recording. One persistently silent finger without that corroboration goes to human review. A finger that responds during another grasp leaves the local silence ambiguous. Only thumb, index, middle and ring finger enter this missing-finger decision because the wrist view gives weaker evidence about the little finger and palm. After release, the question changes. Activity lasting at least 0.3 seconds in an apparently contact-free interval becomes a noise candidate. The system revisits up to five candidates using the synchronized wrist clip and tactile display together. Confirmed noise is logged separately. The episode takes the more severe of its two hand-level decisions. These rules explain how the illustrated sequence would be examined. Figure 2 supplies no quality-control verdict for this particular example. [Appendix C](https://arxiv.org/pdf/2610.10288v4#page=18) · [Noise decisions](https://arxiv.org/pdf/2610.10288v4#page=19)

The full collection varies what people handle as well as where they handle it. The authors report 1,964 task descriptions, more than 1,500 objects and over 800 scene configurations in nine broad settings. A repeated instruction can yield a different object position, grip, pressing sequence or timing. For instance, a person pipetting liquid can concentrate contact on a few fingers, whereas twisting the cloth brings both hands into play. The same glove geometry makes those patterns comparable across episodes. The public dataset card checked on December 10, 2026 describes a 100-hour release with 15,324 episodes and 929 tasks, subject to Hugging Face access terms. It documents normal and tangential arrays in the files. The paper’s policy experiment uses the normal channel. Both the recorded channel and the part of the collection available to a reader matter when reproducing that experiment. [Fig. 3](https://arxiv.org/pdf/2610.10288v4#page=6) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22) · [Dataset card](https://huggingface.co/datasets/2077AIDataFoundation/TouchScale)

A wringing sequence can supply many training pairs. N0-VTLA associates the nearest timestamp in each of three RGB streams and two tactile streams with each tick of a 30 Hz timeline. At time *t*, the model receives visual and language context plus the change in tactile input since the episode began. The training target is the difference between the reading 50 frames later and the reading at *t*. For example, on this timeline a sample at 6.0 seconds would look forward to about 7.67 seconds. That calculation illustrates the horizon. The photograph at 8.7 seconds shows the eventual release, about a second beyond this sample’s target. [Fig. 2](https://arxiv.org/pdf/2610.10288v4#page=5) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

To obtain model inputs, the authors normalize each of 15 pad readings per hand using a baseline for that pad and a scale shared by pads in that task, estimated on training data. They render the pad layout as a 224 × 224 grayscale tactile image and mirror the left hand into the same orientation as the right. A frozen DINOv2-B and a trainable projection encode each hand into ten tokens. With the two hands as context, the predictor produces five latent tokens for the expected future change. A target branch encodes the measured future change and averages the available hand views. A symmetric contrastive loss pairs each prediction with its own target among the examples in the batch, and an auxiliary head reconstructs an 8 × 8 map using an L1 loss weighted by 0.5. The target branch stops the gradient. The trainable projection, predictor and reconstruction head can therefore learn from a human grasp while the vision–language–action backbone stays frozen. Robot action supervision enters later. [Appendix E.2, Eq. 22](https://arxiv.org/pdf/2610.10288v4#page=22)

## Validation

The decisive robot comparison starts with the same released N0-VTLA checkpoint on both sides. One copy goes directly to robot post-training. The other first completes the human visual–tactile stage just described. Both then receive the same 50 teleoperated demonstrations per task under the same processing and optimization protocol. The operator uses a VR headset, two trackers and motion-capture gloves. During a rollout it is the robot’s own Revo 2 hand on the xArm6 that wears the tactile glove. It uses the same glove type and image rendering as the human data, with normalization fitted to robot demonstrations. An external RGB-D camera and a wrist camera observe the task. N0-VTLA uses visual context, the instruction, robot state and touch to predict actions, with the action expert conditioned on the anticipated tactile change over the next action chunk. [Section 4.3](https://arxiv.org/pdf/2610.10288v4#page=8) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

{% assign robot_figure = page.figures[1] %}
{% include paper-figure.html figure=robot_figure lang="en" %}

For each policy, the authors varied the initial configurations of objects and targets and ran 20 trials on each of four tasks. The counts below follow from the percentages and the stated denominator. On the wipe task, making initial contact with the whiteboard still leaves a marked area to erase. The baseline sequences in Figure 12 show that the robot can reach the board yet fail to complete the task. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9) · [Figs. 11–12](https://arxiv.org/pdf/2610.10288v4#page=21)

| Physical task and completion condition | Direct robot post-training | Human mid-training, then robot post-training |
| --- | ---: | ---: |
| Soft/Hard Sorting · identify the soft object by interacting with it and place it at the target | 2/20 (10%) | 12/20 (60%) |
| Bottle-Cap Removal · pick up the cap and deposit it in the target container | 8/20 (40%) | 14/20 (70%) |
| Test-Tube Transfer · move the tube to a different slot in the rack | 6/20 (30%) | 12/20 (60%) |
| Whiteboard Wipe · keep the cloth against the board and erase the marked area | 2/20 (10%) | 8/20 (40%) |
| All four tasks | **18/80 (22.5%)** | **46/80 (57.5%)** |

Adding TouchScale mid-training raised the number of successful trials from 18 of 80 to 46 of 80 with the same 50 robot demonstrations per task. That is 28 more completions and a gain of 35 percentage points. Sorting accounts for ten additional completions. Wiping, which requires contact to continue after the first touch, still fails on 12 of the 20 trials with mid-training. Equal denominators make the four-task mean equal to the pooled rate, and each additional success changes an individual task’s rate by five points. Table 4 supplies neither uncertainty intervals nor a run-by-run matched design. Its control measures the effect of adding the entire human mid-training stage. A comparison using the same images and extra optimization time with tactile timing shuffled would be needed to quantify the value of correct visual–tactile alignment. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9)

The authors also vary the amount of human mid-training data within this one capture pipeline. At 0%, 20%, 40%, 60%, 80% and 100% of TouchScale, robot success is 22.5%, 30.0%, 32.5%, 50.0%, 50.0% and 57.5%. The equal scores at 60% and 80% matter when interpreting the trend. A second curve measures an offline retrieval problem *before* robot post-training. A prediction succeeds if the encoded future tactile change from its own sample ranks among the ten nearest candidates by cosine similarity. On 5,469 sampled observations from 55 robot episodes, accuracy rises from 0.18% without human mid-training to 2.87% with 20% and 3.31% with all the human data. This is the split later used for robot training. On the separate 13-episode validation split, the endpoints are 0.62% and 4.17%. After robot post-training the correlation between per-step tactile and action prediction errors is weak even with TouchScale (*r* = 0.119). These measurements locate a change in the tactile predictor but do not determine which individual robot actions it improved. [Fig. 6 and Section 4.3](https://arxiv.org/pdf/2610.10288v4#page=10) · [Appendix D and Table 5](https://arxiv.org/pdf/2610.10288v4#page=20)

The unseen-sensor result comes from a separate offline experiment. TouchAnything is trained on native glove layouts and tested on EgoTactile with no adaptation. To compare gloves of different densities, the authors pool predictions and observations into twelve anatomical regions. A taxel counts as active above 10% of the sequence maximum for ground truth, and a region counts as touching when more than 20% of its taxels are active. Contact IoU measures how often predicted and measured contact overlap in time. At roughly equal source durations, training on 16.2 hours of EgoTouch yields 0.134, and training on about 16 hours of TouchScale yields 0.181. A separate within-TouchScale scaling test goes from 0.311 with 50 hours to 0.383 with 500. The jump from 0.134 to 0.383 therefore includes a change in both source and duration. Finally, tactile prediction can pretrain an ordinary visual encoder. With Hiera-B initialization, objective, schedule and training budget fixed, TouchScale achieves average action classification accuracy of 24.45% under a linear probe and 49.62% under end-to-end fine-tuning across MECCANO, Something-Something V2 and Ego-Exo4D. The strongest other source, OpenTouch, reaches 22.97% and 48.28%. These are video recognition scores. The physically executed outcomes appear in the robot table above. [Table 2 and Fig. 4](https://arxiv.org/pdf/2610.10288v4#page=7) · [Table 3](https://arxiv.org/pdf/2610.10288v4#page=8) · [Appendix A](https://arxiv.org/pdf/2610.10288v4#page=14)

## Further Analysis

Predicting the change between two measured contact maps gives a human demonstration a usable target before a robot action space is chosen. Reusing the glove on the robot makes that human-to-robot test particularly interpretable, while the twelve-region EgoTactile evaluation answers a different question about transfer across sensors. [Section 4](https://arxiv.org/pdf/2610.10288v4#page=7) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

**Proposed check.** Train aligned-touch and time-shuffled-touch variants on the same human sequences with the same update budget, then give each the same robot demonstrations and compare sorting and wiping separately across repeated runs. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9)

### Related Papers

- [How TouchHub transfers glove signals to robot fingertips](/paper/p/2612.07347/)
- [How MT-HOI aligns human motion, touch and first-person video](/paper/p/2612.07365/)
- [How DexFIT transfers motion and pressure from a glove](/paper/p/2612.10136/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 머리에서 찍은 영상에는 사람이 젖은 천을 비트는 모습이 보인다. 손가락 아래의 압력이 어디에서 얼마나 달라지는지는 보이지 않는다. 작은 tactile dataset을 합쳐 규모를 늘리면 장갑과 수집 방식까지 함께 달라진다.
- **기여.** TouchScale은 같은 wearable setup으로 사람의 물체 조작 500시간, 약 8만 7천 episode를 기록했다. 머리의 RGB-D와 양 손목 영상을 손마다 880개 taxel이 측정한 압력과 동기화했다.
- **핵심 설계.** 지금의 영상과 접촉으로 50 frame 뒤 tactile signal의 변화를 예측하게 한다. 사람의 동작을 로봇 명령으로 바꾸는 작업 없이도 predictor가 배울 target이 생긴다.
- **검증.** 같은 로봇 시연을 과제당 50개 사용했을 때 사람 데이터로 mid-training한 조건의 실물 평균 success rate는 22.5%에서 57.5%로 올랐다. 별도의 미학습 glove 평가에서도 학습한 시간을 맞췄을 때 TouchScale의 contact IoU가 높았다.
- **한계.** 실물 평가는 xArm6 한 대와 BrainCo Revo 2 손으로 수행했고, 로봇 손에는 사람과 같은 종류의 tactile glove를 끼웠다. 추가 mid-training의 효과 중 동기화된 touch 자체가 차지하는 몫은 후속 비교가 필요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 데이터 수집과 범위

사람이 젖은 천 한 장을 짜는 장면에서 무엇을 배울 수 있을까? Figure 2의 첫 장면은 0.7초다. 양손이 천 양옆에 놓여 있고 왼손과 오른손의 pressure map은 모두 어둡다. 6.0초에 두 손으로 천을 비틀면 머리 영상에는 두 팔이 모이는 모습이, 손목 영상에는 천을 쥔 부위가 보인다. 같은 시각에 양손 여러 손가락을 따라 색이 나타난다. 8.7초에 손을 놓자 색이 사라진다. 천은 세 시점 모두 카메라 안에 있다. 이 물체로 무슨 일을 하는지 알아맞히려는 모델에는 영상이 단서가 되고, 바로 지금 손의 어느 면에 하중이 걸리는지 알아맞히려는 모델에는 같은 시각의 두 pressure map이 답이 된다. [Fig. 2](https://arxiv.org/pdf/2610.10288v4#page=5)

Pressure map의 한 지점에 해당하는 작은 감지 소자를 *taxel*이라 한다. 한쪽 Tachin Glove에는 1.5 × 1.5 mm 크기의 taxel 880개가 손끝부터 손바닥까지 분포한다. 천을 감아 쥐면 한 손 안에서도 여러 영역의 반응을 읽을 수 있다. 논문이 명시한 normal pressure 측정 범위는 0.2–30 N/cm², 분해능은 0.05 N/cm²다. 머리의 Orbbec Gemini 345Lg는 1280 × 720 RGB와 640 × 480 depth를 30 Hz로 기록한다. 두 손목의 RealSense D405는 각각 1280 × 720 RGB를 30 Hz로 기록한다. Depth에는 작업대와 물체의 기하가 담기고, 손이 천을 가리기 시작하면 손목에서는 같은 접촉 부위를 다른 방향으로 볼 수 있다. 원본은 stream별 timestamp를 보존하므로 별도로 측정한 glove 신호와 카메라 frame을 시각을 기준으로 다시 짝지을 수 있다. [Section 3.1](https://arxiv.org/pdf/2610.10288v4#page=4) · [Appendix B](https://arxiv.org/pdf/2610.10288v4#page=17) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

같은 검은 pressure map이라도 천에 손을 대기 전과 천을 쥔 도중에는 의미가 다르다. 수집한 데이터의 품질을 판정할 때는 어느 손가락에 반응이 있어야 할지 먼저 정해야 한다. 저자들은 Gemini 3.7 Flash에 해당 손목 영상만 초당 2 frame으로 보여준다. 모델은 압력 기록을 보기에 앞서 물체를 잡고 놓는 구간, 실제로 닿는 것이 보이는 손가락, 물체에서 떨어진 구간을 표시한다. 이때 만든 관찰 결과를 압력과 맞춰 본다. 한 손이 episode 내내 조용하고 영상에서도 물체를 다루지 않았다면 정상적인 기록일 수 있다. 영상에서 그 손이 물체를 다루는 것이 확인됐는데 손 전체의 신호가 끝까지 없으면 해당 기록을 탈락시킨다. [Section 3.2](https://arxiv.org/pdf/2610.10288v4#page=6) · [Fig. 10과 Appendix C](https://arxiv.org/pdf/2610.10288v4#page=18)

가령 천을 잡은 두 손가락이 영상에는 보이는데 두 압력 신호가 모두 정규화한 역치 0.03에 못 미쳤다고 하자. 그 순간만 보고 결정하지 않고 episode 전체에서 해당 손가락이 한 번이라도 반응했는지 확인한다. 한 번의 grasp에서 접촉이 보인 손가락이 둘 이상이고 그 손가락 모두가 episode 끝까지 반응하지 않으면 기록을 탈락시킨다. 한 손가락만 끝까지 무응답이면 사람이 검토한다. 같은 손가락이 다른 grasp에서 반응했다면 이번 접촉의 무응답은 센서 고장으로 단정하기 어렵다. 손가락 수준의 이 검사는 손목 영상에서 상태를 판별하기 쉬운 엄지·검지·중지·약지에 적용한다. 소지와 손바닥은 압력을 기록하되 이 판정에서 제외한다. 반대로 천을 놓은 뒤의 무접촉 구간에 0.3초 이상 반응이 지속되면 noise 후보가 된다. 최대 다섯 후보에 대해 손목 영상과 tactile 시각화를 함께 보고 실제로는 무언가에 닿았는지 다시 확인한다. 확인한 noise는 따로 기록하고, episode 판정은 양손의 등급 중 더 심한 쪽을 따른다. 위 사례는 Figure 2에 관찰된 동작에 검사 규칙을 적용한 설명이다. 저자들은 해당 episode가 받은 판정을 그림에 제시하지 않았다. [Appendix C](https://arxiv.org/pdf/2610.10288v4#page=18) · [Noise 판정](https://arxiv.org/pdf/2610.10288v4#page=19)

전체 수집에는 9개 상위 환경, 800가지가 넘는 장면 구성, 물체 1,500개 이상, task description 1,964개가 포함된다. 같은 지시를 수행할 때도 물체의 위치와 방향을 바꾸고, 참여자가 손을 뻗는 경로나 파지 방식도 달라진다. 피펫을 누르는 손가락의 국소 접촉과 천을 짜는 양손의 접촉은 서로 다른 작업에서 얻어도 같은 glove 배치 위에서 읽을 수 있다. 공개 범위에는 별도의 기준이 있다. 2026년 12월 10일 프로젝트가 연결한 Hugging Face 카드는 접근 조건에 동의하면 이용하는 공개분을 **100시간, 15,324 episode, 929 task**로 명시한다. 카드의 파일 명세에는 taxel별 normal 성분과 tangential 성분이 함께 있다. 논문에서 로봇 policy 학습에 실제로 사용한 것은 normal 채널이다. [Fig. 3](https://arxiv.org/pdf/2610.10288v4#page=6) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22) · [공식 dataset card](https://huggingface.co/datasets/2077AIDataFoundation/TouchScale)

천을 짠 episode 하나에서도 시간에 따라 여러 학습 쌍을 뽑을 수 있다. N0-VTLA의 mid-training에서는 30 Hz 시간축의 각 시각에 가장 가까운 세 RGB stream과 양손 tactile sample을 연결한다. 시각 *t*의 predictor에는 영상·언어 맥락과 episode 시작 이후 달라진 촉각이 입력된다. 여기에 짝짓는 target은 *t*에서 50 frame 더 지난 순간의 촉각과 현재 촉각의 차이다. 가령 6.0초를 입력으로 뽑는다면 이 시간축에서 target을 읽을 때는 약 7.67초다. 이는 50 frame의 의미를 계산한 예다. Figure 2의 8.7초 사진은 결국 손을 놓았다는 것을 보여주며, 두 사진의 간격과 학습 horizon은 다르다. [Fig. 2](https://arxiv.org/pdf/2610.10288v4#page=5) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

한 손의 입력을 만드는 과정에서는 15개 pad별 baseline과 해당 task의 pad들이 공유하는 scale을 training split에서 정하고 고정한다. 정규화한 값을 물리 배치에 맞춰 224 × 224 grayscale tactile image로 옮기고 왼손은 뒤집어서 오른손과 방향을 맞춘다. Freeze한 DINOv2-B와 학습하는 projection을 지나면 한 손당 10개 token이 나온다. 양손의 token을 함께 본 predictor가 미래 접촉 변화를 요약하는 latent token 5개를 출력한다. 실제로 관측된 미래와 현재의 차이도 같은 encoder에 넣고 사용 가능한 손의 표현을 평균해 target을 만든다. Symmetric contrastive loss는 같은 batch 안에서 각 예측이 자기 sequence의 미래 target과 짝을 이루도록 학습한다. 보조 head는 8 × 8 해상도에서 미래 촉각 변화를 복원하고 가중치 0.5의 L1 loss를 받는다. Target branch에는 stop-gradient를 걸고, tactile projection·predictor·reconstruction head를 갱신하는 동안 vision–language–action backbone은 고정한다. 이 단계에서는 어느 손가락 관절을 몇 도 움직일지에 대한 사람의 action label이 필요 없다. 로봇 action에 대한 supervision은 이후 로봇 시연이 제공한다. [Appendix E.2, Eq. 22](https://arxiv.org/pdf/2610.10288v4#page=22)

## 검증 결과

실물 비교의 출발점은 양쪽 모두 같은 공개 N0-VTLA checkpoint다. 한쪽은 곧바로 robot post-training을 하고, 다른 쪽은 위의 사람 데이터로 visual–tactile mid-training을 먼저 한다. 이후에는 같은 teleoperation 시연을 과제당 50개씩 쓰고 전처리와 optimization 절차도 맞춘다. 시연을 수집하는 사람은 VR headset, tracker 두 개와 motion-capture glove를 착용한다. 실제 rollout 중 촉각을 읽는 쪽은 xArm6에 연결된 BrainCo Revo 2 손이다. 사람 데이터와 같은 종류의 tactile glove를 끼우고 같은 방식으로 이미지를 만들되 normalization 통계는 로봇 시연에서 다시 구한다. 외부 RGB-D와 손목 카메라가 작업을 관찰한다. N0-VTLA는 시각·언어 지시·robot state·촉각을 입력받고, 다음 action chunk 동안 예상되는 촉각 변화의 token을 action expert에 넣어 움직임을 예측한다. [Section 4.3](https://arxiv.org/pdf/2610.10288v4#page=8) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

{% assign robot_figure = page.figures[1] %}
{% include paper-figure.html figure=robot_figure lang="ko" %}

저자들은 물체와 목표의 초기 배치를 달리하면서 네 과제를 policy당 각각 20회 수행했다. 아래 성공 횟수는 Table 4의 백분율과 이 분모로 환산했다. 화이트보드 과제에서는 보드에 처음 천을 댄 시점에도 지워야 할 표시가 남아 있다. 실제로 Figure 12의 baseline은 보드에 접촉을 시작하고도 닦기를 끝내지 못한다. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9) · [Figs. 11–12](https://arxiv.org/pdf/2610.10288v4#page=21)

| 실물 과제와 완료 조건 | Robot post-training만 | 사람 mid-training 후 robot post-training |
| --- | ---: | ---: |
| Soft/Hard Sorting · 접촉해 부드러운 물체를 찾아 목표 위치에 놓기 | 2/20 (10%) | 12/20 (60%) |
| Bottle-Cap Removal · 병뚜껑을 집어 목표 용기에 넣기 | 8/20 (40%) | 14/20 (70%) |
| Test-Tube Transfer · 시험관을 들어 rack의 다른 칸으로 옮기기 | 6/20 (30%) | 12/20 (60%) |
| Whiteboard Wipe · 천으로 보드와 접촉을 유지하면서 표시 지우기 | 2/20 (10%) | 8/20 (40%) |
| 네 과제 합계 | **18/80 (22.5%)** | **46/80 (57.5%)** |

과제당 로봇 시연 50개를 동일하게 사용했을 때 TouchScale mid-training을 추가하면 실물 성공 횟수가 80회 중 18회에서 46회로 늘었다. 성공은 28회 늘었고 success rate의 차이는 35%p다. 그중 10회는 재료 분류에서 늘었다. 접촉을 유지해야 하는 닦기는 mid-training을 거친 조건에서도 20회 중 12회 실패했다. 과제별 분모가 같아서 네 success rate의 평균을 내든 전체 성공 횟수를 80으로 나누든 결과는 같다. 개별 과제에서는 한 번의 성공이 5%p에 해당하며 Table 4는 신뢰구간이나 두 조건에서 시도별 초기 배치를 일대일로 대응시켰는지 보고하지 않는다. 이 실험의 차이는 사람 데이터를 사용한 추가 학습 단계 전체에 해당한다. 촉각을 영상과 정확히 맞춘 효과를 따로 추정하려면 같은 영상과 학습량을 두고 tactile frame의 시간 대응만 바꾼 조건이 필요하다. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9)

사람 데이터를 늘려 가는 비교에서는 수집 장비와 절차를 고정한다. TouchScale의 0%, 20%, 40%, 60%, 80%, 100%를 쓰면 실물 success rate는 각각 22.5%, 30.0%, 32.5%, 50.0%, 50.0%, 57.5%다. 전체 추세는 올라가지만 60%와 80%의 값은 같다. 다른 곡선은 robot post-training **전**에 기록된 로봇 trajectory에서 푸는 offline retrieval 문제다. 예측한 미래 촉각과 각 sample의 실제 미래 촉각 표현 사이에서 cosine similarity를 계산한다. 자기 sample의 실제 변화가 상위 열 개에 들면 그 예측을 맞은 것으로 센다. 이후 robot training에 쓰이는 55 episode의 5,469 sample에서 이 비율은 사람 mid-training이 없을 때 0.18%, 20%의 데이터를 쓸 때 2.87%, 전량을 쓸 때 3.31%다. 별도 validation split의 13 episode에서는 양 끝값이 0.62%와 4.17%다. Robot post-training 뒤에는 시점별 tactile prediction error와 action prediction error 사이 상관도 살폈는데, 전체 데이터를 써도 *r* = 0.119로 약했다. Predictor가 달라진 것은 확인되지만 이 측정으로 개별 로봇 동작의 성공 이유를 정할 수는 없다. [Fig. 6과 Section 4.3](https://arxiv.org/pdf/2610.10288v4#page=10) · [Appendix D와 Table 5](https://arxiv.org/pdf/2610.10288v4#page=20)

미학습 센서에 대한 결과는 별도의 offline 실험에서 나온다. TouchAnything은 각 원천 glove의 고유 배치에서 학습하고, EgoTactile에는 추가 학습 없이 적용한다. 측정점 개수가 다른 glove 사이에서 비교하려고 예측과 실측을 같은 해부학적 영역 12개에 모은다. 실측의 경우 각 taxel에서 해당 sequence 최대 압력의 10%를 넘어야 활성으로 보고, 한 영역에서 활성 taxel 비율이 20%를 넘어야 접촉으로 센다. Contact IoU는 이 영역에서 예측과 실측의 접촉 시점이 시간상 얼마나 겹치는지 나타낸다. 학습 시간을 맞추면 EgoTouch 16.2시간의 점수는 0.134, TouchScale 약 16시간의 점수는 0.181이다. TouchScale 내에서만 규모를 바꾸면 50시간에서 0.311, 500시간에서 0.383이다. 따라서 0.134에서 0.383까지의 차이에는 데이터 출처와 시간의 변화가 함께 들어 있다. 시각 표현은 Hiera-B의 초기 가중치·학습 목표·일정·예산을 맞춰 별도로 검증했다. MECCANO·Something-Something V2·Ego-Exo4D의 평균 action classification accuracy는 TouchScale에서 linear probe 24.45%, end-to-end fine-tuning 49.62%였다. 나머지 중 가장 높은 OpenTouch는 22.97%, 48.28%였다. 영상에서 행동을 분류한 성적은 앞 표의 실물 로봇 성공 횟수와 평가 대상이 다르다. [Table 2와 Fig. 4](https://arxiv.org/pdf/2610.10288v4#page=7) · [Table 3](https://arxiv.org/pdf/2610.10288v4#page=8) · [Appendix A](https://arxiv.org/pdf/2610.10288v4#page=14)

## 추가 분석

서로 다른 두 시점의 contact map에서 변화를 예측하게 하면 로봇의 action space를 정하기 전에도 사람 시연에서 학습 target을 얻을 수 있다. 같은 glove를 로봇 손에 씌운 비교는 손과 행동 주체가 바뀔 때의 전이를 보여주고, 12개 해부학적 영역을 쓰는 EgoTactile 평가는 다른 센서에서 접촉을 얼마나 잘 예측하는지 보여준다. [Section 4](https://arxiv.org/pdf/2610.10288v4#page=7) · [Appendix E.2](https://arxiv.org/pdf/2610.10288v4#page=22)

**확인 제안.** 같은 사람 sequence와 update 예산에서 영상과 촉각의 시점을 맞춘 조건과 촉각 시점만 섞은 조건을 학습한 뒤, 두 조건에 동일한 로봇 시연을 주고 여러 번 반복해 재료 분류와 화이트보드 닦기 각각의 성공률을 비교할 수 있다. [Table 4](https://arxiv.org/pdf/2610.10288v4#page=9)

### 관련 논문

- [TouchHub가 장갑에서 받은 촉각 신호를 로봇 손끝에 옮기는 과정](/paper/p/2612.07347/)
- [MT-HOI가 사람 동작과 촉각, 1인칭 영상의 시점을 맞추는 방법](/paper/p/2612.07365/)
- [DexFIT이 장갑의 움직임과 압력을 로봇 손으로 전달하는 원리](/paper/p/2612.10136/)
