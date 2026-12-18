---
layout: paper-brief
nav_exclude: true
section: paper
title: "FTP-1: A Generalist Foundation Tactile Policy Across Tactile Sensors for Contact-Rich Manipulation"
description: "FTP-1 maps touch from 21 sensor models to hand regions. After fine-tuning on two new sensors, it succeeded in 28 of 60 robot trials versus 9 without pretraining."
paper_id: arxiv:2606.13102
permalink: /paper/p/2606.13102/
comment_id: paper-2606.13102
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2026-06-11
language: en
comments: true
authors: [Chengbo Yuan, Zicheng Zhang, Mingjie Zhou, Wendi Chen, Yi Wang, Zhuoyang Liu, Dantong Niu, Shuo Wang, Hui Zhang, Wenkang Zhang, Yingdong Hu, Yuanqing Gong, Wanli Xing, Chuan Wen, Cewu Lu, Kaifeng Zhang, Yang Gao]
affiliations: [Tsinghua University, Shanghai Qi Zhi Institute, Sharpa, Shanghai Jiao Tong University, "University of California, Berkeley", ETH Zurich, Fudan University, Shanghai Innovation Institute]
venue: "Conference on Robot Learning (CoRL), 2026"
paper_version: v4
paper_url: https://arxiv.org/abs/2606.13102v4
aliases: [FTP-1, FTP1, Foundation Tactile Policy]
resource_links:
  - {label: Project, url: "https://ftp1-policy.github.io/"}
  - {label: Code, url: "https://github.com/michaelyuancb/ftp1-policy"}
  - {label: Pretrained weights, url: "https://huggingface.co/MJJJJ1064/ftp1_v0426_50kstep"}
  - {label: Dataset, url: "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"}
