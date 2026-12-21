---
layout: paper-brief
nav_exclude: true
section: paper
title: "InterHarness: Agentic Synthesis of Diverse Dexterous Humanoid Loco-Manipulation"
description: "On GRAB objects, hand penetration affected 0.5% of checked InterHarness G1 frames versus 45.5% with UMR. How much does filtering shape that comparison?"
paper_id: arxiv:2612.29980
permalink: /paper/p/2612.29980/
comment_id: paper-2612.29980
date: 2026-12-21
published_on: 2026-12-18
language: en
comments: true
authors: ["Yufei Zhu", "Runyi Yu", "Yinhuai Wang", "Xingyu Chen", "Tao Huang", "Mengyang Li", "Yushi Du", "Qifeng Chen", "Ping Tan", "Ruoli Dai", "Yuexin Ma", "Lei Han"]
affiliations: ["Noitom Robotics", "ShanghaiTech University", "The Hong Kong University of Science and Technology", "The Hong Kong University of Science and Technology (Guangzhou)", "Shanghai Jiao Tong University", "The University of Hong Kong"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.29980v1
aliases: ["InterHarness"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.29980v1
  - label: Project and videos
    url: https://zhuyf456.github.io/InterHarness/
  - label: G1 motions
    url: https://huggingface.co/datasets/yufeizhu/InterHarness
summary: "For the simulated Unitree G1 on GRAB objects, a hand penetrated an object by more than 2 mm in 0.5% of retained InterHarness frames versus 45.5% after motion retargeting. A coding agent plans for the robot’s own hands and turns visual critiques into tests that filter future trajectories."
summary_ko: "Unitree G1 simulation에서 손이 GRAB 물체 안으로 2 mm 넘게 들어간 frame은 InterHarness가 선별한 데이터에서 0.5%, 사람 동작을 로봇에 옮긴 데이터에서 45.5%였다. Coding agent는 로봇 손에 맞춰 동작을 계획하고 영상에서 발견한 결함을 이후 trajectory에도 적용할 검사로 바꾼다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.dexterous-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.failure-detection, topic.robot-learning, contribution.method, contribution.system, contribution.dataset, artifact.dataset-release, agent.skill-library, agent.code-generation, agent.tool-use, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation]
featured_tags: [embodiment.humanoid, agent.skill-library, agent.code-generation, topic.dexterous-manipulation, collectionmethod.synthetic-generation]
conditions:
  - label: "Coding agent writes a scene sampler, skill sequence and goal checks"
    source: "§§3.2–3.4 and 4.1, Figs. 2–3"
    tags: [methodrole.proposed-method, family.llm, lineage.llm, modality.language, role.planner, system.task-and-motion-planning, agent.subgoal-planning, agent.replanning, agent.self-verification, mechanism.iterative-refinement, action.discrete-skill, evalenv.simulation, collectionmethod.scripted-collection, collectionmethod.autonomous-collection, datasource.synthetic-data]
  - label: "Free-floating hands tested for grasp retention before planning"
    source: "§3.1, Tool I and Fig. 2"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, eef.dexterous-hand, task.grasping, frame.object-frame, protocol.automated-scoring, probe.stress-test, object.sustained-contact]
  - label: "BONES-SEED motion capture for separate trackers on G1, H2 and SMPL-X"
    source: "§3.1, Tool II, Eq. 2"
    tags: [methodrole.proposed-method, role.controller, envframework.mjlab, transfer.distillation, family.world-model, datasource.human-demonstrations, collectionmethod.motion-capture, resourcerole.training-source, dataunit.trajectory, action.joint-position, action.cartesian-pose]
  - label: "G1 with Revo2 hands for delivery, laundry and mopping"
    source: "Figs. 1 and 3, §§3.2–3.4"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, armmodel.unitree-g1, armcount.bimanual, eef.dexterous-hand, morphology.five-finger, task.locomotion, task.mobile-manipulation, task.pick-and-place, task.pouring, task.tool-use, task.wiping, object.articulated-object, scenario.long-horizon, scenario.multi-stage, protocol.qualitative-demo]
  - label: "G1 and Revo2 simulated object interactions across GRAB, OMOMO and BEHAVE"
    source: "§§4.1–4.3, Fig. 5, Tables 2–4"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, armmodel.unitree-g1, eef.dexterous-hand, morphology.five-finger, task.grasping, task.handover, task.mobile-manipulation, task.pick-and-place, scenario.tabletop, armcount.bimanual, datasource.simulation-data, datasource.synthetic-data, collectionmethod.synthetic-generation, dataunit.trajectory, annotation.object-pose, resourcerole.introduced, dataquality.diversity, dataquality.coverage, protocol.offline-evaluation, protocol.automated-scoring, metric.sample-count]
  - label: "H2 with Sharpa Wave hands on GRAB and OMOMO"
    source: "§§3 and 4.1–4.2, Fig. 2 and Table 2"
    tags: [methodrole.proposed-method, evalenv.simulation, embodiment.humanoid, eef.dexterous-hand, eefmodel.sharpa-wave, morphology.five-finger, task.grasping, datasource.simulation-data, collectionmethod.synthetic-generation, dataunit.trajectory, protocol.offline-evaluation, protocol.automated-scoring]
  - label: "UMR extended to the G1 fingers on GRAB and OMOMO"
    source: "§§4.1–4.2, Table 2"
    tags: [methodrole.baseline, armmodel.unitree-g1, embodiment.humanoid, eef.dexterous-hand, collectionmethod.motion-capture, datasource.human-demonstrations, resourcerole.evaluation-source, transfer.cross-embodiment-transfer, protocol.offline-evaluation, protocol.automated-scoring]
  - label: "UMR extended to the H2 fingers on GRAB and OMOMO"
    source: "§§4.1–4.2, Table 2"
    tags: [methodrole.baseline, embodiment.humanoid, eef.dexterous-hand, eefmodel.sharpa-wave, collectionmethod.motion-capture, datasource.human-demonstrations, resourcerole.evaluation-source, transfer.cross-embodiment-transfer, protocol.offline-evaluation, protocol.automated-scoring]
  - label: "Original SMPL-X capture with MANO hands"
    source: "§§3 and 4.1–4.3, Tables 2–3"
    tags: [methodrole.baseline, collectionmethod.motion-capture, datasource.human-demonstrations, resourcerole.evaluation-source, protocol.offline-evaluation, dataunit.video-clip, probe.independent-judge]
  - label: "Synthesized SMPL-X motion judged blind to source"
    source: "§4.3, Table 3"
    tags: [methodrole.proposed-method, evalenv.simulation, datasource.synthetic-data, collectionmethod.synthetic-generation, protocol.offline-evaluation, dataunit.video-clip, probe.independent-judge, family.vlm]
  - label: "Visual critic and sampled human inspections over six G1 batches"
    source: "§§3.4, 4.1 and 4.4, Eq. 4 and Fig. 7"
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.critic, evalenv.simulation, armmodel.unitree-g1, embodiment.humanoid, collectionmethod.human-annotation, dataunit.video-clip, protocol.manual-rating, probe.error-analysis]
    sensors:
      - [origin.simulated, use.critic-input, stage.data-collection]
  - label: "G1 shelf transfer replayed in five iTHOR rooms with Blender Cycles"
    source: "§4.5 and Fig. 6"
    tags: [methodrole.proposed-method, evalenv.offline-replay, armmodel.unitree-g1, embodiment.humanoid, datasource.synthetic-data, alignment.paired, dataunit.trajectory, task.pick-and-place, annotation.action-label, protocol.qualitative-demo, cameraview.multi-view]
    sensors:
      - [modality.rgb, cameraview.head-camera, cameraview.egocentric, origin.simulated, stage.data-collection]
      - [modality.rgb, cameraview.external-camera, origin.simulated, stage.data-collection]
  - label: "Public G1 and Revo2 motion files"
    source: "InterHarness project and yufeizhu/InterHarness dataset card"
    tags: [armmodel.unitree-g1, embodiment.humanoid, eef.dexterous-hand, release.open-data, release.demo-video, access.public-download, dataunit.trajectory, datasource.synthetic-data]
