---
layout: paper-brief
nav_exclude: true
section: paper
title: "PiVLA: Physical-Interaction-aware Vision-Language-Action Policy for Force-Sensitive Manipulation"
description: "PiVLA safely moved 10 of 10 filled cartons versus 7 for ForceVLA with the same fingertip inputs. What changed when the robot began to lift?"
paper_id: arxiv:2612.49205
permalink: /paper/p/2612.49205/
comment_id: paper-2612.49205
date: 2027-01-01
published_on: 2026-12-30
language: en
comments: true
authors: ["Hongyu Lan", "Chengxiao Dong", "Alessio Caporali", "Lei Zhang", "Xingbang Tang", "Qian Chen", "Lisha Huang", "Fabio Tosi", "Stefano Mattoccia", "Jianwei Zhang", "Gianluca Palli", "Claudio Melchiorri", "Matteo Poggi", "Ziren Gong"]
affiliations: ["University of Bologna", "Universität Hamburg", "Southeast University", "Arts et Métiers ParisTech"]
venue: "arXiv preprint, 2026"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.49205v1
aliases: ["PiVLA", "PiVLA-data", "Tactile Payload Sensing", "FVLMoE", "Robotiq Hand-E", "ForceVLA"]
resource_links:
  - {label: PDF, url: "https://arxiv.org/pdf/2612.49205v1"}
  - {label: Project, url: "https://pivla-robot.github.io/"}
summary: "PiVLA safely moved all 10 filled cartons, three more than ForceVLA with the same fingertip readings. As the robot lifts, a token trained on successful grasps helps the policy adjust its grip to a load hidden from view."
summary_ko: "내용물이 든 종이 상자를 열 번 옮겼을 때 PiVLA는 열 번, 같은 손끝 입력을 받은 ForceVLA는 일곱 번 영구 손상 없이 성공했다. PiVLA는 성공한 시연에서 배운 token을 활용해 상자를 들어 올릴 때 드러나는 하중에 맞춰 파지를 조절한다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, topic.representation-learning, contribution.method, contribution.model, contribution.dataset, contribution.benchmark, artifact.policy, artifact.benchmark-suite, goal.contact-safety, goal.success-improvement]
featured_tags: [lineage.pi0-based, site.fingertip, granularity.per-taxel, goal.contact-safety, metric.real-robot-success-rate]
conditions:
  - label: "PiVLA-data · UR5e with Hand-E · 95 produce and 30 carton demonstrations · flange trigger during collection"
    source: "PDF p. 5, §4, Hardware, Data Collection, Dataset and Annotation and Splits"
    tags: [embodiment.fixed-base-arm, armmodel.ur5e, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, task.grasping, task.pick-and-place, scenario.tabletop, datasource.real-world-data, datasource.robot-demonstrations, collectionmethod.scripted-collection, resourcerole.introduced, resourcerole.fine-tuning-source, dataunit.episode, dataunit.trajectory, dataunit.frame, split.episode-split, modality.proprioception, modality.language, cameraview.multi-view, annotation.action-label, annotation.language-instruction]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-taxel, origin.measured, use.controller-feedback, stage.data-collection]
      - [modality.force-torque, signal.6d-wrench, granularity.end-effector, origin.measured, use.controller-feedback, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, stage.data-collection]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, stage.data-collection]
  - label: "PiVLA · training targets from 15 stage groups and six prototypes · only the 117 training episodes"
    source: "PDF pp. 3–5, §§3.3–3.4, Eqs. 3–8 and §4"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, learning.imitation-learning, learning.supervised-learning, adapt.input-extension, adapt.module-addition, traincoverage.multi-task-training, split.episode-split, backbone.mlp, objective.velocity-prediction, mechanism.flow-matching, datasource.robot-demonstrations]
    sensors:
      - [modality.touch, site.fingertip, granularity.per-taxel, origin.derived, use.training-target, stage.training-only]
  - label: "PiVLA · frozen SigLIP-based vision-language encoder with PaliGemma-style architecture"
    source: "PDF pp. 3–5, §§3.1–3.4 and Fig. 2"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, adapt.frozen-backbone, modality.language, cameraview.multi-view]
    sensors: &cameras
      - &external [modality.rgb, cameraview.external-camera, use.policy-input, stage.training-and-inference]
      - &wrist [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "UR5e · PiVLA · named produce 53/60, empty cartons 10/10 and filled cartons 10/10"
    source: "PDF pp. 3–6, §§3–5.2, Figs. 1–2 and Table 1"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, system.end-to-end-policy, trainstage.fine-tuning, adapt.module-addition, adapt.input-extension, learning.imitation-learning, traincoverage.multi-task-training, backbone.transformer, backbone.mixture-of-experts, backbone.mlp, fusion.late-fusion, fusion.token-injection, fusion.gating, mechanism.flow-matching, objective.velocity-prediction, inference.sampling, execution.action-chunking, action.cartesian-twist, action.gripper-command, armmodel.ur5e, embodiment.fixed-base-arm, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, scenario.tabletop, scenario.multi-stage, object.fragile-object, object.deformable-object, object.partial-observability, task.grasping, task.pick-and-place, evalcoverage.multi-task-evaluation, evalenv.real-robot, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, modality.proprioception, modality.language, cameraview.multi-view, ablation.with-touch, metric.success-rate]
    sensors: &contact
      - *external
      - *wrist
      - [modality.touch, site.fingertip, granularity.per-taxel, origin.measured, use.policy-input, stage.training-and-inference]
  - label: "UR5e · ForceVLA adapted to the same fingertip inputs · produce 50/60, empty 9/10 and filled 7/10"
    source: "PDF pp. 3–6, §§3.2, 4 and 5.1–5.2, Table 1"
    tags: [methodrole.baseline, family.vla, modelname.pi0, backbone.mixture-of-experts, fusion.late-fusion, fusion.token-injection, fusion.gating, adapt.input-extension, trainstage.fine-tuning, learning.imitation-learning, mechanism.flow-matching, armmodel.ur5e, armcount.single-arm, eef.parallel-gripper, morphology.two-finger, object.fragile-object, object.partial-observability, task.grasping, task.pick-and-place, evalcoverage.multi-task-evaluation, evalenv.real-robot, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, modality.proprioception, modality.language, cameraview.multi-view, probe.matched-baseline, ablation.data-matched, ablation.with-touch, metric.success-rate]
    sensors: *contact
  - label: "UR5e · π₀ without contact · produce 39/60, empty 10/10 and filled 2/10"
    source: "PDF pp. 5–6, §§4–5.2 and Table 1"
    tags: [methodrole.baseline, family.vla, modelname.pi0, trainstage.fine-tuning, armmodel.ur5e, eef.parallel-gripper, task.grasping, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, modality.proprioception, modality.language, cameraview.multi-view, ablation.data-matched, ablation.without-touch, ablation.without-force-torque, metric.success-rate]
    sensors: *cameras
  - label: "UR5e · π₀.₅ without contact · produce 42/60, empty 9/10 and filled 3/10"
    source: "PDF pp. 5–6, §§4–5.2 and Table 1"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, trainstage.fine-tuning, armmodel.ur5e, eef.parallel-gripper, task.grasping, task.pick-and-place, evalenv.real-robot, protocol.closed-loop-rollout, exposure.held-out, unseen.unseen-object, modality.proprioception, modality.language, cameraview.multi-view, ablation.data-matched, ablation.without-touch, ablation.without-force-torque, metric.success-rate]
    sensors: *cameras
  - label: "UR5e · filled cartons · both physical losses, direct guidance off vs on, 7/10 vs 10/10"
    source: "PDF pp. 7–8, §5.3 and Table 2"
    tags: [methodrole.ablation, family.vla, modelname.pi0, task.grasping, armmodel.ur5e, eef.parallel-gripper, object.partial-observability, evalenv.real-robot, protocol.closed-loop-rollout, ablation.with-touch, probe.controlled-ablation, metric.success-rate]
    sensors: *contact
  - label: "UR5e · PiVLA · unseen carton loads, 120 g and 180 g · 20/20 safe deliveries"
    source: "PDF pp. 7–8, §5.4 and Table 3"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.fine-tuning, armmodel.ur5e, eef.parallel-gripper, task.pick-and-place, object.partial-observability, evalenv.real-robot, protocol.closed-loop-rollout, goal.generalization, robust.object-perturbation, exposure.held-out, dataquality.transfer-evaluation, metric.success-rate]
    sensors: *contact
  - label: "UR5e · PiVLA · five carton masses from 10 to 250 g · carrying readout for the 17 successful sweep trials"
    source: "PDF pp. 7 and 9, §5.4 and Fig. 4"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, armmodel.ur5e, eef.parallel-gripper, task.pick-and-place, taskgen.representation-probing, object.partial-observability, evalenv.real-robot, protocol.closed-loop-rollout, goal.interpretability, probe.error-analysis]
    sensors: *contact
  - label: "UR5e · PiVLA · unseen zucchini with the cucumber instruction · 0/10 safe deliveries"
    source: "PDF pp. 7–8, §5.4 and Table 3"
    base_model: modelname.pi0
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, armmodel.ur5e, eef.parallel-gripper, task.pick-and-place, object.fragile-object, evalenv.real-robot, protocol.closed-loop-rollout, goal.generalization, exposure.held-out, unseen.unseen-category, unseen.unseen-object, dataquality.transfer-evaluation, metric.success-rate]
    sensors: *contact
