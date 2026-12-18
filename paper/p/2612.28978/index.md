---
layout: paper-brief
nav_exclude: true
section: paper
title: "ForceLab: A Benchmark for Exploring Force Integration in Contact-Rich Manipulation"
description: "When does wrist force history help? In ForceLab simulation, Diffusion Policy improved from 12% to 42% on curved wiping but fell from 69% to 49% on weight sorting."
paper_id: arxiv:2612.28978
permalink: /paper/p/2612.28978/
comment_id: paper-2612.28978
date: 2026-12-18
published_on: 2026-12-17
language: en
comments: true
authors: ["Linqi Han", "Yifu Yuan", "Yaoting Huang", "Shuoheng Zhang", "Xianze Yao", "Jiarui He", "Chengwen Li", "Pengyi Li", "Hongyao Tang", "Yan Zheng", "Jianye Hao"]
affiliations: ["Tianjin University"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.28978v1
aliases: ["ForceLab", "Single-Step MoE", "Multi-Step MoE"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.28978v1
summary: "Giving Diffusion Policy a history of wrist forces and torques raised mean success from 40.88% to 52.38% across eight simulated ForceLab tasks. Weight Sorting went the other way, even though the robot almost always chose correctly when it reached a target zone."
summary_ko: "ForceLab의 시뮬레이션 task 8개에서 Diffusion Policy가 손목 힘과 토크의 현재값과 직전 이력을 함께 읽자 평균 success rate가 40.88%에서 52.38%로 올랐다. 무게로 물체를 분류할 때는 목표 구역까지 가면 거의 늘 맞게 골랐는데도 전체 성공률은 떨어졌다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, goal.contact-safety, evalcoverage.multi-task-evaluation]
featured_tags: [contribution.benchmark, signal.simulated-wrist-6d-wrench, modelname.diffusion-policy, modelname.gr00t-n1-7, backbone.mixture-of-experts]
conditions:
  - label: "ForceLab · ManiSkill · eight tasks and 1,000 demonstrations per task"
    source: "Fig. 1 and §§III-A–C, V-A, pp. 2–4, 6"
    tags: [resourcerole.introduced, evalenv.simulation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-panda, morphology.two-finger, action.cartesian-delta, action.gripper-command, datasource.simulation-data, datasource.robot-demonstrations, dataunit.trajectory, annotation.contact-label, annotation.force-label, learning.imitation-learning, task.grasping, task.pick-and-place, task.assembly, task.insertion, task.wiping, task.tool-use, object.occlusion, object.partial-observability, object.sustained-contact, scenario.tabletop]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.data-collection]
      - [modality.proprioception, origin.simulated, stage.data-collection]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, stage.data-collection]
  - label: "DP · No-Force · 19.75% on four tasks and 28.00% on eight"
    source: "§IV-B.1, Tables II–III, pp. 5–6"
    tags: [methodrole.baseline, modelname.diffusion-policy, mechanism.diffusion, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, ablation.without-force-torque, ablation.data-matched, protocol.closed-loop-rollout, statistics.multiple-seeds, execution.closed-loop, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DP · MLP Encoding · 36.75% on four tasks, 41% success and 34% damage on Planar Erasing"
    source: "§IV-B.2, Eq. 12, Table II, pp. 5–6"
    tags: [methodrole.ablation, modelname.diffusion-policy, mechanism.diffusion, backbone.mlp, fusion.concatenation, evalenv.simulation, armmodel.franka-panda, task.grasping, task.insertion, task.wiping, protocol.closed-loop-rollout, ablation.with-force-torque, ablation.data-matched, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DP · Temporal Encoding · 40.75% over the same four tasks"
    source: "§IV-B.3, Eq. 13, Table II, pp. 5–6"
    tags: [methodrole.ablation, modelname.diffusion-policy, mechanism.diffusion, backbone.transformer, evalenv.simulation, armmodel.franka-panda, task.grasping, task.insertion, task.wiping, protocol.closed-loop-rollout, ablation.with-force-torque, ablation.data-matched, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DP · Contact Gating · expert stages or simulator signals supply contact labels · 37.25% on four tasks"
    source: "§III-A, §IV-B.4, Eq. 14, Table II, pp. 3, 5–6"
    tags: [methodrole.ablation, modelname.diffusion-policy, mechanism.diffusion, fusion.gating, annotation.contact-label, evalenv.simulation, armmodel.franka-panda, task.grasping, task.insertion, task.wiping, protocol.closed-loop-rollout, ablation.with-force-torque, ablation.data-matched, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DP · Single-Step MoE · 40.88% on eight tasks with the current wrench alone in the force branch"
    source: "§IV-C, §V-C, Eq. 2, Table III, pp. 4, 6–7"
    tags: [methodrole.ablation, modelname.diffusion-policy, mechanism.diffusion, backbone.transformer, backbone.mixture-of-experts, fusion.concatenation, evalenv.simulation, armmodel.franka-panda, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.wiping, protocol.closed-loop-rollout, ablation.with-force-torque, ablation.data-matched, probe.controlled-ablation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "DP · Multi-Step MoE · trained from scratch · 51.75% on four tasks and 52.38% on all eight"
    source: "§§IV-B.5–C, V-A–C, Eqs. 15–16 and Tables II–IV, pp. 5–7"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.input-extension, adapt.module-addition, mechanism.diffusion, backbone.transformer, backbone.mixture-of-experts, fusion.concatenation, role.router, evalenv.simulation, armmodel.franka-panda, armcount.single-arm, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.wiping, task.tool-use, object.sustained-contact, object.partial-observability, action.cartesian-delta, action.gripper-command, protocol.closed-loop-rollout, execution.closed-loop, ablation.with-force-torque, ablation.data-matched, probe.matched-baseline, statistics.multiple-seeds, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "GR00T N1.7 · fine-tuned No-Force baseline · 15.63% on eight tasks"
    source: "§V-A, D and Table III, pp. 6–7"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.fine-tuning, evalenv.simulation, armmodel.franka-panda, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.wiping, ablation.without-force-torque, ablation.data-matched, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "GR00T N1.7 · fine-tuned Multi-Step MoE · 39.13% on eight tasks"
    source: "§V-A, D and Table III, pp. 6–7"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, lineage.foundation-vla, family.vla, adapt.input-extension, adapt.module-addition, trainstage.fine-tuning, backbone.mixture-of-experts, evalenv.simulation, armmodel.franka-panda, task.grasping, task.pick-and-place, task.insertion, task.assembly, task.wiping, task.tool-use, action.cartesian-delta, action.gripper-command, ablation.with-force-torque, ablation.data-matched, probe.matched-baseline, execution.closed-loop, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.force-torque, site.wrist, signal.6d-wrench, reference.tcp, granularity.end-effector, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Planar Erasing · simulated damage from overload impulse or sustained impact across DP variants"
    source: "§III-D, Eq. 10 and Tables II, IV, pp. 5–7"
    tags: [evalenv.simulation, modelname.diffusion-policy, task.wiping, object.sustained-contact, protocol.automated-scoring, metric.task-score, goal.contact-safety]
    sensors:
      - [signal.normal-force, origin.simulated, use.evaluation-only]
figures:
  - image: /paper/p/2612.28978/images/forcelab-protocol.png
    alt:
      en: "Eight simulated Franka tasks, contact diagnostics and the policy comparisons for fusion, history length and backbone."
      ko: "Franka 시뮬레이션 task 8개와 접촉 지표, fusion 방식과 이력 길이, backbone을 비교하는 실험 구성."
    caption:
      en: "Read (c) from top to bottom. The first test picks the fusion architecture on four tasks. In (d) only the middle chart compares the current wrench with a longer history on all eight tasks."
      ko: "(c)를 위에서 아래로 읽으면 먼저 task 4개에서 fusion 구조를 고른다. (d)에서 현재 wrench만 줄 때와 이력까지 줄 때를 8개 task에서 비교한 그래프는 가운데 하나다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.28978v1#page=2
  - image: /paper/p/2612.28978/images/forcelab-tasks.png
    alt:
      en: "Four frames and a force trace per task, including a lifted object above colored targets and a peg passing through internal rings."
      ko: "색으로 표시한 목표 구역 위의 물체와 내부 링을 통과하는 peg 등 각 task의 연속 장면 네 개와 힘의 변화."
    caption:
      en: "In (d) the force settles near 2 N as the object travels. Compare the three narrow peaks in (e) and the changing wiping force in (h). Each plot shows one execution."
      ko: "(d)에서는 물체를 옮기는 동안 힘이 약 2 N에 머문다. (e)의 뾰족한 peak 세 개와 (h)에서 곡면을 닦으며 달라지는 힘을 비교해 보자. 그래프 하나에 실행 한 번을 그렸다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.28978v1#page=3
  - image: /paper/p/2612.28978/images/forcelab-traces.png
    alt:
      en: "Force over time for successful DP rollouts with and without wrist feedback, alongside expert demonstrations."
      ko: "손목 피드백을 주거나 뺀 DP의 성공한 rollout과 expert demonstration에서 시간에 따라 달라지는 힘."
    caption:
      en: "The blue multi-step policy and the red No-Force policy both complete the examples. In Planar Erasing the red curve repeatedly leaves the green force band. The dashed line is the expert."
      ko: "파란색 Multi-Step MoE와 빨간색 No-Force가 모두 성공한 예다. Planar Erasing에서 빨간 곡선이 녹색 힘 범위를 여러 차례 벗어난다. 점선은 expert의 동작이다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.28978v1#page=7
---

## At a Glance

- **Problem.** A robot lifting a box may need only its current load to tell how heavy it is. A robot wiping a curved surface has to tell whether pressure is building or easing. How much of the recent past should either policy see?
- **Contribution.** ForceLab tests eight tasks on a simulated Franka Panda. Each task has a success criterion and a second score for what happened during contact.
- **Novelty.** The authors first give four fusion designs the same wrist readings. They then keep the best design fixed and change how many readings it receives.
- **Evidence.** With Diffusion Policy, adding earlier samples raised success on curved wiping from 12% to 42% and lowered it on weight sorting from 69% to 49%. Each result covers 100 episodes.
- **Limitation.** Only Diffusion Policy has a current-sample control. The GR00T N1.7 experiment adds the entire force branch at once. All rollouts are simulated.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Tasks and Protocol

### How can a robot choose correctly 98.31% of the time and succeed only 49% of the time?

In Weight Sorting, a gripper picks up an object and moves it to one of the colored regions on a table. Two objects can look identical and have different masses. Looking at the object tells the robot where to grasp it. Lifting it supplies the evidence for where to take it. Follow the example in panel (d) below. The force magnitude starts near zero, rises shortly after four seconds and stays near 2 N through much of the move. Those values are a reading of this one plot. The paper gives no force threshold for assigning a mass class. [Fig. 2](https://arxiv.org/pdf/2612.28978v1#page=3) · [§III-C](https://arxiv.org/pdf/2612.28978v1#page=4)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

The simulation runs in ManiSkill. At each 20 Hz control step a fixed external camera supplies a 224 × 224 RGB image. Its viewpoint depends on the task. Seven arm joints and two gripper finger joints each supply position and velocity, for an 18-value state. The No-Force policy sees a recent sequence of these images and states. It can still see motion as the arm lifts the object. [§III-B and Eqs. 1–3](https://arxiv.org/pdf/2612.28978v1#page=4)

The force branch adds a simulated **wrist wrench**. Three force components and three torques describe the net load in the tool center point (TCP) frame. The curve in panel (d) reduces the three force components to one magnitude for display. The policy gets all six channels. Single-Step receives the current row. Multi-Step receives an H × 6 array of consecutive rows ending at the same instant. The paper specifies H greater than one for that condition but leaves the exact value and the image and state history length unspecified.

In the **mixture of experts (MoE)** variant of Diffusion Policy (DP), a Transformer combines tokens for images, joint state and wrench through self-attention. Several networks, the experts, each transform this joint representation. A router computes weights from the input, with the weights summing to one. Their weighted sum of expert outputs conditions the diffusion decoder. A load during pickup and that same load during transport can therefore influence movement differently. The paper does not assign each expert a phase or show which one handled this lift. [Eqs. 15–16](https://arxiv.org/pdf/2612.28978v1#page=5) · [Router and decoder](https://arxiv.org/pdf/2612.28978v1#page=6)

The action has seven values between −1 and 1. Three specify a change in TCP position, three a change in orientation and one the gripper position command. The controller moves the simulated arm. At the next control step the newest wrench enters the window and the oldest drops out. The action interface leaves the choice of destination implicit in the motion. The 20 Hz control rate implies a 50 ms interval. The paper leaves open how many commands run between calls to the decoder. [Eqs. 2–3](https://arxiv.org/pdf/2612.28978v1#page=4)

Now the evaluator watches **the object**. It records the first target zone the object enters and checks whether that zone matches the mass. If the object enters the wrong zone first, a later correction still gets zero for this diagnostic. An attempt that reaches no zone drops out of the zone accuracy calculation but stays in the denominator for task success. [Eq. 7](https://arxiv.org/pdf/2612.28978v1#page=5)

For a small example, imagine ten attempts. Six objects reach a zone, all six enter the right one first, and five attempts meet the full task criterion. That gives 6/6 for zone selection and 5/10 for success. The authors report **98.31%** zone accuracy and **49 successes in 100 attempts** with Multi-Step DP. They give neither the number of zone entries used in that fraction nor a breakdown of failed attempts by stage. Subtracting the two percentages cannot tell us how often a correct choice went wrong during placement. [Tables III](https://arxiv.org/pdf/2612.28978v1#page=6) [and IV](https://arxiv.org/pdf/2612.28978v1#page=7)

### What the other tasks count

A second example shows why even two scores with the same episode count can diverge. In Cylindrical Peg Insertion, the gripper already holds the peg. It must pass three misaligned rings in sequence and then stay steady. The evaluator credits each ring fully traversed while the peg is held, before the first instant the wrist force exceeds 20 N. If the force crosses that limit after two rings, the score stays at two thirds even if the peg moves farther. This is a cutoff for counting progress. The paper leaves the episode termination rule unspecified. [§III-C](https://arxiv.org/pdf/2612.28978v1#page=4) · [Eq. 8](https://arxiv.org/pdf/2612.28978v1#page=5)

The table gives all eight DP diagnostics. Each row compares No-Force with Multi-Step MoE in the same simulation, with 100 attempts per condition. Zone selection uses only qualifying attempts. The success rates appear separately below. [Eqs. 4–6](https://arxiv.org/pdf/2612.28978v1#page=4) · [Eqs. 7–11](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table IV](https://arxiv.org/pdf/2612.28978v1#page=7)

| ForceLab task | What earns credit | No-Force → Multi-Step |
| --- | --- | ---: |
| Can Uprighting | Lift free of a hidden guide without damage during lifting | 48 → 80% |
| Occluded Grasping | Hold the hidden cube with its center at least 16 cm above the table | 50 → 92% |
| Stamping | Maintain valid pressure through pressing and the subsequent hold | 84.83 → 90.40% |
| Weight Sorting | Enter the right zone first, conditional on reaching a zone | 64.44 → 98.31% |
| Cylindrical Peg Insertion | Fraction of the three rings passed within the force limit | 49.67 → 90.33% |
| USB Insertion | Greatest positive plug depth along the socket axis, averaged over attempts | 4.91 → 6.37 mm |
| Planar Erasing | Episodes with surface damage, lower is better | 66 → 25% |
| Curved-Surface Erasing | Largest fraction removed across five stains before first damage | 74.79 → 87.99% |

Consider Stamping. A valid step requires stable contact with the right geometry and 8–12 N of normal force. The score takes the longest uninterrupted run of valid pressing steps and divides it by 12. It does the same for the hold after the imprint, with a target of eight steps. Each term stops at one and they count equally. A full press followed by only four valid hold steps would earn 75% completion for that attempt. That partial credit helps explain how Multi-Step DP can reach 90.40% mean completion yet succeed only 53 times in 100. [Eq. 6](https://arxiv.org/pdf/2612.28978v1#page=4) · [Validity criteria](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table III](https://arxiv.org/pdf/2612.28978v1#page=6)

## What the Benchmark Reveals

### Pick the fusion design with history held fixed

Each task supplies 1,000 training demonstrations. Within a task and backbone the authors match demonstrations, camera and joint inputs, action space, training budget and simulator settings. They train DP from scratch and fine-tune GR00T N1.7 from pretrained weights. Each policy runs 20 episodes per seed over five seeds with randomized initial poses. All results below come from closed-loop simulation. [§V-A](https://arxiv.org/pdf/2612.28978v1#page=6)

The first comparison uses DP on one task from each contact category. Can Uprighting tests stable holding, Stamping tests pressure regulation, the peg tests constrained assembly and Planar Erasing tests sliding contact. The four variants that use force all get the same history. [§IV-B](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table II](https://arxiv.org/pdf/2612.28978v1#page=6)

| DP variant | What happens to the wrist signal | Mean success on four tasks | Planar success / damage |
| --- | --- | ---: | ---: |
| No-Force | Omit the branch | 19.75% | 6% / 66% |
| MLP Encoding | Flatten the window, project it and append it to vision and state features | 36.75% | **41%** / 34% |
| Temporal Encoding | Give each reading a position, run a Transformer and pool over time | 40.75% | 35% / 31% |
| Contact Gating | Blend the force feature with a learned no-contact vector | 37.25% | 26% / 34% |
| MoE Fusion | Let all three modalities interact before routing to experts | **51.75%** | 30% / **25%** |

The gate gets supervision from rules based on expert controller stages or simulator signals such as grasp state and contact force. At execution a predicted contact probability sets the blend. As it approaches zero, the learned no-contact vector takes over. The MoE router instead weights several transformations of the joint input. The comparison changes both how signals meet and how the result is routed, so the table cannot isolate the gain from routing alone. [§III-A](https://arxiv.org/pdf/2612.28978v1#page=3) · [Eqs. 14–16](https://arxiv.org/pdf/2612.28978v1#page=5)

Choosing by the four-task mean favors MoE. Choosing by completed planar wipes favors the MLP by 11 successes per 100 attempts, at a cost of nine more episodes with damage. The damage rule accumulates the portion of normal force above 11 N over time. Damage occurs if that impulse exceeds 0.45 N·s or if force stays above 22 N for at least 0.02 s. For example, holding 12 N for half a second contributes 0.50 N·s, enough to trip the first rule without a sharp impact. [Eq. 10](https://arxiv.org/pdf/2612.28978v1#page=5)

### Which comparison measures the value of earlier readings?

The authors keep MoE fixed and expand to eight tasks, including the four used to select it. Each task score is a success percentage over 100 attempts with the same simulated Panda. The last column compares the two DP policies that both receive a wrist wrench. [Table III](https://arxiv.org/pdf/2612.28978v1#page=6)

| Task | DP No-Force | DP Single-Step | DP Multi-Step | Change with history |
| --- | ---: | ---: | ---: | ---: |
| Can Uprighting | 18 | 23 | 44 | +21 pp |
| Stamping | 37 | 40 | 53 | +13 pp |
| Cylindrical Peg Insertion | 18 | 69 | 80 | +11 pp |
| Planar Erasing | 6 | 25 | 30 | +5 pp |
| USB Insertion | 38 | 45 | 59 | +14 pp |
| Occluded Grasping | 48 | 44 | 62 | +18 pp |
| Curved-Surface Erasing | 30 | 12 | 42 | +30 pp |
| Weight Sorting | 29 | 69 | 49 | −20 pp |
| **Eight-task mean** | **28.00** | **40.88** | **52.38** | **+11.50 pp** |

Only the comparison between Single-Step and Multi-Step DP holds the fusion design fixed while giving both policies the current wrist reading. The seven positive differences add up to 112 extra successes. Subtract 20 lost on Weight Sorting and the net gain is 92 across 800 attempts per policy, or **11.50 percentage points** by my calculation. Starting at No-Force instead gives **24.38 points**, which includes adding the wrist signal and the fusion module.

On the curved surface, local slope and hidden pad compliance change how much pressure a movement produces. The authors suggest that successive readings help distinguish drift from a transient fluctuation. In sorting, a steady load can already reveal mass. They suggest that motion during the lift or lag in the history may disrupt transport or placement. Table IV gives zone accuracy only for No-Force and Multi-Step. With no Single-Step zone score or measured delay, the paper cannot locate the 20 lost successes. [§V-C and Table IV](https://arxiv.org/pdf/2612.28978v1#page=7)

[CoFD’s comparison of separate and joint force and motion encoders](/paper/p/2612.21396/) asks a related question. It fixes the same 21 contact channels and changes where force meets displacement. Its wiping metric is time inside a force band, so its percentages describe a different outcome from ForceLab’s completed wipes. [CoFD, §V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

### What carries over to GR00T N1.7?

In the same eight simulated tasks, fine-tuned GR00T N1.7 rose from 15.63% to 39.13% mean success when given Multi-Step MoE. The **23.50-point** gain compares against No-Force. GR00T has no Single-Step row. Peg insertion rose from 14 to 80 successes per 100 trials, matching the final DP score. USB insertion rose from one to five, far short of DP’s 59. Even within constrained assembly, the peg result gives little guidance on what to expect at the recessed USB socket. [Table III](https://arxiv.org/pdf/2612.28978v1#page=6) · [§V-D](https://arxiv.org/pdf/2612.28978v1#page=7)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="en" %}

Figure 3 shows successful DP runs. In Planar Erasing the red curve repeatedly moves outside the target band while the blue curve stays closer to the expert. The selection of successes makes this a useful illustration of different paths to completion. The damage frequencies come from all attempts in Table IV. [§V-F](https://arxiv.org/pdf/2612.28978v1#page=8)

**Reproducibility.** The [v1 abstract](https://arxiv.org/abs/2612.28978v1) lists the benchmark and code as public. The linked GitHub repository and its public API both returned HTTP 404 on December 18, 2026. I could not check the implementation or the exact history length.

## Further Analysis

For a policy that sorts objects by weight, I would keep ForceLab’s first-entry check and report how many objects reached any zone alongside it. That would separate trouble getting there from trouble choosing a destination. [Eq. 7](https://arxiv.org/pdf/2612.28978v1#page=5)

**Limitation (authors).** Sensor noise, communication latency and transfer to a physical robot remain open questions. [§VI](https://arxiv.org/pdf/2612.28978v1#page=8)

**Proposed check.** Compare the two DP windows on identical starting poses and log the first zone, the time of entry and the final placement for every attempt to find where the 20-point gap opens.

### Related Papers

- [How ForceVLA routes wrist force and torque to experts](/paper/p/2505.22159/)
- [How WrenchVLA derives force commands from motion demonstrations](/paper/p/2612.12116/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체가 얼마나 무거운지는 들어 올린 순간의 하중으로도 알 수 있다. 반면 곡면을 닦을 때는 지금 힘이 커지는 중인지 줄어드는 중인지가 중요하다. 각 상황에서 policy에 과거 관측을 얼마나 줘야 할까?
- **기여.** ForceLab은 시뮬레이션 속 Franka Panda로 8개 task를 수행한다. 각 task에서 최종 성공 여부와 접촉 도중에 무슨 일이 있었는지를 따로 채점한다.
- **Novelty.** 먼저 네 가지 fusion 구조에 같은 손목 힘·토크 이력을 준다. 그중 평균 성공률이 가장 높은 구조를 고정한 뒤 한 번에 읽는 시점 수를 바꾼다.
- **검증.** Diffusion Policy에 이전 시점까지 보여 주자 곡면 지우기의 success rate는 12%에서 42%로 올랐고 무게 분류에서는 69%에서 49%로 떨어졌다. 조건마다 100회씩 실행했다.
- **한계.** 현재값만 준 대조군은 Diffusion Policy에만 있다. GR00T N1.7에는 힘 입력과 이를 처리하는 모듈을 한꺼번에 추가했다. 모든 rollout은 시뮬레이션에서 수행했다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## Task와 평가 방법

### 목표 구역을 98.31% 맞히고도 성공률이 49%인 이유

Weight Sorting에서 로봇은 물체를 집어 테이블에 색으로 표시한 구역 중 한 곳으로 옮긴다. 겉모습이 같은 물체도 질량은 다를 수 있다. 어디를 잡을지는 눈으로 보고, 어디로 옮길지는 들어 올려 하중을 느낀 뒤 정할 수 있다. 아래 그림 (d)를 보면 처음에는 0에 가까웠던 힘의 크기가 4초를 조금 지나며 커진다. 물체를 옮기는 동안에는 약 2 N에 머문다. 이 수치는 필자가 한 사례의 그래프에서 읽은 값이다. 논문에는 무게 등급을 나누는 힘의 기준값이 나오지 않는다. [Fig. 2](https://arxiv.org/pdf/2612.28978v1#page=3) · [§III-C](https://arxiv.org/pdf/2612.28978v1#page=4)

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

시뮬레이션에는 ManiSkill을 쓴다. 20 Hz로 제어하며 각 step에서 고정된 외부 카메라의 224 × 224 RGB 영상 한 장을 받는다. 카메라 위치는 task마다 다르다. 팔의 일곱 관절과 그리퍼의 손가락 관절 두 개에서 위치와 속도를 각각 읽어 18차원 state를 만든다. No-Force도 최근 여러 시점의 영상과 관절 상태를 받으므로 물체를 드는 동안 팔이 어떻게 움직였는지는 관측할 수 있다. [§III-B와 식 1–3](https://arxiv.org/pdf/2612.28978v1#page=4)

힘을 쓸 때 추가하는 **wrist wrench**는 시뮬레이션에서 얻은 손목의 합력 3축과 토크 3축을 tool center point(TCP) 좌표계로 표현한 값이다. (d)의 그래프는 힘 3축을 크기 하나로 줄여 보여 주지만 policy는 여섯 채널을 모두 받는다. Single-Step은 현재 시점의 한 행을 읽는다. Multi-Step은 지금을 마지막 행으로 하는 연속 H개 시점의 H × 6 배열을 읽는다. 논문은 이 조건에서 H가 1보다 크다고만 밝힌다. 실제 H값과 영상·관절 이력의 길이는 명시하지 않았다.

Diffusion Policy(DP)에 **mixture of experts(MoE)**를 붙인 경우부터 따라가 보자. 먼저 Transformer가 영상·관절·wrench token 사이의 관계를 self-attention으로 계산한다. 이렇게 얻은 표현을 여러 신경망이 각자 변환한다. 이 신경망 하나하나가 expert다. Router는 입력을 보고 합이 1이 되도록 각 expert의 가중치를 정한다. 각 출력에 이 가중치를 곱해 더한 값이 diffusion decoder의 조건으로 들어간다. 같은 하중이라도 막 들어 올리는 중인지 옆으로 옮기는 중인지에 따라 다음 동작에 다르게 반영할 수 있다. 논문에서 각 expert에 특정 단계를 배정하거나 이 예에서 어떤 expert가 주로 쓰였는지 보여 주지는 않는다. [식 15–16](https://arxiv.org/pdf/2612.28978v1#page=5) · [Router와 decoder](https://arxiv.org/pdf/2612.28978v1#page=6)

Action은 −1에서 1 사이의 값 일곱 개다. TCP 위치 변화량 세 개, 회전 변화량 세 개, 그리퍼 위치 명령 한 개를 controller에 보내 시뮬레이션의 팔을 움직인다. 다음 제어 시점에는 최신 wrench가 들어오고 가장 오래된 행이 빠진다. 어느 구역을 선택했는지는 이 동작이 물체를 어디로 옮기는지를 봐야 알 수 있다. 제어 간격은 50 ms다. Decoder를 다시 부르기 전까지 명령을 몇 개 실행하는지는 논문에 나오지 않는다. [식 2–3](https://arxiv.org/pdf/2612.28978v1#page=4)

이제 평가기가 **물체**를 추적한다. 물체가 처음 들어간 구역이 질량에 맞는 곳인지 검사한다. 틀린 곳에 들어갔다가 나중에 바로잡아도 이 지표에서는 0점이다. 물체가 어느 목표 구역에도 들어가지 못한 시행은 구역 선택 정확도를 구할 때 분모에서 빠지지만 전체 성공률을 구할 때는 분모에 남는다. [식 7](https://arxiv.org/pdf/2612.28978v1#page=5)

가령 열 번 시도해서 여섯 번만 목표 구역에 도달했다고 하자. 여섯 번 모두 첫 진입 구역을 맞혔고 다섯 번이 최종 성공 조건을 충족했다면 구역 선택은 6/6, 전체 성공은 5/10이다. 논문이 실제로 보고한 Multi-Step DP의 구역 선택 정확도는 **98.31%**, 전체 성공은 **100회 중 49회**다. 저자들은 구역에 진입한 시행의 수나 실패한 단계를 따로 집계해 보여 주지 않는다. 두 백분율을 빼서 올바른 구역에 갔다가 물체를 놓을 때 실패한 비율을 계산할 수는 없다. [Table III](https://arxiv.org/pdf/2612.28978v1#page=6) · [Table IV](https://arxiv.org/pdf/2612.28978v1#page=7)

### 나머지 task에서는 무엇을 세는가

시행 수가 같아도 두 점수가 벌어질 수 있다. Cylindrical Peg Insertion에서는 처음부터 peg를 잡고 시작한다. 중심이 서로 어긋난 내부 링 세 개를 차례로 통과시킨 뒤 자세를 안정적으로 유지해야 한다. 평가기는 그리퍼가 peg를 쥔 상태에서 손목에 걸리는 힘의 크기가 처음 20 N을 넘기 전까지 완전히 통과한 링을 센다. 두 개를 통과하고 한도를 넘었다면 나중에 더 밀어 넣어도 진척도는 3분의 2에 머문다. 여기서 20 N은 진척도 집계를 멈추는 기준이다. 그 순간 episode도 끝내는지는 논문에 명시하지 않았다. [§III-C](https://arxiv.org/pdf/2612.28978v1#page=4) · [식 8](https://arxiv.org/pdf/2612.28978v1#page=5)

아래는 DP로 측정한 접촉 과정 지표 여덟 개다. 각 행은 동일한 시뮬레이션에서 No-Force와 Multi-Step MoE를 각각 100회씩 실행한 결과다. 구역 선택 정확도는 앞서 본 것처럼 조건을 충족한 시행만 집계한다. 최종 성공률은 다음 절에서 따로 비교한다. [식 4–6](https://arxiv.org/pdf/2612.28978v1#page=4) · [식 7–11](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table IV](https://arxiv.org/pdf/2612.28978v1#page=7)

| ForceLab task | 평가 기준 | No-Force → Multi-Step |
| --- | --- | ---: |
| Can Uprighting | 캔을 들어 올리는 동안 손상 없이 숨은 가이드에서 벗어난 비율 | 48 → 80% |
| Occluded Grasping | 벽 뒤의 큐브를 잡은 채 중심을 테이블 위 16 cm 이상으로 들어 올린 비율 | 50 → 92% |
| Stamping | 도장을 누른 뒤 압력을 유지하기까지 각 단계를 충족한 정도 | 84.83 → 90.40% |
| Weight Sorting | 목표 구역에 도달한 경우 중 처음 들어간 곳이 맞은 비율 | 64.44 → 98.31% |
| Cylindrical Peg Insertion | 허용 힘 이내에서 통과한 링의 비율 | 49.67 → 90.33% |
| USB Insertion | 매 시행에서 소켓 축을 따라 들어간 최대 깊이의 평균 | 4.91 → 6.37 mm |
| Planar Erasing | 표면에 손상을 낸 시행 비율로 낮을수록 좋음 | 66 → 25% |
| Curved-Surface Erasing | 첫 손상 전에 다섯 얼룩을 지운 비율의 최댓값 | 74.79 → 87.99% |

Stamping을 예로 들어 보자. 접촉 위치와 자세가 적절하고 안정적인 상태에서 수직으로 8–12 N을 가해야 유효한 step으로 센다. 도장을 누를 때는 유효한 step이 끊기지 않고 가장 길게 이어진 횟수를 12로 나눈다. 자국이 생긴 뒤 압력을 유지할 때는 같은 방식으로 구한 횟수를 8로 나눈다. 각각 1점까지만 인정한 뒤 두 값의 평균을 낸다. 누르기를 다 마치고 유효한 상태로 4 step만 유지했다면 이 시행의 완성도는 75%다. 이런 부분 점수가 있어서 Multi-Step DP가 100회 중 53회만 성공해도 평균 완성도는 90.40%까지 올라갈 수 있다. [식 6](https://arxiv.org/pdf/2612.28978v1#page=4) · [유효한 접촉 기준](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table III](https://arxiv.org/pdf/2612.28978v1#page=6)

## ForceLab의 비교에서 드러난 차이

### 힘 이력을 똑같이 주고 fusion 구조를 고르면

Task당 demonstration 1,000개로 학습한다. 같은 task와 backbone 안에서 시연, 영상과 관절 입력, action space, 학습 예산과 시뮬레이터 설정을 맞췄다. DP는 처음부터 학습했고 GR00T N1.7은 pretrained weights에서 fine-tuning했다. 각 policy에 대해 초기 자세를 무작위로 바꾸며 seed 5개에 각각 20회씩 실행했다. 아래 결과는 모두 시뮬레이션의 closed-loop 평가에서 얻었다. [§V-A](https://arxiv.org/pdf/2612.28978v1#page=6)

첫 비교는 접촉 유형마다 하나씩 고른 네 task에서 DP로 진행했다. Can Uprighting은 안정적으로 잡고 있기, Stamping은 압력 조절, 원통형 peg 삽입은 제약이 있는 조립, Planar Erasing은 접촉을 유지하며 미끄러지는 동작을 시험한다. 힘을 쓰는 네 가지 구조에 같은 이력을 줬다. [§IV-B](https://arxiv.org/pdf/2612.28978v1#page=5) · [Table II](https://arxiv.org/pdf/2612.28978v1#page=6)

| DP 조건 | 손목 신호 처리 | 4개 task 평균 성공률 | 평면 지우기 성공 / 손상 |
| --- | --- | ---: | ---: |
| No-Force | 힘 입력 경로 생략 | 19.75% | 6% / 66% |
| MLP Encoding | 이력을 한 줄로 펴서 변환한 뒤 영상·관절 feature에 이어 붙임 | 36.75% | **41%** / 34% |
| Temporal Encoding | 시점별 위치 정보를 더하고 Transformer를 거쳐 시간축으로 pooling | 40.75% | 35% / 31% |
| Contact Gating | 힘 feature와 무접촉 상태를 나타내는 학습 벡터를 섞음 | 37.25% | 26% / 34% |
| MoE Fusion | 세 모달리티가 서로의 정보를 반영한 뒤 expert마다 가중치를 배정 | **51.75%** | 30% / **25%** |

Gate를 학습할 때는 expert controller가 어느 단계에 있는지, 시뮬레이터가 파지 상태나 접촉력을 어떻게 기록했는지에 따라 규칙으로 정답을 만든다. 실행할 때는 모델이 예측한 접촉 확률을 쓴다. 이 값이 0에 가까울수록 무접촉 벡터의 비중이 커진다. MoE의 router는 세 입력을 함께 본 표현을 여러 방식으로 변환한 결과에 가중치를 준다. 두 구조 사이에는 입력을 합치는 방식과 routing이 모두 달라져서 routing 하나의 기여를 이 표에서 떼어 내기는 어렵다. [§III-A](https://arxiv.org/pdf/2612.28978v1#page=3) · [식 14–16](https://arxiv.org/pdf/2612.28978v1#page=5)

네 task 평균으로 고르면 MoE가 앞선다. 평면을 끝까지 지운 횟수로 고르면 MLP가 100회 중 11회 더 성공한다. 다만 표면을 손상시킨 시행도 9회 더 많았다. 평가기는 표면에 수직으로 가한 힘 중 11 N을 초과한 부분만 시간에 따라 누적한다. 이 값이 0.45 N·s를 넘거나 힘이 22 N을 초과한 상태가 0.02초 이상 이어지면 손상으로 판정한다. 예를 들어 12 N으로 0.5초 동안 누르면 0.50 N·s가 쌓여 큰 충격 없이도 첫 조건에 걸린다. [식 10](https://arxiv.org/pdf/2612.28978v1#page=5)

### 이전 시점을 더 본 효과는 어느 비교에서 읽을 수 있을까

저자들은 MoE를 고정한 뒤 구조를 고를 때 쓴 네 task를 포함해 여덟 개로 범위를 넓혔다. 아래 숫자는 시뮬레이션 속 같은 Panda로 조건별 100회씩 실행한 성공률(%)이다. 마지막 열에서는 손목 wrench를 받는 두 DP의 차이를 계산했다. [Table III](https://arxiv.org/pdf/2612.28978v1#page=6)

| Task | DP No-Force | DP Single-Step | DP Multi-Step | 이력 추가 효과 |
| --- | ---: | ---: | ---: | ---: |
| Can Uprighting | 18 | 23 | 44 | +21%p |
| Stamping | 37 | 40 | 53 | +13%p |
| Cylindrical Peg Insertion | 18 | 69 | 80 | +11%p |
| Planar Erasing | 6 | 25 | 30 | +5%p |
| USB Insertion | 38 | 45 | 59 | +14%p |
| Occluded Grasping | 48 | 44 | 62 | +18%p |
| Curved-Surface Erasing | 30 | 12 | 42 | +30%p |
| Weight Sorting | 29 | 69 | 49 | −20%p |
| **8개 평균** | **28.00** | **40.88** | **52.38** | **+11.50%p** |

두 policy에 모두 현재 손목 관측을 주고 fusion 구조까지 고정한 비교는 DP의 Single-Step과 Multi-Step 사이에만 있다. 성공률이 오른 일곱 task에서 성공 횟수가 총 112회 늘었다. 여기서 무게 분류에서 줄어든 20회를 빼면 policy마다 800회씩 실행해 92회 더 성공한 셈이다. 필자가 계산한 차이는 **11.50%p**다. 출발점을 No-Force로 바꾸면 손목 신호와 fusion 모듈을 추가한 효과까지 합쳐 **24.38%p**가 된다.

곡면에서는 그 지점의 경사와 겉으로 보이지 않는 패드의 유연성에 따라 같은 움직임이 만들어 내는 압력이 달라진다. 저자들은 여러 시점의 관측으로 힘이 계속 한쪽으로 변하는지 잠깐 출렁인 것인지 구분하기 쉬워진다고 설명한다. 반면 무게는 하중이 안정됐을 때 한 번만 읽어도 가늠할 수 있다. 저자들은 물체를 들 때의 관성이나 이력에 따른 지연 때문에 옮기거나 내려놓는 동작이 흐트러졌을 가능성을 제시한다. Table IV의 구역 선택 정확도는 No-Force와 Multi-Step에만 있다. Single-Step의 구역 선택 정확도와 실제 지연 측정값이 없어 성공이 20회 줄어든 지점을 특정할 수 없다. [§V-C와 Table IV](https://arxiv.org/pdf/2612.28978v1#page=7)

[CoFD가 힘과 움직임을 따로 인코딩하거나 처음부터 함께 처리한 비교](/paper/p/2612.21396/)는 그다음에 물어볼 만한 질문을 다룬다. 접촉 정보 21개 채널을 똑같이 주고 힘과 변위를 어느 층에서 합칠지 바꾼다. CoFD는 닦는 동안 힘이 목표 범위에 머문 시간의 비율을 잰다. ForceLab에서 닦기를 끝낸 시행의 비율과 직접 비교하기는 어렵다. [CoFD §V-B](https://arxiv.org/pdf/2612.21396v1#page=5)

### GR00T N1.7에서도 같은 효과가 나타날까

같은 시뮬레이션 task 8개에서 GR00T N1.7을 fine-tuning한 결과, Multi-Step MoE를 붙이자 평균 성공률이 15.63%에서 39.13%로 올랐다. **23.50%p**의 차이는 No-Force와 비교한 값이다. GR00T에는 Single-Step 조건이 없다. 원통형 peg 삽입은 100회 중 14회에서 80회로 올라 최종 성적이 DP와 같았다. USB 삽입은 1회에서 5회로 늘어 DP의 59회와 차이가 컸다. 같은 조립 유형이라도 peg 실험을 보고 움푹 들어간 USB 소켓에 플러그를 얼마나 잘 꽂을지 예상하기는 어렵다. [Table III](https://arxiv.org/pdf/2612.28978v1#page=6) · [§V-D](https://arxiv.org/pdf/2612.28978v1#page=7)

{% assign traces = page.figures[2] %}
{% include paper-figure.html figure=traces lang="ko" %}

Fig. 3은 DP가 성공한 시행을 골라 그렸다. 평면 지우기에서 빨간 곡선은 목표 범위를 여러 차례 벗어나고 파란 곡선은 expert의 동작에 더 가깝다. 같은 성공에 이르는 과정이 달랐다는 점이 보인다. 손상이 얼마나 자주 발생했는지는 전체 시행을 집계한 Table IV에서 확인할 수 있다. [§V-F](https://arxiv.org/pdf/2612.28978v1#page=8)

**재현 정보.** 저자들은 [v1 초록](https://arxiv.org/abs/2612.28978v1)에 benchmark와 코드를 공개했다고 적었다. 초록에 안내된 GitHub 저장소와 공개 API는 2026년 12월 18일 확인 당시 모두 HTTP 404를 반환했다. 구현과 정확한 이력 길이는 확인하지 못했다.

## 추가 분석

하중으로 물체를 분류하는 policy를 평가할 때는 ForceLab의 첫 구역 진입 검사를 그대로 두고 어느 구역이든 도달한 물체 수를 함께 보고하고 싶다. 그래야 목적지까지 물체를 옮기는 데 어려움이 있었는지, 목적지를 고르는 데 어려움이 있었는지 구분할 수 있다. [식 7](https://arxiv.org/pdf/2612.28978v1#page=5)

**한계(저자).** 센서 잡음과 통신 지연의 영향, 실물 로봇으로의 전이는 후속 과제다. [§VI](https://arxiv.org/pdf/2612.28978v1#page=8)

**확인 제안.** 두 DP의 초기 자세를 맞추고 매 시행의 첫 진입 구역과 진입 시점, 최종 배치 상태를 기록해 20%p의 격차가 어디서 벌어지는지 확인해 보자.

### 관련 논문

- [ForceVLA가 손목 힘과 토크를 전문가 모듈에 전달하는 방식](/paper/p/2505.22159/)
- [WrenchVLA가 움직임 시연에서 힘 명령을 얻는 방법](/paper/p/2612.12116/)
