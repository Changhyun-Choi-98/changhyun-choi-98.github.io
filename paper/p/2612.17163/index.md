---
layout: paper-brief
nav_exclude: true
section: paper
title: "TouchMeter: Grounding Robotic Reward Models in Physical Interaction Events"
description: "TouchMeter scores robot progress from contact events. In two recorded grasps with little visible motion, optical touch more than tripled the predicted progress gain."
paper_id: "arxiv:2612.17163"
permalink: /paper/p/2612.17163/
comment_id: paper-2612.17163
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Zijian Wu", "Mazeyu Ji", "Yuelei Li", "Xinglei Yu", "Qiming Qiu", "Zhongyuan Bao", "Shengzhe Gan", "Haowen Gong", "Xun Cao", "Hao Zhu", "Fangneng Zhan"]
affiliations: ["Nanjing University", "SIMATE", "California Institute of Technology", "Fudan University", "Southern University of Science and Technology", "Shanghai Jiao Tong University", "The Hong Kong University of Science and Technology"]
venue: "arXiv preprint (cs.RO, cs.CV)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.17163v1
aliases: ["TouchMeter", "Tactile Bridge Encoder", "TBE", "VOC-last"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.17163v1
  - label: Project and video
    url: https://zijian-wu.github.io/TouchMeter/
summary: "TouchMeter learns when a robot makes contact and whether that contact advances the instruction. On two recorded grasps with little visible motion, adding optical touch to the same RGB and gripper observations made the predicted progress rise 3.84 and 3.02 times as much."
summary_ko: "TouchMeter는 접촉이 일어난 시점과 그 접촉으로 지시한 과제가 얼마나 진행됐는지를 함께 학습한다. 팔이 거의 움직이지 않는 두 파지 영상에서는 RGB와 gripper state를 고정하고 optical touch를 넣자 예측 진행도의 상승폭이 각각 3.84배와 3.02배가 됐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, topic.representation-learning, contribution.method, contribution.model, contribution.dataset, artifact.encoder, artifact.evaluation-protocol, role.reward-model, objective.reward-prediction, release.demo-video]
featured_tags: [role.reward-model, sensor.optical-tactile, family.tactile-encoder, bench.libero, bench.univtac]
conditions:
  - label: "Tactile Bridge Encoder pretraining · 5.3M windows across visual, tactile and gripper modalities"
    source: "Fig. 3, §§2.2 and 3.1, Eq. 3 and Table 2(a)"
    tags: [methodrole.proposed-method, family.tactile-encoder, family.multimodal-encoder, family.vision-encoder, backbone.transformer, trainstage.pretraining, learning.self-supervised-learning, learning.supervised-learning, objective.reconstruction, objective.contrastive-learning, ablation.sensor-dropout, modality.proprioception, dataunit.video-clip, alignment.cross-sensor, annotation.force-label, annotation.action-label, repro.hyperparameters]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.digit, origin.measured, stage.training-only]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.measured, stage.training-only]
      - [modality.rgb, stage.training-only]
  - label: "Progress and event training · 3.84M records, including 1.50M with indexed events"
    source: "§§2.1–2.4 and 3.2–3.3, Figs. 2 and 4 and Table 2(b)"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, trainstage.fine-tuning, backbone.transformer, adapt.module-addition, adapt.input-extension, fusion.token-injection, modality.language, modality.proprioception, datasource.robot-demonstrations, datasource.human-video, datasource.real-world-data, datasource.simulation-data, datasetname.open-x-embodiment, datasetname.droid, datasetname.bridgedata-v2, datasetname.rh20t, traincoverage.multi-embodiment-training, dataunit.trajectory, dataunit.contact-event, annotation.contact-label, annotation.language-instruction, annotation.success-label, annotation.pseudo-label, dataquality.missingness, repro.hyperparameters]
  - label: "Allen key and USB connector · full optical tactile input at fixed RGB and gripper state"
    source: "§5.2 and Fig. 7, frames 46–60 and 194–242"
    tags: [methodrole.proposed-method, evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, ablation.with-touch, modality.proprioception, task.grasping, alignment.time-synchronized, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.offline-assessment]
      - [modality.touch, sensor.optical-tactile, origin.measured, stage.offline-assessment]
  - label: "Allen key and USB connector · remove the tactile input and retain RGB and gripper state"
    source: "§5.2 and Fig. 7, w/o Touch curves in the same grasp windows"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, ablation.without-touch, modality.proprioception, task.grasping, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.measured, stage.offline-assessment]
  - label: "Real manipulation recordings · event localization against peak left-wrist optical tactile change"
    source: "§5.3 and Fig. 8, four 30 Hz contact windows"
    tags: [methodrole.proposed-method, evalenv.offline-replay, datasource.real-world-data, protocol.offline-evaluation, alignment.time-synchronized, dataunit.contact-event]
    sensors:
      - [modality.touch, sensor.optical-tactile, site.wrist, origin.measured, use.reference-measurement, stage.offline-assessment]
  - label: "RBM-EVAL and language–video matching · RGB and instruction at inference"
    source: "§§4.2–4.3, Tables 4 and 5, six OOD sources in the instruction-pair test"
    tags: [methodrole.proposed-method, evalenv.offline-replay, modality.rgb, modality.language, ablation.vision-only, protocol.offline-evaluation, probe.re-evaluation, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, metric.task-score]
  - label: "RBM-EVAL controlled retraining · full model, no TBE, then one auxiliary loss removed from the no-TBE model"
    source: "§5.1 and Table 7, six held-out sources, macro Kendall tau-a"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, modality.rgb, modality.language, ablation.vision-only, ablation.data-matched, probe.controlled-ablation, exposure.out-of-distribution, metric.task-score]
  - label: "RGB reward baselines · released Robometer, RynnValue and RoboReward checkpoints"
    source: "§§4.2–4.3, Tables 4 and 5, model-specific progress or remaining-time readouts"
    tags: [methodrole.baseline, evalenv.offline-replay, family.vlm, modality.rgb, modality.language, protocol.offline-evaluation, exposure.out-of-distribution, probe.re-evaluation]
  - label: "Frozen tactile encoder transfer · UniVTAC ACT policy with visual and joint observations, 17 seeds per task"
    source: "§4.1 and Table 3, shared ACT training and closed-loop evaluation"
    tags: [methodrole.proposed-method, modelname.act, family.tactile-encoder, adapt.frozen-backbone, evalenv.simulation, bench.univtac, learning.behavior-cloning, modality.proprioception, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.simulated, use.policy-input]
      - [modality.touch, sensor.optical-tactile, origin.simulated, use.policy-input]
  - label: "LIBERO simulation · offline steering with TouchMeter rewards on a frozen π0.5"
    source: "§4.4 and Table 6(a), offline IQL, Soup basket, Butter basket and Wine rack, 19 evaluation episodes per task"
    tags: [methodrole.proposed-method, modelname.pi0-5, evalenv.simulation, bench.libero, ablation.frozen-policy, learning.offline-rl, protocol.closed-loop-rollout, task.pick-and-place, metric.success-rate]
  - label: "LIBERO simulation · online steering with TouchMeter rewards on a frozen π0.5"
    source: "§4.4 and Table 6(a), online DSRL, Milk basket, Wine rack and Bowl cabinet, 19 evaluation episodes per task"
    tags: [methodrole.proposed-method, modelname.pi0-5, evalenv.simulation, bench.libero, ablation.frozen-policy, learning.online-rl, protocol.closed-loop-rollout, task.pick-and-place, metric.success-rate]
  - label: "UniVTAC simulation · offline steering using TouchMeter rewards for a frozen ACT"
    source: "§4.4 and Table 6(b), offline IQL, Insert tube, Lift can and Pull out key"
    tags: [methodrole.proposed-method, modelname.act, evalenv.simulation, bench.univtac, sim.isaac-sim, armmodel.franka-panda, ablation.frozen-policy, learning.offline-rl, protocol.closed-loop-rollout, task.insertion, metric.success-rate]
  - label: "UniVTAC simulation · online steering using TouchMeter rewards for a frozen ACT"
    source: "§4.4 and Table 6(b), online SAC, Insert tube, Lift can and Pull out key"
    tags: [methodrole.proposed-method, modelname.act, evalenv.simulation, bench.univtac, sim.isaac-sim, armmodel.franka-panda, ablation.frozen-policy, learning.online-rl, protocol.closed-loop-rollout, task.insertion, metric.success-rate]
  - label: "UniVTAC online comparison · RynnValue reward steering on the same three ACT tasks"
    source: "Table 6(b), RynnValue row, all online tasks"
    tags: [methodrole.baseline, modelname.act, evalenv.simulation, bench.univtac, sim.isaac-sim, armmodel.franka-panda, ablation.frozen-policy, learning.online-rl, protocol.closed-loop-rollout, task.insertion, metric.success-rate]
  - label: "Frozen encoder perception probes · Touch and Go, TacBench and ToucHD"
    source: "§4.1 and Table 3, material recognition, slip and three-axis force error"
    tags: [methodrole.proposed-method, family.tactile-encoder, adapt.frozen-backbone, evalenv.offline-replay, protocol.offline-evaluation, taskgen.representation-probing, metric.rmse]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.digit, origin.measured]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.measured]
