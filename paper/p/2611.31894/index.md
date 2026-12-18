---
layout: paper-brief
nav_exclude: true
section: paper
title: "RESET: One Demonstration, One Verified World, Self-Improved Skills Across Embodiments"
description: "RESET builds and checks a MuJoCo simulation from one demonstration per task. Programs refined in simulation completed 223 of 280 physical trials across four robots."
paper_id: arxiv:2611.31894
permalink: /paper/p/2611.31894/
comment_id: paper-2611.31894
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-11-24
language: en
comments: true
authors: [Zheng Sun, Zhuo Li, Zhihao Li, Heng Yi Sim, Ge Wang, Ziyue Zhu, Mingkai Jia, Fei Chen]
affiliations: [The Chinese University of Hong Kong, "The Chinese University of Hong Kong, Shenzhen", Nankai University, The Hong Kong University of Science and Technology]
venue: arXiv preprint
paper_version: v2
paper_url: https://arxiv.org/abs/2611.31894v2
aliases: [RESET]
resource_links:
  - {label: Project and video, url: "https://zainzh.github.io/RESET/"}
  - {label: Code and worlds, url: "https://github.com/ZainZh/RESET"}
summary: "RESET uses one successful robot demonstration per task to build a MuJoCo world, check its geometry and define success. Four robots practiced in these shared worlds and their frozen programs completed 223 of 280 physical trials, with large differences between embodiments."
summary_ko: "RESET은 task당 한 번의 성공 시연으로 MuJoCo 환경을 만들고, 같은 시연으로 복원한 기하를 점검하고 성공 조건을 정한다. 네 로봇이 이 환경에서 연습한 뒤 frozen program으로 실물 280회 중 223회 성공했으며, 성능은 embodiment에 따라 크게 달랐다."
paper_format: method
paper_tags: [domain.robotics, topic.robot-manipulation, topic.contact-rich-manipulation, topic.agentic-robotics, topic.robot-learning, contribution.method, artifact.policy, artifact.evaluation-protocol, system.code-as-policy, agent.code-generation, agent.skill-library, transfer.cross-embodiment-transfer, transfer.real-to-sim, transfer.sim-to-real, release.open-code, release.evaluation-code, release.simulator-assets, release.demo-video]
featured_tags: [transfer.cross-embodiment-transfer, system.code-as-policy, transfer.real-to-sim, transfer.sim-to-real, unseen.unseen-layout]
conditions:
  - label: "Rebuild and Examine · one xTrainer demonstration per task · contact replay and rendered silhouettes"
    source: "Sections 3.2–3.4, Fig. 2 and Appendix B"
    tags: [methodrole.proposed-method, exposure.one-shot, datasource.robot-demonstrations, dataunit.trajectory, modality.proprioception, transfer.real-to-sim, sim.mujoco, execution.open-loop, protocol.automated-scoring, annotation.segmentation-mask]
    sensors:
      - [modality.rgb-d, origin.measured, use.reference-measurement, stage.data-collection]
  - label: "xTrainer · code revisions on diagnostic and adoption layouts · final evaluation on 50 blind layouts per task"
    source: "Sections 3.5–4.2, Table 1"
    tags: [methodrole.proposed-method, family.llm, agent.failure-recovery, mechanism.iterative-refinement, action.policy-code, protocol.automated-scoring, evalenv.simulation, sim.mujoco, armcount.bimanual, eef.parallel-gripper, evalcoverage.multi-task-evaluation, exposure.held-out, unseen.unseen-layout, metric.success-rate]
  - label: "xTrainer baselines · open-loop replay and three zero-shot code samples per task"
    source: "Table 1 and Section 4.2"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, unseen.unseen-layout, metric.success-rate]
  - label: "Per-task π₀.₅ · 6,000 fine-tuning steps on 100 successful RESET trajectories per task"
    source: "Section 4.2 and Table 1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.fine-tuning, traincoverage.single-task-training, datasource.simulation-data, evalenv.simulation, sim.mujoco, unseen.unseen-layout, metric.success-rate]
  - label: "Per-task Diffusion Policy · trained from scratch on the same 100 trajectories per task"
    source: "Section 4.2 and Table 1"
    tags: [methodrole.baseline, modelname.diffusion-policy, mechanism.diffusion, learning.imitation-learning, traincoverage.single-task-training, datasource.simulation-data, evalenv.simulation, sim.mujoco, unseen.unseen-layout, metric.success-rate]
  - label: "Defective reconstructions · separate geometry, mass and friction perturbations"
    source: "Tables 2–4"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, probe.controlled-ablation, probe.stress-test, robust.object-perturbation, metric.success-rate]
  - label: "Mug-Box and Open Drawer · outcomes alone vs. node evidence · adoption rule ablation"
    source: "Table 6"
    tags: [methodrole.ablation, evalenv.simulation, sim.mujoco, probe.controlled-ablation, task.handover, object.articulated-object, metric.success-rate]
  - label: "Shared worlds · simulated Dual-arm Franka, ARX LIFT2 and Unitree G1 · no target demonstrations"
    source: "Table 5 and Section 4.5"
    tags: [methodrole.proposed-method, evalenv.simulation, sim.mujoco, transfer.cross-embodiment-transfer, evalcoverage.multi-embodiment-evaluation, unseen.unseen-robot, unseen.unseen-layout, armcount.bimanual, metric.success-rate]
  - label: "Physical xTrainer, Dual-arm Franka and ARX LIFT2 · eight tasks × ten trials per robot"
    source: "Table 5 and Section 4.6"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, armcount.bimanual, scenario.tabletop, scenario.multi-stage, evalcoverage.multi-task-evaluation, evalcoverage.multi-embodiment-evaluation, task.pick-and-place, task.handover, task.tool-use, metric.success-rate]
  - label: "Physical Unitree G1 · four tasks × ten trials · 13/40"
    source: "Table 5 and Sections 4.6–5"
    tags: [methodrole.proposed-method, evalenv.real-robot, transfer.sim-to-real, transfer.cross-embodiment-transfer, armmodel.unitree-g1, embodiment.humanoid, eef.dexterous-hand, morphology.five-finger, armcount.bimanual, evalcoverage.multi-task-evaluation, metric.success-rate]