figures:
  - image: /paper/p/2612.29980/images/figure-2-pipeline.png
    alt:
      en: "Grasp trials and whole-body tracking for binoculars, a chair and a floor lamp, with two feedback paths to the coding agent"
      ko: "쌍안경·의자·장스탠드의 grasp 시험과 전신 tracking, 두 경로로 coding agent에 돌아오는 피드백"
    caption:
      en: "Follow the G1 row from 186 chair grasps to three surviving anchors. The black arrow returns a failed measurement. The purple path lets a critic point out a missing test."
      ko: "G1 행에서 의자를 잡는 후보 186개 중 3개가 anchor로 남는다. 검은 화살표는 검사 실패 기록을, 보라색 경로는 기존 검사가 놓친 결함을 agent에 돌려준다."
    locator: Fig. 2
    source: https://arxiv.org/pdf/2612.29980v1#page=3
  - image: /paper/p/2612.29980/images/figure-3-programs.png
    alt:
      en: "Delivery and laundry programs beside timed simulation frames of the Unitree G1 with Revo2 hands"
      ko: "Unitree G1과 Revo2 손으로 배달과 세탁을 수행하는 프로그램 및 시간대별 simulation frame"
    caption:
      en: "Match each numbered line to its frames. In the top timeline the yellow placement ends before the gray walk. The lower program checks both toy loading and pouring."
      ko: "코드의 번호와 같은 번호가 붙은 장면을 짝지어 보자. 위쪽에서 노란색 배치 동작 뒤에도 회색 보행 구간이 이어진다. 아래쪽은 장난감 투입과 세제 붓기를 모두 검사한다."
    locator: Fig. 3
    source: https://arxiv.org/pdf/2612.29980v1#page=5
  - image: /paper/p/2612.29980/images/figure-4-stairs.png
    alt:
      en: "A simulated G1 carries a chair on stairs, with markers for finger contact, foot slip and swing clearance and a plot of assist forces"
      ko: "계단에서 의자를 옮기는 모사 G1의 손가락 접촉, 발 미끄럼, swing foot 높이와 보조력 그래프"
    caption:
      en: "Panel b marks the worst measurements on a retained clip. In panel c the pelvis and swinging foot receive assistance at different times. The dashed line marks the robot’s 327 N weight."
      ko: "b는 채택한 동작에서 각 검사의 최악값을 표시한다. c의 주황색 골반과 보라색 swing foot에 보조력이 들어가는 시점이 다르다. 점선은 로봇 무게 327 N이다."
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.29980v1#page=6
  - image: /paper/p/2612.29980/images/figure-7-batches.png
    alt:
      en: "First-attempt passes and critic errors across six development batches for GRAB and OMOMO objects"
      ko: "GRAB과 OMOMO 물체로 진행한 여섯 개발 batch의 첫 시도 통과율과 critic 오판율"
    caption:
      en: "Read blue against the left axis and red against the right. The left scale differs between panels. Blue counts only runs that eventually passed."
      ko: "파란 선은 왼쪽 축, 빨간 선은 오른쪽 축에서 읽는다. 두 패널의 왼쪽 눈금이 서로 다르다. 파란 선의 분모에는 결국 통과한 실행만 들어간다."
    locator: Fig. 7
    source: https://arxiv.org/pdf/2612.29980v1#page=8
