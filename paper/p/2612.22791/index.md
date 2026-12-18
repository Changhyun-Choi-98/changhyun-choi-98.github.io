---
layout: paper-brief
nav_exclude: true
section: paper
title: "Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents"
description: "Bayesian-RUA delayed wrist inspections until failure. See why Fast-RUA-9B recovered clean success on LIBERO-PRO but still lost ground under moderate noise."
paper_id: arxiv:2612.22791
permalink: /paper/p/2612.22791/
comment_id: paper-2612.22791
date: 2026-12-18
published_on: 2026-12-14
language: en
comments: true
authors: ["Xiaojun Wu", "Cehao Yang", "Chengjin Xu", "Jia Li", "Jian Guo"]
affiliations: ["IDEA Research", "The Hong Kong University of Science and Technology (Guangzhou)", "DataArcTech Ltd."]
venue: "arXiv preprint"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.22791v1
aliases: ["Bayesian-RUA", "Bayesian Advantage-Weighted Regression", "B-AWR"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.22791v1
  - label: Code, training data and results
    url: https://github.com/DataArcTech/Bayesian-RUA
summary: "Bayesian-RUA estimates depth bias before the first move and can delay a wrist inspection until a grasp or detection fails. On clean LIBERO-PRO trials, that change cut Fast-RUA-9B’s inspections tenfold and brought success back from 60.4% to 68.8%."
summary_ko: "Bayesian-RUA는 첫 동작 전에 depth bias를 추정하고, 파지나 검출에 실패했을 때 손목 카메라를 움직여 다시 볼지 결정한다. LIBERO-PRO의 Clean 조건에서 Fast-RUA-9B의 추가 관측이 10분의 1로 줄고 success rate는 60.4%에서 기존 68.8%로 회복됐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.control-theory, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.3d-perception, topic.failure-detection, contribution.method, artifact.controller, artifact.training-recipe, system.rua, family.vlm, agent.tool-use, agent.code-generation, goal.robustness]
featured_tags: [system.rua, robust.calibration-drift, agent.failure-recovery, bench.libero-pro, trainstage.post-training]
conditions:
  - label: "Fast-RUA 4B-SFT, 9B-SFT and 27B-RL · point estimates in Clean, Noisy and Hard-Drift"
    source: "§4.1, Table 1 and Appendix B.2"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.libero-pro, action.policy-code, action.gripper-command, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, statistics.multiple-seeds, probe.matched-baseline, metric.success-rate, metric.latency, scenario.tabletop]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.planner-input]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.planner-input]
  - label: "Fast-RUA Phase 1 · 4B v3 and 9B/27B-RL v3.1 · two-view calibration and grasp recovery"
    source: "Fig. 2, Algorithm 1, §§3.2–3.4, 4.1–4.3, Tables 1 and 4, Fig. 7"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, trainstage.training-free, role.state-estimator, role.controller, agent.failure-recovery, agent.replanning, agent.self-verification, inference.test-time-search, action.policy-code, action.gripper-command, evalenv.simulation, sim.mujoco, bench.libero-pro, cameraview.multi-view, protocol.closed-loop-rollout, execution.closed-loop, execution.event-triggered-control, task.grasping, task.pick-and-place, scenario.tabletop, object.occlusion, robust.sensor-noise, robust.calibration-drift, robust.sensor-failure, probe.input-perturbation, statistics.paired-trials, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, metric.success-rate, metric.latency, metric.intervention-rate]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.proprioception, origin.simulated, use.controller-feedback]
  - label: "Fast-RUA-9B · speculative v3 versus failure-gated v3.1 · 120 paired task and seed settings"
    source: "§4.3 and Fig. 4b"
    tags: [methodrole.ablation, probe.controlled-ablation, ablation.frozen-policy, evalenv.simulation, sim.mujoco, bench.libero-pro, statistics.paired-trials, statistics.multiple-seeds, execution.closed-loop, protocol.closed-loop-rollout, robust.sensor-noise, robust.calibration-drift, metric.intervention-rate, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.verifier-input]
  - label: "Fast-RUA Phase 2 · 9B teacher for 4B and 9B · 27B-RL trained from its own Phase 1 runs"
    source: "§§3.5 and 4.1, Eq. 6, Fig. 6 and Table 5"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.input-extension, adapt.lora, trainstage.post-training, learning.offline-rl, objective.next-token-prediction, traincoverage.multi-task-training, datasource.simulation-data, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.success-label, release.open-data, release.training-code, repro.hyperparameters, repro.seeds]
  - label: "Fast-RUA-4B Phase 2 · 9B to 4B distillation, including two-object LIBERO-10"
    source: "§4.2, Tables 1 and 5, Fig. 9"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, transfer.distillation, evalenv.simulation, sim.mujoco, bench.libero-pro, scenario.long-horizon, scenario.multi-stage, protocol.closed-loop-rollout, execution.closed-loop, statistics.paired-trials, statistics.multiple-seeds, statistics.significance-test, robust.calibration-drift, robust.sensor-noise, metric.success-rate, metric.intervention-rate]
  - label: "Fast-RUA Phase 2 · 9B and 27B-RL against their respective baselines"
    source: "Tables 1, 5 and 6, §§4.1–4.2"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.lora, adapt.input-extension, trainstage.post-training, evalenv.simulation, sim.mujoco, bench.libero-pro, protocol.closed-loop-rollout, execution.closed-loop, exposure.held-out, robust.calibration-drift, robust.sensor-noise, robust.sensor-failure, statistics.paired-trials, statistics.multiple-seeds, statistics.standard-deviation, statistics.significance-test, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
  - label: "RoboCasa 365 · zero-skill Fast-RUA-9B baseline on PandaOmron"
    source: "§4.3 and Table 2"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, bench.robocasa365, embodiment.mobile-manipulator, task.mobile-manipulation, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "RoboCasa 365 · Phase 1 with left and right views · eight kitchen tasks"
    source: "§§4.1 and 4.3, Table 2, Fig. 8 and Limitations"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.mujoco, bench.robocasa365, embodiment.mobile-manipulator, task.mobile-manipulation, task.pick-and-place, object.articulated-object, cameraview.multi-view, exposure.zero-shot, unseen.unseen-scene, robust.calibration-drift, protocol.closed-loop-rollout, statistics.paired-trials, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
      - [modality.rgb-d, origin.simulated, use.controller-feedback]
  - label: "PyRUA-Lean-Coder-v0.1-4B, RLinf-π0.5 and SAM3 · original Python cells"
    source: "§4.4, Table 3 and Appendix B.2"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, sim.mujoco, bench.libero-pro, action.policy-code, task.pick-and-place, protocol.closed-loop-rollout, statistics.paired-trials, metric.success-rate]
  - label: "PyRUA-Lean · Phase 1 with wrist fallback on detection failure · signed bias"
    source: "§4.4, Table 3, Appendix B.2 and Fig. 10"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, sim.mujoco, bench.libero-pro, agent.failure-recovery, action.policy-code, task.pick-and-place, execution.closed-loop, protocol.closed-loop-rollout, robust.calibration-drift, robust.sensor-noise, robust.sensor-failure, statistics.paired-trials, statistics.multiple-seeds, statistics.significance-test, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb-d, cameraview.external-camera, origin.simulated, use.controller-feedback]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
  - label: "PyRUA-Lean · frozen RLinf-π0.5 skill for RGB drawer manipulation"
    source: "§4.4 and Appendix B.2"
    tags: [methodrole.frozen-tool, modelname.pi0-5, family.vla, role.executor, adapt.frozen-backbone, evalenv.simulation, bench.libero-pro, object.articulated-object]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "Controller, paired evaluation and released statistics"
    source: "Author repository at 29b944e · bayesian_rua, eval and results/data"
    tags: [release.open-code, release.evaluation-code, repro.evaluation-script, repro.seeds, repro.hyperparameters]
