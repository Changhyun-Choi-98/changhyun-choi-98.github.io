---
layout: paper-brief
nav_exclude: true
section: paper
title: "RobotArena∞ 360: Open-World Robot Evaluation with Simulation-Native Agentic Scoring"
description: "RobotArena∞ 360 scores partial robot progress from simulator state. Its scoring programs matched human preferences on 76.8% of 2,551 pairs from the earlier benchmark."
paper_id: arxiv:2612.15479
permalink: /paper/p/2612.15479/
comment_id: paper-2612.15479
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: [Pang-Chi Lo, Kashu Yamazaki, Yash Jangir, Brian Yang, Yidi Zhang, Katerina Fragkiadaki]
affiliations: [Carnegie Mellon University]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.15479v1
aliases: [RobotArena∞ 360, RobotArena360]
resource_links:
  - {label: Project and rollout replays, url: 'https://robotarena360.github.io/'}
  - {label: Policy leaderboard, url: 'https://robotarena360.github.io/leaderboard/'}
  - {label: Evaluation code, url: 'https://github.com/pcseanlo/RobotArena360'}
  - {label: Digital twin assets, url: 'https://huggingface.co/datasets/pcseanlo/RobotArena360_Assets'}
summary: "A robot can drag a toy to the rim of a bowl and still fail the placement. RobotArena∞ 360 rebuilds DROID scenes and assigns partial credit with state-based programs. On 2,551 pairs from the earlier RobotArena∞, those programs agreed with human preferences 76.8% of the time."
summary_ko: "로봇이 장난감을 그릇 가장자리까지 끌고 가도 배치는 실패할 수 있다. RobotArena∞ 360은 DROID 장면을 복원하고 simulator state로 부분 점수를 계산한다. 이전 RobotArena∞의 rollout 2,551쌍에서 이 채점기가 사람의 선호 순서를 맞힌 비율은 76.8%였다."
paper_format: benchmark
paper_tags: [domain.robotics, topic.robot-learning, topic.robot-manipulation, contribution.benchmark, artifact.benchmark-suite, artifact.evaluation-protocol, transfer.real-to-sim, release.evaluation-code, release.simulator-assets]
featured_tags: [contribution.benchmark, transfer.real-to-sim, protocol.automated-scoring, annotation.preference-label, sim.genesis]
conditions:
  - label: DROID scene reconstruction and physical settling
    source: "§3.1, Appendix A.1–A.5, Algorithms 1–3, Table 3"
    tags: [datasetname.droid, datasource.real-world-data, dataunit.scene, transfer.real-to-sim, sim.genesis, topic.3d-perception, modelname.dinov2, modality.rgb, object.rigid-object, dataquality.calibration]
  - label: Six DROID-finetuned policies on 20 simulated Franka FR3 tasks
    source: "§4.1–4.2, Fig. 3, Appendix B, Tables 2–4"
    tags: [evalenv.simulation, sim.genesis, family.vla, modelname.pi0-5, modelname.pi0-fast, modelname.gr00t-n1-7, modelname.cosmos, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, eef.parallel-gripper, eefmodel.robotiq-2f-85, morphology.two-finger, action.joint-position, action.gripper-command, control.position-control, execution.closed-loop, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.pouring, evalcoverage.multi-task-evaluation, collectionmethod.policy-rollouts, protocol.closed-loop-rollout, protocol.automated-scoring, metric.success-rate, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.simulated, use.policy-input, stage.inference-only]
  - label: Task-specific evaluator authoring and deterministic trajectory scoring
    source: "§3.2, Appendix D.1–D.5, Tables 7–9, Listings 1–2"
    tags: [agent.code-generation, protocol.automated-scoring, annotation.language-instruction, annotation.object-pose, origin.privileged, use.evaluation-only, dataunit.trajectory, metric.task-score, goal.interpretability]
  - label: RobotArena∞ same-task trajectory preferences and absolute human progress ratings
    source: "§4.4, Fig. 6, Appendix D.6 and Table 10"
    tags: [evalenv.human-study, protocol.offline-evaluation, protocol.manual-rating, family.vlm, annotation.preference-label, dataunit.trajectory, collectionmethod.human-annotation, dataquality.annotation-agreement, audittarget.evaluator-audit, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test]
  - label: Fixed PD gains, shadow receivers and asynchronous simulation
    source: "§4.3, Figs. 4–5, Appendix C.1–C.2, Tables 5–6"
    tags: [evalenv.simulation, sim.genesis, probe.controlled-ablation, execution.asynchronous-inference, robust.latency-shift, robust.visual-shift, metric.latency, metric.success-rate, metric.task-score, statistics.confidence-interval]