figures:
  - image: /paper/p/2612.17163/images/touchmeter-architecture.webp
    alt:
      en: "The Tactile Bridge Encoder fuses available sensor streams. A causal language and vision backbone reads the resulting tokens and predicts progress, event probability and seconds to the next event."
      ko: "사용 가능한 sensor stream을 합치는 Tactile Bridge Encoder와 progress, event 확률, 다음 event까지 남은 초를 읽는 세 query의 연결도."
    caption:
      en: "On the left, follow one local sensor window through the encoder. On the right, its interaction tokens join the image tokens before the three queries. The diagram draws one observation. The model repeats this arrangement at each of eight observed times."
      ko: "왼쪽은 한 구간의 sensor 입력이 interaction token이 되는 과정이다. 오른쪽은 이 token을 해당 시점의 visual token 뒤, 세 query 앞에 놓는 순서다. 그림에 한 번 그린 배치를 실제로는 여덟 관측 시점마다 반복한다."
    locator: "Fig. 4 · PDF p. 9"
    source: https://arxiv.org/html/2612.17163v1#S3.F4
  - image: /paper/p/2612.17163/images/touchmeter-low-motion-grasps.webp
    alt:
      en: "External images and aligned optical tactile residuals for Allen key and USB grasps, with curves for progress change and remaining time."
      ko: "육각렌치와 USB connector를 잡는 외부 영상, 같은 시점의 optical tactile residual, 진행도 변화와 남은 시간 곡선."
    caption:
      en: "Follow each object from pre-contact to firm grasp. The blue and purple curves use identical RGB and gripper state, with optical touch present only for blue. Read their progress change on the left axis. The green curve uses remaining seconds on the right axis."
      ko: "물체별로 접촉 전부터 단단히 잡힐 때까지 따라가 보자. 파란색과 보라색은 같은 RGB와 gripper state를 보고 파란색에만 촉각이 들어간다. 두 곡선은 왼쪽의 진행도 변화, 초록색은 오른쪽의 남은 시간(초)으로 읽는다."
    locator: "Fig. 7 · PDF p. 19"
    source: https://arxiv.org/html/2612.17163v1#S5.F7
  - image: /paper/p/2612.17163/images/touchmeter-contact-localization.webp
    alt:
      en: "Four real-robot recordings compare the predicted contact frame with the strongest change in the synchronized left-wrist tactile images."
      ko: "네 실물 로봇 기록에서 K가 고른 접촉 frame과 왼쪽 손목 optical tactile 영상이 가장 크게 변한 frame을 비교한 그림."
    caption:
      en: "Blue diamonds mark the predicted event and purple circles the sharpest measured change. On the pot handle they coincide at frame 578. In the other three examples the prediction leads the peak by one frame at 30 Hz."
      ko: "파란 마름모는 예측 event, 보라색 원은 측정된 변화의 최댓값이다. 냄비 손잡이에서는 둘 다 578번 frame에 있고, 다른 세 사례에서는 30 Hz 영상 한 frame만큼 예측이 앞선다."
    locator: "Fig. 8 · PDF p. 20"
    source: https://arxiv.org/html/2612.17163v1#S5.F8
