---
layout: paper-brief
nav_exclude: true
section: paper
title: "How Far Next: Interaction-Guided Adaptive Action Chunking for Vision-Language-Action Policies"
description: "How Far Next uses action disagreement and gripper feedback to decide when a robot should look again. It solved 48 of 60 real trials versus 39 for the original policy."
paper_id: "arxiv:2612.16123"
permalink: /paper/p/2612.16123/
comment_id: paper-2612.16123
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Ruoyu Wang", "Mingyu Ma", "Xintong Liu", "Shengyao Zhou", "Ying Wang", "Rui Qian", "Dawen Tian", "Wenqi Ren"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16123v1
aliases: ["How Far Next", "IGAC", "Interaction-Guided Action Chunking", "Interaction-Guided Adaptive Action Chunking"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16123v1
  - label: Full text and figures
    url: https://arxiv.org/html/2612.16123v1
summary: "A robot can predict 16 actions and commit to just two before taking another look at a grasp, using disagreement among candidates and evidence from the gripper to schedule the next observation. Across three physical tasks it completed 48 of 60 trials, compared with 39 for the original policy and 47 for AutoHorizon."
summary_ko: "IGAC는 16개 action을 예측해도 물체를 제대로 잡았는지 불확실하면 두 동작 뒤 다시 관측하도록 execution horizon을 정한다. 실물 세 과제에서 IGAC는 60회 중 48회, 원래 policy는 39회, AutoHorizon은 47회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.method, artifact.controller, family.vla, mechanism.flow-matching, inference.sampling, execution.action-chunking, execution.receding-horizon, agent.replanning, goal.control-responsiveness, goal.success-improvement]
featured_tags: [execution.action-chunking, execution.receding-horizon, modelname.gr00t-n1-5, bench.libero, metric.real-robot-success-rate]
conditions:
  - label: "IGAC on frozen GR00T N1.5 · LIBERO Spatial, Object, Goal and Long · 50 episodes per task"
    source: "§§3.1–3.5, 4.1.1–4.1.4, Algorithm 1, Table 1 and Figs. 2–6"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, evalenv.simulation, bench.libero, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-delta, action.gripper-command, inference.multi-step, execution.closed-loop, execution.action-chunking, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
  - label: "IGAC on frozen GR00T N1.5 · RoboCasa kitchen simulation · 24 tasks, 100 episodes per task"
    source: "§§4.1.1–4.1.3, Table 1"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, task.pick-and-place, task.button-pressing, protocol.closed-loop-rollout, execution.action-chunking, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Fixed horizons and adaptive AAC or AutoHorizon on GR00T N1.5 · LIBERO and RoboCasa"
    source: "§4.1.3, Table 1, separate benchmark means"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, adapt.frozen-backbone, evalenv.simulation, execution.action-chunking, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "IGAC on the pi05_libero checkpoint · four LIBERO suites"
    source: "§4.1.5, Table 3"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, execution.action-chunking, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Original π0.5 with five executed steps, AAC and AutoHorizon · LIBERO"
    source: "§4.1.5, Table 3"
    tags: [methodrole.baseline, modelname.pi0-5, adapt.frozen-backbone, evalenv.simulation, bench.libero, execution.action-chunking, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "IGAC on GR00T N1.5 · LIBERO-Pro object translations along the X axis"
    source: "§§4.1.1–4.1.3, Table 2, GR00T block"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero-pro, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "IGAC on π0.5 · LIBERO-Pro object translations along the X axis"
    source: "§§4.1.1–4.1.3, Table 2, π0.5 block"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, evalenv.simulation, bench.libero-pro, robust.object-perturbation, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Fixed policy, AAC and AutoHorizon under position perturbations · within-backbone comparisons on LIBERO-Pro"
    source: "§4.1.3, Table 2"
    tags: [methodrole.baseline, evalenv.simulation, bench.libero-pro, robust.object-perturbation, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "AgileX PiPER · 45 demonstrations per task and 20,000 steps to adapt the common GR00T N1.5 policy before comparing methods"
    source: "§4.2.1"
    tags: [modelname.gr00t-n1-5, trainstage.fine-tuning, armcount.single-arm, embodiment.fixed-base-arm, scenario.tabletop, metric.sample-count]
  - label: "IGAC on the fine-tuned and frozen GR00T N1.5 · AgileX PiPER, 20 trials each for stacking cups, placing a banana and stacking cubes"
    source: "§§3.3–3.5, 4.2.1–4.2.3, Table 4 and Figs. 7–8"
    base_model: modelname.gr00t-n1-5
    tags: [methodrole.proposed-method, lineage.foundation-vla, adapt.frozen-backbone, trainstage.training-free, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-delta, action.gripper-command, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, use.controller-feedback, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input]
  - label: "Original fixed execution, AAC and AutoHorizon · the same AgileX PiPER and frozen GR00T N1.5, 20 trials per method per physical task"
    source: "§4.2.1–4.2.3, Table 4"
    tags: [methodrole.baseline, modelname.gr00t-n1-5, adapt.frozen-backbone, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, scenario.tabletop, task.grasping, task.pick-and-place, execution.action-chunking, probe.matched-baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "IGAC and single GR00T N1.5 call · H100 inference time and LIBERO-Spatial call counts"
    source: "§4.1.5, Computational efficiency"
    tags: [modelname.gr00t-n1-5, evalenv.simulation, bench.libero, execution.action-chunking, metric.latency]
figures:
  - image: /paper/p/2612.16123/images/igac-horizon-selection.webp
    alt:
      en: "A frozen VLA generates action candidates. A state estimator and a budget select how many actions to execute before the next observation."
      ko: "고정한 VLA가 action 후보를 만들고 interaction state와 예산으로 다음 관측 전까지 실행할 길이를 정하는 구조."
    caption:
      en: "Read panel (b) from left to right. The samples estimate disagreement. The gripper and wrist view inform the state estimate. Both determine how far the robot runs candidate zero. Panel (c) pairs success with the average number of steps per decision."
      ko: "패널 (b)에서 여러 후보는 disagreement를 측정하고, 그리퍼와 손목 영상은 interaction state를 추정한다. 두 값으로 후보 0번을 어디까지 실행할지 정한다. (c)는 success rate와 결정당 평균 실행 길이를 함께 보여준다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/html/2612.16123v1#S1.F2
  - image: /paper/p/2612.16123/images/igac-bowl-rollout.webp
    alt:
      en: "Two simulated attempts move a black bowl from a ramekin to a plate. A time plot aligns shorter execution horizons with evidence at step 45."
      ko: "라메킨 위의 검은 그릇을 접시로 옮기는 simulation 두 회차와 step 45의 mismatch evidence에 맞춰 줄어든 execution horizon."
    caption:
      en: "Both rows start with the same arrangement. Follow the orange row from steps 36 to 53, then compare its ending at step 90 with the blue row at step 220. The gray peak below marks increased evidence of an unresolved mismatch."
      ko: "두 줄은 같은 배치에서 시작한다. 주황색 줄의 step 36부터 53까지를 본 다음, step 90의 마지막 장면을 파란색 줄의 step 220과 비교해 보자. 아래 회색 봉우리는 해결되지 않은 mismatch의 evidence가 커진 시점이다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/html/2612.16123v1#S4.F5
  - image: /paper/p/2612.16123/images/igac-banana-grasp.webp
    alt:
      en: "External and wrist views show the original policy grasping the banana at its tip and IGAC grasping nearer its middle."
      ko: "외부 카메라와 손목 카메라에 찍힌 바나나 파지. 원래 policy는 끝을, IGAC는 가운데를 잡았다."
    caption:
      en: "Each row shows the same grasp from two views. The top and bottom rows illustrate a difference in grasp location. The success counts for all 20 banana trials per method are in Table 4."
      ko: "한 줄의 두 사진은 같은 파지를 서로 다른 카메라에서 본 장면이다. 위아래 줄의 차이는 이 사례의 파지 위치를 보여준다. 방법마다 20회 수행한 바나나 과제 전체의 성적은 Table 4에 있다."
    locator: "Fig. 8 · PDF p. 8"
    source: https://arxiv.org/html/2612.16123v1#S4.F8
---

## At a Glance

- **Problem.** A long action chunk can carry a robot through an empty grasp before the policy looks again. Replanning every few steps gives the policy more chances to switch between incompatible motions.
- **Contribution.** IGAC lets a vision-language-action policy choose how many of its predicted actions to execute before taking another observation.
- **Novelty.** Several sampled plans reveal where the predictions diverge. An estimate of what happened during the grasp also changes the allowed execution length.
- **Evidence.** Across three AgileX PiPER tasks, IGAC completed 48 of 60 trials, the original policy 39, AAC 46 and AutoHorizon 47. The extra success over AutoHorizon came from stacking cups.
- **Limitation.** Ten candidate plans and a wrist-image encoding raised the time per GR00T N1.5 call from 69.0 to 177.5 milliseconds on an H100. The paper also reports a slightly higher RoboCasa success rate for AutoHorizon.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="en" %}

## Mechanism

A black bowl rests on a ramekin. In a LIBERO simulation the instruction is to pick up that bowl and place it on the plate. As the robot moves toward the table, it can execute several consecutive steps from one prediction. When its gripper closes near the bowl, the next decision depends on what the fingers actually caught. A policy can be confident about carrying the bowl even if it has just missed. The authors use two sources of evidence at this point. One describes how consistently the policy predicts the future. The other describes the interaction so far. Both affect the time of the next observation. [Bowl sequence, Fig. 5][bowl] · [Method, §§3.1–3.4][method]

### From ten possible motions to one executable sequence

At each replanning decision, the frozen policy receives camera images, the instruction and the robot’s proprioception. Its flow-matching action head starts from independent noise samples and integrates each one under the same conditioning. For GR00T N1.5 in simulation this gives ten candidates, each with 16 future steps. Each step contains a three-dimensional translation increment, a three-dimensional rotation increment and a binary gripper command, with one meaning close. The robot always takes its commands from candidate zero. The other nine candidates reveal whether small changes in the sample lead to different motions at the same point in the future. Agreement about the approach can coexist with disagreement about where to close the fingers. [Action generation, §3.1][sampling] · [Simulation settings, §4.1.2][setup]

The controller scores each future step separately. It measures the spread in translation and rotation from the sample covariances and computes the binary entropy of the proposed gripper commands. To put the three measurements on a common scale, it looks up each value in the empirical distribution for that channel from successful development episodes. The largest of those three percentiles becomes the uncertainty for the step. A large value therefore means that at least one channel varies unusually widely compared with successful executions. A predicted switch of the gripper in candidate zero increases the weight on nearby steps. Translations smaller than the development median also add weight. These are two places where getting feedback sooner can be useful, and both weights can apply to the same step. The weighted costs add up across a prefix until they reach the available budget. [Calibration and event weights, Eqs. 2–4][calibration]

### What a closed gripper tells the controller

Suppose the gripper closes on the bowl. An **executed** open-to-close command moves the state estimator from approach to a newly closed stage whose outcome is still uncertain. Repeating the close command on subsequent ticks preserves the elapsed duration. A hidden semi-Markov model estimates both the current stage and how long it has lasted. Its state distinguishes a successful hold, an empty grasp and a release after holding. An empty grasp sets a flag that carries through retries. Sustained holding can clear the flag. Summing the posterior probability over all states with that flag set gives the mismatch evidence used in the next decision. Thus the evidence can carry information about a previous attempt even after the gripper command has changed. [Stage and duration model, §§3.3–3.4][stage]

During the current prefix, the estimator receives executed gripper commands and fresh proprioception. It uses gripper width together with vertical end-effector displacement and velocity. A narrow opening can fit a thin object or an empty grasp. At replanning during closure, the system also pools wrist-image features over a fixed region around the gripper. The first feature after stable closure provides a reference. The cosine similarity of subsequent features to that reference supplies another observation for the holding and empty-grasp hypotheses. The statistical model requires calibration. For example, the authors label rare empty-grasp segments offline using a small closed width followed by reopening within 30 steps. The live filter sees only observations that have arrived. [Observation updates and calibration, §3.5 and Algorithm 1][online]

At the next decision, strong mismatch evidence adds cost to the early part of the new sequence, through the first predicted closure window or throughout the sequence if there is no such closure. This can exhaust the budget earlier. The controller also finds the first prefix whose net movement exceeds a threshold, using translation, rotation and gripper switches. This lower bound lets the robot get somewhere when all the first actions are tiny. Strong evidence relaxes that bound so the robot can look again sooner. The final length respects the applicable lower bound and always falls between one and the prediction horizon. The robot then runs that many steps of candidate zero. Its proprioception can update the estimated state during those steps, while the chosen length stays in force until the next replan. [Horizon rule, Eqs. 6–7][horizon] · [Online loop][algorithm]

### Back at the bowl

In the pictured episode, IGAC selects prefixes of three to nine steps during the first 45 control steps. At step 45, mismatch evidence reached 0.96 and IGAC selected two steps at each of four consecutive decisions. Those four decisions cover eight control steps and give the policy repeated opportunities to see the result of the approach. At step 53, the evidence fell to 0.10 and the policy again committed to four steps. It completed the placement at step 90. From the same initial arrangement the original policy, ordinarily executing 16 steps per decision, still had not finished at step 220. The graph records the evidence available to the estimator and the length selected at each decision. It does not supply a ground-truth label for the physical cause of the peak. [Comparison of execution processes, §4.1.4][bowl-sequence] · [Fig. 5][bowl]

{% assign bowl_figure = page.figures[1] %}{% include paper-figure.html figure=bowl_figure lang="en" %}

## Evidence

For the physical comparison the authors collected 45 demonstrations per task on an AgileX PiPER arm. They fine-tuned GR00T N1.5 for 20,000 steps on an H100 and then froze the policy for every execution method. The setup lists a Hikvision 1080p fixed-focus camera, and the grasp photographs show external and wrist views. The three tabletop tasks were to stack paper cups, place a banana on a plate and stack cubes. Each method received 20 trials for each task. The counts below are the entries in Table 4 converted from success rates using that common denominator. [Experimental setup and tasks, §4.2][physical] · [Table 4][real-table]

| Physical task | Original fixed execution | AAC | AutoHorizon | IGAC |
| --- | ---: | ---: | ---: | ---: |
| Stack paper cups | 11/20 | 16/20 | 15/20 | 16/20 |
| Place the banana | 15/20 | 16/20 | 17/20 | 17/20 |
| Stack cubes | 13/20 | 14/20 | 15/20 | 15/20 |
| Total | 39/60 (65.0%) | 46/60 (76.7%) | 47/60 (78.3%) | 48/60 (80.0%) |

Against the original policy, five extra successes came from cups, two from the banana and two from cubes. That is a gain of 15 percentage points over 60 trials. Against AutoHorizon, the entire difference was one additional successful cup trial, with the banana and cube counts tied. These comparisons answer different questions. The fixed policy measures the effect of introducing the whole adaptive procedure. AutoHorizon already adjusts the horizon using action self-attention, and AAC also adapts it using candidate entropy. The hardware results therefore leave a small numerical margin over an already adaptive policy. Figure 8 shows the original policy pinching the tip of a banana and IGAC closing nearer its middle. The images establish that grasp locations can differ in these examples. Table 4 measures whether the robot completed the placement. [Adaptive methods, §2.1][related] · [Physical results, Table 4][real-table] · [Banana views, Fig. 8][banana]

{% assign banana_figure = page.figures[2] %}{% include paper-figure.html figure=banana_figure lang="en" %}

### How benchmark and backbone change the comparison

On LIBERO, every one of four suites has ten tasks and each task has 50 evaluation episodes. The authors use initial-state indices 0–49 for evaluation and 40–49 as development states, so the development indices overlap the reported evaluation range. With frozen GR00T N1.5, mean success was 90.9% for the original 16-step horizon, 91.9% for the best fixed mean at eight steps, 92.6% for AAC and 93.2% for IGAC. The pattern changes on the 24 RoboCasa kitchen tasks, with 100 evaluation episodes per task and separate calibration on clean development episodes. There the original policy averaged 57.6% and IGAC 61.9%, while AutoHorizon reached 62.1%. The paper weights the four LIBERO suites equally and weights RoboCasa task groups by their numbers of tasks. [Evaluation details][setup] · [Per-group results, Table 1][sim-table]

Changing the underlying model changes how much room is left for improvement. The official π0.5 LIBERO checkpoint predicts ten actions and normally executes five. Its original 96.3% mean reached 97.0% with IGAC, alongside 96.9% for AutoHorizon. Under the largest of the three tested LIBERO-Pro position shifts, all GR00T variants scored zero. With π0.5 at that same shift, the original policy scored 9.5% and IGAC 11.0%. More frequent access to a new image can help a policy only to the extent that it can act on the displaced object. [Backbone comparison, Table 3][pi-table] · [Position shifts, Table 2][shift-table]

The cost of these decisions matters for a robot waiting on an inference result. On an H100, the reported single-call latency was 69.0 milliseconds for GR00T N1.5 and 177.5 milliseconds for ten-candidate IGAC, including the implementation’s separate wrist-image encoding and state filtering. In LIBERO-Spatial, IGAC averaged 21.3 calls per episode, between the 28.8 calls for a fixed four-step horizon and 9.7 for twelve steps. A shorter selected prefix gives an earlier opportunity for a new observation in control-step units. Wall-clock time also depends on the cost of the next call. [Computational efficiency, §4.1.5][cost]

## Further Analysis

The gripper provides a measurement of the last decision’s outcome even when the sampled plans all agree. The authors identified 112 LIBERO episodes where IGAC succeeded and the original 16-step policy failed. Only 30 of those episodes crossed the 0.5 mismatch threshold, so the timing trace by itself cannot attribute the other 82 successes to that signal. [Event-aligned analysis, Fig. 6][event]

**Proposed check.** Match the frozen policy, initial states, sampling seeds, candidate count and per-call computation, and compare the full rule with the same rule receiving zero mismatch evidence. Recording task success and the time from an empty grasp to the next useful correction would help distinguish improved feedback timing from gains already available through candidate disagreement. [Horizon rule, §3.4][horizon]

### Related Papers

- [When Apexio uses motion forecasts to replan](/paper/p/2612.13810/)
- [How WM-Horizon uses attention to choose when to look again](/paper/p/2612.24268/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 긴 action chunk는 빈 그리퍼로 물체를 옮기는 동작까지 진행한 뒤에야 다시 관측할 수 있다. 매번 짧게 끊으면 서로 다른 방식으로 접근하는 동작을 번갈아 선택해 움직임이 끊길 수 있다.
- **기여.** IGAC는 vision-language-action policy가 예측한 여러 step 가운데 이번에 실제로 몇 개를 실행할지 정해, 다음 관측과 replanning의 시점을 조절한다.
- **Novelty.** 여러 action 후보의 disagreement로 어느 시점부터 예측이 갈리는지 구하고, 그리퍼와 손목 영상에서 추정한 상호작용 상태로 execution horizon을 다시 조절한다.
- **검증.** 실물 AgileX PiPER의 세 과제를 과제당 20회씩, 방법당 총 60회 시험한 결과 IGAC 48회, 원래 policy 39회, AAC 46회, AutoHorizon 47회 성공했다. AutoHorizon과의 차이는 컵 쌓기에서 나왔다.
- **한계.** H100에서 GR00T N1.5를 한 번 호출하는 데 69.0 ms가 걸렸고, 후보 열 개와 손목 영상을 처리하는 IGAC는 177.5 ms가 걸렸다. RoboCasa에서는 AutoHorizon의 평균 success rate가 조금 더 높았다.

{% assign overview = page.figures[0] %}{% include paper-figure.html figure=overview lang="ko" %}

## 작동 원리

작은 라메킨 위에 놓인 검은 그릇을 집어 옆 접시 위로 옮기는 LIBERO simulation 과제를 생각해 보자. 테이블로 다가가는 동안에는 한 번 예측한 연속 동작을 여러 step 실행해도 된다. 그릇 앞에서 그리퍼를 닫고 나면 상황이 달라진다. 다음에 팔을 들어 올려도 될지는 방금 손가락이 물체를 제대로 잡았는지에 달려 있다. 여러 action 후보가 모두 그릇을 옮기는 경로를 예측했어도 실제로는 그리퍼가 빈 채일 수 있다. 논문은 현재 관측에서 미래 동작을 얼마나 일관되게 예측하는지와, 직전 동작이 물체에 어떤 결과를 냈는지를 각각 계산한다. 두 종류의 근거가 다음 관측을 받을 시점에 함께 반영된다. [그릇 옮기기, Fig. 5][bowl] · [방법, §§3.1–3.4][method]

### 열 개의 후보에서 실행할 길이를 구하는 과정

Replanning을 할 때마다 고정된 policy에 카메라 영상, 언어 지시, robot proprioception이 들어간다. Flow-matching action head는 서로 독립인 noise 표본에서 출발해 같은 관측 조건으로 적분을 수행한다. GR00T N1.5 simulation 설정에서는 후보가 열 개이고, 각 후보 안에 미래 16 step이 있다. 한 step은 3차원 translation 변화량, 3차원 rotation 변화량, 열림이나 닫힘을 뜻하는 이진 gripper command로 구성되며 1이 닫힘이다. 실제 로봇에 보내는 동작은 항상 0번 후보에서 가져온다. 나머지 아홉 개는 같은 시점에 다른 표본을 뽑았다면 동작이 얼마나 달라지는지 알려준다. 예를 들어 그릇에 접근하는 방향은 여러 후보가 비슷하게 예측해도 어느 위치에서 손가락을 닫을지는 달라질 수 있다. [Action 생성, §3.1][sampling] · [Simulation 설정, §4.1.2][setup]

Controller는 매 미래 step마다 translation과 rotation의 표본 공분산으로 각각의 분산 정도를 추산하고, 그리퍼는 후보 중 닫힘에 투표한 비율로 binary entropy를 구한다. 세 값은 척도가 다르다. 그래서 성공한 개발 episode에서 각 채널의 값을 모아 둔 뒤, 현재 값이 해당 경험 분포의 어느 백분위에 속하는지 찾는다. 세 백분위 중 가장 큰 값이 그 step의 uncertainty다. 따라서 수치가 크면 성공 사례에 비추어 세 채널 중 하나 이상에서 후보가 유난히 크게 갈렸다고 해석할 수 있다. 0번 후보가 예측한 그리퍼 전환 시점 근처에는 가중치를 더하고, translation이 개발 자료의 중앙값보다 작은 step에도 가중치를 더한다. 두 조건을 동시에 만족하면 두 가중치가 모두 들어간다. 이렇게 얻은 비용을 첫 step부터 누적해 예산 안에서 실행할 수 있는 prefix, 곧 후보 맨 앞에서 연속으로 사용할 구간을 찾는다. [채널별 보정과 가중치, Eqs. 2–4][calibration]

### 손가락을 닫은 뒤 무엇을 알 수 있나

이제 그릇을 집으려고 그리퍼를 닫는 시점이다. 실제로 실행한 command가 열림에서 닫힘으로 바뀌면 상태 추정기는 접근 상태에서 ‘방금 닫혔고 결과는 불확실한 상태’로 넘어간다. 닫힘 command가 다음 step에도 연달아 들어오면 처음 닫힌 때부터 센 경과 시간을 이어간다. Hidden semi-Markov model은 현재 어느 단계인지와 그 단계가 몇 control step 지속됐는지를 함께 추정한다. 물체를 잡아 유지하는 상태, 빈 그리퍼로 닫힌 상태, 물체를 놓은 상태를 구분한다. 빈 파지로 들어가면 mismatch가 해결되지 않았다는 표시를 남겨 다음 시도에 넘긴다. 충분한 시간 동안 안정적으로 쥐고 있으면 이 표시를 해제할 수 있다. 따라서 현재 단계가 바뀌어도 이전 시도의 흔적이 남는다. 표시가 남은 모든 상태의 posterior probability를 합한 것이 다음 결정에서 사용할 mismatch evidence다. [단계와 지속 시간, §§3.3–3.4][stage]

이미 고른 prefix를 실행하는 동안에는 매 control step에 실행한 gripper command와 proprioception을 받아 추정을 갱신한다. 관측량에는 손가락 사이 폭, end-effector의 수직 변위와 속도가 들어간다. 폭만 보면 얇은 물체를 잡았을 때와 물체 없이 닫혔을 때가 비슷할 수 있다. 그리퍼가 닫힌 상태에서 다시 계획하는 시점에는 손목 영상의 정해진 그리퍼 주변 영역에서 visual token을 평균 낸다. 안정적으로 닫힌 직후 처음 얻은 feature를 기준으로 저장하고, 이후 feature와의 cosine similarity를 계산해 물체를 쥐었을 가능성과 빈손일 가능성을 갱신한다. 이 분포에는 개발 자료를 이용한 보정이 필요하다. 예를 들어 저자는 offline에서 닫힌 폭이 작고 30 step 안에 다시 열린 구간을 빈 파지의 예로 찾는다. 실제 실행 중에는 그 시점까지 들어온 관측으로만 posterior를 계산한다. [관측 갱신과 보정, §3.5 및 Algorithm 1][online]

다음 결정에서 mismatch evidence가 커지면 새 후보의 앞부분에 추가 비용을 붙인다. 처음 닫힐 것으로 예측한 시점을 포함한 구간까지 비용이 늘고, 닫힘 전환이 없으면 후보 전체에 적용된다. 같은 후보라도 예산이 더 빨리 소진되어 허용 prefix가 짧아질 수 있다. 매번 미세한 동작만 내보내고 제자리에서 재계획하는 상황도 다룬다. 첫 step부터 translation의 순변위와 rotation의 누적 회전, 그리퍼 전환을 합쳐 일정한 움직임이 처음 생기는 길이를 구하고 이를 실행 길이의 하한으로 쓴다. Mismatch evidence가 강할 때는 하한을 완화해 다음 관측을 더 빨리 받을 수 있게 한다. 최종 execution horizon은 적용할 하한을 반영하되 최소 1 step, 최대 예측 길이 안에 든다. 일단 길이를 선택한 뒤에는 proprioception에 따라 내부 상태를 계속 갱신하면서 0번 후보의 해당 구간을 끝까지 실행한다. 새 evidence가 길이를 바꾸는 시점은 그다음 replanning이다. [실행 길이, Eqs. 6–7][horizon] · [온라인 실행 절차][algorithm]

### 검은 그릇을 다시 보러 간 시점

Figure 5의 IGAC는 최초 45 control step 동안 3–9 step짜리 prefix를 선택했다. Step 45에서 mismatch evidence가 0.96까지 올라가자 IGAC는 네 번 연속으로 두 step씩 실행했다. 네 결정이 차지한 시간은 총 8 control step이고, 그 사이 policy는 접근 결과를 반복해서 관측할 기회를 얻는다. Step 53에서 evidence가 0.10으로 내려가자 네 step을 다시 한꺼번에 실행했다. 그릇을 접시에 올려 과제를 마친 때는 step 90이었다. 같은 초기 배치에서 평소 16 step씩 실행하는 원래 policy는 step 220에도 과제를 끝내지 못했다. 이 그림에서 확인할 수 있는 것은 각 결정 당시의 evidence와 선택된 길이, 그리고 마지막 배치다. Step 45에서 실제로 어떤 접촉 오류가 있었는지에 대한 정답 label은 제시되지 않는다. [실행 과정 비교, §4.1.4][bowl-sequence] · [Fig. 5][bowl]

{% assign bowl_figure = page.figures[1] %}{% include paper-figure.html figure=bowl_figure lang="ko" %}

## 검증 결과

실물에서는 AgileX PiPER 팔로 과제당 시연 45개를 수집했다. 이 자료로 GR00T N1.5를 H100에서 20,000 step fine-tuning한 뒤 가중치를 고정해 모든 방법을 비교했다. 장비 설명에 Hikvision 1080p 고정 초점 카메라가 나오고, 파지 사진에는 외부와 손목 두 시점이 표시된다. 세 tabletop 과제는 종이컵 쌓기, 바나나를 접시에 놓기, 큐브 쌓기다. 방법마다 각 과제를 20회 수행했다. 아래 표는 Table 4의 success rate를 이 공통 분모를 이용해 성공 횟수로 환산한 값이다. [실물 장비와 과제, §4.2][physical] · [Table 4][real-table]

| 실물 과제 | 원래 고정 길이 | AAC | AutoHorizon | IGAC |
| --- | ---: | ---: | ---: | ---: |
| 종이컵 쌓기 | 11/20 | 16/20 | 15/20 | 16/20 |
| 바나나를 접시에 놓기 | 15/20 | 16/20 | 17/20 | 17/20 |
| 큐브 쌓기 | 13/20 | 14/20 | 15/20 | 15/20 |
| 합계 | 39/60 (65.0%) | 46/60 (76.7%) | 47/60 (78.3%) | 48/60 (80.0%) |

원래 policy와 IGAC를 비교하면 컵에서 다섯 번, 바나나와 큐브에서 두 번씩 더 성공했다. 총 60회에서 성공 9회가 늘어 15%p 차이다. AutoHorizon과 비교하면 성공 횟수 차이는 컵에서 더 성공한 한 번이 전부이고 바나나와 큐브에서는 동률이었다. 이 두 비교는 서로 다른 질문에 답한다. 원래 policy 대비 결과는 고정 길이 설정에 적응형 실행 절차 전체를 도입한 효과를 보여준다. AutoHorizon은 이미 action self-attention을 이용해 실행 길이를 조정하고, AAC도 후보의 entropy를 보고 길이를 바꾼다. 긴 구간을 끊어 볼 기회가 이미 있는 방법과 비교하면 실물에서 추가로 관찰된 차이는 작다. Figure 8에서 원래 policy는 바나나 끝을, IGAC는 가운데를 잡는다. 두 사진은 실제로 파지 위치가 달라진 사례이며, 20회 전체에서 몇 번 접시까지 옮겼는지는 Table 4에서 확인할 수 있다. [기존 적응 방법, §2.1][related] · [실물 결과, Table 4][real-table] · [바나나 파지, Fig. 8][banana]

{% assign banana_figure = page.figures[2] %}{% include paper-figure.html figure=banana_figure lang="ko" %}

### Benchmark와 backbone에 따라 달라지는 비교

LIBERO는 네 suite에 각각 과제 열 개가 있고 저자는 과제당 50 episode를 평가했다. 평가에는 초기 상태 index 0–49를 쓰고 이 중 40–49는 개발 상태로도 사용했다. 개발에 쓴 index가 보고된 평가 구간에 포함된다는 점까지 고려해 수치를 읽을 수 있다. GR00T N1.5의 가중치를 유지했을 때 기본 16-step horizon은 평균 90.9%, 고정 길이 중 평균이 가장 높은 8-step은 91.9%, AAC는 92.6%, IGAC는 93.2%였다. RoboCasa는 주방 조작 24과제를 과제당 100 episode씩 평가하고 깨끗한 개발 episode로 일부 통계를 다시 보정했다. 여기서는 기본 policy가 57.6%, IGAC가 61.9%였고 AutoHorizon은 62.1%였다. LIBERO 평균에는 네 suite에 같은 비중을 주고, RoboCasa 평균에는 각 과제군에 속한 과제 수만큼 가중치를 준다. [평가 조건][setup] · [과제군별 결과, Table 1][sim-table]

기반 모델이 바뀌면 남아 있는 개선 폭도 달라진다. 공식 π0.5 LIBERO checkpoint는 열 동작을 예측해 기본적으로 다섯 동작을 실행한다. 원래 policy는 96.3%, IGAC를 적용하면 97.0%, AutoHorizon은 96.9%였다. 물체를 X축으로 옮긴 LIBERO-Pro에서는 세 변형 중 가장 큰 위치 변화에서 GR00T의 모든 방법이 0%였다. 같은 위치 변화에서 π0.5의 원래 policy는 9.5%, IGAC는 11.0%였다. 이 경우에는 언제 다시 볼지 조정하는 것과 더불어 기반 policy가 이동한 물체에 유효한 동작을 생성하는지도 성적을 좌우한다. [Backbone별 LIBERO, Table 3][pi-table] · [위치 변화, Table 2][shift-table]

로봇이 다음 추론을 기다려야 한다면 control step 수와 실제 대기 시간도 각각 살펴야 한다. H100에서 GR00T N1.5 단일 추론은 69.0 ms, 후보 열 개를 생성하는 IGAC는 177.5 ms였다. 현재 구현은 replanning 때 손목 영상을 별도로 encoding하고 상태 추정도 수행한다. LIBERO-Spatial에서 IGAC는 episode당 평균 21.3회 policy를 호출했고, 고정 길이 4와 12에서는 각각 28.8회와 9.7회였다. 짧은 prefix가 끝나면 로봇 동작 수 기준으로는 다음 관측을 일찍 받는다. episode를 시작해 과제를 마칠 때까지의 실제 시간에는 그다음 호출 한 번을 기다리는 지연도 들어간다. [추론 비용, §4.1.5][cost]

## 추가 분석

같은 관측에서 뽑은 후보가 모두 비슷해도 그리퍼는 방금 내린 결정이 물체에 어떤 결과를 냈는지 알려줄 수 있다. 저자가 선택한 LIBERO episode 112개는 IGAC가 성공하고 원래 16-step policy가 실패한 경우다. 이 중 mismatch evidence가 0.5 이상이 된 것은 30개여서, 나머지 82개의 성공에 이 신호가 얼마나 기여했는지는 실행 시점 그래프만으로 판단하기 어렵다. [이벤트 정렬 분석, Fig. 6][event]

**확인 제안.** 고정한 policy, 초기 상태, sampling seed, 후보 개수, 호출당 연산을 맞추고 mismatch evidence만 0으로 둔 조건과 전체 방법을 비교할 수 있다. 과제 성공 여부와 함께 빈 파지에서 유효한 수정 동작까지 걸린 시간을 기록하면 후보 disagreement만 활용해도 생기는 이득과 실제 물체 반응을 읽는 시점의 효과를 살펴볼 수 있다. [실행 길이 결정식, §3.4][horizon]

[related]: https://arxiv.org/html/2612.16123v1#S2.SS1
[method]: https://arxiv.org/html/2612.16123v1#S3
[sampling]: https://arxiv.org/html/2612.16123v1#S3.SS1
[calibration]: https://arxiv.org/html/2612.16123v1#S3.SS2
[stage]: https://arxiv.org/html/2612.16123v1#S3.SS3
[horizon]: https://arxiv.org/html/2612.16123v1#S3.SS4
[online]: https://arxiv.org/html/2612.16123v1#S3.SS5
[algorithm]: https://arxiv.org/html/2612.16123v1#alg1
[setup]: https://arxiv.org/html/2612.16123v1#S4.SS1.SSS2
[bowl]: https://arxiv.org/html/2612.16123v1#S4.F5
[bowl-sequence]: https://arxiv.org/html/2612.16123v1#S4.SS1.SSS4.Px3
[physical]: https://arxiv.org/html/2612.16123v1#S4.SS2
[real-table]: https://arxiv.org/html/2612.16123v1#S4.T4
[sim-table]: https://arxiv.org/html/2612.16123v1#S4.T1
[pi-table]: https://arxiv.org/html/2612.16123v1#S4.T3
[shift-table]: https://arxiv.org/html/2612.16123v1#S4.T2
[banana]: https://arxiv.org/html/2612.16123v1#S4.F8
[cost]: https://arxiv.org/html/2612.16123v1#S4.SS1.SSS5.Px2
[event]: https://arxiv.org/html/2612.16123v1#S4.F6

### 관련 논문

- [Apexio가 로봇의 움직임을 예측해 재계획하는 시점](/paper/p/2612.13810/)
- [WM-Horizon이 주의 패턴으로 다음 관측 시점을 정하는 방법](/paper/p/2612.24268/)