figures:
  - image: /paper/p/2611.31894/images/reset-method.png
    alt: {en: "The five RESET stages from an RGB-D demonstration to a verified practice world and robot-specific programs.", ko: "RGB-D 시연으로 연습 환경을 검증하고 로봇별 프로그램을 얻는 RESET의 다섯 단계."}
    caption: {en: "Follow the apple from Rebuild into Examine. The same recording supplies a contact replay and a pre-contact silhouette. At the right, target robots receive the checked world and criterion and can practice their own programs.", ko: "Rebuild의 사과를 Examine까지 따라가 보자. 시연 하나가 접촉 동작을 재생할 명령과 접촉 전 silhouette를 모두 제공한다. 오른쪽의 target robot은 확인된 환경과 성공 조건을 받아 각자 프로그램을 연습한다."}
    locator: Fig. 2
    source: https://arxiv.org/pdf/2611.31894v2#page=4
  - image: /paper/p/2611.31894/images/reset-apple-revision.png
    alt: {en: "The apple beside the bowl, a left-arm inverse-kinematics failure record, the revised height loop and the apple inside the bowl.", ko: "그릇 옆에 멈춘 사과, 왼팔 inverse kinematics 실패 기록, 수정된 높이 탐색 loop, 그릇에 들어간 사과."}
    caption: {en: "The grasp has already succeeded in the left image. The failure record identifies an unreachable move, so the edit tries lower motion targets. The right frame shows a successful execution after the edit.", ko: "왼쪽에서 사과는 이미 잡혀 있다. 실패 기록이 도달하지 못한 이동 단계를 가리키므로, 수정한 코드는 더 낮은 목표 높이를 차례로 시도한다. 오른쪽은 수정 후 성공한 한 번의 실행이다."}
    locator: Fig. S4
    source: https://arxiv.org/pdf/2611.31894v2#page=13
  - image: /paper/p/2611.31894/images/reset-rollouts.png
    alt: {en: "Demonstrations above their rebuilt scenes and physical execution examples from four robots.", ko: "여덟 시연과 각각의 복원 장면, 네 실물 로봇의 동작 및 완료 장면."}
    caption: {en: "Across the top, pair each demonstration with its reconstructed scene. Below, each pair shows a robot during and after a task. Only xTrainer supplied demonstrations. Read Table 5 for all attempts, including failures.", ko: "위쪽에서 각 시연과 그 아래의 복원 장면을 짝지어 보자. 아래쪽 두 장씩은 각 로봇의 동작 중·완료 장면이다. 시연은 xTrainer에서만 수집했다. 실패를 포함한 전체 실행 횟수는 Table 5에 있다."}
    locator: Fig. 3
    source: https://arxiv.org/pdf/2611.31894v2#page=6