---

## At a Glance

- **Problem.** An arm can travel toward the target while the gripper is empty. When the fingers finally secure a small object, the external camera may see almost no movement. A reward trained on elapsed time has difficulty telling those cases apart.
- **Contribution.** TouchMeter scores progress toward a language instruction and predicts both the current interaction event and the time until the next one. It can also score a recording that contains only RGB and the instruction.
- **Novelty.** Changes in optical tactile images or, where necessary, transitions in gripper opening supply event times. A pretrained Tactile Bridge Encoder supplies local sensor features to three causal queries over the observation history.
- **Evidence.** On an Allen key grasp, adding optical touch increased the predicted progress gain from +0.076 to +0.292. On RGB-only RBM-EVAL, TouchMeter reached 0.95 on the held-out endpoint-order correlation and 0.74 on trajectory-quality ranking.
- **Limitation.** The tactile gain comes from two recorded grasp windows. The policy-steering experiments ran in LIBERO and UniVTAC simulation. The authors list Code, Data and Model as *Coming Soon* as of December 11, 2026. [Project page][project]

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="en" %}

## Mechanism

### What moves when the arm appears to stand still?

Watch the gripper approach an Allen key in Figure 7. At source frame 46 the jaws are clear of the tool. At frame 50 they begin to close. The authors mark contact onset at frame 54. By frame 57 an imprint runs across the optical sensor surface, and the grip is firm at frame 60. A camera looking at the work area sees little displacement through this sequence. An optical tactile sensor images the deformation of an elastomer pressed against the object. Its change from a reference image makes the growing imprint visible while the arm stays nearly in place. [§2.2 and Fig. 3][corpora] · [§5.2 and Fig. 7][grasps]

The authors score that recording twice. Both runs receive the same task, RGB history and measured gripper state. In one run the encoder also receives the synchronized optical tactile frames. The change from frame 46 to frame 60 is +0.292 with touch and +0.076 when only the optical tactile input is removed. The ratio of those two **changes in normalized progress** is 3.84. A USB connector provides a second case. Contact begins around frame 220, the imprint grows at frame 226, and a firm grasp appears at frame 242. Relative to frame 194, the two progress gains are +0.151 and +0.050, a ratio of 3.02. Both comparisons end at acquisition of the object. Whether it survives a subsequent lift would require another observation. [§5.2 and Fig. 7][grasps]

{% assign grasps = page.figures[1] %}{% include paper-figure.html figure=grasps lang="en" %}

### How a contact acquires a timestamp and a meaning

An empty closure is still a mechanical event. A release can be useful at the destination and a failure halfway there. TouchMeter therefore constructs event times separately from the labels that say whether an instruction was fulfilled. For a recording with optical touch, the authors measure the mean absolute pixel change **between consecutive frames** across the three YUV channels. Each sensor has a threshold calibrated on its training data. Hysteresis and a minimum interval suppress repeated detections while the object presses on the sensor. The pipeline merges coincident candidates from different sensors. For a recording without optical touch it calibrates gripper aperture to a scale from zero, fully closed, to one, fully open, and records the time a transition between stable states is confirmed. Where neither stream covers an interval, event losses are masked. [§§2.2–2.3, Eqs. 1–2][events]

These rules label 1.50 million of the 3.84 million video or trajectory-segment records used to train progress prediction. The authors use Qwen3.7-Flash to annotate all 3.84 million with structured video descriptions. The annotations distinguish attempting the requested task from completing it, as when a robot reaches for the correct object but drops it. The **5.3 million windows** reported for encoder pretraining count short sensor histories and can contain different subsets of vision, optical touch and gripper state. The counts describe different training examples and overlapping coverage. The paper draws on twenty manipulation video sources and twelve optical tactile sources, including DIGIT, GelSight Mini and DuraGel data. [§§2.1–2.2][corpora] · [§2.4][language]

