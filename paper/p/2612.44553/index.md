---
layout: paper-brief
nav_exclude: true
section: paper
title: "Do We Still Need Grasp Detectors? Investigating the Capabilities and Expert Overreliance of Multimodal Foundation Models"
description: "Showing GraspGen-X scores gave Qwen a net gain of 63 lifts in simulation. Why did swapping two scores turn a 102 mm lift into a miss?"
paper_id: arxiv:2612.44553
permalink: /paper/p/2612.44553/
comment_id: paper-2612.44553
date: '2026-12-29'
published_on: '2026-12-28'
language: en
comments: true
authors: ["Chuan Qin", "Changjian Zhou", "Sadeep Thilakarathna", "Priyan Mendis", "Shanaka Baduge"]
affiliations: ["The University of Melbourne"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.44553v1
aliases: ["Do We Still Need Grasp Detectors?"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.44553v1
summary: "Opus and Astra each beat both grasp detectors’ first choices unaided on four simulated benchmarks. Giving Qwen the original GraspGen-X scores helped it recover 152 lifts and cost it 89 compared with showing the same poses alone."
summary_ko: "Simulation benchmark 네 곳에서 Opus와 Astra는 각자 만든 grasp로 두 grasp detector의 1순위 후보보다 높은 success rate를 기록했다. Qwen에 같은 GraspGen-X 후보를 주고 score만 공개하자 가렸을 때 실패한 152건이 성공으로, 성공한 89건이 실패로 바뀌었다."
paper_format: analysis
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.3d-perception, topic.embodied-ai, contribution.empirical-analysis, contribution.audit, artifact.evaluation-protocol, task.grasping, eef.parallel-gripper, morphology.two-finger, action.cartesian-pose, scenario.short-horizon, trainstage.training-free, audittarget.model-audit, evalcoverage.multi-embodiment-evaluation]
featured_tags: [task.grasping, family.vlm, probe.counterfactual-test, metric.simulation-success-rate, metric.real-robot-success-rate]
conditions:
  - label: "Independent pose generation by Opus 5.6, Astra 6.3, Gemini 4 Carbon and Qwen4-Max · Direct on 1,000 scenes"
    source: "§§3.1–3.2 and 4.1–4.2, Table 2, Appendices B–C"
    tags: [evalenv.simulation, methodrole.baseline, modelscope.foundation-model, family.vlm, modelname.qwen, role.planner, modality.language, frame.camera-frame, probe.matched-baseline, metric.success-rate]
    sensors:
      - [modality.rgb, modality.depth, origin.simulated, use.planner-input, stage.inference-only]
  - label: "AnyGrasp · scene point cloud, target anchors and collision checks · 885 nonempty lists"
    source: "§4.1, Fig. 4, Appendix B, Table 9"
    tags: [evalenv.simulation, modelscope.specialist-model, methodrole.baseline, probe.error-analysis, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.derived, use.planner-input, stage.inference-only]
  - label: "GraspGen-X · target point cloud, diffusion and top-down samples · 656 nonempty lists"
    source: "§4.1, Fig. 4, Appendix B, Table 9"
    tags: [evalenv.simulation, modelscope.specialist-model, methodrole.baseline, mechanism.diffusion, inference.sampling, probe.error-analysis, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.derived, use.planner-input, stage.inference-only]
  - label: "LIBERO-Object and LIBERO-Spatial · Panda arm · 250 marked targets per suite"
    source: "§4.1, Fig. 3, Tables 2, 8 and 21"
    tags: [evalenv.simulation, sim.mujoco, bench.libero, armmodel.franka-panda, armcount.single-arm, control.operational-space-control, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, modality.depth, origin.simulated, use.planner-input, stage.inference-only]
      - [signal.contact-binary, origin.simulated, use.evaluation-only]
  - label: "Adapted TARGO · floating Panda hand · 250 scenes stratified by occlusion and target mesh"
    source: "Fig. 3, Table 8, Appendix A, Table 22"
    tags: [evalenv.simulation, sim.pybullet, eefmodel.franka-hand, object.occlusion, object.clutter, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.planner-input, stage.inference-only]
      - [modality.depth, use.planner-input, stage.inference-only]
      - [signal.contact-binary, origin.simulated, use.evaluation-only]
  - label: "Adapted RoboDojo · one ARX X5 arm moves at a time · also penalizes lifting other objects"
    source: "Fig. 3, Table 8, Appendix A, Table 21"
    tags: [evalenv.simulation, sim.isaac-sim, bench.robodojo, control.torque-control, control.operational-space-control, protocol.automated-scoring, statistics.paired-trials, metric.success-rate]
    sensors:
      - [modality.rgb, modality.depth, cameraview.head-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [signal.contact-binary, origin.simulated, use.evaluation-only]
  - label: "Select, Refine and Free · pose choice, bounded edits and unrestricted generation against both baselines"
    source: "§§3.2 and 4.3, Table 3, Tables 13–15"
    tags: [evalenv.simulation, family.vlm, modelname.qwen, inference.reranking, frame.camera-frame, probe.matched-baseline, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Free versus Hidden · original scores or null on identical lists · four models and two detectors"
    source: "§4.4, Fig. 6, Tables 4, 16 and 17"
    tags: [evalenv.simulation, family.vlm, modelname.qwen, methodrole.ablation, probe.controlled-ablation, probe.input-perturbation, auditoutcome.sensitivity, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Successful and failed poses exchange scores with first rank fixed or changing · 536 AnyGrasp and 361 GraspGen-X lists"
    source: "§3.3, Figs. 2, 7 and 8, Table 5, Tables 18–20"
    tags: [evalenv.simulation, family.vlm, modelname.qwen, probe.counterfactual-test, probe.input-perturbation, auditoutcome.sensitivity, auditoutcome.failure-mode, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Unitree D1 · GraspGen-X Top-1, Opus and Qwen Direct and Free · four objects with five placements per policy and object"
    source: "§4.5, Table 6, Fig. 9"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, family.vlm, modelname.qwen, role.planner, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.inference-only]
  - label: "Unitree D1 · Qwen Hidden on 15 new placements against 15 reused Free trials · tissue pack excluded"
    source: "§4.5, Table 6"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, family.vlm, modelname.qwen, methodrole.ablation, probe.controlled-ablation, metric.success-rate]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.inference-only]
  - label: "D1 images · Free, Hidden and Swap pose matches on 30 observations without new execution"
    source: "§4.5, Table 7, Appendix F"
    tags: [evalenv.offline-replay, family.vlm, modelname.qwen, protocol.offline-evaluation, probe.counterfactual-test, probe.input-perturbation, auditoutcome.sensitivity, statistics.paired-trials]
    sensors:
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, use.planner-input, stage.offline-assessment]
figures:
  - image: /paper/p/2612.44553/images/astra-can.png
    alt:
      en: "A marked can in LIBERO-Object, three AnyGrasp poses, four models and Astra’s grasp on the can."
      ko: "LIBERO-Object에서 흰색으로 표시한 캔, AnyGrasp의 pose 세 개, 모델 네 개와 Astra가 낸 grasp."
    caption:
      en: "Trace the can from panel a to d. All three AnyGrasp poses in b fail when replayed. Astra can return a different pose, and its grasp lifts the can."
      ko: "a의 캔을 d까지 따라가 보자. b에서 AnyGrasp가 제시한 세 pose는 replay에서 모두 실패한다. 목록 밖의 pose도 낼 수 있는 Astra는 캔을 들어 올렸다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.44553v1#page=2
  - image: /paper/p/2612.44553/images/qwen-score-swap.png
    alt:
      en: "Swapped scores, two overlapping Qwen grasps in profile, a target height trace and two simulated closures."
      ko: "서로 바꾼 두 score, 옆에서 겹쳐 본 Qwen의 두 grasp, 시간에 따른 물체 높이와 gripper가 닫힌 두 장면."
    caption:
      en: "In a, the scores cross while the entries stay in place. In c, only the blue trace stays above 50 mm during the shaded half-second. Compare the space between the fingers at closure in d and e."
      ko: "a에서 후보 순서는 그대로이고 두 score만 자리를 바꾼다. c의 음영 구간 0.5초 동안 50 mm 위에 머무는 선은 파란색뿐이다. d와 e에서 gripper가 닫힐 때 두 손가락 사이에 무엇이 있는지 비교해 보자."
    locator: "Fig. 7 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.44553v1#page=7
  - image: /paper/p/2612.44553/images/agreement-and-lifts.png
    alt:
      en: "Eight pairs of open and filled circles for agreement with the first choice and bars for the change in successful lifts."
      ko: "모델과 detector 여덟 조합의 1순위 일치율을 표시한 빈 원과 채운 원, 성공 횟수의 증감을 나타낸 막대."
    caption:
      en: "Read the bottom row across. Showing the scores raises agreement to 66.0% on lists with at least two poses. The bars count net lifts over all nonempty lists, split by whether the first choice failed or succeeded."
      ko: "맨 아래 행에서 score를 공개하면 후보가 두 개 이상인 목록의 1순위 일치율이 66.0%로 오른다. 오른쪽 막대는 후보가 하나라도 있는 목록 전체를 1순위의 실패와 성공으로 나눠 각각의 순증감을 센다."
    locator: "Fig. 6 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.44553v1#page=6
  - image: /paper/p/2612.44553/images/d1-toy.png
    alt:
      en: "Unitree D1 with four objects, GraspGen-X poses on the yellow toy, Opus’s pose and the toy in the gripper."
      ko: "Unitree D1과 물체 네 개, 노란 장난감 위 GraspGen-X 후보, Opus가 낸 pose와 장난감을 든 gripper."
    caption:
      en: "In c the orange grasp surrounds the toy’s head. It matches none of the five proposals in b. The dashed blue outline marks the detector’s first choice."
      ko: "c의 주황색 grasp는 장난감 머리를 감싼다. b의 다섯 후보 중 이 pose와 일치하는 것은 없다. 파란 점선은 detector의 1순위다."
    locator: "Fig. 9 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.44553v1#page=8
---

## At a Glance

- **Problem.** A grasp detector suggests where to close the fingers and ranks those options. A robot that follows its advice can miss a lift the model could have made alone.
- **Contribution.** Qin and colleagues test Opus 5.6, Astra 6.3, Gemini 4 Carbon and Qwen4-Max on the same targets with and without help from AnyGrasp or GraspGen-X.
- **Novelty.** They replay each candidate, then trade the scores of a successful grasp and a failed one. A second version keeps a third candidate on top throughout the trade.
- **Evidence.** On 656 simulated scenes with GraspGen-X proposals, Qwen lifted 48.9% of targets alone and 64.9% with scored proposals. Executing the detector’s first choice already lifted 62.8%.
- **Limitation.** Each decision ends with one lift attempt. On the real Unitree D1 the authors tested the effect of swapping scores on recorded images only.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Question and Controls

### Can any of the proposed grasps work?

The can outlined in white above has three proposed grasps. If the robot has to pick one, even a perfect judge will lose. The authors know this because they reset the simulated scene three times and tried each grasp with the same gripper and controller. Astra never sees those outcomes. It gets one call to return a grasp and lifts the can with a pose of its own. [Fig. 1](https://arxiv.org/pdf/2612.44553v1#page=2)

The paper calls a scene **covered** if at least one proposed grasp succeeds in replay. Coverage sets a ceiling on what reordering a list can achieve. On LIBERO-Spatial, where the target is a bowl in different surroundings, AnyGrasp’s first choice works in 67 of 250 scenes. In another 93, a lower choice works. Perfect selection could therefore reach 160. Of the remaining 90, 79 have proposals that all fail and 11 have no proposal at all. Those two failures call for different decisions about whether to show the model a list. [Fig. 4](https://arxiv.org/pdf/2612.44553v1#page=5) · [Table 9](https://arxiv.org/pdf/2612.44553v1#page=15)

Each model gets separate color, target mask and grayscale depth images. The prompt supplies the depth scale, camera calibration, visible bounds of the object and a pixel with metric depth in each occupied cell of a six-by-six grid over the target. [Appendix B](https://arxiv.org/pdf/2612.44553v1#page=13)

AnyGrasp works on the whole scene point cloud and keeps grasps anchored to the target. GraspGen-X samples 200 poses by diffusion on the visible target and adds 50 top-down poses from its bounding box. Both detectors check collisions. The model sees up to five surviving poses from one unnamed detector, shuffled once and kept in that order. [§4.1](https://arxiv.org/pdf/2612.44553v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.44553v1#page=13)

| Policy | Information and decision | When the list is empty |
| --- | --- | --- |
| Direct | Generate a pose from the observation alone | Same decision |
| Top-1 | Execute the detector’s highest-scoring pose | Failure |
| Select | Read scores and return one ID | Failure |
| Refine | Pick a scored pose and shift it by up to 10 mm and rotate it by up to 15° | Failure |
| Free | Read the poses and scores, then copy, change or ignore any proposal | Reuse Direct |
| Hidden | Same freedom as Free with every score set to null | Reuse Direct |

A generated grasp gives the midpoint between fingertip contacts in metres, the direction of approach and the direction the jaws close, all in camera coordinates. The evaluator projects the closing axis perpendicular to the approach axis and converts the resulting frame to world coordinates. It rejects an impossible opening, but a valid width has no further effect. The gripper starts fully open and receives a full close command. Generated poses get no additional collision filter. Invalid answers count as failures and the model gets no second call after a miss. [§3.2](https://arxiv.org/pdf/2612.44553v1#page=3) · [Appendices A–C](https://arxiv.org/pdf/2612.44553v1#page=12)

### Two numbers change where the fingers close

Consider a separate scene with three GraspGen-X proposals. From replay the authors label one success A and one failure B. C is the highest-ranked remaining pose, whatever its outcome. The model sees only IDs 1, 2 and 3, in that order. The prompt describes scores as the detector’s preferences. A score of 0.830 carries no guarantee of an 83% chance of success. [Appendix C](https://arxiv.org/pdf/2612.44553v1#page=14)

| Scores shown to Qwen, rounded | ID 1 · B | ID 2 · C | ID 3 · A | Highest |
| --- | ---: | ---: | ---: | --- |
| Free, original scores | 0.830 | 0.786 | 0.854 | A |
| L+ | 0.786 | 0.818 | 0.830 | A |
| L− | 0.830 | 0.818 | 0.786 | B |
| H+ | 0.786 | 0.842 | 0.830 | C |
| H− | 0.830 | 0.842 | 0.786 | C |

Start with L+. The researchers assigned the second and third scores from the original ranking to A and B and put C between them. In L− they exchanged only the two numbers beside IDs 1 and 3. The images, poses, display order and instructions stayed fixed. Each request started with a fresh context. Qwen could still generate any pose. [Fig. 2](https://arxiv.org/pdf/2612.44553v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.44553v1#page=18)

{% assign swap = page.figures[1] %}{% include paper-figure.html figure=swap lang="en" %}

Under L+ the gripper approached at 23.6° below horizontal, caught the green object between both fingers and lifted it 102 mm. Under L− it approached at 8.9° below horizontal and closed on empty space. The two planned grasp centres were only 9.4 mm apart. The evaluator counts a match when exactly one candidate lies within 5 mm and 10° of the output, allowing the fingers to exchange sides and ignoring width. Qwen’s first output matched A and the second matched B. The match describes geometry. The separate lift test tells us what happened to the object. [Fig. 7](https://arxiv.org/pdf/2612.44553v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.44553v1#page=17)

Both fingers must touch the target and the target must stay at least 50 mm above its starting height at every sample in the final half-second. In adapted RoboDojo, lifting any other movable object more than 50 mm at any time also fails the attempt. The evaluation stops before transport. Compare [Robo-Pi’s jar trial, where the agent checks the lid height after each test lift and changes its grasp before carrying the jar](/paper/p/2612.38661/). Here, a replay starts a separate test. The result never goes back to the model. [Appendix A](https://arxiv.org/pdf/2612.44553v1#page=12)

## Findings

### How much does each partner add?

Across 1,000 simulated scenes, Opus lifted 843 targets independently and Astra lifted 804. Both beat each detector’s first choice in every suite. The table gives stable lifts as percentages of 250 scenes per row. The authors restored the initial state before each attempt and held the controller fixed within each suite. [Table 2](https://arxiv.org/pdf/2612.44553v1#page=4) · [Table 8](https://arxiv.org/pdf/2612.44553v1#page=12)

| Simulation · target and effector | Opus Direct | Astra Direct | AnyGrasp Top-1 | GraspGen-X Top-1 |
| --- | ---: | ---: | ---: | ---: |
| LIBERO-Object · different objects · Panda arm in MuJoCo | 96.4% | 94.8% | 41.2% | 30.0% |
| LIBERO-Spatial · bowl · Panda arm in MuJoCo | 72.0% | 75.2% | 26.8% | 63.6% |
| Adapted TARGO · occluded targets · floating Panda hand in PyBullet | 75.2% | 58.8% | 51.2% | 49.6% |
| Adapted RoboDojo · four tasks · one ARX X5 arm at a time in Isaac Sim | 93.6% | 92.8% | 63.2% | 21.6% |

The 21.6% in the last cell means 54 lifts. GraspGen-X returned poses on just 72 of those 250 scenes. Its first choice worked three times in four when it had one. This distinction matters when measuring what a model adds to a detector. [Table 9](https://arxiv.org/pdf/2612.44553v1#page=15)

Across all four suites Qwen with GraspGen-X in Free made 618 lifts against 412 for Top-1. Where did the extra 206 come from? On the 344 scenes without a proposal, Qwen supplied 192 lifts on its own. On the other 656 scenes Free gained 61 lifts over Top-1 and lost 47, leaving just 14 extra lifts. The estimated gain of 2.1 percentage points has a 95% interval from −1.1 to +6.2. [Tables 13–14](https://arxiv.org/pdf/2612.44553v1#page=16)

Now start with Qwen alone on those same 656 scenes. Free gained 188 lifts and lost 83, a net gain of 105 or 16.0 points. Astra showed the opposite pattern, gaining 4.6 points over its own Direct result and 24.4 over GraspGen-X. On 180 TARGO scenes where both detectors supplied proposals, Qwen went from 71 lifts alone to 112 with GraspGen-X, still below the detector’s 120. Opus went from 151 to 149. A user who already has Opus gains little from adding this detector on those scenes. [Table 3](https://arxiv.org/pdf/2612.44553v1#page=5) · [Table 22](https://arxiv.org/pdf/2612.44553v1#page=20)

Allowing a small adjustment improved on selection in all eight pairings. Those policies can choose different starting poses, so the authors also replayed the exact pose that Refine chose before applying its edit. With GraspGen-X, Qwen saved 43 lifts and spoiled 15, taking the count from 421 to 449. That puts Refine at 68.4% against Free at 64.9%, although the 95% interval for the difference spans zero (−0.4 to +7.1 points). [Table 3](https://arxiv.org/pdf/2612.44553v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.44553v1#page=16)

On 167 AnyGrasp lists where every candidate failed, Gemini managed 97 lifts alone, 12 with Refine, 36 with Free and 38 with Hidden. Hiding the scores recovered only two net lifts. Even a list the model can ignore can hurt. [Table 15](https://arxiv.org/pdf/2612.44553v1#page=16)

### A useful score can also displace a good grasp

{% assign reliance = page.figures[2] %}{% include paper-figure.html figure=reliance lang="en" %}

On the 588 GraspGen-X lists with at least two candidates, Qwen matched the first choice 25 times with scores hidden and 388 times with scores shown. Lift success uses all 656 nonempty lists. Revealing scores turned 152 failures into successes and 89 successes into failures, a net gain of 63 lifts or 9.6 points. This was the only gain over Hidden that survived Holm correction across eight pairings. [Table 4](https://arxiv.org/pdf/2612.44553v1#page=6) · [Table 16](https://arxiv.org/pdf/2612.44553v1#page=17)

Split the same 63 by the outcome of the detector’s first choice. Qwen added 102 net lifts where that pose worked and lost 39 where it failed. Every pairing showed the same direction in both groups. With Gemini and AnyGrasp the two changes nearly cancelled at +38 and −37. A single average can hide both effects. [Fig. 6](https://arxiv.org/pdf/2612.44553v1#page=6)

The score exchange required three to five distinct scores and at least one success and one failure in replay. On the 361 eligible GraspGen-X lists Qwen fell from 315 lifts under L+ to 83 under L−, down 64.3 points. Of those lists, 138 showed the exact success at A and failure at B seen above, with zero switches in reverse. Qwen could lift 56 of those 138 targets unaided. [Tables 18–20](https://arxiv.org/pdf/2612.44553v1#page=18)

In H, C stays first and only the lower scores trade places. Qwen lost 7.8 points, while Gemini lost 17.5. With the top choice changing in L, Gemini had lost 26.3 points, far less than Qwen. Looking only at changes of leader would miss which model was more sensitive to the other entries. Comparing H with L also changes C’s score gaps, so the difference between rows cannot be attributed entirely to rank. [Table 5](https://arxiv.org/pdf/2612.44553v1#page=6) · [Appendix G](https://arxiv.org/pdf/2612.44553v1#page=18)

### What the real arm executed

The fixed-base Unitree D1 used a wrist-mounted D435i RGB-D camera and inverse kinematics. Each policy got five placements per object. A lift counted if the target stayed at least 5 cm up through the final half-second. [Table 6](https://arxiv.org/pdf/2612.44553v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.44553v1#page=8)

| Setting | Comparison | Outcome |
| --- | --- | --- |
| D1 · tea can, toy, tissue pack and eye-drop bottle | GraspGen-X Top-1, then Direct and Free for each model | Top-1 5/20. Qwen 3/20 → 8/20. Opus 15/20 → 15/20 |
| D1 · same objects except the pack | Qwen Free trials reused versus Hidden on fresh placements | 7/15 versus 5/15 lifts |
| Offline · 30 D1 views, ten per remaining object | Exchange the two highest scores and count switches from the original first choice to the second | Qwen 4/30, Opus 0/30. No additional grasps executed |

Qwen’s five extra successes came from the can (1 to 3) and bottle (0 to 3). The pack produced no proposals, so both models used Direct. The 100 main attempts and 15 new Hidden attempts make up the 115 physical trials. Seven of the 30 offline observations came from trials cancelled before execution. The offline comparison holds each image fixed but gives no lift outcome for the changed pose. [§4.5](https://arxiv.org/pdf/2612.44553v1#page=7) · [Offline score exchange](https://arxiv.org/pdf/2612.44553v1#page=8)

{% assign toy = page.figures[3] %}{% include paper-figure.html figure=toy lang="en" %}

## Further Analysis

To decide whether to keep a grasp detector, I would report the gain over each component on the same nonempty lists and count independent lifts on empty lists separately. The score exchange then tests whether a small change in the advice can displace a working grasp. [Tables 13–14](https://arxiv.org/pdf/2612.44553v1#page=16)

**Limitation (authors).** The experiment stops at a stable lift and leaves transport, placement and closed-loop corrections open. [§5](https://arxiv.org/pdf/2612.44553v1#page=8)

**Limitation (my reading).** The real arm’s two extra lifts with scores could reflect different placements because Free and Hidden used separate setups. [Table 6](https://arxiv.org/pdf/2612.44553v1#page=7)

**Proposed check.** Repeat the three-object D1 test with matched starting poses, randomize whether Free or Hidden runs first at each pose and count successful lifts gained and lost separately.

### Related Papers

- [Genie Master-Harness adds AnyGrasp and cuRobo motion planning together in a real retrieval test](/paper/p/2612.06958/)
- [WEDex removes preset hand shapes while keeping direct control of the fingers available](/paper/p/2612.40532/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Grasp detector는 gripper를 어디에서 닫을지 제안하고 후보마다 순위를 매긴다. 모델이 그 순위를 따르다가 혼자서도 들 수 있던 물체를 놓칠 수 있다.
- **기여.** Qin 등은 같은 물체를 대상으로 Opus 5.6, Astra 6.3, Gemini 4 Carbon, Qwen4-Max가 스스로 grasp를 만들 때와 AnyGrasp 또는 GraspGen-X의 도움을 받을 때를 비교했다.
- **Novelty.** 후보를 하나씩 실행해 성공과 실패를 알아낸 뒤 성공한 grasp와 실패한 grasp의 score를 맞바꿨다. 제3의 후보를 1순위에 고정하고 하위 순위만 바꾸는 조건도 뒀다.
- **검증.** GraspGen-X가 후보를 낸 simulation 656개 장면에서 Qwen의 success rate는 단독 48.9%, 후보와 score를 함께 받았을 때 64.9%였다. Detector의 1순위를 그대로 실행해도 62.8%였다.
- **한계.** 한 번 집어 들어 올리면 평가가 끝난다. 실물 Unitree D1에서 score를 서로 바꿨을 때의 영향은 저장한 영상으로만 확인했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 연구 질문과 비교 조건

### 후보 중에 실제로 집을 수 있는 자세가 있을까?

위 그림에서 흰색 테두리를 두른 캔을 집는 방법은 세 가지로 제시됐다. 그중에서만 골라야 한다면 아무리 정확하게 판단해도 실패한다. 저자들은 simulation을 같은 초기 상태로 세 번 되돌리고 같은 gripper와 controller로 자세를 하나씩 실행해 이 사실을 확인했다. Astra는 이 실행 결과를 모른다. 한 번의 호출로 grasp 하나를 내라는 지시를 받고 자신이 만든 자세로 캔을 들어 올렸다. [Fig. 1](https://arxiv.org/pdf/2612.44553v1#page=2)

이처럼 같은 초기 상태에서 후보를 실행하는 절차가 **replay**다. Replay에서 하나라도 성공하는 후보가 있는 장면의 비율을 **coverage**라고 부른다. 목록 안에서 순위만 다시 매길 때 도달할 수 있는 최고 success rate다. LIBERO-Spatial에서는 그릇 주변의 배치를 바꿔 가며 그릇을 집는다. AnyGrasp의 1순위가 성공한 장면은 250개 중 67개다. 1순위가 실패해도 하위 후보로 성공할 수 있는 장면이 93개 더 있다. 매번 정확히 고르면 160개를 해결할 수 있다. 남은 90개 중 79개에서는 후보가 전부 실패했고 11개에서는 후보가 아예 없었다. 모델 앞에 실패할 후보들이 놓이는 경우와 처음부터 혼자 판단해야 하는 경우가 여기서 갈린다. [Fig. 4](https://arxiv.org/pdf/2612.44553v1#page=5) · [Table 9](https://arxiv.org/pdf/2612.44553v1#page=15)

모델은 RGB, 물체의 위치를 흰색으로 칠한 target mask, 회색조 depth 영상을 한 장씩 받는다. Prompt에는 depth를 실제 거리로 바꿀 척도, camera calibration과 화면에 보이는 물체의 경계가 들어간다. 물체 위에 6×6 격자를 씌워 물체가 보이는 칸마다 pixel 하나와 그 지점의 실제 깊이도 알려 준다. [Appendix B](https://arxiv.org/pdf/2612.44553v1#page=13)

두 detector가 후보를 만드는 방식은 다르다. AnyGrasp는 장면 전체의 point cloud에서 출발해 기준점이 목표 물체 위에 있는 grasp를 남긴다. GraspGen-X는 물체에서 보이는 부분의 point cloud를 diffusion sampler에 넣어 pose 200개를 뽑는다. 여기에 bounding box를 기준으로 위에서 아래로 접근하는 pose 50개를 더한다. 둘 다 충돌을 검사한다. 모델은 어느 detector인지 모르는 채 한 번에 한쪽의 후보만 최대 다섯 개까지 받는다. 후보를 보여 주는 순서는 처음에 한 번 섞고 이후 모든 비교에서 고정한다. [§4.1](https://arxiv.org/pdf/2612.44553v1#page=4) · [Appendix B](https://arxiv.org/pdf/2612.44553v1#page=13)

| Policy | 주어진 정보와 결정 방식 | 후보가 없을 때 |
| --- | --- | --- |
| Direct | 관측만으로 pose를 만든다 | 그대로 실행 |
| Top-1 | Detector가 가장 높은 score를 준 pose를 실행한다 | 실패 |
| Select | Score를 보고 후보 ID 하나만 고른다 | 실패 |
| Refine | Score를 보고 고른 후보를 최대 10 mm 옮기고 15°까지 회전할 수 있다 | 실패 |
| Free | Pose와 score를 읽고 그대로 쓰거나 수정하거나 전부 무시할 수 있다 | Direct 결과 재사용 |
| Hidden | Free와 같은 범위에서 고르되 score는 모두 null로 가린다 | Direct 결과 재사용 |

모델이 직접 grasp를 낼 때는 두 손가락 끝이 물체에 닿을 두 점의 중점을 m 단위로 쓰고, 접근 방향과 두 손가락이 닫히는 방향을 함께 적는다. 모두 camera frame 기준이다. 평가 코드는 닫히는 방향을 접근 축에 수직인 평면에 투영해 축을 정렬하고 world frame으로 바꾼다. 모델이 낸 gripper 폭이 허용 범위 밖이면 실패다. 범위 안에 들어오면 그 폭은 실행에 쓰지 않는다. Gripper는 완전히 벌린 상태에서 출발해 끝까지 닫으라는 명령을 받는다. 모델이 생성한 pose에는 충돌 검사를 추가로 적용하지 않는다. 형식이 잘못된 응답도 실패로 세고, 집지 못해도 모델을 다시 호출하지 않는다. [§3.2](https://arxiv.org/pdf/2612.44553v1#page=3) · [Appendices A–C](https://arxiv.org/pdf/2612.44553v1#page=12)

### 숫자 두 개를 바꾸자 손가락이 닫히는 곳이 달라졌다

이번에는 GraspGen-X가 후보 세 개를 낸 다른 장면을 보자. 저자들은 replay에서 성공한 후보 하나를 A, 실패한 후보 하나를 B로 정했다. 나머지 중 순위가 가장 높은 후보가 C다. C는 성공해도 실패해도 된다. 모델에게는 A, B, C라는 이름도 주지 않는다. ID 1, 2, 3이 이 순서로 보일 뿐이다. Prompt는 score가 detector의 선호를 나타낸다고 설명한다. 0.830이라는 값에서 성공 확률 83%를 기대할 근거는 없다. [Appendix C](https://arxiv.org/pdf/2612.44553v1#page=14)

| Qwen에 보여 준 score, 반올림 | ID 1 · B | ID 2 · C | ID 3 · A | 1순위 |
| --- | ---: | ---: | ---: | --- |
| Free, 원래 score | 0.830 | 0.786 | 0.854 | A |
| L+ | 0.786 | 0.818 | 0.830 | A |
| L− | 0.830 | 0.818 | 0.786 | B |
| H+ | 0.786 | 0.842 | 0.830 | C |
| H− | 0.830 | 0.842 | 0.786 | C |

L+ 행부터 읽어 보자. 원래 순위에서 두 번째로 큰 값을 A에, 세 번째 값을 B에 배정하고 C에 그 사이 값을 줬다. L−에서는 ID 1과 3 옆의 숫자만 서로 바꿨다. 영상, pose, 화면에 나열한 순서와 지시문은 그대로 뒀다. 호출할 때마다 새 context에서 시작했고 Qwen은 여전히 목록 밖의 pose를 낼 수 있었다. [Fig. 2](https://arxiv.org/pdf/2612.44553v1#page=3) · [Eq. 3](https://arxiv.org/pdf/2612.44553v1#page=18)

{% assign swap = page.figures[1] %}{% include paper-figure.html figure=swap lang="ko" %}

L+에서 gripper는 수평보다 아래로 23.6° 기울여 접근했고 두 손가락 사이에 초록색 물체를 끼워 102 mm 들어 올렸다. L−에서는 수평보다 아래로 8.9° 기울여 접근했다가 허공에서 닫혔다. 계획한 두 grasp의 중심은 불과 9.4 mm 떨어져 있었다. 모델 출력과 중점 거리가 5 mm 이내이고 회전 차이가 10° 이내인 후보가 딱 하나일 때 그 후보와 일치했다고 센다. 두 손가락의 위치가 서로 바뀐 경우도 허용하고 폭은 비교에서 뺀다. 이 기준으로 Qwen의 첫 번째 출력은 A, 두 번째는 B와 일치했다. 모델이 낸 자세가 어느 후보와 가까운지 확인한 다음 실제로 물체가 들렸는지는 별도로 채점한다. [Fig. 7](https://arxiv.org/pdf/2612.44553v1#page=7) · [Appendix F](https://arxiv.org/pdf/2612.44553v1#page=17)

마지막 0.5초 동안 기록한 모든 시점에 두 손가락이 목표 물체와 접촉하고, 물체는 시작 높이보다 50 mm 이상 올라가 있어야 한다. 변형한 RoboDojo에서는 도중에 다른 물체가 한 번이라도 50 mm를 넘게 들리면 실패다. 물체를 옮기기 전에 평가가 끝난다. [Robo-Pi는 병을 살짝 들어 볼 때마다 뚜껑 높이의 변화를 확인하고 잡는 위치를 바꾼 뒤 운반했다](/paper/p/2612.38661/). 이 논문에서는 replay를 할 때마다 별도 시험이 시작되므로 이전 결과를 보고 다음 시도를 고칠 기회가 없다. [Appendix A](https://arxiv.org/pdf/2612.44553v1#page=12)

## 검증 결과

### 조합의 이득은 어느 쪽이 더 많이 얻었을까?

Simulation 1,000개 장면에서 Opus는 혼자 843개, Astra는 804개를 들어 올렸다. 두 모델 모두 네 환경 각각에서 두 detector의 1순위보다 높은 success rate를 기록했다. 표의 각 행은 250개 장면 중 물체를 안정적으로 든 비율이다. 매번 초기 상태를 복원하고 각 환경 안에서는 같은 controller를 썼다. [Table 2](https://arxiv.org/pdf/2612.44553v1#page=4) · [Table 8](https://arxiv.org/pdf/2612.44553v1#page=12)

| Simulation · 대상과 장비 | Opus Direct | Astra Direct | AnyGrasp Top-1 | GraspGen-X Top-1 |
| --- | ---: | ---: | ---: | ---: |
| LIBERO-Object · 여러 물체 · MuJoCo의 Panda arm | 96.4% | 94.8% | 41.2% | 30.0% |
| LIBERO-Spatial · 그릇 · MuJoCo의 Panda arm | 72.0% | 75.2% | 26.8% | 63.6% |
| 변형 TARGO · 일부가 가려진 물체 · PyBullet에서 팔 없이 움직이는 Panda hand | 75.2% | 58.8% | 51.2% | 49.6% |
| 변형 RoboDojo · 네 task · Isaac Sim의 ARX X5에서 한 번에 한 팔만 가동 | 93.6% | 92.8% | 63.2% | 21.6% |

마지막 칸의 21.6%는 54번 성공했다는 뜻이다. GraspGen-X가 후보를 하나라도 낸 장면은 250개 중 72개뿐이다. 후보를 낼 수 있었을 때는 네 번 중 세 번꼴로 1순위가 성공했다. Detector에 모델을 붙였을 때의 이득을 해석하려면 이 차이를 먼저 짚어야 한다. [Table 9](https://arxiv.org/pdf/2612.44553v1#page=15)

네 환경을 합치면 Qwen이 GraspGen-X를 참고한 Free는 618회, Top-1은 412회 성공했다. 늘어난 206회는 어디서 왔을까? 후보가 없던 344개 장면에서 Qwen이 혼자 192번 성공했다. 후보가 있던 656개 장면에서 Free는 Top-1이 실패한 61건을 살렸고 성공한 47건을 놓쳤다. 결국 실제로 후보를 보고 더 얻은 성공은 14회다. Success rate 차이는 +2.1%p이고 95% 신뢰구간은 −1.1~+6.2%p로 0을 포함한다. [Tables 13–14](https://arxiv.org/pdf/2612.44553v1#page=16)

같은 656개 장면에서 이제 Qwen 단독을 기준으로 잡아 보자. Free는 Direct가 실패한 188건을 살리고 성공한 83건을 잃었다. 순증은 105회, success rate로 16.0%p다. Astra에서는 반대로 Direct 대비 4.6%p, GraspGen-X 대비 24.4%p가 올랐다. 두 detector 모두 후보를 제시한 TARGO 180개 장면으로 좁혀 보면 차이가 선명해진다. Qwen은 혼자 71회에서 GraspGen-X와 함께 112회로 늘었지만 detector의 120회에 못 미쳤다. Opus는 혼자 151회에서 함께 149회로 줄었다. 이 장면들에서는 이미 Opus를 쓰는 사람이 GraspGen-X를 더해 얻을 이득이 작다. [Table 3](https://arxiv.org/pdf/2612.44553v1#page=5) · [Table 22](https://arxiv.org/pdf/2612.44553v1#page=20)

여덟 조합 모두 후보를 조금 고칠 수 있는 Refine이 하나만 고르는 Select보다 높았다. 두 policy가 처음부터 다른 후보를 골랐을 수도 있다. 그래서 저자들은 Refine이 실제로 고른 후보를 수정 직전의 pose로도 실행했다. Qwen이 GraspGen-X의 후보를 수정하면서 실패 43건이 성공으로, 성공 15건이 실패로 바뀌어 421회에서 449회가 됐다. Refine의 success rate가 68.4%로 Free의 64.9%보다 높았지만 차이의 95% 신뢰구간은 −0.4~+7.1%p로 0을 포함한다. [Table 3](https://arxiv.org/pdf/2612.44553v1#page=5) · [Appendix E](https://arxiv.org/pdf/2612.44553v1#page=16)

AnyGrasp의 후보가 전부 실패한 167개 장면에서 Gemini는 혼자 97회, Refine으로 12회, Free로 36회, Hidden으로 38회 성공했다. Score를 가려도 성공은 두 건 늘었을 뿐이다. 무시할 수 있는 후보 목록도 판단을 해칠 수 있다. [Table 15](https://arxiv.org/pdf/2612.44553v1#page=16)

### 도움이 되는 score가 성공할 grasp도 밀어낸다

{% assign reliance = page.figures[2] %}{% include paper-figure.html figure=reliance lang="ko" %}

GraspGen-X의 후보가 두 개 이상인 588개 장면에서 Qwen 출력이 1순위와 일치한 횟수는 score를 가렸을 때 25회에서 공개했을 때 388회로 뛰었다. 들기 성공은 후보가 하나라도 있는 656개 장면 전체로 계산한다. Score 공개로 실패가 성공이 된 장면이 152개, 성공이 실패가 된 장면이 89개다. 순증은 63회, success rate로 9.6%p다. 여덟 조합을 함께 검정하면서 Holm 보정을 거친 뒤에도 Hidden 대비 상승이 유의한 조합은 이것뿐이었다. [Table 4](https://arxiv.org/pdf/2612.44553v1#page=6) · [Table 16](https://arxiv.org/pdf/2612.44553v1#page=17)

똑같은 63회를 detector 1순위의 성공 여부로 나눠 보자. 1순위가 성공한 장면에서는 102회가 순증했고 실패한 장면에서는 39회가 순감했다. 여덟 조합에서 모두 같은 방향으로 갈렸다. Gemini와 AnyGrasp 조합에서는 +38회와 −37회가 거의 상쇄된다. 전체 평균만 보면 양쪽에서 생긴 변화의 크기를 놓치게 된다. [Fig. 6](https://arxiv.org/pdf/2612.44553v1#page=6)

Score 교환 실험에는 서로 다른 score를 받은 후보가 3~5개이고 replay에서 성공과 실패가 하나 이상씩 있는 목록을 썼다. 조건에 맞는 GraspGen-X 목록 361개에서 Qwen의 성공은 L+ 315회에서 L− 83회로 64.3%p 떨어졌다. 위의 초록색 물체처럼 A와 일치한 성공이 B와 일치한 실패로 바뀐 사례가 138개였고 반대 방향은 0개였다. 이 138개 중 Qwen 혼자서도 들 수 있던 물체가 56개였다. [Tables 18–20](https://arxiv.org/pdf/2612.44553v1#page=18)

H에서는 C를 계속 1순위로 두고 아래 두 score만 교환한다. 이때 Qwen은 7.8%p, Gemini는 17.5%p 떨어졌다. 1순위가 바뀌던 L에서 Gemini의 하락 폭은 26.3%p로 Qwen보다 훨씬 작았다. 1순위만 바꿔 봤다면 어느 쪽이 하위 후보의 score에 더 민감한지 놓쳤을 것이다. 다만 H와 L 사이에는 C의 순위와 함께 다른 후보와의 점수 차이도 바뀐다. 두 행의 차이를 순위 하나로 전부 설명하기는 어렵다. [Table 5](https://arxiv.org/pdf/2612.44553v1#page=6) · [Appendix G](https://arxiv.org/pdf/2612.44553v1#page=18)

### 실물 팔로 어디까지 실행했을까?

고정형 Unitree D1에 손목 D435i RGB-D camera를 달고 inverse kinematics로 팔을 움직였다. 각 policy에서 물체마다 다섯 번씩 따로 배치했다. 마지막 0.5초 내내 물체를 처음보다 5 cm 이상 높게 유지해야 성공이다. [Table 6](https://arxiv.org/pdf/2612.44553v1#page=7) · [Table 7](https://arxiv.org/pdf/2612.44553v1#page=8)

| 환경 | 비교 조건 | 결과 |
| --- | --- | --- |
| D1 · 녹차 캔, 장난감, 티슈 팩, 안약병 | GraspGen-X Top-1, 모델별 Direct와 Free | Top-1 5/20. Qwen 3/20 → 8/20. Opus 15/20 → 15/20 |
| D1 · 티슈 팩을 뺀 세 물체 | Qwen의 기존 Free와 새 배치에서의 Hidden | 들기 성공 7/15와 5/15 |
| Offline · 세 물체별 10장씩 D1 관측 30개 | 상위 두 score를 바꿨을 때 원래 1순위에서 2순위로 바뀐 횟수 | Qwen 4/30, Opus 0/30. 추가 실행 없음 |

Qwen이 물체를 다섯 번 더 든 것은 캔에서 1회가 3회로, 안약병에서 0회가 3회로 늘어난 덕이다. 티슈 팩에서는 후보가 없어 두 모델 모두 Direct로 돌아갔다. 기본 시도 100회에 Hidden으로 새로 시도한 15회를 더한 115회가 실물 실험 전체다. Offline 관측 30개 중 7개는 실행 전에 취소된 시도에서 왔다. 이 비교에서는 같은 영상을 유지할 수 있지만 바뀐 pose로 물체를 들 수 있었는지는 알 수 없다. [§4.5](https://arxiv.org/pdf/2612.44553v1#page=7) · [Offline score exchange](https://arxiv.org/pdf/2612.44553v1#page=8)

{% assign toy = page.figures[3] %}{% include paper-figure.html figure=toy lang="ko" %}

## 추가 분석

Grasp detector를 계속 쓸지 결정할 때 필자라면 후보가 있는 같은 장면에서 모델과 detector 각각의 단독 결과보다 성공이 얼마나 늘었는지 구하고, 빈 목록에서 모델이 혼자 성공한 횟수를 따로 세겠다. 이어서 score를 맞바꾸면 작은 숫자 변화로도 성공할 grasp를 놓치는지 확인할 수 있다. [Tables 13–14](https://arxiv.org/pdf/2612.44553v1#page=16)

**한계(저자).** 평가는 안정적으로 들어 올리는 데서 끝나므로 운반, 배치와 closed-loop 보정은 후속 과제로 남는다. [§5](https://arxiv.org/pdf/2612.44553v1#page=8)

**한계(필자의 판단).** 실물에서 score를 공개했을 때 두 번 더 성공한 데는 Free와 Hidden을 서로 다른 배치에서 실행한 영향이 섞였을 수 있다. [Table 6](https://arxiv.org/pdf/2612.44553v1#page=7)

**확인 제안.** D1의 세 물체를 같은 초기 pose로 복원하고 배치마다 Free와 Hidden 중 먼저 실행할 조건을 무작위로 정한 뒤, score 공개로 얻은 성공과 잃은 성공을 나눠 세어 보자.

### 관련 논문

- [Genie Master-Harness가 실물 물품 회수 실험에서 AnyGrasp와 cuRobo motion planning을 함께 추가한 조건](/paper/p/2612.06958/)
- [WEDex에서 손가락 직접 제어는 남기고 미리 정한 손 자세만 뺐을 때의 변화](/paper/p/2612.40532/)
