---
layout: paper-brief
nav_exclude: true
section: paper
title: "DR-JEPA: Dead Reckoning with JEPA World Models for Long-Horizon Manipulation under Unreliable Vision"
description: "DR-JEPA updates a latent state estimate from executed actions while camera frames are missing. With one frame every 50 steps it kept 60.7% on LIBERO-10, and a GRU given the same inputs fell to 27.8%."
paper_id: arxiv:2612.35193
permalink: /paper/p/2612.35193/
comment_id: paper-2612.35193
date: '2026-12-25'
published_on: '2026-12-21'
language: en
comments: true
authors: ["Yonghao Wang", "Yunpeng Zhang", "Dalong Du", "Shuai Shen", "Yang Li"]
affiliations: ["Beihang University", "SynapX"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.35193v1
aliases: ["DR-JEPA", "Dead Reckoning JEPA", "latent dead reckoning", "belief state", "LIBERO-VPro", "LIBERO-Plus"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.35193v1
  - label: Code and checkpoints (anonymous repository)
    url: https://anonymous.4open.science/r/DR-JEPA
summary: "DR-JEPA advances a latent estimate of the scene with the actions the robot has executed and corrects it when a camera frame arrives. In simulated LIBERO, one model of about 30.5M parameters averaged 75.7% success with one frame every 50 steps, against 85.6% with a frame before every 5-step chunk."
summary_ko: "DR-JEPA는 카메라 영상이 오지 않는 동안 로봇이 실행한 action으로 장면의 latent 추정값을 앞으로 옮기고, 영상이 도착하면 그 값을 보정한다. LIBERO simulation에서 약 3,050만 parameter의 모델 하나는 5-step chunk마다 영상을 받을 때 평균 85.6%, 50 step마다 한 장만 받을 때 75.7%의 success rate를 냈다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, domain.machine-learning, topic.robot-learning, topic.robot-manipulation, topic.representation-learning, contribution.method, contribution.model, artifact.policy, artifact.training-recipe, family.world-model, system.hierarchical-policy, goal.robustness, goal.compute-efficiency]
featured_tags: [family.world-model, role.state-estimator, robust.sensor-failure, objective.inverse-dynamics, bench.libero]
conditions:
  - label: "DR-JEPA · one model of about 30.5M parameters for 40 LIBERO tasks · belief, subgoal every 25 steps, 5-step action chunks"
    source: "§§3.1–3.6, Fig. 3, Algorithm 1, §4.1 and Table 7, pp. 3–7, 13"
    tags: [methodrole.proposed-method, family.world-model, system.hierarchical-policy, agent.subgoal-planning, role.state-estimator, object.partial-observability, scenario.long-horizon, modality.language, action.gripper-command, execution.action-chunking, execution.closed-loop, backbone.cnn, backbone.mlp, traincoverage.multi-task-training, evalenv.simulation, bench.libero, metric.latency]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Stage 1 · ResNet-18 encoder, one-step predictor and inverse dynamics trained from scratch on about 117k non-expert interaction segments (4.8M frames)"
    source: "§3.5.1, Eqs. 5–8, §4.1, Appendix A.1–A.2 and Tables 7–8, pp. 5–7, 13"
    tags: [methodrole.proposed-method, learning.self-supervised-learning, objective.forward-dynamics, objective.inverse-dynamics, mechanism.regression, backbone.cnn, backbone.transformer, backbone.mlp, datasource.simulation-data, collectionmethod.scripted-collection, dataunit.trajectory, annotation.action-label, resourcerole.training-source, traincoverage.multi-task-training]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Stage 2 · flow-matching subgoal predictor trained on 45–50 action-free demonstration videos per task with frozen T5 instruction embeddings"
    source: "§3.2, §3.5.2, Eqs. 1 and 9, Appendix A.2–A.3 and Tables 7–8, pp. 4, 6, 13–14"
    tags: [methodrole.proposed-method, agent.subgoal-planning, role.planner, mechanism.flow-matching, inference.sampling, backbone.mlp, adapt.frozen-backbone, modality.language, annotation.language-instruction, datasource.robot-demonstrations, datasource.simulation-data, dataunit.video-clip, resourcerole.training-source]
  - label: "Stage 2 · multi-step predictor, robust branch and per-dimension gain trained on interaction streams with dropped, delayed and replaced frames"
    source: "§3.4, §3.5.2, Eqs. 3–4 and 10–11, Appendix A.3 and Tables 7–8, pp. 4–6, 13–14"
    tags: [methodrole.proposed-method, role.state-estimator, taskgen.state-estimation, objective.forward-dynamics, fusion.gating, backbone.mlp, backbone.cnn, adapt.frozen-backbone, alignment.asynchronous-streams, object.partial-observability, datasource.simulation-data, dataunit.trajectory, annotation.action-label]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO · four suites, 40 tasks · frame before every chunk, every 25 or 50 steps, random 20% or 10%, bursts · 3 seeds × 200 episodes per suite and schedule"
    source: "§§4.1–4.3, Table 1, Appendix B.1 and B.3, Table 9, pp. 6–8, 14–15"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, scenario.long-horizon, exposure.seen, robust.sensor-failure, probe.stress-test, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, statistics.paired-trials, statistics.significance-test, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Hold and Chunking · last-frame latent reuse and 25- or 40-step open-loop chunks on the same frame streams"
    source: "§4.3, Table 2, Appendix B.2 and D.1, Table 13, pp. 7–8, 15–16"
    tags: [methodrole.baseline, execution.open-loop, execution.action-chunking, probe.matched-baseline, evalenv.simulation, bench.libero, robust.sensor-failure, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, statistics.significance-test, metric.success-rate]
  - label: "GRU belief · GRU cell of width 1024 in place of the predictor and gain, same inputs, sequences and targets"
    source: "§4.3, Table 2, Appendix B.2 and D.2, Table 14, pp. 7–8, 15, 17"
    tags: [methodrole.baseline, role.state-estimator, backbone.rnn, probe.matched-baseline, ablation.data-matched, evalenv.simulation, bench.libero, robust.sensor-failure, robust.latency-shift, robust.sensor-noise, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate]
  - label: "Expert BC · same encoder, camera and T5 embedding, 25-step chunks from expert demonstrations, alone and with a multi-step predictor"
    source: "§4.3, Table 2 and Appendix B.2, pp. 7–8, 15"
    tags: [methodrole.baseline, learning.behavior-cloning, learning.imitation-learning, datasource.robot-demonstrations, annotation.action-label, backbone.cnn, modality.language, execution.action-chunking, execution.open-loop, evalenv.simulation, bench.libero, robust.sensor-failure, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate]
  - label: "LIBERO-10 closed loop · behavior cloning on the non-expert interaction data and on random-action segments only"
    source: "Appendix F.4 and Table 21, p. 19"
    tags: [methodrole.baseline, learning.behavior-cloning, probe.matched-baseline, ablation.data-matched, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "LIBERO-VPro camera staleness · delays of 1, 3 and 5 chunks, a frozen stream and a replayed stream · third-person camera only"
    source: "§4.3, Tables 1, 3 and 15, Appendix B.1 and D.3, pp. 7–8, 14, 17"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, robust.latency-shift, robust.sensor-failure, alignment.asynchronous-streams, probe.stress-test, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-VPro temporary corruption · black frames and held-out pixel noise in 20 settings"
    source: "§4.3, Tables 1, 3 and 15, Appendix B.1 and D.3, pp. 7–8, 14, 17"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, robust.sensor-noise, robust.sensor-failure, probe.input-perturbation, exposure.out-of-distribution, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "LIBERO-VPro reported baselines · OpenVLA-OFT, π₀, π₀.₅, Fast-WAM, LingBot-VA and LaWAM with a third-person and a wrist camera, only the former stale"
    source: "§4.3 and Table 3, pp. 7–8"
    tags: [methodrole.baseline, family.vla, family.wam, modelname.openvla, modelname.pi0, modelname.pi0-5, evalenv.simulation, bench.libero, robust.latency-shift, robust.sensor-noise, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input]
      - [modality.rgb, site.wrist, cameraview.wrist-camera, origin.simulated, use.policy-input]
  - label: "Action interventions · frames cut during steps 25–75 · predictor fed executed, zero, random earlier or pre-noise planned actions"
    source: "§4.4, Table 5 and Appendix E.3, pp. 8–9, 18"
    tags: [methodrole.ablation, probe.counterfactual-test, probe.input-perturbation, role.state-estimator, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate]
  - label: "Linear probes on the belief · one frame every 100 steps · end-effector and moved-object position error in cm"
    source: "§4.4, Table 4, Appendix E.1–E.2 and Tables 16–17, pp. 8, 17–18"
    tags: [taskgen.representation-probing, taskgen.state-estimation, evalenv.simulation, bench.libero, split.episode-split, statistics.multiple-seeds, metric.pose-error]
  - label: "Stage 1 ablations · no inverse dynamics, no joint prediction, no rank term, prediction weight, ViT-tiny and frozen DINOv3 encoders"
    source: "§4.5, Table 6, Fig. 4, Appendix F.2–F.3 and Tables 19–20, pp. 9–10, 18–19"
    tags: [methodrole.ablation, probe.controlled-ablation, objective.inverse-dynamics, objective.forward-dynamics, backbone.cnn, backbone.transformer, modelname.dinov3, adapt.frozen-backbone, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Belief ablations · chained one-step rollout, fixed gains of 0, 0.5 and 1, no robust branch, no whole-frame corruption in training"
    source: "§4.5, Table 6, Appendix D.3 and F.1, Tables 15 and 18, pp. 9, 17–18"
    tags: [methodrole.ablation, probe.controlled-ablation, fusion.gating, role.state-estimator, evalenv.simulation, bench.libero, robust.sensor-noise, robust.sensor-failure, robust.latency-shift, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "CEM in place of inverse dynamics · 300 samples, 10 iterations, 30 elites, replanning after each chunk · DR-JEPA and LeWM-style latent spaces"
    source: "§3.3, §4.5, Appendix B.2 and Table 10, pp. 4, 9, 15"
    tags: [methodrole.ablation, inference.test-time-search, control.mpc, execution.receding-horizon, role.planner, probe.matched-baseline, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "LIBERO-Plus · persistent changes of viewpoint, lighting, background, sensor noise, object layout or initial robot state · no LIBERO-Plus training data"
    source: "§4.1, §4.3, Tables 1, 6 and 15, pp. 6, 8–9, 17"
    tags: [methodrole.proposed-method, evalenv.simulation, bench.libero, exposure.out-of-distribution, robust.visual-shift, robust.sensor-noise, robust.object-perturbation, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.policy-input, stage.training-and-inference]
  - label: "Data ablations · 0 to 20 action-free videos for four tasks, and five tasks with all interaction data removed and 5 videos each"
    source: "§4.2, Appendix C and Tables 11–12, pp. 7, 16"
    tags: [methodrole.ablation, dataquality.data-scaling, exposure.few-shot, exposure.held-out, transfer.cross-task-transfer, object.articulated-object, task.pick-and-place, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "OGBench visual play data · cube-single, cube-double and scene with goal images · every chunk, every 5 chunks, random 20%, delay of 2 chunks"
    source: "§4.2, Appendix A.2 and G, Tables 22–23, pp. 7, 13, 19–20"
    tags: [methodrole.proposed-method, evalenv.simulation, collectionmethod.scripted-collection, datasource.simulation-data, robust.sensor-failure, robust.latency-shift, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, statistics.multiple-seeds, metric.success-rate]
  - label: "OGBench reported baselines · GCBC, GCIVL, GCIQL, QRL, CRL and HIQL on the same visual play data, 4 seeds"
    source: "Appendix G and Table 22, pp. 19–20"
    tags: [methodrole.baseline, learning.offline-rl, learning.behavior-cloning, evalenv.simulation, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Push-T · inverse dynamics trained on expert demonstrations · one frame every 25 steps against an INTACT reproduction and Hold"
    source: "§4.2, Appendix A.2 and G, Table 23, pp. 7, 13, 19–20"
    tags: [methodrole.proposed-method, evalenv.simulation, annotation.action-label, robust.sensor-failure, robust.latency-shift, protocol.closed-loop-rollout, statistics.multiple-seeds, metric.success-rate]
  - label: "Anonymous repository · training and evaluation scripts, three all-task checkpoints, pinned simulator versions"
    source: "Abstract, p. 1 · repository README, checked 2026-12-25"
    tags: [release.open-code, release.training-code, release.evaluation-code, release.open-weights, access.public-download, repro.hyperparameters, repro.seeds, repro.environment-spec, repro.evaluation-script, sim.mujoco, envframework.robosuite]
figures:
  - image: /paper/p/2612.35193/images/dr-jepa-fig2-overview.png
    alt:
      en: "Four simulated scenes with missing, delayed, corrupted and perturbed camera frames, next to three rows showing how DR-JEPA treats a missing, late or corrupted frame on the stove and moka pot task."
      ko: "카메라 영상이 누락·지연·손상·교란된 simulation 장면 네 개와, 스토브와 모카포트 과제에서 영상이 없을 때, 늦게 올 때, 손상됐을 때의 처리 과정을 세 줄로 그린 그림."
    caption:
      en: "Read the three rows of panel (b) from left to right. With no frame, the dashed predictions carry the belief forward. A late frame corrects a past belief, which is then rolled forward. A corrupted frame receives a gain near zero. All three rows end at the same first subgoal."
      ko: "(b)의 세 줄을 왼쪽에서 오른쪽으로 읽는다. 영상이 없으면 점선으로 그린 예측이 belief를 이어 간다. 늦게 온 영상은 과거의 belief를 보정하고, 그 결과를 현재까지 다시 굴린다. 손상된 영상에는 0에 가까운 gain이 주어진다. 세 줄 모두 같은 첫 subgoal에 도달한다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.35193v1#page=2
  - image: /paper/p/2612.35193/images/dr-jepa-fig3-deployment.png
    alt:
      en: "Deployment diagram: an arriving frame is encoded by the robust branch and fused with the predicted belief through a gain, and the belief feeds the subgoal predictor, inverse dynamics and forward predictor."
      ko: "배치 시의 흐름도. 도착한 영상을 robust branch가 인코딩하고 gain을 거쳐 예측한 belief와 결합하며, belief가 subgoal predictor, inverse dynamics, forward predictor로 들어간다."
    caption:
      en: "Follow the numbers 1 to 6. Blue lines carry what the camera frame says, and orange lines carry what the model predicted from the executed actions. The dashed bypass at the upper right applies when no frame arrives, and the belief is then the prediction itself."
      ko: "번호 1부터 6까지 따라간다. 파란 선은 카메라 영상에서 온 값이고 주황 선은 실행한 action에서 모델이 예측한 값이다. 오른쪽 위의 점선은 영상이 오지 않았을 때의 경로이고, 이때는 예측이 그대로 belief가 된다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.35193v1#page=3
  - image: /paper/p/2612.35193/images/dr-jepa-fig4-latent-rank.png
    alt:
      en: "Sorted variance of 192 latent directions for three training settings, and two 3D scatter plots of latent states without and with the rank term."
      ko: "세 학습 설정에서 latent 방향 192개의 분산을 크기순으로 그린 곡선과, rank 항이 없을 때와 있을 때의 latent 상태를 그린 3차원 산점도 두 개."
    caption:
      en: "In (a), the orange and gray curves drop below the dashed floor near direction 64, while the blue curve with the rank term stays above it until past direction 128. Panel (b) shows the same contrast on three principal components, a flat cloud without the term and a rounder one with it."
      ko: "(a)에서 주황색과 회색 곡선은 64번째 방향 근처에서 점선으로 표시한 바닥값 아래로 내려가고, rank 항을 넣은 파란 곡선은 128번째 방향을 지날 때까지 그 위에 있다. (b)는 같은 차이를 주성분 세 개로 보여 준다. Rank 항이 없으면 점들이 납작하게 퍼지고, 있으면 더 둥글게 퍼진다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.35193v1#page=9
---

## At a Glance

- **Problem.** JEPA world models such as LeWM learn how actions change a compact latent state, yet they use that predictor mostly to search for actions toward a goal image. Each decision still starts from a fresh camera frame, so the policy has nothing current to act on when frames go missing, arrive late or come back corrupted.
- **Contribution.** DR-JEPA keeps a 192-number estimate of the scene, called the belief, advances it with the actions the robot actually executed and corrects it when a frame arrives. One model of about 30.5M parameters, not counting a frozen T5 text encoder, proposes a subgoal every 25 steps and a 5-step action chunk from that belief for all 40 LIBERO tasks.
- **Novelty.** The forward predictor runs during execution as a state estimator, in the same latent space in which inverse dynamics picks actions. A learned gain with one weight per latent dimension compares each arriving frame with the prediction and decides how far to move toward it. On LIBERO, expert actions are never a training target.
- **Evidence.** On simulated LIBERO-10 with one frame every 50 steps, DR-JEPA succeeded in 60.7% of episodes. The same model reusing its last frame scored 0.0%, a GRU trained on the same inputs and targets 27.8%, and behavior cloning on expert actions 0.8%. With a frame before every chunk, DR-JEPA scored 75.7%.
- **Limitation.** All experiments are simulated, with one third-person camera and no proprioception. The belief is a single point without uncertainty, and the control loop has no rule for stopping. The 58.9% headline for stale cameras averages delay scores near 79% with frozen and replayed streams below 30%.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Take the instruction the paper draws in its figures, a task from the long-horizon LIBERO-10 suite: turn on the stove and put the moka pot on it. Suppose the camera delivers one frame at the start and then one frame every 50 control steps. The robot has to switch the stove on, grasp the pot and carry it onto the burner while seeing almost none of this. The paper reports success per suite and prints no trace of a single episode, so the walk-through below applies its Algorithm 1 to this schedule, with frames assumed at steps 0, 50 and 100. [§3.1](https://arxiv.org/pdf/2612.35193v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.35193v1#page=5)

### What does the robot hold on to between frames?

An action is seven numbers, executed in chunks of five control steps. A frame can arrive only at a chunk boundary, and it may be current, absent, several chunks old or corrupted. The robot can tell when a frame is absent. Nothing tells it whether a frame that did arrive is late or damaged. [§3.1](https://arxiv.org/pdf/2612.35193v1#page=4) · [Appendix B.1](https://arxiv.org/pdf/2612.35193v1#page=14)

An encoder E, a ResNet-18 trained from scratch, maps a clean frame to a latent state of 192 numbers. Clean current frames are exactly what the robot lacks, so it maintains its own estimate of that latent state, which the authors call the **belief**. The subgoal and the action are both computed from the belief, and pixels enter only through the correction step. The table lists what the other modules read and return. [Fig. 3](https://arxiv.org/pdf/2612.35193v1#page=3) · [Tables 7–8](https://arxiv.org/pdf/2612.35193v1#page=13)

| Module | Reads | Returns | Trained on |
| --- | --- | --- | --- |
| Robust branch R | The frame that arrived | An observation in the latent space of E | Augmented frames, pulled toward the latent that E gives for the clean frame |
| Subgoal predictor G | The belief and a frozen T5 embedding of the instruction | The latent change over the next 25 steps | 45 to 50 demonstration videos per task, without actions |
| Inverse dynamics I | The belief, the subgoal and the number of steps left | The next 5-step action chunk | Interaction data, with the executed actions as targets |
| Multi-step predictor P | The belief at the start of the prediction interval and all actions executed since | The latent change over up to six chunks, in one pass | Interaction data, with the encoder frozen |
| Gain κ | The predicted belief, the observation and the time since the last frame | 192 weights between 0 and 1 | Interaction streams with frames dropped, delayed or replaced |

### What happens from step 0 to step 50?

1. **Step 0, with a frame.** The belief starts as the encoding of the first frame by R. G draws eight samples of how the latent state should change over 25 steps and adds their mean to the belief. The result is the first subgoal, which Figure 2 pictures as the stove switched on. The authors average because single samples vary and a slightly misplaced subgoal can make a grasp miss. I receives the belief, the subgoal and a count of 25 remaining steps and returns the first chunk. [§§3.2–3.3](https://arxiv.org/pdf/2612.35193v1#page=4) · [Appendix A.3](https://arxiv.org/pdf/2612.35193v1#page=14)
2. **Steps 5 to 20, without a frame.** After each chunk, P takes the belief from step 0 together with all actions executed since then and predicts the present latent state in a single pass. That prediction becomes the belief, and I acts from it with the remaining count reduced to 20, 15, 10 and 5. [Eq. 3](https://arxiv.org/pdf/2612.35193v1#page=4)
3. **Step 25, still without a frame.** The subgoal period ends and G proposes the second subgoal from a belief that no camera frame has touched since step 0. Hold, the baseline that reuses the latent of the last frame, would ask G the same question from the step-0 scene, in which nothing has moved yet. [§3.6](https://arxiv.org/pdf/2612.35193v1#page=6) · [Appendix B.2](https://arxiv.org/pdf/2612.35193v1#page=15)
4. **Step 30.** One pass of P covers at most six chunks, and for longer gaps prediction restarts from the predicted belief. Under this schedule the restart falls here, so the beliefs for steps 35 to 50 are predicted from a state that was itself a prediction. [§3.4](https://arxiv.org/pdf/2612.35193v1#page=4)
5. **Step 50, a frame arrives.** R encodes it into an observation. κ reads the predicted belief, the observation and the time since the last frame and returns one weight per latent dimension. Each dimension of the belief moves from the prediction toward the observation by its weight, and G proposes the third subgoal from the corrected belief. [Eq. 4](https://arxiv.org/pdf/2612.35193v1#page=5)

Within each 50-step window the robot generates ten chunks. Only the first comes from a belief that a frame has just corrected, and the subgoal in the middle of the window is always proposed without a frame. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=7)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="en" %}

### What if the frame is late or damaged?

Suppose the frame that arrives at step 50 was taken a few chunks earlier. DR-JEPA compares its latent with the current prediction and with the beliefs held at the last six chunks. If a past belief is closer than 0.8 times the distance to the current prediction, the frame is fused with that past belief, and P replays the actions executed since then to bring the corrected state up to the present. Training uses delays of 0, 1 or 3 chunks, so the 5-chunk delay in the evaluation lies outside that set. [§3.4](https://arxiv.org/pdf/2612.35193v1#page=5) · [Appendix A.3](https://arxiv.org/pdf/2612.35193v1#page=14)

If the frame is black or filled with noise, its latent lands far from what the executed actions should have produced. The mean learned gain falls from 0.75 on clean frames to 0.12 on corrupted ones, so the belief stays near the prediction until a clean frame arrives. Nothing in Algorithm 1 stops the robot, however old the belief is. The impact statement says a physical deployment should stop the robot when its belief becomes too uncertain, and the evaluated method has no such test. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8) · [Algorithm 1](https://arxiv.org/pdf/2612.35193v1#page=5) · [Impact Statement](https://arxiv.org/pdf/2612.35193v1#page=10)

### Where do the training signals come from?

The latent space is built from what the authors call non-expert interaction data. Each 40-step segment starts from a state along a LIBERO training demonstration. The arm either replays the demonstration actions with Gaussian noise of 0.3 to 2 times the action standard deviation or takes uniformly random actions, and in a quarter of the segments the gripper command is flipped for a short window. The 40 tasks yield about 117k segments and 4.8M frames. The encoder is trained on them jointly with a one-step predictor and with inverse dynamics, which has to recover the executed chunk from one state and a state reached 5 to 40 steps later in the same segment. Any state the robot reached is a valid goal for the actions that led to it, which is why this loss needs no expert labels. [Appendix A.2](https://arxiv.org/pdf/2612.35193v1#page=13) · [§3.5.1](https://arxiv.org/pdf/2612.35193v1#page=5)

With the encoder frozen, G learns by flow matching how the latent changes between a demonstration frame and the frame 25 steps later, given the instruction. P, R and κ are trained on interaction streams with frames dropped, delayed or, in 30% of the sequences, replaced by frames from other episodes, solid colors, heavy blur or occluding blocks. Pixel noise is never used. The target is the latent that the encoder gives for the clean current frame, which the recorded segment contains even when the model is not shown it. [§3.5.2](https://arxiv.org/pdf/2612.35193v1#page=6) · [Appendix A.3](https://arxiv.org/pdf/2612.35193v1#page=14)

G, I, P and κ are all MLPs. The whole model takes 3.0 ms per control step on one NVIDIA RTX PRO 6000 GPU, plus 4.5 ms per subgoal. [Table 7](https://arxiv.org/pdf/2612.35193v1#page=13) · [§4.1](https://arxiv.org/pdf/2612.35193v1#page=7)

## Evidence

Every result is a simulated rollout. One model is trained on the 40 tasks of the four LIBERO suites and evaluated under each frame schedule. Unless noted, a number averages 3 training seeds × 200 episodes per suite and schedule, which is 20 initial states for each of 10 tasks. Drops, delays and corruptions depend only on the task and the episode, so two methods compared on one episode receive the same frame stream. The authors use a two-sided sign test over matched episodes and report no confidence intervals. [§4.1](https://arxiv.org/pdf/2612.35193v1#page=7) · [Appendix B.3](https://arxiv.org/pdf/2612.35193v1#page=15)

| Setting and sample | Comparison | Success rate |
| --- | --- | --- |
| LIBERO, four suites and 40 tasks, 3 seeds × 200 episodes per suite and schedule | DR-JEPA with a frame before every chunk, every 25 steps, every 50 steps, or at a random 10% of chunks | Four-suite average **85.6%, 80.8%, 75.7%, 74.8%**. LIBERO-10 alone 75.7%, 66.0%, 60.7%, 57.2%. [Table 1](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-10, one frame every 50 steps, same episodes and frame streams | Hold, Chunking, GRU belief, Expert BC, Expert BC with a multi-step predictor, DR-JEPA | 0.0%, 1.0%, 27.8%, 0.8%, 34.0%, **60.7%**. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-VPro stale camera, four-suite average over three delays, a frozen stream and a replayed stream | DR-JEPA with one third-person camera, all of it stale, against six baselines reported by the LIBERO-VPro paper with an added wrist camera that stays current | DR-JEPA **58.9%**, LingBot-VA 55.8%, OpenVLA-OFT 37.2%, π₀ 32.9%, Fast-WAM 21.7%, π₀.₅ 21.4%, LaWAM 10.0%. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-VPro temporary corruption, 20 settings with black frames or pixel noise | The same seven models | DR-JEPA **83.8%**, 0.6 points below its own score without corruption. LaWAM 86.0%, π₀.₅ 82.8%, Fast-WAM 81.3%, OpenVLA-OFT 76.4%, π₀ 70.9%, LingBot-VA 67.9%. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-Plus, six categories of persistent scene change, no LIBERO-Plus training data | DR-JEPA with and without the robust branch | 43.4% and 20.1%. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| OGBench cube-single, cube-double and scene, and Push-T, with goal images in place of language | DR-JEPA with one frame every 25 steps against Hold. On Push-T, inverse dynamics is trained on expert demonstrations | OGBench 51.3%, 23.7%, 37.0% against at most 11% for Hold. With every frame, HIQL is reported higher in all three, 89%, 39%, 49% against 85.7%, 31.7%, 38.7%. Push-T 94.2% against 15.8% for Hold and 90.7% for an INTACT reproduction by the authors. [Tables 22–23](https://arxiv.org/pdf/2612.35193v1#page=20) |

### What does each LIBERO-10 baseline hold fixed?

**Hold** is the trained DR-JEPA model itself. Its only change is that, without a new frame, it reuses the latent of the last frame instead of the belief. Its 0.0% against 60.7% therefore measures what moving the state forward with executed actions is worth on this suite. **Chunking** trains inverse dynamics without the prediction loss to output a whole 25-step chunk that runs open loop. It reaches 61.3% when a frame arrives every 25 steps, close to the 66.0% of DR-JEPA, and 1.0% when the interval doubles. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8) · [Appendix B.2](https://arxiv.org/pdf/2612.35193v1#page=15)

**GRU belief** is the closest control. A GRU cell of width 1024 replaces both P and κ, with about 5.4M parameters against their 3.4M. It receives the same inputs and is trained on the same sequences, drops, corruptions and targets. With a frame at every chunk the two are 0.7 points apart on LIBERO-10, and with one frame every 50 steps the gap is 32.9 points. Two results limit this reading. On LIBERO-Goal the GRU stays close, at 80.3% against 83.3% with one frame every 50 steps. When both models are trained only on random drops, the GRU is ahead on LIBERO-10 at fixed intervals, with 42.0% against 39.7% every 50 steps, while DR-JEPA leads in 26 of the 28 settings unseen in that training. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=7) · [Appendix B.2](https://arxiv.org/pdf/2612.35193v1#page=15) · [Table 14](https://arxiv.org/pdf/2612.35193v1#page=17)

**Expert BC** uses the same ResNet-18 encoder, camera and T5 embedding and learns 25-step chunks from expert demonstrations. With a frame every 25 steps, the one schedule in which its chunk length equals the frame interval, it beats DR-JEPA on LIBERO-10 with 82.0% against 66.0%. At every 50 steps it falls to 0.8%, and a multi-step predictor added in its frozen feature space brings it to 34.0%. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8)

### Does the belief follow the actions that were executed?

In one test, frames are cut for steps 25 to 75 and arrive at every chunk elsewhere. The robot executes its planned actions, but the predictor is fed something else. With the executed actions, success on LIBERO-10 is 75.7%. With zeros it is 22.2%, and with a chunk copied at random from earlier in the same episode it is 14.3%. When every chunk sent to the robot is shifted by a Gaussian offset with standard deviation 0.2 on the three translation dimensions of the normalized action, feeding the predictor the commands actually sent gives 57.3%, and feeding it the plan before the offset gives 39.8%. A linear probe agrees. With one frame every 100 steps, the end-effector position read out of the belief on LIBERO-10 is off by 5.3 cm right after a frame and 7.2 cm 15 to 19 chunks later, against 13.5 and 19.2 cm for the GRU belief. [Table 5](https://arxiv.org/pdf/2612.35193v1#page=9) · [Appendix E.3](https://arxiv.org/pdf/2612.35193v1#page=18) · [Table 4](https://arxiv.org/pdf/2612.35193v1#page=8)

### What is inside the stale-camera score?

The staleness score in the table averages five streams: delays of 1, 3 and 5 chunks, a stream frozen on one frame and a stream that replays earlier frames. The four-suite averages of DR-JEPA under the three delays are 79.1%, 79.8% and 78.0%. Appendix D.3 gives 29.7% for the frozen stream and 27.7% for the replayed one. The mean of the five is 58.9%, which matches the reported score (my calculation). The delay-matching rule thus handles frames up to five chunks old, while on frozen or replayed streams the model succeeds in fewer than three episodes in ten. The baseline numbers come from the LIBERO-VPro paper, and those models had a wrist camera that stayed current. They were not rerun on matched episodes. The same kinds of fault occur in tactile image streams. [RoboTouch applies missing, delayed and frozen frames to tactile images and gives the policy no flag for a missing frame](/paper/p/2612.24575/), whereas DR-JEPA assumes the robot knows when a frame is absent. [Table 1](https://arxiv.org/pdf/2612.35193v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) · [Appendix D.3](https://arxiv.org/pdf/2612.35193v1#page=17)

Learning the gain pays off only when frames are corrupted. With the gain fixed at 0.5, success on LIBERO-10 under a subset of the corruption settings is 36.8%, against 75.1% with the learned gain. Without corruption, a fixed gain of 1, which adopts every frame as it is, scores 78.7% against 74.0% with a frame at every chunk. [Table 18](https://arxiv.org/pdf/2612.35193v1#page=18)

### Where does the claim about expert actions stop?

Behavior cloning trained on the same LIBERO-10 interaction data reaches 28.5%, against 78.0% for DR-JEPA trained on LIBERO-10 alone and 72.0% for Expert BC, so imitating those noisy actions does not explain the result. The data are still built around demonstrations. Segments start from demonstration states, and the subgoal predictor needs demonstration videos. On four tasks, success is 0.0% with no videos, 77.5% with 5 per task and 80.8% with all of them. When all interaction data of a task are removed and 5 videos are kept, placing the pudding in the basket still succeeds in 100.0% of episodes. Opening the middle drawer, a skill no other task in its scene requires, succeeds in 0.0%, against 98.0% with its data. [Table 21](https://arxiv.org/pdf/2612.35193v1#page=19) · [Tables 11–12](https://arxiv.org/pdf/2612.35193v1#page=16)

### Why must inverse dynamics shape the encoder?

If the encoder is trained with prediction and SIGReg only, as in LeWM, and inverse dynamics is fitted afterwards, closed-loop success of single-suite models falls from 83.0% to 20.7% on Spatial and from 79.7% to 17.7% on LIBERO-10. A large prediction weight in turn flattens the latent space. Figure 4 counts the principal components needed to explain 99% of the variance on Spatial, which is 76 without the prediction loss and 57 at the weight of 0.1 that the model uses. A rank term that raises only the latent directions whose normalized variance is below a floor of 0.1 brings the count to 161, and removing that term lowers closed-loop success on Spatial from 83.0% to 70.8%. [Table 6 and Fig. 4](https://arxiv.org/pdf/2612.35193v1#page=9) · [§4.5](https://arxiv.org/pdf/2612.35193v1#page=10)

{% assign rank_figure = page.figures[2] %}
{% include paper-figure.html figure=rank_figure lang="en" %}

The same latent space can also serve a planner. Replacing inverse dynamics with CEM, which draws 300 samples for 10 iterations per decision and plans again after each chunk, gives 19.7% closed-loop success on the full tasks averaged over the four suites, against 85.6% with inverse dynamics. A decision takes about 400 ms with CEM and 12 ms with inverse dynamics. For a planner-centered use of the same model family, compare [how MV-JEPA optimizes 800 candidate action sequences and observes the block again after ten environment steps](/paper/p/2612.39254/). [Appendix B.2 and Table 10](https://arxiv.org/pdf/2612.35193v1#page=15)

## Further Analysis

Two choices in this design can be reused apart from the rest of the model. The first is to feed the state estimator the commands that were actually sent, which was worth 17.5 points on LIBERO-10 in the noise test, the difference between 57.3% and 39.8% (my calculation). The second is to let the gain depend on the disagreement between prediction and observation. The gain never saw pixel noise in training, and the model still scored 83.7% on noise frames against 83.9% on black frames. [Table 5](https://arxiv.org/pdf/2612.35193v1#page=9) · [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8)

**Limitation (authors).** The experiments use a single third-person camera without proprioception, subgoals come at a fixed interval of 25 steps, and everything is simulated. The belief is a point estimate, and the authors note that modeling its uncertainty would let the robot decide when it needs a fresh frame. A related decision appears in [how WM-Horizon uses attention inside a world action model to choose the number of actions to run before it observes again](/paper/p/2612.24268/). [§5](https://arxiv.org/pdf/2612.35193v1#page=10)

**Limitation (my reading).** The stale-camera ranking does not isolate the method, because the baselines kept a current wrist view and were not rerun on matched episodes. Learning without expert actions means that expert actions are never a loss target. The interaction data still start from demonstration states, and the drawer task shows that a skill missing from those data did not transfer. Between frames the belief is a function of the last corrected state and the commands alone. An outcome that those two do not determine, such as the pot slipping from the gripper, can enter the belief only with the next frame. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.35193v1#page=16)

**Proposed check.** Report the five staleness streams separately, rerun at least one baseline with a single stale camera on the matched episodes, and log for every arriving frame the mean gain and the chunk it was matched to. On frozen and replayed streams the log would show whether the model accepts an old frame as current or rejects every frame and drifts on prediction alone.

**Reproduction notes.** The anonymous repository holds training and evaluation scripts and three checkpoints of the all-task model, for seeds 42, 4096 and 3072 (checked on December 25, 2026). Its README lists a default goal offset of 5 to 50 steps for inverse dynamics, where Table 7 of the paper gives 5 to 40. The training data are not hosted, and the recipe that regenerates them produces about 0.6 TB of files. The README also states that real-robot experiments are underway, and the paper reports none. [Repository](https://anonymous.4open.science/r/DR-JEPA) · [Table 7](https://arxiv.org/pdf/2612.35193v1#page=13)

### Related Papers

- [How Belief in Hand tracks 20 pose hypotheses from joint feedback and weights a motion prediction against a touch estimate by their precision](/paper/p/2612.39744/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** LeWM 같은 JEPA world model은 action이 latent 상태를 어떻게 바꾸는지 예측하도록 학습하지만, 그 predictor를 주로 goal image까지 가는 action을 탐색하는 데 쓴다. 매 결정은 여전히 방금 찍은 카메라 영상에서 출발하므로, 영상이 빠지거나 늦게 오거나 손상되면 policy가 기댈 현재 상태가 없다.
- **기여.** DR-JEPA는 장면에 대한 192차원 추정값인 belief를 유지한다. 로봇이 실제로 실행한 action으로 belief를 앞으로 옮기고, 영상이 도착하면 보정한다. Frozen T5 text encoder를 빼고 약 3,050만 parameter인 모델 하나가 이 belief에서 25 step마다 subgoal을, 5 step마다 action chunk를 만들어 LIBERO 40개 과제를 모두 수행한다.
- **Novelty.** Forward predictor가 실행 중에 상태 추정기로 동작하며, inverse dynamics가 action을 고르는 것과 같은 latent space를 쓴다. Latent 차원마다 가중치를 하나씩 내는 학습된 gain이 도착한 영상을 예측과 비교해 얼마나 따라갈지 정한다. LIBERO에서는 expert action을 학습 정답으로 쓰지 않는다.
- **검증.** LIBERO-10 simulation에서 50 step마다 영상을 한 장만 받았을 때 DR-JEPA의 success rate는 60.7%였다. 같은 모델이 마지막 영상을 계속 쓰면 0.0%, 같은 입력과 정답으로 학습한 GRU는 27.8%, expert action을 모방한 behavior cloning은 0.8%였다. 매 chunk 전에 영상을 받으면 DR-JEPA는 75.7%다.
- **한계.** 모든 실험은 simulation이고, third-person 카메라 한 대만 쓰며 proprioception은 없다. Belief는 불확실성이 없는 점 추정이고 제어 loop에는 멈추는 규칙이 없다. 오래된 영상 조건의 대표 수치 58.9%는 79% 안팎인 지연 조건과 30%에 못 미치는 정지·재생 조건을 평균한 값이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

논문이 그림에서 예로 드는 지시문은 long-horizon suite인 LIBERO-10의 과제 하나로, 스토브를 켜고 모카포트를 그 위에 올리라는 것이다. 카메라가 시작할 때 영상을 한 장 보내고, 그 뒤로는 제어 step 50번마다 한 장만 보낸다고 하자. 로봇은 스토브를 켜고 포트를 잡아 화구 위로 옮기는 동안 거의 아무것도 보지 못한다. 논문은 success rate를 suite 단위로 보고하고 한 episode의 진행 기록은 싣지 않았다. 그래서 아래 설명은 Algorithm 1을 이 영상 일정에 적용한 것이며, 영상이 0, 50, 100 step에 도착한다고 가정했다. [§3.1](https://arxiv.org/pdf/2612.35193v1#page=4) · [Algorithm 1](https://arxiv.org/pdf/2612.35193v1#page=5)

### 영상이 없는 동안 로봇은 무엇을 붙들고 있는가

Action 하나는 수 7개이고, 제어 step 5개를 묶은 chunk 단위로 실행한다. 영상은 chunk 경계에서만 도착할 수 있다. 도착한 영상은 현재 장면일 수도, 몇 chunk 전의 장면일 수도, 손상된 것일 수도 있고, 영상이 아예 오지 않을 수도 있다. 로봇은 영상이 오지 않았다는 사실은 안다. 도착한 영상이 늦은 것인지 손상된 것인지는 아무도 알려 주지 않는다. [§3.1](https://arxiv.org/pdf/2612.35193v1#page=4) · [부록 B.1](https://arxiv.org/pdf/2612.35193v1#page=14)

Encoder E는 처음부터 학습한 ResNet-18이고, 깨끗한 영상 한 장을 192차원 latent 상태로 바꾼다. 로봇에게 없는 것이 바로 깨끗한 현재 영상이므로, 로봇은 이 latent 상태에 대한 자체 추정값을 유지한다. 저자들은 이 추정값을 **belief**라고 부른다. Subgoal과 action은 모두 belief에서 계산하고, pixel은 보정 단계를 통해서만 들어온다. 나머지 module이 무엇을 받고 무엇을 내는지는 표와 같다. [Fig. 3](https://arxiv.org/pdf/2612.35193v1#page=3) · [Table 7–8](https://arxiv.org/pdf/2612.35193v1#page=13)

| Module | 입력 | 출력 | 학습 데이터 |
| --- | --- | --- | --- |
| Robust branch R | 도착한 영상 | E와 같은 latent space의 관측값 | 증강한 영상. 깨끗한 영상에 대해 E가 내는 latent를 따라가게 한다 |
| Subgoal predictor G | Belief와 frozen T5로 만든 지시문 embedding | 다음 25 step 동안의 latent 변화 | 과제당 시연 영상 45–50개, action은 쓰지 않는다 |
| Inverse dynamics I | Belief, subgoal, 남은 step 수 | 다음 5-step action chunk | Interaction data, 정답은 실제로 실행한 action |
| Multi-step predictor P | 예측 구간이 시작될 때의 belief와 그 뒤 실행한 모든 action | 최대 6 chunk에 걸친 latent 변화를 한 번에 낸다 | Encoder를 고정한 interaction data |
| Gain κ | 예측한 belief, 관측값, 마지막 영상 이후 지난 시간 | 0과 1 사이의 가중치 192개 | 영상을 빼거나 늦추거나 바꿔 넣은 interaction 영상열 |

### 0 step부터 50 step까지 무슨 일이 일어나는가

1. **0 step, 영상이 있다.** Belief는 첫 영상을 R로 인코딩한 값에서 출발한다. G는 25 step 동안 latent 상태가 어떻게 바뀌어야 하는지를 여덟 번 표본으로 뽑고, 그 평균을 belief에 더한다. 이 값이 첫 subgoal이고 Fig. 2는 이를 스토브가 켜진 장면으로 그렸다. 표본 하나하나가 서로 다르고 subgoal이 조금만 어긋나도 파지가 빗나갈 수 있어서 평균을 쓴다고 저자들은 설명한다. I는 belief, subgoal, 남은 step 수 25를 받아 첫 chunk를 낸다. [§§3.2–3.3](https://arxiv.org/pdf/2612.35193v1#page=4) · [부록 A.3](https://arxiv.org/pdf/2612.35193v1#page=14)
2. **5–20 step, 영상이 없다.** Chunk를 하나 실행할 때마다 P는 0 step의 belief와 그 뒤 실행한 모든 action을 받아 현재 latent 상태를 한 번에 예측한다. 이 예측이 그대로 belief가 되고, I는 남은 step 수를 20, 15, 10, 5로 줄여 가며 이 belief에서 action을 낸다. [식 3](https://arxiv.org/pdf/2612.35193v1#page=4)
3. **25 step, 여전히 영상이 없다.** Subgoal 주기가 끝나고, G는 0 step 이후 카메라 영상이 한 번도 반영되지 않은 belief에서 두 번째 subgoal을 제안한다. 마지막 영상의 latent를 계속 쓰는 baseline인 Hold라면 아직 아무것도 움직이지 않은 0 step의 장면을 놓고 G에게 같은 질문을 하게 된다. [§3.6](https://arxiv.org/pdf/2612.35193v1#page=6) · [부록 B.2](https://arxiv.org/pdf/2612.35193v1#page=15)
4. **30 step.** P가 한 번에 예측할 수 있는 길이는 최대 6 chunk이고, 공백이 더 길면 예측한 belief에서 다시 출발한다. 이 영상 일정에서는 그 지점이 30 step이므로, 35–50 step의 belief는 예측으로 얻은 상태에서 다시 예측한 값이다. [§3.4](https://arxiv.org/pdf/2612.35193v1#page=4)
5. **50 step, 영상이 도착한다.** R이 영상을 관측값으로 인코딩한다. κ는 예측한 belief, 관측값, 마지막 영상 이후 지난 시간을 받아 latent 차원마다 가중치를 하나씩 낸다. Belief의 각 차원은 그 가중치만큼 예측에서 관측 쪽으로 이동하고, G는 이렇게 보정한 belief에서 세 번째 subgoal을 제안한다. [식 4](https://arxiv.org/pdf/2612.35193v1#page=5)

50 step짜리 구간 하나에서 로봇은 chunk 10개를 만든다. 영상으로 막 보정한 belief에서 나온 것은 첫 chunk뿐이고, 구간 한가운데의 subgoal은 언제나 영상 없이 제안된다. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=7)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="ko" %}

### 영상이 늦게 오거나 손상되면 어떻게 되는가

50 step에 도착한 영상이 실제로는 몇 chunk 전에 찍힌 것이라고 하자. DR-JEPA는 그 latent를 현재 예측뿐 아니라 최근 6개 chunk에서 유지했던 belief와도 비교한다. 과거 belief 중 하나까지의 거리가 현재 예측까지 거리의 0.8배보다 가까우면 영상을 그 시점의 belief와 결합하고, P가 그 뒤 실행한 action을 다시 적용해 보정된 상태를 현재까지 끌고 온다. 학습에는 0, 1, 3 chunk 지연을 쓰므로 평가에 나오는 5 chunk 지연은 이 범위 밖이다. [§3.4](https://arxiv.org/pdf/2612.35193v1#page=5) · [부록 A.3](https://arxiv.org/pdf/2612.35193v1#page=14)

영상이 검게 나오거나 noise로 덮이면 그 latent는 실행한 action이 만들어 냈어야 할 상태와 멀리 떨어진다. 학습된 gain의 평균은 깨끗한 영상에서 0.75, 손상된 영상에서 0.12로 내려가므로, 깨끗한 영상이 올 때까지 belief는 예측 가까이에 머문다. Algorithm 1에는 belief가 아무리 오래돼도 로봇을 멈추는 단계가 없다. Impact Statement는 실물에 배치할 때 belief가 지나치게 불확실해지면 로봇을 멈춰야 한다고 적었고, 평가한 방법에는 그런 검사가 없다. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8) · [Algorithm 1](https://arxiv.org/pdf/2612.35193v1#page=5) · [Impact Statement](https://arxiv.org/pdf/2612.35193v1#page=10)

### 학습 신호는 어디서 오는가

Latent space는 저자들이 non-expert interaction data라고 부르는 자료로 만든다. 40 step짜리 segment 하나하나는 LIBERO 학습용 시연이 지나간 상태에서 출발한다. 팔은 시연 action에 action 표준편차의 0.3–2배 크기인 Gaussian noise를 더해 재생하거나 균등 분포에서 뽑은 무작위 action을 실행하고, segment의 4분의 1에서는 gripper 명령을 잠시 뒤집는다. 40개 과제에서 segment 약 11만 7천 개, frame 480만 장이 나왔다. Encoder는 이 자료에서 one-step predictor, inverse dynamics와 함께 학습한다. Inverse dynamics는 한 상태와 같은 segment에서 5–40 step 뒤에 도달한 상태를 받아 실행한 chunk를 맞혀야 한다. 로봇이 도달한 상태는 모두 거기까지 이끈 action의 유효한 목표이므로 이 loss에는 expert label이 필요 없다. [부록 A.2](https://arxiv.org/pdf/2612.35193v1#page=13) · [§3.5.1](https://arxiv.org/pdf/2612.35193v1#page=5)

Encoder를 고정한 뒤, G는 시연 영상의 한 frame과 25 step 뒤 frame 사이에서 latent가 어떻게 바뀌는지를 지시문을 조건으로 flow matching으로 학습한다. P, R, κ는 영상을 빼거나 늦춘 interaction 영상열로 학습하고, 영상열의 30%에서는 일부 frame을 다른 episode의 영상, 단색 화면, 강한 blur, 가림 블록으로 바꾼다. Pixel noise는 쓰지 않는다. 정답은 깨끗한 현재 영상에 대해 encoder가 내는 latent다. 모델에 그 영상을 보여 주지 않을 때도 기록된 segment에는 그 영상이 들어 있다. [§3.5.2](https://arxiv.org/pdf/2612.35193v1#page=6) · [부록 A.3](https://arxiv.org/pdf/2612.35193v1#page=14)

G, I, P, κ는 모두 MLP다. 모델 전체는 NVIDIA RTX PRO 6000 GPU 한 장에서 제어 step당 3.0 ms가 걸리고, subgoal 하나에 4.5 ms가 더 든다. [Table 7](https://arxiv.org/pdf/2612.35193v1#page=13) · [§4.1](https://arxiv.org/pdf/2612.35193v1#page=7)

## 검증 결과

모든 결과는 simulation rollout이다. LIBERO 네 suite의 40개 과제로 모델 하나를 학습하고 모든 영상 일정에서 평가한다. 따로 밝히지 않으면 각 수치는 학습 seed 3개 × suite와 일정마다 200 episode의 평균이고, 200 episode는 과제 10개 각각의 초기 상태 20개다. 누락, 지연, 손상은 과제와 episode로만 정해지므로, 한 episode에서 비교하는 두 방법은 같은 영상열을 받는다. 저자들은 짝지은 episode에 양측 부호 검정을 적용했고 신뢰구간은 보고하지 않았다. [§4.1](https://arxiv.org/pdf/2612.35193v1#page=7) · [부록 B.3](https://arxiv.org/pdf/2612.35193v1#page=15)

| 환경과 평가 규모 | 비교 조건 | Success rate |
| --- | --- | --- |
| LIBERO 네 suite 40개 과제, seed 3개 × suite와 일정마다 200 episode | DR-JEPA가 매 chunk 전, 25 step마다, 50 step마다, chunk의 무작위 10%에서 영상을 받을 때 | 네 suite 평균 **85.6%, 80.8%, 75.7%, 74.8%**. LIBERO-10만 보면 75.7%, 66.0%, 60.7%, 57.2%. [Table 1](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-10, 50 step마다 영상 한 장, 같은 episode와 같은 영상열 | Hold, Chunking, GRU belief, Expert BC, multi-step predictor를 붙인 Expert BC, DR-JEPA | 0.0%, 1.0%, 27.8%, 0.8%, 34.0%, **60.7%**. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-VPro의 오래된 카메라 영상, 세 가지 지연과 정지 영상열, 재생 영상열에 대한 네 suite 평균 | Third-person 카메라 한 대만 쓰고 그 영상이 모두 오래된 DR-JEPA와, LIBERO-VPro 논문이 보고한 baseline 여섯. Baseline은 현재 영상을 주는 wrist 카메라를 추가로 쓴다 | DR-JEPA **58.9%**, LingBot-VA 55.8%, OpenVLA-OFT 37.2%, π₀ 32.9%, Fast-WAM 21.7%, π₀.₅ 21.4%, LaWAM 10.0%. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-VPro의 일시적 손상, 검은 화면 또는 pixel noise를 쓰는 20개 설정 | 같은 일곱 모델 | DR-JEPA **83.8%**로 손상이 없을 때의 자기 점수보다 0.6%p 낮다. LaWAM 86.0%, π₀.₅ 82.8%, Fast-WAM 81.3%, OpenVLA-OFT 76.4%, π₀ 70.9%, LingBot-VA 67.9%. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| LIBERO-Plus, 장면이 episode 내내 바뀌어 있는 여섯 범주, LIBERO-Plus 학습 데이터 없음 | Robust branch가 있는 DR-JEPA와 없는 DR-JEPA | 43.4%와 20.1%. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8) |
| OGBench cube-single, cube-double, scene과 Push-T, 언어 대신 goal image 사용 | 25 step마다 영상 한 장을 받는 DR-JEPA와 Hold. Push-T에서는 inverse dynamics를 expert 시연으로 학습한다 | OGBench 51.3%, 23.7%, 37.0%이고 Hold는 최대 11%다. 매 영상을 받는 조건에서는 HIQL의 보고값이 세 환경 모두 더 높아서 89%, 39%, 49% 대 85.7%, 31.7%, 38.7%다. Push-T 94.2%이고 Hold 15.8%, 저자들이 재현한 INTACT 90.7%다. [Table 22–23](https://arxiv.org/pdf/2612.35193v1#page=20) |

### LIBERO-10의 각 baseline은 무엇을 고정했는가

**Hold**는 학습된 DR-JEPA 그 자체다. 새 영상이 없을 때 belief 대신 마지막 영상의 latent를 다시 쓴다는 점만 다르다. 따라서 0.0%와 60.7%의 차이는 이 suite에서 실행한 action으로 상태를 앞으로 옮기는 일의 값어치를 잰 것이다. **Chunking**은 prediction loss 없이 inverse dynamics를 학습해 25 step짜리 chunk 전체를 내고 open loop로 실행한다. 영상이 25 step마다 올 때는 61.3%로 DR-JEPA의 66.0%에 가깝고, 간격이 두 배가 되면 1.0%다. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8) · [부록 B.2](https://arxiv.org/pdf/2612.35193v1#page=15)

**GRU belief**가 가장 가까운 대조군이다. 폭 1024의 GRU cell이 P와 κ를 모두 대신하며, parameter는 약 540만 개로 P와 κ의 340만 개보다 많다. 같은 입력을 받고 같은 영상열과 누락, 손상, 정답으로 학습한다. 매 chunk 영상을 받을 때 두 방법의 차이는 LIBERO-10에서 0.7%p이고, 50 step마다 한 장만 받으면 32.9%p로 벌어진다. 이 해석을 제한하는 결과가 둘 있다. LIBERO-Goal에서는 GRU가 가깝게 따라와서 50 step 간격에서 80.3% 대 83.3%다. 두 모델을 무작위 누락만으로 학습하면 LIBERO-10의 고정 간격에서는 GRU가 앞서서 50 step 간격에서 42.0% 대 39.7%다. 그 학습에서 보지 않은 28개 설정 가운데 26개에서는 DR-JEPA가 높았다. [§4.3](https://arxiv.org/pdf/2612.35193v1#page=7) · [부록 B.2](https://arxiv.org/pdf/2612.35193v1#page=15) · [Table 14](https://arxiv.org/pdf/2612.35193v1#page=17)

**Expert BC**는 같은 ResNet-18 encoder, 카메라, T5 embedding을 쓰고 expert 시연에서 25 step짜리 chunk를 배운다. 영상이 25 step마다 오는 일정은 chunk 길이와 영상 간격이 같은 유일한 경우인데, 여기서는 LIBERO-10에서 82.0%로 DR-JEPA의 66.0%보다 높다. 50 step 간격에서는 0.8%로 떨어지고, 고정한 feature space에 multi-step predictor를 붙이면 34.0%가 된다. [Table 2](https://arxiv.org/pdf/2612.35193v1#page=8)

### Belief는 실제로 실행한 action을 따라가는가

한 실험에서는 25–75 step 동안 영상을 끊고 나머지 구간에서는 매 chunk 영상을 준다. 로봇은 계획한 action을 그대로 실행하지만 predictor에는 다른 값을 넣는다. 실행한 action을 넣으면 LIBERO-10의 success rate는 75.7%다. 0을 넣으면 22.2%, 같은 episode의 앞선 chunk 하나를 무작위로 골라 넣으면 14.3%다. 로봇에 보내는 chunk마다 정규화된 action의 이동 3차원에 표준편차 0.2의 Gaussian offset을 더했을 때, predictor에 실제로 보낸 명령을 주면 57.3%, offset을 더하기 전의 계획을 주면 39.8%다. Linear probe의 결과도 같은 방향이다. 100 step마다 영상 한 장을 받는 조건에서 LIBERO-10의 belief로 읽어 낸 end-effector 위치는 영상 직후 5.3 cm, 15–19 chunk 뒤 7.2 cm 어긋나고, GRU belief에서는 13.5 cm와 19.2 cm다. [Table 5](https://arxiv.org/pdf/2612.35193v1#page=9) · [부록 E.3](https://arxiv.org/pdf/2612.35193v1#page=18) · [Table 4](https://arxiv.org/pdf/2612.35193v1#page=8)

### 오래된 영상 점수 안에는 무엇이 들어 있는가

표의 staleness 점수는 다섯 가지 영상열의 평균이다. 1, 3, 5 chunk 지연, 한 영상에서 멈춘 영상열, 앞선 영상을 다시 보여 주는 영상열이다. DR-JEPA의 네 suite 평균은 세 지연 조건에서 79.1%, 79.8%, 78.0%다. 부록 D.3에 따르면 정지 영상열에서는 29.7%, 재생 영상열에서는 27.7%다. 다섯 값의 평균은 58.9%로 보고된 점수와 같다(필자의 계산). 영상이 5 chunk까지 늦는 경우는 지연을 맞춰 보는 규칙으로 처리되지만, 정지·재생 영상열에서는 열 번 중 세 번도 성공하지 못한다. Baseline 수치는 LIBERO-VPro 논문에서 가져온 것이고, 그 모델들은 현재 영상을 주는 wrist 카메라를 함께 썼다. 같은 episode에서 다시 돌린 비교가 아니다. 촉각 영상에도 같은 종류의 고장이 생긴다. [RoboTouch는 tactile 영상에 누락, 지연, 정지를 적용하면서 영상이 빠졌다는 표시를 policy에 주지 않는다](/paper/p/2612.24575/). DR-JEPA는 반대로 로봇이 영상의 누락을 안다고 가정한다. [Table 1](https://arxiv.org/pdf/2612.35193v1#page=8) · [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) · [부록 D.3](https://arxiv.org/pdf/2612.35193v1#page=17)

Gain을 학습한 효과는 영상이 손상될 때만 나타난다. Gain을 0.5로 고정하면 손상 설정 일부에서 LIBERO-10의 success rate가 36.8%이고, 학습된 gain으로는 75.1%다. 손상이 없을 때는 모든 영상을 그대로 받아들이는 고정 gain 1이 매 chunk 영상 조건에서 78.7%로 학습된 gain의 74.0%보다 높다. [Table 18](https://arxiv.org/pdf/2612.35193v1#page=18)

### Expert action 없이 배웠다는 말은 어디까지인가

같은 LIBERO-10 interaction data로 behavior cloning을 학습하면 28.5%이고, LIBERO-10만으로 학습한 DR-JEPA는 78.0%, Expert BC는 72.0%다. 따라서 noise 섞인 action을 모방한 것으로는 이 결과를 설명할 수 없다. 그래도 데이터는 시연을 중심으로 만들어졌다. Segment는 시연이 지나간 상태에서 출발하고, subgoal predictor에는 시연 영상이 필요하다. 네 과제에서 영상이 하나도 없으면 0.0%, 과제당 5개면 77.5%, 전부 쓰면 80.8%다. 한 과제의 interaction data를 모두 빼고 영상 5개만 남겼을 때, 푸딩을 바구니에 넣는 과제는 여전히 100.0% 성공했다. 가운데 서랍을 여는 과제는 같은 장면의 다른 과제에 없는 기술이 필요한데, 0.0%였고 데이터가 있으면 98.0%다. [Table 21](https://arxiv.org/pdf/2612.35193v1#page=19) · [Table 11–12](https://arxiv.org/pdf/2612.35193v1#page=16)

### 왜 inverse dynamics가 encoder를 함께 만들어야 하는가

LeWM처럼 prediction과 SIGReg만으로 encoder를 학습하고 inverse dynamics를 나중에 맞추면, suite별로 학습한 모델의 closed-loop success rate가 Spatial에서 83.0%에서 20.7%로, LIBERO-10에서 79.7%에서 17.7%로 떨어진다. 반대로 prediction 가중치가 크면 latent space가 납작해진다. Fig. 4는 Spatial에서 분산의 99%를 설명하는 데 필요한 주성분 수를 세는데, prediction loss가 없으면 76개, 모델이 쓰는 가중치 0.1에서는 57개다. 정규화한 분산이 바닥값 0.1에 못 미치는 latent 방향만 끌어올리는 rank 항을 더하면 161개가 되고, 이 항을 빼면 Spatial의 closed-loop success rate가 83.0%에서 70.8%로 내려간다. [Table 6과 Fig. 4](https://arxiv.org/pdf/2612.35193v1#page=9) · [§4.5](https://arxiv.org/pdf/2612.35193v1#page=10)

{% assign rank_figure = page.figures[2] %}
{% include paper-figure.html figure=rank_figure lang="ko" %}

같은 latent space를 planner에 쓸 수도 있다. Inverse dynamics 대신 CEM이 결정마다 표본 300개를 10번 반복해 뽑고 chunk마다 다시 계획하면, 전체 과제의 closed-loop success rate는 네 suite 평균 19.7%이고 inverse dynamics로는 85.6%다. 결정 한 번에 CEM은 약 400 ms, inverse dynamics는 12 ms가 걸린다. 같은 계열의 모델을 planner 중심으로 쓰는 예로는 [MV-JEPA가 후보 action 열 800개를 최적화하고 환경 step 10번 뒤에 블록을 다시 관측하는 방식](/paper/p/2612.39254/)이 있다. [부록 B.2와 Table 10](https://arxiv.org/pdf/2612.35193v1#page=15)

## 추가 분석

이 설계에는 모델의 나머지와 떼어서 쓸 수 있는 선택이 둘 있다. 첫째는 상태 추정기에 실제로 보낸 명령을 넣는 것이다. Noise 실험에서 이 변경 하나가 LIBERO-10에서 17.5%p였고, 이는 57.3%와 39.8%의 차이다(필자의 계산). 둘째는 gain이 예측과 관측 사이의 불일치에 따라 정해지게 하는 것이다. Gain은 학습 때 pixel noise를 한 번도 보지 않았는데도 모델은 noise 영상에서 83.7%, 검은 영상에서 83.9%를 기록했다. [Table 5](https://arxiv.org/pdf/2612.35193v1#page=9) · [§4.3](https://arxiv.org/pdf/2612.35193v1#page=8)

**한계(저자).** 실험은 proprioception 없이 third-person 카메라 한 대만 쓰고, subgoal은 25 step 고정 간격으로 제안하며, 모두 simulation이다. Belief는 점 추정이다. 저자들은 불확실성을 모델링하면 로봇이 새 영상이 언제 필요한지 정할 수 있을 것이라고 적었다. 이와 맞닿은 결정을 다룬 글로 [WM-Horizon이 world action model 안의 attention으로 다음 관측 전까지 실행할 action 수를 고르는 방법](/paper/p/2612.24268/)이 있다. [§5](https://arxiv.org/pdf/2612.35193v1#page=10)

**한계(필자의 판단).** 오래된 영상 조건의 순위만으로는 방법의 효과를 분리할 수 없다. Baseline은 현재 영상을 주는 wrist 카메라를 유지했고 같은 episode에서 다시 돌린 것도 아니기 때문이다. Expert action 없이 학습한다는 말은 expert action이 loss의 정답으로 쓰이지 않는다는 뜻이다. Interaction data는 여전히 시연 상태에서 출발하고, 서랍 과제는 그 데이터에 없는 기술이 전이되지 않았음을 보여 준다. 영상과 영상 사이의 belief는 마지막으로 보정한 상태와 명령만의 함수다. 포트가 gripper에서 미끄러지는 것처럼 이 둘로 정해지지 않는 결과는 다음 영상이 와야 belief에 들어온다. [Table 3](https://arxiv.org/pdf/2612.35193v1#page=8) · [Table 12](https://arxiv.org/pdf/2612.35193v1#page=16)

**확인 제안.** Staleness의 다섯 영상열을 따로 보고하고, baseline 하나 이상을 오래된 카메라 한 대만으로 같은 episode에서 다시 돌리며, 도착한 영상마다 평균 gain과 어느 chunk에 맞춰졌는지를 기록해 보자. 정지·재생 영상열에서 이 기록은 모델이 오래된 영상을 현재 영상으로 받아들이는지, 모든 영상을 거부하고 예측만으로 흘러가는지를 보여 줄 것이다.

**재현 정보.** 익명 저장소에는 학습·평가 script와 seed 42, 4096, 3072로 학습한 전체 과제 모델의 checkpoint 세 개가 있다(2026년 12월 25일 확인). README는 inverse dynamics의 goal offset 기본값을 5–50 step으로 적었고, 논문의 Table 7은 5–40 step이다. 학습 데이터는 올라와 있지 않고, 제공된 절차로 다시 생성하면 최종 파일이 약 0.6 TB다. README는 실물 로봇 실험이 진행 중이라고도 밝혔고, 논문에는 실물 결과가 없다. [저장소](https://anonymous.4open.science/r/DR-JEPA) · [Table 7](https://arxiv.org/pdf/2612.35193v1#page=13)

### 관련 논문

- [Belief in Hand가 관절 피드백만으로 자세 후보 20개를 추적하고 동작 예측과 촉각 추정을 정밀도에 따라 섞는 방식](/paper/p/2612.39744/)