Inside the Tactile Bridge Encoder, separate ViT-B/16 branches process RGB and four-frame tactile clips. The tactile branch sees differences from a reference frame, while the event-label pipeline above compares adjacent frames. A small multilayer network embeds gripper state. The fusion transformer processes the available 768-dimensional tokens. During pretraining, the visual backbone stays frozen. The tactile branch, adapters, fusion layers and readout learn to reconstruct masked observations, estimate physical quantities including three-axis force, classify contact actions, align features with images and text, and predict future tactile features or gripper changes given an action. The model sees feasible subsets of the inputs, including gripper dropout. This gives its visual pathway practice producing interaction features when the other streams are absent. [Fig. 4 and Eq. 3][architecture] · [Table 2][recipe]

The second stage freezes the whole encoder and trains the Qwen3.5-4B backbone and prediction heads. The input contains an instruction and eight observations. At each time, the model inserts projected interaction tokens after its native visual tokens, then places three queries that can read the instruction and observations through that time. **P** returns expected progress over 256 bins between zero and one. **K** estimates the probability of an event now. Its positive training labels cover the event frame and the following frame. **D** estimates seconds to the first strictly later event. At contact onset, K can be high while D jumps up to count toward the next transition. After the last indexed event the next time is unknown, so training masks that countdown. At inference the scalar P on the last observed frame can be read in one forward pass. Text generation is unnecessary. [Fig. 4][architecture] · [§3.2, Eq. 4][heads]

Labels stay tied to the source timeline. Cutting a successful recording halfway through leaves the last displayed frame with its original progress target. Intermediate frames of eligible trajectories get a weak linear time target with weight 0.1. Verified endpoints receive weight 1.0, with a completed task at one and recorded partial scores retained. Failed or suboptimal trajectories are excluded from that intermediate ramp. The training loss combines progress cross-entropy, binary event loss, Smooth L1 on the log-transformed countdown and a structured language loss with weight two. With a wrong instruction, progress is trained toward zero and valid event labels survive. Changing the words can make the grasp irrelevant to the request while its timestamp stays the same. [§§3.2–3.3][heads] · [Table 2][recipe]

## Evidence

### Can the score tell a recording from a clock?

RBM-EVAL supplies RGB and instructions. The original Value-Order Correlation (VOC) measures agreement with temporal order in successful executions. It samples eight frames from each of five prefixes of a trajectory. Number the eight slots from zero to seven and return `(j/7)²` for slot `j`. This rule can score above 0.99 on both the in-distribution and held-out splits without reading an image. The authors’ **VOC-last** takes only the prediction at the end of each prefix, correlates the five predictions with their true endpoint times, then averages across sources. Every prefix now ends in the same eighth slot, so the blind rule assigns all five endpoints the same value and scores 0.00. TouchMeter reaches 0.95 on the held-out split, compared with 0.91 for RoboReward-8B and 0.88 for Robometer-4B. This comparison tests whether progress tracks the order of successful prefixes. [§4.2 and Table 4][ranking]

Ranking complete executions of different quality asks a second question. Using only RGB and language, TouchMeter scores 0.74 on held-out Kendall’s τa, against 0.70 for RynnValue-8B. A separate test fixes each of 233 successful videos and pairs it with all 41 instructions. The terminal score ranks the reference instruction first 90.77% of the time by the authors’ Top-1 metric, compared with 64.96% for RynnValue-4B. The reference instruction counts as the sole positive. The authors did not manually adjudicate alternate phrasings among the other forty. [Table 4][ranking] · [§4.3 and Table 5][matching]

What improved the ranking? In a controlled retraining experiment the authors keep the Qwen3.5-4B base and corpus fixed. Removing the encoder takes the macro average over six held-out sources from 0.744 to 0.718. The change depends on the robot. For USC Trossen the full model scores 0.778 against 0.486 without the encoder, while for MIT Franka the corresponding scores are 0.654 and 0.738. Starting from the **0.718 model without the encoder**, removing event localization gives 0.615 and removing countdown supervision gives 0.517. The latter pair measures what dense timing supervision contributes under that training condition. A direct countdown ablation on the full model would require another comparison. [§5.1 and Table 7][ablation]

### Which result was measured on a robot?

| Setting and readout | What was held fixed | Result |
| --- | --- | --- |
| Four recorded real-robot contacts at 30 Hz | Predicted event frame versus the frame with the largest change in synchronized left-wrist optical touch | For the pot handle both fall at frame 578. For socks, towel and USB light, K precedes the peak by one frame, about 33 ms. [Fig. 8][localization] |
| LIBERO simulation, offline reward steering on Butter basket | Frozen π0.5, about 100,000 logged actions per reward group and 100,000 offline updates, evaluated in 19 episodes | Base policy 14/19. Robometer and RynnValue each 11/19. TouchMeter 17/19 (89.47%). [§4.4 and Table 6(a)][steering] |
| UniVTAC simulation, fixed ACT controlling a Franka Panda in Isaac Sim 5.1 | Insert tube, Lift can and Pull out key, in that order. Offline groups share 100,000 logged control steps. Online groups use 100,000 interaction steps per task and reward | TouchMeter offline success 42.10%, 31.60%, 47.40%. Online 42.10%, 31.60%, 42.10%, tied with RynnValue on each task. [Table 6(b)][steering] |

