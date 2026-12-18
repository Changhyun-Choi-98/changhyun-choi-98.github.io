---
layout: paper-brief
nav_exclude: true
section: paper
paper_id: arxiv:2612.04960
title: 'FINEST: A Benchmark for Submillimeter Robotic Insertion with Exploratory Demonstrations and Force Feedback'
description: "FINEST tests force feedback for precision insertion. With exploratory demonstrations, wrist sensing raised Type-C success from 13 to 16 of 20 real trials."
permalink: /paper/p/2612.04960/
date: 2026-12-06
last_modified_at: 2026-12-18
language: en
comments: false
comment_id: paper-2612.04960
aliases:
- FINEST
- 파이니스트
authors:
- Pengwei Zhang
- Weigang Xue
- Shangxuan Zhang
- Kailin Lyu
- Mengyang Li
- Yongwei Zhang
- Yongen Zhao
- Yiman Li
- Jiazhe Wei
- Xinpan Meng
- Zhenghua Ma
- Fang Deng
- Hao Sun
- Ce Hao
- Long Cheng
venue: arXiv, 2026
paper_version: v1
paper_url: https://arxiv.org/abs/2612.04960v1
resource_links:
- label: Project
  url: https://awilekong.github.io/FINEST-Paper/
- label: Code
  url: https://github.com/Awilekong/FINEST
summary: FINEST separates the effects of exploratory demonstrations and wrist force feedback on precision insertion. With exploratory training, real Type-C insertion succeeded in 16 of 20 trials
  with force input and 13 of 20 without it.
summary_ko: FINEST는 precision insertion에서 exploratory demonstration과 wrist force feedback이 각각 얼마나 기여하는지 비교한다. Exploratory demonstration으로 학습한 ACT는 실제 Type-C insertion에서 force input을 쓰면 20번 중 16번, 빼면 13번 성공했다.
paper_format: benchmark
paper_tags:
- domain.robotics
- contribution.benchmark
- topic.contact-rich-manipulation
- bench.finest
- task.insertion
- modality.rgb
- cameraview.multi-view
- cameraview.external-camera
- cameraview.wrist-camera
featured_tags:
- contribution.benchmark
- task.insertion
- signal.wrist-6d-wrench
- modelname.act
conditions:
- label: "Real robot · Type-C insertion · ACT · exploratory demos · wrist F/T · 16/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.type-c-insertion, metric.success-rate, ablation.with-force-torque]
  sensors: &wrist_ft
    - [modality.force-torque, signal.6d-wrench, site.wrist, origin.measured, use.policy-input]
- label: "Real robot · Triangle insertion · ACT · exploratory demos · wrist F/T · 14/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.triangle-insertion, metric.success-rate, ablation.with-force-torque]
  sensors: *wrist_ft
- label: "Real robot · Peg-Gear assembly · ACT · exploratory demos · wrist F/T · 10/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.peg-gear-assembly, metric.success-rate, ablation.with-force-torque]
  sensors: *wrist_ft
- label: "Real robot · Type-C insertion · ACT · exploratory demos · no F/T · 13/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.type-c-insertion, metric.success-rate, ablation.without-force-torque]
- label: "Real robot · Triangle insertion · ACT · exploratory demos · no F/T · 11/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.triangle-insertion, metric.success-rate, ablation.without-force-torque]
- label: "Real robot · Peg-Gear assembly · ACT · exploratory demos · no F/T · 7/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.peg-gear-assembly, metric.success-rate, ablation.without-force-torque]
- label: "Real robot · Type-C insertion · ACT · direct demos · wrist F/T · 6/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.type-c-insertion, metric.success-rate, ablation.with-force-torque]
  sensors: *wrist_ft
- label: "Real robot · Triangle insertion · ACT · direct demos · wrist F/T · 5/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.triangle-insertion, metric.success-rate, ablation.with-force-torque]
  sensors: *wrist_ft
- label: "Real robot · Peg-Gear assembly · ACT · direct demos · wrist F/T · 3/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.peg-gear-assembly, metric.success-rate, ablation.with-force-torque]
  sensors: *wrist_ft
