---
layout: paper-brief
nav_exclude: true
section: paper
title: "F4R: Failure-Driven Recognition, Reconstruction, Refinement, and Redeployment for Continual Robot Self-Improvement"
description: "F4R trained a UR5 policy around failures reconstructed in simulation. On new configurations of known failures it completed 72 of 80 trials, versus 62 with broad randomization."
paper_id: "arxiv:2609.35575"
permalink: /paper/p/2609.35575/
comment_id: "paper-2609.35575"
date: 2026-12-24
published_on: 2026-09-28
language: en
comments: true
authors: ["Zhuoyuan Yu", "Jiacheng Wang", "Tianle Liu", "Yihua Ren", "Peng Yu", "Chen Bai", "Ziheng Zhang", "Yufei Jia", "Jindou Jia", "Yuhang Zhang", "Xinrui Zhang", "Yujing Shang", "Yuxiang Chen", "Chuhao Zhou", "Tiancai Wang", "Jianfei Yang"]
affiliations: ["Nanyang Technological University", "Xi’an Jiaotong University", "Dexmal", "Tsinghua University", "Beihang University", "Nanjing University"]
venue: "arXiv preprint, 2026"
paper_version: v3
paper_url: https://arxiv.org/abs/2609.35575v3
aliases: ["F4R", "Failure for Rising"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2609.35575v3
  - label: Project
    url: https://yuj0e.github.io/F4R_Website
summary: "F4R turned real robot failures into simulation practice and completed 72 of 80 physical trials on new configurations of known failures. With the same rollout budget, broad randomization produced 62 successes."
summary_ko: "F4R은 실물 로봇이 실패한 상황을 simulation에서 재현해 연습하고, 같은 유형의 실패를 유발하는 새 조건에서 80회 중 72회 성공했다. 같은 rollout 예산으로 조건을 폭넓게 바꿔 학습한 경우는 62회였다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, artifact.training-recipe, issue.distribution-shift, goal.success-improvement, goal.robustness, goal.generalization]
featured_tags: [topic.failure-detection, modelname.pi0-5, transfer.real-to-sim, learning.online-rl, metric.real-robot-success-rate]
conditions:
  - label: "UR5 · outcome check and first visible failure in synchronized deployment video"
    source: "§§3.1–3.2, Eqs. 1–3, Fig. 2A, §4.1"
    tags: [methodrole.proposed-method, family.vlm, role.verifier, modality.language, embodiment.fixed-base-arm, armcount.single-arm, eefmodel.robotiq-2f-85, morphology.two-finger, cameraview.multi-view, dataunit.video-clip, dataunit.trajectory, alignment.time-synchronized, annotation.language-instruction, annotation.success-label, datasource.real-world-data, collectionmethod.policy-rollouts, protocol.automated-scoring]
    sensors:
      - [cameraview.external-camera, origin.measured, use.verifier-input]
      - [cameraview.wrist-camera, site.wrist, origin.measured, use.verifier-input]
  - label: "GPT-5.5 failure diagnosis · match both human labels on 80 recordings across eight tasks"
    source: "§4.3, Table 2"
    tags: [methodrole.proposed-method, family.vlm, role.verifier, protocol.offline-evaluation, evalcoverage.multi-task-evaluation, datasource.real-world-data, dataunit.trajectory, collectionmethod.human-annotation, dataquality.annotation-agreement, probe.error-analysis, robust.visual-shift]
  - label: "One shared workspace from a smartphone video and per-object scans with the wrist D435i"
    source: "§3.3, Eqs. 4–5, Fig. 2B, §§4.1–4.2"
    tags: [methodrole.proposed-method, transfer.real-to-sim, topic.3d-perception, sim.isaac-sim, modality.point-cloud, collectionmethod.autonomous-collection, dataunit.scene, object.articulated-object, scenario.tabletop, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.measured, stage.data-collection]
      - [modality.rgb-d, cameraview.wrist-camera, site.wrist, origin.measured, stage.data-collection]
  - label: "F4R · validate reconstructions using the current policy, then generate MimicGen corrections and train in 256 Isaac Lab environments"
    source: "§3.4, Eqs. 6–10, Fig. 2C, §§4.1–4.2"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, trainstage.co-training, trainstage.fine-tuning, adapt.full-fine-tuning, learning.supervised-learning, learning.imitation-learning, learning.online-rl, execution.action-chunking, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, metric.success-rate, metric.training-time, datasource.real-world-data, datasource.robot-demonstrations, datasource.simulation-data, datasource.synthetic-data, resourcerole.training-source, collectionmethod.synthetic-generation, collectionmethod.policy-rollouts, dataunit.trajectory, annotation.action-label]
  - label: "F4R · real UR5, 20 trials per task and setting on fruit, cup, bowls and drawer"
    source: "§3.1, §3.5, §§4.1–4.2, Table 1"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.full-fine-tuning, transfer.sim-to-real, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, eefmodel.robotiq-2f-85, morphology.two-finger, modality.language, execution.action-chunking, protocol.closed-loop-rollout, task.grasping, task.pick-and-place, object.articulated-object, scenario.tabletop, scenario.multi-stage, exposure.in-distribution, exposure.out-of-distribution, exposure.held-out, unseen.unseen-layout, evalcoverage.multi-task-evaluation, statistics.confidence-interval, statistics.significance-test, metric.success-rate]
  - label: "Base · initial policy on the four UR5 tasks"
    source: "§§4.1–4.2, Table 1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, evalenv.real-robot, metric.success-rate, scenario.tabletop, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout]
  - label: "Targeted BC · one hour of real corrective data collection, same four physical tasks"
    source: "§4.2, Table 1, Fig. 1"
    tags: [methodrole.baseline, learning.behavior-cloning, datasource.real-world-data, datasource.robot-demonstrations, dataunit.trajectory, evalenv.real-robot, metric.success-rate, metric.training-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, probe.matched-baseline, statistics.confidence-interval, statistics.significance-test]
  - label: "RLinf-Co · broad domain randomization with matched architecture, training settings and rollout budget, evaluated on the UR5"
    source: "§§4.1–4.2, Table 1"
    tags: [methodrole.baseline, modelname.pi0-5, family.vla, trainstage.co-training, learning.online-rl, datasource.real-world-data, datasource.simulation-data, transfer.sim-to-real, evalenv.real-robot, metric.success-rate, metric.training-time, evalcoverage.multi-task-evaluation, exposure.in-distribution, exposure.out-of-distribution, probe.matched-baseline]
  - label: "Eight real tabletop tasks · 24 checkpoints trained on 10, 30 or 50 demonstrations"
    source: "§§4.1, 4.4, Fig. 3"
    tags: [evalenv.real-robot, scenario.tabletop, task.insertion, task.pick-and-place, dataquality.data-scaling, datasource.robot-demonstrations, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Same 24 checkpoints in reconstruction · one trial per simulated environment across 100 environments"
    source: "§§4.1, 4.4, Fig. 3"
    tags: [evalenv.simulation, sim.isaac-sim, transfer.real-to-sim, scenario.tabletop, task.insertion, task.pick-and-place, evalcoverage.multi-task-evaluation, dataquality.transfer-evaluation, metric.success-rate]
  - label: "Pick Fruits · layout, lighting, background and distractors with and without Stage II on hardware"
    source: "§4.5, Table 3"
    tags: [methodrole.ablation, evalenv.real-robot, evalcoverage.single-task-evaluation, task.pick-and-place, object.clutter, robust.visual-shift, robust.object-perturbation, probe.stress-test, probe.controlled-ablation, metric.success-rate]
  - label: "Stack Bowls and Pick Fruits · three physical redeployments"
    source: "§§3.5, 4.6, Fig. 4"
    base_model: modelname.pi0-5
    tags: [methodrole.proposed-method, family.vla, evalenv.real-robot, transfer.sim-to-real, protocol.closed-loop-rollout, scenario.tabletop, task.pick-and-place, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "Four real tasks · remove targeting, real supervision or one refinement stage"
    source: "§4.7, Tables 4–5"
    tags: [methodrole.ablation, modelname.pi0-5, evalenv.real-robot, exposure.in-distribution, exposure.out-of-distribution, evalcoverage.multi-task-evaluation, probe.controlled-ablation, metric.success-rate]
figures:
  - image: /paper/p/2609.35575/images/figure-2.png
    alt:
      en: "Four panels follow a failed rollout through visual diagnosis, reconstruction, two stages of training and another deployment."
      ko: "실패한 rollout을 영상으로 진단해 장면을 재구성하고 두 단계의 학습을 거쳐 재배치하는 네 패널."
    caption:
      en: "Follow A through D clockwise. The mesh in B governs physical interaction. The Gaussians render the camera view. The next round starts with the failures that remain or appear in D."
      ko: "A부터 D까지 시계 방향으로 읽는다. B의 mesh가 물리적 상호작용을 담당하고 Gaussian으로 카메라 영상을 그린다. D에서 남거나 새로 발생한 실패가 다음 학습의 출발점이다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2609.35575v3#page=3
  - image: /paper/p/2609.35575/images/figure-3.png
    alt:
      en: "Eight reconstructed tasks beside a scatter plot of real and simulated success rates for 24 checkpoints."
      ko: "재구성한 여덟 과제와 checkpoint 24개의 실물 및 simulation success rate를 비교한 산점도."
    caption:
      en: "Read real success horizontally and simulated success vertically. The drawer crosses sit near the diagonal. Two blue squares for Hang Cup fall far below it."
      ko: "가로축은 실물, 세로축은 simulation success rate다. 서랍 과제를 표시한 ×는 대각선 근처에 있고 Hang Cup의 파란 사각형 두 개는 한참 아래에 있다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2609.35575v3#page=7
  - image: /paper/p/2609.35575/images/figure-4.png
    alt:
      en: "Real success rates for a base policy and three rounds of training on Stack Bowls and Pick Fruits."
      ko: "Stack Bowls와 Pick Fruits의 base policy, 이후 세 번 학습을 거친 policy의 실물 success rate."
    caption:
      en: "The green bars keep rising after the first round. The blue bars reach 100% in round one, leaving no room for further gains on this test."
      ko: "초록색 막대는 첫 회 이후에도 계속 높아진다. 파란색은 첫 회에 이미 100%여서 이 시험으로는 이후의 개선을 더 측정할 수 없다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2609.35575v3#page=8
---

## At a Glance

- **Problem.** A robot that can close a drawer may fail every time the drawer faces a different way. Randomly generating more scenes can give it little practice at that angle.
- **Contribution.** F4R turns failures on a UR5 into simulation exercises for a vision-language-action policy. It returns the trained policy to the arm without collecting new real corrective demonstrations.
- **Novelty.** The current policy helps decide whether a reconstruction is useful. The robot then learns from successful demonstrations adapted to that scene and from its own attempts there.
- **Evidence.** On 80 held-out physical trials, F4R succeeded 72 times, compared with 62 for broad randomization and 57 for behavior cloning with new real corrections.
- **Limitation.** The test changes configurations within failure modes the robot has already encountered. How the update handles a new kind of failure remains open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The drawer is still open. Where did the attempt go wrong?

In *Place Block in Drawer*, the UR5 has to put a block inside and close the drawer. With the drawer turned away from the orientations in the demonstrations, the base policy failed every closing attempt. The authors suspect that it learned a push tied to the original orientation. A push that once drove the drawer along its rails could now push partly across them. That last explanation illustrates the geometry. The paper provides no force trace for the failed push. [§4.2, pp. 6–7](https://arxiv.org/pdf/2609.35575v3#page=6)

The arm carries a Robotiq 2F-85 gripper. One Intel RealSense D435i watches from a fixed position and another rides on the wrist. At each policy query, π₀.₅ takes a visual observation, robot state and language instruction and predicts an **action chunk**, a sequence of H commands starting at the current step. The paper leaves H, command coordinates and units unspecified. It also leaves open how many commands run before the next observation. They describe wrist depth explicitly for object scans. [Eq. 1](https://arxiv.org/pdf/2609.35575v3#page=4) · [§4.1](https://arxiv.org/pdf/2609.35575v3#page=6)

A vision-language model (VLM) compares the initial and final states in both views to score the rollout. An open drawer can establish that the task is unfinished. It cannot tell us whether the gripper dropped the block earlier. For a failed rollout, a module selects intervals around interactions and arranges synchronized pairs of frames in time order with timestamps. The diagnostic agent reads these sequences alongside the endpoints and instruction. It records the earliest failure visible in the frames, its time, subtask and type, relevant objects, suspected scene factors, supporting frames and confidence. [§3.2, Eqs. 2–3](https://arxiv.org/pdf/2609.35575v3#page=4)

### When a realistic drawer is too easy

A person films the workspace once with a phone for 3–5 minutes and spends about 20 minutes verifying it. F4R uses 3D Gaussian Splatting to reconstruct the static scene and aligns it with the Isaac Sim world frame. The robot then scans each relevant object from several wrist poses in about two minutes, recording calibrated RGB-D frames and camera poses. The workspace can serve many attempts. Objects can move independently inside it. [§3.3](https://arxiv.org/pdf/2609.35575v3#page=4) · [Timing, §4.2](https://arxiv.org/pdf/2609.35575v3#page=6)

Fusing the depth maps gives a point cloud at physical scale. ShapeR completes missing geometry, and the system closes holes in the mesh. A VLM and P3-SAM identify how parts move relative to one another, which lets a drawer slide within its housing. Hunyuan3D supplies materials. Renderings of the mesh train aligned Gaussians for camera images, while the mesh governs physical interaction. An image-to-3D model supplies an asset if scanning fails. [Eqs. 4–5, pp. 4–5](https://arxiv.org/pdf/2609.35575v3#page=5)

Suppose the diagnosis points to drawer orientation. F4R would estimate the pose from the recorded frames, vary the angle around that estimate and hold unrelated factors fixed. The authors give the general rule and the observed closing problem but leave the individual diagnosis and angle range unpublished. Now run the current policy across these variations. **A reconstruction qualifies as a training anchor only if the policy succeeds at most 70% of the time.** Above that threshold, the agent diagnoses the failure again. After three rejections F4R uses broad randomization for that failure. [§3.4, Eqs. 6–7](https://arxiv.org/pdf/2609.35575v3#page=5)

### Where the correct push comes from

The failed attempt tells F4R where to practice. Successful past attempts supply the first action targets. Each failure contributes equally to the mixture of practice environments. Both training stages sample from that mixture. [§3.4, Eqs. 7–10](https://arxiv.org/pdf/2609.35575v3#page=5)

1. **Supervised fine-tuning.** MimicGen adapts successful real trajectories to the reconstructed configurations. If too few seeds are available, AnyGrasp proposes additional grasps. F4R updates all π₀.₅ parameters with AdamW to minimize the original demonstration loss plus a weighted supervised loss on simulated corrections.
2. **Reinforcement learning.** The team runs 200 steps of proximal policy optimization (PPO) in simulation with the original sparse task reward. A value head supports generalized advantage estimation, which estimates how well each action chunk did relative to expectation. Divide its probability under the new policy by its probability under the previous policy. Multiply the estimated advantage by this ratio and again by the ratio clipped to 0.9–1.2. PPO maximizes the smaller product. Training updates the policy and value head and keeps an auxiliary supervised loss on the original real data. The paper gives no numerical weights for the two supervised terms added in these stages. [Implementation, §4.1](https://arxiv.org/pdf/2609.35575v3#page=6)

Back on the UR5, the policy tries previous failures and new configurations. Persistent and new failures enter another round. F4R reuses the assets, but each round selects practice cases anew. The paper reports three rounds on two tasks and specifies no universal stopping rule. [§3.5](https://arxiv.org/pdf/2609.35575v3#page=5) · [§4.6](https://arxiv.org/pdf/2609.35575v3#page=8)

## Evidence

### How much did targeting the failures buy?

The authors chose four of their eight tabletop tasks for the main refinement comparison. Each policy had 20 physical trials per task in each setting. In-distribution (ID) starts followed the original demonstration distribution. Out-of-distribution (OOD) starts came from the range of failures seen during deployment. All methods shared fixed test seeds. The exact test configurations stayed out of reconstruction and training. Counts below are my conversions from the reported rates. [§4.1 and Table 1](https://arxiv.org/pdf/2609.35575v3#page=6)

| UR5 test | Base | Targeted BC | RLinf-Co | F4R |
| --- | ---: | ---: | ---: | ---: |
| Pick Fruits · OOD | 8/20 | 17/20 | 18/20 | 20/20 |
| Place Cup on Coaster · OOD | 7/20 | 16/20 | 14/20 | 19/20 |
| Stack Bowls · OOD | 6/20 | 12/20 | 14/20 | 16/20 |
| Place Block in Drawer · OOD | 0/20 | 12/20 | 16/20 | 17/20 |
| OOD overall | 26.25% | 71.25% | 77.5% | 90.0% |
| ID overall | 62.5% | 91.25% | 87.5% | 93.75% |

**Targeted behavior cloning (BC)** spent an hour collecting corrective demonstrations on the robot. Both simulation methods spent 50 minutes preparing and ten collecting trajectories in 256 parallel Isaac Lab environments. Training took about 15 hours for BC and 10–14 hours for the simulation methods, which used four H20 and two RTX 4090 GPUs. With preparation time matched, F4R completed 72/80 OOD trials to BC’s 57/80, a gain of 18.75 percentage points. The protocol leaves trajectory counts and total compute unmatched. The authors report 95% confidence intervals of 81.5–94.8% for F4R and 60.5–80.0% for BC across 80 trials each. [§4.2](https://arxiv.org/pdf/2609.35575v3#page=6)

**RLinf-Co** shares the architecture, training settings and rollout budget with F4R. Changing the training distribution from broad randomization to variations around diagnosed failures raised success from 62/80 to 72/80, a gain of 12.5 percentage points. Five of the ten additional completions came from the cup and just one from the drawer. The drawer’s 16/20 and 17/20 count complete tasks. The paper gives no separate closing rate conditional on getting the block inside. [Table 1](https://arxiv.org/pdf/2609.35575v3#page=6)

### Could the policy discover the correction on its own?

Skipping supervised co-training left PPO with sparse rewards and the auxiliary real-data loss. It reached 32.5% OOD. Co-training alone reached 83.75%, or 67/80. Adding PPO then gained five completions. The authors attribute the weak first result to how rarely the base policy finds a rewarding action sequence. Removing real-data supervision from both stages cost 8.75 points ID and 3.75 points OOD, consistent with the original demonstrations helping preserve earlier skills. [Tables 4–5](https://arxiv.org/pdf/2609.35575v3#page=8)

A separate Pick Fruits test shows where PPO helped. Changing the object layout or background already yielded 20/20 with co-training alone. With distractors, the count rose from 11/20 to 14/20 after PPO. Under changed lighting it rose from 16/20 to 18/20. [Table 3](https://arxiv.org/pdf/2609.35575v3#page=8)

### Can the diagnosis and simulator be trusted?

On 80 recorded trajectories, ten per task, GPT-5.5 with the authors’ video analysis skill had to match human labels for both failure stage and cause. It matched 69 on the first attempt and 74 within two. Four remaining errors involved camera shifts and two involved lighting. This check measures diagnosis accuracy independently of the robot’s task score. [Table 2](https://arxiv.org/pdf/2609.35575v3#page=7)

{% assign consistency = page.figures[1] %}{% include paper-figure.html figure=consistency lang="en" %}

For each task the team trained three checkpoints with 10, 30 or 50 real demonstrations. They compared 20 real trials per setting with one rollout in each of 100 simulated environments. Across 24 checkpoints, Spearman rank correlation was 0.77. Increasing demonstration count changed performance in the same direction in 14 of 16 comparisons. Yet a Hang Cup checkpoint near 80% on hardware scored about 20% in simulation. A simulator can track improvement and still make a task look unusually hard. [Fig. 3 and §4.4](https://arxiv.org/pdf/2609.35575v3#page=7)

{% assign rounds = page.figures[2] %}{% include paper-figure.html figure=rounds lang="en" %}

Over three redeployments, physical Stack Bowls success rose from 30% to 80%, 90% and 95%. Pick Fruits rose from 40% to 100% in one round and stayed there. Only the bowls show a measurable gain from the later rounds. [Fig. 4](https://arxiv.org/pdf/2609.35575v3#page=8)

## Further Analysis

To spend simulation time on recurring errors, I would use F4R’s idea of testing each reconstructed scene with the policy that originally failed. [§3.4](https://arxiv.org/pdf/2609.35575v3#page=5)

**Limitation (my reading).** A low success rate can qualify a simulated drawer even if the robot now misses the block instead of failing to close the drawer. [Eq. 6 and validation rule](https://arxiv.org/pdf/2609.35575v3#page=5)

**Proposed check.** With the same rollout budget, compare the 70% rule against a rule that also requires the same failed subtask. On held-out angles, record block placement and subsequent closure separately.

### Related Papers

- [Twin-DAgger uses the moment an operator takes over](/paper/p/2612.33920/) to vary a demonstrated path. F4R starts with a failed rollout and adapts earlier successes.
- [RePract scans the released part with a laser](/paper/p/2612.18043/) to choose assembly failures for a separate recovery program. F4R updates the deployed policy.
- [ManiCycle checks a gripper weight edit on saved inputs](/paper/p/2612.30834/) before another handover. F4R checks a scene by running the current policy in it.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 서랍을 잘 닫던 로봇도 서랍 방향을 바꾸면 매번 실패할 수 있다. 장면을 무작위로 많이 만들어도 그 방향에서 연습할 기회는 적을 수 있다.
- **기여.** F4R은 UR5가 실패한 상황을 simulation에 옮겨 vision-language-action policy를 학습시킨다. 실물 교정 시연을 추가로 수집하지 않고 다시 UR5에서 시험한다.
- **Novelty.** 현재 policy의 행동을 보고 재구성한 장면을 연습에 쓸지 결정한다. 그 장면에 맞게 바꾼 성공 시연과 policy가 직접 시도한 결과를 모두 학습에 쓴다.
- **검증.** 따로 남긴 실물 시험 80회 중 F4R은 72회, 폭넓은 randomization은 62회, 실물 교정 시연으로 학습한 behavior cloning은 57회 성공했다.
- **한계.** 평가에서는 이미 겪은 실패 유형 안에서 조건을 바꿨다. 처음 보는 유형의 실패에도 대응할 수 있을지는 남은 질문이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 서랍이 열려 있다면 언제부터 잘못됐을까?

*Place Block in Drawer*에서 UR5는 블록을 서랍에 넣고 서랍까지 닫아야 한다. 시연 때와 다른 방향으로 서랍을 돌려 놓자 base policy는 닫기를 시도할 때마다 실패했다. 저자들은 policy가 시연 당시의 특정 방향과 미는 동작을 함께 익혔을 가능성을 제시한다. 예를 들어 원래 레일을 따라 밀던 동작을 그대로 실행하면 이제 힘의 일부가 레일을 가로지르는 방향으로 작용할 수 있다. 기하 관계를 설명하기 위한 예이며 논문에는 해당 시도의 힘 측정값이 없다. [§4.2, pp. 6–7](https://arxiv.org/pdf/2609.35575v3#page=6)

UR5에는 Robotiq 2F-85 gripper가 달려 있다. Intel RealSense D435i 두 대 중 한 대는 작업대가 보이는 위치에 고정하고 다른 한 대는 손목에 장착했다. π₀.₅는 호출할 때마다 시각 관측과 로봇 상태, 자연어 지시를 받아 현재 시점부터 H개 명령을 묶은 **action chunk**를 예측한다. H의 값, 명령의 좌표계와 단위, 몇 개를 실행한 뒤 관측을 다시 읽는지는 명시하지 않았다. 손목 카메라의 depth를 쓴다고 명시한 단계는 물체 스캔이다. [Eq. 1](https://arxiv.org/pdf/2609.35575v3#page=4) · [§4.1](https://arxiv.org/pdf/2609.35575v3#page=6)

Vision-language model(VLM)이 두 카메라에서 각각 처음과 마지막 장면을 비교해 rollout의 성공 여부를 판정한다. 끝까지 서랍이 열려 있다면 과제가 미완성임은 알 수 있다. 그보다 앞서 gripper가 블록을 떨어뜨렸는지는 이 사실만으로 알기 어렵다. 실패한 rollout에서는 로봇과 물체가 상호작용한 구간을 추려 같은 시각에 찍힌 두 영상을 프레임 단위로 짝짓고 촬영 시각을 붙여 순서대로 배열한다. 진단 agent는 이 자료를 시작·종료 장면과 지시에 비춰 읽는다. 영상으로 확인할 수 있는 가장 이른 실패에 대해 시각, 실패한 subtask와 유형, 관련 물체, 의심되는 장면 조건, 근거 프레임과 확신도를 기록한다. [§3.2, Eqs. 2–3](https://arxiv.org/pdf/2609.35575v3#page=4)

### 서랍을 그럴듯하게 복원해도 너무 잘 닫힌다면

사람이 스마트폰으로 작업 공간을 한 번 촬영하는 데 3~5분, 결과를 확인하는 데 약 20분이 걸린다. F4R은 고정된 배경을 3D Gaussian Splatting으로 재구성하고 Isaac Sim의 world frame에 맞춘다. 그 다음 로봇이 손목 자세를 바꿔 가며 물체 하나당 약 2분씩 스캔해 보정된 RGB-D 프레임과 카메라 자세를 기록한다. 여러 번의 시도에서 같은 작업 공간을 재사용하면서 그 안의 물체만 따로 움직일 수 있다. [§3.3](https://arxiv.org/pdf/2609.35575v3#page=4) · [준비 시간, §4.2](https://arxiv.org/pdf/2609.35575v3#page=6)

여러 시점의 depth map을 합치면 실제 크기를 반영한 point cloud가 나온다. ShapeR로 빠진 형상을 채우고 mesh의 구멍을 막는다. VLM과 P3-SAM은 부품끼리 어떤 방향으로 움직일 수 있는지 추정한다. 서랍이라면 본체 안에서 앞뒤로 미끄러지는 구조가 여기에 해당한다. Hunyuan3D로 재질을 입힌 mesh를 렌더링해 카메라 영상에 쓸 Gaussian을 학습한다. 물리적 상호작용은 mesh가 맡는다. 스캔에 실패하면 image-to-3D 모델로 물체를 만든다. [Eqs. 4–5, pp. 4–5](https://arxiv.org/pdf/2609.35575v3#page=5)

진단 결과가 서랍 방향을 가리켰다고 가정해 보자. 기록한 프레임에서 자세를 추정한 뒤 그 각도 주변으로 방향을 조금씩 바꾸고 무관한 조건은 고정한다. 논문은 닫기 실패와 이 절차의 일반 규칙을 설명하며, 개별 진단 기록이나 각도의 범위는 공개하지 않았다. 이제 여러 변형에서 현재 policy를 실행한다. **현재 policy의 success rate가 70% 이하여야 재구성한 장면을 학습의 기준점으로 채택한다.** 70%를 넘으면 agent가 실패를 다시 진단한다. 세 번 거절되면 그 실패에 대해서는 범위를 넓게 잡아 domain randomization을 적용한다. [§3.4, Eqs. 6–7](https://arxiv.org/pdf/2609.35575v3#page=5)

### 서랍을 제대로 미는 동작은 어디서 얻을까?

실패한 시도가 연습할 조건을 정한다. 처음에 따라 할 동작은 과거의 성공 기록에서 온다. 실패 사례마다 만든 연습 환경 분포를 같은 비중으로 섞고, 아래 두 단계에서 모두 이 분포로부터 장면을 뽑는다. [§3.4, Eqs. 7–10](https://arxiv.org/pdf/2609.35575v3#page=5)

1. **Supervised fine-tuning.** MimicGen이 실물에서 성공한 trajectory를 재구성한 배치에 맞춘다. 바탕으로 쓸 trajectory가 부족하면 AnyGrasp로 추가 파지 후보를 만든다. 원래 실물 시연에 대한 loss에 simulation 교정 시연의 supervised loss를 가중해 더하고, 합이 줄어들도록 AdamW로 π₀.₅의 모든 파라미터를 갱신한다.
2. **Reinforcement learning.** Simulation에서 원래 과제의 sparse reward로 proximal policy optimization(PPO)을 200 step 수행한다. Value head와 generalized advantage estimation으로 각 action chunk가 기대보다 얼마나 좋은 결과를 냈는지 추정한다. 같은 chunk를 새 policy가 낼 확률을 이전 policy가 낼 확률로 나눈다. 이 비와 0.9~1.2로 제한한 비를 각각 추정한 advantage에 곱한다. PPO는 두 값 중 작은 쪽을 최대화한다. Policy와 value head를 함께 갱신하고 기존 실물 시연에 대한 보조 supervised loss도 유지한다. 두 단계에서 추가한 supervised loss의 가중치는 수치로 제시하지 않았다. [구현, §4.1](https://arxiv.org/pdf/2609.35575v3#page=6)

학습한 policy를 UR5에 다시 올리고 이전 실패 조건과 새 배치에서 시험한다. 여전히 실패하거나 새로 실패한 사례가 다음 회차로 들어간다. 이미 만든 물체와 작업 공간은 재사용하되 매 회차의 연습 대상은 새로 고른다. 논문은 두 과제에서 세 회차를 보고하며 일괄 적용할 종료 규칙은 제시하지 않았다. [§3.5](https://arxiv.org/pdf/2609.35575v3#page=5) · [§4.6](https://arxiv.org/pdf/2609.35575v3#page=8)

## 검증 결과

### 실패한 조건을 집중적으로 연습한 효과는 얼마나 될까?

저자들은 자체 tabletop 과제 여덟 개 중 네 개를 골라 학습 효과를 비교했다. Policy마다 각 과제와 조건에서 실물 시험을 20회씩 했다. In-distribution(ID)은 원래 시연을 수집한 분포에서, out-of-distribution(OOD)은 배치 중 관찰한 실패 조건의 범위에서 시작 상태를 뽑았다. 모든 방법에 같은 고정 seed를 사용했고 시험에 쓴 정확한 배치는 재구성과 학습에서 제외했다. 아래 성공 횟수는 논문의 success rate를 토대로 필자가 환산했다. [§4.1 및 Table 1](https://arxiv.org/pdf/2609.35575v3#page=6)

| UR5 실물 시험 | Base | Targeted BC | RLinf-Co | F4R |
| --- | ---: | ---: | ---: | ---: |
| Pick Fruits · OOD | 8/20 | 17/20 | 18/20 | 20/20 |
| Place Cup on Coaster · OOD | 7/20 | 16/20 | 14/20 | 19/20 |
| Stack Bowls · OOD | 6/20 | 12/20 | 14/20 | 16/20 |
| Place Block in Drawer · OOD | 0/20 | 12/20 | 16/20 | 17/20 |
| OOD 전체 | 26.25% | 71.25% | 77.5% | 90.0% |
| ID 전체 | 62.5% | 91.25% | 87.5% | 93.75% |

**Targeted behavior cloning(BC)**은 한 시간 동안 실물에서 교정 시연을 모았다. Simulation을 쓴 두 방법은 50분간 준비하고 Isaac Lab 환경 256개를 병렬로 돌려 10분간 trajectory를 수집했다. 이후 학습에 BC는 약 15시간, 나머지 두 방법은 H20 네 장과 RTX 4090 두 장으로 10~14시간을 썼다. 자료 준비 시간을 맞췄을 때 OOD에서 F4R이 72/80, BC가 57/80으로 18.75%p 차이가 났다. Trajectory 개수와 총 연산량까지 맞추지는 않았다. 저자들이 각 80회에 대해 제시한 95% 신뢰구간은 F4R이 81.5~94.8%, BC가 60.5~80.0%다. [§4.2](https://arxiv.org/pdf/2609.35575v3#page=6)

**RLinf-Co**와 F4R은 architecture, 학습 설정, rollout 예산이 같다. 여러 조건을 폭넓게 바꾸던 학습 분포를 진단한 실패 주변에 집중시키자 62/80에서 72/80으로 12.5%p 올랐다. 추가로 성공한 열 건 중 다섯 건은 컵 과제에서 나왔고 서랍 과제의 차이는 한 건이었다. 서랍 과제의 16/20과 17/20은 처음부터 끝까지 완료한 횟수다. 블록을 안에 넣은 시도 중 몇 번이나 닫기까지 성공했는지는 따로 보고하지 않았다. [Table 1](https://arxiv.org/pdf/2609.35575v3#page=6)

### 올바른 동작을 policy가 스스로 발견할 수 있었을까?

Supervised co-training을 생략하면 PPO에 sparse reward와 보조 실물 loss가 남는다. 이때 OOD success rate는 32.5%였다. Co-training만 하면 83.75%로 80회 중 67회 성공했고, 여기에 PPO를 더하자 다섯 번 더 성공했다. 저자들은 첫 조건에서 base policy가 보상을 얻는 동작 순서를 찾을 기회가 드물었다고 해석한다. 두 단계에서 모두 실물 supervision을 지우면 ID는 8.75%p, OOD는 3.75%p 떨어졌다. 기존 시연이 원래 할 수 있던 동작을 유지하는 데 도움이 된다는 해석과 맞는다. [Tables 4–5](https://arxiv.org/pdf/2609.35575v3#page=8)

Pick Fruits의 조건을 따로 바꾼 실험에서는 PPO의 효과가 어디서 나타났는지 보인다. 물체 배치나 배경을 바꾼 조건은 co-training만으로 각각 20/20이었다. 방해 물체가 있으면 PPO를 더했을 때 11/20에서 14/20으로, 조명이 달라지면 16/20에서 18/20으로 올랐다. [Table 3](https://arxiv.org/pdf/2609.35575v3#page=8)

### 실패 진단과 simulation을 어디까지 신뢰할 수 있을까?

과제당 열 개씩 모은 trajectory 80개에서 저자들의 영상 분석 도구를 쓴 GPT-5.5가 실패 단계와 원인을 모두 사람의 주석과 똑같이 맞혀야 정답으로 인정했다. 첫 시도에서 69개, 두 번 안에 74개를 맞혔다. 끝까지 틀린 여섯 개 중 네 개는 카메라 시점, 두 개는 조명이 바뀐 경우였다. 이 시험은 로봇의 과제 점수와 별도로 진단 자체의 정확도를 잰다. [Table 2](https://arxiv.org/pdf/2609.35575v3#page=7)

{% assign consistency = page.figures[1] %}{% include paper-figure.html figure=consistency lang="ko" %}

과제별로 실물 시연을 10개, 30개, 50개씩 써서 checkpoint 세 개를 학습했다. 조건당 실물 20회와 simulation 환경 100개에서 한 번씩 실행한 결과를 대조했다. 전체 checkpoint 24개에서 Spearman 순위상관계수는 0.77이었다. 시연을 늘렸을 때 성능이 변한 방향은 16번 중 14번 일치했다. 다만 Hang Cup에서는 실물 약 80%인 checkpoint가 simulation에서 약 20%에 그쳤다. 학습에 따른 변화 추이를 포착해도 특정 과제의 난도를 크게 과대평가할 수 있다. [Fig. 3 및 §4.4](https://arxiv.org/pdf/2609.35575v3#page=7)

{% assign rounds = page.figures[2] %}{% include paper-figure.html figure=rounds lang="ko" %}

실물에 세 차례 다시 배치하는 동안 Stack Bowls의 success rate는 30%에서 80%, 90%, 95%로 올랐다. Pick Fruits는 첫 회에 40%에서 100%로 오른 뒤 그대로였다. 두 과제 중 두 번째 회차 이후의 이득을 측정할 수 있었던 과제는 Stack Bowls다. [Fig. 4](https://arxiv.org/pdf/2609.35575v3#page=8)

## 추가 분석

반복되는 오류에 연습 시간을 집중하려면 실물에서 실패한 policy로 재구성한 장면을 먼저 시험하는 F4R의 절차를 적용해 볼 만하다. [§3.4](https://arxiv.org/pdf/2609.35575v3#page=5)

**한계(필자의 판단).** 실물에서는 서랍을 못 닫았는데 simulation에서는 블록을 집는 단계부터 실패해도 전체 success rate가 낮으면 그 장면이 채택될 수 있다. [Eq. 6과 검증 규칙](https://arxiv.org/pdf/2609.35575v3#page=5)

**확인 제안.** Rollout 예산을 맞춰 70% 규칙만 쓴 경우와 실패한 subtask까지 일치해야 채택하는 경우를 비교해 보자. 학습에서 제외한 서랍 각도에서 블록을 넣은 횟수와 그 뒤 서랍까지 닫은 횟수를 따로 기록하면 된다.

### 관련 논문

- [Twin-DAgger는 사람이 제어를 넘겨받은 시점](/paper/p/2612.33920/)을 기준으로 시연 경로를 바꾼다. F4R은 실패한 rollout에서 출발해 과거의 성공 시연을 변형한다.
- [RePract는 놓은 부품을 레이저로 스캔해](/paper/p/2612.18043/) 별도 복구 프로그램이 연습할 조립 실패를 고른다. F4R은 배치한 policy 자체를 갱신한다.
- [ManiCycle은 가중치 수정으로 gripper 명령이 어떻게 달라졌는지 저장한 입력으로 검사한다](/paper/p/2612.30834/). F4R은 현재 policy를 실행해 재구성한 장면을 검사한다.