The physical contact comparison checks when K fires on four selected sequences. In the socks example a narrow ridge is already visible at frame 172, when K triggers. The deformation spreads at frame 173, when the change is strongest. This gives a physical interpretation to a one-frame lead. A detection rate across an entire shift of robot operation would also need the missed contacts and all the frames flagged outside contact. [§5.3 and Fig. 8][localization]

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="en" %}

In the policy experiments a separate controller uses the learned reward. On LIBERO the frozen π0.5 predicts ten actions and executes five per chunk. TouchMeter and Robometer supply the steering algorithm with progress minus one per chunk. In UniVTAC the controller steers a 32-dimensional latent of a fixed ACT policy. ACT predicts 50 steps, refreshes its observation and prediction every control step, and holds a chosen latent for up to ten steps. Table 6 reports simulated task completion after steering. The authors also use ACT to test the **encoder** in a different experiment. They train a policy with each frozen tactile encoder and evaluate over 17 seeds per task. TBE yields 61.76% mean success and the UniVTAC encoder 58.82%. Those seeds and percentages belong to encoder transfer in Table 3. [§4.1 and Table 3][transfer] · [§4.4 and Table 6][steering]

## Further Analysis

The design separates supervision for *when contact happened* from supervision for *whether it helped*. The same release can complete a placement or lose the object. [§2.3][events]

**Limitation (authors).** Gripper aperture can stay fixed through slip or gentle contact with cloth, so datasets that supply only jaw motion leave some interactions unlabelled. [§7][limits]

**Proposed check.** Pair successful and empty closures with similar RGB and gripper trajectories, withhold or supply the synchronized optical stream to the same model, and test whether the progress scores predict which objects remain in the jaws after the lift. This would connect the change visible in the two grasp recordings to an independently measured outcome. [Fig. 7][grasps]

### Related Papers

