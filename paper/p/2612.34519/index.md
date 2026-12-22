---
layout: paper-brief
nav_exclude: true
section: paper
title: "When Does Looking Help? Measuring Visuomotor Policies Against a Blind Floor"
description: "On LIBERO-Plus, photometric augmentation improved ACT under new lighting but cut recovery on moved objects by 12.9 points after 100,000 updates."
paper_id: arxiv:2612.34519
permalink: /paper/p/2612.34519/
comment_id: paper-2612.34519
date: 2026-12-22
published_on: 2026-12-21
language: en
comments: true
authors: ["Zhenghan Song", "Kai Yao", "Fengshuo Liu", "Zeyuan Wang", "Yitao Ye", "Jinghuai Lin", "Zhen Chen"]
affiliations: ["Cornell University", "EncoSmart Technology (Beijing) Co., Ltd.", "Zhejiang University", "Imperial College London", "Shanghai Jiao Tong University", "The University of Tokyo", "Research Institute of Tsinghua, Pearl River Delta", "Tsinghua University"]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.34519v1
aliases: ["Blind floor", "LIBERO-Plus", "MINERVA", "ACT", "Diffusion Policy", "SmolVLA", "Photometric augmentation"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.34519v1
summary: "A robot trained with blank cameras could still put the milk in the basket under unfamiliar lighting. On LIBERO-Plus, moving the objects exposed a different skill, and the same augmentation that helped ACT under new lighting made it worse at recovering blind failures."
summary_ko: "낯선 조명에서 우유를 바구니에 넣은 쪽은 처음부터 영상 없이 학습한 로봇이었다. LIBERO-Plus에서 조명 변화에 강해진 ACT가 물체를 옮겼을 때는 오히려 영상 없이 실패한 episode를 더 적게 만회했다."
paper_format: audit
paper_tags: [domain.robotics, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, contribution.audit, contribution.empirical-analysis, artifact.evaluation-protocol, audittarget.benchmark-audit, audittarget.model-audit, issue.metric-validity, issue.distribution-shift, goal.robustness]
featured_tags: [contribution.audit, bench.libero, probe.matched-baseline, robust.visual-shift, robust.object-perturbation]
conditions:
  - label: "LIBERO-Plus · paired evaluation of the six perturbation families and base scenes"
    source: "Fig. 2, §§3.3–4.3 and Appendix A, pp. 3–6, 11"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, resourcerole.audited-resource, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, collectionmethod.policy-rollouts, dataunit.episode, annotation.success-label, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, probe.matched-baseline, probe.input-perturbation, probe.stress-test, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, metric.success-rate, metric.recovery-rate, repro.seeds, repro.environment-spec]
  - label: "LIBERO-Plus · blind MINERVA, ACT and Diffusion Policy with both images zeroed in training and evaluation"
    source: "§3.3, Appendices D–E and Tables S3–S4, pp. 4, 12–13"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, methodrole.baseline, modelname.act, modelname.diffusion-policy, learning.imitation-learning, traincoverage.multi-task-training, modality.proprioception, execution.closed-loop, execution.action-chunking, probe.matched-baseline, statistics.multiple-seeds, statistics.paired-trials, protocol.closed-loop-rollout, robust.object-perturbation, metric.success-rate]
  - label: "LIBERO-Plus · MINERVA camera policies, capacity and image augmentation, including the milk pick-and-place pair"
    source: "Figs. 1, 4–5, §3.1, Tables S1, S3, S7 and Appendix M, pp. 1, 4, 7, 11, 13, 15, 18–19"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, task.pick-and-place, task.grasping, scenario.tabletop, action.gripper-command, learning.imitation-learning, learning.behavior-cloning, datasource.robot-demonstrations, traincoverage.multi-task-training, backbone.cnn, fusion.film, mechanism.regression, objective.action-regression, execution.temporal-ensembling, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, cameraview.multi-view, modality.proprioception, probe.controlled-ablation, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate, metric.recovery-rate, auditoutcome.failure-mode]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · ACT trained from scratch, with and without photometric augmentation and group normalization"
    source: "§§3.1–3.2, 4.4–4.5, Tables S3, S7, S16, S18 and S26, pp. 4, 7–8, 13, 15, 21–22, 28"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, modelname.act, methodrole.ablation, learning.imitation-learning, learning.behavior-cloning, datasource.robot-demonstrations, traincoverage.multi-task-training, backbone.cnn, backbone.transformer, objective.action-regression, execution.action-chunking, execution.temporal-ensembling, execution.closed-loop, protocol.closed-loop-rollout, modality.proprioception, cameraview.multi-view, probe.controlled-ablation, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.recovery-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · Diffusion Policy trained from scratch, small and large U-Nets with and without photometric augmentation"
    source: "§§3.1–3.2, 4.4–4.5, Tables S3, S7, S16 and S27, pp. 4, 7–8, 13, 15, 21, 29"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, modelname.diffusion-policy, methodrole.ablation, learning.imitation-learning, datasource.robot-demonstrations, traincoverage.multi-task-training, backbone.cnn, backbone.u-net, fusion.film, mechanism.diffusion, objective.noise-prediction, inference.sampling, inference.multi-step, execution.action-chunking, execution.closed-loop, execution.receding-horizon, protocol.closed-loop-rollout, modality.proprioception, cameraview.multi-view, probe.controlled-ablation, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, statistics.multiple-seeds, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.recovery-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · ACT and Diffusion Policy with trainable ImageNet-initialized ResNets and larger heads"
    source: "Table 1, §§3.2, 4.5, Appendix B and Table S7, pp. 4–5, 7–8, 11–12, 15"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, modelname.act, modelname.diffusion-policy, methodrole.ablation, learning.imitation-learning, trainstage.fine-tuning, datasetname.imagenet, backbone.cnn, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, modality.proprioception, cameraview.multi-view, probe.matched-baseline, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-Plus · SmolVLA with original instructions and zero images throughout fine-tuning and evaluation"
    source: "Appendix Q, Tables S20–S22, pp. 20–23"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, methodrole.baseline, family.vla, trainstage.fine-tuning, adapt.frozen-backbone, mechanism.flow-matching, modality.proprioception, modality.language, execution.action-chunking, protocol.closed-loop-rollout, probe.matched-baseline, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate]
  - label: "LIBERO-Plus · SmolVLA with original instructions and both cameras, frozen VLM and trainable action expert and state projection"
    source: "Appendix Q, Tables S20–S22, pp. 20–23"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, family.vla, trainstage.fine-tuning, adapt.frozen-backbone, mechanism.flow-matching, modality.language, modality.proprioception, cameraview.multi-view, execution.action-chunking, protocol.closed-loop-rollout, probe.matched-baseline, robust.visual-shift, robust.object-perturbation, robust.sensor-noise, statistics.multiple-seeds, statistics.confidence-interval, statistics.paired-trials, metric.success-rate, metric.recovery-rate]
    sensors:
      - [cameraview.external-camera, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.34519/images/fig1-milk.png
    alt:
      en: "Success by perturbation and the gripper paths of two MINERVA policies placing milk in a basket"
      ko: "Perturbation별 success rate와 우유를 바구니에 넣는 두 MINERVA policy의 gripper 경로"
    caption:
      en: "Compare each marker with the gray blind baseline. In the two rows at right, follow the dashed path to the first close command at the diamond, then the solid path to the final dot."
      ko: "각 점을 회색 blind baseline과 비교하자. 오른쪽 두 행에서 점선은 첫 gripper 닫기 명령을 내린 마름모까지, 실선은 그 이후 마지막 점까지의 경로다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.34519v1#page=1
  - image: /paper/p/2612.34519/images/fig2-design.png
    alt:
      en: "Matched sighted and blind inputs, four possible paired outcomes and three families of policies"
      ko: "Sighted와 blind policy의 입력, 두 결과를 짝지은 네 가지 경우와 세 policy 계열"
    caption:
      en: "Read each column in panel b as one illustrative episode. Blue adds a success over the blind policy, red takes one away and the other two outcomes cancel in the difference."
      ko: "가운데 예시에서 한 열이 한 episode다. 파랑은 blind policy보다 성공이 하나 늘고, 빨강은 하나 줄며, 나머지 두 경우에는 차이가 없다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.34519v1#page=3
  - image: /paper/p/2612.34519/images/fig5-displacement.png
    alt:
      en: "Blind success and recovery plotted against the largest displacement of a goal object with two sample layouts"
      ko: "목표에 포함된 물체의 최대 이동 거리에 따른 blind success와 recovery, 두 배치 예시"
    caption:
      en: "The horizontal axis measures distance in centimeters on a log scale. The right panel counts successes among blind failures only. The dotted line marks 4.4 cm."
      ko: "가로축은 이동 거리(cm)를 log scale로 표시했다. 오른쪽은 blind policy가 실패한 경우만 분모에 넣는다. 점선은 중앙값 4.4 cm다."
    locator: "Fig. 5"
    source: https://arxiv.org/pdf/2612.34519v1#page=7
---

## At a Glance

- **Problem.** A high success rate after a camera change can hide how much a robot could already do from its own state.
- **Contribution.** The authors train a second policy with blank images to measure that baseline, the blind floor, on the same episodes.
- **Novelty.** They count which successes disappear with vision and which failures a camera policy recovers.
- **Evidence.** Across six LIBERO-Plus perturbations only moving objects lowered the blind floor. Sighted policies recovered 17–45% of those blind failures.
- **Limitation.** Each task starts within a narrow range in simulation. Another blind training seed alone recovered 14% of moved-object failures.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Audit Design

### Two ways to miss the milk

Ask a simulated robot to put the milk in the basket. If the carton usually starts within reach of the same grasp, the task ID can tell the robot which motion to attempt. Its own state, or proprioception, can tell it how far along that motion it has come. A camera could help aim the gripper a few centimeters to one side. It could also move a perfectly good grasp off target. The authors offer this account as a hypothesis about the controller. Their experiment measures the outcomes directly. [§5](https://arxiv.org/pdf/2612.34519v1#page=8)

Take two MINERVA policies with 4.89 million parameters and training seed 1000. Both learn from LIBERO demonstrations with the same task index and eight numbers describing the robot state. The sighted policy gets two successive observations from both the external and wrist cameras. During evaluation it resizes each 360 × 360 view to 144 × 144 and takes the central 128 × 128 pixels. Its blind counterpart receives zeros in both image inputs throughout training and evaluation. Blanking a trained camera policy only at test time would measure how badly it reacts to losing familiar inputs. This control gives it a chance to learn how to act without them. [§§3.1–3.3](https://arxiv.org/pdf/2612.34519v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.34519v1#page=11)

The sighted model uses the task and camera identity to modulate a small convolutional network. A spatial softmax turns its feature maps into keypoint coordinates. Projected visual features, task information and the robot state feed an AdaLN-Zero head trained to minimize absolute error against 16 demonstrated actions, each with seven components. Each step, the policy observes again and predicts another chunk. It combines predictions for the current step from overlapping chunks and sends one action to the simulator. Even the blind model can respond to changes in the arm state throughout a grasp. [Tables S1](https://arxiv.org/pdf/2612.34519v1#page=11) [and S3](https://arxiv.org/pdf/2612.34519v1#page=13)

With the light changed, the unaugmented sighted policy closes beside the carton and never lifts it. The blind policy puts the milk in the basket at step 124. The sighted run reaches the 280-step limit, so the pair counts as **lost**. Now move the milk 2.1 cm and the basket 4.5 cm before the episode begins. The blind gripper misses the carton and times out at step 280, while the sighted policy finishes at step 139. That pair counts as **recovered**. Neither policy gets to watch the other try. Each starts its own rollout from the assigned state. [Fig. 1](https://arxiv.org/pdf/2612.34519v1#page=1)

These examples illustrate how the authors scored disagreements. They chose an eligible recovery closest to the median displacement and then the first lighting loss on that task. Replaying both episodes with the original seeds and states reproduced all four outcomes. The selection rule favors a visible disagreement by design. Its frequency comes from the full panel. [Appendix M](https://arxiv.org/pdf/2612.34519v1#page=18) · [Replay details](https://arxiv.org/pdf/2612.34519v1#page=19)

{% assign design_figure = page.figures[1] %}
{% include paper-figure.html figure=design_figure lang="en" %}

### Which episodes go in the denominator?

The authors ran 636 variants twice in LIBERO-Plus with MuJoCo 3.7.0. Each rollout starts with ten settling steps and ends when the task goal holds or time expires. Spatial and Object allow 280 policy steps, Goal 300 and Long 520. Base scenes come from language variants because the three main policy families receive the original task index. Base, lighting, viewpoint and background each contribute 168 episodes. Sensor noise, added objects and moved objects contribute 200 each, making 1,272. The two object groups have only one saved state per variant, so both runs reuse it with different evaluation seeds. [§3.4](https://arxiv.org/pdf/2612.34519v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.34519v1#page=11)

If both policies succeed or both fail, the pair contributes zero to their success gap. Subtract the number lost from the number recovered and divide by all episodes to get that gap. To measure **recovery**, divide the number recovered by blind failures alone. To measure **retention**, ask how many blind successes the sighted policy keeps. Matching the family, action head and training seed gives different sighted models a common set of failures to work on. ACT and Diffusion Policy (DP) use a blind ResNet-18 reference for each head even when the sighted encoder is a ResNet-50. [Fig. 2](https://arxiv.org/pdf/2612.34519v1#page=3) · [Appendices D–E](https://arxiv.org/pdf/2612.34519v1#page=12)

## Findings

### An improvement under lighting can hide a loss on moved objects

Blind MINERVA and ACT solved 62.5–82.1% of base episodes. Across pairs with the same task and initial state but different images, the ten blind models agreed with their own earlier outcome in 47,891 of 47,900 cases. Among lighting losses with matching base scenes, unaugmented sighted MINERVA solved 93% and ACT 86% once the original appearance returned. Adding distractors was different. It flipped 16% of blind outcomes in both directions combined, leaving the overall rate just 1.8 points lower. [§§4.1–4.2](https://arxiv.org/pdf/2612.34519v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.34519v1#page=13)

Consider ACT with a ResNet-18 encoder and a transformer of width 512. It reads one observation, predicts 16 actions and updates every step. The rows below share LIBERO demonstrations, 20,000 updates, simulated starts and training seeds 1000 / 2000, shown in that order. Photometric augmentation varies brightness, contrast, saturation and hue during training on top of the usual random crop. The ImageNet row trains the initialized encoder along with the policy. [§3](https://arxiv.org/pdf/2612.34519v1#page=4)

| LIBERO-Plus simulation, ACT | Lighting success, 168 (%) | Moved success, 200 (%) | Moved recovery (%) | Source |
| --- | --- | --- | --- | --- |
| Blind, state and task | 78.6 / 72.6 | 36.5 / 37.5 | Reference | [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| Two cameras, from scratch | 37.5 / 44.6 | 52.0 / 53.0 | 31 / 30 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| From scratch + photometric | 79.8 / 82.7 | 48.5 / 38.5 | 24 / 23 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| ImageNet, no extra augmentation | 83.9 / 82.1 | 62.5 / 56.5 | 45 / 42 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |

At seed 1000 the blind model solved 73 of 200 moved episodes, leaving 127 chances for recovery. Reconstructing the integer counts from the rounded tables, the unaugmented policy kept 64 successes and recovered 40 failures. Augmentation preserved three more blind successes but recovered ten fewer failures, taking the total from 104 to 97. Under new lighting the same change raised successes from 63 to 134 out of 168, just above the blind model’s 132. The ImageNet model kept 68 and recovered 57 on moved objects. Its encoder also inherited frozen normalization statistics. When the authors gave both sizes of scratch encoder group normalization, the pooled recovery gain from pretraining shrank to 6.9 points. [Tables S7](https://arxiv.org/pdf/2612.34519v1#page=15) [and S26](https://arxiv.org/pdf/2612.34519v1#page=28) · [Control in S18](https://arxiv.org/pdf/2612.34519v1#page=22)

### Does the cost survive longer training?

The authors continued the largest configurations, ACT with a width-512 transformer and DP with a large U-Net, both using ResNet-50. At 100,000 updates they retested 536 base, lighting and moved episodes. They kept the failures of the 20,000-update blind model fixed across budgets, using blind seed 1000 again for the third scratch seed. Across three seeds trained from scratch, photometric augmentation raised lighting success by 44.4 points for ACT and 50.0 for DP. On moved objects, recovery fell by 12.9 points for ACT but changed by only +0.4 points for DP. The respective 95% intervals were −18.2 to −7.4 and −3.9 to +4.4. The pooled decline therefore gives little reason to expect a penalty for the longer-trained DP, which samples a chunk and executes eight actions before replanning. [Appendix O](https://arxiv.org/pdf/2612.34519v1#page=19) · [Table S16](https://arxiv.org/pdf/2612.34519v1#page=21)

The intervals come from 2,000 bootstrap draws that keep each variant’s paired runs together within its suite and perturbation family. They describe uncertainty from the evaluation sample for fixed models. The initial lost/recovered split was descriptive. The longer-training predictions were registered before those runs began. [§3.5](https://arxiv.org/pdf/2612.34519v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.34519v1#page=12)

{% assign distance_figure = page.figures[2] %}
{% include paper-figure.html figure=distance_figure lang="en" %}

### How far did the target move?

Across 30 configurations at 20,000 updates, sighted policies recovered 17–45% of moved-object failures. Another blind training seed recovered 14% on average. For each of 100 layouts the authors took the largest horizontal displacement among objects in the goal. The basket sets the distance in the milk example. Below the 4.4 cm median the blind policies succeeded half the time and unaugmented sighted policies recovered 58% of the rest. Above it the figures fell to 6% and 18%. The association weakened within tasks, from a pooled Spearman correlation of −0.74 to −0.42. Distance and task difficulty can vary together. [§4.3](https://arxiv.org/pdf/2612.34519v1#page=6) · [Appendix R](https://arxiv.org/pdf/2612.34519v1#page=23)

SmolVLA provides a separate check with the original instruction and 50 actions per call. Both versions fine-tuned the action expert and state projection for 100,000 updates with the vision-language model frozen. On 200 noisy-camera episodes the sighted version trailed its blind counterpart by 42.0 and 41.5 points. On moved objects the gaps were zero and −7.0 points, both intervals including zero. Unseeded flow sampling changed 28.6% of base outcomes when the same sighted model ran twice, a warning against crediting each individual recovery to the camera. [Appendix Q](https://arxiv.org/pdf/2612.34519v1#page=20) · [Tables S20](https://arxiv.org/pdf/2612.34519v1#page=22) [and S22](https://arxiv.org/pdf/2612.34519v1#page=23)

## Further Analysis

For a new sensor study I would report the two disagreement counts alongside success and run a second blind seed to estimate how often retraining alone changes the outcome. [Fig. 3](https://arxiv.org/pdf/2612.34519v1#page=6)

**Limitation (authors).** Restoring the saved state overwrote the perturbed arm pose, so the authors excluded robot initialization from this simulation audit. [Appendix L](https://arxiv.org/pdf/2612.34519v1#page=18)

**Proposed check.** Verify the arm pose after settling, then vary it independently of the goal objects and compare paired recovery at matched displacement.

### Related Papers

- [Knowing Is Not Acting varies the starting arm pose in LIBERO-Plus and checks whether a better pose estimate predicts better control.](/paper/p/2612.26909/)
- [LIBERO-Dynamic keeps the target moving during inference, adding a timing problem to the initial position change.](/paper/p/2610.24579/)
- [REVEAL replays the first frame to test what fresh images add while the local controller retains pose feedback.](/paper/p/2612.16866/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 카메라 조건이 바뀌어도 success rate가 높을 때, 로봇이 자기 상태만으로 어디까지 할 수 있었는지는 알기 어렵다.
- **기여.** 처음부터 카메라 영상을 0으로 채워 학습한 policy를 같은 episode에 투입한다. 이때의 성공률이 비교 기준인 blind floor다.
- **Novelty.** 영상을 쓰면서 놓친 성공과 영상 없이 실패했던 사례 중 새로 성공한 경우를 따로 센다.
- **검증.** LIBERO-Plus의 여섯 가지 변화 중 물체를 옮길 때만 blind floor가 뚜렷하게 낮아졌다. 영상을 쓰는 policy는 이때 생긴 blind failure의 17–45%를 만회했다.
- **한계.** Simulation에서 같은 task의 시작 배치가 비슷하다. 영상 없이 학습한 다른 seed도 물체를 옮긴 조건에서 기존 실패의 14%를 만회했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 평가 설계

### 우유를 놓친 두 가지 이유

로봇에게 우유를 집어 바구니에 넣으라고 해 보자. 매번 비슷한 자리에 우유가 있다면 task ID만으로 어떤 동작을 시작할지 고를 수 있다. 로봇이 스스로 감지하는 상태인 proprioception은 그 동작을 어디까지 진행했는지 알려 줄 수 있다. 평소보다 몇 cm 옆에 있는 우유를 집으려면 영상으로 gripper의 접근 위치를 보정하는 편이 유리하다. 반대로 처음부터 제대로 향하고 있던 gripper가 영상 때문에 옆으로 빗나갈 수도 있다. 저자들은 policy가 이렇게 작동할 가능성을 제시하고, 실험에서는 두 policy가 같은 조건에서 실제로 어떤 결과를 냈는지 측정했다. [§5](https://arxiv.org/pdf/2612.34519v1#page=8)

Figure 1의 두 MINERVA는 parameter가 각각 489만 개이고 training seed는 1000이다. 둘 다 LIBERO demonstration에서 같은 task index와 로봇 상태를 나타내는 8차원 벡터를 받는다. 영상을 쓰는 쪽을 논문에서는 sighted policy라고 부른다. 이 policy는 외부와 손목 카메라에서 각각 연속된 두 시점의 영상을 받는다. 평가할 때는 360 × 360 영상을 144 × 144로 줄인 뒤 가운데 128 × 128 영역을 잘라 쓴다. 짝이 되는 blind policy는 학습부터 평가까지 두 영상 입력이 늘 0이다. 카메라에 익숙한 policy를 평가할 때만 화면을 가리면 익숙한 입력을 갑자기 잃었을 때의 반응을 측정하게 된다. 처음부터 가리고 학습하면 policy가 남은 단서만으로 과제를 푸는 법을 익힐 기회가 생긴다. [§§3.1–3.3](https://arxiv.org/pdf/2612.34519v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.34519v1#page=11)

Sighted MINERVA는 작은 CNN의 feature를 task와 카메라 종류에 따라 조절한다. Spatial softmax로 feature map에서 눈에 띄는 위치를 keypoint 좌표로 읽어 낸다. 이 좌표를 변환한 visual feature와 task 정보, 로봇 상태가 AdaLN-Zero action head로 들어간다. Head는 7차원 action 16개를 한 번에 예측하고 시범 동작과의 절대 오차를 줄이도록 학습한다. 실행할 때는 한 step마다 다시 관측하고 다음 16개 action을 예측한다. 여러 시점에 예측한 action chunk가 겹치므로 현재 step에 해당하는 예측들을 합쳐 action 하나를 simulator에 보낸다. Blind policy도 팔이 뻗고 gripper가 닫히는 동안 달라진 로봇 상태를 계속 반영할 수 있다. [Table S1](https://arxiv.org/pdf/2612.34519v1#page=11) · [Table S3](https://arxiv.org/pdf/2612.34519v1#page=13)

조명만 바꾼 장면에서 별도 영상 증강 없이 학습한 sighted policy는 우유 옆에서 gripper를 닫고 끝내 우유를 들지 못했다. Blind policy는 124번째 step에 우유를 바구니에 넣었다. Sighted policy가 제한 시간인 280 step을 모두 썼으므로 이 쌍은 **lost**로 기록된다. 이번에는 시작 전에 우유를 2.1 cm, 바구니를 4.5 cm 옮겼다. Blind policy는 우유를 놓치고 280번째 step에서 시간이 끝났지만 sighted policy는 139번째 step에 과제를 마쳤다. 이 쌍은 **recovered**다. 두 policy는 상대의 시도를 보지 못한 채 정해진 시작 상태에서 각각 따로 실행된다. [Fig. 1](https://arxiv.org/pdf/2612.34519v1#page=1)

두 장면은 결과가 엇갈린 경우를 어떻게 채점하는지 보여 주는 예시다. 저자들은 조건에 맞는 recovered 사례 중 물체 이동 거리가 중앙값에 가장 가까운 episode를 고르고, 같은 task에서 처음 등장한 조명 조건의 lost 사례를 짝지었다. 원래의 seed와 상태로 다시 실행하자 네 결과가 모두 재현됐다. 그림에 실을 때부터 결과가 다른 경우를 골랐으므로, 이런 일이 얼마나 자주 벌어지는지는 전체 평가에서 확인해야 한다. [Appendix M](https://arxiv.org/pdf/2612.34519v1#page=18) · [재실행 절차](https://arxiv.org/pdf/2612.34519v1#page=19)

{% assign design_figure = page.figures[1] %}
{% include paper-figure.html figure=design_figure lang="ko" %}

### 어떤 episode가 분모에 들어갈까

저자들은 MuJoCo 3.7.0에서 LIBERO-Plus의 변형 조건 636개를 두 번씩 실행했다. 저장된 상태로 복원한 뒤 아무 명령도 내리지 않고 10 step 동안 장면을 안정시킨다. 이후 task의 목표 조건을 만족하면 즉시 성공으로 종료한다. 그때까지 허용하는 policy step은 Spatial과 Object가 280, Goal이 300, Long이 520이다. 주요 세 계열은 원래 task의 index를 입력받으므로 문장만 바꾼 조건은 policy 입장에서 기본 장면과 같다. 기본 장면, 조명, 시점, 배경이 각각 168회이고 sensor noise, 물체 추가, 물체 이동이 각각 200회여서 총 1,272회다. 물체를 추가하거나 옮긴 조건은 변형마다 저장된 상태가 하나뿐이다. 두 번 모두 이 상태에서 시작하고 evaluation seed만 바꿨다. [§3.4](https://arxiv.org/pdf/2612.34519v1#page=4) · [Appendix A](https://arxiv.org/pdf/2612.34519v1#page=11)

둘 다 성공하거나 둘 다 실패한 쌍은 success rate 차이에 기여하지 않는다. Recovered 건수에서 lost 건수를 빼고 전체 episode 수로 나누면 두 policy의 성공률 차이가 나온다. 반면 **recovery**는 blind policy가 실패한 경우만 분모에 넣고 그중 sighted policy가 성공한 비율을 구한다. **Retention**은 blind policy가 성공한 것 중 몇 건을 지켰는지 보는 값이다. 비교할 때 policy 계열과 action head, training seed를 맞추면 서로 다른 sighted policy가 같은 실패 목록을 두고 얼마나 만회했는지 볼 수 있다. ACT와 Diffusion Policy(DP)는 sighted encoder가 ResNet-50일 때도 같은 head를 쓰는 ResNet-18 blind policy를 기준으로 삼았다. [Fig. 2](https://arxiv.org/pdf/2612.34519v1#page=3) · [Appendices D–E](https://arxiv.org/pdf/2612.34519v1#page=12)

## 평가 결과

### 조명에 강해지면서 물체 이동에 약해질 수 있다

기본 장면에서 blind MINERVA와 ACT의 success rate는 62.5–82.1%였다. 열 개 blind 모델에서 task와 시작 상태가 같고 영상만 다른 쌍을 모으자 47,900쌍 중 47,891쌍에서 같은 모델이 같은 결과를 냈다. 조명이 달라져 lost로 기록됐고 대응하는 기본 장면이 있는 경우를 보자. 원래 모습으로 돌아오자 영상 증강 없이 학습한 sighted MINERVA는 그중 93%, ACT는 86%를 성공했다. 방해 물체를 추가한 경우는 다르다. Blind policy의 성공과 실패가 양방향으로 총 16% 뒤집혔는데 전체 성공률은 1.8%p만 낮아졌다. [§§4.1–4.2](https://arxiv.org/pdf/2612.34519v1#page=6) · [Appendix E](https://arxiv.org/pdf/2612.34519v1#page=13)

ResNet-18 encoder와 폭 512의 transformer를 쓰는 ACT를 살펴보자. 한 시점의 관측으로 16개 action을 예측하고 매 step마다 갱신한다. 아래 각 행에서 LIBERO demonstration, 2만 회 update, simulation의 시작 조건을 맞췄다. 각 칸은 training seed 1000 / 2000 순이다. Photometric augmentation은 기본 random crop에 더해 학습 영상의 밝기, 대비, 채도, 색상을 바꾼다. ImageNet 행은 사전학습 가중치로 초기화한 encoder를 policy와 함께 학습했다. [§3](https://arxiv.org/pdf/2612.34519v1#page=4)

| LIBERO-Plus simulation, ACT | 조명 성공률, 168회 (%) | 물체 이동 성공률, 200회 (%) | 물체 이동 recovery (%) | 근거 |
| --- | --- | --- | --- | --- |
| Blind, 상태와 task | 78.6 / 72.6 | 36.5 / 37.5 | 기준 | [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| 카메라 두 대, 처음부터 학습 | 37.5 / 44.6 | 52.0 / 53.0 | 31 / 30 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| 처음부터 학습 + photometric | 79.8 / 82.7 | 48.5 / 38.5 | 24 / 23 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |
| ImageNet, 추가 증강 없음 | 83.9 / 82.1 | 62.5 / 56.5 | 45 / 42 | [S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [S26](https://arxiv.org/pdf/2612.34519v1#page=28) |

Training seed 1000에서 blind 모델은 물체 이동 200회 중 73회 성공했다. 따라서 만회할 기회는 127회였다. 필자가 원문 표의 반올림된 비율과 성공률에서 정수 건수를 역산하면, 추가 증강 없이 학습한 모델은 64건을 지키고 40건을 만회했다. 영상 증강을 적용하자 기존 성공은 3건 더 지켰지만 실패를 만회한 횟수가 10건 줄어 전체 성공이 104건에서 97건으로 줄었다. 같은 변경으로 조명 조건에서는 168회 중 성공이 63회에서 134회로 늘어 blind 모델의 132회를 조금 넘었다. ImageNet 모델은 물체 이동에서 68건을 지키고 57건을 만회했다. 다만 encoder는 ImageNet의 고정된 normalization 통계도 물려받았다. 저자들이 처음부터 학습한 두 크기의 encoder에 group normalization을 넣자 두 크기를 합산한 사전학습의 recovery 이득은 6.9%p로 작아졌다. [Table S7](https://arxiv.org/pdf/2612.34519v1#page=15) · [Table S26](https://arxiv.org/pdf/2612.34519v1#page=28) · [Table S18의 통제 실험](https://arxiv.org/pdf/2612.34519v1#page=22)

### 더 오래 학습해도 손해가 남을까

저자들은 ResNet-50에 폭 512의 transformer를 붙인 ACT와 큰 U-Net을 붙인 DP를 10만 회 update까지 이어서 학습한 뒤 기본 장면, 조명, 물체 이동에 해당하는 536개 episode를 다시 평가했다. 학습량을 비교할 때는 2만 회 시점의 blind 모델이 실패한 목록을 그대로 썼다. 처음부터 학습한 세 번째 seed의 비교에는 blind seed 1000을 다시 사용했다. 사전학습 없이 세 seed를 비교하면 photometric augmentation으로 조명 조건의 성공률은 ACT에서 44.4%p, DP에서 50.0%p 높아졌다. 물체 이동 조건의 recovery는 ACT에서 12.9%p 낮아졌고 DP에서는 0.4%p 높아졌다. 95% 구간은 각각 −18.2에서 −7.4%p, −3.9에서 +4.4%p였다. 두 계열을 합친 값이 하락해도 DP까지 같은 손해를 봤다고 말하기 어렵다. DP는 action chunk를 sampling한 뒤 여덟 개를 실행하고 다시 계획한다. [Appendix O](https://arxiv.org/pdf/2612.34519v1#page=19) · [Table S16](https://arxiv.org/pdf/2612.34519v1#page=21)

이 구간은 suite와 perturbation 종류별로 각 변형의 실행 쌍을 함께 묶어 2,000번 다시 뽑은 bootstrap 결과다. 학습이 끝난 모델들을 고정하고 평가 표본을 다시 뽑을 때의 불확실성을 나타낸다. 처음 lost와 recovered로 나눈 것은 관찰 결과를 기술하기 위한 분석이었다. 학습을 연장했을 때의 예측은 해당 실험을 시작하기 전에 등록했다. [§3.5](https://arxiv.org/pdf/2612.34519v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.34519v1#page=12)

{% assign distance_figure = page.figures[2] %}
{% include paper-figure.html figure=distance_figure lang="ko" %}

### 물체가 얼마나 멀리 옮겨졌을까

2만 회 학습한 30개 설정에서 sighted policy가 물체 이동에 따른 blind failure를 만회한 비율은 17–45%였다. 다른 seed로 훈련한 blind policy도 평균 14%를 만회했다. 저자들은 100개 배치마다 목표 조건에 포함된 물체 중 수평면에서 가장 멀리 이동한 물체의 거리를 썼다. 우유 예시에서는 바구니가 기준이다. 중앙값 4.4 cm보다 가까운 쪽에서 blind policy는 절반을 성공했고, 별도 영상 증강 없이 학습한 sighted policy는 나머지 중 58%를 만회했다. 더 먼 쪽에서는 두 수치가 6%와 18%로 떨어졌다. 이동 거리와 recovery의 Spearman 상관계수는 전체를 합치면 −0.74였지만 같은 task 안에서 비교하면 −0.42로 약해졌다. 이동 거리와 task 자체의 난이도가 함께 달라질 수 있다. [§4.3](https://arxiv.org/pdf/2612.34519v1#page=6) · [Appendix R](https://arxiv.org/pdf/2612.34519v1#page=23)

원래 지시 문장을 읽고 호출마다 action 50개를 실행하는 SmolVLA로도 따로 확인했다. 두 조건 모두 VLM을 고정하고 action expert와 state projection을 10만 회 fine-tuning했다. 카메라에 noise를 넣은 200회에서 sighted 모델은 blind 모델보다 두 seed에서 각각 42.0%p, 41.5%p 낮았다. 물체 이동에서는 차이가 0%p와 −7.0%p였고 두 구간 모두 0을 포함했다. Flow sampling의 noise seed를 고정하지 않아 같은 sighted 모델로 기본 장면을 두 번 실행해도 결과의 28.6%가 달라졌다. 개별 episode에서 만회한 성공을 모두 카메라 덕으로 돌리기 어려운 이유다. [Appendix Q](https://arxiv.org/pdf/2612.34519v1#page=20) · [Table S20](https://arxiv.org/pdf/2612.34519v1#page=22) · [Table S22](https://arxiv.org/pdf/2612.34519v1#page=23)

## 추가 분석

새 센서의 효과를 평가할 때 필자라면 성공률과 함께 결과가 엇갈린 두 방향의 건수를 제시하고, 센서 없이 다른 seed로 다시 학습해도 몇 건이 바뀌는지 재겠다. [Fig. 3](https://arxiv.org/pdf/2612.34519v1#page=6)

**한계(저자).** 저장 상태를 복원하는 과정에서 변경한 팔의 초기 자세가 덮어써져 저자들은 이번 simulation 평가에서 이 조건을 제외했다. [Appendix L](https://arxiv.org/pdf/2612.34519v1#page=18)

**확인 제안.** 장면이 안정된 뒤 팔 자세를 확인하고 목표 물체와 팔의 초기 위치를 독립적으로 바꿔 물체 이동 거리가 같을 때 두 policy의 결과를 짝지어 recovery를 비교해 보자.

### 관련 논문

- [Knowing Is Not Acting은 LIBERO-Plus에서 팔의 시작 자세를 바꾸고 자세 추정이 더 정확할 때 제어 성능도 오르는지 확인한다.](/paper/p/2612.26909/)
- [LIBERO-Dynamic은 추론 중에도 목표물이 움직여 처음 위치가 달라진 상황에 시간 제약까지 더해진다.](/paper/p/2610.24579/)
- [REVEAL은 로컬 제어기의 pose feedback을 유지하고 첫 화면을 반복해 보여 주며 새 영상의 기여를 측정한다.](/paper/p/2612.16866/)