figures:
  - image: /paper/p/2612.15479/images/figure-2-world-and-scoring.webp
    alt:
      en: "Figure 2 shows how a reference photo becomes a digital twin and how a separate program scores moving a bottle to the left."
      ko: "Figure 2의 왼쪽은 사진에서 digital twin을 만드는 단계, 오른쪽은 병을 탁자 왼쪽에 두는 과제의 채점 과정이다."
    caption:
      en: "Follow the two halves separately. The left builds objects and a support surface where the robot can act. On the right, the bottle instruction gives rise to five weighted stages and a four-part placement check. The 0.35 shown is an example progress value."
      ko: "왼쪽은 로봇이 접촉할 물체와 지지면을 만드는 과정이다. 오른쪽은 병 옮기기 지시에서 다섯 단계의 가중치와 배치를 판단할 네 조건을 만든다. 0.35는 그림에 표시된 progress score의 예시다."
    locator: "Fig. 2, PDF p. 4"
    source: "https://arxiv.org/pdf/2612.15479v1#page=4"
  - image: /paper/p/2612.15479/images/figure-3-policy-traces.webp
    alt:
      en: "Figure 3 compares six policies and four trajectories in the toy-and-bowl scene. Two finish the placement and the two failures reach different stages."
      ko: "Figure 3은 여섯 policy의 결과와 같은 장난감·그릇 과제에서 나온 네 trajectory를 보여준다. 두 번은 배치에 성공하고 두 번은 서로 다른 단계에서 멈춘다."
    caption:
      en: "Panel a reports success rate, mean progress and tasks with a success. In panels b–e the yellow curve is progress. The failed π0-FAST rollout moves the toy to the rim and earns 0.57. GR00T N1.7 approaches the toy and earns 0.16."
      ko: "패널 a는 success rate, 평균 progress, 한 번이라도 성공한 과제 수를 표시한다. b–e의 노란 선은 progress다. π0-FAST는 장난감을 그릇 가장자리까지 옮겨 0.57을, GR00T N1.7은 접근 단계에서 0.16을 받았다."
    locator: "Fig. 3, PDF p. 8"
    source: "https://arxiv.org/pdf/2612.15479v1#page=8"
---

## At a Glance

- **Problem.** It takes work to rebuild both a manipulation scene and a reliable judge. A video can hide contact, and two failed placements can represent very different behavior.
- **Contribution.** RobotArena∞ 360 turns a reference image, camera calibration and known robot geometry into an interactive scene. A task-specific program grades repeated attempts in that scene.
- **Novelty.** A coding agent binds instruction words to simulated objects and composes geometric milestones. A human checks the success condition before the program is frozen.
- **Evidence.** On 2,551 same-task rollout pairs from the earlier RobotArena∞, the programs reproduced 76.8% of human preferences. A Gemini-based judge given video and state reproduced 68.4%.
- **Limitation.** The new policy benchmark covers 20 mostly rigid-object scenes. Pouring and scrubbing use motion as a proxy for changes to material.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