figures:
  - image: /paper/p/2612.22791/images/figure-2-controller.png
    alt:
      en: "Two RGB-D views feed the depth estimator. Execution feedback reaches a five-mode filter and a choice of interventions. The lower panel shows optional LoRA training."
      ko: "두 RGB-D 시점에서 depth를 보정하고 실행 결과로 다섯 가지 가설을 갱신해 개입을 선택하는 과정과 아래쪽의 선택적 LoRA 학습."
    caption:
      en: "Follow the upper loop from two existing frames to the intervention selector. Only one branch moves the wrist for another view. The lower loop teaches a policy to use the estimates."
      ko: "위쪽에서 이미 확보한 두 frame이 개입 선택으로 이어지는 경로를 따라가 보자. 새 시점을 얻으려고 손목을 움직이는 분기는 하나다. 아래쪽은 추정 결과를 활용하도록 policy를 학습하는 과정이다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.22791v1#page=5
  - image: /paper/p/2612.22791/images/figure-7-plate.png
    alt:
      en: "The upper sequence ends with the plate still on the table. In the lower sequence the gripper changes rims, lifts the plate and places it on the stove."
      ko: "위에서는 접시가 식탁에 남고 아래에서는 gripper가 접근하는 가장자리를 바꿔 접시를 들어 올린 뒤 스토브에 놓는다."
    caption:
      en: "Read the lower row at turns 5 and 7. The change in approach happens after calibration, with zero active wrist inspections. The dropout label on this example differs from the aggregate protocol."
      ko: "아래쪽 5번째와 7번째 turn을 보면 depth 보정 후에 접근 방향을 바꿨다. 별도의 손목 관측은 0회다. 그림의 dropout 표기와 전체 실험의 설정은 다르다."
    locator: "Fig. 7 · PDF p. 22"
    source: https://arxiv.org/pdf/2612.22791v1#page=22
  - image: /paper/p/2612.22791/images/figure-4-probing.png
    alt:
      en: "Distributions of absolute bias error on the left and success rates for the 9B baseline, early probes and failure-gated probes on the right."
      ko: "왼쪽은 depth bias 추정의 절대 오차 분포이고 오른쪽은 9B baseline과 선제 관측, 실패 후 관측의 success rate 비교다."
    caption:
      en: "The dashed line on the left marks a 2 mm grid interval. Individual errors can exceed it. On the right, compare gray and red for probe timing, then red and blue for the effect against the original agent."
      ko: "왼쪽 점선은 2 mm의 grid 간격이다. 개별 오차는 이 선을 넘기도 한다. 오른쪽에서 회색과 빨간색은 관측 시점을, 빨간색과 파란색은 기존 agent 대비 효과를 비교한다."
    locator: "Fig. 4 · PDF p. 11"
    source: https://arxiv.org/pdf/2612.22791v1#page=11
---

## At a Glance

- **Problem.** A tool can put a visible plate several centimeters below the table. Asking for the same measurement again can send the gripper back to the same bad target.
- **Contribution.** Bayesian-RUA uses the views available at the start of an episode to correct depth. During execution it asks which kind of failure could explain the latest result.
- **Novelty.** The controller weighs the value of learning more against the cost of moving the arm. An optional training stage teaches the planner to use its uncertainty estimates.
- **Evidence.** On 24 paired LIBERO-PRO trials with severe RGB-D corruption, Fast-RUA-27B-RL completed 11 tasks, the frozen model with the controller completed 17 and the adapted model completed 19.
- **Limitation.** All runs used simulation. Even in simulation the 9B model finished fewer moderately corrupted trials with the full method than with its original tools.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### A plate six centimeters below the table