---

## At a Glance

- **Problem.** A robot can reproduce a human carrying motion while its fingers lose the object or its hand cuts through the surface.
- **Contribution.** InterHarness builds simulated trajectories around grasps tested on each hand. The G1 collection exceeds 70 hours, including walking, changes of posture and multi-room tasks.
- **Novelty.** A coding agent converts defects spotted in video into executable tests. A later program inherits both the skills and the tests.
- **Evidence.** On GRAB objects, hand penetration beyond 2 mm affected 45.5% of G1 frames after UMR retargeting and 0.5% of frames retained by InterHarness.
- **Limitation.** Only the synthesized data passed through the selection process. Objects follow the holding wrist rigidly, and downstream robot policies remain untested.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### What happens after the bag reaches the table?

At 57 seconds the takeout bag is on the table. The simulated Unitree G1 still has 24.4 seconds left in the delivery sequence. Suppose a foot skates across the floor during the walk to the exit. A check of the bag’s final location would miss the defect. A walking skill that brings its own foot checks can disqualify the entire example. This is an illustrative failure. The authors show the full 81.4-second sequence and its verification logic in [Fig. 3a](https://arxiv.org/pdf/2612.29980v1#page=5).

A coding agent receives a task description and documentation for the available skills, including their arguments, checks and operating limits. It writes a program with three decisions to make. Which lobby layouts and object poses should the scene sampler draw? Which skills, hands and stances can handle each draw? What must be true when the task ends? The authors use Claude Code with Claude Opus 5.5 and Fable 5.2 for authoring. The generated program can run over new seeds on its own once it passes on sampled scenes. [§§3.4 and 4.1](https://arxiv.org/pdf/2612.29980v1#page=6)

The delivery program samples a lobby and creates a sequence for a G1 with 6-DoF BrainCo Revo2 hands. The robot walks to the locker and picks up the bag at 6–9 seconds. Each skill receives the final robot configuration and object state from the preceding skill. This handoff, written as `seq.end`, matters at the door. The push at 19–26 seconds begins with the bag already in hand. The next call has to carry it over a step and up to the table at 26–53 seconds. The robot lowers the bag, releases it and withdraws its hand at 53–57 seconds, then walks toward the exit. [Fig. 3 and §3.2](https://arxiv.org/pdf/2612.29980v1#page=5)

The program checks the exit walk along with the pickup, transport and placement before it can retain the sequence. It combines the bag placement goal with every applicable skill check and tests inherited from earlier critiques. Equation 1 accepts a trajectory only if each measured violation stays at or below its own threshold. A correct delivery cannot compensate for a foot that slips too far. In the laundry example, the same logic requires both a toy inside the washer drum and a completed pour. [Eq. 1](https://arxiv.org/pdf/2612.29980v1#page=4) · [Fig. 3b](https://arxiv.org/pdf/2612.29980v1#page=5)

{% assign programs = page.figures[1] %}
{% include paper-figure.html figure=programs lang="en" %}

### Where does the pickup get its wrist target?

Consider a slight shift of the object as the fingers close. Reusing the wrist pose from before closure would put the fingers in the wrong place relative to the settled surface. The first tool models a free-floating hand without its arm in MuJoCo. All fingers start closing together and may move the object by at most 1 cm. The grasp must survive a 12 cm lift, gravity at 1.5 times normal, tilts of 31 degrees and shaking. In the examples, three of 186 candidates survive for a wooden chair on the G1 and four of 3,240 for a floor lamp on the H2 with 22-DoF Sharpa Wave hands. The paper gives no such count for the bag. [Fig. 2](https://arxiv.org/pdf/2612.29980v1#page=3) · [§3.1](https://arxiv.org/pdf/2612.29980v1#page=4)

To express the wrist in the settled object frame, the tool left-multiplies the wrist transform by the inverse of the settled object transform. This stored relative pose is the grasp anchor. Given a new object placement, the planner can recover the corresponding wrist target and search for the lowest-cost stance from which inverse kinematics reaches it with clearance and joint margin. The arm passes a waypoint 7 cm back along the approach axis. Each finger stops at the surface as the wrist arrives. During transport the object then moves rigidly with the wrist. The initial stress test provides evidence about grasp retention under those disturbances. Subsequent transport assumes the grasp holds. [§§3.1–3.2](https://arxiv.org/pdf/2612.29980v1#page=4) · [Placement](https://arxiv.org/pdf/2612.29980v1#page=5)

### How do the feet keep up with the hands?

Each body gets its own tracker, including the SMPL-X human model with MANO hands. Training in mjlab uses BONES-SEED motion capture retargeted to that body. SuperMimic first optimizes a teacher with full motion references through a learned differentiable world model. Distillation then teaches the tracker to follow just five targets at each time step. The torso and two wrists have target poses, and the two ankles have target positions. The output is a sequence of whole-body joint configurations. This prior training explains how a new delivery task can dispense with a human demonstration of that particular route. [§3.1, Eq. 2](https://arxiv.org/pdf/2612.29980v1#page=4)

A flat-ground G1 step can miss the planned foothold by up to 8 cm. The authors keep the rhythmic pelvis motion, align it to the planned path and refit the legs to the footholds with inverse kinematics. Stairs require extra help. In a separate chair carry, capped spring and damping forces correct position and velocity errors at the pelvis and swinging foot during simulation. The retained clip shows 0.08 cm/s of foot slip and 4.9 cm of swing clearance. Those values describe an assisted motion. Squatting and sitting use kinematic adjustments, with additional checks on balance and actuator torques under load. [Eq. 3](https://arxiv.org/pdf/2612.29980v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.29980v1#page=5) · [Fig. 4](https://arxiv.org/pdf/2612.29980v1#page=6)

{% assign stairs = page.figures[2] %}
{% include paper-figure.html figure=stairs lang="en" %}

### What does a failed check teach the next program?

A failed delivery returns no usable sequence. During development each check also reports its worst value, the offending frame and the joint or contact pair involved. The agent can change the sampler, stance or skill parameters, then generate and check another rollout. If a skill is missing, the agent adds it with its own checks. This feedback reaches the program author after a rollout. The paper does not describe a visual agent steering each step as the robot walks. [§§3.3–3.4](https://arxiv.org/pdf/2612.29980v1#page=5)

A separate vision-language critic sees only rendered rollouts. It can spot fingers brushing a shelf on approach even when all existing tests pass. The coding agent defines a measurement, calibrates its threshold on previously accepted sequences to avoid rejecting valid examples, repairs the skill or program and adds the test to the shared set. The authors report the shelf contact and excessive wrist twist as examples but give no numerical cutoff for either. [ASPIRE lets a later agent retrieve a successful repair](/paper/p/2607.00272/). Here the new test runs automatically on later applicable trajectories, even if the agent never recalls the original incident. [Eq. 4](https://arxiv.org/pdf/2612.29980v1#page=6) · [§4.4](https://arxiv.org/pdf/2612.29980v1#page=8)

## Evidence

### What accounts for the 45-point gap?

The authors compare small GRAB objects and larger OMOMO objects, including furniture. They use the same meshes and exclude mirrored sequences, while letting InterHarness generate its own tasks. On both robots they extend UMR, a method for mapping human motion onto the target body, to include finger joints. SMPL-X retains the original motion capture as its baseline. A single evaluator reads joint trajectories, object poses and meshes at 30 Hz and infers when the object is in transit. The measurements come from geometry. No physical fingertip force reading enters the comparison. [§4.1 and Table 2](https://arxiv.org/pdf/2612.29980v1#page=6)

**Pen2mm** counts all frames in which a hand penetrates the object by more than 2 mm, divided by all evaluated frames. **Float** counts transport frames with no body part within 5 mm of the object, divided by transport frames alone. Each cell gives the baseline followed by InterHarness. Table 2 omits raw frame counts.

| Offline scoring of trajectories | Object set | Pen2mm | Float |
| --- | --- | --- | --- |
| G1 + Revo2, UMR → synthesis | GRAB | 45.5% → 0.5% | 10.4% → 0.0% |
| G1 + Revo2, UMR → synthesis | OMOMO | 29.6% → 0.9% | 34.9% → 1.0% |
| H2 + Sharpa Wave, UMR → synthesis | GRAB | 46.7% → 0.7% | 12.3% → 0.0% |
| H2 + Sharpa Wave, UMR → synthesis | OMOMO | 30.5% → 0.8% | 33.0% → 1.0% |
| SMPL-X, motion capture → synthesis | GRAB | 52.4% → 23.4% | 0.6% → 0.0% |
| SMPL-X, motion capture → synthesis | OMOMO | 30.8% → 22.7% | 11.4% → 0.0% |

For G1 on GRAB, the gap is 45.0 percentage points in the share of frames with penetration. Only the synthesized trajectories had to pass checks related to the very quantities the evaluator scores. The authors scored UMR and motion capture directly. The comparison measures contact quality in the data a user receives. It cannot separate the benefit of planning on the target hand from the benefit of discarding poor trajectories. The SMPL-X rows also show why a claim of less than 1% penetration applies only to the two robots. [§4.2](https://arxiv.org/pdf/2612.29980v1#page=7)

### How many different motions survive?

The authors match total duration over ten random subsamples. On G1, they jointly cluster relative wrist and object trajectories into 64 groups. Higher normalized entropy means that the motions occupy those groups more evenly. Entropy rises from 0.82 to 0.86 on GRAB and from 0.81 to 0.85 on OMOMO. Yet distinct grasps per object rise from 8.3 to 9.5 on GRAB and **fall from 10.0 to 9.0 on OMOMO**. A similar starting grip can lead to several different paths. A separate vision-language judge, blind to source, rates SMPL-X motion on a five-point scale. Motion capture scores 5.0 on both sets and synthesis scores 4.8 and 4.5 respectively. [Table 3 and §4.3](https://arxiv.org/pdf/2612.29980v1#page=7)

The G1 object corpus contains 4,845 GRAB, 1,985 OMOMO and 1,341 BEHAVE rollouts. Together they cover 171 task sets, 73 distinct objects and 54.3 hours. Stairs, squatting, sitting and multi-room tasks bring the total above 70 hours. The [project visualization dated December 15](https://zhuyf456.github.io/InterHarness/#datamap) shows an earlier snapshot of 7,416 rollouts. The count of 8,171 here comes from the [December 18 paper, Table 4](https://arxiv.org/pdf/2612.29980v1#page=8).

The saved body, hand and object trajectories also support visual variation. The authors place the same apple transfer and its shelves in five furnished iTHOR rooms and use Blender Cycles to render follow and head cameras. The motion stays fixed as the backgrounds change. [GRAIL uses generated video to reconstruct an interaction before retargeting it to G1](/paper/briefs/grail/). In InterHarness the verified interaction comes first and supplies the motion for the rendered views. [Fig. 6 and §4.5](https://arxiv.org/pdf/2612.29980v1#page=8)

### Who counts toward a 98% first pass?

Across six development batches, the share passing on the first attempt rose from 88% to 98% for GRAB and from 56% to 72% for OMOMO. Runs that never passed were dropped from the denominator. These percentages bound the first-pass rate from above. The blue curves also dip in intermediate batches. Among reviewed runs, critic errors fell from 24% to 8% and from 14% to 4%, with human annotators checking a sample for missed defects and false alarms. The paper gives no sample sizes for these reviews. The skills and programs also evolved, so the trend cannot isolate the effect of adding tests. [§4.4](https://arxiv.org/pdf/2612.29980v1#page=7) · [Fig. 7](https://arxiv.org/pdf/2612.29980v1#page=8)

{% assign batches = page.figures[3] %}
{% include paper-figure.html figure=batches lang="en" %}

## Further Analysis

The design worth carrying over is to bind a test to the skill that can violate it, so the exit walk in a delivery inherits the same foot checks as an approach.

**Limitation (authors).** The paper leaves the effect on a learned downstream policy open. [Limitations](https://arxiv.org/pdf/2612.29980v1#page=9)

**Proposed check.** Score every generated G1 trajectory before filtering, then apply the same geometric checks to UMR and InterHarness on matched tasks. Report the hours retained and the penetration rate before and after selection for each source. [Table 2](https://arxiv.org/pdf/2612.29980v1#page=6)

### Related Papers

- [How Thinker-RSI separates repairs to task checks from updates to the action and prediction models](/paper/p/2612.18668/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 사람이 물건을 들고 걷는 동작을 로봇에 옮기면 손가락 길이와 팔이 닿는 범위가 달라서 손이 물체를 놓치거나 표면 안으로 파고든다.
- **기여.** InterHarness는 각 손에서 유지되는 grasp를 먼저 시험하고 이를 기준으로 simulation trajectory를 만든다. 보행과 자세 전환, 여러 방을 오가는 과제까지 합치면 G1 데이터만 70시간을 넘는다.
- **Novelty.** Coding agent가 영상에서 발견한 결함을 코드로 검사할 수 있게 만든다. 이후 프로그램은 앞서 만든 skill과 검사 절차를 함께 물려받는다.
- **검증.** GRAB 물체를 다룬 G1의 손이 물체 안으로 2 mm 넘게 들어간 frame 비율은 UMR로 사람 동작을 옮긴 경우 45.5%, InterHarness가 선별한 경우 0.5%였다.
- **한계.** 합성한 데이터에만 선별 절차를 적용했다. 운반 중에는 물체가 손목과 함께 강체로 움직인다고 가정했고, 이 데이터로 학습한 policy의 성능은 아직 평가하지 않았다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 봉투를 식탁에 놓은 다음에는 무엇을 검사할까?

배달을 시작한 지 57초, 음식 봉투는 식탁 위에 놓였다. 화면 속 Unitree G1은 앞으로도 24.4초를 더 움직인다. 출구로 걸어가는 동안 바닥을 짚은 발이 쭉 미끄러진다고 가정해 보자. 봉투가 마지막에 어디 있는지만 확인하면 이 결함을 놓친다. 반면 보행 skill에 발의 미끄럼을 검사하는 코드가 딸려 있으면 이 동작 전체를 데이터에서 제외할 수 있다. 발이 미끄러지는 상황은 설명을 위한 예시다. 저자들이 공개한 81.4초짜리 배달 프로그램과 검사 순서는 [그림 3a](https://arxiv.org/pdf/2612.29980v1#page=5)에서 확인할 수 있다.

Coding agent는 자연어로 쓴 과제와 사용할 수 있는 skill 문서를 읽는다. 문서에는 각 skill에 넘길 인자, 검사 항목, 동작이 가능한 조건이 적혀 있다. Agent가 작성할 프로그램은 세 가지를 정해야 한다. 로비의 구조와 물체 위치를 어떤 분포에서 뽑을지, 각 배치에서 어디에 서서 어느 손으로 무슨 skill을 실행할지, 마지막에 어떤 상태가 되어야 과제가 끝나는지다. 저자들은 Claude Code에서 Claude Opus 5.5와 Fable 5.2를 썼다. 표본으로 뽑은 장면들에서 검사를 통과한 프로그램은 그 뒤로 seed를 바꿔 가며 스스로 데이터를 생성한다. [3.4절과 4.1절](https://arxiv.org/pdf/2612.29980v1#page=6)

배달 프로그램은 로비를 하나 뽑고 6자유도 BrainCo Revo2 손을 장착한 G1의 동작을 구성한다. 로봇은 보관함까지 걸어가 6~9초에 봉투를 집는다. 각 skill은 앞선 skill이 끝났을 때의 로봇 관절 구성과 물체 상태를 입력으로 받는다. 코드의 `seq.end`가 이 연결을 맡는다. 문 앞에서 그 의미가 분명해진다. 19~26초에 문을 밀기 시작할 때 이미 한 손에 봉투가 들려 있다. 다음 호출은 그 상태에서 26~53초에 단차를 넘어 식탁까지 봉투를 운반해야 한다. 53~57초에 봉투를 내리고 손가락을 편 뒤 손을 뺀다. 그제야 출구로 향한다. [그림 3과 3.2절](https://arxiv.org/pdf/2612.29980v1#page=5)

프로그램은 봉투를 집고 운반하고 내려놓는 구간과 출구로 걸어가는 구간까지 모두 검사한 뒤에야 동작을 채택한다. 봉투를 식탁에 놓았는지 확인하는 목표 조건에 각 skill의 검사와 이전 영상 검토에서 추가된 검사까지 합친다. 식 1에서 측정한 위반량은 항목마다 정한 허용값 이하여야 한다. 배달을 완수해도 발이 허용 범위보다 많이 미끄러졌다면 탈락한다. 같은 그림 아래쪽의 세탁 프로그램에는 장난감이 세탁조 안에 들어갔는지와 세제를 부었는지가 목표 조건으로 함께 들어간다. [식 1](https://arxiv.org/pdf/2612.29980v1#page=4) · [그림 3b](https://arxiv.org/pdf/2612.29980v1#page=5)

{% assign programs = page.figures[1] %}
{% include paper-figure.html figure=programs lang="ko" %}

### 물체를 집을 때 손목 목표는 어디에서 오는가?

손가락을 오므리는 동안 물체가 조금 밀렸다고 해 보자. 손을 닫기 전의 손목 자세를 그대로 가져다 쓰면 물체가 자리를 잡은 뒤의 표면과 손가락 위치가 어긋난다. 첫 번째 도구는 MuJoCo에서 팔을 떼어 내고 자유롭게 움직이는 손만으로 grasp 후보를 시험한다. 모든 손가락이 동시에 닫히기 시작할 때 물체가 움직여도 되는 거리는 최대 1 cm다. 물체를 12 cm 들어 올리고 중력을 평소의 1.5배로 키우거나 31도 기울이고 흔들어도 손에서 빠지지 않아야 한다. G1으로 나무 의자를 잡는 예시에서는 후보 186개 중 3개, 22자유도 Sharpa Wave 손을 단 H2로 장스탠드를 잡는 예시에서는 3,240개 중 4개가 남았다. 배달 봉투에 대한 후보 수는 논문에 없다. [그림 2](https://arxiv.org/pdf/2612.29980v1#page=3) · [3.1절](https://arxiv.org/pdf/2612.29980v1#page=4)

물체가 자리를 잡으면 그때의 물체 pose를 나타내는 변환의 역행렬을 손목 pose에 왼쪽에서 곱한다. 이렇게 얻은 물체 좌표계의 손목 자세가 grasp anchor다. 물체를 다른 위치에 놓아도 이 상대 자세를 이용해 새 손목 목표를 구할 수 있다. Planner는 몸을 세울 위치와 접근 방향을 바꿔 가며 inverse kinematics로 그 목표에 닿는지 확인한다. 관절 한계와 충돌까지의 여유를 확보한 후보 중 비용이 가장 낮은 자세를 고른다.

팔은 접근 축을 따라 목표에서 7 cm 뒤로 물러난 지점을 거친다. 손목이 목표에 도달하면서 각 손가락은 물체 표면에 닿는 순간 따로 멈춘다. 일단 잡은 물체는 운반하는 내내 손목과 함께 강체로 움직인다. 처음 수행한 시험은 지정한 교란에도 물체를 잡고 있었다는 근거다. 이후 운반 동작을 구성할 때에는 그 접촉이 계속 유지된다고 가정한다. [3.1~3.2절](https://arxiv.org/pdf/2612.29980v1#page=4) · [물체 운반과 배치](https://arxiv.org/pdf/2612.29980v1#page=5)

### 손과 발의 동작은 어떻게 맞추는가?

두 번째 도구는 소수의 목표점으로 전신 관절의 움직임을 만드는 tracker다. G1, H2, MANO 손을 쓰는 사람 모델 SMPL-X에 대해 각각 하나씩 학습한다. 학습 환경은 mjlab이고, 학습 데이터는 BONES-SEED의 motion capture를 각 몸에 맞게 옮겨서 만든다. 먼저 SuperMimic으로 전체 동작을 참조하는 teacher를 학습한다. 이때 학습한 미분 가능한 world model을 통해 teacher policy를 최적화한다. 이후 distillation으로 teacher의 동작을 따라 하는 tracker가 매 시점 다섯 곳의 목표만으로도 움직일 수 있게 한다. 몸통과 양쪽 손목에는 위치와 방향을, 양쪽 발목에는 위치를 준다. 출력은 전체 구간의 전신 관절 구성이다. 이렇게 미리 보행과 자세 추종을 배워 두었기 때문에 새 배달 경로를 사람이 직접 시연할 필요가 없다. [3.1절 식 2](https://arxiv.org/pdf/2612.29980v1#page=4)

평지에서도 G1이 실제로 디딘 위치는 계획한 발자국에서 최대 8 cm까지 벗어난다. 저자들은 걸음에 맞춰 골반이 흔들리는 성분을 남기고 골반 궤적을 원래 경로에 맞춘 다음 inverse kinematics로 다리를 다시 맞춘다. 계단에서는 추가로 힘을 가한다. 별도 사례인 의자 운반을 보면 골반과 공중에 든 발에 스프링과 댐퍼를 모사한 힘이 작용한다. 계획한 위치와 속도에서 벗어나는 정도에 따라 힘을 조절하고 최대 크기를 제한한다. 채택한 동작의 발 미끄럼 속도 0.08 cm/s와 발을 들어 올린 높이 4.9 cm는 이런 보조가 들어간 값이다. 쪼그려 앉거나 의자에 앉는 자세는 기구학적으로 덧붙이고, 무게를 받는 상태에서 균형과 구동기 토크 한계를 더 검사한다. [식 3](https://arxiv.org/pdf/2612.29980v1#page=4) · [3.3절](https://arxiv.org/pdf/2612.29980v1#page=5) · [그림 4](https://arxiv.org/pdf/2612.29980v1#page=6)

{% assign stairs = page.figures[2] %}
{% include paper-figure.html figure=stairs lang="ko" %}

### 검사를 통과하지 못한 동작이 다음 프로그램에 남기는 것

배달 프로그램은 검사에서 하나라도 탈락하면 저장할 동작을 반환하지 않는다. 개발 중에는 각 검사에서 위반이 가장 심했던 값과 해당 frame, 문제가 생긴 관절이나 접촉 쌍을 기록한다. Agent는 이 정보를 바탕으로 장면을 뽑는 방식이나 로봇이 설 위치, skill 인자를 고친 다음 다시 동작을 생성해 검사한다. 필요한 skill이 없다면 검사 코드와 함께 추가한다. 이 정보가 프로그램 작성자에게 돌아가는 시점은 rollout이 끝난 뒤다. 보행 중 매 걸음마다 영상 모델이 방향을 지시하는 과정은 원문에 없다. [3.3~3.4절](https://arxiv.org/pdf/2612.29980v1#page=5)

별도의 vision-language critic은 렌더링한 rollout 영상만 본다. 기존 검사를 다 통과했어도 물체를 잡으러 손을 뻗는 중에 손가락이 선반을 스치는 장면을 발견할 수 있다. Coding agent는 이 지적을 수치로 측정하는 코드를 짠다. 이전에 채택한 정상 사례가 잘못 탈락하지 않도록 허용값을 정하고, 원인이 된 skill이나 프로그램을 수정한 뒤 공용 검사 목록에 새 항목을 넣는다. 저자들은 선반 접촉과 손목이 지나치게 비틀린 사례를 들지만 두 검사의 구체적인 허용값을 공개하지 않았다. [ASPIRE에서 다음 agent가 이전에 성공한 수정법을 검색하는 방식](/paper/p/2607.00272/)과 비교해 보자. InterHarness에서는 agent가 당시 상황을 따로 떠올릴 필요 없이 이후의 해당 동작마다 새 검사가 실행된다. [식 4](https://arxiv.org/pdf/2612.29980v1#page=6) · [4.4절](https://arxiv.org/pdf/2612.29980v1#page=8)

## 검증 결과

### 45%p 차이에는 어떤 효과가 섞여 있는가?

저자들은 GRAB의 작은 물체와 가구를 비롯한 OMOMO의 큰 물체를 썼다. 두 방식에 같은 물체 mesh를 쓰고 좌우 반전한 동작은 제외했지만, InterHarness는 과제를 자체적으로 구성했다. 로봇 두 종류의 baseline은 사람의 움직임을 대상 로봇에 옮기는 UMR이다. 저자들은 몸의 관절만 다루던 UMR의 대응 관계를 손가락 관절까지 확장했다. SMPL-X에서는 원래의 motion capture가 baseline이다. 모든 데이터를 같은 평가기로 30 Hz에서 채점했다. 관절 궤적과 물체의 pose 및 mesh를 읽고 물체를 운반하는 구간을 기하학적으로 추정한다. 실물 손끝 센서로 측정한 힘은 이 비교에 쓰이지 않았다. [4.1절과 표 2](https://arxiv.org/pdf/2612.29980v1#page=6)

**Pen2mm**는 전체 frame 중 손이 물체 안으로 2 mm 넘게 들어간 frame의 비율이다. **Float**는 물체를 운반하는 frame만 모은 뒤 물체에서 5 mm 이내에 신체 부위가 하나도 없는 frame의 비율을 구한다. 아래 화살표의 왼쪽이 baseline, 오른쪽이 InterHarness다. 표 2에는 각 비율을 구할 때 쓴 실제 frame 수가 없다.

| 동작의 offline 평가 | 물체 | Pen2mm | Float |
| --- | --- | --- | --- |
| G1 + Revo2, UMR → 합성 | GRAB | 45.5% → 0.5% | 10.4% → 0.0% |
| G1 + Revo2, UMR → 합성 | OMOMO | 29.6% → 0.9% | 34.9% → 1.0% |
| H2 + Sharpa Wave, UMR → 합성 | GRAB | 46.7% → 0.7% | 12.3% → 0.0% |
| H2 + Sharpa Wave, UMR → 합성 | OMOMO | 30.5% → 0.8% | 33.0% → 1.0% |
| SMPL-X, motion capture → 합성 | GRAB | 52.4% → 23.4% | 0.6% → 0.0% |
| SMPL-X, motion capture → 합성 | OMOMO | 30.8% → 22.7% | 11.4% → 0.0% |

G1으로 GRAB 물체를 다룰 때 손이 물체 안으로 파고든 frame 비율의 차이는 45.0%p다. 평가 지표와 밀접한 검사를 미리 통과해야 했던 쪽은 합성한 동작뿐이다. 저자들은 UMR로 옮긴 동작과 원래 motion capture에는 같은 선별 절차를 적용하지 않고 바로 점수를 매겼다. 따라서 두 결과는 사용자가 받아 보는 데이터의 접촉 품질을 비교하는 데 유용하다. 로봇 손에 맞춰 직접 동작을 계획한 효과와 나쁜 동작을 버린 효과가 각각 얼마인지는 이 비교로 가려낼 수 없다. SMPL-X 두 행을 보면 관통이 1% 미만이라는 설명도 두 로봇에만 적용된다는 점이 드러난다. [4.2절](https://arxiv.org/pdf/2612.29980v1#page=7)

### 검사를 통과하고도 동작이 얼마나 다양하게 남았나?

저자들은 두 데이터의 총 재생 시간을 맞추는 무작위 추출을 열 번 반복했다. G1에서 손목과 물체의 상대 궤적을 두 출처에서 모아 64개 군집으로 나눈다. 정규화한 entropy가 클수록 여러 군집에 동작이 고르게 퍼져 있다는 뜻이다. GRAB에서는 0.82에서 0.86으로, OMOMO에서는 0.81에서 0.85로 올랐다. 반면 물체당 서로 다른 grasp 수는 GRAB에서 8.3개에서 9.5개로 늘고 **OMOMO에서는 10.0개에서 9.0개로 줄었다**. 처음 잡은 자세가 비슷해도 이후에 물체를 옮기는 경로는 다양할 수 있다. 사람처럼 보이는지는 SMPL-X 영상의 출처를 가리고 별도의 vision-language 모델로 평가했다. 5점 척도에서 motion capture는 양쪽 모두 5.0점, 합성 동작은 각각 4.8점과 4.5점이었다. [표 3과 4.3절](https://arxiv.org/pdf/2612.29980v1#page=7)

G1의 물체 상호작용 데이터는 GRAB 4,845회, OMOMO 1,985회, BEHAVE 1,341회다. 합치면 과제 묶음 171개와 서로 다른 물체 73개에 걸쳐 54.3시간이다. 여기에 계단 오르기, 쪼그려 앉기, 의자에 앉기, 여러 방을 오가는 과제를 더하면 70시간을 넘는다. [12월 15일 기준 프로젝트 시각화](https://zhuyf456.github.io/InterHarness/#datamap)에는 당시의 7,416회가 표시된다. 이 글의 합계 8,171회는 [12월 18일자 논문 표 4](https://arxiv.org/pdf/2612.29980v1#page=8)를 따랐다.

몸과 손, 물체의 궤적을 저장해 두면 같은 동작을 다른 배경에서도 보여 줄 수 있다. 저자들은 사과를 다른 선반으로 옮기는 동작과 선반을 함께 iTHOR의 방 다섯 곳에 배치했다. Blender Cycles로 로봇을 따라가는 외부 카메라와 머리 카메라에서 본 화면을 렌더링한다. 방의 조명과 배경이 바뀌어도 동작은 고정된다. [GRAIL은 생성 영상에서 사람과 물체의 상호작용을 복원한 뒤 G1으로 옮긴다](/paper/briefs/grail/). InterHarness에서는 검증을 마친 동작이 먼저 있고 그 동작을 이용해 여러 시점의 영상을 만든다. [그림 6과 4.5절](https://arxiv.org/pdf/2612.29980v1#page=8)

### 첫 시도 통과율 98%의 분모는 무엇인가?

여섯 번의 개발 batch를 거치며 첫 시도에 검사를 통과한 비율이 GRAB에서 88%에서 98%로, OMOMO에서는 56%에서 72%로 올랐다. 끝내 통과하지 못한 실행은 분모에서 빠진다. 따라서 이 수치는 모든 실행을 기준으로 구한 첫 시도 통과율의 상한이다. 파란 선이 중간에 내려가는 batch도 있다. 영상을 검토한 실행 중 critic이 잘못 판정한 비율은 각각 24%에서 8%로, 14%에서 4%로 낮아졌다. 사람이 일부 표본을 다시 살펴 놓친 결함과 잘못 울린 경보를 셌다. 논문은 이때 검토한 표본 수를 밝히지 않았다. 그사이 skill과 프로그램도 함께 바뀌었으므로 이 추세에서 검사 추가만의 효과를 분리하기는 어렵다. [4.4절](https://arxiv.org/pdf/2612.29980v1#page=7) · [그림 7](https://arxiv.org/pdf/2612.29980v1#page=8)

{% assign batches = page.figures[3] %}
{% include paper-figure.html figure=batches lang="ko" %}

## 추가 분석

배달을 마치고 나가는 걸음에도 물체에 접근할 때와 같은 발 검사가 적용되도록, 결함이 생길 수 있는 skill에 검사 코드를 붙여 두는 설계를 가져올 만하다.

**한계(저자).** 이 데이터로 학습한 downstream policy에 어떤 효과가 있는지는 아직 평가하지 않았다. [한계](https://arxiv.org/pdf/2612.29980v1#page=9)

**확인 제안.** 과제를 맞춘 G1 동작을 선별하기 전에 모두 채점하고 UMR과 InterHarness에 같은 기하 검사를 적용해 보자. 출처별로 남은 데이터의 분량과 선별 전후의 관통 비율을 함께 보고하면 두 효과를 가려내는 데 도움이 된다. [표 2](https://arxiv.org/pdf/2612.29980v1#page=6)

### 관련 논문

- [Thinker-RSI가 과제 검사 절차를 고친 효과와 행동·예측 모델을 갱신한 효과를 구분한 방법](/paper/p/2612.18668/)
