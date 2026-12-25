---
layout: paper-brief
nav_exclude: true
section: paper
title: "SuTaR: Surrogate-Guided Tactile Residual Learning for Vision-Language-Action Models"
description: "SuTaR trains a VLA’s tactile adapters on residual edits the policy verified. Real success rose from 49.3% to 62.7%, though two of the three gains are 2 and 3 trials."
paper_id: arxiv:2612.40558
permalink: /paper/p/2612.40558/
comment_id: paper-2612.40558
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["Bo Yin", "Jingyun Chang", "Yifan Chen", "Kaiyou Song"]
affiliations: ["Shiyue Technology", "Beijing Institute of Technology"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40558v1
aliases: ["SuTaR", "Surrogate-Guided Tactile Residual Learning", "SuTaR-G", "SuTaR-S", "TRA", "Tactile Residual Adaptation", "SmolVLA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40558v1
  - label: Code
    url: https://github.com/FCCYIN/SuTaR/tree/168f1124c13c8473caa4692a8f10dc1ae5617cc5
  - label: Demos
    url: https://fccyin.github.io/sutar-project/
  - label: SuTaR-G checkpoints
    url: https://huggingface.co/FCCYIN/SuTaR-GR00T
  - label: SuTaR-S checkpoints
    url: https://huggingface.co/FCCYIN/SuTaR-SmolVLA
summary: "SuTaR supervises the tactile adapters of a VLA with residual targets that a second policy pass confirmed to cut the flow-velocity error by at least 20%. Against the same adapters trained with the flow loss alone, mean success rose from 60.2% to 72.0% (GR00T N1.7) and from 40.0% to 69.0% (SmolVLA) on six UniVTAC tasks, and from 49.3% to 62.7% on three real-robot tasks at 25 trials each."
summary_ko: "SuTaR는 VLA에 넣은 tactile adapter를, policy를 한 번 더 통과시켜 flow velocity error가 20% 이상 줄어드는 것을 확인한 residual target으로 supervise한다. 같은 adapter를 flow loss만으로 학습한 대조군과 비교해 UniVTAC 6개 task의 평균 success rate가 60.2%에서 72.0%로(GR00T N1.7), 40.0%에서 69.0%로(SmolVLA) 올랐고, 실물 3개 task(각 25 trial)에서는 49.3%에서 62.7%로 올랐다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, topic.contact-rich-manipulation, topic.tactile-sensing, contribution.method, artifact.training-recipe, artifact.policy, goal.success-improvement, release.open-code, release.training-code, release.evaluation-code, release.open-weights, release.demo-video]
featured_tags: [lineage.gr00t-n1-7-based, fusion.residual-adapter, trainstage.post-training, bench.univtac, metric.real-robot-success-rate]
conditions:
  - label: "SuTaR-G training · GR00T N1.7-3B · adapters at action-expert blocks 10, 14, 18, 22 · policy-verified residual targets"
    source: "§§3.1–3.4, Eqs. 1–12, Algorithm 1, Appendix B and Table 4"
    base_model: modelname.gr00t-n1-7
    tags: &train_tags [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, adapt.module-addition, adapt.input-extension, backbone.transformer, mechanism.flow-matching, objective.velocity-prediction, fusion.cross-attention, fusion.gating, fusion.residual-adapter, learning.imitation-learning, execution.action-chunking, inference.multi-step, modality.language, modality.proprioception, repro.hyperparameters]
  - label: "SuTaR-S training · SmolVLA with SmolVLM2-500M-Video-Instruct · adapters at blocks 5, 7, 9, 11 · policy-verified residual targets"
    source: "§§3.1–3.4 and 4.1, Eqs. 1–12, Algorithm 1 and Table 4"
    tags: *train_tags
  - label: "Frozen T3 tactile encoder · one global classification token per tactile image"
    source: "§§3.1–3.2, 4.1 and Appendix C"
    tags: [methodrole.proposed-method, family.tactile-encoder, lineage.pretrained, adapt.frozen-backbone]
  - label: "UniVTAC · six tasks · SuTaR-G · mean 72.0% over 100 trials per task"
    source: "§§4.1–4.2, Table 1, Appendix C and Table 4"
    base_model: modelname.gr00t-n1-7
    tags: &sim_sutar [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, traincoverage.single-task-training, evalenv.simulation, bench.univtac, scenario.tabletop, armcount.single-arm, task.insertion, task.grasping, task.pick-and-place, datasource.simulation-data, datasource.robot-demonstrations, action.joint-position, action.gripper-command, execution.action-chunking, execution.temporal-ensembling, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: &sim_obs
      - [modality.touch, sensor.optical-tactile, site.finger-pad, origin.simulated, use.policy-input, stage.training-and-inference]
      - [cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC · six tasks · SuTaR-S on SmolVLA · mean 69.0% over 100 trials per task"
    source: "§§4.1–4.2, Table 1, Appendix C and Table 4"
    tags: *sim_sutar
    sensors: *sim_obs
  - label: "UniVTAC · six tasks · TRA-G, the same adapters trained with the flow loss alone · mean 60.2%"
    source: "§§4.1–4.2 and Table 1"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.post-training, adapt.module-addition, adapt.input-extension, probe.matched-baseline, evalenv.simulation, bench.univtac, armcount.single-arm, task.insertion, task.grasping, task.pick-and-place, execution.temporal-ensembling, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: *sim_obs
  - label: "UniVTAC · six tasks · TRA-S on SmolVLA, the same adapters trained with the flow loss alone · mean 40.0%"
    source: "§§4.1–4.2 and Table 1"
    tags: [methodrole.baseline, family.vla, trainstage.post-training, adapt.module-addition, adapt.input-extension, probe.matched-baseline, evalenv.simulation, bench.univtac, armcount.single-arm, task.insertion, task.grasping, task.pick-and-place, execution.temporal-ensembling, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: *sim_obs
  - label: "UniVTAC · six tasks · GR00T N1.7-3B trained without tactile input · mean 47.3%"
    source: "§§4.1–4.2 and Table 1"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.univtac, armcount.single-arm, task.insertion, task.grasping, task.pick-and-place, execution.temporal-ensembling, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.without-touch, ablation.data-matched]
    sensors: &sim_cams
      - [cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "UniVTAC · six tasks · SmolVLA trained without tactile input · mean 27.2%"
    source: "§§4.1–4.2 and Table 1"
    tags: [methodrole.baseline, family.vla, trainstage.fine-tuning, evalenv.simulation, bench.univtac, armcount.single-arm, task.insertion, task.grasping, task.pick-and-place, execution.temporal-ensembling, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.without-touch, ablation.data-matched]
    sensors: *sim_cams
  - label: "UniVTAC · published rows quoted without re-running · FTP-1 66.7%, π0.5 49.2%, FTP-π0.5 45.2%, UniVTAC-ACT 42.8%, Tactile-VLA 41.8%, ACT 30.3%"
    source: "Table 1 and its note (values from the UniVTAC and FTP-1 papers)"
    tags: [methodrole.baseline, modelname.ftp-1, modelname.pi0-5, modelname.act, evalenv.simulation, bench.univtac, evalcoverage.multi-task-evaluation, metric.success-rate]
  - label: "UniVTAC ablation · SuTaR-S with bounded random proposals instead of the search · mean 44.0%"
    source: "§4.4 and Table 3"
    tags: &sim_ablation [methodrole.ablation, family.vla, probe.controlled-ablation, evalenv.simulation, bench.univtac, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch]
    sensors: *sim_obs
  - label: "UniVTAC ablation · SuTaR-S with residual-only surrogate context · mean 42.7%"
    source: "§4.4 and Table 3"
    tags: *sim_ablation
    sensors: *sim_obs
  - label: "Six-joint UR arm · Bottle Uprighting 68% and Peg Insertion 84% · SuTaR-G · 25 trials per task"
    source: "§4.3, Table 2, Fig. 5 and Appendix D"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, morphology.two-finger, scenario.tabletop, task.grasping, task.pick-and-place, task.insertion, taskname.peg-in-hole, datasource.real-world-data, datasource.robot-demonstrations, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: &real_obs
      - [modality.touch, sensor.optical-tactile, sensormodel.xense, site.fingertip, origin.measured, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "Two seven-joint Tianji arms · Cable Connection 36% · SuTaR-G · 25 trials"
    source: "§4.3, Table 2, Fig. 5 and Appendix D"
    base_model: modelname.gr00t-n1-7
    tags: [methodrole.proposed-method, family.vla, lineage.foundation-vla, trainstage.post-training, evalenv.real-robot, armcount.bimanual, morphology.two-finger, scenario.tabletop, task.insertion, task.assembly, datasource.real-world-data, datasource.robot-demonstrations, execution.action-chunking, execution.receding-horizon, protocol.closed-loop-rollout, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: *real_obs
  - label: "Real robots · TRA-G · Bottle 60%, Peg 64%, Cable 24% · 25 trials per task"
    source: "§4.3 and Table 2"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.post-training, adapt.module-addition, adapt.input-extension, probe.matched-baseline, evalenv.real-robot, armcount.single-arm, armcount.bimanual, task.grasping, task.insertion, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch, ablation.data-matched]
    sensors: *real_obs
  - label: "Real robots · GR00T N1.7-3B trained without tactile input · Bottle 32%, Peg 40%, Cable 8% · 25 trials per task"
    source: "§4.3 and Table 2"
    tags: [methodrole.baseline, modelname.gr00t-n1-7, family.vla, trainstage.fine-tuning, evalenv.real-robot, armcount.single-arm, armcount.bimanual, task.grasping, task.insertion, execution.receding-horizon, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.without-touch, ablation.data-matched]
    sensors:
      - [modality.rgb, cameraview.head-camera, use.policy-input, stage.training-and-inference]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, use.policy-input, stage.training-and-inference]
  - label: "Real robots · failed trials with author-labeled contact-related action errors · GR00T 44, TRA-G 20, SuTaR-G 9"
    source: "§4.3, Table 2 note and Fig. 5"
    tags: [evalenv.real-robot, probe.error-analysis, protocol.manual-rating, protocol.qualitative-demo]
  - label: "Real-robot ablation · SuTaR-G with bounded random proposals instead of the search · mean 52.0% over 25 trials per task"
    source: "§4.4 and Table 3"
    tags: &real_ablation [methodrole.ablation, modelname.gr00t-n1-7, family.vla, probe.controlled-ablation, evalenv.real-robot, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, ablation.with-touch]
    sensors: *real_obs
  - label: "Real-robot ablation · SuTaR-G with residual-only surrogate context · mean 38.7%, Cable Connection 0%"
    source: "§4.4 and Table 3"
    tags: *real_ablation
    sensors: *real_obs
  - label: "Released UniVTAC code and per-task checkpoints · Isaac Sim 4.5 · GelSight Mini image keys · 32 coordinates × 50 positions × 4 sites · training seed 42"
    source: "Public repository at commit 168f112: README, scripts/train.py, method/common/settings.py, method/common/solve.py, method/smolvla/aux.py, deployment/univtac/client.py and the SmolVLA t3_tactile.py"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.univtac, sim.isaac-sim, traincoverage.single-task-training, repro.evaluation-script, repro.hyperparameters]
    sensors:
      - [modality.touch, sensor.optical-tactile, sensormodel.gelsight-mini, signal.tactile-rgb, origin.simulated, use.policy-input, stage.training-and-inference]
figures:
  - image: /paper/p/2612.40558/images/sutar-overview.png
    alt:
      en: "Diagram of a VLA with a tactile encoder and tactile residual injection inside the action expert, beside a training-only panel with a surrogate, a modified forward pass and two losses."
      ko: "Tactile encoder와 action expert 안의 tactile residual injection을 갖춘 VLA 옆에, surrogate와 modified forward, 두 loss로 이루어진 학습 전용 영역을 그린 구조도"
    caption:
      en: "Follow the two vertical arrows in the middle. The native forward on the left supplies the surrogate, and the modified forward on the right tests the edit the search selected. Solid boxes are native quantities and hatched boxes are candidate ones. Everything in the purple panel is dropped at deployment."
      ko: "가운데의 세로 화살표 두 개를 따라가 보자. 왼쪽 native forward의 출력이 surrogate로 들어가고, 오른쪽 modified forward가 탐색이 고른 수정을 시험한다. 채워진 상자는 native 값, 빗금 상자는 candidate 값이다. 보라색 영역은 배포할 때 모두 빠진다."
    locator: "Fig. 2"
    source: "https://arxiv.org/html/2612.40558v1#S3.F2"
  - image: /paper/p/2612.40558/images/sutar-tactile-residual-adapter.png
    alt:
      en: "Block diagram of one tactile adapter in which two tactile encoders feed a pooled gate and a multi-head cross-attention branch whose gated output is added to the hidden states."
      ko: "Tactile encoder 두 개의 출력이 pooling을 거친 gate와 multi-head cross-attention으로 들어가고, gate를 곱한 출력이 hidden state에 더해지는 tactile adapter 한 개의 구조도"
    caption:
      en: "Trace the two uses of the tactile tokens T. Pooled, they set one gate through a linear layer and a sigmoid. Unpooled, they serve as keys and values for cross-attention, so each sensor keeps its own token. The gated output R is added to the hidden states H."
      ko: "Tactile token T가 쓰이는 두 경로를 따라가 보자. 평균을 낸 token은 linear layer와 sigmoid를 거쳐 gate 하나를 정한다. 평균을 내지 않은 token은 cross-attention의 key와 value가 되므로 센서별 token이 그대로 유지된다. Gate를 곱한 출력 R이 hidden state H에 더해진다."
    locator: "Fig. 3"
    source: "https://arxiv.org/html/2612.40558v1#S3.F3"
  - image: /paper/p/2612.40558/images/sutar-surrogate-network.png
    alt:
      en: "Diagram of the response surrogate in which per-site context encoders modulate a chain of response blocks through FiLM and the output at zero coordinates is subtracted from the output at candidate coordinates."
      ko: "위치별 context encoder가 FiLM으로 response block의 사슬을 조절하고, 후보 좌표에서의 출력에서 0 좌표에서의 출력을 빼는 response surrogate의 구조도"
    caption:
      en: "Read from left to right in injection order. Each block adds the scaled coordinates of its site, is modulated by that site’s context and passes its features on. The bottom row evaluates the same network at zero coordinates and subtracts, which fixes the predicted change of a zero edit at exactly zero."
      ko: "왼쪽에서 오른쪽으로 injection 순서대로 읽는다. 각 block은 자기 위치의 scaled 좌표를 더하고 그 위치의 context로 조절된 뒤 feature를 다음 block에 넘긴다. 아래 줄은 같은 network를 0 좌표에서 평가해 빼는 부분으로, 수정이 0일 때의 예측 변화를 정확히 0으로 고정한다."
    locator: "Fig. 4"
    source: "https://arxiv.org/html/2612.40558v1#S3.F4"
  - image: /paper/p/2612.40558/images/sutar-real-robot-behaviors.png
    alt:
      en: "Photo grid of bottle uprighting, peg insertion and cable connection with tactile insets, showing the initial state, a tactile-guided adjustment, a failure without touch and a failure with touch for each task."
      ko: "Bottle Uprighting, Peg Insertion, Cable Connection 각각의 초기 상태, 촉각에 따른 조정, 촉각 없는 실패, 촉각을 쓴 실패를 tactile image와 함께 늘어놓은 사진 모음"
    caption:
      en: "Compare the last two columns row by row. Without touch the robot releases too early, pushes despite misalignment or inserts misaligned. With touch it can still fail to release fully, reposition too early or meet ambiguous tactile cues. The columns show separate events, and both tactile methods can produce successes and failures of these kinds."
      ko: "마지막 두 열을 행별로 비교해 보자. 촉각이 없으면 너무 일찍 놓거나, 정렬이 어긋났는데도 밀거나, 어긋난 채 삽입한다. 촉각이 있어도 다 놓지 못하거나, 너무 일찍 위치를 다시 잡거나, 모호한 tactile 신호를 만난다. 각 열은 서로 다른 장면이며, 촉각을 쓰는 두 방법 모두에서 이런 성공과 실패가 나타날 수 있다."
    locator: "Fig. 5"
    source: "https://arxiv.org/html/2612.40558v1#S4.F5"
---

## At a Glance

- **Problem.** When a pretrained VLA receives a tactile module and is trained on 40 or 50 demonstrations per task, the action loss only reports that the final prediction was off. It gives the module inside the action expert no target for the correction it should have produced.
- **Contribution.** SuTaR (Surrogate-Guided Tactile Residual Learning) builds such targets during training. It reuses a frozen T3 tactile encoder, adds adapters at four action-expert blocks of GR00T N1.7-3B or SmolVLA, and supervises the adapter outputs directly.
- **Novelty.** A small surrogate predicts how an edit to the four tactile residuals would change the predicted flow velocity, so the search for a better edit never calls the policy. A second policy pass under identical observations, noise and flow time then tests the chosen edit, and only an edit that cuts the velocity error by at least 20% becomes an adapter target.
- **Evidence.** Against the same adapters trained with the flow loss alone (TRA), mean success on six UniVTAC tasks rose from 60.2% to 72.0% with GR00T and from 40.0% to 69.0% with SmolVLA at 100 trials per task. On three real-robot tasks with 25 trials each it rose from 49.3% to 62.7%.
- **Limitation.** The targets lower an imitation error, which does not guarantee task success. The real gains on two of the three tasks are two and three trials, the paper reports no seeds or intervals, and several comparison rows are published numbers that were not re-run.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Take one training sample from Insert Hole in the UniVTAC benchmark. The robot has to adjust the lateral position and orientation of a rod and then advance it more than 4 cm along a bore that slopes in one of two directions. The policy receives a head-camera image, the robot state, the instruction and one tactile image from each gripper pad. The demonstration supplies the next 50 actions, each made of seven relative joint targets and one absolute gripper command. The authors note that images alone do not reliably identify a suitable insertion pose in this task. SuTaR asks a narrow question of this sample. The prediction for these 50 actions is somewhat wrong, so what should each tactile adapter have added to make it less wrong? [Appendix C][appc] · [§4.2][sim]

### What is deployed: four gated adapters

Both backbones are flow-matching VLAs. A vision-language model encodes the images and the instruction, and an action expert predicts the velocity of a flow that carries Gaussian noise to an action chunk. SuTaR keeps this pipeline and its action readout and adds one path for touch. [§3.1][overview]

A frozen, pretrained T3 encoder turns each tactile image into one token, so the Insert Hole sample, with a left and a right pad, has two tactile tokens. At four blocks of the action expert, an adapter lets the hidden states attend to these tokens through cross-attention. The mean of the tactile tokens passes through a linear layer and a sigmoid to give one scalar gate, and the gated attention output is added back to the hidden states. This added term is the **tactile residual**. It corrects intermediate action features and is neither a second action prediction nor an offset on the final action. Counting from zero, the sites are blocks 10, 14, 18 and 22 in GR00T N1.7-3B and blocks 5, 7, 9 and 11 in SmolVLA. [§3.2 and Eq. 1][interface] · [Fig. 3][fig3] · [Table 4][table4] · [Released T3 module][code-t3]

The same network trained with the flow-matching loss alone is the control in this paper, **TRA** (tactile residual adaptation). SuTaR and TRA deploy the same architecture and differ only in the training signal that reaches the adapters. [Comparison methods, §4.1][setup]

{% assign adapter = page.figures[1] %}{% include paper-figure.html figure=adapter lang="en" %}

### One training iteration on that sample

Each iteration sends the sample through the policy twice with identical observations, noise and flow time, so the two prediction errors can be compared directly. [Algorithm 1][alg1]

1. **Native forward.** The demonstrated chunk A is blended with Gaussian noise E at a flow time t. The noisy input is (1 − t)·A + t·E and the target velocity is E − A. The squared error of the predicted velocity over the valid action entries is the usual flow-matching loss. The pass also records, at each of the four sites, the hidden states that entered the adapter and the residual it produced. [Eqs. 5–6][training]
2. **A bounded space of edits.** At each site, a fixed random matrix with entries drawn from N(0, 1/32) expands 32 coordinates per position into a residual increment, scaled by the RMS magnitude of the residual that site produced. The decoded increment is capped at an RMS radius of 0.1, so no site moves by more than a tenth of its native residual scale. In the released code the coordinates form a tensor of 4 sites × 50 action positions × 32 dimensions, or 6,400 numbers per sample (my calculation). [Eqs. 2–3][surrogate] · [Appendix B][appb] · [Released solver][code-solve]
3. **Search on a surrogate.** Testing every trial edit on the policy would cost one pass through the action expert each time, so a network of width 128 stands in. For each site, a context encoder reads the native hidden states, the normalized residual, the predicted velocity and the flow time. These inputs are detached from the policy, and the contexts are cached. One response block per site, in injection order, adds an embedding of the coordinates of that site to the features from the previous block, modulates them with the context through FiLM and applies a Transformer block. The surrogate answers with its output at the candidate coordinates minus its output at zero coordinates, so a zero edit always predicts zero change. Starting from zero, Adam takes 12 steps of size 0.05 on the predicted error. Any site that leaves the radius is rescaled to its boundary, and the iterate with the lowest predicted error is kept. [§3.3 and Eq. 4][surrogate] · [Eq. 7][training] · [Fig. 4][fig4]
4. **Verification by a second forward.** The selected edit is added at all four sites and the policy runs again on the same sample. An edit at an early site changes the hidden states that reach the later adapters, so only this pass shows the joint effect. Each site now carries a complete residual, the adapter output at the changed hidden states plus the searched increment. The candidate is accepted if the native error is positive and the new error is at most 80% of it, a relative reduction of at least 20%. The test costs one extra policy forward per sample however many search steps were taken, and the released code runs it without gradients. [Eqs. 8–9][training] · [Released modified forward][code-trial]
5. **Two updates.** The measured change in velocity between the two passes is the regression target for the surrogate on every valid sample, accepted or rejected, so the surrogate also learns from edits that failed. For an accepted sample, each adapter is evaluated at the detached hidden states of the modified pass and regressed onto the complete residual from that pass. Rejected samples contribute zero. The policy minimizes the flow-matching loss plus 0.1 times this residual-target loss, and the gradient of the added term reaches only the adapters. [Eqs. 10–12][training] · [Table 4][table4]

The search starts late. During a warm-up of 5,000 policy steps every proposal is a bounded random draw, which gives the surrogate its first response data, and no sample is accepted before target learning is switched on. Afterwards a random 20% of each batch still receives random proposals. [Table 4][table4] · [Released training step][code-step]

{% assign response = page.figures[2] %}{% include paper-figure.html figure=response lang="en" %}

Two details explain the design of the target. First, the adapters are fitted at the hidden states of the modified pass because an accepted edit changed what the later adapters saw. If every adapter reproduced its complete residual at exactly those inputs, an ordinary forward would return the verified velocity for this sample. For imperfect fits, the appendix shows that part of the gain survives at the 20% threshold as long as the output drift caused by fitting error stays below about 10.6% of the native velocity error. Second, the accepted quantity is an imitation error. For a fixed noisy input and flow time, the squared error of the one-step estimate of the clean chunk equals t² times the velocity error, so an accepted edit lowers that action error by the same fraction for one draw of noise and time. The test never checks whether the rod advanced. [Appendix A.3][appa3] · [§3.4][training] · [Appendix A.2][appa2]

| Component | Receives | Returns | Deployed |
| --- | --- | --- | --- |
| Frozen T3 encoder | One tactile image per pad or fingertip | One token per image, 768-dimensional in the released SmolVLA code | Yes |
| Tactile adapter at four sites | Hidden states and tactile tokens | Gated cross-attention residual added to the hidden states | Yes |
| Response surrogate, width 128 | Cached context of the native pass and scaled coordinates | Predicted change in velocity, zero for a zero edit | No |
| Candidate search | The surrogate and 32 coordinates per position and site | One joint edit per sample within RMS radius 0.1 | No |
| Modified forward | The same observations, noise and flow time plus the edit | Measured error and complete residuals | No |

[Fig. 2][fig2] · [Released T3 module][code-t3]

### What runs on the robot

After training, the surrogate, its context encoders, the random matrices and the search are discarded. The deployed policy is the VLA with the frozen encoder and the four adapters. [§3.1][overview]

How quickly touch can change the motion depends on the execution setting, and the two test beds differ. In simulation the policy is queried at every control step, and the executed command is the exponentially weighted mean of the predictions for that step from overlapping chunks, so a change at the pads can enter the next command. On the real robots the policy predicts 50 actions and the robot executes the first 30 at 30 Hz before it observes again. One tactile reading therefore governs 1.0 s of motion (my calculation). [Appendix C][appc] · [Appendix D][appd]

The real counterpart of the sample is Peg Insertion on a six-joint UR arm, where a grasped 23 mm peg has to enter a 25 mm hole by at least 10 mm within 90 s. Without touch, a typical failure is to keep moving down despite misalignment, which visibly deflects the peg and deforms the tactile elastomer. A successful tactile run adjusts after the obstruction and then resumes the advance. Touch also brings a failure of its own, in which the policy repositions before the peg has made effective contact with the hole and keeps adjusting without progress until the timeout. The authors locate the difference in when correction starts and when advancing resumes. [§4.3][real] · [Fig. 5][fig5]

## Evidence

The claim concerns the training signal, so the comparison that carries it is SuTaR against TRA, which share the deployed architecture, the demonstrations, the visual inputs and the execution settings. The GR00T and SmolVLA rows are trained on the same demonstrations without tactile input. Six further rows of the simulation table are published results from the UniVTAC and FTP-1 papers that the authors did not re-run. [§4.1][setup]

### Simulation: six UniVTAC tasks

UniVTAC is a simulated visuo-tactile manipulation benchmark, and the released instructions run it in Isaac Sim 4.5. The authors use the six tasks of the FTP-1 evaluation. The models are trained on 50 demonstrations per task for 20,000 updates at batch size 64, and the release ships a separate checkpoint for each task. Policies receive the robot state, a head-camera image and the instruction, plus a wrist camera for Lift Can and Insert Tube, and the tactile policies add one tactile image per gripper pad. Every method runs 100 trials per task under the original success criteria and action budgets, with timeouts counted as failures. The mean weights the six tasks equally. [§4.1][setup] · [Appendix C][appc] · [Released README][readme]

| Method | Lift Bottle | Pull-out Key | Lift Can | Put Bottle | Insert Hole | Insert Tube | Mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ACT† | 42 | 28 | 20 | 28 | 19 | 45 | 30.3 |
| π₀.₅† | 97 | 38 | 72 | 16 | 31 | 41 | 49.2 |
| UniVTAC-ACT† | 71 | 46 | 29 | 31 | 24 | 56 | 42.8 |
| Tactile-VLA† | 97 | 32 | 15 | 10 | 41 | 56 | 41.8 |
| FTP-π₀.₅† | 77 | 30 | 26 | 19 | 47 | 72 | 45.2 |
| FTP-1† | 97 | 48 | 65 | 47 | 64 | 79 | 66.7 |
| SmolVLA, no touch | 75 | 16 | 3 | 12 | 20 | 37 | 27.2 |
| TRA-S | 86 | 45 | 1 | 16 | 50 | 42 | 40.0 |
| **SuTaR-S** | 98 | 66 | 38 | 18 | 94 | 100 | **69.0** |
| GR00T, no touch | 82 | 23 | 23 | 29 | 38 | 89 | 47.3 |
| TRA-G | 92 | 32 | 38 | 35 | 72 | 92 | 60.2 |
| **SuTaR-G** | 100 | 55 | 43 | 36 | 98 | 100 | **72.0** |

Success rate in percent. The dagger marks published values. ACT and UniVTAC-ACT come from the UniVTAC paper, and π₀.₅, Tactile-VLA, FTP-π₀.₅ and FTP-1 come from the FTP-1 paper. [Table 1][table1]

Two steps can be read off each backbone. Adding touch with the flow loss alone lifts the mean by 12.9 points on GR00T (47.3% to 60.2%) and by 12.8 points on SmolVLA (27.2% to 40.0%). Adding the verified targets lifts it by a further 11.8 and 29.0 points (my calculation). Insert Hole shows both steps most clearly. TRA raises GR00T from 38% to 72% and SmolVLA from 20% to 50%, and SuTaR reaches 98% and 94%. Pull-out Key goes from 32% to 55% and from 45% to 66%. [§4.2][sim]

The second step is small where the clock decides the outcome. Lift Can and Put Bottle in Shelf allow 300 actions, and the authors report that many failures on these tasks end at that limit. SuTaR-G improves on TRA-G by 5 points on Lift Can and by 1 point on Put Bottle, and SuTaR-S moves Put Bottle only from 16% to 18%. Lift Can with SmolVLA is the exception, rising from 1% to 38%. On that task TRA-S, at 1%, sits below the no-touch SmolVLA at 3%. [Action budget, §4.2][sim]

Both SuTaR means exceed the best published row, 66.7%, which belongs to [FTP-1, a tactile policy pretrained across 21 sensor models](/paper/p/2606.13102/). Two task columns go the other way, with published π₀.₅ leading Lift Can at 72% and FTP-1 leading Put Bottle at 47%. Those rows were not re-run, so their training budget and execution settings are those of the original papers. [Table 1][table1]

### Real robots: 25 trials per task

Bottle Uprighting and Peg Insertion run on a six-joint UR arm with head and wrist RealSense cameras. Cable Connection uses two seven-joint Tianji arms with a head-mounted RealSense and an Orbbec Gemini 305 on each wrist. Each arm controls one Xense visuo-tactile gripper, and the tactile policies encode one enhanced difference image per fingertip, giving two tactile tokens for one arm and four for two. In Bottle Uprighting the robot grasps a bottle by its cap, lifts it and opens the gripper progressively so that the bottle reorients and stays upright after full release. In Cable Connection the two arms mate an Ethernet plug and socket in the air and return the assembly to the table. All three policies train on the same 40 demonstrations per task and share the RGB views, and each gets 25 trials per task. Bottle positions are randomized, while the peg and connector tasks start from fixed configurations. [§4.3][real] · [Appendix D][appd]

| Method | Bottle Uprighting | Peg Insertion | Cable Connection | Mean | Failures with a labeled contact error |
| --- | --- | --- | --- | ---: | --- |
| GR00T, no touch | 32% (8/25) | 40% (10/25) | 8% (2/25) | 26.7% | 13 + 15 + 16 = 44 |
| TRA-G | 60% (15/25) | 64% (16/25) | 24% (6/25) | 49.3% | 4 + 7 + 9 = 20 |
| **SuTaR-G** | 68% (17/25) | 84% (21/25) | 36% (9/25) | **62.7%** | 2 + 3 + 4 = 9 |

The counts in parentheses are my conversion of the reported percentages at 25 trials. [Table 2][table2]

Out of 75 trials, SuTaR-G succeeds in 47, TRA-G in 37 and GR00T in 20, and half of the ten extra successes over TRA-G come from Peg Insertion, which goes from 16 to 21 (my calculation). The other two tasks differ by two and three trials, as the authors state. [§4.3][real]

The last column counts failed trials in which the authors saw a contact-related action error, meaning a release error for the bottle, uncoordinated advancing and correcting for the peg, or an ineffective mating adjustment for the cable. They labeled these by hand, at most once per trial. The count falls from 44 to 20 to 9. Subtracting it from all failures leaves 11, 18 and 19 failures without such a label, and on Cable Connection 12 of the 16 failures of SuTaR-G fall in this group (my calculation). The authors point to coordinated grasping and alignment as the remaining difficulty of that task. [§4.3][real] · [Table 2][table2]

{% assign robots = page.figures[3] %}{% include paper-figure.html figure=robots lang="en" %}

### Ablations: what the search contributes

Two variants keep the second forward, the 20% test and the residual-target loss, and change only how candidates are proposed. **Random** replaces the Adam search with bounded random proposals. **Residual-only** removes the hidden states and the predicted velocity from the surrogate context. Simulation rows use SuTaR-S with 100 trials per task, and real rows use SuTaR-G with 25. [§4.4][ablation]

| Success rate (%) | SuTaR | Random | Residual-only | TRA control |
| --- | ---: | ---: | ---: | ---: |
| Simulation mean, SuTaR-S | **69.0** | 44.0 | 42.7 | 40.0 |
| Lift Bottle | 98 | 86 | 83 | 86 |
| Pull-out Key | 66 | 44 | 43 | 45 |
| Lift Can | 38 | 5 | 7 | 1 |
| Put Bottle | 18 | 15 | 12 | 16 |
| Insert Hole | 94 | 58 | 55 | 50 |
| Insert Tube | 100 | 56 | 56 | 42 |
| Real mean, SuTaR-G | **62.7** | 52.0 | 38.7 | 49.3 |
| Bottle Uprighting | 68 | 72 | 64 | 60 |
| Peg Insertion | 84 | 64 | 52 | 64 |
| Cable Connection | 36 | 20 | 0 | 24 |

The TRA column is copied from Tables 1 and 2 for reference. [Table 3][table3]

With random proposals the simulation mean is 44.0%, four points above TRA-S and 25 below SuTaR-S, and the real mean is 52.0%, or 39 successes in 75 trials against 37 for TRA-G and 47 for SuTaR-G (my calculation). Random edits that pass verification therefore recover little of the gain. The residual-only variant is no better in simulation at 42.7% and worse on hardware, where it reaches 38.7%, below TRA-G, and connects the cable in none of 25 trials. The authors conclude that removing the hidden-state and flow-prediction features from the surrogate context removes most of the benefit. [Table 3][table3] · [§4.4][ablation]

What the tables leave out also bounds these numbers. The ablations use one backbone per test bed, and no variant drops the verification step or changes the 20% threshold, the 0.1 radius or the injection sites. The paper gives no acceptance rate, no surrogate accuracy and no comparison of the flow-matching loss itself between TRA and SuTaR. Each cell is one success rate without seeds or intervals, and the released settings file fixes a single training seed. The contact-error labels come from the authors, and no blind rating procedure is described. [§4.4][ablation] · [Released settings][code-settings]

## Further Analysis

The idea a reader can reuse is where the auxiliary target lives. Auxiliary losses for touch often ask the policy to predict something perceptual, such as a future tactile signal. SuTaR instead searches in the output space of the module it wants to train and lets the current policy grade the result, so a target is accepted only when the prediction of the policy itself improves. The cost falls on training, where each iteration adds one policy forward, a 12-step surrogate search and a second optimizer. The paper reports no training time, and deployment costs the same as TRA. [§2.2][related] · [§3.4][training]

**Limitation (authors).** Lower prediction error does not guarantee successful manipulation, and mistimed corrections and ineffective alignment persist despite tactile input. The authors also write that the aggregate results and representative behaviors are compatible with the proposed mechanism but do not isolate it. As future work they suggest adding contact history and subsequent task progress to the residual supervision. [§5][conclusion] · [§4.3][real]

**Limitation (my reading).** A target is certified on one draw of noise and flow time for one demonstration sample, and whether the fitted adapter carries over to other draws is visible only through the success rates. The claim of the highest mean holds within Table 1. On the same six tasks, [TacInno, which trains π₀.₅ to predict a compact code of future tactile change](/paper/p/2611.26405/), reports 87.5% under its own training and execution setup and 74.2% for an FTP-1 that its authors retrained on their demonstrations. On hardware the policy reads touch once per 30 executed actions. The paper does not vary this horizon, so it is unknown how much of the remaining mistimed correction comes from the training signal and how much from the one-second gap between tactile readings.

**Proposed check.** Log over training the share of candidates that pass the 20% test and the gap between predicted and measured gains, and compare the held-out flow-matching error of TRA and SuTaR at matched steps. Add a variant that accepts every searched candidate without verification. On the real peg task, rerun TRA-G and SuTaR-G with a shorter execution horizon, for example 10 of 50 actions, over several training seeds, and count the premature-repositioning failures again.

### Related Papers

- [How CAFT raises FTP-1 from 66.67% to 95.33% on the same six UniVTAC tasks by feeding it a history of simulated fingertip forces](/paper/p/2612.36765/)
- [How TacFRS leaves the VLA frozen and lets touch revise each command at 30 Hz during execution](/paper/p/2612.30045/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Pretrained VLA에 촉각 모듈을 붙여 task당 40개 또는 50개의 demonstration으로 학습하면, action loss는 최종 예측이 틀렸다는 사실만 알려 준다. Action expert 안에 있는 촉각 모듈이 어떤 보정을 냈어야 하는지는 정해 주지 않는다.
- **기여.** SuTaR(Surrogate-Guided Tactile Residual Learning)는 그 target을 학습 중에 직접 만든다. Frozen T3 tactile encoder를 재사용하고, GR00T N1.7-3B 또는 SmolVLA의 action expert block 네 곳에 adapter를 넣은 뒤 adapter의 출력을 직접 supervise한다.
- **Novelty.** 작은 surrogate가 네 곳의 tactile residual을 고쳤을 때 flow velocity 예측이 얼마나 바뀌는지를 예측하므로, 더 나은 수정을 찾는 탐색은 policy를 부르지 않는다. 그다음 같은 관측, noise, flow time으로 policy를 한 번 더 통과시켜 고른 수정을 시험하고, velocity error를 20% 이상 줄인 수정만 adapter의 target이 된다.
- **검증.** 같은 adapter를 flow loss만으로 학습한 대조군(TRA)과 비교해, UniVTAC 6개 task의 평균 success rate가 task당 100 trial 기준으로 GR00T에서 60.2%에서 72.0%로, SmolVLA에서 40.0%에서 69.0%로 올랐다. 실물 3개 task에서는 task당 25 trial 기준으로 49.3%에서 62.7%로 올랐다.
- **한계.** Target이 줄이는 것은 imitation error이며, 이것이 과제의 성공을 보장하지는 않는다. 실물 세 task 중 둘의 이득은 2회와 3회이고, 논문은 seed나 신뢰구간을 보고하지 않으며, 비교 행 가운데 여럿은 다시 돌리지 않은 기존 논문의 수치다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

UniVTAC benchmark의 Insert Hole에서 뽑은 학습 표본 하나를 따라가 보자. 구멍 아래의 통로(bore)는 두 방향 중 한쪽으로 기울어 있고, 로봇은 막대의 좌우 위치와 기울기를 맞춘 다음 통로를 따라 4 cm 넘게 밀어 넣어야 한다. Policy는 head camera image 한 장, 로봇 상태, 지시문, 그리고 gripper pad마다 한 장씩의 tactile image를 받는다. Demonstration은 이어지는 action 50개를 주고, action 하나는 상대 joint target 7개와 절대 gripper command 1개로 이루어진다. 저자들은 이 task에서 영상만으로는 알맞은 삽입 자세를 안정적으로 가려내기 어렵다고 설명한다. SuTaR가 이 표본에 던지는 질문은 좁다. 이 50개 action에 대한 예측이 조금 틀렸다면, 각 tactile adapter는 무엇을 더했어야 덜 틀렸을까? [Appendix C][appc] · [§4.2][sim]

### 배포되는 부분: gate가 달린 adapter 네 개

두 backbone은 모두 flow-matching VLA다. Vision-language model이 영상과 지시문을 encode하고, action expert가 Gaussian noise를 action chunk로 옮기는 flow의 velocity를 예측한다. SuTaR는 이 경로와 action readout을 그대로 두고 촉각이 들어오는 길 하나를 더한다. [§3.1][overview]

Pretrained T3 encoder는 frozen 상태로 tactile image 한 장을 token 하나로 바꾸므로, 좌우 pad가 하나씩 있는 Insert Hole 표본에는 tactile token이 두 개 있다. Action expert의 block 네 곳에서 adapter는 hidden state가 cross-attention으로 이 token들을 참조하게 한다. Tactile token의 평균을 linear layer와 sigmoid에 통과시켜 scalar gate 하나를 만들고, gate를 곱한 attention 출력을 hidden state에 다시 더한다. 이렇게 더해지는 항이 **tactile residual**이다. 이 항은 action feature의 중간 표현을 보정하며, 별도의 action 예측도 최종 action에 더하는 offset도 아니다. 0부터 세면 네 위치는 GR00T N1.7-3B의 block 10, 14, 18, 22와 SmolVLA의 block 5, 7, 9, 11이다. [§3.2와 Eq. 1][interface] · [Fig. 3][fig3] · [Table 4][table4] · [공개 코드의 T3 모듈][code-t3]

같은 network를 flow-matching loss만으로 학습한 것이 이 논문의 대조군 **TRA**(tactile residual adaptation)다. SuTaR와 TRA는 같은 architecture를 배포하고, adapter에 전달되는 학습 신호만 다르다. [비교 방법, §4.1][setup]

{% assign adapter = page.figures[1] %}{% include paper-figure.html figure=adapter lang="ko" %}

### 이 표본으로 보는 학습 한 iteration

매 iteration은 같은 관측, 같은 noise, 같은 flow time으로 표본을 policy에 두 번 통과시키므로 두 예측 오차를 바로 비교할 수 있다. [Algorithm 1][alg1]

1. **Native forward.** Demonstration의 chunk A를 flow time t에서 Gaussian noise E와 섞는다. Noisy input은 (1 − t)·A + t·E이고 target velocity는 E − A다. 유효한 action 성분에서 구한 예측 velocity의 제곱 오차가 통상의 flow-matching loss다. 이 통과에서 네 위치마다 adapter로 들어간 hidden state와 adapter가 낸 residual도 기록해 둔다. [Eqs. 5–6][training]
2. **범위를 제한한 수정 공간.** 위치마다 N(0, 1/32)에서 뽑아 고정한 random matrix가 position당 32개의 좌표를 residual 증분으로 펼치고, 여기에 그 위치가 낸 residual의 RMS 크기를 곱한다. 펼친 증분의 RMS는 반경 0.1로 제한되므로, 어느 위치도 원래 residual 크기의 10분의 1을 넘겨 움직이지 못한다. 공개 코드에서 좌표 tensor는 4개 위치 × action position 50개 × 32차원으로, 표본 하나당 숫자 6,400개다(필자의 계산). [Eqs. 2–3][surrogate] · [Appendix B][appb] · [공개 코드의 탐색 함수][code-solve]
3. **Surrogate 위에서의 탐색.** 수정 후보를 매번 policy로 시험하면 그때마다 action expert를 한 번씩 통과해야 하므로, width 128의 network가 그 자리를 대신한다. 위치마다 context encoder가 native hidden state, 정규화한 residual, 예측 velocity, flow time을 읽는다. 이 입력은 policy에서 detach한 값이고, context는 cache해 둔다. Response block은 위치마다 하나씩 injection 순서로 놓인다. 각 block은 그 위치의 좌표를 embedding해 앞 block의 feature에 더하고, context로 FiLM modulation을 건 뒤 Transformer block을 적용한다. Surrogate의 답은 후보 좌표에서의 출력에서 0 좌표에서의 출력을 뺀 값이므로, 수정이 0이면 예측 변화도 항상 0이다. 탐색은 0에서 출발해 Adam으로 step size 0.05의 갱신을 12번 하며 예측 오차를 줄인다. 반경을 벗어난 위치는 경계로 되돌리고, 예측 오차가 가장 낮았던 iterate를 남긴다. [§3.3과 Eq. 4][surrogate] · [Eq. 7][training] · [Fig. 4][fig4]
4. **두 번째 forward로 하는 검증.** 고른 수정을 네 위치에 모두 더한 채 같은 표본으로 policy를 다시 통과시킨다. 앞쪽 위치의 수정은 뒤쪽 adapter로 들어가는 hidden state를 바꾸므로, 네 수정이 함께 내는 효과는 이 통과에서만 드러난다. 이때 각 위치의 residual 전체는 바뀐 hidden state에서 adapter가 낸 출력에 탐색한 증분을 더한 값이다. 원래 오차가 0보다 크고 새 오차가 그 80% 이하이면, 즉 상대 오차가 20% 이상 줄면 후보를 채택한다. 이 검증에는 탐색 step 수와 무관하게 표본당 policy forward 한 번이 더 들고, 공개 코드는 이를 gradient 없이 실행한다. [Eqs. 8–9][training] · [공개 코드의 modified forward][code-trial]
5. **두 가지 갱신.** 두 통과 사이에서 측정된 velocity 변화가 surrogate의 regression target이다. 채택되었든 기각되었든 유효한 표본은 모두 쓰이므로, surrogate는 실패한 수정에서도 배운다. 채택된 표본에서는 각 adapter를 modified forward의 hidden state(detach한 값)에서 평가하고, 그 통과의 residual 전체를 맞히도록 regression한다. 기각된 표본은 0을 보탠다. Policy는 flow-matching loss에 이 residual-target loss의 0.1배를 더한 값을 최소화하고, 더해진 항의 gradient는 adapter에만 전달된다. [Eqs. 10–12][training] · [Table 4][table4]

탐색은 늦게 시작한다. Policy step 5,000까지의 warm-up 동안에는 모든 제안이 범위 안의 무작위 값이다. 이 구간이 surrogate에 첫 응답 자료를 주며, target 학습이 켜지기 전에는 어떤 표본도 채택되지 않는다. 그 뒤에도 각 batch의 무작위 20%는 계속 무작위 제안을 받는다. [Table 4][table4] · [공개 코드의 학습 step][code-step]

{% assign response = page.figures[2] %}{% include paper-figure.html figure=response lang="ko" %}

Target을 이렇게 설계한 이유는 두 가지 세부에서 드러난다. 첫째, adapter를 modified forward의 hidden state에서 맞추는 까닭은 채택된 수정이 뒤쪽 adapter가 보는 입력을 바꿨기 때문이다. 모든 adapter가 바로 그 입력에서 residual 전체를 정확히 재현한다면, 수정 없이 통과시켜도 이 표본에서 검증된 velocity가 그대로 나온다. 맞춤이 불완전한 경우에 대해 부록은, 20% 기준에서 맞춤 오차 때문에 생기는 출력의 어긋남이 원래 velocity error의 약 10.6%보다 작으면 이득의 일부가 남는다는 것을 보인다. 둘째, 채택의 기준이 되는 양은 imitation error다. Noisy input과 flow time이 고정되어 있을 때 깨끗한 chunk의 one-step 추정값의 제곱 오차는 velocity error의 t²배이므로, 채택된 수정은 noise와 flow time을 한 번 뽑은 그 조건에서 action error를 같은 비율로 줄인다. 검증 단계는 막대가 실제로 들어갔는지를 확인하지 않는다. [Appendix A.3][appa3] · [§3.4][training] · [Appendix A.2][appa2]

| 구성요소 | 받는 것 | 내보내는 것 | 배포 여부 |
| --- | --- | --- | --- |
| Frozen T3 encoder | Pad 또는 fingertip마다 tactile image 한 장 | Image마다 token 하나, 공개된 SmolVLA 코드에서는 768차원 | 배포 |
| Tactile adapter, 네 위치 | Hidden state와 tactile token | Gate를 곱해 hidden state에 더하는 cross-attention residual | 배포 |
| Response surrogate, width 128 | Native forward에서 얻어 cache한 context와 scaled 좌표 | Velocity 변화의 예측값, 수정이 0이면 0 | 학습 전용 |
| 후보 탐색 | Surrogate와 position·위치당 32개의 좌표 | RMS 반경 0.1 안에서 표본당 하나의 joint 수정 | 학습 전용 |
| Modified forward | 같은 관측, noise, flow time과 고른 수정 | 측정된 오차와 residual 전체 | 학습 전용 |

[Fig. 2][fig2] · [공개 코드의 T3 모듈][code-t3]

### 로봇에서 실행되는 것

학습이 끝나면 surrogate, context encoder, random matrix, 탐색은 모두 버린다. 배포되는 policy는 frozen encoder와 adapter 네 개가 붙은 VLA다. [§3.1][overview]

촉각이 얼마나 빨리 동작을 바꿀 수 있는지는 실행 설정에 달려 있고, 두 실험 환경의 설정은 다르다. Simulation에서는 매 control step마다 policy를 호출하고, 겹치는 chunk들이 그 step에 대해 낸 예측을 지수 가중 평균해 실행하므로, pad에서 생긴 변화가 바로 다음 명령에 반영될 수 있다. 실물 로봇에서는 policy가 action 50개를 예측하고, 로봇은 앞의 30개를 30 Hz로 실행한 뒤에야 다시 관측한다. 따라서 촉각을 한 번 읽으면 그 값이 1.0초 동안의 동작을 결정한다(필자의 계산). [Appendix C][appc] · [Appendix D][appd]

이 표본에 대응하는 실물 과제는 6관절 UR arm으로 하는 Peg Insertion으로, 쥐고 있는 23 mm peg를 25 mm 구멍에 90초 안에 10 mm 이상 넣어야 한다. 촉각이 없을 때의 전형적인 실패는 정렬이 어긋났는데도 계속 내려가는 것으로, peg가 눈에 띄게 휘고 tactile elastomer가 변형된다. 촉각을 쓴 성공 사례에서는 막힌 뒤 자세를 고치고 다시 전진한다. 촉각을 쓸 때 생기는 실패도 따로 있다. Peg가 구멍에 제대로 닿기 전에 위치를 다시 잡기 시작하고, 진전 없이 조정만 반복하다 제한 시간이 끝난다. 저자들은 차이가 보정을 언제 시작하고 전진을 언제 재개하는가에 있다고 본다. [§4.3][real] · [Fig. 5][fig5]

## 검증 결과

이 논문의 주장은 학습 신호에 관한 것이므로, 주장을 떠받치는 비교는 SuTaR와 TRA의 비교다. 둘은 배포되는 architecture, demonstration, 시각 입력, 실행 설정이 같다. GR00T와 SmolVLA 행은 같은 demonstration으로 tactile 입력 없이 학습한 것이다. Simulation 표의 나머지 여섯 행은 UniVTAC 논문과 FTP-1 논문에 실린 수치이고 저자들이 다시 돌리지 않았다. [§4.1][setup]

### Simulation: UniVTAC 6개 task

UniVTAC는 시각과 촉각을 함께 쓰는 manipulation simulation benchmark이고, 공개된 실행 안내는 이를 Isaac Sim 4.5에서 돌린다. 저자들은 FTP-1 평가에 쓰인 여섯 task를 쓴다. 모델은 task당 demonstration 50개로 batch size 64에서 20,000번 갱신하며, 공개 자료에는 task마다 별도의 checkpoint가 있다. Policy는 로봇 상태, head camera image, 지시문을 받고 Lift Can과 Insert Tube에서는 wrist camera도 받으며, 촉각을 쓰는 policy는 gripper pad마다 tactile image 한 장을 더 받는다. 모든 방법을 task당 100 trial씩 원래의 성공 기준과 action 한도로 평가하고, 시간 초과는 실패로 센다. 평균은 여섯 task에 같은 가중치를 둔다. [§4.1][setup] · [Appendix C][appc] · [공개 README][readme]

| 방법 | Lift Bottle | Pull-out Key | Lift Can | Put Bottle | Insert Hole | Insert Tube | 평균 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ACT† | 42 | 28 | 20 | 28 | 19 | 45 | 30.3 |
| π₀.₅† | 97 | 38 | 72 | 16 | 31 | 41 | 49.2 |
| UniVTAC-ACT† | 71 | 46 | 29 | 31 | 24 | 56 | 42.8 |
| Tactile-VLA† | 97 | 32 | 15 | 10 | 41 | 56 | 41.8 |
| FTP-π₀.₅† | 77 | 30 | 26 | 19 | 47 | 72 | 45.2 |
| FTP-1† | 97 | 48 | 65 | 47 | 64 | 79 | 66.7 |
| SmolVLA, 촉각 없음 | 75 | 16 | 3 | 12 | 20 | 37 | 27.2 |
| TRA-S | 86 | 45 | 1 | 16 | 50 | 42 | 40.0 |
| **SuTaR-S** | 98 | 66 | 38 | 18 | 94 | 100 | **69.0** |
| GR00T, 촉각 없음 | 82 | 23 | 23 | 29 | 38 | 89 | 47.3 |
| TRA-G | 92 | 32 | 38 | 35 | 72 | 92 | 60.2 |
| **SuTaR-G** | 100 | 55 | 43 | 36 | 98 | 100 | **72.0** |

단위는 success rate(%)다. †는 기존 논문에서 옮긴 값이다. ACT와 UniVTAC-ACT는 UniVTAC 논문에서, π₀.₅, Tactile-VLA, FTP-π₀.₅, FTP-1은 FTP-1 논문에서 가져왔다. [Table 1][table1]

Backbone마다 두 단계를 읽을 수 있다. Flow loss만으로 촉각을 더하면 평균이 GR00T에서 12.9점(47.3%에서 60.2%), SmolVLA에서 12.8점(27.2%에서 40.0%) 오른다. 여기에 검증된 target을 더하면 다시 11.8점과 29.0점이 오른다(필자의 계산). 두 단계는 Insert Hole에서 가장 뚜렷하다. TRA는 GR00T를 38%에서 72%로, SmolVLA를 20%에서 50%로 올리고, SuTaR는 98%와 94%에 이른다. Pull-out Key는 32%에서 55%로, 45%에서 66%로 오른다. [§4.2][sim]

시간 한도가 결과를 좌우하는 task에서는 둘째 단계가 작다. Lift Can과 Put Bottle in Shelf의 한도는 action 300개이고, 저자들은 이 task들의 실패 다수가 그 한도에서 끝난다고 보고한다. SuTaR-G는 TRA-G보다 Lift Can에서 5점, Put Bottle에서 1점 높고, SuTaR-S는 Put Bottle을 16%에서 18%로 올리는 데 그친다. SmolVLA의 Lift Can만 예외로 1%에서 38%로 오른다. 이 task에서 TRA-S는 1%로 촉각 없는 SmolVLA의 3%보다 낮다. [Action budget, §4.2][sim]

SuTaR의 두 평균은 기존 논문 수치 가운데 가장 높은 66.7%를 넘는다. 이 행은 [21종 센서의 촉각으로 pretraining한 tactile policy FTP-1](/paper/p/2606.13102/)의 것이다. 두 task에서는 순서가 반대여서, Lift Can은 π₀.₅의 72%가, Put Bottle은 FTP-1의 47%가 가장 높다. 이 행들은 다시 돌린 것이 아니므로 학습량과 실행 설정은 각 원 논문의 것이다. [Table 1][table1]

### 실물 로봇: task당 25 trial

Bottle Uprighting과 Peg Insertion은 head와 wrist에 RealSense camera를 단 6관절 UR arm으로 한다. Cable Connection은 7관절 Tianji arm 두 대로 하며, head에 RealSense를, 양쪽 wrist에 Orbbec Gemini 305를 단다. Arm마다 Xense visuo-tactile gripper 하나를 제어하고, 촉각을 쓰는 policy는 fingertip마다 enhanced difference image 한 장을 encode하므로 tactile token은 한 팔일 때 두 개, 두 팔일 때 네 개다. Bottle Uprighting에서 로봇은 병의 뚜껑을 잡아 들어 올리고 gripper를 조금씩 열어, 병이 돌아 선 뒤 완전히 놓아도 서 있게 해야 한다. Cable Connection에서는 두 팔이 Ethernet plug와 socket을 공중에서 결합한 뒤 연결된 채로 탁자에 내려놓는다. 세 policy는 task당 같은 demonstration 40개로 학습하고 같은 RGB view를 쓰며, 각각 task당 25 trial을 수행한다. 병의 위치는 무작위로 바꾸고, peg와 connector task는 고정된 초기 배치에서 시작한다. [§4.3][real] · [Appendix D][appd]

| 방법 | Bottle Uprighting | Peg Insertion | Cable Connection | 평균 | 접촉 오류로 표시된 실패 |
| --- | --- | --- | --- | ---: | --- |
| GR00T, 촉각 없음 | 32% (8/25) | 40% (10/25) | 8% (2/25) | 26.7% | 13 + 15 + 16 = 44 |
| TRA-G | 60% (15/25) | 64% (16/25) | 24% (6/25) | 49.3% | 4 + 7 + 9 = 20 |
| **SuTaR-G** | 68% (17/25) | 84% (21/25) | 36% (9/25) | **62.7%** | 2 + 3 + 4 = 9 |

괄호 안의 횟수는 보고된 백분율을 25 trial 기준으로 필자가 환산한 값이다. [Table 2][table2]

75 trial 가운데 SuTaR-G는 47회, TRA-G는 37회, GR00T는 20회 성공했고, SuTaR-G가 TRA-G보다 더 성공한 10회 중 절반은 16회에서 21회로 오른 Peg Insertion에서 나왔다(필자의 계산). 나머지 두 task의 차이는 저자들이 밝힌 대로 2회와 3회다. [§4.3][real]

마지막 열은 실패한 trial 가운데 저자들이 접촉과 관련된 action 오류를 확인한 횟수다. 병에서는 놓는 동작의 오류, peg에서는 전진과 보정이 맞물리지 않는 경우, cable에서는 효과 없는 결합 조정이 여기에 해당한다. 저자들이 직접 분류했고 trial당 한 번만 센다. 이 횟수는 44에서 20, 9로 줄어든다. 전체 실패에서 이를 빼면 이런 표시가 없는 실패가 11, 18, 19회 남고, Cable Connection에서는 SuTaR-G의 실패 16회 중 12회가 여기에 속한다(필자의 계산). 저자들은 이 task에 남은 어려움으로 두 팔의 파지와 정렬을 조율하는 일을 든다. [§4.3][real] · [Table 2][table2]

{% assign robots = page.figures[3] %}{% include paper-figure.html figure=robots lang="ko" %}

### Ablation: 탐색이 기여하는 몫

두 변형은 두 번째 forward, 20% 검증, residual-target loss를 그대로 두고 후보를 제안하는 방식만 바꾼다. **Random**은 Adam 탐색을 범위 안의 무작위 제안으로 바꾼다. **Residual-only**는 surrogate의 context에서 hidden state와 예측 velocity를 뺀다. Simulation 행은 SuTaR-S로 task당 100 trial, 실물 행은 SuTaR-G로 task당 25 trial이다. [§4.4][ablation]

| Success rate (%) | SuTaR | Random | Residual-only | TRA 대조군 |
| --- | ---: | ---: | ---: | ---: |
| Simulation 평균, SuTaR-S | **69.0** | 44.0 | 42.7 | 40.0 |
| Lift Bottle | 98 | 86 | 83 | 86 |
| Pull-out Key | 66 | 44 | 43 | 45 |
| Lift Can | 38 | 5 | 7 | 1 |
| Put Bottle | 18 | 15 | 12 | 16 |
| Insert Hole | 94 | 58 | 55 | 50 |
| Insert Tube | 100 | 56 | 56 | 42 |
| 실물 평균, SuTaR-G | **62.7** | 52.0 | 38.7 | 49.3 |
| Bottle Uprighting | 68 | 72 | 64 | 60 |
| Peg Insertion | 84 | 64 | 52 | 64 |
| Cable Connection | 36 | 20 | 0 | 24 |

TRA 열은 비교를 위해 Table 1과 Table 2에서 옮겼다. [Table 3][table3]

무작위 제안을 쓰면 simulation 평균은 44.0%로 TRA-S보다 4점 높고 SuTaR-S보다 25점 낮으며, 실물 평균은 52.0%, 곧 75 trial 중 39회 성공으로 TRA-G의 37회와 SuTaR-G의 47회 사이에 있다(필자의 계산). 검증을 통과했더라도 무작위 수정으로는 이득을 거의 되찾지 못한다는 뜻이다. Residual-only는 simulation에서 42.7%로 더 낫지 않고, 실물에서는 38.7%로 TRA-G보다 낮으며 cable은 25 trial 중 한 번도 연결하지 못했다. 저자들은 surrogate의 context에서 hidden state와 flow 예측 feature를 빼면 이점의 대부분이 사라진다고 결론짓는다. [Table 3][table3] · [§4.4][ablation]

표에 없는 것도 이 수치의 해석 범위를 정한다. Ablation은 실험 환경마다 backbone 하나로만 했고, 검증 단계를 빼거나 20% 기준, 반경 0.1, injection 위치를 바꾼 변형은 없다. 채택 비율, surrogate의 정확도, TRA와 SuTaR의 flow-matching loss 자체를 비교한 결과도 실려 있지 않다. 각 칸은 seed나 신뢰구간 없이 success rate 하나이고, 공개된 설정 파일은 training seed 하나를 고정한다. 접촉 오류의 분류는 저자들이 했으며, 평가자를 가리는 절차는 기술되어 있지 않다. [§4.4][ablation] · [공개 설정 파일][code-settings]

## 추가 분석

독자가 가져갈 수 있는 생각은 보조 target을 어디에 두는가다. 촉각을 위한 auxiliary loss는 흔히 policy에게 미래의 tactile 신호 같은 지각적인 대상을 예측하게 한다. SuTaR는 학습시키려는 모듈의 출력 공간에서 직접 탐색하고 현재의 policy가 그 결과를 채점하게 하므로, target은 policy 자신의 예측이 나아질 때만 채택된다. 비용은 학습에서 치른다. Iteration마다 policy forward 한 번, surrogate 위의 12-step 탐색, 별도의 optimizer가 추가된다. 논문은 학습 시간을 보고하지 않으며, 배포 비용은 TRA와 같다. [§2.2][related] · [§3.4][training]

**한계(저자).** 예측 오차가 낮아진다고 manipulation의 성공이 보장되지는 않으며, tactile 입력이 있어도 때를 놓친 보정과 효과 없는 정렬이 남는다. 저자들은 집계 결과와 대표 사례가 제안한 기전과 부합하지만 그 기전만을 분리해 보여 주지는 못한다고 적는다. 후속 과제로는 접촉 이력과 이후의 과제 진행을 residual supervision에 넣는 방안을 든다. [§5][conclusion] · [§4.3][real]

**한계(필자의 판단).** Target은 demonstration 표본 하나에서 noise와 flow time을 한 번 뽑은 조건으로 검증되며, 그렇게 맞춘 adapter가 다른 noise와 flow time에서도 통하는지는 success rate를 통해서만 드러난다. 평균이 가장 높다는 결론은 Table 1 안에서 성립한다. 같은 여섯 task에서 [π₀.₅가 미래 tactile 변화를 압축한 code를 예측하도록 학습한 TacInno](/paper/p/2611.26405/)는 자체 학습 및 실행 설정으로 87.5%를, 그 저자들이 자신들의 demonstration으로 다시 학습한 FTP-1로 74.2%를 보고했다. 실물에서 policy는 action 30개를 실행할 때마다 한 번 촉각을 읽는다. 논문은 이 실행 길이를 바꿔 보지 않았으므로, 남아 있는 보정 시점의 실패 가운데 얼마가 학습 신호 때문이고 얼마가 1초 간격의 tactile 관측 때문인지 알 수 없다.

**확인 제안.** 학습이 진행되는 동안 20% 검증을 통과하는 후보의 비율과, 예측한 이득과 측정한 이득의 차이를 기록하고, 같은 step에서 TRA와 SuTaR의 held-out flow-matching error를 비교한다. 탐색한 후보를 검증 없이 모두 채택하는 변형을 더한다. 실물 peg task에서는 TRA-G와 SuTaR-G를 더 짧은 실행 길이, 예를 들어 action 50개 중 10개로 여러 training seed에 걸쳐 다시 돌려, 너무 일찍 위치를 다시 잡는 실패를 다시 센다.

[overview]: https://arxiv.org/html/2612.40558v1#S3.SS1
[interface]: https://arxiv.org/html/2612.40558v1#S3.SS2
[surrogate]: https://arxiv.org/html/2612.40558v1#S3.SS3
[training]: https://arxiv.org/html/2612.40558v1#S3.SS4
[alg1]: https://arxiv.org/html/2612.40558v1#S3.SS4.fig1
[related]: https://arxiv.org/html/2612.40558v1#S2.SS2
[setup]: https://arxiv.org/html/2612.40558v1#S4.SS1
[sim]: https://arxiv.org/html/2612.40558v1#S4.SS2
[real]: https://arxiv.org/html/2612.40558v1#S4.SS3
[ablation]: https://arxiv.org/html/2612.40558v1#S4.SS4
[conclusion]: https://arxiv.org/html/2612.40558v1#S5
[fig2]: https://arxiv.org/html/2612.40558v1#S3.F2
[fig3]: https://arxiv.org/html/2612.40558v1#S3.F3
[fig4]: https://arxiv.org/html/2612.40558v1#S3.F4
[fig5]: https://arxiv.org/html/2612.40558v1#S4.F5
[table1]: https://arxiv.org/html/2612.40558v1#S4.T1
[table2]: https://arxiv.org/html/2612.40558v1#S4.T2
[table3]: https://arxiv.org/html/2612.40558v1#S4.T3
[table4]: https://arxiv.org/html/2612.40558v1#A3.T4
[appa2]: https://arxiv.org/html/2612.40558v1#A1.SS2
[appa3]: https://arxiv.org/html/2612.40558v1#A1.SS3
[appb]: https://arxiv.org/html/2612.40558v1#A2
[appc]: https://arxiv.org/html/2612.40558v1#A3
[appd]: https://arxiv.org/html/2612.40558v1#A4
[code-solve]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/method/common/solve.py#L6-L24
[code-step]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/method/smolvla/aux.py#L176-L235
[code-trial]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/method/smolvla/aux.py#L111-L127
[code-settings]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/method/common/settings.py#L3-L8
[code-t3]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/policies/smolvla/src/lerobot/policies/smolvla/t3_tactile.py#L93-L96
[readme]: https://github.com/FCCYIN/SuTaR/blob/168f1124c13c8473caa4692a8f10dc1ae5617cc5/README.md#model-weights

### 관련 논문

- [CAFT가 같은 UniVTAC 여섯 task에서 simulated fingertip force의 이력을 넣어 FTP-1을 66.67%에서 95.33%로 올린 과정](/paper/p/2612.36765/)
- [TacFRS가 VLA를 frozen으로 두고 실행 중에 촉각으로 명령을 30 Hz마다 고치는 방법](/paper/p/2612.30045/)