Consider the instruction to pick up a small bottle and put it on the left side of a table. From the main camera the robot faces the viewer. An evaluator that reads “left” off the image can reward the opposite movement. A second mistake would be to count the instant the bottle crosses the middle of the table, while it is still in the air. In RobotArena∞ 360 the language instruction ultimately becomes a program with a specified frame, destination and duration. Both the table the robot touches and the table against which the program measures the bottle have to be recovered first. [Fig. 2](https://arxiv.org/pdf/2612.15479v1#page=4) · [Appendix D.2, Table 7](https://arxiv.org/pdf/2612.15479v1#page=33)

The visual input is one exterior image from the start of a DROID demonstration. Reconstruction also uses the camera intrinsics and pose and the known robot geometry. Gemini identifies manipulable objects, SAM3 makes masks and SAM3D-Objects turns the object crops into textured meshes. An inpainting model removes the objects, robot and bystanders before a world generator builds a 3D Gaussian background. The Gaussians render the room from new viewpoints. A collision mesh and a fitted horizontal support surface give the objects somewhere to rest. The robot supplies a size reference for monocular depth. The authors fit background pose to the image and then fit scale to geometry because a scene scaled about the camera center can produce the same image. In the toy-and-bowl scene, the first fit put the table 14 cm below the robot base. Scaling the reconstruction by 0.70 brought it to 2.5 cm below the base. [Algorithm 1](https://arxiv.org/pdf/2612.15479v1#page=16) · [Fig. 9](https://arxiv.org/pdf/2612.15479v1#page=21)

An object can also match its silhouette while lying on the wrong face. The layout fitter uses the object mask, estimated dimensions, depth and, where relevant, where the demonstrator's gripper closed. A reviewer model inspects rendered views and the motion after release. A candidate spends 20 steps held upright and 150 steps settling freely. Across 70 objects, mean silhouette overlap after settling rose from 0.299 to 0.774, and the number drifting over 1 cm or tilting over 5° fell from 50 to three. The initial layouts were observed for only 50 steps, so the two instability counts have different observation windows. The bottle scene illustrates the distinction between the two measurements particularly well. Its initial and refined bottle both passed the instability check, while its silhouette overlap improved from 0.45 to 0.86. [Appendix A.2](https://arxiv.org/pdf/2612.15479v1#page=18) · [Table 3](https://arxiv.org/pdf/2612.15479v1#page=26)

Three DROID instructions use custom compositions of the primitive functions. The bottle case is one of them because it couples an explicit pick-up to an absolute destination. In this scene object zero is the only white pill bottle. It begins at a robot-frame y coordinate of −0.215 m, to the right of center. The evaluator fixes left as positive y and sets a target one fifth of the distance from the table centerline toward its left edge. A short leftward nudge that leaves the bottle on the right is therefore insufficient. The authors expose this semantic choice as a parameter and specify a sweep from zero through 0.6 in 0.1 increments. Replaying a trajectory across those thresholds can reveal which verdicts depend on the interpretation of “left side.” During authoring the agent can inspect sample videos, geometry and traces. A human reviews the success condition and can correct it before the same program is applied across rollouts. [Appendix D.1](https://arxiv.org/pdf/2612.15479v1#page=31) · [Appendix D.3](https://arxiv.org/pdf/2612.15479v1#page=34) · [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

The code allocates 0.03 to approach, 0.05 to engagement, 0.15 to a 6 cm lift, 0.20 to entering the target half and 0.57 to placement. Engagement can come from a grasp or from moving the object at least 2 cm while close to it. Once engagement has been established, lift and displacement are separate branches. A push can therefore earn binary success if the bottle reaches the specified left region and stays settled on the table long enough. Listing 2 establishes this possibility. Measuring its frequency would require a set of labeled push-only trials. The final stage depends on displacement. It checks the target region, the bottle's underside near its resting height, its center within the support footprint and its speed after smoothing. A raised bottle traveling across the target fails the height or settlement check. The DROID version requires a gated terminal value of at least 0.9 for 30 consecutive samples at 50 Hz, or 0.6 seconds, to record success. [Table 7](https://arxiv.org/pdf/2612.15479v1#page=33) · [Table 9](https://arxiv.org/pdf/2612.15479v1#page=35) · [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

The program separately tracks how close the trajectory came to each milestone. Past satisfaction of a prerequisite can continue to admit a later stage after the fingers open. The soft channel gives downstream motion some credit when intermediate evidence is weak, using a gate with a floor of 0.25. In the DROID implementation, a successful episode receives 1. A failure receives its best progress sustained across the scoring window, so a one-frame peak can disappear from the episode result. Table 9 matters when reproducing this calculation. The policy benchmark keeps the weights of initially satisfied milestones. The version used for the older, shorter human-rated trajectories removes initially satisfied nonterminal milestones, renormalizes the weights and also admits the final frame's score for a failed episode. [§3.2.2–3.2.3](https://arxiv.org/pdf/2612.15479v1#page=6) · [Appendix D.4](https://arxiv.org/pdf/2612.15479v1#page=34) · [Table 9](https://arxiv.org/pdf/2612.15479v1#page=35)

## What the Benchmark Reveals

Can two graders recover the same preference as a person watching two attempts at the same task? The authors used existing judgments from the earlier RobotArena∞ for this test. Its 70 scenes supply 80 instructions. Each pair compares rollouts of one task from two policies. The authors excluded human “same” votes and retained 2,551 pairs with a majority preference that both graders could score. A grader earns one correct prediction only by strictly ranking the human-preferred rollout higher. If its two predicted scores tie, the pair stays in the denominator and counts as incorrect. The same frozen task specifications are reused when a background is replaced, its colors change or objects exchange starting positions. [Appendix D.6](https://arxiv.org/pdf/2612.15479v1#page=35) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

The comparison gives the video judge access to robot and object state as well. GVL uses Gemini 2.5 Pro and samples 11 evenly spaced frames. It marks the first as zero progress and rates the following ten in sequence. Three independent runs yield a median for each scored frame, then the final 30% of the curve is averaged for the episode. The program instead applies its task predicates to the state trace. On the same 2,551 pairs the state program recovers 76.8% of preferences and GVL recovers 68.4%. The authors report the paired advantage directly as 8.3 percentage points, with a 95% interval of 6.3–10.4 points. The two individual accuracies are displayed to one decimal place. Those estimates describe agreement with the majority ordering. An individual policy's probability of placing a bottle in the correct spot has a different denominator. [Appendix D.6, baseline and results](https://arxiv.org/pdf/2612.15479v1#page=36) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

| Agreement with human preference | All 2,551 pairs, 95% bootstrap interval | Default | New background | Altered background colors | Permuted objects |
| --- | --- | ---: | ---: | ---: | ---: |
| GVL with state and video | 68.4% (66.6–70.2%) | 69.4% | 70.0% | 68.3% | 65.7% |
| Generated state program | 76.8% (75.1–78.4%) | 80.9% | 75.9% | 81.5% | 71.9% |

The gap is largest under altered background colors. Moving objects to one another's positions is harder for both graders and leaves a smaller advantage. Each split favors the generated program in the paired exact McNemar test, with p ≤ 0.006. With human absolute progress ratings the program also has a higher Pearson correlation, 0.88 versus 0.81, and lower mean squared error, 0.045 versus 0.069. A judge could order pairs correctly while consistently assigning scores that were too high. The absolute ratings probe that separate error. Because GVL was also supplied with state, the result supports this combination of a geometric rubric and trajectory aggregation. A comparison holding all other terms fixed would be needed to estimate an individual predicate’s contribution. [Fig. 6](https://arxiv.org/pdf/2612.15479v1#page=10) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

For the policy leaderboard, the unit changes to one simulated robot attempt. Six released DROID-finetuned policies each run six attempts in each of 20 reconstructed environments. The robot is a seven-joint Franka FR3 with a Robotiq 2F-85 parallel gripper in Eden, built on Genesis. Policies receive simulated exterior and wrist RGB, proprioception and the instruction. Cosmos3 gets a second exterior view for its native input format. All send absolute joint-position targets through a shared PD controller. Simulated finger-pad forces act inside the physics engine, where they govern a grasp-stabilizing weld separately from the policy observations. Each episode runs for 1,200 policy actions without early stopping, with a fixed initial scene layout. Equal numbers of attempts make the task-averaged success rates below equal to the pooled fractions. [§4.1](https://arxiv.org/pdf/2612.15479v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.15479v1#page=24) · [Appendix B.2](https://arxiv.org/pdf/2612.15479v1#page=25) · [Table 4](https://arxiv.org/pdf/2612.15479v1#page=26)

| Policy on the simulated FR3 | Successful episodes / 120 | Mean progress, 0–1 | Tasks with any success / 20 |
| --- | ---: | ---: | ---: |
| Cosmos3 | 68/120 | 0.656 | 14/20 |
| MolmoAct-2 | 57/120 | 0.620 | 14/20 |
| Galaxea G0.5 | 41/120 | 0.489 | 11/20 |
| π0.5 | 33/120 | 0.447 | 10/20 |
| GR00T N1.7 | 18/120 | 0.273 | 8/20 |
| π0-FAST | 10/120 | 0.141 | 4/20 |

Cosmos3 and MolmoAct-2 each solved 14 tasks at least once. They differed by eleven successful episodes across 120 attempts per policy. Their task-cluster bootstrap 95% intervals for success are wide, 37.5–75.9% and 29.2–66.7%, respectively. In the toy-and-bowl traces there is another distinction the overall ranking cannot show. π0-FAST drags the toy to the rim and earns 0.57 before failing placement. GR00T N1.7 reaches toward the toy, never secures it and earns 0.16. Both have binary success zero in these particular episodes. [Fig. 3](https://arxiv.org/pdf/2612.15479v1#page=8) · [Authors’ leaderboard data](https://robotarena360.github.io/static/data/leaderboard.json) · [Rollout replays](https://robotarena360.github.io/#results)

{% assign traces = page.figures[1] %}{% include paper-figure.html figure=traces lang="en" %}

The physical response to a command matters even with a fixed scorer. On a separate three-attempt-per-task controller study, the GR00T success rate went from 16.7% under the stock gains to 3.3% with sysid-A and 15.0% with sysid-B. Yet sysid-A gave the best joint-position fit on 22 held-out DROID demonstrations. Its tracking error fell from the stock 91.7 to 77.8 mrad. That test asks how accurately the simulator replays recorded arm motion. The success rate asks whether a policy can finish its tasks with those gains. The authors' runtime repository also has its own defaults, 21 scenes and four episodes per scene, while the separately released asset card describes 22 scenes. The paper's result uses the specified 20-scene, six-attempt protocol. [§4.3](https://arxiv.org/pdf/2612.15479v1#page=9) · [Appendix C.1](https://arxiv.org/pdf/2612.15479v1#page=29) · [Repository README](https://github.com/pcseanlo/RobotArena360/blob/94f694dd998a9ae2aeb378fb4fcb5f61a6b2dd12/README.md) · [Asset card](https://huggingface.co/datasets/pcseanlo/RobotArena360_Assets)

## Further Analysis

A reusable feature of this benchmark is the human-reviewable program that decides which parts of an instruction affect partial credit and which actually gate success. For the bottle task, that distinction lets a reader identify exactly what evidence a successful verdict supplies. [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

**Limitation (authors).** The reconstructed scenes primarily contain rigid objects. Pouring and scrubbing are scored through container pose or brush motion, leaving the amount transferred or material removed unmeasured. [§5](https://arxiv.org/pdf/2612.15479v1#page=11) · [Table 3](https://arxiv.org/pdf/2612.15479v1#page=26) · [Table 8](https://arxiv.org/pdf/2612.15479v1#page=34)

**Proposed check.** Have people label lift-and-place and push-only bottle trajectories that end at matched poses, then compare their judgments with the published verdict and a version that makes lifting a prerequisite. [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

### Related Papers

- [What the Vase Test reveals about impossible goals and flawed checks](/paper/p/2612.17223/)
- [Why XR-Harness rejected a correct plan revision](/paper/p/2612.26417/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 물체가 카메라에 가려지면 영상만으로는 접촉이나 배치를 판단하기 어렵다. 장난감을 그릇 가장자리까지 가져온 경우와 손도 대지 못한 경우가 모두 실패 한 건으로 기록된다.
- **기여.** RobotArena∞ 360은 DROID의 첫 이미지, camera calibration, 알려진 로봇 형상으로 상호작용 가능한 장면을 복원한다. 각 지시에 맞춰 작성한 프로그램으로 여러 policy의 시도를 반복 채점한다.
- **핵심 설계.** Coding agent가 지시 속 대상을 simulator의 물체에 대응시키고 geometric milestone을 구성한다. 사람이 성공 조건을 확인한 뒤 같은 프로그램을 모든 rollout에 적용한다.
- **검증.** 이전 RobotArena∞에서 같은 과제의 시도 두 개를 사람이 비교한 2,551쌍을 사용했다. 사람의 선호 순서와 일치한 비율은 state 기반 프로그램이 76.8%, 영상과 state를 함께 받은 Gemini 기반 채점기가 68.4%였다.
- **한계.** 새 policy benchmark에는 대부분 rigid object를 다루는 20개 장면이 있다. 따르기와 문지르기에서는 실제 물질 변화 대신 용기와 도구의 움직임으로 완료를 판단한다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

작은 병을 집어 탁자 왼쪽에 두라는 지시를 생각해 보자. 정면의 외부 카메라는 로봇을 마주본다. 로봇의 왼쪽으로 옮긴 병은 영상에서 오른쪽으로 움직일 수 있다. 방향만 맞춰도 문제가 남는다. 공중에 든 병이 탁자 중앙을 지나가는 순간과 로봇이 병을 내려놓아 탁자 위에서 멈춘 순간을 어떻게 구별할까? 이 benchmark에서는 왼쪽의 기준 좌표계, 도착 영역, 머물러야 할 시간을 코드로 명시한다. 그 판단이 의미를 가지려면 물체가 접촉하는 탁자의 높이와 경계부터 로봇 좌표계 안에 복원해야 한다. [Fig. 2](https://arxiv.org/pdf/2612.15479v1#page=4) · [부록 D.2, Table 7](https://arxiv.org/pdf/2612.15479v1#page=33)

복원에 쓰는 영상은 DROID 시연 시작 시점의 외부 카메라 RGB 한 장이다. 여기에 카메라 내부 파라미터와 pose, 이미 알려진 로봇 형상이 필요하다. Gemini가 조작할 물체에 bounding box를 붙이면 SAM3가 mask를 얻고, SAM3D-Objects는 잘라낸 물체마다 질감이 있는 3D mesh를 만든다. 물체와 로봇, 사람을 지운 배경 영상에서는 world generator가 3D Gaussian 장면을 생성한다. Gaussian으로는 손목 시점에서 본 방도 그릴 수 있다. 실제로 병을 내려놓으려면 접촉을 처리할 collision mesh와 평평한 지지면이 더 필요하다. 저자들은 영상 특징과 색을 맞춰 배경의 pose를 잡고, 로봇의 알려진 크기로 보정한 depth를 이용해 절대 크기를 맞춘다. 카메라 중심에서 같은 비율로 장면 전체를 줄이면 원래 시점의 사진은 그대로 보이기 때문이다. 장난감과 그릇 장면에서 처음 복원한 탁자는 로봇 베이스보다 14 cm 낮았다. 크기에 0.70을 곱하자 높이 차가 2.5 cm로 줄었다. [Algorithm 1](https://arxiv.org/pdf/2612.15479v1#page=16) · [Fig. 9](https://arxiv.org/pdf/2612.15479v1#page=21)

물체의 윤곽이 사진과 비슷해도 컵을 옆으로 눕혀 놓았거나 바닥에 닿지 않은 채 떠 있을 수 있다. 배치를 보정하는 단계에서는 mask와 추정 크기, depth에 더해 시연 중 gripper가 닫힌 위치와 물체가 놓인 곳의 일치 정도도 살핀다. 후보 배치를 20 step 동안 세워 둔 뒤 150 step 동안 자유롭게 안정시키고, reviewer 모델이 렌더된 시점과 놓여 가는 과정에서 생긴 이동·기울어짐을 점검한다. 20개 장면의 물체 70개에서 안정화 후 silhouette IoU, 즉 사진의 mask와 렌더된 물체 영역의 교집합을 합집합으로 나눈 값은 평균 0.299에서 0.774로 올랐다. 1 cm보다 많이 움직이거나 5°보다 많이 기운 물체는 50개에서 3개로 줄었다. 초기 배치의 관찰 시간은 50 step이라 두 수치의 관찰 창은 다르다. 병 장면은 두 측정이 포착하는 차이를 보여준다. 병은 초기와 보정 후 모두 안정성 기준을 통과했고, 윤곽 IoU는 0.45에서 0.86으로 올랐다. [부록 A.2](https://arxiv.org/pdf/2612.15479v1#page=18) · [Table 3](https://arxiv.org/pdf/2612.15479v1#page=26)

DROID 과제 세 개는 공통 템플릿의 단계 구성을 그대로 따르기 어려워 개별 물리 조건을 직접 조합했다. 집어 올리기와 탁자 위 특정 영역이라는 두 요구가 함께 들어간 병 옮기기가 그중 하나다. 이 과제의 채점 프로그램인 Listing 2에서 물체 0은 장면에 하나뿐인 흰 약병이다. 시작 위치는 로봇 좌표계의 y = −0.215 m로 중앙보다 오른쪽이다. 왼쪽은 y의 양의 방향이다. 도착 기준은 탁자 중앙선에서 왼쪽 가장자리까지 거리의 20% 지점이다. 처음보다 왼쪽으로 조금 옮겼지만 여전히 오른쪽에 있는 병에는 도착 판정이 나지 않는다. 저자들은 이 기준을 0.0부터 0.6까지 0.1 간격으로 바꿔 볼 수 있게 했다. 같은 trajectory에 여러 기준을 적용하면 어느 정도 경계를 바꿔도 결론이 유지되는지 확인할 수 있다. 작성 단계에서는 coding agent가 시연 영상, 물체 형상과 상태 기록을 보고 지시 속 표현을 해석한다. 사람이 성공 조건을 검토하고 필요한 부분을 고친 뒤 채점기를 고정한다. 이후에는 simulator state만 읽으며 rollout마다 별도 모델을 호출할 필요가 없다. [부록 D.1](https://arxiv.org/pdf/2612.15479v1#page=31) · [부록 D.3](https://arxiv.org/pdf/2612.15479v1#page=34) · [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

각 milestone의 가중치는 접근 0.03, 물체를 움직이기 시작한 engagement 0.05, 6 cm 들어 올리기 0.15, 탁자 왼쪽 목표 영역으로 이동하기 0.20, 배치 0.57이다. 로봇이 병을 잡으면 engagement가 성립하고, 가까이 접근해서 병을 2 cm 이상 밀어도 성립할 수 있다. 코드에서 들어 올리기와 목표 영역 진입은 나란히 engagement를 선행 조건으로 삼는다. **들어 올리기는 progress에 반영되지만 최종 단계가 검사하는 선행 조건은 목표 영역 진입이다.** 따라서 병을 밀어서 지정된 왼쪽 영역에 보내고 탁자 위에서 충분히 오래 안정시키면 이진 성공 판정을 받을 수 있다. Listing 2에서 이 가능성을 확인할 수 있다. 실제로 얼마나 자주 일어났는지를 알려면 밀어서만 옮긴 시도에 별도 라벨이 필요하다. 배치 단계에서는 목표 영역, 병 밑면과 원래 안착 높이의 차이, 물체 중심이 지지면 경계 안에 있는지, 속도가 충분히 낮아졌는지를 함께 검사한다. 공중에서 목표 위치를 통과하면 높이나 안정 조건에서 걸린다. DROID판에서는 선행 조건까지 반영한 최종 값이 50 Hz에서 30 sample 연속으로 0.9 이상이어야 한다. 병을 놓은 상태가 0.6초 이어져야 성공으로 기록되는 셈이다. [Table 7](https://arxiv.org/pdf/2612.15479v1#page=33) · [Table 9](https://arxiv.org/pdf/2612.15479v1#page=35) · [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

연속적인 progress는 같은 동작을 더 세밀하게 본다. 각 milestone은 지금 조건이 얼마나 충족됐는지와, 시작 지점에 비해 남은 거리가 얼마나 줄었는지를 추적한다. 선행 조건을 한 번 달성했다면 gripper가 열린 뒤에도 후속 단계가 그 이력을 쓸 수 있다. 선행 단계의 증거가 약해도 뒤에서 실제로 줄어든 거리를 일부 인정하도록 soft gate의 최솟값은 0.25로 둔다. DROID benchmark에서는 성공에 1을 주고, 실패에는 일정 시간 유지한 progress 중 가장 높은 값을 준다. 한 프레임에서만 목표에 닿으면 그 순간의 최고점이 episode 점수에서 빠질 수 있다. 재현할 때는 Table 9의 두 열을 구별할 필요가 있다. DROID판은 첫 상태에서 이미 만족한 단계도 원래 가중치로 남긴다. 사람이 짧은 영상을 평가했던 이전 RobotArena∞용 버전은 처음부터 만족한 비종료 단계를 제외한 뒤 나머지 가중치를 다시 정규화한다. 실패한 시도에는 마지막 프레임의 점수도 후보로 인정한다. [§3.2.2–3.2.3](https://arxiv.org/pdf/2612.15479v1#page=6) · [부록 D.4](https://arxiv.org/pdf/2612.15479v1#page=34) · [Table 9](https://arxiv.org/pdf/2612.15479v1#page=35)

## 벤치마크에서 드러난 차이

두 시도 중 어느 쪽이 과제를 더 잘 수행했는지 사람과 같은 순위를 매길 수 있을까? 연구진은 새로 복원한 20개 장면과는 별도로 이전 RobotArena∞의 사람 평가를 사용했다. 이 자료에는 70개 장면과 80개 지시가 있다. 한 쌍은 같은 과제를 서로 다른 두 policy가 수행한 rollout이다. 사람의 ‘같다’는 표를 제외하고 다수 선호가 정해졌으며 두 채점기 모두 점수를 낼 수 있는 2,551쌍을 남겼다. 사람이 선호한 시도에 더 높은 점수를 줘야 정답이다. 두 시도에 같은 점수를 낸 채점기는 해당 쌍을 분모에 남긴 채 오답을 받는다. 새 배경으로 교체하거나 색을 바꾸거나 물체들의 시작 위치를 맞바꾼 split에서도 같은 장면과 지시는 기존 채점 프로그램을 그대로 쓴다. [부록 D.6](https://arxiv.org/pdf/2612.15479v1#page=35) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

비교 대상인 Generative Value Learning(GVL)에도 영상과 함께 로봇 및 물체의 state를 제공했다. GVL은 Gemini 2.5 Pro에 균등한 간격의 11프레임을 제시한다. 첫 프레임을 progress 0으로 보여주고 나머지 열 프레임에 순차적으로 점수를 매긴다. 독립적으로 세 번 평가한 값에서 프레임별 중앙값을 취한 뒤, 마지막 30% 구간의 평균을 episode 점수로 삼는다. 반대편 채점기는 같은 장면에서 고정된 물리 조건을 state trajectory에 적용한다. 동일한 2,551쌍에서 사람이 선호한 순서를 맞힌 비율은 state 기반 프로그램이 76.8%, GVL이 68.4%였다. 저자들이 보고한 쌍별 차이는 8.3%p이고 95% 구간은 6.3–10.4%p다. 반올림된 두 정확도의 차와 소수 마지막 자리가 다를 수 있다. 여기서 한 건의 정답은 두 영상의 선호 순서를 맞힌 것이다. 병을 올바른 곳에 놓은 실제 episode 수는 따로 세야 한다. [부록 D.6, baseline과 결과](https://arxiv.org/pdf/2612.15479v1#page=36) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

| 사람 선호와 일치한 비율 | 전체 2,551쌍과 95% bootstrap 구간 | 원래 장면 | 배경 교체 | 배경 색상 변경 | 물체 위치 교환 |
| --- | --- | ---: | ---: | ---: | ---: |
| 영상과 state를 받은 GVL | 68.4% (66.6–70.2%) | 69.4% | 70.0% | 68.3% | 65.7% |
| 생성한 state 기반 프로그램 | 76.8% (75.1–78.4%) | 80.9% | 75.9% | 81.5% | 71.9% |

차이가 가장 크게 벌어진 조건은 배경 색상 변경이었다. 물체들이 서로 위치를 바꾸면 두 채점기 모두 정확도가 낮아졌고 둘 사이의 차이도 줄었다. 각 split에서 같은 쌍에 대한 두 채점기의 정오를 비교한 exact McNemar test 결과는 모두 p ≤ 0.006이었다. 사람에게 개별 시도의 절대 progress 점수를 매기게 한 별도 비교에서도 프로그램은 GVL보다 높은 Pearson 상관계수(0.88과 0.81)와 낮은 평균제곱오차(0.045와 0.069)를 보였다. 모든 시도에 점수를 과하게 주면서도 쌍의 순서는 잘 맞힐 수 있어, 절대 점수에서 관찰한 오차와 쌍별 순위 정확도는 서로 다른 질문에 답한다. GVL도 state를 받았으므로 표의 격차는 물리 조건으로 점수를 작성하고 trajectory를 집계하는 방식을 함께 평가한 결과다. 개별 조건의 기여를 추정하려면 다른 항목을 고정한 비교가 필요하다. [Fig. 6](https://arxiv.org/pdf/2612.15479v1#page=10) · [Table 10](https://arxiv.org/pdf/2612.15479v1#page=37)

Policy leaderboard에서 한 건은 가상의 로봇이 시도한 episode 하나다. DROID로 fine-tuning한 공개 policy 여섯 개가 각자 복원 장면 20개에서 여섯 번씩 시도했다. Genesis 기반 Eden simulator에 7축 Franka FR3 한 팔과 Robotiq 2F-85 평행 그리퍼를 사용했다. Policy는 가상의 외부 RGB와 손목 RGB, 로봇 proprioception과 지시문을 받는다. Cosmos3는 원래 입력 형식을 맞추기 위해 반대편 외부 시점을 하나 더 받았다. 모든 policy가 절대 joint-position target을 보내면 같은 PD controller가 제어한다. 손가락 양쪽 pad의 모의 접촉력은 물리 엔진 안에서 사용하며, 여기서는 잡은 물체를 임시로 고정하는 조건을 결정한다. 장면은 고정된 초기 배치에서 시작하며 성공하더라도 episode는 중단하지 않고 1,200번의 policy action까지 실행한다. 과제마다 시도 수가 같아 20개 과제의 평균 success rate는 아래 전체 성공 횟수를 120으로 나눈 값과 같다. [§4.1](https://arxiv.org/pdf/2612.15479v1#page=8) · [Table 2](https://arxiv.org/pdf/2612.15479v1#page=24) · [부록 B.2](https://arxiv.org/pdf/2612.15479v1#page=25) · [Table 4](https://arxiv.org/pdf/2612.15479v1#page=26)

| 가상 FR3에서 실행한 policy | 성공 episode / 120회 | 평균 progress, 0–1 | 한 번이라도 성공한 과제 / 20개 |
| --- | ---: | ---: | ---: |
| Cosmos3 | 68/120 | 0.656 | 14/20 |
| MolmoAct-2 | 57/120 | 0.620 | 14/20 |
| Galaxea G0.5 | 41/120 | 0.489 | 11/20 |
| π0.5 | 33/120 | 0.447 | 10/20 |
| GR00T N1.7 | 18/120 | 0.273 | 8/20 |
| π0-FAST | 10/120 | 0.141 | 4/20 |

Cosmos3와 MolmoAct-2는 한 번이라도 성공한 과제 수가 똑같이 14개다. 각각 120번 시도했을 때 성공한 episode 수는 11회 차이가 난다. 과제 단위로 다시 뽑은 cluster bootstrap에서 두 정책 success rate의 95% 구간은 각각 37.5–75.9%, 29.2–66.7%로 넓다. 한 과제의 영상을 보면 전체 순위표만으로 읽을 수 없는 차이가 드러난다. 장난감을 그릇에 넣는 과제에서 π0-FAST는 장난감을 가장자리까지 끌어와 progress 0.57을 기록한다. GR00T N1.7은 장난감에 다가갔지만 제대로 잡지 못해 0.16에 머문다. 두 영상 모두 binary success는 0이다. 실패를 기록한 뒤에도 무엇을 바꾸면 다음 시도가 나아질지 찾을 단서가 서로 다르다. [Fig. 3](https://arxiv.org/pdf/2612.15479v1#page=8) · [저자 리더보드 수치](https://robotarena360.github.io/static/data/leaderboard.json) · [원본 rollout 영상](https://robotarena360.github.io/#results)

{% assign traces = page.figures[1] %}{% include paper-figure.html figure=traces lang="ko" %}

같은 채점기를 쓰더라도 명령에 대한 로봇의 물리적 응답이 달라지면 success rate가 바뀐다. 과제당 세 번씩 실행한 별도 실험에서는 GR00T가 기본 PD gain에서 16.7%, sysid-A에서 3.3%, sysid-B에서 15.0%를 기록했다. 별도로 분리한 실제 DROID 시연 22개에서 관절 위치를 가장 가깝게 재생한 설정은 sysid-A였다. 기본 gain의 관절 위치 오차 91.7 mrad가 77.8 mrad로 줄었다. 기록된 팔의 움직임을 잘 재현하는지와 그 설정에서 policy가 과제를 끝내는지는 서로 다른 실험으로 판단해야 한다. 공개 자원을 이용할 때도 분모를 확인할 수 있다. 저자 코드 README의 기본 실행은 21개 장면에 각 4회이고, 별도로 공개한 asset card는 22개 장면을 설명한다. 위 표의 수치는 논문에 지정된 20개 장면과 각 6회의 조건에서 나왔다. [§4.3](https://arxiv.org/pdf/2612.15479v1#page=9) · [부록 C.1](https://arxiv.org/pdf/2612.15479v1#page=29) · [코드 README](https://github.com/pcseanlo/RobotArena360/blob/94f694dd998a9ae2aeb378fb4fcb5f61a6b2dd12/README.md) · [Asset card](https://huggingface.co/datasets/pcseanlo/RobotArena360_Assets)

## 추가 분석

실험 설계에 가져갈 만한 점은 지시문의 어느 조건에서 부분 점수를 얻고 어느 조건을 충족해야 최종 성공이 되는지를 사람이 코드에서 직접 검토할 수 있다는 것이다. 병 과제에서는 성공으로 기록된 한 건이 실제 동작에 대해 어디까지 말해 주는지 이 구분으로 확인할 수 있다. [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

**한계(저자).** 복원 장면은 주로 rigid object를 다룬다. 따르기와 문지르기는 용기의 자세나 솔의 움직임으로 채점하므로 옮겨진 물질의 양이나 실제로 닦인 정도는 측정하지 않는다. [§5](https://arxiv.org/pdf/2612.15479v1#page=11) · [Table 3](https://arxiv.org/pdf/2612.15479v1#page=26) · [Table 8](https://arxiv.org/pdf/2612.15479v1#page=34)

**확인 제안.** 병의 최종 pose를 맞춘 뒤 들어 옮긴 시도와 밀어서만 옮긴 시도를 사람이 각각 판정하게 하고, 공개 채점기 및 들어 올리기를 성공의 필수 조건으로 추가한 채점기와의 일치율을 비교할 수 있다. [Listing 2](https://arxiv.org/pdf/2612.15479v1#page=36)

### 관련 논문

- [Vase Test가 불가능한 목표와 잘못된 채점에서 드러낸 문제](/paper/p/2612.17223/)
- [XR-Harness가 올바른 계획 수정을 거부한 이유](/paper/p/2612.26417/)
