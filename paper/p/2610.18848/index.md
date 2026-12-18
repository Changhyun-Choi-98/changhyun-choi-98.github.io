---
layout: paper-brief
title: "Contact Trajectory Prompting: In-Context Transfer of Contact-Rich Behaviors from a Single Demonstration"
description: "Contact Trajectory Prompting matches live fingertip forces and deformation to one demonstration. A frozen robot policy achieved 78.7% success on nine unseen objects."
permalink: /paper/p/2610.18848/
nav_exclude: true
section: paper
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2026-10-13
language: en
comments: false
comment_id: paper-2610.18848
paper_id: arxiv:2610.18848
paper_version: v1
venue: arXiv preprint, 2026
authors: [Xian Nie, Yujie Zang, Yuhang Zheng, Yupeng Zheng, Songen Gu, Wendi Chen, Chuan Wen, Cewu Lu, Wenchao Ding, Junchi Yan, Shuicheng Yan]
affiliations: [Shanghai Jiao Tong University, TARS Robotics, National University of Singapore, "Institute of Automation, Chinese Academy of Sciences", Fudan University]
paper_url: https://arxiv.org/abs/2610.18848v1
resource_links:
  - {label: Project, url: "https://ctp-robotics.github.io/project_page/"}
aliases: [CTP, Contact Trajectory Prompting, Photonic FingerMAX, Xense]
summary: "CTP turns one demonstration into a contact prompt. A frozen policy reads the 6D wrench measured at each of two fingertips and their optical deformation maps, achieving 78.7% success across nine unseen objects against 65.7% for the strongest baseline."
summary_ko: "CTP는 demonstration 한 편에서 contact prompt를 만들고, 양쪽 fingertip에서 각각 실측한 6D wrench와 optical deformation map을 읽어 동작을 조절한다. 처음 보는 물체 9개에서 success rate는 78.7%, 가장 높은 baseline은 65.7%였다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.policy, learning.imitation-learning, goal.success-improvement, goal.generalization, armcount.single-arm, armmodel.xarm-7, morphology.two-finger, cameraview.external-camera, cameraview.multi-view]
featured_tags: [signal.measured-fingertip-6d-wrench, exposure.one-shot, mechanism.flow-matching, lineage.dinov2-based, evalenv.real-robot]
conditions:
  - label: "Real robot · one-shot wiping on unseen objects · CTP"
    source: "Sections III-B1 and IV, Table I"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, evalenv.real-robot, task.wiping, unseen.unseen-object, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, fusion.cross-attention, execution.action-chunking, execution.receding-horizon, modality.rgb, modality.proprioception]
    sensors: &contact
      - [site.fingertip, modality.force-torque, signal.6d-wrench, origin.measured, granularity.per-finger, use.policy-input, stage.training-and-inference]
      - [site.fingertip, sensor.optical-tactile, modality.touch, signal.deformation-field, granularity.per-finger, use.policy-input, stage.training-and-inference]
  - label: "Real robot · one-shot cap rotation on unseen objects · CTP"
    source: "Sections III-B1 and IV, Table I"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, evalenv.real-robot, unseen.unseen-object, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, fusion.cross-attention, execution.action-chunking, execution.receding-horizon, modality.rgb, modality.proprioception]
    sensors: *contact
  - label: "Real robot · one-shot insertion on unseen objects · CTP"
    source: "Sections III-B1 and IV, Table I"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, evalenv.real-robot, task.insertion, unseen.unseen-object, exposure.one-shot, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, fusion.cross-attention, execution.action-chunking, execution.receding-horizon, modality.rgb, modality.proprioception]
    sensors: *contact
  - label: "Real robot · wiping with contact height shifted by ±2 cm · full online contact"
    source: "Section III-B1 and Fig. 7"
    base_model: modelname.dinov2
    tags: [methodrole.proposed-method, family.vision-encoder, lineage.vision-encoder, adapt.frozen-backbone, evalenv.real-robot, task.wiping, protocol.closed-loop-rollout, metric.success-rate, mechanism.flow-matching, robust.object-perturbation]
    sensors: *contact
  - label: "Real robot · π₀.₅-FT baseline · one reference for test-time fine-tuning · 37.0%"
    source: "Section IV-A3 and Table I"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, modelscope.foundation-model, adapt.input-extension, trainstage.post-training, trainstage.fine-tuning, trainstage.test-time-adaptation, evalenv.real-robot, exposure.one-shot, unseen.unseen-object, task.wiping, task.insertion, metric.success-rate, protocol.closed-loop-rollout]
    sensors: *contact
  - label: "Real robot · DP-FT baseline · one reference for test-time fine-tuning · 40.7%"
    source: "Section IV-A3 and Table I"
    tags: [methodrole.baseline, modelname.diffusion-policy, adapt.input-extension, trainstage.fine-tuning, trainstage.test-time-adaptation, evalenv.real-robot, exposure.one-shot, unseen.unseen-object, task.wiping, task.insertion, metric.success-rate, protocol.closed-loop-rollout]
    sensors: *contact
  - label: "Real robot · BPP* baseline · Behavior Prompting Policy extended with bilateral contact inputs · 65.7%"
    source: "Section IV-A3 and Table I"
    tags: [methodrole.baseline, modelname.bpp, adapt.input-extension, evalenv.real-robot, exposure.one-shot, unseen.unseen-object, task.wiping, task.insertion, metric.success-rate, protocol.closed-loop-rollout]
    sensors: *contact