summary: "FTP-1 maps touch from 21 sensor models into tokens for hand regions and shares one tactile expert across them. After fine-tuning on two previously unseen sensors, it completed 28 of 60 real trials, compared with 9 of 60 for the same architecture initialized without FTP-1 pretraining."
summary_ko: "FTP-1은 21종 센서의 접촉 신호를 손의 기능 영역별 token으로 바꿔 하나의 tactile expert를 학습한다. 처음 보는 센서 두 종에 fine-tuning한 뒤 실물 60회 중 28회 성공했고, 같은 구조에 FTP-1 pretraining을 적용하지 않은 비교군은 9회 성공했다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.contact-rich-manipulation, topic.tactile-sensing, topic.representation-learning, contribution.model, contribution.dataset, artifact.policy, artifact.encoder, artifact.training-recipe, modelscope.foundation-model, modelscope.generalist-model, release.open-code, release.training-code, release.open-weights, release.open-data, release.demo-video]
featured_tags: [modelname.ftp-1, lineage.pi0-5-based, unseen.unseen-sensor-model, evalcoverage.multi-embodiment-evaluation]
conditions:
  - label: "FTP-1 pretraining · 21 tactile sensors, 26 sources, about 3,000 hours"
    source: "Sections 2.1–2.4 and Appendices B–D"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelname.ftp-1, lineage.foundation-vla, adapt.module-addition, adapt.input-extension, family.vla, family.tactile-encoder, backbone.transformer, fusion.cross-attention, mechanism.flow-matching, objective.velocity-prediction, execution.action-chunking, trainstage.pretraining, learning.imitation-learning, traincoverage.multi-embodiment-training, resourcerole.training-source, alignment.cross-sensor, alignment.cross-embodiment, datasource.human-demonstrations, datasource.robot-demonstrations, modality.rgb, modality.language, modality.proprioception]
  - label: "UniVTAC simulation · Franka gripper · six tasks · FTP-1, 66.7%"
    source: "Tables 1, 4 and 9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelname.ftp-1, lineage.foundation-vla, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, evalcoverage.multi-task-evaluation, trainstage.fine-tuning, exposure.seen, eef.parallel-gripper, task.insertion, task.grasping, ablation.with-touch]
    sensors: &sim_touch
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC simulation · matched robot trajectories and pretraining budget · vision-only π0.5, 57.0%"
    source: "Table 4 and Appendix F.1"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, trainstage.fine-tuning, evalcoverage.multi-task-evaluation, ablation.vision-only, ablation.data-matched, ablation.compute-matched]
  - label: "UniVTAC simulation · NTP-1, tactile branch added at fine-tuning · 50.0%"
    source: "Section 4.2 and Table 10"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, trainstage.fine-tuning, ablation.with-touch, ablation.data-matched, adapt.module-addition]
    sensors: *sim_touch
  - label: "Seen sensor · Sharpa North and Wave hands · Twist Cap · FTP-1, 13/20"
    source: "Tables 2 and 9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelname.ftp-1, lineage.foundation-vla, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, eef.dexterous-hand, eefmodel.sharpa-wave, armcount.bimanual, exposure.seen, morphology.five-finger, ablation.with-touch]
    sensors: &dtc
      - [modality.touch, sensor.optical-tactile, use.policy-input, stage.training-and-inference]
  - label: "Seen sensor · Sharpa North and Wave hands · Twist Cap · vision-only π0.5, 8/20"
    source: "Tables 2 and 9"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, trainstage.fine-tuning, eef.dexterous-hand, eefmodel.sharpa-wave, armcount.bimanual, ablation.vision-only]
  - label: "New Dexmate robot with seen Sharpa DTC image sensors · Flip Book 85%, Wipe Dish 60%"
    source: "Tables 2 and 9, Appendix E.2"
    tags: [methodrole.proposed-method, modelname.ftp-1, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, eef.dexterous-hand, eefmodel.sharpa-wave, unseen.unseen-robot, heldfrom.pretraining-holdout, task.wiping, transfer.cross-embodiment-transfer, ablation.with-touch]
    sensors: *dtc
  - label: "Held-out Xense imager · Flexiv and Robotiq · Insert Hanoi 11/20, Insert USB 6/20"
    source: "Figure 6, Tables 3 and 9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelname.ftp-1, lineage.foundation-vla, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, unseen.unseen-sensor-model, heldfrom.pretraining-holdout, task.insertion, evalcoverage.multi-embodiment-evaluation, ablation.with-touch]
    sensors: &xense
      - [modality.touch, sensor.optical-tactile, use.policy-input, stage.training-and-inference]
  - label: "Held-out Xense imager · Flexiv and Robotiq · FTP-π0.5 without FTP-1 pretraining · Hanoi 1/20, USB 2/20"
    source: "Tables 3 and 9"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, eef.parallel-gripper, task.insertion, ablation.with-touch]
    sensors: *xense
  - label: "Held-out Contactile array · Franka and 3D-printed gripper · Wipe Board 11/20"
    source: "Figure 6, Tables 3 and 9"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, modelname.ftp-1, lineage.foundation-vla, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, unseen.unseen-sensor-model, heldfrom.pretraining-holdout, task.wiping, evalcoverage.multi-embodiment-evaluation, ablation.with-touch]
    sensors: &contactile
      - [modality.touch, granularity.per-taxel, use.policy-input, stage.training-and-inference]
  - label: "Held-out Contactile array · Wipe Board · FTP-π0.5 without FTP-1 pretraining, 6/20"
    source: "Tables 3 and 9"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.success-rate, task.wiping, ablation.with-touch]
    sensors: *contactile
  - label: "UniVTAC public deployment example · 32-step horizon, up to 16 commands between policy observations"
    source: "Public model config and UniVTAC FTP1 deploy.yml and deploy_policy.py, commit 89fa681"
    tags: [methodrole.proposed-method, modelname.ftp-1, evalenv.simulation, execution.action-chunking, execution.receding-horizon, inference.multi-step, repro.hyperparameters]
    sensors:
      - [modality.touch, sensormodel.gelsight-mini, origin.simulated, use.policy-input, stage.inference-only]
  - label: "Offline frozen image features · TacBench slip F1 and FeelAnyForce 3D force MAE"
    source: "Appendix F.3 and Table 12"
    tags: [methodrole.proposed-method, modelname.ftp-1, family.tactile-encoder, protocol.offline-evaluation, taskgen.representation-probing, taskgen.force-estimation, adapt.frozen-backbone, statistics.multiple-seeds]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, stage.offline-assessment]