- [How APE tracks objects and fingers to catch failed actions](/paper/p/2612.13848/)
- [How a VLA’s internal features signal when to stop](/paper/p/2612.19947/)
- [How Steer-S1 uses remaining motion to guide a policy](/paper/p/2612.15277/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 집게가 빈 상태에서도 팔은 목표 지점까지 움직일 수 있다. 반대로 집게 안에서 작은 물체가 단단히 잡히는 순간은 외부 카메라에 잘 드러나지 않는다. 경과 시간으로 학습한 reward model은 두 경우를 구별하기 어렵다.
- **기여.** TouchMeter는 언어 지시에 대한 진행도, 지금 interaction event가 일어날 확률, 다음 event까지 남은 시간을 함께 예측한다. 촉각 센서가 없는 환경에서도 RGB와 지시문만으로 진행도를 계산할 수 있다.
- **Novelty.** Optical tactile 영상이 변한 시점, 또는 촉각이 없을 때 gripper opening이 변한 시점을 event로 삼는다. 사전학습한 Tactile Bridge Encoder가 그 주변의 센서 관측을 token으로 바꾸고 세 개의 causal query가 관측 이력과 함께 읽는다.
- **검증.** 육각렌치를 쥐는 구간에서 촉각을 추가하자 예측 진행도의 상승폭이 +0.076에서 +0.292가 됐다. RGB만 있는 RBM-EVAL의 미사용 분포에서는 구간 끝의 시간 순서와 진행도 사이의 상관이 0.95, 궤적 간 품질 순위 일치도가 0.74였다.
- **한계.** 촉각에 따른 상승폭은 기록된 두 파지 구간에서 측정했다. 학습된 reward로 policy를 바꿔 성공률을 잰 환경은 LIBERO와 UniVTAC 시뮬레이션이다. 2026년 12월 11일 기준으로 Code, Data, Model은 모두 *Coming Soon*이다. [저자 프로젝트][project]

{% assign architecture = page.figures[0] %}{% include paper-figure.html figure=architecture lang="ko" %}

## 작동 원리

### 팔이 제자리에 있을 때 바뀌는 관측

Figure 7에서 gripper가 육각렌치에 접근하는 장면을 보자. 원본 46번 frame에는 집게와 공구 사이에 틈이 있다. 50번에서 집게가 닫히기 시작하고, 저자들이 접촉 시작으로 표시한 시점은 54번이다. 57번에는 센서 표면을 가로지르는 접촉 자국이 뚜렷해진다. 60번에서는 집게가 공구를 단단히 쥐고 있다. 이 과정에서 작업대를 보는 카메라에는 팔의 위치가 거의 그대로다. Optical tactile sensor는 물체가 눌러 변형된 탄성체 표면을 영상으로 기록한다. 기준 영상과의 차이를 그리면 외부 영상에서는 구분하기 어려웠던 접촉 자국이 언제 생기고 얼마나 넓어졌는지 볼 수 있다. [§2.2와 Fig. 3][corpora] · [§5.2와 Fig. 7][grasps]

저자들은 이 기록을 같은 모델에 두 번 입력했다. 지시문, RGB 이력, gripper state는 두 번 모두 같다. 한쪽에서만 같은 시간에 찍은 optical tactile 영상도 encoder에 넣는다. RGB와 gripper state를 고정했을 때 46번부터 60번까지의 진행도 상승폭은 촉각을 넣으면 +0.292, 촉각을 빼면 +0.076이었다. 두 값의 비인 3.84배에서 분모는 **같은 구간에서 촉각을 뺐을 때 예측 진행도가 변한 양**이다. 두 번째 물체인 USB connector에서는 194번이 접촉 전, 220번이 접촉 시작, 226번이 눈에 띄게 변형된 시점, 242번이 단단히 잡힌 시점이다. 여기서는 촉각을 넣었을 때 +0.151, 뺐을 때 +0.050으로 3.02배였다. 두 장면 모두 측정을 끝낸 시점은 물체를 쥐었을 때다. 그 물체가 들어 올린 뒤에도 집게에 남는지 알려면 후속 관측이 필요하다. [§5.2와 Fig. 7][grasps]

{% assign grasps = page.figures[1] %}{% include paper-figure.html figure=grasps lang="ko" %}

### 접촉 시각을 붙인 뒤 그 사건의 의미를 배우는 과정

물체가 없어도 집게가 닫히면 기계적 상태는 변한다. 같은 물체를 놓는 행동도 목적지에 도착한 뒤라면 과제를 마친 것이고 이동 중이라면 떨어뜨린 것일 수 있다. TouchMeter는 이 두 판단에 다른 정보를 쓴다. 먼저 센서 관측에서 event 시각을 구한다. 촉각 영상이 있으면 **연속된 두 frame**의 YUV 세 채널에서 pixel 값이 변한 정도를 절댓값으로 평균낸다. 센서별 학습 데이터로 정한 threshold를 쓰고, 변화의 시작과 끝에 다른 문턱을 두는 hysteresis와 검출 간 최소 시간으로 누르고 있는 동안 같은 접촉이 여러 번 기록되는 현상을 줄인다. 여러 센서가 감지한 인접 시점은 합친다. 촉각이 없으면 장비별로 완전히 닫힌 gripper opening을 0, 열린 값을 1로 맞춘 뒤 안정된 두 상태 사이의 전환이 확인된 시각을 쓴다. 어느 쪽도 관측할 수 없는 구간은 event loss 계산에서 제외한다. [§2.3, Eqs. 1–2][events]

이렇게 event 시각을 붙인 기록은 진행도 학습용 비디오·궤적 조각 384만 건 중 150만 건이다. 저자들은 Qwen3.7-Flash로 384만 건 모두에 구조화된 영상 설명을 달았다. 여기에는 시도한 작업이 지시문과 맞는지, 실제로 그 작업에 성공했는지를 각각 표시한다. 예를 들어 지시한 물체에 정확히 손을 뻗고 나서 떨어뜨렸다면 두 질문의 답이 달라진다. Encoder 사전학습의 **530만 건**은 vision, touch, gripper state 중 기록된 조합을 묶은 짧은 window 수다. 전체 궤적 수를 뜻하는 수치로 더하면 같은 자료의 서로 다른 쓰임을 중복 집계하게 된다. 원문은 20개 조작 영상 출처와 12개 optical tactile 출처를 제시한다. 후자에는 DIGIT, GelSight Mini, DuraGel 등 서로 다른 센서 기록이 들어간다. [§§2.1–2.2][corpora] · [§2.4][language]

Tactile Bridge Encoder에서 별도의 ViT-B/16 두 개가 RGB와 4-frame tactile clip을 처리한다. Tactile branch가 받는 것은 기준 frame에서 달라진 영상이다. 앞서 event 시각을 찾는 규칙이 이웃한 두 frame을 빼는 것과 비교하면, 같은 촉각 기록에서 무엇을 계산해 어디에 쓰는지가 분명해진다. 작은 multilayer network는 gripper state를 부호화한다. Fusion transformer는 실제로 들어온 입력만 768차원 token으로 조합한다. 사전학습에서는 visual backbone을 고정하고 tactile branch, adapter, fusion layer와 출력부를 학습한다. 가린 촉각과 신호 복원, 접촉력의 세 축 등 물리량 추정, 누르기 같은 동작 분류, 영상·언어 특징과의 정렬, 행동 후의 촉각 특징과 개폐량 변화 예측이 학습 과제다. 사용 가능한 입력의 부분집합으로도 학습해 추론 때 촉각이 빠져도 visual branch가 interaction token을 낼 수 있게 한다. [Fig. 4와 Eq. 3][architecture] · [Table 2][recipe]

다음 단계에서는 이 encoder 전체를 고정하고 Qwen3.5-4B와 출력 head들을 학습한다. 한 입력은 지시문과 여덟 시점의 관측이다. 각 시점에서 backbone의 원래 visual token 뒤에 interaction token을 투영해 넣고, 그 뒤에 query 세 개를 놓는다. query는 해당 시점까지의 관측과 지시문을 읽는다. **P**는 0에서 1까지 256개 bin의 기댓값으로 읽는 진행도다. **K**는 현재 event가 일어났을 확률이며 정답 시각과 그 다음 한 frame에 양성 라벨을 준다. **D**는 현재보다 엄격히 나중인 첫 event까지 남은 초다. 접촉이 시작한 순간에는 K가 커지면서 D도 다음 전환까지의 시간으로 다시 커질 수 있다. 마지막으로 기록한 event 이후에는 다음 시각을 모르므로 D의 loss를 마스킹한다. 실행 때는 마지막으로 관측한 시점의 P를 한 번의 forward pass에서 읽는다. 영상 설명을 문장으로 생성하는 단계를 거칠 필요가 없다. [Fig. 4][architecture] · [§3.2, Eq. 4][heads]

진행도 라벨의 기준은 원본 궤적이다. 성공 궤적을 절반에서 잘라 여덟 관측을 골라도 끝에 놓인 frame은 원본의 중간 시점에 받았던 값을 유지한다. 성공하거나 실패·미흡으로 표시되지 않은 궤적의 중간 frame에는 경과 순서에 비례한 약한 라벨을 가중치 0.1로 준다. 결과를 확인한 끝점은 가중치 1.0이며 성공이면 1, 부분 성공 점수가 기록됐으면 그 값을 쓴다. 실패·미흡으로 표시된 궤적에는 중간 진행도가 계속 증가하도록 하는 라벨을 주지 않는다. 진행도는 인접한 두 bin에 분배한 정답에 대한 cross-entropy, K는 binary cross-entropy, D는 남은 시간에 log 변환을 한 뒤 Smooth L1로 학습한다. 여기에 가중치 2의 언어 loss를 더한다. 지시문을 다른 것으로 바꾼 학습 사례에서는 P의 정답이 0이 되지만 관측된 접촉 시각과 다음 사건의 시각은 유효하다. 지시가 달라져도 녹화된 집게가 물체를 건드린 사실은 그대로이기 때문이다. [§§3.2–3.3][heads] · [Table 2][recipe]

## 검증 결과

### 입력 영상 대신 순번만 보아도 높은 점수를 받을 수 있을까?

RBM-EVAL에서 모델에 주어지는 것은 RGB와 지시문이다. 기존 Value-Order Correlation(VOC)은 성공 궤적에서 예측 진행도가 실제 시간 순서와 얼마나 잘 맞는지 잰다. 한 궤적을 다섯 위치에서 끊어 시작점이 같은 다섯 prefix를 만들고, 각각에서 여덟 장을 뽑는다. 여덟 자리에 0부터 7까지 번호를 매기고 `j`번 자리에서 무조건 `(j/7)²`를 내놓으면, 이미지를 한 장도 보지 않고도 기존 분포와 미사용 분포 양쪽에서 VOC가 0.99를 넘는다. 저자들의 **VOC-last**는 각 prefix의 마지막 예측만 읽는다. 그 다섯 값과 다섯 끝점의 실제 시각 사이에 Spearman 순위상관을 구한 뒤 출처별로 같은 비중으로 평균낸다. 다섯 구간 모두 여덟 번째 자리가 마지막이므로, 순번만 보는 함수는 다섯 끝점에 같은 값을 주고 0.00점을 받는다. 같은 방식으로 평가한 미사용 분포에서 TouchMeter는 0.95, RoboReward-8B는 0.91, Robometer-4B는 0.88이다. 여기서 확인한 능력은 성공 장면을 길게 보여 줄수록 진행도 순서가 알맞게 달라지는가다. [§4.2와 Table 4][ranking]

수행 품질이 서로 다른 궤적의 최종 점수로 순위를 매기면 또 다른 질문에 답할 수 있다. 같은 RGB-only 조건의 미사용 분포에서 TouchMeter의 Kendall τa는 0.74, RynnValue-8B는 0.70이다. 지시문의 역할만 보려는 평가도 있다. 성공 영상 233개를 각각 41개 지시문 모두와 짝지어, 어느 지시문에 가장 높은 끝점 점수를 주는지 검사한다. 저자가 보고한 Top-1은 TouchMeter 90.77%, RynnValue-4B 64.96%다. 기준 답은 원래 짝지어진 하나의 지시문이며 다른 40개 중 비슷한 표현이 같은 행동을 가리키는지는 사람이 따로 판정하지 않았다. [Table 4][ranking] · [§4.3과 Table 5][matching]

어떤 설계가 궤적 간 순위에 기여했는지는 별도의 재학습 실험에서 확인했다. Qwen3.5-4B와 학습 자료를 고정하고 encoder를 빼자 여섯 미사용 출처의 Kendall τa 평균이 0.744에서 0.718이 됐다. 출처별로 보면 USC Trossen은 전체 모델 0.778, encoder 제외 0.486이지만 MIT Franka는 각각 0.654와 0.738이다. 다음 비교의 출발점은 **encoder를 뺀 0.718 모델**이다. 여기에서 K supervision을 빼면 0.615, D supervision을 빼면 0.517이 됐다. 후자의 차이는 그 학습 조건에서 접촉과 접촉 사이에도 시간 라벨을 제공한 효과를 보여준다. Encoder가 있는 전체 모델에서 D 하나만 뺄 경우의 차이는 별도의 대조군으로 측정해야 한다. [§5.1과 Table 7][ablation]

### 실물에서 잰 값과 시뮬레이션에서 잰 값

| 환경과 측정 대상 | 같은 조건에서 비교한 항목 | 결과 |
| --- | --- | --- |
| 실물 로봇의 접촉 영상 네 개, 30 Hz | K가 표시한 frame과 동기화한 왼쪽 손목 optical tactile 영상의 변화가 가장 컸던 frame | 냄비 손잡이에서는 둘 다 578번이다. 양말, 수건, USB 조명에서는 K가 변화의 정점보다 한 frame, 약 33 ms 앞섰다. [Fig. 8][localization] |
| LIBERO 시뮬레이션, Butter basket의 offline reward 학습 | π0.5를 고정하고 reward별로 같은 약 10만 action을 다시 채점해 10만 번 업데이트했다. 과제당 평가는 19회 | 학습 전 14/19, Robometer와 RynnValue 각각 11/19, TouchMeter 17/19(89.47%). [§4.4와 Table 6(a)][steering] |
| UniVTAC 시뮬레이션, Isaac Sim 5.1의 Franka Panda와 고정 ACT | Insert tube, Lift can, Pull out key 순서. Offline은 같은 10만 control step, online은 과제·reward별 10만 환경 step | TouchMeter의 offline 성공률은 42.10%, 31.60%, 47.40%. Online은 42.10%, 31.60%, 42.10%로 각 과제에서 RynnValue와 같았다. [Table 6(b)][steering] |

실물 영상에서 측정한 값은 고른 네 장면에서 접촉을 표시한 시각이다. 양말을 맞대는 장면에서는 K가 반응한 172번 frame에서 이미 얇은 접촉선이 보이고, 173번에서 눌린 면적이 넓어지면서 영상 변화가 가장 크다. 따라서 K가 한 frame 앞서는 현상을 초기 접촉과 변형의 정점 사이 간격으로 해석할 수 있다. 실제 작업 전반에서 검출 성능을 평가하려면 이렇게 짝을 찾은 전환뿐 아니라 놓친 접촉과 접촉이 없는데 경보를 낸 frame까지 집계해야 한다. [§5.3과 Fig. 8][localization]

{% assign contact = page.figures[2] %}{% include paper-figure.html figure=contact lang="ko" %}

Policy 실험에서는 별도의 학습기가 TouchMeter의 점수를 reward로 사용한다. LIBERO에서 고정한 π0.5는 action 10개를 예측하고 chunk당 5개를 실행한다. TouchMeter와 Robometer는 chunk마다 진행도에서 1을 뺀 값을 준다. UniVTAC에서는 ACT의 32차원 latent를 조절한다. ACT는 50 step을 예측하지만 매 control step에서 관측과 예측을 갱신하며, 선택한 latent는 최장 10 step 유지한다. Table 6의 결과는 이렇게 policy를 조절한 후 시뮬레이션에서 과제를 마친 비율이다. 같은 UniVTAC의 Table 3에는 다른 ACT 실험이 있다. 여기서는 tactile encoder만 각각 고정하고 그 위의 policy를 학습한 뒤 과제당 17개 seed에서 평가했다. 평균 성공률은 TBE 61.76%, UniVTAC encoder 58.82%다. 이 표본 수와 성공률은 encoder 교체 실험에 해당한다. [§4.1과 Table 3][transfer] · [§4.4와 Table 6][steering]

## 추가 분석

센서가 알려 주는 *접촉 시점*과 지시에 맞는 *진행 여부*를 각각 감독하는 설계를 가져올 수 있다. 같은 release라 해도 목적지에 놓았는지 도중에 떨어뜨렸는지는 그때까지의 이력이 결정한다. [§2.3][events]

**한계(저자).** 물체가 미끄러지거나 부드러운 천에 닿아도 집게 간격은 그대로일 수 있어, 개폐량만 있는 데이터에는 시각을 알아내기 어려운 접촉이 남는다. [§7][limits]

**확인 제안.** RGB와 개폐 궤적은 비슷하지만 하나는 물체를 잡고 하나는 빈손으로 닫힌 사례를 짝지어, 같은 모델에 동기화된 촉각을 넣거나 뺀 뒤 진행도 점수로 어느 쪽이 들어 올린 물체를 유지할지 예측해 볼 수 있다. 이렇게 하면 두 영상에서 관찰한 진행도 변화가 독립적으로 측정한 파지 결과와도 연결되는지 판단할 수 있다. [Fig. 7][grasps]

[corpora]: https://arxiv.org/html/2612.17163v1#S2.SS2
[events]: https://arxiv.org/html/2612.17163v1#S2.SS3
[language]: https://arxiv.org/html/2612.17163v1#S2.SS4
[architecture]: https://arxiv.org/html/2612.17163v1#S3.F4
[recipe]: https://arxiv.org/html/2612.17163v1#S3.T2
[heads]: https://arxiv.org/html/2612.17163v1#S3.SS2
[grasps]: https://arxiv.org/html/2612.17163v1#S5.F7
[ranking]: https://arxiv.org/html/2612.17163v1#S4.T4
[matching]: https://arxiv.org/html/2612.17163v1#S4.T5
[ablation]: https://arxiv.org/html/2612.17163v1#S5.T7
[transfer]: https://arxiv.org/html/2612.17163v1#S4.T3
[steering]: https://arxiv.org/html/2612.17163v1#S4.T6
[localization]: https://arxiv.org/html/2612.17163v1#S5.F8
[limits]: https://arxiv.org/html/2612.17163v1#S7
[project]: https://zijian-wu.github.io/TouchMeter/

### 관련 논문

- [APE가 물체와 손가락 움직임을 추적해 실패를 감지하는 방법](/paper/p/2612.13848/)
- [VLA 내부 특징에서 과제를 멈출 시점을 읽는 방법](/paper/p/2612.19947/)
- [Steer-S1이 남은 움직임을 예측해 정책에 방향을 제시하는 방식](/paper/p/2612.15277/)