figures:
  - image: /paper/p/2610.18848/images/ctp-architecture.png
    locator: Fig. 2
    source: "https://arxiv.org/pdf/2610.18848v1#page=3"
    alt: {en: "Reference motion and bilateral contact enter the prompt encoder. Live observations attend to its tokens before action generation.", ko: "Reference motion과 양쪽 fingertip 신호가 prompt encoder에 들어간다. 현재 observation은 action을 생성하기 전에 prompt token을 조회한다."}
    caption: {en: "The lower panel separates the reference episode from live observations. At test time the reference is encoded once and kept in memory.", ko: "아래 패널에서 reference episode와 현재 observation이 따로 들어간다. 새 물체를 평가할 때는 reference를 한 번만 encoding한다."}
  - image: /paper/p/2610.18848/images/ctp-real-setup.png
    locator: Fig. 4
    source: "https://arxiv.org/pdf/2610.18848v1#page=5"
    alt: {en: "The xArm 7 gripper carries force/torque and optical tactile sensors on its two fingers. Training and unseen objects occupy separate regions.", ko: "xArm 7의 두 손가락에 F/T sensor와 optical tactile sensor가 달려 있다. 왼쪽은 학습 물체, 오른쪽은 테스트 물체다."}
    caption: {en: "Separate devices supply each finger’s wrench and deformation map. The orange region contains the held-out test objects.", ko: "각 finger의 wrench와 deformation map은 서로 다른 센서에서 나온다. 주황색 점선 안에 있는 물체가 held-out test object다."}
---

## At a Glance

- **Problem.** A wiping motion can look the same on camera even when the desired contact force changes.
- **Contribution.** One demonstration on the target object specifies the intended contact behavior.
- **Novelty.** Live fingertip measurements query a time-ordered record of how contact evolved in that demonstration.
- **Evidence.** On three real tasks and nine held-out objects, CTP reached 78.7% versus 65.7% for BPP*, the strongest baseline.
- **Limit.** The gripper supplies both fingertip wrench and optical deformation. The experiment establishes their combined performance.

## Mechanism

A light wipe and a heavy wipe can trace the same path. CTP represents the reference contact separately from the contact the gripper feels while repeating the task.