figures:
  - image: /paper/p/2606.13102/images/ftp1-architecture.png
    alt:
      en: "Image, array and state encoders feed a shared tactile expert. The action expert reads tactile and vision-language tokens."
      ko: "Image·array·state encoder에서 나온 token을 shared tactile expert가 처리하고 action expert가 vision-language와 touch를 함께 읽는 구조."
    caption:
      en: "Follow the orange path from three input formats to one tactile expert. The blue action expert can read this stream alongside vision and language. Proprioception enters through adaptive normalization."
      ko: "주황색 경로를 따라가면 세 형태의 입력이 하나의 tactile expert에 모인다. 파란 action expert는 이 token과 vision-language를 함께 읽고, proprioception은 adaptive normalization으로 받는다."
    locator: Fig. 2
    source: https://arxiv.org/html/2606.13102v4#S2.F2
  - image: /paper/p/2606.13102/images/ftp1-tactile-slots.png
    alt:
      en: "Functional-area map of one hand, with numbered touch regions and separate wrist and finger force/torque slots."
      ko: "손 하나에 대응하는 tactile 기능 영역 번호와 손목·손가락 force/torque 전용 slot을 표시한 지도."
    caption:
      en: "The two sensing faces of a parallel gripper use thumb-tip slot 0 and index-tip slot 1. The red numbers identify a separate set of slots for force/torque signals."
      ko: "Parallel gripper 양쪽 센서는 엄지 끝 0번과 검지 끝 1번 slot에 대응한다. 빨간 번호는 손목·손가락 force/torque 신호에 배정한 별도 slot이다."
    locator: Fig. 3
    source: https://arxiv.org/html/2606.13102v4#S2.F3
  - image: /paper/p/2606.13102/images/ftp1-unseen-setups.png
    alt:
      en: "A Flexiv with Xense tactile images performs two insertions. A Franka with a Contactile array wipes a board."
      ko: "Xense tactile image를 쓰는 Flexiv의 두 insertion 과제와 Contactile array를 쓰는 Franka의 보드 닦기."
    caption:
      en: "The left setup tests transfer to an optical imager during alignment. The right tests an array during sustained contact. Each sensor-specific encoder was initialized anew for these tasks."
      ko: "왼쪽은 정렬이 필요한 insertion에서 새 optical imager를, 오른쪽은 접촉을 유지하는 wiping에서 새 array를 평가한다. 두 구성 모두 해당 sensor encoder를 새로 초기화했다."
    locator: Fig. 6
    source: https://arxiv.org/html/2606.13102v4#S3.F6
---

## At a Glance

- **Problem.** An optical fingertip produces an image, a tactile array samples a grid, and a force sensor reports a vector. A policy trained with one interface is difficult to reuse with another.
- **Contribution.** FTP-1 learns from 21 sensor models across 26 data sources, totaling about 3,000 hours of human and robot manipulation.
- **Mechanism.** Each sensor encodes touch by hand region. A shared tactile expert processes those tokens, and a π₀.₅ action expert reads them alongside vision and language.
- **Evidence.** On a new Xense sensor, FTP-1 completed 11/20 Hanoi insertions and 6/20 USB insertions. The same architecture without FTP-1 pretraining completed 1/20 and 2/20.
- **Limitation.** Transfer required 50–100 target demonstrations per task. Both new sensors belonged to modality families represented in pretraining.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

