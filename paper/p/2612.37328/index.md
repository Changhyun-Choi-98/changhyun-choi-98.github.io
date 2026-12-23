---
layout: paper-brief
nav_exclude: true
section: paper
title: "AgenDexGrasp: Universal Dexterous Grasping with Agent-Learned Skills"
description: "AgenDexGrasp transfers grasping code to new robot hands. In simulation, Sharpa reached 72.76% with frozen rules and 93.67% after tuning on familiar arms."
paper_id: arxiv:2612.37328
permalink: /paper/p/2612.37328/
comment_id: paper-2612.37328
date: 2026-12-23
published_on: 2026-12-22
language: en
comments: true
authors: ["Xin Fei", "Yuhong Chen", "Jiawei Li", "Yijie Liao", "Jiajin Wu", "Zhuowei Liang", "Rui Yang", "Yijie Gu", "Zhaoyu Mu", "Zixuan Liu", "Lin Shao"]
affiliations: ["School of Computing, National University of Singapore", "School of Electrical and Electronic Engineering, Nanyang Technological University", "RoboScience", "University of California, San Diego"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.37328v1
aliases: ["AgenDexGrasp"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.37328v1
  - label: Project and real-robot results
    url: https://nus-lins-lab.github.io/AgenDexGraspWeb/#real
  - label: Policy excerpts
    url: https://nus-lins-lab.github.io/AgenDexGraspWeb/#code
summary: "AgenDexGrasp computes how wide to open a new hand from its joint geometry. On familiar arms in simulation, the same frozen grasping code achieved 85.54% success with XHand Pro and 72.76% with Sharpa, rising to 90.58% and 93.67% after tuning."
summary_ko: "AgenDexGrasp는 처음 보는 로봇 손의 관절 구조에서 파지 전 손을 벌릴 폭을 계산한다. 개발에 쓴 팔에 새 손을 단 시뮬레이션에서 같은 코드를 그대로 실행한 success rate는 XHand Pro 85.54%, Sharpa 72.76%였고, 추가 조정 후 각각 90.58%, 93.67%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.robot-learning, topic.agentic-robotics, contribution.method, artifact.policy, artifact.controller, system.code-as-policy, agent.code-generation, agent.skill-library, agent.tool-use, agent.self-verification, goal.generalization, goal.interpretability]
featured_tags: [system.code-as-policy, task.grasping, agent.skill-library, transfer.cross-embodiment-transfer, exposure.zero-shot]
conditions:
  - label: "GPT-6.3 Astra · compare each proposed edit on identical starts in a fresh batch and a fixed regression set"
    source: "§§III-B–C, Fig. 2 and Eq. 2, pp. 4–5, §IV-A, p. 6"
    tags: [methodrole.proposed-method, family.llm, modality.language, action.policy-code, evalenv.simulation, task.grasping, statistics.paired-trials, collectionmethod.policy-rollouts, datasource.simulation-data, role.verifier, probe.error-analysis, split.object-split, metric.success-rate]
  - label: "Functional object generation · Gemini and TRELLIS.2 · 236,109 meshes split by subtype within categories"
    source: "§IV-A and Table II, pp. 5–6"
    tags: [methodrole.proposed-method, datasource.synthetic-data, collectionmethod.synthetic-generation, taskgen.image-generation, split.object-split, task.grasping]
  - label: "Separate policies on XHand, Shadow and Wuji · ten tasks including bimanual and confined grasps"
    source: "Tables I–III, Fig. 4 and §§IV-A–B, pp. 3, 6–7"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, eefmodel.wuji-hand, armcount.single-arm, armcount.bimanual, scenario.tabletop, task.grasping, object.clutter, action.joint-position, execution.closed-loop, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, split.object-split, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "General grasping · shared code on 24 training configurations with XHand, Shadow or Wuji on xArm7 or Franka"
    source: "Fig. 3, §IV-C and Table IVa, pp. 5–8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, trainstage.co-training, traincoverage.multi-embodiment-training, evalcoverage.multi-embodiment-evaluation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, eefmodel.wuji-hand, task.grasping, scenario.tabletop, execution.closed-loop, action.joint-position, split.object-split, unseen.unseen-object, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "General grasping · 56 new configurations · frozen rules with XHand Pro or Sharpa, new arms xArm6 or UR5, or both"
    source: "Fig. 3, §IV-C and Table IVa–b, pp. 5–8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, transfer.cross-embodiment-transfer, exposure.zero-shot, unseen.unseen-robot, unseen.unseen-combination, unseen.unseen-object, evalcoverage.multi-embodiment-evaluation, embodiment.fixed-base-arm, armcount.single-arm, eef.dexterous-hand, armmodel.xarm-7, task.grasping, scenario.tabletop, execution.closed-loop, action.joint-position, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "General grasping · same 56 configurations · up to 30 minutes of tuning per configuration"
    source: "§§III-C, IV-A and IV-C, Table IVa–b, pp. 5–8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, transfer.cross-embodiment-transfer, transfer.few-shot-adaptation, exposure.few-shot, unseen.unseen-object, unseen.unseen-robot, evalcoverage.multi-embodiment-evaluation, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, task.grasping, scenario.tabletop, execution.closed-loop, action.joint-position, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "Five further tasks · hold out xArm7, Allegro or the 45° yaw connector individually or together"
    source: "§IV-C(b) and Table V, p. 8"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.isaac-sim, traincoverage.multi-embodiment-training, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, exposure.zero-shot, unseen.unseen-robot, unseen.unseen-object, unseen.unseen-combination, armcount.bimanual, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, eefmodel.allegro-hand, task.grasping, object.clutter, execution.closed-loop, action.joint-position, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "BiDex-100 · lower shelf and basket · two FR3 arms and two Sharpa hands · AgenDexGrasp with point clouds"
    source: "§IV-D and Tables VI–VII, pp. 8–9"
    tags: [methodrole.proposed-method, evalenv.simulation, armmodel.franka-research-3, armcount.bimanual, eef.dexterous-hand, task.grasping, task.pick-and-place, exposure.in-distribution, exposure.out-of-distribution, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.point-cloud, origin.simulated, use.policy-input]
      - [modality.proprioception, origin.simulated, use.policy-input]
  - label: "BiDex-100 · GR00T-N1.7 leaderboard · cabinet retrieval and return with RGB"
    source: "§IV-D and Tables VI–VII, pp. 8–9"
    tags: [methodrole.baseline, family.vla, modelname.gr00t-n1-7, evalenv.simulation, armmodel.franka-research-3, armcount.bimanual, eef.dexterous-hand, task.grasping, task.pick-and-place, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "BiDex-100 · π0.5 leaderboard · basket loading and ordered extraction with RGB"
    source: "§IV-D and Tables VI–VII, pp. 8–9"
    tags: [methodrole.baseline, family.vla, modelname.pi0-5, evalenv.simulation, armmodel.franka-research-3, armcount.bimanual, eef.dexterous-hand, task.grasping, task.pick-and-place, exposure.in-distribution, exposure.out-of-distribution, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
  - label: "T(R,O) Grasp · Shadow, Allegro and Barrett · ten unseen tabletop objects"
    source: "Tables VI–VII, p. 9"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, eefmodel.shadow-dexterous-hand, eefmodel.allegro-hand, task.grasping, scenario.tabletop, unseen.unseen-object, metric.success-rate]
  - label: "DemoGrasp general policy · Inspire Hand on Franka FR3 · 376 trials with downscaled objects"
    source: "§IV-D and Tables VI–VII, pp. 8–9"
    tags: [methodrole.baseline, evalenv.simulation, armmodel.franka-research-3, eef.dexterous-hand, task.grasping, unseen.unseen-object, metric.success-rate]
  - label: "CorDex · Inspire Hand · six-direction stability check in 270 trials"
    source: "§IV-D and Tables VI–VII, pp. 8–9"
    tags: [methodrole.baseline, evalenv.simulation, eef.dexterous-hand, task.grasping, metric.success-rate]
  - label: "MoDex · Inspire Hand on Franka FR3 · 10,240 simultaneous two-object grasp trials"
    source: "Tables VI–VII, p. 9"
    tags: [methodrole.baseline, evalenv.simulation, armmodel.franka-research-3, eef.dexterous-hand, task.grasping, unseen.unseen-object, metric.success-rate]
  - label: "AdaClearGrasp · xArm7 and XHand · 70 trials with six obstacles"
    source: "Tables VI–VII, p. 9"
    tags: [methodrole.baseline, evalenv.simulation, armmodel.xarm-7, eef.dexterous-hand, task.grasping, object.clutter, metric.success-rate]
  - label: "DexMimicGen · two Franka Pandas and Inspire Hands · 100 tray trials"
    source: "Tables VI–VII, p. 9"
    tags: [methodrole.baseline, evalenv.simulation, armcount.bimanual, armmodel.franka-panda, eef.dexterous-hand, task.grasping, task.pick-and-place, metric.success-rate]
  - label: "Real xArm7 with XHand · general objects (89%) and dense clutter (87%) · manual initial box and SAM2"
    source: "§IV-E and Fig. 6, p. 9, project page §01 Real world and §06 Code policies"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, task.grasping, object.clutter, scenario.tabletop, cameraview.multi-view, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, release.demo-video]
    sensors:
      - [modality.rgb-d, origin.measured]
      - [modality.rgb-d, origin.measured]
      - [modality.point-cloud, origin.derived, use.policy-input]
      - [modality.proprioception, use.policy-input]
  - label: "Real xArm7 with XHand and modified fingertips · tiny objects (76%)"
    source: "§IV-E and Fig. 6, p. 9, project page §01 Real world"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, embodiment.fixed-base-arm, armcount.single-arm, armmodel.xarm-7, eef.dexterous-hand, task.grasping, scenario.tabletop, cameraview.multi-view, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, metric.success-rate, release.demo-video]
    sensors:
      - [modality.rgb-d, origin.measured]
      - [modality.rgb-d, origin.measured]
      - [modality.point-cloud, origin.derived, use.policy-input]
      - [modality.proprioception, use.policy-input]
figures:
  - image: /paper/p/2612.37328/images/fig2-skill-library.webp
    alt:
      en: "A coding agent tests edits in simulation and saves a program that runs with geometry from three arm and hand pairs."
      ko: "Coding agent가 simulation으로 수정안을 검증해 등록한 프로그램이 세 가지 팔과 손의 geometry를 받아 실행되는 흐름."
    caption:
      en: "The orange arrows trace one edit. In the green box, the resulting program plans once and calls feedback on every observation. Each robot below supplies its own geometry."
      ko: "주황색 화살표가 수정안 하나를 검증하는 과정이다. 초록색 상자에서는 완성한 프로그램이 첫 관측에서 계획을 세우고 매번 feedback을 호출한다. 아래 로봇마다 입력하는 geometry가 다르다."
    locator: "Fig. 2 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.37328v1#page=4
  - image: /paper/p/2612.37328/images/fig3-calibrate.webp
    alt:
      en: "Pseudocode for calibrating each robot, planning with shared rules and issuing joint targets."
      ko: "로봇별 calibration, 공통 규칙으로 세우는 계획과 joint target 출력을 나타낸 pseudocode."
    caption:
      en: "Follow gap and draw in the calibration block. The finger rules receive both through G, while the arm solvers in G determine which palm poses the robot can reach."
      ko: "Calibration에서 구한 gap과 draw가 G에 담겨 손가락 규칙에 전달된다. 같은 G 속 팔의 kinematics solver로는 손바닥을 옮길 수 있는 자세를 가린다."
    locator: "Fig. 3 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.37328v1#page=5
  - image: /paper/p/2612.37328/images/fig5-embodiments.webp
    alt:
      en: "Eighty simulated grasping configurations arranged by four arms, five hands and two mounting choices for each."
      ko: "팔 네 종과 손 다섯 종에 각각 두 가지 장착 방식을 적용한 시뮬레이션 파지 구성 80개."
    caption:
      en: "The first four rows and first six columns intersect at the 24 development configurations. Move right to change hands, down to change arms, or both to reach the 16 cases where both are new."
      ko: "왼쪽 위 네 행과 여섯 열이 겹치는 24칸이 개발에 쓴 구성이다. 오른쪽은 손이, 아래쪽은 팔이 새롭다. 오른쪽 아래 16칸은 둘 다 처음 본다."
    locator: "Fig. 5 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.37328v1#page=7
  - image: /paper/p/2612.37328/images/fig6-real-grasps.webp
    alt:
      en: "Real robot sequences with a doughnut, teacup, nut, workpiece and two targets in clutter."
      ko: "실물 로봇이 도넛과 찻잔, 너트와 작은 부품, 다른 물체 사이에 놓인 과일 두 종류를 각각 집는 연속 사진."
    caption:
      en: "Compare the teacup at the top right with the pomegranate below it. In clutter the robot must leave the other objects on the table. The middle row uses modified fingertips according to the project page."
      ko: "오른쪽 위 찻잔과 아래 석류를 비교하면 혼잡한 장면에서는 목표만 골라 들어야 함을 알 수 있다. 프로젝트 페이지에 따르면 가운데 줄의 작은 물체 실험에는 개조한 손끝을 썼다."
    locator: "Fig. 6 · PDF p. 9"
    source: https://arxiv.org/pdf/2612.37328v1#page=9
---

## At a Glance

- **Problem.** Changing a hand changes how far the thumb travels as the fingers close. Changing the arm or its mount changes which grasps the wrist can reach.
- **Contribution.** AgenDexGrasp lets a coding agent develop a library of ten grasping skills in simulation. In the transfer experiments, each task has one program shared across robots.
- **Novelty.** The agent tests each edit on paired scenes. The resulting rules use object shape and each robot’s geometry to set finger and palm motions.
- **Evidence.** On general tabletop grasping in simulation, the frozen program averaged 84.2% success across 56 new configurations. With up to 30 minutes of tuning per configuration it reached 91.7%.
- **Limitation.** Changing only the hand produced a larger average loss than changing only the arm. The real-robot results cover three tasks on one arm and hand pairing.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### How wide should a new hand open?

In the first row of [Figure 5](https://arxiv.org/pdf/2612.37328v1#page=7), XHand Pro holds an orange object. The xArm7 sits on a table with the hand in the parallel mount. The program has run on this arm with three other hands. Copying their joint angles could put the new thumb in the object’s path.

The **preshape** is the posture the hand takes before closing. To set it for XHand Pro, the program reads the robot description file (URDF) and the mounting transforms for the arm base and wrist. From the links and joints, it identifies the palm frame, the opposing thumb, the finger chains, their bending axes and their limits. [§III-C and Fig. 3](https://arxiv.org/pdf/2612.37328v1#page=5)

Forward kinematics predicts where each finger goes during a standard closing motion, without an object or a physics rollout. The program divides the distance the thumb retracts toward the palm by the opening halfway through closure. XHand Pro and the Wuji Hand have similar ratios, so the rule that widens the Wuji preshape also widens it for XHand Pro. The paper leaves the cutoff and amount of widening unspecified.

Given the mounts, the arm’s forward and inverse kinematics solvers determine which palm poses are reachable. For each new robot, calibration recomputes the solvers and the geometric quantities collected in `G`. In zero-shot transfer the rules and their parameters stay frozen. [GrimoDex also tests a new hand on standard objects](/paper/p/2612.28344/). AgenDexGrasp can attempt its first grasp after kinematic calibration alone. [§II-C](https://arxiv.org/pdf/2612.37328v1#page=3)

{% assign calibration = page.figures[1] %}
{% include paper-figure.html figure=calibration lang="en" %}

### How a rule earns a place in the program

The coding agent, GPT-6.3 Astra with high reasoning effort, inspects training rollouts for failures in reaching, closing or lifting. It can adjust a parameter, rewrite a rule or add a recovery behavior. Success rates determine which edits survive. No neural network weights are updated. [§III-B](https://arxiv.org/pdf/2612.37328v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.37328v1#page=6)

Consider a proposed wider opening. Both programs run from identical starts on two sets of training objects. The edit must improve success on a freshly drawn batch and at least tie on a fixed regression set. If the new batch improves but the fixed set suffers, the old code stays. Accepted and rejected edits enter the next round’s record. [Equation 2](https://arxiv.org/pdf/2612.37328v1#page=4) checks aggregate scores, so fixing one object can still mask breaking another.

Joint development also requires an overall gain without a drop on any training configuration. This example illustrates the acceptance rule. The authors give no trial log for the preshape edit. Test objects remain hidden throughout development. The frozen program enters the library and faces the test set once. [§III-C](https://arxiv.org/pdf/2612.37328v1#page=5)

### When to ease off and when to squeeze

Back at the orange object, the planner extracts its shape from the target point cloud and the support plane from the scene cloud. With `G` and the shape, the finger rules set opening, curl, thumb opposition, closing time and grip strength. The planner checks candidate palm poses and approach directions against the current joint positions, then ranks feasible grasps to produce a trajectory. Point counts and joint vector lengths are unspecified. [Fig. 3](https://arxiv.org/pdf/2612.37328v1#page=5)

In Figure 3 the planner runs on the first frame. At every step, feedback uses the trajectory, time, geometry, current target cloud and joint positions to issue one vector of arm and hand joint position targets. Both simulation and control run at 120 Hz. The [authors’ controller excerpts](https://nus-lins-lab.github.io/AgenDexGraspWeb/#code) illustrate two responses. The page does not identify the revision behind the scores.

When the fingers push the object away, the program measures horizontal drift after subtracting a reference and a correction from the observed cloud center. It also takes the 75th percentile of the absolute gaps between planned and measured finger positions. It scales each signal separately, then uses the larger risk to reduce the closing gain. Joint lag gives indirect evidence of resistance without fingertip force measurements.

Now imagine the wrist and object both rise 10 cm without rotating. The object moves 10 cm in the room and stays still relative to the wrist. At grip time the controller stores the cloud center in wrist coordinates, then checks its displacement from that reference every six ticks. The controller treats this drift as a sign of slip and uses the largest displacement so far to request extra squeeze. If current displacement exceeds 0.04 in the code’s distance units, that request drops to zero. The applied adjustment changes in bounded steps.

The evaluator tracks the object itself. A single object taller than 25 mm starts on the table. The hand must raise it at least 10 cm and hold it for at least one second. On the xArm7 and XHand Pro mounting above, the frozen code scores 87.42% across test objects. Figure 5 shows one pose and cannot tell us whether the slip rule triggered on the orange object. [Table I](https://arxiv.org/pdf/2612.37328v1#page=3) · [Table IVa](https://arxiv.org/pdf/2612.37328v1#page=8)

## Evidence

### How much of the average comes from familiar hands?

The authors’ Isaac Sim suite draws from 99,098 general objects, with 89,278 for development and 9,820 held out. General grasping uses 5,685 training and 6,376 test objects. Table IV omits repeat counts per object. [§IV-A](https://arxiv.org/pdf/2612.37328v1#page=5) · [Table II](https://arxiv.org/pdf/2612.37328v1#page=6)

Three hands (XHand, Shadow and Wuji), two arms (xArm7 and Franka), table or wall mounting for the arm, and parallel or vertical mounting for the hand give 24 development configurations. On these robots the shared program scores 92.89% on unseen objects. The transfer test adds two arms and two hands while keeping the same mount options, task and inputs (point clouds and joint positions). Few-shot allows up to 30 minutes per new configuration to tune rule parameters. The trial count is unspecified. [§IV-C](https://arxiv.org/pdf/2612.37328v1#page=7) · [Table IV](https://arxiv.org/pdf/2612.37328v1#page=8)

| Change from development | Configurations | Zero-shot | Few-shot | Gain in percentage points |
| --- | --- | --- | --- | --- |
| xArm6 or UR5 with familiar hands | 24 | 91.66% | 92.03% | 0.37 |
| XHand Pro on familiar arms | 8 | 85.54% | 90.58% | 5.04 |
| Sharpa on familiar arms | 8 | 72.76% | 93.67% | 20.91 |
| Both hand and arm new | 16 | 78.19% | 90.84% | 12.65 |

Weighting rows by configuration count gives 84.2% and 91.7% after rounding, matching the [paper’s overview](https://arxiv.org/pdf/2612.37328v1#page=2). Familiar hands account for 24 of 56 configurations, or about 43%. With only the hand changed, the 16 configurations average 79.15% before tuning and 92.12% after it. Sharpa gains 20.91 percentage points across the same eight arm and mount combinations, enough to reverse its ranking against XHand Pro. Only the zero-shot column applies when no tuning trials are available.

{% assign configurations = page.figures[2] %}
{% include paper-figure.html figure=configurations lang="en" %}

Mounting still matters. With UR5 on the wall, the three familiar hands average 82.63% zero-shot in the vertical mount and 93.16% in the parallel mount. Tuning can also hurt. Wuji on a table-mounted xArm6 with a parallel hand mount falls from 91.20% to 89.84%. The development checks cannot guarantee improvement on unseen objects. [Table IVb](https://arxiv.org/pdf/2612.37328v1#page=8)

### Which tasks still work when three components change?

The paper’s 87.14% mean comes from separate programs per task and robot across eight tabletop and two confined tasks. Cabinet grasps require a 5 cm lift and a second completely outside. Box grasps must clear the rim by 2 cm for a second. With 1,000 test objects per task, Wuji scores 58.00% in the cabinet and 86.60% in the box. [Table I](https://arxiv.org/pdf/2612.37328v1#page=3) · [Table II](https://arxiv.org/pdf/2612.37328v1#page=6) · [Table III](https://arxiv.org/pdf/2612.37328v1#page=7)

A separate study filters infeasible combinations from seven arms, six connectors and twelve hands (504 possibilities). The final count is unspecified. Here the authors hold out xArm7, Allegro and a connector with 45° yaw. Each of five tasks gets one shared program. On unseen objects, the reported average falls from 82.81% on familiar configurations to 63.69% with all three components new. [Table V](https://arxiv.org/pdf/2612.37328v1#page=8)

Success drops from 75.95% to 36.55% when one hand must touch and lift two objects at once. It rises from 84.80% to 87.20% when two hands must stay in contact with one large object without handles throughout the lift. The lift and hold thresholds match, yet the contact requirements differ. The results locate a weakness in transfer without isolating its cause.

### What the baseline tests hold fixed

For each learning-based baseline, the authors develop code in that baseline’s simulator. Released checkpoints allow paired initial states. Otherwise the authors use the best published score. In BiDex-100, two Franka FR3 arms with Sharpa hands get 50 in-distribution and 50 out-of-distribution trials per task. [§IV-D](https://arxiv.org/pdf/2612.37328v1#page=8) · [Tables VI–VII](https://arxiv.org/pdf/2612.37328v1#page=9)

| BiDex-100 simulation | RGB baseline | Baseline, in / out | Code with point clouds, in / out |
| --- | --- | --- | --- |
| Retrieve and return a lower-shelf object | GR00T-N1.7 | 70% / 0% | 96% / 98% |
| Load a basket and extract objects in order | π0.5 | 48% / 20% | 90% / 90% |

The cabinet gap is 49 successes in 50 out-of-distribution trials. The controller and visual input both change, which leaves the effect of program synthesis alone unresolved. In 270 trials with the Inspire Hand, code scores 82.2% against CorDex at 60.0% on six-direction stability. Missing region labels prevent checking whether the hand leaves a tool’s working surface clear.

### A real grasp starts with a box around the target

For the pomegranate in Figure 6, a person draws a box around the target in the first frame. SAM2 tracks and segments it. At every step the system fuses the masked depths from two RealSense D435 RGB-D cameras into a target cloud. A sampled tabletop plane supplies the scene for isolated objects. In clutter the system adds points above the table from surrounding objects. The target must rise without bringing another object up with it. [§IV-E and Fig. 6](https://arxiv.org/pdf/2612.37328v1#page=9)

{% assign real_grasps = page.figures[3] %}
{% include paper-figure.html figure=real_grasps lang="en" %}

On a real xArm7 with XHand, the [authors report](https://nus-lins-lab.github.io/AgenDexGraspWeb/#real) 89% for general objects, 76% for tiny objects with modified fingertips and 87% in clutter. The paper shows examples. Neither source supplies trial counts or a hardware baseline. The evidence for transfer to other hands remains in simulation.

## Further Analysis

I would keep the hand’s closing geometry and the controller’s response to drift separate when moving a grasp program to new hardware. The first can be checked before the hand touches an object, while the second depends on what the cameras can still see as the fingers close.

**Limitation (my reading).** [Table IV](https://arxiv.org/pdf/2612.37328v1#page=8) leaves open whether Sharpa benefits mainly from a better approach or a better hold after contact.

**Proposed check.** On paired Sharpa scenes, tune only the preshape, only the grip feedback or both under equal budgets, and record how often the object leaves the table and how often it then survives the one-second hold.

### Related Papers

- [AGenCode traces failures of a grasp planner to a wrist singularity](/paper/p/2612.20951/). Its simulated XHand moves without an arm, which removes the reachability constraint tested here.
- [LOGIC searches over competing assumptions about a tool’s geometry](/paper/p/2612.30258/). Compare how it selects a program by trying object axes with how AgenDexGrasp computes the hand geometry before the first trial.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 손을 바꾸면 손가락을 오므릴 때 엄지가 이동하는 거리가 달라진다. 팔이나 장착 방향을 바꾸면 손목이 도달할 수 있는 파지 자세도 달라진다.
- **기여.** AgenDexGrasp는 coding agent가 시뮬레이션에서 파지 기술 열 가지를 개발해 skill library에 모은다. 로봇 간 전이 실험에서는 과제마다 프로그램 하나를 여러 로봇이 공유한다.
- **Novelty.** Agent는 같은 초기 상태에서 수정 전후 코드를 비교한다. 완성한 규칙은 물체 형상과 로봇마다 한 번 계산한 기하 정보를 이용해 손가락과 손바닥의 움직임을 정한다.
- **검증.** 일반 탁상 파지 시뮬레이션에서 새 로봇 구성 56개에 코드를 그대로 적용한 평균 success rate는 84.2%였다. 구성별로 최대 30분씩 추가 조정하면 91.7%였다.
- **한계.** 팔만 바꿀 때보다 손만 바꿀 때 평균 성적이 더 떨어졌다. 실물 결과는 한 가지 팔과 손 조합에서 수행한 세 과제에 한정된다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 처음 보는 손은 얼마나 벌려야 할까?

[Fig. 5](https://arxiv.org/pdf/2612.37328v1#page=7) 첫 행에서 XHand Pro가 쥔 주황색 물체를 보자. 탁자에 고정한 xArm7에 손을 평행으로 장착했다. 이 팔에 달아 본 다른 손 세 종의 관절 각도를 그대로 쓴다면 새 손의 엄지가 물체에 먼저 걸릴 수 있다.

손가락을 닫기 직전에 만드는 자세를 **preshape**라고 한다. 이를 정하려면 로봇의 링크와 관절 연결을 기록한 URDF를 읽고 팔과 손을 장착한 위치와 방향을 알아야 한다. 관절 구조를 따라 손바닥 좌표계, 나머지 손가락과 마주 보는 엄지, 손가락별 관절 순서와 굽힘 축, 가동 범위를 찾는다. [§III-C와 Fig. 3](https://arxiv.org/pdf/2612.37328v1#page=5)

표준 동작으로 손을 닫을 때 손가락이 어디를 지날지 관절 각도로부터 계산한다. 이 forward kinematics에는 물체나 물리 시뮬레이션이 필요 없다. 엄지가 손바닥 쪽으로 들어간 거리를 손이 절반쯤 닫혔을 때 남은 폭으로 나눈다. Wuji Hand와 XHand Pro는 이 비율이 비슷하다. 그래서 Wuji Hand의 preshape를 넓히는 규칙이 XHand Pro에도 적용된다. 비율이 얼마일 때 얼마나 더 벌리는지는 명시하지 않았다.

팔의 forward kinematics와 inverse kinematics를 이용하면 장착 방향에 따라 어떤 손바닥 자세가 가능한지 알 수 있다. 새 로봇에서는 이 계산 함수들과 기하량을 담은 `G`를 다시 만든다. Zero-shot 전이에서는 공통 규칙과 파라미터를 고정한다. [GrimoDex는 새 손으로 표준 물체를 쥐어 특성을 확인한다](/paper/p/2612.28344/). AgenDexGrasp는 기구학 계산을 마치면 바로 첫 파지를 시도할 수 있다. [§II-C](https://arxiv.org/pdf/2612.37328v1#page=3)

{% assign calibration = page.figures[1] %}
{% include paper-figure.html figure=calibration lang="ko" %}

### 어떤 규칙을 코드에 남기는가?

저자들은 coding agent로 GPT-6.3 Astra를 쓰고 reasoning effort를 high로 설정했다. Agent는 개발용 rollout에서 물체별로 접근, 손가락 닫기, 들어 올리기 중 어느 단계에서 실패했는지 살핀다. 원인에 따라 수치를 조정하거나 규칙을 다시 쓰고 실패 복구 동작을 추가할 수 있다. 수정 전후의 success rate로 채택을 결정하며 신경망 가중치를 갱신하지 않는다. [§III-B](https://arxiv.org/pdf/2612.37328v1#page=4) · [§IV-A](https://arxiv.org/pdf/2612.37328v1#page=6)

손을 더 넓게 벌리자는 수정안을 예로 들어 보자. 개발용 물체 두 집합에서 초기 상태를 맞춰 기존 코드와 수정안을 돌린다. 매회 새로 뽑는 batch에서는 반드시 성적이 올라야 하고 고정된 regression set에서는 동점도 허용한다. 새 batch에서 성적이 올라도 고정 집합에서 떨어지면 기존 코드를 남긴다. 채택과 기각 기록은 모두 다음 회차로 넘긴다. [Eq. 2](https://arxiv.org/pdf/2612.37328v1#page=4)는 집합별 평균을 검사하므로 한 물체에서 새로 생긴 실패가 다른 물체의 성공에 가려질 수 있다.

여러 로봇으로 함께 개발할 때는 전체 성적이 오르고 어느 개발용 구성에서도 성적이 떨어지지 않아야 한다. 위 예는 채택 조건을 설명한 것으로, preshape 수정 당시의 개별 시행 기록은 공개되지 않았다. 평가용 물체는 개발 과정에서 제외하고, 프로그램을 고정해 라이브러리에 넣은 뒤 한 번 평가한다. [§III-C](https://arxiv.org/pdf/2612.37328v1#page=5)

### 물체를 밀어낼 때와 손안에서 놓칠 때

주황색 물체의 point cloud에서 형상을, 주변 장면의 point cloud에서 물체를 받치는 평면을 구한다. 손가락 규칙은 `G`와 형상을 받아 벌릴 폭, 굽힐 정도, 엄지를 마주 놓을 자세, 닫는 시점과 쥐는 강도를 정한다. Planner는 현재 관절 위치에서 가능한 손바닥 자세와 접근 방향을 가리고 파지 후보에 순위를 매겨 궤적을 만든다. 점 개수와 관절 벡터의 차원은 명시하지 않았다. [Fig. 3](https://arxiv.org/pdf/2612.37328v1#page=5)

Fig. 3에서 planner는 첫 프레임에만 호출된다. Feedback 함수는 제어 주기마다 궤적, 시점, 기하 정보와 최신 목표 물체 point cloud 및 관절 위치를 읽고 팔과 손의 관절 목표 위치 벡터를 내보낸다. 시뮬레이션과 제어 주파수는 모두 120 Hz다. [저자들이 공개한 제어 코드 발췌본](https://nus-lins-lab.github.io/AgenDexGraspWeb/#code)에서 두 가지 반응을 볼 수 있다. 평가에 쓴 정확한 코드 버전은 표시하지 않았다.

손을 닫다가 물체를 밀어내면 덜 조여야 한다. 관측한 물체 점들의 중심에서 기준 위치와 이미 적용한 보정량을 빼고 남은 수평 변위를 잰다. 손가락 관절별 계획 위치와 실제 위치 차이의 절댓값에서 75백분위수도 구한다. 두 신호를 각각 변환해 더 높은 위험도에 맞춰 닫기 동작의 gain을 줄인다. 손끝 힘을 입력받지 않고 관절이 목표에 못 미친 정도로 저항을 간접 추정한다.

반대로 손목과 물체가 회전 없이 나란히 10 cm 올라간 경우를 생각해 보자. 물체 중심이 실내 기준으로 10 cm 움직여도 손목 기준으로는 그대로다. 제어기는 물체를 쥐는 시점에 손목 좌표계에서 본 점들의 중심을 저장하고, 이후 여섯 제어 주기마다 그 기준점에서 얼마나 벗어났는지 확인한다. 이 변위를 미끄럼의 단서로 보고 지금까지의 최댓값으로 더 조일 양을 정하되, 현재 변위가 코드의 거리 단위로 0.04를 넘으면 목표량을 0으로 돌린다. 실제 보정량은 한 번에 바꿀 수 있는 폭을 제한한다.

평가 기준은 물체 자체의 움직임이다. 탁자에 홀로 놓인 높이 25 mm 초과 물체를 10 cm 이상 들어 올려 1초 이상 유지해야 한다. 앞서 본 탁자 고정 xArm7과 평행 장착 XHand Pro 조합의 zero-shot success rate는 87.42%다. 한 장면만 보여 주는 Fig. 5로는 주황색 물체를 집을 때 미끄럼 보정이 작동했는지 알 수 없다. [Table I](https://arxiv.org/pdf/2612.37328v1#page=3) · [Table IVa](https://arxiv.org/pdf/2612.37328v1#page=8)

## 검증 결과

### 기존 손을 쓴 구성이 평균에 얼마나 반영됐나?

저자들은 일반 물체 99,098개를 개발용 89,278개와 평가용 9,820개로 나눴다. 이 중 Isaac Sim 일반 파지 과제에는 개발용 5,685개와 평가용 6,376개를 썼다. Table IV에는 물체당 반복 횟수가 따로 없다. [§IV-A](https://arxiv.org/pdf/2612.37328v1#page=5) · [Table II](https://arxiv.org/pdf/2612.37328v1#page=6)

XHand, Shadow, Wuji 세 손과 xArm7, Franka 두 팔을 조합했다. 팔을 탁자나 벽에, 손을 평행이나 수직 방향으로 달아 만든 24개 구성에서 처음 보는 물체를 집은 성적은 92.89%다. 전이 실험에서는 팔과 손을 두 종씩 추가한다. 장착 조건과 과제는 그대로이고 입력도 같은 종류의 point cloud와 관절 위치다. Few-shot에서는 새 구성마다 최대 30분간 agent가 규칙의 파라미터를 조정했다. 조정에 쓴 시행 횟수는 명시하지 않았다. [§IV-C](https://arxiv.org/pdf/2612.37328v1#page=7) · [Table IV](https://arxiv.org/pdf/2612.37328v1#page=8)

| 개발 조건에서 바꾼 부분 | 구성 수 | Zero-shot | Few-shot | 상승 폭(%p) |
| --- | --- | --- | --- | --- |
| 기존 손에 xArm6 또는 UR5 | 24 | 91.66% | 92.03% | 0.37 |
| 기존 팔에 XHand Pro | 8 | 85.54% | 90.58% | 5.04 |
| 기존 팔에 Sharpa | 8 | 72.76% | 93.67% | 20.91 |
| 손과 팔 모두 교체 | 16 | 78.19% | 90.84% | 12.65 |

각 행에 구성 수만큼 가중치를 줘 평균을 내고 반올림하면 [논문 도입부](https://arxiv.org/pdf/2612.37328v1#page=2)의 84.2%와 91.7%가 나온다. 개발 때 쓴 손이 달린 구성이 56개 중 24개로 약 43%다. 손만 바꾼 16개 구성의 평균은 조정 전 79.15%, 조정 후 92.12%다. Sharpa는 같은 여덟 가지 팔과 장착 조합에서 20.91%p 올라 XHand Pro와 순위가 뒤집힌다. 새 로봇에서 조정할 기회가 없다면 zero-shot 열을 봐야 한다.

{% assign configurations = page.figures[2] %}
{% include paper-figure.html figure=configurations lang="ko" %}

벽에 고정한 UR5에 기존 손 세 종을 수직으로 달면 zero-shot 평균이 82.63%, 평행으로 달면 93.16%다. 추가 조정에도 예외가 있다. 탁자에 고정한 xArm6에 Wuji를 평행으로 달면 91.20%에서 89.84%로 하락한다. 개발 중의 검사가 처음 보는 물체에서의 성능 향상까지 보장하지는 않는다. [Table IVb](https://arxiv.org/pdf/2612.37328v1#page=8)

### 세 부품을 한꺼번에 바꿔도 가능한 과제는 무엇인가?

논문의 평균 87.14%는 탁상 과제 여덟 가지와 제한 공간 과제 두 가지에서 과제별·로봇별로 프로그램을 따로 개발한 결과다. 수납장에서는 물체를 5 cm 이상 들어 올리고 완전히 꺼낸 채 1초를 유지해야 한다. 상자에서는 윗변보다 2 cm 이상 높이 들어 1초를 유지해야 한다. 과제당 물체 1,000개로 평가한 Wuji의 성적은 수납장 58.00%, 상자 86.60%다. [Table I](https://arxiv.org/pdf/2612.37328v1#page=3) · [Table II](https://arxiv.org/pdf/2612.37328v1#page=6) · [Table III](https://arxiv.org/pdf/2612.37328v1#page=7)

별도의 전이 실험에서는 팔 일곱 종, 연결부 여섯 종, 손 열두 종으로 가능한 504개 조합 중 실현 불가능한 구성을 제외했다. 최종 구성 수는 제시하지 않았다. 여기서는 xArm7도 Allegro 손, yaw 45° 연결부와 함께 개발 대상에서 빠진다. 다섯 과제에 각각 공유 프로그램을 하나씩 만들었다. 새 물체에서 보고한 평균은 기존 구성 82.81%에서 세 부품 모두 처음 보는 구성 63.69%로 낮아진다. [Table V](https://arxiv.org/pdf/2612.37328v1#page=8)

한 손으로 두 물체에 동시에 접촉해 함께 들어야 하는 과제는 75.95%에서 36.55%로 떨어진다. 손잡이 없는 큰 물체를 들어 올리는 내내 양손의 접촉을 유지하는 과제는 84.80%에서 87.20%로 오른다. 높이와 유지 시간은 같아도 필요한 접촉 조합이 다르다. 어디서 전이가 어려워졌는지는 보여도 원인은 이 비교만으로 가리기 어렵다.

### 학습 기반 baseline과 무엇을 맞췄나?

저자들은 각 baseline의 시뮬레이터에서 그 조건에 맞는 코드를 개발했다. Checkpoint가 공개된 경우에는 같은 초기 상태에서 두 방법을 돌렸고 나머지는 논문에 보고된 최고 성적을 가져왔다. BiDex-100은 Franka FR3 두 대와 Sharpa 손 두 개로 과제당 기존 분포와 분포 밖 조건에서 각각 50회씩 평가한다. [§IV-D](https://arxiv.org/pdf/2612.37328v1#page=8) · [Tables VI–VII](https://arxiv.org/pdf/2612.37328v1#page=9)

| BiDex-100 시뮬레이션 | RGB baseline | Baseline 기존 분포 / 분포 밖 | Point cloud 코드 기존 분포 / 분포 밖 |
| --- | --- | --- | --- |
| 아래 선반에서 물체 꺼냈다 되돌리기 | GR00T-N1.7 | 70% / 0% | 96% / 98% |
| 바구니에 물체를 넣고 순서대로 꺼내기 | π0.5 | 48% / 20% | 90% / 90% |

분포 밖 선반 과제는 50회 중 성공 횟수가 49회 차이 난다. 제어 방식과 시각 입력이 함께 바뀌어 코드 생성 효과만 분리할 수 없다. Inspire Hand로 270회에 걸쳐 여섯 방향의 안정성을 검사한 결과는 코드 82.2%, CorDex 60.0%다. 영역 주석이 없어 손이 도구를 쓸 때 필요한 부분까지 가렸는지는 판정할 수 없다.

### 실물에서는 사람이 첫 화면에서 목표를 지정한다

Fig. 6의 석류를 집는 장면을 보자. 사람이 첫 화면에서 석류를 사각형으로 표시하면 SAM2가 이후 프레임에서 물체를 추적하고 분할한다. RealSense D435 RGB-D 카메라 두 대에서 마스크 안쪽 깊이 값을 매번 합쳐 목표 물체의 point cloud를 갱신한다. 물체가 혼자 있으면 탁자 평면에서 뽑은 점들로 주변 장면을 구성한다. 혼잡한 장면에서는 탁자 위 다른 물체의 점들도 넣는다. 목표와 함께 다른 물체가 들리면 실패다. [§IV-E와 Fig. 6](https://arxiv.org/pdf/2612.37328v1#page=9)

{% assign real_grasps = page.figures[3] %}
{% include paper-figure.html figure=real_grasps lang="ko" %}

[프로젝트 페이지](https://nus-lins-lab.github.io/AgenDexGraspWeb/#real)에 따르면 실물 xArm7과 XHand로 일반 물체 89%, 작은 물체 76%, 혼잡한 장면 87%를 기록했다. 작은 물체를 집을 때는 손끝을 개조했다. 논문에는 실행 예시가 나온다. 두 자료 모두 시행 횟수와 실물 baseline은 제시하지 않았다. 다른 손으로 전이한 근거는 시뮬레이션에 있다.

## 추가 분석

새 손에 프로그램을 옮길 때는 손을 닫는 동안 손가락이 그리는 경로와 물체가 밀렸을 때 제어기가 보이는 반응을 따로 확인할 만하다. 전자는 물체에 닿기 전에 계산할 수 있고 후자는 손가락이 닫혀 가는 동안 카메라에 물체의 어느 부분이 보이는지에 좌우되기 때문이다.

**한계(필자의 판단).** [Table IV](https://arxiv.org/pdf/2612.37328v1#page=8)만으로는 Sharpa에서 추가 조정의 이득이 주로 접근 단계에서 생겼는지, 접촉 후 파지를 유지하는 단계에서 생겼는지 알 수 없다.

**확인 제안.** 같은 Sharpa 초기 장면과 동일한 조정 예산으로 preshape만, 파지 feedback만, 둘 다 바꾼 경우를 비교하고 물체를 일단 들어 올린 비율과 그중 1초간 유지한 비율을 나눠 기록해 보자.

### 관련 논문

- [AGenCode가 파지 계획 실패를 손목 특이점까지 추적한 사례](/paper/p/2612.20951/)에서는 시뮬레이션 XHand가 팔 없이 움직여, 여기서 검사한 팔의 도달 범위 제약이 빠진다.
- [LOGIC이 도구 형상에 대한 여러 가설을 직접 시험하는 과정](/paper/p/2612.30258/)에서 물체 축을 바꿔 보며 프로그램을 고르는 방식과 AgenDexGrasp가 첫 시도 전에 손의 기하량을 계산하는 방식을 비교할 수 있다.
