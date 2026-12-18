---
layout: paper-brief
nav_exclude: true
section: paper
title: "T-Rex: Tactile-Reactive Dexterous Manipulation"
description: "T-Rex revises a robot hand’s action plan every four commands using fingertip feedback. On six real tasks, mean progress reached 65% versus 42% without touch."
paper_id: arxiv:2606.17055
permalink: /paper/p/2606.17055/
comment_id: paper-2606.17055
date: 2026-12-06
last_modified_at: 2026-12-18
published_on: 2026-06-15
language: en
comments: true
authors: [Dantong Niu, Zhuoyang Liu, Zekai Wang, Boning Shao, Zhao-Heng Yin, Anirudh Pai, Yuvan Sharma, Stefano Saravalle, Ruijie Zheng, Jing Wang, Ryan Punamiya, Mengda Xu, Yuqi Xie, Yunfan Jiang, Letian Fu, Konstantinos Kallidromitis, Matteo Gioia, Junyi Zhang, Jiaxin Ge, Haiwen Feng, Fabio Galasso, Wei Zhan, David M. Chan, Yutong Bai, Roei Herzig, Jiahui Lei, Fei-Fei Li, Ken Goldberg, Jitendra Malik, Pieter Abbeel, Yuke Zhu, Danfei Xu, "Jim (Linxi) Fan", Trevor Darrell]
affiliations: [UC Berkeley, NVIDIA, Stanford, Panasonic, La Sapienza University, ItalAI]
venue: "arXiv, 2026"
paper_version: v2
paper_url: https://arxiv.org/abs/2606.17055v2
aliases: [T-Rex, T Rex, TRex, 티렉스]
resource_links:
  - {label: Project, url: "https://tactile-rex.github.io/"}
  - {label: Code, url: "https://github.com/ZhuoyangLiu2005/T-Rex"}
  - {label: Dataset overview, url: "https://tactile-rex.github.io/dataset/"}
  - {label: Dataset, url: "https://huggingface.co/datasets/zekaiwang/trex_dataset"}
  - {label: Pretrained weights, url: "https://huggingface.co/miniFranka/T-Rex_pretrain_mecka22k_epoch1"}
  - {label: Midtrained weights, url: "https://huggingface.co/miniFranka/T-Rex_midtrain_mecka23k_ucb100_vqvae_epoch6"}