figures:
  - image: /paper/p/2612.49205/images/pivla-cartons.png
    locator: Fig. 1
    source: "https://arxiv.org/pdf/2612.49205v1#page=1"
    alt:
      en: "Identical paper cartons, three failed grasps and the two traces of the predicted grasp mean during a lift."
      ko: "겉모습이 같은 종이 상자 두 개와 세 가지 파지 실패 사례, lift 중에 갈라지는 예측 평균의 두 궤적."
    caption:
      en: "Follow the two traces at lower right through approach, closing and lift. They come from two real trials. Each score in the middle column counts safe successes on filled cartons beside one example of failure."
      ko: "오른쪽 아래 두 실물 trial의 궤적이 접근과 파지 때 겹치다가 들어 올릴 때 갈라진다. 가운데 열에서 내용물이 든 상자를 옮기다 실패한 장면 옆 숫자는 각 policy의 safe success 횟수다."
  - image: /paper/p/2612.49205/images/pivla-architecture.png
    locator: Fig. 2
    source: "https://arxiv.org/pdf/2612.49205v1#page=4"
    alt:
      en: "A frozen vision-language model and a fingertip projector feed FVLMoE. The physical token branches into two training heads and an action projector."
      ko: "동결한 vision-language model과 손끝 신호의 projector가 FVLMoE로 이어진다. Physical token은 학습용 head 두 개와 action projector로 갈라진다."
    caption:
      en: "At the plus sign the purple path from the physical token meets the black path from fusion. The two dashed branches below the token supply training losses."
      ko: "더하기 기호에서 physical token을 지난 보라색 경로와 fusion에서 바로 온 검은색 경로가 만난다. 아래쪽 점선으로 표시한 두 갈래에서 학습용 loss를 계산한다."
  - image: /paper/p/2612.49205/images/pivla-successful-grasps.png
    locator: Fig. 3
    source: "https://arxiv.org/pdf/2612.49205v1#page=8"
    alt:
      en: "Box plots of summed fingertip voltage during successful grasps of six produce categories and two carton loads."
      ko: "농산물 여섯 종류와 종이 상자 두 하중에서 성공한 trial의 손끝 전압 합을 보여 주는 box plot."
    caption:
      en: "Compare green with gray for the two cartons at the far right. Both panels use the same voltage scale. Each includes only trials that succeeded, from lift onset until the gripper opened."
      ko: "맨 오른쪽 두 그래프에서 초록색 PiVLA와 회색 시연을 비교하자. 두 그래프의 전압 눈금은 같다. 성공한 trial에서 들어 올리기 시작한 뒤 gripper를 열 때까지만 집계했다."
  - image: /paper/p/2612.49205/images/pivla-load-sweep.png
    locator: Fig. 4
    source: "https://arxiv.org/pdf/2612.49205v1#page=9"
    alt:
      en: "Normalized predicted grasp mean during transport across five masses. The purple line rises between 60 and 250 grams."
      ko: "상자 무게 다섯 조건에서 운반 중 예측한 파지 평균을 정규화한 값. 60 g부터 250 g까지 보라색 선이 올라간다."
    caption:
      en: "Purple dots mark the 17 successful sweep trials and the line joins their means by mass. Orange circles illustrate ranges from the separate evaluation. Their positions are illustrative."
      ko: "보라색 점은 하중을 다섯 단계로 바꾼 실험에서 성공한 17회, 선은 무게별 평균이다. 주황색 원은 별도 평가의 범위를 설명하기 위해 예시 위치에 그렸다."