- label: "Real robot · Type-C insertion · ACT · direct demos · no F/T · 6/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.type-c-insertion, metric.success-rate, ablation.without-force-torque]
- label: "Real robot · Triangle insertion · ACT · direct demos · no F/T · 3/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.triangle-insertion, metric.success-rate, ablation.without-force-torque]
- label: "Real robot · Peg-Gear assembly · ACT · direct demos · no F/T · 1/20"
  source: Table V
  tags: [methodrole.baseline, evalenv.real-robot, modelname.act, armmodel.flexiv-rizon-4s, taskname.peg-gear-assembly, metric.success-rate, ablation.without-force-torque]
- label: "MuJoCo simulation · FINEST ten-task average · ACT · direct vs exploratory demos · 10.3% to 68.4%"
  source: Table III
  tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, modelname.act, metric.success-rate, taskname.peg-in-hole, taskname.triangle-insertion, taskname.type-c-insertion, taskname.peg-gear-assembly, statistics.multiple-seeds, statistics.confidence-interval]
- label: "MuJoCo simulation · exploratory demos · ACT with wrist F/T"
  source: Fig. 5, lower panel
  tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, modelname.act, metric.success-rate, ablation.with-force-torque]
  sensors: &sim_wrist
    - [modality.force-torque, signal.6d-wrench, site.wrist, origin.simulated, use.policy-input]
- label: "MuJoCo simulation · FINEST ten-task average · Diffusion Policy · direct vs exploratory demos · 11.2% to 68.1%"
  source: Table III
  tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, modelname.diffusion-policy, mechanism.diffusion, metric.success-rate, taskname.peg-in-hole, taskname.triangle-insertion, taskname.type-c-insertion, taskname.peg-gear-assembly, statistics.multiple-seeds, statistics.confidence-interval]
- label: "MuJoCo simulation · pretrained π₀.₅ baseline · ten-task average · direct 15.5% vs exploratory 72.3%"
  source: "Section IV-A and Table III"
  tags: [methodrole.baseline, modelname.pi0-5, family.vla, modelscope.foundation-model, trainstage.fine-tuning, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, metric.success-rate, taskname.peg-in-hole, taskname.triangle-insertion, taskname.type-c-insertion, taskname.peg-gear-assembly, statistics.multiple-seeds]
- label: "MuJoCo simulation · ViTacFormer built on ACT · direct 12.2% vs exploratory 77.7%"
  source: "Section IV-A and Table III"
  tags: [methodrole.baseline, modelname.vitacformer, modelname.act, adapt.architecture-reuse, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, metric.success-rate]
- label: "MuJoCo simulation · Reactive Diffusion Policy built on Diffusion Policy · direct 13.7% vs exploratory 76.6%"
  source: "Section IV-A and Table III"
  tags: [methodrole.baseline, modelname.rdp, modelname.diffusion-policy, adapt.architecture-reuse, traincoverage.single-task-training, evalenv.simulation, sim.mujoco, metric.success-rate]
- label: "MuJoCo simulation · exploratory demos · Diffusion Policy with wrist F/T"
  source: Fig. 5, lower panel
  tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, modelname.diffusion-policy, mechanism.diffusion, metric.success-rate, ablation.with-force-torque]
  sensors: *sim_wrist
figures:
- image: /paper/p/2612.04960/images/finest-real-setup.png
  alt:
    en: Flexiv arm with a wrist force–torque sensor and the three physical insertion tasks
    ko: Wrist F/T sensor를 장착한 Flexiv arm과 실제 insertion task에 사용한 세 부품
  caption:
    en: The wrist sensor sits between the arm and the tool. The three physical test pieces set the scope of the real-robot results.
    ko: Wrist F/T sensor는 arm과 gripper 사이에 있다. 아래에는 실제 실험에 쓴 Type-C connector, triangle peg-in-hole, peg-gear assembly가 보인다.
  locator: Fig. 6
  source: https://arxiv.org/html/2612.04960v1#S4.F6