A simulated arm has to put a plate on the stove. In the first frame the plate is plainly visible beside a bowl. Fast-RUA-4B puts its height at −6.1 cm relative to the tabletop. By turn 4 the gripper has hit an obstruction near the rim. By turn 9 it has closed on air twice. By the end of turn 13 it has made six empty grasps and used all 300 simulation steps. The plate has never left the table. [Case 1, seed 0](https://arxiv.org/pdf/2612.22791v1#page=22)

A robot-use agent delegates geometry and motion to tools. In [Fast-RUA’s tile example](/paper/p/2612.06021/) the planner can save a measured position in Python and use it again when the arm moves closer. That is useful as long as the measurement is sound. Here, adding 6 cm to the depth along each camera’s optical axis corrupts the 3D point before the planner stores it. A new measurement from the same camera can carry the same error. Bayesian-RUA attaches an adapter to the tools that measure, move and operate the gripper. Phase 1 keeps the vision-language model frozen. [§§3.1–3.2](https://arxiv.org/pdf/2612.22791v1#page=5) · [Adapter interfaces](https://arxiv.org/pdf/2612.22791v1#page=20)

### Three occasions to look

**Before turn 1.** The wrist camera and an external camera already see the scene. Their intrinsics and poses are known. Step 0 estimates one unknown scalar, the additive depth bias in meters. It smooths RGB, median filters depth over 5 × 5 pixels and selects up to 1,000 nonrobot pixels in the first view. For each of 81 candidates from −8 to +8 cm at 2 mm intervals, it subtracts the candidate bias from the depth, projects the pixel along its camera ray into 3D and finds where it lands in the second image. Does that pixel have the expected color and the expected depth after the same correction?

The score combines both residuals with a zero-centered Gaussian prior of 5 cm standard deviation. An outlier term gives even a gross mismatch a likelihood floor of 0.03, so an occluded patch has limited influence. A fit needs a peak inlier fraction of at least 2.5% and a posterior standard deviation no greater than 1.5 cm. The adapter combines valid estimates by inverse variance and subtracts the resulting mean from depth only if its magnitude reaches both 1.2 cm and twice the standard deviation. In the plate trial, 40.9 ms of computation and zero motion steps yielded a +5.97 cm estimate. The reconstructed plate height became −0.1 cm. [Eq. 3](https://arxiv.org/pdf/2612.22791v1#page=5) · [Correction thresholds](https://arxiv.org/pdf/2612.22791v1#page=6)

**After a tool call or a Python cell.** The adapter can incorporate fresh views obtained during normal work. It also reads the execution report and gripper state. A five-entry probability vector tracks normal operation, depth bias, occlusion, a misplaced grasp and a blocked motion. Before multiplying by the likelihood of the latest evidence and normalizing, it mixes 82% of the previous vector with 18% of the initial prior. This gives an explanation dismissed on the first object a chance to return on the next one. If no failure occurred and normal operation has probability at least 0.45, the planner can proceed without an intervention. [Eq. 4](https://arxiv.org/pdf/2612.22791v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.22791v1#page=7)

**When another viewpoint might help.** In the failure-gated version, an empty grasp, slip or complete loss of detection makes a wrist inspection eligible if the gripper is free and more than 140 steps remain. A weak detection alone does not justify a detour. The controller ranks continuing, inspecting, shifting the grasp, escaping a blockage and replanning. It adds 0.65 times the expected information gain in bits to expected progress and subtracts 0.55 times the action cost. A useful view is one whose possible outcomes distinguish competing causes. If selected, the arm moves above the target, the adapter attempts to recalibrate from the new images and detect the object again before returning the updated information to the planner. [Eq. 5](https://arxiv.org/pdf/2612.22791v1#page=6) · [Wrist observation and gate](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L880-L1037)

For a worked example, start at the default prior and observe only an empty closure. Multiplying each prior probability by its likelihood gives 0.035, 0.0624, 0.028, 0.0656 and 0.009. Dividing by their sum of 0.2 leaves grasp offset at 32.8% and depth bias close behind at 31.2%. With a known target, a free gripper and 141 steps left before the first inspection, the published scoring tables give the wrist view a score of 0.752 and the offset a score of 0.588. With 140 steps left the wrist option drops out and the offset ranks first. These numbers are my calculation from the [released controller](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L547-L755). The paper gives a different sequence for the plate.

### Why the arm changed sides

The plate trial used no active wrist inspection. Correcting depth got the gripper to the rim, where the approach from the near side was still blocked. The controller tracks how surprising each outcome is under its current hypotheses. It does so by taking the negative log of the likelihood averaged over those hypotheses. Its M-open rule asks the planner to reconsider the strategy after three consecutive failures or two with a repeated target within 3 cm. A planner can then change the approach direction or locate the object again from pixels. At turn 5 the agent switched from the blocked near rim to the far rim, grasped it at turn 7 and placed the plate on the stove at turn 8. [Fig. 7](https://arxiv.org/pdf/2612.22791v1#page=22)

{% assign plate = page.figures[1] %}{% include paper-figure.html figure=plate lang="en" %}

The local search uses a Gaussian process to predict which three-dimensional offsets around the target will work. Its upper confidence bound (GP-UCB) rewards both predicted success and uncertainty, while a penalty discourages revisiting a failed point within 5 mm. The paper specifies 99 candidates. In the linked release, the 5 × 5 × 4 grid loses the origin and four corners on each of four height planes under a 2.5 cm lateral radius limit. That leaves 83 candidates by my count. The figure does not identify which grid produced this run. [§3.4](https://arxiv.org/pdf/2612.22791v1#page=6) · [Candidate generation](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L458-L512)

### Teaching the planner to use uncertainty

Phase 2 adds a line called `[BayesState]` to each tool response. The next decision sees the bias estimate and spread, five probabilities, entropy and failure streak. The authors ran Phase 1 on seeds 10–12 to build an offline training set. They rewarded completion with a bonus for unused steps and charged 0.12 for each of the first five empty grasps. Standardizing the reward within each task and corruption condition gives the relative advantage. Bayesian Advantage-Weighted Regression increases the likelihood of actions from successful episodes with exponential weights clipped to 0.6–2.5. Degraded conditions get a factor of 1.25 before clipping. [§3.5 and Eq. 6](https://arxiv.org/pdf/2612.22791v1#page=7)

Up to two repeated mistakes per failed episode supply negative turns. A hinge penalty stops pushing down a mistake once its mean token log probability falls 0.5 below the reference. On both sets, reverse KL measures how far the adapted token distribution moves from the original, obtained by switching LoRA off. The 4B and 9B policies learn from 133 successful 9B runs plus loop examples, with 999 positive and 28 negative turns. The 27B-RL policy uses 142 successes of its own and 1,077 positive and 33 negative turns. [Table 5](https://arxiv.org/pdf/2612.22791v1#page=20)

Consider the two-object LIBERO-10 task in [Fig. 9](https://arxiv.org/pdf/2612.22791v1#page=23). Both the original 4B planner and Phase 1 exhausted 520 steps. Phase 1 used fewer turns, 15 versus 21, but spent three probes along the way. With the state summary and post-training, Phase 2 took 11 turns, used no probes and finished in 336 steps. A planner turn can contain many motion steps, so counting turns alone misses why the second run timed out.

## Evidence

### What changed when the 9B agent waited?

All evaluations used MuJoCo simulation. For Fast-RUA on LIBERO-PRO, the authors matched the task, starting pose, seed, base checkpoint and sensor perturbation across each comparison. Evaluation seeds 0–2 give 48 pairs over 16 tasks each for Clean and Noisy, and 24 over eight tasks for Hard-Drift. Clean adds no corruption. Noisy combines +3.5 cm bias, 0.8 cm Gaussian depth noise and 25% external SAM3 mask dropout. Hard-Drift raises all three to +6 cm, 1 cm and 30%. The plate illustration labels dropout as 15%. I use the 30% setting from [§4.1](https://arxiv.org/pdf/2612.22791v1#page=8) and the [evaluation script](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/eval/run_paired_eval.py#L69-L73) for aggregate results. The individual example’s dropout rate remains uncertain.

{% assign probes = page.figures[2] %}{% include paper-figure.html figure=probes lang="en" %}

The most direct test of timing keeps Fast-RUA-9B frozen. Both controller versions estimate depth at Step 0. Version 3 allows a speculative wrist move on turn 1. Version 3.1 waits for evidence of failure. On clean trials, the early version converted one failure into a success but lost five trials the original agent had solved. The gated version matched the original outcome on every one of the 48 pairs. Average probes per episode fell from 0.60 to 0.06 and success rose from 60.4% to 68.8%. The authors attribute the difference to the cost of arm motion. The released averages support that reading, with 256.5 versus 229.1 simulation steps per episode. [§4.3](https://arxiv.org/pdf/2612.22791v1#page=10) · [Paired statistics](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/results/data/stats_summary.json)

Under Hard-Drift, gating raised success from 50.0% to 62.5%, 12.5 percentage points over early probing and 8.3 over the 54.2% baseline. Under Noisy, probes fell from 0.77 to 0.21, yet success moved only from 50.0% to 52.1%, below the original 58.3%. In the spatial suite alone, the original agent solved eight of twelve trials (66.7%) and the gated version solved four (33.3%). The authors point to a roughly 5 mm shift in where the gripper meets a narrow bowl rim. A small average calibration error can still matter at a thin edge. [Fig. 4](https://arxiv.org/pdf/2612.22791v1#page=11) · [Table 6](https://arxiv.org/pdf/2612.22791v1#page=21)

### Which comparison produced the 33.3-point gain?

The table gives success rates in percent for the same simulated tabletop arm with wrist and external RGB-D. Each cell reads **original → Phase 1 → Phase 2**. Phase 1 uses v3 for 4B and v3.1 for the other two models. [Table 1](https://arxiv.org/pdf/2612.22791v1#page=9)

| Fast-RUA | Clean · 48 pairs | Noisy · 48 pairs | Hard-Drift · 24 pairs |
| --- | --- | --- | --- |
| 4B-SFT | 58.3 → 58.3 → 70.8 | 45.8 → 54.2 → 68.8 | 25.0 → 66.7 → 70.8 |
| 9B-SFT | 68.8 → 68.8 → 72.9 | 58.3 → 52.1 → 56.2 | 54.2 → 62.5 → 66.7 |
| 27B-RL | 70.8 → 68.8 → 70.8 | 64.6 → 68.8 → 70.8 | 45.8 → 70.8 → 79.2 |

For 27B-RL under Hard-Drift, the controller alone gained six net successes, from 11 to 17 out of 24. The adapted policy reached 19. Against the original model, nine failures became successes and one success became a failure. Those ten disagreements yield the reported two-sided exact McNemar p = 0.0215 for the full 33.3-point improvement. The authors report no separate test for the two additional successes over Phase 1. This comparison bundles the initial calibration, recovery logic and post-training, so it cannot assign the gain to wrist inspection alone. Mean turns fell from 16.4 to 10.4 and wall time from 395.5 to 251.5 seconds. On Clean, the adapted model matched all original outcomes. [§4.2](https://arxiv.org/pdf/2612.22791v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.22791v1#page=9)

The 4B model gained 45.8 points on Hard-Drift, with 11 wins and zero losses (p = 0.0010). Its 70.8% Clean score matched the original 27B-RL score. In contrast, the 9B Noisy result remained one net success down after training, with five wins and six losses. The 9B model used rank-32 LoRA on all linear projections for two epochs with a KL coefficient of 0.06. The 27B-RL model used rank 16 on attention projections for one epoch with 0.12. The training data, model and adaptation all changed, so the difference cannot isolate the KL coefficient. [Table 5](https://arxiv.org/pdf/2612.22791v1#page=20)

### Does the corrected coordinate control the outcome?

Moving Phase 1 to PyRUA-Lean kept its 4B Python coder, frozen π0.5 skills and SAM3. The adapter can use a wrist detection scoring at least 0.72 when the fixed view misses. With both signs of drift included, success across all four LIBERO-PRO suites rose from 28/108 to 38/108. Restricting the comparison to spatial and object pick-and-place gives 24/54 to 35/54, a 20.4-point gain (17 wins and six losses, p = 0.0347). The other suites include RGB-only drawer skills and a long-horizon suite the base coder struggled to solve. [Table 3](https://arxiv.org/pdf/2612.22791v1#page=11) · [Appendix B.2](https://arxiv.org/pdf/2612.22791v1#page=20)

On RoboCasa 365, left and right cameras on a three-camera PandaOmron mobile manipulator supported calibration in all 48 runs with the controller. Across eight kitchen tasks and three seeds, Fast-RUA-9B went from 3/24 to 2/24 on Clean and stayed at 2/24 on Hard-Drift. Moving a reachable object from counter to stove improved from 1/3 to 2/3 under severe drift. The mobile base still had trouble reaching articulated fixtures. [Table 2](https://arxiv.org/pdf/2612.22791v1#page=10) · [Fig. 8](https://arxiv.org/pdf/2612.22791v1#page=22)

## Further Analysis

The design worth carrying over is the separation between updating an estimate from available images and spending motion steps to obtain a new one. The plate trial shows how a blocked approach can call for a different grasp even after depth is accurate.

**Limitation (authors).** The simulated perturbations leave physical camera drift and high-frequency contact feedback on hardware untested. [Limitations](https://arxiv.org/pdf/2612.22791v1#page=12)

**Proposed check.** With the same frozen 9B planner, initial calibration and matched seeds, compare no wrist motion for inspection, early inspection and failure-gated inspection, recording steps spent on inspection and successful placements before timeout separately for each corruption level.

### Related Papers

- [How RoboVerify selects an action after a failed attempt](/paper/p/2611.40769/)
- [When a robot should repair a step, replan or stop](/paper/p/2612.06597/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 카메라에 선명히 보이는 접시도 측정 도구가 계산한 좌표로는 식탁 아래에 있을 수 있다. 같은 방식으로 다시 재면 gripper는 또 엉뚱한 곳을 향한다.
- **기여.** Bayesian-RUA는 처음부터 확보한 영상으로 depth를 보정한다. 실행 중에는 직전 동작의 결과를 보고 어떤 원인으로 실패했을 가능성이 큰지 갱신한다.
- **핵심 설계.** 새로 관측해서 얻을 정보와 팔을 움직이는 비용을 함께 따진다. 필요하면 이 불확실성 추정치를 planner가 직접 활용하도록 추가 학습할 수도 있다.
- **검증.** RGB-D를 심하게 교란한 LIBERO-PRO 24쌍에서 Fast-RUA-27B-RL은 11회 성공했다. 모델을 고정하고 controller를 붙이면 17회, 추가 학습까지 하면 19회 성공했다.
- **한계.** 모든 실험은 시뮬레이션에서 진행했다. 중간 수준의 교란에서는 9B에 전체 방법을 적용한 뒤에도 기존 도구만 쓸 때보다 성공 횟수가 적었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 식탁 아래 6 cm에 있다고 측정된 접시

시뮬레이션에서 로봇 팔이 접시를 스토브 위로 옮겨야 한다. 첫 화면에서 그릇 옆에 접시가 또렷이 보인다. 그런데 Fast-RUA-4B가 계산한 접시 높이는 식탁 면을 기준으로 −6.1 cm다. 4번째 turn에 gripper가 가장자리 근처에서 막히고 9번째 turn에는 벌써 두 번째로 허공을 집는다. 총 여섯 번을 헛집은 끝에 13번째 turn에서 시뮬레이션에 할당된 300 step을 모두 쓴다. 로봇은 접시를 한 번도 들어 올리지 못했다. [Case 1, seed 0](https://arxiv.org/pdf/2612.22791v1#page=22)

Robot-use agent는 좌표 계산과 동작 실행을 도구에 맡긴다. [Fast-RUA가 숫자 타일을 집는 사례](/paper/p/2612.06021/)를 보면 planner가 측정한 위치를 Python 변수에 저장하고, 팔을 가까이 가져간 뒤 그 값을 다시 참조한다. 이 방식은 처음 측정한 위치가 정확할 때 유용하다. 여기서는 카메라 광축을 따라 측정한 거리에 6 cm를 더했기 때문에 좌표를 저장할 때부터 3D 위치가 틀어져 있다. 같은 카메라로 다시 재도 그만큼 오차가 남을 수 있다. Bayesian-RUA는 위치를 재고 팔을 움직이고 gripper를 여닫는 도구에 adapter를 연결한다. Phase 1에서는 vision-language model의 가중치를 고정한다. [§§3.1–3.2](https://arxiv.org/pdf/2612.22791v1#page=5) · [Adapter 구성](https://arxiv.org/pdf/2612.22791v1#page=20)

### 언제 다시 관측하는가

**첫 turn을 시작하기 전.** 손목 카메라와 외부 카메라로 이미 장면을 볼 수 있다. 각 카메라의 내부 파라미터와 pose도 알고 있다. Step 0에서 추정할 값은 광축 방향의 거리에 일정하게 더해진 오차인 depth bias 한 개다. 단위는 m다. RGB에는 Gaussian smoothing을, depth에는 5 × 5 median filter를 적용한다. 첫 영상에서 로봇을 제외한 픽셀을 최대 1,000개 뽑는다. −8 cm부터 +8 cm까지 2 mm 간격으로 놓은 bias 후보 81개를 하나씩 대입한다. 측정한 depth에서 후보값을 빼고 카메라 광선을 따라 3D 점을 복원한 뒤, 그 점을 두 번째 영상에 다시 투영한다. 두 번째 영상의 해당 픽셀은 첫 영상과 색이 비슷한가? 같은 후보값을 뺀 depth가 투영한 점의 예상 거리와 일치하는가?

두 잔차를 모두 반영하고, 평균 0에 표준편차 5 cm인 Gaussian prior를 적용한다. 다른 물체에 가려진 픽셀 하나가 추정치를 크게 흔들지 않도록 오차가 아무리 커도 likelihood가 0.03 아래로 떨어지지 않게 한다. 후보 중 최대 inlier 비율이 2.5% 이상이고 posterior 표준편차가 1.5 cm 이하여야 유효한 추정치로 받아들인다. 유효한 추정치들을 분산의 역수로 가중해 합친 뒤, 평균의 절댓값이 1.2 cm 이상이면서 표준편차의 두 배 이상일 때만 그 평균을 depth에서 뺀다. 접시 사례에서는 팔을 움직이지 않고 40.9 ms 만에 +5.97 cm를 추정했다. 다시 계산한 접시 높이는 −0.1 cm였다. [식 3](https://arxiv.org/pdf/2612.22791v1#page=5) · [보정 기준](https://arxiv.org/pdf/2612.22791v1#page=6)

**도구 호출이나 Python cell 실행이 끝났을 때.** 작업 중에 자연스럽게 다른 시점의 영상이 들어오면 adapter가 그 정보도 보정에 활용한다. 실행 결과와 gripper 상태를 읽어 정상, depth bias, 가림, 파지점 오차, 동작이 막힌 상태라는 다섯 가지 가설의 확률도 갱신한다. 직전 확률 분포 82%와 초기 분포 18%를 섞고 새로 관찰한 사건이 각 가설에서 일어날 likelihood를 곱한 뒤 합이 1이 되도록 정규화한다. 이전 물체에서 가능성이 낮아진 원인도 다음 물체를 다룰 때 다시 고려할 수 있다. 실패가 없고 정상일 확률이 0.45 이상이면 별도 개입 없이 다음 판단으로 넘어간다. [식 4](https://arxiv.org/pdf/2612.22791v1#page=6) · [Algorithm 1](https://arxiv.org/pdf/2612.22791v1#page=7)

**새 시점이 필요할 때.** Failure-gated 버전에서는 빈 파지, 미끄러짐, 검출이 전부 실패한 경우에 한해 손목을 움직여 다시 보는 방법을 후보에 넣는다. 이때 gripper가 비어 있고 140 step보다 많이 남아 있어야 한다. 검출 신뢰도가 조금 낮다는 이유만으로 팔을 돌리지는 않는다. Controller는 그대로 진행하기, 손목으로 다시 보기, 파지점 옮기기, 막힌 곳에서 벗어나기, 계획 다시 세우기를 비교한다. 각 선택으로 기대하는 과제 진척도에 예상 정보량을 bit 단위로 계산해 0.65배만큼 더하고 동작 비용의 0.55배를 뺀다. 결과에 따라 실패 원인을 뚜렷이 구별할 수 있는 관측일수록 가치가 크다. 손목 관측을 선택하면 팔을 대상 위로 옮기고 새 영상으로 다시 보정한 뒤 물체 검출을 시도한다. 갱신한 내용은 다음 판단 전에 planner로 돌아간다. [식 5](https://arxiv.org/pdf/2612.22791v1#page=6) · [손목 관측과 실행 조건](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L880-L1037)

숫자로 따라가 보자. 초기 분포에서 빈 파지 한 번만 관찰했다고 가정한다. 각 가설의 prior와 likelihood를 곱한 값은 순서대로 0.035, 0.0624, 0.028, 0.0656, 0.009다. 합인 0.2로 나누면 파지점 오차가 32.8%로 가장 높고 depth bias도 31.2%로 비슷하다. 대상을 알고 gripper가 비어 있으며 첫 관측 전에 141 step이 남았다면 관측 점수는 0.752, 파지점 이동 점수는 0.588이다. 남은 예산이 정확히 140 step이면 관측이 후보에서 빠지고 파지점 이동이 1순위가 된다. 이 수치는 필자가 [공개 controller의 표](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L547-L755)로 계산한 설명용 예시다. 실제 접시 사례에서는 다른 순서로 문제가 풀렸다.

### 접시를 잡는 방향을 바꾼 이유

접시를 옮기는 동안 추가로 손목 카메라를 움직여 확인한 횟수는 0회였다. Depth를 바로잡자 gripper가 접시 가장자리까지 갔지만 가까운 쪽에서 접근할 때 여전히 막혔다. Controller는 각 가설에서 관찰한 결과가 나올 likelihood를 가설 확률로 가중 평균하고 그 값에 음의 로그를 취한다. 이 값이 클수록 현재 가설들로 설명하기 어려운 결과다. 세 번 연속 실패하거나 3 cm 안의 같은 지점을 반복해서 공략하다 두 번 연속 실패하면 M-open 규칙에 따라 planner에 전략을 다시 검토하라고 알린다. 접근 방향을 바꾸거나 픽셀부터 다시 짚어 위치를 찾을 수 있다. 5번째 turn에서 가까운 쪽이 막히자 반대편 가장자리로 접근 방향을 바꿨고, 7번째 turn에서 접시를 잡아 8번째 turn에 스토브 위에 놓았다. [Fig. 7](https://arxiv.org/pdf/2612.22791v1#page=22)

{% assign plate = page.figures[1] %}{% include paper-figure.html figure=plate lang="ko" %}

구체적인 파지 위치는 목표점 주변에서 3차원 offset을 바꿔 가며 Gaussian process로 탐색한다. 성공할 가능성이 높거나 아직 불확실한 후보에 높은 점수를 주는 upper confidence bound(GP-UCB)를 쓰되, 이전에 실패한 점에서 5 mm 안에 있는 후보는 감점한다. 논문은 후보가 99개라고 적었다. 공개 코드의 5 × 5 × 4 격자에서는 원점을 빼고, 수평 반경을 2.5 cm로 제한하면서 높이별로 네 모서리도 빠진다. 필자가 이 조건으로 세면 83개가 남는다. 그림만으로 이 시행에 어떤 격자를 썼는지는 확인하기 어렵다. [§3.4](https://arxiv.org/pdf/2612.22791v1#page=6) · [후보 생성 코드](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/bayesian_rua/mda.py#L458-L512)

### 추정한 불확실성을 planner가 활용하도록 학습하기

Phase 2에서는 도구가 응답할 때마다 `[BayesState]` 한 줄을 붙인다. 다음 동작을 정할 때 bias 추정치와 표준편차, 다섯 가설의 확률, entropy, 연속 실패 횟수를 함께 본다. 저자들은 seed 10–12에서 Phase 1을 실행해 오프라인 학습 자료를 만들었다. 성공하면 남은 step의 비율에 따라 보너스를 주고 빈 파지는 처음 다섯 번까지 한 번에 0.12씩 감점했다. 같은 과제와 교란 조건 안에서 이 보상을 표준화하면 상대적인 advantage가 나온다. Bayesian Advantage-Weighted Regression은 성공한 episode의 동작을 다시 선택할 확률을 높인다. Advantage를 지수 함수에 넣어 가중치를 구하고, 교란 조건에서는 1.25를 곱한 뒤 가중치를 0.6–2.5로 제한한다. [§3.5와 식 6](https://arxiv.org/pdf/2612.22791v1#page=7)

실패한 episode에서는 같은 실수를 반복한 turn을 최대 두 개씩 뽑아 negative example로 쓴다. 이때 쓰는 hinge loss는 해당 행동의 token당 평균 log probability가 원 모델보다 0.5 낮아지면 추가 감점을 멈춘다. 성공과 실패 양쪽 모두에서 LoRA를 끈 원 모델을 기준으로, 학습 중인 모델의 token 분포가 얼마나 멀어졌는지 reverse KL로 계산한다. 4B와 9B는 9B가 성공한 133개 episode와 실패 사례에서 얻은 positive 999개, negative 28개 turn을 쓴다. 27B-RL은 자체 성공 142회와 실패 사례에서 positive 1,077개, negative 33개 turn을 얻었다. [Table 5](https://arxiv.org/pdf/2612.22791v1#page=20)

[Fig. 9](https://arxiv.org/pdf/2612.22791v1#page=23)에는 두 물체를 옮기는 LIBERO-10 과제가 나온다. 기존 4B와 Phase 1 모두 520 step을 다 썼다. Phase 1은 planner를 부른 횟수가 21회에서 15회로 줄었지만 도중에 손목을 세 번 움직여 다시 관측했다. 상태 요약을 받아 추가 학습한 Phase 2는 추가 손목 관측 없이 11 turn과 336 step으로 마쳤다. Planner가 한 번 판단하면 팔은 여러 step에 걸쳐 움직일 수 있다. Turn 수만 보면 두 번째 시도가 왜 시간 안에 끝나지 않았는지 놓치게 된다.

## 검증 결과

### 9B가 손목 관측을 미루자 무엇이 달라졌나

모든 평가는 MuJoCo 시뮬레이션에서 진행했다. LIBERO-PRO에서 Fast-RUA를 비교할 때 각 쌍의 과제, 초기 pose, seed, 기반 checkpoint와 센서 교란을 맞췄다. 평가 seed는 0–2다. Clean과 Noisy는 각각 16개 과제에서 48쌍을, Hard-Drift는 8개 과제에서 24쌍을 평가했다. Clean에는 교란이 없다. Noisy에는 +3.5 cm bias, 0.8 cm Gaussian depth noise와 외부 카메라의 SAM3 mask dropout 25%를 함께 적용한다. Hard-Drift에서는 각각 +6 cm, 1 cm, 30%로 올린다. 앞서 본 접시 그림에는 dropout이 15%로 표시돼 있다. 여기서 전체 성적은 [§4.1](https://arxiv.org/pdf/2612.22791v1#page=8)과 [평가 코드](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/eval/run_paired_eval.py#L69-L73)의 30%를 기준으로 읽었다. 접시 사례에 실제로 적용한 비율은 확정하기 어렵다.

{% assign probes = page.figures[2] %}{% include paper-figure.html figure=probes lang="ko" %}

관측 시점의 영향을 가장 직접적으로 보여주는 실험은 Fast-RUA-9B를 고정한 비교다. 두 버전 모두 Step 0에서 depth를 보정한다. v3는 첫 turn부터 손목을 움직여 미리 확인할 수 있고, v3.1은 실패의 증거가 나올 때까지 기다린다. Clean에서 선제 관측을 허용하면 기존에 실패했던 시행 한 건이 성공으로 바뀌었고, 성공했던 다섯 건은 실패로 바뀌었다. 실패 뒤에만 관측을 허용하자 48쌍 모두 기존 agent와 성공 여부가 일치했다. Episode당 평균 손목 관측은 0.60회에서 0.06회로 줄었고 success rate는 60.4%에서 68.8%로 회복됐다. 저자들은 팔을 따로 움직이는 비용으로 이 차이를 설명한다. 공개 통계에서도 episode당 평균 소요량은 각각 256.5 step과 229.1 step이었다. [§4.3](https://arxiv.org/pdf/2612.22791v1#page=10) · [쌍별 승패와 평균 step 통계](https://github.com/DataArcTech/Bayesian-RUA/blob/29b944ef0c5a32148b95c5d0cdea9e28f20e6133/results/data/stats_summary.json)

Hard-Drift에서는 관측을 미루자 success rate가 50.0%에서 62.5%로 올랐다. 선제 관측보다 12.5%p, 기존 54.2%보다 8.3%p 높다. Noisy에서는 관측이 0.77회에서 0.21회로 줄었어도 success rate는 50.0%에서 52.1%까지 올라 기존 58.3%에 못 미쳤다. 특히 Spatial에서 12회 중 성공 횟수가 기존 8회(66.7%)에서 4회(33.3%)로 줄었다. 저자들은 얇은 그릇 가장자리에서 gripper가 닿는 곳이 약 5 mm 옮겨간 점을 지목한다. 보정 오차가 평균적으로 작아도 가장자리가 얇으면 접촉 결과가 달라질 수 있다. [Fig. 4](https://arxiv.org/pdf/2612.22791v1#page=11) · [Table 6](https://arxiv.org/pdf/2612.22791v1#page=21)

### 33.3%p 개선은 어떤 비교에서 나왔나

손목과 외부 RGB-D를 쓰는 같은 탁상형 로봇 팔에서 측정한 success rate(%)다. 각 칸은 **기존 모델 → Phase 1 → Phase 2** 순서다. Phase 1에서 4B는 v3를, 나머지 두 모델은 v3.1을 사용했다. [Table 1](https://arxiv.org/pdf/2612.22791v1#page=9)

| Fast-RUA | Clean · 48쌍 | Noisy · 48쌍 | Hard-Drift · 24쌍 |
| --- | --- | --- | --- |
| 4B-SFT | 58.3 → 58.3 → 70.8 | 45.8 → 54.2 → 68.8 | 25.0 → 66.7 → 70.8 |
| 9B-SFT | 68.8 → 68.8 → 72.9 | 58.3 → 52.1 → 56.2 | 54.2 → 62.5 → 66.7 |
| 27B-RL | 70.8 → 68.8 → 70.8 | 64.6 → 68.8 → 70.8 | 45.8 → 70.8 → 79.2 |

Hard-Drift에서 27B-RL은 controller만 붙였을 때 24회 중 성공이 11회에서 17회로 여섯 번 늘었다. 추가 학습 후에는 19회였다. 처음과 마지막을 비교하면 실패가 성공으로 바뀐 경우가 아홉 번, 성공이 실패로 바뀐 경우가 한 번이다. 이 열 쌍으로 계산한 양측 exact McNemar 검정의 p = 0.0215는 전체 33.3%p 개선에 해당한다. Phase 1보다 늘어난 두 번의 성공에 대해서는 별도 검정이 없다. 초기 보정, 실패 복구, 추가 학습이 모두 들어간 비교라서 손목 관측만으로 얼마를 얻었는지도 분리할 수 없다. 평균 turn 수는 16.4회에서 10.4회로, 실제 경과 시간은 395.5초에서 251.5초로 줄었다. Clean에서는 추가 학습 후 기존 모델과 모든 시행의 성공 여부가 일치했다. [§4.2](https://arxiv.org/pdf/2612.22791v1#page=8) · [Table 1](https://arxiv.org/pdf/2612.22791v1#page=9)

4B는 Hard-Drift에서 11승 0패로 45.8%p 올랐다(p = 0.0010). Clean 성적 70.8%는 기존 27B-RL과 같았다. 9B의 Noisy 조건에서는 학습 후에도 5승 6패로 성공이 한 번 적었다. 9B는 모든 linear projection에 rank 32 LoRA를 붙이고 KL 계수 0.06으로 두 epoch을 학습했다. 27B-RL은 attention projection에만 rank 16을 쓰고 KL 계수 0.12로 한 epoch을 학습했다. 학습 데이터, 모델과 학습 방식이 함께 달라졌으므로 두 결과에서 KL 계수만의 효과를 분리하기는 어렵다. [Table 5](https://arxiv.org/pdf/2612.22791v1#page=20)

### 좌표를 고치면 과제를 끝낼 수 있는가

PyRUA-Lean에 Phase 1을 이식할 때는 4B Python coder, 동결한 π0.5 skill과 SAM3를 유지했다. 고정 카메라에서 검출에 실패하면 adapter가 손목 카메라의 신뢰도 0.72 이상인 검출 결과를 활용할 수 있다. 양·음 방향의 drift를 모두 포함해 LIBERO-PRO 네 suite 전체에서 성공은 28/108회에서 38/108회로 늘었다. 이 중 3D 좌표로 물체를 집어 옮기는 Spatial과 Object만 보면 24/54회에서 35/54회로 20.4%p 올랐다(17승 6패, p = 0.0347). 나머지 suite에는 RGB만 쓰는 서랍 조작 skill과 기존 coder가 어려워했던 장기 과제가 포함된다. [Table 3](https://arxiv.org/pdf/2612.22791v1#page=11) · [Appendix B.2](https://arxiv.org/pdf/2612.22791v1#page=20)

RoboCasa 365에서는 카메라 세 대를 갖춘 이동형 로봇 PandaOmron의 좌우 영상을 사용했다. Controller를 붙인 48회 모두에서 보정에 성공했다. 하지만 주방 과제 8개와 seed 3개에서 Fast-RUA-9B의 과제 성공은 Clean에서 3/24회에서 2/24회로 줄었고 Hard-Drift에서는 2/24회로 같았다. 강한 교란을 줘도 팔이 닿는 물체를 조리대에서 스토브로 옮기는 과제에서는 1/3회에서 2/3회로 늘었다. 하지만 문이나 수도꼭지처럼 관절이 달린 설비를 조작할 때는 이동 베이스를 팔이 닿는 위치에 세우기부터 어려웠다. [Table 2](https://arxiv.org/pdf/2612.22791v1#page=10) · [Fig. 8](https://arxiv.org/pdf/2612.22791v1#page=22)

## 추가 분석

다른 시스템에도 적용해 볼 만한 설계는 이미 확보한 영상으로 추정치를 갱신하는 일과 동작 예산을 써서 새 시점을 얻는 일을 분리하는 것이다. 접시 사례에서는 depth를 정확히 알아도 접근이 막혔을 때 파지 위치를 바꿔야 했다.

**한계(저자).** 시뮬레이션에 교란을 주는 실험만으로는 실제 카메라의 drift나 실물 로봇에서 빠르게 주고받는 접촉 피드백의 영향을 확인할 수 없다. [Limitations](https://arxiv.org/pdf/2612.22791v1#page=12)

**확인 제안.** 9B와 초기 보정을 고정하고 같은 seed에서 추가 관측 생략, 선제 관측, 실패 후 관측을 비교해 교란 수준별로 관측에 쓴 step과 제한 시간 안에 물체를 옮긴 횟수를 함께 기록해 보자.

### 관련 논문

- [RoboVerify가 실패한 시도 뒤에 다음 행동을 고르는 방식](/paper/p/2611.40769/)
- [실패한 동작을 고칠지, 다시 계획할지, 멈출지 결정하는 기준](/paper/p/2612.06597/)