| Stage | What to implement |
| --- | --- |
| Reference input | For each timestamp record relative end-effector position, left and right 6D wrenches (12 values), and each fingertip’s 35 × 20 × 3 displacement map. Take 64 uniformly spaced samples and 64 farthest-point samples in wrench space, then restore temporal order. |
| Architecture | Encode maps with a CNN and wrenches with an MLP. Use end-effector position to query the two fingers. Temporal convolutions and pooling yield 16 ordered 128D prompt tokens. Online RGB features (frozen DINOv2) and eight steps of state/contact history query these tokens through cross-attention. |
| Training | Pretrain by masking one finger and reconstructing motion and bilateral contact. Pair different episodes of the same behavior to train the policy. For action chunk A and Gaussian noise ε, interpolate from ε to A and regress velocity A−ε with squared error. An auxiliary loss with weight 0.1 supervises future wrench changes using measured wrench. |
| Inference | Cache the demonstration once. With all weights frozen, take 16 Euler steps to generate 32 actions (3 translation, 6 rotation representation, 1 gripper). Execute the first 16, read the sensors again, and repeat. |

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Evidence

**Real robot, authors’ task suite.** An xArm 7 and custom two-finger gripper recorded synchronized streams at 30 Hz. Each fingertip had a Photonic FingerMAX six-axis F/T sensor and a separate Xense optical tactile sensor. The held-out tasks were wiping, cap rotation and insertion. [Setup](https://arxiv.org/pdf/2610.18848v1#page=5)

| Evaluation | Main result |
| --- | --- |
| Nine unseen objects, four references per object, three trials per reference (108 trials per method). Success requires task completion and matching the demonstrated behavior. | CTP **78.7%**, BPP* **65.7%**, DP-FT **40.7%**, π₀.₅-FT **37.0%**. Both FT baselines fine-tune on the single reference before evaluation. On insertion object C, BPP* reached 41.7% and CTP 33.3%. [Table I](https://arxiv.org/pdf/2610.18848v1#page=6) |
| Wiping on a training object, with contact height shifted by ±2 cm. The reference stays available in both variants. | **95.8%** with live contact and **20.8%** with live contact removed. Both reached 100% at nominal height. [Fig. 7](https://arxiv.org/pdf/2610.18848v1#page=7) |

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

CTP preserves each finger’s contact history so the policy can compare live contact with a reference demonstration.

**Limitation.** In the wiping test at ±2 cm, removing live fingertip wrenches and optical maps together cost 75 percentage points of success, leaving each input’s contribution open. [Fig. 7](https://arxiv.org/pdf/2610.18848v1#page=7)

**Proposed check.** Keep the trained policy and reference demonstration fixed. At each height, compare wiping success with wrench alone, maps alone and both to see which signal the policy relies on as contact occurs earlier or later.

### Related Papers

- [How Dataset as Policy adapts recorded motions with stereo vision and touch](/paper/p/2612.14378/)
- [How TouchMem ties tactile readings to reusable code](/paper/p/2612.01109/)
- [How DexMem remembers fingertip events after contact ends](/paper/p/2612.21537/)

<!-- paper:ko -->


## 한눈에 보기

- **문제.** 같은 경로로 닦아도 약하게 누를 때와 세게 누를 때의 동작은 다르다. 카메라만 보면 이 차이를 놓치기 쉽다.
- **기여.** 새 물체에서 얻은 demonstration 한 편으로 원하는 contact 강도와 방향을 지정한다.
- **Novelty.** Policy는 현재의 fingertip 신호로 reference를 조회해, 그 동작의 어느 시점에서 어떤 contact가 필요했는지 읽는다.
- **실험.** 실제 로봇의 세 task에서 물체 9개를 바꿔 평가했다. Success rate는 CTP 78.7%, 가장 높은 baseline인 BPP* 65.7%였다.
- **한계.** Gripper는 fingertip wrench와 optical deformation을 함께 사용한다. 보고된 성능은 두 입력을 함께 썼을 때의 값이다.

## Reference에서 action까지

천을 같은 경로로 밀어도 원하는 압력은 달라질 수 있다. CTP는 demonstration이 보여준 contact와 실행 중 gripper가 느끼는 contact를 따로 처리한다.

| 단계 | 구현에 필요한 내용 |
| --- | --- |
| Reference input | 각 시점의 상대 end-effector position, 양쪽 fingertip에서 각각 읽은 6D wrench(총 12개 값), fingertip별 35 × 20 × 3 displacement map을 기록한다. 시간축에서 균일하게 64개, wrench 공간에서 farthest-point sampling으로 64개를 뽑아 시간순으로 정렬한다. |
| Architecture | Map은 CNN, wrench는 MLP로 encoding한다. End-effector position을 query로 두 finger feature를 읽고, temporal convolution과 pooling으로 128D prompt token 16개를 만든다. 현재 RGB의 frozen DINOv2 feature와 최근 8 step의 state·contact가 cross-attention으로 prompt를 조회한다. |
| Training | 한 손가락 입력을 masking하고 motion과 양쪽 contact를 복원하도록 pretraining한다. 이어서 같은 행동의 서로 다른 episode를 짝지어 policy를 학습한다. Gaussian noise ε에서 action chunk A로 보간한 뒤 velocity A−ε를 squared error로 학습한다. 가중치 0.1의 auxiliary loss는 실측 wrench로 미래 wrench 변화를 학습시킨다. |
| Inference | Demonstration은 한 번 encoding해 cache한다. Weight를 고정한 채 Euler step 16회로 action 32개를 만든다. 각 action은 translation 3개, rotation representation 6개, gripper 1개다. 앞의 16개를 실행한 뒤 센서를 다시 읽는다. |

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 실제 로봇에서 무엇이 달라졌나

**Real robot · 저자 자체 task suite.** xArm 7의 custom two-finger gripper로 센서 신호를 30 Hz에 맞춰 기록했다. 각 fingertip에 Photonic FingerMAX 6축 F/T sensor와 별도의 Xense optical tactile sensor를 달았다. Test task는 wiping, cap rotation, insertion이다. [실험 setup](https://arxiv.org/pdf/2610.18848v1#page=5)

| 평가 조건 | 핵심 결과 |
| --- | --- |
| 처음 보는 물체 9개, 물체당 reference 4개, reference당 3회로 방법마다 총 108회. Task를 끝내고 demonstration의 강도·방향까지 맞춰야 성공이다. | CTP **78.7%**, BPP* **65.7%**, DP-FT **40.7%**, π₀.₅-FT **37.0%**였다. 두 FT baseline은 평가 전에 reference 한 개로 fine-tuning했다. Insertion 물체 C에서는 BPP* 41.7%, CTP 33.3%였다. [Table I](https://arxiv.org/pdf/2610.18848v1#page=6) |
| 학습에 쓴 wiping 물체의 contact 높이를 ±2 cm 바꿨다. 두 조건 모두 같은 reference를 볼 수 있다. | 실행 중 contact를 읽으면 **95.8%**, 해당 입력을 끄면 **20.8%**였다. 원래 높이에서는 둘 다 100%였다. [Fig. 7](https://arxiv.org/pdf/2610.18848v1#page=7) |

{% assign hardware = page.figures[1] %}
{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

CTP는 손가락별 contact history를 유지해 policy가 지금 느끼는 접촉을 reference demonstration과 비교할 수 있게 한다.

**한계.** 닦을 면의 높이를 ±2 cm 바꿨을 때 live fingertip wrench와 optical map을 함께 끄자 평균 success rate가 75%p 떨어졌다. 이 비교만으로는 각 신호가 얼마나 기여했는지 알기 어렵다. [Fig. 7](https://arxiv.org/pdf/2610.18848v1#page=7)

**확인 제안.** 학습한 policy와 reference demonstration을 고정하고 각 높이에서 wrench만, map만, 둘 다 쓸 때의 success rate를 비교하면 접촉 시점이 달라질 때 policy가 어느 신호에 의존하는지 확인할 수 있다.

### 관련 논문

- [Dataset as Policy가 스테레오 영상과 촉각으로 기록된 동작을 수정하는 방법](/paper/p/2612.14378/)
- [TouchMem이 촉각 기록과 재사용 가능한 코드를 연결하는 방법](/paper/p/2612.01109/)
- [DexMem이 접촉이 끝난 뒤에도 손끝에 가해진 자극을 기억하는 방식](/paper/p/2612.21537/)