---

## At a Glance

- **Problem.** A grip strong enough to lift a filled paper carton dents an empty one. Both look the same and come with the same instruction.
- **Contribution.** PiVLA learns when to tighten the grip as the load begins to pull on the fingers.
- **Novelty.** The authors train a single token to represent both the distribution of fingertip signals and the pattern of contact in successful demonstrations. It also feeds the action generator directly.
- **Evidence.** On a real UR5e, PiVLA delivered 20/20 cartons without permanent damage. ForceVLA with the same fingertip inputs delivered 16/20 safely.
- **Limitation.** Transfer depended on what changed. PiVLA handled two intermediate loads in familiar cartons but delivered none of ten zucchini under the cucumber instruction.

{% assign scene = page.figures[0] %}
{% include paper-figure.html figure=scene lang="en" %}

## Mechanism

### Who tightens the grip?

Watch the gripper start to lift the carton on the left of Figure 1. A lid hides the contents. A person looking at either camera sees the same paper walls whether the carton weighs about 10 g or 250 g. The first few millimetres of upward motion give the robot an opportunity to feel the difference. How it uses that opportunity changes between recording a demonstration and running the learned policy. [Fig. 1](https://arxiv.org/pdf/2612.49205v1#page=1) · [§4](https://arxiv.org/pdf/2612.49205v1#page=5)

The robot has two ways to feel contact. Each finger of a Robotiq Hand-E carries a 5 × 5 grid of sensing elements called taxels. Add their voltages across both fingers after subtracting the readings taken with the gripper open at the start of the episode. This gives a grasp signal called `f_t`. A second sensor at the tool flange of the UR5e measures three forces and three torques. The fingertip sum is in volts. The authors have no calibration that converts it to an absolute contact force. The flange sensor tells the collection script how hard the load pulls on the arm in newtons. [Eq. 1](https://arxiv.org/pdf/2612.49205v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.49205v1#page=4)

For a demonstration, the operator aligns the gripper horizontally. A script descends and closes to **0.15 V** for either load. It starts a 5 mm lift at 2 mm/s. When the pull at the flange reaches 0.45 N, the script tightens the grip toward 0.70 V while continuing to lift. In bench tests that firm setting carried the filled carton in 20 of 20 attempts and visibly deformed an empty one. Starting gently gives the script time to decide. [§4, data collection and bench tests](https://arxiv.org/pdf/2612.49205v1#page=5)

During evaluation the authors switch off both the scripted closing stop and the trigger for tightening the grip. The policy gets the individual fingertip readings and has no access to the flange wrench. It must produce the closing, lift, transfer and release itself. To see how a training example prepares it for that decision, follow the filled carton through two different uses of the same taxels. [§5.1](https://arxiv.org/pdf/2612.49205v1#page=6)

### What the demonstrations teach

The authors kept 125 demonstrations totaling 41,988 frames at 10 Hz, with 95 demonstrations for produce and 15 for each carton load. They repeated attempts with premature contact, more than 4 mm of contact misalignment, a failed lift, a drop or a missed placement. One episode from each of eight conditions goes to validation. Only the other 117 supply the statistics below. This selection matters because the model learns how people and the script succeeded. The data give no estimate of how frequently a given voltage would damage an object. [§4](https://arxiv.org/pdf/2612.49205v1#page=5)

Recorded gripper commands, contact events and arm motion tell the authors which frames to group. While both cartons still rest on the table, asking a model to predict two different grips from indistinguishable observations would give conflicting targets. The authors keep the two loads together until the lift has had time to reveal the load. They assign later frames to separate groups. [§3.3](https://arxiv.org/pdf/2612.49205v1#page=4)

| Group used for training | Frames averaged to give one grasp signal per episode |
| --- | --- |
| Prior, both cartons | Last 0.2 s before lift |
| Firm, filled carton | Frames after the fingers finish tightening |
| Light, empty carton | All frames in the light group |
| Grasp and hold for each produce category | Last 0.2 s before lift for grasp, then the whole hold interval for hold |

The six produce categories add twelve groups, bringing the total to fifteen. The prior illustrates the difference between the frames that **define** a target and the frames that **learn** it. The last 0.2 seconds tell us where closing ended. All labeled prior frames, including the earlier descent, learn the same distribution of those endpoints. The group label selects a target during training and stays out of the policy inputs.

The first target is a Gaussian. Its mean and population standard deviation come from the episode averages for the group, with a 0.0051 V floor on the deviation. A head predicts both quantities. Minimizing forward KL divergence from the group distribution to the prediction rewards matching the typical grasp and the spread across successful episodes. Even an identical closing ramp repeated every time could have a large change within each episode and almost no spread across episodes. [Eqs. 3–4](https://arxiv.org/pdf/2612.49205v1#page=4)

The second target helps distinguish grasps that give the same sum over different parts of the fingers. It records the group mean, the log of the average **within-episode** standard deviation, the active taxel count per finger, the intensity-weighted row of the contact center and the slope of the signal against gripper closure. The last feature captures how quickly contact builds. After robust normalization, K-means finds six centers among the group descriptions. A second head learns each group's soft assignment to all six using cross-entropy. The centers stay fixed throughout training. [Eqs. 5–6](https://arxiv.org/pdf/2612.49205v1#page=4)

### How a reading changes the next action

{% assign network = page.figures[1] %}
{% include paper-figure.html figure=network lang="en" %}

At a policy call the **50 individual voltages** retain the contact pattern that a sum would erase. After zero correction and normalization per channel, a linear layer creates one token. A frozen vision-language model with a SigLIP image encoder and a PaliGemma-style architecture processes the instruction and RGB images from an external ZED 2i and a wrist OAK-D. PiVLA appends the contact token to those outputs. The FVLMoE fusion block uses eight-head self-attention, a feed-forward layer and a router that chooses one of four expert networks per token. [§§3.1–3.2](https://arxiv.org/pdf/2612.49205v1#page=3)

Two paths leave this block. The last eight projected tokens supply the usual fusion guidance, one vector per action step. The hidden state at the contact position passes through a small network and length normalization to produce a 128-dimensional vector, `z_phy`. Both heads described above read this vector. A third network projects it to eight vectors and scales them by a learned gain. The action expert adds both paths to its hidden states just before projecting them to a velocity in the space of action chunks. [Fig. 2](https://arxiv.org/pdf/2612.49205v1#page=4) · [Eq. 7](https://arxiv.org/pdf/2612.49205v1#page=5)

The expert sees the visual and language tokens, a seven-dimensional state covering tool position, orientation and gripper width, a flow time τ and a noisy chunk. For demonstrated actions A and Gaussian noise ε, training mixes them as `(1 − τ)A + τε` and minimizes the weighted mean squared error against `ε − A`. That error is the flow matching loss. The total loss adds a weighted sum of the distribution and prototype losses only on labeled frames from descent through release. Training starts the prototype loss later so the continuous distribution shapes the token first. The expert, contact projector, fusion block and physical branch all update. [§3.4, Eqs. 7–8](https://arxiv.org/pdf/2612.49205v1#page=5)

At execution, integration runs back from noise at τ = 1 to actions at τ = 0. The model computes both guidance signals once per chunk and reuses them through the integration. Each of eight steps at 10 Hz specifies three linear and three angular tool velocities plus a close, hold or open command. A new policy call can incorporate fresh contact. The paper leaves the velocity units and reference frame, the number of steps executed before that call and the numerical loss weights unspecified. The 0.8 s prediction horizon alone cannot tell us how quickly the robot reacts. [§3.4](https://arxiv.org/pdf/2612.49205v1#page=5)

In the two trials in Figure 1, the predicted means overlap through closing and separate at lift toward about 0.16 V for the empty carton and 0.69 V for the filled one. Those values let the reader inspect the token. The action expert receives the projected token itself, so it can change the grasp without a controller trying to reach 0.69 V. Compare [FORTE, where a controller explicitly tracks a force setpoint in newtons](/paper/p/2612.40440/). Here the test ends with a check after release. Delivery counts as safe if the object reaches the target and no crease or dent remains. A temporary indentation can recover. A carton left on the table, dropped or permanently dented fails. [Fig. 1](https://arxiv.org/pdf/2612.49205v1#page=1) · [§5.1](https://arxiv.org/pdf/2612.49205v1#page=6)

## Evidence

### What changed with the same fingertip inputs?

On PiVLA-data, the real-robot benchmark the authors built, each policy faced ten trials per condition with objects absent from the demonstrations. Placements were shared and policy order alternated between rounds. All models used the same demonstrations and fine-tuning recipe with frozen vision-language weights. The original [ForceVLA uses an estimate of the six-axis wrench at the tool center point](/paper/p/2505.22159/). Here the authors gave ForceVLA the same 50 fingertip channels as PiVLA. Both use π₀ and the same fusion block. The physical branch is the change under test. [§§5.1–5.2 and Table 1](https://arxiv.org/pdf/2612.49205v1#page=6)

| UR5e and Hand-E | Safe produce deliveries | Empty | Filled | Overall safe | Damaged |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀, no touch | 39/60 | 10/10 | 2/10 | 63.8% | 2/80 |
| π₀.₅, no touch | 42/60 | 9/10 | 3/10 | 67.5% | 3/80 |
| ForceVLA, fingertips | 50/60 | 9/10 | 7/10 | 82.5% | 3/80 |
| PiVLA, fingertips | 53/60 | 10/10 | 10/10 | 91.3% | 0/80 |

The empty carton alone gives π₀ a perfect score. Filling it costs that policy eight successes in ten trials. ForceVLA failed to lift three filled cartons, accounting for three of the four extra safe carton deliveries with PiVLA. Together the two loads give a 20 percentage point gain over ForceVLA. On apple, banana, cucumber, kiwifruit, potato and tomato, the gain is five points overall. It reverses on kiwifruit and tomato, both 8/10 for PiVLA against 9/10 for ForceVLA. Across all 80 trials the difference is seven deliveries, or 8.8 percentage points after rounding. [§1](https://arxiv.org/pdf/2612.49205v1#page=2) · [Table 1](https://arxiv.org/pdf/2612.49205v1#page=6)

{% assign profiles = page.figures[2] %}
{% include paper-figure.html figure=profiles lang="en" %}

Figure 3 explains how two policies could both deliver an object while handling it differently. For a filled carton the blue π₀ box covers the successful lifts only. The eight failures never enter that plot. A grasp signal near the demonstration band among the two successes says little about how often π₀ found a workable grip. [Fig. 3](https://arxiv.org/pdf/2612.49205v1#page=8)

### Can a useful token still fail to influence the lift?

The authors trained one checkpoint per variant and tested held-out cartons in a shared session. They measured how similar pairs of tokens were within training batches over the final 10% of training. A mean cosine near one means that very different samples yield nearly identical vectors. They also counted trials where the summed voltage rose in the first 15 mm of lift. [§5.3](https://arxiv.org/pdf/2612.49205v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.49205v1#page=8)

| Physical losses | Direct guidance | Mean cosine | Early rise | Filled lifts |
| --- | --- | ---: | ---: | ---: |
| Neither | On | 0.99 | 6/10 | 5/10 |
| Prototype only | On | 0.10 | 5/10 | 5/10 |
| Distribution only | On | 0.19 | 7/10 | 5/10 |
| Both | Off | 0.11 | 7/10 | 7/10 |
| Both | On | 0.11 | 9/10 | 10/10 |

With both losses in place, the two models had the same mean cosine of 0.11, yet the model with direct guidance lifted three more filled cartons in ten trials. The model without that path still receives the original fusion guidance, and the auxiliary losses still train the shared features. This comparison isolates the added connection more closely than the ForceVLA comparison does. Equal mean cosine tells us little about what each token encodes. The sample also leaves open how much the three-lift difference varies across training runs. The four reduced variants together succeeded on 19/20 empty cartons. Table 2 leaves the full model's empty cell blank. Its 10/10 comes from Table 1.

### Two sets of twenty trials

In Table 3 the authors kept the carton geometry and tested two loads absent from training. PiVLA safely delivered 10/10 at 120 g and 10/10 at 180 g. ForceVLA scored 7/10 and 9/10, a combined gap of 20 percentage points. The two policies without touch scored 15/20 for π₀ and 14/20 for π₀.₅. A related experiment asks [how many high-resistance stopper pulls ACT needs to handle an unseen intermediate load](/paper/p/2612.32913/). Here the demonstration set already contains both endpoints. [Table 3](https://arxiv.org/pdf/2612.49205v1#page=8)

{% assign sweep = page.figures[3] %}
{% include paper-figure.html figure=sweep lang="en" %}

Figure 4 uses a separate sweep with four attempts each at 10, 60, 120, 180 and 250 g. Three cartons slipped at 60 or 180 g during lift. Only the 17 successful trials contribute to the reported Spearman correlation of 0.83. The vertical axis puts the predicted mean during carrying on a scale where the empty training target is zero and the filled target is one. Across all PiVLA carton trials with a carrying phase, mean values at 10, 120, 180 and 250 g were −0.01, 0.35, 0.45 and 0.85. The trend shows that the readout tracks load once the object is moving. A slip before carrying removes exactly the trial one would need to study an impending failure. [§5.4](https://arxiv.org/pdf/2612.49205v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.49205v1#page=9)

Changing shape exposed another failure. With the cucumber instruction, the fingers met a zucchini at about 40 mm of opening, narrower than any training cucumber. PiVLA delivered 0/10, ForceVLA delivered 1/10 safely and π₀.₅ delivered 8/10 with permanent dents. All four policies shared the same two zucchini throughout. Repeated handling limits what these counts tell us about fresh specimens. [§5.4](https://arxiv.org/pdf/2612.49205v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.49205v1#page=8)

## Further Analysis

The design worth borrowing is to give visually identical examples a shared target until the robot can feel the load, then test whether the resulting token actually changes the lift.

**Limitation (authors).** The targets summarize whole stages, and the tests cover one arm and gripper. [§6](https://arxiv.org/pdf/2612.49205v1#page=7)

**Proposed check.** Train several matched pairs with both losses and direct guidance switched on or off, then log the predicted mean and gripper commands through the first 15 mm on every attempt, including slips. This would show whether the extra path changes the timing of closure when both tokens already distinguish the loads.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 내용물이 든 종이 상자를 들어 올릴 만큼 세게 쥐면 빈 상자는 찌그러진다. 두 상자는 겉모습도 같고 로봇에 주는 지시도 같다.
- **기여.** PiVLA는 상자를 들어 올리면서 손끝에 하중이 걸릴 때 그립을 더 조여야 하는지 학습한다.
- **Novelty.** 성공한 시연에서 손끝 신호가 어느 범위에 분포하고 손가락이 어떻게 닿았는지 하나의 token에 학습시킨다. 이 token을 action 생성에도 직접 쓴다.
- **검증.** 실물 UR5e에서 PiVLA는 상자 운반 20회 모두 영구 손상 없이 성공했다. 같은 손끝 입력을 받은 ForceVLA는 16회 안전하게 옮겼다.
- **한계.** 익숙한 상자에 학습 때 없던 두 가지 무게의 짐을 넣어도 모두 옮겼지만, 오이를 집으라는 지시로 주키니를 옮길 때는 열 번 모두 실패했다.

{% assign scene = page.figures[0] %}
{% include paper-figure.html figure=scene lang="ko" %}

## 손끝 신호가 action으로 이어지는 과정

### 누가 상자를 더 세게 쥐라고 결정하나?

Figure 1 왼쪽의 상자를 gripper가 막 들어 올리는 순간을 보자. 뚜껑이 내용물을 가려서 무게가 약 10 g이든 250 g이든 두 카메라로는 같은 종이 벽만 보인다. 로봇이 위로 몇 mm 움직여야 손끝에서 차이가 드러난다. 이 짧은 구간을 시연을 수집할 때와 학습한 policy를 실행할 때 각각 어떻게 쓰는지 따라가 보자. [Fig. 1](https://arxiv.org/pdf/2612.49205v1#page=1) · [§4](https://arxiv.org/pdf/2612.49205v1#page=5)

접촉을 감지하는 곳은 두 군데다. Robotiq Hand-E의 손가락 끝에는 접촉을 감지하는 소자인 taxel이 한쪽에 5×5개씩 있다. Episode를 시작할 때 gripper를 열어 두고 각 taxel의 기준 전압을 기록한다. 이후 읽은 값에서 기준 전압을 빼고 양쪽 손끝의 값을 모두 더한 것이 파지 신호 `f_t`다. 다른 한 곳인 UR5e의 tool flange에서는 3축 힘과 3축 torque를 잰다. 손끝 전압은 절대적인 접촉력으로 환산할 수 있도록 보정하지 않았다. Flange에서는 하중이 팔을 얼마나 당기는지 N 단위로 읽을 수 있다. [식 1](https://arxiv.org/pdf/2612.49205v1#page=3) · [식 3](https://arxiv.org/pdf/2612.49205v1#page=4)

시연에서는 작업자가 수평 방향으로 gripper 위치를 맞춘다. 이후 script가 gripper를 내려 상자가 가볍든 무겁든 전압 합이 **0.15 V**에 이를 때까지 닫는다. 처음 5 mm는 2 mm/s로 천천히 들어 올린다. 이때 flange가 당겨지는 힘이 0.45 N에 이르면 script는 계속 들어 올리면서 0.70 V까지 더 조인다. 미리 시험해 보니 이렇게 단단히 쥐면 내용물이 든 상자를 20번 모두 옮길 수 있었지만 빈 상자는 눈에 띄게 찌그러졌다. 처음에 약하게 쥐는 이유가 여기 있다. [§4, 시연 수집과 사전 시험](https://arxiv.org/pdf/2612.49205v1#page=5)

평가할 때는 전압을 보고 gripper 닫기를 멈추는 규칙과 더 조이게 하는 규칙을 모두 끈다. Policy는 손끝의 개별 taxel 값을 읽고 flange의 wrench는 받지 않는다. 닫기부터 들어 올리기, 운반, 놓기까지 모두 policy가 결정한다. 이때도 무거운 상자를 제대로 집을 수 있도록 학습에서 같은 taxel을 어떻게 두 가지 용도로 쓰는지 보자. [§5.1](https://arxiv.org/pdf/2612.49205v1#page=6)

### 시연의 어느 순간을 학습 기준으로 삼나?

저자들은 농산물 시연 95개와 상자 무게별 시연 15개씩 총 125개를 10 Hz로 수집해 41,988개 frame을 기록했다. 너무 일찍 닿거나 접촉 위치가 4 mm 넘게 어긋난 경우, 들지 못하거나 떨어뜨린 경우, 목표 밖에 놓은 경우는 다시 촬영했다. 여덟 조건에서 한 episode씩 검증용으로 빼고 나머지 117개로 아래의 통계량을 구했다. 이렇게 고른 자료에서 알 수 있는 것은 작업자와 script가 성공했을 때 어떤 신호가 나왔느냐다. 특정 전압으로 쥐면 얼마나 자주 물체가 손상되는지는 이 자료에서 추정하기 어렵다. [§4](https://arxiv.org/pdf/2612.49205v1#page=5)

어떤 frame끼리 묶을지는 기록된 gripper 명령과 접촉 시점, 팔의 움직임으로 정한다. 두 상자가 아직 테이블에 놓여 있을 때 서로 다른 파지를 예측하라고 하면 구별할 수 없는 관측에 상충하는 정답을 주게 된다. 그래서 들어 올리기 시작해 하중의 차이가 드러날 시간을 줄 때까지 두 상자를 같은 group에 넣는다. 그 뒤에야 무게에 따라 나눈다. [§3.3](https://arxiv.org/pdf/2612.49205v1#page=4)

| 학습용 group | Episode마다 파지 신호의 평균을 구하는 구간 |
| --- | --- |
| 두 상자 공통, prior | 들어 올리기 직전 0.2초 |
| 내용물이 든 상자, firm | 손가락을 더 조이는 동작이 끝난 뒤 |
| 빈 상자, light | light에 속한 모든 frame |
| 농산물 종류별 grasp와 hold | grasp는 들어 올리기 직전 0.2초, hold는 들기 시작해 놓을 때까지 전 구간 |

농산물 여섯 종류에 두 group씩 더하면 모두 열다섯 개다. Prior를 보면 **정답을 만드는 구간**과 **그 정답으로 학습하는 구간**이 어떻게 다른지 알 수 있다. 마지막 0.2초의 값은 손가락을 얼마나 조인 채로 닫기를 마쳤는지 보여 준다. 이 값들을 모아 만든 분포를 상자 위에서 내려오던 시점까지 포함한 prior의 모든 학습 대상 frame에 똑같이 준다. Group 이름은 학습 중 정답을 고르는 데만 쓰고 policy에는 알려 주지 않는다.

첫 번째 정답은 Gaussian 분포다. 같은 group에서 episode별 평균을 모아 그 평균과 모표준편차를 구한다. 표준편차가 너무 작으면 센서의 noise floor인 0.0051 V를 쓴다. Distribution head가 두 값을 예측하고, 정답 분포에서 예측 분포로 향하는 forward KL divergence를 줄이도록 학습한다. 매번 같은 속도로 손가락을 닫아 같은 지점에 멈췄다면 한 episode 안에서는 전압 변화가 커도 episode 사이의 편차는 매우 작을 수 있다. 이 head는 후자를 배운다. [식 3–4](https://arxiv.org/pdf/2612.49205v1#page=4)

전압 합이 같아도 손끝의 어느 부위가 얼마나 넓게 닿았는지는 다를 수 있다. 두 번째 정답을 만들 때는 group 평균에 네 가지를 더한다. **Episode 내부** 표준편차를 평균한 뒤 로그를 취한 값, 손가락당 활성 taxel 수, 신호 세기로 가중한 접촉 중심의 행 위치, gripper를 닫는 정도에 따른 전압 합의 기울기다. 마지막 값은 닫을수록 접촉 신호가 얼마나 가파르게 증가하는지 나타낸다. 각 특성을 robust normalization으로 정규화한 뒤 K-means로 group들을 대표할 중심 여섯 개를 구한다. Prototype head는 한 group이 여섯 중심에 각각 얼마나 가까운지 나타내는 soft assignment를 cross-entropy로 학습한다. 중심은 학습 내내 고정한다. [식 5–6](https://arxiv.org/pdf/2612.49205v1#page=4)

### 상자를 들 때 들어온 신호는 다음 동작을 어떻게 바꾸나?

{% assign network = page.figures[1] %}
{% include paper-figure.html figure=network lang="ko" %}

Policy를 호출할 때는 합산하면 사라질 접촉 모양을 보존하기 위해 **전압 50개**를 개별적으로 넣는다. 채널마다 영점을 빼고 정규화한 뒤 linear layer로 token 하나를 만든다. SigLIP 기반의 PaliGemma식 vision-language model은 가중치를 동결한 채 외부 ZED 2i와 손목 OAK-D의 RGB 영상, 언어 지시를 처리한다. 그 출력 뒤에 손끝 token을 붙인다. FVLMoE fusion block에서는 8개 head의 self-attention과 feed-forward layer를 거친 뒤 router가 token마다 네 개의 expert 중 하나를 고른다. [§§3.1–3.2](https://arxiv.org/pdf/2612.49205v1#page=3)

여기에서 action으로 가는 길이 두 갈래로 나뉜다. 첫째는 projection한 token 중 마지막 여덟 개를 action 시점마다 하나씩 쓰는 기존 fusion guidance다. 둘째는 손끝 token 위치의 hidden state를 작은 신경망에 통과시키고 길이가 1이 되도록 정규화해 128차원 벡터 `z_phy`를 만드는 경로다. 앞서 설명한 두 head가 이 벡터를 읽는다. 별도의 action projector는 같은 벡터를 여덟 개의 벡터로 바꾸고 학습 가능한 계수를 곱한다. Action expert는 두 경로의 출력을 모두 자신의 hidden state에 더하고 나서 action chunk 공간에서의 velocity를 예측한다. [Fig. 2](https://arxiv.org/pdf/2612.49205v1#page=4) · [식 7](https://arxiv.org/pdf/2612.49205v1#page=5)

Action expert는 시각·언어 token과 함께 도구의 위치와 방향, gripper 벌림을 담은 7차원 state, flow time τ, noise를 섞은 action chunk를 받는다. 시연한 action을 A, Gaussian noise를 ε이라고 하면 학습 때 `(1 − τ)A + τε`로 섞고, 예측한 velocity와 `ε − A` 사이의 mean squared error에 chunk별 가중치를 적용한다. 이 오차가 flow matching loss다. 내려오기 시작해서 물체를 놓을 때까지 group을 지정한 frame에 한해 distribution loss와 prototype loss에 각각 가중치를 곱해 더한다. 연속적인 분포를 먼저 배우도록 prototype loss는 나중에 켠다. Action expert, contact projector, fusion block, 물리 신호를 학습하는 분기는 함께 갱신한다. [§3.4, 식 7–8](https://arxiv.org/pdf/2612.49205v1#page=5)

실행할 때는 τ = 1의 noise에서 τ = 0의 action까지 거꾸로 적분한다. 두 guidance는 chunk마다 한 번 계산하고 적분하는 동안 같은 값을 쓴다. 10 Hz로 여덟 시점의 동작을 예측하며 한 시점에는 도구의 선속도 세 성분과 각속도 세 성분, gripper 닫기·유지·열기 중 한 명령이 들어간다. 다음 policy 호출 때 새 손끝 신호를 반영할 수 있다. 속도의 단위와 기준 좌표계, 여덟 step 중 몇 개를 실행한 뒤 다시 호출하는지, 각 loss의 가중치 수치는 원문에 없다. 0.8초 분량의 동작을 예측한다는 사실만으로 접촉에 반응하는 시간을 알 수는 없다. [§3.4](https://arxiv.org/pdf/2612.49205v1#page=5)

Figure 1의 두 trial에서 예측한 평균은 손가락을 닫을 때까지 겹치다가 들어 올릴 때 빈 상자는 약 0.16 V, 내용물이 든 상자는 약 0.69 V 쪽으로 갈라진다. 이 값으로 독자는 token이 어떤 파지를 예상했는지 살펴볼 수 있다. Action expert에는 token을 projection한 값이 들어가므로 0.69 V가 될 때까지 조이는 별도 제어기가 필요 없다. [FORTE에서 제어기가 N 단위의 force setpoint를 추종하는 방식](/paper/p/2612.40440/)과 비교할 지점이다. 마지막 판정은 놓은 뒤에 한다. 목표 위치에 도착하고 영구적인 주름이나 눌린 자국이 없어야 safe success다. 쥐고 있을 때 찌그러져도 놓은 뒤 복원되면 괜찮다. 상자를 들지 못하거나 떨어뜨리거나 영구적으로 찌그러뜨리면 실패다. [Fig. 1](https://arxiv.org/pdf/2612.49205v1#page=1) · [§5.1](https://arxiv.org/pdf/2612.49205v1#page=6)

## 검증 결과

### 양쪽 policy에 같은 손끝 신호를 주면?

저자들이 만든 실물 benchmark인 PiVLA-data에서 시연에 쓰지 않은 개체로 각 policy를 조건마다 열 번씩 평가했다. 물체 배치도 같게 하고 라운드마다 policy 실행 순서를 바꿨다. 모두 같은 시연과 fine-tuning 절차를 쓰고 vision-language 가중치를 동결했다. 원래 [ForceVLA가 tool center point에서 추정한 6D wrench를 결합하던 경로](/paper/p/2505.22159/)에 여기서는 PiVLA와 같은 손끝 50채널을 넣었다. 두 모델은 π₀를 기반으로 동일한 FVLMoE를 쓴다. 이 비교에서 달라지는 것은 물리 신호를 따로 학습하고 action에 반영하는 분기 전체다. [§§5.1–5.2, Table 1](https://arxiv.org/pdf/2612.49205v1#page=6)

| UR5e와 Hand-E | 농산물 안전 운반 | 빈 상자 | 내용물이 든 상자 | 전체 safe success | 영구 손상 |
| --- | ---: | ---: | ---: | ---: | ---: |
| π₀, 손끝 입력 없음 | 39/60 | 10/10 | 2/10 | 63.8% | 2/80 |
| π₀.₅, 손끝 입력 없음 | 42/60 | 9/10 | 3/10 | 67.5% | 3/80 |
| ForceVLA, 손끝 입력 | 50/60 | 9/10 | 7/10 | 82.5% | 3/80 |
| PiVLA, 손끝 입력 | 53/60 | 10/10 | 10/10 | 91.3% | 0/80 |

빈 상자만 보면 π₀도 만점이다. 같은 상자를 채우면 열 번 중 여덟 번을 실패한다. ForceVLA는 내용물이 든 상자를 세 번 들어 올리지 못했다. PiVLA가 상자를 안전하게 옮긴 횟수가 ForceVLA보다 네 번 많은데, 그중 세 번이 여기서 나온다. 두 하중을 합치면 20%p 차이다. 사과, 바나나, 오이, 키위, 감자, 토마토를 합친 개선 폭은 5%p다. 키위와 토마토에서는 각각 PiVLA가 8/10, ForceVLA가 9/10으로 순서가 바뀐다. 80회 전체를 합치면 일곱 번 더 옮겼고, 반올림하면 8.8%p 차이다. [§1](https://arxiv.org/pdf/2612.49205v1#page=2) · [Table 1](https://arxiv.org/pdf/2612.49205v1#page=6)

{% assign profiles = page.figures[2] %}
{% include paper-figure.html figure=profiles lang="ko" %}

Figure 3에서는 같은 물체를 옮기는 데 성공한 policy들도 쥐는 방식은 다를 수 있음을 볼 수 있다. 내용물이 든 상자의 파란색 π₀ box plot에는 성공한 두 번만 들어간다. 여덟 번의 실패는 빠진다. 두 번의 파지 신호가 시연 범위에 가깝더라도 π₀가 그 파지를 얼마나 자주 찾아내는지는 이 그림만으로 판단하기 어렵다. [Fig. 3](https://arxiv.org/pdf/2612.49205v1#page=8)

### Token이 다양한 값을 내도 행동으로 이어지지 않을 수 있나?

저자들은 변형 모델마다 checkpoint 하나를 학습하고 시연에 쓰지 않은 상자로 한 세션에서 평가했다. 학습의 마지막 10% 구간 동안 batch 안에서 두 표본씩 짝지어 token의 cosine similarity를 평균했다. 1에 가까우면 서로 다른 표본도 거의 같은 벡터로 표현한다는 뜻이다. 실물에서는 처음 15 mm를 들어 올리는 동안 전압 합이 증가한 횟수도 셌다. [§5.3](https://arxiv.org/pdf/2612.49205v1#page=7) · [Table 2](https://arxiv.org/pdf/2612.49205v1#page=8)

| 물리 신호 loss | 직접 guidance | 평균 cosine | 초기 전압 합 증가 | 채운 상자 들기 |
| --- | --- | ---: | ---: | ---: |
| 둘 다 끔 | 켬 | 0.99 | 6/10 | 5/10 |
| Prototype만 | 켬 | 0.10 | 5/10 | 5/10 |
| Distribution만 | 켬 | 0.19 | 7/10 | 5/10 |
| 둘 다 켬 | 끔 | 0.11 | 7/10 | 7/10 |
| 둘 다 켬 | 켬 | 0.11 | 9/10 | 10/10 |

두 loss를 모두 쓴 모델의 평균 cosine은 0.11로 같았지만 무거운 상자를 들어 올리는 데 성공한 횟수는 직접 guidance를 켰을 때 10회 중 7회에서 10회로 늘었다. 직접 경로를 꺼도 기존 fusion guidance는 남는다. 두 경로가 공유하는 feature도 보조 loss를 통해 계속 학습한다. 그래서 이 두 행을 비교하면 ForceVLA와의 비교보다 직접 연결의 역할을 좁혀 볼 수 있다. 평균 cosine이 같다는 사실만으로 각 token에 담긴 정보까지 같다고 볼 수는 없다. 다시 학습해도 세 번의 차이가 유지될지도 미지수다. 일부 요소를 뺀 네 모델은 빈 상자에서 합계 19/20을 기록했다. Table 2에서 전체 모델의 빈 상자 결과는 공란이고, 10/10이라는 수치는 Table 1에서 나온다.

### 스무 번씩 진행한 두 실험

Table 3에서는 상자의 모양을 유지하고 학습 때 없었던 두 하중을 시험했다. PiVLA는 120 g과 180 g에서 각각 10/10을 안전하게 옮겼다. ForceVLA는 각각 7/10과 9/10으로 두 하중을 합치면 20%p 차이가 난다. 손끝 입력이 없는 π₀는 15/20, π₀.₅는 14/20이었다. [마개를 뽑는 ACT가 처음 겪는 중간 저항에 적응하려면 높은 저항의 시연이 몇 개 필요한지 본 실험](/paper/p/2612.32913/)과 함께 읽을 만하다. 여기서는 이미 양 끝 무게의 시연을 모두 학습했다. [Table 3](https://arxiv.org/pdf/2612.49205v1#page=8)

{% assign sweep = page.figures[3] %}
{% include paper-figure.html figure=sweep lang="ko" %}

Figure 4는 10, 60, 120, 180, 250 g에서 네 번씩 진행한 별도 실험이다. 60 g과 180 g 조건에서 합계 세 번, 들어 올리던 중 상자가 미끄러졌다. 저자들이 보고한 Spearman 상관계수 0.83은 성공한 17회만으로 계산했다. 세로축은 운반 중 예측한 평균을 빈 상자의 학습 목표가 0, 채운 상자의 학습 목표가 1이 되도록 바꾼 값이다. 운반 단계가 있었던 PiVLA의 상자 trial 전체로 범위를 넓히면 10, 120, 180, 250 g에서 평균은 각각 −0.01, 0.35, 0.45, 0.85다. 상자가 움직일 때 무게에 따라 예측값이 달라지는 경향이 보인다. 다만 미끄러짐을 미리 알아챌 수 있었는지 보려면 운반 단계에 이르지 못해 이 분석에서 빠진 trial이 꼭 필요하다. [§5.4](https://arxiv.org/pdf/2612.49205v1#page=7) · [Fig. 4](https://arxiv.org/pdf/2612.49205v1#page=9)

모양을 바꾸자 다른 문제가 드러났다. 오이를 집으라는 지시를 주고 주키니를 놓았더니 gripper가 약 40 mm까지 닫혀야 처음 닿았다. 학습 때 오이를 잡았던 가장 좁은 간격보다도 좁다. PiVLA는 0/10, ForceVLA는 1/10을 안전하게 옮겼다. π₀.₅는 8/10을 옮겼지만 여덟 번 모두 눌린 자국이 남았다. 네 policy가 같은 주키니 두 개를 교체 없이 썼으므로 매번 새 개체를 줘도 같은 결과가 나올지는 알기 어렵다. [§5.4](https://arxiv.org/pdf/2612.49205v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.49205v1#page=8)

## 추가 분석

겉모습이 같은 물체에 대해 필자라면 로봇이 하중을 느낄 때까지 학습 목표를 하나로 두고, 이후 목표를 나눠 학습한 token이 들어 올리는 동작을 바꾸는지 따로 검증하겠다.

**한계(저자).** 각 학습 목표는 한 단계 전체를 요약하며, 실험에 쓴 팔과 gripper도 한 종류씩이다. [§6](https://arxiv.org/pdf/2612.49205v1#page=7)

**확인 제안.** 두 loss를 고정하고 직접 guidance를 켠 모델과 끈 모델을 짝지어 여러 번 학습한 뒤 미끄러진 시도까지 포함해 처음 15 mm 구간의 예측 평균과 gripper 명령을 기록하자. 두 모델 모두 하중을 구별한 시점부터 직접 경로가 손가락을 더 조이는 시점을 바꾸는지 확인할 수 있다.