- image: /paper/p/2612.04960/images/finest-force-feedback.png
  alt:
    en: Simulation results for contact loads and insertion success with and without wrist force input
    ko: Wrist force input을 켜고 끈 simulation에서 비교한 contact load와 insertion success rate
  caption:
    en: The top panels compare load and success on Peg-Gear. The lower panel shows the change in simulated success after adding wrist force observations.
    ko: 위쪽은 Peg-Gear에서 contact load와 success rate를 비교한다. 아래쪽은 simulation policy가 wrist force를 읽을 수 있을 때 달라지는 success rate다.
  locator: Fig. 5
  source: https://arxiv.org/html/2612.04960v1#S4.F5
published_on: 2026-12-03
affiliations:
- Institute of Automation, Chinese Academy of Sciences
- University of Chinese Academy of Sciences
- Zhongguancun Academy
- Zhejiang University
- Beijing Institute of Technology
- Guangzhou Automobile Group Co., Ltd.
---

## At a Glance

- **Problem.** A part can reach the mouth of a socket and still jam when the remaining pose error exceeds the clearance.
- **Contribution.** FINEST separately tests whether demonstrations show recovery after contact and whether the policy can read forces at the wrist.
- **Novelty.** The authors perturb the simulated demonstrator’s target pose to vary how often it probes, corrects its alignment, or backs out for another attempt.
- **Evidence.** They evaluate ten simulated tasks and three physical tasks. On the real Type-C connector, ACT trained on exploratory demonstrations succeeded in 16 of 20 trials with force input and 13 of 20 without it.
- **Limitation.** The physical trials start with the part already grasped and cover one policy with 20 attempts per condition.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