A parallel gripper has two sensing faces. A five-finger hand can feel contact at many more locations. FTP-1 gives both devices a common way to identify *where* a signal came from while letting each encoder specialize in *what* its sensor measures. [Sections 2.1–2.3](https://arxiv.org/html/2606.13102v4#S2)

1. **Assign a token to each active region.** The morphology-aware tactile token space (MTTS) has 24 slots per hand. Slots 0–14 cover hand regions, 15–20 carry wrist or finger force/torque, and 21–23 are reserved. A 224 × 224 tactile image passes through a three-layer sensor-specific ViT and a shared nine-layer T3 trunk to yield one CLS token. Arrays use Fourier features, a CNN and an MLP. Vectors use Fourier features and an MLP. Add a learned embedding for the hand side and region. [Fig. 3](https://arxiv.org/html/2606.13102v4#S2.F3) · [Tokenizer details](https://arxiv.org/html/2606.13102v4#A2.SS2)
2. **Predict the demonstrated action.** The 300M-parameter tactile expert and the vision-language expert each process their own tokens. Action queries attend to both streams and to action tokens. Proprioception and the flow timestep condition the action blocks through adaptive RMS normalization. For demonstrated actions A and Gaussian noise ε, training regresses ε − A by masked MSE. Each arm has slots for wrist translation (3), rotation (6), arm joints (7) and hand joints (32). Only supported controls contribute to loss. [Action space and attention mask](https://arxiv.org/html/2606.13102v4#A2) · [Loss implementation](https://github.com/michaelyuancb/ftp1-policy/blob/89fa681d6c014cce28300946b7526db808e0b1c1/src/openpi/models_pytorch/ftp1_pytorch.py#L468-L536)
3. **Adapt and run.** For a new sensor, initialize its input encoder from scratch and fine-tune on target demonstrations. Reuse the pretrained experts, region embeddings and, for images, the shared T3 trunk. At inference, integrate from noise toward an action chunk. In the public UniVTAC example, 10 denoising steps generate a 32-step chunk. The client sends up to 16 commands (seven arm-joint targets and one gripper command per step) before it reads the next observation. [Transfer setup](https://arxiv.org/html/2606.13102v4#S4) · [Model horizon](https://github.com/michaelyuancb/ftp1-policy/blob/89fa681d6c014cce28300946b7526db808e0b1c1/src/openpi/models_pytorch/ftp1_model_config.py#L27) · [UniVTAC configuration and client](https://github.com/michaelyuancb/ftp1-policy/tree/89fa681d6c014cce28300946b7526db808e0b1c1/UniVTAC/policy/FTP1)

{% assign slots = page.figures[1] %}
{% include paper-figure.html figure=slots lang="en" %}

## Evidence

UniVTAC used 50 demonstrations and 100 rollouts per task. The authors ran 20 trials per task on hardware. In the new-sensor rows, FTP-π₀.₅ uses the FTP-1 architecture and π₀.₅ initialization, with the tactile branch learned during target fine-tuning. [Protocol](https://arxiv.org/html/2606.13102v4#S3.SS1)

| Setting and task | Comparison | FTP-1 | Difference |
| --- | --- | ---: | ---: |
| Simulation · Franka gripper, GelSight Mini · 6 UniVTAC tasks | Vision-only π₀.₅, matched pretraining data and budget, 57.0% | 66.7% | +9.7 pp |
| Real · Sharpa North, Wave hands, seen Sharpa DTC images · Twist Cap | Vision-only π₀.₅, 8/20 | 13/20 | +25 pp |
| Real · Flexiv/Robotiq, new Xense images · Insert Hanoi | FTP-π₀.₅, 1/20 | 11/20 | +50 pp |
| Same setup · Insert USB | FTP-π₀.₅, 2/20 | 6/20 | +20 pp |
| Real · Franka, 3D-printed gripper, new Contactile array · Wipe Board | FTP-π₀.₅, 6/20 | 11/20 | +25 pp |

The Xense tasks used 100 target demonstrations each and Contactile used 50. Across these three tasks, the counts add up to 28/60 for FTP-1 and 9/60 for FTP-π₀.₅. [Seen hardware, Table 2](https://arxiv.org/html/2606.13102v4#S3.T2) · [New hardware, Table 3](https://arxiv.org/html/2606.13102v4#S4.T3) · [Matched simulation, Table 4](https://arxiv.org/html/2606.13102v4#S4.T4)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="en" %}

**Offline feature probe.** On TacBench, slip F1 rose from 0.725 for the original T3 encoder to 0.786 for the FTP-1 tokenizer. On FeelAnyForce, the linear force probe's mean absolute error rose from 0.273 to 0.424 N. Each used frozen features and three probe-training seeds. [Table 12](https://arxiv.org/html/2606.13102v4#A6.T12)

## Further Analysis

For a new gripper, the reusable design is the shared expert behind a small sensor-specific encoder. NTP-1 saw the same pretraining trajectories without touch and acquired the tactile branch at fine-tuning. Its 50.0% on UniVTAC versus FTP-1's 66.7% supports the value of that initialization, while leaving open how much the current touch frame changes an insertion command.

**Proposed check.** At matched USB misalignments, hold the checkpoint, vision, proprioception and noise fixed, substitute a delayed tactile frame, then measure the first lateral correction and eventual insertion success. [Table 10](https://arxiv.org/html/2606.13102v4#A5.T10) · [Authors' scope for low-level control](https://arxiv.org/html/2606.13102v4#S6) · [Related paper on within-chunk feedback · T-Rex](/paper/p/2606.17055/)

### Related Papers

- [How RoboTouch tests policies under 14 tactile sensor faults](/paper/p/2612.24575/)
- [How DextraVerse compares fingertip force and deformation](/paper/p/2612.25982/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Optical fingertip은 영상, tactile array는 격자, force sensor는 벡터를 출력한다. 한 센서용으로 학습한 policy를 다른 센서에서 재사용하기 어렵다.
- **기여.** FTP-1은 26개 출처에서 모은 21종 센서의 사람·로봇 조작 데이터 약 3,000시간으로 학습한다.
- **핵심 설계.** 센서별로 접촉을 손의 기능 영역에 대응하는 token으로 바꾼다. Shared tactile expert가 이 token을 처리하고, π₀.₅ action expert가 vision·language와 함께 읽는다.
- **검증.** 새 Xense 센서에서 FTP-1은 Hanoi insertion 11/20회, USB insertion 6/20회 성공했다. 같은 구조에서 FTP-1 pretraining을 생략한 비교군은 각각 1/20회와 2/20회였다.
- **한계.** 새 센서에 적응할 때 과제당 시연 50~100개를 사용했다. 두 센서 모두 pretraining에서 접한 modality 계열에 속한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 다른 센서의 접촉을 같은 policy가 읽는 방법

Parallel gripper는 두 접촉면에서 신호를 얻고, 다섯 손가락 손은 더 많은 부위에서 접촉을 감지한다. FTP-1은 신호를 **어디서** 얻었는지는 공통 표기로 기록하고, 센서가 **무엇을** 측정하는지는 각 encoder가 처리하도록 설계했다. [Sections 2.1–2.3](https://arxiv.org/html/2606.13102v4#S2)

1. **활성 영역마다 token 하나를 만든다.** Morphology-aware tactile token space(MTTS)는 한 손에 24개 slot을 둔다. 0–14는 손의 접촉 부위, 15–20은 손목·손가락의 force/torque, 21–23은 예비 slot이다. 224 × 224 tactile image는 센서별 3-layer ViT와 공유 9-layer T3 trunk를 거쳐 CLS token 하나가 된다. Array는 Fourier feature·CNN·MLP, vector는 Fourier feature·MLP로 압축한다. 여기에 좌우 손과 기능 영역을 나타내는 embedding을 더한다. [Fig. 3](https://arxiv.org/html/2606.13102v4#S2.F3) · [Tokenizer 상세](https://arxiv.org/html/2606.13102v4#A2.SS2)
2. **시연 action을 예측한다.** 300M-parameter tactile expert와 vision-language expert는 각자 자기 token을 처리한다. Action query는 두 stream과 action token 모두를 읽는다. Proprioception과 flow timestep은 adaptive RMS normalization으로 action block에 들어간다. 시연 action A와 Gaussian noise ε에 대해 ε − A를 masked MSE로 학습한다. 각 팔에 손목 translation 3개·rotation 6개, 팔 관절 7개와 손 관절 32개의 slot이 있고, 해당 로봇이 제어할 수 있는 차원만 loss에 포함한다. [Action space와 attention mask](https://arxiv.org/html/2606.13102v4#A2) · [Loss 구현](https://github.com/michaelyuancb/ftp1-policy/blob/89fa681d6c014cce28300946b7526db808e0b1c1/src/openpi/models_pytorch/ftp1_pytorch.py#L468-L536)
3. **새 센서에 적응한 뒤 실행한다.** 해당 센서의 input encoder를 새로 초기화하고 목표 과제 시연으로 fine-tuning한다. Expert와 영역 embedding은 pretrained checkpoint에서 가져오고, 영상형 센서에는 공유 T3 trunk도 재사용한다. Inference에서는 noise에서 action chunk 방향으로 적분한다. 공개 UniVTAC 예제는 denoising 10 step으로 32-step chunk를 만든다. Simulator client는 팔 관절 7개와 gripper의 목표값을 최대 16시점까지 보낸 뒤 다음 observation을 읽는다. [Transfer 설정](https://arxiv.org/html/2606.13102v4#S4) · [Model horizon](https://github.com/michaelyuancb/ftp1-policy/blob/89fa681d6c014cce28300946b7526db808e0b1c1/src/openpi/models_pytorch/ftp1_model_config.py#L27) · [UniVTAC 설정과 client](https://github.com/michaelyuancb/ftp1-policy/tree/89fa681d6c014cce28300946b7526db808e0b1c1/UniVTAC/policy/FTP1)

{% assign slots = page.figures[1] %}
{% include paper-figure.html figure=slots lang="ko" %}

## 학습에서 본 센서와 새 센서의 성공률

UniVTAC에서는 과제당 시연 50개로 학습하고 100회 rollout했다. 실물에서는 과제당 20회 평가했다. 새 센서의 비교군 FTP-π₀.₅는 FTP-1과 같은 구조에 π₀.₅ 가중치를 불러오고, 목표 과제를 fine-tuning할 때 tactile branch를 학습한다. [평가 조건](https://arxiv.org/html/2606.13102v4#S3.SS1)

| 환경과 과제 | 비교군 | FTP-1 | 차이 |
| --- | --- | ---: | ---: |
| Simulation · Franka gripper, GelSight Mini · UniVTAC 6개 과제 | Pretraining 데이터와 예산을 맞춘 vision-only π₀.₅, 57.0% | 66.7% | +9.7%p |
| 실물 · Sharpa North, Wave 손, 학습에서 본 Sharpa DTC image · Twist Cap | Vision-only π₀.₅, 8/20 | 13/20 | +25%p |
| 실물 · Flexiv/Robotiq, 새 Xense image · Insert Hanoi | FTP-π₀.₅, 1/20 | 11/20 | +50%p |
| 같은 장비 · Insert USB | FTP-π₀.₅, 2/20 | 6/20 | +20%p |
| 실물 · Franka, 3D-printed gripper, 새 Contactile array · Wipe Board | FTP-π₀.₅, 6/20 | 11/20 | +25%p |

Xense는 과제별 시연 100개, Contactile은 50개로 fine-tuning했다. 세 과제의 성공 횟수를 합하면 FTP-1은 28/60회, FTP-π₀.₅는 9/60회다. [기존 센서, Table 2](https://arxiv.org/html/2606.13102v4#S3.T2) · [새 센서, Table 3](https://arxiv.org/html/2606.13102v4#S4.T3) · [동일 예산 simulation, Table 4](https://arxiv.org/html/2606.13102v4#S4.T4)

{% assign hardware = page.figures[2] %}
{% include paper-figure.html figure=hardware lang="ko" %}

**Offline feature probe.** TacBench에서 slip F1은 원래 T3 encoder의 0.725에서 FTP-1 tokenizer의 0.786으로 올랐다. FeelAnyForce에서는 linear force probe의 평균 절대 오차가 0.273 N에서 0.424 N으로 커졌다. 두 평가는 feature를 고정하고 각각 세 seed로 probe를 학습했다. [Table 12](https://arxiv.org/html/2606.13102v4#A6.T12)

## 추가 분석

새 gripper에 가져갈 설계는 센서별 encoder 뒤에서 공유하는 tactile expert다. NTP-1은 같은 pretraining 궤적을 touch 없이 본 뒤 fine-tuning 때 tactile branch를 추가했다. UniVTAC의 NTP-1 50.0%와 FTP-1 66.7% 차이는 tactile pretraining으로 얻은 초기값의 가치를 보여주며, 실제 insertion 명령이 현재 touch frame에 얼마나 반응하는지는 별도로 측정할 수 있다.

**확인 제안.** USB가 같은 방향으로 어긋난 상태에서 checkpoint·vision·proprioception·noise를 고정하고 현재 touch를 지연된 frame으로 바꿔, 첫 측면 보정량과 최종 삽입 성공 여부를 함께 측정한다. [Table 10](https://arxiv.org/html/2606.13102v4#A5.T10) · [저자들이 제시한 low-level control의 범위](https://arxiv.org/html/2606.13102v4#S6) · [Chunk 안에서 접촉을 다시 읽는 T-Rex](/paper/p/2606.17055/)

### 관련 논문

- [RoboTouch가 14가지 촉각 센서 오류에서 정책을 평가하는 방식](/paper/p/2612.24575/)
- [DextraVerse가 손끝의 힘과 변형 신호를 비교한 실험](/paper/p/2612.25982/)
