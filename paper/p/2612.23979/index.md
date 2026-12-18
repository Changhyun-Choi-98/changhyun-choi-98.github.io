---
layout: paper-brief
nav_exclude: true
section: paper
title: "UViP: Learning Action-Aligned Sensor Utility for Adaptive Visuotactile Manipulation"
description: "When does touch help predict a grasp? On ManiFeel, UViP completed 420 of 900 trials with sensor utility labels aligned to each action and 358 with shuffled labels."
paper_id: arxiv:2612.23979
permalink: /paper/p/2612.23979/
comment_id: paper-2612.23979
date: 2026-12-16
last_modified_at: 2026-12-18
published_on: 2026-12-15
language: en
comments: true
authors: ["Zihao Wang", "Xinlei Xu", "Shutong Liu", "Ruizhe Liu", "Ruoqu Chen", "Yifan Chen", "Wang Haolun", "Liu Cao", "Mengdi Xu", "Yanchao Yang"]
affiliations: ["Tsinghua University", "The Chinese University of Hong Kong", "Beihang University", "The University of Hong Kong"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.23979v1
aliases: ["UViP", "HyperNet-FiLM", "ManiFeel", "UniVTAC", "Tabero", "AgileX PiPER", "SimpleTouch", "Uni-VLaT"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.23979v1
  - label: Project and videos
    url: https://ggkiller-air.github.io/UViP-Page/
summary: "UViP teaches a robot when touch helps by measuring how much harder it is for a frozen teacher to predict the demonstrated action with touch masked. On nine ManiFeel tasks, matching these sensor scores to the right action windows yielded 420 successes in 900 trials, versus 358 after shuffling within tasks."
summary_ko: "UViP는 촉각을 가렸을 때 고정된 teacher가 시연 동작을 예측하는 오차가 얼마나 달라지는지 측정해, 로봇에 언제 촉각이 유용한지 가르친다. ManiFeel 9개 task에서 센서별 점수를 원래 행동 구간과 짝지으면 900회 중 420회, 같은 task 안에서 섞으면 358회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.tactile-sensing, topic.contact-rich-manipulation, contribution.method, artifact.policy, learning.imitation-learning, goal.success-improvement, goal.interpretability, evalcoverage.multi-embodiment-evaluation, release.demo-video]
featured_tags: [topic.tactile-sensing, fusion.film, modelname.diffusion-policy, sensormodel.gelsight-mini, armmodel.unitree-g1]
conditions:
  - label: "ManiFeel · frozen teacher scores paired denoising errors on demonstrations with one sensor group masked"
    source: "Fig. 2, §§III-A–B, Eqs. 1–3 and Appendix A"
    tags: [methodrole.frozen-tool, mechanism.diffusion, probe.input-perturbation, ablation.sensor-dropout, datasource.robot-demonstrations, datasource.simulation-data, annotation.action-label, annotation.pseudo-label, stage.training-only, learning.supervised-learning, modality.proprioception]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.simulated, use.policy-input]
  - label: "ManiFeel · UViP single-task diffusion students · nine tasks, 100 rollouts each"
    source: "§§III-B–D, IV Q1, Fig. 3, Tables I and IV, Appendix A"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, mechanism.diffusion, backbone.u-net, backbone.cnn, fusion.cross-attention, fusion.film, fusion.concatenation, execution.action-chunking, execution.receding-horizon, modality.proprioception, traincoverage.single-task-training, evalenv.simulation, protocol.closed-loop-rollout, task.grasping, task.insertion, task.assembly, taskname.nut-assembly, metric.success-rate, repro.hyperparameters]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input, stage.training-and-inference]
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "ManiFeel · published Vision + TacRGB Diffusion Policy baseline · three seeds, last ten epochs"
    source: "Table I, §IV Q1, first paragraph"
    tags: [methodrole.baseline, modelname.diffusion-policy, evalenv.simulation, statistics.multiple-seeds, traincoverage.single-task-training, metric.success-rate]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.touch, signal.tactile-rgb, origin.simulated, use.policy-input]
  - label: "ManiFeel · published π0.5 and Tactile-WAM results from Wu et al. · 50 trials per task"
    source: "Table I, §IV Q1"
    tags: [methodrole.baseline, modelname.pi0-5, evalenv.simulation, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "ManiFeel · matched single-task students with and without utility conditioning in the query and FiLM"
    source: "Table IV, §IV Q1, Utility conditioning"
    tags: [methodrole.ablation, probe.controlled-ablation, modelname.diffusion-policy, fusion.cross-attention, fusion.film, evalenv.simulation, traincoverage.single-task-training, protocol.closed-loop-rollout, metric.success-rate]
  - label: "ManiFeel · offline ball sorting, front RGB and fingertip images · episode 37, 85 windows"
    source: "Figs. 4 and 10, Tables VI and VIII, Appendices A, C and E"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, fusion.film, fusion.cross-attention, task.grasping, ablation.frozen-policy, modality.proprioception]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.offline-assessment]
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.simulated, use.policy-input, stage.offline-assessment]
  - label: "ManiFeel · wrist-view replay for eight tasks, including USB insertion"
    source: "Fig. 4, Appendix A, Table VI, Appendix E"
    tags: [evalenv.offline-replay, protocol.offline-evaluation, task.insertion, task.assembly, probe.input-perturbation]
    sensors:
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input, stage.offline-assessment]
      - [modality.touch, site.fingertip, signal.tactile-rgb, origin.simulated, use.policy-input, stage.offline-assessment]
  - label: "ManiFeel · multitask diffusion student with aligned utility vectors · 420 of 900 trials at epoch 400"
    source: "Appendix B, Table VII"
    tags: [methodrole.proposed-method, evalenv.simulation, protocol.closed-loop-rollout, mechanism.diffusion, traincoverage.multi-task-training, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, statistics.confidence-interval, repro.seeds, metric.success-rate, cameraview.multi-view, modality.language, modality.proprioception, ablation.data-matched]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.touch, site.fingertip, origin.simulated, use.policy-input]
  - label: "ManiFeel · shuffle whole utility vectors across windows within each task · 358 of 900 trials at epoch 400"
    source: "Appendix B, Table VII"
    tags: [methodrole.ablation, evalenv.simulation, protocol.closed-loop-rollout, mechanism.diffusion, traincoverage.multi-task-training, probe.controlled-ablation, statistics.paired-trials, statistics.confidence-interval, ablation.data-matched, metric.success-rate]
  - label: "UniVTAC · UViP on Diffusion Policy · five tasks, 100 trials each"
    source: "§§III-D and IV, Table II"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, mechanism.diffusion, bench.univtac, evalenv.simulation, protocol.closed-loop-rollout, task.insertion, task.grasping, metric.success-rate, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.touch, origin.simulated, use.policy-input]
      - [modality.touch, origin.simulated, use.policy-input]
  - label: "UniVTAC · UViP on SimpleTouch · five tasks, 100 trials each"
    source: "§§III-D and IV, Table II"
    tags: [methodrole.proposed-method, adapt.module-addition, family.vla, bench.univtac, evalenv.simulation, protocol.closed-loop-rollout, task.insertion, task.grasping, metric.success-rate, cameraview.multi-view]
    sensors:
      - [modality.rgb, origin.simulated, use.policy-input]
      - [modality.touch, origin.simulated, use.policy-input]
      - [modality.touch, origin.simulated, use.policy-input]
  - label: "UniVTAC · base Diffusion Policy 39.0% and base SimpleTouch 75.6%"
    source: "§IV Q1, Table II"
    tags: [methodrole.baseline, modelname.diffusion-policy, bench.univtac, evalenv.simulation, protocol.closed-loop-rollout, task.insertion, task.grasping, metric.success-rate]
  - label: "Tabero · UViP on VTLA Field+FS · nine objects, two grip instructions, 50 trials each"
    source: "§III-D, Table III, Appendix F"
    tags: [methodrole.proposed-method, family.vla, adapt.module-addition, modality.language, modality.touch, task.grasping, action.gripper-command, evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, execution.receding-horizon, execution.action-chunking, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Tabero · published Field+FS baseline · Gentle and Firm"
    source: "§IV Q1, Table III, Appendix F"
    tags: [methodrole.baseline, family.vla, modality.language, evalenv.simulation, task.grasping, metric.success-rate]
  - label: "Tabero · rerun Field+FS and UViP on 90 matched starts per instruction including failures"
    source: "§IV Q2, Fig. 6, Appendix F, Table IX"
    tags: [evalenv.simulation, sim.isaac-sim, envframework.isaac-lab, probe.re-evaluation, statistics.paired-trials, statistics.confidence-interval, task.grasping, protocol.closed-loop-rollout, action.gripper-command, repro.environment-spec]
    sensors:
      - [site.fingertip, signal.normal-force, origin.simulated, use.evaluation-only]
  - label: "AgileX PiPER · dual-arm UViP with three RGB views and two GelSight Minis · four tasks"
    source: "§III-D, Fig. 7a–d, Table Va and Appendix G"
    base_model: modelname.diffusion-policy
    tags: [methodrole.proposed-method, adapt.architecture-reuse, adapt.module-addition, mechanism.diffusion, evalenv.real-robot, armcount.bimanual, task.pick-and-place, task.grasping, task.wiping, task.assembly, object.fragile-object, cameraview.multi-view, modality.proprioception, datasource.robot-demonstrations, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.rgb, origin.measured, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.measured, use.policy-input]
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, origin.measured, use.policy-input]
  - label: "AgileX PiPER · baseline Diffusion Policy and Reactive Diffusion Policy · four tasks, 20 trials per policy and task"
    source: "Table Va and Appendix G"
    tags: [methodrole.baseline, modelname.diffusion-policy, modelname.rdp, evalenv.real-robot, armcount.bimanual, protocol.closed-loop-rollout, metric.success-rate, task.pick-and-place, task.wiping, task.assembly]
  - label: "Unitree G1 · original Isaac-GR00T policy fine-tuned with action loss, no touch"
    source: "§III-D, Table Vb, Appendix G"
    tags: [methodrole.baseline, modelname.gr00t, trainstage.fine-tuning, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, ablation.without-touch, modality.language, modality.proprioception, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Unitree G1 · original Isaac-GR00T policy fine-tuned with action loss, four tactile frames from eight regions"
    source: "§III-D, Table Vb, Appendix G"
    tags: [methodrole.baseline, modelname.gr00t, trainstage.fine-tuning, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, ablation.with-touch, modality.language, modality.proprioception, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
      - [modality.touch, origin.measured, use.policy-input]
  - label: "Unitree G1 · UViP using egocentric stereo images, instruction and proprioception"
    source: "§III-D, Fig. 7e–f, Table Vb and Appendix G"
    base_model: modelname.gr00t
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.module-addition, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, ablation.without-touch, modality.language, modality.proprioception, task.handover, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
  - label: "Unitree G1 · UViP with four additional tactile frames from eight upper-body regions"
    source: "§III-D, Fig. 7e–f, Table Vb and Appendix G"
    base_model: modelname.gr00t
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, adapt.module-addition, evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, ablation.with-touch, modality.language, modality.proprioception, task.handover, protocol.closed-loop-rollout, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.egocentric, origin.measured, use.policy-input]
      - [modality.touch, origin.measured, use.policy-input]
figures:
  - image: /paper/p/2612.23979/images/student.png
    alt:
      en: "Three student modules predict utility, modulate the sensory tokens with FiLM and change the attention query before action generation."
      ko: "Student가 utility를 예측한 뒤 FiLM으로 센서 token을 변환하고 attention query를 바꿔 action을 생성하는 구조."
    caption:
      en: "Follow the prediction from box 1 to boxes 2 and 3. The gray proprioception token bypasses FiLM and remains available to the attention query. The target at upper right comes from a frozen teacher during training."
      ko: "1번의 예측값이 2번과 3번으로 갈라진다. 회색 proprioception token은 FiLM을 거치지 않고 attention에 들어간다. 오른쪽 위 target은 학습 때 고정된 teacher가 제공한다."
    locator: "Fig. 3 · PDF p. 4"
    source: https://arxiv.org/pdf/2612.23979v1#page=4
  - image: /paper/p/2612.23979/images/paired-masking.png
    alt:
      en: "A frozen reference policy scores full and masked observations for the same expert action and returns a signed loss difference."
      ko: "고정된 reference policy가 동일한 expert action에 대해 원래 입력과 일부를 가린 입력의 loss 차이를 계산한다."
    caption:
      en: "Each row with crosses removes one group. Subtract the full-input loss from the masked loss. Green bars mark an increase in error after masking. The illustration allows more groups than the two in single-task ManiFeel."
      ko: "× 표시가 있는 행마다 한 그룹씩 가린 뒤, 가린 입력의 loss에서 전체 입력의 loss를 뺀다. 초록 막대는 가리자 오차가 커진 경우다. 이 도식에는 ManiFeel 단일 task 설정의 두 그룹보다 많은 그룹이 그려져 있다."
    locator: "Fig. 2 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.23979v1#page=2
  - image: /paper/p/2612.23979/images/sorting.png
    alt:
      en: "In ManiFeel episode 37 a smooth imprint widens and shrinks before a dimpled imprint appears on the right fingertip."
      ko: "ManiFeel 시연 37의 오른쪽 손끝에서 매끈한 원형 자국이 커졌다 작아진 뒤 골프공의 오목한 무늬가 보인다."
    caption:
      en: "Compare frames 30 and 74. Bars measure attention changes when the query uses the current utility. The maps below measure a different intervention, changing only the utility used by FiLM. Blue indicates lower sensitivity."
      ko: "30번과 74번 frame을 비교해 보자. 막대는 query에 현재 utility를 썼을 때의 attention 변화다. 아래 지도는 FiLM에 주는 utility만 바꾼 실험이며 파란색은 민감도가 작아진 곳이다."
    locator: "Fig. 10 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.23979v1#page=15
  - image: /paper/p/2612.23979/images/utility-curves.png
    alt:
      en: "Nine ManiFeel replays plot the teacher’s masked loss difference and the corresponding student prediction for vision and touch."
      ko: "ManiFeel 시연 9개에서 시각과 촉각을 각각 가렸을 때 teacher의 loss 차이와 student 예측을 그린 그래프."
    caption:
      en: "In the bottom right panel, two orange peaks flank a blue crest. The top middle panel shows USB insertion with touch near zero. Solid lines are targets and dashed lines are predictions. Each panel has its own vertical scale."
      ko: "오른쪽 아래에서는 주황색 봉우리 두 개 사이로 파란 곡선이 솟는다. 위쪽 가운데 USB insertion의 주황색은 0에 가깝다. 실선은 target, 점선은 예측이며 패널마다 세로축 눈금이 다르다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.23979v1#page=6
  - image: /paper/p/2612.23979/images/real-tasks.jpg
    alt:
      en: "Two PiPER arms sort balls, transfer a chip, join LEGO bricks and wipe a plate. G1 sweeps a desk and supports a basket."
      ko: "PiPER 양팔의 공 분류, 감자칩 옮기기, LEGO 조립, 접시 닦기와 G1의 책상 쓸기, 바구니 받치기."
    caption:
      en: "The top two rows show PiPER. In the last row, the finish line is visible during sweeping, while the load can change without a visible change in basket height."
      ko: "위 두 줄은 PiPER 과제다. 마지막 줄에서 G1이 물체를 넘겨야 할 선은 눈에 보이지만, 사람이 바구니에 물건을 넣을 때는 높이가 그대로여도 무게가 달라진다."
    locator: "Fig. 7 · PDF p. 8"
    source: https://arxiv.org/pdf/2612.23979v1#page=8
---

## At a Glance

- **Problem.** An expert reaches for two balls and lifts the one with dimples. The recording shows how the fingers moved. Which readings helped predict that movement?
- **Contribution.** UViP derives a signed score for each sensor group at each demonstration window. The robot learns to predict those scores from its own observations.
- **Novelty.** A frozen teacher scores the same expert action with and without a group. The student uses the predicted difference twice, to transform sensory features and to query them.
- **Evidence.** On nine ManiFeel tasks, keeping the scores aligned with their actions raised multitask success from 358/900 to 420/900 at epoch 400. On four real PiPER tasks, UViP reached 66.25% versus 43.75% for Diffusion Policy.
- **Limitation.** The score depends on what the teacher learned and which other sensors remain available. Two redundant sensors can each score near zero.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The first ball leaves a smooth circle

The goal in simulated ManiFeel ball sorting is to lift the golf ball. Follow training episode 37, the demonstration closest to the median length among 49. A front camera shows the gripper approaching a ball. On the right fingertip, a small circle at frame 24 widens by frame 30 and shrinks by frame 36. The fingers open and the gripper moves to the other ball. At frame 69 the imprint has a pattern. By frame 74 the dimples cover much of the contact patch. They identify the ball to lift. [§IV Q1](https://arxiv.org/pdf/2612.23979v1#page=5) · [Table VI](https://arxiv.org/pdf/2612.23979v1#page=12) · [Fig. 10](https://arxiv.org/pdf/2612.23979v1#page=15)

Which grasp would suffer more if the teacher lost touch? In this demonstration, masking touch raises the teacher’s error more at the first grasp, on the smooth ball. The score measures how well the teacher can predict the expert’s next movements, including the movement away from that first ball. A distinctive pattern on the target and a large penalty for hiding a sensor can occur at different times. [Fig. 4 and §IV Q2](https://arxiv.org/pdf/2612.23979v1#page=6)

### Scoring the same movement twice

The episode supplies 85 complete windows. Each pairs two frames of camera, fingertip and robot state history with a chunk of 16 expert action steps. In single-task ManiFeel, the authors train a separate teacher per task with 5% image dropout, then freeze it. A diffusion policy learns to remove noise from a demonstrated action sequence. This lets the authors ask how well the same network solves the same denoising problem after a controlled change to its input. [§III-A](https://arxiv.org/pdf/2612.23979v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.23979v1#page=12)

1. Score the demonstrated chunk with the complete observation. Record the teacher’s denoising loss.
2. Zero the fingertip feature block in **both** frames. Keep the visual features, proprioception, expert actions, diffusion timestep and noise realization fixed. Subtract the full-input loss from the masked loss.
3. Average the difference over 64 paired draws stratified by diffusion timestep. Restore touch and repeat the comparison with the camera block zeroed to obtain the other score.
4. Divide each group’s score by its root mean square across training windows, using one as the divisor if every score is zero. This keeps the zero point and sign intact. [Eqs. 1–2](https://arxiv.org/pdf/2612.23979v1#page=3)

{% assign masking = page.figures[1] %}
{% include paper-figure.html figure=masking lang="en" %}

A positive value means the teacher incurred more error without that input. A negative value means masking helped on that window. Vision and touch can both help because each comparison starts from the full observation. In the open-gripper interval between the two grasps, touch drops close to zero and visual utility peaks. During both grasps, masking vision still incurs a penalty. The teacher has supplied two regression targets without anyone labeling a transition from approach to contact. [§II-C and §III-A](https://arxiv.org/pdf/2612.23979v1#page=3) · [Fig. 4](https://arxiv.org/pdf/2612.23979v1#page=6)

### What reaches the action network

For single-task ManiFeel, the student compresses each history into one token for vision, one for touch and one for proprioception. A fusion network combines them into a context vector z. A small predictor reads z and returns two normalized utility estimates. The visual and tactile ResNets start from the teacher’s exponential moving average (EMA) weights. The fusion layers and action U-Net start from scratch. [§III-B–D](https://arxiv.org/pdf/2612.23979v1#page=4)

Only the predictor trains during the first epoch. The subsequent objective adds 0.05 times a Smooth L1 loss on the two utility estimates to the action denoising loss. Two stops in the gradient flow matter. The predictor reads a detached copy of z, so utility regression cannot reshape the shared representation. The action network reads detached utility estimates, so the action loss cannot directly update the predictor’s weights. The single-task students use AdamW, batch size 8 and an initial learning rate of 0.00008. [Eqs. 3–6](https://arxiv.org/pdf/2612.23979v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.23979v1#page=12)

**What each token carries.** HyperNet-FiLM concatenates projections of z and the predicted utilities. Separate heads for vision and touch generate a scale correction and bias for each channel. Each feature is multiplied by one plus its correction and then shifted by its bias. This starts as an identity transformation. Proprioception bypasses it. [Eq. 4](https://arxiv.org/pdf/2612.23979v1#page=4)

**What the policy retrieves.** A learned projection of the same utility estimates is added to z to form a query. Initially the query uses z alone. Four attention heads read keys and values from the two transformed tokens and the original proprioception token. Normalization and a residual feed-forward block produce the conditioning vector for the action U-Net. The robot runs the student alone, executes a prefix of the predicted chunk and replans from two updated observation frames. The paper leaves the executed prefix length, action coordinates and control frequency unspecified for ManiFeel. [Eq. 5 and §III-D](https://arxiv.org/pdf/2612.23979v1#page=4)

### Why a useful touch can receive less attention

{% assign sorting = page.figures[2] %}
{% include paper-figure.html figure=sorting lang="en" %}

Replay the same frame twice with the student frozen. Keep the observations, context and FiLM inputs fixed. In the query alone, compare the current utility estimates against their average over the demonstration. At frame 30, using the current estimates lowers the attention share of touch by 2.08 percentage points. At frame 74 it raises that share by 0.59 points. The earlier masking test changed the teacher’s evidence and measured prediction error. This replay keeps every sensor available and measures how the student distributes attention. [Fig. 10](https://arxiv.org/pdf/2612.23979v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.23979v1#page=13)

Now keep the current query and replace only the utility passed to FiLM with its temporal mean. Across this episode the attention distribution shifts by just 0.56% in total variation distance, while the tactile token changes by 8.89% in relative norm. A nearly unchanged attention weight can multiply a different value vector. At frame 30, using current utility in FiLM reduces sensitivity to tactile pixels by 4.03% while moving its centroid by only 0.022 pixels. Sensitivity here measures how strongly a small pixel change affects the final conditioning vector. [Table VIII](https://arxiv.org/pdf/2612.23979v1#page=13) · [Appendices D–E](https://arxiv.org/pdf/2612.23979v1#page=14)

A related design choice appears in [AM-TEC’s routing of fingertip tokens](/paper/p/2612.07450/). There a training-time predictor estimates future tokens and its errors guide which tokens get extra computation. UViP asks how much a sensor helps explain an already recorded action and uses that answer to change both the token and the query.

## Evidence

### Does the correct score need to reach the correct window?

In a separate multitask ManiFeel experiment, the authors train two diffusion policies on 65,265 windows from 400 demonstrations. Each label now contains nine scores covering three cameras, two fingertips, proprioception, language, all visual inputs together and all tactile inputs together. One student keeps each label with its original window. The other receives a whole vector sampled by permutation within the same task. An approach window can inherit the scores for closing the fingers around a ball. Moving the whole vector preserves the joint distribution of scores within a task while breaking their correspondence with individual movements. [Appendix B](https://arxiv.org/pdf/2612.23979v1#page=13)

Both students use the same teacher, training seed 42, batch size 32 and utility loss weight 0.05. The authors evaluate EMA weights from the same 100 starting states per task. At epoch 400, the aligned student succeeds in 420 of 900 trials and the shuffled student in 358. The gain is 6.89 percentage points, with a paired 95% bootstrap interval of 4.11 to 9.78 points. The authors resample paired trial outcomes within tasks 20,000 times. That interval measures uncertainty across starting states for these trained models. Training variability remains open. [Table VII](https://arxiv.org/pdf/2612.23979v1#page=13)

The shuffled student led by 0.67 to 1.22 points at epochs 20, 50 and 100. At epoch 400, alignment helped eight tasks, including bulb installation (38% to 55%) and ball sorting (87% to 94%). Power plug insertion slipped from 21% to 20%. The early lead matters if the intended benefit is faster learning. The late lead shows that the timing of supervision matters under this training schedule.

### Separating the two pathways

{% assign curves = page.figures[3] %}
{% include paper-figure.html figure=curves lang="en" %}

In offline replay the student tracks both rises in tactile utility during ball sorting. Across one training demonstration per task, the median Pearson correlation with teacher targets was 0.92 for vision and 0.88 for touch, computed before smoothing. USB insertion gives a useful exception. The gripper holds the plug, yet its imprint changes little and the mean absolute tactile utility across 5,098 training windows is only 0.00000429. These are predictions on recorded histories. Closed-loop trials answer a separate question about success after the student has chosen its own actions. [Fig. 4](https://arxiv.org/pdf/2612.23979v1#page=6) · [Table VI](https://arxiv.org/pdf/2612.23979v1#page=12)

| Simulation · single-task ManiFeel students | Ball sorting | Nine-task mean |
| --- | ---: | ---: |
| Context query, no FiLM | 80% | 59.89% |
| Context query and context-only FiLM | 80% | 60.89% |
| Utility in query only | 84% | 62.67% |
| Utility in query and FiLM | **94%** | **67.89%** |

The authors report 100 trials per task on ManiFeel. With the utility query already in place, adding utility-conditioned FiLM raised success on all nine tasks, by 5.22 points on average and 10 points in ball sorting. Context-only FiLM added one point on average. The paper’s 56.44% baseline for Diffusion Policy (DP) comes from earlier Vision + TacRGB results averaged over three seeds and the last ten epochs. The authors report 67.89% with UViP, a gain of about 11.4 points over that published baseline. The 59.89% student above is the closer control for changing the architecture. [Tables I and IV](https://arxiv.org/pdf/2612.23979v1#page=5)

### How far does the effect travel?

| Environment and inputs | Comparison and trial count | Mean success |
| --- | --- | --- |
| Simulation · UniVTAC, camera views and separate left and right touch | Five tasks × 100 trials, base → UViP | DP 39.0% → 47.6%, SimpleTouch 75.6% → 79.0% [Table II](https://arxiv.org/pdf/2612.23979v1#page=5) |
| Simulation · Tabero, language-conditioned VTLA and grip-force targets | Published Field+FS → UViP, nine objects × 50 starts per instruction | Gentle 35.8% → 75.1%, Firm 91.1% → 92.4% [Table III](https://arxiv.org/pdf/2612.23979v1#page=5) |
| Hardware · AgileX PiPER dual arms, three RGB cameras, two GelSight Minis and proprioception | Four tasks × 20 trials per policy | DP and Reactive Diffusion Policy each 43.75%, UViP 66.25% [Table Va](https://arxiv.org/pdf/2612.23979v1#page=8) |
| Hardware · Unitree G1, stereo RGB, language and proprioception | Two tasks × 20 trials, original Isaac-GR00T policy → UViP | 37.5% → 65.0% [Table Vb](https://arxiv.org/pdf/2612.23979v1#page=8) |
| Hardware · G1 with four tactile frames from eight upper-body regions added | Same two tasks × 20 trials, original → UViP | 57.5% → 72.5% [Table Vb](https://arxiv.org/pdf/2612.23979v1#page=8) |

Tube insertion accounts for much of the difference on UniVTAC. DP rose from 57% to 94%, while SimpleTouch started at 97% and reached 100%. DP also lost three points on bottle placement. The initial policy changes how much room there is for a gain. [Table II](https://arxiv.org/pdf/2612.23979v1#page=5)

On Tabero, the Gentle success gain came with a stronger grasp. Table III averages force over successful trials and reports 4.49 to 8.29 N. The authors selected a separate UViP checkpoint for each instruction, using ten of the 50 starts per object for selection. A second experiment excluded those starts, fixed one checkpoint per method across instructions, matched noise and language templates, and counted failures. Over 90 matched starts per instruction, the increase was 5.73 N under Gentle and 0.55 N under Firm. Under Gentle the gap grew to 9.81 N in the final third. The shared controller executes ten of 50 predicted actions at 20 Hz and stops after eight consecutive steps meeting the criterion or 300 steps. The measured force is a smoothed sum of absolute fingertip normal forces. [Fig. 6](https://arxiv.org/pdf/2612.23979v1#page=7) · [Appendix F and Table IX](https://arxiv.org/pdf/2612.23979v1#page=16)

{% assign robots = page.figures[4] %}
{% include paper-figure.html figure=robots lang="en" %}

For the authors’ six hardware tasks, each policy used 50 demonstrations per task. PiPER ball sorting requires every ball to land in its assigned cup after release. DP scored 11/20 and UViP 13/20. A chip had to land on the plate in one piece (7/20 to 15/20), LEGO bricks had to snap together (3/20 to 6/20), and the plate had to stay put while the sponge removed the marks (14/20 to 19/20). Chip transfer and wiping account for 13 of the 18 extra successes. [Table Va](https://arxiv.org/pdf/2612.23979v1#page=8) · [Appendix G](https://arxiv.org/pdf/2612.23979v1#page=16)

On G1, compare the two UViP variants directly. Adding touch raised basket loading from 12/20 to 16/20. G1 had to keep its grasp as a person added objects and then give the basket back. In sweeping, all objects had to cross a visible line and remain on the table. Adding touch took success from 14/20 to 13/20. Even without touch, changing the original policy to UViP raised the two-task mean by 27.5 points. That gain alone cannot establish a benefit from tactile feedback. [Table Vb and §IV Q3](https://arxiv.org/pdf/2612.23979v1#page=8)

## Further Analysis

The useful design choice is to score sensor groups against the same demonstrated movement before deciding how to combine their features. This gives the policy a training signal even when nobody has annotated which contact mattered.

**Limitation (my reading).** The shuffle in [Appendix B](https://arxiv.org/pdf/2612.23979v1#page=13) also breaks the association between a score and the broad phase of a grasp, so some of the gain could come from recognizing approach versus closure.

**Proposed check.** Across multiple training seeds, shuffle scores only among windows with comparable gripper opening and contact state, then compare first corrections and final success against the aligned policy on matched starts.

### Related Papers

- [How DextraVerse compares fingertip force and deformation](/paper/p/2612.25982/)
- [How TacInno encodes contact changes that vision misses](/paper/p/2611.26405/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시연에서 로봇이 공 두 개를 차례로 만져 보고 오목한 무늬가 있는 공을 들어 올린다. 손가락이 어떻게 움직였는지는 기록에 남지만 어느 센서가 그 동작을 예측하는 데 도움이 됐는지 알기 어렵다.
- **기여.** UViP는 시연을 짧은 구간으로 나눠 센서 그룹별로 부호가 있는 점수를 계산하고, 로봇이 관측만으로 그 점수를 예측하도록 학습시킨다.
- **Novelty.** 고정된 teacher가 같은 expert action을 예측할 때 한 그룹을 가리기 전후의 loss 차이를 구한다. Student는 이 차이를 예측해 센서 특징을 바꾸고, 바뀐 특징을 읽는 query도 조절한다.
- **검증.** ManiFeel 9개 task를 함께 학습할 때 점수를 원래 행동 구간에 맞추자 900회 중 성공이 358회에서 420회로 늘었다. 실물 PiPER 4개 task의 평균 success rate는 Diffusion Policy 43.75%, UViP 66.25%였다.
- **한계.** 이 점수는 teacher가 무엇을 배웠는지, 가리지 않은 센서에 어떤 정보가 남아 있는지에 따라 달라진다. 두 센서가 같은 정보를 담으면 둘 다 0에 가까운 점수를 받을 수 있다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 첫 번째 공은 매끈한 원을 남긴다

시뮬레이션 환경 ManiFeel의 공 분류 과제에서 로봇이 들어 올려야 하는 물체는 골프공이다. 학습 시연 49개 중 길이가 중앙값에 가장 가까운 37번 episode를 따라가 보자. 정면 카메라에는 그리퍼가 공에 다가가는 모습이 보인다. 오른쪽 손끝에 24번 frame에서 작게 찍힌 동그라미가 30번에서 커졌다가 36번에서 다시 작아진다. 그리퍼가 벌어진 채 다른 공으로 이동한다. 69번부터는 손끝에 무늬가 찍히고 74번에는 오목한 자국이 접촉면을 가득 채운다. 이 무늬로 들어 올릴 골프공을 구별할 수 있다. [§IV Q1](https://arxiv.org/pdf/2612.23979v1#page=5) · [Table VI](https://arxiv.org/pdf/2612.23979v1#page=12) · [Fig. 10](https://arxiv.org/pdf/2612.23979v1#page=15)

그렇다면 언제 촉각을 가려야 teacher의 예측 오차가 더 커질까? 이 시연에서는 매끈한 첫 번째 공을 쥘 때 촉각을 가린 영향이 더 컸다. 이 점수는 첫 공에서 손을 떼는 동작까지 포함해 전문가의 다음 행동을 teacher가 얼마나 잘 예측할 수 있는지를 반영한다. 목표물의 무늬가 선명하게 찍히는 순간과 센서를 가렸을 때 오차가 크게 늘어나는 순간은 다를 수 있다. [Fig. 4와 §IV Q2](https://arxiv.org/pdf/2612.23979v1#page=6)

### 같은 동작의 예측 오차를 두 번 잰다

이 시연에는 입력과 정답이 온전히 들어 있는 구간이 85개 있다. 각 구간은 카메라 영상, 손끝 영상, 로봇 자체 상태를 담은 두 frame과 전문가가 수행한 16 step의 action chunk를 짝지은 것이다. ManiFeel에서 task를 하나씩 학습할 때 저자들은 task별로 image dropout 5%를 적용해 teacher를 학습한 뒤 가중치를 고정한다. Diffusion Policy는 시연 행동에 섞인 잡음을 제거하는 법을 학습한다. 이 성질을 이용하면 입력의 일부만 바꿨을 때 같은 모델이 같은 잡음을 얼마나 잘 제거하는지 비교할 수 있다. [§III-A](https://arxiv.org/pdf/2612.23979v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.23979v1#page=12)

1. 관측 전체를 넣고 시연의 action chunk에 대한 teacher의 denoising loss를 기록한다.
2. **두 frame 모두** 손끝의 feature block을 0으로 바꾼다. 카메라 특징, 로봇 자체 상태인 proprioception, expert action, diffusion timestep, 실제로 섞은 잡음은 그대로 둔다. 손끝을 가린 loss에서 전체 입력의 loss를 뺀다.
3. Diffusion timestep별로 나눠 뽑은 64쌍에서 이 차이를 평균한다. 이번에는 촉각을 살리고 카메라의 feature block을 0으로 바꿔 같은 방법으로 나머지 점수를 구한다.
4. 그룹마다 학습 구간 전체에서 점수의 제곱평균제곱근(RMS)을 구해 해당 그룹의 점수를 나눈다. 그 그룹의 점수가 전부 0이면 1로 나눈다. 정규화를 거쳐도 0의 위치와 부호가 보존된다. [식 1–2](https://arxiv.org/pdf/2612.23979v1#page=3)

{% assign masking = page.figures[1] %}
{% include paper-figure.html figure=masking lang="ko" %}

이 점수를 논문에서는 sensor utility라고 부른다. 양수이면 해당 입력을 가리자 teacher의 오차가 커졌고, 음수이면 가리자 오히려 오차가 줄었다. 매번 전체 입력에서 출발하므로 시각과 촉각이 동시에 도움이 될 수도 있다. 두 공 사이에서 그리퍼를 벌린 채 이동할 때는 촉각 utility가 거의 0까지 떨어지고 시각 utility는 정점에 이른다. 두 번의 파지 중에도 시각을 가리면 여전히 오차가 커진다. 사람이 접근과 접촉의 경계에 표시를 달지 않아도 한 구간마다 두 개의 regression target이 생긴다. [§II-C와 §III-A](https://arxiv.org/pdf/2612.23979v1#page=3) · [Fig. 4](https://arxiv.org/pdf/2612.23979v1#page=6)

### Action network에 전달되는 정보

ManiFeel의 단일 task student는 시각, 촉각, proprioception의 이력을 각각 token 하나로 압축한다. Fusion network가 세 token을 context vector z로 합치고 작은 predictor가 z에서 정규화된 utility 두 개를 예측한다. 시각과 촉각을 처리하는 ResNet은 teacher 가중치의 지수이동평균(EMA)으로 초기화한다. Fusion layer와 action U-Net은 처음부터 학습한다. [§III-B–D](https://arxiv.org/pdf/2612.23979v1#page=4)

첫 epoch에는 predictor만 학습한다. 이후에는 행동의 denoising loss에 두 utility 예측의 Smooth L1 loss를 0.05배 해서 더한다. 이때 gradient를 두 군데에서 끊는다. Predictor가 z를 읽을 때 gradient를 끊어 utility의 회귀 오차가 공유 표현을 바꾸지 못하게 한다. 예측한 utility를 action network에 넘길 때도 끊어 action loss가 predictor 가중치를 직접 바꾸지 못하게 한다. 단일 task student에는 AdamW, batch size 8, 초기 learning rate 0.00008을 썼다. [식 3–6](https://arxiv.org/pdf/2612.23979v1#page=3) · [Appendix A](https://arxiv.org/pdf/2612.23979v1#page=12)

**각 token에 무엇을 담는가.** HyperNet-FiLM은 z와 예측한 utility를 각각 projection한 다음 이어 붙인다. 시각과 촉각에 따로 둔 head가 채널마다 배율의 변화량과 bias를 출력한다. 원래 특징에 1과 변화량의 합을 곱하고 bias를 더한다. 초기에는 입력 특징을 그대로 통과시키도록 설정한다. Proprioception은 이 변환을 거치지 않는다. [식 4](https://arxiv.org/pdf/2612.23979v1#page=4)

**어떤 정보를 꺼내 쓰는가.** 같은 utility 예측값을 별도로 projection해 z에 더하면 query가 된다. 처음에는 z만 쓰도록 초기화한다. Attention head 네 개가 변환된 두 token과 원래 proprioception token에서 key와 value를 읽는다. 정규화와 residual feed-forward block을 거쳐 action U-Net에 넣을 conditioning vector를 만든다. 로봇에서는 student만 실행한다. 예측한 action chunk의 앞부분을 수행하고 최신 두 frame을 다시 읽어 다음 행동을 계획한다. ManiFeel에서 몇 step을 먼저 실행하는지, 행동의 좌표계와 제어 주파수는 무엇인지 논문에 명시되지 않았다. [식 5와 §III-D](https://arxiv.org/pdf/2612.23979v1#page=4)

### 유용한 촉각도 attention을 덜 받을 수 있는 이유

{% assign sorting = page.figures[2] %}
{% include paper-figure.html figure=sorting lang="ko" %}

Student의 가중치를 고정하고 같은 frame을 두 번 재생해 보자. 관측, context, FiLM에 들어가는 값은 동일하게 유지한다. Query에만 현재 utility 예측값을 줄 때와 시연 전체에서 구한 예측값의 평균을 줄 때를 비교한다. 30번 frame에서 현재 예측값을 쓰면 촉각에 배분한 attention이 2.08%p 줄어든다. 74번에서는 0.59%p 늘어난다. 앞의 masking 실험은 teacher에게 제공한 정보를 바꾸고 예측 오차를 쟀다. 지금의 replay는 모든 센서를 남겨 둔 채 student가 attention을 어떻게 나누는지 측정한다. [Fig. 10](https://arxiv.org/pdf/2612.23979v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.23979v1#page=13)

이번에는 현재 query를 유지하고 FiLM에 전달하는 utility만 시연 평균으로 바꾼다. 이 episode 전체에서 attention 분포는 total variation distance 기준으로 0.56%만큼 달라지지만, 촉각 token은 상대 norm 기준으로 8.89% 달라진다. Attention 가중치가 거의 그대로여도 거기에 곱하는 value vector가 달라질 수 있다. 30번 frame에서 FiLM이 현재 utility를 쓸 때 촉각 픽셀에 대한 민감도는 4.03% 줄었는데, 민감도 분포의 무게중심은 불과 0.022픽셀 움직였다. 여기서 민감도는 입력 픽셀을 조금 바꿨을 때 최종 conditioning vector가 얼마나 변하는지 나타낸다. [Table VIII](https://arxiv.org/pdf/2612.23979v1#page=13) · [Appendices D–E](https://arxiv.org/pdf/2612.23979v1#page=14)

비슷한 질문을 다룬 [AM-TEC의 손끝 token routing](/paper/p/2612.07450/)에서는 학습 중 미래 token을 예측하고 그 오차로 추가 연산을 배정할 token을 고른다. UViP는 이미 시연한 동작을 설명하는 데 센서가 얼마나 기여하는지 추정해 token과 query를 모두 바꾼다.

## 검증 결과

### 각 점수를 원래 행동 구간과 짝지어야 할까?

저자들은 별도의 ManiFeel 다중 task 실험에서 시연 400개의 65,265개 구간을 써서 두 diffusion policy를 학습했다. 여기서 한 구간의 label은 카메라 세 대, 손끝 두 곳, proprioception, 언어, 전체 시각 묶음, 전체 촉각 묶음에 해당하는 아홉 점수로 구성된다. 한쪽 student에는 원래 구간의 label을 준다. 다른 쪽은 같은 task 안에서 구간끼리 벡터 전체를 맞바꾼다. 공에 다가가는 장면에 손가락을 오므려 공을 쥘 때의 점수가 붙을 수 있다. 아홉 점수를 한 묶음으로 옮기면 task 안에서 점수들의 결합분포는 유지되면서 개별 동작과의 대응이 깨진다. [Appendix B](https://arxiv.org/pdf/2612.23979v1#page=13)

두 student 모두 같은 teacher, training seed 42, batch size 32, utility loss 가중치 0.05를 썼다. EMA 가중치로 task마다 동일한 초기 상태 100개에서 평가했다. 400 epoch에서 원래 짝을 유지한 student는 900회 중 420회, 벡터를 섞은 student는 358회 성공했다. 차이는 6.89%p이고 paired bootstrap의 95% 구간은 4.11~9.78%p다. 각 task 안에서 동일한 초기 상태의 결과 쌍을 단위로 20,000번 재표집했다. 이 구간은 학습이 끝난 두 모델에서 초기 상태에 따른 불확실성을 나타낸다. 학습을 반복했을 때의 변동폭은 남은 질문이다. [Table VII](https://arxiv.org/pdf/2612.23979v1#page=13)

20, 50, 100 epoch에서는 섞은 쪽이 0.67~1.22%p 앞섰다. 400 epoch에서는 전구 설치(38%에서 55%)와 공 분류(87%에서 94%)를 포함해 8개 task에서 원래 짝을 유지한 쪽이 앞섰다. 전원 플러그 삽입은 21%에서 20%로 떨어졌다. 학습 속도를 높이는 것이 목적이라면 초반의 순위를 눈여겨봐야 한다. 후반 결과는 이 학습 일정에서 점수가 어느 행동 구간에 붙는지가 중요했음을 보여준다.

### Query와 FiLM이 기여한 정도를 나눠 보기

{% assign curves = page.figures[3] %}
{% include paper-figure.html figure=curves lang="ko" %}

Offline replay에서 student는 공 분류 중 촉각 utility가 두 번 올라가는 패턴을 따라갔다. Task마다 학습 시연을 하나씩 고르고 smoothing 전에 teacher target과 Pearson 상관계수를 계산하면 중앙값이 시각 0.92, 촉각 0.88이다. USB 삽입은 접촉과 utility를 구분하기 좋은 예다. 그리퍼가 플러그를 잡고 있어도 손끝에 찍힌 자국은 거의 변하지 않았고, 학습 구간 5,098개에서 촉각 utility의 절댓값은 평균 0.00000429에 그쳤다. 이 수치는 녹화된 관측 이력에서 얻었다. Student가 직접 고른 행동이 다음 관측을 바꿀 때도 성공하는지는 closed-loop trial로 확인해야 한다. [Fig. 4](https://arxiv.org/pdf/2612.23979v1#page=6) · [Table VI](https://arxiv.org/pdf/2612.23979v1#page=12)

| 시뮬레이션 · ManiFeel 단일 task student | 공 분류 | 9개 task 평균 |
| --- | ---: | ---: |
| Context로 query 생성, FiLM 없음 | 80% | 59.89% |
| Context로 query와 FiLM 모두 조절 | 80% | 60.89% |
| Query에만 utility 적용 | 84% | 62.67% |
| Query와 FiLM에 모두 utility 적용 | **94%** | **67.89%** |

저자들이 밝힌 ManiFeel 평가 횟수는 task당 100회다. 이미 query에 utility를 쓰는 모델에 utility로 조절하는 FiLM을 추가하자 9개 task 모두에서 success rate가 올랐다. 평균 5.22%p, 공 분류에서는 10%p 차이다. Context만 쓰는 모델에 FiLM을 추가하면 평균 1%p 높아졌다. 논문의 대표 비교에 나오는 Diffusion Policy(DP) 56.44%는 선행연구의 Vision + TacRGB 결과를 seed 세 개와 마지막 10 epoch에 걸쳐 평균한 값이다. 이 기준으로 보면 UViP의 67.89%는 약 11.4%p 높다. 구조 변경의 효과를 보려면 위 표에서 같은 연구진이 학습한 59.89%의 student가 더 가까운 대조군이다. [Tables I·IV](https://arxiv.org/pdf/2612.23979v1#page=5)

### 다른 환경에서도 같은 효과가 나타나는가

| 환경과 입력 | 비교 조건과 시행 횟수 | 평균 success rate |
| --- | --- | --- |
| 시뮬레이션 · UniVTAC, 카메라 시점별·좌우 촉각별 분리 | 5개 task × 100회, 기본 모델 → UViP | DP 39.0% → 47.6%, SimpleTouch 75.6% → 79.0% [Table II](https://arxiv.org/pdf/2612.23979v1#page=5) |
| 시뮬레이션 · Tabero, 언어 지시를 받고 grip force를 출력하는 VTLA | 기존 Field+FS → UViP, 지시별로 9개 물체 × 50회 | Gentle 35.8% → 75.1%, Firm 91.1% → 92.4% [Table III](https://arxiv.org/pdf/2612.23979v1#page=5) |
| 실물 · AgileX PiPER 양팔, RGB 카메라 3대, GelSight Mini 2개, proprioception | Policy마다 4개 task × 20회 | DP와 Reactive Diffusion Policy 각각 43.75%, UViP 66.25% [Table Va](https://arxiv.org/pdf/2612.23979v1#page=8) |
| 실물 · Unitree G1, 스테레오 RGB, 언어, proprioception | 2개 task × 20회, 기존 Isaac-GR00T policy → UViP | 37.5% → 65.0% [Table Vb](https://arxiv.org/pdf/2612.23979v1#page=8) |
| 실물 · G1에 상체 8개 영역의 촉각 4 frame 추가 | 같은 2개 task × 20회, 기존 모델 → UViP | 57.5% → 72.5% [Table Vb](https://arxiv.org/pdf/2612.23979v1#page=8) |

UniVTAC에서 두 모델의 개선폭이 달라진 이유는 주로 튜브 삽입에서 찾을 수 있다. DP는 57%에서 94%로 뛰었고 SimpleTouch는 이미 97%에서 시작해 100%에 도달했다. DP가 병을 내려놓는 과제는 오히려 3%p 떨어졌다. 어느 policy에서 출발하느냐에 따라 개선의 여지가 달랐다. [Table II](https://arxiv.org/pdf/2612.23979v1#page=5)

Tabero에서 Gentle 지시를 따를 때 성공이 늘면서 물체를 쥐는 힘도 커졌다. Table III는 성공한 시행에서만 힘을 평균해 4.49 N과 8.29 N을 보고한다. 지시별로 UViP checkpoint를 따로 골랐고 물체당 50개 초기 상태 중 10개가 그 선택에 쓰였다. 별도의 재평가에서는 이 10개를 빼고 방법별로 checkpoint 하나를 두 지시에 공통으로 썼다. 잡음과 지시문 형식을 맞추고 실패까지 포함했다. 지시당 같은 초기 상태 90개에서 힘의 증가량은 Gentle 5.73 N, Firm 0.55 N이었다. Gentle에서 마지막 3분의 1 구간에는 차이가 9.81 N까지 커졌다. 공통 controller는 예측한 50개 행동 중 앞의 10개를 20 Hz로 수행한다. 8 step 연속으로 과제 기준을 충족하거나 300 step에 도달하면 종료한다. 측정한 힘은 손끝 normal force 절댓값을 합한 뒤 평활화한 값이다. [Fig. 6](https://arxiv.org/pdf/2612.23979v1#page=7) · [Appendix F와 Table IX](https://arxiv.org/pdf/2612.23979v1#page=16)

{% assign robots = page.figures[4] %}
{% include paper-figure.html figure=robots lang="ko" %}

저자들이 구성한 실물 과제 6개에는 policy마다 task별 시연 50개를 사용했다. PiPER 공 분류는 손을 놓은 뒤 공이 모두 지정된 컵에 들어가야 성공이다. DP는 20회 중 11회, UViP는 13회 성공했다. 감자칩은 부서지지 않은 채 접시에 놓여야 했고(7/20에서 15/20), LEGO 블록은 서로 맞물려야 했다(3/20에서 6/20). 접시 닦기는 접시가 움직이지 않고 스펀지가 얼룩을 지워야 성공했다(14/20에서 19/20). 추가 성공 18회 중 13회가 감자칩 옮기기와 접시 닦기에서 나왔다. [Table Va](https://arxiv.org/pdf/2612.23979v1#page=8) · [Appendix G](https://arxiv.org/pdf/2612.23979v1#page=16)

G1에서는 UViP를 적용한 두 조건끼리 비교해 보자. 촉각을 추가하면 바구니 받치기는 12/20에서 16/20으로 올랐다. 사람이 물건을 넣어 무게가 늘어도 바구니를 놓치지 않고 마지막에 다시 건네야 한다. 반면 책상 쓸기는 물체를 모두 눈에 보이는 선 너머로 보내면서 탁자에 남겨야 했다. 촉각을 추가하면 성공이 14/20에서 13/20으로 줄었다. 촉각을 뺀 상태에서도 기존 policy를 UViP로 바꿨을 때 두 task 평균은 27.5%p 올랐다. 이 증가분만으로 촉각 피드백의 기여를 입증할 수는 없다. [Table Vb와 §IV Q3](https://arxiv.org/pdf/2612.23979v1#page=8)

## 추가 분석

센서 특징을 어떻게 합칠지 결정하기 전에 같은 시연 동작을 기준으로 센서별 기여를 재는 설계를 가져올 만하다. 어떤 접촉이 중요했는지 사람이 표시하지 않은 시연에서도 policy에 줄 학습 신호를 얻는다.

**한계(필자의 판단).** [Appendix B](https://arxiv.org/pdf/2612.23979v1#page=13)의 순열은 점수와 파지 단계 사이의 관계까지 깨뜨리므로, 관찰한 향상분에는 접근과 손가락을 닫는 단계를 구별하는 효과도 들어갈 수 있다.

**확인 제안.** 여러 training seed에서 그리퍼 벌림 폭과 접촉 상태가 비슷한 구간끼리만 점수를 섞고, 원래 짝을 유지한 policy와 같은 초기 상태에서 첫 보정 동작과 최종 성공 여부를 비교해 보자.

### 관련 논문

- [DextraVerse가 손끝의 힘과 변형 신호를 비교한 실험](/paper/p/2612.25982/)
- [TacInno가 시각으로 설명되지 않는 접촉 변화를 부호화하는 방법](/paper/p/2611.26405/)