summary: "T-Rex updates a 16-step action plan with fresh fingertip feedback every four commands. On six real-robot tasks, its mean progress score was 65%, compared with 60% for synchronous refinement and 42% with touch removed."
summary_ko: "T-Rex는 16개 명령을 한 번에 계획하고, 네 명령마다 손끝의 접촉을 다시 읽어 동작을 보정한다. 실물 6개 과제의 평균 progress score는 전체 모델 65%, synchronous refinement 60%, tactile input 제거 42%였다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.model, contribution.dataset, artifact.policy, artifact.training-recipe, release.open-code, release.open-weights, release.open-data, release.demo-video]
featured_tags: [modelname.t-rex, signal.estimated-fingertip-6d-wrench, execution.asynchronous-inference, eefmodel.sharpa-wave]
conditions:
  - label: "Real robot · full T-Rex · Vega-1 with two Sharpa Wave hands · 12 tasks · partial credit"
    source: "Sections 4–5, Tables 1 and 4, Appendix D and the authors' dataset card"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, modelname.t-rex, lineage.vlm, adapt.module-addition, family.vla, system.reactive-policy, backbone.mixture-of-experts, mechanism.flow-matching, objective.velocity-prediction, inference.multi-step, acceleration.caching, execution.asynchronous-inference, execution.action-chunking, evalenv.real-robot, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.success-rate, metric.task-score, embodiment.fixed-base-arm, armcount.bimanual, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, modality.language, modality.rgb, cameraview.multi-view, cameraview.head-camera, cameraview.wrist-camera, action.cartesian-delta, action.joint-position, frame.end-effector-frame, task.wiping, object.deformable-object, object.fragile-object, scenario.multi-stage, goal.control-responsiveness]
    sensors: &full_touch
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.6d-wrench, signal.indentation-map, origin.estimated, use.policy-input, stage.training-and-inference]
  - label: "Six-task ablation · full asynchronous refinement · 65%"
    source: Table 2
    tags: [methodrole.proposed-method, modelname.t-rex, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, eefmodel.sharpa-wave, execution.asynchronous-inference, ablation.with-touch]
    sensors: *full_touch
  - label: "Six-task ablation · synchronous refinement · 60%"
    source: Table 2
    tags: [methodrole.ablation, modelname.t-rex, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, eefmodel.sharpa-wave, ablation.with-touch]
    sensors: *full_touch
  - label: "Six-task ablation · all tactile inputs removed · 42%"
    source: Table 2
    tags: [methodrole.ablation, modelname.t-rex, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, eefmodel.sharpa-wave, ablation.without-touch]
  - label: "Six-task ablation · instantaneous wrench and deformation, temporal force encoder removed · 58%"
    source: Table 2
    tags: [methodrole.ablation, modelname.t-rex, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, ablation.with-touch]
    sensors: *full_touch
  - label: "EgoScale · strongest baseline · same bimanual setup and 12 tasks · 35%"
    source: "Table 1 and Appendix E"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, armcount.bimanual, eefmodel.sharpa-wave, ablation.without-touch]
  - label: "π0.5 without touch · same 12 tasks · 17%"
    source: "Table 1 and Appendix E"
    tags: [methodrole.baseline, modelname.pi0-5, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, ablation.without-touch]
  - label: "π0.5 with force and robot state · same 12 tasks · 6%"
    source: "Section 5.1, Table 1 and Appendix E"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.input-extension, trainstage.fine-tuning, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, modality.proprioception, ablation.with-touch]
    sensors:
      - [modality.force-torque, site.fingertip, granularity.per-finger, signal.6d-wrench, origin.estimated, use.policy-input]
  - label: "ViTacFormer · 12 real-robot tasks · 3%"
    source: "Table 1 and Appendix E"
    tags: [methodrole.baseline, modelname.vitacformer, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "Reactive Diffusion Policy · 12 real-robot tasks · 6%"
    source: "Table 1 and Appendix E"
    tags: [methodrole.baseline, modelname.rdp, mechanism.diffusion, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate]
  - label: "Tactile-VLA · 12 real-robot tasks · 15%"
    source: "Table 1 and Appendix E"
    tags: [methodrole.baseline, family.vla, evalenv.real-robot, protocol.closed-loop-rollout, metric.task-score, metric.success-rate, ablation.with-touch]
  - label: "Pretraining · human head-view video and retargeted arm/hand motion · 22,889 h"
    source: Section 4.3
    tags: [modelname.t-rex, trainstage.pretraining, learning.imitation-learning, datasource.human-video, cameraview.egocentric, ablation.without-touch]
  - label: "T-Rex mid-training collection · 100 h · 22 motor primitives · synchronized tactile teleoperation"
    source: "Sections 3 and 4.3, Appendix G and the authors' dataset card"
    tags: [modelname.t-rex, resourcerole.introduced, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.teleoperation, dataunit.trajectory, alignment.time-synchronized, traincoverage.multi-task-training, armcount.bimanual, eefmodel.sharpa-wave, cameraview.multi-view, modality.rgb, modality.proprioception]
    sensors:
      - [modality.touch, modality.force-torque, site.fingertip, granularity.per-finger, signal.6d-wrench, signal.indentation-map, origin.estimated, stage.data-collection]
figures:
  - image: /paper/p/2606.17055/images/trex-training-overview.png
    alt:
      en: "Human video and bimanual robot demonstrations feed three experts. Example evaluation tasks appear on the right."
      ko: "왼쪽의 human video, 아래의 양손 robot demonstration, 중앙의 세 expert와 오른쪽의 평가 과제."
    caption:
      en: "Read left to right for training, then compare the green and purple boxes. Human video trains visual planning, robot demonstrations add contact experience, and the two experts run at different rates during execution."
      ko: "학습 데이터는 왼쪽과 아래에서 들어온다. 녹색 action expert는 시각으로 계획을 세우고, 보라색 tactile expert는 실행 중 더 자주 접촉을 읽는다."
    locator: Fig. 1
    source: https://arxiv.org/html/2606.17055v2#S0.F1
  - image: /paper/p/2606.17055/images/trex-cascaded-denoising.png
    alt:
      en: "The action expert hands a partially denoised action to a tactile expert. A timing diagram shows four tactile updates per slow cycle."
      ko: "Action expert가 중간 denoising 상태를 tactile expert에 넘기고, 한 slow cycle 안에 네 번 보정하는 timing diagram."
    caption:
      en: "At lower left, step 6 is the handoff between experts. Follow the purple ticks at lower right. Each tick reads fresh touch and starts again from the cached intermediate action."
      ko: "왼쪽 아래의 6번째 step에서 두 expert가 연결된다. 오른쪽 아래의 보라색 tick마다 새 tactile input을 읽고 같은 중간 action에서 마지막 네 step을 다시 계산한다."
    locator: Fig. 3
    source: https://arxiv.org/html/2606.17055v2#S4.F3
---

## At a Glance

- **Problem.** A card can slip inside its sleeve while a robot is still executing the movements planned from the last camera frame.
- **Contribution.** T-Rex lets two dexterous hands revise an action chunk as contact changes.
- **Mechanism.** A slow action expert starts denoising. A fast expert finishes it repeatedly using recent fingertip wrench and deformation.
- **Evidence.** Across 12 real tasks with 16 trials each, T-Rex scored 65% and EgoScale 35%. Multistage tasks awarded partial credit.
- **Limitation.** The authors still observed sliding misalignment during card extraction and excess force when squeezing toothpaste.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

An *action chunk* is a sequence of future commands predicted together. During card extraction, the head and two wrist cameras can show where the sleeve is. The fingers can feel the card move before the next visual plan arrives. T-Rex divides the computation at that point. [Architecture](https://arxiv.org/html/2606.17055v2#S4.F3)

1. **Encode contact.** Each of ten fingertips supplies 16 frames of estimated 6D wrench (three forces and three moments). A temporal VQ-VAE maps each finger's history to one of 64 codes. The model concatenates the code embedding, an MLP projection of the current wrench, and features from a frozen CNN on the current deformation-depth map. [Appendix C](https://arxiv.org/html/2606.17055v2#A3)
2. **Learn from demonstrations.** The Qwen3-VL-2B-based latent expert predicts future visual features. For a demonstrated chunk A and Gaussian noise ε, the two action-generating experts learn the velocity ε − A at x(τ) = (1 − τ)A + τε. The action expert trains across the full noise range, the tactile expert at τ ≤ 0.4 with a detached slow-stream cache. The total loss adds both velocity MSEs and 0.5 times the future-feature loss. Training progresses from 22,889 hours of human video to 100 hours of tactile robot demonstrations across 22 motor primitives, then about 100 demonstrations per target skill. The public robot dataset card lists 5,464 episodes (about 50 hours). [Training objective](https://arxiv.org/html/2606.17055v2#S4.SS2) · [Training stages](https://arxiv.org/html/2606.17055v2#S4.SS3) · [Dataset card](https://huggingface.co/datasets/zekaiwang/trex_dataset)
3. **Update during execution.** The action expert takes six Euler steps from noise (τ = 1) to τ = 0.4. It caches the partial action and visual-language/action keys and values. At action offsets 0, 4, 8 and 12, the tactile expert reads fresh touch and takes four steps from that boundary to τ = 0. The policy predicts 16 × 62 values. Each hand contributes a 3D wrist displacement and a 6D rotation relative to the wrist pose at chunk start, plus 22 absolute finger-joint targets. Figure 3 depicts roughly 5 Hz planning and 20 Hz tactile updates. A separate 300 Hz controller tracks the commands. [Algorithm 1](https://arxiv.org/html/2606.17055v2#A2) · [Robot control](https://arxiv.org/html/2606.17055v2#A4) · [Action encoding](https://github.com/ZhuoyangLiu2005/T-Rex/blob/ba4047ce3e9f3d2013d60de600e136897e90ccb8/utils/gen_json_tac_deltabase_eef_bimanual_parallel.py#L227-L247)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="en" %}

## Evidence

The authors used a fixed-base Dexmate Vega-1 and two 22-DoF Sharpa Wave hands. Each method ran 16 trials per task with randomized object poses. In a page flip, for example, touching the page earns partial credit. The percentages below average the rubric over trials and then over tasks. [Protocol](https://arxiv.org/html/2606.17055v2#S5.SS1) · [Task rubrics](https://arxiv.org/html/2606.17055v2#A6)

| Real-robot comparison | Comparison score | Full T-Rex | Difference |
| --- | ---: | ---: | ---: |
| 12 tasks · EgoScale, strongest baseline | 35% | 65% | +30 pp |
| 6-task subset · remove all tactile inputs | 42% | 65% | +23 pp |
| Same 6 · retain current wrench and deformation, remove temporal force encoder | 58% | 65% | +7 pp |
| Same 6 · synchronous refinement | 60% | 65% | +5 pp |

Card extraction shows where timing mattered most in the six-task comparison. The synchronous model scored 59% and the asynchronous model 70%. On opening a lock, the scores were 45% and 47%. [Table 1](https://arxiv.org/html/2606.17055v2#S5.T1) · [Table 2](https://arxiv.org/html/2606.17055v2#S5.T2)

## Further Analysis

Caching the visual plan gives a finger-wise wrench policy a specific moment to change its next command. Table 2 measures the benefit of asynchronous updates over a whole task. It leaves open which contact first changed a command enough to help.

**Proposed check.** During card extraction, hold the visual cache and noise seed fixed, swap fresh touch for time-delayed touch at the first slip, and measure the next finger command and whether the card comes free. [Table 2](https://arxiv.org/html/2606.17055v2#S5.T2) · [Recorded failure modes](https://arxiv.org/html/2606.17055v2#A8) · [Related paper on cross-sensor transfer · FTP-1](/paper/p/2606.13102/)

### Related Papers

- [How RoboTouch tests policies under 14 tactile sensor faults](/paper/p/2612.24575/)
- [How DextraVerse compares fingertip force and deformation](/paper/p/2612.25982/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 로봇이 직전 카메라 영상으로 계획한 동작을 실행하는 동안, 손가락 사이에 잡은 카드가 슬리브 안에서 미끄러질 수 있다.
- **기여.** T-Rex는 접촉이 바뀌면 양손의 action chunk를 실행 도중에 보정한다.
- **핵심 설계.** 느린 action expert가 denoising을 시작하고, 빠른 tactile expert가 최근 fingertip wrench와 deformation을 읽어 마지막 단계를 여러 번 다시 계산한다.
- **검증.** 실물 12개 과제에서 과제당 16회 평가한 평균 점수는 T-Rex 65%, EgoScale 35%였다. 다단계 과제에는 부분 점수가 있다.
- **한계.** 저자들은 카드를 뽑을 때 정렬이 틀어지거나 치약 튜브를 너무 강하게 누르는 실패를 관찰했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 손끝 접촉으로 action chunk를 보정하는 방법

*Action chunk*는 policy가 한 번에 예측한 여러 시점의 명령이다. 카드를 뽑을 때 머리와 양 손목의 카메라는 슬리브가 어디 있는지 보여준다. 다음 visual plan이 준비되기 전에도 손끝에서는 카드가 움직이는 것을 감지할 수 있다. T-Rex는 두 관측의 갱신 속도에 맞춰 계산을 나눈다. [Architecture](https://arxiv.org/html/2606.17055v2#S4.F3)

1. **접촉을 인코딩한다.** 열 손끝 각각에서 최근 16 frame의 추정 6D wrench(힘 세 축과 모멘트 세 축)를 읽는다. Temporal VQ-VAE가 손가락별 history를 64개 code 중 하나로 압축한다. 그 embedding에 현재 wrench의 MLP 출력, 현재 deformation depth map을 frozen CNN에 통과시킨 feature를 이어 붙인다. [Appendix C](https://arxiv.org/html/2606.17055v2#A3)
2. **Demonstration으로 학습한다.** Qwen3-VL-2B 기반 latent expert는 미래의 visual feature를 예측한다. 시연 action chunk를 A, Gaussian noise를 ε라 하면 두 action-generating expert는 x(τ) = (1 − τ)A + τε에서 속도 ε − A를 맞힌다. Action expert는 전체 noise 구간에서 학습하고, tactile expert는 τ ≤ 0.4에서 gradient를 끊은 slow-stream cache를 사용한다. 두 velocity MSE와 0.5배의 future-feature loss를 더한다. Human video 22,889시간, motor primitive 22종의 tactile robot demonstration 100시간, 목표 skill당 시연 약 100개 순서로 학습한다. 공개 robot dataset card에 실린 분량은 5,464 episode(약 50시간)다. [학습 목표](https://arxiv.org/html/2606.17055v2#S4.SS2) · [학습 단계](https://arxiv.org/html/2606.17055v2#S4.SS3) · [Dataset card](https://huggingface.co/datasets/zekaiwang/trex_dataset)
3. **실행 중 접촉을 다시 읽는다.** Action expert는 noise(τ = 1)에서 τ = 0.4까지 Euler step 여섯 번을 실행해 중간 action과 visual-language/action key·value를 저장한다. Tactile expert는 chunk의 offset 0·4·8·12에서 새 접촉을 읽고 같은 중간 상태에서 τ = 0까지 네 step을 다시 계산한다. 출력은 16 × 62다. 한 손당 chunk 시작 시의 손목 좌표계에서 표현한 3D 변위와 6D rotation, 손가락 관절 22개의 절대 목표각을 담는다. Fig. 3의 planning은 약 5 Hz, tactile update는 약 20 Hz이며, 별도의 300 Hz controller가 명령을 추종한다. [Algorithm 1](https://arxiv.org/html/2606.17055v2#A2) · [로봇 제어](https://arxiv.org/html/2606.17055v2#A4) · [Action encoding](https://github.com/ZhuoyangLiu2005/T-Rex/blob/ba4047ce3e9f3d2013d60de600e136897e90ccb8/utils/gen_json_tac_deltabase_eef_bimanual_parallel.py#L227-L247)

{% assign architecture = page.figures[1] %}
{% include paper-figure.html figure=architecture lang="ko" %}

## 실물에서 접촉 이력과 갱신 주기가 만든 차이

저자들은 베이스를 고정한 Dexmate Vega-1에 22-DoF Sharpa Wave 손 두 개를 장착했다. 물체 위치와 방향을 바꿔 각 방법을 과제당 16회 평가했다. 예를 들어 책장 넘기기는 손가락으로 페이지를 짚은 단계에도 점수를 준다. 아래 수치는 trial별 점수를 과제 안에서 먼저 평균한 뒤 과제 간에 평균한 값이다. [평가 조건](https://arxiv.org/html/2606.17055v2#S5.SS1) · [과제별 채점 기준](https://arxiv.org/html/2606.17055v2#A6)

| 실물 비교 조건 | 비교군 점수 | 전체 T-Rex | 차이 |
| --- | ---: | ---: | ---: |
| 12개 과제 · 가장 높은 baseline인 EgoScale | 35% | 65% | +30%p |
| 6개 과제 · tactile input 전체 제거 | 42% | 65% | +23%p |
| 같은 6개 · 현재 wrench와 deformation을 두고 temporal force encoder 제거 | 58% | 65% | +7%p |
| 같은 6개 · synchronous refinement | 60% | 65% | +5%p |

갱신 시점의 차이가 가장 크게 나타난 과제는 카드 뽑기였다. Synchronous model은 59%, asynchronous model은 70%를 기록했다. 자물쇠 열기에서는 각각 45%, 47%였다. [Table 1](https://arxiv.org/html/2606.17055v2#S5.T1) · [Table 2](https://arxiv.org/html/2606.17055v2#S5.T2)

## 추가 분석

Visual plan을 cache하면 finger-wise wrench를 받아 다음 명령을 수정할 시점을 명시할 수 있다. Table 2는 비동기 갱신의 효과를 과제 전체 점수로 측정하므로, 어느 접촉에서 나온 첫 보정이 실제로 도움이 됐는지는 따로 살펴볼 여지가 있다.

**확인 제안.** 카드를 뽑다 처음 미끄러진 시점에 visual cache와 noise seed를 고정하고, 최신 touch를 지연된 touch로 바꿔 다음 손가락 명령과 최종 카드 추출 성공 여부를 함께 측정한다. [Table 2](https://arxiv.org/html/2606.17055v2#S5.T2) · [저자들의 실패 사례](https://arxiv.org/html/2606.17055v2#A8) · [센서 간 transfer를 다룬 FTP-1](/paper/p/2606.13102/)

### 관련 논문

- [RoboTouch가 14가지 촉각 센서 오류에서 정책을 평가하는 방식](/paper/p/2612.24575/)
- [DextraVerse가 손끝의 힘과 변형 신호를 비교한 실험](/paper/p/2612.25982/)