---

## At a Glance

- **Problem.** Iterating on a manipulation program needs a scene that can reset and a scorer that can recognize success. A new physical task usually comes with neither.
- **Contribution.** One successful xTrainer demonstration supplies a practice world, the terminal object relation and a recorded motion against which to check the reconstruction. Other robots can practice in that world without giving another demonstration.
- **Novelty.** Open-loop replay tests whether simulated contact reproduces the motion. Silhouette overlap checks camera and object geometry. An independent, read-only scorer then evaluates revisions to skill code.
- **Evidence.** Across eight tasks on the simulated source robot, RESET averaged 97.0% on sealed layouts. Frozen programs succeeded in 223/280 physical trials across four robots.
- **Limitation.** A demonstration weakly constrains mass and friction. The simulated G1 also fixes the lower body, while arm motion shifts the base on hardware. Its physical result was 13/40 on four tasks. [Tables 2, 4 and 5](https://arxiv.org/html/2611.31894v2#S4.SS3)

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Consider an apple and a bowl. A different arm may need a different path, but success still means releasing the apple inside the bowl and leaving it there at rest. Where [ReSkill](/paper/p/2611.10510/) starts with a place to practice and a criterion to score each attempt, RESET first builds both from the demonstration. It records one successful execution on the dual-arm xTrainer with parallel grippers. At each time step it records an RGB image, a depth map, a joint-angle vector and a gripper command. The first frame describes the initial layout, the last describes the goal, and the intervening actions let the authors test whether the rebuilt scene behaves plausibly. [§§3.2–3.4](https://arxiv.org/html/2611.31894v2#S3.SS2) · [Task criteria](https://arxiv.org/html/2611.31894v2#A1)

1. **Rebuild the scene and define success.** Robot kinematics across frames constrain the camera pose. SAM 3 segments objects in the first frame. A coding agent using GPT-6 Astra models their meshes in Blender, preserving features such as the bowl cavity. It aligns mesh scale and pose to the depth point cloud, fits the table plane, and exports the scene and robot description to MuJoCo. The demonstrated terminal state gives the containment, release and stillness tests. A person confirms the criterion once per task after the world check. This changed the criterion for one of the eight tasks, requiring the juice carton on the box to remain upright. [§3.3](https://arxiv.org/html/2611.31894v2#S3.SS3) · [§4.2](https://arxiv.org/html/2611.31894v2#S4.SS2)
2. **Examine the world.** Reset the objects to the first frame and replay the joint and gripper commands open-loop. The apple must move through simulated contact. Compare reproduced grasps and object displacement against the recording. Separately, render the objects before contact and compute silhouette intersection-over-union, the fraction of the combined mask area covered by both masks. The two measurements rank reconstructions of the same scene. An oversized apple can disagree before the grasp, while a low table can put the gripper above the fruit during replay. Practice can vary the remaining uncertain mass and friction. [§3.4](https://arxiv.org/html/2611.31894v2#S3.SS4) · [Appendix B](https://arxiv.org/html/2611.31894v2#A2)
3. **Revise the code in simulation.** The controller binds object roles and skill calls to graph nodes with entry checks, exit checks and retry budgets. It reads camera streams, calibration, joint encoders and demonstration-derived contact offsets. The scorer reads the simulated state separately. In one Apple episode the grasp succeeded, but the left arm’s inverse kinematics failed on the move to the bowl. Claude Code with Claude Opus 5.5 located the failed move in the node log and keyframe. The revised skill tries descending target heights until the arm can reach one. This changes executable code between episodes. [§3.5](https://arxiv.org/html/2611.31894v2#S3.SS5) · [Apple revision](https://arxiv.org/html/2611.31894v2#A3)
4. **Select and execute.** The agent diagnoses failures on 20 layouts (DEV 0–19) and keeps a revision only if it succeeds more often on 20 other layouts (DEV 20–39). At convergence or the round limit, the program freezes and runs once across 50 sealed layouts per task (TEST 0–49). At deployment it estimates object poses from segmentation and depth before each node, executes the arm and gripper skill, and advances or retries according to the checks. For Apple the scorer requires release inside the bowl and rest. A successful reach alone gives no credit. [§§3.5–3.6](https://arxiv.org/html/2611.31894v2#S3.SS5) · [Evaluation splits](https://arxiv.org/html/2611.31894v2#S4.SS1)
5. **Transfer to another robot.** Keep the world, criterion and layout distribution. Supply the target robot’s URDF, camera calibration and end-effector contact offsets. It can inherit the graph and notes, reuse compatible functions, and practice new motions for its own geometry. That robot’s selected program then runs on its hardware with zero runtime LLM calls. [§3.6](https://arxiv.org/html/2611.31894v2#S3.SS6)

{% assign apple = page.figures[1] %}{% include paper-figure.html figure=apple lang="en" %}

## Evidence

| Setting | Comparison and denominator | Result |
| --- | --- | --- |
| MuJoCo · xTrainer · eight author-defined tasks | Same 50 blind layouts per task. Replay, three zero-shot code samples per task, per-task π₀.₅ fine-tuning, per-task Diffusion Policy and RESET | Mean success was 8%, 26.8%, 30.8%, 49.8% and **97.0%**, respectively. The learned baselines used the same 100 successful RESET trajectories per task. RESET exceeded Diffusion Policy by 47.2 percentage points under that data budget. [Table 1 and §4.2](https://arxiv.org/html/2611.31894v2#S4.SS2) |
| MuJoCo · Open Drawer · feedback ablation | Same failed starting program and eight-round budget. Full method vs. final outcome alone vs. no hold-out adoption rule | 98% after five rounds vs. 0% and 0% after eight rounds, each on 50 test layouts. [Table 6](https://arxiv.org/html/2611.31894v2#S4.T6) |
| MuJoCo · three target embodiments · no target demonstration | Eight tasks × 50 blind layouts per robot after practice in the shared worlds | Dual-arm Franka 95.5%, ARX LIFT2 79.5%, Unitree G1 77.3%. The function-level comparison found 94.5% unchanged reuse for Franka, while G1 wrote 86.7% of its functions from scratch. [§4.5](https://arxiv.org/html/2611.31894v2#S4.SS5) |
| Physical robots · same frozen programs | Ten attempts per tested task. xTrainer, 7-DoF Dual-arm Franka and ARX LIFT2 ran all eight. Five-finger Unitree G1 ran four | xTrainer 73/80, Franka 76/80, LIFT2 61/80, G1 13/40. Total **223/280 (79.6%)**. On G1’s four hardware tasks the corresponding simulated mean was 84%. [Table 5 and §4.6](https://arxiv.org/html/2611.31894v2#S4.SS6) |

The wrong-world experiment shows how a high score can hide a bad skill. With the table 2 cm too low, an initial Stack Cups program happened to release at a suitable height and scored 98% during practice. Across three runs, those programs reached only 18%, 20% and 18% in the correct world. Practice there produced 96%. Examine flagged 13 of 16 geometric defects that broke a skill. Randomizing mass and friction raised Mug-Box success from 10% to 100% under a threefold mass increase, but Open Drawer stayed at 0% under the same multiplier. [Tables 2–4](https://arxiv.org/html/2611.31894v2#S4.SS3)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="en" %}

## Further Analysis

For cross-embodiment work, the design worth reusing is an object-level success criterion that survives a change of hand. The authors’ heavy-drawer result also shows why geometrically convincing replay leaves uncertainty about interaction forces.

**Proposed check.** In a drawer test with varied pull resistance, hold the reconstructed geometry and visual criterion fixed. Compare vision-only node checks with checks that also read measured contact forces, using the same start layouts and reporting both detected stalls and completed real pulls. [Table 4](https://arxiv.org/html/2611.31894v2#S4.T4) · [Limitations](https://arxiv.org/html/2611.31894v2#S5)

### Related Papers

- [How DemoEvo converts one demonstration into a camera-driven program](/paper/p/2612.19550/)
- [How RehearseBot tests code in a reconstructed scene](/paper/p/2612.24939/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** Manipulation 프로그램을 반복해서 고치려면 초기화할 수 있는 장면과 성공을 판정할 scorer가 필요하다. 새로운 실물 task에서는 대개 두 가지 모두 직접 마련해야 한다.
- **기여.** xTrainer의 성공 시연 하나에서 연습 환경, 물체 사이의 최종 관계, 복원 상태를 점검할 기준 동작을 얻는다. 다른 로봇도 같은 환경에서 추가 시연 없이 연습할 수 있다.
- **Novelty.** Open-loop replay로 시뮬레이션의 접촉이 시연 동작을 재현하는지 보고, silhouette의 겹침으로 카메라와 물체의 기하를 점검한다. 이후 독립된 read-only scorer가 skill 코드의 수정을 평가한다.
- **검증.** Source robot의 여덟 simulation task에서 봉인된 layout 평균 success rate가 97.0%였다. 네 실물 로봇에서 frozen program은 280회 중 223회 성공했다.
- **한계.** 시연 한 번으로 mass와 friction을 추정하기 어렵다. G1은 simulation에서 하체를 고정했지만 실물에서는 팔이 움직일 때 base도 이동했다. G1의 실물 네 task 결과는 13/40이었다. [Tables 2, 4, 5](https://arxiv.org/html/2611.31894v2#S4.SS3)

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

사과와 그릇을 생각해 보자. 팔이 달라지면 사과를 잡아 옮기는 경로는 바뀌지만, 사과를 놓은 뒤 그릇 안에서 멈춰 있어야 한다는 목표는 같다. [ReSkill](/paper/p/2611.10510/)이 연습 환경과 채점 기준을 갖춘 상태에서 코드 수정을 시작한다면, RESET은 그 둘을 시연에서 만드는 과정까지 다룬다. 먼저 parallel gripper를 단 양팔 xTrainer에서 성공 시연을 한 번 기록한다. 각 시점의 데이터는 RGB 영상, depth map, joint-angle vector, gripper command다. 첫 프레임은 초기 배치를, 마지막은 목표를 보여준다. 그 사이의 명령으로는 복원 장면에서 물체가 그럴듯하게 움직이는지 검사할 수 있다. [§§3.2–3.4](https://arxiv.org/html/2611.31894v2#S3.SS2) · [Task별 성공 조건](https://arxiv.org/html/2611.31894v2#A1)

1. **장면을 복원하고 성공 조건 정하기(Rebuild).** 여러 프레임에서 로봇의 기구학과 영상을 맞춰 카메라 pose를 구한다. SAM 3가 첫 프레임의 물체를 분할하면 GPT-6 Astra를 쓰는 coding agent가 Blender에서 그릇의 오목한 내부 같은 형상을 살려 mesh를 만든다. Depth point cloud에 mesh의 크기·위치를 맞추고 테이블 평면을 추정한 다음 로봇 모델과 함께 MuJoCo로 옮긴다. 시연의 최종 상태에서 그릇 안에 있는지, 놓았는지, 멈췄는지를 판정할 조건을 얻는다. 환경 점검 뒤 사람이 task마다 한 번 확인한다. 여덟 task 중 조건을 바꾼 것은 하나였다. 상자 위의 주스 팩은 똑바로 서 있어야 했다. [§3.3](https://arxiv.org/html/2611.31894v2#S3.SS3) · [§4.2](https://arxiv.org/html/2611.31894v2#S4.SS2)
2. **복원한 환경 점검하기(Examine).** 첫 프레임의 배치에서 joint·gripper command를 open-loop로 재생한다. 사과는 simulator의 접촉을 통해 움직여야 한다. 재현된 grasp와 물체의 이동을 시연과 대조한다. 별도로 접촉 전 장면을 렌더링하고 silhouette IoU를 구한다. 두 mask의 합집합 중 겹치는 면적의 비율이다. 이 두 측정값으로 같은 장면의 복원 후보들을 비교한다. 사과를 너무 크게 만들면 잡기 전부터 윤곽이 어긋나고, 테이블이 낮으면 재생 중 gripper가 사과 위를 지나친다. 여전히 불확실한 mass와 friction은 연습할 때 변화시킬 수 있다. [§3.4](https://arxiv.org/html/2611.31894v2#S3.SS4) · [Appendix B](https://arxiv.org/html/2611.31894v2#A2)
3. **Simulation에서 코드 고치기(Self-improve).** Controller는 물체의 역할과 호출할 skill을 graph node에 묶고 시작·완료 조건과 retry budget을 둔다. 입력은 camera stream, calibration, joint encoder, 시연에서 구한 접촉 위치의 상대 offset이다. Scorer는 별도로 simulator state를 읽는다. Apple의 한 episode에서는 사과를 잡은 뒤 그릇으로 이동할 때 왼팔의 inverse kinematics가 풀리지 않았다. Claude Opus 5.5를 쓰는 Claude Code는 node log와 keyframe으로 실패한 이동을 찾았다. 수정된 skill은 팔이 도달할 수 있을 때까지 더 낮은 목표 높이를 차례로 시도한다. Episode 사이에 바뀌는 것은 실행 코드다. [§3.5](https://arxiv.org/html/2611.31894v2#S3.SS5) · [사과 옮기기 수정 사례](https://arxiv.org/html/2611.31894v2#A3)
4. **Version을 선택하고 실행하기(Execute).** Layout 20개(DEV 0–19)에서 실패를 진단하고, 별도의 20개(DEV 20–39)에서 성공 횟수가 늘었을 때 수정본을 채택한다. 수렴하거나 round budget을 다 쓰면 프로그램을 고정하고, 봉인해 둔 task별 50개 layout(TEST 0–49)에서 한 번 평가한다. 배포할 때는 각 node 직전에 segmentation·depth로 물체 pose를 추정하고 arm·gripper skill을 실행한 뒤 조건을 검사해 다음 단계로 넘어가거나 재시도한다. Apple에서 성공하려면 사과를 그릇 안에 놓은 뒤 사과가 멈춰야 한다. 그릇까지 팔이 도달하는 것만으로는 점수를 얻지 못한다. [§§3.5–3.6](https://arxiv.org/html/2611.31894v2#S3.SS5) · [평가 split](https://arxiv.org/html/2611.31894v2#S4.SS1)
5. **다른 로봇으로 이전하기(Transfer).** 환경, 성공 조건, layout 분포를 유지하고 target robot의 URDF, camera calibration, end-effector 접촉 offset을 제공한다. Target은 graph와 개발 기록을 물려받고 호환되는 함수를 재사용하면서 자기 기구학에 맞는 동작을 연습할 수 있다. 그렇게 선택한 프로그램을 해당 실물 로봇에서 runtime LLM 호출 없이 실행한다. [§3.6](https://arxiv.org/html/2611.31894v2#S3.SS6)

{% assign apple = page.figures[1] %}{% include paper-figure.html figure=apple lang="ko" %}

## 검증 결과

| 환경 | 비교 조건과 분모 | 결과 |
| --- | --- | --- |
| MuJoCo · xTrainer · 저자 자체 여덟 task | 같은 task별 blind layout 50개. Replay, task당 세 번 생성한 zero-shot code, task별 π₀.₅ fine-tuning, task별 Diffusion Policy, RESET 비교 | 평균 success rate는 순서대로 8%, 26.8%, 30.8%, 49.8%, **97.0%**였다. 학습형 baseline 둘은 task당 같은 RESET 성공 trajectory 100개를 사용했다. 이 데이터 규모에서 RESET과 Diffusion Policy의 차이는 47.2%p였다. [Table 1과 §4.2](https://arxiv.org/html/2611.31894v2#S4.SS2) |
| MuJoCo · Open Drawer · feedback ablation | 같은 실패 프로그램에서 시작해 최대 여덟 round. 전체 방법, 최종 성공 여부만 제공, hold-out 채택 조건 제거 비교 | 전체 방법은 다섯 round 후 98%, 나머지 둘은 여덟 round 후 각각 0%, 0%였다. 각 평가는 test layout 50개다. [Table 6](https://arxiv.org/html/2611.31894v2#S4.T6) |
| MuJoCo · 추가 시연 없는 세 target robot | 공유 환경에서 연습한 뒤 로봇마다 여덟 task × blind layout 50개 | 양팔 Franka 95.5%, ARX LIFT2 79.5%, Unitree G1 77.3%였다. 함수 단위 비교에서 Franka는 94.5%를 그대로 재사용했고 G1은 86.7%를 새로 작성했다. [§4.5](https://arxiv.org/html/2611.31894v2#S4.SS5) |
| 실물 로봇 · 같은 frozen program | 평가한 task마다 10회. xTrainer, 7-DoF 양팔 Franka, ARX LIFT2는 여덟 task 전부, 다섯 손가락 Unitree G1은 네 task 실행 | xTrainer 73/80, Franka 76/80, LIFT2 61/80, G1 13/40. 합계 **223/280(79.6%)**. G1의 실물 네 task에 대응하는 simulation 평균은 84%였다. [Table 5와 §4.6](https://arxiv.org/html/2611.31894v2#S4.SS6) |

잘못 복원한 환경에서는 높은 점수가 skill의 결함을 감출 수 있다. 테이블을 2 cm 낮추자 Stack Cups의 초기 프로그램이 우연히 적절한 높이에서 컵을 놓아 연습 중 98%를 기록했다. 이 환경에서 세 번 독립적으로 연습한 프로그램을 올바른 환경으로 옮기자 각각 18%, 20%, 18%였다. 올바른 환경에서 연습하면 96%였다. Examine은 skill이 무너진 기하 결함 16건 중 13건을 찾아냈다. Mass·friction을 무작위로 바꿔 가며 연습하면 질량을 세 배로 높인 Mug-Box에서 10%가 100%로 올랐지만, 같은 배수의 Open Drawer는 0%에 머물렀다. [Tables 2–4](https://arxiv.org/html/2611.31894v2#S4.SS3)

{% assign hardware = page.figures[2] %}{% include paper-figure.html figure=hardware lang="ko" %}

## 추가 분석

Cross-embodiment 연구에 가져갈 만한 설계는 손을 바꿔도 유지할 수 있는 물체 중심의 성공 조건이다. 반면 저자들의 무거운 서랍 실험은 기하적으로 그럴듯한 replay만으로 접촉력을 얼마나 알 수 있는지에 한계가 있음을 보여 준다.

**확인 제안.** 서랍을 당기는 데 필요한 저항을 바꾸되 복원 기하와 시각적 성공 조건은 고정한다. 같은 초기 layout에서 영상만 읽는 node와 측정한 접촉력도 읽는 node를 비교하고, 걸림을 감지한 횟수와 실물에서 끝까지 당긴 횟수를 함께 기록할 수 있다. [Table 4](https://arxiv.org/html/2611.31894v2#S4.T4) · [저자가 밝힌 한계](https://arxiv.org/html/2611.31894v2#S5)

### 관련 논문

- [DemoEvo가 한 번의 시연을 카메라 입력으로 실행하는 코드로 옮기는 과정](/paper/p/2612.19550/)
- [RehearseBot이 재구성한 장면에서 코드를 점검하는 방식](/paper/p/2612.24939/)