A clean trajectory shows a successful insertion. When the part hits an edge, the policy needs examples of how to recover. FINEST varies the target pose available to a simulated expert so that its demonstrations include probing and corrective motion. The authors then compare policies trained on direct or exploratory demonstrations, with wrist force–torque sensing enabled or disabled. For the physical tests, they collected separate demonstrations on a Flexiv Rizon 4s and evaluated ACT. [Experimental setup](https://arxiv.org/html/2612.04960v1#S4.F6)

## What the Benchmark Reveals

| Setting and tasks | Comparison | Success rate |
| --- | --- | --- |
| **Simulation · FINEST** in MuJoCo. Ten tasks across peg-in-hole, connectors, charger insertion and gears. | Direct vs exploratory demonstrations, 100 demos per task and regime. Three training seeds, 100 rollouts per seed. | Ten-task average for ACT **10.3% → 68.4%**, for Diffusion Policy **11.2% → 68.1%**, and for fine-tuned π₀.₅ **15.5% → 72.3%**. [Table III](https://arxiv.org/html/2612.04960v1#S3.T3) |
| **Real robot · hardware validation.** Flexiv Rizon 4s with wrist F/T, ACT. Triangle insertion, Type-C insertion and peg-gear assembly. | Exploratory demos in both groups. Toggle wrist F/T at the policy input, 20 trials per task and condition. | Across three tasks **51.7% → 66.7%**. On Type-C alone **13/20 → 16/20**. With direct demos both Type-C groups scored 6/20. [Table V](https://arxiv.org/html/2612.04960v1#S4.T5) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

## Further Analysis

FINEST studies recovery after contact by varying the corrective actions in the demonstrations independently of the wrist feedback available during execution.

**Limitation.** On real Type-C insertion with exploratory demonstrations, wrist feedback yielded three more successes (13/20 to 16/20), leaving the size of the gain uncertain. [Table V](https://arxiv.org/html/2612.04960v1#S4.T5)

**Proposed check.** Repeat the wrist-feedback comparison on a fresh set of initial poses shared by both conditions and report a confidence interval for the success-rate difference. Train a fingertip-feedback policy with the same demonstrations and architecture and test it on those poses to compare sensor placements.

### Related Papers

- [How SHEAR adds force feedback to assembly demonstrations](/paper/p/2612.16675/)
- [How CoFD pairs wrist force with measured displacement](/paper/p/2612.21396/)
- [When wrist force history helps in ForceLab](/paper/p/2612.28978/)
- [How Sound2Place uses contact sounds to teach gentle placement](/paper/p/2612.18391/)

<!-- paper:ko -->


## 한눈에 보기

- **문제.** 부품이 socket 입구에 도달해도 남은 pose error가 clearance보다 크면 모서리에 걸린다.
- **기여.** FINEST는 contact 이후의 recovery를 demonstration에 담는 효과와 policy에 wrist force feedback을 주는 효과를 따로 비교한다.
- **Novelty.** Simulation expert가 받는 target pose에 오차를 넣는다. 덕분에 부품으로 가장자리를 짚어 보거나 뒤로 빼서 alignment를 다시 맞추는 동작이 demonstration에 들어간다.
- **실험.** Simulation task 10개와 실제 task 3개를 평가했다. 실제 Type-C insertion에서 exploratory demonstration으로 학습한 ACT는 force input을 쓰면 16/20, 빼면 13/20 성공했다.
- **한계.** 실제 실험은 부품을 이미 잡은 상태에서 시작했다. 각 조건의 trial은 20회이고 평가는 ACT 한 종류에 한정된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## Task와 평가 방법

한 번에 들어가는 demonstration만 보면 policy는 부품이 걸렸을 때 어떤 방향으로 움직여야 하는지 배우기 어렵다. 저자들은 simulation expert의 target pose를 바꿔 recovery가 포함된 exploratory demonstration을 만들었다. 그런 다음 어떤 demonstration으로 학습했는지, 실행 중 wrist F/T sensor를 읽을 수 있는지를 교차해 비교했다. 실제 실험에서는 Flexiv Rizon 4s로 demonstration을 별도로 수집해 ACT를 평가했다. [실험 setup](https://arxiv.org/html/2612.04960v1#S4.F6)

## Demonstration에 따라 달라지는 force feedback의 효과

| 실험 환경과 task | 비교 조건 | Success rate |
| --- | --- | --- |
| **Simulation · FINEST**. MuJoCo에서 peg-in-hole, connector, charger insertion, gear 계열의 task 10개를 평가했다. | Task와 조건마다 demonstration 100개로 학습했다. Direct demo와 exploratory demo를 비교했고, training seed 3개에서 각각 rollout 100회를 실행했다. | 10개 task 평균은 ACT **10.3% → 68.4%**, Diffusion Policy **11.2% → 68.1%**, pretrained checkpoint에서 fine-tuning한 π₀.₅ **15.5% → 72.3%**였다. [Table III](https://arxiv.org/html/2612.04960v1#S3.T3) |
| **Real robot · hardware validation**. Flexiv Rizon 4s와 wrist F/T로 triangle insertion, Type-C insertion, peg-gear assembly를 평가했다. | ACT와 exploratory demo를 고정하고 wrist F/T를 policy input에 넣었을 때와 뺐을 때를 비교했다. Task별로 조건당 20회다. | Wrist F/T를 추가하자 세 task 평균은 **51.7% → 66.7%**, Type-C는 **13/20 → 16/20**이었다. Direct demo로 학습한 Type-C는 두 조건 모두 6/20이었다. [Table V](https://arxiv.org/html/2612.04960v1#S4.T5) |

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

## 추가 분석

FINEST는 접촉 후 어긋난 부품을 다시 맞출 때 demonstration에서 recovery action을 본 경험과 실행 중 wrist feedback을 받는 효과를 따로 비교한다.

**한계.** 실제 Type-C insertion에서 exploratory demonstration으로 학습한 ACT에 wrist feedback을 추가하자 세 번 더 성공했지만(13/20 → 16/20), 조건당 20회로는 개선 폭을 정밀하게 추정하기 어렵다. [Table V](https://arxiv.org/html/2612.04960v1#S4.T5)

**확인 제안.** 새로 정한 initial pose에서 두 조건을 각각 반복해 success rate 차이의 confidence interval을 구할 수 있다. 같은 demonstration과 architecture로 학습한 fingertip-feedback policy도 이 pose에서 평가하면 sensor 위치의 영향을 비교할 수 있다.

### 관련 논문

- [SHEAR가 조립 시연에 힘 피드백을 추가하는 방식](/paper/p/2612.16675/)
- [CoFD가 손목 힘과 실제 변위를 짝짓는 방법](/paper/p/2612.21396/)
- [ForceLab에서 손목 힘의 이력이 도움이 되는 조건](/paper/p/2612.28978/)
- [Sound2Place가 접촉음으로 물체를 부드럽게 내려놓는 동작을 가르치는 방법](/paper/p/2612.18391/)
